import { type Payload } from 'payload'
import type Typesense from 'typesense'

import { searchCache } from '../lib/cache.js'
import { publicHits } from '../lib/public-hits.js'
import { buildParameters } from '../lib/search.js'
import { type SearchParams, type TypesenseConfig } from '../types.js'
import { getMode } from '../utils/getMode.js'
import { getSort } from './getSort.js'
import { getResultFields, getSearchFields, getSortFields } from './searchFields.js'
import { getCompare } from './sortResults.js'

const MAX_RESULT_WINDOW = 1000
const MAX_PAGE_SIZE = 250

export const getCollections = async (
  client: Typesense.Client,
  config: TypesenseConfig,
  query: string,
  options: Omit<SearchParams, 'q'> & {
    collections?: string[]
    filters: Record<string, unknown>
    page: number
    per_page: number
    sort_by?: string
    vector?: boolean
  },
  payload: Payload
) => {
  const logger = payload.logger

  try {
    const enabledCollections = Object.entries(config.collections ?? {}).filter(
      ([slug, collection]) =>
        collection.enabled && (!options.collections?.length || options.collections.includes(slug))
    )

    if (!enabledCollections.length) {
      return Response.json({ error: 'No collections enabled for search' }, { status: 400 })
    }

    const multiple = enabledCollections.length > 1
    const mode = getMode(config, options)

    let compare: ReturnType<typeof getCompare> | undefined

    if (multiple) {
      try {
        compare = getCompare(options.sort_by, mode)
      } catch (error) {
        return Response.json(
          { error: error instanceof Error ? error.message : 'Invalid sort_by parameter' },
          { status: 400 }
        )
      }
    }

    try {
      for (const [, collection] of enabledCollections) {
        getSort(options.sort_by, getSortFields(collection))
      }
    } catch (error) {
      return Response.json({ error: (error as Error).message }, { status: 400 })
    }

    const { page, per_page } = options

    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      !Number.isSafeInteger(per_page) ||
      per_page < 1 ||
      per_page > MAX_PAGE_SIZE
    ) {
      return Response.json({ error: 'Invalid pagination parameters' }, { status: 400 })
    }

    const window = page * per_page

    if (window > MAX_RESULT_WINDOW) {
      return Response.json(
        { error: `Search result window cannot exceed ${MAX_RESULT_WINDOW}` },
        { status: 400 }
      )
    }

    const limit = multiple ? window : per_page
    const perPage = Math.min(limit, MAX_PAGE_SIZE)

    const cacheKey = {
      ...options,
      settings: config.settings,
      vectorSearch: config.vectorSearch && {
        enabled: config.vectorSearch.enabled,
        alpha: config.vectorSearch.alpha,
        k: config.vectorSearch.k,
        distanceThreshold: config.vectorSearch.distanceThreshold,
      },
      fields: enabledCollections.map(([slug, collection]) => [slug, getResultFields(collection)]),
      collections: enabledCollections
        .map(([slug]) => slug)
        .sort()
        .join(','),
    }

    const revision = searchCache.revision
    const cached = searchCache.get(query, 'universal', cacheKey)

    const verify = async <T extends { hits: Array<{ collection: string; document: unknown }> }>(
      response: T
    ) => {
      const allowed = new Set<object>()

      await Promise.all(
        enabledCollections.map(async ([slug, settings]) => {
          const hits = response.hits.filter((hit) => hit.collection === slug)
          const verified = await publicHits(payload, slug, hits, settings, config.vectorSearch)
          for (const hit of verified) allowed.add(hit)
        })
      )

      return { ...response, hits: response.hits.filter((hit) => allowed.has(hit)) }
    }

    if (cached) {
      return Response.json(await verify(cached as Parameters<typeof verify>[0]), {
        headers: { 'Cache-Control': 'no-store' },
      })
    }

    const searches = enabledCollections.map(async ([slug, collection]) => {
      const displayName = collection.displayName || slug
      const icon = collection.icon || '📄'

      try {
        const fields = getSearchFields(collection)

        const search = (page: number) =>
          client
            .collections(slug)
            .documents()
            .search({
              ...buildParameters(config, fields, {
                ...options,
                page,
                per_page: perPage,
                q: query,
                search_mode: mode,
              }),
              include_fields: getResultFields(collection).join(','),
            })

        let page = multiple ? 1 : options.page

        const results = await search(page)
        const hits = [...(results.hits ?? [])]

        let cutoff = results.search_cutoff
        let time = results.search_time_ms

        while (
          multiple &&
          page < Math.ceil(limit / perPage) &&
          hits.length < Math.min(limit, results.found) &&
          !cutoff
        ) {
          const next = await search(++page)
          const batch = next.hits ?? []

          cutoff ||= next.search_cutoff
          time += next.search_time_ms
          hits.push(...batch)

          if (batch.length < perPage) break
        }

        return {
          collection: slug,
          displayName,
          found: results.found,
          hits: hits.slice(0, limit).map((hit) => ({
            ...hit,
            collection: slug,
            displayName,
            icon,
          })),
          icon,
          search_cutoff: cutoff,
          search_time_ms: time,
        }
      } catch (error) {
        logger?.error({ err: error, msg: `Typesense search failed for ${slug}` })

        return {
          collection: slug,
          displayName,
          error: 'Collection search failed',
          found: 0,
          hits: [],
          icon,
          search_cutoff: false,
          search_time_ms: 0,
        }
      }
    })

    const results = await Promise.all(searches)

    if (results.every((result) => 'error' in result)) {
      return Response.json(
        { error: 'All collection searches failed', collections: results },
        { status: 500 }
      )
    }

    const hits = results.flatMap((result) => result.hits)
    const found = results.reduce((total, result) => total + result.found, 0)

    if (compare) hits.sort(compare)

    const offset = multiple ? (options.page - 1) * options.per_page : 0

    const response = {
      collections: results.map((result) => ({
        collection: result.collection,
        displayName: result.displayName,
        error: 'error' in result ? result.error : undefined,
        found: result.found,
        icon: result.icon,
      })),
      found,
      hits: hits.slice(offset, offset + options.per_page),
      page: options.page,
      request_params: {
        page: options.page,
        per_page: options.per_page,
        q: query,
        sort_by: options.sort_by,
      },
      search_cutoff: results.some((result) => result.search_cutoff),
      search_time_ms: Math.max(...results.map((result) => result.search_time_ms)),
    }

    if (revision === searchCache.revision && results.every((result) => !('error' in result))) {
      searchCache.set(query, response, 'universal', cacheKey)
    }

    return Response.json(await verify(response), { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    logger?.error({ err: error, msg: 'Typesense universal search failed' })

    return Response.json({ error: 'Universal search failed' }, { status: 500 })
  }
}

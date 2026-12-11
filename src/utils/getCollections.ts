import { type Payload } from 'payload'
import type Typesense from 'typesense'

import { buildParameters } from '../lib/search.js'
import { searchPage, verifyPageHits } from '../lib/search-page.js'
import { type SearchParams, type TypesenseConfig } from '../types.js'
import { getMode } from '../utils/getMode.js'
import { getSort } from './getSort.js'
import { getSearchFields, getSortFields } from './searchFields.js'
import { getCompare } from './sortResults.js'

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
        getSort(options.sort_by, getSortFields(collection, mode))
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

    if (!Number.isSafeInteger(window)) {
      return Response.json({ error: 'Invalid pagination parameters' }, { status: 400 })
    }

    const limit = multiple ? window : per_page
    const perPage = Math.min(limit, MAX_PAGE_SIZE)

    const searches = enabledCollections.map(async ([slug, collection]) => {
      const displayName = collection.displayName || slug
      const icon = collection.icon || '📄'

      try {
        const fields = getSearchFields(collection)

        const search = (page: number) =>
          searchPage(
            client,
            config,
            slug,
            collection,
            buildParameters(config, fields, {
              ...options,
              page,
              per_page: perPage,
              q: query,
              search_mode: mode,
            })
          )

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

        if (
          !cutoff &&
          hits.length >= limit &&
          hits.length < limit + options.per_page &&
          results.found > page * perPage
        ) {
          try {
            const next = await search(page + 1)
            hits.push(...(next.hits ?? []))
          } catch (error) {
            logger?.error({ err: error, msg: `Typesense search lookahead failed for ${slug}` })
          }
        }

        return {
          collection: slug,
          displayName,
          hits: hits.slice(0, limit + options.per_page).map((hit) => ({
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
    if (compare) hits.sort(compare)

    const offset = multiple ? (options.page - 1) * options.per_page : 0
    const end = offset + options.per_page
    const candidates = hits.slice(offset, end + options.per_page)
    const verified = new Map<object, (typeof hits)[number]>()

    await Promise.all(
      enabledCollections.map(async ([slug, settings]) => {
        const collectionHits = candidates.filter((hit) => hit.collection === slug)
        const allowed = await verifyPageHits(payload, slug, collectionHits, settings, config)
        for (const [candidate, hit] of allowed) {
          verified.set(candidate, hit)
        }
      })
    )

    const visibleHits = hits.slice(offset, end).flatMap((candidate) => {
      const hit = verified.get(candidate)
      return hit ? [hit] : []
    })

    const response = {
      collections: results.map((result) => ({
        collection: result.collection,
        displayName: result.displayName,
        error: 'error' in result ? result.error : undefined,
        found: visibleHits.filter((hit) => hit.collection === result.collection).length,
        icon: result.icon,
      })),
      found: visibleHits.length,
      has_next_page: hits.slice(end, end + options.per_page).some((hit) => verified.has(hit)),
      hits: visibleHits,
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

    return Response.json(response, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    logger?.error({ err: error, msg: 'Typesense universal search failed' })

    return Response.json({ error: 'Universal search failed' }, { status: 500 })
  }
}

import { type Payload } from 'payload'
import type Typesense from 'typesense'

import { type TypesenseCollectionConfig, type TypesenseConfig } from '../types.js'
import { getResultFields, getVerificationFields } from '../utils/searchFields.js'
import { cacheFor } from './cache.js'
import { publicHits } from './public-hits.js'
import { type buildParameters } from './search.js'

type SearchParameters = ReturnType<typeof buildParameters> & {
  filter_by?: string
}

export async function searchPage(
  client: Typesense.Client,
  config: TypesenseConfig,
  slug: string,
  settings: TypesenseCollectionConfig,
  params: SearchParameters
) {
  const cache = cacheFor(client, config.settings?.cache)

  const searchParams = {
    ...params,
    include_fields: getVerificationFields(settings, config.vectorSearch).join(','),
    exclude_fields: 'embedding',
  }

  const search = () => client.collections(slug).documents().search(searchParams)

  const revision = cache.revision
  const cached = cache.get(params.q, slug, searchParams) as Awaited<
    ReturnType<typeof search>
  > | null
  const result = cached ?? (await search())

  if (!cached && !result.search_cutoff && revision === cache.revision) {
    cache.set(params.q, result, slug, searchParams)
  }

  return result
}

export async function publicSearchPage(
  client: Typesense.Client,
  config: TypesenseConfig,
  payload: Payload,
  slug: string,
  settings: TypesenseCollectionConfig,
  params: SearchParameters,
  paginate = true
) {
  const result = await searchPage(client, config, slug, settings, params)
  const verified = await verifyPageHits(payload, slug, result.hits ?? [], settings, config)
  const { page, per_page, q, sort_by } = params

  let hasNextPage = false

  if (paginate && !result.search_cutoff && result.found > page * per_page) {
    try {
      const next = await searchPage(client, config, slug, settings, { ...params, page: page + 1 })
      const nextHits = await publicHits(
        payload,
        slug,
        next.hits ?? [],
        settings,
        config.vectorSearch
      )
      hasNextPage = nextHits.length > 0
    } catch (error) {
      payload.logger.error({ err: error, msg: `Typesense search lookahead failed for ${slug}` })
    }
  }

  return {
    found: verified.size,
    ...(paginate && { has_next_page: hasNextPage }),
    hits: [...verified.values()],
    page,
    request_params: { page, per_page, q, sort_by },
    search_cutoff: result.search_cutoff ?? false,
    search_time_ms: result.search_time_ms,
  }
}

export async function verifyPageHits<
  T extends { document: object; highlight?: unknown; highlights?: unknown },
>(
  payload: Payload,
  slug: string,
  hits: readonly T[],
  settings: TypesenseCollectionConfig,
  config: TypesenseConfig
) {
  const verified = await publicHits(payload, slug, hits, settings, config.vectorSearch)

  const fields = new Set(getResultFields(settings))

  return new Map(
    verified.map((hit) => [
      hit,
      {
        ...hit,
        document: Object.fromEntries(
          Object.entries(hit.document).filter(([field]) => fields.has(field))
        ),
        ...(hit.highlight && typeof hit.highlight === 'object'
          ? {
              highlight: Object.fromEntries(
                Object.entries(hit.highlight).filter(([field]) => fields.has(field))
              ),
            }
          : {}),
        ...(Array.isArray(hit.highlights)
          ? {
              highlights: hit.highlights.filter(
                (item) => item && typeof item === 'object' && fields.has(item.field)
              ),
            }
          : {}),
        collection: slug,
        displayName: settings.displayName ?? slug,
        icon: settings.icon ?? '📄',
      },
    ])
  )
}

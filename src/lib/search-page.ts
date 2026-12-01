import { type Payload } from 'payload'
import type Typesense from 'typesense'

import { type TypesenseCollectionConfig, type TypesenseConfig } from '../types.js'
import { getResultFields, getVerificationFields } from '../utils/searchFields.js'
import { cacheFor } from './cache.js'
import { publicHits } from './public-hits.js'
import { type buildParameters } from './search.js'

type SearchParameters = ReturnType<typeof buildParameters> & {
  facet_by?: string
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

  return verified.map((hit) => ({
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
  }))
}

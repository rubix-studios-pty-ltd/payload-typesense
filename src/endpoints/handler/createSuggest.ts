import { type PayloadHandler, type PayloadRequest } from 'payload'
import type Typesense from 'typesense'

import { buildParameters } from '../../lib/search.js'
import { searchPage, verifyPageHits } from '../../lib/search-page.js'
import { type TypesenseConfig } from '../../types.js'
import { getCollection } from '../../utils/getCollection.js'
import { getSearchFields } from '../../utils/searchFields.js'

export const createSuggest = (
  client: Typesense.Client,
  config: TypesenseConfig
): PayloadHandler => {
  return async (request: PayloadRequest): Promise<Response> => {
    let url: URL
    let collection: string | undefined

    try {
      if (!request.url) throw new Error('Request URL missing')
      url = new URL(request.url)
      collection = getCollection(request)
    } catch {
      return Response.json({ error: 'Invalid request URL' }, { status: 400 })
    }

    const settings =
      collection && Object.hasOwn(config.collections ?? {}, collection)
        ? config.collections?.[collection]
        : undefined
    if (!collection || !settings?.enabled) {
      return Response.json({ error: 'Collection not enabled for search' }, { status: 400 })
    }

    const q = url.searchParams.get('q')?.trim()
    const limit = Number(url.searchParams.get('limit') ?? 5)

    if (!q || q.length > 512)
      return Response.json(
        { error: 'Query parameter "q" must contain 1–512 characters' },
        { status: 400 }
      )

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      return Response.json({ error: 'Limit must be between 1 and 100' }, { status: 400 })
    }

    try {
      const fields = getSearchFields(settings)

      const results = await searchPage(
        client,
        config,
        collection,
        settings,
        buildParameters(config, fields, { q, per_page: limit, search_mode: 'keyword' })
      )

      const hits = await verifyPageHits(
        request.payload,
        collection,
        results.hits ?? [],
        settings,
        config
      )

      const response = { ...results, hits }

      return Response.json(response, { headers: { 'Cache-Control': 'no-store' } })
    } catch (error) {
      request.payload.logger.error({ err: error, msg: 'Typesense suggestion failed' })

      return Response.json({ error: 'Suggest failed' }, { status: 500 })
    }
  }
}

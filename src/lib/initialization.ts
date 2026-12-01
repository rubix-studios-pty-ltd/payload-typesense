import { type Payload } from 'payload'
import type Typesense from 'typesense'

import {
  type BaseDocument,
  type TypesenseCollectionConfig,
  type TypesenseConfig,
} from '../types.js'
import { ensureCollection } from '../utils/ensureCollection.js'
import { testConnection } from '../utils/testConnection.js'
import { cacheFor } from './cache.js'
import { mapCollection, mapDoc } from './schema-mapper.js'

const installations = new WeakMap<Payload, { client: Typesense.Client; config: TypesenseConfig }>()
const active = new WeakMap<Typesense.Client, Set<string>>()

export type ReindexOptions = {
  collections?: string[]
  prune?: boolean
}

export function registerTypesense(
  payload: Payload,
  client: Typesense.Client,
  config: TypesenseConfig
) {
  installations.set(payload, { client, config })
}

export async function reindexTypesense(payload: Payload, options: ReindexOptions = {}) {
  const installation = installations.get(payload)
  if (!installation) throw new Error('Typesense plugin is not initialized')

  const { client, config } = installation
  const enabled = Object.entries(config.collections ?? {}).filter(
    ([, settings]) => settings.enabled
  )
  const selected = options.collections ?? enabled.map(([slug]) => slug)
  const settingsBySlug = new Map(enabled)

  for (const slug of selected) {
    if (!settingsBySlug.has(slug) || !Object.hasOwn(payload.collections, slug)) {
      throw new Error(`Collection is not enabled for Typesense: ${slug}`)
    }
  }

  const results: Awaited<ReturnType<typeof reindexCollection>>[] = []

  for (const slug of new Set(selected)) {
    const settings = settingsBySlug.get(slug)
    if (!settings) continue

    results.push(
      await reindexCollection(payload, client, config, slug, settings, options.prune === true)
    )
  }

  return results
}

export async function initializeTypesense(
  payload: Payload,
  client: Typesense.Client,
  config: TypesenseConfig
): Promise<void> {
  const connected = await testConnection(client)
  if (!connected) return

  for (const [slug, settings] of Object.entries(config.collections ?? {})) {
    if (!settings.enabled || !Object.hasOwn(payload.collections, slug)) continue

    try {
      if (config.settings?.autoSync === false) {
        await ensureCollection(
          client,
          slug,
          mapCollection(slug, settings, config.vectorSearch),
          config.vectorSearch,
          true
        )
      } else {
        await reindexCollection(
          payload,
          client,
          config,
          slug,
          settings,
          config.settings?.reconcile === true
        )
      }
    } catch (error) {
      payload.logger.error({
        err: error,
        msg: `Failed to synchronize Typesense collection ${slug}`,
      })
    }
  }
}

async function reindexCollection(
  payload: Payload,
  client: Typesense.Client,
  config: TypesenseConfig,
  slug: string,
  settings: TypesenseCollectionConfig,
  prune: boolean
) {
  let running = active.get(client)

  if (!running) {
    running = new Set()
    active.set(client, running)
  }

  if (running.has(slug)) throw new Error(`Typesense reindex already running for ${slug}`)

  running.add(slug)

  const vector = config.vectorSearch
  const batchSize = config.settings?.batchSize ?? 100
  let indexed = 0
  let deleted = 0

  try {
    const schema = mapCollection(slug, settings, vector)

    const { available } = await ensureCollection(client, slug, schema, vector, true)
    if (!available) throw new Error(`Typesense collection unavailable: ${slug}`)

    const documents = client.collections(slug).documents()
    const seen = new Set<string>()
    const limit = settings.syncLimit ?? 1000
    let page = 1

    while (true) {
      const { docs, hasNextPage } = await payload.find({
        collection: slug,
        depth: 0,
        overrideAccess: false,
        draft: false,
        req: { user: null },
        sort: 'id',
        limit,
        page,
      })

      if (!docs.length && hasNextPage) throw new Error(`Incomplete Payload page for ${slug}`)

      for (let index = 0; index < docs.length; index += batchSize) {
        const mapped = docs.slice(index, index + batchSize).flatMap((doc) => {
          if (typeof doc.id !== 'string' && typeof doc.id !== 'number') {
            throw new Error(`Invalid document ID in ${slug}`)
          }

          const document = mapDoc(doc as BaseDocument, slug, settings, vector)
          if (!document) return []

          if (prune) seen.add(String(doc.id))
          return [document]
        })

        if (!mapped.length) continue

        const results = await documents.import(mapped, { action: 'upsert' })
        if (
          !Array.isArray(results) ||
          results.length !== mapped.length ||
          results.some((result) => !result.success)
        ) {
          throw new Error(`Incomplete Typesense import for ${slug}`)
        }
        indexed += mapped.length
      }

      if (!hasNextPage) break
      page++
    }

    if (prune) {
      const exported = await documents.export({ include_fields: 'id' })
      if (typeof exported !== 'string') throw new Error(`Invalid Typesense export for ${slug}`)

      const stale = new Set<string>()
      for (const line of exported.split('\n')) {
        if (!line.trim()) continue

        const doc: unknown = JSON.parse(line)

        if (
          !doc ||
          typeof doc !== 'object' ||
          !('id' in doc) ||
          typeof doc.id !== 'string' ||
          !doc.id
        ) {
          throw new Error(`Invalid Typesense export record for ${slug}`)
        }
        if (!seen.has(doc.id)) stale.add(doc.id)
      }

      for (const id of stale) {
        const { docs } = await payload.find({
          collection: slug,
          depth: 0,
          overrideAccess: false,
          draft: false,
          req: { user: null },
          limit: 1,
          where: { id: { equals: id } },
        })

        const current = docs[0]

        if (current && mapDoc(current as BaseDocument, slug, settings, vector)) continue

        try {
          await client.collections(slug).documents(id).delete()
          deleted++
        } catch (error) {
          if (
            !error ||
            typeof error !== 'object' ||
            !('httpStatus' in error) ||
            error.httpStatus !== 404
          )
            throw error
        }
      }
    }

    return { collection: slug, indexed, deleted }
  } finally {
    running.delete(slug)
    cacheFor(client).invalidate(slug)
  }
}

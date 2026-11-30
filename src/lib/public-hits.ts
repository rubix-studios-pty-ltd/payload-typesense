import { type Payload } from 'payload'

import {
  type BaseDocument,
  type TypesenseCollectionConfig,
  type TypesenseConfig,
} from '../types.js'
import { getResultFields } from '../utils/searchFields.js'
import { mapDoc } from './schema-mapper.js'

type Candidate = { document: unknown }

const getID = (hit: Candidate): string | undefined => {
  const document = hit.document

  if (!document || typeof document !== 'object' || !('id' in document)) return undefined

  const id = document.id

  return typeof id === 'string' && id.length > 0 ? id : undefined
}

export async function publicHits<T extends Candidate>(
  payload: Payload,
  slug: string,
  hits: readonly T[],
  settings: TypesenseCollectionConfig,
  vector?: TypesenseConfig['vectorSearch']
): Promise<T[]> {
  const ids = [...new Set(hits.map(getID).filter((id): id is string => id !== undefined))]
  if (!ids.length) return []

  const documents = new Map<string, BaseDocument>()

  for (let index = 0; index < ids.length; index += 100) {
    const batch = ids.slice(index, index + 100)
    const result = await payload.find({
      collection: slug,
      depth: 0,
      draft: false,
      overrideAccess: false,
      req: { user: null },
      limit: batch.length,
      where: { id: { in: batch } },
    })

    for (const doc of result.docs) {
      if (typeof doc.id === 'string' || typeof doc.id === 'number') {
        documents.set(String(doc.id), doc as BaseDocument)
      }
    }
  }

  const fields = getResultFields(settings)

  return hits.filter((hit) => {
    const id = getID(hit)
    const doc = id ? documents.get(id) : undefined
    if (!doc) return false

    const current = mapDoc(doc, slug, settings, vector)
    if (!current) return false

    const indexed = hit.document as Record<string, unknown>

    return (
      fields.every((field) => {
        if ((field === 'createdAt' || field === 'updatedAt') && !doc[field]) return true
        return Object.hasOwn(indexed, field) && indexed[field] === current[field]
      }) && Object.keys(indexed).every((field) => fields.includes(field))
    )
  })
}

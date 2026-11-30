import { type PayloadRequest } from 'payload'

export function getCollection(request: PayloadRequest): string | undefined {
  const name = request.routeParams?.collectionName

  return typeof name === 'string' && name.length > 0 ? name : undefined
}

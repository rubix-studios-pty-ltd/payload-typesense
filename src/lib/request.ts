import { type PayloadHandler, type PayloadRequest } from 'payload'

import { type TypesenseConfig } from '../types.js'

const MAX_BODY_BYTES = 32 * 1024

export async function readSearchBody(request: PayloadRequest): Promise<unknown> {
  const length = request.headers.get('content-length')
  if (length && Number(length) > MAX_BODY_BYTES) throw new RangeError('Search body is too large')

  if (request.data != null) {
    if (new TextEncoder().encode(JSON.stringify(request.data)).length > MAX_BODY_BYTES) {
      throw new RangeError('Search body is too large')
    }

    return request.data
  }

  if (!request.body) throw new Error('Request body is missing')

  const reader = request.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })

  let size = 0
  let text = ''

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      size += value.byteLength

      if (size > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined)

        throw new RangeError('Search body is too large')
      }
      text += decoder.decode(value, { stream: true })
    }
    return JSON.parse(text + decoder.decode())
  } finally {
    reader.releaseLock()
  }
}

export const guardSearch =
  (handler: PayloadHandler, config: TypesenseConfig): PayloadHandler =>
  async (request) => {
    if ((request.url?.length ?? 0) > 8192) {
      return Response.json({ error: 'Request URL is too large' }, { status: 414 })
    }

    try {
      if (config.rateLimit && (await config.rateLimit(request)) !== true) {
        return Response.json(
          { error: 'Too many requests' },
          { status: 429, headers: { 'Cache-Control': 'no-store' } }
        )
      }
    } catch (error) {
      request.payload.logger.error({ err: error, msg: 'Typesense rate limiter failed' })
      return Response.json({ error: 'Search temporarily unavailable' }, { status: 503 })
    }

    return handler(request)
  }

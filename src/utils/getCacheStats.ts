import { cacheFor } from '../lib/cache.js'

export const getCacheStats = (client: object) => cacheFor(client).getStats()

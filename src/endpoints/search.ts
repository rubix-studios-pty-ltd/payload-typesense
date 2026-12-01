import { type Endpoint } from 'payload'
import type Typesense from 'typesense'

import { guardSearch } from '../lib/request.js'
import { type TypesenseConfig } from '../types.js'
import { createAdvancedSearch } from './handler/createAdvancedSearch.js'
import { createCollections } from './handler/createCollections.js'
import { createSearch } from './handler/createSearch.js'
import { createSuggest } from './handler/createSuggest.js'
import { createDetailedHealthCheck, createHealthCheck } from './health.js'

export const createEndpoints = (client: Typesense.Client, config: TypesenseConfig): Endpoint[] => {
  const search = guardSearch(createSearch(client, config), config)
  const path = config.settings?.searchEndpoint ?? '/search'

  return [
    {
      handler: createCollections(config),
      method: 'get',
      path: `${path}/collections`,
    },
    {
      handler: createHealthCheck(client, config),
      method: 'get',
      path: `${path}/health`,
    },
    {
      handler: createDetailedHealthCheck(client, config),
      method: 'get',
      path: `${path}/health/detailed`,
    },
    {
      handler: guardSearch(createSuggest(client, config), config),
      method: 'get',
      path: `${path}/:collectionName/suggest`,
    },
    {
      handler: search,
      method: 'get',
      path: `${path}/:collectionName`,
    },
    {
      handler: guardSearch(createAdvancedSearch(client, config), config),
      method: 'post',
      path: `${path}/:collectionName`,
    },
    {
      handler: search,
      method: 'get',
      path,
    },
  ]
}

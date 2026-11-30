# Payload CMS + Typesense

A Typesense search plugin for Payload CMS, maintained by [Rubix Studios](https://rubixstudios.com.au). It provides automatic document synchronisation, configurable search endpoints, optional vector search, and a React search component with customisable themes.

[![npm version](https://img.shields.io/npm/v/@rubixstudios/payload-typesense.svg)](https://www.npmjs.com/package/@rubixstudios/payload-typesense)
[![Release](https://github.com/rubix-studios-pty-ltd/payload-typesense/actions/workflows/release.yml/badge.svg)](https://github.com/rubix-studios-pty-ltd/payload-typesense/actions/workflows/release.yml)

![Search interface](https://github.com/user-attachments/assets/f97d0f07-0efb-4509-b144-837695bd677d)

## Installation

```sh
pnpm add @rubixstudios/payload-typesense
```

Add the plugin to your Payload configuration and specify the collections you want indexed.

```tsx
// payload.config.ts
import { buildConfig } from 'payload'
import { typesenseSearch } from '@rubixstudios/payload-typesense'

export default buildConfig({
  plugins: [
    typesenseSearch({
      typesense: {
        apiKey: process.env.TYPESENSE_API_KEY!,
        nodes: [
          {
            host: 'localhost',
            port: 8108,
            protocol: 'http',
          },
        ],
      },
      collections: {
        posts: {
          enabled: true,
          searchFields: ['title', 'content'],
          facetFields: ['category', 'status'],
          sortFields: ['title'],
          displayName: 'Blog Posts',
          icon: '📝',
          syncLimit: 500,
        },
      },
      settings: {
        autoSync: true,
        batchSize: 100,
        searchEndpoint: '/search',
      },
    }),
  ],
})
```

The plugin initialises enabled collections in Typesense and synchronises existing documents during startup. Subsequent document changes and deletions are handled through Payload collection hooks when automatic synchronisation is enabled.

### Search configuration

The plugin supports configurable synchronisation, search endpoints, search modes and collection-specific field selection.

| Option                     | Default   | Description                                                                |
| -------------------------- | --------- | -------------------------------------------------------------------------- |
| `settings.autoSync`        | `true`    | Enables startup and document lifecycle synchronisation.                    |
| `settings.batchSize`       | `100`     | Number of documents processed per import batch.                            |
| `settings.searchEndpoint`  | `/search` | Base path for registered search endpoints, relative to Payload's API path. |
| `settings.searchMode`      | `keyword` | Default search mode. Supports keyword, semantic and hybrid search.         |
| `collections.*.syncLimit`  | `1000`    | Number of Payload documents retrieved per synchronisation page.            |
| `collections.*.sortFields` | `[]`      | Additional fields permitted for sorting search results.                    |

Semantic and hybrid search require vector search to be enabled.

### React search components

`HeadlessSearchInput` and `HeadlessSearchDialog` provide configurable search interfaces with keyboard navigation, loading states, result callbacks, and custom rendering support.

Both components support the same configuration options. Use `HeadlessSearchInput` for an inline search interface or `HeadlessSearchDialog` for a dialog-based search experience.

#### Search input

```tsx
'use client'

import { HeadlessSearchInput } from '@rubixstudios/payload-typesense'

export function GlobalSearch() {
  return (
    <HeadlessSearchInput
      baseUrl="http://localhost:3000"
      theme="modern"
      placeholder="Search everything..."
      onResultClick={(result) => {
        console.log('Selected document:', result.document)
      }}
    />
  )
}
```

#### Search dialog

```tsx
'use client'

import { HeadlessSearchDialog } from '@rubixstudios/payload-typesense'

export function GlobalSearch() {
  return (
    <HeadlessSearchDialog
      baseUrl="http://localhost:3000"
      theme="modern"
      placeholder="Search everything..."
      onResultClick={(result) => {
        console.log('Selected document:', result.document)
      }}
    />
  )
}
```

#### Collection filtering

Both components search all enabled collections by default. Use the `collections` prop to restrict results to specific collections.

```tsx
;<HeadlessSearchInput
  baseUrl="http://localhost:3000"
  collections={['posts', 'products']}
  placeholder="Search posts and products..."
/>
```

The same configuration applies to `HeadlessSearchDialog`.

```tsx
;<HeadlessSearchDialog
  baseUrl="http://localhost:3000"
  collections={['posts', 'products']}
  placeholder="Search posts and products..."
/>
```

Vector search can also be requested using the `vector` prop on either component when embedding support is configured.

#### Custom search endpoints

Both components support a custom `searchEndpoint` prop.
The default endpoint is `/api/search`.

```tsx
;<HeadlessSearchInput
  baseUrl="http://localhost:3000"
  searchEndpoint="/api/typesense"
  placeholder="Search everything..."
/>
```

The endpoint must match the configured plugin search path,
including Payload's API prefix.

The same configuration applies to `HeadlessSearchDialog`.

## Features

The plugin supports keyword, semantic and hybrid search across individual or multiple collections, with configurable searchable fields, filtering, sorting, faceting and highlighting through Typesense. Search endpoints include in-memory caching to reduce repeated Typesense requests.

Document synchronisation is handled through Payload hooks, while existing documents are indexed during initialisation using configurable import batches. Optional vector search enables embedding-based queries through supported models and Typesense configuration.

Search results are verified against current publicly accessible Payload documents before being returned. This includes cached results, helping prevent outdated, unpublished, deleted or restricted document content from appearing in search responses.

The included React components provide modern and dark themes, responsive styling, configurable endpoints and custom rendering options without requiring a separate search UI library.

## API endpoints

Search endpoints are registered under Payload's `/api/search` path by default. The base search path can be customised using `settings.searchEndpoint`.

| Method | Endpoint                           | Purpose                     |
| ------ | ---------------------------------- | --------------------------- |
| GET    | `/api/search`                      | Search across collections   |
| GET    | `/api/search/{collection}`         | Search a collection         |
| POST   | `/api/search/{collection}`         | Advanced search             |
| GET    | `/api/search/{collection}/suggest` | Search suggestions          |
| GET    | `/api/search/collections`          | Available collections       |
| GET    | `/api/search/health`               | Health status               |
| GET    | `/api/search/health/detailed`      | Detailed health information |

Requests support pagination and relevant Typesense search parameters. Advanced search requests support filtering, faceting and configurable field selection.

Sorting is restricted to supported built-in fields and fields defined in the collection's `sortFields` configuration.

Vector search is available through the `vector=true` query parameter when enabled. The `search_mode` parameter supports `keyword`, `semantic` and `hybrid`.

Detailed health information requires an explicit `healthAccess` configuration.

## Vector search

Vector search is optional and experimental. Configure an embedding model and the fields used to generate embeddings.

```tsx
vectorSearch: {
  enabled: true,
  embedFrom: ['title', 'content'],
  embeddingModel: 'azure/text-embedding-ada-002',
  modelConfig: {
    api_key: process.env.EMBEDDING_API_KEY!,
    url: 'https://modelendpoint.com/openai',
  },
},
```

When `embedFrom` is omitted, the plugin uses the collection's configured search fields. Embedding model credentials and endpoint settings depend on the selected provider.

To request vector search from the React component, pass `vector={true}`.

## Themes

Two themes are included, `modern` (default) and `dark`. Both can be customised using theme configuration options for colours, spacing, typography, shadows, and animations.

```tsx
const customTheme = {
  theme: 'modern',
  colors: {
    inputBorderFocus: '#10b981',
    inputBackground: '#f0fdf4',
    resultsBackground: '#f0fdf4',
  },
  spacing: {
    inputPadding: '1rem 1.25rem',
    inputBorderRadius: '1.5rem',
  },
  enableAnimations: true,
  enableShadows: true,
}

<HeadlessSearchInput
  baseUrl="http://localhost:3000"
  theme={customTheme}
/>
```

The component also supports custom class names and rendering callbacks for more control over the search interface.

## Security

Search indexes are intended for publicly accessible content. Search results are verified against the current published state of documents using Payload's anonymous access controls.

Cached results undergo the same verification process. Documents containing outdated indexed content or restricted fields are excluded until successfully synchronised. Embedding vectors are excluded from search responses.

Search verification introduces additional Payload database queries. Indexed totals, facet counts and ranking information may remain outdated until the Typesense index is synchronised.

Configure searchable, sortable and facetable fields to contain only information intended for public search.

## Support

For issues, questions, or feature requests, visit [GitHub Issues](https://github.com/rubix-studios-pty-ltd/payload-typesense/issues) or contact [Rubix Studios](https://rubixstudios.com.au).

## License

Licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Credits

Developed and maintained by [Rubix Studios](https://rubixstudios.com.au). Based on the original [FrontTribe Typesense Search](https://github.com/FrontTribe/typesense-search) project.

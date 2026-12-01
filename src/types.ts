import { type PayloadRequest } from 'payload'

/** Plugin */

export type SearchMode = 'keyword' | 'semantic' | 'hybrid'
export type Protocol = 'http' | 'https'

export type TypesenseNode = {
  host: string
  port: number | string
  protocol: Protocol
}

export type TypesenseCollectionConfig = {
  displayName?: string
  enabled: boolean
  facetFields?: string[]
  icon?: string
  searchFields?: string[]
  sortFields?: string[]
  syncLimit?: number
}

export type TypoTolerance = {
  numTypos?: 0 | 1 | 2
  minLengthOneTypo?: number
  minLengthTwoTypo?: number
  typoTokensThreshold?: number
  numericalTokens?: boolean
  alphaNumericalTokens?: boolean
}

export type TypesenseConfig = {
  collections?: Record<string, TypesenseCollectionConfig>
  disabled?: boolean
  rateLimit?: (request: PayloadRequest) => boolean | Promise<boolean>
  healthAccess?: (request: PayloadRequest) => boolean | Promise<boolean>
  settings?: {
    autoSync?: boolean
    batchSize?: number
    cache?: CacheOptions
    reconcile?: boolean
    categorized?: boolean
    searchEndpoint?: string
    searchMode?: SearchMode
    typoTolerance?: TypoTolerance
  }
  typesense: {
    apiKey: string
    connectionTimeoutSeconds?: number
    nodes: TypesenseNode[]
  }
  vectorSearch?: {
    embeddingModel?: string
    embedFrom?: string[]
    enabled?: boolean
    modelConfig?: Record<string, unknown>
    alpha?: number
    k?: number
    distanceThreshold?: number
  }
}

/** Search */

export interface CollectionConfig<T = any> {
  displayName?: string
  enabled?: boolean
  facetFields?: Array<keyof T | string>
  fieldMapping?: Record<string, string>
  icon?: string
  searchFields?: Array<keyof T | string>
}

export interface TypesenseSearchConfig<T = Record<string, any>> {
  collections: Record<string, CollectionConfig<T>>
  settings?: {
    cache?: {
      maxSize?: number
      ttl?: number
    }
    categorized?: boolean
    searchMode?: SearchMode
    typoTolerance?: TypoTolerance
  }
  typesense: {
    apiKey: string
    connectionTimeoutSeconds?: number
    nodes: Array<{
      host: string
      port: number
      protocol: 'http' | 'https'
    }>
    numRetries?: number
    retryIntervalSeconds?: number
  }
}

export type VectorOptions = {
  collection: string
  page: number
  per_page: number
  sort_by?: string
  vectorSearch?: TypesenseConfig['vectorSearch']
}

/** Document */

export interface BaseDocument {
  _status?: 'draft' | 'published'
  createdAt?: Date | string
  id: number | string
  slug?: string
  updatedAt?: Date | string
  [key: string]: unknown
}

export interface RichTextNode {
  children?: RichTextNode[]
  text?: string
  [key: string]: unknown
}

export interface RichText {
  root?: RichTextNode
  [key: string]: unknown
}

/** Schema */

export type FieldType =
  | 'auto'
  | 'bool'
  | 'bool[]'
  | 'float'
  | 'float[]'
  | 'geopoint'
  | 'geopoint[]'
  | 'geopolygon'
  | 'image'
  | 'int32'
  | 'int32[]'
  | 'int64'
  | 'int64[]'
  | 'object'
  | 'object[]'
  | 'string'
  | 'string*'
  | 'string[]'

export type Readiness = {
  available: boolean
  embedding: boolean
}

export interface CollectionFieldSchema {
  embed?: {
    from: string[]
    model_config: {
      model_name: string
    }
  }
  facet?: boolean
  index?: boolean
  infix?: boolean
  locale?: string
  name: string
  num_dim?: number
  optional?: boolean
  range_index?: boolean
  sort?: boolean
  stem?: boolean
  store?: boolean
  type: FieldType
  [t: string]: unknown
}

export type CollectionSchema = {
  default_sorting_field?: string
  enable_nested_fields?: boolean
  fields: CollectionFieldSchema[]
  metadata?: object
  name: string
  symbols_to_index?: string[]
  token_separators?: string[]
  voice_query_model?: {
    model_name?: string
  }
}

/** Result */

export type Hit = {
  document: object
  hybrid_search_info?: {
    rank_fusion_score: number
  }
  text_match?: number
  text_match_info?: { score: string }
  vector_distance?: number
}

export type Sort = {
  direction: number
  field: string
  missing?: string
}

export interface SearchParams {
  alpha_numerical?: boolean
  facets?: string[]
  filters?: Record<string, any>
  highlight_fields?: string[]
  min_len_1typo?: number
  min_len_2typo?: number
  num_typos?: number
  numerical?: boolean
  page?: number
  per_page?: number
  q: string
  search_mode?: SearchMode
  snippet_threshold?: number
  sort_by?: string
  typo_threshold?: number
  vector?: boolean
}

export interface SearchResult<T = any> {
  collection?: string
  content?: string
  displayName?: string
  document: { id?: string } & T
  highlight?: {
    [field: string]: {
      matched_tokens: string[]
      snippet: string
      value: string
    }
  }
  highlights?: Array<{
    field: string
    matched_tokens: string[]
    snippet: string
    value: string
  }>
  hybrid_search_info?: {
    rank_fusion_score: number
  }
  icon?: string
  id: string
  text_match?: number
  text_match_info?: {
    best_field_score: string
    best_field_weight: number
    fields_matched: number
    score: string
    tokens_matched: number
  }
  title?: string
  updatedAt?: string
  vector_distance?: number
}

export interface SearchResponse<T = any> {
  collections?: Array<{
    collection: string
    displayName: string
    error?: string
    found: number
    icon: string
  }>
  facet_counts?: Array<{
    field_name: string
    counts: Array<{
      value: string
      h
      ighlighted: string
      count: number
    }>
    stats: {
      total_values: number
    }
  }>
  found: number
  hits: SearchResult<T>[]
  page: number
  request_params: {
    page?: number
    per_page: number
    q: string
    sort_by?: string
  }
  search_cutoff: boolean
  search_time_ms: number
}

export interface SuggestResult<T = any> {
  collection?: string
  displayName?: string
  document: T
  highlight?: Record<string, string>
  icon?: string
  text_match?: number
}

export interface SuggestResponse<T = any> {
  found: number
  hits: SuggestResult<T>[]
  page: number
  request_params: {
    per_page: number
    q: string
  }
  search_cutoff: boolean
  search_time_ms: number
}

/** Components */

export type SearchResultProps<T = any> = {
  onClick?: (result: SearchResult<T>) => void
  result: SearchResult<T>
}

export interface BaseSearchInputProps<T = any> {
  baseUrl: string
  className?: string
  collections?: string[]
  debounceMs?: number
  enableSuggestions?: boolean
  errorClassName?: string
  inputClassName?: string
  inputWrapperClassName?: string
  loadingClassName?: string
  maxResults?: number
  minQueryLength?: number
  noResultsClassName?: string
  numTypos?: 0 | 1 | 2
  onError?: (error: string) => void
  onLoading?: (loading: boolean) => void
  onResultClick?: (result: SearchResult<T>) => void
  onResults?: (results: SearchResponse<T>) => void
  onSearch?: (query: string, results: SearchResponse<T>) => void
  placeholder?: string
  renderDate?: boolean
  resultsHeaderClassName?: string
  resultsListClassName?: string
  searchEndpoint?: string
  searchMode?: SearchMode
}

/** Cache */

export interface CacheEntry<T = any> {
  data: T
  timestamp: number
  ttl: number
}

export interface CacheOptions {
  maxSize?: number
  ttl?: number
}

export interface CacheStats {
  hits: number
  misses: number
}

/** API */

export interface ApiResponse<T = any> {
  data?: T
  error?: ErrorResponse
  meta?: {
    cached?: boolean
    requestId?: string
    timestamp: string
  }
  success: boolean
}

export interface ErrorResponse {
  code?: string
  details?: string
  error: string
  timestamp?: string
}

export interface HealthCheckResponse {
  cache?: {
    maxSize: number
    size: number
  }
  collections?: string[]
  error?: string
  lastSync?: number
  status: 'healthy' | 'unhealthy'
  typesense?: {
    ok: boolean
    version?: string
  }
}

export interface ImportError extends Error {
  importResults?: Array<{
    document?: Record<string, unknown>
    error?: string
    success: boolean
  }>
}

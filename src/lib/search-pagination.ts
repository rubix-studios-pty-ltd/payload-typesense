'use client'

/**
 * State and navigation supplied to a custom pagination renderer.
 */
export type SearchPaginationProps = {
  /**
   * Current one-based page number.
   */
  page: number

  /**
   * Number of results requested per page.
   */
  perPage: number

  /**
   * Number of verified hits on the current page.
   */
  found: number

  /**
   * Total page count, if supplied by a custom search endpoint.
   */
  totalPages?: number

  /**
   * Whether a search request is currently loading.
   */
  isLoading: boolean

  /**
   * Whether a page exists before the current page.
   */
  hasPreviousPage: boolean

  /**
   * Whether the search response indicates a next page.
   */
  hasNextPage: boolean

  /**
   * Requests a different page. Invalid, unchanged or loading-state requests are ignored.
   */
  onPageChange: (page: number) => void
}

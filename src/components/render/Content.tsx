import React, { type RefObject, useEffect, useRef } from 'react'

import { type SearchDialogProps } from '../../lib/search-dialog.js'
import { type SearchPaginationProps } from '../../lib/search-pagination.js'
import { handleKeyboard } from '../../utils/keyboard.js'
import { SearchResults, type SearchResultsProps } from './SearchResults.js'

type Props<T> = SearchResultsProps<T> &
  Pick<
    SearchDialogProps<T>,
    | 'renderInput'
    | 'showLoading'
    | 'renderLoading'
    | 'loadingClassName'
    | 'inputWrapperClassName'
    | 'resultsContainerClassName'
    | 'resultsClassName'
    | 'showPagination'
    | 'renderPagination'
    | 'paginationClassName'
    | 'paginationButtonClassName'
    | 'previousPageLabel'
    | 'nextPageLabel'
  > & {
    page: number
    isOpen: boolean
    resultsId: string
    inputProps: Parameters<NonNullable<SearchDialogProps<T>['renderInput']>>[0]
    inputRef: RefObject<HTMLInputElement | null>
    resultsRef: RefObject<HTMLDivElement | null>
    pagination: SearchPaginationProps
    changePage: (page: number) => void
  }

export function RenderedContent<T = Record<string, unknown>>(props: Props<T>) {
  const {
    renderInput,
    showLoading = true,
    renderLoading,
    loadingClassName = '',
    inputWrapperClassName = '',
    resultsContainerClassName = '',
    resultsClassName = '',
    showPagination = true,
    renderPagination,
    paginationClassName = '',
    paginationButtonClassName = '',
    previousPageLabel = 'Previous',
    nextPageLabel = 'Next',
    query,
    page,
    results,
    error,
    isLoading,
    isOpen,
    resultsId,
    inputProps,
    inputRef,
    resultsRef,
    pagination,
    changePage,
    themeConfig,
  } = props

  const classes = themeConfig.classes

  const { hasNextPage, totalPages } = pagination

  const lastCompletedPage = useRef<{
    query: string
    page: number
    results: NonNullable<Props<T>['results']>
    hasNextPage: boolean
    totalPages?: number
  } | null>(null)

  useEffect(() => {
    if (!isLoading) {
      lastCompletedPage.current =
        !error && results ? { query, page, results, hasNextPage, totalPages } : null
    }
  }, [error, isLoading, page, query, results, hasNextPage, totalPages])

  const cached =
    isLoading && lastCompletedPage.current?.query === query ? lastCompletedPage.current : null
  const visibleResults = isLoading ? (cached?.results ?? null) : results

  const {
    page: visiblePage,
    hasNextPage: canGoNext,
    totalPages: pages,
  } = cached ?? { page, hasNextPage, totalPages }

  return (
    <>
      <div className={`${classes.inputContainer} ${inputWrapperClassName}`}>
        {renderInput ? (
          renderInput(inputProps)
        ) : (
          <input {...inputProps} autoComplete="off" type="search" />
        )}
      </div>

      {showLoading &&
        isLoading &&
        !visibleResults &&
        (renderLoading ? (
          renderLoading()
        ) : (
          <div className={`${classes.loading} ${loadingClassName}`} role="status">
            <div aria-hidden="true" className={classes.loadingSpinner} />
            Searching...
          </div>
        ))}

      {/* biome-ignore lint/a11y/noStaticElementInteractions: Handles keyboard navigation between focusable search results. */}
      <div
        aria-busy={isLoading}
        className={`${classes.dialogResults} ${resultsContainerClassName}`}
        id={resultsId}
        onKeyDown={(event) => {
          if (!isLoading && (event.key === 'ArrowDown' || event.key === 'ArrowUp'))
            handleKeyboard(event, { inputRef, isOpen, results, resultsRef })
        }}
        ref={resultsRef}
      >
        <div
          className={`${classes.results} ${resultsClassName}`}
          style={isLoading && visibleResults ? { opacity: 0.65, pointerEvents: 'none' } : undefined}
        >
          <SearchResults<T> {...props} results={visibleResults} />
        </div>
      </div>

      {showPagination &&
        visibleResults &&
        (visiblePage > 1 || canGoNext) &&
        (renderPagination ? (
          renderPagination(pagination)
        ) : (
          <nav
            aria-label="Search result pages"
            className={`${classes.pagination} ${paginationClassName}`}
          >
            <button
              className={`${classes.paginationButton} ${paginationButtonClassName}`}
              disabled={isLoading || visiblePage <= 1}
              onClick={() => changePage(page - 1)}
              type="button"
            >
              {previousPageLabel}
            </button>

            <span className={classes.paginationStatus} role="status">
              Page {visiblePage}
              {pages !== undefined && ` of ${pages}`}
            </span>

            <button
              className={`${classes.paginationButton} ${paginationButtonClassName}`}
              disabled={isLoading || !canGoNext}
              onClick={() => changePage(page + 1)}
              type="button"
            >
              {nextPageLabel}
            </button>
          </nav>
        ))}
    </>
  )
}

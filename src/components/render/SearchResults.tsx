import React, { Fragment } from 'react'

import { type useSearch } from '../../hooks/useSearch.js'
import { type SearchDialogProps } from '../../lib/search-dialog.js'
import { type SearchResult } from '../../types.js'
import { type ThemeContextValue } from '../themes/index.js'
import { RenderedHeader } from './Header.js'
import { RenderedNoResults } from './NoResults.js'
import { RenderedResultError } from './ResultError.js'
import { RenderedResult } from './Results.js'

export type SearchResultsProps<T> = Pick<
  SearchDialogProps<T>,
  | 'renderError'
  | 'errorClassName'
  | 'showResultCount'
  | 'renderResultsHeader'
  | 'resultsHeaderClassName'
  | 'resultsListClassName'
  | 'renderResult'
  | 'onResultHover'
  | 'renderDate'
  | 'resultItemClassName'
  | 'renderNoResults'
  | 'noResultsClassName'
  | 'renderEmpty'
> & {
  query: string
  results: ReturnType<typeof useSearch<T>>['results']
  error: ReturnType<typeof useSearch<T>>['error']
  isLoading: boolean
  clickResult: (result: SearchResult<T>) => void
  themeConfig: ThemeContextValue
}

export function SearchResults<T>({
  query,
  results,
  error,
  isLoading,
  renderError,
  errorClassName = '',
  renderEmpty,
  showResultCount = true,
  renderResultsHeader,
  resultsHeaderClassName = '',
  resultsListClassName = '',
  renderResult,
  onResultHover,
  renderDate = true,
  resultItemClassName = '',
  renderNoResults,
  noResultsClassName = '',
  clickResult,
  themeConfig,
}: SearchResultsProps<T>) {
  if (error) {
    return renderError ? (
      renderError(error)
    ) : (
      <RenderedResultError
        error={error}
        errorClassName={errorClassName}
        themeConfig={themeConfig}
      />
    )
  }

  if (!results) return isLoading ? null : renderEmpty?.()

  const { found, hits } = results

  return (
    <>
      {showResultCount &&
        (renderResultsHeader ? (
          renderResultsHeader(found)
        ) : (
          <RenderedHeader
            found={found}
            resultsHeaderClassName={resultsHeaderClassName}
            themeConfig={themeConfig}
          />
        ))}

      {hits.length > 0 ? (
        <div className={`${themeConfig.classes.resultsList} ${resultsListClassName}`}>
          {hits.map((result, index) => (
            <Fragment
              key={`${result.collection ?? ''}:${result.document?.id ?? result.id ?? index}`}
            >
              {renderResult ? (
                renderResult(result, index, { onClick: clickResult, onHover: onResultHover })
              ) : (
                <RenderedResult<T>
                  index={index}
                  onResultClick={clickResult}
                  onResultHover={onResultHover}
                  renderDate={renderDate}
                  result={result}
                  resultItemClassName={resultItemClassName}
                  themeConfig={themeConfig}
                />
              )}
            </Fragment>
          ))}
        </div>
      ) : renderNoResults ? (
        renderNoResults(query)
      ) : (
        <RenderedNoResults
          noResultsClassName={noResultsClassName}
          query={query}
          themeConfig={themeConfig}
        />
      )}
    </>
  )
}

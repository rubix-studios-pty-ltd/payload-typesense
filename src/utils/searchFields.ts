import { type SearchMode, type TypesenseCollectionConfig, type TypesenseConfig } from '../types.js'

export const getSearchFields = (settings: TypesenseCollectionConfig): string[] =>
  (settings.searchFields?.length
    ? settings.searchFields
    : ['title', 'content', 'description']
  ).filter((field) => field !== 'embedding' && /^[a-zA-Z0-9_.-]+$/.test(field))

export const getResultFields = (settings: TypesenseCollectionConfig): string[] => [
  ...new Set(
    [
      'id',
      'slug',
      'createdAt',
      'updatedAt',
      ...getSearchFields(settings),
      ...(settings.facetFields ?? []),
      ...(settings.sortFields ?? []),
    ].filter((field) => field !== 'embedding' && /^[a-zA-Z0-9_.-]+$/.test(field))
  ),
]

export const getSortFields = (settings: TypesenseCollectionConfig, mode: SearchMode): string[] => [
  'createdAt',
  'updatedAt',
  '_text_match',
  ...(mode !== 'keyword' ? ['_vector_distance'] : []),
  ...(settings.sortFields ?? []).filter(
    (field) => !['embedding', '_text_match', '_vector_distance'].includes(field)
  ),
]

export const getVerificationFields = (
  settings: TypesenseCollectionConfig,
  vector?: TypesenseConfig['vectorSearch']
): string[] => [
  ...new Set(
    [
      ...getResultFields(settings),
      ...(vector?.enabled
        ? vector.embedFrom?.length
          ? vector.embedFrom
          : getSearchFields(settings)
        : []),
    ].filter((field) => field !== 'embedding' && /^[a-zA-Z0-9_.-]+$/.test(field))
  ),
]

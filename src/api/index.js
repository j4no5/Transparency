import { searchRecords, getStatistics, getRecordById, getMetadata } from './ftsData'
import { searchCordisProjects } from './cordis'
import { searchEUDatasets } from './euOpenData'

export async function searchAll(query, filters = {}) {
  const ftsResults = searchRecords(query, filters)

  let cordisResults = []
  if (!filters.sourceFilter || filters.sourceFilter === 'cordis') {
    try {
      const cordisData = await searchCordisProjects(query)
      cordisResults = cordisData.results
    } catch {
      cordisResults = []
    }
  }

  const allResults =
    filters.sourceFilter === 'fts'
      ? ftsResults
      : filters.sourceFilter === 'cordis'
        ? cordisResults
        : [...ftsResults, ...cordisResults]

  if (filters.sortBy) {
    const direction = filters.sortDirection === 'asc' ? 1 : -1
    allResults.sort((a, b) => {
      if (filters.sortBy === 'amount') {
        return ((a.contractedAmount || 0) - (b.contractedAmount || 0)) * direction
      }
      if (filters.sortBy === 'year') {
        return ((a.year || 0) - (b.year || 0)) * direction
      }
      if (filters.sortBy === 'name') {
        return (a.beneficiaryName || '').localeCompare(b.beneficiaryName || '') * direction
      }
      return 0
    })
  }

  return allResults
}

export { getStatistics, getRecordById, getMetadata, searchRecords, searchCordisProjects, searchEUDatasets }

/**
 * EU Open Data Portal API client
 *
 * Search API: https://data.europa.eu/api/hub/search/
 * Registry API: https://data.europa.eu/api/hub/repo/
 * Docs: https://dataeuropa.gitlab.io/data-provider-manual/api-documentation/
 */

const SEARCH_API = '/api/europa/api/hub/search/datasets'

export async function searchEUDatasets(query, options = {}) {
  const { page = 0, limit = 10 } = options

  try {
    const params = new URLSearchParams({
      q: query,
      limit: String(limit),
      page: String(page),
      facets: 'true',
    })

    const response = await fetch(`${SEARCH_API}?${params}`)

    if (!response.ok) {
      throw new Error(`EU Open Data API returned ${response.status}`)
    }

    const data = await response.json()
    return normalizeEUDataResults(data)
  } catch (error) {
    console.warn('EU Open Data API unavailable, using fallback:', error.message)
    return getFallbackDatasets(query)
  }
}

function normalizeEUDataResults(data) {
  if (!data?.result?.results) return { results: [], total: 0 }

  return {
    results: data.result.results.map((dataset) => ({
      id: dataset.id,
      title: dataset.title?.en || Object.values(dataset.title || {})[0] || 'Untitled',
      description:
        dataset.description?.en || Object.values(dataset.description || {})[0] || '',
      publisher: dataset.catalog?.publisher?.name || 'European Commission',
      modified: dataset.modification_date || dataset.issued,
      formats: dataset.distributions?.map((d) => d.format?.label) || [],
      url: `https://data.europa.eu/data/datasets/${dataset.id}`,
      categories: dataset.categories || [],
    })),
    total: data.result.count || 0,
  }
}

function getFallbackDatasets(query) {
  const datasets = [
    {
      id: 'fts-2024',
      title: 'Financial Transparency System (FTS) - EU Budget Recipients',
      description:
        'Complete dataset of beneficiaries receiving funds from the EU budget under direct and indirect management. Updated annually.',
      publisher: 'European Commission - DG Budget',
      modified: '2024-06-15',
      formats: ['XLSX', 'CSV', 'XML'],
      url: 'https://data.europa.eu/data/datasets/fts',
      categories: ['budget', 'transparency', 'grants'],
    },
    {
      id: 'tr-2024',
      title: 'EU Transparency Register - Interest Representatives',
      description:
        'Registry of organisations and individuals engaged in activities aimed at influencing EU policy-making and implementation.',
      publisher: 'European Parliament / European Commission',
      modified: '2024-09-01',
      formats: ['XML', 'XLSX'],
      url: 'https://data.europa.eu/data/datasets/transparency-register',
      categories: ['lobbying', 'transparency', 'governance'],
    },
    {
      id: 'cordis-he-2024',
      title: 'CORDIS - EU Research Projects under Horizon Europe (2021-2027)',
      description:
        'All research and innovation projects funded under Horizon Europe framework programme with participating organisations and funding details.',
      publisher: 'European Commission - DG Research and Innovation',
      modified: '2024-10-01',
      formats: ['CSV', 'JSON', 'XML', 'XLSX'],
      url: 'https://data.europa.eu/data/datasets/cordis-eu-research-projects-under-horizon-europe-2021-2027',
      categories: ['research', 'innovation', 'science'],
    },
    {
      id: 'esif-2024',
      title: 'European Structural and Investment Funds (ESIF) - Finance Data',
      description:
        'Financial implementation data for the European Regional Development Fund, European Social Fund, and Cohesion Fund.',
      publisher: 'European Commission - DG Regional and Urban Policy',
      modified: '2024-07-15',
      formats: ['CSV', 'XLSX'],
      url: 'https://cohesiondata.ec.europa.eu/',
      categories: ['structural funds', 'regional development', 'cohesion'],
    },
  ]

  if (!query) return { results: datasets, total: datasets.length }

  const q = query.toLowerCase()
  const filtered = datasets.filter(
    (d) =>
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.categories.some((c) => c.toLowerCase().includes(q))
  )

  return { results: filtered, total: filtered.length }
}

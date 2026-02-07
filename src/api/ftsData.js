import sampleData from '../data/sampleFts.json'

/**
 * FTS Data API client
 *
 * In production, this would fetch from:
 * - Bulk downloads: https://data.europa.eu/data/datasets/fts
 * - Community API: https://github.com/opendatakosovo/ec-fts-api
 *
 * For now, uses curated sample data modeled on real FTS export format.
 */

let cachedRecords = null

export function getAllRecords() {
  if (!cachedRecords) {
    cachedRecords = sampleData.records.map((record) => ({
      ...record,
      source: 'fts',
      sourceName: 'EU Financial Transparency System',
    }))
  }
  return cachedRecords
}

export function searchRecords(query, filters = {}) {
  let results = getAllRecords()

  if (query) {
    const q = query.toLowerCase()
    results = results.filter(
      (r) =>
        r.beneficiaryName.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.programmeName.toLowerCase().includes(q) ||
        r.responsibleDepartment.toLowerCase().includes(q) ||
        r.benefitingCountry.toLowerCase().includes(q) ||
        (r.tags && r.tags.some((t) => t.toLowerCase().includes(q)))
    )
  }

  if (filters.year) {
    results = results.filter((r) => r.year === filters.year)
  }

  if (filters.country) {
    results = results.filter((r) => r.beneficiaryCountryCode === filters.country)
  }

  if (filters.programme) {
    results = results.filter((r) => r.programmeName === filters.programme)
  }

  if (filters.fundingType) {
    results = results.filter((r) => r.fundingType === filters.fundingType)
  }

  if (filters.amountMin != null) {
    results = results.filter((r) => r.contractedAmount >= filters.amountMin)
  }

  if (filters.amountMax != null && filters.amountMax !== Infinity) {
    results = results.filter((r) => r.contractedAmount <= filters.amountMax)
  }

  if (filters.sortBy) {
    const direction = filters.sortDirection === 'asc' ? 1 : -1
    results.sort((a, b) => {
      if (filters.sortBy === 'amount') {
        return (a.contractedAmount - b.contractedAmount) * direction
      }
      if (filters.sortBy === 'year') {
        return (a.year - b.year) * direction
      }
      if (filters.sortBy === 'name') {
        return a.beneficiaryName.localeCompare(b.beneficiaryName) * direction
      }
      return 0
    })
  }

  return results
}

export function getRecordById(id) {
  return getAllRecords().find((r) => r.id === id)
}

export function getStatistics() {
  const records = getAllRecords()
  const totalFunding = records.reduce((sum, r) => sum + r.contractedAmount, 0)
  const uniqueBeneficiaries = new Set(records.map((r) => r.beneficiaryName)).size
  const uniqueProgrammes = new Set(records.map((r) => r.programmeName)).size
  const uniqueCountries = new Set(records.map((r) => r.beneficiaryCountryCode)).size

  const byProgramme = {}
  records.forEach((r) => {
    if (!byProgramme[r.programmeName]) {
      byProgramme[r.programmeName] = { name: r.programmeName, amount: 0, count: 0 }
    }
    byProgramme[r.programmeName].amount += r.contractedAmount
    byProgramme[r.programmeName].count += 1
  })

  const byCountry = {}
  records.forEach((r) => {
    const key = r.beneficiaryCountryCode
    if (!byCountry[key]) {
      byCountry[key] = { code: key, name: r.beneficiaryCountry, amount: 0, count: 0 }
    }
    byCountry[key].amount += r.contractedAmount
    byCountry[key].count += 1
  })

  const byYear = {}
  records.forEach((r) => {
    if (!byYear[r.year]) {
      byYear[r.year] = { year: r.year, amount: 0, count: 0 }
    }
    byYear[r.year].amount += r.contractedAmount
    byYear[r.year].count += 1
  })

  const topRecipients = Object.values(
    records.reduce((acc, r) => {
      if (!acc[r.beneficiaryName]) {
        acc[r.beneficiaryName] = {
          name: r.beneficiaryName,
          country: r.beneficiaryCountry,
          countryCode: r.beneficiaryCountryCode,
          totalAmount: 0,
          grantCount: 0,
        }
      }
      acc[r.beneficiaryName].totalAmount += r.contractedAmount
      acc[r.beneficiaryName].grantCount += 1
      return acc
    }, {})
  )
    .sort((a, b) => b.totalAmount - a.totalAmount)
    .slice(0, 10)

  return {
    totalFunding,
    totalRecords: records.length,
    uniqueBeneficiaries,
    uniqueProgrammes,
    uniqueCountries,
    byProgramme: Object.values(byProgramme).sort((a, b) => b.amount - a.amount),
    byCountry: Object.values(byCountry).sort((a, b) => b.amount - a.amount),
    byYear: Object.values(byYear).sort((a, b) => a.year - b.year),
    topRecipients,
  }
}

export function getMetadata() {
  return sampleData.metadata
}

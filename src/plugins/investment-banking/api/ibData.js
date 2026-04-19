import sampleData from '../data/sampleIbDeals.json'

let cachedDeals = null

export function getAllDeals() {
  if (!cachedDeals) {
    cachedDeals = sampleData.deals.map((deal) => ({
      ...deal,
      source: 'ib',
      sourceName: 'Investment Banking Fee Tracker',
      beneficiaryName: deal.bookrunner,
      beneficiaryCountry: deal.country,
      beneficiaryCountryCode: deal.countryCode,
      contractedAmount: deal.feeAmount,
      programmeName: deal.programme,
      subject: `${deal.dealName} - ${deal.role} (${deal.dealType})`,
    }))
  }
  return cachedDeals
}

export function searchDeals(query, filters = {}) {
  let results = getAllDeals()

  if (query) {
    const q = query.toLowerCase()
    results = results.filter(
      (d) =>
        d.dealName.toLowerCase().includes(q) ||
        d.bookrunner.toLowerCase().includes(q) ||
        d.issuer.toLowerCase().includes(q) ||
        d.sector.toLowerCase().includes(q) ||
        d.programme.toLowerCase().includes(q) ||
        (d.tags && d.tags.some((t) => t.toLowerCase().includes(q)))
    )
  }

  if (filters.year) {
    results = results.filter((d) => d.year === filters.year)
  }

  if (filters.country) {
    results = results.filter((d) => d.countryCode === filters.country)
  }

  if (filters.programme) {
    results = results.filter((d) => d.programmeName === filters.programme)
  }

  if (filters.fundingType) {
    results = results.filter((d) => d.dealType === filters.fundingType)
  }

  if (filters.amountMin != null) {
    results = results.filter((d) => d.feeAmount >= filters.amountMin)
  }

  if (filters.amountMax != null && filters.amountMax !== Infinity) {
    results = results.filter((d) => d.feeAmount <= filters.amountMax)
  }

  if (filters.sortBy) {
    const direction = filters.sortDirection === 'asc' ? 1 : -1
    results.sort((a, b) => {
      if (filters.sortBy === 'amount') {
        return (a.feeAmount - b.feeAmount) * direction
      }
      if (filters.sortBy === 'year') {
        return (a.year - b.year) * direction
      }
      if (filters.sortBy === 'name') {
        return a.bookrunner.localeCompare(b.bookrunner) * direction
      }
      return 0
    })
  }

  return results
}

export function getIbStatistics() {
  const deals = getAllDeals()
  const totalFees = deals.reduce((sum, d) => sum + d.feeAmount, 0)
  const uniqueBookrunners = new Set(deals.map((d) => d.bookrunner)).size
  const uniqueDeals = new Set(deals.map((d) => d.dealName)).size
  const totalDealVolume = [...new Set(deals.map((d) => d.dealName))].reduce((sum, name) => {
    const deal = deals.find((d) => d.dealName === name)
    return sum + deal.dealSize
  }, 0)

  const byBookrunner = {}
  deals.forEach((d) => {
    if (!byBookrunner[d.bookrunner]) {
      byBookrunner[d.bookrunner] = { name: d.bookrunner, amount: 0, count: 0 }
    }
    byBookrunner[d.bookrunner].amount += d.feeAmount
    byBookrunner[d.bookrunner].count += 1
  })

  const byDealType = {}
  deals.forEach((d) => {
    if (!byDealType[d.dealType]) {
      byDealType[d.dealType] = { name: d.dealType, amount: 0, count: 0 }
    }
    byDealType[d.dealType].amount += d.feeAmount
    byDealType[d.dealType].count += 1
  })

  const bySector = {}
  deals.forEach((d) => {
    if (!bySector[d.sector]) {
      bySector[d.sector] = { name: d.sector, amount: 0, count: 0 }
    }
    bySector[d.sector].amount += d.feeAmount
    bySector[d.sector].count += 1
  })

  return {
    totalFees,
    totalDealVolume,
    uniqueBookrunners,
    uniqueDeals,
    dealCount: deals.length,
    byBookrunner: Object.values(byBookrunner).sort((a, b) => b.amount - a.amount),
    byDealType: Object.values(byDealType).sort((a, b) => b.amount - a.amount),
    bySector: Object.values(bySector).sort((a, b) => b.amount - a.amount),
  }
}

export function getDealById(id) {
  return getAllDeals().find((d) => d.id === id)
}

export function getMetadata() {
  return sampleData.metadata
}

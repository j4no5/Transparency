import { useState, useEffect, useRef, useCallback } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import SearchBar from './components/SearchBar'
import FilterPanel from './components/FilterPanel'
import StatsCards from './components/StatsCards'
import ResultsTable from './components/ResultsTable'
import FundingCharts from './components/FundingCharts'
import GrantDetail from './components/GrantDetail'
import DataSourcesPanel from './components/DataSourcesPanel'
import Footer from './components/Footer'
import { searchAll, getStatistics } from './api'

const EMPTY_FILTERS = {
  year: null,
  country: null,
  programme: null,
  fundingType: null,
  amountMin: null,
  amountMax: null,
  sourceFilter: null,
  sortBy: null,
  sortDirection: 'desc',
}

export default function App() {
  const [query, setQuery] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [results, setResults] = useState([])
  const [stats, setStats] = useState(null)
  const [selectedGrant, setSelectedGrant] = useState(null)
  const [loading, setLoading] = useState(false)
  const searchRef = useRef(null)

  // Load initial stats
  useEffect(() => {
    const s = getStatistics()
    setStats(s)
  }, [])

  // Load initial results (all data)
  useEffect(() => {
    performSearch('', EMPTY_FILTERS)
  }, [])

  const performSearch = useCallback(async (searchQuery, searchFilters) => {
    setLoading(true)
    try {
      const data = await searchAll(searchQuery, searchFilters)
      setResults(data)
    } catch (err) {
      console.error('Search failed:', err)
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  function handleSearch(q) {
    setActiveQuery(q)
    performSearch(q, filters)
  }

  function handleFilterChange(newFilters) {
    setFilters(newFilters)
    performSearch(activeQuery, newFilters)
  }

  function handleResetFilters() {
    setFilters(EMPTY_FILTERS)
    performSearch(activeQuery, EMPTY_FILTERS)
  }

  function scrollToSearch() {
    searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Handle URL-based grant selection
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const grantId = params.get('grant')
    if (grantId && results.length > 0) {
      const grant = results.find((r) => r.id === grantId)
      if (grant) setSelectedGrant(grant)
    }
  }, [results])

  // Close grant detail on Escape
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') setSelectedGrant(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <HeroSection onScrollToSearch={scrollToSearch} />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          {/* Search Section */}
          <section ref={searchRef} className="mb-8">
            <div className="glass-card p-6 shadow-lg">
              <SearchBar
                value={query}
                onChange={setQuery}
                onSearch={handleSearch}
                resultCount={activeQuery ? results.length : null}
              />
            </div>
          </section>

          {/* Stats */}
          {stats && (
            <section className="mb-6">
              <StatsCards stats={stats} />
            </section>
          )}

          {/* Filters */}
          <section className="mb-6">
            <FilterPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
            />
          </section>

          {/* Charts */}
          {stats && (
            <section className="mb-6">
              <FundingCharts stats={stats} />
            </section>
          )}

          {/* Results */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {activeQuery ? 'Search Results' : 'All Tracked Grants'}
              </h2>
              {loading && (
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <div className="w-4 h-4 border-2 border-eu-blue/30 border-t-eu-blue rounded-full animate-spin" />
                  Searching...
                </div>
              )}
            </div>
            <ResultsTable results={results} onSelectGrant={setSelectedGrant} />
          </section>

          {/* Data Sources Info */}
          <section className="mb-8">
            <DataSourcesPanel />
          </section>
        </div>
      </main>

      <Footer />

      {/* Grant Detail Modal */}
      {selectedGrant && (
        <GrantDetail
          grant={selectedGrant}
          onClose={() => setSelectedGrant(null)}
        />
      )}
    </div>
  )
}

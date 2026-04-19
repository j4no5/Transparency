import { useState } from 'react'
import { Filter, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'
import { EU_PROGRAMMES, FUNDING_TYPES, AMOUNT_RANGES, YEARS } from '../utils/constants'
import { formatCompactCurrency } from '../utils/formatters'

export default function FilterPanel({ filters, onFilterChange, onReset }) {
  const [expanded, setExpanded] = useState(false)

  const activeFilterCount = Object.values(filters).filter(
    (v) => v != null && v !== '' && v !== undefined
  ).length

  return (
    <div className="glass-card overflow-hidden">
      {/* Toggle bar */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-eu-blue" />
          <span className="text-sm font-medium text-gray-700">Filters</span>
          {activeFilterCount > 0 && (
            <span className="badge-blue">{activeFilterCount} active</span>
          )}
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {/* Filter controls */}
      {expanded && (
        <div className="px-5 pb-4 pt-1 border-t border-gray-100 fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Year */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Year</label>
              <select
                value={filters.year || ''}
                onChange={(e) =>
                  onFilterChange({ ...filters, year: e.target.value ? Number(e.target.value) : null })
                }
                className="filter-select w-full"
              >
                <option value="">All years</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Programme */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Programme</label>
              <select
                value={filters.programme || ''}
                onChange={(e) =>
                  onFilterChange({ ...filters, programme: e.target.value || null })
                }
                className="filter-select w-full"
              >
                <option value="">All programmes</option>
                {EU_PROGRAMMES.map((p) => (
                  <option key={p} value={p}>
                    {p.length > 50 ? p.slice(0, 50) + '...' : p}
                  </option>
                ))}
              </select>
            </div>

            {/* Funding type */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Funding Type
              </label>
              <select
                value={filters.fundingType || ''}
                onChange={(e) =>
                  onFilterChange({ ...filters, fundingType: e.target.value || null })
                }
                className="filter-select w-full"
              >
                <option value="">All types</option>
                {FUNDING_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount range */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Amount Range
              </label>
              <select
                value={
                  filters.amountMin != null
                    ? `${filters.amountMin}-${filters.amountMax}`
                    : ''
                }
                onChange={(e) => {
                  if (!e.target.value) {
                    onFilterChange({ ...filters, amountMin: null, amountMax: null })
                  } else {
                    const range = AMOUNT_RANGES.find(
                      (r) => `${r.min}-${r.max}` === e.target.value
                    )
                    if (range) {
                      onFilterChange({
                        ...filters,
                        amountMin: range.min,
                        amountMax: range.max,
                      })
                    }
                  }
                }}
                className="filter-select w-full"
              >
                <option value="">Any amount</option>
                {AMOUNT_RANGES.map((r) => (
                  <option key={r.label} value={`${r.min}-${r.max}`}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Data source */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Data Source
              </label>
              <select
                value={filters.sourceFilter || ''}
                onChange={(e) =>
                  onFilterChange({ ...filters, sourceFilter: e.target.value || null })
                }
                className="filter-select w-full"
              >
                <option value="">All sources</option>
                <option value="fts">FTS (Financial Transparency System)</option>
                <option value="cordis">CORDIS (Research Projects)</option>
                <option value="ib">IB (Investment Banking Fees)</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Sort By</label>
              <select
                value={filters.sortBy || ''}
                onChange={(e) =>
                  onFilterChange({
                    ...filters,
                    sortBy: e.target.value || null,
                    sortDirection: filters.sortDirection || 'desc',
                  })
                }
                className="filter-select w-full"
              >
                <option value="">Default</option>
                <option value="amount">Amount</option>
                <option value="year">Year</option>
                <option value="name">Organisation Name</option>
              </select>
            </div>

            {/* Sort direction */}
            {filters.sortBy && (
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Direction
                </label>
                <select
                  value={filters.sortDirection || 'desc'}
                  onChange={(e) =>
                    onFilterChange({ ...filters, sortDirection: e.target.value })
                  }
                  className="filter-select w-full"
                >
                  <option value="desc">Descending</option>
                  <option value="asc">Ascending</option>
                </select>
              </div>
            )}

            {/* Reset */}
            <div className="flex items-end">
              <button onClick={onReset} className="btn-secondary flex items-center gap-1.5 w-full justify-center">
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

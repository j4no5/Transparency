import { useState } from 'react'
import {
  ChevronRight,
  ExternalLink,
  MapPin,
  Calendar,
  Tag,
  ArrowUpDown,
  ChevronLeft,
} from 'lucide-react'
import { formatCurrency, formatDate, truncate, getCountryFlag } from '../utils/formatters'

const PAGE_SIZE = 10

export default function ResultsTable({ results, onSelectGrant }) {
  const [page, setPage] = useState(0)

  const totalPages = Math.ceil(results.length / PAGE_SIZE)
  const pageResults = results.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  if (results.length === 0) {
    return (
      <div className="glass-card p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ArrowUpDown className="w-7 h-7 text-gray-300" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700">No results found</h3>
        <p className="text-sm text-gray-400 mt-1">
          Try adjusting your search terms or filters
        </p>
      </div>
    )
  }

  return (
    <div className="glass-card overflow-hidden">
      {/* Desktop table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/80 border-b border-gray-200">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Organisation
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Programme
              </th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="text-center px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Year
              </th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Source
              </th>
              <th className="px-5 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {pageResults.map((record) => (
              <tr
                key={record.id}
                className="table-row"
                onClick={() => onSelectGrant(record)}
              >
                <td className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-gray-900">
                        {record.beneficiaryName}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                        {record.beneficiaryCountryCode && (
                          <>
                            <span>{getCountryFlag(record.beneficiaryCountryCode)}</span>
                            <span>{record.beneficiaryCountry}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="text-sm text-gray-700">
                    {truncate(record.programmeName, 40)}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {truncate(record.subject, 60)}
                  </div>
                </td>
                <td className="px-5 py-4 text-right">
                  <span className="font-semibold text-sm text-gray-900 font-mono">
                    {formatCurrency(record.contractedAmount)}
                  </span>
                </td>
                <td className="px-5 py-4 text-center">
                  <span className="badge-blue">{record.year}</span>
                </td>
                <td className="px-5 py-4">
                  <SourceBadge source={record.source} />
                </td>
                <td className="px-5 py-4">
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="lg:hidden divide-y divide-gray-100">
        {pageResults.map((record) => (
          <button
            key={record.id}
            onClick={() => onSelectGrant(record)}
            className="w-full text-left px-4 py-4 hover:bg-gray-50/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-gray-900">
                  {record.beneficiaryName}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  {record.beneficiaryCountryCode && (
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {getCountryFlag(record.beneficiaryCountryCode)}{' '}
                      {record.beneficiaryCountry}
                    </span>
                  )}
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {record.year}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1.5">{truncate(record.subject, 80)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <SourceBadge source={record.source} />
                  {record.tags?.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="badge bg-gray-100 text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="font-semibold text-sm text-gray-900 font-mono">
                  {formatCurrency(record.contractedAmount)}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3 bg-gray-50/50 border-t border-gray-100">
          <div className="text-xs text-gray-500">
            Showing {page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, results.length)}{' '}
            of {results.length}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="p-1.5 rounded-lg hover:bg-gray-200/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                  i === page
                    ? 'bg-eu-blue text-white'
                    : 'text-gray-600 hover:bg-gray-200/80'
                }`}
              >
                {i + 1}
              </button>
            )).slice(Math.max(0, page - 2), page + 3)}
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page === totalPages - 1}
              className="p-1.5 rounded-lg hover:bg-gray-200/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function SourceBadge({ source }) {
  const styles = {
    fts: 'bg-eu-blue/10 text-eu-blue',
    cordis: 'bg-accent-green/10 text-accent-green',
    ib: 'bg-red-100 text-red-700',
  }
  const labels = {
    fts: 'FTS',
    cordis: 'CORDIS',
    ib: 'IB Fees',
  }

  return (
    <span className={`badge ${styles[source] || 'bg-gray-100 text-gray-600'}`}>
      {labels[source] || source}
    </span>
  )
}

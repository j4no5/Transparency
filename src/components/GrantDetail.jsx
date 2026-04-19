import {
  X,
  ExternalLink,
  Building2,
  MapPin,
  Calendar,
  Euro,
  FileText,
  Tag,
  Landmark,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react'
import { useState } from 'react'
import { formatCurrency, formatDate, getCountryFlag, calculatePercentage } from '../utils/formatters'

export default function GrantDetail({ grant, onClose }) {
  const [copied, setCopied] = useState(false)

  if (!grant) return null

  function copyLink() {
    const url = `${window.location.origin}?grant=${grant.id}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const disbursementRate = calculatePercentage(grant.consumedAmount, grant.contractedAmount)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 pb-8 px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-2xl max-h-full overflow-y-auto glass-card shadow-2xl slide-in">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-4 flex items-start justify-between gap-4 z-10">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`badge ${
                  grant.source === 'fts'
                    ? 'bg-eu-blue/10 text-eu-blue'
                    : grant.source === 'ib'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-accent-green/10 text-accent-green'
                }`}
              >
                {grant.source === 'fts' ? 'FTS' : grant.source === 'ib' ? 'IB Fees' : 'CORDIS'}
              </span>
              <span className="badge bg-gray-100 text-gray-600">{grant.year}</span>
              <span className="text-xs text-gray-400 font-mono">{grant.id}</span>
            </div>
            <h2 className="text-lg font-bold text-gray-900 mt-2 leading-snug">
              {grant.beneficiaryName}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={copyLink}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Copy link"
            >
              {copied ? (
                <Check className="w-4 h-4 text-accent-green" />
              ) : (
                <Copy className="w-4 h-4 text-gray-400" />
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Subject */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Subject / Purpose
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">{grant.subject}</p>
          </div>

          {/* Financial overview */}
          {grant.source === 'ib' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-red-50 rounded-xl p-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                  <Euro className="w-3.5 h-3.5" />
                  Advisory Fee
                </div>
                <div className="text-lg font-bold text-red-700 font-mono">
                  {formatCurrency(grant.feeAmount)}
                </div>
                {grant.feeBasisPoints && (
                  <div className="text-xs text-gray-400 mt-1">
                    {grant.feeBasisPoints} bps of deal size
                  </div>
                )}
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                  <Euro className="w-3.5 h-3.5" />
                  Deal Size
                </div>
                <div className="text-lg font-bold text-gray-700 font-mono">
                  {formatCurrency(grant.dealSize)}
                </div>
              </div>
              {grant.coupon != null && (
                <div className="bg-eu-light/40 rounded-xl p-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                    <Euro className="w-3.5 h-3.5" />
                    Coupon / Rating
                  </div>
                  <div className="text-lg font-bold text-eu-blue font-mono">
                    {grant.coupon}%
                  </div>
                  {grant.rating && (
                    <div className="text-xs text-gray-400 mt-1">Rating: {grant.rating}</div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-eu-light/40 rounded-xl p-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                  <Euro className="w-3.5 h-3.5" />
                  Contracted
                </div>
                <div className="text-lg font-bold text-eu-blue font-mono">
                  {formatCurrency(grant.contractedAmount)}
                </div>
              </div>
              {grant.commitmentAmount && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                    <Euro className="w-3.5 h-3.5" />
                    Total Commitment
                  </div>
                  <div className="text-lg font-bold text-gray-700 font-mono">
                    {formatCurrency(grant.commitmentAmount)}
                  </div>
                </div>
              )}
              {grant.consumedAmount && (
                <div className="bg-accent-green/5 rounded-xl p-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                    <Euro className="w-3.5 h-3.5" />
                    Disbursed
                  </div>
                  <div className="text-lg font-bold text-accent-green font-mono">
                    {formatCurrency(grant.consumedAmount)}
                  </div>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                      <span>Disbursement rate</span>
                      <span className="font-medium">{disbursementRate}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-green rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(disbursementRate, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {grant.source === 'ib' ? (
              <>
                <DetailItem icon={Building2} label="Issuer" value={grant.issuer} />
                <DetailItem icon={FileText} label="Deal Type" value={grant.dealType} />
                <DetailItem icon={Landmark} label="Role" value={grant.role} />
                <DetailItem icon={Landmark} label="Programme" value={grant.programmeName} />
                <DetailItem icon={FileText} label="Sector" value={grant.sector} />
                <DetailItem
                  icon={MapPin}
                  label="Country"
                  value={
                    grant.beneficiaryCountryCode
                      ? `${getCountryFlag(grant.beneficiaryCountryCode)} ${grant.beneficiaryCountry}`
                      : grant.beneficiaryCountry
                  }
                />
                <DetailItem
                  icon={Calendar}
                  label="Settlement Date"
                  value={formatDate(grant.settlementDate)}
                />
                {grant.maturity && (
                  <DetailItem
                    icon={Calendar}
                    label="Maturity"
                    value={formatDate(grant.maturity)}
                  />
                )}
              </>
            ) : (
              <>
                <DetailItem
                  icon={Landmark}
                  label="Programme"
                  value={grant.programmeName}
                />
                <DetailItem
                  icon={Building2}
                  label="Responsible Department"
                  value={grant.responsibleDepartment}
                />
                <DetailItem
                  icon={MapPin}
                  label="Beneficiary Country"
                  value={
                    grant.beneficiaryCountryCode
                      ? `${getCountryFlag(grant.beneficiaryCountryCode)} ${grant.beneficiaryCountry}`
                      : grant.beneficiaryCountry
                  }
                />
                {grant.benefitingCountry && (
                  <DetailItem
                    icon={MapPin}
                    label="Benefiting Country"
                    value={grant.benefitingCountry}
                  />
                )}
                <DetailItem
                  icon={Calendar}
                  label="Project Period"
                  value={
                    grant.projectStartDate
                      ? `${formatDate(grant.projectStartDate)} - ${formatDate(grant.projectEndDate)}`
                      : 'N/A'
                  }
                />
                {grant.fundingType && (
                  <DetailItem
                    icon={FileText}
                    label="Funding Type"
                    value={grant.fundingType}
                  />
                )}
                {grant.contractType && (
                  <DetailItem
                    icon={FileText}
                    label="Contract Type"
                    value={grant.contractType}
                  />
                )}
                {grant.managementType && (
                  <DetailItem
                    icon={Landmark}
                    label="Management Type"
                    value={grant.managementType}
                  />
                )}
                {grant.budgetLine && (
                  <DetailItem
                    icon={FileText}
                    label="Budget Line"
                    value={grant.budgetLine}
                    fullWidth
                  />
                )}
              </>
            )}
          </div>

          {/* Tags */}
          {grant.tags && grant.tags.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Topics
              </h3>
              <div className="flex flex-wrap gap-2">
                {grant.tags.map((tag) => (
                  <span key={tag} className="badge bg-gray-100 text-gray-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Source links */}
          <div className="pt-4 border-t border-gray-100 space-y-2">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Verify This Data
            </h3>
            {grant.source === 'fts' && (
              <a
                href={`https://ec.europa.eu/budget/financial-transparency-system/analysis.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-eu-blue hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Search on EU Financial Transparency System
                <ArrowRight className="w-3.5 h-3.5 ml-auto" />
              </a>
            )}
            {grant.cordisUrl && (
              <a
                href={grant.cordisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent-green hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View on CORDIS
                <ArrowRight className="w-3.5 h-3.5 ml-auto" />
              </a>
            )}
            {grant.source === 'ib' && (
              <a
                href="https://ec.europa.eu/info/strategy/eu-budget/eu-borrower-investor-relations_en"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-red-700 hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                EU Borrower &amp; Investor Relations
                <ArrowRight className="w-3.5 h-3.5 ml-auto" />
              </a>
            )}
            {grant.vatNumber && (
              <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                <span>VAT: {grant.vatNumber}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailItem({ icon: Icon, label, value, fullWidth }) {
  return (
    <div className={`${fullWidth ? 'sm:col-span-2' : ''}`}>
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <div className="text-sm text-gray-700">{value}</div>
    </div>
  )
}

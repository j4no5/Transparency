import { Euro, Building2, FolderOpen, Globe } from 'lucide-react'
import { formatCompactCurrency, formatNumber } from '../utils/formatters'

export default function StatsCards({ stats }) {
  const cards = [
    {
      label: 'Total Funding',
      value: formatCompactCurrency(stats.totalFunding),
      subtitle: `${formatNumber(stats.totalRecords)} grants tracked`,
      icon: Euro,
      color: 'text-eu-blue',
      bgColor: 'bg-eu-blue/5',
    },
    {
      label: 'Organisations',
      value: formatNumber(stats.uniqueBeneficiaries),
      subtitle: 'Unique beneficiaries',
      icon: Building2,
      color: 'text-accent-green',
      bgColor: 'bg-accent-green/5',
    },
    {
      label: 'Programmes',
      value: formatNumber(stats.uniqueProgrammes),
      subtitle: 'EU funding programmes',
      icon: FolderOpen,
      color: 'text-accent-purple',
      bgColor: 'bg-accent-purple/5',
    },
    {
      label: 'Countries',
      value: formatNumber(stats.uniqueCountries),
      subtitle: 'Beneficiary countries',
      icon: Globe,
      color: 'text-accent-amber',
      bgColor: 'bg-accent-amber/5',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="stat-card fade-in">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {card.label}
              </p>
              <p className="text-2xl font-bold mt-1 text-gray-900">{card.value}</p>
              <p className="text-xs text-gray-400 mt-1">{card.subtitle}</p>
            </div>
            <div className={`p-2.5 rounded-xl ${card.bgColor}`}>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

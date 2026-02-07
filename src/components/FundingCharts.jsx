import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Treemap,
} from 'recharts'
import { BarChart3, PieChart as PieIcon, LayoutGrid } from 'lucide-react'
import { formatCurrency, formatCompactCurrency, getCountryFlag } from '../utils/formatters'

const COLORS = [
  '#003399',
  '#10b981',
  '#8b5cf6',
  '#f59e0b',
  '#ef4444',
  '#06b6d4',
  '#ec4899',
  '#14b8a6',
  '#f97316',
  '#6366f1',
]

export default function FundingCharts({ stats }) {
  const [activeChart, setActiveChart] = useState('programme')

  const tabs = [
    { id: 'programme', label: 'By Programme', icon: BarChart3 },
    { id: 'country', label: 'By Country', icon: PieIcon },
    { id: 'recipients', label: 'Top Recipients', icon: LayoutGrid },
  ]

  return (
    <div className="glass-card overflow-hidden">
      {/* Tab header */}
      <div className="flex items-center gap-1 px-4 pt-4 pb-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveChart(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeChart === tab.id
                ? 'bg-eu-blue/10 text-eu-blue'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Chart area */}
      <div className="p-5">
        {activeChart === 'programme' && (
          <ProgrammeChart data={stats.byProgramme} />
        )}
        {activeChart === 'country' && (
          <CountryChart data={stats.byCountry} />
        )}
        {activeChart === 'recipients' && (
          <RecipientsChart data={stats.topRecipients} />
        )}
      </div>
    </div>
  )
}

function ProgrammeChart({ data }) {
  const chartData = data.slice(0, 8).map((d) => ({
    ...d,
    shortName: shortenProgramme(d.name),
    amountM: d.amount / 1_000_000,
  }))

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Funding by EU Programme
      </h3>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              type="number"
              tickFormatter={(v) => `${v.toFixed(1)}M`}
              tick={{ fontSize: 11, fill: '#94a3b8' }}
            />
            <YAxis
              type="category"
              dataKey="shortName"
              width={180}
              tick={{ fontSize: 11, fill: '#64748b' }}
            />
            <Tooltip
              content={({ payload }) => {
                if (!payload?.length) return null
                const d = payload[0].payload
                return (
                  <div className="glass-card p-3 shadow-lg text-sm">
                    <div className="font-semibold text-gray-900">{d.name}</div>
                    <div className="text-eu-blue font-mono mt-1">
                      {formatCurrency(d.amount)}
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5">
                      {d.count} grant{d.count !== 1 ? 's' : ''}
                    </div>
                  </div>
                )
              }}
            />
            <Bar
              dataKey="amountM"
              radius={[0, 6, 6, 0]}
              maxBarSize={28}
            >
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function CountryChart({ data }) {
  const chartData = data.map((d, i) => ({
    ...d,
    fill: COLORS[i % COLORS.length],
    label: `${getCountryFlag(d.code)} ${d.name}`,
  }))

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Funding by Beneficiary Country
      </h3>
      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="h-[300px] w-full lg:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                dataKey="amount"
                paddingAngle={2}
                strokeWidth={2}
                stroke="#fff"
              >
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                content={({ payload }) => {
                  if (!payload?.length) return null
                  const d = payload[0].payload
                  return (
                    <div className="glass-card p-3 shadow-lg text-sm">
                      <div className="font-semibold text-gray-900">{d.label}</div>
                      <div className="font-mono mt-1" style={{ color: d.fill }}>
                        {formatCurrency(d.amount)}
                      </div>
                      <div className="text-gray-500 text-xs mt-0.5">
                        {d.count} grant{d.count !== 1 ? 's' : ''}
                      </div>
                    </div>
                  )
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2 w-full lg:w-auto">
          {chartData.map((d) => (
            <div key={d.code} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: d.fill }}
              />
              <span className="text-sm text-gray-700 flex-1">{d.label}</span>
              <span className="text-sm font-mono text-gray-900 font-medium">
                {formatCompactCurrency(d.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RecipientsChart({ data }) {
  const chartData = data.map((d) => ({
    ...d,
    amountM: d.totalAmount / 1_000_000,
    label: d.name.length > 35 ? d.name.slice(0, 35) + '...' : d.name,
  }))

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Top 10 Funding Recipients
      </h3>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              type="number"
              tickFormatter={(v) => `${v.toFixed(1)}M`}
              tick={{ fontSize: 11, fill: '#94a3b8' }}
            />
            <YAxis
              type="category"
              dataKey="label"
              width={220}
              tick={{ fontSize: 11, fill: '#64748b' }}
            />
            <Tooltip
              content={({ payload }) => {
                if (!payload?.length) return null
                const d = payload[0].payload
                return (
                  <div className="glass-card p-3 shadow-lg text-sm">
                    <div className="font-semibold text-gray-900">{d.name}</div>
                    <div className="text-xs text-gray-500">
                      {getCountryFlag(d.countryCode)} {d.country}
                    </div>
                    <div className="text-eu-blue font-mono mt-1">
                      {formatCurrency(d.totalAmount)}
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5">
                      {d.grantCount} grant{d.grantCount !== 1 ? 's' : ''} total
                    </div>
                  </div>
                )
              }}
            />
            <Bar dataKey="amountM" radius={[0, 6, 6, 0]} maxBarSize={24}>
              {chartData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function shortenProgramme(name) {
  const map = {
    'Citizens, Equality, Rights and Values Programme (CERV)': 'CERV',
    'LIFE Programme': 'LIFE',
    'Erasmus+': 'Erasmus+',
    'Humanitarian Aid (ECHO)': 'ECHO',
    'Neighbourhood, Development and International Cooperation Instrument (NDICI)': 'NDICI',
    'European Social Fund Plus (ESF+)': 'ESF+',
    'European Social Fund Plus (ESF+) / FEAD': 'ESF+ / FEAD',
    'Creative Europe Programme': 'Creative Europe',
    'Asylum, Migration and Integration Fund (AMIF)': 'AMIF',
    'Instrument for Pre-Accession Assistance (IPA III)': 'IPA III',
    'Horizon Europe': 'Horizon Europe',
    'Instrument contributing to Stability and Peace (IcSP)': 'IcSP',
  }
  return map[name] || (name.length > 30 ? name.slice(0, 30) + '...' : name)
}

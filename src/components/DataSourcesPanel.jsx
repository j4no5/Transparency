import { Database, ExternalLink, FileDown, Clock, AlertTriangle } from 'lucide-react'
import { DATA_SOURCES } from '../utils/constants'

export default function DataSourcesPanel() {
  return (
    <div className="glass-card p-6">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-4">
        <Database className="w-4 h-4 text-eu-blue" />
        About the Data
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DataSourceCard
          source={DATA_SOURCES.FTS}
          status="active"
          recordCount="30+"
          lastSync="Sample data"
          formats={['XLSX', 'CSV', 'XML']}
          notes="Covers EC direct/indirect management. ~25% of total EU budget. Bulk data from data.europa.eu."
        />
        <DataSourceCard
          source={DATA_SOURCES.CORDIS}
          status="active"
          recordCount="API"
          lastSync="Live API"
          formats={['JSON', 'CSV', 'XML']}
          notes="Research and innovation projects. REST API with OpenAPI docs."
        />
        <DataSourceCard
          source={DATA_SOURCES.TRANSPARENCY_REGISTER}
          status="planned"
          recordCount="-"
          lastSync="Coming soon"
          formats={['XML', 'XLSX']}
          notes="Self-declared lobbying/funding data. Bulk XML downloads available."
        />
        <DataSourceCard
          source={DATA_SOURCES.EU_OPEN_DATA}
          status="active"
          recordCount="Meta"
          lastSync="Live API"
          formats={['JSON', 'RDF', 'CSV']}
          notes="Central catalogue API for discovering additional EU funding datasets."
        />
        <DataSourceCard
          source={DATA_SOURCES.INVESTMENT_BANKING}
          status="active"
          recordCount="26+"
          lastSync="Sample data"
          formats={['JSON']}
          notes="Tracks advisory fees and underwriting mandates for EU/sovereign bonds and public-sector transactions (NGEU, SURE, EIB, member state green bonds)."
        />
      </div>

      <div className="mt-5 p-4 bg-amber-50/80 rounded-xl border border-amber-200/60">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800">Data Completeness Note</p>
            <p className="text-xs text-amber-700 mt-1 leading-relaxed">
              This dashboard currently shows sample data modeled on real EU Financial
              Transparency System exports. The FTS covers only direct and indirect management
              (~25% of EU budget). Shared management funds (structural funds) are managed by
              Member States and published separately. The European Court of Auditors (ECA
              Special Report 11/2025) found inconsistencies in NGO classification within FTS
              data. Full integration with live FTS bulk downloads and additional sources is
              planned.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataSourceCard({ source, status, recordCount, lastSync, formats, notes }) {
  const statusColors = {
    active: 'bg-accent-green/10 text-accent-green',
    planned: 'bg-amber-100 text-amber-700',
    inactive: 'bg-gray-100 text-gray-500',
  }

  return (
    <div className="p-4 bg-gray-50/60 rounded-xl border border-gray-100">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: source.color }}
          />
          <h4 className="text-sm font-semibold text-gray-800">{source.shortName}</h4>
        </div>
        <span className={`badge ${statusColors[status]}`}>
          {status}
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-2 leading-relaxed">{notes}</p>
      <div className="flex items-center gap-3 mt-3 text-[11px] text-gray-400">
        <span className="flex items-center gap-1">
          <FileDown className="w-3 h-3" />
          {formats.join(', ')}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {lastSync}
        </span>
      </div>
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-eu-blue hover:underline mt-2"
      >
        <ExternalLink className="w-3 h-3" />
        Visit source
      </a>
    </div>
  )
}

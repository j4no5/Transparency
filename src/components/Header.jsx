import { useState } from 'react'
import { Eye, Github, Database, ExternalLink, Menu, X, Info } from 'lucide-react'
import { DATA_SOURCES } from '../utils/constants'

export default function Header() {
  const [showSources, setShowSources] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-eu-dark/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 bg-eu-gold rounded-lg">
              <Eye className="w-5 h-5 text-eu-dark" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-tight tracking-tight">
                EU Funding Spotlight
              </h1>
              <p className="text-eu-gold/80 text-[11px] font-medium tracking-wider uppercase">
                NGO Transparency Dashboard
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => setShowSources(!showSources)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-300 hover:text-white
                         hover:bg-white/10 rounded-lg transition-colors"
            >
              <Database className="w-4 h-4" />
              Data Sources
            </button>
            <a
              href="https://ec.europa.eu/budget/financial-transparency-system/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-300 hover:text-white
                         hover:bg-white/10 rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Official FTS
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-300 hover:text-white
                         hover:bg-white/10 rounded-lg transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-white/10 bg-eu-dark/95 backdrop-blur-md px-4 py-3 space-y-2">
          <button
            onClick={() => { setShowSources(!showSources); setShowMobileMenu(false) }}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-300 hover:text-white rounded-lg"
          >
            <Database className="w-4 h-4" />
            Data Sources
          </button>
          <a
            href="https://ec.europa.eu/budget/financial-transparency-system/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-300 hover:text-white rounded-lg"
          >
            <ExternalLink className="w-4 h-4" />
            Official FTS
          </a>
        </div>
      )}

      {/* Data sources panel */}
      {showSources && (
        <div className="absolute top-full right-0 left-0 md:left-auto md:right-4 md:w-[480px] mt-1 mx-4 md:mx-0">
          <div className="glass-card p-5 shadow-xl fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Info className="w-4 h-4 text-eu-blue" />
                Data Sources
              </h3>
              <button
                onClick={() => setShowSources(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="space-y-3">
              {Object.values(DATA_SOURCES).map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: source.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gray-900">
                        {source.name}
                      </span>
                      <ExternalLink className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{source.description}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <p className="text-[11px] text-gray-400 leading-relaxed">
                This dashboard aggregates publicly available EU funding data.
                For authoritative information, always consult the official sources linked above.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

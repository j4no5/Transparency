import { Eye, Heart, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-eu-dark border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center justify-center w-8 h-8 bg-eu-gold rounded-lg">
                <Eye className="w-4 h-4 text-eu-dark" />
              </div>
              <span className="text-white font-bold">EU Funding Spotlight</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              An open-source transparency tool making EU NGO funding data accessible
              to citizens, journalists, and researchers.
            </p>
          </div>

          {/* Official Sources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Official Data Sources</h4>
            <ul className="space-y-2">
              {[
                { name: 'EU Financial Transparency System', url: 'https://ec.europa.eu/budget/financial-transparency-system/' },
                { name: 'EU Open Data Portal', url: 'https://data.europa.eu/' },
                { name: 'CORDIS Research Database', url: 'https://cordis.europa.eu/' },
                { name: 'EU Transparency Register', url: 'https://transparency-register.europa.eu/' },
                { name: 'Cohesion Data Portal', url: 'https://cohesiondata.ec.europa.eu/' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-eu-gold flex items-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">About This Project</h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              This dashboard aggregates publicly available data about EU funding to
              non-governmental organisations. It aims to make this niche but
              important information more accessible for democratic accountability.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              All data should be verified against official sources. This tool is
              for informational purposes only.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            Data sourced from public EU databases. Not affiliated with EU institutions.
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-400" /> for transparency and democracy
          </p>
        </div>
      </div>
    </footer>
  )
}

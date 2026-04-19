import { Shield, ArrowDown } from 'lucide-react'

export default function HeroSection({ onScrollToSearch }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-eu-dark via-eu-blue to-eu-dark py-16 sm:py-20 lg:py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Stars decoration */}
      <div className="absolute top-8 right-8 opacity-10">
        <svg width="120" height="120" viewBox="0 0 100 100">
          <g fill="#FFCC00">
            <polygon points="50,5 52,12 58,12 53,16 55,22 50,18 45,22 47,16 42,12 48,12" />
          </g>
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/10">
          <Shield className="w-4 h-4 text-eu-gold" />
          <span className="text-sm text-white/90 font-medium">
            Transparency for Democracy
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Spotlight on{' '}
          <span className="text-eu-gold">EU Public Finance</span>
        </h1>

        <p className="mt-5 text-lg sm:text-xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed">
          Search, explore, and understand EU NGO grants and investment banking fees.
          From sovereign bond mandates to humanitarian aid &mdash; making public finance truly transparent.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onScrollToSearch}
            className="btn-primary text-base px-8 py-3 bg-eu-gold text-eu-dark hover:bg-yellow-400 font-semibold"
          >
            Start Searching
          </button>
          <a
            href="https://ec.europa.eu/budget/financial-transparency-system/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-base px-6 py-3 bg-white/10 text-white border-white/20 hover:bg-white/20"
          >
            Official FTS Portal
          </a>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8 text-sm text-blue-200/60">
          <div>
            <div className="text-2xl font-bold text-white">7+</div>
            <div>Data sources</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <div className="text-2xl font-bold text-white">55+</div>
            <div>Tracked records</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <div className="text-2xl font-bold text-white">27</div>
            <div>EU countries</div>
          </div>
        </div>

        <button
          onClick={onScrollToSearch}
          className="mt-8 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors inline-flex animate-bounce"
          aria-label="Scroll to search"
        >
          <ArrowDown className="w-5 h-5 text-white/60" />
        </button>
      </div>
    </section>
  )
}

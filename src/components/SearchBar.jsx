import { useState, useRef, useEffect } from 'react'
import { Search, X, Sparkles } from 'lucide-react'

const SUGGESTIONS = [
  'Transparency International',
  'humanitarian aid',
  'climate',
  'democracy',
  'Erasmus+',
  'LIFE Programme',
  'human rights',
  'rule of law',
  'media freedom',
  'food security',
  'refugees',
  'digital rights',
  'gender equality',
  'biodiversity',
  'MSF',
  'WWF',
  'anti-corruption',
  'green bond',
  'NextGenerationEU',
  'BNP Paribas',
  'Goldman Sachs',
  'sovereign',
  'privatization',
]

export default function SearchBar({ value, onChange, onSearch, resultCount }) {
  const [focused, setFocused] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef(null)
  const suggestionsRef = useRef(null)

  const filteredSuggestions = value
    ? SUGGESTIONS.filter((s) => s.toLowerCase().includes(value.toLowerCase())).slice(0, 6)
    : SUGGESTIONS.slice(0, 8)

  useEffect(() => {
    function handleClickOutside(e) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onSearch(value)
      setShowSuggestions(false)
    }
    if (e.key === 'Escape') {
      setShowSuggestions(false)
      inputRef.current?.blur()
    }
  }

  function selectSuggestion(suggestion) {
    onChange(suggestion)
    onSearch(suggestion)
    setShowSuggestions(false)
  }

  return (
    <div className="relative w-full" ref={suggestionsRef}>
      <div className={`relative transition-all duration-200 ${focused ? 'scale-[1.01]' : ''}`}>
        <Search
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
            focused ? 'text-eu-blue' : 'text-gray-400'
          }`}
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => {
            setFocused(true)
            setShowSuggestions(true)
          }}
          onBlur={() => setFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder="Search NGOs, banks, programmes, bonds, topics..."
          className="search-input"
          aria-label="Search EU funding data"
        />
        {value && (
          <button
            onClick={() => {
              onChange('')
              onSearch('')
              inputRef.current?.focus()
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>

      {/* Result count indicator */}
      {resultCount != null && value && (
        <div className="mt-2 text-sm text-gray-500">
          Found <span className="font-semibold text-eu-blue">{resultCount}</span> result
          {resultCount !== 1 ? 's' : ''}
          {value && (
            <>
              {' '}
              for &ldquo;<span className="font-medium text-gray-700">{value}</span>&rdquo;
            </>
          )}
        </div>
      )}

      {/* Suggestions dropdown */}
      {showSuggestions && focused && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card shadow-lg overflow-hidden z-40 fade-in">
          <div className="p-2">
            <div className="px-3 py-1.5 text-[11px] font-medium text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              {value ? 'Suggestions' : 'Popular searches'}
            </div>
            {filteredSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                onMouseDown={() => selectSuggestion(suggestion)}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-eu-light/50 rounded-lg transition-colors text-left"
              >
                <Search className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                <span>
                  {value ? (
                    highlightMatch(suggestion, value)
                  ) : (
                    suggestion
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <span className="font-semibold text-eu-blue">{text.slice(idx, idx + query.length)}</span>
      {text.slice(idx + query.length)}
    </>
  )
}

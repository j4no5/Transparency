export const EU_PROGRAMMES = [
  'Citizens, Equality, Rights and Values Programme (CERV)',
  'LIFE Programme',
  'Erasmus+',
  'Humanitarian Aid (ECHO)',
  'Neighbourhood, Development and International Cooperation Instrument (NDICI)',
  'European Social Fund Plus (ESF+)',
  'European Social Fund Plus (ESF+) / FEAD',
  'Creative Europe Programme',
  'Asylum, Migration and Integration Fund (AMIF)',
  'Instrument for Pre-Accession Assistance (IPA III)',
  'Horizon Europe',
  'Instrument contributing to Stability and Peace (IcSP)',
]

export const EU_COUNTRIES = [
  { code: 'AT', name: 'Austria' },
  { code: 'BE', name: 'Belgium' },
  { code: 'BG', name: 'Bulgaria' },
  { code: 'HR', name: 'Croatia' },
  { code: 'CY', name: 'Cyprus' },
  { code: 'CZ', name: 'Czechia' },
  { code: 'DK', name: 'Denmark' },
  { code: 'EE', name: 'Estonia' },
  { code: 'FI', name: 'Finland' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'GR', name: 'Greece' },
  { code: 'HU', name: 'Hungary' },
  { code: 'IE', name: 'Ireland' },
  { code: 'IT', name: 'Italy' },
  { code: 'LV', name: 'Latvia' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'MT', name: 'Malta' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'PL', name: 'Poland' },
  { code: 'PT', name: 'Portugal' },
  { code: 'RO', name: 'Romania' },
  { code: 'SK', name: 'Slovakia' },
  { code: 'SI', name: 'Slovenia' },
  { code: 'ES', name: 'Spain' },
  { code: 'SE', name: 'Sweden' },
]

export const DATA_SOURCES = {
  FTS: {
    id: 'fts',
    name: 'EU Financial Transparency System',
    shortName: 'FTS',
    url: 'https://ec.europa.eu/budget/financial-transparency-system/',
    description: 'Official EC database of direct and indirect management funding recipients',
    color: '#003399',
  },
  CORDIS: {
    id: 'cordis',
    name: 'CORDIS Research Projects',
    shortName: 'CORDIS',
    url: 'https://cordis.europa.eu/',
    description: 'EU-funded research and innovation projects database',
    color: '#10b981',
  },
  TRANSPARENCY_REGISTER: {
    id: 'tr',
    name: 'EU Transparency Register',
    shortName: 'TR',
    url: 'https://transparency-register.europa.eu/',
    description: 'Registry of interest representatives active at EU level',
    color: '#8b5cf6',
  },
  EU_OPEN_DATA: {
    id: 'euod',
    name: 'EU Open Data Portal',
    shortName: 'EU ODP',
    url: 'https://data.europa.eu/',
    description: 'Central catalogue for EU institution open data',
    color: '#f59e0b',
  },
  INVESTMENT_BANKING: {
    id: 'ib',
    name: 'Investment Banking Fee Tracker',
    shortName: 'IB Fees',
    url: 'https://ec.europa.eu/info/strategy/eu-budget/eu-borrower-investor-relations_en',
    description: 'Tracking advisory fees and underwriting mandates for EU sovereign/supranational bonds and public-sector transactions',
    color: '#dc2626',
  },
}

export const FUNDING_TYPES = [
  'Action grants',
  'Operating grants',
  'Procurement',
  'Financial instruments',
  'Prizes',
]

export const AMOUNT_RANGES = [
  { label: 'Under 100K', min: 0, max: 100000 },
  { label: '100K - 500K', min: 100000, max: 500000 },
  { label: '500K - 1M', min: 500000, max: 1000000 },
  { label: '1M - 5M', min: 1000000, max: 5000000 },
  { label: '5M - 10M', min: 5000000, max: 10000000 },
  { label: 'Over 10M', min: 10000000, max: Infinity },
]

export const YEARS = [2024, 2023, 2022, 2021, 2020]

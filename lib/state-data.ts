/**
 * Central data layer for all 50 US states + DC
 * Used for programmatic SEO generation of state-specific salary calculator pages
 */

export interface StateData {
  name: string;
  slug: string;
  abbreviation: string;
  taxStatus: 'none' | 'flat' | 'progressive';
}

export const usStates: StateData[] = [
  {
    name: 'Alabama',
    slug: 'alabama',
    abbreviation: 'AL',
    taxStatus: 'progressive'
  },
  {
    name: 'Alaska',
    slug: 'alaska',
    abbreviation: 'AK',
    taxStatus: 'none'
  },
  {
    name: 'Arizona',
    slug: 'arizona',
    abbreviation: 'AZ',
    taxStatus: 'flat'
  },
  {
    name: 'Arkansas',
    slug: 'arkansas',
    abbreviation: 'AR',
    taxStatus: 'progressive'
  },
  {
    name: 'California',
    slug: 'california',
    abbreviation: 'CA',
    taxStatus: 'progressive'
  },
  {
    name: 'Colorado',
    slug: 'colorado',
    abbreviation: 'CO',
    taxStatus: 'flat'
  },
  {
    name: 'Connecticut',
    slug: 'connecticut',
    abbreviation: 'CT',
    taxStatus: 'progressive'
  },
  {
    name: 'Delaware',
    slug: 'delaware',
    abbreviation: 'DE',
    taxStatus: 'progressive'
  },
  {
    name: 'Florida',
    slug: 'florida',
    abbreviation: 'FL',
    taxStatus: 'none'
  },
  {
    name: 'Georgia',
    slug: 'georgia',
    abbreviation: 'GA',
    taxStatus: 'flat'
  },
  {
    name: 'Hawaii',
    slug: 'hawaii',
    abbreviation: 'HI',
    taxStatus: 'progressive'
  },
  {
    name: 'Idaho',
    slug: 'idaho',
    abbreviation: 'ID',
    taxStatus: 'flat'
  },
  {
    name: 'Illinois',
    slug: 'illinois',
    abbreviation: 'IL',
    taxStatus: 'flat'
  },
  {
    name: 'Indiana',
    slug: 'indiana',
    abbreviation: 'IN',
    taxStatus: 'flat'
  },
  {
    name: 'Iowa',
    slug: 'iowa',
    abbreviation: 'IA',
    taxStatus: 'progressive'
  },
  {
    name: 'Kansas',
    slug: 'kansas',
    abbreviation: 'KS',
    taxStatus: 'progressive'
  },
  {
    name: 'Kentucky',
    slug: 'kentucky',
    abbreviation: 'KY',
    taxStatus: 'flat'
  },
  {
    name: 'Louisiana',
    slug: 'louisiana',
    abbreviation: 'LA',
    taxStatus: 'progressive'
  },
  {
    name: 'Maine',
    slug: 'maine',
    abbreviation: 'ME',
    taxStatus: 'progressive'
  },
  {
    name: 'Maryland',
    slug: 'maryland',
    abbreviation: 'MD',
    taxStatus: 'progressive'
  },
  {
    name: 'Massachusetts',
    slug: 'massachusetts',
    abbreviation: 'MA',
    taxStatus: 'flat'
  },
  {
    name: 'Michigan',
    slug: 'michigan',
    abbreviation: 'MI',
    taxStatus: 'flat'
  },
  {
    name: 'Minnesota',
    slug: 'minnesota',
    abbreviation: 'MN',
    taxStatus: 'progressive'
  },
  {
    name: 'Mississippi',
    slug: 'mississippi',
    abbreviation: 'MS',
    taxStatus: 'flat'
  },
  {
    name: 'Missouri',
    slug: 'missouri',
    abbreviation: 'MO',
    taxStatus: 'progressive'
  },
  {
    name: 'Montana',
    slug: 'montana',
    abbreviation: 'MT',
    taxStatus: 'progressive'
  },
  {
    name: 'Nebraska',
    slug: 'nebraska',
    abbreviation: 'NE',
    taxStatus: 'progressive'
  },
  {
    name: 'Nevada',
    slug: 'nevada',
    abbreviation: 'NV',
    taxStatus: 'none'
  },
  {
    name: 'New Hampshire',
    slug: 'new-hampshire',
    abbreviation: 'NH',
    taxStatus: 'none'
  },
  {
    name: 'New Jersey',
    slug: 'new-jersey',
    abbreviation: 'NJ',
    taxStatus: 'progressive'
  },
  {
    name: 'New Mexico',
    slug: 'new-mexico',
    abbreviation: 'NM',
    taxStatus: 'progressive'
  },
  {
    name: 'New York',
    slug: 'new-york',
    abbreviation: 'NY',
    taxStatus: 'progressive'
  },
  {
    name: 'North Carolina',
    slug: 'north-carolina',
    abbreviation: 'NC',
    taxStatus: 'flat'
  },
  {
    name: 'North Dakota',
    slug: 'north-dakota',
    abbreviation: 'ND',
    taxStatus: 'progressive'
  },
  {
    name: 'Ohio',
    slug: 'ohio',
    abbreviation: 'OH',
    taxStatus: 'progressive'
  },
  {
    name: 'Oklahoma',
    slug: 'oklahoma',
    abbreviation: 'OK',
    taxStatus: 'progressive'
  },
  {
    name: 'Oregon',
    slug: 'oregon',
    abbreviation: 'OR',
    taxStatus: 'progressive'
  },
  {
    name: 'Pennsylvania',
    slug: 'pennsylvania',
    abbreviation: 'PA',
    taxStatus: 'flat'
  },
  {
    name: 'Rhode Island',
    slug: 'rhode-island',
    abbreviation: 'RI',
    taxStatus: 'progressive'
  },
  {
    name: 'South Carolina',
    slug: 'south-carolina',
    abbreviation: 'SC',
    taxStatus: 'progressive'
  },
  {
    name: 'South Dakota',
    slug: 'south-dakota',
    abbreviation: 'SD',
    taxStatus: 'none'
  },
  {
    name: 'Tennessee',
    slug: 'tennessee',
    abbreviation: 'TN',
    taxStatus: 'none'
  },
  {
    name: 'Texas',
    slug: 'texas',
    abbreviation: 'TX',
    taxStatus: 'none'
  },
  {
    name: 'Utah',
    slug: 'utah',
    abbreviation: 'UT',
    taxStatus: 'flat'
  },
  {
    name: 'Vermont',
    slug: 'vermont',
    abbreviation: 'VT',
    taxStatus: 'progressive'
  },
  {
    name: 'Virginia',
    slug: 'virginia',
    abbreviation: 'VA',
    taxStatus: 'progressive'
  },
  {
    name: 'Washington',
    slug: 'washington',
    abbreviation: 'WA',
    taxStatus: 'none'
  },
  {
    name: 'West Virginia',
    slug: 'west-virginia',
    abbreviation: 'WV',
    taxStatus: 'progressive'
  },
  {
    name: 'Wisconsin',
    slug: 'wisconsin',
    abbreviation: 'WI',
    taxStatus: 'progressive'
  },
  {
    name: 'Wyoming',
    slug: 'wyoming',
    abbreviation: 'WY',
    taxStatus: 'none'
  },
  {
    name: 'District of Columbia',
    slug: 'district-of-columbia',
    abbreviation: 'DC',
    taxStatus: 'progressive'
  }
];

// Helper function to find state by slug
export function getStateBySlug(slug: string): StateData | undefined {
  return usStates.find(state => state.slug === slug.toLowerCase());
}

// Helper function to find state by abbreviation

import { calculateDistance } from './format.js';

/**
 * Filter en sorteer landen op basis van de huidige staat
 * Demonstreert: filter, map, sort, find, arrow functions, ternary
 *
 * @param {Object[]} countries - alle landen
 * @param {string} searchQuery - zoekterm
 * @param {Object} filters - actieve filters
 * @param {Object} sort - { field, direction }
 * @param {number[]|null} userLocation - [lat, lng] van gebruiker
 * @returns {Object[]} gefilterde en gesorteerde landen
 */
export const applyFiltersAndSort = (countries, searchQuery, filters, sort, userLocation) => {
  // Stap 1: Zoeken (case-insensitief, op naam, hoofdstad, regio)
  let result = countries.filter((country) => {
    if (!searchQuery) return true;

    const q = searchQuery.toLowerCase();
    const name = country.name.common.toLowerCase();
    const official = country.name.official.toLowerCase();
    const capital = (country.capital?.[0] || '').toLowerCase();
    const region = (country.region || '').toLowerCase();

    // Arrow function + ternary: zoek in meerdere velden
    return name.includes(q) || official.includes(q) || capital.includes(q) || region.includes(q);
  });

  // Stap 2: Filters toepassen - elke filter is een aparte stap
  if (filters.region) {
    result = result.filter((c) => c.region === filters.region);
  }

  if (filters.subregion) {
    result = result.filter((c) => c.subregion === filters.subregion);
  }

  if (filters.language) {
    result = result.filter((c) =>
      c.languages && Object.values(c.languages).includes(filters.language)
    );
  }

  if (filters.currency) {
    result = result.filter((c) =>
      c.currencies &&
      Object.values(c.currencies).some((cur) => cur.name === filters.currency)
    );
  }

  if (filters.unMember !== '') {
    const wantMember = filters.unMember === 'true';
    result = result.filter((c) => c.unMember === wantMember);
  }

  if (filters.independent !== '') {
    const wantIndependent = filters.independent === 'true';
    result = result.filter((c) => c.independent === wantIndependent);
  }

  // Stap 3: Sorteren met sort() + ternary voor richting
  result = result.sort((a, b) => {
    let valA, valB;

    switch (sort.field) {
      case 'name':
        valA = a.name.common.toLowerCase();
        valB = b.name.common.toLowerCase();
        break;
      case 'population':
        valA = a.population || 0;
        valB = b.population || 0;
        break;
      case 'area':
        valA = a.area || 0;
        valB = b.area || 0;
        break;
      case 'region':
        valA = (a.region || '').toLowerCase();
        valB = (b.region || '').toLowerCase();
        break;
      case 'distance':
        valA = userLocation ? calculateDistance(userLocation, a.latlng) : 0;
        valB = userLocation ? calculateDistance(userLocation, b.latlng) : 0;
        break;
      default:
        valA = a.name.common.toLowerCase();
        valB = b.name.common.toLowerCase();
    }

    // Ternary: oplopend of aflopend
    if (sort.field === 'name' || sort.field === 'region') {
      return sort.direction === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    }

    return sort.direction === 'asc' ? valA - valB : valB - valA;
  });

  return result;
};

/**
 * Haal alle unieke regio's op (gesorteerd)
 * Demonstreert: map + Set + Array.from + sort
 * @param {Object[]} countries
 * @returns {string[]}
 */
export const getUniqueRegions = (countries) =>
  [...new Set(countries.map((c) => c.region).filter(Boolean))].sort();

/**
 * Haal unieke subregio's op voor een specifieke regio
 * @param {Object[]} countries
 * @param {string} region - filter op regio
 * @returns {string[]}
 */
export const getUniqueSubregions = (countries, region = '') => {
  const filtered = region ? countries.filter((c) => c.region === region) : countries;
  return [...new Set(filtered.map((c) => c.subregion).filter(Boolean))].sort();
};

/**
 * Haal alle unieke talen op
 * Demonstreert: flatMap, Set, sort
 * @param {Object[]} countries
 * @returns {string[]}
 */
export const getUniqueLanguages = (countries) =>
  [
    ...new Set(
      countries.flatMap((c) => (c.languages ? Object.values(c.languages) : []))
    ),
  ].sort();

/**
 * Haal alle unieke valuta's op
 * @param {Object[]} countries
 * @returns {string[]}
 */
export const getUniqueCurrencies = (countries) =>
  [
    ...new Set(
      countries.flatMap((c) =>
        c.currencies ? Object.values(c.currencies).map((cur) => cur.name) : []
      )
    ),
  ].sort();

/**
 * Valideer het zoekformulier
 * Demonstreert: form validation
 * @param {string} value
 * @returns {{ valid: boolean, error: string }}
 */
export const validateSearch = (value) => {
  if (value.length > 100) {
    return { valid: false, error: 'Zoekopdracht mag maximaal 100 tekens bevatten.' };
  }
  // Geen speciale tekens behalve letters, spaties, koppeltekens
  if (/[<>{}[\]\\^]/.test(value)) {
    return { valid: false, error: 'Ongeldige tekens in zoekopdracht.' };
  }
  return { valid: true, error: '' };
};

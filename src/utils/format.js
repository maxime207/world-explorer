/**
 * Formateer grote getallen met punten als scheidingstekens
 * Ternary operator: laat zien hoe het werkt
 * @param {number} num
 * @returns {string}
 */
export const formatNumber = (num) =>
  num ? num.toLocaleString('nl-BE') : '—';

/**
 * Formateer oppervlakte met km² eenheid
 * @param {number} area
 * @returns {string}
 */
export const formatArea = (area) =>
  area ? `${area.toLocaleString('nl-BE')} km²` : '—';

/**
 * Haal de naam van het eerste taalitem op uit het languages object
 * @param {Object} languages - bijv. { nld: 'Dutch', fra: 'French' }
 * @returns {string}
 */
export const getMainLanguage = (languages) => {
  if (!languages) return '—';
  const values = Object.values(languages);
  return values.length > 1
    ? `${values[0]} (+${values.length - 1})`
    : values[0] || '—';
};

/**
 * Haal alle talen op als komma-gescheiden string
 * @param {Object} languages
 * @returns {string}
 */
export const getAllLanguages = (languages) => {
  if (!languages) return '—';
  return Object.values(languages).join(', ');
};

/**
 * Haal de naam van de eerste valuta op
 * @param {Object} currencies - bijv. { EUR: { name: 'Euro', symbol: '€' } }
 * @returns {string}
 */
export const getMainCurrency = (currencies) => {
  if (!currencies) return '—';
  const entries = Object.entries(currencies);
  // Ternary: check op leeg object (sommige territoria hebben geen valuta)
  if (entries.length === 0) return '—';
  const [code, info] = entries[0];
  // Template literal: toont symbool + naam + code
  return `${info.symbol || ''} ${info.name} (${code})`.trim();
};

/**
 * Haal alleen de valutanamen op voor filter
 * @param {Object} currencies
 * @returns {string[]}
 */
export const getCurrencyNames = (currencies) => {
  if (!currencies) return [];
  return Object.values(currencies).map((c) => c.name).filter(Boolean);
};

/**
 * Haal de hoofdstad op (kan een array zijn)
 * @param {string[]} capital
 * @returns {string}
 */
export const getCapital = (capital) => {
  if (!capital || capital.length === 0) return '—';
  return capital.join(', ');
};

/**
 * Kleur per regio (voor badges)
 * @param {string} region
 * @returns {string} CSS klasse naam
 */
export const getRegionClass = (region) => {
  const map = {
    'Africa': 'region-africa',
    'Americas': 'region-americas',
    'Asia': 'region-asia',
    'Europe': 'region-europe',
    'Oceania': 'region-oceania',
    'Antarctic': 'region-antarctic',
  };
  return map[region] || 'region-unknown';
};

/**
 * Bereken de afstand tussen twee coördinaten (Haversine formule)
 * @param {number[]} latlng1 - [lat, lng]
 * @param {number[]} latlng2 - [lat, lng]
 * @returns {number} afstand in km
 */
export const calculateDistance = (latlng1, latlng2) => {
  if (!latlng1 || !latlng2) return Infinity;
  const R = 6371;
  const dLat = ((latlng2[0] - latlng1[0]) * Math.PI) / 180;
  const dLon = ((latlng2[1] - latlng1[1]) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((latlng1[0] * Math.PI) / 180) *
      Math.cos((latlng2[0] * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};

/**
 * Formateer afstand leesbaar
 * @param {number} km
 * @returns {string}
 */
export const formatDistance = (km) =>
  km === Infinity ? '—' : `${formatNumber(km)} km`;

/**
 * Debounce: wacht tot gebruiker stopt met typen
 * @param {Function} fn - uit te voeren functie
 * @param {number} delay - wachttijd in ms
 * @returns {Function}
 */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// REST Countries API - gratis, geen API key nodig
const BASE_URL = 'https://restcountries.com/v3.1';

// De API limiteert tot exact 10 velden per request.
// Oplossing: twee parallelle fetches met Promise.all(), daarna samenvoegen op cca2.
const FIELDS_MAIN = 'name,cca2,capital,region,subregion,population,flags,languages,currencies,area';
const FIELDS_EXTRA = 'cca2,cca3,borders,latlng,timezones,tld,unMember,independent,continents,gini';

/**
 * Haal alle landen op via twee parallelle API-calls (Promise.all)
 * Demonstreert: Promises, async/await, fetch, JSON, array methods
 * @returns {Promise<Array>} Samengevoegde array van landobjecten
 */
export const fetchAllCountries = async () => {
  // Promise.all() voert beide fetches tegelijk uit
  const [res1, res2] = await Promise.all([
    fetch(`${BASE_URL}/all?fields=${FIELDS_MAIN}`),
    fetch(`${BASE_URL}/all?fields=${FIELDS_EXTRA}`),
  ]);

  if (!res1.ok) throw new Error(`API fout: ${res1.status} ${res1.statusText}`);
  if (!res2.ok) throw new Error(`API fout: ${res2.status} ${res2.statusText}`);

  // Beide responses gelijktijdig parsen
  const [mainData, extraData] = await Promise.all([
    res1.json(),
    res2.json(),
  ]);

  // Bouw een snelle lookup-map op cca2 voor de extra data
  const extraMap = new Map(extraData.map((c) => [c.cca2, c]));

  // Voeg de twee datasets samen via map() + spread operator
  const merged = mainData.map((country) => ({
    ...country,
    ...(extraMap.get(country.cca2) || {}),
  }));

  // Sorteer op naam (localeCompare voor correcte sortering)
  return merged.sort((a, b) =>
    a.name.common.localeCompare(b.name.common)
  );
};

/**
 * Haal een land op via zijn 2-letterige code (cca2)
 * @param {string} code - bijv. 'BE', 'NL', 'US'
 * @returns {Promise<Object>} Landobject
 */
export const fetchCountryByCode = async (code) => {
  const response = await fetch(`${BASE_URL}/alpha/${code}`);

  if (!response.ok) {
    throw new Error(`Land niet gevonden: ${code}`);
  }

  return await response.json();
};

/**
 * Haal meerdere landen op via hun codes (voor grenslanden in modal)
 * Gebruikt max 3 velden — ruim binnen de 10-velden limiet
 * @param {string[]} codes - Array van 3-letterige codes
 * @returns {Promise<Array>} Array van basis landobjecten
 */
export const fetchCountriesByCodes = async (codes) => {
  if (!codes || codes.length === 0) return [];

  const codesParam = codes.join(',');
  const response = await fetch(
    `${BASE_URL}/alpha?codes=${codesParam}&fields=name,cca2,flags`
  );

  if (!response.ok) return [];

  return await response.json();
};

// Vertalingen voor Nederlands en Engels
const translations = {
  nl: {
    appTitle: 'World Explorer',
    appSubtitle: 'Ontdek landen van over de hele wereld',
    search: 'Zoek een land...',
    filters: 'Filters',
    region: 'Regio',
    subregion: 'Subregio',
    language: 'Taal',
    currency: 'Valuta',
    unMember: 'VN-lid',
    independent: 'Onafhankelijk',
    sortBy: 'Sorteren op',
    sortName: 'Naam',
    sortPopulation: 'Bevolking',
    sortArea: 'Oppervlakte',
    sortRegion: 'Regio',
    sortDistance: 'Afstand',
    ascending: 'Oplopend',
    descending: 'Aflopend',
    gridView: 'Rasterweergave',
    tableView: 'Tabelweergave',
    favorites: 'Favorieten',
    noFavorites: 'Nog geen favorieten opgeslagen.',
    addToFavorites: 'Toevoegen aan favorieten',
    removeFromFavorites: 'Verwijderen uit favorieten',
    capital: 'Hoofdstad',
    population: 'Bevolking',
    area: 'Oppervlakte',
    languages: 'Talen',
    currencies: 'Valuta\'s',
    borders: 'Grenslanden',
    timezones: 'Tijdzones',
    tld: 'Internetdomein',
    yes: 'Ja',
    no: 'Nee',
    unMemberYes: 'VN-lid',
    independentYes: 'Onafhankelijk',
    close: 'Sluiten',
    loading: 'Laden...',
    noResults: 'Geen landen gevonden',
    noResultsHint: 'Probeer andere zoektermen of filters.',
    resetFilters: 'Filters wissen',
    allRegions: 'Alle regio\'s',
    allSubregions: 'Alle subregio\'s',
    allLanguages: 'Alle talen',
    allCurrencies: 'Alle valuta\'s',
    all: 'Alle',
    countriesFound: 'landen gevonden',
    of: 'van',
    nearMe: 'Dichtbij mij',
    locating: 'Locatie bepalen...',
    locationError: 'Locatie kon niet worden bepaald',
    darkMode: 'Donkere modus',
    lightMode: 'Lichte modus',
    theme: 'Thema',
    lang: 'Taal',
    noBorders: 'Geen grenslanden (eiland)',
    fifa: 'FIFA-code',
    gini: 'Gini-coëfficiënt',
    continents: 'Continenten',
    addedToFav: 'Toegevoegd aan favorieten!',
    removedFromFav: 'Verwijderd uit favorieten.',
    showingOf: (shown, total) => `${shown} van ${total} landen`,
    distance: 'Afstand',
    officialName: 'Officiële naam',
    name: 'Naam',
  },
  en: {
    appTitle: 'World Explorer',
    appSubtitle: 'Discover countries from around the world',
    search: 'Search a country...',
    filters: 'Filters',
    region: 'Region',
    subregion: 'Subregion',
    language: 'Language',
    currency: 'Currency',
    unMember: 'UN Member',
    independent: 'Independent',
    sortBy: 'Sort by',
    sortName: 'Name',
    sortPopulation: 'Population',
    sortArea: 'Area',
    sortRegion: 'Region',
    sortDistance: 'Distance',
    ascending: 'Ascending',
    descending: 'Descending',
    gridView: 'Grid view',
    tableView: 'Table view',
    favorites: 'Favorites',
    noFavorites: 'No favorites saved yet.',
    addToFavorites: 'Add to favorites',
    removeFromFavorites: 'Remove from favorites',
    capital: 'Capital',
    population: 'Population',
    area: 'Area',
    languages: 'Languages',
    currencies: 'Currencies',
    borders: 'Bordering countries',
    timezones: 'Time zones',
    tld: 'Internet domain',
    yes: 'Yes',
    no: 'No',
    unMemberYes: 'UN Member',
    independentYes: 'Independent',
    close: 'Close',
    loading: 'Loading...',
    noResults: 'No countries found',
    noResultsHint: 'Try different search terms or filters.',
    resetFilters: 'Clear filters',
    allRegions: 'All regions',
    allSubregions: 'All subregions',
    allLanguages: 'All languages',
    allCurrencies: 'All currencies',
    all: 'All',
    countriesFound: 'countries found',
    of: 'of',
    nearMe: 'Near me',
    locating: 'Locating...',
    locationError: 'Could not determine location',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    theme: 'Theme',
    lang: 'Language',
    noBorders: 'No bordering countries (island)',
    fifa: 'FIFA code',
    gini: 'Gini coefficient',
    continents: 'Continents',
    addedToFav: 'Added to favorites!',
    removedFromFav: 'Removed from favorites.',
    showingOf: (shown, total) => `${shown} of ${total} countries`,
    distance: 'Distance',
    officialName: 'Official name',
    name: 'Name',
  },
};

let currentLang = 'nl';

/**
 * Stel de actieve taal in
 * @param {string} lang - 'nl' of 'en'
 */
export const setLanguage = (lang) => {
  currentLang = lang in translations ? lang : 'nl';
};

/**
 * Haal een vertaling op
 * @param {string} key
 * @param {...*} args - extra argumenten voor functies
 * @returns {string}
 */
export const t = (key, ...args) => {
  const val = translations[currentLang]?.[key] ?? translations['nl'][key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
};

/**
 * Haal de huidige taal op
 * @returns {string}
 */
export const getLanguage = () => currentLang;

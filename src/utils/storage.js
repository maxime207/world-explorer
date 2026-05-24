// LocalStorage sleutels
const KEYS = {
  FAVORITES: 'we_favorites',
  THEME: 'we_theme',
  LANGUAGE: 'we_language',
  VIEW: 'we_view',
  FILTERS: 'we_filters',
  SORT: 'we_sort',
  GEOLOCATION: 'we_geolocation',
};

/**
 * Sla een waarde op in LocalStorage (JSON serialisatie)
 * @param {string} key
 * @param {*} value
 */
export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('LocalStorage schrijffout:', err);
  }
};

/**
 * Lees een waarde uit LocalStorage
 * @param {string} key
 * @param {*} defaultValue - terugval als key niet bestaat
 * @returns {*}
 */
export const loadFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item !== null ? JSON.parse(item) : defaultValue;
  } catch (err) {
    console.warn('LocalStorage leesfout:', err);
    return defaultValue;
  }
};

/**
 * Verwijder een waarde uit LocalStorage
 * @param {string} key
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.warn('LocalStorage verwijderfout:', err);
  }
};

// Specifieke helper functies voor elke voorkeur

export const saveFavorites = (favorites) => saveToStorage(KEYS.FAVORITES, favorites);
export const loadFavorites = () => loadFromStorage(KEYS.FAVORITES, []);

export const saveTheme = (theme) => saveToStorage(KEYS.THEME, theme);
export const loadTheme = () => loadFromStorage(KEYS.THEME, 'light');

export const saveLanguage = (lang) => saveToStorage(KEYS.LANGUAGE, lang);
export const loadLanguage = () => loadFromStorage(KEYS.LANGUAGE, 'nl');

export const saveView = (view) => saveToStorage(KEYS.VIEW, view);
export const loadView = () => loadFromStorage(KEYS.VIEW, 'grid');

export const saveFilters = (filters) => saveToStorage(KEYS.FILTERS, filters);
export const loadFilters = () => loadFromStorage(KEYS.FILTERS, {
  region: '',
  subregion: '',
  language: '',
  currency: '',
  unMember: '',
  independent: '',
});

export const saveSort = (sort) => saveToStorage(KEYS.SORT, sort);
export const loadSort = () => loadFromStorage(KEYS.SORT, { field: 'name', direction: 'asc' });

export const saveGeolocation = (coords) => saveToStorage(KEYS.GEOLOCATION, coords);
export const loadGeolocation = () => loadFromStorage(KEYS.GEOLOCATION, null);

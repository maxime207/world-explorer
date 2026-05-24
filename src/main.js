/**
 * World Explorer - Main Entry Point
 * Demonstreert ALLE vereiste JavaScript-concepten:
 * - DOM manipulatie, const/let, template literals
 * - Arrow functions, ternary, callbacks
 * - Promises, async/await, Fetch API
 * - Array methods (map, filter, sort, find, flatMap)
 * - Observer API (IntersectionObserver)
 * - JSON manipulatie, form validation
 * - LocalStorage
 */

import './styles/main.css';

// API
import { fetchAllCountries, fetchCountryByCode } from './api/countries.js';

// Utils
import { setLanguage, t, getLanguage } from './utils/i18n.js';
import { calculateDistance } from './utils/format.js';
import { applyFiltersAndSort } from './utils/filters.js';
import {
  saveFavorites, loadFavorites,
  saveTheme, loadTheme,
  saveLanguage, loadLanguage,
  saveView, loadView,
  saveFilters, loadFilters,
  saveSort, loadSort,
  saveGeolocation, loadGeolocation,
} from './utils/storage.js';

// Components
import { renderNavbar } from './components/Navbar.js';
import { renderSearchBar } from './components/SearchBar.js';
import { renderFilterBar } from './components/FilterBar.js';
import { renderCountryGrid, updateCardFavoriteState } from './components/CountryCard.js';
import { renderCountryTable, updateTableFavoriteState } from './components/CountryTable.js';
import { openCountryModal } from './components/CountryModal.js';
import { renderFavoritesPanel } from './components/FavoritesPanel.js';

// =============================================
// GLOBALE STAAT (const voor het object, let voor primitieven)
// =============================================
const state = {
  allCountries: [],       // alle landen van API
  filteredCountries: [],  // na filter/zoek/sort
  displayedCount: 0,      // hoeveel er getoond worden (infinite scroll)
  pageSize: 24,           // landen per "pagina"

  // Gebruikersvoorkeuren (opgeslagen in localStorage)
  favorites: loadFavorites(),
  theme: loadTheme(),
  language: loadLanguage(),
  view: loadView(),
  filters: loadFilters(),
  sort: loadSort(),
  geolocation: loadGeolocation(),

  searchQuery: '',
  favoritesOpen: false,
  loading: false,
};

// IntersectionObserver instantie
let scrollObserver = null;

// =============================================
// UTILITY: TOAST NOTIFICATIES
// =============================================
const showToast = (message, duration = 2500) => {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');

  // Callback via setTimeout (demonstreert callback functions)
  setTimeout(() => toast.classList.add('hidden'), duration);
};

// =============================================
// THEMA BEHEER
// =============================================
const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  state.theme = theme;
  saveTheme(theme);
};

const toggleTheme = () => {
  // Ternary operator: wissel thema
  const newTheme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
  renderNavbar(buildNavbarProps());
};

// =============================================
// TAAL BEHEER
// =============================================
const changeLanguage = (lang) => {
  state.language = lang;
  setLanguage(lang);
  saveLanguage(lang);
  // Herrender de hele UI na taalwijziging
  renderAll();
};

// =============================================
// INFINITE SCROLL - IntersectionObserver API
// =============================================
const setupIntersectionObserver = () => {
  // Verwijder oude observer als die bestaat
  if (scrollObserver) scrollObserver.disconnect();

  const sentinel = document.getElementById('scroll-sentinel');
  if (!sentinel) return;

  // Observer API - detecteer wanneer de sentinel zichtbaar wordt
  scrollObserver = new IntersectionObserver(
    (entries) => {
      // Arrow function als callback
      entries.forEach((entry) => {
        if (entry.isIntersecting && !state.loading) {
          loadMoreCountries();
        }
      });
    },
    {
      rootMargin: '200px', // activeer 200px voor het einde
      threshold: 0,
    }
  );

  scrollObserver.observe(sentinel);
};

// =============================================
// LANDEN LADEN (PAGINERING)
// =============================================
const loadMoreCountries = () => {
  const remaining = state.filteredCountries.length - state.displayedCount;
  if (remaining <= 0) return;

  // Hoeveel extra landen toevoegen (ternary)
  const toAdd = Math.min(state.pageSize, remaining);
  state.displayedCount += toAdd;

  appendCountriesToView();
};

// =============================================
// FILTER + ZOEK + SORT LOGICA
// =============================================
const applyAndRender = () => {
  // applyFiltersAndSort gebruikt filter(), sort(), find() intern
  state.filteredCountries = applyFiltersAndSort(
    state.allCountries,
    state.searchQuery,
    state.filters,
    state.sort,
    state.geolocation
  );

  // Reset paginering
  state.displayedCount = 0;

  // Render de eerste pagina
  renderCurrentView();
};

// =============================================
// VIEW RENDERING
// =============================================
const renderCurrentView = () => {
  const initial = state.filteredCountries.slice(0, state.pageSize);
  state.displayedCount = initial.length;

  if (state.view === 'grid') {
    renderCountryGrid(initial, state.favorites, state.geolocation, calculateDistance);
  } else {
    renderCountryTable({
      countries: initial,
      favorites: state.favorites,
      sort: state.sort,
      userLocation: state.geolocation,
      calculateDist: calculateDistance,
      onSort: handleSort,
    });
  }

  // Koppel klik events aan kaarten/rijen
  attachCountryClickEvents();

  // Herstart IntersectionObserver
  setupIntersectionObserver();
};

// Voeg meer landen toe: herrender de volledige zichtbare set
const appendCountriesToView = () => {
  const allDisplayed = state.filteredCountries.slice(0, state.displayedCount);

  if (state.view !== 'grid') {
    renderCountryTable({
      countries: allDisplayed,
      favorites: state.favorites,
      sort: state.sort,
      userLocation: state.geolocation,
      calculateDist: calculateDistance,
      onSort: handleSort,
    });
  } else {
    renderCountryGrid(allDisplayed, state.favorites, state.geolocation, calculateDistance);
  }

  attachCountryClickEvents();
};

// =============================================
// EVENT HANDLERS
// =============================================

// Klik-handler referenties bewaren zodat we ze kunnen verwijderen
let _clickHandler = null;
let _keyHandler = null;

// Klik op een land (event delegation op de container)
const attachCountryClickEvents = () => {
  const container = document.getElementById('countries-view');
  if (!container) return;

  // Verwijder vorige handlers om duplicaten te vermijden
  if (_clickHandler) container.removeEventListener('click', _clickHandler);
  if (_keyHandler) container.removeEventListener('keydown', _keyHandler);

  _clickHandler = (e) => {
    // Favoriet knop - stop propagatie
    const favBtn = e.target.closest('[data-action="favorite"]');
    if (favBtn) {
      e.stopPropagation();
      handleFavoriteToggle(favBtn.dataset.code);
      return;
    }

    // Land kaart of rij
    const card = e.target.closest('[data-code]');
    if (card) {
      openCountryDetail(card.dataset.code);
    }
  };

  // Keyboard support voor kaarten
  _keyHandler = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-code]');
      if (card && !e.target.closest('[data-action="favorite"]')) {
        e.preventDefault();
        openCountryDetail(card.dataset.code);
      }
    }
  };

  container.addEventListener('click', _clickHandler);
  container.addEventListener('keydown', _keyHandler);
};

// Zoeken — herrendert de zoekbalk NIET (dat verwijdert het input en breekt focus)
const handleSearch = (query) => {
  state.searchQuery = query;
  applyAndRender();

  // Update stats-tekst in-place zodat focus behouden blijft
  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) {
    const shown = state.filteredCountries.length;
    const total = state.allCountries.length;
    statsBar.innerHTML = `
      <span>${t('showingOf', shown, total)}</span>
      ${shown !== total ? `<span class="stats-filtered">(gefilterd)</span>` : ''}
    `;
  }

  // Wis-knop tonen of verbergen zonder het input te vervangen
  const wrapper = document.querySelector('.search-input-wrapper');
  const existingClear = document.getElementById('search-clear');
  if (query && !existingClear && wrapper) {
    const btn = document.createElement('button');
    btn.className = 'search-clear';
    btn.id = 'search-clear';
    btn.setAttribute('aria-label', 'Wis zoekopdracht');
    btn.textContent = '✕';
    btn.addEventListener('click', () => handleSearch(''));
    wrapper.appendChild(btn);
  } else if (!query && existingClear) {
    existingClear.remove();
    // Zet de input ook leeg (als de wis-knop werd gebruikt)
    const input = document.getElementById('search-input');
    if (input) input.value = '';
  }
};

// Filter wijzigen
const handleFilterChange = (newFilters) => {
  state.filters = newFilters;
  saveFilters(newFilters);
  applyAndRender();
  renderSearchBar(buildSearchBarProps());
  renderFilterBar(buildFilterBarProps());
};

// Sortering wijzigen
const handleSort = (newSort) => {
  state.sort = newSort;
  saveSort(newSort);
  applyAndRender();
  renderFilterBar(buildFilterBarProps());
};

// Filters wissen
const handleResetFilters = () => {
  state.filters = loadFilters();
  // Reset naar standaardwaarden
  state.filters = {
    region: '', subregion: '', language: '',
    currency: '', unMember: '', independent: '',
  };
  state.searchQuery = '';
  saveFilters(state.filters);
  applyAndRender();
  renderSearchBar(buildSearchBarProps());
  renderFilterBar(buildFilterBarProps());
};

// Favoriet toevoegen/verwijderen
const handleFavoriteToggle = (code) => {
  // find() om te controleren of het al een favoriet is
  const isFavorite = state.favorites.includes(code);

  if (isFavorite) {
    // filter() om te verwijderen
    state.favorites = state.favorites.filter((c) => c !== code);
    showToast(t('removedFromFav'));
  } else {
    // Nieuw favoriet toevoegen
    state.favorites = [...state.favorites, code];
    showToast(t('addedToFav'));
  }

  // Opslaan in localStorage
  saveFavorites(state.favorites);

  // Update alleen de betreffende knop (gericht DOM update)
  const nowFavorite = state.favorites.includes(code);
  updateCardFavoriteState(code, nowFavorite);
  updateTableFavoriteState(code, nowFavorite);

  // Herrender navbar badge
  renderNavbar(buildNavbarProps());

  // Herrender favorieten paneel
  renderFavoritesPanel(buildFavoritesPanelProps());
};

// Land detail openen
const openCountryDetail = (code) => {
  // find() om het land te vinden in de lokale lijst
  const country = state.allCountries.find((c) => c.cca2 === code);
  if (!country) return;

  openCountryModal(country, state.favorites, (favCode) => {
    handleFavoriteToggle(favCode);
  });
};

// View wisselen (grid/tabel)
const handleViewChange = (view) => {
  state.view = view;
  saveView(view);
  renderCurrentView();
  renderSearchBar(buildSearchBarProps());
};

// Geolocatie
const handleNearMe = () => {
  if (state.geolocation) {
    // Schakel geolocatie uit
    state.geolocation = null;
    saveGeolocation(null);
    state.sort = { field: 'name', direction: 'asc' };
    saveSort(state.sort);
    applyAndRender();
    renderSearchBar(buildSearchBarProps());
    renderFilterBar(buildFilterBarProps());
    showToast('📍 Locatie uitgeschakeld');
    return;
  }

  // Geolocation API gebruiken
  if (!navigator.geolocation) {
    showToast(t('locationError'));
    return;
  }

  showToast(t('locating'));

  // Promise-based wrapper rond navigator.geolocation
  const getPosition = () =>
    new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        timeout: 10000,
        maximumAge: 300000,
      });
    });

  // async/await + Promise
  getPosition()
    .then((position) => {
      const coords = [position.coords.latitude, position.coords.longitude];
      state.geolocation = coords;
      saveGeolocation(coords);

      // Sorteer op afstand
      state.sort = { field: 'distance', direction: 'asc' };
      saveSort(state.sort);
      applyAndRender();
      renderSearchBar(buildSearchBarProps());
      renderFilterBar(buildFilterBarProps());
      showToast('📍 Landen gesorteerd op afstand!');
    })
    .catch(() => showToast(t('locationError')));
};

// Favorieten paneel togglen
const handleFavoritesToggle = () => {
  state.favoritesOpen = !state.favoritesOpen;
  renderFavoritesPanel(buildFavoritesPanelProps());
};

// =============================================
// PROPS BUILDERS (vermijdt herhaling)
// =============================================
const buildNavbarProps = () => ({
  theme: state.theme,
  onThemeToggle: toggleTheme,
  onLanguageChange: changeLanguage,
  onFavoritesToggle: handleFavoritesToggle,
  favCount: state.favorites.length,
});

const buildSearchBarProps = () => ({
  searchQuery: state.searchQuery,
  view: state.view,
  totalCount: state.allCountries.length,
  filteredCount: state.filteredCountries.length,
  onSearch: handleSearch,
  onViewChange: handleViewChange,
  onNearMe: handleNearMe,
  hasLocation: !!state.geolocation,
});

const buildFilterBarProps = () => ({
  countries: state.allCountries,
  filters: state.filters,
  sort: state.sort,
  onFilterChange: handleFilterChange,
  onSortChange: handleSort,
  onReset: handleResetFilters,
});

const buildFavoritesPanelProps = () => ({
  isOpen: state.favoritesOpen,
  favorites: state.favorites,
  allCountries: state.allCountries,
  onClose: handleFavoritesToggle,
  onRemoveFavorite: (code) => handleFavoriteToggle(code),
  onOpenCountry: (code) => openCountryDetail(code),
});

// =============================================
// RENDER ALLE COMPONENTEN
// =============================================
const renderAll = () => {
  renderNavbar(buildNavbarProps());
  renderSearchBar(buildSearchBarProps());
  renderFilterBar(buildFilterBarProps());
  renderCurrentView();
  renderFavoritesPanel(buildFavoritesPanelProps());
};

// =============================================
// SKELETON LOADING WEERGAVE
// =============================================
const showSkeletons = () => {
  const container = document.getElementById('countries-view');
  // Array.from + map() voor skeleton kaarten
  const skeletonHTML = Array.from({ length: 12 }, () => `
    <div class="skeleton-card">
      <div class="skeleton-flag"></div>
      <div class="skeleton-body">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-detail"></div>
        <div class="skeleton skeleton-detail"></div>
        <div class="skeleton skeleton-detail"></div>
        <div class="skeleton skeleton-detail"></div>
      </div>
    </div>
  `).join('');

  container.innerHTML = `<div class="countries-grid">${skeletonHTML}</div>`;
};

// =============================================
// CUSTOM EVENT - grensland aanklikken in modal
// =============================================
document.addEventListener('openCountry', (e) => {
  openCountryDetail(e.detail.code);
});

// =============================================
// APP INITIALISATIE - async/await + Fetch API
// =============================================
const initApp = async () => {
  // 1. Laad opgeslagen voorkeuren
  setLanguage(state.language);
  applyTheme(state.theme);

  // 2. Render de UI meteen (zonder data)
  renderNavbar(buildNavbarProps());
  renderSearchBar(buildSearchBarProps());
  renderFilterBar(buildFilterBarProps());
  renderFavoritesPanel(buildFavoritesPanelProps());

  // 3. Toon skeleton loading
  showSkeletons();

  // 4. Toon laad indicator
  const loadingEl = document.getElementById('loading-indicator');
  loadingEl.classList.remove('hidden');

  // 5. Haal data op via Fetch API + async/await (apart try-catch voor API vs. render fouten)
  let countries;
  try {
    countries = await fetchAllCountries();
  } catch (fetchError) {
    console.error('API fout:', fetchError);
    loadingEl.classList.add('hidden');

    const container = document.getElementById('countries-view');
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <h3>Verbindingsfout</h3>
        <p>Landen konden niet worden geladen. Controleer je internetverbinding.</p>
        <p style="font-size:0.75rem;color:var(--color-error);margin-top:0.5rem">${fetchError.message}</p>
        <button class="nav-btn" onclick="location.reload()" style="margin-top:1rem">
          🔄 Opnieuw proberen
        </button>
      </div>
    `;
    return;
  }

  // 6. JSON data opslaan in state
  state.allCountries = countries;

  // 7. Eerste filter + sort toepassen (array methods)
  state.filteredCountries = applyFiltersAndSort(
    countries,
    state.searchQuery,
    state.filters,
    state.sort,
    state.geolocation
  );

  // 8. Verberg laad indicator
  loadingEl.classList.add('hidden');

  // 9. Render alles (rendering fouten worden hier getoond, niet als verbindingsfout)
  try {
    renderAll();
  } catch (renderError) {
    console.error('Renderfout:', renderError);
    const container = document.getElementById('countries-view');
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">💥</div>
        <h3>Weergavefout</h3>
        <p>Er ging iets mis bij het weergeven van de landen.</p>
        <p style="font-size:0.75rem;color:var(--color-error);margin-top:0.5rem">${renderError.message}</p>
        <button class="nav-btn" onclick="location.reload()" style="margin-top:1rem">
          🔄 Opnieuw proberen
        </button>
      </div>
    `;
  }
};

// Start de applicatie (vang ook onverwachte fouten op)
initApp().catch((err) => console.error('Onverwachte fout:', err));

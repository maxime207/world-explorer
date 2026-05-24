import { t } from '../utils/i18n.js';
import {
  formatNumber,
  formatArea,
  getMainLanguage,
  getMainCurrency,
  getCapital,
  getRegionClass,
  formatDistance,
} from '../utils/format.js';

/**
 * Definieer de tabelkolommen
 * Demonstreert: array van objecten, map
 */
const getColumns = () => [
  { key: 'flag', label: 'Vlag', sortable: false },
  { key: 'name', label: t('name'), sortable: true },
  { key: 'capital', label: t('capital'), sortable: false },
  { key: 'region', label: t('region'), sortable: true },
  { key: 'population', label: t('population'), sortable: true },
  { key: 'area', label: t('area'), sortable: true },
  { key: 'language', label: t('languages'), sortable: false },
  { key: 'currency', label: t('currency'), sortable: false },
  { key: 'unMember', label: t('unMember'), sortable: false },
  { key: 'actions', label: '★', sortable: false },
];

/**
 * Rendert de tabelweergave van landen
 * Demonstreert: DOM manipulatie, table rendering, events, sort
 */
export const renderCountryTable = ({
  countries,
  favorites,
  sort,
  userLocation,
  calculateDist,
  onSort,
}) => {
  const container = document.getElementById('countries-view');

  if (countries.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>${t('noResults')}</h3>
        <p>${t('noResultsHint')}</p>
      </div>
    `;
    return;
  }

  const columns = getColumns();

  // Bouw tabelhoofden (map over kolommen)
  const headerHTML = columns.map((col) => {
    if (!col.sortable) return `<th class="th-cell">${col.label}</th>`;

    // Ternary: sorteer-icoon bepalen
    const isActive = sort.field === col.key;
    const icon = isActive
      ? sort.direction === 'asc' ? ' ↑' : ' ↓'
      : ' ⇅';

    return `
      <th
        class="th-cell sortable ${isActive ? 'sort-active' : ''}"
        data-sort="${col.key}"
        tabindex="0"
        role="button"
        aria-label="Sorteer op ${col.label}"
        aria-sort="${isActive ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}"
      >
        ${col.label}<span class="sort-icon">${icon}</span>
      </th>
    `;
  }).join('');

  // Bouw tabelrijen (map over landen)
  const rowsHTML = countries.map((country) => {
    const isFavorite = favorites.includes(country.cca2);
    const distance = userLocation
      ? calculateDist(userLocation, country.latlng)
      : null;
    const regionClass = getRegionClass(country.region);
    const flagUrl = country.flags?.png || '';

    return `
      <tr
        class="table-row"
        data-code="${country.cca2}"
        tabindex="0"
        role="button"
        aria-label="${country.name.common} openen"
      >
        <td class="td-flag">
          <img
            src="${flagUrl}"
            alt="Vlag van ${country.name.common}"
            class="table-flag"
            loading="lazy"
          />
        </td>
        <td class="td-name">
          <strong>${country.name.common}</strong>
        </td>
        <td>${getCapital(country.capital)}</td>
        <td>
          <span class="region-badge ${regionClass}">${country.region || '—'}</span>
        </td>
        <td class="td-number">${formatNumber(country.population)}</td>
        <td class="td-number">${formatArea(country.area)}</td>
        <td>${getMainLanguage(country.languages)}</td>
        <td class="td-currency">${getMainCurrency(country.currencies)}</td>
        <td class="td-center">
          ${country.unMember ? '<span class="un-yes">✓</span>' : '<span class="un-no">—</span>'}
        </td>
        <td class="td-center">
          <button
            class="btn-favorite-sm ${isFavorite ? 'is-favorite' : ''}"
            data-action="favorite"
            data-code="${country.cca2}"
            title="${isFavorite ? t('removeFromFavorites') : t('addToFavorites')}"
            aria-pressed="${isFavorite}"
          >
            ${isFavorite ? '⭐' : '☆'}
          </button>
        </td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <div class="table-wrapper">
      <table class="countries-table" role="table">
        <thead>
          <tr>${headerHTML}</tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>
    </div>
  `;

  // Klikbare kolomhoofden voor sorteren (event delegation)
  container.querySelectorAll('.th-cell.sortable').forEach((th) => {
    const clickHandler = () => {
      const field = th.dataset.sort;
      // Als al gesorteerd op dit veld: wissel richting
      const direction = sort.field === field && sort.direction === 'asc' ? 'desc' : 'asc';
      onSort({ field, direction });
    };

    th.addEventListener('click', clickHandler);
    // Keyboard support
    th.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        clickHandler();
      }
    });
  });
};

/**
 * Update favorite-status in de tabel zonder herhalen
 * @param {string} code
 * @param {boolean} isFavorite
 */
export const updateTableFavoriteState = (code, isFavorite) => {
  const btn = document.querySelector(`.btn-favorite-sm[data-code="${code}"]`);
  if (!btn) return;

  btn.classList.toggle('is-favorite', isFavorite);
  btn.setAttribute('aria-pressed', isFavorite);
  btn.textContent = isFavorite ? '⭐' : '☆';
};

import { t } from '../utils/i18n.js';
import {
  getUniqueRegions,
  getUniqueSubregions,
  getUniqueLanguages,
  getUniqueCurrencies,
} from '../utils/filters.js';

/**
 * Rendert de filterbalk in de sidebar
 * Demonstreert: DOM manipulatie, events, array methods, template literals
 */
export const renderFilterBar = ({ countries, filters, sort, onFilterChange, onSortChange, onReset }) => {
  const sidebar = document.getElementById('filter-sidebar');

  // Haal unieke waarden op via array methods (map, filter, Set)
  const regions = getUniqueRegions(countries);
  const subregions = getUniqueSubregions(countries, filters.region);
  const languages = getUniqueLanguages(countries);
  const currencies = getUniqueCurrencies(countries);

  // Helper: bouw een select element op met opties
  const buildSelect = (id, label, options, currentValue, allLabel) => `
    <div class="filter-group">
      <label class="filter-label" for="${id}">${label}</label>
      <select class="filter-select" id="${id}" name="${id}">
        <option value="">${allLabel}</option>
        ${options.map((opt) => `
          <option value="${opt}" ${opt === currentValue ? 'selected' : ''}>${opt}</option>
        `).join('')}
      </select>
    </div>
  `;

  sidebar.innerHTML = `
    <div class="filter-bar">
      <div class="filter-header">
        <h2 class="filter-title">🔧 ${t('filters')}</h2>
        <button class="btn-reset" id="reset-filters" title="${t('resetFilters')}">
          ${t('resetFilters')}
        </button>
      </div>

      <!-- Regio filter -->
      ${buildSelect('filter-region', t('region'), regions, filters.region, t('allRegions'))}

      <!-- Subregio filter (afhankelijk van regio) -->
      ${buildSelect('filter-subregion', t('subregion'), subregions, filters.subregion, t('allSubregions'))}

      <!-- Taal filter -->
      ${buildSelect('filter-language', t('language'), languages, filters.language, t('allLanguages'))}

      <!-- Valuta filter -->
      ${buildSelect('filter-currency', t('currency'), currencies, filters.currency, t('allCurrencies'))}

      <!-- VN-lid filter -->
      <div class="filter-group">
        <label class="filter-label" for="filter-un">${t('unMember')}</label>
        <select class="filter-select" id="filter-un">
          <option value="">${t('all')}</option>
          <option value="true" ${filters.unMember === 'true' ? 'selected' : ''}>${t('yes')}</option>
          <option value="false" ${filters.unMember === 'false' ? 'selected' : ''}>${t('no')}</option>
        </select>
      </div>

      <!-- Onafhankelijk filter -->
      <div class="filter-group">
        <label class="filter-label" for="filter-independent">${t('independent')}</label>
        <select class="filter-select" id="filter-independent">
          <option value="">${t('all')}</option>
          <option value="true" ${filters.independent === 'true' ? 'selected' : ''}>${t('yes')}</option>
          <option value="false" ${filters.independent === 'false' ? 'selected' : ''}>${t('no')}</option>
        </select>
      </div>

      <hr class="filter-divider" />

      <!-- Sortering -->
      <div class="filter-group">
        <label class="filter-label" for="sort-field">${t('sortBy')}</label>
        <select class="filter-select" id="sort-field">
          <option value="name" ${sort.field === 'name' ? 'selected' : ''}>${t('sortName')}</option>
          <option value="population" ${sort.field === 'population' ? 'selected' : ''}>${t('sortPopulation')}</option>
          <option value="area" ${sort.field === 'area' ? 'selected' : ''}>${t('sortArea')}</option>
          <option value="region" ${sort.field === 'region' ? 'selected' : ''}>${t('sortRegion')}</option>
          <option value="distance" ${sort.field === 'distance' ? 'selected' : ''}>${t('sortDistance')}</option>
        </select>
      </div>

      <div class="filter-group">
        <label class="filter-label" for="sort-direction">Richting</label>
        <select class="filter-select" id="sort-direction">
          <option value="asc" ${sort.direction === 'asc' ? 'selected' : ''}>${t('ascending')} ↑</option>
          <option value="desc" ${sort.direction === 'desc' ? 'selected' : ''}>${t('descending')} ↓</option>
        </select>
      </div>
    </div>
  `;

  // Event listeners: filter wijzigingen (callback functions)
  const selectors = {
    '#filter-region': 'region',
    '#filter-subregion': 'subregion',
    '#filter-language': 'language',
    '#filter-currency': 'currency',
    '#filter-un': 'unMember',
    '#filter-independent': 'independent',
  };

  // Array van entries itereren via Object.entries
  Object.entries(selectors).forEach(([selector, filterKey]) => {
    const el = sidebar.querySelector(selector);
    if (el) {
      el.addEventListener('change', (e) =>
        onFilterChange({ ...filters, [filterKey]: e.target.value })
      );
    }
  });

  // Sort events
  const sortField = sidebar.querySelector('#sort-field');
  const sortDir = sidebar.querySelector('#sort-direction');

  sortField.addEventListener('change', (e) =>
    onSortChange({ ...sort, field: e.target.value })
  );
  sortDir.addEventListener('change', (e) =>
    onSortChange({ ...sort, direction: e.target.value })
  );

  // Reset knop
  sidebar.querySelector('#reset-filters').addEventListener('click', onReset);
};

import { t } from '../utils/i18n.js';
import { debounce } from '../utils/format.js';
import { validateSearch } from '../utils/filters.js';

/**
 * Rendert de zoekbalk en view-toggle knoppen.
 * Wordt alleen aangeroepen bij initialisatie en bij view/taal-wisseling,
 * NIET bij elke toetsaanslag (dat breekt de focus van het input-element).
 * Demonstreert: form validation, debounce, events, DOM manipulatie
 */
export const renderSearchBar = ({
  searchQuery,
  view,
  totalCount,
  filteredCount,
  onSearch,
  onViewChange,
  onNearMe,
  hasLocation,
}) => {
  const container = document.getElementById('search-bar-container');

  container.innerHTML = `
    <div class="search-bar">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input
          type="search"
          id="search-input"
          class="search-input"
          placeholder="${t('search')}"
          value="${searchQuery}"
          maxlength="100"
          autocomplete="off"
          aria-label="${t('search')}"
        />
        ${searchQuery ? `<button class="search-clear" id="search-clear" aria-label="Wis zoekopdracht">✕</button>` : ''}
        <div class="search-error" id="search-error" role="alert"></div>
      </div>

      <div class="search-controls">
        <!-- Near me knop (Geolocation API) -->
        <button class="nav-btn icon-btn ${hasLocation ? 'active' : ''}" id="near-me-btn" title="${t('nearMe')}">
          📍 ${t('nearMe')}
        </button>

        <!-- View toggle knoppen -->
        <div class="view-toggle" role="group" aria-label="Weergave kiezen">
          <button
            class="nav-btn icon-btn ${view === 'grid' ? 'active' : ''}"
            data-view="grid"
            title="${t('gridView')}"
            aria-label="${t('gridView')}"
            aria-pressed="${view === 'grid'}"
          >⊞</button>
          <button
            class="nav-btn icon-btn ${view === 'table' ? 'active' : ''}"
            data-view="table"
            title="${t('tableView')}"
            aria-label="${t('tableView')}"
            aria-pressed="${view === 'table'}"
          >☰</button>
        </div>
      </div>
    </div>

    <div class="stats-bar">
      <span>${t('showingOf', filteredCount, totalCount)}</span>
      ${filteredCount !== totalCount ? `<span class="stats-filtered">(gefilterd)</span>` : ''}
    </div>
  `;

  // Debounced zoekfunctie — wacht tot gebruiker stopt met typen
  const debouncedSearch = debounce((value) => {
    const validation = validateSearch(value);
    const errorEl = document.getElementById('search-error');
    if (!validation.valid) {
      if (errorEl) errorEl.textContent = validation.error;
      return;
    }
    if (errorEl) errorEl.textContent = '';
    onSearch(value);
  }, 350);

  const input = container.querySelector('#search-input');

  // Input event — roept debounced zoekfunctie aan
  input.addEventListener('input', (e) => debouncedSearch(e.target.value));

  // Wis-knop (indien aanwezig bij initieel renderen)
  const clearBtn = container.querySelector('#search-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      onSearch('');
    });
  }

  // Near me knop
  container.querySelector('#near-me-btn').addEventListener('click', onNearMe);

  // View toggle
  container.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => onViewChange(btn.dataset.view));
  });
};

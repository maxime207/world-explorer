import { t } from '../utils/i18n.js';
import {
  formatNumber,
  formatArea,
  getAllLanguages,
  getMainCurrency,
  getCapital,
  getRegionClass,
} from '../utils/format.js';
import { fetchCountriesByCodes } from '../api/countries.js';

/**
 * Toont een detail-modal voor een land
 * Demonstreert: Promises, async/await, DOM manipulatie, template literals
 */
export const openCountryModal = async (country, favorites, onFavoriteToggle) => {
  const backdrop = document.getElementById('modal-backdrop');
  const modal = document.getElementById('country-modal');

  const name = country.name.common;
  const official = country.name.official;
  const capital = getCapital(country.capital);
  const flagUrl = country.flags?.svg || country.flags?.png || '';
  const isFavorite = favorites.includes(country.cca2);
  const regionClass = getRegionClass(country.region);

  // Toon laadindicator terwijl grenslanden worden opgehaald
  modal.innerHTML = `
    <div class="modal-inner">
      <div class="modal-header">
        <div class="modal-flag-wrapper">
          <img src="${flagUrl}" alt="Vlag van ${name}" class="modal-flag" />
        </div>
        <div class="modal-title-group">
          <h2 class="modal-country-name">${name}</h2>
          <p class="modal-official-name">${official}</p>
          <span class="region-badge ${regionClass}">${country.region}</span>
        </div>
        <div class="modal-header-actions">
          <button
            class="btn-favorite modal-fav-btn ${isFavorite ? 'is-favorite' : ''}"
            id="modal-fav-btn"
            data-code="${country.cca2}"
            title="${isFavorite ? t('removeFromFavorites') : t('addToFavorites')}"
            aria-pressed="${isFavorite}"
          >
            ${isFavorite ? '⭐ Favoriet' : '☆ Favoriet'}
          </button>
          <button class="modal-close-btn" id="modal-close" aria-label="${t('close')}">✕</button>
        </div>
      </div>

      <div class="modal-body">
        <!-- Kolom 1: Basis info -->
        <section class="modal-section">
          <h3 class="modal-section-title">📋 Basisinformatie</h3>
          <dl class="modal-details">
            <div class="modal-detail-row">
              <dt>${t('capital')}</dt>
              <dd>${capital}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('region')}</dt>
              <dd>${country.region || '—'}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('subregion')}</dt>
              <dd>${country.subregion || '—'}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('continents')}</dt>
              <dd>${(country.continents || []).join(', ') || '—'}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('tld')}</dt>
              <dd>${(country.tld || []).join(', ') || '—'}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('fifa')}</dt>
              <dd>${country.fifa || '—'}</dd>
            </div>
          </dl>
        </section>

        <!-- Kolom 2: Statistieken -->
        <section class="modal-section">
          <h3 class="modal-section-title">📊 Statistieken</h3>
          <dl class="modal-details">
            <div class="modal-detail-row">
              <dt>${t('population')}</dt>
              <dd>${formatNumber(country.population)}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('area')}</dt>
              <dd>${formatArea(country.area)}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('gini')}</dt>
              <dd>${country.gini ? Object.values(country.gini).join(', ') : '—'}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('unMember')}</dt>
              <dd>${country.unMember ? `✅ ${t('yes')}` : `❌ ${t('no')}`}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('independent')}</dt>
              <dd>${country.independent ? `✅ ${t('yes')}` : `❌ ${t('no')}`}</dd>
            </div>
          </dl>
        </section>

        <!-- Kolom 3: Taal & Valuta -->
        <section class="modal-section">
          <h3 class="modal-section-title">🗣️ Taal & Valuta</h3>
          <dl class="modal-details">
            <div class="modal-detail-row">
              <dt>${t('languages')}</dt>
              <dd>${getAllLanguages(country.languages)}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('currencies')}</dt>
              <dd>${country.currencies
                ? Object.entries(country.currencies)
                    .map(([code, c]) => `${c.symbol || ''} ${c.name} (${code})`)
                    .join(', ')
                : '—'}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${t('timezones')}</dt>
              <dd>${(country.timezones || []).slice(0, 3).join(', ')}${
                (country.timezones || []).length > 3 ? ` +${country.timezones.length - 3}` : ''
              }</dd>
            </div>
          </dl>
        </section>

        <!-- Grenslanden (laden via Promise) -->
        <section class="modal-section modal-section-full">
          <h3 class="modal-section-title">🗺️ ${t('borders')}</h3>
          <div id="modal-borders">
            <div class="loading-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;

  // Toon modal
  backdrop.classList.remove('hidden');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Focus management voor toegankelijkheid
  const closeBtn = modal.querySelector('#modal-close');
  closeBtn.focus();

  // Event listeners
  const closeModal = () => {
    backdrop.classList.add('hidden');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal, { once: true });

  // Escape toets
  const escHandler = (e) => {
    if (e.key === 'Escape') {
      closeModal();
      document.removeEventListener('keydown', escHandler);
    }
  };
  document.addEventListener('keydown', escHandler);

  // Favoriet knop
  const favBtn = modal.querySelector('#modal-fav-btn');
  favBtn.addEventListener('click', () => {
    onFavoriteToggle(country.cca2);
    const nowFav = !favBtn.classList.contains('is-favorite');
    favBtn.classList.toggle('is-favorite', nowFav);
    favBtn.textContent = nowFav ? '⭐ Favoriet' : '☆ Favoriet';
    favBtn.setAttribute('aria-pressed', nowFav);
  });

  // Grenslanden ophalen via async/await + Promises
  const bordersEl = modal.querySelector('#modal-borders');
  try {
    const borderCountries = await fetchCountriesByCodes(country.borders || []);

    if (!borderCountries || borderCountries.length === 0) {
      bordersEl.innerHTML = `<p class="no-borders">${t('noBorders')}</p>`;
    } else {
      // map() over grenslanden om badges te maken
      const badgesHTML = borderCountries
        .map(
          (bc) => `
          <button class="border-badge" data-code="${bc.cca2}" title="${bc.name.common}">
            <img src="${bc.flags?.png || ''}" alt="" class="border-flag" />
            ${bc.name.common}
          </button>
        `
        )
        .join('');

      bordersEl.innerHTML = `<div class="borders-list">${badgesHTML}</div>`;

      // Klik op grensland om dat land te openen (event delegation)
      bordersEl.addEventListener('click', (e) => {
        const badge = e.target.closest('.border-badge');
        if (badge) {
          closeModal();
          // Stuur event naar main om dit land te openen
          document.dispatchEvent(
            new CustomEvent('openCountry', { detail: { code: badge.dataset.code } })
          );
        }
      });
    }
  } catch (err) {
    bordersEl.innerHTML = `<p class="error-text">Grenslanden konden niet worden geladen.</p>`;
  }
};

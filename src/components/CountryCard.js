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
 * Genereer de HTML voor één landkaart
 * Demonstreert: template literals, ternary, destructuring
 *
 * @param {Object} country - landobject van de API
 * @param {boolean} isFavorite - is dit land een favoriet?
 * @param {number|null} distance - afstand in km (optioneel)
 * @returns {string} HTML string
 */
export const createCountryCardHTML = (country, isFavorite, distance = null) => {
  const name = country.name.common;
  const capital = getCapital(country.capital);
  const region = country.region || '—';
  const subregion = country.subregion || '—';
  const population = formatNumber(country.population);
  const area = formatArea(country.area);
  const language = getMainLanguage(country.languages);
  const currency = getMainCurrency(country.currencies);
  const flagUrl = country.flags?.png || country.flags?.svg || '';
  const regionClass = getRegionClass(country.region);

  // Template literal: HTML samenstellen met alle 6+ velden
  return `
    <article
      class="country-card"
      data-code="${country.cca2}"
      tabindex="0"
      role="button"
      aria-label="${name} openen"
    >
      <!-- Vlag -->
      <div class="card-flag-wrapper">
        <img
          class="card-flag"
          src="${flagUrl}"
          alt="Vlag van ${name}"
          loading="lazy"
          onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 4 3%22><rect fill=%22%23ddd%22 width=%224%22 height=%223%22/></svg>'"
        />
        <!-- Regio badge -->
        <span class="region-badge ${regionClass}">${region}</span>
      </div>

      <!-- Kaartinhoud -->
      <div class="card-body">
        <h3 class="card-title">${name}</h3>

        <!-- 6 details per item (vereiste) -->
        <dl class="card-details">
          <div class="card-detail">
            <dt>🏛️ ${t('capital')}</dt>
            <dd>${capital}</dd>
          </div>
          <div class="card-detail">
            <dt>👥 ${t('population')}</dt>
            <dd>${population}</dd>
          </div>
          <div class="card-detail">
            <dt>📐 ${t('area')}</dt>
            <dd>${area}</dd>
          </div>
          <div class="card-detail">
            <dt>🗣️ ${t('languages')}</dt>
            <dd>${language}</dd>
          </div>
          <div class="card-detail">
            <dt>💰 ${t('currency')}</dt>
            <dd class="currency-text">${currency}</dd>
          </div>
          <div class="card-detail">
            <dt>🌍 ${t('subregion')}</dt>
            <dd>${subregion}</dd>
          </div>
          ${distance !== null ? `
          <div class="card-detail">
            <dt>📍 ${t('distance')}</dt>
            <dd>${formatDistance(distance)}</dd>
          </div>` : ''}
        </dl>
      </div>

      <!-- Kaartacties -->
      <div class="card-actions">
        <button
          class="btn-favorite ${isFavorite ? 'is-favorite' : ''}"
          data-action="favorite"
          data-code="${country.cca2}"
          title="${isFavorite ? t('removeFromFavorites') : t('addToFavorites')}"
          aria-label="${isFavorite ? t('removeFromFavorites') : t('addToFavorites')}"
          aria-pressed="${isFavorite}"
        >
          ${isFavorite ? '⭐' : '☆'}
        </button>
        <div class="un-badge ${country.unMember ? 'un-member' : 'un-not'}">
          ${country.unMember ? '🇺🇳 VN' : '—'}
        </div>
      </div>
    </article>
  `;
};

/**
 * Render het raster van kaarten in de container
 * Demonstreert: map, join, innerHTML
 *
 * @param {Object[]} countries - landen om te tonen
 * @param {string[]} favorites - array van favoriete land-codes
 * @param {number[]|null} userLocation - voor afstandsberekening
 * @param {Function} calculateDist - afstandsfunctie
 */
export const renderCountryGrid = (countries, favorites, userLocation, calculateDist) => {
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

  // map() + join() om HTML te bouwen (array iteratie)
  const cardsHTML = countries.map((country) => {
    const isFavorite = favorites.includes(country.cca2);
    // Ternary: bereken afstand alleen als locatie beschikbaar is
    const distance = userLocation
      ? calculateDist(userLocation, country.latlng)
      : null;
    return createCountryCardHTML(country, isFavorite, distance);
  }).join('');

  container.innerHTML = `<div class="countries-grid">${cardsHTML}</div>`;
};

/**
 * Update een enkele kaart zonder alle kaarten opnieuw te renderen
 * Demonstreert: querySelector, gericht DOM update
 *
 * @param {string} code - country cca2 code
 * @param {boolean} isFavorite
 */
export const updateCardFavoriteState = (code, isFavorite) => {
  const btn = document.querySelector(`.btn-favorite[data-code="${code}"]`);
  if (!btn) return;

  btn.classList.toggle('is-favorite', isFavorite);
  btn.setAttribute('aria-pressed', isFavorite);
  btn.setAttribute('title', isFavorite ? t('removeFromFavorites') : t('addToFavorites'));
  btn.textContent = isFavorite ? '⭐' : '☆';
};

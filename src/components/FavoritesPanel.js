import { t } from '../utils/i18n.js';
import { formatNumber, getCapital, getRegionClass } from '../utils/format.js';

/**
 * Rendert het favorieten-paneel (zijbalk)
 * Demonstreert: filter, find, array methods, event delegation
 */
export const renderFavoritesPanel = ({
  isOpen,
  favorites,
  allCountries,
  onClose,
  onRemoveFavorite,
  onOpenCountry,
}) => {
  const panel = document.getElementById('favorites-panel');

  if (!isOpen) {
    panel.classList.add('hidden');
    return;
  }

  panel.classList.remove('hidden');

  // find() elk favoriet land uit de volledige lijst
  const favoriteCountries = favorites
    .map((code) => allCountries.find((c) => c.cca2 === code))
    .filter(Boolean); // filter() verwijdert undefined waarden

  const listHTML = favoriteCountries.length === 0
    ? `<p class="no-fav-msg">${t('noFavorites')}</p>`
    : favoriteCountries.map((country) => {
        const flagUrl = country.flags?.png || '';
        const capital = getCapital(country.capital);
        const regionClass = getRegionClass(country.region);

        // Template literal voor elk favoriet item
        return `
          <li class="fav-item" data-code="${country.cca2}">
            <button class="fav-item-btn" data-action="open" data-code="${country.cca2}">
              <img src="${flagUrl}" alt="Vlag van ${country.name.common}" class="fav-flag" loading="lazy" />
              <div class="fav-info">
                <strong class="fav-name">${country.name.common}</strong>
                <span class="fav-capital">${capital}</span>
                <span class="region-badge ${regionClass} fav-region">${country.region}</span>
              </div>
              <span class="fav-pop">👥 ${formatNumber(country.population)}</span>
            </button>
            <button
              class="fav-remove-btn"
              data-action="remove"
              data-code="${country.cca2}"
              title="${t('removeFromFavorites')}"
              aria-label="${t('removeFromFavorites')} - ${country.name.common}"
            >✕</button>
          </li>
        `;
      }).join('');

  panel.innerHTML = `
    <div class="favorites-panel-inner">
      <div class="fav-header">
        <h2 class="fav-title">⭐ ${t('favorites')}</h2>
        <span class="fav-count">${favoriteCountries.length}</span>
        <button class="fav-close-btn" id="close-favorites" aria-label="${t('close')}">✕</button>
      </div>

      <ul class="fav-list" id="fav-list">
        ${listHTML}
      </ul>

      ${favoriteCountries.length > 0 ? `
        <div class="fav-footer">
          <button class="btn-clear-all" id="clear-all-fav">Alles wissen</button>
        </div>
      ` : ''}
    </div>
  `;

  // Event sluiten
  panel.querySelector('#close-favorites').addEventListener('click', onClose);

  // Event delegation: één listener voor de hele lijst
  const favList = panel.querySelector('#fav-list');
  favList.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-action="open"]');
    const removeBtn = e.target.closest('[data-action="remove"]');

    if (openBtn) {
      onOpenCountry(openBtn.dataset.code);
    } else if (removeBtn) {
      // Animatie voordat het item wordt verwijderd
      const item = removeBtn.closest('.fav-item');
      item.classList.add('removing');
      setTimeout(() => onRemoveFavorite(removeBtn.dataset.code), 250);
    }
  });

  // Alles wissen knop
  const clearAllBtn = panel.querySelector('#clear-all-fav');
  if (clearAllBtn) {
    clearAllBtn.addEventListener('click', () => {
      if (confirm('Weet je zeker dat je alle favorieten wilt wissen?')) {
        favorites.forEach((code) => onRemoveFavorite(code));
      }
    });
  }
};

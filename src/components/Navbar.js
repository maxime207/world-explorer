import { t, getLanguage } from '../utils/i18n.js';

/**
 * Rendert de navigatiebalk
 * Demonstreert: DOM manipulatie, events, template literals
 */
export const renderNavbar = ({ theme, onThemeToggle, onLanguageChange, onFavoritesToggle, favCount }) => {
  const navbar = document.getElementById('navbar');

  // Template literal voor HTML opbouw
  navbar.innerHTML = `
    <div class="navbar-brand">
      <span class="navbar-globe">🌍</span>
      <div class="navbar-title-group">
        <h1 class="navbar-title">${t('appTitle')}</h1>
        <p class="navbar-subtitle">${t('appSubtitle')}</p>
      </div>
    </div>

    <div class="navbar-actions">
      <!-- Taal schakelaar -->
      <div class="nav-btn-group">
        <button
          class="nav-btn lang-btn ${getLanguage() === 'nl' ? 'active' : ''}"
          data-lang="nl"
          title="Nederlands"
          aria-label="Schakel naar Nederlands"
        >NL</button>
        <button
          class="nav-btn lang-btn ${getLanguage() === 'en' ? 'active' : ''}"
          data-lang="en"
          title="English"
          aria-label="Switch to English"
        >EN</button>
      </div>

      <!-- Thema toggle -->
      <button
        class="nav-btn icon-btn theme-btn"
        id="theme-toggle"
        title="${theme === 'dark' ? t('lightMode') : t('darkMode')}"
        aria-label="${theme === 'dark' ? t('lightMode') : t('darkMode')}"
      >
        ${theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <!-- Favorieten knop -->
      <button
        class="nav-btn fav-toggle-btn"
        id="favorites-toggle"
        title="${t('favorites')}"
        aria-label="${t('favorites')}"
      >
        ⭐ ${t('favorites')}
        ${favCount > 0 ? `<span class="fav-badge">${favCount}</span>` : ''}
      </button>
    </div>
  `;

  // Event listeners koppelen (callback functions)
  navbar.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => onLanguageChange(btn.dataset.lang));
  });

  const themeBtn = navbar.querySelector('#theme-toggle');
  themeBtn.addEventListener('click', onThemeToggle);

  const favBtn = navbar.querySelector('#favorites-toggle');
  favBtn.addEventListener('click', onFavoritesToggle);
};

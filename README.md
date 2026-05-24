# 🌍 World Explorer — Advanced Web Project

Een interactieve Single Page Application (SPA) gebouwd met **Vite + Vanilla JavaScript** voor het vak *Advanced Web*.

## Live Demo
Start met `npm run dev` → open [http://localhost:3000](http://localhost:3000)

---

## 📋 Projectbeschrijving

**World Explorer** is een land-ontdekkings dashboard dat data ophaalt van de gratis [REST Countries API](https://restcountries.com). Gebruikers kunnen landen bekijken, filteren, zoeken, sorteren en opslaan als favoriet.

**API:** `https://restcountries.com/v3.1/all` — **250+ landen**, geen API key vereist.

---

## 🚀 Installatie & Opstarten

```bash
# Kloon of download het project
npm install          # installeer Vite
npm run dev          # start de ontwikkelserver op localhost:3000
npm run build        # bouw voor productie
npm run preview      # preview van de productie-build
```

---

## ✅ Functionele Vereisten

| Vereiste | Implementatie |
|---|---|
| ≥20 objecten van API | 250+ landen van REST Countries API |
| Lijst/tabelweergave | Schakelbare tabelweergave met sorteerbare kolommen |
| Extra visuele weergave | Kaarten-raster (grid) met vlaggen |
| ≥6 details per item | Naam, hoofdstad, regio, bevolking, oppervlakte, taal, valuta, subregio |
| Zoekfunctionaliteit | Gedebounced zoeken op naam, hoofdstad en regio |
| Filters | Regio, subregio, taal, valuta, VN-lidmaatschap, onafhankelijkheid |
| Sorteermogelijkheden | Naam, bevolking, oppervlakte, regio, afstand |
| Favorieten | Opslaan/verwijderen via de ⭐-knop |
| LocalStorage | Alle voorkeuren bewaard tussen sessies |
| Gebruikersvoorkeuren | Thema, taal, weergave, filters, sortering, geolocatie |
| Responsive design | Mobiel, tablet en desktop |
| Moderne interface | Dark/light thema, animaties, skeletonloading |

---

## ⚙️ Technische Vereisten — JavaScript Concepten

### DOM Manipulatie
```js
// Elementen selecteren
const container = document.getElementById('countries-view');
const cards = document.querySelectorAll('.country-card');

// Elementen manipuleren
container.innerHTML = cardsHTML;
document.documentElement.setAttribute('data-theme', theme);
```

### const en let
```js
const state = { allCountries: [], favorites: [] };   // onveranderlijk object
let scrollObserver = null;                           // herbruikbaar
```

### Template Literals
```js
const cardHTML = `
  <article class="country-card" data-code="${country.cca2}">
    <h3>${country.name.common}</h3>
    <p>👥 ${formatNumber(country.population)}</p>
  </article>
`;
```

### Array Methoden
```js
// map() — kaarten bouwen
const cardsHTML = countries.map(c => createCountryCardHTML(c)).join('');

// filter() — favorieten ophalen
state.favorites = state.favorites.filter(c => c !== code);

// sort() — landen sorteren
countries.sort((a, b) => a.name.common.localeCompare(b.name.common));

// find() — één land zoeken
const country = allCountries.find(c => c.cca2 === code);

// flatMap() — alle talen verzamelen
countries.flatMap(c => Object.values(c.languages || {}));
```

### Arrow Functions
```js
const formatNumber = (num) => num.toLocaleString('nl-BE');
const getCapital = (capital) => capital?.[0] || '—';
```

### Ternary Operator
```js
const icon = isActive
  ? sort.direction === 'asc' ? ' ↑' : ' ↓'
  : ' ⇅';

const newTheme = state.theme === 'light' ? 'dark' : 'light';
```

### Callback Functions
```js
setTimeout(() => toast.classList.add('hidden'), 2500);

navbar.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => onLanguageChange(btn.dataset.lang));
});
```

### Promises & Async/Await
```js
// Fetch API — landen ophalen
export const fetchAllCountries = async () => {
  const response = await fetch(`${BASE_URL}/all?fields=${FIELDS}`);
  if (!response.ok) throw new Error(`API fout: ${response.status}`);
  return await response.json();
};

// Promise wrapper rond Geolocation API
const getPosition = () => new Promise((resolve, reject) => {
  navigator.geolocation.getCurrentPosition(resolve, reject);
});
await getPosition().then(pos => { ... }).catch(() => showToast(t('locationError')));
```

### Observer API — IntersectionObserver (Infinite Scroll)
```js
scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !state.loading) loadMoreCountries();
    });
  },
  { rootMargin: '200px', threshold: 0 }
);
scrollObserver.observe(document.getElementById('scroll-sentinel'));
```

### JSON Manipulatie
```js
// Sla op als JSON string
localStorage.setItem('we_favorites', JSON.stringify(favorites));

// Lees en parse
const favorites = JSON.parse(localStorage.getItem('we_favorites')) ?? [];
```

### Form Validation
```js
export const validateSearch = (value) => {
  if (value.length > 100)
    return { valid: false, error: 'Max 100 tekens.' };
  if (/[<>{}[\]\\^]/.test(value))
    return { valid: false, error: 'Ongeldige tekens.' };
  return { valid: true, error: '' };
};
```

### LocalStorage
```js
export const saveTheme = (theme) => localStorage.setItem('we_theme', JSON.stringify(theme));
export const loadTheme = () => JSON.parse(localStorage.getItem('we_theme')) ?? 'light';
```

### Flexbox & CSS Grid
```css
/* Grid — landen raster */
.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.25rem;
}

/* Flexbox — navbar */
#navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

---

## 📁 Projectstructuur

```
world-explorer/
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── .gitignore
├── dist/                        ← productie-build (gegenereerd)
└── src/
    ├── main.js                  ← app-initialisatie & globale staat
    ├── api/
    │   └── countries.js         ← Fetch API aanroepen
    ├── components/
    │   ├── Navbar.js            ← navigatiebalk
    │   ├── SearchBar.js         ← zoek + view-toggle
    │   ├── FilterBar.js         ← filters + sortering
    │   ├── CountryCard.js       ← kaart-component (rasterweergave)
    │   ├── CountryTable.js      ← tabel-component
    │   ├── CountryModal.js      ← detail-modal
    │   └── FavoritesPanel.js    ← favorieten zijpaneel
    ├── utils/
    │   ├── storage.js           ← LocalStorage helpers
    │   ├── filters.js           ← filter/zoek/sort logica
    │   ├── format.js            ← formateer hulpfuncties
    │   └── i18n.js              ← vertalingen (NL/EN)
    └── styles/
        └── main.css             ← alle stijlen (CSS custom properties)
```

---

## 🎨 UI/UX Functies

- **Dark/Light mode** — via CSS custom properties, bewaard in localStorage
- **Skeleton loading** — toon placeholder kaarten tijdens API-call
- **Toast notificaties** — feedback bij favoriet toevoegen/verwijderen
- **Infinite scroll** — laden van meer landen via IntersectionObserver
- **Taalswitch** — Nederlands / Engels
- **Geolocatie** — sorteer landen op afstand via de 📍 knop
- **Grenslanden** — klik in de modal op een grensland om het te openen
- **Toetsenbord navigatie** — Enter/Space op kaarten, Escape op modal

---

## 🌐 API Informatie

**REST Countries v3.1** — `https://restcountries.com/v3.1`

| Endpoint | Gebruik |
|---|---|
| `/all?fields=...` | Alle landen ophalen (gefilterd op velden) |
| `/alpha/{code}` | Één land ophalen via 2-letterige code |
| `/alpha?codes={codes}` | Meerdere landen via codes (grenslanden) |

Geen API key vereist. Volledig gratis.

---

## 📅 Git Commit Planning

```
feat: initieel Vite project aanmaken
feat: REST Countries API integratie
feat: landkaarten rasterweergave
feat: zoekfunctionaliteit met debounce
feat: filter sidebar (regio, taal, valuta)
feat: sortering (naam, bevolking, oppervlakte)
feat: favorieten met localStorage
feat: tabelweergave met sorteerbare kolommen
feat: detail modal met grenslanden
feat: dark/light thema
feat: taalswitch (NL/EN)
feat: geolocatie - sorteer op afstand
feat: infinite scroll via IntersectionObserver
feat: skeleton loading animaties
feat: responsive design (mobiel/tablet)
fix: filterbalk subregios dynamisch updaten
fix: modal escape toets handler
refactor: i18n vertalingen centraliseren
docs: README schrijven
```

---

## 🤖 Gebruik van AI

Tijdens de ontwikkeling van dit project heb ik AI ingezet als ondersteunend hulpmiddel bij het brainstormen, het opzoeken van mogelijke oplossingen en het genereren van codevoorbeelden. De voorgestelde output werd telkens gecontroleerd, getest en geëvalueerd voordat onderdelen werden opgenomen in het uiteindelijke project. Waar nodig heb ik de gegenereerde oplossingen aangepast en verdiept om de werking ervan beter te begrijpen en correct toe te passen.

---

## 👨‍💻 Gemaakt door

Maxime De Koster — Advanced Web — EHB

(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const s of l.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function a(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(i){if(i.ep)return;i.ep=!0;const l=a(i);fetch(i.href,l)}})();const U="https://restcountries.com/v3.1",me="name,cca2,capital,region,subregion,population,flags,languages,currencies,area",fe="cca2,cca3,borders,latlng,timezones,tld,unMember,independent,continents,gini",pe=async()=>{const[e,t]=await Promise.all([fetch(`${U}/all?fields=${me}`),fetch(`${U}/all?fields=${fe}`)]);if(!e.ok)throw new Error(`API fout: ${e.status} ${e.statusText}`);if(!t.ok)throw new Error(`API fout: ${t.status} ${t.statusText}`);const[a,r]=await Promise.all([e.json(),t.json()]),i=new Map(r.map(s=>[s.cca2,s]));return a.map(s=>({...s,...i.get(s.cca2)||{}})).sort((s,g)=>s.name.common.localeCompare(g.name.common))},be=async e=>{if(!e||e.length===0)return[];const t=e.join(","),a=await fetch(`${U}/alpha?codes=${t}&fields=name,cca2,flags`);return a.ok?await a.json():[]},_={nl:{appTitle:"World Explorer",appSubtitle:"Ontdek landen van over de hele wereld",search:"Zoek een land...",filters:"Filters",region:"Regio",subregion:"Subregio",language:"Taal",currency:"Valuta",unMember:"VN-lid",independent:"Onafhankelijk",sortBy:"Sorteren op",sortName:"Naam",sortPopulation:"Bevolking",sortArea:"Oppervlakte",sortRegion:"Regio",sortDistance:"Afstand",ascending:"Oplopend",descending:"Aflopend",gridView:"Rasterweergave",tableView:"Tabelweergave",favorites:"Favorieten",noFavorites:"Nog geen favorieten opgeslagen.",addToFavorites:"Toevoegen aan favorieten",removeFromFavorites:"Verwijderen uit favorieten",capital:"Hoofdstad",population:"Bevolking",area:"Oppervlakte",languages:"Talen",currencies:"Valuta's",borders:"Grenslanden",timezones:"Tijdzones",tld:"Internetdomein",yes:"Ja",no:"Nee",unMemberYes:"VN-lid",independentYes:"Onafhankelijk",close:"Sluiten",loading:"Laden...",noResults:"Geen landen gevonden",noResultsHint:"Probeer andere zoektermen of filters.",resetFilters:"Filters wissen",allRegions:"Alle regio's",allSubregions:"Alle subregio's",allLanguages:"Alle talen",allCurrencies:"Alle valuta's",all:"Alle",countriesFound:"landen gevonden",of:"van",nearMe:"Dichtbij mij",locating:"Locatie bepalen...",locationError:"Locatie kon niet worden bepaald",darkMode:"Donkere modus",lightMode:"Lichte modus",theme:"Thema",lang:"Taal",noBorders:"Geen grenslanden (eiland)",fifa:"FIFA-code",gini:"Gini-coëfficiënt",continents:"Continenten",addedToFav:"Toegevoegd aan favorieten!",removedFromFav:"Verwijderd uit favorieten.",showingOf:(e,t)=>`${e} van ${t} landen`,distance:"Afstand",officialName:"Officiële naam",name:"Naam"},en:{appTitle:"World Explorer",appSubtitle:"Discover countries from around the world",search:"Search a country...",filters:"Filters",region:"Region",subregion:"Subregion",language:"Language",currency:"Currency",unMember:"UN Member",independent:"Independent",sortBy:"Sort by",sortName:"Name",sortPopulation:"Population",sortArea:"Area",sortRegion:"Region",sortDistance:"Distance",ascending:"Ascending",descending:"Descending",gridView:"Grid view",tableView:"Table view",favorites:"Favorites",noFavorites:"No favorites saved yet.",addToFavorites:"Add to favorites",removeFromFavorites:"Remove from favorites",capital:"Capital",population:"Population",area:"Area",languages:"Languages",currencies:"Currencies",borders:"Bordering countries",timezones:"Time zones",tld:"Internet domain",yes:"Yes",no:"No",unMemberYes:"UN Member",independentYes:"Independent",close:"Close",loading:"Loading...",noResults:"No countries found",noResultsHint:"Try different search terms or filters.",resetFilters:"Clear filters",allRegions:"All regions",allSubregions:"All subregions",allLanguages:"All languages",allCurrencies:"All currencies",all:"All",countriesFound:"countries found",of:"of",nearMe:"Near me",locating:"Locating...",locationError:"Could not determine location",darkMode:"Dark mode",lightMode:"Light mode",theme:"Theme",lang:"Language",noBorders:"No bordering countries (island)",fifa:"FIFA code",gini:"Gini coefficient",continents:"Continents",addedToFav:"Added to favorites!",removedFromFav:"Removed from favorites.",showingOf:(e,t)=>`${e} of ${t} countries`,distance:"Distance",officialName:"Official name",name:"Name"}};let K="nl";const te=e=>{K=e in _?e:"nl"},n=(e,...t)=>{var r;const a=((r=_[K])==null?void 0:r[e])??_.nl[e]??e;return typeof a=="function"?a(...t):a},X=()=>K,N=e=>e?e.toLocaleString("nl-BE"):"—",Y=e=>e?`${e.toLocaleString("nl-BE")} km²`:"—",ae=e=>{if(!e)return"—";const t=Object.values(e);return t.length>1?`${t[0]} (+${t.length-1})`:t[0]||"—"},he=e=>e?Object.values(e).join(", "):"—",ne=e=>{if(!e)return"—";const t=Object.entries(e);if(t.length===0)return"—";const[a,r]=t[0];return`${r.symbol||""} ${r.name} (${a})`.trim()},P=e=>!e||e.length===0?"—":e.join(", "),q=e=>({Africa:"region-africa",Americas:"region-americas",Asia:"region-asia",Europe:"region-europe",Oceania:"region-oceania",Antarctic:"region-antarctic"})[e]||"region-unknown",O=(e,t)=>{if(!e||!t)return 1/0;const a=6371,r=(t[0]-e[0])*Math.PI/180,i=(t[1]-e[1])*Math.PI/180,l=Math.sin(r/2)**2+Math.cos(e[0]*Math.PI/180)*Math.cos(t[0]*Math.PI/180)*Math.sin(i/2)**2;return Math.round(a*2*Math.atan2(Math.sqrt(l),Math.sqrt(1-l)))},$e=e=>e===1/0?"—":`${N(e)} km`,we=(e,t=300)=>{let a;return(...r)=>{clearTimeout(a),a=setTimeout(()=>e(...r),t)}},oe=(e,t,a,r,i)=>{let l=e.filter(s=>{var u;if(!t)return!0;const g=t.toLowerCase(),v=s.name.common.toLowerCase(),m=s.name.official.toLowerCase(),c=(((u=s.capital)==null?void 0:u[0])||"").toLowerCase(),d=(s.region||"").toLowerCase();return v.includes(g)||m.includes(g)||c.includes(g)||d.includes(g)});if(a.region&&(l=l.filter(s=>s.region===a.region)),a.subregion&&(l=l.filter(s=>s.subregion===a.subregion)),a.language&&(l=l.filter(s=>s.languages&&Object.values(s.languages).includes(a.language))),a.currency&&(l=l.filter(s=>s.currencies&&Object.values(s.currencies).some(g=>g.name===a.currency))),a.unMember!==""){const s=a.unMember==="true";l=l.filter(g=>g.unMember===s)}if(a.independent!==""){const s=a.independent==="true";l=l.filter(g=>g.independent===s)}return l=l.sort((s,g)=>{let v,m;switch(r.field){case"name":v=s.name.common.toLowerCase(),m=g.name.common.toLowerCase();break;case"population":v=s.population||0,m=g.population||0;break;case"area":v=s.area||0,m=g.area||0;break;case"region":v=(s.region||"").toLowerCase(),m=(g.region||"").toLowerCase();break;case"distance":v=i?O(i,s.latlng):0,m=i?O(i,g.latlng):0;break;default:v=s.name.common.toLowerCase(),m=g.name.common.toLowerCase()}return r.field==="name"||r.field==="region"?r.direction==="asc"?v.localeCompare(m):m.localeCompare(v):r.direction==="asc"?v-m:m-v}),l},Le=e=>[...new Set(e.map(t=>t.region).filter(Boolean))].sort(),ke=(e,t="")=>{const a=t?e.filter(r=>r.region===t):e;return[...new Set(a.map(r=>r.subregion).filter(Boolean))].sort()},Ee=e=>[...new Set(e.flatMap(t=>t.languages?Object.values(t.languages):[]))].sort(),ye=e=>[...new Set(e.flatMap(t=>t.currencies?Object.values(t.currencies).map(a=>a.name):[]))].sort(),Ce=e=>e.length>100?{valid:!1,error:"Zoekopdracht mag maximaal 100 tekens bevatten."}:/[<>{}[\]\\^]/.test(e)?{valid:!1,error:"Ongeldige tekens in zoekopdracht."}:{valid:!0,error:""},$={FAVORITES:"we_favorites",THEME:"we_theme",LANGUAGE:"we_language",VIEW:"we_view",FILTERS:"we_filters",SORT:"we_sort",GEOLOCATION:"we_geolocation"},M=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch(a){console.warn("LocalStorage schrijffout:",a)}},S=(e,t=null)=>{try{const a=localStorage.getItem(e);return a!==null?JSON.parse(a):t}catch(a){return console.warn("LocalStorage leesfout:",a),t}},Te=e=>M($.FAVORITES,e),Me=()=>S($.FAVORITES,[]),Se=e=>M($.THEME,e),Fe=()=>S($.THEME,"light"),Ae=e=>M($.LANGUAGE,e),Oe=()=>S($.LANGUAGE,"nl"),Ie=e=>M($.VIEW,e),Be=()=>S($.VIEW,"grid"),se=e=>M($.FILTERS,e),ie=()=>S($.FILTERS,{region:"",subregion:"",language:"",currency:"",unMember:"",independent:""}),W=e=>M($.SORT,e),Ne=()=>S($.SORT,{field:"name",direction:"asc"}),ee=e=>M($.GEOLOCATION,e),je=()=>S($.GEOLOCATION,null),x=({theme:e,onThemeToggle:t,onLanguageChange:a,onFavoritesToggle:r,favCount:i})=>{const l=document.getElementById("navbar");l.innerHTML=`
    <div class="navbar-brand">
      <span class="navbar-globe">🌍</span>
      <div class="navbar-title-group">
        <h1 class="navbar-title">${n("appTitle")}</h1>
        <p class="navbar-subtitle">${n("appSubtitle")}</p>
      </div>
    </div>

    <div class="navbar-actions">
      <!-- Taal schakelaar -->
      <div class="nav-btn-group">
        <button
          class="nav-btn lang-btn ${X()==="nl"?"active":""}"
          data-lang="nl"
          title="Nederlands"
          aria-label="Schakel naar Nederlands"
        >NL</button>
        <button
          class="nav-btn lang-btn ${X()==="en"?"active":""}"
          data-lang="en"
          title="English"
          aria-label="Switch to English"
        >EN</button>
      </div>

      <!-- Thema toggle -->
      <button
        class="nav-btn icon-btn theme-btn"
        id="theme-toggle"
        title="${n(e==="dark"?"lightMode":"darkMode")}"
        aria-label="${n(e==="dark"?"lightMode":"darkMode")}"
      >
        ${e==="dark"?"☀️":"🌙"}
      </button>

      <!-- Favorieten knop -->
      <button
        class="nav-btn fav-toggle-btn"
        id="favorites-toggle"
        title="${n("favorites")}"
        aria-label="${n("favorites")}"
      >
        ⭐ ${n("favorites")}
        ${i>0?`<span class="fav-badge">${i}</span>`:""}
      </button>
    </div>
  `,l.querySelectorAll(".lang-btn").forEach(v=>{v.addEventListener("click",()=>a(v.dataset.lang))}),l.querySelector("#theme-toggle").addEventListener("click",t),l.querySelector("#favorites-toggle").addEventListener("click",r)},E=({searchQuery:e,view:t,totalCount:a,filteredCount:r,onSearch:i,onViewChange:l,onNearMe:s,hasLocation:g})=>{const v=document.getElementById("search-bar-container");v.innerHTML=`
    <div class="search-bar">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input
          type="search"
          id="search-input"
          class="search-input"
          placeholder="${n("search")}"
          value="${e}"
          maxlength="100"
          autocomplete="off"
          aria-label="${n("search")}"
        />
        ${e?'<button class="search-clear" id="search-clear" aria-label="Wis zoekopdracht">✕</button>':""}
        <div class="search-error" id="search-error" role="alert"></div>
      </div>

      <div class="search-controls">
        <!-- Near me knop (Geolocation API) -->
        <button class="nav-btn icon-btn ${g?"active":""}" id="near-me-btn" title="${n("nearMe")}">
          📍 ${n("nearMe")}
        </button>

        <!-- View toggle knoppen -->
        <div class="view-toggle" role="group" aria-label="Weergave kiezen">
          <button
            class="nav-btn icon-btn ${t==="grid"?"active":""}"
            data-view="grid"
            title="${n("gridView")}"
            aria-label="${n("gridView")}"
            aria-pressed="${t==="grid"}"
          >⊞</button>
          <button
            class="nav-btn icon-btn ${t==="table"?"active":""}"
            data-view="table"
            title="${n("tableView")}"
            aria-label="${n("tableView")}"
            aria-pressed="${t==="table"}"
          >☰</button>
        </div>
      </div>
    </div>

    <div class="stats-bar">
      <span>${n("showingOf",r,a)}</span>
      ${r!==a?'<span class="stats-filtered">(gefilterd)</span>':""}
    </div>
  `;const m=we(u=>{const p=Ce(u),f=document.getElementById("search-error");if(!p.valid){f&&(f.textContent=p.error);return}f&&(f.textContent=""),i(u)},350);v.querySelector("#search-input").addEventListener("input",u=>m(u.target.value));const d=v.querySelector("#search-clear");d&&d.addEventListener("click",()=>{i("")}),v.querySelector("#near-me-btn").addEventListener("click",s),v.querySelectorAll("[data-view]").forEach(u=>{u.addEventListener("click",()=>l(u.dataset.view))})},y=({countries:e,filters:t,sort:a,onFilterChange:r,onSortChange:i,onReset:l})=>{const s=document.getElementById("filter-sidebar"),g=Le(e),v=ke(e,t.region),m=Ee(e),c=ye(e),d=(b,F,L,h,A)=>`
    <div class="filter-group">
      <label class="filter-label" for="${b}">${F}</label>
      <select class="filter-select" id="${b}" name="${b}">
        <option value="">${A}</option>
        ${L.map(w=>`
          <option value="${w}" ${w===h?"selected":""}>${w}</option>
        `).join("")}
      </select>
    </div>
  `;s.innerHTML=`
    <div class="filter-bar">
      <div class="filter-header">
        <h2 class="filter-title">🔧 ${n("filters")}</h2>
        <button class="btn-reset" id="reset-filters" title="${n("resetFilters")}">
          ${n("resetFilters")}
        </button>
      </div>

      <!-- Regio filter -->
      ${d("filter-region",n("region"),g,t.region,n("allRegions"))}

      <!-- Subregio filter (afhankelijk van regio) -->
      ${d("filter-subregion",n("subregion"),v,t.subregion,n("allSubregions"))}

      <!-- Taal filter -->
      ${d("filter-language",n("language"),m,t.language,n("allLanguages"))}

      <!-- Valuta filter -->
      ${d("filter-currency",n("currency"),c,t.currency,n("allCurrencies"))}

      <!-- VN-lid filter -->
      <div class="filter-group">
        <label class="filter-label" for="filter-un">${n("unMember")}</label>
        <select class="filter-select" id="filter-un">
          <option value="">${n("all")}</option>
          <option value="true" ${t.unMember==="true"?"selected":""}>${n("yes")}</option>
          <option value="false" ${t.unMember==="false"?"selected":""}>${n("no")}</option>
        </select>
      </div>

      <!-- Onafhankelijk filter -->
      <div class="filter-group">
        <label class="filter-label" for="filter-independent">${n("independent")}</label>
        <select class="filter-select" id="filter-independent">
          <option value="">${n("all")}</option>
          <option value="true" ${t.independent==="true"?"selected":""}>${n("yes")}</option>
          <option value="false" ${t.independent==="false"?"selected":""}>${n("no")}</option>
        </select>
      </div>

      <hr class="filter-divider" />

      <!-- Sortering -->
      <div class="filter-group">
        <label class="filter-label" for="sort-field">${n("sortBy")}</label>
        <select class="filter-select" id="sort-field">
          <option value="name" ${a.field==="name"?"selected":""}>${n("sortName")}</option>
          <option value="population" ${a.field==="population"?"selected":""}>${n("sortPopulation")}</option>
          <option value="area" ${a.field==="area"?"selected":""}>${n("sortArea")}</option>
          <option value="region" ${a.field==="region"?"selected":""}>${n("sortRegion")}</option>
          <option value="distance" ${a.field==="distance"?"selected":""}>${n("sortDistance")}</option>
        </select>
      </div>

      <div class="filter-group">
        <label class="filter-label" for="sort-direction">Richting</label>
        <select class="filter-select" id="sort-direction">
          <option value="asc" ${a.direction==="asc"?"selected":""}>${n("ascending")} ↑</option>
          <option value="desc" ${a.direction==="desc"?"selected":""}>${n("descending")} ↓</option>
        </select>
      </div>
    </div>
  `,Object.entries({"#filter-region":"region","#filter-subregion":"subregion","#filter-language":"language","#filter-currency":"currency","#filter-un":"unMember","#filter-independent":"independent"}).forEach(([b,F])=>{const L=s.querySelector(b);L&&L.addEventListener("change",h=>r({...t,[F]:h.target.value}))});const p=s.querySelector("#sort-field"),f=s.querySelector("#sort-direction");p.addEventListener("change",b=>i({...a,field:b.target.value})),f.addEventListener("change",b=>i({...a,direction:b.target.value})),s.querySelector("#reset-filters").addEventListener("click",l)},Re=(e,t,a=null)=>{var p,f;const r=e.name.common,i=P(e.capital),l=e.region||"—",s=e.subregion||"—",g=N(e.population),v=Y(e.area),m=ae(e.languages),c=ne(e.currencies),d=((p=e.flags)==null?void 0:p.png)||((f=e.flags)==null?void 0:f.svg)||"",u=q(e.region);return`
    <article
      class="country-card"
      data-code="${e.cca2}"
      tabindex="0"
      role="button"
      aria-label="${r} openen"
    >
      <!-- Vlag -->
      <div class="card-flag-wrapper">
        <img
          class="card-flag"
          src="${d}"
          alt="Vlag van ${r}"
          loading="lazy"
          onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 4 3%22><rect fill=%22%23ddd%22 width=%224%22 height=%223%22/></svg>'"
        />
        <!-- Regio badge -->
        <span class="region-badge ${u}">${l}</span>
      </div>

      <!-- Kaartinhoud -->
      <div class="card-body">
        <h3 class="card-title">${r}</h3>

        <!-- 6 details per item (vereiste) -->
        <dl class="card-details">
          <div class="card-detail">
            <dt>🏛️ ${n("capital")}</dt>
            <dd>${i}</dd>
          </div>
          <div class="card-detail">
            <dt>👥 ${n("population")}</dt>
            <dd>${g}</dd>
          </div>
          <div class="card-detail">
            <dt>📐 ${n("area")}</dt>
            <dd>${v}</dd>
          </div>
          <div class="card-detail">
            <dt>🗣️ ${n("languages")}</dt>
            <dd>${m}</dd>
          </div>
          <div class="card-detail">
            <dt>💰 ${n("currency")}</dt>
            <dd class="currency-text">${c}</dd>
          </div>
          <div class="card-detail">
            <dt>🌍 ${n("subregion")}</dt>
            <dd>${s}</dd>
          </div>
          ${a!==null?`
          <div class="card-detail">
            <dt>📍 ${n("distance")}</dt>
            <dd>${$e(a)}</dd>
          </div>`:""}
        </dl>
      </div>

      <!-- Kaartacties -->
      <div class="card-actions">
        <button
          class="btn-favorite ${t?"is-favorite":""}"
          data-action="favorite"
          data-code="${e.cca2}"
          title="${n(t?"removeFromFavorites":"addToFavorites")}"
          aria-label="${n(t?"removeFromFavorites":"addToFavorites")}"
          aria-pressed="${t}"
        >
          ${t?"⭐":"☆"}
        </button>
        <div class="un-badge ${e.unMember?"un-member":"un-not"}">
          ${e.unMember?"🇺🇳 VN":"—"}
        </div>
      </div>
    </article>
  `},re=(e,t,a,r)=>{const i=document.getElementById("countries-view");if(e.length===0){i.innerHTML=`
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>${n("noResults")}</h3>
        <p>${n("noResultsHint")}</p>
      </div>
    `;return}const l=e.map(s=>{const g=t.includes(s.cca2),v=a?r(a,s.latlng):null;return Re(s,g,v)}).join("");i.innerHTML=`<div class="countries-grid">${l}</div>`},Ve=(e,t)=>{const a=document.querySelector(`.btn-favorite[data-code="${e}"]`);a&&(a.classList.toggle("is-favorite",t),a.setAttribute("aria-pressed",t),a.setAttribute("title",n(t?"removeFromFavorites":"addToFavorites")),a.textContent=t?"⭐":"☆")},He=()=>[{key:"flag",label:"Vlag",sortable:!1},{key:"name",label:n("name"),sortable:!0},{key:"capital",label:n("capital"),sortable:!1},{key:"region",label:n("region"),sortable:!0},{key:"population",label:n("population"),sortable:!0},{key:"area",label:n("area"),sortable:!0},{key:"language",label:n("languages"),sortable:!1},{key:"currency",label:n("currency"),sortable:!1},{key:"unMember",label:n("unMember"),sortable:!1},{key:"actions",label:"★",sortable:!1}],le=({countries:e,favorites:t,sort:a,userLocation:r,calculateDist:i,onSort:l})=>{const s=document.getElementById("countries-view");if(e.length===0){s.innerHTML=`
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>${n("noResults")}</h3>
        <p>${n("noResultsHint")}</p>
      </div>
    `;return}const v=He().map(c=>{if(!c.sortable)return`<th class="th-cell">${c.label}</th>`;const d=a.field===c.key,u=d?a.direction==="asc"?" ↑":" ↓":" ⇅";return`
      <th
        class="th-cell sortable ${d?"sort-active":""}"
        data-sort="${c.key}"
        tabindex="0"
        role="button"
        aria-label="Sorteer op ${c.label}"
        aria-sort="${d?a.direction==="asc"?"ascending":"descending":"none"}"
      >
        ${c.label}<span class="sort-icon">${u}</span>
      </th>
    `}).join(""),m=e.map(c=>{var f;const d=t.includes(c.cca2);r&&i(r,c.latlng);const u=q(c.region),p=((f=c.flags)==null?void 0:f.png)||"";return`
      <tr
        class="table-row"
        data-code="${c.cca2}"
        tabindex="0"
        role="button"
        aria-label="${c.name.common} openen"
      >
        <td class="td-flag">
          <img
            src="${p}"
            alt="Vlag van ${c.name.common}"
            class="table-flag"
            loading="lazy"
          />
        </td>
        <td class="td-name">
          <strong>${c.name.common}</strong>
        </td>
        <td>${P(c.capital)}</td>
        <td>
          <span class="region-badge ${u}">${c.region||"—"}</span>
        </td>
        <td class="td-number">${N(c.population)}</td>
        <td class="td-number">${Y(c.area)}</td>
        <td>${ae(c.languages)}</td>
        <td class="td-currency">${ne(c.currencies)}</td>
        <td class="td-center">
          ${c.unMember?'<span class="un-yes">✓</span>':'<span class="un-no">—</span>'}
        </td>
        <td class="td-center">
          <button
            class="btn-favorite-sm ${d?"is-favorite":""}"
            data-action="favorite"
            data-code="${c.cca2}"
            title="${n(d?"removeFromFavorites":"addToFavorites")}"
            aria-pressed="${d}"
          >
            ${d?"⭐":"☆"}
          </button>
        </td>
      </tr>
    `}).join("");s.innerHTML=`
    <div class="table-wrapper">
      <table class="countries-table" role="table">
        <thead>
          <tr>${v}</tr>
        </thead>
        <tbody>
          ${m}
        </tbody>
      </table>
    </div>
  `,s.querySelectorAll(".th-cell.sortable").forEach(c=>{const d=()=>{const u=c.dataset.sort,p=a.field===u&&a.direction==="asc"?"desc":"asc";l({field:u,direction:p})};c.addEventListener("click",d),c.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),d())})})},Pe=(e,t)=>{const a=document.querySelector(`.btn-favorite-sm[data-code="${e}"]`);a&&(a.classList.toggle("is-favorite",t),a.setAttribute("aria-pressed",t),a.textContent=t?"⭐":"☆")},qe=async(e,t,a)=>{var F,L;const r=document.getElementById("modal-backdrop"),i=document.getElementById("country-modal"),l=e.name.common,s=e.name.official,g=P(e.capital),v=((F=e.flags)==null?void 0:F.svg)||((L=e.flags)==null?void 0:L.png)||"",m=t.includes(e.cca2),c=q(e.region);i.innerHTML=`
    <div class="modal-inner">
      <div class="modal-header">
        <div class="modal-flag-wrapper">
          <img src="${v}" alt="Vlag van ${l}" class="modal-flag" />
        </div>
        <div class="modal-title-group">
          <h2 class="modal-country-name">${l}</h2>
          <p class="modal-official-name">${s}</p>
          <span class="region-badge ${c}">${e.region}</span>
        </div>
        <div class="modal-header-actions">
          <button
            class="btn-favorite modal-fav-btn ${m?"is-favorite":""}"
            id="modal-fav-btn"
            data-code="${e.cca2}"
            title="${n(m?"removeFromFavorites":"addToFavorites")}"
            aria-pressed="${m}"
          >
            ${m?"⭐ Favoriet":"☆ Favoriet"}
          </button>
          <button class="modal-close-btn" id="modal-close" aria-label="${n("close")}">✕</button>
        </div>
      </div>

      <div class="modal-body">
        <!-- Kolom 1: Basis info -->
        <section class="modal-section">
          <h3 class="modal-section-title">📋 Basisinformatie</h3>
          <dl class="modal-details">
            <div class="modal-detail-row">
              <dt>${n("capital")}</dt>
              <dd>${g}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("region")}</dt>
              <dd>${e.region||"—"}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("subregion")}</dt>
              <dd>${e.subregion||"—"}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("continents")}</dt>
              <dd>${(e.continents||[]).join(", ")||"—"}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("tld")}</dt>
              <dd>${(e.tld||[]).join(", ")||"—"}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("fifa")}</dt>
              <dd>${e.fifa||"—"}</dd>
            </div>
          </dl>
        </section>

        <!-- Kolom 2: Statistieken -->
        <section class="modal-section">
          <h3 class="modal-section-title">📊 Statistieken</h3>
          <dl class="modal-details">
            <div class="modal-detail-row">
              <dt>${n("population")}</dt>
              <dd>${N(e.population)}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("area")}</dt>
              <dd>${Y(e.area)}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("gini")}</dt>
              <dd>${e.gini?Object.values(e.gini).join(", "):"—"}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("unMember")}</dt>
              <dd>${e.unMember?`✅ ${n("yes")}`:`❌ ${n("no")}`}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("independent")}</dt>
              <dd>${e.independent?`✅ ${n("yes")}`:`❌ ${n("no")}`}</dd>
            </div>
          </dl>
        </section>

        <!-- Kolom 3: Taal & Valuta -->
        <section class="modal-section">
          <h3 class="modal-section-title">🗣️ Taal & Valuta</h3>
          <dl class="modal-details">
            <div class="modal-detail-row">
              <dt>${n("languages")}</dt>
              <dd>${he(e.languages)}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("currencies")}</dt>
              <dd>${e.currencies?Object.entries(e.currencies).map(([h,A])=>`${A.symbol||""} ${A.name} (${h})`).join(", "):"—"}</dd>
            </div>
            <div class="modal-detail-row">
              <dt>${n("timezones")}</dt>
              <dd>${(e.timezones||[]).slice(0,3).join(", ")}${(e.timezones||[]).length>3?` +${e.timezones.length-3}`:""}</dd>
            </div>
          </dl>
        </section>

        <!-- Grenslanden (laden via Promise) -->
        <section class="modal-section modal-section-full">
          <h3 class="modal-section-title">🗺️ ${n("borders")}</h3>
          <div id="modal-borders">
            <div class="loading-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,r.classList.remove("hidden"),i.classList.remove("hidden"),document.body.style.overflow="hidden";const d=i.querySelector("#modal-close");d.focus();const u=()=>{r.classList.add("hidden"),i.classList.add("hidden"),document.body.style.overflow=""};d.addEventListener("click",u),r.addEventListener("click",u,{once:!0});const p=h=>{h.key==="Escape"&&(u(),document.removeEventListener("keydown",p))};document.addEventListener("keydown",p);const f=i.querySelector("#modal-fav-btn");f.addEventListener("click",()=>{a(e.cca2);const h=!f.classList.contains("is-favorite");f.classList.toggle("is-favorite",h),f.textContent=h?"⭐ Favoriet":"☆ Favoriet",f.setAttribute("aria-pressed",h)});const b=i.querySelector("#modal-borders");try{const h=await be(e.borders||[]);if(!h||h.length===0)b.innerHTML=`<p class="no-borders">${n("noBorders")}</p>`;else{const A=h.map(w=>{var B;return`
          <button class="border-badge" data-code="${w.cca2}" title="${w.name.common}">
            <img src="${((B=w.flags)==null?void 0:B.png)||""}" alt="" class="border-flag" />
            ${w.name.common}
          </button>
        `}).join("");b.innerHTML=`<div class="borders-list">${A}</div>`,b.addEventListener("click",w=>{const B=w.target.closest(".border-badge");B&&(u(),document.dispatchEvent(new CustomEvent("openCountry",{detail:{code:B.dataset.code}})))})}}catch{b.innerHTML='<p class="error-text">Grenslanden konden niet worden geladen.</p>'}},z=({isOpen:e,favorites:t,allCountries:a,onClose:r,onRemoveFavorite:i,onOpenCountry:l})=>{const s=document.getElementById("favorites-panel");if(!e){s.classList.add("hidden");return}s.classList.remove("hidden");const g=t.map(d=>a.find(u=>u.cca2===d)).filter(Boolean),v=g.length===0?`<p class="no-fav-msg">${n("noFavorites")}</p>`:g.map(d=>{var b;const u=((b=d.flags)==null?void 0:b.png)||"",p=P(d.capital),f=q(d.region);return`
          <li class="fav-item" data-code="${d.cca2}">
            <button class="fav-item-btn" data-action="open" data-code="${d.cca2}">
              <img src="${u}" alt="Vlag van ${d.name.common}" class="fav-flag" loading="lazy" />
              <div class="fav-info">
                <strong class="fav-name">${d.name.common}</strong>
                <span class="fav-capital">${p}</span>
                <span class="region-badge ${f} fav-region">${d.region}</span>
              </div>
              <span class="fav-pop">👥 ${N(d.population)}</span>
            </button>
            <button
              class="fav-remove-btn"
              data-action="remove"
              data-code="${d.cca2}"
              title="${n("removeFromFavorites")}"
              aria-label="${n("removeFromFavorites")} - ${d.name.common}"
            >✕</button>
          </li>
        `}).join("");s.innerHTML=`
    <div class="favorites-panel-inner">
      <div class="fav-header">
        <h2 class="fav-title">⭐ ${n("favorites")}</h2>
        <span class="fav-count">${g.length}</span>
        <button class="fav-close-btn" id="close-favorites" aria-label="${n("close")}">✕</button>
      </div>

      <ul class="fav-list" id="fav-list">
        ${v}
      </ul>

      ${g.length>0?`
        <div class="fav-footer">
          <button class="btn-clear-all" id="clear-all-fav">Alles wissen</button>
        </div>
      `:""}
    </div>
  `,s.querySelector("#close-favorites").addEventListener("click",r),s.querySelector("#fav-list").addEventListener("click",d=>{const u=d.target.closest('[data-action="open"]'),p=d.target.closest('[data-action="remove"]');u?l(u.dataset.code):p&&(p.closest(".fav-item").classList.add("removing"),setTimeout(()=>i(p.dataset.code),250))});const c=s.querySelector("#clear-all-fav");c&&c.addEventListener("click",()=>{confirm("Weet je zeker dat je alle favorieten wilt wissen?")&&t.forEach(d=>i(d))})},o={allCountries:[],filteredCountries:[],displayedCount:0,pageSize:24,favorites:Me(),theme:Fe(),language:Oe(),view:Be(),filters:ie(),sort:Ne(),geolocation:je(),searchQuery:"",favoritesOpen:!1};let j=null;const k=(e,t=2500)=>{const a=document.getElementById("toast");a.textContent=e,a.classList.remove("hidden"),setTimeout(()=>a.classList.add("hidden"),t)},de=e=>{document.documentElement.setAttribute("data-theme",e),o.theme=e,Se(e)},xe=()=>{const e=o.theme==="light"?"dark":"light";de(e),x(D())},ze=e=>{o.language=e,te(e),Ae(e),ve()},De=()=>{j&&j.disconnect();const e=document.getElementById("scroll-sentinel");e&&(j=new IntersectionObserver(t=>{t.forEach(a=>{a.isIntersecting&&Ge()})},{rootMargin:"200px",threshold:0}),j.observe(e))},Ge=()=>{const e=o.filteredCountries.length-o.displayedCount;if(e<=0)return;const t=Math.min(o.pageSize,e);o.displayedCount+=t,Ue()},I=()=>{o.filteredCountries=oe(o.allCountries,o.searchQuery,o.filters,o.sort,o.geolocation),o.displayedCount=0,Q()},Q=()=>{const e=o.filteredCountries.slice(0,o.pageSize);o.displayedCount=e.length,o.view==="grid"?re(e,o.favorites,o.geolocation,O):le({countries:e,favorites:o.favorites,sort:o.sort,userLocation:o.geolocation,calculateDist:O,onSort:J}),ce(),De()},Ue=()=>{const e=o.filteredCountries.slice(0,o.displayedCount);o.view!=="grid"?le({countries:e,favorites:o.favorites,sort:o.sort,userLocation:o.geolocation,calculateDist:O,onSort:J}):re(e,o.favorites,o.geolocation,O),ce()};let R=null,V=null;const ce=()=>{const e=document.getElementById("countries-view");e&&(R&&e.removeEventListener("click",R),V&&e.removeEventListener("keydown",V),R=t=>{const a=t.target.closest('[data-action="favorite"]');if(a){t.stopPropagation(),Z(a.dataset.code);return}const r=t.target.closest("[data-code]");r&&H(r.dataset.code)},V=t=>{if(t.key==="Enter"||t.key===" "){const a=t.target.closest("[data-code]");a&&!t.target.closest('[data-action="favorite"]')&&(t.preventDefault(),H(a.dataset.code))}},e.addEventListener("click",R),e.addEventListener("keydown",V))},ge=e=>{o.searchQuery=e,I();const t=document.querySelector(".stats-bar");if(t){const i=o.filteredCountries.length,l=o.allCountries.length;t.innerHTML=`
      <span>${n("showingOf",i,l)}</span>
      ${i!==l?'<span class="stats-filtered">(gefilterd)</span>':""}
    `}const a=document.querySelector(".search-input-wrapper"),r=document.getElementById("search-clear");if(e&&!r&&a){const i=document.createElement("button");i.className="search-clear",i.id="search-clear",i.setAttribute("aria-label","Wis zoekopdracht"),i.textContent="✕",i.addEventListener("click",()=>ge("")),a.appendChild(i)}else if(!e&&r){r.remove();const i=document.getElementById("search-input");i&&(i.value="")}},_e=e=>{o.filters=e,se(e),I(),E(C()),y(T())},J=e=>{o.sort=e,W(e),I(),y(T())},We=()=>{o.filters=ie(),o.filters={region:"",subregion:"",language:"",currency:"",unMember:"",independent:""},o.searchQuery="",se(o.filters),I(),E(C()),y(T())},Z=e=>{o.favorites.includes(e)?(o.favorites=o.favorites.filter(r=>r!==e),k(n("removedFromFav"))):(o.favorites=[...o.favorites,e],k(n("addedToFav"))),Te(o.favorites);const a=o.favorites.includes(e);Ve(e,a),Pe(e,a),x(D()),z(G())},H=e=>{const t=o.allCountries.find(a=>a.cca2===e);t&&qe(t,o.favorites,a=>{Z(a)})},Ke=e=>{o.view=e,Ie(e),Q(),E(C())},Ye=()=>{if(o.geolocation){o.geolocation=null,ee(null),o.sort={field:"name",direction:"asc"},W(o.sort),I(),E(C()),y(T()),k("📍 Locatie uitgeschakeld");return}if(!navigator.geolocation){k(n("locationError"));return}k(n("locating")),new Promise((t,a)=>{navigator.geolocation.getCurrentPosition(t,a,{timeout:1e4,maximumAge:3e5})}).then(t=>{const a=[t.coords.latitude,t.coords.longitude];o.geolocation=a,ee(a),o.sort={field:"distance",direction:"asc"},W(o.sort),I(),E(C()),y(T()),k("📍 Landen gesorteerd op afstand!")}).catch(()=>k(n("locationError")))},ue=()=>{o.favoritesOpen=!o.favoritesOpen,z(G())},D=()=>({theme:o.theme,onThemeToggle:xe,onLanguageChange:ze,onFavoritesToggle:ue,favCount:o.favorites.length}),C=()=>({searchQuery:o.searchQuery,view:o.view,totalCount:o.allCountries.length,filteredCount:o.filteredCountries.length,onSearch:ge,onViewChange:Ke,onNearMe:Ye,hasLocation:!!o.geolocation}),T=()=>({countries:o.allCountries,filters:o.filters,sort:o.sort,onFilterChange:_e,onSortChange:J,onReset:We}),G=()=>({isOpen:o.favoritesOpen,favorites:o.favorites,allCountries:o.allCountries,onClose:ue,onRemoveFavorite:e=>Z(e),onOpenCountry:e=>H(e)}),ve=()=>{x(D()),E(C()),y(T()),Q(),z(G())},Qe=()=>{const e=document.getElementById("countries-view"),t=Array.from({length:12},()=>`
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
  `).join("");e.innerHTML=`<div class="countries-grid">${t}</div>`};document.addEventListener("openCountry",e=>{H(e.detail.code)});const Je=async()=>{te(o.language),de(o.theme),x(D()),E(C()),y(T()),z(G()),Qe();const e=document.getElementById("loading-indicator");e.classList.remove("hidden");let t;try{t=await pe()}catch(a){console.error("API fout:",a),e.classList.add("hidden");const r=document.getElementById("countries-view");r.innerHTML=`
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <h3>Verbindingsfout</h3>
        <p>Landen konden niet worden geladen. Controleer je internetverbinding.</p>
        <p style="font-size:0.75rem;color:var(--color-error);margin-top:0.5rem">${a.message}</p>
        <button class="nav-btn" onclick="location.reload()" style="margin-top:1rem">
          🔄 Opnieuw proberen
        </button>
      </div>
    `;return}o.allCountries=t,o.filteredCountries=oe(t,o.searchQuery,o.filters,o.sort,o.geolocation),e.classList.add("hidden");try{ve()}catch(a){console.error("Renderfout:",a);const r=document.getElementById("countries-view");r.innerHTML=`
      <div class="empty-state">
        <div class="empty-icon">💥</div>
        <h3>Weergavefout</h3>
        <p>Er ging iets mis bij het weergeven van de landen.</p>
        <p style="font-size:0.75rem;color:var(--color-error);margin-top:0.5rem">${a.message}</p>
        <button class="nav-btn" onclick="location.reload()" style="margin-top:1rem">
          🔄 Opnieuw proberen
        </button>
      </div>
    `}};Je().catch(e=>console.error("Onverwachte fout:",e));

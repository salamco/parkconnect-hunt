// ===== App State =====
let currentPage = 'home';
let currentHuntStep = 0;
let leafletMap = null;
let modalGalleryIndex = 0;
window.currentLang = 'en';

// ===== Navigation =====
function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  renderPage();
  window.scrollTo(0, 0);
  document.getElementById('nav').classList.remove('open');
}

function toggleMobileMenu() {
  document.getElementById('nav').classList.toggle('open');
}

function changeLanguage(lang) {
  window.currentLang = lang;
  document.querySelectorAll('.nav-link').forEach(l => {
    const page = l.dataset.page;
    const keys = { home:'home', about:'about', 'treasure-hunt':'treasureHunt', map:'map', contact:'contact', search:'exploreParks', activities:'activities' };
    if (keys[page]) l.textContent = t(keys[page]);
  });
  renderPage();
}

// ===== Render Router =====
function renderPage() {
  const app = document.getElementById('app');
  switch (currentPage) {
    case 'home': app.innerHTML = renderHome(); initHuntBuilder(); break;
    case 'about': app.innerHTML = renderAbout(); break;
    case 'treasure-hunt': app.innerHTML = renderHome(); initHuntBuilder(); scrollToHunt(); break;
    case 'map': app.innerHTML = renderMap(); initMap(); break;
    case 'contact': app.innerHTML = renderContact(); break;
    case 'search': app.innerHTML = renderSearch(); initSearch(); break;
    case 'activities': app.innerHTML = renderActivities(); initActivities(); break;
    default: app.innerHTML = renderHome(); initHuntBuilder();
  }
}

function scrollToHunt() {
  setTimeout(() => {
    const el = document.getElementById('hunt-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ===== Page Renderers =====

function renderHome() {
  return `
    <!-- Intro Section: white bg, 2-column -->
    <section class="intro-section">
      <div class="intro-grid">
        <div>
          <h2>Parkconnect</h2>
          <p>ParkConnect is a European initiative that maps parks and green spaces across the continent, connecting them with environmental education activities for young people. We bring together educators, youth workers, and park managers to create meaningful outdoor learning experiences.</p>
        </div>
        <div>
          <h2>Our Mission</h2>
          <p>Empowering educators and youth workers with tools and resources to design engaging environmental education experiences in parks across Europe. Through our platform, we support biodiversity awareness, climate education, and sustainable development goals.</p>
        </div>
      </div>
    </section>

    <!-- Hero Section: light blue gradient -->
    <section class="hero">
      <div class="hero-badge">Bespoke Hunt Builder</div>
      <h1>${t('heroTitle')}</h1>
      <p>${t('heroSubtitle')}</p>
    </section>

    <!-- Feature Cards: horizontal layout -->
    <section class="features">
      <div class="feature-card">
        <div class="icon">🌱</div>
        <div>
          <h3>${t('feature1Title')}</h3>
          <p>${t('feature1Desc')}</p>
        </div>
      </div>
      <div class="feature-card">
        <div class="icon">🔄</div>
        <div>
          <h3>${t('feature2Title')}</h3>
          <p>${t('feature2Desc')}</p>
        </div>
      </div>
      <div class="feature-card">
        <div class="icon">♿</div>
        <div>
          <h3>${t('feature3Title')}</h3>
          <p>${t('feature3Desc')}</p>
        </div>
      </div>
    </section>

    <!-- Treasure Hunt Form (on homepage with sidebar) -->
    <section class="hunt-section" id="hunt-form">
      <div class="hunt-layout">
        <div class="hunt-sidebar">
          <div class="hunt-sidebar-title">FORM PROGRESS</div>
          ${HUNT_STEPS.map((s, i) => `
            <div class="hunt-sidebar-step ${i === 0 ? 'active' : ''}" data-step="${i}" onclick="goHuntStep(${i})">
              <span class="step-num">${s.num}</span>
              <span>${s.title}</span>
            </div>
          `).join('')}
        </div>
        <div class="hunt-content">
          ${HUNT_STEPS.map((step, i) => `
            <div class="hunt-step ${i === 0 ? 'active' : ''}" data-step="${i}">
              <h2>${step.title}</h2>
              <p>${step.description}</p>
              ${renderHuntFields(step.fields)}
              <div class="hunt-nav">
                ${i > 0 ? `<button class="btn-prev" onclick="goHuntStep(${i - 1})">‹ ${t('previous')}</button>` : '<div></div>'}
                ${i < HUNT_STEPS.length - 1
                  ? `<button class="btn-next" onclick="goHuntStep(${i + 1})">${t('next')} ›</button>`
                  : `<button class="btn-next" onclick="submitHunt()">${t('submit')}</button>`}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Explore Parks CTA -->
    <section style="text-align:center;padding:2.5rem 2rem;background:var(--card-bg);border-top:1px solid var(--border-color)">
      <h2 style="font-family:var(--font-heading);font-size:1.5rem;font-weight:600;margin-bottom:0.5rem;color:var(--text-color)">${t('exploreParks')}</h2>
      <p style="color:var(--muted-green);max-width:500px;margin:0 auto 1.5rem;font-size:14px">Discover ${PARKS.length} parks across Europe for your environmental education activities.</p>
      <a href="#" class="btn btn-primary" onclick="navigate('search')">Explore Parks</a>
    </section>
  `;
}

function renderAbout() {
  return `
    <div class="page-header">
      <h1>${t('aboutTitle')}</h1>
    </div>
    <div class="about-content">
      <h2>Our Mission</h2>
      <p>${t('aboutDesc1') || 'ParkConnect is a European initiative that maps parks and green spaces across the continent, connecting them with environmental education activities for young people.'}</p>
      <h2>The Treasure Hunt Builder</h2>
      <p>${t('aboutDesc2') || 'Our treasure hunt builder lets educators, youth workers, and park managers create engaging outdoor learning experiences that connect participants with nature, biodiversity, and sustainability.'}</p>
      <h2>The Partnership</h2>
      <p>${t('aboutDesc3') || 'The project is co-funded by the European Union through the Erasmus+ programme, bringing together partners from Bulgaria, Italy, France, Germany, North Macedonia, and Spain.'}</p>
      <h2>Environmental Education Toolkit</h2>
      <p>Our toolkit includes 15 participatory activities adapted for environmental educators and youth workers operating in European parks. These activities cover biodiversity, climate, water, and sustainability through sensory, cooperative, simulation, debate, mapping, and ideation methodologies.</p>
      <div style="margin-top:1.5rem">
        <a href="#" class="btn btn-primary" onclick="navigate('activities')">Explore Activities</a>
      </div>
    </div>
  `;
}

function renderSearch() {
  return `
    <div class="page-header">
      <h1>${t('searchTitle')}</h1>
      <p>${t('searchSubtitle')}</p>
    </div>
    <div class="search-section">
      <div class="search-filters">
        <div class="filter-group">
          <label>${t('country')}</label>
          <select id="filterCountry" onchange="filterParks()">
            <option value="">${t('allCountries')}</option>
            ${COUNTRIES.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
        <div class="filter-group">
          <label>${t('city')}</label>
          <select id="filterCity" onchange="filterParks()">
            <option value="">${t('allCities')}</option>
            ${CITIES.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
        <div class="filter-group">
          <label>${t('parkName')}</label>
          <input type="text" id="filterName" placeholder="${t('searchPlaceholder')}" oninput="filterParks()">
        </div>
      </div>
      <div class="amenities-section">
        <div class="amenities-toggle" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'grid' : 'none'">
          ▸ ${t('amenitiesFilter')}
        </div>
        <div class="amenities-grid" style="display:none">
          ${AMENITIES.map(a => `
            <label class="amenity-checkbox">
              <input type="checkbox" value="${a}" onchange="filterParks()"> ${a}
            </label>
          `).join('')}
        </div>
      </div>
      <p class="parks-count" id="parksCount"></p>
      <div class="parks-grid" id="parksGrid"></div>
    </div>
  `;
}

function initSearch() { filterParks(); }

function filterParks() {
  const country = document.getElementById('filterCountry')?.value || '';
  const city = document.getElementById('filterCity')?.value || '';
  const name = (document.getElementById('filterName')?.value || '').toLowerCase();
  const checkedAmenities = [...document.querySelectorAll('.amenity-checkbox input:checked')].map(c => c.value);

  let filtered = PARKS.filter(p => {
    if (country && p.country !== country) return false;
    if (city && p.city !== city) return false;
    if (name && !p.name.toLowerCase().includes(name)) return false;
    if (checkedAmenities.length > 0) {
      if (!checkedAmenities.every(a => p.amenities.includes(a))) return false;
    }
    return true;
  });

  document.getElementById('parksCount').textContent = t('showingParks').replace('{count}', filtered.length);
  document.getElementById('parksGrid').innerHTML = filtered.map(p => renderParkCard(p)).join('');
}

function renderParkCard(park) {
  const img = park.images.length > 0
    ? `<img class="park-card-img" src="${park.images[0]}" alt="${park.name}" loading="lazy">`
    : `<div class="park-card-img" style="display:flex;align-items:center;justify-content:center;color:var(--muted-green);font-size:3rem">🌿</div>`;
  return `
    <div class="park-card" onclick="showParkModal('${park.id}')">
      ${img}
      <div class="park-card-body">
        <h3>${park.name}</h3>
        <div class="park-card-location">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          ${park.city}, ${park.country}
        </div>
        <div class="park-card-tags">
          ${park.amenities.slice(0, 4).map(a => `<span class="park-tag">${a}</span>`).join('')}
          ${park.amenities.length > 4 ? `<span class="park-tag">+${park.amenities.length - 4}</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

function showParkModal(id) {
  const park = PARKS.find(p => p.id === id);
  if (!park) return;
  modalGalleryIndex = 0;

  const galleryHtml = park.images.length > 0 ? `
    <div class="modal-gallery" id="modalGallery">
      <img src="${park.images[0]}" alt="${park.name}" id="modalGalleryImg">
      ${park.images.length > 1 ? `
        <button class="modal-gallery-nav prev" onclick="galleryNav(-1, '${id}')">‹</button>
        <button class="modal-gallery-nav next" onclick="galleryNav(1, '${id}')">›</button>
      ` : ''}
    </div>
  ` : `<div class="modal-gallery" style="background:hsl(var(--muted));display:flex;align-items:center;justify-content:center;font-size:5rem">🌿</div>`;

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">✕</button>
      ${galleryHtml}
      <div class="modal-body">
        <h2>${park.name}</h2>
        <div class="location">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="var(--primary-color)"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          ${park.city}, ${park.country}
        </div>
        <p class="description">${park.description}</p>
        <div class="details-grid">
          ${park.address ? `<div class="detail-item"><span class="label">Address:</span> <span class="value">${park.address}</span></div>` : ''}
          ${park.size ? `<div class="detail-item"><span class="label">Size:</span> <span class="value">${park.size}</span></div>` : ''}
          ${park.hours ? `<div class="detail-item"><span class="label">Hours:</span> <span class="value">${park.hours}</span></div>` : ''}
          ${park.managedBy ? `<div class="detail-item"><span class="label">Managed by:</span> <span class="value">${park.managedBy}</span></div>` : ''}
        </div>
        <div style="margin-top:0.75rem">
          <h4 style="font-size:13px;font-weight:600;margin-bottom:0.375rem">Amenities</h4>
          <div class="park-card-tags">
            ${park.amenities.map(a => `<span class="park-tag">${a}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function galleryNav(dir, id) {
  const park = PARKS.find(p => p.id === id);
  if (!park) return;
  modalGalleryIndex = (modalGalleryIndex + dir + park.images.length) % park.images.length;
  document.getElementById('modalGalleryImg').src = park.images[modalGalleryIndex];
}

// ===== Map =====
function renderMap() {
  return `
    <div class="map-container">
      <div id="leaflet-map"></div>
      <div class="map-sidebar">
        <h3>${t('mapTitle') || 'Park Map'}</h3>
        <p style="font-size:13px;color:var(--muted-green);margin-bottom:0.75rem">${PARKS.length} parks mapped across Europe</p>
        <div id="mapParksList"></div>
      </div>
    </div>
  `;
}

function initMap() {
  if (leafletMap) { leafletMap.remove(); leafletMap = null; }
  leafletMap = L.map('leaflet-map').setView([45, 10], 4);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(leafletMap);

  const greenIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="background:#2E6047;width:26px;height:26px;border-radius:50%;border:2.5px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13]
  });

  PARKS.forEach(park => {
    const marker = L.marker([park.lat, park.lng], { icon: greenIcon }).addTo(leafletMap);
    marker.bindPopup(`<strong>${park.name}</strong><br>${park.city}, ${park.country}<br><small>${park.description.substring(0, 100)}...</small>`);
  });

  const listEl = document.getElementById('mapParksList');
  if (listEl) {
    listEl.innerHTML = PARKS.map(p => `
      <div style="padding:0.375rem 0;border-bottom:1px solid var(--border-color);cursor:pointer;font-size:13px" onclick="leafletMap.setView([${p.lat},${p.lng}],13)">
        <div style="font-weight:600">${p.name}</div>
        <div style="font-size:12px;color:var(--muted-green)">${p.city}, ${p.country}</div>
      </div>
    `).join('');
  }

  setTimeout(() => leafletMap.invalidateSize(), 200);
}

// ===== Treasure Hunt Builder =====
function renderHuntFields(fields) {
  if (!fields || fields.length === 0) {
    return `<div style="text-align:center;padding:2rem;color:var(--muted-green)">
      <p style="font-size:1.5rem;margin-bottom:0.75rem">✅</p>
      <p>Review all your entries above and submit your treasure hunt!</p>
    </div>`;
  }
  return fields.map(f => {
    if (f.type === 'text') return `<label>${f.label}</label><input type="text" placeholder="${f.placeholder || ''}">`;
    if (f.type === 'textarea') return `<label>${f.label}</label><textarea placeholder="${f.placeholder || ''}"></textarea>`;
    if (f.type === 'select') return `<label>${f.label}</label><select>${f.options.map(o => `<option>${o}</option>`).join('')}</select>`;
    if (f.type === 'checkboxes') return `<label>${f.label}</label><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:0.375rem;margin-bottom:0.75rem">${f.options.map(o => `<label class="amenity-checkbox"><input type="checkbox"> ${o}</label>`).join('')}</div>`;
    return '';
  }).join('');
}

function initHuntBuilder() {
  currentHuntStep = 0;
}

function goHuntStep(step) {
  currentHuntStep = step;
  document.querySelectorAll('.hunt-step').forEach((el, i) => el.classList.toggle('active', i === step));
  document.querySelectorAll('.hunt-sidebar-step').forEach((el, i) => {
    el.classList.remove('active', 'completed');
    if (i === step) el.classList.add('active');
    else if (i < step) el.classList.add('completed');
  });
  // Scroll form content to top
  const content = document.querySelector('.hunt-content');
  if (content) content.scrollTop = 0;
}

function submitHunt() {
  alert('Your treasure hunt has been submitted! Our team will review it and add it to the ParkConnect platform.');
}

// ===== Activities =====
function renderActivities() {
  return `
    <section class="activities-hero">
      <div class="subtitle">${t('activitiesSubtitle')}</div>
      <h1>${t('activitiesTitle')}</h1>
      <p>${t('activitiesDesc')}</p>
      <div class="buttons">
        <a href="#activities-list" class="btn btn-primary">${t('browseActivities')}</a>
        <a href="#" class="btn btn-secondary" onclick="alert('PDF download coming soon!')">${t('downloadPdf')}</a>
      </div>
    </section>
    <div class="activities-info">
      <div class="activities-info-item">
        <div class="label">${t('forLabel')}</div>
        <div class="value">${t('forValue')}</div>
      </div>
      <div class="activities-info-item">
        <div class="label">${t('agesLabel')}</div>
        <div class="value">${t('agesValue')}</div>
      </div>
      <div class="activities-info-item">
        <div class="label">${t('settingLabel')}</div>
        <div class="value">${t('settingValue')}</div>
      </div>
      <div class="activities-info-item">
        <div class="label">${t('languagesLabel')}</div>
        <div class="value">${t('languagesValue')}</div>
      </div>
    </div>
    <div class="activities-section">
      <h2>${t('howToUse')}</h2>
      <p style="margin-top:1rem;color:var(--muted-green);font-size:14px">${t('howToUseDesc') || 'These 15 participatory activities are adapted for environmental educators and youth workers operating in European parks under the ParkConnect framework.'}</p>
      <div class="criteria-cards">
        <div class="criteria-card"><h4>Direct environmental focus</h4><p>Conservation, biodiversity, climate, water, sustainable consumption.</p></div>
        <div class="criteria-card"><h4>Field-adaptable</h4><p>Executable in a park with minimal logistics; outdoor variants prioritised.</p></div>
        <div class="criteria-card"><h4>Youth-appropriate</h4><p>Ages 12–30, with explicit adaptations for younger and older groups.</p></div>
        <div class="criteria-card"><h4>Methodological variety</h4><p>Sensory, cooperative, simulation, debate, mapping, ideation.</p></div>
        <div class="criteria-card"><h4>Duration & difficulty mix</h4><p>From 10 min at level 1 to 150 min at level 4.</p></div>
      </div>
    </div>
    <div class="activities-section" id="activities-list">
      <h2>${t('the15Activities')}</h2>
      <p style="margin-top:1rem;color:var(--muted-green);font-size:14px">${t('activitiesListDesc') || 'Ordered from easier to more complex.'}</p>
      <div class="activities-filters">
        <div><label>${t('search')}</label><input type="text" id="actSearch" placeholder="e.g. water, climate, mapping" oninput="filterActivities()"></div>
        <div><label>${t('difficulty')}</label><select id="actDifficulty" onchange="filterActivities()"><option value="">${t('allLevels')}</option><option value="1">1 — Easy</option><option value="2">2 — Moderate</option><option value="3">3 — Moderate / Advanced</option><option value="4">4 — Advanced</option></select></div>
        <div><label>${t('duration')}</label><select id="actDuration" onchange="filterActivities()"><option value="">${t('anyLength')}</option><option value="short">Up to 30 min</option><option value="mid">30–90 min</option><option value="long">90 min+</option></select></div>
        <div><label>${t('setting')}</label><select id="actSetting" onchange="filterActivities()"><option value="">${t('anywhere')}</option><option value="outdoor">Outdoors</option><option value="indoor">Indoors</option></select></div>
      </div>
      <div class="activities-controls">
        <span id="actCount">${t('showingActivities').replace('{count}', ACTIVITIES.length)}</span>
        <div>
          <button onclick="toggleAllActivities(true)">${t('openAll')}</button> · <button onclick="toggleAllActivities(false)">${t('closeAll')}</button>
        </div>
      </div>
      <div id="activitiesList"></div>
    </div>
    <section style="background:hsl(150,35%,23%);color:white;text-align:center;padding:2.5rem 2rem">
      <h2 style="font-family:var(--font-heading);font-size:1.5rem;font-weight:600;margin-bottom:0.75rem">Run these activities in your park</h2>
      <p style="opacity:0.7;max-width:500px;margin:0 auto 1.5rem;font-size:14px">Use the treasure hunt builder to design complete outdoor learning experiences incorporating these activities.</p>
      <a href="#" class="btn btn-primary" onclick="navigate('home')" style="background:white;color:var(--text-color)">Start Building</a>
    </section>
  `;
}

function initActivities() { filterActivities(); }

function filterActivities() {
  const search = (document.getElementById('actSearch')?.value || '').toLowerCase();
  const difficulty = document.getElementById('actDifficulty')?.value || '';
  const duration = document.getElementById('actDuration')?.value || '';
  const setting = document.getElementById('actSetting')?.value || '';

  let filtered = ACTIVITIES.filter(a => {
    if (search && !(a.title.toLowerCase().includes(search) || a.titleEs.toLowerCase().includes(search) ||
        a.objectives.join(' ').toLowerCase().includes(search) || a.materials.toLowerCase().includes(search))) return false;
    if (difficulty && a.level !== parseInt(difficulty)) return false;
    if (duration) {
      const mins = parseDuration(a.duration);
      if (duration === 'short' && mins > 30) return false;
      if (duration === 'mid' && (mins < 30 || mins > 90)) return false;
      if (duration === 'long' && mins < 90) return false;
    }
    if (setting === 'outdoor' && !a.setting.toLowerCase().includes('outdoor')) return false;
    if (setting === 'indoor' && !a.setting.toLowerCase().includes('indoor')) return false;
    return true;
  });

  document.getElementById('actCount').textContent = `Showing ${filtered.length === ACTIVITIES.length ? 'all ' : ''}${filtered.length} activities`;
  document.getElementById('activitiesList').innerHTML = filtered.map(a => renderActivityAccordion(a)).join('');
}

function parseDuration(dur) {
  const match = dur.match(/(\d+)/g);
  if (!match) return 0;
  return match.length > 1 ? parseInt(match[1]) : parseInt(match[0]);
}

function renderActivityAccordion(activity) {
  const levelLabels = {1:'Easy',2:'Moderate',3:'Moderate / Advanced',4:'Advanced'};
  return `
    <div class="activity-accordion" data-id="${activity.id}">
      <div class="activity-header" onclick="this.parentElement.classList.toggle('open')">
        <span class="activity-number">${String(activity.id).padStart(2, '0')}</span>
        <div class="activity-title-block">
          <h3>${activity.title}</h3>
          <span class="subtitle">${activity.titleEs}</span>
        </div>
        <div class="activity-tags">
          <span class="activity-tag tag-duration">${activity.duration}</span>
          <span class="activity-tag tag-level">Level ${activity.level}</span>
          <span class="activity-tag tag-setting">${activity.setting}</span>
        </div>
        <div class="activity-expand">+</div>
      </div>
      <div class="activity-body">
        <div class="activity-meta">
          <div class="activity-meta-item"><div class="label">Duration</div><div class="value">${activity.duration}</div></div>
          <div class="activity-meta-item"><div class="label">Age</div><div class="value">${activity.ages}</div></div>
          <div class="activity-meta-item"><div class="label">Group</div><div class="value">${activity.group}</div></div>
          <div class="activity-meta-item"><div class="label">Difficulty</div><div class="value">${activity.level} / 4 — ${levelLabels[activity.level]}</div></div>
          <div class="activity-meta-item"><div class="label">Setting</div><div class="value">${activity.settingDetail}</div></div>
        </div>
        <h4>${t('learningObjectives')}</h4>
        <ul>${activity.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
        <h4>${t('materials')}</h4>
        <p>${activity.materials}</p>
        <h4>${t('stepByStep')}</h4>
        <ol>${activity.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <h4>${t('debriefQuestions')}</h4>
        <ul>${activity.debrief.map(d => `<li>${d}</li>`).join('')}</ul>
        <h4>${t('educatorTips')}</h4>
        <p>${activity.tips}</p>
        <h4>${t('adaptations')}</h4>
        <div class="adaptation-row"><span class="adaptation-label">${t('youngerGroups')}</span><span>${activity.adaptations.younger}</span></div>
        <div class="adaptation-row"><span class="adaptation-label">${t('olderAdvanced')}</span><span>${activity.adaptations.advanced}</span></div>
        <div class="adaptation-row"><span class="adaptation-label">${t('outdoorIndoor')}</span><span>${activity.adaptations.setting}</span></div>
        <div class="activity-source"><strong>${t('source')}:</strong> ${activity.source}</div>
      </div>
    </div>
  `;
}

function toggleAllActivities(open) {
  document.querySelectorAll('.activity-accordion').forEach(el => {
    if (open) el.classList.add('open');
    else el.classList.remove('open');
  });
}

// ===== Contact =====
function renderContact() {
  return `
    <div class="page-header">
      <h1>${t('contactTitle')}</h1>
      <p>${t('contactDesc') || 'Have questions about ParkConnect? Get in touch with our team.'}</p>
    </div>
    <div class="contact-form">
      <div class="form-group"><label>${t('yourName') || 'Your Name'}</label><input type="text" placeholder="Enter your name"></div>
      <div class="form-group"><label>${t('yourEmail') || 'Your Email'}</label><input type="email" placeholder="Enter your email"></div>
      <div class="form-group"><label>${t('subject') || 'Subject'}</label><input type="text" placeholder="What is this about?"></div>
      <div class="form-group"><label>${t('message') || 'Message'}</label><textarea placeholder="Write your message..."></textarea></div>
      <button class="btn btn-primary" onclick="alert('Thank you! Your message has been sent.')">${t('send') || 'Send Message'}</button>
    </div>
  `;
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderPage();
});

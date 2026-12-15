/* ===== ParkConnect Hunt Builder v3 — App Core ===== */

let currentPage = 'home';
let currentLang = 'en';
let builderState = { step: 0, data: {} };
let generatedHunt = null;
let leafletMap = null;

// ===== Navigation =====
function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  const app = document.getElementById('app');
  window.scrollTo(0, 0);

  const renderers = {
    home: renderHome,
    parks: renderParks,
    builder: renderBuilder,
    activities: renderActivities,
    map: renderMap,
    about: renderAbout,
    suggest: renderSuggestPark
  };

  if (renderers[page]) {
    renderers[page](app);
  }

  document.getElementById('nav').classList.remove('open');
}

function toggleMobileMenu() {
  document.getElementById('nav').classList.toggle('open');
}

function changeLanguage(lang) {
  currentLang = lang;
  navigate(currentPage);
}

function t(key) {
  if (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) {
    return TRANSLATIONS[currentLang][key];
  }
  return key;
}

// ===== HOME PAGE — Animated Hero =====
function renderHome(app) {
  const featuredParks = PARKS.filter(p => p.images && p.images.length > 0).slice(0, 3);
  const partners = [
    { name: 'Fondazione Ecosistemi', icon: '🌿' },
    { name: 'Iroko', icon: '🌳' },
    { name: 'Arteteka', icon: '🎨' },
    { name: 'Together for Success', icon: '🤝' },
    { name: 'A|W', icon: '📐' },
    { name: 'ParkConnect', icon: '🗺️' }
  ];

  app.innerHTML = `
    <section class="hero">
      <div class="hero-floating">
        <span class="hero-float-item">🌳</span>
        <span class="hero-float-item">🗺️</span>
        <span class="hero-float-item">🦋</span>
        <span class="hero-float-item">🌍</span>
        <span class="hero-float-item">🏞️</span>
        <span class="hero-float-item">🧭</span>
        <span class="hero-float-item">🌿</span>
        <span class="hero-float-item">🔍</span>
      </div>
      <div class="hero-content">
        <div class="hero-badge">🌍 European Environmental Education</div>
        <h1>Create <em>Treasure Hunts</em> that Inspire Learning in Nature</h1>
        <p>Design engaging outdoor learning experiences in parks across Europe. Pick a park, choose your themes, and generate a complete treasure hunt ready to download.</p>
        <div class="hero-buttons">
          <button class="btn btn-generate" onclick="navigate('builder')">✨ Start Building</button>
          <button class="btn btn-outline-white" onclick="navigate('parks')">Explore Parks</button>
        </div>
      </div>
    </section>

    <div class="stats-strip">
      <div class="stat-item"><div class="stat-num">${PARKS.length}</div><div class="stat-label">Partner Parks</div></div>
      <div class="stat-item"><div class="stat-num">${new Set(PARKS.map(p => p.country)).size}</div><div class="stat-label">Countries</div></div>
      <div class="stat-item"><div class="stat-num">${ACTIVITIES.length}</div><div class="stat-label">Activities</div></div>
      <div class="stat-item"><div class="stat-num">7</div><div class="stat-label">Languages</div></div>
    </div>

    <section class="features-section">
      <div class="section-header">
        <div class="section-label">✨ Features</div>
        <h2>Everything You Need for Outdoor Learning</h2>
        <p>Build treasure hunts that combine environmental education, teamwork, and adventure.</p>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🗺️</div>
          <h3>Choose Your Park</h3>
          <p>Select from our database of ${PARKS.length} partner parks across Europe, each mapped with amenities and educational resources.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>Set Your Goals</h3>
          <p>Define learning outcomes, age groups, duration and themes. The 17-step builder adapts activities to your group's needs.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>Generate Instantly</h3>
          <p>Get a complete treasure hunt with named stations, activities, timing, and facilitator tips — ready in seconds.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📥</div>
          <h3>Download & Print</h3>
          <p>Export your hunt as PDF or Word document. Print station cards, share with colleagues, or adapt as needed.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🌱</div>
          <h3>Environmental Themes</h3>
          <p>Cover biodiversity, climate, water, wildlife and more. Each station connects students to real environmental issues.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🌐</div>
          <h3>Multilingual</h3>
          <p>Interface available in 7 European languages. Create hunts in the language your group works in.</p>
        </div>
      </div>
    </section>

    <section class="how-section">
      <div class="section-header">
        <div class="section-label">📋 Process</div>
        <h2>How It Works</h2>
        <p>Four simple steps to create your outdoor learning adventure</p>
      </div>
      <div class="how-steps">
        <div class="how-step">
          <div class="how-step-num">1</div>
          <h4>Select a Park</h4>
          <p>Browse or search our partner parks and pick where your treasure hunt will take place.</p>
        </div>
        <div class="how-step">
          <div class="how-step-num">2</div>
          <h4>Configure Your Hunt</h4>
          <p>Set themes, group size, age range, duration and difficulty level across 17 detailed steps.</p>
        </div>
        <div class="how-step">
          <div class="how-step-num">3</div>
          <h4>Generate</h4>
          <p>Our engine creates stations with activities, tasks, and tips tailored to your settings.</p>
        </div>
        <div class="how-step">
          <div class="how-step-num">4</div>
          <h4>Download & Go</h4>
          <p>Preview your hunt, then download as PDF or Word. Head to the park and start exploring!</p>
        </div>
      </div>
    </section>

    <section class="parks-showcase">
      <div class="section-header">
        <div class="section-label">🏞️ Parks</div>
        <h2>Featured Parks</h2>
        <p>Some of the parks in our growing European network</p>
      </div>
      <div class="parks-row">
        ${featuredParks.map(p => `
          <div class="showcase-card" onclick="navigate('parks')">
            <div class="showcase-card-img-wrap">
              <img class="showcase-card-img" src="${p.images[0]}" alt="${p.name}" onerror="this.parentElement.innerHTML='<div class=\\'showcase-card-img-placeholder\\'>🌳</div>'">
            </div>
            <div class="showcase-card-body">
              <h3>${p.name}</h3>
              <div class="showcase-card-loc"><svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>${p.city}, ${p.country}</div>
              <div class="showcase-card-tags">
                ${p.amenities.slice(0, 3).map(a => `<span class="tag">${a}</span>`).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="partners-marquee">
      <div class="partners-marquee-label">Our European Partners</div>
      <div class="marquee-track">
        ${[...partners, ...partners, ...partners].map(p => `
          <div class="marquee-item"><span class="m-icon">${p.icon}</span>${p.name}</div>
        `).join('')}
      </div>
    </section>

    <section class="cta-section">
      <h2>Ready to Build Your First Hunt?</h2>
      <p>It takes just a few minutes to create a complete outdoor learning experience.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:24px">
        <button class="btn btn-generate" onclick="navigate('builder')">✨ Start Building Now</button>
        <button class="btn btn-outline-white" onclick="navigate('suggest')">📍 Suggest a Park</button>
      </div>
    </section>
  `;
}

// ===== PARKS PAGE =====
function renderParks(app) {
  const countries = [...new Set(PARKS.map(p => p.country))].sort();

  app.innerHTML = `
    <div class="page-container">
      <div class="page-header">
        <h1>🏞️ Explore Parks</h1>
        <p>Discover partner parks across Europe for your treasure hunt adventures</p>
      </div>
      <div class="search-bar">
        <div class="field-group">
          <label>Country</label>
          <select id="filterCountry" onchange="filterParks()">
            <option value="">All Countries</option>
            ${countries.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
        <div class="field-group">
          <label>Amenities</label>
          <select id="filterAmenity" onchange="filterParks()">
            <option value="">All Amenities</option>
            <option value="Playground">Playground</option>
            <option value="Sport Facilities">Sport Facilities</option>
            <option value="Accessible Pathways">Accessible</option>
            <option value="Natural Elements">Nature</option>
            <option value="Educational/Community Activities">Educational</option>
          </select>
        </div>
        <div class="field-group">
          <label>Search</label>
          <input type="text" id="filterSearch" placeholder="Search parks..." oninput="filterParks()">
        </div>
        <button class="btn btn-primary" onclick="filterParks()">Search</button>
      </div>
      <p class="parks-count" id="parksCount">${PARKS.length} parks found</p>
      <div class="parks-grid" id="parksGrid"></div>
    </div>
  `;
  renderParkCards(PARKS);
}

function filterParks() {
  const country = document.getElementById('filterCountry').value;
  const amenity = document.getElementById('filterAmenity').value;
  const search = document.getElementById('filterSearch').value.toLowerCase();
  let filtered = PARKS;
  if (country) filtered = filtered.filter(p => p.country === country);
  if (amenity) filtered = filtered.filter(p => p.amenities.includes(amenity));
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search) || p.city.toLowerCase().includes(search));
  document.getElementById('parksCount').textContent = `${filtered.length} park${filtered.length !== 1 ? 's' : ''} found`;
  renderParkCards(filtered);
}

function renderParkCards(parks) {
  const grid = document.getElementById('parksGrid');
  grid.innerHTML = parks.map(p => `
    <div class="park-card" onclick="showParkModal('${p.id}')">
      ${p.images && p.images.length ? `<div class="park-card-img-wrap"><img class="park-card-img" src="${p.images[0]}" alt="${p.name}" onerror="this.parentElement.innerHTML='<div class=\\'park-card-img-placeholder\\'>🌳</div>'"></div>` : '<div class="park-card-img-placeholder">🌳</div>'}
      <div class="park-card-body">
        <h3>${p.name}</h3>
        <div class="park-card-loc"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>${p.city}, ${p.country}</div>
        <div class="park-tags">${p.amenities.slice(0, 4).map(a => `<span class="tag">${a}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

function showParkModal(id) {
  const p = PARKS.find(pk => pk.id === id);
  if (!p) return;
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
  const hasImages = p.images && p.images.length > 0;
  overlay.innerHTML = `
    <div class="modal-content" style="max-width:700px">
      ${hasImages ? `
        <div class="park-modal-gallery">
          <img src="${p.images[0]}" alt="${p.name}" id="parkModalImg" onerror="this.parentElement.innerHTML='<div class=\\'showcase-card-img-placeholder\\' style=\\'height:300px\\'>🌳</div>'">
          ${p.images.length > 1 ? `
            <div class="gallery-nav prev" onclick="cycleParkImg(-1, ${JSON.stringify(p.images).replace(/"/g, '&quot;')})">‹</div>
            <div class="gallery-nav next" onclick="cycleParkImg(1, ${JSON.stringify(p.images).replace(/"/g, '&quot;')})">›</div>
          ` : ''}
        </div>
      ` : '<div class="showcase-card-img-placeholder" style="height:200px;border-radius:16px 16px 0 0">🌳</div>'}
      <div class="modal-body">
        <h2 style="font-family:var(--font-heading);font-size:1.4rem;margin-bottom:4px">${p.name}</h2>
        <p style="color:var(--text-muted);font-size:14px;margin-bottom:16px">📍 ${p.city}, ${p.country}${p.address ? ' · ' + p.address : ''}</p>
        <p style="margin-bottom:20px;line-height:1.65">${p.description}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
          <div><strong style="font-size:13px;color:var(--text-muted)">Size</strong><br>${p.size}</div>
          <div><strong style="font-size:13px;color:var(--text-muted)">Hours</strong><br>${p.hours}</div>
          <div><strong style="font-size:13px;color:var(--text-muted)">Managed By</strong><br>${p.managedBy}</div>
          ${p.website ? `<div><strong style="font-size:13px;color:var(--text-muted)">Website</strong><br><a href="${p.website}" target="_blank" style="color:var(--green-700)">${p.website}</a></div>` : ''}
        </div>
        <div style="margin-bottom:16px">
          <strong style="font-size:13px;color:var(--text-muted);display:block;margin-bottom:8px">Amenities</strong>
          <div class="park-tags">${p.amenities.map(a => `<span class="tag">${a}</span>`).join('')}</div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-primary" onclick="builderState.data.park='${p.id}';this.closest('.modal-overlay').remove();navigate('builder')">🎯 Build a Hunt Here</button>
        <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

let parkImgIdx = 0;
function cycleParkImg(dir, images) {
  parkImgIdx = (parkImgIdx + dir + images.length) % images.length;
  const img = document.getElementById('parkModalImg');
  if (img) img.src = images[parkImgIdx];
}

// ===== BUILDER PAGE — Full 17 Steps =====
function renderBuilder(app) {
  const steps = HUNT_STEPS; // from data.js — all 17 steps
  const step = builderState.step;
  const progress = Math.round(((step + 1) / steps.length) * 100);

  app.innerHTML = `
    <div class="builder-layout">
      <aside class="builder-sidebar">
        <div class="builder-sidebar-title">Hunt Builder</div>
        <div class="builder-progress"><div class="builder-progress-bar" style="width:${progress}%"></div></div>
        ${steps.map((s, i) => `
          <div class="sidebar-step ${i === step ? 'active' : ''} ${i < step ? 'completed' : ''}" onclick="goToBuilderStep(${i})">
            <div class="step-icon">${i < step ? '✓' : s.icon}</div>
            <div class="step-info">
              <div class="step-num">Step ${i + 1}</div>
              <div class="step-title">${s.title}</div>
            </div>
          </div>
        `).join('')}
      </aside>
      <div class="builder-content" id="builderContent"></div>
    </div>
  `;
  renderBuilderStep();
}

function goToBuilderStep(idx) {
  builderState.step = idx;
  renderBuilder(document.getElementById('app'));
}

function renderBuilderStep() {
  const content = document.getElementById('builderContent');
  const steps = HUNT_STEPS;
  const step = steps[builderState.step];
  const d = builderState.data;
  let body = '';

  switch (step.key) {
    case 'details':
      body = `
        <div class="field-group">
          <label>Treasure Hunt Name</label>
          <input type="text" id="huntName" value="${d.name || ''}" placeholder="e.g. Spring Biodiversity Hunt" oninput="builderState.data.name=this.value">
        </div>
        <div class="field-group">
          <label>Select Park</label>
          <select id="huntPark" onchange="builderState.data.park=this.value">
            <option value="">— Choose a park —</option>
            ${PARKS.map(p => `<option value="${p.id}" ${d.park === p.id ? 'selected' : ''}>${p.name} (${p.city}, ${p.country})</option>`).join('')}
          </select>
          <p class="helper-text">Select the park where your treasure hunt will take place</p>
        </div>
      `;
      break;

    case 'envFocus':
      const themeKeys = Object.keys(HuntGenerator.themes);
      if (!d.themes) d.themes = [];
      body = `
        <p style="margin-bottom:16px;color:var(--text-secondary)">Select one or more environmental themes for your treasure hunt stations.</p>
        <div class="checkbox-grid">
          ${themeKeys.map(key => {
            const th = HuntGenerator.themes[key];
            return `<div class="checkbox-pill ${d.themes.includes(key) ? 'selected' : ''}" onclick="toggleTheme('${key}')">
              ${th.icon} ${th.label}
            </div>`;
          }).join('')}
        </div>
        ${d.themes.length > 0 ? `<p class="helper-text" style="margin-top:12px">${d.themes.length} theme${d.themes.length > 1 ? 's' : ''} selected</p>` : ''}
      `;
      break;

    case 'learningOutcomes':
      body = `
        <div class="field-group">
          <span class="field-label">Primary Learning Outcomes</span>
          <textarea id="learningOutcomesField" rows="5" oninput="builderState.data.learningOutcomes=this.value" onchange="builderState.data.learningOutcomes=this.value" placeholder="What should participants learn or achieve? e.g. Identify 5 native tree species, understand local water cycles...">${d.learningOutcomes || ''}</textarea>
          <p class="helper-text">Describe what participants should learn, feel, or be able to do after the hunt</p>
        </div>
        <div class="field-group">
          <span class="field-label">Curriculum Links (optional)</span>
          <input type="text" value="${d.curriculumLinks || ''}" oninput="builderState.data.curriculumLinks=this.value" onchange="builderState.data.curriculumLinks=this.value" placeholder="e.g. Science KS2 — Living Things & Habitats">
          <p class="helper-text">Link to national or school curriculum if applicable</p>
        </div>
      `;
      break;

    case 'linkedProgrammes':
      const programmes = [
        { value: 'ecoschools', title: 'Eco-Schools', desc: 'FEE Eco-Schools programme activities' },
        { value: 'erasmus', title: 'Erasmus+', desc: 'European mobility and cooperation projects' },
        { value: 'duc', title: 'Duke of Edinburgh', desc: 'DofE Award expeditions and volunteering' },
        { value: 'scouts', title: 'Scouts / Guides', desc: 'Scout & Guide badge activities' },
        { value: 'none', title: 'None / Independent', desc: 'Not linked to a specific programme' }
      ];
      body = `
        <div class="form-section">
          <label class="toggle-label">
            <span>Is this activity linked to another programme or curriculum?</span>
            <label class="switch">
              <input type="checkbox" ${d.linkedProgrammeEnabled ? 'checked' : ''} onchange="builderState.data.linkedProgrammeEnabled=this.checked;renderBuilderStep()">
              <span class="slider round"></span>
            </label>
          </label>
        </div>
        ${d.linkedProgrammeEnabled ? `
        <div class="radio-cards" style="margin-top:1rem;">
          ${programmes.map(u => `
            <div class="radio-card ${d.linkedProgramme === u.value ? 'selected' : ''}" onclick="builderState.data.linkedProgramme='${u.value}';renderBuilderStep()">
              <div class="radio-dot"></div>
              <div class="radio-card-content">
                <h4>${u.title}</h4>
                <p>${u.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
        ` : ''}
        <div class="field-group" style="margin-top:1.5rem;">
          <label>Curriculum / classroom context</label>
          <textarea rows="4" placeholder="Describe the curriculum link, classroom context, or how this hunt connects to your programme..." onchange="builderState.data.curriculumContext=this.value">${d.curriculumContext || ''}</textarea>
        </div>
      `;
      break;

    case 'ageReading':
      body = `
        <div class="field-row">
          <div class="field-group">
            <label>Age Group</label>
            <select onchange="builderState.data.ageGroup=this.value">
              <option value="6-8" ${d.ageGroup === '6-8' ? 'selected' : ''}>6–8 years</option>
              <option value="8-12" ${d.ageGroup === '8-12' || !d.ageGroup ? 'selected' : ''}>8–12 years</option>
              <option value="12-16" ${d.ageGroup === '12-16' ? 'selected' : ''}>12–16 years</option>
              <option value="16-18" ${d.ageGroup === '16-18' ? 'selected' : ''}>16–18 years</option>
              <option value="18+" ${d.ageGroup === '18+' ? 'selected' : ''}>18+ (Adults)</option>
            </select>
          </div>
          <div class="field-group">
            <label>Reading Level</label>
            <select onchange="builderState.data.readingLevel=this.value">
              <option value="basic" ${d.readingLevel === 'basic' ? 'selected' : ''}>Basic — simple words, short sentences</option>
              <option value="intermediate" ${!d.readingLevel || d.readingLevel === 'intermediate' ? 'selected' : ''}>Intermediate — age-appropriate vocabulary</option>
              <option value="advanced" ${d.readingLevel === 'advanced' ? 'selected' : ''}>Advanced — technical/scientific terms</option>
            </select>
          </div>
        </div>
      `;
      break;

    case 'priorKnowledge':
      body = `
        <div class="field-group">
          <label>What do participants already know?</label>
          <textarea oninput="builderState.data.priorKnowledge=this.value" placeholder="e.g. Basic plant identification, understanding of food chains, familiarity with the park...">${d.priorKnowledge || ''}</textarea>
          <p class="helper-text">Helps tailor difficulty and avoid repeating what they already know</p>
        </div>
        <div class="field-group">
          <label>Previous outdoor education experience</label>
          <select onchange="builderState.data.outdoorExperience=this.value">
            <option value="none" ${d.outdoorExperience === 'none' ? 'selected' : ''}>None — first outdoor activity</option>
            <option value="some" ${!d.outdoorExperience || d.outdoorExperience === 'some' ? 'selected' : ''}>Some — a few previous sessions</option>
            <option value="experienced" ${d.outdoorExperience === 'experienced' ? 'selected' : ''}>Experienced — regular outdoor learners</option>
          </select>
        </div>
      `;
      break;

    case 'groupStructure':
      body = `
        <div class="field-row">
          <div class="field-group">
            <label>Group Size</label>
            <select onchange="builderState.data.groupSize=this.value">
              <option value="5-10" ${d.groupSize === '5-10' ? 'selected' : ''}>5–10 participants</option>
              <option value="10-20" ${d.groupSize === '10-20' ? 'selected' : ''}>10–20 participants</option>
              <option value="15-25" ${!d.groupSize || d.groupSize === '15-25' ? 'selected' : ''}>15–25 participants</option>
              <option value="25-40" ${d.groupSize === '25-40' ? 'selected' : ''}>25–40 participants</option>
              <option value="40+" ${d.groupSize === '40+' ? 'selected' : ''}>40+ participants</option>
            </select>
          </div>
          <div class="field-group">
            <label>Team Structure</label>
            <select onchange="builderState.data.teamStructure=this.value">
              <option value="pairs" ${d.teamStructure === 'pairs' ? 'selected' : ''}>Pairs</option>
              <option value="small-teams" ${!d.teamStructure || d.teamStructure === 'small-teams' ? 'selected' : ''}>Small teams (3–5)</option>
              <option value="large-teams" ${d.teamStructure === 'large-teams' ? 'selected' : ''}>Large teams (6–8)</option>
              <option value="whole-group" ${d.teamStructure === 'whole-group' ? 'selected' : ''}>Whole group together</option>
            </select>
          </div>
        </div>
        <div class="field-group">
          <label>Number of Facilitators</label>
          <select onchange="builderState.data.facilitators=this.value">
            <option value="1" ${d.facilitators === '1' ? 'selected' : ''}>1 facilitator</option>
            <option value="2" ${!d.facilitators || d.facilitators === '2' ? 'selected' : ''}>2 facilitators</option>
            <option value="3+" ${d.facilitators === '3+' ? 'selected' : ''}>3+ facilitators</option>
          </select>
        </div>
      `;
      break;

    case 'inclusionNeeds':
      if (!d.inclusionNeeds) d.inclusionNeeds = [];
      const needs = ['Sensory-friendly activities', 'Wheelchair-accessible routes', 'Visual impairment adaptations', 'Hearing impairment adaptations', 'Neurodivergent-friendly tasks', 'Language support needed', 'Low-literacy alternatives'];
      body = `
        <p style="margin-bottom:16px;color:var(--text-secondary)">Select any inclusion needs to consider when generating activities.</p>
        <div class="checkbox-grid">
          ${needs.map(n => `
            <label class="checkbox-pill ${d.inclusionNeeds.includes(n) ? 'selected' : ''}" onclick="toggleInclusion('${n}')">
              <input type="checkbox" ${d.inclusionNeeds.includes(n) ? 'checked' : ''}> ${n}
            </label>
          `).join('')}
        </div>
        <div class="field-group" style="margin-top:20px">
          <label>Additional Inclusion Notes</label>
          <textarea oninput="builderState.data.inclusionNotes=this.value" placeholder="Any specific needs not covered above...">${d.inclusionNotes || ''}</textarea>
        </div>
      `;
      break;

    case 'accessibility':
      body = `
        <div class="field-group">
          <label>Path Surface Requirements</label>
          <select onchange="builderState.data.pathSurface=this.value">
            <option value="any" ${!d.pathSurface || d.pathSurface === 'any' ? 'selected' : ''}>Any surface is fine</option>
            <option value="paved" ${d.pathSurface === 'paved' ? 'selected' : ''}>Paved/hard surfaces only</option>
            <option value="flat" ${d.pathSurface === 'flat' ? 'selected' : ''}>Flat terrain preferred</option>
          </select>
        </div>
        <div class="field-group">
          <label>Maximum Walking Distance Between Stations</label>
          <select onchange="builderState.data.maxDistance=this.value">
            <option value="50" ${d.maxDistance === '50' ? 'selected' : ''}>50 metres or less</option>
            <option value="100" ${!d.maxDistance || d.maxDistance === '100' ? 'selected' : ''}>Up to 100 metres</option>
            <option value="200" ${d.maxDistance === '200' ? 'selected' : ''}>Up to 200 metres</option>
            <option value="any" ${d.maxDistance === 'any' ? 'selected' : ''}>No limit</option>
          </select>
        </div>
        <div class="field-group">
          <label>Rest Areas Needed?</label>
          <select onchange="builderState.data.restAreas=this.value">
            <option value="no" ${!d.restAreas || d.restAreas === 'no' ? 'selected' : ''}>Not needed</option>
            <option value="occasional" ${d.restAreas === 'occasional' ? 'selected' : ''}>Occasional rest stops</option>
            <option value="frequent" ${d.restAreas === 'frequent' ? 'selected' : ''}>Frequent rest stops required</option>
          </select>
        </div>
      `;
      break;

    case 'timeLayout':
      body = `
        <div class="field-row">
          <div class="field-group">
            <label>Total Duration (minutes)</label>
            <select onchange="builderState.data.duration=parseInt(this.value)">
              <option value="30" ${d.duration === 30 ? 'selected' : ''}>30 min</option>
              <option value="45" ${d.duration === 45 ? 'selected' : ''}>45 min</option>
              <option value="60" ${d.duration === 60 || !d.duration ? 'selected' : ''}>60 min</option>
              <option value="90" ${d.duration === 90 ? 'selected' : ''}>90 min</option>
              <option value="120" ${d.duration === 120 ? 'selected' : ''}>120 min</option>
            </select>
          </div>
          <div class="field-group">
            <label>Number of Stations</label>
            <select onchange="builderState.data.numStations=parseInt(this.value)">
              ${[4, 5, 6, 7, 8, 10].map(n => `<option value="${n}" ${(d.numStations || 6) === n ? 'selected' : ''}>${n} stations</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field-group">
          <label>Route Layout</label>
          <select onchange="builderState.data.routeLayout=this.value">
            <option value="loop" ${!d.routeLayout || d.routeLayout === 'loop' ? 'selected' : ''}>Loop — returns to starting point</option>
            <option value="linear" ${d.routeLayout === 'linear' ? 'selected' : ''}>Linear — point A to point B</option>
            <option value="flexible" ${d.routeLayout === 'flexible' ? 'selected' : ''}>Flexible — stations in any order</option>
          </select>
        </div>
      `;
      break;

    case 'toneDifficulty':
      body = `
        <div class="field-group">
          <label>Difficulty Level</label>
          <div class="radio-cards">
            ${['easy', 'medium', 'hard'].map(diff => `
              <div class="radio-card ${(d.difficulty || 'medium') === diff ? 'selected' : ''}" onclick="builderState.data.difficulty='${diff}';renderBuilderStep()">
                <div class="radio-dot"></div>
                <div class="radio-card-content">
                  <h4>${diff === 'easy' ? '🟢 Easy' : diff === 'medium' ? '🟡 Medium' : '🔴 Hard'}</h4>
                  <p>${diff === 'easy' ? 'Simple observations and counting. Best for younger groups.' : diff === 'medium' ? 'Balanced mix of observation, comparison, and writing.' : 'Complex tasks with measurement, analysis, and discussion.'}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="field-group" style="margin-top:20px">
          <label>Tone & Style</label>
          <select onchange="builderState.data.tone=this.value">
            <option value="playful" ${d.tone === 'playful' ? 'selected' : ''}>🎮 Playful — gamified, fun language</option>
            <option value="educational" ${!d.tone || d.tone === 'educational' ? 'selected' : ''}>📚 Educational — clear, instructive</option>
            <option value="scientific" ${d.tone === 'scientific' ? 'selected' : ''}>🔬 Scientific — formal, research-oriented</option>
            <option value="storytelling" ${d.tone === 'storytelling' ? 'selected' : ''}>📖 Storytelling — narrative-driven adventure</option>
          </select>
        </div>
      `;
      break;

    case 'techMaterials':
      if (!d.materials) d.materials = [];
      const materials = ['Clipboards & pencils', 'Magnifying glasses', 'Measuring tape', 'Thermometer', 'pH strips', 'Smartphones/tablets', 'Binoculars', 'Collection bags', 'Field guides', 'None — minimal materials'];
      body = `
        <p style="margin-bottom:16px;color:var(--text-secondary)">Select available equipment and materials.</p>
        <div class="checkbox-grid">
          ${materials.map(m => `
            <label class="checkbox-pill ${d.materials.includes(m) ? 'selected' : ''}" onclick="toggleMaterial('${m}')">
              <input type="checkbox" ${d.materials.includes(m) ? 'checked' : ''}> ${m}
            </label>
          `).join('')}
        </div>
        <div class="field-group" style="margin-top:20px">
          <label>Digital Tools Available?</label>
          <select onchange="builderState.data.digitalTools=this.value">
            <option value="none" ${!d.digitalTools || d.digitalTools === 'none' ? 'selected' : ''}>No devices available</option>
            <option value="phones" ${d.digitalTools === 'phones' ? 'selected' : ''}>Smartphones available</option>
            <option value="tablets" ${d.digitalTools === 'tablets' ? 'selected' : ''}>Tablets provided</option>
            <option value="both" ${d.digitalTools === 'both' ? 'selected' : ''}>Both phones & tablets</option>
          </select>
        </div>
      `;
      break;

    case 'language':
      body = `
        <div class="field-group">
          <label>Hunt Language</label>
          <select onchange="builderState.data.huntLanguage=this.value">
            <option value="en" ${!d.huntLanguage || d.huntLanguage === 'en' ? 'selected' : ''}>English</option>
            <option value="bg" ${d.huntLanguage === 'bg' ? 'selected' : ''}>Български</option>
            <option value="es" ${d.huntLanguage === 'es' ? 'selected' : ''}>Español</option>
            <option value="fr" ${d.huntLanguage === 'fr' ? 'selected' : ''}>Français</option>
            <option value="de" ${d.huntLanguage === 'de' ? 'selected' : ''}>Deutsch</option>
            <option value="it" ${d.huntLanguage === 'it' ? 'selected' : ''}>Italiano</option>
            <option value="mk" ${d.huntLanguage === 'mk' ? 'selected' : ''}>Македонски</option>
          </select>
          <p class="helper-text">The language used in the generated treasure hunt materials</p>
        </div>
        <div class="field-group">
          <label>Include bilingual elements?</label>
          <select onchange="builderState.data.bilingual=this.value">
            <option value="no" ${!d.bilingual || d.bilingual === 'no' ? 'selected' : ''}>No — single language only</option>
            <option value="yes" ${d.bilingual === 'yes' ? 'selected' : ''}>Yes — include English alongside chosen language</option>
          </select>
        </div>
      `;
      break;

    case 'safetyConstraints':
      body = `
        <div class="field-group">
          <label>Safety Notes</label>
          <textarea oninput="builderState.data.safetyNotes=this.value" placeholder="e.g. Water features nearby, busy road crossing, allergies to consider...">${d.safetyNotes || ''}</textarea>
          <p class="helper-text">Any safety considerations for the park or group</p>
        </div>
        <div class="field-group">
          <label>Weather Restrictions</label>
          <select onchange="builderState.data.weatherRestrictions=this.value">
            <option value="none" ${!d.weatherRestrictions || d.weatherRestrictions === 'none' ? 'selected' : ''}>No specific restrictions</option>
            <option value="dry" ${d.weatherRestrictions === 'dry' ? 'selected' : ''}>Dry weather only</option>
            <option value="sheltered" ${d.weatherRestrictions === 'sheltered' ? 'selected' : ''}>Need sheltered stations</option>
          </select>
        </div>
        <div class="field-group">
          <label>Areas to Avoid</label>
          <input type="text" value="${d.avoidAreas || ''}" oninput="builderState.data.avoidAreas=this.value" placeholder="e.g. Construction zone near entrance, pond area">
        </div>
      `;
      break;

    case 'parkFeatures':
      if (!d.parkFeatures) d.parkFeatures = [];
      const features = ['Pond or lake', 'Stream or river', 'Woodland area', 'Open meadow', 'Garden beds', 'Playground', 'Historic building', 'Wildlife area', 'Wetland', 'Hilltop/viewpoint', 'Botanical garden', 'Orchard'];
      body = `
        <p style="margin-bottom:16px;color:var(--text-secondary)">Select features present in your chosen park to help generate relevant stations.</p>
        <div class="checkbox-grid">
          ${features.map(f => `
            <label class="checkbox-pill ${d.parkFeatures.includes(f) ? 'selected' : ''}" onclick="toggleParkFeature('${f}')">
              <input type="checkbox" ${d.parkFeatures.includes(f) ? 'checked' : ''}> ${f}
            </label>
          `).join('')}
        </div>
        <div class="field-group" style="margin-top:20px">
          <label>Other notable features</label>
          <input type="text" value="${d.otherFeatures || ''}" oninput="builderState.data.otherFeatures=this.value" placeholder="e.g. Ancient oak tree, bird hide, sundial">
        </div>
      `;
      break;

    case 'outputsEvidence':
      if (!d.outputs) d.outputs = [];
      const outputs = ['Photo evidence', 'Written field notes', 'Sketches/drawings', 'Data collection sheets', 'Audio recordings', 'Video clips', 'Physical samples', 'Group presentations'];
      body = `
        <p style="margin-bottom:16px;color:var(--text-secondary)">What evidence or outputs should participants produce?</p>
        <div class="checkbox-grid">
          ${outputs.map(o => `
            <label class="checkbox-pill ${d.outputs.includes(o) ? 'selected' : ''}" onclick="toggleOutput('${o}')">
              <input type="checkbox" ${d.outputs.includes(o) ? 'checked' : ''}> ${o}
            </label>
          `).join('')}
        </div>
        <div class="field-group" style="margin-top:20px">
          <label>Assessment Method</label>
          <select onchange="builderState.data.assessment=this.value">
            <option value="none" ${!d.assessment || d.assessment === 'none' ? 'selected' : ''}>No formal assessment</option>
            <option value="self" ${d.assessment === 'self' ? 'selected' : ''}>Self-assessment by participants</option>
            <option value="peer" ${d.assessment === 'peer' ? 'selected' : ''}>Peer review</option>
            <option value="facilitator" ${d.assessment === 'facilitator' ? 'selected' : ''}>Facilitator observation</option>
          </select>
        </div>
      `;
      break;

    case 'review':
      const park = d.park ? PARKS.find(p => p.id === d.park) : null;
      body = `
        <div style="background:var(--green-50);border:1.5px solid var(--green-200);border-radius:var(--radius-sm);padding:16px;margin-bottom:24px;display:flex;align-items:center;gap:10px">
          <span style="font-size:20px">📊</span>
          <span style="font-size:14px;color:var(--green-700);font-weight:500">Step ${builderState.step + 1} of ${HUNT_STEPS.length} — Review all settings before generating</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px">
          <div style="padding:14px;background:white;border:1px solid var(--border);border-radius:var(--radius-sm)">
            <div style="font-size:12px;color:var(--text-muted)">Hunt Name</div>
            <div style="font-weight:600">${d.name || 'Not set'}</div>
          </div>
          <div style="padding:14px;background:white;border:1px solid var(--border);border-radius:var(--radius-sm)">
            <div style="font-size:12px;color:var(--text-muted)">Park</div>
            <div style="font-weight:600">${park ? park.name : 'Not selected'}</div>
          </div>
          <div style="padding:14px;background:white;border:1px solid var(--border);border-radius:var(--radius-sm)">
            <div style="font-size:12px;color:var(--text-muted)">Themes</div>
            <div style="font-weight:600">${d.themes && d.themes.length ? d.themes.map(t => HuntGenerator.themes[t] ? HuntGenerator.themes[t].icon : '').join(' ') : 'None selected'}</div>
          </div>
          <div style="padding:14px;background:white;border:1px solid var(--border);border-radius:var(--radius-sm)">
            <div style="font-size:12px;color:var(--text-muted)">Age / Group</div>
            <div style="font-weight:600">${d.ageGroup || '8-12'} · ${d.groupSize || '15-25'}</div>
          </div>
          <div style="padding:14px;background:white;border:1px solid var(--border);border-radius:var(--radius-sm)">
            <div style="font-size:12px;color:var(--text-muted)">Duration / Stations</div>
            <div style="font-weight:600">${d.duration || 60} min · ${d.numStations || 6} stations</div>
          </div>
          <div style="padding:14px;background:white;border:1px solid var(--border);border-radius:var(--radius-sm)">
            <div style="font-size:12px;color:var(--text-muted)">Difficulty</div>
            <div style="font-weight:600">${d.difficulty ? d.difficulty.charAt(0).toUpperCase() + d.difficulty.slice(1) : 'Medium'}</div>
          </div>
        </div>
        <div class="field-row">
          <div class="field-group">
            <label>Organisation Name <span style="color:var(--text-muted);font-weight:400">(optional)</span></label>
            <input type="text" value="${d.organisation || ''}" oninput="builderState.data.organisation=this.value" placeholder="Your organisation">
          </div>
          <div class="field-group">
            <label>Contact Email <span style="color:var(--text-muted);font-weight:400">(optional)</span></label>
            <input type="email" value="${d.contactEmail || ''}" oninput="builderState.data.contactEmail=this.value" placeholder="email@example.com">
          </div>
        </div>
        <div class="field-group">
          <label>Additional Notes <span style="color:var(--text-muted);font-weight:400">(optional)</span></label>
          <textarea oninput="builderState.data.notes=this.value" placeholder="Any special requirements or notes...">${d.notes || ''}</textarea>
        </div>
        <div style="text-align:center;margin-top:32px">
          <button class="btn btn-generate" onclick="generateHunt()" style="font-size:18px;padding:18px 48px">
            ✨ Generate Treasure Hunt
          </button>
        </div>
        <div id="huntResult"></div>
      `;
      break;

    default:
      // For steps that don't have specific forms yet, show a placeholder
      body = `
        <div style="padding:40px;text-align:center;background:white;border:1.5px dashed var(--border);border-radius:var(--radius);color:var(--text-muted)">
          <span style="font-size:3rem;display:block;margin-bottom:12px">${step.icon}</span>
          <p style="font-size:15px;margin-bottom:8px">${step.desc}</p>
          <p style="font-size:13px">This section's data will be incorporated into the generated hunt.</p>
        </div>
      `;
      break;
  }

  content.innerHTML = `
    <div class="step-header">
      <div class="step-header-icon">${step.icon}</div>
      <h2>${step.title}</h2>
      <p>${step.desc}</p>
    </div>
    ${body}
    <div class="builder-nav">
      ${builderState.step > 0 ? `<button class="btn btn-secondary" onclick="goToBuilderStep(${builderState.step - 1})">← Back</button>` : '<div></div>'}
      ${builderState.step < HUNT_STEPS.length - 1 ? `<button class="btn btn-primary" onclick="goToBuilderStep(${builderState.step + 1})">Next →</button>` : '<div></div>'}
    </div>
  `;
}

// Toggle helpers
function toggleTheme(key) {
  if (!builderState.data.themes) builderState.data.themes = [];
  const idx = builderState.data.themes.indexOf(key);
  if (idx >= 0) builderState.data.themes.splice(idx, 1);
  else builderState.data.themes.push(key);
  renderBuilderStep();
}

function toggleInclusion(need) {
  if (!builderState.data.inclusionNeeds) builderState.data.inclusionNeeds = [];
  const idx = builderState.data.inclusionNeeds.indexOf(need);
  if (idx >= 0) builderState.data.inclusionNeeds.splice(idx, 1);
  else builderState.data.inclusionNeeds.push(need);
  renderBuilderStep();
}

function toggleMaterial(mat) {
  if (!builderState.data.materials) builderState.data.materials = [];
  const idx = builderState.data.materials.indexOf(mat);
  if (idx >= 0) builderState.data.materials.splice(idx, 1);
  else builderState.data.materials.push(mat);
  renderBuilderStep();
}

function toggleParkFeature(feat) {
  if (!builderState.data.parkFeatures) builderState.data.parkFeatures = [];
  const idx = builderState.data.parkFeatures.indexOf(feat);
  if (idx >= 0) builderState.data.parkFeatures.splice(idx, 1);
  else builderState.data.parkFeatures.push(feat);
  renderBuilderStep();
}

function toggleOutput(out) {
  if (!builderState.data.outputs) builderState.data.outputs = [];
  const idx = builderState.data.outputs.indexOf(out);
  if (idx >= 0) builderState.data.outputs.splice(idx, 1);
  else builderState.data.outputs.push(out);
  renderBuilderStep();
}

// ===== GENERATE HUNT =====
function generateHunt() {
  const d = builderState.data;
  if (!d.themes || d.themes.length === 0) d.themes = ['biodiversity', 'trees'];
  if (!d.name) d.name = 'My Treasure Hunt';

  generatedHunt = HuntGenerator.generate({
    name: d.name,
    park: d.park,
    useCase: d.linkedProgramme || 'school',
    themes: d.themes,
    ageGroup: d.ageGroup || '8-12',
    groupSize: d.groupSize || '15-25',
    duration: d.duration || 60,
    difficulty: d.difficulty || 'medium',
    numStations: d.numStations || 6,
    language: d.huntLanguage || currentLang,
    organisation: d.organisation || '',
    contactEmail: d.contactEmail || '',
    notes: d.notes || ''
  });

  const container = document.getElementById('huntResult');
  container.innerHTML = `
    <div class="result-banner" style="margin-top:32px">
      <div class="result-banner-text">
        <h3>🎉 Hunt Ready!</h3>
        <p>Your treasure hunt "${generatedHunt.name}" has been generated with ${generatedHunt.numStations} stations.</p>
      </div>
      <div class="result-actions">
        <button class="btn btn-primary" onclick="showPreview()">👁️ Preview</button>
        <button class="btn btn-download" onclick="HuntGenerator.downloadPDF(generatedHunt)">📄 Download PDF</button>
        <button class="btn btn-download" onclick="HuntGenerator.downloadWord(generatedHunt)">📝 Download Word</button>
      </div>
    </div>
  `;
  container.scrollIntoView({ behavior: 'smooth' });
}

// ===== PREVIEW MODAL — Improved with Park Banner =====
function showPreview() {
  if (!generatedHunt) return;
  const h = generatedHunt;
  const park = h.park;
  const parkName = park ? park.name : 'Custom Location';
  const parkCity = park ? `${park.city}, ${park.country}` : '';
  const parkImg = park && park.images && park.images.length > 0 ? park.images[0] : '';

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
  overlay.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>🗺️ Hunt Preview</h2>
        <div class="modal-close" onclick="this.closest('.modal-overlay').remove()">✕</div>
      </div>
      <div class="modal-body">
        <div class="preview-park-banner">
          <h3>${h.name}</h3>
          <p>📍 ${parkName}${parkCity ? ' · ' + parkCity : ''}</p>
        </div>
        ${parkImg ? `<div style="margin-bottom:24px;border-radius:var(--radius-sm);overflow:hidden"><img src="${parkImg}" alt="${parkName}" style="width:100%;height:200px;object-fit:cover" onerror="this.parentElement.style.display='none'"></div>` : ''}
        <div class="preview-meta">
          <div class="preview-meta-item"><div class="label">Duration</div><div class="value">${h.duration}</div></div>
          <div class="preview-meta-item"><div class="label">Stations</div><div class="value">${h.numStations}</div></div>
          <div class="preview-meta-item"><div class="label">Pace</div><div class="value">${h.pace}</div></div>
          <div class="preview-meta-item"><div class="label">Tone</div><div class="value">${h.tone}</div></div>
        </div>
        <div class="preview-themes">
          ${h.themes.map(t => `<span class="preview-theme-tag">${t.icon} ${t.label}</span>`).join('')}
        </div>
        <h3 style="font-family:var(--font-heading);font-size:16px;margin-bottom:16px">Stations Overview</h3>
        ${h.stations.map(s => `
          <div class="station-card">
            <div class="station-header">
              <span class="station-label">Station ${s.number}</span>
              <span>${s.activityTypes.map(t => `<span class="station-type">${t}</span>`).join(' ')}</span>
            </div>
            <div class="station-name">${s.name}</div>
            <div class="station-distance">
              ${s.distance ? `📍 ${s.distance}m from previous · ⏱️ ${s.timeEstimate}` : `📍 Starting point · ⏱️ ${s.timeEstimate}`}
            </div>
            <div style="margin-top:10px">
              ${s.tasks.map(t => `
                <div style="font-size:13px;color:var(--text-secondary);padding:6px 0;border-top:1px solid var(--border)">
                  <strong style="color:var(--green-700)">${t.type}:</strong> ${t.task}
                </div>
              `).join('')}
            </div>
            ${s.tips ? `<div style="font-size:12px;color:var(--text-muted);margin-top:8px;font-style:italic">💡 ${s.tips}</div>` : ''}
          </div>
        `).join('')}
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Close</button>
        <button class="btn btn-download" onclick="HuntGenerator.downloadPDF(generatedHunt)">📄 Download PDF</button>
        <button class="btn btn-download" onclick="HuntGenerator.downloadWord(generatedHunt)">📝 Download Word</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

// ===== ACTIVITIES PAGE =====
function renderActivities(app) {
  app.innerHTML = `
    <div class="activities-hero">
      <h1>🎯 Activity Library</h1>
      <p>Browse our collection of environmental education activities, each tested in parks across Europe.</p>
    </div>
    <div class="page-container" style="max-width:900px">
      <div class="filters-bar">
        <div class="field-group">
          <label>Search</label>
          <input type="text" id="actSearch" placeholder="Search activities..." oninput="filterActivities()">
        </div>
        <div class="field-group">
          <label>Level</label>
          <select id="actLevel" onchange="filterActivities()">
            <option value="">All Levels</option><option value="1">Level 1</option><option value="2">Level 2</option><option value="3">Level 3</option>
          </select>
        </div>
        <div class="field-group">
          <label>Setting</label>
          <select id="actSetting" onchange="filterActivities()">
            <option value="">All Settings</option><option value="Outdoor">Outdoor</option><option value="Indoor">Indoor</option>
          </select>
        </div>
      </div>
      <div id="actList"></div>
    </div>
  `;
  renderActivityList(ACTIVITIES);
}

function filterActivities() {
  const search = document.getElementById('actSearch').value.toLowerCase();
  const level = document.getElementById('actLevel').value;
  const setting = document.getElementById('actSetting').value;
  let filtered = ACTIVITIES;
  if (search) filtered = filtered.filter(a => a.title.toLowerCase().includes(search) || (a.titleEs && a.titleEs.toLowerCase().includes(search)));
  if (level) filtered = filtered.filter(a => a.level === parseInt(level));
  if (setting) filtered = filtered.filter(a => a.setting.includes(setting));
  renderActivityList(filtered);
}

function renderActivityList(activities) {
  document.getElementById('actList').innerHTML = activities.map(a => `
    <div class="activity-accordion" id="act-${a.id}">
      <div class="activity-header" onclick="document.getElementById('act-${a.id}').classList.toggle('open')">
        <div class="activity-num">${a.id}</div>
        <div class="activity-title-block">
          <h3>${a.title}</h3>
          ${a.titleEs ? `<div class="subtitle">${a.titleEs}</div>` : ''}
        </div>
        <div class="activity-tags">
          <span class="activity-tag dur">⏱️ ${a.duration}</span>
          <span class="activity-tag lvl">Level ${a.level}</span>
          <span class="activity-tag set">${a.setting}</span>
        </div>
        <div class="activity-expand">+</div>
      </div>
      <div class="activity-body">
        <div class="activity-meta">
          <div class="activity-meta-item"><div class="label">Ages</div><div class="value">${a.ages}</div></div>
          <div class="activity-meta-item"><div class="label">Group Size</div><div class="value">${a.group}</div></div>
          <div class="activity-meta-item"><div class="label">Setting</div><div class="value">${a.settingDetail || a.setting}</div></div>
        </div>
        <h4>Objectives</h4>
        <ul>${a.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
        <h4>Materials</h4>
        <p>${a.materials}</p>
        <h4>Steps</h4>
        <ol>${a.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <h4>Debrief Questions</h4>
        <ul>${a.debrief.map(d => `<li>${d}</li>`).join('')}</ul>
        ${a.tips ? `<h4>Tips</h4><p>${a.tips}</p>` : ''}
        ${a.adaptations ? `
          <h4>Adaptations</h4>
          <ul>
            ${a.adaptations.younger ? `<li><strong>Younger groups:</strong> ${a.adaptations.younger}</li>` : ''}
            ${a.adaptations.advanced ? `<li><strong>Advanced:</strong> ${a.adaptations.advanced}</li>` : ''}
            ${a.adaptations.setting ? `<li><strong>Setting:</strong> ${a.adaptations.setting}</li>` : ''}
          </ul>
        ` : ''}
        <div class="activity-source">Source: ${a.source}</div>
      </div>
    </div>
  `).join('');
}

// ===== MAP PAGE =====
function renderMap(app) {
  app.innerHTML = `
    <div class="map-layout">
      <div id="leaflet-map"></div>
      <div class="map-sidebar">
        <h3 style="margin-bottom:2px">🗺️ Partner Parks</h3>
        <p style="font-size:13px;color:var(--text-muted);margin-bottom:16px">${PARKS.length} parks across Europe</p>
        <input type="text" id="mapSearch" placeholder="Search parks..." oninput="filterMapParks()" style="margin-bottom:16px">
        <div id="mapParkList"></div>
      </div>
    </div>
  `;

  setTimeout(() => {
    if (leafletMap) { leafletMap.remove(); leafletMap = null; }
    leafletMap = L.map('leaflet-map').setView([45, 10], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap);

    PARKS.forEach(p => {
      if (p.lat && p.lng) {
        L.marker([p.lat, p.lng])
          .addTo(leafletMap)
          .bindPopup(`<strong>${p.name}</strong><br>${p.city}, ${p.country}<br><a href="#" onclick="showParkModal('${p.id}');return false">View Details</a>`);
      }
    });

    renderMapParkList(PARKS);
  }, 100);
}

function filterMapParks() {
  const q = document.getElementById('mapSearch').value.toLowerCase();
  const filtered = q ? PARKS.filter(p => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)) : PARKS;
  renderMapParkList(filtered);
}

function renderMapParkList(parks) {
  document.getElementById('mapParkList').innerHTML = parks.map(p => `
    <div class="map-park-item" onclick="leafletMap.setView([${p.lat},${p.lng}],13);showParkModal('${p.id}')">
      <h4>${p.name}</h4>
      <p>${p.city}, ${p.country}</p>
    </div>
  `).join('');
}

// ===== ABOUT PAGE =====
function renderAbout(app) {
  app.innerHTML = `
    <div class="page-container">
      <div class="page-header">
        <h1>🌍 About ParkConnect</h1>
        <p>Connecting people, parks, and learning across Europe</p>
      </div>
      <div class="about-grid">
        <div class="about-text">
          <h2>🌍 Our Mission</h2>
          <p>ParkConnect is a European initiative dedicated to mapping parks and green spaces with environmental education potential. We believe that parks are powerful classrooms, and treasure hunts are an engaging way to unlock learning in nature.</p>
          <h2>🎓 Environmental Education</h2>
          <p>Our treasure hunt builder helps educators, youth workers, and families create structured outdoor learning experiences. Each hunt is designed around environmental themes — from biodiversity to climate change — with activities tested in parks across Europe.</p>
          <h2>🤝 Partnership</h2>
          <p>ParkConnect brings together partners from Spain, Bulgaria, Italy, France, Germany, North Macedonia, and beyond. Together, we are building a database of parks and educational resources that anyone can use.</p>
        </div>
        <div class="about-text">
          <h2>🗺️ The Platform</h2>
          <p>This treasure hunt builder allows you to select a park from our database, choose environmental themes, configure your group's needs, and generate a complete treasure hunt with stations, activities, and downloadable materials.</p>
          <h2>📜 Licensing</h2>
          <p>All content on ParkConnect is shared under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International licence, unless otherwise stated. You are free to use, adapt, and share the treasure hunts you create.</p>
          <h2>📧 Contact</h2>
          <p>For questions, partnerships, or to add your park to our database, contact us at <a href="mailto:info@parkconnect.eu" style="color:var(--green-700);font-weight:600">info@parkconnect.eu</a></p>
          <p>Visit the main website at <a href="https://parkconnect.eu" target="_blank" style="color:var(--green-700);font-weight:600">parkconnect.eu</a></p>
        </div>
      </div>
    </div>
  `;
}

// ===== SUGGEST A PARK PAGE =====
function renderSuggestPark(app) {
  app.innerHTML = `
    <section class="suggest-section">
      <div class="suggest-inner">
        <h2>📍 Suggest a Park</h2>
        <p>Know a great park for outdoor education? Help us grow our database by suggesting it below.</p>
        <div class="suggest-grid">
          <div class="field-group">
            <label>Park Name *</label>
            <input type="text" id="suggestName" placeholder="e.g. Central Park">
          </div>
          <div class="field-group">
            <label>City *</label>
            <input type="text" id="suggestCity" placeholder="e.g. Sofia">
          </div>
          <div class="field-group">
            <label>Country *</label>
            <input type="text" id="suggestCountry" placeholder="e.g. Bulgaria">
          </div>
          <div class="field-group">
            <label>Your Name</label>
            <input type="text" id="suggestYourName" placeholder="Your name">
          </div>
          <div class="field-group full">
            <label>Why is this park great for treasure hunts?</label>
            <textarea id="suggestWhy" placeholder="Tell us about the park's features, accessibility, natural elements..."></textarea>
          </div>
          <div class="field-group full">
            <label>Your Email (optional)</label>
            <input type="email" id="suggestEmail" placeholder="email@example.com">
          </div>
          <div class="full" style="text-align:center;margin-top:8px">
            <button class="btn btn-primary" onclick="submitParkSuggestion()" style="padding:14px 40px">🌳 Submit Suggestion</button>
          </div>
        </div>
        <div class="suggest-success" id="suggestSuccess">
          <span style="font-size:2rem;display:block;margin-bottom:8px">🎉</span>
          <h3 style="font-family:var(--font-heading);margin-bottom:4px">Thank you!</h3>
          <p style="color:var(--text-secondary)">Your park suggestion has been received. We'll review it and add it to our database if it meets our criteria.</p>
        </div>
      </div>
    </section>
  `;
}

function submitParkSuggestion() {
  const name = document.getElementById('suggestName').value;
  const city = document.getElementById('suggestCity').value;
  const country = document.getElementById('suggestCountry').value;
  if (!name || !city || !country) {
    alert('Please fill in the park name, city, and country.');
    return;
  }
  document.getElementById('suggestSuccess').classList.add('show');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  navigate('home');
});

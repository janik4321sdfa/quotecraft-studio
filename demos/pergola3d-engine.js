/* QuoteCraft Studio — Reusable 3D Pergola Configurator Engine (Three.js r128) */
window.initPergola3D = function(CFG) {
  const $ = id => document.getElementById(id);
  const fmt = n => '$' + Math.round(n).toLocaleString('en-US');

  if (CFG.theme) {
    const r = document.documentElement.style;
    if (CFG.theme.brand) r.setProperty('--brand', CFG.theme.brand);
    if (CFG.theme.brand2) r.setProperty('--brand-2', CFG.theme.brand2);
    if (CFG.theme.accent) r.setProperty('--accent', CFG.theme.accent);
  }

  document.body.innerHTML = `
  <div class="proto-bar">
    <div><b>UNOFFICIAL CONCEPT PROTOTYPE</b> — Built for ${CFG.company} using published specs &amp; pricing by <a href="https://janik4321sdfa.github.io/quotecraft-studio/" target="_blank">QuoteCraft Studio</a>. Not affiliated with ${CFG.company}.</div>
    <div>Embeds on any site · Zero monthly fees · <a href="https://janik4321sdfa.github.io/quotecraft-studio/" target="_blank">Learn more</a></div>
  </div>
  <header class="topbar">
    <div class="brand-wrap">
      <div class="brand-mark">${CFG.mark || CFG.company.slice(0,2).toUpperCase()}</div>
      <div>
        <div class="brand-title">${CFG.company} <span style="font-weight:500;color:var(--muted);font-size:14px">· 3D Custom Pergola Configurator</span></div>
        <div class="brand-sub">${CFG.subtitle}</div>
      </div>
    </div>
    <div class="top-badges">
      ${(CFG.badges || ['Live Sun & Shadow Simulator', 'Instant Estimate', '360° 3D Preview']).map((b,i) => `<span class="pill ${i===1?'amber':''}">${b}</span>`).join('')}
    </div>
  </header>

  <main class="app">
    <section class="stage-card">
      <div class="viewport-wrap">
        <canvas id="canvas3d"></canvas>
        <div class="vp-hud-top">
          <div class="vp-badge">
            <span class="dim" id="hudDim">12' × 16'</span>
            <span id="hudStyle">—</span>
          </div>
          <div class="cam-btns">
            <button class="cam-btn active" data-cam="iso">3/4 Patio</button>
            <button class="cam-btn" data-cam="under">Under Shade</button>
            <button class="cam-btn" data-cam="top">Overhead</button>
            <button class="cam-btn" data-cam="front">Front</button>
            <button class="cam-btn" id="btnToggleCanopy" style="display:none">Extend Canopy</button>
          </div>
        </div>
        <div class="vp-hud-bottom">
          <div class="vp-hint">Drag to orbit · Scroll to zoom · Drag <b>Sun Time</b> to preview real shade coverage</div>
          <div class="sun-bar">
            <span>Sun Shade</span>
            <input type="range" id="sunSlider" min="7.5" max="18.5" step="0.25" value="13.5">
            <span class="time-lbl" id="sunLbl">1:30 PM</span>
          </div>
        </div>
      </div>

      <div class="config-tabs">
        <button class="tab-btn active" data-tab="model">1. Series & Size</button>
        <button class="tab-btn" data-tab="finish">2. Material & Finish</button>
        <button class="tab-btn" data-tab="structure">3. Posts & Roof</button>
        <button class="tab-btn" data-tab="upgrades">4. Shade & Upgrades</button>
      </div>

      <div class="tab-panel active" id="tab-model">
        <div class="sec-block">
          <div class="sec-label">Pergola Series / Style</div>
          <div class="card-grid ${CFG.models.length>=4?'cols-4':CFG.models.length===2?'cols-2':''}" id="modelCards"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Mount Type</div>
          <div class="card-grid cols-2" id="mountCards"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Footprint (Width × Length, Outside of Posts)</div>
          <div class="dim-row">
            <div><div style="font-size:12px;color:var(--muted);margin-bottom:6px">Width / Projection (ft)</div><div class="chip-row" id="widthChips"></div></div>
            <div><div style="font-size:12px;color:var(--muted);margin-bottom:6px">Length / Span (ft)</div><div class="chip-row" id="lengthChips"></div></div>
          </div>
        </div>
      </div>

      <div class="tab-panel" id="tab-finish">
        <div class="sec-block">
          <div class="sec-label">Finish / Stain Color</div>
          <div class="swatch-row" id="finishSwatches"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Rafter Tail Cut Profile</div>
          <div class="chip-row" id="tailChips"></div>
        </div>
      </div>

      <div class="tab-panel" id="tab-structure">
        <div class="sec-block">
          <div class="sec-label">Post Size / Style</div>
          <div class="card-grid" id="postSizeCards"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Post Height (Clearance)</div>
          <div class="chip-row" id="postHeightChips"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Top Shade Coverage</div>
          <div class="card-grid" id="shadeCards"></div>
        </div>
      </div>

      <div class="tab-panel" id="tab-upgrades">
        <div class="sec-block">
          <div class="sec-label">Canopies, Privacy Screens &amp; Electrical</div>
          <div class="addon-list" id="upgradeAddons"></div>
        </div>
      </div>
    </section>

    <aside class="quote-card">
      <div class="q-head">
        <div>
          <div class="q-title">Instant Pergola Estimate</div>
          <div class="q-sub" id="qModelLine">—</div>
        </div>
        <span class="pill" id="qSqft">192 sq ft</span>
      </div>

      <div class="q-total-box">
        <div class="q-total-lbl">Estimated Total</div>
        <div class="q-total-val" id="qTotal">$0</div>
        <div class="q-total-note">
          <span id="qSubLeft">${CFG.shippingNote || 'Ready-to-assemble custom kit'}</span>
          <span id="qSubRight">${CFG.sourceNote || 'Published spec estimate'}</span>
        </div>
      </div>

      <div class="specs-mini">
        <div><span>Posts</span><b id="spPosts">4 Posts (6×6)</b></div>
        <div><span>Clearance</span><b id="spHeight">8.0 ft</b></div>
        <div><span>Mount</span><b id="spMount">Freestanding</b></div>
        <div><span>Shade Cover</span><b id="spShade">~75% Lattice</b></div>
      </div>

      <div class="line-items" id="lineItems"></div>

      <button class="btn-primary" id="btnOpenLead">Lock In This 3D Pergola &amp; Request Quote</button>
      <div class="btn-row">
        <button class="btn-sec" id="btnPrint">Print / Save PDF</button>
        <button class="btn-sec" id="btnReset">Reset Design</button>
      </div>

      <div class="lead-form" id="leadForm">
        <h4>Send This 3D Pergola Spec to ${CFG.company}</h4>
        <div class="field"><label>Your Name</label><input id="lfName" placeholder="e.g. Mark Reynolds"></div>
        <div class="field"><label>Phone or Email</label><input id="lfContact" placeholder="(555) 391-8840 or email"></div>
        <div class="field"><label>ZIP Code &amp; Patio Surface</label><input id="lfZip" placeholder="e.g. Concrete patio / wood deck, target date"></div>
        <button class="btn-primary" id="btnSubmitLead" style="background:var(--brand)">Preview Lead Email Sent to Sales Team</button>
        <div class="lead-preview" id="leadPreview">
          <b>Instant Lead Payload (Demo Mode)</b> — On ${CFG.domain}, this complete spec + 3D render goes straight to your sales inbox or CRM.
          <pre id="leadPayload"></pre>
        </div>
      </div>

      <details class="owner-panel">
        <summary>For the ${CFG.company} team: Live Price Adjustment</summary>
        <div class="owner-note">Tune base pricing multiplier or add-on rates live below. Production connects to your existing price table or e-commerce SKU matrix.</div>
        <div class="owner-grid">
          <label>Base Multiplier (%)<input type="number" id="owMult" value="100" step="1"></label>
          <label>Stain / Finish (%)<input type="number" id="owStain" value="${CFG.stainPct ?? 12}" step="1"></label>
          <label>Privacy Wall ($)<input type="number" id="owPriv" value="${CFG.defaultPrices?.privacyWall ?? 950}" step="50"></label>
          <label>Retract. Canopy ($)<input type="number" id="owCanopy" value="${CFG.defaultPrices?.canopy ?? 1650}" step="50"></label>
        </div>
      </details>
    </aside>
  </main>

  <footer class="footer-legal">
    <div>Unofficial concept prototype prepared for ${CFG.company} (${CFG.location}) · Source: ${CFG.sourceUrl}</div>
    <div>Built by <a href="https://janik4321sdfa.github.io/quotecraft-studio/" style="color:var(--brand)">QuoteCraft Studio</a> — 3D Product Configurators ($1,490 one-time, $0/mo)</div>
  </footer>`;

  const def = CFG.defaults || {};
  const state = {
    model: def.model || CFG.models[0].id,
    mount: def.mount || 'freestanding',
    w: def.w || 12,
    l: def.l || 16,
    finishIdx: 0,
    tail: 'scroll',
    postSize: CFG.postSizes[0].id,
    postH: CFG.postHeights[0].ft,
    shade: CFG.shadeLevels[0].id,
    addons: {},
    canopyOpen: true,
    sunHour: 13.5,
    ownerMult: 1.0,
    ownerStainPct: CFG.stainPct ?? 12,
    ownerPriv: CFG.defaultPrices?.privacyWall ?? 950,
    ownerCanopy: CFG.defaultPrices?.canopy ?? 1650,
  };
  for (const a of CFG.upgrades) state.addons[a.id] = false;

  function getPostCount() {
    const spanCount = state.l >= 20 ? 3 : 2;
    const widthCount = state.w >= 18 ? 3 : 2;
    return state.mount === 'attached' ? spanCount : spanCount * widthCount;
  }

  function getModel() { return CFG.models.find(m => m.id === state.model) || CFG.models[0]; }
  function getFinishes() {
    const m = getModel();
    return m.material === 'vinyl' ? CFG.vinylFinishes : CFG.woodFinishes;
  }

  function computeQuote() {
    const m = getModel();
    const sqft = state.w * state.l;
    const posts = getPostCount();
    const rawBase = CFG.calcBasePrice(m, state.w, state.l, state.mount);
    const base = Math.round(rawBase * state.ownerMult);
    const finishes = getFinishes();
    const fin = finishes[Math.min(state.finishIdx, finishes.length-1)];
    const psObj = CFG.postSizes.find(p => p.id === state.postSize) || CFG.postSizes[0];
    const phObj = CFG.postHeights.find(h => h.ft === state.postH) || CFG.postHeights[0];
    const shObj = CFG.shadeLevels.find(s => s.id === state.shade) || CFG.shadeLevels[0];

    const items = [{
      k: `${state.w}' × ${state.l}' ${m.name}`,
      sub: `${state.mount === 'attached' ? 'Wall-Mounted (Attached)' : 'Freestanding'} · ${posts} posts`,
      v: base
    }];

    // Stain / finish %
    if (fin.addPct) {
      const pct = state.ownerStainPct;
      const sc = Math.round(base * pct / 100);
      items.push({ k: `Factory Finish: ${fin.name}`, sub: `+${pct}% of kit base`, v: sc });
    }

    // Post size
    if (psObj.perPost > 0) {
      items.push({ k: `${psObj.name}`, sub: `${posts} posts × ${fmt(psObj.perPost)}/post`, v: posts * psObj.perPost });
    }

    // Post height
    if (phObj.perPost > 0 || phObj.bracketPerPost > 0) {
      const per = (phObj.perPost || 0) + (phObj.bracketPerPost || 0);
      const det = phObj.bracketPerPost ? `$${phObj.perPost}/post + $${phObj.bracketPerPost} heavy bracket` : `$${phObj.perPost}/post`;
      items.push({ k: `${phObj.ft}' Tall Posts Upgrade`, sub: `${posts} posts (${det})`, v: posts * per });
    }

    // Top shade / roof
    if (shObj.perSqft > 0 || shObj.flat > 0) {
      const sv = shObj.flat ? shObj.flat : Math.round(sqft * shObj.perSqft);
      items.push({ k: shObj.name, sub: shObj.sub, v: sv });
    }

    // Upgrades
    for (const a of CFG.upgrades) {
      if (!state.addons[a.id]) continue;
      let v = a.price || 0;
      if (a.id === 'privacyWall') v = state.ownerPriv;
      if (a.id === 'canopy') v = state.ownerCanopy;
      if (a.perSqft) v = Math.round(sqft * a.perSqft);
      items.push({ k: a.name, sub: a.desc, v });
    }

    const total = items.reduce((s, x) => s + x.v, 0);
    return { items, total, sqft, posts, m, fin, psObj, phObj, shObj };
  }

  function renderControls() {
    $('modelCards').innerHTML = CFG.models.map(m => `
      <button class="opt-card ${state.model===m.id?'selected':''}" data-m="${m.id}">
        <div class="t">${m.name}</div>
        <div class="s">${m.sub}</div>
        <div class="p">${m.tag}</div>
      </button>`).join('');
    $('modelCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => {
      state.model = b.dataset.m; state.finishIdx = 0;
      const m = getModel();
      if (m.forceMetalRoof) state.shade = 'metal';
      else if (state.shade === 'metal' && !m.allowMetalRoof) state.shade = CFG.shadeLevels[0].id;
      updateAll();
    });

    $('mountCards').innerHTML = [
      { id: 'freestanding', t: 'Freestanding (4+ Posts)', s: 'Standalone patio, poolside, or yard centerpiece' },
      { id: 'attached', t: 'Attached (Wall-Mounted)', s: 'Ledger-mounted to house wall · saves ~10% on front posts' }
    ].map(x => `
      <button class="opt-card ${state.mount===x.id?'selected':''}" data-mt="${x.id}">
        <div class="t">${x.t}</div><div class="s">${x.s}</div>
      </button>`).join('');
    $('mountCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => { state.mount = b.dataset.mt; updateAll(); });

    $('widthChips').innerHTML = CFG.widths.map(w => `<button class="chip ${w===state.w?'selected':''}" data-w="${w}">${w}'</button>`).join('');
    $('lengthChips').innerHTML = CFG.lengths.map(l => `<button class="chip ${l===state.l?'selected':''}" data-l="${l}">${l}'</button>`).join('');
    $('widthChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.w = +b.dataset.w; updateAll(); });
    $('lengthChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.l = +b.dataset.l; updateAll(); });

    const finishes = getFinishes();
    if (state.finishIdx >= finishes.length) state.finishIdx = 0;
    $('finishSwatches').innerHTML = finishes.map((c, idx) => `
      <button class="swatch ${state.finishIdx===idx?'selected':''}" data-idx="${idx}">
        <span class="dot" style="background:${c.hex}"></span>${c.name}${c.addPct ? ` (+${state.ownerStainPct}%)` : ''}
      </button>`).join('');
    $('finishSwatches').querySelectorAll('.swatch').forEach(b => b.onclick = () => { state.finishIdx = +b.dataset.idx; updateAll(); });

    $('tailChips').innerHTML = [
      { id: 'scroll', lbl: 'Classic Scroll' },
      { id: 'bevel', lbl: 'Modern 45° Bevel' },
      { id: 'square', lbl: 'Clean Square' }
    ].map(t => `<button class="chip ${state.tail===t.id?'selected':''}" data-t="${t.id}">${t.lbl}</button>`).join('');
    $('tailChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.tail = b.dataset.t; updateAll(); });

    $('postSizeCards').innerHTML = CFG.postSizes.map(p => `
      <button class="opt-card ${state.postSize===p.id?'selected':''}" data-ps="${p.id}">
        <div class="t">${p.name}</div><div class="s">${p.sub}</div>
        <div class="p">${p.perPost ? `+${fmt(p.perPost)}/post` : 'Included'}</div>
      </button>`).join('');
    $('postSizeCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => { state.postSize = b.dataset.ps; updateAll(); });

    $('postHeightChips').innerHTML = CFG.postHeights.map(h => `
      <button class="chip ${state.postH===h.ft?'selected':''}" data-ph="${h.ft}">${h.label}</button>`).join('');
    $('postHeightChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.postH = +b.dataset.ph; updateAll(); });

    $('shadeCards').innerHTML = CFG.shadeLevels.map(s => `
      <button class="opt-card ${state.shade===s.id?'selected':''}" data-sh="${s.id}">
        <div class="t">${s.name}</div><div class="s">${s.sub}</div>
        <div class="p">${s.priceTag}</div>
      </button>`).join('');
    $('shadeCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => { state.shade = b.dataset.sh; updateAll(); });

    $('upgradeAddons').innerHTML = CFG.upgrades.map(a => {
      const val = !!state.addons[a.id];
      let pTxt = a.price ? '+' + fmt(a.price) : (a.perSqft ? `+$${a.perSqft}/sq ft` : 'Included');
      if (a.id === 'privacyWall') pTxt = '+' + fmt(state.ownerPriv);
      if (a.id === 'canopy') pTxt = '+' + fmt(state.ownerCanopy);
      return `
      <div class="addon-row ${val?'active':''}">
        <div class="addon-info">
          <div class="an">${a.name}</div><div class="ad">${a.desc}</div><div class="ap">${pTxt}</div>
        </div>
        <label class="switch"><input type="checkbox" data-id="${a.id}" ${val?'checked':''}><span class="slider-sw"></span></label>
      </div>`;
    }).join('');
    $('upgradeAddons').querySelectorAll('input[type=checkbox]').forEach(cb => cb.onchange = () => {
      state.addons[cb.dataset.id] = cb.checked; updateAll();
    });
  }

  function renderQuote() {
    const q = computeQuote();
    $('hudDim').textContent = `${state.w}' × ${state.l}'`;
    $('hudStyle').textContent = `${q.m.name} · ${q.fin.name}`;
    $('qModelLine').textContent = `${state.w}'×${state.l}' ${q.m.name} (${state.mount === 'attached' ? 'Attached' : 'Freestanding'})`;
    $('qSqft').textContent = `${q.sqft} sq ft`;
    $('qTotal').textContent = fmt(q.total);
    $('spPosts').textContent = `${q.posts} Posts (${q.psObj.short})`;
    $('spHeight').textContent = `${state.postH.toFixed(1)} ft`;
    $('spMount').textContent = state.mount === 'attached' ? 'Attached to Wall' : 'Freestanding';
    $('spShade').textContent = q.shObj.short;
    $('btnToggleCanopy').style.display = state.addons.canopy ? 'inline-block' : 'none';
    $('btnToggleCanopy').textContent = state.canopyOpen ? 'Retract Canopy' : 'Extend Canopy';
    $('btnToggleCanopy').classList.toggle('active', !!state.canopyOpen);

    $('lineItems').innerHTML = q.items.map(it => `
      <div class="li">
        <div class="k">${it.k}${it.sub?`<small>${it.sub}</small>`:''}</div>
        <div class="v">${fmt(it.v)}</div>
      </div>`).join('');
  }

  document.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => {
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    $('tab-' + b.dataset.tab).classList.add('active');
  });
  $('btnOpenLead').onclick = () => $('leadForm').classList.toggle('open');
  $('btnPrint').onclick = () => window.print();
  $('btnReset').onclick = () => location.reload();
  $('btnToggleCanopy').onclick = () => { state.canopyOpen = !state.canopyOpen; renderQuote(); buildPergola(); };
  $('btnSubmitLead').onclick = () => {
    const q = computeQuote();
    const lines = [
      `TO: ${CFG.company} (${CFG.email})`,
      `CUSTOMER: ${$('lfName').value || 'Prospective Buyer'} | ${$('lfContact').value || '(contact provided)'}`,
      `SITE / NOTES: ${$('lfZip').value || 'Not specified'}`,
      `-----------------------------------------`,
      `PERGOLA: ${state.w}' x ${state.l}' (${q.sqft} sq ft) ${q.m.name}`,
      `MOUNT: ${state.mount} | FINISH: ${q.fin.name} | RAFTER TAILS: ${state.tail}`,
      `POSTS: ${q.posts}x ${q.psObj.name} @ ${state.postH}' height | TOP: ${q.shObj.name}`,
      `ITEMS:`,
      ...q.items.map(i => `  - ${i.k}: ${fmt(i.v)}`),
      `ESTIMATED TOTAL: ${fmt(q.total)}`
    ];
    $('leadPayload').textContent = lines.join('\n');
    $('leadPreview').style.display = 'block';
  };
  $('owMult').oninput = e => { state.ownerMult = Math.max(0.5, (+e.target.value||100)/100); renderQuote(); };
  $('owStain').oninput = e => { state.ownerStainPct = Math.max(0, +e.target.value||0); renderControls(); renderQuote(); };
  $('owPriv').oninput = e => { state.ownerPriv = Math.max(0, +e.target.value||0); renderControls(); renderQuote(); };
  $('owCanopy').oninput = e => { state.ownerCanopy = Math.max(0, +e.target.value||0); renderControls(); renderQuote(); };

  // ========= THREE.JS 3D PERGOLA ENGINE =========
  const canvas = $('canvas3d');
  const wrap = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1.6, 0.2, 220);
  const camState = { yaw: 0.66, pitch: 0.32, dist: 27, targetYaw: 0.66, targetPitch: 0.32, targetDist: 27, lookY: 4.0 };

  scene.add(new THREE.HemisphereLight(0xEAF4FF, 0x6A8455, 0.65));
  const sun = new THREE.DirectionalLight(0xFFF6E0, 1.32);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 80;
  const sd = 22;
  sun.shadow.camera.left = -sd; sun.shadow.camera.right = sd; sun.shadow.camera.top = sd; sun.shadow.camera.bottom = -sd;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xC2DCFA, 0.28);
  fill.position.set(-16, 10, -14);
  scene.add(fill);

  function updateSun() {
    const t = (state.sunHour - 6) / 13;
    const az = (t - 0.5) * Math.PI * 1.25;
    const el = Math.max(0.20, Math.sin(Math.max(0.05, Math.min(0.95, t)) * Math.PI) * 1.22);
    const R = 32;
    sun.position.set(Math.sin(az)*Math.cos(el)*R, Math.sin(el)*R, Math.cos(az)*Math.cos(el)*R);
    sun.color.setHex(Math.abs(t - 0.5) > 0.32 ? 0xFFD09E : 0xFFF7E6);
    const hr = Math.floor(state.sunHour);
    const mn = Math.round((state.sunHour - hr) * 60);
    const ap = hr >= 12 ? 'PM' : 'AM';
    const h12 = hr > 12 ? hr - 12 : (hr === 0 ? 12 : hr);
    $('sunLbl').textContent = `${h12}:${mn.toString().padStart(2,'0')} ${ap}`;
  }
  $('sunSlider').oninput = e => { state.sunHour = +e.target.value; updateSun(); };

  // Procedural paver stone texture
  function makePaverTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#CFC9BC'; ctx.fillRect(0,0,256,256);
    for (let y=0; y<256; y+=32) {
      for (let x=(y%64?16:0); x<256; x+=64) {
        const v = 195 + ((x*3+y*7)%24);
        ctx.fillStyle = `rgb(${v},${v-6},${v-15})`;
        ctx.fillRect(x+2, y+2, 60, 28);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5);
    return t;
  }
  const paverTex = makePaverTex();

  // Procedural wood grain texture
  function makeWoodTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d8d0c4'; ctx.fillRect(0,0,256,256);
    for (let y=0; y<256; y+=3) {
      const a = 0.04 + ((y*13)%10)*0.008;
      ctx.fillStyle = `rgba(90,55,25,${a})`;
      ctx.fillRect(0,y,256,2);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  const woodTex = makeWoodTex();

  const lawn = new THREE.Mesh(
    new THREE.CircleGeometry(42, 48),
    new THREE.MeshStandardMaterial({ color: 0x7BA664, roughness: 0.96 })
  );
  lawn.rotation.x = -Math.PI/2; lawn.receiveShadow = true;
  scene.add(lawn);

  let pGroup = new THREE.Group();
  scene.add(pGroup);
  let fanBlades = null;

  function buildPergola() {
    scene.remove(pGroup);
    pGroup = new THREE.Group();
    scene.add(pGroup);
    fanBlades = null;

    const m = getModel();
    const finishes = getFinishes();
    const fin = finishes[Math.min(state.finishIdx, finishes.length-1)];
    const psObj = CFG.postSizes.find(p => p.id === state.postSize) || CFG.postSizes[0];
    const isVinyl = m.material === 'vinyl';
    const isTimber = m.timberFrame || false;

    const W = state.w * 0.85; // Z axis (depth/projection)
    const L = state.l * 0.85; // X axis (span/length)
    const H = state.postH * 0.82;
    const patY = 0.16;

    const mainMat = new THREE.MeshStandardMaterial({
      color: fin.hex,
      map: isVinyl ? null : woodTex,
      roughness: isVinyl ? 0.38 : 0.78,
      metalness: 0.03
    });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x1F2429, roughness: 0.35, metalness: 0.75 });
    const paverMat = new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.92 });
    const roofMetalMat = new THREE.MeshStandardMaterial({ color: 0x3A434D, roughness: 0.36, metalness: 0.55 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xF5EFE2, roughness: 0.85, side: THREE.DoubleSide });

    // Stone patio beneath pergola
    const patio = new THREE.Mesh(new THREE.BoxGeometry(L + 4.2, patY, W + 4.2), paverMat);
    patio.position.y = patY / 2; patio.receiveShadow = true;
    pGroup.add(patio);

    // Subtle patio table + 4 chairs for human scale & shadow readability
    const furnMat = new THREE.MeshStandardMaterial({ color: 0x4B5563, roughness: 0.65 });
    const cushMat = new THREE.MeshStandardMaterial({ color: 0xE7E2D5, roughness: 0.9 });
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(Math.min(4.4, L*0.36), 0.12, Math.min(2.6, W*0.26)), new THREE.MeshStandardMaterial({ color: 0x6B4F3B, roughness: 0.7 }));
    tableTop.position.set(0, patY + 2.05, 0); tableTop.castShadow = true; tableTop.receiveShadow = true;
    pGroup.add(tableTop);
    [[-1.6,-0.9],[1.6,-0.9],[-1.6,0.9],[1.6,0.9]].forEach(([tx,tz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.0, 0.12), furnMat);
      leg.position.set(tx*Math.min(1, L/12), patY + 1.0, tz*Math.min(1, W/10)); leg.castShadow = true; pGroup.add(leg);
    });
    [[-1.0, 1.8],[1.0, 1.8],[-1.0, -1.8],[1.0, -1.8]].forEach(([cx,cz]) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 1.1), cushMat);
      seat.position.set(cx, patY + 1.25, cz); seat.castShadow = true; seat.receiveShadow = true; pGroup.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 0.12), furnMat);
      back.position.set(cx, patY + 1.75, cz + (cz>0?0.5:-0.5)); back.castShadow = true; pGroup.add(back);
    });

    // If attached (Wall-Mounted), render partial house facade behind -Z
    if (state.mount === 'attached') {
      const houseMat = new THREE.MeshStandardMaterial({ color: 0xDFDCD4, roughness: 0.85 });
      const hTrim = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.5 });
      const glassM = new THREE.MeshStandardMaterial({ color: 0x7DA7C9, roughness: 0.15, metalness: 0.3 });
      const wall = new THREE.Mesh(new THREE.BoxGeometry(L + 8, H + 4.5, 1.4), houseMat);
      wall.position.set(0, (H + 4.5)/2, -W/2 - 0.85); wall.receiveShadow = true; wall.castShadow = true;
      pGroup.add(wall);
      // Patio glass slider on house wall
      const pFrame = new THREE.Mesh(new THREE.BoxGeometry(5.2, 5.4, 0.2), hTrim);
      pFrame.position.set(0, patY + 2.7, -W/2 - 0.12); pGroup.add(pFrame);
      const pGlass = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.9, 0.24), glassM);
      pGlass.position.set(0, patY + 2.7, -W/2 - 0.11); pGroup.add(pGlass);
      // Ledger board
      const ledger = new THREE.Mesh(new THREE.BoxGeometry(L + 0.6, 0.68, 0.24), mainMat);
      ledger.position.set(0, patY + H - 0.15, -W/2 - 0.02); ledger.castShadow = true; pGroup.add(ledger);
    }

    // Post positions
    const postThick = psObj.sizeUnits || (isTimber ? 0.66 : 0.48);
    const isRound = !!psObj.round;
    const xCols = state.l >= 20 ? [-L/2, 0, L/2] : [-L/2, L/2];
    const zRows = state.mount === 'attached' ? [W/2] : (state.w >= 18 ? [-W/2, 0, W/2] : [-W/2, W/2]);

    xCols.forEach(px => {
      zRows.forEach(pz => {
        const postGeo = isRound
          ? new THREE.CylinderGeometry(postThick*0.48, postThick*0.62, H, 18)
          : new THREE.BoxGeometry(postThick, H, postThick);
        const post = new THREE.Mesh(postGeo, mainMat);
        post.position.set(px, patY + H/2, pz);
        post.castShadow = true; post.receiveShadow = true;
        pGroup.add(post);

        // Post base trim or heavy black anchor bracket
        const baseMesh = new THREE.Mesh(
          new THREE.BoxGeometry(postThick + 0.22, 0.34, postThick + 0.22),
          isVinyl ? mainMat : metalMat
        );
        baseMesh.position.set(px, patY + 0.17, pz); baseMesh.castShadow = true;
        pGroup.add(baseMesh);

        // Post capital trim for vinyl / classic
        if (isVinyl) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(postThick + 0.2, 0.24, postThick + 0.2), mainMat);
          cap.position.set(px, patY + H - 0.55, pz); pGroup.add(cap);
        }

        // Knee braces (classic / timber frame structural charm)
        const braceL = isTimber ? 2.1 : 1.55;
        const bT = isTimber ? 0.34 : 0.2;
        [-1, 1].forEach(dir => {
          if ((px === -L/2 && dir === -1) || (px === L/2 && dir === 1)) return;
          const br = new THREE.Mesh(new THREE.BoxGeometry(braceL, bT, bT), mainMat);
          br.position.set(px + dir * braceL*0.46, patY + H - braceL*0.48, pz);
          br.rotation.z = dir * Math.PI / 4;
          br.castShadow = true; pGroup.add(br);
        });
        if (state.mount !== 'attached') {
          [-1, 1].forEach(dir => {
            if ((pz === -W/2 && dir === -1) || (pz === W/2 && dir === 1)) return;
            const br = new THREE.Mesh(new THREE.BoxGeometry(bT, bT, braceL), mainMat);
            br.position.set(px, patY + H - braceL*0.48, pz + dir * braceL*0.46);
            br.rotation.x = -dir * Math.PI / 4;
            br.castShadow = true; pGroup.add(br);
          });
        }
      });
    });

    // Double main beams along X (at each Z row)
    const ov = state.tail === 'square' ? 0.85 : 1.25;
    const beamH = isTimber ? 0.78 : 0.62;
    const beamT = isTimber ? 0.58 : 0.16;
    const beamY = patY + H - beamH * 0.25;

    zRows.forEach(pz => {
      if (isTimber) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(L + ov*2, beamH, beamT), mainMat);
        b.position.set(0, beamY, pz); b.castShadow = true; pGroup.add(b);
      } else {
        [-postThick/2 - 0.08, postThick/2 + 0.08].forEach(off => {
          const b = new THREE.Mesh(new THREE.BoxGeometry(L + ov*2, beamH, beamT), mainMat);
          b.position.set(0, beamY, pz + off); b.castShadow = true; pGroup.add(b);
        });
      }
    });

    // Rafters along Z (spanning front to back)
    const rafY = beamY + beamH * 0.72;
    const rafH = isTimber ? 0.56 : 0.44;
    const rafT = isTimber ? 0.28 : 0.14;
    const rafSpacing = 1.15;
    const nRaf = Math.max(5, Math.round((L + 1.0) / rafSpacing) + 1);
    const zBack = state.mount === 'attached' ? -W/2 : -W/2 - ov;
    const zFront = W/2 + ov;
    const rafLen = zFront - zBack;
    const rafCenterZ = (zBack + zFront) / 2;

    for (let i = 0; i < nRaf; i++) {
      const rx = -(L + 0.6)/2 + (i / (nRaf - 1)) * (L + 0.6);
      const raf = new THREE.Mesh(new THREE.BoxGeometry(rafT, rafH, rafLen), mainMat);
      raf.position.set(rx, rafY, rafCenterZ);
      raf.castShadow = true; raf.receiveShadow = true;
      pGroup.add(raf);
      // Decorative end-cut accent for scroll/bevel
      if (state.tail !== 'square') {
        const tip = new THREE.Mesh(new THREE.BoxGeometry(rafT * 0.96, rafH * 0.52, 0.35), mainMat);
        tip.position.set(rx, rafY + rafH * 0.22, zFront + 0.14);
        pGroup.add(tip);
        if (state.mount !== 'attached') {
          const tipB = tip.clone(); tipB.position.z = zBack - 0.14; pGroup.add(tipB);
        }
      }
    }

    // Top shade slats / purlins OR Standing-seam Metal Roof
    const slatY = rafY + rafH/2 + 0.1;
    if (state.shade === 'metal' || m.forceMetalRoof) {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(L + ov*1.8, 0.14, rafLen + 0.2), roofMetalMat);
      roof.position.set(0, slatY + 0.14, rafCenterZ);
      roof.rotation.x = 0.035;
      roof.castShadow = true; roof.receiveShadow = true;
      pGroup.add(roof);
      // Ribs on metal roof
      for (let rx = -L/2 - 0.6; rx <= L/2 + 0.6; rx += 1.0) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, rafLen + 0.2), roofMetalMat);
        rib.position.set(rx, slatY + 0.23, rafCenterZ); rib.rotation.x = 0.035; pGroup.add(rib);
      }
    } else if (state.shade === 'solar' || m.solarReady) {
      // Solar panels rack on top!
      const pMat = new THREE.MeshStandardMaterial({ color: 0x111C33, roughness: 0.18, metalness: 0.65 });
      const cols = Math.max(2, Math.floor(L / 3.2));
      const rows = Math.max(2, Math.floor(W / 4.2));
      const pw = (L - 0.8) / cols - 0.18;
      const pd = (W - 0.8) / rows - 0.18;
      for (let c=0; c<cols; c++) for (let r=0; r<rows; r++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.1, pd), pMat);
        sp.position.set(-L/2 + 0.4 + (c+0.5)*(pw+0.18), slatY + 0.22, -W/2 + 0.4 + (r+0.5)*(pd+0.18));
        sp.castShadow = true; pGroup.add(sp);
      }
    } else {
      const slatSpacing = state.shade === 'max' ? 0.38 : 0.68;
      const slatW = state.shade === 'max' ? 0.22 : 0.16;
      const nSlats = Math.max(8, Math.round(rafLen / slatSpacing));
      for (let i = 0; i < nSlats; i++) {
        const sz = zBack + 0.2 + (i / (nSlats - 1)) * (rafLen - 0.4);
        const slat = new THREE.Mesh(new THREE.BoxGeometry(L + ov*1.85, 0.16, slatW), mainMat);
        slat.position.set(0, slatY, sz);
        slat.castShadow = true; slat.receiveShadow = true;
        pGroup.add(slat);
      }
    }

    // Optional Retractable Canopy
    if (state.addons.canopy) {
      const covZ = state.canopyOpen ? W * 0.92 : W * 0.14;
      const waves = state.canopyOpen ? 6 : 2;
      const segZ = covZ / waves;
      for (let i = 0; i < waves; i++) {
        const cz = -W/2 + 0.35 + (i + 0.5) * segZ;
        const drape = new THREE.Mesh(new THREE.BoxGeometry(L - 0.7, 0.06, segZ * 0.96), canopyMat);
        drape.position.set(0, beamY + 0.02 - Math.sin((i%2)*0.5)*0.08, cz);
        drape.castShadow = true; pGroup.add(drape);
      }
    }

    // Optional Privacy Wall (horizontal slats along left side -L/2)
    if (state.addons.privacyWall) {
      const nBars = 14;
      for (let i = 0; i < nBars; i++) {
        const by = patY + 0.65 + (i / (nBars - 1)) * (H - 1.5);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, W - postThick), mainMat);
        bar.position.set(-L/2, by, 0); bar.castShadow = true; pGroup.add(bar);
      }
    }

    // Optional Electrical / Ceiling Fan Package
    if (state.addons.electrical) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 10), metalMat);
      rod.position.set(0, rafY - 0.55, 0); pGroup.add(rod);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.22, 14), metalMat);
      hub.position.set(0, rafY - 1.0, 0); pGroup.add(hub);
      fanBlades = new THREE.Group();
      fanBlades.position.set(0, rafY - 1.0, 0);
      for (let i=0; i<5; i++) {
        const bl = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.04, 0.28), new THREE.MeshStandardMaterial({ color: 0x4A3525, roughness: 0.6 }));
        bl.position.x = 0.95;
        const piv = new THREE.Group(); piv.rotation.y = (i * Math.PI * 2) / 5; piv.add(bl);
        fanBlades.add(piv);
      }
      pGroup.add(fanBlades);
      // Warm light globe
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), new THREE.MeshStandardMaterial({ color: 0xFFF3C4, emissive: 0xFFCC66, emissiveIntensity: 0.7 }));
      bulb.position.set(0, rafY - 1.18, 0); pGroup.add(bulb);
    }

    camState.targetDist = Math.max(21, Math.hypot(W, L) * 1.42);
  }

  // Orbit controls
  let dragging = false, lx = 0, ly = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    camState.targetYaw -= (e.clientX - lx) * 0.008;
    camState.targetPitch = Math.max(0.06, Math.min(1.38, camState.targetPitch + (e.clientY - ly) * 0.006));
    lx = e.clientX; ly = e.clientY;
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    camState.targetDist = Math.max(11, Math.min(54, camState.targetDist + e.deltaY * 0.015));
  }, { passive: false });

  document.querySelectorAll('.cam-btn[data-cam]').forEach(b => b.onclick = () => {
    document.querySelectorAll('.cam-btn[data-cam]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const c = b.dataset.cam;
    if (c === 'iso') { camState.targetYaw = 0.66; camState.targetPitch = 0.32; camState.lookY = 4.0; }
    if (c === 'under') { camState.targetYaw = 0.45; camState.targetPitch = 0.09; camState.targetDist = 14; camState.lookY = 3.8; }
    if (c === 'top') { camState.targetYaw = 0.1; camState.targetPitch = 1.28; camState.lookY = 1.0; }
    if (c === 'front') { camState.targetYaw = 0.0; camState.targetPitch = 0.18; camState.lookY = 3.6; }
  });

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  function animate() {
    requestAnimationFrame(animate);
    camState.yaw += (camState.targetYaw - camState.yaw) * 0.12;
    camState.pitch += (camState.targetPitch - camState.pitch) * 0.12;
    camState.dist += (camState.targetDist - camState.dist) * 0.12;
    camera.position.set(
      Math.sin(camState.yaw) * Math.cos(camState.pitch) * camState.dist,
      Math.sin(camState.pitch) * camState.dist + 1.8,
      Math.cos(camState.yaw) * Math.cos(camState.pitch) * camState.dist
    );
    camera.lookAt(0, camState.lookY, 0);
    if (fanBlades) fanBlades.rotation.y += 0.04;
    renderer.render(scene, camera);
  }

  function updateAll() {
    renderControls();
    renderQuote();
    buildPergola();
  }

  updateSun();
  updateAll();
  animate();
};

/* QuoteCraft Studio — Reusable 3D Shed Configurator Engine (Three.js r128) */
window.initShed3D = function(CFG) {
  const $ = id => document.getElementById(id);
  const fmt = n => '$' + Math.round(n).toLocaleString('en-US');

  // Theme vars
  if (CFG.theme) {
    const r = document.documentElement.style;
    if (CFG.theme.brand) r.setProperty('--brand', CFG.theme.brand);
    if (CFG.theme.brand2) r.setProperty('--brand-2', CFG.theme.brand2);
    if (CFG.theme.accent) r.setProperty('--accent', CFG.theme.accent);
  }

  // Render Shell
  document.body.innerHTML = `
  <div class="proto-bar">
    <div><b>UNOFFICIAL CONCEPT PROTOTYPE</b> — Built with ${CFG.company}'s published pricing by <a href="https://janik4321sdfa.github.io/quotecraft-studio/" target="_blank">QuoteCraft Studio</a>. Not affiliated with ${CFG.company}.</div>
    <div>Embeds on any site · Zero monthly fees · <a href="https://janik4321sdfa.github.io/quotecraft-studio/" target="_blank">Learn more</a></div>
  </div>
  <header class="topbar">
    <div class="brand-wrap">
      <div class="brand-mark">${CFG.mark || CFG.company.slice(0,2).toUpperCase()}</div>
      <div>
        <div class="brand-title">${CFG.company} <span style="font-weight:500;color:var(--muted);font-size:14px">· 3D Custom Shed Configurator</span></div>
        <div class="brand-sub">${CFG.subtitle}</div>
      </div>
    </div>
    <div class="top-badges">
      ${(CFG.badges || ['Instant 3D Preview', 'Published Pricing', 'No Account Needed']).map((b,i) => `<span class="pill ${i===1?'amber':''}">${b}</span>`).join('')}
    </div>
  </header>

  <main class="app">
    <section class="stage-card">
      <div class="viewport-wrap">
        <canvas id="canvas3d"></canvas>
        <div class="vp-hud-top">
          <div class="vp-badge">
            <span class="dim" id="hudDim">10' × 12'</span>
            <span id="hudStyle">—</span>
          </div>
          <div class="cam-btns">
            <button class="cam-btn active" data-cam="iso">3/4 View</button>
            <button class="cam-btn" data-cam="front">Front</button>
            <button class="cam-btn" data-cam="side">Side</button>
            <button class="cam-btn" data-cam="back">Back</button>
            <button class="cam-btn" id="btnToggleDoors">Open Doors</button>
            <button class="cam-btn" id="btnToggleXray">Inside View</button>
          </div>
        </div>
        <div class="vp-hud-bottom">
          <div class="vp-hint">Drag to rotate 360° · Scroll to zoom · Click <b>Open Doors</b> or <b>Inside View</b></div>
          <div class="sun-bar">
            <span>Sun</span>
            <input type="range" id="sunSlider" min="8" max="18" step="0.25" value="13.5">
            <span class="time-lbl" id="sunLbl">1:30 PM</span>
          </div>
        </div>
      </div>

      <div class="config-tabs">
        <button class="tab-btn active" data-tab="style">1. Style & Size</button>
        <button class="tab-btn" data-tab="exterior">2. Siding & Colors</button>
        <button class="tab-btn" data-tab="features">3. Windows & Doors</button>
        <button class="tab-btn" data-tab="site">4. Interior & Site</button>
      </div>

      <div class="tab-panel active" id="tab-style">
        ${CFG.styles.length > 1 ? `
        <div class="sec-block">
          <div class="sec-label">${CFG.styleLabel || 'Building Style / Roof Profile'}</div>
          <div class="card-grid ${CFG.styles.length>=4?'cols-4':''}" id="styleCards"></div>
        </div>` : ''}
        ${CFG.editions && CFG.editions.length > 1 ? `
        <div class="sec-block">
          <div class="sec-label">${CFG.editionLabel || 'Edition / Package'}</div>
          <div class="card-grid cols-2" id="editionCards"></div>
        </div>` : ''}
        <div class="sec-block">
          <div class="sec-label">Footprint Dimensions (Width × Length)</div>
          <div class="dim-row">
            <div><div style="font-size:12px;color:var(--muted);margin-bottom:6px">Width (ft)</div><div class="chip-row" id="widthChips"></div></div>
            <div><div style="font-size:12px;color:var(--muted);margin-bottom:6px">Length (ft)</div><div class="chip-row" id="lengthChips"></div></div>
          </div>
        </div>
        ${CFG.wallHeights && CFG.wallHeights.length > 1 ? `
        <div class="sec-block">
          <div class="sec-label">Sidewall Height</div>
          <div class="chip-row" id="wallChips"></div>
        </div>` : ''}
        <div id="permitNotice"></div>
      </div>

      <div class="tab-panel" id="tab-exterior">
        ${CFG.sidings.length > 1 ? `
        <div class="sec-block">
          <div class="sec-label">Exterior Siding Material</div>
          <div class="card-grid ${CFG.sidings.length>=4?'cols-4':CFG.sidings.length===2?'cols-2':''}" id="sidingCards"></div>
        </div>` : ''}
        <div class="sec-block">
          <div class="sec-label">Siding / Body Color</div>
          <div class="swatch-row" id="sidingSwatches"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Trim & Corner Boards</div>
          <div class="swatch-row" id="trimSwatches"></div>
        </div>
        <div class="sec-block">
          <div class="sec-label">Roof Shingles / Metal</div>
          <div class="swatch-row" id="roofSwatches"></div>
        </div>
      </div>

      <div class="tab-panel" id="tab-features">
        <div class="sec-block">
          <div class="sec-label">Windows, Doors & Exterior Upgrades</div>
          <div class="addon-list" id="featureAddons"></div>
        </div>
      </div>

      <div class="tab-panel" id="tab-site">
        <div class="sec-block">
          <div class="sec-label">Interior Storage, Ramps & Site Services</div>
          <div class="addon-list" id="siteAddons"></div>
          ${CFG.promo ? `
          <div class="notice-box green" style="display:flex;justify-content:space-between;align-items:center;gap:12px">
            <div><b>${CFG.promo.title}</b><br>${CFG.promo.desc}</div>
            <label class="switch"><input type="checkbox" id="promoToggle" checked><span class="slider-sw"></span></label>
          </div>` : ''}
          ${CFG.demoService ? `
          <div class="range-box">
            <div class="range-top">
              <span>${CFG.demoService.label}</span>
              <span id="demoFeeLbl" style="color:var(--brand)">Not needed ($0)</span>
            </div>
            <input type="range" id="demoSlider" min="0" max="240" step="16" value="0">
            <div style="font-size:11.5px;color:var(--muted);margin-top:4px">${CFG.demoService.note}</div>
          </div>` : ''}
        </div>
      </div>
    </section>

    <aside class="quote-card">
      <div class="q-head">
        <div>
          <div class="q-title">Instant Build Estimate</div>
          <div class="q-sub" id="qModelLine">—</div>
        </div>
        <span class="pill" id="qSqft">120 sq ft</span>
      </div>

      <div class="q-total-box">
        <div class="q-total-lbl">Estimated Total</div>
        <div class="q-total-val" id="qTotal">$0</div>
        <div class="q-total-note">
          <span id="qFinanceLine">${CFG.financeNote || 'Includes on-site installation'}</span>
          <span id="qPriceSource">${CFG.sourceNote || 'Published rates'}</span>
        </div>
      </div>

      <div class="specs-mini">
        <div><span>Building Style</span><b id="spStyle">—</b></div>
        <div><span>Siding & Walls</span><b id="spSiding">—</b></div>
        <div><span>Peak Height</span><b id="spPeak">—</b></div>
        <div><span>Included</span><b id="spIncluded">${CFG.includedShort || 'On-site build'}</b></div>
      </div>

      <div class="line-items" id="lineItems"></div>

      <button class="btn-primary" id="btnOpenLead">Lock In This 3D Design & Request Quote</button>
      <div class="btn-row">
        <button class="btn-sec" id="btnPrint">Print / Save PDF</button>
        <button class="btn-sec" id="btnReset">Reset Design</button>
      </div>

      <div class="lead-form" id="leadForm">
        <h4>Send This 3D Configuration to ${CFG.company}</h4>
        <div class="field"><label>Your Name</label><input id="lfName" placeholder="e.g. Sarah Miller"></div>
        <div class="field"><label>Phone or Email</label><input id="lfContact" placeholder="(555) 234-5678 or email"></div>
        <div class="field"><label>City / ZIP & Site Notes</label><input id="lfZip" placeholder="e.g. Yard access, desired build date"></div>
        <button class="btn-primary" id="btnSubmitLead" style="background:var(--brand)">Preview Lead Email Sent to Builder</button>
        <div class="lead-preview" id="leadPreview">
          <b>Instant Lead Payload (Demo Mode)</b> — When installed on ${CFG.domain}, this spec sheet + 3D snapshot goes straight to your inbox/CRM.
          <pre id="leadPayload"></pre>
        </div>
      </div>

      <details class="owner-panel">
        <summary>For the ${CFG.company} team: Live Price Adjustment</summary>
        <div class="owner-note">Adjust base markup % or individual add-on rates live below. The production version syncs from a single JSON or Google Sheet.</div>
        <div class="owner-grid">
          <label>Base Multiplier (%)<input type="number" id="owMult" value="100" step="1"></label>
          <label>Extra Window ($)<input type="number" id="owWin" value="${CFG.defaultPrices?.extraWindow ?? 140}" step="10"></label>
          <label>Ramp ($)<input type="number" id="owRamp" value="${CFG.defaultPrices?.ramp ?? 180}" step="10"></label>
          <label>Loft ($/lin ft)<input type="number" id="owLoft" value="${CFG.defaultPrices?.loftPerFt ?? 15}" step="1"></label>
        </div>
      </details>
    </aside>
  </main>

  <footer class="footer-legal">
    <div>Unofficial concept prototype prepared for ${CFG.company} (${CFG.location}) · Source: ${CFG.sourceUrl}</div>
    <div>Built by <a href="https://janik4321sdfa.github.io/quotecraft-studio/" style="color:var(--brand)">QuoteCraft Studio</a> — 3D Product Configurators ($1,490 one-time, $0/mo)</div>
  </footer>`;

  // State
  const def = CFG.defaults || {};
  const state = {
    style: def.style || CFG.styles[0].id,
    edition: def.edition || (CFG.editions ? CFG.editions[0].id : 'std'),
    siding: def.siding || CFG.sidings[0].id,
    w: def.w || 10,
    l: def.l || 12,
    wallH: def.wallH || (CFG.wallHeights ? CFG.wallHeights[0].ft : 7),
    sidingColor: CFG.sidingColors[def.sidingColorIdx || 0].hex,
    sidingColorName: CFG.sidingColors[def.sidingColorIdx || 0].name,
    sidingColorCost: CFG.sidingColors[def.sidingColorIdx || 0].customPaint ? true : false,
    trimColor: CFG.trimColors[0].hex,
    trimColorName: CFG.trimColors[0].name,
    roofColor: CFG.roofColors[0].hex,
    roofColorName: CFG.roofColors[0].name,
    roofMetal: CFG.roofColors[0].metal || false,
    addons: {},
    promoOn: !!CFG.promo,
    demoSqft: 0,
    doorsOpen: false,
    xray: false,
    sunHour: 13.5,
    ownerMult: 1.0,
    ownerWin: CFG.defaultPrices?.extraWindow ?? 140,
    ownerRamp: CFG.defaultPrices?.ramp ?? 180,
    ownerLoft: CFG.defaultPrices?.loftPerFt ?? 15,
  };
  for (const a of [...CFG.featureAddons, ...CFG.siteAddons]) {
    state.addons[a.id] = a.defaultVal || (a.type === 'stepper' ? 0 : false);
  }

  function getAvailableSizes() {
    const map = CFG.getSizeMap(state);
    return Object.keys(map).map(k => {
      const [w, l] = k.split('x').map(Number);
      return { key: k, w, l, price: map[k] };
    });
  }

  function ensureValidSize() {
    const sizes = getAvailableSizes();
    if (!sizes.length) return;
    if (!sizes.some(s => s.w === state.w && s.l === state.l)) {
      const sameW = sizes.filter(s => s.w === state.w);
      const pick = sameW.length ? sameW[0] : sizes[Math.min(sizes.length-1, Math.floor(sizes.length/3))];
      state.w = pick.w; state.l = pick.l;
    }
  }

  function computeQuote() {
    ensureValidSize();
    const map = CFG.getSizeMap(state);
    const key = `${state.w}x${state.l}`;
    const rawBase = map[key] || 4500;
    const base = Math.round(rawBase * state.ownerMult);
    const sqft = state.w * state.l;
    const styleObj = CFG.styles.find(s => s.id === state.style);
    const sidObj = CFG.sidings.find(s => s.id === state.siding);
    const edObj = CFG.editions ? CFG.editions.find(e => e.id === state.edition) : null;

    const items = [{
      k: `${state.w}' × ${state.l}' ${edObj ? edObj.name + ' ' : ''}${styleObj.name}`,
      sub: `${sidObj.name} · ${state.wallH}' sidewalls · ${state.sidingColorName}`,
      v: base
    }];

    // Wall height upgrade
    if (CFG.wallHeights) {
      const wh = CFG.wallHeights.find(h => h.ft === state.wallH);
      if (wh && wh.ratePerSqft > 0) {
        items.push({ k: `${wh.ft}' Tall Sidewall Upgrade`, sub: `$${wh.ratePerSqft}/sq ft × ${sqft} sq ft`, v: Math.round(wh.ratePerSqft * sqft) });
      } else if (wh && wh.flat > 0) {
        items.push({ k: `${wh.ft}' Tall Sidewall Upgrade`, sub: 'Extra headroom', v: wh.flat });
      }
    }

    // Custom paint upgrade if color marked customPaint
    if (CFG.customPaintRule && state.sidingColorCost) {
      const cp = Math.max(CFG.customPaintRule.min || 250, Math.round(sqft * CFG.customPaintRule.perSqft));
      items.push({ k: `Custom Paint (${state.sidingColorName})`, sub: `$${CFG.customPaintRule.perSqft}/sq ft (min $${CFG.customPaintRule.min})`, v: cp });
    }

    // Metal roof upgrade
    if (state.roofMetal && CFG.metalRoofPerSqft) {
      items.push({ k: `Standing-Seam Metal Roof`, sub: `${state.roofColorName} · +$${CFG.metalRoofPerSqft}/sq ft`, v: Math.round(sqft * CFG.metalRoofPerSqft) });
    }

    // Addons
    for (const a of [...CFG.featureAddons, ...CFG.siteAddons]) {
      const val = state.addons[a.id];
      if (!val) continue;
      let cost = 0;
      let label = a.name;
      let sub = a.sub || '';
      if (a.id === 'extraWindows') {
        cost = val * state.ownerWin;
        label = `${val}× ${a.name}`;
        sub = `${fmt(state.ownerWin)} each`;
      } else if (a.id === 'ramp') {
        cost = state.ownerRamp;
      } else if (a.id === 'loft') {
        cost = Math.round(state.w * state.ownerLoft);
        sub = `${state.w}' wide × ${fmt(state.ownerLoft)}/lin ft`;
      } else if (a.id === 'workbench') {
        cost = Math.round(state.w * (a.perLinFt || 12));
        sub = `${state.w}' wide × $${a.perLinFt || 12}/lin ft`;
      } else if (a.type === 'stepper') {
        cost = val * (a.price || 0);
        label = `${val}× ${a.name}`;
        sub = a.price ? `${fmt(a.price)} each` : 'Quoted on confirmation';
      } else {
        cost = a.perSqft ? Math.round(sqft * a.perSqft) : (a.price || 0);
      }
      items.push({ k: label, sub, v: cost, unpriced: a.unpriced });
    }

    // Demo service
    if (CFG.demoService && state.demoSqft > 0) {
      const df = Math.max(CFG.demoService.min, Math.round(state.demoSqft * CFG.demoService.perSqft));
      items.push({ k: `Old Shed Demo & Haul (${state.demoSqft} sq ft)`, sub: `$${CFG.demoService.perSqft}/sq ft (min $${CFG.demoService.min})`, v: df });
    }

    let total = items.reduce((s, x) => s + (x.v || 0), 0);

    // Promo discount
    if (CFG.promo && state.promoOn) {
      const pct = CFG.promo.getPct(state);
      if (pct > 0) {
        const disc = Math.round(base * pct / 100);
        items.push({ k: `${CFG.promo.title} (-${pct}%)`, sub: `Applied to base shed price`, v: -disc, disc: true });
        total -= disc;
      }
    }
    return { items, total, sqft, base, styleObj, sidObj, edObj };
  }

  // UI Builders
  function renderStyleEditionSiding() {
    if ($('styleCards')) {
      $('styleCards').innerHTML = CFG.styles.map(s => `
        <button class="opt-card ${state.style===s.id?'selected':''}" data-style="${s.id}">
          <div class="t">${s.name}</div>
          <div class="s">${s.sub}</div>
          ${s.tag ? `<div class="p">${s.tag}</div>` : ''}
        </button>`).join('');
      $('styleCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => {
        state.style = b.dataset.style; ensureValidSize(); updateAll();
      });
    }
    if ($('editionCards') && CFG.editions) {
      $('editionCards').innerHTML = CFG.editions.map(e => `
        <button class="opt-card ${state.edition===e.id?'selected':''}" data-ed="${e.id}">
          <div class="t">${e.name}</div>
          <div class="s">${e.sub}</div>
          <div class="p">${e.tag || ''}</div>
        </button>`).join('');
      $('editionCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => {
        state.edition = b.dataset.ed;
        const edObj = CFG.editions.find(x => x.id === state.edition);
        if (edObj && edObj.forceWallH) state.wallH = edObj.forceWallH;
        ensureValidSize(); updateAll();
      });
    }
    if ($('sidingCards')) {
      $('sidingCards').innerHTML = CFG.sidings.map(s => `
        <button class="opt-card ${state.siding===s.id?'selected':''}" data-sid="${s.id}">
          <div class="t">${s.name}</div>
          <div class="s">${s.sub}</div>
          <div class="p">${s.tag || ''}</div>
        </button>`).join('');
      $('sidingCards').querySelectorAll('.opt-card').forEach(b => b.onclick = () => {
        state.siding = b.dataset.sid; ensureValidSize(); updateAll();
      });
    }
  }

  function renderDims() {
    const sizes = getAvailableSizes();
    const widths = [...new Set(sizes.map(s => s.w))].sort((a,b)=>a-b);
    const lengths = [...new Set(sizes.filter(s => s.w === state.w).map(s => s.l))].sort((a,b)=>a-b);
    $('widthChips').innerHTML = widths.map(w => `<button class="chip ${w===state.w?'selected':''}" data-w="${w}">${w}'</button>`).join('');
    $('lengthChips').innerHTML = lengths.map(l => `<button class="chip ${l===state.l?'selected':''}" data-l="${l}">${l}'</button>`).join('');
    $('widthChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.w = +b.dataset.w; ensureValidSize(); updateAll(); });
    $('lengthChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.l = +b.dataset.l; updateAll(); });

    if ($('wallChips') && CFG.wallHeights) {
      $('wallChips').innerHTML = CFG.wallHeights.map(h => `
        <button class="chip ${h.ft===state.wallH?'selected':''}" data-wh="${h.ft}">${h.label}</button>`).join('');
      $('wallChips').querySelectorAll('.chip').forEach(b => b.onclick = () => { state.wallH = +b.dataset.wh; updateAll(); });
    }
  }

  function renderSwatches() {
    $('sidingSwatches').innerHTML = CFG.sidingColors.map(c => `
      <button class="swatch ${state.sidingColor===c.hex?'selected':''}" data-hex="${c.hex}" data-name="${c.name}" data-cp="${c.customPaint?1:0}">
        <span class="dot" style="background:${c.hex}"></span>${c.name}${c.customPaint?' *':''}
      </button>`).join('');
    $('sidingSwatches').querySelectorAll('.swatch').forEach(b => b.onclick = () => {
      state.sidingColor = b.dataset.hex; state.sidingColorName = b.dataset.name; state.sidingColorCost = b.dataset.cp === '1'; updateAll();
    });

    $('trimSwatches').innerHTML = CFG.trimColors.map(c => `
      <button class="swatch ${state.trimColor===c.hex?'selected':''}" data-hex="${c.hex}" data-name="${c.name}">
        <span class="dot" style="background:${c.hex}"></span>${c.name}
      </button>`).join('');
    $('trimSwatches').querySelectorAll('.swatch').forEach(b => b.onclick = () => {
      state.trimColor = b.dataset.hex; state.trimColorName = b.dataset.name; updateAll();
    });

    $('roofSwatches').innerHTML = CFG.roofColors.map(c => `
      <button class="swatch ${state.roofColor===c.hex&&state.roofColorName===c.name?'selected':''}" data-hex="${c.hex}" data-name="${c.name}" data-m="${c.metal?1:0}">
        <span class="dot" style="background:${c.hex}"></span>${c.name}
      </button>`).join('');
    $('roofSwatches').querySelectorAll('.swatch').forEach(b => b.onclick = () => {
      state.roofColor = b.dataset.hex; state.roofColorName = b.dataset.name; state.roofMetal = b.dataset.m === '1'; updateAll();
    });
  }

  function renderAddonsList(containerId, list) {
    $(containerId).innerHTML = list.map(a => {
      const val = state.addons[a.id];
      const active = !!val;
      let priceTxt = a.priceLabel || (a.unpriced ? 'Est. on confirmation' : (a.price ? '+' + fmt(a.price) : 'Included'));
      if (a.id === 'extraWindows') priceTxt = `+${fmt(state.ownerWin)} each`;
      if (a.id === 'ramp') priceTxt = `+${fmt(state.ownerRamp)}`;
      if (a.id === 'loft') priceTxt = `+${fmt(state.w * state.ownerLoft)} ($${state.ownerLoft}/lin ft)`;
      if (a.id === 'workbench') priceTxt = `+${fmt(state.w * (a.perLinFt||12))} ($${a.perLinFt||12}/lin ft)`;
      return `
      <div class="addon-row ${active?'active':''}">
        <div class="addon-info">
          <div class="an">${a.name}</div>
          <div class="ad">${a.desc}</div>
          <div class="ap">${priceTxt}</div>
        </div>
        ${a.type === 'stepper' ? `
          <div class="stepper">
            <button class="step-btn" data-id="${a.id}" data-d="-1">−</button>
            <span class="step-val">${val}</span>
            <button class="step-btn" data-id="${a.id}" data-d="1">+</button>
          </div>` : `
          <label class="switch">
            <input type="checkbox" data-id="${a.id}" ${val?'checked':''}>
            <span class="slider-sw"></span>
          </label>`}
      </div>`;
    }).join('');
    $(containerId).querySelectorAll('.step-btn').forEach(b => b.onclick = () => {
      const a = list.find(x => x.id === b.dataset.id);
      state.addons[a.id] = Math.max(0, Math.min(a.max || 4, (state.addons[a.id]||0) + (+b.dataset.d)));
      updateAll();
    });
    $(containerId).querySelectorAll('input[type=checkbox]').forEach(cb => cb.onchange = () => {
      state.addons[cb.dataset.id] = cb.checked; updateAll();
    });
  }

  function renderQuote() {
    const q = computeQuote();
    $('hudDim').textContent = `${state.w}' × ${state.l}'`;
    $('hudStyle').textContent = `${q.styleObj.name} · ${q.sidObj.name}`;
    $('qModelLine').textContent = `${state.w}'×${state.l}' ${q.edObj ? q.edObj.name + ' · ' : ''}${q.styleObj.name}`;
    $('qSqft').textContent = `${q.sqft} sq ft`;
    $('qTotal').textContent = fmt(q.total);

    if (CFG.financeRate) {
      const mo = Math.round(q.total * CFG.financeRate);
      $('qFinanceLine').textContent = `Est. from ~${fmt(mo)}/mo with financing`;
    }
    const peak = +(state.wallH + (state.w/2) * (q.styleObj.pitchRatio || 0.5)).toFixed(1);
    $('spStyle').textContent = q.styleObj.name;
    $('spSiding').textContent = `${q.sidObj.name} (${state.wallH}' walls)`;
    $('spPeak').textContent = `~${peak} ft peak`;

    $('lineItems').innerHTML = q.items.map(it => `
      <div class="li">
        <div class="k">${it.k}${it.sub?`<small>${it.sub}</small>`:''}</div>
        <div class="v ${it.disc?'disc':''}">${it.unpriced ? 'Quote' : (it.v < 0 ? '−' + fmt(-it.v) : fmt(it.v))}</div>
      </div>`).join('');

    if (CFG.getPermitNote) {
      const note = CFG.getPermitNote(state);
      $('permitNotice').innerHTML = note ? `<div class="notice-box">${note}</div>` : '';
    }
    if ($('demoFeeLbl') && CFG.demoService) {
      $('demoFeeLbl').textContent = state.demoSqft > 0 ? `${state.demoSqft} sq ft (${fmt(Math.max(CFG.demoService.min, state.demoSqft*CFG.demoService.perSqft))})` : 'Not needed ($0)';
    }
  }

  // Tabs & controls
  document.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => {
    document.querySelectorAll('.tab-btn').forEach(x => x.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    $('tab-' + b.dataset.tab).classList.add('active');
  });
  $('btnOpenLead').onclick = () => $('leadForm').classList.toggle('open');
  $('btnPrint').onclick = () => window.print();
  $('btnReset').onclick = () => location.reload();
  $('btnSubmitLead').onclick = () => {
    const q = computeQuote();
    const lines = [
      `TO: ${CFG.company} (${CFG.email})`,
      `CUSTOMER: ${$('lfName').value || 'Prospective Buyer'} | ${$('lfContact').value || '(contact provided)'}`,
      `LOCATION / NOTES: ${$('lfZip').value || 'Not specified'}`,
      `-----------------------------------------`,
      `DESIGN: ${state.w}' x ${state.l}' (${q.sqft} sq ft) ${q.styleObj.name}`,
      `SIDING: ${q.sidObj.name} — ${state.sidingColorName} | Trim: ${state.trimColorName}`,
      `ROOF: ${state.roofColorName} | Sidewall Height: ${state.wallH}'`,
      `ITEMS:`,
      ...q.items.map(i => `  - ${i.k}: ${i.unpriced ? 'Confirm on quote' : fmt(i.v)}`),
      `ESTIMATED TOTAL: ${fmt(q.total)}`
    ];
    $('leadPayload').textContent = lines.join('\n');
    $('leadPreview').style.display = 'block';
  };
  if ($('promoToggle')) $('promoToggle').onchange = e => { state.promoOn = e.target.checked; updateAll(); };
  if ($('demoSlider')) $('demoSlider').oninput = e => { state.demoSqft = +e.target.value; updateAll(); };
  $('owMult').oninput = e => { state.ownerMult = Math.max(0.5, (+e.target.value||100)/100); renderQuote(); };
  $('owWin').oninput = e => { state.ownerWin = Math.max(0, +e.target.value||0); renderAddonsList('featureAddons', CFG.featureAddons); renderQuote(); };
  $('owRamp').oninput = e => { state.ownerRamp = Math.max(0, +e.target.value||0); renderAddonsList('siteAddons', CFG.siteAddons); renderQuote(); };
  $('owLoft').oninput = e => { state.ownerLoft = Math.max(0, +e.target.value||0); renderAddonsList('siteAddons', CFG.siteAddons); renderQuote(); };

  // ========= THREE.JS 3D ENGINE =========
  const canvas = $('canvas3d');
  const wrap = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1.6, 0.2, 200);
  const camState = { yaw: 0.62, pitch: 0.29, dist: 24, targetYaw: 0.62, targetPitch: 0.29, targetDist: 24 };

  const hemi = new THREE.HemisphereLight(0xE8F4FF, 0x5B7B4C, 0.72);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xFFF6E5, 1.15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 70;
  const d = 18;
  sun.shadow.camera.left = -d; sun.shadow.camera.right = d; sun.shadow.camera.top = d; sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xBBD7F5, 0.35);
  fill.position.set(-14, 10, -12);
  scene.add(fill);

  function updateSun() {
    const t = (state.sunHour - 6) / 12; // 0..1
    const az = (t - 0.5) * Math.PI * 1.15;
    const el = Math.max(0.22, Math.sin(t * Math.PI) * 1.15);
    const R = 28;
    sun.position.set(Math.sin(az)*Math.cos(el)*R, Math.sin(el)*R, Math.cos(az)*Math.cos(el)*R);
    const warm = Math.abs(t - 0.5) > 0.32 ? 0xFFD2A6 : 0xFFF7E8;
    sun.color.setHex(warm);
    const hr = Math.floor(state.sunHour);
    const mn = Math.round((state.sunHour - hr) * 60);
    const ap = hr >= 12 ? 'PM' : 'AM';
    const h12 = hr > 12 ? hr - 12 : (hr === 0 ? 12 : hr);
    $('sunLbl').textContent = `${h12}:${mn.toString().padStart(2,'0')} ${ap}`;
  }
  $('sunSlider').oninput = e => { state.sunHour = +e.target.value; updateSun(); };

  // Ground & lawn
  const groundGroup = new THREE.Group();
  scene.add(groundGroup);
  const lawn = new THREE.Mesh(
    new THREE.CircleGeometry(36, 48),
    new THREE.MeshStandardMaterial({ color: 0x7FA86A, roughness: 0.96 })
  );
  lawn.rotation.x = -Math.PI/2;
  lawn.receiveShadow = true;
  groundGroup.add(lawn);

  // Subtle decorative shrubs in background
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x4E7A40, roughness: 0.9 });
  [[-12, -10, 1.3], [-10.5, -11.2, 0.95], [13, -9, 1.2], [11.5, -10.8, 0.85]].forEach(([x,z,r]) => {
    const sh = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), shrubMat);
    sh.position.set(x, r*0.6, z); sh.scale.y = 0.78; sh.castShadow = true; sh.receiveShadow = true;
    groundGroup.add(sh);
  });

  // Procedural siding & shingle bump textures
  function makeSidingTex(kind) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0,0,256,256);
    if (kind === 'vinyl') {
      for (let y=0; y<256; y+=22) {
        const g = ctx.createLinearGradient(0,y,0,y+22);
        g.addColorStop(0,'#f2f2f2'); g.addColorStop(0.85,'#cccccc'); g.addColorStop(1,'#888888');
        ctx.fillStyle = g; ctx.fillRect(0,y,256,22);
      }
    } else if (kind === 'shakes') {
      for (let y=0; y<256; y+=28) {
        ctx.fillStyle = '#999'; ctx.fillRect(0,y+26,256,2);
        for (let x=(y%56?16:0); x<256; x+=34) {
          ctx.fillStyle = `rgb(${205+(x%25)},${205+(x%25)},${205+(x%25)})`;
          ctx.fillRect(x,y,32,26);
          ctx.fillStyle = '#888'; ctx.fillRect(x+32,y,2,26);
        }
      }
    } else if (kind === 'pine') {
      for (let y=0; y<256; y+=18) {
        ctx.fillStyle = `rgb(${212+(y%18)},${208+(y%14)},${198+(y%12)})`;
        ctx.fillRect(0,y,256,16);
        ctx.fillStyle = '#8a7f70'; ctx.fillRect(0,y+16,256,2);
      }
    } else {
      // vertical smartside grooves
      for (let x=0; x<256; x+=32) {
        ctx.fillStyle = '#dfdfdf'; ctx.fillRect(x,0,30,256);
        ctx.fillStyle = '#8a8a8a'; ctx.fillRect(x+30,0,2,256);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3,2);
    return tex;
  }
  const sidingTextures = {
    smartside: makeSidingTex('smartside'),
    vinyl: makeSidingTex('vinyl'),
    shakes: makeSidingTex('shakes'),
    pine: makeSidingTex('pine')
  };

  function makeRoofTex(metal) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c8c8c8'; ctx.fillRect(0,0,256,256);
    if (metal) {
      for (let x=0; x<256; x+=28) {
        ctx.fillStyle = '#dcdcdc'; ctx.fillRect(x,0,24,256);
        ctx.fillStyle = '#777'; ctx.fillRect(x+24,0,4,256);
      }
    } else {
      for (let y=0; y<256; y+=18) {
        for (let x=(y%36?18:0); x<256; x+=40) {
          const v = 180 + ((x*7+y*3)%35);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(x,y,38,16);
        }
        ctx.fillStyle = '#6e6e6e'; ctx.fillRect(0,y+16,256,2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(4,3);
    return tex;
  }
  const roofTexShingle = makeRoofTex(false);
  const roofTexMetal = makeRoofTex(true);

  let shedGroup = new THREE.Group();
  scene.add(shedGroup);
  let doorPivots = [];

  function buildShed() {
    scene.remove(shedGroup);
    shedGroup = new THREE.Group();
    scene.add(shedGroup);
    doorPivots = [];

    const W = state.w * 0.85; // scene units (1 unit ~ 1.18 ft)
    const L = state.l * 0.85;
    const H = state.wallH * 0.82;
    const baseY = 0.45;
    const styleObj = CFG.styles.find(s => s.id === state.style) || CFG.styles[0];
    const shape = styleObj.roofShape || 'gable';
    const pitch = styleObj.pitchRatio || 0.48;
    const wallOp = state.xray ? 0.28 : 1.0;

    const sidingTex = sidingTextures[state.siding] || sidingTextures.smartside;
    const wallMat = new THREE.MeshStandardMaterial({
      color: state.sidingColor, map: sidingTex, roughness: 0.78,
      transparent: state.xray, opacity: wallOp
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: state.trimColor, roughness: 0.5 });
    const roofMat = new THREE.MeshStandardMaterial({
      color: state.roofColor,
      map: state.roofMetal ? roofTexMetal : roofTexShingle,
      roughness: state.roofMetal ? 0.35 : 0.85,
      metalness: state.roofMetal ? 0.35 : 0.05,
      transparent: state.xray, opacity: state.xray ? 0.22 : 1.0
    });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xC69C6D, roughness: 0.88 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x8B6540, roughness: 0.85 });
    const gravelMat = new THREE.MeshStandardMaterial({ color: 0xA8A69E, roughness: 0.96 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x89B5D9, roughness: 0.12, metalness: 0.25 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.35, metalness: 0.7 });

    // Gravel pad & concrete blocks
    const pad = new THREE.Mesh(new THREE.BoxGeometry(W + 1.8, 0.14, L + 1.8), gravelMat);
    pad.position.y = 0.07; pad.receiveShadow = true;
    shedGroup.add(pad);

    const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(W + 0.06, 0.34, L + 0.06), darkWoodMat);
    floorMesh.position.y = 0.28; floorMesh.castShadow = true; floorMesh.receiveShadow = true;
    shedGroup.add(floorMesh);

    // Interior floor plywood
    const ply = new THREE.Mesh(new THREE.BoxGeometry(W - 0.24, 0.06, L - 0.24), woodMat);
    ply.position.y = baseY + 0.03; ply.receiveShadow = true;
    shedGroup.add(ply);

    // Interior Loft & Workbench (always visible through open doors / Inside View)
    if (state.addons.loft) {
      const loftD = Math.min(2.6, L * 0.28);
      const loft = new THREE.Mesh(new THREE.BoxGeometry(W - 0.3, 0.14, loftD), woodMat);
      loft.position.set(0, baseY + H - 0.65, -L/2 + loftD/2 + 0.15);
      loft.castShadow = true; shedGroup.add(loft);
    }
    if (state.addons.workbench) {
      const wb = new THREE.Mesh(new THREE.BoxGeometry(W - 0.36, 0.14, 1.7), woodMat);
      wb.position.set(0, baseY + 2.6, -L/2 + 1.0);
      wb.castShadow = true; shedGroup.add(wb);
      [-W/2+0.4, 0, W/2-0.4].forEach(lx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.55, 0.14), darkWoodMat);
        leg.position.set(lx, baseY + 1.3, -L/2 + 1.7);
        shedGroup.add(leg);
      });
    }

    // Main walls (hollow 4 walls so interior is real!)
    const wt = 0.16;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wt), wallMat);
    backWall.position.set(0, baseY + H/2, -L/2 + wt/2); backWall.castShadow = true; backWall.receiveShadow = true;
    shedGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wt, H, L), wallMat);
    leftWall.position.set(-W/2 + wt/2, baseY + H/2, 0); leftWall.castShadow = true; leftWall.receiveShadow = true;
    shedGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wt, H, L), wallMat);
    rightWall.position.set(W/2 - wt/2, baseY + H/2, 0); rightWall.castShadow = true; rightWall.receiveShadow = true;
    shedGroup.add(rightWall);

    // Front wall with door cutout (front is +Z)
    const doorW = Math.min(W * 0.56, 4.3);
    const doorH = Math.min(H - 0.55, 5.1);
    const sideW = (W - doorW) / 2;
    if (sideW > 0.1) {
      const fl = new THREE.Mesh(new THREE.BoxGeometry(sideW, H, wt), wallMat);
      fl.position.set(-W/2 + sideW/2, baseY + H/2, L/2 - wt/2); fl.castShadow = true; shedGroup.add(fl);
      const fr = new THREE.Mesh(new THREE.BoxGeometry(sideW, H, wt), wallMat);
      fr.position.set(W/2 - sideW/2, baseY + H/2, L/2 - wt/2); fr.castShadow = true; shedGroup.add(fr);
    }
    const headerH = H - doorH;
    if (headerH > 0.05) {
      const fh = new THREE.Mesh(new THREE.BoxGeometry(doorW, headerH, wt), wallMat);
      fh.position.set(0, baseY + doorH + headerH/2, L/2 - wt/2); fh.castShadow = true; shedGroup.add(fh);
    }

    // Corner trim boards
    [[-W/2, -L/2], [W/2, -L/2], [-W/2, L/2], [W/2, L/2]].forEach(([cx, cz]) => {
      const tb = new THREE.Mesh(new THREE.BoxGeometry(0.28, H + 0.06, 0.28), trimMat);
      tb.position.set(cx, baseY + H/2, cz); shedGroup.add(tb);
    });

    // Double Doors (hinged!)
    const leafW = doorW / 2 - 0.04;
    const isFrench = !!state.addons.frenchDoor;
    const isGarage = !!state.addons.garageDoor;
    // Door frame trim
    const dfTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.34, 0.2, 0.24), trimMat);
    dfTop.position.set(0, baseY + doorH + 0.08, L/2 + 0.02); shedGroup.add(dfTop);
    [-doorW/2 - 0.09, doorW/2 + 0.09].forEach(dx => {
      const dfS = new THREE.Mesh(new THREE.BoxGeometry(0.18, doorH, 0.24), trimMat);
      dfS.position.set(dx, baseY + doorH/2, L/2 + 0.02); shedGroup.add(dfS);
    });

    if (isGarage) {
      // Roll-up / overhead garage door with glass lites
      const gDoor = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.14), trimMat);
      gDoor.position.set(0, baseY + doorH/2 + (state.doorsOpen ? doorH*0.55 : 0), L/2 + 0.01);
      gDoor.scale.y = state.doorsOpen ? 0.35 : 1;
      shedGroup.add(gDoor);
      if (!state.doorsOpen) {
        for (let i=0; i<4; i++) {
          const gl = new THREE.Mesh(new THREE.BoxGeometry(doorW/4 - 0.22, 0.55, 0.18), glassMat);
          gl.position.set(-doorW/2 + (i+0.5)*(doorW/4), baseY + doorH - 0.7, L/2 + 0.02);
          shedGroup.add(gl);
        }
      }
    } else {
      [-1, 1].forEach(dir => {
        const pivot = new THREE.Group();
        pivot.position.set(dir * doorW/2, baseY, L/2 + 0.02);
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH, 0.14), wallMat.clone());
        leaf.material.transparent = false; leaf.material.opacity = 1;
        leaf.position.set(-dir * leafW/2, doorH/2, 0);
        leaf.castShadow = true;
        pivot.add(leaf);
        // Cross-buck / trim border
        const borderT = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.16, 0.18), trimMat);
        borderT.position.set(-dir * leafW/2, doorH - 0.12, 0.01); pivot.add(borderT);
        const borderB = borderT.clone(); borderB.position.y = 0.14; pivot.add(borderB);
        if (isFrench) {
          const gl = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.36, doorH * 0.62, 0.19), glassMat);
          gl.position.set(-dir * leafW/2, doorH * 0.56, 0.01); pivot.add(gl);
        }
        // Hinges & handle
        [0.8, doorH - 0.8].forEach(hy => {
          const hg = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.2), metalMat);
          hg.position.set(-dir * 0.2, hy, 0.02); pivot.add(hg);
        });
        if (dir === 1) {
          const hdl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.22), metalMat);
          hdl.position.set(-leafW + 0.22, doorH * 0.48, 0.06); pivot.add(hdl);
        }
        pivot.userData.dir = dir;
        shedGroup.add(pivot);
        doorPivots.push(pivot);
      });
    }

    // Heavy-Duty Ramp
    if (state.addons.ramp) {
      const rShape = new THREE.Shape();
      rShape.moveTo(0, 0); rShape.lineTo(2.9, 0); rShape.lineTo(0, baseY); rShape.closePath();
      const rGeo = new THREE.ExtrudeGeometry(rShape, { depth: doorW + 0.2, bevelEnabled: false });
      rGeo.translate(0, 0, -(doorW + 0.2)/2);
      const ramp = new THREE.Mesh(rGeo, woodMat);
      ramp.rotation.y = -Math.PI/2;
      ramp.position.set(0, 0.06, L/2 + 0.05);
      ramp.castShadow = true; ramp.receiveShadow = true;
      shedGroup.add(ramp);
    }

    // Roof geometry (Gable / Gambrel / Carriage House)
    const ovX = 0.48, ovZ = 0.55;
    const peakH = (W/2) * pitch;
    const roofY = baseY + H;
    const gablePts = [];
    if (shape === 'gambrel') {
      const kX = W * 0.31, kY = peakH * 0.72;
      gablePts.push([-W/2, 0], [-kX, kY], [0, peakH * 1.15], [kX, kY], [W/2, 0]);
    } else if (shape === 'carriage') {
      // Asymmetric saltbox/carriage pitch
      gablePts.push([-W/2, 0], [-W*0.18, peakH * 1.05], [W/2, 0]);
    } else {
      gablePts.push([-W/2, 0], [0, peakH], [W/2, 0]);
    }

    // Gable ends
    const gShape = new THREE.Shape();
    gShape.moveTo(gablePts[0][0], gablePts[0][1]);
    for (let i=1; i<gablePts.length; i++) gShape.lineTo(gablePts[i][0], gablePts[i][1]);
    gShape.closePath();
    const gGeo = new THREE.ExtrudeGeometry(gShape, { depth: wt, bevelEnabled: false });
    const frontGable = new THREE.Mesh(gGeo, wallMat);
    frontGable.position.set(0, roofY, L/2 - wt); frontGable.castShadow = true; shedGroup.add(frontGable);
    const backGable = new THREE.Mesh(gGeo, wallMat);
    backGable.position.set(0, roofY, -L/2); backGable.castShadow = true; shedGroup.add(backGable);

    // Gable vent
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.6, 0.12), trimMat);
    vent.position.set(0, roofY + peakH * 0.52, L/2 + 0.04); shedGroup.add(vent);

    // Roof planes from segments
    for (let i=0; i<gablePts.length-1; i++) {
      let [x1, y1] = gablePts[i];
      let [x2, y2] = gablePts[i+1];
      if (i === 0) { x1 -= ovX; y1 -= (y2 - y1)/(x2 - x1) * ovX; }
      if (i === gablePts.length - 2) { x2 += ovX; y2 += (y2 - y1)/(x2 - x1) * ovX; }
      const dx = x2 - x1, dy = y2 - y1;
      const segLen = Math.hypot(dx, dy) + 0.14;
      const angle = Math.atan2(dy, dx);
      const plane = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.24, L + ovZ*2), roofMat);
      plane.position.set((x1+x2)/2, roofY + (y1+y2)/2 + 0.1, 0);
      plane.rotation.z = angle;
      plane.castShadow = true; plane.receiveShadow = true;
      shedGroup.add(plane);

      // Fascia trim front & back
      [-L/2 - ovZ + 0.06, L/2 + ovZ - 0.06].forEach(fz => {
        const fas = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.18, 0.12), trimMat);
        fas.position.set((x1+x2)/2, roofY + (y1+y2)/2 + 0.04, fz);
        fas.rotation.z = angle;
        shedGroup.add(fas);
      });
    }

    // Windows helper
    function addWindow(x, y, z, rotY) {
      const wg = new THREE.Group();
      wg.position.set(x, y, z); wg.rotation.y = rotY;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.0, 0.16), trimMat);
      wg.add(frame);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.7, 0.19), glassMat);
      wg.add(pane);
      // Muntins
      const mh = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.07, 0.22), trimMat); wg.add(mh);
      const mv = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.72, 0.22), trimMat); wg.add(mv);
      // Shutters
      if (state.addons.shutters) {
        const shMat = new THREE.MeshStandardMaterial({ color: 0x263238, roughness: 0.7 });
        [-1.02, 1.02].forEach(sx => {
          const sh = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.0, 0.1), shMat);
          sh.position.set(sx, 0, 0.04); wg.add(sh);
        });
      }
      // Flower boxes
      if (state.addons.flowerBoxes) {
        const fb = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.34, 0.42), trimMat);
        fb.position.set(0, -1.16, 0.18); wg.add(fb);
        const green = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.22, 0.28), new THREE.MeshStandardMaterial({ color: 0x3F7A38, roughness: 0.9 }));
        green.position.set(0, -0.94, 0.18); wg.add(green);
        [-0.45, 0, 0.45].forEach(fx => {
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshStandardMaterial({ color: 0xE11D48, roughness: 0.7 }));
          fl.position.set(fx, -0.82, 0.22); wg.add(fl);
        });
      }
      shedGroup.add(wg);
    }

    const baseWinCount = (CFG.includedWindowsFn ? CFG.includedWindowsFn(state) : 2);
    const totalWins = baseWinCount + (state.addons.extraWindows || 0);
    const winY = baseY + H * 0.56;
    if (totalWins >= 1) addWindow(W/2 + 0.04, winY, 0, Math.PI/2);
    if (totalWins >= 2) addWindow(-W/2 - 0.04, winY, 0, -Math.PI/2);
    if (totalWins >= 3) addWindow(W/2 + 0.04, winY, L*0.28, Math.PI/2);
    if (totalWins >= 4) addWindow(-W/2 - 0.04, winY, L*0.28, -Math.PI/2);
    if (totalWins >= 5) addWindow(W/2 + 0.04, winY, -L*0.28, Math.PI/2);
    if (totalWins >= 6) addWindow(-W/2 - 0.04, winY, -L*0.28, -Math.PI/2);

    // Extra Side Single or Double Door
    if (state.addons.extraSingleDoor || state.addons.extraDoubleDoor) {
      const edW = state.addons.extraDoubleDoor ? 3.2 : 2.1;
      const ed = new THREE.Mesh(new THREE.BoxGeometry(0.16, doorH*0.94, edW), trimMat);
      ed.position.set(W/2 + 0.03, baseY + doorH*0.47, -L*0.26);
      shedGroup.add(ed);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.19, doorH*0.86, edW - 0.26), wallMat.clone());
      panel.material.transparent = false; panel.material.opacity = 1;
      panel.position.set(W/2 + 0.04, baseY + doorH*0.47, -L*0.26);
      shedGroup.add(panel);
    }

    // Optional Cupola
    if (state.addons.cupola) {
      const topY = roofY + (shape === 'gambrel' ? peakH*1.15 : peakH);
      const cup = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.15, 1.25), trimMat);
      cup.position.set(0, topY + 0.35, 0); cup.castShadow = true; shedGroup.add(cup);
      const cRoof = new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.85, 4), new THREE.MeshStandardMaterial({ color: 0x2E5D4B, roughness: 0.4, metalness: 0.6 }));
      cRoof.position.set(0, topY + 1.32, 0); cRoof.rotation.y = Math.PI/4; shedGroup.add(cRoof);
    }

    // Optional Dormer
    if (state.addons.dormer) {
      const dBox = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.55, 2.2), wallMat);
      dBox.position.set(W*0.18, roofY + peakH*0.58, 0); shedGroup.add(dBox);
      const dWin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 1.5), glassMat);
      dWin.position.set(W*0.18 + 1.82, roofY + peakH*0.55, 0); shedGroup.add(dWin);
      const dRoof = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.18, 2.6), roofMat);
      dRoof.position.set(W*0.18, roofY + peakH*0.58 + 0.85, 0); dRoof.rotation.z = -0.15; shedGroup.add(dRoof);
    }

    // Adjust camera distance gently for footprint
    camState.targetDist = Math.max(18, Math.hypot(W, L) * 1.48);
  }

  // Orbit drag & wheel
  let dragging = false, lx = 0, ly = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    camState.targetYaw -= (e.clientX - lx) * 0.008;
    camState.targetPitch = Math.max(0.08, Math.min(1.15, camState.targetPitch + (e.clientY - ly) * 0.006));
    lx = e.clientX; ly = e.clientY;
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    camState.targetDist = Math.max(10, Math.min(48, camState.targetDist + e.deltaY * 0.015));
  }, { passive: false });

  // Camera buttons
  document.querySelectorAll('.cam-btn[data-cam]').forEach(b => b.onclick = () => {
    document.querySelectorAll('.cam-btn[data-cam]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const c = b.dataset.cam;
    if (c === 'iso') { camState.targetYaw = 0.62; camState.targetPitch = 0.29; }
    if (c === 'front') { camState.targetYaw = 0.0; camState.targetPitch = 0.18; }
    if (c === 'side') { camState.targetYaw = Math.PI/2; camState.targetPitch = 0.2; }
    if (c === 'back') { camState.targetYaw = Math.PI; camState.targetPitch = 0.24; }
  });
  $('btnToggleDoors').onclick = () => {
    state.doorsOpen = !state.doorsOpen;
    $('btnToggleDoors').classList.toggle('active', state.doorsOpen);
    $('btnToggleDoors').textContent = state.doorsOpen ? 'Close Doors' : 'Open Doors';
    if (state.addons.garageDoor) buildShed();
  };
  $('btnToggleXray').onclick = () => {
    state.xray = !state.xray;
    $('btnToggleXray').classList.toggle('active', state.xray);
    $('btnToggleXray').textContent = state.xray ? 'Solid Walls' : 'Inside View';
    buildShed();
  };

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
      Math.sin(camState.pitch) * camState.dist + 2.4,
      Math.cos(camState.yaw) * Math.cos(camState.pitch) * camState.dist
    );
    camera.lookAt(0, 3.2, 0);

    const tgtAngle = state.doorsOpen ? 1.85 : 0;
    doorPivots.forEach(p => {
      const t = p.userData.dir * tgtAngle;
      p.rotation.y += (t - p.rotation.y) * 0.14;
    });
    renderer.render(scene, camera);
  }

  function updateAll() {
    renderStyleEditionSiding();
    renderDims();
    renderSwatches();
    renderAddonsList('featureAddons', CFG.featureAddons);
    renderAddonsList('siteAddons', CFG.siteAddons);
    renderQuote();
    buildShed();
  }

  updateSun();
  updateAll();
  animate();
};

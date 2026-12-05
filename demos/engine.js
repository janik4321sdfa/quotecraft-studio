/* QuoteCraft Studio — Zero-dependency Interactive Estimator Engine v3 */
(function () {
  function fmt(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTruckSVG(fillRatio, accent, label) {
    var clamped = Math.max(0.08, Math.min(1, fillRatio));
    var bedX = 16, bedY = 26, bedW = 116, bedH = 52;
    var fillW = Math.round(bedW * clamped);
    return (
      '<svg viewBox="0 0 214 114" xmlns="http://www.w3.org/2000/svg" aria-label="Truck load visualizer">' +
      '  <rect x="' + bedX + '" y="' + bedY + '" width="' + bedW + '" height="' + bedH + '" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.28" stroke-width="2"/>' +
      '  <rect x="' + (bedX + 2) + '" y="' + (bedY + 2) + '" width="' + Math.max(10, fillW - 4) + '" height="' + (bedH - 4) + '" rx="4" fill="' + accent + '" fill-opacity="0.90"/>' +
      '  <rect x="' + (bedX + 2) + '" y="' + (bedY + 2) + '" width="' + Math.max(10, fillW - 4) + '" height="10" rx="3" fill="#ffffff" fill-opacity="0.16"/>' +
      '  <line x1="' + (bedX + bedW * 0.25) + '" y1="' + bedY + '" x2="' + (bedX + bedW * 0.25) + '" y2="' + (bedY + bedH) + '" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3"/>' +
      '  <line x1="' + (bedX + bedW * 0.5) + '" y1="' + bedY + '" x2="' + (bedX + bedW * 0.5) + '" y2="' + (bedY + bedH) + '" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3"/>' +
      '  <line x1="' + (bedX + bedW * 0.75) + '" y1="' + bedY + '" x2="' + (bedX + bedW * 0.75) + '" y2="' + (bedY + bedH) + '" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3"/>' +
      '  <path d="M136 40 H175 L192 59 V78 H136 Z" fill="currentColor" fill-opacity="0.13" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linejoin="round"/>' +
      '  <path d="M144 46 H171 L183 59 H144 Z" fill="currentColor" fill-opacity="0.09"/>' +
      '  <line x1="12" y1="82" x2="198" y2="82" stroke="currentColor" stroke-opacity="0.34" stroke-width="3" stroke-linecap="round"/>' +
      '  <circle cx="52" cy="88" r="12" fill="currentColor" fill-opacity="0.88"/><circle cx="52" cy="88" r="5" fill="#fff" fill-opacity="0.85"/>' +
      '  <circle cx="166" cy="88" r="12" fill="currentColor" fill-opacity="0.88"/><circle cx="166" cy="88" r="5" fill="#fff" fill-opacity="0.85"/>' +
      '  <text x="' + (bedX + bedW / 2) + '" y="17" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor" fill-opacity="0.78">' + esc(label) + '</text>' +
      '</svg>'
    );
  }

  function renderDumpsterSVG(yards, maxYards, accent, dims) {
    var ratio = Math.max(0.32, Math.min(1, yards / (maxYards || 40)));
    var h = Math.round(30 + ratio * 34);
    var yTop = 80 - h;
    var w = Math.round(112 + ratio * 54);
    var xLeft = Math.round((214 - w) / 2);
    var pickups = Math.max(2, Math.round(yards / 3.2));
    return (
      '<svg viewBox="0 0 214 114" xmlns="http://www.w3.org/2000/svg" aria-label="Dumpster size visualizer">' +
      '  <polygon points="' + xLeft + ',' + yTop + ' ' + (xLeft + w) + ',' + yTop + ' ' + (xLeft + w - 10) + ',80 ' + (xLeft + 10) + ',80" fill="' + accent + '" fill-opacity="0.90" stroke="currentColor" stroke-opacity="0.28" stroke-width="2"/>' +
      '  <rect x="' + (xLeft - 2) + '" y="' + (yTop - 3) + '" width="' + (w + 4) + '" height="5" rx="2" fill="currentColor" fill-opacity="0.45"/>' +
      '  <line x1="' + (xLeft + w * 0.28) + '" y1="' + yTop + '" x2="' + (xLeft + w * 0.30) + '" y2="80" stroke="#fff" stroke-opacity="0.26" stroke-width="2"/>' +
      '  <line x1="' + (xLeft + w * 0.50) + '" y1="' + yTop + '" x2="' + (xLeft + w * 0.50) + '" y2="80" stroke="#fff" stroke-opacity="0.26" stroke-width="2"/>' +
      '  <line x1="' + (xLeft + w * 0.72) + '" y1="' + yTop + '" x2="' + (xLeft + w * 0.70) + '" y2="80" stroke="#fff" stroke-opacity="0.26" stroke-width="2"/>' +
      '  <rect x="' + (xLeft + 14) + '" y="80" width="' + (w - 28) + '" height="6" rx="2" fill="currentColor" fill-opacity="0.55"/>' +
      '  <circle cx="' + (xLeft + 26) + '" cy="87" r="4" fill="currentColor" fill-opacity="0.7"/>' +
      '  <circle cx="' + (xLeft + w - 26) + '" cy="87" r="4" fill="currentColor" fill-opacity="0.7"/>' +
      '  <text x="107" y="' + Math.round(yTop + h / 2 + 5) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">' + yards + ' YD</text>' +
      '  <text x="107" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" fill-opacity="0.74">' + esc(dims || ('≈ ' + pickups + ' pickup truck loads')) + '</text>' +
      '</svg>'
    );
  }

  function renderServiceSVG(kind, accent, badge, sub) {
    var label = esc((badge || 'SERVICE').slice(0, 18));
    var subTxt = esc((sub || '').slice(0, 28));
    if (kind === 'window') {
      return (
        '<svg viewBox="0 0 214 114" xmlns="http://www.w3.org/2000/svg" aria-label="Window cleaning visualizer">' +
        '  <rect x="52" y="14" width="110" height="72" rx="7" fill="' + accent + '" fill-opacity="0.14" stroke="' + accent + '" stroke-width="2.5"/>' +
        '  <line x1="107" y1="14" x2="107" y2="86" stroke="' + accent + '" stroke-width="2.2"/>' +
        '  <line x1="52" y1="50" x2="162" y2="50" stroke="' + accent + '" stroke-width="2.2"/>' +
        '  <line x1="65" y1="24" x2="84" y2="43" stroke="#fff" stroke-opacity="0.8" stroke-width="3" stroke-linecap="round"/>' +
        '  <line x1="120" y1="58" x2="139" y2="77" stroke="#fff" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>' +
        '  <rect x="44" y="84" width="126" height="5" rx="2.5" fill="currentColor" fill-opacity="0.35"/>' +
        '  <text x="107" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" fill-opacity="0.76">' + subTxt + '</text>' +
        '</svg>'
      );
    }
    if (kind === 'epoxy') {
      return (
        '<svg viewBox="0 0 214 114" xmlns="http://www.w3.org/2000/svg" aria-label="Garage floor coating visualizer">' +
        '  <polygon points="48,24 166,24 194,82 20,82" fill="' + accent + '" fill-opacity="0.86" stroke="currentColor" stroke-opacity="0.3" stroke-width="2"/>' +
        '  <line x1="78" y1="24" x2="64" y2="82" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5"/>' +
        '  <line x1="136" y1="24" x2="150" y2="82" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5"/>' +
        '  <line x1="34" y1="53" x2="180" y2="53" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5"/>' +
        '  <circle cx="85" cy="39" r="2.2" fill="#fff" fill-opacity="0.78"/><circle cx="124" cy="66" r="2.2" fill="#fff" fill-opacity="0.78"/>' +
        '  <circle cx="147" cy="41" r="1.8" fill="#fff" fill-opacity="0.65"/><circle cx="67" cy="68" r="2" fill="#fff" fill-opacity="0.65"/>' +
        '  <text x="107" y="58" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">' + label + '</text>' +
        '  <text x="107" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" fill-opacity="0.76">' + subTxt + '</text>' +
        '</svg>'
      );
    }
    if (kind === 'moving') {
      return (
        '<svg viewBox="0 0 214 114" xmlns="http://www.w3.org/2000/svg" aria-label="Moving crew visualizer">' +
        '  <rect x="20" y="22" width="114" height="56" rx="6" fill="' + accent + '" fill-opacity="0.90" stroke="currentColor" stroke-opacity="0.25" stroke-width="2"/>' +
        '  <text x="77" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">' + label + '</text>' +
        '  <path d="M138 40 H176 L193 58 V78 H138 Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linejoin="round"/>' +
        '  <circle cx="54" cy="86" r="11" fill="currentColor" fill-opacity="0.88"/><circle cx="54" cy="86" r="4.5" fill="#fff" fill-opacity="0.85"/>' +
        '  <circle cx="166" cy="86" r="11" fill="currentColor" fill-opacity="0.88"/><circle cx="166" cy="86" r="4.5" fill="#fff" fill-opacity="0.85"/>' +
        '  <text x="107" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" fill-opacity="0.74">' + subTxt + '</text>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 214 114" xmlns="http://www.w3.org/2000/svg" aria-label="Exterior wash visualizer">' +
      '  <polygon points="107,14 44,50 170,50" fill="' + accent + '" fill-opacity="0.90"/>' +
      '  <rect x="56" y="50" width="102" height="36" rx="3" fill="' + accent + '" fill-opacity="0.16" stroke="' + accent + '" stroke-width="2"/>' +
      '  <rect x="96" y="62" width="22" height="24" rx="2" fill="' + accent + '" fill-opacity="0.65"/>' +
      '  <circle cx="32" cy="36" r="4" fill="' + accent + '" fill-opacity="0.75"/>' +
      '  <circle cx="180" cy="34" r="3.5" fill="' + accent + '" fill-opacity="0.6"/>' +
      '  <circle cx="186" cy="54" r="2.8" fill="' + accent + '" fill-opacity="0.5"/>' +
      '  <text x="107" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" fill-opacity="0.76">' + (subTxt || label) + '</text>' +
      '</svg>'
    );
  }

  function autoTags(cfg, tier) {
    if (tier.tags && tier.tags.length) return tier.tags;
    var out = [];
    if (cfg.mode === 'dumpster') {
      var yd = tier.yards || 20;
      var pickups = Math.max(2, Math.round(yd / 3.2));
      var bags = Math.round(yd * 6);
      out.push('≈ ' + pickups + ' pickup loads');
      out.push('~' + bags + ' trash bags');
      if (tier.sub) out.push(tier.sub);
      if (yd <= 20) out.push('Fits standard driveway');
    } else if (cfg.mode === 'junk') {
      var subLow = (tier.sub || '').toLowerCase();
      if (tier.sub) {
        out.push(tier.sub);
      } else {
        var f = tier.fill || 0.5;
        var beds = Math.max(1, Math.round(f * 8));
        out.push('≈ ' + beds + ' pickup truck' + (beds > 1 ? 's' : ''));
      }
      if (tier.dims && tier.dims.toLowerCase() !== subLow) out.push(tier.dims);
      out.push('Labor & disposal included');
    } else {
      var seen = {};
      function pushUnique(v) {
        if (!v) return;
        var norm = v.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (!norm || seen[norm]) return;
        for (var k in seen) { if (k.indexOf(norm) !== -1 || norm.indexOf(k) !== -1) return; }
        seen[norm] = true;
        out.push(v);
      }
      pushUnique(tier.dims);
      pushUnique(tier.sub);
      pushUnique('Upfront published rate');
      pushUnique('No hidden fees');
    }
    return out.slice(0, 3);
  }

  var DEBRIS_TYPES = [
    { id: 'household', label: 'Household Junk', warn: null },
    { id: 'remodel', label: 'Remodel / Drywall', warn: null },
    { id: 'roofing', label: 'Roofing Shingles', warn: 'Heavy material note: Asphalt shingles average ~250–350 lbs per square (100 sq ft). Confirm tonnage limit before loading.' },
    { id: 'concrete', label: 'Concrete / Dirt / Brick', warn: 'Heavy material note: Concrete, brick, and dirt usually require a smaller 10-yd container or dedicated heavy-debris load — call to confirm weight rules.' }
  ];

  var JUNK_PRESETS = [
    { label: '1–2 Bulky Items', items: { sofa: 1, chair: 1 } },
    { label: 'Garage Cleanout', items: { boxes: 4, dresser: 1, chair: 2 } },
    { label: '2-Room Furniture', items: { sofa: 1, mattress: 1, dresser: 2, chair: 2, boxes: 3 } },
    { label: 'Whole-Home / Estate', items: { sofa: 2, mattress: 2, appliance: 2, dresser: 3, boxes: 6 } }
  ];

  window.initQuoteCraft = function (cfg) {
    var root = document.getElementById('qc-app');
    if (!root) return;

    var state = {
      trackIdx: 0,
      tierIdx: cfg.defaultTierIdx != null ? cfg.defaultTierIdx : 0,
      durationIdx: 0,
      debrisId: 'household',
      extraDays: 0,
      extraTons: 0,
      extraMiles: 0,
      unitQty: {},
      addons: {},
      items: {},
      paymentIdx: 0,
      curbside: false,
      leadOpen: false,
      leadSubmitted: null,
      leadName: '',
      leadPhone: '',
      leadZip: '',
      leadWhen: 'This week'
    };
    (cfg.addons || []).forEach(function (a) { state.addons[a.id] = 0; });
    (cfg.itemHelper || []).forEach(function (it) { state.items[it.id] = 0; });

    function activeTiers() {
      if (cfg.tracks && cfg.tracks.length) return cfg.tracks[state.trackIdx].tiers;
      return cfg.tiers;
    }

    function getUnitQty(tier, idx) {
      if (!tier.unitCalc) return 0;
      var key = state.trackIdx + ':' + idx;
      if (state.unitQty[key] == null) {
        state.unitQty[key] = tier.unitCalc.defaultVal != null ? tier.unitCalc.defaultVal : tier.unitCalc.min;
      }
      return state.unitQty[key];
    }

    function compute() {
      var tiers = activeTiers();
      var tier = tiers[state.tierIdx] || tiers[0];
      var lines = [];
      var low = 0, high = 0;
      var hasPlus = !!tier.plus;
      var activeHours = null;

      if (cfg.mode === 'dumpster') {
        var basePrice = tier.price;
        var durLabel = cfg.defaultDurationLabel || '7-day rental';
        if (cfg.durations && cfg.durations.length) {
          var dur = cfg.durations[state.durationIdx];
          if (dur.priceKey && tier[dur.priceKey] != null) {
            basePrice = tier[dur.priceKey];
            durLabel = dur.label;
          } else if (dur.priceKey && tier[dur.priceKey] == null) {
            basePrice = tier.price;
            durLabel = (cfg.defaultDurationLabel || '7-day rental') + ' (call for ' + dur.label + ')';
          }
        }
        low += basePrice; high += basePrice;
        lines.push({ label: tier.name + ' (' + durLabel + ')', value: fmt(basePrice) + (hasPlus ? '+' : '') });

        if (cfg.extraDayRate && state.extraDays > 0) {
          var ed = state.extraDays * cfg.extraDayRate;
          low += ed; high += ed;
          lines.push({ label: '+' + state.extraDays + ' extra day' + (state.extraDays > 1 ? 's' : '') + ' (' + fmt(cfg.extraDayRate) + '/day)', value: '+' + fmt(ed) });
        }
        if (cfg.overweightRate && state.extraTons > 0) {
          var ow = state.extraTons * cfg.overweightRate;
          low += ow; high += ow;
          lines.push({ label: 'Est. extra weight (+' + state.extraTons.toFixed(1) + ' ton @ ' + fmt(cfg.overweightRate) + '/t)', value: '+' + fmt(ow) });
        }
        if (cfg.extraMileRate && state.extraMiles > 0) {
          var em = state.extraMiles * cfg.extraMileRate;
          low += em; high += em;
          lines.push({ label: 'Distance over ' + (cfg.includedMiles || 25) + ' mi (+' + state.extraMiles + ' mi @ ' + fmt(cfg.extraMileRate) + '/mi)', value: '+' + fmt(em) });
        }
      } else if (tier.unitCalc) {
        var uc = tier.unitCalc;
        var qty = getUnitQty(tier, state.tierIdx);
        if (uc.unit === 'hrs') activeHours = qty;
        var rLo = uc.unitRateLow != null ? uc.unitRateLow : uc.unitRate;
        var rHi = uc.unitRateHigh != null ? uc.unitRateHigh : uc.unitRate;
        var calcLo = qty * rLo;
        var calcHi = qty * rHi;
        var minHit = false;
        if (uc.minCharge && calcLo < uc.minCharge) {
          calcLo = uc.minCharge;
          if (calcHi < uc.minCharge) calcHi = uc.minCharge;
          minHit = true;
        }
        low += calcLo; high += calcHi;
        if (uc.plus) hasPlus = true;
        var qtyTxt = (qty % 1 === 0 ? qty : qty.toFixed(1)) + ' ' + uc.unit;
        var rateTxt = rLo === rHi ? fmt(rLo) + '/' + uc.unitSingular : fmt(rLo) + '–' + fmt(rHi) + '/' + uc.unitSingular;
        var lbl = tier.shortName + ' (' + qtyTxt + ' @ ' + rateTxt + (minHit ? ', min. applies' : '') + ')';
        var val = calcLo === calcHi ? fmt(calcLo) + (hasPlus ? '+' : '') : fmt(calcLo) + ' – ' + fmt(calcHi) + (hasPlus ? '+' : '');
        lines.push({ label: lbl, value: val });
        if (uc.baseFee) {
          low += uc.baseFee; high += uc.baseFee;
          lines.push({ label: uc.baseFeeLabel || 'Base fee', value: '+' + fmt(uc.baseFee) });
        }
      } else {
        var lo = tier.priceLow != null ? tier.priceLow : tier.price;
        var hi = tier.priceHigh != null ? tier.priceHigh : (tier.price != null ? tier.price : lo);
        low += lo; high += hi;
        var baseStr = lo === hi ? fmt(lo) + (hasPlus ? '+' : '') : fmt(lo) + ' – ' + fmt(hi) + (hasPlus ? '+' : '');
        var trackPrefix = (cfg.tracks && cfg.tracks.length) ? cfg.tracks[state.trackIdx].short + ': ' : '';
        lines.push({ label: trackPrefix + tier.name, value: baseStr });
      }

      (cfg.addons || []).forEach(function (a) {
        var qty = state.addons[a.id] || 0;
        if (qty > 0) {
          if (a.price == null && a.priceLow == null) {
            lines.push({ label: a.name, value: 'Quoted on-site' });
            return;
          }
          var mult = (a.perHour && activeHours) ? activeHours : 1;
          var baseLo = a.priceLow != null ? a.priceLow : a.price;
          var baseHi = a.priceHigh != null ? a.priceHigh : (a.price != null ? a.price : baseLo);
          var alo = baseLo * qty * mult;
          var ahi = baseHi * qty * mult;
          low += alo; high += ahi;
          var suffix = '';
          if (a.perHour && activeHours) suffix = ' (' + qty + ' × ' + activeHours + ' hrs)';
          else if (qty > 1) suffix = ' × ' + qty;
          lines.push({
            label: a.name + suffix,
            value: alo === ahi ? '+' + fmt(alo) : '+' + fmt(alo) + '–' + fmt(ahi)
          });
        }
      });

      if (cfg.paymentOptions && cfg.paymentOptions.length) {
        var po = cfg.paymentOptions[state.paymentIdx];
        if (po.pct && po.pct > 0) {
          var feeLo = low * po.pct / 100;
          var feeHi = high * po.pct / 100;
          low += feeLo; high += feeHi;
          lines.push({ label: 'Card processing (' + po.pct + '%)', value: feeLo === feeHi ? '+' + fmt(feeLo) : '+' + fmt(feeLo) + '–' + fmt(feeHi) });
        }
      }

      return { tier: tier, low: low, high: high, hasPlus: hasPlus, lines: lines };
    }

    function buildSummaryText(calc) {
      var priceTxt = calc.low === calc.high
        ? fmt(calc.low) + (calc.hasPlus ? '+' : '')
        : fmt(calc.low) + ' - ' + fmt(calc.high) + (calc.hasPlus ? '+' : '');
      var parts = [cfg.companyName + ' — Instant Estimate: ' + priceTxt];
      calc.lines.forEach(function (l) { parts.push('• ' + l.label + ': ' + l.value); });
      if (cfg.mode === 'dumpster') {
        var deb = DEBRIS_TYPES.filter(function (d) { return d.id === state.debrisId; })[0];
        if (deb) parts.push('• Material type: ' + deb.label);
      }
      if (cfg.curbsideToggle && state.curbside) parts.push('• Curbside pickup selected');
      parts.push('Estimated from published rates (' + cfg.sourceUrl + ').');
      return parts.join('\n');
    }

    function mountOwnerPriceEditor() {
      var ownerBody = document.querySelector('.qc-owner-body');
      if (!ownerBody) return;
      var holder = document.getElementById('qc-owner-pe');
      if (!holder) {
        holder = document.createElement('div');
        holder.id = 'qc-owner-pe';
        ownerBody.insertBefore(holder, ownerBody.firstChild);
      }
      var tiers = activeTiers();
      var editable = tiers.filter(function (t) { return !t.unitCalc && (t.price != null || t.priceLow != null); });
      if (!editable.length) { holder.innerHTML = ''; return; }
      holder.innerHTML =
        '<p style="margin-top:0;"><strong>Try editing your rates live (10-second update, no developer needed):</strong></p>' +
        '<div class="qc-price-editor">' +
        tiers.map(function (t, i) {
          if (t.unitCalc) return '';
          var cur = t.price != null ? t.price : t.priceLow;
          if (cur == null) return '';
          return '<div class="qc-pe-item"><label>' + esc(t.shortName) + ' ($)</label>' +
            '<input type="number" min="1" step="5" value="' + Math.round(cur) + '" data-pe-idx="' + i + '"/></div>';
        }).join('') +
        '</div>';
      holder.querySelectorAll('[data-pe-idx]').forEach(function (inp) {
        inp.onchange = function () {
          var idx = parseInt(inp.getAttribute('data-pe-idx'), 10);
          var val = parseFloat(inp.value);
          if (!isNaN(val) && val > 0) {
            var t = activeTiers()[idx];
            if (t.priceLow != null && t.priceHigh != null && t.priceLow !== t.priceHigh) {
              var diff = t.priceHigh - t.priceLow;
              t.priceLow = val; t.priceHigh = val + diff; t.price = val;
            } else {
              t.price = val;
              if (t.priceLow != null) t.priceLow = val;
              if (t.priceHigh != null) t.priceHigh = val;
            }
            render();
          }
        };
      });
    }

    function render() {
      var tiers = activeTiers();
      var calc = compute();
      var tier = calc.tier;
      var accent = getComputedStyle(document.documentElement).getPropertyValue('--qc-accent').trim() || '#e85d04';

      var stepNum = 1;
      var leftHtml = '';

      if (cfg.tracks && cfg.tracks.length) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + esc(cfg.tracksHeading || 'Select Job Type') + '</div></div>' +
          '<div class="qc-seg">' +
          cfg.tracks.map(function (tr, i) {
            return '<button type="button" class="qc-pill' + (i === state.trackIdx ? ' active' : '') + '" data-track="' + i + '">' + esc(tr.name) + '</button>';
          }).join('') +
          '</div></div>';
      }

      if (cfg.projects && cfg.projects.length) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>What Project Are You Tackling?</div><span class="qc-hint">Auto-selects recommended size</span></div>' +
          '<div class="qc-seg">' +
          cfg.projects.map(function (pr) {
            return '<button type="button" class="qc-pill' + (pr.tierIdx === state.tierIdx ? ' active' : '') + '" data-proj="' + pr.tierIdx + '">' + esc(pr.label) + '</button>';
          }).join('') +
          '</div></div>';
      }

      if (cfg.itemHelper && cfg.itemHelper.length) {
        var totalUnits = 0, totalCount = 0;
        cfg.itemHelper.forEach(function (it) {
          var q = state.items[it.id] || 0;
          totalUnits += q * it.units;
          totalCount += q;
        });
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>Quick Item Builder <span class="qc-hint" style="font-weight:500;">(auto-sizes truck)</span></div>' +
          (totalCount > 0 ? '<button type="button" class="qc-pill" data-clear-items="1" style="padding:4px 10px;font-size:11.5px;">Clear (' + totalCount + ')</button>' : '<span class="qc-hint">Pick a preset or tap items</span>') +
          '</div>' +
          '<div class="qc-presets">' +
          JUNK_PRESETS.map(function (pr, pi) {
            return '<button type="button" class="qc-preset-btn" data-preset="' + pi + '">' + esc(pr.label) + '</button>';
          }).join('') +
          '</div>' +
          '<div class="qc-items-grid">' +
          cfg.itemHelper.map(function (it) {
            var q = state.items[it.id] || 0;
            return '<div class="qc-item-btn' + (q > 0 ? ' has-qty' : '') + '"><span>' + esc(it.label) + '</span>' +
              '<span class="qc-mini-ctrl"><button type="button" data-item-dec="' + it.id + '">−</button><span>' + q + '</span><button type="button" data-item-inc="' + it.id + '">+</button></span></div>';
          }).join('') +
          '</div></div>';
      }

      var vizSvg;
      if (cfg.mode === 'dumpster') {
        vizSvg = renderDumpsterSVG(tier.yards, cfg.maxYards || 40, accent, tier.dims);
      } else if (cfg.mode === 'service') {
        vizSvg = renderServiceSVG(cfg.serviceKind || 'wash', accent, tier.shortName, tier.dims || tier.sub);
      } else {
        vizSvg = renderTruckSVG(tier.fill || 0.5, accent, tier.vizLabel || (Math.round((tier.fill || 0.5) * 100) + '% full'));
      }

      var tagsArr = autoTags(cfg, tier);
      var vizTags = tagsArr.map(function (t, idx) {
        return '<span class="qc-tag' + (idx > 0 ? ' neutral' : '') + '">' + esc(t) + '</span>';
      }).join('');
      var defaultHeading = cfg.mode === 'dumpster' ? 'Choose Dumpster Size' : (cfg.mode === 'service' ? 'Choose Service Package' : 'Choose Load Size');

      leftHtml += '<div class="qc-step">' +
        '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + esc(cfg.tierHeading || defaultHeading) + '</div></div>' +
        '<div class="qc-viz">' +
        '  <div>' + vizSvg + '</div>' +
        '  <div class="qc-viz-meta"><h4>' + esc(tier.name) + '</h4><p>' + esc(tier.desc || '') + '</p><div class="qc-viz-tags">' + vizTags + '</div></div>' +
        '</div>' +
        '<div class="qc-options">' +
        tiers.map(function (t, i) {
          var pDisp;
          if (t.unitCalc) {
            var u = t.unitCalc;
            var rl = u.unitRateLow != null ? u.unitRateLow : u.unitRate;
            var rh = u.unitRateHigh != null ? u.unitRateHigh : u.unitRate;
            pDisp = (rl === rh ? fmt(rl) : fmt(rl) + '–' + fmt(rh)) + '/' + u.unitSingular;
          } else if (cfg.mode === 'dumpster' && cfg.durations && cfg.durations[state.durationIdx] && cfg.durations[state.durationIdx].priceKey && t[cfg.durations[state.durationIdx].priceKey] != null) {
            pDisp = fmt(t[cfg.durations[state.durationIdx].priceKey]) + (t.plus ? '+' : '');
          } else if (t.priceLow != null && t.priceHigh != null && t.priceLow !== t.priceHigh) {
            pDisp = fmt(t.priceLow) + '–' + fmt(t.priceHigh) + (t.plus ? '+' : '');
          } else {
            pDisp = fmt(t.price != null ? t.price : t.priceLow) + (t.plus ? '+' : '');
          }
          return '<button type="button" class="qc-opt' + (i === state.tierIdx ? ' active' : '') + '" data-tier="' + i + '">' +
            (t.popular ? '<span class="qc-opt-badge">Popular</span>' : '') +
            '<span class="qc-opt-name">' + esc(t.shortName) + '</span>' +
            '<span class="qc-opt-price">' + pDisp + '</span>' +
            '<span class="qc-opt-sub">' + esc(t.sub || '') + '</span>' +
            '</button>';
        }).join('') +
        '</div></div>';

      if (tier.unitCalc) {
        var uc = tier.unitCalc;
        var qty = getUnitQty(tier, state.tierIdx);
        var qtyFmt = (qty % 1 === 0 ? qty : qty.toFixed(1)) + ' ' + uc.unit;
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + esc(uc.label) + '</div>' +
          (uc.minCharge ? '<span class="qc-hint">Minimum charge: ' + fmt(uc.minCharge) + '</span>' : '') +
          '</div>' +
          '<div class="qc-slider-row"><div class="qc-slider-top"><span>' + esc(uc.sliderHint || 'Adjust quantity') + '</span><span><strong>' + qtyFmt + '</strong></span></div>' +
          '<input type="range" min="' + uc.min + '" max="' + uc.max + '" step="' + (uc.step || 1) + '" value="' + qty + '" data-unit-slider="1"/></div>' +
          '</div>';
      }

      // Dumpster Debris Type + Weight Guardrail (prevents overweight surprises)
      if (cfg.mode === 'dumpster') {
        var activeDeb = DEBRIS_TYPES.filter(function (d) { return d.id === state.debrisId; })[0] || DEBRIS_TYPES[0];
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>Primary Debris Type</div><span class="qc-hint">Checks heavy-load restrictions</span></div>' +
          '<div class="qc-seg">' +
          DEBRIS_TYPES.map(function (d) {
            return '<button type="button" class="qc-pill' + (d.id === state.debrisId ? ' active' : '') + '" data-debris="' + d.id + '">' + esc(d.label) + '</button>';
          }).join('') +
          '</div>' +
          (activeDeb.warn ? '<div class="qc-warn-box">' + esc(activeDeb.warn) + '</div>' : '') +
          '</div>';
      }

      if (cfg.mode === 'dumpster' && (cfg.durations || cfg.extraDayRate || cfg.overweightRate || cfg.extraMileRate)) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>Rental Period &amp; Extras</div></div>';
        if (cfg.durations && cfg.durations.length) {
          leftHtml += '<div class="qc-seg" style="margin-bottom:10px;">' +
            cfg.durations.map(function (d, i) {
              return '<button type="button" class="qc-pill' + (i === state.durationIdx ? ' active' : '') + '" data-dur="' + i + '">' + esc(d.label) + '</button>';
            }).join('') +
            '</div>';
        }
        if (cfg.extraDayRate) {
          leftHtml += '<div class="qc-slider-row"><div class="qc-slider-top"><span>Additional rental days beyond package</span><span>' + (state.extraDays ? '+' + state.extraDays + ' days (+' + fmt(state.extraDays * cfg.extraDayRate) + ')' : '0 extra days') + '</span></div>' +
            '<input type="range" min="0" max="14" step="1" value="' + state.extraDays + '" data-slider="extraDays"/></div>';
        }
        if (cfg.overweightRate) {
          leftHtml += '<div class="qc-slider-row"><div class="qc-slider-top"><span>Estimated weight above included allowance (' + fmt(cfg.overweightRate) + '/ton)</span><span>' + (state.extraTons ? '+' + state.extraTons.toFixed(1) + ' tons (+' + fmt(state.extraTons * cfg.overweightRate) + ')' : 'Within included weight') + '</span></div>' +
            '<input type="range" min="0" max="4" step="0.5" value="' + state.extraTons + '" data-slider="extraTons"/></div>';
        }
        if (cfg.extraMileRate) {
          leftHtml += '<div class="qc-slider-row"><div class="qc-slider-top"><span>Distance beyond ' + (cfg.includedMiles || 25) + ' mi service radius (' + fmt(cfg.extraMileRate) + '/mi)</span><span>' + (state.extraMiles ? '+' + state.extraMiles + ' mi (+' + fmt(state.extraMiles * cfg.extraMileRate) + ')' : 'Within free radius') + '</span></div>' +
            '<input type="range" min="0" max="30" step="5" value="' + state.extraMiles + '" data-slider="extraMiles"/></div>';
        }
        leftHtml += '</div>';
      }

      if (cfg.addons && cfg.addons.length) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + esc(cfg.addonsHeading || 'Special Items & Add-Ons') + '</div><span class="qc-hint">Optional surcharges</span></div>' +
          '<div class="qc-addons">' +
          cfg.addons.map(function (a) {
            var q = state.addons[a.id] || 0;
            if (a.price == null && a.priceLow == null) {
              return '<div class="qc-addon-row' + (q ? ' active' : '') + '">' +
                '<div class="qc-addon-info"><strong>' + esc(a.name) + '</strong><span>Quoted on-site' + (a.note ? ' · ' + esc(a.note) : '') + '</span></div>' +
                '<button type="button" class="qc-pill' + (q ? ' active' : '') + '" data-addon-toggle="' + a.id + '">' + (q ? 'Added' : '+ Request') + '</button>' +
                '</div>';
            }
            var pTxt = (a.priceLow != null && a.priceHigh != null && a.priceLow !== a.priceHigh)
              ? fmt(a.priceLow) + '–' + fmt(a.priceHigh)
              : fmt(a.price != null ? a.price : a.priceLow);
            var unitSuffix = a.perHour ? '/hr each' : ' each';
            var noteStr = a.note || '';
            var skipNote = noteStr && noteStr.indexOf(pTxt) !== -1 && noteStr.length < pTxt.length + 22;
            return '<div class="qc-addon-row' + (q > 0 ? ' active' : '') + '">' +
              '<div class="qc-addon-info"><strong>' + esc(a.name) + '</strong><span>' + (skipNote ? esc(noteStr) : (pTxt + unitSuffix + (noteStr ? ' · ' + esc(noteStr) : ''))) + '</span></div>' +
              '<div class="qc-mini-ctrl"><button type="button" data-addon-dec="' + a.id + '">−</button><span>' + q + '</span><button type="button" data-addon-inc="' + a.id + '">+</button></div>' +
              '</div>';
          }).join('') +
          '</div></div>';
      }

      if ((cfg.paymentOptions && cfg.paymentOptions.length) || cfg.curbsideToggle) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>Pickup &amp; Payment Options</div></div>';
        if (cfg.curbsideToggle) {
          leftHtml += '<div class="qc-seg" style="margin-bottom:10px;">' +
            '<button type="button" class="qc-pill' + (!state.curbside ? ' active' : '') + '" data-curb="0">Full-Service (We haul from anywhere)</button>' +
            '<button type="button" class="qc-pill' + (state.curbside ? ' active' : '') + '" data-curb="1">Curbside Pickup (Items already outside)</button>' +
            '</div>';
        }
        if (cfg.paymentOptions && cfg.paymentOptions.length) {
          leftHtml += '<div class="qc-seg">' +
            cfg.paymentOptions.map(function (po, i) {
              return '<button type="button" class="qc-pill' + (i === state.paymentIdx ? ' active' : '') + '" data-pay="' + i + '">' + esc(po.label) + '</button>';
            }).join('') +
            '</div>';
        }
        leftHtml += '</div>';
      }

      var totalStr = calc.low === calc.high
        ? fmt(calc.low) + (calc.hasPlus ? '+' : '')
        : fmt(calc.low) + ' – ' + fmt(calc.high) + (calc.hasPlus ? '+' : '');
      var summaryText = buildSummaryText(calc);
      var smsHref = 'sms:' + cfg.phoneClean + '?body=' + encodeURIComponent(summaryText);
      var telHref = 'tel:' + cfg.phoneClean;

      var leadDrawerHtml = '';
      if (state.leadOpen) {
        leadDrawerHtml =
          '<div class="qc-lead-box">' +
          '  <h5>Lock In Estimate &amp; Request Callback</h5>' +
          '  <p class="qc-lead-sub">Preview of the built-in lead capture — on your live site, this submits straight to your inbox or CRM.</p>' +
          '  <form id="qc-lead-form">' +
          '    <div class="qc-field"><label>Your Name</label><input id="qc-f-name" type="text" required placeholder="Alex Morgan" value="' + esc(state.leadName) + '"/></div>' +
          '    <div class="qc-field-row">' +
          '      <div class="qc-field"><label>Phone Number</label><input id="qc-f-phone" type="tel" required placeholder="(555) 234-5678" value="' + esc(state.leadPhone) + '"/></div>' +
          '      <div class="qc-field"><label>ZIP Code</label><input id="qc-f-zip" type="text" placeholder="Optional" value="' + esc(state.leadZip) + '"/></div>' +
          '    </div>' +
          '    <div class="qc-field"><label>Preferred Timing</label><select id="qc-f-when">' +
          ['ASAP / Today', 'Tomorrow', 'This week', 'Next 2 weeks'].map(function (o) {
            return '<option' + (state.leadWhen === o ? ' selected' : '') + '>' + o + '</option>';
          }).join('') +
          '    </select></div>' +
          '    <button type="submit" class="qc-btn-primary">Preview Lead Notification</button>' +
          '  </form>' +
          (state.leadSubmitted ?
            '<div class="qc-ticket"><strong>What arrives in ' + esc(cfg.companyName) + '\'s inbox/SMS:</strong>' +
            '<pre>' + esc(state.leadSubmitted) + '</pre>' +
            '<span>Prototype preview only — no external data was transmitted.</span></div>' : '') +
          '</div>';
      }

      var rightHtml =
        '<div class="qc-card qc-summary">' +
        '  <div class="qc-sum-kicker">Instant Estimated Total</div>' +
        '  <div class="qc-sum-total">' + totalStr + '</div>' +
        '  <p class="qc-sum-sub">' + esc(cfg.estimateSub || 'Calculated from published rates. Final price confirmed on-site / upon booking.') + '</p>' +
        '  <div class="qc-lines">' +
        calc.lines.map(function (l) {
          return '<div class="qc-line"><span>' + esc(l.label) + '</span><span>' + esc(l.value) + '</span></div>';
        }).join('') +
        (cfg.mode === 'dumpster' ? '<div class="qc-line muted"><span>Material type</span><span>' + esc((DEBRIS_TYPES.filter(function (d) { return d.id === state.debrisId; })[0] || DEBRIS_TYPES[0]).label) + '</span></div>' : '') +
        (cfg.curbsideToggle && state.curbside ? '<div class="qc-line muted"><span>Pickup mode</span><span>Curbside requested</span></div>' : '') +
        '  </div>' +
        (cfg.disclaimerNote ? '<div class="qc-note-box">' + esc(cfg.disclaimerNote) + '</div>' : '') +
        '  <div class="qc-cta-stack">' +
        '    <button type="button" class="qc-btn-lead" id="qc-lead-toggle">' + (state.leadOpen ? 'Hide Booking Request Form' : 'Request Callback With This Quote') + '</button>' +
        '    <a class="qc-btn-primary" href="' + telHref + '">Call ' + esc(cfg.phoneDisplay) + ' to Book</a>' +
        '    <div class="qc-cta-row">' +
        (cfg.enableSms ? '      <a class="qc-btn-secondary" href="' + smsHref + '">Text Estimate</a>' : '') +
        '      <button type="button" class="qc-btn-secondary" id="qc-copy-btn">Copy Quote</button>' +
        (!cfg.enableSms ? '      <button type="button" class="qc-btn-secondary" id="qc-print-btn">Print / PDF</button>' : '') +
        '    </div>' +
        (cfg.enableSms ? '    <button type="button" class="qc-btn-secondary" id="qc-print-btn">Save / Print Quote Summary</button>' : '') +
        '  </div>' +
        leadDrawerHtml +
        '  <div class="qc-copied" id="qc-copied-msg"></div>' +
        '  <div class="qc-trust-row"><span>✓ No obligation</span><span>✓ Exact posted rates</span><span>✓ Mobile-ready</span></div>' +
        '</div>';

      root.innerHTML =
        '<div class="qc-top">' +
        '  <div>' +
        '    <div class="qc-top-kicker"><span class="qc-top-dot"></span>Instant Online Estimate</div>' +
        '    <h1 class="qc-brand-title">' + esc(cfg.title) + '</h1>' +
        '    <p class="qc-brand-sub">' + esc(cfg.subtitle) + '</p>' +
        '  </div>' +
        '  <div class="qc-top-actions">' +
        '    <a class="qc-top-phone" href="' + telHref + '">Call ' + esc(cfg.phoneDisplay) + '</a>' +
        '  </div>' +
        '</div>' +
        '<div class="qc-grid">' +
        '  <div class="qc-card">' + leftHtml + '</div>' +
        '  <div>' + rightHtml + '</div>' +
        '</div>';

      bindEvents(summaryText, totalStr);
      mountOwnerPriceEditor();
    }

    function autoSelectTierFromItems() {
      var totalUnits = 0;
      (cfg.itemHelper || []).forEach(function (it) { totalUnits += (state.items[it.id] || 0) * it.units; });
      if (totalUnits <= 0) return;
      var tiers = activeTiers();
      var chosen = tiers.length - 1;
      for (var i = 0; i < tiers.length; i++) {
        if (tiers[i].maxUnits != null && totalUnits <= tiers[i].maxUnits) {
          chosen = i; break;
        }
      }
      state.tierIdx = chosen;
    }

    function bindEvents(summaryText, totalStr) {
      root.querySelectorAll('[data-track]').forEach(function (el) {
        el.onclick = function () {
          state.trackIdx = parseInt(el.getAttribute('data-track'), 10);
          state.tierIdx = Math.min(state.tierIdx, activeTiers().length - 1);
          render();
        };
      });
      root.querySelectorAll('[data-proj]').forEach(function (el) {
        el.onclick = function () { state.tierIdx = parseInt(el.getAttribute('data-proj'), 10); render(); };
      });
      root.querySelectorAll('[data-tier]').forEach(function (el) {
        el.onclick = function () { state.tierIdx = parseInt(el.getAttribute('data-tier'), 10); render(); };
      });
      root.querySelectorAll('[data-debris]').forEach(function (el) {
        el.onclick = function () { state.debrisId = el.getAttribute('data-debris'); render(); };
      });
      root.querySelectorAll('[data-dur]').forEach(function (el) {
        el.onclick = function () { state.durationIdx = parseInt(el.getAttribute('data-dur'), 10); render(); };
      });
      root.querySelectorAll('[data-curb]').forEach(function (el) {
        el.onclick = function () { state.curbside = el.getAttribute('data-curb') === '1'; render(); };
      });
      root.querySelectorAll('[data-pay]').forEach(function (el) {
        el.onclick = function () { state.paymentIdx = parseInt(el.getAttribute('data-pay'), 10); render(); };
      });
      root.querySelectorAll('[data-addon-inc]').forEach(function (el) {
        el.onclick = function () { var id = el.getAttribute('data-addon-inc'); state.addons[id] = Math.min(20, (state.addons[id] || 0) + 1); render(); };
      });
      root.querySelectorAll('[data-addon-dec]').forEach(function (el) {
        el.onclick = function () { var id = el.getAttribute('data-addon-dec'); state.addons[id] = Math.max(0, (state.addons[id] || 0) - 1); render(); };
      });
      root.querySelectorAll('[data-addon-toggle]').forEach(function (el) {
        el.onclick = function () { var id = el.getAttribute('data-addon-toggle'); state.addons[id] = state.addons[id] ? 0 : 1; render(); };
      });
      root.querySelectorAll('[data-preset]').forEach(function (el) {
        el.onclick = function () {
          var pr = JUNK_PRESETS[parseInt(el.getAttribute('data-preset'), 10)];
          Object.keys(state.items).forEach(function (k) { state.items[k] = 0; });
          Object.keys(pr.items).forEach(function (k) { if (state.items[k] !== undefined) state.items[k] = pr.items[k]; });
          autoSelectTierFromItems();
          render();
        };
      });
      root.querySelectorAll('[data-item-inc]').forEach(function (el) {
        el.onclick = function () {
          var id = el.getAttribute('data-item-inc');
          state.items[id] = Math.min(30, (state.items[id] || 0) + 1);
          autoSelectTierFromItems();
          render();
        };
      });
      root.querySelectorAll('[data-item-dec]').forEach(function (el) {
        el.onclick = function () {
          var id = el.getAttribute('data-item-dec');
          state.items[id] = Math.max(0, (state.items[id] || 0) - 1);
          autoSelectTierFromItems();
          render();
        };
      });
      var clr = root.querySelector('[data-clear-items]');
      if (clr) clr.onclick = function () {
        Object.keys(state.items).forEach(function (k) { state.items[k] = 0; });
        render();
      };
      root.querySelectorAll('[data-slider]').forEach(function (el) {
        el.oninput = function () { state[el.getAttribute('data-slider')] = parseFloat(el.value); render(); };
      });
      var us = root.querySelector('[data-unit-slider]');
      if (us) {
        us.oninput = function () { state.unitQty[state.trackIdx + ':' + state.tierIdx] = parseFloat(us.value); render(); };
      }
      var leadToggle = document.getElementById('qc-lead-toggle');
      if (leadToggle) {
        leadToggle.onclick = function () { state.leadOpen = !state.leadOpen; render(); };
      }
      var leadForm = document.getElementById('qc-lead-form');
      if (leadForm) {
        leadForm.onsubmit = function (e) {
          e.preventDefault();
          state.leadName = (document.getElementById('qc-f-name') || {}).value || '';
          state.leadPhone = (document.getElementById('qc-f-phone') || {}).value || '';
          state.leadZip = (document.getElementById('qc-f-zip') || {}).value || '';
          state.leadWhen = (document.getElementById('qc-f-when') || {}).value || 'This week';
          state.leadSubmitted =
            'NEW QUOTE LEAD — ' + totalStr + '\n' +
            'Customer: ' + state.leadName + ' | Tel: ' + state.leadPhone + (state.leadZip ? ' | ZIP: ' + state.leadZip : '') + '\n' +
            'Timing: ' + state.leadWhen + '\n' +
            summaryText;
          render();
        };
      }
      var copyBtn = document.getElementById('qc-copy-btn');
      if (copyBtn) {
        copyBtn.onclick = function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summaryText).then(function () {
              var m = document.getElementById('qc-copied-msg');
              if (m) m.textContent = 'Quote summary copied to clipboard.';
            });
          } else {
            var m = document.getElementById('qc-copied-msg');
            if (m) m.textContent = summaryText.replace(/\n/g, ' | ');
          }
        };
      }
      var printBtn = document.getElementById('qc-print-btn');
      if (printBtn) {
        printBtn.onclick = function () { window.print(); };
      }
    }

    render();
  };
})();

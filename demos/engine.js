/* QuoteCraft Studio — Zero-dependency Interactive Estimator Engine v2 */
(function () {
  function fmt(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function renderTruckSVG(fillRatio, accent, label) {
    var clamped = Math.max(0.08, Math.min(1, fillRatio));
    var bedX = 18, bedY = 26, bedW = 114, bedH = 52;
    var fillW = Math.round(bedW * clamped);
    return (
      '<svg viewBox="0 0 210 112" xmlns="http://www.w3.org/2000/svg" aria-label="Truck load visualizer">' +
      '  <rect x="' + bedX + '" y="' + bedY + '" width="' + bedW + '" height="' + bedH + '" rx="5" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-width="2"/>' +
      '  <rect x="' + (bedX + 2) + '" y="' + (bedY + 2) + '" width="' + Math.max(8, fillW - 4) + '" height="' + (bedH - 4) + '" rx="3" fill="' + accent + '" fill-opacity="0.88"/>' +
      '  <line x1="' + (bedX + bedW * 0.25) + '" y1="' + bedY + '" x2="' + (bedX + bedW * 0.25) + '" y2="' + (bedY + bedH) + '" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="3 3"/>' +
      '  <line x1="' + (bedX + bedW * 0.5) + '" y1="' + bedY + '" x2="' + (bedX + bedW * 0.5) + '" y2="' + (bedY + bedH) + '" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="3 3"/>' +
      '  <line x1="' + (bedX + bedW * 0.75) + '" y1="' + bedY + '" x2="' + (bedX + bedW * 0.75) + '" y2="' + (bedY + bedH) + '" stroke="currentColor" stroke-opacity="0.18" stroke-dasharray="3 3"/>' +
      '  <path d="M136 42 H174 L190 60 V78 H136 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linejoin="round"/>' +
      '  <path d="M144 47 H170 L181 59 H144 Z" fill="currentColor" fill-opacity="0.08"/>' +
      '  <line x1="14" y1="82" x2="194" y2="82" stroke="currentColor" stroke-opacity="0.32" stroke-width="3" stroke-linecap="round"/>' +
      '  <circle cx="52" cy="88" r="12" fill="currentColor" fill-opacity="0.85"/><circle cx="52" cy="88" r="5" fill="#fff" fill-opacity="0.8"/>' +
      '  <circle cx="164" cy="88" r="12" fill="currentColor" fill-opacity="0.85"/><circle cx="164" cy="88" r="5" fill="#fff" fill-opacity="0.8"/>' +
      '  <text x="' + (bedX + bedW / 2) + '" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" fill-opacity="0.72">' + label + '</text>' +
      '</svg>'
    );
  }

  function renderDumpsterSVG(yards, maxYards, accent, dims) {
    var ratio = Math.max(0.32, Math.min(1, yards / (maxYards || 40)));
    var h = Math.round(30 + ratio * 34);
    var yTop = 82 - h;
    var w = Math.round(108 + ratio * 54);
    var xLeft = Math.round((210 - w) / 2);
    return (
      '<svg viewBox="0 0 210 112" xmlns="http://www.w3.org/2000/svg" aria-label="Dumpster size visualizer">' +
      '  <polygon points="' + xLeft + ',' + yTop + ' ' + (xLeft + w) + ',' + yTop + ' ' + (xLeft + w - 10) + ',82 ' + (xLeft + 10) + ',82" fill="' + accent + '" fill-opacity="0.88" stroke="currentColor" stroke-opacity="0.28" stroke-width="2"/>' +
      '  <line x1="' + (xLeft + w * 0.33) + '" y1="' + yTop + '" x2="' + (xLeft + w * 0.35) + '" y2="82" stroke="#fff" stroke-opacity="0.28" stroke-width="2"/>' +
      '  <line x1="' + (xLeft + w * 0.67) + '" y1="' + yTop + '" x2="' + (xLeft + w * 0.65) + '" y2="82" stroke="#fff" stroke-opacity="0.28" stroke-width="2"/>' +
      '  <rect x="' + (xLeft + 12) + '" y="82" width="' + (w - 24) + '" height="6" rx="2" fill="currentColor" fill-opacity="0.5"/>' +
      '  <text x="105" y="' + Math.round(yTop + h / 2 + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">' + yards + ' YD</text>' +
      '  <text x="105" y="102" text-anchor="middle" font-size="10.5" font-weight="600" fill="currentColor" fill-opacity="0.72">' + (dims || '') + '</text>' +
      '</svg>'
    );
  }

  function renderServiceSVG(kind, accent, badge, sub) {
    var label = (badge || 'SERVICE').slice(0, 18);
    var subTxt = (sub || '').slice(0, 26);
    if (kind === 'window') {
      return (
        '<svg viewBox="0 0 210 112" xmlns="http://www.w3.org/2000/svg" aria-label="Window cleaning visualizer">' +
        '  <rect x="52" y="14" width="106" height="72" rx="6" fill="' + accent + '" fill-opacity="0.14" stroke="' + accent + '" stroke-width="2.5"/>' +
        '  <line x1="105" y1="14" x2="105" y2="86" stroke="' + accent + '" stroke-width="2.2"/>' +
        '  <line x1="52" y1="50" x2="158" y2="50" stroke="' + accent + '" stroke-width="2.2"/>' +
        '  <line x1="65" y1="24" x2="82" y2="41" stroke="#fff" stroke-opacity="0.75" stroke-width="3" stroke-linecap="round"/>' +
        '  <line x1="118" y1="58" x2="136" y2="76" stroke="#fff" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round"/>' +
        '  <rect x="44" y="84" width="122" height="5" rx="2.5" fill="currentColor" fill-opacity="0.35"/>' +
        '  <text x="105" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" fill-opacity="0.76">' + subTxt + '</text>' +
        '</svg>'
      );
    }
    if (kind === 'epoxy') {
      return (
        '<svg viewBox="0 0 210 112" xmlns="http://www.w3.org/2000/svg" aria-label="Garage floor coating visualizer">' +
        '  <polygon points="48,26 162,26 190,82 20,82" fill="' + accent + '" fill-opacity="0.82" stroke="currentColor" stroke-opacity="0.3" stroke-width="2"/>' +
        '  <line x1="76" y1="26" x2="62" y2="82" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5"/>' +
        '  <line x1="134" y1="26" x2="148" y2="82" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5"/>' +
        '  <line x1="34" y1="54" x2="176" y2="54" stroke="#fff" stroke-opacity="0.25" stroke-width="1.5"/>' +
        '  <circle cx="85" cy="40" r="2.2" fill="#fff" fill-opacity="0.75"/><circle cx="122" cy="66" r="2.2" fill="#fff" fill-opacity="0.75"/>' +
        '  <circle cx="145" cy="42" r="1.8" fill="#fff" fill-opacity="0.65"/><circle cx="65" cy="68" r="2" fill="#fff" fill-opacity="0.65"/>' +
        '  <text x="105" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">' + label + '</text>' +
        '  <text x="105" y="102" text-anchor="middle" font-size="10.5" font-weight="600" fill="currentColor" fill-opacity="0.74">' + subTxt + '</text>' +
        '</svg>'
      );
    }
    if (kind === 'moving') {
      return (
        '<svg viewBox="0 0 210 112" xmlns="http://www.w3.org/2000/svg" aria-label="Moving crew visualizer">' +
        '  <rect x="20" y="22" width="112" height="56" rx="5" fill="' + accent + '" fill-opacity="0.88" stroke="currentColor" stroke-opacity="0.25" stroke-width="2"/>' +
        '  <text x="76" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">' + label + '</text>' +
        '  <path d="M136 40 H174 L190 58 V78 H136 Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" stroke-linejoin="round"/>' +
        '  <circle cx="54" cy="86" r="11" fill="currentColor" fill-opacity="0.85"/><circle cx="54" cy="86" r="4.5" fill="#fff" fill-opacity="0.85"/>' +
        '  <circle cx="164" cy="86" r="11" fill="currentColor" fill-opacity="0.85"/><circle cx="164" cy="86" r="4.5" fill="#fff" fill-opacity="0.85"/>' +
        '  <text x="105" y="108" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor" fill-opacity="0.72">' + subTxt + '</text>' +
        '</svg>'
      );
    }
    // Exterior / Pressure Wash default
    return (
      '<svg viewBox="0 0 210 112" xmlns="http://www.w3.org/2000/svg" aria-label="Exterior wash visualizer">' +
      '  <polygon points="105,14 44,50 166,50" fill="' + accent + '" fill-opacity="0.88"/>' +
      '  <rect x="56" y="50" width="98" height="36" rx="3" fill="' + accent + '" fill-opacity="0.16" stroke="' + accent + '" stroke-width="2"/>' +
      '  <rect x="94" y="62" width="22" height="24" rx="2" fill="' + accent + '" fill-opacity="0.65"/>' +
      '  <circle cx="32" cy="36" r="4" fill="' + accent + '" fill-opacity="0.75"/>' +
      '  <circle cx="178" cy="34" r="3.5" fill="' + accent + '" fill-opacity="0.6"/>' +
      '  <circle cx="184" cy="54" r="2.8" fill="' + accent + '" fill-opacity="0.5"/>' +
      '  <text x="105" y="103" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" fill-opacity="0.76">' + (subTxt || label) + '</text>' +
      '</svg>'
    );
  }

  window.initQuoteCraft = function (cfg) {
    var root = document.getElementById('qc-app');
    if (!root) return;

    var state = {
      trackIdx: 0,
      tierIdx: cfg.defaultTierIdx != null ? cfg.defaultTierIdx : 0,
      durationIdx: 0,
      extraDays: 0,
      extraTons: 0,
      extraMiles: 0,
      unitQty: {},
      addons: {},
      items: {},
      paymentIdx: 0,
      curbside: false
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
        // Junk removal or flat/range service tier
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
          if (a.perHour && activeHours) {
            suffix = ' (' + qty + ' × ' + activeHours + ' hrs)';
          } else if (qty > 1) {
            suffix = ' × ' + qty;
          }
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
      var parts = [
        cfg.companyName + ' — Instant Estimate: ' + priceTxt
      ];
      calc.lines.forEach(function (l) { parts.push('• ' + l.label + ': ' + l.value); });
      if (cfg.curbsideToggle && state.curbside) parts.push('• Curbside pickup selected');
      parts.push('Estimated using published rates (' + cfg.sourceUrl + ').');
      return parts.join('\n');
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
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + (cfg.tracksHeading || 'Select Job Type') + '</div></div>' +
          '<div class="qc-seg">' +
          cfg.tracks.map(function (tr, i) {
            return '<button type="button" class="qc-pill' + (i === state.trackIdx ? ' active' : '') + '" data-track="' + i + '">' + tr.name + '</button>';
          }).join('') +
          '</div></div>';
      }

      if (cfg.projects && cfg.projects.length) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>What Project Are You Tackling?</div><span class="qc-hint">Auto-selects recommended size</span></div>' +
          '<div class="qc-seg">' +
          cfg.projects.map(function (pr) {
            return '<button type="button" class="qc-pill' + (pr.tierIdx === state.tierIdx ? ' active' : '') + '" data-proj="' + pr.tierIdx + '">' + pr.label + '</button>';
          }).join('') +
          '</div></div>';
      }

      if (cfg.itemHelper && cfg.itemHelper.length) {
        var totalUnits = 0;
        cfg.itemHelper.forEach(function (it) { totalUnits += (state.items[it.id] || 0) * it.units; });
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>Quick Item Builder <span class="qc-hint" style="font-weight:500;">(optional)</span></div>' +
          (totalUnits > 0 ? '<button type="button" class="qc-pill" data-clear-items="1" style="padding:4px 9px;font-size:11.5px;">Reset items</button>' : '<span class="qc-hint">Tap items to auto-size your load</span>') +
          '</div>' +
          '<div class="qc-items-grid">' +
          cfg.itemHelper.map(function (it) {
            var q = state.items[it.id] || 0;
            return '<div class="qc-item-btn"><span>' + it.label + '</span>' +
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
        vizSvg = renderTruckSVG(tier.fill || 0.5, accent, tier.vizLabel || (Math.round((tier.fill || 0.5) * 100) + '% of truck'));
      }

      var vizTags = (tier.tags || []).map(function (t) { return '<span class="qc-tag">' + t + '</span>'; }).join('');
      var defaultHeading = cfg.mode === 'dumpster' ? 'Choose Dumpster Size' : (cfg.mode === 'service' ? 'Choose Service Package' : 'Choose Load Size');

      leftHtml += '<div class="qc-step">' +
        '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + (cfg.tierHeading || defaultHeading) + '</div></div>' +
        '<div class="qc-viz">' +
        '  <div>' + vizSvg + '</div>' +
        '  <div class="qc-viz-meta"><h4>' + tier.name + '</h4><p>' + (tier.desc || '') + '</p><div class="qc-viz-tags">' + vizTags + '</div></div>' +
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
            '<span class="qc-opt-name">' + t.shortName + '</span>' +
            '<span class="qc-opt-price">' + pDisp + '</span>' +
            '<span class="qc-opt-sub">' + (t.sub || '') + '</span>' +
            '</button>';
        }).join('') +
        '</div></div>';

      // Dynamic Unit Slider for hourly / per-pane / per-sqft tiers
      if (tier.unitCalc) {
        var uc = tier.unitCalc;
        var qty = getUnitQty(tier, state.tierIdx);
        var qtyFmt = (qty % 1 === 0 ? qty : qty.toFixed(1)) + ' ' + uc.unit;
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + uc.label + '</div>' +
          (uc.minCharge ? '<span class="qc-hint">Minimum charge: ' + fmt(uc.minCharge) + '</span>' : '') +
          '</div>' +
          '<div class="qc-slider-row"><div class="qc-slider-top"><span>' + (uc.sliderHint || 'Adjust quantity') + '</span><span><strong>' + qtyFmt + '</strong></span></div>' +
          '<input type="range" min="' + uc.min + '" max="' + uc.max + '" step="' + (uc.step || 1) + '" value="' + qty + '" data-unit-slider="1"/></div>' +
          '</div>';
      }

      if (cfg.mode === 'dumpster' && (cfg.durations || cfg.extraDayRate || cfg.overweightRate || cfg.extraMileRate)) {
        leftHtml += '<div class="qc-step">' +
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>Rental Period &amp; Extras</div></div>';
        if (cfg.durations && cfg.durations.length) {
          leftHtml += '<div class="qc-seg" style="margin-bottom:10px;">' +
            cfg.durations.map(function (d, i) {
              return '<button type="button" class="qc-pill' + (i === state.durationIdx ? ' active' : '') + '" data-dur="' + i + '">' + d.label + '</button>';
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
          '<div class="qc-step-head"><div class="qc-step-label"><span class="qc-step-num">' + (stepNum++) + '</span>' + (cfg.addonsHeading || 'Special Items &amp; Add-Ons') + '</div><span class="qc-hint">Optional surcharges</span></div>' +
          '<div class="qc-addons">' +
          cfg.addons.map(function (a) {
            var q = state.addons[a.id] || 0;
            if (a.price == null && a.priceLow == null) {
              return '<div class="qc-addon-row">' +
                '<div class="qc-addon-info"><strong>' + a.name + '</strong><span>Quoted on-site' + (a.note ? ' · ' + a.note : '') + '</span></div>' +
                '<button type="button" class="qc-pill' + (q ? ' active' : '') + '" data-addon-toggle="' + a.id + '">' + (q ? 'Added' : '+ Request') + '</button>' +
                '</div>';
            }
            var pTxt;
            if (a.priceLow != null && a.priceHigh != null && a.priceLow !== a.priceHigh) {
              pTxt = fmt(a.priceLow) + '–' + fmt(a.priceHigh);
            } else {
              pTxt = fmt(a.price != null ? a.price : a.priceLow);
            }
            var unitSuffix = a.perHour ? '/hr each' : ' each';
            return '<div class="qc-addon-row">' +
              '<div class="qc-addon-info"><strong>' + a.name + '</strong><span>' + pTxt + unitSuffix + (a.note ? ' · ' + a.note : '') + '</span></div>' +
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
              return '<button type="button" class="qc-pill' + (i === state.paymentIdx ? ' active' : '') + '" data-pay="' + i + '">' + po.label + '</button>';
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

      var rightHtml =
        '<div class="qc-card qc-summary">' +
        '  <div class="qc-sum-kicker">Instant Estimated Total</div>' +
        '  <div class="qc-sum-total">' + totalStr + '</div>' +
        '  <p class="qc-sum-sub">' + (cfg.estimateSub || 'Calculated from published rates. Final price confirmed on-site / upon booking.') + '</p>' +
        '  <div class="qc-lines">' +
        calc.lines.map(function (l) {
          return '<div class="qc-line"><span>' + l.label + '</span><span>' + l.value + '</span></div>';
        }).join('') +
        (cfg.curbsideToggle && state.curbside ? '<div class="qc-line muted"><span>Pickup mode</span><span>Curbside requested</span></div>' : '') +
        '  </div>' +
        (cfg.disclaimerNote ? '<div class="qc-note-box">' + cfg.disclaimerNote + '</div>' : '') +
        '  <div class="qc-cta-stack">' +
        '    <a class="qc-btn-primary" href="' + telHref + '">Call ' + cfg.phoneDisplay + ' to Book</a>' +
        (cfg.enableSms ? '    <a class="qc-btn-secondary" href="' + smsHref + '">Text This Estimate to ' + cfg.phoneDisplay + '</a>' : '') +
        '    <button type="button" class="qc-btn-secondary" id="qc-copy-btn">Copy Quote Breakdown</button>' +
        '  </div>' +
        '  <div class="qc-copied" id="qc-copied-msg"></div>' +
        '</div>';

      root.innerHTML =
        '<div class="qc-top">' +
        '  <div><h1 class="qc-brand-title">' + cfg.title + '</h1><p class="qc-brand-sub">' + cfg.subtitle + '</p></div>' +
        '  <a class="qc-top-phone" href="' + telHref + '">' + cfg.phoneDisplay + '</a>' +
        '</div>' +
        '<div class="qc-grid">' +
        '  <div class="qc-card">' + leftHtml + '</div>' +
        '  <div>' + rightHtml + '</div>' +
        '</div>';

      bindEvents(summaryText);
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

    function bindEvents(summaryText) {
      root.querySelectorAll('[data-track]').forEach(function (el) {
        el.onclick = function () {
          state.trackIdx = parseInt(el.getAttribute('data-track'), 10);
          state.tierIdx = Math.min(state.tierIdx, activeTiers().length - 1);
          render();
        };
      });
      root.querySelectorAll('[data-proj]').forEach(function (el) {
        el.onclick = function () {
          state.tierIdx = parseInt(el.getAttribute('data-proj'), 10);
          render();
        };
      });
      root.querySelectorAll('[data-tier]').forEach(function (el) {
        el.onclick = function () {
          state.tierIdx = parseInt(el.getAttribute('data-tier'), 10);
          render();
        };
      });
      root.querySelectorAll('[data-dur]').forEach(function (el) {
        el.onclick = function () {
          state.durationIdx = parseInt(el.getAttribute('data-dur'), 10);
          render();
        };
      });
      root.querySelectorAll('[data-curb]').forEach(function (el) {
        el.onclick = function () {
          state.curbside = el.getAttribute('data-curb') === '1';
          render();
        };
      });
      root.querySelectorAll('[data-pay]').forEach(function (el) {
        el.onclick = function () {
          state.paymentIdx = parseInt(el.getAttribute('data-pay'), 10);
          render();
        };
      });
      root.querySelectorAll('[data-addon-inc]').forEach(function (el) {
        el.onclick = function () {
          var id = el.getAttribute('data-addon-inc');
          state.addons[id] = Math.min(20, (state.addons[id] || 0) + 1);
          render();
        };
      });
      root.querySelectorAll('[data-addon-dec]').forEach(function (el) {
        el.onclick = function () {
          var id = el.getAttribute('data-addon-dec');
          state.addons[id] = Math.max(0, (state.addons[id] || 0) - 1);
          render();
        };
      });
      root.querySelectorAll('[data-addon-toggle]').forEach(function (el) {
        el.onclick = function () {
          var id = el.getAttribute('data-addon-toggle');
          state.addons[id] = state.addons[id] ? 0 : 1;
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
        el.oninput = function () {
          var k = el.getAttribute('data-slider');
          state[k] = parseFloat(el.value);
          render();
        };
      });
      var us = root.querySelector('[data-unit-slider]');
      if (us) {
        us.oninput = function () {
          var key = state.trackIdx + ':' + state.tierIdx;
          state.unitQty[key] = parseFloat(us.value);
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
    }

    render();
  };
})();

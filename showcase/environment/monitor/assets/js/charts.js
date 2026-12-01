// EcoPulse — lightweight SVG chart component (Grafana-inspired axes + hover tooltip)
// No dependencies. GSChart.line(containerId, opts) / GSChart.bar(containerId, opts)
(function () {
  function niceStep(range, ticks) {
    if (range <= 0) range = 1;
    var rough = range / ticks;
    var mag = Math.pow(10, Math.floor(Math.log10(rough)));
    var norm = rough / mag;
    var step;
    if (norm < 1.5) step = 1;
    else if (norm < 3) step = 2;
    else if (norm < 7) step = 5;
    else step = 10;
    return step * mag;
  }

  function buildTicks(min, max, count) {
    if (min === max) { min -= 1; max += 1; }
    var step = niceStep(max - min, count);
    var niceMin = Math.floor(min / step) * step;
    var niceMax = Math.ceil(max / step) * step;
    var ticks = [];
    for (var v = niceMin; v <= niceMax + step * 0.001; v += step) {
      ticks.push(Math.round(v * 10000) / 10000);
    }
    return ticks;
  }

  function fmtNum(n) {
    if (Math.abs(n) >= 1000) {
      var k = n / 1000;
      return (Math.round(k * 10) / 10) + 'k';
    }
    var r = Math.round(n * 100) / 100;
    return r.toString();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var chartRegistry = {}; // containerId -> { pinIndex(idx), clearPin() } — lets table rows highlight a chart from outside

  // 2-tier thresholds — warning (yellow) is the outer/looser bound, critical (red) the inner/tighter
  // one that matters most. Colors are fixed per tier so severity reads consistently across every chart.
  var TIER_COLOR = { warning: 'var(--warning)', critical: 'var(--error)' };

  // opts.thresholds: array of { series?: <name matching a series>, warningMin?, warningMax?, criticalMin?, criticalMax? }
  // `series` ties a threshold group to one series in a multi-series chart (e.g. COD vs TSS); omit it
  // for single-series charts, where the group applies to series 0.
  function normalizeThresholds(raw, series) {
    if (!raw) return [];
    return raw.map(function (g) {
      var si = 0;
      if (g.series != null) {
        var found = series.findIndex(function (s) { return s.name === g.series; });
        if (found >= 0) si = found;
      }
      return {
        seriesIndex: si,
        warningMin: g.warningMin != null ? g.warningMin : null,
        warningMax: g.warningMax != null ? g.warningMax : null,
        criticalMin: g.criticalMin != null ? g.criticalMin : null,
        criticalMax: g.criticalMax != null ? g.criticalMax : null
      };
    });
  }

  function severityFor(value, g) {
    if (!g || value == null) return null;
    if ((g.criticalMax != null && value > g.criticalMax) || (g.criticalMin != null && value < g.criticalMin)) return 'critical';
    if ((g.warningMax != null && value > g.warningMax) || (g.warningMin != null && value < g.warningMin)) return 'warning';
    return null;
  }

  function ensureEl(containerId) {
    return typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
  }

  // ---------- LINE / AREA CHART ----------
  function line(containerId, opts) {
    var el = ensureEl(containerId);
    if (!el) return;
    opts = opts || {};
    var labels = opts.labels || [];
    var series = opts.series || [];
    if (!labels.length || !series.length) return;

    var W = Math.max(el.clientWidth || 640, 280);
    var H = opts.height || 220;
    var padL = 46, padR = 14, padT = 14, padB = 26;
    var plotW = W - padL - padR, plotH = H - padT - padB;

    // Point count is driven by the series data (source of truth for x positions) — labels only
    // supply the text shown per point. If they disagree in length, this keeps the chart contained
    // inside its viewBox instead of letting later points drift past the right edge.
    var pointCount = series.reduce(function (m, s) { return Math.max(m, s.data.length); }, labels.length);
    if (pointCount !== labels.length) {
      console.warn('GSChart.line: labels.length (' + labels.length + ') != series data length (' + pointCount + ') — check the caller’s data.');
    }

    var thresholdGroups = normalizeThresholds(opts.thresholds, series);

    var allVals = [];
    series.forEach(function (s) { allVals = allVals.concat(s.data); });
    thresholdGroups.forEach(function (g) {
      [g.warningMin, g.warningMax, g.criticalMin, g.criticalMax].forEach(function (v) { if (v != null) allVals.push(v); });
    });
    var min = Math.min.apply(null, allVals);
    var max = Math.max.apply(null, allVals);
    if (opts.startAtZero !== false) min = Math.min(min, 0);
    var ticks = buildTicks(min, max, 4);
    var tMin = ticks[0], tMax = ticks[ticks.length - 1];

    function xPos(i) { return padL + (pointCount > 1 ? (i / (pointCount - 1)) * plotW : plotW / 2); }
    function yPos(v) { return padT + plotH - ((v - tMin) / (tMax - tMin || 1)) * plotH; }

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" class="gs-chart-svg">';
    ticks.forEach(function (t) {
      var y = yPos(t);
      svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" class="gs-grid"/>';
      svg += '<text x="' + (padL - 8) + '" y="' + (y + 3.5).toFixed(1) + '" class="gs-axis-label" text-anchor="end">' + fmtNum(t) + '</text>';
    });
    var xSkip = Math.max(1, Math.ceil(pointCount / Math.max(1, Math.floor(plotW / 58))));
    for (var li = 0; li < pointCount; li++) {
      if (li % xSkip !== 0 && li !== pointCount - 1) continue;
      svg += '<text x="' + xPos(li).toFixed(1) + '" y="' + (H - 7) + '" class="gs-axis-label" text-anchor="middle">' + escapeHtml(labels[li] || '') + '</text>';
    }
    thresholdGroups.forEach(function (g) {
      [
        ['warningMin', g.warningMin, 'warning', '≥'], ['warningMax', g.warningMax, 'warning', '≤'],
        ['criticalMin', g.criticalMin, 'critical', '≥'], ['criticalMax', g.criticalMax, 'critical', '≤']
      ].forEach(function (e) {
        var val = e[1];
        if (val == null) return;
        var tier = e[2], sym = e[3];
        var tColor = TIER_COLOR[tier];
        var ly = yPos(val);
        svg += '<line x1="' + padL + '" y1="' + ly.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ly.toFixed(1) + '" stroke="' + tColor + '" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.9"/>';
        var labelOffset = tier === 'critical' ? -5 : 11;
        var labelY = Math.max(padT + 9, Math.min(padT + plotH - 3, ly + labelOffset));
        svg += '<text x="' + (W - padR) + '" y="' + labelY.toFixed(1) + '" class="gs-threshold-label" text-anchor="end" fill="' + tColor + '">' + sym + fmtNum(val) + '</text>';
      });
    });
    series.forEach(function (s) {
      var pts = s.data.map(function (v, i) { return xPos(i).toFixed(1) + ',' + yPos(v).toFixed(1); }).join(' ');
      if (opts.area) {
        var areaPts = pts + ' ' + xPos(s.data.length - 1).toFixed(1) + ',' + (padT + plotH) + ' ' + xPos(0).toFixed(1) + ',' + (padT + plotH);
        svg += '<polygon points="' + areaPts + '" fill="' + s.color + '" opacity="0.1"/>';
      }
      svg += '<polyline points="' + pts + '" fill="none" stroke="' + s.color + '" stroke-width="2.25" class="gs-line"/>';
    });
    svg += '<g class="gs-hover-layer" style="display:none">';
    svg += '<line class="gs-crosshair" y1="' + padT + '" y2="' + (padT + plotH) + '" x1="0" x2="0"/>';
    series.forEach(function (s, si) {
      svg += '<circle class="gs-hover-dot" r="4" fill="' + s.color + '" data-si="' + si + '" cx="0" cy="0"/>';
    });
    svg += '</g>';
    svg += '<rect class="gs-overlay" x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="transparent"/>';
    svg += '</svg><div class="gs-tooltip"></div>';

    el.classList.add('gs-chart');
    el.innerHTML = svg;
    var api = attachLineHover(el, { W: W, H: H, padL: padL, plotW: plotW, labels: labels, pointCount: pointCount, series: series, xPos: xPos, yPos: yPos, yUnit: opts.yUnit || '', thresholdGroups: thresholdGroups });
    var key = typeof containerId === 'string' ? containerId : el.id;
    if (key) chartRegistry[key] = api;
  }

  function attachLineHover(el, ctx) {
    var svgEl = el.querySelector('svg');
    var overlay = el.querySelector('.gs-overlay');
    var hoverLayer = el.querySelector('.gs-hover-layer');
    var crosshair = el.querySelector('.gs-crosshair');
    var dots = el.querySelectorAll('.gs-hover-dot');
    var tooltip = el.querySelector('.gs-tooltip');
    if (!overlay) return { pinIndex: function () {}, clearPin: function () {} };

    var pinnedIdx = null;

    function renderAtIndex(idx) {
      idx = Math.max(0, Math.min(ctx.pointCount - 1, idx));
      var x = ctx.xPos(idx);
      crosshair.setAttribute('x1', x.toFixed(1));
      crosshair.setAttribute('x2', x.toFixed(1));
      dots.forEach(function (d) {
        var si = +d.getAttribute('data-si');
        d.setAttribute('cx', x.toFixed(1));
        d.setAttribute('cy', ctx.yPos(ctx.series[si].data[idx]).toFixed(1));
      });
      hoverLayer.style.display = '';

      var html = '<div class="gs-tt-head">' + escapeHtml(ctx.labels[idx] || '') + '</div>';
      ctx.series.forEach(function (s, si) {
        var val = s.data[idx];
        var group = ctx.thresholdGroups && ctx.thresholdGroups.filter(function (g) { return g.seriesIndex === si; })[0];
        var sev = severityFor(val, group);
        var rowClass = 'gs-tt-row' + (sev ? ' gs-tt-' + sev : '');
        // In warning/critical state the dot switches to `currentColor` (set via CSS on the row,
        // same tier color as badge-warning/badge-error) instead of the series' own color, so dot +
        // label + value all read as one consistent severity color — matching the badge convention
        // used everywhere else in the UI.
        var dotStyle = sev ? '' : ' style="background:' + s.color + '"';
        html += '<div class="' + rowClass + '"><span class="gs-tt-dot"' + dotStyle + '></span>' +
          escapeHtml(s.name) + '<b>' + val + (ctx.yUnit ? ' ' + ctx.yUnit : '') + '</b></div>';
      });
      tooltip.innerHTML = html;
      tooltip.style.display = 'block';

      var rect = svgEl.getBoundingClientRect();
      var scale = rect.width / ctx.W;
      var pxX = x * scale, pxY = ctx.yPos(ctx.series[0].data[idx]) * scale;
      var ttW = tooltip.offsetWidth || 150;
      var left = pxX + 14;
      if (left + ttW > rect.width) left = pxX - ttW - 14;
      tooltip.style.left = Math.max(0, left) + 'px';
      tooltip.style.top = Math.max(0, pxY - 44) + 'px';
    }

    function move(evt) {
      var rect = svgEl.getBoundingClientRect();
      var scaleX = ctx.W / rect.width;
      var mx = (evt.clientX - rect.left) * scaleX;
      var idx = Math.round(((mx - ctx.padL) / ctx.plotW) * (ctx.pointCount - 1));
      renderAtIndex(idx);
    }
    function leave() {
      if (pinnedIdx != null) { renderAtIndex(pinnedIdx); return; }
      hoverLayer.style.display = 'none';
      tooltip.style.display = 'none';
    }
    overlay.addEventListener('mousemove', move);
    overlay.addEventListener('mouseleave', leave);
    overlay.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) move(e.touches[0]);
    }, { passive: true });

    function pinIndex(idx) {
      pinnedIdx = idx;
      el.classList.add('gs-pinned');
      renderAtIndex(idx);
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    function clearPin() {
      pinnedIdx = null;
      el.classList.remove('gs-pinned');
      hoverLayer.style.display = 'none';
      tooltip.style.display = 'none';
    }

    return { pinIndex: pinIndex, clearPin: clearPin };
  }

  // ---------- GROUPED BAR CHART ----------
  function bar(containerId, opts) {
    var el = ensureEl(containerId);
    if (!el) return;
    opts = opts || {};
    var labels = opts.labels || [];
    var series = opts.series || [];
    if (!labels.length || !series.length) return;

    var W = Math.max(el.clientWidth || 640, 280);
    var H = opts.height || 220;
    var padL = 46, padR = 14, padT = 14, padB = 26;
    var plotW = W - padL - padR, plotH = H - padT - padB;

    var allVals = [];
    series.forEach(function (s) { allVals = allVals.concat(s.data); });
    var max = Math.max.apply(null, allVals);
    var min = Math.min(0, Math.min.apply(null, allVals));
    var ticks = buildTicks(min, max, 4);
    var tMin = ticks[0], tMax = ticks[ticks.length - 1];

    function yPos(v) { return padT + plotH - ((v - tMin) / (tMax - tMin || 1)) * plotH; }
    var groupW = plotW / labels.length;
    var barGap = 4, groupPad = groupW * 0.22;
    var barW = (groupW - groupPad * 2 - barGap * (series.length - 1)) / series.length;

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" class="gs-chart-svg">';
    ticks.forEach(function (t) {
      var y = yPos(t);
      svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" class="gs-grid"/>';
      svg += '<text x="' + (padL - 8) + '" y="' + (y + 3.5).toFixed(1) + '" class="gs-axis-label" text-anchor="end">' + fmtNum(t) + '</text>';
    });

    var groupCenters = [];
    labels.forEach(function (lb, gi) {
      var gx = padL + gi * groupW;
      groupCenters.push(gx + groupW / 2);
      svg += '<g class="gs-bar-group" data-idx="' + gi + '">';
      series.forEach(function (s, si) {
        var bx = gx + groupPad + si * (barW + barGap);
        var v = s.data[gi];
        var by = yPos(v), baseY = yPos(Math.max(tMin, 0));
        var h = Math.abs(baseY - by);
        var top = Math.min(by, baseY);
        svg += '<rect x="' + bx.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(1, h).toFixed(1) + '" fill="' + s.color + '" rx="3" class="gs-bar"/>';
      });
      svg += '<rect class="gs-bar-hit" x="' + gx.toFixed(1) + '" y="' + padT + '" width="' + groupW.toFixed(1) + '" height="' + plotH + '" fill="transparent"/>';
      svg += '</g>';
      svg += '<text x="' + (gx + groupW / 2).toFixed(1) + '" y="' + (H - 7) + '" class="gs-axis-label" text-anchor="middle">' + escapeHtml(lb) + '</text>';
    });
    svg += '<line class="gs-crosshair" style="display:none" y1="' + padT + '" y2="' + (padT + plotH) + '" x1="0" x2="0"/>';
    svg += '</svg><div class="gs-tooltip"></div>';

    el.classList.add('gs-chart');
    el.innerHTML = svg;

    var tooltip = el.querySelector('.gs-tooltip');
    var svgEl = el.querySelector('svg');
    var crosshair = el.querySelector('.gs-crosshair');
    el.querySelectorAll('.gs-bar-group').forEach(function (g) {
      var idx = +g.getAttribute('data-idx');
      g.addEventListener('mousemove', function (evt) {
        var rect = svgEl.getBoundingClientRect();
        var scale = rect.width / W;
        crosshair.style.display = 'none';
        var html = '<div class="gs-tt-head">' + escapeHtml(labels[idx]) + '</div>';
        series.forEach(function (s) {
          html += '<div class="gs-tt-row"><span class="gs-tt-dot" style="background:' + s.color + '"></span>' +
            escapeHtml(s.name) + '<b>' + s.data[idx] + (opts.yUnit ? ' ' + opts.yUnit : '') + '</b></div>';
        });
        tooltip.innerHTML = html;
        tooltip.style.display = 'block';
        var pxX = (evt.clientX - rect.left);
        var ttW = tooltip.offsetWidth || 150;
        var left = pxX + 10;
        if (left + ttW > rect.width) left = pxX - ttW - 10;
        tooltip.style.left = Math.max(0, left) + 'px';
        tooltip.style.top = '4px';
      });
      g.addEventListener('mouseleave', function () { tooltip.style.display = 'none'; });
    });
  }

  window.GSChart = {
    line: line,
    bar: bar,
    // Pin a highlighted point (crosshair + dot + tooltip) on a chart from outside — used when a
    // table row (alert/event) is clicked, so its context becomes visible on the related chart.
    highlightIndex: function (containerId, idx) {
      var api = chartRegistry[containerId];
      if (api) api.pinIndex(idx);
    },
    clearHighlight: function (containerId) {
      var api = chartRegistry[containerId];
      if (api) api.clearPin();
    }
  };
})();

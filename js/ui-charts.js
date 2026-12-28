window.WanderAtlas = window.WanderAtlas || {};

(function () {
  const { esc, formatMoney, convertAmount } = window.WanderAtlas.utils;

  // Crisp zero-dependency SVG Donut chart for Expense Breakdown
  function renderDonutChart(totalsUSD, totalUSD, currency) {
    const cats = window.WanderAtlas.EXPENSE_CATEGORIES;
    const size = 176;
    const stroke = 24;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;

    if (totalUSD <= 0.01) {
      return `
        <div class="chart-flex">
          <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="No expenses recorded">
            <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="var(--bg-subtle)" stroke-width="${stroke}" />
            <text x="50%" y="50%" text-anchor="middle" dy="0.35em" fill="var(--text-muted)" font-size="13" font-weight="600">No spend yet</text>
          </svg>
          <div class="legend-list text-muted text-sm">Add your first expense to visualize spending by category.</div>
        </div>
      `;
    }

    let offset = 0;
    const slices = cats
      .filter((c) => (totalsUSD[c.id] || 0) > 0)
      .map((c) => {
        const val = totalsUSD[c.id] || 0;
        const pct = val / totalUSD;
        const dash = pct * circumference;
        const seg = `<circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="${c.color}" stroke-width="${stroke}" stroke-dasharray="${dash} ${circumference}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${size / 2} ${size / 2})" />`;
        offset += dash;
        return { ...c, val, pct: Math.round(pct * 100), seg };
      });

    return `
      <div class="chart-flex">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Expense breakdown donut chart">
          <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="var(--bg-subtle)" stroke-width="${stroke}" />
          ${slices.map((s) => s.seg).join('')}
          <text x="50%" y="47%" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">TOTAL</text>
          <text x="50%" y="58%" text-anchor="middle" fill="var(--text)" font-size="16" font-weight="800">${esc(formatMoney(totalUSD, currency))}</text>
        </svg>
        <div class="legend-list">
          ${slices
            .sort((a, b) => b.val - a.val)
            .map(
              (s) => `
            <div class="legend-row">
              <div class="flex items-center gap-2">
                <span class="legend-dot" style="background:${s.color}"></span>
                <span>${esc(s.label)}</span>
              </div>
              <span class="fw-bold">${esc(formatMoney(s.val, currency))} <span class="text-muted text-xs">(${s.pct}%)</span></span>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  // Daily spend SVG Bar Chart
  function renderDailyBarChart(trip, currency) {
    const byDate = {};
    (trip.days || []).forEach((d) => {
      if (d.date) byDate[d.date] = 0;
    });
    (trip.expenses || []).forEach((e) => {
      const k = e.date || trip.startDate || 'Other';
      byDate[k] = (byDate[k] || 0) + convertAmount(e.amount, e.currency || 'USD', 'USD');
    });

    const entries = Object.entries(byDate).sort((a, b) => a[0].localeCompare(b[0])).slice(0, 10);
    if (!entries.length) {
      return '<p class="text-muted text-sm">No dated expenses yet.</p>';
    }

    const maxVal = Math.max(...entries.map((e) => e[1]), 10);
    const w = 440;
    const h = 158;
    const barSlot = (w - 28) / entries.length;
    const barW = Math.min(34, Math.max(14, barSlot - 10));

    const bars = entries
      .map(([date, val], i) => {
        const barH = Math.max(3, (val / maxVal) * 102);
        const x = 14 + i * barSlot + (barSlot - barW) / 2;
        const y = 122 - barH;
        const label = date.length >= 10 ? date.slice(5) : date;
        return `
          <g>
            <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="var(--primary)" opacity="${val > 0 ? 0.92 : 0.18}">
              <title>${esc(date)}: ${esc(formatMoney(val, currency))}</title>
            </rect>
            ${val > 0 ? `<text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" fill="var(--text-secondary)" font-size="9.5" font-weight="700">${esc(formatMoney(val, currency).replace(/\.00$/, ''))}</text>` : ''}
            <text x="${x + barW / 2}" y="142" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-weight="600">${esc(label)}</text>
          </g>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block" role="img" aria-label="Daily spending bar chart">
        <line x1="8" y1="122" x2="${w - 8}" y2="122" stroke="var(--border)" stroke-width="1.5" />
        ${bars}
      </svg>
    `;
  }

  // Stylized interactive SVG Continent Map for quick region filtering
  function renderWorldRegionMap(activeRegion, countsByRegion) {
    const regions = [
      { id: 'North America', color: '#2b6cb0', d: 'M60,34 L165,24 L208,58 L192,98 L148,120 L132,144 L108,136 L98,108 L64,78 Z', lx: 122, ly: 76 },
      { id: 'South America', color: '#2f855a', d: 'M132,144 L212,150 L232,194 L200,248 L158,258 L136,214 L126,170 Z', lx: 176, ly: 196 },
      { id: 'Europe', color: '#3b5bdb', d: 'M260,36 L346,28 L358,64 L344,92 L292,94 L264,82 Z', lx: 308, ly: 63 },
      { id: 'Africa', color: '#c05621', d: 'M264,104 L334,102 L364,136 L352,202 L318,228 L292,196 L268,148 Z', lx: 312, ly: 158 },
      { id: 'Asia', color: '#0e7490', d: 'M356,30 L512,32 L538,88 L496,138 L438,148 L398,132 L362,102 Z', lx: 444, ly: 86 },
      { id: 'Oceania', color: '#0284c7', d: 'M468,176 L544,174 L558,216 L516,228 L472,212 Z', lx: 512, ly: 204 }
    ];

    return `
      <div class="region-svg-wrap">
        <svg viewBox="0 0 600 274" style="width:100%;height:auto;display:block" role="img" aria-label="Interactive world regions filter map">
          <rect width="600" height="274" rx="12" fill="var(--bg-subtle)" opacity="0.45" />
          <g stroke="var(--border)" stroke-width="0.6" opacity="0.5" stroke-dasharray="4 4">
            <line x1="0" y1="137" x2="600" y2="137" />
            <line x1="300" y1="0" x2="300" y2="274" />
          </g>
          ${regions
            .map((r) => {
              const isAct = activeRegion === r.id;
              return `
              <g class="map-continent ${isAct ? 'active' : ''}" data-region-pick="${esc(r.id)}" role="button" tabindex="0" aria-label="Filter ${esc(r.id)} (${countsByRegion[r.id] || 0} countries)">
                <path d="${r.d}" fill="${r.color}" opacity="${activeRegion === 'All' || isAct ? 0.88 : 0.34}" stroke="${isAct ? '#ffd166' : 'var(--bg-elevated)'}" stroke-width="${isAct ? 3 : 2}" stroke-linejoin="round" />
                <text x="${r.lx}" y="${r.ly - 3}" text-anchor="middle" fill="#fff" font-size="${r.id === 'South America' ? '9.5' : '11'}" font-weight="800" style="pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,0.45)">${esc(r.id)}</text>
                <text x="${r.lx}" y="${r.ly + 11}" text-anchor="middle" fill="#fff" font-size="9.2" font-weight="600" opacity="0.92" style="pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,0.45)">${countsByRegion[r.id] || 0} countries</text>
              </g>`;
            })
            .join('')}
        </svg>
      </div>
    `;
  }

  window.WanderAtlas.charts = {
    renderDonutChart,
    renderDailyBarChart,
    renderWorldRegionMap
  };
})();

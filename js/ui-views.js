window.WanderAtlas = window.WanderAtlas || {};

(function () {
  const { esc, icon, formatMoney, formatDateShort, convertAmount, buildFlightLinks, buildGroundLinks, buildStayLinks, buildActivityLinks } = window.WanderAtlas.utils;
  const { store, charts } = window.WanderAtlas;

  function regionClass(region) {
    return 'region-' + String(region || 'Asia').replace(/\s+/g, '');
  }

  function renderPartnerCards(links) {
    return `
      <div class="grid-auto">
        ${links
          .map(
            (l) => `
          <a class="partner-card" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
            <span class="partner-logo" style="background:${esc(l.color)}">${esc(l.tag)}</span>
            <span class="partner-info">
              <strong>${esc(l.name)}</strong>
              <small>${esc(l.desc)}</small>
            </span>
            <span class="text-muted">${icon('external', 15)}</span>
          </a>`
          )
          .join('')}
      </div>
    `;
  }

  function tripHeroHTML(trip, guide, subtitle, extraActions = '') {
    const country = guide.country;
    const totalSpent = store.getTripExpensesUSD(trip);
    const liveInfo = window.WanderAtlas._liveCache?.[trip.city || country.name] || null;

    return `
      <section class="hero-banner ${regionClass(country.region)}">
        <div class="hero-content">
          <div class="hero-text">
            <div class="hero-eyebrow">${esc(country.flag)} ${esc(country.name)} · ${esc(country.region)} ${guide.isCurated ? '· ★ Deep Guide' : '· Smart Guide'}</div>
            <h2 class="hero-title">${esc(trip.name)}</h2>
            <p class="hero-desc">${esc(subtitle || guide.tagline)}</p>
            <div class="hero-stats">
              <div class="hero-stat">
                <strong>${esc(trip.numDays)} Days</strong>
                <span>${esc(formatDateShort(trip.startDate))}</span>
              </div>
              <div class="hero-stat">
                <strong>${esc(trip.travelers)} Traveler${trip.travelers > 1 ? 's' : ''}</strong>
                <span>${esc(trip.budgetStyle)} · ${esc(trip.pace)}</span>
              </div>
              <div class="hero-stat">
                <strong>${esc(formatMoney(totalSpent))}</strong>
                <span>of ${esc(formatMoney(trip.budgetUSD))} budget</span>
              </div>
              ${liveInfo?.weather ? `
              <div class="hero-stat">
                <strong>${esc(liveInfo.weather.tempC)}°C</strong>
                <span>${esc(liveInfo.weather.condition)}</span>
              </div>` : ''}
            </div>
            <div class="hero-actions no-print">
              <button class="btn btn-sm hero-btn-light" data-action="fetch-live" data-query="${esc(trip.city || country.capital)}">
                ${icon('cloud', 14)} ${liveInfo ? 'Refresh Live Info' : 'Live Weather & Photo'}
              </button>
              <button class="btn btn-sm hero-btn-outline" data-action="edit-trip">
                ${icon('edit', 14)} Edit Trip
              </button>
              ${extraActions}
            </div>
          </div>
          ${liveInfo?.image ? `<img src="${esc(liveInfo.image)}" alt="${esc(trip.city)}" class="hero-photo-thumb" loading="lazy" />` : ''}
        </div>
      </section>
    `;
  }

  // 1. EXPLORE WORLD (All 195+ countries)
  function renderExplore() {
    const { filters, settings } = store.state;
    const all = window.WanderAtlas.COUNTRIES;
    const currency = settings.displayCurrency;

    const countsByRegion = { All: all.length };
    all.forEach((c) => {
      countsByRegion[c.region] = (countsByRegion[c.region] || 0) + 1;
    });

    const q = (filters.countrySearch || '').trim().toLowerCase();
    const matchedSubregions = [];
    if (q) {
      Object.entries(window.WanderAtlas.SUBREGIONS || {}).forEach(([cCode, subs]) => {
        const parent = store.findCountry(cCode);
        subs.forEach((s) => {
          const hay = `${s.name} ${s.hubCity} ${s.highlights.join(' ')} ${s.dishes.map((d) => d.name).join(' ')} ${parent.name}`.toLowerCase();
          if (hay.includes(q)) matchedSubregions.push({ country: parent, sub: s });
        });
      });
    }

    let list = all.filter((c) => {
      if (filters.region !== 'All' && c.region !== filters.region) return false;
      if (filters.budgetTier !== 'All' && c.budgetTier !== filters.budgetTier) return false;
      if (q) {
        const hay = `${c.name} ${c.capital} ${c.region} ${c.highlights.join(' ')} ${c.dishPreview} ${c.code}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (filters.countrySort === 'budget-asc') list = [...list].sort((a, b) => a.dailyBudgetUSD - b.dailyBudgetUSD);
    else if (filters.countrySort === 'budget-desc') list = [...list].sort((a, b) => b.dailyBudgetUSD - a.dailyBudgetUSD);
    else if (filters.countrySort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else {
      list = [...list].sort((a, b) => {
        const aCur = window.WanderAtlas.GUIDES[a.code] ? 1 : 0;
        const bCur = window.WanderAtlas.GUIDES[b.code] ? 1 : 0;
        if (bCur !== aCur) return bCur - aCur;
        return a.name.localeCompare(b.name);
      });
    }

    const regions = ['All', 'Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'];
    const budgets = ['All', 'Budget', 'Mid-Range', 'Luxury'];
    const deepCount = Object.keys(window.WanderAtlas.GUIDES).length;
    const shownLimit = filters.showAllCountries ? list.length : 48;
    const visible = list.slice(0, shownLimit);

    return `
      <section class="hero-banner">
        <div class="hero-content">
          <div class="hero-text">
            <div class="hero-eyebrow">${icon('globe', 13)} Explore Every Corner of Earth</div>
            <h2 class="hero-title">Plan smarter trips to all ${all.length} countries</h2>
            <p class="hero-desc">Search any country, city, or famous dish to build editable day-by-day itineraries, track shared expenses, discover stays &amp; street food, and launch flights on Skyscanner, Google Flights &amp; Rome2Rio.</p>
            <div class="hero-actions">
              <button class="btn hero-btn-light" data-action="open-new-trip">${icon('plus', 16)} Plan a Custom Trip</button>
              <button class="btn hero-btn-outline" data-nav="itinerary">${icon('calendar', 16)} Open Active Itinerary</button>
            </div>
          </div>
        </div>
      </section>

      <div class="card world-map-card">
        <div class="world-map-grid">
          ${charts.renderWorldRegionMap(filters.region, countsByRegion)}
          <div>
            <h3 class="section-title" style="font-size:18px;margin-bottom:6px">Click a continent to filter</h3>
            <p class="text-secondary text-sm mb-3">Every country includes tailored itinerary generation, local cuisine previews, ride-hailing apps, airport codes, and one-click partner links. <strong>${deepCount} countries</strong> feature extra hand-crafted deep guides marked ★.</p>
            <div class="grid-2" style="gap:8px">
              ${regions.slice(1).map((r) => `
                <button class="btn btn-sm ${filters.region === r ? 'btn-primary' : 'btn-secondary'}" data-region-pick="${esc(r)}" style="justify-content:space-between">
                  <span>${esc(r)}</span>
                  <span class="text-xs" style="opacity:0.8">${countsByRegion[r]}</span>
                </button>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-box">
          <span class="search-ico">${icon('search', 16)}</span>
          <input type="search" class="search-input" id="countrySearchInput" placeholder="Search country, capital, landmark, or dish (e.g. Japan, Ramen, Cairo, Bali, Machu Picchu)..." value="${esc(filters.countrySearch)}" aria-label="Search destinations" />
        </div>
        <select class="compact-select" id="countrySortSelect" aria-label="Sort countries" style="padding:10px 12px">
          <option value="featured" ${filters.countrySort === 'featured' ? 'selected' : ''}>Sort: Featured First</option>
          <option value="name" ${filters.countrySort === 'name' ? 'selected' : ''}>Sort: Name A–Z</option>
          <option value="budget-asc" ${filters.countrySort === 'budget-asc' ? 'selected' : ''}>Sort: Lowest Daily Cost</option>
          <option value="budget-desc" ${filters.countrySort === 'budget-desc' ? 'selected' : ''}>Sort: Highest Daily Cost</option>
        </select>
      </div>

      <div class="flex justify-between items-center wrap gap-2 mb-3">
        <div class="chips" style="margin-bottom:0">
          ${regions.map((r) => `<button class="chip ${filters.region === r ? 'active' : ''}" data-region-pick="${esc(r)}">${esc(r)} (${countsByRegion[r] || 0})</button>`).join('')}
        </div>
        <div class="chips" style="margin-bottom:0">
          ${budgets.map((b) => `<button class="chip ${filters.budgetTier === b ? 'active' : ''}" data-budget-pick="${esc(b)}">${b === 'All' ? 'All Budgets' : esc(b)}</button>`).join('')}
        </div>
      </div>

      <p class="text-muted text-sm mb-3">Showing <strong>${visible.length}</strong> of <strong>${list.length}</strong> matching countries${matchedSubregions.length ? ` · <strong>${matchedSubregions.length}</strong> matching state${matchedSubregions.length > 1 ? 's' : ''}/region${matchedSubregions.length > 1 ? 's' : ''}` : ''}</p>

      ${matchedSubregions.length ? `
        <div class="mb-4">
          <h3 class="section-title mb-2" style="font-size:17px">Matching States &amp; Regions</h3>
          <div class="grid-auto">
            ${matchedSubregions
              .slice(0, 6)
              .map(({ country, sub }) => `
              <article class="card card-hover flex" style="flex-direction:column;height:100%">
                <div class="flex justify-between items-start gap-2 mb-2">
                  <span class="badge badge-accent">${esc(country.flag)} ${esc(country.name)} State/Region</span>
                  <span class="badge badge-neutral">${esc(sub.airport)}</span>
                </div>
                <h4 style="margin:0 0 3px;font-size:16.5px">${esc(sub.name)}</h4>
                <p class="text-xs text-muted mb-2">${esc(sub.hubCity)} · Best: ${esc(sub.bestTime)}</p>
                <p class="text-xs text-secondary mb-3">${esc(sub.tagline)}</p>
                <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px dashed var(--border)">
                  <span class="text-xs text-muted">${esc(sub.dishes?.[0]?.name || '')}</span>
                  <button class="btn btn-primary btn-xs" data-action="quick-plan-state" data-code="${esc(country.code)}" data-city="${esc(sub.name)}">${icon('plus', 12)} Plan ${esc(sub.name)}</button>
                </div>
              </article>`)
              .join('')}
          </div>
        </div>
      ` : ''}

      ${list.length === 0 && matchedSubregions.length === 0 ? `
        <div class="card empty-state">
          <div class="empty-state-icon">🗺️</div>
          <h3>No country matched "${esc(filters.countrySearch)}"</h3>
          <p class="mb-3">Want to visit a specific town or hidden gem? Create a custom trip for that exact city!</p>
          <button class="btn btn-primary" data-action="open-new-trip" data-city="${esc(filters.countrySearch)}">${icon('plus', 15)} Plan Trip to "${esc(filters.countrySearch)}"</button>
        </div>
      ` : `
        <div class="grid-auto">
          ${visible
            .map((c) => {
              const hasGuide = Boolean(window.WanderAtlas.GUIDES[c.code]);
              return `
              <article class="country-card card-hover">
                <div class="country-card-top ${regionClass(c.region)}">
                  <span class="country-card-flag" aria-hidden="true">${esc(c.flag)}</span>
                  <div class="flex gap-2 items-center">
                    ${hasGuide ? `<span class="country-card-code">★ Deep Guide</span>` : ''}
                    <span class="country-card-code">${esc(c.airport)}</span>
                  </div>
                </div>
                <div class="country-card-body">
                  <h3 class="country-card-title">
                    <span>${esc(c.name)}</span>
                  </h3>
                  <p class="country-card-meta">${esc(c.capital)} · ${esc(c.region)} · Best: ${esc(c.bestTime)}</p>
                  <div class="country-highlights">
                    ${c.highlights.slice(0, 3).map((h) => `<span class="badge badge-neutral">${esc(h)}</span>`).join('')}
                  </div>
                  <p class="text-xs text-secondary mb-3"><strong>Famous dish:</strong> ${esc(c.dishPreview)} · <strong>Ride app:</strong> ${esc(c.rideApp)}</p>
                  <div class="country-card-foot">
                    <div>
                      <span class="fw-bold">${esc(formatMoney(c.dailyBudgetUSD, currency))}</span>
                      <span class="text-xs text-muted">/day avg</span>
                    </div>
                    <div class="flex gap-2">
                      <button class="btn btn-primary btn-xs" data-action="quick-plan" data-code="${esc(c.code)}">${icon('plus', 12)} Plan</button>
                    </div>
                  </div>
                </div>
              </article>`;
            })
            .join('')}
        </div>
        ${list.length > shownLimit ? `
          <div class="flex justify-between items-center mt-4 card">
            <span class="text-sm text-secondary">Showing first ${shownLimit} of ${list.length} countries.</span>
            <button class="btn btn-secondary btn-sm" data-action="show-all-countries">Show All ${list.length} Countries</button>
          </div>
        ` : ''}
      `}
    `;
  }

  // 2. ITINERARY BUILDER
  function renderItinerary() {
    const trip = store.getActiveTrip();
    const guide = store.getGuide(trip.countryCode, trip.city);
    const totalActivities = trip.days.reduce((s, d) => s + d.items.length, 0);
    const estActCost = trip.days.reduce((s, d) => s + d.items.reduce((a, i) => a + (Number(i.costUSD) || 0), 0), 0);
    const subregions = window.WanderAtlas.SUBREGIONS?.[trip.countryCode] || [];
    const defaultCity = window.WanderAtlas.GUIDES[trip.countryCode]?.cityDefault || guide.country.capital;

    return `
      ${tripHeroHTML(
        trip,
        guide,
        `Day-by-day plan for ${trip.city} (${guide.country.name}). Drag activities between days to reorganize effortlessly.`,
        `<button class="btn btn-sm hero-btn-outline" data-action="regenerate-itinerary">${icon('sparkle', 14)} Auto-Regenerate</button>`
      )}

      <div class="card mb-4 no-print" style="padding:13px 16px">
        <div class="flex justify-between items-center wrap gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="fw-bold text-sm">${esc(guide.country.flag)} Explore States &amp; Regions of ${esc(guide.country.name)}</span>
            ${guide.isSubregion ? `<span class="badge badge-accent">State Guide: ${esc(guide.subregionName)}</span>` : guide.isCustomState ? `<span class="badge badge-info">Custom: ${esc(trip.city)}</span>` : ''}
          </div>
          <button class="btn btn-primary btn-xs" data-action="open-custom-state">${icon('plus', 12)} Any Other State / City</button>
        </div>
        <div class="chips" style="margin-bottom:0">
          ${subregions.length ? `<button class="chip ${(!guide.isSubregion && !guide.isCustomState) ? 'active' : ''}" data-action="switch-subregion" data-city="${esc(defaultCity)}" data-airport="${esc(guide.country.airport)}">${esc(defaultCity)}</button>` : ''}
          ${subregions
            .map(
              (s) => `<button class="chip ${guide.subregionName === s.name ? 'active' : ''}" data-action="switch-subregion" data-city="${esc(s.name)}" data-airport="${esc(s.airport)}">${esc(s.name)}</button>`
            )
            .join('')}
          ${!subregions.length ? `<span class="text-xs text-muted">Click <strong>"+ Any Other State / City"</strong> to generate a tailored itinerary for any state, province, or town in ${esc(guide.country.name)}!</span>` : ''}
        </div>
      </div>

      <div class="grid-4 mb-4">
        <div class="kpi-card">
          <div class="kpi-label">Planned Activities ${icon('calendar', 14)}</div>
          <div class="kpi-value">${totalActivities}</div>
          <div class="kpi-foot">Across ${trip.days.length} days</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Activity &amp; Meal Est. ${icon('wallet', 14)}</div>
          <div class="kpi-value">${esc(formatMoney(estActCost))}</div>
          <div class="kpi-foot">From itinerary items</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Best Season ${icon('sun', 14)}</div>
          <div class="kpi-value" style="font-size:18px;margin-top:10px">${esc(guide.country.bestTime)}</div>
          <div class="kpi-foot">${esc(guide.country.language)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Quick Add ${icon('plus', 14)}</div>
          <div class="flex gap-2 wrap mt-2">
            <button class="btn btn-primary btn-xs" data-action="open-add-activity" data-day="0">+ Activity</button>
            <button class="btn btn-secondary btn-xs" data-action="add-day">+ Day</button>
            <button class="btn btn-secondary btn-xs" data-nav="food">Dishes</button>
          </div>
          <div class="kpi-foot">Export or Print via topbar</div>
        </div>
      </div>

      <div class="flex justify-between items-center wrap gap-2 mb-3">
        <div class="day-tabs" style="margin-bottom:0">
          <button class="day-tab ${store.state.activeDayFilter === 'all' || store.state.activeDayFilter === undefined ? 'active' : ''}" data-day-filter="all">
            <strong>All Days</strong>
            <span>${trip.days.length} days</span>
          </button>
          ${trip.days
            .map(
              (d, idx) => `
            <button class="day-tab ${store.state.activeDayFilter === idx ? 'active' : ''}" data-day-filter="${idx}">
              <strong>Day ${idx + 1}</strong>
              <span>${esc(d.date ? formatDateShort(d.date) : `${d.items.length} stops`)}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>

      <div id="itineraryDaysWrap">
        ${trip.days
          .map((day, dIdx) => {
            if (store.state.activeDayFilter !== undefined && store.state.activeDayFilter !== 'all' && store.state.activeDayFilter !== dIdx) return '';
            const daySum = day.items.reduce((s, i) => s + (Number(i.costUSD) || 0), 0);
            return `
            <article class="day-card" data-day-card="${dIdx}">
              <div class="day-card-header">
                <div>
                  <h3 class="day-card-title">Day ${dIdx + 1}: ${esc(day.title)}</h3>
                  <div class="day-card-sub">${esc(day.date ? formatDateShort(day.date) : 'Flexible date')} · ${day.items.length} stops · Est. ${esc(formatMoney(daySum))}</div>
                </div>
                <div class="flex gap-2 no-print">
                  <button class="btn btn-primary btn-xs" data-action="open-add-activity" data-day="${dIdx}">${icon('plus', 12)} Add Stop</button>
                  ${trip.days.length > 1 ? `<button class="icon-btn icon-btn-sm" data-action="delete-day" data-day="${dIdx}" title="Remove day" aria-label="Remove day ${dIdx + 1}">${icon('trash', 13)}</button>` : ''}
                </div>
              </div>
              <div class="activity-list" data-drop-day="${dIdx}">
                ${day.items.length === 0 ? `<div class="text-muted text-sm" style="padding:12px">No activities scheduled yet. Drag an item here or click "+ Add Stop".</div>` : ''}
                ${day.items
                  .map(
                    (it, iIdx) => `
                  <div class="activity-item ${it.done ? 'completed' : ''}" draggable="true" data-drag-day="${dIdx}" data-drag-id="${esc(it.id)}">
                    <span class="drag-handle no-print" title="Drag to reorder or move between days">${icon('grip', 16)}</span>
                    <span class="activity-time">${esc(it.time || 'Anytime')}</span>
                    <div class="activity-main">
                      <h4 class="activity-title">${esc(it.title)}</h4>
                      ${it.notes ? `<p class="activity-notes">${esc(it.notes)}</p>` : ''}
                      <div class="activity-meta">
                        <span class="badge ${it.cat === 'Food & Dining' ? 'badge-accent' : it.cat === 'Transport' ? 'badge-info' : 'badge-primary'}">${esc(it.cat)}</span>
                        ${Number(it.costUSD) > 0 ? `<span class="badge badge-gold">${esc(formatMoney(it.costUSD))}</span>` : `<span class="badge badge-success">Free</span>`}
                      </div>
                    </div>
                    <div class="activity-actions no-print">
                      <button class="icon-btn icon-btn-sm" data-action="toggle-act" data-day="${dIdx}" data-id="${esc(it.id)}" title="Mark done" aria-label="Mark activity done">${icon('check', 13)}</button>
                      <button class="icon-btn icon-btn-sm" data-action="act-to-expense" data-day="${dIdx}" data-id="${esc(it.id)}" title="Log cost to expenses" aria-label="Add to expenses">${icon('wallet', 13)}</button>
                      ${iIdx > 0 ? `<button class="icon-btn icon-btn-sm" data-action="move-act-up" data-day="${dIdx}" data-idx="${iIdx}" title="Move up" aria-label="Move up">${icon('arrowUp', 13)}</button>` : ''}
                      <button class="icon-btn icon-btn-sm" data-action="edit-act" data-day="${dIdx}" data-id="${esc(it.id)}" title="Edit" aria-label="Edit activity">${icon('edit', 13)}</button>
                      <button class="icon-btn icon-btn-sm" data-action="delete-act" data-day="${dIdx}" data-id="${esc(it.id)}" title="Delete" aria-label="Delete activity">${icon('trash', 13)}</button>
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>
            </article>`;
          })
          .join('')}
      </div>
    `;
  }

  // 3. EXPENSES TRACKER
  function renderExpenses() {
    const trip = store.getActiveTrip();
    const currency = store.state.settings.displayCurrency;
    const totalUSD = store.getTripExpensesUSD(trip);
    const remainingUSD = trip.budgetUSD - totalUSD;
    const pct = trip.budgetUSD > 0 ? Math.min(100, Math.round((totalUSD / trip.budgetUSD) * 100)) : 0;
    const barClass = totalUSD > trip.budgetUSD ? 'over' : pct >= 85 ? 'warn' : '';
    const totalsUSD = store.getCategoryTotalsUSD(trip);
    const perPerson = totalUSD / Math.max(1, trip.travelers);
    const perDay = totalUSD / Math.max(1, trip.numDays);
    const settlement = store.calculateSettlements(trip);

    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">${esc(trip.name)} — Expense Tracker</h2>
          <p class="section-sub">Log expenses in any currency, track your budget live, and split costs fairly across your group.</p>
        </div>
        <div class="flex gap-2 wrap">
          <button class="btn btn-secondary btn-sm" data-action="export-csv">${icon('download', 14)} Export CSV</button>
          <button class="btn btn-secondary btn-sm" data-action="edit-trip">${icon('edit', 14)} Edit Budget</button>
          <button class="btn btn-primary btn-sm" data-action="open-add-expense">${icon('plus', 14)} Add Expense</button>
        </div>
      </div>

      <div class="grid-4 mb-4">
        <div class="kpi-card">
          <div class="kpi-label">Total Budget ${icon('wallet', 14)}</div>
          <div class="kpi-value">${esc(formatMoney(trip.budgetUSD, currency))}</div>
          <div class="kpi-foot">${trip.numDays} days · ${trip.travelers} travelers</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Total Spent ${icon('tag', 14)}</div>
          <div class="kpi-value">${esc(formatMoney(totalUSD, currency))}</div>
          <div class="kpi-foot">${pct}% of budget used</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${remainingUSD >= 0 ? 'Remaining' : 'Over Budget'} ${icon('info', 14)}</div>
          <div class="kpi-value" style="color:${remainingUSD >= 0 ? 'var(--success)' : 'var(--danger)'}">${esc(formatMoney(Math.abs(remainingUSD), currency))}</div>
          <div class="kpi-foot">${remainingUSD >= 0 ? 'On track!' : 'Adjust plan or budget'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Per Person / Per Day ${icon('users', 14)}</div>
          <div class="kpi-value">${esc(formatMoney(perPerson, currency))}</div>
          <div class="kpi-foot">${esc(formatMoney(perDay, currency))} / day total</div>
        </div>
      </div>

      <div class="card mb-4">
        <div class="flex justify-between items-center mb-2">
          <span class="fw-bold text-sm">Budget Progress</span>
          <span class="badge ${totalUSD > trip.budgetUSD ? 'badge-danger' : pct >= 85 ? 'badge-gold' : 'badge-success'}">${pct}% spent</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${barClass}" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="grid-2 mb-4">
        <div class="card">
          <h3 class="section-title" style="font-size:16px;margin-bottom:12px">Spending by Category</h3>
          ${charts.renderDonutChart(totalsUSD, totalUSD, currency)}
        </div>
        <div class="card">
          <h3 class="section-title" style="font-size:16px;margin-bottom:12px">Daily Spend Trend</h3>
          ${charts.renderDailyBarChart(trip, currency)}
        </div>
      </div>

      <div class="grid-2 mb-4">
        <div class="card">
          <div class="flex justify-between items-center mb-3">
            <h3 class="section-title" style="font-size:16px">Quick Add Expense</h3>
          </div>
          <form id="quickExpenseForm" class="form-grid">
            <div class="form-field full">
              <label for="qeTitle">Description</label>
              <input id="qeTitle" name="title" class="form-input" placeholder="e.g. Street food dinner, Metro pass, Museum ticket" required />
            </div>
            <div class="form-field">
              <label for="qeAmount">Amount</label>
              <input id="qeAmount" name="amount" type="number" step="0.01" min="0" class="form-input" placeholder="0.00" required />
            </div>
            <div class="form-field">
              <label for="qeCurrency">Currency</label>
              <select id="qeCurrency" name="currency" class="form-select">
                ${Object.keys(window.WanderAtlas.CURRENCIES).map((k) => `<option value="${k}" ${k === currency ? 'selected' : ''}>${k} (${window.WanderAtlas.CURRENCIES[k].symbol.trim()})</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="qeCat">Category</label>
              <select id="qeCat" name="category" class="form-select">
                ${window.WanderAtlas.EXPENSE_CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="qePaidBy">Paid By</label>
              <select id="qePaidBy" name="paidBy" class="form-select">
                ${(trip.travelerNames || ['You']).map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field full">
              <button type="submit" class="btn btn-primary btn-block">${icon('plus', 15)} Record Expense</button>
            </div>
          </form>
        </div>

        <div class="card">
          <h3 class="section-title" style="font-size:16px;margin-bottom:6px">Group Split &amp; Settlements</h3>
          <p class="text-xs text-muted mb-3">Equal split: <strong>${esc(formatMoney(settlement.shareUSD, currency))}</strong> per person across ${settlement.balances.length} travelers.</p>
          ${settlement.balances
            .map(
              (b) => `
            <div class="settlement-row">
              <span class="fw-bold">${esc(b.name)}</span>
              <span>Paid ${esc(formatMoney(b.paidUSD, currency))} · <strong style="color:${b.netUSD >= 0 ? 'var(--success)' : 'var(--danger)'}">${b.netUSD > 0.004 ? '+' : ''}${esc(formatMoney(b.netUSD, currency))}</strong></span>
            </div>`
            )
            .join('')}
          <div class="divider"></div>
          <div class="text-xs fw-bold text-muted mb-2" style="text-transform:uppercase">Suggested Transfers</div>
          ${settlement.transfers.length === 0
            ? '<p class="text-sm text-secondary">All settled up! Nobody owes anything right now.</p>'
            : settlement.transfers
                .map((t) => `<div class="callout callout-success" style="margin-bottom:6px;padding:8px 12px">${icon('check', 15)} <span><strong>${esc(t.from)}</strong> pays <strong>${esc(t.to)}</strong> <strong>${esc(formatMoney(t.amountUSD, currency))}</strong></span></div>`)
                .join('')}
        </div>
      </div>

      <h3 class="section-title mb-2" style="font-size:17px">All Recorded Expenses (${trip.expenses.length})</h3>
      ${trip.expenses.length === 0 ? `
        <div class="card empty-state"><div class="empty-state-icon">💸</div><h3>No expenses logged yet</h3><p>Add flights, hotels, meals, or tickets above to start tracking your spend.</p></div>
      ` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Expense</th>
                <th>Category</th>
                <th>Date</th>
                <th>Paid By</th>
                <th>Amount (${esc(currency)})</th>
                <th class="no-print">Action</th>
              </tr>
            </thead>
            <tbody>
              ${trip.expenses
                .map((e) => {
                  const cat = window.WanderAtlas.EXPENSE_CATEGORIES.find((c) => c.id === e.category) || { label: e.category, color: '#64748b' };
                  const inUSD = convertAmount(e.amount, e.currency || 'USD', 'USD');
                  return `
                  <tr>
                    <td>
                      <div class="fw-bold">${esc(e.title)}</div>
                      ${e.notes ? `<div class="text-xs text-muted">${esc(e.notes)}</div>` : ''}
                    </td>
                    <td><span class="badge" style="background:${cat.color}20;color:${cat.color}">${esc(cat.label)}</span></td>
                    <td class="text-sm text-secondary">${esc(e.date || '—')}</td>
                    <td class="text-sm">${esc(e.paidBy || 'You')}</td>
                    <td>
                      <div class="fw-bold">${esc(formatMoney(inUSD, currency))}</div>
                      ${e.currency && e.currency !== currency ? `<div class="text-xs text-muted">${esc(e.currency)} ${esc(e.amount)}</div>` : ''}
                    </td>
                    <td class="no-print">
                      <button class="icon-btn icon-btn-sm" data-action="delete-expense" data-id="${esc(e.id)}" aria-label="Delete expense" title="Delete">${icon('trash', 13)}</button>
                    </td>
                  </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `}
    `;
  }

  // 4. ACCOMMODATIONS
  function renderStays() {
    const trip = store.getActiveTrip();
    const guide = store.getGuide(trip.countryCode, trip.city);
    const currency = store.state.settings.displayCurrency;
    const nights = Math.max(1, trip.numDays - 1);
    const filter = store.state.filters.stayType || 'All';

    const allStays = [
      ...(trip.customStays || []).map((s) => ({ ...s, isCustom: true })),
      ...guide.accommodations.map((s, idx) => ({ ...s, id: `guide_stay_${trip.countryCode}_${idx}` }))
    ];
    const types = ['All', 'Luxury Hotel', 'Boutique Hotel', 'Mid-Range', 'Budget / Hostel', 'Unique Stay / Villa'];
    const shown = filter === 'All' ? allStays : allStays.filter((s) => s.type === filter);

    const stayLinks = buildStayLinks({
      city: trip.city,
      country: guide.country.name,
      checkIn: trip.startDate,
      checkOut: trip.endDate,
      guests: trip.travelers
    });

    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">Accommodations in ${esc(trip.city)}</h2>
          <p class="section-sub">Estimated rates for ${nights} night${nights > 1 ? 's' : ''}, ${trip.travelers} traveler${trip.travelers > 1 ? 's' : ''} — compare &amp; book live below.</p>
        </div>
        <button class="btn btn-primary btn-sm" data-action="open-add-stay">${icon('plus', 14)} Add Booked Stay</button>
      </div>

      <div class="chips">
        ${types.map((t) => `<button class="chip ${filter === t ? 'active' : ''}" data-stay-filter="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>

      <div class="grid-auto-lg mb-5">
        ${shown
          .map((s) => {
            const isShortlisted = (trip.shortlistedStays || []).includes(s.id);
            const totalStayUSD = Number(s.priceUSD || 0) * nights;
            return `
            <article class="card card-hover flex" style="flex-direction:column;height:100%">
              <div class="flex justify-between items-start gap-2 mb-2">
                <div>
                  <span class="badge badge-primary mb-2">${esc(s.type)}</span>
                  <h3 style="margin:2px 0;font-size:16.5px">${esc(s.name)} ${s.isCustom ? '<span class="badge badge-gold">Custom</span>' : ''}</h3>
                  <div class="text-xs text-muted">${icon('mapPin', 12)} ${esc(s.neighborhood || trip.city)}</div>
                </div>
                <span class="badge badge-gold">${icon('star', 11)} ${esc(s.rating || '4.6')}</span>
              </div>
              <p class="text-sm text-secondary mb-3">${esc(s.note || '')}</p>
              <div class="flex wrap gap-2 mb-3">
                ${(s.amenities || []).map((a) => `<span class="badge badge-neutral">${esc(a)}</span>`).join('')}
              </div>
              <div style="margin-top:auto;padding-top:12px;border-top:1px dashed var(--border)">
                <div class="flex justify-between items-center mb-2">
                  <div>
                    <span class="price-strong">${esc(formatMoney(s.priceUSD, currency))}</span>
                    <span class="text-xs text-muted">/night</span>
                  </div>
                  <span class="text-xs text-secondary">${nights} nights ≈ <strong>${esc(formatMoney(totalStayUSD, currency))}</strong></span>
                </div>
                <div class="flex gap-2 wrap">
                  <button class="btn btn-sm ${isShortlisted ? 'btn-accent' : 'btn-secondary'}" data-action="toggle-shortlist" data-id="${esc(s.id)}">
                    ${icon('heart', 13)} ${isShortlisted ? 'Shortlisted' : 'Shortlist'}
                  </button>
                  <button class="btn btn-primary btn-sm" data-action="log-stay-expense" data-name="${esc(s.name)}" data-cost="${totalStayUSD}">
                    ${icon('wallet', 13)} Add to Budget
                  </button>
                  ${s.isCustom ? `<button class="icon-btn icon-btn-sm" data-action="delete-custom-stay" data-id="${esc(s.id)}" title="Delete">${icon('trash', 13)}</button>` : ''}
                </div>
              </div>
            </article>`;
          })
          .join('')}
      </div>

      <h3 class="section-title mb-2" style="font-size:18px">Compare Live Rates &amp; Book on Partner Apps</h3>
      <p class="text-sm text-muted mb-3">Pre-filled with <strong>${esc(trip.city)}, ${esc(guide.country.name)}</strong> · ${esc(trip.startDate)} → ${esc(trip.endDate)} · ${trip.travelers} guest(s).</p>
      ${renderPartnerCards(stayLinks)}
    `;
  }

  // 5. THINGS TO DO
  function renderThings() {
    const trip = store.getActiveTrip();
    const guide = store.getGuide(trip.countryCode, trip.city);
    const currency = store.state.settings.displayCurrency;
    const activeCat = store.state.filters.thingCat || 'All';
    const categories = ['All', 'Iconic Sights', 'Hidden Gems', 'Outdoor & Adventure', 'Culture & Museums', 'Nightlife & Entertainment', 'Day Trips & Excursions', 'Shopping & Markets', 'Wellness & Relaxation'];
    const items = activeCat === 'All' ? guide.thingsToDo : guide.thingsToDo.filter((t) => t.cat === activeCat);
    const activityLinks = buildActivityLinks({ city: trip.city, country: guide.country.name });

    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">Things to Do in ${esc(trip.city)}</h2>
          <p class="section-sub">Curated experiences, hidden gems, and day trips — add straight into any day of your itinerary.</p>
        </div>
        <button class="btn btn-primary btn-sm" data-action="open-add-activity" data-day="0">${icon('plus', 14)} Add Custom Experience</button>
      </div>

      <div class="chips">
        ${categories.map((c) => `<button class="chip ${activeCat === c ? 'active' : ''}" data-thing-cat="${esc(c)}">${esc(c)}</button>`).join('')}
      </div>

      <div class="grid-auto-lg mb-5">
        ${items
          .map(
            (t, idx) => `
          <article class="card card-hover flex" style="flex-direction:column;height:100%">
            <div class="flex justify-between items-start gap-2 mb-2">
              <span class="badge badge-primary">${esc(t.cat)}</span>
              <span class="badge ${t.priceUSD > 0 ? 'badge-gold' : 'badge-success'}">${t.priceUSD > 0 ? esc(formatMoney(t.priceUSD, currency)) : 'Free'}</span>
            </div>
            <h3 style="margin:0 0 6px;font-size:16.5px">${esc(t.title)}</h3>
            <p class="text-xs text-muted mb-2">${esc(t.duration)} · Best in ${esc(t.time)}</p>
            <p class="text-sm text-secondary mb-3">${esc(t.tip)}</p>
            <div style="margin-top:auto;padding-top:10px;border-top:1px dashed var(--border)" class="flex gap-2 items-center wrap">
              <select class="compact-select" id="thingDay_${idx}" aria-label="Choose day" style="flex:1;min-width:110px">
                ${trip.days.map((_, dIdx) => `<option value="${dIdx}">Day ${dIdx + 1}</option>`).join('')}
              </select>
              <button class="btn btn-primary btn-sm" data-action="add-thing-to-day" data-select="thingDay_${idx}" data-title="${esc(t.title)}" data-cat="${esc(t.cat)}" data-cost="${t.priceUSD}" data-tip="${esc(t.tip)}" data-time="${t.time === 'Evening' ? '18:30' : t.time === 'Afternoon' ? '14:30' : '09:30'}">
                ${icon('plus', 13)} Add to Plan
              </button>
            </div>
          </article>`
          )
          .join('')}
      </div>

      <h3 class="section-title mb-2" style="font-size:18px">Book Guided Tours &amp; Skip-the-Line Tickets</h3>
      <p class="text-sm text-muted mb-3">Search verified reviews and instant-confirmation passes for ${esc(trip.city)}.</p>
      ${renderPartnerCards(activityLinks)}
    `;
  }

  // 6. FAMOUS DISHES & LOCAL CUISINE
  function renderFood() {
    const trip = store.getActiveTrip();
    const guide = store.getGuide(trip.countryCode, trip.city);
    const currency = store.state.settings.displayCurrency;
    const fFilter = store.state.filters.foodFilter || 'All';
    const allDishes = [...(trip.customDishes || []), ...guide.dishes];
    const triedSet = new Set(trip.triedDishes || []);
    const triedCount = allDishes.filter((d) => triedSet.has(d.name)).length;
    const triedPct = allDishes.length ? Math.round((triedCount / allDishes.length) * 100) : 0;

    const filterTabs = ['All', 'Main Course', 'Street Food', 'Breakfast', 'Dessert', 'Beverage', 'Veg', 'Vegan', 'Gluten-Free', 'Halal'];
    const shown = fFilter === 'All'
      ? allDishes
      : allDishes.filter((d) => {
          if (d.category === fFilter) return true;
          return (d.dietary || []).some((tag) => tag.toLowerCase().includes(fFilter.toLowerCase()));
        });

    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">Famous Dishes of ${esc(trip.city)}, ${esc(guide.country.name)}</h2>
          <p class="section-sub">Signature meals, street-food legends, ingredients, where to try them &amp; local ordering etiquette.</p>
        </div>
        <button class="btn btn-accent btn-sm" data-action="open-add-dish">${icon('plus', 14)} Add Local Dish</button>
      </div>

      <div class="grid-2 mb-4">
        <div class="card">
          <div class="flex justify-between items-center mb-2">
            <span class="fw-bold">Must-Try Dish Checklist</span>
            <span class="badge badge-accent">${triedCount} / ${allDishes.length} tried (${triedPct}%)</span>
          </div>
          <div class="progress-track mb-2"><div class="progress-fill" style="width:${triedPct}%;background:var(--accent)"></div></div>
          <p class="text-xs text-muted">Mark dishes as tried while exploring ${esc(guide.country.name)}!</p>
        </div>
        <div class="card">
          <div class="fw-bold mb-2">Dining Etiquette &amp; Tips</div>
          <p class="text-sm text-secondary" style="margin:0 0 6px"><strong>Tipping:</strong> ${esc(guide.tipping)}</p>
          <p class="text-sm text-secondary" style="margin:0"><strong>Tap Water:</strong> ${guide.waterSafe ? '✅ Generally safe to drink' : '⚠️ Prefer bottled or filtered water'}</p>
        </div>
      </div>

      <div class="chips">
        ${filterTabs.map((f) => `<button class="chip ${fFilter === f ? 'active' : ''}" data-food-filter="${esc(f)}">${esc(f)}</button>`).join('')}
      </div>

      <div class="grid-auto-lg">
        ${shown
          .map((d) => {
            const tried = triedSet.has(d.name);
            return `
            <article class="card card-hover dish-card">
              <div class="dish-header">
                <div class="flex items-center gap-3">
                  <span class="dish-emoji" aria-hidden="true">${esc(d.emoji || '🍽️')}</span>
                  <div>
                    <h3 class="dish-title">${esc(d.name)}</h3>
                    <div class="dish-local">${esc(d.local || d.category)}</div>
                  </div>
                </div>
                <span class="badge badge-gold">~${esc(formatMoney(d.priceUSD || 8, currency))}</span>
              </div>
              <div class="flex wrap gap-2 mb-2">
                <span class="badge badge-primary">${esc(d.category)}</span>
                <span class="badge ${d.spice === 'Spicy' ? 'badge-danger' : d.spice === 'Medium' ? 'badge-gold' : 'badge-neutral'}">🌶️ ${esc(d.spice || 'Mild')}</span>
                ${(d.dietary || []).map((t) => `<span class="badge badge-success">${esc(t)}</span>`).join('')}
              </div>
              <p class="dish-desc">${esc(d.desc)}</p>
              <div class="dish-detail-box">
                <div><strong>Key ingredients:</strong> ${esc(d.ingredients)}</div>
                <div><strong>Where to try:</strong> ${esc(d.where)}</div>
                <div><strong>Insider tip:</strong> ${esc(d.tip)}</div>
              </div>
              <div class="dish-foot">
                <button class="btn btn-xs ${tried ? 'btn-success' : 'btn-secondary'}" style="${tried ? 'background:var(--success);color:#fff' : ''}" data-action="toggle-dish-tried" data-name="${esc(d.name)}">
                  ${icon('check', 12)} ${tried ? 'Tried!' : 'Mark Tried'}
                </button>
                <div class="flex gap-2">
                  <button class="btn btn-xs btn-secondary" data-action="log-dish-expense" data-name="${esc(d.name)}" data-cost="${d.priceUSD || 8}">${icon('wallet', 12)} Log Meal</button>
                  <button class="btn btn-xs btn-primary" data-action="dish-to-plan" data-name="${esc(d.name)}" data-where="${esc(d.where)}" data-cost="${d.priceUSD || 8}">${icon('plus', 12)} Plan Stop</button>
                </div>
              </div>
            </article>`;
          })
          .join('')}
      </div>
    `;
  }

  // 7. TRANSPORT & PARTNER APPS (Skyscanner, Google Flights, Rome2Rio, etc.)
  function renderTransport() {
    const trip = store.getActiveTrip();
    const guide = store.getGuide(trip.countryCode, trip.city);
    const currency = store.state.settings.displayCurrency;
    const airports = window.WanderAtlas.AIRPORTS;

    const origin = trip.origin || store.state.settings.defaultOrigin || 'BLR';
    const destAirport = trip.destAirport || guide.country.airport || 'HND';
    const flightLinks = buildFlightLinks({
      origin,
      destination: destAirport,
      departDate: trip.startDate,
      returnDate: trip.endDate,
      travelers: trip.travelers,
      tripType: trip.flightTripType || 'roundtrip',
      cabin: trip.flightCabin || 'economy'
    });
    const groundLinks = buildGroundLinks({
      originCity: origin,
      destCity: trip.city,
      countryName: guide.country.name,
      region: guide.country.region
    });

    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">Transport &amp; Booking Apps</h2>
          <p class="section-sub">Search flights via Skyscanner, Google Flights &amp; Kayak, compare trains/buses on Rome2Rio &amp; Omio, and track your tickets.</p>
        </div>
        <button class="btn btn-primary btn-sm" data-action="open-add-transport">${icon('plus', 14)} Log Booked Ticket</button>
      </div>

      <div class="callout">
        ${icon('info', 18)}
        <div><strong>Live App Integration:</strong> Updating the route &amp; dates below instantly generates pre-filled deep-links for <strong>Skyscanner, Google Flights, Kayak, Momondo, Expedia, Rome2Rio, Omio</strong> and regional apps so you can view live real-time fares and book directly without entering anything twice.</div>
      </div>

      <div class="card mb-4">
        <h3 class="section-title" style="font-size:17px;margin-bottom:12px">${icon('plane', 17)} Flight Search Launcher</h3>
        <form id="flightSearchForm" class="form-grid-4">
          <div class="form-field">
            <label for="flOrigin">From (IATA / City)</label>
            <input id="flOrigin" list="airportList" class="form-input" value="${esc(origin)}" placeholder="e.g. BLR, DEL, JFK" />
          </div>
          <div class="form-field">
            <label for="flDest">To (IATA / City)</label>
            <input id="flDest" list="airportList" class="form-input" value="${esc(destAirport)}" placeholder="e.g. HND, FCO, CDG" />
          </div>
          <div class="form-field">
            <label for="flDepart">Depart</label>
            <input id="flDepart" type="date" class="form-input" value="${esc(trip.startDate)}" />
          </div>
          <div class="form-field">
            <label for="flReturn">Return</label>
            <input id="flReturn" type="date" class="form-input" value="${esc(trip.endDate)}" />
          </div>
          <div class="form-field">
            <label for="flType">Trip Type</label>
            <select id="flType" class="form-select">
              <option value="roundtrip" ${(trip.flightTripType || 'roundtrip') === 'roundtrip' ? 'selected' : ''}>Round Trip</option>
              <option value="oneway" ${trip.flightTripType === 'oneway' ? 'selected' : ''}>One Way</option>
            </select>
          </div>
          <div class="form-field">
            <label for="flCabin">Cabin</label>
            <select id="flCabin" class="form-select">
              <option value="economy" ${(trip.flightCabin || 'economy') === 'economy' ? 'selected' : ''}>Economy</option>
              <option value="premiumeconomy" ${trip.flightCabin === 'premiumeconomy' ? 'selected' : ''}>Premium Economy</option>
              <option value="business" ${trip.flightCabin === 'business' ? 'selected' : ''}>Business</option>
              <option value="first" ${trip.flightCabin === 'first' ? 'selected' : ''}>First</option>
            </select>
          </div>
          <div class="form-field">
            <label for="flPax">Travelers</label>
            <input id="flPax" type="number" min="1" max="9" class="form-input" value="${trip.travelers}" />
          </div>
          <div class="form-field" style="justify-content:flex-end">
            <button type="submit" class="btn btn-primary btn-block">${icon('search', 14)} Update Links</button>
          </div>
        </form>
        <datalist id="airportList">
          ${airports.map((a) => `<option value="${esc(a.code)}">${esc(a.city)}, ${esc(a.country)} — ${esc(a.name)}</option>`).join('')}
        </datalist>

        <div class="divider"></div>
        <div class="text-xs fw-bold text-muted mb-2" style="text-transform:uppercase">Launch Pre-Filled Flight Search</div>
        ${renderPartnerCards(flightLinks)}
      </div>

      <h3 class="section-title mb-2" style="font-size:18px">Trains, Buses, Ferries, Rentals &amp; Rideshare</h3>
      <p class="text-sm text-muted mb-3">Tailored multi-modal apps for <strong>${esc(guide.country.region)}</strong> &amp; <strong>${esc(guide.country.name)}</strong>.</p>
      <div class="mb-5">${renderPartnerCards(groundLinks)}</div>

      <div class="grid-2 mb-4">
        <div class="card">
          <h3 class="section-title" style="font-size:16px;margin-bottom:10px">Airport-to-City Transfers (${esc(guide.country.airport)})</h3>
          ${(guide.airportTransfers || [])
            .map(
              (tr) => `
            <div style="padding:10px 0;border-bottom:1px solid var(--border)">
              <div class="flex justify-between items-center gap-2">
                <strong class="text-sm">${esc(tr.mode)}</strong>
                <span class="badge badge-gold">~${esc(formatMoney(tr.costUSD, currency))}</span>
              </div>
              <div class="text-xs text-muted" style="margin-top:4px">⏱ ${esc(tr.time)} · ${esc(tr.note)}</div>
            </div>`
            )
            .join('')}
        </div>
        <div class="card">
          <h3 class="section-title" style="font-size:16px;margin-bottom:10px">Getting Around Locally</h3>
          <div class="callout callout-gold" style="margin-bottom:10px;padding:9px 12px">
            <strong>Transit Pass:</strong> ${esc(guide.transitCard)}
          </div>
          <ul style="margin:0;padding-left:18px" class="text-sm text-secondary">
            ${(guide.localTransport || []).map((t) => `<li style="margin-bottom:6px">${esc(t)}</li>`).join('')}
            <li><strong>Rideshare apps:</strong> ${esc(guide.country.rideApp)}</li>
            <li><strong>Driving side:</strong> ${esc(guide.driveSide)}</li>
          </ul>
        </div>
      </div>

      <div class="flex justify-between items-center mb-2">
        <h3 class="section-title" style="font-size:17px">Your Saved Transport Tickets (${(trip.bookedTransports || []).length})</h3>
      </div>
      ${(trip.bookedTransports || []).length === 0 ? `
        <div class="card empty-state"><div class="empty-state-icon">🎫</div><h3>No tickets logged yet</h3><p>After booking on Skyscanner, Trainline, or 12Go, save confirmation numbers here.</p></div>
      ` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Mode</th><th>Carrier / App</th><th>Route</th><th>Date &amp; Time</th><th>Ref #</th><th>Cost</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              ${trip.bookedTransports
                .map(
                  (t) => `
                <tr>
                  <td><span class="badge badge-info">${esc(t.type)}</span></td>
                  <td class="fw-bold">${esc(t.carrier)}</td>
                  <td>${esc(t.route)}</td>
                  <td class="text-sm">${esc(t.date)} <span class="text-muted">${esc(t.time || '')}</span></td>
                  <td><code>${esc(t.ref || '—')}</code></td>
                  <td class="fw-bold">${esc(formatMoney(t.costUSD || 0, currency))}</td>
                  <td><span class="badge ${t.status === 'Confirmed' ? 'badge-success' : 'badge-gold'}">${esc(t.status)}</span></td>
                  <td><button class="icon-btn icon-btn-sm" data-action="delete-transport" data-id="${esc(t.id)}" title="Delete">${icon('trash', 13)}</button></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `}
    `;
  }

  // 8. CHECKLIST & ESSENTIALS
  function renderChecklist() {
    const trip = store.getActiveTrip();
    const guide = store.getGuide(trip.countryCode, trip.city);
    const items = trip.checklist || [];
    const done = items.filter((i) => i.done).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;

    return `
      <div class="section-header">
        <div>
          <h2 class="section-title">Checklist &amp; Country Essentials</h2>
          <p class="section-sub">Key practical details for ${esc(guide.country.name)} plus your pre-trip packing &amp; document checklist.</p>
        </div>
      </div>

      <div class="grid-4 mb-4">
        <div class="kpi-card"><div class="kpi-label">Currency</div><div class="kpi-value" style="font-size:20px">${esc(guide.country.currency)}</div><div class="kpi-foot">Best time: ${esc(guide.country.bestTime)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Language</div><div class="kpi-value" style="font-size:18px">${esc(guide.country.language)}</div><div class="kpi-foot">Main hub: ${esc(guide.country.airport)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Power Plug</div><div class="kpi-value" style="font-size:18px">${esc(guide.plug)}</div><div class="kpi-foot">Drive side: ${esc(guide.driveSide)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Emergency</div><div class="kpi-value" style="font-size:18px">${esc(guide.emergency)}</div><div class="kpi-foot">${guide.waterSafe ? 'Tap water generally safe' : 'Drink bottled water'}</div></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="flex justify-between items-center mb-2">
            <h3 class="section-title" style="font-size:17px">Pre-Trip Checklist</h3>
            <span class="badge badge-primary">${done}/${items.length} done (${pct}%)</span>
          </div>
          <div class="progress-track mb-3"><div class="progress-fill" style="width:${pct}%"></div></div>
          <form id="addChecklistForm" class="flex gap-2 mb-3">
            <input id="chkText" class="form-input" placeholder="Add packing or booking task..." required />
            <button type="submit" class="btn btn-primary btn-sm">Add</button>
          </form>
          <div>
            ${items
              .map(
                (i) => `
              <div class="checklist-item ${i.done ? 'done' : ''}">
                <input type="checkbox" ${i.done ? 'checked' : ''} data-action="toggle-check" data-id="${esc(i.id)}" aria-label="${esc(i.text)}" />
                <span style="flex:1">${esc(i.text)}</span>
                <span class="badge badge-neutral">${esc(i.category || 'Task')}</span>
                <button class="icon-btn icon-btn-sm" data-action="delete-check" data-id="${esc(i.id)}" aria-label="Remove item">${icon('trash', 12)}</button>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <h3 class="section-title" style="font-size:17px;margin-bottom:10px">Group Travelers</h3>
          <p class="text-sm text-muted mb-3">Used for equal expense splitting &amp; "who owes whom" settlements.</p>
          <div class="flex wrap gap-2 mb-3">
            ${(trip.travelerNames || ['You'])
              .map(
                (name, i) => `
              <span class="badge badge-primary" style="font-size:13px;padding:6px 11px">
                ${esc(name)}
                ${(trip.travelerNames || []).length > 1 ? `<button data-action="remove-traveler" data-idx="${i}" style="border:none;background:none;color:inherit;margin-left:5px;padding:0;font-weight:800" aria-label="Remove ${esc(name)}">×</button>` : ''}
              </span>`
              )
              .join('')}
          </div>
          <form id="addTravelerForm" class="flex gap-2 mb-4">
            <input id="travelerNameInput" class="form-input" placeholder="Add traveler name (e.g. Sam)" required />
            <button type="submit" class="btn btn-secondary btn-sm">Add</button>
          </form>
          <div class="divider"></div>
          <h3 class="section-title" style="font-size:16px;margin-bottom:8px">Tipping &amp; Cultural Note</h3>
          <p class="text-sm text-secondary">${esc(guide.tipping)}</p>
          <div class="callout callout-gold" style="margin-top:12px">
            ${icon('info', 16)}
            <div><strong>Offline Ready:</strong> Everything in your trip is saved automatically to your browser storage. Use "Trips → Export JSON" anytime for backups.</div>
          </div>
        </div>
      </div>
    `;
  }

  window.WanderAtlas.views = {
    explore: { title: 'Explore World', subtitle: 'Browse 197 countries & destinations', render: renderExplore },
    itinerary: { title: 'Itinerary Planner', subtitle: 'Day-by-day drag & drop schedule', render: renderItinerary },
    expenses: { title: 'Expense Tracker', subtitle: 'Budgets, charts & group splits', render: renderExpenses },
    stays: { title: 'Accommodations', subtitle: 'Hotels, boutiques, hostels & booking links', render: renderStays },
    things: { title: 'Things to Do', subtitle: 'Attractions, hidden gems & tours', render: renderThings },
    food: { title: 'Famous Dishes', subtitle: 'Local specialties & food etiquette', render: renderFood },
    transport: { title: 'Transport & Apps', subtitle: 'Skyscanner, Google Flights, Rome2Rio & more', render: renderTransport },
    checklist: { title: 'Checklist & Tips', subtitle: 'Pre-trip prep & country essentials', render: renderChecklist }
  };
})();

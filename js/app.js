(function () {
  const { store, views, utils } = window.WanderAtlas;
  const { esc, hydrateIcons, icon, uid, formatMoney, convertAmount, downloadFile, exportExpensesCSV, fetchLiveDestinationInfo } = utils;

  window.WanderAtlas._liveCache = {};

  function showToast(message, type = 'default') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `${icon(type === 'error' ? 'info' : 'check', 15)} <span>${esc(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 200ms';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function applyTheme() {
    const theme = store.state.settings.theme || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 16);
  }

  function renderCurrencyDropdown() {
    const sel = document.getElementById('globalCurrencySelect');
    const cur = store.state.settings.displayCurrency || 'USD';
    sel.innerHTML = Object.entries(window.WanderAtlas.CURRENCIES)
      .map(([code, m]) => `<option value="${code}" ${code === cur ? 'selected' : ''}>${code} (${m.symbol.trim()})</option>`)
      .join('');
  }

  function renderSidebarMeta() {
    const trip = store.getActiveTrip();
    const country = store.findCountry(trip.countryCode);
    const totalUSD = store.getTripExpensesUSD(trip);
    document.getElementById('navCountryCount').textContent = window.WanderAtlas.COUNTRIES.length;
    document.getElementById('navDayCount').textContent = `${trip.days.length}d`;
    document.getElementById('navSpendBadge').textContent = formatMoney(totalUSD).replace(/\.00$/, '');

    const box = document.getElementById('tripSwitcherBox');
    box.innerHTML = `
      <div class="trip-switcher-label">
        <span>Active Trip</span>
        <span>${esc(country.flag)} ${esc(country.code)}</span>
      </div>
      <select class="trip-switcher-select" id="sidebarTripSelect" aria-label="Switch active trip">
        ${store.state.trips.map((t) => `<option value="${esc(t.id)}" ${t.id === trip.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
      </select>
      <div class="trip-switcher-meta">
        <span>${trip.numDays}d · ${trip.travelers} pax</span>
        <strong>${esc(formatMoney(totalUSD))} / ${esc(formatMoney(trip.budgetUSD))}</strong>
      </div>
    `;
  }

  function renderApp() {
    const viewKey = store.state.activeView || 'explore';
    const view = views[viewKey] || views.explore;
    const trip = store.getActiveTrip();

    applyTheme();
    renderCurrencyDropdown();
    renderSidebarMeta();

    document.getElementById('topbarTitle').textContent = view.title;
    document.getElementById('topbarSubtitle').textContent = viewKey === 'explore' ? view.subtitle : `${trip.name} · ${view.subtitle}`;

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-nav') === viewKey);
    });

    const main = document.getElementById('main-content');
    main.innerHTML = view.render();
    hydrateIcons(main);
    bindDragAndDrop();
  }

  // Modal helpers
  function openModal(title, bodyHTML) {
    document.getElementById('modalTitle').textContent = title;
    const body = document.getElementById('modalBody');
    body.innerHTML = bodyHTML;
    hydrateIcons(body);
    const overlay = document.getElementById('modalOverlay');
    overlay.hidden = false;
    overlay.setAttribute('aria-hidden', 'false');
    const firstInput = body.querySelector('input, select, textarea, button');
    if (firstInput) setTimeout(() => firstInput.focus(), 40);
  }

  function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');
  }

  // Drag & Drop for itinerary items across days
  let dragPayload = null;
  function bindDragAndDrop() {
    document.querySelectorAll('[data-drag-id]').forEach((el) => {
      el.addEventListener('dragstart', (e) => {
        dragPayload = { fromDay: Number(el.dataset.dragDay), id: el.dataset.dragId };
        el.classList.add('dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      });
      el.addEventListener('dragend', () => {
        el.classList.remove('dragging');
        document.querySelectorAll('.drag-over').forEach((z) => z.classList.remove('drag-over'));
      });
    });

    document.querySelectorAll('[data-drop-day]').forEach((zone) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        if (!dragPayload) return;
        const toDay = Number(zone.dataset.dropDay);
        store.moveActivity(store.state.activeTripId, dragPayload.fromDay, dragPayload.id, toDay);
        dragPayload = null;
        showToast('Activity moved!');
      });
    });
  }

  // Modal Forms
  function openNewTripModal(defaultCountryCode = 'JP', defaultCity = '') {
    const countries = [...window.WanderAtlas.COUNTRIES].sort((a, b) => a.name.localeCompare(b.name));
    const defaultStart = utils.addDays(new Date().toISOString().slice(0, 10), 21);

    openModal('Plan a New Trip', `
      <form id="newTripForm" class="form-grid">
        <div class="form-field full">
          <label for="ntName">Trip Name</label>
          <input id="ntName" name="name" class="form-input" placeholder="e.g. Summer Europe Escape, Coorg Weekend, Bali Retreat" />
        </div>
        <div class="form-field">
          <label for="ntCountry">Country (All ${countries.length} available)</label>
          <select id="ntCountry" name="countryCode" class="form-select">
            ${countries.map((c) => `<option value="${esc(c.code)}" ${c.code === defaultCountryCode ? 'selected' : ''}>${esc(c.flag)} ${esc(c.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label for="ntCity">State / Province / City (pick or type any!)</label>
          <input id="ntCity" name="city" list="ntStateList" class="form-input" value="${esc(defaultCity)}" placeholder="e.g. Karnataka, Kerala, Goa, California, Osaka" />
          <datalist id="ntStateList">${(window.WanderAtlas.SUBREGIONS?.[defaultCountryCode] || []).map((s) => `<option value="${esc(s.name)}">${esc(s.hubCity)}</option>`).join('')}</datalist>
        </div>
        <div class="form-field">
          <label for="ntOrigin">Flying From (Airport Code)</label>
          <input id="ntOrigin" name="origin" list="modalAirports" class="form-input" value="${esc(store.state.settings.defaultOrigin || 'BLR')}" placeholder="e.g. BLR, DEL, JFK" />
          <datalist id="modalAirports">${window.WanderAtlas.AIRPORTS.map((a) => `<option value="${esc(a.code)}">${esc(a.city)}</option>`).join('')}</datalist>
        </div>
        <div class="form-field">
          <label for="ntStart">Start Date</label>
          <input id="ntStart" name="startDate" type="date" class="form-input" value="${esc(defaultStart)}" required />
        </div>
        <div class="form-field">
          <label for="ntDays">Number of Days</label>
          <input id="ntDays" name="numDays" type="number" min="1" max="21" class="form-input" value="5" required />
        </div>
        <div class="form-field">
          <label for="ntTravelers">Travelers</label>
          <input id="ntTravelers" name="travelers" type="number" min="1" max="12" class="form-input" value="2" required />
        </div>
        <div class="form-field">
          <label for="ntStyle">Budget Style</label>
          <select id="ntStyle" name="budgetStyle" class="form-select">
            <option value="Backpacker">Backpacker</option>
            <option value="Comfort" selected>Comfort (Mid-Range)</option>
            <option value="Luxury">Luxury</option>
          </select>
        </div>
        <div class="form-field">
          <label for="ntPace">Travel Pace</label>
          <select id="ntPace" name="pace" class="form-select">
            <option value="Relaxed">Relaxed (2 stops/day)</option>
            <option value="Balanced" selected>Balanced (3–4 stops/day)</option>
            <option value="Packed">Packed (Full schedule)</option>
          </select>
        </div>
        <div class="form-field full">
          <label for="ntBudget">Custom Total Budget in USD (optional — auto-estimated if blank)</label>
          <input id="ntBudget" name="budgetUSD" type="number" min="50" step="10" class="form-input" placeholder="Leave blank for smart estimate" />
        </div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">${icon('sparkle', 15)} Generate Itinerary</button>
        </div>
      </form>
    `);

    const countrySel = document.getElementById('ntCountry');
    const stateList = document.getElementById('ntStateList');
    if (countrySel && stateList) {
      countrySel.addEventListener('change', () => {
        const subs = window.WanderAtlas.SUBREGIONS?.[countrySel.value] || [];
        stateList.innerHTML = subs.map((s) => `<option value="${esc(s.name)}">${esc(s.hubCity)}</option>`).join('');
      });
    }

    document.getElementById('newTripForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const trip = store.createTrip({
        name: fd.get('name').trim(),
        countryCode: fd.get('countryCode'),
        city: fd.get('city').trim(),
        origin: fd.get('origin').trim().toUpperCase() || 'BLR',
        startDate: fd.get('startDate'),
        numDays: Number(fd.get('numDays')),
        travelers: Number(fd.get('travelers')),
        budgetStyle: fd.get('budgetStyle'),
        pace: fd.get('pace'),
        budgetUSD: fd.get('budgetUSD') ? Number(fd.get('budgetUSD')) : undefined
      });
      store.state.trips.unshift(trip);
      store.state.activeTripId = trip.id;
      store.state.activeDayFilter = 'all';
      store.state.activeView = 'itinerary';
      closeModal();
      store.notify();
      showToast(`Created "${trip.name}" with ${trip.days.length}-day plan!`, 'success');
    });
  }

  function openCustomStateModal() {
    const trip = store.getActiveTrip();
    const country = store.findCountry(trip.countryCode);
    const subs = window.WanderAtlas.SUBREGIONS?.[trip.countryCode] || [];
    openModal(`Generate Itinerary for Any State / City in ${country.name}`, `
      <form id="customStateForm" class="form-grid">
        <div class="form-field full">
          <label for="csInput">State, Province, Region, or City</label>
          <input id="csInput" name="city" list="csStateList" class="form-input" placeholder="e.g. ${country.code === 'IN' ? 'Karnataka, Kerala, Odisha, Sikkim, Punjab, Assam' : country.code === 'US' ? 'Texas, Oregon, Colorado, Alaska, New England' : 'Any state, region, or town'}" required />
          <datalist id="csStateList">${subs.map((s) => `<option value="${esc(s.name)}">${esc(s.hubCity)}</option>`).join('')}</datalist>
        </div>
        <div class="form-field">
          <label for="csDays">Number of Days</label>
          <input id="csDays" name="numDays" type="number" min="1" max="21" class="form-input" value="${trip.numDays}" required />
        </div>
        <div class="form-field">
          <label for="csAirport">Destination Airport IATA (optional)</label>
          <input id="csAirport" name="airport" class="form-input" placeholder="Auto-detected or e.g. COK, GOI, BLR" />
        </div>
        <div class="form-field full">
          <div class="callout" style="margin:4px 0 0">
            ${icon('info', 16)}
            <div>This will update your active trip destination to that exact state/city and generate a fresh day-by-day itinerary, stays, things to do, cuisine guide, and Skyscanner/Booking links for it.</div>
          </div>
        </div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">${icon('sparkle', 14)} Generate State Itinerary</button>
        </div>
      </form>
    `);
    document.getElementById('customStateForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const city = fd.get('city').trim();
      const numDays = Math.max(1, Math.min(21, Number(fd.get('numDays')) || trip.numDays));
      const matched = store.findSubregion(trip.countryCode, city);
      const airportOverride = fd.get('airport').trim().toUpperCase();
      trip.city = city;
      trip.name = `${city} Explorer`;
      trip.numDays = numDays;
      trip.endDate = utils.addDays(trip.startDate, numDays - 1);
      trip.destAirport = airportOverride || matched?.airport || country.airport;
      trip.days = store.generateDays({
        countryCode: trip.countryCode,
        city,
        numDays,
        startDate: trip.startDate,
        pace: trip.pace,
        budgetStyle: trip.budgetStyle
      });
      store.state.activeDayFilter = 'all';
      closeModal();
      store.notify();
      showToast(`Generated ${numDays}-day itinerary for ${city}!`, 'success');
    });
  }

  function openEditTripModal() {
    const trip = store.getActiveTrip();
    const cur = store.state.settings.displayCurrency;
    const budgetInCur = Math.round(convertAmount(trip.budgetUSD, 'USD', cur));
    openModal('Edit Active Trip', `
      <form id="editTripForm" class="form-grid">
        <div class="form-field full"><label>Trip Name</label><input name="name" class="form-input" value="${esc(trip.name)}" required /></div>
        <div class="form-field"><label>City / Region</label><input name="city" class="form-input" value="${esc(trip.city)}" required /></div>
        <div class="form-field"><label>Origin Airport</label><input name="origin" class="form-input" value="${esc(trip.origin || 'BLR')}" /></div>
        <div class="form-field"><label>Start Date</label><input name="startDate" type="date" class="form-input" value="${esc(trip.startDate)}" required /></div>
        <div class="form-field"><label>Budget (${esc(cur)})</label><input name="budget" type="number" step="10" min="1" class="form-input" value="${budgetInCur}" required /></div>
        <div class="form-field"><label>Travelers</label><input name="travelers" type="number" min="1" max="15" class="form-input" value="${trip.travelers}" required /></div>
        <div class="form-field"><label>Pace</label>
          <select name="pace" class="form-select">
            <option value="Relaxed" ${trip.pace === 'Relaxed' ? 'selected' : ''}>Relaxed</option>
            <option value="Balanced" ${trip.pace === 'Balanced' ? 'selected' : ''}>Balanced</option>
            <option value="Packed" ${trip.pace === 'Packed' ? 'selected' : ''}>Packed</option>
          </select>
        </div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    `);

    document.getElementById('editTripForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      trip.name = fd.get('name').trim();
      trip.city = fd.get('city').trim();
      trip.origin = fd.get('origin').trim().toUpperCase();
      trip.startDate = fd.get('startDate');
      trip.endDate = utils.addDays(trip.startDate, trip.numDays - 1);
      trip.days.forEach((d, idx) => { d.date = utils.addDays(trip.startDate, idx); });
      trip.budgetUSD = Math.round(convertAmount(Number(fd.get('budget')), cur, 'USD'));
      trip.travelers = Number(fd.get('travelers'));
      trip.pace = fd.get('pace');
      closeModal();
      store.notify();
      showToast('Trip details updated!', 'success');
    });
  }

  function openActivityModal(dayIdx = 0, editAct = null) {
    const trip = store.getActiveTrip();
    const cur = store.state.settings.displayCurrency;
    const costDisplay = editAct ? Math.round(convertAmount(editAct.costUSD || 0, 'USD', cur)) : 0;
    openModal(editAct ? 'Edit Activity' : 'Add Activity to Itinerary', `
      <form id="activityForm" class="form-grid">
        <div class="form-field full"><label>Title</label><input name="title" class="form-input" value="${esc(editAct?.title || '')}" placeholder="e.g. Sunset Boat Tour" required /></div>
        <div class="form-field"><label>Day</label>
          <select name="dayIdx" class="form-select">
            ${trip.days.map((_, i) => `<option value="${i}" ${i === dayIdx ? 'selected' : ''}>Day ${i + 1}</option>`).join('')}
          </select>
        </div>
        <div class="form-field"><label>Time</label><input name="time" class="form-input" value="${esc(editAct?.time || '10:00')}" placeholder="e.g. 09:30" /></div>
        <div class="form-field"><label>Category</label>
          <select name="cat" class="form-select">
            ${['Iconic Sights', 'Food & Dining', 'Culture & Museums', 'Outdoor & Adventure', 'Shopping & Markets', 'Nightlife & Entertainment', 'Transport', 'Wellness & Relaxation', 'Hidden Gems']
              .map((c) => `<option value="${c}" ${editAct?.cat === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-field"><label>Est. Cost (${esc(cur)})</label><input name="cost" type="number" step="0.5" min="0" class="form-input" value="${costDisplay}" /></div>
        <div class="form-field full"><label>Notes / Insider Tips</label><textarea name="notes" class="form-textarea" placeholder="Booking refs, meeting point, reminders...">${esc(editAct?.notes || '')}</textarea></div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">${editAct ? 'Update Activity' : 'Add Activity'}</button>
        </div>
      </form>
    `);

    document.getElementById('activityForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const targetDay = Number(fd.get('dayIdx'));
      const costUSD = convertAmount(Number(fd.get('cost')) || 0, cur, 'USD');
      if (editAct) {
        if (targetDay !== dayIdx) {
          trip.days[dayIdx].items = trip.days[dayIdx].items.filter((i) => i.id !== editAct.id);
          trip.days[targetDay].items.push({ ...editAct, title: fd.get('title').trim(), time: fd.get('time'), cat: fd.get('cat'), costUSD, notes: fd.get('notes').trim() });
        } else {
          Object.assign(editAct, { title: fd.get('title').trim(), time: fd.get('time'), cat: fd.get('cat'), costUSD, notes: fd.get('notes').trim() });
        }
        store.notify();
        showToast('Activity updated!', 'success');
      } else {
        store.addActivityToDay(trip.id, targetDay, { title: fd.get('title').trim(), time: fd.get('time'), cat: fd.get('cat'), costUSD, notes: fd.get('notes').trim() });
        showToast(`Added to Day ${targetDay + 1}!`, 'success');
      }
      closeModal();
    });
  }

  function openAddExpenseModal(prefill = {}) {
    const trip = store.getActiveTrip();
    const cur = prefill.currency || store.state.settings.displayCurrency;
    openModal('Add Trip Expense', `
      <form id="modalExpenseForm" class="form-grid">
        <div class="form-field full"><label>Description</label><input name="title" class="form-input" value="${esc(prefill.title || '')}" placeholder="e.g. Hotel night, Train ticket, Dinner" required /></div>
        <div class="form-field"><label>Amount</label><input name="amount" type="number" step="0.01" min="0" class="form-input" value="${esc(prefill.amount || '')}" required /></div>
        <div class="form-field"><label>Currency</label>
          <select name="currency" class="form-select">
            ${Object.keys(window.WanderAtlas.CURRENCIES).map((k) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${k}</option>`).join('')}
          </select>
        </div>
        <div class="form-field"><label>Category</label>
          <select name="category" class="form-select">
            ${window.WanderAtlas.EXPENSE_CATEGORIES.map((c) => `<option value="${c.id}" ${(prefill.category || 'food') === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field"><label>Date</label><input name="date" type="date" class="form-input" value="${esc(prefill.date || trip.startDate)}" /></div>
        <div class="form-field"><label>Paid By</label>
          <select name="paidBy" class="form-select">
            ${(trip.travelerNames || ['You']).map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field"><label>Payment Method</label>
          <select name="method" class="form-select">
            <option>Credit Card</option><option>Debit Card</option><option>Cash</option><option>UPI / Digital Wallet</option>
          </select>
        </div>
        <div class="form-field full"><label>Notes</label><input name="notes" class="form-input" value="${esc(prefill.notes || '')}" placeholder="Optional receipt note..." /></div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Expense</button>
        </div>
      </form>
    `);

    document.getElementById('modalExpenseForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.addExpense(trip.id, {
        title: fd.get('title').trim(),
        amount: Number(fd.get('amount')),
        currency: fd.get('currency'),
        category: fd.get('category'),
        date: fd.get('date'),
        paidBy: fd.get('paidBy'),
        method: fd.get('method'),
        notes: fd.get('notes').trim()
      });
      closeModal();
      showToast('Expense logged!', 'success');
    });
  }

  function openAddStayModal() {
    const cur = store.state.settings.displayCurrency;
    openModal('Add Custom / Booked Accommodation', `
      <form id="customStayForm" class="form-grid">
        <div class="form-field full"><label>Property Name</label><input name="name" class="form-input" required placeholder="e.g. Airbnb Loft near Shinjuku Station" /></div>
        <div class="form-field"><label>Type</label>
          <select name="type" class="form-select">
            <option>Mid-Range</option><option>Boutique Hotel</option><option>Luxury Hotel</option><option>Budget / Hostel</option><option>Unique Stay / Villa</option>
          </select>
        </div>
        <div class="form-field"><label>Neighborhood</label><input name="neighborhood" class="form-input" placeholder="e.g. Old Quarter" /></div>
        <div class="form-field"><label>Rate per Night (${esc(cur)})</label><input name="price" type="number" step="1" min="0" class="form-input" required /></div>
        <div class="form-field"><label>Rating</label><input name="rating" type="number" step="0.1" min="1" max="5" class="form-input" value="4.7" /></div>
        <div class="form-field full"><label>Confirmation # / Notes</label><textarea name="note" class="form-textarea" placeholder="Booking ref, check-in code, host phone..."></textarea></div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Stay</button>
        </div>
      </form>
    `);
    document.getElementById('customStayForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const trip = store.getActiveTrip();
      trip.customStays = trip.customStays || [];
      trip.customStays.unshift({
        id: uid('stay'),
        name: fd.get('name').trim(),
        type: fd.get('type'),
        neighborhood: fd.get('neighborhood').trim() || trip.city,
        priceUSD: convertAmount(Number(fd.get('price')), cur, 'USD'),
        rating: Number(fd.get('rating')) || 4.7,
        amenities: ['Saved Stay'],
        note: fd.get('note').trim()
      });
      closeModal();
      store.notify();
      showToast('Accommodation saved!', 'success');
    });
  }

  function openAddDishModal() {
    const cur = store.state.settings.displayCurrency;
    openModal('Add Local Dish to Try', `
      <form id="customDishForm" class="form-grid">
        <div class="form-field full"><label>Dish Name</label><input name="name" class="form-input" required placeholder="e.g. Neer Dosa, Pastel de Nata" /></div>
        <div class="form-field"><label>Category</label>
          <select name="category" class="form-select"><option>Main Course</option><option>Street Food</option><option>Breakfast</option><option>Dessert</option><option>Beverage</option></select>
        </div>
        <div class="form-field"><label>Avg Price (${esc(cur)})</label><input name="price" type="number" step="0.5" min="0" class="form-input" value="8" /></div>
        <div class="form-field"><label>Spice Level</label>
          <select name="spice" class="form-select"><option>Mild</option><option>Medium</option><option>Spicy</option></select>
        </div>
        <div class="form-field"><label>Emoji Icon</label><input name="emoji" class="form-input" value="🍽️" /></div>
        <div class="form-field full"><label>Where to Try</label><input name="where" class="form-input" placeholder="Restaurant or neighborhood" /></div>
        <div class="form-field full"><label>Description / Note</label><textarea name="desc" class="form-textarea"></textarea></div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Add Dish</button>
        </div>
      </form>
    `);
    document.getElementById('customDishForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const trip = store.getActiveTrip();
      trip.customDishes = trip.customDishes || [];
      trip.customDishes.unshift({
        name: fd.get('name').trim(),
        local: 'Custom Pick',
        category: fd.get('category'),
        priceUSD: convertAmount(Number(fd.get('price')) || 8, cur, 'USD'),
        spice: fd.get('spice'),
        emoji: fd.get('emoji').trim() || '🍽️',
        dietary: ['Local Pick'],
        desc: fd.get('desc').trim() || 'Added to your personal culinary bucket list.',
        ingredients: 'Check locally',
        where: fd.get('where').trim() || trip.city,
        tip: 'Added by you!'
      });
      closeModal();
      store.notify();
      showToast('Dish added to your list!', 'success');
    });
  }

  function openAddTransportModal() {
    const trip = store.getActiveTrip();
    const cur = store.state.settings.displayCurrency;
    openModal('Log Booked Transport Ticket', `
      <form id="transportTicketForm" class="form-grid">
        <div class="form-field"><label>Mode</label>
          <select name="type" class="form-select"><option>Flight</option><option>Train</option><option>Bus</option><option>Ferry</option><option>Rental Car</option><option>Airport Transfer</option></select>
        </div>
        <div class="form-field"><label>Carrier / App</label><input name="carrier" class="form-input" placeholder="e.g. Indigo via Skyscanner" required /></div>
        <div class="form-field full"><label>Route</label><input name="route" class="form-input" placeholder="e.g. BLR → HND" required /></div>
        <div class="form-field"><label>Date</label><input name="date" type="date" class="form-input" value="${esc(trip.startDate)}" required /></div>
        <div class="form-field"><label>Time</label><input name="time" class="form-input" placeholder="e.g. 08:30 → 14:15" /></div>
        <div class="form-field"><label>Confirmation #</label><input name="ref" class="form-input" placeholder="e.g. PNR-X9K2" /></div>
        <div class="form-field"><label>Cost (${esc(cur)})</label><input name="cost" type="number" step="0.5" min="0" class="form-input" value="0" /></div>
        <div class="form-field"><label>Status</label>
          <select name="status" class="form-select"><option>Confirmed</option><option>Planned</option></select>
        </div>
        <div class="form-field" style="justify-content:center">
          <label class="flex items-center gap-2" style="cursor:pointer"><input type="checkbox" name="syncExpense" checked /> Also add to Expenses</label>
        </div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Ticket</button>
        </div>
      </form>
    `);
    document.getElementById('transportTicketForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const costUSD = convertAmount(Number(fd.get('cost')) || 0, cur, 'USD');
      trip.bookedTransports = trip.bookedTransports || [];
      trip.bookedTransports.unshift({
        id: uid('trn'),
        type: fd.get('type'),
        carrier: fd.get('carrier').trim(),
        route: fd.get('route').trim(),
        date: fd.get('date'),
        time: fd.get('time').trim(),
        ref: fd.get('ref').trim(),
        costUSD,
        status: fd.get('status')
      });
      if (fd.get('syncExpense') && costUSD > 0) {
        store.addExpense(trip.id, {
          title: `${fd.get('type')}: ${fd.get('route').trim()}`,
          category: 'transport',
          amount: Number(fd.get('cost')),
          currency: cur,
          date: fd.get('date'),
          notes: `Booked via ${fd.get('carrier')} ${fd.get('ref') ? `(${fd.get('ref')})` : ''}`
        });
      }
      closeModal();
      store.notify();
      showToast('Ticket saved!', 'success');
    });
  }

  function openManageTripsModal() {
    openModal('Manage Saved Trips', `
      <div class="mb-3 flex gap-2 wrap">
        <button class="btn btn-primary btn-sm" data-action="open-new-trip">${icon('plus', 14)} New Trip</button>
        <button class="btn btn-secondary btn-sm" data-action="export-all-json">${icon('download', 14)} Backup JSON</button>
        <label class="btn btn-secondary btn-sm" style="margin:0;cursor:pointer">${icon('upload', 14)} Import JSON <input type="file" id="importJsonInput" accept="application/json" hidden /></label>
      </div>
      <div>
        ${store.state.trips
          .map((t) => {
            const c = store.findCountry(t.countryCode);
            const active = t.id === store.state.activeTripId;
            return `
            <div class="settlement-row" style="gap:10px;border:1px solid ${active ? 'var(--primary)' : 'var(--border)'}">
              <div style="flex:1;min-width:0">
                <div class="fw-bold">${esc(c.flag)} ${esc(t.name)} ${active ? '<span class="badge badge-primary">Active</span>' : ''}</div>
                <div class="text-xs text-muted">${esc(t.city)} · ${t.numDays}d · ${esc(formatMoney(store.getTripExpensesUSD(t)))} spent</div>
              </div>
              <div class="flex gap-2">
                ${!active ? `<button class="btn btn-xs btn-primary" data-action="switch-trip" data-id="${esc(t.id)}">Open</button>` : ''}
                <button class="btn btn-xs btn-secondary" data-action="duplicate-trip" data-id="${esc(t.id)}">${icon('copy', 12)}</button>
                ${store.state.trips.length > 1 ? `<button class="btn btn-xs btn-danger" data-action="delete-trip" data-id="${esc(t.id)}">${icon('trash', 12)}</button>` : ''}
              </div>
            </div>`;
          })
          .join('')}
      </div>
    `);
    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          const list = Array.isArray(data.trips) ? data.trips : [data];
          list.forEach((t) => { if (t?.id && t?.days) store.state.trips.unshift({ ...t, id: uid('trip') }); });
          store.state.activeTripId = store.state.trips[0].id;
          closeModal();
          store.notify();
          showToast('Trips imported successfully!', 'success');
        } catch (_) {
          showToast('Invalid JSON backup file.', 'error');
        }
      };
      reader.readAsText(file);
    });
  }

  function openSettingsModal() {
    const s = store.state.settings;
    openModal('Settings & Integrations', `
      <form id="settingsForm" class="form-grid">
        <div class="form-field"><label>Display Currency</label>
          <select name="displayCurrency" class="form-select">
            ${Object.entries(window.WanderAtlas.CURRENCIES).map(([k, m]) => `<option value="${k}" ${k === s.displayCurrency ? 'selected' : ''}>${k} — ${esc(m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field"><label>Default Origin Airport</label>
          <input name="defaultOrigin" class="form-input" value="${esc(s.defaultOrigin || 'BLR')}" placeholder="e.g. BLR, DEL, JFK" />
        </div>
        <div class="form-field full">
          <div class="callout" style="margin:6px 0 0">
            ${icon('info', 16)}
            <div><strong>About Partner App Integrations:</strong> WanderAtlas launches pre-filled deep-links directly into Skyscanner, Google Flights, Kayak, Momondo, Expedia, Rome2Rio, Omio, Trainline, 12Go Asia, Booking.com, Airbnb, Agoda, Hostelworld, GetYourGuide, and Klook — no API keys required. Live weather &amp; photos load from free CORS-friendly Open-Meteo &amp; Wikipedia APIs when online.</div>
          </div>
        </div>
        <div class="form-field full">
          <button type="button" class="btn btn-danger btn-sm" data-action="reset-demo-data">Reset Sample Data</button>
        </div>
        <div class="modal-footer form-field full">
          <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Settings</button>
        </div>
      </form>
    `);
    document.getElementById('settingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.state.settings.displayCurrency = fd.get('displayCurrency');
      store.state.settings.defaultOrigin = fd.get('defaultOrigin').trim().toUpperCase() || 'BLR';
      closeModal();
      store.notify();
      showToast('Settings saved!', 'success');
    });
  }

  // Global Event Delegation
  document.addEventListener('click', async (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      store.state.activeView = navBtn.dataset.nav;
      closeMobileSidebar();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const regionPick = e.target.closest('[data-region-pick]');
    if (regionPick) {
      const r = regionPick.dataset.regionPick;
      store.state.filters.region = store.state.filters.region === r && r !== 'All' ? 'All' : r;
      store.state.filters.showAllCountries = false;
      renderApp();
      return;
    }

    const budgetPick = e.target.closest('[data-budget-pick]');
    if (budgetPick) {
      store.state.filters.budgetTier = budgetPick.dataset.budgetPick;
      renderApp();
      return;
    }

    const stayFilter = e.target.closest('[data-stay-filter]');
    if (stayFilter) {
      store.state.filters.stayType = stayFilter.dataset.stayFilter;
      renderApp();
      return;
    }

    const thingCat = e.target.closest('[data-thing-cat]');
    if (thingCat) {
      store.state.filters.thingCat = thingCat.dataset.thingCat;
      renderApp();
      return;
    }

    const foodFilter = e.target.closest('[data-food-filter]');
    if (foodFilter) {
      store.state.filters.foodFilter = foodFilter.dataset.foodFilter;
      renderApp();
      return;
    }

    const dayFilterBtn = e.target.closest('[data-day-filter]');
    if (dayFilterBtn) {
      const val = dayFilterBtn.dataset.dayFilter;
      store.state.activeDayFilter = val === 'all' ? 'all' : Number(val);
      renderApp();
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const trip = store.getActiveTrip();

    if (action === 'close-modal') closeModal();
    else if (action === 'open-new-trip') openNewTripModal('JP', actionEl.dataset.city || '');
    else if (action === 'quick-plan') openNewTripModal(actionEl.dataset.code, '');
    else if (action === 'quick-plan-state') openNewTripModal(actionEl.dataset.code, actionEl.dataset.city || '');
    else if (action === 'open-custom-state') openCustomStateModal();
    else if (action === 'switch-subregion') {
      const city = actionEl.dataset.city;
      const airport = actionEl.dataset.airport;
      trip.city = city;
      trip.name = `${city} Explorer`;
      trip.destAirport = airport || store.findCountry(trip.countryCode).airport;
      trip.days = store.generateDays({
        countryCode: trip.countryCode,
        city,
        numDays: trip.numDays,
        startDate: trip.startDate,
        pace: trip.pace,
        budgetStyle: trip.budgetStyle
      });
      store.state.activeDayFilter = 'all';
      store.notify();
      showToast(`Switched to ${city} — fresh itinerary generated!`, 'success');
    }
    else if (action === 'edit-trip') openEditTripModal();
    else if (action === 'show-all-countries') { store.state.filters.showAllCountries = true; renderApp(); }
    else if (action === 'open-add-activity') openActivityModal(Number(actionEl.dataset.day) || 0);
    else if (action === 'open-add-expense') openAddExpenseModal();
    else if (action === 'open-add-stay') openAddStayModal();
    else if (action === 'open-add-dish') openAddDishModal();
    else if (action === 'open-add-transport') openAddTransportModal();
    else if (action === 'export-csv') {
      exportExpensesCSV(trip, store.state.settings.displayCurrency);
      showToast('CSV exported!', 'success');
    } else if (action === 'export-all-json') {
      downloadFile(JSON.stringify({ trips: store.state.trips }, null, 2), 'wanderatlas_trips_backup.json', 'application/json');
      showToast('Backup JSON downloaded!', 'success');
    } else if (action === 'regenerate-itinerary') {
      trip.days = store.generateDays({
        countryCode: trip.countryCode, city: trip.city, numDays: trip.numDays,
        startDate: trip.startDate, pace: trip.pace, budgetStyle: trip.budgetStyle
      });
      store.notify();
      showToast('Fresh itinerary generated!', 'success');
    } else if (action === 'add-day') {
      trip.numDays += 1;
      const newDate = utils.addDays(trip.startDate, trip.days.length);
      trip.endDate = newDate;
      trip.days.push({ id: uid('day'), title: `Free Exploration Day`, date: newDate, items: [] });
      store.notify();
      showToast(`Added Day ${trip.days.length}!`);
    } else if (action === 'delete-day') {
      const idx = Number(actionEl.dataset.day);
      if (trip.days.length > 1) {
        trip.days.splice(idx, 1);
        trip.numDays = trip.days.length;
        store.notify();
        showToast('Day removed.');
      }
    } else if (action === 'toggle-act') {
      const act = trip.days[Number(actionEl.dataset.day)]?.items.find((i) => i.id === actionEl.dataset.id);
      if (act) { act.done = !act.done; store.notify(); }
    } else if (action === 'delete-act') {
      const d = trip.days[Number(actionEl.dataset.day)];
      if (d) { d.items = d.items.filter((i) => i.id !== actionEl.dataset.id); store.notify(); showToast('Activity deleted.'); }
    } else if (action === 'edit-act') {
      const dIdx = Number(actionEl.dataset.day);
      const act = trip.days[dIdx]?.items.find((i) => i.id === actionEl.dataset.id);
      if (act) openActivityModal(dIdx, act);
    } else if (action === 'move-act-up') {
      const dIdx = Number(actionEl.dataset.day);
      const iIdx = Number(actionEl.dataset.idx);
      const items = trip.days[dIdx]?.items;
      if (items && iIdx > 0) {
        [items[iIdx - 1], items[iIdx]] = [items[iIdx], items[iIdx - 1]];
        store.notify();
      }
    } else if (action === 'act-to-expense') {
      const act = trip.days[Number(actionEl.dataset.day)]?.items.find((i) => i.id === actionEl.dataset.id);
      if (act) {
        const cur = store.state.settings.displayCurrency;
        openAddExpenseModal({
          title: act.title,
          amount: Math.round(convertAmount(act.costUSD || 0, 'USD', cur)),
          currency: cur,
          category: act.cat === 'Food & Dining' ? 'food' : act.cat === 'Transport' ? 'transport' : 'activities',
          notes: act.notes || ''
        });
      }
    } else if (action === 'delete-expense') {
      trip.expenses = trip.expenses.filter((x) => x.id !== actionEl.dataset.id);
      store.notify();
      showToast('Expense removed.');
    } else if (action === 'toggle-shortlist') {
      trip.shortlistedStays = trip.shortlistedStays || [];
      const id = actionEl.dataset.id;
      const idx = trip.shortlistedStays.indexOf(id);
      if (idx === -1) { trip.shortlistedStays.push(id); showToast('Shortlisted stay!', 'success'); }
      else { trip.shortlistedStays.splice(idx, 1); showToast('Removed from shortlist.'); }
      store.notify();
    } else if (action === 'log-stay-expense') {
      const cur = store.state.settings.displayCurrency;
      openAddExpenseModal({
        title: `Stay: ${actionEl.dataset.name}`,
        amount: Math.round(convertAmount(Number(actionEl.dataset.cost), 'USD', cur)),
        currency: cur,
        category: 'accommodation'
      });
    } else if (action === 'delete-custom-stay') {
      trip.customStays = (trip.customStays || []).filter((s) => s.id !== actionEl.dataset.id);
      store.notify();
    } else if (action === 'add-thing-to-day') {
      const sel = document.getElementById(actionEl.dataset.select);
      const dayIdx = Number(sel?.value || 0);
      store.addActivityToDay(trip.id, dayIdx, {
        title: actionEl.dataset.title,
        cat: actionEl.dataset.cat,
        costUSD: Number(actionEl.dataset.cost) || 0,
        notes: actionEl.dataset.tip || '',
        time: actionEl.dataset.time || '10:00'
      });
      showToast(`Added "${actionEl.dataset.title}" to Day ${dayIdx + 1}!`, 'success');
    } else if (action === 'toggle-dish-tried') {
      trip.triedDishes = trip.triedDishes || [];
      const name = actionEl.dataset.name;
      const idx = trip.triedDishes.indexOf(name);
      if (idx === -1) { trip.triedDishes.push(name); showToast(`Marked "${name}" as tried!`, 'success'); }
      else { trip.triedDishes.splice(idx, 1); }
      store.notify();
    } else if (action === 'log-dish-expense') {
      const cur = store.state.settings.displayCurrency;
      openAddExpenseModal({
        title: `Dish: ${actionEl.dataset.name}`,
        amount: Math.round(convertAmount(Number(actionEl.dataset.cost) || 8, 'USD', cur) * 10) / 10,
        currency: cur,
        category: 'food'
      });
    } else if (action === 'dish-to-plan') {
      store.addActivityToDay(trip.id, 0, {
        title: `Try ${actionEl.dataset.name}`,
        cat: 'Food & Dining',
        costUSD: Number(actionEl.dataset.cost) || 8,
        notes: `Where to try: ${actionEl.dataset.where}`,
        time: '13:00'
      });
      showToast(`Added "${actionEl.dataset.name}" to Day 1!`, 'success');
    } else if (action === 'delete-transport') {
      trip.bookedTransports = (trip.bookedTransports || []).filter((t) => t.id !== actionEl.dataset.id);
      store.notify();
    } else if (action === 'toggle-check') {
      const item = (trip.checklist || []).find((i) => i.id === actionEl.dataset.id);
      if (item) { item.done = !item.done; store.notify(); }
    } else if (action === 'delete-check') {
      trip.checklist = (trip.checklist || []).filter((i) => i.id !== actionEl.dataset.id);
      store.notify();
    } else if (action === 'remove-traveler') {
      trip.travelerNames.splice(Number(actionEl.dataset.idx), 1);
      trip.travelers = Math.max(1, trip.travelerNames.length);
      store.notify();
    } else if (action === 'switch-trip') {
      store.state.activeTripId = actionEl.dataset.id;
      store.state.activeDayFilter = 'all';
      closeModal();
      store.notify();
      showToast('Switched active trip.');
    } else if (action === 'duplicate-trip') {
      const src = store.state.trips.find((t) => t.id === actionEl.dataset.id);
      if (src) {
        const clone = JSON.parse(JSON.stringify(src));
        clone.id = uid('trip');
        clone.name = `${src.name} (Copy)`;
        store.state.trips.unshift(clone);
        store.notify();
        openManageTripsModal();
        showToast('Trip duplicated!');
      }
    } else if (action === 'delete-trip') {
      store.state.trips = store.state.trips.filter((t) => t.id !== actionEl.dataset.id);
      if (store.state.activeTripId === actionEl.dataset.id) store.state.activeTripId = store.state.trips[0].id;
      store.notify();
      openManageTripsModal();
      showToast('Trip deleted.');
    } else if (action === 'reset-demo-data') {
      localStorage.removeItem('wanderatlas_state_v2');
      location.reload();
    } else if (action === 'fetch-live') {
      const query = actionEl.dataset.query;
      actionEl.textContent = 'Loading…';
      const info = await fetchLiveDestinationInfo(query);
      window.WanderAtlas._liveCache[query] = info;
      if (info.weather || info.image) {
        showToast(`Loaded live weather${info.image ? ' & photo' : ''} for ${query}!`, 'success');
      } else {
        showToast('Live lookup unavailable offline — showing local guide.', 'error');
      }
      renderApp();
    }
  });

  // Delegated form submissions & live inputs
  document.addEventListener('submit', (e) => {
    const trip = store.getActiveTrip();
    if (e.target.id === 'quickExpenseForm') {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.addExpense(trip.id, {
        title: fd.get('title').trim(),
        amount: Number(fd.get('amount')),
        currency: fd.get('currency'),
        category: fd.get('category'),
        paidBy: fd.get('paidBy'),
        date: trip.startDate
      });
      showToast('Expense added!', 'success');
    } else if (e.target.id === 'flightSearchForm') {
      e.preventDefault();
      trip.origin = document.getElementById('flOrigin').value.trim().toUpperCase() || 'BLR';
      trip.startDate = document.getElementById('flDepart').value || trip.startDate;
      trip.endDate = document.getElementById('flReturn').value || trip.endDate;
      trip.flightTripType = document.getElementById('flType').value;
      trip.flightCabin = document.getElementById('flCabin').value;
      trip.travelers = Math.max(1, Number(document.getElementById('flPax').value) || 1);
      const customDest = document.getElementById('flDest').value.trim().toUpperCase();
      if (customDest) trip.destAirport = customDest;
      store.notify();
      showToast('Flight search links updated for Skyscanner, Google Flights & Kayak!', 'success');
    } else if (e.target.id === 'addChecklistForm') {
      e.preventDefault();
      const txt = document.getElementById('chkText').value.trim();
      if (!txt) return;
      trip.checklist.unshift({ id: uid('chk'), text: txt, category: 'Custom', done: false });
      store.notify();
    } else if (e.target.id === 'addTravelerForm') {
      e.preventDefault();
      const name = document.getElementById('travelerNameInput').value.trim();
      if (!name) return;
      trip.travelerNames = trip.travelerNames || ['You'];
      trip.travelerNames.push(name);
      trip.travelers = trip.travelerNames.length;
      store.notify();
      showToast(`Added ${name} to group!`, 'success');
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'countrySearchInput') {
      store.state.filters.countrySearch = e.target.value;
      store.state.filters.showAllCountries = false;
      const pos = e.target.selectionStart;
      renderApp();
      const inp = document.getElementById('countrySearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'countrySortSelect') {
      store.state.filters.countrySort = e.target.value;
      renderApp();
    } else if (e.target.id === 'sidebarTripSelect') {
      store.state.activeTripId = e.target.value;
      store.state.activeDayFilter = 'all';
      store.notify();
    } else if (e.target.id === 'globalCurrencySelect') {
      store.state.settings.displayCurrency = e.target.value;
      store.notify();
      showToast(`Currency switched to ${e.target.value}`);
    }
  });

  // Static shell button listeners
  document.getElementById('newTripBtn').addEventListener('click', () => openNewTripModal());
  document.getElementById('topbarNewTripBtn').addEventListener('click', () => openNewTripModal());
  document.getElementById('manageTripsBtn').addEventListener('click', openManageTripsModal);
  document.getElementById('settingsBtn').addEventListener('click', openSettingsModal);
  document.getElementById('printTripBtn').addEventListener('click', () => window.print());
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    store.state.settings.theme = store.state.settings.theme === 'dark' ? 'light' : 'dark';
    store.notify();
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('show');
  });
  document.getElementById('sidebarCloseBtn').addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('modalOverlay').hidden) closeModal();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-region-pick]')) {
      e.preventDefault();
      e.target.click();
    }
  });

  store.subscribe(() => renderApp());
  hydrateIcons(document);
  renderApp();
})();

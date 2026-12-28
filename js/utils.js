window.WanderAtlas = window.WanderAtlas || {};

(function () {
  const ICONS = {
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    checkSquare: '<rect x="3" y="5" width="6" height="6" rx="1"/><path d="m3 17 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    sparkle: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z"/>',
    grip: '<circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    arrowUp: '<polyline points="18 15 12 9 6 15"/>',
    arrowDown: '<polyline points="6 9 12 15 18 9"/>',
    train: '<rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>',
    car: '<path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
  };

  function icon(name, size = 16) {
    const path = ICONS[name] || ICONS.compass;
    return `<svg class="ico" style="width:${size}px;height:${size}px" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      const size = Number(el.getAttribute('data-size')) || 16;
      el.innerHTML = icon(name, size);
    });
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function getRate(code) {
    const custom = window.WanderAtlas.store?.state?.settings?.customRates?.[code];
    if (custom && Number(custom) > 0) return Number(custom);
    return window.WanderAtlas.CURRENCIES[code]?.rate || 1;
  }

  function convertAmount(amount, fromCode, toCode) {
    if (!amount || isNaN(amount)) return 0;
    const fromRate = getRate(fromCode || 'USD');
    const toRate = getRate(toCode || 'USD');
    return (Number(amount) / fromRate) * toRate;
  }

  function formatMoney(amountUSD, currencyCode, isAlreadyInCurrency = false) {
    const code = currencyCode || window.WanderAtlas.store?.state?.settings?.displayCurrency || 'USD';
    const meta = window.WanderAtlas.CURRENCIES[code] || { symbol: `${code} `, rate: 1 };
    const value = isAlreadyInCurrency ? Number(amountUSD || 0) : convertAmount(amountUSD, 'USD', code);
    const sign = value < -0.004 ? '-' : '';
    const absVal = Math.abs(value);
    const decimals = ['JPY', 'KRW', 'INR', 'THB'].includes(code) && absVal >= 10 ? 0 : (absVal % 1 === 0 ? 0 : 2);
    const formatted = absVal.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return `${sign}${meta.symbol}${formatted}`;
  }

  function addDays(dateStr, days) {
    if (!dateStr) return '';
    const parts = dateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
    const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + days));
    return d.toISOString().slice(0, 10);
  }

  function formatDateShort(dateStr) {
    if (!dateStr) return '';
    const d = new Date(`${dateStr}T00:00:00`);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function yymmdd(dateStr) {
    if (!dateStr || dateStr.length < 10) return '';
    return dateStr.slice(2, 4) + dateStr.slice(5, 7) + dateStr.slice(8, 10);
  }

  function cleanIATA(str, fallback = 'DEL') {
    if (!str) return fallback;
    const match = str.toUpperCase().match(/\b([A-Z]{3})\b/);
    return match ? match[1] : str.trim().slice(0, 3).toUpperCase() || fallback;
  }

  // Real, accurate deep-links into partner travel apps
  function buildFlightLinks({ origin, destination, departDate, returnDate, travelers = 1, tripType = 'roundtrip', cabin = 'economy' }) {
    const fromCode = cleanIATA(origin, 'BLR').toLowerCase();
    const toCode = cleanIATA(destination, 'HND').toLowerCase();
    const d1 = yymmdd(departDate);
    const d2 = tripType === 'roundtrip' && returnDate ? yymmdd(returnDate) : '';
    const skyCabin = cabin === 'business' ? 'business' : cabin === 'first' ? 'first' : cabin === 'premiumeconomy' ? 'premiumeconomy' : 'economy';
    const skyPath = d2
      ? `${fromCode}/${toCode}/${d1}/${d2}/`
      : `${fromCode}/${toCode}/${d1}/`;

    const skyscannerUrl = `https://www.skyscanner.co.in/transport/flights/${skyPath}?adultsv2=${travelers}&cabinclass=${skyCabin}&rtn=${tripType === 'roundtrip' ? 1 : 0}`;
    const googleQ = `Flights from ${origin || fromCode.toUpperCase()} to ${destination || toCode.toUpperCase()} on ${departDate || 'upcoming'}${tripType === 'roundtrip' && returnDate ? ` returning ${returnDate}` : ''} for ${travelers} ${cabin}`;
    const googleFlightsUrl = `https://www.google.com/travel/flights?q=${encodeURIComponent(googleQ)}`;
    const kayakDate = returnDate && tripType === 'roundtrip' ? `${departDate}/${returnDate}` : departDate;
    const kayakUrl = `https://www.kayak.com/flights/${fromCode.toUpperCase()}-${toCode.toUpperCase()}/${kayakDate}/${travelers}adults?sort=bestflight_a`;
    const momondoUrl = `https://www.momondo.com/flight-search/${fromCode.toUpperCase()}-${toCode.toUpperCase()}/${kayakDate}/${travelers}adults?sort=bestflight_a`;
    const expediaUrl = `https://www.expedia.com/Flights-Search?trip=${tripType}&leg1=from:${encodeURIComponent(fromCode.toUpperCase())},to:${encodeURIComponent(toCode.toUpperCase())},departure:${encodeURIComponent(departDate)}TANYT${tripType === 'roundtrip' && returnDate ? `&leg2=from:${encodeURIComponent(toCode.toUpperCase())},to:${encodeURIComponent(fromCode.toUpperCase())},departure:${encodeURIComponent(returnDate)}TANYT` : ''}&passengers=adults:${travelers}&mode=search`;

    return [
      { name: 'Skyscanner', tag: 'SK', color: '#0770e3', desc: 'Compare hundreds of airlines & cheapest month deals', url: skyscannerUrl },
      { name: 'Google Flights', tag: 'GF', color: '#1a73e8', desc: 'Fast fare calendar, price graph & tracking alerts', url: googleFlightsUrl },
      { name: 'Kayak', tag: 'KY', color: '#ff690f', desc: 'Hacker fares & multi-airline flexible search', url: kayakUrl },
      { name: 'Momondo', tag: 'MM', color: '#6b2fa0', desc: 'Independent fare insights & mix-and-match flights', url: momondoUrl },
      { name: 'Expedia', tag: 'EX', color: '#1f3668', desc: 'Bundle flights + hotels for member discounts', url: expediaUrl }
    ];
  }

  function buildGroundLinks({ originCity, destCity, countryName, region }) {
    const o = encodeURIComponent(originCity || 'Airport');
    const d = encodeURIComponent(`${destCity || countryName}`);
    const full = encodeURIComponent(`${destCity || ''} ${countryName || ''}`.trim());

    const links = [
      { name: 'Rome2Rio', tag: 'R2R', color: '#e63946', desc: 'Door-to-door routes: planes, trains, buses, ferries & taxis', url: `https://www.rome2rio.com/map/${o}/${d}` },
      { name: 'Google Maps Transit', tag: 'GM', color: '#1b7f4b', desc: 'Live metro, bus & walking directions at destination', url: `https://www.google.com/maps/search/?api=1&query=${full}` },
      { name: 'Rentalcars.com', tag: 'RC', color: '#0077b6', desc: 'Compare car rentals for road trips & island exploring', url: `https://www.rentalcars.com/SearchResults.do?searchTerm=${full}` },
      { name: 'Uber', tag: 'UB', color: '#111827', desc: 'Check rideshare coverage & airport pickup estimates', url: `https://m.uber.com/` }
    ];

    if (region === 'Europe') {
      links.splice(1, 0,
        { name: 'Omio', tag: 'OM', color: '#132968', desc: 'Compare European trains, buses & regional flights', url: `https://www.omio.com/` },
        { name: 'Trainline', tag: 'TL', color: '#00a88f', desc: 'Instant mobile rail tickets across Europe & UK', url: `https://www.thetrainline.com/` }
      );
    } else if (region === 'Asia') {
      links.splice(1, 0,
        { name: '12Go Asia', tag: '12G', color: '#e85d04', desc: 'Trains, ferries, VIP buses & transfers across Asia', url: `https://12go.asia/en` },
        { name: 'Grab / Gojek', tag: 'GR', color: '#00b14f', desc: 'Essential rideshare & bike-taxi app across SE Asia', url: `https://www.grab.com/` }
      );
      if ((countryName || '').toLowerCase() === 'india') {
        links.push({ name: 'redBus India', tag: 'rB', color: '#d84e55', desc: 'Intercity sleeper & Volvo buses across India', url: `https://www.redbus.in/` });
        links.push({ name: 'IRCTC Rail', tag: 'IR', color: '#213d77', desc: 'Official Indian Railways / Vande Bharat booking', url: `https://www.irctc.co.in/` });
      }
    } else {
      links.splice(1, 0,
        { name: 'Omio', tag: 'OM', color: '#132968', desc: 'Global train, coach & airport transfer search', url: `https://www.omio.com/` }
      );
    }

    return links;
  }

  function buildStayLinks({ city, country, checkIn, checkOut, guests = 2 }) {
    const q = `${city ? `${city}, ` : ''}${country}`;
    const eq = encodeURIComponent(q);
    const inPart = checkIn || '';
    const outPart = checkOut || '';

    return [
      { name: 'Booking.com', tag: 'B.', color: '#003580', desc: 'Hotels, riads, apartments & free-cancellation filters', url: `https://www.booking.com/searchresults.html?ss=${eq}&checkin=${inPart}&checkout=${outPart}&group_adults=${guests}` },
      { name: 'Airbnb', tag: 'Ab', color: '#ff385c', desc: 'Local homes, villas & unique neighborhood stays', url: `https://www.airbnb.com/s/${encodeURIComponent(q)}/homes?checkin=${inPart}&checkout=${outPart}&adults=${guests}` },
      { name: 'Agoda', tag: 'Ag', color: '#5392f9', desc: 'Strong member rates especially across Asia-Pacific', url: `https://www.agoda.com/search?city=${eq}&checkIn=${inPart}&checkOut=${outPart}&adults=${guests}` },
      { name: 'Hostelworld', tag: 'HW', color: '#f25621', desc: 'Verified hostels, social dorms & private budget rooms', url: `https://www.hostelworld.com/search?search_keywords=${eq}` },
      { name: 'Hotels.com', tag: 'H.', color: '#d32f2f', desc: 'Rewards nights & price-guaranteed hotel deals', url: `https://www.hotels.com/Hotel-Search?destination=${eq}&startDate=${inPart}&endDate=${outPart}&adults=${guests}` }
    ];
  }

  function buildActivityLinks({ city, country }) {
    const q = encodeURIComponent(`${city ? `${city} ` : ''}${country}`.trim());
    return [
      { name: 'GetYourGuide', tag: 'GYG', color: '#ff5533', desc: 'Skip-the-line museum tickets & guided day trips', url: `https://www.getyourguide.com/s/?q=${q}` },
      { name: 'Klook', tag: 'KL', color: '#ff5b00', desc: 'Transit passes, SIMs, eSIMs & attraction bundles', url: `https://www.klook.com/search/result/?query=${q}` },
      { name: 'Viator', tag: 'VI', color: '#2b7a78', desc: 'Small-group excursions, cooking classes & cruises', url: `https://www.viator.com/searchResults/all?text=${q}` },
      { name: 'TripAdvisor', tag: 'TA', color: '#00aa6c', desc: 'Traveler photos, reviews & hidden-gem rankings', url: `https://www.tripadvisor.com/Search?q=${q}` }
    ];
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportExpensesCSV(trip, currencyCode) {
    const headers = ['Title', 'Category', 'Date', 'Original Amount', 'Original Currency', `Converted (${currencyCode})`, 'Paid By', 'Method', 'Notes'];
    const rows = (trip.expenses || []).map((e) => {
      const conv = convertAmount(e.amount, e.currency || 'USD', currencyCode).toFixed(2);
      return [e.title, e.category, e.date, e.amount, e.currency || 'USD', conv, e.paidBy || '', e.method || '', e.notes || '']
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(',');
    });
    downloadFile([headers.join(','), ...rows].join('\n'), `${trip.name.replace(/[^a-z0-9]+/gi, '_')}_expenses.csv`, 'text/csv;charset=utf-8;');
  }

  // Optional progressive enhancement: fetch real Wikipedia photo/summary + Open-Meteo current weather when online
  const liveCache = {};
  async function fetchLiveDestinationInfo(cityOrCountry) {
    const key = cityOrCountry.toLowerCase().trim();
    if (liveCache[key]) return liveCache[key];

    const result = { summary: null, image: null, weather: null, fetchedAt: Date.now() };
    const cleanQuery = cityOrCountry.split('&')[0].split('/')[0].trim();

    try {
      const wikiRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanQuery)}`);
      if (wikiRes.ok) {
        const w = await wikiRes.json();
        if (w.extract) result.summary = w.extract.slice(0, 260) + (w.extract.length > 260 ? '…' : '');
        if (w.thumbnail?.source) result.image = w.thumbnail.source;
      }
    } catch (_) { /* offline or blocked */ }

    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanQuery)}&count=1&format=json`);
      if (geoRes.ok) {
        const geo = await geoRes.json();
        const place = geo.results?.[0];
        if (place) {
          const wxRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`);
          if (wxRes.ok) {
            const wx = await wxRes.json();
            const c = wx.current;
            if (c) {
              result.weather = {
                tempC: Math.round(c.temperature_2m),
                humidity: c.relative_humidity_2m,
                windKmh: Math.round(c.wind_speed_10m),
                label: place.name,
                country: place.country,
                condition: weatherCodeLabel(c.weather_code)
              };
            }
          }
        }
      }
    } catch (_) { /* offline or blocked */ }

    liveCache[key] = result;
    return result;
  }

  function weatherCodeLabel(code) {
    if (code === 0) return 'Clear skies';
    if (code <= 3) return 'Partly cloudy';
    if (code <= 48) return 'Misty / Fog';
    if (code <= 67) return 'Rain showers';
    if (code <= 77) return 'Snowfall';
    if (code <= 82) return 'Heavy showers';
    return 'Thunderstorms';
  }

  window.WanderAtlas.utils = {
    icon,
    hydrateIcons,
    esc,
    uid,
    getRate,
    convertAmount,
    formatMoney,
    addDays,
    formatDateShort,
    cleanIATA,
    buildFlightLinks,
    buildGroundLinks,
    buildStayLinks,
    buildActivityLinks,
    downloadFile,
    exportExpensesCSV,
    fetchLiveDestinationInfo
  };
})();

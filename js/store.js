window.WanderAtlas = window.WanderAtlas || {};

(function () {
  const STORAGE_KEY = 'wanderatlas_state_v2';
  const { uid, addDays, convertAmount } = window.WanderAtlas.utils;

  function findCountry(codeOrName) {
    const list = window.WanderAtlas.COUNTRIES;
    if (!codeOrName) return list.find((c) => c.code === 'JP') || list[0];
    const q = String(codeOrName).trim().toLowerCase();
    return (
      list.find((c) => c.code.toLowerCase() === q) ||
      list.find((c) => c.name.toLowerCase() === q) ||
      list.find((c) => c.name.toLowerCase().includes(q)) ||
      list[0]
    );
  }

  function findSubregion(countryCode, customCity) {
    const subs = window.WanderAtlas.SUBREGIONS?.[countryCode];
    if (!subs || !customCity) return null;
    const q = String(customCity).trim().toLowerCase();
    if (!q) return null;
    return subs.find((s) =>
      s.name.toLowerCase() === q ||
      q.includes(s.name.toLowerCase()) ||
      s.name.toLowerCase().includes(q) ||
      s.hubCity.toLowerCase().includes(q) ||
      (s.highlights || []).some((h) => q.includes(h.toLowerCase()) || h.toLowerCase().includes(q))
    ) || null;
  }

  function isDefaultCity(curated, customCity) {
    if (!customCity || !curated?.cityDefault) return true;
    const q = customCity.trim().toLowerCase();
    const def = curated.cityDefault.trim().toLowerCase();
    return q === def || def.includes(q);
  }

  // Returns state/region guide if matched, custom-tailored state/city guide if user picked another state, or curated country guide!
  function getGuide(countryCode, customCity) {
    const country = findCountry(countryCode);
    const curated = window.WanderAtlas.GUIDES[country.code];
    const sub = findSubregion(country.code, customCity);

    // 1. Exact or matching curated State / Province / Region guide!
    if (sub) {
      const base = curated || {};
      const stateAccomms = (base.accommodations || []).map((a) => ({
        ...a,
        neighborhood: `${sub.hubCity.split(',')[0].trim()} · ${a.type}`
      }));
      const defaultAccomms = stateAccomms.length ? stateAccomms : [
        { name: `Heritage / Luxury Resort in ${sub.name}`, type: 'Luxury Hotel', neighborhood: sub.hubCity, priceUSD: Math.round(country.dailyBudgetUSD * 2.2), rating: 4.9, amenities: ['Breakfast', 'Scenic Views', 'Pool'], note: `Top-rated stay in ${sub.name}.` },
        { name: `Boutique Stay in ${sub.hubCity.split(',')[0].trim()}`, type: 'Boutique Hotel', neighborhood: 'Central District', priceUSD: Math.round(country.dailyBudgetUSD * 1.15), rating: 4.7, amenities: ['Free Wi-Fi', 'Breakfast', 'Central'], note: 'Warm local character close to top highlights.' },
        { name: `Comfort Mid-Range Hotel`, type: 'Mid-Range', neighborhood: sub.hubCity.split(',')[0].trim(), priceUSD: Math.round(country.dailyBudgetUSD * 0.75), rating: 4.5, amenities: ['AC', 'Free Wi-Fi', 'Central'], note: 'Great base for exploring the region.' },
        { name: `Traveler Hostel / Homestay`, type: 'Budget / Hostel', neighborhood: sub.hubCity.split(',')[0].trim(), priceUSD: Math.round(Math.max(12, country.dailyBudgetUSD * 0.28)), rating: 4.6, amenities: ['Free Wi-Fi', 'Social Lounge', 'Local Tips'], note: 'Affordable & welcoming for solo travelers or groups.' }
      ];
      return {
        country: { ...country, airport: sub.airport || country.airport, bestTime: sub.bestTime || country.bestTime },
        isCurated: true,
        isSubregion: true,
        subregionName: sub.name,
        displayCity: customCity || sub.hubCity,
        cityDefault: sub.hubCity,
        tagline: sub.tagline,
        transitCard: base.transitCard || `Use ${country.rideApp} and local transit cards around ${sub.name}.`,
        tipping: base.tipping || '5–10% at sit-down restaurants if no service charge is included.',
        plug: base.plug || 'Check plug adapter before flying (universal adapter recommended!)',
        emergency: base.emergency || 'Save local emergency numbers offline before landing.',
        driveSide: base.driveSide || 'Verify local rules before renting a car',
        waterSafe: base.waterSafe !== undefined ? base.waterSafe : (country.region === 'Europe' || country.region === 'Oceania'),
        airportTransfers: sub.airportTransfers || base.airportTransfers || [],
        localTransport: sub.localTransport || base.localTransport || [`Rideshare / Taxi: ${country.rideApp}`],
        dishes: [...(sub.dishes || []), ...(base.dishes || []).slice(0, 2)],
        accommodations: defaultAccomms,
        thingsToDo: sub.thingsToDo || [],
        sampleDays: sub.sampleDays || []
      };
    }

    // 2. Curated country default (when user didn't request a different state/city)
    if (curated && isDefaultCity(curated, customCity)) {
      return { ...curated, country, isCurated: true, displayCity: customCity || curated.cityDefault };
    }

    // 3. Tailored generator for ANY OTHER state, province, district, or city inside ANY country (even curated ones!)
    const city = customCity || country.capital;
    const regionTemplates = window.WanderAtlas.REGION_FOOD_TEMPLATES[country.region] || window.WanderAtlas.REGION_FOOD_TEMPLATES.Asia;
    const b = country.dailyBudgetUSD;
    const highlights = (customCity && curated)
      ? [`${city} Historic Landmarks`, `${city} Scenic Nature & Parks`, `${city} Old Markets & Crafts`]
      : (country.highlights || [`${city} Historic Center`, 'Central Market', 'Scenic Viewpoint']);

    const signatureDishes = country.dishPreview.split(/,|&/).map((s) => s.trim()).filter(Boolean);
    const dishes = (customCity && curated)
      ? [
          {
            name: `Signature Local Specialty of ${city}`,
            local: `${city} Traditional Dish`,
            emoji: '🍛',
            category: 'Main Course',
            spice: country.region === 'Asia' ? 'Medium' : 'Mild',
            dietary: ['Local Favorite'],
            priceUSD: Math.max(3, Math.round(b * 0.14)),
            desc: `Ask local families or top-rated neighborhood kitchens in ${city} for their iconic regional dish — every state in ${country.name} has its own beloved flavor profile!`,
            ingredients: `Seasonal local produce, spices & traditional ${city} cooking style`,
            where: `Historic old-town eateries & bustling markets in ${city}`,
            tip: `Click "Live Weather & Photo" or check TripAdvisor / Google Maps for top-rated local dishes in ${city}.`
          },
          {
            name: `${city} Street Food & Evening Snacks`,
            local: 'Local Street Eats',
            emoji: '🥟',
            category: 'Street Food',
            spice: 'Medium',
            dietary: ['Customizable'],
            priceUSD: Math.max(2, Math.round(b * 0.08)),
            desc: `Explore evening food streets, tea stalls, and bustling bazaars unique to ${city}.`,
            ingredients: 'Freshly prepared regional snacks & chutneys/sauces',
            where: `Central bazaar or night market in ${city}`,
            tip: 'Pick the busiest high-turnover stall for the freshest plates!'
          },
          ...(curated.dishes || []).slice(0, 2)
        ]
      : [
          ...signatureDishes.map((dName, idx) => ({
            name: dName,
            local: `${country.name} Classic`,
            emoji: regionTemplates[idx % regionTemplates.length].emoji,
            category: idx === 0 ? 'Main Course' : idx === 1 ? 'Street Food' : 'Local Specialty',
            spice: country.region === 'Asia' || country.region === 'Africa' ? 'Medium' : 'Mild',
            dietary: ['Local Favorite'],
            priceUSD: Math.max(3, Math.round(b * (idx === 0 ? 0.14 : 0.08))),
            desc: `Signature traditional dish widely loved across ${city} and ${country.name}. Ask locals for their favorite family-run spot to experience authentic flavors.`,
            ingredients: `Seasonal local produce, traditional ${country.region} herbs & spices`,
            where: `Historic old-town eateries & central markets in ${city}`,
            tip: `Pair with local tea, coffee, or fresh juice. Note local currency is ${country.currency}.`
          })),
          ...regionTemplates.slice(2, 4).map((t) => ({
            ...t,
            desc: `Beloved ${country.region.toLowerCase()} style ${t.category.toLowerCase()} commonly enjoyed across ${city}.`,
            ingredients: 'Traditional local ingredients & regional preparation',
            where: `Neighborhood bakeries, tea stalls, and evening markets in ${city}`,
            tip: 'Check busy local stalls for the freshest turnover.'
          }))
        ];

    const accommodations = [
      { name: `Heritage / Luxury Stay in ${city}`, type: 'Luxury Hotel', neighborhood: `${city} Center`, priceUSD: Math.round(b * 2.1), rating: 4.8, amenities: ['Free Wi-Fi', 'Breakfast', 'Concierge'], note: `Top-rated comfort near major sights in ${city}.` },
      { name: `${city} Boutique Guesthouse`, type: 'Boutique Hotel', neighborhood: 'Historic Quarter', priceUSD: Math.round(b * 1.15), rating: 4.6, amenities: ['Free Wi-Fi', 'Central', 'Breakfast'], note: 'Warm local character & easy walking access.' },
      { name: `Central Comfort Hotel (${city})`, type: 'Mid-Range', neighborhood: 'Transit Hub / Downtown', priceUSD: Math.round(b * 0.78), rating: 4.4, amenities: ['Free Wi-Fi', 'AC', 'Airport Shuttle'], note: 'Smart balance of comfort, safety, and transit convenience.' },
      { name: `Traveler Hostel / Homestay in ${city}`, type: 'Budget / Hostel', neighborhood: 'Backpacker District', priceUSD: Math.round(Math.max(12, b * 0.28)), rating: 4.5, amenities: ['Free Wi-Fi', 'Shared Kitchen', 'Social Lounge'], note: 'Great value for solo explorers and social groups.' }
    ];

    const thingsToDo = [
      ...highlights.map((h, i) => ({
        title: `Explore ${h}`,
        cat: i === 0 ? 'Iconic Sights' : i === 1 ? 'Outdoor & Adventure' : 'Culture & Museums',
        duration: '2.5 hrs',
        priceUSD: i === 0 ? Math.round(b * 0.12) : Math.round(b * 0.08),
        time: i % 2 === 0 ? 'Morning' : 'Afternoon',
        tip: `Check opening hours locally; arriving early in ${city} usually means cooler weather and fewer crowds.`
      })),
      { title: `${city} Central Market & Artisan Crafts`, cat: 'Shopping & Markets', duration: '2 hrs', priceUSD: 0, time: 'Afternoon', tip: 'Sample seasonal fruits and chat with local craftspeople.' },
      { title: `${city} Sunset Viewpoint & Photo Walk`, cat: 'Hidden Gems', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Golden hour gives the best atmosphere across scenic spots.' },
      { title: `Regional Cuisine Tasting Tour in ${city}`, cat: 'Culture & Museums', duration: '3 hrs', priceUSD: Math.round(b * 0.35), time: 'Evening', tip: `Fantastic way to discover authentic specialties unique to ${city}.` },
      { title: `Day Trip Around ${city}`, cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: Math.round(b * 0.45), time: 'Morning', tip: 'Compare small-group day trips on GetYourGuide, Klook, or Viator.' }
    ];

    const base = curated || {};
    return {
      country,
      isCurated: false,
      isCustomState: Boolean(customCity && curated),
      displayCity: city,
      cityDefault: city,
      tagline: `Tailored itinerary for ${city}, ${country.name} — explore local sights, markets, cuisine & transport.`,
      transitCard: base.transitCard || `Use ${country.rideApp} and local transit cards around ${city}. Always verify official airport taxis.`,
      tipping: base.tipping || 'Check whether a service charge is included; 5–10% or rounding up for great service is appreciated in most places.',
      plug: base.plug || 'Verify plug adapter before flying (universal adapter recommended!)',
      emergency: base.emergency || 'Save your embassy & hotel address offline before landing.',
      driveSide: base.driveSide || 'Verify local rules before renting a car',
      waterSafe: base.waterSafe !== undefined ? base.waterSafe : (country.region === 'Europe' || country.region === 'Oceania'),
      airportTransfers: [
        { mode: `Official Airport / Station Taxi / ${country.rideApp.split('/')[0].trim()}`, time: '30–50 min', costUSD: Math.round(Math.max(8, b * 0.22)), note: `Direct transfer into central ${city}.` },
        { mode: 'Intercity Bus / Express Rail', time: '40–75 min', costUSD: Math.round(Math.max(3, b * 0.08)), note: `Check Rome2Rio or Google Maps Transit for routes to ${city}.` }
      ],
      localTransport: [
        `Rideshare / Taxi: ${country.rideApp}`,
        `Public buses & rail hubs centered around ${city}`,
        'Walkable central districts — download offline Google Maps!',
        `Ask your hotel/homestay in ${city} for trusted local day-trip drivers`
      ],
      dishes,
      accommodations,
      thingsToDo,
      sampleDays: [
        {
          title: `Arrival & Iconic Highlights of ${city}`,
          items: [
            { time: '09:30', title: `Check-in & Orientation Walk in ${city}`, cat: 'Iconic Sights', costUSD: 0, notes: `Explore the central neighborhood and pick up local transit info.` },
            { time: '12:30', title: `Try ${city}'s Signature Local Dish`, cat: 'Food & Dining', costUSD: Math.round(b * 0.14), notes: `Ask locals for the best traditional restaurant in ${city}.` },
            { time: '15:00', title: `Visit Top Landmark in ${city}`, cat: 'Culture & Museums', costUSD: Math.round(b * 0.12), notes: 'Take your time exploring historic temples, forts, or museums.' },
            { time: '19:00', title: `${city} Evening Market & Dinner`, cat: 'Food & Dining', costUSD: Math.round(b * 0.18), notes: `Sample local street snacks and unwind.` }
          ]
        },
        {
          title: `Nature, Culture & Local Flavors of ${city}`,
          items: [
            { time: '09:00', title: `Morning Nature / Heritage Stop in ${city}`, cat: 'Outdoor & Adventure', costUSD: Math.round(b * 0.1), notes: 'Beat the midday sun with an early outing.' },
            { time: '13:00', title: `Traditional Lunch in ${city}`, cat: 'Food & Dining', costUSD: Math.round(b * 0.12), notes: 'Pick a lively spot packed with locals.' },
            { time: '16:00', title: `${city} Artisan Bazaar & Crafts`, cat: 'Shopping & Markets', costUSD: Math.round(b * 0.15), notes: 'Browse regional textiles, spices, coffee, or handmade gifts.' },
            { time: '18:30', title: `Sunset Viewpoint & Farewell Meal`, cat: 'Nightlife & Entertainment', costUSD: Math.round(b * 0.16), notes: `Golden-hour views across ${city}!` }
          ]
        }
      ]
    };
  }

  function generateDays({ countryCode, city, numDays, startDate, pace = 'Balanced', budgetStyle = 'Comfort' }) {
    const guide = getGuide(countryCode, city);
    const country = guide.country;
    const count = Math.max(1, Math.min(21, Number(numDays) || 5));
    const costMult = budgetStyle === 'Backpacker' ? 0.65 : budgetStyle === 'Luxury' ? 1.65 : 1;

    // Gather rich pool of activities & dishes
    const dayTemplates = guide.sampleDays || [];
    const activityPool = guide.thingsToDo || [];
    const dishPool = guide.dishes || [];
    const days = [];

    for (let i = 0; i < count; i++) {
      const dateStr = addDays(startDate, i);
      if (i < dayTemplates.length) {
        days.push({
          id: uid('day'),
          title: dayTemplates[i].title,
          date: dateStr,
          items: dayTemplates[i].items.map((it) => ({
            id: uid('act'),
            time: it.time,
            title: it.title,
            cat: it.cat,
            costUSD: Math.round((it.costUSD || 0) * costMult),
            notes: it.notes || '',
            done: false
          }))
        });
      } else {
        const items = [];
        const actA = activityPool[(i * 2) % activityPool.length];
        const actB = activityPool[(i * 2 + 1) % activityPool.length];
        const dish = dishPool[i % dishPool.length];

        if (i === count - 1) {
          items.push({ id: uid('act'), time: '09:30', title: 'Slow Morning Cafe & Souvenir Shopping', cat: 'Shopping & Markets', costUSD: Math.round(country.dailyBudgetUSD * 0.2 * costMult), notes: `Last stroll around ${city || guide.displayCity} before departure.`, done: false });
          if (dish) items.push({ id: uid('act'), time: '12:30', title: `Farewell Meal: ${dish.name}`, cat: 'Food & Dining', costUSD: Math.round((dish.priceUSD || 10) * costMult), notes: dish.where || '', done: false });
          items.push({ id: uid('act'), time: '16:00', title: `Head to ${country.airport} Airport`, cat: 'Transport', costUSD: Math.round((guide.airportTransfers?.[0]?.costUSD || 15) * costMult), notes: guide.airportTransfers?.[0]?.mode || 'Allow extra buffer time for traffic.', done: false });
          days.push({ id: uid('day'), title: 'Final Explorations & Departure', date: dateStr, items });
        } else {
          if (actA) {
            items.push({ id: uid('act'), time: '09:00', title: actA.title, cat: actA.cat, costUSD: Math.round((actA.priceUSD || 0) * costMult), notes: actA.tip || '', done: false });
          }
          if (dish) {
            items.push({ id: uid('act'), time: '13:00', title: `Lunch: ${dish.name}`, cat: 'Food & Dining', costUSD: Math.round((dish.priceUSD || 10) * costMult), notes: dish.where || '', done: false });
          }
          if (pace !== 'Relaxed' && actB) {
            items.push({ id: uid('act'), time: '15:30', title: actB.title, cat: actB.cat, costUSD: Math.round((actB.priceUSD || 0) * costMult), notes: actB.tip || '', done: false });
          }
          if (pace === 'Packed') {
            items.push({ id: uid('act'), time: '19:30', title: `Night Market / Sunset Walk in ${city || guide.displayCity}`, cat: 'Nightlife & Entertainment', costUSD: Math.round(country.dailyBudgetUSD * 0.18 * costMult), notes: 'Evening views, music & local snacks.', done: false });
          }
          days.push({ id: uid('day'), title: actA ? `${actA.cat} & Local Flavors` : `Exploring ${city || guide.displayCity}`, date: dateStr, items });
        }
      }
    }

    return days;
  }

  function defaultChecklist(country) {
    return [
      { id: uid('chk'), text: `Check passport validity (6+ months) & visa rules for ${country.name}`, category: 'Documents', done: false },
      { id: uid('chk'), text: 'Book flights (compare on Skyscanner & Google Flights)', category: 'Bookings', done: false },
      { id: uid('chk'), text: 'Reserve refundable accommodation & save address offline', category: 'Bookings', done: false },
      { id: uid('chk'), text: `Download eSIM / roaming plan & offline Google Maps`, category: 'Tech', done: false },
      { id: uid('chk'), text: `Notify bank / grab travel card with low FX fees (${country.currency})`, category: 'Money', done: false },
      { id: uid('chk'), text: 'Universal power adapter, portable battery & cable pouch', category: 'Packing', done: false },
      { id: uid('chk'), text: 'Travel insurance PDF & emergency contacts saved', category: 'Documents', done: false },
      { id: uid('chk'), text: 'Personal medications & compact first-aid kit', category: 'Health', done: false }
    ];
  }

  function createTrip({ name, countryCode, city, origin = 'BLR', startDate, numDays = 5, travelers = 2, budgetUSD, pace = 'Balanced', budgetStyle = 'Comfort', travelerNames }) {
    const country = findCountry(countryCode);
    const guide = getGuide(country.code, city);
    const sDate = startDate || addDays(new Date().toISOString().slice(0, 10), 14);
    const daysCount = Math.max(1, Math.min(21, Number(numDays) || 5));
    const endDate = addDays(sDate, daysCount - 1);
    const people = Math.max(1, Number(travelers) || 2);
    const styleMult = budgetStyle === 'Backpacker' ? 0.65 : budgetStyle === 'Luxury' ? 1.7 : 1;
    const estBudgetUSD = budgetUSD ? Number(budgetUSD) : Math.round(country.dailyBudgetUSD * daysCount * people * styleMult);
    const names = travelerNames && travelerNames.length ? travelerNames : people === 1 ? ['Me'] : people === 2 ? ['You', 'Travel Buddy'] : Array.from({ length: people }, (_, i) => (i === 0 ? 'You' : `Traveler ${i + 1}`));

    return {
      id: uid('trip'),
      name: name || `${city || guide.displayCity} Adventure`,
      countryCode: country.code,
      city: city || guide.displayCity,
      destAirport: guide.country.airport || country.airport,
      origin: origin || 'BLR',
      startDate: sDate,
      endDate,
      numDays: daysCount,
      travelers: people,
      travelerNames: names,
      pace,
      budgetStyle,
      budgetUSD: estBudgetUSD,
      days: generateDays({ countryCode: country.code, city: city || guide.displayCity, numDays: daysCount, startDate: sDate, pace, budgetStyle }),
      expenses: [],
      shortlistedStays: [],
      selectedStayId: null,
      customStays: [],
      customDishes: [],
      triedDishes: [],
      bookedTransports: [],
      checklist: defaultChecklist(country),
      createdAt: new Date().toISOString()
    };
  }

  function createSeedState() {
    const japanTrip = createTrip({
      name: 'Japan Spring Explorer',
      countryCode: 'JP',
      city: 'Tokyo & Kyoto',
      origin: 'BLR',
      startDate: '2027-03-18',
      numDays: 5,
      travelers: 2,
      budgetStyle: 'Comfort',
      budgetUSD: 2600,
      travelerNames: ['Amith', 'Maya']
    });

    japanTrip.expenses = [
      { id: uid('exp'), title: 'Round-Trip Flights (BLR → HND)', category: 'transport', amount: 880, currency: 'USD', date: '2027-03-18', paidBy: 'Amith', method: 'Credit Card', notes: 'Booked via Skyscanner comparison' },
      { id: uid('exp'), title: 'Shinjuku Hotel (3 nights)', category: 'accommodation', amount: 360, currency: 'USD', date: '2027-03-18', paidBy: 'Maya', method: 'Credit Card', notes: 'Free cancellation until Mar 10' },
      { id: uid('exp'), title: 'Kyoto Boutique Machiya (2 nights)', category: 'accommodation', amount: 310, currency: 'USD', date: '2027-03-21', paidBy: 'Amith', method: 'Credit Card', notes: 'Near Gion station' },
      { id: uid('exp'), title: 'Shinkansen Bullet Train (2 tickets)', category: 'transport', amount: 190, currency: 'USD', date: '2027-03-20', paidBy: 'Maya', method: 'Debit Card', notes: 'Seat E for Mt. Fuji view!' },
      { id: uid('exp'), title: 'Tsukiji Market & Ramen Tasting', category: 'food', amount: 74, currency: 'USD', date: '2027-03-18', paidBy: 'Amith', method: 'Cash / IC', notes: 'Sushi + Tonkotsu Ramen' },
      { id: uid('exp'), title: 'teamLab Borderless + Shibuya Sky', category: 'activities', amount: 92, currency: 'USD', date: '2027-03-19', paidBy: 'Maya', method: 'Credit Card', notes: 'Timed sunset slot' },
      { id: uid('exp'), title: 'Suica Transit Cards Top-Up', category: 'misc', amount: 60, currency: 'USD', date: '2027-03-18', paidBy: 'Amith', method: 'Apple Wallet', notes: 'Subway, buses & convenience stores' }
    ];

    japanTrip.bookedTransports = [
      { id: uid('trn'), type: 'Flight', carrier: 'Skyscanner / ANA', route: 'BLR → HND', date: '2027-03-18', time: '02:15 → 14:40', ref: 'ANA-JP84', costUSD: 880, status: 'Confirmed' },
      { id: uid('trn'), type: 'Bullet Train', carrier: 'JR Shinkansen Nozomi', route: 'Tokyo → Kyoto', date: '2027-03-20', time: '08:00 → 10:15', ref: 'SHK-229', costUSD: 190, status: 'Planned' }
    ];

    japanTrip.triedDishes = ['Tonkotsu Ramen'];
    japanTrip.checklist[0].done = true;
    japanTrip.checklist[1].done = true;

    const italyTrip = createTrip({
      name: 'Italy Food & Art Escape',
      countryCode: 'IT',
      city: 'Rome, Florence & Venice',
      origin: 'BLR',
      startDate: '2027-05-08',
      numDays: 4,
      travelers: 2,
      budgetStyle: 'Comfort',
      budgetUSD: 2100,
      travelerNames: ['Amith', 'Maya']
    });
    italyTrip.expenses = [
      { id: uid('exp'), title: 'Flight Deposit (BLR → FCO)', category: 'transport', amount: 640, currency: 'USD', date: '2027-05-08', paidBy: 'Amith', method: 'Credit Card', notes: 'Tracked via Google Flights' }
    ];

    return {
      activeView: 'explore',
      activeTripId: japanTrip.id,
      activeDayIndex: 0,
      trips: [japanTrip, italyTrip],
      settings: {
        displayCurrency: 'USD',
        theme: 'light',
        defaultOrigin: 'BLR',
        customRates: {}
      },
      filters: {
        region: 'All',
        countrySearch: '',
        budgetTier: 'All',
        countrySort: 'featured',
        stayType: 'All',
        thingCat: 'All',
        foodFilter: 'All',
        foodSpice: 'All'
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.trips) && parsed.trips.length) {
          return parsed;
        }
      }
    } catch (_) { /* ignore */ }
    return createSeedState();
  }

  const state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) { /* storage full */ }
  }

  function notify() {
    save();
    listeners.forEach((fn) => fn(state));
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getActiveTrip() {
    return state.trips.find((t) => t.id === state.activeTripId) || state.trips[0];
  }

  function getTripExpensesUSD(trip) {
    return (trip.expenses || []).reduce((sum, e) => sum + convertAmount(e.amount, e.currency || 'USD', 'USD'), 0);
  }

  function getCategoryTotalsUSD(trip) {
    const totals = {};
    window.WanderAtlas.EXPENSE_CATEGORIES.forEach((c) => { totals[c.id] = 0; });
    (trip.expenses || []).forEach((e) => {
      const key = totals[e.category] !== undefined ? e.category : 'misc';
      totals[key] += convertAmount(e.amount, e.currency || 'USD', 'USD');
    });
    return totals;
  }

  // Group expense split & net settlement calculator ("who owes whom")
  function calculateSettlements(trip) {
    const people = trip.travelerNames?.length ? trip.travelerNames : ['You'];
    const totalUSD = getTripExpensesUSD(trip);
    const shareUSD = totalUSD / people.length;
    const paid = {};
    people.forEach((p) => { paid[p] = 0; });
    (trip.expenses || []).forEach((e) => {
      const who = people.includes(e.paidBy) ? e.paidBy : people[0];
      paid[who] += convertAmount(e.amount, e.currency || 'USD', 'USD');
    });

    const balances = people.map((p) => ({ name: p, paidUSD: paid[p], netUSD: paid[p] - shareUSD }));
    const debtors = balances.filter((b) => b.netUSD < -0.01).map((b) => ({ ...b })).sort((a, b) => a.netUSD - b.netUSD);
    const creditors = balances.filter((b) => b.netUSD > 0.01).map((b) => ({ ...b })).sort((a, b) => b.netUSD - a.netUSD);
    const transfers = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const amt = Math.min(-debtors[i].netUSD, creditors[j].netUSD);
      if (amt > 0.01) {
        transfers.push({ from: debtors[i].name, to: creditors[j].name, amountUSD: amt });
      }
      debtors[i].netUSD += amt;
      creditors[j].netUSD -= amt;
      if (Math.abs(debtors[i].netUSD) < 0.01) i++;
      if (Math.abs(creditors[j].netUSD) < 0.01) j++;
    }
    return { shareUSD, balances, transfers };
  }

  function addExpense(tripId, entry) {
    const trip = state.trips.find((t) => t.id === tripId) || getActiveTrip();
    trip.expenses.unshift({
      id: uid('exp'),
      title: entry.title || 'Trip Expense',
      category: entry.category || 'misc',
      amount: Number(entry.amount) || 0,
      currency: entry.currency || 'USD',
      date: entry.date || trip.startDate,
      paidBy: entry.paidBy || trip.travelerNames?.[0] || 'You',
      method: entry.method || 'Card',
      notes: entry.notes || ''
    });
    notify();
  }

  function addActivityToDay(tripId, dayIndex, activity) {
    const trip = state.trips.find((t) => t.id === tripId) || getActiveTrip();
    const day = trip.days[dayIndex] || trip.days[0];
    if (!day) return;
    day.items.push({
      id: uid('act'),
      time: activity.time || '14:00',
      title: activity.title,
      cat: activity.cat || 'Iconic Sights',
      costUSD: Number(activity.costUSD) || 0,
      notes: activity.notes || '',
      done: false
    });
    notify();
  }

  function moveActivity(tripId, fromDayIdx, activityId, toDayIdx, targetIdx = null) {
    const trip = state.trips.find((t) => t.id === tripId) || getActiveTrip();
    const fromDay = trip.days[fromDayIdx];
    const toDay = trip.days[toDayIdx];
    if (!fromDay || !toDay) return;
    const idx = fromDay.items.findIndex((i) => i.id === activityId);
    if (idx === -1) return;
    const [item] = fromDay.items.splice(idx, 1);
    if (targetIdx !== null && targetIdx >= 0 && targetIdx <= toDay.items.length) {
      toDay.items.splice(targetIdx, 0, item);
    } else {
      toDay.items.push(item);
    }
    notify();
  }

  window.WanderAtlas.store = {
    state,
    save,
    notify,
    subscribe,
    findCountry,
    findSubregion,
    getGuide,
    createTrip,
    generateDays,
    getActiveTrip,
    getTripExpensesUSD,
    getCategoryTotalsUSD,
    calculateSettlements,
    addExpense,
    addActivityToDay,
    moveActivity
  };
})();

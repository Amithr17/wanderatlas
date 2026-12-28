window.WanderAtlas = window.WanderAtlas || {};

// Approximate exchange rates relative to 1 USD (editable by user in Settings)
window.WanderAtlas.CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar', rate: 1 },
  EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
  GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
  INR: { symbol: '₹', name: 'Indian Rupee', rate: 84.5 },
  JPY: { symbol: '¥', name: 'Japanese Yen', rate: 152 },
  AUD: { symbol: 'A$', name: 'Australian Dollar', rate: 1.53 },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', rate: 1.39 },
  SGD: { symbol: 'S$', name: 'Singapore Dollar', rate: 1.34 },
  AED: { symbol: 'AED ', name: 'UAE Dirham', rate: 3.67 },
  THB: { symbol: '฿', name: 'Thai Baht', rate: 34.5 },
  CHF: { symbol: 'CHF ', name: 'Swiss Franc', rate: 0.88 },
  KRW: { symbol: '₩', name: 'South Korean Won', rate: 1380 },
  BRL: { symbol: 'R$', name: 'Brazilian Real', rate: 5.75 },
  MXN: { symbol: 'MX$', name: 'Mexican Peso', rate: 20.1 },
  ZAR: { symbol: 'R', name: 'South African Rand', rate: 18.2 },
  TRY: { symbol: '₺', name: 'Turkish Lira', rate: 34.2 },
  NZD: { symbol: 'NZ$', name: 'New Zealand Dollar', rate: 1.68 }
};

// Major global airports for origin/destination flight search autocomplete
window.WanderAtlas.AIRPORTS = [
  { code: 'BLR', city: 'Bengaluru', country: 'India', name: 'Kempegowda International' },
  { code: 'DEL', city: 'New Delhi', country: 'India', name: 'Indira Gandhi International' },
  { code: 'BOM', city: 'Mumbai', country: 'India', name: 'Chhatrapati Shivaji Maharaj' },
  { code: 'MAA', city: 'Chennai', country: 'India', name: 'Chennai International' },
  { code: 'HYD', city: 'Hyderabad', country: 'India', name: 'Rajiv Gandhi International' },
  { code: 'COK', city: 'Kochi', country: 'India', name: 'Cochin International' },
  { code: 'GOI', city: 'Goa', country: 'India', name: 'Dabolim / Mopa' },
  { code: 'CCU', city: 'Kolkata', country: 'India', name: 'Netaji Subhas Chandra Bose' },
  { code: 'DXB', city: 'Dubai', country: 'United Arab Emirates', name: 'Dubai International' },
  { code: 'AUH', city: 'Abu Dhabi', country: 'United Arab Emirates', name: 'Zayed International' },
  { code: 'DOH', city: 'Doha', country: 'Qatar', name: 'Hamad International' },
  { code: 'SIN', city: 'Singapore', country: 'Singapore', name: 'Changi Airport' },
  { code: 'KUL', city: 'Kuala Lumpur', country: 'Malaysia', name: 'KLIA' },
  { code: 'BKK', city: 'Bangkok', country: 'Thailand', name: 'Suvarnabhumi' },
  { code: 'HKT', city: 'Phuket', country: 'Thailand', name: 'Phuket International' },
  { code: 'DPS', city: 'Bali (Denpasar)', country: 'Indonesia', name: 'Ngurah Rai' },
  { code: 'CGK', city: 'Jakarta', country: 'Indonesia', name: 'Soekarno-Hatta' },
  { code: 'SGN', city: 'Ho Chi Minh City', country: 'Vietnam', name: 'Tan Son Nhat' },
  { code: 'HAN', city: 'Hanoi', country: 'Vietnam', name: 'Noi Bai' },
  { code: 'NRT', city: 'Tokyo (Narita)', country: 'Japan', name: 'Narita International' },
  { code: 'HND', city: 'Tokyo (Haneda)', country: 'Japan', name: 'Haneda Airport' },
  { code: 'KIX', city: 'Osaka / Kyoto', country: 'Japan', name: 'Kansai International' },
  { code: 'ICN', city: 'Seoul', country: 'South Korea', name: 'Incheon International' },
  { code: 'HKG', city: 'Hong Kong', country: 'China', name: 'Hong Kong International' },
  { code: 'PEK', city: 'Beijing', country: 'China', name: 'Capital International' },
  { code: 'PVG', city: 'Shanghai', country: 'China', name: 'Pudong International' },
  { code: 'TPE', city: 'Taipei', country: 'Taiwan', name: 'Taoyuan International' },
  { code: 'MNL', city: 'Manila', country: 'Philippines', name: 'Ninoy Aquino' },
  { code: 'CMB', city: 'Colombo', country: 'Sri Lanka', name: 'Bandaranaike' },
  { code: 'MLE', city: 'Malé', country: 'Maldives', name: 'Velana International' },
  { code: 'KTM', city: 'Kathmandu', country: 'Nepal', name: 'Tribhuvan International' },
  { code: 'IST', city: 'Istanbul', country: 'Turkey', name: 'Istanbul Airport' },
  { code: 'LHR', city: 'London', country: 'United Kingdom', name: 'Heathrow Airport' },
  { code: 'CDG', city: 'Paris', country: 'France', name: 'Charles de Gaulle' },
  { code: 'AMS', city: 'Amsterdam', country: 'Netherlands', name: 'Schiphol' },
  { code: 'FRA', city: 'Frankfurt', country: 'Germany', name: 'Frankfurt Airport' },
  { code: 'MUC', city: 'Munich', country: 'Germany', name: 'Munich Airport' },
  { code: 'ZRH', city: 'Zurich', country: 'Switzerland', name: 'Zurich Airport' },
  { code: 'FCO', city: 'Rome', country: 'Italy', name: 'Fiumicino' },
  { code: 'MXP', city: 'Milan', country: 'Italy', name: 'Malpensa' },
  { code: 'VCE', city: 'Venice', country: 'Italy', name: 'Marco Polo' },
  { code: 'MAD', city: 'Madrid', country: 'Spain', name: 'Barajas' },
  { code: 'BCN', city: 'Barcelona', country: 'Spain', name: 'El Prat' },
  { code: 'LIS', city: 'Lisbon', country: 'Portugal', name: 'Humberto Delgado' },
  { code: 'ATH', city: 'Athens', country: 'Greece', name: 'Eleftherios Venizelos' },
  { code: 'JTR', city: 'Santorini', country: 'Greece', name: 'Santorini Airport' },
  { code: 'VIE', city: 'Vienna', country: 'Austria', name: 'Vienna International' },
  { code: 'PRG', city: 'Prague', country: 'Czechia', name: 'Václav Havel' },
  { code: 'BUD', city: 'Budapest', country: 'Hungary', name: 'Ferenc Liszt' },
  { code: 'KEF', city: 'Reykjavik', country: 'Iceland', name: 'Keflavik International' },
  { code: 'OSL', city: 'Oslo', country: 'Norway', name: 'Gardermoen' },
  { code: 'ARN', city: 'Stockholm', country: 'Sweden', name: 'Arlanda' },
  { code: 'CPH', city: 'Copenhagen', country: 'Denmark', name: 'Copenhagen Airport' },
  { code: 'DUB', city: 'Dublin', country: 'Ireland', name: 'Dublin Airport' },
  { code: 'CAI', city: 'Cairo', country: 'Egypt', name: 'Cairo International' },
  { code: 'RAK', city: 'Marrakesh', country: 'Morocco', name: 'Menara Airport' },
  { code: 'CMN', city: 'Casablanca', country: 'Morocco', name: 'Mohammed V' },
  { code: 'NBO', city: 'Nairobi', country: 'Kenya', name: 'Jomo Kenyatta' },
  { code: 'CPT', city: 'Cape Town', country: 'South Africa', name: 'Cape Town International' },
  { code: 'JNB', city: 'Johannesburg', country: 'South Africa', name: 'O.R. Tambo' },
  { code: 'ZNZ', city: 'Zanzibar', country: 'Tanzania', name: 'Abeid Amani Karume' },
  { code: 'MRU', city: 'Mauritius', country: 'Mauritius', name: 'SSR International' },
  { code: 'JFK', city: 'New York', country: 'United States', name: 'John F. Kennedy' },
  { code: 'LAX', city: 'Los Angeles', country: 'United States', name: 'Los Angeles International' },
  { code: 'SFO', city: 'San Francisco', country: 'United States', name: 'San Francisco International' },
  { code: 'ORD', city: 'Chicago', country: 'United States', name: "O'Hare International" },
  { code: 'MIA', city: 'Miami', country: 'United States', name: 'Miami International' },
  { code: 'LAS', city: 'Las Vegas', country: 'United States', name: 'Harry Reid' },
  { code: 'YYZ', city: 'Toronto', country: 'Canada', name: 'Pearson International' },
  { code: 'YVR', city: 'Vancouver', country: 'Canada', name: 'Vancouver International' },
  { code: 'MEX', city: 'Mexico City', country: 'Mexico', name: 'Benito Juárez' },
  { code: 'CUN', city: 'Cancún', country: 'Mexico', name: 'Cancún International' },
  { code: 'GRU', city: 'São Paulo', country: 'Brazil', name: 'Guarulhos' },
  { code: 'GIG', city: 'Rio de Janeiro', country: 'Brazil', name: 'Galeão' },
  { code: 'EZE', city: 'Buenos Aires', country: 'Argentina', name: 'Ezeiza' },
  { code: 'LIM', city: 'Lima', country: 'Peru', name: 'Jorge Chávez' },
  { code: 'CUZ', city: 'Cusco', country: 'Peru', name: 'Alejandro Velasco Astete' },
  { code: 'BOG', city: 'Bogotá', country: 'Colombia', name: 'El Dorado' },
  { code: 'SCL', city: 'Santiago', country: 'Chile', name: 'Arturo Merino Benítez' },
  { code: 'SYD', city: 'Sydney', country: 'Australia', name: 'Kingsford Smith' },
  { code: 'MEL', city: 'Melbourne', country: 'Australia', name: 'Tullamarine' },
  { code: 'AKL', city: 'Auckland', country: 'New Zealand', name: 'Auckland Airport' },
  { code: 'ZQN', city: 'Queenstown', country: 'New Zealand', name: 'Queenstown Airport' },
  { code: 'NAN', city: 'Nadi', country: 'Fiji', name: 'Nadi International' }
];

// Expense category definitions
window.WanderAtlas.EXPENSE_CATEGORIES = [
  { id: 'transport', label: 'Flights & Transport', color: '#0e6b6b', icon: 'plane' },
  { id: 'accommodation', label: 'Accommodation', color: '#2563a8', icon: 'bed' },
  { id: 'food', label: 'Food & Dining', color: '#d45735', icon: 'utensils' },
  { id: 'activities', label: 'Activities & Tickets', color: '#c18315', icon: 'compass' },
  { id: 'shopping', label: 'Shopping & Gifts', color: '#7c4d99', icon: 'bag' },
  { id: 'misc', label: 'Local Transit & Misc', color: '#5b6b78', icon: 'tag' }
];

// Regional cuisine fallbacks for countries without a dedicated deep-guide yet
window.WanderAtlas.REGION_FOOD_TEMPLATES = {
  Asia: [
    { name: 'Signature Rice or Noodle Bowl', category: 'Main Course', emoji: '🍜', spice: 'Medium', dietary: ['Customizable'], priceUSD: 5 },
    { name: 'Street Market Skewers & Dumplings', category: 'Street Food', emoji: '🥟', spice: 'Medium', dietary: ['Halal options'], priceUSD: 4 },
    { name: 'Traditional Spiced Tea or Herbal Drink', category: 'Beverage', emoji: '🍵', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 2 },
    { name: 'Local Sweet Pastry or Milk Dessert', category: 'Dessert', emoji: '🍮', spice: 'Mild', dietary: ['Veg'], priceUSD: 3 }
  ],
  Europe: [
    { name: 'Classic Regional Stew or Roast', category: 'Main Course', emoji: '🍲', spice: 'Mild', dietary: ['Traditional'], priceUSD: 18 },
    { name: 'Artisan Bakery Bread & Local Cheese Board', category: 'Breakfast', emoji: '🥖', spice: 'Mild', dietary: ['Veg'], priceUSD: 9 },
    { name: 'Old-Town Market Pastry or Crepe', category: 'Street Food', emoji: '🥐', spice: 'Mild', dietary: ['Veg'], priceUSD: 5 },
    { name: 'Traditional Regional Cake & Espresso', category: 'Dessert', emoji: '🍰', spice: 'Mild', dietary: ['Veg'], priceUSD: 7 }
  ],
  Africa: [
    { name: 'Slow-Cooked Spiced Stew & Flatbread', category: 'Main Course', emoji: '🥘', spice: 'Medium', dietary: ['Halal'], priceUSD: 8 },
    { name: 'Charcoal-Grilled Street Skewers', category: 'Street Food', emoji: '🍢', spice: 'Spicy', dietary: ['Gluten-Free'], priceUSD: 4 },
    { name: 'Mint Tea or Hibiscus Cooler', category: 'Beverage', emoji: '🫖', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 2 },
    { name: 'Honeyed Nut Pastry or Fresh Tropical Fruit', category: 'Dessert', emoji: '🍯', spice: 'Mild', dietary: ['Veg'], priceUSD: 3 }
  ],
  'North America': [
    { name: 'Regional Grill or Street Tacos', category: 'Main Course', emoji: '🌮', spice: 'Medium', dietary: ['Customizable'], priceUSD: 12 },
    { name: 'Local Market Sandwich or Chowder', category: 'Street Food', emoji: '🥪', spice: 'Mild', dietary: ['Traditional'], priceUSD: 10 },
    { name: 'Craft Coffee or Fresh Aguas Frescas', category: 'Beverage', emoji: '🥤', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 4 },
    { name: 'Classic Homestyle Pie or Churros', category: 'Dessert', emoji: '🥧', spice: 'Mild', dietary: ['Veg'], priceUSD: 6 }
  ],
  'South America': [
    { name: 'Traditional Grilled Platter & Rice', category: 'Main Course', emoji: '🥩', spice: 'Mild', dietary: ['Gluten-Free'], priceUSD: 12 },
    { name: 'Golden Stuffed Empanadas', category: 'Street Food', emoji: '🥟', spice: 'Medium', dietary: ['Veg options'], priceUSD: 3 },
    { name: 'Fresh Tropical Juice or Mate Infusion', category: 'Beverage', emoji: '🧉', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 3 },
    { name: 'Dulce de Leche Sweet Treat', category: 'Dessert', emoji: '🍮', spice: 'Mild', dietary: ['Veg'], priceUSD: 4 }
  ],
  Oceania: [
    { name: 'Coastal Fresh Seafood Plate', category: 'Main Course', emoji: '🐟', spice: 'Mild', dietary: ['Gluten-Free'], priceUSD: 19 },
    { name: 'Bakery Savory Pie & Coffee', category: 'Street Food', emoji: '🥧', spice: 'Mild', dietary: ['Traditional'], priceUSD: 7 },
    { name: 'Flat White or Tropical Smoothie', category: 'Beverage', emoji: '☕', spice: 'Mild', dietary: ['Veg'], priceUSD: 4 },
    { name: 'Meringue & Berry Dessert', category: 'Dessert', emoji: '🍓', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 8 }
  ]
};

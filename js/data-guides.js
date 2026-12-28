window.WanderAtlas = window.WanderAtlas || {};

// Deep curated guides keyed by ISO2 country code
window.WanderAtlas.GUIDES = {
  JP: {
    cityDefault: 'Tokyo & Kyoto',
    tagline: 'Neon skylines, serene cedar temples, bullet trains, and obsessive culinary craft.',
    transitCard: 'Suica / Pasmo / ICOCA (add directly to Apple Wallet or grab at airport stations)',
    tipping: 'No tipping anywhere — it can even cause polite confusion. Excellent service is built into every bill.',
    plug: 'Type A/B (100V)',
    emergency: '110 (Police) · 119 (Ambulance)',
    driveSide: 'Left',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Narita Express (N\'EX) / Keisei Skyliner', time: '40–60 min', costUSD: 20, note: 'Fastest and easiest link from Narita into Shinjuku, Tokyo Station, or Ueno.' },
      { mode: 'Tokyo Monorail / Keikyu Line (Haneda)', time: '20–30 min', costUSD: 4, note: 'Direct and frequent into Hamamatsucho or Shinagawa.' },
      { mode: 'Airport Limousine Bus', time: '60–90 min', costUSD: 22, note: 'Drops right at major hotel entrances — great with heavy luggage.' },
      { mode: 'Taxi / GO App', time: '50–75 min (NRT)', costUSD: 140, note: 'Flat-rate zone fares exist from Narita; very pricey compared to rail.' }
    ],
    localTransport: ['Shinkansen Bullet Train (Tokyo↔Kyoto in 2h10m)', 'JR Yamanote & Metro lines', 'Kyoto city buses & bicycles', 'GO Taxi / Uber for late nights'],
    dishes: [
      { name: 'Tonkotsu Ramen', local: '豚骨ラーメン', emoji: '🍜', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg', 'Pork'], priceUSD: 9, desc: 'Silky 18-hour pork-bone broth with springy thin noodles, jammy ajitama egg, and melting chashu.', ingredients: 'Pork bones, wheat noodles, tare, scallions, soft-boiled egg, nori', where: 'Ichiran, Fuunji (Shinjuku), or Fukuoka-style ramen alleys', tip: 'Order at the vending machine, slurping loudly is completely polite and cools the noodles!' },
      { name: 'Edomae Sushi & Omakase', local: '江戸前寿司', emoji: '🍣', category: 'Main Course', spice: 'Mild', dietary: ['Seafood', 'Gluten-Free option'], priceUSD: 22, desc: 'Freshly sliced seasonal fish brushed with aged soy over warm vinegared shari rice.', ingredients: 'Tuna, salmon, uni, short-grain rice, rice vinegar, wasabi', where: 'Toyosu Outer Market, Tsukiji stalls, standing sushi bars in Shibuya', tip: 'Eat nigiri in one bite fish-side down when dipping lightly in soy sauce.' },
      { name: 'Takoyaki', local: 'たこ焼き', emoji: '🐙', category: 'Street Food', spice: 'Mild', dietary: ['Seafood'], priceUSD: 5, desc: 'Crispy-outside, molten-custard-inside octopus batter balls glazed in tangy sauce and dancing bonito flakes.', ingredients: 'Dashi batter, octopus, pickled ginger, green onion, mayo, katsuobushi', where: 'Dotonbori street stalls in Osaka or festival markets', tip: 'Careful on the first bite — the molten dashi center stays piping hot!' },
      { name: 'Okonomiyaki', local: 'お好み焼き', emoji: '🥞', category: 'Main Course', spice: 'Mild', dietary: ['Customizable', 'Veg option'], priceUSD: 11, desc: 'Savory grilled cabbage pancake layered with noodles, pork or seafood, sweet sauce, and Kewpie mayo.', ingredients: 'Cabbage, batter, egg, yakisoba noodles, okonomi sauce, aonori', where: 'Hozenji Yokocho in Osaka or Okonomimura in Hiroshima', tip: 'Use the small metal spatula (hera) to cut pieces right off the hot teppan griddle.' },
      { name: 'Matcha Parfait & Wagashi', local: '抹茶パフェ', emoji: '🍵', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 8, desc: 'Ceremonial Uji green tea ice cream layered with mochi, sweet red bean (anko), and crispy rice puffs.', ingredients: 'Uji matcha, mochi, azuki bean paste, soft serve, chestnut', where: 'Uji town south of Kyoto, Gion tea houses, Nakamura Tokichi', tip: 'Pair unsweetened ceremonial matcha with seasonal wagashi sweets to balance bitterness.' },
      { name: 'Karaage & Highball', local: '唐揚げ', emoji: '🍗', category: 'Street Food', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 6, desc: 'Ultra-crisp twice-fried soy-ginger marinated chicken thighs served with lemon wedge.', ingredients: 'Chicken thigh, ginger, garlic, soy sauce, potato starch', where: 'Izakaya alleys like Omoide Yokocho or Lawson convenience stores', tip: 'Japanese convenience stores (7-Eleven, FamilyMart, Lawson) serve surprisingly top-tier snacks & egg sandos.' }
    ],
    accommodations: [
      { name: 'Park Hyatt / Aman Style Luxury', type: 'Luxury Hotel', neighborhood: 'Shinjuku / Marunouchi', priceUSD: 420, rating: 4.9, amenities: ['City Views', 'Spa & Pool', 'Metro Access', 'Breakfast'], note: 'Iconic skyline views, serene rooms, and world-class concierge.' },
      { name: 'Klook / Boutique Machiya Townhouse', type: 'Boutique Hotel', neighborhood: 'Gion, Kyoto', priceUSD: 175, rating: 4.8, amenities: ['Central', 'Tatami Option', 'Free Wi-Fi'], note: 'Restored wooden merchant house steps from lantern-lit alleys.' },
      { name: 'Mitsui Garden / Daiwa Roynet', type: 'Mid-Range', neighborhood: 'Shibuya / Ginza', priceUSD: 120, rating: 4.5, amenities: ['Metro Access', 'Free Wi-Fi', 'Public Bath'], note: 'Spotless, compact modern rooms right by subway exits.' },
      { name: 'UNPLAN / Nui. Hostel & Bar Lounge', type: 'Budget / Hostel', neighborhood: 'Kuramae / Kagurazaka', priceUSD: 38, rating: 4.6, amenities: ['Free Wi-Fi', 'Cafe/Bar', 'Lockers'], note: 'Design-forward social hostel popular with solo explorers.' },
      { name: 'Hakone Onsen Ryokan', type: 'Unique Stay / Villa', neighborhood: 'Hakone Mountains', priceUSD: 240, rating: 4.9, amenities: ['Hot Spring', 'Kaiseki Dinner', 'Breakfast'], note: 'Traditional futon room with private sulfur hot-spring bath.' }
    ],
    thingsToDo: [
      { title: 'Fushimi Inari Taisha at Sunrise', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Arrive by 6:30 AM to walk thousands of vermilion torii gates without crowds.' },
      { title: 'teamLab Borderless Digital Art Museum', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 28, time: 'Afternoon', tip: 'Book tickets 3–4 weeks ahead; wear shoes you can walk comfortably in.' },
      { title: 'Shibuya Sky Sunset Observation Deck', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 18, time: 'Evening', tip: 'Grab a slot 45 minutes before sunset for daylight, golden hour, and neon views.' },
      { title: 'Arashiyama Bamboo Grove & Tenryu-ji', cat: 'Outdoor & Adventure', duration: '3 hrs', priceUSD: 4, time: 'Morning', tip: 'Combine with the scenic Sagano romantic train or Iwatayama monkey park.' },
      { title: 'Omoide Yokocho & Golden Gai Alley Hop', cat: 'Nightlife & Entertainment', duration: '2.5 hrs', priceUSD: 25, time: 'Evening', tip: 'Tiny 6-seat bars — go solo or in pairs for the best conversations.' },
      { title: 'Nara Deer Park & Todai-ji Day Trip', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 16, time: 'Morning', tip: '45 min from Kyoto; bow to the deer and see the giant bronze Buddha.' },
      { title: 'Nishiki Market Food Crawl', cat: 'Shopping & Markets', duration: '2 hrs', priceUSD: 20, time: 'Afternoon', tip: 'Remember: eat while standing beside the stall, not while walking down the lane.' },
      { title: 'Sento / Onsen Thermal Bath Soak', cat: 'Wellness & Relaxation', duration: '1.5 hrs', priceUSD: 7, time: 'Evening', tip: 'Wash thoroughly at the shower stools before stepping into the soaking tub.' }
    ],
    sampleDays: [
      { title: 'Old Tokyo & Neon Shibuya', items: [
        { time: '08:30', title: 'Senso-ji Temple & Nakamise Street', cat: 'Iconic Sights', costUSD: 0, notes: 'Beat the crowds at Tokyo\'s oldest temple and grab fresh melonpan.' },
        { time: '12:00', title: 'Tsukiji Outer Market Sushi Lunch', cat: 'Food & Dining', costUSD: 22, notes: 'Try seared otoro, tamagoyaki on a stick, and matcha latte.' },
        { time: '15:00', title: 'Meiji Jingu Shrine & Harajuku Backstreets', cat: 'Culture & Museums', costUSD: 0, notes: 'Walk Cat Street toward Shibuya for vintage boutiques.' },
        { time: '17:30', title: 'Shibuya Crossing & Shibuya Sky Sunset', cat: 'Iconic Sights', costUSD: 18, notes: 'Pre-booked rooftop deck above the world\'s busiest crosswalk.' },
        { time: '20:00', title: 'Tonkotsu Ramen Dinner in Shinjuku', cat: 'Food & Dining', costUSD: 12, notes: 'Stroll through Omoide Yokocho afterwards.' }
      ]},
      { title: 'Digital Art, Ginza & Izakaya Night', items: [
        { time: '10:00', title: 'teamLab Borderless Experience', cat: 'Culture & Museums', costUSD: 28, notes: 'Azabudai Hills — wear light clothes for reflective light rooms.' },
        { time: '13:00', title: 'Ginza Bakery & Tonkatsu Lunch', cat: 'Food & Dining', costUSD: 18, notes: 'Explore Itoya stationery flagship and Ginza Six rooftop.' },
        { time: '16:30', title: 'Akihabara Retro Arcades & Vinyl Shops', cat: 'Shopping & Markets', costUSD: 15, notes: 'Fun stop even if you only browse.' },
        { time: '19:30', title: 'Yurakucho Yakitori Under the Tracks', cat: 'Nightlife & Entertainment', costUSD: 24, notes: 'Smoky skewers and crisp draft beer with salarymen.' }
      ]},
      { title: 'Shinkansen to Kyoto & Gion Lanterns', items: [
        { time: '08:00', title: 'Shinkansen Bullet Train Tokyo → Kyoto', cat: 'Transport', costUSD: 95, notes: 'Grab a seat E on the right side for Mt. Fuji views!' },
        { time: '11:30', title: 'Nishiki Market Tasting Walk', cat: 'Food & Dining', costUSD: 20, notes: 'Yuba sashimi, sesame ice cream, and grilled skewers.' },
        { time: '14:30', title: 'Kiyomizu-dera Temple & Ninenzaka Lanes', cat: 'Iconic Sights', costUSD: 4, notes: 'Stunning wooden stage overlooking Kyoto maple/cherry trees.' },
        { time: '18:30', title: 'Evening Stroll Through Gion & Pontocho', cat: 'Culture & Museums', costUSD: 0, notes: 'Traditional wooden teahouses beside the Kamo River.' },
        { time: '20:00', title: 'Kyoto Obanzai & Matcha Dessert', cat: 'Food & Dining', costUSD: 26, notes: 'Seasonal small plates showcasing local Kyoto vegetables.' }
      ]}
    ]
  },

  IN: {
    cityDefault: 'Jaipur, Agra & Delhi',
    tagline: 'Royal forts, spicy street food, misty hill stations, Himalayan passes, and timeless backwaters.',
    transitCard: 'Delhi Metro / NCMC Smart Card + UPI Lite for effortless cashless rides & street snacks',
    tipping: '5–10% at sit-down restaurants (check if service charge is already included); round up for auto-rickshaws.',
    plug: 'Type C/D/M (230V)',
    emergency: '112 (All Emergencies)',
    driveSide: 'Left',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Airport Express Metro (DEL / BLR / BOM)', time: '20–35 min', costUSD: 2, note: 'Fast, air-conditioned, and beats rush-hour city traffic.' },
      { mode: 'Uber / Ola / BluSmart EV', time: '35–70 min', costUSD: 8, note: 'Use official app pickup zones at arrivals — fixed upfront pricing.' },
      { mode: 'Prepaid Government Taxi Counter', time: '40–75 min', costUSD: 10, note: 'Pay inside the terminal before exiting; zero haggling.' },
      { mode: 'AC Airport Shuttle Bus (Vayu Vajra in BLR)', time: '50–80 min', costUSD: 3, note: 'Clean, frequent, luggage-friendly coaches across neighborhoods.' }
    ],
    localTransport: ['Indian Railways (Vande Bharat / Shatabdi Express)', 'City Metro rails (Delhi, Bengaluru, Mumbai, Kochi)', 'Uber, Ola & Rapido auto/bike taxis', 'Private car + driver for Golden Triangle or Kerala'],
    dishes: [
      { name: 'Masala Dosa & Filter Coffee', local: 'मसाला डोसा / ಮಸಾಲೆ ದೋಸೆ', emoji: '🥞', category: 'Breakfast', spice: 'Medium', dietary: ['Veg', 'Vegan option', 'Gluten-Free'], priceUSD: 2.5, desc: 'Paper-crisp fermented rice-lentil crepe stuffed with spiced golden potato, paired with coconut chutney and piping sambar.', ingredients: 'Rice, urad dal, potatoes, mustard seeds, curry leaves, ghee', where: 'MTR & Vidyarthi Bhavan (Bengaluru), Saravana Bhavan, Darshinis', tip: 'Pair with frothy South Indian degree filter coffee served in a brass tumbler-davara!' },
      { name: 'Butter Chicken & Garlic Naan', local: 'मुर्ग़ मक्खनी', emoji: '🍛', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg', 'Halal options'], priceUSD: 7, desc: 'Char-grilled tandoori chicken simmered in velvety spiced tomato, cashew, and cream gravy.', ingredients: 'Chicken, tomatoes, butter, cream, fenugreek (kasuri methi), garam masala', where: 'Moti Mahal / Gulati (Delhi), historic dhabas across Punjab', tip: 'Tear butter-garlic naan with your right hand and scoop directly from the copper kadhai.' },
      { name: 'Hyderabadi Dum Biryani', local: 'हैदराबादी बिरयानी', emoji: '🍚', category: 'Main Course', spice: 'Spicy', dietary: ['Non-Veg', 'Veg option', 'Gluten-Free'], priceUSD: 5, desc: 'Fragrant aged basmati rice layered with saffron, caramelized onions, mint, and slow-sealed spiced meat.', ingredients: 'Basmati rice, saffron, fried onions, cardamom, yogurt, mint', where: 'Paradise / Shadab / Bawarchi (Hyderabad), Old Delhi stalls', tip: 'Always mix gently from the bottom up and cool the heat with chilled raita & mirchi ka salan.' },
      { name: 'Pani Puri / Golgappa', local: 'पानी पूरी', emoji: '🥙', category: 'Street Food', spice: 'Spicy', dietary: ['Veg', 'Vegan'], priceUSD: 1, desc: 'Crisp hollow semolina puffs filled with spiced potato/chickpeas and dunked in icy mint-tamarind water.', ingredients: 'Puris, mint, cilantro, tamarind, black salt, roasted cumin, chickpeas', where: 'Busy, high-turnover stalls in Jaipur, Mumbai Chowpatty, Delhi CR Park', tip: 'Choose busy vendors using bottled/filtered water and pop the whole puri in one bite!' },
      { name: 'Chole Bhature', local: 'छोले भटूरे', emoji: '🫓', category: 'Breakfast', spice: 'Medium', dietary: ['Veg'], priceUSD: 2.5, desc: 'Fluffy balloon-puffed fried bread served alongside dark, tangy spiced chickpea curry and pickled onions.', ingredients: 'Chickpeas, tea-darkened masala, flour dough, green chili, mango pickle', where: 'Sita Ram Diwan Chand (Delhi), Amritsar breakfast spots', tip: 'Follow with a thick clay-cup mango or sweet lassi — then plan a relaxed afternoon.' },
      { name: 'Gulab Jamun & Masala Chai', local: 'गुलाब जामुन / चाय', emoji: '☕', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 1.5, desc: 'Warm caramelized milk dumplings soaked in rose-cardamom syrup paired with ginger-spiced milk tea.', ingredients: 'Khoya, cardamom, rose water, sugar syrup, Assam tea, fresh ginger', where: 'Old-city sweet shops (halwais) and roadside tea tapris', tip: 'Ask for kulhad chai served in earthy terracotta cups.' }
    ],
    accommodations: [
      { name: 'Heritage Haveli Palace Stay', type: 'Luxury Hotel', neighborhood: 'Udaipur / Old Jaipur', priceUSD: 210, rating: 4.9, amenities: ['Pool', 'Breakfast', 'Heritage Courtyard', 'Rooftop Dining'], note: 'Live like royalty inside restored sandstone courtyards.' },
      { name: 'Boutique Design Hotel', type: 'Boutique Hotel', neighborhood: 'Hauz Khas / C-Scheme', priceUSD: 85, rating: 4.7, amenities: ['Free Wi-Fi', 'Breakfast', 'Central'], note: 'Art-filled calm oasis near cafes and metro lines.' },
      { name: 'Reliable 4★ Business / Leisure Hotel', type: 'Mid-Range', neighborhood: 'City Center', priceUSD: 55, rating: 4.4, amenities: ['Free Wi-Fi', 'Airport Shuttle', 'Breakfast'], note: 'Comfortable AC rooms with helpful travel desk.' },
      { name: 'Zostel / Social Backpacker Hostel', type: 'Budget / Hostel', neighborhood: 'Old City / Hip Districts', priceUSD: 14, rating: 4.6, amenities: ['Free Wi-Fi', 'Rooftop Cafe', 'Guided Walks'], note: 'Vibrant community, clean bunks and affordable private rooms.' },
      { name: 'Kerala Backwater Houseboat / Homestay', type: 'Unique Stay / Villa', neighborhood: 'Alleppey / Coorg', priceUSD: 110, rating: 4.8, amenities: ['All Meals', 'Scenic Views', 'Private Deck'], note: 'Drift past palm-lined canals with fresh home-cooked seafood & sadya.' }
    ],
    thingsToDo: [
      { title: 'Taj Mahal Sunrise Visit (Agra)', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 15, time: 'Morning', tip: 'Closed on Fridays! Arrive 30 min before dawn at East Gate for soft golden light.' },
      { title: 'Amber Fort & Hawa Mahal (Jaipur)', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 8, time: 'Morning', tip: 'Take a morning heritage walk through the Pink City bazaars afterward.' },
      { title: 'Old Delhi Spice Market & Food Walk', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 18, time: 'Evening', tip: 'Explore Khari Baoli, Jama Masjid views, and legendary parathas.' },
      { title: 'Alleppey Backwater Sunset Canoe', cat: 'Outdoor & Adventure', duration: '3 hrs', priceUSD: 14, time: 'Evening', tip: 'Small wooden canoes reach quiet village canals big boats miss.' },
      { title: 'Johari Bazaar Textiles & Block Printing', cat: 'Shopping & Markets', duration: '2.5 hrs', priceUSD: 12, time: 'Afternoon', tip: 'Join a hands-on Rajasthani indigo block-printing workshop.' },
      { title: 'Ayurvedic Massage & Yoga Session', cat: 'Wellness & Relaxation', duration: '2 hrs', priceUSD: 25, time: 'Afternoon', tip: 'Unforgettable in Rishikesh, Kerala, or boutique wellness retreats.' },
      { title: 'Ranthambore or Kabini Tiger Safari', cat: 'Day Trips & Excursions', duration: '4 hrs', priceUSD: 45, time: 'Morning', tip: 'Book core zone jeep permits months in advance.' },
      { title: 'Qutub Minar & Humayun\'s Tomb', cat: 'Hidden Gems', duration: '3 hrs', priceUSD: 8, time: 'Afternoon', tip: 'Far calmer than central monuments and gorgeous Mughal symmetry.' }
    ],
    sampleDays: [
      { title: 'Old & New Delhi Heritage', items: [
        { time: '08:30', title: 'Humayun\'s Tomb & Sunder Nursery', cat: 'Iconic Sights', costUSD: 7, notes: 'Lush morning gardens before the midday heat.' },
        { time: '12:30', title: 'Butter Chicken & Dal Makhani Lunch', cat: 'Food & Dining', costUSD: 10, notes: 'Classic Connaught Place or Pandara Road feast.' },
        { time: '15:30', title: 'Qutub Minar & Mehrauli Cafes', cat: 'Culture & Museums', costUSD: 8, notes: 'Towering 12th-century sandstone minaret and ruins.' },
        { time: '18:30', title: 'Chandni Chowk Rickshaw & Street Food Crawl', cat: 'Food & Dining', costUSD: 8, notes: 'Try jalebi, chaat, and kulhad masala chai.' }
      ]},
      { title: 'Agra — The Taj Mahal Dawn', items: [
        { time: '05:45', title: 'Taj Mahal at Sunrise', cat: 'Iconic Sights', costUSD: 15, notes: 'Wear light shoes; leave tripods/big bags at hotel.' },
        { time: '09:30', title: 'Breakfast Overlooking the Marble Dome', cat: 'Food & Dining', costUSD: 6, notes: 'Order masala chai & aloo paratha on a Tajganj terrace.' },
        { time: '11:30', title: 'Agra Fort Exploration', cat: 'Culture & Museums', costUSD: 7, notes: 'Stunning sandstone palace where Shah Jahan viewed the Taj.' },
        { time: '17:00', title: 'Mehtab Bagh Sunset Across the Yamuna', cat: 'Hidden Gems', costUSD: 4, notes: 'Peaceful rear-angle reflection view of the Taj.' }
      ]},
      { title: 'Jaipur — The Pink City', items: [
        { time: '08:30', title: 'Amber Fort & Sheesh Mahal', cat: 'Iconic Sights', costUSD: 7, notes: 'Mirror-inlaid palace high above Maota Lake.' },
        { time: '12:30', title: 'Rajasthani Thali Lunch', cat: 'Food & Dining', costUSD: 9, notes: 'Dal baati churma, gatte ki sabzi, and sweet buttermilk.' },
        { time: '15:00', title: 'Hawa Mahal & Jantar Mantar', cat: 'Iconic Sights', costUSD: 6, notes: 'Grab photos from the rooftop cafe directly opposite Hawa Mahal.' },
        { time: '19:00', title: 'Johari Bazaar & Nahargarh Night View', cat: 'Shopping & Markets', costUSD: 12, notes: 'Glowing city panorama over dinner.' }
      ]}
    ]
  },

  IT: {
    cityDefault: 'Rome, Florence & Venice',
    tagline: 'Ancient ruins, Renaissance art, sun-soaked coastlines, espresso bars, and handmade pasta.',
    transitCard: 'Contactless tap-to-pay works on Rome/Milan metros; Trenitalia / Italo apps for high-speed rail',
    tipping: 'Restaurants add a small "coperto" (cover charge, €2–€4). Extra tip is optional — rounding up €2–5 is appreciated.',
    plug: 'Type C/F/L (230V)',
    emergency: '112 (All Emergencies)',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Leonardo Express Train (FCO → Termini)', time: '32 min', costUSD: 15, note: 'Non-stop train every 15 minutes right into central Rome.' },
      { mode: 'Airport Coach Bus (Terravision / SIT)', time: '45–60 min', costUSD: 7, note: 'Budget-friendly option stopping near Vatican & Termini.' },
      { mode: 'Official White City Taxi (Fixed Fare)', time: '40–55 min', costUSD: 58, note: 'Fixed €55 rate inside Rome Aurelian walls — confirm before boarding.' }
    ],
    localTransport: ['Frecciarossa & Italo high-speed trains', 'Metro & historic trams', 'Vaporetto water buses (Venice)', 'Walk historic centers (ZTL car-free zones!)'],
    dishes: [
      { name: 'Cacio e Pepe / Carbonara', local: 'Pasta alla Carbonara', emoji: '🍝', category: 'Main Course', spice: 'Mild', dietary: ['Veg option (Cacio e Pepe)'], priceUSD: 16, desc: 'Al dente tonnarelli tossed with crispy guanciale, aged Pecorino Romano, silky egg yolk, and cracked black pepper.', ingredients: 'Guanciale, Pecorino Romano, egg yolks, black pepper, bronze-die pasta', where: 'Trastevere & Testaccio trattorias in Rome', tip: 'True Roman carbonara never uses cream — if a menu offers cream, walk away!' },
      { name: 'Pizza Napoletana', local: 'Pizza Margherita DOP', emoji: '🍕', category: 'Main Course', spice: 'Mild', dietary: ['Veg'], priceUSD: 11, desc: 'Blistered wood-fired sourdough crust topped with San Marzano tomatoes, buffalo mozzarella, and sweet basil.', ingredients: '00 flour, San Marzano tomato, fior di latte, basil, olive oil', where: 'Naples (L\'Antica Pizzeria, Sorbillo) or Roman pizza al taglio', tip: 'Pizzas are served personal-sized — fold slices or eat with a knife and fork.' },
      { name: 'Artisanal Gelato', local: 'Gelato Artigianale', emoji: '🍨', category: 'Dessert', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 4, desc: 'Dense, low-air churned pistachio, dark chocolate, or seasonal peach gelato.', ingredients: 'Fresh milk, cream, roasted Bronte pistachios, seasonal fruit', where: 'Look for flat metal lidded tins (pozzetti) — avoid neon-bright mountains!', tip: 'Real pistachio gelato is muted olive-brown, never electric green.' },
      { name: 'Supplì al Telefono', local: 'Supplì', emoji: '🍙', category: 'Street Food', spice: 'Mild', dietary: ['Veg option'], priceUSD: 3, desc: 'Golden-fried Roman tomato risotto croquette concealing a molten stretchy mozzarella heart.', ingredients: 'Arborio rice, tomato ragù, mozzarella, breadcrumbs', where: 'Supplizio or corner friggitorias in Rome', tip: 'Eat while standing with an ice-cold chinotto soda.' },
      { name: 'Tiramisù & Espresso', local: 'Tiramisù', emoji: '☕', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 7, desc: 'Espresso-soaked savoiardi biscuits layered beneath whipped mascarpone cream and cocoa dust.', ingredients: 'Ladyfingers, mascarpone, espresso, egg, cocoa powder', where: 'Pompi in Rome or family osterias across Veneto', tip: 'Order cappuccino only before 11 AM — espresso (un caffè) anytime!' }
    ],
    accommodations: [
      { name: 'Historic Palazzo Boutique Hotel', type: 'Luxury Hotel', neighborhood: 'Centro Storico / Arno River', priceUSD: 340, rating: 4.9, amenities: ['Rooftop Terrace', 'Breakfast', 'Central'], note: 'Frescoed ceilings steps from iconic piazzas.' },
      { name: 'Charming Trastevere Guesthouse', type: 'Boutique Hotel', neighborhood: 'Trastevere, Rome', priceUSD: 170, rating: 4.7, amenities: ['Free Wi-Fi', 'Central', 'Breakfast'], note: 'Ivy-draped cobblestone alleys and vibrant evening trattorias.' },
      { name: 'Modern 3–4★ Near Termini / Station', type: 'Mid-Range', neighborhood: 'Monti / Oltrarno', priceUSD: 125, rating: 4.5, amenities: ['Metro Access', 'Free Wi-Fi', 'AC'], note: 'Walkable location for day trips by high-speed train.' },
      { name: 'Generator / Ostello Bello Hostel', type: 'Budget / Hostel', neighborhood: 'Central Station', priceUSD: 46, rating: 4.6, amenities: ['Free Wi-Fi', 'Social Bar', 'Breakfast'], note: 'Lively atmosphere with aperitivo evenings.' },
      { name: 'Tuscan Vineyard Agriturismo', type: 'Unique Stay / Villa', neighborhood: 'Chianti Hills', priceUSD: 195, rating: 4.9, amenities: ['Pool', 'Vineyard Views', 'Breakfast'], note: 'Wake up surrounded by cypress trees and olive groves.' }
    ],
    thingsToDo: [
      { title: 'Colosseum, Roman Forum & Palatine Hill', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 20, time: 'Morning', tip: 'Book official timed tickets 30 days early right at midnight Rome time.' },
      { title: 'Vatican Museums & Sistine Chapel', cat: 'Culture & Museums', duration: '3.5 hrs', priceUSD: 24, time: 'Morning', tip: 'Cover shoulders & knees; Friday evening openings are magical.' },
      { title: 'Trevi Fountain & Pantheon Walk', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 5, time: 'Evening', tip: 'Visit Trevi early morning or after 10 PM when it glows quietly.' },
      { title: 'Florence Uffizi Gallery & Duomo Climb', cat: 'Culture & Museums', duration: '4 hrs', priceUSD: 28, time: 'Morning', tip: 'Watch sunset afterwards from Piazzale Michelangelo.' },
      { title: 'Venice Back-Canal Gondola & Cicchetti', cat: 'Hidden Gems', duration: '2.5 hrs', priceUSD: 35, time: 'Evening', tip: 'Swap St. Mark\'s queues for Cannaregio wine bars and €2 snacks.' },
      { title: 'Amalfi Coast or Chianti Day Trip', cat: 'Day Trips & Excursions', duration: '8 hrs', priceUSD: 65, time: 'Morning', tip: 'Take coastal ferries in Amalfi to beat cliffside bus jams.' }
    ],
    sampleDays: [
      { title: 'Ancient Rome & Trastevere', items: [
        { time: '08:30', title: 'Colosseum & Roman Forum', cat: 'Iconic Sights', costUSD: 20, notes: 'Walk the arena floor and overlook the ancient Senate.' },
        { time: '12:30', title: 'Supplì & Roman Pasta Lunch', cat: 'Food & Dining', costUSD: 19, notes: 'Cacio e pepe paired with house white wine.' },
        { time: '15:30', title: 'Pantheon & Piazza Navona Stroll', cat: 'Culture & Museums', costUSD: 6, notes: 'Stop for artisanal pistachio gelato along the way.' },
        { time: '18:30', title: 'Sunset Aperitivo & Dinner in Trastevere', cat: 'Food & Dining', costUSD: 32, notes: 'Spritz, olives, and candlelit cobblestone alleys.' }
      ]},
      { title: 'Vatican Wonders & Historic Plazas', items: [
        { time: '08:30', title: 'Vatican Museums & Sistine Chapel', cat: 'Culture & Museums', costUSD: 24, notes: 'Early-entry ticket saves 2 hours of waiting.' },
        { time: '12:30', title: 'St. Peter\'s Basilica & Dome Views', cat: 'Iconic Sights', costUSD: 10, notes: 'Take the elevator halfway and walk the final spiral.' },
        { time: '15:00', title: 'Pizza al Taglio in Prati', cat: 'Food & Dining', costUSD: 9, notes: 'Pay by weight for crispy airy slices.' },
        { time: '19:30', title: 'Spanish Steps & Illuminated Trevi Fountain', cat: 'Iconic Sights', costUSD: 0, notes: 'Toss a coin over your left shoulder!' }
      ]}
    ]
  },

  FR: {
    cityDefault: 'Paris',
    tagline: 'Boulevard cafes, impressionist museums, warm flaky croissants, and timeless riverbanks.',
    transitCard: 'Navigo Easy / Liberté+ card (works via smartphone wallet across Metro, RER & buses)',
    tipping: 'Service is legally included ("service compris"). Leave €1–€5 for memorable service.',
    plug: 'Type C/E (230V)',
    emergency: '112 (All Emergencies)',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'RER B Train (CDG → Central Paris)', time: '35–45 min', costUSD: 14, note: 'Cheapest and avoids highway traffic directly into Châtelet/St-Michel.' },
      { mode: 'RoissyBus (CDG → Opéra)', time: '60 min', costUSD: 18, note: 'Comfortable non-stop coach.' },
      { mode: 'Official Fixed-Rate Taxi', time: '45–70 min', costUSD: 62, note: '€56 Right Bank / €65 Left Bank flat rate from CDG.' }
    ],
    localTransport: ['Paris Metro (16 fast lines)', 'RER suburban trains (Versailles, Disneyland, airports)', 'Vélib\' bike-share', 'TGV high-speed trains (Lyon, Nice, Bordeaux)'],
    dishes: [
      { name: 'Butter Croissant & Pain au Chocolat', local: 'Croissant au beurre', emoji: '🥐', category: 'Breakfast', spice: 'Mild', dietary: ['Veg'], priceUSD: 2.5, desc: 'Honeycomb-layered AOP French butter pastry with a shattering golden crust.', ingredients: 'Flour, cultured butter, yeast, milk, sugar', where: 'Du Pain et des Idées, Bo&Mie, or any neighborhood boulangerie with "artisan" sign', tip: 'Look for straight croissants — French law traditionally denotes pure butter!' },
      { name: 'Steak Frites & Sauce Béarnaise', local: 'Steak-frites', emoji: '🥩', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 24, desc: 'Seared bistro steak topped with herbed butter and endless crisp twice-cooked fries.', ingredients: 'Beef entrecôte, shallots, tarragon, butter, potatoes', where: 'Le Relais de l\'Entrecôte or classic brasseries', tip: 'Say "à point" for medium or "saignant" for medium-rare.' },
      { name: 'French Onion Soup', local: 'Soupe à l\'oignon', emoji: '🍲', category: 'Main Course', spice: 'Mild', dietary: ['Veg option'], priceUSD: 12, desc: 'Caramelized sweet onions in rich savory broth crowned with baguette and broiled Gruyère.', ingredients: 'Onions, thyme, broth, baguette, Gruyère cheese', where: 'Bistros in Saint-Germain or Le Marais', tip: 'Best comfort meal on cool rainy Parisian evenings.' },
      { name: 'Macarons & Crème Brûlée', local: 'Crème Brûlée', emoji: '🍮', category: 'Dessert', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 9, desc: 'Delicate almond meringue sandwiches or silky vanilla custard cracked open under caramelized sugar.', ingredients: 'Vanilla bean, cream, egg yolk, almond flour', where: 'Pierre Hermé, Ladurée, or neighborhood bistros', tip: 'Ask for a free carafe d\'eau (tap water) at restaurants — it\'s delicious!' },
      { name: 'Savory Buckwheat Galette', local: 'Galette Bretonne', emoji: '🥞', category: 'Street Food', spice: 'Mild', dietary: ['Veg option', 'Gluten-Free'], priceUSD: 11, desc: 'Crispy Brittany buckwheat crepe folded around egg, Gruyère, mushrooms, or ham.', ingredients: 'Buckwheat flour, egg, Emmental/Gruyère, butter', where: 'Breizh Café or Montparnasse crêperies', tip: 'Traditionally paired with dry Norman apple cider.' }
    ],
    accommodations: [
      { name: 'Palace Luxury Hotel', type: 'Luxury Hotel', neighborhood: 'Place Vendôme / 1st Arr.', priceUSD: 490, rating: 4.9, amenities: ['Spa', 'Concierge', 'Breakfast', 'Central'], note: 'Classic Haussmann balconies with Eiffel Tower vistas.' },
      { name: 'Le Marais Boutique Hideaway', type: 'Boutique Hotel', neighborhood: 'Le Marais (3rd/4th)', priceUSD: 210, rating: 4.7, amenities: ['Central', 'Free Wi-Fi', 'Breakfast'], note: 'Walkable to galleries, bakeries, and the Seine.' },
      { name: 'Left Bank Comfort Hotel', type: 'Mid-Range', neighborhood: 'Latin Quarter / Bastille', priceUSD: 145, rating: 4.5, amenities: ['Metro Access', 'Free Wi-Fi', 'AC'], note: 'Cozy Parisian rooms near bookshops and metro hubs.' },
      { name: 'The People / Generator Paris', type: 'Budget / Hostel', neighborhood: 'Canal Saint-Martin / Marais', priceUSD: 45, rating: 4.5, amenities: ['Rooftop Bar', 'Free Wi-Fi', 'Lockers'], note: 'Social vibe and budget-friendly private or dorm beds.' }
    ],
    thingsToDo: [
      { title: 'Louvre Museum & Tuileries Garden', cat: 'Culture & Museums', duration: '3.5 hrs', priceUSD: 24, time: 'Morning', tip: 'Enter via Carrousel du Louvre underground to beat the Pyramid line.' },
      { title: 'Eiffel Tower Sparkle & Seine Picnic', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 0, time: 'Evening', tip: 'The tower sparkles for 5 minutes at the top of every hour after dark!' },
      { title: 'Musée d\'Orsay Impressionists', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 18, time: 'Afternoon', tip: 'Don\'t miss the giant clock-face window views over Montmartre.' },
      { title: 'Montmartre & Sacré-Cœur Walk', cat: 'Hidden Gems', duration: '2.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Duck down Rue de l\'Abreuvoir for quiet pastel cottages.' },
      { title: 'Palace of Versailles Day Trip', cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: 32, time: 'Morning', tip: 'Rent a bike to explore Marie Antoinette\'s tranquil gardens.' },
      { title: 'Seine River Evening Cruise', cat: 'Nightlife & Entertainment', duration: '1.5 hrs', priceUSD: 19, time: 'Evening', tip: 'Glorious illuminated bridges and Notre-Dame from the water.' }
    ],
    sampleDays: [
      { title: 'Classic Seine & Iconic Landmarks', items: [
        { time: '09:00', title: 'Morning Croissant & Louvre Museum', cat: 'Culture & Museums', costUSD: 28, notes: 'Timed entry for Mona Lisa, Winged Victory, and Sculpture Courts.' },
        { time: '13:00', title: 'Galette Lunch in Saint-Germain', cat: 'Food & Dining', costUSD: 18, notes: 'Walk past Café de Flore and Shakespeare & Company.' },
        { time: '16:00', title: 'Sainte-Chapelle Stained Glass & Île de la Cité', cat: 'Iconic Sights', costUSD: 15, notes: 'Admire Notre-Dame\'s restored facade.' },
        { time: '19:30', title: 'Seine River Cruise & Eiffel Tower Sparkle', cat: 'Iconic Sights', costUSD: 22, notes: 'Bring a light jacket for the upper deck.' }
      ]},
      { title: 'Montmartre, Le Marais & Bistro Night', items: [
        { time: '09:00', title: 'Sacré-Cœur & Montmartre Artists Square', cat: 'Hidden Gems', costUSD: 0, notes: 'Quiet morning lanes with panoramic city vistas.' },
        { time: '12:30', title: 'Le Marais Vintage Shops & Falafel / Bistro', cat: 'Shopping & Markets', costUSD: 16, notes: 'Place des Vosges picnic if sunny.' },
        { time: '15:30', title: 'Musée d\'Orsay Impressionist Galleries', cat: 'Culture & Museums', costUSD: 18, notes: 'Van Gogh, Monet, Renoir inside a Beaux-Arts station.' },
        { time: '20:00', title: 'Steak Frites & Crème Brûlée Dinner', cat: 'Food & Dining', costUSD: 34, notes: 'Classic Parisian bistro atmosphere.' }
      ]}
    ]
  },

  TH: {
    cityDefault: 'Bangkok & Chiang Mai',
    tagline: 'Golden spires, buzzing night markets, turquoise islands, herbal street feasts, and warm smiles.',
    transitCard: 'Rabbit Card (BTS Skytrain) & contactless Visa/Mastercard for MRT Subway',
    tipping: 'Not mandatory, but 20–50 THB for nice meals, massages, or tours is warmly appreciated.',
    plug: 'Type A/B/C/O (220V)',
    emergency: '1155 (Tourist Police) · 191 (Police)',
    driveSide: 'Left',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Airport Rail Link (BKK → Phaya Thai)', time: '28 min', costUSD: 1.5, note: 'Super cheap, fast, skips Bangkok gridlock.' },
      { mode: 'Grab / Bolt App', time: '40–65 min', costUSD: 11, note: 'Transparent fare; note small highway tolls are paid separately.' },
      { mode: 'Public Metered Taxi Queue', time: '40–65 min', costUSD: 10, note: 'Insist on meter + 50 THB airport surcharge.' }
    ],
    localTransport: ['BTS Skytrain & MRT Subway', 'Chao Phraya Express Boat', 'Grab & Bolt rides / motorbike taxis', 'Domestic low-cost flights & overnight sleeper trains'],
    dishes: [
      { name: 'Pad Thai', local: 'ผัดไทย', emoji: '🍜', category: 'Street Food', spice: 'Mild', dietary: ['Veg option', 'Gluten-Free'], priceUSD: 2.5, desc: 'Wok-tossed rice noodles glazed in tamarind, palm sugar, fish sauce, crushed peanuts, and lime.', ingredients: 'Rice noodles, tamarind paste, egg, tofu/shrimp, bean sprouts, peanuts', where: 'Thipsamai or local night markets everywhere', tip: 'Squeeze fresh lime and toss in dried chili flakes to dial in sweet-sour-spicy balance.' },
      { name: 'Tom Yum Goong', local: 'ต้มยำกุ้ง', emoji: '🍲', category: 'Main Course', spice: 'Spicy', dietary: ['Seafood', 'Gluten-Free'], priceUSD: 4.5, desc: 'Aromatic hot-and-sour shrimp soup infused with lemongrass, galangal, kaffir lime leaves, and chili.', ingredients: 'Prawns, lemongrass, galangal, lime leaf, mushrooms, Thai chili', where: 'P\'Aor (Bangkok) or neighborhood shophouses', tip: 'Order "mai phet" for mild spice or "phet noi" for a gentle kick.' },
      { name: 'Mango Sticky Rice', local: 'ข้าวเหนียวมะม่วง', emoji: '🥭', category: 'Dessert', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 2.5, desc: 'Honey-sweet ripe golden mango beside warm salted coconut-cream glutinous rice and crisp mung beans.', ingredients: 'Ripe mango, glutinous rice, coconut milk, pandan, roasted sesame', where: 'Mae Varee (Thonglor) or Chiang Mai night bazaars', tip: 'Peak sweetness season is March–June!' },
      { name: 'Khao Soi', local: 'ข้าวซอย', emoji: '🥣', category: 'Main Course', spice: 'Medium', dietary: ['Veg option'], priceUSD: 3, desc: 'Northern Thai coconut curry noodle soup crowned with crispy fried egg noodles, shallots, and pickled mustard greens.', ingredients: 'Egg noodles, red curry coconut broth, lime, pickled greens', where: 'Chiang Mai (Khao Soi Khun Yai / Mae Sai)', tip: 'The single must-eat dish if you visit northern Thailand!' },
      { name: 'Som Tum (Green Papaya Salad)', local: 'ส้มตำ', emoji: '🥗', category: 'Street Food', spice: 'Spicy', dietary: ['Gluten-Free', 'Vegan option'], priceUSD: 2, desc: 'Crunchy shredded green papaya pounded in a mortar with garlic, tomato, long beans, peanuts, and tangy lime.', ingredients: 'Green papaya, bird\'s eye chili, lime, fish sauce, peanuts', where: 'Any street cart with a wooden mortar & pestle', tip: 'Ask for "1 chili" if you\'re sensitive — Thai street spice hits hard!' }
    ],
    accommodations: [
      { name: 'Riverside Luxury Resort', type: 'Luxury Hotel', neighborhood: 'Chao Phraya Riverfront', priceUSD: 210, rating: 4.9, amenities: ['Infinity Pool', 'Breakfast', 'Boat Shuttle'], note: 'Serene river views and resort-level spa sanctuaries.' },
      { name: 'Design Boutique Hotel', type: 'Boutique Hotel', neighborhood: 'Ari / Old City Chiang Mai', priceUSD: 68, rating: 4.7, amenities: ['Pool', 'Free Wi-Fi', 'Breakfast'], note: 'Teakwood warmth tucked near trendy cafes.' },
      { name: 'Modern BTS-Connected Hotel', type: 'Mid-Range', neighborhood: 'Sukhumvit / Silom', priceUSD: 48, rating: 4.5, amenities: ['Metro Access', 'Pool', 'Free Wi-Fi'], note: 'Easy Skytrain access to every mall and market.' },
      { name: 'Lub d / Yard Hostel', type: 'Budget / Hostel', neighborhood: 'Siam / Ari', priceUSD: 16, rating: 4.7, amenities: ['Free Wi-Fi', 'Social Garden', 'AC'], note: 'Award-winning clean design hostels with fun day tours.' }
    ],
    thingsToDo: [
      { title: 'Grand Palace & Wat Pho Reclining Buddha', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 22, time: 'Morning', tip: 'Strict dress code — cover shoulders & knees; ignore scammers claiming "it\'s closed."' },
      { title: 'Wat Arun Sunset Across the River', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 6, time: 'Evening', tip: 'Grab a 5-baht cross-river ferry and watch the porcelain spire glow gold.' },
      { title: 'Chatuchak Weekend Market', cat: 'Shopping & Markets', duration: '3 hrs', priceUSD: 15, time: 'Morning', tip: 'Over 15,000 stalls — go early with coconut ice cream!' },
      { title: 'Traditional Thai Cooking Class', cat: 'Culture & Museums', duration: '4 hrs', priceUSD: 32, time: 'Morning', tip: 'Includes a guided morning wet-market tour.' },
      { title: 'Ayutthaya Ancient Ruins Day Trip', cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: 25, time: 'Morning', tip: 'Take the $1 local train north and rent a bicycle among temple spires.' },
      { title: 'Authentic Nuad Thai Foot & Body Massage', cat: 'Wellness & Relaxation', duration: '1.5 hrs', priceUSD: 10, time: 'Evening', tip: 'Daily ritual after walking 20,000 steps in tropical heat.' }
    ],
    sampleDays: [
      { title: 'Temples, River Boats & Chinatown', items: [
        { time: '08:30', title: 'Grand Palace & Emerald Buddha', cat: 'Iconic Sights', costUSD: 15, notes: 'Beat heat & tour buses right at opening.' },
        { time: '11:30', title: 'Wat Pho & Traditional Massage', cat: 'Wellness & Relaxation', costUSD: 18, notes: 'Birthplace of Thai massage.' },
        { time: '16:30', title: 'Wat Arun Golden Hour', cat: 'Iconic Sights', costUSD: 6, notes: 'Cross the Chao Phraya by river ferry.' },
        { time: '19:00', title: 'Yaowarat (Chinatown) Street Food Crawl', cat: 'Food & Dining', costUSD: 12, notes: 'Crab omelet, toasted buns, and mango sticky rice.' }
      ]},
      { title: 'Skytrain Culture & Night Markets', items: [
        { time: '10:00', title: 'Jim Thompson House Museum', cat: 'Culture & Museums', costUSD: 6, notes: 'Peaceful teakwood oasis amidst skyscrapers.' },
        { time: '13:00', title: 'Pad Thai & Thai Iced Tea Lunch', cat: 'Food & Dining', costUSD: 5, notes: 'Local shophouse stop.' },
        { time: '17:30', title: 'Lumphini Park Sunset & Monitor Lizards', cat: 'Outdoor & Adventure', costUSD: 0, notes: 'Stroll the shady lake paths.' },
        { time: '19:30', title: 'Jodd Fairs Night Market & Rooftop View', cat: 'Nightlife & Entertainment', costUSD: 16, notes: 'Vibrant food stalls and skyline cocktails.' }
      ]}
    ]
  },

  US: {
    cityDefault: 'New York City',
    tagline: 'Skyscraper canyons, iconic parks, Broadway energy, global street eats, and national park wonders.',
    transitCard: 'OMNY contactless tap-to-pay (weekly fare cap applies automatically on NYC Subway & buses)',
    tipping: 'Expected: 18–22% at sit-down restaurants, $1–$2 per drink at bars, 15–20% for taxis/rideshare.',
    plug: 'Type A/B (120V)',
    emergency: '911',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'AirTrain + Subway (JFK → Manhattan)', time: '55 min', costUSD: 11.4, note: 'Cheapest reliable link avoiding tunnel traffic.' },
      { mode: 'Yellow Cab Flat Fare (JFK)', time: '50–80 min', costUSD: 85, note: 'Fixed $70 + tolls/surcharges + tip into Manhattan.' },
      { mode: 'Uber / Lyft', time: '50–85 min', costUSD: 75, note: 'Check surge pricing before ordering.' }
    ],
    localTransport: ['NYC Subway (runs 24/7)', 'East River NYC Ferry ($4 scenic ride)', 'Citi Bike docks', 'Amtrak regional trains (Boston, DC, Philly)'],
    dishes: [
      { name: 'NY-Style Folded Pizza Slice', local: 'Classic Cheese Slice', emoji: '🍕', category: 'Street Food', spice: 'Mild', dietary: ['Veg'], priceUSD: 4, desc: 'Thin, crisp-bottomed hand-tossed slice with bright tomato sauce and blistered mozzarella.', ingredients: 'High-gluten dough, tomato sauce, low-moisture mozzarella', where: 'Joe\'s Pizza, L\'Industrie, Scarr\'s Pizza', tip: 'Fold the slice lengthwise down the middle to eat on the move!' },
      { name: 'Bagel with Lox & Cream Cheese', local: 'BEC / Lox Bagel', emoji: '🥯', category: 'Breakfast', spice: 'Mild', dietary: ['Seafood', 'Veg option'], priceUSD: 12, desc: 'Kettle-boiled chewy bagel loaded with scallion cream cheese, smoked salmon, capers, and red onion.', ingredients: 'Everything bagel, smoked salmon, cream cheese, capers', where: 'Russ & Daughters, Ess-a-Bagel, Tompkins Square Bagels', tip: 'Grab a classic bodega Bacon-Egg-and-Cheese on a roll for $5 too.' },
      { name: 'Smash Burger & Fries', local: 'American Classic', emoji: '🍔', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg', 'Veg option'], priceUSD: 14, desc: 'Lacy-edged seared beef patty, melted American cheese, pickles, and tangy sauce on a pillowy potato bun.', ingredients: 'Beef, potato bun, cheese, pickles, onions, special sauce', where: 'Hamburger America, Shake Shack, Au Cheval', tip: 'Pair with a crisp root beer or milkshake.' },
      { name: 'Pastrami on Rye', local: 'NY Deli Classic', emoji: '🥪', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 25, desc: 'Peppery, smoked hand-carved beef piled toweringly high between fresh rye with spicy brown mustard.', ingredients: 'Brisket, black pepper, coriander, rye bread, mustard, sour pickle', where: 'Katz\'s Delicatessen (Lower East Side)', tip: 'One sandwich easily feeds two — do NOT lose your paper ordering ticket!' },
      { name: 'New York Cheesecake', local: 'Classic Cheesecake', emoji: '🍰', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 8, desc: 'Ultra-rich, velvety cream cheese custard over a buttery graham-cracker crust.', ingredients: 'Cream cheese, eggs, vanilla, graham crackers', where: 'Eileen\'s Special Cheesecake, Junior\'s', tip: 'Try plain first before adding strawberry or salted caramel topping.' }
    ],
    accommodations: [
      { name: 'Midtown / SoHo Luxury Hotel', type: 'Luxury Hotel', neighborhood: 'SoHo / Central Park South', priceUSD: 440, rating: 4.8, amenities: ['Fitness Center', 'Concierge', 'Central'], note: 'Steps from parks, flagship galleries, and rooftop lounges.' },
      { name: 'Williamsburg / Chelsea Boutique', type: 'Boutique Hotel', neighborhood: 'Brooklyn / Chelsea', priceUSD: 230, rating: 4.7, amenities: ['Free Wi-Fi', 'Rooftop Bar', 'Metro Access'], note: 'Exposed-brick industrial chic with skyline views.' },
      { name: 'LIC / Midtown South Hotel', type: 'Mid-Range', neighborhood: 'Long Island City / Herald Sq', priceUSD: 165, rating: 4.4, amenities: ['Metro Access', 'Free Wi-Fi', 'Breakfast'], note: 'LIC is 1 subway stop from Manhattan at 30% lower rates.' },
      { name: 'HI New York / Pod Hotel', type: 'Budget / Hostel', neighborhood: 'Upper West Side / Midtown', priceUSD: 68, rating: 4.5, amenities: ['Free Wi-Fi', 'Central', 'Social Events'], note: 'Great clean option for solo travelers and friends.' }
    ],
    thingsToDo: [
      { title: 'Central Park & Bethesda Terrace Walk', cat: 'Outdoor & Adventure', duration: '2.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Rent a bike or stroll from The Mall up to Bow Bridge.' },
      { title: 'High Line & Chelsea Market', cat: 'Hidden Gems', duration: '2 hrs', priceUSD: 0, time: 'Afternoon', tip: 'Elevated park built on old freight rail tracks above Manhattan.' },
      { title: 'Brooklyn Bridge & DUMBO Sunset', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 0, time: 'Evening', tip: 'Walk Manhattan → Brooklyn for unforgettable skyline views.' },
      { title: 'Top of the Rock / Summit One Vanderbilt', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 42, time: 'Evening', tip: 'You get the Empire State Building IN your skyline photo!' },
      { title: 'Broadway Musical Show', cat: 'Nightlife & Entertainment', duration: '2.5 hrs', priceUSD: 95, time: 'Evening', tip: 'Use TKTS booth in Times Square for same-day 30–50% discounts.' },
      { title: 'Metropolitan Museum of Art (The Met)', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 30, time: 'Afternoon', tip: 'Don\'t miss the Temple of Dendur and rooftop garden.' }
    ],
    sampleDays: [
      { title: 'Lower Manhattan & Brooklyn Bridge', items: [
        { time: '09:00', title: 'Staten Island Ferry (Free Statue of Liberty View)', cat: 'Iconic Sights', costUSD: 0, notes: 'Stand on the right side outbound!' },
        { time: '11:00', title: '9/11 Memorial & Wall Street Walk', cat: 'Culture & Museums', costUSD: 0, notes: 'Reflect at the twin cascading pools.' },
        { time: '13:00', title: 'NY Slice & SoHo Boutique Stroll', cat: 'Food & Dining', costUSD: 12, notes: 'Classic folded slices and cast-iron architecture.' },
        { time: '17:00', title: 'Walk Brooklyn Bridge to DUMBO Sunset', cat: 'Iconic Sights', costUSD: 0, notes: 'Grab pizza or ice cream beneath the bridge.' }
      ]},
      { title: 'Central Park, Museums & Broadway', items: [
        { time: '09:00', title: 'Bagel with Lox & Central Park Walk', cat: 'Food & Dining', costUSD: 14, notes: 'Bethesda Fountain, Bow Bridge & Sheep Meadow.' },
        { time: '12:30', title: 'The Met Museum', cat: 'Culture & Museums', costUSD: 30, notes: 'World treasures across 5,000 years.' },
        { time: '16:30', title: 'High Line to Vessel & Chelsea', cat: 'Hidden Gems', costUSD: 0, notes: 'Golden hour stroll above the West Side.' },
        { time: '19:30', title: 'Broadway Show & Times Square Night Lights', cat: 'Nightlife & Entertainment', costUSD: 95, notes: 'Iconic NYC energy after curtain call.' }
      ]}
    ]
  },

  ES: {
    cityDefault: 'Barcelona & Madrid',
    tagline: 'Gaudí mosaics, late-night tapas plazas, Mediterranean beaches, and golden flamenco evenings.',
    transitCard: 'T-Casual (10-ride card) or Hola Barcelona pass for unlimited metro/bus/tram',
    tipping: 'Not expected — rounding up or leaving €1–€3 for great service is normal.',
    plug: 'Type C/F (230V)',
    emergency: '112',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Aerobús Express (BCN → Plaça Catalunya)', time: '35 min', costUSD: 7.5, note: 'Runs every 5–10 minutes with free Wi-Fi & luggage racks.' },
      { mode: 'Metro L9 Sud / R2 Nord Train', time: '30–40 min', costUSD: 5.5, note: 'Great if staying near Sants or Passeig de Gràcia.' },
      { mode: 'Taxi / Cabify / Uber', time: '25–40 min', costUSD: 38, note: 'Fixed airport pickup queues outside terminals.' }
    ],
    localTransport: ['Metro & trams', 'AVE / Iryo / Ouigo high-speed trains (Madrid↔BCN in 2h40m)', 'Cabify, FreeNow & Uber', 'Very walkable historic centers'],
    dishes: [
      { name: 'Paella Valenciana / Seafood Paella', local: 'Paella', emoji: '🥘', category: 'Main Course', spice: 'Mild', dietary: ['Seafood', 'Gluten-Free'], priceUSD: 19, desc: 'Saffron-infused bomba rice cooked in a wide flat pan with prized crispy bottom crust (socarrat).', ingredients: 'Bomba rice, saffron, paprika, seafood/chicken, green beans', where: 'Traditional beachfront spots away from La Rambla', tip: 'Spaniards eat paella at LUNCH (2–4 PM), never frozen reheated tourist trays!' },
      { name: 'Tapas & Patatas Bravas', local: 'Patatas Bravas', emoji: '🥔', category: 'Street Food', spice: 'Medium', dietary: ['Veg', 'Gluten-Free'], priceUSD: 6, desc: 'Crispy golden cubed potatoes drizzled with smoky spicy tomato brava sauce and garlicky aioli.', ingredients: 'Potatoes, smoked paprika, tomato, garlic aioli', where: 'El Xampanyet, Bar Mut, Mercado de San Miguel', tip: 'Hop between 2–3 tapas bars ordering just 1–2 small plates per stop.' },
      { name: 'Jamón Ibérico & Pan con Tomate', local: 'Pa amb tomàquet', emoji: '🥖', category: 'Street Food', spice: 'Mild', dietary: ['Non-Veg', 'Veg option'], priceUSD: 9, desc: 'Crusty bread rubbed with ripe tomato, garlic, olive oil, and topped with acorn-fed cured ham.', ingredients: 'Country bread, ripe tomato, sea salt, olive oil, jamón', where: 'La Boqueria side bars, local bodegas', tip: 'In Catalonia, almost every meal begins with pan con tomate.' },
      { name: 'Churros con Chocolate', local: 'Churros', emoji: '🍫', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 5, desc: 'Ridged crisp fried dough sticks dunked into thick, velvety dark hot chocolate.', ingredients: 'Flour, water, salt, dark chocolate, milk', where: 'Chocolatería San Ginés (Madrid), Granja Dulcinea (Barcelona)', tip: 'Enjoyed both for breakfast and after late-night outings!' }
    ],
    accommodations: [
      { name: 'Eixample Modernist Luxury', type: 'Luxury Hotel', neighborhood: 'Passeig de Gràcia', priceUSD: 320, rating: 4.9, amenities: ['Rooftop Pool', 'Breakfast', 'Central'], note: 'Views of Casa Batlló and tree-lined boulevards.' },
      { name: 'Boutique Terrace Hotel', type: 'Boutique Hotel', neighborhood: 'El Born / Gothic Quarter', priceUSD: 155, rating: 4.7, amenities: ['Free Wi-Fi', 'Central', 'Rooftop'], note: 'Steps from Picasso Museum and tapas alleys.' },
      { name: 'Modern City Hotel', type: 'Mid-Range', neighborhood: 'Eixample / Gràcia', priceUSD: 110, rating: 4.5, amenities: ['Metro Access', 'Free Wi-Fi', 'AC'], note: 'Quiet walkable neighborhoods loved by locals.' },
      { name: 'Toc Hostel / Generator', type: 'Budget / Hostel', neighborhood: 'Central', priceUSD: 38, rating: 4.6, amenities: ['Free Wi-Fi', 'Pool', 'Social Bar'], note: 'Stylish bunks and lively evening hangouts.' }
    ],
    thingsToDo: [
      { title: 'Sagrada Família Interior Visit', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 29, time: 'Morning', tip: 'Afternoon sunlight pours rainbow hues through the stained glass — book weeks ahead!' },
      { title: 'Park Güell Morning Entry', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 12, time: 'Morning', tip: 'Mosaic dragon stairway and sweeping sea panorama.' },
      { title: 'Gothic Quarter & El Born Evening Walk', cat: 'Hidden Gems', duration: '2.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Stop at Plaça del Rei and hidden courtyards.' },
      { title: 'Live Flamenco Performance', cat: 'Nightlife & Entertainment', duration: '1.5 hrs', priceUSD: 38, time: 'Evening', tip: 'Book intimate tablaos like Palau Dalmases or Corral de la Morería.' },
      { title: 'Barceloneta Beach & Sunset Catamaran', cat: 'Outdoor & Adventure', duration: '2.5 hrs', priceUSD: 24, time: 'Evening', tip: 'Relax along the boardwalk before late Spanish dinner at 9 PM.' }
    ],
    sampleDays: [
      { title: 'Gaudí Icons & Tapas Night', items: [
        { time: '09:00', title: 'Sagrada Família', cat: 'Iconic Sights', costUSD: 29, notes: 'Book first timed slot or golden-hour afternoon.' },
        { time: '12:30', title: 'Passeig de Gràcia & Casa Batlló', cat: 'Culture & Museums', costUSD: 30, notes: 'Modernist masterpieces along one boulevard.' },
        { time: '14:30', title: 'Seafood Paella Lunch', cat: 'Food & Dining', costUSD: 22, notes: 'Traditional Spanish midday feast.' },
        { time: '18:30', title: 'Park Güell & Gràcia Tapas Crawl', cat: 'Food & Dining', costUSD: 24, notes: 'Patatas bravas, croquetas, and vermouth.' }
      ]}
    ]
  },

  GB: {
    cityDefault: 'London',
    tagline: 'Royal parks, world-free museums, historic pubs, West End theatre, and multicultural food markets.',
    transitCard: 'Contactless bank card / Apple Pay works on Tube, buses & Elizabeth Line (daily fare cap!)',
    tipping: 'Restaurants often add 12.5% optional service charge; no extra tip needed if included.',
    plug: 'Type G (230V)',
    emergency: '999 / 112',
    driveSide: 'Left',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Elizabeth Line (LHR → Central London)', time: '30–40 min', costUSD: 17, note: 'Spacious, AC, super convenient across Paddington & Liverpool St.' },
      { mode: 'Piccadilly Line Tube (LHR)', time: '50–60 min', costUSD: 7, note: 'Most budget-friendly rail option.' },
      { mode: 'Heathrow Express', time: '15 min', costUSD: 32, note: 'Fastest link to Paddington — book 30+ days ahead for cheaper fares.' }
    ],
    localTransport: ['London Underground (Tube)', 'Iconic Red Double-Decker Buses (capped daily)', 'Thames Clipper river buses', 'Uber / Bolt / Black Cabs'],
    dishes: [
      { name: 'Fish & Chips with Mushy Peas', local: 'Chippy Classic', emoji: '🐟', category: 'Main Course', spice: 'Mild', dietary: ['Seafood'], priceUSD: 16, desc: 'Flaky North Sea cod in crisp beer batter alongside thick-cut chips, malt vinegar, and tartar sauce.', ingredients: 'Cod or haddock, ale batter, potatoes, malt vinegar, peas', where: 'Poppies, Golden Union, The Fryer\'s Delight', tip: 'Always shake salt & malt vinegar generously while piping hot!' },
      { name: 'Sunday Roast & Yorkshire Pudding', local: 'Pub Classic', emoji: '🥩', category: 'Main Course', spice: 'Mild', dietary: ['Veg option'], priceUSD: 22, desc: 'Roast meat or nut roast, fluffy giant Yorkshire pudding, crisp duck-fat potatoes, and glossy gravy.', ingredients: 'Beef/lamb/chicken, Yorkshire pudding, gravy, parsnips', where: 'Traditional cozy pubs (book Sunday tables early!)', tip: 'Pair with a sticky toffee pudding for dessert.' },
      { name: 'Full English Breakfast', local: 'Fry-Up', emoji: '🍳', category: 'Breakfast', spice: 'Mild', dietary: ['Veg option'], priceUSD: 13, desc: 'Eggs, toast, baked beans, roasted tomatoes, mushrooms, hash browns, and sausages.', ingredients: 'Eggs, baked beans, mushrooms, sourdough toast, tomato', where: 'Regency Café, Dishoom (for Bombay twist!)', tip: 'Pair with strong builder\'s tea with a splash of milk.' },
      { name: 'Borough Market Street Eats & Scotch Egg', local: 'Market Feast', emoji: '🥪', category: 'Street Food', spice: 'Mild', dietary: ['Customizable'], priceUSD: 11, desc: 'Salt-beef bagels, crispy-coated soft-yolk Scotch eggs, raclette potatoes, and fresh strawberries.', ingredients: 'Artisan cheeses, sourdough, pastries, global curries', where: 'Borough Market, Maltby Street Market, Brick Lane', tip: 'Go on weekday mornings for short lines.' }
    ],
    accommodations: [
      { name: 'Mayfair / Covent Garden Luxury', type: 'Luxury Hotel', neighborhood: 'West End', priceUSD: 410, rating: 4.9, amenities: ['Afternoon Tea', 'Spa', 'Central'], note: 'Quintessential Georgian townhouses & butler service.' },
      { name: 'Shoreditch / Soho Boutique', type: 'Boutique Hotel', neighborhood: 'East / Central London', priceUSD: 195, rating: 4.7, amenities: ['Free Wi-Fi', 'Bar', 'Metro Access'], note: 'Design-led rooms near markets & nightlife.' },
      { name: 'Southwark / Paddington Mid-Range', type: 'Mid-Range', neighborhood: 'Zone 1–2', priceUSD: 140, rating: 4.4, amenities: ['Metro Access', 'Free Wi-Fi', 'Breakfast'], note: 'Quick Tube links to every attraction.' },
      { name: 'Wombat\'s / Generator Hostel', type: 'Budget / Hostel', neighborhood: 'Tower Bridge / King\'s Cross', priceUSD: 44, rating: 4.6, amenities: ['Free Wi-Fi', 'Social Bar', 'Kitchen'], note: 'Clean, friendly, and unbeatable central value.' }
    ],
    thingsToDo: [
      { title: 'British Museum & National Gallery (FREE)', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 0, time: 'Morning', tip: 'Nearly all major national museums in London are 100% free!' },
      { title: 'Tower of London & Tower Bridge', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 42, time: 'Morning', tip: 'Head straight to the Crown Jewels before lines swell.' },
      { title: 'Sky Garden Free Skyline View', cat: 'Hidden Gems', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Book free tickets 3 weeks in advance at skygarden.london.' },
      { title: 'West End Theatre Show', cat: 'Nightlife & Entertainment', duration: '2.5 hrs', priceUSD: 68, time: 'Evening', tip: 'Try TodayTix rush tickets at 10 AM for cheap front-row seats.' },
      { title: 'Borough Market & South Bank Walk', cat: 'Shopping & Markets', duration: '2.5 hrs', priceUSD: 18, time: 'Afternoon', tip: 'Stroll past Shakespeare\'s Globe and Tate Modern.' }
    ],
    sampleDays: [
      { title: 'Royal London & West End', items: [
        { time: '09:30', title: 'Buckingham Palace & St James\'s Park', cat: 'Iconic Sights', costUSD: 0, notes: 'Check Changing of the Guard days (usually Mon/Wed/Fri/Sun).' },
        { time: '12:00', title: 'Big Ben, Westminster Abbey & South Bank', cat: 'Iconic Sights', costUSD: 0, notes: 'Cross Westminster Bridge for iconic views.' },
        { time: '13:30', title: 'Borough Market Lunch Feast', cat: 'Food & Dining', costUSD: 16, notes: 'Explore artisan food stalls beneath railway arches.' },
        { time: '19:30', title: 'Covent Garden & West End Musical', cat: 'Nightlife & Entertainment', costUSD: 68, notes: 'World-class theatre night!' }
      ]}
    ]
  },

  CH: {
    cityDefault: 'Interlaken, Lucerne & Zermatt',
    tagline: 'Emerald glacial lakes, jaw-dropping alpine peaks, panoramic trains, and molten cheese fondue.',
    transitCard: 'Swiss Half Fare Card or Swiss Travel Pass (includes scenic trains, boats & most museums!)',
    tipping: 'Service is included; round up bills to the nearest 5 CHF or 5–10% for great hospitality.',
    plug: 'Type J (230V)',
    emergency: '112 / 117',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'SBB Direct Airport Train (ZRH → City)', time: '12 min', costUSD: 8, note: 'Seamless — train station sits directly beneath arrivals.' },
      { mode: 'InterCity Train to Lucerne / Interlaken', time: '45–120 min', costUSD: 32, note: 'Download SBB Mobile app for live platforms & tickets.' }
    ],
    localTransport: ['SBB Swiss Federal Railways (clockwork punctuality)', 'GoldenPass / Glacier Express panoramic routes', 'Lake Brienz & Lake Lucerne steamers', 'Alpine cable cars & funiculars'],
    dishes: [
      { name: 'Cheese Fondue (Moitié-Moitié)', local: 'Fondue', emoji: '🧀', category: 'Main Course', spice: 'Mild', dietary: ['Veg'], priceUSD: 30, desc: 'Bubbling cauldron of melted Gruyère and Vacherin cheese with white wine and garlic for dipping crusty bread.', ingredients: 'Gruyère, Vacherin, garlic, nutmeg, rustic bread', where: 'Alpine chalets in Zermatt, Gruyères, and Lucerne', tip: 'Tradition says whoever drops their bread into the pot buys the next round!' },
      { name: 'Rösti', local: 'Rösti', emoji: '🥔', category: 'Main Course', spice: 'Mild', dietary: ['Veg option', 'Gluten-Free'], priceUSD: 22, desc: 'Golden butter-crisped grated potato skillet topped with mountain cheese, fried egg, or mushrooms.', ingredients: 'Waxy potatoes, alpine butter, Gruyère, herbs', where: 'Mountain huts after a morning hike', tip: 'One of the best high-value filling lunches in Switzerland!' },
      { name: 'Swiss Artisan Chocolate & Raclette', local: 'Raclette', emoji: '🍫', category: 'Dessert', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 10, desc: 'Silky single-origin alpine milk chocolates, pralines, and scraped melted Raclette over baby potatoes.', ingredients: 'Alpine milk, cacao, hazelnuts, aged Raclette', where: 'Läderach, Lindt Home of Chocolate, village markets', tip: 'Shop Coop / Migros supermarkets for picnic lunches by lakes — saves a fortune!' }
    ],
    accommodations: [
      { name: 'Matterhorn View Alpine Chalet', type: 'Luxury Hotel', neighborhood: 'Zermatt / Grindelwald', priceUSD: 460, rating: 4.9, amenities: ['Mountain View', 'Spa', 'Breakfast'], note: 'Private balcony overlooking snow-draped peaks.' },
      { name: 'Lakeside Boutique Hotel', type: 'Boutique Hotel', neighborhood: 'Lucerne / Thun', priceUSD: 240, rating: 4.7, amenities: ['Scenic Views', 'Breakfast', 'Free Wi-Fi'], note: 'Includes free regional bus pass in most towns.' },
      { name: 'Swiss Mountain Hostel', type: 'Budget / Hostel', neighborhood: 'Interlaken / Lauterbrunnen', priceUSD: 68, rating: 4.7, amenities: ['Kitchen', 'Free Wi-Fi', 'Mountain Views'], note: 'Cooking dinner saves huge money in Switzerland.' }
    ],
    thingsToDo: [
      { title: 'Jungfraujoch or Schilthorn Cableway', cat: 'Iconic Sights', duration: '5 hrs', priceUSD: 115, time: 'Morning', tip: 'Check live summit webcams before paying for the mountain pass!' },
      { title: 'Lauterbrunnen Valley of 72 Waterfalls', cat: 'Outdoor & Adventure', duration: '3 hrs', priceUSD: 0, time: 'Morning', tip: 'Walk the flat fairytale valley floor beside Staubbach Falls.' },
      { title: 'Lake Brienz or Lucerne Ferry Cruise', cat: 'Outdoor & Adventure', duration: '2 hrs', priceUSD: 28, time: 'Afternoon', tip: 'Included free with the Swiss Travel Pass!' },
      { title: 'Zermatt Gornergrat Matterhorn Sunrise', cat: 'Iconic Sights', duration: '4 hrs', priceUSD: 95, time: 'Morning', tip: 'Hike down past Riffelsee lake for iconic mirror reflections.' },
      { title: 'Lindt Home of Chocolate (Zurich)', cat: 'Culture & Museums', duration: '2 hrs', priceUSD: 20, time: 'Afternoon', tip: 'Book well ahead — includes unlimited tasting fountains!' }
    ],
    sampleDays: [
      { title: 'Lauterbrunnen & Interlaken Lakes', items: [
        { time: '09:00', title: 'Lauterbrunnen Waterfall Trail', cat: 'Outdoor & Adventure', costUSD: 0, notes: 'Easy scenic walk beneath towering cliffs.' },
        { time: '12:30', title: 'Lakeside Supermarket Picnic / Rösti', cat: 'Food & Dining', costUSD: 18, notes: 'Coop sandwiches + alpine views.' },
        { time: '15:00', title: 'Lake Brienz Turquoise Ferry', cat: 'Iconic Sights', costUSD: 28, notes: 'Hop off at Iseltwald pier.' },
        { time: '19:00', title: 'Cheese Fondue Dinner in Old Interlaken', cat: 'Food & Dining', costUSD: 34, notes: 'Classic cozy mountain evening.' }
      ]}
    ]
  },

  SG: {
    cityDefault: 'Singapore',
    tagline: 'Supertree gardens, world-famous hawker centers, rooftop pools, and spotless futuristic transit.',
    transitCard: 'SimplyGo — tap any contactless credit/debit card directly on MRT & buses',
    tipping: 'No tipping expected (hotels/restaurants add 10% service charge + 9% GST).',
    plug: 'Type G (230V)',
    emergency: '999 (Police) · 995 (Ambulance)',
    driveSide: 'Left',
    waterSafe: true,
    airportTransfers: [
      { mode: 'MRT Train (Changi → City Center)', time: '35 min', costUSD: 1.8, note: 'Spotless, air-conditioned, ultra affordable.' },
      { mode: 'Grab / Gojek / TADA', time: '25 min', costUSD: 18, note: 'Direct door-to-door comfort.' }
    ],
    localTransport: ['MRT Subway (reaches almost everywhere)', 'Public buses', 'Grab / Gojek', 'Sentosa Express monorail'],
    dishes: [
      { name: 'Hainanese Chicken Rice', local: '海南鸡饭', emoji: '🍗', category: 'Main Course', spice: 'Mild', dietary: ['Gluten-Free option', 'Halal stalls exist'], priceUSD: 4, desc: 'Silky poached chicken over fragrant pandan-ginger rice served with zesty chili, ginger, and dark soy.', ingredients: 'Chicken, jasmine rice, pandan, ginger, garlic, chili', where: 'Tian Tian (Maxwell Food Centre), Boon Tong Kee', tip: 'Look for the longest lunchtime queue of office locals!' },
      { name: 'Chilli Crab & Fried Mantou', local: '辣椒螃蟹', emoji: '🦀', category: 'Main Course', spice: 'Medium', dietary: ['Seafood'], priceUSD: 32, desc: 'Whole mud crab glossy in tangy, sweet-spicy tomato-egg gravy mopped up with crispy golden buns.', ingredients: 'Mud crab, chili, tomato, egg ribbon, mantou buns', where: 'Jumbo Seafood, Newton Food Centre, East Coast Lagoon', tip: 'Wear the plastic bib proudly and dig in with both hands!' },
      { name: 'Laksa', local: '叻沙', emoji: '🍜', category: 'Main Course', spice: 'Spicy', dietary: ['Seafood'], priceUSD: 4.5, desc: 'Rich coconut curry noodle soup packed with prawns, fish cake, tofu puffs, and aromatic laksa leaves.', ingredients: 'Rice vermicelli, coconut milk, dried shrimp, laksa leaf', where: '328 Katong Laksa, Old Airport Road Hawker Centre', tip: 'Cut noodles short and eat Katong-style using only a soup spoon.' },
      { name: 'Kaya Toast & Kopi', local: '咖椰吐司', emoji: '🥪', category: 'Breakfast', spice: 'Mild', dietary: ['Veg'], priceUSD: 3.5, desc: 'Charcoal-toasted thin bread spread with fragrant coconut-pandan jam and cold butter alongside soft-boiled eggs.', ingredients: 'Kaya jam, butter, toast, soft-boiled eggs, white pepper, dark soy', where: 'Ya Kun Kaya Toast, Heap Seng Leong', tip: 'Dip your toast directly into the peppered soy-sauce eggs!' }
    ],
    accommodations: [
      { name: 'Marina Bay / Fullerton Luxury', type: 'Luxury Hotel', neighborhood: 'Marina Bay', priceUSD: 460, rating: 4.9, amenities: ['Infinity Pool', 'Skyline Views', 'Metro Access'], note: 'Iconic architecture overlooking the bay light show.' },
      { name: 'Kampong Glam / Chinatown Boutique', type: 'Boutique Hotel', neighborhood: 'Bugis / Duxton', priceUSD: 145, rating: 4.7, amenities: ['Free Wi-Fi', 'Central', 'Heritage Shophouse'], note: 'Vibrant cafes and colorful Peranakan shophouses.' },
      { name: 'Pod / Capsule Design Hostel', type: 'Budget / Hostel', neighborhood: 'Chinatown / Lavender', priceUSD: 42, rating: 4.6, amenities: ['AC', 'Free Wi-Fi', 'Metro Access'], note: 'Privacy-curtained pods spotless and safe.' }
    ],
    thingsToDo: [
      { title: 'Gardens by the Bay & Cloud Forest', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 28, time: 'Afternoon', tip: 'Stay for the FREE Garden Rhapsody light show at 7:45 PM or 8:45 PM!' },
      { title: 'Jewel Changi Rain Vortex', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Plan extra time before your return flight to see the indoor waterfall.' },
      { title: 'Hawker Centre Food Trail (Maxwell / Lau Pa Sat)', cat: 'Culture & Museums', duration: '2 hrs', priceUSD: 12, time: 'Evening', tip: 'Grab satay on Boon Tat Street after 7 PM when the road closes to cars.' },
      { title: 'Sentosa Island & Universal / Beaches', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 45, time: 'Morning', tip: 'Walk the scenic Sentosa Boardwalk in for free!' }
    ],
    sampleDays: [
      { title: 'Futuristic Bay & Hawker Legends', items: [
        { time: '09:00', title: 'Kaya Toast Breakfast & Chinatown Temples', cat: 'Food & Dining', costUSD: 6, notes: 'Buddha Tooth Relic Temple & colorful murals.' },
        { time: '12:30', title: 'Maxwell Food Centre Chicken Rice', cat: 'Food & Dining', costUSD: 5, notes: 'Michelin Bib Gourmand hawker feast.' },
        { time: '15:30', title: 'Cloud Forest & Flower Dome', cat: 'Iconic Sights', costUSD: 28, notes: 'Misty indoor waterfall garden.' },
        { time: '19:45', title: 'Supertree Light Show & Lau Pa Sat Satay', cat: 'Nightlife & Entertainment', costUSD: 16, notes: 'Spectacular free music-and-light spectacle.' }
      ]}
    ]
  },

  AE: {
    cityDefault: 'Dubai & Abu Dhabi',
    tagline: 'Record-breaking towers, golden desert dunes, vibrant souks, and Arabian hospitality.',
    transitCard: 'Nol Card (Silver/Gold) for Dubai Metro, tram, and public buses',
    tipping: '10% at restaurants if no service charge; round up fares for taxis.',
    plug: 'Type G (230V)',
    emergency: '999 (Police) · 998 (Ambulance)',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Dubai Metro Red Line (DXB → Downtown)', time: '25 min', costUSD: 2, note: 'Fast, ultra-clean, direct to Burj Khalifa / Dubai Mall.' },
      { mode: 'Official RTA Taxi / Careem / Uber', time: '20–30 min', costUSD: 18, note: 'Careem offers reliable metered city taxis & private cars.' }
    ],
    localTransport: ['Dubai Metro (driverless, Gold class cabin available)', 'Traditional Abra wooden boat across Dubai Creek ($0.30)', 'Careem / Uber', 'Intercity bus or shuttle to Abu Dhabi'],
    dishes: [
      { name: 'Levantine Shawarma & Manakish', local: 'شاورما', emoji: '🌯', category: 'Street Food', spice: 'Mild', dietary: ['Halal', 'Veg options'], priceUSD: 3.5, desc: 'Shaved spiced chicken or beef wrapped in warm saj flatbread with garlic toum and pickles.', ingredients: 'Flatbread, spiced meat, toum garlic sauce, pickles, fries', where: 'Al Mallah, Automatic, Old Dubai cafeterias', tip: 'Order with a fresh cold avocado-honey or mango juice!' },
      { name: 'Al Harees & Machboos', local: 'مجبوس', emoji: '🍛', category: 'Main Course', spice: 'Mild', dietary: ['Halal', 'Gluten-Free'], priceUSD: 12, desc: 'Fragrant Emirati saffron-loomi (dried lime) spiced rice with tender slow-cooked lamb or chicken.', ingredients: 'Basmati rice, dried lime, saffron, cardamom, lamb', where: 'Arabian Tea House (Al Fahidi), SMCCU cultural lunch', tip: 'Try Emirati luqaimat (warm date-syrup dumplings) right after.' },
      { name: 'Kunafa (Knafeh)', local: 'كنافة', emoji: '🧀', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 6, desc: 'Crisp buttered golden pastry threads over stretchy warm sweet cheese soaked in orange-blossom syrup.', ingredients: 'Kataifi pastry, akkawi cheese, pistachios, sugar syrup', where: 'Feras Sweets, Al Samadi', tip: 'Always eat hot straight off the round copper tray!' }
    ],
    accommodations: [
      { name: 'Downtown / Marina Luxury Tower', type: 'Luxury Hotel', neighborhood: 'Downtown Dubai / JBR', priceUSD: 340, rating: 4.9, amenities: ['Pool', 'Burj Views', 'Breakfast'], note: 'Direct access to fountains, beach clubs & skyline lounges.' },
      { name: 'Al Fahidi Heritage Boutique', type: 'Boutique Hotel', neighborhood: 'Old Dubai / Al Seef', priceUSD: 115, rating: 4.7, amenities: ['Central', 'Breakfast', 'Cultural Views'], note: 'Wind-tower courtyard charm beside Dubai Creek.' },
      { name: 'Modern Metro Hotel', type: 'Mid-Range', neighborhood: 'Al Barsha / Business Bay', priceUSD: 78, rating: 4.5, amenities: ['Pool', 'Metro Access', 'Free Wi-Fi'], note: 'Best value near Mall of the Emirates & metro.' }
    ],
    thingsToDo: [
      { title: 'Burj Khalifa At The Top & Fountain Show', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 48, time: 'Evening', tip: 'The dancing fountain show runs free every 30 min from 6 PM.' },
      { title: 'Evening Red-Dune Desert Safari & BBQ', cat: 'Outdoor & Adventure', duration: '6 hrs', priceUSD: 45, time: 'Afternoon', tip: 'Includes dune bashing, sandboarding, camel ride & sunset.' },
      { title: 'Old Dubai Creek Abra & Gold/Spice Souks', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 2, time: 'Morning', tip: 'Just 1 AED across the historic creek — pure atmosphere.' },
      { title: 'Sheikh Zayed Grand Mosque (Abu Dhabi)', cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: 25, time: 'Morning', tip: 'One of the most breathtaking buildings on Earth; free entry with pre-registration.' }
    ],
    sampleDays: [
      { title: 'Old Dubai Charm to Skyline Magic', items: [
        { time: '09:30', title: 'Al Fahidi District & 1-AED Abra Boat', cat: 'Culture & Museums', costUSD: 3, notes: 'Arabian Tea House brunch & spice souks.' },
        { time: '14:00', title: 'Museum of the Future / Dubai Frame', cat: 'Iconic Sights', costUSD: 40, notes: 'Pre-book Museum of the Future weeks early.' },
        { time: '17:30', title: 'Burj Khalifa & Evening Fountain Show', cat: 'Iconic Sights', costUSD: 48, notes: 'Dinner overlooking the illuminated towers.' }
      ]}
    ]
  },

  EG: {
    cityDefault: 'Cairo & Luxor',
    tagline: '4,500-year-old pyramids, serene Nile felucca sails, golden tombs, and vibrant spice bazaars.',
    transitCard: 'Metro tokens / Uber & Careem (much smoother than negotiating street taxis)',
    tipping: 'Small tips (baksheesh) are customary — 10% at restaurants and small bills for helpers.',
    plug: 'Type C/F (220V)',
    emergency: '122 (Police) · 126 (Tourist Police)',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Uber / Careem from CAI', time: '35–60 min', costUSD: 9, note: 'Clear fixed app pricing — avoid unofficial terminal touts.' }
    ],
    localTransport: ['Uber & Careem in Cairo/Alexandria', 'Sleeper trains / domestic flights Cairo↔Luxor↔Aswan', 'Felucca sailboats on the Nile'],
    dishes: [
      { name: 'Koshari', local: 'كشري', emoji: '🍲', category: 'Main Course', spice: 'Medium', dietary: ['Vegan'], priceUSD: 1.5, desc: 'Egypt\'s national comfort bowl: rice, lentils, macaroni, chickpeas, spiced tomato sauce, garlic vinegar & crispy onions.', ingredients: 'Brown lentils, rice, pasta, chickpeas, fried shallots, tomato sauce', where: 'Abou Tarek or Koshari El Tahrir (Cairo)', tip: 'Add the lemony garlic daqqa freely, go easy on the fiery red shatta!' },
      { name: 'Ful Medames & Ta\'ameya', local: 'فول وطعمية', emoji: '🧆', category: 'Breakfast', spice: 'Mild', dietary: ['Vegan'], priceUSD: 1.5, desc: 'Slow-simmered fava beans with olive oil & cumin alongside crisp herb-green Egyptian falafel in warm baladi bread.', ingredients: 'Fava beans, parsley, cilantro, sesame, tahini, cumin', where: 'Felfela or neighborhood morning carts', tip: 'Egyptian falafel uses fava beans instead of chickpeas — vibrant green inside!' },
      { name: 'Umm Ali', local: 'أم علي', emoji: '🍮', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 3, desc: 'Warm flaky pastry baked in sweet milk, cream, roasted nuts, coconut, and cinnamon.', ingredients: 'Puff pastry, milk, cream, pistachios, raisins', where: 'Traditional cafes overlooking the Nile', tip: 'Pair with mint tea after a sunset sail.' }
    ],
    accommodations: [
      { name: 'Pyramid-View Luxury Hotel', type: 'Luxury Hotel', neighborhood: 'Giza Plateau', priceUSD: 240, rating: 4.9, amenities: ['Pool', 'Pyramids View', 'Breakfast'], note: 'Sip morning coffee staring straight at the Great Pyramid.' },
      { name: 'Zamalek / Nile Boutique Stay', type: 'Boutique Hotel', neighborhood: 'Zamalek Island', priceUSD: 95, rating: 4.6, amenities: ['Free Wi-Fi', 'Breakfast', 'Central'], note: 'Leafy, walkable island oasis with art galleries.' },
      { name: 'Giza Rooftop Guesthouse', type: 'Mid-Range', neighborhood: 'Nazlet El Semman', priceUSD: 42, rating: 4.6, amenities: ['Pyramid Rooftop', 'Breakfast', 'Free Wi-Fi'], note: 'Unbeatable views directly facing the Sphinx.' }
    ],
    thingsToDo: [
      { title: 'Great Pyramids of Giza & Sphinx', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 18, time: 'Morning', tip: 'Arrive at opening (8 AM) and ignore unsolicited "ticket checks."' },
      { title: 'Grand Egyptian Museum (GEM)', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 25, time: 'Afternoon', tip: 'Air-conditioned masterpiece housing Tutankhamun\'s treasures.' },
      { title: 'Khan el-Khalili Bazaar & Mint Tea', cat: 'Shopping & Markets', duration: '2 hrs', priceUSD: 5, time: 'Evening', tip: 'Stop at historic El Fishawy cafe glowing with brass lanterns.' },
      { title: 'Luxor Hot-Air Balloon & Valley of Kings', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 85, time: 'Morning', tip: 'Floating silently over ancient temples at sunrise is unforgettable.' }
    ],
    sampleDays: [
      { title: 'Pyramids, Museum & Lantern Bazaars', items: [
        { time: '08:00', title: 'Great Pyramids of Giza & Panoramic Point', cat: 'Iconic Sights', costUSD: 18, notes: 'Morning light beats the afternoon haze.' },
        { time: '12:30', title: 'Koshari Lunch Feast', cat: 'Food & Dining', costUSD: 4, notes: 'Crispy onions, chickpeas, and garlic vinegar.' },
        { time: '14:30', title: 'Grand Egyptian Museum', cat: 'Culture & Museums', costUSD: 25, notes: 'World-class ancient artifacts.' },
        { time: '18:30', title: 'Khan el-Khalili Bazaar & El Fishawy Tea', cat: 'Shopping & Markets', costUSD: 6, notes: 'Bargain politely for spices, brassware & scarves.' }
      ]}
    ]
  },

  GR: {
    cityDefault: 'Athens & Santorini',
    tagline: 'Marble temples, cobalt domes above volcanic calderas, olive groves, and warm seaside tavernas.',
    transitCard: 'ATH.ENA ticket/card for Athens Metro, trams & buses (includes express airport options)',
    tipping: 'Round up or leave 5–10% in cash for warm taverna hospitality.',
    plug: 'Type C/F (230V)',
    emergency: '112',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Athens Metro Line 3 (ATH → Syntagma)', time: '40 min', costUSD: 10, note: 'Direct train into the heart of Athens.' },
      { mode: 'X95 Express Airport Bus', time: '55 min', costUSD: 6, note: 'Operates 24/7 right to Syntagma Square.' }
    ],
    localTransport: ['Athens Metro', 'Blue Star & SeaJets ferries connecting islands', 'KTel island buses', 'FREE NOW / Uber Taxi'],
    dishes: [
      { name: 'Pork/Chicken Gyros & Tzatziki', local: 'Γύρος', emoji: '🥙', category: 'Street Food', spice: 'Mild', dietary: ['Veg option (halloumi/falafel)'], priceUSD: 4.5, desc: 'Warm grilled pita packed with rotisserie meat, crispy fries, ripe tomatoes, red onion, and cool cucumber-yogurt tzatziki.', ingredients: 'Pita, meat, tzatziki, tomato, onion, paprika fries', where: 'O Kostas, Thanasis, corner grill shops', tip: 'Yes — authentic Greek gyros always comes with fries tucked inside!' },
      { name: 'Moussaka', local: 'Μουσακάς', emoji: '🍲', category: 'Main Course', spice: 'Mild', dietary: ['Veg option'], priceUSD: 14, desc: 'Layered roasted eggplant, spiced ragù, and golden baked nutmeg béchamel.', ingredients: 'Eggplant, potato, cinnamon-spiced sauce, béchamel', where: 'Family tavernas in Plaka or Psyrri', tip: 'Pair with a crisp Greek Village Salad crowned by a slab of feta.' },
      { name: 'Loukoumades', local: 'Λουκουμάδες', emoji: '🍩', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 5, desc: 'Fluffy bite-sized golden honey doughnuts showered with cinnamon and crushed walnuts.', ingredients: 'Fried dough, thyme honey, cinnamon, walnuts', where: 'Lukumades (Monastiraki), coastal bakeries', tip: 'Try half classic honey-walnut and half dark chocolate.' }
    ],
    accommodations: [
      { name: 'Caldera Cliff Cave Suite', type: 'Luxury Hotel', neighborhood: 'Oia / Imerovigli', priceUSD: 380, rating: 4.9, amenities: ['Plunge Pool', 'Sunset Views', 'Breakfast'], note: 'Private terrace gazing over the Aegean caldera.' },
      { name: 'Acropolis-View Boutique Hotel', type: 'Boutique Hotel', neighborhood: 'Plaka / Koukaki', priceUSD: 145, rating: 4.7, amenities: ['Rooftop', 'Breakfast', 'Central'], note: 'Walk to Parthenon & tavernas in minutes.' },
      { name: 'Modern Island Guesthouse', type: 'Mid-Range', neighborhood: 'Fira / Monastiraki', priceUSD: 85, rating: 4.5, amenities: ['Free Wi-Fi', 'Central', 'AC'], note: 'Bright whitewashed comfort at smart prices.' }
    ],
    thingsToDo: [
      { title: 'Acropolis & Parthenon at Opening', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 22, time: 'Morning', tip: 'Enter at 8 AM via South Slope to skip heat & cruise crowds.' },
      { title: 'Plaka & Anafiotika Hidden Village', cat: 'Hidden Gems', duration: '1.5 hrs', priceUSD: 0, time: 'Afternoon', tip: 'A secret Cycladic island village tucked below the Acropolis!' },
      { title: 'Fira to Oia Caldera Cliff Hike', cat: 'Outdoor & Adventure', duration: '3.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Arguably Europe\'s most scenic coastal walk.' },
      { title: 'Catamaran Sunset Sail Around Caldera', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 85, time: 'Afternoon', tip: 'Swim in volcanic hot springs with fresh BBQ on deck.' }
    ],
    sampleDays: [
      { title: 'Ancient Athens & Sunset Rooftops', items: [
        { time: '08:00', title: 'Acropolis & Acropolis Museum', cat: 'Iconic Sights', costUSD: 32, notes: 'Beat heat & tour buses.' },
        { time: '12:30', title: 'Gyros, Greek Salad & Loukoumades', cat: 'Food & Dining', costUSD: 14, notes: 'Monastiraki Square.' },
        { time: '15:30', title: 'Anafiotika & Ancient Agora Walk', cat: 'Hidden Gems', costUSD: 10, notes: 'Whitewashed alleys & blooming bougainvillea.' },
        { time: '19:30', title: 'Rooftop Dinner Facing Lit Parthenon', cat: 'Food & Dining', costUSD: 28, notes: 'Unforgettable magic at dusk.' }
      ]}
    ]
  },

  VN: {
    cityDefault: 'Hanoi, Ha Long & Hoi An',
    tagline: 'Emerald limestone bays, lantern-lit riverside towns, rich egg coffee, and vibrant street bowls.',
    transitCard: 'Grab app for cars/bikes + sleeper buses or domestic flights between North, Central & South',
    tipping: 'Not required for street food; rounding up or 10% for tour guides & nice restaurants is appreciated.',
    plug: 'Type A/C/G (220V)',
    emergency: '113 (Police) · 115 (Ambulance)',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Express Bus 86 (HAN → Old Quarter)', time: '50 min', costUSD: 2, note: 'Bright orange AC bus right into central Hanoi.' },
      { mode: 'Grab Car', time: '40 min', costUSD: 12, note: 'Fixed upfront price — avoid unmarked touts.' }
    ],
    localTransport: ['Grab bike & Grab car (incredibly affordable)', 'Reunification Express scenic rail', 'Overnight VIP cabin buses', 'Bicycles in Hoi An'],
    dishes: [
      { name: 'Phở Bò / Phở Gà', local: 'Phở', emoji: '🍜', category: 'Breakfast', spice: 'Mild', dietary: ['Gluten-Free', 'Veg options'], priceUSD: 2.5, desc: 'Crystal-clear star-anise & charred-ginger broth poured over silky rice noodles, herbs, and lime.', ingredients: 'Rice noodles, star anise, cinnamon, ginger, Thai basil, lime', where: 'Phở Gia Truyền (Hanoi), Phở Lệ (Saigon)', tip: 'Snip in fresh herbs and dunk crispy fried dough sticks (quẩy).' },
      { name: 'Bánh Mì', local: 'Bánh mì', emoji: '🥖', category: 'Street Food', spice: 'Mild', dietary: ['Veg option'], priceUSD: 1.5, desc: 'Feather-light crackling baguette packed with pickled carrots, cucumber, cilantro, savory fillings, and chili.', ingredients: 'Crisp baguette, pickled daikon, cilantro, chili, pâté', where: 'Bánh Mì Phượng (Hoi An), Bánh Mì 25 (Hanoi)', tip: 'The finest sub-$2 sandwich on the planet.' },
      { name: 'Vietnamese Egg Coffee', local: 'Cà phê trứng', emoji: '☕', category: 'Beverage', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 1.8, desc: 'Bold dark robusta espresso crowned by a cloud of whipped sweet egg-yolk custard.', ingredients: 'Robusta coffee, egg yolk, condensed milk, vanilla', where: 'Café Giảng (Hanoi birthplace, est. 1946)', tip: 'Tastes just like liquid tiramisu!' }
    ],
    accommodations: [
      { name: 'Hoi An Riverside Boutique Villa', type: 'Boutique Hotel', neighborhood: 'Old Quarter / An Bang', priceUSD: 68, rating: 4.8, amenities: ['Pool', 'Free Bicycles', 'Breakfast'], note: 'Warm yellow walls and tropical garden pools.' },
      { name: 'Old Quarter Heritage Hotel', type: 'Mid-Range', neighborhood: 'Hoan Kiem, Hanoi', priceUSD: 42, rating: 4.6, amenities: ['Breakfast', 'Central', 'Free Wi-Fi'], note: 'Walkable to street food & lakes.' },
      { name: 'Central Backpackers / Mad Monkey', type: 'Budget / Hostel', neighborhood: 'Old Quarter', priceUSD: 12, rating: 4.6, amenities: ['Free Wi-Fi', 'Tours', 'Social Bar'], note: 'Clean bunks and awesome Ha Long / Ha Giang tours.' }
    ],
    thingsToDo: [
      { title: 'Ha Long / Lan Ha Bay Overnight Cruise', cat: 'Day Trips & Excursions', duration: '24 hrs', priceUSD: 120, time: 'Morning', tip: 'Lan Ha Bay is quieter and just as dramatic as Ha Long!' },
      { title: 'Hoi An Ancient Town Lantern Evening', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 5, time: 'Evening', tip: 'Take a wooden rowboat beneath glowing silk lanterns.' },
      { title: 'Hanoi Train Street Coffee Stop', cat: 'Hidden Gems', duration: '1 hr', priceUSD: 3, time: 'Afternoon', tip: 'Verify train pass-through times and obey cafe safety lines.' },
      { title: 'Custom Tailoring in Hoi An', cat: 'Shopping & Markets', duration: '2 hrs', priceUSD: 75, time: 'Afternoon', tip: 'Suits, linen dresses & leather shoes tailored in 24–48 hrs.' }
    ],
    sampleDays: [
      { title: 'Old Quarter Bowls & Lantern Lakes', items: [
        { time: '08:00', title: 'Hoan Kiem Lake & Phở Breakfast', cat: 'Food & Dining', costUSD: 3, notes: 'Watch morning tai chi by the red bridge.' },
        { time: '11:00', title: 'Temple of Literature & Egg Coffee', cat: 'Culture & Museums', costUSD: 4, notes: 'Try Café Giảng tucked down a tiny alley.' },
        { time: '18:30', title: 'Bún Chả Dinner & Night Market', cat: 'Food & Dining', costUSD: 5, notes: 'Smoky grilled pork meatballs in warm dipping broth.' }
      ]}
    ]
  },

  ID: {
    cityDefault: 'Bali (Ubud & Uluwatu)',
    tagline: 'Emerald rice terraces, cliffside surf temples, volcanic sunrises, and tropical cafe culture.',
    transitCard: 'Gojek & Grab (scooters or cars) + private English-speaking driver (~$40–55/day)',
    tipping: '5–10% at nice cafes/spas; round up small local warung bills.',
    plug: 'Type C/F (230V)',
    emergency: '112',
    driveSide: 'Left',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Grab / Gojek Official Airport Booth', time: '35–75 min', costUSD: 14, note: 'Pre-booked driver or Grab lounge avoids haggling.' }
    ],
    localTransport: ['Private day driver for Ubud/East Bali loops', 'Gojek / Grab in Seminyak, Canggu & Ubud', 'Fast boats to Nusa Penida & Gili Islands'],
    dishes: [
      { name: 'Nasi Goreng & Satay', local: 'Nasi Goreng', emoji: '🍳', category: 'Main Course', spice: 'Medium', dietary: ['Halal', 'Veg option'], priceUSD: 3.5, desc: 'Smoky sweet-soy (kecap manis) fried rice topped with crispy shallots, prawn crackers, and a runny egg.', ingredients: 'Rice, kecap manis, shallots, garlic, chili, egg', where: 'Local warungs everywhere across Bali', tip: 'Pair with freshly blended dragonfruit or mango juice.' },
      { name: 'Nasi Campur', local: 'Nasi Campur Bali', emoji: '🍛', category: 'Main Course', spice: 'Medium', dietary: ['Veg option'], priceUSD: 4, desc: 'Colorful tasting plate of rice surrounded by miniature portions of sambal, tempeh, greens, and spiced meats.', ingredients: 'Rice, tempeh, lawar greens, sambal matah, satay', where: 'Warung Biah Biah (Ubud), Warung Varuna', tip: 'Point at your favorite trays behind the glass counter!' },
      { name: 'Beef Rendang', local: 'Rendang', emoji: '🥘', category: 'Main Course', spice: 'Spicy', dietary: ['Halal', 'Gluten-Free'], priceUSD: 5, desc: 'Caramelized coconut-milk and toasted spice slow-braised curry rated among the world\'s best dishes.', ingredients: 'Beef, coconut milk, lemongrass, galangal, chili, kaffir lime', where: 'Padang-style restaurants', tip: 'Incredibly rich and aromatic over steamed jasmine rice.' }
    ],
    accommodations: [
      { name: 'Jungle Infinity-Pool Villa', type: 'Luxury Hotel', neighborhood: 'Ubud / Uluwatu', priceUSD: 195, rating: 4.9, amenities: ['Private Pool', 'Breakfast', 'Jungle Views'], note: 'Iconic floating breakfast overlooking palm valleys.' },
      { name: 'Canggu / Ubud Boutique Resort', type: 'Boutique Hotel', neighborhood: 'Penestanan / Pererenan', priceUSD: 72, rating: 4.7, amenities: ['Pool', 'Yoga Deck', 'Breakfast'], note: 'Tropical modern aesthetic steps from healthy cafes.' },
      { name: 'Social Surf Hostel', type: 'Budget / Hostel', neighborhood: 'Canggu / Uluwatu', priceUSD: 18, rating: 4.6, amenities: ['Pool', 'Free Wi-Fi', 'Surf Rental'], note: 'Easy way to meet solo travelers.' }
    ],
    thingsToDo: [
      { title: 'Tegallalang Rice Terrace Sunrise', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 4, time: 'Morning', tip: 'Arrive by 7 AM before tour buses and midday sun.' },
      { title: 'Uluwatu Cliff Temple & Kecak Fire Dance', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 14, time: 'Evening', tip: 'Keep sunglasses & phones secure — cheeky temple monkeys!' },
      { title: 'Mount Batur Sunrise Volcano Trek', cat: 'Outdoor & Adventure', duration: '6 hrs', priceUSD: 38, time: 'Morning', tip: 'Sip hot coffee above the clouds with Mt. Agung silhouettes.' },
      { title: 'Nusa Penida Island Day Trip', cat: 'Day Trips & Excursions', duration: '8 hrs', priceUSD: 55, time: 'Morning', tip: 'See dramatic T-Rex cliffs at Kelingking Beach.' }
    ],
    sampleDays: [
      { title: 'Ubud Rice Terraces & Water Temples', items: [
        { time: '07:30', title: 'Tegallalang Rice Terraces', cat: 'Iconic Sights', costUSD: 4, notes: 'Soft morning mist through emerald paddies.' },
        { time: '11:00', title: 'Tirta Empul Holy Water Temple', cat: 'Culture & Museums', costUSD: 5, notes: 'Bring modest sarong (rentals available).' },
        { time: '14:00', title: 'Nasi Campur Lunch & Balinese Spa', cat: 'Wellness & Relaxation', costUSD: 20, notes: 'Flower bath & traditional Balinese massage.' }
      ]}
    ]
  },

  KR: {
    cityDefault: 'Seoul & Busan',
    tagline: 'Royal palaces beneath skyscrapers, 24-hour markets, neon skincare streets, and sizzling K-BBQ.',
    transitCard: 'T-money Card (buy at convenience stores; works on subways, buses & taxis nationwide)',
    tipping: 'No tipping anywhere in South Korea!',
    plug: 'Type C/F (220V)',
    emergency: '112 (Police) · 119 (Ambulance)',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'AREX Express Train (ICN → Seoul Station)', time: '43 min', costUSD: 8, note: 'Fast non-stop rail with assigned seating.' },
      { mode: 'Airport Limousine Bus', time: '65–80 min', costUSD: 13, note: 'Drops directly across Myeongdong, Gangnam & Hongdae.' }
    ],
    localTransport: ['Seoul Metro (spotless, English signage)', 'KTX bullet train (Seoul↔Busan in 2h30m)', 'Kakao T taxi app', 'Naver Map (Google Maps walking directions are limited in Korea!)'],
    dishes: [
      { name: 'Korean BBQ (Samgyeopsal)', local: '삼겹살', emoji: '🥩', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 16, desc: 'Sizzling table-grilled pork belly or marinated galbi wrapped in lettuce with garlic, kimchi, and ssamjang.', ingredients: 'Pork belly, lettuce, perilla leaf, kimchi, garlic, ssamjang', where: 'Hongdae, Mapo-gu, Euljiro BBQ alleys', tip: 'Always comes with endless complimentary banchan side dishes!' },
      { name: 'Dolsot Bibimbap', local: '돌솥 비빔밥', emoji: '🍚', category: 'Main Course', spice: 'Medium', dietary: ['Veg option', 'Gluten-Free option'], priceUSD: 9, desc: 'Crackling stone-pot rice topped with colorful seasoned veggies, fried egg, and smoky gochujang.', ingredients: 'Rice, spinach, bean sprouts, carrot, egg, gochujang', where: 'Jeonju, Insadong, local gimbap shops', tip: 'Let the rice sit 60 seconds so the bottom turns irresistibly crispy (nurungji).' },
      { name: 'Tteokbokki & Bingsu', local: '떡볶이 / 빙수', emoji: '🍧', category: 'Street Food', spice: 'Spicy', dietary: ['Veg'], priceUSD: 5, desc: 'Chewy spicy-sweet rice cakes followed by snow-fine shaved milk ice crowned with mango or red bean.', ingredients: 'Rice cakes, gochujang, milk snow, sweet bean, mango', where: 'Myeongdong Night Market, Sulbing cafes', tip: 'Use Naver Map instead of Google Maps for accurate walking routes!' }
    ],
    accommodations: [
      { name: 'Myeongdong / Gangnam Luxury', type: 'Luxury Hotel', neighborhood: 'Jongno / Gangnam', priceUSD: 270, rating: 4.9, amenities: ['City Views', 'Spa', 'Metro Access'], note: 'Sleek modern luxury right over subway interchanges.' },
      { name: 'Traditional Hanok Courtyard Stay', type: 'Unique Stay / Villa', neighborhood: 'Bukchon / Ikseon-dong', priceUSD: 145, rating: 4.8, amenities: ['Heated Floors', 'Breakfast', 'Central'], note: 'Sleep inside a serene wooden tile-roofed courtyard house.' },
      { name: 'Hongdae Stylish Guesthouse', type: 'Budget / Hostel', neighborhood: 'Hongdae', priceUSD: 34, rating: 4.6, amenities: ['Free Wi-Fi', 'Metro Access', 'Central'], note: 'Steps from buskers, cafes & nightlife.' }
    ],
    thingsToDo: [
      { title: 'Gyeongbokgung Palace & Changing Guard', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 3, time: 'Morning', tip: 'Free admission if you wear traditional Hanbok!' },
      { title: 'Bukchon Hanok & Ikseon-dong Cafes', cat: 'Hidden Gems', duration: '2.5 hrs', priceUSD: 0, time: 'Afternoon', tip: 'Keep voices soft — Bukchon is a lived-in residential neighborhood.' },
      { title: 'DMZ Guided Half-Day Tour', cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: 48, time: 'Morning', tip: 'Bring your passport! Fascinating historical excursion.' },
      { title: 'N Seoul Tower & Myeongdong Street Food', cat: 'Nightlife & Entertainment', duration: '3 hrs', priceUSD: 18, time: 'Evening', tip: 'Cable car at dusk + evening neon snacks.' }
    ],
    sampleDays: [
      { title: 'Palaces, Hanok Lanes & K-BBQ', items: [
        { time: '09:30', title: 'Gyeongbokgung Palace', cat: 'Iconic Sights', costUSD: 3, notes: 'Watch the colorful 10 AM guard ceremony.' },
        { time: '12:30', title: 'Bibimbap in Insadong', cat: 'Food & Dining', costUSD: 10, notes: 'Traditional tea house stop afterward.' },
        { time: '15:00', title: 'Bukchon Hanok Village & Ikseon-dong', cat: 'Hidden Gems', costUSD: 8, notes: 'Boutique bakeries in historic alleyways.' },
        { time: '19:00', title: 'Korean BBQ & Hongdae Night Walk', cat: 'Food & Dining', costUSD: 20, notes: 'Wrap crispy pork belly in perilla leaves!' }
      ]}
    ]
  },

  MA: {
    cityDefault: 'Marrakesh & Sahara',
    tagline: 'Rose-red riads, spice-scented souks, cobalt mountain towns, and starlit Sahara dunes.',
    transitCard: 'ONCF trains link major cities (Casablanca/Rabat/Fes/Marrakesh); agree petit-taxi fares first',
    tipping: '10% at restaurants; small coins for helpful guides or cafe staff.',
    plug: 'Type C/E (220V)',
    emergency: '19 (Police) · 15 (Ambulance)',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Airport Bus L19 (RAK → Medina)', time: '25 min', costUSD: 3, note: 'Super easy link right to Jemaa el-Fnaa square.' },
      { mode: 'Pre-arranged Riad Transfer', time: '20 min', costUSD: 18, note: 'Easiest for navigating car-free Medina lanes.' }
    ],
    localTransport: ['ONCF & Al Boraq high-speed trains', 'CTM / Supratours intercity coaches', 'Petit taxis (ask for meter)', 'Guided desert transfers to Merzouga'],
    dishes: [
      { name: 'Slow-Cooked Chicken or Lamb Tagine', local: 'طاجين', emoji: '🥘', category: 'Main Course', spice: 'Mild', dietary: ['Halal', 'Gluten-Free', 'Veg option'], priceUSD: 7, desc: 'Tender meat or vegetables simmered for hours inside a conical clay pot with preserved lemon, olives, and saffron.', ingredients: 'Preserved lemon, green olives, saffron, ginger, cumin', where: 'Medina rooftops & Nomad / Café Clock', tip: 'Scoop silky sauce up using crusty khobz bread.' },
      { name: 'Friday Couscous & Mint Tea', local: 'كسكس / أتاي', emoji: '🫖', category: 'Main Course', spice: 'Mild', dietary: ['Veg option'], priceUSD: 6, desc: 'Hand-steamed semolina mountain crowned with caramelized onion, pumpkin, chickpeas, and sweet mint tea.', ingredients: 'Semolina, seven vegetables, chickpeas, fresh spearmint', where: 'Traditional Friday lunches anywhere in Morocco', tip: 'Moroccan mint tea ("Berber whiskey") is poured high to make a foamy crown!' },
      { name: 'Harira & Msemen', local: 'حريرة', emoji: '🥣', category: 'Street Food', spice: 'Mild', dietary: ['Vegan option'], priceUSD: 2, desc: 'Velvety tomato-lentil-chickpea soup alongside flaky pan-griddled square flatbread.', ingredients: 'Lentils, chickpeas, celery, tomato, ginger, semolina bread', where: 'Jemaa el-Fnaa dusk stalls', tip: 'Drizzle honey over warm breakfast msemen.' }
    ],
    accommodations: [
      { name: 'Courtyard Luxury Riad', type: 'Luxury Hotel', neighborhood: 'Marrakesh Medina', priceUSD: 210, rating: 4.9, amenities: ['Plunge Pool', 'Rooftop', 'Breakfast'], note: 'Peaceful tiled oasis hiding behind ancient wooden doors.' },
      { name: 'Boutique Family Riad', type: 'Boutique Hotel', neighborhood: 'Medina / Fes El Bali', priceUSD: 75, rating: 4.8, amenities: ['Breakfast', 'Rooftop Terrace', 'Free Wi-Fi'], note: 'Incredible mint tea hospitality & home-cooked tagines.' },
      { name: 'Sahara Desert Luxury Camp', type: 'Unique Stay / Villa', neighborhood: 'Merzouga (Erg Chebbi)', priceUSD: 140, rating: 4.9, amenities: ['All Meals', 'Camel Trek', 'Campfire Music'], note: 'Milky Way skies glowing above golden sand dunes.' }
    ],
    thingsToDo: [
      { title: 'Jemaa el-Fnaa Night Square & Souks', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Watch from a sunset rooftop cafe overlooking lanterns and smoke plumes.' },
      { title: 'Jardin Majorelle & YSL Museum', cat: 'Culture & Museums', duration: '2 hrs', priceUSD: 22, time: 'Morning', tip: 'Book online tickets early for cobalt-blue botanical beauty.' },
      { title: 'Bahia Palace & Ben Youssef Madrasa', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 10, time: 'Morning', tip: 'Intricate carved cedar and mosaic tilework.' },
      { title: '3-Day Sahara Desert Dune Camp', cat: 'Day Trips & Excursions', duration: '3 days', priceUSD: 185, time: 'Morning', tip: 'Cross Atlas Mountains, Ait Benhaddou & sleep under stars.' }
    ],
    sampleDays: [
      { title: 'Rose-Red Medina & Lantern Dusk', items: [
        { time: '09:00', title: 'Bahia Palace & Ben Youssef Madrasa', cat: 'Iconic Sights', costUSD: 10, notes: 'Morning light across marble courtyards.' },
        { time: '12:30', title: 'Rooftop Tagine & Mint Tea', cat: 'Food & Dining', costUSD: 11, notes: 'Overlooking spice stalls.' },
        { time: '15:30', title: 'Jardin Majorelle Cobalt Oasis', cat: 'Culture & Museums', costUSD: 18, notes: 'Pre-booked entry.' },
        { time: '18:30', title: 'Jemaa el-Fnaa Sunset & Food Stalls', cat: 'Nightlife & Entertainment', costUSD: 8, notes: 'Fresh orange juice and sizzling skewers.' }
      ]}
    ]
  },

  AU: {
    cityDefault: 'Sydney & Melbourne',
    tagline: 'Iconic harbour sails, golden surf beaches, cafe alleyways, red-outback skies, and reef wonders.',
    transitCard: 'Opal / contactless credit card on Sydney trains, ferries, trams & buses (daily cap!)',
    tipping: 'Not expected (fair living wages); rounding up or 10% for standout dining is optional.',
    plug: 'Type I (230V)',
    emergency: '000',
    driveSide: 'Left',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Airport Link Train (SYD → Circular Quay)', time: '15 min', costUSD: 13, note: 'Fastest link right to Sydney Harbour!' },
      { mode: 'Uber / DiDi / Taxi', time: '25–40 min', costUSD: 35, note: 'Smart choice for groups of 3+.' }
    ],
    localTransport: ['Sydney Trains & iconic Harbour Ferries', 'Melbourne Free Tram Zone', 'Uber & DiDi', 'Domestic hops (Sydney↔Melbourne↔Cairns)'],
    dishes: [
      { name: 'Flat White & Brunch Avo Toast', local: 'Cafe Culture', emoji: '☕', category: 'Breakfast', spice: 'Mild', dietary: ['Veg', 'Vegan options'], priceUSD: 15, desc: 'Velvety micro-foam double espresso beside sourdough smashed avocado, poached eggs, feta, and dukkah.', ingredients: 'Espresso, textured milk, sourdough, avocado, feta', where: 'Surry Hills (Sydney), Fitzroy/Degraves St (Melbourne)', tip: 'Aussie specialty coffee culture is globally legendary.' },
      { name: 'Aussie Meat Pie', local: 'Bakery Classic', emoji: '🥧', category: 'Street Food', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 5, desc: 'Golden flaky puff-pastry pie filled with rich slow-braised gravy steak, mushroom, or pepper.', ingredients: 'Beef gravy, shortcrust bottom, puff pastry top, tomato sauce', where: 'Harry\'s Café de Wheels, country bakeries', tip: 'Add mushy peas & gravy ("tiger style")!' },
      { name: 'Pavlova & Lamingtons', local: 'Pavlova', emoji: '🍓', category: 'Dessert', spice: 'Mild', dietary: ['Veg', 'Gluten-Free (Pavlova)'], priceUSD: 7, desc: 'Cloud-soft marshmallow meringue with crisp shell crowned by whipped cream, kiwi, passionfruit, and berries.', ingredients: 'Egg whites, sugar, passionfruit, strawberries, cream', where: 'Harbour cafes & bakeries', tip: 'Australia\'s timeless summer barbecue centerpiece.' }
    ],
    accommodations: [
      { name: 'Harbour-View Luxury Hotel', type: 'Luxury Hotel', neighborhood: 'Circular Quay / The Rocks', priceUSD: 320, rating: 4.9, amenities: ['Pool', 'Harbour Views', 'Breakfast'], note: 'Wake up facing the Opera House sails.' },
      { name: 'Surry Hills / Fitzroy Boutique', type: 'Boutique Hotel', neighborhood: 'Inner City', priceUSD: 155, rating: 4.7, amenities: ['Free Wi-Fi', 'Cafe Nearby', 'Central'], note: 'Walkable to indie brunch spots and wine bars.' },
      { name: 'Wake Up! / YHA Harbour Hostel', type: 'Budget / Hostel', neighborhood: 'The Rocks / Central', priceUSD: 44, rating: 4.7, amenities: ['Rooftop', 'Free Wi-Fi', 'Kitchen'], note: 'Legendary Opera House rooftop terrace at budget cost.' }
    ],
    thingsToDo: [
      { title: 'Bondi to Coogee Coastal Walk', cat: 'Outdoor & Adventure', duration: '2.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Dramatic ocean cliffs, turquoise rock pools & Icebergs view!' },
      { title: 'Manly Ferry at Sunset', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 8, time: 'Evening', tip: 'The single best budget harbour cruise on Earth.' },
      { title: 'Sydney Opera House & Royal Botanic Garden', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 0, time: 'Afternoon', tip: 'Grab the postcard view from Mrs Macquarie\'s Chair.' },
      { title: 'Blue Mountains Three Sisters Day Trip', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 16, time: 'Morning', tip: 'Just 2 hrs by public train right from Central Station!' }
    ],
    sampleDays: [
      { title: 'Bondi Cliffs & Harbour Ferries', items: [
        { time: '08:00', title: 'Bondi Beach Brunch & Coastal Walk', cat: 'Outdoor & Adventure', costUSD: 18, notes: 'Walk south to Bronte or Coogee.' },
        { time: '13:30', title: 'The Rocks & Opera House Walk', cat: 'Iconic Sights', costUSD: 14, notes: 'Meat pie lunch near the cobbles.' },
        { time: '17:00', title: 'Round-Trip Manly Sunset Ferry', cat: 'Iconic Sights', costUSD: 12, notes: 'Harbour Bridge & Opera House aglow at twilight.' }
      ]}
    ]
  },

  BR: {
    cityDefault: 'Rio de Janeiro',
    tagline: 'Dramatic jungle peaks meeting golden beaches, samba beats, smoky barbecue, and tropical açaí.',
    transitCard: 'Riocard Mais / contactless NFC on Rio Metro & VLT tram',
    tipping: 'Restaurants automatically add a 10% optional service fee — no extra needed.',
    plug: 'Type N (127V/220V)',
    emergency: '190 (Police) · 192 (Ambulance)',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Uber / 99 App from GIG', time: '35–55 min', costUSD: 14, note: 'Safest, fixed upfront price straight to Copacabana/Ipanema.' }
    ],
    localTransport: ['Rio Metro (safe & AC)', 'Uber & 99 app', 'Registered yellow taxis', 'Bondinho tram / scenic shuttles'],
    dishes: [
      { name: 'Pão de Queijo', local: 'Pão de Queijo', emoji: '🧀', category: 'Breakfast', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 2, desc: 'Warm, bouncy golden cheese puffs baked from naturally gluten-free cassava flour.', ingredients: 'Tapioca starch, Minas cheese, milk, egg', where: 'Every corner bakery (padaria)', tip: 'Addictive fresh out of the oven with black coffee!' },
      { name: 'Feijoada', local: 'Feijoada', emoji: '🍲', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 11, desc: 'Brazil\'s iconic smoky black-bean stew served with rice, garlicky collard greens, toasted farofa, and orange slices.', ingredients: 'Black beans, bay leaf, rice, orange, collard greens, farofa', where: 'Casa da Feijoada, traditional Saturday botecos', tip: 'The orange slices balance the rich savory beans brilliantly.' },
      { name: 'Açaí na Tigela', local: 'Açaí', emoji: '🫐', category: 'Dessert', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 4, desc: 'Frosty purple Amazonian berry bowl topped with sliced banana, granola, and honey.', ingredients: 'Wild açaí berry, banana, granola, guarana syrup', where: 'Beachfront juice bars in Ipanema (BB Lanches, Bibi)', tip: 'Authentic Brazilian açaí is earthy, thick & far less sugary!' }
    ],
    accommodations: [
      { name: 'Ipanema / Copacabana Luxury Oceanfront', type: 'Luxury Hotel', neighborhood: 'Ipanema', priceUSD: 270, rating: 4.9, amenities: ['Rooftop Pool', 'Beachfront', 'Breakfast'], note: 'Panoramic views of Two Brothers peaks.' },
      { name: 'Santa Teresa Hillside Boutique', type: 'Boutique Hotel', neighborhood: 'Santa Teresa', priceUSD: 110, rating: 4.7, amenities: ['Pool', 'Scenic Views', 'Breakfast'], note: 'Bohemian mansion views & quiet cobblestone charm.' },
      { name: 'Selina / Ipanema Hostel', type: 'Budget / Hostel', neighborhood: 'Ipanema / Copacabana', priceUSD: 28, rating: 4.6, amenities: ['Free Wi-Fi', 'Social Bar', 'Walk to Beach'], note: 'Steps from sand, metro, and juice kiosks.' }
    ],
    thingsToDo: [
      { title: 'Christ the Redeemer (Corcovado)', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 22, time: 'Morning', tip: 'Book the first morning cog-train slot for clear skies!' },
      { title: 'Sugarloaf Mountain Sunset Cable Car', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 30, time: 'Evening', tip: 'Watch Rio\'s bay light up between emerald peaks.' },
      { title: 'Selarón Steps & Lapa Arches', cat: 'Culture & Museums', duration: '1.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Vibrant 215-tile mosaic stairway connecting Lapa & Santa Teresa.' },
      { title: 'Ipanema Arpoador Rock Sunset', cat: 'Outdoor & Adventure', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Locals literally applaud the sun sinking into the ocean!' }
    ],
    sampleDays: [
      { title: 'Icons Above the Bay', items: [
        { time: '08:00', title: 'Corcovado Train to Christ the Redeemer', cat: 'Iconic Sights', costUSD: 22, notes: 'Clear morning vistas.' },
        { time: '12:00', title: 'Feijoada Lunch in Santa Teresa', cat: 'Food & Dining', costUSD: 12, notes: 'Explore Selarón Steps afterward.' },
        { time: '16:30', title: 'Sugarloaf Mountain Sunset', cat: 'Iconic Sights', costUSD: 30, notes: 'Golden hour over Guanabara Bay.' }
      ]}
    ]
  },

  PE: {
    cityDefault: 'Lima & Cusco',
    tagline: 'Cloud-forest Inca citadels, snow-dusted Andes, vibrant textiles, and world-leading ceviche.',
    transitCard: 'PeruRail/Inca Rail for Machu Picchu + Uber/Cabify in Lima & Cusco',
    tipping: '10% at sit-down restaurants; small tips for trekking guides & porters.',
    plug: 'Type A/C (220V)',
    emergency: '105 (Police)',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Airport Express Lima Bus', time: '45 min', costUSD: 5, note: 'Safe direct link to Miraflores & Barranco.' },
      { mode: 'Official Taxi / Uber', time: '35–55 min', costUSD: 16, note: 'Use official booths or verified apps.' }
    ],
    localTransport: ['Domestic flights Lima↔Cusco (1h20m)', 'PeruRail / Inca Rail panoramic trains', 'Collectivos & licensed tour vans through Sacred Valley', 'Uber / Cabify'],
    dishes: [
      { name: 'Ceviche Clásico', local: 'Ceviche', emoji: '🐟', category: 'Main Course', spice: 'Medium', dietary: ['Seafood', 'Gluten-Free'], priceUSD: 11, desc: 'Ultra-fresh white fish cured in bright key-lime leche de tigre with red onion, sweet potato, and giant choclo corn.', ingredients: 'Fresh sea bass, key lime, ají limo, red onion, camote', where: 'La Mar, Punto Azul, local cevicherías in Lima', tip: 'Always eat ceviche at LUNCH while the morning catch is freshest!' },
      { name: 'Lomo Saltado', local: 'Lomo Saltado', emoji: '🥩', category: 'Main Course', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 10, desc: 'Peruvian-Chinese wok-seared beef strips tossed with tomatoes, onions, soy sauce, rice, and crisp fries.', ingredients: 'Beef tenderloin, soy sauce, vinegar, ají amarillo, potato fries', where: 'Isolina, neighborhood picanterías', tip: 'Proof of Peru\'s iconic Nikkei/Chifa fusion heritage.' },
      { name: 'Causa Rellena', local: 'Causa Limeña', emoji: '🥔', category: 'Street Food', spice: 'Mild', dietary: ['Gluten-Free', 'Veg option'], priceUSD: 6, desc: 'Silky chilled whipped yellow-potato terrine infused with lime and ají amarillo, layered with avocado.', ingredients: 'Peruvian yellow potatoes, lime, ají amarillo, avocado', where: 'Barranco & Miraflores cafes', tip: 'Peru grows over 3,000 varieties of native potatoes!' }
    ],
    accommodations: [
      { name: 'Sacred Valley / Cusco Colonial Luxury', type: 'Luxury Hotel', neighborhood: 'Plaza de Armas / Urubamba', priceUSD: 240, rating: 4.9, amenities: ['Oxygen-Enriched', 'Breakfast', 'Courtyard'], note: 'Restored 16th-century monastery surrounded by peaks.' },
      { name: 'San Blas / Barranco Boutique', type: 'Boutique Hotel', neighborhood: 'Artisan Quarter', priceUSD: 82, rating: 4.8, amenities: ['Breakfast', 'Free Wi-Fi', 'Central'], note: 'Colorful murals, indie cafes & mountain views.' },
      { name: 'Selina / Pariwana Hostel', type: 'Budget / Hostel', neighborhood: 'Cusco Center', priceUSD: 20, rating: 4.6, amenities: ['Free Wi-Fi', 'Social Bar', 'Tour Desk'], note: 'Ideal base to acclimatize & meet trekkers.' }
    ],
    thingsToDo: [
      { title: 'Machu Picchu Citadel Timed Circuit', cat: 'Iconic Sights', duration: '4 hrs', priceUSD: 52, time: 'Morning', tip: 'Book Circuit 2 tickets 2–3 months ahead — sells out fast!' },
      { title: 'Cusco & San Blas Acclimatization Walk', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Sip coca tea and walk slowly on your first day at 3,400m.' },
      { title: 'Sacred Valley (Pisac, Maras & Moray)', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 35, time: 'Morning', tip: 'Pink salt ponds shimmering across terraced canyons.' },
      { title: 'Rainbow Mountain (Vinicunca)', cat: 'Outdoor & Adventure', duration: '10 hrs', priceUSD: 38, time: 'Morning', tip: 'Start acclimatized — summit sits above 5,000 meters!' }
    ],
    sampleDays: [
      { title: 'Machu Picchu Wonder Day', items: [
        { time: '06:00', title: 'Early Bus Up from Aguas Calientes', cat: 'Transport', costUSD: 24, notes: 'Misty peaks emerge above the cloud forest.' },
        { time: '07:30', title: 'Machu Picchu Guided Circuit 2', cat: 'Iconic Sights', costUSD: 52, notes: 'Classic panoramic Guardian House view.' },
        { time: '13:30', title: 'Lomo Saltado Lunch by the River', cat: 'Food & Dining', costUSD: 14, notes: 'Before afternoon panoramic train return.' }
      ]}
    ]
  },

  IS: {
    cityDefault: 'Reykjavik & South Coast',
    tagline: 'Glacier lagoons, erupting geysers, black-sand beaches, geothermal spas, and aurora skies.',
    transitCard: 'Rental car (essential for Ring Road freedom) or Flybus + guided day excursions',
    tipping: 'No tipping expected — service is included across Iceland.',
    plug: 'Type C/F (230V)',
    emergency: '112',
    driveSide: 'Right',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Flybus Coach (KEF → Reykjavik)', time: '45 min', costUSD: 32, note: 'Synced to every flight arrival, drop-off near hotels.' },
      { mode: '4x4 / Compact Rental Car', time: '45 min', costUSD: 65, note: 'Check road.is and vedur.is weather alerts daily!' }
    ],
    localTransport: ['Self-drive Ring Road (check wind/snow alerts)', 'Small-group super-jeep tours', 'Strætó buses in Reykjavik'],
    dishes: [
      { name: 'Icelandic Lamb Soup (Kjötsúpa)', local: 'Kjötsúpa', emoji: '🍲', category: 'Main Course', spice: 'Mild', dietary: ['Gluten-Free'], priceUSD: 19, desc: 'Hearty rustic broth of tender free-range lamb, rutabaga, carrots, and mountain herbs.', ingredients: 'Lamb, root veggies, oats, thyme', where: 'Svarta Kaffið (bread bowl!), Reykjavik cafes', tip: 'Pure warming magic after standing beneath waterfalls!' },
      { name: 'Bæjarins Beztu Hot Dog', local: 'Pylsa', emoji: '🌭', category: 'Street Food', spice: 'Mild', dietary: ['Non-Veg'], priceUSD: 5, desc: 'Snappy grass-fed lamb hot dog loaded with crispy & raw onions, remoulade, and sweet brown mustard.', ingredients: 'Lamb-beef blend, crispy fried onions, sweet mustard, remoulade', where: 'Bæjarins Beztu (harbour stand since 1937)', tip: 'Order "eina með öllu" ("one with everything")!' },
      { name: 'Skyr & Cinnamon Buns', local: 'Skyr / Snúður', emoji: '🥣', category: 'Breakfast', spice: 'Mild', dietary: ['Veg'], priceUSD: 6, desc: 'Thick protein-rich cultured dairy paired with wild berries and Brauð & Co warm cardamom buns.', ingredients: 'Cultured skyr, berries, cardamom dough', where: 'Brauð & Co (rainbow street bakery)', tip: 'Fill up at Bonus supermarkets to save big on road trips!' }
    ],
    accommodations: [
      { name: 'Geothermal Retreat / Design Hotel', type: 'Luxury Hotel', neighborhood: 'Reykjavik / Blue Lagoon', priceUSD: 440, rating: 4.9, amenities: ['Hot Tub', 'Breakfast', 'Northern Lights Alert'], note: 'Soak in mineral lagoons beneath crisp skies.' },
      { name: 'Ring Road Guesthouse / Farm Stay', type: 'Boutique Hotel', neighborhood: 'Vík / Selfoss', priceUSD: 195, rating: 4.7, amenities: ['Scenic Views', 'Breakfast', 'Free Parking'], note: 'Front-row access to glaciers and aurora horizons.' },
      { name: 'KEX Hostel / Camper Van', type: 'Budget / Hostel', neighborhood: 'Reykjavik', priceUSD: 62, rating: 4.6, amenities: ['Kitchen', 'Free Wi-Fi', 'Social Bar'], note: 'Iconic converted biscuit factory with lively vibe.' }
    ],
    thingsToDo: [
      { title: 'Golden Circle (Thingvellir, Geysir, Gullfoss)', cat: 'Iconic Sights', duration: '7 hrs', priceUSD: 0, time: 'Morning', tip: 'Free natural sights — walk right between tectonic plates!' },
      { title: 'Sky Lagoon or Blue Lagoon Soak', cat: 'Wellness & Relaxation', duration: '2.5 hrs', priceUSD: 82, time: 'Evening', tip: 'Sky Lagoon sits oceanfront 15 min from Reykjavik with 7-step ritual.' },
      { title: 'South Coast Waterfalls & Black Sand Beach', cat: 'Day Trips & Excursions', duration: '9 hrs', priceUSD: 0, time: 'Morning', tip: 'Never turn your back on sneaker waves at Reynisfjara!' },
      { title: 'Northern Lights Chase (Sep–Apr)', cat: 'Nightlife & Entertainment', duration: '3 hrs', priceUSD: 65, time: 'Evening', tip: 'Track KP forecast & clear cloud cover on vedur.is.' }
    ],
    sampleDays: [
      { title: 'Golden Circle & Geothermal Dusk', items: [
        { time: '09:00', title: 'Thingvellir National Park', cat: 'Iconic Sights', costUSD: 0, notes: 'North American & Eurasian tectonic rift.' },
        { time: '11:30', title: 'Strokkur Geysir & Gullfoss Waterfall', cat: 'Iconic Sights', costUSD: 0, notes: 'Hot soup lunch at the visitor hall.' },
        { time: '17:00', title: 'Sky Lagoon Sunset Ritual', cat: 'Wellness & Relaxation', costUSD: 82, notes: 'Infinity edge straight into the North Atlantic.' }
      ]}
    ]
  },

  TR: {
    cityDefault: 'Istanbul & Cappadocia',
    tagline: 'Fairy-chimney balloon skies, soaring Ottoman domes, Bosphorus ferries, and legendary breakfasts.',
    transitCard: 'Istanbulkart (works on ferries, trams, metros & funiculars across both continents)',
    tipping: '5–10% at sit-down restaurants; round up small cafe bills.',
    plug: 'Type C/F (230V)',
    emergency: '112',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Havaist Shuttle Bus (IST → Sultanahmet/Taksim)', time: '60–80 min', costUSD: 7, note: 'Comfortable AC coaches running 24/7.' },
      { mode: 'Metro M11 + Tram', time: '55 min', costUSD: 2, note: 'Traffic-free budget link into central Istanbul.' }
    ],
    localTransport: ['Bosphorus public ferries (Europe↔Asia in 20 min!)', 'T1 Tramway linking major historic sights', 'BiTaksi / Uber (only metered taxis)', 'Domestic flights to Cappadocia (Kayseri/Nevşehir)'],
    dishes: [
      { name: 'Turkish Breakfast Spread (Kahvaltı)', local: 'Serpme Kahvaltı', emoji: '🧀', category: 'Breakfast', spice: 'Mild', dietary: ['Veg'], priceUSD: 10, desc: 'Epic table filled with menemen, honey with clotted cream (kaymak), cheeses, olives, simit, cucumbers, and endless tulip-glass black tea.', ingredients: 'Kaymak, honey, menemen, ezine cheese, olives, fresh bread', where: 'Van Kahvaltı Evi (Cihangir), Beşiktaş Breakfast Street', tip: 'Skip lunch — a real Turkish breakfast keeps you glowing until dusk!' },
      { name: 'İskender & Adana Kebab', local: 'Kebap', emoji: '🍢', category: 'Main Course', spice: 'Medium', dietary: ['Halal'], priceUSD: 9, desc: 'Sizzling char-grilled lamb over warm pita finished with tangy tomato sauce, yogurt, and foaming browned butter.', ingredients: 'Lamb, pita, yogurt, tomato sauce, sumac onion, butter', where: 'Ocakbaşı grill houses & Karaköy lokantas', tip: 'Wash down with cool salty ayran yogurt drink.' },
      { name: 'Pistachio Baklava & Turkish Delight', local: 'Baklava', emoji: '🍯', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 5, desc: 'Paper-thin 40-layer phyllo pastry brimming with emerald Antep pistachios drenched in light syrup.', ingredients: 'Phyllo, Antep pistachios, clarified butter, syrup', where: 'Karaköy Güllüoğlu, Hafız Mustafa', tip: 'Wait for the subtle crunch — real baklava isn\'t soggy!' }
    ],
    accommodations: [
      { name: 'Cappadocia Cave Suite Hotel', type: 'Unique Stay / Villa', neighborhood: 'Göreme / Uçhisar', priceUSD: 190, rating: 4.9, amenities: ['Rooftop Terrace', 'Balloon Views', 'Breakfast'], note: 'Carved directly into volcanic fairy-chimney rock.' },
      { name: 'Sultanahmet Boutique Mansion', type: 'Boutique Hotel', neighborhood: 'Old City Istanbul', priceUSD: 95, rating: 4.7, amenities: ['Rooftop Views', 'Breakfast', 'Free Wi-Fi'], note: 'Listen to the call to prayer between historic domes.' },
      { name: 'Karaköy / Kadıköy Modern Stay', type: 'Mid-Range', neighborhood: 'European / Asian Side', priceUSD: 62, rating: 4.6, amenities: ['Ferry Access', 'Free Wi-Fi', 'Central'], note: 'Trendy cafes & incredible evening dining.' }
    ],
    thingsToDo: [
      { title: 'Hagia Sophia & Blue Mosque', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 27, time: 'Morning', tip: 'Dress modestly (headscarf available for women) and visit early.' },
      { title: 'Bosphorus Ferry to Kadıköy (Asian Side)', cat: 'Hidden Gems', duration: '2.5 hrs', priceUSD: 2, time: 'Afternoon', tip: 'Feed simit crumbs to seagulls while gliding between continents!' },
      { title: 'Grand Bazaar & Spice Bazaar', cat: 'Shopping & Markets', duration: '2 hrs', priceUSD: 0, time: 'Afternoon', tip: 'Sip apple or black tea politely while browsing lamps & rugs.' },
      { title: 'Cappadocia Sunrise Hot-Air Balloon', cat: 'Day Trips & Excursions', duration: '3 hrs', priceUSD: 185, time: 'Morning', tip: 'Even watching 150 balloons drift from a terrace is free magic!' }
    ],
    sampleDays: [
      { title: 'Two Continents in One Day', items: [
        { time: '09:00', title: 'Turkish Breakfast Feast & Blue Mosque', cat: 'Iconic Sights', costUSD: 10, notes: 'Admire 20,000 turquoise İznik tiles.' },
        { time: '11:30', title: 'Hagia Sophia & Basilica Cistern', cat: 'Culture & Museums', costUSD: 42, notes: 'Eerie illuminated underground columns.' },
        { time: '15:00', title: 'Spice Bazaar & Ferry to Asian Side', cat: 'Hidden Gems', costUSD: 3, notes: 'Explore lively Kadıköy food market.' },
        { time: '19:30', title: 'Sunset Kebab & Baklava Along Galata', cat: 'Food & Dining', costUSD: 16, notes: 'Stroll across Galata Bridge anglers.' }
      ]}
    ]
  },

  MX: {
    cityDefault: 'Mexico City & Oaxaca',
    tagline: 'Colorful tree-lined neighborhoods, ancient pyramids, spicy street tacos, and electric art culture.',
    transitCard: 'Movilidad Integrada card (Metro, Metrobús, Cablebús — just 5 pesos per ride!)',
    tipping: '10–15% at sit-down restaurants; small coins for street vendors if happy.',
    plug: 'Type A/B (127V)',
    emergency: '911',
    driveSide: 'Right',
    waterSafe: false,
    airportTransfers: [
      { mode: 'Uber / DiDi / Official Airport Taxi', time: '30–50 min', costUSD: 12, note: 'Super affordable and smooth right into Roma/Condesa.' }
    ],
    localTransport: ['CDMX Metro & Metrobús', 'Uber / DiDi', 'Ecobici bike-share', 'ADO coaches between southern cities'],
    dishes: [
      { name: 'Tacos al Pastor', local: 'Tacos al Pastor', emoji: '🌮', category: 'Street Food', spice: 'Medium', dietary: ['Gluten-Free', 'Veg options'], priceUSD: 2.5, desc: 'Spit-roasted achiote-marinated pork sliced into fresh corn tortillas with charred pineapple, onion, cilantro, and salsa.', ingredients: 'Corn tortilla, achiote pork, pineapple, cilantro, lime', where: 'El Vilsito, Orinoco, busy corner trompos', tip: 'Always check which salsa is fiery habanero before spooning!' },
      { name: 'Oaxacan Mole Negro', local: 'Mole', emoji: '🍲', category: 'Main Course', spice: 'Medium', dietary: ['Gluten-Free', 'Veg options'], priceUSD: 11, desc: 'Velvety ceremonial sauce crafted from 20+ roasted chiles, spices, toasted seeds, and rich dark chocolate.', ingredients: 'Dried chiles, Mexican chocolate, sesame, plantain, cinnamon', where: 'Oaxaca markets & CDMX traditional fondas', tip: 'Savory, smoky, slightly sweet — never like candy!' },
      { name: 'Churros & Horchata / Aguas Frescas', local: 'Agua de Jamaica', emoji: '🥤', category: 'Beverage', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 2, desc: 'Refreshing chilled hibiscus, cinnamon-rice horchata, or fresh lime-chia juice with warm cinnamon churros.', ingredients: 'Hibiscus flowers, rice milk, cinnamon, lime, churros', where: 'El Moro Churrería (est. 1935)', tip: 'The ultimate afternoon street treat in sunny plazas.' }
    ],
    accommodations: [
      { name: 'Condesa / Roma Norte Boutique', type: 'Boutique Hotel', neighborhood: 'Roma Norte / Condesa', priceUSD: 130, rating: 4.8, amenities: ['Rooftop', 'Breakfast', 'Central'], note: 'Leafy jacaranda boulevards & Mexico\'s best cafes.' },
      { name: 'Historic Centro Luxury', type: 'Luxury Hotel', neighborhood: 'Polanco / Centro', priceUSD: 260, rating: 4.8, amenities: ['Pool', 'Spa', 'Concierge'], note: 'Colonial palaces near museums & Chapultepec.' },
      { name: 'Casa Pepe / Wanderer Hostel', type: 'Budget / Hostel', neighborhood: 'Centro / Roma', priceUSD: 24, rating: 4.7, amenities: ['Rooftop Bar', 'Tours', 'Free Wi-Fi'], note: 'Vibrant community, yoga & street-food crawls.' }
    ],
    thingsToDo: [
      { title: 'Frida Kahlo Museum (Casa Azul)', cat: 'Culture & Museums', duration: '2 hrs', priceUSD: 18, time: 'Morning', tip: 'Reserve tickets 2–3 weeks in advance online!' },
      { title: 'Teotihuacán Pyramids Sunrise', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 28, time: 'Morning', tip: 'Walk the Avenue of the Dead beneath massive stone pyramids.' },
      { title: 'Chapultepec Park & Anthropology Museum', cat: 'Culture & Museums', duration: '3.5 hrs', priceUSD: 6, time: 'Afternoon', tip: 'Home to the iconic Aztec Sun Stone!' },
      { title: 'Lucha Libre Wrestling Night', cat: 'Nightlife & Entertainment', duration: '2.5 hrs', priceUSD: 18, time: 'Evening', tip: 'Masked acrobats, pure joy, and roaring Mexican crowds.' }
    ],
    sampleDays: [
      { title: 'Coyoacán, Museums & Taco Night', items: [
        { time: '09:30', title: 'Frida Kahlo Casa Azul & Coyoacán Market', cat: 'Culture & Museums', costUSD: 22, notes: 'Grab crispy tostadas & fresh mango agua fresca.' },
        { time: '14:00', title: 'Anthropology Museum & Park Walk', cat: 'Iconic Sights', costUSD: 6, notes: 'World-class Mesoamerican treasures.' },
        { time: '19:30', title: 'Roma Norte Tacos al Pastor & Churros', cat: 'Food & Dining', costUSD: 12, notes: 'End with hot chocolate at El Moro.' }
      ]}
    ]
  },

  ZA: {
    cityDefault: 'Cape Town & Kruger',
    tagline: 'Dramatic flat-topped peaks, wild penguins, world-class vineyards, and Big Five safaris.',
    transitCard: 'MyCiTi bus card + Uber (fast, cheap & safest door-to-door across Cape Town)',
    tipping: '10–15% at restaurants; small tips for car guards & safari trackers.',
    plug: 'Type M/N (230V)',
    emergency: '10111 (Police) · 10177 (Ambulance)',
    driveSide: 'Left',
    waterSafe: true,
    airportTransfers: [
      { mode: 'Uber from CPT', time: '25 min', costUSD: 14, note: 'Smooth, quick ride straight to V&A Waterfront or City Bowl.' }
    ],
    localTransport: ['Uber & Bolt (go-to safe city option)', 'Rental car for Cape Peninsula / Garden Route', 'Domestic flights to Kruger / Johannesburg'],
    dishes: [
      { name: 'South African Braai & Boerewors', local: 'Braai', emoji: '🔥', category: 'Main Course', spice: 'Mild', dietary: ['Gluten-Free'], priceUSD: 12, desc: 'Wood-fire social barbecue starring spiced coiled sausage, grilled steaks, pap, and smoky tomato chakalaka.', ingredients: 'Beef-coriander sausage, maize pap, chakalaka, garlic bread', where: 'Mzoli\'s, seaside braai spots & vineyards', tip: 'A braai isn\'t just food — it\'s South Africa\'s beloved social ritual!' },
      { name: 'Bobotie (Cape Malay)', local: 'Bobotie', emoji: '🥘', category: 'Main Course', spice: 'Mild', dietary: ['Halal options'], priceUSD: 11, desc: 'Fragrant gently spiced curried mince topped with golden baked egg custard, dried apricots, and yellow rice.', ingredients: 'Turmeric, chutney, bay leaves, raisins, egg topping', where: 'Bo-Kaap kitchens & historic Cape Town spots', tip: 'Try fresh warm spicy samoosas as a starter.' },
      { name: 'Bunny Chow & Malva Pudding', local: 'Bunny Chow', emoji: '🍞', category: 'Street Food', spice: 'Spicy', dietary: ['Veg option'], priceUSD: 5, desc: 'Hollowed-out warm bread loaf brimming with fragrant Durban curry, finished with apricot-glazed sponge pudding.', ingredients: 'White loaf, curry masala, chickpeas/lamb, apricot jam', where: 'Durban beachfront & Cape Town street markets', tip: 'Use the removed bread "hat" to scoop up the spicy gravy!' }
    ],
    accommodations: [
      { name: 'V&A Waterfront / Camps Bay Luxury', type: 'Luxury Hotel', neighborhood: 'Camps Bay / Waterfront', priceUSD: 280, rating: 4.9, amenities: ['Pool', 'Ocean Views', 'Breakfast'], note: 'Twelve Apostles cliffs glowing at sunset.' },
      { name: 'Bo-Kaap / Gardens Boutique', type: 'Boutique Hotel', neighborhood: 'Gardens / Sea Point', priceUSD: 105, rating: 4.7, amenities: ['Mountain Views', 'Free Wi-Fi', 'Breakfast'], note: 'Steps from Kloof Street bistros & Table Mountain.' },
      { name: 'Once / Never@Home Hostel', type: 'Budget / Hostel', neighborhood: 'Green Point', priceUSD: 28, rating: 4.7, amenities: ['Pool', 'Free Wi-Fi', 'Social Bar'], note: 'Super safe, stylish & walk to promenade.' }
    ],
    thingsToDo: [
      { title: 'Table Mountain Cableway or Hike', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 24, time: 'Morning', tip: 'Go on the very first clear day — clouds roll in quickly!' },
      { title: 'Boulders Beach Penguins & Cape Point', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 22, time: 'Morning', tip: 'Drive iconic Chapman\'s Peak ocean road.' },
      { title: 'Bo-Kaap Colorful Streets & Cooking Class', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 35, time: 'Afternoon', tip: 'Learn Cape Malay spices from local families.' },
      { title: 'Kirstenbosch Botanical Gardens Sunset', cat: 'Outdoor & Adventure', duration: '2 hrs', priceUSD: 12, time: 'Evening', tip: 'Walk the treetop Boomslang canopy bridge.' }
    ],
    sampleDays: [
      { title: 'Table Mountain & Colorful Cape Town', items: [
        { time: '08:30', title: 'Table Mountain Cableway', cat: 'Iconic Sights', costUSD: 24, notes: 'Sweeping Atlantic & city bowl panoramas.' },
        { time: '12:30', title: 'Bo-Kaap Walk & Cape Malay Bobotie', cat: 'Food & Dining', costUSD: 14, notes: 'Rainbow-painted cobblestone streets.' },
        { time: '16:30', title: 'V&A Waterfront & Camps Bay Sunset', cat: 'Outdoor & Adventure', costUSD: 0, notes: 'Watch twilight over the Twelve Apostles.' }
      ]}
    ]
  }
};

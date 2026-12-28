window.WanderAtlas = window.WanderAtlas || {};

// Curated state / province / region guides keyed by country ISO2 code.
// Enables accurate day-by-day itineraries, famous regional dishes, stays, things to do & real airports per state!
window.WanderAtlas.SUBREGIONS = {
  IN: [
    {
      name: 'Karnataka',
      hubCity: 'Bengaluru, Mysuru & Coorg',
      airport: 'BLR',
      bestTime: 'Oct–Mar',
      tagline: 'Silicon-valley cafes, royal Mysuru palaces, coffee-scented Coorg hills, ancient Hampi ruins, and Gokarna beaches.',
      highlights: ['Mysore Palace', 'Hampi Chariot Ruins', 'Coorg Abbey Falls', 'Lalbagh Garden', 'Gokarna Om Beach', 'Badami Caves'],
      localTransport: ['KSRTC Airavat Volvo buses connect every Karnataka town', 'Namma Metro across Bengaluru', 'Uber, Ola & Rapido auto/bike taxis', 'Private cab ideal for Coorg / Chikmagalur / Hampi loops'],
      airportTransfers: [
        { mode: 'Vayu Vajra AC Bus (BLR → City)', time: '55–75 min', costUSD: 3, note: 'Frequent KIA buses to MG Road, Indiranagar, Majestic & Electronic City.' },
        { mode: 'Uber / Ola / Airport Taxi', time: '45–75 min', costUSD: 11, note: 'Dedicated pickup zones right outside Terminal 1 & 2.' }
      ],
      dishes: [
        { name: 'Benne Masala Dosa & Filter Coffee', local: 'ಬೆಣ್ಣೆ ಮಸಾಲೆ ದೋಸೆ', emoji: '🥞', category: 'Breakfast', spice: 'Medium', dietary: ['Veg', 'Gluten-Free'], priceUSD: 2, desc: 'Golden butter-crisped rice-lentil crepe stuffed with spiced potato palya, served with coconut chutney and frothy degree coffee.', ingredients: 'Rice, urad dal, white butter, potato, curry leaves', where: 'CTR (Malleshwaram), Vidyarthi Bhavan, MTR (Bengaluru), Davangere', tip: 'Pair with a traditional brass-tumbler South Indian filter coffee!' },
        { name: 'Bisi Bele Bath', local: 'ಬಿಸಿ ಬೇಳೆ ಬಾತ್', emoji: '🍲', category: 'Main Course', spice: 'Medium', dietary: ['Veg', 'Gluten-Free'], priceUSD: 2.5, desc: 'Aromatic one-pot hot lentil-rice medley spiced with tamarind, roasted peanuts, ghee, and crisp kara boondi.', ingredients: 'Rice, toor dal, tamarind, vegetables, ghee, cashew, boondi', where: 'MTR, Maiyas, local Darshinis across Karnataka', tip: 'Top with crunchy boondi & potato chips for the authentic crunch.' },
        { name: 'Mysore Pak', local: 'ಮೈಸೂರು ಪಾಕ್', emoji: '🟨', category: 'Dessert', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 3, desc: 'Melt-in-the-mouth royal fudge invented in the Mysuru Palace kitchens using roasted gram flour, sugar, and warm ghee.', ingredients: 'Besan (gram flour), pure ghee, sugar, cardamom', where: 'Guru Sweet Mart (Mysuru), Sri Krishna Sweets', tip: 'Buy warm fresh soft-style Mysore Pak for gifts!' },
        { name: 'Coorg Pandi Curry & Akki Roti', local: 'ಪಂಡಿ ಕರಿ / ಅಕ್ಕಿ ರೊಟ್ಟಿ', emoji: '🍛', category: 'Main Course', spice: 'Spicy', dietary: ['Traditional'], priceUSD: 5, desc: 'Rich dark-spiced Kodagu curry tangy with black kachampuli vinegar served alongside griddled rice flatbread.', ingredients: 'Roasted spices, kachampuli vinegar, rice flour, onions, curry leaves', where: 'Coorg homestays & Coorg Cuisine (Madikeri)', tip: 'Vegetarians: ask for Kadambuttu (steamed rice balls) with bamboo-shoot or mushroom curry!' }
      ],
      thingsToDo: [
        { title: 'Mysore Palace & Illuminated Evening', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 2, time: 'Evening', tip: 'On Sundays & holidays (7–8 PM), 97,000 bulbs illuminate the entire palace!' },
        { title: 'Hampi UNESCO Boulders & Vittala Temple', cat: 'Iconic Sights', duration: '4 hrs', priceUSD: 7, time: 'Morning', tip: 'Catch sunrise atop Matanga Hill overlooking ancient stone ruins.' },
        { title: 'Coorg Coffee Estate Walk & Abbey Falls', cat: 'Outdoor & Adventure', duration: '3.5 hrs', priceUSD: 6, time: 'Morning', tip: 'Sip fresh estate filter coffee and spot cardamom & pepper vines.' },
        { title: 'Gokarna Beach Trail (Kudle → Om → Half Moon)', cat: 'Outdoor & Adventure', duration: '3 hrs', priceUSD: 0, time: 'Evening', tip: 'Scenic cliffside coastal hike ending at sunset cafes.' },
        { title: 'Bengaluru Lalbagh & Indiranagar Cafe Hop', cat: 'Hidden Gems', duration: '3 hrs', priceUSD: 8, time: 'Morning', tip: 'Grab benne dosa first, then walk beneath century-old banyan trees.' }
      ],
      sampleDays: [
        { title: 'Bengaluru Cafes & Garden City', items: [
          { time: '08:00', title: 'Lalbagh Botanical Garden & CTR Benne Dosa', cat: 'Food & Dining', costUSD: 4, notes: 'Iconic morning walk followed by crisp butter dosa & filter coffee.' },
          { time: '11:30', title: 'Bangalore Palace & Vidhana Soudha Photo Stop', cat: 'Iconic Sights', costUSD: 6, notes: 'Tudor-style royal architecture and granite landmark.' },
          { time: '15:30', title: 'Church Street Bookshops & Indiranagar Cafes', cat: 'Shopping & Markets', costUSD: 10, notes: 'Blossoms Book House, specialty roasters & craft stores.' },
          { time: '19:30', title: 'Bisi Bele Bath or Microbrewery Dinner', cat: 'Food & Dining', costUSD: 14, notes: 'Sample Bengaluru\'s beloved evening food scene.' }
        ]},
        { title: 'Royal Mysuru Heritage', items: [
          { time: '07:30', title: 'Vande Bharat / Express Train to Mysuru', cat: 'Transport', costUSD: 8, notes: 'Smooth 2-hour scenic ride from Bengaluru.' },
          { time: '10:30', title: 'Chamundi Hill Temple & City Panorama', cat: 'Iconic Sights', costUSD: 2, notes: 'Stop at the giant monolithic Nandi statue descending.' },
          { time: '13:30', title: 'Traditional Banana-Leaf Meal & Mysore Pak', cat: 'Food & Dining', costUSD: 5, notes: 'Visit Guru Sweet Mart for fresh warm ghee Mysore Pak.' },
          { time: '16:30', title: 'Mysore Palace & Devaraja Flower Market', cat: 'Culture & Museums', costUSD: 4, notes: 'Stay until dusk for palace lights & fragrant jasmine stalls.' }
        ]},
        { title: 'Misty Coorg Coffee Hills', items: [
          { time: '09:00', title: 'Dubare Elephant Camp & Riverbank', cat: 'Outdoor & Adventure', costUSD: 8, notes: 'Morning riverside visit along the Cauvery.' },
          { time: '12:30', title: 'Kodagu Homestyle Akki Roti Lunch', cat: 'Food & Dining', costUSD: 6, notes: 'Try local pandi curry or bamboo shoot curry.' },
          { time: '15:30', title: 'Abbey Falls & Coffee Plantation Tour', cat: 'Outdoor & Adventure', costUSD: 6, notes: 'Learn bean-to-cup estate roasting.' },
          { time: '18:00', title: 'Raja\'s Seat Sunset Over Misty Valleys', cat: 'Hidden Gems', costUSD: 1, notes: 'Classic sweeping Western Ghats dusk view.' }
        ]}
      ]
    },
    {
      name: 'Kerala',
      hubCity: 'Kochi, Munnar & Alleppey',
      airport: 'COK',
      bestTime: 'Sep–Mar',
      tagline: 'Palm-lined emerald backwaters, rolling Munnar tea hills, heritage Fort Kochi cafes, and spiced coastal feasts.',
      highlights: ['Alleppey Backwaters', 'Munnar Tea Gardens', 'Fort Kochi Chinese Nets', 'Varkala Cliffs', 'Periyar Wildlife', 'Athirappilly Falls'],
      localTransport: ['KSRTC hill buses & private cabs between Kochi/Munnar/Thekkady', 'State water ferries (₹6 scenic ride in Alleppey!)', 'Auto-rickshaws & Uber in Kochi', 'Overnight houseboats on Vembanad Lake'],
      airportTransfers: [
        { mode: 'Prepaid Airport Taxi / Uber (COK → Fort Kochi)', time: '60–75 min', costUSD: 14, note: 'Scenic drive past paddy fields into heritage Fort Kochi.' },
        { mode: 'KSRTC AC Low-Floor Bus', time: '75 min', costUSD: 2, note: 'Budget friendly into Ernakulam & Fort Kochi.' }
      ],
      dishes: [
        { name: 'Appam & Coconut Vegetable/Chicken Stew', local: 'അപ്പം സ്റ്റൂ', emoji: '🥥', category: 'Breakfast', spice: 'Mild', dietary: ['Vegan option', 'Gluten-Free'], priceUSD: 3, desc: 'Lacy-edged fermented rice hoppers with pillowy centers dunked into fragrant cardamom-coconut milk stew.', ingredients: 'Rice flour, coconut milk, shallots, curry leaves, black pepper', where: 'Kashi Art Café, Dhe Puttu, local toddy shops', tip: 'Order egg appam for a golden yolk nestled inside!' },
        { name: 'Kerala Sadya (Banana-Leaf Feast)', local: 'സദ്യ', emoji: '🍃', category: 'Main Course', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 4, desc: 'Vibrant vegetarian banquet of 20+ curries, avial, sambar, crispy papadam, and warm payasam dessert served on a fresh banana leaf.', ingredients: 'Red matta rice, coconut, lentils, mango pickle, jaggery payasam', where: 'Brindhavan, Paragon, traditional lunchtime hotels', tip: 'Fold the banana leaf toward you when finished as a sign of joy!' },
        { name: 'Karimeen Pollichathu', local: 'കരിമീൻ പൊള്ളിച്ചത്', emoji: '🐟', category: 'Main Course', spice: 'Medium', dietary: ['Seafood', 'Gluten-Free'], priceUSD: 7, desc: 'Pearl spot fish marinated in tangy red masala and slow-grilled inside a smoky wilted banana leaf.', ingredients: 'Pearl spot fish, shallots, kokum, ginger, chili, banana leaf', where: 'Alleppey houseboats & Kumarakom lakeside eateries', tip: 'Unwrap carefully so the spiced oil doesn\'t splash!' },
        { name: 'Malabar Parotta & Beef/Mushroom Roast', local: 'പൊറോട്ട', emoji: '🫓', category: 'Street Food', spice: 'Spicy', dietary: ['Veg option'], priceUSD: 3.5, desc: 'Flaky spiral-layered griddled flatbread crushed lightly by hand to soak up rich black-pepper curry leaf roast.', ingredients: 'Maida dough, shallots, coconut slices, black pepper, fennel', where: 'Paragon (Kozhikode/Kochi), evening thattukada stalls', tip: 'Best chased with chilled Sulaimani spiced black tea.' }
      ],
      thingsToDo: [
        { title: 'Alleppey Backwater Houseboat / Shikara Cruise', cat: 'Iconic Sights', duration: '5 hrs', priceUSD: 35, time: 'Afternoon', tip: 'Small wooden shikaras slip into quiet palm canals giant houseboats miss.' },
        { title: 'Munnar Tea Gardens & Kolukkumalai Sunrise', cat: 'Outdoor & Adventure', duration: '4 hrs', priceUSD: 14, time: 'Morning', tip: 'World\'s highest organic tea plantation glowing above clouds!' },
        { title: 'Fort Kochi Chinese Fishing Nets & Street Art', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 0, time: 'Evening', tip: 'Explore Jew Town, spice warehouses & sunset silhouettes.' },
        { title: 'Traditional Kathakali & Kalaripayattu Show', cat: 'Nightlife & Entertainment', duration: '2 hrs', priceUSD: 8, time: 'Evening', tip: 'Arrive 45 min early to watch intricate face-makeup art!' },
        { title: 'Varkala Red Cliff Beach & Yoga', cat: 'Wellness & Relaxation', duration: '3 hrs', priceUSD: 0, time: 'Evening', tip: 'Dramatic laterite cliffs hovering above Arabian Sea waves.' }
      ],
      sampleDays: [
        { title: 'Fort Kochi Heritage & Fishing Nets', items: [
          { time: '09:00', title: 'Fort Kochi Lanes & Jew Town Spice Market', cat: 'Culture & Museums', costUSD: 2, notes: 'Dutch Palace, Paradesi Synagogue & antique shops.' },
          { time: '13:00', title: 'Appam, Stew & Kashi Art Café Lunch', cat: 'Food & Dining', costUSD: 7, notes: 'Relax in a leafy courtyard gallery.' },
          { time: '17:00', title: 'Chinese Fishing Nets Sunset & Kathakali Show', cat: 'Iconic Sights', costUSD: 8, notes: 'Unforgettable cultural evening.' }
        ]},
        { title: 'Munnar Emerald Tea Hills', items: [
          { time: '08:30', title: 'Eravikulam National Park (Nilgiri Tahr)', cat: 'Outdoor & Adventure', costUSD: 6, notes: 'Misty shola forests and rolling peaks.' },
          { time: '13:00', title: 'Tea Museum Tasting & Sadya Lunch', cat: 'Food & Dining', costUSD: 6, notes: 'Freshly brewed orthodox hill tea.' },
          { time: '16:30', title: 'Top Station & Mattupetty Lake View', cat: 'Hidden Gems', costUSD: 2, notes: 'Sweeping cloud-draped valley views.' }
        ]},
        { title: 'Alleppey Backwater Drift', items: [
          { time: '10:30', title: 'Board Backwater Houseboat / Shikara', cat: 'Iconic Sights', costUSD: 35, notes: 'Float past coconut groves, duck farms & village piers.' },
          { time: '13:30', title: 'Fresh Karimeen Pollichathu Banana-Leaf Lunch', cat: 'Food & Dining', costUSD: 8, notes: 'Cooked fresh onboard with local spices.' },
          { time: '17:30', title: 'Marari Beach Sunset Walk', cat: 'Wellness & Relaxation', costUSD: 0, notes: 'Quiet golden sand strip 25 min away.' }
        ]}
      ]
    },
    {
      name: 'Goa',
      hubCity: 'North & South Goa',
      airport: 'GOI',
      bestTime: 'Nov–Feb',
      tagline: 'Sun-drenched beaches, pastel Portuguese villas, spice plantations, cliffside cafes, and seafood thalis.',
      highlights: ['Old Goa Basilica', 'Fontainhas Latin Quarter', 'Palolem Beach', 'Dudhsagar Falls', 'Chapora Fort', 'Anjuna Market'],
      localTransport: ['Rent a scooter/car (International/Indian DL required!)', 'GoaMiles official app taxis', 'Inter-beach ferry boats across Mandovi/Zuari', 'Bus links between Panaji, Margao & Mapusa'],
      airportTransfers: [
        { mode: 'GoaMiles App / Prepaid Taxi (GOI / GOX)', time: '40–65 min', costUSD: 14, note: 'Transparent app fares from Dabolim (GOI) or Manohar Mopa (GOX).' }
      ],
      dishes: [
        { name: 'Goan Fish Curry Rice & Thali', local: 'Xitt Kodi', emoji: '🍛', category: 'Main Course', spice: 'Medium', dietary: ['Seafood', 'Gluten-Free'], priceUSD: 4.5, desc: 'Tangy coconut-kokum red curry with fresh kingfish, rava-fried mackerel, sol kadhi, and steamed rice.', ingredients: 'Fresh coconut, kokum, Kashmiri chili, kingfish, rice', where: 'Ritz Classic, Vinayak Family Restaurant, Fat Fish', tip: 'Finish with cooling pink kokum sol kadhi!' },
        { name: 'Goan Bebinca & Serradura', local: 'Bebinca', emoji: '🍰', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 3, desc: 'Rich multi-layered caramelized coconut-milk & ghee pudding paired with silky Portuguese biscuit-cream.', ingredients: 'Coconut milk, egg yolk, jaggery, nutmeg, ghee', where: 'Confeitaria 31 de Janeiro (Fontainhas)', tip: 'Warm slice + vanilla ice cream = pure heaven.' },
        { name: 'Goan Prawn Balchão & Poi', local: 'Poi Bread', emoji: '🥖', category: 'Street Food', spice: 'Spicy', dietary: ['Seafood'], priceUSD: 5, desc: 'Fiery sweet-sour pickled prawn relish scooped up with warm puffy local Goan poi flatbread.', ingredients: 'Prawns, toddy vinegar, dried chili, whole-wheat poi', where: 'Mum\'s Kitchen, Fisherman\'s Wharf, local bakeries', tip: 'Listen for the morning bicycle poder horn delivering warm poi!' }
      ],
      thingsToDo: [
        { title: 'Fontainhas Latin Quarter Heritage Walk', cat: 'Culture & Museums', duration: '2 hrs', priceUSD: 0, time: 'Morning', tip: 'Pastel Portuguese alleys, azulejo tiles & heritage bakeries.' },
        { title: 'Palolem & Cola Beach Kayaking', cat: 'Outdoor & Adventure', duration: '3 hrs', priceUSD: 8, time: 'Afternoon', tip: 'South Goa is calm, scenic, and half the crowds of North.' },
        { title: 'Old Goa Churches & Basilica of Bom Jesus', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 0, time: 'Morning', tip: 'UNESCO Baroque architecture dating to 1605.' },
        { title: 'Chapora Fort & Vagator Cliff Sunset', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 0, time: 'Evening', tip: 'Sweep of Arabian Sea waves and palm-draped headlands.' }
      ],
      sampleDays: [
        { title: 'Heritage Panaji & North Goa Cliffs', items: [
          { time: '09:00', title: 'Fontainhas Walk & Old Goa Churches', cat: 'Culture & Museums', costUSD: 0, notes: 'Grab fresh bebinca & espresso in Panaji.' },
          { time: '13:00', title: 'Goan Fish Curry Thali Lunch', cat: 'Food & Dining', costUSD: 5, notes: 'Classic rava fry & sol kadhi.' },
          { time: '17:00', title: 'Chapora Fort & Assagao Cafe Dusk', cat: 'Iconic Sights', costUSD: 10, notes: 'Golden hour overlooking the coast.' }
        ]},
        { title: 'Serene South Goa Beaches', items: [
          { time: '09:30', title: 'Palolem Beach Kayak & Swim', cat: 'Outdoor & Adventure', costUSD: 8, notes: 'Calm crescent bay surrounded by palms.' },
          { time: '13:30', title: 'Beach Shack Seafood & Lime Soda', cat: 'Food & Dining', costUSD: 9, notes: 'Toes-in-the-sand afternoon chill.' },
          { time: '17:30', title: 'Cabo de Rama Cliff Sunset', cat: 'Hidden Gems', costUSD: 0, notes: 'Breathtaking quiet headland panorama.' }
        ]}
      ]
    },
    {
      name: 'Rajasthan',
      hubCity: 'Jaipur, Udaipur & Jodhpur',
      airport: 'JAI',
      bestTime: 'Oct–Mar',
      tagline: 'Sandstone hill forts, shimmering desert lakes, blue Brahmin lanes, royal havelis, and spicy thalis.',
      highlights: ['Amber Fort', 'City Palace Udaipur', 'Mehrangarh Fort', 'Jaisalmer Golden Fort', 'Pushkar Lake', 'Hawa Mahal'],
      localTransport: ['Indian Railways links Jaipur, Jodhpur, Udaipur & Jaisalmer', 'Uber/Ola/auto-rickshaws in major cities', 'Private car + driver great for multi-city desert loops'],
      airportTransfers: [
        { mode: 'Uber / Ola / Prepaid Taxi (JAI → Pink City)', time: '25–35 min', costUSD: 5, note: 'Quick easy ride into C-Scheme or Old Jaipur.' }
      ],
      dishes: [
        { name: 'Dal Baati Churma', local: 'दाल बाटी चूरमा', emoji: '🍲', category: 'Main Course', spice: 'Medium', dietary: ['Veg'], priceUSD: 4, desc: 'Ghee-dipped baked whole-wheat spheres crushed into spiced five-lentil dal alongside sweet nutty churma.', ingredients: 'Whole wheat, pure ghee, panchmel dal, jaggery, cardamom', where: 'Chokhi Dhani, Laxmi Misthan Bhandar (Jaipur)', tip: 'Generous ghee is the proud heart of Rajasthani hospitality!' },
        { name: 'Pyaaz Kachori & Mirchi Vada', local: 'प्याज कचौरी', emoji: '🥟', category: 'Street Food', spice: 'Spicy', dietary: ['Veg'], priceUSD: 1, desc: 'Flaky deep-fried pastry stuffed with spiced caramelized onion filling, paired with sweet tamarind chutney.', ingredients: 'Flour, onion, fennel, coriander seeds, hing, chili', where: 'Rawat Mishthan Bhandar (Jaipur), Janta Sweet Home (Jodhpur)', tip: 'Best breakfast snack with hot masala chai.' },
        { name: 'Ghewar & Mawa Kachori', local: 'घेवर', emoji: '🍯', category: 'Dessert', spice: 'Mild', dietary: ['Veg'], priceUSD: 2.5, desc: 'Crisp honeycomb-disc pastry soaked in saffron syrup and crowned with thick rabri and slivered pistachios.', ingredients: 'Flour, ghee, rabri, saffron, pistachios, rose petals', where: 'LMB (Jaipur), local halwais across Jodhpur', tip: 'Try malai ghewar during festive autumn months!' }
      ],
      thingsToDo: [
        { title: 'Amber Fort & Sheesh Mahal (Jaipur)', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 7, time: 'Morning', tip: 'Pair with Panna Meena ka Kund stepwell right below!' },
        { title: 'Lake Pichola Sunset Boat (Udaipur)', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 9, time: 'Evening', tip: 'White marble palaces glowing gold on glassy water.' },
        { title: 'Mehrangarh Fort & Blue City Walk (Jodhpur)', cat: 'Culture & Museums', duration: '3.5 hrs', priceUSD: 8, time: 'Morning', tip: 'One of India\'s most awe-inspiring hilltop citadels.' },
        { title: 'Sam Sand Dunes Camel & Starlight Camp (Jaisalmer)', cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: 35, time: 'Evening', tip: 'Pick quieter Khuri/non-crowded camps for stargazing.' }
      ],
      sampleDays: [
        { title: 'Jaipur Forts & Pink City Bazaars', items: [
          { time: '08:30', title: 'Amber Fort & Panna Meena Stepwell', cat: 'Iconic Sights', costUSD: 7, notes: 'Beat midday sun at the mirror palace.' },
          { time: '12:30', title: 'Dal Baati Churma Thali Lunch', cat: 'Food & Dining', costUSD: 6, notes: 'Traditional Rajasthani feast.' },
          { time: '15:30', title: 'Hawa Mahal & Jantar Mantar', cat: 'Iconic Sights', costUSD: 5, notes: 'Snap photos from the opposite rooftop cafe.' },
          { time: '18:30', title: 'Johari Bazaar & Nahargarh Night Panorama', cat: 'Shopping & Markets', costUSD: 10, notes: 'Glow of the entire Pink City below.' }
        ]},
        { title: 'Jodhpur Blue City & Umaid Bhawan', items: [
          { time: '09:00', title: 'Mehrangarh Fort & Zip/Walk Views', cat: 'Iconic Sights', costUSD: 8, notes: 'Audio guide brings every courtyard alive.' },
          { time: '13:00', title: 'Mirchi Vada & Makhaniya Lassi', cat: 'Food & Dining', costUSD: 3, notes: 'Clock Tower market legend!' },
          { time: '16:30', title: 'Toorji Ka Jhalra Stepwell & Blue Lanes', cat: 'Hidden Gems', costUSD: 0, notes: 'Indigo alleys & rooftop cafes.' }
        ]}
      ]
    },
    {
      name: 'Tamil Nadu',
      hubCity: 'Chennai, Madurai & Mahabalipuram',
      airport: 'MAA',
      bestTime: 'Nov–Feb',
      tagline: 'Soaring rainbow Dravidian gopurams, bronze Chola art, rocky coastal reliefs, and fiery Chettinad kitchens.',
      highlights: ['Meenakshi Amman Temple', 'Mahabalipuram Shore Temple', 'Brihadeeswarar Temple', 'Ooty Nilgiri Train', 'Pondicherry Promenade', 'Kanyakumari'],
      localTransport: ['Chennai Metro & MRTS coastal rail', 'Frequent express buses & trains across temples', 'Uber, Ola & Rapido'],
      airportTransfers: [
        { mode: 'Chennai Metro Blue Line (MAA → City)', time: '25–35 min', costUSD: 1, note: 'Direct inside the airport complex — unbeatable!' }
      ],
      dishes: [
        { name: 'Idli, Medu Vada & Sambar', local: 'இட்லி சாம்பார்', emoji: '⚪', category: 'Breakfast', spice: 'Mild', dietary: ['Vegan', 'Gluten-Free'], priceUSD: 1.5, desc: 'Cloud-soft steamed rice cakes and crisp lentil doughnuts dunked in steaming drumstick-shallot sambar.', ingredients: 'Rice, urad dal, tamarind, curry leaves, coconut chutney', where: 'Murugan Idli Shop, Ratna Café (Chennai)', tip: 'Pour hot sambar right over your idlis ("sambar idli" style)!' },
        { name: 'Madurai Jigarthanda', local: 'ஜிகர்தண்டா', emoji: '🥤', category: 'Beverage', spice: 'Mild', dietary: ['Veg', 'Gluten-Free'], priceUSD: 1.5, desc: 'Cooling dessert drink layered with almond gum (badam pisin), sarsaparilla syrup, thickened milk & homemade ice cream.', ingredients: 'Almond gum, nannari syrup, reduced milk, khoya ice cream', where: 'Famous Jigarthanda (Madurai)', tip: 'Literal translation: "Heart Cooler" — priceless on warm afternoons!' },
        { name: 'Chettinad Curry & Kothu Parotta', local: 'கொத்து பரோட்டா', emoji: '🍛', category: 'Main Course', spice: 'Spicy', dietary: ['Veg option'], priceUSD: 3.5, desc: 'Flaky parotta rhythmically chopped on a hot iron griddle with aromatic spices, curry leaves & roasted masala.', ingredients: 'Parotta, star anise, kalpasi stone flower, black pepper, onions', where: 'Karaikudi, Madurai evening stalls', tip: 'You\'ll hear the musical metal clang from down the street!' }
      ],
      thingsToDo: [
        { title: 'Meenakshi Amman Temple (Madurai)', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 1, time: 'Evening', tip: 'Dazzling sculpted towers; witness the lively 9 PM procession.' },
        { title: 'Mahabalipuram Shore Temple & Stone Reliefs', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 7, time: 'Morning', tip: '7th-century granite wonders right on the Bay of Bengal.' },
        { title: 'Brihadeeswarar Chola Temple (Thanjavur)', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 0, time: 'Afternoon', tip: 'UNESCO architectural marvel over 1,000 years old.' },
        { title: 'Ooty Nilgiri Mountain Toy Train', cat: 'Day Trips & Excursions', duration: '4 hrs', priceUSD: 6, time: 'Morning', tip: 'UNESCO steam/diesel climb through misty eucalyptus peaks.' }
      ],
      sampleDays: [
        { title: 'Chennai Coast & Mahabalipuram Stones', items: [
          { time: '08:00', title: 'Kapaleeshwarar Temple & Mylapore Filter Coffee', cat: 'Culture & Museums', costUSD: 3, notes: 'Vibrant kolams, jasmine stalls & classic breakfast.' },
          { time: '11:30', title: 'Mahabalipuram Shore Temple & Butterball', cat: 'Iconic Sights', costUSD: 7, notes: 'Stunning seaside stone carvings.' },
          { time: '17:30', title: 'Marina / Besant Nagar Beach Sunset', cat: 'Outdoor & Adventure', costUSD: 2, notes: 'Breezy ocean walk & crispy bajji snacks.' }
        ]}
      ]
    },
    {
      name: 'Ladakh & Himachal',
      hubCity: 'Leh, Manali & Dharamshala',
      airport: 'IXL',
      bestTime: 'May–Sep',
      tagline: 'High-altitude cobalt lakes, cliffside Tibetan monasteries, pine valleys, and unforgettable mountain passes.',
      highlights: ['Pangong Tso Lake', 'Nubra Valley', 'Thiksey Monastery', 'Solang Valley', 'Spiti Key Monastery', 'Triund Trek'],
      localTransport: ['Shared taxis / private SUVs required for high passes', 'Acclimatize 48 hrs in Leh before heading to Nubra/Pangong!', 'HRTC Volvo buses link Delhi ↔ Manali/Dharamshala'],
      airportTransfers: [
        { mode: 'Prepaid Union Taxi (IXL → Leh Town)', time: '20 min', costUSD: 6, note: 'Rest peacefully & hydrate well on Day 1 at 3,500m!' }
      ],
      dishes: [
        { name: 'Thukpa & Steamed Momos', local: 'ཐུག་པ་ / མོག་མོག་', emoji: '🥟', category: 'Main Course', spice: 'Medium', dietary: ['Veg option'], priceUSD: 2.5, desc: 'Comforting hand-pulled Himalayan noodle soup paired with pillowy steamed dumplings & fiery sesame chili dip.', ingredients: 'Wheat noodles, local greens, garlic, ginger, chili chutney', where: 'Tibetan Kitchen (Leh), McLeod Ganj cafes', tip: 'Peak post-trek warmth after chilly mountain air!' },
        { name: 'Himachali Siddu & Apricot Juice', local: 'सिद्धू', emoji: '🫓', category: 'Main Course', spice: 'Mild', dietary: ['Veg'], priceUSD: 3, desc: 'Steamed stuffed walnut-and-poppy mountain bun drizzled generously with golden pure ghee.', ingredients: 'Wheat dough, roasted walnut paste, herbs, ghee', where: 'Old Manali & Shimla traditional kitchens', tip: 'Unique to Himachal — pair with local sea-buckthorn juice!' }
      ],
      thingsToDo: [
        { title: 'Thiksey & Hemis Monasteries', cat: 'Culture & Museums', duration: '3.5 hrs', priceUSD: 3, time: 'Morning', tip: 'Hear morning horn chants with snow-peak horizons.' },
        { title: 'Pangong Tso Turquoise Lake Day/Overnight', cat: 'Day Trips & Excursions', duration: '8 hrs', priceUSD: 40, time: 'Morning', tip: 'Color shifts from emerald to deep sapphire by the hour!' },
        { title: 'Shanti Stupa Sunset Above Leh', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: '360° golden light over Indus Valley.' }
      ],
      sampleDays: [
        { title: 'Leh Acclimatization & Stupa Dusk', items: [
          { time: '10:00', title: 'Gentle Walk Through Old Leh Bazaar', cat: 'Culture & Museums', costUSD: 4, notes: 'Hydrate slowly & avoid heavy climbs Day 1.' },
          { time: '13:00', title: 'Thukpa & Momos Lunch', cat: 'Food & Dining', costUSD: 4, notes: 'Sea-buckthorn juice & warm soup.' },
          { time: '17:00', title: 'Shanti Stupa Sunset Panorama', cat: 'Iconic Sights', costUSD: 0, notes: 'Crisp mountain golden hour.' }
        ]}
      ]
    },
    {
      name: 'Maharashtra',
      hubCity: 'Mumbai, Pune & Ajanta-Ellora',
      airport: 'BOM',
      bestTime: 'Oct–Feb',
      tagline: 'Art-Deco seafronts, UNESCO rock-cut caves, Sahyadri monsoon forts, and iconic street food.',
      highlights: ['Gateway of India', 'Marine Drive', 'Ajanta & Ellora Caves', 'Elephanta Caves', 'Lonavala', 'Kala Ghoda'],
      localTransport: ['Mumbai Metro + iconic local trains', 'Kaali-Peeli metered taxis & Uber/Ola', 'Deccan Queen / Vande Bharat train Mumbai↔Pune'],
      airportTransfers: [
        { mode: 'Mumbai Metro Line 3 / Uber (BOM → South Mumbai)', time: '35–60 min', costUSD: 9, note: 'Metro skips peak rush-hour gridlock.' }
      ],
      dishes: [
        { name: 'Vada Pav & Cutting Chai', local: 'वडा पाव', emoji: '🥪', category: 'Street Food', spice: 'Spicy', dietary: ['Vegan'], priceUSD: 0.6, desc: 'Mumbai\'s legendary spicy fried potato fritter tucked inside soft pav bun with fiery dry garlic chutney & green chili.', ingredients: 'Potato, besan batter, pav bun, garlic-coconut chutney', where: 'Ashok Vada Pav (Dadar), Anand Stall', tip: 'Iconic sub-$1 heartbeat of Mumbai!' },
        { name: 'Pav Bhaji & Misal Pav', local: 'पाव भाजी', emoji: '🍛', category: 'Street Food', spice: 'Medium', dietary: ['Veg'], priceUSD: 2.5, desc: 'Buttery mashed spiced vegetable medley topped with lime & onions beside toasted buns.', ingredients: 'Tomatoes, peas, potatoes, butter, pav bhaji masala', where: 'Sardar, Cannon Pav Bhaji, Juhu Beach stalls', tip: 'Try Pune\'s fiery sprouted-moth Misal Pav for breakfast too!' }
      ],
      thingsToDo: [
        { title: 'Gateway of India & Kala Ghoda Art Walk', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 0, time: 'Morning', tip: 'Gorgeous Gothic & Art-Deco architecture.' },
        { title: 'Marine Drive Sunset ("Queen\'s Necklace")', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Sit along the sea wall as city lights curve across the bay.' },
        { title: 'Ajanta & Ellora Caves (UNESCO)', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 14, time: 'Morning', tip: 'Monolithic Kailasa Temple carved top-down from a single cliff!' }
      ],
      sampleDays: [
        { title: 'South Mumbai Heritage & Seafront', items: [
          { time: '09:00', title: 'Gateway of India & Colaba Causeway', cat: 'Iconic Sights', costUSD: 0, notes: 'Walk past Taj Mahal Palace & heritage cafes.' },
          { time: '13:00', title: 'Vada Pav, Pav Bhaji & Irani Chai', cat: 'Food & Dining', costUSD: 5, notes: 'Britannia & Co. or Kala Ghoda lunch.' },
          { time: '17:30', title: 'Marine Drive & Chowpatty Dusk', cat: 'Outdoor & Adventure', costUSD: 2, notes: 'Sea breeze & glowing curve of skyscrapers.' }
        ]}
      ]
    },
    {
      name: 'West Bengal',
      hubCity: 'Kolkata & Darjeeling',
      airport: 'CCU',
      bestTime: 'Oct–Mar',
      tagline: 'Literary tram avenues, grand colonial arches, misty Himalayan tea gardens, and legendary sweet shops.',
      highlights: ['Victoria Memorial', 'Howrah Bridge', 'Darjeeling Tiger Hill', 'Sundarbans', 'Park Street', 'College Street'],
      localTransport: ['Kolkata Metro (India\'s first!) + yellow taxis & ferries', 'NJP rail / Bagdogra flight for Darjeeling hills'],
      airportTransfers: [
        { mode: 'Prepaid Taxi / Uber (CCU → Park Street)', time: '35–50 min', costUSD: 6, note: 'Smooth ride into central Kolkata.' }
      ],
      dishes: [
        { name: 'Kolkata Kathi Roll & Phuchka', local: 'কাঠি রোল / ফুচকা', emoji: '🌯', category: 'Street Food', spice: 'Medium', dietary: ['Veg option'], priceUSD: 1.5, desc: 'Flaky egg-paratha rolled around smoky spiced kebabs or paneer with crisp onions, lime & green chili.', ingredients: 'Flaky paratha, spiced filling, lime, chat masala', where: 'Nizam\'s, Kusum Rolls (Park Street)', tip: 'Kolkata\'s tangy tamarind-water phuchkas rival the best in India!' },
        { name: 'Kosha Mangsho, Machher Jhol & Mishti Doi', local: 'মিষ্টি দই', emoji: '🍮', category: 'Main Course', spice: 'Medium', dietary: ['Veg option (Mishti Doi)'], priceUSD: 5, desc: 'Slow-caramelized spiced gravy followed by terracotta-set creamy caramelized sweet yogurt & spongy rasgulla.', ingredients: 'Mustard oil, caramelized onion, yogurt, palm jaggery (nolen gur)', where: '6 Ballygunge Place, Balaram Mullick & Radharaman Mullick', tip: 'Winter brings heavenly seasonal date-palm jaggery sweets!' }
      ],
      thingsToDo: [
        { title: 'Victoria Memorial & Hooghly Ferry', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 3, time: 'Morning', tip: 'Morning light across marble domes and manicured lawns.' },
        { title: 'Darjeeling Toy Train & Sunrise Tea Hills', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 12, time: 'Morning', tip: 'Watch Kanchenjunga turn rosy pink from Tiger Hill!' }
      ],
      sampleDays: [
        { title: 'City of Joy Heritage & Sweet Crawl', items: [
          { time: '09:00', title: 'Victoria Memorial & St. Paul\'s Cathedral', cat: 'Iconic Sights', costUSD: 3, notes: 'Leafy Maidan avenues.' },
          { time: '13:00', title: 'Bengali Thali & Mishti Doi Lunch', cat: 'Food & Dining', costUSD: 6, notes: 'Classic Park Street or Ballygunge kitchen.' },
          { time: '17:00', title: 'Prinsep Ghat & Howrah Bridge Twilight', cat: 'Hidden Gems', costUSD: 1, notes: 'Rowboat ride overlooking the lit steel span.' }
        ]}
      ]
    },
    {
      name: 'Uttarakhand',
      hubCity: 'Rishikesh, Mussoorie & Nainital',
      airport: 'DED',
      bestTime: 'Sep–Jun',
      tagline: 'Sacred emerald rivers, yoga sanctuaries, misty pine ridges, and Himalayan trekking gateways.',
      highlights: ['Rishikesh Ganga Aarti', 'Laxman Jhula', 'Nainital Lake', 'Mussoorie Mall Road', 'Jim Corbett Safari', 'Valley of Flowers'],
      localTransport: ['Dehradun Airport (DED) serves Rishikesh & Mussoorie', 'Local shared jeeps & cabs across hill towns'],
      airportTransfers: [
        { mode: 'Airport Taxi (DED → Rishikesh)', time: '35 min', costUSD: 10, note: 'Easy scenic drive straight to Tapovan / Triveni Ghat.' }
      ],
      dishes: [
        { name: 'Garhwali Thali, Aloo Ke Gutke & Bal Mithai', local: 'आलू के गुटके', emoji: '🥘', category: 'Main Course', spice: 'Medium', dietary: ['Veg', 'Gluten-Free'], priceUSD: 3, desc: 'Spiced roasted mountain potatoes tossed in jakhia seeds alongside brown chocolate-like khoya fudge coated in sugar pearls.', ingredients: 'Hill potatoes, jakhia, red chili, roasted khoya', where: 'Chotiwala (Rishikesh), Almora/Nainital sweet shops', tip: 'Pair with crisp mint lemonade by the turquoise Ganga!' }
      ],
      thingsToDo: [
        { title: 'Evening Ganga Aarti at Triveni / Parmarth Niketan', cat: 'Iconic Sights', duration: '1.5 hrs', priceUSD: 0, time: 'Evening', tip: 'Hundreds of glowing floating diyas reflected in the river.' },
        { title: 'White-Water River Rafting (Shivpuri → Rishikesh)', cat: 'Outdoor & Adventure', duration: '3 hrs', priceUSD: 14, time: 'Morning', tip: 'Thrilling Grade II–III rapids framed by forested hills.' }
      ],
      sampleDays: [
        { title: 'Rishikesh Yoga, Rapids & River Dusk', items: [
          { time: '07:30', title: 'Sunrise Yoga & Riverside Cafe Breakfast', cat: 'Wellness & Relaxation', costUSD: 6, notes: 'Tapovan overlooks lush Himalayan foothills.' },
          { time: '10:30', title: 'Shivpuri Ganga Rafting Adventure', cat: 'Outdoor & Adventure', costUSD: 14, notes: 'Book licensed operators.' },
          { time: '17:30', title: 'Ganga Aarti Lamp Ceremony', cat: 'Iconic Sights', costUSD: 0, notes: 'Peaceful spiritual crescendo at dusk.' }
        ]}
      ]
    },
    {
      name: 'Gujarat',
      hubCity: 'Ahmedabad, Kutch & Gir',
      airport: 'AMD',
      bestTime: 'Nov–Feb',
      tagline: 'Shimmering white salt desert, carved stepwells, Asiatic lions, and vibrant woven textiles.',
      highlights: ['Rann of Kutch', 'Statue of Unity', 'Adalaj Stepwell', 'Gir National Park', 'Sabarmati Ashram', 'Somnath Temple'],
      localTransport: ['Ahmedabad Metro + BRTS', 'Express trains to Rajkot, Bhuj & Surat'],
      airportTransfers: [
        { mode: 'Uber / Ola / AMTS (AMD → Old City)', time: '25 min', costUSD: 4, note: 'Fast ride to Heritage Pols & Riverfront.' }
      ],
      dishes: [
        { name: 'Gujarati Thali, Khaman Dhokla & Fafda-Jalebi', local: 'ખમણ ઢોકળા', emoji: '🟨', category: 'Main Course', spice: 'Mild', dietary: ['Veg'], priceUSD: 3.5, desc: 'Fluffy sweet-tangy steamed gram-flour cakes tempered with mustard seeds & green chilies, alongside an endless royal vegetarian thali.', ingredients: 'Gram flour, mustard seeds, curry leaves, saffron jalebi', where: 'Agashiye, Gordhan Thal, Manek Chowk Night Market', tip: 'Manek Chowk transforms from jewelry market to electric food street after 9 PM!' }
      ],
      thingsToDo: [
        { title: 'Adalaj Stepwell & Old City Pol Walk', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 0, time: 'Morning', tip: 'Intricate 5-story carved sandstone oasis!' },
        { title: 'Great Rann of Kutch Full-Moon Desert', cat: 'Day Trips & Excursions', duration: '6 hrs', priceUSD: 20, time: 'Evening', tip: 'Endless glowing white salt flats under winter skies.' }
      ],
      sampleDays: [
        { title: 'Ahmedabad Heritage & Night Market', items: [
          { time: '09:00', title: 'Sabarmati Ashram & Adalaj Stepwell', cat: 'Iconic Sights', costUSD: 0, notes: 'Serene riverfront morning.' },
          { time: '13:00', title: 'Traditional Unlimited Gujarati Thali', cat: 'Food & Dining', costUSD: 6, notes: 'Sweet, savory & tangy balance.' },
          { time: '21:00', title: 'Manek Chowk Street Food Feast', cat: 'Nightlife & Entertainment', costUSD: 4, notes: 'Legendary late-night Ahmedabad ritual.' }
        ]}
      ]
    },
    {
      name: 'Meghalaya & Northeast',
      hubCity: 'Shillong, Cherrapunji & Dawki',
      airport: 'GAU',
      bestTime: 'Oct–Apr',
      tagline: 'Living root bridges woven by centuries, crystal-clear glass rivers, misty waterfalls, and indie music cafes.',
      highlights: ['Living Root Bridges', 'Dawki Crystal River', 'Nohkalikai Falls', 'Mawlynnong Village', 'Shillong Peak'],
      localTransport: ['Fly to Guwahati (GAU) then scenic 3-hr hill drive to Shillong', 'Private cab/shared sumo best for Cherrapunji & Dawki'],
      airportTransfers: [
        { mode: 'Shared Cab / Private SUV (GAU → Shillong)', time: '3 hrs', costUSD: 12, note: 'Stop beside turquoise Umiam Lake along the climb!' }
      ],
      dishes: [
        { name: 'Jadoh, Dohneiiong & Fresh Pineapple', local: 'Jadoh', emoji: '🍚', category: 'Main Course', spice: 'Medium', dietary: ['Gluten-Free'], priceUSD: 3, desc: 'Fragrant Khasi turmeric rice simmered with spices, roasted black-sesame curries, and sweet misty-hill pineapples.', ingredients: 'Short-grain rice, turmeric, black sesame, ginger', where: 'Jadoh stalls in Police Bazar & Trattoria Shillong', tip: 'Pair with piping warm spiced hill tea at Dylan\'s Café.' }
      ],
      thingsToDo: [
        { title: 'Double-Decker Living Root Bridge Hike', cat: 'Outdoor & Adventure', duration: '5 hrs', priceUSD: 5, time: 'Morning', tip: '3,500 scenic steps down to Nongriat — wear grippy shoes!' },
        { title: 'Dawki Umngot Crystal River Boating', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 10, time: 'Morning', tip: 'Boats appear to float on mid-air over crystal pebbles.' }
      ],
      sampleDays: [
        { title: 'Waterfalls & Living Bridges', items: [
          { time: '09:00', title: 'Nohkalikai Falls & Mawsmai Cave', cat: 'Iconic Sights', costUSD: 4, notes: 'Dramatic turquoise plunge pool.' },
          { time: '13:30', title: 'Khasi Jadoh Lunch & Local Cafe', cat: 'Food & Dining', costUSD: 4, notes: 'Warm hospitality in Cherrapunji.' }
        ]}
      ]
    },
    {
      name: 'Telangana & Andhra',
      hubCity: 'Hyderabad, Vizag & Araku',
      airport: 'HYD',
      bestTime: 'Oct–Feb',
      tagline: 'Grand pearl palaces, legendary saffron dum biryani, misty Araku coffee hills, and coastal temples.',
      highlights: ['Charminar', 'Golconda Fort', 'Ramoji Film City', 'Araku Valley', 'Tirupati', 'Hussain Sagar'],
      localTransport: ['Hyderabad Metro + Pushpak airport buses', 'Uber, Ola & Rapido', 'Vande Bharat rail across Hyderabad ↔ Vizag'],
      airportTransfers: [
        { mode: 'Pushpak AC Airport Bus (HYD → City)', time: '45 min', costUSD: 3, note: 'Direct reliable coaches to Gachibowli, Secunderabad & JBS.' }
      ],
      dishes: [
        { name: 'Hyderabadi Dum Biryani & Irani Chai', local: 'హైదరాబాదీ బిర్యానీ', emoji: '🍚', category: 'Main Course', spice: 'Spicy', dietary: ['Veg option', 'Gluten-Free'], priceUSD: 4, desc: 'Fragrant saffron-mint sealed basmati rice paired with rich mirchi ka salan and crisp Osmania biscuits + creamy Irani chai.', ingredients: 'Aged basmati, saffron, caramelized onion, mint, cardamom', where: 'Shadab, Bawarchi, Nimrah Café (Charminar)', tip: 'Morning chai at Nimrah facing Charminar is pure Hyderabadi magic!' }
      ],
      thingsToDo: [
        { title: 'Charminar, Laad Bazaar & Chowmahalla Palace', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 4, time: 'Morning', tip: 'Glass bangles, pearl shops & Nizam royal chandeliers.' },
        { title: 'Golconda Fort Sunset & Acoustic Clap', cat: 'Culture & Museums', duration: '2.5 hrs', priceUSD: 4, time: 'Evening', tip: 'Clap beneath the dome — hear it echo at the summit 1km up!' }
      ],
      sampleDays: [
        { title: 'Royal Hyderabad & Dum Biryani', items: [
          { time: '08:30', title: 'Charminar & Nimrah Irani Chai', cat: 'Iconic Sights', costUSD: 2, notes: 'Fresh Osmania biscuits warm off the tray.' },
          { time: '13:00', title: 'Authentic Dum Biryani Feast', cat: 'Food & Dining', costUSD: 5, notes: 'Top with Double ka Meetha dessert.' },
          { time: '16:30', title: 'Golconda Fort Climb & Sunset', cat: 'Culture & Museums', costUSD: 4, notes: 'Panoramic city views at dusk.' }
        ]}
      ]
    }
  ],

  US: [
    {
      name: 'California',
      hubCity: 'San Francisco, LA & Yosemite',
      airport: 'SFO',
      bestTime: 'Apr–Jun, Sep–Oct',
      tagline: 'Golden Gate fog, coastal Highway 1 cliffs, towering redwoods, Hollywood, and tacos by the Pacific.',
      highlights: ['Golden Gate Bridge', 'Yosemite Valley', 'Big Sur', 'Santa Monica Pier', 'Napa Valley', 'Joshua Tree'],
      localTransport: ['BART & Muni cable cars in SF', 'Rental car essential for Highway 1, Yosemite & LA'],
      airportTransfers: [{ mode: 'BART Rail (SFO → Downtown SF)', time: '30 min', costUSD: 11, note: 'Fastest skip-traffic link straight to Union Square.' }],
      dishes: [
        { name: 'Mission Burrito & Sourdough Clam Chowder', local: 'CA Classic', emoji: '🌯', category: 'Main Course', spice: 'Medium', dietary: ['Veg option'], priceUSD: 13, desc: 'Warm giant tortilla packed with rice, beans, guacamole & salsa, or creamy chowder inside crisp SF sourdough bread bowl.', ingredients: 'Sourdough, avocado, cilantro, lime, grilled fillings', where: 'La Taqueria (Mission), Boudin Bakery (Fisherman\'s Wharf)', tip: 'Add fresh Baja fish tacos along the SoCal coast!' }
      ],
      thingsToDo: [
        { title: 'Golden Gate Bridge & Crissy Field', cat: 'Iconic Sights', duration: '2 hrs', priceUSD: 0, time: 'Morning', tip: 'Bring a light jacket — SF summer fog rolls in fast!' },
        { title: 'Yosemite Glacier Point & El Capitan', cat: 'Day Trips & Excursions', duration: '8 hrs', priceUSD: 35, time: 'Morning', tip: 'Check seasonal entry reservations on recreation.gov.' }
      ],
      sampleDays: [
        { title: 'Golden Gate & Mission Eats', items: [
          { time: '09:00', title: 'Golden Gate Bridge & Crissy Field', cat: 'Iconic Sights', costUSD: 0, notes: 'Rent a bike over to Sausalito.' },
          { time: '13:00', title: 'Sourdough Chowder or Mission Burrito', cat: 'Food & Dining', costUSD: 15, notes: 'Stroll colorful Clarion Alley murals.' },
          { time: '17:00', title: 'Cable Car & Twin Peaks Sunset', cat: 'Iconic Sights', costUSD: 8, notes: 'Sweeping bay skyline panorama.' }
        ]}
      ]
    },
    {
      name: 'Florida',
      hubCity: 'Miami & Orlando',
      airport: 'MIA',
      bestTime: 'Nov–Apr',
      tagline: 'Pastel Art-Deco beaches, Everglades airboats, Cuban espresso windows, and world-famous theme parks.',
      highlights: ['South Beach', 'Wynwood Walls', 'Everglades Park', 'Florida Keys', 'Walt Disney World'],
      localTransport: ['Brightline high-speed train links Miami ↔ Orlando!', 'Metrorail + rideshare'],
      airportTransfers: [{ mode: 'Metrorail / Uber (MIA → South Beach)', time: '25 min', costUSD: 22, note: 'Direct bridge views into Miami Beach.' }],
      dishes: [
        { name: 'Cuban Sandwich & Key Lime Pie', local: 'Cubano', emoji: '🥪', category: 'Main Course', spice: 'Mild', dietary: ['Veg option (pie)'], priceUSD: 12, desc: 'Pressed crispy Cuban bread stuffed with pickles, Swiss & mustard followed by tart silky Key lime pie.', ingredients: 'Cuban bread, lime custard, graham crust', where: 'Versailles (Little Havana), Joe\'s Stone Crab', tip: 'Grab a sweet cafecito from a sidewalk ventanita!' }
      ],
      thingsToDo: [
        { title: 'Art Deco Historic District & South Beach', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 0, time: 'Morning', tip: 'Ocean Drive glows softly at sunrise.' },
        { title: 'Wynwood Walls Street Art & Little Havana', cat: 'Culture & Museums', duration: '3 hrs', priceUSD: 12, time: 'Afternoon', tip: 'Live salsa & Domino Park chess players.' }
      ],
      sampleDays: [
        { title: 'Miami Art Deco & Cuban Flavors', items: [
          { time: '09:00', title: 'South Beach Walk & Ocean Drive', cat: 'Iconic Sights', costUSD: 0, notes: 'Morning turquoise water.' },
          { time: '13:00', title: 'Cubano Lunch in Little Havana', cat: 'Food & Dining', costUSD: 14, notes: 'Finish with fresh Key lime pie.' },
          { time: '16:30', title: 'Wynwood Walls Murals', cat: 'Culture & Museums', costUSD: 12, notes: 'Trendy galleries & coffee.' }
        ]}
      ]
    },
    {
      name: 'Hawaii',
      hubCity: 'Oahu & Maui',
      airport: 'HNL',
      bestTime: 'Apr–May, Sep–Nov',
      tagline: 'Volcanic emerald ridges, sea-turtle reefs, golden shave ice, and swaying Pacific sunsets.',
      highlights: ['Waikiki Beach', 'Diamond Head', 'Road to Hana', 'Haleakalā Sunrise', 'North Shore'],
      localTransport: ['TheBus on Oahu ($3 cap) or rental car for island loops'],
      airportTransfers: [{ mode: 'Uber / Shuttle (HNL → Waikiki)', time: '25 min', costUSD: 28, note: 'Smooth scenic coastal drive.' }],
      dishes: [
        { name: 'Ahi Poke Bowl & Hawaiian Shave Ice', local: 'Poke', emoji: '🐟', category: 'Main Course', spice: 'Mild', dietary: ['Seafood', 'Gluten-Free'], priceUSD: 15, desc: 'Fresh diced tuna marinated in sesame, shoyu & green onion over warm rice, chased by rainbow tropical shave ice.', ingredients: 'Fresh ahi tuna, sesame oil, sea salt, mango syrup', where: 'Ono Seafood, Matsumoto Shave Ice (North Shore)', tip: 'Pick authentic fish-counter poke over mainland chains!' }
      ],
      thingsToDo: [
        { title: 'Diamond Head Crater Sunrise Hike', cat: 'Outdoor & Adventure', duration: '2 hrs', priceUSD: 5, time: 'Morning', tip: 'Reserve state park entry slot online ahead.' },
        { title: 'North Shore Sea Turtles & Snorkel', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 0, time: 'Afternoon', tip: 'Keep respectful 10-ft distance from resting turtles!' }
      ],
      sampleDays: [
        { title: 'Waikiki Peaks & Pacific Dusk', items: [
          { time: '07:00', title: 'Diamond Head Crater Hike', cat: 'Outdoor & Adventure', costUSD: 5, notes: 'Breathtaking 360° reef views.' },
          { time: '12:30', title: 'Fresh Poke Bowl & Shave Ice', cat: 'Food & Dining', costUSD: 18, notes: 'Local island favorite.' },
          { time: '17:30', title: 'Waikiki Beach Sunset', cat: 'Iconic Sights', costUSD: 0, notes: 'Watch outrigger canoes drift past.' }
        ]}
      ]
    }
  ],

  JP: [
    {
      name: 'Osaka & Kansai',
      hubCity: 'Osaka, Nara & Kobe',
      airport: 'KIX',
      bestTime: 'Mar–May, Oct–Nov',
      tagline: 'Japan\'s street-food capital packed with crackling takoyaki, glowing canals, castles, and bowing Nara deer.',
      highlights: ['Dotonbori Neon', 'Osaka Castle', 'Kuromon Market', 'Nara Deer Park', 'Shinsekai'],
      localTransport: ['Osaka Metro + ICOCA card', 'JR Rapid Express links Osaka ↔ Kyoto ↔ Nara in <45 min!'],
      airportTransfers: [{ mode: 'Nankai Rapi:t Express (KIX → Namba)', time: '34 min', costUSD: 10, note: 'Retro futuristic blue train directly into Dotonbori!' }],
      dishes: [
        { name: 'Takoyaki & Kushikatsu Skewers', local: 'たこ焼き / 串カツ', emoji: '🐙', category: 'Street Food', spice: 'Mild', dietary: ['Seafood', 'Veg skewers'], priceUSD: 6, desc: 'Piping molten octopus batter balls and crisp panko-fried seasonal skewers dipped in tangy savory sauce.', ingredients: 'Octopus, dashi batter, bonito flakes, panko', where: 'Dotonbori & Shinsekai alleys', tip: 'Golden rule of Kushikatsu: NO double-dipping in communal sauce!' }
      ],
      thingsToDo: [
        { title: 'Osaka Castle Grounds & Museum', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 4, time: 'Morning', tip: 'Stroll Nishinomaru Garden during cherry blossom season.' },
        { title: 'Nara Park & Todai-ji Giant Buddha', cat: 'Day Trips & Excursions', duration: '5 hrs', priceUSD: 12, time: 'Morning', tip: 'Bow gently to the friendly deer before giving crackers!' }
      ],
      sampleDays: [
        { title: 'Kitchen of Japan & Neon Canals', items: [
          { time: '09:30', title: 'Osaka Castle & Morning Park', cat: 'Iconic Sights', costUSD: 4, notes: 'Scenic moat walks.' },
          { time: '12:30', title: 'Kuromon Ichiba Market Grazing', cat: 'Food & Dining', costUSD: 18, notes: 'Fresh grilled scallops, strawberries & wagyu skewers.' },
          { time: '18:30', title: 'Dotonbori Canal, Takoyaki & Okonomiyaki', cat: 'Nightlife & Entertainment', costUSD: 16, notes: 'Iconic Glico Running Man glow.' }
        ]}
      ]
    },
    {
      name: 'Hokkaido',
      hubCity: 'Sapporo, Otaru & Furano',
      airport: 'CTS',
      bestTime: 'Jan–Feb (Snow) · Jun–Aug (Flowers)',
      tagline: 'Powder-snow festivals, lavender summer valleys, miso butter ramen, and rich Hokkaido milk ice cream.',
      highlights: ['Otaru Canal', 'Sapporo Snow Festival', 'Furano Lavender Fields', 'Noboribetsu Onsen', 'Blue Pond Biei'],
      localTransport: ['JR Hokkaido trains link New Chitose, Sapporo & Otaru', 'Rental car best for Furano/Biei flower loops'],
      airportTransfers: [{ mode: 'JR Rapid Airport Train (CTS → Sapporo)', time: '37 min', costUSD: 8, note: 'Smooth every 12 minutes.' }],
      dishes: [
        { name: 'Sapporo Miso Butter Corn Ramen', local: '札幌味噌ラーメン', emoji: '🍜', category: 'Main Course', spice: 'Mild', dietary: ['Veg option'], priceUSD: 9, desc: 'Nutty rich fermented miso broth crowned with sweet Hokkaido butter, charred corn, and springy curly noodles.', ingredients: 'Miso, butter, sweet corn, scallions, noodles', where: 'Susukino Ramen Alley (Ganso Ramen Yokocho)', tip: 'Follow with creamy Hokkaido milk soft serve!' }
      ],
      thingsToDo: [
        { title: 'Otaru Gas-Lit Canal & Glass Workshops', cat: 'Hidden Gems', duration: '4 hrs', priceUSD: 10, time: 'Afternoon', tip: 'Magical at twilight over gentle snowfall.' },
        { title: 'Shiroi Koibito Park & Mt. Moiwa Ropeway', cat: 'Iconic Sights', duration: '3 hrs', priceUSD: 14, time: 'Evening', tip: 'Ranked one of Japan\'s top 3 night views!' }
      ],
      sampleDays: [
        { title: 'Sapporo Bowls & Skyline Glow', items: [
          { time: '10:00', title: 'Odori Park & Nijo Seafood Market', cat: 'Food & Dining', costUSD: 16, notes: 'Fresh crab & sweet melon.' },
          { time: '15:00', title: 'Shiroi Koibito Chocolate Factory', cat: 'Culture & Museums', costUSD: 6, notes: 'Whimsical European-style courtyard.' },
          { time: '19:00', title: 'Miso Butter Ramen & Mt. Moiwa View', cat: 'Iconic Sights', costUSD: 20, notes: 'Sweeping sparkling city lights.' }
        ]}
      ]
    }
  ],

  IT: [
    {
      name: 'Tuscany',
      hubCity: 'Florence, Siena & Val d\'Orcia',
      airport: 'FLR',
      bestTime: 'Apr–Jun, Sep–Oct',
      tagline: 'Cypress-lined golden hills, Renaissance domes, medieval hill towns, olive oil tastings, and truffles.',
      highlights: ['Florence Duomo', 'Uffizi Gallery', 'Piazza del Campo Siena', 'San Gimignano', 'Pisa Tower', 'Val d\'Orcia'],
      localTransport: ['Trenitalia regional trains link Florence, Pisa & Siena', 'Rental car unlocks magical Val d\'Orcia hill drives'],
      airportTransfers: [{ mode: 'Tram T2 (FLR → Santa Maria Novella)', time: '22 min', costUSD: 2, note: 'Super smooth right into historic Florence.' }],
      dishes: [
        { name: 'Ribollita, Pici Cacio e Pepe & Cantucci', local: 'Ribollita', emoji: '🍲', category: 'Main Course', spice: 'Mild', dietary: ['Veg'], priceUSD: 14, desc: 'Rustic Tuscan bread-and-bean soup, hand-rolled thick pici pasta, and crunchy almond biscotti.', ingredients: 'Cannellini beans, Tuscan kale, olive oil, bread, almonds', where: 'Oltrarno trattorias (Florence), Siena hills', tip: 'Dip crunchy cantucci straight into sweet dessert Vin Santo!' }
      ],
      thingsToDo: [
        { title: 'Duomo Climb & Piazzale Michelangelo Sunset', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 22, time: 'Evening', tip: 'Golden hour over Florence\'s terracotta dome.' },
        { title: 'Siena & San Gimignano Towers Day Trip', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 45, time: 'Morning', tip: 'Grab award-winning gelato at Gelateria Dondoli!' }
      ],
      sampleDays: [
        { title: 'Florence Renaissance Magic', items: [
          { time: '09:00', title: 'Uffizi Gallery & Ponte Vecchio', cat: 'Culture & Museums', costUSD: 26, notes: 'Botticelli, Da Vinci & goldsmith bridge.' },
          { time: '13:00', title: 'Mercato Centrale Tuscan Lunch', cat: 'Food & Dining', costUSD: 16, notes: 'Artisan cheeses, focaccia & gelato.' },
          { time: '17:30', title: 'Piazzale Michelangelo Sunset', cat: 'Iconic Sights', costUSD: 0, notes: 'Best free panorama in Italy.' }
        ]}
      ]
    },
    {
      name: 'Amalfi & Naples',
      hubCity: 'Naples, Positano & Capri',
      airport: 'NAP',
      bestTime: 'May–Jun, Sep–Oct',
      tagline: 'Pastel cliff villages spilling into cobalt water, lemon groves, volcanic ruins, and birthplace of pizza.',
      highlights: ['Positano Cliffs', 'Pompeii Ruins', 'Capri Blue Grotto', 'Path of the Gods', 'Ravello Gardens'],
      localTransport: ['Coastal ferries beat cliffside bus jams!', 'Circumvesuviana train connects Naples ↔ Pompeii ↔ Sorrento'],
      airportTransfers: [{ mode: 'Alibus Express (NAP → Central/Port)', time: '20–30 min', costUSD: 5, note: 'Direct link to trains & ferries.' }],
      dishes: [
        { name: 'Wood-Fired Margherita Pizza & Sfogliatella', local: 'Pizza Napoletana', emoji: '🍕', category: 'Main Course', spice: 'Mild', dietary: ['Veg'], priceUSD: 9, desc: 'Soft smoky sourdough crust with sweet San Marzano tomatoes & crispy flaky ricotta pastry.', ingredients: 'San Marzano tomato, buffalo mozzarella, basil, ricotta', where: 'Da Michele, Sorbillo (Naples)', tip: 'Follow with icy Amalfi lemon granita!' }
      ],
      thingsToDo: [
        { title: 'Pompeii Ancient Roman City', cat: 'Iconic Sights', duration: '3.5 hrs', priceUSD: 20, time: 'Morning', tip: 'Bring hat & water — vast sunlit streets!' },
        { title: 'Positano Ferry & Ravello Villa Cimbrone', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 35, time: 'Morning', tip: 'Terrace of Infinity feels like floating above the Tyrrhenian Sea.' }
      ],
      sampleDays: [
        { title: 'Napoli Pizza & Coastal Ferry', items: [
          { time: '09:00', title: 'Pompeii Archaeological Ruins', cat: 'Iconic Sights', costUSD: 20, notes: 'Frozen in time since 79 AD.' },
          { time: '14:00', title: 'Historic Naples Pizza Napoletana', cat: 'Food & Dining', costUSD: 10, notes: 'Birthplace of pizza!' },
          { time: '17:30', title: 'Sorrento Cliff Sunset & Lemon Gelato', cat: 'Hidden Gems', costUSD: 6, notes: 'Overlooking Mt. Vesuvius.' }
        ]}
      ]
    }
  ],

  TH: [
    {
      name: 'Phuket & Krabi Islands',
      hubCity: 'Phuket, Krabi & Phi Phi',
      airport: 'HKT',
      bestTime: 'Nov–Apr',
      tagline: 'Towering limestone karsts, emerald lagoons, long-tail boats, and golden Andaman sunsets.',
      highlights: ['Railay Beach', 'Phi Phi Islands', 'James Bond Island', 'Phuket Old Town', 'Hong Islands'],
      localTransport: ['Long-tail boats & speedboats between beaches/islands', 'Grab/Bolt in Phuket & Ao Nang'],
      airportTransfers: [{ mode: 'Smart Bus / Grab (HKT → Beaches)', time: '50 min', costUSD: 14, note: 'Smart Bus is ~100 THB along the entire west coast!' }],
      dishes: [
        { name: 'Southern Massaman Curry & Grilled Seafood', local: 'แกงมัสมั่น', emoji: '🍛', category: 'Main Course', spice: 'Mild', dietary: ['Halal', 'Gluten-Free'], priceUSD: 5, desc: 'Warm fragrant cardamom-cinnamon coconut curry with roasted peanuts & potatoes alongside smoky fresh grilled snapper.', ingredients: 'Coconut milk, cinnamon, peanuts, tamarind, lime', where: 'Phuket Old Town & Ao Nang night markets', tip: 'Explore Sino-Portuguese shophouses in Old Town Sunday market!' }
      ],
      thingsToDo: [
        { title: 'Railay Beach & Phra Nang Cave Long-Tail', cat: 'Iconic Sights', duration: '4 hrs', priceUSD: 8, time: 'Morning', tip: 'Car-free peninsula ringed by towering jungle cliffs.' },
        { title: 'Phi Phi & Hong Island Snorkel Trip', cat: 'Day Trips & Excursions', duration: '7 hrs', priceUSD: 42, time: 'Morning', tip: 'Early-bird tours reach turquoise lagoons before crowds!' }
      ],
      sampleDays: [
        { title: 'Andaman Karsts & Night Markets', items: [
          { time: '08:30', title: 'Long-Tail Boat to Railay & Phra Nang', cat: 'Iconic Sights', costUSD: 8, notes: 'Clear morning turquoise water.' },
          { time: '14:00', title: 'Massaman Curry & Coconut Smoothie', cat: 'Food & Dining', costUSD: 6, notes: 'Relax under palm shade.' },
          { time: '18:30', title: 'Beach Fire Show & Night Market', cat: 'Nightlife & Entertainment', costUSD: 10, notes: 'Fresh grilled seafood skewers.' }
        ]}
      ]
    },
    {
      name: 'Chiang Mai & North',
      hubCity: 'Chiang Mai & Pai',
      airport: 'CNX',
      bestTime: 'Nov–Feb',
      tagline: 'Misty golden mountain temples, Sunday lantern markets, artisan cafes, and coconut Khao Soi bowls.',
      highlights: ['Doi Suthep Temple', 'Old City Temples', 'Elephant Sanctuary', 'Sticky Waterfalls', 'Pai Canyon'],
      localTransport: ['Grab, Bolt & red Songthaew shared trucks', 'Walkable square Old City moat'],
      airportTransfers: [{ mode: 'Grab / Airport Taxi (CNX → Old City)', time: '15 min', costUSD: 5, note: 'One of Asia\'s closest, easiest airports!' }],
      dishes: [
        { name: 'Northern Khao Soi Noodles', local: 'ข้าวซอย', emoji: '🥣', category: 'Main Course', spice: 'Medium', dietary: ['Veg option'], priceUSD: 2.5, desc: 'Silky golden coconut curry noodle soup crowned with crispy fried egg noodles, lime & shallots.', ingredients: 'Egg noodles, red curry coconut milk, pickled greens', where: 'Khao Soi Khun Yai, Khao Soi Mae Sai', tip: 'Worth the trip to Chiang Mai for this single bowl alone!' }
      ],
      thingsToDo: [
        { title: 'Wat Phra That Doi Suthep Sunrise', cat: 'Iconic Sights', duration: '2.5 hrs', priceUSD: 3, time: 'Morning', tip: 'Golden mountain spire overlooking misty valleys.' },
        { title: 'Sunday Walking Street & Nimman Cafes', cat: 'Shopping & Markets', duration: '3 hrs', priceUSD: 10, time: 'Evening', tip: 'Handmade lanterns, linen crafts & incredible street snacks.' }
      ],
      sampleDays: [
        { title: 'Old City Temples & Khao Soi', items: [
          { time: '07:30', title: 'Doi Suthep Mountain Temple', cat: 'Iconic Sights', costUSD: 5, notes: 'Calm morning bells & monks.' },
          { time: '12:00', title: 'Khao Soi Lunch & Nimman Coffee', cat: 'Food & Dining', costUSD: 6, notes: 'Chiang Mai has Thailand\'s best specialty coffee.' },
          { time: '18:00', title: 'Night Bazaar & Thai Foot Massage', cat: 'Wellness & Relaxation', costUSD: 12, notes: 'Blissful evening wind-down.' }
        ]}
      ]
    }
  ]
};

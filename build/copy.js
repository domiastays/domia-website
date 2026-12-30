/*
 * Domia Stays website: every word that is not part of a listing, in English, Spanish and Romanian.
 * Edit the text between the quotes, then rebuild (Property Manager > Save, or `node build/cli.mjs`).
 * {curly} words are filled in automatically. Keep them as they are.
 */
(function (g) {
  'use strict';

  var en = {
    skip: "Skip to content",
    nav: { homes: "Homes", benidorm: "Benidorm", owners: "For owners", about: "About", contact: "Contact", guest: "Guest information", calc: "Earnings calculator", main: "Main", menu: "Menu", close: "Close", language: "Language" },
    wa: {
      cta: "WhatsApp us", short: "WhatsApp",
      general: "Hi Domia Stays, I'd like to ask about a stay in Benidorm.",
      home: "Hi Domia Stays, I'm interested in \"{name}\" ({area}). Could you share availability and rates?",
      owner: "Hi Domia Stays, I own a property in Benidorm and would like an estimate of what it could earn.",
      evaluation: "Hi Domia Stays, I'd like a free evaluation of my property in Benidorm. Here are the details:",
      calc: "Hi Domia Stays, I used your earnings calculator and I'd like a free evaluation of my property."
    },
    facts: { studio: "Studio", bed1: "{n} bedroom", bedN: "{n} bedrooms", bath1: "{n} bathroom", bathN: "{n} bathrooms", sleeps: "Sleeps {n}", size: "{n} m²" },
    price: { from: "from", night: "/ night" },
    footer: {
      blurb: "Holiday homes in Benidorm and along the Costa Blanca, managed by a local team.",
      stay: "Stay", owners: "Owners", company: "Domia Stays", contact: "Contact",
      management: "Property management", rights: "All rights reserved", legal: "Legal notice", privacy: "Privacy policy"
    },
    cta: {
      title: "Let's find your place on the bay",
      text: "Tell us your dates and who's coming. We reply personally, usually the same day.",
      contact: "Send us a message"
    },

    home: {
      videoPause: "Pause the video", videoPlay: "Play the video",
      title: "Holiday apartments in Benidorm | Domia Stays",
      desc: "Holiday apartments in Benidorm, managed by a local team. See the homes, check the details and ask about your dates on WhatsApp.",
      browse: "See the homes",
      cine: {
        eyebrow: "Curated holiday homes",
        pre: "Your", gold: "stay", post: "on the", line2: "Costa Blanca",
        lead: "Apartments looked after by people who live here. The keys, the cleaning and the help on WhatsApp all come from one local team.",
        scroll: "Scroll",
        introTitle: "Not a listings site. A curated collection.",
        introText: "Domia Stays is a boutique rental agency in Benidorm. We look after a deliberately small number of homes, chosen on purpose, so when you arrive, everything simply works.",
        introAlt: "Benidorm bay seen from the pine hills above Levante"
      },
      videoLabel: "Benidorm seen from the water",
      homesTitle: "Holiday apartments in Benidorm",
      homesAll: "See all {n} homes",
      includes: [
        ["An easy arrival", "Check-in is from {from}, by smart lock, lockbox or with one of us at the door. Need to arrive earlier? Tell us and we will do our best to arrange it."],
        ["A home that is ready", "Cleaned to a hotel standard before every arrival, with fresh linen and towels waiting."],
        ["Local help", "A real person in Benidorm answers on WhatsApp."],
        ["Extras on request", "Airport transfers, groceries and experiences, arranged before you land."]
      ],
      includesMore: "Read the guest information",
      benidormTitle: "Benidorm, beyond the postcard",
      benidormText: "Two great beaches, a mountain backdrop, an old town of narrow streets, and a skyline unlike anywhere else on the Mediterranean.",
      benidormLink: "Read the Benidorm guide",
      benidormAlt: "Poniente beach and the Benidorm skyline at dusk",
      stats: [["5 km", "of sandy beaches"], ["300+", "days of sun a year"], ["2", "bays, one old town between them"], ["20 min", "by boat to Benidorm Island"], ["1400+ m", "the peak of Puig Campana"], ["45 min", "from Alicante airport"]],
      ownersTitle: "Own an apartment in Benidorm?",
      ownersText: "We manage it end to end: pricing, guests, cleaning, licences and a statement every month. You keep the income without the day-to-day.",
      ownersFigure: "20%", ownersFigureLabel: "of net revenue for apartments, after platform fees (villas 24%). That is our whole commission.",
      ownersCta: "How management works", ownersCalc: "Calculate your earnings",
      reviewsTitle: "What guests say"
    },

    // the guest and owner app on the home page and the owners page; screens in assets/app/<screen>-<language>.webp
    app: {
      title: "One app for guests and owners",
      lead: "Guests get the home and the area on their phone. Owners see their calendar and where every euro goes. In English, Spanish and Romanian.",
      soon: "Coming soon",
      who: "Show the app for",
      guests: "Guests",
      owners: "Owners",
      note: "Real screens from the app, with example data.",
      ownersTitle: "Your home, on your phone",
      ownersLead: "An app for our owners, in English, Spanish and Romanian. Open it whenever you want to see what is happening with your home.",
      g: [
        ["Before you arrive", "Check-in time, directions and a short to-do list. The door code and Wi-Fi appear on arrival day."],
        ["How things work", "The TV, the hob, the parking. Short answers, written for your home."],
        ["What to do nearby", "Beaches, restaurants and day trips, and how far they are from the door."],
        ["Help from our team", "Write or call, or tell us what is wrong in a couple of taps."]
      ],
      o: [
        ["Your calendar", "See which nights are booked, which are free and which you keep for yourself."],
        ["Where the money goes", "VAT, platform fees, our commission and costs, each on its own line. The last line is what you receive."],
        ["Your own dates", "Pick the days you want to use your home and send us the request."]
      ]
    },
    homes: {
      mapTitle: "Where the homes are", mapNote: "Choose an area to see its homes. Prices are per night, from the lowest. The map is a drawing, not to scale.",
      mapExample: "Homes marked Example, and their prices, only show how the map works. Our real homes are being added now.",
      mapIsland: "Benidorm Island", mapPin: "{area}: {homes}, from {price} per night",
      title: "Holiday homes in Benidorm: the collection | Domia Stays",
      desc: "Browse Domia Stays apartments in Benidorm and the Costa Blanca. Filter by area, guests and bedrooms, then ask about your dates.",
      h1: "Holiday homes in Benidorm",
      lead: "Homes across Benidorm and the Costa Blanca, each one managed by our team. Open any of them for photos, details and prices.",
      filters: "Filter the homes",
      area: "Area", allAreas: "All areas", guests: "Guests", anyGuests: "Any", guestsN: "{n}+", beds: "Bedrooms", anyBeds: "Any", bedsN: "{n}+",
      sort: "Sort", sortRec: "Recommended", sortLow: "Price, low to high", sortHigh: "Price, high to low",
      count1: "1 home", countN: "{n} homes",
      empty: "No homes match those filters.", clear: "Clear filters", emptyHelp: "Tell us what you need and we will suggest a home.",
      none: "New homes are being prepared. Message us and we will tell you what is coming.",
      exampleTag: "Example"
    },

    homePage: {
      title: "{name} in {area} | Domia Stays",
      crumb: "The collection",
      photos: "Photos of {name}", showAll: "Show all {n} photos", photoN: "Photo {i} of {n}", prev: "Previous photo", next: "Next photo", closeGallery: "Close photos",
      about: "About this home",
      inside: "What's inside",
      know: "Good to know",
      checkIn: "Check-in", checkInVal: "from {from}", checkOut: "Check-out", checkOutVal: "by {out}",
      minStay: "Minimum stay", nights1: "{n} night", nightsN: "{n} nights",
      licence: "Tourist licence",
      rules: "House rules", rulesVal: "No parties, and quiet hours as set by the building.",
      where: "Where it is", map: "See {area} on Google Maps",
      enquire: "Ask about your dates",
      arrive: "Arrival", depart: "Departure", guests: "Guests", guest1: "1 guest", guestN: "{n} guests",
      ask: "Ask about these dates", askShort: "Ask about dates",
      note: "Opens WhatsApp with your message ready to send. We reply personally, usually the same day.",
      rate: "Rates change with the season. We confirm the exact price for your dates.",
      email: "Email us instead", emailSubject: "Enquiry: {name}",
      book: "Book online", bookDates: "See price and book", bookNote: "Shows the exact total for your dates on our secure booking page, run by Lodgify.", bookShort: "Book or ask", orAsk: "or ask us first", onAirbnb: "See it on Airbnb", onBooking: "See it on Booking.com",
      msg: "Hi Domia Stays, I'm interested in \"{name}\" ({area}).",
      msgDates: "Arrival {in}, departure {out}.", msgGuests: "We are {n}.", msgEnd: "Could you confirm availability and the rate?",
      dateError: "Departure has to be after arrival.",
      more: "More homes", back: "Back to the collection",
      reviews: "Guests on this home",
      example: "Example listing: the photos, details and price show how a home appears on this site. Our real homes are being added now."
    },

    owners: {
      title: "Holiday rental management in Benidorm | Domia Stays",
      desc: "Holiday rental management for your Benidorm apartment or villa: pricing, guests, cleaning, licences. 20% of net revenue for apartments, 24% for villas.",
      h1: "Your Benidorm apartment, managed from first photo to monthly payout.",
      lead: "Hand your apartment to a local team and watch it earn, without the day-to-day.",
      cta: "Get a free evaluation", calc: "Calculate your earnings",
      figure: "20%", figureLabel: "of net revenue for apartments",
      figureNote: "Villas 24%. Seasonal lets of several months 15%. Always charged after platform fees, so we only earn when your home earns.",
      realityTitle: "Running it yourself",
      reality: ["Time-consuming", "Operationally complex", "Inconsistent income", "Dependent on platforms like Airbnb"],
      realityNote: "Most properties underperform through a simple lack of optimization.",
      oppTitle: "With Domia Stays",
      opp: ["Higher nightly rates", "Increased occupancy", "Better-quality guests"],
      oppNote: "The Costa Blanca short-term market is growing fast. Your property can earn significantly more than traditional renting.",
      earnTitle: "What your property could earn",
      perMonth: "/ month",
      earnNote: "Every home is different, so we don't quote one figure for all. Put in your own nightly price and occupancy: the calculator shows platform fees, our commission and what you keep, month by month.",
      priceTitle: "Simple, aligned pricing",
      priceText: "A clear commission for each type of home. We only earn when your home earns, so filling your calendar at the best rate is our job, not your worry.",
      pricePoints: ["Apartments 20%, villas 24%, seasonal lets of several months 15%, all on net revenue", "No hidden fees, ever", "Full transparency: monthly reports, booking visibility, revenue tracking"],
      priceNote: "Commission is charged on net revenue, after platform fees. No setup fee, and a transparent statement every month.",
      talk: "Talk to us about your property",
      doTitle: "Everything, handled",
      doLead: "Everything below is included in the management commission. No hidden extras, no surprises.",
      groups: [
        ["Revenue", [
          ["Dynamic pricing", "AI-driven rates updated daily via PriceLabs, based on live demand, local events and competitor analysis."],
          ["Reservation management", "Airbnb, Booking.com, VRBO and direct bookings in one calendar, so a night is never sold twice."],
          ["Monthly owner statements", "Every month: gross revenue, VAT, platform fees, commission and your net payout, line by line."]
        ]],
        ["Guests", [
          ["Guest check-in and check-out", "Smart lock or local team, seven days a week. Automated arrival instructions sent 24h in advance."],
          ["Guest support", "A real person in Benidorm answers guests on WhatsApp."],
          ["Key management", "Smart lock, lockbox or a handover in person, set up to suit each home."]
        ]],
        ["The home", [
          ["Professional cleaning", "Hotel-standard protocol after every checkout. Photo-verified before each new guest arrival."],
          ["Linen and laundry", "Professional laundry included every rotation. Fresh, hotel-quality linen and towels always ready."],
          ["Maintenance and repairs", "Trusted local technicians. We organise the repair and keep you informed."]
        ]],
        ["Paperwork", [
          ["Tourist registration", "We handle your home's entry in the Comunitat Valenciana tourism register (Registro de Turismo) and show its number on every listing, as the law requires."],
          ["SES.Hospedajes reporting", "Guest data sent automatically to Spain's Ministry of the Interior within 24h of every check-in."],
          ["10% VAT on every stay", "Since 1 December 2026, stays of 30 nights or less carry 10% VAT. We prepare the invoice for every stay and the VAT figures for every quarter."]
        ]]
      ],
      legalTitle: "Legal and fiscal compliance",
      legalLead: "We keep your home in line with Spanish and Valencian rules, and change how we work when they change.",
      legalChips: ["Registro de Turismo", "SES.Hospedajes", "VAT 10%", "Modelo 303", "GDPR"],
      legal: [
        ["Valencian tourism registration", "For each home, renewed every five years. Its number on every listing."],
        ["Guest registration via SES.Hospedajes", "Within 24h of check-in."],
        ["10% VAT on stays of up to 30 nights", "In force since 1 December 2026. An invoice for every stay."],
        ["VAT figures for Modelo 303", "Every quarter."],
        ["Stays of up to 10 nights per guest", "The Valencian limit for a tourist let."],
        ["No longer required", "The national NRUA number (annulled by the Supreme Court in May 2026), Modelo 179 (platforms now report to Hacienda themselves) and a tourist tax (the Comunitat Valenciana has none)."]
      ],
      legalEnd: "Fully compliant. Fully managed. Zero stress.",
      stepsTitle: "How onboarding works",
      steps: [
        ["Property evaluation", "We assess your home, what it can really earn and whether it can be registered: town rules, community approval and insurance."],
        ["Setup and preparation", "Styling, essentials, a smart lock and a full readiness check."],
        ["Listing creation", "Professional photos, copy and pricing across every platform."],
        ["Go live", "Live on Airbnb, Booking.com, VRBO and the direct site."],
        ["Continuous optimization", "Ongoing pricing, reviews and performance tuning."]
      ],
      fitTitle: "Properties we work best with",
      fit: ["Well-located apartments", "Modern or renovated spaces", "Strong brand positioning", "In Benidorm and the Costa Blanca"],
      faqTitle: "Questions owners ask",
      faq: [
        ["How much does holiday rental management in Benidorm cost?", "With us, 20% of net revenue for apartments, 24% for villas and 15% for seasonal lets of several months, plus 21% VAT on the commission. Net means after platform fees. There is no setup fee."],
        ["What does the commission include?", "Pricing, bookings, guest messages, check-in and check-out, organising the cleaning, linen and repairs, guest registration with the police, and a statement every month."],
        ["Do I need a tourist licence to rent out my apartment?", "Yes. The home has to be in the Comunitat Valenciana tourism register, and its number has to appear on every listing. Before we start, we check the town rules, your community's approval and the insurance, and then we handle the registration."],
        ["How long can a guest stay?", "Up to 10 nights in a tourist let: that is the limit in the Comunitat Valenciana. Longer stays need a different kind of contract, such as a seasonal let, and we manage those too."],
        ["Can you manage my apartment if I live abroad?", "Yes. Our team is in Benidorm for the keys, the cleaning and the repairs. You follow it through your monthly statement and reach us on WhatsApp, in English, Spanish or Romanian."],
        ["Where will my home be listed?", "On Airbnb, Booking.com, VRBO and our own website, with one shared calendar so a night is never sold twice."]
      ],
      endTitle: "Thinking of listing your property?",
      endText: "Send us the address and a few photos on WhatsApp. We'll come back with an honest estimate of what it could earn.",
      endCta: "List your property"
    },

    ownerAreas: {
      "crumb": "For owners",
      "guests": "What guests come here for",
      "where": "Where it is",
      "whereText": "Choose another area to see what we say about it.",
      "run": "How we would look after your home here",
      "legal": "Before your home can take guests",
      "legalNote": "Rules checked in December 2026. Town halls change them, so we check again before you sign anything.",
      "cost": "What it costs",
      "costText": "Our commission is 20% of net revenue for apartments, 24% for villas and 15% for seasonal lets of several months. Net means after platform fees. VAT of 21% is added to the commission, and there is no setup fee.",
      "all": "See everything included",
      "faqTitle": "Questions owners ask",
      "more": "Owning a home in a certain area?",
      "moreText": "What guests look for, how we would run the home and which town rules apply.",
      "end": "Tell us about your home",
      "endText": "Send the address and a few photos on WhatsApp. We'll tell you honestly what it could earn and whether it can be registered.",
      "wa": "Hi Domia Stays, I own a home in {area} and would like a free evaluation. Here are the details:",
      "levante": {
        name: "Levante",
        title: "Holiday rental management in Levante, Benidorm | Domia Stays",
        desc: "Own an apartment near Levante beach in Benidorm? How we would manage it, what guests come for, and the town rules to check first.",
        h1: "Your apartment in Levante, looked after all year",
        lead: "Levante is the Benidorm most visitors picture first: the beach, the promenade and the busiest streets. We take care of the guests, the cleaning and the paperwork.",
        alt: "Levante beach and its promenade seen from the old town viewpoint",
        guests: [["The beach", "About two kilometres of sand, with the promenade right behind it."], ["Everything on foot", "Restaurants, shops and nightlife are close, so many guests don't need a car."], ["A lively stay", "People choose Levante for the atmosphere. Quieter streets and higher floors deserve a mention in the listing."]],
        run: [["Clear house rules", "Quiet hours and the maximum number of guests are stated before booking and again before arrival."], ["Fast turnarounds", "Tourist stays are limited to 10 nights, so cleaning and linen are planned around every departure."], ["Honest listing", "If the street is lively at night, we say so. It prevents bad reviews."]],
        legal: [["The town hall report", "Benidorm issues a compatibility report for each home. The home needs at least 38 m² or its own parking space."], ["Your building's approval", "The owners' community has to agree to tourist use."], ["Occupancy licence", "It must be valid and match the home as it is today. Renovations that were never approved can stop the process."], ["Tourism register number", "Once registered, the number goes on every listing. We don't list a home without one."]],
        faq: [["Can I still register an apartment in Levante?", "Benidorm has not stopped new registrations, but it decides home by home. We check the size, the parking, the building's approval and the occupancy licence before you commit."], ["Will short stays bother my neighbours?", "It is the first thing we plan for: clear quiet hours, a limit on guests, and a local person who answers when something is wrong."]]
      },
      "poniente": {
        name: "Poniente",
        title: "Holiday rental management in Poniente, Benidorm | Domia Stays",
        desc: "Own an apartment near Poniente beach in Benidorm? How we would manage it, what guests come for, and the town rules to check first.",
        h1: "Your apartment in Poniente, run with care",
        lead: "Poniente is the longer, calmer bay on the other side of the old town. It suits families and guests who want space. We take care of the stay from booking to payout.",
        alt: "Poniente beach from the air, with the Intempo towers behind it",
        guests: [["Room on the sand", "Around three kilometres of beach, wider and calmer than Levante."], ["The promenade", "The wave-shaped seafront walk runs along the bay to the old town."], ["Evenings", "West-facing terraces catch the sunset. If yours does, it belongs in the first photo."]],
        run: [["Set up for families", "A cot, a high chair and a full kitchen matter more here than a bigger television."], ["Photos at the right hour", "We plan the terrace photos for late afternoon light."], ["Arrival by car", "We send parking instructions before arrival, with the space number if your home has one."]],
        legal: [["The town hall report", "Benidorm issues a compatibility report for each home. The home needs at least 38 m² or its own parking space."], ["Your building's approval", "The owners' community has to agree to tourist use."], ["Occupancy licence", "It must be valid and match the home as it is today. Renovations that were never approved can stop the process."], ["Tourism register number", "Once registered, the number goes on every listing. We don't list a home without one."]],
        faq: [["Can I still register an apartment in Poniente?", "Benidorm has not stopped new registrations, but it decides home by home. We check the size, the parking, the building's approval and the occupancy licence before you commit."], ["Can I keep some weeks for myself?", "Yes. Tell us your dates early and we block them in the calendar before guests can book them."]]
      },
      "old-town": {
        name: "Old Town",
        title: "Holiday rental management in Benidorm Old Town | Domia Stays",
        desc: "Own a home in Benidorm's Old Town? How we would manage it, what guests come for, and the town rules to check first, such as the 38 m² minimum.",
        h1: "Your home in the Old Town, easy for every guest",
        lead: "Narrow lanes, tapas bars and the white viewpoint between two beaches. Homes here have character. Our job is to make them simple to reach and simple to stay in.",
        alt: "The white balustrade of the Balcón del Mediterráneo in Benidorm's old town",
        guests: [["Character", "Guests come for the lanes, the tapas and the church square rather than for a resort."], ["Two beaches", "Levante and Poniente are both a short walk away."], ["Couples and short breaks", "Smaller homes work well here when the photos show them honestly."]],
        run: [["An arrival people can follow", "Many streets are narrow or closed to cars. We send a map with the drop-off point, the nearest parking and photos of the door."], ["Stairs and suitcases", "If there is no lift, the listing says so and gives the floor."], ["Thicker curtains, better windows", "In a lively street, small improvements help guests sleep. We suggest them before the first stay."]],
        legal: [["Size first", "Benidorm asks for at least 38 m² or a parking space that belongs to the home. Many small Old Town flats need this checked before anything else."], ["Your building's approval", "The owners' community has to agree to tourist use."], ["Occupancy licence", "It must be valid and match the home as it is today. Renovations that were never approved can stop the process."], ["Tourism register number", "Once registered, the number goes on every listing. We don't list a home without one."]],
        faq: [["My flat is under 38 m². Can it be a tourist let?", "Only if it has a parking space linked to it, according to the town plan interpretation of October 2025. If it doesn't, a seasonal let of several months may be possible, and we can talk it through."], ["There is no parking. Is that a problem for guests?", "Usually not, if they know in advance. We send the nearest car parks and a drop-off point before arrival."]]
      },
      "cala-de-finestrat": {
        name: "Cala de Finestrat",
        title: "Holiday rental management in Cala de Finestrat | Domia Stays",
        desc: "Own a home in La Cala de Finestrat? New tourist registrations are paused there. See what that means for you and how we would manage your home.",
        h1: "Your home in La Cala, managed by the book",
        lead: "La Cala is a small sheltered beach just west of Benidorm, loved by families. The rules here are stricter than in Benidorm, so we begin with the paperwork.",
        alt: "The sheltered bay of La Cala de Finestrat, with Benidorm behind it",
        guests: [["A small, sheltered beach", "A sandy cove with its own promenade of cafés and restaurants."], ["Pools and space", "Many buildings have a shared pool, which families look for."], ["Benidorm next door", "Close enough for an evening out, far enough to sleep well."]],
        run: [["Pool rules in the guide", "Opening hours and rules of your complex are in the guest guide, in the guest's language."], ["Made for families", "A cot, beach toys and a washing machine bring good reviews here."], ["Complete totals", "Guests see the cleaning cost in the total before they book."]],
        legal: [["New registrations are paused", "In March 2025 the Finestrat town hall stopped issuing the report needed to register new tourist homes while it writes its own rules. We have found no announcement that this has ended."], ["Already registered?", "We check that the registration is valid and in your name, and then we can start."], ["Check which town you are in", "Some buildings around La Cala belong to Villajoyosa, which paused new tourist-home licences in parts of the town in October 2026."], ["Not registered yet?", "A seasonal let of several months, for work or study for example, follows different rules. We can look at whether it suits your home."]],
        faq: [["Can I get a new tourist licence in La Cala?", "Not at the moment, as far as we know. Finestrat paused the town report in March 2025 and Villajoyosa paused new licences in parts of the town in October 2026. Send us the address and we will check the current position."], ["I am buying a home that already has a licence. Can I keep it?", "Don't assume so. Ask a lawyer to confirm it before you sign, because it depends on the registration and on the town's rules at that moment."]]
      }
    },
    calc: {
      title: "Owner earnings calculator | Domia Stays",
      desc: "See what a holiday rental in Benidorm pays you on Airbnb, Booking.com, VRBO or direct, after 10% VAT, platform fees and our commission.",
      crumb: "For owners",
      h1: "Owner earnings calculator",
      lead: "Pick your type of home and see what a booking pays you on each channel. Guests pay 10% VAT on stays of up to 30 nights; Domia's commission (20% for apartments, 24% for villas) is taken on revenue without VAT, after platform fees, plus 21% VAT on the commission.",
      home: "Type of home", homes: ["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "Villa", "Villa with pool"],
      price: "Booking price, VAT included", channel: "Booking channel", direct: "Direct",
      flowPrice: "Guest pays", flowVat: "10% VAT, paid to Hacienda", flowFee: "{channel} platform fee ({pct}%)", flowNet: "Net revenue without VAT", flowDomia: "Domia {pct}%", flowDomiaVat: "21% VAT on Domia's commission", flowYou: "You receive",
      split: "Where the money goes", splitYou: "You (owner)", splitDomia: "Domia Stays", splitVat: "VAT (stay + commission)",
      byChannel: "Your payout by channel",
      year: "Estimate your year", nights: "Booked nights per month", nightsUnit: "nights", rate: "Average nightly rate, VAT included", rateUnit: "/ night",
      annual: "Your estimated annual payout", perYear: "/ yr",
      note: "Estimate before your own running costs and income tax. Each type of home starts from typical Benidorm figures. Platform fees in 2026: Airbnb 15.5% (host-only fee), Booking.com about 15% plus payments, VRBO 12%, direct about 3% for card payments.",
      cta: "Get a free evaluation", back: "Back to For owners"
    },

    benidorm: {
      title: "Benidorm guide: beaches, areas and what to do | Domia Stays",
      desc: "Where to stay in Benidorm: Levante, Poniente, the old town and Rincón de Loix, plus the things worth doing nearby.",
      h1: "Benidorm: where to stay and what to do",
      lead: "Two sweeping bays, 300+ days of sun and a skyline like nowhere else. Here's where our homes are, and what to do around them.",
      heroAlt: "Levante beach seen from the Balcón del Mediterráneo",
      areasTitle: "The neighbourhoods",
      areas: [
        { key: "Playa de Levante", img: "levante-summer", text: "The lively golden crescent, sun all day, promenade cafés, and the buzz of the resort at its best.", good: "Beach life, nightlife, restaurants" },
        { key: "Playa de Poniente", img: "poniente-aerial", text: "The calmer, wider bay, family sands, the Intempo skyline and long sunset walks.", good: "Families, sunsets, space" },
        { key: "Casco Antiguo", img: "old-town-balcon", text: "Whitewashed lanes, tapas bars and the Balcón del Mediterráneo between the two beaches.", good: "Tapas, character, views" },
        { key: "Rincón de Loix", img: "bay-from-hills", text: "Quieter resort complexes with pools, a short stroll to the far end of Levante beach.", good: "Pools, quiet, value" },
        { key: "Cala de Finestrat", img: "", text: "A sheltered sandy cove just west of Poniente, with its own promenade of cafés and a slower pace.", good: "Calm water, families, evenings by the sea" },
        { key: "Sierra Cortina", img: "", text: "A residential hillside between Benidorm and Finestrat, beside the golf courses and close to Terra Mítica, with long views down to the bay.", good: "Golf, space, views" }
      ],
      goodFor: "Good for",
      homesIn1: "1 home in {area}", homesInN: "{n} homes in {area}",
      doTitle: "Things worth doing",
      todo: [
        ["The Balcón del Mediterráneo", "The white viewpoint between the two beaches, the classic Benidorm postcard at sunset."],
        ["Old-town tapas", "Wind through the casco antiguo for tascas, vermút and the freshest seafood."],
        ["Sierra Helada trails", "Walk the cliffs above Levante for views across the whole bay to the island."],
        ["Isla de Benidorm", "Hop the little ferry to the island for snorkelling and a slower afternoon."],
        ["Theme parks", "Terra Mítica, Aqualandia and Terra Natura, a short drive, big day out."],
        ["Poniente sunsets", "The wide western beach is the place to be as the sun drops into the sea."]
      ],
      picsTitle: "Benidorm in pictures",
      pics: [["bay-aerial", "The bay from above"], ["cove", "A hidden cove"], ["palms", "Palm-lined shores"], ["golden-hour", "Golden hour on the beach"], ["sailboats", "Sailing boats by the port"], ["towers", "An unmistakable skyline"]],
      endTitle: "Find your home base in Benidorm"
    },

    about: {
      title: "About Domia Stays | Holiday rentals in Benidorm",
      desc: "Domia Stays Group is a local holiday rental team in Benidorm. Every home is visited, prepared and maintained by people who live here.",
      h1: "About Domia Stays",
      lead: "A local agency with an international outlook, built on one idea: make every stay feel effortless.",
      storyTitle: "Feel at home, anywhere",
      story: [
        "Domia Stays Group was born on the Costa Blanca out of a simple belief: a holiday home should feel effortless, for the guest who books it and for the owner who trusts us with it. We are a local team in Benidorm, and we treat every home as our own.",
        "We deliberately stay small enough to care. Every property is visited, styled, photographed and maintained by people who live here, so what a guest sees online is exactly what they walk into. Hospitality standards, real-estate expertise and a revenue-driven mindset, all in service of one promise: feel at home, anywhere."
      ],
      imgAlt: "The Balcón del Mediterráneo in Benidorm's old town",
      valuesTitle: "What we believe",
      values: [
        ["Local and easy to reach", "Real people in Benidorm, one WhatsApp away."],
        ["Handpicked and honest", "Homes we'd happily stay in ourselves. No surprises on arrival."],
        ["Effortless, end to end", "Booking, arrival, the stay, the goodbye, every step smoothed."]
      ],
      endTitle: "Come and stay with us"
    },

    guest: {
      title: "Guest information: check-in, keys and FAQ | Domia Stays",
      desc: "Check-in and check-out times, keys, deposit, Wi-Fi, pets and how to reach the Domia Stays team during your stay in Benidorm.",
      h1: "Guest information",
      lead: "Everything you need for a smooth stay: arrival, the essentials, and how to reach us.",
      everyTitle: "In every stay",
      every: [
        ["Welcome kit included", "Curated essentials from premium brands, spare supplies and a personal Costa Blanca guide."],
        ["Premium guest standards", "Hotel-quality linens, branded amenities and a fully prepared home before every arrival."]
      ],
      faqTitle: "Frequently asked",
      faq: [
        ["What are check-in and check-out times?", "Check-in is from {from}, and check-out is by {out}. Need to arrive earlier? Message us on WhatsApp and we'll do our best to arrange it."],
        ["How do I collect the keys?", "Most homes have a smart lock or a lockbox with a code we send before arrival; for some we meet you in person. You'll get clear directions and everything you need the day before check-in."],
        ["Is a deposit required?", "A refundable security deposit and ID are required at check-in under Spanish law. The deposit is returned after check-out, once the home is confirmed in good order (usually within a few days)."],
        ["Do you register guests with the police?", "Yes. Spanish law requires guest registration; we handle it digitally before or at arrival, so you're fully compliant with nothing to worry about."],
        ["Is there Wi-Fi and air conditioning?", "Every home has fast Wi-Fi and air conditioning. The network name and password are in your welcome guide and displayed in the apartment."],
        ["Are pets allowed?", "Some homes are pet-friendly under the owner's rules. Ask before booking and we'll match you with the right apartment."],
        ["Do prices include VAT?", "Yes. Since 1 December 2026, stays of 30 nights or less in Spain carry 10% VAT, and the price you see when you book already includes it."],
        ["What is the longest stay I can book?", "Up to 10 nights: the limit for a holiday let in the Comunitat Valenciana. Planning a longer stay for work or study? Message us and we'll tell you what is possible."],
        ["How do I get support during my stay?", "WhatsApp is fastest: a real, local person answers at {phone}. You can also email {email}."]
      ],
      knowTitle: "Good to know",
      know: [
        ["Getting here", "Alicante-Elche airport (ALC) is about 45 minutes away. We can arrange a transfer on request."],
        ["House rules", "Respect community quiet hours, no parties, and leave the home as you found it. Full rules are in each apartment."],
        ["Emergencies", "112 for all emergencies. Non-urgent issue with the apartment? Message us and we'll sort it quickly."]
      ],
      endTitle: "Still have a question?"
    },

    contact: {
      title: "Contact Domia Stays | Benidorm holiday rentals",
      desc: "Message Domia Stays on WhatsApp, by email or with the form. We reply personally, usually the same day.",
      h1: "Contact",
      lead: "Tell us your dates and who's coming. We reply personally, usually the same day.",
      waLabel: "WhatsApp, fastest", emailLabel: "Email", phoneLabel: "Phone", based: "Based in",
      owner: "Are you a property owner?", ownerLink: "See how management works",
      formTitle: "Send an enquiry",
      name: "Your name", namePh: "e.g. Emma Roberts", dates: "Dates", datesPh: "e.g. 12 to 19 Aug",
      guests: "Guests", guestOpts: ["1 adult", "2 adults", "2 adults + children", "Family / group (4+)"],
      message: "What are you looking for?", messagePh: "Sea view, near the old town, a quiet cove…",
      send: "Send on WhatsApp", sendEmail: "Send by email",
      note: "Opens WhatsApp or your email app with your details ready to send. No account needed.",
      msgIntro: "Hi Domia Stays, I'd like to enquire about a stay.", msgName: "Name", msgDates: "Dates", msgGuests: "Guests", msgLooking: "Looking for",
      subject: "Stay enquiry"
    },

    legal: {
      title: "Legal notice | Domia Stays",
      desc: "Company details for Domia Stays, the terms for using this website, and where to find our privacy policy.",
      h1: "Legal notice",
      lead: "Who runs this website, and the terms for using it.",
      cardTitle: "Who we are",
      f: { company: "Company", trade: "Trading name", taxId: "Tax ID (NIF)", address: "Registered address", email: "Email", phone: "Phone", registry: "Commercial Registry", web: "Website" },
      inFormation: "in formation", provisional: "provisional",
      registryPending: "Being registered. The details will appear here once the company is entered in the Commercial Registry.",
      sections: [
        ["This website", ["{site} presents the holiday homes that Domia Stays manages in Benidorm and along the Costa Blanca, and our management service for property owners. It is run by {name}, whose details are on this page.", "{booking}"]],
        ["Using this website", ["You can browse this website freely and without registering. Please use it lawfully, and do not try to disrupt it or copy its content for commercial use."]],
        ["Homes, prices and licences", ["We keep the homes, photos and prices on this website as accurate as we can. Prices are a guide and change with the season, the dates and the length of the stay. The price and conditions that apply to your stay are the ones confirmed to you when you book.", "{licences}"]],
        ["Photos, texts and brand", ["The texts, photos, videos, logo and design of this website belong to Domia Stays or are used with permission. You are welcome to share links to any page, but please do not copy or reuse the content without our written consent."]],
        ["Links to other websites", ["Links to WhatsApp, Google Maps, booking platforms and other websites are there for your convenience. We are not responsible for their content or for how they handle your data."]],
        ["Availability", ["We work to keep this website online and free of errors, but we cannot guarantee that it will always be available or error-free, and we may change its content at any time."]],
        ["Your personal data", ["How we use the details you send us is explained in our {privacy}. This website uses no cookies."]],
        ["Applicable law", ["These terms are governed by Spanish law. Any dispute will be settled by the courts that the law designates. If you are a consumer, those are usually the courts where you live."]]
      ],
      booking: "Bookings made on {booking}, our booking website, or on platforms such as Airbnb and Booking.com follow the terms shown there when you book.",
      bookingNoSite: "Bookings made on our booking page, run by Lodgify, or on platforms such as Airbnb and Booking.com follow the terms shown there when you book.",
      licences: "Each home's tourist registration number is shown on its page."
    },

    privacy: {
      title: "Privacy policy | Domia Stays",
      desc: "How Domia Stays uses the details you send us, who receives them, how long we keep them and how to use your rights. No cookies.",
      h1: "Privacy policy",
      lead: "What we do with your details, in plain words.",
      cardTitle: "Who is responsible",
      cardNote: "For anything about your data, write to {email}.",
      sections: [
        ["What we collect, and when", [[
          ["When you contact us", "The forms on this website do not send anything themselves. They open WhatsApp or your email app with your message ready, and you decide whether to send it. If you do, we receive what you wrote: usually your name, your phone number or email address, your dates, the number of guests and your message."],
          ["When you book online", "The booking page is run by Lodgify, our booking software. It asks for your name, email, phone number and payment details so we can handle your booking, and it has its own cookie notice."],
          ["When you stay in one of our homes", "Spanish law requires us to record the identity and stay details of every guest and send them to the Ministry of the Interior (SES.Hospedajes)."],
          ["When you are a property owner", "If you ask about our management service, we use your contact details and the details of your property to prepare a proposal and, if you go ahead, to manage your contract."],
          ["When you visit this website", "There are no cookies, analytics or advertising trackers. The website is hosted on GitHub Pages, whose servers record technical data such as your IP address in order to deliver the pages and keep them secure."]
        ]]],
        ["Why we use it", [[
          ["To answer you", "Replying to your questions and preparing the stay or proposal you ask for are steps taken at your request before a contract (article 6.1.b of the GDPR)."],
          ["To provide the service", "Looking after your stay, or managing your property, is needed to carry out the contract (article 6.1.b)."],
          ["To meet our legal duties", "Guest registration, invoices and accounting records are required by law (article 6.1.c)."],
          ["To keep the website running", "Hosting the website securely is in our legitimate interest (article 6.1.f)."]
        ], "We do not use your details for advertising and we never sell them. We will only send you news or offers if you ask us to."]],
        ["Who receives it", [[
          "WhatsApp or your email provider, whichever you choose to message us with.",
          "Booking platforms such as Airbnb or Booking.com, when you book through them. They handle your data under their own privacy policies.",
          "Companies that work for us, such as our booking software and our accountant, only as far as they need to and under contract.",
          "The Ministry of the Interior and the tax authorities, when the law requires it."
        ], "Some of these providers, such as GitHub, are based in the United States. Transfers there rely on the safeguards the GDPR provides for, such as the European Commission's standard contractual clauses."]],
        ["How long we keep it", [[
          "Enquiries that do not lead to a booking or a contract: up to 12 months after our last message.",
          "Guest registration records: three years after the stay, as the law requires.",
          "Bookings, contracts and invoices: as long as tax and commercial law require, generally six years."
        ]]],
        ["Your rights", ["You can ask to see the details we hold about you, correct them, delete them, limit or object to their use, or receive them in a format you can take elsewhere. Write to {email} and we will reply within one month. We may ask you to confirm who you are.", "If you are not happy with our answer, you can complain to the Spanish Data Protection Agency at {aepd}."]],
        ["Cookies", ["This website does not use cookies or similar technologies, so there is nothing to accept or reject. If that ever changes, we will update this page and ask for your consent before using any cookie that is not strictly necessary."]]
      ],
      formNote: "We only use your details to reply to you."
    },

    notFound: {
      title: "Page not found | Domia Stays",
      h1: "This page isn't here.",
      text: "It may have moved, or the link may be out of date.",
      home: "Go to the home page", homes: "See the homes"
    },

    reviews: { via: "via {source}", stars: "{n} out of 5" }
  };

  var es = {
    skip: "Saltar al contenido",
    nav: { homes: "Alojamientos", benidorm: "Benidorm", owners: "Propietarios", about: "Nosotros", contact: "Contacto", guest: "Información para huéspedes", calc: "Calculadora de ingresos", main: "Principal", menu: "Menú", close: "Cerrar", language: "Idioma" },
    wa: {
      cta: "Escríbenos por WhatsApp", short: "WhatsApp",
      general: "Hola Domia Stays, me gustaría consultar una estancia en Benidorm.",
      home: "Hola Domia Stays, me interesa \"{name}\" ({area}). ¿Podéis indicarme disponibilidad y tarifas?",
      owner: "Hola Domia Stays, tengo una propiedad en Benidorm y me gustaría una estimación de lo que podría rentar.",
      evaluation: "Hola Domia Stays, me gustaría una evaluación gratuita de mi propiedad en Benidorm. Estos son los datos:",
      calc: "Hola Domia Stays, he usado vuestra calculadora de ingresos y me gustaría una evaluación gratuita de mi propiedad."
    },
    facts: { studio: "Estudio", bed1: "{n} dormitorio", bedN: "{n} dormitorios", bath1: "{n} baño", bathN: "{n} baños", sleeps: "Hasta {n} huéspedes", size: "{n} m²" },
    price: { from: "desde", night: "/ noche" },
    footer: {
      blurb: "Alojamientos vacacionales en Benidorm y la Costa Blanca, gestionados por un equipo local.",
      stay: "Alojarse", owners: "Propietarios", company: "Domia Stays", contact: "Contacto",
      management: "Gestión de propiedades", rights: "Todos los derechos reservados", legal: "Aviso legal", privacy: "Política de privacidad"
    },
    cta: {
      title: "Encontremos tu lugar en la bahía",
      text: "Cuéntanos tus fechas y quiénes venís. Respondemos personalmente, normalmente el mismo día.",
      contact: "Envíanos un mensaje"
    },

    home: {
      videoPause: "Pausar el vídeo", videoPlay: "Reproducir el vídeo",
      title: "Apartamentos vacacionales en Benidorm | Domia Stays",
      desc: "Apartamentos vacacionales en Benidorm gestionados por un equipo local. Mira los alojamientos y consulta tus fechas por WhatsApp.",
      browse: "Ver los alojamientos",
      cine: {
        eyebrow: "Alojamientos seleccionados",
        pre: "Tu", gold: "estancia", post: "en la", line2: "Costa Blanca",
        lead: "Apartamentos cuidados por gente que vive aquí. Las llaves, la limpieza y la ayuda por WhatsApp vienen de un mismo equipo local.",
        scroll: "Desliza",
        introTitle: "No es un portal de anuncios. Una colección cuidada.",
        introText: "Domia Stays es una agencia boutique de alquiler en Benidorm. Cuidamos un número deliberadamente pequeño de alojamientos, elegidos a propósito, para que al llegar todo simplemente funcione.",
        introAlt: "La bahía de Benidorm vista desde los pinares sobre Levante"
      },
      videoLabel: "Benidorm visto desde el mar",
      homesTitle: "Apartamentos vacacionales en Benidorm",
      homesAll: "Ver los {n} alojamientos",
      includes: [
        ["Una llegada sencilla", "La entrada es a partir de las {from}, con cerradura inteligente, caja de seguridad o uno de nosotros en la puerta. ¿Necesitas llegar antes? Dínoslo y haremos lo posible por organizarlo."],
        ["Un alojamiento listo", "Limpieza de nivel hotel antes de cada llegada, con ropa de cama y toallas recién puestas."],
        ["Ayuda local", "Una persona real en Benidorm responde por WhatsApp."],
        ["Extras si los pides", "Traslados al aeropuerto, compra y experiencias, organizados antes de que aterrices."]
      ],
      includesMore: "Leer la información para huéspedes",
      benidormTitle: "Benidorm, más allá de la postal",
      benidormText: "Dos grandes playas, montañas de fondo, un casco antiguo de calles estrechas y un skyline único en todo el Mediterráneo.",
      benidormLink: "Leer la guía de Benidorm",
      benidormAlt: "La playa de Poniente y el skyline de Benidorm al atardecer",
      stats: [["5 km", "de playas de arena"], ["300+", "días de sol al año"], ["2", "bahías y un casco antiguo entre ellas"], ["20 min", "en barco a la isla de Benidorm"], ["1400+ m", "la cima del Puig Campana"], ["45 min", "desde el aeropuerto de Alicante"]],
      ownersTitle: "¿Tienes un apartamento en Benidorm?",
      ownersText: "Lo gestionamos de principio a fin: precios, huéspedes, limpieza, licencias y un informe cada mes. Tú recibes los ingresos sin el día a día.",
      ownersFigure: "20%", ownersFigureLabel: "de los ingresos netos en apartamentos, tras las comisiones de plataforma (villas 24%). Esa es toda nuestra comisión.",
      ownersCta: "Cómo funciona la gestión", ownersCalc: "Calcula tus ingresos",
      reviewsTitle: "Lo que dicen los huéspedes"
    },

    app: {
      title: "Una app para huéspedes y propietarios",
      lead: "Los huéspedes llevan la casa y la zona en el móvil. Los propietarios ven su calendario y a dónde va cada euro. En español, inglés y rumano.",
      soon: "Próximamente",
      who: "Ver la app para",
      guests: "Huéspedes",
      owners: "Propietarios",
      note: "Pantallas reales de la app, con datos de ejemplo.",
      ownersTitle: "Tu vivienda, en tu móvil",
      ownersLead: "Una app para nuestros propietarios, en español, inglés y rumano. Ábrela cuando quieras ver qué pasa con tu vivienda.",
      g: [
        ["Antes de llegar", "Hora de entrada, cómo llegar y una lista breve de tareas. El código de la puerta y el Wi-Fi aparecen el día de llegada."],
        ["Cómo funciona todo", "La tele, la placa, el aparcamiento. Respuestas cortas, escritas para tu casa."],
        ["Qué hacer cerca", "Playas, restaurantes y excursiones, y a qué distancia están."],
        ["Ayuda de nuestro equipo", "Escribe, llama o cuéntanos qué falla en un par de toques."]
      ],
      o: [
        ["Tu calendario", "Mira qué noches están reservadas, cuáles están libres y cuáles te guardas para ti."],
        ["A dónde va el dinero", "IVA, comisiones de las plataformas, nuestra comisión y gastos, cada uno en su línea. La última es lo que recibes."],
        ["Tus propias fechas", "Elige los días en que quieres usar tu vivienda y envíanos la solicitud."]
      ]
    },
    homes: {
      mapTitle: "Dónde están los alojamientos", mapNote: "Elige una zona para ver sus alojamientos. Precio por noche, desde el más bajo. El mapa es un dibujo, no está a escala.",
      mapExample: "Los alojamientos marcados como Ejemplo, y sus precios, solo muestran cómo funciona el mapa. Ya estamos añadiendo nuestros alojamientos reales.",
      mapIsland: "Isla de Benidorm", mapPin: "{area}: {homes}, desde {price} por noche",
      title: "Alojamientos en Benidorm: la colección | Domia Stays",
      desc: "Explora los apartamentos de Domia Stays en Benidorm y la Costa Blanca. Filtra por zona, huéspedes y dormitorios, y consulta tus fechas.",
      h1: "Alojamientos vacacionales en Benidorm",
      lead: "Alojamientos en Benidorm y la Costa Blanca, cada uno gestionado por nuestro equipo. Abre cualquiera para ver fotos, detalles y precios.",
      filters: "Filtrar alojamientos",
      area: "Zona", allAreas: "Todas las zonas", guests: "Huéspedes", anyGuests: "Cualquiera", guestsN: "{n}+", beds: "Dormitorios", anyBeds: "Cualquiera", bedsN: "{n}+",
      sort: "Ordenar", sortRec: "Recomendados", sortLow: "Precio, de menor a mayor", sortHigh: "Precio, de mayor a menor",
      count1: "1 alojamiento", countN: "{n} alojamientos",
      empty: "Ningún alojamiento coincide con esos filtros.", clear: "Quitar filtros", emptyHelp: "Cuéntanos qué necesitas y te sugerimos un alojamiento.",
      none: "Estamos preparando nuevos alojamientos. Escríbenos y te contamos lo que viene.",
      exampleTag: "Ejemplo"
    },

    homePage: {
      title: "{name} en {area} | Domia Stays",
      crumb: "La colección",
      photos: "Fotos de {name}", showAll: "Ver las {n} fotos", photoN: "Foto {i} de {n}", prev: "Foto anterior", next: "Foto siguiente", closeGallery: "Cerrar fotos",
      about: "Sobre el alojamiento",
      inside: "Qué incluye",
      know: "Conviene saber",
      checkIn: "Entrada", checkInVal: "desde las {from}", checkOut: "Salida", checkOutVal: "hasta las {out}",
      minStay: "Estancia mínima", nights1: "{n} noche", nightsN: "{n} noches",
      licence: "Licencia turística",
      rules: "Normas", rulesVal: "Sin fiestas y respetando el horario de descanso del edificio.",
      where: "Dónde está", map: "Ver {area} en Google Maps",
      enquire: "Consulta tus fechas",
      arrive: "Llegada", depart: "Salida", guests: "Huéspedes", guest1: "1 huésped", guestN: "{n} huéspedes",
      ask: "Consultar estas fechas", askShort: "Consultar fechas",
      note: "Abre WhatsApp con tu mensaje listo para enviar. Respondemos personalmente, normalmente el mismo día.",
      rate: "Las tarifas cambian según la temporada. Te confirmamos el precio exacto para tus fechas.",
      email: "Prefiero escribir por email", emailSubject: "Consulta: {name}",
      book: "Reservar online", bookDates: "Ver precio y reservar", bookNote: "Muestra el total exacto para tus fechas en nuestra página de reservas segura, gestionada por Lodgify.", bookShort: "Reservar o consultar", orAsk: "o consúltanos antes", onAirbnb: "Verlo en Airbnb", onBooking: "Verlo en Booking.com",
      msg: "Hola Domia Stays, me interesa \"{name}\" ({area}).",
      msgDates: "Llegada {in}, salida {out}.", msgGuests: "Somos {n}.", msgEnd: "¿Podéis confirmarme disponibilidad y tarifa?",
      dateError: "La salida tiene que ser posterior a la llegada.",
      more: "Más alojamientos", back: "Volver a la colección",
      reviews: "Opiniones sobre este alojamiento",
      example: "Anuncio de ejemplo: las fotos, los detalles y el precio muestran cómo aparece un alojamiento en esta web. Ya estamos añadiendo nuestros alojamientos reales."
    },

    owners: {
      title: "Gestión de alquiler vacacional en Benidorm | Domia Stays",
      desc: "Gestión de tu apartamento o villa en Benidorm: precios, huéspedes, limpieza y licencias. 20% de los ingresos netos en apartamentos, 24% en villas.",
      h1: "Tu apartamento en Benidorm, gestionado desde la primera foto hasta el pago mensual.",
      lead: "Confía tu apartamento a un equipo local y déjalo rentar, sin el día a día.",
      cta: "Solicitar evaluación gratis", calc: "Calcula tus ingresos",
      figure: "20%", figureLabel: "de los ingresos netos en apartamentos",
      figureNote: "Villas 24%. Alquileres de temporada de varios meses 15%. Siempre tras las comisiones de plataforma, así que solo ganamos cuando tu alojamiento gana.",
      realityTitle: "Gestionarlo tú mismo",
      reality: ["Consume mucho tiempo", "Operativamente complejo", "Ingresos irregulares", "Dependiente de plataformas como Airbnb"],
      realityNote: "La mayoría rinde por debajo de su potencial por falta de optimización.",
      oppTitle: "Con Domia Stays",
      opp: ["Tarifas por noche más altas", "Mayor ocupación", "Huéspedes de mejor calidad"],
      oppNote: "El mercado de corta estancia en la Costa Blanca crece rápido. Tu propiedad puede rentar mucho más que con el alquiler tradicional.",
      earnTitle: "Lo que tu propiedad podría rentar",
      perMonth: "/ mes",
      earnNote: "Cada vivienda es distinta, así que no damos una cifra para todas. Pon tu propio precio por noche y tu ocupación: la calculadora muestra las comisiones de las plataformas, nuestra comisión y lo que te queda, mes a mes.",
      priceTitle: "Precios simples y alineados",
      priceText: "Una comisión clara para cada tipo de vivienda. Solo ganamos cuando tu alojamiento gana, así que llenar tu calendario a la mejor tarifa es nuestro trabajo, no tu preocupación.",
      pricePoints: ["Apartamentos 20%, villas 24%, alquileres de temporada de varios meses 15%, siempre sobre ingresos netos", "Sin comisiones ocultas, nunca", "Transparencia total: informes mensuales, visibilidad de reservas y seguimiento de ingresos"],
      priceNote: "La comisión se aplica sobre los ingresos netos, tras las comisiones de plataforma. Sin cuota de alta y con un informe transparente cada mes.",
      talk: "Háblanos de tu propiedad",
      doTitle: "Todo, gestionado",
      doLead: "Todo lo siguiente está incluido en la comisión de gestión. Sin extras ocultos, sin sorpresas.",
      groups: [
        ["Ingresos", [
          ["Precios dinámicos", "Tarifas ajustadas a diario con IA (PriceLabs), según la demanda, los eventos locales y la competencia."],
          ["Gestión de reservas", "Las reservas de Airbnb, Booking.com, VRBO y directas en un solo calendario, para que ninguna noche se venda dos veces."],
          ["Informes mensuales", "Cada mes: ingresos brutos, IVA, comisiones de plataforma, comisión y tu pago neto, línea por línea."]
        ]],
        ["Huéspedes", [
          ["Entrada y salida de huéspedes", "Cerradura inteligente o equipo local, siete días a la semana. Instrucciones de llegada automáticas 24h antes."],
          ["Atención a huéspedes", "Una persona real en Benidorm responde a los huéspedes por WhatsApp."],
          ["Gestión de llaves", "Cerradura inteligente, caja de llaves o entrega en persona, según cada vivienda."]
        ]],
        ["La vivienda", [
          ["Limpieza profesional", "Protocolo de nivel hotel tras cada salida. Verificada con fotos antes de cada llegada."],
          ["Lencería y lavandería", "Lavandería profesional en cada rotación. Ropa de cama y toallas de calidad hotelera siempre listas."],
          ["Mantenimiento y reparaciones", "Técnicos locales de confianza. Organizamos la reparación y te mantenemos informado."]
        ]],
        ["Trámites", [
          ["Registro turístico", "Gestionamos la inscripción de tu vivienda en el Registro de Turismo de la Comunitat Valenciana y mostramos su número en todos los anuncios, como exige la ley."],
          ["Registro SES.Hospedajes", "Datos de huéspedes enviados automáticamente al Ministerio del Interior en 24h desde cada entrada."],
          ["IVA del 10% en cada estancia", "Desde el 1 de diciembre de 2026, las estancias de 30 noches o menos llevan un 10% de IVA. Preparamos la factura de cada estancia y las cifras de IVA de cada trimestre."]
        ]]
      ],
      legalTitle: "Cumplimiento legal y fiscal",
      legalLead: "Mantenemos tu vivienda al día con la normativa española y valenciana, y adaptamos nuestro trabajo cuando cambia.",
      legalChips: ["Registro de Turismo", "SES.Hospedajes", "IVA 10%", "Modelo 303", "GDPR"],
      legal: [
        ["Registro de Turismo de la Comunitat Valenciana", "Para cada vivienda, renovado cada cinco años. Su número en todos los anuncios."],
        ["Registro de huéspedes vía SES.Hospedajes", "En menos de 24h desde la entrada."],
        ["IVA del 10% en estancias de hasta 30 noches", "En vigor desde el 1 de diciembre de 2026. Una factura por estancia."],
        ["Cifras de IVA para el Modelo 303", "Cada trimestre."],
        ["Estancias de hasta 10 noches por huésped", "El límite valenciano para una vivienda turística."],
        ["Ya no hace falta", "El número estatal NRUA (anulado por el Tribunal Supremo en mayo de 2026), el Modelo 179 (ahora son las plataformas las que informan a Hacienda) ni una tasa turística (la Comunitat Valenciana no tiene)."]
      ],
      legalEnd: "Totalmente en regla. Totalmente gestionado. Cero preocupaciones.",
      stepsTitle: "Cómo es el alta",
      steps: [
        ["Evaluación de la propiedad", "Analizamos tu vivienda, lo que puede ganar de verdad y si se puede registrar: normas del municipio, aprobación de la comunidad y seguro."],
        ["Preparación", "Decoración, básicos, cerradura inteligente y puesta a punto."],
        ["Creación del anuncio", "Fotos profesionales, textos y precios en cada plataforma."],
        ["Publicación", "En Airbnb, Booking.com, VRBO y la web directa."],
        ["Optimización continua", "Ajuste continuo de precios, reseñas y rendimiento."]
      ],
      fitTitle: "Propiedades con las que mejor trabajamos",
      fit: ["Apartamentos bien ubicados", "Espacios modernos o reformados", "Buen posicionamiento de marca", "En Benidorm y la Costa Blanca"],
      faqTitle: "Lo que preguntan los propietarios",
      faq: [
        ["¿Cuánto cuesta la gestión de un alquiler vacacional en Benidorm?", "Con nosotros, el 20% de los ingresos netos en apartamentos, el 24% en villas y el 15% en alquileres de temporada de varios meses, más el 21% de IVA sobre la comisión. Neto significa después de las comisiones de plataforma. No hay cuota de alta."],
        ["¿Qué incluye la comisión?", "Precios, reservas, mensajes con los huéspedes, entradas y salidas, la organización de la limpieza, la ropa de cama y las reparaciones, el registro de viajeros y un informe cada mes."],
        ["¿Necesito licencia turística para alquilar mi apartamento?", "Sí. La vivienda tiene que estar inscrita en el Registro de Turismo de la Comunitat Valenciana, y su número debe aparecer en cada anuncio. Antes de empezar comprobamos las normas del municipio, la aprobación de la comunidad y el seguro, y después tramitamos el registro."],
        ["¿Cuántas noches puede quedarse un huésped?", "Hasta 10 noches en una vivienda turística: es el límite en la Comunitat Valenciana. Las estancias más largas necesitan otro tipo de contrato, como el alquiler de temporada, y también las gestionamos."],
        ["¿Podéis gestionar mi apartamento si vivo en el extranjero?", "Sí. Nuestro equipo está en Benidorm para las llaves, la limpieza y las reparaciones. Tú lo sigues con el informe mensual y nos escribes por WhatsApp en español, inglés o rumano."],
        ["¿Dónde se anunciará mi vivienda?", "En Airbnb, Booking.com, VRBO y nuestra propia web, con un calendario único para que una noche nunca se venda dos veces."]
      ],
      endTitle: "¿Pensando en publicar tu propiedad?",
      endText: "Envíanos la dirección y unas fotos por WhatsApp. Te responderemos con una estimación honesta de lo que podría rentar.",
      endCta: "Publica tu propiedad"
    },

    ownerAreas: {
      "crumb": "Propietarios",
      "guests": "Qué buscan aquí los huéspedes",
      "where": "Dónde está",
      "whereText": "Elige otra zona para ver qué contamos de ella.",
      "run": "Cómo cuidaríamos tu vivienda aquí",
      "legal": "Antes de recibir huéspedes",
      "legalNote": "Normas comprobadas en diciembre de 2026. Los ayuntamientos las cambian, así que volvemos a comprobarlas antes de que firmes nada.",
      "cost": "Cuánto cuesta",
      "costText": "Nuestra comisión es del 20% de los ingresos netos en apartamentos, el 24% en villas y el 15% en alquileres de temporada de varios meses. Neto significa después de las comisiones de plataforma. A la comisión se le suma el 21% de IVA y no hay cuota de alta.",
      "all": "Ver todo lo que incluye",
      "faqTitle": "Lo que preguntan los propietarios",
      "more": "¿Tienes una vivienda en una zona concreta?",
      "moreText": "Qué buscan los huéspedes, cómo gestionaríamos la vivienda y qué normas municipales se aplican.",
      "end": "Háblanos de tu vivienda",
      "endText": "Envíanos la dirección y unas fotos por WhatsApp. Te diremos con sinceridad cuánto podría rentar y si se puede registrar.",
      "wa": "Hola Domia Stays, tengo una vivienda en {area} y me gustaría una evaluación gratuita. Estos son los datos:",
      "levante": {
        name: "Levante",
        title: "Gestión de alquiler vacacional en Levante, Benidorm | Domia Stays",
        desc: "¿Tienes un apartamento junto a la playa de Levante, en Benidorm? Cómo lo gestionaríamos, qué buscan los huéspedes y qué normas comprobar.",
        h1: "Tu apartamento en Levante, cuidado todo el año",
        lead: "Levante es el Benidorm que casi todos imaginan primero: la playa, el paseo y las calles más animadas. Nos ocupamos de los huéspedes, la limpieza y los trámites.",
        alt: "La playa de Levante y su paseo desde el mirador del casco antiguo",
        guests: [["La playa", "Unos dos kilómetros de arena, con el paseo justo detrás."], ["Todo a pie", "Restaurantes, tiendas y ocio están cerca, así que muchos huéspedes no necesitan coche."], ["Una estancia animada", "Levante se elige por el ambiente. Las calles tranquilas y los pisos altos merecen mención en el anuncio."]],
        run: [["Normas claras", "Las horas de silencio y el máximo de huéspedes se indican antes de reservar y otra vez antes de llegar."], ["Cambios rápidos", "Las estancias turísticas tienen un límite de 10 noches, así que planificamos limpieza y ropa de cama en cada salida."], ["Un anuncio sincero", "Si la calle es animada por la noche, lo decimos. Así se evitan malas reseñas."]],
        legal: [["El informe del ayuntamiento", "Benidorm emite un informe de compatibilidad para cada vivienda. Debe tener al menos 38 m² o una plaza de aparcamiento propia."], ["La aprobación del edificio", "La comunidad de propietarios tiene que aceptar el uso turístico."], ["Licencia de ocupación", "Debe estar en vigor y coincidir con la vivienda actual. Una reforma no aprobada puede frenar el trámite."], ["Número del Registro de Turismo", "Una vez inscrita, el número aparece en cada anuncio. No publicamos viviendas sin número."]],
        faq: [["¿Todavía puedo registrar un apartamento en Levante?", "Benidorm no ha suspendido los nuevos registros, pero decide vivienda por vivienda. Comprobamos la superficie, el aparcamiento, la aprobación de la comunidad y la licencia de ocupación antes de que te comprometas."], ["¿Molestarán las estancias cortas a mis vecinos?", "Es lo primero que planificamos: horas de silencio claras, un límite de huéspedes y una persona local que responde si algo va mal."]]
      },
      "poniente": {
        name: "Poniente",
        title: "Gestión de alquiler vacacional en Poniente, Benidorm | Domia Stays",
        desc: "¿Tienes un apartamento junto a la playa de Poniente, en Benidorm? Cómo lo gestionaríamos, qué buscan los huéspedes y qué normas comprobar.",
        h1: "Tu apartamento en Poniente, gestionado con cuidado",
        lead: "Poniente es la bahía más larga y tranquila, al otro lado del casco antiguo. Encaja con familias y con quien busca espacio. Nos ocupamos de la estancia desde la reserva hasta el pago.",
        alt: "La playa de Poniente desde el aire, con las torres Intempo detrás",
        guests: [["Espacio en la arena", "Unos tres kilómetros de playa, más ancha y tranquila que Levante."], ["El paseo", "El paseo marítimo de formas onduladas recorre la bahía hasta el casco antiguo."], ["Las tardes", "Las terrazas orientadas al oeste ven la puesta de sol. Si la tuya la ve, debe ser la primera foto."]],
        run: [["Preparado para familias", "Una cuna, una trona y una cocina completa importan aquí más que una televisión grande."], ["Fotos a la hora adecuada", "Planificamos las fotos de la terraza con la luz de última hora de la tarde."], ["Llegada en coche", "Enviamos las indicaciones de aparcamiento antes de la llegada, con el número de plaza si la vivienda tiene."]],
        legal: [["El informe del ayuntamiento", "Benidorm emite un informe de compatibilidad para cada vivienda. Debe tener al menos 38 m² o una plaza de aparcamiento propia."], ["La aprobación del edificio", "La comunidad de propietarios tiene que aceptar el uso turístico."], ["Licencia de ocupación", "Debe estar en vigor y coincidir con la vivienda actual. Una reforma no aprobada puede frenar el trámite."], ["Número del Registro de Turismo", "Una vez inscrita, el número aparece en cada anuncio. No publicamos viviendas sin número."]],
        faq: [["¿Todavía puedo registrar un apartamento en Poniente?", "Benidorm no ha suspendido los nuevos registros, pero decide vivienda por vivienda. Comprobamos la superficie, el aparcamiento, la aprobación de la comunidad y la licencia de ocupación antes de que te comprometas."], ["¿Puedo reservarme algunas semanas?", "Sí. Dinos tus fechas con tiempo y las bloqueamos en el calendario antes de que alguien pueda reservarlas."]]
      },
      "old-town": {
        name: "Casco Antiguo",
        title: "Gestión de alquiler vacacional en el casco antiguo de Benidorm | Domia Stays",
        desc: "¿Tienes una vivienda en el casco antiguo de Benidorm? Cómo la gestionaríamos, qué buscan los huéspedes y qué normas comprobar, como los 38 m².",
        h1: "Tu vivienda en el casco antiguo, fácil para cada huésped",
        lead: "Calles estrechas, bares de tapas y el mirador blanco entre dos playas. Aquí las viviendas tienen carácter. Nuestro trabajo es que sea fácil llegar y fácil quedarse.",
        alt: "La balaustrada blanca del Balcón del Mediterráneo en el casco antiguo de Benidorm",
        guests: [["Carácter", "Vienen por las callejuelas, las tapas y la plaza de la iglesia, más que por un complejo turístico."], ["Dos playas", "Levante y Poniente quedan a un paseo corto."], ["Parejas y escapadas", "Las viviendas pequeñas funcionan bien aquí cuando las fotos las muestran como son."]],
        run: [["Una llegada fácil de seguir", "Muchas calles son estrechas o están cerradas al tráfico. Enviamos un mapa con el punto de parada, el aparcamiento más cercano y fotos de la puerta."], ["Escaleras y maletas", "Si no hay ascensor, el anuncio lo dice e indica la planta."], ["Mejores cortinas y ventanas", "En una calle animada, pequeñas mejoras ayudan a dormir. Las proponemos antes de la primera estancia."]],
        legal: [["Primero, la superficie", "Benidorm pide al menos 38 m² o una plaza de aparcamiento de la propia vivienda. En muchos pisos pequeños del casco antiguo es lo primero que hay que comprobar."], ["La aprobación del edificio", "La comunidad de propietarios tiene que aceptar el uso turístico."], ["Licencia de ocupación", "Debe estar en vigor y coincidir con la vivienda actual. Una reforma no aprobada puede frenar el trámite."], ["Número del Registro de Turismo", "Una vez inscrita, el número aparece en cada anuncio. No publicamos viviendas sin número."]],
        faq: [["Mi piso tiene menos de 38 m². ¿Puede ser vivienda turística?", "Solo si tiene una plaza de aparcamiento vinculada, según la interpretación del plan general de octubre de 2025. Si no, puede ser posible un alquiler de temporada de varios meses, y lo vemos contigo."], ["No hay aparcamiento. ¿Es un problema para los huéspedes?", "Normalmente no, si lo saben con antelación. Enviamos los aparcamientos más cercanos y un punto de parada antes de la llegada."]]
      },
      "cala-de-finestrat": {
        name: "Cala de Finestrat",
        title: "Gestión de alquiler vacacional en la Cala de Finestrat | Domia Stays",
        desc: "¿Tienes una vivienda en la Cala de Finestrat? Los nuevos registros turísticos están suspendidos. Qué significa para ti y cómo la gestionaríamos.",
        h1: "Tu vivienda en La Cala, gestionada con todo en regla",
        lead: "La Cala es una playa pequeña y resguardada justo al oeste de Benidorm, muy querida por las familias. Las normas son más estrictas que en Benidorm, así que empezamos por los papeles.",
        alt: "La bahía resguardada de la Cala de Finestrat, con Benidorm detrás",
        guests: [["Una playa pequeña y resguardada", "Una cala de arena con su propio paseo de cafés y restaurantes."], ["Piscina y espacio", "Muchos edificios tienen piscina comunitaria, algo que buscan las familias."], ["Benidorm al lado", "Cerca para salir una noche y lejos para dormir bien."]],
        run: [["Las normas de la piscina, en la guía", "Los horarios y las normas de tu urbanización están en la guía del huésped, en su idioma."], ["Pensado para familias", "Una cuna, juguetes de playa y una lavadora traen buenas reseñas aquí."], ["Totales completos", "El huésped ve el coste de la limpieza en el total antes de reservar."]],
        legal: [["Los nuevos registros están suspendidos", "En marzo de 2025 el Ayuntamiento de Finestrat dejó de emitir el informe necesario para registrar nuevas viviendas turísticas mientras redacta su propia normativa. No hemos encontrado ningún anuncio de que haya terminado."], ["¿Ya está registrada?", "Comprobamos que el registro es válido y está a tu nombre, y entonces podemos empezar."], ["Comprueba en qué municipio estás", "Algunos edificios de La Cala pertenecen a Villajoyosa, que en octubre de 2026 suspendió las nuevas licencias de vivienda turística en parte del municipio."], ["¿Aún sin registrar?", "Un alquiler de temporada de varios meses, por ejemplo por trabajo o estudios, sigue otras normas. Podemos ver si encaja con tu vivienda."]],
        faq: [["¿Puedo conseguir una licencia turística nueva en La Cala?", "Por lo que sabemos, ahora mismo no. Finestrat suspendió el informe municipal en marzo de 2025 y Villajoyosa suspendió nuevas licencias en parte del municipio en octubre de 2026. Envíanos la dirección y comprobamos la situación actual."], ["Voy a comprar una vivienda que ya tiene licencia. ¿Puedo conservarla?", "No lo des por hecho. Pide a un abogado que lo confirme antes de firmar, porque depende del registro y de las normas municipales en ese momento."]]
      }
    },
    calc: {
      title: "Calculadora de ingresos para propietarios | Domia Stays",
      desc: "Lo que te deja un alquiler vacacional en Benidorm en Airbnb, Booking.com, VRBO o directo, tras el 10% de IVA, las plataformas y nuestra comisión.",
      crumb: "Propietarios",
      h1: "Calculadora de ingresos",
      lead: "Elige tu tipo de vivienda y mira lo que te deja una reserva en cada canal. Los huéspedes pagan un 10% de IVA en estancias de hasta 30 noches; la comisión de Domia (20% en apartamentos, 24% en villas) se calcula sobre los ingresos sin IVA, tras las comisiones de plataforma, y lleva un 21% de IVA.",
      home: "Tipo de vivienda", homes: ["Estudio", "1 dormitorio", "2 dormitorios", "3 dormitorios", "Villa", "Villa con piscina"],
      price: "Precio de la reserva, IVA incluido", channel: "Canal de reserva", direct: "Directo",
      flowPrice: "Paga el huésped", flowVat: "IVA 10%, para Hacienda", flowFee: "Comisión de {channel} ({pct}%)", flowNet: "Ingresos netos sin IVA", flowDomia: "Domia {pct}%", flowDomiaVat: "IVA 21% sobre la comisión de Domia", flowYou: "Recibes",
      split: "A dónde va el dinero", splitYou: "Tú (propietario)", splitDomia: "Domia Stays", splitVat: "IVA (estancia + comisión)",
      byChannel: "Tu pago según el canal",
      year: "Estima tu año", nights: "Noches reservadas al mes", nightsUnit: "noches", rate: "Tarifa media por noche, IVA incluido", rateUnit: "/ noche",
      annual: "Tu pago anual estimado", perYear: "/ año",
      note: "Estimación antes de tus gastos y del impuesto sobre la renta. Cada tipo de vivienda parte de cifras habituales en Benidorm. Comisiones de plataforma en 2026: Airbnb 15,5% (solo al anfitrión), Booking.com en torno al 15% más pagos, VRBO 12%, directa en torno al 3% por pagos con tarjeta.",
      cta: "Solicitar evaluación gratis", back: "Volver a Propietarios"
    },

    benidorm: {
      title: "Guía de Benidorm: playas, zonas y qué hacer | Domia Stays",
      desc: "Dónde alojarse en Benidorm: Levante, Poniente, el casco antiguo y Rincón de Loix, y lo que merece la pena hacer cerca.",
      h1: "Benidorm: dónde alojarse y qué hacer",
      lead: "Dos grandes bahías, más de 300 días de sol y un skyline único. Aquí están nuestros alojamientos, y qué hacer a su alrededor.",
      heroAlt: "La playa de Levante vista desde el Balcón del Mediterráneo",
      areasTitle: "Los barrios",
      areas: [
        { key: "Playa de Levante", img: "levante-summer", text: "La animada media luna dorada: sol todo el día, cafés en el paseo y el mejor ambiente de la ciudad.", good: "Playa, ocio nocturno, restaurantes" },
        { key: "Playa de Poniente", img: "poniente-aerial", text: "La bahía más tranquila y amplia: arena familiar, el skyline de Intempo y largos paseos al atardecer.", good: "Familias, atardeceres, amplitud" },
        { key: "Casco Antiguo", img: "old-town-balcon", text: "Calles encaladas, bares de tapas y el Balcón del Mediterráneo entre las dos playas.", good: "Tapas, encanto, vistas" },
        { key: "Rincón de Loix", img: "bay-from-hills", text: "Complejos residenciales más tranquilos con piscinas, a un paseo del extremo de la playa de Levante.", good: "Piscinas, tranquilidad, precio" },
        { key: "Cala de Finestrat", img: "", text: "Una cala de arena resguardada justo al oeste de Poniente, con su propio paseo de cafés y un ritmo más pausado.", good: "Aguas tranquilas, familias, tardes junto al mar" },
        { key: "Sierra Cortina", img: "", text: "Una ladera residencial entre Benidorm y Finestrat, junto a los campos de golf y cerca de Terra Mítica, con vistas amplias hasta la bahía.", good: "Golf, espacio, vistas" }
      ],
      goodFor: "Ideal para",
      homesIn1: "1 alojamiento en {area}", homesInN: "{n} alojamientos en {area}",
      doTitle: "Cosas que merecen la pena",
      todo: [
        ["El Balcón del Mediterráneo", "El mirador blanco entre las dos playas: la postal clásica de Benidorm al atardecer."],
        ["Tapas en el casco antiguo", "Piérdete por el casco antiguo entre tascas, vermút y el marisco más fresco."],
        ["Sendas de la Sierra Helada", "Camina por los acantilados sobre Levante para ver toda la bahía hasta la isla."],
        ["Isla de Benidorm", "Cruza en el pequeño ferry a la isla para hacer snorkel y una tarde más tranquila."],
        ["Parques temáticos", "Terra Mítica, Aqualandia y Terra Natura: a un corto trayecto, un gran día."],
        ["Atardeceres en Poniente", "La amplia playa de poniente es el lugar ideal cuando el sol cae al mar."]
      ],
      picsTitle: "Benidorm en imágenes",
      pics: [["bay-aerial", "La bahía desde el aire"], ["cove", "Una cala escondida"], ["palms", "Orillas entre palmeras"], ["golden-hour", "Atardecer en la playa"], ["sailboats", "Veleros junto al puerto"], ["towers", "Un skyline inconfundible"]],
      endTitle: "Encuentra tu base en Benidorm"
    },

    about: {
      title: "Sobre Domia Stays | Alquiler vacacional en Benidorm",
      desc: "Domia Stays Group es un equipo local de alquiler vacacional en Benidorm. Cada alojamiento lo visita, prepara y mantiene gente que vive aquí.",
      h1: "Sobre Domia Stays",
      lead: "Una agencia local con mirada internacional, construida sobre una idea: que cada estancia sea sencilla.",
      storyTitle: "Feel at home, anywhere",
      story: [
        "Domia Stays Group nació en la Costa Blanca con una idea sencilla: una vivienda vacacional debe sentirse fácil, tanto para el huésped que la reserva como para el propietario que nos la confía. Somos un equipo local en Benidorm y cuidamos cada alojamiento como si fuera nuestro.",
        "Nos mantenemos deliberadamente pequeños para poder cuidar. Cada propiedad es visitada, decorada, fotografiada y mantenida por personas que viven aquí, para que lo que el huésped ve online sea exactamente lo que encuentra al llegar. Estándares de hospitalidad, experiencia inmobiliaria y una mentalidad orientada a los ingresos, al servicio de una promesa: sentirse como en casa, en cualquier lugar."
      ],
      imgAlt: "El Balcón del Mediterráneo en el casco antiguo de Benidorm",
      valuesTitle: "En qué creemos",
      values: [
        ["Locales y disponibles", "Personas reales en Benidorm, a un WhatsApp de distancia."],
        ["Seleccionados y honestos", "Alojamientos en los que nos quedaríamos nosotros mismos. Sin sorpresas al llegar."],
        ["Sencillo, de principio a fin", "Reserva, llegada, estancia y despedida: cada paso, cuidado."]
      ],
      endTitle: "Ven a alojarte con nosotros"
    },

    guest: {
      title: "Información para huéspedes: entrada y llaves | Domia Stays",
      desc: "Horarios de entrada y salida, llaves, fianza, Wi-Fi, mascotas y cómo contactar con el equipo de Domia Stays durante tu estancia.",
      h1: "Información para huéspedes",
      lead: "Todo lo necesario para una estancia sin complicaciones: llegada, lo esencial y cómo contactarnos.",
      everyTitle: "En cada estancia",
      every: [
        ["Kit de bienvenida incluido", "Básicos seleccionados de marcas premium, suministros y una guía personal de la Costa Blanca."],
        ["Estándares premium", "Ropa de cama de calidad hotelera, amenities de marca y una vivienda lista antes de cada llegada."]
      ],
      faqTitle: "Preguntas frecuentes",
      faq: [
        ["¿Cuáles son los horarios de entrada y salida?", "La entrada es a partir de las {from}, y la salida hasta las {out}. ¿Necesitas llegar antes? Escríbenos por WhatsApp y haremos lo posible por organizarlo."],
        ["¿Cómo recojo las llaves?", "La mayoría de los alojamientos tienen cerradura inteligente o caja de seguridad con un código que enviamos antes de la llegada; en algunos te recibimos en persona. Recibirás instrucciones claras el día antes de la entrada."],
        ["¿Se requiere una fianza?", "Se requiere una fianza reembolsable y un documento de identidad en la entrada, conforme a la ley española. La fianza se devuelve tras la salida, una vez comprobado que el alojamiento queda en buen estado (normalmente en pocos días)."],
        ["¿Registráis a los huéspedes ante la policía?", "Sí. La ley española exige el registro de huéspedes; lo hacemos digitalmente antes o al llegar, para que cumplas la normativa sin preocuparte de nada."],
        ["¿Hay Wi-Fi y aire acondicionado?", "Todos los alojamientos tienen Wi-Fi rápido y aire acondicionado. El nombre de la red y la contraseña están en tu guía de bienvenida y en el apartamento."],
        ["¿Se admiten mascotas?", "Algunos alojamientos admiten mascotas según las normas del propietario. Pregúntanos antes de reservar y te asignaremos el apartamento adecuado."],
        ["¿Los precios incluyen el IVA?", "Sí. Desde el 1 de diciembre de 2026, las estancias de 30 noches o menos en España llevan un 10% de IVA, y el precio que ves al reservar ya lo incluye."],
        ["¿Cuál es la estancia más larga que puedo reservar?", "Hasta 10 noches: el límite de las viviendas turísticas en la Comunitat Valenciana. ¿Buscas una estancia más larga por trabajo o estudios? Escríbenos y te diremos qué es posible."],
        ["¿Cómo recibo soporte durante la estancia?", "WhatsApp es lo más rápido: una persona real y local responde en el {phone}. También puedes escribir a {email}."]
      ],
      knowTitle: "Conviene saber",
      know: [
        ["Cómo llegar", "El aeropuerto de Alicante-Elche (ALC) está a unos 45 minutos. Podemos organizar un traslado si lo solicitas."],
        ["Normas del alojamiento", "Respeta el horario de descanso de la comunidad, sin fiestas, y deja el alojamiento como lo encontraste. Las normas completas están en cada apartamento."],
        ["Emergencias", "112 para cualquier emergencia. ¿Algo no urgente con el apartamento? Escríbenos y lo resolvemos rápido."]
      ],
      endTitle: "¿Aún tienes una duda?"
    },

    contact: {
      title: "Contacto | Domia Stays, alquiler vacacional en Benidorm",
      desc: "Escribe a Domia Stays por WhatsApp, email o con el formulario. Respondemos personalmente, normalmente el mismo día.",
      h1: "Contacto",
      lead: "Cuéntanos tus fechas y quiénes venís. Respondemos personalmente, normalmente el mismo día.",
      waLabel: "WhatsApp, lo más rápido", emailLabel: "Email", phoneLabel: "Teléfono", based: "Ubicados en",
      owner: "¿Eres propietario?", ownerLink: "Descubre cómo funciona la gestión",
      formTitle: "Envía una consulta",
      name: "Tu nombre", namePh: "p. ej. Emma Roberts", dates: "Fechas", datesPh: "p. ej. del 12 al 19 de agosto",
      guests: "Huéspedes", guestOpts: ["1 adulto", "2 adultos", "2 adultos + niños", "Familia / grupo (4+)"],
      message: "¿Qué estás buscando?", messagePh: "Vistas al mar, cerca del casco antiguo, una cala tranquila…",
      send: "Enviar por WhatsApp", sendEmail: "Enviar por email",
      note: "Abre WhatsApp o tu correo con tus datos listos para enviar. No hace falta cuenta.",
      msgIntro: "Hola Domia Stays, me gustaría consultar una estancia.", msgName: "Nombre", msgDates: "Fechas", msgGuests: "Huéspedes", msgLooking: "Busco",
      subject: "Consulta de estancia"
    },

    legal: {
      title: "Aviso legal | Domia Stays",
      desc: "Datos de la empresa Domia Stays, condiciones de uso de este sitio web y dónde encontrar nuestra política de privacidad.",
      h1: "Aviso legal",
      lead: "Quién está detrás de este sitio web y las condiciones para usarlo.",
      cardTitle: "Quiénes somos",
      f: { company: "Empresa", trade: "Nombre comercial", taxId: "NIF", address: "Domicilio social", email: "Correo electrónico", phone: "Teléfono", registry: "Registro Mercantil", web: "Sitio web" },
      inFormation: "en constitución", provisional: "provisional",
      registryPending: "En trámite. Los datos de inscripción aparecerán aquí cuando la sociedad esté inscrita en el Registro Mercantil.",
      sections: [
        ["Este sitio web", ["{site} presenta los alojamientos turísticos que Domia Stays gestiona en Benidorm y en la Costa Blanca, y nuestro servicio de gestión para propietarios. Su titular es {name}, cuyos datos figuran en esta página.", "{booking}"]],
        ["Uso del sitio web", ["Puedes navegar por este sitio libremente y sin registrarte. Te pedimos que lo uses de forma lícita, sin intentar alterar su funcionamiento ni copiar sus contenidos con fines comerciales."]],
        ["Alojamientos, precios y licencias", ["Mantenemos los alojamientos, las fotos y los precios de esta web tan actualizados como podemos. Los precios son orientativos y varían según la temporada, las fechas y la duración de la estancia. El precio y las condiciones aplicables son los que te confirmamos al hacer la reserva.", "{licences}"]],
        ["Fotos, textos y marca", ["Los textos, fotos, vídeos, logotipo y diseño de este sitio pertenecen a Domia Stays o se usan con autorización. Puedes compartir enlaces a cualquier página, pero no copiar ni reutilizar sus contenidos sin nuestro permiso por escrito."]],
        ["Enlaces a otros sitios", ["Los enlaces a WhatsApp, Google Maps, plataformas de reserva y otros sitios se ofrecen para tu comodidad. No somos responsables de sus contenidos ni de cómo tratan tus datos."]],
        ["Disponibilidad", ["Procuramos que este sitio esté siempre disponible y sin errores, pero no podemos garantizarlo, y podemos cambiar sus contenidos en cualquier momento."]],
        ["Tus datos personales", ["Cómo usamos los datos que nos envías se explica en nuestra {privacy}. Este sitio web no usa cookies."]],
        ["Legislación aplicable", ["Estas condiciones se rigen por la ley española. Cualquier controversia se resolverá ante los juzgados y tribunales que correspondan según la ley; si eres consumidor, normalmente los de tu domicilio."]]
      ],
      booking: "Las reservas hechas en {booking}, nuestra web de reservas, o en plataformas como Airbnb y Booking.com se rigen por las condiciones que se muestran allí al reservar.",
      bookingNoSite: "Las reservas hechas en nuestra página de reservas, gestionada por Lodgify, o en plataformas como Airbnb y Booking.com se rigen por las condiciones que se muestran allí al reservar.",
      licences: "El número de registro turístico de cada alojamiento figura en su página."
    },

    privacy: {
      title: "Política de privacidad | Domia Stays",
      desc: "Cómo usa Domia Stays los datos que nos envías, quién los recibe, cuánto tiempo los guardamos y cómo ejercer tus derechos. Sin cookies.",
      h1: "Política de privacidad",
      lead: "Qué hacemos con tus datos, explicado con claridad.",
      cardTitle: "Responsable del tratamiento",
      cardNote: "Para cualquier cuestión sobre tus datos, escríbenos a {email}.",
      sections: [
        ["Qué datos tratamos y cuándo", [[
          ["Cuando nos contactas", "Los formularios de esta web no envían nada por sí mismos: abren WhatsApp o tu aplicación de correo con el mensaje preparado, y tú decides si lo envías. Si lo haces, recibimos lo que has escrito: normalmente tu nombre, tu teléfono o correo electrónico, tus fechas, el número de huéspedes y tu mensaje."],
          ["Cuando reservas online", "La página de reservas la gestiona Lodgify, nuestro programa de reservas. Te pide nombre, email, teléfono y datos de pago para tramitar tu reserva, y tiene su propio aviso de cookies."],
          ["Cuando te alojas en una de nuestras viviendas", "La ley española nos obliga a registrar la identidad y los datos de la estancia de cada huésped y a comunicarlos al Ministerio del Interior (SES.Hospedajes)."],
          ["Cuando eres propietario", "Si te interesa nuestro servicio de gestión, usamos tus datos de contacto y los de tu vivienda para preparar una propuesta y, si seguimos adelante, para gestionar el contrato."],
          ["Cuando visitas esta web", "No usamos cookies, analítica ni rastreadores publicitarios. La web está alojada en GitHub Pages, cuyos servidores registran datos técnicos como tu dirección IP para servir las páginas y mantenerlas seguras."]
        ]]],
        ["Para qué los usamos", [[
          ["Para responderte", "Contestar a tus preguntas y preparar la estancia o la propuesta que nos pides son medidas precontractuales aplicadas a petición tuya (artículo 6.1.b del RGPD)."],
          ["Para prestar el servicio", "Atender tu estancia o gestionar tu vivienda es necesario para cumplir el contrato (artículo 6.1.b)."],
          ["Para cumplir la ley", "El registro de viajeros, las facturas y la contabilidad son obligaciones legales (artículo 6.1.c)."],
          ["Para mantener la web", "Alojar la web de forma segura es de nuestro interés legítimo (artículo 6.1.f)."]
        ], "No usamos tus datos con fines publicitarios y nunca los vendemos. Solo te enviaremos novedades u ofertas si nos lo pides."]],
        ["Quién los recibe", [[
          "WhatsApp o tu proveedor de correo, según el canal que elijas para escribirnos.",
          "Plataformas de reserva como Airbnb o Booking.com, cuando reservas a través de ellas. Tratan tus datos según sus propias políticas de privacidad.",
          "Empresas que trabajan para nosotros, como nuestro programa de reservas y nuestra asesoría, solo en la medida necesaria y con contrato.",
          "El Ministerio del Interior y la Agencia Tributaria, cuando la ley lo exige."
        ], "Algunos de estos proveedores, como GitHub, están en Estados Unidos. Esas transferencias se basan en las garantías que prevé el RGPD, como las cláusulas contractuales tipo de la Comisión Europea."]],
        ["Cuánto tiempo los guardamos", [[
          "Consultas que no terminan en reserva ni contrato: hasta 12 meses después de nuestro último mensaje.",
          "Registro de viajeros: tres años desde el final de la estancia, como exige la ley.",
          "Reservas, contratos y facturas: el tiempo que exigen las normas fiscales y mercantiles, en general seis años."
        ]]],
        ["Tus derechos", ["Puedes pedirnos acceso a tus datos, su rectificación o supresión, limitar u oponerte a su uso, o recibirlos en un formato que puedas llevar a otro proveedor. Escríbenos a {email} y te responderemos en el plazo de un mes. Podemos pedirte que acredites tu identidad.", "Si no estás conforme con nuestra respuesta, puedes reclamar ante la Agencia Española de Protección de Datos en {aepd}."]],
        ["Cookies", ["Esta web no usa cookies ni tecnologías similares, así que no hay nada que aceptar ni rechazar. Si eso cambia, actualizaremos esta página y te pediremos el consentimiento antes de usar cualquier cookie que no sea estrictamente necesaria."]]
      ],
      formNote: "Solo usamos tus datos para responderte."
    },

    notFound: {
      title: "Página no encontrada | Domia Stays",
      h1: "Esta página no está aquí.",
      text: "Puede que se haya movido o que el enlace esté desactualizado.",
      home: "Ir a la página de inicio", homes: "Ver los alojamientos"
    },

    reviews: { via: "vía {source}", stars: "{n} de 5" }
  };

  var ro = {
    skip: "Sari la conținut",
    nav: { homes: "Locuințe", benidorm: "Benidorm", owners: "Pentru proprietari", about: "Despre noi", contact: "Contact", guest: "Informații pentru oaspeți", calc: "Calculator de venituri", main: "Principal", menu: "Meniu", close: "Închide", language: "Limba" },
    wa: {
      cta: "Scrie-ne pe WhatsApp", short: "WhatsApp",
      general: "Bună, Domia Stays! Aș dori informații despre un sejur în Benidorm.",
      home: "Bună, Domia Stays! Mă interesează „{name}” ({area}). Îmi puteți spune disponibilitatea și tarifele?",
      owner: "Bună, Domia Stays! Am o proprietate în Benidorm și aș dori o estimare a cât ar putea câștiga.",
      evaluation: "Bună, Domia Stays! Aș dori o evaluare gratuită a proprietății mele din Benidorm. Iată detaliile:",
      calc: "Bună, Domia Stays! Am folosit calculatorul de venituri și aș dori o evaluare gratuită a proprietății mele."
    },
    facts: { studio: "Garsonieră", bed1: "{n} dormitor", bedN: "{n} dormitoare", bath1: "{n} baie", bathN: "{n} băi", sleeps: "{n} persoane", size: "{n} m²" },
    price: { from: "de la", night: "/ noapte" },
    footer: {
      blurb: "Locuințe de vacanță în Benidorm și pe Costa Blanca, administrate de o echipă locală.",
      stay: "Cazare", owners: "Proprietari", company: "Domia Stays", contact: "Contact",
      management: "Administrare proprietăți", rights: "Toate drepturile rezervate", legal: "Aviz legal", privacy: "Politica de confidențialitate"
    },
    cta: {
      title: "Hai să-ți găsim locul pe golf",
      text: "Spune-ne datele și cine vine. Îți răspundem personal, de obicei în aceeași zi.",
      contact: "Trimite-ne un mesaj"
    },

    home: {
      videoPause: "Oprește videoclipul", videoPlay: "Pornește videoclipul",
      title: "Apartamente de vacanță în Benidorm | Domia Stays",
      desc: "Apartamente de vacanță în Benidorm, administrate de o echipă locală. Vezi locuințele, detaliile și întreabă-ne de datele tale pe WhatsApp.",
      browse: "Vezi locuințele",
      cine: {
        eyebrow: "Locuințe de vacanță alese cu grijă",
        pre: "Sejurul", gold: "tău", post: "pe", line2: "Costa Blanca",
        lead: "Apartamente îngrijite de oameni care locuiesc aici. Cheile, curățenia și ajutorul pe WhatsApp vin de la aceeași echipă locală.",
        scroll: "Derulează",
        introTitle: "Nu un site de anunțuri. O colecție aleasă.",
        introText: "Domia Stays este o agenție boutique de închirieri din Benidorm. Avem grijă de un număr mic de locuințe, alese intenționat, astfel încât la sosire totul să funcționeze simplu.",
        introAlt: "Golful Benidorm văzut de pe dealurile cu pini de deasupra plajei Levante"
      },
      videoLabel: "Benidorm văzut dinspre mare",
      homesTitle: "Apartamente de vacanță în Benidorm",
      homesAll: "Vezi toate cele {n} locuințe",
      includes: [
        ["O sosire ușoară", "Check-in de la {from}, cu yală inteligentă, cutie de chei sau cu unul dintre noi la ușă. Vrei să ajungi mai devreme? Spune-ne și facem tot posibilul să găsim o soluție."],
        ["O locuință pregătită", "Curățată la standard de hotel înainte de fiecare sosire, cu lenjerie și prosoape curate."],
        ["Ajutor local", "O persoană reală din Benidorm îți răspunde pe WhatsApp."],
        ["Extra, la cerere", "Transfer de la aeroport, cumpărături și experiențe, organizate înainte să aterizezi."]
      ],
      includesMore: "Citește informațiile pentru oaspeți",
      benidormTitle: "Benidorm, dincolo de vederea de pe ilustrată",
      benidormText: "Două plaje mari, munți în fundal, un oraș vechi cu străduțe înguste și o siluetă urbană cum nu mai găsești pe Mediterana.",
      benidormLink: "Citește ghidul Benidorm",
      benidormAlt: "Plaja Poniente și silueta orașului Benidorm la apus",
      stats: [["5 km", "de plaje cu nisip"], ["300+", "zile cu soare pe an"], ["2", "golfuri, cu orașul vechi între ele"], ["20 min", "cu barca până la insula Benidorm"], ["1400+ m", "vârful Puig Campana"], ["45 min", "de aeroportul din Alicante"]],
      ownersTitle: "Ai un apartament în Benidorm?",
      ownersText: "Îl administrăm de la cap la coadă: prețuri, oaspeți, curățenie, licențe și un raport în fiecare lună. Tu încasezi venitul, fără grijile de zi cu zi.",
      ownersFigure: "20%", ownersFigureLabel: "din venitul net pentru apartamente, după comisioanele platformelor (vile 24%). Acesta este tot comisionul nostru.",
      ownersCta: "Cum funcționează administrarea", ownersCalc: "Calculează-ți veniturile",
      reviewsTitle: "Ce spun oaspeții"
    },

    app: {
      title: "O aplicație pentru oaspeți și proprietari",
      lead: "Oaspeții au locuința și zona pe telefon. Proprietarii văd calendarul și unde merge fiecare euro. În română, engleză și spaniolă.",
      soon: "În curând",
      who: "Arată aplicația pentru",
      guests: "Oaspeți",
      owners: "Proprietari",
      note: "Ecrane reale din aplicație, cu date de exemplu.",
      ownersTitle: "Locuința ta, pe telefonul tău",
      ownersLead: "O aplicație pentru proprietarii noștri, în română, engleză și spaniolă. O deschizi oricând vrei să vezi ce se întâmplă cu locuința ta.",
      g: [
        ["Înainte de sosire", "Ora de check-in, indicații și o listă scurtă de pregătiri. Codul ușii și Wi-Fi-ul apar în ziua sosirii."],
        ["Cum funcționează", "Televizorul, plita, parcarea. Răspunsuri scurte, scrise pentru locuința ta."],
        ["Ce poți face în zonă", "Plaje, restaurante și excursii, și la ce distanță sunt."],
        ["Ajutor de la echipa noastră", "Scrie, sună sau spune-ne ce nu merge din câteva atingeri."]
      ],
      o: [
        ["Calendarul tău", "Vezi ce nopți sunt rezervate, care sunt libere și pe care le păstrezi pentru tine."],
        ["Unde merg banii", "TVA, comisioanele platformelor, comisionul nostru și cheltuielile, fiecare pe rândul lui. Ultimul rând este ce primești."],
        ["Datele tale", "Alege zilele în care vrei să folosești locuința și trimite-ne cererea."]
      ]
    },
    homes: {
      mapTitle: "Unde sunt locuințele", mapNote: "Alege o zonă ca să vezi locuințele. Preț pe noapte, de la cel mai mic. Harta este un desen, nu este la scară.",
      mapExample: "Locuințele marcate Exemplu și prețurile lor arată doar cum funcționează harta. Adăugăm acum locuințele noastre reale.",
      mapIsland: "Insula Benidorm", mapPin: "{area}: {homes}, de la {price} pe noapte",
      title: "Locuințe de vacanță în Benidorm: colecția | Domia Stays",
      desc: "Descoperă apartamentele Domia Stays din Benidorm și de pe Costa Blanca. Filtrează după zonă, oaspeți și dormitoare, apoi întreabă-ne de datele tale.",
      h1: "Locuințe de vacanță în Benidorm",
      lead: "Locuințe în Benidorm și pe Costa Blanca, fiecare administrată de echipa noastră. Deschide oricare pentru fotografii, detalii și prețuri.",
      filters: "Filtrează locuințele",
      area: "Zonă", allAreas: "Toate zonele", guests: "Oaspeți", anyGuests: "Oricâți", guestsN: "{n}+", beds: "Dormitoare", anyBeds: "Oricâte", bedsN: "{n}+",
      sort: "Ordonează", sortRec: "Recomandate", sortLow: "Preț crescător", sortHigh: "Preț descrescător",
      count1: "1 locuință", countN: "{n} locuințe",
      empty: "Nicio locuință nu corespunde filtrelor.", clear: "Șterge filtrele", emptyHelp: "Spune-ne ce cauți și îți recomandăm o locuință.",
      none: "Pregătim locuințe noi. Scrie-ne și îți spunem ce urmează.",
      exampleTag: "Exemplu"
    },

    homePage: {
      title: "{name} în {area} | Domia Stays",
      crumb: "Colecția",
      photos: "Fotografii cu {name}", showAll: "Vezi toate cele {n} fotografii", photoN: "Fotografia {i} din {n}", prev: "Fotografia anterioară", next: "Fotografia următoare", closeGallery: "Închide fotografiile",
      about: "Despre această locuință",
      inside: "Ce găsești înăuntru",
      know: "Bine de știut",
      checkIn: "Check-in", checkInVal: "de la {from}", checkOut: "Check-out", checkOutVal: "până la {out}",
      minStay: "Sejur minim", nights1: "{n} noapte", nightsN: "{n} nopți",
      licence: "Licență turistică",
      rules: "Regulile casei", rulesVal: "Fără petreceri, iar orele de liniște sunt cele stabilite de clădire.",
      where: "Unde se află", map: "Vezi {area} pe Google Maps",
      enquire: "Întreabă de datele tale",
      arrive: "Sosire", depart: "Plecare", guests: "Oaspeți", guest1: "1 oaspete", guestN: "{n} oaspeți",
      ask: "Întreabă de aceste date", askShort: "Întreabă de date",
      note: "Deschide WhatsApp cu mesajul gata de trimis. Îți răspundem personal, de obicei în aceeași zi.",
      rate: "Tarifele variază în funcție de sezon. Îți confirmăm prețul exact pentru datele tale.",
      email: "Sau scrie-ne pe e-mail", emailSubject: "Cerere: {name}",
      book: "Rezervă online", bookDates: "Vezi prețul și rezervă", bookNote: "Arată totalul exact pentru datele tale pe pagina noastră securizată de rezervări, operată de Lodgify.", bookShort: "Rezervă sau întreabă", orAsk: "sau întreabă-ne mai întâi", onAirbnb: "Vezi pe Airbnb", onBooking: "Vezi pe Booking.com",
      msg: "Bună, Domia Stays! Mă interesează „{name}” ({area}).",
      msgDates: "Sosire {in}, plecare {out}.", msgGuests: "Suntem {n}.", msgEnd: "Îmi puteți confirma disponibilitatea și tariful?",
      dateError: "Data plecării trebuie să fie după data sosirii.",
      more: "Alte locuințe", back: "Înapoi la colecție",
      reviews: "Oaspeții despre această locuință",
      example: "Anunț de exemplu: fotografiile, detaliile și prețul arată cum apare o locuință pe acest site. Adăugăm acum locuințele noastre reale."
    },

    owners: {
      title: "Administrare închirieri de vacanță în Benidorm | Domia Stays",
      desc: "Administrăm apartamentul sau vila ta din Benidorm: prețuri, oaspeți, curățenie și licențe. 20% din venitul net pentru apartamente, 24% pentru vile.",
      h1: "Apartamentul tău din Benidorm, administrat de la prima fotografie până la plata lunară.",
      lead: "Încredințează apartamentul unei echipe locale și lasă-l să aducă venit, fără grijile de zi cu zi.",
      cta: "Cere o evaluare gratuită", calc: "Calculează-ți veniturile",
      figure: "20%", figureLabel: "din venitul net pentru apartamente",
      figureNote: "Vile 24%. Închirieri sezoniere de câteva luni 15%. Întotdeauna după comisioanele platformelor, deci câștigăm doar când câștigă și locuința ta.",
      realityTitle: "Dacă o administrezi singur",
      reality: ["Consumă mult timp", "Complicat de organizat", "Venit neregulat", "Dependență de platforme ca Airbnb"],
      realityNote: "Multe proprietăți câștigă sub potențial pur și simplu din lipsă de optimizare.",
      oppTitle: "Cu Domia Stays",
      opp: ["Tarife pe noapte mai bune", "Grad de ocupare mai mare", "Oaspeți mai atent aleși"],
      oppNote: "Piața închirierilor pe termen scurt de pe Costa Blanca crește rapid. Proprietatea ta poate câștiga semnificativ mai mult decât prin închirierea clasică.",
      earnTitle: "Cât ar putea câștiga proprietatea ta",
      perMonth: "/ lună",
      earnNote: "Fiecare locuință e diferită, așa că nu dăm o singură cifră pentru toate. Introdu prețul tău pe noapte și gradul de ocupare: calculatorul arată comisioanele platformelor, comisionul nostru și ce îți rămâne, lună de lună.",
      priceTitle: "Prețuri simple și corecte",
      priceText: "Un comision clar pentru fiecare tip de locuință. Câștigăm doar când câștigă locuința ta, așa că a-ți umple calendarul la cel mai bun tarif e treaba noastră, nu grija ta.",
      pricePoints: ["Apartamente 20%, vile 24%, închirieri sezoniere de câteva luni 15%, întotdeauna din venitul net", "Fără costuri ascunse", "Transparență totală: rapoarte lunare, vizibilitatea rezervărilor și urmărirea veniturilor"],
      priceNote: "Comisionul se aplică la venitul net, după comisioanele platformelor. Fără taxă de înscriere și cu un raport transparent în fiecare lună.",
      talk: "Povestește-ne despre proprietatea ta",
      doTitle: "Ne ocupăm de tot",
      doLead: "Tot ce urmează este inclus în comisionul de administrare. Fără costuri ascunse, fără surprize.",
      groups: [
        ["Venituri", [
          ["Prețuri dinamice", "Tarife actualizate zilnic prin PriceLabs, în funcție de cerere, evenimentele locale și concurență."],
          ["Gestionarea rezervărilor", "Rezervările de pe Airbnb, Booking.com, VRBO și cele directe într-un singur calendar, ca o noapte să nu fie vândută de două ori."],
          ["Rapoarte lunare pentru proprietar", "În fiecare lună: venit brut, TVA, comisioanele platformelor, comisionul nostru și plata ta netă, linie cu linie."]
        ]],
        ["Oaspeți", [
          ["Check-in și check-out", "Yală inteligentă sau echipa locală, șapte zile pe săptămână. Instrucțiunile de sosire sunt trimise automat cu 24 de ore înainte."],
          ["Asistență pentru oaspeți", "O persoană reală din Benidorm le răspunde oaspeților pe WhatsApp."],
          ["Gestionarea cheilor", "Yală inteligentă, cutie de chei sau predare în persoană, după cum se potrivește fiecărei locuințe."]
        ]],
        ["Locuința", [
          ["Curățenie profesională", "Protocol de hotel după fiecare plecare. Verificată cu fotografii înainte de fiecare sosire."],
          ["Lenjerie și spălătorie", "Spălătorie profesională la fiecare schimb. Lenjerie și prosoape de calitate hotelieră, mereu pregătite."],
          ["Întreținere și reparații", "Tehnicieni locali de încredere. Organizăm reparația și te ținem la curent."]
        ]],
        ["Acte", [
          ["Înregistrare turistică", "Ne ocupăm de înscrierea locuinței în registrul de turism al Comunitat Valenciana (Registro de Turismo) și afișăm numărul în fiecare anunț, cum cere legea."],
          ["Raportare SES.Hospedajes", "Datele oaspeților sunt trimise automat Ministerului de Interne al Spaniei în 24 de ore de la fiecare check-in."],
          ["TVA 10% pentru fiecare sejur", "Din 1 decembrie 2026, sejururile de cel mult 30 de nopți au TVA de 10%. Pregătim factura pentru fiecare sejur și cifrele de TVA pentru fiecare trimestru."]
        ]]
      ],
      legalTitle: "Conformitate legală și fiscală",
      legalLead: "Ținem locuința ta în regulă cu normele spaniole și valenciene și ne adaptăm când acestea se schimbă.",
      legalChips: ["Registro de Turismo", "SES.Hospedajes", "TVA 10%", "Modelo 303", "GDPR"],
      legal: [
        ["Înregistrarea turistică valenciană", "Pentru fiecare locuință, reînnoită la cinci ani. Numărul ei în fiecare anunț."],
        ["Înregistrarea oaspeților prin SES.Hospedajes", "În 24 de ore de la check-in."],
        ["TVA 10% pentru sejururi de până la 30 de nopți", "În vigoare din 1 decembrie 2026. O factură pentru fiecare sejur."],
        ["Cifrele de TVA pentru Modelo 303", "În fiecare trimestru."],
        ["Sejururi de până la 10 nopți per oaspete", "Limita valenciană pentru o închiriere turistică."],
        ["Nu mai sunt necesare", "Numărul național NRUA (anulat de Curtea Supremă în mai 2026), Modelo 179 (acum platformele raportează direct la Hacienda) și taxa turistică (Comunitat Valenciana nu are)."]
      ],
      legalEnd: "Totul în regulă. Totul administrat. Zero griji.",
      stepsTitle: "Cum începem colaborarea",
      steps: [
        ["Evaluarea proprietății", "Analizăm locuința, cât poate câștiga realist și dacă poate fi înregistrată: regulile orașului, acordul asociației și asigurarea."],
        ["Pregătire", "Amenajare, cele necesare, o yală inteligentă și o verificare completă."],
        ["Crearea anunțului", "Fotografii profesionale, texte și prețuri pe fiecare platformă."],
        ["Publicare", "Online pe Airbnb, Booking.com, VRBO și pe site-ul direct."],
        ["Optimizare continuă", "Ajustăm constant prețurile, recenziile și rezultatele."]
      ],
      fitTitle: "Proprietățile potrivite pentru noi",
      fit: ["Apartamente bine amplasate", "Spații moderne sau renovate", "Prezentare de calitate", "În Benidorm și pe Costa Blanca"],
      faqTitle: "Ce ne întreabă proprietarii",
      faq: [
        ["Cât costă administrarea unei închirieri de vacanță în Benidorm?", "La noi, 20% din venitul net pentru apartamente, 24% pentru vile și 15% pentru închirieri sezoniere de câteva luni, plus TVA de 21% la comision. Net înseamnă după comisioanele platformelor. Nu există taxă de înscriere."],
        ["Ce include comisionul?", "Prețurile, rezervările, mesajele cu oaspeții, check-in și check-out, organizarea curățeniei, a lenjeriei și a reparațiilor, înregistrarea oaspeților la poliție și un raport în fiecare lună."],
        ["Am nevoie de licență turistică pentru a-mi închiria apartamentul?", "Da. Locuința trebuie înscrisă în Registrul de Turism al Comunității Valenciene, iar numărul ei trebuie să apară în fiecare anunț. Înainte de a începe verificăm regulile orașului, acordul asociației de proprietari și asigurarea, apoi ne ocupăm de înregistrare."],
        ["Câte nopți poate sta un oaspete?", "Până la 10 nopți într-o locuință turistică: aceasta este limita în Comunitatea Valenciană. Sejururile mai lungi au nevoie de alt tip de contract, cum ar fi închirierea sezonieră, și le administrăm și pe acestea."],
        ["Îmi puteți administra apartamentul dacă locuiesc în străinătate?", "Da. Echipa noastră este în Benidorm pentru chei, curățenie și reparații. Tu urmărești totul prin raportul lunar și ne scrii pe WhatsApp în română, engleză sau spaniolă."],
        ["Unde va fi publicată locuința mea?", "Pe Airbnb, Booking.com, VRBO și pe site-ul nostru, cu un singur calendar, astfel încât o noapte să nu fie vândută de două ori."]
      ],
      endTitle: "Te gândești să-ți închiriezi proprietatea?",
      endText: "Trimite-ne adresa și câteva fotografii pe WhatsApp. Revenim cu o estimare onestă a cât ar putea câștiga.",
      endCta: "Înscrie-ți proprietatea"
    },

    ownerAreas: {
      "crumb": "Pentru proprietari",
      "guests": "Ce caută oaspeții aici",
      "where": "Unde se află",
      "whereText": "Alege altă zonă ca să vezi ce spunem despre ea.",
      "run": "Cum am avea grijă de locuința ta aici",
      "legal": "Înainte de a primi oaspeți",
      "legalNote": "Reguli verificate în decembrie 2026. Primăriile le schimbă, așa că le verificăm din nou înainte să semnezi ceva.",
      "cost": "Cât costă",
      "costText": "Comisionul nostru este de 20% din venitul net pentru apartamente, 24% pentru vile și 15% pentru închirieri sezoniere de câteva luni. Net înseamnă după comisioanele platformelor. La comision se adaugă TVA de 21% și nu există taxă de înscriere.",
      "all": "Vezi tot ce este inclus",
      "faqTitle": "Ce ne întreabă proprietarii",
      "more": "Ai o locuință într-o anumită zonă?",
      "moreText": "Ce caută oaspeții, cum am administra locuința și ce reguli ale primăriei se aplică.",
      "end": "Povestește-ne despre locuința ta",
      "endText": "Trimite-ne adresa și câteva fotografii pe WhatsApp. Îți spunem sincer cât ar putea câștiga și dacă poate fi înregistrată.",
      "wa": "Bună, Domia Stays! Am o locuință în zona {area} și aș dori o evaluare gratuită. Iată detaliile:",
      "levante": {
        name: "Levante",
        title: "Administrare închirieri de vacanță în Levante, Benidorm | Domia Stays",
        desc: "Ai un apartament lângă plaja Levante din Benidorm? Cum l-am administra, ce caută oaspeții și ce reguli ale primăriei verificăm mai întâi.",
        h1: "Apartamentul tău din Levante, îngrijit tot anul",
        lead: "Levante este Benidormul pe care mulți și-l imaginează primul: plaja, faleza și cele mai animate străzi. Ne ocupăm de oaspeți, curățenie și acte.",
        alt: "Plaja Levante și faleza ei, văzute de la belvederea din centrul vechi",
        guests: [["Plaja", "Aproximativ doi kilometri de nisip, cu faleza chiar în spate."], ["Totul pe jos", "Restaurantele, magazinele și viața de noapte sunt aproape, așa că mulți oaspeți nu au nevoie de mașină."], ["Un sejur animat", "Levante este ales pentru atmosferă. Străzile liniștite și etajele înalte merită menționate în anunț."]],
        run: [["Reguli clare", "Orele de liniște și numărul maxim de oaspeți sunt anunțate înainte de rezervare și din nou înainte de sosire."], ["Schimburi rapide", "Sejururile turistice au o limită de 10 nopți, așa că planificăm curățenia și lenjeria la fiecare plecare."], ["Un anunț sincer", "Dacă strada este animată noaptea, o spunem. Așa evităm recenziile proaste."]],
        legal: [["Raportul primăriei", "Benidorm emite un raport de compatibilitate pentru fiecare locuință. Aceasta trebuie să aibă cel puțin 38 m² sau un loc de parcare propriu."], ["Acordul clădirii", "Asociația de proprietari trebuie să accepte utilizarea turistică."], ["Licența de ocupare", "Trebuie să fie valabilă și să corespundă locuinței de azi. O renovare neaprobată poate opri procesul."], ["Numărul din Registrul de Turism", "După înregistrare, numărul apare în fiecare anunț. Nu publicăm locuințe fără număr."]],
        faq: [["Mai pot înregistra un apartament în Levante?", "Benidorm nu a oprit înregistrările noi, dar decide pentru fiecare locuință în parte. Verificăm suprafața, parcarea, acordul asociației și licența de ocupare înainte să te angajezi."], ["Îi vor deranja sejururile scurte pe vecinii mei?", "Este primul lucru pe care îl planificăm: ore de liniște clare, o limită de oaspeți și o persoană din zonă care răspunde când ceva nu e în regulă."]]
      },
      "poniente": {
        name: "Poniente",
        title: "Administrare închirieri de vacanță în Poniente, Benidorm | Domia Stays",
        desc: "Ai un apartament lângă plaja Poniente din Benidorm? Cum l-am administra, ce caută oaspeții și ce reguli ale primăriei verificăm mai întâi.",
        h1: "Apartamentul tău din Poniente, administrat cu grijă",
        lead: "Poniente este golful mai lung și mai liniștit, de cealaltă parte a centrului vechi. Se potrivește familiilor și celor care vor spațiu. Ne ocupăm de sejur de la rezervare până la plată.",
        alt: "Plaja Poniente văzută din aer, cu turnurile Intempo în spate",
        guests: [["Loc pe nisip", "Aproximativ trei kilometri de plajă, mai lată și mai liniștită decât Levante."], ["Faleza", "Faleza cu forme de val urmează golful până la centrul vechi."], ["Serile", "Terasele orientate spre vest prind apusul. Dacă a ta îl prinde, trebuie să fie prima fotografie."]],
        run: [["Pregătit pentru familii", "Un pătuț, un scaun de masă pentru copii și o bucătărie completă contează aici mai mult decât un televizor mare."], ["Fotografii la ora potrivită", "Planificăm fotografiile terasei în lumina de după-amiază târziu."], ["Sosire cu mașina", "Trimitem indicațiile de parcare înainte de sosire, cu numărul locului dacă locuința are unul."]],
        legal: [["Raportul primăriei", "Benidorm emite un raport de compatibilitate pentru fiecare locuință. Aceasta trebuie să aibă cel puțin 38 m² sau un loc de parcare propriu."], ["Acordul clădirii", "Asociația de proprietari trebuie să accepte utilizarea turistică."], ["Licența de ocupare", "Trebuie să fie valabilă și să corespundă locuinței de azi. O renovare neaprobată poate opri procesul."], ["Numărul din Registrul de Turism", "După înregistrare, numărul apare în fiecare anunț. Nu publicăm locuințe fără număr."]],
        faq: [["Mai pot înregistra un apartament în Poniente?", "Benidorm nu a oprit înregistrările noi, dar decide pentru fiecare locuință în parte. Verificăm suprafața, parcarea, acordul asociației și licența de ocupare înainte să te angajezi."], ["Pot păstra câteva săptămâni pentru mine?", "Da. Spune-ne datele din timp și le blocăm în calendar înainte să le poată rezerva cineva."]]
      },
      "old-town": {
        name: "Centrul Vechi",
        title: "Administrare închirieri în centrul vechi din Benidorm | Domia Stays",
        desc: "Ai o locuință în centrul vechi din Benidorm? Cum am administra-o, ce caută oaspeții și ce reguli verificăm mai întâi, precum cei 38 m².",
        h1: "Locuința ta din centrul vechi, ușor de găsit și de folosit",
        lead: "Străzi înguste, baruri cu tapas și belvederea albă dintre două plaje. Locuințele de aici au personalitate. Noi facem ca sosirea și sejurul să fie simple.",
        alt: "Balustrada albă a Balcón del Mediterráneo din centrul vechi al Benidormului",
        guests: [["Personalitate", "Oaspeții vin pentru străduțe, tapas și piața bisericii, nu pentru un complex turistic."], ["Două plaje", "Levante și Poniente sunt la o plimbare scurtă."], ["Cupluri și escapade", "Locuințele mici merg bine aici când fotografiile le arată așa cum sunt."]],
        run: [["O sosire ușor de urmat", "Multe străzi sunt înguste sau închise mașinilor. Trimitem o hartă cu locul de oprire, cea mai apropiată parcare și fotografii cu ușa."], ["Scări și valize", "Dacă nu există lift, anunțul o spune și precizează etajul."], ["Draperii și ferestre mai bune", "Pe o stradă animată, mici îmbunătățiri ajută la somn. Le propunem înainte de primul sejur."]],
        legal: [["Întâi, suprafața", "Benidorm cere cel puțin 38 m² sau un loc de parcare al locuinței. La multe apartamente mici din centrul vechi, acesta e primul lucru de verificat."], ["Acordul clădirii", "Asociația de proprietari trebuie să accepte utilizarea turistică."], ["Licența de ocupare", "Trebuie să fie valabilă și să corespundă locuinței de azi. O renovare neaprobată poate opri procesul."], ["Numărul din Registrul de Turism", "După înregistrare, numărul apare în fiecare anunț. Nu publicăm locuințe fără număr."]],
        faq: [["Apartamentul meu are sub 38 m². Poate fi închiriat turistic?", "Doar dacă are un loc de parcare asociat, conform interpretării planului urbanistic din octombrie 2025. Dacă nu, ar putea fi posibilă o închiriere sezonieră de câteva luni și o discutăm împreună."], ["Nu există parcare. Este o problemă pentru oaspeți?", "De obicei nu, dacă știu din timp. Trimitem cele mai apropiate parcări și un loc de oprire înainte de sosire."]]
      },
      "cala-de-finestrat": {
        name: "Cala de Finestrat",
        title: "Administrare închirieri de vacanță în Cala de Finestrat | Domia Stays",
        desc: "Ai o locuință în Cala de Finestrat? Înregistrările turistice noi sunt suspendate. Ce înseamnă pentru tine și cum am administra locuința.",
        h1: "Locuința ta din La Cala, administrată după reguli",
        lead: "La Cala este o plajă mică și adăpostită, chiar la vest de Benidorm, îndrăgită de familii. Regulile sunt mai stricte decât în Benidorm, așa că începem cu actele.",
        alt: "Golful adăpostit La Cala de Finestrat, cu Benidorm în spate",
        guests: [["O plajă mică și adăpostită", "Un golf cu nisip, cu propria faleză cu cafenele și restaurante."], ["Piscină și spațiu", "Multe clădiri au piscină comună, lucru căutat de familii."], ["Benidorm alături", "Destul de aproape pentru o seară în oraș, destul de departe pentru un somn bun."]],
        run: [["Regulile piscinei, în ghid", "Programul și regulile complexului tău sunt în ghidul oaspetelui, în limba lui."], ["Gândit pentru familii", "Un pătuț, jucării de plajă și o mașină de spălat aduc recenzii bune aici."], ["Totaluri complete", "Oaspeții văd costul curățeniei în total înainte să rezerve."]],
        legal: [["Înregistrările noi sunt suspendate", "În martie 2025, primăria din Finestrat a oprit emiterea raportului necesar pentru locuințe turistice noi, cât timp își scrie propriile reguli. Nu am găsit niciun anunț că suspendarea s-a încheiat."], ["Este deja înregistrată?", "Verificăm dacă înregistrarea este valabilă și pe numele tău, apoi putem începe."], ["Verifică în ce localitate ești", "Unele clădiri din jurul La Cala aparțin de Villajoyosa, care a suspendat în octombrie 2026 licențele noi pentru locuințe turistice într-o parte a localității."], ["Încă neînregistrată?", "O închiriere sezonieră de câteva luni, de exemplu pentru muncă sau studii, are alte reguli. Putem vedea dacă i se potrivește locuinței tale."]],
        faq: [["Pot obține o licență turistică nouă în La Cala?", "Din ce știm, nu în acest moment. Finestrat a suspendat raportul primăriei în martie 2025, iar Villajoyosa a suspendat licențele noi într-o parte a localității în octombrie 2026. Trimite-ne adresa și verificăm situația actuală."], ["Cumpăr o locuință care are deja licență. O pot păstra?", "Nu te baza pe asta. Cere unui avocat să confirme înainte să semnezi, fiindcă depinde de înregistrare și de regulile localității din acel moment."]]
      }
    },
    calc: {
      title: "Calculator de venituri pentru proprietari | Domia Stays",
      desc: "Cât îți aduce o închiriere de vacanță în Benidorm pe Airbnb, Booking.com, VRBO sau direct, după TVA de 10%, platforme și comisionul nostru.",
      crumb: "Pentru proprietari",
      h1: "Calculator de venituri",
      lead: "Alege tipul locuinței și vezi cât îți aduce o rezervare pe fiecare canal. Oaspeții plătesc TVA de 10% pentru sejururi de până la 30 de nopți; comisionul Domia (20% pentru apartamente, 24% pentru vile) se aplică la venitul fără TVA, după comisioanele platformelor, plus TVA de 21% la comision.",
      home: "Tipul locuinței", homes: ["Garsonieră", "1 dormitor", "2 dormitoare", "3 dormitoare", "Vilă", "Vilă cu piscină"],
      price: "Prețul rezervării, cu TVA", channel: "Canal de rezervare", direct: "Direct",
      flowPrice: "Plătește oaspetele", flowVat: "TVA 10%, plătit la Hacienda", flowFee: "Comision {channel} ({pct}%)", flowNet: "Venit net fără TVA", flowDomia: "Domia {pct}%", flowDomiaVat: "TVA 21% la comisionul Domia", flowYou: "Primești",
      split: "Unde merg banii", splitYou: "Tu (proprietar)", splitDomia: "Domia Stays", splitVat: "TVA (sejur + comision)",
      byChannel: "Plata ta pe fiecare canal",
      year: "Estimează-ți anul", nights: "Nopți rezervate pe lună", nightsUnit: "nopți", rate: "Tarif mediu pe noapte, cu TVA", rateUnit: "/ noapte",
      annual: "Plata ta anuală estimată", perYear: "/ an",
      note: "Estimare înainte de costurile tale de întreținere și de impozitul pe venit. Fiecare tip de locuință pornește de la cifre obișnuite în Benidorm. Comisioanele platformelor în 2026: Airbnb 15,5% (doar pentru gazdă), Booking.com în jur de 15% plus plăți, VRBO 12%, direct aproximativ 3% pentru plata cu cardul.",
      cta: "Cere o evaluare gratuită", back: "Înapoi la Pentru proprietari"
    },

    benidorm: {
      title: "Ghid Benidorm: plaje, zone și ce să faci | Domia Stays",
      desc: "Unde să stai în Benidorm: Levante, Poniente, orașul vechi și Rincón de Loix, plus lucrurile care merită făcute în apropiere.",
      h1: "Benidorm: unde să stai și ce să faci",
      lead: "Două golfuri largi, peste 300 de zile cu soare și o siluetă urbană unică. Iată unde sunt locuințele noastre și ce poți face în jur.",
      heroAlt: "Plaja Levante văzută din Balcón del Mediterráneo",
      areasTitle: "Cartierele",
      areas: [
        { key: "Playa de Levante", img: "levante-summer", text: "Semicercul auriu și plin de viață, soare toată ziua, cafenele pe faleză și stațiunea la cea mai bună energie.", good: "Plajă, viață de noapte, restaurante" },
        { key: "Playa de Poniente", img: "poniente-aerial", text: "Golful mai liniștit și mai larg, plaje pentru familii, silueta Intempo și plimbări lungi la apus.", good: "Familii, apusuri, spațiu" },
        { key: "Casco Antiguo", img: "old-town-balcon", text: "Străduțe albe, baruri cu tapas și Balcón del Mediterráneo, între cele două plaje.", good: "Tapas, farmec, priveliști" },
        { key: "Rincón de Loix", img: "bay-from-hills", text: "Complexe mai liniștite, cu piscine, la câțiva pași de capătul plajei Levante.", good: "Piscine, liniște, preț bun" },
        { key: "Cala de Finestrat", img: "", text: "Un golf adăpostit cu nisip, chiar la vest de Poniente, cu propria faleză cu cafenele și un ritm mai lent.", good: "Apă liniștită, familii, seri la mare" },
        { key: "Sierra Cortina", img: "", text: "O zonă rezidențială pe deal, între Benidorm și Finestrat, lângă terenurile de golf și aproape de Terra Mítica, cu priveliști spre golf.", good: "Golf, spațiu, priveliști" }
      ],
      goodFor: "Potrivit pentru",
      homesIn1: "1 locuință în {area}", homesInN: "{n} locuințe în {area}",
      doTitle: "Ce merită făcut",
      todo: [
        ["Balcón del Mediterráneo", "Belvederea albă dintre cele două plaje, imaginea clasică a Benidormului la apus."],
        ["Tapas în orașul vechi", "Plimbă-te prin casco antiguo pentru taverne, vermut și cele mai proaspete fructe de mare."],
        ["Traseele din Sierra Helada", "Mergi pe faleza de deasupra Levante pentru priveliști peste tot golful, până la insulă."],
        ["Isla de Benidorm", "Ia micul feribot până pe insulă pentru snorkeling și o după-amiază liniștită."],
        ["Parcuri tematice", "Terra Mítica, Aqualandia și Terra Natura, la un drum scurt, pentru o zi plină."],
        ["Apusuri pe Poniente", "Plaja largă din vest este locul perfect când soarele coboară în mare."]
      ],
      picsTitle: "Benidorm în imagini",
      pics: [["bay-aerial", "Golful văzut de sus"], ["cove", "Un golfuleț ascuns"], ["palms", "Țărmuri cu palmieri"], ["golden-hour", "Ora de aur pe plajă"], ["sailboats", "Velieri lângă port"], ["towers", "O siluetă urbană inconfundabilă"]],
      endTitle: "Găsește-ți baza în Benidorm"
    },

    about: {
      title: "Despre Domia Stays | Închirieri de vacanță în Benidorm",
      desc: "Domia Stays Group este o echipă locală de închirieri de vacanță din Benidorm. Fiecare locuință este verificată, pregătită și întreținută de oameni care locuiesc aici.",
      h1: "Despre Domia Stays",
      lead: "O agenție locală cu o viziune internațională, construită pe o singură idee: fiecare sejur să fie simplu.",
      storyTitle: "Feel at home, anywhere",
      story: [
        "Domia Stays Group s-a născut pe Costa Blanca dintr-o convingere simplă: o locuință de vacanță trebuie să fie simplă, atât pentru oaspetele care o rezervă, cât și pentru proprietarul care ne-o încredințează. Suntem o echipă locală în Benidorm și tratăm fiecare locuință ca pe a noastră.",
        "Rămânem intenționat suficient de mici ca să ne pese. Fiecare proprietate este verificată, amenajată, fotografiată și întreținută de oameni care locuiesc aici, astfel încât ce vede oaspetele online este exact ce găsește la sosire. Standarde de ospitalitate, experiență imobiliară și atenție la venituri, toate în slujba unei promisiuni: feel at home, anywhere."
      ],
      imgAlt: "Balcón del Mediterráneo din orașul vechi al Benidormului",
      valuesTitle: "În ce credem",
      values: [
        ["Local și disponibil", "Oameni reali în Benidorm, la un mesaj pe WhatsApp distanță."],
        ["Alese cu grijă, prezentate onest", "Locuințe în care am sta și noi cu plăcere. Fără surprize la sosire."],
        ["Simplu, de la început până la sfârșit", "Rezervarea, sosirea, sejurul, plecarea: fiecare pas făcut ușor."]
      ],
      endTitle: "Vino să stai la noi"
    },

    guest: {
      title: "Informații pentru oaspeți: check-in, chei și întrebări | Domia Stays",
      desc: "Orele de check-in și check-out, cheile, garanția, Wi-Fi, animalele de companie și cum contactezi echipa Domia Stays în timpul sejurului în Benidorm.",
      h1: "Informații pentru oaspeți",
      lead: "Tot ce ai nevoie pentru un sejur fără griji: sosirea, lucrurile esențiale și cum ne contactezi.",
      everyTitle: "La fiecare sejur",
      every: [
        ["Kit de bun venit inclus", "Produse esențiale alese cu grijă, rezerve și un ghid personal al Costa Blanca."],
        ["Standarde înalte pentru oaspeți", "Lenjerie de calitate hotelieră, produse de îngrijire și o locuință complet pregătită înainte de fiecare sosire."]
      ],
      faqTitle: "Întrebări frecvente",
      faq: [
        ["Care sunt orele de check-in și check-out?", "Check-in de la {from}, iar check-out până la {out}. Vrei să ajungi mai devreme? Scrie-ne pe WhatsApp și facem tot posibilul să găsim o soluție."],
        ["Cum primesc cheile?", "Majoritatea locuințelor au yală inteligentă sau cutie de chei cu un cod pe care ți-l trimitem înainte de sosire; la unele te întâmpinăm personal. Primești indicații clare și tot ce îți trebuie cu o zi înainte de check-in."],
        ["Este necesară o garanție?", "Legea spaniolă cere o garanție returnabilă și un act de identitate la check-in. Garanția se returnează după check-out, după ce confirmăm că locuința este în ordine (de obicei în câteva zile)."],
        ["Îi înregistrați pe oaspeți la poliție?", "Da. Legea spaniolă cere înregistrarea oaspeților; ne ocupăm digital de ea înainte sau la sosire, ca totul să fie în regulă fără nicio grijă pentru tine."],
        ["Există Wi-Fi și aer condiționat?", "Fiecare locuință are Wi-Fi rapid și aer condiționat. Numele rețelei și parola sunt în ghidul de bun venit și afișate în apartament."],
        ["Sunt acceptate animalele de companie?", "Unele locuințe acceptă animale, după regulile proprietarului. Întreabă-ne înainte de rezervare și îți găsim apartamentul potrivit."],
        ["Prețurile includ TVA?", "Da. Din 1 decembrie 2026, sejururile de cel mult 30 de nopți în Spania au TVA de 10%, iar prețul pe care îl vezi la rezervare îl include deja."],
        ["Care este cel mai lung sejur pe care îl pot rezerva?", "Până la 10 nopți: limita pentru o închiriere de vacanță în Comunitat Valenciana. Plănuiești un sejur mai lung pentru muncă sau studii? Scrie-ne și îți spunem ce este posibil."],
        ["Cum primesc ajutor în timpul sejurului?", "Cel mai rapid pe WhatsApp: îți răspunde o persoană reală, din zonă, la {phone}. Ne poți scrie și la {email}."]
      ],
      knowTitle: "Bine de știut",
      know: [
        ["Cum ajungi", "Aeroportul Alicante-Elche (ALC) este la aproximativ 45 de minute. Putem organiza un transfer la cerere."],
        ["Regulile casei", "Respectă orele de liniște ale clădirii, fără petreceri, și lasă locuința așa cum ai găsit-o. Regulile complete sunt în fiecare apartament."],
        ["Urgențe", "112 pentru orice urgență. O problemă care nu e urgentă în apartament? Scrie-ne și o rezolvăm repede."]
      ],
      endTitle: "Mai ai o întrebare?"
    },

    contact: {
      title: "Contact Domia Stays | Închirieri de vacanță în Benidorm",
      desc: "Scrie-i echipei Domia Stays pe WhatsApp, pe e-mail sau prin formular. Îți răspundem personal, de obicei în aceeași zi.",
      h1: "Contact",
      lead: "Spune-ne datele și cine vine. Îți răspundem personal, de obicei în aceeași zi.",
      waLabel: "WhatsApp, cel mai rapid", emailLabel: "E-mail", phoneLabel: "Telefon", based: "Suntem în",
      owner: "Ești proprietar?", ownerLink: "Vezi cum funcționează administrarea",
      formTitle: "Trimite o cerere",
      name: "Numele tău", namePh: "ex. Ana Popescu", dates: "Date", datesPh: "ex. 12–19 aug.",
      guests: "Oaspeți", guestOpts: ["1 adult", "2 adulți", "2 adulți + copii", "Familie / grup (4+)"],
      message: "Ce cauți?", messagePh: "Vedere la mare, aproape de orașul vechi, un golf liniștit…",
      send: "Trimite pe WhatsApp", sendEmail: "Trimite pe e-mail",
      note: "Deschide WhatsApp sau aplicația de e-mail cu detaliile gata de trimis. Nu ai nevoie de cont.",
      msgIntro: "Bună, Domia Stays! Aș dori informații despre un sejur.", msgName: "Nume", msgDates: "Date", msgGuests: "Oaspeți", msgLooking: "Caut",
      subject: "Cerere de sejur"
    },

    legal: {
      title: "Aviz legal | Domia Stays",
      desc: "Datele companiei Domia Stays, condițiile de utilizare a acestui site și unde găsești politica de confidențialitate.",
      h1: "Aviz legal",
      lead: "Cine administrează acest site și condițiile de utilizare. Traducere de curtoazie: versiunea în spaniolă este cea care face fe.",
      cardTitle: "Cine suntem",
      f: { company: "Companie", trade: "Nume comercial", taxId: "Cod fiscal (NIF)", address: "Sediu social", email: "E-mail", phone: "Telefon", registry: "Registrul Comerțului", web: "Site" },
      inFormation: "în curs de constituire", provisional: "provizoriu",
      registryPending: "În curs de înregistrare. Datele vor apărea aici după înscrierea companiei în Registrul Comerțului.",
      sections: [
        ["Acest site", ["{site} prezintă locuințele de vacanță administrate de Domia Stays în Benidorm și pe Costa Blanca, precum și serviciul nostru de administrare pentru proprietari. Este administrat de {name}, ale cărei date se află pe această pagină.", "{booking}"]],
        ["Utilizarea site-ului", ["Poți naviga liber pe acest site, fără înregistrare. Te rugăm să îl folosești legal și să nu încerci să-l perturbi sau să-i copiezi conținutul în scop comercial."]],
        ["Locuințe, prețuri și licențe", ["Păstrăm locuințele, fotografiile și prețurile de pe acest site cât mai exacte. Prețurile sunt orientative și variază în funcție de sezon, date și durata sejurului. Prețul și condițiile care se aplică sejurului tău sunt cele confirmate la rezervare.", "{licences}"]],
        ["Fotografii, texte și marcă", ["Textele, fotografiile, videoclipurile, logo-ul și designul acestui site aparțin Domia Stays sau sunt folosite cu permisiune. Poți distribui linkuri către orice pagină, dar te rugăm să nu copiezi sau să refolosești conținutul fără acordul nostru scris."]],
        ["Linkuri către alte site-uri", ["Linkurile către WhatsApp, Google Maps, platforme de rezervare și alte site-uri sunt pentru comoditatea ta. Nu răspundem de conținutul lor sau de modul în care îți folosesc datele."]],
        ["Disponibilitate", ["Ne străduim ca site-ul să fie mereu online și fără erori, dar nu putem garanta acest lucru și putem modifica oricând conținutul."]],
        ["Datele tale personale", ["Modul în care folosim datele pe care ni le trimiți este explicat în {privacy}. Acest site nu folosește cookie-uri."]],
        ["Legea aplicabilă", ["Aceste condiții sunt guvernate de legea spaniolă. Orice litigiu va fi soluționat de instanțele stabilite de lege. Dacă ești consumator, acestea sunt de obicei instanțele de la domiciliul tău."]]
      ],
      booking: "Rezervările făcute pe {booking}, site-ul nostru de rezervări, sau pe platforme precum Airbnb și Booking.com urmează condițiile afișate acolo la rezervare.",
      bookingNoSite: "Rezervările făcute pe pagina noastră de rezervări, operată de Lodgify, sau pe platforme precum Airbnb și Booking.com urmează condițiile afișate acolo la rezervare.",
      licences: "Numărul de înregistrare turistică al fiecărei locuințe apare pe pagina ei."
    },

    privacy: {
      title: "Politica de confidențialitate | Domia Stays",
      desc: "Cum folosește Domia Stays datele pe care ni le trimiți, cine le primește, cât timp le păstrăm și cum îți exerciți drepturile. Fără cookie-uri.",
      h1: "Politica de confidențialitate",
      lead: "Ce facem cu datele tale, pe înțelesul tuturor. Traducere de curtoazie: versiunea în spaniolă este cea care face fe.",
      cardTitle: "Cine este responsabil",
      cardNote: "Pentru orice întrebare despre datele tale, scrie-ne la {email}.",
      sections: [
        ["Ce colectăm și când", [[
          ["Când ne contactezi", "Formularele de pe acest site nu trimit nimic singure. Ele deschid WhatsApp sau aplicația de e-mail cu mesajul pregătit, iar tu decizi dacă îl trimiți. Dacă îl trimiți, primim ce ai scris: de obicei numele, telefonul sau adresa de e-mail, datele, numărul de oaspeți și mesajul."],
          ["Când rezervi online", "Pagina de rezervări este operată de Lodgify, programul nostru de rezervări. Îți cere numele, emailul, telefonul și datele de plată ca să putem procesa rezervarea și are propria notificare despre cookie-uri."],
          ["Când stai într-una dintre locuințele noastre", "Legea spaniolă ne obligă să înregistrăm identitatea și detaliile sejurului fiecărui oaspete și să le trimitem Ministerului de Interne (SES.Hospedajes)."],
          ["Când ești proprietar", "Dacă ne întrebi despre serviciul de administrare, folosim datele tale de contact și detaliile proprietății pentru a pregăti o ofertă și, dacă mergi mai departe, pentru a gestiona contractul."],
          ["Când vizitezi acest site", "Nu există cookie-uri, analiză de trafic sau instrumente de publicitate. Site-ul este găzduit pe GitHub Pages, ale cărui servere înregistrează date tehnice, precum adresa IP, pentru a livra paginile și a le păstra în siguranță."]
        ]]],
        ["De ce le folosim", [[
          ["Ca să-ți răspundem", "Răspunsul la întrebări și pregătirea sejurului sau a ofertei cerute sunt pași făcuți la cererea ta înainte de un contract (articolul 6.1.b din GDPR)."],
          ["Ca să oferim serviciul", "Grija pentru sejurul tău sau administrarea proprietății tale sunt necesare pentru executarea contractului (articolul 6.1.b)."],
          ["Ca să ne respectăm obligațiile legale", "Înregistrarea oaspeților, facturile și evidențele contabile sunt cerute de lege (articolul 6.1.c)."],
          ["Ca site-ul să funcționeze", "Găzduirea sigură a site-ului este în interesul nostru legitim (articolul 6.1.f)."]
        ], "Nu folosim datele tale pentru publicitate și nu le vindem niciodată. Îți trimitem noutăți sau oferte doar dacă ne ceri."]],
        ["Cine le primește", [[
          "WhatsApp sau furnizorul tău de e-mail, oricare dintre ele îl folosești ca să ne scrii.",
          "Platforme de rezervare precum Airbnb sau Booking.com, când rezervi prin ele. Ele îți tratează datele conform propriilor politici de confidențialitate.",
          "Companii care lucrează pentru noi, precum programul de rezervări și contabilul nostru, doar în măsura în care au nevoie și pe bază de contract.",
          "Ministerul de Interne și autoritățile fiscale, când legea o cere."
        ], "Unii dintre acești furnizori, precum GitHub, au sediul în Statele Unite. Transferurile se bazează pe garanțiile prevăzute de GDPR, precum clauzele contractuale standard ale Comisiei Europene."]],
        ["Cât timp le păstrăm", [[
          "Cererile care nu duc la o rezervare sau la un contract: până la 12 luni de la ultimul nostru mesaj.",
          "Evidențele de înregistrare a oaspeților: trei ani de la sejur, cum cere legea.",
          "Rezervări, contracte și facturi: cât cer legislația fiscală și comercială, în general șase ani."
        ]]],
        ["Drepturile tale", ["Poți cere să vezi datele pe care le avem despre tine, să le corectezi, să le ștergi, să restrângi sau să te opui folosirii lor ori să le primești într-un format pe care îl poți folosi în altă parte. Scrie-ne la {email} și îți răspundem în cel mult o lună. Este posibil să-ți cerem să confirmi cine ești.", "Dacă nu ești mulțumit de răspuns, poți depune o plângere la Agenția Spaniolă pentru Protecția Datelor, la {aepd}."]],
        ["Cookie-uri", ["Acest site nu folosește cookie-uri sau tehnologii similare, deci nu ai nimic de acceptat sau de refuzat. Dacă asta se schimbă, vom actualiza această pagină și îți vom cere acordul înainte de a folosi orice cookie care nu este strict necesar."]]
      ],
      formNote: "Folosim datele tale doar ca să-ți răspundem."
    },

    notFound: {
      title: "Pagina nu a fost găsită | Domia Stays",
      h1: "Această pagină nu este aici.",
      text: "Poate a fost mutată sau linkul este vechi.",
      home: "Mergi la prima pagină", homes: "Vezi locuințele"
    },

    reviews: { via: "prin {source}", stars: "{n} din 5" }
  };

  var api = { en: en, es: es, ro: ro };
  g.DomiaCopy = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

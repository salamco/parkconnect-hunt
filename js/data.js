// ===== Parks Database =====
const PARKS = [
  // ===== SPAIN (from email data) =====
  {
    id: "es-adolfo-suarez",
    name: "Parque Adolfo Suárez",
    city: "Cuenca",
    country: "Spain",
    countryCode: "ES",
    lat: 40.0637,
    lng: -2.1249,
    address: "C/ de Enrique Gómez, 34, 16004 Cuenca",
    size: "Medium urban park",
    hours: "24 hours",
    description: "Popular urban park in Cuenca with family-friendly facilities. Play area currently under renovation with new inclusive equipment being installed.",
    images: ["images/parks/parque_adolfo_suarez_1.jpg","images/parks/parque_adolfo_suarez_2.jpg","images/parks/parque_adolfo_suarez_3.jpg"],
    amenities: ["Playground","Picnic Benches","Sport Facilities","Accessible Pathways","Public Bathrooms"],
    website: "",
    managedBy: "Ayuntamiento de Cuenca"
  },
  {
    id: "es-europa",
    name: "Parque de Europa / Europa–Dos Ríos",
    city: "Cuenca",
    country: "Spain",
    countryCode: "ES",
    lat: 40.0648,
    lng: -2.1317,
    address: "Av. del Mediterráneo, 16004 Cuenca",
    size: "23,000 m²",
    hours: "Open access",
    description: "One of Cuenca's main urban parks featuring an inclusive playground, skatepark, and spaces for community activities. Located between two rivers.",
    images: ["images/parks/parque_europa_1.jpg","images/parks/parque_europa_2.jpg","images/parks/parque_europa_3.jpg"],
    amenities: ["Playground","Picnic Benches","Sport Facilities","Accessible Pathways","Inclusivity & Accessibility","Public Bathrooms","Drinkable Water"],
    website: "",
    managedBy: "Ayuntamiento de Cuenca"
  },
  {
    id: "es-principes",
    name: "Parque de los Príncipes",
    city: "Cuenca",
    country: "Spain",
    countryCode: "ES",
    lat: 40.057,
    lng: -2.124,
    address: "Cuenca, Spain",
    size: "40,000 m²",
    hours: "Open access",
    description: "Large urban park in Cuenca with castle-themed playground, dog areas, multi-sport courts and extensive green spaces. Popular with families and sports enthusiasts.",
    images: ["images/parks/parque_principes_1.jpg","images/parks/parque_principes_2.jpg","images/parks/parque_principes_3.jpg","images/parks/parque_principes_4.jpg"],
    amenities: ["Playground","Sport Facilities","Natural Elements","Picnic Benches","Accessible Pathways","Public Bathrooms"],
    website: "",
    managedBy: "Ayuntamiento de Cuenca"
  },
  {
    id: "es-titiricuenca",
    name: "Parque Titiricuenca",
    city: "Cuenca",
    country: "Spain",
    countryCode: "ES",
    lat: 40.0608,
    lng: -2.1220,
    address: "Cuenca, Spain",
    size: "Small cultural park",
    hours: "Open access",
    description: "Cultural park and venue known for the Titiricuenca puppet festival. Features playground areas, benches and green spaces in a relaxed urban setting.",
    images: ["images/parks/parque_titiricuenca_1.jpg","images/parks/parque_titiricuenca_2.jpg","images/parks/parque_titiricuenca_3.jpg"],
    amenities: ["Playground","Picnic Benches","Educational/Community Activities","Performance Space"],
    website: "",
    managedBy: "Ayuntamiento de Cuenca"
  },
  {
    id: "es-serrania",
    name: "Parque Natural de la Serranía de Cuenca",
    city: "Cuenca",
    country: "Spain",
    countryCode: "ES",
    lat: 40.2000,
    lng: -1.9000,
    address: "Serranía de Cuenca, Cuenca province",
    size: "74,053 ha",
    hours: "Open access (some facilities seasonal)",
    description: "Vast natural park and Natura 2000 site in the Cuenca mountains. Features dramatic rock formations, turquoise rivers, hiking trails, and exceptional biodiversity.",
    images: ["images/parks/pn_serrania_1.jpg","images/parks/pn_serrania_2.jpg","images/parks/pn_serrania_3.jpg"],
    amenities: ["Protected Area Natura 2000","Protected Area National","Natural Elements","Ecosystems & Biodiversity","Shelters/Covered Areas","Signs in Other Languages"],
    website: "",
    managedBy: "Junta de Comunidades de Castilla-La Mancha"
  },
  {
    id: "es-juventud",
    name: "Parque de la Juventud",
    city: "Tarancón",
    country: "Spain",
    countryCode: "ES",
    lat: 40.0100,
    lng: -3.0070,
    address: "Tarancón, Cuenca province",
    size: "Large urban park",
    hours: "Open access",
    description: "Main urban park of Tarancón with artificial river and lake, cycle lanes, ponds and illuminated walkways. A hub for community life and outdoor recreation.",
    images: ["images/parks/parque_juventud_1.jpg","images/parks/parque_juventud_2.jpg","images/parks/parque_juventud_3.jpg","images/parks/parque_juventud_4.jpg","images/parks/parque_juventud_5.jpg","images/parks/parque_juventud_6.jpg"],
    amenities: ["Playground","Sport Facilities","Natural Elements","Picnic Benches","Accessible Pathways","Drinkable Water","Water Sports/Swimming","Public Bathrooms"],
    website: "",
    managedBy: "Ayuntamiento de Tarancón"
  },
  {
    id: "es-albaladejito",
    name: "Albaladejito – CIAF Research Centre",
    city: "Cuenca",
    country: "Spain",
    countryCode: "ES",
    lat: 40.0400,
    lng: -2.1700,
    address: "Albaladejito, Cuenca province",
    size: "419 ha",
    hours: "Educational visits by appointment",
    description: "Agroforestry Research Centre (CIAF) offering environmental education visits. Vast research grounds with forests, experimental plots, and educational facilities.",
    images: ["images/parks/albaladejito_1.jpg"],
    amenities: ["Educational/Community Activities","Natural Elements","Ecosystems & Biodiversity"],
    website: "",
    managedBy: "INIA-CSIC / Junta de Comunidades de Castilla-La Mancha"
  },
  // ===== Sample parks from other countries (representative selection from hunt.parkconnect.eu) =====
  {
    id: "bg-south-park",
    name: "South Park (Южен парк)",
    city: "Sofia",
    country: "Bulgaria",
    countryCode: "BG",
    lat: 42.6755,
    lng: 23.3144,
    address: "South Park, Sofia 1000",
    size: "132 ha",
    hours: "Open access",
    description: "One of the largest parks in Sofia, featuring lakes, running paths, playgrounds, and rich biodiversity in the heart of the city.",
    images: [],
    amenities: ["Playground","Picnic Benches","Sport Facilities","Natural Elements","Accessible Pathways","Drinkable Water","Public Bathrooms"],
    website: "",
    managedBy: "Sofia Municipality"
  },
  {
    id: "bg-borisova",
    name: "Borisova Gradina (Борисова градина)",
    city: "Sofia",
    country: "Bulgaria",
    countryCode: "BG",
    lat: 42.6833,
    lng: 23.3450,
    address: "Borisova Gradina, Sofia",
    size: "360 ha",
    hours: "Open access",
    description: "The oldest and best-known park in Sofia with lakes, rose garden, sports facilities, and rich tree coverage dating back to the 1880s.",
    images: [],
    amenities: ["Playground","Picnic Benches","Sport Facilities","Natural Elements","Accessible Pathways","Performance Space","Public Bathrooms"],
    website: "",
    managedBy: "Sofia Municipality"
  },
  {
    id: "it-valentino",
    name: "Parco del Valentino",
    city: "Turin",
    country: "Italy",
    countryCode: "IT",
    lat: 45.0547,
    lng: 7.6871,
    address: "Corso Massimo D'Azeglio, Turin",
    size: "42 ha",
    hours: "Open access",
    description: "One of Turin's most popular parks along the Po river. Features a medieval village reconstruction, botanical garden, and extensive walking paths.",
    images: [],
    amenities: ["Playground","Picnic Benches","Natural Elements","Accessible Pathways","Public Bathrooms","Performance Space","Educational/Community Activities"],
    website: "",
    managedBy: "City of Turin"
  },
  {
    id: "it-madonie",
    name: "Parco delle Madonie",
    city: "Palermo Province",
    country: "Italy",
    countryCode: "IT",
    lat: 37.8830,
    lng: 14.0170,
    address: "Madonie Mountains, Sicily",
    size: "39,941 ha",
    hours: "Open access",
    description: "Natural reserve in the Madonie Mountains of Sicily. Protected habitat with ancient forests, rare plants, and spectacular mountain landscapes.",
    images: [],
    amenities: ["Protected Area National","Natural Elements","Ecosystems & Biodiversity","Shelters/Covered Areas","Signs in Other Languages"],
    website: "",
    managedBy: "Ente Parco delle Madonie"
  },
  {
    id: "fr-buttes-chaumont",
    name: "Parc des Buttes-Chaumont",
    city: "Paris",
    country: "France",
    countryCode: "FR",
    lat: 48.8809,
    lng: 2.3828,
    address: "1 Rue Botzaris, 75019 Paris",
    size: "25 ha",
    hours: "7:00–21:00 (varies seasonally)",
    description: "One of the largest green spaces in Paris, featuring dramatic hills, a lake, waterfalls, and a temple perched on a cliff. A beloved urban retreat.",
    images: [],
    amenities: ["Playground","Picnic Benches","Natural Elements","Accessible Pathways","Public Bathrooms","Drinkable Water"],
    website: "",
    managedBy: "City of Paris"
  },
  {
    id: "de-tiergarten",
    name: "Tiergarten",
    city: "Berlin",
    country: "Germany",
    countryCode: "DE",
    lat: 52.5145,
    lng: 13.3501,
    address: "Str. des 17. Juni, 10785 Berlin",
    size: "210 ha",
    hours: "Open access",
    description: "Berlin's most popular inner-city park. A vast green oasis with lakes, gardens, monuments, and winding paths in the heart of the capital.",
    images: [],
    amenities: ["Playground","Picnic Benches","Natural Elements","Accessible Pathways","Public Bathrooms","Performance Space","Drinkable Water","Sport Facilities"],
    website: "",
    managedBy: "City of Berlin"
  },
  {
    id: "mk-gradski",
    name: "City Park (Градски Парк)",
    city: "Skopje",
    country: "North Macedonia",
    countryCode: "MK",
    lat: 42.0000,
    lng: 21.4350,
    address: "City Park, Skopje",
    size: "Large urban park",
    hours: "Open access",
    description: "The main green area of Skopje, located near the city centre. A space for recreation, walking, and community events.",
    images: [],
    amenities: ["Playground","Picnic Benches","Sport Facilities","Accessible Pathways","Public Bathrooms"],
    website: "",
    managedBy: "City of Skopje"
  }
];

// ===== Activities Database =====
const ACTIVITIES = [
  {
    id: 1,
    title: "The Web of Life",
    titleEs: "El tejido de la vida",
    duration: "30 min",
    level: 1,
    setting: "Outdoor",
    ages: "12–30",
    group: "10–100",
    settingDetail: "Outdoor (open grass / clearing)",
    objectives: [
      "Make visible the interconnections between living and non-living elements in an ecosystem.",
      "Reflect on how a single human action can ripple across a whole ecological network.",
      "Build group cohesion through a shared physical experience."
    ],
    materials: "One ball of natural-fibre string or yarn; cards or slips with the names of local ecosystem elements (sun, oak tree, beetle, river, soil, robin, human visitor…).",
    steps: [
      "Form a circle. Each participant draws a card and becomes that element of the park.",
      "Hand the ball of string to one participant (e.g., the sun). They name another element they are connected to and pass the string.",
      "Each new holder names a connection and passes on, keeping the string taut. Continue until a dense web is formed.",
      "Once the web is built, the facilitator gently 'removes' one element (e.g., bees disappear). That person drops the string. Everyone who feels a tug raises their hand.",
      "Repeat with other elements to show how loss propagates through the system."
    ],
    debrief: [
      "Which elements did you not realise were connected to yours?",
      "What surprised you when an element 'disappeared'?",
      "Which fragility did you notice in this park's web of life?",
      "What everyday action of yours pulls on this web?"
    ],
    tips: "Use species that genuinely live in the park where the session takes place — research them in advance.",
    adaptations: {
      younger: "Use fewer cards (10–12) and stick to charismatic species.",
      advanced: "Add abiotic elements (CO₂, microplastics, nitrogen cycle) and discuss feedback loops.",
      setting: "Indoors, use chairs in a circle; the dynamic still works."
    },
    source: "Compass — Manual on Human Rights Education with Young People, Council of Europe, p. 241."
  },
  {
    id: 2,
    title: "The Five Senses",
    titleEs: "Los cinco sentidos",
    duration: "10–15 min",
    level: 1,
    setting: "Outdoor",
    ages: "12–30",
    group: "5–25",
    settingDetail: "Outdoor (any natural area)",
    objectives: [
      "Open the session by anchoring participants in the present environment.",
      "Train sensory attention as the first step of ecological observation.",
      "Surface what participants already perceive in the park without being told."
    ],
    materials: "Optional: small notebooks and pencils; blindfolds (1 per participant) if the group is comfortable.",
    steps: [
      "Invite participants to spread out and stand or sit silently in the park.",
      "Give 1 minute per sense, called out by the facilitator: sight, hearing, smell, touch, taste (optional).",
      "Reconvene in a circle. Each participant shares one finding per sense.",
      "Map the findings on a flipchart to build a collective sensory portrait of the park."
    ],
    debrief: [
      "Which sense gave you the most information here?",
      "What did you perceive that you would have missed if you had walked through normally?",
      "How does this park differ from the urban environment you came from?"
    ],
    tips: "Avoid the taste step unless the educator knows the local flora well. The activity is a perfect opener.",
    adaptations: {
      younger: "Make it a guessing game: 'Who heard a bird? Two birds? Three?'",
      advanced: "Pair it with a written sensory journal entry to be revisited at the end of the day.",
      setting: "Indoors loses most of its value; if it must run indoors, use natural objects brought into the room."
    },
    source: "Manual de Técnicas y Dinámicas Grupales, CIJ (Mexico), p. 38."
  },
  {
    id: 3,
    title: "Tell It to Gurb",
    titleEs: "Cuéntaselo a Gurb",
    duration: "90 min",
    level: 1,
    setting: "Outdoor / indoor",
    ages: "14–30",
    group: "10–40",
    settingDetail: "Outdoor or indoor with tables",
    objectives: [
      "Surface participants' prior ideas about climate change.",
      "Build a shared baseline of vocabulary and concepts before deeper sessions.",
      "Practise translating complex environmental ideas into simple language."
    ],
    materials: "Large sheets of paper (A2 or flipchart), markers in several colours, sticky notes.",
    steps: [
      "Frame the scene: Gurb is an alien who has just landed in this park. He understands language but knows nothing about Earth's environment.",
      "Split into small groups of 4–5. Each group has 20 minutes to produce a one-page visual explanation for Gurb.",
      "Each group presents their explanation in 3 minutes. Other groups play 'Gurb' and ask naive questions.",
      "Facilitator notes recurring ideas, misconceptions and gaps on a flipchart.",
      "Closing round: collectively edit one final 'message to Gurb' the whole group endorses."
    ],
    debrief: [
      "Which idea was hardest to explain without jargon?",
      "What did another group say that changed your view?",
      "Which question from 'Gurb' is one you cannot yet answer?"
    ],
    tips: "Resist the urge to correct misconceptions on the spot; note them and return after the activity.",
    adaptations: {
      younger: "Replace Gurb with a friendlier figure (a curious dog, a time traveller from the past).",
      advanced: "Require each group to include at least one local park impact and one global driver.",
      setting: "Works equally well outdoors on picnic tables and indoors."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 98."
  },
  {
    id: 4,
    title: "E.S.A. Is the Relationship!",
    titleEs: "¡E.S.A. es la Relación!",
    duration: "20–30 min",
    level: 1,
    setting: "Outdoor / indoor",
    ages: "12–30",
    group: "4–36",
    settingDetail: "Outdoor or indoor with open floor",
    objectives: [
      "Make the three pillars of sustainable development tangible: Environment, Society, Economy.",
      "Show that ignoring any one pillar destabilises the other two.",
      "Introduce systems thinking through bodily experience."
    ],
    materials: "Three pieces of A3 paper labelled 'Environment', 'Society', 'Economy'; a roll of ribbon or rope; case-study cards.",
    steps: [
      "Place the three labels on the ground forming a triangle, three metres apart. Connect them with ribbon.",
      "Divide participants into three groups, one per vertex.",
      "Read a case-study aloud. Each group has 3 minutes to argue from their perspective.",
      "After all three have spoken, the group physically pulls the ribbon towards their corner.",
      "Repeat with 2–3 cases. End with a balanced case where the triangle stays roughly equilateral."
    ],
    debrief: [
      "When did the triangle distort most? Why?",
      "Can you think of a real decision in this park where one corner dominated?",
      "Which corner do you tend to overlook in your own choices?"
    ],
    tips: "Use cases that touch the park itself — a recent management decision, a proposed development.",
    adaptations: {
      younger: "Use very concrete cases (a school trip, a birthday party in the park).",
      advanced: "Add a fourth corner — Governance / Culture — and complicate the geometry.",
      setting: "Outdoor is preferred to make the physical pulling more vivid."
    },
    source: "Manual de Educación para el Desarrollo Sostenible, Sustainability Education Toolkit, p. 8."
  },
  {
    id: 5,
    title: "The North–South Map",
    titleEs: "El mapa Norte–Sur",
    duration: "15–20 min",
    level: 1,
    setting: "Indoor / outdoor",
    ages: "14–30",
    group: "5–30",
    settingDetail: "Indoor or outdoor with a flat surface",
    objectives: [
      "Reveal mental-map biases about the global distribution of nature, wealth and environmental harm.",
      "Open a conversation on environmental justice between Global North and Global South.",
      "Prepare ground for biodiversity-loss and resource-use debates."
    ],
    materials: "A4 sheets and pencils for each participant; one printed Peters projection world map; one printed Mercator map.",
    steps: [
      "Without showing any reference, ask each participant to draw the world map from memory in 5 minutes.",
      "Pin all sketches on a wall. Walk through them together.",
      "Reveal the two real projections. Discuss the differences in size between continents in each.",
      "Add a layer: ask the group to mark where they think the world's biodiversity hotspots are."
    ],
    debrief: [
      "Whose map ended up at the centre of your drawing?",
      "What part of the world did you forget or shrink?",
      "How do the biodiversity hotspots and the emissions map relate?"
    ],
    tips: "Have the printed maps ready; the contrast between memory and reality is the engine of the activity.",
    adaptations: {
      younger: "Skip the projections debate; focus on 'who is missing from your map?'",
      advanced: "Add a third map of where mineral extraction for green technologies takes place.",
      setting: "Indoors is easier (paper, walls); outdoors works on a flat picnic table."
    },
    source: "Start the Change — Manual for Educators, Madre Coraje, p. 116."
  },
  {
    id: 6,
    title: "The Carbon Footprint",
    titleEs: "La huella de carbono",
    duration: "30–60 min",
    level: 3,
    setting: "Indoor / outdoor",
    ages: "14–30",
    group: "5–40",
    settingDetail: "Indoor or outdoor with phones / tablets",
    objectives: [
      "Estimate the personal carbon footprint of each participant.",
      "Identify the categories where the largest emissions sit.",
      "Move from individual diagnosis to collective and structural reflection."
    ],
    materials: "Smartphones or tablets with internet (one per pair); link to a reputable carbon footprint calculator.",
    steps: [
      "In pairs, each participant runs through the calculator answering honestly about their last year.",
      "Each person notes their total and the breakdown by category.",
      "Plot all results on a flipchart with coloured dots for each category.",
      "Identify the group's average and compare with the per-capita target compatible with the Paris Agreement.",
      "In small groups, propose three changes: one personal, one collective, one political."
    ],
    debrief: [
      "Which category surprised you the most?",
      "How much of your footprint is under your control?",
      "What single structural change in this country would lower the whole group's footprint?"
    ],
    tips: "Frame from the start that the goal is not guilt but diagnosis.",
    adaptations: {
      younger: "Use a household-level calculator with parents' help.",
      advanced: "Have each group also calculate the park's footprint.",
      setting: "Outdoor works if connectivity is reliable; otherwise, indoor."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 142."
  },
  {
    id: 7,
    title: "High-Stakes Negotiations",
    titleEs: "Negociaciones de altura",
    duration: "120 min",
    level: 2,
    setting: "Indoor / outdoor",
    ages: "16–30",
    group: "8–24",
    settingDetail: "Indoor (round-table) or outdoor with seating",
    objectives: [
      "Embody the conflicts of interest in a UN climate negotiation (COP).",
      "Understand asymmetries between countries.",
      "Develop negotiation, alliance-building and public-speaking skills."
    ],
    materials: "Role cards (8–12 delegations); agenda items; timer; flipchart.",
    steps: [
      "Distribute role cards and give 15 minutes of preparation per delegation.",
      "Open the 'COP' with each delegation giving a 2-minute opening statement.",
      "Run three rounds of 20 minutes each, one per agenda item.",
      "Closing statements: 5 minutes total.",
      "Step out of role: in a circle, each participant says one thing they felt while in role."
    ],
    debrief: [
      "Which alliance surprised you?",
      "Where did you feel powerless? Where powerful?",
      "How does what happened here compare to real COP outcomes?",
      "What can be done in your own city/park that does not depend on this negotiation table?"
    ],
    tips: "Brief the more 'unpopular' delegations with care — assign them to participants who enjoy debate.",
    adaptations: {
      younger: "Reduce roles to 4–5 and use one agenda item.",
      advanced: "Add real data sheets and a press team.",
      setting: "Indoors is more controllable; outdoors works in a quiet pavilion."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 121."
  },
  {
    id: 8,
    title: "If You Pollute, Who Pays?",
    titleEs: "Si contaminas, ¿quién lo paga?",
    duration: "60 min",
    level: 2,
    setting: "Indoor / outdoor",
    ages: "16–30",
    group: "10–30",
    settingDetail: "Indoor or outdoor in a circle",
    objectives: [
      "Surface the ethical and moral implications of climate change.",
      "Confront the 'polluter pays' principle with real-world asymmetries.",
      "Practise reasoned, civil disagreement on contested questions."
    ],
    materials: "Printed dilemma cards (8–10); two long ropes; optional: blindfold for anonymous positioning.",
    steps: [
      "Lay one rope across the ground: one end 'Strongly agree', the other 'Strongly disagree'.",
      "Read a dilemma aloud.",
      "Pick 2–3 participants from different points on the line. Each gives 1 minute of reasoning.",
      "After hearing arguments, anyone may move. Note who moves and why.",
      "Repeat with 4–5 dilemmas of growing complexity.",
      "Close with a written individual reflection (3 minutes)."
    ],
    debrief: [
      "Which dilemma made you move the most?",
      "Did any argument from someone you disagree with land for you?",
      "Where do your responsibilities end and those of institutions begin?"
    ],
    tips: "Maintain a strict 'no interrupting' rule.",
    adaptations: {
      younger: "Simpler dilemmas (litter, recycling, school transport).",
      advanced: "Include legal and economic dilemmas.",
      setting: "Outdoors is preferred — the physical line works better."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 115."
  },
  {
    id: 9,
    title: "The Water Business",
    titleEs: "El negocio del agua",
    duration: "120 min",
    level: 3,
    setting: "Indoor / outdoor",
    ages: "16–30",
    group: "10–40",
    settingDetail: "Indoor with tables or outdoor pavilion",
    objectives: [
      "Reveal water scarcity as a social, economic and political issue.",
      "Map who controls water in a given territory.",
      "Connect global water-justice debates to the local watershed of the park."
    ],
    materials: "Data sheets on global water access; a printed map of the local watershed; coloured stickers; case-study sheets.",
    steps: [
      "Open with a 10-minute data round on global water access.",
      "Split into 4 case-study groups (30 min each).",
      "Each group presents (10 min). Other groups annotate a shared 'patterns wall'.",
      "Bring it home: with the local watershed map, identify who uses the water.",
      "Propose three governance principles the group would advocate for."
    ],
    debrief: [
      "What pattern repeats across all four global cases?",
      "Who speaks for water in your country? Who is silent?",
      "What is one thing this park could do to protect its watershed?"
    ],
    tips: "Coordinate in advance with the park manager to bring real local data.",
    adaptations: {
      younger: "Use one case study (the most local) and skip the global dataset.",
      advanced: "Add a roleplay layer: each group represents one actor in a public hearing.",
      setting: "Indoors is more practical for the map work."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 205."
  },
  {
    id: 10,
    title: "Climate Change, City and Land Planning",
    titleEs: "Cambio climático, ciudad y ordenamiento territorial",
    duration: "90 min",
    level: 2,
    setting: "Indoor / outdoor",
    ages: "16–30",
    group: "10–30",
    settingDetail: "Indoor or outdoor with flat workspace",
    objectives: [
      "Link climate change to urban planning and land use decisions.",
      "Explore how parks fit into city-level climate adaptation.",
      "Practice collaborative spatial reasoning."
    ],
    materials: "Printed maps of the local area; transparent overlays; markers; sticky notes.",
    steps: [
      "Present a brief intro on urban heat islands and green infrastructure.",
      "In groups, overlay climate data on the city map.",
      "Identify vulnerability zones and green spaces.",
      "Design proposals for improving climate resilience through parks.",
      "Present and defend proposals to the whole group."
    ],
    debrief: [
      "Which areas of the city are most vulnerable?",
      "How do parks already contribute to climate adaptation?",
      "What would you change about your city's green infrastructure?"
    ],
    tips: "Use real local maps and data for maximum engagement.",
    adaptations: {
      younger: "Focus on the park itself rather than the whole city.",
      advanced: "Include budget constraints and stakeholder negotiations.",
      setting: "Indoors with tables works best for map work."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 155."
  },
  {
    id: 11,
    title: "Saving the World",
    titleEs: "Salvando el mundo",
    duration: "60–90 min",
    level: 2,
    setting: "Outdoor / indoor",
    ages: "14–30",
    group: "10–30",
    settingDetail: "Outdoor park setting preferred",
    objectives: [
      "Create collaborative action plans for environmental challenges.",
      "Build agency and collective efficacy around climate action.",
      "Connect global challenges to local park contexts."
    ],
    materials: "Action plan templates; markers; large paper; local environmental data.",
    steps: [
      "Identify key environmental challenges visible in the park.",
      "Form solution teams around each challenge.",
      "Develop action plans with concrete, achievable steps.",
      "Present plans and receive peer feedback.",
      "Select one plan for immediate implementation."
    ],
    debrief: [
      "Which plan felt most achievable?",
      "What resources would you need that you don't have?",
      "Who else needs to be involved to make this happen?"
    ],
    tips: "Keep the focus on what participants can actually do, not abstract solutions.",
    adaptations: {
      younger: "Focus on school or neighbourhood actions.",
      advanced: "Include policy advocacy and stakeholder mapping.",
      setting: "Works in both settings; outdoor helps identify real issues."
    },
    source: "Conocer, Entender, Actuar (Ecologistas en Acción), p. 178."
  },
  {
    id: 12,
    title: "Your Community Through the Sustainability Lens",
    titleEs: "Tu comunidad a través de la lente de la sostenibilidad",
    duration: "60–90 min",
    level: 2,
    setting: "Outdoor / indoor",
    ages: "14–30",
    group: "10–30",
    settingDetail: "Outdoor walk + indoor reflection",
    objectives: [
      "Apply sustainability criteria to observe the local community.",
      "Identify strengths and gaps in local environmental practice.",
      "Connect personal consumption patterns to community systems."
    ],
    materials: "Observation worksheets; cameras or phones; mapping tools.",
    steps: [
      "Introduce the sustainability lens framework.",
      "Walk through the park and surrounding area in small groups.",
      "Document observations using the worksheet.",
      "Return and compile findings on a shared map.",
      "Discuss patterns and propose improvements."
    ],
    debrief: [
      "What sustainable practices already exist in your community?",
      "What was missing that surprised you?",
      "How could this park become a sustainability hub?"
    ],
    tips: "Pre-plan the walking route to include diverse examples.",
    adaptations: {
      younger: "Use a simplified checklist with pictures.",
      advanced: "Compare with sustainability metrics from other cities.",
      setting: "Outdoor walk is essential; reflection can be indoor."
    },
    source: "Start the Change — Manual for Educators, Madre Coraje, p. 134."
  },
  {
    id: 13,
    title: "Let Your Ideas Take Flight!",
    titleEs: "¡Eche a volar sus ideas!",
    duration: "30–45 min",
    level: 2,
    setting: "Outdoor / indoor",
    ages: "12–30",
    group: "10–30",
    settingDetail: "Outdoor open space or large indoor room",
    objectives: [
      "Generate creative solutions to environmental challenges.",
      "Practice divergent thinking and rapid prototyping.",
      "Build on each other's ideas collaboratively."
    ],
    materials: "Paper for paper aeroplanes; markers; target zones marked on the ground.",
    steps: [
      "Each participant writes an environmental challenge on a paper aeroplane.",
      "Throw planes across the space. Each person picks up someone else's.",
      "Write a creative solution on the plane and throw again.",
      "Pick up, read both challenge and solution, and add an improvement.",
      "Final round: present the best challenge-solution pairs."
    ],
    debrief: [
      "Which solutions surprised you?",
      "How did building on someone else's idea change your thinking?",
      "Which ideas could actually be implemented here?"
    ],
    tips: "Make sure planes fly well — test the fold first!",
    adaptations: {
      younger: "Use simpler challenges related to the park.",
      advanced: "Add feasibility analysis to each solution.",
      setting: "Outdoors adds fun with wind; indoor works with enough space."
    },
    source: "Manual de Técnicas y Dinámicas Grupales, CIJ (Mexico), p. 55."
  },
  {
    id: 14,
    title: "A Tale of Two Cities",
    titleEs: "Historia de dos ciudades",
    duration: "90 min",
    level: 3,
    setting: "Indoor / outdoor",
    ages: "16–30",
    group: "10–30",
    settingDetail: "Indoor or outdoor with flat workspace",
    objectives: [
      "Compare two urban environments in terms of environmental sustainability.",
      "Understand systemic connections between city planning and ecology.",
      "Develop critical analytical skills through comparison."
    ],
    materials: "City case study packets; comparison matrices; large paper; markers.",
    steps: [
      "Divide into two groups, each assigned a city case study.",
      "Analyse the city across environmental, social, and economic dimensions.",
      "Create a visual comparison presentation.",
      "Present findings and facilitate cross-group discussion.",
      "Identify transferable lessons for the local context."
    ],
    debrief: [
      "Which city is more sustainable, and by what criteria?",
      "What could your city learn from these examples?",
      "What role do parks play in each city's sustainability?"
    ],
    tips: "Choose cities the participants can relate to — perhaps their own and a sister city.",
    adaptations: {
      younger: "Compare two parks instead of two cities.",
      advanced: "Add quantitative data analysis and policy recommendations.",
      setting: "Indoor is preferred for the analytical work."
    },
    source: "Sustainability Education Toolkit, p. 42."
  },
  {
    id: 15,
    title: "The Makah Whale Hunt",
    titleEs: "La caza de ballenas de los Makah",
    duration: "150 min",
    level: 4,
    setting: "Indoor / outdoor",
    ages: "16–30",
    group: "10–30",
    settingDetail: "Indoor (debate format) or outdoor amphitheatre",
    objectives: [
      "Examine conflicts between indigenous rights and environmental protection.",
      "Navigate ethical complexity without easy answers.",
      "Develop empathy for multiple legitimate perspectives."
    ],
    materials: "Background reading packets; role cards; debate timer; flipchart.",
    steps: [
      "Distribute background reading on the Makah whale hunt controversy (20 min).",
      "Assign roles: Makah tribal leaders, environmental activists, government officials, marine biologists, journalists.",
      "Preparation in role groups (20 min).",
      "Structured debate: opening statements, cross-examination, free debate (60 min).",
      "Step out of role and reflect individually in writing (10 min).",
      "Plenary debrief (30 min)."
    ],
    debrief: [
      "Which perspective did you find hardest to argue against?",
      "Did your personal opinion change during the debate?",
      "How does this case relate to environmental conflicts near this park?",
      "Can environmental protection and cultural rights coexist? How?"
    ],
    tips: "This activity requires mature groups comfortable with nuance and discomfort.",
    adaptations: {
      younger: "Not recommended for under-16s without significant simplification.",
      advanced: "Add international law dimensions and UN declarations.",
      setting: "Indoors in a formal setting enhances the debate atmosphere."
    },
    source: "Compass — Manual on Human Rights Education, Council of Europe, p. 193."
  }
];

// ===== Amenities List =====
const AMENITIES = [
  "Protected Area Natura 2000",
  "Protected Area National",
  "Natural Elements",
  "Inclusivity & Accessibility",
  "Ecosystems & Biodiversity",
  "Educational/Community Activities",
  "Public Bathrooms",
  "Signs in Other Languages",
  "Signs in Braille",
  "Picnic Benches",
  "Playground",
  "Drinkable Water",
  "Sport Facilities",
  "Water Sports/Swimming",
  "Shelters/Covered Areas",
  "Performance Space",
  "Accessible Pathways",
  "Breastfeeding Areas",
  "Baby Changing Facilities",
  "Inclusive Educational Programmes",
  "Defibrillator"
];

// ===== Treasure Hunt Steps =====
const HUNT_STEPS = [
  { num: 1, title: "Hunt Details", description: "Name your treasure hunt and provide a brief overview.", fields: [{type:"text",label:"Hunt Name",placeholder:"e.g. River Discovery Trail"},{type:"textarea",label:"Description",placeholder:"Describe your treasure hunt..."}]},
  { num: 2, title: "Environmental Focus", description: "Choose the environmental themes your hunt will explore.", fields: [{type:"checkboxes",label:"Themes",options:["Biodiversity","Water","Climate","Soil","Air Quality","Ecosystems","Sustainability","Waste & Recycling"]}]},
  { num: 3, title: "Learning Outcomes", description: "What should participants learn from this hunt?", fields: [{type:"textarea",label:"Learning Outcomes",placeholder:"List the key learning outcomes..."}]},
  { num: 4, title: "Linked Programmes", description: "Connect to existing educational programmes.", fields: [{type:"checkboxes",label:"Programmes",options:["Erasmus+","EU Green Deal","UNESCO ESD","National Curriculum","None"]}]},
  { num: 5, title: "Age & Reading Level", description: "Define the target audience.", fields: [{type:"select",label:"Age Group",options:["6-8","8-10","10-12","12-14","14-16","16-18","18+","All ages"]},{type:"select",label:"Reading Level",options:["Beginner","Intermediate","Advanced"]}]},
  { num: 6, title: "Prior Knowledge", description: "What should participants know before starting?", fields: [{type:"textarea",label:"Prior Knowledge",placeholder:"Describe any prerequisite knowledge..."}]},
  { num: 7, title: "Group Structure", description: "Define how the group will be organized during the hunt.", fields: [{type:"select",label:"Group Size",options:["Small (2-5)","Medium (6-15)","Large (16-30)","Very Large (30+)"]},{type:"select",label:"Team Formation",options:["Individual","Pairs","Small teams (3-5)","Large teams (6+)"]}]},
  { num: 8, title: "Inclusion Needs", description: "Identify any inclusion requirements for participants.", fields: [{type:"checkboxes",label:"Inclusion Considerations",options:["Physical mobility needs","Visual impairment","Hearing impairment","Cognitive accessibility","Language barriers","Neurodiversity","Age-mixed groups"]}]},
  { num: 9, title: "Accessibility", description: "Ensure your hunt is accessible to all participants.", fields: [{type:"checkboxes",label:"Accessibility Features",options:["Wheelchair accessible route","Audio descriptions","Braille materials","Easy-read format","Multiple languages","Visual guides","Rest areas","Sensory considerations"]}]},
  { num: 10, title: "Time & Layout", description: "Define the timing and spatial layout of your hunt.", fields: [{type:"select",label:"Estimated Duration",options:["30 min","1 hour","1.5 hours","2 hours","2+ hours"]},{type:"select",label:"Number of Stops",options:["3-5","5-8","8-12","12+"]},{type:"select",label:"Route Type",options:["Linear","Circular","Free exploration","Guided stations"]}]},
  { num: 11, title: "Tone & Difficulty", description: "Set the tone and challenge level for your hunt.", fields: [{type:"select",label:"Difficulty Level",options:["Easy","Moderate","Challenging","Expert"]},{type:"select",label:"Tone",options:["Playful & fun","Educational & serious","Adventure & exploration","Competitive","Collaborative"]}]},
  { num: 12, title: "Tech & Materials", description: "Specify technology and materials needed.", fields: [{type:"checkboxes",label:"Technology",options:["Smartphones required","QR codes","GPS/Maps","Camera","None needed"]},{type:"textarea",label:"Materials",placeholder:"e.g. pencil, clipboard, magnifying glass..."}]},
  { num: 13, title: "Language", description: "Select the language for your treasure hunt.", fields: [{type:"select",label:"Language",options:["English","Bulgarian","French","German","Italian","Macedonian","Spanish"]}]},
  { num: 14, title: "Safety & Constraints", description: "Note any safety considerations.", fields: [{type:"textarea",label:"Safety Notes",placeholder:"Describe safety considerations and any restricted areas..."},{type:"checkboxes",label:"Constraints",options:["Stay on paths","Adult supervision required","Weather dependent","Seasonal restrictions"]}]},
  { num: 15, title: "Park Features", description: "Select features relevant to your hunt.", fields: [{type:"checkboxes",label:"Park Features",options:["Woodland","Meadow","Water feature","Rocky terrain","Garden area","Wildlife area","Historical site","Viewpoint"]}]},
  { num: 16, title: "Outputs & Evidence", description: "How will participants show what they've learned?", fields: [{type:"checkboxes",label:"Evidence Types",options:["Photo evidence","Written answers","Sketch/drawing","Collected samples","Audio recording","Group presentation","Digital portfolio"]}]},
  { num: 17, title: "Review & Submit", description: "Review your treasure hunt and submit it.", fields: []}
];

// ===== Countries for filters =====
const COUNTRIES = [...new Set(PARKS.map(p => p.country))].sort();
const CITIES = [...new Set(PARKS.map(p => p.city))].sort();

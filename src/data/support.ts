/** Support-page copy from the owner's content handoff (sections 11 to 13). */
export const skiCopy = {
  seoTitle: "Ski touring and ski mountaineering in the Indian Himalaya",
  seoDescription:
    "Guided ski touring, ski mountaineering and backcountry skiing in Duhangan, Miyar, Bara Shigri and Zanskar, led by a team that knows the terrain.",
  heroTitle: "Ski the Himalaya",
  heroSub: "Small teams, real terrain, and guides who know the snow.",
  // TODO (developer): paste the owner's existing paragraphs here. Only the opening words were supplied in the handoff.
  intro:
    "Ski mountaineering and backcountry skiing may be well established globally, but the Indian Himalaya is still a quiet frontier for both.",
  forWhoTitle: "Who these trips are for",
  forWho:
    "These trips are for skiers who are comfortable off-piste in all snow types, can ski with a 10 to 14 kg pack, and enjoy long days. Ski touring experience helps, and ski mountaineering trips need glacier and avalanche training. If you are not sure, tell us your experience and we will suggest the right trip or a short skills course first.",
  safetyTitle: "Snow and avalanche safety",
  safety:
    "Every day starts with a snowpack and weather review. Guests carry a transceiver, probe and shovel, and the team practises rescue on the first day. The guide can change or cancel any day for safety. Every trip has reserve days. Himalayan snow is thin, windy and changeable, so some days are spent on foot or at camp. This is expedition skiing, not resort skiing.",
};

export const prepIntro =
  "A good trip starts weeks before you reach the mountains. This guide covers what we ask every guest to do: get fit, understand altitude, bring the right gear, arrange insurance and carry the right papers. Each trip page lists its own difficulty and fitness level. Write to us if you are unsure.";

export const prepFitness = [
  {
    level: "Moderate",
    means: "Walking days of four to six hours at altitude",
    train: "8 weeks: brisk walks or hills three times a week, one long walk each weekend",
  },
  {
    level: "High",
    means: "Walking days of six to nine hours, or a summit day of ten hours or more",
    train:
      "12 weeks: hill or stair training with a loaded pack twice a week, running or cycling twice a week, one long day each weekend",
  },
  {
    level: "Very high",
    means: "Expedition days with repeated carries and summit days over 12 hours",
    train:
      "16 weeks: all of the above plus back-to-back long days and some time above 4,000 m before the trip",
  },
];
export const prepPacking = [
  {
    group: "Clothing",
    items:
      "Base layers (2), fleece or light insulation, insulated jacket, waterproof shell jacket and trousers, trekking trousers, warm hat, sun hat, two pairs of gloves, buff, five pairs of socks",
  },
  {
    group: "Footwear",
    items: "Trekking or mountaineering boots, camp shoes, gaiters for snow trips",
  },
  {
    group: "Sleeping",
    items: "Sleeping bag rated to minus 15 degrees Celsius, liner, sleeping mat (if not supplied)",
  },
  {
    group: "Personal",
    items:
      "Sunglasses with side shields, sun cream SPF 50, lip balm, water bottles (2 litres), headlamp with spare batteries, trekking poles, 40 to 50 litre rucksack, dry bags",
  },
  {
    group: "Health",
    items: "Personal medicines, blister kit, hand sanitiser, wet wipes, toilet paper in a bag",
  },
];
export const prepSections: { id: string; title: string; body?: string }[] = [
  { id: "fitness", title: "1. Fitness", body: "Match your training to the trip's Fitness Level." },
  {
    id: "altitude",
    title: "2. Altitude and acclimatisation",
    body: "Our itineraries include rest days, short acclimatisation walks and reserve days on purpose. Drink plenty of water, eat even when you are not hungry, avoid alcohol, and tell your guide at once about a headache, nausea, dizziness or breathlessness at rest. These are warning signs and the guide will decide whether to rest, descend or stop. Do not take medicines for altitude unless a doctor has advised you. Guests with heart, lung or blood conditions should talk to a doctor before booking.",
  },
  {
    id: "gear",
    title: "3. Gear",
    body: "The group equipment (tents, kitchen, ropes, ice protection, first aid and communication) is supplied. You bring your clothing, boots, sleeping bag, and personal kit. Each trip page has an Equipments tab. Trips with glacier or ski travel list harness, crampons, helmet and ice axe, which can be rented on request. Test your boots on a long walk before you travel.",
  },
  { id: "packing", title: "4. Packing list (all trips)" },
  {
    id: "insurance",
    title: "5. Insurance",
    body: "Every guest needs travel and medical insurance that covers high-altitude trekking or climbing and helicopter rescue to the altitude of the trip. We ask for the policy number before departure. Trip cancellation insurance is strongly advised, as our cancellation terms are strict (see the Payment Policy).",
  },
  {
    id: "documents",
    title: "6. Documents and permits",
    body: "Indian citizens carry a photo ID. Foreign guests need a valid passport and Indian visa, with a passport valid for six months after the trip. We arrange trip permits (peak, park, forest and area permits) and ask for ID copies in advance. Some areas need special permission and dates may shift.",
  },
  {
    id: "money",
    title: "7. Money, phone and food",
    body: "After Manali, Leh and Padum there are few card or UPI facilities, so carry cash in small notes. Mobile coverage is poor or absent on the trail. Tell family to expect silence, and give them our WhatsApp number (91) 940 76 89 444. Meals on trek are freshly cooked and include vegetarian options. Tell us about dietary needs when you book.",
  },
];

export const faqGroups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Booking and payment",
    items: [
      {
        q: "How do I book a trip?",
        a: "Choose a trip, press Book Now or Enquire, and send your dates and experience. We confirm availability and send the booking form and the payment details. Read the Payment Policy before paying.",
      },
      {
        q: "Can I join a group departure or do a private trip?",
        a: "Most trips run as small groups of four to eight. Any trip can also run as a private trip on your dates. Write to us through the Customise button on the trip page.",
      },
      {
        q: "What is your cancellation policy?",
        a: "It is set out on each trip page and in the Payment Policy. Cancellation charges rise as the departure date gets closer, and a part of the amount is not refundable at any time. We strongly advise trip cancellation insurance.",
      },
    ],
  },
  {
    title: "Fitness and experience",
    items: [
      {
        q: "Which trip is right for my first Himalayan trek?",
        a: "Look at the Difficulty and Fitness Level on the trip page. Good first trips are the Rupshu Lakes, Chandratal to Bara Shigri, the Lungnak valley and Duhangan Col. Write to us if you are unsure.",
      },
      {
        q: "Do I need climbing experience?",
        a: "Treks need none. First peaks around 5,000 m such as Jagatsukh need basic fitness and our skills briefing. Technical climbs and expeditions need previous experience, which we will ask you about.",
      },
      {
        q: "How do you handle altitude sickness?",
        a: "Itineraries include acclimatisation days. Guides carry a first aid kit, oxygen and a satellite communicator and are trained to recognise symptoms. The guide makes the decision to rest, descend or stop.",
      },
    ],
  },
  {
    title: "Planning and logistics",
    items: [
      {
        q: "When is the best time to go?",
        a: "It depends on the region. See the season table on the Regions page and the Best Time on each trip.",
      },
      {
        q: "What if the weather or the road changes the plan?",
        a: "Itineraries are plans, not promises. The guide may change the route or timing for safety. Every trip has reserve days, and we explain every change on the spot.",
      },
      {
        q: "Where do I stay on trips?",
        a: "Hotels in towns, tents on the trail, and homestays or guesthouses in villages such as Kaza, Padum and Lingshed.",
      },
      {
        q: "Is there mobile coverage?",
        a: "Only in towns. On the trail teams carry a satellite communicator.",
      },
      {
        q: "How do I reach the start of a trip?",
        a: "Each trip page lists the meeting town, such as Manali, Leh, Kargil or Jammu. We arrange transfers from there.",
      },
    ],
  },
  {
    title: "Safety and responsibility",
    items: [
      {
        q: "Who are the guides?",
        a: "Experienced mountain professionals with years of work in the Himalaya, supported by local staff in every region. Select expeditions use certified (UIAGM level) guides at extra cost.",
      },
      { q: "What insurance do I need?", a: "See the Preparation Guide." },
      {
        q: "How do you protect the places you visit?",
        a: "Small groups, waste carried out, local staff and suppliers, and Leave No Trace practice. See Our Approach.",
      },
    ],
  },
];

export const approach = {
  seoTitle: "Our approach to safety, guiding and responsible travel",
  seoDescription:
    "How Pahadi Bakra plans trips, chooses and trains guides, manages risk in the mountains and limits its impact on the places it works.",
  heroTitle: "Do a few things well.",
  heroSub: "Small teams, careful planning and respect for the places we work in.",
  blocks: [
    {
      title: "Planning",
      text: "Every journey starts with realistic planning: the terrain, the season, the access and the people. We build reserve days into each itinerary and we say clearly what is included and what is not. The focus stays on the mountains, not on managing avoidable problems.",
    },
    {
      title: "Guides and team",
      text: "We work with trained mountain professionals who have spent years in the field, climbing, guiding and running expeditions. Many of our team members have more than ten years of experience. We follow established international guiding practices, and select expeditions can be led by certified (UIAGM level) guides at an extra cost. In every region we also work with local staff, who bring knowledge of the routes, the weather and the people.",
    },
    {
      title: "Safety in the mountains",
      text: "Decisions are made in the field by the guide, using the weather, the snow, the group and the route. Guides are trained in first aid. Teams carry a first aid kit, oxygen, and a satellite communicator where there is no mobile coverage. Acclimatisation days are part of every high-altitude itinerary, and the guide may rest, change or stop any day for safety. We tell guests plainly about the risks before they book.",
    },
    {
      title: "Equipment",
      text: "Shared safety gear is logged, inspected after every trip and retired on a fixed schedule. Guests are welcome to ask us to check their own equipment.",
    },
    {
      title: "Small groups",
      text: "Groups stay small, usually four to eight guests on treks and three to five on serious climbs. Small groups move better, make less impact and allow us to adjust to the weather and the team.",
    },
    {
      title: "Local communities and the environment",
      text: "We hire local porters, cooks, horsemen and drivers, and we pay them fairly. We follow Leave No Trace practice, carry out our waste, avoid single-use plastic and camp only in established places. Through the Chhattisgarh Climbing Initiative and our field projects we train local youth and build adventure work that stays in the community.",
    },
  ],
  numbers: ["Since 2018", "Six regions", "Small groups", "Local team in every region"],
  ctaTitle: "Have a question about safety or planning?",
  ctaText: "Write to us before you book. We answer every question.",
};

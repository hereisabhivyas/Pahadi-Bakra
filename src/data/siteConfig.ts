import type { SiteConfig } from "@/types";
export const documentDefaults = {
  createdAt: "2026-10-09T00:00:00Z",
  updatedAt: "2026-10-09T00:00:00Z",
  published: true,
};
export const siteConfig: SiteConfig = {
  ...documentDefaults,
  id: "pahadi-bakra",
  slug: "pahadi-bakra",
  name: "Pahadi Bakra Adventure Pvt Ltd",
  tagline: "The House of Explorers",
  email: "Info@PahadiBakra.com",
  phone: "+91 940 76 89 444",
  whatsapp: "919407689444",
  address: "101, 1st Floor, Parijat Extension, Bilaspur, Chhattisgarh 495001",
  hours: ["Weekdays · 9 AM–7 PM IST", "Weekends · 9 AM–2 PM IST"],
  // TODO: owner to supply and confirm official social URLs.
  social: [
    { name: "Instagram", url: "#" },
    { name: "YouTube", url: "#" },
    { name: "LinkedIn", url: "#" },
    { name: "Facebook", url: "#" },
  ],
};
export const copy = {
  home: {
    eyebrow: "India-based international guiding & logistics",
    title: "Expeditions across the remote Indian Himalaya.",
    subtitle:
      "Well-planned expeditions, efficient movement in the mountains, and experiences grounded in skill rather than noise.",
    introTitle: "Built on experience. Driven by exploration.",
    intro:
      "Pahadi Bakra Adventure is an India-based international guiding and logistics outfit. From high-altitude climbs to remote valley journeys, every trip is approached with clarity, small teams and a strong emphasis on doing things right.",
    lineupTitle: "Choose your mountain.",
    lineupIntro:
      "Considered routes. Small teams. An expedition for every stage of your mountain journey.",
    teamTitle: "Good mountains. Better people.",
    teamIntro:
      "Long-term field experience, internationally trained leaders, and trusted local teams. We bring structured logistics and a quiet confidence to every expedition.",
    customTitle: "Carve out an experience.",
    fieldTitle: "Exploration goes beyond the summit.",
    fieldIntro:
      "Our work doesn’t end when an expedition does. We train native guides, open climbing routes, enable treks, and work with district and state administrations to create opportunities that last.",
  },
  climbs: {
    title: "Climbs",
    intro:
      "We have handpicked the best climbing routes in India, from introductory climbs for beginners to technical ascents and remote expeditions.",
  },
  treks: {
    title: "Treks",
    intro:
      "Small groups, professional staff and good food. Explore the Himalaya with specialist trek guides and local staff.",
  },
  ski: {
    title: "Ski Expeditions",
    description:
      "Our Himalayan ski program is in the works. Trip details and dates will be shared here once they are confirmed.",
  },
  facts: [
    { title: "Since 2018", text: "Built on years in the field", icon: "mountain" },
    {
      title: "Internationally trained",
      text: "IFMGA / UIAGM · UIAA-certified leaders",
      icon: "shield",
    },
    { title: "Small teams", text: "Guests are our climbing partners", icon: "users" },
    { title: "All-inclusive", text: "Clear pricing. No hidden costs.", icon: "check" },
  ],
  categories: [
    {
      title: "Climbs",
      text: "Alpine objectives. Thoughtfully led.",
      image: "climbs",
      path: "/climbs",
    },
    {
      title: "Treks",
      text: "Remote valleys. A different perspective.",
      image: "treks",
      path: "/treks",
    },
    {
      title: "Custom Journeys",
      text: "Your idea. Our mountain experience.",
      image: "custom",
      path: "/custom-journeys",
    },
  ],
  about: {
    title: "Team that runs on experience.",
    intro: "A shared respect for the mountains. A lifetime of learning in them.",
    sections: [
      {
        title: "The Pahadi Bakra difference",
        text: "Decades in the field shape our judgement. We work in small teams, where guests are climbing partners, and build skills throughout the journey. We don’t promise summits. We commit to considered decisions, experienced leadership and disciplined execution.",
      },
      {
        title: "Environmental & social commitments",
        text: "Fair wages for local teams, low-impact routes and Leave No Trace principles guide our work. We support local expertise and livelihoods, and treat the landscapes we visit as places to protect, not products to consume.",
      },
      {
        title: "An all-inclusive approach",
        text: "Clear upfront pricing and defined inclusions allow you to focus on the journey. Food is planned as part of the expedition, not an afterthought. Every trip page explains what is included and what remains your responsibility.",
      },
    ],
  },
  custom: {
    title: "Custom Expeditions & Journeys",
    subtitle: "Built around you. Not around fixed itineraries.",
    intro:
      "From custom climbs and courses to treks, ski trips and private groups, Director Swapnil and our team shape each journey around the people taking it. Charity climbs, team expeditions, wildlife photography, offbeat city tours, and jeep or motorbike journeys all begin with a conversation.",
    checklist: [
      "Your objective and the experience you are looking for",
      "Your preferred season and duration",
      "Itinerary ideas and places you want to explore",
      "The type of support your team needs",
      "Other services and comfort requirements",
    ],
    cards: [
      {
        title: "Beyond Adventure",
        text: "Cause-driven journeys, team-building, wildlife photography and cultural travel. Thoughtful experiences that bring people and places together.",
      },
      {
        title: "Add-ons & Comfort Options",
        text: "Private transport, extra acclimatisation days, accommodation preferences and extensions. Tell us what will make the journey yours.",
      },
      {
        title: "All-Inclusive to Selective Support",
        text: "Choose the level of support that matches your team’s capabilities and objectives.",
      },
    ],
    support: [
      "Full expedition support",
      "Logistics handling",
      "Base camp setup",
      "Partial assistance for independent teams",
    ],
  },
  trip: {
    expect:
      "Expect early starts, changing weather and a steady acclimatisation schedule. Decisions are made around conditions and the team, rather than a promised summit. You will travel as a climbing partner, with experienced leadership and local support.",
    itineraryNote:
      "The itinerary is flexible. We may attempt one or both peaks depending on weather and team condition.",
    missingItinerary: "Detailed itinerary coming soon. Contact us for the full plan.",
    expenses:
      "Allow for personal purchases and expenses outside the stated inclusions. Tipping is discretionary; ask our team for destination-specific guidance before departure.",
    custom:
      "Most of our climbing expeditions run as small, fixed teams, but many objectives require a more focused and flexible approach. We organise private climbing trips, recce trips, logistics-only support, training climbs, team expeditions and cause-driven journeys.",
    why: "We don’t position ourselves as the biggest operator. We aim to be precise, reliable, and consistent. Our expeditions are built around experienced leaders, structured planning and disciplined execution, and are intentionally small.",
    cancellationNote:
      "10% is non-refundable at any point. Cancellations must be in writing. Policy may differ for international travellers. Trip cancellation insurance is strongly recommended.",
  },
  contact: {
    title: "We’d love to hear from you.",
    intro:
      "A mountain in mind? A project to explore? Tell us a little about your plans. Our team will help you work out the next step.",
    success: "Thank you. We will reply within 24 hours on working days.",
    error:
      "Your enquiry has not been sent. Please contact us on WhatsApp or by email while online enquiries are being connected.",
  },
  footer: {
    address: "Bilaspur, Chhattisgarh",
    office: "Back office · no walk-ins",
    copyright: "© 2018 – 2026 Pahadi Bakra Adventure Pvt Ltd. All Rights Reserved.",
  },
};
export const cancellationRules = [
  { label: "After confirmation / hotel voucher", percent: 25 },
  { label: "60–45 days before travel", percent: 30 },
  { label: "44–30 days before travel", percent: 50 },
  { label: "29–0 days before travel", percent: 100 },
];

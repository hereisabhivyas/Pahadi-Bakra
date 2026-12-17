import type { ItineraryDay, Trip } from "@/types";

type Record = Omit<Trip, "id" | "createdAt" | "updatedAt" | "published">;

/** "day|plan|elevation|walking time|overnight" per line. Day may be a range such as "4 to 5". */
const days = (rows: string): ItineraryDay[] =>
  rows
    .trim()
    .split("\n")
    .map((line) => {
      const [d = "", title = "", elevation = "", walking = "", overnight = ""] = line.split("|");
      const label = d.trim();
      return {
        day: Number.parseInt(label, 10),
        dayLabel: /\D/.test(label) ? label : undefined,
        title: title.trim(),
        elevation: elevation.trim(),
        walking: walking.trim() || undefined,
        overnight: overnight.trim() || undefined,
      };
    });

/** Shared ski blocks from section 11.1 of the owner's handoff. */
export const skiBlocks = {
  includes: [
    "Certified mountain guide",
    "Permits and park fees",
    "Accommodation and camps as listed",
    "Meals during the trip",
    "Group safety gear: first aid, satellite communicator, tents, kitchen, rope",
    "Ground transport and local staff",
  ],
  excludes: [
    "Skis, boots, skins and poles (rental on request)",
    "Personal clothing and gear",
    "Avalanche transceiver, probe and shovel if not borrowed",
    "Insurance with rescue cover",
    "Flights and trains",
    "Personal expenses",
  ],
  equipment: [
    {
      name: "Ski equipment",
      items: [
        "Touring skis with skins and ski crampons",
        "Touring boots",
        "Poles",
        "35 to 45 litre pack that carries skis",
      ],
      rentable: true,
    },
    {
      name: "Avalanche safety",
      items: ["Avalanche transceiver", "Probe", "Shovel"],
      rentable: true,
    },
    {
      name: "Clothing and personal kit",
      items: [
        "Helmet",
        "Goggles and sunglasses",
        "Insulated jacket",
        "Hard shell",
        "Base layers",
        "Two pairs of gloves",
        "Warm hat and buff",
        "Harness and crampons",
      ],
    },
  ],
};

export const regionTripRecords: Record[] = [
  {
    slug: "miyar-glacier-menthosa-base-camp",
    name: "Miyar Glacier and Menthosa Base Camp",
    type: "trek",
    regions: ["miyar"],
    region: "Himachal Pradesh",
    duration: 11,
    startCity: "Manali",
    elevation: "4,700 m",
    technical: 3,
    physical: 4,
    image: "miyar",
    bestTime: "June to September",
    price: 82000,
    difficulty: "Challenging",
    fitness: "High",
    description:
      "Follow the full length of the Miyar valley to the foot of Menthosa, over meadows, moraine and glacier.",
    overview:
      "This trip walks the main trail of the Miyar valley to the snout of the Miyar glacier and on to the base of Menthosa (6,443 m), one of the highest peaks in the valley. The trail is wide and gentle at first, then turns to moraine and glacier ice where the team uses crampons and ropes. It is a good first expedition-style walk for strong trekkers, and a good way to see Miyar before planning a climb.",
    expect:
      "Most days are five to seven hours of steady walking. The altitude rises slowly, but the valley is long, and the last two days on the glacier need balance and care. Camps are at 3,500 to 4,700 m and nights are cold. Horses carry the camp, and the team crosses streams every day, so the crossing time depends on the morning melt. The itinerary may change with weather, river levels and the guide's decision.",
    itinerary: days(`
1|Arrive in Manali. Rest.|2,050 m||Hotel
2|Acclimatisation walk, gear check, briefing.|2,050 m|3 hrs|Hotel
3|Drive to Khanjar. Trek via Tharang to Gompa Nala.|2,900 to 3,500 m|4 to 5 hrs|Camp
4|Gompa Nala to Zardong.|3,850 m|6 to 7 hrs|Camp
5|Zardong to Phalpu, the glacier snout.|4,150 m|5 to 6 hrs|Camp
6|Phalpu to a camp on the glacier moraine. Crampons on.|4,400 m|5 to 6 hrs|Camp
7|Glacier camp to Menthosa base camp.|4,700 m|4 to 5 hrs|Camp
8|Rest and exploration around base camp. Optional walk to 5,000 m.|4,700 to 5,000 m|3 to 5 hrs|Camp
9|Base camp back to Zardong (long day).|3,850 m|8 to 9 hrs|Camp
10|Zardong to Khanjar. Drive to Manali.|2,050 m|6 to 7 hrs and drive|Hotel
11|Departure from Manali.|||
`),
  },
  {
    slug: "tawa-glacier-alpine-climb",
    name: "Tawa Glacier Alpine Climb",
    type: "climb",
    regions: ["miyar"],
    region: "Himachal Pradesh",
    duration: 14,
    startCity: "Manali",
    elevation: "About 5,500 m",
    technical: 4,
    physical: 4,
    image: "norbu",
    bestTime: "Mid June to August",
    price: 118000,
    difficulty: "Difficult (Technical 4 of 5)",
    fitness: "High",
    description:
      "A guided alpine climb above the Tawa glacier, one of the quiet side valleys of Miyar.",
    overview:
      "The Tawa glacier is a side valley of Miyar with a high base camp, steep ice and many peaks that have seen few ascents. This trip puts a small team on a base camp at about 4,850 m and climbs a mixed snow and ice peak of roughly 5,500 m. The exact summit is chosen on site from the snow, the weather and the team's level, and the guides record the line for our Miyar documentation project.",
    expect:
      "Expect glacier travel, crevasse rescue practice, a steep snow and ice summit day, and cold camps. Climbers need basic mountaineering skills (previous course or a guided 5,000 m peak). The summit day starts around 2 AM and lasts 10 to 14 hours. Two reserve days are built in for weather.",
    itinerary: days(`
1|Arrive in Manali.|2,050 m||Hotel
2|Gear check and skills briefing.|2,050 m|3 hrs|Hotel
3|Drive to Khanjar. Trek to Gompa Nala.|3,500 m|4 to 5 hrs|Camp
4|Gompa Nala to Zardong.|3,850 m|6 to 7 hrs|Camp
5|Zardong to Kesar Yon Chap.|4,100 m|5 to 6 hrs|Camp
6|Kesar Yon Chap to Tawa glacier base camp.|4,850 m|5 to 6 hrs|Base camp
7|Rest. Ice and crevasse rescue skills.|4,850 m|3 hrs|Base camp
8|Load carry to the advanced camp.|5,100 m|5 hrs|Base camp
9|Move to advanced camp.|5,100 m|4 to 5 hrs|Advanced camp
10|Summit day.|Up to 5,500 m|10 to 14 hrs|Advanced camp
11|Reserve day for weather, or second attempt.|||Advanced camp
12|Descend to base camp, then Kesar Yon Chap.|4,100 m|7 to 8 hrs|Camp
13|Walk to Khanjar. Drive to Manali.|2,050 m|8 hrs and drive|Hotel
14|Departure from Manali.|||
`),
  },
  {
    slug: "parang-la-spiti-to-rupshu",
    name: "Parang La: Spiti to Rupshu",
    type: "trek",
    regions: ["rupshu"],
    region: "Himachal Pradesh and Ladakh",
    duration: 14,
    startCity: "Manali to Leh",
    elevation: "About 5,578 m (Parang La)",
    technical: 2,
    physical: 5,
    image: "rumtse",
    bestTime: "July to September",
    price: 98000,
    difficulty: "Challenging",
    fitness: "High",
    description:
      "The old trade route from Spiti to the Changthang, over the Parang La and along Tso Moriri.",
    overview:
      "The Parang La has been a trade route for centuries, linking Spiti with Rupshu and Tibet. This trek begins at Kibber, one of the highest villages in Spiti, climbs through a cold desert gorge to the Parang La at about 5,578 m, and follows the Pare Chu river towards Tso Moriri. The last days walk along the lake shore to Korzok.",
    expect:
      "Six days of walking at 4,200 to 5,578 m with long days of seven to nine hours. The pass day is the hardest, with a steady climb on loose ground and a long descent. There is almost no shelter on the north side, so the team camps near water and carries all food. Weather is dry but cold and windy, and the Pare Chu has to be crossed on several days. Acclimatisation days in Kaza and at Parang La base are part of the plan.",
    itinerary: days(`
1|Arrive in Manali.|2,050 m||Hotel
2|Drive Manali to Kaza via the Atal Tunnel and Kunzum La.|3,800 m|10 to 11 hrs drive|Hotel
3|Kaza: acclimatisation, Ki monastery and Kibber village.|3,800 to 4,200 m|3 hrs|Hotel
4|Kibber to Thaltak.|4,500 m|6 to 7 hrs|Camp
5|Thaltak to Rong Nala.|4,750 m|5 to 6 hrs|Camp
6|Rong Nala to Parang La base.|5,000 m|5 to 6 hrs|Camp
7|Cross the Parang La and descend to Lurpu.|5,578 m, then 4,900 m|8 to 9 hrs|Camp
8|Lurpu to Kharsha Goma along the Pare Chu.|4,750 m|6 to 7 hrs|Camp
9|Kharsha Goma to Datang Yongma.|4,600 m|6 hrs|Camp
10|Datang Yongma to Kiangdom on the south shore of Tso Moriri.|4,530 m|6 to 7 hrs|Camp
11|Kiangdom to Korzok along the lake.|4,550 m|6 to 7 hrs|Camp or guesthouse
12|Rest day at Korzok. Monastery visit. Reserve day for weather.|4,550 m||Guesthouse
13|Drive Korzok to Leh.|3,500 m|7 to 8 hrs drive|Hotel
14|Departure from Leh.|||
`),
  },
  {
    slug: "chandratal-to-bara-shigri",
    name: "Chandratal to Bara Shigri",
    type: "trek",
    regions: ["bara-shigri"],
    region: "Himachal Pradesh",
    duration: 8,
    startCity: "Manali",
    elevation: "About 4,500 m",
    technical: 1,
    physical: 3,
    image: "consolation",
    bestTime: "June to September",
    price: 58000,
    difficulty: "Moderate",
    fitness: "Moderate",
    description:
      "A lake, a river valley and a glacier snout on one gentle high-altitude walk in Lahaul.",
    overview:
      "This trip joins the two best-known sights of the upper Chandra valley. It starts with a night beside Chandra Tal, a high lake at the foot of the Kunzum range, and walks down and along the valley to the snout of the Bara Shigri glacier. The route is short, gentle and suited to people who want a first high-altitude trek with a glacier at the end.",
    expect:
      "Walking days of four to six hours between 3,900 and 4,500 m. The ground is moraine, river flats and open slopes. Nights at Chandra Tal are cold and windy. The river crossings below the glacier need care in the afternoon.",
    itinerary: days(`
1|Arrive in Manali.|2,050 m||Hotel
2|Drive Manali to Batal. Acclimatisation walk.|3,900 m|5 to 6 hrs drive|Camp
3|Drive and walk to Chandra Tal.|4,300 m|3 hrs|Camp
4|Rest day at Chandra Tal. Walk to the viewpoint above the lake.|4,300 to 4,600 m|4 hrs|Camp
5|Walk from Chandra Tal to Batal.|3,900 m|5 to 6 hrs|Camp
6|Batal to the Bara Shigri glacier snout.|3,984 m|4 to 5 hrs|Camp
7|Walk back to Batal. Drive to Manali.|2,050 m|4 hrs and 5 to 6 hrs drive|Hotel
8|Departure from Manali.|||
`),
  },
  {
    slug: "duhangan-valley-ski-tour",
    name: "Duhangan Valley Ski Tour",
    type: "ski",
    regions: ["duhangan"],
    region: "Himachal Pradesh",
    duration: 7,
    startCity: "Manali",
    elevation: "About 4,300 m",
    technical: 3,
    physical: 3,
    image: "snow",
    bestTime: "Late March to April",
    price: 98000,
    difficulty: "Moderate",
    fitness: "Moderate to high",
    skiLevel: "Strong intermediate off-piste skier",
    description:
      "Ski touring above the tree line in the Duhangan valley, below Deo Tibba and Indrasan.",
    overview:
      "The Duhangan valley, a short drive from Manali, holds snow late into spring. This trip follows the summer trail through Chikka and Seri to the open bowls near Tainta, with a camp or lodge base and short, rewarding ski days. It is a good first Himalayan ski tour for skiers who already tour in other mountains.",
    expect:
      "Four days on skis between 3,000 and 4,300 m, with skins on the way up and open slopes on the way down. The first day starts in forest and needs skis carried over patchy snow in some years. Camps are cold, so a warm sleeping system is needed. Snow quality changes quickly with sun and wind.",
    itinerary: days(`
1|Arrive in Manali. Gear and avalanche briefing.|2,050 m||Hotel
2|Drive to the trailhead near Banara. Walk or skin to Chikka.|2,800 m|5 to 6 hrs|Camp or lodge
3|Skin up to Seri. Rescue practice.|3,850 m|5 to 6 hrs|Camp
4|Ski tour from Seri towards Tainta.|Up to 4,100 m|6 hrs|Camp
5|Tainta: ski a high bowl or a small summit.|Up to 4,300 m|6 to 7 hrs|Camp
6|Reserve day, or a second tour from camp.|||Camp
7|Ski out and drive to Manali. Trip ends.|2,050 m|5 hrs and drive|Hotel
`),
    includes: skiBlocks.includes,
    excludes: skiBlocks.excludes,
    equipment: skiBlocks.equipment,
  },
];

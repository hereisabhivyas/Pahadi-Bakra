import type { Region } from "@/types";
import { documentDefaults } from "./siteConfig";

/**
 * Six regions from the owner's content handoff (13 Dec 2026).
 * TODO (owner): region photos (image keys are placeholders), confirm the season wording
 * (the hub cards and the season table differ for four regions), and confirm map pin positions.
 */
export const regions: Region[] = [
  {
    ...documentDefaults,
    id: "miyar",
    slug: "miyar-valley",
    name: "Miyar Valley",
    shortName: "Miyar",
    tagline: "Granite walls and a 24 km glacier in Lahaul",
    image: "miyar",
    lat: 32.95,
    lng: 76.75,
    cardFacts: ["Valley of about 75 km", "Peaks to 6,443 m (Menthosa)", "June to September"],
    cardSeason: "June to September",
    months: { good: [6, 7, 8], possible: [5, 9], ski: [5] },
    mapPoints: [
      { name: "Udaipur (Lahaul)", kind: "town", lat: 32.67, lng: 76.66 },
      { name: "Khanjar roadhead", kind: "roadhead", lat: 32.78, lng: 76.6 },
      { name: "Miyar glacier", kind: "glacier", lat: 32.95, lng: 76.78 },
      { name: "Menthosa", kind: "peak", lat: 33.0, lng: 76.9 },
      { name: "Kang La", kind: "pass", lat: 33.1, lng: 76.95 },
    ],
    roadhead: "Khanjar",
    nearestTown: "Udaipur (Lahaul), about 2,650 m",
    altitudeRange: "About 2,650 m to 6,443 m (Menthosa)",
    bestMonths: "Mid June to August (Possible: late May, September)",
    distance: "About 9 to 10 hours by road from Manali",
    overview: [
      "The Miyar valley is a long, remote valley in Lahaul and Spiti, in the north of Himachal Pradesh. It runs for about 75 km from Udaipur on the Chandra-Bhaga river to the Kang La and the Miyar glacier, which is about 24 km long. Granite towers and glaciated peaks stand on both sides, and climbers have long compared it to Yosemite. The first recorded climbing came from an Italian team in 1992, and many walls and lines are still unrepeated or unclimbed.",
      "The valley floor is a wide, flat-bottomed trail through meadows that fill with wildflowers in July and August, so locals call it the valley of flowers. Side valleys open off the main trail: Tawa, Jangpar, Dali and Gompa Nala. Peaks such as Menthosa (6,443 m), the Tharang peaks and Castle Peak rise above them. The Kang La at about 5,450 m, at the head of the valley, leads over to Zanskar.",
    ],
    different: [
      "Granite and glacier in one valley, from easy meadow walks to technical alpine climbs.",
      "A real expedition feel with no villages above Khanjar, so camps and supplies are carried in.",
      "The Kang La crossing links Lahaul with Zanskar on a historic trade route.",
      "Pahadi Bakra runs Project Miyar here, with long-term field work in the valley.",
    ],
    access:
      "Manali to Khanjar by road takes about 9 to 10 hours via Atal Tunnel, Keylong and Udaipur. Above Khanjar, trips move on foot with horses and porters. The monsoon can close the road and cut off the valley after early or mid June, so every trip has reserve days.",
    goodToKnow:
      "The valley has no mobile coverage above Khanjar. Teams carry a satellite communicator. Snow bridges and river crossings are checked every morning. Permits and local registration are handled by Pahadi Bakra.",
    season: {
      good: "Mid June to August",
      possible: "Late May, September",
      notes: "Floods after early or mid June have cut the valley off in recent years",
    },
    seoTitle: "Miyar Valley treks, climbs and ski tours",
    seoDescription:
      "Guided treks, alpine climbs and ski tours in the Miyar valley of Lahaul: a long granite valley with a 24 km glacier and peaks above 6,000 m.",
    trips: [
      {
        name: "Miyar Inner Valley Exploration",
        type: "trek",
        days: 11,
        price: 69800,
        slug: "miyar-inner-valley-exploration",
      },
      { name: "Kang La (to Zanskar)", type: "trek", days: 12, price: 112400, slug: "kang-la" },
      {
        name: "Miyar Glacier and Menthosa Base Camp",
        type: "trek",
        days: 11,
        price: 82000,
        slug: "miyar-glacier-menthosa-base-camp",
      },
      {
        name: "Tawa Glacier Alpine Climb",
        type: "climb",
        days: 14,
        price: 118000,
        slug: "tawa-glacier-alpine-climb",
      },
      { name: "Miyar Valley Ski Mountaineering", type: "ski", days: 10, price: 128000 },
    ],
  },
  {
    ...documentDefaults,
    id: "duhangan",
    slug: "duhangan-valley",
    name: "Duhangan Valley",
    shortName: "Duhangan",
    tagline: "The glacier peaks above Manali",
    image: "jagatsukh",
    lat: 32.3,
    lng: 77.3,
    cardFacts: [
      "Deo Tibba 6,001 m and Indrasan 6,221 m",
      "Peaks of 5,000 m for first alpinists",
      "May to October",
    ],
    cardSeason: "May to October",
    months: { good: [6, 7, 8, 9], possible: [5, 10], ski: [3, 4] },
    mapPoints: [
      { name: "Manali", kind: "town", lat: 32.24, lng: 77.19 },
      { name: "Banara trailhead", kind: "roadhead", lat: 32.27, lng: 77.2 },
      { name: "Tainta glacier camp", kind: "glacier", lat: 32.31, lng: 77.3 },
      { name: "Duhangan Col", kind: "pass", lat: 32.3, lng: 77.35 },
      { name: "Deo Tibba", kind: "peak", lat: 32.27, lng: 77.39 },
    ],
    roadhead: "Near Banara and Khanol, above Manali",
    nearestTown: "Manali, about 2,050 m",
    altitudeRange: "About 2,000 m to 6,221 m (Indrasan)",
    bestMonths: "June to September (Possible: May, October)",
    distance: "About 1 to 2 hours by road from Manali",
    overview: [
      "The Duhangan valley lies north of Manali, between the Pir Panjal range and the main Himalaya. A short road from town reaches the trailhead, and the trail climbs through forest to the meadows of Chikka and Seri, then on to the glacier camp at Tainta. Deo Tibba (6,001 m) and Indrasan (6,221 m) stand at the head of the valley, and between them the Duhangan Col, at about 5,200 m, joins the Duhangan glacier with the Chandra valley.",
      "The peaks inside the valley are lower and more approachable than the two giants. Jagatsukh I and II (about 5,230 m and 5,300 m), Norbu Peak (5,226 m) and Consolation Peak (about 5,170 m) are classic first alpine climbs, with glacier travel, crevasses and moderate summit slopes. Chota Chandratal, a small lake near Tainta, gives a rest and acclimatisation day on every trip.",
    ],
    different: [
      "The closest alpine climbing to Manali, with a trailhead less than two hours from town.",
      "A full climbing progression in one valley: pass, 5,000 m peak, then harder objectives.",
      "The Duhangan Col is a real glacier crossing without the long approach of bigger ranges.",
      "Ski touring is possible in spring on the same terrain (see the Duhangan Valley Ski Tour).",
    ],
    access:
      "Drive from Manali to the trailhead near Banara or Khanol, then walk to Chikka, Seri and Tainta. Porters and horses carry the camp. Nights at Seri and Tainta are cold even in July, and afternoon cloud and rain are common in the monsoon.",
    goodToKnow:
      "Mobile coverage fades above Chikka. Glacier travel needs crampons, harness and rope, which the company supplies as group equipment. Forest permits and camping fees are included in the price.",
    season: {
      good: "June to September",
      possible: "May, October",
      notes: "Close to Manali, easy to adjust dates",
    },
    seoTitle: "Duhangan Valley climbs and treks near Manali",
    seoDescription:
      "Alpine peaks of about 5,200 m, the Duhangan Col and ski tours in the glacier valley below Deo Tibba and Indrasan, a short drive from Manali.",
    trips: [
      { name: "Jagatsukh 1 & 2", type: "climb", days: 11, price: 89200, slug: "jagatsukh-1-2" },
      { name: "Norbu Peak", type: "climb", days: 13, price: 96500, slug: "norbu-peak" },
      { name: "Consolation Peak", type: "climb", days: 13, price: 92700, slug: "consolation-peak" },
      { name: "Duhangan Col", type: "trek", days: 11, price: 75800, slug: "duhangan-col" },
      {
        name: "Gohru Jot (Gwaru Pass)",
        type: "trek",
        days: 8,
        price: 75800,
        note: "Draft on the old site. Content pending.",
      },
      {
        name: "Duhangan Valley Ski Tour",
        type: "ski",
        days: 7,
        price: 98000,
        slug: "duhangan-valley-ski-tour",
      },
    ],
  },
  {
    ...documentDefaults,
    id: "rupshu",
    slug: "rupshu-plateau",
    name: "Rupshu Plateau",
    shortName: "Rupshu",
    tagline: "High lakes and open sky on the Changthang",
    image: "rumtse",
    lat: 32.95,
    lng: 78.3,
    cardFacts: ["Tso Moriri at 4,522 m", "Mentok Kangri peaks above 6,100 m", "June to September"],
    cardSeason: "June to September",
    months: { good: [7, 8, 9], possible: [6, 10], ski: [] },
    mapPoints: [
      { name: "Leh", kind: "town", lat: 34.15, lng: 77.58 },
      { name: "Tso Kar", kind: "lake", lat: 33.3, lng: 78.0 },
      { name: "Korzok", kind: "monastery", lat: 32.98, lng: 78.27 },
      { name: "Tso Moriri", kind: "lake", lat: 32.9, lng: 78.3 },
      { name: "Mentok Kangri", kind: "peak", lat: 32.85, lng: 78.2 },
    ],
    roadhead: "Korzok (Tso Moriri) and Rumtse",
    nearestTown: "Leh, about 3,500 m",
    altitudeRange: "About 4,500 m (Tso Moriri) to 6,270 m (Mentok Kangri)",
    bestMonths: "July to September (Possible: June, early October)",
    distance: "About 7 to 8 hours by road from Leh to Korzok",
    overview: [
      'Rupshu is the high plateau in the south-east of Ladakh, part of the Changthang that runs on into Tibet. Its heart is Tso Moriri, a lake about 26 km long at 4,522 m, with the village and monastery of Korzok on its western shore. Further north lies Tso Kar, a salt lake whose white edge gave it the name "white lake". Nomads of the Changpa community still graze pashmina goats and yaks on the plateau.',
      "South of Korzok rise the Mentok Kangri peaks (about 6,150 m to 6,270 m), connected by a simple ridge and climbed as a first 6,000 m objective. Old trade routes cross the plateau, including the Rumtse to Tso Moriri walk with its passes over 5,000 m, and the Parang La (about 5,578 m), which leads over to Spiti. Wild asses (kiang), marmots and black-necked cranes live around the lakes.",
    ],
    different: [
      "Space and quiet: very few people, wide valleys and camps by the lake.",
      "A first 6,000 m peak (Mentok Kangri) with an approach on gentle ground.",
      "Two classic crossings on one plateau: Rumtse to Korzok, and Spiti to Rupshu over the Parang La.",
      "A dry climate, so the monsoon rarely closes it.",
    ],
    access:
      "Fly to Leh and spend at least two days acclimatising. Korzok is a long day by road. Trips that cross into Spiti end at Kibber or start at Manali and finish in Leh. Camps are in tents, with local staff and horses.",
    goodToKnow:
      "Permits are needed for the Tso Moriri area and for the peak. Nights are below freezing even in summer. Altitude is the main risk, so every trip has acclimatisation days.",
    season: {
      good: "July to September",
      possible: "June, early October",
      notes: "Dry, so monsoon has little effect",
    },
    seoTitle: "Rupshu and Tso Moriri treks and climbs",
    seoDescription:
      "Treks and 6,000 m climbs around Tso Moriri and Tso Kar in south-east Ladakh: the Changthang plateau, the Mentok Kangri peaks and the Parang La.",
    trips: [
      {
        name: "Mentok Kangri Trio",
        type: "climb",
        days: 10,
        slug: "mentok-kangri-trio",
        note: "Price to be confirmed",
      },
      { name: "Rumtse to Korzok", type: "trek", days: 12, price: 124100, slug: "rumtse-to-korzok" },
      {
        name: "Parang La: Spiti to Rupshu",
        type: "trek",
        days: 14,
        price: 98000,
        slug: "parang-la-spiti-to-rupshu",
      },
      { name: "Rupshu Lakes: Tso Kar and Tso Moriri", type: "trek", days: 9, price: 59000 },
    ],
  },
  {
    ...documentDefaults,
    id: "zanskar",
    slug: "zanskar",
    name: "Zanskar",
    shortName: "Zanskar",
    tagline: "Monasteries, gorges and unclimbed valleys",
    image: "kangyatse",
    lat: 33.46,
    lng: 76.88,
    cardFacts: [
      "Padum at about 3,600 m",
      "Phuktal monastery and the Lungnak valley",
      "July to September",
    ],
    cardSeason: "July to September",
    months: { good: [7, 8, 9], possible: [6, 10], ski: [1, 2] },
    mapPoints: [
      { name: "Kargil", kind: "town", lat: 34.56, lng: 76.13 },
      { name: "Lamayuru", kind: "monastery", lat: 34.28, lng: 76.78 },
      { name: "Padum", kind: "town", lat: 33.46, lng: 76.88 },
      { name: "Phuktal", kind: "monastery", lat: 33.28, lng: 77.0 },
      { name: "Shingo La", kind: "pass", lat: 32.95, lng: 77.04 },
      { name: "Darcha", kind: "roadhead", lat: 32.65, lng: 77.19 },
    ],
    roadhead: "Padum, Purne and Lamayuru",
    nearestTown: "Padum, about 3,600 m",
    altitudeRange: "About 3,400 m to above 6,000 m",
    bestMonths: "July to September (Possible: June, early October)",
    distance: "Two days by road from Leh via Kargil",
    overview: [
      'Zanskar is a high, dry region in the south-west of Ladakh, enclosed by the Great Himalayan range to the south and the Zanskar range to the north. The Stod (Doda) and the Tsarap (Lungnak) rivers meet near Padum and flow on as the Zanskar river, which cuts a deep gorge north to the Indus. The name is often translated as "white copper". For centuries the valleys were reached only on foot, and in winter the frozen river was the road.',
      "Villages sit on cliffs and terraces among barley fields, and monasteries such as Karsha, Phuktal, Bardan and Lingshed keep a living Buddhist culture. Above the villages lie side valleys with glaciers and many peaks that have few or no recorded ascents. Classic trails link Zanskar with Lahaul over the Shingo La (about 5,090 m) and with the Indus valley over the Singge La (about 5,060 m).",
    ],
    different: [
      "A trek where villages and monasteries are the main sight, not only mountains.",
      "Long, remote crossings such as Padum to Darcha and Padum to Lamayuru on old trade routes.",
      "Unexplored southern valleys that the team plans to document in 2027.",
      "Kang La and Poat La, two big crossings, end here.",
    ],
    access:
      "Padum is reached by road from Kargil, about 230 to 250 km over the Pensi La, in a long day. A road from Manali over the Shinku La is being built and is not yet reliable. Camps are tents or village homestays. Local porters and horsemen from Zanskar join every trip.",
    goodToKnow:
      "Mobile coverage exists only in Padum. Roads can close without notice because of landslides. Zanskar rivers swell in the afternoon, so crossings are done early.",
    season: {
      good: "July to September",
      possible: "June, early October",
      notes: "Roads open late and close early",
    },
    recce: "Our Zanskar recce is planned for 2027",
    seoTitle: "Zanskar treks, monasteries and alpine exploration",
    seoDescription:
      "Treks across Zanskar from Padum to Darcha and Lamayuru, the Kang La and Poat La crossings, and exploration of the southern valleys.",
    trips: [
      {
        name: "Kang La (Miyar to Zanskar)",
        type: "trek",
        days: 12,
        price: 112400,
        slug: "kang-la",
        note: "Shared with Miyar",
      },
      {
        name: "Poat La (Kishtwar to Zanskar)",
        type: "trek",
        days: 14,
        price: 124000,
        slug: "poat-la",
        note: "Shared with Kishtwar",
      },
      { name: "Lungnak Valley: Padum to Darcha", type: "trek", days: 13, price: 96000 },
      { name: "Padum to Lamayuru", type: "trek", days: 15, price: 118000 },
      { name: "Zanskar Southern Valleys Exploration", type: "trek", days: 20, price: 165000 },
      { name: "Zanskar Winter Ski Touring", type: "ski", days: 10, price: 138000 },
    ],
  },
  {
    ...documentDefaults,
    id: "kishtwar",
    slug: "kishtwar-himalayas",
    name: "Kishtwar Himalayas",
    shortName: "Kishtwar",
    tagline: "Sickle Moon, Brammah and the great faces",
    image: "snow",
    lat: 33.55,
    lng: 75.95,
    cardFacts: ["Sickle Moon 6,574 m", "Brammah I 6,416 m", "May to June and September to October"],
    cardSeason: "May to June and September to October",
    months: { good: [5, 6, 9, 10], possible: [7, 8], ski: [] },
    mapPoints: [
      { name: "Kishtwar", kind: "town", lat: 33.31, lng: 75.77 },
      { name: "Machail", kind: "roadhead", lat: 33.33, lng: 76.18 },
      { name: "Brammah", kind: "peak", lat: 33.6, lng: 76.05 },
      { name: "Sickle Moon", kind: "peak", lat: 33.7, lng: 76.1 },
    ],
    roadhead: "Machail and Sondar (Paddar valley), Padder for Poat La",
    nearestTown: "Kishtwar, about 1,640 m",
    altitudeRange: "About 1,640 m to 6,574 m (Sickle Moon)",
    bestMonths: "May to June and September to October (Possible: July, August)",
    distance: "About 8 to 9 hours by road from Jammu to Kishtwar",
    overview: [
      "The Kishtwar Himalaya is a compact range of steep, high peaks in the south-east of Jammu and Kashmir, close to the border with Himachal Pradesh. The highest summit is Sickle Moon (6,574 m). Around it stand Brammah I (6,416 m), Brammah II (about 6,425 m), Kishtwar Kailash (6,451 m), Cerro Kishtwar (about 6,173 m), Flat Top (6,100 m) and Arjuna (6,200 m). The valleys are deep and narrow, and the big peaks only appear after a long approach.",
      "The Paddar valley, with the villages of Machail, Sondar and Padder, gives the main access. Walks climb through forests and meadows to glacier camps, and the Poat La crossing leads over the range to Zanskar. Climbers have visited the range since the 1960s, and several walls have seen very few ascents. The region is part of the Kishtwar High Altitude National Park, which was reopened to visitors only in recent years.",
    ],
    different: [
      "Some of the most demanding alpine faces in the Indian Himalaya, with many lines still open.",
      "A long wilderness approach with forests, meadows and village life on the way.",
      "Poat La, a real crossing from the Chenab valley to Zanskar.",
      "A region the team intends to document fully, not only the Sickle Moon side.",
    ],
    access:
      "Drive from Jammu to Kishtwar in a long day and on to the Paddar roadheads the next day. Beyond the roadheads, porters carry loads on trails. Camps are in tents. A local partner in Kishtwar handles permits and porters.",
    goodToKnow:
      "Mobile coverage disappears quickly beyond the roadheads. Teams carry a satellite communicator. Trips may be postponed or cancelled by the authorities or by flood and landslide risk, and the company offers a new date in that case.",
    season: {
      good: "May to June, September to October",
      possible: "July to August",
      notes: "Check access and permits first",
    },
    recce: "Our Kishtwar recce is planned for 2027",
    accessNote:
      "Access to parts of the Kishtwar Himalaya has been restricted at times, and floods have cut the valley off in recent years, so permits and road access are confirmed before departure.",
    seoTitle: "Kishtwar Himalaya treks and alpine climbs",
    seoDescription:
      "Treks, glacier camps and alpine expeditions under Sickle Moon, Brammah and Cerro Kishtwar in the remote Kishtwar Himalaya of Jammu and Kashmir.",
    trips: [
      {
        name: "Poat La (to Zanskar)",
        type: "trek",
        days: 14,
        price: 124000,
        slug: "poat-la",
        note: "Shared with Zanskar",
      },
      { name: "Sickle Moon Base Camp", type: "trek", days: 14, price: 88000 },
      { name: "Brammah Glacier and Acclimatisation Peak", type: "climb", days: 17, price: 138000 },
      {
        name: "Kishtwar Range Alpine Expedition",
        type: "climb",
        days: 22,
        price: 395000,
        note: "Private, by invitation",
      },
    ],
  },
  {
    ...documentDefaults,
    id: "bara-shigri",
    slug: "bara-shigri",
    name: "Bara Shigri",
    shortName: "Bara Shigri",
    tagline: "The largest glacier in Himachal",
    image: "consolation",
    lat: 32.4,
    lng: 77.55,
    cardFacts: [
      "Glacier about 28 km long",
      "Dharamsura 6,420 m and Papsura 6,451 m",
      "June to October",
    ],
    cardSeason: "June to October",
    months: { good: [6, 7, 8, 9], possible: [5, 10], ski: [4] },
    mapPoints: [
      { name: "Manali", kind: "town", lat: 32.24, lng: 77.19 },
      { name: "Rohtang", kind: "pass", lat: 32.37, lng: 77.25 },
      { name: "Batal", kind: "roadhead", lat: 32.35, lng: 77.6 },
      { name: "Chandra Tal", kind: "lake", lat: 32.48, lng: 77.61 },
      { name: "Bara Shigri glacier", kind: "glacier", lat: 32.3, lng: 77.7 },
    ],
    roadhead: "Batal, on the Chandra river",
    nearestTown: "Manali, about 2,050 m",
    altitudeRange: "About 3,900 m (Batal) to 6,526 m (Shigri Parbat)",
    bestMonths: "June to September (Possible: late May, October)",
    distance: "About 5 to 6 hours by road from Manali to Batal",
    overview: [
      "Bara Shigri is the largest glacier in Himachal Pradesh, about 28 km long and covering more than 120 square kilometres. It feeds the Chandra river in Lahaul, and its snout lies at about 3,980 m, a walk of roughly 12 km from the roadhead at Batal. Tributary glaciers and high cirques open off its sides, and peaks of 6,000 m and more surround it: Dharamsura (the White Sail, about 6,420 m), Papsura (the Black Sail, about 6,451 m) and Shigri Parbat (about 6,526 m).",
      "Climbers have visited the glacier since the early twentieth century, yet the area remains quiet. The Chandra Tal lake, about 14 km from Batal, lies at the foot of the valley and gives an easy acclimatisation day. The peaks range from approachable summits of about 5,900 m to serious expeditions, so the region suits trekkers, first alpinists and experienced climbers alike.",
    ],
    different: [
      "A big-glacier experience with a roadhead less than a day from Manali.",
      "A ladder of objectives from a glacier trek to a 6,400 m expedition.",
      "Chandra Tal and the Spiti road give a natural acclimatisation route.",
      "In April, the Chandra valley and the Rohtang side offer ski touring.",
    ],
    access:
      "Drive Manali to Batal in a long day, through the Atal Tunnel and Gramphu or over the Rohtang, depending on the year. Beyond Batal the team walks. Rivers rise with the afternoon melt, so crossings are made in the morning. Porters carry loads to the glacier camps.",
    goodToKnow:
      "Mobile coverage ends before Batal. Camps are simple. The Rohtang and the Batal road can close for snow in early season and late autumn.",
    season: {
      good: "June to September",
      possible: "Late May, October",
      notes: "Check Rohtang opening each year",
    },
    recce: "Our Bara Shigri recce is planned for 2027",
    seoTitle: "Bara Shigri glacier treks, climbs and ski tours",
    seoDescription:
      "Treks, 5,900 m climbs and 6,400 m expeditions on the Bara Shigri glacier, the largest in Himachal Pradesh, above the Chandra valley in Lahaul.",
    trips: [
      {
        name: "Sara Umga La",
        type: "trek",
        days: 9,
        price: 64300,
        note: "Draft on the old site. Content pending.",
      },
      {
        name: "Chandratal to Bara Shigri",
        type: "trek",
        days: 8,
        price: 58000,
        slug: "chandratal-to-bara-shigri",
      },
      { name: "Bara Shigri Glacier Trek", type: "trek", days: 9, price: 68000 },
      { name: "Mount Cathedral Climb (5,900 m)", type: "climb", days: 13, price: 112000 },
      { name: "Papsura and Dharamsura Expedition", type: "climb", days: 19, price: 248000 },
      { name: "Chandra Valley Ski Traverse", type: "ski", days: 9, price: 118000 },
    ],
  },
];

export const regionFit: { want: string; yes: boolean[] }[] = [
  { want: "A first high trek", yes: [true, true, true, true, false, true] },
  { want: "A first 5,000 m peak", yes: [true, true, false, false, false, true] },
  { want: "A 6,000 m peak", yes: [true, false, true, false, true, true] },
  { want: "Technical alpine climbing", yes: [true, false, false, true, true, true] },
  { want: "Monasteries and culture", yes: [false, false, true, true, false, false] },
  { want: "Ski touring", yes: [true, true, false, true, false, true] },
  { want: "Remote, quiet trails", yes: [true, false, true, true, true, true] },
];

export const regionsCopy = {
  seoTitle: "Himalayan regions we guide in",
  seoDescription:
    "Miyar, Duhangan, Rupshu, Zanskar, Kishtwar and Bara Shigri: six Himalayan regions, guided by one small team that knows each valley.",
  heroTitle: "Six regions. One team that knows them.",
  heroSub:
    "We guide in the Himalayan valleys we know best, in small groups, from first treks to serious expeditions.",
  intro:
    "Most mountain companies sell dozens of destinations. We work in six. Miyar, Duhangan, Rupshu, Zanskar, Kishtwar and Bara Shigri sit across Himachal Pradesh, Ladakh and Jammu and Kashmir. Each one has its own rock, ice, weather and people, and we have spent years walking, climbing and skiing in them. Choose a region, then choose what you want to do there: trek, climb or ski.",
  ctaTitle: "Not sure where to start?",
  ctaText:
    "Tell us your experience, your dates and what you want from the trip. We will suggest a region and a plan.",
};

/** Counts come from the region's trip list, never typed by hand. */
export function regionCounts(region: Region) {
  return {
    trips: region.trips.filter((t) => t.type !== "ski").length,
    ski: region.trips.filter((t) => t.type === "ski").length,
  };
}
export const regionById = (id: string) => regions.find((r) => r.id === id);

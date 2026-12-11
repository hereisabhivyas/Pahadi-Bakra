import type { Guide } from "@/types";
import { documentDefaults } from "./siteConfig";
const records = [
  {
    slug: "swapnil-rachelwar",
    name: "Swapnil Rachelwar",
    role: "Founder · Alpine & Rock Guide",
    image: "swapnil",
    bio: "Swapnil Rachelwar (Neel) is a mountain guide and outdoor educator with experience across the Indian and Nepal Himalayas, the Pyrenees and the Sahyadris. Originally from Chhattisgarh and based in Manali, he heads the Chhattisgarh Climbing Initiative.",
    credentials: [
      "Wilderness First Responder — NOLS",
      "Leave No Trace Trainer — NOLS",
      "Backpacking Guide — NOLS",
      "Mountaineering Instructor — IMF",
      "800+ hours of training under UIAGM guide Jordi Vales Villa",
    ],
  },
  {
    slug: "toti-vales",
    name: "Toti Vales",
    role: "IFMGA / UIAGM Mountain Guide",
    image: "toti",
    bio: "An IFMGA/UIAGM-certified high mountain guide and former coach of the Spanish National Climbing Team, Toti has established 400+ routes and hundreds of first ascents. Based in the Catalan Pyrenees and Montserrat, he directs the Mountaineering Technification Center of Catalonia.",
    credentials: [
      "IFMGA / UIAGM-certified high mountain guide",
      "Former Spanish National Climbing Team coach",
    ],
  },
  {
    slug: "rahul-ogra",
    name: "Rahul Ogra",
    role: "Expedition Leader · Trek & Alpine Guide",
    image: "rahul",
    bio: "An old-school climber with extensive experience in the Indian Himalaya, Rahul is a naturalist and conservationist involved in snow leopard and high-altitude ecosystem work. His knowledge of local culture, flora and fauna enriches each journey. He runs Mystic Himalayan Trails.",
  },
  {
    slug: "harsh-thakur",
    name: "Harsh Thakur",
    role: "Ski & Alpine Guide",
    image: "harsh",
    bio: "Born and raised around Manali, Harsh has 20+ ascents of Deo Tibba and is a Duhangan Valley specialist. With 20+ years of experience, he leads ski mountaineering and ski touring, is a visiting instructor at ABVIMAS Manali, and is based in Jagatsukh village.",
  },
  // TODO: owner to supply remaining portraits and biographies.
  {
    slug: "inayat",
    name: "Inayat",
    role: "Rock & Alpine Guide · Kashmir",
    image: "inayat",
    bio: "Bio to be supplied",
  },
  {
    slug: "ravi-singh",
    name: "Ravi Singh",
    role: "Rock Guide · Deshdekha Climbing Sector",
    image: "ravi",
    bio: "Bio to be supplied",
  },
  {
    slug: "deepak-thakur",
    name: "Deepak Thakur",
    role: "Logistics Manager",
    image: "deepak",
    bio: "Bio to be supplied",
  },
];
export const guides: Guide[] = records.map((g) => ({ ...documentDefaults, ...g, id: g.slug }));

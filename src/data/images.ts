import chhattisgarh from "@/assets/chhattisgarh.webp";
import chhattisgarhMobile from "@/assets/chhattisgarh-mobile.webp";
import chhattisgarhMobileSmall from "@/assets/chhattisgarh-mobile-480.webp";
import consolation from "@/assets/consolation.webp";
import custom from "@/assets/custom.webp";
import customSmall from "@/assets/custom-480.webp";
import deepak from "@/assets/deepak.webp";
import harsh from "@/assets/harsh.webp";
import climber from "@/assets/hero.webp";
import climberSmall from "@/assets/hero-480.webp";
import inayat from "@/assets/inayat.webp";
import jagatsukh from "@/assets/jagatsukh.webp";
import jagatsukhSmall from "@/assets/jagatsukh-480.webp";
import kangyatse from "@/assets/kangyatse.webp";
import logo from "@/assets/logo.webp";
import logoSmall from "@/assets/logo-120.webp";
import mentok from "@/assets/mentok.webp";
import mentokSmall from "@/assets/mentok-480.webp";
import miyar from "@/assets/miyar.webp";
import miyarSmall from "@/assets/miyar-480.webp";
import norbu from "@/assets/norbu.webp";
import rahul from "@/assets/rahul.webp";
import ravi from "@/assets/ravi.webp";
import rumtse from "@/assets/rumtse.webp";
import snow from "@/assets/snow.webp";
import swapnil from "@/assets/swapnil.webp";
import toti from "@/assets/toti.webp";
import type { ImageAsset } from "@/types";
import customBanner from "@/assets/custom-banner.webp";
import customCulture from "@/assets/custom-culture.webp";
import customComfort from "@/assets/custom-comfort.webp";
import customSupport from "@/assets/custom-support.webp";
import customGallery1 from "@/assets/custom-gallery-1.webp";
import customGallery2 from "@/assets/custom-gallery-2.webp";
import customGallery3 from "@/assets/custom-gallery-3.webp";
import customGallery4 from "@/assets/custom-gallery-4.webp";
import customGallery5 from "@/assets/custom-gallery-5.webp";
import customGallery6 from "@/assets/custom-gallery-6.webp";
import customGallery7 from "@/assets/custom-gallery-7.webp";
import customGallery8 from "@/assets/custom-gallery-8.webp";
import customGallery9 from "@/assets/custom-gallery-9.webp";
import customGallery10 from "@/assets/custom-gallery-10.webp";
import customGallery11 from "@/assets/custom-gallery-11.webp";
import customGallery12 from "@/assets/custom-gallery-12.webp";
import customGallery13 from "@/assets/custom-gallery-13.webp";

/**
 * Central image map. Photographs come from the existing pahadibakra.com site.
 * Pictures are bundled from src/assets so local runs do not depend on hosted asset URLs.
 * To replace a photo, update its local file or change only the entry here.
 * TODO: owner to supply dedicated photos for Kolahoi, Barafsar, Kang La, Poat La and Duhangan Col.
 */
const square = { width: 800, height: 800 };
const portrait = { width: 500, height: 800 };

export const images = {
  customBanner: {
    src: customBanner,
    alt: "Pahadi Bakra expedition team preparing packs and camp equipment in a Himalayan meadow",
    width: 1440,
    height: 960,
  },
  customCulture: {
    src: customCulture,
    alt: "A moment from a Pahadi Bakra custom journey",
    ...square,
  },
  customComfort: {
    src: customComfort,
    alt: "Camp arrangements on a Pahadi Bakra expedition",
    ...square,
  },
  customSupport: {
    src: customSupport,
    alt: "Mountain expedition support with Pahadi Bakra",
    ...square,
  },
  customGallery1: {
    src: customGallery1,
    alt: "Custom Himalayan journey — photograph 1",
    ...square,
  },
  customGallery2: {
    src: customGallery2,
    alt: "Custom Himalayan journey — photograph 2",
    ...square,
  },
  customGallery3: {
    src: customGallery3,
    alt: "Custom Himalayan journey — photograph 3",
    ...square,
  },
  customGallery4: {
    src: customGallery4,
    alt: "Custom Himalayan journey — photograph 4",
    ...square,
  },
  customGallery5: {
    src: customGallery5,
    alt: "Custom Himalayan journey — photograph 5",
    ...square,
  },
  customGallery6: {
    src: customGallery6,
    alt: "Custom Himalayan journey — photograph 6",
    ...square,
  },
  customGallery7: {
    src: customGallery7,
    alt: "Custom Himalayan journey — photograph 7",
    ...square,
  },
  customGallery8: {
    src: customGallery8,
    alt: "Custom Himalayan journey — photograph 8",
    ...square,
  },
  customGallery9: {
    src: customGallery9,
    alt: "Custom Himalayan journey — photograph 9",
    ...square,
  },
  customGallery10: {
    src: customGallery10,
    alt: "Custom Himalayan journey — photograph 10",
    ...square,
  },
  customGallery11: {
    src: customGallery11,
    alt: "Custom Himalayan journey — photograph 11",
    ...square,
  },
  customGallery12: {
    src: customGallery12,
    alt: "Custom Himalayan journey — photograph 12",
    ...square,
  },
  customGallery13: {
    src: customGallery13,
    alt: "Custom Himalayan journey — photograph 13",
    ...square,
  },
  hero: {
    src: chhattisgarh,
    srcSet: `${chhattisgarhMobileSmall} 480w, ${chhattisgarhMobile} 800w, ${chhattisgarh} 1600w`,
    sizes: "100vw",
    alt: "Snow-covered Himalayan summit rising above a shadowed valley under a deep blue sky",
    width: 1600,
    height: 1067,
  },
  climbs: {
    src: climber,
    srcSet: `${climberSmall} 480w, ${climber} 800w`,
    sizes: "(max-width: 700px) 85vw, 35vw",
    alt: "An alpinist standing on a rocky, snow-dusted Himalayan ridge against the sun",
    ...square,
  },
  treks: {
    src: miyar,
    srcSet: `${miyarSmall} 480w, ${miyar} 800w`,
    sizes: "(max-width: 700px) 85vw, 35vw",
    alt: "Alpine meadows and granite peaks of the Miyar Valley in Lahaul",
    ...square,
  },
  custom: {
    src: custom,
    srcSet: `${customSmall} 480w, ${custom} 800w`,
    sizes: "(max-width: 700px) 100vw, 50vw",
    alt: "A glacial lake beneath sharp rock peaks in the Indian Himalaya",
    ...square,
  },
  snow: {
    src: snow,
    alt: "A pyramid-shaped snow peak emerging from clouds above a glacier",
    ...square,
  },
  field: {
    src: chhattisgarh,
    srcSet: `${chhattisgarhMobileSmall} 480w, ${chhattisgarhMobile} 800w, ${chhattisgarh} 1600w`,
    sizes: "(max-width: 800px) 100vw, 50vw",
    alt: "High Himalayan terrain explored by the Pahadi Bakra field team",
    width: 1600,
    height: 1067,
  },
  jagatsukh: {
    src: jagatsukh,
    srcSet: `${jagatsukhSmall} 480w, ${jagatsukh} 800w`,
    sizes: "(max-width: 700px) 85vw, 35vw",
    alt: "Climbers on the glaciated slopes of Jagatsukh above the Duhangan basin",
    ...square,
  },
  norbu: { src: norbu, alt: "Norbu Peak above the Duhangan glacier", ...square },
  consolation: {
    src: consolation,
    alt: "Steep snow terrain on Consolation Peak near Deo Tibba",
    ...square,
  },
  kangyatse: {
    src: kangyatse,
    alt: "Kang Yatse II and Dzo Jongo East in the Markha region of Ladakh",
    ...square,
  },
  mentok: {
    src: mentok,
    srcSet: `${mentokSmall} 480w, ${mentok} 800w`,
    sizes: "(max-width: 700px) 85vw, 35vw",
    alt: "The Mentok Kangri ridge above Tso Moriri in Ladakh",
    ...square,
  },
  miyar: {
    src: miyar,
    srcSet: `${miyarSmall} 480w, ${miyar} 800w`,
    sizes: "(max-width: 700px) 85vw, 35vw",
    alt: "Tawa glacier and the inner Miyar Valley in Lahaul",
    ...square,
  },
  rumtse: {
    src: rumtse,
    alt: "High-altitude Changthang plateau on the Rumtse to Tso Moriri traverse",
    ...square,
  },
  swapnil: {
    src: swapnil,
    alt: "Swapnil Rachelwar (Neel), founder and alpine and rock guide",
    ...portrait,
  },
  toti: { src: toti, alt: "Toti Vales, IFMGA / UIAGM mountain guide", ...portrait },
  rahul: { src: rahul, alt: "Rahul Ogra, expedition leader and naturalist", ...portrait },
  harsh: { src: harsh, alt: "Harsh Thakur, ski and alpine guide from Jagatsukh", ...portrait },
  inayat: { src: inayat, alt: "Inayat, rock and alpine guide from Kashmir", ...portrait },
  ravi: { src: ravi, alt: "Ravi Singh, rock guide at the Deshdekha Climbing Sector", ...portrait },
  deepak: { src: deepak, alt: "Deepak Thakur, logistics manager", ...portrait },
  logo: {
    src: logo,
    srcSet: `${logoSmall} 120w, ${logo} 200w`,
    sizes: "68px",
    alt: "Pahadi Bakra emblem",
    width: 200,
    height: 200,
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;

import type { ImageInput } from "@/types";

/** Resolves either a bundled image key or an uploaded media object to something an <img> can use. */
export function assetFor(input: ImageInput): ImageAsset {
  if (typeof input === "string") return imageFor(input);
  return {
    src: input.url,
    alt: input.alt,
    width: input.width ?? 1600,
    height: input.height ?? 1000,
    sizes: "100vw",
  } as ImageAsset;
}

export function imageFor(key: string): ImageAsset {
  const lookup: Record<string, ImageAsset> = images;
  return lookup[key] ?? images.hero;
}

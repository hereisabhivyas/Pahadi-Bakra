import type { ImageKey } from "@/data/images";

interface CustomJourneyContent {
  title: string;
  intro: string[];
  paragraphs: string[];
  sections: { title: string; paragraphs: string[]; image: ImageKey }[];
  gallery: ImageKey[];
  ctaTitle: string;
  ctaButton: string;
  ctaHref: string;
}

export const customJourneys: CustomJourneyContent = {
  title: "Custom Expeditions & Journeys",
  intro: [
    "Built around you. Not around fixed itineraries.",
    "Custom Designed tours are all about you. It is your life style, It is your vacation, It is your time, It is your desired destination, Its all about your choice and Preference. Our experience and resources are dedicated to meet your unique needs and Carve out an perfect experience.",
  ],
  paragraphs: [
    "Do you have an idea for a climb, course, trek, or ski you don’t see here? Do you want to climb a particular mountain that’s off the beaten path? Want your own course for just you and friends? Is there a special guide you want to travel with. Do you dream of taking a private group of friends and family on an trek or climb? Would you like to raise money for a good cause? Are you in charge of the team building budget at work and want to offer up something different.",
    "We offer the offbeat city tours, wildlife photography, trekking & climbing expeditions, we possibly cannot list the endless opportunities that are possible in our World. Key to successfully customizing a tour depends on information you provide us. Tell us in as much in detail as possible about your objectives, season, duration(in number of days, if you have any itinerary in mind), type of support required and any other services you may need.",
    "Director Swapnil & Pahadi Bakra’s staff is highly experienced and has been organizing and leads expeditions, treks and cultural tours (art, architecture or history focused), Jeep safaries, Motorbike tours for decades. We are always thrilled to organize private expedition from our listed trips on website",
    "or work with you individually for a handmade journey to Indian Himalayas and central part of India. Please contact us to discuss and organize a program to your liking.",
  ],
  sections: [
    {
      title: "Beyond Adventure",
      paragraphs: [
        "What we build is not limited to movement in the mountains. Each journey carries the depth of the region it moves through—its people, culture, and way of life.",
        "Our teams have spent years working and traveling across these landscapes, not just guiding through them. This brings a deeper understanding of local customs, traditions, and natural systems—whether it’s the way communities live, the seasonal rhythms of a place, or the flora and fauna that shape the terrain.",
        "The result is not a surface-level experience, but something more immersive and grounded—where the journey extends beyond the route and into the environment it belongs to.",
      ],
      image: "customCulture",
    },
    {
      title: "Add-ons & Comfort Options",
      paragraphs: [
        "For those who want to shape their experience further, we offer a range of add-ons and comfort upgrades across our custom journeys.",
        "This can include enhanced accommodation, additional support on the trail, or small adjustments that make the overall experience more comfortable without changing its core nature. Whether it’s a fully supported journey or selective upgrades along the way, the structure can be adapted to match your preference.",
        "These additions are not about excess, but about making the journey work better for you—while still staying true to the environment and the experience itself.",
      ],
      image: "customComfort",
    },
    {
      title: "All-Inclusive to Selective Support",
      paragraphs: [
        "Our expeditions and journeys are designed to cover everything that matters, so you’re not dealing with constant add-ons or hidden costs along the way. From arrival to the end of the trip, most logistics, support, and ground arrangements are taken care of, allowing you to stay focused on the experience rather than the details.",
        "At the same time, we understand that not everyone needs a full-service setup. The level of support can be adjusted based on your objective. This could mean full expedition support, or something more specific—like logistics handling, base camp setup, or partial assistance for independent teams. The structure is flexible, but always clear. You know what’s included, what’s not, and how the system is built around your needs.",
      ],
      image: "customSupport",
    },
  ],
  gallery: [
    "customGallery1",
    "customGallery2",
    "customGallery3",
    "customGallery4",
    "customGallery5",
    "customGallery6",
    "customGallery7",
    "customGallery8",
    "customGallery9",
    "customGallery10",
    "customGallery11",
    "customGallery12",
    "customGallery13",
  ],
  ctaTitle: "If you have an idea, we’re here to shape it with you.",
  ctaButton: "Ready! Book Now",
  ctaHref: "mailto:info@pahadibakra.com",
};

import { useSuspenseQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/api";

/** Site-wide settings (contact details, social links, hours). Loaded in the root route, so always ready. */
export function useSettings() {
  return useSuspenseQuery(settingsQuery).data;
}

export function useWhatsappUrl() {
  const { whatsapp } = useSettings();
  return (message = "Hello Pahadi Bakra! I would like to plan a mountain journey.") =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
}

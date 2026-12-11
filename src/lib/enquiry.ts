import { z } from "zod";

const controlCharacters = new RegExp(String.raw`[\u0000-\u001f\u007f]`, "g");

const clean = (value: string) => value.trim().replace(controlCharacters, "");
export const enquirySchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name.")
    .max(60)
    .regex(/^[\p{L}\p{M} .’'-]+$/u, "Please use letters for your name.")
    .transform(clean),
  lastName: z
    .string()
    .trim()
    .min(1, "Please enter your last name.")
    .max(60)
    .regex(/^[\p{L}\p{M} .’'-]+$/u, "Please use letters for your name.")
    .transform(clean),
  email: z.string().trim().email("Please enter a valid email.").max(254),
  country: z.string().min(2, "Please select your country.").max(80),
  regarding: z.enum(["Expedition Enquiry", "Project Tie-Up or Collaboration", "General Enquiry"]),
  trip: z.string().max(100).optional(),
  preferredDates: z.string().max(100).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(4000, "Please keep your message under 4,000 characters.")
    .transform(clean),
  consent: z.boolean().refine((v) => v, "Please agree to the privacy policy."),
  website: z.string().max(0, "Unable to submit this enquiry.").optional(),
});
export const MIN_SUBMIT_MS = 3000;
export const SUBMIT_COOLDOWN_MS = 30000;
export function canSubmit(startedAt: number, lastSubmit: number, now: number): boolean {
  return (
    now - startedAt >= MIN_SUBMIT_MS && (lastSubmit === 0 || now - lastSubmit >= SUBMIT_COOLDOWN_MS)
  );
}

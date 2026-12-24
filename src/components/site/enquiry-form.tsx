import { useWhatsappUrl } from "@/hooks/use-settings";
import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LoaderCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enquirySchema, canSubmit } from "@/lib/enquiry";
import { submitEnquiry } from "@/api";
import { trips } from "@/data/trips";
import { copy } from "@/data/siteConfig";
import {} from "@/components/site-layout";
import type { Enquiry } from "@/types";
const countries = [
  "India",
  "Nepal",
  "Bhutan",
  "Bangladesh",
  "Sri Lanka",
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "New Zealand",
  "France",
  "Germany",
  "Spain",
  "Switzerland",
  "Italy",
  "Netherlands",
  "Austria",
  "Japan",
  "Singapore",
  "United Arab Emirates",
  "South Africa",
  "Other",
];
export function Captcha() {
  return import.meta.env["VITE_TURNSTILE_ENABLED"] === "true" ? (
    <p className="form-error">
      Online submission is unavailable until verification is connected. Please contact our team
      directly.
    </p>
  ) : null;
}
export function EnquiryForm({ trip = "", message = "" }: { trip?: string; message?: string }) {
  const wa = useWhatsappUrl();
  const startedAt = useRef(Date.now());
  const lastSubmit = useRef(0);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      country: "India",
      regarding: "Expedition Enquiry",
      trip,
      message,
      consent: false,
      website: "",
    },
  });
  const send = async (data: Enquiry) => {
    if (!canSubmit(startedAt.current, lastSubmit.current, Date.now())) {
      setNotice("Please wait a moment before submitting again.");
      return;
    }
    if (import.meta.env["VITE_TURNSTILE_ENABLED"] === "true") {
      setStatus("error");
      return;
    }
    lastSubmit.current = Date.now();
    setNotice("");
    try {
      const result = await submitEnquiry(data);
      if (!result.success) throw new Error("Not sent");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };
  if (status === "success")
    return (
      <div className="form-status success" role="status">
        <h3>Enquiry received.</h3>
        <p>{copy.contact.success}</p>
      </div>
    );
  return (
    <>
      <div aria-live="polite">
        {status === "error" && (
          <div className="form-status error">
            <h3>Let’s connect directly.</h3>
            <p>{copy.contact.error}</p>
            <Button asChild variant="outline" className="mt-4">
              <a
                href={wa(
                  `Hello Pahadi Bakra! ${trip ? `I am interested in ${trips.find((t) => t.slug === trip)?.name ?? trip}. ` : ""}${message}`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                Contact on WhatsApp
              </a>
            </Button>
          </div>
        )}
      </div>
      <form className="form-grid" onSubmit={handleSubmit(send)} noValidate>
        <div className="form-field">
          <label htmlFor="firstName">First name *</label>
          <input
            id="firstName"
            autoComplete="given-name"
            {...register("firstName")}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
          />
          {errors.firstName && (
            <span id="firstName-error" className="form-error">
              {errors.firstName.message}
            </span>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="lastName">Last name *</label>
          <input
            id="lastName"
            autoComplete="family-name"
            {...register("lastName")}
            aria-invalid={Boolean(errors.lastName)}
          />
          {errors.lastName && <span className="form-error">{errors.lastName.message}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="email">Email address *</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="country">Country *</label>
          <input
            id="country"
            list="countries"
            autoComplete="country-name"
            {...register("country")}
          />
          <datalist id="countries">
            {countries.map((c) => (
              <option value={c} key={c} />
            ))}
          </datalist>
          {errors.country && <span className="form-error">{errors.country.message}</span>}
        </div>
        <fieldset className="form-full">
          <legend className="form-label">Contacting regarding *</legend>
          <div className="radio-group">
            {["Expedition Enquiry", "Project Tie-Up or Collaboration", "General Enquiry"].map(
              (r) => (
                <label key={r}>
                  <input type="radio" value={r} {...register("regarding")} />
                  {r}
                </label>
              ),
            )}
          </div>
        </fieldset>
        <div className="form-field">
          <label htmlFor="trip">Trip (optional)</label>
          <select id="trip" {...register("trip")}>
            <option value="">Not decided yet</option>
            {trips.map((t) => (
              <option key={t.id} value={t.slug}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="dates">Preferred dates (optional)</label>
          <input id="dates" placeholder="e.g. June 2027" {...register("preferredDates")} />
        </div>
        <div className="form-field form-full">
          <label htmlFor="message">Your message *</label>
          <textarea
            id="message"
            maxLength={4000}
            placeholder="Your plans, experience and anything you’d like us to know…"
            {...register("message")}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && <span className="form-error">{errors.message.message}</span>}
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>
        <div className="form-full">
          <label className="consent">
            <input type="checkbox" {...register("consent")} />
            <span>
              I agree to the{" "}
              <Link to="/privacy-policy" className="underline">
                Privacy Policy
              </Link>{" "}
              and consent to being contacted about my enquiry.
            </span>
          </label>
          {errors.consent && <p className="form-error mt-2">{errors.consent.message}</p>}
        </div>
        <div className="form-full">
          <Captcha />
          {notice && (
            <p className="form-error mb-4" role="alert">
              {notice}
            </p>
          )}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <LoaderCircle className="animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send enquiry <ArrowUpRight />
              </>
            )}
          </Button>
        </div>
      </form>
    </>
  );
}

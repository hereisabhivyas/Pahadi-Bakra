import { describe, it, expect } from "vitest";
import { trips } from "@/data/trips";
import { cancellationRules } from "@/data/siteConfig";
import { enquirySchema, canSubmit } from "@/lib/enquiry";
import { shouldRevealNavigation } from "@/lib/navigation";
import { getTrips, submitEnquiry } from "@/api";
describe("Expedition business rules", () => {
  it("Jagatsukh is ₹89,200 per person", () =>
    expect(trips.find((t) => t.slug === "jagatsukh-1-2")?.price).toBe(89200));
  it("Jagatsukh is 11 days from Manali", () => {
    const t = trips.find((t) => t.slug === "jagatsukh-1-2");
    expect(t?.duration).toBe(11);
    expect(t?.startCity).toBe("Manali");
  });
  it("Jagatsukh itinerary contains 11 days with a reserve day", () => {
    const t = trips.find((t) => t.slug === "jagatsukh-1-2");
    expect(t?.itinerary?.length).toBe(11);
    expect(t?.itinerary?.find((d) => d.day === 8)?.title).toBe("Reserve day");
  });
  it("confirmation cancellation is 25%", () => expect(cancellationRules[0]?.percent).toBe(25));
  it("60–45 day cancellation is 30%", () => expect(cancellationRules[1]?.percent).toBe(30));
  it("44–30 day cancellation is 50%", () => expect(cancellationRules[2]?.percent).toBe(50));
  it("29–0 day cancellation is 100%", () => expect(cancellationRules[3]?.percent).toBe(100));
  it("Ladakh filtering includes cross-region expeditions", async () => {
    const result = await getTrips({ type: "trek", region: "Ladakh" });
    expect(result.map((t) => t.slug)).toEqual([
      "kang-la",
      "poat-la",
      "rumtse-to-korzok",
      "parang-la-spiti-to-rupshu",
    ]);
  });
  it("enquiries require valid email and consent", () => {
    const data = {
      firstName: "Test",
      lastName: "Partner",
      email: "bad",
      country: "India",
      regarding: "Expedition Enquiry",
      message: "I would like to enquire about a climb.",
      consent: true,
    };
    expect(enquirySchema.safeParse(data).success).toBe(false);
    expect(
      enquirySchema.safeParse({ ...data, email: "test@example.com", consent: false }).success,
    ).toBe(false);
    expect(enquirySchema.safeParse({ ...data, email: "test@example.com" }).success).toBe(true);
  });
  it("honeypot input is rejected", () => {
    expect(
      enquirySchema.safeParse({
        firstName: "Test",
        lastName: "Partner",
        email: "test@example.com",
        country: "India",
        regarding: "Expedition Enquiry",
        message: "I would like to enquire about a climb.",
        consent: true,
        website: "spam",
      }).success,
    ).toBe(false);
  });
  it("enquiries wait three seconds and have a thirty-second cooldown", () => {
    expect(canSubmit(1000, 0, 3999)).toBe(false);
    expect(canSubmit(1000, 0, 4000)).toBe(true);
    expect(canSubmit(1000, 4000, 33999)).toBe(false);
    expect(canSubmit(1000, 4000, 34000)).toBe(true);
  });
  it("an unconfigured enquiry delivery never pretends an enquiry was sent", async () => {
    await expect(
      submitEnquiry({
        firstName: "Test",
        lastName: "Partner",
        email: "test@example.com",
        country: "India",
        regarding: "General Enquiry",
        message: "I would like more information about your services.",
        consent: true,
      }),
    ).rejects.toThrow();
  });
  it("gentle upward scrolling does not reveal navigation", () =>
    expect(shouldRevealNavigation(30, 100)).toBe(false));
  it("a slow large upward scroll does not reveal navigation", () =>
    expect(shouldRevealNavigation(100, 500)).toBe(false));
  it("an intentional fast upward flick reveals navigation", () =>
    expect(shouldRevealNavigation(100, 70)).toBe(true));
});

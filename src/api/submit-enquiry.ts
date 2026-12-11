import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "@/lib/enquiry";
import type { Enquiry } from "@/types";

function getSmtpConfig() {
  const SMTP_HOST = process.env["SMTP_HOST"];
  const SMTP_USER = process.env["SMTP_USER"];
  const SMTP_PASSWORD = process.env["SMTP_PASSWORD"];
  const SMTP_FROM = process.env["SMTP_FROM"];
  const SMTP_TO = process.env["SMTP_TO"];
  const smtpPort = Number(process.env["SMTP_PORT"] ?? 587);

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !SMTP_FROM || !SMTP_TO) {
    throw new Error(
      "SMTP is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, and SMTP_TO.",
    );
  }

  if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    throw new Error("SMTP_PORT must be a valid port number.");
  }

  return {
    host: SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    from: SMTP_FROM,
    to: SMTP_TO,
  };
}

function createEmailText(enquiry: Enquiry): string {
  return [
    "New enquiry from Pahadi Bakra Adventure",
    "",
    `Name: ${enquiry.firstName} ${enquiry.lastName}`,
    `Email: ${enquiry.email}`,
    `Country: ${enquiry.country}`,
    `Regarding: ${enquiry.regarding}`,
    `Trip: ${enquiry.trip || "Not specified"}`,
    `Preferred dates: ${enquiry.preferredDates || "Not specified"}`,
    "",
    "Message:",
    enquiry.message,
  ].join("\n");
}

export const submitEnquiryByEmail = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data }) => {
    const config = getSmtpConfig();
    const { default: nodemailer } = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: config.auth,
    });

    await transporter.sendMail({
      from: config.from,
      to: config.to,
      replyTo: data.email,
      subject: `Website enquiry: ${data.regarding}`,
      text: createEmailText(data),
    });

    return { success: true };
  });

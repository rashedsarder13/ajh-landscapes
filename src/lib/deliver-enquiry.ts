import "server-only";

import { type Enquiry, serviceLabel } from "@/lib/enquiry";

export type DeliveryResult = "sent" | "not-configured" | "failed";

const TIMEOUT_MS = 10_000;

/**
 * Sends an enquiry to whichever destination is configured through environment
 * variables (see .env.example). Reports "sent" only when the destination
 * accepted it.
 */
export async function deliverEnquiry(enquiry: Enquiry): Promise<DeliveryResult> {
  const { CONTACT_WEBHOOK_URL, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } =
    process.env;

  try {
    if (RESEND_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL) {
      return await post(
        "https://api.resend.com/emails",
        {
          from: CONTACT_FROM_EMAIL,
          to: [CONTACT_TO_EMAIL],
          reply_to: enquiry.email,
          subject: `Quote request: ${serviceLabel(enquiry.service)} (${enquiry.postcode})`,
          text: formatEnquiry(enquiry),
        },
        { Authorization: `Bearer ${RESEND_API_KEY}` },
      );
    }

    if (CONTACT_WEBHOOK_URL) {
      return await post(CONTACT_WEBHOOK_URL, {
        ...enquiry,
        service: serviceLabel(enquiry.service),
      });
    }
  } catch (error) {
    console.error("Enquiry delivery failed:", error);
    return "failed";
  }

  return "not-configured";
}

async function post(
  url: string,
  body: unknown,
  headers: Record<string, string> = {},
): Promise<DeliveryResult> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    console.error(`Enquiry destination responded with ${response.status}`);
    return "failed";
  }
  return "sent";
}

function formatEnquiry(enquiry: Enquiry) {
  return [
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Email: ${enquiry.email}`,
    `Service: ${serviceLabel(enquiry.service)}`,
    `Postcode: ${enquiry.postcode}`,
    "",
    enquiry.description,
  ].join("\n");
}

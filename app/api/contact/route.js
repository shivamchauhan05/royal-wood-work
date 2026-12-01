import { contact } from "@/app/data/site";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const name = String(payload?.name ?? "").trim();
  const phone = String(payload?.phone ?? "").trim();
  const service = String(payload?.service ?? "").trim();
  const message = String(payload?.message ?? "").trim();

  if (!name || !phone || !service || !message) {
    return Response.json(
      { ok: false, error: "Please fill in all the fields and try again." },
      { status: 400 }
    );
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        ok: false,
        error:
          "Email service is not configured yet. Please call or WhatsApp us instead.",
      },
      { status: 500 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || contact.email;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || toEmail;
  const senderName = process.env.BREVO_SENDER_NAME || "Royal Wood Work Website";

  const htmlContent = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #2b1d13; line-height: 1.6;">
      <h2 style="margin: 0 0 16px; font-family: Georgia, serif;">New furniture enquiry</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5; background: #fbf7f0; font-weight: bold;">Name</td>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5; background: #fbf7f0; font-weight: bold;">Phone</td>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5;">${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5; background: #fbf7f0; font-weight: bold;">Service</td>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5;">${escapeHtml(service)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5; background: #fbf7f0; font-weight: bold; vertical-align: top;">Message</td>
          <td style="padding: 8px 12px; border: 1px solid #e5d7c5; white-space: pre-wrap;">${escapeHtml(message)}</td>
        </tr>
      </table>
      <p style="margin-top: 16px; color: #6b5647; font-size: 13px;">
        Sent from the Royal Wood Work website contact form.
      </p>
    </div>
  `;

  const textContent = [
    "New furniture enquiry",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    "",
    "Message:",
    message,
    "",
    "Sent from the Royal Wood Work website contact form.",
  ].join("\n");

  try {
    const response = await fetch(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: toEmail, name: "Royal Wood Work" }],
        subject: `New enquiry from ${name} - ${service}`,
        htmlContent,
        textContent,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Brevo send failed:", response.status, detail);

      return Response.json(
        {
          ok: false,
          error:
            "We could not send your enquiry right now. Please try again or call us.",
        },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);

    return Response.json(
      {
        ok: false,
        error:
          "We could not send your enquiry right now. Please try again or call us.",
      },
      { status: 500 }
    );
  }
}

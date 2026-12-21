import { Resend } from "resend";
import { NextResponse } from "next/server";
import { servicePricing, carePricing } from "../../../lib/servicePricing";

export const runtime = "nodejs";

const EMAIL = "hello@aetheraisolutions.in";
const plans = [...Object.values(servicePricing), ...Object.values(carePricing)];

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, char => entities[char] ?? char);
}

function invalid() {
  return NextResponse.json(
    { error: "Please provide valid contact details." },
    { status: 400 }
  );
}

function unavailable() {
  return NextResponse.json(
    { error: "Unable to send your enquiry right now." },
    { status: 502 }
  );
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is missing");
    return NextResponse.json(
      { error: "Email service is unavailable." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return invalid();
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) return invalid();
  const fields = body as Record<string, unknown>;
  function read(key: string) {
    const value = fields[key];
    return typeof value === "string" ? value.trim() : "";
  }

  const name = read("name");
  const email = read("email");
  const company = read("company");
  const service = read("service");
  const message = read("message");

  if (
    !name || name.length > 120 ||
    email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
    company.length > 150 ||
    !service || service.length > 150 ||
    !message || message.length > 10000 ||
    [name, email, company, service].some(value =>
      Array.from(value).some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)
    )
  ) return invalid();

  // The homepage sends the exact package at the top of the message.
  // Other forms can still submit just the original service category.
  const firstLine = message.split(/\r?\n/, 1)[0];
  const selected = plans.find(plan => firstLine === "Requested service: " + plan.name);
  const subject = "New Project Inquiry - " + (selected?.name ?? service);
  const details = [
    ["Name", name],
    ["Email", email],
    ["Company", company || "Not provided"],
    ["Service category", service],
  ];

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: `Aether AI <${EMAIL}>`,
      to: [EMAIL],
      replyTo: email,
      subject,
      text: [
        ...details.map(([label, value]) => label + ": " + value),
        "", "Project details", message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#222">
          <h2>New Project Inquiry</h2>
          ${details.map(([label, value]) =>
            `<p><strong>${label}:</strong> ${escapeHtml(value ?? "")}</p>`
          ).join("")}
          <hr />
          <h3>Project details</h3>
          <p>${escapeHtml(message).replace(/\r?\n/g, "<br />")}</p>
        </div>
      `,
    });

    if (error || !data?.id) {
      console.error("Contact email was not confirmed:", error?.name ?? "Missing message ID");
      return unavailable();
    }

    return NextResponse.json({ success: true, id: data.id }, { status: 200 });
  } catch {
    console.error("Contact email request failed");
    return unavailable();
  }
}

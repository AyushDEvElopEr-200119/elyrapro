import { after, NextResponse } from "next/server";
import { asLocale, tr } from "@/lib/i18n";
import { getEffectiveConfig, sendEmail } from "@/lib/server/email";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const escapeHtml = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * The website's Request a Demo and enquiry forms, as in the Hawyia project. Emails the owner
 * (template contact_form_notification) with every field, replies going straight to the visitor,
 * and sends the visitor a thank-you (contact_acknowledgement). Sent through Microsoft 365 SMTP.
 */
export async function POST(request: Request) {
  const body: Record<string, unknown> = await request.json().catch(() => ({}));
  const field = (name: string, max = 200) => (typeof body[name] === "string" ? (body[name] as string).trim().slice(0, max) : "");
  const lang = asLocale(field("lang"));
  const fail = (message: string, status: number) => NextResponse.json({ message: tr(lang, message) }, { status });

  const name = field("name");
  const email = field("email");
  // bots fill in hidden fields; people don't
  if (field("website") || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please check your details and try again.", 400);

  const rows = ([
    ["Name", name],
    ["Email", email],
    ["Company", field("company")],
    ["Country", field("country")],
    ["Phone / WhatsApp", field("phone")],
    ["Business type", field("business")],
    ["Needs", field("need")],
    ["Timeline", field("timeline")],
    ["Requirements", field("message", 4000)],
    ["Page", field("page")],
  ] as [string, string][]).filter(([, v]) => v);

  const detailsHtml = rows
    .map(([k, v]) => `<tr><td valign="top" style="color:#556070;white-space:nowrap"><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v).replace(/\n/g, "<br />")}</td></tr>`)
    .join("");
  const detailsText = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const isDemo = field("page").includes("request-demo");
  const kind = isDemo ? "New demo request" : "New website enquiry";
  const kindLower = isDemo ? "demo request" : "enquiry";

  const cfg = getEffectiveConfig();
  const team = await sendEmail({
    to: cfg.notifyEmails,
    replyTo: email,
    template: "contact_form_notification",
    variables: { name, email, company: field("company") || name, kind, kindLower, detailsHtml, detailsText },
  });
  if (!team.ok) {
    console.error("Contact enquiry not delivered:", JSON.stringify(Object.fromEntries(rows)));
    return fail("Something went wrong. Please try again, or email us directly.", 502);
  }

  // a courtesy; the enquiry itself has been delivered, so the visitor gets their answer now and the
  // thank-you email goes out right after the response (after() keeps the function alive for it)
  after(() => sendEmail({
    to: email,
    replyTo: cfg.senderEmail,
    template: "contact_acknowledgement",
    variables: { name, kindLower },
  }).then(() => undefined));
  return NextResponse.json({ ok: true });
}

// The website's email templates, in the same style as Hawyia's built-in templates, with Elyra branding.
// {{name}} is escaped in HTML; {{{name}}} inserts trusted HTML as is; subjects and text are plain.
import { company } from "@/lib/site";

/** Content-ID of the logo image attached inline to every email (see sendEmail). */
export const LOGO_CID = "elyra-logo";

export type Template ={ subject: string; html: string; text: string };

const escapeHtml = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lookup = (vars: Record<string, unknown>, name: string) => (vars[name] === undefined || vars[name] === null ? "" : String(vars[name]));

export function render(t: Template, vars: Record<string, unknown>) {
  const plain = (s: string) => s.replace(/\{\{\{?\s*([\w.]+)\s*\}?\}\}/g, (_, n) => lookup(vars, n));
  return {
    subject: plain(t.subject).replace(/[\r\n]+/g, " ").slice(0, 250),
    html: t.html
      .replace(/\{\{\{\s*([\w.]+)\s*\}\}\}/g, (_, n) => lookup(vars, n))
      .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, n) => escapeHtml(lookup(vars, n))),
    text: plain(t.text),
  };
}

const layout = (heading: string, body: string) => `<!doctype html>
<html><body style="margin:0;background:#f4f6fb;padding:24px 12px">
<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#0b1020;font-size:15px;line-height:1.6">
  <div style="background:#ffffff;padding:22px 28px 18px;border-bottom:4px solid #0b1638"><img src="cid:${LOGO_CID}" width="200" height="70" alt="Elyra Technologies" style="display:block;border:0;width:200px;height:70px" /></div>
  <div style="padding:28px">
    <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3">${heading}</h1>
${body}
  </div>
  <div style="padding:16px 28px;background:#f4f6fb;color:#556070;font-size:12px">Elyra Technologies · ${company.email}</div>
</div></body></html>`;

export const TEMPLATES = {
  /** To the owner, with every field of the form. Replies go to the visitor. */
  contact_form_notification: {
    subject: "{{kind}}: {{company}}",
    html: layout("{{kind}}", `    <p>A new {{kindLower}} arrived from the website. Reply to this email to answer {{name}} directly.</p>
    <table cellpadding="6" style="border-collapse:collapse;width:100%">{{{detailsHtml}}}</table>`),
    text: "{{kind}}\n\n{{detailsText}}",
  },
  /** To the visitor, after they submit the form. */
  contact_acknowledgement: {
    subject: "Thank you! We've received your details",
    html: layout("Thank you so much, {{name}}!", `    <p>Hi {{name}},</p>
    <p>Thank you so much for your {{kindLower}}. Your details have been <b>successfully received</b>, and our team will get back to you within the next 3 hours.</p>
    <p>If you'd like to add anything in the meantime, just reply to this email.</p>
    <p>Warm regards,<br />The Elyra Technologies team</p>`),
    text: "Hi {{name}},\n\nThank you so much for your {{kindLower}}. Your details have been successfully received, and our team will get back to you within the next 3 hours.\n\nIf you'd like to add anything in the meantime, just reply to this email.\n\nWarm regards,\nThe Elyra Technologies team",
  },
} satisfies Record<string, Template>;

export type TemplateKey = keyof typeof TEMPLATES;

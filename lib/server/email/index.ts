// The one way the site sends email, as in the Hawyia project:
//   await sendEmail({ to: "customer@example.com", template: "contact_acknowledgement", variables: { name: "Customer" } });
// It loads the configuration, renders the template and sends through Microsoft 365 (SMTP + OAuth 2.0).
// It never switches to another provider.
import { getEffectiveConfig } from "./config";
import { deliver, DeliveryError, type ConnectionStatus } from "./smtp";
import { render, TEMPLATES, type TemplateKey } from "./templates";

export type SendEmailInput = {
  to: string | string[];
  replyTo?: string;
  template: TemplateKey;
  variables?: Record<string, unknown>;
};

export type SendResult = { ok: true; messageId: string } | { ok: false; status: ConnectionStatus; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendEmail(input: SendEmailInput): Promise<SendResult> {
  const to = (Array.isArray(input.to) ? input.to : [input.to]).map((t) => t.trim()).filter(Boolean);
  if (!to.length || to.some((t) => !EMAIL.test(t))) return { ok: false, status: "Configuration Incomplete", error: "Invalid recipient address." };
  const { subject, html, text } = render(TEMPLATES[input.template], input.variables ?? {});
  try {
    const { messageId } = await deliver(getEffectiveConfig(), { to, subject, html, text, replyTo: input.replyTo });
    return { ok: true, messageId };
  } catch (error) {
    const d = error instanceof DeliveryError ? error : new DeliveryError("SMTP Connection Failed", (error as Error).message);
    console.error(`Email to ${to.join(", ")} failed: ${d.status}: ${d.message}${d.detail ? `\n${d.detail}` : ""}`);
    return { ok: false, status: d.status, error: d.message };
  }
}

export { emailConfigured, getEffectiveConfig } from "./config";
export { testConnection } from "./smtp";

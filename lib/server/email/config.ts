// Email settings, read from .env.local / Vercel — the same variables as the Hawyia project.
import { company } from "@/lib/site";

export type TestMode = { provider: "gmail"; user: string; pass: string; redirectTo: string[] };

/** Everything needed to send. Server-side only. */
export type EffectiveConfig = {
  provider: "microsoft365"; host: string; port: number; security: "STARTTLS" | "SSL/TLS"; authType: "oauth2";
  username: string; senderEmail: string; senderName: string; notifyEmails: string[]; enabled: boolean;
  tenantId: string; clientId: string; objectId: string; clientSecret: string;
  /** Temporary Gmail sending for local testing (EMAIL_TEST_MODE=gmail). */
  testMode: TestMode | null;
};

const env = (k: string) => process.env[k]?.trim() || "";

/**
 * Gmail test mode: on only when EMAIL_TEST_MODE=gmail is set explicitly, so the site never switches
 * provider on its own. GMAIL_TEST_TO (optional) redirects team notifications to the tester's inbox.
 */
function testModeFromEnvironment(): TestMode | null {
  if (env("EMAIL_TEST_MODE").toLowerCase() !== "gmail") return null;
  return {
    provider: "gmail",
    user: env("GMAIL_USER"),
    pass: env("GMAIL_APP_PASSWORD").replace(/\s+/g, ""), // Google shows it in groups of four
    redirectTo: env("GMAIL_TEST_TO").split(",").map((e) => e.trim()).filter(Boolean),
  };
}

const parseFrom = (from: string) => {
  const m = from.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].trim(), email: m[2].trim() } : { name: "", email: from.trim() };
};

export function getEffectiveConfig(): EffectiveConfig {
  const from = parseFrom(env("MAIL_FROM"));
  const notify = (env("DEMO_TEAM_EMAILS") || company.email).split(",").map((e) => e.trim()).filter(Boolean);
  const testMode = testModeFromEnvironment();
  return {
    provider: "microsoft365", host: env("SMTP_HOST") || "smtp.office365.com", port: Number(env("SMTP_PORT") || 587),
    security: env("SMTP_PORT") === "465" ? "SSL/TLS" : "STARTTLS", authType: "oauth2",
    username: env("SMTP_USER"), senderEmail: from.email || env("SMTP_USER"), senderName: from.name || "Elyra Technologies",
    notifyEmails: testMode?.redirectTo.length ? testMode.redirectTo : notify, enabled: env("EMAIL_DISABLED") !== "true",
    tenantId: env("MS_TENANT_ID"), clientId: env("MS_CLIENT_ID"), objectId: env("MS_OBJECT_ID"), clientSecret: env("MS_CLIENT_SECRET"),
    testMode,
  };
}

/** True when the site can send: Microsoft 365 keys set, or Gmail test mode on. Used to point the forms at /api/contact/. */
export const emailConfigured = () => {
  const c = getEffectiveConfig();
  if (!c.enabled) return false;
  if (c.testMode) return !!(c.testMode.user && c.testMode.pass);
  return !!(c.username && c.tenantId && c.clientId && c.clientSecret);
};

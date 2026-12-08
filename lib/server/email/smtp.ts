// Microsoft 365 SMTP (smtp.office365.com:587, STARTTLS) with OAuth 2.0 — as in the Hawyia project.
import nodemailer from "nodemailer";
import type { EffectiveConfig } from "./config";
import { getSmtpAccessToken, OAuthFailure } from "./oauth";

export type ConnectionStatus = "Connected" | "Authentication Failed" | "SMTP Connection Failed" | "Configuration Incomplete" | "Service Disabled";

export type OutgoingMessage = {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  /** Inline images the HTML shows with src="cid:<cid>". */
  inlineImages?: { cid: string; filename: string; content: Buffer; contentType: string }[];
};

/** A send that failed, with a status and a readable reason. */
export class DeliveryError extends Error {
  constructor(public status: ConnectionStatus, message: string, public detail?: string) { super(message); }
}

const REQUIRED: [keyof EffectiveConfig, string][] = [
  ["host", "SMTP host"], ["port", "SMTP port"], ["username", "SMTP username"], ["senderEmail", "Sender email"],
  ["tenantId", "Directory (tenant) ID"], ["clientId", "Application (client) ID"], ["clientSecret", "Client secret"],
];
export const missingFields = (cfg: EffectiveConfig) => REQUIRED.filter(([k]) => !cfg[k]).map(([, label]) => label);

/** What an Exchange admin must run when Microsoft accepts the app but Exchange refuses it (535 5.7.3). */
export const exchangeFix = (cfg: EffectiveConfig) => [
  "Connect-ExchangeOnline",
  `New-ServicePrincipal -AppId ${cfg.clientId || "<client-id>"} -ObjectId <enterprise-app-object-id>`,
  `Add-MailboxPermission -Identity "${cfg.username || "<mailbox>"}" -User <enterprise-app-object-id> -AccessRights FullAccess`,
  `Set-CASMailbox -Identity "${cfg.username || "<mailbox>"}" -SmtpClientAuthenticationDisabled $false`,
].join("\n");

const GMAIL = { host: "smtp.gmail.com", port: 465 };

function classify(error: unknown, cfg: EffectiveConfig): DeliveryError {
  if (error instanceof DeliveryError) return error;
  if (error instanceof OAuthFailure) return new DeliveryError("Authentication Failed", error.message);
  const e = error as { code?: string; responseCode?: number; response?: string; message?: string };
  if (cfg.testMode) {
    if (e.code === "EAUTH" || e.responseCode === 535 || e.responseCode === 534) {
      return new DeliveryError("Authentication Failed", `Gmail refused the sign-in for ${cfg.testMode.user}. Use a 16-character App password, not your normal Gmail password.`);
    }
    return new DeliveryError("SMTP Connection Failed", `Gmail test mode: ${(e.response || e.message || "unknown error").split("\n")[0]}`);
  }
  if (e.code === "EAUTH" || e.responseCode === 535) {
    return new DeliveryError(
      "Authentication Failed",
      `Microsoft issued a token, but Exchange refused to let the app send as ${cfg.username} (${(e.response || "535 5.7.3").split(" [")[0]}). An Exchange admin must register the app and allow SMTP AUTH for this mailbox.`,
      exchangeFix(cfg),
    );
  }
  if (e.responseCode === 550 || e.responseCode === 554) return new DeliveryError("Authentication Failed", `Exchange rejected the message: ${(e.response || e.message || "").split(" [")[0]}`);
  if (["ECONNECTION", "ETIMEDOUT", "ESOCKET", "EDNS", "ECONNREFUSED", "ENOTFOUND", "ETLS"].includes(e.code ?? "")) {
    return new DeliveryError("SMTP Connection Failed", `Couldn't connect to ${cfg.host}:${cfg.port} (${e.code}). Check the host, port and security setting.`);
  }
  return new DeliveryError("SMTP Connection Failed", (e.message || "Unknown SMTP error").split("\n")[0]);
}

const testMissing = (cfg: EffectiveConfig) =>
  cfg.testMode ? [!cfg.testMode.user && "GMAIL_USER", !cfg.testMode.pass && "GMAIL_APP_PASSWORD"].filter((x): x is string => !!x) : [];

async function transport(cfg: EffectiveConfig) {
  if (cfg.testMode) {
    const missing = testMissing(cfg);
    if (missing.length) throw new DeliveryError("Configuration Incomplete", `Gmail test mode is on but ${missing.join(" and ")} ${missing.length > 1 ? "are" : "is"} missing in .env.local.`);
    return nodemailer.createTransport({
      ...GMAIL, secure: true,
      connectionTimeout: 15_000, greetingTimeout: 15_000, socketTimeout: 30_000,
      auth: { user: cfg.testMode.user, pass: cfg.testMode.pass },
    });
  }
  const missing = missingFields(cfg);
  if (missing.length) throw new DeliveryError("Configuration Incomplete", `Missing: ${missing.join(", ")}.`);
  const { token, roles } = await getSmtpAccessToken(cfg);
  if (!roles.includes("SMTP.SendAsApp")) {
    throw new DeliveryError("Authentication Failed", "The app's token has no SMTP.SendAsApp permission. In Entra ID add Office 365 Exchange Online → Application permissions → SMTP.SendAsApp and grant admin consent.");
  }
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.security === "SSL/TLS",
    requireTLS: cfg.security === "STARTTLS",
    connectionTimeout: 15_000, greetingTimeout: 15_000, socketTimeout: 30_000,
    auth: { type: "OAuth2", user: cfg.username, accessToken: token },
  });
}

/** Real check: Microsoft token, then SMTP sign-in. Sends nothing. */
export async function testConnection(cfg: EffectiveConfig): Promise<{ status: ConnectionStatus; message: string; detail?: string }> {
  if (!cfg.enabled) return { status: "Service Disabled", message: "Email sending is switched off (EMAIL_DISABLED=true)." };
  try {
    const t = await transport(cfg);
    await t.verify();
    t.close();
    return { status: "Connected", message: cfg.testMode ? `Test mode: signed in to Gmail as ${cfg.testMode.user}.` : `Signed in to ${cfg.host}:${cfg.port} as ${cfg.username} with OAuth 2.0.` };
  } catch (error) {
    const d = classify(error, cfg);
    return { status: d.status, message: d.message, detail: d.detail };
  }
}

/** SMTP 4xx replies (e.g. Exchange's "430 4.2.0 mailbox logon failure") and dropped connections are temporary. */
const isTemporary = (error: unknown) => {
  const e = error as { responseCode?: number; code?: string };
  return (!!e.responseCode && e.responseCode >= 400 && e.responseCode < 500) || ["ECONNECTION", "ETIMEDOUT", "ESOCKET"].includes(e.code ?? "");
};
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Sends one message. Temporary failures are retried twice on the spot (after 1.5 s and 4 s), so a
 * passing Microsoft hiccup never reaches the visitor. Throws DeliveryError with a status and a readable reason.
 */
export async function deliver(cfg: EffectiveConfig, m: OutgoingMessage) {
  if (!cfg.enabled) throw new DeliveryError("Service Disabled", "Email sending is switched off (EMAIL_DISABLED=true).");
  const waits = [1500, 4000];
  for (let attempt = 0; ; attempt++) {
    try {
      return await sendOnce(cfg, m);
    } catch (error) {
      if (attempt >= waits.length || !isTemporary(error)) throw classify(error, cfg);
      console.warn(`Email send hit a temporary error, retrying (${attempt + 1}/${waits.length}):`, (error as Error).message?.split(";")[0]);
      await pause(waits[attempt]);
    }
  }
}

async function sendOnce(cfg: EffectiveConfig, m: OutgoingMessage) {
  const t = await transport(cfg);
  try {
    const info = await t.sendMail({
      // Gmail only sends as the signed-in account
      from: { name: cfg.testMode ? `${cfg.senderName} (test)` : cfg.senderName, address: cfg.testMode ? cfg.testMode.user : cfg.senderEmail },
      ...(cfg.testMode ? {} : { sender: cfg.username }),
      to: m.to,
      replyTo: m.replyTo,
      subject: m.subject,
      html: m.html,
      text: m.text,
      attachments: m.inlineImages?.map((i) => ({ ...i, contentDisposition: "inline" as const })),
    });
    return { messageId: info.messageId as string };
  } finally {
    t.close();
  }
}

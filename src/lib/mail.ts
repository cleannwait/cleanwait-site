import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/data/config";
import { escapeHtml } from "@/lib/tekst";

export function smtpKlaar(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function mailHtml(titel: string, alinea: string[]): string {
  const blokken = alinea
    .map(
      (regel) =>
        `<p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1a1a1a">${escapeHtml(regel)}</p>`,
    )
    .join("");
  return `<!doctype html><html lang="nl"><body style="margin:0;background:#f4f4f5;padding:24px">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-top:4px solid #2ee6b8;padding:28px">
      <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#148f84">${escapeHtml(site.naam)}</p>
      <h1 style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.3;color:#111111">${escapeHtml(titel)}</h1>
      ${blokken}
      <p style="margin:28px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#555555">${escapeHtml(site.naam)} · ${escapeHtml(site.stad)}<br>
      <a href="mailto:${site.email}" style="color:#148f84">${site.email}</a></p>
    </div>
  </body></html>`;
}

async function verstuur(input: {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<void> {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  await transport.sendMail({
    from: process.env.SMTP_FROM || `${site.naam} <${site.email}>`,
    to: input.to,
    replyTo: input.replyTo,
    subject: input.subject,
    text: input.text,
    html: input.html,
  });
}

export async function mailNaarKlantEnZaak(input: {
  naarKlant: string;
  onderwerpKlant: string;
  onderwerpZaak: string;
  regelsKlant: string[];
  regelsZaak: string[];
}): Promise<boolean> {
  if (!smtpKlaar()) return false;
  const tekstKlant = input.regelsKlant.join("\n\n");
  await verstuur({
    to: input.naarKlant,
    subject: input.onderwerpKlant,
    text: tekstKlant,
    html: mailHtml(input.onderwerpKlant, input.regelsKlant),
    replyTo: site.email,
  });
  if (input.naarKlant.toLowerCase() !== site.email.toLowerCase()) {
    await verstuur({
      to: site.email,
      subject: input.onderwerpZaak,
      text: input.regelsZaak.join("\n\n"),
      html: mailHtml(input.onderwerpZaak, input.regelsZaak),
      replyTo: input.naarKlant,
    });
  }
  return true;
}

export async function mailNaarZaak(input: {
  onderwerp: string;
  regels: string[];
  replyTo: string;
}): Promise<boolean> {
  if (!smtpKlaar()) return false;
  await verstuur({
    to: site.email,
    subject: input.onderwerp,
    text: input.regels.join("\n\n"),
    html: mailHtml(input.onderwerp, input.regels),
    replyTo: input.replyTo,
  });
  return true;
}

import "server-only";
import { JWT, OAuth2Client } from "google-auth-library";
import { agenda } from "@/data/config";

type ServiceAccount = {
  mode: "service";
  calendarId: string;
  email: string;
  key: string;
};

type OAuthAccount = {
  mode: "oauth";
  calendarId: string;
  clientId: string;
  clientSecret: string;
  refreshToken: string;
};

export type AgendaKoppeling = ServiceAccount | OAuthAccount;

export type BezetBlok = { start: string; end: string };

function sleutel(ruw: string): string {
  let waarde = ruw.trim();
  if (
    (waarde.startsWith('"') && waarde.endsWith('"')) ||
    (waarde.startsWith("'") && waarde.endsWith("'"))
  ) {
    waarde = waarde.slice(1, -1);
  }
  waarde = waarde.replace(/\\n/g, "\n");
  if (!waarde.endsWith("\n")) waarde += "\n";
  return waarde;
}

export function leesAgendaKoppeling(): AgendaKoppeling | null {
  const json = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  let email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  let key = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim() ?? "";
  let calendarId = process.env.GOOGLE_CALENDAR_ID?.trim() ?? "";

  if (json) {
    try {
      const parsed = JSON.parse(json) as { client_email?: string; private_key?: string };
      if (parsed.client_email && parsed.private_key) {
        email = parsed.client_email;
        key = parsed.private_key;
      }
    } catch (error) {
      console.error("GOOGLE_SERVICE_ACCOUNT_JSON is geen geldige JSON.", error);
    }
  }

  if (email && key && calendarId) {
    return { mode: "service", calendarId, email, key: sleutel(key) };
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN?.trim();
  if (clientId && clientSecret && refreshToken && calendarId) {
    return { mode: "oauth", calendarId, clientId, clientSecret, refreshToken };
  }

  return null;
}

async function tokenVan(koppeling: AgendaKoppeling): Promise<string> {
  if (koppeling.mode === "service") {
    const client = new JWT({
      email: koppeling.email,
      key: koppeling.key,
      scopes: ["https://www.googleapis.com/auth/calendar"],
    });
    const toegang = await client.getAccessToken();
    if (!toegang.token) throw new Error("Geen toegangstoken van Google.");
    return toegang.token;
  }

  const client = new OAuth2Client(koppeling.clientId, koppeling.clientSecret);
  client.setCredentials({ refresh_token: koppeling.refreshToken });
  const toegang = await client.getAccessToken();
  if (!toegang.token) throw new Error("Geen toegangstoken van Google.");
  return toegang.token;
}

async function google<T>(koppeling: AgendaKoppeling, url: string, init: RequestInit): Promise<T> {
  const token = await tokenVan(koppeling);
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const tekst = await response.text();
  if (!response.ok) {
    throw new Error(`Google Calendar ${response.status}: ${tekst.slice(0, 500)}`);
  }
  return tekst ? (JSON.parse(tekst) as T) : ({} as T);
}

export async function bezetteMomenten(
  koppeling: AgendaKoppeling,
  timeMin: string,
  timeMax: string,
): Promise<BezetBlok[]> {
  const data = await google<{
    calendars?: Record<string, { busy?: BezetBlok[]; errors?: { message?: string }[] }>;
  }>(koppeling, "https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    body: JSON.stringify({
      timeMin,
      timeMax,
      timeZone: agenda.tijdzone,
      items: [{ id: koppeling.calendarId }],
    }),
  });

  const agendaData = data.calendars?.[koppeling.calendarId];
  if (agendaData?.errors?.length) {
    throw new Error(agendaData.errors.map((item) => item.message ?? "agenda-fout").join(", "));
  }
  return agendaData?.busy ?? [];
}

export function overlapt(startIso: string, endIso: string, bezet: BezetBlok[]): boolean {
  const start = Date.parse(startIso);
  const end = Date.parse(endIso);
  return bezet.some((blok) => start < Date.parse(blok.end) && end > Date.parse(blok.start));
}

// Later: de agenda krijgt alleen een korte titel, bijvoorbeeld "Beurt 10:00".
// Naam, kenteken en wensen blijven op de site bij Medewerkers, niet in de agenda.
export async function maakAfspraak(
  koppeling: AgendaKoppeling,
  afspraak: { summary: string; description: string; start: string; end: string },
): Promise<string> {
  const data = await google<{ id?: string }>(
    koppeling,
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(koppeling.calendarId)}/events`,
    {
      method: "POST",
      body: JSON.stringify({
        summary: afspraak.summary,
        description: afspraak.description,
        start: { dateTime: afspraak.start, timeZone: agenda.tijdzone },
        end: { dateTime: afspraak.end, timeZone: agenda.tijdzone },
      }),
    },
  );
  return data.id ?? "";
}

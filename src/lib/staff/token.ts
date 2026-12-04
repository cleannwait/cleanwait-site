export const MEDEWERKER_COOKIE = "cw_medewerker";

type Lading = { naam: string; exp: number };

function bytesVanTekst(tekst: string): ArrayBuffer {
  const bron = new TextEncoder().encode(tekst);
  const kopie = new ArrayBuffer(bron.byteLength);
  new Uint8Array(kopie).set(bron);
  return kopie;
}

function tekstVanBytes(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes);
}

function base64url(invoer: ArrayBuffer | Uint8Array): string {
  const bytes = invoer instanceof Uint8Array ? invoer : new Uint8Array(invoer);
  let ruw = "";
  for (const byte of bytes) ruw += String.fromCharCode(byte);
  return btoa(ruw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function vanBase64url(waarde: string): Uint8Array {
  const basis = waarde.replace(/-/g, "+").replace(/_/g, "/");
  const gevuld = basis + "=".repeat((4 - (basis.length % 4)) % 4);
  const bin = atob(gevuld);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function handtekening(geheim: string, data: string): Promise<string> {
  const sleutel = await crypto.subtle.importKey("raw", bytesVanTekst(geheim), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const teken = await crypto.subtle.sign("HMAC", sleutel, bytesVanTekst(data));
  return base64url(new Uint8Array(teken));
}

function gelijk(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let verschil = 0;
  for (let i = 0; i < a.length; i++) verschil |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return verschil === 0;
}

export async function maakToken(naam: string, geheim: string, dagen = 14): Promise<string> {
  const lading: Lading = { naam, exp: Date.now() + dagen * 24 * 60 * 60 * 1000 };
  const body = base64url(bytesVanTekst(JSON.stringify(lading)));
  const teken = await handtekening(geheim, body);
  return `${body}.${teken}`;
}

export async function leesToken(token: string | undefined, geheim: string): Promise<Lading | null> {
  if (!token || !geheim) return null;
  const [body, teken] = token.split(".");
  if (!body || !teken) return null;
  const verwacht = await handtekening(geheim, body);
  if (!gelijk(teken, verwacht)) return null;
  try {
    const lading = JSON.parse(tekstVanBytes(vanBase64url(body))) as Lading;
    if (!lading.naam || typeof lading.exp !== "number" || lading.exp < Date.now()) return null;
    return lading;
  } catch {
    return null;
  }
}

/**
 * Eenmalig hulpmiddel voor methode 2 (OAuth) uit de README.
 * Methode 1 (serviceaccount) heeft dit script niet nodig.
 *
 * Gebruik:
 *   GOOGLE_CLIENT_ID="..." GOOGLE_CLIENT_SECRET="..." npm run google-token
 *
 * In Google Cloud moet de OAuth-client een "Web application" zijn,
 * met deze redirect-URI: http://127.0.0.1:53682/callback
 */

import http from "node:http";

const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
const port = 53682;
const redirect = `http://127.0.0.1:${port}/callback`;

if (!clientId || !clientSecret) {
  console.error("Zet eerst GOOGLE_CLIENT_ID en GOOGLE_CLIENT_SECRET in de terminal.");
  process.exit(1);
}

const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
auth.searchParams.set("client_id", clientId);
auth.searchParams.set("redirect_uri", redirect);
auth.searchParams.set("response_type", "code");
auth.searchParams.set("scope", "https://www.googleapis.com/auth/calendar");
auth.searchParams.set("access_type", "offline");
auth.searchParams.set("prompt", "consent");

console.log("Open deze link in je browser en log in met de agenda van Fresh Ride Lab:\n");
console.log(auth.toString());
console.log("\nWachten op de terugkoppeling…");

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", redirect);
  if (url.pathname !== "/callback") {
    res.statusCode = 404;
    res.end("Niet gevonden.");
    return;
  }
  const fout = url.searchParams.get("error");
  const code = url.searchParams.get("code");
  if (fout || !code) {
    res.end("Google gaf geen code terug. Kijk in het terminalvenster.");
    console.error("Geen code:", fout);
    server.close();
    process.exit(1);
  }

  const body = new URLSearchParams({
    code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirect,
    grant_type: "authorization_code",
  });
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const json = await tokenRes.json();
  res.end("Gelukt. Je kunt dit venster sluiten en teruggaan naar het terminalvenster.");
  if (!json.refresh_token) {
    console.error("Geen refresh-token. Antwoord van Google:", json);
    server.close();
    process.exit(1);
  }
  console.log("\nZet dit in Vercel als GOOGLE_REFRESH_TOKEN:\n");
  console.log(json.refresh_token);
  server.close();
});

server.listen(port, "127.0.0.1");

# Fresh Ride Lab — website

Dit is de website van **Fresh Ride Lab** (freshridelab.nl): een donkere pagina waarop klanten een pakket kunnen bekijken en een afspraak kunnen aanvragen.

Je hoeft niet te programmeren. Hieronder staat wat je zelf aanpast, hoe de site online komt, en hoe afspraken in je Google Agenda belanden.

De site werkt ook als je de agenda nog niet hebt gekoppeld. Bezoekers kunnen dan hun aanvraag via WhatsApp of e-mail sturen. Er verschijnt geen foutpagina.

## Doe dit eerst

1. Vul desgewenst je zakelijke WhatsApp-nummer in `src/data/config.ts` in (uitleg verderop). Zolang het voorbeeldnummer is ingesteld of het veld leeg is, opent de WhatsApp-knop een contactvenster met e-mail.
2. Zet de site online via Vercel (hoofdstuk 1).
3. Koppel het domein freshridelab.nl (hoofdstuk 2).
4. Koppel Google Agenda als je wilt dat een boeking meteen een afspraak wordt (hoofdstuk 3).
5. Zet de bevestigingsmail aan (hoofdstuk 4).
6. Vervang de voorbeeldfoto’s voordat je de site deelt op Instagram (hoofdstuk 5).

Elke keer dat je een bestand op GitHub opslaat, zet Vercel de site vanzelf opnieuw online. Dat duurt ongeveer een minuut.

---

## 1. De site online zetten (Vercel, gratis)

1. Ga naar [https://vercel.com](https://vercel.com) en kies **Continue with GitHub**. Log in met het GitHub-account dat deze site beheert.
2. Klik op **Add New…** en daarna op **Project**.
3. Zoek de repository **cleanwait-site** en klik op **Import**.
4. Laat de instellingen staan. Framework staat vanzelf op Next.js. Klik op **Deploy**.
5. Wacht tot de bouw klaar is. Vercel geeft een adres dat eindigt op `.vercel.app`. Dat is al een werkende site.

Je hoeft niets te installeren op je computer voor deze stap.

---

## 2. Het domein freshridelab.nl

Het domein staat bij TransIP. De website staat bij Vercel. Je koppelt ze met twee DNS-regels. **Laat de e-mailregels (MX) staan**, anders werkt info@freshridelab.nl niet meer.

### In Vercel

1. Open het project.
2. Ga naar **Settings** → **Domains**.
3. Vul `freshridelab.nl` in en klik op **Add**.
4. Voeg ook `www.freshridelab.nl` toe als Vercel dat voorstelt.
5. Zet `freshridelab.nl` als hoofddomein, zodat www daarnaartoe doorstuurt.
6. Vercel toont nu een lijst met DNS-regels. **Kopieer die waarden.** Verzin ze niet zelf. Ze kunnen per project iets verschillen.

Meestal zie je iets in deze vorm:

| Type | Naam | Waarde |
| --- | --- | --- |
| A | `@` | een IP-adres dat Vercel toont (vaak `76.76.21.21`, soms een ander adres zoals `216.198.79.1`) |
| CNAME | `www` | een adres dat eindigt op `.vercel-dns.com` of `.vercel-dns-017.com` |

Gebruik de regels van jouw scherm. Oude uitleg op internet noemt soms `cname.vercel-dns.com`. Dat is niet altijd meer de juiste waarde.

### Bij TransIP

1. Log in op [https://www.transip.nl](https://www.transip.nl).
2. Open je domein **freshridelab.nl** en ga naar het DNS-beheer (het heet soms **DNS** of **DNS-instellingen**).
3. Zoek de A-regel met naam `@` (dat is freshridelab.nl zelf). Zet de waarde op het IP-adres uit Vercel. Staat er nog geen A-regel, maak er dan een.
4. Maak of wijzig een CNAME-regel met naam `www`. De waarde is het adres dat Vercel bij www toont. Zet er geen `https://` voor.
5. Verwijder andere A- of CNAME-regels voor `@` en `www` die naar een oude website wijzen. **Verwijder geen MX-regels en geen TXT-regels die bij e-mail horen.**
6. Sla op. Het kan een paar minuten tot een paar uur duren.
7. Ga terug naar Vercel en klik op **Refresh** tot er **Valid Configuration** staat. Daarna regelt Vercel het hangslot (https) vanzelf.

---

## 3. Afspraken in Google Agenda

Zonder deze stap blijft de site werken. De bezoeker kiest dan een voorkeurstijd en stuurt die via WhatsApp of e-mail. Mét deze stap zet de site de afspraak zelf in jouw agenda en biedt hij geen bezette tijden aan.

Gebruik **methode 1**. Die is kopiëren en plakken. Methode 2 is alleen nodig als methode 1 niet lukt.

### Methode 1 — serviceaccount (aanbevolen)

Een serviceaccount is een robot-account van Google dat alleen jouw agenda mag beschrijven. Jij deelt je agenda met dat adres.

1. Ga naar [https://console.cloud.google.com](https://console.cloud.google.com) en log in met het Google-account waar de agenda van Fresh Ride Lab op staat.
2. Klik bovenin op de projectkiezer (naast “Google Cloud”). Klik op **Nieuw project**. Naam: `CleanWait`. Klik op **Maken**. Wacht even en controleer dat dit project geselecteerd is.
3. Open [de Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) en klik op **Inschakelen** (Enable).
4. Open [Serviceaccounts](https://console.cloud.google.com/iam-admin/serviceaccounts). Klik op **Serviceaccount maken**.
5. Naam: `cleanwait-agenda`. Klik door tot **Klaar**. De stappen “rechten” en “gebruikers” mag je overslaan.
6. Klik op het nieuwe serviceaccount. Open het tabblad **Sleutels**. Klik op **Sleutel toevoegen** → **Nieuwe sleutel** → **JSON** → **Maken**. Er wordt een bestand gedownload. Bewaar dat bestand voor jezelf. Stuur het niet door en zet het niet op GitHub.
7. Open het bestand met Kladblok (Windows) of Teksteditor (Mac). Het is een lap tekst.
8. Zoek `"client_email"`. Het adres erachter eindigt op `.iam.gserviceaccount.com`. Dat wordt de instelling `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
9. Zoek `"private_key"`. Kopieer de waarde **tussen de aanhalingstekens**, inclusief `BEGIN PRIVATE KEY` en `END PRIVATE KEY`. Laat de tekens `\n` staan. Dat wordt `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`.
10. Open [Google Agenda](https://calendar.google.com). Gebruik je gewone agenda, of maak een agenda met de naam Fresh Ride Lab.
11. Klik op het tandwiel → **Instellingen**. Klik links op de agenda. Zoek **Delen met specifieke mensen** (Share with specific people).
12. Voeg het adres uit stap 8 toe. Rechten: **Wijzigingen aanbrengen in afspraken** (Make changes to events). Sla op.
13. Op dezelfde pagina, onder **Agenda integreren** (Integrate calendar), kopieer je de **Agenda-ID**. Die lijkt vaak op je Gmail-adres. Dat wordt `GOOGLE_CALENDAR_ID`. Gebruik niet het woord `primary`.
14. Zet in de agenda ook een melding aan voor nieuwe afspraken (bij dezelfde instellingen, onder meldingen). Dan krijg je een seintje op je telefoon.

### De drie instellingen in Vercel zetten

1. Open het project in Vercel → **Settings** → **Environment Variables**.
2. Voeg deze drie toe. Kies bij elke regel de omgeving **Production** (en **Preview** als je dat wilt).

| Naam | Wat je plakt |
| --- | --- |
| `GOOGLE_CALENDAR_ID` | de agenda-ID uit stap 13 |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | het `client_email` uit stap 8 |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | de private key uit stap 9 |

3. Sla op.
4. Ga naar **Deployments**, open de laatste deployment en kies **Redeploy**. Zonder die stap kent de live site de nieuwe instellingen nog niet.

Lukt het plakken van de sleutel niet? Plak dan de **hele** inhoud van het JSON-bestand in één instelling met de naam `GOOGLE_SERVICE_ACCOUNT_JSON`. Je hebt dan nog wel `GOOGLE_CALENDAR_ID` nodig. De e-mail en de sleutel haalt de site zelf uit die tekst.

### Methode 2 — alleen als methode 1 niet lukt

Dit is lastiger. Vraag iemand die een terminalvenster kan openen, of sla deze methode over.

1. Maak in Google Cloud een **OAuth-client** van het type **Web application**.
2. Zet bij “Authorized redirect URIs” exact dit adres: `http://127.0.0.1:53682/callback`
3. Kopieer het client-ID en het clientgeheim.
4. Op een computer met Node.js geïnstalleerd, in de map van deze site:

```bash
GOOGLE_CLIENT_ID="plak-hier" GOOGLE_CLIENT_SECRET="plak-hier" npm run google-token
```

5. Open de link die het script print, log in met de agenda-account en geef toestemming.
6. Het script print `GOOGLE_REFRESH_TOKEN`. Zet in Vercel:

| Naam | Waarde |
| --- | --- |
| `GOOGLE_CLIENT_ID` | het client-ID |
| `GOOGLE_CLIENT_SECRET` | het clientgeheim |
| `GOOGLE_REFRESH_TOKEN` | de token uit het script |
| `GOOGLE_CALENDAR_ID` | de agenda-ID (vaak je Gmail-adres) |

7. Redeploy, net als bij methode 1.

---

## 4. Bevestigingsmail

Dit is los van de agenda. Zonder deze instellingen komt de afspraak wel in de agenda (als hoofdstuk 3 klaar is), maar krijgt de klant geen automatische mail. De site zegt dat dan eerlijk.

Gebruik de mailserver van het postvak `info@freshridelab.nl`.

### Als de mailbox bij TransIP staat

| Naam | Waarde |
| --- | --- |
| `SMTP_HOST` | `smtp.transip.email` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `info@freshridelab.nl` |
| `SMTP_PASS` | het wachtwoord van die mailbox |
| `SMTP_FROM` | `Fresh Ride Lab <info@freshridelab.nl>` |

### Als je Gmail gebruikt

1. Zet verificatie in twee stappen aan op het Google-account.
2. Ga naar [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) en maak een app-wachtwoord voor Mail. Je krijgt 16 tekens. Dat is niet je gewone wachtwoord.
3. Zet in Vercel:

| Naam | Waarde |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | het volledige Gmail-adres |
| `SMTP_PASS` | het app-wachtwoord |
| `SMTP_FROM` | `Fresh Ride Lab <hetzelfde-adres>` |

Daarna opnieuw **Redeploy**.

De klant krijgt een bevestiging. Jij krijgt een kopie op info@freshridelab.nl (of op `SMTP_USER` als dat het afzenderadres is en de klant een ander adres heeft).

---

## 5. Prijzen, tijden, WhatsApp en foto’s wijzigen

Alles hieronder wijzig je op GitHub, in de browser:

1. Open de repository op GitHub.
2. Klik door naar het bestand.
3. Klik rechtsboven op het potlood.
4. Verander alleen de tekst tussen de aanhalingstekens, tenzij hieronder iets anders staat.
5. Klik onderaan op **Commit changes**.
6. Wacht een minuut. Vercel publiceert de wijziging.

### WhatsApp-nummer

Bestand: `src/data/config.ts`

Zoek `whatsapp`. Zet het nummer zonder `+` en zonder spaties.

`06 12 34 56 78` wordt `31612345678` (de eerste 0 wordt 31).

### KvK en adres

In hetzelfde bestand:

- `kvk`: het KvK-nummer. In de footer staat nu `KvK: 42258932`.
- `straat` en `postcode`: leeg laten tot je een vast pand hebt. Daarna bijvoorbeeld `"Voorstraat 1"` en `"3311 AB"`.

### Openingstijden en lengte van een afspraak

Ook in `src/data/config.ts`, bij `agenda`.

- `1` is maandag, `7` is zondag.
- `null` betekent dicht.
- `"08:00"` en `"18:00"` zijn opening en sluiting, in 24-uursnotatie.
- `slotMinuten` is de standaard lengte van een afspraak in minuten. Een pakket kan een eigen lengte hebben.
- `startIntervalMinuten` bepaalt hoe ver aangeboden starttijden uit elkaar liggen. De volledige behandeling moet binnen de openingstijden en buiten bezette afspraken passen.
- `minUrenVooruit` is hoeveel uur van tevoren iemand nog mag boeken.
- `dagenVooruit` is hoe ver vooruit de planner open staat.

Met starttijden op hele uren kan een afspraak van 3 uur op een dag van 08:00 tot 20:00 om 08:00, 09:00, 10:00 enzovoort beginnen, tot en met 17:00. Starttijden die met een bezette afspraak overlappen worden geblokkeerd.

### Prijzen en pakketten

Bestand: `src/data/pakketten.ts`

Per pakket:

- `naam` — de naam op de site.
- `prijs` — precies zoals de bezoeker het ziet, bijvoorbeeld `"€140–195"` of `"€125–150"`.
- `prijsVan` — het laagste bedrag als getal, zonder euroteken. Bij €140–195 is dat `140`.
- `prijsSoort` — `"vast"` of `"richtprijs"`.
- `duurMinuten` — hoelang het moment in de agenda wordt geblokkeerd.
- `kort` — de zin onder de naam.
- `punten` — de opsomming. Elk punt tussen aanhalingstekens, met een komma ertussen.

De homepage, de boekingspagina en de zakelijke pagina lezen dit bestand. Je hoeft de prijs niet op meerdere plekken te zetten.

### Foto’s

De voorbeeldfoto’s staan in de map `public/fotos`. Er staat **PLACEHOLDER** op, zodat niemand denkt dat het echt werk is.

Snelste manier: vervang het bestand door een echte foto **met dezelfde naam**. Dan hoef je geen code te wijzigen.

| Bestand | Wat het is |
| --- | --- |
| `voor-exterieur.jpg` | links in de schuif, lak vóór |
| `na-exterieur.jpg` | rechts in de schuif, lak ná |
| `voor-interieur.jpg` | links, interieur vóór |
| `na-interieur.jpg` | rechts, interieur ná |
| `galerij-lak.jpg` | tegel in de galerij |
| `galerij-velg.jpg` | tegel in de galerij |
| `galerij-interieur.jpg` | tegel in de galerij |
| `galerij-koplamp.jpg` | tegel in de galerij |

Maak voor en na vanuit dezelfde hoek. Anders verspringt het beeld als iemand de schuif beweegt.

Een andere bestandsnaam mag ook. Pas dan het pad aan in `src/data/fotos.ts`. Bovenaan dat bestand staat dezelfde uitleg.

Het logo staat in `public/logo.jpg`. Header, footer en de homepage gebruiken dat bestand. Vervangen mag, houd de naam `logo.jpg`. Het deel-plaatje voor Instagram en WhatsApp is `public/og.jpg`. Het favicon is `src/app/icon.png`.

---

## 6. Alle instellingen (environment variables)

Zet ze in Vercel, niet in een bestand op GitHub. Lege instellingen mogen weg blijven. De site valt dan terug op WhatsApp en e-mail.

| Naam | Verplicht? | Waarvoor |
| --- | --- | --- |
| `GOOGLE_CALENDAR_ID` | voor de agenda | Agenda-ID uit Google Agenda |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | methode 1 | Het `client_email` uit het JSON-bestand |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | methode 1 | De `private_key` uit het JSON-bestand |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | alternatief | De hele JSON, in plaats van de twee regels hierboven |
| `GOOGLE_CLIENT_ID` | methode 2 | OAuth-client |
| `GOOGLE_CLIENT_SECRET` | methode 2 | OAuth-geheim |
| `GOOGLE_REFRESH_TOKEN` | methode 2 | Token uit `npm run google-token` |
| `SMTP_HOST` | voor e-mail | Server, bijvoorbeeld `smtp.transip.email` of `smtp.gmail.com` |
| `SMTP_PORT` | voor e-mail | `587` of `465` |
| `SMTP_SECURE` | soms | `true` bij poort 465, anders weglaten |
| `SMTP_USER` | voor e-mail | Het volledige mailadres |
| `SMTP_PASS` | voor e-mail | Wachtwoord of app-wachtwoord |
| `SMTP_FROM` | aan te raden | Bijvoorbeeld `Fresh Ride Lab <info@freshridelab.nl>` |

Het WhatsApp-nummer, de prijzen en de openingstijden zijn **geen** Vercel-instellingen. Die staan in de bestanden uit hoofdstuk 5.

---

## Medewerkers

Het team logt in op `/medewerkers`. Klanten zien die pagina niet.

Zonder de instellingen hieronder kun je niet inloggen. Zonder Redis blijft wat je invult niet bewaard op de live site.

1. Vercel → het project → **Settings** → **Environment Variables**.
2. Zet `STAFF_SECRET` (een lange willekeurige tekst), `STAFF_OWNER_NAME` en `STAFF_OWNER_PASSWORD`.
3. Voor later een extra medewerker: `STAFF_USERS` als JSON, bijvoorbeeld `[{"naam":"Sam","wachtwoord":"een-lang-wachtwoord"}]`.
4. **Storage** → **Create** → **Redis** (gratis). Koppel die aan dit project. Vercel zet dan zelf `KV_REST_API_URL` en `KV_REST_API_TOKEN`.
5. **Deployments** → **Redeploy**.

De publieke site bewaart een boeking, een bericht of een offerte pas in dit overzicht als Redis aan staat. Tot die tijd gaat een boeking naar Google Agenda of WhatsApp, en een formulier alleen naar de mail.

Later hoort in Apple of Google Agenda alleen een korte titel, bijvoorbeeld `Beurt 10:00`. De details blijven op de site.

## 7. Als iets niet werkt

- **De bezoeker moet de aanvraag zelf via WhatsApp sturen.** De agenda-instellingen ontbreken, of de agenda is niet gedeeld met het serviceaccount. Controleer hoofdstuk 3, vooral het delen in stap 11, en doe een redeploy.
- **De afspraak staat in de agenda, maar er komt geen mail.** De SMTP-instellingen ontbreken of het wachtwoord klopt niet. Bij Gmail moet het een app-wachtwoord zijn.
- **Vercel zegt Invalid Configuration bij het domein.** De DNS-regels wijken af van wat Vercel toont, of een oude A-regel staat er nog naast. MX-regels laat je staan. Wacht daarna even en klik op Refresh.
- **De site toont een bouw-fout.** Open in Vercel de mislukte deployment en lees de log. Meestal staat daar welke regel niet klopt. Een vergeten aanhalingsteken in `pakketten.ts` is de meest voorkomende.

---

## Lokaal bekijken (niet nodig om online te gaan)

Alleen als iemand de site op een computer wil proberen:

1. Installeer Node.js 20 of nieuwer van [https://nodejs.org](https://nodejs.org).
2. Open een terminal in deze map.
3. Typ `npm install` en daarna `npm run dev`.
4. Open [http://localhost:3000](http://localhost:3000).

`npm run build` controleert of de site bouwt zoals op Vercel.

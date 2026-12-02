import { site } from "@/data/config";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Privacy",
  beschrijving: "Welke gegevens Clean&Wait verwerkt als je een afspraak maakt of een bericht stuurt, en welke rechten je hebt.",
  pad: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="kicker">Privacy</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Privacyverklaring</h1>
      <p className="mt-4 text-silver">
        Clean&amp;Wait is een startend autodetailingbedrijf in {site.stad}. Het KvK-nummer volgt.
        Tot die tijd is {site.naam} in {site.stad} de verwerkingsverantwoordelijke. Vragen over je
        gegevens: <a className="text-paper underline decoration-brand" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2 className="mt-10 font-display text-2xl">Welke gegevens</h2>
      <p className="mt-3 text-silver">
        Als je een afspraak maakt, bewaren we je naam, telefoonnummer, e-mailadres, kenteken en het
        type voertuig, plus het gekozen pakket en het tijdstip. Bij een offerte komt daar de
        bedrijfsnaam, het type bedrijf en je bericht bij. Bij het contactformulier: naam, e-mail en bericht.
      </p>

      <h2 className="mt-10 font-display text-2xl">Waarom</h2>
      <p className="mt-3 text-silver">
        We gebruiken die gegevens om de afspraak te plannen, te bevestigen en contact met je op te
        nemen als er iets wijzigt. De grondslag is de overeenkomst die je met ons aangaat, of het
        verzoek dat je zelf stuurt. We verkopen geen gegevens en gebruiken ze niet voor advertenties.
      </p>

      <h2 className="mt-10 font-display text-2xl">Agenda en e-mail</h2>
      <p className="mt-3 text-silver">
        Een bevestigde afspraak komt in de Google Agenda van Clean&amp;Wait. Google verwerkt die
        gegevens volgens de voorwaarden van Google. Een bevestiging kan per e-mail gaan, via de
        mailprovider die we daarvoor instellen. Zolang die koppeling er nog niet is, vragen we je
        de aanvraag zelf via WhatsApp of e-mail te sturen. Dan verwerken we alleen wat je zelf stuurt.
      </p>

      <h2 className="mt-10 font-display text-2xl">Hoe lang</h2>
      <p className="mt-3 text-silver">
        We bewaren de gegevens zolang dat nodig is voor de afspraak, de factuur en een eventueel
        verschil van mening. Daarna wissen we ze of halen we de herleidbare details eruit. Je kunt
        eerder om verwijdering vragen.
      </p>

      <h2 className="mt-10 font-display text-2xl">WhatsApp</h2>
      <p className="mt-3 text-silver">
        Als je ons via WhatsApp appt, verwerkt Meta (WhatsApp) dat gesprek volgens hun eigen
        privacyregels. Wij zien de berichten die je naar ons nummer stuurt.
      </p>

      <h2 className="mt-10 font-display text-2xl">Cookies</h2>
      <p className="mt-3 text-silver">
        Deze site zet geen trackingcookies en gebruikt geen advertentie- of analysetools. De
        lettertypen worden door de site zelf geladen. Er gaat daarvoor geen verzoek naar Google vanaf jouw browser.
      </p>

      <h2 className="mt-10 font-display text-2xl">Jouw rechten</h2>
      <p className="mt-3 text-silver">
        Je kunt vragen om inzage, correctie of verwijdering van je gegevens, en bezwaar maken tegen
        het gebruik. Mail {site.email}. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.
      </p>

      <p className="mt-10 text-sm text-mute">Deze tekst hoort bij cleanwait.nl. Laatste versie: december 2026.</p>
    </article>
  );
}

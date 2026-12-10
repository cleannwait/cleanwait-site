import Link from "next/link";
import { Contact } from "@/components/Contact";
import { openingsregels, site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";
import { paginaMeta } from "@/lib/seo";

export const metadata = paginaMeta({
  titel: "Contact",
  beschrijving: `Mail ${site.email} of boek een beurt. Clean&Wait, ${site.stad}.`,
  pad: "/contact",
});

export default function ContactPage() {
  const appLink = whatsappUrl("Hoi Clean&Wait, ik heb een vraag.");
  return (
    <>
      <div className="relative overflow-hidden border-b border-line/10">
        <img src="/logo.jpg" alt="" className="pointer-events-none absolute -right-10 top-0 w-48 rounded-2xl opacity-[0.14]" />
        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <p className="kicker">Contact</p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl">Zeg het maar</h1>
          <ul className="mt-6 space-y-2 text-silver">
            <li>
              <a className="text-paper underline decoration-brand underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            {appLink && (
              <li>
                <a
                  className="text-paper underline decoration-brand underline-offset-4"
                  href={appLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Appen via WhatsApp
                </a>
              </li>
            )}
            <li>{site.stad}</li>
            {openingsregels().map((regel) => (
              <li key={regel.dagen} className="capitalize">
                {regel.dagen} {regel.uren}
              </li>
            ))}
            <li>KvK: {site.kvk}</li>
          </ul>
          <Link href="/boeken" className="knop mt-6 min-h-12">
            Boek nu
          </Link>
        </div>
      </div>
      <Contact />
    </>
  );
}

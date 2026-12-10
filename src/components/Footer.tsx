import Image from "next/image";
import Link from "next/link";
import { openingsregels, site } from "@/data/config";
import { menu } from "@/data/menu";
import { whatsappUrl } from "@/lib/tekst";

export function Footer() {
  const appLink = whatsappUrl("Hoi Clean&Wait, ik heb een vraag.");
  const jaar = new Date().getFullYear();
  return (
    <footer className="donkere-balk border-t border-brand/40 bg-ink pb-28 sm:pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image src="/logo.jpg" alt="Clean&Wait" width={320} height={320} className="h-36 w-36 rounded-4xl object-cover" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver">
            Autodetailing voor auto&apos;s in {site.stad}.
          </p>
        </div>
        <div>
          <p className="kicker">Pagina&apos;s</p>
          <ul className="mt-4 space-y-2 text-sm text-silver">
            {menu.map((link) => (
              <li key={link.href}><Link href={link.href} className="hover:text-paper">{link.label}</Link></li>
            ))}
            <li><Link href="/boeken" className="hover:text-paper">Boek nu</Link></li>
            <li><Link href="/privacy" className="hover:text-paper">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <p className="kicker">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-silver">
            <li><a className="hover:text-paper" href={`mailto:${site.email}`}>{site.email}</a></li>
            {appLink && (
              <li>
                <a className="hover:text-paper" href={appLink} target="_blank" rel="noopener noreferrer">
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
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-line/10 px-5 py-6 text-xs text-mute sm:flex-row sm:justify-between sm:px-8">
        <p>© {jaar} Clean&Wait</p>
        <p>{site.domein}</p>
      </div>
    </footer>
  );
}

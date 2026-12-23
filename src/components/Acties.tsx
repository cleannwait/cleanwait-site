import Link from "next/link";
import { site } from "@/data/config";
import { whatsappUrl } from "@/lib/tekst";

export function Acties({ bericht = "Hoi Fresh Ride Lab, ik wil graag een afspraak maken." }: { bericht?: string }) {
  const appLink = whatsappUrl(bericht);
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/boeken" className="knop min-h-12 w-full sm:w-auto">
        Boek nu
      </Link>
      {appLink && (
        <a
          href={appLink}
          className="knop-lijn min-h-12 w-full sm:w-auto"
          target="_blank"
          rel="noopener noreferrer"
        >
          Appen via WhatsApp
        </a>
      )}
      <a href={`mailto:${site.email}`} className="knop-lijn min-h-12 w-full sm:w-auto">
        Mail ons
      </a>
    </div>
  );
}

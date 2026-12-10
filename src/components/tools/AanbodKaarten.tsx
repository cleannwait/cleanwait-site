import Link from "next/link";
import { getPakket, prijsSoortLabel, type Pakket } from "@/data/pakketten";
import { duurLabel } from "@/lib/duur";
import { mailtoUrl, whatsappUrl } from "@/lib/tekst";

export function uniek(ids: string[]): string[] {
  return [...new Set(ids)];
}

export function AanbodKaarten({
  ids,
  toonPrijs = true,
}: {
  ids: string[];
  toonPrijs?: boolean;
}) {
  const items = uniek(ids)
    .map((id) => getPakket(id))
    .filter((item): item is Pakket => Boolean(item));

  if (items.length === 0) return null;

  return (
    <div className={`mt-6 grid gap-4 ${items.length > 1 ? "lg:grid-cols-2" : ""}`}>
      {items.map((item, index) => {
        const advies = index === 0;
        return (
          <article
            key={item.id}
            id={`advies-${item.id}`}
            className={`glas flex flex-col p-5 ${advies ? "border-brand shadow-[0_0_28px_rgba(225,6,19,0.45)]" : ""}`}
          >
            <p className={advies ? "kicker" : "text-xs uppercase tracking-[0.2em] text-mute"}>
              {advies ? "Advies" : "Erop of erbij"}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight">{item.naam}</h3>
            {toonPrijs && (
              <p className={`mt-3 font-display text-3xl ${advies ? "neon-tekst text-brand-text" : "text-paper"}`}>{item.prijs}</p>
            )}
            <p className="mt-2 text-sm text-mute">
              {!toonPrijs
                ? item.voor
                : item.prijsSoort === "aanvraag"
                  ? "Het bedrag hoor je voor we beginnen."
                  : `${prijsSoortLabel(item)}${item.duurMinuten > 0 ? ` · ${duurLabel(item.duurMinuten)}` : ""}`}
            </p>
            <p className="mt-3 text-silver">{item.kort}</p>
            <ul className="mt-4 space-y-2 text-sm text-silver">
              {item.punten.map((punt) => (
                <li key={punt}>{punt}</li>
              ))}
            </ul>
            {toonPrijs && item.boekbaar ? (
              <Link href={`/boeken?pakket=${item.id}`} className="knop mt-5 min-h-12 max-sm:w-[calc(100%-3.5rem)]">
                Boek nu
              </Link>
            ) : toonPrijs ? (
              <a
                className="knop-lijn mt-5 min-h-12 max-sm:w-[calc(100%-3.5rem)]"
                href={whatsappUrl(`Hoi Clean&Wait, wat kost ${item.naam}?`) ?? mailtoUrl("Prijs aanvragen", `Hoi Clean&Wait, wat kost ${item.naam}?`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Vraag de prijs
              </a>
            ) : (
              <Link href={`/pakketten#${item.id}`} className="knop-lijn mt-5 min-h-12 max-sm:w-[calc(100%-3.5rem)]">
                Bekijk de beurt
              </Link>
            )}
          </article>
        );
      })}
    </div>
  );
}

export function OpnieuwKnop({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="knop-lijn min-h-12" onClick={onClick}>
      Opnieuw
    </button>
  );
}

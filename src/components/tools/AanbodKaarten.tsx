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
  alsAanvulling = false,
}: {
  ids: string[];
  toonPrijs?: boolean;
  alsAanvulling?: boolean;
}) {
  const items = uniek(ids)
    .map((id) => getPakket(id))
    .filter((item): item is Pakket => Boolean(item));

  if (items.length === 0) return null;

  return (
    <div className={`mt-6 grid gap-4 ${items.length > 1 ? "lg:grid-cols-2" : ""}`}>
      {items.map((item, index) => {
        const advies = !alsAanvulling && index === 0;
        const prijsLink = whatsappUrl(`Hoi Fresh Ride Lab, wat kost ${item.naam}?`) ?? mailtoUrl("Prijs aanvragen", `Hoi Fresh Ride Lab, wat kost ${item.naam}?`);
        return (
          <article
            key={item.id}
            id={`advies-${item.id}`}
            className={`glas flex flex-col p-5 ${advies ? "border-brand shadow-[0_0_28px_rgba(46,230,184,0.45)]" : ""}`}
          >
            <p className={advies ? "kicker" : "text-xs font-semibold uppercase tracking-[0.16em] text-mute"}>
              {advies ? "Advies" : "Aanvulling"}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">{item.naam}</h3>
            {toonPrijs && (
              <p className={`mt-3 font-display text-3xl ${advies ? "neon-tekst text-brand-text" : "text-paper"}`}>{item.prijs}</p>
            )}
            <p className="mt-2 text-sm text-mute">
              {!toonPrijs
                ? "Prijs in het voorstel. Niet het bedrag van de pakketpagina."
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
            <div className="mt-5 flex flex-col gap-3">
              {toonPrijs && item.boekbaar ? (
                <Link href={`/boeken?pakket=${item.id}`} className="knop min-h-12">
                  Boek nu
                </Link>
              ) : toonPrijs ? (
                <a className="knop-lijn min-h-12" href={prijsLink}>
                  Vraag de prijs
                </a>
              ) : null}
              <Link href={`/pakketten#${item.id}`} className="text-sm font-semibold text-brand-text">
                Bekijk op pakketten
              </Link>
            </div>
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

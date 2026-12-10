import { DateTime } from "luxon";
import type { Dag } from "@/lib/slots";

const week = ["ma", "di", "wo", "do", "vr", "za", "zo"];

type Props = {
  dagen: Dag[];
  maand: string;
  datum: string;
  onMaand: (maand: string) => void;
  onDatum: (datum: string) => void;
};

export function MaandAgenda({ dagen, maand, datum, onMaand, onDatum }: Props) {
  const periode = DateTime.fromISO(maand, { zone: "utc", locale: "nl" });
  if (!periode.isValid || !dagen.length) return null;

  const titel = periode.toFormat("LLLL yyyy");
  const eersteMaand = dagen[0].datum.slice(0, 7);
  const laatsteMaand = dagen[dagen.length - 1].datum.slice(0, 7);
  const dagPerDatum = new Map(dagen.map((dag) => [dag.datum, dag]));
  const aantalVakken = Math.ceil((periode.weekday - 1 + (periode.daysInMonth ?? 0)) / 7) * 7;

  return (
    <section className="mt-6 rounded-2xl border border-line/15 bg-panel p-3 sm:p-5" aria-labelledby="boekingsmaand">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          className="maandknop"
          aria-label="Vorige maand"
          disabled={maand <= eersteMaand}
          onClick={() => onMaand(periode.minus({ months: 1 }).toFormat("yyyy-MM"))}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <h3 id="boekingsmaand" aria-live="polite" className="font-display text-xl font-bold capitalize">{titel}</h3>
        <button
          type="button"
          className="maandknop"
          aria-label="Volgende maand"
          disabled={maand >= laatsteMaand}
          onClick={() => onMaand(periode.plus({ months: 1 }).toFormat("yyyy-MM"))}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center sm:gap-2">
        {week.map((dag) => <span key={dag} className="pb-1 text-xs font-semibold uppercase text-mute">{dag}</span>)}
        {Array.from({ length: aantalVakken }, (_, index) => {
          const dag = periode.plus({ days: index - periode.weekday + 1 });
          const iso = dag.toISODate() ?? "";
          if (dag.month !== periode.month) return <span key={iso} aria-hidden="true" />;
          const beschikbaar = dagPerDatum.get(iso)?.slots.some((slot) => slot.beschikbaar) ?? false;
          const gekozen = datum === iso;
          return (
            <button
              key={iso}
              type="button"
              className="agendadag"
              aria-label={`${dag.toFormat("cccc d LLLL yyyy")}${beschikbaar ? "" : ", niet beschikbaar"}`}
              aria-pressed={gekozen}
              disabled={!beschikbaar}
              onClick={() => onDatum(iso)}
            >
              {dag.day}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-mute">Je kunt de dagen met een rand kiezen.</p>
    </section>
  );
}

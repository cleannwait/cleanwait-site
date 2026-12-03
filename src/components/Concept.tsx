export function Concept() {
  return (
    <section id="concept" className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div>
          <p className="kicker">01 — Het idee</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Clean &amp; Wait</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-silver sm:text-lg">
            Je levert je auto in en hoeft niet weg. Werk door op je laptop, bel iemand terug of neem
            even pauze. Wij maken hem intussen weer toonbaar: van dashboard tot deurpost, van velg tot ruit.
          </p>
          <ul className="mt-10 space-y-6">
            {[
              ["Jij blijft in de buurt", "Geen leenauto en geen halve dag kwijt. Jij wacht of werkt, wij poetsen."],
              ["Alleen op afspraak", "We beginnen niet zonder dat het moment en de prijs zijn afgesproken."],
              ["Jouw auto", "Een grondige beurt of één stap glans. De prijs hoor je voor we beginnen."],
            ].map(([titel, tekst]) => (
              <li key={titel} className="border-l border-brand pl-4">
                <p className="font-display text-xl">{titel}</p>
                <p className="mt-1 text-sm leading-relaxed text-silver">{tekst}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="border border-dashed border-brand/60 bg-panel p-7 sm:p-9">
          <p className="kicker">Nog niet open</p>
          <h3 className="mt-4 font-display text-3xl leading-tight">Binnenkort: onze eigen wachtruimte</h3>
          <p className="mt-4 leading-relaxed text-silver">
            Clean&amp;Wait is net gestart in Dordrecht. Een vaste unit waar je kunt zitten terwijl we
            werken, staat op de planning. Die lounge is er nog niet.
          </p>
          <p className="mt-4 leading-relaxed text-silver">
            Tot die tijd spreken we een moment af dat in jouw dag past, op een plek in Dordrecht.
          </p>
        </aside>
      </div>
    </section>
  );
}

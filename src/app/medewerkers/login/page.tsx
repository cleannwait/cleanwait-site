import { inloggen } from "@/app/medewerkers/actions";
import { medewerkersUitEnv } from "@/lib/staff/wachtwoord";

export const dynamic = "force-dynamic";

const fouten: Record<string, string> = {
  wachtwoord: "Naam of wachtwoord klopt niet.",
  wachten: "Te vaak geprobeerd. Probeer het over een kwartier opnieuw.",
  instelling: "Inloggen is nog niet aangezet.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ fout?: string }> }) {
  const params = await searchParams;
  const klaar = Boolean(process.env.STAFF_SECRET) && medewerkersUitEnv().length > 0;
  const fout = params.fout ? fouten[params.fout] : "";

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
      <p className="kicker">Alleen voor het team</p>
      <h1 className="mt-3 font-display text-4xl">Inloggen</h1>
      <p className="mt-3 text-sm text-silver">Voor Krzysztof en later voor medewerkers. Klanten komen hier niet.</p>
      {!klaar && (
        <p className="mt-4 border border-line/15 p-4 text-sm text-silver">
          Zet in Vercel deze drie instellingen: STAFF_SECRET, STAFF_OWNER_NAME en STAFF_OWNER_PASSWORD. Daarna Redeploy.
        </p>
      )}
      {fout && (
        <p className="mt-4 text-sm text-brand-text" role="alert">
          {fout}
        </p>
      )}
      <form action={inloggen} className="mt-6 space-y-4">
        <div>
          <label className="lbl" htmlFor="naam">
            Naam
          </label>
          <input id="naam" name="naam" className="veld" autoComplete="username" required disabled={!klaar} />
        </div>
        <div>
          <label className="lbl" htmlFor="wachtwoord">
            Wachtwoord
          </label>
          <input
            id="wachtwoord"
            name="wachtwoord"
            type="password"
            className="veld"
            autoComplete="current-password"
            required
            disabled={!klaar}
          />
        </div>
        <button className="knop min-h-12 w-full" type="submit" disabled={!klaar}>
          Inloggen
        </button>
      </form>
    </main>
  );
}

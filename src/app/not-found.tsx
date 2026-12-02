import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24">
      <p className="kicker">404</p>
      <h1 className="mt-3 font-display text-4xl">Deze pagina bestaat niet</h1>
      <p className="mt-4 text-silver">De link klopt niet, of de pagina is verplaatst.</p>
      <Link href="/" className="knop mt-8">
        Naar home
      </Link>
    </div>
  );
}

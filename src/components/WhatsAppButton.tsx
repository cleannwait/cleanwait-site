import { mailtoUrl, whatsappUrl } from "@/lib/tekst";

const bericht = "Hoi Clean&Wait, ik wil graag een afspraak maken.";
const knopStijl = "whatsapp-knop vaste-contactpositie flex h-14 w-14 items-center justify-center gap-2 rounded-full border border-line/15 bg-panel/95 font-semibold text-paper shadow-lg backdrop-blur-md sm:w-auto sm:px-5";

export function WhatsAppButton() {
  const url = whatsappUrl(bericht);
  const inhoud = (
    <>
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="currentColor">
        <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.1.8.8-3-.2-.3A9 9 0 1 1 12 21zm5-6.7c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.2-.3a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4 15 15 0 0 0 1.5.6 3.6 3.6 0 0 0 1.7.1 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </>
  );

  if (url) {
    return (
      <a href={url} className={knopStijl} target="_blank" rel="noopener noreferrer" aria-label="Appen via WhatsApp">
        {inhoud}
      </a>
    );
  }

  return (
    <>
      <button type="button" className={knopStijl} popoverTarget="whatsapp-contact" aria-label="WhatsApp-contact">
        {inhoud}
      </button>
      <div id="whatsapp-contact" popover="auto" className="whatsapp-venster vaste-contactpositie" aria-labelledby="whatsapp-titel">
        <h2 id="whatsapp-titel" className="font-display text-xl font-bold">WhatsApp</h2>
        <p className="mt-2 text-sm text-silver">WhatsApp is nog niet bereikbaar. Stuur ons een e-mail voor een afspraak.</p>
        <a className="knop mt-4 w-full" href={mailtoUrl("Afspraak maken", bericht)}>
          Mail ons
        </a>
      </div>
    </>
  );
}

export const themaSleutel = "cleanwait-thema";

// Zet de opgeslagen keuze vóór de eerste weergave.
export const themaInitialisatie = `try {
  const thema = localStorage.getItem(${JSON.stringify(themaSleutel)});
  if (thema === "licht" || thema === "donker") document.documentElement.dataset.thema = thema;
} catch {}`;

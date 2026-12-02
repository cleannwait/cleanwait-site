export function duurLabel(minuten: number): string {
  const uur = Math.floor(minuten / 60);
  const min = minuten % 60;
  if (uur === 0) return `${min} min`;
  if (min === 0) return uur === 1 ? "1 uur" : `${uur} uur`;
  if (min === 30) return `${uur},5 uur`;
  return `${uur} uur ${min} min`;
}

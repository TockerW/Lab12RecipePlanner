export function formatMinutes(total: number): string {
  if (total < 60) return `${total} хв`;
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return minutes === 0 ? `${hours} год` : `${hours} год ${minutes} хв`;
}

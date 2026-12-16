export function monthStarts(year, count) {
  return Array.from({ length: count }, (_, month) =>
    new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10)
  );
}

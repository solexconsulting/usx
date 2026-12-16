export function intensity(domain: [number, number], value: number): string {
  const [min, max] = domain;
  if (min === max) return '72%';
  const divisor = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const position = (value / divisor - min / divisor) / (max / divisor - min / divisor);
  return ['0%', '15%', '28%', '72%', '100%'][Math.max(0, Math.min(4, Math.round(position * 4)))];
}

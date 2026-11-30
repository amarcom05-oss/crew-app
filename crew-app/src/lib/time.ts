// "7:30 pm" -> "19:30"
export function to24(t: string): string {
  const m = t.match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i);
  if (!m) return t;
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === 'pm') h += 12;
  return `${String(h).padStart(2, '0')}:${m[2]}`;
}

// Minutes from now until a "7:30 pm" time later today (or tomorrow if it has passed).
export function minutesUntil(t: string, now = new Date()): number {
  const [h, m] = to24(t).split(':').map(Number);
  if (Number.isNaN(h)) return 0;
  let diff = h * 60 + m - (now.getHours() * 60 + now.getMinutes());
  if (diff < 0) diff += 24 * 60;
  return diff;
}

export function hm(mins: number): { h: number; m: number } {
  return { h: Math.floor(mins / 60), m: mins % 60 };
}

// Stable small numbers for demo counts ("4 training push right now").
export function seeded(key: string, min: number, max: number): number {
  let x = 7;
  for (const c of key) x = (x * 31 + c.charCodeAt(0)) % 9973;
  return min + (x % (max - min + 1));
}

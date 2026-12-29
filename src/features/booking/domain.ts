export type Interval = Readonly<{ start: number; end: number }>;
export type BookingMode = 'instant' | 'approval';
export type Service = Readonly<{ id: string; name: string; description: string; minutes: number; priceCents: number; depositCents: number; mode: BookingMode }>;

function validInterval(value: Interval): boolean {
  return Number.isSafeInteger(value.start) && Number.isSafeInteger(value.end) && value.start >= 0 && value.end > value.start;
}

export function overlaps(a: Interval, b: Interval): boolean {
  if (!validInterval(a) || !validInterval(b)) throw new RangeError('Invalid interval');
  return a.start < b.end && b.start < a.end;
}

/** Pure sample-day availability. Production must recheck and reserve atomically on the server. */
export function availableStarts(window: Interval, duration: number, busy: readonly Interval[], increment = 30): number[] {
  if (!validInterval(window) || window.end > 1440 || !Number.isSafeInteger(duration) || duration <= 0 ||
      !Number.isSafeInteger(increment) || increment <= 0 || busy.some(b => !validInterval(b))) {
    throw new RangeError('Invalid availability input');
  }
  const result: number[] = [];
  for (let start = window.start; start + duration <= window.end; start += increment) {
    if (!busy.some(b => overlaps({ start, end: start + duration }, b))) result.push(start);
  }
  return result;
}

export function balanceCents(price: number, deposit: number): number {
  if (!Number.isSafeInteger(price) || !Number.isSafeInteger(deposit) || price < 0 || deposit < 0 || deposit > price) throw new RangeError('Invalid payment amounts');
  return price - deposit;
}

export function formatMoney(cents: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(cents / 100);
}

export function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  return (hours % 12 || 12) + ':' + String(minutes % 60).padStart(2, '0') + (hours < 12 ? ' AM' : ' PM');
}

export type Access = 'guest' | 'account';
export type PreviewVisit = Readonly<{ service: Service; dayId: string; dayLabel: string; start: number; access: Access }>;

/** Preview only: build a visit from a verified sample slot, without reserving real inventory. */
export function createPreviewVisit(service: Service, day: { id: string; label: string; busy: readonly Interval[] }, window: Interval, start: number, access: Access): PreviewVisit {
  if (!availableStarts(window, service.minutes, day.busy).includes(start)) throw new RangeError('Selected slot is unavailable');
  balanceCents(service.priceCents, service.depositCents);
  return { service: { ...service }, dayId: day.id, dayLabel: day.label, start, access };
}

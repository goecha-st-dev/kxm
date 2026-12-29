import type { Service, Interval } from '@/features/booking/domain';

export const services = [
  { id: 'cut', name: 'Signature haircut', description: 'Consultation, cut and finish.', minutes: 60, priceCents: 8500, depositCents: 2000, mode: 'instant' },
  { id: 'color', name: 'Dimensional color', description: 'Customized color and finish.', minutes: 150, priceCents: 22000, depositCents: 5000, mode: 'approval' },
  { id: 'gloss', name: 'Gloss & finish', description: 'Refresh tone and shine.', minutes: 90, priceCents: 11000, depositCents: 2500, mode: 'instant' },
] as const satisfies readonly Service[];

export const sampleDays = [
  { id: 'day1', label: 'Sample day 1', busy: [{ start: 600, end: 690 }, { start: 750, end: 780 }] },
  { id: 'day2', label: 'Sample day 2', busy: [{ start: 540, end: 660 }] },
  { id: 'day3', label: 'Sample day 3', busy: [] },
] as const satisfies readonly { id: string; label: string; busy: readonly Interval[] }[];

export const openingHours: Interval = { start: 540, end: 1020 };

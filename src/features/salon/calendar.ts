export const calendarOptions = [
  { id: 'google', label: 'Google Calendar' },
  { id: 'apple', label: 'Apple Calendar' },
  { id: 'outlook', label: 'Outlook' },
  { id: 'other', label: 'Other calendar (.ics)' },
] as const;
export type CalendarChoice = typeof calendarOptions[number]['id'];

/** Explicit fictional date, interpreted in the importing calendar's local timezone. */
export function makeDemoCalendarEvent(date: string, start: number, end: number, now = new Date()): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < '1900-01-01' || date > '9998-12-31') throw new RangeError('Choose a valid sample date');
  const day = new Date(date + 'T00:00:00Z');
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0,10) !== date) throw new RangeError('Choose a valid sample date');
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start || end > 1440) throw new RangeError('Invalid appointment interval');
  const stamp = (minutes: number) => new Date(day.getTime() + minutes * 60000).toISOString().slice(0,19).replace(/[-:]/g,'');
  const created = now.toISOString().slice(0,19).replace(/[-:]/g,'') + 'Z';
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//kxm//Development Preview//EN','CALSCALE:GREGORIAN',
    'BEGIN:VEVENT','UID:demo-' + date + '-' + start + '-' + end + '@kxm.invalid','DTSTAMP:' + created,
    'DTSTART:' + stamp(start),'DTEND:' + stamp(end),'SUMMARY:kxm DEMO appointment',
    'DESCRIPTION:Fictional test event. Not a real booking.','STATUS:TENTATIVE','TRANSP:TRANSPARENT',
    'END:VEVENT','END:VCALENDAR',''].join('\r\n');
}

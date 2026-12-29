import type { PreviewVisit, Interval } from '../booking/domain';
export type ScheduleBlock = Interval & { id: string; title: string; kind: 'reserved' | 'visit'; status: string };
export function scheduleBlocks(day: { id: string; busy: readonly Interval[] }, visit: PreviewVisit | null): ScheduleBlock[] {
  const blocks: ScheduleBlock[] = day.busy.map((block,i) => ({ ...block, id: day.id + '-block-' + i, title: 'Reserved block', kind: 'reserved', status: 'Unavailable' }));
  if (visit && visit.dayId === day.id) blocks.push({ id: 'sample-visit', start: visit.start, end: visit.start + visit.service.minutes, title: visit.service.name, kind: 'visit', status: visit.service.mode === 'approval' ? 'Approval required' : 'Sample booking' });
  return blocks.sort((a,b) => a.start - b.start);
}

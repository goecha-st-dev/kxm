import test from 'node:test';
import assert from 'node:assert/strict';
import { makeDemoCalendarEvent, calendarOptions } from '../src/features/salon/calendar.ts';
import { scheduleBlocks } from '../src/features/salon/schedule.ts';
import { isSalonView, readView } from '../src/config/navigation.ts';
test('salon routes preserve separate navigation', () => {
  assert.equal(readView('#salon'), 'salon');
  assert.equal(readView('#calendar'), 'calendar');
  assert.equal(readView('#settings'), 'settings');
  assert.equal(readView('#unknown'), 'home');
  assert.equal(isSalonView('book'), false);
  assert.equal(isSalonView('settings'), true);
});
test('calendar choices and fictional event export are provider neutral', () => {
  assert.deepEqual(calendarOptions.map(c=>c.id), ['google','apple','outlook','other']);
  const result=makeDemoCalendarEvent('2027-01-02', 600, 690, new Date('2026-12-28T00:00:00Z'));
  assert.match(result,/DTSTART:20270102T100000\r\nDTEND:20270102T113000/);
  assert.match(result,/SUMMARY:kxm DEMO appointment/);
  assert.match(result,/TRANSP:TRANSPARENT/);
  assert.throws(()=>makeDemoCalendarEvent('2027-02-30',600,690),RangeError);
  assert.throws(()=>makeDemoCalendarEvent('2027-01-02',690,600),RangeError);
});
test('shared sample visit appears only on its selected day and keeps its full duration', () => {
  const visit={dayId:'day1', dayLabel:'Sample day 1', start:540, access:'guest', service:{id:'cut',name:'Cut',description:'',minutes:60,priceCents:8500,depositCents:2000,mode:'instant'}};
  const busy=[{start:600,end:690}];
  const rows=scheduleBlocks({id:'day1',busy},visit);
  assert.deepEqual(rows.map(b=>[b.start,b.end]),[[540,600],[600,690]]);
  assert.equal(scheduleBlocks({id:'day2',busy},visit).length,1);
  assert.equal(busy.length,1);
});

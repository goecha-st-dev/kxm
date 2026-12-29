import test from 'node:test';
import assert from 'node:assert/strict';
import { availableStarts, overlaps, balanceCents, createPreviewVisit } from '../src/features/booking/domain.ts';

test('one full appointment block, adjacent intervals allowed', () => {
  assert.equal(overlaps({start:540,end:600},{start:600,end:690}),false);
  assert.equal(overlaps({start:570,end:630},{start:600,end:690}),true);
  assert.deepEqual(availableStarts({start:540,end:780},60,[{start:600,end:690}]),[540,690,720]);
});
test('long service cannot fit across a busy block', () => {
  assert.deepEqual(availableStarts({start:540,end:780},150,[{start:600,end:690}]),[]);
});
test('invalid scheduling parameters fail closed', () => {
  assert.throws(()=>availableStarts({start:540,end:780},60,[],0),RangeError);
  assert.throws(()=>availableStarts({start:540,end:780},0,[]),RangeError);
  assert.throws(()=>overlaps({start:700,end:600},{start:600,end:690}),RangeError);
});
test('payment arithmetic uses exact cents and rejects invalid input', () => {
  assert.equal(balanceCents(22000,5000),17000);
  assert.throws(()=>balanceCents(100,101),RangeError);
  assert.throws(()=>balanceCents(100.5,10),RangeError);
});

test('sample visit snapshots valid service and slot; conflicting slots rejected', () => {
  const service = {id:'cut',name:'Cut',description:'Sample',minutes:60,priceCents:8000,depositCents:2000,mode:'instant'};
  const day = {id:'sample',label:'Sample day',busy:[{start:600,end:660}]};
  const window = {start:540,end:780};
  const visit = createPreviewVisit(service, day, window, 540, 'guest');
  assert.equal(visit.start,540);
  assert.equal(visit.service.priceCents,8000);
  service.priceCents = 9000;
  assert.equal(visit.service.priceCents,8000);
  assert.throws(()=>createPreviewVisit(service,day,window,570,'guest'),RangeError);
  assert.throws(()=>createPreviewVisit(service,day,window,550,'guest'),RangeError);
});

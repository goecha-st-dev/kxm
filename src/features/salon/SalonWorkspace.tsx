import { useState } from 'react';
import { CalendarDays, ChevronRight, Settings, CreditCard, Users, Inbox, ArrowLeft, Download, CalendarCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sampleDays, openingHours, services } from '@/config/demo';
import { formatMoney, formatTime, balanceCents, availableStarts, type PreviewVisit } from '@/features/booking/domain';
import type { BusinessProfile } from '@/features/settings/businessProfile';
import type { AppView } from '@/config/navigation';
import { calendarOptions, makeDemoCalendarEvent, type CalendarChoice } from './calendar';
import { scheduleBlocks, type ScheduleBlock } from './schedule';

function ScheduleRows({ blocks, onSelect }: { blocks: ScheduleBlock[]; onSelect: (id: string) => void }) {
  return <div className="panel salon-list">
    {blocks.length === 0 ? <p className="muted">No reserved blocks on this sample day.</p> : blocks.map(block =>
      <button className="salon-slot" key={block.id} type="button" onClick={() => onSelect(block.id)}>
        <span className="slot-time">{formatTime(block.start)}<small>{formatTime(block.end)}</small></span>
        <span className="slot-info"><strong>{block.title}</strong><small>{block.status}</small></span><ChevronRight size={17} aria-hidden="true"/>
      </button>)}
  </div>;
}

export function SalonWorkspace({ view, onNavigate, profile, visit }: { view: AppView; onNavigate: (view: AppView) => void; profile: BusinessProfile; visit: PreviewVisit | null }) {
  const [dayId, setDayId] = useState<string>(sampleDays[0].id);
  const [selected, setSelected] = useState<string | null>(null);
  const [provider, setProvider] = useState<CalendarChoice>('other');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const day = sampleDays.find(d => d.id === (view === 'salon' ? sampleDays[0].id : dayId)) ?? sampleDays[0];
  const blocks = scheduleBlocks(day, visit);
  const active = blocks.find(b => b.id === selected);
  const reserved = blocks.reduce((sum, b) => sum + b.end - b.start, 0);
  const dayVisit = visit?.dayId === day.id ? visit : null;
  const busy = blocks.map(({start,end}) => ({start,end}));
  const available = availableStarts(openingHours, services[0].minutes, busy).length;
  function go(next: AppView) { setSelected(null); setMessage(''); onNavigate(next); }
  function exportEvent(block: ScheduleBlock) {
    try {
      const event = makeDemoCalendarEvent(date, block.start, block.end);
      const url = URL.createObjectURL(new Blob([event], { type: 'text/calendar;charset=utf-8' }));
      const link = document.createElement('a'); link.href = url; link.download = 'kxm-demo-appointment.ics'; document.body.appendChild(link); link.click(); link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage('Sample event exported. Import it into your chosen calendar; no account is connected.');
    } catch { setMessage('Choose a valid sample export date first.'); }
  }
  if ((view === 'salon' || view === 'calendar') && active) return <section className="salon-page">
    <Button variant="ghost" className="salon-back" onClick={() => {setSelected(null);setMessage('');}}><ArrowLeft size={18} aria-hidden="true"/> Back to schedule</Button>
    <h1>{active.title}</h1><p className="muted">{day.label} · {formatTime(active.start)} – {formatTime(active.end)} · {active.status}</p>
    {active.kind === 'visit' && dayVisit ? <>
      <div className="panel salon-list"><h2>Client visit</h2><p className="muted">Sample guest/account booking · no real client record.</p>
        <dl className="summary"><div><dt>Service</dt><dd>{formatMoney(dayVisit.service.priceCents)}</dd></div><div><dt>Illustrative deposit</dt><dd>{formatMoney(dayVisit.service.depositCents)}</dd></div><div><dt>Illustrative balance</dt><dd>{formatMoney(balanceCents(dayVisit.service.priceCents,dayVisit.service.depositCents))}</dd></div></dl>
        <div className="detail-line"><CreditCard size={18} aria-hidden="true"/><strong>Checkout preview</strong></div><p className="muted">Tap to Pay and actual payment settlement require provider setup. No charge can be made here.</p>
      </div>
      <div className="panel salon-list"><h2>Export sample appointment</h2><p className="muted">Destination: {calendarOptions.find(c => c.id === provider)?.label}. Select a fictional test date; the importing calendar interprets the time in its local timezone. This is not synchronization.</p>
        <label className="settings-field"><span>Sample export date</span><input type="date" value={date} onChange={e => {setDate(e.target.value);setMessage('');}}/></label>
        <Button disabled={!date} onClick={() => exportEvent(active)}><Download size={18} aria-hidden="true"/> Export .ics</Button>{message && <p role="status" className="muted">{message}</p>}
      </div>
    </> : <div className="panel"><p>This block is unavailable for booking. No client information is attached to this sample.</p></div>}
  </section>;
  if (view === 'salon' || view === 'calendar') return <section className="salon-page">
    <header className="salon-heading"><div><span className="eyebrow">{profile.name || 'Stylist workspace'}</span><h1>{view === 'salon' ? 'Today' : 'Calendar'}</h1></div><Button variant="outline" size="sm" onClick={() => go(view === 'salon' ? 'calendar' : 'salon')}><CalendarDays size={18} aria-hidden="true"/>{view === 'salon' ? 'Calendar' : 'Today'}</Button></header>
    {view === 'calendar' && <div className="choices">{sampleDays.map(d => <Button key={d.id} size="sm" variant={day.id === d.id ? 'default' : 'outline'} aria-pressed={day.id === d.id} onClick={() => {setDayId(d.id);setSelected(null);}}>{d.label.replace('Sample ','')}</Button>)}</div>}
    <div className="salon-metrics panel"><div><small>Reserved blocks</small><strong>{blocks.length}</strong></div><div><small>Reserved time</small><strong>{Math.floor(reserved/60)}h {reserved%60}m</strong></div><div><small>60m start times</small><strong>{available}</strong></div></div>
    <div className="row"><h2>{day.label}</h2><small>{formatTime(openingHours.start)} – {formatTime(openingHours.end)}</small></div>
    <ScheduleRows blocks={blocks} onSelect={setSelected}/>
    {view === 'calendar' && <div className="panel salon-list">
      <div className="detail-line"><CalendarCheck size={20} aria-hidden="true"/><h2>Calendar of choice</h2></div>
      <label className="settings-field"><span>Preferred calendar</span><select value={provider} onChange={e => setProvider(e.target.value as CalendarChoice)}>{calendarOptions.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select></label>
      <p className="muted">Export a sample booking to your preferred calendar. Live connections require secure authorization; no provider is connected. kxm remains the booking authority.</p>
    </div>}
    {view === 'salon' && <div className="salon-shortcuts"><Button variant="outline" onClick={() => go('clients')}><Users size={18} aria-hidden="true"/> Clients</Button><Button variant="outline" onClick={() => go('settings')}><Settings size={18} aria-hidden="true"/> Settings</Button></div>}
  </section>;
  if (view === 'clients') return <section className="salon-page"><h1>Clients</h1><div className="panel salon-list"><Users size={24} aria-hidden="true"/><h2>Client directory</h2><p className="muted">Secure client records and import are not connected. Do not enter real client information in this public preview.</p>{visit && <Button variant="outline" onClick={() => {setDayId(visit.dayId);setSelected('sample-visit');onNavigate('calendar');}}>View sample client appointment</Button>}</div></section>;
  if (view === 'inbox') return <section className="salon-page"><h1>Inbox</h1><div className="panel salon-list"><Inbox size={24} aria-hidden="true"/><h2>No sample messages</h2><p className="muted">Live SMS and notifications are not connected. Routine messages will stay here during appointments.</p></div></section>;
  if (view === 'more') return <section className="salon-page"><h1>More</h1><div className="panel salon-list"><Button variant="ghost" className="salon-menu" onClick={() => go('settings')}><Settings size={20} aria-hidden="true"/> Business settings <ChevronRight size={18} aria-hidden="true"/></Button><Button variant="ghost" className="salon-menu" onClick={() => go('calendar')}><CalendarDays size={20} aria-hidden="true"/> Calendar preferences <ChevronRight size={18} aria-hidden="true"/></Button><Button variant="ghost" className="salon-menu" onClick={() => go('home')}>Client experience <ChevronRight size={18} aria-hidden="true"/></Button></div><p className="muted">Inventory, formulas, document imports and payment configuration are planned modules.</p></section>;
  return null;
}

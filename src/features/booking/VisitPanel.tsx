import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { balanceCents, formatMoney, formatTime, type PreviewVisit } from './domain';

import { BusinessDetails } from '@/features/settings/BusinessDetails';
import type { BusinessProfile } from '@/features/settings/businessProfile';

export function VisitPanel({ visit, onBook, onChange, onCancel, profile }: { profile: BusinessProfile; visit: PreviewVisit | null; onBook: () => void; onChange: () => void; onCancel: () => void }) {
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [canceled, setCanceled] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  if (!visit) return <section className="stack">
    <h1 ref={heading} tabIndex={-1}>My visit</h1>
    <div className="panel stack"><CalendarDays size={28} aria-hidden="true"/><h2>{canceled ? 'Sample visit canceled' : 'No upcoming sample visit'}</h2>
    <p className="muted" role="status">{canceled ? 'Your simulated visit was removed. No actual appointment or refund was processed.' : 'Explore the booking flow to see how you could manage an upcoming appointment.'}</p>
    <Button onClick={onBook}>Explore appointments</Button></div>
  </section>;
  return <section className="stack">
    <h1 ref={heading} tabIndex={-1}>My visit</h1>
    <div className="panel stack">
      <span className="status-label" role="status">{visit.service.mode === 'approval' ? 'Demo · approval required' : 'Demo · booking reviewed'}</span>
      <h2>{visit.service.name}</h2>
      <div className="detail-line"><CalendarDays size={19} aria-hidden="true"/>{visit.dayLabel}</div>
      <div className="detail-line"><Clock size={19} aria-hidden="true"/>{formatTime(visit.start)} – {formatTime(visit.start + visit.service.minutes)}</div>
      <dl className="summary"><div><dt>Sample price</dt><dd>{formatMoney(visit.service.priceCents)}</dd></div><div><dt>Illustrative deposit</dt><dd>{formatMoney(visit.service.depositCents)}</dd></div><div><dt>Illustrative balance</dt><dd>{formatMoney(balanceCents(visit.service.priceCents, visit.service.depositCents))}</dd></div></dl>
      <p className="muted">No payment, real booking or account was created. This preview is stored only in this session and disappears on reload.</p>
      <BusinessDetails profile={profile}/>
      <Button onClick={onChange}>Change sample appointment</Button>
      {!confirmCancel ? <Button variant="outline" onClick={() => setConfirmCancel(true)}>Cancel sample appointment</Button> : <div className="panel stack" role="group" aria-label="Confirm cancellation">
        <p>Remove this simulated visit? No real appointment or payment will be affected.</p>
        <Button variant="danger" onClick={() => { setConfirmCancel(false); setCanceled(true); onCancel(); }}>Yes, cancel sample visit</Button>
        <Button variant="outline" onClick={() => setConfirmCancel(false)}>Keep appointment</Button>
      </div>}
    </div>
  </section>;
}

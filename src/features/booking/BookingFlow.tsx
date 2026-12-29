import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services, sampleDays, openingHours } from '@/config/demo';
import { availableStarts, createPreviewVisit, type Access, type PreviewVisit, balanceCents, formatMoney, formatTime } from './domain';

import { BusinessDetails } from '@/features/settings/BusinessDetails';
import type { BusinessProfile } from '@/features/settings/businessProfile';

const stages = ['Service', 'Time', 'Details', 'Review'];

export function BookingFlow({ onBack, onComplete, initialVisit, active, profile }: { onBack: () => void; onComplete: (visit: PreviewVisit) => void; initialVisit?: PreviewVisit; active: boolean; profile: BusinessProfile }) {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string>(initialVisit?.service.id ?? services[0].id);
  const [dayId, setDayId] = useState<string>(initialVisit?.dayId ?? sampleDays[0].id);
  const [start, setStart] = useState<number | null>(initialVisit?.start ?? null);
  const [access, setAccess] = useState<Access>(initialVisit?.access ?? 'guest');
  const heading = useRef<HTMLHeadingElement>(null);
  const service = services.find(s => s.id === serviceId) ?? services[0];
  const day = sampleDays.find(d => d.id === dayId) ?? sampleDays[0];
  const starts = availableStarts(openingHours, service.minutes, day.busy);
  const validStart = start !== null && starts.includes(start);
  useEffect(() => { if (active) heading.current?.focus(); }, [step, active]);
  function advance() {
    if (step >= 1 && !validStart) return;
    if (step === 3) { if (start !== null) onComplete(createPreviewVisit(service, day, openingHours, start, access)); return; }
    setStep(s => s + 1);
  }
  return <section className="flow stack">
    <div className="row">
      <Button variant="ghost" onClick={() => step === 0 ? onBack() : setStep(s => s - 1)}><ArrowLeft size={18} aria-hidden="true"/> Back</Button>
      <span className="eyebrow" aria-live="polite">Step {step + 1} of {stages.length}</span>
    </div>
    <div className="progress" aria-hidden="true">{stages.map((s,i) => <span key={s} className={i <= step ? 'filled' : ''}/>)}</div>
    <h1 ref={heading} tabIndex={-1}>{['Choose your service','Find your time','Your booking details','Review your visit'][step]}</h1>
    {step === 0 && <div className="stack">{services.map(s => <button type="button" className="choice" aria-pressed={serviceId === s.id} key={s.id} onClick={() => {setServiceId(s.id);setStart(null);}}><span><strong>{s.name}</strong><small>{s.description}</small><small>{s.minutes} min · {s.mode === 'approval' ? 'Approval required' : 'Instant booking'}</small></span><strong>{formatMoney(s.priceCents)}</strong></button>)}</div>}
    {step === 1 && <>
      <p className="muted">All sample appointments reserve one full block, including processing.</p>
      <div className="choices">{sampleDays.map(d => <Button key={d.id} variant={dayId === d.id ? 'default' : 'outline'} aria-pressed={dayId === d.id} onClick={() => {setDayId(d.id);setStart(null);}}>{d.label}</Button>)}</div>
      <div className="time-grid">{starts.map(t => <Button key={t} variant={start === t ? 'default' : 'outline'} aria-pressed={start === t} onClick={() => setStart(t)}>{formatTime(t)}</Button>)}</div>
      {starts.length === 0 && <p role="status">No sample times available. Choose another day.</p>}
    </>}
    {step === 2 && <>
      <p className="muted">Choose how you would book. No account creation or personal information is collected in this preview.</p>
      {(['guest','account'] as const).map(value => <button className="choice" type="button" aria-pressed={access === value} key={value} onClick={() => setAccess(value)}><span><strong>{value === 'guest' ? 'Continue as guest' : 'Use my account'}</strong><small>{value === 'guest' ? 'No account required' : 'Access your appointment history'}</small></span></button>)}
    </>}
    {step >= 3 && <div className="panel stack">
      <h2>{service.name}</h2>
      <p>{day.label} · {start === null ? 'No time selected' : formatTime(start)} · {service.minutes} min</p>
      <dl className="summary"><div><dt>Sample price</dt><dd>{formatMoney(service.priceCents)}</dd></div><div><dt>Illustrative deposit</dt><dd>{formatMoney(service.depositCents)}</dd></div><div><dt>Remaining balance</dt><dd>{formatMoney(balanceCents(service.priceCents, service.depositCents))}</dd></div><div><dt>Booking path</dt><dd>{access === 'guest' ? 'Guest' : 'Account'}</dd></div></dl>
      <p className="muted">{service.mode === 'approval' ? 'This service would require stylist approval. Deposit timing for approval requests is not finalized.' : 'A live booking would require a verified deposit before confirmation.'}</p>
      <BusinessDetails profile={profile}/>
    </div>}
    <Button className="primary-action" disabled={step >= 1 && !validStart} onClick={advance}>{step === 3 ? (initialVisit ? 'Save sample changes' : 'Finish demo review') : 'Continue'}<ArrowRight size={18} aria-hidden="true"/></Button>
  </section>;
}

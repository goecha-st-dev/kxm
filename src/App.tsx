import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ClientShell } from '@/components/layout/ClientShell';
import { readView, isSalonView, type AppView } from '@/config/navigation';
import { SalonWorkspace } from '@/features/salon/SalonWorkspace';
import { Button } from '@/components/ui/button';
import { BookingFlow } from '@/features/booking/BookingFlow';
import { VisitPanel } from '@/features/booking/VisitPanel';
import { BusinessSettings } from '@/features/settings/BusinessSettings';
import { BusinessDetails } from '@/features/settings/BusinessDetails';
import { emptyBusinessProfile } from '@/features/settings/businessProfile';
import { services } from '@/config/demo';
import { formatMoney, type PreviewVisit } from '@/features/booking/domain';

export default function App() {
  const [view, setView] = useState<AppView>(() => readView(window.location.hash));
  const [profile, setProfile] = useState(emptyBusinessProfile);
  const [visit, setVisit] = useState<PreviewVisit | null>(null);
  const [draft, setDraft] = useState<{ key: number; initial?: PreviewVisit } | null>(null);
  useEffect(() => {
    const sync = () => { setView(readView(window.location.hash)); window.scrollTo({ top: 0, behavior: 'auto' }); };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  function navigate(next: AppView) {
    setView(next);
    if (readView(window.location.hash) !== next) window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function beginChange() {
    if (visit) { setDraft(old => ({ key: (old?.key ?? 0) + 1, initial: visit })); navigate('book'); }
  }
  function complete(next: PreviewVisit) { setVisit(next); setDraft(null); navigate('visits'); }
  function cancel() { setVisit(null); setDraft(null); }
  const editing = draft?.initial !== undefined;
  return <ClientShell view={view} onNavigate={navigate}>
    {view === 'home' && <section className="stack">
      <div className="hero stack"><span className="eyebrow">{profile.name || "Independent hair studio"}</span><h1>Hair that feels like you.</h1><p>Thoughtful color, beautiful cuts and time reserved just for you.</p><Button className="primary-action" onClick={() => navigate(visit ? 'visits' : 'book')}>{visit ? 'View my visit' : 'Explore appointments'} <ArrowRight size={18} aria-hidden="true"/></Button></div>
      <h2>Explore services</h2>
      {services.map(s => <article className="panel row" key={s.id}><div><h3>{s.name}</h3><p className="muted">{s.minutes} min · sample pricing</p></div><strong>{formatMoney(s.priceCents)}</strong></article>)}
      <p className="muted">Portfolio photography, stylist bio and final service menu await approval.</p>
    </section>}
    {view === 'book' && visit && !editing && <section className="stack"><h1>Your sample visit</h1><p>Manage your existing sample visit before starting another one.</p><Button onClick={() => navigate('visits')}>View my visit</Button></section>}
    {(!visit || editing) && <div hidden={view !== 'book'}><BookingFlow key={draft?.key ?? 0} active={view === 'book'} profile={profile} initialVisit={draft?.initial} onBack={() => { if (editing) { setDraft(null); navigate('visits'); } else navigate('home'); }} onComplete={complete}/></div>}
    {view === 'visits' && <VisitPanel profile={profile} visit={visit} onBook={() => navigate('book')} onChange={beginChange} onCancel={cancel}/>}
    {view === 'about' && <section className="stack"><h1>The studio</h1><div className="panel stack"><h2>Personal, intentional service</h2><p>One client per appointment block, with a warm and welcoming experience.</p><BusinessDetails profile={profile}/><p className="muted">Approved portfolio assets will be added during discovery.</p><Button onClick={() => navigate(visit ? 'visits' : 'book')}>{visit ? 'View my visit' : 'Explore appointments'}</Button></div></section>}
    <div hidden={!isSalonView(view) || view === 'settings'}><SalonWorkspace view={view} onNavigate={navigate} profile={profile} visit={visit}/></div>
    <div hidden={view !== 'settings'}><BusinessSettings profile={profile} onSave={setProfile}/></div>
  </ClientShell>;
}

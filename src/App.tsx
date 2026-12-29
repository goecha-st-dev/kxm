import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ClientShell, type ClientView } from '@/components/layout/ClientShell';
import { Button } from '@/components/ui/button';
import { BookingFlow } from '@/features/booking/BookingFlow';
import { services } from '@/config/demo';
import { formatMoney } from '@/features/booking/domain';

export default function App() {
  const [view, setView] = useState<ClientView>('home');
  const [hasBooking, setHasBooking] = useState(false);
  function navigate(next: ClientView) {
    if (next === 'book') setHasBooking(true);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  return <ClientShell view={view} onNavigate={navigate}>
    {view === 'home' && <section className="stack">
      <div className="hero stack"><span className="eyebrow">Independent hair studio</span><h1>Hair that feels like you.</h1><p>Thoughtful color, beautiful cuts and time reserved just for you.</p><Button className="primary-action" onClick={() => navigate('book')}>Explore appointments <ArrowRight size={18} aria-hidden="true"/></Button></div>
      <h2>Explore services</h2>
      {services.map(s => <article className="panel row" key={s.id}><div><h3>{s.name}</h3><p className="muted">{s.minutes} min · sample pricing</p></div><strong>{formatMoney(s.priceCents)}</strong></article>)}
      <p className="muted">Portfolio photography, stylist bio and final service menu await approval.</p>
    </section>}
    {hasBooking && <div hidden={view !== 'book'}><BookingFlow onHome={() => navigate('home')}/></div>}
    {view === 'about' && <section className="stack"><h1>The studio</h1><div className="panel stack"><h2>Personal, intentional service</h2><p>One client per appointment block, with a warm and welcoming experience.</p><p className="muted">Studio details and approved portfolio assets will be added during discovery.</p><Button onClick={() => navigate('book')}>Explore appointments</Button></div></section>}
  </ClientShell>;
}

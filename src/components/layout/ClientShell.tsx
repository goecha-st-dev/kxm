import type { ReactNode } from 'react';
import { CalendarDays, House, Sparkles, Ticket, LayoutDashboard, Users, Inbox, Ellipsis, ArrowLeftRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { isSalonView, type AppView } from '@/config/navigation';

const clientTabs = [{ id: 'home', label: 'Home', Icon: House }, { id: 'book', label: 'Book', Icon: CalendarDays }, { id: 'visits', label: 'My visit', Icon: Ticket }, { id: 'about', label: 'Studio', Icon: Sparkles }] as const;
const salonTabs = [{ id: 'salon', label: 'Today', Icon: LayoutDashboard }, { id: 'calendar', label: 'Calendar', Icon: CalendarDays }, { id: 'clients', label: 'Clients', Icon: Users }, { id: 'inbox', label: 'Inbox', Icon: Inbox }, { id: 'more', label: 'More', Icon: Ellipsis }] as const;

export function ClientShell({ view, onNavigate, children }: { view: AppView; onNavigate: (view: AppView) => void; children: ReactNode }) {
  const salon = isSalonView(view);
  const tabs = salon ? salonTabs : clientTabs;
  const active = view === 'settings' ? 'more' : view;
  return <div className={'app-shell' + (salon ? ' salon-shell' : '')}>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
    <header className="header"><span className="wordmark" aria-label="kxm">kxm</span>
      <Button variant="ghost" size="sm" onClick={() => onNavigate(salon ? 'home' : 'salon')}><ArrowLeftRight size={18} aria-hidden="true"/>{salon ? 'Client view' : 'Salon view'}</Button>
    </header>
    <aside className="preview-notice" role="note">{salon ? 'Salon preview · fictional data only · no authentication' : 'Demo only · sample services and times · no live bookings'}</aside>
    <main id="main-content" className="page" tabIndex={-1}>{children}</main>
    <nav className={'dock' + (salon ? ' salon-dock' : '')} aria-label={salon ? 'Salon navigation' : 'Client navigation'}>
      {tabs.map(({ id, label, Icon }) => <Button key={id} variant="ghost" className="dock-item" aria-current={active === id ? 'page' : undefined} onClick={() => onNavigate(id)}><Icon size={21} aria-hidden="true"/><span>{label}</span></Button>)}
    </nav>
  </div>;
}

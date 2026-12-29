import type { ReactNode } from 'react';
import { CalendarDays, House, Sparkles, Ticket, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type ClientView = 'home' | 'book' | 'visits' | 'about' | 'settings';
const tabs = [{ id: 'home', label: 'Home', Icon: House }, { id: 'book', label: 'Book', Icon: CalendarDays }, { id: 'visits', label: 'My visit', Icon: Ticket }, { id: 'about', label: 'Studio', Icon: Sparkles }] as const;

export function ClientShell({ view, onNavigate, children }: { view: ClientView; onNavigate: (view: ClientView) => void; children: ReactNode }) {
  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById("main-content")?.focus(); }}>Skip to content</a><header className="header"><span className="wordmark" aria-label="kxm">kxm</span><Button variant="ghost" size="sm" onClick={() => onNavigate(view === "settings" ? "home" : "settings")} aria-current={view === "settings" ? "page" : undefined}><Settings size={18} aria-hidden="true"/>{view === "settings" ? "Client view" : "Settings preview"}</Button></header>
    <aside className="preview-notice" role="note">Demo only · sample services and times · no live bookings</aside>
    <main id="main-content" className="page" tabIndex={-1}>{children}</main>
    <nav className="dock" aria-label="Client navigation" hidden={view === "settings"}>
      {tabs.map(({ id, label, Icon }) => <Button key={id} variant="ghost" className="dock-item" aria-current={view === id ? 'page' : undefined} onClick={() => onNavigate(id)}><Icon size={21} aria-hidden="true"/><span>{label}</span></Button>)}
    </nav>
  </div>;
}

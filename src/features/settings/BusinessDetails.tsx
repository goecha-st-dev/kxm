import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import { addressLines, type BusinessProfile } from './businessProfile';

export function BusinessDetails({ profile }: { profile: BusinessProfile }) {
  const lines = addressLines(profile);
  if (!profile.name) return <p className="muted">Establishment details have not been configured in this preview.</p>;
  return <section className="business-details stack" aria-label="Establishment details">
    <h2>{profile.name}</h2>
    {lines.length > 0 && <div className="detail-line"><MapPin size={19} aria-hidden="true"/><address>{lines.map((line, index) => <div key={index}>{line}</div>)}</address></div>}
    {profile.phone && <div className="detail-line"><Phone size={19} aria-hidden="true"/><span>{profile.phone}</span></div>}
    {profile.email && <div className="detail-line"><Mail size={19} aria-hidden="true"/><span>{profile.email}</span></div>}
    {profile.website && <div className="detail-line"><Globe size={19} aria-hidden="true"/><span>{profile.website}</span></div>}
    {profile.arrival && <div><h3>Arrival instructions</h3><p className="arrival-text">{profile.arrival}</p></div>}
  </section>;
}

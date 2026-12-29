import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { identityFields, addressFields, contactFields, arrivalLimit, normalizeProfile, validateProfile, type BusinessProfile } from './businessProfile';

const fields = [...identityFields, ...addressFields, ...contactFields];
const mainKeys = ['name', 'phone', 'street', 'suite', 'city', 'region', 'postalCode', 'country'] as const;
const extraKeys = ['email', 'website'] as const;
const wideKeys: readonly (keyof BusinessProfile)[] = ['name', 'phone', 'street', 'email', 'website'];
const autocomplete: Partial<Record<keyof BusinessProfile, string>> = {
  name: 'organization', phone: 'tel', street: 'address-line1', suite: 'address-line2',
  city: 'address-level2', region: 'address-level1', postalCode: 'postal-code', country: 'country-name',
  email: 'email', website: 'url',
};

export function BusinessSettings({ profile, onSave }: { profile: BusinessProfile; onSave: (profile: BusinessProfile) => void }) {
  const [draft, setDraft] = useState(profile);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ReturnType<typeof validateProfile>>({});
  const [expanded, setExpanded] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(profile);

  function change(key: keyof BusinessProfile, value: string) {
    setDraft(p => ({ ...p, [key]: value }));
    setErrors(e => ({ ...e, [key]: undefined }));
    setMessage('');
  }

  function renderField(key: (typeof fields)[number]['key']) {
    const field = fields.find(f => f.key === key)!;
    return <label className={'settings-field' + (wideKeys.includes(key) ? ' settings-wide' : '')} key={key} htmlFor={'profile-' + key}>
      <span>{key === 'region' ? 'State / region' : key === 'phone' ? 'Business phone' : field.label}{field.required ? ' *' : ''}</span>
      <input id={'profile-' + key} type={field.type ?? 'text'} required={field.required} maxLength={field.max}
        autoComplete={'section-business ' + (autocomplete[key] ?? 'off')} value={draft[key]}
        onChange={event => change(key, event.target.value)} aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? 'error-' + key : undefined}/>
      {errors[key] && <small id={'error-' + key} className="field-error">{errors[key]}</small>}
    </label>;
  }

  return <section className="settings-page">
    <header className="settings-heading"><h1>Settings</h1><span className="eyebrow">Preview only</span></header>
    <p className="muted">Fictional details only. Changes reset on reload.</p>
    <form className="settings-form" noValidate onSubmit={event => {
      event.preventDefault();
      const next = normalizeProfile(draft);
      const issues = validateProfile(next);
      setErrors(issues);
      if (Object.keys(issues).length) {
        if (extraKeys.some(key => issues[key]) || issues.arrival) setExpanded(true);
        setMessage('Review the highlighted fields.');
        const first = [...mainKeys, ...extraKeys, 'arrival' as const].find(key => issues[key]);
        requestAnimationFrame(() => { if (first) document.getElementById('profile-' + first)?.focus(); });
        return;
      }
      onSave(next); setDraft(next); setMessage('Sample profile saved for this session.');
    }}>
      <fieldset className="panel settings-group"><legend>Business profile</legend>
        <div className="settings-grid">{mainKeys.map(renderField)}</div>
        <button type="button" className="settings-expand" aria-expanded={expanded} aria-controls="extra-details" onClick={() => setExpanded(v => !v)}>
          <span>Additional details <small>· email, website, arrival</small></span><ChevronDown size={18} aria-hidden="true" className={expanded ? 'settings-chevron-open' : ''}/>
        </button>
        <div id="extra-details" hidden={!expanded} className="settings-grid">
          {extraKeys.map(renderField)}
          <label className="settings-field settings-wide" htmlFor="profile-arrival"><span>Parking and arrival instructions</span>
            <textarea id="profile-arrival" rows={2} maxLength={arrivalLimit} value={draft.arrival}
              onChange={event => change('arrival', event.target.value)} aria-invalid={Boolean(errors.arrival)}
              aria-describedby={errors.arrival ? 'error-arrival' : undefined}/>
            {errors.arrival && <small id="error-arrival" className="field-error">{errors.arrival}</small>}
          </label>
        </div>
      </fieldset>
      <div className="settings-footer">
        {message && <p role="status" className="settings-message">{message}</p>}
        <div className="settings-actions">
          <Button variant="outline" disabled={!dirty} onClick={() => {setDraft(profile);setErrors({});setMessage('Unsaved edits discarded.');}}>Discard</Button>
          <Button type="submit" disabled={!dirty}>Save settings</Button>
        </div>
      </div>
    </form>
  </section>;
}

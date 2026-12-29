import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { identityFields, addressFields, contactFields, arrivalLimit, normalizeProfile, validateProfile, type BusinessProfile } from './businessProfile';

export function BusinessSettings({ profile, onSave }: { profile: BusinessProfile; onSave: (profile: BusinessProfile) => void }) {
  const [draft, setDraft] = useState(profile);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ReturnType<typeof validateProfile>>({});
  const dirty = JSON.stringify(draft) !== JSON.stringify(profile);
  const groups = [{ title: 'Establishment', fields: identityFields }, { title: 'Location', fields: addressFields }, { title: 'Contact', fields: contactFields }];
  function change(key: keyof BusinessProfile, value: string) {
    setDraft(p => ({ ...p, [key]: value })); setErrors(e => ({ ...e, [key]: undefined })); setMessage('');
  }
  return <section className="stack">
    <span className="eyebrow">Stylist workspace · preview only</span>
    <h1>Settings</h1>
    <p className="muted">Business profile details appear in the client experience. Use fictional information only. This development preview has no authentication and does not save after reload.</p>
    <form className="stack" noValidate onSubmit={event => {
      event.preventDefault(); const next = normalizeProfile(draft); const issues = validateProfile(next); setErrors(issues);
      if (Object.keys(issues).length) { setMessage('Review the highlighted fields.'); return; }
      onSave(next); setDraft(next); setMessage('Sample business profile saved for this session.');
    }}>
      {groups.map(group => <fieldset key={group.title} className="panel settings-group">
        <legend>{group.title}</legend>
        {group.fields.map(field => <label className="settings-field" key={field.key} htmlFor={'profile-' + field.key}>
          <span>{field.label}{field.required ? ' *' : ''}</span>
          <input id={'profile-' + field.key} type={field.type ?? 'text'} required={field.required} maxLength={field.max} value={draft[field.key]} onChange={event => change(field.key, event.target.value)} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? 'error-' + field.key : undefined}/>
          {errors[field.key] && <small id={'error-' + field.key} className="field-error">{errors[field.key]}</small>}
        </label>)}
      </fieldset>)}
      <fieldset className="panel settings-group"><legend>Arrival details</legend>
        <label className="settings-field" htmlFor="profile-arrival"><span>Parking, entrance and arrival instructions</span>
          <textarea id="profile-arrival" rows={4} maxLength={arrivalLimit} value={draft.arrival} onChange={event => change('arrival', event.target.value)} aria-invalid={Boolean(errors.arrival)} aria-describedby={errors.arrival ? 'error-arrival' : undefined}/>
          {errors.arrival && <small id="error-arrival" className="field-error">{errors.arrival}</small>}
        </label>
      </fieldset>
      {message && <p role="status">{message}</p>}
      <div className="settings-actions"><Button type="submit" disabled={!dirty}>Save settings</Button><Button variant="outline" disabled={!dirty} onClick={() => {setDraft(profile);setErrors({});setMessage('Unsaved edits discarded.');}}>Discard changes</Button></div>
    </form>
    <div className="panel stack"><h2>Coming next</h2><p className="muted">Services and pricing · working hours · booking and deposits · notifications · appearance</p></div>
  </section>;
}

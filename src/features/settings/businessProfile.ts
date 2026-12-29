export const emptyBusinessProfile = {
  name: '', street: '', suite: '', city: '', region: '', postalCode: '', country: '',
  phone: '', email: '', website: '', arrival: '',
};
export type BusinessProfile = typeof emptyBusinessProfile;
type Field = { key: keyof BusinessProfile; label: string; required?: boolean; type?: 'text' | 'tel' | 'email' | 'url'; max: number };
export const identityFields: readonly Field[] = [{ key: 'name', label: 'Establishment name', required: true, max: 120 }];
export const addressFields: readonly Field[] = [
  { key: 'street', label: 'Street address', required: true, max: 160 },
  { key: 'suite', label: 'Suite / unit', max: 40 },
  { key: 'city', label: 'City', required: true, max: 80 },
  { key: 'region', label: 'State / region', max: 80 },
  { key: 'postalCode', label: 'Postal code', max: 24 },
  { key: 'country', label: 'Country', required: true, max: 80 },
];
export const contactFields: readonly Field[] = [
  { key: 'phone', label: 'Public business phone', required: true, type: 'tel', max: 40 },
  { key: 'email', label: 'Public business email', type: 'email', max: 254 },
  { key: 'website', label: 'Website (https://)', type: 'url', max: 500 },
];
export const arrivalLimit = 500;
export function normalizeProfile(input: BusinessProfile): BusinessProfile {
  const result = { ...emptyBusinessProfile };
  for (const key of Object.keys(result) as (keyof BusinessProfile)[]) result[key] = input[key].trim();
  return result;
}
export function validateProfile(input: BusinessProfile): Partial<Record<keyof BusinessProfile, string>> {
  const p = normalizeProfile(input);
  const errors: Partial<Record<keyof BusinessProfile, string>> = {};
  for (const field of [...identityFields, ...addressFields, ...contactFields]) {
    const value = p[field.key];
    if (field.required && !value) errors[field.key] = 'Required';
    else if (value.length > field.max || /[\x00-\x1f\x7f]/.test(value)) errors[field.key] = 'Invalid or too long';
  }
  if (p.phone && (!/^[+\d().\s-]+$/.test(p.phone) || p.phone.replace(/\D/g, '').length < 7 || p.phone.replace(/\D/g, '').length > 15)) errors.phone = 'Enter a valid business phone number';
  if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) errors.email = 'Enter a valid email';
  if (p.website) {
    try { const u = new URL(p.website); if (u.protocol !== 'https:' || !u.hostname || u.username || u.password) errors.website = 'Use a public HTTPS website'; }
    catch { errors.website = 'Use a public HTTPS website'; }
  }
  if (p.arrival.length > arrivalLimit) errors.arrival = 'Maximum 500 characters';
  return errors;
}
export function addressLines(p: BusinessProfile): string[] {
  return [[p.street, p.suite].filter(Boolean).join(', '), [p.city, [p.region, p.postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', '), p.country].filter(Boolean);
}

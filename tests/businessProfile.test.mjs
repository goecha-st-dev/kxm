import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyBusinessProfile, normalizeProfile, validateProfile, addressLines } from '../src/features/settings/businessProfile.ts';
const sample = { ...emptyBusinessProfile, name: 'Sample Studio', street: '123 Sample Way', suite: 'Suite A', city: 'Example City', region: 'CO', postalCode: '00000', country: 'USA', phone: '+1 303 555 0100', email: 'studio@example.com', website: 'https://example.com' };
test('blank profile has required errors; valid fictional profile passes', () => {
  assert.ok(validateProfile(emptyBusinessProfile).name);
  assert.ok(validateProfile(emptyBusinessProfile).street);
  assert.ok(validateProfile(emptyBusinessProfile).phone);
  assert.deepEqual(validateProfile(sample), {});
});
test('normalization is nonmutating and address formatting is centralized', () => {
  const dirty = {...sample, name: ' Sample Studio '};
  assert.equal(normalizeProfile(dirty).name,'Sample Studio');
  assert.equal(dirty.name,' Sample Studio ');
  assert.deepEqual(addressLines(sample),['123 Sample Way, Suite A','Example City, CO 00000','USA']);
  assert.deepEqual(addressLines(emptyBusinessProfile),[]);
});
test('invalid contact values and unsafe URLs fail validation', () => {
  const errors = validateProfile({...sample, phone:'abc', email:'invalid', website:'javascript:alert(1)'});
  assert.ok(errors.phone && errors.email && errors.website);
  assert.ok(validateProfile({...sample, website:'https://user:pass@example.com'}).website);
});

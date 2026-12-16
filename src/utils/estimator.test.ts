import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateEstimate,
  validateQuoteForm,
  formatQuoteMessage,
  buildWhatsAppQuoteUrl,
  normalizeDigits,
} from './estimator';

test('calculateEstimate computes accurate totals and sums trade breakdowns exactly', () => {
  const result = calculateEstimate({
    areaSqm: 120,
    packageId: 'basic',
    condition: 'half_finished',
    bathroomsCount: 1,
    highFloorNoElevator: false,
    supplyMode: 'turnkey',
  });

  // 120 * 4450 * 0.90 = 480,600
  assert.equal(result.totalEstimatedEgp, 480600);
  const tradeSum = result.trades.reduce((acc, t) => acc + t.amountEgp, 0);
  assert.equal(tradeSum, result.totalEstimatedEgp);
  assert.equal(result.trades.length, 7);
});

test('calculateEstimate accounts for extra bathrooms and high floor hoisting', () => {
  const base = calculateEstimate({
    areaSqm: 100,
    packageId: 'lux',
    condition: 'red_brick',
    bathroomsCount: 1,
    highFloorNoElevator: false,
    supplyMode: 'turnkey',
  });

  const withExtras = calculateEstimate({
    areaSqm: 100,
    packageId: 'lux',
    condition: 'red_brick',
    bathroomsCount: 3,
    highFloorNoElevator: true,
    supplyMode: 'turnkey',
  });

  assert.ok(withExtras.extraBathroomAllowanceEgp > 0);
  assert.ok(withExtras.hoistingAllowanceEgp > 0);
  assert.ok(withExtras.totalEstimatedEgp > base.totalEstimatedEgp);
});

test('calculateEstimate labor_only mode is significantly lower than turnkey', () => {
  const turnkey = calculateEstimate({
    areaSqm: 150,
    packageId: 'super_lux',
    condition: 'red_brick',
    bathroomsCount: 2,
    highFloorNoElevator: false,
    supplyMode: 'turnkey',
  });
  const laborOnly = calculateEstimate({
    areaSqm: 150,
    packageId: 'super_lux',
    condition: 'red_brick',
    bathroomsCount: 2,
    highFloorNoElevator: false,
    supplyMode: 'labor_only',
  });

  assert.ok(laborOnly.totalEstimatedEgp < turnkey.totalEstimatedEgp * 0.45);
});

test('validateQuoteForm rejects empty or invalid inputs and accepts Arabic/English digits', () => {
  const emptyErrors = validateQuoteForm({
    area: '',
    condition: '',
    zone: '',
    phone: '',
    note: '',
  });
  assert.ok(emptyErrors.area);
  assert.ok(emptyErrors.condition);
  assert.ok(emptyErrors.zone);
  assert.ok(emptyErrors.phone);

  const validErrors = validateQuoteForm({
    area: '١٤٠',
    condition: 'على الطوب الأحمر / محارة',
    zone: 'التجمع الخامس',
    phone: '01012345678',
    note: 'عايز أبدأ بالسباكة',
  });
  assert.deepEqual(validErrors, {});
  assert.equal(normalizeDigits('٠٠٠٠٠٠٠٠٠٠'), '0000000000');
});

test('formatQuoteMessage and buildWhatsAppQuoteUrl include user details cleanly', () => {
  const values = {
    area: '140',
    condition: 'نصف تشطيب',
    zone: 'المعادي',
    phone: '01012345678',
    packagePreference: 'باقة لوكس',
    note: 'تعديل مطبخ أمريكاني',
  };
  const msg = formatQuoteMessage(values);
  assert.ok(msg.includes('140'));
  assert.ok(msg.includes('دار للتشطيب'));
  assert.ok(msg.includes('باقة لوكس'));
  const url = buildWhatsAppQuoteUrl(values);
  assert.ok(url.startsWith('https://wa.me/0000000000?text='));
});

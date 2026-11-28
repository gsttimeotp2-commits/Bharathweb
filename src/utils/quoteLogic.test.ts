import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBriefWhatsAppUrl,
  buildSubmittedBrief,
  calculateQuoteTotal,
  formatInr,
  normalizeIndianPhone,
  validateBriefInput,
  type ProjectBriefInput,
} from './quoteLogic';

const validBaseInput: ProjectBriefInput = {
  businessName: 'Sharma Fitness Hub',
  city: 'Jaipur',
  whatsapp: '9876543210',
  category: 'gym',
  customCategoryNote: '',
  planId: 'starter',
  selectedAddonIds: [],
  notes: 'Need membership plans and trainer timings.',
};

test('formatInr formats Indian rupee amounts cleanly', () => {
  assert.equal(formatInr(999), '₹999');
  assert.equal(formatInr(3499), '₹3,499');
});

test('calculateQuoteTotal defaults to ₹999 starter and sums selected add-ons', () => {
  const starterOnly = calculateQuoteTotal('starter', []);
  assert.equal(starterOnly.basePriceInr, 999);
  assert.equal(starterOnly.totalInr, 999);
  assert.equal(starterOnly.selectedAddons.length, 0);

  const withAddons = calculateQuoteTotal('starter', ['domain_setup', 'whatsapp_menu', 'domain_setup']);
  assert.equal(withAddons.addonsTotalInr, 798);
  assert.equal(withAddons.totalInr, 1797);
  assert.equal(withAddons.selectedAddons.length, 2);
});

test('normalizeIndianPhone handles +91 and leading zero prefixes', () => {
  assert.equal(normalizeIndianPhone('+91 98765 43210'), '9876543210');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('98765-43210'), '9876543210');
});

test('validateBriefInput rejects invalid fields and accepts valid Indian SMB input', () => {
  const emptyErrors = validateBriefInput({
    ...validBaseInput,
    businessName: ' ',
    city: '',
    whatsapp: '12345',
  });
  assert.ok(emptyErrors.businessName);
  assert.ok(emptyErrors.city);
  assert.ok(emptyErrors.whatsapp);

  const moreMissingNote = validateBriefInput({
    ...validBaseInput,
    category: 'more',
    customCategoryNote: '',
  });
  assert.ok(moreMissingNote.customCategoryNote);

  const okErrors = validateBriefInput(validBaseInput);
  assert.deepEqual(okErrors, {});
});

test('buildSubmittedBrief generates formatted WhatsApp brief and reference ID', () => {
  const fixedDate = new Date('2026-11-24T10:00:00.000Z');
  const brief = buildSubmittedBrief(
    {
      ...validBaseInput,
      whatsapp: '+91 98765 43210',
      selectedAddonIds: ['whatsapp_menu'],
    },
    fixedDate
  );

  assert.match(brief.referenceId, /^BW-\d{4}$/);
  assert.equal(brief.whatsapp, '+91 9876543210');
  assert.equal(brief.totalInr, 1298);
  assert.match(brief.whatsappMessage, /Sharma Fitness Hub/);
  assert.match(brief.whatsappMessage, /₹1,298/);

  const waUrl = buildBriefWhatsAppUrl(brief);
  assert.ok(waUrl.startsWith('https://wa.me/919595950825?text='));
  assert.match(decodeURIComponent(waUrl), /Sharma Fitness Hub/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOOTER_BRAND_COPY,
  FOOTER_EXPLORE_LINKS,
  FOOTER_SOLUTION_ITEMS,
  getLegalDocument,
  getSolutionFilterConfig,
} from './footerConfig';
import { BUSINESS_TEMPLATES } from '../data/templatesData';
import { filterTemplates } from './templateFilter';

test('footer brand copy matches exact requested headlines, tagline, status, and watermark', () => {
  assert.equal(
    FOOTER_BRAND_COPY.preFooterHeadline,
    'Launch your business website in 48 hours'
  );
  assert.equal(
    FOOTER_BRAND_COPY.preFooterSubtext,
    'Everything you need to get online starting at just ₹999'
  );
  assert.equal(FOOTER_BRAND_COPY.preFooterPrimaryCta, 'Get Your Website Now');
  assert.equal(
    FOOTER_BRAND_COPY.tagline,
    'Websites for Indian small businesses starting at ₹999'
  );
  assert.equal(FOOTER_BRAND_COPY.statusLabel, 'Accepting new projects');
  assert.equal(FOOTER_BRAND_COPY.copyright, '© 2026 Bharathweb India');
  assert.equal(FOOTER_BRAND_COPY.watermarkText, 'BHARATHWEB');
  assert.equal(FOOTER_BRAND_COPY.madeInIndiaLabel, 'Made in India 🇮🇳');
});

test('explore and solutions columns expose all 4 required links each', () => {
  assert.deepEqual(
    FOOTER_EXPLORE_LINKS.map((l) => l.label),
    ['Templates', 'Capabilities', 'Results', 'FAQ']
  );
  assert.deepEqual(
    FOOTER_SOLUTION_ITEMS.map((s) => s.label),
    ['Retail & Shops', 'Clinics & Doctors', 'Restaurants', 'Local Services']
  );
});

test('every footer solution maps to non-empty live templates', () => {
  for (const item of FOOTER_SOLUTION_ITEMS) {
    const config = getSolutionFilterConfig(item.id);
    const matched = filterTemplates(
      BUSINESS_TEMPLATES,
      config.categoryFilter,
      config.searchQuery
    );
    assert.ok(
      matched.length > 0,
      `Expected solution ${item.label} to match at least 1 template`
    );
  }
});

test('legal documents return privacy and terms content cleanly', () => {
  const privacy = getLegalDocument('privacy');
  const terms = getLegalDocument('terms');
  assert.equal(privacy.title, 'Privacy Policy');
  assert.equal(terms.title, 'Terms of Service');
  assert.ok(privacy.sections.length >= 3);
  assert.ok(terms.sections.length >= 3);
});

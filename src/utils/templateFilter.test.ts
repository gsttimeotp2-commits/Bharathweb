import test from 'node:test';
import assert from 'node:assert/strict';
import { BUSINESS_TEMPLATES } from '../data/templatesData';
import { createDefaultCustomization, resolveTemplateConfig } from './templateCustomizer';
import {
  TEMPLATE_CATEGORY_FILTERS,
  MOST_POPULAR_TEMPLATE_IDS,
  buildBookingWhatsAppUrl,
  filterTemplates,
  getFourAccentSwatches,
  getTemplateCornerBadge,
} from './templateFilter';

test('category filters partition all 10 templates cleanly without missing any template', () => {
  const nonAllFilters = TEMPLATE_CATEGORY_FILTERS.filter((f) => f.id !== 'all');
  const combinedIds = nonAllFilters.flatMap((f) => f.templateIds ?? []);

  assert.equal(combinedIds.length, 10);
  assert.equal(new Set(combinedIds).size, 10);
  assert.equal(filterTemplates(BUSINESS_TEMPLATES, 'all', '').length, 10);
  assert.equal(filterTemplates(BUSINESS_TEMPLATES, 'food-cafe', '').length, 2);
  assert.equal(filterTemplates(BUSINESS_TEMPLATES, 'fitness-wellness', '').length, 3);
  assert.equal(filterTemplates(BUSINESS_TEMPLATES, 'retail-lifestyle', '').length, 2);
  assert.equal(filterTemplates(BUSINESS_TEMPLATES, 'gaming-tech-edu', '').length, 3);
});

test('live search filters templates across category, brand name, and features', () => {
  const dentalMatches = filterTemplates(BUSINESS_TEMPLATES, 'all', 'Dental');
  assert.equal(dentalMatches.length, 1);
  assert.equal(dentalMatches[0].id, 'arogya-clinic');

  const cafeMatches = filterTemplates(BUSINESS_TEMPLATES, 'all', 'Café');
  assert.equal(cafeMatches.length, 1);
  assert.equal(cafeMatches[0].id, 'brew-house-cafe');

  const gymWithinFitness = filterTemplates(BUSINESS_TEMPLATES, 'fitness-wellness', 'Gym');
  assert.equal(gymWithinFitness.length, 1);
  assert.equal(gymWithinFitness[0].id, 'fitzone-gym');

  const emptyMatches = filterTemplates(BUSINESS_TEMPLATES, 'food-cafe', 'Gym');
  assert.equal(emptyMatches.length, 0);
});

test('Most Popular badges mark the exact 3 featured templates and swatch picker returns 4 accents', () => {
  assert.equal(MOST_POPULAR_TEMPLATE_IDS.has('brew-house-cafe'), true);
  assert.equal(MOST_POPULAR_TEMPLATE_IDS.has('arogya-clinic'), true);
  assert.equal(MOST_POPULAR_TEMPLATE_IDS.has('vastra-boutique'), true);
  assert.equal(MOST_POPULAR_TEMPLATE_IDS.size, 3);

  for (const tpl of BUSINESS_TEMPLATES) {
    assert.equal(getFourAccentSwatches(tpl).length, 4);
  }
});

test('buildBookingWhatsAppUrl formats custom template booking link for 919595950825', () => {
  const config = resolveTemplateConfig({
    ...createDefaultCustomization('brew-house-cafe'),
    brandName: 'Jaipur Roast Co.',
    tagline: 'Malviya Nagar, Jaipur · Craft Coffee & Bakes',
    customAccentHex: '#FACC15',
  });
  const url = buildBookingWhatsAppUrl(config);
  const decoded = decodeURIComponent(url);

  assert.ok(url.startsWith('https://wa.me/919595950825?text='));
  assert.match(decoded, /The Brew House/);
  assert.match(decoded, /Jaipur Roast Co\./);
  assert.match(decoded, /Malviya Nagar, Jaipur/);
  assert.match(decoded, /#FACC15/);
});

test('all 10 templates have distinct gold-gradient categorized corner badges', () => {
  const badges = BUSINESS_TEMPLATES.map((tpl) => getTemplateCornerBadge(tpl.id));
  const labels = badges.map((b) => b.label);

  assert.equal(badges.length, 10);
  assert.equal(new Set(labels).size, 10);
  for (const badge of badges) {
    assert.ok(badge.label.length > 0);
    assert.ok(badge.borderGradientClass.includes('from-'));
  }
});

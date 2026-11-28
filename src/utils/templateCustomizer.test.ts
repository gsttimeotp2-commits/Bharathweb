import test from 'node:test';
import assert from 'node:assert/strict';
import { BUSINESS_TEMPLATES } from '../data/templatesData';
import {
  createDefaultCustomization,
  generateStandaloneHtml,
  getContrastTextColor,
  resolveTemplateConfig,
} from './templateCustomizer';

test('all 10 Indian SMB templates include services, about, gallery, contact, and keyFeatures', () => {
  assert.equal(BUSINESS_TEMPLATES.length, 10);
  for (const tpl of BUSINESS_TEMPLATES) {
    assert.ok(tpl.services.length >= 3, `${tpl.id} should have at least 3 services`);
    assert.ok(tpl.about.story.length > 20, `${tpl.id} should have about story`);
    assert.equal(tpl.gallery.length, 4, `${tpl.id} should have 4 gallery items`);
    assert.ok(tpl.contact.phone.startsWith('+91'), `${tpl.id} should have Indian phone`);
    assert.ok(tpl.palettes.length >= 3, `${tpl.id} should have multiple palettes`);
    assert.ok(tpl.imageryPresets.length >= 3, `${tpl.id} should have multiple imagery presets`);
    assert.ok(tpl.keyFeatures.length >= 4, `${tpl.id} should have at least 4 keyFeatures`);
  }
});

test('resolveTemplateConfig applies custom colors, fonts, brand name, and imagery', () => {
  const base = createDefaultCustomization('brew-house-cafe');
  const customized = resolveTemplateConfig({
    ...base,
    brandName: 'Jaipur Chai House',
    fontId: 'studio',
    customAccentHex: '#FACC15',
    imageryPresetId: 'bakery-counter',
    customImageUrl: 'https://example.com/chai.jpg',
  });

  assert.equal(customized.brandName, 'Jaipur Chai House');
  assert.equal(customized.font.id, 'studio');
  assert.equal(customized.palette.accent, '#FACC15');
  assert.equal(customized.palette.accentText, '#090D16');
  assert.equal(customized.imageryPreset.id, 'bakery-counter');
  assert.equal(customized.customImageUrl, 'https://example.com/chai.jpg');
});

test('getContrastTextColor returns high-contrast foreground for dark and light accents', () => {
  assert.equal(getContrastTextColor('#FACC15'), '#090D16');
  assert.equal(getContrastTextColor('#7E2252'), '#FFFFFF');
});

test('generateStandaloneHtml outputs complete customized HTML with all 4 sections', () => {
  const config = resolveTemplateConfig({
    ...createDefaultCustomization('arogya-clinic'),
    brandName: 'Nirman Dental Care',
    customAccentHex: '#0D9488',
  });
  const html = generateStandaloneHtml(config);

  assert.match(html, /Nirman Dental Care/);
  assert.match(html, /#0D9488/);
  assert.match(html, /id="services"/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="gallery"/);
  assert.match(html, /id="contact"/);
  assert.match(html, /data-layout-variant="clinical-clean"/);
});

test('all 10 templates have unique layoutVariant designs and generate layout-specific HTML', () => {
  const variants = BUSINESS_TEMPLATES.map((t) => t.layoutVariant);
  assert.equal(new Set(variants).size, 10);

  for (const tpl of BUSINESS_TEMPLATES) {
    const html = generateStandaloneHtml(resolveTemplateConfig(createDefaultCustomization(tpl.id)));
    assert.match(html, new RegExp(`data-layout-variant="${tpl.layoutVariant}"`));
  }
});

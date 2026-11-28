import {
  BUSINESS_TEMPLATES,
  FONT_PAIRINGS,
  type BusinessTemplate,
  type ColorPaletteOption,
  type FontPairingId,
  type FontPairingOption,
  type ImageryPresetOption,
  type TemplateId,
} from '../data/templatesData';

export interface TemplateCustomization {
  templateId: TemplateId;
  brandName: string;
  tagline: string;
  paletteId: string;
  customAccentHex: string | null;
  fontId: FontPairingId;
  imageryPresetId: string;
  customImageUrl: string;
}

export interface ResolvedTemplateConfig {
  template: BusinessTemplate;
  brandName: string;
  tagline: string;
  palette: ColorPaletteOption;
  font: FontPairingOption;
  imageryPreset: ImageryPresetOption;
  customImageUrl: string;
}

export function getTemplateById(templateId: TemplateId): BusinessTemplate {
  return BUSINESS_TEMPLATES.find((t) => t.id === templateId) ?? BUSINESS_TEMPLATES[0];
}

export function createDefaultCustomization(templateId: TemplateId): TemplateCustomization {
  const template = getTemplateById(templateId);
  return {
    templateId: template.id,
    brandName: template.defaultBrandName,
    tagline: template.defaultTagline,
    paletteId: template.defaultPaletteId,
    customAccentHex: null,
    fontId: template.defaultFontId,
    imageryPresetId: template.defaultImageryId,
    customImageUrl: '',
  };
}

export function getContrastTextColor(hexColor: string): string {
  const clean = hexColor.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return '#090D16';
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#090D16' : '#FFFFFF';
}

export function resolveTemplateConfig(
  customization: TemplateCustomization
): ResolvedTemplateConfig {
  const template = getTemplateById(customization.templateId);
  const basePalette =
    template.palettes.find((p) => p.id === customization.paletteId) ?? template.palettes[0];

  const hasValidHex =
    typeof customization.customAccentHex === 'string' &&
    /^#[0-9a-fA-F]{6}$/.test(customization.customAccentHex);

  const palette: ColorPaletteOption = hasValidHex
    ? {
        ...basePalette,
        accent: customization.customAccentHex as string,
        accentText: getContrastTextColor(customization.customAccentHex as string),
      }
    : basePalette;

  const font = FONT_PAIRINGS.find((f) => f.id === customization.fontId) ?? FONT_PAIRINGS[0];
  const imageryPreset =
    template.imageryPresets.find((m) => m.id === customization.imageryPresetId) ??
    template.imageryPresets[0];

  return {
    template,
    brandName: customization.brandName.trim() || template.defaultBrandName,
    tagline: customization.tagline.trim() || template.defaultTagline,
    palette,
    font,
    imageryPreset,
    customImageUrl: customization.customImageUrl.trim(),
  };
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function generateStandaloneHtml(config: ResolvedTemplateConfig): string {
  const { template, brandName, tagline, palette, font } = config;
  const variant = template.layoutVariant;
  const isCenteredHero = variant === 'editorial-menu' || variant === 'soft-spa-arch';
  const isListLayout =
    variant === 'athletic-split' ||
    variant === 'clinical-clean' ||
    variant === 'academic-portal' ||
    variant === 'editorial-menu';
  const isTwoColGallery =
    variant === 'luxury-lookbook' || variant === 'editorial-menu' || variant === 'tech-catalog-grid';

  const servicesHtml = template.services
    .map((svc, idx) => {
      if (variant === 'editorial-menu') {
        return `
      <div class="menu-row">
        <div class="menu-line">
          <strong>${escapeHtml(svc.title)}</strong>
          <span class="dots"></span>
          <span class="price">${escapeHtml(svc.price)}</span>
        </div>
        <p>${escapeHtml(svc.description)}</p>
      </div>`;
      }
      if (variant === 'athletic-split' || variant === 'clinical-clean' || variant === 'academic-portal') {
        return `
      <div class="card row-card">
        <div>
          ${variant === 'athletic-split' ? `<span class="num">0${idx + 1}</span>` : ''}
          <h3>${escapeHtml(svc.title)}</h3>
          <p>${escapeHtml(svc.description)}</p>
        </div>
        <span class="price">${escapeHtml(svc.price)}</span>
      </div>`;
      }
      return `
      <div class="card">
        <div class="svc-head">
          <h3>${escapeHtml(svc.title)}</h3>
          <span class="price">${escapeHtml(svc.price)}</span>
        </div>
        <p>${escapeHtml(svc.description)}</p>
      </div>`;
    })
    .join('\n');

  const galleryHtml = template.gallery
    .map(
      (item) => `
      <div class="card">
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.caption)}</p>
      </div>`
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(brandName)} — ${escapeHtml(template.categoryLabel)}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${palette.background}; color: ${palette.text}; font-family: ${font.bodyFont}; line-height: 1.6; }
    h1, h2, h3, h4 { font-family: ${font.headingFont}; }
    .container { max-width: 1080px; margin: 0 auto; padding: 2rem 1.5rem; }
    header { border-bottom: 1px solid ${palette.border}; background: ${palette.surface}; padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; }
    nav a { color: ${palette.mutedText}; text-decoration: none; margin-left: 1.25rem; font-size: 0.9rem; }
    .hero { ${isCenteredHero ? 'text-align: center; max-width: 720px; margin: 0 auto;' : ''} }
    .btn { display: inline-block; background: ${palette.accent}; color: ${palette.accentText}; padding: 0.75rem 1.25rem; border-radius: ${variant === 'athletic-split' ? '0.2rem' : variant === 'soft-spa-arch' ? '999px' : '0.5rem'}; font-weight: 700; text-decoration: none; }
    .grid { display: grid; gap: 1rem; grid-template-columns: ${isListLayout ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))'}; margin-top: 1.25rem; }
    .gallery-grid { display: grid; gap: 1rem; grid-template-columns: repeat(${isTwoColGallery ? '2' : 'auto-fit, minmax(210px, 1fr)'}, minmax(0, 1fr)); margin-top: 1.25rem; }
    .card { background: ${palette.surface}; border: 1px solid ${palette.border}; ${variant === 'esports-hud' || variant === 'architectural-folio' ? `border-top: 2px solid ${palette.accent};` : ''} border-radius: ${variant === 'luxury-lookbook' ? '0' : '0.75rem'}; padding: 1.25rem; }
    .row-card { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
    .num { color: ${palette.accent}; font-weight: 800; margin-right: 0.5rem; }
    .menu-row { padding: 0.75rem 0; border-bottom: 1px solid ${palette.border}; }
    .menu-line { display: flex; align-items: baseline; gap: 0.5rem; }
    .dots { flex: 1; border-bottom: 1px dotted ${palette.border}; }
    .svc-head { display: flex; justify-content: space-between; gap: 0.5rem; align-items: baseline; margin-bottom: 0.5rem; }
    .price { color: ${palette.accent}; font-weight: 700; font-size: 0.875rem; white-space: nowrap; }
    section { padding: 3rem 0; border-bottom: 1px solid ${palette.border}; }
    p { color: ${palette.mutedText}; }
  </style>
</head>
<body data-layout-variant="${escapeHtml(variant)}">
  <header>
    <strong>${escapeHtml(brandName)}</strong>
    <nav>
      <a href="#services">Services</a>
      <a href="#about">About Us</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main class="container">
    <section class="hero">
      <p>${escapeHtml(tagline)}</p>
      <h1 style="font-size: 2.5rem; margin: 0.75rem 0;">${escapeHtml(template.heroHeadline)}</h1>
      <p style="margin-bottom: 1.5rem;">${escapeHtml(template.heroSubcopy)}</p>
      <a class="btn" href="#contact">${escapeHtml(template.ctaLabel)}</a>
    </section>
    <section id="services">
      <h2>Services</h2>
      <div class="grid">${servicesHtml}</div>
    </section>
    <section id="about">
      <h2>About Us</h2>
      <h3 style="margin: 0.5rem 0;">${escapeHtml(template.about.heading)}</h3>
      <p>${escapeHtml(template.about.story)}</p>
    </section>
    <section id="gallery">
      <h2>Gallery & Portfolio</h2>
      <div class="gallery-grid">${galleryHtml}</div>
    </section>
    <section id="contact">
      <h2>Contact Information</h2>
      <p>${escapeHtml(template.contact.address)}, ${escapeHtml(template.contact.city)}</p>
      <p>Phone: ${escapeHtml(template.contact.phone)} · Email: ${escapeHtml(template.contact.email)}</p>
      <p>Hours: ${escapeHtml(template.contact.hours)}</p>
    </section>
  </main>
</body>
</html>`;
}

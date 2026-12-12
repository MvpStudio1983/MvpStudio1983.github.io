import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { copy } from './content.mjs';

const output = fileURLToPath(new URL('../ContourRide/', import.meta.url));
const origin = 'https://mvpstudio1983.github.io';
const base = '/ContourRide/';
const languages = Object.keys(copy);
const products = { demo: '9mx1nxkztd6g', pro: '9pmhpnr9klxw' };
const localeDetails = {
  pl: ['Polski', 'pl-PL', 'PL'],
  en: ['English', 'en-US'],
  fr: ['Français', 'fr-FR'],
  es: ['Español', 'es-ES'],
  de: ['Deutsch', 'de-DE'],
};
const topicSections = {
  guides: ['gpx', 'komootGpx', 'device', 'edit', 'art', 'gravel', 'loops'],
  alternatives: ['komoot', 'rwgps', 'strava'],
};
const relatedTopics = {
  art: ['komoot', 'loops', 'gpx'],
  gpx: ['komootGpx', 'edit', 'device'],
  gravel: ['loops', 'edit', 'gpx'],
  loops: ['gravel', 'art', 'gpx'],
  edit: ['komootGpx', 'gpx', 'device'],
  komoot: ['komootGpx', 'art', 'gpx'],
  komootGpx: ['edit', 'device', 'komoot'],
  device: ['gpx', 'komootGpx', 'edit'],
  rwgps: ['edit', 'gpx', 'komoot'],
  strava: ['art', 'gpx', 'komoot'],
};
const releaseUrl = (product, language) => {
  const [, locale, market] = localeDetails[language];
  return `https://apps.microsoft.com/detail/${products[product]}?hl=${locale}${market ? '&gl=' + market : ''}`;
};
const pagePath = (language, key) => base + copy[language].pages[key].path;
const pageUrl = (language, key) => origin + pagePath(language, key);
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function actions(language) {
  const labels = copy[language].labels;
  return `<div class="actions">
    <a class="button button-primary" href="${escape(releaseUrl('demo', language))}">${labels.demo}</a>
    <a class="button button-secondary" href="${escape(releaseUrl('pro', language))}">${labels.pro}</a>
  </div>`;
}

function figure(language) {
  const { image } = copy[language];
  return `<figure class="app-preview">
    <img src="${base}assets/${image.file}" alt="${escape(image.alt)}" width="1366" height="768" fetchpriority="high">
    <figcaption>${image.caption} · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
  </figure>`;
}

function topicCards(language, section, keys) {
  const { labels, pages } = copy[language];
  return `<section class="section" id="${section}" aria-labelledby="${section}-title">
    <h2 id="${section}-title">${labels[section]}</h2>
    <div class="guide-grid">
      ${keys.filter(key => pages[key]).map(key => `<a class="guide-card" href="${pagePath(language, key)}">
        <h3>${pages[key].nav}</h3>
        <p>${pages[key].teaser}</p>
        <span class="guide-arrow" aria-hidden="true">→</span>
      </a>`).join('\n')}
    </div>
  </section>`;
}

function editionComparison(language) {
  const { labels, editions } = copy[language];
  return `<section class="section editions" id="microsoft-store" aria-labelledby="editions">
    <h2 id="editions">${labels.editions}</h2>
    <div class="edition-grid">
      ${Object.entries(editions).map(([key, edition]) => `<article class="edition">
        <h3>ContourRide ${key === 'demo' ? 'Demo' : 'Pro'}</h3>
        <p>${edition}</p>
        <a href="${escape(releaseUrl(key, language))}">${key === 'demo' ? labels.demo : labels.pro}</a>
      </article>`).join('\n')}
    </div>
  </section>`;
}

function home(language, page) {
  const { labels, features } = copy[language];
  return `<section class="hero">
    <div class="hero-copy">
      <p class="platform">Windows 10 / 11 · Microsoft Store</p>
      <h1>${page.heading}</h1>
      <p class="lead">${page.lead}</p>
      ${actions(language)}
    </div>
    ${figure(language)}
  </section>
  <section class="section" aria-labelledby="route-modes">
    <h2 id="route-modes">${labels.routeModes}</h2>
    <div class="feature-grid">
      ${features.map(([heading, description]) => `<article class="feature"><h3>${heading}</h3><p>${description}</p></article>`).join('\n')}
    </div>
    <p class="requirements">${labels.requirements}</p>
  </section>
  ${editionComparison(language)}
  ${Object.entries(topicSections).map(([section, keys]) => topicCards(language, section, keys)).join('\n  ')}`;
}

function guide(language, key) {
  const { labels, pages } = copy[language];
  const page = pages[key];
  const sourceLinks = page.sources ? `
    <section class="article-links" aria-labelledby="sources">
      <h2 id="sources">${labels.sources}</h2>
      <ul>${page.sources.map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('')}</ul>
    </section>` : '';
  return `<article class="guide">
    <div class="article-header">
      <a class="back" href="${pagePath(language, 'home')}">← ContourRide</a>
      <h1>${page.heading}</h1>
      <p class="lead">${page.lead}</p>
    </div>
    <section class="article-body">
      <h2>${page.stepsHeading}</h2>
      <ol class="steps">
        ${page.steps.map(([heading, paragraph]) => `<li><strong>${heading}</strong><p>${paragraph}</p></li>`).join('\n')}
      </ol>
      <h2>${page.noteHeading}</h2>
      <p>${page.note}</p>
    </section>${sourceLinks}
    <aside class="article-cta" aria-label="Microsoft Store">
      <h2>${labels.editions}</h2>${labels.appLanguage ? `\n      <p class="requirements">${labels.appLanguage}</p>` : ''}
      ${actions(language)}
    </aside>
    <nav class="article-links" aria-labelledby="related">
      <h2 id="related">${labels.related}</h2>
      <ul>${relatedTopics[key].filter(topic => pages[topic]).map(topic => `<li><a href="${pagePath(language, topic)}">${pages[topic].nav}</a></li>`).join('')}</ul>
    </nav>
  </article>`;
}

function render(language, key) {
  const { labels, pages, image } = copy[language];
  const page = pages[key];
  const url = pageUrl(language, key);
  const alternateLanguages = languages.filter(code => copy[code].pages[key]);
  const defaultLanguage = alternateLanguages.includes('en') ? 'en' : alternateLanguages[0];
  const title = escape(page.title);
  const description = escape(page.description);
  const structuredData = key === 'home' ? {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ContourRide',
    url,
    operatingSystem: 'Windows 10, Windows 11',
    applicationCategory: 'TravelApplication',
    description: page.description,
    screenshot: origin + base + 'assets/' + image.file,
    downloadUrl: releaseUrl('demo', language),
  } : {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url,
    name: page.title,
    description: page.description,
    inLanguage: language,
  };
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${language === 'pl' && key === 'home' ? '<meta name="google-site-verification" content="ZgZ03JBFTQxa0vkweUHmC1EJalXHgInArcWvalb57Pw">\n  ' : ''}<link rel="canonical" href="${url}">
  ${alternateLanguages.map(code => `<link rel="alternate" hreflang="${code}" href="${pageUrl(code, key)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${pageUrl(defaultLanguage, key)}">
  <meta property="og:type" content="${key === 'home' ? 'website' : 'article'}">
  <meta property="og:site_name" content="ContourRide">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin + base}assets/${image.file}">
  <meta property="og:image:alt" content="${escape(image.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${base}assets/icon.png" type="image/png">
  <link rel="stylesheet" href="${base}styles.css">
  <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>
</head>
<body>
  <a class="skip" href="#main">${labels.skip}</a>
  <header class="site-header">
    <div class="shell header-layout">
      <a class="brand" href="${pagePath(language, 'home')}"><img src="${base}assets/icon.png" alt="" width="34" height="34">ContourRide</a>
      <nav aria-label="${labels.navigation}">
        ${Object.keys(topicSections).map(section => `<a href="${pagePath(language, 'home')}#${section}">${labels[section + 'Nav']}</a>`).join('\n        ')}
      </nav>
      <nav class="language-nav" aria-label="${labels.languages}">
        ${languages.map(code => code === language
          ? `<span aria-current="true">${localeDetails[code][0]}</span>`
          : `<a href="${pagePath(code, copy[code].pages[key] ? key : 'home')}" hreflang="${code}" lang="${code}">${localeDetails[code][0]}</a>`).join('\n        ')}
      </nav>
    </div>
  </header>
  <main class="shell" id="main">
    ${key === 'home' ? home(language, page) : guide(language, key)}
  </main>
  <footer class="site-footer">
    <div class="shell footer-layout"><span>ContourRide · MVPStudio1983</span><a href="${pagePath(language, 'home')}#microsoft-store">Microsoft Store</a></div>
  </footer>
</body>
</html>
`;
}

const entries = [];
for (const language of languages) {
  for (const [key, page] of Object.entries(copy[language].pages)) {
    const folder = join(output, page.path);
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, 'index.html'), render(language, key));
    entries.push(pageUrl(language, key));
  }
}

await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile(join(output, 'sitemap.txt'), entries.join('\n') + '\n');
await readFile(join(output, 'styles.css'));
console.log(`Built ${entries.length} ContourRide pages.`);

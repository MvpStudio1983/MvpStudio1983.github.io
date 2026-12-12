import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import pl from './pl.mjs';
import en from './en.mjs';
import de from './de.mjs';
import fr from './fr.mjs';
import es from './es.mjs';
import it from './it.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://mvpstudio1983.github.io';
const base = '/Sciemniacz/';
const app = 'https://play.google.com/store/apps/details?id=pl.ciemniacz.game.adult';
const favicon = '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 96x96">';
const languages = { pl, en, de, fr, es, it };
const topics = [
  'home', 'rules', 'party', 'roles', 'words', 'three', 'device', 'categories', 'strategy',
  'largeGroup', 'offline', 'icebreaker',
];
const related = {
  rules: ['roles', 'words', 'strategy'],
  party: ['three', 'device', 'rules', 'largeGroup', 'icebreaker'],
  roles: ['words', 'rules', 'three', 'offline'],
  words: ['roles', 'categories', 'strategy', 'rules'],
  three: ['rules', 'strategy', 'party', 'largeGroup'],
  device: ['rules', 'party', 'three', 'offline'],
  categories: ['words', 'rules', 'party'],
  strategy: ['roles', 'words', 'rules'],
  largeGroup: ['party', 'icebreaker', 'rules'],
  offline: ['device', 'rules', 'words'],
  icebreaker: ['largeGroup', 'party', 'rules'],
};

function escape(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function route(language, topic) {
  const [slug] = languages[language].pages[topic];
  return base + (language === 'pl' ? '' : language + '/') + (slug ? slug + '/' : '');
}

function canonical(language, topic) {
  return origin + route(language, topic);
}

function imageFor(language) {
  const { image } = languages[language];
  return base + 'assets/' + (image?.file ?? { pl: 'hero-pl.png', en: 'hero-en.png' }[language] ?? 'app-showcase.jpg');
}

function play(language) {
  return app + '&hl=' + language;
}

function jsonLd(data) {
  return '<script type="application/ld+json">' + JSON.stringify({
    '@context': 'https://schema.org', ...data,
  }).replace(/</g, '\\u003c') + '</script>';
}

function metadata(language, topic) {
  const { locale, pages } = languages[language];
  const [, title, description] = pages[topic];
  const url = canonical(language, topic);
  const alternates = Object.keys(languages).map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + canonical(code, topic) + '">');
  return [
    '<link rel="canonical" href="' + url + '">',
    ...alternates,
    '<link rel="alternate" hreflang="x-default" href="' + canonical('pl', topic) + '">',
    '<meta property="og:type" content="' + (topic === 'home' ? 'website' : 'article') + '">',
    '<meta property="og:locale" content="' + locale + '">',
    '<meta property="og:title" content="' + escape(title) + '">',
    '<meta property="og:description" content="' + escape(description) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + origin + imageFor(language) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n');
}

function textMetadata(language, topic) {
  const [, title, description] = languages[language].pages[topic];
  return '<title>' + escape(title) + '</title>\n  <meta name="description" content="' + escape(description) + '">';
}

function topicLink(language, topic, label) {
  const [, title] = languages[language].pages[topic];
  return '<a href="' + route(language, topic) + '">' + escape(label ?? title) + '</a>';
}

function navigation(language, topic) {
  const { nav, pages } = languages[language];
  const targets = topic === 'home' ? topics.slice(1) : related[topic];
  return [
    '<section class="section section-alt" id="guides" aria-labelledby="guides-heading">',
    '  <div class="wrap">',
    '    <h2 id="guides-heading">' + escape(topic === 'home' ? nav.guides : nav.related) + '</h2>',
    '    <ul class="guide-links">',
    ...targets.map(target => '      <li>' + topicLink(language, target, pages[target][3]) + '</li>'),
    '    </ul>',
    '  </div>',
    '</section>',
  ].join('\n');
}

function languageLinks(language, topic) {
  return Object.entries(languages).map(([code, { label }]) =>
    '<a href="' + route(code, topic) + '" lang="' + code + '" hreflang="' + code + '"' +
    (code === language ? ' aria-current="page"' : '') + '>' + escape(label) + '</a>').join('\n  ');
}

function languageNavigation(language, topic) {
  return '<nav class="wrap language-nav" aria-label="' + escape(languages[language].nav.languages) +
    '">\n  ' + languageLinks(language, topic) + '\n</nav>';
}

function indentLines(content, indent) {
  return content.split('\n')
    .map(line => indent + line).join('\n');
}

function wordTables(groups, labels) {
  return groups.map(([category, entries]) => [
    '      <table class="word-table">',
    '        <caption>' + escape(category) + '</caption>',
    '        <thead><tr><th scope="col">' + escape(labels.word) + '</th><th scope="col">' + escape(labels.hint) + '</th></tr></thead>',
    '        <tbody>',
    ...entries.map(([word, hint]) =>
      '          <tr><th scope="row">' + escape(word) + '</th><td>' + escape(hint) + '</td></tr>'),
    '        </tbody>',
    '      </table>',
  ].join('\n')).join('\n');
}

function replaceMarked(html, name, content, indent) {
  const pattern = new RegExp('^ *<!-- SEO ' + name + ' -->[\\s\\S]*?<!-- /SEO ' + name + ' -->', 'm');
  const block = ['<!-- SEO ' + name + ' -->', content, '<!-- /SEO ' + name + ' -->'].join('\n');
  return html.replace(pattern, () => indentLines(block, indent));
}

function existingPage(path, language, topic) {
  let html = readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
  html = html.replace(/<title>[^<]*<\/title>\s*<meta name="description" content="[^"]*">/,
    () => textMetadata(language, topic))
    .replace(/\n{3,}/g, '\n')
    .replace(/styles\.css\?v=[^"]+/, 'styles.css?v=seo-20261208')
    .replace(/<link rel="icon" [^>]+>/, favicon)
    .replaceAll('href="' + app + '"', 'href="' + escape(play(language)) + '"')
    .replaceAll('"installUrl": "' + app + '"', '"installUrl": "' + play(language) + '"');
  if (!html.includes('<!-- SEO metadata -->')) {
    html = html.replace(/^ *<(?:link rel="(?:canonical|alternate)"|meta (?:property="og:|name="twitter:card"))[^\n]*\n/gm, '')
      .replace('</head>', '<!-- SEO metadata --><!-- /SEO metadata -->\n</head>')
      .replace('</main>', '<!-- SEO guides --><!-- /SEO guides -->\n  </main>')
      .replace('</footer>', '\n<!-- SEO languages --><!-- /SEO languages -->\n  </footer>');
  }
  html = replaceMarked(html, 'metadata', metadata(language, topic), '  ');
  html = replaceMarked(html, 'guides', navigation(language, topic), '    ');
  return replaceMarked(html, 'languages', languageNavigation(language, topic), '    ');
}

function generatedPage(language, topic) {
  const { name, nav, pages, wordLists, image } = languages[language];
  const [, title, description, heading, ...sections] = pages[topic];
  const home = topic === 'home';
  const showWordList = topic === 'words' && Boolean(wordLists);
  const wordsNav = nav.wordList;
  const homeGuide = wordLists ? 'roles' : 'rules';
  const homeGuideLabel = wordLists ? pages.roles[3] : nav.rules;
  const imageSize = image?.size ?? 900;
  const homeUrl = canonical(language, 'home');
  const url = canonical(language, topic);
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: nav.home, item: homeUrl },
      { '@type': 'ListItem', position: 2, name: heading, item: url },
    ],
  };
  const article = {
    '@type': 'Article', headline: heading, description, inLanguage: language,
    mainEntityOfPage: url, image: origin + imageFor(language),
    author: { '@type': 'Organization', name: 'MvpStudio1983', url: homeUrl },
  };
  const application = {
    '@type': 'SoftwareApplication', name, alternateName: 'Ściemniacz', url, description,
    operatingSystem: 'Android 8.0+', applicationCategory: 'GameApplication',
    inLanguage: Object.keys(languages), image: origin + imageFor(language),
    offers: { '@type': 'Offer', price: 0 }, installUrl: play(language),
  };
  const privacy = language === 'pl' ? base + 'polityka-prywatnosci/' : base + 'en/privacy/';
  const sectionList = sections.map(([title, ...paragraphs]) => [
    '      <h2>' + escape(title) + '</h2>',
    ...paragraphs.map(paragraph => '      <p>' + escape(paragraph) + '</p>'),
  ].join('\n')).join('\n');

  return [
    '<!doctype html>',
    '<!-- Generated by _seo/build.mjs. Edit the corresponding language file in _seo. -->',
    '<html lang="' + language + '">',
    '<head>',
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  ' + textMetadata(language, topic),
    '  <meta name="robots" content="index,follow,max-image-preview:large">',
    indentLines(metadata(language, topic), '  '),
    '  ' + favicon,
    '  <link rel="stylesheet" href="' + base + 'styles.css?v=seo-20261208">',
    '  ' + (home ? jsonLd(application) : jsonLd(article) + '\n  ' + jsonLd(breadcrumbs)),
    '</head>',
    '<body>',
    '  <a class="skip-link" href="#main">' + escape(nav.skip) + '</a>',
    '  <header class="site-header">',
    '    <nav class="wrap nav" aria-label="' + escape(nav.main) + '">',
    '      <a class="brand" href="' + route(language, 'home') + '" aria-label="' + escape(nav.home) + '"><img class="brand-icon" src="' + base + 'assets/app-icon.png" width="44" height="44" alt=""><span>' + escape(name) + '</span></a>',
    '      <div class="nav-links">' + topicLink(language, 'rules', nav.rules) + ' <a href="' + route(language, 'home') + '#guides">' + escape(nav.guides) + '</a> <a class="nav-download" href="' + escape(play(language)) + '">' + escape(nav.download) + '</a></div>',
    '    </nav>',
    '  </header>',
    '  <main id="main">',
    home ? '' : '    <nav class="wrap breadcrumbs" aria-label="' + escape(nav.breadcrumbs) + '">' + topicLink(language, 'home', nav.home) + ' / <span aria-current="page">' + escape(heading) + '</span></nav>',
    '    <section class="page-hero">',
    '      <div class="wrap' + (home ? ' hero-grid' : '') + '">',
    '        <div>',
    '          <h1>' + escape(heading) + '</h1>',
    '          <p class="lead">' + escape(description) + '</p>',
    '          <div class="actions"><a class="button button-primary" href="' + escape(play(language)) + '">Google Play</a>' +
      (home ? ' <a class="button button-secondary" href="' + route(language, homeGuide) + '">' + escape(homeGuideLabel) + '</a>' : '') +
      (showWordList ? ' <a class="button button-secondary" href="#' + escape(wordsNav.id) + '">' + escape(wordsNav.jump) + '</a>' : '') + '</div>',
    '        </div>',
    home ? '        <figure class="photo-frame square-frame"><img src="' + imageFor(language) + '" width="' + imageSize +
      '" height="' + imageSize + '" alt="' + escape(nav.image) + '"></figure>' : '',
    '      </div>',
    '    </section>',
    '    <article class="section section-alt"><div class="wrap prose">',
    showWordList ? '      <h2 class="word-list-heading" id="' + escape(wordsNav.id) + '">' + escape(wordsNav.title) +
      '</h2>\n' + wordTables(wordLists, wordsNav) : '',
    sectionList,
    '    </div></article>',
    indentLines(navigation(language, topic), '    '),
    '  </main>',
    '  <footer class="site-footer">',
    '    <div class="wrap footer-grid"><span>' + escape(name) + ' · MvpStudio1983</span><a href="' +
      privacy + '"' + (nav.privacyLanguage ? ' hreflang="' + escape(nav.privacyLanguage) + '"' : '') + '>' + escape(nav.privacy) + '</a></div>',
    indentLines(languageNavigation(language, topic), '    '),
    '  </footer>',
    '</body>',
    '</html>',
    '',
  ].filter((line, index, list) => line || index === list.length - 1).join('\n');
}

const urls = [];
for (const language of Object.keys(languages)) {
  for (const topic of topics) {
    const url = canonical(language, topic);
    if (urls.includes(url)) throw new Error('Duplicate route: ' + url);
    urls.push(url);
    const path = join(root, route(language, topic).slice(1), 'index.html');
    const preserve = ['pl', 'en'].includes(language) && ['home', 'rules', 'party'].includes(topic);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, preserve ? existingPage(path, language, topic) : generatedPage(language, topic));
  }
}

const sitemapUrls = [...urls, origin + base + 'polityka-prywatnosci/', origin + base + 'en/privacy/'];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(url => '  <url><loc>' + url + '</loc></url>'),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(root, 'Sciemniacz', 'sitemap.xml'), sitemap);
writeFileSync(join(root, 'sitemap.xml'), sitemap);
writeFileSync(join(root, 'Sciemniacz', 'sitemap.txt'), sitemapUrls.join('\n') + '\n');

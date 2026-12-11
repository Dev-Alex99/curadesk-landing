import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST_DIR = join(process.cwd(), 'dist');
const SITE_ORIGIN = 'https://curadesk.com.br';

const errors = [];

function fail(msg) {
  errors.push(msg);
}

// 1. Required files exist
const requiredFiles = [
  'index.html',
  'privacidade/index.html',
  '404.html',
  'robots.txt',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'og-image.png',
  'favicon.svg',
  'apple-touch-icon.png',
];

for (const file of requiredFiles) {
  const fullPath = join(DIST_DIR, file);
  if (!existsSync(fullPath)) {
    fail(`Missing required build artifact: dist/${file}`);
  }
}

// 2. Collect all HTML files in dist
function walkHtml(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkHtml(full, acc);
    } else if (entry.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

const htmlFiles = existsSync(DIST_DIR) ? walkHtml(DIST_DIR) : [];

// 3. Every <loc> in sitemap-0.xml maps to a built file and matches its <link rel="canonical"> exactly
const sitemapPath = join(DIST_DIR, 'sitemap-0.xml');
if (existsSync(sitemapPath)) {
  const sitemapXml = readFileSync(sitemapPath, 'utf8');
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (locs.length === 0) {
    fail('sitemap-0.xml contains zero <loc> entries');
  }
  for (const loc of locs) {
    if (!loc.startsWith(SITE_ORIGIN)) {
      fail(`Sitemap <loc> does not start with ${SITE_ORIGIN}: ${loc}`);
      continue;
    }
    const urlPath = loc.slice(SITE_ORIGIN.length) || '/';
    const filePath =
      urlPath === '/'
        ? join(DIST_DIR, 'index.html')
        : join(DIST_DIR, urlPath.replace(/^\/|\/$/g, ''), 'index.html');

    if (!existsSync(filePath)) {
      fail(`Sitemap <loc> ${loc} does not map to built file ${relative(DIST_DIR, filePath)}`);
      continue;
    }
    const html = readFileSync(filePath, 'utf8');
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canonicalMatch) {
      fail(`Built page ${relative(DIST_DIR, filePath)} is missing <link rel="canonical">`);
    } else if (canonicalMatch[1] !== loc) {
      fail(
        `Canonical mismatch in ${relative(DIST_DIR, filePath)}: expected ${loc}, got ${canonicalMatch[1]}`
      );
    }
  }
}

// 4. 404.html has noindex and NO <link rel="canonical">
const notFoundPath = join(DIST_DIR, '404.html');
if (existsSync(notFoundPath)) {
  const html404 = readFileSync(notFoundPath, 'utf8');
  if (!/meta\s+name="robots"\s+content="[^"]*noindex/i.test(html404)) {
    fail('dist/404.html must contain a noindex robots meta tag');
  }
  if (/<link\s+rel="canonical"/i.test(html404)) {
    fail('dist/404.html must NOT contain <link rel="canonical">');
  }
}

// 5. Forbidden string leaks across dist/**/*.html
const forbiddenTerms = [
  'localhost',
  '127.0.0.1',
  'TODO',
  'FIXME',
  'SBIS',
  'CFM',
  'googletagmanager',
  'facebook.net',
  'hotjar',
];

for (const file of htmlFiles) {
  const content = readFileSync(file, 'utf8');
  for (const term of forbiddenTerms) {
    if (content.includes(term)) {
      fail(`Forbidden term "${term}" found in dist/${relative(DIST_DIR, file)}`);
    }
  }
}

// 6. Required links/identifiers in dist/index.html
const indexPath = join(DIST_DIR, 'index.html');
if (existsSync(indexPath)) {
  const indexHtml = readFileSync(indexPath, 'utf8');
  for (const required of ['app.curadesk.com.br', '5573982318417']) {
    if (!indexHtml.includes(required)) {
      fail(`Required string "${required}" missing from dist/index.html`);
    }
  }
}

if (errors.length > 0) {
  console.error('verify-dist failed:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`verify-dist passed (${htmlFiles.length} HTML pages, ${requiredFiles.length} required artifacts verified).`);

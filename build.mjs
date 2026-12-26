// Keep both handoffs intact; install shared controls only in the published copy.
import { cp, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('.', import.meta.url);
const source = new URL('src/', root);
const dist = new URL('dist', root);
const review = 'https://jojo-portfolio-review.maxwell-tian.chatgpt.site';
const origin = 'https://xujinghui.com.cn';
const pages = ['', 'career/', 'research/', 'talks/', 'projects/yongle/', 'contact/'];
const redirects = ['projects/', 'media/'];
const classic = ['', 'career/', 'talks/', 'media/', 'projects/', 'projects/yongle/', 'contact/'];
const modernEquivalent = { 'media/': 'talks/#media', 'projects/': 'career/#projects' };

function withSwitch(html, simple, destination) {
  const anchor = html.includes('class="hero-header"')
    ? '<div class="header-nav-col">'
    : '<button class="menu-toggle"';
  if (!html.includes(anchor)) throw new Error('Missing header for ' + destination);
  const label = simple ? '切换到新版' : '切换到简约版';
  const control = '<a class="edition-switch" role="switch" aria-checked="' + simple +
    '" title="' + label + '" href="/' + destination +
    '">简约版<span aria-hidden="true"></span></a>';
  return html.replace('</head>', '<link rel="stylesheet" href="/edition.css">\n' +
    '<script defer src="/edition.js"></script>\n</head>').replace(anchor, control + anchor);
}

async function build(output) {
  const simpleRoot = new URL('simple/', output);
  await cp(source, output, { recursive: true, filter: path => !path.endsWith('.DS_Store') });
  await cp(new URL('ui/', root), output, { recursive: true, filter: path => !path.endsWith('.DS_Store') });
  for (const path of [...pages, ...redirects]) {
    const file = new URL(path + 'index.html', output);
    const html = await readFile(file, 'utf8');
    let normalized = html.replaceAll(review + '/', origin + '/');
    if (!path && !normalized.includes('rel="canonical"')) {
      normalized = normalized.replace('</title>', '</title>\n  <link rel="canonical" href="' + origin + '/">');
    }
    if (!normalized.includes('rel="canonical" href="' + origin + '/') || normalized.includes(review)) {
      throw new Error('Check canonical and preview URLs in /' + path);
    }
    if (pages.includes(path)) {
      const target = path === 'research/' ? 'career/#papers' : path;
      normalized = withSwitch(normalized, false, 'simple/' + target);
    }
    await writeFile(file, normalized);
  }

  // Keep the designer's typography, logo, portrait and photos at their shared URLs.
  // Navigation and the simple edition's own script and styles stay under /simple/.
  await cp(new URL('simple/', root), simpleRoot, { recursive: true, filter: path => !path.endsWith('.DS_Store') });
  for (const path of classic) {
    const file = new URL(path + 'index.html', simpleRoot);
    const destination = modernEquivalent[path] ?? path;
    const canonical = origin + '/' + destination.split('#')[0];
    const html = (await readFile(file, 'utf8'))
      .replace(/(href|src)="\/(?!\/|assets\/|archive\.css")/g, '$1="/simple/')
      .replace(/<link rel="canonical" [^>]+>/, '<link rel="canonical" href="' + canonical + '">')
      .replace(/<meta property="og:url" [^>]+>/, '<meta property="og:url" content="' + canonical + '">');
    await writeFile(file, withSwitch(html, true, destination));
  }

  const urls = pages.map(path => '  <url><loc>' + origin + '/' + path + '</loc></url>');
  await writeFile(new URL('sitemap.xml', output), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, '</urlset>', ''
  ].join('\n'));
  await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
}

// Build from an empty directory. Only swap dist after both editions pass validation.
const stage = pathToFileURL(await mkdtemp(new URL('.build-', root)) + '/');
const next = new URL('next/', stage);
const previous = new URL('previous', stage);
let restorePrevious = false;
try {
  await build(next);
  try {
    await rename(dist, previous);
    restorePrevious = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  await rename(next, dist);
  restorePrevious = false;
} finally {
  // If restoring also fails, leave the previous build in place for recovery.
  if (restorePrevious) await rename(previous, dist);
  await rm(stage, { recursive: true, force: true });
}

console.log('Built ' + pages.length + ' default pages, ' + classic.length + ' simple pages and ' +
  redirects.length + ' redirects in ' + fileURLToPath(dist));

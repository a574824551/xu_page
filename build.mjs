// The designer supplied a standalone static site. Keep src/ identical to the
// handoff and change only public URL metadata when generating dist/.
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('.', import.meta.url);
const source = new URL('src/', root);
const output = new URL('dist/', root);
const review = 'https://jojo-portfolio-review.maxwell-tian.chatgpt.site';
const origin = 'https://xujinghui.com.cn';
const pages = ['', 'career/', 'research/', 'talks/', 'projects/yongle/', 'contact/'];
const redirects = ['projects/', 'media/'];

await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true, filter: path => !path.endsWith('.DS_Store') });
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
  await writeFile(file, normalized);
}

const urls = pages.map(path => '  <url><loc>' + origin + '/' + path + '</loc></url>');
await writeFile(new URL('sitemap.xml', output), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls, '</urlset>', ''
].join('\n'));
await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
console.log('Built ' + pages.length + ' pages and ' + redirects.length + ' redirects in ' + fileURLToPath(output));

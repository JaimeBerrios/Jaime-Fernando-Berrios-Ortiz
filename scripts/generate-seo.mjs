import { mkdir, readFile, writeFile } from 'node:fs/promises';

const domain = 'https://www.jaimeberrios.com';
const pages = JSON.parse(await readFile('src/pages.json', 'utf8'));
const slugs = ['', 'blog', ...pages.filter(page => !page.draft).map(page => page.slug)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${slugs.map(slug => `  <url><loc>${domain}/${slug}</loc></url>`).join('\n')}
</urlset>
`;

await mkdir('public', { recursive: true });
await writeFile('public/sitemap.xml', sitemap);
await writeFile('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap.xml\n`);
console.log(`Generated robots.txt and sitemap.xml with ${slugs.length} published URLs.`);

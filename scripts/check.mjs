import { readFile, readdir, access } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { join } from 'node:path';
async function walk(path) { const result=[]; for (const entry of await readdir(path,{withFileTypes:true})) { const full=join(path,entry.name); if(entry.isDirectory()) result.push(...await walk(full)); else result.push(full); } return result; }
const files = await walk('dist');
const htmlFiles = files.filter(file=>file.endsWith('.html'));
const failures=[];
for (const file of htmlFiles) {
  const html=await readFile(file,'utf8');
  assert(!/BootstrapMade|iPortfolio|assets\/vendor|data-aos|glightbox|isotope/i.test(html),`Template remains in ${file}`);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`Expected one h1 in ${file}`);
  assert(html.includes('rel="canonical"'),`Missing canonical in ${file}`);
  assert(!html.includes('<!--page-content-->'),`Unrendered page ${file}`);
  for(const match of html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
    const href=match[1]; if(!href.startsWith('/')) continue;
    const [path,hash]=href.split('#');
    const target=path==='/'?'dist/index.html':/\.[a-z0-9]+$/i.test(path)?'dist'+path:'dist'+path+'/index.html';
    try { await access(target); if(hash && target.endsWith('.html')) { const content=await readFile(target,'utf8'); assert(content.includes(`id="${hash}"`)); } }
    catch { failures.push(`${file}: ${href}`); }
  }
}
assert.deepEqual(failures,[],`Broken internal links: ${failures.join(', ')}`);
const sitemap=await readFile('dist/sitemap.xml','utf8');
assert(!sitemap.includes('congreso'),'Draft must not be in sitemap');
assert(!files.some(file=>/informacion\.md|migration-backup|Readme\.txt|vendor/.test(file)),'Private or legacy files in output');
console.log(`Checked ${htmlFiles.length} HTML files: prerendering, internal links, assets, headings, metadata and template removal OK.`);

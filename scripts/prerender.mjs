import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { render } from '../.render/render.js';

const pages = JSON.parse(await readFile('src/pages.json', 'utf8'));
const shell = await readFile('dist/index.html', 'utf8');
const domain = 'https://www.jaimeberrios.com';
const routes = [{slug:'',title:'Jaime Berrios | Sistemas, soporte y desarrollo web',description:'Sistemas, soporte técnico, infraestructura, desarrollo web y analítica digital. Conoce el trabajo de Jaime Fernando Berrios Ortiz, desde San Miguel, El Salvador.'},{slug:'blog',title:'Notas técnicas | Jaime Berrios',description:'Aprendizajes prácticos sobre soporte, sistemas, desarrollo web y medición digital.'},...pages,{slug:'404',title:'Página no encontrada | Jaime Berrios',description:'Vuelve al portafolio de Jaime Berrios.'}];
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for (const page of routes) {
  const path = page.slug ? '/'+page.slug : '/';
  const url = domain+path;
  const schema = page.kind === 'article' ? {'@context':'https://schema.org','@type':'BlogPosting',headline:page.title,description:page.description,author:{'@type':'Person',name:'Jaime Fernando Berrios Ortiz',url:domain},datePublished:'2026-08-11',url} : {'@context':'https://schema.org','@type':page.slug ? 'WebPage' : 'Person',name:page.slug ? page.title : 'Jaime Fernando Berrios Ortiz',description:page.description,url};
  const head = `<title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"><link rel="canonical" href="${url}"><meta name="robots" content="${page.draft || page.slug === '404' ? 'noindex, follow' : 'index, follow'}"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="${page.kind === 'article' ? 'article' : 'website'}"><meta property="og:image" content="${domain}/assets/img/jaime-berrios-perfil-profesional.jpg"><meta name="twitter:card" content="summary"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`;
  const html = shell.replace(/<title>.*?<\/title>/, '').replace('<!--page-head-->',head).replace('<!--page-content-->',render(path));
  const target = page.slug ? `dist/${page.slug}/index.html` : 'dist/index.html';
  await mkdir(dirname(target),{recursive:true}); await writeFile(target,html);
  if(page.slug) await writeFile(`dist/${page.slug}.html`,html);
}
console.log(`Prerendered ${routes.length} pages, clean URLs and .html aliases.`);

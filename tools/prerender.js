// Copies the lists that the page's script builds into index.html itself, so that
// search engines, link previews and readers without JavaScript see the same content.
// Run after changing the arrays in index.html:  node tools/prerender.js
const { chromium } = require('playwright');
const { readFileSync, writeFileSync } = require('node:fs');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

const file = path.join(__dirname, '..', 'index.html');
const ids = ['pins', 'older', 'facts', 'types', 'quotes', 'plist', 'upd'];

(async () => {
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(file).href, { waitUntil: 'domcontentloaded' });
const html = await page.evaluate(ids => Object.fromEntries(ids.map(id => {
  const el = document.getElementById(id);
  el.querySelectorAll('*').forEach(n => n.childNodes.forEach(c => c.nodeType === 8 && c.remove()));
  return [id, [...el.childNodes].filter(c => c.nodeType !== 8).map(c => c.nodeType === 1 ? c.outerHTML : c.textContent.replace(/[&<>]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]))).join('')];
})), ids);
await browser.close();

let src = readFileSync(file, 'utf8');
for (const id of ids) {
  const re = new RegExp(`<!--s:${id}-->[\\s\\S]*?<!--e:${id}-->`);
  if (!re.test(src)) throw new Error(`marker for ${id} missing`);
  src = src.replace(re, () => `<!--s:${id}-->${html[id]}<!--e:${id}-->`);
}
writeFileSync(file, src);
console.log('Prerendered:', ids.join(', '));
})();

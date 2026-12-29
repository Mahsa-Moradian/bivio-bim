// node scripts/quality/example.js REPO [check]
// The first page shows an example plan also without JavaScript. This writes that plan (as app.js draws it for a new visitor) into index.html and, in Italian, into app.js.
// Run it after a change to the plans or courses when visitor.js says that the example without JavaScript is old; then rebuild.
const {chromium} = require('playwright'), fs = require('fs'), path = require('path'), {serve} = require('./serve.js');
const IDS = ['startPreview', 'startFirst', 'startSum'];
const drawn = async (b, base, h, js) => { const c = await b.newContext({locale: h ? 'it-IT' : 'en-GB', javaScriptEnabled: js}); await c.route(u => !u.href.startsWith(base), r => r.abort());
  const p = await c.newPage(); await p.goto(base + '/' + h); if (js) await p.waitForSelector('#startPreview[data-ready]',{state:'attached'});
  const o = {}; for (const id of IDS) o[id] = (await p.locator('#' + id).innerHTML()).replace(/ data-course="\d+"/g, '').replace(/\s*\n\s*/g, ' ').trim(); await c.close(); return o; };
module.exports = {drawn, IDS};
if (require.main === module) (async () => {
  const root = path.resolve(process.argv[2] || '.'), s = await serve(root), b = await chromium.launch();
  const en = await drawn(b, s.base, '', true), it = await drawn(b, s.base, 'it/', true); await b.close(); s.close();
  const I = path.join(root, 'index.html'), A = path.join(root, 'app.js'); let h = fs.readFileSync(I, 'utf8'), a = fs.readFileSync(A, 'utf8');
  // links in the Italian page are written from the home page; the build gives them ../
  for (const [id, tag] of [['startPreview', 'ol'], ['startFirst', 'p'], ['startSum', 'p']]) h = h.replace(new RegExp(`(<${tag}[^>]* id="${id}"[^>]*>|<${tag} id="${id}">)[\\s\\S]*?</${tag}>(?=\\n|<p id=|</div>)`), (m, o) => o + en[id] + `</${tag}>`);
  a = a.replace(/Object\.assign\(IT_STATIC, \{"#startPreview".*\n/, ''); 
  a = a.replace('// Newsletter sign-up pages', () => 'Object.assign(IT_STATIC, ' + JSON.stringify(Object.fromEntries(IDS.map(i => ['#' + i, it[i]]))) + ');\n// Newsletter sign-up pages');
  fs.writeFileSync(I, h); fs.writeFileSync(A, a); console.log('example plan written; now run node scripts/build-pages.js');
})();

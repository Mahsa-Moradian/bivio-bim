'use strict';
// "The path of a file" through a CDE: the graphic of the CDE guide (English and Italian). Used by question-cards.js.
// Original drawing and icons. The same small house goes from a sketch, to a shared sheet, to an approved sheet.
// Read on 30 Dec 2026: the contents list of ISO 19650-1:2018 (names of the states only), and UK BIM Framework Guidance Part C (Figure 2, Tables 3 and 4)
// for who approves and what happens after a "no". The text of the standard was not read: do not cite its clauses for what they say.
// ISO/DIS 19650-1 (second edition) is in preparation: check the states again when it is published.
const SRC = {
  iso: 'https://webstore.ansi.org/preview-pages/ISO/preview_ISO+19650-1-2018.pdf',
  partC: 'https://www.ukbimframework.org/wp-content/uploads/2021/02/Guidance-Part-C_Facilitating-the-common-data-environment-workflow-and-technical-solutions_Edition-1.pdf',
  dis: 'https://www.iso.org/standard/89703.html'
};
const CSS = `<style>
.fp{margin:16px 0 32px}.fp>h3{font-size:var(--s19);line-height:26px;margin:0 0 20px}
.fp .flow{list-style:none;margin:0;padding:0;display:grid;position:relative}
.fp .c{background:var(--a2);border-radius:12px}.fp .c svg{display:block;width:88px;height:88px}.fp .c h4{font-size:var(--s24);line-height:28px;margin:0}.fp .c p{margin:0;font-size:16px;line-height:22px;text-wrap:balance}
.fp svg .p{fill:#fff;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round}.fp svg .l{fill:none;stroke:var(--ink);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.fp svg .b{fill:var(--accent)}.fp svg .w{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.fp svg .g{fill:none;stroke:#8fb0dc;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.fp .k{position:relative}.fp .k p{margin:0;font-size:16px;line-height:20px;font-weight:600}.fp .k p span{display:block;text-wrap:balance}.fp .bd{position:absolute;width:40px;height:40px;border-radius:50%;background:var(--accent)}.fp .bd svg{display:block;width:40px;height:40px}
.fp .ar{position:absolute;color:var(--ink)}.fp .ar::before,.fp .ar::after{content:"";position:absolute;background:currentColor}
.fp .back{font-size:16px;line-height:20px;font-weight:600}.fp .back svg{display:block;fill:var(--line);stroke:none}.fp .back span{text-wrap:balance}
.fp .arc{display:flex;align-items:center;gap:16px;background:#f5f6f6;border-radius:12px;padding:16px 24px;margin:24px 0 8px;color:var(--soft);font-size:16px;line-height:22px}.fp .arc svg{flex:none;width:40px;height:40px}.fp .arc svg *{stroke:var(--soft)}.fp .arc b{color:var(--ink);font-size:var(--s19);margin-right:12px}
.fp .more>summary{min-height:48px;display:flex;align-items:center;color:var(--accent)}.fp .more>summary::before{flex:none;margin-bottom:0}.fp .more h4{margin:24px 0 8px;font-size:var(--s19);line-height:24px}.fp .more p{margin:8px 0}.fp summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}
@media(min-width:861px){
.fp .flow{grid-template-columns:minmax(0,1fr) 114px minmax(0,1fr) 114px minmax(0,1fr)}
.fp .c{padding:28px 6px 24px;text-align:center}.fp .c svg{margin:0 auto 16px}.fp .c h4{margin-bottom:8px}
.fp .k{display:flex;flex-direction:column;padding-top:112px;text-align:center}.fp .ar{left:6px;right:6px;top:59px;height:26px}.fp .ar::before{left:0;right:18px;top:9px;height:8px}.fp .ar::after{right:0;top:0;width:20px;height:26px;clip-path:polygon(0 0,100% 50%,0 100%)}.fp .bd{left:37px;top:52px}
.fp .tail{flex:1;width:36px;margin:14px auto -1px;background:var(--line);border-radius:4px 4px 0 0}
.fp .back{grid-column:1/-1;position:relative;height:88px}.fp .back .h{width:100%;height:88px}.fp .back .s{display:none}.fp .back span{position:absolute;left:14.500%;width:52%;top:48px;height:36px;display:grid;place-items:center}}
@media(max-width:860px){
.fp .flow{grid-template-columns:minmax(0,1fr) 18px;column-gap:22px}
.fp .c,.fp .k{grid-column:1}.fp .c{display:grid;grid-template-columns:60px minmax(0,1fr);column-gap:12px;align-content:center;min-height:120px;padding:16px 12px}.fp .c svg{width:60px;height:60px;grid-row:1/3;align-self:center}.fp .c h4{font-size:var(--s22);line-height:26px;align-self:end;margin-bottom:4px}
.fp .k{min-height:112px;display:flex;align-items:center;padding-left:84px;box-sizing:border-box}.fp .k1 p{margin-top:-20px}.fp .k2{align-items:flex-start;min-height:164px;padding-top:28px;padding-bottom:88px}
.fp .ar{left:29px;top:8px;bottom:8px;width:26px}.fp .ar::before{left:9px;top:0;bottom:18px;width:8px}.fp .ar::after{left:0;bottom:0;width:26px;height:20px;clip-path:polygon(0 0,100% 0,50% 100%)}.fp .bd{left:22px;top:26px}
.fp .back{display:contents}.fp .back .h,.fp .tail{display:none}
.fp .back .s{grid-column:2;grid-row:1/5;background:var(--line);border-radius:0 12px 0 0;margin:50px 0 36px;position:relative}.fp .back .u{position:absolute;right:100%;top:-10px;width:20px;height:40px;margin-right:-1px}
.fp .back span{grid-column:1/3;grid-row:4;align-self:end;margin:0 0 16px 84px;background:var(--line);border-radius:12px 0 12px 12px;padding:10px 12px;z-index:1}
.fp .c1{grid-row:1}.fp .k1{grid-row:2}.fp .c2{grid-row:3}.fp .k2{grid-row:4}.fp .c3{grid-row:5}
.fp .arc{padding:16px 12px;gap:12px;margin-right:40px}.fp .arc svg{margin:0 10px}.fp .arc b{display:block}}
.fp.wait .ar,.fp.wait .bd{opacity:0}
@media(prefers-reduced-motion:no-preference){.fp.go .ar{animation:fpr .5s ease-out both}.fp.go .bd{animation:fpo .3s .4s both}.fp.go .k2 .ar{animation-delay:.5s}.fp.go .k2 .bd{animation-delay:.9s}}
@media(prefers-reduced-motion:no-preference) and (max-width:860px){.fp.go .ar{animation-name:fpd}}
@keyframes fpr{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@keyframes fpd{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}@keyframes fpo{from{opacity:0}}
@media print{.fp .ar,.fp .bd{opacity:1!important;animation:none!important}}
</style>`;

const svg = (box, inner, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${box}" aria-hidden="true" focusable="false">${inner}</svg>`;
const ICON = {
  // a sheet with a house that is only half drawn, and the pencil that is drawing it
  wip: svg('0 0 88 88', '<path class="p" d="M12 10h48v68H12z"/><path class="g" d="M23 40 36 29l13 11"/><path class="l" d="M26 41v17h9"/><path class="b" d="M77.500 33.500l6 6L55 68l-9 3 3-9z"/><path class="w" style="stroke-width:2" d="M72 39l6 6"/>'),
  // the same house on two sheets: two teams look at one file
  sha: svg('0 0 88 88', '<path class="p" d="M34 8h44v58H34z"/><path class="g" d="M62 22h8M62 30h8M66 38h4"/><path class="p" d="M10 22h46v58H10z"/><path class="l" d="M20 50l13-11 13 11M23 49v17h20V49"/><path class="b" d="M29 55h8v11h-8z"/>'),
  // the finished house, with the seal of approval
  pub: svg('0 0 88 88', '<path class="p" d="M14 8h52v70H14z"/><path class="b" d="M24 37l16-14 16 14v21H24z"/><path d="M36 44h8v14h-8z" fill="#fff"/><path class="l" d="M24 67h18"/><circle class="b" cx="66" cy="66" r="15" stroke="#fff" stroke-width="3"/><path class="w" d="M59.500 66.500l4.500 4.500 8.500-9"/>'),
  arc: svg('0 0 40 40', '<path class="l" style="stroke-width:2" d="M5 8h30v8H5zM8 16v17h24V16M16 23h8"/>'),
  ok: svg('0 0 44 44', '<path class="w" style="stroke-width:4" d="M13 23l6.500 6.500L31.500 16"/>')
};
// Runs in the page: the arrows appear once, when the graphic comes into view. Nothing waits for it, and it does nothing with "reduce motion".
function client(){
  const box = document.getElementById('file-path');
  if (!('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion:no-preference)').matches) return;
  box.classList.add('wait');
  new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)){ io.disconnect(); box.classList.replace('wait', 'go'); } }, {rootMargin: '0px 0px -30% 0px'}).observe(box);
}

// table: the old table of states with the Italian ones; uni: the text and the source of the Italian states.
function cdeRoute({tr, esc, table, uni}){
  const a = (k, text) => `<a href="${esc(SRC[k])}" rel="noopener">${text}</a>`;
  const wip = tr('Work in progress','In lavorazione'), sha = tr('Shared','Condiviso'), pub = tr('Published','Pubblicato'), arc = tr('Archive','Archivio');
  const card = (n, icon, title, who) => `<li class="c c${n}">${icon}<h4>${title}</h4><p>${who}</p></li>`;
  const check = (n, text) => `<li class="k k${n}"><i class="ar" aria-hidden="true"></i><span class="bd">${ICON.ok}</span><p>${text}</p>${n === 2 ? '<i class="tail" aria-hidden="true"></i>' : ''}</li>`;
  return `${CSS}
<section class="fp" id="file-path"><h3>${tr('The path of a file: it moves on only after a check.','Il percorso di un file: va avanti solo dopo un controllo.')}</h3>
<ol class="flow">
${card(1, ICON.wip, wip, tr('Only your team sees it','Lo vede solo il tuo team'))}
${check(1, tr('your team approves','il tuo team approva'))}
${card(2, ICON.sha, sha, tr('Other teams see it too','Lo vedono gli altri team'))}
${check(2, tr('<span>lead designer or contractor authorises,</span> <span>client accepts</span>','<span>il capofila autorizza,</span> <span>il committente accetta</span>'))}
${card(3, ICON.pub, pub, tr('Approved for use: design, construction or operation','Approvato per l’uso: progettazione, costruzione o gestione'))}
<li class="back">${svg('0 0 810 88', '<path d="M541 0h36v60a24 24 0 0 1-24 24H103a24 24 0 0 1-24-24V36H63L97 4l34 32h-16v4a8 8 0 0 0 8 8h410a8 8 0 0 0 8-8z"/>', 'h')}<i class="s" aria-hidden="true">${svg('0 0 24 48', '<path d="M16 0v12h8v24h-8v12L0 24z"/>', 'u')}</i><span>${tr('Not approved: back to work in progress','Non approvato: torna in lavorazione')}</span></li>
</ol>
<div class="arc">${ICON.arc}<div><b>${arc}</b>${tr('History of shared and published files','Storia dei file condivisi e pubblicati')}</div></div>
<details class="more"><summary>${tr('More: examples, table and sources','Di più: esempi, tabella e fonti')}</summary>
<h4>${tr('Examples','Esempi')}</h4>
<ul class="facts"><li><b>${wip}:</b> ${tr('the MEP team is still moving the ducts on the second floor.','il team impianti sta ancora spostando i canali del secondo piano.')}</li>
<li><b>${sha}:</b> ${tr('the structural team opens the MEP model and finds a duct that crosses a beam. The MEP team corrects it in a new revision.','il team strutture apre il modello impianti e trova un canale che attraversa una trave. Il team impianti lo corregge in una nuova revisione.')}</li>
<li><b>${pub}:</b> ${tr('the site team builds from the authorised drawing.','la squadra in cantiere costruisce con il disegno autorizzato.')}</li>
<li><b>${arc}:</b> ${tr('months later, someone asks which drawing was valid in May.','mesi dopo, qualcuno chiede quale disegno era valido a maggio.')}</li></ul>
<h4>${tr('The states in a table, with the Italian ones','Gli stati in una tabella, con quelli italiani')}</h4>
${table}
${uni.text}
<h4>${tr('Sources','Fonti')}</h4>
<p class="small muted">${tr(`Names of the four states: titles of clauses 12.2, 12.4, 12.6 and 12.7 in the ${a('iso','contents list of ISO 19650-1:2018')}. Only the contents list was read, not the text of the standard. Who approves, and what happens after a “no”: ${a('partC','UK BIM Framework, Guidance Part C')}, Tables 3 and 4 (the “lead” is the lead appointed party, the “client” is the appointing party). ${uni.src} A ${a('dis','new edition')} of ISO 19650-1 is in preparation. Drawing and examples by Bivio BIM.`,`Nomi dei quattro stati: titoli dei punti 12.2, 12.4, 12.6 e 12.7 nell’${a('iso','indice della ISO 19650-1:2018')} (in inglese; traduzione di Bivio BIM). È stato letto solo l’indice, non il testo della norma. Chi approva e che cosa succede dopo un “no”: ${a('partC','UK BIM Framework, Guidance Part C')}, tabelle 3 e 4 (il “capofila” è il lead appointed party, il “committente” è l’appointing party). ${uni.src} È in preparazione una ${a('dis','nuova edizione')} della ISO 19650-1. Disegno ed esempi di Bivio BIM.`)}</p></details>
<script>(${client.toString().replace(/\n\s*/g, '\n')})()</script></section>`;
}
module.exports = {cdeRoute};

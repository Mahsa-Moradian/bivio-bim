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
.fp{margin:40px 0}.fp>h2{font-size:24px;line-height:32px;margin:0 0 24px}
.fp .flow{list-style:none;margin:0;padding:0;display:grid;position:relative}
.fp .c{background:var(--a2);border-radius:12px}.fp .c svg{display:block;width:88px;height:88px}.fp .c h3{font-size:24px;line-height:28px;margin:0}.fp .c p{margin:0;font-size:16px;line-height:24px}
.fp svg .p{fill:#fff;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round}.fp svg .l{fill:none;stroke:var(--ink);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.fp svg .b{fill:var(--accent)}.fp svg .w{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.fp svg .g{fill:none;stroke:#8fb0dc;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.fp .k{position:relative}.fp .k p{margin:0;font-size:16px;line-height:20px;font-weight:600}.fp .ar{position:absolute;display:block;color:var(--ink)}.fp .bd{position:absolute;width:44px;height:44px;border-radius:50%;background:var(--accent);border:4px solid #fff;box-sizing:content-box}.fp .bd svg{display:block;width:44px;height:44px}
.fp .back span{text-wrap:balance}.fp .back{font-size:16px;line-height:20px;font-weight:600}.fp .back svg{display:block;fill:var(--line);stroke:none}
.fp .arc{display:flex;align-items:center;gap:16px;background:#f4f6f9;border-radius:12px;padding:16px 24px;margin:24px 0 8px;color:var(--soft);font-size:16px;line-height:24px}.fp .arc svg{flex:none;width:40px;height:40px}.fp .arc svg *{stroke:var(--soft)}.fp .arc b{color:var(--ink);font-size:19px;margin-right:12px}
.fp .more>summary{min-height:48px;display:flex;align-items:center;color:var(--accent)}.fp .more>summary::before{flex:none;margin-bottom:0}.fp .more h3{margin:24px 0 8px;font-size:19px}.fp .more p{margin:8px 0}.fp summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}
@media(min-width:861px){
.fp .flow{grid-template-columns:minmax(0,1fr) 116px minmax(0,1fr) 116px minmax(0,1fr)}
.fp .c{padding:32px 8px 28px;text-align:center}.fp .c svg{margin:0 auto 20px}.fp .c h3{margin-bottom:8px}
.fp .k p span{display:block}.fp .k p{position:absolute;left:2px;right:2px;top:118px;text-align:center}.fp .ar{left:6px;top:58px;width:104px;height:36px}.fp .ar.v{display:none}.fp .bd{left:26px;top:50px}
.fp .back{grid-column:1/-1;position:relative;height:104px}.fp .back .h{width:100%;height:104px;overflow:visible}.fp .back .s,.fp .back .u{display:none}.fp .back span{position:absolute;left:15%;width:52%;top:60px;height:32px;display:grid;place-items:center}}
@media(max-width:860px){
.fp{margin:32px 0}.fp .flow{grid-template-columns:minmax(0,1fr) 24px;column-gap:28px}
.fp .c,.fp .k{grid-column:1}.fp .c{display:grid;grid-template-columns:72px minmax(0,1fr);column-gap:16px;align-content:center;min-height:128px;padding:20px 16px}.fp .c svg{width:72px;height:72px;grid-row:1/3}.fp .c h3{font-size:22px;line-height:26px;align-self:end;margin-bottom:4px}
.fp .k{min-height:120px;display:flex;align-items:center;padding-left:104px}.fp .k.two{align-items:flex-start;min-height:168px;padding-top:30px;padding-bottom:88px;box-sizing:border-box}.fp .k p span{display:block}
.fp .ar{left:34px;top:8px;width:36px;height:calc(100% - 16px)}.fp .ar.r{display:none}.fp .bd{left:26px;top:20px}.fp .k p{margin-top:-28px}.fp .k.two p{margin:0}.fp .k.two .bd{top:24px}
.fp .ar.v::before{content:"";position:absolute;left:12px;top:0;bottom:24px;width:12px;background:currentColor}.fp .ar.v::after{content:"";position:absolute;left:0;bottom:0;width:36px;height:26px;background:currentColor;clip-path:polygon(0 0,100% 0,50% 100%)}
.fp .back{display:contents}.fp .back .h{display:none}
.fp .back .s{grid-column:2;grid-row:1/5;background:var(--line);border-radius:0 14px 0 0;margin-top:52px;position:relative}.fp .back .u{position:absolute;right:100%;top:-12px;width:26px;height:48px;margin-right:-1px}
.fp .back span{grid-column:1/3;grid-row:4;align-self:end;margin:0 0 16px 104px;background:var(--line);border-radius:14px 0 14px 14px;padding:10px 14px;z-index:1}
.fp .flow>.c1{grid-row:1}.fp .flow>.k1{grid-row:2}.fp .flow>.c2{grid-row:3}.fp .flow>.k2{grid-row:4}.fp .flow>.c3{grid-row:5}.fp .back .s{margin-bottom:36px}
.fp .arc{padding:16px;align-items:center}.fp .arc b{display:block}}
.fp.wait .ar,.fp.wait .bd{opacity:0}
@media(prefers-reduced-motion:no-preference){.fp.go .ar.r{animation:fpr .5s ease-out both}.fp.go .ar.v{animation:fpd .5s ease-out both}.fp.go .bd{animation:fpo .3s .4s both}.fp.go .k2 .ar{animation-delay:.5s}.fp.go .k2 .bd{animation-delay:.9s}}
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
// Thick arrows. r: to the right (computer); v: down (phone), where the shaft can stretch and the head keeps its shape.
const ARROW = `<svg class="ar r" viewBox="0 0 108 36" aria-hidden="true" focusable="false"><path fill="currentColor" d="M0 12h82V0l26 18-26 18V24H0z"/></svg><i class="ar v" aria-hidden="true"></i>`;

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
  const card = (n, icon, title, who) => `<li class="c c${n}">${icon}<h3>${title}</h3><p>${who}</p></li>`;
  const check = (n, text) => `<li class="k k${n}${n === 2 ? ' two' : ''}">${ARROW}<span class="bd">${ICON.ok}</span><p>${text}</p></li>`;
  return `${CSS}
<section class="fp" id="file-path"><h2>${tr('The path of a file: it moves on only after a check.','Il percorso di un file: va avanti solo dopo un controllo.')}</h2>
<ol class="flow">
${card(1, ICON.wip, wip, tr('Only your team sees it','Lo vede solo il tuo team'))}
${check(1, tr('your team approves','il tuo team approva'))}
${card(2, ICON.sha, sha, tr('Other teams see it too','Lo vedono gli altri team'))}
${check(2, tr('<span>lead authorises,</span> <span>client accepts</span>','<span>il capofila autorizza,</span> <span>il committente accetta</span>'))}
${card(3, ICON.pub, pub, tr('The whole project sees it','Lo vede tutto il progetto'))}
<li class="back">${svg('0 0 868 104', `<path d="M582 ${tr(-52,-14)}a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4V68a24 24 0 0 1-24 24H114a24 24 0 0 1-24-24V38H74l32-32 32 32h-16v14a8 8 0 0 0 8 8h444a8 8 0 0 0 8-8z"/>`, 'h')}<i class="s" aria-hidden="true">${svg('0 0 26 48', '<path d="M18 0v12h8v24h-8v12L0 24z"/>', 'u')}</i><span>${tr('Not approved: back to work in progress','Non approvato: torna in lavorazione')}</span></li>
</ol>
<div class="arc">${ICON.arc}<div><b>${arc}</b>${tr('History of shared and published files','Storia dei file condivisi e pubblicati')}</div></div>
<details class="more"><summary>${tr('More: examples, table and sources','Di più: esempi, tabella e fonti')}</summary>
<h3>${tr('Examples','Esempi')}</h3>
<ul class="facts"><li><b>${wip}:</b> ${tr('the MEP team is still moving the ducts on the second floor.','il team impianti sta ancora spostando i canali del secondo piano.')}</li>
<li><b>${sha}:</b> ${tr('the structural team opens the MEP model and finds a duct that crosses a beam. The MEP team corrects it in a new revision.','il team strutture apre il modello impianti e trova un canale che attraversa una trave. Il team impianti lo corregge in una nuova revisione.')}</li>
<li><b>${pub}:</b> ${tr('the site team builds from the authorised drawing.','la squadra in cantiere costruisce con il disegno autorizzato.')}</li>
<li><b>${arc}:</b> ${tr('months later, someone asks which drawing was valid in May.','mesi dopo, qualcuno chiede quale disegno era valido a maggio.')}</li></ul>
<h3>${tr('The states in a table, with the Italian ones','Gli stati in una tabella, con quelli italiani')}</h3>
${table}
${uni.text}
<h3>${tr('Sources','Fonti')}</h3>
<p class="small muted">${tr(`Names of the four states: titles of clauses 12.2, 12.4, 12.6 and 12.7 in the ${a('iso','contents list of ISO 19650-1:2018')}. Only the contents list was read, not the text of the standard. Who approves, and what happens after a “no”: ${a('partC','UK BIM Framework, Guidance Part C')}, Tables 3 and 4 (the “lead” is the lead appointed party, the “client” is the appointing party). ${uni.src} A ${a('dis','new edition')} of ISO 19650-1 is in preparation. Drawing and examples by Bivio BIM.`,`Nomi dei quattro stati: titoli dei punti 12.2, 12.4, 12.6 e 12.7 nell’${a('iso','indice della ISO 19650-1:2018')} (in inglese; traduzione di Bivio BIM). È stato letto solo l’indice, non il testo della norma. Chi approva e che cosa succede dopo un “no”: ${a('partC','UK BIM Framework, Guidance Part C')}, tabelle 3 e 4 (il “capofila” è il lead appointed party, il “committente” è l’appointing party). ${uni.src} È in preparazione una ${a('dis','nuova edizione')} della ISO 19650-1. Disegno ed esempi di Bivio BIM.`)}</p></details>
<script>(${client.toString().replace(/\n\s*/g, '\n')})()</script></section>`;
}
module.exports = {cdeRoute};

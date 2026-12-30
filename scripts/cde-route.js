'use strict';
// The "route" of a file through a CDE, drawn like a technical drawing (CDE guide, English and Italian). Used by question-cards.js.
// Original drawing: the lines are drawn by the small script below, from the position of the texts. Without JavaScript the numbered list stays readable.
// Names of states and checks: contents list of ISO 19650-1:2018, clauses 12.2 to 12.7 (official preview). Who does what, and what happens after a "no":
// UK BIM Framework, Guidance Part C (Figure 2, Tables 3 and 4) and Guidance Part 2. Read on 30 Dec 2026. The full text of the standard was not read.
// The examples are the author's own. ISO/DIS 19650-1 (second edition) is in preparation: check the states again when it is published.
const SRC = {
  iso: 'https://webstore.ansi.org/preview-pages/ISO/preview_ISO+19650-1-2018.pdf',
  partC: 'https://www.ukbimframework.org/wp-content/uploads/2021/02/Guidance-Part-C_Facilitating-the-common-data-environment-workflow-and-technical-solutions_Edition-1.pdf',
  dis: 'https://www.iso.org/standard/89703.html'
};
const CSS = `<style>
.route{--back:#b9602b;--backText:#8f4517;position:relative;margin:24px 0 8px}
.route svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.route path{fill:none;stroke:var(--ink);stroke-width:1.5}.route .rec{stroke:var(--accent);stroke-width:1.25}.route .bk{stroke:var(--back);stroke-dasharray:6 4}.route .ax{stroke:var(--line);stroke-width:1}.route .tip{stroke:var(--back)}.route .dia{fill:var(--panel)}.route mask path{stroke:#fff;stroke-width:12}
.route ol{list-style:none;margin:0;padding:0;font-size:16px;line-height:24px}
.route .no{position:absolute;z-index:1;width:32px;height:32px;border:1.5px solid var(--ink);border-radius:50%;background:var(--panel);display:grid;place-items:center;font-weight:600;font-size:16px;line-height:1}
.route .st:last-child .no{border-color:var(--accent);color:var(--accent)}
.route h4{margin:0 0 4px;font-size:19px;line-height:24px;font-weight:700}.route .st p{margin:0 0 8px}.route .st p b{display:block;font-weight:600}
.route details p{margin:0 0 8px}.route summary{min-height:44px;display:flex;align-items:center;color:var(--accent)}.route summary::before{flex:none;margin-bottom:0}.route summary:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}
.route .dec b{font-weight:600}.route .dec span{display:block}.route .n{color:var(--backText)}.route .n i{font-style:normal}
.asTable>summary{min-height:44px;display:flex;align-items:center}.asTable>summary::before{flex:none;margin-bottom:0}
@media(max-width:860px){.route li{position:relative;padding-left:64px}.route .st{padding-bottom:16px}.route .st .no{left:15px;top:-4px}.route .dec{padding-top:4px;padding-bottom:28px}}
@media(min-width:861px){.route ol{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 20px;padding-top:176px}.route .st .no{top:88px}.route .st{min-width:0}
.route .dec{position:absolute;top:0;width:calc((100% - 60px)/4 + 20px);height:176px}.route .dec.a{left:0}.route .dec.b{left:calc((100% + 20px)/4)}
.route .dec span{position:absolute}.route .q{left:92px;top:36px;width:112px;line-height:20px}.route .y{left:100px;top:110px}.route .n{left:16px;top:-6px;white-space:nowrap;font-size:15px}.route .dec.a .n{left:auto;right:calc(100% - 74px);top:44px}.route .dec.a .n i{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.route .dec.b .n{left:auto;right:calc(100% - 74px)}
.route .st{display:grid;grid-row:1/span 4;grid-template-rows:subgrid;align-content:start}}
.route.wait .dr{stroke-dashoffset:1}.route.wait .tip{opacity:0}
@media(prefers-reduced-motion:no-preference){.route.draw .dr{animation:routedraw .7s ease-in-out both}.route.draw .d2{animation-delay:.5s}.route.draw .d3{animation-delay:.9s}.route.draw .tip{animation:routetip .2s 1.5s both}}
@keyframes routedraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes routetip{from{opacity:0}}
@media print{.route .tip{opacity:1!important}.route .dr{stroke-dashoffset:0!important;animation:none!important}}
</style>`;

// Runs in the page: measures the numbers and the checks, then draws the lines. Redraws when a detail is opened or the page changes width.
function client(){
  const box = document.getElementById('route'), svg = box.querySelector('svg');
  const wide = matchMedia('(min-width:861px)');
  const line = (d, cls, order) => `<path class="${cls} dr d${order}" pathLength="1" stroke-dasharray="1" d="${d}"/>`;
  const draw = () => {
    const o = box.getBoundingClientRect(), W = o.width, H = o.height, R = 16, k = 7;
    const at = [...box.querySelectorAll('.no')].map(e => { const r = e.getBoundingClientRect(); return [r.left - o.left + R, r.top - o.top + R]; });
    const [a, b, c, z] = at;
    let main, rec, back, marks, axes = '', tip;
    const dia = (x, y) => `<path class="dia" d="M${x - k} ${y}L${x} ${y - k}L${x + k} ${y}L${x} ${y + k}Z"/>`;
    if (wide.matches){
      const y = a[1], top = 24, low = y + 40, d = [a[0] + 66, b[0] + 66], turn = 12;
      main = `M${a[0] + R} ${y}H${c[0] - R}`;
      rec = [`M${c[0] + R} ${y}H${z[0] - R}`, `M${b[0]} ${y + R}V${low - turn}L${b[0] + turn} ${low}H${c[0] + 48}L${c[0] + 88} ${y}`];
      back = [`M${d[1]} ${y - k}V${top + turn}L${d[1] - turn} ${top}H${a[0] + turn}L${a[0]} ${top + turn}V${y - R - 3}`, `M${d[0]} ${y - k}V${top + turn}L${d[0] - turn} ${top}`];
      tip = `M${a[0] - 4} ${y - R - 10}L${a[0]} ${y - R - 2}L${a[0] + 4} ${y - R - 10}`;
      marks = dia(d[0], y) + dia(d[1], y);
    } else {
      const x = a[0], left = 4, right = x + 25, turn = 10;
      const d = [...box.querySelectorAll('.dec')].map(e => e.getBoundingClientRect().top - o.top + 16);
      main = `M${x} ${a[1] + R}V${c[1] - R}`;
      rec = [`M${x} ${c[1] + R}V${z[1] - R}`, `M${x + R} ${b[1]}L${right} ${b[1] + 9}V${z[1] - 9 - 34}L${x} ${z[1] - 34 + 16}`];
      back = [`M${x - k} ${d[1]}H${left + turn}L${left} ${d[1] - turn}V${a[1] + turn}L${left + turn - 3} ${a[1]}H${x - R - 2}`, `M${x - k} ${d[0]}H${left + turn}L${left} ${d[0] - turn}`];
      tip = `M${x - R - 9} ${a[1] - 4}L${x - R - 2} ${a[1]}L${x - R - 9} ${a[1] + 4}`;
      marks = dia(x, d[0]) + dia(x, d[1]);
    }
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<mask id="rtm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${W + 40}" height="${H + 40}">${back.map(p => line(p, '', 3)).join('')}</mask>`
      + line(main, '', 1) + rec.map(p => line(p, 'rec', 2)).join('') + `<g mask="url(#rtm)">${back.map(p => `<path class="bk" d="${p}"/>`).join('')}</g><path class="tip" d="${tip}"/>` + marks;
  };
  draw();
  new ResizeObserver(draw).observe(box);
  if (document.fonts) document.fonts.ready.then(draw);
  if (!('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion:no-preference)').matches) return;
  box.classList.add('wait');
  new IntersectionObserver((es, io) => {
    if (!es.some(e => e.isIntersecting)) return;
    io.disconnect(); box.classList.replace('wait', 'draw');
    setTimeout(() => box.classList.remove('draw'), 1800);   // drawn once: opening a detail later must not start it again
  }, {rootMargin: '0px 0px -25% 0px'}).observe(box);
}

function cdeRoute({tr, esc}){
  const a = (k, text) => `<a href="${esc(SRC[k])}" rel="noopener">${text}</a>`;
  const st = (n, name, who, ex, more) => `<li class="st"><span class="no" aria-hidden="true">${n}</span><h4>${name}</h4><p class="who"><b>${tr('Who checks','Chi controlla')}</b>${who}</p><p class="ex"><b>${tr('Example','Esempio')}</b>${ex}</p><details><summary aria-label="${tr('More about','Di più su')}: ${name}">${tr('More','Di più')}</summary>${more.map(p => `<p>${p}</p>`).join('')}</details></li>`;
  const dec = (cls, q) => `<li class="dec ${cls}"><span class="q"><b>${q}</b></span><span class="y">${tr('Yes: go on','Sì: avanti')}</span><span class="n">No<i>${tr(': back to work in progress',': torna in lavorazione')}</i></span></li>`;
  return `${CSS}<div class="route" id="route"><svg aria-hidden="true" focusable="false"></svg><ol>
${st(1, tr('Work in progress','In lavorazione'), tr('The team that makes the file','Il team che produce il file'), tr('The MEP team is still moving the ducts on the second floor.','Il team impianti sta ancora spostando i canali del secondo piano.'), [
  tr('Nobody outside the team can see the file yet.','Nessuno fuori dal team può ancora vedere il file.'),
  tr('Before sharing it, the team checks the file, then a person in the team reviews and approves it. If something is wrong, the file stays here until it is corrected.','Prima di condividerlo, il team controlla il file, poi una persona del team lo rivede e lo approva. Se qualcosa non va, il file resta qui finché non è corretto.'),
  tr('ISO 19650-1, clauses 12.2 and 12.3','ISO 19650-1, punti 12.2 e 12.3')])}
${dec('a', tr('Check, review, approve','Controllo, revisione, approvazione'))}
${st(2, tr('Shared','Condiviso'), tr('The lead designer or contractor, then the client','Il capofila (progettista o impresa), poi il committente'), tr('The structural team opens the MEP model and finds a duct that crosses a beam.','Il team strutture apre il modello impianti e trova un canale che attraversa una trave.'), [
  tr('Other teams can use the file to coordinate their work.','Gli altri team possono usare il file per coordinare il proprio lavoro.'),
  tr('The lead (in ISO words, the lead appointed party) checks it against what was asked and authorises it. Then the client (the appointing party) accepts it.','Il capofila (in inglese lead appointed party) lo confronta con le richieste e lo autorizza. Poi il committente (appointing party) lo accetta.'),
  tr('If the file must change, it goes back to work in progress and gets a new revision.','Se il file deve cambiare, torna in lavorazione e prende una nuova revisione.'),
  tr('ISO 19650-1, clauses 12.4 and 12.5','ISO 19650-1, punti 12.4 e 12.5')])}
${dec('b', tr('Review, authorise','Revisione, autorizzazione'))}
${st(3, tr('Published','Pubblicato'), tr('No new check: it has passed both checks','Nessun nuovo controllo: ha già superato i due precedenti'), tr('The site team builds from the authorised drawing.','La squadra in cantiere costruisce con il disegno autorizzato.'), [
  tr('The file can be used for more detailed design, for construction or for managing the building.','Il file si può usare per la progettazione di dettaglio, per la costruzione o per la gestione dell’edificio.'),
  tr('To change it, the team starts a new version from work in progress.','Per cambiarlo, il team comincia una nuova versione dalla lavorazione.'),
  tr('ISO 19650-1, clause 12.6','ISO 19650-1, punto 12.6')])}
${st(4, tr('Archive','Archivio'), tr('Nobody: it keeps the history of the files (blue line)','Nessuno: conserva la storia dei file (linea blu)'), tr('Months later, someone asks which drawing was valid in May.','Mesi dopo, qualcuno chiede quale disegno era valido a maggio.'), [
  tr('The archive keeps the history of what was shared and published, so you can see which version was used and when.','L’archivio conserva la storia di ciò che è stato condiviso e pubblicato, così puoi vedere quale versione è stata usata e quando.'),
  tr('ISO 19650-1, clause 12.7','ISO 19650-1, punto 12.7')])}
</ol></div>
<p class="small muted">${tr(`Names of the states and checks: ${a('iso','ISO 19650-1:2018, contents list, clause 12')}. Who checks, and what happens after a “no”: ${a('partC','UK BIM Framework, Guidance Part C')}. A ${a('dis','new edition')} of ISO 19650-1 is in preparation. Drawing and examples by Bivio BIM.`,`Nomi degli stati e dei controlli: ${a('iso','ISO 19650-1:2018, indice, punto 12')} (in inglese; traduzione di Bivio BIM). Chi controlla e che cosa succede dopo un “no”: ${a('partC','UK BIM Framework, Guidance Part C')}. È in preparazione una ${a('dis','nuova edizione')} della ISO 19650-1. Disegno ed esempi di Bivio BIM.`)}</p>
<script>(${client.toString().replace(/\n\s*/g, '\n')})()</script>`;
}
module.exports = {cdeRoute};

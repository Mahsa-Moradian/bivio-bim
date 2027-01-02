'use strict';
// “BIM in Italy for foreigners” (English and Italian): words with examples, names and a few checks. An article under Guides. Used by build-pages.js.
// Advert counts come from jobs.json: never type them here. ADS is a separate, small reading of adverts written in Italian: open them again at each review.
// Sources were opened on CHECKED. Translations of common words and the advice are the author's; facts have a link.
// Mahsa's own experience is not used here. Visas and work permits are left out on purpose: they change often and need an official office.
const CHECKED = '2027-01-02';
const ADS = {read: 9, piva: 3};   // Bim Is More, ICIS, Mountech, Nuova PSC, Politecna Europa, ALL Ingegneria, Sangalli, NEXT-A, B&B Progetti; P.IVA: Mountech (or CCNL), NEXT-A, B&B Progetti
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf-yd_MGCUNgLLi4n1z4sXxIT5Dbux_o_kN7b2n-jPgO1uKEw/viewform';   // the same form as in the footer of the home page
const S = {
  a41: ['D.Lgs. 36/2023, art. 41: levels of design (LavoriPubblici)', 'https://www.lavoripubblici.it/decreto-legislativo-31-marzo-2023-n-36/articolo-41-livelli-e-contenuti-della-progettazione-42', 'D.Lgs. 36/2023, art. 41: livelli della progettazione (LavoriPubblici)'],
  a114: ['D.Lgs. 36/2023, Allegato II.14: direttore dei lavori, SAL, collaudo (Codice Appalti)', 'https://www.codiceappalti.it/DLGS_36_2023/Allegato_II_14_Direzione_dei_lavori_e_direzione_dell%E2%80%99esecuzione_dei_contratti__Modalit%C3%A0_di_svolgimento_delle_attivit%C3%A0_della_fase_esecutiva__Collaudo_e_verifica_di_conformit%C3%A0_/12904'],
  defs: ['D.Lgs. 36/2023, Allegati I.1 and I.2: definitions and RUP (Bosetti & Gatti)', 'https://www.bosettiegatti.eu/INFO/NORME/statali/2023_0036_A_I.htm', 'D.Lgs. 36/2023, Allegati I.1 e I.2: definizioni e RUP (Bosetti & Gatti)'],
  cme: ['University of Ferrara: lesson on the computo metrico estimativo', 'https://www.unife.it/architettura/lm.architettura/insegnamenti/laboratorio-di-costruzione-dellarchitettura-i/materiale-didattico/materiale/lez-faf-cme.pdf', 'Università di Ferrara: lezione sul computo metrico estimativo'],
  lod: ['Ingenio: the LOD scale of UNI 11337-4:2017', 'https://www.ingenio-web.it/18667-sistema-dei-lod-italiano-uni-11337-4-2017', 'Ingenio: il sistema dei LOD della UNI 11337-4:2017'],
  ci: ['Ministry of Defence: capitolato informativo, Augusta naval base, June 2024', 'https://www.difesa.it/assets/allegati/67570/04_4_capitolato_informativo.pdf', 'Ministero della Difesa: capitolato informativo, base navale di Augusta, giugno 2024'],
  uni: ['UNI: guide to the UNI 11337 series, March 2024', 'https://www.lavoripubblici.it/documenti2024/lvpb1/guida-serie-uni-11337-bim.pdf', 'UNI: guida alla serie UNI 11337, marzo 2024'],
  deg: ['Ministry of University: laurea and laurea magistrale', 'https://www.mur.gov.it/it/aree-tematiche/universita/lofferta-formativa-titoli-rilasciati/lauree-e-lauree-magistrali', 'Ministero dell’Università: lauree e lauree magistrali'],
  dpr: ['D.P.R. 328/2001: professional titles and registers (Iuav)', 'https://www.iuav.it/sites/default/files/2024-08/Decreto-Presidente-della-Repubblica-5-giugno-2001_n328.pdf', 'D.P.R. 328/2001: titoli professionali e albi (Iuav)'],
  mur: ['Ministry of University: recognition of architects', 'https://www.mur.gov.it/en/node/121', 'Ministero dell’Università: riconoscimento degli architetti'],
  giu: ['Ministry of Justice: recognition of foreign professional titles', 'https://www.giustizia.it/giustizia/page/it/riconoscimento_titoli_esteri', 'Ministero della Giustizia: riconoscimento dei titoli professionali esteri'],
  ral: ['Randstad: what RAL means', 'https://www.randstad.it/blog-e-news/diritti-dei-lavoratori/ral-rga-e-rta-cosa-sono/', 'Randstad: che cos’è la RAL'],
  ccnl: ['Ministry of Labour: minimum pay and collective agreements', 'https://lavoro.gov.it/node/16071', 'Ministero del Lavoro: retribuzione minima e contratti collettivi'],
  tir: ['Ministry of Labour: tirocinio', 'https://lavoro.gov.it/node/13799', 'Ministero del Lavoro: tirocinio'],
  app: ['Ministry of Labour: apprendistato', 'https://lavoro.gov.it/node/5612', 'Ministero del Lavoro: apprendistato'],
  piva: ['Gi Group: working with a partita IVA', 'https://www.gigroup.it/job-space-lavorare-con-partita-iva/', 'Gi Group: lavorare con partita IVA'],
  prot: ['Randstad: categorie protette, L. 68/1999', 'https://www.randstad.it/blog-e-news/diritti-dei-lavoratori/categorie-protette-legge-68-99/'],
  rvt: ['Autodesk: use Revit in your preferred language', 'https://help.autodesk.com/cloudhelp/2025/ENU/Revit-Installation/files/GUID-BD09C1B4-5520-475D-BE7E-773642EEBD6C.htm', 'Autodesk: usare Revit in un’altra lingua (in inglese)'],
  abaco: ['Autodesk: Revit help in Italian, schedules', 'https://help.autodesk.com/cloudhelp/2022/ITA/Revit-DocumentPresent/files/GUID-6D4DBBDA-3611-40CD-9A45-BE40EB07188A.htm', 'Autodesk: guida di Revit in italiano, abachi'],
  clash: ['Autodesk: Revit help in Italian, interference check', 'https://help.autodesk.com/cloudhelp/2019/ITA/Revit-Collaborate/files/GUID-890A9FE0-EFF4-4CFB-9E81-B0DE1A132BEC.htm', 'Autodesk: guida di Revit in italiano, controllo delle interferenze'],
  tav: ['Autodesk: Revit help in Italian, sheets', 'https://help.autodesk.com/cloudhelp/2024/ITA/Revit-GetStarted/files/GUID-85E4E7D8-B98B-462C-8725-CC76E802DDB5.htm', 'Autodesk: guida di Revit in italiano, tavole'],
  ita: ['Portal of the Italian language, on the site of the Foreign Ministry', 'https://italiana.esteri.it/italiana/en/corsi/online-courses-and-resources/', 'Portale della lingua italiana, sul sito del Ministero degli Esteri']
};
// Every entry has the same three parts: [Italian word, [short meaning EN, IT], example in Italian, its English translation, source]. Visitors already work in BIM: no long explanations.
const WORDS = [
  {t: ['Learn these first', 'Impara prima queste'], w: [
    ['progetto', ['design, sometimes project', 'design, a volte project'], 'Il progetto è quasi finito.', 'The design is almost finished.'],
    ['progetto esecutivo', ['detailed design', 'detailed design'], 'Consegniamo il progetto esecutivo a marzo.', 'We deliver the detailed design in March.', 'a41'],
    ['direttore dei lavori (DL)', ['the client’s site supervisor, not the contractor’s', 'controlla i lavori per il committente, non per l’impresa'], 'Il DL ha chiesto una modifica.', 'The client’s supervisor asked for a change.', 'a114'],
    ['impianti', ['MEP systems', 'MEP'], 'Mi occupo degli impianti meccanici.', 'I work on the mechanical systems.'],
    ['piano', ['storey; also a plan, as a document', 'storey; anche plan, come documento'], 'Il modello ha cinque piani.', 'The model has five storeys.'],
    ['pianta', ['floor plan', 'floor plan'], 'Mandami la pianta del primo piano.', 'Send me the first-floor plan.'],
    ['LOD', ['level of development; UNI 11337-4 uses letters A to G, not numbers', 'livello di sviluppo; la UNI 11337-4 usa lettere da A a G, non numeri'], 'Gli impianti sono in LOD D.', 'The MEP systems are at LOD D.', 'lod']]},
  {t: ['In the job advert', 'Nell’annuncio di lavoro'], w: [
    ['RAL', ['gross yearly pay', 'retribuzione annua lorda'], 'Qual è la RAL prevista?', 'What is the gross yearly pay?', 'ral'],
    ['CCNL', ['national collective agreement', 'contratto collettivo nazionale'], 'Quale CCNL applicate?', 'Which collective agreement do you use?', 'ccnl'],
    ['tempo indeterminato', ['permanent contract', 'contratto senza scadenza'], 'Cerco un contratto a tempo indeterminato.', 'I am looking for a permanent contract.'],
    ['tempo determinato', ['fixed-term contract', 'contratto con una data di fine'], 'È un contratto a tempo determinato di un anno.', 'It is a one-year fixed-term contract.'],
    ['partita IVA (P.IVA)', ['freelance', 'lavoro in proprio'], 'Lavoro con partita IVA.', 'I work as a freelancer.', 'piva'],
    ['apprendistato', ['permanent job with training, usually age 18 to 29', 'lavoro stabile con formazione, di solito dai 18 ai 29 anni'], 'Offriamo un contratto di apprendistato.', 'We offer an apprenticeship contract.', 'app'],
    ['tirocinio, stage', ['internship', 'periodo di formazione in azienda'], 'Ho fatto un tirocinio di sei mesi.', 'I did a six-month internship.', 'tir'],
    ['laurea magistrale', ['master’s degree', 'master’s degree'], 'Ho una laurea magistrale in architettura.', 'I have a master’s degree in architecture.', 'deg'],
    ['diploma', ['high-school certificate, not a degree', 'titolo della scuola superiore, non la laurea'], 'È richiesto il diploma di geometra.', 'A surveyor’s high-school certificate is required.', 'deg'],
    ['iscrizione all’albo', ['professional registration', 'registrazione all’ordine professionale'], 'Serve l’iscrizione all’albo?', 'Is professional registration required?', 'dpr'],
    ['categorie protette', ['reserved posts, for example for people with a disability', 'posti riservati, per esempio a persone con disabilità'], 'L’offerta è riservata alle categorie protette.', 'This post is reserved for protected categories.', 'prot'],
    ['trasferta', ['work trip', 'viaggio di lavoro'], 'Sono disponibile a trasferte.', 'I am available for work trips.']]},
  {t: ['In the project', 'Nella commessa'], w: [
    ['commessa', ['project, job', 'project'], 'Su quale commessa lavori?', 'Which project are you working on?'],
    ['committente', ['client', 'client'], 'Il committente vuole il modello in IFC.', 'The client wants the model in IFC.'],
    ['stazione appaltante', ['public client', 'committente pubblico'], 'La stazione appaltante ha pubblicato la gara.', 'The public client has published the tender.', 'defs'],
    ['PFTE', ['feasibility design, the first level in public works', 'progetto di fattibilità, primo livello nei lavori pubblici'], 'Siamo ancora in fase di PFTE.', 'We are still in the feasibility design stage.', 'a41'],
    ['computo metrico', ['bill of quantities', 'elenco delle quantità'], 'Estrai le quantità per il computo metrico.', 'Extract the quantities for the bill of quantities.', 'cme'],
    ['prezzario', ['official price list', 'elenco ufficiale dei prezzi'], 'Usiamo il prezzario regionale.', 'We use the regional price list.', 'a41'],
    ['SAL', ['progress statement, for payment', 'stato di avanzamento lavori, per il pagamento'], 'Il prossimo SAL è a fine mese.', 'The next progress statement is at the end of the month.', 'a114'],
    ['variante', ['design change during the works', 'modifica al progetto durante i lavori'], 'Aggiorniamo il modello dopo la variante.', 'We update the model after the change.', 'a114'],
    ['collaudo', ['final inspection', 'verifica finale'], 'Il collaudo è previsto a giugno.', 'The final inspection is planned for June.', 'a114']]},
  {t: ['People', 'Persone'], w: [
    ['RUP', ['head of a public project, on the client’s side', 'responsabile unico del progetto, per il committente pubblico'], 'Il RUP ha approvato la consegna.', 'The client’s project head approved the delivery.', 'defs'],
    ['progettista', ['designer', 'designer'], 'Chiedi al progettista delle strutture.', 'Ask the structural designer.'],
    ['impresa', ['contractor', 'contractor'], 'L’impresa inizia i lavori lunedì.', 'The contractor starts work on Monday.'],
    ['geometra', ['building and surveying technician', 'tecnico dell’edilizia e del rilievo'], 'Il geometra ha fatto il rilievo.', 'The surveyor did the survey.', 'giu']]},
  {t: ['On drawings and on site', 'Nei disegni e in cantiere'], w: [
    ['elaborato', ['deliverable', 'documento da consegnare'], 'Mancano due elaborati.', 'Two deliverables are missing.'],
    ['prospetto', ['elevation', 'elevation'], 'Aggiungi il prospetto nord alla tavola.', 'Add the north elevation to the sheet.'],
    ['quota', ['level or dimension', 'level o dimension'], 'Controlla la quota del tubo.', 'Check the level of the pipe.'],
    ['solaio', ['floor slab', 'floor slab'], 'Il tubo attraversa il solaio.', 'The pipe goes through the slab.'],
    ['controsoffitto', ['suspended ceiling', 'suspended ceiling'], 'I canali passano nel controsoffitto.', 'The ducts run in the suspended ceiling.'],
    ['cavedio', ['shaft', 'shaft'], 'Non c’è spazio nel cavedio.', 'There is no space in the shaft.'],
    ['pozzetto', ['inspection chamber', 'inspection chamber'], 'Sposta il pozzetto di un metro.', 'Move the inspection chamber by one metre.']]}
];
const CSS = `<style>table.t,table.two{margin:8px 0}table.t td:first-child,table.two td:first-child{font-weight:600}table.two td:first-child{width:42%}
.fold{display:grid;gap:8px;margin-top:16px}.fold details{border:1px solid var(--line);border-radius:12px;padding:0 16px}.fold summary{display:flex;align-items:center;min-height:48px}.fold summary .n{margin-left:auto;font-weight:400;font-size:15px;color:var(--soft)}
dl.w{margin:0;padding:0 0 8px}dl.w div{border-top:1px solid var(--line);padding:8px 0;font-size:16px}dl.w dt{display:inline;font-weight:600}dl.w dd{display:inline;margin:0}dl.w dd.m::before{content:" = "}dl.w dd.x{display:block;margin-top:2px}dl.w dd.x .en{color:var(--soft)}
ul.facts li{margin:8px 0}code{font-size:.92em;overflow-wrap:anywhere}
@media(max-width:700px){dl.w dd.x .en{display:block}table.t thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}table.t tr{display:block;border-top:1px solid var(--line);padding:8px 0}table.t td{display:block;border:0;padding:2px 0}table.t td[data-h]::before{content:attr(data-h) ": ";font-weight:600}}</style>`;

function foreignersPage({page, lang, l, jobs, problems, shell, changed, esc}){
  const {tr} = l, i = lang === 'it' ? 1 : 0, up = lang === 'it' ? '../../' : '../';
  const link = (en, it, text) => `<a href="${up}${lang === 'it' ? it : en}">${text}</a>`;
  const src = (k, text) => `<a href="${esc(S[k][1])}" rel="noopener">${text}</a>`;
  const it = w => lang === 'it' ? w : `<span lang="it">${w}</span>`;
  const G = jobs.languages || (problems.push('foreigners page: no languages in jobs.json'), {of: 0, english: 0, englishNoItalian: 0});
  const job = id => jobs.skills.find(x => x.id === id) || (problems.push(`foreigners page: ${id} is not in jobs.json`), {n: 0, of: 0});
  const inAds = id => { const x = job(id); return tr(`${x.n} of ${x.of}`, `${x.n} su ${x.of}`); };
  const table = (heads, rows, cls = 't') => `<table class="${cls}"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><td>${a}</td>${r.map((c, n) => `<td data-h="${heads[n + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const total = WORDS.reduce((n, g) => n + g.w.length, 0);
  const entry = ([w, m, x, en, k]) => `<div><dt lang="it">${w}</dt><dd class="m">${esc(m[i])}${k ? ` <span class="small">(${src(k, tr('source','fonte'))})</span>` : ''}</dd><dd class="x"><i lang="it">${x}</i>${lang === 'it' ? '' : ` <span class="en">${esc(en)}</span>`}</dd></div>`;
  const group = (g, n) => `<details${n ? '' : ' open'}><summary><span>${g.t[i]}</span><span class="n">${g.w.length} ${tr('words','parole')}</span></summary><dl class="w">${g.w.map(entry).join('')}</dl></details>`;

  const h1 = tr('BIM in Italy for foreigners: the words you need', 'BIM in Italia per chi viene dall’estero: le parole che servono');
  const lead = tr(`${total} Italian words from adverts, meetings and drawings, each with one short example.`,
    `${total} parole italiane di annunci, riunioni e disegni, ognuna con il significato, spesso in inglese, e un breve esempio.`);
  const body = `${CSS}
<div class="card"><h2>${tr('Words and examples','Parole ed esempi')}</h2>
<div class="fold">${WORDS.map(group).join('')}</div></div>

<div class="card"><h2>${tr('BIM terms in Italian','I termini BIM in italiano')}</h2>
${table([tr('English','Inglese'), tr('Italian','Italiano')], [
  ['EIR', it('capitolato informativo')],
  [tr('BEP, before the contract','BEP, prima del contratto'), it('offerta di gestione informativa (oGI)')],
  [tr('BEP, after the contract','BEP, dopo il contratto'), it('piano di gestione informativa (pGI)')],
  ['CDE', it('ambiente di condivisione dei dati (ACDat)')],
  ['Level of information need', it('livello di fabbisogno informativo')],
  ['Clash detection', `${it('controllo delle interferenze')} (${src('clash','Revit')})`],
  ['Federated model', it('modello federato')],
  ['Schedule', `${it('abaco')} (${src('abaco','Revit')})`],
  ['Sheet', `${it('tavola')} (${src('tav','Revit')})`]
], 'two')}
<p class="small muted">${tr(`The first three are the closest match (${src('uni','UNI’s guide')}). ${link('capitolato-informativo/','it/capitolato-informativo/','More on these documents')}`,`I primi tre sono i più vicini, non identici (${src('uni','guida di UNI')}). ${link('capitolato-informativo/','it/capitolato-informativo/','Di più su questi documenti')}`)}</p></div>

<div class="card"><h2>${tr('Names you will hear','Nomi che sentirai')}</h2><ul class="facts">
<li>${tr(`<b>UNI 11337</b>: the Italian BIM standard, in ${inAds('uni11337')} adverts. ${link('uni-11337/','it/uni-11337/','Read more')}`,`<b>UNI 11337</b>: la norma italiana sul BIM, in ${inAds('uni11337')} annunci. ${link('uni-11337/','it/uni-11337/','Leggi di più')}`)}</li>
<li>${tr(`<b>${it('Il Codice')}</b> (D.Lgs. 36/2023): the public contracts code. ${link('bim-mandatory-italy/','it/obbligo-bim/','When BIM is mandatory')}`,`<b>Il Codice</b> (D.Lgs. 36/2023): il codice dei contratti pubblici. ${link('bim-mandatory-italy/','it/obbligo-bim/','Quando il BIM è obbligatorio')}`)}</li>
<li>${tr('<b>D.Lgs. 81/2008</b>: the law on safety at work.','<b>D.Lgs. 81/2008</b>: la legge sulla sicurezza sul lavoro.')}</li></ul></div>

<div class="card"><h2>${tr('Check before you apply or sign','Controlla prima di candidarti o firmare')}</h2><ul class="facts">
<li>${tr(`<b>Is English enough?</b> In a small sample, only ${G.englishNoItalian} of ${G.of} adverts are in English, require it and do not mention Italian. Ask. ${link('bim-jobs-italy/','it/lavoro-bim/','See the count')}`,`<b>Basta l’inglese?</b> In un piccolo campione, solo ${G.englishNoItalian} annunci su ${G.of} sono in inglese, lo richiedono e non citano l’italiano. Chiedi. ${link('bim-jobs-italy/','it/lavoro-bim/','Vedi il conteggio')}`)}</li>
<li>${tr(`<b>Employee or ${it('partita IVA')}?</b> As a freelancer you pay your own tax and contributions (${src('piva','source')}). ${ADS.piva} of the ${ADS.read} Italian adverts opened for this page mention it.`,`<b>Dipendente o partita IVA?</b> Con la partita IVA tasse e contributi sono a tuo carico (${src('piva','fonte')}). La citano ${ADS.piva} dei ${ADS.read} annunci in italiano aperti per questa pagina.`)}</li>
<li>${tr(`<b>How many payments?</b> RAL usually covers 13 months, sometimes 14 (${src('ral','source')}).`,`<b>Quante mensilità?</b> La RAL ne comprende di solito 13, a volte 14 (${src('ral','fonte')}).`)}</li>
<li>${tr(`<b>“${it('Architetto')}” and “${it('ingegnere')}”</b> are titles for people on the register (${src('dpr','D.P.R. 328/2001')}). A foreign title needs recognition first: ${src('mur','architects')}, ${src('giu','engineers')}. Otherwise write your degree on your CV.`,`<b>“Architetto” e “ingegnere”</b> sono titoli di chi è iscritto all’albo (${src('dpr','D.P.R. 328/2001')}). Un titolo estero va prima riconosciuto: ${src('mur','architetti')}, ${src('giu','ingegneri')}. Altrimenti scrivi nel CV la tua laurea.`)}</li></ul></div>

<div class="card"><h2>${tr('Practise','Esercitati')}</h2><ul class="facts">
<li>${tr(`Start Revit in Italian: add <code>/language ITA</code> to the shortcut (${src('rvt','how')}).`,`Avvia Revit in italiano: imposta <code>/language ITA</code> nel collegamento (${src('rvt','come')}).`)}</li>
<li>${tr(`Read a ${src('ci','real capitolato informativo')}.`,`Leggi un ${src('ci','vero capitolato informativo')}.`)}</li>
<li>${tr(`Study Italian with the ${src('ita','online courses')} on the Portal of the Italian language.`,`Studia l’italiano con i ${src('ita','corsi online')} del Portale della lingua italiana.`)}</li></ul>
<p>${tr(`<b>Which word blocked you?</b> <a href="${FORM}" rel="noopener">Tell me</a> and I will add it.`,`<b>Quale parola ti ha bloccato?</b> <a href="${FORM}" rel="noopener">Scrivimela</a> e la aggiungo.`)}</p></div>

<div class="card"><details><summary>${tr('Sources and limits','Fonti e limiti')}</summary><ul class="src">${Object.values(S).map(([n, u, x]) => `<li><a href="${esc(u)}" rel="noopener">${esc(lang === 'it' && x || n)}</a></li>`).join('')}</ul>
<p class="small muted">${tr(`Opened on ${l.date(CHECKED)}. Laws were read on legal websites, not in the Gazzetta Ufficiale, and the full text of UNI 11337 is sold and was not read. Words without a source are common words, translated by me; the example sentences are mine too. This page does not cover visas or work permits, and it is not legal or tax advice.`,`Aperte il ${l.date(CHECKED)}. Le leggi sono state lette su siti giuridici, non in Gazzetta Ufficiale; il testo completo della UNI 11337 è a pagamento e non è stato letto. Le parole senza fonte sono di uso comune, spiegate da me; anche le frasi di esempio sono mie. Questa pagina non tratta visti o permessi di lavoro e non è un parere legale o fiscale.`)}</p></details></div>`;
  const desc = tr('Italian words for BIM work, each with a short example: job adverts, projects, people and drawings. Plus the Italian names for EIR, BEP and CDE.',
    'Parole italiane per lavorare nel BIM, ognuna con un breve esempio: annunci, commesse, persone e disegni. Con i nomi italiani di EIR, BEP e CDE.');
  return shell({lang, page, title: tr('BIM in Italy for foreigners: words and examples', 'BIM in Italia per chi viene dall’estero') + ' | Bivio BIM', desc, h1, lead: esc(lead), body, modified: changed(page[lang], JSON.stringify([h1, lead, body]))});
}
module.exports = {foreignersPage};

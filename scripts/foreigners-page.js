'use strict';
// “Working in BIM in Italy as a foreigner” (English and Italian): words, names, rules and traps. An article under Guides. Used by build-pages.js.
// Advert counts come from jobs.json: never type them here. ADS is a separate, small reading of adverts written in Italian: open them again at each review.
// Sources were opened on CHECKED. Translations of common words and the advice are the author's; facts have a link.
// Mahsa's own experience is not used here. Visas and work permits are left out on purpose: they change often and need an official office.
const CHECKED = '2027-01-02';
const ADS = {read: 9, piva: 3};   // Bim Is More, ICIS, Mountech, Nuova PSC, Politecna Europa, ALL Ingegneria, Sangalli, NEXT-A, B&B Progetti; P.IVA: Mountech (or CCNL), NEXT-A, B&B Progetti
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf-yd_MGCUNgLLi4n1z4sXxIT5Dbux_o_kN7b2n-jPgO1uKEw/viewform';   // the same form as in the footer of the home page
const S = {
  a41: ['D.Lgs. 36/2023, art. 41: levels of design (LavoriPubblici)', 'https://www.lavoripubblici.it/decreto-legislativo-31-marzo-2023-n-36/articolo-41-livelli-e-contenuti-della-progettazione-42', 'D.Lgs. 36/2023, art. 41: livelli della progettazione (LavoriPubblici)'],
  defin: ['BibLus: the “progetto definitivo” is no longer a level', 'https://biblus.acca.it/nuovo-codice-appalti-addio-al-progetto-definitivo/', 'BibLus: addio al progetto definitivo'],
  a114: ['D.Lgs. 36/2023, Allegato II.14: direttore dei lavori, SAL, collaudo (Codice Appalti)', 'https://www.codiceappalti.it/DLGS_36_2023/Allegato_II_14_Direzione_dei_lavori_e_direzione_dell%E2%80%99esecuzione_dei_contratti__Modalit%C3%A0_di_svolgimento_delle_attivit%C3%A0_della_fase_esecutiva__Collaudo_e_verifica_di_conformit%C3%A0_/12904'],
  dcant: ['BibLus: the contractor’s site director', 'https://biblus.acca.it/direttore-tecnico-di-cantiere-compiti-e-responsabilita/', 'BibLus: direttore tecnico di cantiere'],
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
  a37: ['D.Lgs. 81/2008, art. 37 (Codice Appalti)', 'https://www.codiceappalti.it/dlgs_81_2008/Art__37__Formazione_dei_lavoratori_e_dei_loro_rappresentanti/5015'],
  rvt: ['Autodesk: use Revit in your preferred language', 'https://help.autodesk.com/cloudhelp/2025/ENU/Revit-Installation/files/GUID-BD09C1B4-5520-475D-BE7E-773642EEBD6C.htm', 'Autodesk: usare Revit in un’altra lingua (in inglese)'],
  abaco: ['Autodesk: Revit help in Italian, schedules', 'https://help.autodesk.com/cloudhelp/2022/ITA/Revit-DocumentPresent/files/GUID-6D4DBBDA-3611-40CD-9A45-BE40EB07188A.htm', 'Autodesk: guida di Revit in italiano, abachi'],
  clash: ['Autodesk: Revit help in Italian, interference check', 'https://help.autodesk.com/cloudhelp/2019/ITA/Revit-Collaborate/files/GUID-890A9FE0-EFF4-4CFB-9E81-B0DE1A132BEC.htm', 'Autodesk: guida di Revit in italiano, controllo delle interferenze'],
  tav: ['Autodesk: Revit help in Italian, sheets', 'https://help.autodesk.com/cloudhelp/2024/ITA/Revit-GetStarted/files/GUID-85E4E7D8-B98B-462C-8725-CC76E802DDB5.htm', 'Autodesk: guida di Revit in italiano, tavole'],
  ita: ['Portal of the Italian language, on the site of the Foreign Ministry', 'https://italiana.esteri.it/italiana/en/corsi/online-courses-and-resources/', 'Portale della lingua italiana, sul sito del Ministero degli Esteri']
};
// [Italian word, [English, Italian explanation], source]
const WORDS = [
  {t: ['In the job advert', 'Nell’annuncio di lavoro'], w: [
    ['RAL', ['Yearly pay before tax and contributions. Not what reaches your bank account.', 'Retribuzione annua lorda: prima di tasse e contributi. Non è quello che arriva sul conto.'], 'ral'],
    ['CCNL', ['The national agreement that sets minimum pay for each job level. Ask which one applies.', 'Il contratto collettivo nazionale, che fissa la paga minima per ogni livello. Chiedi quale si applica.'], 'ccnl'],
    ['tempo indeterminato / determinato', ['Permanent / fixed-term contract.', 'Contratto senza scadenza / con una data di fine.']],
    ['partita IVA (P.IVA)', ['You work as a freelancer and pay your own tax and social contributions.', 'Lavori in proprio e paghi da te tasse e contributi.'], 'piva'],
    ['apprendistato', ['A permanent job with training, usually for people aged 18 to 29.', 'Un lavoro a tempo indeterminato con formazione, di solito dai 18 ai 29 anni.'], 'app'],
    ['tirocinio, stage', ['An internship. By law it is not an employment contract.', 'Un periodo di formazione in azienda. Per legge non è un rapporto di lavoro.'], 'tir'],
    ['laurea / laurea magistrale', ['Three-year degree (bachelor’s) / two more years (master’s).', 'Titolo di tre anni / altri due anni dopo il primo.'], 'deg'],
    ['iscrizione all’albo', ['Registration with the professional body, for example of architects or engineers.', 'Registrazione all’ordine professionale, per esempio degli architetti o degli ingegneri.'], 'dpr'],
    ['categorie protette', ['A post for people on a special list, such as people with a disability. Being a foreigner does not put you on it.', 'Un posto per chi è iscritto a liste speciali, per esempio persone con disabilità. Essere stranieri non basta per rientrarci.'], 'prot'],
    ['trasferta', ['Work trips away from the office.', 'Viaggi di lavoro fuori sede.']]]},
  {t: ['In the project and the tender', 'Nella commessa e nella gara'], w: [
    ['commessa', ['A job the company has won. At work, this is often the word for “project”.', 'Un lavoro affidato all’azienda. In inglese si dice di solito “project”.']],
    ['committente', ['The client.', 'Chi chiede e paga l’opera. In inglese “client”.']],
    ['stazione appaltante', ['The body that awards a public contract.', 'Chi affida un contratto pubblico.'], 'defs'],
    ['PFTE', ['The first of the two design levels in public works: feasibility and main choices.', 'Progetto di fattibilità tecnico-economica: il primo dei due livelli di progettazione nei lavori pubblici.'], 'a41'],
    ['computo metrico', ['The list of quantities. With prices it becomes “computo metrico estimativo” (CME), the cost estimate.', 'L’elenco delle quantità. Con i prezzi diventa “estimativo” (CME), cioè la stima del costo.'], 'cme'],
    ['prezzario', ['The official price list, updated every year by the regions.', 'L’elenco ufficiale dei prezzi, aggiornato ogni anno dalle regioni.'], 'a41'],
    ['SAL', ['The statement of all work done so far, used to pay an instalment.', 'Stato di avanzamento lavori: riassume il lavoro fatto fino a quel momento e serve a pagare un acconto.'], 'a114'],
    ['variante', ['A change to the approved design during the works.', 'Una modifica al progetto approvato durante i lavori.'], 'a114'],
    ['collaudo', ['The final check that the work was built properly and as agreed.', 'La verifica finale che l’opera sia eseguita a regola d’arte e come da contratto.'], 'a114']]},
  {t: ['People', 'Persone'], w: [
    ['RUP', ['The person in charge of a public project on the client’s side.', 'Responsabile unico del progetto: chi guida un intervento pubblico per il committente.'], 'defs'],
    ['progettista', ['The designer, not the project manager.', 'Chi progetta l’opera. In inglese “designer”, non “project manager”.']],
    ['impresa', ['The contractor.', 'Chi costruisce. In inglese “contractor”.']],
    ['geometra', ['A building and surveying technician with their own professional register. Not a geometry teacher.', 'Un tecnico dell’edilizia e del rilievo, con un proprio albo professionale.'], 'giu']]},
  {t: ['On drawings and on site', 'Nei disegni e in cantiere'], w: [
    ['elaborato', ['Any document you deliver: a drawing, a report, a schedule.', 'Qualsiasi documento da consegnare: un disegno, una relazione, un abaco.']],
    ['prospetto', ['Elevation (the drawing).', 'Il disegno di una facciata. In inglese “elevation”.']],
    ['quota', ['A height or a dimension on a drawing.', 'Un’altezza o una misura su un disegno. In inglese “level” o “dimension”.']],
    ['solaio', ['The structural floor between two storeys.', 'La struttura orizzontale tra due piani. In inglese “floor slab”.']],
    ['controsoffitto', ['Suspended ceiling.', 'Il soffitto sospeso. In inglese “suspended ceiling”.']],
    ['cavedio', ['The vertical shaft where pipes and ducts run.', 'Lo spazio verticale per tubi e canali. In inglese “shaft”.']],
    ['pozzetto', ['Inspection chamber: the small box in the ground for pipes or cables.', 'La piccola camera interrata per tubi o cavi. In inglese “inspection chamber”.']]]}
];
const CSS = `<style>table.t,table.two{margin:8px 0}table.t td:first-child,table.two td:first-child{font-weight:600}table.two td:first-child{width:42%}
.fold{display:grid;gap:8px;margin-top:16px}.fold details{border:1px solid var(--line);border-radius:12px;padding:0 16px}.fold summary{display:flex;align-items:center;min-height:48px}.fold summary .n{margin-left:auto;font-weight:400;font-size:15px;color:var(--soft)}
dl.w{margin:0;padding:0 0 8px}dl.w div{display:grid;grid-template-columns:minmax(0,15em) minmax(0,1fr);gap:0 16px;border-top:1px solid var(--line);padding:8px 0;font-size:16px}dl.w dt{font-weight:600}dl.w dd{margin:0}
.card h3{font-size:var(--s17);margin:16px 0 4px}ol.steps{padding-left:22px;margin:8px 0}ol.steps li{margin:8px 0}code{font-size:.92em;overflow-wrap:anywhere}
@media(max-width:700px){dl.w div{grid-template-columns:1fr}table.t thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}table.t tr{display:block;border-top:1px solid var(--line);padding:8px 0}table.t td{display:block;border:0;padding:2px 0}table.t td[data-h]::before{content:attr(data-h) ": ";font-weight:600}table.q td[data-h]::before{content:none}}</style>`;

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
  const group = (g, n) => `<details${n ? '' : ' open'}><summary><span>${g.t[i]}</span><span class="n">${g.w.length} ${tr('words','parole')}</span></summary><dl class="w">${g.w.map(([w, x, s]) => `<div><dt lang="it">${w}</dt><dd>${esc(x[i])}${s ? ` (${src(s, tr('source','fonte'))})` : ''}</dd></div>`).join('')}</dl></details>`;
  const say = (a, b) => [it(a), b];

  const h1 = tr('Working in BIM in Italy as a foreigner: words, rules and traps', 'Lavorare nel BIM in Italia se vieni dall’estero: parole, regole ed equivoci');
  const lead = tr('You may know Revit well and still get lost in an Italian advert or meeting. These are the words, names and rules to know first.',
    'Puoi conoscere bene Revit e perderti lo stesso in un annuncio o in una riunione in Italia. Ecco le parole, i nomi e le regole da conoscere per primi.');
  const body = `${CSS}
<div class="card note"><h2>${tr('Is English enough?','Basta l’inglese?')}</h2>
<p>${tr(`Sometimes, but do not count on it. Of ${G.of} Italian BIM adverts checked for language, <b>${G.english}</b> name English. Only <b>${G.englishNoItalian}</b> are written in English, require it and do not mention Italian. An advert that does not mention Italian may still expect it, so ask before you apply.`,
  `A volte, ma non contarci. Su ${G.of} annunci BIM italiani controllati per la lingua, <b>${G.english}</b> citano l’inglese. Solo <b>${G.englishNoItalian}</b> sono scritti in inglese, lo richiedono e non citano l’italiano. Un annuncio che non cita l’italiano può darlo per scontato: chiedilo prima di candidarti.`)}</p>
<p class="small muted">${tr(`A small sample, not market statistics. ${link('bim-jobs-italy/','it/lavoro-bim/','See the count')}`,`È un piccolo campione, non una statistica di mercato. ${link('bim-jobs-italy/','it/lavoro-bim/','Vedi il conteggio')}`)}</p></div>

<div class="card"><h2>${tr('Words that mislead','Parole che ingannano')}</h2>
<p>${tr('They look familiar, but they mean something else. Learn these first.','Sembrano familiari, ma significano altro. Impara prima queste.')}</p>
${table([tr('Italian','Italiano'), tr('Looks like','Fa pensare a'), tr('What it means','Che cosa significa')], [
  [it('progetto'), 'project', tr(`Usually the <b>design</b>. “${it('Progetto esecutivo')}” is the detailed design, the second of the two levels in public works (${src('a41','art. 41')}). Older documents also name a level in between, “${it('progetto definitivo')}”, which ${src('defin','the 2023 code removed')}.`,`Di solito in inglese è <b>design</b>. Il “progetto esecutivo” è il “detailed design”, il secondo dei due livelli nei lavori pubblici (${src('a41','art. 41')}). I documenti più vecchi citano anche un livello intermedio, il “progetto definitivo”, ${src('defin','eliminato dal Codice del 2023')}.`)],
  [it('direttore dei lavori (DL)'), 'site manager', tr(`Works for the <b>client</b> and checks the contractor’s work (${src('a114','Annex II.14')}). The contractor’s own person is the “${it('direttore di cantiere')}” (${src('dcant','source')}).`,`Lavora per il <b>committente</b> e controlla l’esecuzione (${src('a114','Allegato II.14')}). La persona dell’impresa è il “direttore di cantiere” (${src('dcant','fonte')}).`)],
  [it('impianti'), 'plants', tr('Building services: mechanical, electrical and plumbing (MEP).','In inglese “building services” o MEP: meccanici, elettrici e idraulici.')],
  [it('pianta, piano'), 'plant, piano', tr(`“${it('Pianta')}” is the plan drawing. “${it('Piano')}” is a storey, or a plan in the sense of a document.`,'“Pianta” è il disegno, “plan”. “Piano” è un livello dell’edificio, “storey”, oppure un documento, “plan”.')],
  [it('diploma'), 'university diploma', tr(`The <b>upper-secondary school</b> certificate. A university degree is “${it('laurea')}” (${src('deg','source')}).`,`Il titolo della <b>scuola superiore</b>. Il titolo universitario è la “laurea” (${src('deg','fonte')}).`)],
  ['LOD', 'LOD 300', tr(`UNI 11337-4 uses <b>letters, A to G</b> (${src('lod','source')}), and public clients use them too (${src('ci','example, 4.8')}). Do not turn a letter into a number by yourself: ask for the definition.`,`La UNI 11337-4 usa <b>lettere, da A a G</b> (${src('lod','fonte')}), e così anche i committenti pubblici (${src('ci','esempio, 4.8')}). Non trasformare da solo una lettera in un numero: chiedi la definizione.`)]
])}</div>

<div class="card"><h2>${tr('Names you already know, in Italian','Nomi che conosci già, in italiano')}</h2>
${table([tr('You know it as','Lo conosci come'), tr('In Italy','In Italia')], [
  ['EIR', it('capitolato informativo (CI)')],
  [tr('BEP, before the contract','BEP, prima del contratto'), it('offerta di gestione informativa (oGI)')],
  [tr('BEP, after the contract','BEP, dopo il contratto'), it('piano di gestione informativa (pGI)')],
  ['CDE', it('ambiente di condivisione dei dati (ACDat)')],
  ['Level of information need', it('livello di fabbisogno informativo')],
  ['Clash detection', `${it('controllo delle interferenze')} (${src('clash','Revit')})`],
  ['Federated model', it('modello federato')],
  ['Schedule', `${it('abaco')} (${src('abaco','Revit')})`],
  ['Sheet', `${it('tavola')} (${src('tav','Revit')})`]
], 'two')}
<p class="small muted">${tr(`The first three are the closest match, not identical documents (${src('uni','UNI’s guide')}). More in ${link('capitolato-informativo/','it/capitolato-informativo/','the article on these documents')} and ${link('cde-acdat/','it/acdat-cde/','the one on the CDE')}.`,`I primi tre sono i documenti più vicini, non identici (${src('uni','guida di UNI')}). Di più nell’${link('capitolato-informativo/','it/capitolato-informativo/','articolo su questi documenti')} e in ${link('cde-acdat/','it/acdat-cde/','quello sull’ACDat')}.`)}</p></div>

<div class="card"><h2>${tr(`${total} words from adverts and work`,`${total} parole da annunci e lavoro`)}</h2>
<p>${tr('Open the group you need now.','Apri il gruppo che ti serve adesso.')}</p>
<div class="fold">${WORDS.map(group).join('')}</div></div>

<div class="card"><h2>${tr('Laws and standards to know by name','Leggi e norme da conoscere per nome')}</h2>
${table([tr('Name','Nome'), tr('What it is','Che cos’è'), tr('Adverts that name it','Annunci che la citano')], [
  ['UNI 11337', tr(`The Italian BIM standard. Part 7 describes the BIM roles. ${link('uni-11337/','it/uni-11337/','Read more')}`,`La norma italiana sul BIM. La parte 7 descrive i ruoli BIM. ${link('uni-11337/','it/uni-11337/','Leggi di più')}`), inAds('uni11337')],
  ['ISO 19650', tr(`The international standard you may already know. ${link('iso-19650/','it/iso-19650/','Read more')}`,`La norma internazionale che forse conosci già. ${link('iso-19650/','it/iso-19650/','Leggi di più')}`), inAds('iso19650')],
  ['D.Lgs. 36/2023', tr(`The public contracts code, often just “${it('il Codice')}”. Article 43 is about BIM. ${link('bim-mandatory-italy/','it/obbligo-bim/','See when BIM is mandatory')}`,`Il codice dei contratti pubblici, spesso solo “il Codice”. L’articolo 43 riguarda il BIM. ${link('bim-mandatory-italy/','it/obbligo-bim/','Vedi quando il BIM è obbligatorio')}`), inAds('law')],
  ['D.Lgs. 81/2008', tr('The law on health and safety at work. Your safety training comes from it.','La legge su salute e sicurezza sul lavoro. Da qui viene la tua formazione sulla sicurezza.'), tr('Not counted','Non contata')]
])}</div>

<div class="card"><h2>${tr('Where people can get stuck','Dove ci si può bloccare')}</h2>
<h3>${tr('Employee or freelancer?','Dipendente o in proprio?')}</h3>
<p>${tr(`Of ${ADS.read} adverts in Italian opened for this page, ${ADS.piva} mention a “${it('partita IVA')}”. Then you pay your own tax and social contributions (${src('piva','source')}), so the same figure is worth less than an employee’s pay. Ask which contract it is before you talk about money.`,`Su ${ADS.read} annunci in italiano aperti per questa pagina, ${ADS.piva} parlano di partita IVA. In quel caso tasse e contributi sono a tuo carico (${src('piva','fonte')}), quindi la stessa cifra vale meno di uno stipendio da dipendente. Chiedi quale contratto è prima di parlare di soldi.`)}</p>
<h3>${tr('Calling yourself “architetto” or “ingegnere”','Presentarsi come “architetto” o “ingegnere”')}</h3>
<p>${tr(`In Italy these titles belong to people who passed the state exam and are on the register (${src('dpr','D.P.R. 328/2001')}). A degree alone is not enough. With a title from abroad you first need recognition: for architects from the ${src('mur','Ministry of University')}, for engineers and geometri from the ${src('giu','Ministry of Justice')}. My advice: if the advert does not ask for “${it('iscrizione all’albo')}”, write the name of your degree on your CV.`,`In Italia questi titoli spettano a chi ha superato l’esame di Stato ed è iscritto all’albo (${src('dpr','D.P.R. 328/2001')}). La sola laurea non basta. Con un titolo estero serve prima il riconoscimento: per gli architetti dal ${src('mur','Ministero dell’Università')}, per ingegneri e geometri dal ${src('giu','Ministero della Giustizia')}. Il mio consiglio: se l’annuncio non chiede l’iscrizione all’albo, scrivi nel CV il nome della tua laurea.`)}</p>
<h3>${tr('Reading the pay','Leggere lo stipendio')}</h3>
<p>${tr(`RAL is gross and includes the extra monthly payments, usually a 13th and sometimes a 14th (${src('ral','source')}). Ask how many there are, and which CCNL and level apply: they set the minimum (${src('ccnl','Ministry of Labour')}).`,`La RAL è lorda e comprende le mensilità aggiuntive: di solito la tredicesima, a volte la quattordicesima (${src('ral','fonte')}). Chiedi quante sono, e quale CCNL e livello si applicano: fissano il minimo (${src('ccnl','Ministero del Lavoro')}).`)}</p>
<h3>${tr('The safety course','Il corso sulla sicurezza')}</h3>
<p>${tr(`The law says that safety training must be easy to understand, and that immigrant workers’ knowledge of the course language must be checked first (${src('a37','art. 37, c. 13')}). If you do not follow it in Italian, say so before it starts.`,`La legge dice che la formazione sulla sicurezza deve essere facilmente comprensibile e che per i lavoratori immigrati va prima verificata la conoscenza della lingua del corso (${src('a37','art. 37, c. 13')}). Se non lo segui bene in italiano, dillo prima che inizi.`)}</p></div>

<div class="card"><h2>${tr('Questions to have ready','Domande da avere pronte')}</h2>
${table(lang === 'it' ? ['In italiano', 'In inglese'] : ['In Italian', 'In English'], [
  say('Per questo lavoro serve anche l’italiano? A che livello?', 'Do I also need Italian for this job? At what level?'),
  say('È un contratto da dipendente o con partita IVA?', 'Is it an employee contract or freelance?'),
  say('Qual è la RAL prevista, e su quante mensilità?', 'What is the gross yearly pay, and over how many monthly payments?'),
  say('C’è un capitolato informativo per questa commessa?', 'Is there an EIR for this project?'),
  say('Chi approva il modello prima della consegna?', 'Who approves the model before delivery?'),
  say('Può ripetere più lentamente, per favore?', 'Could you repeat that more slowly, please?')
], 't q')}</div>

<div class="card"><h2>${tr('How to practise this week','Come esercitarsi questa settimana')}</h2><ol class="steps">
<li>${tr(`Open a ${src('ci','real capitolato informativo')} and find these words: ${it('elaborati, interferenze, modello federato, impianti')}.`,`Apri un ${src('ci','vero capitolato informativo')} e cerca queste parole: elaborati, interferenze, modello federato, impianti.`)}</li>
<li>${tr(`Start Revit in Italian: in the shortcut’s Target field, set the language to <code>/language ITA</code> (${src('rvt','Autodesk')}).`,`Avvia Revit in italiano: nel campo Destinazione del collegamento imposta la lingua su <code>/language ITA</code> (${src('rvt','Autodesk')}).`)}</li>
<li>${tr('Describe one of your projects in Italian in one minute. Use at least five words from this page.','Descrivi un tuo progetto in italiano in un minuto. Usa almeno cinque parole di questa pagina.')}</li>
<li>${tr(`For the language itself, start from the ${src('ita','online courses and exercises')} listed on the Portal of the Italian language.`,`Per la lingua, parti dai ${src('ita','corsi ed esercizi online')} elencati sul Portale della lingua italiana.`)}</li></ol>
<p>${tr(`<b>Which word or situation blocked you?</b> <a href="${FORM}" rel="noopener">Tell me</a>, so I can add it for the next person.`,`<b>Quale parola o situazione ti ha bloccato?</b> <a href="${FORM}" rel="noopener">Scrivimelo</a>, così la aggiungo per chi viene dopo.`)}</p></div>

<div class="card"><details><summary>${tr('Sources and limits','Fonti e limiti')}</summary><ul class="src">${Object.values(S).map(([n, u, x]) => `<li><a href="${esc(u)}" rel="noopener">${esc(lang === 'it' && x || n)}</a></li>`).join('')}</ul>
<p class="small muted">${tr(`Opened on ${l.date(CHECKED)}. Laws were read on legal websites, not in the Gazzetta Ufficiale, and the full text of UNI 11337 is sold and was not read. Words without a source are common words, translated by me. This page does not cover visas or work permits, and it is not legal or tax advice.`,`Aperte il ${l.date(CHECKED)}. Le leggi sono state lette su siti giuridici, non in Gazzetta Ufficiale; il testo completo della UNI 11337 è a pagamento e non è stato letto. Le parole senza fonte sono di uso comune, spiegate da me. Questa pagina non tratta visti o permessi di lavoro e non è un parere legale o fiscale.`)}</p></details></div>`;
  const desc = tr('For foreigners who want to work in BIM in Italy: words that mislead, Italian names for EIR, BEP and CDE, terms from job adverts, laws to know and questions to ask.',
    'Per chi viene da un altro Paese e vuole lavorare nel BIM in Italia: parole che ingannano, nomi italiani di EIR, BEP e CDE, termini degli annunci, leggi e domande da fare.');
  return shell({lang, page, title: tr('BIM in Italy for foreigners: words and rules', 'BIM in Italia per chi viene dall’estero') + ' | Bivio BIM', desc, h1, lead: esc(lead), body, modified: changed(page[lang], JSON.stringify([h1, lead, body]))});
}
module.exports = {foreignersPage};

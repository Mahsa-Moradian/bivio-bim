'use strict';
// Short answers to questions people get stuck on, shown inside the topic guides (English and Italian). Used by build-pages.js.
// cde: what each Autodesk Forma product and folder permission lets you do. iso19650: how it differs from UNI 11337 and which to learn first.
// cde also explains the process (states, metadata, responsibilities, approvals) before any product; art43: the three roles a contracting authority must appoint.
// Autodesk changes names and packages often: read the sources again at each review and update CHECKED.
const {cdeRoute} = require('./cde-route.js');
const CHECKED = '2026-12-25';
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf-yd_MGCUNgLLi4n1z4sXxIT5Dbux_o_kN7b2n-jPgO1uKEw/viewform';   // the same form as in the footer of the home page
const S = {
  names: 'https://www.autodesk.com/blogs/construction/autodesk-construction-cloud-is-now-forma/',
  ess: 'https://www.autodesk.com/eu/products/forma-data-management/overview',
  diff: 'https://help.autodesk.com/view/DOCS/ENU/?guid=FDM_FDME_Comparison',
  types: 'https://www.autodesk.com/blogs/construction/what-autodesk-model-management-subscription-type-is-best-for-me/',
  aec: 'https://www.autodesk.com/collections/architecture-engineering-construction/included-software',
  perm: 'https://aps.autodesk.com/blog/folder-permission-api-forma-and-bim-360-released',
  uni0: 'https://www.lavoripubblici.it/documenti2024/lvpb1/guida-serie-uni-11337-bim.pdf',
  guid: 'https://ukbimframework.org/wp-content/uploads/2020/02/ISO_19650_Guidance_Part_2_Processes_for_Project_Delivery_ThirdEdition.pdf',
  uni4: 'https://biblus.acca.it/building-information-modeling-bim-nella-normativa-tecnica-iitaliana-la-uni11337-4/',
  mit: 'https://www.mit.gov.it/nfsmitgov/files/media/notizia/2026-02/2%20-%20Allegato%201_LG_23.02.2026.pdf',
  law: 'https://serviziocontrattipubblici.it/media/hnxnnlxj/allegato-i9.pdf'
};
const CSS = `<style>table.t{margin:10px 0}@media(max-width:700px){table.t thead{display:none}table.t,table.t tbody,table.t tr,table.t td{display:block}table.t tr{border-top:1px solid var(--line);padding:10px 0}table.t td{border:0;padding:3px 0}table.t td[data-h]::before{content:attr(data-h) ": ";font-weight:600}}</style>`;

// id: topic id. Returns '' for topics without a question.
function questionCard({id, lang, l, esc}){
  const {tr} = l, up = lang === 'it' ? '../../' : '../';
  const page = (en, it, text) => `<a href="${up}${lang === 'it' ? it : en}">${text}</a>`;
  const src = (k, text) => `<a href="${esc(S[k])}" rel="noopener">${text}</a>`;
  const table = (heads, rows) => `<table class="t"><thead><tr>${heads.map(h => h ? `<th>${h}</th>` : '<td></td>').join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><td><b>${a}</b></td>${r.map((c, i) => `<td data-h="${heads[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const ask = `<p class="small">${tr(`Stuck on something else? <a href="${FORM}" rel="noopener">Send your question</a>.`,`Hai un altro dubbio? <a href="${FORM}" rel="noopener">Manda la tua domanda</a>.`)}</p>`;

  if (id === 'cde') return `${CSS}
<div class="card" id="process"><h2>${tr('How it works: the process first','Come funziona: prima il processo')}</h2>
<p>${tr('A CDE is a set of rules before it is a product. The rules are the same on every platform: each file has a state, and it changes state only after a check by a named person.','Un ACDat è un insieme di regole prima di essere un prodotto. Le regole sono le stesse su ogni piattaforma: ogni file ha uno stato, e lo cambia solo dopo il controllo di una persona precisa.')}</p>
<h3>${tr('1. States, approvals and who is responsible','1. Stati, approvazioni e responsabilità')}</h3>
${cdeRoute({tr, esc})}
<details class="asTable"><summary>${tr('The same states in a table, with the Italian states (UNI 11337-4)','Gli stessi stati in una tabella, con gli stati della UNI 11337-4')}</summary>
${table([tr('State','Stato'), tr('Who can use the file','Chi può usare il file'), tr('Check before the next state','Controllo prima dello stato successivo'), tr('Italian state (UNI 11337-4)','Stato nella UNI 11337-4')], [
  [tr('Work in progress','In lavorazione'), tr('Only the team that is making it','Solo il team che lo produce'), tr('The team checks and approves its own file','Il team controlla e approva il proprio file'), 'L0'],
  [tr('Shared','Condiviso'), tr('The other teams, for coordination','Gli altri team, per il coordinamento'), tr('The lead designer or contractor authorises it, then the client accepts it','Il capofila (progettista o impresa) lo autorizza, poi il committente lo accetta'), 'L1'],
  [tr('Published','Pubblicato'), tr('Everyone, for the use it was approved for','Tutti, per l’uso per cui è stato approvato'), tr('A new version starts again from work in progress','Una nuova versione riparte dalla lavorazione'), 'L2'],
  [tr('Archive','Archivio'), tr('Kept as a record of what was shared and published','Conservato come traccia di ciò che è stato condiviso e pubblicato'), tr('None','Nessuno'), 'L3']
])}</details>
<p>${tr(`UNI 11337-4 also gives each file ${src('uni4','an approval state')}: A0 to be approved, A1 approved, A2 approved with comments, A3 not approved.`,`La UNI 11337-4 dà a ogni file anche ${src('uni4','uno stato di approvazione')}: A0 da approvare, A1 approvato, A2 approvato con commenti, A3 non approvato.`)}</p>
<h3>${tr('2. Metadata','2. Metadati')}</h3>
<p>${tr('Every file needs a unique name and three labels: the revision (which version it is), the status (what it may be used for) and the classification (what it is about).','Ogni file ha bisogno di un nome univoco e di tre etichette: la revisione (quale versione è), lo stato (per che cosa si può usare) e la classificazione (di che cosa tratta).')}</p>
<h3>${tr('3. Who looks after it','3. Chi se ne occupa')}</h3>
<p>${tr(`The CDE manager sets up access, states and approval flows. The BIM coordinator uses them every day: takes only shared models, and publishes the results of coordination. A public client must appoint a manager for its CDE: ${page('bim-mandatory-italy/#roles','it/obbligo-bim/#roles','see the three roles in the law')}.`,`Il CDE manager imposta accessi, stati e flussi di approvazione. Il BIM coordinator li usa ogni giorno: prende solo modelli condivisi e pubblica i risultati del coordinamento. Una stazione appaltante deve nominare un gestore del proprio ACDat: ${page('bim-mandatory-italy/#roles','it/obbligo-bim/#roles','vedi i tre ruoli previsti dalla legge')}.`)}</p>
<p class="small muted">${tr(`States, checks and metadata from the ${src('guid','UK BIM Framework guidance on ISO 19650-2')}; Italian states from ${src('uni4','BibLus')}. The texts of the standards themselves were not read, and matching the two sets of states is the author’s reading.`,`Stati, controlli e metadati dalla ${src('guid','guida dello UK BIM Framework alla ISO 19650-2')}; stati italiani da ${src('uni4','BibLus')}. I testi delle norme non sono stati letti, e la corrispondenza tra le due serie di stati è una lettura dell’autrice.`)}</p></div>
<div class="card" id="forma"><h2>${tr('Autodesk Forma (ACC): why can’t I see the clashes?','Autodesk Forma (ACC): perché non vedo le interferenze?')}</h2>
<p>${tr(`Two things decide what you can do: the product your company pays for, and the permission the project administrator gives you. In March 2026 ${src('names','Autodesk Construction Cloud (ACC) became Autodesk Forma')}, so you will meet both names.`,`Quello che puoi fare dipende da due cose: il prodotto che paga la tua azienda e il permesso che ti dà l’amministratore del progetto. A marzo 2026 ${src('names','Autodesk Construction Cloud (ACC) è diventato Autodesk Forma')}, quindi troverai entrambi i nomi.`)}</p>
<h3>${tr('1. The product','1. Il prodotto')}</h3>
${table([tr('Product','Prodotto'), tr('What you can do','Che cosa puoi fare'), tr('Clashes','Interferenze')], [
  ['Forma Data Management Essentials', tr(`Store and open files, add markups and issues. ${src('ess','Comes with')} a single Revit, AutoCAD or Civil 3D subscription`,`Archiviare e aprire file, aggiungere annotazioni e issue. ${src('ess','È incluso')} nell’abbonamento singolo a Revit, AutoCAD o Civil 3D`), 'No'],
  [tr('Forma Data Management<br>(was Autodesk Docs)','Forma Data Management<br>(prima Autodesk Docs)'), tr(`The same, plus ${src('diff','reviews and transmittals')}. Part of the ${src('aec','AEC Collection')}`,`Le stesse cose, più ${src('diff','revisioni e trasmissioni')}. Fa parte della ${src('aec','AEC Collection')}`), 'No'],
  [tr('Forma Design Collaboration<br>(was BIM Collaborate Pro)','Forma Design Collaboration<br>(prima BIM Collaborate Pro)'), tr(`All of the above, plus ${src('types','working together in one Revit model in the cloud')}`,`Tutto quanto sopra, più ${src('types','il lavoro in team sullo stesso modello Revit nel cloud')}`), tr('Yes, in the browser, with Model Coordination','Sì, nel browser, con Model Coordination')],
  ['Navisworks Manage', tr(`Join and check models on your computer; ${src('types','Autodesk lists')} Model Coordination with it too`,`Unire e controllare i modelli sul computer; ${src('types','Autodesk indica')} anche Model Coordination`), tr('Yes, on the computer and in the browser','Sì, sul computer e nel browser')]
])}
<h3>${tr('2. The folder permission','2. Il permesso sulla cartella')}</h3>
<p>${tr(`There are ${src('perm','six levels')}, and each one adds something to the one before: view, download, publish markups, upload, edit, manage. Two colleagues with the same product can therefore see different buttons.`,`I ${src('perm','livelli sono sei')} e ognuno aggiunge qualcosa al precedente: vedere, scaricare, pubblicare annotazioni, caricare, modificare, gestire. Per questo due colleghi con lo stesso prodotto possono vedere pulsanti diversi.`)}</p>
<p><b>${tr('What to ask the project administrator:','Che cosa chiedere all’amministratore del progetto:')}</b> ${tr('“Which Forma product is assigned to me, what is my permission on this folder, and do I have access to Model Coordination?”','«Quale prodotto Forma mi è assegnato, che permesso ho su questa cartella e ho accesso a Model Coordination?»')}</p>
<p class="small muted">${tr(`Read on Autodesk’s pages on ${l.date(CHECKED)}, not tested in the software. Names and packages change often.`,`Dalle pagine Autodesk lette il ${l.date(CHECKED)}, senza prova nel software. Nomi e pacchetti cambiano spesso.`)}</p>
${ask}</div>`;

  if (id === 'art43') return `${CSS}
<div class="card" id="roles"><h2>${tr('Three roles a public client must appoint','Tre ruoli che la stazione appaltante deve nominare')}</h2>
<p>${tr(`A contracting authority that adopts BIM must appoint these people (${src('law','Annex I.9, art. 1, c. 3')}). For you they are possible jobs on the client’s side.`,`Una stazione appaltante che adotta il BIM deve nominare queste figure (${src('law','Allegato I.9, art. 1, c. 3')}). Per te sono possibili sbocchi dalla parte del committente.`)}</p>
${table([tr('Role in the law','Ruolo nella legge'), tr('How many','Quanti'), tr('What they do','Che cosa fa'), tr('Closest role on this site','Ruolo più vicino su questo sito')], [
  [tr('Manager of the common data environment<br>(gestore dell’ACDat)','Gestore dell’ambiente di condivisione dei dati (ACDat)'), tr('One for the authority','Uno per l’ente'), tr('Sets up the CDE, access rights and approval flows','Configura l’ACDat, gli accessi e i flussi di approvazione'), 'CDE manager'],
  [tr('Manager of digital processes<br>(gestore dei processi digitali)','Gestore dei processi digitali'), tr('At least one for the authority','Almeno uno per l’ente'), tr('Keeps the authority’s BIM standards, procedures and tender templates','Cura standard, procedure e modelli di gara dell’ente'), 'BIM manager'],
  [tr('Coordinator of information flows<br>(coordinatore dei flussi informativi)','Coordinatore dei flussi informativi'), tr('One for each project','Uno per ogni intervento'), tr('Prepares the capitolato informativo, checks the pGI and follows the deliveries','Prepara il capitolato informativo, verifica il pGI e segue le consegne') + ' (' + page('capitolato-informativo/','it/capitolato-informativo/', tr('what they are','che cosa sono')) + ')', 'BIM coordinator']
])}
<h3>${tr('How people get there','Come ci si arriva')}</h3>
<ul class="facts"><li>${tr('The law prefers the authority’s own employees, also on fixed-term contracts. If nobody inside is suitable, the authority gives the work to someone outside.','La legge preferisce i dipendenti dell’ente, anche a tempo determinato. Se all’interno non c’è nessuno di adatto, l’ente affida le funzioni all’esterno.')}</li>
<li>${tr(`You need documented experience or a training course completed successfully. The ${src('mit','MIT guidelines')} say the code does not ask for a specific degree or certification; a single authority or tender may still ask for one.`,`Servono esperienza documentata o un corso di formazione frequentato con profitto. Secondo le ${src('mit','linee guida MIT')} il codice non richiede titoli di studio o certificazioni specifiche; un singolo ente o una gara può comunque chiederli.`)}</li></ul>
<p class="small muted">${tr(`Tasks and matching roles from the MIT guidelines, sections 2.4.1 to 2.4.3, read on ${l.date('2026-12-27')}. How many of these jobs are open was not measured.`,`Compiti e ruoli corrispondenti dalle linee guida MIT, paragrafi 2.4.1–2.4.3, lette il ${l.date('2026-12-27')}. Quanti di questi posti siano aperti non è stato misurato.`)}</p></div>`;

  if (id === 'iso19650') return `${CSS}
<div class="card" id="iso-uni"><h2>${tr('ISO 19650 or UNI 11337: what is the difference?','ISO 19650 o UNI 11337: che differenza c’è?')}</h2>
<p>${tr('They are not rivals. ISO 19650 gives the international method; UNI 11337 adds the Italian words, documents and job roles.','Non sono in concorrenza. La ISO 19650 dà il metodo internazionale; la UNI 11337 aggiunge parole, documenti e ruoli italiani.')}</p>
${table(['', 'ISO 19650', 'UNI 11337'], [
  [tr('Where','Dove'), tr('International; in Italy it is called UNI EN ISO 19650','Internazionale; in Italia si chiama UNI EN ISO 19650'), tr('Italy','Italia')],
  [tr('What the client asks for','Che cosa chiede il committente'), 'EIR', 'Capitolato informativo'],
  [tr('Plan sent with the offer','Piano inviato con l’offerta'), 'Pre-appointment BEP', 'Offerta di gestione informativa (oGI)'],
  [tr('Plan for doing the work','Piano per svolgere il lavoro'), 'BEP', 'Piano di gestione informativa (pGI)'],
  [tr('Shared place for files','Luogo condiviso per i file'), 'CDE', 'ACDat'],
  [tr('How much detail','Quanto dettaglio'), tr('Level of information need','Livello di fabbisogno informativo'), tr('LOD scale (Part 4)','Scala dei LOD (parte 4)')],
  [tr('People','Persone'), tr('The parties and teams in a project, not job profiles','Le parti e i team di un progetto, non i profili professionali'), tr('Four job roles that can be certified (Part 7)','Quattro ruoli che si possono certificare (parte 7)')],
  [tr('Italian public works','Lavori pubblici in Italia'), tr(`${src('law','Applies')} when BIM is used`,`${src('law','Si applica')} quando si usa il BIM`), tr('A useful reference','Un riferimento utile')]
])}
<h3>${tr('Which one first?','Quale studiare prima?')}</h3>
<p>${tr(`<b>ISO 19650 first, for the ideas:</b> who asks for information, who delivers it, and how it is approved. Then learn the Italian names in ${page('uni-11337/','it/uni-11337/','UNI 11337')}. Start with UNI only if a job, a tender or an exam names it.`,`<b>Prima la ISO 19650, per i concetti:</b> chi chiede le informazioni, chi le consegna e come si approvano. Poi impara i nomi italiani nella ${page('uni-11337/','it/uni-11337/','UNI 11337')}. Parti dalla UNI solo se la chiede un lavoro, una gara o un esame.`)}</p>
<p>${tr(`The three documents in the table, with a real example: ${page('capitolato-informativo/','it/capitolato-informativo/','capitolato informativo, oGI and pGI')}.`,`I tre documenti della tabella, con un esempio reale: ${page('capitolato-informativo/','it/capitolato-informativo/','capitolato informativo, oGI e pGI')}.`)}</p>
<p>${tr(`Learning a standard and paying for a certificate are two different steps: ${page('which-bim-certificate/','it/quale-certificazione-bim/','which certificate is right for you?')}`,`Studiare una norma e pagare una certificazione sono due passi diversi: ${page('which-bim-certificate/','it/quale-certificazione-bim/','quale certificazione fa per te?')}`)}</p>
<p class="small muted">${tr(`Italian names from ${src('uni0','UNI’s own guide to the series (2024)')}, which also calls the level of information need the natural evolution of LOD. The order is the author’s advice.`,`Nomi italiani dalla ${src('uni0','guida di UNI alla serie (2024)')}, che definisce anche il livello di fabbisogno informativo «la naturale evoluzione del LOD». L’ordine di studio è un consiglio dell’autrice.`)}</p>
${ask}</div>`;

  if (id === 'uni11337') return `
<div class="card"><p><b>${tr('ISO 19650 or UNI 11337?','ISO 19650 o UNI 11337?')}</b> ${page('iso-19650/#iso-uni','it/iso-19650/#iso-uni', tr('See the difference and which to learn first','Vedi la differenza e quale studiare prima'))}</p></div>`;
  return '';
}
module.exports = {questionCard};

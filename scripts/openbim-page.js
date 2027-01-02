'use strict';
// “openBIM, explained with one example” (English and Italian): a topic page under Guides > Articles, like the one on AI.
// Used by build-pages.js. Costs of courses come from radar.json, the advert counts from jobs.json: never type them here.
// Sources were opened on CHECKED. Exam fees and entry rules: read the official pages again at each review.
// The roles and “when to learn it” are the author's judgement. “Why I follow it” holds only what the author said.
// EXERCISE: the result was obtained with the ifctester library 0.9.0 on the two official files (development branch). Run it again if the files change.
const CHECKED = '2027-01-01';
const S = {
  def: ['buildingSMART: what openBIM is', 'https://www.buildingsmart.org/about/openbim/openbim-definition/', 'buildingSMART: che cos’è l’openBIM'],
  flow: ['buildingSMART: openBIM workflows explained', 'https://user.buildingsmart.org/knowledge-base/openbim-workflows-explained', 'buildingSMART: i flussi openBIM spiegati'],
  ifc: ['ISO 16739-1:2024 (IFC)', 'https://www.iso.org/standard/84123.html'],
  ids: ['buildingSMART: IDS', 'https://www.buildingsmart.org/standards/bsi-standards/information-delivery-specification-ids/'],
  bcf: ['buildingSMART: BCF, technical pages', 'https://github.com/buildingSMART/BCF-API', 'buildingSMART: BCF, pagine tecniche'],
  bsdd: ['buildingSMART: bSDD', 'https://www.buildingsmart.org/?p=29545'],
  ifc5: ['buildingSMART: IFC5 development', 'https://github.com/buildingSMART/IFC5-development', 'buildingSMART: sviluppo di IFC5'],
  law: ['D.Lgs. 36/2023, art. 43 (Codice Appalti)', 'https://www.codiceappalti.it/DLGS_36_2023/Articolo_43__Metodi_e_strumenti_di_gestione_informativa_digitale_delle_costruzioni_/12649'],
  annex: ['D.Lgs. 36/2023, Allegato I.9 (Codice Appalti)', 'https://www.codiceappalti.it/DLGS_36_2023/Allegato_I_9_Metodi_e_strumenti_di_gestione_informativa_digitale_delle_costruzioni_/12885'],
  prog: ['buildingSMART: certification programme', 'https://education.buildingsmart.org/our-program', 'buildingSMART: programma di certificazione'],
  entry: ['IBIMI buildingSMART Italia: Entry Level badge', 'https://www.ibimi.it/certificazione/badge-entry-level/', 'IBIMI buildingSMART Italia: badge Entry Level'],
  found: ['IBIMI buildingSMART Italia: Foundation exam', 'https://www.ibimi.it/certificazione/attestato-fondamenti-bim/', 'IBIMI buildingSMART Italia: esame Fondamenti BIM'],
  bodies: ['IBIMI buildingSMART Italia: approved Foundation courses', 'https://www.ibimi.it/corso/bim-fondamenti/', 'IBIMI buildingSMART Italia: corsi approvati per Fondamenti'],
  pract: ['buildingSMART: openBIM Practitioner', 'https://education.buildingsmart.org/openbim-practitioner/'],
  hben: ['TU Wien: BIMcert Handbook, Edition 2024', 'https://repositum.tuwien.at/handle/20.500.12708/192611?mode=full'],
  hbit: ['TU Wien: BIMcert Handbook, Edizione Italiana 2024', 'https://repositum.tuwien.at/handle/20.500.12708/209600'],
  bonsai: ['Bonsai', 'https://bonsaibim.org/'],
  zoom: ['BIMcollab: free viewer and licensed version', 'https://www.bimcollab.com/en/go/free-ifc-viewer/', 'BIMcollab: visualizzatore gratuito e versione con licenza'],
  tester: ['OSArch: IfcTester web app', 'https://community.osarch.org/discussion/3091/a-new-web-app-for-authoring-ids-files-and-running-audits-on-ifc-models', 'OSArch: app web IfcTester'],
  valid: ['buildingSMART: Validation Service, user guide', 'https://buildingsmart.github.io/validate/user/index.html', 'buildingSMART: Validation Service, guida utente'],
  sample: ['buildingSMART: example IDS and IFC files', 'https://github.com/buildingSMART/IDS/tree/development/Examples', 'buildingSMART: file IDS e IFC di esempio'],
  forum: ['buildingSMART forums', 'https://forums.buildingsmart.org/', 'Forum di buildingSMART']
};
// In other countries and in research: only the organisation's own page or a peer-reviewed article. “limit” is as important as the result.
const CASES = [
  {t: ['A railway owner asks for IFC', 'Un gestore ferroviario chiede IFC'], who: ['Bane NOR, Norway', 'Bane NOR, Norvegia'], kind: ['Required', 'Richiesto'],
    did: ['Since autumn 2023, all its new model-based projects must be delivered in IFC.', 'Dall’autunno 2023 tutti i suoi nuovi progetti basati su modelli devono essere consegnati in IFC.'],
    no: ['Checking the delivered models automatically is still described as a goal.', 'Il controllo automatico dei modelli consegnati è ancora descritto come un obiettivo.'],
    src: ['Bane NOR, own page, no date', 'Bane NOR, pagina propria, senza data', 'https://www.banenor.no/en/supplier/krav-og-sikkerhet/regler-og-arbeidsprosesser/bim-and-standardisation-in-railway-infrastructure/']},
  {t: ['A building permit with a model', 'Un permesso edilizio con il modello'], who: ['Municipality of Tuusula, Finland', 'Comune di Tuusula, Finlandia'], kind: ['Since 2026', 'Dal 2026'],
    did: ['Since 1 January 2026 an application can include an IFC 4.3 model with standard content, or the same data typed in a form.', 'Dal 1° gennaio 2026 una domanda può contenere un modello IFC 4.3 con contenuti standard, oppure gli stessi dati inseriti in un modulo.'],
    no: ['The main drawings in PDF are still required. The municipality says its software is not fully ready for models, and for now recommends the form.', 'Le tavole principali in PDF restano obbligatorie. Il Comune dice che il suo software non è del tutto pronto per i modelli e per ora consiglia il modulo.'],
    src: ['Tuusula, own page', 'Tuusula, pagina propria (in inglese)', 'https://tuusula.fi/en/home/housing-and-environment/building-control-and-building-permits/information-model-based-permit-processing/']},
  {t: ['From Revit to structural analysis', 'Da Revit al calcolo strutturale'], who: ['University of Palermo, Italy', 'Università di Palermo, Italia'], kind: ['Published study', 'Studio pubblicato'],
    did: ['Passed the model of a five-storey concrete building from Revit to the PRO_SAP program through IFC.', 'Ha trasferito il modello di un edificio in calcestruzzo di cinque piani da Revit al programma PRO_SAP tramite IFC.'],
    no: ['Not everything arrived: 65% of the columns and 80% of the beams were imported correctly. One building and a few programs, so these numbers are not general.', 'Non è arrivato tutto: il 65% dei pilastri e l’80% delle travi sono stati importati correttamente. È un solo edificio con pochi programmi, quindi questi numeri non valgono in generale.'],
    src: ['Colajanni and others, Buildings, peer-reviewed, 16 December 2025', 'Colajanni e altri, Buildings, articolo con revisione scientifica, 16 dicembre 2025 (in inglese)', 'https://www.mdpi.com/2075-5309/15/24/4540']},
  {t: ['The same file in 31 programs', 'Lo stesso file in 31 programmi'], who: ['GeoBIM benchmark, international', 'GeoBIM benchmark, internazionale'], kind: ['Published study', 'Studio pubblicato'],
    did: ['The participants opened the same standard IFC files in 31 programs and compared what they saw.', 'I partecipanti hanno aperto gli stessi file IFC standard in 31 programmi e confrontato i risultati.'],
    no: ['The results were not consistent, and only 30% of the programs read the position on the map correctly. The tests are from 2019: programs have changed since then.', 'I risultati non erano coerenti e solo il 30% dei programmi leggeva correttamente la posizione geografica. Le prove sono del 2019: da allora i programmi sono cambiati.'],
    src: ['Noardo and others, GeoBIM benchmark 2019, Part I', 'Noardo e altri, GeoBIM benchmark 2019, parte I (in inglese)', 'https://ar5iv.labs.arxiv.org/html/2007.10951']}
];
// courses already on the site: the address must be in radar.json, which gives the price and the language
const COURSES = [
  ['https://www.ibimi.it/certificazione/badge-entry-level/', ['Start here. A 30-minute video course, then a free exam of 10 questions.', 'Inizia da qui. Un videocorso di 30 minuti, poi un esame gratuito di 10 domande.']],
  ['https://autodesk.ifc-manual.com/', ['If you use Revit: how to export a good IFC.', 'Se usi Revit: come esportare un buon IFC.']],
  ['https://academy.bimcollab.com/course/bcfmanagerrevit', ['How to handle BCF issues in Revit, with BIMcollab’s own tool. About 1 hour.', 'Come gestire le segnalazioni BCF in Revit, con lo strumento di BIMcollab. Circa 1 ora.']],
  ['https://academy.bimcollab.com/course/idscourse', ['Writing and checking an IDS, about 4 hours. The course is free, but the exercises need a BIMcollab Zoom licence or its trial.', 'Scrivere e controllare un IDS, circa 4 ore. Il corso è gratuito, ma gli esercizi richiedono una licenza di BIMcollab Zoom o la sua prova.']],
  ['https://edwartens.co.uk/free/bim-coordination-iso-19650-clash-detection', ['For coordinators: clashes, BCF and one module on IDS, in Navisworks or the free Bonsai.', 'Per coordinator: clash, BCF e un modulo sull’IDS, in Navisworks o nel programma gratuito Bonsai.']],
  ['https://osarch.org/2022/11/12/ifc-101-a-free-ifc-crash-course-with-python/', ['For data work: read an IFC with Python, in 10 short videos. You need beginner Python.', 'Per chi lavora con i dati: leggere un IFC con Python, in 10 brevi video. Serve Python di base.']]
];
const VIDEOS = [
  ['ZYwtz841XEU', ['How to make an IDS, in a few minutes.', 'Come si crea un IDS, in pochi minuti.']],
  ['SswHKtcM3mI', ['How to send any Revit property to IFC.', 'Come portare in IFC qualsiasi proprietà di Revit.']]
];

const CSS = `
.flow+p,.rows+p{margin-top:16px}.flow{list-style:none;margin:16px 0 8px;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.flow li{border:1px solid var(--line);border-radius:12px;padding:16px;font-size:16px}.flow b{display:block;font-size:var(--s17);margin-bottom:8px}.flow .k{display:block;color:var(--accent);font-weight:600;font-size:16px;margin-bottom:8px}
.rows{display:grid;gap:8px;margin-top:16px}.rows details{border:1px solid var(--line);border-radius:12px;padding:0 16px}.rows summary{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;column-gap:8px;min-height:44px;padding:8px 0}.rows summary::before{margin:0 4px 0 0}.rows summary .w{grid-column:2;font-size:15px;font-weight:400;color:var(--soft)}.rows summary .kind{grid-column:3;grid-row:1/3;font-weight:400}.rows details p{margin:0 0 8px;font-size:15px}.rows .go{display:inline-flex;align-items:center;min-height:44px}
.kind{display:inline-block;font-size:var(--s13);padding:1px 9px;border:1px solid var(--line);border-radius:999px;color:var(--soft)}
.vids{font-size:var(--s17);margin:18px 0 4px}ol.steps{padding-left:22px;margin:8px 0}ol.steps li{margin:8px 0}
@media(max-width:700px){.flow{grid-template-columns:1fr;gap:8px}.rows summary{grid-template-columns:auto minmax(0,1fr)}.rows summary .kind{grid-column:2;grid-row:auto;justify-self:start;margin-top:4px}
.stack thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.stack tr{display:block;border-top:1px solid var(--line);padding:10px 0}.stack td{display:block;border:0;padding:2px 0}.stack td:first-child{font-weight:600}.stack td[data-l]::before{content:attr(data-l) ": ";font-weight:600}}`;

function openbimPage({page, lang, l, jobs, courses, videos, problems, shell, changed, esc}){
  const {tr} = l, i = lang === 'it' ? 1 : 0, up = lang === 'it' ? '../../' : '../', home = '../';
  const src = (k, text) => `<a href="${esc(S[k][1])}" rel="noopener">${text}</a>`;
  const job = id => jobs.skills.find(x => x.id === id) || (problems.push(`openbim page: ${id} is not in jobs.json`), {n: 0, of: 0});
  const J = {ifc: job('ifc'), bcf: job('bcf'), ids: job('ids')};
  const table = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><td>${a}</td>${r.map((c, n) => `<td data-l="${heads[n + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const line = (b, text) => `<p><b>${b}</b> ${esc(text)}</p>`;
  const caseRow = c => `<details><summary><span>${esc(c.t[i])}</span> <span class="w">${esc(c.who[i])}</span> <span class="kind">${esc(c.kind[i])}</span></summary>${line(tr('What they did:','Che cosa hanno fatto:'), c.did[i])}${line(tr('Limit:','Limite:'), c.no[i])}<p><a class="go" href="${esc(c.src[2])}" rel="noopener">${esc(c.src[i])}</a></p></details>`;
  const courseRow = ([url, note]) => { const c = courses.find(x => x.url === url);
    if (!c) { problems.push(`openbim page: ${url} is not in the courses of radar.json`); return ''; }
    return `<li><a href="${esc(url)}" rel="noopener">${esc(c.name)}</a><span class="m">${esc(c.provider)} · ${c.cost === 'Free' ? tr('Free','Gratuito') : tr('Paid','A pagamento')}${['EN','IT'].includes(c.lang) ? ' · ' + esc(l.lang(c.lang)) : ''}</span><span class="m">${esc(note[i])}</span></li>`; };
  const videoRow = ([id, note]) => { const v = videos.find(x => x.id === id);
    if (!v) { problems.push(`openbim page: video ${id} is not in radar.json`); return ''; }
    return `<li><a href="https://www.youtube.com/watch?v=${id}" rel="noopener">${esc(v.title)}</a><span class="m">YouTube · ${esc(l.lang(v.lang))}</span><span class="m">${esc(note[i])}</span></li>`; };
  const hb = lang === 'it' ? 'hbit' : 'hben';
  const certLink = `<a href="${up}${lang === 'it' ? 'it/quale-certificazione-bim/' : 'which-bim-certificate/'}">`;

  const h1 = tr('openBIM: what it is, where it works and how to learn it', 'openBIM: che cos’è, dove funziona e come impararlo');
  const lead = tr('openBIM means exchanging building data in open formats, so that people with different programs can work together. Here is how the parts fit, with one example.',
    'openBIM significa scambiare i dati di un edificio in formati aperti, così chi usa programmi diversi può lavorare insieme. Ecco come si collegano le parti, con un esempio.');
  const body = `
<style>${CSS}</style>
<div class="card note"><h2>${tr('The short answer','La risposta breve')}</h2><ul class="facts">
<li>${tr('<b>It is not a program.</b> It is a way of working with open standards, kept by buildingSMART.','<b>Non è un programma.</b> È un modo di lavorare con standard aperti, curati da buildingSMART.')}</li>
<li>${tr('<b>Start with IFC.</b> The other parts make sense once you know it.','<b>Inizia da IFC.</b> Le altre parti si capiscono meglio dopo.')}</li>
<li>${tr(`<b>In Italy today:</b> ${J.ifc.n} of ${J.ifc.of} job adverts I counted name IFC or openBIM, ${J.bcf.n} of ${J.bcf.of} BCF and ${J.ids.n} of ${J.ids.of} IDS (<a href="${up}bim-jobs-italy/">the count</a>).`,`<b>In Italia oggi:</b> ${J.ifc.n} annunci di lavoro su ${J.ifc.of} tra quelli che ho contato citano IFC o openBIM, ${J.bcf.n} su ${J.bcf.of} BCF e ${J.ids.n} su ${J.ids.of} IDS (<a href="${up}it/lavoro-bim/">il conteggio</a>).`)}</li>
<li>${tr('<b>So:</b> IFC is useful now. IDS and the rest can set you apart, but few employers ask for them yet.','<b>Quindi:</b> IFC serve già adesso. IDS e il resto possono distinguerti, ma per ora pochi datori di lavoro li chiedono.')}</li></ul></div>

<div class="card"><h2>${tr('One example: a fire door','Un esempio: una porta tagliafuoco')}</h2>
<p>${tr('The client wants every fire door in the model to carry its fire rating.','Il committente vuole che ogni porta tagliafuoco del modello riporti la sua resistenza al fuoco.')}</p>
<ol class="flow">
<li><span class="k">1 · IDS</span><b>${tr('Ask','Chiedere')}</b>${tr('The client writes the rule in a file that a program can read.','Il committente scrive la regola in un file che un programma sa leggere.')}</li>
<li><span class="k">2 · IFC</span><b>${tr('Deliver','Consegnare')}</b>${tr('The designer exports the model from Revit, Archicad or another program.','Il progettista esporta il modello da Revit, Archicad o un altro programma.')}</li>
<li><span class="k">3 · IDS + IFC</span><b>${tr('Check','Controllare')}</b>${tr('A program compares the two and lists the doors without a rating.','Un programma confronta i due file ed elenca le porte senza resistenza al fuoco.')}</li>
<li><span class="k">4 · BCF</span><b>${tr('Report','Segnalare')}</b>${tr('The list goes back as issues. The designer corrects the original model and exports again.','L’elenco torna indietro come segnalazioni. Il progettista corregge il modello originale ed esporta di nuovo.')}</li></ol>
<p>${tr(`The check finds a missing or wrong value. It cannot tell you whether the door is the right one: that is still the designer’s job. The steps follow the ${src('flow','buildingSMART workflow')}.`,`Il controllo trova un valore mancante o sbagliato. Non può dirti se la porta è quella giusta: resta compito del progettista. I passaggi seguono il ${src('flow','flusso di buildingSMART')}.`)}</p></div>

<div class="card"><h2>${tr('The parts, and when to learn them','Le parti, e quando impararle')}</h2>
${table([tr('Part','Parte'), tr('What it does','A che cosa serve'), tr('Status','Stato'), tr('When','Quando')], [
  ['IFC', tr('The model itself, in an open format.','Il modello stesso, in un formato aperto.'), tr(`ISO standard; the current edition is from March 2024 (${src('ifc','ISO')}).`,`Norma ISO; l’edizione attuale è di marzo 2024 (${src('ifc','ISO')}).`), tr('First','Per primo')],
  ['BCF', tr('Issues: a view, a comment and the elements they are about.','Segnalazioni: una vista, un commento e gli elementi a cui si riferiscono.'), tr(`buildingSMART standard, version 3.0 (${src('bcf','source')}).`,`Standard buildingSMART, versione 3.0 (${src('bcf','fonte')}).`), tr('With clash detection','Insieme alla clash detection')],
  ['IDS', tr('The information a model must contain. Data only: it does not check geometry.','Le informazioni che un modello deve contenere. Solo dati: non controlla la geometria.'), tr(`buildingSMART standard since June 2024, version 1.0 (${src('ids','source')}).`,`Standard buildingSMART da giugno 2024, versione 1.0 (${src('ids','fonte')}).`), tr('After IFC','Dopo IFC')],
  ['bSDD', tr('A free online dictionary of classes and properties, so that everyone uses the same names.','Un dizionario online gratuito di classi e proprietà, così tutti usano gli stessi nomi.'), tr(`A buildingSMART service, not a standard (${src('bsdd','source')}).`,`Un servizio di buildingSMART, non uno standard (${src('bsdd','fonte')}).`), tr('When you write requirements','Quando scrivi requisiti')],
  ['IFC5', tr('The next generation of IFC.','La prossima generazione di IFC.'), tr(`Early examples, not for project work (${src('ifc5','source')}).`,`Primi esempi, non per il lavoro di progetto (${src('ifc5','fonte')}).`), tr('Only follow the news','Segui solo le novità')]
])}</div>

<div class="card"><h2>${tr('Why it matters in Italian public works','Perché conta nei lavori pubblici italiani')}</h2>
<p>${tr(`The public contracts code says that digital tools must use platforms that work together through open, non-proprietary formats (${src('law','art. 43')}). Its annex adds that the data must be usable in open formats standardised by independent bodies (${src('annex','Annex I.9')}). IFC is such a format. What a project really asks for is in its <a href="${up}capitolato-informativo/">capitolato informativo</a>.`,
  `Il codice dei contratti pubblici dice che gli strumenti digitali devono usare piattaforme interoperabili tramite formati aperti non proprietari (${src('law','art. 43')}). L’allegato aggiunge che i dati devono essere fruibili in formati aperti standardizzati da organismi indipendenti (${src('annex','Allegato I.9')}). IFC è uno di questi formati. Che cosa chiede davvero una commessa si legge nel suo <a href="${up}it/capitolato-informativo/">capitolato informativo</a>.`)}</p></div>

<div class="card"><h2>${tr('Where it works, and where it still fails','Dove funziona, e dove ancora no')}</h2>
<p>${tr('Two public bodies and two studies, each with its limit.','Due enti pubblici e due studi, ognuno con il suo limite.')}</p>
<div class="rows">${CASES.map(caseRow).join('')}</div>
<p>${tr('<b>My advice:</b> test an export at the start of the project, with the programs that will really be used. Do not use IFC as a way to go on modelling in another program.','<b>Il mio consiglio:</b> prova un’esportazione all’inizio della commessa, con i programmi che si useranno davvero. Non usare IFC per continuare a modellare in un altro programma.')}</p></div>

<div class="card"><h2>${tr('How to learn it','Come impararlo')}</h2>
<p>${tr('A few good sources, in order. Take only the ones your role needs.','Poche buone fonti, in ordine. Prendi solo quelle che servono al tuo ruolo.')}</p>
<ul class="courses">${courseRow(COURSES[0])}<li><a href="${esc(S[hb][1])}" rel="noopener">${tr('BIMcert Handbook: Basic Knowledge openBIM','BIMcert Handbook: Conoscenza di base di openBIM')}</a><span class="m">TU Wien · ${tr('Free PDF','PDF gratuito')} · ${esc(l.lang(lang === 'it' ? 'IT' : 'EN'))}</span><span class="m">${tr('A whole book on the basics, edition 2024. Use it to look things up.','Un libro intero sulle basi, edizione 2024. Usalo per consultazione.')}</span></li>${COURSES.slice(1).map(courseRow).join('')}</ul>
<h3 class="vids">${tr('Short videos','Video brevi')}</h3><ul class="courses">${VIDEOS.map(videoRow).join('')}</ul>
<p><a href="${home}#skill/ifc43">${tr('All courses for IFC and openBIM','Tutti i corsi su IFC e openBIM')}</a></p></div>

<div class="card"><h2>${tr('How to get the certificate','Come ottenere il certificato')}</h2>
${table([tr('Level','Livello'), tr('What you need first','Che cosa serve prima'), tr('Exam','Esame'), tr('Exam cost','Costo dell’esame')], [
  ['Entry Level', tr('Nothing.','Niente.'), tr(`10 questions in 10 minutes, online. It gives a badge, not a certificate (${src('entry','IBIMI')}).`,`10 domande in 10 minuti, online. Dà un badge, non un certificato (${src('entry','IBIMI')}).`), tr('Free','Gratuito')],
  ['Foundation', tr(`<b>An approved course.</b> IBIMI publishes ${src('bodies','the list for Italy')}.`,`<b>Un corso approvato.</b> IBIMI pubblica ${src('bodies','l’elenco per l’Italia')}.`), tr(`25 questions in 30 minutes, online (${src('found','IBIMI')}).`,`25 domande in 30 minuti, online (${src('found','IBIMI')}).`), tr('€125 + VAT if bought with the course, otherwise €200 + VAT. The course is extra, and the training body may add its own costs.','125 € + IVA se acquistato con il corso, altrimenti 200 € + IVA. Il corso è a parte, e l’ente di formazione può aggiungere costi propri.')],
  ['openBIM Practitioner', tr('The Foundation certificate, an approved course of at least 24 hours and two years of openBIM practice.','Il certificato Foundation, un corso approvato di almeno 24 ore e due anni di pratica openBIM.'), tr(`Two hours (${src('pract','buildingSMART')}).`,`Due ore (${src('pract','buildingSMART')}).`), tr('Not published. Ask the Italian chapter, IBIMI, whether it is available in Italy.','Non pubblicato. Chiedi al capitolo italiano, IBIMI, se è disponibile in Italia.')]
])}
<p>${tr(`These certify what you know about openBIM. They are not the Italian certification of BIM roles, UNI 11337-7: ${certLink}compare the certificates</a>.`,`Attestano che cosa sai di openBIM. Non sono la certificazione italiana dei ruoli BIM, UNI 11337-7: ${certLink}confronta le certificazioni</a>.`)}</p></div>

<div class="card"><h2>${tr('Free tools to try it','Strumenti gratuiti per provare')}</h2><ul class="facts">
<li>${tr(`<b>${src('zoom','BIMcollab Zoom')}</b>, free version: open IFC models together and work with BCF. Checking an IDS and clashes needs a licence.`,`<b>${src('zoom','BIMcollab Zoom')}</b>, versione gratuita: apre più modelli IFC insieme e gestisce i BCF. Per controllare un IDS e i clash serve una licenza.`)}</li>
<li>${tr(`<b>${src('bonsai','Bonsai')}</b>: open source, built on Blender. It creates and edits IFC directly.`,`<b>${src('bonsai','Bonsai')}</b>: open source, basato su Blender. Crea e modifica direttamente file IFC.`)}</li>
<li>${tr(`<b>${src('tester','IfcTester')}</b>: open-source web app to write an IDS and check an IFC. Its author calls it usable, but not finished (August 2025).`,`<b>${src('tester','IfcTester')}</b>: app web open source per scrivere un IDS e controllare un IFC. Il suo autore la definisce utilizzabile, ma non finita (agosto 2025).`)}</li>
<li>${tr(`<b>${src('valid','Validation Service')}</b> by buildingSMART: tells you whether a file is valid IFC, not whether it contains what the client asked for. It needs an account.`,`<b>${src('valid','Validation Service')}</b> di buildingSMART: dice se un file è un IFC valido, non se contiene ciò che chiede il committente. Serve un account.`)}</li></ul>
<p class="small muted">${tr('Before you upload a company model to an online service, ask your company.','Prima di caricare un modello aziendale su un servizio online, chiedi alla tua azienda.')}</p></div>

<div class="card"><h2>${tr('An exercise with official files','Un esercizio con file ufficiali')}</h2><ol class="steps">
<li>${tr(`Download the two “wooden-windows” files, one .ids and one .ifc, from the ${src('sample','buildingSMART examples')}.`,`Scarica i due file “wooden-windows”, uno .ids e uno .ifc, dagli ${src('sample','esempi di buildingSMART')}.`)}</li>
<li>${tr('Open both in IfcTester and start the check. The names are in Dutch: “raam” is a window, “ruit” is a pane of glass.','Aprili entrambi in IfcTester e avvia il controllo. I nomi sono in olandese: “raam” è una finestra, “ruit” è un vetro.')}</li>
<li>${tr('Expected result, from the IfcTester library 0.9.0: 3 rules pass and 3 fail.','Risultato atteso, dalla libreria IfcTester 0.9.0: 3 regole superate e 3 no.')}</li>
<li>${tr('Look at the rule “Raam”. It checks two elements and one fails: among other things, its colours and opening direction are missing.','Guarda la regola “Raam”. Controlla due elementi e uno non la supera: tra l’altro, mancano i colori e il verso di apertura.')}</li>
<li>${tr('Now ask: is the model wrong, or the rule? The element that fails is a pane of glass, and a pane does not open. Here the rule is too wide.','Ora chiediti: è sbagliato il modello o la regola? L’elemento che non la supera è un vetro, e un vetro non si apre. Qui è la regola a essere troppo ampia.')}</li>
<li>${tr('Then write one rule of your own and try it on an IFC exported from your model.','Poi scrivi una tua regola e provala su un IFC esportato da un tuo modello.')}</li></ol></div>

<div class="card"><h2>${tr('How much does your role need?','Quanto serve al tuo ruolo?')}</h2>
${table([tr('Role','Ruolo'), tr('What to learn','Che cosa imparare')], [
  [tr('BIM modeler','Modellatore BIM'), tr('Export a clean IFC and open it in a viewer to check it. Read a BCF issue.','Esportare un IFC pulito e aprirlo in un visualizzatore per controllarlo. Leggere una segnalazione BCF.')],
  ['BIM specialist', tr('The export settings of the team, and which property goes where.','Le impostazioni di esportazione del team, e dove va ogni proprietà.')],
  ['BIM coordinator', tr('IFC and BCF every week, then IDS to check the models you receive.','IFC e BCF ogni settimana, poi IDS per controllare i modelli che ricevi.')],
  ['BIM manager', tr('What to ask for in the contract, and how it will be checked.','Che cosa chiedere nel contratto, e come sarà controllato.')],
  ['CDE manager', tr('Which formats are delivered, and the state of each file.','Quali formati si consegnano, e lo stato di ogni file.')],
  ['BIM data manager', tr('The most: the structure of IFC, IDS, bSDD and some Python.','Più di tutti: la struttura di IFC, IDS, bSDD e un po’ di Python.')]
])}<p class="small muted">${tr('This is my judgement, not a measurement.','È un mio giudizio, non una misura.')} <a href="${home}#start">${tr('See the plan for your role','Guarda il piano per il tuo ruolo')}</a></p></div>

<div class="card"><h2>${tr('Why I follow it','Perché lo seguo')}</h2>
<p>${tr('openBIM is a subject I care about, and I think it will be used much more in the future. That is my opinion: the job adverts do not show it yet.','L’openBIM è un tema che mi interessa molto, e penso che in futuro sarà usato molto di più. È una mia opinione: gli annunci di lavoro non lo mostrano ancora.')}</p>
<p>${tr(`To ask questions, use the ${src('forum','buildingSMART forums')}. In Italy the chapter of buildingSMART is <a href="https://www.ibimi.it/" rel="noopener">IBIMI</a>. Bivio BIM is independent of both.`,`Per fare domande ci sono i ${src('forum','forum di buildingSMART')}. In Italia il capitolo di buildingSMART è <a href="https://www.ibimi.it/" rel="noopener">IBIMI</a>. Bivio BIM è indipendente da entrambi.`)}</p>
<p class="small muted">Mahsa Moradian</p></div>

<div class="card"><details><summary>${tr('Sources','Fonti')}</summary><ul class="src">${Object.entries(S).filter(([k]) => k !== (lang === 'it' ? 'hben' : 'hbit')).map(([, [n, u, it]]) => [lang === 'it' && it || n, u]).concat(CASES.map(c => [c.src[i], c.src[2]])).map(([n, u]) => `<li><a href="${esc(u)}" rel="noopener">${esc(n)}</a></li>`).join('')}</ul></details>
<p class="small muted">${tr(`Checked on ${l.date(CHECKED)}.`,`Controllato il ${l.date(CHECKED)}.`)}</p></div>`;
  const desc = tr('openBIM explained with one example: IFC, IDS, BCF and bSDD, real cases with their limits, courses, certificates with requirements and costs, and an exercise.',
    'L’openBIM spiegato con un esempio: IFC, IDS, BCF e bSDD, casi reali con i loro limiti, corsi, certificati con requisiti e costi, e un esercizio.');
  return shell({lang, page, title: tr('openBIM: what it is and how to learn it', 'openBIM: che cos’è e come impararlo') + ' | Bivio BIM', desc, h1, lead: esc(lead), body, modified: changed(page[lang], JSON.stringify([h1, lead, body]))});
}
module.exports = {openbimPage};

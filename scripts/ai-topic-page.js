'use strict';
// “AI in Revit and Dynamo” (English and Italian): the first of the topic pages that open from the card at the top of At work.
// Every topic page has the same parts: what it solves, what works today, my own experience, how firms use it, experiments, by role, a safe exercise, your story.
// These tools change fast: read the sources again at each review, then move CHECKED.
// “I tried it” is the author's own account. Change it only with the author's words, and never add a result, a time or a number that the author did not give.
// CASES are named people with a public source. “kind” says how far to trust it: study, own (own account), sells (own account of someone who sells something related).
// STORY_FORM: one form per language. While a link is empty, the invitation to write stays hidden in that language.
const CHECKED = '2026-12-27';
const STORY_FORM = {en: process.env.STORY_FORM_PREVIEW || '', it: process.env.STORY_FORM_PREVIEW || ''};

const S = {
  news: ['Autodesk: Revit 2027.3 and 2027.4', 'https://www.autodesk.com/blogs/aec/2026/11/10/whats-new-in-revit-2027-3-and-2027-4/'],
  mcp: ['Autodesk: Revit Public MCP Server', 'https://www.autodesk.com/blogs/aec/2026/06/17/revit-public-mcp-server/'],
  rnews: ['revit.news: supported version, read, write and experimental tools', 'https://www.revit.news/2026/12/revit-mcp-server-read-write-experimental/'],
  dyn: ['Dynamo blog: Dynamo 4.2, Autodesk Assistant and Dynamo MCP', 'https://dynamobim.org/dynamo-4-2-in-revit-2027-3-autodesk-assistant-dynamo-mcp/'],
  pod: ['LearnRevitAPI: interview with the creator of a pyRevit connector, on its limits', 'https://learnrevitapi.com/podcast/14-juan-david-rodriguez/'],
  start: ['LearnRevitAPI: free pyRevit course for beginners', 'https://learnrevitapi.com/fast-track/']
};
// FIRMS: large organisations, only from their own pages or peer-reviewed articles that were opened. “status”: use (the organisation says it uses it), pilot, study.
// “ok” holds a result only when it is published and confirmed. A figure that only a seller gives is marked as a claim. Arup BIMVeritas is left out: its page is undated and still marked for internal reference.
const FIRMS_CHECKED = '2026-12-30';
const FIRMS = [
  {who: ['Shimizu, contractor, Japan', 'Shimizu, impresa di costruzioni, Giappone'], status: 'use',
    t: ['Design: choosing a steel frame', 'Progetto: scegliere il telaio in acciaio'],
    pb: ['A building changes often in early design, and each change needs a new structural review.', 'All’inizio del progetto l’edificio cambia spesso, e ogni modifica richiede una nuova verifica strutturale.'],
    ai: ['From the shape of the building it suggests steel frames, using about 1,500 example buildings that the firm generated. It then builds a 3D model for the structural analysis.', 'Dalla forma dell’edificio propone telai in acciaio, usando circa 1.500 edifici di esempio generati dall’impresa. Poi crea un modello 3D per l’analisi strutturale.'],
    ok: ['Not published. The company claims that preparing the structural analysis takes much less time, without figures.', 'Non pubblicato. L’impresa dichiara che preparare l’analisi strutturale richiede molto meno tempo, senza numeri.'],
    no: ['Only fairly regular steel offices up to 60 m tall. The company opened the tool to its staff in 2023 and names no project.', 'Solo uffici in acciaio abbastanza regolari, alti fino a 60 m. L’impresa ha aperto lo strumento al personale nel 2023 e non cita alcun progetto.'],
    src: [['Shimizu, company news, 17 October 2023', 'Shimizu, notizia aziendale, 17 ottobre 2023', 'https://www.shimz.co.jp/en/company/about/news-release/2023/2023035.html']]},
  {who: ['City of Vienna with TU Wien, Austria', 'Città di Vienna con TU Wien, Austria'], status: 'pilot',
    t: ['Model checking: building permits', 'Controllo del modello: permessi edilizi'],
    pb: ['Some planning rules for a plot exist only as text, so checking software cannot use them directly.', 'Alcune regole urbanistiche di un lotto esistono solo come testo, quindi un software di controllo non può usarle direttamente.'],
    ai: ['It reads the text and extracts the rules that apply to the building. An officer checks and corrects them. The model itself is checked with Solibri, which follows fixed rules.', 'Legge il testo ed estrae le regole che riguardano l’edificio. Un funzionario le controlla e le corregge. Il modello è poi controllato con Solibri, che segue regole fisse.'],
    ok: ['Tried on 24 projects: 13 from planning offices and 11 that students modelled from approved projects. The article gives no accuracy for the AI and no measured time saving.', 'Provato su 24 progetti: 13 di studi di progettazione e 11 modellati da studenti a partire da progetti approvati. L’articolo non indica la precisione dell’AI né un risparmio di tempo misurato.'],
    no: ['Of 100 frequent rules, only the 24 that the AI recognised best became the reference list. For legal approval the projects still needed 2D PDF plans. Use after the pilot: not verified.', 'Su 100 regole frequenti, solo le 24 che l’AI riconosceva meglio sono diventate l’elenco di riferimento. Per l’approvazione legale servivano comunque tavole 2D in PDF. Uso dopo il progetto pilota: non verificato.'],
    src: [['Urban, Fischer, Schranz, Buildings, peer-reviewed, 17 April 2024', 'Urban, Fischer, Schranz, Buildings, articolo con revisione scientifica, 17 aprile 2024', 'https://www.mdpi.com/2075-5309/14/4/1135']]},
  {who: ['ÉTS Montréal, university, Canada', 'ÉTS Montréal, università, Canada'], status: 'study',
    t: ['Clashes: removing false ones', 'Clash: scartare quelli falsi'],
    pb: ['Two public building projects gave about 36,500 clashes, and most of them were not real problems.', 'Due progetti di edifici pubblici hanno prodotto circa 36.500 clash, e la maggior parte non era un problema reale.'],
    ai: ['It learns from clashes that two coordinators had already sorted, then marks each new clash in Navisworks as real or not.', 'Impara dai clash già classificati da due coordinator, poi in Navisworks segna ogni nuovo clash come reale o no.'],
    ok: ['An F1 score of 0.96 out of 1 in the authors’ own test. F1 measures how well it finds the real clashes without false alarms.', 'Un punteggio F1 di 0,96 su 1 nella prova degli autori. F1 misura quanto bene trova i clash reali senza falsi allarmi.'],
    no: ['Trained on two projects only. In one comparison it kept 66 clashes where people kept 14, and it was weak on guardrails against rooms. This summary is based on extracts of the article, without its last pages.', 'Addestrata su due soli progetti. In un confronto ha tenuto 66 clash dove le persone ne avevano tenuti 14, ed era debole sui parapetti rispetto ai locali. Questa sintesi si basa su estratti dell’articolo, senza le ultime pagine.'],
    src: [['Ailem, Boton, Automation in Construction, peer-reviewed, online 4 November 2025', 'Ailem, Boton, Automation in Construction, articolo con revisione scientifica, online dal 4 novembre 2025', 'https://www.sciencedirect.com/science/article/pii/S0926580525006843']]},
  {who: ['NCC, contractor, Nordic countries', 'NCC, impresa di costruzioni, Paesi nordici'], status: 'use',
    t: ['Site: following the progress', 'Cantiere: seguire l’avanzamento'],
    pb: ['Progress was judged by hand, from subjective reports.', 'L’avanzamento era valutato a mano, da rapporti soggettivi.'],
    ai: ['Cameras record the site. The AI compares the images with the BIM model and the schedule, and warns about possible delays.', 'Le telecamere riprendono il cantiere. L’AI confronta le immagini con il modello BIM e il programma lavori, e segnala i possibili ritardi.'],
    ok: ['Not published by NCC. Vendor claim: Buildots, which sells the system, says that one project finished 2.3 times as many tasks on time, but its pages give different figures.', 'Non pubblicato da NCC. Dichiarazione del venditore: Buildots, che vende il sistema, dice che un progetto ha finito in tempo 2,3 volte più attività, ma le sue pagine riportano cifre diverse.'],
    no: ['NCC says that it uses the system “in selected areas” and names no limits. In October 2026 the two companies signed an agreement for Denmark, Finland and Norway.', 'NCC dice di usare il sistema «in aree selezionate» e non indica limiti. Nell’ottobre 2026 le due aziende hanno firmato un accordo per Danimarca, Finlandia e Norvegia.'],
    src: [['NCC, company page, no date', 'NCC, pagina aziendale, senza data', 'https://www.ncc.com/our-offer/why-choose-ncc/digital-construction/construction-with-ai/'],
      ['Buildots with NCC, vendor press release, 28 October 2026', 'Buildots con NCC, comunicato del venditore, 28 ottobre 2026', 'https://www.prnewswire.co.uk/news-releases/buildots-named-an-ncc-preferred-supplier-to-leverage-ai-driven-construction-intelligence-302922262.html'],
      ['Buildots on NCC, vendor case study, no date', 'Buildots su NCC, caso di studio del venditore, senza data', 'https://buildots.com/case-studies/ncc-partners-with-buildots/']]},
  {who: ['Autostrade per l’Italia with Movyon, Italy', 'Autostrade per l’Italia con Movyon, Italia'], status: 'pilot',
    t: ['Maintenance: defects on bridges', 'Manutenzione: difetti sui ponti'],
    pb: ['The network has about 2,000 bridges and viaducts, and inspections on site take a lot of time.', 'La rete ha circa 2.000 ponti e viadotti, e le ispezioni sul posto richiedono molto tempo.'],
    ai: ['It looks for defects in drone photos and proposes them. An inspector confirms or rejects each one, and a BIM model shows which part it is on.', 'Cerca i difetti nelle foto dei droni e li propone. Un ispettore conferma o rifiuta ogni difetto, e un modello BIM mostra su quale parte si trova.'],
    ok: ['Not published. Vendor claim: Movyon, the group company that makes the platform, speaks of very high precision, without figures.', 'Non pubblicato. Dichiarazione del venditore: Movyon, la società del gruppo che produce la piattaforma, parla di altissima precisione, senza numeri.'],
    no: ['Five types of concrete defect only. The platform was tested on about 30 structures. Everyday use of the AI: not verified.', 'Solo cinque tipi di difetto del calcestruzzo. La piattaforma è stata provata su circa 30 opere. Uso quotidiano dell’AI: non verificato.'],
    src: [['Movyon authors, Strade & Autostrade, 6 September 2023 (in Italian)', 'Autori di Movyon, Strade & Autostrade, 6 settembre 2023', 'https://www.stradeeautostrade.it/tecnologie-e-sistemi/ispezioni-da-remoto-di-ponti-tramite-lutilizzo-di-droni/'],
      ['Movyon, company page, no date', 'Movyon, pagina aziendale, senza data (in inglese)', 'https://www.movyon.com/en/trends/remote-inspection-of-bridges-using-drones/'],
      ['Tecne (Autostrade group), conference slides, November 2025 (in Italian)', 'Tecne (gruppo Autostrade), presentazione a un convegno, novembre 2025', 'https://www.reluis.it/wp-content/uploads/2025/12/AUTOSTRADE-E-TECNE-Buttarazzi.pdf']]}
];
const CASES = [
  {who: 'Abdul Rehman', kind: 'own', url: 'https://github.com/meet-rehman/revit-mcp-case-study',
    t: ['Asked a model questions in plain language', 'Ha fatto domande al modello in linguaggio naturale'],
    did: ['Connected Claude to Revit 2026 on an Autodesk sample project.', 'Ha collegato Claude a Revit 2026 su un progetto di esempio Autodesk.'],
    ok: ['It counted the 35 doors of one level by block and type, and read areas from the model.', 'Ha contato le 35 porte di un livello per blocco e tipo e ha letto le aree dal modello.'],
    no: ['Of two cost estimates for the same floor, one was double the other, and a script on 1,128 walls cut the connection.', 'Di due stime di costo dello stesso piano, una era il doppio dell’altra, e uno script su 1.128 muri ha interrotto la connessione.']},
  {who: 'Chun-Lin Peng', role: ['architectural designer', 'progettista architettonico'], kind: 'own', url: 'https://aecmag.com/bim/giving-ai-actual-write-access-in-revit/',
    t: ['Let AI change the model, not only read it', 'Ha lasciato che l’AI modificasse il modello, non solo che lo leggesse'],
    did: ['Connected Claude to Revit through pyRevit, with permission to write.', 'Ha collegato Claude a Revit tramite pyRevit, con il permesso di scrivere.'],
    ok: ['Ceilings room by room, wall and floor types, filters and plan views.', 'Controsoffitti locale per locale, tipi di muro e pavimento, filtri e viste di pianta.'],
    no: ['A whole house rebuilt from drawings was recognisable but not good enough to deliver. Stairs were hard.', 'Una casa intera ricostruita dai disegni era riconoscibile, ma non consegnabile. Le scale sono state difficili.']},
  {who: 'Farias de Medeiros, Pasdiora, Scheer', role: ['Federal University of Paraná, Brazil', 'Università federale del Paraná, Brasile'], kind: 'study', url: 'https://doi.org/10.1108/ci-05-2026-0181',
    t: ['Grouped clashes for a coordinator', 'Hanno raggruppato i clash per un coordinator'],
    did: ['Connected an AI assistant to the clash results of Navisworks, on a real residential project.', 'Hanno collegato un assistente AI ai risultati dei clash di Navisworks, su un progetto residenziale reale.'],
    ok: ['It turned 45 clashes into 20 groups in order of priority.', 'Ha trasformato 45 clash in 20 gruppi in ordine di priorità.'],
    no: ['It mixed the right solution with others that were not used, and nobody measured the time. This summary is based on the abstract, not on the full paper.', 'Ha mescolato la soluzione giusta con altre non adottate, e il tempo non è stato misurato. Questa sintesi si basa sul riassunto, non sull’articolo completo.']},
  {who: 'Amer Agha', role: ['Artificial Modelling', 'Artificial Modelling'], kind: 'sells', url: 'https://www.artificialmodelling.com/blog/ai-dynamo-scripts-revit/',
    t: ['Wrote Dynamo scripts with AI for MEP drawings', 'Ha scritto script Dynamo con l’AI per elaborati MEP'],
    did: ['Claude wrote the Python inside Dynamo; a person set the rules and ran every script.', 'Claude ha scritto il Python dentro Dynamo; una persona ha definito le regole e lanciato ogni script.'],
    ok: ['One script set up 1,028 views and sheets, after five versions.', 'Uno script ha preparato 1.028 viste e tavole, dopo cinque versioni.'],
    no: ['A wrong reference level moved elements by about 1.5 m, and one script never wrote anything to the model.', 'Un livello di riferimento sbagliato ha spostato gli elementi di circa 1,5 m, e uno script non ha mai scritto nulla nel modello.']},
  {who: 'Parthiban Gopalakrishnan', role: ['BIM coordinator', 'BIM coordinator'], kind: 'own', url: 'https://bimminds.com/how-i-built-my-own-pyrevit-tools-with-claude-ai-and-cut-my-daily-bim-workload-in-half/',
    t: ['Built a personal set of pyRevit buttons', 'Ha creato una propria serie di pulsanti pyRevit'],
    did: ['Described each tool; Claude wrote the code.', 'Ha descritto ogni strumento; Claude ha scritto il codice.'],
    ok: ['The article says that the buttons removed almost half of the daily work, but gives no measurements.', 'L’articolo dice che i pulsanti hanno eliminato quasi metà del lavoro quotidiano, ma non riporta misure.'],
    no: ['Each tool failed several times on a test project before it worked.', 'Ogni strumento ha dato errori più volte, su un progetto di prova, prima di funzionare.']},
  {who: 'Kyle Bruxvoort', role: ['Fetch, Revit families', 'Fetch, famiglie Revit'], kind: 'sells', url: 'https://blog.fetchbim.com/i-onboarded-claude-as-a-revit-family-creator',
    t: ['Taught AI to make Revit families', 'Ha insegnato all’AI a creare famiglie Revit'],
    did: ['Wrote more than 800 lines of instructions on how a person builds a family.', 'Ha scritto più di 800 righe di istruzioni su come una persona costruisce una famiglia.'],
    ok: ['Compares the result to a junior for part of the work.', 'Paragona il risultato a quello di un junior per una parte del lavoro.'],
    no: ['The first cabinet came out backwards, and the second had shelves through its back panel.', 'Il primo mobile è uscito al contrario, e nel secondo i ripiani attraversavano lo schienale.']}
];

// The picture is in an open-source project whose licence (MIT, copy in pictures/) covers it. Pictures of the other cases have no such licence: link to them, never copy them.
const PIC_SOURCE = 'https://github.com/mcp-servers-for-revit/mcp-server-for-revit-python';
// “shows” comes from the video's own page or its publisher's page
const VIDEOS = [
  {id: 'wB7iZSM1cX8', title: 'Revit + AI Tutorial | Generate & Extract Area Information', by: ['BIM Pure', 'BIM Pure'],
    shows: ['Claude works out apartment data, writes it into Revit parameters and exports it to Excel.', 'Claude ricava i dati degli appartamenti, li scrive nei parametri di Revit e li esporta in Excel.']},
  {id: '2og_dFJNxS4', title: 'AI Builds Your Dynamo Graphs Inside Revit (Dynamo 4.2 + Revit 2027.3)', by: ['personal channel of John, who works at Autodesk', 'canale personale di John, che lavora in Autodesk'],
    shows: ['Autodesk Assistant builds, explains and tidies up Dynamo graphs.', 'Autodesk Assistant crea, spiega e riordina grafi Dynamo.']},
  {id: '8mIP3pTtjCA', title: 'Introducing Autodesk Assistant in Revit (Tech Preview)', by: ['Autodesk, official channel', 'Autodesk, canale ufficiale'],
    shows: ['The maker’s own presentation of the assistant.', 'La presentazione dell’assistente fatta da chi lo produce.']}
];

const CSS = `
.rows{display:grid;gap:8px;margin-top:16px}.rows details{border:1px solid var(--line);border-radius:12px;padding:0 16px}.rows summary{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;column-gap:8px;min-height:44px;padding:8px 0}.rows summary::before{margin:0 4px 0 0}.rows summary .w{grid-column:2;font-size:15px;font-weight:400;color:var(--soft)}.rows summary .kind{grid-column:3;grid-row:1/3;font-weight:400}.rows details p{margin:0 0 8px;font-size:15px}.rows .src{margin:0 0 8px;padding:0;list-style:none}.rows .src a{display:inline-flex;align-items:center;min-height:44px;font-size:15px}
.shot{margin:12px 0 0}.shot img{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:12px}.shot figcaption{margin-top:6px}.vids{font-size:17px;margin:18px 0 4px}
.kind{display:inline-block;font-size:13px;padding:1px 9px;border:1px solid var(--line);border-radius:999px;color:var(--soft)}
ol.steps{padding-left:22px;margin:8px 0}ol.steps li{margin:8px 0}
.go{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:700px){.rows summary{grid-template-columns:auto minmax(0,1fr)}.rows summary .kind{grid-column:2;grid-row:auto;justify-self:start;margin-top:4px}
.stack thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.stack tr{display:block;border-top:1px solid var(--line);padding:10px 0}.stack td{display:block;border:0;padding:2px 0}.stack td:first-child{font-weight:600}.stack td[data-l]::before{content:attr(data-l) ": ";font-weight:600}}`;

function aiTopicPage({page, lang, l, shell, changed, esc}){
  const {tr} = l, i = lang === 'it' ? 1 : 0, up = lang === 'it' ? '../../' : '../';
  const src = (k, text) => `<a href="${esc(S[k][1])}" rel="noopener">${text}</a>`;
  const KIND = {study: tr('Published study','Studio pubblicato'), own: tr('Their own account','Racconto personale'), sells: tr('Their own account, sells related services','Racconto personale, vende servizi collegati')};
  const colCheck = tr('You still check','Tu controlli'), colDo = tr('What AI can do','Che cosa può fare l’AI');
  const row = (a, b, c) => `<tr><td>${a}</td><td data-l="${colDo}">${b}</td><td data-l="${colCheck}">${c}</td></tr>`;
  const role = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`;

  const STATUS = {use: tr('In use','In uso'), pilot: tr('Pilot','Progetto pilota'), study: tr('Research prototype','Prototipo di ricerca')};
  const line = (b, text) => `<p><b>${b}</b> ${esc(text)}</p>`;
  const row1 = (title, who, chip, inside) => `<details><summary><span>${esc(title)}</span><span class="w">${esc(who)}</span><span class="kind">${esc(chip)}</span></summary>${inside}</details>`;
  const firmCard = f => row1(f.t[i], f.who[i], STATUS[f.status], line(tr('Problem:','Problema:'), f.pb[i]) + line(tr('What the AI does:','Che cosa fa l’AI:'), f.ai[i]) + line(tr('Result:','Risultato:'), f.ok[i]) + line(tr('Limit:','Limite:'), f.no[i])
    + `<ul class="src">${f.src.map(x => `<li><a href="${esc(x[2])}" rel="noopener">${esc(x[i])}</a></li>`).join('')}</ul>`);
  const caseCard = c => row1(c.t[i], c.who + (c.role ? ' · ' + c.role[i] : ''), KIND[c.kind], `<p>${esc(c.did[i])}</p>` + line(tr('Result:','Risultato:'), c.ok[i]) + line(tr('Limit:','Limite:'), c.no[i])
    + `<p><a class="go" href="${esc(c.url)}" rel="noopener" aria-label="${esc(tr('Read the source','Leggi la fonte') + ': ' + c.who)}">${tr('Read the source','Leggi la fonte')}</a></p>`);

  const h1 = tr('AI in Revit and Dynamo: what really helps today?', 'AI in Revit e Dynamo: che cosa aiuta davvero oggi?');
  const lead = tr('AI can already read your model, write small tools and make repeated changes. The responsibility for the result stays with you.',
    'L’AI sa già leggere il modello, scrivere piccoli strumenti e fare modifiche ripetitive. La responsabilità del risultato resta tua.');
  const body = `
<style>${CSS}</style>
<div class="card note"><h2>${tr('The short answer','La risposta breve')}</h2><ul class="facts">
<li>${tr('<b>Useful now:</b> questions about the model, small scripts, and one simple change on many elements.','<b>Utile oggi:</b> domande sul modello, piccoli script e una modifica semplice su molti elementi.')}</li>
<li>${tr('<b>Not ready:</b> modelling a whole building or stairs, estimating costs, or making any design decision.','<b>Non ancora pronta:</b> per modellare un edificio intero o le scale, stimare i costi o fare qualsiasi scelta di progetto.')}</li>
<li>${tr('<b>Before you start:</b> you need to know Revit well enough to notice a wrong answer.','<b>Prima di iniziare:</b> devi conoscere Revit abbastanza bene da riconoscere una risposta sbagliata.')}</li>
<li>${tr('<b>Always:</b> check the result with the designer before you use it in a project.','<b>Sempre:</b> controlla il risultato con il progettista prima di usarlo in un progetto.')}</li></ul></div>

<div class="card"><h2>${tr('Which problem at work does it solve?','Quale problema risolve al lavoro?')}</h2>
<table class="stack"><thead><tr><th>${tr('The task','Il compito')}</th><th>${colDo}</th><th>${colCheck}</th></tr></thead><tbody>
${row(tr('Checking the model','Controllare il modello'), tr('Count, filter and list elements, or find empty parameters.','Contare, filtrare ed elencare elementi, o trovare parametri vuoti.'), tr('One number against a Revit schedule.','Un numero, con un abaco di Revit.'))}
${row(tr('Filling parameters from product sheets','Compilare i parametri dalle schede prodotto'), tr('Read the PDF and propose the values.','Leggere il PDF e proporre i valori.'), tr('Product code, unit and row of the table, before anything is written.','Codice prodotto, unità di misura e riga della tabella, prima di scrivere qualsiasi valore.'))}
${row(tr('Understanding a data sheet or a rule in Italian','Capire una scheda tecnica o una norma in italiano'), tr('Translate it, explain it, and say where to look.','Tradurla, spiegarla e indicare dove cercare.'), tr('The official text. An AI answer never proves that the model follows a standard.','Il testo ufficiale. Una risposta dell’AI non dimostra mai che il modello rispetta una norma.'))}
${row(tr('A repeated click','Un clic ripetuto'), tr('Write a pyRevit button or the Python for a Dynamo node.','Scrivere un pulsante pyRevit o il codice Python per un nodo Dynamo.'), tr('What the script changes, on a copy.','Che cosa modifica lo script, su una copia.'))}
${row(tr('A Dynamo graph','Un grafo Dynamo'), tr(`Place and connect nodes, run the graph, or explain a graph made by someone else (${src('dyn','Dynamo blog')}).`,`Inserire e collegare nodi, eseguire il grafo o spiegare un grafo fatto da altri (${src('dyn','blog di Dynamo')}).`), tr('The elements that enter the graph.','Gli elementi che entrano nel grafo.'))}
${row(tr('A long list of clashes','Un lungo elenco di clash'), tr('Put similar clashes together and suggest an order.','Raggruppare i clash simili e proporre un ordine.'), tr('The solution: it stays with the coordinator and the designers.','La soluzione: resta al coordinator e ai progettisti.'))}
</tbody></table></div>

<div class="card"><h2>${tr('I tried it','Io l’ho provata')}</h2>
<p>${tr('I connected Claude, ChatGPT and Codex to Revit through pyRevit. With them I:','Ho collegato Claude, ChatGPT e Codex a Revit tramite pyRevit. Con questi strumenti ho:')}</p><ul class="facts">
<li>${tr('wrote my own plugins and prepared templates;','scritto i miei plugin e preparato template;')}</li>
<li>${tr('filled parameters from the PDF sheets of products, such as lamps;','compilato i parametri a partire dalle schede PDF dei prodotti, per esempio le lampade;')}</li>
<li>${tr('checked my model, looked at clashes, and compared a family with the product model in its data sheet, to see if they match;','controllato il mio modello, esaminato i clash e confrontato una famiglia con il modello di prodotto indicato nella sua scheda tecnica, per vedere se corrispondono;')}</li>
<li>${tr('asked how to build a family that I did not understand, and how detailed it must be for the PFTE, the Italian feasibility design;','chiesto come costruire una famiglia che non capivo, e quanto dettaglio serve per il PFTE, il progetto di fattibilità tecnico-economica;')}</li>
<li>${tr('looked for the Italian construction standards that apply to my model.','cercato le norme italiane sulle costruzioni che riguardano il mio modello.')}</li></ul>
<p>${tr('Italian is not my first language, so I need time to read a data sheet before I can start to model. Here AI helped me a lot.','L’italiano non è la mia prima lingua, quindi mi serve tempo per leggere una scheda tecnica prima di iniziare a modellare. Qui l’AI è stata di grande aiuto.')}</p>
<p class="small muted">Mahsa Moradian</p></div>

<div class="card"><h2>${tr('How firms use it','Come la usano le aziende')}</h2>
<p>${tr('Five cases from large firms, public bodies and one university, beyond Revit and Dynamo. Two are in use, two are pilots and one is a research prototype. None is a product demo. “In use” is what the company says.','Cinque casi di grandi aziende, enti pubblici e un’università, oltre Revit e Dynamo. Due sono in uso, due sono progetti pilota e uno è un prototipo di ricerca. Nessuno è una demo di prodotto. «In uso» è ciò che dichiara l’azienda.')}</p>
<div class="rows">${FIRMS.map(firmCard).join('')}</div>
<p class="small muted">${tr(`Sources opened on ${l.date(FIRMS_CHECKED)}.`,`Fonti aperte il ${l.date(FIRMS_CHECKED)}.`)}</p></div>

<div class="card"><h2>${tr('Experiments','Esperimenti')}</h2>
<p>${tr('Tests by single people and small teams, not the everyday practice of a firm.','Prove di singole persone e piccoli gruppi, non la pratica quotidiana di un’azienda.')} ${tr('Six real cases, each with a public source, including what went wrong. The results are theirs: I did not repeat the tests.','Sei casi reali, ognuno con una fonte pubblica, compreso ciò che è andato storto. I risultati sono di chi li ha pubblicati: non ho ripetuto le prove.')}</p>
<figure class="shot"><a href="${up}pictures/claude-reads-revit-plan.jpg"><img src="${up}pictures/claude-reads-revit-plan.jpg" width="1500" height="884" loading="lazy" alt="${tr('Two windows side by side: in the chat a person asks Claude for the L2 floor plan and gets its picture with a list of areas; Revit shows the same plan.','Due finestre affiancate: nella chat una persona chiede a Claude la pianta L2 e riceve la sua immagine con un elenco di aree; Revit mostra la stessa pianta.')}"></a>
<figcaption class="small muted">${tr('Claude reads a floor plan of an Autodesk sample project. An early example, from the pyRevit connector by','Claude legge una pianta di un progetto di esempio Autodesk. È uno dei primi esempi, dal connettore pyRevit di')} <a href="${PIC_SOURCE}" rel="noopener">Juan Rodriguez</a> (${tr('MIT licence','licenza MIT')}).</figcaption></figure>
<div class="rows">${CASES.map(caseCard).join('')}</div>
<h3 class="vids">${tr('See it on video','Guardalo in video')}</h3><p class="small muted">${tr('Demos and tutorials, not project use.','Demo e tutorial, non uso in un progetto.')}</p><ul class="courses">${VIDEOS.map(v => `<li><a href="https://www.youtube.com/watch?v=${v.id}" rel="noopener">${esc(v.title)}</a><span class="m">YouTube · ${esc(v.by[i])} · ${esc(l.lang('EN'))}</span><span class="m">${esc(v.shows[i])}</span></li>`).join('')}</ul></div>

<div class="card"><h2>${tr('How to connect it','Come si collega')}</h2>
<p>${tr('The connection often uses MCP, an open standard that lets an AI app use another program.','Il collegamento usa spesso MCP, uno standard aperto che permette a un’app di AI di usare un altro programma.')}</p><ul class="facts">
<li>${tr(`<b>Autodesk Assistant</b> is inside Revit 2027 and is still a preview. From 2027.3 it also builds Dynamo graphs (${src('news','Autodesk')}).`,`<b>Autodesk Assistant</b> è dentro Revit 2027 ed è ancora in anteprima. Dalla 2027.3 crea anche grafi Dynamo (${src('news','Autodesk')}).`)}</li>
<li>${tr(`<b>Autodesk’s own MCP server</b> connects apps such as Claude Desktop or Cursor. It is a separate add-on (${src('mcp','Autodesk')}), also a preview. On 1 December 2026, ${src('rnews','revit.news')} reported Revit 2027.2 as the only supported version.`,`<b>Il server MCP di Autodesk</b> collega app come Claude Desktop o Cursor. È un componente separato (${src('mcp','Autodesk')}), anch’esso in anteprima. Il 1° dicembre 2026 ${src('rnews','revit.news')} indicava Revit 2027.2 come unica versione supportata.`)}</li>
<li>${tr(`<b>Through pyRevit</b>, with open-source connectors made by users. Some can run any code in the model. The creator of one calls that its most dangerous tool, and the interviewer says never to use it on live projects until you understand it (${src('pod','LearnRevitAPI')}).`,`<b>Tramite pyRevit</b>, con connettori open source creati dagli utenti. Alcuni possono eseguire qualsiasi codice nel modello. L’autore di uno di questi lo definisce il suo strumento più pericoloso, e l’intervistatore dice di non usarlo mai su progetti reali finché non lo capisci (${src('pod','LearnRevitAPI')}).`)}</li></ul>
<p>${tr('<b>Before you connect a company model, ask your company.</b> What the AI reads usually leaves your office and goes to the company that runs the AI.','<b>Prima di collegare un modello aziendale, chiedi il permesso alla tua azienda.</b> Di solito ciò che l’AI legge esce dallo studio e arriva alla società che gestisce l’AI.')}</p></div>

<div class="card"><h2>${tr('How useful is it for your role?','Quanto è utile per il tuo ruolo?')}</h2>
<table class="stack"><thead><tr><th>${tr('Role','Ruolo')}</th><th>${tr('Where to start','Da dove iniziare')}</th></tr></thead><tbody>
${role(tr('Modeler, architecture','Modellatore, architettura'), tr('Room, door and window parameters. Model by hand first: you need to see the mistakes.','Parametri di locali, porte e finestre. Prima modella a mano: devi saper vedere gli errori.'))}
${role(tr('Modeler, structure','Modellatore, strutture'), tr('Lists of beams and columns with a missing mark or material. Never sizes or reinforcement.','Elenchi di travi e pilastri senza contrassegno o materiale. Mai dimensioni o armature.'))}
${role(tr('Modeler, MEP','Modellatore, impianti (MEP)'), tr('Product data for lamps, fans and other equipment, and elements without a system.','Dati di prodotto per lampade, ventilatori e altre apparecchiature, ed elementi senza sistema.'))}
${role('BIM specialist', tr('The most useful role for it: small pyRevit and Dynamo tools for the team.','È il ruolo a cui serve di più: piccoli strumenti pyRevit e Dynamo per il team.'))}
${role('BIM coordinator', tr('Quick questions before a meeting, and groups of similar clashes.','Domande veloci prima di una riunione e gruppi di clash simili.'))}
${role('BIM manager', tr('The rules: which tool, on which files, and who checks.','Le regole: quale strumento, su quali file e chi controlla.'))}
${role('CDE manager', tr('Little inside Revit. Decide which files may be shared with an AI service.','Poco dentro Revit. Decidi quali file si possono condividere con un servizio di AI.'))}
${role('BIM data manager', tr('Empty, wrong or inconsistent parameters across a model, exported to a table.','Parametri vuoti, sbagliati o incoerenti in un modello, esportati in una tabella.'))}
</tbody></table><p class="small muted">${tr('This is my judgement, not a measurement.','È un mio giudizio, non una misura.')}</p></div>

<div class="card"><h2>${tr('A safe exercise','Un esercizio sicuro')}</h2><ol class="steps">
<li>${tr('Open an Autodesk sample project, or a detached copy of your own model. Never a company file without permission.','Apri un progetto di esempio Autodesk o una copia scollegata di un tuo modello. Mai un file aziendale senza permesso.')}</li>
<li>${tr('Ask: “How many doors are on each level?” Compare the answer with a door schedule.','Chiedi: «Quante porte ci sono in ogni livello?» Confronta la risposta con un abaco delle porte.')}</li>
<li>${tr('Ask for the list of doors with an empty Mark. Open three of them and check.','Chiedi l’elenco delle porte con il contrassegno vuoto. Aprine tre e controlla.')}</li>
<li>${tr('Only now let it write: one text parameter, on ten doors. Ask it to show the values before it writes them.','Solo adesso lascia che scriva: un parametro di testo, su dieci porte. Chiedi di mostrarti i valori prima di scriverli.')}</li>
<li>${tr('Check the schedule again, then use Undo. Write down what was wrong and how long it took.','Controlla di nuovo l’abaco, poi usa Annulla. Scrivi che cosa era sbagliato e quanto tempo hai impiegato.')}</li></ol>
<p>${tr(`To understand the scripts it writes, start from the ${src('start','free pyRevit course for beginners')} by LearnRevitAPI (English, needs an email address).`,`Per capire gli script che scrive, parti dal ${src('start','corso gratuito di pyRevit per principianti')} di LearnRevitAPI (in inglese, richiede un indirizzo email).`)}</p></div>
${STORY_FORM[lang] ? `
<div class="card note" id="story"><h2>${tr('And you, what did you do with it?','E tu, che cosa ci hai fatto?')}</h2>
<p>${tr('Tell us in five short answers. A failed test is as useful as a good one.','Raccontacelo in cinque risposte brevi. Una prova fallita è utile quanto una riuscita.')}</p><ol class="steps">
<li>${tr('What did you want to do?','Che cosa volevi fare?')}</li>
<li>${tr('Which tools did you use?','Quali strumenti hai usato?')}</li>
<li>${tr('What worked?','Che cosa ha funzionato?')}</li>
<li>${tr('What went wrong?','Che cosa è andato storto?')}</li>
<li>${tr('What would you tell someone who starts today?','Che cosa diresti a chi inizia oggi?')}</li></ol>
<p><a class="cta" href="${esc(STORY_FORM[lang])}" rel="noopener">${tr('Tell us what you did','Racconta che cosa hai fatto')}</a></p>
<p class="small muted">${tr('Mahsa reads every story before it appears here. You choose your name, your first name only, or no name. Do not send models, drawings or names of clients. The answers are kept in a Google Form, and you can ask to remove your story at any time.','Mahsa legge ogni racconto prima che compaia qui. Scegli tu: nome e cognome, solo il nome o nessun nome. Non inviare modelli, disegni o nomi di clienti. Le risposte restano in un modulo Google e puoi chiedere in qualsiasi momento di togliere il tuo racconto.')}</p></div>` : ''}
<div class="card"><details><summary>${tr('Sources','Fonti')}</summary><ul class="src">${Object.values(S).concat(FIRMS.flatMap(f => f.src.map(x => [x[i], x[2]])), CASES.map(c => [c.who + ': ' + c.t[i], c.url])).map(([n, u]) => `<li><a href="${esc(u)}" rel="noopener">${esc(n)}</a></li>`).join('')}</ul></details>
<p class="small muted">${tr(`Checked on ${l.date(CHECKED)}. These tools change every few weeks: look at the date before you trust a detail.`,`Controllato il ${l.date(CHECKED)}. Questi strumenti cambiano ogni poche settimane: guarda la data prima di fidarti di un dettaglio.`)}</p></div>`;
  const desc = tr('What AI really does in Revit and Dynamo today: tasks it helps with, how firms use it, six experiments, advice for each BIM role and a safe exercise.',
    'Che cosa fa davvero oggi l’AI in Revit e Dynamo: i compiti in cui aiuta, come la usano le aziende, sei esperimenti, consigli per ogni ruolo BIM e un esercizio sicuro.');
  return shell({lang, page, title: tr('AI in Revit and Dynamo: what really helps', 'AI in Revit e Dynamo: che cosa aiuta davvero') + ' | Bivio BIM', desc, h1, lead: esc(lead), body, modified: changed(page[lang], JSON.stringify([h1, lead, body]))});
}
module.exports = {aiTopicPage};

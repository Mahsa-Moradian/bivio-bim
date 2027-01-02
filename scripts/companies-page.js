'use strict';
// “Hiring for a BIM role” (English and Italian): for companies that must find BIM people, often because a tender asks. An article under Guides. Used by build-pages.js.
// Facts have a link and were opened on CHECKED. Questions, tests, signs and the job description are the author's advice, not a standard.
// CASES: three real public tenders that treat the certificate in three ways. Open them again at each review, with art. 43, Annex I.9 and D.Lgs. 96/2026.
// Never add questions, methods or models of the author's employers.
const CHECKED = '2027-01-02';
const S = {
  acc: ['Accredia: certification of BIM professionals', 'https://www.accredia.it/servizio-accreditato/professionisti-bim/', 'Accredia: certificazione dei professionisti BIM'],
  db: ['Accredia: databases', 'https://accredia.it/en/database/', 'Accredia: banche dati (pagina in inglese)'],
  law: ['D.Lgs. 36/2023, Annex I.9 (Codice Appalti)', 'https://www.codiceappalti.it/DLGS_36_2023/Allegato_I_9_Metodi_e_strumenti_di_gestione_informativa_digitale_delle_costruzioni_/12885', 'D.Lgs. 36/2023, Allegato I.9 (Codice Appalti)'],
  con: ['Consip: answers to bidders, BIM professional services for public bodies (ID 2961, 2026)', 'https://www.consip.it/sites/default/files/bandi/documentazione_non_firmata/ID2961%20-%20Servizi%20professionali%20BIM%20per%20la%20PA%20-%20Chiarimenti.pdf', 'Consip: chiarimenti, servizi professionali BIM per la PA (ID 2961, 2026)'],
  tar: ['LavoriPubblici: TAR Lombardia, Milan, 16 September 2026, no. 4216', 'https://www.lavoripubblici.it/news/certificazione-bim-gruppo-lavoro-esclusione-38789', 'LavoriPubblici: TAR Lombardia, Milano, 16 settembre 2026, n. 4216'],
  dif: ['Ministry of Defence: capitolato informativo, Augusta naval base, June 2024', 'https://www.difesa.it/assets/allegati/67570/04_4_capitolato_informativo.pdf', 'Ministero della Difesa: capitolato informativo, base navale di Augusta, giugno 2024'],
  nqa: ['NQA Italia: exam rules for the UNI 11337-7 roles (RP01 rev. 15)', 'https://www.nqa.com/getmedia/9758cd0b-fcbb-49ac-b500-bb25cd7d578b/RP01_REGOL-TECNICO-certificazione-persone-BIM-rev-15.pdf', 'NQA Italia: regole d’esame per i ruoli della UNI 11337-7 (RP01 rev. 15)'],
  pay: ['D.Lgs. 96/2026 on pay transparency, in force since 7 June 2026 (Gazzetta Ufficiale text, Diritto Bancario)', 'https://www.dirittobancario.it/wp-content/uploads/2026/06/Decreto-legislativo-07-maggio-2026-n.-96-estratto-della-Gazzetta-Ufficiale.pdf', 'D.Lgs. 96/2026 sulla trasparenza retributiva, in vigore dal 7 giugno 2026 (testo della Gazzetta Ufficiale, Diritto Bancario)'],
  st8: ['L. 300/1970, art. 8 (University of Ferrara)', 'https://www.unife.it/economia/lm.economia/insegnamenti/diritto-delle-relazioni-di-lavoro/materiale-didattico-a-a-2016-2017/fonti-fondamentali/1970-statuto-dei-lavoratori-legge-300.pdf', 'L. 300/1970, art. 8 (Università di Ferrara)'],
  a27: ['D.Lgs. 198/2006, art. 27 (Brocardi)', 'https://brocardi.it/codice-delle-pari-opportunita/libro-iii/titolo-i/capo-ii/art27.html', 'D.Lgs. 198/2006, art. 27 (Brocardi)'],
  mdl: ['buildingSMART: sample IFC models of a clinic (CC BY 4.0)', 'https://github.com/buildingsmart-community/Community-Sample-Test-Files/tree/main/IFC%202.3.0.1%20(IFC%202x3)/Medical-Dental%20Clinic', 'buildingSMART: modelli IFC di esempio di una clinica (CC BY 4.0)']
};
// role: [name EN, IT], what they do, the mistake to avoid, tasks for the advert, question with follow-ups and signs, test with what to look at
const ROLES = [
  {n: ['BIM modeler / BIM specialist', 'Modellatore BIM / BIM specialist'],
   d: ['Builds the model of one discipline (architecture, structure, MEP) and gets drawings and data out of it.', 'Costruisce il modello di una disciplina (architettura, strutture, impianti) e ne ricava tavole e dati.'],
   m: ['Asking for “BIM” without naming the discipline and the software.', 'Chiedere “BIM” senza indicare disciplina e software.'],
   j: [['Model [discipline] in [software] from the project documents', 'Modellare [disciplina] in [software] a partire dai documenti di progetto'], ['Produce drawings and schedules from the model', 'Ricavare tavole e abachi dal modello'], ['Check your own model before sharing it', 'Controllare il proprio modello prima di condividerlo']],
   q: ['Pick one element you modelled. How did you decide how much detail it needed?', 'Scegli un elemento che hai modellato. Come hai deciso quanto dettaglio serviva?'],
   f: ['Who used that information later? What did you leave out on purpose?', 'Chi ha usato poi quell’informazione? Che cosa hai lasciato fuori di proposito?'],
   g: ['Starts from who will use the model.', 'Parte da chi userà il modello.'], w: ['“As detailed as possible.”', '“Il più dettagliato possibile.”'],
   t: ['Give a simple sketch of one room with a mistake in it, for example two dimensions that do not agree. Ask for a model and one sheet.', 'Dai lo schizzo semplice di un locale con un errore, per esempio due quote che non tornano. Chiedi il modello e una tavola.'],
   l: ['Did they notice the mistake and ask? Are levels, names and dimensions in order?', 'Ha notato l’errore e ha chiesto? Livelli, nomi e quote sono in ordine?']},
  {n: ['BIM coordinator', 'BIM coordinator'],
   d: ['Brings the models of one project together, checks them and follows each problem until it is solved.', 'Unisce i modelli di una commessa, li controlla e segue ogni problema finché è risolto.'],
   m: ['Expecting this person to model full time as well.', 'Aspettarsi che questa persona modelli anche a tempo pieno.'],
   j: [['Combine and check the models of all disciplines', 'Unire e controllare i modelli di tutte le discipline'], ['Assign each problem to a person and follow it until it is closed', 'Assegnare ogni problema a una persona e seguirlo fino alla chiusura'], ['Run the coordination meetings', 'Guidare le riunioni di coordinamento']],
   q: ['Tell me about a clash that could not be solved by moving one element.', 'Raccontami un’interferenza che non si poteva risolvere spostando un elemento.'],
   f: ['Who had to decide? What did each discipline lose? How did you know it was closed?', 'Chi doveva decidere? A che cosa ha rinunciato ogni disciplina? Come sapevi che era chiusa?'],
   g: ['Names the people, the choice and its cost.', 'Indica le persone, la scelta e il suo costo.'], w: ['Talks only about the software and the number of clashes.', 'Parla solo del software e del numero di interferenze.'],
   t: [`Open the architecture and MEP files of a public sample model. Ask for the three problems that matter most and one message to the designer.`, `Apri i file di architettura e impianti di un modello pubblico di esempio. Chiedi i tre problemi più importanti e un messaggio per il progettista.`],
   l: ['Can they say why these three, and which clashes can be ignored? Would the designer understand the message?', 'Sa spiegare perché questi tre, e quali interferenze si possono ignorare? Il progettista capirebbe il messaggio?'], x: 1},
  {n: ['BIM manager', 'BIM manager'],
   d: ['Sets how the whole company works in BIM: rules, templates, training, and the answer to what tenders ask.', 'Definisce come tutta l’azienda lavora in BIM: regole, template, formazione e risposta alle richieste delle gare.'],
   m: ['Giving the title to the person who knows Revit best, without time or authority.', 'Dare il titolo a chi conosce meglio Revit, senza tempo né autorità.'],
   j: [['Write and update the company’s BIM rules and templates', 'Scrivere e aggiornare regole e template BIM dell’azienda'], ['Prepare the information management offer and plan (oGI, pGI) for tenders', 'Preparare offerta e piano di gestione informativa (oGI, pGI) per le gare'], ['Train and support the project teams', 'Formare e supportare i gruppi di progetto']],
   q: ['Tell me about a BIM rule you wrote that people did not follow.', 'Raccontami una regola BIM che hai scritto e che le persone non seguivano.'],
   f: ['How did you find out? What did you change, the rule or the people’s habits?', 'Come l’hai scoperto? Che cosa hai cambiato, la regola o le abitudini?'],
   g: ['Made the rule shorter or easier, and checked again.', 'Ha reso la regola più breve o più facile, e ha ricontrollato.'], w: ['Blames the others, or has never seen a rule fail.', 'Dà la colpa agli altri, o non ha mai visto fallire una regola.'],
   t: ['Give two pages of a real capitolato informativo. Ask who in your company would do what, and what is missing.', 'Dai due pagine di un vero capitolato informativo. Chiedi chi farebbe che cosa nella tua azienda e che cosa manca.'],
   l: ['Do they separate what is required from what is useful? Do they ask about your team first?', 'Distingue ciò che è richiesto da ciò che è utile? Chiede prima com’è il tuo gruppo?'], y: 1},
  {n: ['CDE manager', 'CDE manager'],
   d: ['Looks after the shared place for project files (CDE, in Italian ACDat): access, versions, approvals.', 'Cura l’ambiente di condivisione dei dati (ACDat, o CDE): accessi, versioni, approvazioni.'],
   m: ['Treating it as IT support. It is about who may use which file, and for what.', 'Considerarlo assistenza informatica. Riguarda chi può usare quale file, e per che cosa.'],
   j: [['Set up folders, access rights and approval steps in [platform]', 'Impostare cartelle, permessi e passaggi di approvazione in [piattaforma]'], ['Check names, versions and status of the files', 'Controllare nomi, versioni e stato dei file'], ['Help outside companies to deliver correctly', 'Aiutare le imprese esterne a consegnare in modo corretto']],
   q: ['Tell me about a time when someone worked on the wrong version of a file.', 'Raccontami di una volta in cui qualcuno ha lavorato sulla versione sbagliata di un file.'],
   f: ['How did it get there? What did you change so that it could not happen again?', 'Come ci è finita? Che cosa hai cambiato perché non succedesse più?'],
   g: ['Changes an access right, a status or a step.', 'Cambia un permesso, uno stato o un passaggio.'], w: ['“I told them to be careful.”', '“Ho detto di stare attenti.”'],
   t: ['Describe a project with four companies. Ask for a sketch: folders, who sees what, and the path of one drawing from draft to approved.', 'Descrivi una commessa con quattro imprese. Chiedi uno schizzo: cartelle, chi vede che cosa e il percorso di una tavola dalla bozza all’approvazione.'],
   l: ['Can a draft be mistaken for an approved file? Is it clear who approves?', 'Una bozza può sembrare un file approvato? È chiaro chi approva?']},
  {n: ['BIM data manager', 'BIM data manager'],
   d: ['Checks the data inside the models and turns it into lists and reports people can trust. This is not one of the four roles of UNI 11337-7.', 'Controlla i dati nei modelli e li trasforma in elenchi e report affidabili. Non è uno dei quattro ruoli della UNI 11337-7.'],
   m: ['Hiring for dashboards before the data in the models is checked.', 'Assumere per le dashboard prima di controllare i dati nei modelli.'],
   j: [['Check that the models hold the required data', 'Controllare che i modelli contengano i dati richiesti'], ['Automate checks and exports with [tool]', 'Automatizzare controlli ed esportazioni con [strumento]'], ['Prepare reports on quantities and quality', 'Preparare report su quantità e qualità']],
   q: ['Tell me about a number in a report that turned out to be wrong.', 'Raccontami di un numero in un report che si è rivelato sbagliato.'],
   f: ['Where did the error start? Who had already used the number?', 'Dove è nato l’errore? Chi aveva già usato il numero?'],
   g: ['Traces it back to the model and adds a check.', 'Risale al modello e aggiunge un controllo.'], w: ['Corrects only the report.', 'Corregge solo il report.'],
   t: ['Give a door schedule of 30 rows with five errors you put there: empty cells, a double code, a wrong unit. Ask for the errors and how to prevent them.', 'Dai un abaco di porte di 30 righe con cinque errori inseriti da te: celle vuote, un codice doppio, un’unità sbagliata. Chiedi gli errori e come evitarli.'],
   l: ['Do they look for a rule behind the errors, or correct them one by one?', 'Cerca una regola dietro gli errori o li corregge uno a uno?']}
];
const ASK = [
  [['Choose one project. What was in your hands, and what was not?', 'Scegli un progetto. Che cosa era in mano tua, e che cosa no?'], ['Who gave you the information? Who checked your work?', 'Chi ti dava le informazioni? Chi controllava il tuo lavoro?'], ['A clear limit: “this part was mine, that part was not”.', 'Un limite chiaro: “questa parte era mia, quella no”.'], ['Only “we”, even when you ask again.', 'Solo “noi”, anche quando lo richiedi.']],
  [['Tell me about a mistake of yours in that project.', 'Raccontami un tuo errore in quel progetto.'], ['Who found it? What did it cost? What do you do differently now?', 'Chi l’ha trovato? Quanto è costato? Che cosa fai di diverso adesso?'], ['A real mistake and a change in habits.', 'Un errore vero e un’abitudine cambiata.'], ['“None”, or a fault that is really a boast.', '“Nessuno”, o un difetto che in realtà è un vanto.']],
  [['Draw how a file went from you to the client.', 'Disegna il percorso di un file, da te al committente.'], ['Where could it stop? Who could say no?', 'Dove poteva fermarsi? Chi poteva dire di no?'], ['Names people and checks, and admits what they did not see.', 'Indica persone e controlli, e ammette che cosa non vedeva.'], ['A textbook diagram without people.', 'Uno schema da manuale, senza persone.']],
  [['What did the client ask for that was hard to deliver?', 'Che cosa ha chiesto il committente che era difficile consegnare?'], ['What did you propose instead? How did it end?', 'Che cosa hai proposto in cambio? Com’è finita?'], ['Knows the request and its reason.', 'Conosce la richiesta e il suo motivo.'], ['Never read the client’s requirements. For a junior this is normal.', 'Non ha mai letto le richieste del committente. Per un junior è normale.']]
];
const CSS = `<style>table.t{margin:8px 0}table.t td:first-child{font-weight:600}
.fold{display:grid;gap:8px;margin-top:16px}.fold details{border:1px solid var(--line);border-radius:12px;padding:0 16px}.fold summary{display:flex;align-items:center;min-height:48px}.fold summary::before{flex:none}.fold details>div{padding:0 0 12px}.fold p{margin:8px 0}
ul.facts li,ol.facts li{margin:8px 0}ol.facts{padding-left:22px;margin:6px 0}
#jd{white-space:pre-wrap;font:inherit;font-size:16px;border:1px solid var(--line);border-radius:12px;padding:16px;margin:16px 0;overflow-wrap:anywhere}
.pick{display:block;font-weight:600;margin-top:16px}.pick select{display:block;width:100%;max-width:360px;min-height:44px;margin-top:4px;padding:0 12px;font:inherit;font-weight:400;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:8px}
#jdCopy{min-height:44px;padding:0 20px;font:inherit;font-weight:600;color:var(--on);background:var(--ink);border:0;border-radius:8px;cursor:pointer}#jdCopy:focus-visible,.pick select:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
@media(max-width:700px){table.t thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}table.t tr{display:block;border-top:1px solid var(--line);padding:8px 0}table.t td{display:block;border:0;padding:2px 0}table.t td[data-h]::before{content:attr(data-h) ": ";font-weight:600}}</style>`;

function companiesPage({page, lang, l, shell, changed, esc}){
  const {tr} = l, i = lang === 'it' ? 1 : 0, up = lang === 'it' ? '../../' : '../';
  const link = (en, it, text) => `<a href="${up}${lang === 'it' ? it : en}">${text}</a>`;
  const src = (k, text) => `<a href="${esc(S[k][1])}" rel="noopener">${text}</a>`;
  const table = (heads, rows) => `<table class="t"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><td>${a}</td>${r.map((c, n) => `<td data-h="${heads[n + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const fold = (title, inner, open) => `<details${open ? ' open' : ''}><summary><span>${title}</span></summary><div>${inner}</div></details>`;
  const answer = ([q, f, g, w], open) => fold(esc(q[i]), `<p><b>${tr('Then ask:','Poi chiedi:')}</b> ${esc(f[i])}</p><p><b>${tr('Good sign:','Buon segno:')}</b> ${esc(g[i])}</p><p><b>${tr('Weak sign:','Segno debole:')}</b> ${esc(w[i])}</p>`, open);
  const jd = r => tr(
`${r.n[0]}: [discipline or area]
[Company], [city]. [Days in the office and at home]

WHY WE ARE HIRING
[One sentence: the project or tender, and when the work starts]

WHAT YOU WILL DO
${r.j.map(x => '- ' + x[0]).join('\n')}

WHAT YOU NEED
- [Years] of work on [type of project]
- [Software] used on a real project
- [Language and level], because [who you will talk to]

GOOD TO HAVE, NOT REQUIRED
- [At most three things]
- BIM certificate: [not needed / useful / required by the tender, with its exact name]

WHAT WE OFFER
- Yearly gross pay: from [€] to [€]
- [Contract type and collective agreement]
- [Who you will learn from, training]

HOW WE CHOOSE
One talk about a project of yours and one short exercise of [minutes]. We answer everyone by [date].`,
`${r.n[1]}: [disciplina o area]
[Azienda], [città]. [Giorni in ufficio e da casa]

PERCHÉ CERCHIAMO
[Una frase: la commessa o la gara, e quando inizia il lavoro]

CHE COSA FARAI
${r.j.map(x => '- ' + x[1]).join('\n')}

CHE COSA SERVE
- [Anni] di lavoro su [tipo di progetto]
- [Software] usato in un progetto reale
- [Lingua e livello], perché [con chi parlerai]

UTILE, NON OBBLIGATORIO
- [Al massimo tre cose]
- Certificazione BIM: [non serve / utile / richiesta dalla gara, con il nome esatto]

CHE COSA OFFRIAMO
- Retribuzione annua lorda: da [€] a [€]
- [Tipo di contratto e CCNL]
- [Da chi imparerai, formazione]

COME SCEGLIAMO
Un colloquio su un tuo progetto e una breve prova di [minuti]. Rispondiamo a tutte le persone entro il [data].`);

  const h1 = tr('Hiring for a BIM role: what to ask and how to check', 'Cercare una figura BIM: che cosa chiedere e come verificare');
  const lead = tr('A tender asks for a BIM manager, a coordinator or a specialist. See what each one does, then write the advert and check the person.',
    'Una gara chiede un BIM manager, un coordinator o uno specialist. Scopri che cosa fa ognuno, poi scrivi l’annuncio e valuta la persona.');
  const body = `${CSS}
<div class="card"><h2>${tr('First, read what the tender really asks','Prima leggi che cosa chiede davvero la gara')}</h2>
<p>${tr(`The BIM certificate for people is ${src('acc','voluntary')}. In the national rules on BIM in public works (${src('law','Annex I.9')}) I found no duty for a bidder’s staff to hold one. A single tender can still ask for it, and then it counts. Three real cases:`,`La certificazione BIM delle persone è ${src('acc','volontaria')}. Nelle regole nazionali sul BIM nei lavori pubblici (${src('law','Allegato I.9')}) non ho trovato un obbligo per il personale di chi partecipa. Una singola gara può però chiederla, e allora conta. Tre casi reali:`)}</p>
${table([tr('In the tender, the certificate is','Nella gara la certificazione è'), tr('Example','Esempio'), tr('What you do','Che cosa fai')], [
  [tr('Required','Richiesta'), tr(`A school in Lombardy asked for a team with certified BIM roles. One certificate had expired and the team was excluded. The court cancelled the exclusion only because a colleague in the team already held a valid one (${src('tar','TAR Milan, 2026')}).`,`Per una scuola in Lombardia serviva un gruppo con ruoli BIM certificati. Un certificato era scaduto e il gruppo è stato escluso. Il TAR ha annullato l’esclusione solo perché un’altra persona del gruppo ne aveva già uno valido (${src('tar','TAR Milano, 2026')}).`), tr('Check every expiry date before the deadline.','Controlla ogni scadenza prima del termine.')],
  [tr('Worth points','Utile per il punteggio'), tr(`In a Consip tender it is not needed to take part, but it gives points. If one of the named coordinators has none, those points are zero (${src('con','Consip, 2026')}).`,`In una gara Consip non serve per partecipare, ma dà punti. Se uno dei coordinator indicati non ce l’ha, quei punti sono zero (${src('con','Consip, 2026')}).`), tr('Compare the points with the cost and time of hiring.','Confronta i punti con costi e tempi dell’assunzione.')],
  [tr('Only to be listed','Solo da indicare'), tr(`For a naval base you describe the team’s experience, and certificates “where present” (${src('dif','Ministry of Defence, 2024')}).`,`Per una base navale si descrive l’esperienza del gruppo, e le certificazioni “ove presenti” (${src('dif','Ministero della Difesa, 2024')}).`), tr('Put your effort into real experience.','Punta sull’esperienza reale.')]])}
<h3>${tr('Before you look for anyone','Prima di cercare qualcuno')}</h3>
<ol class="facts">
<li>${tr('In the tender rules, mark each BIM role: required, or worth points?','Nel disciplinare segna ogni ruolo BIM: è richiesto o dà punti?')}</li>
<li>${tr('For each role write down the experience, the exact certificate and the date by which it must be valid.','Per ogni ruolo annota l’esperienza, la certificazione esatta e la data in cui deve essere valida.')}</li>
<li>${tr('Ask the client in writing, before the deadline for questions: can one person cover two roles? Can it be an outside consultant?','Chiedi per iscritto, entro il termine per i chiarimenti: una persona può coprire due ruoli? Può essere un consulente esterno?')}</li>
<li>${tr(`Put names and responsibilities in your information management offer (oGI), if the tender asks for one. ${link('capitolato-informativo/','it/capitolato-informativo/','What it is')}`,`Scrivi nomi e responsabilità nell’offerta di gestione informativa (oGI), se la gara la chiede. ${link('capitolato-informativo/','it/capitolato-informativo/','Che cos’è')}`)}</li></ol></div>

<div class="card"><h2>${tr('What each person does','Che cosa fa ogni figura')}</h2>
${table([tr('Role','Ruolo'), tr('Their work','Il suo lavoro'), tr('Common mistake','Errore comune')], ROLES.map(r => [r.n[i], r.d[i], r.m[i]]))}
<p>${tr('<b>Small company?</b> Start from the next project, not from the full list. Often one good coordinator and an outside consultant for the rules are enough to begin.','<b>Azienda piccola?</b> Parti dalla prossima commessa, non dall’elenco completo. Per iniziare spesso bastano un buon coordinator e un consulente esterno per le regole.')}</p></div>

<div class="card"><h2>${tr('A job description you can copy','Una job description da copiare')}</h2>
<p>${tr('Choose the role, copy the text and fill in the brackets. Ask only for what the person will use in the first six months.','Scegli il ruolo, copia il testo e completa le parentesi. Chiedi solo ciò che la persona userà nei primi sei mesi.')}</p>
<label class="pick" id="jdPick" hidden>${tr('Role','Ruolo')}<select id="jdRole">${ROLES.map((r, n) => `<option value="${n}"${n === 1 ? ' selected' : ''}>${r.n[i]}</option>`).join('')}</select></label>
<pre id="jd">${esc(jd(ROLES[1]))}</pre>
${ROLES.map((r, n) => `<template data-jd="${n}">${esc(jd(r))}</template>`).join('')}
<p><button type="button" id="jdCopy" hidden>${tr('Copy the text','Copia il testo')}</button> <span id="jdMsg" class="small" role="status"></span></p>
<h3>${tr('What the law asks of a job advert','Che cosa chiede la legge a un annuncio')}</h3>
<ul class="facts">
<li>${tr(`<b>Show the pay.</b> Since 7 June 2026 the advert gives the starting pay or its range, and uses gender-neutral words (${src('pay','D.Lgs. 96/2026, art. 5')}).`,`<b>Indica la retribuzione.</b> Dal 7 giugno 2026 l’annuncio riporta la retribuzione iniziale o la sua fascia, e usa parole neutre rispetto al genere (${src('pay','D.Lgs. 96/2026, art. 5')}).`)}</li>
<li>${tr('<b>Do not ask what they earn now</b>, or earned before. The same article forbids it, also through a recruiter.','<b>Non chiedere quanto guadagna ora</b> o quanto guadagnava prima. Lo vieta lo stesso articolo, anche tramite chi fa la selezione per te.')}</li></ul></div>

<div class="card"><h2>${tr('Questions about their own project','Domande su un progetto della persona')}</h2>
<p>${tr('No question is AI-proof: a candidate can prepare any first answer with AI. What is hard to prepare is the third follow-up. So ask in a live talk, stay on one project and go down into detail.','Nessuna domanda è a prova di AI: con l’AI si può preparare qualsiasi prima risposta. È difficile preparare la terza domanda di approfondimento. Quindi chiedi a voce, resta su un solo progetto e scendi nel dettaglio.')}</p>
<h3>${tr('For every role','Per ogni ruolo')}</h3>
<div class="fold">${ASK.map((a, n) => answer(a, n === 0)).join('')}</div>
<h3>${tr('One more for the role','Una in più per il ruolo')}</h3>
<div class="fold">${ROLES.map(r => fold(r.n[i], `<p>${esc(r.q[i])}</p><p><b>${tr('Then ask:','Poi chiedi:')}</b> ${esc(r.f[i])}</p><p><b>${tr('Good sign:','Buon segno:')}</b> ${esc(r.g[i])}</p><p><b>${tr('Weak sign:','Segno debole:')}</b> ${esc(r.w[i])}</p>`)).join('')}</div>
<h3>${tr('Keep it fair','Sii corretto')}</h3>
<ul class="facts">
<li>${tr('Ask everyone the same questions. After each answer note 0, 1 or 2: is it concrete, is their own part clear, do they give a reason?','Fai a tutte le persone le stesse domande. Dopo ogni risposta segna 0, 1 o 2: è concreta, la sua parte è chiara, dà un motivo?')}</li>
<li>${tr('Do not ask for confidential files or client names. A careful candidate will refuse, and that is a good sign.','Non chiedere file riservati o nomi di clienti. Una persona attenta rifiuta, ed è un buon segno.')}</li>
<li>${tr(`Do not ask about politics, religion or trade unions (${src('st8','L. 300/1970, art. 8')}), nor about family, marriage or pregnancy (${src('a27','D.Lgs. 198/2006, art. 27')}).`,`Non chiedere di politica, religione o sindacato (${src('st8','L. 300/1970, art. 8')}), né di famiglia, matrimonio o gravidanza (${src('a27','D.Lgs. 198/2006, art. 27')}).`)}</li>
<li>${tr('Nerves or a second language are not weak answers. Give time, and let people draw.','L’agitazione o una seconda lingua non sono risposte deboli. Lascia tempo e fai disegnare.')}</li></ul></div>

<div class="card"><h2>${tr('A short practical test','Una breve prova pratica')}</h2>
<p>${tr('Keep it to 30–45 minutes, with you in the room or on a shared screen. Allow AI and the internet, as at work, and ask the person to explain each choice. Never use the result in a real project.','Falla durare 30–45 minuti, con te nella stanza o a schermo condiviso. Permetti AI e internet, come al lavoro, e chiedi di spiegare ogni scelta. Non usare mai il risultato in una commessa reale.')}</p>
<div class="fold">${ROLES.map(r => fold(r.n[i], `<p>${esc(r.t[i])}${r.x ? ` ${src('mdl', tr('Sample models','Modelli di esempio'))}.` : ''}${r.y ? ` ${src('dif', tr('A real one','Un documento reale'))}.` : ''}</p><p><b>${tr('Look at:','Guarda:')}</b> ${esc(r.l[i])}</p>`)).join('')}</div>
<p class="small muted">${tr('I have not timed these tests. Try yours with a colleague first.','Non ho cronometrato queste prove. Provale prima con un collega o una collega.')}</p></div>

<div class="card"><h2>${tr('How to check a certificate','Come verificare una certificazione')}</h2>
<ol class="facts">
<li>${tr(`<b>Read the name.</b> A certificate for one of the four UNI 11337-7 roles comes from a body accredited by ${src('acc','Accredia')}. A course certificate or a software certificate is a different thing. ${link('which-bim-certificate/','it/quale-certificazione-bim/','See the differences')}`,`<b>Leggi il nome.</b> La certificazione di uno dei quattro ruoli della UNI 11337-7 è rilasciata da un ente accreditato da ${src('acc','Accredia')}. Un attestato di corso o un certificato di software è un’altra cosa. ${link('which-bim-certificate/','it/quale-certificazione-bim/','Vedi le differenze')}`)}</li>
<li>${tr(`<b>Read the details.</b> Person, role, certificate number and expiry date. At ${src('nqa','NQA Italia')}, for example, it lasts 5 years and has to be maintained every year.`,`<b>Leggi i dati.</b> Persona, ruolo, numero del certificato e scadenza. Per esempio, con ${src('nqa','NQA Italia')} vale 5 anni e va mantenuta ogni anno.`)}</li>
<li>${tr(`<b>Search the person</b> under “Certified professionals” in the ${src('db','Accredia databases')}. The certification bodies enter the data, so a missing name is a reason to ask, not proof of a false certificate.`,`<b>Cerca la persona</b> tra i professionisti certificati (“Certified professionals”) nelle ${src('db','banche dati di Accredia')}. I dati sono inseriti dagli enti: se un nome manca, chiedi; non è la prova di un certificato falso.`)}</li>
<li>${tr('<b>Still unsure?</b> Write to the body with the certificate number and ask if it is valid today.','<b>Hai ancora dubbi?</b> Scrivi all’ente con il numero del certificato e chiedi se oggi è valido.')}</li></ol>
<p>${tr('A certificate shows that an outside body tested the person. It does not show how they work in your team: you still need the talk and the test.','Una certificazione mostra che un ente esterno ha esaminato la persona. Non mostra come lavora nel tuo gruppo: colloquio e prova servono comunque.')}</p></div>

<div class="card"><details><summary>${tr('Sources and limits','Fonti e limiti')}</summary><ul class="src">${Object.values(S).map(([n, u, x]) => `<li><a href="${esc(u)}" rel="noopener">${esc(lang === 'it' && x || n)}</a></li>`).join('')}</ul>
<p class="small muted">${tr(`Opened on ${l.date(CHECKED)}. Not verified: the full text of UNI 11337-7, which is sold, the Milan judgment itself (read in an article) and the Accredia search form. The role descriptions, questions, signs and tests are my advice, not a standard. Three tenders are examples, not statistics. This page is not legal advice: for a tender or a contract, ask a professional.`,`Aperte il ${l.date(CHECKED)}. Non verificati: il testo completo della UNI 11337-7, che è a pagamento, la sentenza di Milano (letta in un articolo) e il modulo di ricerca di Accredia. Descrizioni dei ruoli, domande, segnali e prove sono miei consigli, non una norma. Tre gare sono esempi, non statistiche. Questa pagina non è un parere legale: per una gara o un contratto chiedi a un professionista.`)}</p></details></div>
<script>(function(){var s=document.getElementById('jdRole'),p=document.getElementById('jd'),b=document.getElementById('jdCopy'),m=document.getElementById('jdMsg');document.getElementById('jdPick').hidden=false;b.hidden=false;function set(){p.textContent=document.querySelector('template[data-jd="'+s.value+'"]').content.textContent;m.textContent=''}s.addEventListener('change',set);set();b.addEventListener('click',function(){function no(){var r=document.createRange();r.selectNodeContents(p);var g=getSelection();g.removeAllRanges();g.addRange(r);m.textContent=${JSON.stringify(tr('Selected: now copy it.','Testo selezionato: ora copialo.'))}}try{navigator.clipboard.writeText(p.textContent).then(function(){m.textContent=${JSON.stringify(tr('Copied.','Copiato.'))}},no)}catch(e){no()}})})()</script>`;
  const desc = tr('For companies in Italy: what each BIM role does, a job description to copy, interview questions on real projects, short tests and how to check a certificate.',
    'Per le aziende: che cosa fa ogni ruolo BIM, una job description da copiare, domande su progetti reali, brevi prove e come verificare una certificazione.');
  return shell({lang, page, title: tr('Hiring for a BIM role: a guide for companies', 'Cercare una figura BIM: guida per le aziende') + ' | Bivio BIM', desc, h1, lead: esc(lead), body, planCard: false, modified: changed(page[lang], JSON.stringify([h1, lead, body]))});
}
module.exports = {companiesPage};

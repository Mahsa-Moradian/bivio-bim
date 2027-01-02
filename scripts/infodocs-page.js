'use strict';
// The page "Capitolato informativo, oGI and pGI" (English and Italian). Used by build-pages.js.
// Law: D.Lgs. 36/2023, Annex I.9, art. 1, c. 7-10, in the text amended by D.Lgs. 209/2024. LAW_CHECKED holds the hash of the law part of the
// infoplans status in radar.json these texts were compared with: when it changes, the build stops until they are read again.
// The full UNI and ISO standards were not read: names and matches come from UNI's own guide and the UK BIM Framework guidance.
// The example is one public capitolato (Ministry of Defence, June 2024). The answers to it and the steps by role are the author's advice.
const crypto = require('node:crypto');
const LAW_CHECKED = 'c112f9edb685';
const CHECKED = '2026-12-29';
const S = {
  law: ['D.Lgs. 36/2023, Allegato I.9, art. 1 (Codice Appalti)', 'https://www.codiceappalti.it/DLGS_36_2023/Allegato_I_9_Metodi_e_strumenti_di_gestione_informativa_digitale_delle_costruzioni_/12885'],
  cmp: ['Allegato I.9, before and after D.Lgs. 209/2024 (LavoriPubblici)', 'https://www.lavoripubblici.it/decreto-legislativo-31-marzo-2023-n-36/allegato-i-9-metodi-e-strumenti-di-gestione-informativa-digitale-delle-costruzioni-articolo-43-244', 'Allegato I.9, prima e dopo il D.Lgs. 209/2024 (LavoriPubblici)'],
  sic: ['Regione Siciliana: questions and answers on digital information management, November 2025', 'https://www.regione.sicilia.it/sites/default/files/2025-12/GESTIONE%20INFORMATIVA%20DIGITALE%20DELLE%20COSTRUZIONI%20-%20FAQ%20e%20matrice%20per%20fasi.pdf', 'Regione Siciliana: FAQ sulla gestione informativa digitale, novembre 2025'],
  uni: ['UNI: guide to the UNI 11337 series, March 2024', 'https://www.lavoripubblici.it/documenti2024/lvpb1/guida-serie-uni-11337-bim.pdf', 'UNI: guida alla serie UNI 11337, marzo 2024'],
  tr6: ['UNI/TR 11337-6:2017, public preview', 'https://store.uni.com/api/ext/uni-api/version/preview/UNI1602357_EIT', 'UNI/TR 11337-6:2017, anteprima pubblica'],
  ukb: ['UK BIM Framework: guidance on ISO 19650-2', 'https://ukbimframework.org/wp-content/uploads/2020/02/ISO_19650_Guidance_Part_2_Processes_for_Project_Delivery_ThirdEdition.pdf', 'UK BIM Framework: guida alla ISO 19650-2'],
  ci: ['Ministry of Defence: capitolato informativo, Augusta naval base, June 2024', 'https://www.difesa.it/assets/allegati/67570/04_4_capitolato_informativo.pdf', 'Ministero della Difesa: capitolato informativo, base navale di Augusta, giugno 2024'],
  oice: ['OICE: 9th report on BIM tenders, figures for 2025', 'https://www.oice.it/file/621f9615e0a1856c7783300bd561ad46/10537632/', 'OICE: 9° rapporto sulle gare BIM, dati del 2025'],
  ogi: ['Ministry of Defence: oGI template for the same tender (Word)', 'https://www.difesa.it/assets/allegati/67570/04_6_template_ogibim.docx', 'Ministero della Difesa: modello di oGI per la stessa gara (Word)']
};
const CSS = `<style>table.t{margin:10px 0}@media(max-width:700px){table.t thead{display:none}table.t,table.t tbody,table.t tr,table.t td{display:block}table.t tr{border-top:1px solid var(--line);padding:10px 0}table.t td{border:0;padding:3px 0}table.t td[data-h]::before{content:attr(data-h) ": ";font-weight:600}}.card h3{font-size:var(--s17);margin:16px 0 4px}</style>`;

function infodocsPage({page, lang, l, jobs, topics, problems, shell, changed, esc}){
  const hash = crypto.createHash('sha256').update(topics.infoplans.status.split(' In the site')[0]).digest('hex').slice(0, 12);
  if (hash !== LAW_CHECKED) problems.push(`scripts/infodocs-page.js: the law text of infoplans in radar.json changed; check this page, then set LAW_CHECKED to ${hash}`);
  const D = jobs.skills.find(x => x.id === 'infodocs') || (problems.push('infodocs page: infodocs is not in jobs.json'), {n: 0, of: 0});
  const {tr} = l, up = lang === 'it' ? '../../' : '../';
  const link = (en, it, text) => `<a href="${up}${lang === 'it' ? it : en}">${text}</a>`;
  const src = (k, text) => `<a href="${esc(S[k][1])}" rel="noopener">${text}</a>`;
  const table = (heads, rows) => `<table class="t"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><td><b>${a}</b></td>${r.map((c, i) => `<td data-h="${heads[i + 1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const list = a => `<ul class="facts">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const h1 = tr('Capitolato informativo, oGI and pGI: who writes what, and when', 'Capitolato informativo, oGI e pGI: cosa sono, chi li scrive e quando');
  const lead = tr('Three documents carry the information rules of an Italian public project in BIM. The client asks, the bidder offers, the winner plans.',
    'Tre documenti contengono le regole informative di un lavoro pubblico in BIM. Il committente chiede, il concorrente offre, l’aggiudicatario pianifica.');
  const body = `${CSS}
<div class="card"><h2>${tr('The three documents, in order','I tre documenti, in ordine')}</h2>
${table([tr('Document','Documento'), tr('Who writes it','Chi lo scrive'), tr('When','Quando'), tr('Its question','A quale domanda risponde'), tr('Name in ISO 19650','Nome nella ISO 19650')], [
  ['1. Capitolato informativo (CI)', tr('The client','Il committente'), tr('Before the tender; it is one of the tender documents','Prima della gara; è uno dei documenti di gara'), tr('What information do I need, and how must I receive it?','Quali informazioni mi servono, e come devo riceverle?'), 'EIR (exchange information requirements)'],
  [tr('2. Offerta di gestione informativa (oGI)<br>information management offer','2. Offerta di gestione informativa (oGI)'), tr('Each bidder','Ogni concorrente'), tr('With the offer','Insieme all’offerta'), tr('How would we meet those requests?','Come risponderemmo a queste richieste?'), 'Pre-appointment BEP'],
  [tr('3. Piano di gestione informativa (pGI)<br>information management plan','3. Piano di gestione informativa (pGI)'), tr('The winner','L’aggiudicatario'), tr('After signing the contract, before the work under it starts','Dopo la firma del contratto e prima della sua esecuzione'), tr('Who does what, with which tools, and by when?','Chi fa che cosa, con quali strumenti ed entro quando?'), 'BEP (BIM execution plan)']
])}
<p class="small muted">${tr(`Who and when: ${src('law','Annex I.9, art. 1, c. 8–10')}. ISO names: ${src('uni','UNI’s guide to the series')}. They are the closest match, not identical documents.`,`Chi e quando: ${src('law','Allegato I.9, art. 1, c. 8–10')}. Nomi ISO: ${src('uni','guida di UNI alla serie')}. Sono i documenti più vicini, non identici.`)}</p>
<p>${tr(`<b>You will not always find one.</b> Of the 638 BIM tenders for engineering and architecture services in 2025, 34.3% included a capitolato informativo, up from 25.2% in 2024 (${src('oice','OICE')}).`,`<b>Non lo troverai sempre.</b> Delle 638 gare BIM per servizi di ingegneria e architettura del 2025, il 34,3% aveva un capitolato informativo, contro il 25,2% del 2024 (${src('oice','OICE')}).`)}</p></div>

<div class="card"><h2>${tr('What goes inside','Che cosa contengono')}</h2>
<h3>Capitolato informativo</h3>
<p>${tr(`For design and engineering services, the law asks for at least four things (${src('law','c. 8')}):`,`Per i servizi di architettura e ingegneria la legge chiede almeno quattro contenuti (${src('law','c. 8')}):`)}</p>
${list([
  tr('the information the client needs, with the level of information need','i requisiti informativi del committente, con i livelli di fabbisogno informativo'),
  tr('how the information is produced, managed, delivered and archived','come le informazioni si producono, gestiscono, trasmettono e archiviano'),
  tr(`the ${link('cde-acdat/','it/acdat-cde/','CDE (ACDat)')}: its features, who owns the data and who has access`,`l’${link('cde-acdat/','it/acdat-cde/','ambiente di condivisione dei dati (ACDat)')}: caratteristiche, proprietà dei dati e accessi`),
  tr('how files and systems stay usable over time (interoperability)','come garantire nel tempo l’interoperabilità dei sistemi informativi')])}
<p>${tr(`For works, it is required when the tender is based on the detailed design (progetto esecutivo) or on design and build (appalto integrato), and it must match the design stage put out to tender (${src('law','c. 9')}). In practice you often find three parts: introduction, technical section, management section, as in ${src('tr6','UNI/TR 11337-6')}.`,`Per i lavori serve quando si va in gara con il progetto esecutivo o con l’appalto integrato, e deve essere coerente con il livello di progettazione a base di gara (${src('law','c. 9')}). In pratica trovi spesso tre parti: premesse, sezione tecnica, sezione gestionale, come nella ${src('tr6','UNI/TR 11337-6')}.`)}</p>
<h3>${tr('oGI, the offer','oGI, l’offerta')}</h3>
<p>${tr(`It answers the capitolato: how information moves through your team and suppliers, how that connects to the client’s CDE, how you are organised, which tools you use and who is responsible (${src('law','c. 10, b')}).`,`Risponde al capitolato: come si muovono le informazioni tra il tuo team e i fornitori, come si collegano all’ACDat, come siete organizzati, quali strumenti usate e chi è responsabile (${src('law','c. 10, lett. b')}).`)}</p>
<h3>${tr('pGI, the plan','pGI, il piano')}</h3>
<p>${tr(`It starts from the oGI and turns it into a working plan. It can be updated while the contract runs (${src('law','c. 10, c')}). If the start is urgent, the client can ask for it before the contract is signed.`,`Parte dall’oGI e la trasforma in un piano operativo. Si può aggiornare durante l’esecuzione del contratto (${src('law','c. 10, lett. c')}). In caso di avvio urgente, il committente può chiederlo prima della firma.`)}</p></div>

<div class="card" id="example"><h2>${tr('A real example, line by line','Un esempio reale, riga per riga')}</h2>
<p>${tr(`These requests come from a ${src('ci','public capitolato informativo of the Ministry of Defence')} for the Augusta naval base (June 2024). The last column is my advice.`,`Queste richieste vengono da un ${src('ci','capitolato informativo pubblico del Ministero della Difesa')} per la base navale di Augusta (giugno 2024). L’ultima colonna è un mio consiglio.`)}</p>
${table([tr('Topic','Tema'), tr('What the client asks','Che cosa chiede il committente'), tr('What to write in your oGI','Che cosa scrivere nell’oGI')], [
  [tr('Formats (4.5)','Formati (4.5)'), tr('IFC, plus the native files','IFC, più i file nativi'), tr('Which software and version each discipline uses, and who checks the IFC export','Software e versione per ogni disciplina, e chi controlla l’esportazione IFC')],
  [tr('Coordination (5.4.3)','Coordinamento (5.4.3)'), tr('During the detailed design, at least one meeting every 15 days','Durante il progetto esecutivo, almeno un incontro ogni 15 giorni'), tr('Your meeting calendar, who leads it and what comes out of each meeting','Il calendario degli incontri, chi li guida e che cosa producono')],
  [tr('Clash checks (5.4.3)','Interferenze (5.4.3)'), tr('Three levels: inside one model (LC1), between models (LC2), between models and drawings (LC3)','Tre livelli: nello stesso modello (LC1), tra modelli (LC2), tra modelli ed elaborati (LC3)'), tr('Tool, tolerance and person responsible for each level','Strumento, tolleranza e responsabile per ogni livello')],
  [tr('File size (5.4.4)','Peso dei file (5.4.4)'), tr('No file above 300 MB','Nessun file oltre 300 MB'), tr('How you split the models: by building, discipline or level','Come dividi i modelli: per edificio, disciplina o livello')],
  [tr('CDE (4.3, 5.15)','ACDat (4.3, 5.15)'), tr('Data stay accessible for the whole contract and at least 3 years after the design is approved','Dati accessibili per tutto il contratto e almeno 3 anni dopo l’approvazione del progetto'), tr('Who keeps the archive and in which formats','Chi conserva l’archivio e in quali formati')]
])}
<p>${tr(`The same tender gave bidders ${src('ogi','an oGI template')} with a limit of 40 pages: a longer offer was not evaluated. Read these limits first.`,`La stessa gara dava ai concorrenti ${src('ogi','un modello di oGI')} con un limite di 40 pagine: un’offerta più lunga non veniva valutata. Leggi prima questi limiti.`)}</p>
<p class="small muted">${tr('This document is older than the changes to the Code of 31 December 2024. Use it to learn how such a document is built, not as a model to copy.','Il documento è precedente alle modifiche al Codice del 31 dicembre 2024. Usalo per capire com’è fatto un capitolato, non come modello da copiare.')}</p></div>

<div class="card note"><h2>${tr('Easy to get wrong','Errori facili')}</h2>${list([
  tr('<b>The oGI is not in every tender.</b> The law asks for it when the contract goes to the most economically advantageous offer (OEPV). In other cases, read what the tender says.','<b>L’oGI non c’è in ogni gara.</b> La legge la chiede quando si usa il criterio dell’offerta economicamente più vantaggiosa (OEPV). Negli altri casi leggi che cosa dice il bando.'),
  tr(`<b>Who approves the pGI?</b> Since 31 December 2024 the law says the winner submits it to the client; the words about the client’s approval were ${src('cmp','removed')}. A capitolato can still ask for approval, as the Defence one does, and ${src('sic','Regione Siciliana')} says the client checks and validates it.`,`<b>Chi approva il pGI?</b> Dal 31 dicembre 2024 la legge dice che l’aggiudicatario lo presenta alla stazione appaltante; le parole sull’approvazione sono state ${src('cmp','tolte')}. Un capitolato può comunque chiederla, come quello della Difesa, e per la ${src('sic','Regione Siciliana')} la stazione appaltante lo verifica e lo valida.`),
  tr(`<b>Not every public project needs them.</b> They belong to projects where BIM is used: ${link('bim-mandatory-italy/','it/obbligo-bim/','see when BIM is mandatory')}.`,`<b>Non servono in ogni lavoro pubblico.</b> Riguardano i lavori in cui si usa il BIM: ${link('bim-mandatory-italy/','it/obbligo-bim/','vedi quando è obbligatorio')}.`),
  tr(`<b>ISO 19650 comes first in the law.</b> UNI 11337 is called a useful reference (${src('law','c. 7')}). ${link('iso-19650/#iso-uni','it/iso-19650/#iso-uni','See the difference')}`,`<b>Nella legge viene prima la ISO 19650.</b> La UNI 11337 è indicata come utile riferimento (${src('law','c. 7')}). ${link('iso-19650/#iso-uni','it/iso-19650/#iso-uni','Vedi la differenza')}`)])}</div>

<div class="card"><h2>${tr('What it means for your role','Che cosa cambia per il tuo ruolo')}</h2>${list([
  tr('<b>Modeller or specialist:</b> read the capitolato before you model. Mark every line about your model: content, formats, names, dates.','<b>Modellatore o specialist:</b> leggi il capitolato prima di modellare. Segna ogni riga che riguarda il tuo modello: contenuti, formati, codifica, date.'),
  tr('<b>Coordinator:</b> write the coordination part of the pGI: meetings, clash checks, who solves what and by when.','<b>Coordinator:</b> scrivi la parte di coordinamento del pGI: incontri, controllo delle interferenze, chi risolve che cosa ed entro quando.'),
  tr('<b>Manager:</b> decide if the company can meet the requests, then lead the oGI. Promise only what the team can deliver: the pGI is built on it.','<b>Manager:</b> decidi se l’azienda può soddisfare le richieste, poi guida l’oGI. Prometti solo ciò che il team può fare: il pGI parte da lì.'),
  tr('<b>CDE manager:</b> compare the CDE section with your platform: states, access, security, archive.','<b>CDE manager:</b> confronta la sezione ACDat con la tua piattaforma: stati, accessi, sicurezza, archivio.')])}
<p>${tr(`<b>Practise:</b> take the Defence example and write a 2-page oGI outline that answers it. It is something you can show at an interview.`,`<b>Esercizio:</b> prendi l’esempio della Difesa e scrivi una bozza di oGI di 2 pagine che gli risponda. È un lavoro che puoi mostrare a un colloquio.`)}</p>
<p class="small muted">${tr(`This is my advice. In my small sample, ${D.n} of ${D.of} Italian BIM adverts name documents such as the BEP, the oGI or the pGI. ${link('bim-jobs-italy/','it/lavoro-bim/','See the counts')}`,`Sono miei consigli. Nel mio piccolo campione, ${D.n} annunci BIM italiani su ${D.of} citano documenti come BEP, oGI o pGI. ${link('bim-jobs-italy/','it/lavoro-bim/','Vedi i conteggi')}`)}</p></div>

<div class="card"><details><summary>${tr('Sources and what was not verified','Fonti e che cosa non è stato verificato')}</summary><ul class="src">${Object.values(S).map(([n, u, it]) => `<li><a href="${esc(u)}" rel="noopener">${esc(lang === 'it' && it || n)}</a></li>`).join('')}</ul>
<p class="small muted">${tr(`Read on ${l.date(CHECKED)}. The law was read on legal websites, not in the Gazzetta Ufficiale. The full texts of UNI 11337-5, UNI/TR 11337-6 and ISO 19650 are sold and were not read: only the public preview and the guides above. This page is not legal advice.`,`Lette il ${l.date(CHECKED)}. La legge è stata letta su siti giuridici, non in Gazzetta Ufficiale. I testi completi di UNI 11337-5, UNI/TR 11337-6 e ISO 19650 sono a pagamento e non sono stati letti: solo l’anteprima pubblica e le guide qui sopra. Questa pagina non è un parere legale.`)}</p></details></div>`;
  const desc = tr('What the capitolato informativo, the oGI and the pGI are in Italian public works, who writes them and when, what goes inside, and a real example. With the ISO 19650 names (EIR, BEP).',
    'Capitolato informativo, offerta (oGI) e piano di gestione informativa (pGI): chi li scrive, quando, che cosa contengono e un esempio reale. Con D.Lgs. 36/2023 e ISO 19650.');
  return shell({lang, page, title: h1 + ' | Bivio BIM', desc, h1, lead: esc(lead), body, modified: changed(page[lang], JSON.stringify([h1, lead, body]))});
}
module.exports = {infodocsPage};

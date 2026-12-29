'use strict';
// Three pictures of BIM tasks, rendered from one real model (Medical-Dental Clinic, see pictures/LICENSE.txt), one per guide.
// Every value below was read in the IFC files on 29 Dec 2026. Clash: pipe 3gHpFwr6bC$O7soa3RzGtE goes through beam 2t9idiDlv0ZBWxqSNhKYKb,
// which has no opening. Data: element 1nnMo_AKzCgPoNKZdxVAD0.
// Section: beam 2t9idiDlv0ZBWxqSNhKbBh; hot water pipe 713531 (system Domestic Hot Water 1). Do not change a value without reading the file again.
const CSS = `
.task{margin:24px 0;padding:0;background:var(--panel);border-radius:12px;overflow:hidden;box-shadow:0 1px 2px light-dark(rgba(11,31,42,.06),rgba(0,0,0,.3)),0 8px 24px light-dark(rgba(11,31,42,.08),transparent);display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center}
.task .im{position:relative;align-self:start}.task img{display:block;width:100%;height:auto}.task figcaption{padding:20px 24px}.task h2{margin:0 0 8px}.task p{margin:0}
.task dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 16px;margin:12px 0 0;font-size:16px}.task dt{color:var(--soft)}.task dd{margin:0;font-weight:600;overflow-wrap:anywhere}.task .cr{font-size:14px;line-height:20px;color:var(--soft);margin-top:14px}
.task .ring{position:absolute;width:19%;aspect-ratio:1;border:4px solid #fff;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px #0b1f2a}
.task .lab{position:absolute;transform:translate(-50%,-50%);background:#fff;color:#0b1f2a;font-weight:600;font-size:15px;line-height:20px;padding:3px 10px;border-radius:6px;white-space:nowrap}
.task .lead-line{position:absolute;width:2px;background:#0b1f2a;transform:translateX(-50%)}.task .lead-line::before{content:"";position:absolute;left:50%;top:0;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid #0b1f2a;box-sizing:border-box;transform:translate(-50%,-50%)}
.task .key{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:4px 16px;font-size:15px;line-height:22px}.task .key li{display:flex;align-items:center;gap:7px}.task .key i{width:12px;height:12px;border-radius:3px;border:1px solid var(--soft)}
@media(min-width:801px){.task.data .im{align-self:stretch}.task.data img{height:100%;object-fit:cover}}
@media(max-width:800px){.task{grid-template-columns:minmax(0,1fr);margin:16px 0}.task figcaption{padding:16px 18px 18px}}`;

// one colour for each discipline or system, the same in every building picture of the site
const COLOURS = {arch: '#b9c8d8', structure: '#2ea3b8', duct: '#ff8a2b', hot: '#e5263c', rain: '#85d138', light: '#fbeeb4'};

function taskPicture(kind, lang, l){
  const {tr} = l, up = lang === 'it' ? '../../' : '../';
  const lab = (x, y, text) => `<span class="lab" aria-hidden="true" style="left:${x}%;top:${y}%">${text}</span>`;
  const point = (x, y, to, text) => `<i class="lead-line" aria-hidden="true" style="left:${x}%;top:${y}%;height:${to - y}%"></i>${lab(x, to, text)}`;
  const P = {
    clash: {
      h: tr('What a coordinator looks for', 'Che cosa cerca un coordinator'),
      p: tr('A clash: the rain-water pipe (green, 168 mm) goes through the steel beam (light blue, W460x60), and the model has no opening for it in the beam.', 'Un’interferenza: il tubo dell’acqua piovana (verde, 168 mm) attraversa la trave in acciaio (azzurra, W460x60), e nel modello la trave non ha un foro per farlo passare.'),
      alt: tr('3D model of a roof structure above a ceiling: a green pipe goes through a light blue steel beam; a ring marks the point.', 'Modello 3D della struttura di un tetto sopra un controsoffitto: un tubo verde attraversa una trave azzurra in acciaio; un cerchio segna il punto.'),
      key: ['structure', 'duct', 'rain'],
      marks: `<i class="ring" aria-hidden="true" style="left:37.5%;top:46.5%"></i>` + lab(70, 28, tr('Steel beam', 'Trave')) + lab(60, 61, tr('Rain-water pipe', 'Tubo acqua piovana'))
    },
    data: {
      h: tr('The data behind one object', 'I dati dietro un oggetto'),
      p: tr('The marked box controls how much air flows in a duct, above the ceiling of a real room of the model. These are some of the values it carries in the IFC file.', 'La scatola nel cerchio regola quanta aria passa in un canale, sopra il controsoffitto di una stanza del modello. Questi sono alcuni dei valori che porta nel file IFC.'),
      alt: tr('3D model of the space above a ceiling: air ducts, lights and a steel beam; a ring marks one box on a duct.', 'Modello 3D dello spazio sopra un controsoffitto: canali d’aria, luci e una trave in acciaio; un cerchio segna una scatola su un canale.'),
      key: ['arch', 'structure', 'duct', 'light'],
      marks: `<i class="ring" aria-hidden="true" style="left:51.4%;top:55.4%;width:15%"></i>` + lab(51.4, 36, 'VAV-115'),
      list: [[tr('IFC class', 'Classe IFC'), 'IfcFlowController'], ['Mark', 'VAV-115'], [tr('Level', 'Livello'), 'Second Floor'], [tr('Room', 'Locale'), '2C19'], [tr('System', 'Sistema'), 'Mechanical Supply Air 1'], ['OmniClass', '23.75.70.21.24.14']]
    },
    section: {
      h: tr('What is above the ceiling', 'Che cosa c’è sopra il controsoffitto'),
      p: tr('A 3D cut through one floor of a clinic model, with the floor above left out. Above the ceiling: air ducts, a hot water pipe, a steel beam and joists. The lights are set in the ceiling.', 'Un taglio 3D su un piano del modello di una clinica, senza il solaio superiore. Sopra il controsoffitto: canali d’aria, un tubo dell’acqua calda, una trave in acciaio e travetti reticolari. Le luci sono inserite nel controsoffitto.'),
      alt: tr('3D section of several rooms: orange ducts, a red pipe, a light blue beam and joists above the ceiling, and lights in the ceiling.', 'Sezione 3D di alcuni locali: canali arancioni, un tubo rosso, una trave e travetti azzurri sopra il controsoffitto, e luci nel controsoffitto.'),
      key: ['arch', 'structure', 'duct', 'hot', 'light'],
      marks: point(26, 36, 61, tr('Air duct', 'Canale d’aria')) + point(44, 31, 75, tr('Steel beam', 'Trave')) + point(68, 42.4, 61, tr('Hot water pipe', 'Tubo acqua calda')) + point(87.5, 41, 75, tr('Light', 'Luce'))
    }
  }[kind];
  const KEY = {arch: tr('Architecture', 'Architettura'), structure: tr('Structure', 'Struttura'), duct: tr('Air ducts', 'Canali d’aria'), hot: tr('Hot water', 'Acqua calda'), rain: tr('Rain water', 'Acqua piovana'), light: tr('Lights', 'Luci')};
  const key = `<ul class="key" aria-label="${tr('Colours', 'Colori')}">${P.key.map(k => `<li><i style="background:${COLOURS[k]}"></i>${KEY[k]}</li>`).join('')}</ul>`;
  return `<style>${CSS}</style><figure class="task ${kind}"><div class="im"><img src="${up}pictures/task-${kind}.webp" srcset="${up}pictures/task-${kind}-700.webp 700w, ${up}pictures/task-${kind}.webp 1200w" sizes="(max-width:800px) 100vw, 560px" width="1200" height="${kind === 'data' ? 840 : 900}" loading="lazy" alt="${P.alt}">${P.marks || ''}</div><figcaption><h2>${P.h}</h2><p>${P.p}</p>${P.list ? `<dl>${P.list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}${key}<p class="cr">${tr('Model', 'Modello')}: <a href="https://github.com/buildingsmart-community/Community-Sample-Test-Files/tree/main/IFC%202.3.0.1%20(IFC%202x3)/Medical-Dental%20Clinic" rel="noopener">Medical-Dental Clinic</a>, buildingSMART International, <a href="https://creativecommons.org/licenses/by/4.0/${lang === 'it' ? 'deed.it' : ''}" rel="noopener">CC BY 4.0</a>. ${tr('Rendered and labelled by Bivio BIM; some nearby parts left out.', 'Immagine ed etichette di Bivio BIM; alcune parti vicine non sono mostrate.')}</p></figcaption></figure>`;
}
module.exports = {taskPicture};

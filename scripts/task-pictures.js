'use strict';
// Three pictures of BIM tasks, rendered from one real model (Medical-Dental Clinic, see pictures/LICENSE.txt), one per guide.
// Every value below was read in the IFC files on 29 Dec 2026. Clash: pipe 3gHpFwr6bC$O7soa3RzGtE goes through beam 2t9idiDlv0ZBWxqSNhKYKb,
// which has no opening. Data: element 1nnMo_AKzCgPoNKZdxVAD0.
// Section: beam 2t9idiDlv0ZBWxqSNhKbBh; hot water pipe 713531 (system Domestic Hot Water 1). Rain water is green, hot water is red. Do not change a value without reading the file again.
const CSS = `
.task{margin:24px 0;padding:0;background:var(--panel);border-radius:12px;overflow:hidden;box-shadow:0 1px 2px light-dark(rgba(11,31,42,.06),rgba(0,0,0,.3)),0 8px 24px light-dark(rgba(11,31,42,.08),transparent);display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);align-items:center}
.task .im{position:relative;align-self:start}.task img{display:block;width:100%;height:auto}.task figcaption{padding:20px 24px}.task h2{margin:0 0 8px}.task p{margin:0}
.task dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 16px;margin:12px 0 0;font-size:16px}.task dt{color:var(--soft)}.task dd{margin:0;font-weight:600;overflow-wrap:anywhere}.task .cr{font-size:14px;line-height:20px;color:var(--soft);margin-top:14px}
.task .ring{position:absolute;width:19%;aspect-ratio:1;border:4px solid #fff;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px #0b1f2a}
.task .lab{position:absolute;transform:translate(-50%,-50%);background:#fff;color:#0b1f2a;font-weight:600;font-size:15px;line-height:20px;padding:3px 10px;border-radius:6px;white-space:nowrap}
.task .lead-line{position:absolute;width:2px;background:#0b1f2a;transform:translateX(-50%)}.task .lead-line::before{content:"";position:absolute;left:50%;top:0;width:12px;height:12px;border-radius:50%;background:#fff;border:2px solid #0b1f2a;box-sizing:border-box;transform:translate(-50%,-50%)}
.task .side-line{position:absolute;height:2px;background:#fff;transform:translateY(-50%)}.task .lab.from{transform:translateY(-50%)}
@media(min-width:801px){.task.data .im{align-self:stretch}.task.data img{height:100%;object-fit:cover}}
@media(max-width:800px){.task{grid-template-columns:minmax(0,1fr);margin:16px 0}.task figcaption{padding:16px 18px 18px}}`;

function taskPicture(kind, lang, l){
  const {tr} = l, up = lang === 'it' ? '../../' : '../';
  const lab = (x, y, text) => `<span class="lab" aria-hidden="true" style="left:${x}%;top:${y}%">${text}</span>`;
  const point = (x, y, to, text) => `<i class="lead-line" aria-hidden="true" style="left:${x}%;top:${y}%;height:${to - y}%"></i>${lab(x, to, text)}`;
  const P = {
    clash: {
      h: tr('What a coordinator looks for', 'Che cosa cerca un coordinator'),
      p: tr('A clash: the rain-water pipe (green, 168 mm) goes through the steel beam (blue, W460x60), and the model has no opening for it in the beam.', 'Un’interferenza: il tubo dell’acqua piovana (verde, 168 mm) attraversa la trave in acciaio (blu, W460x60), e nel modello la trave non ha un foro per farlo passare.'),
      alt: tr('3D model of a roof structure: a green pipe goes through a blue steel beam; a ring marks the point.', 'Modello 3D della struttura di un tetto: un tubo verde attraversa una trave blu in acciaio; un cerchio segna il punto.'),
      marks: `<i class="ring" aria-hidden="true" style="left:39.9%;top:50.1%"></i>` + lab(79, 72, tr('Pipe', 'Tubo')) + lab(82, 27, tr('Beam', 'Trave'))
    },
    data: {
      h: tr('The data behind one object', 'I dati dietro un oggetto'),
      p: tr('The orange box controls how much air flows in a duct. These are some of the values it carries in the IFC file.', 'La scatola arancione regola quanta aria passa in un canale. Questi sono alcuni dei valori che porta nel file IFC.'),
      alt: tr('3D model of air ducts under steel beams; one box on a duct is orange.', 'Modello 3D di canali d’aria sotto travi in acciaio; una scatola su un canale è arancione.'),
      list: [[tr('IFC class', 'Classe IFC'), 'IfcFlowController'], ['Mark', 'VAV-115'], [tr('Level', 'Livello'), 'Second Floor'], [tr('Room', 'Locale'), '2C19'], [tr('System', 'Sistema'), 'Mechanical Supply Air 1'], ['OmniClass', '23.75.70.21.24.14']]
    },
    section: {
      h: tr('What is above the ceiling', 'Che cosa c’è sopra il controsoffitto'),
      p: tr('A vertical cut through one floor of a clinic model. Above the ceiling: air ducts (orange), a hot water pipe (red), a steel beam and joists (blue). The lights (yellow) are set in the ceiling.', 'Un taglio verticale su un piano del modello di una clinica. Sopra il controsoffitto: canali d’aria (arancione), un tubo dell’acqua calda (rosso), una trave in acciaio e travetti reticolari (blu). Le luci (giallo) sono inserite nel controsoffitto.'),
      alt: tr('Vertical section of two rooms: ducts, a red pipe, a beam and joists between the ceiling and the floor above, lights in the ceiling.', 'Sezione verticale di due locali: canali, un tubo rosso, una trave e travetti tra il controsoffitto e il solaio superiore, luci nel controsoffitto.'),
      marks: `<i class="side-line" aria-hidden="true" style="left:25.6%;top:7.5%;width:6%"></i><span class="lab from" aria-hidden="true" style="left:31%;top:7.5%">${tr('Steel beam', 'Trave')}</span>` + point(35.4, 27.5, 56, tr('Air duct', 'Canale d’aria')) + point(52.8, 31.8, 74, tr('Hot water pipe', 'Tubo acqua calda')) + point(82.6, 38.5, 56, tr('Light', 'Luce'))
    }
  }[kind];
  return `<style>${CSS}</style><figure class="task ${kind}"><div class="im"><img src="${up}pictures/task-${kind}.webp" srcset="${up}pictures/task-${kind}-700.webp 700w, ${up}pictures/task-${kind}.webp 1200w" sizes="(max-width:800px) 100vw, 560px" width="1200" height="900" loading="lazy" alt="${P.alt}">${P.marks || ''}</div><figcaption><h2>${P.h}</h2><p>${P.p}</p>${P.list ? `<dl>${P.list.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}<p class="cr">${tr('Model', 'Modello')}: <a href="https://github.com/buildingsmart-community/Community-Sample-Test-Files/tree/main/IFC%202.3.0.1%20(IFC%202x3)/Medical-Dental%20Clinic" rel="noopener">Medical-Dental Clinic</a>, buildingSMART International, <a href="https://creativecommons.org/licenses/by/4.0/${lang === 'it' ? 'deed.it' : ''}" rel="noopener">CC BY 4.0</a>. ${tr('Rendered and labelled by Bivio BIM; some nearby parts left out.', 'Immagine ed etichette di Bivio BIM; alcune parti vicine non sono mostrate.')}</p></figcaption></figure>`;
}
module.exports = {taskPicture};

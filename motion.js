// Motion of all pages: a tab, a view or a tick fades in (--tap), a part opens and closes by its height (--open).
// The times and the ease are in fonts/fonts.css; nothing moves with "reduce motion"
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = k => { const c = getComputedStyle(document.documentElement), v = c.getPropertyValue(k).trim(); return {duration: parseFloat(v) * (v.endsWith('ms') ? 1 : 1000) || 0, easing: c.getPropertyValue('--ease').trim() || 'ease'}; };
// "from" 0 leaves one white frame, so a whole view starts at .4
function fadeIn(el, from = 0){ if (el && el.animate && !still()) el.animate([{opacity: from}, {opacity: 1}], motion('--tap')); }
// CSS animations start again whenever a hidden part is shown: end them at once, so that only the fade is seen
const noReplay = el => { if (el.getAnimations) el.getAnimations({subtree: true}).forEach(x => { if (x.animationName) try { x.finish(); } catch(e) {} }); };
document.addEventListener('touchstart', () => {}, {passive: true});
// a part grows from its height "from" (0: it was hidden) or shrinks to it; what stands under it moves along and does not jump at the end
const under = el => { for (let n = el; n && n !== document.body; n = n.parentElement) for (let x = n.nextElementSibling; x; x = x.nextElementSibling) if (x.getClientRects().length) return x.getBoundingClientRect().top; return 0; };
function grow(el, from, back, end){
  const none = from ? {} : {paddingTop: 0, paddingBottom: 0}; from = Math.max(from, 1);
  if (el.anim) { el.anim.cancel(); el.style.position = ''; }
  if (still() || !el.animate || !el.offsetHeight) { if (end) end(); return; }
  // the margin of the last line can stand outside the part: with a fixed height it is added to the margin of the part
  const to = el.getBoundingClientRect().height, y = under(el), s = el.style, css = getComputedStyle(el), m = parseFloat(css.marginBottom); s.boxSizing = 'border-box'; s.height = to + 'px';
  const out = y - under(el); s.height = s.boxSizing = '';
  const all = none.paddingTop === undefined ? {} : {paddingTop: css.paddingTop, paddingBottom: css.paddingBottom}, box = {boxSizing: 'border-box', overflow: 'clip'};
  const k = [{height: from + 'px', marginBottom: (from > 1 ? m : 0) + 'px', ...none, ...box}, {height: to + 'px', marginBottom: m + out + 'px', ...all, ...box}];
  if (css.position === 'static') s.position = 'relative'; // so that hidden words for screen readers are clipped too
  const x = el.anim = el.animate(back ? k.reverse() : k, motion('--open')); x.onfinish = () => { el.anim = null; s.position = ''; if (end) end(); };
}
const unfold = (el, from) => grow(el, from), foldUp = (el, to, end) => grow(el, to, true, end);
document.addEventListener('click', e => {
  const s = e.target.closest('summary'), d = s && s.parentElement; if (!d || d.tagName !== 'DETAILS' || e.defaultPrevented || e.target.closest('a,button') || still()) return;
  if (d.anim) { // a second tap while it moves: it turns back from where it is
    e.preventDefault(); const shut = d.classList.toggle('shut');
    d.anim.onfinish = () => { d.anim = null; d.style.position = ''; if (shut) { d.open = false; d.classList.remove('shut'); } }; d.anim.playbackRate *= -1; return; }
  const h = d.getBoundingClientRect().height; e.preventDefault();
  if (!d.open) { d.open = true; unfold(d, h); }
  else { d.open = false; const low = d.getBoundingClientRect().height; d.open = true; d.classList.add('shut'); foldUp(d, low, () => { d.open = false; d.classList.remove('shut'); }); }
});

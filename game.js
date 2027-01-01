// Promoted!: a short, silly 8-bit snake game made of toy bricks. It teaches nothing.
// 4 levels: Modeler > Specialist > Coordinator > Data Manager. Eat 3 things = promotion (4 in the last two levels), 14 things = the cup.
// Between two levels the snake stands still: first the message, then a short countdown.
// Each level is a little harder: 1 has no blocks; 2 has 3 blocks; 3 has 5 and one that slides to and fro on its marked track; 4 has 6, its slider is faster, and each thing makes the snake 2 squares longer.
// Walls let you through; only your own tail or a block ends a try. "Try again" starts the same level at once, without a countdown, as long as one of the 5 lives is left,
// with the same speed and length. Nothing is stored or sent.
(() => {
  const dlg = document.getElementById('pmDlg');
  if (!dlg) return;
  const T = (en, it) => document.documentElement.lang === 'it' ? it : en;
  const $g = s => dlg.querySelector(s);
  const cv = $g('#pmCv'), ctx = cv.getContext('2d');
  const isPhone = () => matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) <= 600;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 13, P = 16;                    // 13 x 13 squares, 16 pixels per square
  const START = 3, HOLD = 1800;   // starting length, how long the promotion message stays (ms)
  const LEVELS = [
    {en: 'Modeler', it: 'Modellatore', hat: '⛑️', eat: 3, blocks: 0},
    {en: 'Specialist', it: 'Specialista', hat: '🧢', eat: 3, blocks: 3},
    {en: 'Coordinator', it: 'Coordinatore', hat: '🎧', eat: 4, blocks: 5, slide: 3},
    {en: 'Data Manager', it: 'Data Manager', hat: '👑', eat: 4, blocks: 6, slide: 2, grow: 2}   // slide: the block moves every so many steps
  ];
  const FOOD = ['☕', '🍕', '🍩', '🥐', '🍦', '🍎', '🧀', '🍔', '🍓', '🎂', '🍪', '🍌', '🥑', '🚀'], TOTAL = LEVELS.reduce((n, l) => n + l.eat, 0), before = i => LEVELS.slice(0, i).reduce((n, l) => n + l.eat, 0);
  const lvName = i => T(LEVELS[i].en, LEVELS[i].it);
  const SKY = '#7fb2f5', BLUE = '#1a56a8', BOARD = '#17303f', ICE = '#ffffff', INK = '#0b1f2a';   // the site's own colours; the food is the only warm colour
  let PH = isPhone();

  let snake = null, dir = {x:1, y:0}, nextDir = dir, queue = [], food = null, blocks = [], slider = null, steps = 0, grow = 0;
  const LIVES = 5; let lives = LIVES; // a hit on the tail or a block costs one; without lives the game starts again at the first level
  let level = 0, eaten = 0, levelLen = [START, START, START, START];
  let running = false, paused = false, ended = false, won = false, counting = 0, raf = null, last = 0, acc = 0, tick = 300;
  let parts = [], happyT = -1e9, deadT = 0, cdTimer = null, msgTimer = null, endCause = '';
  const key = (x, y) => x + ',' + y;
  const wrap = v => (v + N) % N;
  const say = m => { $g('#pmLive').textContent = m; };
  const done = () => won ? TOTAL : before(level) + eaten;
  const rnd = a => a[Math.floor(Math.random()*a.length)];

  // pixel sprites: each emoji drawn on a tiny canvas and enlarged without smoothing
  const spriteCache = {};
  function sprite(e, s){
    const k = e + s; if (spriteCache[k]) return spriteCache[k];
    const c = document.createElement('canvas'); c.width = c.height = s;
    const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
    x.font = `${s - 1}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.fillText(e, s/2, s/2 + 1);
    return (spriteCache[k] = c);
  }
  const spriteURL = (e, s) => sprite(e, s).toDataURL();
  // food: 25% bigger than a square (20 pixels) with a thin light outline
  function outlined(e){
    const k = 'o' + e; if (spriteCache[k]) return spriteCache[k];
    const s = sprite(e, 20), w = document.createElement('canvas'); w.width = w.height = 20;
    const wg = w.getContext('2d'); wg.drawImage(s, 0, 0); wg.globalCompositeOperation = 'source-in'; wg.fillStyle = ICE; wg.fillRect(0, 0, 20, 20);
    const c = document.createElement('canvas'); c.width = c.height = 22; const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    [[0,1],[2,1],[1,0],[1,2]].forEach(([a,b]) => g.drawImage(w, a, b)); g.drawImage(s, 1, 1);
    return (spriteCache[k] = c);
  }

  // a toy brick: square, light top edge, dark bottom edge, one round stud
  const STUD = ['.####.', '######', '######', '######', '######', '.####.'];
  function shade(hex, f){ const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v)*f : v*(1 + f))))); return `rgb(${c})`; }
  function brick(g, x, y, col, stud){
    g.fillStyle = col; g.fillRect(x + 1, y + 1, 14, 14);
    g.fillStyle = shade(col, 0.45); g.fillRect(x + 1, y + 1, 14, 2);
    g.fillStyle = shade(col, -0.4); g.fillRect(x + 1, y + 13, 14, 2);
    if (!stud) return;
    STUD.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#'){ g.fillStyle = shade(col, -0.3); g.fillRect(x + 5 + i, y + 5 + j, 1, 1); } }));
    STUD.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#'){ g.fillStyle = j < 2 ? shade(col, 0.35) : shade(col, 0.1); g.fillRect(x + 5 + i, y + 4 + j, 1, 1); } }));
  }
  // the head: a brick with pixel eyes (normal, happy or dizzy) and a pixel hat
  function head(g, x, y, d, mood, hat, now){
    brick(g, x, y, SKY, false);
    const px = -d.y, py = d.x;   // perpendicular to the direction
    [-1, 1].forEach(k => {
      const cx = x + 8 + d.x*2 + px*4*k, cy = y + 8 + d.y*2 + py*4*k, ex = Math.round(cx - 2), ey = Math.round(cy - 2);
      if (mood === 'happy'){ g.fillStyle = INK; g.fillRect(ex, ey + 2, 1, 1); g.fillRect(ex + 1, ey + 1, 2, 1); g.fillRect(ex + 3, ey + 2, 1, 1); return; }
      g.fillStyle = '#fff'; g.fillRect(ex, ey, 4, 4);
      g.fillStyle = INK;
      if (mood === 'dizzy'){ const s = reduce ? 0 : Math.floor(Math.max(0, now - deadT)/120) % 4, o = [[0,0],[2,0],[2,2],[0,2]][(s + (k > 0 ? 2 : 0)) % 4]; g.fillRect(ex + o[0], ey + o[1], 2, 2); }
      else g.fillRect(ex + 1 + d.x, ey + 1 + d.y, 2, 2);
    });
    if (mood === 'happy'){ g.fillStyle = INK; const mx = x + 8 + d.x*5, my = y + 8 + d.y*5; g.fillRect(Math.round(mx - 1 + px*-1), Math.round(my - 1 + py*-1), 2, 2); }
    // the hat sits above the head; in the top row it sits on the head, so it is never cut
    if (hat){ if (y < 7) g.drawImage(sprite(hat, 10), x + 3, y); else g.drawImage(sprite(hat, 12), x + 2, y - 7); }
    if (mood === 'dizzy') g.drawImage(sprite('💫', 10), x + 10, Math.max(0, y - 8));
  }
  function stripedBlock(g, x, y){
    g.fillStyle = ICE; g.fillRect(x + 1, y + 1, 14, 14);
    g.fillStyle = BLUE;
    for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) if ((i + j) % 6 < 2) g.fillRect(x + 1 + i, y + 1 + j, 1, 1);
    g.fillStyle = '#ffffff'; g.fillRect(x + 1, y + 1, 14, 2);
    g.fillStyle = SKY; g.fillRect(x + 1, y + 13, 14, 2);
  }
  // small pictures: the card and intro (the scene above) and the winner (snake with a crown)
  // the card scene: a town at night, a staircase of bricks and the snake climbing to its pizza
  const PIZZA = ['.cccccccccc.','cddddddddddc','.yyrryyyyyy.','.yyrryyrryy.','..yyyyyrry..','..yyyyyyyy..','...yrryyy...','...yrryyy...','....yyyy....','....yyyy....','.....yy.....','.....y......'];
  const PCOL = {c: '#f0b264', d: '#c97a35', y: '#ffd76a', r: '#e2503f'};
  // "head" is where the head of the snake stands; without it the snake stands on the stairs as in the start window of the game. Each brick goes up while its front touches the next step
  function scene(g, head){
    const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
    [[0,18,11],[13,10,10],[25,20,9],[36,6,12],[50,2,9]].forEach(([x, y, w], n) => {
      box(BOARD, x, y, w, 38 - y);
      for (let j = y + 3; j < 34; j += 4) for (let i = x + 2; i < x + w - 2; i += 3) box((i*7 + j*3 + n) % 5 ? INK : SKY, i, j, 1, 2);
    });
    [[5,6],[29,4],[66,5],[62,12],[84,2]].forEach(([x, y]) => box(ICE, x, y, 1, 1));
    for (let k = 0; k < 4; k++){
      const x = 30 + 14*k, y = 32 - 6*k, w = k === 3 ? 16 : 14;
      box(BLUE, x, y, w, 38 - y); box(SKY, x, y, w, 1);
      for (let j = y + 3, o = 0; j < 38; j += 3, o++){ box(INK, x, j, w, 1); for (let i = x + (o % 2 ? 3 : 6); i < x + w; i += 7) box(INK, i, j + 1, 1, 2); }
    }
    box(SKY, 0, 38, 88, 2);
    const bit = (x, y, c) => { box(c, x, y, 8, 8); box(shade(c, .5), x, y, 8, 1); box(shade(c, -.4), x, y + 7, 8, 1); };
    const up = x => 30 - [30, 44, 58].reduce((s, w) => s + Math.round(6*Math.max(0, Math.min(1, (x + 8 - w)/4))), 0), hx = head === undefined ? 46 : head, hy = head === undefined ? 18 : up(head);
    (head === undefined ? [[3,30,SKY],[12,30,SKY],[21,30,SKY],[33,24,SKY]] : [27, 18, 9].map(n => [head - n, up(head - n), SKY])).forEach(([x, y, c]) => { bit(x, y, c); box(shade(c, -.3), x + 2, y + 3, 4, 3); box(shade(c, .35), x + 2, y + 2, 4, 2); });
    bit(hx, hy, SKY); [2, 5].forEach(x => { box('#fff', hx + x, hy + 2, 2, 3); box(INK, hx + x + 1, hy + 3, 1, 1); }); box(INK, hx + 4, hy + 6, 3, 1);
    PIZZA.forEach((r, j) => [...r].forEach((c, i) => { if (PCOL[c]) box(PCOL[c], 74 + i, 2 + j, 1, 1); }));
  }
  // the title in real pixels; the text stays in the page for screen readers
  const GLYPH = {P:'11110100011000111110100001000010000',R:'11110100011000111110101001001010001',O:'01110100011000110001100011000101110',M:'10001110111010110101100011000110001',T:'11111001000010000100001000010000100',E:'11111100001000011110100001000011111',D:'11110100011000110001100011000111110',S:'01111100001000001110000010000111110','!':'01100011000110001100011000000001100'};
  function pixelTitle(el, text){
    const c = document.createElement('canvas'), s = document.createElement('span'), t = [...text.toUpperCase()];
    c.className = 'pxt'; c.width = t.length*6 - 1; c.height = 7; c.setAttribute('aria-hidden', 'true'); s.className = 'sr'; s.textContent = text;
    const g = c.getContext('2d');
    t.forEach((ch, n) => { const b = GLYPH[ch]; if (b) [...b].forEach((v, i) => { if (v === '1'){ g.fillStyle = i < 20 ? '#ffffff' : SKY; g.fillRect(n*6 + i % 5, Math.floor(i/5), 1, 1); } }); });
    el.replaceChildren(s, c);
  }
  // the cup, 48 x 48 pixels: the light comes from the left; seven tones of gold, a dark outline, a star, two handles and a base of bricks. "shine" is the place of the light that crosses it once
  const GOLD = ['#5b2f0c', '#8f4f12', '#c0761a', '#e6a02a', '#f8c648', '#ffe489', '#fffbe0'];
  function cupArt(c, shine){
    const g = c.getContext('2d'), S = 48, px = {}, put = (x, y, v) => { px[x + ',' + y] = v; }; g.clearRect(0, 0, S, S);
    const half = y => y < 6 ? 14 : y < 8 ? 13 : y < 22 ? 13 - Math.pow((y - 8)/14, 2.2)*4.5 : y < 28 ? 8.5 - (y - 22)*1.1 : y < 34 ? 2 : y < 36 ? 4 : 6.5;
    for (let y = 4; y < 38; y++){ const h = Math.round(half(y)); for (let x = -h; x < h; x++){ const u = (x + .5)/h; let t = 4.6 - 3.6*Math.abs(u + .35)**1.25 + (u > .78 ? .9 : 0); if (y < 6) t += .9; if (y === 6) t -= 1.6; if (y > 21 && y < 28) t -= (y - 21)*.22; if (y === 34) t += 1; if ((x + y) % 2) t += .35;
      put(24 + x, y, Math.max(0, Math.min(6, Math.round(t)))); } }
    for (const k of [-1, 1]) for (let a = 0; a < 64; a++){ const w = -1.75 + a/63*3.35, rx = 7.2, ry = 6.6, cx = k < 0 ? 11.5 : 36.5; [0, 1, 2].forEach(r => { const x = Math.round(cx + k*Math.cos(w)*(rx - r) - .5), y = Math.round(13.5 + Math.sin(w)*(ry - r)); if (!px[x + ',' + y] || r < 0) put(x, y, r === 1 ? 5 : r === 0 ? (k < 0 ? 4 : 3) : 1); }); }
    for (let y = 8; y < 21; y++) if (y !== 14) put(14 + (y > 17 ? 2 : y > 13 ? 1 : 0), y, 6);          // the bright edge on the left
    ['....#....', '....#....', '...###...', '#########', '.#######.', '..#####..', '..#####..', '.##...##.', '.#.....#.'].forEach((r, j) => [...r].forEach((v, i) => { if (v === '#'){ put(20 + i, 9 + j, 6); if (r[i + 1] !== '#') put(21 + i, 9 + j, 1); } }));
    const out = Object.keys(px).map(k => k.split(',').map(Number)); g.fillStyle = '#2b1505'; out.forEach(([x, y]) => g.fillRect(x - 1, y - 1, 3, 3));
    out.forEach(([x, y]) => { let v = px[x + ',' + y]; const d = shine === undefined ? 9 : Math.abs(x + y*.6 - shine); if (d < 2.5) v = 6; else if (d < 4.5) v = Math.min(6, v + 2); g.fillStyle = GOLD[v]; g.fillRect(x, y, 1, 1); });
    [[13, 38, 22, 3], [10, 41, 28, 6]].forEach(([x, y, w, h], n) => { g.fillStyle = INK; g.fillRect(x - 1, y, w + 2, h + 1); g.fillStyle = BLUE; g.fillRect(x, y, w, h); g.fillStyle = SKY; g.fillRect(x, y, w, 1); g.fillStyle = shade(BLUE, -.45); g.fillRect(x, y + h - 1, w, 1); g.fillRect(x + w - 1, y + 1, 1, h - 1); if (n){ for (let i = x + 6; i < x + w - 2; i += 7) g.fillRect(i, y + 1, 1, h - 2); } });
    g.fillStyle = GOLD[1]; g.fillRect(18, 42, 12, 4); g.fillStyle = GOLD[4]; g.fillRect(18, 42, 12, 3); g.fillStyle = GOLD[6]; g.fillRect(18, 42, 11, 1); g.fillStyle = GOLD[0]; [20, 22, 23, 25, 27].forEach(x => g.fillRect(x, 43, 1, 1));
  }
  // the celebration, once, about 2.5 s: the cup rises, the light crosses it, eight pixel stars fly out and the confetti falls. Then everything stands still. Nothing of it with "reduce motion"
  function celebrate(){
    const c = $g('#pmCup'), box = $g('.pmboard'), n = Math.max(2, Math.floor(box.clientWidth*.5/48)); c.style.width = 48*n + 'px'; $g('#pmTrophy').style.setProperty('--n', n); cupArt(c); if (reduce) return;
    confetti(); let t0 = 0, was = -1; const go = t => { if ($g('#pmTrophy').hidden) return; t0 = t0 || t; const k = (t - t0 - 800)/700, s = Math.floor(k*24); if (k >= 1) { cupArt(c); return; } if (k > 0 && s !== was){ was = s; cupArt(c, -8 + s*4); } requestAnimationFrame(go); }; requestAnimationFrame(go);
  }
  let walk = () => {};
  function drawArt(c){
    if (c.dataset.art === 'walk') return walk();
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height);
    if (c.dataset.art === 'card') return scene(g);
    const y = 8;
    for (let i = 0; i < 3; i++) brick(g, i*P, y, SKY, true);
    head(g, 3*P, y, {x:1, y:0}, 'happy', '👑', 0);
  }

  // squares per second: phone 4 to 6.8, desktop 5.3 to 8.1; it depends only on how many things were eaten. The first level is as slow as it can be
  function speed(){ const k = Math.min(1, (before(level) + eaten)/(TOTAL - 1)), f = (k < .2 ? 1.8 : 1.8 + (k - .2)/.8)*k; return PH ? 4 + f : 5.3 + f; }
  function freeCells(used){ const out = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!used.has(key(x,y))) out.push({x,y}); return out; }
  function reachable(to, blocked){
    const h = snake[0], q = [h], seen = new Set([key(h.x, h.y)]);
    while (q.length){ const p = q.shift(); if (p.x === to.x && p.y === to.y) return true;
      for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const x = wrap(p.x + dx), y = wrap(p.y + dy), k = key(x,y); if (seen.has(k) || blocked.has(k)) continue; seen.add(k); q.push({x,y}); } }
    return false;
  }
  const walls = () => slider ? blocks.concat(slider.track) : blocks;   // for the food, the whole track counts as blocked
  const nearBlock = p => walls().some(b => { const dx = Math.abs(b.x - p.x), dy = Math.abs(b.y - p.y); return Math.min(dx, N - dx) <= 1 && Math.min(dy, N - dy) <= 1; });
  const corner = p => (p.x === 0 || p.x === N - 1) && (p.y === 0 || p.y === N - 1);
  function placeFood(){   // never on the snake or a block, never next to a block or in a corner, always reachable
    const used = new Set(snake.map(p => key(p.x,p.y)).concat(walls().map(b => key(b.x,b.y))));
    const blocked = new Set(snake.slice(0, -1).map(p => key(p.x,p.y)).concat(walls().map(b => key(b.x,b.y))));
    const h = snake[0], ok = freeCells(used).filter(p => !nearBlock(p) && !corner(p));
    let c = ok.filter(p => { const dx = Math.abs(p.x - h.x), dy = Math.abs(p.y - h.y); return Math.min(dx, N - dx) + Math.min(dy, N - dy) >= 3 && reachable(p, blocked); });
    if (!c.length) c = ok.filter(p => reachable(p, blocked));
    if (!c.length) c = ok;
    food = c.length ? {...rnd(c), e: FOOD[Math.min(TOTAL - 1, before(level) + eaten)]} : null;
  }
  function ahead(p){   // within 4 squares in front of the head, through the walls
    const h = snake[0];
    for (let i = 1; i <= 4; i++) if (wrap(h.x + dir.x*i) === p.x && wrap(h.y + dir.y*i) === p.y) return true;
    return false;
  }
  // the sliding block of the last two levels: 5 squares in a row or a column, away from the head. It turns back at the ends or before the snake, and never enters the 2 squares in front of the head
  const slideAt = () => slider.track[slider.i];
  function placeSlider(){
    slider = null; if (!LEVELS[level].slide) return;
    const h = snake[0], used = new Set(snake.map(p => key(p.x,p.y))), out = [], far = (a, b) => Math.min(Math.abs(a - b), N - Math.abs(a - b));
    for (let a = 1; a < N - 5; a++) for (let b = 1; b < N - 1; b++) for (const v of [0, 1]){
      const track = [0,1,2,3,4].map(i => v ? {x: b, y: a + i} : {x: a + i, y: b});
      if (track.every(p => !used.has(key(p.x,p.y)) && !ahead(p) && far(p.x, h.x) + far(p.y, h.y) >= 4)) out.push(track);
    }
    if (out.length) slider = {track: rnd(out), i: 2, d: 1};
  }
  function slide(){
    if (!slider || ++steps % LEVELS[level].slide) return;
    const free = i => { const p = slider.track[i], h = snake[0]; return p && !snake.some(s => s.x === p.x && s.y === p.y) && ![1, 2].some(k => [dir, ...queue].some(q => wrap(h.x + q.x*k) === p.x && wrap(h.y + q.y*k) === p.y)); };
    if (!free(slider.i + slider.d)) { slider.d = -slider.d; if (!free(slider.i + slider.d)) return; }
    slider.i += slider.d;
  }
  function placeBlocks(){
    blocks = []; placeSlider();
    const h = snake[0], used = new Set(snake.map(p => key(p.x,p.y)));
    if (food) used.add(key(food.x, food.y));
    if (slider) slider.track.forEach(p => used.add(key(p.x, p.y)));
    for (let t = 0; t < 80 && blocks.length < LEVELS[level].blocks; t++){
      const c = freeCells(used).filter(p => { const dx = Math.abs(p.x - h.x), dy = Math.abs(p.y - h.y); return !ahead(p) && Math.min(dx, N - dx) + Math.min(dy, N - dy) >= 3 && !walls().some(b => Math.abs(b.x - p.x) <= 1 && Math.abs(b.y - p.y) <= 1); });
      if (!c.length) break;
      const p = rnd(c); blocks.push(p); used.add(key(p.x, p.y));
    }
  }
  function placeSnake(len){ const c = Math.floor(N/2); snake = []; for (let i = 0; i < len; i++) snake.push({x: wrap(c - i), y: c}); dir = {x:1, y:0}; nextDir = dir; queue = []; }
  function setDevice(){ PH = isPhone(); dlg.classList.toggle('ph', PH); }

  function begin(lv, retry){
    setDevice();
    if (!retry) lives = LIVES;
    if (lv === 0) levelLen = [START, START, START, START];
    level = lv; eaten = 0; ended = false; won = false; paused = false; parts = []; endCause = '';
    dlg.classList.remove('dead'); $g('#pmTrophy').hidden = true; clearConfetti(); message('');
    grow = 0; placeSnake(levelLen[lv]); food = null; placeBlocks(); placeFood();
    show('play'); hud(); setPauseText();
    tick = 1000/speed(); acc = 0; last = performance.now();
    clearTimeout(cdTimer); counting = reduce || retry ? 0 : 3; running = !counting;
    if (counting) countdown(); else { if (retry && !reduce) message(T('Go!', 'Via!'), '', true, 400); } if (!counting) say(T(`Go! ${lvName(level)}.`, `Via! ${lvName(level)}.`));
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    cv.focus({preventScroll: true});
  }
  function countdown(next){
    if (!next) say(T('Get ready', 'Preparati'));
    const stepC = () => { if (!dlg.open || ended) return;
      if (counting > 0){ message(String(counting), '', true, 550); counting--; cdTimer = setTimeout(stepC, 600); }
      else { message(T('Go!', 'Via!'), '', true, 400); say(T(`Go! ${lvName(level)}.`, `Via! ${lvName(level)}.`)); cdTimer = setTimeout(() => { if (!dlg.open || ended) return; message(''); running = true; last = performance.now(); acc = 0; }, 400); } };
    stepC();
  }
  function message(a, b, big, ms){
    const m = $g('#pmMsg'); clearTimeout(msgTimer);
    if (!a){ m.hidden = true; return; }
    m.className = 'pmmsg' + (big ? ' big' : ''); m.textContent = a;
    if (b){ const s = document.createElement('span'); s.textContent = b; m.appendChild(s); }
    m.hidden = false; msgTimer = setTimeout(() => { m.hidden = true; }, ms || 1800);
  }
  function burst(x, y, n){ if (reduce) return; for (let i = 0; i < n; i++){ const a = Math.random()*Math.PI*2, v = 0.6 + Math.random()*1.2; parts.push({x: x*P + 8, y: y*P + 8, vx: Math.cos(a)*v, vy: Math.sin(a)*v, life: 1}); } }

  function step(){
    if (queue.length) nextDir = queue.shift();
    dir = nextDir;
    const h = {x: wrap(snake[0].x + dir.x), y: wrap(snake[0].y + dir.y)};   // walls let you through
    const willEat = food && h.x === food.x && h.y === food.y;
    const bodyHit = snake.some((p,i) => (willEat || grow || i < snake.length - 1) && p.x === h.x && p.y === h.y);
    const blockHit = blocks.some(b => b.x === h.x && b.y === h.y) || slider && slideAt().x === h.x && slideAt().y === h.y;
    if (bodyHit || blockHit) return crash(bodyHit ? 'tail' : 'block');
    snake.unshift(h);
    if (!willEat){ if (grow) grow--; else snake.pop(); slide(); return; }
    grow += (LEVELS[level].grow || 1) - 1;
    eaten++; happyT = performance.now(); burst(food.x, food.y, 12);
    if (eaten >= LEVELS[level].eat){
      if (level === LEVELS.length - 1) return win();
      level++; eaten = 0; levelLen[level] = snake.length;
      food = null; placeBlocks(); placeFood();
      // the snake stops while the message covers the board, so the player can look at the new blocks before it moves again
      running = false;
      message(T('Promoted! Same salary.', 'Promosso! Stesso stipendio.'), T('More meetings for you!', 'Più riunioni per te!'), false, HOLD);
      clearTimeout(cdTimer); cdTimer = setTimeout(() => { if (!dlg.open || ended) return; counting = reduce ? 0 : 2; countdown(true); }, HOLD);
      say(T(`Promoted! Same salary. ${lvName(level)}. More meetings for you!`, `Promosso! Stesso stipendio. ${lvName(level)}. Più riunioni per te!`));
    } else { placeFood(); say(T(`Yum! ${done()} of ${TOTAL}.`, `Gnam! ${done()} su ${TOTAL}.`)); }
    hud(); tick = 1000/speed();
  }
  function crash(cause){
    running = false; ended = true; won = false; endCause = cause; lives--; deadT = performance.now(); queue = [];
    if (!reduce){ dlg.classList.remove('dead'); void dlg.offsetWidth; dlg.classList.add('dead'); }
    message(''); show('end'); endTexts(); hud();
    say($g('#pmEndTitle').textContent + ' ' + $g('#pmEndText').textContent);
    $g('#pmAgain').focus({preventScroll: true});
  }
  function win(){
    running = false; ended = true; won = true; endCause = 'win'; food = null; queue = [];
    message(''); show('end'); endTexts(); hud();
    $g('#pmTrophy').hidden = false;
    celebrate();
    say($g('#pmEndTitle').textContent);
    $g('#pmAgain').focus({preventScroll: true});
  }
  function endTexts(){
    if (!ended) return;
    $g('#pmEndTitle').textContent = won ? T("You made it! You're the boss of data!", "Ce l'hai fatta! I dati sono tuoi!") : lives ? T('Oops! Coffee break?', 'Ops! Pausa caffè?') : T('Game over', 'Partita finita');
    $g('#pmEndText').textContent = won ? '' : (endCause === 'tail' ? T('You ate yourself.', 'Ti sei morso.') : T('You hit a striped block.', 'Hai preso un blocco a strisce.')) + ' ' + (!lives ? T('No lives left: back to the first level.', 'Vite finite: si riparte dal primo livello.') : lives === 1 ? T('1 life left. Same level, new try.', '1 vita rimasta. Stesso livello, nuovo tentativo.') : T(`${lives} lives left. Same level, new try.`, `${lives} vite rimaste. Stesso livello, nuovo tentativo.`));
    $g('#pmEndText').hidden = won;
    $g('#pmAgain').textContent = won ? T('Play again', 'Gioca ancora') : lives ? T('Try again', 'Riprova') : T('Start again', 'Ricomincia');
    $g('#pmRoad').hidden = !won;
  }
  function show(which){
    dlg.dataset.mode = which;
    ['intro','end'].forEach(k => { $g('#pm-' + k).hidden = k !== which; });
    $g('#pmCtl').hidden = which !== 'play';
    $g('#pmPause').hidden = which !== 'play';
  }
  function hud(){
    const lv = $g('#pmLevel'); lv.textContent = ''; const im = new Image(); im.alt = ''; im.src = spriteURL(won ? '👑' : LEVELS[level].hat, 16); const hp = document.createElement('span'); hp.className = 'pmlives'; hp.setAttribute('role', 'img'); hp.setAttribute('aria-label', T(`${lives} of ${LIVES} lives`, `${lives} vite su ${LIVES}`)); hp.textContent = '♥'.repeat(lives) + '♡'.repeat(LIVES - lives); lv.append(im, ' ' + lvName(level), hp);
    const n = done(), dots = $g('#pmDots'); dots.textContent = '';
    for (let i = 0; i < TOTAL - 1; i++){ const d = document.createElement('i'); if (i < n) d.className = 'on'; dots.appendChild(d); }
    const cup = new Image(); cup.alt = ''; cup.src = spriteURL('🏆', 16); if (won) cup.className = 'on'; dots.appendChild(cup);
    dots.setAttribute('aria-label', T(`${n} of ${TOTAL} eaten`, `${n} su ${TOTAL} mangiati`));
    cv.setAttribute('aria-label', T(`Game board. ${lvName(level)}, ${n} of ${TOTAL}.`, `Campo di gioco. ${lvName(level)}, ${n} su ${TOTAL}.`));
  }
  function setPauseText(){ $g('#pmPause').textContent = paused ? T('Resume', 'Riprendi') : T('Pause', 'Pausa'); }
  function togglePause(){ if (!running || ended) return; paused = !paused; setPauseText(); say(paused ? T('Paused', 'In pausa') : T('Playing', 'In gioco')); last = performance.now(); }

  function loop(now){
    raf = requestAnimationFrame(loop);
    const dt = Math.min(now - last, 100);
    if (running && !paused){ acc += dt; while (acc >= tick && running){ acc -= tick; step(); } }
    last = now;
    draw(now);
  }

  // drawing: 176 x 176 pixels, enlarged by the browser without smoothing; the snake moves square by square
  function draw(now){
    now = now || performance.now();
    if (cv.width !== N*P) cv.width = cv.height = N*P;
    const g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false;
    g.fillStyle = BOARD; g.fillRect(0, 0, N*P, N*P);
    g.fillStyle = 'rgba(225,240,247,.06)';
    for (let i = 1; i < N; i++){ g.fillRect(i*P, 0, 1, N*P); g.fillRect(0, i*P, N*P, 1); }
    if (!snake) return;
    blocks.forEach(b => stripedBlock(g, b.x*P, b.y*P));
    if (slider){   // the track is marked before anything moves on it
      const [a, z] = [slider.track[0], slider.track[4]]; g.fillStyle = 'rgba(127,178,245,.16)'; g.fillRect(a.x*P + 1, a.y*P + 1, (z.x - a.x + 1)*P - 1, (z.y - a.y + 1)*P - 1);
      g.fillStyle = SKY; slider.track.forEach(p => g.fillRect(p.x*P + 7, p.y*P + 7, 2, 2));
      const p = slideAt(), v = a.x === z.x; stripedBlock(g, p.x*P, p.y*P); g.fillStyle = INK; g.fillRect(p.x*P + 3, p.y*P + 3, 10, 10); g.fillStyle = ICE;
      ['...##...', '..####..', '.######.', '........', '........', '.######.', '..####..', '...##...'].forEach((r, y) => [...r].forEach((s, x) => { if (s === '#') g.fillRect(p.x*P + 4 + (v ? x : y), p.y*P + 4 + (v ? y : x), 1, 1); }));
    }
    if (food && !ended){ g.fillStyle = 'rgba(127,178,245,.2)'; g.fillRect(food.x*P, food.y*P, P, P); g.drawImage(outlined(food.e), food.x*P + 8 - 11, food.y*P + 8 - 11); }
    for (let i = snake.length - 1; i >= 1; i--) brick(g, snake[i].x*P, snake[i].y*P, SKY, true);
    const mood = ended && !won ? 'dizzy' : now - happyT < 450 ? 'happy' : '';
    head(g, snake[0].x*P, snake[0].y*P, dir, mood, won ? '👑' : LEVELS[level].hat, now);
    parts = parts.filter(p => p.life > 0);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.life -= 0.04; g.fillStyle = ICE; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); });
    if (mood === 'dizzy' && !reduce){ const a = Math.max(0, 0.3 - (now - deadT)/1200); if (a > 0){ g.fillStyle = `rgba(224,57,62,${a})`; g.fillRect(0, 0, N*P, N*P); } }
  }
  function confetti(){
    const box = $g('.pmboard');
    for (let i = 0; i < 50; i++){ const d = document.createElement('i'); d.className = 'cf'; d.style.left = Math.random()*100 + '%'; d.style.background = [SKY, '#f7a23b', ICE][i%3]; d.style.animationDelay = (Math.random()*0.6) + 's'; d.style.animationDuration = (1.4 + Math.random()*0.9) + 's'; box.appendChild(d); }
    setTimeout(clearConfetti, 3200);
  }
  function clearConfetti(){ dlg.querySelectorAll('.cf').forEach(e => e.remove()); }

  // controls: keys, the big arrows, and swipes anywhere on the screen (two quick swipes both count)
  const DIRS = {ArrowUp:{x:0,y:-1}, ArrowDown:{x:0,y:1}, ArrowLeft:{x:-1,y:0}, ArrowRight:{x:1,y:0}, w:{x:0,y:-1}, s:{x:0,y:1}, a:{x:-1,y:0}, d:{x:1,y:0}};
  function turn(d){ if (ended || paused || !d || !snake) return; const l = queue.length ? queue[queue.length-1] : nextDir; if ((d.x === -l.x && d.y === -l.y) || (d.x === l.x && d.y === l.y)) return; if (queue.length < 2) queue.push(d); }
  dlg.addEventListener('keydown', e => {
    if (dlg.dataset.mode === 'play'){
      const d = DIRS[e.key] || DIRS[e.key.toLowerCase()];
      if (d){ e.preventDefault(); turn(d); return; }
      if (e.key.toLowerCase() === 'p' || (e.key === ' ' && e.target.tagName !== 'BUTTON')){ e.preventDefault(); togglePause(); }
    } else if (dlg.dataset.mode === 'end' && (e.key === ' ' || e.key === 'Enter') && e.target.tagName !== 'BUTTON'){ e.preventDefault(); again(); }
  });
  let tx = null, ty = null;
  const playing = () => dlg.open && dlg.dataset.mode === 'play';
  document.addEventListener('touchstart', e => { if (!playing() || e.target.closest && e.target.closest('button')) { tx = null; return; } const t = e.touches[0]; tx = t.clientX; ty = t.clientY; }, {passive: true});
  document.addEventListener('touchmove', e => {
    if (!playing()) return;
    if (e.touches.length > 1 && zoomed()){ tx = null; return; }   // already zoomed in: let two fingers zoom out again
    e.preventDefault();
    if (tx === null) return; const t = e.touches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
    turn(Math.abs(dx) > Math.abs(dy) ? {x: Math.sign(dx), y: 0} : {x: 0, y: Math.sign(dy)}); tx = t.clientX; ty = t.clientY;
  }, {passive: false});
  document.addEventListener('touchend', () => { tx = null; });
  const pad = $g('#pmPad');
  pad.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-d]'); if (b){ e.preventDefault(); b.classList.add('down'); turn(DIRS[b.dataset.d]); } });
  const zoomed = () => !!window.visualViewport && visualViewport.scale > 1.01;
  // no zoom while playing. iPhones do not follow one single rule, so there are several:
  // 1. the start and end of a tap are cancelled everywhere except on Pause and Close, which need their click
  ['touchstart','touchend'].forEach(t => dlg.addEventListener(t, e => { if (playing() && e.cancelable && !(t === 'touchstart' && zoomed()) && !(e.target.closest && e.target.closest('#pmPause,#pmClose'))) e.preventDefault(); }, {passive: false}));
  // 2. iOS pinch and double-tap events (two thumbs on the arrows look like a pinch); a page that is already zoomed in may still zoom out
  document.addEventListener('gesturestart', e => { if (playing() && !zoomed()) e.preventDefault(); }, {passive: false});
  dlg.addEventListener('dblclick', e => e.preventDefault());
  // 3. iPhone and iPad only (GestureEvent): no page zoom while the game window is open, which also brings a zoomed page back to
  //    its normal size. Not in Chrome, which would keep the limit after the game
  const vp = 'GestureEvent' in window && document.querySelector('meta[name=viewport]'), vpText = vp ? vp.content : '';
  const lockZoom = on => { if (vp) vp.content = on ? vpText + ',maximum-scale=1,user-scalable=no' : vpText; };
  ['pointerup','pointercancel','pointerleave'].forEach(t => pad.addEventListener(t, () => pad.querySelectorAll('.down').forEach(b => b.classList.remove('down'))));
  pad.addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (b && e.detail === 0) turn(DIRS[b.dataset.d]); });
  $g('#pmPause').addEventListener('click', togglePause);
  const again = () => won || !lives ? begin(0) : begin(level, true);
  $g('#pmStart').addEventListener('click', () => begin(0));
  $g('#pmAgain').addEventListener('click', again);
  $g('#pmRoad').addEventListener('click', () => { dlg.close(); location.hash = 'plan/roadmap'; });
  $g('#pmClose').addEventListener('click', () => dlg.close());
  window.addEventListener('hashchange', () => { if (dlg.open) dlg.close(); });
  window.addEventListener('pagehide', () => { if (dlg.open) dlg.close(); });
  dlg.addEventListener('close', () => { lockZoom(false); running = false; ended = true; clearTimeout(cdTimer); cancelAnimationFrame(raf); $g('#pmTrophy').hidden = true; clearConfetti(); message(''); });
  dlg.addEventListener('click', e => { if (e.target === dlg && dlg.dataset.mode !== 'play') dlg.close(); });   // a swipe outside the window never closes the game

  // texts (English in the HTML; Italian set here, also when the language changes)
  function texts(){
    const set = (s, v) => { const el = document.querySelector(s); if (el) el.textContent = v; };
    { const el = document.querySelector('#pmTitle'); if (el) pixelTitle(el, T('Promoted!', 'Promosso!')); }
    set('#pmTag', T('Mini game', 'Minigioco')); set('#pmCardT', T('Promoted!', 'Promosso!'));
    set('#pmCardP', T('Need a break? Eat pizza. Get promoted.', 'Serve una pausa? Mangia pizza. Fatti promuovere.'));
    set('#pmCardB', T('Play', 'Gioca'));
    const card = document.querySelector('.promocard'); if (card) card.setAttribute('aria-label', T('Optional game', 'Gioco facoltativo'));
    set('#pmLead', T('Eat, grow, get promoted!', 'Mangia, cresci, fatti promuovere!'));
    set('#pmStart', T('Start', 'Inizia'));
    set('#pmRoad', T('See my real roadmap', 'Guarda la mia roadmap reale'));
    set('#pmHint', isPhone() ? T('Swipe or tap the arrows. Walls let you through.', 'Scorri o tocca le frecce. I bordi si attraversano.') : T('Arrow keys or W A S D, P to pause. Walls let you through.', 'Frecce o W A S D, P per la pausa. I bordi si attraversano.'));
    $g('#pmClose').setAttribute('aria-label', T('Close the game', 'Chiudi il gioco'));
    [['ArrowUp','Up','Su'],['ArrowLeft','Left','Sinistra'],['ArrowDown','Down','Giù'],['ArrowRight','Right','Destra']].forEach(([d,en,it]) => $g(`#pmPad [data-d=${d}]`).setAttribute('aria-label', T(en, it)));
    setPauseText(); endTexts(); if (snake) hud();
  }
  texts();
  const arts = () => document.querySelectorAll('canvas.pmart').forEach(drawArt);
  // the card on the first page: one scene from the Play button to the pizza, and one snake. Each time the card comes into view, the snake walks right once, climbs the stairs and stops before the pizza; when the card has left the screen it stands beside Play again. Without movement it stands on the stairs
  { const c = document.querySelector('.promocard .pmart'), END = 63;   // END: where the head stops, in the pixels of the town
    if (c){
      let at = 1, run = 0, ready = true, was = '';
      walk = () => { const w = Math.max(88, Math.floor(c.clientWidth)), x = Math.round(115 - w + (END - 115 + w)*at); if (was === w + ' ' + x) return; was = w + ' ' + x; if (c.width !== w) c.width = w;
        const g = c.getContext('2d'), o = w - 88; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, 40); g.fillStyle = SKY; g.fillRect(0, 38, w, 2); g.translate(o, 0); scene(g, x); };
      if (!reduce && 'IntersectionObserver' in window){
        at = 0;
        new IntersectionObserver(x => { const r = x[x.length - 1];
          if (!r.isIntersecting) { ready = true; run++; at = 0; walk(); return; }
          if (!ready || r.intersectionRatio < .9) return;
          ready = false; const me = ++run; let t0 = 0;
          const go = t => { if (me !== run) return; t0 = t0 || t; const k = Math.max(0, Math.min(1, (t - t0 - 300)/(innerWidth > 1000 ? 4200 : 3000))); at = k < .12 ? k*k/.2112 : k > .88 ? 1 - (1 - k)*(1 - k)/.2112 : (k - .06)/.88; walk(); if (k < 1) requestAnimationFrame(go); };
          requestAnimationFrame(go); }, {threshold: [0, .9]}).observe(c.parentNode);
      }
      addEventListener('resize', walk);
    } }
  arts(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(arts);
  cupArt($g('#pmCup'));
  new MutationObserver(texts).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  document.querySelectorAll('[data-open-promo]').forEach(b => b.addEventListener('click', () => {
    setDevice(); texts(); snake = null; ended = false; won = false; level = 0; show('intro'); $g('#pmTrophy').hidden = true; message('');
    lockZoom(true);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    draw(); setTimeout(() => $g('#pmStart').focus(), 30);
  }));
})();

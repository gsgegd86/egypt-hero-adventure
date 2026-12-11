// محرك اللعبة + الشاشات. Engine + UI screens. Uses data.js, levels.js, art.js.
const TS = 32, VH = 448; let VW = 800, OX = 0;
function createGame(canvas, opts) {
  opts = opts || {};
  const ctx = canvas.getContext('2d');
  function resize() { // wide phones: widen the view so the game fills the whole screen
    const asp = Math.max(1.6, Math.min(2.4, (opts.aspect || (window.innerWidth / Math.max(1, window.innerHeight)))));
    VW = Math.round(VH * asp / 2) * 2; OX = Math.round((VW - 800) / 2); canvas.width = VW; canvas.height = VH;
  }
  resize(); if (!opts.aspect) addEventListener('resize', resize);
  const keys = {left:false,right:false,jump:false,attack:false}, prevK = {jump:false,attack:false};
  // ---- save data ----
  let save = {coins:0, chars:['saif'], weapons:['stick'], looks:{}, owned:[], ch:'saif', wp:'stick', unlocked:{}, keymap:JSON.parse(JSON.stringify(DEFAULT_KEYS)), swap:false, size:1};
  try { const s = JSON.parse(localStorage.getItem('hero_save2')||'null'); if (s) save = Object.assign(save, s); } catch(e){}
  const persist = () => { try { localStorage.setItem('hero_save2', JSON.stringify(save)); } catch(e){} };
  const unl = id => save.unlocked[id] || 1;
  let vol = (save.vol === undefined ? 1 : Math.max(0, Math.min(3, save.vol|0)));
  const VOL_STEPS = ['كتم', 'هادي', 'عادي', 'عالي'], VOL_K = [0, 0.45, 0.8, 1];
  const volK = () => VOL_K[vol] || 0;
  let soundOn0 = save.sound !== false;
  let screen = 'menu', ci = 0, li = 0, grid, W, player, enemies, boss, shots, bossShots, particles = [], flames = [], rocks = [], bossMaxHp = 0;
  let state = 'play', stateT = 0, t = 0, cam = 0, hint = 0, runCoins = 0, btns = [], toast = '', toastT = 0, capture = null;
  // offline / install state, set from index.html
  const net = {online: !(typeof navigator !== 'undefined' && navigator.onLine === false), install:false};
  const chap = () => CHAPTERS[ci], lvl = () => CHAPTERS[ci].levels[li];
  const curCh = () => CHARACTERS.find(c => c.id === save.ch) || CHARACTERS[0];
  const curWp = () => WEAPONS.find(w => w.id === save.wp) || WEAPONS[0];
  function beep(f, d, type, v) {
    if (opts.silent) return;
    try { if (!beep.a) beep.a = new (window.AudioContext||window.webkitAudioContext)();
      const o = beep.a.createOscillator(), g = beep.a.createGain(); o.type = type||'square'; o.frequency.value = f; g.gain.value = Math.max(0, Math.min(0.09, (v||0.04) * volK()));
      o.connect(g); g.connect(beep.a.destination); o.start(); g.gain.exponentialRampToValueAtTime(0.0001, beep.a.currentTime+d); o.stop(beep.a.currentTime+d); } catch(e){}
  }
  const amb = {}; let soundOn = save.sound !== false;
  function ambience() {
    if (opts.silent || typeof Audio === 'undefined') return;
    const want = screen === 'play' ? (SCENE_SOUNDS[lvl().theme] || {}) : (screen === 'menu' || screen === 'levels' ? {birds:.25, crowd:.1} : {});
    for (const k of ['birds','water','traffic','crowd']) {
      let a = amb[k]; const v = soundOn ? Math.min(0.45, (want[k] || 0) * volK()) : 0;
      if (!a) { if (!v) continue; a = amb[k] = new Audio('a_'+k+'.ogg'); a.loop = true; a.volume = 0; }
      a.volume += (v - a.volume) * 0.05; if (Math.abs(v - a.volume) < 0.01) a.volume = v;
      if (v > 0 && a.paused) a.play().catch(() => {}); else if (v === 0 && a.volume === 0 && !a.paused) a.pause();
    }
  }
  function say(s) { toast = s; toastT = 100; }
  function go(s) { screen = s; applyCtl(); }
  function applyCtl() {
    const ctl = document.getElementById('ctl'); if (!ctl) return;
    ctl.style.display = screen === 'play' ? 'block' : 'none';
    ctl.className = (save.swap ? 'swap ' : '') + 's' + save.size;
  }
  function loadLevel(c, l) {
    ci = c; li = l; const L = lvl();
    grid = L.rows.map(r => r.split('')); W = grid[0].length; enemies = []; shots = []; bossShots = []; particles = []; flames = []; rocks = []; boss = null; runCoins = 0;
    for (let y = 0; y < grid.length; y++) for (let x = 0; x < W; x++) {
      const ch = grid[y][x];
      if (ch === 'S') { player = {x:x*TS+5,y:y*TS+2,w:22,h:30,vx:0,vy:0,on:false,face:1,coy:0,buf:0,inv:0,hp:3,cd:0,atk:0,sq:0}; grid[y][x] = ' '; }
      else if (ch === 'e') { enemies.push({x:x*TS+3,y:y*TS+8,w:26,h:24,vx:-0.9,vy:0,alive:true,sq:0,kind:(chap().enemyBase||0)+li}); grid[y][x] = ' '; }
      else if (ch === 'M') { boss = mkBoss(x, y); grid[y][x] = ' '; }
      else if (ch === 'V') { rocks.push({tx:x, ty:y, y:y*TS, vy:0, st:'idle', timer:0}); }
    }
    if (!boss) boss = stageBoss();
    bossMaxHp = boss.max;
    cam = 0; hint = 300; state = 'play'; stateT = 0; go('play');
  }
  function mkBoss(tx, ty) {
    const L = lvl(), lvls = chap().levels.length;
    const hp = Math.max(L.bossHp || 0, Math.round(11 + ci*4 + li*4 + (L.boss ? 4 : 0)));
    const spd = 1 + ci*0.05 + li*0.03 + (L.boss ? 0.05 : 0);
    const kind = (li === lvls-1) ? (chap().bossKind || 0) : (((chap().bossKind || 0) + li) % 10);
    const nm = (li === lvls-1 && chap().bossName) ? chap().bossName : 'حارس ' + L.name.split(':')[0];
    return {x: tx*TS, y: (ty+1)*TS - 72, w: 84, h: 72, vx: -1, vy: 0, hp, max: hp, hurt: 0, face: -1, jt: 200, st: 110, on: false, enraged: false, dead: false, dt: 0, spd, kind, name: nm};
  }
  function stageBoss() {
    let fx = -1, fy = 11;
    for (let y = 0; y < grid.length; y++) for (let x = 0; x < W; x++) if (grid[y][x] === 'F') { fx = x; fy = y; }
    if (fx < 0) { fx = W - 4; fy = 11; }
    const x0 = Math.max(4, fx - 13);
    for (let x = x0; x < fx; x++) {
      for (let yy = fy + 1; yy < Math.min(grid.length, fy + 3); yy++) grid[yy][x] = '#';
      for (let yy = Math.max(0, fy - 3); yy < fy; yy++) if ('!xV^ceB?U'.indexOf(grid[yy][x]) >= 0) grid[yy][x] = ' ';
    }
    enemies = enemies.filter(e => e.x < x0*TS || e.x > fx*TS);
    rocks = rocks.filter(r => r.tx < x0 || r.tx > fx);
    return mkBoss(fx - 8, fy);
  }
  const tile = (tx, ty) => tx < 0 || tx >= W ? '#' : (ty < 0 || ty >= grid.length ? ' ' : grid[ty][tx]);
  const solid = c => c === '#' || c === 'B' || c === '?' || c === 'U' || c === 'C' || c === 'R';
  function hitsSolid(o) {
    const x0 = Math.floor(o.x/TS), x1 = Math.floor((o.x+o.w-0.01)/TS), y0 = Math.floor(o.y/TS), y1 = Math.floor((o.y+o.h-0.01)/TS);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (solid(tile(x,y))) return {x,y};
    return null;
  }
  function moveX(o, dx) { o.x += dx; const h = hitsSolid(o); if (h) { o.x = dx > 0 ? h.x*TS - o.w : (h.x+1)*TS; return true; } return false; }
  function moveY(o, dy, isP) {
    o.y += dy; const h = hitsSolid(o);
    if (h) {
      if (dy > 0) { o.y = h.y*TS - o.h; o.vy = 0; o.on = true; }
      else { o.y = (h.y+1)*TS; o.vy = 0;
        if (isP) { if (tile(h.x,h.y) === '?') { grid[h.y][h.x] = 'U'; gainCoin(h.x*TS+16, h.y*TS, 1); beep(900,0.15); } else beep(150,0.05); } }
      return true;
    }
    return false;
  }
  function gainCoin(x, y, n) { runCoins += n; save.coins += n; pop(x, y, '#ffd400', 5); }
  function pop(x, y, col, n) { for (let i = 0; i < n; i++) particles.push({x,y,vx:(Math.random()-.5)*4,vy:-Math.random()*4-1,l:30,c:col}); }
  const overlap = (a, b) => a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
  function hurt(dir) {
    if (state !== 'play' || player.inv > 0) return;
    player.hp--; player.inv = 90; (window.__hlog = window.__hlog || []).push(Math.round(player.x/32)+','+Math.round(player.y/32)); beep(160,0.25,'sawtooth',0.06); pop(player.x+11,player.y+15,'#ff5a5a',10);
    if (player.hp <= 0) { state = 'dead'; stateT = 0; persist(); }
    else { player.vy = -6; player.vx = -dir * 4; }
  }
  function attack() {
    const p = player, w = curWp(); if (p.cd > 0) return; p.cd = w.cd; p.atk = 10;
    if (w.kind === 'flame') {
      flames.push({x: p.x + (p.face > 0 ? p.w - 2 : -2), y: p.y + 14, len: w.range, dir: p.face, l: 12});
      beep(480, 0.05, 'sawtooth', 0.035);
      const hb = {x: p.face > 0 ? p.x + p.w - 6 : p.x - w.range, y: p.y - 6, w: w.range, h: p.h + 12};
      for (const e of enemies) if (e.alive && overlap(hb, e)) killEnemy(e);
      if (boss && !boss.dead && overlap(hb, boss)) hitBoss(w.dmg);
    } else if (w.kind === 'ranged') {
      shots.push({x:p.x+11,y:p.y+14,vx:p.face*w.speed,w:10,h:10,dmg:w.dmg,col:w.col,l:70,wref:w,pierce:w.pierce||0,splash:w.splash||0,big:!!w.big});
      beep(w.fire ? 620 : 700, 0.08, 'triangle');
    }
    else {
      beep(350,0.08,'sawtooth');
      const hb = {x: p.face > 0 ? p.x+p.w : p.x - w.range, y: p.y-6, w: w.range, h: p.h+8};
      for (const e of enemies) if (e.alive && overlap(hb, e)) killEnemy(e);
      if (boss && !boss.dead && overlap(hb, boss)) hitBoss(w.dmg);
    }
  }
  function killEnemy(e) { e.alive = false; pop(e.x+13,e.y+10,'#c77dff',8); gainCoin(e.x+13, e.y, 1); beep(300,0.12,'square',0.05); }
  function hitBoss(d) {
    if (boss.dead || boss.hurt > 0) return; boss.hp -= d; boss.hurt = 24; moveX(boss, (boss.x < player.x ? -1 : 1) * 22); pop(boss.x+boss.w/2, boss.y+20, '#fff', 8); beep(200,0.12,'sawtooth',0.07);
    if (boss.hp <= boss.max/2) boss.enraged = true;
    if (boss.hp <= 0) { boss.dead = true; boss.dt = 0; gainCoin(boss.x+40, boss.y, 50); pop(boss.x+40, boss.y+30, '#ffd400', 30); beep(80,0.8,'sawtooth',0.08); }
  }
  function splashDamage(s) {
    const r = s.splash || 0; if (!r) return;
    const c0 = {x: s.x - r/2, y: s.y - r/2, w: r, h: r};
    for (const e of enemies) if (e.alive && overlap(c0, e)) killEnemy(e);
    if (boss && !boss.dead && overlap(c0, boss)) hitBoss(1);
    pop(s.x, s.y, '#ffb03a', 12); beep(220, 0.12, 'sawtooth', 0.05);
  }
  function updateBoss() {
    const b = boss, p = player;
    if (b.dead) { b.dt++; return; }
    if (b.hurt > 0) b.hurt--;
    const sp = (b.enraged ? 1.9 : 1.2) * (b.spd || 1); b.face = p.x < b.x ? -1 : 1;
    b.vx = b.face * sp; if (b.x < 5*TS && b.vx < 0) b.vx = 0; if (b.x+b.w > (W-2)*TS && b.vx > 0) b.vx = 0;
    moveX(b, b.vx); b.vy = Math.min(b.vy+0.5, 12); b.on = false; moveY(b, b.vy, false);
    b.jt--; if (b.jt <= 0 && b.on) { b.vy = -13; b.jt = b.enraged ? 130 : 200; }
    b.st--; if (b.st <= 0) { b.st = b.enraged ? 75 : 120; bossShots.push({x:b.x+(b.face>0?b.w:-12),y:b.y+b.h-26,w:14,h:14,vx:b.face*(b.enraged?4.2:3.2)*(b.spd||1),l:200}); }
    if (!b.dead && player.inv >= 0 && state === 'play' && overlap(p, b)) {
      if (p.vy > 1 && p.y + p.h - p.vy <= b.y + 22) { hitBoss(2); p.vy = -10; } else hurt(Math.sign(b.x - p.x) || 1);
    }
  }
  function update() {
    t++; if (toastT > 0) toastT--; if (t % 6 === 0) ambience();
    const jd = keys.jump && !prevK.jump, ad = keys.attack && !prevK.attack; prevK.jump = keys.jump; prevK.attack = keys.attack;
    for (const p of particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.l--; }
    particles = particles.filter(p => p.l > 0);
    if (screen !== 'play') return;
    stateT++;
    if (state === 'dead') { player.vy += 0.5; player.y += player.vy*0.6; if (stateT > 70) loadLevel(ci, li); return; }
    if (state === 'win') { if (stateT > 100 || (stateT > 40 && jd)) finishLevel(); return; }
    const p = player; if (hint > 0) hint--;
    const ax = (keys.right?1:0) - (keys.left?1:0);
    if (ax) { p.vx += ax*0.45; p.face = ax; } else p.vx *= 0.8;
    if (Math.abs(p.vx) > 3.6) p.vx = 3.6*Math.sign(p.vx); if (Math.abs(p.vx) < 0.05) p.vx = 0;
    if (jd) p.buf = 6; if (p.buf > 0) p.buf--; if (p.on) p.coy = 6; else if (p.coy > 0) p.coy--;
    if (p.buf > 0 && p.coy > 0) { p.vy = -11.6; p.buf = 0; p.coy = 0; p.on = false; p.sq = -0.7; beep(500,0.12,'square',0.04); }
    if (!keys.jump && p.vy < -4) p.vy = -4;
    p.vy = Math.min(p.vy + 0.55, 13);
    if (ad) attack(); if (p.cd > 0) p.cd--; if (p.atk > 0) p.atk--; if (p.inv > 0) p.inv--;
    moveX(p, p.vx); if (p.x < 0) p.x = 0;
    const vyBefore = p.vy, wasOn = p.on; p.on = false; const prevBottom = p.y + p.h; moveY(p, p.vy, true);
    if (p.on && !wasOn) { p.sq = Math.min(1, Math.max(0.3, vyBefore/13)); for (let i = 0; i < 6; i++) particles.push({x:p.x+11,y:p.y+p.h-2,vx:(Math.random()-.5)*3,vy:-Math.random()*1.5,l:18,c:'rgba(230,220,200,.8)'}); }
    if (p.sq) p.sq *= 0.86;
    if (p.on && Math.abs(p.vx) > 3 && t % 6 === 0) particles.push({x:p.x+11,y:p.y+p.h-2,vx:-p.face*0.8,vy:-0.5,l:14,c:'rgba(230,220,200,.7)'});
    const x0 = Math.floor(p.x/TS), x1 = Math.floor((p.x+p.w)/TS), y0 = Math.floor(p.y/TS), y1 = Math.floor((p.y+p.h)/TS);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const c = tile(x,y);
      if (c === 'c') { grid[y][x] = ' '; gainCoin(x*TS+16, y*TS+16, 1); beep(1200,0.1,'triangle'); }
      else if (c === '^') { if (overlap(p, {x:x*TS+4,y:y*TS+14,w:24,h:18})) hurt(p.vx >= 0 ? 1 : -1); }
    }
    if (state === 'play') {
      for (let x = Math.max(0, x0-2); x <= Math.min(W-1, x1+2); x++) for (let y = 0; y < grid.length; y++) {
        const ch = grid[y][x];
        if (ch === '!') { if (ventOn(t, x) && overlap(p, {x:x*TS+4, y:y*TS-50, w:24, h:78})) hurt(p.x < x*TS ? 1 : -1); }
        else if (ch === 'x') { const sx2 = x*TS + 16 + sawPos(t, x); if (overlap(p, {x:sx2-13, y:y*TS+4, w:26, h:26})) hurt(p.x < sx2 ? 1 : -1); }
      }
    }
    for (const r of rocks) {
      if (r.st === 'idle') { if (state === 'play' && Math.abs(p.x + p.w/2 - (r.tx*TS+16)) < 5*TS && p.y > r.ty*TS) { r.st = 'shake'; r.timer = 24; } }
      else if (r.st === 'shake') { if (--r.timer <= 0) { r.st = 'fall'; r.vy = 1.5; } }
      else if (r.st === 'fall') {
        r.vy = Math.min(r.vy + 0.65, 13); r.y += r.vy;
        if (state === 'play' && overlap(p, {x:r.tx*TS+4, y:r.y+3, w:24, h:26})) hurt(p.x < r.tx*TS+16 ? 1 : -1);
        if (solid(tile(r.tx, Math.floor((r.y + 30)/TS))) || r.y > grid.length*TS) { r.st = 'gone'; r.timer = 200; pop(r.tx*TS+16, r.y+16, '#b0a898', 10); beep(120, 0.15, 'square', 0.05); }
      } else if (r.st === 'gone') { if (--r.timer <= 0) { r.st = 'idle'; r.y = r.ty*TS; r.vy = 0; } }
    }
    if (state === 'play' && (!boss || boss.dead)) for (let x = x0; x <= x1; x++) for (let y = 0; y < grid.length; y++) if (grid[y][x] === 'F') { state = 'win'; stateT = 0; gainCoin(x*TS, y*TS, 20); beep(1000,0.4,'triangle'); pop(x*TS+16,y*TS,'#7dff7d',20); }
    if (p.y > grid.length*TS + 40 && state === 'play') { (window.__hlog = window.__hlog || []).push('fall@'+Math.round(p.x/32)); p.hp = 0; state = 'dead'; stateT = 0; persist(); beep(120,0.5,'sawtooth',0.07); }
    for (const e of enemies) {
      if (!e.alive) { e.sq++; continue; }
      e.vy = Math.min(e.vy+0.5, 12); const dir = Math.sign(e.vx);
      if (moveX(e, e.vx)) e.vx = -e.vx; e.on = false; moveY(e, e.vy, false);
      if (e.on) { const ax2 = dir > 0 ? Math.floor((e.x+e.w+1)/TS) : Math.floor((e.x-1)/TS); if (!solid(tile(ax2, Math.floor((e.y+e.h+1)/TS)))) e.vx = -e.vx; }
      if (e.y > grid.length*TS + 40) e.alive = false;
      if (state === 'play' && overlap(p, e)) {
        if (p.vy > 0 && prevBottom <= e.y + 14) { killEnemy(e); p.vy = keys.jump ? -10 : -7; } else hurt(Math.sign(e.x - p.x) || 1);
      }
    }
    for (const s of shots) { s.x += s.vx; s.l--;
      if (solid(tile(Math.floor(s.x/TS), Math.floor(s.y/TS)))) { if (s.splash) splashDamage(s); s.l = 0; }
      for (const e of enemies) if (e.alive && overlap(s, e)) { killEnemy(e); if (s.splash) splashDamage(s); if (s.pierce > 0) s.pierce--; else s.l = 0; }
      if (boss && !boss.dead && overlap(s, boss)) { hitBoss(s.dmg); if (s.splash) splashDamage(s); if (s.pierce > 0) s.pierce--; else s.l = 0; } }
    shots = shots.filter(s => s.l > 0);
    for (const f of flames) f.l--;
    flames = flames.filter(f => f.l > 0);
    if (boss) { updateBoss();
      for (const s of bossShots) { s.x += s.vx; s.l--; if (solid(tile(Math.floor(s.x/TS), Math.floor(s.y/TS)))) s.l = 0; if (state === 'play' && overlap(p, s)) { s.l = 0; hurt(Math.sign(s.vx)); } }
      bossShots = bossShots.filter(s => s.l > 0);
      if (boss.dead && boss.dt === 30) { grid[11][W-4] = 'F'; }
    }
    const target = Math.max(0, Math.min(W*TS - VW, p.x + p.w/2 - VW*0.4)); cam += (target - cam)*0.15;
  }
  function finishLevel() {
    persist();
    if (li + 1 < chap().levels.length) { save.unlocked[chap().id] = Math.max(unl(chap().id), li+2); persist(); loadLevel(ci, li+1); }
    else { save.done = save.done || {}; save.done[chap().id] = true; persist(); screen = 'end'; applyCtl(); }
  }
  // ---------- drawing ----------
  const rr = (x,y,w,h,c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x),Math.round(y),w,h); };
  function text(s, x, y, size, col, align) {
    ctx.font = 'bold '+size+'px sans-serif'; ctx.textAlign = align||'center'; ctx.direction = 'rtl';
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineJoin = 'round'; ctx.strokeText(s,x,y); ctx.fillStyle = col||'#fff'; ctx.fillText(s,x,y);
  }
  function button(x, y, w, h, label, fn, col, size) {
    btns.push({x,y,w,h,fn});
    const base = col || '#2fa8a8';
    ctx.save();
    // soft shadow under the button so it lifts off the photo
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
    ctx.fillStyle = base; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x,y,w,h,14) : ctx.rect(x,y,w,h); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    // glossy sheen: light at the top, darker at the bottom
    const gl = ctx.createLinearGradient(0, y, 0, y+h);
    gl.addColorStop(0, 'rgba(255,255,255,.38)'); gl.addColorStop(0.45, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(0,0,0,.22)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x,y,w,h,14) : ctx.rect(x,y,w,h); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x+1,y+1,w-2,h-2,13) : ctx.rect(x+1,y+1,w-2,h-2); ctx.stroke();
    ctx.restore();
    text(label, x+w/2, y+h/2+(size||24)*0.35, size||24, '#fff');
  }
  function pound(x, y, r, sq) { sq = sq || 1; ctx.save(); ctx.translate(x, y); ctx.scale(sq, 1); ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(0, 0, r-1, 0, 7); ctx.fill(); ctx.fillStyle = '#aab4bd'; ctx.beginPath(); ctx.arc(0, 0, r*0.62, 0, 7); ctx.fill(); ctx.fillStyle = '#dfe6ec'; ctx.beginPath(); ctx.arc(-r*0.12, -r*0.12, r*0.5, 0, 7); ctx.fill(); ctx.fillStyle = '#7b5a00'; ctx.font = 'bold '+Math.round(r*0.9)+'px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('١', 0, r*0.32); ctx.restore(); }
  function coinIcon(x, y) { pound(x, y, 10); }
  function drawTile(c, tx, ty, sx, sc) {
    const x = sx, y = ty*TS;
    if (c === '#') { const gg = ctx.createLinearGradient(0,y,0,y+TS); gg.addColorStop(0,sc.gr); gg.addColorStop(1,'rgba(0,0,0,.35)'); rr(x,y,TS,TS,sc.gr); ctx.fillStyle = gg; ctx.fillRect(x,y,TS,TS); rr(x+2,y+TS-3,TS-4,2,'rgba(0,0,0,.2)'); if (!solid(tile(tx,ty-1))) { rr(x,y,TS,8,sc.top); rr(x,y+8,TS,2,'rgba(0,0,0,.25)'); for (let k = 0; k < 4; k++) rr(x+k*8+((tx*7)%5),y-3,2,4,sc.top); } rr(x+6,y+14,4,4,'rgba(0,0,0,.18)'); rr(x+20,y+22,4,4,'rgba(0,0,0,.18)'); }
    else if (c === 'C') { ctx.fillStyle = 'rgba(255,255,255,.92)'; for (const p of [[8,18,12],[24,18,12],[16,10,13]]) { ctx.beginPath(); ctx.arc(x+p[0], y+p[1], p[2], 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(180,215,245,.85)'; ctx.fillRect(x, y+18, TS, 10); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x+2, y+18, TS-4, 3); }
    else if (c === 'R') { rr(x,y,TS,TS,'#4a423a'); rr(x,y,TS,7,'#6a6055'); rr(x+4,y+9,9,7,'rgba(255,255,255,.10)'); rr(x+18,y+16,10,8,'rgba(0,0,0,.22)'); rr(x+3,y+22,7,6,'rgba(0,0,0,.18)'); rr(x+22,y+4,6,5,'rgba(255,255,255,.08)'); }
    else if (c === 'B') { rr(x,y,TS,TS,'#c0643a'); rr(x,y+15,TS,2,'#7a3a1e'); rr(x+15,y,2,15,'#7a3a1e'); rr(x+7,y+17,2,15,'#7a3a1e'); rr(x,y,TS,2,'#e08a5c'); }
    else if (c === '?' || c === 'U') { rr(x,y,TS,TS,c==='?'?'#ffc21a':'#8a7a5a'); rr(x+2,y+2,TS-4,TS-4,c==='?'?'#ffd95e':'#9a8a6a'); if (c==='?') { ctx.direction='ltr'; ctx.font='bold 22px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#8a5a00'; ctx.fillText('?', x+16, y+24); }; }
    else if (c === 'c') { const w = Math.max(.15, Math.abs(Math.sin(t*0.08+tx*0.7))); pound(x+16, y+16+Math.sin(t*0.1+tx)*2, 11, w); }
    else if (c === '^') { ctx.fillStyle = '#d8dde6'; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.moveTo(x+i*16,y+32); ctx.lineTo(x+i*16+8,y+14); ctx.lineTo(x+i*16+16,y+32); ctx.fill(); } }
    else if (c === 'F') { rr(x+14,y-96,4,128,'#ddd'); ctx.fillStyle = '#ff4d6d'; ctx.beginPath(); ctx.moveTo(x+18,y-94); ctx.lineTo(x+56,y-80); ctx.lineTo(x+18,y-64); ctx.fill(); ctx.fillStyle='#ffd400'; ctx.beginPath(); ctx.arc(x+16,y-98,5,0,7); ctx.fill(); }
  }
  const lookOf = () => heroLook(curCh(), save.looks[save.ch]);
  let eyeL = {x:0,y:0};
  function eyeTarget() { // eyes follow the nearest moving thing
    const p = player; let tx = p.vx * 40, ty = 0, best = 320;
    const cand = [...enemies.filter(e => e.alive), ...(boss && !boss.dead ? [boss] : []), ...bossShots, ...shots];
    for (const o of cand) { const dx = o.x + (o.w||0)/2 - (p.x + p.w/2), dy = o.y + (o.h||0)/2 - (p.y + 8), d = Math.hypot(dx, dy); if (d < best) { best = d; tx = dx; ty = dy; } }
    return {x: Math.max(-1, Math.min(1, tx/60)), y: Math.max(-1, Math.min(1, ty/60))};
  }
  const blinkAt = tt => { const m = tt % 190; return m < 9 ? Math.sin(m/9*Math.PI) : 0; };
  function groundBelow(o) {
    const tx = Math.floor((o.x + o.w/2)/TS);
    for (let ty = Math.floor((o.y + o.h)/TS); ty < grid.length; ty++) if (solid(grid[ty][tx])) return ty*TS;
    return grid.length*TS;
  }
  function drawPlay() {
    const sc = drawScene(ctx, lvl().theme, cam, t, VW, VH);
    const a = Math.max(0, Math.floor(cam/TS)), b = Math.min(W-1, Math.ceil((cam+VW)/TS));
    for (let y = 0; y < grid.length; y++) for (let x = a; x <= b; x++) {
      const c = grid[y][x]; if (c === ' ' || c === '!' || c === 'x' || c === 'V') continue;
      drawTile(c, x, y, x*TS - Math.round(cam), sc);
    }
    for (let y = 0; y < grid.length; y++) for (let x = a; x <= b; x++) {
      const c = grid[y][x];
      if (c === '!' || c === 'x' || c === 'V') drawHazard(ctx, c, x*TS - Math.round(cam), y*TS, t, {tx:x, rock: rocks.find(r => r.tx === x && r.ty === y)});
    }
    // ظلال على الأرض عشان كل حاجة تحس إنها واقفة على حاجة
    for (const e of enemies) if (e.alive) contactShadow(ctx, e.x + e.w/2 - cam, e.y + e.h, e.w, groundBelow(e), 0.30);
    if (boss) contactShadow(ctx, boss.x + boss.w/2 - cam, boss.y + boss.h, boss.w*0.9, groundBelow(boss), 0.34);
    for (const e of enemies) drawEnemyArt(ctx, e, t, cam);
    if (boss) drawBossArt(ctx, boss, t, cam, boss.kind || 0);
    for (const s of bossShots) { ctx.fillStyle = '#4fd1ff'; ctx.beginPath(); ctx.arc(s.x-cam+7, s.y+7, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(s.x-cam+4, s.y+3, 3, 3); }
    for (const s of shots) {
      const sx = s.x - cam, w = s.wref;
      if (w && w.fire) {
        if (w.id === 'phoenix') {
          ctx.save(); ctx.translate(sx, s.y); ctx.scale(Math.sign(s.vx) || 1, 1);
          ctx.fillStyle = '#ffcf4a'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(10, 4); ctx.lineTo(-10, 4); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = 'rgba(255,120,20,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, 2); ctx.lineTo(-26, 2 + Math.sin(t*0.4)*3); ctx.stroke();
          ctx.restore();
        } else drawFireball(ctx, sx, s.y, s.big ? 10 : 7, t, s.col, 1);
      } else { ctx.fillStyle = s.col; ctx.beginPath(); ctx.arc(sx, s.y, 6, 0, 7); ctx.fill(); }
    }
    for (const f of flames) drawFlameJet(ctx, f.x - cam, f.y, f.len * (0.75 + 0.25*Math.sin(t*0.6)), f.dir, t);
    const p = player;
    if (!(p.inv > 0 && (t>>2)&1 && state === 'play')) {
      const tg = eyeTarget(); eyeL.x += (tg.x - eyeL.x)*0.2; eyeL.y += (tg.y - eyeL.y)*0.2;
      if (!p.on) contactShadow(ctx, p.x + p.w/2 - cam, p.y + p.h, p.w*1.1, groundBelow(p), 0.34);
      drawHero(ctx, lookOf(), p.x + p.w/2 - cam, p.y + p.h, 0.92, {yaw: p.face > 0 ? 28 : 152, run:Math.abs(p.vx) > 0.5 && p.on, air:!p.on, vy:p.vy, atk:p.atk, t, look:eyeL, blink:blinkAt(t), w:curWp(), mood: state === 'win' ? 'happy' : (p.inv > 55 ? 'hurt' : undefined), win: state === 'win', hurt: p.inv > 55, sq: p.sq || 0});
    }
    for (const q of particles) { ctx.fillStyle = q.c; ctx.fillRect(q.x-cam, q.y, 4, 4); }
    coinIcon(22,28); text(String(save.coins), 38, 35, 22, '#ffd400', 'left');
    if (!boss || boss.dead || Math.abs(boss.x - player.x) > VW*0.9) { const left = Math.max(0, (W*TS - 3*TS - player.x)/TS*(chap().kmScale || 0.05)); text('الباقي '+left.toFixed(1)+' كم', VW/2, 52, 16, '#ffe9a0'); }
    text('❤ '.repeat(Math.max(0,p.hp)), VW-70, 34, 22, '#ff6b81', 'right');
    text(chap().name+' - '+lvl().name.split(':')[0], VW/2, 30, 18, '#fff');
    if (boss && !boss.dead && Math.abs(boss.x - player.x) < VW*1.1) { ctx.fillStyle = '#000a'; ctx.fillRect(VW/2-180,66,360,16); ctx.fillStyle = boss.enraged ? '#ff4040' : '#ff9a3c'; ctx.fillRect(VW/2-178,68,356*Math.max(0,boss.hp)/boss.max,12); text((boss.name || 'الوحش') + '  ' + Math.max(0, Math.ceil(boss.hp)) + '/' + boss.max, VW/2, 106, 15, '#fff'); }
    if (state === 'win') { text(boss ? 'هزمت الوحش! 🏆' : 'أحسنت! أنهيت المرحلة 🎉', VW/2, 190, 34, '#7dff7d'); const nx = chap().levels[li+1]; text(nx ? 'الوجهة التالية: '+nx.name.split(':')[0] : 'أنهيت المحافظة!', VW/2, 232, 24, '#ffe9a0'); }
    if (boss && boss.dead && state === 'play') text('اذهب إلى العلم!', VW/2, 140, 24, '#7dff7d');
    if (state === 'dead') { ctx.fillStyle = 'rgba(0,0,0,'+Math.min(.5,stateT/70)+')'; ctx.fillRect(0,0,VW,VH); text('حاول مرة أخرى', VW/2, 220, 36, '#ff8080'); }
    button(VW-60, 44, 44, 40, 'II', () => { persist(); go('levels'); }, '#0006', 20);
  }
  const bgMenu = () => drawScene(ctx, ['desouk','fuwwah','baltim','city'][Math.floor(t/400)%4], t*0.6, t, VW, VH);
  function resumeLevel() { // آخر مرحلة وصلها
    for (let c = 0; c < CHAPTERS.length; c++) {
      const ch = CHAPTERS[c];
      if (!(save.done || {})[ch.id]) { const u = Math.max(1, unl(ch.id)); loadLevel(c, Math.min(u, ch.levels.length) - 1); return; }
    }
    loadLevel(CHAPTERS.length-1, CHAPTERS[CHAPTERS.length-1].levels.length-1);
  }
  function drawMenu() {
    drawHomeBackdrop(ctx, t, VW, VH);
    // ---- العنوان بخط دهبي ----
    const title = 'مغامرة البطل الصغير';
    ctx.save();
    ctx.font = 'bold 46px sans-serif'; ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.lineJoin = 'round';
    ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(18,10,28,.8)'; ctx.strokeText(title, VW/2, 86);
    const tg = ctx.createLinearGradient(0, 48, 0, 96);
    tg.addColorStop(0, '#fffbe6'); tg.addColorStop(0.45, '#ffd24a'); tg.addColorStop(1, '#c98a12');
    ctx.fillStyle = tg; ctx.fillText(title, VW/2, 86);
    ctx.restore();
    text('رحلة عبر محافظات مصر', VW/2, 114, 17, '#ffe9a0');
    // ---- شرايط فوق ----
    ctx.fillStyle = 'rgba(10,14,30,.55)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(16, 14, 108, 34, 17) : ctx.rect(16,14,108,34); ctx.fill();
    coinIcon(38, 31); text(String(save.coins), 56, 38, 20, '#ffd400', 'left');
    button(16, 56, 108, 28, (vol === 0 ? '🔇 ' : '🔊 ') + VOL_STEPS[vol], () => { vol = (vol+1)%4; save.vol = vol; soundOn = vol > 0; save.sound = soundOn; persist(); beep(660, 0.12, 'triangle', 0.05); }, '#243055', 13);
    // ---- البطل ----
    drawHero(ctx, lookOf(), 168, 402, 3.05, {yaw: 40 + Math.sin(t*0.012)*18, t, blink: blinkAt(t), look: {x: Math.sin(t*0.02)*0.8, y: 0.1}, breathe: true});
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(168, 404, 74, 12, 0, 0, 7); ctx.fill();
    // ---- الأزرار ----
    const bx = 330, bw = 330;
    const done = Object.keys(save.done || {}).length;
    button(bx, 146, bw, 58, '▶  ابدأ اللعب', () => go('map'), '#e8913a', 27);
    let y = 214;
    if (done > 0 || unl(CHAPTERS[0].id) > 1) { button(bx, y, bw, 48, 'استكمل آخر مرحلة', resumeLevel, '#2fa8a8', 21); y += 60; }
    button(bx, y, bw, 48, 'الشخصيات والأسلحة', () => go('shop'), '#3a5fa8', 21); y += 60;
    button(bx, y, bw, 48, 'الإعدادات', () => go('settings'), '#6a74c9', 21);
    // ---- تحت ----
    button(20, 404, 150, 34, 'المصادر والحقوق', () => go('credits'), '#0008', 13);
    if (net.install) button(VW-260, 404, 240, 34, 'ثبّت اللعبة على الهاتف', () => triggerInstall(), '#2e5c8a', 14);
    ctx.fillStyle = 'rgba(10,14,30,.5)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(VW/2-118, 404, 236, 30, 15) : ctx.rect(VW/2-118,404,236,30); ctx.fill();
    text('أنهيت ' + done + ' من ' + CHAPTERS.length + ' محافظات', VW/2, 425, 15, '#ffe9a0');
    text('جديد: الإسكندرية + مطروح — ووحش في آخر كل مرحلة', VW/2, 138, 14, '#9fe8ff');
  }
  function drawLevels() {
    
    text('محافظة '+chap().name, 800/2, 60, 40, '#ffd400'); text('اختر المرحلة', 800/2, 95, 20, '#fff');
    const n = chap().levels.length, bw = 136, gap = 12, sx = 800/2 - (n*bw+(n-1)*gap)/2;
    for (let i = 0; i < n; i++) {
      const L = chap().levels[i], ok = i < unl(chap().id), x = sx + i*(bw+gap);
      button(x, 130, bw, 180, '', () => { if (ok) loadLevel(ci, i); else say('أنهِ المرحلة السابقة أولًا'); }, ok ? (L.boss ? '#b03a3a' : '#2e7d9b') : '#555');
      if (ok) text(String(i+1), x+bw/2, 190, 48, '#fff');
      else { const lx = x+bw/2, ly = 168; ctx.fillStyle = '#c8ccd8'; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(lx-14, ly, 28, 22, 4); else ctx.rect(lx-14, ly, 28, 22); ctx.fill();
        ctx.strokeStyle = '#c8ccd8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(lx, ly, 11, Math.PI, 0); ctx.stroke(); ctx.fillStyle = '#555b6a'; ctx.beginPath(); ctx.arc(lx, ly+11, 4, 0, 7); ctx.fill(); }
      const nm = L.name.split(':')[0]; text(nm, x+bw/2, 236, nm.length > 8 ? 17 : 22, '#fff');
      text((chap().diff || ['سهلة','سهلة','متوسطة','صعبة','الزعيم'])[i] || '', x+bw/2, 266, 17, '#ffe9a0');
      text(L.boss ? 'الزعيم' : 'وحش في الآخر', x+bw/2, 290, 15, L.boss ? '#ff9a9a' : '#bde4ff');
    }
    button(30, 350, 150, 52, '◀ رجوع للخريطة', () => go('map'), '#555', 18);
  }
  function shopCard(x, y, w, h, owned, sel, fn, viewFn) {
    button(x, y, w, h, '', fn, sel ? '#3a7d44' : (owned ? '#2e5c8a' : '#2a2f52'));
    if (viewFn) { btns.push({x:x+6, y:y+6, w:44, h:20, fn:viewFn}); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x+6, y+6, 44, 20, 6) : ctx.rect(x+6, y+6, 44, 20); ctx.fill(); text('360°', x+28, y+21, 12, '#fff'); }
  }
  function drawShopChars() {
    text('اختر شخصيتك', 790, 56, 15, '#cdd', 'right');
    CHARACTERS.forEach((c, i) => { const x = 30 + i*190, owned = save.chars.includes(c.id);
      shopCard(x, 74, 175, 168, owned, save.ch === c.id, () => {
        if (owned) { save.ch = c.id; persist(); say('اخترت '+c.name); } else if (save.coins >= c.price) { save.coins -= c.price; save.chars.push(c.id); save.ch = c.id; persist(); beep(900,0.2); say('تم الشراء: '+c.name); } else say('جنيهات غير كافية');
      }, () => { viewItem = c; view = {ang:0,drag:false}; go('view'); });
      drawHero(ctx, heroLook(c, save.looks[c.id]), x+88, y0(x)+120, 1.5, {yaw:60, t, blink:blinkAt(t+c.price)});
      text(c.name, x+88, 216, 20, '#fff');
      text(save.ch === c.id ? 'مختار ✔' : (owned ? 'مملوك' : c.price+' جنيه'), x+88, 238, 15, save.ch === c.id ? '#a8ffb0' : (owned ? '#cfe' : '#ffd400'));
    });
    function y0() { return 74; }
  }
  function drawShopWeapons() {
    text('كل سلاح ومعاه معاينة لشكل الطلقة', 790, 56, 14, '#ffd08a', 'right');
    WEAPONS.forEach((w, i) => {
      const x = 20 + (i%4)*190, y = 64 + Math.floor(i/4)*142, owned = save.weapons.includes(w.id), sel = save.wp === w.id;
      shopCard(x, y, 180, 134, owned, sel, () => {
        if (owned) { save.wp = w.id; persist(); say('اخترت '+w.name); }
        else if (save.coins >= w.price) { save.coins -= w.price; save.weapons.push(w.id); save.wp = w.id; persist(); beep(900,0.2); say('تم الشراء: '+w.name); }
        else say('محتاج '+(w.price - save.coins)+' جنيه كمان');
      }, () => { viewItem = w; view = {ang:0,drag:false}; go('view'); });
      drawWeaponPreview(ctx, w, x+92, y+50, 0.84, t, {layout:'card'});
      text(w.name, x+90, y+94, 17, '#fff');
      text(sel ? 'مختار ✔' : (owned ? 'مملوك' : w.price+' جنيه'), x+90, y+112, 14, sel ? '#a8ffb0' : (owned ? '#cfe' : '#ffd400'));
      text((w.fire ? 'نار · ' : '') + (w.kind === 'melee' ? 'قريب' : w.kind === 'flame' ? 'لهب' : 'بعيد') + ' · ضرر ' + w.dmg, x+90, y+128, 12, w.fire ? '#ffb060' : '#bcd');
    });
    const cw = WEAPONS.find(w => w.id === save.wp) || WEAPONS[0];
    text('سلاحك دلوقتي: ' + cw.name + ' — ' + (cw.fire ? 'بيضرب نار' : cw.kind === 'melee' ? 'ضرب قريب' : 'ضرب بعيد'), 400, 362, 16, '#ffe9a0');
    text('كل سلاح بيبان في إيد البطل وهو بيضرب — اضغط 360° تشوفه من كل ناحية', 400, 382, 12, '#9ab');
  }
  let shopTab = 'chars';
  function drawShop() {
    coinIcon(22,32); text(String(save.coins), 40, 40, 24, '#ffd400', 'left');
    const tabs = [['chars','الشخصيات'],['weapons','الأسلحة'],['look','المظهر']];
    tabs.forEach((tb, i) => { const x = 660 - i*126; button(x, 6, 118, 30, tb[1], () => { shopTab = tb[0]; }, shopTab === tb[0] ? '#e8913a' : '#3a3f6b', 14); });
    if (shopTab === 'chars') drawShopChars(); else if (shopTab === 'weapons') drawShopWeapons(); else drawLook();
    button(20, 398, 130, 40, '◀ رجوع', () => go('menu'), '#555', 18);
  }
  const LOOK_ROWS = [
    {type:'hairStyle', title:'تسريحة الشعر', opts:[{v:undefined,l:'الأصلي',p:0},{v:'spiky',l:'شوكي',p:40},{v:'short',l:'قصير',p:40},{v:'ponytail',l:'ذيل حصان',p:60},{v:'long',l:'طويل',p:80},{v:'bun',l:'كعكة',p:60}]},
    {type:'hairCol', title:'لون الشعر', opts:[{v:undefined,l:'',p:0,c:'#888'},{v:'#2b6cff',p:30,c:'#2b6cff'},{v:'#ff6fa5',p:30,c:'#ff6fa5'},{v:'#27c46e',p:30,c:'#27c46e'},{v:'#ffd23f',p:30,c:'#ffd23f'},{v:'#2a2a2a',p:20,c:'#2a2a2a'},{v:'#8b4a1e',p:20,c:'#8b4a1e'},{v:'#f2f2f2',p:50,c:'#f2f2f2'}]},
    {type:'eyeCol', title:'لون العيون', opts:[{v:undefined,l:'',p:0,c:'#888'},{v:'#18a0ff',p:25,c:'#18a0ff'},{v:'#27c46e',p:25,c:'#27c46e'},{v:'#a23cff',p:25,c:'#a23cff'},{v:'#ff4d6d',p:25,c:'#ff4d6d'},{v:'#ffb300',p:35,c:'#ffb300'},{v:'#6b3a1e',p:20,c:'#6b3a1e'}]},
    {type:'outfit', title:'لون الملابس', opts:[{v:undefined,l:'',p:0,c:'#888'},{v:'#e53935',p:30,c:'#e53935'},{v:'#1e88e5',p:30,c:'#1e88e5'},{v:'#43a047',p:30,c:'#43a047'},{v:'#8e24aa',p:30,c:'#8e24aa'},{v:'#212121',p:30,c:'#212121'},{v:'#f9a825',p:40,c:'#f9a825'}]},
    {type:'acc', title:'إكسسوارات', opts:[{v:'none',l:'بدون',p:0},{v:'headband',l:'رباط رأس',p:40},{v:'cap',l:'قبعة',p:60},{v:'scarf',l:'وشاح',p:70},{v:'cape',l:'عباءة بطل',p:100}]},
    {type:'glasses', title:'النظارات', opts:[{v:'none',l:'بدون',p:0},{v:'round',l:'دائرية',p:50},{v:'shades',l:'شمسية',p:80},{v:'gold',l:'ذهبية',p:120}]}
  ];
  let tryOpt = null; // look item being previewed before buying: {type, o, key}
  function drawLook() {
    const base = curCh(), cur = save.looks[save.ch] || {};
    const shown = Object.assign({}, cur); if (tryOpt) { if (tryOpt.o.v === undefined) delete shown[tryOpt.type]; else shown[tryOpt.type] = tryOpt.o.v; }
    drawHero(ctx, heroLook(base, shown), 120, 330, 3.3, {yaw:50 + Math.sin(t*0.02)*35, t, blink:blinkAt(t), look:{x:Math.sin(t*0.03),y:0.1}});
    text(base.name, 120, 365, 22, '#fff');
    LOOK_ROWS.forEach((row, ri) => {
      const y = 40 + ri*62; text(row.title, 790, y+13, 16, '#ffd400', 'right');
      row.opts.forEach((o, i) => {
        const x = 260 + i*66, key = row.type+':'+o.v, owned = o.p === 0 || save.owned.includes(key), sel = cur[row.type] === o.v || (o.v === undefined && cur[row.type] === undefined);
        button(x, y+18, 60, 42, '', () => {
          if (!owned) { tryOpt = {type:row.type, o, key}; say('تجربة: اضغط شراء للتثبيت'); return; }
          tryOpt = null; const L = save.looks[save.ch] = save.looks[save.ch] || {}; if (o.v === undefined) delete L[row.type]; else L[row.type] = o.v; persist(); }, sel ? '#3a7d44' : (owned ? '#2e5c8a' : '#3a3f6b'));
        if (o.c) { ctx.fillStyle = o.c; ctx.beginPath(); ctx.arc(x+30, y+33, 10, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); if (!o.l && o.v === undefined) text('أصلي', x+30, y+37, 11, '#fff'); }
        else text(o.l, x+30, y+36, o.l.length > 5 ? 10 : 12, '#fff');
        text(sel ? '✔' : (owned ? '' : o.p), x+30, y+54, 12, sel ? '#a8ffb0' : '#ffd400');
      });
    });
    if (tryOpt) {
      const o = tryOpt.o;
      text('تجربة قبل الشراء', 120, 80, 18, '#ffe9a0');
      button(30, 120, 180, 50, 'شراء بـ '+o.p+' جنيه', () => { if (save.coins < o.p) { say('جنيهات غير كافية'); return; } save.coins -= o.p; save.owned.push(tryOpt.key); const L = save.looks[save.ch] = save.looks[save.ch] || {}; if (o.v === undefined) delete L[tryOpt.type]; else L[tryOpt.type] = o.v; tryOpt = null; persist(); beep(900,0.2); say('تم الشراء!'); }, '#3a7d44', 18);
      button(30, 180, 180, 40, 'إلغاء التجربة', () => { tryOpt = null; }, '#8a3a3a', 16);
    }
    button(30, 396, 140, 44, '◀ رجوع', () => { tryOpt = null; go('menu'); }, '#555', 20);
  }
  const cut = (s, n) => s.length > n ? s.slice(0, n-1)+'…' : s;
  function drawCredits() {
    ctx.fillStyle = '#1b1f3b'; ctx.fillRect(0,0,800,VH); text('المصادر والحقوق', 400, 44, 30, '#fff');
    text('صور الخلفيات من ويكيميديا كومنز (تراخيص حرة)', 400, 74, 15, '#cdd');
    const cols = [{t:'كفر الشيخ', x:600, list:CREDITS.slice(0, 5)}, {t:'الغربية', x:200, list:CREDITS.slice(5)}];
    cols.forEach(col => {
      text(col.t, col.x, 104, 18, '#ffd400');
      col.list.forEach((c, i) => { const y = 132 + i*40;
        text(c.level+': '+cut(c.title, 30), col.x, y, 13, '#ffe9a0');
        text('تصوير: '+cut(c.author, 22)+' - '+c.license, col.x, y+15, 11, '#fff'); });
    });
    text('الأصوات (ويكيميديا كومنز): '+SOUND_CREDITS.map(s => s.author+' ('+s.license+')').join(' ، '), 400, 340, 11, '#9ab');
    text('الملفات: '+SOUND_CREDITS.map(s => s.title).join(' | ').slice(0,90)+'...', 400, 356, 9, '#789');
    text('باقي الرسوم والشخصيات رُسمت بالكود (أصلية)', 400, 380, 13, '#cdd');
    button(30, 400, 120, 38, '◀ رجوع', () => go('menu'), '#555', 18);
  }
  const NAMES = {left:'يسار', right:'يمين', jump:'قفز', attack:'هجوم'};
  const keyName = c => ({ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Space'}[c] || c.replace('Key','').replace('Digit',''));
  function drawSettings() {
     text('الإعدادات', 800/2, 44, 34, '#fff');
    text('أزرار لوحة المفاتيح (اضغط على الزر ثم اضغط المفتاح الجديد)', 800/2, 78, 16, '#cdd');
    ['left','right','jump','attack'].forEach((a, i) => { const x = 40 + (i%2)*370, y = 95 + Math.floor(i/2)*64;
      button(x, y, 340, 52, capture === a ? 'اضغط مفتاحًا...' : NAMES[a]+':  '+save.keymap[a].map(keyName).join(' / '), () => { capture = a; }, capture === a ? '#e8913a' : '#3a3f6b', 20); });
    text('أزرار اللمس على الهاتف', 800/2, 252, 18, '#cdd');
    button(40, 268, 340, 52, 'ترتيب الأزرار: '+(save.swap ? 'لليد اليسرى' : 'عادي'), () => { save.swap = !save.swap; persist(); applyCtl(); }, '#2e5c8a', 20);
    button(420, 268, 340, 52, 'حجم الأزرار: '+['صغير','متوسط','كبير'][save.size], () => { save.size = (save.size+1)%3; persist(); applyCtl(); }, '#2e5c8a', 20);
    button(40, 396, 340, 44, 'الصوت: '+VOL_STEPS[vol]+'  (اضغط للتغيير)', () => { vol = (vol+1)%4; save.vol = vol; soundOn = vol > 0; save.sound = soundOn; persist(); beep(660, 0.12, 'triangle', 0.05); }, '#2e5c8a', 17);
    text('الصوت بيأثر على الموسيقى والأصوات كلها — اختار اللي يريحك', 800/2, 388, 12, '#9ab');
    button(40, 340, 340, 52, 'إعادة الأزرار الافتراضية', () => { save.keymap = JSON.parse(JSON.stringify(DEFAULT_KEYS)); save.swap = false; save.size = 1; persist(); applyCtl(); }, '#8a4a3a', 20);
    button(420, 340, 340, 52, '◀ رجوع', () => { capture = null; go('menu'); }, '#555', 22);
  }
  const chapIdx = name => CHAPTERS.findIndex(c => c.name === name);
  function chapOpen(i) { if (i === 0) return true; const prev = chapIdx(ALL_GOVERNORATES[i-1]); return prev >= 0 && !!(save.done || {})[CHAPTERS[prev].id]; }
  function drawMap() {
    const g2 = ctx.createLinearGradient(0,-0,0,VH); g2.addColorStop(0,'#0f1a3d'); g2.addColorStop(1,'#2a4a7a'); ctx.fillStyle = g2; ctx.fillRect(-OX,0,VW,VH);
    text('خريطة رحلة مصر', 400, 44, 34, '#ffd400'); text('كل محافظة فصل: أنهِ الفصل لتفتح التي بعده', 400, 74, 16, '#cde');
    const per = 9, pos = i => { const row = Math.floor(i/per), k = i % per, x = 70 + (row % 2 ? per-1-k : k) * 82.5; return {x, y: 140 + row*108}; };
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; ctx.setLineDash([8,8]); ctx.beginPath();
    ALL_GOVERNORATES.forEach((n, i) => { const p = pos(i); if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.stroke(); ctx.setLineDash([]);
    ALL_GOVERNORATES.forEach((n, i) => {
      const p = pos(i), ci2 = chapIdx(n), has = ci2 >= 0, open = chapOpen(i) && has, done = has && (save.done || {})[CHAPTERS[ci2].id];
      const col = done ? '#3fae5a' : (open ? '#e8913a' : (has ? '#777' : '#4a5470'));
      if (open && !done) { ctx.fillStyle = 'rgba(232,145,58,.35)'; ctx.beginPath(); ctx.arc(p.x, p.y, 24 + Math.sin(t*0.1)*3, 0, 7); ctx.fill(); }
      btns.push({x:p.x-24, y:p.y-24, w:48, h:48, fn: () => { if (open) { ci = ci2; go('levels'); } else say(has ? 'أنهِ المحافظة السابقة أولًا' : 'قريبًا: '+n); }});
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 19, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
      text(done ? '✔' : String(i+1), p.x, p.y+6, 16, '#fff'); text(n, p.x, p.y+36, 11, open ? '#fff' : '#9ab');
    });
    button(30, 396, 120, 40, '◀ رجوع', () => go('menu'), '#555', 18);
    { const done = Object.keys(save.done || {}).length; text('أنهيت ' + done + ' من ' + CHAPTERS.length + ' محافظات', 400, 98, 13, '#cde'); }
  }
  let viewItem = null, view = {ang:0, drag:false};
  function drawView() {
    const it = viewItem, isC = !!it.hair; if (!view.drag) view.ang = (view.ang + 1.2) % 360;
    const g2 = ctx.createRadialGradient(400, 250, 20, 400, 250, 300); g2.addColorStop(0, '#3a4a8a'); g2.addColorStop(1, '#141830'); ctx.fillStyle = g2; ctx.fillRect(-OX, 0, VW, VH);
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(400, 365, 190, 32, 0, 0, 7); ctx.fill();
    text(it.name, 400, 50, 34, '#fff');
    if (isC) drawHero(ctx, heroLook(it, save.looks[it.id]), 400, 380, 4.6, {yaw:view.ang, t, blink:blinkAt(t), look:{x:Math.cos(view.ang*0.0174),y:0}}); else drawWeaponPreview(ctx, it, 400, 300, 1.7, t, {ang:view.ang});
    text('اسحب للتدوير 360°  -  '+Math.round(view.ang)+'°'+(it.fire ? '  -  السلاح ده بيضرب نار 🔥' : ''), 400, 400, 17, '#cdd');
    button(150, 340, 70, 56, '◀', () => { view.ang = (view.ang+330)%360; view.drag = true; }, '#3a3f6b', 28);
    button(580, 340, 70, 56, '▶', () => { view.ang = (view.ang+30)%360; view.drag = true; }, '#3a3f6b', 28);
    button(310, 410, 180, 30, view.drag ? 'تدوير تلقائي' : 'إيقاف', () => { view.drag = !view.drag; }, '#2e5c8a', 16);
    button(30, 390, 120, 44, '◀ رجوع', () => go('shop'), '#555', 20);
  }
  function drawEnd() {
    
    const nx = CHAPTERS[ci+1];
    text('مبروك! أنهيت فصل '+chap().name+' 🏆', 800/2, 150, 36, '#ffd400');
    text(nx ? ('الفصل الجاي: '+nx.name+' — نزّله من الخريطة') : 'المحافظة التالية قريبًا (ستفتح على الخريطة)', 800/2, 196, 24, '#fff');
    text('جنيهاتك: '+save.coins+' — المحافظة الجديدة تفتح لما تُنهي اللي قبلها', 800/2, 234, 16, '#cde');
    button(300, 266, 200, 56, 'الخريطة', () => go('map'), '#e8913a', 26);
  }
  function draw() {
    btns = []; ctx.imageSmoothingEnabled = true;
    if (screen === 'play') drawPlay();
    else {
      if (screen === 'shop' || screen === 'settings' || screen === 'view' || screen === 'credits' || screen === 'map') { ctx.fillStyle = '#1b1f3b'; ctx.fillRect(0,0,VW,VH); } else bgMenu();
      if (screen === 'levels') { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0,0,VW,VH); }
      if (screen === 'end') { ctx.fillStyle = 'rgba(10,10,40,.8)'; ctx.fillRect(0,0,VW,VH); }
      ctx.save(); ctx.translate(OX, 0); ({menu:drawMenu, levels:drawLevels, shop:drawShop, settings:drawSettings, end:drawEnd, view:drawView, credits:drawCredits, map:drawMap})[screen](); ctx.restore();
    }
    if (toastT > 0) text(toast, VW/2, 420, 22, '#fff');
    drawNet();
  }
  function drawNet() {
    if (net.online) return;
    const label = 'أوفلاين — اللعبة شغالة من الذاكرة';
    ctx.font = 'bold 14px sans-serif';
    const w = ctx.measureText(label).width + 30;
    const y = VH - 30;
    ctx.fillStyle = 'rgba(16,18,34,.85)';
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(VW/2 - w/2, y, w, 22, 11); else ctx.rect(VW/2 - w/2, y, w, 22); ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,80,.75)'; ctx.lineWidth = 1.5; ctx.stroke();
    text(label, VW/2, y + 16, 14, '#ffd85e');
  }
  function triggerInstall() {
    const p = window.__bip;
    if (!p) { say('من قائمة المتصفح: تثبيت التطبيق'); return; }
    try { p.prompt(); } catch(e) {}
    if (p.userChoice) p.userChoice.then(r => { if (r && r.outcome === 'accepted') say('اتثبتت! دوّر عليها في شاشة الهاتف'); window.__bip = null; net.install = false; }).catch(() => {});
  }
  // ---------- input ----------
  function actFor(code) { for (const a in save.keymap) if (save.keymap[a].includes(code)) return a; return null; }
  function bindInput() {
    addEventListener('keydown', e => {
      if (capture) { e.preventDefault(); if (e.code !== 'Escape') { save.keymap[capture] = [e.code]; persist(); } capture = null; return; }
      const a = actFor(e.code); if (a) { keys[a] = true; e.preventDefault(); } });
    addEventListener('keyup', e => { const a = actFor(e.code); if (a) keys[a] = false; });
    const ctl = document.getElementById('ctl');
    if (ctl) for (const id of ['left','right','jump','attack']) {
      const el = document.getElementById(id);
      const on = e => { e.preventDefault(); keys[id] = true; el.classList.add('on'); try { if (navigator.vibrate && id !== 'left' && id !== 'right') navigator.vibrate(8); } catch(_){} };
      const off = e => { e.preventDefault(); keys[id] = false; el.classList.remove('on'); };
      el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointercancel', off); el.addEventListener('pointerleave', off);
      el.addEventListener('contextmenu', e => e.preventDefault());
    }
    let dragX = null;
    canvas.addEventListener('pointermove', e => { if (screen === 'view' && dragX !== null && e.buttons) { view.drag = true; view.ang = (view.ang + (e.clientX - dragX) * 0.8 + 360) % 360; dragX = e.clientX; } });
    addEventListener('pointerup', () => { dragX = null; });
    canvas.addEventListener('pointerdown', e => { if (screen === 'view') dragX = e.clientX;
      const r = canvas.getBoundingClientRect(), s = Math.min(r.width/VW, r.height/VH);
      const px = (e.clientX - r.left - (r.width - VW*s)/2)/s - (screen === 'play' ? 0 : OX), py = (e.clientY - r.top - (r.height - VH*s)/2)/s;
      for (let i = btns.length-1; i >= 0; i--) { const b = btns[i]; if (px >= b.x && px <= b.x+b.w && py >= b.y && py <= b.y+b.h) { b.fn(); beep(600,0.05); break; } }
    });
    const fs = document.getElementById('fs'); // optional fullscreen on first tap
    addEventListener('pointerdown', () => { try { if (!document.fullscreenElement && document.documentElement.requestFullscreen && !opts.noFs) document.documentElement.requestFullscreen().catch(()=>{}); } catch(_){} }, {once:true});
  }
  let acc = 0, last = 0;
  function frame(ts) { if (!last) last = ts; acc += Math.min(100, ts-last); last = ts; while (acc >= 1000/60) { update(); acc -= 1000/60; } draw(); requestAnimationFrame(frame); }
  return {
    start(){ bindInput(); applyCtl(); requestAnimationFrame(frame); },
    keys, update, draw, loadLevel, go, setView(it, a){ viewItem = it; view = {ang:a||0, drag:true}; }, save, persist, attack,
    get s(){ return {screen,state,player,enemies,boss,bossShots,grid,W,ci,li,cam,t,btns,coins:save.coins,rocks,flames,shots}; },
    tap(x,y){ for (let i = btns.length-1; i >= 0; i--) { const b = btns[i]; if (x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h) { b.fn(); return true; } } return false; },
    teleport(tx){ if (player) { player.x = tx*TS; player.y = 200; } cam = Math.max(0, tx*TS - VW*0.4); },
    openChapter(i){ ci = i; go('levels'); },
    setShopTab(t){ shopTab = t; },
    setVol(v){ vol = v; save.vol = v; soundOn = v > 0; save.sound = soundOn; persist(); },
    setOnline(v){ net.online = !!v; },
    setInstall(v){ net.install = !!v; },
    triggerInstall,
    notify(msg){ say(msg); }
  };
}

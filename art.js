// الرسم: المشاهد والشخصيات (أنمي أصلي) - all art drawn in code, nothing copyrighted.
const SCENES = {
  fuwwah: {sky1:'#ffb36b',sky2:'#ffe8b8',gr:'#a8794a',top:'#c9a45c'},
  desouk: {sky1:'#4db8ff',sky2:'#d6f3ff',gr:'#7a5a2e',top:'#4caf50'},
  baltim: {sky1:'#39b6ff',sky2:'#bfeaff',gr:'#d9b46a',top:'#f1d98a'},
  city:   {sky1:'#7aa8ff',sky2:'#e3ecff',gr:'#6b6f7a',top:'#8d92a0'},
  burullus:{sky1:'#150f3a',sky2:'#6a3a7a',gr:'#2f4a45',top:'#4f8a70'},
  tanta:  {sky1:'#f0b47a',sky2:'#ffe9cc',gr:'#8a6a4a',top:'#c9a45c'},
  samannoud:{sky1:'#8fc8e8',sky2:'#e8f4ff',gr:'#7a6a4a',top:'#b0a070'},
  kafrzayat:{sky1:'#ff9a5c',sky2:'#ffe0a8',gr:'#5a4a3a',top:'#8a7a5a'},
  mahalla:{sky1:'#7aa8ff',sky2:'#e3ecff',gr:'#6b6f7a',top:'#8d92a0'},
  nile:   {sky1:'#0d1230',sky2:'#3a3a7a',gr:'#2a3a4a',top:'#4a5a6a'},
  mansoura:{sky1:'#8fc8e8',sky2:'#eef8ff',gr:'#7a6a4a',top:'#b0a070'},
  talkha: {sky1:'#ffc07a',sky2:'#fff0d0',gr:'#6a5a3a',top:'#9a8a5a'},
  mitghamr:{sky1:'#7ad0a8',sky2:'#e8fff4',gr:'#5a6a3a',top:'#7aa04a'},
  belqas: {sky1:'#6fc0ff',sky2:'#dff4ff',gr:'#6a5a2e',top:'#9aa84a'},
  nilemansoura:{sky1:'#0d1230',sky2:'#3a3a7a',gr:'#2a3a4a',top:'#4a5a6a'},
  damietta:{sky1:'#9fd0e8',sky2:'#f0f8ff',gr:'#7a6a4a',top:'#b0a070'},
  raselbar:{sky1:'#4fc0ff',sky2:'#e8fbff',gr:'#d9c48a',top:'#f1e0a8'},
  faraskour:{sky1:'#7ac0d8',sky2:'#eaf8ff',gr:'#6a6a4a',top:'#9a9a6a'},
  kafrsaad:{sky1:'#8ad0a0',sky2:'#eefff4',gr:'#5a6a3a',top:'#7aa04a'},
  niledamietta:{sky1:'#0d1230',sky2:'#3a3a7a',gr:'#2a3a4a',top:'#4a5a6a'},
  damanhour:{sky1:'#8fb8e0',sky2:'#e8f0f8',gr:'#7a6a4a',top:'#a89870'},
  dawar:{sky1:'#5fb0e8',sky2:'#dcefff',gr:'#7a6a4a',top:'#a89870'},
  rashid:{sky1:'#f2a24a',sky2:'#ffd9a0',gr:'#6a5a3a',top:'#c9a45c'},
  natrun:{sky1:'#bfe0f0',sky2:'#eef8ff',gr:'#b9a878',top:'#dcc99a'},
  idku:{sky1:'#5a4a6a',sky2:'#d9a06a',gr:'#4a5a3a',top:'#6a8a4a'},
  // الإسكندرية
  alex_raml:{sky1:'#8ec5e8',sky2:'#eef6ff',gr:'#7a6a58',top:'#a89880',light:'day'},
  alex_qaitbay:{sky1:'#4fa8e0',sky2:'#dff0ff',gr:'#8a7a5a',top:'#c9b48a',light:'day'},
  alex_library:{sky1:'#6fb4e8',sky2:'#eaf6ff',gr:'#7a6f5a',top:'#b0a488',light:'day'},
  alex_montazah:{sky1:'#7ec8f0',sky2:'#f0fbff',gr:'#5a8a4a',top:'#8ab86a',light:'day'},
  alex_corniche:{sky1:'#ff9a6a',sky2:'#ffe2c0',gr:'#6a6a78',top:'#9a9aa8',light:'dusk'},
  // مطروح
  matrouh_city:{sky1:'#57c0f0',sky2:'#e8fbff',gr:'#d9c48a',top:'#f1e0a8',light:'day'},
  matrouh_agiba:{sky1:'#3fb0e8',sky2:'#dff8ff',gr:'#c9b48a',top:'#e8d9a8',light:'day'},
  matrouh_sidi:{sky1:'#4fc0ff',sky2:'#eafdff',gr:'#e0d0a0',top:'#f6ecc0',light:'day'},
  matrouh_siwa:{sky1:'#f0b060',sky2:'#ffe8c0',gr:'#8a7a4a',top:'#b8a868',light:'dawn'},
  matrouh_desert:{sky1:'#e89a4a',sky2:'#ffe0b0',gr:'#c9a468',top:'#e8cc94',light:'dusk'}
};
function artPoly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i+1]); c.closePath(); c.fill(); }
function artMosque(c, x, b, s, col, glow) {
  c.fillStyle = col;
  c.fillRect(x, b-60*s, 90*s, 60*s);
  c.beginPath(); c.arc(x+45*s, b-60*s, 30*s, Math.PI, 0); c.fill();
  c.fillRect(x+43*s, b-100*s, 4*s, 12*s);
  for (const mx of [x-14*s, x+98*s]) {
    c.fillRect(mx, b-130*s, 10*s, 130*s); c.fillRect(mx-3*s, b-96*s, 16*s, 5*s);
    c.beginPath(); c.moveTo(mx-1*s, b-130*s); c.lineTo(mx+5*s, b-150*s); c.lineTo(mx+11*s, b-130*s); c.fill();
  }
  c.fillStyle = glow; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x+(20+i*25)*s, b-30*s, 7*s, Math.PI, 0); c.fillRect(x+(13+i*25)*s, b-30*s, 14*s, 18*s); c.fill(); }
}
function artPalm(c, x, b, s, col) {
  c.strokeStyle = '#6b4a2a'; c.lineWidth = 5*s; c.beginPath(); c.moveTo(x, b); c.quadraticCurveTo(x+8*s, b-45*s, x+2*s, b-90*s); c.stroke();
  c.strokeStyle = col; c.lineWidth = 4*s;
  for (let a = -2; a <= 2; a++) { c.beginPath(); c.moveTo(x+2*s, b-90*s); c.quadraticCurveTo(x+2*s+a*22*s, b-120*s+Math.abs(a)*8*s, x+2*s+a*34*s, b-85*s+Math.abs(a)*12*s); c.stroke(); }
}
function artBuilding(c, x, b, w, h, col, win) {
  c.fillStyle = col; c.fillRect(x, b-h, w, h); c.fillStyle = win;
  for (let yy = b-h+10; yy < b-14; yy += 20) for (let xx = x+8; xx < x+w-10; xx += 18) c.fillRect(xx, yy, 8, 11);
}
const PHOTO_IMGS = {};
function photoFor(theme) {
  if (typeof PHOTOS === 'undefined' || !PHOTOS[theme]) return null;
  if (!PHOTO_IMGS[theme]) { const i = new Image(); i.src = PHOTOS[theme]; PHOTO_IMGS[theme] = i; }
  const i = PHOTO_IMGS[theme]; return i.complete && i.naturalWidth ? i : null;
}
// Mirrored tile: the photo, then the same photo flipped, in one canvas. Tiling this
// makes the repeat seamless instead of showing a hard cut where one copy ends.
const PHOTO_TILES = {};
function photoTile(theme, ph, w, B) {
  const key = theme + '|' + Math.round(w) + '|' + B;
  let tile = PHOTO_TILES[key];
  if (!tile || tile.width < 2) {
    tile = PHOTO_TILES[key] = document.createElement('canvas');
    tile.width = Math.max(2, Math.round(2 * w)); tile.height = B;
    const g = tile.getContext('2d');
    g.drawImage(ph, 0, 0, tile.width / 2, B);
    g.save(); g.translate(tile.width, 0); g.scale(-1, 1);
    g.drawImage(ph, 0, 0, tile.width / 2, B); g.restore();
  }
  return tile;
}
function drawAmbient(c, theme, cam, t, VW, B) {
  const rnd = n => { const x = Math.sin(n*127.1)*43758.5453; return x - Math.floor(x); };
  // plane crossing the sky
  if (theme !== 'burullus') { const per = 1500, ph = (t % per) / per; if (ph < 0.6) { const px = -80 + ph/0.6*(VW+160), py = 60 + 30*Math.sin(Math.floor(t/per)); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(px, py, 16, 2.6, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(px-3, py); c.lineTo(px-9, py-8); c.lineTo(px-5, py); c.fill(); c.beginPath(); c.moveTo(px-3, py); c.lineTo(px-9, py+8); c.lineTo(px-5, py); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(px-90, py-0.6, 74, 1.4); } }
  // birds
  for (let i = 0; i < 4; i++) { const bx = ((t*0.5 + i*230 - cam*0.15) % (VW+200)) - 100, by = 90 + i*22 + Math.sin(t*0.06+i)*6, wf = Math.sin(t*0.25+i)*4; c.strokeStyle = 'rgba(30,30,40,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(bx-6, by+wf); c.quadraticCurveTo(bx-3, by-3, bx, by); c.quadraticCurveTo(bx+3, by-3, bx+6, by+wf); c.stroke(); }
  const road = theme === 'desouk' || theme === 'city' || theme === 'fuwwah';
  if (road) for (let i = 0; i < 4; i++) { // cars
    const dir = i%2 ? -1 : 1, sp = 1.1 + rnd(i)*1.2, per = VW + 400, cx = (((t*sp*dir + i*260 - cam*0.5) % per) + per) % per - 200, cy = B - 10 - (i%2)*3;
    const col = ['#e53935','#fdd835','#1e88e5','#eeeeee','#43a047'][i%5];
    c.fillStyle = col; c.beginPath(); c.roundRect(cx-22, cy-12, 44, 10, 3); c.fill(); c.beginPath(); c.roundRect(cx-12, cy-20, 24, 10, 4); c.fill();
    c.fillStyle = 'rgba(190,230,255,.9)'; c.fillRect(cx-9, cy-18, 8, 6); c.fillRect(cx+1, cy-18, 8, 6);
    c.fillStyle = '#222'; c.beginPath(); c.arc(cx-12, cy-2, 4, 0, 7); c.arc(cx+12, cy-2, 4, 0, 7); c.fill();
    c.fillStyle = dir > 0 ? '#fff6b0' : '#ff5a5a'; c.fillRect(dir > 0 ? cx+20 : cx-22, cy-9, 2, 3);
  }
  const walkers = theme === 'desouk' || theme === 'city' || theme === 'fuwwah' || theme === 'baltim';
  if (walkers) for (let i = 0; i < 6; i++) { // people walking
    const dir = i%2 ? -1 : 1, per = VW + 300, px = (((t*0.5*dir + i*170 - cam*0.7) % per) + per) % per - 150, py = B + 2, ph = Math.sin(t*0.18*dir + i)*3;
    const cl = ['#c0392b','#2980b9','#8e44ad','#16a085','#d35400','#2c3e50'][i];
    c.fillStyle = '#2b2b3b'; c.fillRect(px-3+ph, py-9, 2.6, 9); c.fillRect(px+0.5-ph, py-9, 2.6, 9);
    c.fillStyle = cl; c.beginPath(); c.roundRect(px-4, py-20, 8, 12, 2); c.fill(); c.fillStyle = '#e0b48a'; c.beginPath(); c.arc(px, py-24, 3.6, 0, 7); c.fill();
    c.fillStyle = i%3 === 0 ? '#fff' : '#222'; c.beginPath(); c.arc(px, py-26, 3.6, Math.PI, 0); c.fill();
  }
  if (false) for (let i = 0; i < 3; i++) { // boats
    const bx = (((t*0.25 + i*340 - cam*0.2) % (VW+300)) + VW+300) % (VW+300) - 150, by = B - 52 + i*10 + Math.sin(t*0.04+i)*2;
    c.fillStyle = '#5a3a1e'; c.beginPath(); c.moveTo(bx-18, by); c.lineTo(bx+18, by); c.lineTo(bx+12, by+7); c.lineTo(bx-12, by+7); c.fill();
    c.fillStyle = '#f4f4f4'; c.beginPath(); c.moveTo(bx, by-1); c.lineTo(bx, by-30); c.lineTo(bx+16, by-2); c.fill();
  }
}
function drawScene(c, theme, cam, t, VW, VH) {
  const sc = SCENES[theme] || SCENES.desouk;
  const g = c.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, sc.sky1); g.addColorStop(1, sc.sky2);
  c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  const wrap = (x, period) => ((x % period) + period) % period - 220;
  const B = 384; // ground top line
  drawFarLayer(c, theme, cam, t, VW, B);
  const ph = photoFor(theme);
  if (ph) { // real photo backdrop (Wikimedia Commons), parallax
    const w = ph.width * B / ph.height, tw = 2 * w, tile = photoTile(theme, ph, w, B), off = -((cam*0.22) % tw);
    c.drawImage(tile, off, 0, tw, B); c.drawImage(tile, off + tw, 0, tw, B); if (off + 2*tw < VW) c.drawImage(tile, off + 2*tw, 0, tw, B);
    c.fillStyle = 'rgba(0,0,0,.0)'; c.fillRect(0, 0, VW, B);
    drawAmbient(c, theme, cam, t, VW, B);
    drawNearLayer(c, theme, cam, t, VW, B, VH);
    const vg2 = c.createRadialGradient(VW/2, VH/2, VH*0.5, VW/2, VH/2, VW*0.7); vg2.addColorStop(0, 'rgba(0,0,0,0)'); vg2.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = vg2; c.fillRect(0, 0, VW, VH);
    dayLight(c, theme, VW, VH);
    return sc;
  }
  if (theme === 'burullus') {
    c.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { c.globalAlpha = .4 + (i%3)*.2; c.fillRect((i*83) % VW, (i*47) % 220, 2, 2); } c.globalAlpha = 1;
    c.fillStyle = '#f6f0c8'; c.beginPath(); c.arc(640, 90, 34, 0, 7); c.fill(); c.fillStyle = sc.sky2; c.beginPath(); c.arc(652, 82, 30, 0, 7); c.fill();
    c.fillStyle = '#1a2a50'; c.fillRect(0, B-120, VW, 130);
    c.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 12; i++) c.fillRect(wrap(i*90 - cam*0.3 + Math.sin(t*0.03+i)*10, 1100)+220, B-110+(i%4)*24, 40, 3);
    c.strokeStyle = '#3d6b4f'; c.lineWidth = 3;
    for (let i = 0; i < 30; i++) { const x = wrap(i*60 - cam*0.5, 1800)+220; c.beginPath(); c.moveTo(x, B+6); c.lineTo(x+Math.sin(t*0.04+i)*4, B-40-(i%4)*10); c.stroke(); }
  } else if (theme === 'baltim') {
    c.fillStyle = '#fff6b0'; c.beginPath(); c.arc(130, 90, 36, 0, 7); c.fill();
    c.fillStyle = '#1e8fe0'; c.fillRect(0, B-90, VW, 100);
    c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 14; i++) { const x = wrap(i*110 - cam*0.2 + t*0.5, 1540)+220; c.fillRect(x, B-80+(i%4)*20, 50, 3); }
    const lx = wrap(300 - cam*0.4, 1400)+220; c.fillStyle = '#fff'; artPoly(c, [lx, B, lx+12, B-130, lx+28, B-130, lx+40, B], '#f4f4f4'); c.fillStyle = '#e03a3a'; c.fillRect(lx+9, B-90, 26, 14); c.fillRect(lx+12, B-52, 18, 12); c.fillStyle = '#ffd400'; c.fillRect(lx+12, B-150, 16, 20);
    for (let i = 0; i < 4; i++) artPalm(c, wrap(i*330 - cam*0.6, 1320)+220, B+4, 1, '#2e9e3e');
  } else if (theme === 'city') {
    for (let i = 0; i < 9; i++) artBuilding(c, wrap(i*130 - cam*0.35, 1170)+220, B+6, 80+(i%3)*20, 120+(i*53)%110, '#8a93ad', '#ffe9a0');
    for (let i = 0; i < 6; i++) artBuilding(c, wrap(i*190 - cam*0.55 + 60, 1140)+220, B+6, 90, 70+(i*31)%60, '#6c7490', '#ffd470');
    artMosque(c, wrap(400 - cam*0.45, 1500)+220, B+6, 1.2, '#7f8ba8', '#ffe9a0');
  } else if (theme === 'desouk') {
    c.fillStyle = '#7ccf6a'; for (let i = 0; i < 8; i++) { const x = wrap(i*240 - cam*0.25, 1920)+220; c.beginPath(); c.arc(x, B+30, 140, Math.PI, 0); c.fill(); }
    artMosque(c, wrap(420 - cam*0.4, 1600)+220, B+6, 1.5, '#f3ecd8', '#3b8fd0');
    for (let i = 0; i < 4; i++) artPalm(c, wrap(i*360 - cam*0.6, 1440)+220, B+4, 1, '#2e9e3e');
  } else { // fuwwah
    c.fillStyle = '#ffe8a0'; c.beginPath(); c.arc(660, 100, 40, 0, 7); c.fill();
    c.fillStyle = '#4aa0c8'; c.fillRect(0, B-30, VW, 40);
    for (let i = 0; i < 6; i++) artMosque(c, wrap(i*330 - cam*0.35, 1980)+220, B-30, 1+(i%2)*0.3, i%2 ? '#d9b27a' : '#c99a5c', '#4a3a2a');
    for (let i = 0; i < 5; i++) artPalm(c, wrap(i*290 - cam*0.55 + 80, 1450)+220, B+4, 1, '#3a8e3a');
    const bx = wrap(200 - cam*0.2 + t*0.3, 1200)+220; c.fillStyle = '#6b3a1e'; artPoly(c, [bx, B-4, bx+60, B-4, bx+48, B+8, bx+8, B+8], '#6b3a1e'); c.fillStyle = '#fff'; artPoly(c, [bx+30, B-4, bx+30, B-50, bx+58, B-6], '#f6f6f6');
  }
  drawAmbient(c, theme, cam, t, VW, B);
  drawNearLayer(c, theme, cam, t, VW, B, VH);
  // atmosphere: horizon haze + soft sun glow + vignette
  const hz = c.createLinearGradient(0, B-120, 0, B+4); hz.addColorStop(0, 'rgba(255,255,255,0)'); hz.addColorStop(1, theme === 'burullus' ? 'rgba(120,80,160,.35)' : 'rgba(255,255,255,.35)');
  c.fillStyle = hz; c.fillRect(0, B-120, VW, 124);
  const vg = c.createRadialGradient(VW/2, VH/2, VH*0.45, VW/2, VH/2, VW*0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)');
  c.fillStyle = vg; c.fillRect(0, 0, VW, VH);
  dayLight(c, theme, VW, VH);
  return sc;
}
// ---- anime-style human character (22x30 hitbox, head drawn bigger) ----
function drawCharacter(c, ch, x, y, face, t, st) {
  st = st || {};
  const f = face || 1, run = st.run ? Math.sin(t*0.5)*3 : 0, air = st.air;
  c.save(); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(Math.round(x+11), Math.round(y+31), 12, 3, 0, 0, 7); c.fill(); c.restore();
  c.save(); c.translate(Math.round(x+11), Math.round(y+30)); c.scale(f*1.3, 1.3); c.translate(0, -30); c.lineJoin = 'round';
  if (ch.style === 'ponytail' || ch.style === 'long') { // back hair
    c.fillStyle = ch.hair; c.beginPath(); c.ellipse(-9, 14 + Math.sin(t*0.2)*1, 5, ch.style==='long'?14:9, 0.2, 0, 7); c.fill();
  }
  // legs
  c.fillStyle = '#2b3350'; c.fillRect(-7, 22, 6, 8 + (air?-2:0)); c.fillRect(1, 22, 6, 8);
  if (run && !air) { c.fillStyle = '#1b2036'; c.fillRect(-7+run*0.5, 27, 7, 3); c.fillRect(1-run*0.5, 27, 7, 3); }
  c.fillStyle = ch.accent; c.fillRect(-7, 28, 6, 2); c.fillRect(1, 28, 6, 2);
  // body
  c.fillStyle = ch.outfit; c.fillRect(-8, 12, 16, 12); c.fillStyle = ch.accent; c.fillRect(-8, 19, 16, 3);
  c.fillStyle = ch.skin; c.fillRect(7, 14 + (st.atk?-3:0), 5, 4); // arm
  // head
  c.fillStyle = ch.skin; c.beginPath(); c.ellipse(0, 6, 10, 10, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,20,30,.7)'; c.lineWidth = 1.2; c.stroke();
  c.fillStyle = 'rgba(255,120,120,.35)'; c.beginPath(); c.ellipse(5, 11, 3, 1.8, 0, 0, 7); c.fill();
  // eye (big anime eye)
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(4, 7, 4.2, 5, 0, 0, 7); c.fill();
  c.fillStyle = ch.eye; c.beginPath(); c.ellipse(5, 7.5, 3, 4, 0, 0, 7); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.ellipse(5.3, 7.8, 1.6, 2.4, 0, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.fillRect(4, 5, 2, 2);
  c.fillStyle = '#c4694a'; c.fillRect(6, 13, 3, 1);
  // hair
  c.fillStyle = ch.hair;
  if (ch.style === 'spiky') { artPoly(c, [-11,5,-10,-6,-6,-3,-5,-11,-1,-5,3,-12,5,-4,10,-8,9,1,10,3,6,-1,-2,1,-8,2], ch.hair); }
  else { c.beginPath(); c.ellipse(-1, 0, 11, 8, 0, Math.PI, 0); c.fill(); c.fillRect(-11, 0, 5, 8); artPoly(c, [-2,-1,2,-1,6,3,2,2], ch.hair); }
  if (ch.style === 'ponytail') { c.fillStyle = ch.accent; c.fillRect(-11, 1, 3, 3); }
  c.restore();
}
function drawWeaponHeld(c, w, x, y, face, atkT) {
  if (!w) return; const f = face || 1;
  c.save(); c.translate(Math.round(x+11), Math.round(y+16)); c.scale(f, 1);
  if (w.kind === 'melee') {
    const a = atkT > 0 ? -1.3 + (1 - atkT/10)*2.2 : -0.5;
    c.rotate(a); c.fillStyle = w.col; c.fillRect(6, -2, w.range-8, 4);
    c.fillStyle = '#6b3a1e'; c.fillRect(4, -3, 5, 6);
    if (atkT > 0) { c.rotate(0); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(-6, 0, w.range-6, -0.3, 0.6); c.stroke(); }
  } else { c.fillStyle = w.col; c.beginPath(); c.arc(11, 0, 4, 0, 7); c.fill(); }
  c.restore();
}
function drawEnemyArt(c, e, t, camx) {
  const x = Math.round(e.x - camx), y = Math.round(e.y), k = (e.kind || 0) % 50;
  const pal = [['#e8913a','#a85a14'],['#3fb7a8','#1f7a70'],['#e5484d','#9a1f2a'],['#8d98a8','#4c5668'],['#4a8fe8','#2557a8'],
               ['#f7f7f2','#b9b9ab'],['#c9903f','#7a4a1e'],['#5fa8d3','#255e7a'],['#ffd400','#2a2a2a'],['#e8e0cc','#9a8f74'],
               ['#5fbb46','#226b1e'],['#2f7a52','#153f28'],['#f6f6f0','#a8a89c'],['#c2c93e','#5f6a12'],['#e79a3c','#8a4a12'],
               ['#59b7d8','#1e5a7a'],['#e8603c','#8a2412'],['#ffffff','#a8b4c0'],['#e88ab8','#8a2a5a'],['#9a6ad8','#4a2a8a'],['#b98a4a','#6b4a1e'],['#f2d21e','#3a3a10'],['#6fae4a','#2a5a1a'],['#8a6a4a','#4a3018'],['#5a4a6a','#241a2a'],['#e0a34a','#8a5a1a'],['#c8ccd4','#6a7280'],['#6fc44a','#2a6a1e'],['#3ad0e0','#1a7a8a'],['#c25a2a','#6a2a10'],['#e05a2a','#7a2410'],['#7fae4a','#3a5a1a'],['#f0e2b0','#8a7a3a'],['#8a6a4a','#4a3018'],['#5a7a4a','#2a3a1a'],['#8a8f99','#3a3f4a'],['#f4f6f8','#9aa4b0'],['#7fbf5a','#2f5a1e'],['#5a3a8a','#2a1a4a'],['#d9b06a','#8a6a30'],['#ffffff','#9aa8b8'],['#7a4aa8','#3a1a5a'],['#e8a03a','#8a5a14'],['#4aa8d8','#1a5a7a'],['#f06a3a','#8a2a10'],['#c8b06a','#6a5a2a'],['#8a5a3a','#4a2a18'],['#d9c08a','#8a7a4a'],['#3a3a4a','#16161e'],['#a83a2a','#5a1a10']][k];
  if (!e.alive) { if (e.sq < 20) { c.fillStyle = pal[0]; c.fillRect(x-2, y+18, e.w+4, 6); c.fillStyle = pal[1]; c.fillRect(x-2, y+22, e.w+4, 2); } return; }
  const w = Math.sin(t*0.3)*2, d = Math.sign(e.vx) || 1, bob = Math.sin(t*0.2+e.x)*1.2;
  c.save(); c.translate(x+13, y+12+bob);
  // shadow-outline body
  const body = (rx, ry) => { c.fillStyle = pal[1]; c.beginPath(); c.ellipse(0, 1, rx+2, ry+2, 0, 0, 7); c.fill(); const g = c.createRadialGradient(-4, -6, 2, 0, 0, rx+4); g.addColorStop(0, '#fff8'); g.addColorStop(.25, pal[0]); g.addColorStop(1, pal[1]); c.fillStyle = pal[0]; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill(); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill(); };
  const eyes = (ang) => { for (const ex of [-6, 6]) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ex, -3, 4.2, 5, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex+d*1.5, -2, 2.4, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(ex+d*1.5-1, -4, 1.5, 1.5); c.fillStyle = pal[1]; c.fillRect(ex-5, -9+(ang||0)*(ex<0?1:-1), 10, 2.5); } };
  if (k === 0) { // golden scarab
    body(14, 12); c.fillStyle = '#ffd400'; c.beginPath(); c.ellipse(0, 4, 10, 6, 0, 0, 7); c.fill(); c.strokeStyle = pal[1]; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -2); c.lineTo(0, 10); c.stroke();
    c.fillStyle = pal[1]; c.fillRect(-12, 10, 5, 4+w); c.fillRect(7, 10, 5, 4-w); c.fillRect(-4, 11, 3, 3-w); c.fillRect(1, 11, 3, 3+w); eyes(1);
    c.strokeStyle = pal[1]; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -11); c.lineTo(-9, -17); c.moveTo(5, -11); c.lineTo(9, -17); c.stroke();
  } else if (k === 1) { // turbaned ghost
    body(13, 13); c.fillStyle = pal[0]; for (let q = -2; q <= 2; q++) { c.beginPath(); c.arc(q*5, 12+Math.sin(t*0.3+q)*1.5, 3.2, 0, 7); c.fill(); }
    c.fillStyle = '#f4efe3'; c.beginPath(); c.ellipse(0, -11, 11, 6, 0, 0, 7); c.fill(); c.fillStyle = '#d9d0bb'; c.beginPath(); c.arc(3, -12, 4, 0, 7); c.fill(); eyes(2);
    c.fillStyle = '#2a0a25'; c.beginPath(); c.ellipse(0, 6, 4, 2.5+Math.abs(w)*0.3, 0, 0, 7); c.fill();
  } else if (k === 2) { // crab
    body(14, 10); const cl = Math.sin(t*0.25)*3; c.fillStyle = pal[0]; c.strokeStyle = pal[1]; c.lineWidth = 1.5;
    for (const s of [-1, 1]) { c.beginPath(); c.arc(s*17, -6-cl*s*0.5, 6, 0, 7); c.fill(); c.stroke(); c.fillStyle = pal[1]; c.fillRect(s*17-1, -6-cl*s*0.5-6, 2, 6); c.fillStyle = pal[0]; for (let l = 0; l < 3; l++) c.fillRect(s*(8+l*3)-1, 8, 2, 6+(l%2?w:-w)); }
    eyes(3);
  } else if (k === 3) { // gadget robot
    c.fillStyle = pal[1]; c.fillRect(-14, -13, 28, 27); c.fillStyle = pal[0]; c.fillRect(-12, -11, 24, 23); c.fillStyle = '#c5ced9'; c.fillRect(-12, -11, 24, 6);
    c.fillStyle = '#111'; c.fillRect(-9, -3, 18, 9); c.fillStyle = (t>>3)&1 ? '#ff5050' : '#ffb0b0'; c.fillRect(-7+d*2, 0, 5, 3); c.fillRect(2+d*2, 0, 5, 3);
    c.strokeStyle = pal[1]; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -13); c.lineTo(0, -19); c.stroke(); c.fillStyle = '#ff5050'; c.beginPath(); c.arc(0, -20, 2.5, 0, 7); c.fill();
    c.fillStyle = pal[1]; c.fillRect(-12, 13, 8, 3+w); c.fillRect(4, 13, 8, 3-w);
  } else if (k === 4) { // jelly-fish of the lake
    body(13, 12); c.strokeStyle = pal[0]; c.lineWidth = 3; for (let q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(q*5, 8); c.quadraticCurveTo(q*5+Math.sin(t*0.25+q)*4, 14, q*5, 19); c.stroke(); }
    c.fillStyle = '#9fe7ff'; for (const [px, py] of [[-6, -8], [5, -9], [0, -11]]) { c.beginPath(); c.arc(px, py, 1.6, 0, 7); c.fill(); } eyes(2);
    c.fillStyle = '#12306b'; c.beginPath(); c.arc(0, 6, 2.4, 0, 7); c.fill();
  } else if (k === 5) { // angry cotton boll (Gharbia)
    body(13, 12); c.fillStyle = '#fbfbf6';
    for (let q = 0; q < 7; q++) { const a = q*0.9 + t*0.02; c.beginPath(); c.arc(Math.cos(a)*6, Math.sin(a)*6 - 1, 7, 0, 7); c.fill(); }
    c.fillStyle = '#ebe9dd'; c.beginPath(); c.arc(0, 3, 8, 0, 7); c.fill();
    c.fillStyle = '#3f8f4a'; for (let q = -1; q <= 1; q++) { c.beginPath(); c.ellipse(q*8, 12, 4, 2.6, q*0.5, 0, 7); c.fill(); }
    c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(-5, -3, 2.8, 0, 7); c.fill(); c.beginPath(); c.arc(5, -3, 2.8, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-6, -4, 1.6, 1.6); c.fillRect(4, -4, 1.6, 1.6);
    c.strokeStyle = '#8a8a78'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-9, -9); c.lineTo(-2, -7); c.moveTo(9, -9); c.lineTo(2, -7); c.stroke();
  } else if (k === 6) { // weaving shuttle (El Mahalla)
    body(15, 9);
    c.fillStyle = '#7a4a1e'; c.beginPath(); if (c.roundRect) c.roundRect(-17, -7, 34, 14, 7); else c.rect(-17, -7, 34, 14); c.fill();
    c.fillStyle = '#c9903f'; c.beginPath(); if (c.roundRect) c.roundRect(-14, -5, 28, 10, 5); else c.rect(-14, -5, 28, 10); c.fill();
    c.fillStyle = '#e8e2d0'; for (let q = -1; q <= 1; q++) c.fillRect(q*8-2, -7, 4, 14);
    c.fillStyle = '#5a5f6a'; c.fillRect(15, -3, 6, 6); c.fillRect(-21, -3, 6, 6);
    c.fillStyle = '#ff4d6d'; c.beginPath(); c.arc(0, -8, 3, 0, 7); c.fill();
    eyes(1);
  } else if (k === 7) { // Nile fish
    body(14, 9);
    c.fillStyle = pal[1]; c.beginPath(); c.moveTo(-13, 0); c.lineTo(-25, -8+Math.sin(t*0.3)*2); c.lineTo(-25, 8-Math.sin(t*0.3)*2); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 1.4; for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(-6+q*7, -7); c.lineTo(-6+q*7, 7); c.stroke(); }
    c.strokeStyle = '#e8eef5'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(12, 4); c.quadraticCurveTo(20, 7, 25, 3+Math.sin(t*0.2)*2); c.stroke();
    eyes(2);
  } else if (k === 8) { // wasp
    body(11, 11);
    c.fillStyle = '#2a2a2a'; for (let q = -1; q <= 1; q++) { c.beginPath(); c.ellipse(q*3, 4, 3, 5, 0, 0, 7); c.fill(); }
    const fl = Math.sin(t*0.9)*0.5;
    c.fillStyle = 'rgba(235,245,255,.78)'; c.beginPath(); c.ellipse(-7, -10, 8, 4, -0.5+fl, 0, 7); c.fill(); c.beginPath(); c.ellipse(7, -10, 8, 4, 0.5-fl, 0, 7); c.fill();
    c.strokeStyle = '#c9a227'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 10); c.lineTo(0, 15); c.stroke();
    c.fillStyle = '#c9a227'; c.beginPath(); c.moveTo(0, 15); c.lineTo(5, 20); c.lineTo(-5, 20); c.fill();
    eyes(2);
  } else if (k === 10) { // nile frog
    body(13, 10);
    c.fillStyle = pal[0]; c.beginPath(); c.arc(-7, -10, 5, 0, 7); c.fill(); c.beginPath(); c.arc(7, -10, 5, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-7, -10, 3.2, 0, 7); c.fill(); c.beginPath(); c.arc(7, -10, 3.2, 0, 7); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(-7 + d, -10, 1.8, 0, 7); c.fill(); c.beginPath(); c.arc(7 + d, -10, 1.8, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2; c.beginPath(); c.arc(0, 2, 8, 0.25, Math.PI - 0.25); c.stroke();
    c.fillStyle = pal[1]; c.fillRect(-13, 8, 6, 3 + w); c.fillRect(7, 8, 6, 3 - w);
  } else if (k === 11) { // young nile crocodile
    body(15, 8);
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-16, 0); c.lineTo(-24, -4 + w); c.lineTo(-16, 5); c.fill();
    c.fillStyle = pal[1]; c.beginPath(); c.roundRect ? c.roundRect(2, 2, 16, 6, 3) : c.rect(2, 2, 16, 6); c.fill();
    c.fillStyle = '#fff'; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(5 + q*3.6, 8); c.lineTo(7 + q*3.6, 11); c.lineTo(9 + q*3.6, 8); c.fill(); }
    eyes(1);
    c.fillStyle = pal[1]; for (let q = -2; q <= 2; q++) { c.fillRect(q*5, -7, 2.5, 2.5); }
  } else if (k === 12) { // ibis bird
    body(11, 11);
    c.strokeStyle = '#e0c060'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(6, 0); c.quadraticCurveTo(18, 2, 20, 10); c.stroke();
    c.fillStyle = '#111'; c.beginPath(); c.arc(20, 10, 2, 0, 7); c.fill();
    c.fillStyle = pal[1]; c.beginPath(); c.ellipse(-4, 4, 7, 4, -0.3, 0, 7); c.fill();
    c.strokeStyle = '#d8a040'; c.lineWidth = 2; c.beginPath(); c.moveTo(-3, 11); c.lineTo(-5, 18); c.moveTo(3, 11); c.lineTo(2, 18); c.stroke();
    eyes(1);
  } else if (k === 13) { // locust
    body(11, 9);
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-3, -3, 9, 5, -0.35, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-6, 7); c.lineTo(-13, 12 + w); c.lineTo(-3, 11); c.stroke();
    c.beginPath(); c.moveTo(6, 7); c.lineTo(13, 12 - w); c.lineTo(3, 11); c.stroke();
    c.beginPath(); c.moveTo(4, -8); c.quadraticCurveTo(14, -14, 18, -8); c.moveTo(2, -8); c.quadraticCurveTo(10, -18, 15, -13); c.stroke();
    eyes(1);
  } else if (k === 14) { // delta fox
    body(12, 11);
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-10, -8); c.lineTo(-12, -19); c.lineTo(-2, -11); c.fill();
    c.beginPath(); c.moveTo(10, -8); c.lineTo(12, -19); c.lineTo(2, -11); c.fill();
    c.fillStyle = '#fff6ea'; c.beginPath(); c.ellipse(0, 4, 6, 4.5, 0, 0, 7); c.fill();
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(0, 2, 2, 0, 7); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-12, 2); c.quadraticCurveTo(-24, -2 + w*2, -18, 10); c.quadraticCurveTo(-16, 4, -12, 8); c.fill();
    c.fillStyle = '#fff6ea'; c.beginPath(); c.arc(-18, 9, 3, 0, 7); c.fill();
    eyes(1);
  } else if (k === 15) { // nile fish
    body(14, 9);
    c.fillStyle = pal[1]; c.beginPath(); c.moveTo(-14, 0); c.lineTo(-24, -8 + w); c.lineTo(-24, 8 + w); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-2, -9); c.lineTo(2, -18); c.lineTo(6, -8); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5;
    for (let q = -1; q <= 2; q++) { c.beginPath(); c.moveTo(q*4, -7); c.quadraticCurveTo(q*4 + 3, 0, q*4, 7); c.stroke(); }
    eyes(1);
  } else if (k === 16) { // crab
    body(13, 10);
    c.fillStyle = pal[0]; c.beginPath(); c.arc(-13, -4, 6, 0, 7); c.fill(); c.beginPath(); c.arc(13, -4, 6, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 3; c.beginPath(); c.moveTo(-9, -6); c.lineTo(-15, -10); c.moveTo(9, -6); c.lineTo(15, -10); c.stroke();
    c.fillStyle = '#fff'; for (const ex of [-5, 5]) { c.beginPath(); c.arc(ex, -6, 3.4, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex, -6, 1.8, 0, 7); c.fill(); c.fillStyle = '#fff'; }
    c.strokeStyle = pal[1]; c.lineWidth = 2.4;
    for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(q*7, 8); c.lineTo(q*10, 13 + w); c.stroke(); }
  } else if (k === 17) { // seagull
    body(11, 11);
    c.fillStyle = pal[1]; const fl = Math.sin(t*0.5)*0.6;
    c.beginPath(); c.ellipse(-9, -6, 10, 4, -0.5 + fl, 0, 7); c.fill(); c.beginPath(); c.ellipse(9, -6, 10, 4, 0.5 - fl, 0, 7); c.fill();
    c.fillStyle = '#ffb733'; c.beginPath(); c.moveTo(9, 0); c.lineTo(19, 3); c.lineTo(9, 6); c.fill();
    c.strokeStyle = '#ffb733'; c.lineWidth = 2; c.beginPath(); c.moveTo(-3, 10); c.lineTo(-4, 16); c.moveTo(3, 10); c.lineTo(4, 16); c.stroke();
    c.fillStyle = '#111'; c.beginPath(); c.arc(5, -4, 2.2, 0, 7); c.fill(); c.beginPath(); c.arc(-5, -4, 2.2, 0, 7); c.fill();
  } else if (k === 18) { // jellyfish
    c.globalAlpha = 0.85; body(12, 9); c.globalAlpha = 1;
    c.strokeStyle = pal[0]; c.lineWidth = 2.2;
    for (let q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(q*4, 7); c.quadraticCurveTo(q*4 + Math.sin(t*0.3+q)*4, 14, q*4 - 2, 19); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-3, -3, 5, 3, -0.3, 0, 7); c.fill();
    c.fillStyle = '#111'; for (const ex of [-4, 4]) { c.beginPath(); c.arc(ex, -1, 2, 0, 7); c.fill(); }
  } else if (k === 19) { // octopus
    body(11, 10);
    c.strokeStyle = pal[0]; c.lineWidth = 3;
    for (let q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(q*4, 7); c.quadraticCurveTo(q*5 + Math.sin(t*0.25+q)*5, 13, q*4, 18); c.stroke(); }
    c.fillStyle = '#fff'; for (const ex of [-5, 5]) { c.beginPath(); c.ellipse(ex, -4, 3.6, 4.4, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex, -3, 2, 0, 7); c.fill(); c.fillStyle = '#fff'; }
  } else if (k === 20) { // field mouse (Sharqia)
    body(12, 9); c.fillStyle = pal[0]; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*9, -9, 6, 7, s*0.4, 0, 7); c.fill(); }
    c.fillStyle = pal[1]; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*9, -9, 3, 4, s*0.4, 0, 7); c.fill(); }
    eyes(1); c.fillStyle = '#f7b8c8'; c.beginPath(); c.arc(d*13, 1, 2.4, 0, 7); c.fill();
    c.strokeStyle = pal[0]; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-11, 6); c.quadraticCurveTo(-20, 8+Math.sin(t*0.3)*3, -24, 2); c.stroke();
  } else if (k === 21) { // wasp (Sharqia)
    body(12, 10); c.fillStyle = '#2a2a2a'; for (let q = -1; q <= 1; q++) c.fillRect(-10, q*5-1, 20, 3);
    c.fillStyle = 'rgba(220,240,255,.7)'; const wf = Math.sin(t*0.9)*6; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*4, -13, 7, 3+Math.abs(wf)*0.2, s*0.5, 0, 7); c.fill(); }
    eyes(2); c.strokeStyle = '#2a2a2a'; c.lineWidth = 2; c.beginPath(); c.moveTo(11, 4); c.lineTo(17, 9); c.stroke();
  } else if (k === 22) { // snake (Sharqia)
    c.fillStyle = pal[1]; c.beginPath(); c.ellipse(0, 5, 16, 7, 0, 0, 7); c.fill();
    c.fillStyle = pal[0]; for (let q = -2; q <= 2; q++) { c.beginPath(); c.ellipse(q*5, 3+Math.sin(t*0.3+q)*1.2, 4, 5, 0, 0, 7); c.fill(); }
    c.beginPath(); c.ellipse(d*12, -4, 8, 6, 0, 0, 7); c.fill();
    eyes(1); c.strokeStyle = '#e5484d'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(d*18, 0); c.lineTo(d*26, 2+Math.sin(t*0.4)*2); c.stroke();
  } else if (k === 23) { // hawk (Sharqia)
    body(12, 11); const flap = Math.sin(t*0.5)*7;
    c.fillStyle = pal[1]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(s*20, -8-flap, s*24, 6+flap*0.4); c.quadraticCurveTo(s*12, 6, 0, 6); c.fill(); }
    c.fillStyle = '#f2c14e'; c.beginPath(); c.moveTo(d*11, -1); c.lineTo(d*19, 2); c.lineTo(d*11, 5); c.fill();
    eyes(1); c.fillStyle = pal[1]; c.beginPath(); c.moveTo(-6, 9); c.lineTo(0, 15); c.lineTo(6, 9); c.fill();
  } else if (k === 24) { // bat (Sharqia)
    body(11, 10); const bf = Math.sin(t*0.7)*8;
    c.fillStyle = pal[1]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(s*18, -10-bf, s*22, 2); c.quadraticCurveTo(s*14, 2+bf*0.3, s*4, 6); c.fill(); }
    c.fillStyle = pal[0]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s*7, -10); c.lineTo(s*9, -17); c.lineTo(s*3, -12); c.fill(); }
    eyes(2); c.fillStyle = '#fff'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s*3, 5); c.lineTo(s*5, 9); c.lineTo(s*1, 7); c.fill(); }
  } else if (k === 25) { // street cat (Qalyubia)
    body(13, 10); c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-11, -8); c.lineTo(-6, -19); c.lineTo(-2, -9); c.fill();
    c.beginPath(); c.moveTo(2, -9); c.lineTo(6, -19); c.lineTo(11, -8); c.fill();
    c.strokeStyle = pal[0]; c.lineWidth = 3; c.beginPath(); c.moveTo(-12, 5); c.quadraticCurveTo(-22, 2+Math.sin(t*0.4)*6, -20, -6); c.stroke();
    eyes(1); c.fillStyle = '#f7b8c8'; c.beginPath(); c.arc(d*14, 2, 2, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 1; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(d*13, 3); c.lineTo(d*22, 3+s*4); c.stroke(); }
  } else if (k === 26) { // pigeon (Qalyubia)
    body(12, 10); const pw = Math.sin(t*0.6)*8;
    c.fillStyle = pal[1]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -2); c.quadraticCurveTo(s*16, -6-pw, s*20, 4); c.quadraticCurveTo(s*10, 5, 0, 6); c.fill(); }
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(0, -10, 7, 6, 0, 0, 7); c.fill();
    c.fillStyle = '#6a7280'; c.beginPath(); c.arc(d*9, -12, 4, 0, 7); c.fill();
    c.fillStyle = '#f2c14e'; c.beginPath(); c.moveTo(d*12, -12); c.lineTo(d*18, -10); c.lineTo(d*12, -8); c.fill();
    eyes(1); c.fillStyle = '#9ad7c8'; c.beginPath(); c.ellipse(0, -3, 6, 3, 0, 0, 7); c.fill();
  } else if (k === 27) { // frog (Qalyubia)
    body(14, 9); const hop = Math.abs(Math.sin(t*0.3))*3;
    c.fillStyle = pal[1]; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*11, 8-hop, 6, 4, 0, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; for (const ex of [-6, 6]) { c.beginPath(); c.arc(ex, -9, 5, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex+d, -8, 2.4, 0, 7); c.fill(); c.fillStyle = '#fff'; }
    c.strokeStyle = pal[1]; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, 3); c.quadraticCurveTo(0, 7, 4, 3); c.stroke();
  } else if (k === 28) { // dragonfly (Qalyubia)
    c.fillStyle = pal[1]; c.beginPath(); c.ellipse(0, 2, 14, 5, 0, 0, 7); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(d*9, 0, 6, 5, 0, 0, 7); c.fill();
    const dw = Math.sin(t*1.1)*5;
    c.fillStyle = 'rgba(210,240,255,.55)'; for (const s of [-1, 1]) { for (const off of [-6, 4]) { c.beginPath(); c.ellipse(off, -6-dw*0.3, 11, 3.4, s*0.35, 0, 7); c.fill(); } }
    for (const ex of [d*10, d*6]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, -1, 2.6, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex, -1, 1.4, 0, 7); c.fill(); }
    c.strokeStyle = pal[1]; c.lineWidth = 2; c.beginPath(); c.moveTo(-13, 3); c.lineTo(-19, 6+Math.sin(t*0.4)*2); c.stroke();
  } else if (k === 29) { // scorpion (Qalyubia)
    body(11, 8); c.fillStyle = pal[1];
    for (let q = -2; q <= 2; q++) { c.beginPath(); c.ellipse(q*5, 5, 3.4, 3, 0, 0, 7); c.fill(); }
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(0, -2, 9, 7, 0, 0, 7); c.fill();
    c.strokeStyle = pal[0]; c.lineWidth = 3; c.beginPath(); c.moveTo(-8, -3); c.quadraticCurveTo(-18, -6, -14, -15); c.stroke();
    c.fillStyle = '#f2c14e'; c.beginPath(); c.arc(-14, -17, 3.4, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s*8, 4); c.lineTo(s*14, 9); c.stroke(); }
    for (const ex of [-4, 4]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, -5, 3, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex, -4, 1.6, 0, 7); c.fill(); }
  } else if (k === 30) { // rooster (Menoufia)
    body(12, 10);
    c.fillStyle = '#c0392b'; c.beginPath(); c.ellipse(0, -12, 5, 7, 0, 0, 7); c.fill();
    c.fillStyle = '#e05a2a'; c.beginPath(); c.arc(0, -19, 3.4, 0, 7); c.fill();
    c.fillStyle = '#f2c14e'; c.beginPath(); c.moveTo(d*9, -12); c.lineTo(d*19, -8); c.lineTo(d*9, -4); c.fill();
    c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(-12, -2); c.quadraticCurveTo(-22, -8 + Math.sin(t*0.3)*4, -18, -16); c.quadraticCurveTo(-16, -6, -10, -4); c.fill();
    eyes(1); c.fillStyle = '#f2c14e'; c.fillRect(-4, 9, 3, 4); c.fillRect(3, 9, 3, 4);
  } else if (k === 31) { // lizard (Menoufia)
    body(13, 6);
    c.strokeStyle = pal[1]; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-12, 2); c.quadraticCurveTo(-22, 2 + Math.sin(t*0.4)*4, -26, -2); c.stroke();
    c.fillStyle = pal[0]; for (let q = -2; q <= 2; q++) { c.beginPath(); c.ellipse(q*4, 0, 4, 4.4, 0, 0, 7); c.fill(); }
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(d*11, -1, 7, 5, 0, 0, 7); c.fill();
    for (const sgn of [-1, 1]) { c.strokeStyle = pal[1]; c.lineWidth = 2; c.beginPath(); c.moveTo(sgn*7, 5); c.lineTo(sgn*13, 10 + Math.sin(t*0.5+sgn)*2); c.stroke(); }
    eyes(1); c.strokeStyle = '#e5484d'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(d*17, 1); c.lineTo(d*23, 3); c.stroke();
  } else if (k === 32) { // duck (Menoufia)
    body(13, 9);
    c.fillStyle = '#f0e2b0'; c.beginPath(); c.ellipse(0, -6, 7, 6, 0, 0, 7); c.fill();
    c.fillStyle = '#f7a531'; c.beginPath(); c.moveTo(d*8, -7); c.lineTo(d*17, -5); c.lineTo(d*8, -2); c.fill();
    c.fillStyle = pal[0]; const wf = Math.sin(t*0.5)*5; for (const sgn of [-1, 1]) { c.beginPath(); c.ellipse(sgn*5, 0, 9, 3.4, sgn*0.4 + wf*0.05, 0, 7); c.fill(); }
    eyes(1); c.fillStyle = '#f7a531'; c.fillRect(-4, 8, 3, 4); c.fillRect(2, 8, 3, 4);
  } else if (k === 33) { // hedgehog (Menoufia)
    body(13, 10);
    c.fillStyle = pal[1]; for (let q = -3; q <= 3; q++) { c.beginPath(); c.moveTo(q*4 - 2, -6); c.lineTo(q*4, -19); c.lineTo(q*4 + 2, -6); c.fill(); }
    c.fillStyle = '#f2e3c8'; c.beginPath(); c.ellipse(d*9, 2, 6, 5, 0, 0, 7); c.fill();
    c.fillStyle = '#2a1a12'; c.beginPath(); c.arc(d*15, 3, 2.4, 0, 7); c.fill();
    eyes(1); c.fillStyle = '#f2e3c8'; c.fillRect(-6, 9, 3, 4); c.fillRect(3, 9, 3, 4);
  } else if (k === 34) { // turtle (Menoufia)
    body(14, 8);
    c.fillStyle = pal[1]; c.beginPath(); c.ellipse(0, 0, 13, 8, 0, 0, 7); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(0, -2, 11, 6, 0, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 1.6; for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(q*5, -7); c.lineTo(q*5, 3); c.stroke(); }
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(d*13, 1, 5, 4, 0, 0, 7); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(d*15, -1, 1.8, 0, 7); c.fill();
    c.fillStyle = pal[1]; c.fillRect(-9, 7, 4, 4); c.fillRect(4, 7, 4, 4);
  } else if (k === 35) { // mosquito (Beheira)
    body(9, 8); const mw = Math.sin(t*1.4)*7;
    c.fillStyle = 'rgba(220,235,255,.5)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*4, -10-mw*0.4, 9, 3.2, s*0.5, 0, 7); c.fill(); }
    c.strokeStyle = pal[1]; c.lineWidth = 1.6; for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(q*3, 4); c.lineTo(q*3+d*7, 11+Math.abs(q)*2); c.stroke(); }
    c.strokeStyle = '#4a2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(d*7, -2); c.lineTo(d*15, -5); c.stroke();
    eyes(1); c.fillStyle = pal[1]; c.beginPath(); c.ellipse(0, 6, 3, 2, 0, 0, 7); c.fill();
  } else if (k === 36) { // seagull (Beheira)
    body(12, 9); const gw = Math.sin(t*0.6)*9;
    c.fillStyle = pal[1]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -3); c.quadraticCurveTo(s*20, -8-gw, s*26, 2); c.quadraticCurveTo(s*14, 4, 0, 6); c.fill(); }
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(0, -11, 7, 6, 0, 0, 7); c.fill();
    c.fillStyle = '#f2a03c'; c.beginPath(); c.moveTo(d*8, -11); c.lineTo(d*16, -8); c.lineTo(d*8, -6); c.fill();
    eyes(1); c.fillStyle = pal[1]; c.fillRect(-6, 9, 3, 4); c.fillRect(3, 9, 3, 4);
  } else if (k === 37) { // bolti fish (Beheira)
    body(15, 8); const tw = Math.sin(t*0.5)*4;
    c.fillStyle = pal[1]; c.beginPath(); c.moveTo(-13, 0); c.lineTo(-22, -8+tw); c.lineTo(-22, 8+tw); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 1.4; for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(q*4-2, -7); c.lineTo(q*4+1, 7); c.stroke(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(d*8, -2, 4.6, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(d*9, -2, 2.4, 0, 7); c.fill();
    c.fillStyle = pal[1]; c.beginPath(); c.ellipse(d*13, 3, 4, 2.4, 0.4, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-2, -6, 7, 2.4, -0.3, 0, 7); c.fill();
  } else if (k === 38) { // desert beetle (Beheira)
    body(12, 10);
    c.fillStyle = pal[1]; c.beginPath(); c.ellipse(0, -2, 12, 9, 0, 0, 7); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(0, -3, 10, 7.4, 0, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, 4); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-4, -6, 3.4, 1.8, -0.4, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s*8, 3); c.lineTo(s*13, 9); c.stroke(); c.beginPath(); c.moveTo(s*4, -9); c.lineTo(s*8, -15); c.stroke(); }
    eyes(1);
  } else if (k === 39) { // camel (Beheira)
    body(15, 7);
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(-2, -4, 9, 7, 0, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-9, -4); c.lineTo(-18, -8+Math.sin(t*0.3)*2); c.stroke();
    c.strokeStyle = pal[0]; c.lineWidth = 3.4; c.beginPath(); c.moveTo(d*8, -8); c.lineTo(d*3, -2); c.stroke();
    c.fillStyle = pal[0]; c.beginPath(); c.ellipse(d*11, -10, 5.4, 4.4, 0, 0, 7); c.fill();
    c.fillStyle = pal[1]; for (const lx of [-7, -1, 5, 9]) c.fillRect(lx, 4, 2.6, 8+(Math.abs(lx)%3));
    eyes(1); c.fillStyle = pal[1]; c.beginPath(); c.arc(d*15, -10, 1.6, 0, 7); c.fill();
  } else if (k === 40) { // نورس الميناء (الإسكندرية)
    body(12, 10);
    const fl = Math.sin(t*0.35)*6;
    c.fillStyle = 'rgba(250,250,255,.95)'; c.beginPath(); c.moveTo(-2, -2); c.quadraticCurveTo(-16, -8-fl, -24, 2-fl); c.quadraticCurveTo(-12, 2, -2, 4); c.fill();
    c.beginPath(); c.moveTo(2, -2); c.quadraticCurveTo(16, -8+fl, 24, 2+fl); c.quadraticCurveTo(12, 2, 2, 4); c.fill();
    c.fillStyle = '#f2b93a'; c.beginPath(); c.moveTo(12, 2); c.lineTo(22, 5); c.lineTo(12, 8); c.fill();
    eyes(2);
  } else if (k === 41) { // قنفذ بحري
    body(12, 12);
    c.strokeStyle = pal[1]; c.lineWidth = 2;
    for (let q = 0; q < 12; q++) { const a = q*0.52 + Math.sin(t*0.1)*0.1; c.beginPath(); c.moveTo(Math.cos(a)*9, Math.sin(a)*9); c.lineTo(Math.cos(a)*17, Math.sin(a)*17); c.stroke(); }
    c.fillStyle = '#2a2a3a'; c.beginPath(); c.arc(-4, -2, 2.4, 0, 7); c.fill(); c.beginPath(); c.arc(4, -2, 2.4, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-5, -3, 1.4, 1.4); c.fillRect(3, -3, 1.4, 1.4);
  } else if (k === 42) { // قط الميناء
    body(13, 10);
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-9, -9); c.lineTo(-10, -19); c.lineTo(-2, -11); c.fill();
    c.beginPath(); c.moveTo(9, -9); c.lineTo(10, -19); c.lineTo(2, -11); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-12, 4); c.quadraticCurveTo(-22, 0+Math.sin(t*0.2)*4, -18, -10); c.stroke();
    c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(-5, -3, 2.6, 0, 7); c.fill(); c.beginPath(); c.arc(5, -3, 2.6, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.fillRect(-6, -4, 1.5, 1.5); c.fillRect(4, -4, 1.5, 1.5);
    c.fillStyle = '#f2a0a0'; c.beginPath(); c.arc(0, 3, 2, 0, 7); c.fill();
    c.strokeStyle = '#ddd'; c.lineWidth = 1; for (let q = -1; q <= 1; q += 2) { c.beginPath(); c.moveTo(q*4, 4); c.lineTo(q*12, 3); c.stroke(); }
  } else if (k === 43) { // أخطبوط صغير
    body(12, 11);
    c.strokeStyle = pal[0]; c.lineWidth = 3.5;
    for (let q = -3; q <= 3; q++) { c.beginPath(); c.moveTo(q*4, 6); c.quadraticCurveTo(q*6+Math.sin(t*0.2+q)*5, 13, q*7+Math.sin(t*0.2+q)*4, 18); c.stroke(); }
    eyes(1);
    c.fillStyle = '#fff'; for (const [px,py] of [[-5,-7],[4,-8]]) { c.beginPath(); c.arc(px, py, 1.4, 0, 7); c.fill(); }
  } else if (k === 44) { // سمكة بالون
    body(13, 13);
    c.fillStyle = pal[1]; for (let q = 0; q < 8; q++) { const a = q*0.785; c.beginPath(); c.arc(Math.cos(a)*11, Math.sin(a)*11, 1.6, 0, 7); c.fill(); }
    c.fillStyle = pal[1]; c.beginPath(); c.moveTo(-11, 0); c.lineTo(-20, -6+Math.sin(t*0.3)*2); c.lineTo(-20, 6-Math.sin(t*0.3)*2); c.fill();
    eyes(1);
  } else if (k === 45) { // عقرب صغير (مطروح)
    body(11, 8);
    c.strokeStyle = pal[1]; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-9, 2); c.quadraticCurveTo(-20, 0, -18, -10); c.stroke();
    c.fillStyle = pal[1]; c.beginPath(); c.arc(-18, -12, 3, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 1.8;
    for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(q*5, 6); c.lineTo(q*8-6, 13); c.stroke(); }
    c.beginPath(); c.moveTo(7, 0); c.lineTo(15, -4+Math.sin(t*0.25)*2); c.stroke();
    eyes(2);
  } else if (k === 46) { // ثعبان الرمل
    body(13, 7);
    c.strokeStyle = pal[0]; c.lineWidth = 4; c.beginPath(); c.moveTo(-10, 3);
    for (let q = 1; q <= 5; q++) c.lineTo(-10 - q*5, 3 + Math.sin(t*0.25 + q)*4);
    c.stroke();
    c.fillStyle = '#f2e0a0'; c.beginPath(); c.ellipse(6, 1, 6, 3, 0, 0, 7); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(9, -1, 1.6, 0, 7); c.fill();
    c.strokeStyle = '#e04040'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(12, 3); c.lineTo(19, 4+Math.sin(t*0.4)*3); c.stroke();
  } else if (k === 47) { // جمل غاضب
    body(14, 11);
    c.fillStyle = pal[1]; c.beginPath(); c.arc(0, -7, 7, Math.PI, 0); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.roundRect(8, -12, 6, 14, 3); c.fill();
    c.beginPath(); c.ellipse(13, -14, 6, 4, -0.2, 0, 7); c.fill();
    c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(15, -15, 1.5, 0, 7); c.fill();
    c.strokeStyle = pal[1]; c.lineWidth = 2.5; for (const lx of [-8, -2, 6, 11]) { c.beginPath(); c.moveTo(lx, 6); c.lineTo(lx, 13+Math.sin(t*0.3+lx)*2); c.stroke(); }
  } else if (k === 48) { // فهد صحراوي
    body(13, 9);
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(-9, -8); c.lineTo(-11, -18); c.lineTo(-2, -10); c.fill();
    c.beginPath(); c.moveTo(9, -8); c.lineTo(11, -18); c.lineTo(2, -10); c.fill();
    c.fillStyle = 'rgba(60,40,20,.5)'; for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(-8+q*4, 1+(q%2)*3, 1.6, 0, 7); c.fill(); }
    c.strokeStyle = pal[1]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-12, 4); c.quadraticCurveTo(-24, 2+Math.sin(t*0.2)*4, -20, -8); c.stroke();
    eyes(2);
  } else if (k === 49) { // خنفساء الصحراء
    body(13, 9);
    c.fillStyle = '#1a1a22'; c.beginPath(); c.ellipse(0, -1, 11, 7, 0, 0, 7); c.fill();
    c.strokeStyle = '#5a5a6a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 6); c.stroke();
    c.fillStyle = '#3a3a48'; c.beginPath(); c.arc(0, -10, 5, 0, 7); c.fill();
    c.strokeStyle = '#1a1a22'; c.lineWidth = 2; for (let q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(q*6, 5); c.lineTo(q*9-4, 12); c.stroke(); }
    c.fillStyle = '#ffd400'; c.beginPath(); c.arc(-3, -11, 1.4, 0, 7); c.fill(); c.beginPath(); c.arc(3, -11, 1.4, 0, 7); c.fill();
  } else { // bandaged mummy
    body(12, 14);
    c.strokeStyle = '#cfc7ae'; c.lineWidth = 2.4;
    for (let q = -3; q <= 3; q++) { c.beginPath(); c.moveTo(-11, q*4); c.lineTo(11, q*4 + 3); c.stroke(); }
    c.fillStyle = '#e8e0cc'; c.beginPath(); c.ellipse(0, -9, 10, 8, 0, 0, 7); c.fill();
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(-4, -9, 2.8, 3.2, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(4, -9, 2.8, 3.2, 0, 0, 7); c.fill();
    c.fillStyle = (t>>4)&1 ? '#9dff9d' : '#3a8f3a'; c.beginPath(); c.arc(-4, -9, 1.4, 0, 7); c.fill(); c.beginPath(); c.arc(4, -9, 1.4, 0, 7); c.fill();
    c.strokeStyle = '#bdb29a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-9, 9); c.lineTo(-14, 15+Math.sin(t*0.3)*2); c.stroke();
  }
  c.restore();
}
function drawCrocBoss(c, b, t, x, y, w, h, flash) { // تمساح النيل: راس وفك وفم مليان سنان
  const body = flash ? '#fff' : (b.enraged ? '#7a2f18' : '#2f6b45');
  const dark = flash ? '#fff' : (b.enraged ? '#4a1a0c' : '#173a28');
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  // tail behind
  c.fillStyle = dark; c.beginPath(); c.moveTo(-w/2, 0); c.quadraticCurveTo(-w*0.95, -h*0.1 + Math.sin(t*0.12)*6, -w*1.25, -h*0.45); c.lineTo(-w*1.2, h*0.15); c.quadraticCurveTo(-w*0.9, h*0.25, -w/2, h*0.35); c.fill();
  // body
  c.fillStyle = body; c.beginPath(); c.ellipse(0, h*0.05, w/2, h/2, 0, 0, 7); c.fill();
  // back ridges
  c.fillStyle = dark; for (let q = -2; q <= 2; q++) { c.beginPath(); c.moveTo(q*w*0.14 - w*0.05, -h*0.42); c.lineTo(q*w*0.14, -h*0.56); c.lineTo(q*w*0.14 + w*0.05, -h*0.42); c.fill(); }
  // snout + jaw
  c.fillStyle = body; c.beginPath(); c.roundRect ? c.roundRect(w*0.05, -h*0.12, w*0.62, h*0.34, 8) : c.rect(w*0.05, -h*0.12, w*0.62, h*0.34); c.fill();
  c.fillStyle = dark; c.beginPath(); c.roundRect ? c.roundRect(w*0.05, h*0.2, w*0.6, h*0.16, 6) : c.rect(w*0.05, h*0.2, w*0.6, h*0.16); c.fill();
  // teeth
  c.fillStyle = '#fffdf2'; for (let q = 0; q < 7; q++) { const tx = w*0.1 + q*w*0.085; c.beginPath(); c.moveTo(tx, h*0.2); c.lineTo(tx + w*0.03, h*0.33); c.lineTo(tx + w*0.06, h*0.2); c.fill(); }
  for (let q = 0; q < 6; q++) { const tx = w*0.13 + q*w*0.085; c.beginPath(); c.moveTo(tx, h*0.2); c.lineTo(tx + w*0.025, h*0.08); c.lineTo(tx + w*0.05, h*0.2); c.fill(); }
  // nostrils + eyes on top
  c.fillStyle = dark; c.beginPath(); c.arc(w*0.58, -h*0.06, 3, 0, 7); c.fill(); c.beginPath(); c.arc(w*0.44, -h*0.06, 3, 0, 7); c.fill();
  for (const ex of [-w*0.16, w*0.1]) { c.fillStyle = dark; c.beginPath(); c.arc(ex, -h*0.3, 9, 0, 7); c.fill(); c.fillStyle = '#ffe25a'; c.beginPath(); c.arc(ex, -h*0.3, 6, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex + 2, -h*0.3, 2.6, 0, 7); c.fill(); }
  // legs
  c.fillStyle = dark; c.beginPath(); c.roundRect ? c.roundRect(-w*0.42, h*0.3, w*0.2, h*0.22, 6) : c.rect(-w*0.42, h*0.3, w*0.2, h*0.22); c.fill();
  c.restore();
}
function drawSharkBoss(c, b, t, x, y, w, h, flash) { // قرش دمياط: زعنفة وفم سنان
  const body = flash ? '#fff' : (b.enraged ? '#5a6a7a' : '#3f5566');
  const dark = flash ? '#fff' : (b.enraged ? '#2a3540' : '#1e2a36');
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  // tail
  c.fillStyle = dark; c.beginPath(); c.moveTo(-w*0.45, 0); c.lineTo(-w*0.95, -h*0.45); c.lineTo(-w*0.8, 0); c.lineTo(-w*0.95, h*0.4); c.fill();
  // body
  c.fillStyle = body; c.beginPath(); c.ellipse(0, 0, w/2, h/2.4, 0, 0, 7); c.fill();
  // belly
  c.fillStyle = flash ? '#fff' : '#dfe8ee'; c.beginPath(); c.ellipse(w*0.02, h*0.2, w*0.42, h*0.22, 0, 0, 7); c.fill();
  // dorsal fin
  c.fillStyle = dark; c.beginPath(); c.moveTo(-w*0.1, -h*0.36); c.lineTo(w*0.06, -h*0.75); c.lineTo(w*0.24, -h*0.34); c.fill();
  // side fin
  c.beginPath(); c.moveTo(w*0.1, h*0.1); c.lineTo(-w*0.1, h*0.55 + Math.sin(t*0.15)*5); c.lineTo(w*0.2, h*0.3); c.fill();
  // mouth with teeth
  c.fillStyle = dark; c.beginPath(); c.moveTo(w*0.28, h*0.05); c.quadraticCurveTo(w*0.5, h*0.18, w*0.3, h*0.3); c.lineTo(w*0.28, h*0.05); c.fill();
  c.fillStyle = '#fffdf2'; for (let q = 0; q < 5; q++) { const tx = w*0.3 + q*w*0.035; c.beginPath(); c.moveTo(tx, h*0.09); c.lineTo(tx + w*0.014, h*0.19); c.lineTo(tx + w*0.028, h*0.09); c.fill(); }
  // eye
  c.fillStyle = '#0a0a0a'; c.beginPath(); c.arc(w*0.22, -h*0.16, 6, 0, 7); c.fill();
  c.fillStyle = (t>>3)&1 ? '#ff5a5a' : '#ffd400'; c.beginPath(); c.arc(w*0.22, -h*0.16, 3, 0, 7); c.fill();
  // gills
  c.strokeStyle = dark; c.lineWidth = 2; for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(w*0.06 - q*7, -h*0.1); c.lineTo(w*0.06 - q*7, h*0.06); c.stroke(); }
  c.restore();
}
function drawBullBoss(c, b, t, x, y, w, h, flash) { // ثور الشرقية: قرون وخاتم في المنخر
  const body = flash ? '#fff' : (b.enraged ? '#8a3a1a' : '#5a4a3a');
  const dark = flash ? '#fff' : (b.enraged ? '#4a1a08' : '#2e2620');
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  c.strokeStyle = dark; c.lineWidth = 4; c.beginPath(); c.moveTo(-w*0.42, -h*0.05); c.quadraticCurveTo(-w*0.7, -h*0.2 + Math.sin(t*0.15)*5, -w*0.62, -h*0.42); c.stroke();
  c.fillStyle = body; c.beginPath(); c.ellipse(0, h*0.05, w*0.48, h*0.42, 0, 0, 7); c.fill();
  c.fillStyle = dark; for (const lx of [-w*0.3, -w*0.05, w*0.2]) { c.beginPath(); if (c.roundRect) c.roundRect(lx, h*0.22, w*0.13, h*0.28, 5); else c.rect(lx, h*0.22, w*0.13, h*0.28); c.fill(); }
  c.fillStyle = body; c.beginPath(); c.ellipse(w*0.34, -h*0.12, w*0.26, h*0.26, 0, 0, 7); c.fill();
  c.fillStyle = dark; c.beginPath(); if (c.roundRect) c.roundRect(w*0.4, 0, w*0.26, h*0.2, 6); else c.rect(w*0.4, 0, w*0.26, h*0.2); c.fill();
  c.fillStyle = '#3a1a10'; for (const nx of [w*0.46, w*0.58]) { c.beginPath(); c.arc(nx, h*0.07, 2.6, 0, 7); c.fill(); }
  c.strokeStyle = '#e8c15a'; c.lineWidth = 2.4; c.beginPath(); c.arc(w*0.52, h*0.17, 5, 0.2, Math.PI-0.2); c.stroke();
  c.fillStyle = '#efe6cf'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w*0.26, -h*0.3); c.quadraticCurveTo(w*0.2 + s*w*0.06, -h*0.62, w*0.44, -h*0.56); c.quadraticCurveTo(w*0.3, -h*0.44, w*0.34, -h*0.26); c.fill(); }
  for (const ex of [w*0.24, w*0.4]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, -h*0.16, 5.5, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex + 1.5, -h*0.16, 2.6, 0, 7); c.fill(); }
  c.strokeStyle = dark; c.lineWidth = 3; c.beginPath(); c.moveTo(w*0.16, -h*0.28); c.lineTo(w*0.3, -h*0.2); c.moveTo(w*0.48, -h*0.26); c.lineTo(w*0.34, -h*0.2); c.stroke();
  c.restore();
}
function drawCatfishBoss(c, b, t, x, y, w, h, flash) { // قرموط القليوبية: شنب وذيل طويل
  const body = flash ? '#fff' : (b.enraged ? '#4a4030' : '#2f2a20');
  const dark = flash ? '#fff' : (b.enraged ? '#2a2016' : '#17140e');
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  c.strokeStyle = body; c.lineWidth = 7; c.beginPath(); c.moveTo(-w*0.45, h*0.1); c.quadraticCurveTo(-w*0.85, h*0.15+Math.sin(t*0.2)*7, -w*0.95, -h*0.05); c.stroke();
  c.fillStyle = dark; c.beginPath(); c.moveTo(-w*0.9, -h*0.02); c.lineTo(-w*1.15, -h*0.3); c.lineTo(-w*1.12, h*0.16); c.fill();
  c.fillStyle = body; c.beginPath(); c.ellipse(0, h*0.02, w*0.5, h*0.4, 0, 0, 7); c.fill();
  c.fillStyle = flash ? '#fff' : '#c9b98a'; c.beginPath(); c.ellipse(w*0.04, h*0.22, w*0.4, h*0.16, 0, 0, 7); c.fill();
  c.fillStyle = dark; c.beginPath(); c.moveTo(-w*0.1, -h*0.34); c.lineTo(w*0.12, -h*0.7); c.lineTo(w*0.3, -h*0.3); c.fill();
  c.fillStyle = body; c.beginPath(); c.ellipse(w*0.4, -h*0.08, w*0.24, h*0.24, 0, 0, 7); c.fill();
  c.strokeStyle = dark; c.lineWidth = 2.4;
  for (const wy of [-0.22, -0.06]) { c.beginPath(); c.moveTo(w*0.56, wy*h); c.quadraticCurveTo(w*0.85, wy*h-8+Math.sin(t*0.25)*4, w*1.0, wy*h-14); c.stroke(); }
  c.fillStyle = dark; c.beginPath(); c.ellipse(w*0.62, h*0.12, w*0.14, h*0.09, 0, 0, 7); c.fill();
  for (const ex of [w*0.3, w*0.48]) { c.fillStyle = '#0a0a0a'; c.beginPath(); c.arc(ex, -h*0.18, 6, 0, 7); c.fill(); c.fillStyle = (t>>3)&1 ? '#ffd400' : '#fff8c8'; c.beginPath(); c.arc(ex, -h*0.18, 3, 0, 7); c.fill(); }
  c.fillStyle = dark; for (let q = 0; q < 4; q++) { const bx = -w*0.3 + q*w*0.18; c.beginPath(); c.ellipse(bx, -h*0.3, w*0.05, h*0.06, 0.3, 0, 7); c.fill(); }
  c.restore();
}
function drawBuffaloBoss(c, b, t, x, y, w, h, flash) { // جاموس المنوفية: قرون عريضة وطمي على الكتف
  const body = flash ? '#fff' : (b.enraged ? '#4a3a30' : '#3b3a36');
  const dark = flash ? '#fff' : (b.enraged ? '#241a12' : '#1c1b18');
  const horn = flash ? '#fff' : '#d8d2bf';
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  c.strokeStyle = body; c.lineWidth = 4; c.beginPath(); c.moveTo(-w*0.45, h*0.05); c.quadraticCurveTo(-w*0.8, h*0.15+Math.sin(t*0.16)*8, -w*0.92, -h*0.02); c.stroke();
  c.fillStyle = dark; c.beginPath(); c.ellipse(-w*0.94, -h*0.04, 5, 9, 0.2, 0, 7); c.fill();
  c.fillStyle = body; c.beginPath(); c.ellipse(-w*0.02, h*0.06, w*0.5, h*0.42, 0, 0, 7); c.fill();
  c.fillStyle = flash ? '#fff' : 'rgba(120,95,60,.55)'; c.beginPath(); c.ellipse(-w*0.16, -h*0.16, w*0.16, h*0.13, -0.3, 0, 7); c.fill();
  c.fillStyle = dark; for (const lx of [-w*0.34, -w*0.1, w*0.14]) { c.beginPath(); if (c.roundRect) c.roundRect(lx, h*0.24, w*0.12, h*0.28, 5); else c.rect(lx, h*0.24, w*0.12, h*0.28); c.fill(); }
  c.fillStyle = body; c.beginPath(); c.ellipse(w*0.36, -h*0.1, w*0.24, h*0.24, 0, 0, 7); c.fill();
  c.strokeStyle = horn; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(w*0.3, -h*0.26); c.quadraticCurveTo(w*0.26, -h*0.6, w*0.62, -h*0.5); c.stroke();
  c.beginPath(); c.moveTo(w*0.3, -h*0.26); c.quadraticCurveTo(w*0.06, -h*0.56, -w*0.08, -h*0.42); c.stroke();
  c.lineCap = 'butt';
  c.fillStyle = dark; c.beginPath(); if (c.roundRect) c.roundRect(w*0.44, h*0.02, w*0.26, h*0.2, 7); else c.rect(w*0.44, h*0.02, w*0.26, h*0.2); c.fill();
  c.fillStyle = '#2a1a12'; for (const nx of [w*0.5, w*0.62]) { c.beginPath(); c.arc(nx, h*0.08, 2.6, 0, 7); c.fill(); }
  c.strokeStyle = '#e8c15a'; c.lineWidth = 2.4; c.beginPath(); c.arc(w*0.56, h*0.18, 6, 0.2, Math.PI-0.2); c.stroke();
  c.fillStyle = body; for (const s2 of [-1, 1]) { c.beginPath(); c.ellipse(w*0.24 + s2*w*0.05, -h*0.3, w*0.08, h*0.06, s2*0.5, 0, 7); c.fill(); }
  for (const ex of [w*0.3, w*0.46]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, -h*0.14, 5.5, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex + 1.5, -h*0.14, 2.6, 0, 7); c.fill(); }
  c.strokeStyle = dark; c.lineWidth = 3; c.beginPath(); c.moveTo(w*0.2, -h*0.26); c.lineTo(w*0.32, -h*0.2); c.moveTo(w*0.52, -h*0.24); c.lineTo(w*0.4, -h*0.19); c.stroke();
  c.restore();
}
function drawCrabBoss(c, b, t, x, y, w, h, flash) { // كابوريا إدكو: صدفة كبيرة ومخالب بتفتح وتقفل
  const shell = flash ? '#fff' : (b.enraged ? '#c0392b' : '#e0662a');
  const dark = flash ? '#fff' : (b.enraged ? '#6a1a12' : '#8a3410');
  const claw = flash ? '#fff' : (b.enraged ? '#d94a2a' : '#f08a3c');
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  c.strokeStyle = dark; c.lineWidth = 5;
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s*w*0.3, h*0.2); c.quadraticCurveTo(s*w*0.55, h*0.3+Math.sin(t*0.2+i)*3, s*w*0.5, h*0.5); c.stroke(); }
  const open = 6 + Math.abs(Math.sin(t*0.12))*9;
  for (const s of [-1, 1]) { const cx = s*w*0.42, cy = -h*0.12;
    c.fillStyle = claw; c.beginPath(); c.ellipse(cx, cy, w*0.17, h*0.14, s*0.3, 0, 7); c.fill();
    c.strokeStyle = dark; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - s*open*0.4, cy - h*0.09); c.lineTo(cx - s*open, cy - h*0.24); c.stroke();
    c.beginPath(); c.moveTo(cx - s*open*0.4, cy + h*0.07); c.lineTo(cx - s*open, cy + h*0.2); c.stroke();
  }
  c.fillStyle = shell; c.beginPath(); c.ellipse(0, 0, w*0.5, h*0.42, 0, 0, 7); c.fill();
  c.fillStyle = dark; c.beginPath(); c.ellipse(0, h*0.1, w*0.44, h*0.28, 0, 0, 7); c.fill();
  c.strokeStyle = shell; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -h*0.38); c.lineTo(0, h*0.28); c.stroke();
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s*w*0.2, -h*0.3); c.lineTo(s*w*0.3, h*0.22); c.stroke(); }
  for (const s of [-1, 1]) { c.strokeStyle = dark; c.lineWidth = 4; c.beginPath(); c.moveTo(s*w*0.16, -h*0.34); c.lineTo(s*w*0.2, -h*0.52); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(s*w*0.2, -h*0.54, 6, 0, 7); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(s*w*0.2 + 2, -h*0.54, 3, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(w*0.32 + i*5, -h*0.22 - ((t*0.8 + i*20) % 40), 2 + i, 0, 7); c.fill(); }
  c.restore();
}
function drawBossArt(c, b, t, camx, kind) {
  const x = b.x - camx, y = b.y, w = b.w, h = b.h, flash = b.hurt > 0 && (t>>1)&1;
  if (kind === 1) { drawTextileBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 2) { drawCrocBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 3) { drawSharkBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 4) { drawBullBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 5) { drawCatfishBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 6) { drawBuffaloBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 7) { drawCrabBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 8) { drawKrakenBoss(c, b, t, x, y, w, h, flash); return; }
  if (kind === 9) { drawScorpionBoss(c, b, t, x, y, w, h, flash); return; }
  c.save(); c.translate(x + w/2, y + h/2);
  const body = flash ? '#fff' : (b.enraged ? '#c0392b' : '#2e7d6b');
  c.scale(b.face || 1, 1);
  // tail
  c.strokeStyle = body; c.lineWidth = 10; c.beginPath(); c.moveTo(-w*0.4, h*0.2); c.quadraticCurveTo(-w*0.8, h*0.3+Math.sin(t*0.1)*10, -w*0.7, -h*0.2); c.stroke();
  // body
  c.fillStyle = body; c.beginPath(); c.ellipse(0, 0, w/2, h/2, 0, 0, 7); c.fill();
  c.fillStyle = flash ? '#fff' : '#a5e6c9'; c.beginPath(); c.ellipse(4, h*0.15, w*0.32, h*0.3, 0, 0, 7); c.fill();
  // spikes
  c.fillStyle = flash ? '#fff' : '#17493f';
  for (let i = -2; i <= 2; i++) artPoly(c, [i*14-7, -h/2+6, i*14, -h/2-14, i*14+7, -h/2+6], c.fillStyle);
  // legs
  c.fillStyle = body; c.fillRect(-w*0.3, h*0.35, 14, 14+Math.sin(t*0.2)*3); c.fillRect(w*0.15, h*0.35, 14, 14-Math.sin(t*0.2)*3);
  // eyes + mouth
  c.fillStyle = '#ffec3d'; c.beginPath(); c.ellipse(w*0.18, -h*0.15, 9, 8, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(w*0.36-6, -h*0.15, 7, 7, 0, 0, 7); c.fill();
  c.fillStyle = '#b00'; c.fillRect(w*0.2, -h*0.15-2, 4, 12); c.fillRect(w*0.33, -h*0.15-2, 4, 12);
  c.fillStyle = '#300'; c.fillRect(w*0.15, h*0.05, w*0.3, 10);
  c.fillStyle = '#fff'; for (let i = 0; i < 4; i++) artPoly(c, [w*0.15+i*14, h*0.05, w*0.15+i*14+6, h*0.05+8, w*0.15+i*14+12, h*0.05], '#fff');
  c.restore();
}
function drawTextileBoss(c, b, t, x, y, w, h, flash) { // وحش النسيج: كتلة خيوط بذراعين مكوك
  const body = flash ? '#fff' : (b.enraged ? '#b3241f' : '#6a3fa0');
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  // body
  c.fillStyle = body; c.beginPath(); c.ellipse(0, 0, w/2, h/2, 0, 0, 7); c.fill();
  // woven threads
  c.strokeStyle = flash ? '#fff' : 'rgba(255,255,255,.45)'; c.lineWidth = 2;
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(-w*0.44, i*9); c.quadraticCurveTo(0, i*9 + Math.sin(t*0.1+i)*6, w*0.44, i*9); c.stroke(); }
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i*15, -h*0.44); c.quadraticCurveTo(i*15 + Math.sin(t*0.08+i)*5, 0, i*15, h*0.44); c.stroke(); }
  // cotton tufts
  c.fillStyle = '#f7f7f2'; for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i*12, -h*0.5 - 3, 7, 0, 7); c.fill(); }
  // eyes
  c.fillStyle = '#ffec3d'; c.beginPath(); c.ellipse(-w*0.14, -h*0.13, 9, 8, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(w*0.14, -h*0.13, 8, 7, 0, 0, 7); c.fill();
  c.fillStyle = '#b00'; c.fillRect(-w*0.15, -h*0.15, 4, 12); c.fillRect(w*0.13, -h*0.15, 4, 12);
  // needle mouth
  c.fillStyle = '#2a1030'; c.fillRect(-w*0.1, h*0.08, w*0.22, 10);
  c.fillStyle = '#dfe8ff'; for (let i = 0; i < 4; i++) artPoly(c, [-w*0.1+i*13, h*0.08, -w*0.1+i*13+6, h*0.08+8, -w*0.1+i*13+12, h*0.08], '#dfe8ff');
  // spool arms (drawn in front so they read as arms)
  for (const s of [-1, 1]) {
    c.save(); c.translate(s*w*0.62, 6); c.rotate(s*(0.5 + Math.sin(t*0.05)*0.3));
    c.fillStyle = flash ? '#fff' : '#8a5a2a'; c.fillRect(-4, -6, 8, 40);
    c.fillStyle = flash ? '#fff' : '#e8e2d0'; c.fillRect(-10, -4, 20, 10); c.fillRect(-10, 24, 20, 10);
    c.fillStyle = flash ? '#fff' : '#5a3a1e'; c.fillRect(-3, 8, 6, 16);
    c.restore();
  }
  c.restore();
}

// ---- 360-degree turntable views ----
function drawCharBackFront(c, ch, back) {
  // origin: x center, y top of the 30px-tall hitbox. Symmetric view (front or back).
  c.lineJoin = 'round';
  if (ch.style !== 'spiky') { c.fillStyle = ch.hair; c.beginPath(); c.ellipse(0, back ? 12 : 16, 11, ch.style === 'long' ? 16 : 9, 0, 0, 7); c.fill(); }
  c.fillStyle = '#2b3350'; c.fillRect(-7, 22, 6, 8); c.fillRect(1, 22, 6, 8); c.fillStyle = ch.accent; c.fillRect(-7, 28, 6, 2); c.fillRect(1, 28, 6, 2);
  c.fillStyle = ch.outfit; c.fillRect(-8, 12, 16, 12); c.fillStyle = ch.accent; c.fillRect(-8, 19, 16, 3);
  c.fillStyle = ch.skin; c.fillRect(-12, 13, 4, 9); c.fillRect(8, 13, 4, 9);
  c.fillStyle = ch.skin; c.beginPath(); c.ellipse(0, 6, 10, 10, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,20,30,.7)'; c.lineWidth = 1.2; c.stroke();
  if (!back) {
    for (const s of [-1, 1]) {
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(s*4.2, 7, 3.4, 4.6, 0, 0, 7); c.fill();
      c.fillStyle = ch.eye; c.beginPath(); c.ellipse(s*4.2, 7.5, 2.6, 3.8, 0, 0, 7); c.fill();
      c.fillStyle = '#111'; c.beginPath(); c.ellipse(s*4.2, 7.8, 1.4, 2.3, 0, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.fillRect(s*4.2-1.5, 5, 2, 2);
    }
    c.fillStyle = '#c4694a'; c.fillRect(-2, 13, 4, 1);
  }
  c.fillStyle = ch.hair;
  if (back) { c.beginPath(); c.ellipse(0, 5, 10.5, 10, 0, 0, 7); c.fill(); }
  if (ch.style === 'spiky') artPoly(c, [-11,5,-10,-6,-6,-3,-5,-11,-1,-5,3,-12,5,-4,10,-8,11,5,8,-1,0,2,-8,-1], ch.hair);
  else { c.beginPath(); c.ellipse(0, 0, 11, 8, 0, Math.PI, 0); c.fill(); if (!back) { artPoly(c, [-10,0,-4,-1,-1,5,-6,2], ch.hair); artPoly(c, [10,0,4,-1,1,5,6,2], ch.hair); } }
  if (ch.style === 'ponytail' && back) { c.fillStyle = ch.accent; c.fillRect(-2, 1, 4, 3); }
}
function drawChar360(c, ch, cx, cy, sc, ang, t) {
  const a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(cx, cy+2, 16*sc, 4*sc, 0, 0, 7); c.fill(); c.restore();
  c.save(); c.translate(cx, cy); c.scale(sc, sc); c.translate(0, -30);
  if (Math.abs(ca) >= Math.abs(sa)) { c.scale((0.55 + 0.45*Math.abs(ca)) * Math.sign(ca), 1); c.translate(-11, 0); drawCharacterSide(c, ch, t); }
  else { c.scale(0.55 + 0.45*Math.abs(sa), 1); drawCharBackFront(c, ch, sa < 0); }
  c.restore();
}
function drawCharacterSide(c, ch, t) { _sideInline(c, ch, t); }
function _sideInline(c, ch, t) {
  c.save(); c.translate(11, 0); c.lineJoin = 'round';
  if (ch.style === 'ponytail' || ch.style === 'long') { c.fillStyle = ch.hair; c.beginPath(); c.ellipse(-9, 14, 5, ch.style==='long'?14:9, 0.2, 0, 7); c.fill(); }
  c.fillStyle = '#2b3350'; c.fillRect(-7, 22, 6, 8); c.fillRect(1, 22, 6, 8); c.fillStyle = ch.accent; c.fillRect(-7, 28, 6, 2); c.fillRect(1, 28, 6, 2);
  c.fillStyle = ch.outfit; c.fillRect(-8, 12, 16, 12); c.fillStyle = ch.accent; c.fillRect(-8, 19, 16, 3);
  c.fillStyle = ch.skin; c.fillRect(7, 14, 5, 4);
  c.fillStyle = ch.skin; c.beginPath(); c.ellipse(0, 6, 10, 10, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,20,30,.7)'; c.lineWidth = 1.2; c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(4, 7, 4.2, 5, 0, 0, 7); c.fill(); c.fillStyle = ch.eye; c.beginPath(); c.ellipse(5, 7.5, 3, 4, 0, 0, 7); c.fill();
  c.fillStyle = '#111'; c.beginPath(); c.ellipse(5.3, 7.8, 1.6, 2.4, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(4, 5, 2, 2);
  if (ch.style === 'spiky') artPoly(c, [-11,5,-10,-6,-6,-3,-5,-11,-1,-5,3,-12,5,-4,10,-8,9,1,10,3,6,-1,-2,1,-8,2], ch.hair);
  else { c.fillStyle = ch.hair; c.beginPath(); c.ellipse(-1, 0, 11, 8, 0, Math.PI, 0); c.fill(); c.fillRect(-11, 0, 5, 8); artPoly(c, [-2,-1,2,-1,6,3,2,2], ch.hair); }
  if (ch.style === 'ponytail') { c.fillStyle = ch.accent; c.fillRect(-11, 1, 3, 3); }
  c.restore();
}
function drawWeapon360(c, w, cx, cy, sc, ang, t) {
  const a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), thin = Math.max(0.12, Math.abs(ca));
  c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(cx, cy+60*sc, 40*sc, 7*sc, 0, 0, 7); c.fill(); c.restore();
  c.save(); c.translate(cx, cy); c.scale(sc, sc); c.lineJoin = 'round';
  if (w.kind === 'melee') {
    const L = w.id === 'sword' ? 100 : 80, wd = w.id === 'sword' ? 16 : 9;
    c.scale(thin, 1);
    const sh = 0.75 + 0.25*sa;
    c.fillStyle = w.col; c.fillRect(-wd/2, -L, wd, L*1.0);
    if (w.id === 'sword') { artPoly(c, [-wd/2,-L,0,-L-18,wd/2,-L], w.col); c.fillStyle = 'rgba(255,255,255,'+(0.35+0.3*sa)+')'; c.fillRect(-2, -L, 4, L); c.fillStyle = '#c9a227'; c.fillRect(-20, 0, 40, 8); c.fillStyle = '#6b3a1e'; c.fillRect(-4, 8, 8, 26); c.fillStyle = '#c9a227'; c.beginPath(); c.arc(0, 38, 7, 0, 7); c.fill(); }
    else { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(wd/2-3, -L, 3, L); c.fillStyle = '#8a5a2a'; for (let i = 0; i < 4; i++) c.fillRect(-wd/2, -20-i*18, wd, 3); }
  } else if (w.id === 'flame') { // شعلة النار: فوهة عريضة وخزان
    c.scale(thin, 1);
    c.fillStyle = '#2a2e36'; c.beginPath(); c.roundRect(-34, 2, 12, 18, 4); c.fill();
    c.fillStyle = '#3a4048'; c.beginPath(); c.roundRect(-30, -9, 50, 18, 6); c.fill();
    c.fillStyle = '#5a626e'; c.beginPath(); c.roundRect(-30, -9, 50, 6, 3); c.fill();
    c.fillStyle = '#c9a227'; c.fillRect(-8, -11, 7, 22);
    c.fillStyle = '#6a7280'; c.beginPath(); c.roundRect(18, -14, 14, 28, 5); c.fill();
    c.fillStyle = '#2a2e36'; c.beginPath(); c.roundRect(24, -10, 8, 20, 4); c.fill();
    c.fillStyle = 'rgba(255,140,30,.75)'; c.beginPath(); c.arc(30, 0, 4, 0, 7); c.fill();
  } else if (w.id === 'lava' || w.id === 'inferno') { // مدفع الحمم / الجحيم
    const big = w.id === 'inferno';
    c.scale(thin, 1);
    c.fillStyle = '#2a2e36'; c.beginPath(); c.roundRect(-40, big ? -4 : 0, 18, big ? 22 : 16, 4); c.fill();
    const bg = c.createLinearGradient(0, -12, 0, 12); bg.addColorStop(0, '#7a828e'); bg.addColorStop(0.5, '#4a505a'); bg.addColorStop(1, '#2a2e36');
    c.fillStyle = bg; c.beginPath(); c.roundRect(-26, big ? -14 : -11, big ? 62 : 54, big ? 26 : 20, 7); c.fill();
    c.fillStyle = '#c9a227'; c.fillRect(-6, big ? -15 : -12, 6, big ? 28 : 22);
    c.fillStyle = '#1a1d22'; c.beginPath(); c.roundRect(big ? 32 : 24, big ? -11 : -9, 12, big ? 22 : 18, 4); c.fill();
    c.fillStyle = 'rgba(255,120,20,.9)'; c.beginPath(); c.arc(big ? 38 : 30, 0, big ? 7 : 5, 0, 7); c.fill();
    if (big) { c.fillStyle = '#1a1d22'; c.beginPath(); c.roundRect(32, 10, 12, 8, 3); c.fill(); c.fillStyle = 'rgba(255,120,20,.75)'; c.beginPath(); c.arc(38, 14, 3, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,90,0,.5)'; c.fillRect(-24, big ? -12 : -9, 40, 3);
  } else if (w.id === 'phoenix') { // قوس العنقاء
    c.scale(thin, 1);
    c.strokeStyle = '#8a4a1e'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.arc(-6, 0, 34, -1.15, 1.15); c.stroke();
    c.strokeStyle = '#c9a227'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(-6, 0, 34, -1.15, 1.15); c.stroke();
    c.strokeStyle = 'rgba(255,170,60,.95)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-6 + 34*Math.cos(-1.15), 34*Math.sin(-1.15)); c.lineTo(-6 + 34*Math.cos(1.15), 34*Math.sin(1.15)); c.stroke();
    c.fillStyle = '#ffcf4a'; c.beginPath(); c.moveTo(-24, 0); c.lineTo(-6, -3); c.lineTo(-6, 3); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,120,20,.8)'; c.beginPath(); c.arc(-14, 0, 3.4, 0, 7); c.fill();
  } else if (w.id === 'star') {
    c.rotate(t*0.05); c.scale(thin*0.6+0.4, 1);
    c.fillStyle = w.col; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i%2 ? 16 : 50, an = i*Math.PI/4; c.lineTo(Math.cos(an)*r, Math.sin(an)*r); } c.closePath(); c.fill();
    c.strokeStyle = '#7b8794'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#334'; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill();
  } else {
    const g = c.createRadialGradient(0, 0, 4, 0, 0, 46); g.addColorStop(0, '#fff3b0'); g.addColorStop(0.4, '#ff9a1a'); g.addColorStop(1, 'rgba(255,60,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill();
    c.fillStyle = '#ff6a00'; for (let i = 0; i < 5; i++) { const an = t*0.08 + i*1.26; c.beginPath(); c.arc(Math.cos(an)*30*thin, Math.sin(an)*24 - 4, 7, 0, 7); c.fill(); }
  }
  c.restore();
}

// ================= 2.5D: طبقات العمق والضوء =================
// بعيد: جبال وهضاب باهتة بتتحرك أبطأ من الكاميرا (parallax)
function drawFarLayer(c, theme, cam, t, VW, B) {
  const night = /nile|burullus|idku|alex_corniche|matrouh_desert/.test(theme);
  const far = night ? 'rgba(70,64,120,.45)' : 'rgba(150,178,210,.42)';
  const mid = night ? 'rgba(48,44,92,.5)' : 'rgba(120,150,185,.35)';
  const span = VW + 700;
  for (let i = 0; i < 7; i++) {
    const x = (((i*260 - cam*0.07) % span) + span) % span - 350;
    c.fillStyle = far; c.beginPath(); c.ellipse(x, B + 14, 230, 66 + (i%3)*22, 0, Math.PI, 0); c.fill();
  }
  for (let i = 0; i < 6; i++) {
    const x = (((i*310 - cam*0.15) % span) + span) % span - 350;
    c.fillStyle = mid; c.beginPath(); c.ellipse(x, B + 18, 190, 40 + (i%2)*20, 0, Math.PI, 0); c.fill();
  }
}
// قريب: نباتات وزرع في أطراف الشاشة بيمر أسرع من كل حاجة
function drawNearLayer(c, theme, cam, t, VW, B, VH) {
  const span = VW + 500;
  c.save();
  for (let i = 0; i < 9; i++) {
    const x = (((i*190 - cam*0.62) % span) + span) % span - 250;
    const sway = Math.sin(t*0.04 + i)*4;
    c.fillStyle = 'rgba(14,20,26,.35)';
    c.beginPath(); c.moveTo(x, VH + 6);
    c.quadraticCurveTo(x + 6 + sway, VH - 34, x + 2 + sway*1.6, VH - 62 - (i%3)*10);
    c.quadraticCurveTo(x + 16 + sway, VH - 30, x + 14, VH + 6);
    c.fill();
  }
  // تعتيم بسيط على الأطراف عشان يحس إن في عمق
  const gl = c.createLinearGradient(0, 0, 90, 0); gl.addColorStop(0, 'rgba(6,10,20,.22)'); gl.addColorStop(1, 'rgba(6,10,20,0)');
  c.fillStyle = gl; c.fillRect(0, 0, 90, VH);
  const gr = c.createLinearGradient(VW-90, 0, VW, 0); gr.addColorStop(0, 'rgba(6,10,20,0)'); gr.addColorStop(1, 'rgba(6,10,20,.22)');
  c.fillStyle = gr; c.fillRect(VW-90, 0, 90, VH);
  c.restore();
}
// ضوء النهار: شمس + تلوين دافي/بارد حسب وقت اليوم في المشهد
function dayLight(c, theme, VW, VH) {
  const sc = SCENES[theme] || SCENES.desouk, lt = sc.light || 'day';
  const warm = lt === 'dusk' ? 0.30 : lt === 'dawn' ? 0.20 : 0.10;
  const cool = lt === 'dusk' ? 0.10 : 0.06;
  c.save();
  const sun = c.createRadialGradient(VW*0.78, VH*0.16, 10, VW*0.78, VH*0.16, VH*0.9);
  sun.addColorStop(0, 'rgba(255,240,200,'+(warm*1.5).toFixed(2)+')'); sun.addColorStop(1, 'rgba(255,240,200,0)');
  c.globalCompositeOperation = 'lighter'; c.fillStyle = sun; c.fillRect(0, 0, VW, VH); c.globalCompositeOperation = 'source-over';
  const tint = c.createLinearGradient(0, 0, VW, VH);
  tint.addColorStop(0, 'rgba(255,200,120,'+warm.toFixed(2)+')'); tint.addColorStop(1, 'rgba(40,60,120,'+cool.toFixed(2)+')');
  c.fillStyle = tint; c.fillRect(0, 0, VW, VH);
  c.restore();
}
// ظل تحت الأجسام: بيصغر ويخف كل ما الجسم يبعد عن الأرض
function contactShadow(c, x, y, w, groundY, alpha) {
  const h = Math.max(0, groundY - y), k = Math.max(0.35, 1 - h/240);
  c.save(); c.fillStyle = 'rgba(0,0,0,'+(alpha*k).toFixed(2)+')';
  c.beginPath(); c.ellipse(x, groundY, w*0.55*k, 4.2*k, 0, 0, 7); c.fill(); c.restore();
}

// ================= أخطار جديدة =================
// '!' نافورة نار - 'x' منشار دوار - 'V' صخرة بتقع
function ventOn(t, tx) { return ((t + tx*23) % 210) < 78; }
function sawPos(t, tx) { return Math.sin((t + tx*47) * 0.019) * 26; }
function drawHazard(c, ch, sx, sy, t, st) {
  if (ch === '!') {
    const cyc = (t + st.tx*23) % 210, on = cyc < 78, pre = cyc >= 50 && cyc < 78, ph = cyc / 78;
    c.save();
    // قاعدة معدنية ثابتة عشان الخطر يبان على أي صورة
    c.fillStyle = 'rgba(12,14,20,.55)'; c.beginPath(); if (c.roundRect) c.roundRect(sx+1, sy+20, 30, 14, 5); else c.rect(sx+1, sy+20, 30, 14); c.fill();
    c.fillStyle = '#4a4f5a'; c.beginPath(); if (c.roundRect) c.roundRect(sx+4, sy+22, 24, 9, 4); else c.rect(sx+4, sy+22, 24, 9); c.fill();
    c.fillStyle = '#23262e'; for (let i = 0; i < 4; i++) c.fillRect(sx+7+i*6, sy+24, 3, 5);
    // جمر متوهج دايماً
    const eg = c.createRadialGradient(sx+16, sy+26, 1, sx+16, sy+26, 16);
    eg.addColorStop(0, 'rgba(255,190,80,'+(on ? .95 : .55)+')'); eg.addColorStop(1, 'rgba(255,90,0,0)');
    c.fillStyle = eg; c.beginPath(); c.arc(sx+16, sy+26, 16, 0, 7); c.fill();
    if (pre) { // تنبيه صغير قبل ما ينفث
      const pr = 2 + (cyc-50)*0.35;
      c.fillStyle = 'rgba(255,200,90,.75)'; c.beginPath(); c.arc(sx+16, sy+24, pr, 0, 7); c.fill();
    }
    if (on) {
      const hgt = 52 + Math.sin(t*0.35)*22 + ph*26;
      const gl = c.createRadialGradient(sx+16, sy+20-hgt*0.4, 4, sx+16, sy+20-hgt*0.4, hgt*0.9);
      gl.addColorStop(0, 'rgba(255,170,60,.55)'); gl.addColorStop(1, 'rgba(255,60,0,0)');
      c.fillStyle = gl; c.beginPath(); c.arc(sx+16, sy+20-hgt*0.4, hgt*0.9, 0, 7); c.fill();
      const g = c.createLinearGradient(0, sy+26, 0, sy+26-hgt);
      g.addColorStop(0, 'rgba(255,245,170,.98)'); g.addColorStop(0.4, 'rgba(255,150,25,.9)'); g.addColorStop(1, 'rgba(220,40,0,0)');
      c.fillStyle = g; c.beginPath();
      c.moveTo(sx+4, sy+27); c.quadraticCurveTo(sx+0+Math.sin(t*0.4)*4, sy+8, sx+10, sy+26-hgt);
      c.quadraticCurveTo(sx+16, sy+2, sx+22, sy+26-hgt*0.8);
      c.quadraticCurveTo(sx+32+Math.sin(t*0.5)*4, sy+10, sx+28, sy+27); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,225,.85)';
      for (let i = 0; i < 4; i++) { const fy = sy+22 - ((t*1.9 + i*38) % (hgt*0.9)); c.fillRect(sx+9+((i*7+t/3)%16), fy, 3, 4); }
    }
    c.restore();
  } else if (ch === 'x') {
    const off = sawPos(t, st.tx), cx = sx + 16 + off, cy = sy + 16;
    c.save(); c.fillStyle = 'rgba(20,24,34,.45)'; c.beginPath(); if (c.roundRect) c.roundRect(sx+2, sy+26, 28, 7, 3); else c.rect(sx+2, sy+26, 28, 7); c.fill(); c.restore();
    c.save(); c.translate(cx, cy);
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 22, 15, 4, 0, 0, 7); c.fill();
    c.rotate(t*0.28);
    const g2 = c.createRadialGradient(-4, -4, 2, 0, 0, 20); g2.addColorStop(0, '#f2f6fb'); g2.addColorStop(0.6, '#b9c2cc'); g2.addColorStop(1, '#6b7480');
    c.fillStyle = g2; c.beginPath();
    for (let i = 0; i < 16; i++) { const a = i*Math.PI/8, r = i%2 ? 13 : 21; c.lineTo(Math.cos(a)*r, Math.sin(a)*r); }
    c.closePath(); c.fill();
    c.fillStyle = '#4a525c'; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill();
    c.fillStyle = '#e0e6ee'; c.beginPath(); c.arc(-3, -3, 3.4, 0, 7); c.fill();
    c.restore();
  } else if (ch === 'V') {
    const r = st.rock;
    c.save();
    const ry = r ? r.y : sy;
    if (!(r && r.gone)) {
      if (r && r.st === 'shake') { const sh = Math.sin(t*0.9)*2; c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(sx+16, sy+34, 15, 4, 0, 0, 7); c.fill(); }
      const jx = (r && r.st === 'shake') ? Math.sin(t*0.9)*2 : 0;
      c.fillStyle = '#5a5348'; c.beginPath(); c.ellipse(sx+16+jx, ry+16, 16, 14, 0.2, 0, 7); c.fill();
      c.fillStyle = '#8a8278'; c.beginPath(); c.ellipse(sx+12+jx, ry+12, 9, 7, 0.2, 0, 7); c.fill();
      c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(sx+21+jx, ry+21, 6, 5, 0, 0, 7); c.fill();
    }
    c.restore();
  }
}

// ================= أسلحة النار: الرسم والمعاينة =================
function drawFireball(c, x, y, r, t, col, seed) {
  seed = seed || 0;
  const g = c.createRadialGradient(x, y, r*0.15, x, y, r*1.5);
  g.addColorStop(0, '#fffbe0'); g.addColorStop(0.35, '#ffd24a'); g.addColorStop(0.62, col || '#ff7a1a'); g.addColorStop(1, 'rgba(200,30,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r*1.5, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,240,190,.9)';
  for (let i = 0; i < 4; i++) { const a = t*0.22 + i*1.7 + seed; c.beginPath(); c.arc(x + Math.cos(a)*r*0.5, y + Math.sin(a)*r*0.5, r*0.22, 0, 7); c.fill(); }
}
function drawFlameJet(c, x, y, len, dir, t) {
  c.save(); c.translate(x, y); c.scale(dir || 1, 1);
  // طبقات اللهب: قلب أبيض، برتقالي، أحمر خارجي
  const layers = [
    {col: 'rgba(210,50,0,.55)', sp: 26, ln: 1.0},
    {col: 'rgba(255,140,20,.85)', sp: 18, ln: 0.86},
    {col: 'rgba(255,225,120,.95)', sp: 10, ln: 0.6},
    {col: 'rgba(255,255,235,.95)', sp: 5, ln: 0.32}
  ];
  for (const L of layers) {
    const wob = Math.sin(t*0.5)*3;
    c.fillStyle = L.col; c.beginPath();
    c.moveTo(0, -4);
    c.quadraticCurveTo(len*L.ln*0.5, -L.sp - wob, len*L.ln, -2 - wob*0.5);
    c.quadraticCurveTo(len*L.ln*0.55, L.sp*0.6 + wob, 0, 4);
    c.closePath(); c.fill();
  }
  // شرارات
  c.fillStyle = 'rgba(255,210,120,.9)';
  for (let i = 0; i < 4; i++) { const px = (t*2.2 + i*27) % (len*0.9), py = Math.sin(t*0.5 + i*2)*10; c.fillRect(px, py, 3, 3); }
  c.restore();
}
// معاينة السلاح في المتجر: السلاح نفسه + طلقة/شعلة حقيقية بتتحرك
function drawWeaponPreview(c, w, cx, cy, sc, t, opts) {
  const o = opts || {}, ang = o.ang === undefined ? (t*0.6)%360 : o.ang;
  const card = o.layout === 'card';
  const wx = card ? cx - 38*sc : cx - 30*sc;
  drawWeapon360(c, w, wx, cy, sc*(card ? 0.78 : 0.9), ang, t);
  const ex = cx + (card ? 40 : 46)*sc;
  c.save(); c.translate(ex, cy - 2*sc);
  if (w.kind === 'flame') {
    drawFlameJet(c, -6*sc, 0, (44 + Math.sin(t*0.25)*8)*sc, 1, t);
  } else if (w.id === 'lava' || w.id === 'inferno') {
    const r = (w.id === 'inferno' ? 13 : 11) * sc;
    drawFireball(c, 6*sc + Math.sin(t*0.1)*4, 0, r, t, w.col, 1);
    if (w.id === 'inferno') { drawFireball(c, -14*sc, -9*sc, r*0.5, t+7, w.col, 2); drawFireball(c, 24*sc, 9*sc, r*0.5, t+13, w.col, 3); }
  } else if (w.id === 'phoenix') {
    c.save(); c.rotate(-0.06);
    c.fillStyle = '#ffcf4a'; c.beginPath(); c.moveTo(-6*sc, -2*sc); c.lineTo(26*sc, -2*sc); c.lineTo(26*sc, 2*sc); c.lineTo(-6*sc, 2*sc); c.closePath(); c.fill();
    c.fillStyle = '#ff6a00'; c.beginPath(); c.moveTo(26*sc, 0); c.lineTo(36*sc, -4*sc); c.lineTo(36*sc, 4*sc); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,140,20,.8)'; c.lineWidth = 3*sc; c.beginPath(); c.moveTo(-6*sc, 0);
    c.quadraticCurveTo(-18*sc, -7*sc + Math.sin(t*0.3)*4, -30*sc, 0 + Math.sin(t*0.4)*5); c.stroke();
    c.restore();
  } else if (w.id === 'fire') {
    drawFireball(c, 2*sc, 0, 10*sc, t, w.col, 2);
  } else if (w.kind === 'melee') {
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4*sc;
    c.beginPath(); c.arc(-14*sc, 0, 26*sc, -0.85 + Math.sin(t*0.15)*0.15, 0.45 + Math.sin(t*0.15)*0.15); c.stroke();
  } else {
    c.save(); c.rotate(t*0.12); c.fillStyle = w.col;
    c.beginPath(); for (let i = 0; i < 8; i++) { const r = (i%2 ? 6 : 15)*sc, a2 = i*Math.PI/4; c.lineTo(Math.cos(a2)*r, Math.sin(a2)*r); } c.closePath(); c.fill();
    c.restore();
  }
  c.restore();
}

// ================= الوحوش الجديدة =================
function drawKrakenBoss(c, b, t, x, y, w, h, flash) { // وحش عروس البحر: أخطبوط بمخالب
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  const skin = flash ? '#ffffff' : (b.enraged ? '#8a2a6a' : '#4a3a8a');
  const skinL = flash ? '#ffffff' : (b.enraged ? '#c04a8a' : '#7a6ac8');
  const dark = flash ? '#ffffff' : '#1c1436';
  // أذرع مفرودة على الأرض
  for (let i = -4; i <= 4; i++) {
    const k = Math.abs(i);
    const sw = Math.sin(t*0.09 + i*0.7) * (6 + k*2);
    const ex = i*11 + sw, ey = h*0.62 + k*4;
    c.strokeStyle = dark; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(i*6, h*0.08);
    c.quadraticCurveTo(i*14 + sw*0.5, h*0.34, ex, ey); c.stroke();
    c.strokeStyle = skin; c.lineWidth = 9;
    c.beginPath(); c.moveTo(i*6, h*0.08);
    c.quadraticCurveTo(i*14 + sw*0.5, h*0.34, ex, ey); c.stroke();
    c.fillStyle = skinL; c.beginPath(); c.arc(ex, ey, 4, 0, 7); c.fill();
    c.fillStyle = dark; c.beginPath(); c.arc(ex + Math.sign(ex || 1)*4, ey + 2, 1.8, 0, 7); c.fill();
  }
  // الرأس + هالة
  c.fillStyle = dark; c.beginPath(); c.ellipse(0, -8, w*0.46, h*0.48, 0, 0, 7); c.fill();
  c.fillStyle = skin; c.beginPath(); c.ellipse(0, -8, w*0.42, h*0.44, 0, 0, 7); c.fill();
  c.fillStyle = skinL; c.beginPath(); c.ellipse(-8, -18, w*0.2, h*0.14, -0.4, 0, 7); c.fill();
  // عيون كبيرة غاضبة
  for (const s of [-1, 1]) {
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(s*w*0.17, -14, 12, 13, 0, 0, 7); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.ellipse(s*w*0.17 + 3, -13, 5.5, 7.5, 0, 0, 7); c.fill();
    c.fillStyle = '#ff3a3a'; c.beginPath(); c.arc(s*w*0.17 + 4, -15, 2.2, 0, 7); c.fill();
    c.strokeStyle = dark; c.lineWidth = 3; c.beginPath();
    c.moveTo(s*w*0.17 - 11, -25); c.lineTo(s*w*0.17 + 11, -21 + (s < 0 ? 3 : -3)); c.stroke();
  }
  // منقار + نمش
  c.fillStyle = dark; c.beginPath(); c.moveTo(-6, 2); c.lineTo(6, 2); c.lineTo(0, 14); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; for (const [px,py] of [[-16,4],[14,6],[-2,-30],[10,-28]]) { c.beginPath(); c.arc(px, py, 2.4, 0, 7); c.fill(); }
  c.restore();
}
function drawScorpionBoss(c, b, t, x, y, w, h, flash) { // عقرب الصحراء
  c.save(); c.translate(x + w/2, y + h/2); c.scale(b.face || 1, 1);
  const body = flash ? '#fff' : (b.enraged ? '#a8321a' : '#3a2a20');
  // الذيل
  c.strokeStyle = body; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-w*0.28, 2);
  c.quadraticCurveTo(-w*0.62, -h*0.1 + Math.sin(t*0.1)*6, -w*0.5, -h*0.55);
  c.stroke();
  c.fillStyle = flash ? '#fff' : (b.enraged ? '#ff5a2a' : '#6a4a30');
  c.beginPath(); c.moveTo(-w*0.5, -h*0.55); c.lineTo(-w*0.42, -h*0.78); c.lineTo(-w*0.56, -h*0.74); c.closePath(); c.fill();
  // الجسم
  c.fillStyle = body; c.beginPath(); c.ellipse(0, 4, w*0.38, h*0.34, 0, 0, 7); c.fill();
  c.fillStyle = flash ? '#fff' : (b.enraged ? '#c84a2a' : '#5a4030');
  c.beginPath(); c.ellipse(0, -6, w*0.24, h*0.2, 0, 0, 7); c.fill();
  // المخالب
  for (const s of [-1, 1]) {
    const cl = Math.sin(t*0.12 + s)*3;
    c.strokeStyle = body; c.lineWidth = 7;
    c.beginPath(); c.moveTo(s*w*0.26, -2); c.quadraticCurveTo(s*w*0.5, -8+cl, s*w*0.56, 2+cl); c.stroke();
    c.fillStyle = flash ? '#fff' : (b.enraged ? '#e05a2a' : '#7a5a3a');
    c.beginPath(); c.ellipse(s*w*0.58, 2+cl, 11, 8, s*0.3, 0, 7); c.fill();
    c.fillStyle = body; c.beginPath(); c.moveTo(s*w*0.62, -2+cl); c.lineTo(s*w*0.72, 0+cl); c.lineTo(s*w*0.62, 5+cl); c.closePath(); c.fill();
  }
  // أرجل
  c.strokeStyle = body; c.lineWidth = 4;
  for (let i = -1; i <= 1; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(i*8, h*0.25); c.lineTo(i*12 + s*14, h*0.42 + Math.sin(t*0.2+i)*2); c.stroke(); }
  // عيون
  c.fillStyle = '#ffd400'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s*w*0.1, -10, 4, 0, 7); c.fill(); }
  c.fillStyle = '#111'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s*w*0.1 + 1, -10, 1.8, 0, 7); c.fill(); }
  c.restore();
}

// ================= شاشة البداية: خلفية مرسومة =================
function drawHomeBackdrop(c, t, VW, VH) {
  const g = c.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, '#0d1330'); g.addColorStop(0.45, '#2a2a5e'); g.addColorStop(0.72, '#c96a3a'); g.addColorStop(1, '#f2b25a');
  c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  // نجوم
  for (let i = 0; i < 60; i++) {
    const x = (i*137.5) % VW, y = (i*71.3) % (VH*0.42), a = 0.25 + 0.55*Math.abs(Math.sin(t*0.02 + i));
    c.fillStyle = 'rgba(255,255,240,'+a.toFixed(2)+')'; c.fillRect(x, y, 1.6, 1.6);
  }
  // قمر
  const mg = c.createRadialGradient(VW*0.8, VH*0.2, 6, VW*0.8, VH*0.2, 90);
  mg.addColorStop(0, 'rgba(255,250,225,.95)'); mg.addColorStop(0.25, 'rgba(255,240,200,.35)'); mg.addColorStop(1, 'rgba(255,220,160,0)');
  c.fillStyle = mg; c.beginPath(); c.arc(VW*0.8, VH*0.2, 90, 0, 7); c.fill();
  c.fillStyle = '#fff8e0'; c.beginPath(); c.arc(VW*0.8, VH*0.2, 22, 0, 7); c.fill();
  // سحاب
  for (let i = 0; i < 5; i++) {
    const x = ((t*0.22 + i*260) % (VW+320)) - 160, y = 60 + (i%3)*34;
    c.fillStyle = 'rgba(255,255,255,'+(0.07 + (i%2)*0.04).toFixed(2)+')';
    c.beginPath(); c.ellipse(x, y, 70, 15, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(x+34, y-9, 42, 13, 0, 0, 7); c.fill();
  }
  // أهرامات
  const B = VH*0.74;
  c.fillStyle = 'rgba(30,24,50,.85)';
  artPoly(c, [VW*0.06, B, VW*0.20, B-108, VW*0.34, B], 'rgba(30,24,50,.85)');
  artPoly(c, [VW*0.26, B, VW*0.38, B-138, VW*0.50, B], 'rgba(24,20,44,.9)');
  artPoly(c, [VW*0.44, B, VW*0.53, B-84, VW*0.62, B], 'rgba(30,24,50,.85)');
  // النيل
  c.fillStyle = 'rgba(24,44,80,.75)'; c.fillRect(0, B, VW, VH-B);
  for (let i = 0; i < 16; i++) {
    const y = B + 6 + (i%6)*7, x = ((t*0.4 + i*97) % (VW+80)) - 40;
    c.fillStyle = 'rgba(255,220,160,'+(0.10 + (i%3)*0.06).toFixed(2)+')'; c.fillRect(x, y, 26 + (i%4)*14, 1.6);
  }
  // نخيل
  for (let i = 0; i < 5; i++) {
    const x = 40 + i*180 + (i%2)*30;
    artPalm(c, x, B + 4, 0.9 + (i%2)*0.2, 'rgba(16,14,32,.9)');
  }
  // ضباب دافي عند الأفق
  const hz = c.createLinearGradient(0, B-70, 0, B+10);
  hz.addColorStop(0, 'rgba(255,180,110,0)'); hz.addColorStop(1, 'rgba(255,190,120,.30)');
  c.fillStyle = hz; c.fillRect(0, B-70, VW, 80);
  const vg = c.createRadialGradient(VW/2, VH/2, VH*0.4, VW/2, VH/2, VW*0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
  c.fillStyle = vg; c.fillRect(0, 0, VW, VH);
}

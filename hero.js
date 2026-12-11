// Anime-style full-body hero, drawn in code (original). yaw: 0=facing right, 90=front, 180=facing left, 270=back.
const HERO_HAIR_STYLES = ['spiky','short','ponytail','long','bun'];
function heroLook(ch, look) { // merge base character with chosen cosmetics
  const l = look || {};
  return Object.assign({}, ch, {style:l.hairStyle || ch.style, hair:l.hairCol || ch.hair, eye:l.eyeCol || ch.eye, glasses:l.glasses || 'none', outfit:l.outfit || ch.outfit, acc:l.acc || 'none'});
}
function shade(hex, k) { // k<0 darker, >0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n>>16, g = (n>>8)&255, b = n&255;
  const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v*(1+k) : v + (255-v)*k)));
  return 'rgb('+f(r)+','+f(g)+','+f(b)+')';
}
// pose: {yaw, run, air, atk(0..10), t, look:{x,y} (-1..1), blink(0..1 closed), vy, w: weapon}
function drawHero(c, ch, x, y, S, pose) {
  const P = pose || {}, t = P.t || 0, yaw = (P.yaw === undefined ? 30 : P.yaw) * Math.PI / 180;
  const sy = Math.sin(yaw), cy = Math.cos(yaw);           // sy: how frontal, cy: facing right(+)/left(-)
  const back = sy < -0.2, wid = 0.55 + 0.45*Math.abs(sy); // body width factor
  const run = P.run ? Math.sin(t*0.45) : 0, idle = !P.run && !P.air;
  const breathe = idle ? Math.sin(t*0.06) : 0, bob = P.run ? Math.abs(Math.sin(t*0.45))*-1.5 : breathe*0.6;
  const hairSway = Math.sin(t*0.07) * 1.2 + (P.run ? -cy*3 : 0) + (P.air ? (P.vy||0)*0.25 : 0);
  const skin = ch.skin, skinD = shade(skin, -0.12), outl = 'rgba(35,20,40,.85)';
  c.save(); c.translate(x, y); c.scale(S, S); c.lineJoin = 'round'; c.lineCap = 'round';
  const mood = P.mood || (P.atk > 0 ? 'angry' : 'normal');
  if (P.air && !P.win) { const k = Math.max(-0.12, Math.min(0.12, (P.vy||0)*0.01)); c.scale(1 - k*0.6, 1 + k); }
  if (P.hurt) c.rotate(Math.sin(t*0.9)*0.06);
  if (P.sq) c.scale(1 + P.sq*0.22, 1 - P.sq*0.22); // انضغاط عند الهبوط وتمدد عند النطة
  // ground shadow
  c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 0, 15, 3.5, 0, 0, 7); c.fill();
  c.translate(0, bob);
  const stroke = (w) => { c.strokeStyle = outl; c.lineWidth = w || 1.6; c.stroke(); };
  // ---- back hair (behind body) ----
  const hc = ch.hair, hcD = shade(hc, -0.28), hcL = shade(hc, 0.35);
  const headY = -53, hx = cy * 3.2 * (back ? -1 : 1);
  const backHair = () => {
    c.fillStyle = hcD;
    if (ch.style === 'long') { c.beginPath(); c.moveTo(-12, headY); c.quadraticCurveTo(-15+hairSway, -30, -9+hairSway*1.6, -18); c.lineTo(9+hairSway*1.6, -18); c.quadraticCurveTo(15+hairSway, -30, 12, headY); c.closePath(); c.fill(); stroke(1.2); }
    else if (ch.style === 'ponytail') { c.beginPath(); c.moveTo(-cy*8, headY-4); c.quadraticCurveTo(-cy*22+hairSway*2, headY+4, -cy*18+hairSway*3, headY+26); c.quadraticCurveTo(-cy*10, headY+12, -cy*6, headY+2); c.closePath(); c.fill(); stroke(1.2); }
    else if (ch.style === 'bun') { c.beginPath(); c.arc(0, headY-14, 6, 0, 7); c.fill(); stroke(1.2); }
  };
  backHair();
  if (ch.acc === 'cape') { c.fillStyle = shade(ch.accent, -0.1); c.beginPath(); c.moveTo(-8*wid, -42); c.lineTo(8*wid, -42); const w2 = (P.run ? 10 : 3) * -cy; c.quadraticCurveTo(12+w2, -22, 10+w2*2.5 + Math.sin(t*0.2)*2, -6); c.lineTo(-10+w2*2.5 + Math.sin(t*0.2)*2, -6); c.quadraticCurveTo(-12+w2, -22, -8*wid, -42); c.fill(); stroke(1.3); }
  // ---- legs ----
  const leg = (side, ph) => {
    const sw = P.air ? (side*5) : ph*6, lift = P.run ? Math.max(0, -ph)*3 : 0;
    const lx = side * 4.5 * wid;
    c.fillStyle = '#2b3350'; c.beginPath(); c.roundRect(lx-3.2+sw*0.5*cy, -22, 6.4, 17, 2); c.fill(); stroke(1.2);
    c.fillStyle = '#f3f3f8'; c.beginPath(); c.roundRect(lx-4+sw*0.5*cy+ (cy>0?1:-1)*1.5, -6-lift, 8.4, 6, 2.5); c.fill(); stroke(1.2);
    c.fillStyle = ch.accent; c.fillRect(lx-4+sw*0.5*cy+(cy>0?1:-1)*1.5, -2.5-lift, 8.4, 1.8);
  };
  leg(-1, run); leg(1, -run);
  // ---- back arm ----
  const armY = -38;
  const arm = (side, front) => {
    const sw = P.air ? -side*0.9 : (P.run ? run*side*-0.9 : Math.sin(t*0.06+side)*0.06);
    let ang = sw; if (P.win) ang = -2.7 + Math.sin(t*0.3+side)*0.2; if (front && P.atk > 0) ang = -1.6 + (1 - P.atk/10) * 2.2;
    const ax = side * 8.2 * wid;
    c.save(); c.translate(ax, armY + breathe*0.3); c.rotate(ang * (cy >= 0 ? 1 : -1) * (front ? 1 : 1));
    c.fillStyle = ch.outfit; c.beginPath(); c.roundRect(-2.8, -1, 5.6, 9, 2.6); c.fill(); stroke(1.1);
    c.fillStyle = skin; c.beginPath(); c.roundRect(-2.6, 7, 5.2, 8, 2.6); c.fill(); stroke(1.1);
    if (front && P.w) { drawHeldWeapon(c, P.w, P.atk, cy); }
    c.restore();
  };
  const frontSide = cy >= 0 ? 1 : -1;
  arm(-frontSide, false);
  // ---- torso ----
  c.save(); c.translate(0, -40); c.scale(1, 1 + breathe*0.02); c.translate(0, 40);
  c.fillStyle = ch.outfit; c.beginPath(); c.roundRect(-9*wid, -41, 18*wid, 20, 4); c.fill(); stroke(1.4);
  c.fillStyle = shade(ch.outfit, -0.18); c.fillRect(-9*wid+1, -25, 18*wid-2, 3.5);
  c.fillStyle = ch.accent; c.fillRect(-9*wid+1, -28, 18*wid-2, 3); // belt
  if (!back) { c.fillStyle = shade(ch.outfit, -0.2); c.beginPath(); c.moveTo(-4*wid, -41); c.lineTo(0, -35); c.lineTo(4*wid, -41); c.closePath(); c.fill(); // collar
    c.fillStyle = ch.accent; c.beginPath(); c.arc(cy*2.5, -30.5, 1.6, 0, 7); c.fill(); }
  c.restore();
  // ---- neck ----
  c.fillStyle = skinD; c.beginPath(); c.roundRect(-3, -46, 6, 7, 2); c.fill(); stroke(1.1);
  if (ch.acc === 'scarf') { c.fillStyle = ch.accent; c.beginPath(); c.roundRect(-6.5, -47, 13, 5, 2.5); c.fill(); stroke(1.2); const sw = Math.sin(t*0.25)*3 + (P.run ? -cy*6 : -cy*2); c.beginPath(); c.moveTo(-cy*4, -44); c.quadraticCurveTo(-cy*10+sw, -38, -cy*12+sw*1.5, -30); c.lineTo(-cy*8+sw*1.5, -30); c.quadraticCurveTo(-cy*6+sw, -38, -cy*1, -42); c.fill(); stroke(1.1); }
  arm(frontSide, true);
  // ---- head ----
  c.save(); c.translate(0, headY); c.rotate(P.run ? Math.sin(t*0.45)*0.03 : Math.sin(t*0.05)*0.02); c.translate(0, -headY);
  // ears
  if (Math.abs(sy) > 0.2) { c.fillStyle = skin; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*11.2*(0.6+0.4*Math.abs(sy)) + hx*0.4, headY+3, 2.4, 3.4, 0, 0, 7); c.fill(); stroke(1); } }
  c.fillStyle = skin; c.beginPath(); c.ellipse(0, headY, 11.5, 12, 0, 0, 7); c.fill(); stroke(1.6);
  if (!back) {
    // cheeks + nose + mouth
    c.fillStyle = 'rgba(255,110,110,.30)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s*6.5 + hx, headY+6.5, 2.6, 1.6, 0, 0, 7); c.fill(); }
    c.fillStyle = skinD; c.beginPath(); c.arc(hx*1.25, headY+5, 0.9, 0, 7); c.fill();
    if (mood === 'happy') { c.fillStyle = '#8a2a2a'; c.beginPath(); c.arc(hx*1.1, headY+7.8, 3.2, 0, Math.PI); c.fill(); c.fillStyle = '#fff'; c.fillRect(hx*1.1-2.4, headY+7.8, 4.8, 1.2); }
    else if (mood === 'hurt') { c.fillStyle = '#8a2a2a'; c.beginPath(); c.ellipse(hx*1.1, headY+9, 1.8, 2.4, 0, 0, 7); c.fill(); }
    else if (mood === 'angry') { c.fillStyle = '#8a2a2a'; c.beginPath(); c.ellipse(hx*1.1, headY+9, 2.4, 1.8, 0, 0, 7); c.fill(); }
    else { c.strokeStyle = '#8a3a3a'; c.lineWidth = 1.1; c.beginPath(); c.arc(hx*1.1, headY+8.6, 2.2, 0.15*Math.PI, 0.85*Math.PI); c.stroke(); }
    // eyes
    const lk = P.look || {x:0,y:0}, bl = P.blink || 0;
    for (const s of [-1, 1]) {
      const ex = s * 5.2 * (0.55 + 0.45*Math.abs(sy)) + hx*1.1, ey = headY + 0.5;
      const vis = (s * cy >= -0.25) ? 1 : 0.55 ; // far eye narrower in profile
      c.save(); c.translate(ex, ey); c.scale(vis, 1);
      if (mood === 'happy') { c.strokeStyle = '#1b1020'; c.lineWidth = 1.8; c.beginPath(); c.arc(0, 2.5, 3.3, Math.PI*1.1, Math.PI*1.9); c.stroke(); c.restore(); continue; }
      if (mood === 'hurt') { c.strokeStyle = '#1b1020'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-3, -2); c.lineTo(2.5*(s), 0.5); c.lineTo(-3, 3); c.stroke(); c.restore(); continue; }
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0, 3.7, 4.8, 0, 0, 7); c.fill();
      c.save(); c.beginPath(); c.ellipse(0, 0, 3.7, 4.8, 0, 0, 7); c.clip();
      const ix = lk.x*1.4, iy = lk.y*1.6 + 0.4;
      const ig = c.createLinearGradient(0, iy-4, 0, iy+4.5); ig.addColorStop(0, shade(ch.eye, -0.4)); ig.addColorStop(0.55, ch.eye); ig.addColorStop(1, shade(ch.eye, 0.5));
      c.fillStyle = ig; c.beginPath(); c.ellipse(ix, iy, 2.8, 3.8, 0, 0, 7); c.fill();
      c.fillStyle = '#10121c'; c.beginPath(); c.ellipse(ix, iy+0.2, 1.4, 2.2, 0, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ix-1, iy-1.6, 1.1, 0, 7); c.fill(); c.beginPath(); c.arc(ix+1, iy+1.6, 0.5, 0, 7); c.fill();
      // eyelid (blink): skin-colored lid slides down
      const lid = Math.min(1, bl) * 9.6 - 4.8; c.fillStyle = skin; c.fillRect(-5, -6, 10, Math.max(0, lid + 6));
      c.restore();
      // upper lash line + lower lid
      c.strokeStyle = '#1b1020'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, 3.7, 4.8, 0, Math.PI*1.05, Math.PI*1.95); c.stroke();
      if (bl > 0.5) { c.beginPath(); c.moveTo(-3.6, -4.8 + bl*4.8); c.quadraticCurveTo(0, -3.8 + bl*5.6, 3.6, -4.8 + bl*4.8); c.stroke(); }
      c.restore();
      // eyebrow
      c.strokeStyle = hcD; c.lineWidth = 1.6; c.beginPath(); c.moveTo(ex - 3.4*vis, headY - 6.3 + (P.atk>0 ? 1 : 0)); c.lineTo(ex + 3.4*vis, headY - 6.8 - (P.atk>0 ? -1 : 0)); c.stroke();
    }
    // glasses
    if (ch.glasses && ch.glasses !== 'none') {
      c.strokeStyle = ch.glasses === 'gold' ? '#d4a017' : '#222'; c.lineWidth = 1.5;
      for (const s of [-1, 1]) { const ex = s * 5.2 * (0.55 + 0.45*Math.abs(sy)) + hx*1.1; c.beginPath();
        if (ch.glasses === 'shades') { c.fillStyle = 'rgba(10,10,20,.82)'; c.roundRect(ex-4.6, headY-4, 9.2, 7, 2.5); c.fill(); }
        else c.ellipse(ex, headY+0.5, 4.8, 5.4, 0, 0, 7);
        c.stroke(); }
      c.beginPath(); c.moveTo(-0.5 + hx*1.1, headY); c.lineTo(0.5 + hx*1.1, headY); c.stroke();
    }
  }
  c.restore();
  // ---- front hair / hair top ----
  c.save(); c.translate(hx*0.6, 0);
  c.fillStyle = hc;
  const cap = () => { c.beginPath(); c.ellipse(0, headY-3, 12.6, 10.2, 0, Math.PI, 0); c.lineTo(12.6, headY-1); c.lineTo(-12.6, headY-1); c.closePath(); c.fill(); c.beginPath(); c.ellipse(0, headY-3, 12.6, 10.2, 0, Math.PI, 0); stroke(1.5); };
  if (back) { c.beginPath(); c.ellipse(0, headY, 12.2, 12.6, 0, 0, 7); c.fill(); stroke(1.6); }
  else cap();
  if (ch.style === 'spiky') {
    const sp = (pts) => { c.fillStyle = hc; c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i]+hairSway*0.3, pts[i+1]); c.closePath(); c.fill(); stroke(1.4); };
    sp([-12,headY-4,-15,headY-14,-8,headY-10,-8,headY-21,-2,headY-12,3,headY-24,6,headY-12,12,headY-19,12,headY-8,15,headY-4]);
  } else if (ch.style === 'bun') { c.fillStyle = hc; c.beginPath(); c.arc(0, headY-16, 6.5, 0, 7); c.fill(); stroke(1.4); }
  if (!back) { // fringe
    c.fillStyle = hc; c.beginPath(); c.moveTo(-12.6, headY-2);
    c.lineTo(-9, headY+6+ (cy>0?0:1)); c.lineTo(-6, headY-3); c.lineTo(-2, headY+3); c.lineTo(2, headY-4); c.lineTo(6, headY+4); c.lineTo(10, headY-3); c.lineTo(12.6, headY-2); c.lineTo(12.6, headY-8); c.lineTo(-12.6, headY-8); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-12.6, headY-2); c.lineTo(-9, headY+6+ (cy>0?0:1)); c.lineTo(-6, headY-3); c.lineTo(-2, headY+3); c.lineTo(2, headY-4); c.lineTo(6, headY+4); c.lineTo(10, headY-3); c.lineTo(12.6, headY-2); stroke(1.2);
    c.fillStyle = hcL; c.beginPath(); c.ellipse(-4, headY-9, 4, 1.4, -0.4, 0, 7); c.fill(); // highlight
  } else { c.fillStyle = hcD; c.fillRect(-10, headY+4, 20, 4); }
  if (ch.style === 'ponytail') { c.fillStyle = ch.accent; c.beginPath(); c.arc(-cy*8, headY-4, 2.2, 0, 7); c.fill(); stroke(1); }
  if (ch.acc === 'headband' && !back) { c.fillStyle = '#e53935'; c.beginPath(); c.roundRect(-12.8, headY-8, 25.6, 4.2, 2); c.fill(); stroke(1.1); const tw = Math.sin(t*0.3)*3 + (P.run ? 4 : 0); c.beginPath(); c.moveTo(-cy*12, headY-6); c.quadraticCurveTo(-cy*(18)+tw, headY-4, -cy*(22)+tw*1.5, headY+1); c.lineTo(-cy*(19)+tw*1.5, headY+4); c.quadraticCurveTo(-cy*13, headY-2, -cy*12, headY-3); c.fill(); stroke(1); }
  if (ch.acc === 'cap') { c.fillStyle = ch.accent; c.beginPath(); c.ellipse(0, headY-6, 13, 8.5, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(0, headY-6, 13, 8.5, 0, Math.PI, 0); stroke(1.4); c.fillStyle = shade(ch.accent, -0.2); c.beginPath(); c.ellipse(cy*8 + (back?0:0), headY-5.5, 10, 2.6, 0, 0, 7); c.fill(); stroke(1.1); }
  c.restore();
  c.restore();
  c.restore && 0;
}
function drawHeldWeapon(c, w, atk, cy) { // drawn in the hand's local space (hand at ~ (0,13))
  c.translate(0, 13); c.rotate(-0.5 + (atk > 0 ? -0.2 : 0));
  if (w.kind === 'melee') {
    const L = w.range * 0.95;
    if (w.id === 'sword') { c.fillStyle = '#6b3a1e'; c.fillRect(-1.6, -3, 3.2, 9); c.fillStyle = '#c9a227'; c.fillRect(-5, -4.5, 10, 2.5); c.fillStyle = w.col; c.beginPath(); c.moveTo(-2.4, -4.5); c.lineTo(-2.4, -L); c.lineTo(0, -L-6); c.lineTo(2.4, -L); c.lineTo(2.4, -4.5); c.closePath(); c.fill(); c.strokeStyle = '#7f8ea8'; c.lineWidth = 1; c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-0.5, -L, 1, L-6); }
    else { c.fillStyle = w.col; c.beginPath(); c.roundRect(-2, -L, 4, L+6, 2); c.fill(); c.strokeStyle = '#6b4a22'; c.lineWidth = 1; c.stroke(); }
    if (atk > 0) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, L*0.9, -2.2, -0.4); c.stroke(); }
  } else if (w.id === 'star') { c.fillStyle = w.col; c.beginPath(); for (let i = 0; i < 8; i++) { const r = i%2 ? 2.5 : 7, an = i*Math.PI/4; c.lineTo(Math.cos(an)*r, 3+Math.sin(an)*r); } c.closePath(); c.fill(); }
  else { const g = c.createRadialGradient(0, 4, 1, 0, 4, 8); g.addColorStop(0, '#fff3b0'); g.addColorStop(1, 'rgba(255,100,0,.1)'); c.fillStyle = g; c.beginPath(); c.arc(0, 4, 8, 0, 7); c.fill(); }
}

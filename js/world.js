/* =========================================================
   Codiee Playable 2D Coding World (60fps HTML5 Canvas)
   Fly Codiee with WASD / Arrow Keys or Click anywhere!
   Collect spinning XP coins & fly into any of the 5 Worlds!
   ========================================================= */
window.CodieeWorld = (function () {
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let active = false;
  let onEnterRealm = null;
  let onCollectCoin = null;
  let getProgress = null;

  const keys = {};
  const player = { x: 460, y: 230, vx: 0, vy: 0, targetX: null, targetY: null, bob: 0, facing: 1 };
  const trail = [];
  const bursts = [];
  let coins = [];
  let nearbyRealm = null;
  let tick = 0;

  const ISLANDS = [
    { id: 'html', label: 'HTML Castle', sub: 'Tags & Rockets', rx: 0.14, ry: 0.34, color: '#fb923c', accent: '#fde047' },
    { id: 'css', label: 'CSS Prism', sub: 'Style & Flexbox', rx: 0.32, ry: 0.72, color: '#38bdf8', accent: '#f472b6' },
    { id: 'python', label: 'Python Lab', sub: 'Bots & Loops', rx: 0.52, ry: 0.28, color: '#34d399', accent: '#38bdf8' },
    { id: 'java', label: 'Java Foundry', sub: 'Mechs & Classes', rx: 0.72, ry: 0.70, color: '#f472b6', accent: '#fbbf24' },
    { id: 'php', label: 'PHP Kitchen', sub: 'Servers & Packets', rx: 0.87, ry: 0.34, color: '#a855f7', accent: '#34d399' }
  ];

  function spawnCoins(w, h) {
    coins = Array.from({ length: 10 }, () => ({
      x: 70 + Math.random() * (w - 140),
      y: 55 + Math.random() * (h - 110),
      phase: Math.random() * Math.PI * 2,
      alive: true
    }));
  }

  function addBurst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.6 + Math.random() * 3.4;
      bursts.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 28, max: 28, color, r: 2.5 + Math.random() * 3 });
    }
  }

  function resize() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(600, Math.floor(rect.width));
    canvas.height = 410;
    if (!coins.length) spawnCoins(canvas.width, canvas.height);
    if (player.x > canvas.width - 40) player.x = canvas.width * 0.5;
  }

  function drawIslandArt(isl, x, y, t, isNear, doneCount) {
    ctx.save();
    const hoverY = Math.sin(t * 0.04 + isl.rx * 12) * 7;
    const cy = y + hoverY;

    // Outer pulsing portal ring when near
    if (isNear) {
      ctx.beginPath();
      ctx.arc(x, cy, 58 + Math.sin(t * 0.14) * 5, 0, Math.PI * 2);
      ctx.strokeStyle = isl.accent;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Soft glowing aura
    const aura = ctx.createRadialGradient(x, cy, 10, x, cy, 62);
    aura.addColorStop(0, isl.color + '66');
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(x, cy, 62, 0, Math.PI * 2);
    ctx.fill();

    // Floating Island Base (chunky stylized 3D rock + top turf)
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(x - 42, cy + 10);
    ctx.lineTo(x + 42, cy + 10);
    ctx.lineTo(x + 24, cy + 36);
    ctx.lineTo(x - 16, cy + 38);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isl.color;
    ctx.beginPath();
    ctx.ellipse(x, cy + 10, 46, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Unique animated landmark per language!
    if (isl.id === 'html') {
      // Glowing Castle + tiny launching spark
      ctx.fillStyle = '#fff7ed';
      ctx.fillRect(x - 20, cy - 22, 40, 28);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(x - 24, cy - 30, 12, 12);
      ctx.fillRect(x - 6, cy - 34, 12, 16);
      ctx.fillRect(x + 12, cy - 30, 12, 12);
      ctx.fillStyle = '#4f46e5';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('</>', x, cy - 3);
    } else if (isl.id === 'css') {
      // Rotating Neon Rainbow Prism
      ctx.save();
      ctx.translate(x, cy - 16);
      ctx.rotate(t * 0.03);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-16, -16, 32, 32);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 3;
      ctx.strokeRect(-18, -18, 36, 36);
      ctx.restore();
    } else if (isl.id === 'python') {
      // Cyber Dome + orbiting energy orb
      ctx.fillStyle = '#064e3b';
      ctx.beginPath();
      ctx.arc(x, cy + 2, 24, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      const ox = x + Math.cos(t * 0.07) * 32;
      const oy = cy - 16 + Math.sin(t * 0.07) * 10;
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(ox, oy, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (isl.id === 'java') {
      // Spinning Factory Gear & Mech Head
      ctx.save();
      ctx.translate(x, cy - 16);
      ctx.rotate(-t * 0.04);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 5;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.roundRect(x - 13, cy - 28, 26, 22, 6);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x - 8, cy - 22, 16, 8);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x - 5, cy - 20, 4, 4);
      ctx.fillRect(x + 2, cy - 20, 4, 4);
    } else if (isl.id === 'php') {
      // Glowing Server Tower + flying pulse dot
      ctx.fillStyle = '#312e81';
      ctx.beginPath();
      ctx.roundRect(x - 18, cy - 30, 36, 36, 7);
      ctx.fill();
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = tick % 30 < 15 ? '#34d399' : '#38bdf8';
      ctx.fillRect(x - 11, cy - 22, 22, 4);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(x - 11, cy - 12, 14, 4);
    }

    // Island Title Pill
    ctx.font = '800 13px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(isl.label, x, cy + 56);

    // Stars progress
    const starsStr = '★'.repeat(doneCount) + '☆'.repeat(Math.max(0, 3 - doneCount));
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText(starsStr, x, cy + 72);

    if (isNear) {
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.roundRect(x - 62, cy - 64, 124, 24, 12);
      ctx.fill();
      ctx.fillStyle = '#052e16';
      ctx.font = '800 11px sans-serif';
      ctx.fillText('PRESS E / CLICK ▶', x, cy - 48);
    }
    ctx.restore();
  }

  function drawCodieePlayer(x, y, t) {
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 0.12) * 4);

    // Jetpack thruster flame
    const flameH = 12 + Math.sin(t * 0.6) * 5;
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(-7, 18);
    ctx.lineTo(0, 18 + flameH);
    ctx.lineTo(7, 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(-4, 18);
    ctx.lineTo(0, 18 + flameH * 0.65);
    ctx.lineTo(4, 18);
    ctx.closePath();
    ctx.fill();

    // Antenna
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(0, -27);
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, -29, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Body
    const g = ctx.createLinearGradient(-18, -18, 18, 18);
    g.addColorStop(0, '#a855f7');
    g.addColorStop(0.5, '#38bdf8');
    g.addColorStop(1, '#34d399');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-20, -18, 40, 36, 13);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Visor
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(-14, -10, 28, 18, 7);
    ctx.fill();

    // Expressive eyes looking toward movement direction
    const shift = player.facing * 2;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(-6 + shift, -2, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(6 + shift, -2, 3.6, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(shift, 1, 5, 0.2, Math.PI - 0.2);
    ctx.stroke();

    ctx.restore();
  }

  function loop() {
    if (!active || !canvas || !ctx) return;
    tick++;
    const w = canvas.width;
    const h = canvas.height;

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, w, h);
    sky.addColorStop(0, '#090d24');
    sky.addColorStop(0.5, '#13183d');
    sky.addColorStop(1, '#0d1b38');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Subtle animated grid / glowing horizon wave
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let gx = (tick * 0.4) % 48; gx < w; gx += 48) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 0; gy < h; gy += 48) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Glowing constellation paths between islands
    ctx.save();
    ctx.beginPath();
    ISLANDS.forEach((isl, idx) => {
      const ix = isl.rx * w;
      const iy = isl.ry * h;
      if (idx === 0) ctx.moveTo(ix, iy);
      else ctx.lineTo(ix, iy);
    });
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 10]);
    ctx.lineDashOffset = -tick * 0.7;
    ctx.stroke();
    ctx.restore();

    // Movement (WASD / Arrows / Click-to-fly)
    const speed = 4.5;
    let movedByKey = false;
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) { player.vx = -speed; player.facing = -1; movedByKey = true; }
    else if (keys['ArrowRight'] || keys['d'] || keys['D']) { player.vx = speed; player.facing = 1; movedByKey = true; }
    else player.vx *= 0.82;

    if (keys['ArrowUp'] || keys['w'] || keys['W']) { player.vy = -speed; movedByKey = true; }
    else if (keys['ArrowDown'] || keys['s'] || keys['S']) { player.vy = speed; movedByKey = true; }
    else player.vy *= 0.82;

    if (movedByKey) {
      player.targetX = null;
      player.targetY = null;
    } else if (player.targetX !== null) {
      const dx = player.targetX - player.x;
      const dy = player.targetY - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        player.vx = (dx / dist) * 5.2;
        player.vy = (dy / dist) * 5.2;
        player.facing = dx >= 0 ? 1 : -1;
      } else {
        player.targetX = null;
        player.targetY = null;
      }
    }

    player.x = Math.max(30, Math.min(w - 30, player.x + player.vx));
    player.y = Math.max(36, Math.min(h - 36, player.y + player.vy));

    // Sparkle trail
    if (Math.hypot(player.vx, player.vy) > 0.7 && tick % 2 === 0) {
      trail.push({ x: player.x, y: player.y + 14, r: 4.5, life: 18, color: tick % 4 === 0 ? '#38bdf8' : '#a855f7' });
    }
    for (let i = trail.length - 1; i >= 0; i--) {
      const p = trail[i];
      p.life--;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / 18);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (p.life / 18), 0, Math.PI * 2);
      ctx.fill();
      if (p.life <= 0) trail.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    // Collectible Spinning Coins
    let aliveCoins = 0;
    coins.forEach((c) => {
      if (!c.alive) return;
      aliveCoins++;
      const spinW = Math.abs(Math.cos(tick * 0.08 + c.phase)) * 8 + 2;
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(c.x, c.y + Math.sin(tick * 0.08 + c.phase) * 3, spinW, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (Math.hypot(player.x - c.x, player.y - c.y) < 30) {
        c.alive = false;
        addBurst(c.x, c.y, '#fde047', 14);
        window.CodieeSound.star();
        if (onCollectCoin) onCollectCoin(10);
      }
    });
    if (aliveCoins === 0) spawnCoins(w, h);

    // Draw 5 Animated Islands & Detect Proximity
    nearbyRealm = null;
    const progress = getProgress ? getProgress() : {};
    ISLANDS.forEach((isl) => {
      const ix = isl.rx * w;
      const iy = isl.ry * h;
      const dist = Math.hypot(player.x - ix, player.y - iy);
      const isNear = dist < 74;
      if (isNear) nearbyRealm = isl.id;
      drawIslandArt(isl, ix, iy, tick, isNear, progress[isl.id] || 0);
    });

    // Draw Click Target Ripple
    if (player.targetX !== null) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(player.targetX, player.targetY, 10 + Math.sin(tick * 0.25) * 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw Player Codiee
    drawCodieePlayer(player.x, player.y, tick);

    // Particle Bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx; b.y += b.vy; b.life--;
      ctx.globalAlpha = Math.max(0, b.life / b.max);
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      if (b.life <= 0) bursts.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    // HUD hint pill inside canvas
    const statusEl = document.getElementById('world-status-text');
    if (statusEl) {
      statusEl.textContent = nearbyRealm
        ? `✨ Hovering over ${nearbyRealm.toUpperCase()}! Press E or Click the island to enter!`
        : '🕹️ Fly Codiee with WASD / Arrows or Click anywhere • Collect golden coins for +10 XP!';
    }

    rafId = requestAnimationFrame(loop);
  }

  function init(opts) {
    canvas = document.getElementById('playable-world-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    onEnterRealm = opts.onEnterRealm;
    onCollectCoin = opts.onCollectCoin;
    getProgress = opts.getProgress;

    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('keydown', (e) => {
      if (!active) return;
      if (document.activeElement && ['TEXTAREA', 'INPUT'].includes(document.activeElement.tagName)) return;
      keys[e.key] = true;
      if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && nearbyRealm && onEnterRealm) {
        window.CodieeSound.win();
        onEnterRealm(nearbyRealm);
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => { keys[e.key] = false; });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = (e.clientX - rect.left) * (canvas.width / rect.width);
      const cy = (e.clientY - rect.top) * (canvas.height / rect.height);

      // Check if clicked directly on an island
      const clickedIsl = ISLANDS.find((isl) => Math.hypot(cx - isl.rx * canvas.width, cy - isl.ry * canvas.height) < 62);
      if (clickedIsl) {
        addBurst(cx, cy, clickedIsl.color, 20);
        window.CodieeSound.star();
        player.targetX = clickedIsl.rx * canvas.width;
        player.targetY = clickedIsl.ry * canvas.height;
        setTimeout(() => {
          if (active && onEnterRealm) onEnterRealm(clickedIsl.id);
        }, 320);
        return;
      }

      player.targetX = cx;
      player.targetY = cy;
      addBurst(cx, cy, '#38bdf8', 8);
      window.CodieeSound.pop();
    });
  }

  return {
    init,
    start() {
      if (!canvas) return;
      active = true;
      resize();
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    },
    stop() {
      active = false;
      cancelAnimationFrame(rafId);
    }
  };
})();

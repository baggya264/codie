/* =========================================================
   Codiee Code Blitz — 60fps HTML5 Canvas Space Shooter!
   Fire traveling plasma lasers, explode Bug Asteroids & Boss UFOs!
   ========================================================= */
window.CodieeArcade = (function () {
  const questions = [
    { lang: 'HTML', q: 'Which tag creates the BIGGEST heading?', options: ['<h1>', '<p>', '<small>', '<head>'], answer: 0 },
    { lang: 'HTML', q: 'Which tag makes a clickable button?', options: ['<click>', '<button>', '<push>', '<box>'], answer: 1 },
    { lang: 'HTML', q: 'Which tag wraps a single list item?', options: ['<item>', '<ul>', '<li>', '<list>'], answer: 2 },
    { lang: 'CSS', q: 'How do you round the corners of a card?', options: ['corner-curve', 'round-edge', 'border-radius', 'box-circle'], answer: 2 },
    { lang: 'CSS', q: 'Which property turns on Flexbox layout?', options: ['display: flex;', 'layout: flex;', 'align: flex;', 'flex: on;'], answer: 0 },
    { lang: 'CSS', q: 'Center items horizontally in Flexbox:', options: ['center-x: true;', 'justify-content: center;', 'float: middle;', 'move: center;'], answer: 1 },
    { lang: 'PYTHON', q: 'How do you display text in Python?', options: ['echo("Hi")', 'console.log("Hi")', 'print("Hi")', 'show("Hi")'], answer: 2 },
    { lang: 'PYTHON', q: 'Which loop repeats an action 4 times?', options: ['for i in range(4):', 'repeat(4):', 'loop 4 times:', 'while 4:'], answer: 0 },
    { lang: 'PYTHON', q: 'Check if energy is 50 or more:', options: ['if energy => 50', 'if energy >= 50:', 'check energy > 50', 'when energy >= 50:'], answer: 1 },
    { lang: 'JAVA', q: 'Which Java type stores whole numbers?', options: ['String', 'boolean', 'int', 'word'], answer: 2 },
    { lang: 'JAVA', q: 'Which Java keyword stamps a new object?', options: ['make', 'create', 'spawn', 'new'], answer: 3 },
    { lang: 'JAVA', q: 'How do you print a line in Java?', options: ['System.out.println()', 'print.line()', 'echo()', 'out.show()'], answer: 0 },
    { lang: 'PHP', q: 'What symbol MUST start every PHP variable?', options: ['#', '@', '$', '%'], answer: 2 },
    { lang: 'PHP', q: 'Which PHP keyword sends HTML to browser?', options: ['send', 'echo', 'broadcast', 'write_html'], answer: 1 },
    { lang: 'PHP', q: 'How do you start a PHP code block?', options: ['<php>', '<?php', '{{php}}', 'run php:'], answer: 1 }
  ];

  let canvas = null;
  let ctx = null;
  let running = false;
  let rafId = null;
  let clockTimer = null;
  let onRewardCallback = null;

  let score = 0;
  let combo = 1;
  let lives = 3;
  let timeLeft = 45;
  let kills = 0;
  let shake = 0;
  let currentQ = null;
  let enemy = null;
  const lasers = [];
  const particles = [];
  const popups = [];
  const bgStars = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), spd: 0.4 + Math.random() * 1.4, r: 1 + Math.random() * 1.8 }));

  function updateHud() {
    document.getElementById('blitz-score').textContent = score;
    document.getElementById('blitz-combo').textContent = `x${combo}`;
    document.getElementById('blitz-lives').textContent = lives > 0 ? '❤️'.repeat(lives) : '💔';
    document.getElementById('blitz-time').textContent = `${timeLeft}s`;
  }

  function explode(x, y, color, count = 28) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 5.5;
      particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 32, max: 32, color, r: 2.5 + Math.random() * 4 });
    }
  }

  function addPopup(x, y, text, color = '#34d399') {
    popups.push({ x, y, text, color, life: 42 });
  }

  function spawnEnemy() {
    currentQ = questions[Math.floor(Math.random() * questions.length)];
    const isBoss = kills > 0 && kills % 4 === 0;
    const w = canvas ? canvas.width : 800;
    enemy = {
      x: w * 0.5,
      y: 44,
      speed: isBoss ? 0.42 : 0.55 + Math.min(0.65, combo * 0.1),
      isBoss,
      wobble: 0
    };

    const btns = document.querySelectorAll('#cannon-grid .cannon-btn');
    btns.forEach((btn, idx) => {
      btn.disabled = false;
      btn.classList.remove('hit', 'miss');
      btn.textContent = `${idx + 1} • ${currentQ.options[idx]}`;
    });
  }

  function endGame(reason) {
    running = false;
    clearInterval(clockTimer);
    cancelAnimationFrame(rafId);
    document.querySelectorAll('#cannon-grid .cannon-btn').forEach((b) => (b.disabled = true));

    const earnedXp = Math.round(score / 3);
    const overlay = document.getElementById('arcade-overlay');
    document.getElementById('arcade-overlay-emoji').textContent = score >= 150 ? '🏆' : '🚀';
    document.getElementById('arcade-overlay-title').textContent = `${reason} — ${score} pts!`;
    document.getElementById('arcade-overlay-desc').textContent = `You blasted ${kills} Bug Asteroids and earned +${earnedXp} XP!`;
    document.getElementById('btn-start-blitz').textContent = '🔁 Launch Again';
    overlay.classList.remove('hidden');

    if (onRewardCallback) onRewardCallback(score, earnedXp);
  }

  function handleAnswer(idx, btnEl) {
    if (!running || !currentQ || !enemy) return;
    const fb = document.getElementById('arcade-feedback');
    const w = canvas.width;
    const h = canvas.height;

    if (idx === currentQ.answer) {
      window.CodieeSound.star();
      btnEl.classList.add('hit');
      lasers.push({ x: w * 0.5, y: h - 62, ty: enemy.y, color: enemy.isBoss ? '#fde047' : '#38bdf8' });
      const pts = (enemy.isBoss ? 60 : 25) * combo;
      score += pts;
      kills++;
      combo = Math.min(5, combo + 1);
      shake = enemy.isBoss ? 12 : 7;
      explode(enemy.x, enemy.y, enemy.isBoss ? '#fde047' : '#fb7185', enemy.isBoss ? 40 : 26);
      addPopup(enemy.x, enemy.y, `+${pts} ${enemy.isBoss ? 'BOSS KO!' : `x${combo}!`}`, '#34d399');
      fb.textContent = `💥 DIRECT HIT! +${pts} pts (Combo x${combo})`;
      enemy = null;
      updateHud();
      setTimeout(() => { if (running) spawnEnemy(); }, 220);
    } else {
      window.CodieeSound.error();
      btnEl.classList.add('miss');
      combo = 1;
      lives--;
      shake = 10;
      addPopup(w * 0.5, h - 90, 'SHIELD HIT!', '#fb7185');
      fb.textContent = `⚠️ Missed! Right laser was: ${currentQ.options[currentQ.answer]}`;
      updateHud();
      if (lives <= 0) endGame('Shields Down');
      else {
        enemy = null;
        setTimeout(() => { if (running) spawnEnemy(); }, 380);
      }
    }
  }

  function frame() {
    if (!running || !canvas || !ctx) return;
    const w = canvas.width;
    const h = canvas.height;

    ctx.save();
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
      shake *= 0.85;
      if (shake < 0.5) shake = 0;
    }

    // Space BG
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#090d26');
    bg.addColorStop(1, '#1a103d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Moving warp stars
    ctx.fillStyle = 'rgba(186, 230, 253, 0.75)';
    bgStars.forEach((s) => {
      s.y += s.spd * 0.004;
      if (s.y > 1) { s.y = 0; s.x = Math.random(); }
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Traveling Lasers
    for (let i = lasers.length - 1; i >= 0; i--) {
      const l = lasers[i];
      ctx.strokeStyle = l.color;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 18;
      ctx.shadowColor = l.color;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(l.x, l.y - 46);
      ctx.stroke();
      ctx.shadowBlur = 0;
      l.y -= 28;
      if (l.y < l.ty - 20) lasers.splice(i, 1);
    }

    // Falling Bug Asteroid / Boss UFO
    if (enemy && currentQ) {
      enemy.wobble += 0.08;
      enemy.y += enemy.speed;
      const ex = w * 0.5 + Math.sin(enemy.wobble) * 32;
      enemy.x = ex;

      // Danger card behind enemy
      const boxW = Math.min(440, w - 40);
      ctx.fillStyle = enemy.isBoss ? 'rgba(245, 158, 11, 0.25)' : 'rgba(244, 63, 94, 0.24)';
      ctx.strokeStyle = enemy.isBoss ? '#fbbf24' : '#fb7185';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(ex - boxW / 2, enemy.y - 26, boxW, 74, 18);
      ctx.fill();
      ctx.stroke();

      // Badge + Question
      ctx.fillStyle = enemy.isBoss ? '#fbbf24' : '#fb7185';
      ctx.font = '900 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(enemy.isBoss ? `👑 BOSS BUG • ${currentQ.lang}` : `☄️ ${currentQ.lang} BUG`, ex, enemy.y - 7);

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 16px Outfit, sans-serif';
      ctx.fillText(currentQ.q, ex, enemy.y + 22);

      if (enemy.y >= h - 98) {
        window.CodieeSound.error();
        lives--;
        combo = 1;
        shake = 14;
        explode(ex, enemy.y, '#fb7185', 22);
        document.getElementById('arcade-feedback').textContent = '☄️ Impact! Shield lost!';
        updateHud();
        enemy = null;
        if (lives <= 0) { ctx.restore(); endGame('Station Breached'); return; }
        spawnEnemy();
      }
    }

    // Draw Codiee Starfighter Turret at Bottom
    const sx = w * 0.5;
    const sy = h - 34;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 26);
    ctx.lineTo(sx + 26, sy + 16);
    ctx.lineTo(sx, sy + 6);
    ctx.lineTo(sx - 26, sy + 16);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#a855f7';
    ctx.beginPath();
    ctx.arc(sx, sy - 4, 8, 0, Math.PI * 2);
    ctx.fill();

    // Explosion Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.life--;
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      if (p.life <= 0) particles.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    // Floating Score Popups
    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y -= 1.4; pop.life--;
      ctx.globalAlpha = Math.max(0, pop.life / 42);
      ctx.fillStyle = pop.color;
      ctx.font = '900 18px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pop.text, pop.x, pop.y);
      if (pop.life <= 0) popups.splice(i, 1);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    rafId = requestAnimationFrame(frame);
  }

  function start(onReward) {
    onRewardCallback = onReward;
    canvas = document.getElementById('arcade-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(520, Math.floor(rect.width));
    canvas.height = 350;

    clearInterval(clockTimer);
    cancelAnimationFrame(rafId);
    running = true;
    score = 0; combo = 1; lives = 3; timeLeft = 45; kills = 0; shake = 0;
    lasers.length = 0; particles.length = 0; popups.length = 0;
    updateHud();

    document.getElementById('arcade-overlay').classList.add('hidden');
    document.getElementById('arcade-feedback').textContent = '🔥 Press 1–4 or Click cannons to blast Bug Asteroids!';
    window.CodieeSound.pop();
    spawnEnemy();

    clockTimer = setInterval(() => {
      if (!running) return;
      timeLeft--;
      updateHud();
      if (timeLeft <= 0) {
        window.CodieeSound.win();
        endGame('Victory!');
      }
    }, 1000);

    rafId = requestAnimationFrame(frame);
  }

  function bind() {
    document.getElementById('btn-start-blitz').onclick = () => start(onRewardCallback);
    document.querySelectorAll('#cannon-grid .cannon-btn').forEach((btn) => {
      btn.onclick = () => handleAnswer(Number(btn.dataset.idx), btn);
    });
    window.addEventListener('keydown', (e) => {
      if (!running) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const btn = document.querySelector(`#cannon-grid .cannon-btn[data-idx="${idx}"]`);
        if (btn && !btn.disabled) handleAnswer(idx, btn);
      }
    });
  }

  return {
    bind,
    setRewardHandler(fn) { onRewardCallback = fn; },
    stop() {
      running = false;
      clearInterval(clockTimer);
      cancelAnimationFrame(rafId);
    }
  };
})();

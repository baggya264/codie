/* =========================================================
   Codiee 2.0 Main Application Controller
   ========================================================= */
(function () {
  const STORAGE_KEY = 'codiee_progress_v2';
  const { realms, lessons, sandboxPresets } = window.CodieeData;
  const Engines = window.CodieeEngines;
  const Sound = window.CodieeSound;
  const Arcade = window.CodieeArcade;
  const World = window.CodieeWorld;

  const HATS = [
    { id: 'none', label: '✨ Classic Antenna' },
    { id: 'crown', label: '👑 Royal Crown' },
    { id: 'wizard', label: '🧙 Code Wizard Hat' },
    { id: 'visor', label: '🕶️ Cyber Visor' },
    { id: 'party', label: '🎉 Party Spark' }
  ];

  const SKINS = [
    { id: 'galaxy', label: '🌌 Galaxy', c1: '#8b5cf6', c2: '#3b82f6', c3: '#10b981' },
    { id: 'sunset', label: '🔥 Solar', c1: '#f43f5e', c2: '#f97316', c3: '#fbbf24' },
    { id: 'cyber', label: '⚡ Cyber', c1: '#06b6d4', c2: '#38bdf8', c3: '#818cf8' },
    { id: 'matrix', label: '🟢 Matrix', c1: '#10b981', c2: '#34d399', c3: '#a3e635' },
    { id: 'gold', label: '🏆 Legend', c1: '#f59e0b', c2: '#fde047', c3: '#fb923c' }
  ];

  const state = {
    completed: [],
    xp: 0,
    streak: 1,
    blitzBest: 0,
    theme: 'dark',
    sound: true,
    voice: false,
    hat: 'crown',
    skin: 'galaxy',
    currentLessonId: lessons[0].id,
    filter: 'all',
    sandboxMode: 'web',
    sandboxPresetIdx: 0
  };

  function speak(text) {
    if (!state.voice || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
      u.rate = 1.08;
      u.pitch = 1.18;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function spawnClickSparks(x, y) {
    const colors = ['#a855f7', '#38bdf8', '#34d399', '#fbbf24', '#f472b6'];
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('span');
      s.className = 'click-spark';
      const ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const dist = 22 + Math.random() * 24;
      s.style.left = `${x - 4}px`;
      s.style.top = `${y - 4}px`;
      s.style.background = colors[i % colors.length];
      s.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      s.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 560);
    }
  }

  /* -------------------- PERSISTENCE -------------------- */
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (Array.isArray(saved.completed)) state.completed = saved.completed;
      if (typeof saved.xp === 'number') state.xp = saved.xp;
      if (typeof saved.streak === 'number') state.streak = saved.streak;
      if (typeof saved.blitzBest === 'number') state.blitzBest = saved.blitzBest;
      if (['light', 'dark', 'sunset'].includes(saved.theme)) state.theme = saved.theme;
      if (typeof saved.sound === 'boolean') state.sound = saved.sound;
      if (typeof saved.voice === 'boolean') state.voice = saved.voice;
      if (HATS.some((h) => h.id === saved.hat)) state.hat = saved.hat;
      if (SKINS.some((s) => s.id === saved.skin)) state.skin = saved.skin;
      if (saved.currentLessonId && lessons.some((l) => l.id === saved.currentLessonId)) {
        state.currentLessonId = saved.currentLessonId;
      }
    } catch (_) {}
    applyTheme();
    Sound.setEnabled(state.sound);
    updateSoundBtn();
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completed: state.completed,
          xp: state.xp,
          streak: state.streak,
          blitzBest: state.blitzBest,
          theme: state.theme,
          sound: state.sound,
          voice: state.voice,
          hat: state.hat,
          skin: state.skin,
          currentLessonId: state.currentLessonId
        })
      );
    } catch (_) {}
  }

  /* -------------------- ANIMATED STARFIELD + SHOOTING STARS -------------------- */
  function initStarfield() {
    const canvas = document.getElementById('starfield-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 1.9,
      a: Math.random(),
      da: (Math.random() * 0.015 + 0.004) * (Math.random() > 0.5 ? 1 : -1)
    }));

    let meteor = null;

    function frame() {
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        s.a += s.da;
        if (s.a > 1 || s.a < 0.15) s.da *= -1;
        ctx.fillStyle = `rgba(186, 230, 253, ${s.a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!meteor && Math.random() < 0.008) {
        meteor = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.35, vx: 9, vy: 4.5, life: 36 };
      }
      if (meteor) {
        ctx.strokeStyle = `rgba(56, 189, 248, ${(meteor.life / 36).toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * 4, meteor.y - meteor.vy * 4);
        ctx.stroke();
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life--;
        if (meteor.life <= 0) meteor = null;
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* -------------------- CUSTOMIZABLE CODIEE MASCOT SVG -------------------- */
  function mascotSvg(mood = 'happy', size = 128) {
    const skin = SKINS.find((s) => s.id === state.skin) || SKINS[0];
    const gradId = `codieeBody_${skin.id}_${Math.floor(Math.random() * 9999)}`;

    let eyes = `
      <circle cx="48" cy="60" r="7" fill="#38bdf8" class="logo-eye"/>
      <circle cx="80" cy="60" r="7" fill="#34d399" class="logo-eye"/>
      <circle cx="50" cy="58" r="2.2" fill="#fff"/>
      <circle cx="82" cy="58" r="2.2" fill="#fff"/>
    `;
    let mouth = `<path d="M52 76 Q64 86 76 76" stroke="#f8fafc" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    let antennaColor = '#fde047';

    if (mood === 'celebrate') {
      eyes = `
        <path d="M40 60 Q48 50 56 60" stroke="#fde047" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M72 60 Q80 50 88 60" stroke="#34d399" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      `;
      mouth = `<path d="M48 74 Q64 92 80 74 Z" fill="#34d399"/>`;
      antennaColor = '#34d399';
    } else if (mood === 'thinking') {
      eyes = `
        <circle cx="48" cy="59" r="6.5" fill="#c084fc"/>
        <circle cx="80" cy="57" r="6.5" fill="#38bdf8"/>
      `;
      mouth = `<line x1="55" y1="78" x2="73" y2="76" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>`;
    } else if (mood === 'oops') {
      eyes = `
        <circle cx="48" cy="60" r="7" fill="#fb7185"/>
        <circle cx="80" cy="60" r="7" fill="#fb7185"/>
      `;
      mouth = `<circle cx="64" cy="79" r="5" fill="none" stroke="#fbbf24" stroke-width="3.5"/>`;
      antennaColor = '#fb7185';
    }

    let hatOverlay = `
      <line x1="64" y1="14" x2="64" y2="32" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
      <circle cx="64" cy="12" r="7.5" fill="${antennaColor}"/>
    `;
    if (state.hat === 'crown') {
      hatOverlay = `<polygon points="40,32 46,12 56,24 64,8 72,24 82,12 88,32" fill="#fbbf24" stroke="#fde68a" stroke-width="2"/>`;
    } else if (state.hat === 'wizard') {
      hatOverlay = `
        <ellipse cx="64" cy="31" rx="36" ry="7" fill="#6d28d9"/>
        <polygon points="42,30 64,2 86,30" fill="#7c3aed" stroke="#c4b5fd" stroke-width="2"/>
        <circle cx="64" cy="18" r="3.5" fill="#fde047"/>
      `;
    } else if (state.hat === 'party') {
      hatOverlay = `
        <polygon points="48,32 64,4 80,32" fill="#ec4899" stroke="#fde047" stroke-width="2"/>
        <circle cx="64" cy="4" r="5" fill="#fde047"/>
      `;
    }

    const visorOverlay =
      state.hat === 'visor'
        ? `<rect x="35" y="51" width="58" height="17" rx="8" fill="rgba(56,189,248,0.45)" stroke="#7dd3fc" stroke-width="2.5"/>`
        : '';

    return `
      <svg viewBox="0 0 128 128" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${skin.c1}"/>
            <stop offset="55%" stop-color="${skin.c2}"/>
            <stop offset="100%" stop-color="${skin.c3}"/>
          </linearGradient>
        </defs>
        ${hatOverlay}
        <rect x="14" y="48" width="12" height="32" rx="6" fill="${skin.c1}"/>
        <rect x="102" y="48" width="12" height="32" rx="6" fill="${skin.c3}"/>
        <rect x="24" y="30" width="80" height="72" rx="26" fill="url(#${gradId})"/>
        <rect x="33" y="42" width="62" height="48" rx="18" fill="#0f172a"/>
        ${eyes}
        ${visorOverlay}
        ${mouth}
        <circle cx="38" cy="72" r="4" fill="#f472b6" opacity="0.45"/>
        <circle cx="90" cy="72" r="4" fill="#f472b6" opacity="0.45"/>
        <rect x="44" y="104" width="14" height="12" rx="6" fill="${skin.c2}"/>
        <rect x="70" y="104" width="14" height="12" rx="6" fill="${skin.c3}"/>
      </svg>
    `;
  }

  /* -------------------- CONFETTI ENGINE -------------------- */
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#8b5cf6', '#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#fb923c'];
    const pieces = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4.5,
      vy: 3 + Math.random() * 4.8,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 14
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 130) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- HUD & NAVIGATION -------------------- */
  function updateStatsHud() {
    const level = Math.floor(state.xp / 250) + 1;
    const xpInLevel = state.xp % 250;
    const pct = Math.min(100, Math.round((xpInLevel / 250) * 100));

    document.getElementById('stat-level').textContent = `Lv. ${level}`;
    document.getElementById('stat-xp').textContent = state.xp;
    document.getElementById('xp-bar-fill').style.width = `${pct}%`;
    document.getElementById('stat-streak').textContent = state.streak;
    document.getElementById('metric-completed').textContent = `${state.completed.length} / ${lessons.length}`;
    document.getElementById('metric-blitz').textContent = `${state.blitzBest} pts`;
  }

  function switchView(viewName) {
    Engines.clearTimers();
    if (viewName !== 'arcade') Arcade.stop();
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');
    document.querySelectorAll('.nav-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.view === viewName);
    });
    if (viewName === 'map') {
      renderWorldMap();
      if (World) World.start();
    } else if (World) {
      World.stop();
    }
    if (viewName === 'badges') renderBadgesView();
    if (viewName === 'playground') initSandbox();
    if (viewName === 'studio') loadLesson(state.currentLessonId);
    if (viewName === 'arcade') {
      document.getElementById('arcade-mascot').innerHTML = mascotSvg('happy', 64);
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icons = { dark: '🌌', light: '☀️', sunset: '🌅' };
    document.getElementById('btn-theme').textContent = icons[state.theme] || '🌌';
  }

  function updateSoundBtn() {
    document.getElementById('btn-sound').textContent = state.sound ? '🔊' : '🔇';
    const vb = document.getElementById('btn-voice');
    if (vb) vb.style.opacity = state.voice ? '1' : '0.45';
  }

  /* -------------------- WORLD MAP + FLOATING ISLANDS -------------------- */
  const heroPhrases = [
    'Hi! I’m <strong>Codiee</strong> 👋 Click any floating island below to fly your rocket there!',
    'Try <strong>🕹️ Code Blitz</strong> to blast falling Bug Meteors with laser cannons! 💥',
    'Visit the <strong>👑 Wardrobe</strong> to give me a Wizard Hat, Crown, or Neon Skin! ✨',
    'Rescue Space Cat with CSS or hack laser gates with Python — every lesson is a mini-game! 🚀'
  ];
  let heroPhraseIdx = 0;

  /* -------------------- CUSTOM SVG REALM EMBLEMS -------------------- */
  function realmEmblemSvg(id, size = 38) {
    if (id === 'html') {
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <rect x="6" y="8" width="36" height="32" rx="10" fill="rgba(255,255,255,0.18)" stroke="#fff" stroke-width="2.4"/>
        <path d="M19 18 L12 24 L19 30 M29 18 L36 24 L29 30 M26 16 L22 32" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>`;
    }
    if (id === 'css') {
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <polygon points="24,6 42,24 24,42 6,24" fill="rgba(255,255,255,0.2)" stroke="#fff" stroke-width="2.4"/>
        <circle cx="24" cy="24" r="7" fill="#fff"/>
      </svg>`;
    }
    if (id === 'python') {
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <path d="M14 22 C14 13 34 13 34 21 C34 28 14 25 14 33 C14 39 34 39 34 31" stroke="#fff" stroke-width="4.2" stroke-linecap="round" fill="none"/>
        <circle cx="20" cy="17" r="2.5" fill="#fde047"/>
        <circle cx="28" cy="34" r="2.5" fill="#38bdf8"/>
      </svg>`;
    }
    if (id === 'java') {
      return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
        <rect x="11" y="14" width="26" height="22" rx="8" fill="rgba(255,255,255,0.2)" stroke="#fff" stroke-width="2.4"/>
        <circle cx="19" cy="24" r="3" fill="#fff"/>
        <circle cx="29" cy="24" r="3" fill="#fde047"/>
        <line x1="24" y1="6" x2="24" y2="14" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="24" cy="6" r="2.6" fill="#fde047"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true">
      <rect x="8" y="10" width="32" height="11" rx="5" fill="rgba(255,255,255,0.24)" stroke="#fff" stroke-width="2.2"/>
      <rect x="8" y="27" width="32" height="11" rx="5" fill="rgba(255,255,255,0.24)" stroke="#fff" stroke-width="2.2"/>
      <circle cx="15" cy="15.5" r="2.2" fill="#34d399"/>
      <circle cx="15" cy="32.5" r="2.2" fill="#38bdf8"/>
    </svg>`;
  }

  /* -------------------- LIVE AUTO-PLAYING HERO DEMO -------------------- */
  let heroDemoTimer = null;
  function initHeroLiveDemo() {
    const slides = [
      {
        lang: 'LIVE DEMO • HTML',
        code: '&lt;h1&gt;Blast Off!&lt;/h1&gt;<br/>&lt;button&gt;🚀 Launch&lt;/button&gt;',
        visual: '<div style="font-size:1.35rem;margin-bottom:4px">🚀</div><div style="padding:5px 12px;border-radius:10px;background:linear-gradient(135deg,#a855f7,#ec4899);font-size:0.78rem">Launch Ready!</div>'
      },
      {
        lang: 'LIVE DEMO • CSS',
        code: 'display: flex;<br/>justify-content: center;',
        visual: '<div style="font-size:1.8rem;animation:catCelebrate 0.6s infinite alternate">🐱‍🚀</div><div style="font-size:0.72rem;color:#34d399">Centered on Warp Pad!</div>'
      },
      {
        lang: 'LIVE DEMO • PYTHON',
        code: 'for i in range(4):<br/>&nbsp;&nbsp;move()',
        visual: '<div style="font-size:1.35rem;letter-spacing:4px">🤖 ⭐ ⭐ 🌀</div><div style="font-size:0.72rem;color:#7dd3fc">Loop × 4 Steps</div>'
      },
      {
        lang: 'LIVE DEMO • JAVA',
        code: 'Robot bot = new Robot();<br/>bot.launch();',
        visual: '<div style="font-size:1.75rem">🦾 ⚡ 🚀</div><div style="font-size:0.72rem;color:#f9a8d4">Mech Object Spawned!</div>'
      },
      {
        lang: 'LIVE DEMO • PHP',
        code: '$hero = "You";<br/>echo "Hi " . $hero;',
        visual: '<div style="font-size:1.45rem">🐘 ━━🎁━━ 💻</div><div style="font-size:0.72rem;color:#c4b5fd">Server → Browser Live!</div>'
      }
    ];
    let idx = 0;
    function showSlide() {
      const langEl = document.getElementById('hero-demo-lang');
      const codeEl = document.getElementById('hero-demo-code');
      const visEl = document.getElementById('hero-demo-visual');
      if (!langEl || !codeEl || !visEl) return;
      const s = slides[idx % slides.length];
      langEl.textContent = s.lang;
      codeEl.innerHTML = `<code>${s.code}</code>`;
      visEl.innerHTML = s.visual;
      idx++;
    }
    showSlide();
    clearInterval(heroDemoTimer);
    heroDemoTimer = setInterval(showSlide, 2700);
  }

  /* -------------------- MOUSE-FOLLOW SPOTLIGHT -------------------- */
  function bindSpotlights() {
    document.querySelectorAll('.spotlight-card, .realm-card').forEach((card) => {
      card.classList.add('spotlight-card');
      card.onmousemove = (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      };
    });
  }

  function renderGalaxyIslands() {
    // Handled by the 60fps playable 2D Canvas World in js/world.js
  }

  function renderWorldMap() {
    const mascotEl = document.getElementById('hero-mascot');
    mascotEl.innerHTML = mascotSvg('happy', 84);
    mascotEl.onclick = () => {
      Sound.pop();
      heroPhraseIdx = (heroPhraseIdx + 1) % heroPhrases.length;
      document.getElementById('hero-mascot-bubble').innerHTML = heroPhrases[heroPhraseIdx];
      mascotEl.innerHTML = mascotSvg(heroPhraseIdx % 2 === 0 ? 'happy' : 'celebrate', 84);
    };

    renderGalaxyIslands();

    const grid = document.getElementById('realms-grid');
    const filteredRealms = realms.filter((r) => state.filter === 'all' || r.category === state.filter);

    grid.innerHTML = filteredRealms
      .map((realm) => {
        const rLessons = lessons.filter((l) => l.realm === realm.id);
        const doneCount = rLessons.filter((l) => state.completed.includes(l.id)).length;
        const pct = Math.round((doneCount / rLessons.length) * 100);

        const questsHtml = rLessons
          .map((q) => {
            const isDone = state.completed.includes(q.id);
            return `
              <button class="quest-mini-btn ${isDone ? 'done' : ''}" data-lesson="${q.id}">
                <span>${q.title}</span>
                <span>${isDone ? '✅' : '→'}</span>
              </button>
            `;
          })
          .join('');

        return `
          <article class="realm-card spotlight-card" style="--realm-color: ${realm.color}">
            <div class="realm-top">
              <div class="realm-icon-box" style="background:${realm.color}">${realmEmblemSvg(realm.id, 32)}</div>
              <span class="realm-lang-pill">${realm.lang}</span>
            </div>
            <div>
              <h3>${realm.name}</h3>
              <p class="realm-desc">${realm.tagline}</p>
            </div>
            <div class="realm-progress-wrap">
              <div class="realm-progress-bar">
                <div class="realm-progress-fill" style="width:${pct}%"></div>
              </div>
              <span>${doneCount}/${rLessons.length}</span>
            </div>
            <div class="quest-mini-list">${questsHtml}</div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.quest-mini-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.pop();
        state.currentLessonId = btn.dataset.lesson;
        saveState();
        switchView('studio');
      });
    });

    bindSpotlights();
  }

  /* -------------------- LESSON STUDIO -------------------- */
  function getCurrentLesson() {
    return lessons.find((l) => l.id === state.currentLessonId) || lessons[0];
  }

  function updateLineNumbers() {
    const ed = document.getElementById('code-editor');
    const nums = document.getElementById('line-numbers');
    const count = Math.max(1, ed.value.split('\n').length);
    nums.innerHTML = Array.from({ length: count }, (_, i) => i + 1).join('<br>');
  }

  function renderConceptAnimation(lesson) {
    const stage = document.getElementById('concept-stage');
    document.getElementById('concept-title').textContent = lesson.conceptTitle;
    stage.innerHTML = '';
    lesson.conceptParts.forEach((part, idx) => {
      const el = document.createElement('span');
      if (part === '→' || part === '+') {
        el.className = 'concept-arrow';
        el.textContent = part;
      } else {
        el.className = 'concept-chip';
        el.style.animationDelay = `${idx * 0.14}s`;
        el.textContent = part;
      }
      stage.appendChild(el);
    });
  }

  function renderObjectives(lesson, checks = null) {
    const el = document.getElementById('lesson-objectives');
    if (checks && checks.length) {
      el.innerHTML = checks
        .map((c) => `<span class="obj-pill ${c.ok ? 'passed' : ''}">${c.ok ? '✅' : '⬜'} ${c.label}</span>`)
        .join('');
    } else {
      el.innerHTML = lesson.objectives.map((o) => `<span class="obj-pill">🎯 ${o}</span>`).join('');
    }
  }

  function loadLesson(lessonId) {
    Engines.clearTimers();
    state.currentLessonId = lessonId;
    saveState();
    const lesson = getCurrentLesson();
    const realm = realms.find((r) => r.id === lesson.realm);

    const rTag = document.getElementById('studio-realm-tag');
    rTag.textContent = `${realm.icon} ${realm.lang}`;
    rTag.style.background = `color-mix(in srgb, ${realm.color} 22%, transparent)`;
    rTag.style.color = realm.color;

    const switcher = document.getElementById('studio-quest-switcher');
    const siblings = lessons.filter((l) => l.realm === lesson.realm);
    switcher.innerHTML = siblings
      .map((q, idx) => {
        const done = state.completed.includes(q.id);
        return `<button class="quest-dot-btn ${q.id === lesson.id ? 'active' : ''} ${done ? 'done' : ''}" data-qid="${q.id}">Quest ${idx + 1}</button>`;
      })
      .join('');
    switcher.querySelectorAll('.quest-dot-btn').forEach((b) => {
      b.onclick = () => { Sound.pop(); loadLesson(b.dataset.qid); };
    });

    document.getElementById('studio-mascot').innerHTML = mascotSvg('happy', 68);
    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-xp').textContent = `+${lesson.xp} XP`;
    document.getElementById('lesson-story').textContent = lesson.story;
    speak(lesson.story);
    document.getElementById('editor-filename').textContent = lesson.filename;
    document.getElementById('stage-title').textContent = lesson.stageTitle;

    renderObjectives(lesson);
    renderConceptAnimation(lesson);

    const blocksEl = document.getElementById('code-blocks');
    blocksEl.innerHTML = '';
    lesson.blocks.forEach((snippet) => {
      const btn = document.createElement('button');
      btn.className = 'code-chip-btn';
      btn.textContent = snippet.replace(/\n/g, ' ↵ ');
      btn.onclick = () => {
        Sound.pop();
        const ed = document.getElementById('code-editor');
        const start = ed.selectionStart ?? ed.value.length;
        const end = ed.selectionEnd ?? ed.value.length;
        const prefix = start > 0 && ed.value[start - 1] !== '\n' ? '\n' : '';
        ed.value = ed.value.slice(0, start) + prefix + snippet + ed.value.slice(end);
        ed.focus();
        updateLineNumbers();
        previewStage(false);
      };
      blocksEl.appendChild(btn);
    });

    const ed = document.getElementById('code-editor');
    ed.value = lesson.starterCode;
    updateLineNumbers();

    document.getElementById('hint-banner').classList.add('hidden');
    const nextBtn = document.getElementById('btn-next-quest');
    const topNextBtn = document.getElementById('btn-top-next-quest');
    const prevBtn = document.getElementById('btn-prev-quest');
    const hasNext = !!getNextLessonId();
    const hasPrev = !!getPrevLessonId();

    nextBtn.classList.remove('hidden', 'btn-success');
    nextBtn.classList.add('btn-glass');
    nextBtn.textContent = hasNext ? 'Next →' : '🏆 Trophy Room →';
    if (topNextBtn) topNextBtn.textContent = hasNext ? 'Next →' : '🏆 Trophy Room';
    if (prevBtn) {
      prevBtn.disabled = !hasPrev;
      prevBtn.style.opacity = hasPrev ? '1' : '0.45';
    }
    const fb = document.getElementById('run-feedback');
    fb.className = 'status-feedback';
    fb.innerHTML = 'Ready! Edit code or tap 🧩 blocks, then hit <strong>Run &amp; Animate</strong>.';
    document.getElementById('console-lines').innerHTML =
      '<div class="console-muted">Hit "Run &amp; Animate" (or Ctrl+Enter) to watch your code come alive!</div>';

    previewStage(false);
  }

  function handleRunOutcome(lesson, result) {
    renderObjectives(lesson, result.checks);
    const fb = document.getElementById('run-feedback');
    const mascotEl = document.getElementById('studio-mascot');

    if (result.passed) {
      Sound.win();
      mascotEl.innerHTML = mascotSvg('celebrate', 68);
      fb.className = 'status-feedback ok';
      fb.textContent = '🎉 Quest Cleared! Awesome job!';
      const nextBtn = document.getElementById('btn-next-quest');
      nextBtn.classList.remove('hidden', 'btn-glass');
      nextBtn.classList.add('btn-success');
      nextBtn.textContent = getNextLessonId() ? 'Next Quest →' : '🏆 Trophy Room →';

      const firstTime = !state.completed.includes(lesson.id);
      if (firstTime) {
        state.completed.push(lesson.id);
        state.xp += lesson.xp;
        state.streak += 1;
        saveState();
        updateStatsHud();
      }
      launchConfetti();
      showCelebration(lesson, firstTime);
    } else {
      Sound.error();
      mascotEl.innerHTML = mascotSvg('oops', 68);
      fb.className = 'status-feedback err';
      fb.textContent = 'Almost there! Check the unchecked objectives or tap 💡 Hint.';
    }
  }

  function previewStage(isRun) {
    const lesson = getCurrentLesson();
    const code = document.getElementById('code-editor').value;
    const viewport = document.getElementById('stage-viewport');
    const controls = document.getElementById('stage-controls');
    const consoleEl = document.getElementById('console-lines');

    if (isRun) document.getElementById('studio-mascot').innerHTML = mascotSvg('thinking', 68);

    let res = { passed: false, checks: [] };
    if (lesson.engine === 'html') res = Engines.renderHtmlStage(viewport, controls, code, lesson, consoleEl, isRun);
    else if (lesson.engine === 'css') res = Engines.renderCssStage(viewport, controls, code, lesson, consoleEl, isRun);
    else if (lesson.engine === 'python') res = Engines.renderPythonStage(viewport, controls, code, lesson, consoleEl, isRun, (o) => handleRunOutcome(lesson, o));
    else if (lesson.engine === 'java') res = Engines.renderJavaStage(viewport, controls, code, lesson, consoleEl, isRun);
    else if (lesson.engine === 'php') res = Engines.renderPhpStage(viewport, controls, code, lesson, consoleEl, isRun, (o) => handleRunOutcome(lesson, o));

    if (isRun && !res.async) handleRunOutcome(lesson, res);
  }

  function getPrevLessonId() {
    const idx = lessons.findIndex((l) => l.id === state.currentLessonId);
    return idx <= 0 ? null : lessons[idx - 1].id;
  }

  function getNextLessonId() {
    const idx = lessons.findIndex((l) => l.id === state.currentLessonId);
    return idx === -1 || idx + 1 >= lessons.length ? null : lessons[idx + 1].id;
  }

  function showCelebration(lesson, firstTime) {
    const modal = document.getElementById('celebration-modal');
    document.getElementById('celebration-mascot').innerHTML = mascotSvg('celebrate', 94);
    document.getElementById('celebration-badge').textContent = lesson.badge.icon;
    document.getElementById('celebration-title').textContent = `Quest Cleared: ${lesson.badge.name}!`;
    document.getElementById('celebration-msg').textContent = lesson.badge.desc;
    document.getElementById('celebration-xp').textContent = firstTime ? `+${lesson.xp} XP Earned!` : 'Replay Cleared! ⭐';

    const nextId = getNextLessonId();
    document.getElementById('btn-cel-next').textContent = nextId ? 'Next Quest →' : '🏆 View Wardrobe & Badges';
    modal.classList.remove('hidden');
  }

  /* -------------------- FREE SANDBOX -------------------- */
  function initSandbox() { loadSandboxMode(state.sandboxMode); }

  function loadSandboxMode(mode) {
    state.sandboxMode = mode;
    const cfg = sandboxPresets[mode];
    document.querySelectorAll('.sandbox-tab').forEach((t) => t.classList.toggle('active', t.dataset.sandbox === mode));
    document.getElementById('sandbox-file-label').textContent = cfg.file;
    document.getElementById('sandbox-stage-title').textContent = cfg.title;
    document.getElementById('sandbox-editor').value = cfg.presets[state.sandboxPresetIdx % cfg.presets.length];
    runSandbox();
  }

  function runSandbox() {
    const mode = state.sandboxMode;
    const code = document.getElementById('sandbox-editor').value;
    const vp = document.getElementById('sandbox-viewport');
    const con = document.getElementById('sandbox-console');
    con.innerHTML = '';

    if (mode === 'web') {
      Engines.renderHtmlStage(vp, null, code, null, con, true);
      con.innerHTML = '<div class="console-ok">✨ Rendered live HTML! Click any button to fire a rocket!</div>';
    } else if (mode === 'python') {
      Engines.renderPythonStage(vp, null, code, null, con, true, null);
    } else if (mode === 'java') {
      Engines.renderJavaStage(vp, null, code, null, con, true);
      con.innerHTML = '<div class="console-ok">🏭 Java Mech assembled on conveyor!</div>';
    } else if (mode === 'php') {
      Engines.renderPhpStage(vp, null, code, null, con, true, null);
    }
  }

  /* -------------------- WARDROBE & BADGES -------------------- */
  function renderWardrobe() {
    document.getElementById('wardrobe-mascot').innerHTML = mascotSvg('celebrate', 148);
    const level = Math.floor(state.xp / 250) + 1;
    const ranks = ['Spark Apprentice', 'Pixel Coder', 'Logic Explorer', 'Realm Builder', 'Grand Code Wizard'];
    document.getElementById('wardrobe-title').textContent = `${ranks[Math.min(ranks.length - 1, level - 1)]} Codiee`;

    const hatBox = document.getElementById('hat-options');
    hatBox.innerHTML = HATS.map(
      (h) => `<button class="wardrobe-pill ${state.hat === h.id ? 'selected' : ''}" data-hat="${h.id}">${h.label}</button>`
    ).join('');
    hatBox.querySelectorAll('.wardrobe-pill').forEach((b) => {
      b.onclick = () => {
        Sound.star();
        state.hat = b.dataset.hat;
        saveState();
        renderWardrobe();
      };
    });

    const skinBox = document.getElementById('skin-options');
    skinBox.innerHTML = SKINS.map(
      (s) => `<button class="wardrobe-pill ${state.skin === s.id ? 'selected' : ''}" data-skin="${s.id}">${s.label}</button>`
    ).join('');
    skinBox.querySelectorAll('.wardrobe-pill').forEach((b) => {
      b.onclick = () => {
        Sound.star();
        state.skin = b.dataset.skin;
        saveState();
        renderWardrobe();
      };
    });
  }

  function renderBadgesView() {
    renderWardrobe();
    const summary = document.getElementById('progress-summary-grid');
    const level = Math.floor(state.xp / 250) + 1;
    const ranks = ['Spark Apprentice', 'Pixel Coder', 'Logic Explorer', 'Realm Builder', 'Grand Code Wizard'];
    const rank = ranks[Math.min(ranks.length - 1, level - 1)];

    summary.innerHTML = `
      <div class="summary-card"><div class="muted">Coder Rank</div><div class="big">✨ ${rank}</div></div>
      <div class="summary-card"><div class="muted">Total XP</div><div class="big">${state.xp} XP</div></div>
      <div class="summary-card"><div class="muted">Quests Cleared</div><div class="big">${state.completed.length} / ${lessons.length}</div></div>
      <div class="summary-card"><div class="muted">Code Blitz Best</div><div class="big">🕹️ ${state.blitzBest}</div></div>
    `;

    const grid = document.getElementById('badges-grid');
    grid.innerHTML = lessons
      .map((l) => {
        const unlocked = state.completed.includes(l.id);
        return `
          <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
            <span class="badge-emoji">${l.badge.icon}</span>
            <h4>${l.badge.name}</h4>
            <p>${l.badge.desc}</p>
            <div style="margin-top:8px;font-size:0.74rem;font-weight:800;color:${unlocked ? '#34d399' : '#94a3b8'}">
              ${unlocked ? 'UNLOCKED ✓' : 'LOCKED — ' + l.realm.toUpperCase()}
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* -------------------- EVENT WIRING -------------------- */
  function bindEvents() {
    document.getElementById('btn-home').onclick = () => { Sound.pop(); switchView('map'); };
    document.getElementById('btn-wardrobe-quick').onclick = () => { Sound.pop(); switchView('badges'); };

    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.onclick = () => { Sound.pop(); switchView(tab.dataset.view); };
    });

    document.getElementById('btn-continue-quest').onclick = () => {
      Sound.pop();
      const firstUnfinished = lessons.find((l) => !state.completed.includes(l.id)) || lessons[0];
      state.currentLessonId = firstUnfinished.id;
      switchView('studio');
    };
    document.getElementById('btn-open-arcade').onclick = () => { Sound.pop(); switchView('arcade'); };
    document.getElementById('btn-open-sandbox').onclick = () => { Sound.pop(); switchView('playground'); };
    document.getElementById('btn-back-map').onclick = () => { Sound.pop(); switchView('map'); };

    document.querySelectorAll('#realm-filter .filter-pill').forEach((pill) => {
      pill.onclick = () => {
        Sound.pop();
        state.filter = pill.dataset.filter;
        document.querySelectorAll('#realm-filter .filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        renderWorldMap();
      };
    });

    document.getElementById('btn-theme').onclick = () => {
      Sound.pop();
      const order = ['dark', 'light', 'sunset'];
      state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
      applyTheme();
      saveState();
    };
    document.getElementById('btn-voice').onclick = () => {
      state.voice = !state.voice;
      updateSoundBtn();
      Sound.pop();
      if (state.voice) speak('Hi! I am Codiee! Ready to play and code?');
      saveState();
    };
    document.addEventListener('click', (e) => {
      if (e.target.closest('button')) spawnClickSparks(e.clientX, e.clientY);
    });
    document.getElementById('btn-sound').onclick = () => {
      state.sound = !state.sound;
      Sound.setEnabled(state.sound);
      updateSoundBtn();
      if (state.sound) Sound.pop();
      saveState();
    };

    const ed = document.getElementById('code-editor');
    ed.addEventListener('input', () => {
      updateLineNumbers();
      const lesson = getCurrentLesson();
      if (lesson.engine === 'html' || lesson.engine === 'css' || lesson.engine === 'java') previewStage(false);
    });
    ed.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = ed.selectionStart;
        ed.value = ed.value.slice(0, s) + '  ' + ed.value.slice(ed.selectionEnd);
        ed.selectionStart = ed.selectionEnd = s + 2;
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        previewStage(true);
      }
    });

    document.getElementById('btn-run-code').onclick = () => { Sound.pop(); previewStage(true); };
    document.getElementById('btn-reset-code').onclick = () => {
      Sound.pop();
      ed.value = getCurrentLesson().starterCode;
      updateLineNumbers();
      previewStage(false);
    };
    document.getElementById('btn-hint').onclick = () => {
      Sound.pop();
      const banner = document.getElementById('hint-banner');
      banner.textContent = `💡 Codiee Hint: ${getCurrentLesson().hint}`;
      banner.classList.toggle('hidden');
    };
    document.getElementById('btn-solution').onclick = () => {
      Sound.pop();
      ed.value = getCurrentLesson().solution;
      updateLineNumbers();
      previewStage(false);
    };
    document.getElementById('btn-replay-concept').onclick = () => { Sound.pop(); renderConceptAnimation(getCurrentLesson()); };
    document.getElementById('btn-concept-demo').onclick = () => {
      Sound.pop();
      document.getElementById('concept-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
      renderConceptAnimation(getCurrentLesson());
    };
    function goNextQuest() {
      Sound.pop();
      const nextId = getNextLessonId();
      if (nextId) loadLesson(nextId);
      else switchView('badges');
    }
    document.getElementById('btn-next-quest').onclick = goNextQuest;
    document.getElementById('btn-top-next-quest').onclick = goNextQuest;
    document.getElementById('btn-prev-quest').onclick = () => {
      Sound.pop();
      const prevId = getPrevLessonId();
      if (prevId) loadLesson(prevId);
    };

    document.getElementById('btn-cel-stay').onclick = () => {
      Sound.pop();
      document.getElementById('celebration-modal').classList.add('hidden');
    };
    document.getElementById('btn-cel-next').onclick = () => {
      Sound.pop();
      document.getElementById('celebration-modal').classList.add('hidden');
      const nextId = getNextLessonId();
      if (nextId) loadLesson(nextId);
      else switchView('badges');
    };

    document.querySelectorAll('.sandbox-tab').forEach((tab) => {
      tab.onclick = () => { Sound.pop(); state.sandboxPresetIdx = 0; loadSandboxMode(tab.dataset.sandbox); };
    });
    document.getElementById('btn-sandbox-run').onclick = () => { Sound.pop(); runSandbox(); };
    document.getElementById('btn-sandbox-preset').onclick = () => { Sound.pop(); state.sandboxPresetIdx++; loadSandboxMode(state.sandboxMode); };

    document.getElementById('btn-reset-progress').onclick = () => {
      if (confirm('Reset all Codiee XP, streaks, high scores, and badges?')) {
        state.completed = [];
        state.xp = 0;
        state.streak = 1;
        state.blitzBest = 0;
        saveState();
        updateStatsHud();
        renderBadgesView();
      }
    };

    Arcade.bind();
    Arcade.setRewardHandler((score, earnedXp) => {
      if (score > state.blitzBest) state.blitzBest = score;
      state.xp += earnedXp;
      saveState();
      updateStatsHud();
      if (score >= 100) launchConfetti();
    });
  }

  /* -------------------- BOOT -------------------- */
  loadState();
  initStarfield();
  initHeroLiveDemo();
  bindEvents();
  if (World) {
    World.init({
      onEnterRealm(realmId) {
        const rLessons = lessons.filter((l) => l.realm === realmId);
        const nextQ = rLessons.find((l) => !state.completed.includes(l.id)) || rLessons[0];
        state.currentLessonId = nextQ.id;
        saveState();
        switchView('studio');
      },
      onCollectCoin(bonusXp) {
        state.xp += bonusXp;
        saveState();
        updateStatsHud();
      },
      getProgress() {
        const map = {};
        realms.forEach((r) => {
          map[r.id] = lessons.filter((l) => l.realm === r.id && state.completed.includes(l.id)).length;
        });
        return map;
      }
    });
  }
  updateStatsHud();
  renderWorldMap();
  if (World) World.start();
})();

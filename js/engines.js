/* =========================================================
   Codiee 2.0 Interactive Animated SVG Game Engines
   HTML Holo-Forge • CSS Space Arena • Python Cyber Grid
   Java Mech Factory • PHP Fiber-Optic Kitchen
   ========================================================= */
window.CodieeEngines = (function () {
  let activeTimers = [];

  function clearTimers() {
    activeTimers.forEach((t) => clearTimeout(t));
    activeTimers = [];
  }

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function sanitizeHtml(raw) {
    const template = document.createElement('template');
    template.innerHTML = raw;
    template.content.querySelectorAll('script, iframe, object, embed').forEach((el) => el.remove());
    template.content.querySelectorAll('*').forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        if (/^on/i.test(attr.name) || /^javascript:/i.test(attr.value)) {
          el.removeAttribute(attr.name);
        }
      });
    });
    return template.content;
  }

  function addLog(consoleEl, text, cls = 'console-info') {
    if (!consoleEl) return;
    const div = document.createElement('div');
    div.className = cls;
    div.textContent = text;
    consoleEl.appendChild(div);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  /* Custom Illustrated SVG Space Cat with Animated Jetpack */
  function spaceCatSvg() {
    return `
      <svg viewBox="0 0 110 110" width="84" height="84" aria-label="Space Cat">
        <!-- Jetpack flame -->
        <g class="jetpack-flame">
          <polygon points="43,86 55,108 67,86" fill="#f97316"/>
          <polygon points="48,86 55,101 62,86" fill="#fde047"/>
        </g>
        <!-- Helmet glass -->
        <circle cx="55" cy="48" r="34" fill="rgba(56,189,248,0.22)" stroke="#7dd3fc" stroke-width="3"/>
        <!-- Cat ears -->
        <polygon points="31,34 38,16 48,29" fill="#f472b6"/>
        <polygon points="79,34 72,16 62,29" fill="#f472b6"/>
        <!-- Cat face -->
        <circle cx="55" cy="49" r="24" fill="#fb7185"/>
        <circle cx="46" cy="46" r="4.2" fill="#0f172a"/>
        <circle cx="64" cy="46" r="4.2" fill="#0f172a"/>
        <circle cx="47.5" cy="44.5" r="1.5" fill="#fff"/>
        <circle cx="65.5" cy="44.5" r="1.5" fill="#fff"/>
        <polygon points="55,51 51.5,55 58.5,55" fill="#fde047"/>
        <path d="M49 58 Q55 63 61 58" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <!-- Space suit body -->
        <rect x="38" y="72" width="34" height="16" rx="8" fill="#8b5cf6" stroke="#c4b5fd" stroke-width="2"/>
        <circle cx="55" cy="80" r="3.5" fill="#34d399"/>
      </svg>
    `;
  }

  /* Custom Illustrated SVG Python Cyber Bot (rotates with direction) */
  function pyBotSvg(dir) {
    const angles = [0, 90, 180, 270];
    const rot = angles[dir] || 0;
    return `
      <svg viewBox="0 0 64 64" class="py-svg-bot" style="transform: rotate(${rot}deg)">
        <defs>
          <linearGradient id="pyBotG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </linearGradient>
        </defs>
        <rect x="10" y="12" width="40" height="40" rx="14" fill="url(#pyBotG)" stroke="#e0f2fe" stroke-width="2"/>
        <rect x="22" y="19" width="22" height="26" rx="7" fill="#0f172a"/>
        <circle cx="34" cy="27" r="3.5" fill="#34d399"/>
        <circle cx="34" cy="37" r="3.5" fill="#34d399"/>
        <!-- Direction arrow pointer on front -->
        <polygon points="52,24 62,32 52,40" fill="#fde047"/>
      </svg>
    `;
  }

  /* Custom Illustrated SVG Java Mech Robot */
  function javaMechSvg(isTurbo, hasClass) {
    const body1 = isTurbo ? '#f472b6' : hasClass ? '#38bdf8' : '#64748b';
    const body2 = isTurbo ? '#f97316' : '#8b5cf6';
    return `
      <svg viewBox="0 0 120 110" width="110" height="100" style="margin:0 auto;display:block">
        <defs>
          <linearGradient id="mechG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${body1}"/>
            <stop offset="100%" stop-color="${body2}"/>
          </linearGradient>
        </defs>
        ${isTurbo ? '<g class="jetpack-flame"><polygon points="36,88 45,108 54,88" fill="#f97316"/><polygon points="66,88 75,108 84,88" fill="#fde047"/></g>' : ''}
        <line x1="60" y1="8" x2="60" y2="20" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="7" r="5" fill="${isTurbo ? '#34d399' : '#fbbf24'}"/>
        <rect x="30" y="20" width="60" height="36" rx="14" fill="url(#mechG)" stroke="#f8fafc" stroke-width="2"/>
        <rect x="39" y="28" width="42" height="20" rx="8" fill="#0f172a"/>
        <circle cx="50" cy="38" r="4.5" fill="#38bdf8"/>
        <circle cx="70" cy="38" r="4.5" fill="#34d399"/>
        <rect x="26" y="59" width="68" height="30" rx="10" fill="url(#mechG)"/>
        <rect x="46" y="66" width="28" height="14" rx="5" fill="#0f172a"/>
        <circle cx="60" cy="73" r="4.5" fill="${isTurbo ? '#fbbf24' : '#38bdf8'}"/>
        <rect x="12" y="62" width="12" height="22" rx="6" fill="#6366f1"/>
        <rect x="96" y="62" width="12" height="22" rx="6" fill="#6366f1"/>
      </svg>
    `;
  }

  /* =========================================================
     1. HTML HOLO-FORGE
     ========================================================= */
  let htmlXray = false;

  function renderHtmlStage(viewport, controlsEl, code, lesson, consoleEl, isRun) {
    clearTimers();
    if (controlsEl) {
      controlsEl.innerHTML = `<button class="btn-mini" id="btn-toggle-xray">${htmlXray ? '🔍 X-Ray: ON' : '🔍 X-Ray Blocks'}</button>`;
      const btn = controlsEl.querySelector('#btn-toggle-xray');
      if (btn) {
        btn.onclick = () => {
          htmlXray = !htmlXray;
          window.CodieeSound.pop();
          renderHtmlStage(viewport, controlsEl, code, lesson, consoleEl, false);
        };
      }
    }

    const cleanFrag = sanitizeHtml(code || '');
    viewport.innerHTML = `
      <div class="html-browser-mock ${htmlXray ? 'xray-on' : ''}">
        ${isRun ? '<div class="holo-scanline"></div>' : ''}
        <div class="browser-chrome">
          <span>🌐</span>
          <div class="browser-url">https://codiee.world/${lesson ? lesson.id : 'sandbox'}</div>
          <span>✨ Holo-DOM</span>
        </div>
        <div class="html-render-area" id="html-render-area"></div>
      </div>
    `;

    const area = viewport.querySelector('#html-render-area');
    area.appendChild(cleanFrag);

    if (htmlXray) {
      Array.from(area.children).forEach((child) => {
        const badge = document.createElement('span');
        badge.className = 'xray-tag-pill';
        badge.textContent = `<${child.tagName.toLowerCase()}>`;
        child.prepend(badge);
      });
    }

    // Clicking any button inside the HTML preview launches an animated rocket!
    area.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.CodieeSound.star();
        btn.style.transform = 'scale(1.14)';
        later(() => (btn.style.transform = ''), 180);
        const rocket = document.createElement('div');
        rocket.className = 'html-flying-rocket';
        rocket.textContent = '🚀';
        area.appendChild(rocket);
        later(() => rocket.remove(), 1200);
        if (consoleEl) addLog(consoleEl, `🚀 Button "${btn.textContent.trim()}" fired a rocket!`, 'console-ok');
      });
    });

    if (!isRun || !lesson) return { passed: false, checks: [] };

    consoleEl.innerHTML = '';
    const checks = lesson.validate(area, code);
    checks.forEach((c) => {
      addLog(consoleEl, `${c.ok ? '✅' : '⬜'} ${c.label}`, c.ok ? 'console-ok' : 'console-warn');
    });
    const passed = checks.every((c) => c.ok);
    if (passed) addLog(consoleEl, '🎉 Holographic HTML page forged cleanly!', 'console-ok');
    return { passed, checks };
  }

  /* =========================================================
     2. CSS ANIMATED SPACE ARENA
     ========================================================= */
  function parseCssDeclarations(cssText) {
    let body = cssText;
    const braceMatch = cssText.match(/\{([\s\S]*)\}/);
    if (braceMatch) body = braceMatch[1];
    const props = {};
    body.split(';').forEach((pair) => {
      const idx = pair.indexOf(':');
      if (idx === -1) return;
      const key = pair.slice(0, idx).trim().toLowerCase();
      const val = pair.slice(idx + 1).trim();
      if (key && val) props[key] = val;
    });
    return props;
  }

  function applySafeCss(el, props) {
    const allowed = [
      'background', 'background-color', 'color', 'border-radius', 'border',
      'padding', 'margin', 'box-shadow', 'transform', 'display',
      'justify-content', 'align-items', 'flex-direction', 'gap',
      'font-size', 'font-weight', 'letter-spacing', 'opacity', 'width', 'height'
    ];
    Object.entries(props).forEach(([k, v]) => {
      if (allowed.includes(k)) el.style.setProperty(k, v);
    });
  }

  function renderCssStage(viewport, controlsEl, code, lesson, consoleEl, isRun) {
    clearTimers();
    if (controlsEl) controlsEl.innerHTML = `<span class="console-info" style="font-size:0.76rem">🎨 Live Animated CSS Arena</span>`;

    const mode = lesson?.config?.mode || 'shield';
    const props = parseCssDeclarations(code || '');

    if (mode === 'shield') {
      viewport.innerHTML = `
        <div class="css-arena">
          <div class="css-starfield"></div>
          <div class="ufo-attacker" title="Alien Bug UFO">🛸</div>
          <div class="ufo-laser"></div>
          <div class="css-shield-demo" id="css-target">
            <div style="font-size:2.3rem;margin-bottom:6px">🛡️</div>
            <strong>Codiee Energy Shield</strong>
            <p style="font-size:0.8rem;opacity:0.9;margin-top:4px">Deflect the UFO laser with CSS!</p>
          </div>
        </div>
      `;
      const target = viewport.querySelector('#css-target');
      applySafeCss(target, props);
    } else if (mode === 'flex-cat') {
      viewport.innerHTML = `
        <div class="css-arena">
          <div class="css-starfield"></div>
          <div class="css-flex-arena" id="css-target">
            <div class="warp-pad pos-center">WARP<br>PORTAL</div>
            <div class="space-cat-wrap" id="space-cat">${spaceCatSvg()}</div>
          </div>
        </div>
      `;
      const target = viewport.querySelector('#css-target');
      applySafeCss(target, props);
    } else if (mode === 'orbs') {
      viewport.innerHTML = `
        <div class="css-arena">
          <div class="css-starfield"></div>
          <div class="orb-trio" id="css-target">
            <div class="energy-orb">⚡</div>
            <div class="energy-orb">💎</div>
            <div class="energy-orb">🌟</div>
          </div>
        </div>
      `;
      const target = viewport.querySelector('#css-target');
      applySafeCss(target, props);
      if (props.transform) {
        viewport.querySelectorAll('.energy-orb').forEach((orb) => {
          orb.style.transform = props.transform;
        });
      }
    }

    if (!isRun || !lesson) return { passed: false, checks: [] };

    consoleEl.innerHTML = '';
    const checks = lesson.validate(props, viewport);
    checks.forEach((c) => {
      addLog(consoleEl, `${c.ok ? '✅' : '⬜'} ${c.label}`, c.ok ? 'console-ok' : 'console-warn');
    });
    const passed = checks.every((c) => c.ok);
    if (passed) {
      const cat = viewport.querySelector('#space-cat');
      if (cat) cat.classList.add('rescued');
      const shield = viewport.querySelector('.css-shield-demo');
      if (shield) shield.classList.add('deflected');
      addLog(consoleEl, '✨ CSS spell succeeded! Stage animated to victory!', 'console-ok');
    }
    return { passed, checks };
  }

  /* =========================================================
     3. PYTHON ROBO-LOGIC LAB
     ========================================================= */
  function evalPyExpr(expr, vars) {
    const trimmed = expr.trim();
    if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
      return trimmed.slice(1, -1);
    }
    if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
    if (trimmed === 'True') return true;
    if (trimmed === 'False') return false;
    if (trimmed in vars) return vars[trimmed];

    if (trimmed.includes('+')) {
      const parts = trimmed.split('+').map((p) => evalPyExpr(p, vars));
      if (parts.some((p) => typeof p === 'string')) return parts.join('');
      return parts.reduce((a, b) => Number(a) + Number(b), 0);
    }
    if (trimmed.includes('*')) {
      const [a, b] = trimmed.split('*').map((p) => Number(evalPyExpr(p, vars)));
      return a * b;
    }
    return trimmed;
  }

  function evalPyCondition(cond, vars) {
    const m = cond.match(/(.+?)(>=|<=|==|!=|>|<)(.+)/);
    if (!m) return Boolean(evalPyExpr(cond, vars));
    const left = evalPyExpr(m[1], vars);
    const op = m[2];
    const right = evalPyExpr(m[3], vars);
    switch (op) {
      case '>=': return left >= right;
      case '<=': return left <= right;
      case '==': return left == right;
      case '!=': return left != right;
      case '>': return left > right;
      case '<': return left < right;
      default: return false;
    }
  }

  function parsePythonToSteps(code) {
    const rawLines = code.split('\n');
    const vars = {};
    const actions = [];
    const prints = [];
    let usedLoop = false;
    let usedIf = false;
    const errors = [];

    function execBlock(lines, startIdx, baseIndent) {
      let i = startIdx;
      while (i < lines.length) {
        const raw = lines[i];
        const trimmed = raw.trim();
        if (!trimmed || trimmed.startsWith('#')) { i++; continue; }
        const indent = raw.search(/\S/);
        if (indent < baseIndent) break;
        if (indent > baseIndent) { i++; continue; }

        const forMatch = trimmed.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\((.+)\)\s*:$/);
        if (forMatch) {
          usedLoop = true;
          const varName = forMatch[1];
          const count = Math.min(12, Math.max(0, Number(evalPyExpr(forMatch[2], vars)) || 0));
          const body = [];
          let j = i + 1;
          while (j < lines.length) {
            const l = lines[j];
            if (!l.trim() || l.trim().startsWith('#')) { body.push(l); j++; continue; }
            if (l.search(/\S/) > indent) { body.push(l); j++; } else break;
          }
          const bodyIndent = body.find((l) => l.trim() && !l.trim().startsWith('#'))?.search(/\S/) ?? indent + 2;
          for (let step = 0; step < count; step++) {
            vars[varName] = step;
            actions.push({ type: 'var', name: varName, value: step, note: `Loop round ${step + 1}/${count}` });
            execBlock(body, 0, bodyIndent);
          }
          i = j;
          continue;
        }

        const ifMatch = trimmed.match(/^if\s+(.+)\s*:$/);
        if (ifMatch) {
          usedIf = true;
          const result = evalPyCondition(ifMatch[1], vars);
          actions.push({ type: 'log', text: `🔎 Checked if (${ifMatch[1]}) → ${result ? 'True!' : 'False'}` });
          const body = [];
          let j = i + 1;
          while (j < lines.length) {
            const l = lines[j];
            if (!l.trim() || l.trim().startsWith('#')) { body.push(l); j++; continue; }
            if (l.search(/\S/) > indent) { body.push(l); j++; } else break;
          }
          if (result && body.length) {
            const bodyIndent = body.find((l) => l.trim() && !l.trim().startsWith('#'))?.search(/\S/) ?? indent + 2;
            execBlock(body, 0, bodyIndent);
          }
          i = j;
          continue;
        }

        const printMatch = trimmed.match(/^print\((.*)\)$/);
        if (printMatch) {
          const val = String(evalPyExpr(printMatch[1], vars));
          prints.push(val);
          actions.push({ type: 'print', text: val });
          i++; continue;
        }

        if (/^move\(\s*\)$/.test(trimmed)) { actions.push({ type: 'move' }); i++; continue; }
        if (/^turn_right\(\s*\)$/.test(trimmed)) { actions.push({ type: 'turn_right' }); i++; continue; }
        if (/^turn_left\(\s*\)$/.test(trimmed)) { actions.push({ type: 'turn_left' }); i++; continue; }
        if (/^unlock_gate\(\s*\)$/.test(trimmed)) { actions.push({ type: 'unlock_gate' }); i++; continue; }

        const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
        if (assignMatch) {
          const vName = assignMatch[1];
          const vVal = evalPyExpr(assignMatch[2], vars);
          vars[vName] = vVal;
          actions.push({ type: 'var', name: vName, value: vVal, note: `Stored ${vName} = ${JSON.stringify(vVal)}` });
          i++; continue;
        }

        errors.push(`Line ${i + 1}: Unknown Python command "${trimmed}"`);
        i++;
      }
    }

    execBlock(rawLines, 0, 0);
    return { actions, vars, prints, usedLoop, usedIf, errors };
  }

  function drawPyGrid(viewport, state) {
    const dirs = ['EAST ➡️', 'SOUTH ⬇️', 'WEST ⬅️', 'NORTH ⬆️'];
    const cellsHtml = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const key = `${r},${c}`;
        const isBot = state.bot.r === r && state.bot.c === c;
        const isWall = state.walls.includes(key);
        const isGate = state.gate === key;
        const isGoal = state.goal === key;
        const hasStar = state.stars.includes(key);
        const visited = state.visited.includes(key);

        let cls = 'py-cell';
        if (visited) cls += ' visited';
        if (isWall) cls += ' wall';
        if (isGate) cls += state.gateUnlocked ? ' gate unlocked' : ' gate';
        if (isGoal) cls += ' goal';

        let content = '';
        if (isBot) content = pyBotSvg(state.bot.dir);
        else if (isWall) content = '🧱';
        else if (isGate) content = state.gateUnlocked ? '🔓' : '🔒';
        else if (hasStar) content = '<span class="py-star-spin">⭐</span>';
        else if (isGoal) content = '🌀';

        cellsHtml.push(`<div class="${cls}">${content}</div>`);
      }
    }

    const varItems = Object.entries(state.vars).length
      ? Object.entries(state.vars)
          .map(([k, v]) => `<div class="var-chip"><span>${escapeHtml(k)}</span> = ${escapeHtml(JSON.stringify(v))}</div>`)
          .join('')
      : `<div class="console-muted" style="font-size:0.75rem">No variables yet</div>`;

    viewport.innerHTML = `
      <div class="py-layout">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.76rem;margin-bottom:8px;color:var(--text-muted);font-weight:800">
            <span>🤖 Heading: ${dirs[state.bot.dir]}</span>
            <span>⭐ Stars: ${state.collectedStars}/${state.totalStars}</span>
          </div>
          <div class="py-grid">${cellsHtml.join('')}</div>
        </div>
        <div class="py-memory-box">
          <h4>🎒 Memory Box</h4>
          ${varItems}
        </div>
      </div>
    `;
  }

  function renderPythonStage(viewport, controlsEl, code, lesson, consoleEl, isRun, onDone) {
    clearTimers();
    if (controlsEl) controlsEl.innerHTML = `<span class="console-info" style="font-size:0.76rem">🐍 Animated Cyber-Bot Engine</span>`;

    const cfg = lesson?.config || {
      start: { r: 2, c: 0, dir: 0 },
      goal: '2,4',
      stars: ['2,1', '2,2', '2,3'],
      walls: ['1,2', '3,2'],
      gate: null
    };

    const state = {
      bot: { ...cfg.start },
      goal: cfg.goal,
      stars: [...(cfg.stars || [])],
      totalStars: (cfg.stars || []).length,
      collectedStars: 0,
      walls: [...(cfg.walls || [])],
      gate: cfg.gate || null,
      gateUnlocked: false,
      visited: [`${cfg.start.r},${cfg.start.c}`],
      vars: {}
    };

    drawPyGrid(viewport, state);
    if (!isRun) return { passed: false, checks: [] };

    consoleEl.innerHTML = '';
    const parsed = parsePythonToSteps(code || '');
    parsed.errors.forEach((e) => addLog(consoleEl, `⚠️ ${e}`, 'console-err'));

    const deltas = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    let stepDelay = 0;
    const stepMs = 300;

    parsed.actions.forEach((act) => {
      stepDelay += stepMs;
      later(() => {
        if (act.type === 'var') {
          state.vars[act.name] = act.value;
          window.CodieeSound.pop();
          addLog(consoleEl, `🎒 ${act.note}`, 'console-info');
        } else if (act.type === 'print') {
          window.CodieeSound.pop();
          addLog(consoleEl, `💬 Output: ${act.text}`, 'console-ok');
        } else if (act.type === 'log') {
          addLog(consoleEl, act.text, 'console-info');
        } else if (act.type === 'turn_right') {
          state.bot.dir = (state.bot.dir + 1) % 4;
          window.CodieeSound.step();
        } else if (act.type === 'turn_left') {
          state.bot.dir = (state.bot.dir + 3) % 4;
          window.CodieeSound.step();
        } else if (act.type === 'unlock_gate') {
          state.gateUnlocked = true;
          window.CodieeSound.star();
          addLog(consoleEl, '⚡ Hack Beam melted the Plasma Gate!', 'console-ok');
        } else if (act.type === 'move') {
          const [dr, dc] = deltas[state.bot.dir];
          const nr = state.bot.r + dr;
          const nc = state.bot.c + dc;
          const key = `${nr},${nc}`;
          if (nr < 0 || nr > 4 || nc < 0 || nc > 4 || state.walls.includes(key)) {
            window.CodieeSound.error();
            addLog(consoleEl, '💥 Bonk! Hit a wall.', 'console-err');
          } else if (state.gate === key && !state.gateUnlocked) {
            window.CodieeSound.error();
            addLog(consoleEl, '🔒 Blocked by Plasma Gate! Call unlock_gate() first.', 'console-err');
          } else {
            state.bot.r = nr;
            state.bot.c = nc;
            state.visited.push(key);
            if (state.stars.includes(key)) {
              state.stars = state.stars.filter((s) => s !== key);
              state.collectedStars++;
              window.CodieeSound.star();
              addLog(consoleEl, '⭐ Collected a Star!', 'console-ok');
            } else {
              window.CodieeSound.step();
            }
          }
        }
        drawPyGrid(viewport, state);
      }, stepDelay);
    });

    later(() => {
      if (!lesson) return;
      const result = {
        reachedGoal: `${state.bot.r},${state.bot.c}` === state.goal,
        collectedAllStars: state.collectedStars === state.totalStars,
        vars: state.vars,
        prints: parsed.prints,
        usedLoop: parsed.usedLoop,
        usedIf: parsed.usedIf,
        gateUnlocked: state.gateUnlocked
      };
      const checks = lesson.validate(result, code);
      checks.forEach((c) => addLog(consoleEl, `${c.ok ? '✅' : '⬜'} ${c.label}`, c.ok ? 'console-ok' : 'console-warn'));
      if (onDone) onDone({ passed: checks.every((c) => c.ok), checks });
    }, stepDelay + 250);

    return { async: true };
  }

  /* =========================================================
     4. JAVA MECH FACTORY
     ========================================================= */
  function parseJavaCode(code) {
    const vars = {};
    const types = {};
    let className = null;
    const methods = [];
    const calls = [];
    const prints = [];
    let instantiated = false;

    const classMatch = code.match(/class\s+([A-Z][a-zA-Z0-9_]*)/);
    if (classMatch) className = classMatch[1];

    const declRegex = /\b(String|int|double|boolean)\s+([a-zA-Z_]\w*)\s*=\s*([^;]+);/g;
    let m;
    while ((m = declRegex.exec(code)) !== null) {
      const type = m[1];
      const name = m[2];
      let rawVal = m[3].trim();
      if (type === 'String') rawVal = rawVal.replace(/^["']|["']$/g, '');
      else if (type === 'int' || type === 'double') rawVal = Number(rawVal);
      else if (type === 'boolean') rawVal = rawVal === 'true';
      vars[name] = rawVal;
      types[name] = type;
    }

    const methodRegex = /\bvoid\s+([a-zA-Z_]\w*)\s*\(\s*\)/g;
    while ((m = methodRegex.exec(code)) !== null) methods.push(m[1]);
    if (/new\s+[A-Z][a-zA-Z0-9_]*\s*\(/.test(code)) instantiated = true;

    const callRegex = /\b([a-zA-Z_]\w*)\.([a-zA-Z_]\w*)\s*\(\s*\)\s*;/g;
    while ((m = callRegex.exec(code)) !== null) {
      if (m[1] !== 'System') calls.push(m[2]);
    }

    const printRegex = /System\.out\.println\s*\(([^)]+)\)\s*;/g;
    while ((m = printRegex.exec(code)) !== null) {
      const parts = m[1].trim().split('+').map((p) => {
        const s = p.trim();
        if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1);
        return s in vars ? vars[s] : s;
      });
      prints.push(parts.join(''));
    }

    return { vars, types, className, methods, calls, prints, instantiated };
  }

  function renderJavaStage(viewport, controlsEl, code, lesson, consoleEl, isRun) {
    clearTimers();
    if (controlsEl) controlsEl.innerHTML = `<span class="console-info" style="font-size:0.76rem">☕ Animated Mech Assembly Line</span>`;

    const info = parseJavaCode(code || '');
    const botName = info.vars.name || info.className || 'CodieeMech';
    const powerVal = info.vars.power ?? info.vars.speed ?? null;
    const isTurbo = info.vars.turbo === true || info.calls.includes('launch') || info.calls.includes('boost');

    const tags = Object.entries(info.vars)
      .map(([k, v]) => `<span class="bot-stat-tag">${escapeHtml(info.types[k])} ${escapeHtml(k)}=${escapeHtml(v)}</span>`)
      .join('');
    const methodTags = info.methods.map((fn) => `<span class="bot-stat-tag">⚡ ${escapeHtml(fn)}()</span>`).join('');

    viewport.innerHTML = `
      <div class="java-factory">
        <div class="factory-crane"></div>
        <div class="factory-header">
          <span>🏭 JAVA MECH FACTORY v21</span>
          <span>${info.instantiated ? '🟢 MECH SPAWNED' : '🔵 BLUEPRINT SCAN'}</span>
        </div>
        <div class="factory-floor">
          <div class="blueprint-card">
            <div class="blueprint-title">📐 Blueprint</div>
            <div>class <strong>${escapeHtml(info.className || 'Robot')}</strong></div>
            <div style="margin-top:6px;color:#94a3b8">Fields: ${Object.keys(info.vars).length}</div>
            <div style="color:#94a3b8">Methods: ${info.methods.length}</div>
          </div>
          <div style="font-size:1.7rem;color:#f472b6">➡️</div>
          <div class="spawned-bot-card ${isRun && isTurbo ? 'launched' : ''}">
            ${javaMechSvg(isTurbo, !!info.className)}
            <strong>${escapeHtml(botName)}</strong>
            ${powerVal !== null ? `<div style="font-size:0.76rem;color:#34d399;margin-top:2px">Power: ${escapeHtml(powerVal)}⚡</div>` : ''}
            <div class="bot-stat-tags">
              ${tags || '<span class="bot-stat-tag">Add typed fields!</span>'}
              ${methodTags}
            </div>
          </div>
        </div>
        <div class="conveyor-belt"></div>
      </div>
    `;

    if (!isRun || !lesson) return { passed: false, checks: [] };

    consoleEl.innerHTML = '';
    info.prints.forEach((p) => addLog(consoleEl, `☕ Console: ${p}`, 'console-info'));
    if (info.calls.length) addLog(consoleEl, `⚡ Fired method(s): ${info.calls.map((c) => c + '()').join(', ')}`, 'console-ok');

    const checks = lesson.validate(info, code);
    checks.forEach((c) => addLog(consoleEl, `${c.ok ? '✅' : '⬜'} ${c.label}`, c.ok ? 'console-ok' : 'console-warn'));
    const passed = checks.every((c) => c.ok);
    if (passed) addLog(consoleEl, '🚀 Java Mech built & launched from the bay!', 'console-ok');
    return { passed, checks };
  }

  /* =========================================================
     5. PHP FIBER-OPTIC SERVER KITCHEN
     ========================================================= */
  function evalPhpExpr(expr, vars) {
    const parts = [];
    let current = '';
    let inQuote = null;
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if ((ch === '"' || ch === "'") && expr[i - 1] !== '\\') {
        inQuote = inQuote === ch ? null : inQuote || ch;
        current += ch;
      } else if (ch === '.' && !inQuote) {
        parts.push(current.trim());
        current = '';
      } else current += ch;
    }
    if (current.trim()) parts.push(current.trim());

    return parts.map((p) => {
      if ((p.startsWith('"') && p.endsWith('"')) || (p.startsWith("'") && p.endsWith("'"))) {
        let inner = p.slice(1, -1);
        if (p.startsWith('"')) inner = inner.replace(/\$([a-zA-Z_]\w*)/g, (_, vn) => (vn in vars ? vars[vn] : `$${vn}`));
        return inner;
      }
      if (p.startsWith('$')) {
        const vn = p.slice(1);
        return vn in vars ? vars[vn] : '';
      }
      if (/^-?\d+(\.\d+)?$/.test(p)) return Number(p);
      return p;
    }).join('');
  }

  function parsePhpCode(code) {
    const hasOpenTag = /<\?php/.test(code);
    const vars = {};
    const arrays = {};
    const outputs = [];
    let usedIf = false;
    let usedForeach = false;

    const body = code.replace(/<\?php/g, '').replace(/\?>/g, '');
    const arrRegex = /\$([a-zA-Z_]\w*)\s*=\s*\[([^\]]*)\]\s*;/g;
    let m;
    while ((m = arrRegex.exec(body)) !== null) {
      arrays[m[1]] = m[2].split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    }

    const varRegex = /\$([a-zA-Z_]\w*)\s*=\s*([^;\[\n]+);/g;
    while ((m = varRegex.exec(body)) !== null) {
      const raw = m[2].trim();
      vars[m[1]] = /^-?\d+(\.\d+)?$/.test(raw) ? Number(raw) : evalPhpExpr(raw, vars);
    }

    const foreachRegex = /foreach\s*\(\s*\$([a-zA-Z_]\w*)\s+as\s+\$([a-zA-Z_]\w*)\s*\)\s*\{([\s\S]*?)\}/g;
    let processedBody = body.replace(foreachRegex, (_, arrName, itemVar, inner) => {
      usedForeach = true;
      (arrays[arrName] || []).forEach((itemVal) => {
        const localVars = { ...vars, [itemVar]: itemVal };
        for (const em of inner.matchAll(/echo\s+([^;]+);/g)) outputs.push(evalPhpExpr(em[1], localVars));
      });
      return '';
    });

    const ifRegex = /if\s*\(\s*\$([a-zA-Z_]\w*)\s*(>=|<=|==|!=|>|<)\s*([^)]+)\)\s*\{([\s\S]*?)\}(?:\s*else\s*\{([\s\S]*?)\})?/g;
    processedBody = processedBody.replace(ifRegex, (_, vn, op, rhsRaw, thenBlock, elseBlock) => {
      usedIf = true;
      const left = vars[vn];
      const right = /^-?\d+/.test(rhsRaw.trim()) ? Number(rhsRaw.trim()) : rhsRaw.trim().replace(/^["']|["']$/g, '');
      let cond = false;
      if (op === '>=') cond = left >= right;
      else if (op === '<=') cond = left <= right;
      else if (op === '==') cond = left == right;
      else if (op === '!=') cond = left != right;
      else if (op === '>') cond = left > right;
      else if (op === '<') cond = left < right;
      const chosen = cond ? thenBlock : elseBlock || '';
      for (const em of chosen.matchAll(/echo\s+([^;]+);/g)) outputs.push(evalPhpExpr(em[1], vars));
      return '';
    });

    const echoRegex = /echo\s+([^;]+);/g;
    while ((m = echoRegex.exec(processedBody)) !== null) outputs.push(evalPhpExpr(m[1], vars));

    return { hasOpenTag, vars, arrays, outputs, usedIf, usedForeach };
  }

  function renderPhpStage(viewport, controlsEl, code, lesson, consoleEl, isRun, onDone) {
    clearTimers();
    if (controlsEl) controlsEl.innerHTML = `<span class="console-info" style="font-size:0.76rem">🐘 Fiber-Optic Server Kitchen</span>`;

    const parsed = parsePhpCode(code || '');
    const varPills = Object.entries(parsed.vars)
      .map(([k, v]) => `<div class="var-chip"><span>$${escapeHtml(k)}</span> = ${escapeHtml(JSON.stringify(v))}</div>`)
      .join('');
    const arrPills = Object.entries(parsed.arrays)
      .map(([k, arr]) => `<div class="var-chip"><span>$${escapeHtml(k)}</span> = [${arr.length} items]</div>`)
      .join('');

    viewport.innerHTML = `
      <div class="php-pipeline">
        <div class="php-nodes">
          <div class="php-node">
            <div class="php-node-title">👨‍🍳 PHP Server Kitchen <span class="php-gear ${isRun ? 'spin' : ''}" id="php-gear">⚙️</span></div>
            <div style="font-size:0.75rem;color:#94a3b8">Bubbling in server cauldron:</div>
            <div>${varPills || arrPills || '<span class="console-muted" style="font-size:0.75rem">Define $variables...</span>'}</div>
          </div>
          <div class="php-wire">
            <div class="php-wire-line"></div>
            <span class="php-packet ${isRun ? 'fly' : ''}" id="php-packet">🎁</span>
          </div>
          <div class="php-node">
            <div class="php-node-title">💻 Student Browser</div>
            <div class="php-browser-output" id="php-browser-output">
              ${isRun ? '<span style="color:#64748b">⚡ Receiving glowing HTML packet...</span>' : '<span style="color:#64748b">Click Run &amp; Animate to request page!</span>'}
            </div>
          </div>
        </div>
      </div>
    `;

    if (!isRun) return { passed: false, checks: [] };

    consoleEl.innerHTML = '';
    addLog(consoleEl, '📡 Browser requested /codiee.php over fiber-optic wire...', 'console-info');
    window.CodieeSound.pop();

    later(() => {
      const gear = viewport.querySelector('#php-gear');
      if (gear) gear.classList.remove('spin');
      const outBox = viewport.querySelector('#php-browser-output');
      const rawHtml = parsed.outputs.join('<br>');
      if (outBox) {
        outBox.innerHTML = '';
        if (rawHtml.trim()) outBox.appendChild(sanitizeHtml(rawHtml));
        else outBox.innerHTML = '<span style="color:#94a3b8">(Empty response — use echo!)</span>';
      }
      addLog(consoleEl, `🎁 Packet arrived with ${parsed.outputs.length} echoed output(s)!`, 'console-ok');
      if (!lesson) return;

      const checks = lesson.validate(parsed, code);
      checks.forEach((c) => addLog(consoleEl, `${c.ok ? '✅' : '⬜'} ${c.label}`, c.ok ? 'console-ok' : 'console-warn'));
      if (onDone) onDone({ passed: checks.every((c) => c.ok), checks });
    }, 950);

    return { async: true };
  }

  return {
    clearTimers,
    renderHtmlStage,
    renderCssStage,
    renderPythonStage,
    renderJavaStage,
    renderPhpStage
  };
})();

/* =========================================================
   Codiee Sound Engine — Zero-dependency Web Audio API synth
   ========================================================= */
window.CodieeSound = (function () {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.12, type = 'sine', gainVal = 0.12, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    pop() {
      tone(520, 0.07, 'triangle', 0.1);
      tone(740, 0.06, 'sine', 0.07, 0.04);
    },
    step() {
      tone(440, 0.08, 'sine', 0.09);
    },
    star() {
      tone(880, 0.1, 'triangle', 0.12);
      tone(1174, 0.12, 'sine', 0.1, 0.06);
    },
    error() {
      tone(220, 0.15, 'sawtooth', 0.07);
      tone(175, 0.18, 'sawtooth', 0.06, 0.1);
    },
    win() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => tone(n, 0.22, 'triangle', 0.13, i * 0.09));
    }
  };
})();

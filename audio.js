/* Sound engine — everything synthesized live with Web Audio. No audio files.

   The 30-second countdown cue is an ORIGINAL composition written for this game.
   It is not the Jeopardy! theme ("Think!" by Merv Griffin), which is copyrighted
   and deliberately not reproduced here. Same job, same tension, different tune.
*/

const Sound = (() => {
  let ctx = null;
  let master = null;
  let bedBus = null;
  let muted = false;
  let cueNodes = [];
  let cueTimer = null;

  // background bed
  const BED = { on: false, want: true, timer: null, next: 0, bar: 0, level: 1 };

  function ready() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
      bedBus = ctx.createGain();
      bedBus.gain.value = 0;
      bedBus.connect(master);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // one oscillator note
  function note(freq, t, dur, { type = 'triangle', gain = 0.2, glide = 0, bus = null, attack = 0.012 } = {}) {
    if (!ctx || muted) return null;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(20, glide), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus || master);
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  }

  // short filtered-noise click, for the ticking clock
  function tick(t, { gain = 0.16, freq = 2600, dur = 0.04 } = {}) {
    if (!ctx || muted) return null;
    const n = ctx.createBufferSource();
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    n.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = 1.4;
    const g = ctx.createGain();
    g.gain.value = gain;
    n.connect(f).connect(g).connect(master);
    n.start(t);
    return n;
  }

  // ---------- one-shot effects ----------

  function select() {
    if (!ready() || muted) return;
    const t = ctx.currentTime;
    note(mtof(84), t, 0.11, { type: 'sine', gain: 0.14 });
  }

  function correct() {
    if (!ready() || muted) return;
    const t = ctx.currentTime;
    [72, 76, 79, 84].forEach((m, i) =>
      note(mtof(m), t + i * 0.075, 0.42, { type: 'triangle', gain: 0.2 })
    );
  }

  function wrong() {
    if (!ready() || muted) return;
    const t = ctx.currentTime;
    note(mtof(46), t, 0.5, { type: 'sawtooth', gain: 0.17, glide: mtof(34) });
    note(mtof(47), t, 0.5, { type: 'square', gain: 0.1, glide: mtof(35) });
  }

  // Daily Double sting — fanfare up, then a hit
  function dailyDouble() {
    if (!ready() || muted) return;
    const t = ctx.currentTime;
    [60, 64, 67, 72, 76, 79, 84].forEach((m, i) =>
      note(mtof(m), t + i * 0.06, 0.3, { type: 'square', gain: 0.13 })
    );
    [48, 60, 64, 67].forEach(m =>
      note(mtof(m), t + 0.46, 1.1, { type: 'sawtooth', gain: 0.12 })
    );
    tick(t + 0.46, { gain: 0.3, freq: 1800, dur: 0.12 });
  }

  function reveal() {
    if (!ready() || muted) return;
    const t = ctx.currentTime;
    [67, 71, 74].forEach((m, i) =>
      note(mtof(m), t + i * 0.05, 0.5, { type: 'sine', gain: 0.15 })
    );
  }

  function fanfare() {
    if (!ready() || muted) return;
    const t = ctx.currentTime;
    const seq = [[60, 0], [64, .12], [67, .24], [72, .36], [79, .5], [84, .66]];
    seq.forEach(([m, d]) => note(mtof(m), t + d, 0.6, { type: 'square', gain: 0.16 }));
    [48, 55, 60, 64, 67, 72].forEach(m =>
      note(mtof(m), t + 0.88, 1.8, { type: 'triangle', gain: 0.11 })
    );
  }

  // ---------- the 30-second countdown cue ----------
  // Original tune. A minor, 120 bpm, i–VI–VII–V, ticking clock underneath,
  // tightening in the last four seconds, then a bell when time is up.

  function countdown(seconds = 30, onDone) {
    stopCountdown();
    if (!ready()) { if (onDone) cueTimer = setTimeout(onDone, seconds * 1000); return; }
    if (muted) { if (onDone) cueTimer = setTimeout(onDone, seconds * 1000); return; }

    const t0 = ctx.currentTime + 0.06;
    const beat = 0.5;                       // 120 bpm
    const bars = Math.floor(seconds / (beat * 4));
    // i – VI – VII – V  (root midi, chord tones)
    const prog = [
      { root: 33, tones: [57, 60, 64] },    // Am
      { root: 29, tones: [53, 57, 60] },    // F
      { root: 31, tones: [55, 59, 62] },    // G
      { root: 28, tones: [56, 59, 64] }     // E
    ];

    for (let b = 0; b < bars; b++) {
      const bar = prog[b % prog.length];
      const tb = t0 + b * beat * 4;
      const late = b >= bars - 2;           // last two bars lean harder

      // bass on 1 and 3
      note(mtof(bar.root), tb, 0.75, { type: 'triangle', gain: late ? 0.26 : 0.2 });
      note(mtof(bar.root), tb + beat * 2, 0.75, { type: 'triangle', gain: late ? 0.24 : 0.18 });

      // arpeggio on eighths
      for (let e = 0; e < 8; e++) {
        const m = bar.tones[e % bar.tones.length] + (e >= 4 ? 12 : 0);
        note(mtof(m), tb + e * (beat / 2), 0.26, {
          type: 'sine',
          gain: (late ? 0.13 : 0.1) * (e % 2 ? 0.65 : 1)
        });
      }

      // clock
      for (let k = 0; k < 4; k++) {
        tick(tb + k * beat, { gain: k === 0 ? 0.18 : 0.11, freq: k === 0 ? 2200 : 3000 });
      }
    }

    // last 4 seconds: double-time ticking, rising
    const tEnd = t0 + bars * beat * 4;
    for (let k = 0; k < 16; k++) {
      tick(tEnd - 4 + k * 0.25, { gain: 0.1 + k * 0.012, freq: 2200 + k * 90, dur: 0.035 });
    }

    // time's up
    note(mtof(72), tEnd, 1.2, { type: 'sine', gain: 0.22 });
    note(mtof(79), tEnd, 1.4, { type: 'sine', gain: 0.16 });
    note(mtof(84), tEnd + 0.1, 1.6, { type: 'sine', gain: 0.12 });

    if (onDone) cueTimer = setTimeout(onDone, seconds * 1000);
  }

  function stopCountdown() {
    clearTimeout(cueTimer);
    cueTimer = null;
    cueNodes.forEach(n => { try { n.stop(); } catch (e) {} });
    cueNodes = [];
    // hard-stop anything still ringing by ducking and restoring the master bus
    if (ctx && master) {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(0.0001, t + 0.08);
      setTimeout(() => {
        if (!master) return;
        const n = ctx.currentTime;
        master.gain.cancelScheduledValues(n);
        master.gain.setValueAtTime(muted ? 0 : 0.9, n);
      }, 140);
    }
  }

  // ---------- background bed ----------
  // A slow four-bar vamp that loops under the board: soft bass, a breathing pad
  // and the occasional bell. Original, written to sit under conversation —
  // it ducks when a clue is up and gets out of the way entirely for Final.

  const BED_BPM = 84;
  const BED_BEAT = 60 / BED_BPM;
  const BED_BAR = BED_BEAT * 4;

  // i9 – VI maj7 – III maj7 – VII 6, in A minor
  const BED_PROG = [
    { root: 33, pad: [57, 60, 64], bell: 72 },
    { root: 29, pad: [53, 57, 60], bell: 69 },
    { root: 36, pad: [52, 55, 59], bell: 67 },
    { root: 31, pad: [55, 59, 62], bell: 71 }
  ];

  function bedBar(t, n) {
    const ch = BED_PROG[n % BED_PROG.length];

    // bass: root on 1, fifth-ish lift on 3
    note(mtof(ch.root), t, BED_BEAT * 1.9, { type: 'triangle', gain: 0.10, bus: bedBus });
    note(mtof(ch.root + 12), t + BED_BEAT * 2, BED_BEAT * 1.6, { type: 'triangle', gain: 0.055, bus: bedBus });

    // pad: slow swell across the whole bar
    ch.pad.forEach((m, i) => {
      note(mtof(m), t + i * 0.02, BED_BAR * 1.05, {
        type: 'sine', gain: 0.040, bus: bedBus, attack: 0.5
      });
    });

    // bell, every other bar, light and late
    if (n % 2 === 1) {
      note(mtof(ch.bell), t + BED_BEAT * 2.5, 1.1, { type: 'sine', gain: 0.035, bus: bedBus });
      note(mtof(ch.bell + 7), t + BED_BEAT * 3.25, 0.9, { type: 'sine', gain: 0.022, bus: bedBus });
    }
  }

  function bedPump() {
    if (!ctx || !BED.on) return;
    const horizon = ctx.currentTime + 1.2;
    if (BED.next < ctx.currentTime) BED.next = ctx.currentTime + 0.06;
    while (BED.next < horizon) {
      bedBar(BED.next, BED.bar++);
      BED.next += BED_BAR;
    }
  }

  function bedGain() {
    return (BED.want && !muted) ? 0.9 * BED.level : 0;
  }

  function bedApply(ramp = 0.6) {
    if (!bedBus || !ctx) return;
    const t = ctx.currentTime;
    bedBus.gain.cancelScheduledValues(t);
    bedBus.gain.setValueAtTime(bedBus.gain.value, t);
    bedBus.gain.linearRampToValueAtTime(bedGain(), t + ramp);
  }

  // nothing is scheduled unless the bed is actually going to be heard
  function bedAudible() { return BED.on && BED.want && !muted && BED.level > 0; }

  function bedSync() {
    if (!ctx) return;
    if (bedAudible()) {
      if (!BED.timer) {
        BED.next = ctx.currentTime + 0.1;
        bedPump();
        BED.timer = setInterval(bedPump, 250);
      }
    } else if (BED.timer) {
      clearInterval(BED.timer);
      BED.timer = null;
    }
  }

  // level: 1 = full (board), ~0.3 = ducked (clue on screen), 0 = out of the way
  function bedStart(level = 1) {
    if (!ready()) return;
    BED.level = level;
    BED.on = true;
    bedSync();
    bedApply();
  }

  function bedSet(level) {
    if (!ready()) return;
    BED.level = level;
    BED.on = level > 0;
    bedApply(level === 0 ? 0.35 : 0.7);
    // let the tail ring out before the scheduler goes quiet
    if (level === 0) setTimeout(bedSync, 900); else bedSync();
  }

  function bedStop() { bedSet(0); }

  function setMusic(v) {
    BED.want = !!v;
    bedApply(0.4);
    if (BED.want) bedSync();
    else setTimeout(bedSync, 900);
    return BED.want;
  }

  function setMuted(v) {
    muted = !!v;
    if (muted) stopCountdown();
    if (master && ctx) master.gain.setValueAtTime(muted ? 0 : 0.9, ctx.currentTime);
    bedApply(0.2);
    if (muted) setTimeout(bedSync, 300); else bedSync();
    return muted;
  }

  return {
    unlock: ready,
    select, correct, wrong, dailyDouble, reveal, fanfare,
    countdown, stopCountdown, setMuted,
    bedStart, bedSet, bedStop, setMusic,
    get muted() { return muted; },
    get music() { return BED.want; }
  };
})();

// Start directly from the sketch button so browsers can unlock audio.
export function playSiren(): () => void {
  if (typeof window === "undefined" || !window.AudioContext) return () => {};
  let ctx: AudioContext;
  try {
    ctx = new AudioContext();
  } catch {
    return () => {};
  }

  const master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);
  const start = ctx.currentTime + 0.015;
  let stopped = false;
  const timer = window.setTimeout(stop, 8350);
  function stop() {
    if (stopped) return;
    stopped = true;
    window.clearTimeout(timer);
    if (ctx.state === "closed") return;
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.005);
    window.setTimeout(() => void ctx.close().catch(() => {}), 30);
  }
  void ctx.resume().catch(stop);

  function sound(at: number, duration: number, volume: number, type: OscillatorType, ...notes: number[]) {
    const t = start + at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(notes[0], t);
    for (let i = 1; i < notes.length; i++) {
      osc.frequency.exponentialRampToValueAtTime(notes[i], t + duration * i / (notes.length - 1));
    }
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + Math.min(0.015, duration * 0.1));
    if (duration >= 0.2 && notes.length > 1) {
      gain.gain.linearRampToValueAtTime(volume * 0.65, t + duration * 0.66);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + duration);
  }

  for (let i = 0; i < 4; i++) {
    sound(i * 0.25, 0.35, 0.58, "sine", i % 2 ? 970 : 590, i % 2 ? 590 : 970);
  }
  // The server counts down, then an old-fashioned cartoon whistle falls.
  [780, 980, 1280].forEach((hz, i) => sound(.33 + .67 * i, .18, .52, "triangle", hz));
  sound(1.86, .64, .41, "sine", 1640, 1080, 640, 150);
  sound(2.48, .95, .9, "triangle", 204, 85, 54, 37);

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length) ** 2;
  }
  const burst = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  burst.buffer = noise;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2900, start + 2.48);
  filter.frequency.exponentialRampToValueAtTime(220, start + 3.37);
  burst.connect(filter).connect(master);
  burst.start(start + 2.48);
  sound(3.61, .56, .25, "sine", 660, 486, 346, 135);
  sound(4.66, .2, .3, "triangle", 230, 114, 63);

  // Wood on wood, a softer bounce, then one lonely tear.
  for (const at of [6.14, 6.45]) {
    sound(at, .14, at === 6.14 ? .85 : .35, "triangle", 630, 180);
    sound(at, .1, .26, "square", 955, 370);
  }
  sound(6.63, .23, .33, "sine", 621);
  sound(7.93, .2, .45, "sine", 430, 1170, 810);
  return stop;
}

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
  for (const at of [1.55, 1.78]) {
    for (let i = 0; i < 3; i++) sound(at + i * 0.024, 0.046, 0.55, "square", 2100, 680);
    sound(at + 0.064, 0.15, 0.45, "sine", 1440);
  }
  sound(2.65, 0.31, 0.95, "triangle", 175, 43);
  sound(2.662, 0.09, 0.55, "sawtooth", 980, 130);
  for (const at of [2.98, 3.57]) {
    sound(at, 0.4, 0.75, "triangle", 360, 910, 380, 610, 205);
    sound(at + 0.23, 0.21, 0.5, "sine", 940, 1530, 700);
  }
  for (const at of [4.18, 4.3]) sound(at, 0.13, 0.75, "triangle", 430, 115);
  for (const hz of [2317, 3121, 4219, 5773]) sound(4.45, 0.42, 0.18, "square", hz);
  for (const at of [5.4, 6.15, 6.91]) {
    sound(at, 0.16, 0.48, "triangle", 159, 65);
    sound(at + 0.04, 0.24, 0.32, "sine", 640, 1140, 690);
  }
  sound(7.45, 0.72, 0.86, "sawtooth", 159, 92, 131, 78, 102, 48, 72, 36);
  sound(7.71, 0.32, 0.55, "triangle", 125, 45, 84, 39);
  return stop;
}

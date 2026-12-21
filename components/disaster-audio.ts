// Start directly from the sketch button so browsers can unlock audio.
export function playDisasterSound(stunt: number): () => void {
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
  const timer = window.setTimeout(stop, 4800);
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

  // Key clicks, the Enter key, then the sound of a very different consequence.
  for (const at of [0, .12, .22, .53, .68, .93, 1.27]) sound(at, .055, .28, "triangle", 770, 210);
  sound(1.67, .15, .52, "square", 155, 54);
  if (stunt === 0) {
    [420, 525, 630, 840].forEach((hz, i) => sound(1.9 + i * .12, .41, .35, "sine", hz, hz * 1.15));
  } else if (stunt === 1) {
    sound(1.8, .44, .43, "sine", 1280, 80);
    sound(2.21, .27, .6, "triangle", 185, 42);
    sound(2.57, .9, .17, "sine", 560, 830, 710, 890);
  } else if (stunt === 2) {
    for (let i = 0; i < 10; i++) sound(1.86 + i * .14, .11, .23, "triangle", 560, 280);
    sound(3.3, .55, .38, "sine", 1320);
  } else {
    sound(1.77, .6, .45, "triangle", 130, 480, 98);
    sound(2.41, .25, .31, "square", 82, 40);
    sound(2.72, .64, .31, "sine", 640, 520, 290);
  }
  return stop;
}

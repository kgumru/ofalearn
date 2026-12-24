/**
 * Short tunes written as text: "voice speed loudness: notes".
 * Notes are c d e f g a b, "eb" is a flat, a number is the octave (4 if left out), k and t are a low and a high drum,
 * "-" is silence and *2 makes a note twice as long. Example: "nefes 100 p: c d e*2 - g3".
 */
export const VOICES = ["metal", "nefes", "kaman", "mizrab"] as const;
type Voice = (typeof VOICES)[number];
export type Note = { at: number; len: number; hz: number; drum?: boolean };
export type Tune = { voice: Voice; loud: number; notes: Note[]; length: number };

const STEP: Record<string, number> = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };

export function parseTune(text: string): Tune {
  const [head, body] = text.split(":");
  if (!body) throw new Error(`No notes: ${text}`);
  let voice: Voice = "metal", speed = 120, loud = 0.5, at = 0;
  for (const w of head.split(" ").filter(Boolean)) {
    if ((VOICES as readonly string[]).includes(w)) voice = w as Voice;
    else if (/^\d+$/.test(w)) speed = +w;
    else if (w === "p") loud = 0.28;
    else if (w === "f") loud = 0.9;
    else throw new Error(`Unknown word "${w}" in ${text}`);
  }
  const notes: Note[] = [];
  for (const w of body.trim().split(/\s+/)) {
    const [, name, flat, octave, times] = /^([a-gkt-])(b?)(\d?)(?:\*([\d.]+))?$/.exec(w) ?? [];
    if (!name) throw new Error(`Unknown note "${w}" in ${text}`);
    const len = (60 / speed) * +(times ?? 1);
    if (name === "k" || name === "t") notes.push({ at, len, hz: name === "k" ? 140 : 300, drum: true });
    else if (name !== "-") notes.push({ at, len, hz: 440 * 2 ** ((STEP[name] - (flat ? 1 : 0) - 9) / 12 + +(octave || 4) - 4) });
    at += len;
  }
  return { voice, loud, notes, length: at };
}

export const canPlay = typeof window !== "undefined" && "AudioContext" in window;
let audio: AudioContext | undefined;
let stopLast = () => {};

/** Plays a tune with sounds made by the browser and returns a function that stops it. Only one tune plays at a time. */
export function playTune(text: string, onEnd: () => void = () => {}): () => void {
  stopLast();
  audio ??= new AudioContext();
  void audio.resume();
  const { voice, loud, notes, length } = parseTune(text);
  const ctx = audio, start = ctx.currentTime + 0.06, out = ctx.createGain();
  out.gain.value = loud;
  out.connect(ctx.destination);
  for (const n of notes) sound(ctx, out, n, start + n.at, voice);
  let over = false;
  const finish = () => { if (over) return; over = true; clearTimeout(timer); out.gain.setTargetAtTime(0, ctx.currentTime, 0.03); setTimeout(() => out.disconnect(), 300); onEnd(); };
  const timer = setTimeout(finish, (length + 0.5) * 1000);
  stopLast = finish;
  return finish;
}

function sound(ctx: AudioContext, out: AudioNode, n: Note, at: number, voice: Voice) {
  const tone = (type: OscillatorType, hz: number, volume: number, attack: number, fade: number, hold = 0) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), soft = ctx.createBiquadFilter();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, at);
    if (n.drum) osc.frequency.exponentialRampToValueAtTime(hz / 2, at + fade);
    soft.type = "lowpass";
    soft.frequency.value = type === "sawtooth" ? Math.max(1400, hz * 3) : 9000;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + attack);
    if (hold) gain.gain.setValueAtTime(volume, at + Math.max(attack, hold));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(attack, hold) + fade);
    osc.connect(soft).connect(gain).connect(out);
    osc.start(at);
    osc.stop(at + Math.max(attack, hold) + fade + 0.02);
  };
  if (n.drum) { tone("triangle", n.hz * 1.6, 0.9, 0.003, 0.2); return; }
  switch (voice) {
    case "metal": tone("sine", n.hz, 0.5, 0.004, 0.9); tone("sine", n.hz * 4, 0.1, 0.002, 0.15); return;
    case "nefes": tone("triangle", n.hz, 0.45, 0.05, 0.08, n.len * 0.85); return;
    case "kaman": tone("sawtooth", n.hz, 0.25, 0.09, 0.12, n.len * 0.9); return;
    case "mizrab": tone("sawtooth", n.hz, 0.4, 0.003, 0.5); return;
  }
}

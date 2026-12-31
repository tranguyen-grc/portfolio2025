import { useSyncExternalStore } from 'react';

const KEY = 'sound';
// Loudness of all sound effects together, and their share of it while a song is playing on the
// record player
const VOLUME = 3.5;
const MUSIC_SHARE = 0.35;
// MP3s start with a moment of silence, in seconds
const LEAD_IN = 0.022;
// Shortest wait between two plays of the same sound, in milliseconds
const REPEAT_MS = 45;
// How long before and after a click another sound counts as that button's own, in milliseconds
const OWN_SOUND_MS = 30;

const urls = import.meta.glob('./assets/sounds/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

// What each moment on the site sounds like. The files are all equally loud, so `volume` sets how
// quiet each one is. `vary` shifts the pitch a little each time, for sounds that repeat quickly.
const SOUNDS = {
  photos: { file: 'paper-slide-2', volume: 0.059 },
  books: { file: 'paper-slide-1', volume: 0.029 },
  popup: { file: 'paper-slide-5', volume: 0.028 },
  open: { file: 'camera-1', volume: 0.095 },
  zoom: { file: 'whoosh-1', volume: 0.06, vary: 0.05 },
  browse: { file: 'ticking-3', volume: 0.064, vary: 0.05 },
  knob: { file: 'click-3', volume: 0.164 },
  click: { file: 'click-2', volume: 0.11 },
  key: { file: 'click-2', volume: 0.11, vary: 0.04 },
  pickUp: { file: 'click-2', volume: 0.11 },
  putDown: { file: 'click-1', volume: 0.146 },
  tidy: { file: 'whoosh-2', volume: 0.036 },
  theme: { file: 'click-2', volume: 0.11 },
  caseStudy: { file: 'whoosh-4', volume: 0.031 },
  section: { file: 'ticking-3', volume: 0.04 },
  finished: { file: 'kalimba-2', volume: 0.04 },
  decode: { file: 'riser-2', volume: 0.077 },
  book: { file: 'page-flip-2', volume: 0.166 },
  page: { file: 'page-flip-1', volume: 0.071 },
  sent: { file: 'kalimba-2', volume: 0.057 },
};

const listeners = new Set();
const buffers = {};
const lastPlayed = {};
let lastSound = -Infinity;
let isOn = getSaved();
let context;
let output;
let loading;

// Storage can be blocked, in which case the choice lasts until the page is closed
function getSaved() {
  try {
    return localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
}

// Browsers only allow sound after a click or key press, so this has to run during one.
// Nothing is downloaded until then, or while sound is off.
function start() {
  if (!context) {
    context = new AudioContext();
    output = context.createGain();
    output.gain.value = VOLUME;
    output.connect(context.destination);
  }
  if (context.state !== 'running') context.resume().catch(() => {});

  const files = [...new Set(Object.values(SOUNDS).map(({ file }) => file))];
  loading ??= Promise.all(
    files.map(async (file) => {
      const response = await fetch(urls[`./assets/sounds/${file}.mp3`]);
      buffers[file] = await context.decodeAudioData(await response.arrayBuffer());
    }),
  ).catch(() => {
    // Tries again on the next click
    loading = undefined;
  });
  return loading;
}

// Does nothing while sound is off or hasn't loaded yet, so it can be called from anywhere
export function playSound(name) {
  const { file, volume, vary = 0 } = SOUNDS[name];
  if (!isOn || context?.state !== 'running' || !buffers[file]) return;
  const now = performance.now();
  lastSound = now;
  if (now - (lastPlayed[name] ?? -Infinity) < REPEAT_MS) return;
  lastPlayed[name] = now;

  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = buffers[file];
  source.playbackRate.value = 1 + (Math.random() * 2 - 1) * vary;
  gain.gain.value = volume;
  source.connect(gain).connect(output);
  source.start(0, LEAD_IN);
}

// Quiets the sound effects while a song plays
let hasMusic = false;
export function setMusicPlaying(value) {
  hasMusic = value;
  output?.gain.setTargetAtTime(VOLUME * (value ? MUSIC_SHARE : 1), context.currentTime, 0.1);
}

export function toggleSound() {
  isOn = !isOn;
  try {
    localStorage.setItem(KEY, isOn ? 'on' : 'off');
  } catch {
    // Not saved, but still applied
  }
  listeners.forEach((listener) => listener());
  if (!isOn) return;
  start().then(() => {
    setMusicPlaying(hasMusic);
    // Lets the visitor hear that it worked
    playSound('knob');
  });
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Whether sound effects are on. They start off, until the visitor turns them on.
export const useSoundOn = () => useSyncExternalStore(subscribe, () => isOn);

// For visitors who turned sound on before. Also wakes it if the browser paused it.
const wake = () => {
  if (isOn && (!loading || context.state !== 'running')) {
    start();
    setMusicPlaying(hasMusic);
  }
};
window.addEventListener('pointerup', wake, { capture: true });
window.addEventListener('keydown', wake, { capture: true });

// Every button and link clicks, unless pressing it already makes a sound of its own.
// `data-no-click-sound` keeps one silent.
window.addEventListener(
  'click',
  ({ target }) => {
    const button = target.closest?.('button, a[href], [role="button"]');
    if (!isOn || !button || button.closest('[data-no-click-sound]')) return;
    const pressed = performance.now();
    setTimeout(() => {
      if (lastSound < pressed - OWN_SOUND_MS) playSound('click');
    }, OWN_SOUND_MS);
  },
  { capture: true },
);

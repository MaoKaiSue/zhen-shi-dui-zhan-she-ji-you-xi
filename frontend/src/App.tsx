import { Component, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim, bytesToBase64, useSpaceViewer } from "./platform";
import { api, type ApiResponse } from "./api";
import { currentAim, preloadPersonDetector, usePersonDetection } from "./personDetect";

// The 3D gun (three.js) is by far the heaviest code in the app. Load it only
// when a battle/practice screen actually needs it, so the home screen opens
// fast and a WebGL failure can never take the whole game down with it.
const Gun3D = lazy(() => import("./Gun3D").then((m) => ({ default: m.Gun3D })));

class GunBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("3D gun unavailable, continuing without it", error);
  }
  render() {
    // No gun viewmodel is a cosmetic loss; the HUD, crosshair and firing
    // must keep working.
    return this.state.failed ? null : this.props.children;
  }
}

function GunView({ weaponId, flash, recoil }: { weaponId: string; flash: boolean; recoil: number }) {
  return (
    <GunBoundary>
      <Suspense fallback={null}>
        <Gun3D weaponId={weaponId} flash={flash} recoil={recoil} />
      </Suspense>
    </GunBoundary>
  );
}

// 表單欄位限制（與伺服器 server.mjs 的驗證一致）
const FIELDS = {
  createRoom: {
    playerName: { maxLength: 16, required: true },
    roomName: { maxLength: 24, required: true },
    password: { minLength: 4, maxLength: 20, required: true },
  },
  joinRoom: {
    code: { minLength: 4, maxLength: 10, required: true },
    password: { maxLength: 20, required: true },
  },
};
import { WEAPONS, WEAPON_CLASSES, weaponById, type Weapon, type WeaponClass } from "./weapons";

type RoomState = ApiResponse<typeof api, "getState">;
type PlayerPub = RoomState["players"][number];
type Team = "blue" | "orange";

const TEAM_LABEL: Record<Team, string> = { blue: "藍隊", orange: "橘隊" };
const TEAM_COLOR: Record<Team, string> = { blue: "#38bdf8", orange: "#fb923c" };

// Some phone webviews throw on localStorage access (blocked storage) and
// older ones lack crypto.randomUUID — neither may blank the game.
function storageGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function storageSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable: the session still works, it just won't persist */
  }
}

function getPlayerId(): string {
  const key = "battle-player-id";
  let id = storageGet(key);
  if (!id) {
    id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    storageSet(key, id);
  }
  return id;
}

// ---------- gun sound: real recordings ----------
// One-shot samples cut from The Free Firearm Sound Library (CC0, real range
// recordings: Walther PPQ 9mm, Bersa .380, 1911 .45, Ruger .22, AK-47,
// AR-15, SKS, Tikka .30-06, PPSh, Carl Gustav M45, Mosin Nagant), pitch/EQ
// shaped per model — suppressed guns are low-passed, the Desert Eagle and
// AWP are pitched down with extra low end. Two different recorded shots per
// gun alternate so full-auto fire never sounds like a looped sample. A
// synthesized fallback covers the brief moment before samples decode.
import glock180 from "./assets/guns/glock18-0.mp3";
import glock181 from "./assets/guns/glock18-1.mp3";
import usps0 from "./assets/guns/usps-0.mp3";
import usps1 from "./assets/guns/usps-1.mp3";
import p2500 from "./assets/guns/p250-0.mp3";
import p2501 from "./assets/guns/p250-1.mp3";
import fiveseven0 from "./assets/guns/fiveseven-0.mp3";
import fiveseven1 from "./assets/guns/fiveseven-1.mp3";
import deagle0 from "./assets/guns/deagle-0.mp3";
import deagle1 from "./assets/guns/deagle-1.mp3";
import galil0 from "./assets/guns/galil-0.mp3";
import galil1 from "./assets/guns/galil-1.mp3";
import famas0 from "./assets/guns/famas-0.mp3";
import famas1 from "./assets/guns/famas-1.mp3";
import ak470 from "./assets/guns/ak47-0.mp3";
import ak471 from "./assets/guns/ak47-1.mp3";
import m4a10 from "./assets/guns/m4a1-0.mp3";
import m4a11 from "./assets/guns/m4a1-1.mp3";
import awp0 from "./assets/guns/awp-0.mp3";
import awp1 from "./assets/guns/awp-1.mp3";
import m2490 from "./assets/guns/m249-0.mp3";
import m2491 from "./assets/guns/m249-1.mp3";
import negev0 from "./assets/guns/negev-0.mp3";
import negev1 from "./assets/guns/negev-1.mp3";
import rpk0 from "./assets/guns/rpk-0.mp3";
import rpk1 from "./assets/guns/rpk-1.mp3";
import pkm0 from "./assets/guns/pkm-0.mp3";
import pkm1 from "./assets/guns/pkm-1.mp3";
import mg420 from "./assets/guns/mg42-0.mp3";
import mg421 from "./assets/guns/mg42-1.mp3";

const SHOT_SAMPLES: Record<string, string[]> = {
  glock18: [glock180, glock181],
  usps: [usps0, usps1],
  p250: [p2500, p2501],
  fiveseven: [fiveseven0, fiveseven1],
  deagle: [deagle0, deagle1],
  galil: [galil0, galil1],
  famas: [famas0, famas1],
  ak47: [ak470, ak471],
  m4a1: [m4a10, m4a11],
  awp: [awp0, awp1],
  m249: [m2490, m2491],
  negev: [negev0, negev1],
  rpk: [rpk0, rpk1],
  pkm: [pkm0, pkm1],
  mg42: [mg420, mg421],
};

let audioCtx: AudioContext | null = null;
function ac(): AudioContext | null {
  try {
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state !== "running") void audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch {
    return null;
  }
}

let masterGain: GainNode | null = null;
let masterCtx: AudioContext | null = null;
let reverb: ConvolverNode | null = null;
let duckLevel = 1;

function master(ctx: AudioContext): GainNode {
  if (masterGain && masterCtx === ctx) return masterGain;
  // A compressor keeps overlapping full-auto shots from clipping into mush.
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.ratio.value = 12;
  comp.attack.value = 0.001;
  comp.release.value = 0.14;
  comp.connect(ctx.destination);
  masterGain = ctx.createGain();
  masterGain.gain.value = 0.95 * duckLevel;
  masterGain.connect(comp);
  // Outdoor/room reflection tail: generated stereo impulse, decaying noise.
  reverb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 1.4);
  const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
  }
  reverb.buffer = impulse;
  const reverbOut = ctx.createGain();
  reverbOut.gain.value = 0.5;
  reverb.connect(reverbOut).connect(masterGain);
  masterCtx = ctx;
  noiseBuffer = null;
  return masterGain;
}

/** Lower gunfire while a teammate is speaking so voice stays intelligible. */
function setGunDuck(level: number) {
  duckLevel = level;
  if (audioCtx && masterGain) {
    masterGain.gain.setTargetAtTime(0.95 * level, audioCtx.currentTime, 0.08);
  }
}

interface LoadedShot { buffer: AudioBuffer; offset: number }
const shotBuffers = new Map<string, LoadedShot[]>();
let shotLoadStarted = false;

function preloadGunSounds() {
  if (shotLoadStarted) return;
  shotLoadStarted = true;
  const ctx = ac();
  if (!ctx) return;
  for (const [weaponId, urls] of Object.entries(SHOT_SAMPLES)) {
    shotBuffers.set(weaponId, []);
    urls.forEach((url, idx) => {
      fetch(url)
        .then((r) => r.arrayBuffer())
        .then((buf) => ctx.decodeAudioData(buf))
        .then((buffer) => {
          // Skip the MP3 encoder's leading padding so the shot is instant.
          const data = buffer.getChannelData(0);
          let peak = 0;
          for (let i = 0; i < Math.min(data.length, ctx.sampleRate / 2); i++) {
            peak = Math.max(peak, Math.abs(data[i] ?? 0));
          }
          let onset = 0;
          for (let i = 0; i < data.length; i++) {
            if (Math.abs(data[i] ?? 0) > peak * 0.12) { onset = i; break; }
          }
          const list = shotBuffers.get(weaponId) ?? [];
          list[idx] = { buffer, offset: Math.max(0, onset / buffer.sampleRate - 0.003) };
          shotBuffers.set(weaponId, list);
        })
        .catch(() => { /* synthesized fallback remains available */ });
    });
  }
}

let noiseBuffer: AudioBuffer | null = null;
function noiseSource(ctx: AudioContext): AudioBufferSourceNode {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  return src;
}

function noiseLayer(
  ctx: AudioContext,
  out: AudioNode,
  at: number,
  dur: number,
  peak: number,
  filterType: BiquadFilterType,
  freqFrom: number,
  freqTo: number,
  rate: number,
) {
  const src = noiseSource(ctx);
  src.playbackRate.value = rate;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(Math.max(40, freqFrom), at);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqTo), at + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.001, at + dur);
  src.connect(filter).connect(gain).connect(out);
  src.start(at, Math.random() * 0.5);
  src.stop(at + dur + 0.03);
}

// Mechanical detail layered over the recording at close range: slide/bolt/
// belt action and the ejected casing landing, timed per gun type.
function playMechanics(ctx: AudioContext, out: GainNode, weapon: Weapon, t: number, scale: number) {
  const vary = 0.95 + Math.random() * 0.1;
  if (weapon.id === "awp") {
    // Bolt lift, pull back, push forward, lock down.
    [0.5, 0.66, 0.94, 1.08].forEach((d, i) => {
      noiseLayer(ctx, out, t + d, 0.035, 0.16 * scale, "bandpass", (i % 2 ? 1900 : 2600) * vary, 1300, vary);
    });
    return;
  }
  const mechDelay = weapon.cls === "pistol" ? 0.075 : weapon.cls === "mg" ? 0.045 : 0.06;
  noiseLayer(ctx, out, t + mechDelay, 0.03, 0.1 * scale, "bandpass", 2700 * vary, 1700, vary);
  if (weapon.cls === "mg") {
    noiseLayer(ctx, out, t + mechDelay + 0.035, 0.025, 0.07 * scale, "bandpass", 3400 * vary, 2200, vary);
  }
  // Brass casing tinkling on the ground a beat later (not every shot).
  if (Math.random() < 0.55) {
    const at = t + 0.28 + Math.random() * 0.25;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = (4200 + Math.random() * 2600) * vary;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.028 * scale, at);
    g.gain.exponentialRampToValueAtTime(0.0005, at + 0.09);
    osc.connect(g).connect(out);
    osc.start(at);
    osc.stop(at + 0.1);
  }
}

const shotVariant = new Map<string, number>();

interface ShotOpts {
  /** Metres from listener; 0/omitted = your own gun. */
  distanceM?: number | null;
  /** -1 left .. 1 right. */
  pan?: number;
}

function playShot(weapon: Weapon, opts: ShotOpts = {}) {
  preloadGunSounds();
  const ctx = ac();
  if (!ctx) return;
  const out = master(ctx);
  const dist = Math.max(0, opts.distanceM ?? 0);
  const own = dist <= 0.5;
  // Distance: quieter, duller (air absorbs highs), later (speed of sound),
  // and more reverb tail relative to the direct crack.
  const distGain = own ? 1 : Math.min(0.85, Math.max(0.07, 13 / (13 + dist)));
  const delay = own ? 0 : Math.min(0.3, dist / 343);
  const t = ctx.currentTime + delay;
  const big = weapon.id === "awp" || weapon.id === "deagle" || weapon.id === "pkm" || weapon.id === "ak47";
  const suppressed = weapon.id === "usps" || weapon.id === "m4a1";

  const chain: AudioNode[] = [];
  const gain = ctx.createGain();
  gain.gain.value = distGain;
  chain.push(gain);
  if (!own) {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = Math.max(650, 15000 * Math.exp(-dist / 38));
    chain.push(lp);
  }
  if (typeof ctx.createStereoPanner === "function" && opts.pan) {
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, opts.pan));
    chain.push(panner);
  }
  for (let i = 0; i < chain.length - 1; i++) chain[i]?.connect(chain[i + 1] as AudioNode);
  chain[chain.length - 1]?.connect(out);
  const head = chain[0] as AudioNode;
  if (reverb && !suppressed) {
    const wet = ctx.createGain();
    wet.gain.value = own ? (big ? 0.22 : 0.1) : Math.min(0.5, 0.12 + dist / 160);
    head.connect(wet).connect(reverb);
  }

  const variants = (shotBuffers.get(weapon.id) ?? []).filter(Boolean);
  const sample = variants.length
    ? variants[(shotVariant.get(weapon.id) ?? 0) % variants.length]
    : undefined;
  shotVariant.set(weapon.id, (shotVariant.get(weapon.id) ?? 0) + 1);
  if (sample) {
    const src = ctx.createBufferSource();
    src.buffer = sample.buffer;
    src.playbackRate.value = 0.985 + Math.random() * 0.03;
    src.connect(head);
    src.start(t, sample.offset);
  } else {
    playSynthShot(ctx, head, weapon, t);
  }
  if (dist < 25) playMechanics(ctx, out, weapon, t, own ? 1 : distGain);
}

// Fallback synthesis (only until the recordings decode, or if they fail).
function playSynthShot(ctx: AudioContext, out: AudioNode, weapon: Weapon, t: number) {
  const suppressed = weapon.id === "usps" || weapon.id === "m4a1";
  const big = weapon.id === "awp" || weapon.id === "deagle";
  const vary = 0.97 + Math.random() * 0.06;
  noiseLayer(ctx, out, t, 0.05, suppressed ? 0.3 : 0.75, "highpass", (suppressed ? 900 : 3200) * vary, 1800, vary);
  noiseLayer(ctx, out, t, big ? 0.42 : 0.13, suppressed ? 0.4 : 0.95, "lowpass", (suppressed ? 1300 : 3200) * vary, 320, vary);
  const osc = ctx.createOscillator();
  osc.type = "sine";
  const thump = big ? 62 : weapon.cls === "pistol" ? 150 : 118;
  osc.frequency.setValueAtTime(thump * vary, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(32, thump * 0.42), t + (big ? 0.42 : 0.13));
  const og = ctx.createGain();
  og.gain.setValueAtTime(0.55, t);
  og.gain.exponentialRampToValueAtTime(0.001, t + (big ? 0.42 : 0.13));
  osc.connect(og).connect(out);
  osc.start(t);
  osc.stop(t + 0.5);
}
function playTone(freq: number, dur = 0.12, vol = 0.2) {
  const ctx = ac();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}
const vibrate = (pattern: number | number[]) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* unsupported */
  }
};

// ---------- landscape (橫放) ----------
// Simulated landscape, deliberately NOT orientation lock: this game also
// runs inside an embedded phone webview, where screen.orientation.lock
// hangs, gets denied, or wedges the surface into a frozen black screen.
// So the landscape button never touches that API. It rotates the whole
// game UI 90 degrees with a CSS transform instead: the switch is instant,
// cannot hang, and works even when the phone's auto-rotate is off. The
// player then physically turns the phone to match. If the OS does rotate
// on its own (auto-rotate on), the real landscape viewport takes over and
// the simulated rotation switches itself off. Fullscreen (below) is a
// separate, optional button for playing in a real browser, where the
// browser toolbar eats the screen; it never locks orientation either, so
// the two features cannot wedge each other.
type LandscapeDir = 0 | 1 | -1; // 0 = portrait, 1 = rotate CW, -1 = rotate CCW
let landscapeDir: LandscapeDir = 0;
const landscapeListeners = new Set<() => void>();

function setLandscapeDir(dir: LandscapeDir) {
  if (landscapeDir === dir) return;
  landscapeDir = dir;
  landscapeListeners.forEach((fn) => fn());
}

function useLandscapeDir(): LandscapeDir {
  return useSyncExternalStore(
    (fn) => {
      landscapeListeners.add(fn);
      return () => {
        landscapeListeners.delete(fn);
      };
    },
    () => landscapeDir,
    () => 0 as LandscapeDir,
  );
}

function releaseLandscape() {
  setLandscapeDir(0);
}

/** One-time cleanup of any fullscreen state a previous version left behind. */
function exitStaleFullscreen() {
  try {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  } catch {
    /* unsupported */
  }
  try {
    screen.orientation.unlock?.();
  } catch {
    /* unsupported */
  }
}

/**
 * The actually-visible area of the page. The Muse shell overlays its own
 * header and tab bar on the viewport; the SDK root pads the page by
 * --header-height / --bottom-padding to clear them. A fixed element sized
 * with 100dvh/100dvw ignores that padding, so the simulated-landscape
 * surface used to extend under both bars and its edges were cut off.
 * App measures the padded (visible) rect and publishes it here; the rotated
 * container and all aim/target maths use it instead of raw viewport units.
 */
interface VisibleRect { left: number; top: number; width: number; height: number }
let visibleRect: VisibleRect | null = null;

function measureVisibleRect(): VisibleRect {
  const vv = window.visualViewport;
  const vw = vv?.width ?? window.innerWidth;
  const vh = vv?.height ?? window.innerHeight;
  let padTop = 0;
  let padBottom = 0;
  let padLeft = 0;
  let padRight = 0;
  const root = document.querySelector(".hatch-space-root[data-hatch-space-root]");
  if (root) {
    const cs = getComputedStyle(root);
    padTop = parseFloat(cs.paddingTop) || 0;
    padBottom = parseFloat(cs.paddingBottom) || 0;
    padLeft = parseFloat(cs.paddingLeft) || 0;
    padRight = parseFloat(cs.paddingRight) || 0;
  }
  const rect: VisibleRect = {
    left: (vv?.offsetLeft ?? 0) + padLeft,
    top: (vv?.offsetTop ?? 0) + padTop,
    width: Math.max(200, vw - padLeft - padRight),
    height: Math.max(200, vh - padTop - padBottom),
  };
  visibleRect = rect;
  return rect;
}

/** Effective game-surface size: swapped while simulated landscape is on. */
function effW(): number {
  return landscapeDir !== 0 && window.innerHeight > window.innerWidth
    ? (visibleRect?.height ?? window.innerHeight)
    : window.innerWidth;
}
function effH(): number {
  return landscapeDir !== 0 && window.innerHeight > window.innerWidth
    ? (visibleRect?.width ?? window.innerWidth)
    : window.innerHeight;
}

function LandscapeButton({ className, label = "📱 橫放" }: { className?: string; label?: string }) {
  const dir = useLandscapeDir();
  const [msg, setMsg] = useState("");
  const on = dir !== 0;
  return (
    <span
      className={`${className ?? "clip-tag bg-white/15 px-3 py-2 font-bold text-white backdrop-blur"} inline-flex items-center justify-center gap-1`}
    >
      <button
        type="button"
        aria-label={on ? "切回直放" : "橫放遊玩（畫面直接轉成橫向）"}
        aria-pressed={on}
        className="px-1 font-bold [min-height:0]"
        onClick={() => {
          if (on) {
            setLandscapeDir(0);
            setMsg("");
          } else if (window.innerWidth >= window.innerHeight) {
            setMsg("已橫放 ✓");
            setTimeout(() => setMsg(""), 2000);
          } else {
            setLandscapeDir(1);
            setMsg("");
          }
        }}
      >
        {msg || (on ? "📱 直放" : label)}
      </button>
      {on && (
        <button
          type="button"
          aria-label="翻轉橫放方向（畫面上下顛倒時按）"
          className="px-1 font-bold [min-height:0]"
          onClick={() => setLandscapeDir(dir === 1 ? -1 : 1)}
        >
          ↻
        </button>
      )}
    </span>
  );
}

// ---------- fullscreen (全螢幕) ----------
// For playing in a phone browser, where the address/tool bar eats a strip
// of the game. Hard rules learned from the earlier black-screen wedges:
//  - NEVER screen.orientation.lock (that is what froze); fullscreen here
//    only hides the browser chrome, 橫放 above handles rotation alone.
//  - Every step is timeout-raced and caught: if the request hangs, is
//    denied (embedded webview, iframe without permission), or the API
//    does not exist at all (iPhone Safari has no element fullscreen),
//    the game keeps running exactly as before and a hint explains the
//    加入主畫面 route instead. Nothing here can block or blank the UI.
//  - State comes from fullscreenchange, so leaving via the browser's own
//    gesture/button also flips our button back to 全螢幕.
type FsDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitFullscreenEnabled?: boolean;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type FsElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

function fsElement(): Element | null {
  const d = document as FsDocument;
  return document.fullscreenElement ?? d.webkitFullscreenElement ?? null;
}

/** Already chromeless: launched from the home screen / installed app. */
function isStandaloneDisplay(): boolean {
  try {
    return (
      window.matchMedia("(display-mode: fullscreen)").matches ||
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
  } catch {
    return false;
  }
}

let fsOn = false;
const fsListeners = new Set<() => void>();
function syncFullscreen() {
  const on = fsElement() !== null;
  if (on === fsOn) return;
  fsOn = on;
  fsListeners.forEach((fn) => fn());
}
function useFullscreen(): boolean {
  return useSyncExternalStore(
    (fn) => {
      if (fsListeners.size === 0) {
        document.addEventListener("fullscreenchange", syncFullscreen);
        document.addEventListener("webkitfullscreenchange", syncFullscreen);
      }
      fsListeners.add(fn);
      syncFullscreen();
      return () => {
        fsListeners.delete(fn);
      };
    },
    () => fsOn,
    () => false,
  );
}

// One shared hint toast (rendered once in App): fullscreen failures must
// explain themselves on whichever screen the button was pressed — home,
// lobby, or mid-battle — without covering the crosshair for long.
let fsToast = "";
let fsToastTimer: ReturnType<typeof setTimeout> | undefined;
const fsToastListeners = new Set<() => void>();
function showFsToast(text: string) {
  fsToast = text;
  fsToastListeners.forEach((fn) => fn());
  clearTimeout(fsToastTimer);
  fsToastTimer = setTimeout(() => {
    fsToast = "";
    fsToastListeners.forEach((fn) => fn());
  }, 6000);
}
function FullscreenToast() {
  const msg = useSyncExternalStore(
    (fn) => {
      fsToastListeners.add(fn);
      return () => {
        fsToastListeners.delete(fn);
      };
    },
    () => fsToast,
    () => "",
  );
  if (!msg) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4">
      <p
        role="status"
        className="max-w-md rounded-xl border border-amber-300/40 bg-black/90 px-4 py-3 text-center text-sm leading-relaxed font-bold text-amber-100 shadow-lg"
      >
        {msg}
      </p>
    </div>
  );
}

const FS_HINT_HOME_SCREEN =
  "這台裝置的瀏覽器不支援網頁全螢幕。點瀏覽器的分享／選單 →「加入主畫面」，再從主畫面開啟遊戲，就是全畫面了。";
const FS_HINT_FAILED =
  "全螢幕沒有成功（可能被瀏覽器擋下），畫面維持原樣。再按一次試試，或點分享／選單 →「加入主畫面」從主畫面開啟。";

/** Race a possibly-hanging fullscreen promise against a deadline. */
function fsWithTimeout(p: Promise<void> | void, ms: number): Promise<void> {
  return Promise.race([
    Promise.resolve(p),
    new Promise<void>((resolve) => setTimeout(resolve, ms)),
  ]);
}

let fsBusy = false;
async function toggleFullscreen() {
  if (fsBusy) return;
  const d = document as FsDocument;
  // Exit path: same timeout/catch discipline; the browser's own exit
  // gesture also works and syncs state via fullscreenchange.
  if (fsElement()) {
    fsBusy = true;
    try {
      await fsWithTimeout(
        document.exitFullscreen ? document.exitFullscreen() : d.webkitExitFullscreen?.(),
        2500,
      );
    } catch {
      /* already out, or browser refused: state sync below tells truth */
    } finally {
      fsBusy = false;
      syncFullscreen();
    }
    return;
  }
  if (isStandaloneDisplay()) {
    showFsToast("已經是全畫面了 ✓（從主畫面開啟的）");
    return;
  }
  const el = document.documentElement as FsElement;
  const request = el.requestFullscreen
    ? () => el.requestFullscreen()
    : el.webkitRequestFullscreen
      ? () => el.webkitRequestFullscreen?.()
      : null;
  if (!request || (document.fullscreenEnabled === false && !d.webkitFullscreenEnabled)) {
    showFsToast(FS_HINT_HOME_SCREEN);
    return;
  }
  fsBusy = true;
  try {
    await fsWithTimeout(request(), 3000);
    // Some browsers resolve before fullscreenElement is set; give it a
    // beat, then believe the element, not the promise.
    if (!fsElement()) await new Promise((r) => setTimeout(r, 350));
    syncFullscreen();
    if (!fsElement()) showFsToast(FS_HINT_FAILED);
  } catch {
    showFsToast(FS_HINT_FAILED);
  } finally {
    fsBusy = false;
    syncFullscreen();
  }
}

function FullscreenButton({
  className,
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "short" | "round";
}) {
  const on = useFullscreen();
  const label = on ? "退出全螢幕" : "全螢幕（隱藏瀏覽器工具列）";
  if (variant === "round") {
    return (
      <button
        type="button"
        aria-label={label}
        aria-pressed={on}
        onClick={() => void toggleFullscreen()}
        className={className}
      >
        <span className="text-lg leading-none">{on ? "🗗" : "⛶"}</span>
        <span className="text-[10px] font-bold">{on ? "退出" : "全螢幕"}</span>
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={on}
      onClick={() => void toggleFullscreen()}
      className={className}
    >
      {on
        ? variant === "short"
          ? "🗗 退出"
          : "🗗 退出全螢幕"
        : variant === "short"
          ? "⛶ 全螢幕"
          : "⛶ 全螢幕（隱藏工具列）"}
    </button>
  );
}

/**
 * Drag-to-scroll for the simulated-landscape surface.
 *
 * The rotated container has overflow-y:auto, but phone webviews do not
 * map touch pans onto the rotated axes: holding the phone sideways and
 * swiping "up/down" on the rotated UI is a physical left/right swipe,
 * which the browser does not turn into a vertical scroll of the rotated
 * box — the lobby (pick a gun, press OK) simply would not move and the
 * player was stuck. So while rotated we take the gesture over ourselves
 * (touch-action:none on the container stops the browser stealing it as
 * a native pan) and translate the finger's physical movement into the
 * rotated frame's vertical axis. Taps still tap (we only engage after a
 * clear vertical drag, and swallow the click that follows a drag so
 * scrolling over a weapon button doesn't select it), the duration slider
 * keeps its native drag, and battle screens are untouched because they
 * contain no scrollable ancestor for the gesture to land on — except the
 * finished-results overlay, which this also makes scrollable.
 */
function useRotatedDragScroll(
  ref: RefObject<HTMLDivElement | null>,
  active: boolean,
  dir: LandscapeDir,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !active || dir === 0) return;
    let scroller: HTMLElement | null = null;
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let locked = false;
    let dragged = false;
    let lastLocalY = 0;
    let lastT = 0;
    let velocity = 0; // scrollTop px per ms, for flick momentum
    let raf = 0;
    let clearDraggedTimer = 0;

    // Physical finger delta -> rotated-frame delta.
    // dir=1 is rotate(90deg): local +y points physical -x.
    // dir=-1 is rotate(-90deg): local +y points physical +x.
    const toLocal = (dx: number, dy: number) =>
      dir === 1 ? { x: dy, y: -dx } : { x: -dy, y: dx };

    const findScroller = (target: EventTarget | null): HTMLElement | null => {
      let node = target instanceof HTMLElement ? target : null;
      while (node) {
        const oy = getComputedStyle(node).overflowY;
        if ((oy === "auto" || oy === "scroll") && node.scrollHeight > node.clientHeight + 1) {
          return node;
        }
        if (node === el) break;
        node = node.parentElement;
      }
      return null;
    };

    const stopMomentum = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onTouchStart = (e: TouchEvent) => {
      stopMomentum();
      locked = false;
      dragged = false;
      velocity = 0;
      scroller = null;
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      if (!t) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target?.closest('input[type="range"], select, textarea')) return;
      scroller = findScroller(e.target);
      if (!scroller) return;
      startX = t.clientX;
      startY = t.clientY;
      startScroll = scroller.scrollTop;
      lastLocalY = 0;
      lastT = e.timeStamp;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!scroller || e.touches.length !== 1) return;
      const t = e.touches[0];
      if (!t) return;
      const local = toLocal(t.clientX - startX, t.clientY - startY);
      if (!locked) {
        // Engage only on a clear up/down drag in the rotated frame;
        // sideways gestures (and taps) are left alone.
        if (Math.abs(local.y) < 8 || Math.abs(local.y) < Math.abs(local.x)) return;
        locked = true;
        dragged = true;
      }
      e.preventDefault();
      const dt = Math.max(1, e.timeStamp - lastT);
      velocity = velocity * 0.7 + ((-(local.y - lastLocalY)) / dt) * 0.3;
      lastLocalY = local.y;
      lastT = e.timeStamp;
      scroller.scrollTop = startScroll - local.y;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (locked && scroller && e.timeStamp - lastT < 80 && Math.abs(velocity) > 0.05) {
        const target = scroller;
        let stepPx = velocity * 16;
        const step = () => {
          stepPx *= 0.94;
          target.scrollTop += stepPx;
          raf = Math.abs(stepPx) > 0.5 ? requestAnimationFrame(step) : 0;
        };
        raf = requestAnimationFrame(step);
      }
      if (dragged) {
        // Swallow the click the browser fires right after this touch,
        // then forget the drag so the next real tap goes through.
        window.clearTimeout(clearDraggedTimer);
        clearDraggedTimer = window.setTimeout(() => {
          dragged = false;
        }, 300);
      }
      scroller = null;
      locked = false;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    };

    const onWheel = (e: WheelEvent) => {
      const s = findScroller(e.target);
      if (!s) return;
      e.preventDefault();
      s.scrollTop += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("click", onClickCapture, true);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      stopMomentum();
      window.clearTimeout(clearDraggedTimer);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("click", onClickCapture, true);
      el.removeEventListener("wheel", onWheel);
    };
  }, [ref, active, dir]);
}

// ---------- camera + sensors ----------
// Manual camera rotation correction, applied only in simulated landscape.
// Phones/webviews disagree on whether the camera feed rotates with the
// physical device or stays locked to the (portrait) viewport, so after the
// automatic re-acquire in useCamera below, this button lets the player
// cycle the feed 90 degrees at a time until it matches the HUD. Persisted,
// because the right value is a property of their phone.
let camRot = (() => {
  const v = Number(storageGet("battle-cam-rot"));
  return v === 90 || v === 180 || v === 270 ? v : 0;
})();
const camRotListeners = new Set<() => void>();
function cycleCamRot() {
  camRot = (camRot + 90) % 360;
  storageSet("battle-cam-rot", String(camRot));
  camRotListeners.forEach((fn) => fn());
}
function useCamRot(): number {
  return useSyncExternalStore(
    (fn) => {
      camRotListeners.add(fn);
      return () => {
        camRotListeners.delete(fn);
      };
    },
    () => camRot,
    () => 0,
  );
}

function CamRotateButton({ className }: { className?: string }) {
  const dir = useLandscapeDir();
  if (dir === 0) return null;
  return (
    <button
      type="button"
      aria-label="鏡頭畫面轉向（鏡頭方向跟畫面不一致時按）"
      className={className}
      onClick={cycleCamRot}
    >
      鏡頭↻
    </button>
  );
}

/**
 * The camera viewfinder. In simulated landscape the HUD is CSS-rotated but
 * the feed may not be, so the video gets its own rotation (see camRot) with
 * swapped width/height at 90/270 degrees so it still fills the surface
 * instead of being cropped to a portrait slice.
 */
function CameraFeed({
  videoRef,
  zoom = 1,
  label,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  zoom?: number;
  label: string;
}) {
  const dir = useLandscapeDir();
  const rot = useCamRot();
  const fake = dir !== 0 && typeof window !== "undefined" && window.innerHeight > window.innerWidth;
  const applied = fake ? rot : 0;
  const swapped = applied === 90 || applied === 270;
  return (
    <video
      ref={videoRef}
      playsInline
      muted
      aria-label={label}
      className={swapped ? "absolute object-cover" : "absolute inset-0 h-full w-full object-cover"}
      style={
        swapped
          ? {
              left: "50%",
              top: "50%",
              // Battle surface is the viewport swapped (wide 100vh, tall
              // 100vw); rotating the video 90 degrees swaps its box again,
              // so pre-rotation it must be 100vw wide x 100vh tall to fill
              // the surface (shell bars only make this overfill slightly,
              // which overflow-hidden crops).
              width: "100vw",
              height: "100vh",
              maxWidth: "none",
              transform: `translate(-50%, -50%) rotate(${applied}deg) scale(${zoom})`,
            }
          : { transform: `rotate(${applied}deg) scale(${zoom})` }
      }
    />
  );
}

function useCamera(enabled: boolean) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  useEffect(() => {
    if (!enabled) return;
    let stream: MediaStream | null = null;
    let cancelled = false;
    let starting = false;
    let restartQueued = false;
    let lastStartAt = 0;
    let gyroRestarts = 0;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const acquire = async (): Promise<MediaStream> => {
      // Cap the stream at 720p/30fps: an unconstrained request can hand back
      // a 4K feed whose decode + full-screen scaling, next to the WebGL gun,
      // is enough to freeze or black out a mid-range phone.
      // In simulated landscape, ask for a genuinely landscape frame first
      // (exact 1280x720): the viewport is still portrait, so a plain ideal
      // request keeps delivering a portrait frame that object-cover crops
      // to a narrow slice — the camera "not following" the landscape HUD.
      // If the webview refuses exact landscape, fall back to ideal.
      const base = { facingMode: "environment" as const, frameRate: { ideal: 30, max: 30 } };
      const attempts: MediaTrackConstraints[] =
        landscapeDir !== 0
          ? [
              { ...base, width: { exact: 1280 }, height: { exact: 720 } },
              { ...base, width: { ideal: 1280 }, height: { ideal: 720 }, aspectRatio: { ideal: 16 / 9 } },
            ]
          : [{ ...base, width: { ideal: 720 }, height: { ideal: 1280 } }];
      let lastErr: unknown = null;
      for (const video of attempts) {
        try {
          return await navigator.mediaDevices.getUserMedia({ video, audio: false });
        } catch (e) {
          lastErr = e;
        }
      }
      throw lastErr;
    };

    const start = () => {
      if (starting) {
        restartQueued = true;
        return;
      }
      starting = true;
      lastStartAt = Date.now();
      // First try acquiring alongside the old stream (no black gap); some
      // webviews refuse a second capture of the same camera, so on failure
      // stop the old stream and try once more.
      acquire()
        .catch(async (e) => {
          if (!stream) throw e;
          stream.getTracks().forEach((t) => {
            t.onended = null;
            t.stop();
          });
          stream = null;
          return acquire();
        })
        .then((s) => {
          if (cancelled) {
            s.getTracks().forEach((t) => t.stop());
            return;
          }
          // Swap only once the new stream is live, so a failed re-acquire
          // (e.g. on landscape toggle) never blacks out a working feed.
          const old = stream;
          stream = s;
          // If the OS kills the track (app switch, another app grabs the
          // camera), restart instead of leaving a frozen/black viewfinder.
          s.getVideoTracks().forEach((t) => {
            t.onended = () => {
              if (cancelled || stream !== s) return;
              setCameraOn(false);
              retryTimer = setTimeout(start, 1500);
            };
          });
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            void videoRef.current.play().catch(() => {});
          }
          old?.getTracks().forEach((t) => {
            t.onended = null;
            t.stop();
          });
          setCameraOn(true);
          setCameraError("");
        })
        .catch(() => {
          // Keep any existing feed; only report when we have nothing.
          if (!stream) setCameraError("鏡頭未開啟（可能未授權），仍可用準星與定位作戰");
        })
        .finally(() => {
          starting = false;
          if (restartQueued && !cancelled) {
            restartQueued = false;
            start();
          }
        });
    };
    const scheduleRestart = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(start, 350);
    };
    start();
    // Toggling simulated landscape changes which frame orientation we need;
    // re-acquire so the feed matches the HUD instead of staying portrait.
    const onLandscapeChange = () => {
      gyroRestarts = 0;
      scheduleRestart();
    };
    landscapeListeners.add(onLandscapeChange);
    // Some webviews only honour the physical orientation at capture start:
    // the player taps 橫放 first, then turns the phone. If the phone is now
    // held landscape (gamma near +-90) but frames are still portrait,
    // re-acquire once the turn has happened. Capped and throttled so it
    // can never loop.
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (landscapeDir === 0 || e.gamma === null || Math.abs(e.gamma) < 55) return;
      const v = videoRef.current;
      if (!v || v.videoWidth === 0 || v.videoWidth >= v.videoHeight) return;
      if (gyroRestarts >= 3 || Date.now() - lastStartAt < 4000) return;
      gyroRestarts += 1;
      scheduleRestart();
    };
    window.addEventListener("deviceorientation", onOrientation);
    const onVisible = () => {
      if (!document.hidden) void videoRef.current?.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (debounceTimer) clearTimeout(debounceTimer);
      landscapeListeners.delete(onLandscapeChange);
      window.removeEventListener("deviceorientation", onOrientation);
      document.removeEventListener("visibilitychange", onVisible);
      stream?.getTracks().forEach((t) => {
        t.onended = null;
        t.stop();
      });
      setCameraOn(false);
    };
  }, [enabled]);
  return { videoRef, cameraOn, cameraError };
}

interface Pos {
  lat: number | null;
  lng: number | null;
  heading: number | null;
}

function useSensors(enabled: boolean) {
  const posRef = useRef<Pos>({ lat: null, lng: null, heading: null });
  const [hasGps, setHasGps] = useState(false);
  const [hasCompass, setHasCompass] = useState(false);
  const [needsCompassPermission, setNeedsCompassPermission] = useState(false);

  // Sensor callbacks fire many times a second; only touch React state when
  // the on/off status actually flips, never per reading.
  const gpsOnRef = useRef(false);
  const compassOnRef = useRef(false);
  const markGps = useCallback((on: boolean) => {
    if (gpsOnRef.current !== on) {
      gpsOnRef.current = on;
      setHasGps(on);
    }
  }, []);
  const markCompass = useCallback(() => {
    if (!compassOnRef.current) {
      compassOnRef.current = true;
      setHasCompass(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled || !navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition(
      (p) => {
        posRef.current.lat = p.coords.latitude;
        posRef.current.lng = p.coords.longitude;
        if (p.coords.heading !== null && !Number.isNaN(p.coords.heading)) {
          posRef.current.heading = p.coords.heading;
          markCompass();
        }
        markGps(true);
      },
      () => markGps(false),
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 },
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, [enabled, markGps, markCompass]);

  const detachRef = useRef<(() => void) | null>(null);
  const [compassDenied, setCompassDenied] = useState(false);

  const attachOrientation = useCallback(() => {
    if (detachRef.current) return detachRef.current;
    // Some Android webviews only deliver the absolute variant; whichever
    // source reports first wins so the two never fight over the heading.
    let source: string | null = null;
    const handler = (e: DeviceOrientationEvent) => {
      const webkit = (e as DeviceOrientationEvent & { webkitCompassHeading?: number }).webkitCompassHeading;
      const heading =
        typeof webkit === "number" ? webkit : e.alpha !== null ? (360 - e.alpha) % 360 : null;
      if (heading === null) return;
      if (source === null) source = e.type;
      if (e.type !== source) return;
      posRef.current.heading = heading;
      markCompass();
    };
    window.addEventListener("deviceorientation", handler);
    window.addEventListener("deviceorientationabsolute", handler as EventListener);
    const detach = () => {
      window.removeEventListener("deviceorientation", handler);
      window.removeEventListener("deviceorientationabsolute", handler as EventListener);
      if (detachRef.current === detach) detachRef.current = null;
    };
    detachRef.current = detach;
    return detach;
  }, [markCompass]);

  useEffect(() => {
    if (!enabled) return;
    const doe = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof doe.requestPermission === "function") {
      setNeedsCompassPermission(true);
      return;
    }
    return attachOrientation();
  }, [enabled, attachOrientation]);

  // Must be called from a tap: iOS only grants motion access inside a user
  // gesture. On Android there is no permission API, so this just (re)attaches
  // the listener — if readings still never arrive, the webview is not
  // exposing the gyroscope at all and drag aiming is the fallback.
  const requestCompass = useCallback(async () => {
    const doe = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    try {
      if (typeof doe.requestPermission === "function") {
        const res = await doe.requestPermission();
        if (res !== "granted") {
          setCompassDenied(true);
          return;
        }
      }
      setCompassDenied(false);
      setNeedsCompassPermission(false);
      attachOrientation();
    } catch {
      setCompassDenied(true);
    }
  }, [attachOrientation]);

  return { posRef, hasGps, hasCompass, needsCompassPermission, compassDenied, requestCompass };
}

function fmtClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ---------- weapon picker ----------
function StatBar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className="flex items-center gap-1.5 text-[10px] text-[var(--dim)]">
      <span className="w-7 shrink-0">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded bg-black/50">
        <div className="h-full bg-[var(--accent)]" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
    </div>
  );
}

function WeaponPicker({
  selectedId,
  onSelect,
  disabled,
}: {
  selectedId: string;
  onSelect: (w: Weapon) => void;
  disabled?: boolean;
}) {
  const [tab, setTab] = useState<WeaponClass>(weaponById(selectedId).cls);
  const list = WEAPONS.filter((w) => w.cls === tab);
  return (
    <div>
      <div className="mb-2 grid grid-cols-3 gap-2" role="tablist" aria-label="槍械類型">
        {WEAPON_CLASSES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={tab === c.id}
            onClick={() => setTab(c.id)}
            className={`clip-tag px-2 py-2 text-center ${
              tab === c.id ? "bg-[var(--accent)] font-bold text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--dim)]"
            }`}
          >
            <span className="hud-font block text-lg leading-none">{c.label}</span>
            <span className="mt-1 block text-[10px] leading-tight opacity-80">{c.hint}</span>
          </button>
        ))}
      </div>
      <p className="mb-2 text-xs text-[var(--dim)]">🔊 真實錄音槍聲，點選槍枝可試聽</p>
      <div className="weapon-grid grid grid-cols-1 gap-2 min-[480px]:grid-cols-2 landscape:grid-cols-3">
        {list.map((w) => {
          const active = w.id === selectedId;
          return (
            <button
              key={w.id}
              type="button"
              disabled={disabled}
              aria-pressed={active}
              aria-label={`選擇 ${w.name}`}
              onClick={() => onSelect(w)}
              className={`clip-tag border p-3 text-left transition ${
                active
                  ? "border-[var(--accent)] bg-[#12303f]"
                  : "border-[var(--border)] bg-[var(--surface)]"
              } disabled:opacity-50`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="hud-font text-xl font-bold">{w.name}</span>
                {active && <span className="text-xs font-bold text-[var(--accent)]">已裝備</span>}
              </div>
              <p className="mb-2 text-xs text-[var(--dim)]">{w.desc} · 子彈無限 ∞</p>
              <div className="space-y-1">
                <StatBar label="傷害" value={w.damage} max={90} />
                <StatBar label="射速" value={1000 / w.intervalMs} max={12.5} />
                <StatBar label="射程" value={w.rangeM} max={120} />
              </div>
              <p className="mt-2 text-[11px] text-[var(--dim)]">
                傷害 {w.damage} · 每分鐘 {Math.round(60000 / w.intervalMs)} 發 · 射程 {w.rangeM}m
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- team voice chat (same team only, works on mobile data) ----------
// Outdoor play means no shared Wi-Fi: everyone is on their own mobile data
// (or one phone's hotspot), behind carrier NAT, so phones usually cannot
// reach each other directly. Voice therefore has two paths and picks per
// teammate automatically:
//   1. WebRTC peer-to-peer with STUN + a public TURN relay — near-zero
//      latency when it connects (same Wi-Fi, hotspot, or via TURN).
//   2. Relay through the game server: 400 ms ADPCM voice frames uploaded
//      and polled over the same HTTPS channel as the game itself. This
//      works on any network that can load the game, at ~1 s delay.
// The receiver plays whichever path is live for that teammate and ignores
// the other, so nobody hears double audio. The player with the smaller
// pubId always makes the WebRTC offer, so two phones enabling voice at
// once never collide.
interface VoicePeerInfo { pubId: string; name: string; voiceOn: boolean }
interface VoiceConn {
  pc: RTCPeerConnection;
  audio: HTMLAudioElement;
  pendingIce: RTCIceCandidateInit[];
  connected: boolean;
  createdAt: number;
}

const STUN_SERVERS: RTCIceServer[] = [
  { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
  { urls: "stun:stun.cloudflare.com:3478" },
];

// Public TURN relay (Open Relay Project by Metered, static-auth scheme
// documented at metered.ca/tools/openrelay): the username is an expiry
// timestamp and the credential is base64(HMAC-SHA1(secret, username)).
// The secret is public by design — it is printed on that page for apps
// like Nextcloud Talk — and TURN only forwards DTLS-encrypted audio.
async function buildIceServers(): Promise<RTCIceServer[]> {
  try {
    const username = `${Math.floor(Date.now() / 1000) + 12 * 3600}:battle`;
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode("openrelayprojectsecret"),
      { name: "HMAC", hash: "SHA-1" },
      false,
      ["sign"],
    );
    const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(username));
    const credential = bytesToBase64(new Uint8Array(sig));
    return [
      ...STUN_SERVERS,
      {
        urls: [
          "turn:staticauth.openrelay.metered.ca:80",
          "turn:staticauth.openrelay.metered.ca:443",
          "turn:staticauth.openrelay.metered.ca:443?transport=tcp",
          "turns:staticauth.openrelay.metered.ca:443?transport=tcp",
        ],
        username,
        credential,
      },
    ];
  } catch {
    return STUN_SERVERS;
  }
}

// --- relay voice codec: IMA-ADPCM, 16 kHz mono, 400 ms frames ---
// Chosen over MediaRecorder because iOS records AAC/MP4 and Android
// Opus/WebM, which the other platform often cannot decode; ADPCM is
// identical everywhere, tiny (~8 KB/s while speaking), and voice-gated
// so silence costs no mobile data at all.
const RELAY_RATE = 16000;
const RELAY_FRAME = 6400; // samples = 400 ms
const ADPCM_STEP = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45,
  50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230,
  253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963,
  1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327,
  3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442,
  11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794,
  32767,
];
const ADPCM_INDEX = [-1, -1, -1, -1, 2, 4, 6, 8];

function adpcmStep(predictor: number, index: number, nibble: number): [number, number] {
  const step = ADPCM_STEP[index] ?? 7;
  let diff = step >> 3;
  if (nibble & 4) diff += step;
  if (nibble & 2) diff += step >> 1;
  if (nibble & 1) diff += step >> 2;
  const next = Math.max(-32768, Math.min(32767, predictor + (nibble & 8 ? -diff : diff)));
  const nextIndex = Math.max(0, Math.min(88, index + (ADPCM_INDEX[nibble & 7] ?? -1)));
  return [next, nextIndex];
}

function encodeVoiceFrame(samples: Float32Array): string {
  // Header: initial predictor (int16 LE) + step index, so every frame
  // decodes standalone even if the previous one was dropped or gated out.
  const bytes = new Uint8Array(3 + Math.ceil((RELAY_FRAME - 1) / 2));
  const toInt16 = (v: number) => Math.max(-32768, Math.min(32767, Math.round(v * 32767)));
  let predictor = toInt16(samples[0] ?? 0);
  let index = 40; // start mid-range so speech onsets track without a click
  bytes[0] = predictor & 0xff;
  bytes[1] = (predictor >> 8) & 0xff;
  bytes[2] = index;
  for (let i = 1; i < RELAY_FRAME; i++) {
    const target = toInt16(samples[i] ?? 0);
    const step = ADPCM_STEP[index] ?? 7;
    let nibble = target < predictor ? 8 : 0;
    let delta = Math.abs(target - predictor);
    if (delta >= step) { nibble |= 4; delta -= step; }
    if (delta >= step >> 1) { nibble |= 2; delta -= step >> 1; }
    if (delta >= step >> 2) { nibble |= 1; }
    [predictor, index] = adpcmStep(predictor, index, nibble);
    const bytePos = 3 + ((i - 1) >> 1);
    if ((i - 1) % 2 === 0) bytes[bytePos] = nibble << 4;
    else bytes[bytePos] = (bytes[bytePos] ?? 0) | nibble;
  }
  return bytesToBase64(bytes);
}

function decodeVoiceFrame(data: string): Float32Array | null {
  try {
    const bin = atob(data);
    if (bin.length < 100) return null;
    let predictor = (bin.charCodeAt(0) | (bin.charCodeAt(1) << 8)) << 16 >> 16;
    let index = Math.min(88, bin.charCodeAt(2));
    const out = new Float32Array(RELAY_FRAME);
    out[0] = predictor / 32768;
    for (let i = 1; i < RELAY_FRAME; i++) {
      const byte = bin.charCodeAt(3 + ((i - 1) >> 1));
      const nibble = (i - 1) % 2 === 0 ? byte >> 4 : byte & 0x0f;
      [predictor, index] = adpcmStep(predictor, index, nibble);
      out[i] = predictor / 32768;
    }
    return out;
  } catch {
    return null;
  }
}

function useTeamVoice(args: {
  code: string;
  playerId: string;
  mePubId: string;
  teammates: VoicePeerInfo[];
}) {
  const [voiceOn, setVoiceOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [connectedIds, setConnectedIds] = useState<string[]>([]);
  const [speakingIds, setSpeakingIds] = useState<string[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const peersRef = useRef(new Map<string, VoiceConn>());
  const voiceOnRef = useRef(false);
  const mutedRef = useRef(false);
  const teammatesRef = useRef<VoicePeerInfo[]>([]);
  teammatesRef.current = args.teammates;
  const argsRef = useRef(args);
  argsRef.current = args;
  const analysersRef = useRef(new Map<string, AnalyserNode>());
  const speakingRef = useRef<string[]>([]);
  const iceServersRef = useRef<RTCIceServer[]>(STUN_SERVERS);
  // Relay path state: upload cursor/sequence, per-sender playback head,
  // and until when each relayed teammate counts as speaking.
  const chunkCursorRef = useRef(0);
  const chunkSeqRef = useRef(0);
  const playHeadRef = useRef(new Map<string, number>());
  const relaySpeakingUntilRef = useRef(new Map<string, number>());
  const captureRef = useRef<{ stop: () => void } | null>(null);
  const [relayReady, setRelayReady] = useState(false);

  // Capture mic audio, downsample to 16 kHz, and upload a 400 ms ADPCM
  // frame only while actually speaking (adaptive noise gate + hangover),
  // so idle voice costs no mobile data.
  const startRelayCapture = useCallback((stream: MediaStream) => {
    const ctx = ac();
    if (!ctx || captureRef.current) return;
    try {
      const source = ctx.createMediaStreamSource(stream);
      // ScriptProcessor is deprecated but is the one capture API every
      // phone browser (incl. iOS Safari) supports without extra files.
      const processor = ctx.createScriptProcessor(4096, 1, 1);
      const sink = ctx.createGain();
      sink.gain.value = 0; // must reach destination to run; never audible
      source.connect(processor);
      processor.connect(sink);
      sink.connect(ctx.destination);
      const rawPerFrame = Math.round((RELAY_FRAME * ctx.sampleRate) / RELAY_RATE);
      let pending: number[] = [];
      let noiseFloor = 0.004;
      let hangover = 0;
      processor.onaudioprocess = (e) => {
        if (!voiceOnRef.current) return;
        const input = e.inputBuffer.getChannelData(0);
        for (let i = 0; i < input.length; i++) pending.push(input[i] ?? 0);
        while (pending.length >= rawPerFrame) {
          const raw = pending.splice(0, rawPerFrame);
          const frame = new Float32Array(RELAY_FRAME);
          let sum = 0;
          for (let i = 0; i < RELAY_FRAME; i++) {
            const pos = (i * raw.length) / RELAY_FRAME;
            const lo = Math.floor(pos);
            const hi = Math.min(raw.length - 1, lo + 1);
            const v = (raw[lo] ?? 0) + ((raw[hi] ?? 0) - (raw[lo] ?? 0)) * (pos - lo);
            frame[i] = v;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / RELAY_FRAME);
          noiseFloor = Math.min(0.03, noiseFloor * 0.95 + Math.min(rms, noiseFloor * 1.5 + 0.001) * 0.05);
          const speaking = rms > Math.max(0.014, noiseFloor * 3.2);
          if (speaking) hangover = 2;
          else if (hangover > 0) hangover--;
          const someoneListening = teammatesRef.current.some((p) => p.voiceOn);
          if (!mutedRef.current && someoneListening && (speaking || hangover > 0)) {
            const seq = chunkSeqRef.current++;
            void api
              .voiceChunk({
                code: argsRef.current.code,
                playerId: argsRef.current.playerId,
                seq,
                data: encodeVoiceFrame(frame),
              })
              .catch(() => {
                /* a lost frame is 400 ms of audio; never retry stale voice */
              });
          }
        }
      };
      captureRef.current = {
        stop: () => {
          processor.onaudioprocess = null;
          try { source.disconnect(); } catch { /* already gone */ }
          try { processor.disconnect(); } catch { /* already gone */ }
          try { sink.disconnect(); } catch { /* already gone */ }
        },
      };
    } catch {
      /* relay capture unavailable; WebRTC path may still work */
    }
  }, []);

  const stopRelayCapture = useCallback(() => {
    captureRef.current?.stop();
    captureRef.current = null;
    playHeadRef.current.clear();
    relaySpeakingUntilRef.current.clear();
    chunkCursorRef.current = 0;
  }, []);

  // Play one relayed frame from a teammate, unless WebRTC already carries
  // that teammate live (then the relay copy would be a delayed echo).
  const playRelayChunk = useCallback((fromPubId: string, data: string) => {
    const ctx = ac();
    if (!ctx) return;
    const head = playHeadRef.current.get(fromPubId) ?? 0;
    const rtcLive = peersRef.current.get(fromPubId)?.connected === true;
    if (rtcLive && head <= ctx.currentTime + 0.05) return;
    const samples = decodeVoiceFrame(data);
    if (!samples) return;
    let startAt = Math.max(ctx.currentTime + 0.1, head);
    // Fell too far behind (network stall): drop the backlog and resync
    // to near-live instead of playing ever-older audio.
    if (startAt - ctx.currentTime > 1.6) startAt = ctx.currentTime + 0.1;
    const buffer = ctx.createBuffer(1, RELAY_FRAME, RELAY_RATE);
    buffer.copyToChannel(samples, 0);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = 1.15;
    src.connect(gain).connect(ctx.destination);
    src.start(startAt);
    const endAt = startAt + RELAY_FRAME / RELAY_RATE;
    playHeadRef.current.set(fromPubId, endAt);
    relaySpeakingUntilRef.current.set(fromPubId, Date.now() + (endAt - ctx.currentTime) * 1000);
  }, []);

  const sendSignal = useCallback(async (toPubId: string, kind: "offer" | "answer" | "ice" | "bye", payload: string) => {
    try {
      await api.voiceSignal({
        code: argsRef.current.code,
        playerId: argsRef.current.playerId,
        toPubId,
        kind,
        payload,
      });
    } catch {
      /* peer may have left; the poll loop reconciles */
    }
  }, []);

  const refreshConnected = useCallback(() => {
    const ids = [...peersRef.current.entries()].filter(([, c]) => c.connected).map(([id]) => id);
    setConnectedIds((prev) =>
      prev.length === ids.length && prev.every((id) => ids.includes(id)) ? prev : ids,
    );
  }, []);

  const closePeer = useCallback(
    (pubId: string) => {
      const conn = peersRef.current.get(pubId);
      if (!conn) return;
      peersRef.current.delete(pubId);
      analysersRef.current.delete(pubId);
      try { conn.pc.close(); } catch { /* already closed */ }
      conn.audio.srcObject = null;
      conn.audio.remove();
      refreshConnected();
    },
    [refreshConnected],
  );

  const watchSpeaking = useCallback((id: string, stream: MediaStream) => {
    const ctx = ac();
    if (!ctx) return;
    try {
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      analysersRef.current.set(id, analyser);
    } catch {
      /* speaking indicator is cosmetic */
    }
  }, []);

  const ensurePeer = useCallback(
    (pubId: string): VoiceConn | null => {
      const existing = peersRef.current.get(pubId);
      if (existing) return existing;
      const stream = streamRef.current;
      if (!stream || !voiceOnRef.current) return null;
      if (typeof RTCPeerConnection === "undefined") return null; // relay-only
      const pc = new RTCPeerConnection({ iceServers: iceServersRef.current });
      const audio = document.createElement("audio");
      audio.autoplay = true;
      audio.setAttribute("playsinline", "");
      audio.style.display = "none";
      document.body.appendChild(audio);
      const conn: VoiceConn = { pc, audio, pendingIce: [], connected: false, createdAt: Date.now() };
      peersRef.current.set(pubId, conn);
      stream.getAudioTracks().forEach((track) => pc.addTrack(track, stream));
      pc.onicecandidate = (e) => {
        if (e.candidate) void sendSignal(pubId, "ice", JSON.stringify(e.candidate.toJSON()));
      };
      pc.ontrack = (e) => {
        const remote = e.streams[0];
        if (!remote) return;
        audio.srcObject = remote;
        void audio.play().catch(() => {});
        watchSpeaking(pubId, remote);
      };
      pc.onconnectionstatechange = () => {
        conn.connected = pc.connectionState === "connected";
        refreshConnected();
        if (pc.connectionState === "failed") {
          // Drop it; the poll loop recreates the peer and re-offers.
          setTimeout(() => {
            if (peersRef.current.get(pubId) === conn) closePeer(pubId);
          }, 600);
        }
      };
      // Deterministic initiator: smaller pubId offers.
      if (argsRef.current.mePubId < pubId) {
        void (async () => {
          try {
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            await sendSignal(pubId, "offer", JSON.stringify(pc.localDescription));
          } catch {
            /* poll loop will retry via failed-state cleanup */
          }
        })();
      }
      return conn;
    },
    [closePeer, refreshConnected, sendSignal, watchSpeaking],
  );

  const handleSignal = useCallback(
    async (fromPubId: string, kind: string, payload: string) => {
      if (!voiceOnRef.current) return;
      if (kind === "bye") {
        closePeer(fromPubId);
        return;
      }
      let conn = peersRef.current.get(fromPubId);
      if (kind === "offer" && conn && conn.pc.signalingState !== "stable") {
        closePeer(fromPubId);
        conn = undefined;
      }
      if (!conn) conn = ensurePeer(fromPubId) ?? undefined;
      if (!conn) return;
      const pc = conn.pc;
      try {
        if (kind === "offer") {
          await pc.setRemoteDescription(JSON.parse(payload) as RTCSessionDescriptionInit);
          for (const ice of conn.pendingIce.splice(0)) {
            await pc.addIceCandidate(ice).catch(() => {});
          }
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          await sendSignal(fromPubId, "answer", JSON.stringify(pc.localDescription));
        } else if (kind === "answer") {
          if (pc.signalingState === "have-local-offer") {
            await pc.setRemoteDescription(JSON.parse(payload) as RTCSessionDescriptionInit);
            for (const ice of conn.pendingIce.splice(0)) {
              await pc.addIceCandidate(ice).catch(() => {});
            }
          }
        } else if (kind === "ice") {
          const candidate = JSON.parse(payload) as RTCIceCandidateInit;
          if (pc.remoteDescription) await pc.addIceCandidate(candidate).catch(() => {});
          else conn.pendingIce.push(candidate);
        }
      } catch {
        closePeer(fromPubId);
      }
    },
    [closePeer, ensurePeer, sendSignal],
  );

  // Signaling + relay poll and peer reconciliation while voice is on.
  // 400 ms cadence keeps relayed voice near one second behind live.
  useEffect(() => {
    if (!voiceOn) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const loop = async () => {
      if (stopped) return;
      try {
        const res = await api.voicePoll({
          code: argsRef.current.code,
          playerId: argsRef.current.playerId,
          afterChunkId: chunkCursorRef.current,
        });
        if (stopped) return;
        chunkCursorRef.current = res.chunkCursor;
        setRelayReady(true);
        for (const chunk of res.chunks) {
          playRelayChunk(chunk.fromPubId, chunk.data);
        }
        const wanted = new Set(res.peers.filter((p) => p.voiceOn).map((p) => p.pubId));
        for (const pubId of [...peersRef.current.keys()]) {
          if (!wanted.has(pubId)) closePeer(pubId);
        }
        for (const peer of res.peers) {
          if (!peer.voiceOn) continue;
          const conn = peersRef.current.get(peer.pubId);
          // A peer stuck unconnected for a while gets rebuilt from scratch
          // (fresh ICE gathering; relay covers voice in the meantime).
          if (conn && !conn.connected && Date.now() - conn.createdAt > 15000) {
            closePeer(peer.pubId);
          }
          ensurePeer(peer.pubId);
        }
        for (const sig of res.signals) {
          await handleSignal(sig.fromPubId, sig.kind, sig.payload);
        }
      } catch {
        /* transient network error: keep polling */
      }
      if (!stopped) timer = setTimeout(loop, 400);
    };
    void loop();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, [voiceOn, closePeer, ensurePeer, handleSignal, playRelayChunk]);

  // Speaking indicator (local + remote), checked a few times a second.
  useEffect(() => {
    if (!voiceOn) return;
    const buf = new Uint8Array(256);
    const t = setInterval(() => {
      const speaking: string[] = [];
      for (const [id, analyser] of analysersRef.current.entries()) {
        if (id === "me" && mutedRef.current) continue;
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = ((buf[i] ?? 128) - 128) / 128;
          sum += v * v;
        }
        if (Math.sqrt(sum / buf.length) > 0.045) speaking.push(id);
      }
      // Relayed teammates have no analyser; their scheduled frames say
      // until when they are speaking.
      const nowMs = Date.now();
      for (const [id, until] of relaySpeakingUntilRef.current.entries()) {
        if (until > nowMs && !speaking.includes(id)) speaking.push(id);
      }
      const prev = speakingRef.current;
      if (prev.length !== speaking.length || prev.some((id) => !speaking.includes(id))) {
        speakingRef.current = speaking;
        setSpeakingIds(speaking);
        // Duck gunfire under a teammate's voice.
        setGunDuck(speaking.some((id) => id !== "me") ? 0.45 : 1);
      }
    }, 180);
    return () => {
      clearInterval(t);
      setGunDuck(1);
    };
  }, [voiceOn]);

  const enable = useCallback(async () => {
    if (voiceOnRef.current || busy) return;
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("這個瀏覽器不支援麥克風，請用手機瀏覽器開啟遊戲再試");
      return;
    }
    setBusy(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      streamRef.current = stream;
      stream.getAudioTracks().forEach((track) => { track.enabled = !mutedRef.current; });
      // TURN credentials for the low-latency path; the server relay below
      // is the guarantee on separate mobile-data networks.
      iceServersRef.current = await buildIceServers();
      voiceOnRef.current = true;
      chunkCursorRef.current = 0;
      await api.voiceSet({ code: argsRef.current.code, playerId: argsRef.current.playerId, on: true });
      watchSpeaking("me", stream);
      startRelayCapture(stream);
      setVoiceOn(true);
      playTone(880, 0.12, 0.2);
    } catch (e) {
      stopRelayCapture();
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      voiceOnRef.current = false;
      setError(
        e instanceof Error && (e.name === "NotAllowedError" || e.name === "SecurityError")
          ? "麥克風未授權：請允許使用麥克風，才能跟隊友語音"
          : "開啟語音失敗，請確認麥克風可用後再試",
      );
    } finally {
      setBusy(false);
    }
  }, [busy, watchSpeaking, startRelayCapture, stopRelayCapture]);

  const disable = useCallback(() => {
    const peerIds = [...peersRef.current.keys()];
    voiceOnRef.current = false;
    setVoiceOn(false);
    setRelayReady(false);
    setSpeakingIds([]);
    speakingRef.current = [];
    setGunDuck(1);
    stopRelayCapture();
    for (const pubId of peerIds) {
      void sendSignal(pubId, "bye", "");
      closePeer(pubId);
    }
    analysersRef.current.clear();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    void api
      .voiceSet({ code: argsRef.current.code, playerId: argsRef.current.playerId, on: false })
      .catch(() => {});
  }, [closePeer, sendSignal, stopRelayCapture]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      mutedRef.current = next;
      streamRef.current?.getAudioTracks().forEach((track) => { track.enabled = !next; });
      return next;
    });
  }, []);

  // Leaving the room / unmounting must release the microphone.
  useEffect(() => {
    return () => {
      if (voiceOnRef.current) {
        voiceOnRef.current = false;
        stopRelayCapture();
        for (const pubId of [...peersRef.current.keys()]) {
          void sendSignal(pubId, "bye", "");
          closePeer(pubId);
        }
        streamRef.current?.getTracks().forEach((t) => t.stop());
        void api
          .voiceSet({ code: argsRef.current.code, playerId: argsRef.current.playerId, on: false })
          .catch(() => {});
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const teammatesOn = args.teammates.filter((p) => p.voiceOn).length;
  // Once the relay poll answers, every voice-on teammate is reachable —
  // direct WebRTC where possible, server relay across mobile-data
  // networks otherwise — so "connected" no longer waits on NAT luck.
  const status = !voiceOn
    ? "尚未開啟"
    : teammatesOn === 0
      ? "已開啟，等隊友也開啟語音"
      : connectedIds.length >= teammatesOn
        ? `已連線 ${teammatesOn} 位隊友（即時）`
        : relayReady
          ? `已連線 ${teammatesOn} 位隊友（跨網路中繼）`
          : "連線中…";

  return {
    voiceOn, muted, busy, error, status, connectedIds, speakingIds, relayReady,
    enable, disable, toggleMute,
  };
}

type TeamVoice = ReturnType<typeof useTeamVoice>;

function VoiceChips({ voice, teammates, meName }: {
  voice: TeamVoice;
  teammates: VoicePeerInfo[];
  meName: string;
}) {
  const chip = (id: string, name: string, on: boolean) => {
    const speaking = voice.speakingIds.includes(id);
    return (
      <span
        key={id}
        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${
          speaking
            ? "bg-green-500 text-[#04150a]"
            : on
              ? "bg-white/20 text-white"
              : "bg-black/40 text-white/50"
        }`}
      >
        {speaking ? "🔊" : on ? "🎙️" : "🔇"} {name}
        {id !== "me" && on && voice.voiceOn && !voice.connectedIds.includes(id)
          ? voice.relayReady
            ? "（中繼）"
            : "（連線中）"
          : ""}
      </span>
    );
  };
  return (
    <div className="flex flex-wrap gap-1.5">
      {chip("me", `${meName}（你）${voice.muted ? "·靜音" : ""}`, voice.voiceOn)}
      {teammates.map((p) => chip(p.pubId, p.name, p.voiceOn))}
      {teammates.length === 0 && <span className="text-xs text-white/60">還沒有隊友加入</span>}
    </div>
  );
}

function VoicePanel({ voice, teammates, meName }: {
  voice: TeamVoice;
  teammates: VoicePeerInfo[];
  meName: string;
}) {
  return (
    <section aria-label="同隊語音" className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="hud-font text-xl font-black">🎙️ 同隊即時語音</h3>
        <span className={`text-sm font-bold ${voice.voiceOn ? "text-green-400" : "text-[var(--dim)]"}`}>
          {voice.status}
        </span>
      </div>
      <p className="mt-1 text-sm text-[var(--dim)]">
        只有同隊隊友聽得到，敵隊聽不到。不需同一個 Wi-Fi：戶外各自用行動數據、或有人分享熱點都能通話，
        直連不到時會自動改走遊戲伺服器中繼（聲音約延遲 1 秒，只在說話時傳送、省流量）。
        開戰前先開啟並允許麥克風，戴耳機效果最好（也避免槍聲回音）。
      </p>
      <div className="mt-3">
        <VoiceChips voice={voice} teammates={teammates} meName={meName} />
      </div>
      {voice.error && (
        <p role="alert" className="mt-3 rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300">{voice.error}</p>
      )}
      {!voice.voiceOn ? (
        <button
          type="button"
          disabled={voice.busy}
          onClick={() => void voice.enable()}
          className="clip-tag mt-3 w-full bg-green-500 py-3.5 text-lg font-black text-[#04150a] disabled:opacity-50"
        >
          {voice.busy ? "開啟麥克風中…" : "🎙️ 開啟隊伍語音"}
        </button>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={voice.muted}
            onClick={voice.toggleMute}
            className={`clip-tag py-3 font-black ${voice.muted ? "bg-red-600 text-white" : "bg-white/15 text-white"}`}
          >
            {voice.muted ? "🔇 已靜音，點此說話" : "🎙️ 說話中，點此靜音"}
          </button>
          <button
            type="button"
            onClick={voice.disable}
            className="clip-tag border border-[var(--border)] py-3 font-bold text-[var(--dim)]"
          >
            關閉語音
          </button>
        </div>
      )}
    </section>
  );
}

// Server errors written for players are already Chinese; anything else
// (the SDK's generic English failure notice, network errors) becomes a
// plain Chinese retry message instead of an alarming English string.
function friendlyError(e: unknown, fallback: string): string {
  const msg = e instanceof Error ? e.message : "";
  return /[\u4e00-\u9fff]/.test(msg) ? msg : fallback;
}

// ---------- home ----------
function Home({
  playerId,
  onEnterRoom,
  onPractice,
}: {
  playerId: string;
  onEnterRoom: (code: string, state: RoomState) => void;
  onPractice: () => void;
}) {
  const [mode, setMode] = useState<"create" | "join">("create");
  const [name, setName] = useState(() => storageGet("battle-name") ?? "");
  const [roomName, setRoomName] = useState("週末大戰");
  const [password, setPassword] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [joinPassword, setJoinPassword] = useState("");
  const [durationMin, setDurationMin] = useState(5);
  const [team, setTeam] = useState<Team>("blue");
  const [joinTeam, setJoinTeam] = useState<Team | "auto">("auto");
  const [error, setError] = useState("");

  const saveName = () => storageSet("battle-name", name.trim());

  const create = useMutation({
    mutationFn: () =>
      api.createRoom({
        roomName: roomName.trim(),
        password,
        durationMin,
        playerName: name.trim(),
        team,
        playerId,
      }),
    onSuccess: (state) => {
      saveName();
      onEnterRoom(state.room.code, state);
    },
    onError: (e) => setError(friendlyError(e, "建立房間失敗，請再試一次")),
  });
  const join = useMutation({
    mutationFn: () =>
      api.joinRoom({
        code: joinCode.trim().toUpperCase(),
        password: joinPassword,
        playerName: name.trim(),
        team: joinTeam,
        playerId,
      }),
    onSuccess: (state) => {
      saveName();
      onEnterRoom(state.room.code, state);
    },
    onError: (e) => setError(friendlyError(e, "加入房間失敗，請再試一次")),
  });

  const inputCls =
    "w-full rounded-lg border border-[var(--border)] bg-black/40 px-3 py-2.5 text-base text-[var(--text)] outline-none focus:border-[var(--accent)]";
  const labelCls = "mb-1 block text-sm font-medium text-[var(--dim)]";

  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-10">
      <div className="pt-6 pb-4 text-center">
        <p className="hud-font text-sm tracking-[0.35em] text-[var(--accent)]">REAL BATTLE</p>
        <h1 className="hud-font mt-1 text-4xl font-black">真實對戰射擊</h1>
        <p className="mt-2 text-sm text-[var(--dim)]">
          把手機橫放舉起，用鏡頭瞄準朋友開火。最多 16 人、每隊 8 人，爆頭直接陣亡！
        </p>
        <div className="mt-3 flex flex-wrap items-stretch justify-center gap-2">
          <FullscreenButton className="clip-tag bg-[var(--accent)] px-4 py-2.5 font-black text-[var(--on-accent)]" />
          <LandscapeButton
            label="📱 橫放（畫面直接轉橫向）"
            className="clip-tag border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-bold"
          />
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          用瀏覽器玩先按「⛶ 全螢幕」隱藏工具列，再按「橫放」把畫面轉橫向。
        </p>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-2" role="tablist" aria-label="建立或加入房間">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "create"}
          onClick={() => setMode("create")}
          className={`clip-tag py-3 text-lg font-bold ${mode === "create" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--dim)]"}`}
        >
          建立房間
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "join"}
          onClick={() => setMode("join")}
          className={`clip-tag py-3 text-lg font-bold ${mode === "join" ? "bg-[#fb923c] text-[#2a1503]" : "bg-[var(--surface)] text-[var(--dim)]"}`}
        >
          加入房間
        </button>
      </div>

      <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div>
          <label htmlFor="player-name" className={labelCls}>你的名字</label>
          <input
            id="player-name"
            className={inputCls}
            {...FIELDS.createRoom.playerName}
            value={name}
            placeholder="例如：Mao"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {mode === "create" ? (
          <>
            <div>
              <label htmlFor="room-name" className={labelCls}>房間名稱</label>
              <input id="room-name" {...FIELDS.createRoom.roomName} className={inputCls} value={roomName} onChange={(e) => setRoomName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="room-password" className={labelCls}>房間密碼（朋友加入時要輸入）</label>
              <input
                id="room-password"
                type="text"
                className={inputCls}
                {...FIELDS.createRoom.password}
                value={password}
                placeholder="至少 4 個字"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="duration" className={labelCls}>
                遊戲時間：<span className="hud-font text-lg font-bold text-[var(--text)]">{durationMin} 分鐘</span>
                <span className="text-xs">（最多 10 分鐘，時間到生存多的一隊獲勝）</span>
              </label>
              <input
                id="duration"
                type="range"
                min={1}
                max={10}
                step={1}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="w-full accent-[#38bdf8]"
              />
              <div className="flex justify-between text-xs text-[var(--dim)]"><span>1 分</span><span>10 分</span></div>
            </div>
            <div>
              <span className={labelCls}>選擇隊伍</span>
              <div className="grid grid-cols-2 gap-2">
                {(["blue", "orange"] as Team[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={team === t}
                    onClick={() => setTeam(t)}
                    className="clip-tag py-2.5 font-bold"
                    style={{
                      background: team === t ? TEAM_COLOR[t] : "rgba(255,255,255,0.06)",
                      color: team === t ? "#0b0f14" : TEAM_COLOR[t],
                    }}
                  >
                    {TEAM_LABEL[t]}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              disabled={create.isPending || !name.trim() || !roomName.trim() || password.length < 4}
              onClick={() => { setError(""); create.mutate(); }}
              className="clip-tag w-full bg-[var(--accent)] py-3.5 text-lg font-black text-[var(--on-accent)] disabled:opacity-40"
            >
              {create.isPending ? "連線中…（伺服器睡著時首次約等 1 分鐘）" : "建立房間，開始揪人"}
            </button>
          </>
        ) : (
          <>
            <div>
              <label htmlFor="join-code" className={labelCls}>房間代碼（房主會告訴你 6 碼）</label>
              <input
                id="join-code"
                className={`${inputCls} hud-font text-center text-2xl font-bold tracking-[0.3em] uppercase`}
                {...FIELDS.joinRoom.code}
                value={joinCode}
                placeholder="ABC123"
                autoCapitalize="characters"
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              />
            </div>
            <div>
              <label htmlFor="join-password" className={labelCls}>房間密碼</label>
              <input
                id="join-password"
                type="text"
                className={inputCls}
                {...FIELDS.joinRoom.password}
                value={joinPassword}
                placeholder="輸入房主設定的密碼"
                onChange={(e) => setJoinPassword(e.target.value)}
              />
            </div>
            <div>
              <span className={labelCls}>選擇隊伍</span>
              <div className="grid grid-cols-3 gap-2">
                {([["auto", "自動平衡"], ["blue", "藍隊"], ["orange", "橘隊"]] as const).map(([t, label]) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={joinTeam === t}
                    onClick={() => setJoinTeam(t)}
                    className="clip-tag py-2.5 font-bold"
                    style={{
                      background: joinTeam === t ? (t === "auto" ? "#e2e8f0" : TEAM_COLOR[t]) : "rgba(255,255,255,0.06)",
                      color: joinTeam === t ? "#0b0f14" : t === "auto" ? "#e2e8f0" : TEAM_COLOR[t],
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              disabled={join.isPending || !name.trim() || joinCode.trim().length < 4 || !joinPassword}
              onClick={() => { setError(""); join.mutate(); }}
              className="clip-tag w-full bg-[#fb923c] py-3.5 text-lg font-black text-[#2a1503] disabled:opacity-40"
            >
              {join.isPending ? "連線中…（伺服器睡著時首次約等 1 分鐘）" : "輸入密碼，加入戰場"}
            </button>
          </>
        )}
        {error && <p role="alert" className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300">{error}</p>}
      </div>

      <button
        type="button"
        onClick={onPractice}
        className="clip-tag mt-4 w-full border border-[var(--border)] bg-[var(--surface)] py-3.5 text-lg font-bold"
      >
        🎯 單人練習模式（先試槍）
      </button>

      <div className="mt-6 space-y-2 rounded-2xl border border-[var(--border)] bg-black/30 p-4 text-sm leading-relaxed text-[var(--dim)]">
        <h2 className="hud-font text-base font-bold text-[var(--text)]">玩法</h2>
        <p>1. 房主建立房間，把「房間代碼＋密碼」告訴朋友，大家同時輸入連線（最多 16 人，每隊 8 人）。</p>
        <p>2. 在大廳選槍（短槍／步槍／機槍各 5 款，子彈無限），全員按 OK 後倒數 5 秒開戰。</p>
        <p>3. 開戰前先按「⛶ 全螢幕」隱藏瀏覽器工具列，再按「橫放」（畫面會直接轉成橫向，再把手機橫著拿），鏡頭就是你的瞄準鏡：畫面會框出偵測到的人，把準星對準敵人身體按住開火就命中扣血，對準頭部圈圈就是爆頭、一擊陣亡。人物偵測在手機本機運作、影像不上傳；必須準星落在偵測到的真人框內才命中，沒看到人開槍不會扣血，躲在掩體後的人打不到。它分不清敵我與身分，打中誰由 GPS 方向輔助分辨（人多時請靠衣服顏色認隊友，別對隊友開槍）。偵測載入失敗時開火不會命中，請按「重試偵測」並確認網路。</p>
        <p>4. 每人 100 點血，你只能看到自己的血條，看不到敵人的。畫面上方顯示兩隊生存人數；一隊全滅或時間到生存多的一隊獲勝。</p>
        <p>5. 室內 GPS 不準時，中彈的人可按「申報中彈」誠實回報身體或爆頭。</p>
        <p>6. 🎙️ 同隊語音：在房間大廳開啟「隊伍語音」並允許麥克風，就能邊打邊跟隊友喊話，敵隊聽不到。不需同一個 Wi-Fi，戶外各自用行動數據（或有人分享熱點）也能通話。槍聲是真實錄音，遠處的槍聲會依距離變小聲、變悶，還能聽出方向。</p>
        <p className="text-xs">槍聲錄音：The Free Firearm Sound Library（CC0 公共領域）</p>
        <p className="text-amber-300/90">⚠️ 安全第一：不要邊跑邊看螢幕、避開馬路與樓梯，玩之前先講好場地範圍。</p>
      </div>
    </div>
  );
}

// ---------- room (lobby + battle) ----------
function PlayerRow({ p, isMe }: { p: PlayerPub; isMe: boolean }) {
  const w = weaponById(p.weaponId);
  return (
    <div className={`flex items-center gap-2 rounded-lg px-2.5 py-2 ${isMe ? "bg-white/10" : "bg-black/25"}`}>
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-[#0b0f14]"
        style={{ background: TEAM_COLOR[p.team], opacity: p.alive ? 1 : 0.35 }}
      >
        {p.name.slice(0, 1)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">
          {p.name}
          {p.isHost && <span className="ml-1 text-xs text-amber-300">房主</span>}
          {isMe && <span className="ml-1 text-xs text-[var(--accent)]">你</span>}
          {!p.alive && <span className="ml-1 text-xs text-red-400">陣亡</span>}
          {p.voiceOn && <span className="ml-1 text-xs" aria-label="語音開啟中">🎙️</span>}
        </p>
        <p className="truncate text-xs text-[var(--dim)]">
          {w.name} · 擊倒 {p.kills}（爆頭 {p.headshots}）
        </p>
        {isMe && (
          <div className="mt-1 h-1.5 overflow-hidden rounded bg-black/60" aria-label={`你的血量 ${p.hp}`}>
            <div
              className="h-full transition-all"
              style={{ width: `${p.hp}%`, background: p.hp > 50 ? "#4ade80" : p.hp > 25 ? "#facc15" : "#ef4444" }}
            />
          </div>
        )}
      </div>
      <span className={`shrink-0 text-xs font-bold ${p.ready ? "text-green-400" : "text-[var(--dim)]"}`}>
        {p.ready ? "OK ✓" : "準備中"}
      </span>
    </div>
  );
}

interface Popup { id: number; text: string; color: string }

function Room({ code, playerId, initial, onLeave }: {
  code: string;
  playerId: string;
  initial: RoomState;
  onLeave: () => void;
}) {
  const queryClient = useQueryClient();
  const stateQuery = useQuery({
    queryKey: ["room", code],
    queryFn: () => api.getState({ code, playerId }),
    initialData: initial,
    refetchInterval: 1200,
  });
  const state = stateQuery.data ?? initial;
  const me = state.players.find((p) => p.pubId === state.mePubId);
  const room = state.room;
  const inBattle = room.status === "countdown" || room.status === "playing" || room.status === "finished";

  const offsetRef = useRef(0);
  useEffect(() => {
    offsetRef.current = state.serverNow - Date.now();
  }, [state.serverNow]);
  const [nowMs, setNowMs] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNowMs(Date.now() + offsetRef.current), 200);
    return () => clearInterval(t);
  }, []);

  const { videoRef, cameraOn, cameraError } = useCamera(inBattle);
  const sensors = useSensors(inBattle);
  // 人物偵測模型在大廳就背景預載，開戰時直接可用，不佔戰鬥時間。
  useEffect(() => {
    preloadPersonDetector();
  }, []);
  const detect = usePersonDetection(
    room.status === "countdown" || room.status === "playing",
    videoRef,
  );
  const [zoom, setZoom] = useState(1);
  const [flash, setFlash] = useState(false);
  const [recoil, setRecoil] = useState(0);
  const [popups, setPopup] = useState<Popup[]>([]);
  const [hitmark, setHitmark] = useState<"" | "hit" | "kill">("");
  const [notice, setNotice] = useState("");
  const [hurtFlash, setHurtFlash] = useState(0);
  const holdingRef = useRef(false);
  const lastShotRef = useRef(0);
  const noTargetAtRef = useRef(0);
  const popupId = useRef(0);

  const weapon = weaponById(me?.weaponId ?? "glock18");
  const blueAlive = state.players.filter((p) => p.team === "blue" && p.alive).length;
  const orangeAlive = state.players.filter((p) => p.team === "orange" && p.alive).length;
  const blueTotal = state.players.filter((p) => p.team === "blue").length;
  const orangeTotal = state.players.filter((p) => p.team === "orange").length;

  const pushPopup = useCallback((text: string, color: string) => {
    const id = ++popupId.current;
    setPopup((prev) => [...prev.slice(-4), { id, text, color }]);
    setTimeout(() => setPopup((prev) => prev.filter((p) => p.id !== id)), 950);
  }, []);

  // upload position while in battle
  useEffect(() => {
    if (!inBattle) return;
    const send = () => {
      const pos = sensors.posRef.current;
      void api.updatePosition({ code, playerId, lat: pos.lat, lng: pos.lng, heading: pos.heading }).catch(() => {});
    };
    send();
    const t = setInterval(send, 2000);
    return () => clearInterval(t);
  }, [inBattle, code, playerId, sensors.posRef]);

  // hurt feedback
  const prevHp = useRef<number | null>(null);
  useEffect(() => {
    if (!me) return;
    if (prevHp.current !== null && me.hp < prevHp.current && room.status === "playing") {
      setHurtFlash(Date.now());
      vibrate(me.alive ? 120 : [200, 80, 300]);
      playTone(me.alive ? 180 : 90, 0.25, 0.3);
      pushPopup(me.alive ? `-${prevHp.current - me.hp} HP` : "你陣亡了！", "#f87171");
    }
    prevHp.current = me.hp;
  }, [me, room.status, pushPopup]);

  // countdown beeps
  const countdownSec = room.status === "countdown" && room.startsAt ? Math.ceil((room.startsAt - nowMs) / 1000) : null;
  const lastBeep = useRef<number | null>(null);
  useEffect(() => {
    if (countdownSec !== null && countdownSec >= 1 && countdownSec <= 5 && lastBeep.current !== countdownSec) {
      lastBeep.current = countdownSec;
      playTone(countdownSec === 1 ? 880 : 520, 0.15, 0.25);
      vibrate(60);
    }
    if (room.status === "playing" && lastBeep.current !== 0) {
      lastBeep.current = 0;
      playTone(1180, 0.3, 0.3);
      vibrate([80, 40, 160]);
    }
  }, [countdownSec, room.status]);

  const shoot = useCallback(() => {
    if (room.status !== "playing" || !me?.alive) return;
    const now = Date.now();
    if (now - lastShotRef.current < weapon.intervalMs) return;
    lastShotRef.current = now;
    playShot(weapon);
    vibrate(18);
    setFlash(true);
    setRecoil(7);
    setTimeout(() => { setFlash(false); setRecoil(0); }, 70);
    const pos = sensors.posRef.current;
    // 準星當下落在偵測到的真人框內才把結果送出、伺服器才判定命中；
    // 沒偵測到真人伺服器一律回 noTarget 不扣血（槍聲仍會記錄）。
    const detected = currentAim(detect.aimRef);
    void api
      .fire({
        code,
        playerId,
        lat: pos.lat,
        lng: pos.lng,
        heading: pos.heading,
        ...(detected ? { detected } : {}),
      })
      .then((r) => {
        if (r.result === "hit" || r.result === "kill" || r.result === "headshot") {
          setHitmark(r.result === "hit" ? "hit" : "kill");
          setTimeout(() => setHitmark(""), 260);
          playTone(r.result === "hit" ? 990 : 1320, 0.1, 0.22);
          pushPopup(
            r.result === "headshot"
              ? `爆頭！${r.targetName ?? ""}`
              : r.result === "kill"
                ? `擊倒 ${r.targetName ?? ""} +${r.damage}`
                : `+${r.damage} ${r.targetName ?? ""}`,
            r.result === "hit" ? "#fde68a" : "#f87171",
          );
          void queryClient.invalidateQueries({ queryKey: ["room", code] });
        } else if (r.result === "friendly") {
          pushPopup(`那是隊友 ${r.targetName ?? ""}，別開槍！`, "#4ade80");
        } else if (r.result === "noTarget") {
          // 按住連發時每槍都回 noTarget，提示節流到約 1 秒一次。
          const t = Date.now();
          if (t - noTargetAtRef.current > 1000) {
            noTargetAtRef.current = t;
            pushPopup(
              detect.status === "ready" ? "未偵測到目標" : "人物偵測未就緒，無法命中",
              "#93a5b8",
            );
          }
        }
      })
      .catch(() => {});
  }, [room.status, me?.alive, weapon, sensors.posRef, detect.aimRef, detect.status, code, playerId, pushPopup, queryClient]);

  useEffect(() => {
    const t = setInterval(() => {
      if (holdingRef.current) shoot();
    }, 45);
    return () => clearInterval(t);
  }, [shoot]);

  // Never leave the phone stuck in fullscreen/landscape or auto-firing when
  // the player switches apps or leaves the room.
  useEffect(() => {
    const onHidden = () => {
      if (document.hidden) holdingRef.current = false;
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.removeEventListener("visibilitychange", onHidden);
      holdingRef.current = false;
      releaseLandscape();
    };
  }, []);

  const teammates: VoicePeerInfo[] = me
    ? state.players
        .filter((p) => p.team === me.team && p.pubId !== me.pubId)
        .map((p) => ({ pubId: p.pubId, name: p.name, voiceOn: p.voiceOn }))
    : [];
  const voice = useTeamVoice({ code, playerId, mePubId: state.mePubId, teammates });

  // Other players' gunfire, heard at a distance with direction.
  const seenShotsRef = useRef<Set<number> | null>(null);
  useEffect(() => {
    if (seenShotsRef.current === null) {
      // First load: don't replay shots that already happened.
      seenShotsRef.current = new Set(state.shots.map((sh) => sh.id));
      return;
    }
    const seen = seenShotsRef.current;
    let played = 0;
    for (const shot of state.shots) {
      if (seen.has(shot.id)) continue;
      seen.add(shot.id);
      if (room.status !== "playing" || played >= 6) continue;
      played += 1;
      const heading = sensors.posRef.current.heading;
      const pan =
        shot.bearingDeg !== null && heading !== null
          ? Math.sin(((shot.bearingDeg - heading) * Math.PI) / 180)
          : 0;
      playShot(weaponById(shot.weaponId), {
        distanceM: shot.distanceM ?? 35,
        pan,
      });
    }
    if (seen.size > 400) {
      seenShotsRef.current = new Set(state.shots.map((sh) => sh.id));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.shots, room.status]);

  const update = useMutation({
    mutationFn: (args: { weaponId?: string; team?: Team; ready?: boolean }) =>
      api.updatePlayer({ code, playerId, ...args }),
    onSuccess: (s) => queryClient.setQueryData(["room", code], s),
    onError: (e) => setNotice(e instanceof Error ? e.message : "操作失敗"),
  });
  const report = useMutation({
    mutationFn: (zone: "body" | "head") => api.reportHit({ code, playerId, zone }),
    onSuccess: (r) => {
      setNotice(r.alive ? `已申報中彈 -${r.damage} HP${r.attackerName ? `（${r.attackerName}）` : ""}` : "你陣亡了！");
      void queryClient.invalidateQueries({ queryKey: ["room", code] });
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : "申報失敗"),
  });
  const restart = useMutation({
    mutationFn: () => api.restartRoom({ code, playerId }),
    onSuccess: (s) => queryClient.setQueryData(["room", code], s),
    onError: (e) => setNotice(e instanceof Error ? e.message : "重開失敗"),
  });
  const leave = useMutation({
    mutationFn: () => api.leaveRoom({ code, playerId }),
    onSettled: () => {
      releaseLandscape();
      onLeave();
    },
  });

  if (!me) {
    return (
      <div className="px-4 py-16 text-center">
        <p className="mb-4 text-[var(--dim)]">你已不在這個房間裡。</p>
        <button type="button" onClick={onLeave} className="clip-tag bg-[var(--accent)] px-6 py-3 font-bold text-[var(--on-accent)]">
          回到首頁
        </button>
      </div>
    );
  }

  const readyCount = state.players.filter((p) => p.ready).length;
  const remainingMs = room.endsAt ? room.endsAt - nowMs : room.durationSec * 1000;

  // ---------- lobby ----------
  if (!inBattle) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 pb-10">
        <div className="pt-5 text-center">
          <h2 className="hud-font text-2xl font-black">{room.name}</h2>
          <p className="mt-1 text-sm text-[var(--dim)]">把房間代碼與密碼告訴朋友，大家同時輸入連線</p>
          <p className="hud-font mt-2 inline-block rounded-lg border border-dashed border-[var(--accent)] bg-black/40 px-5 py-2 text-4xl font-black tracking-[0.35em] text-[var(--accent)]">
            {room.code}
          </p>
          <p className="mt-2 text-sm text-[var(--dim)]">
            遊戲時間 {Math.round(room.durationSec / 60)} 分鐘 · {state.players.length}/16 人 · 已就緒 {readyCount}/{state.players.length}
          </p>
        </div>

        {/* At the top, not the bottom: in simulated landscape the lobby
            is taller than the screen, so the way back to portrait must
            be reachable without scrolling first. Fullscreen sits beside
            it: hide the browser toolbar before the battle starts. */}
        <div className="mt-4 flex gap-2">
          <FullscreenButton className="clip-tag flex-1 bg-[var(--accent)] py-3.5 font-black text-[var(--on-accent)]" />
          <LandscapeButton
            label="📱 橫放（畫面直接轉橫向）"
            className="clip-tag flex-1 border border-[var(--border)] bg-[var(--surface)] py-3.5 font-bold"
          />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 min-[560px]:grid-cols-2">
          {(["blue", "orange"] as Team[]).map((t) => (
            <section key={t} aria-label={TEAM_LABEL[t]} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="hud-font text-xl font-black" style={{ color: TEAM_COLOR[t] }}>
                  {TEAM_LABEL[t]} {t === "blue" ? blueTotal : orangeTotal}/8
                </h3>
                {me.team !== t && (
                  <button
                    type="button"
                    onClick={() => update.mutate({ team: t })}
                    className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-bold"
                  >
                    換到{TEAM_LABEL[t]}
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {state.players.filter((p) => p.team === t).map((p) => (
                  <PlayerRow key={p.pubId} p={p} isMe={p.pubId === me.pubId} />
                ))}
                {(t === "blue" ? blueTotal : orangeTotal) === 0 && (
                  <p className="py-3 text-center text-sm text-[var(--dim)]">還沒有人，等朋友加入…</p>
                )}
              </div>
            </section>
          ))}
        </div>

        <VoicePanel voice={voice} teammates={teammates} meName={me.name} />

        <h3 className="hud-font mt-6 mb-2 text-xl font-black">選擇裝備 <span className="text-sm font-normal text-[var(--dim)]">（子彈無限 ∞，爆頭一擊陣亡）</span></h3>
        <WeaponPicker
          selectedId={me.weaponId}
          onSelect={(w) => { playShot(w); update.mutate({ weaponId: w.id }); }}
        />

        {notice && <p role="alert" className="mt-3 rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300">{notice}</p>}

        <button
          type="button"
          aria-pressed={me.ready}
          onClick={() => { playTone(me.ready ? 440 : 880, 0.12, 0.2); update.mutate({ ready: !me.ready }); }}
          className={`clip-tag pulse-ring mt-5 w-full py-4 text-2xl font-black ${
            me.ready ? "bg-green-500 text-[#04150a]" : "bg-[var(--accent)] text-[var(--on-accent)]"
          }`}
        >
          {me.ready ? "OK ✓ 已就緒（再按取消）" : `選好 ${weapon.name}，按 OK 就緒`}
        </button>
        <p className="mt-2 text-center text-sm text-[var(--dim)]">
          {state.players.length < 2
            ? "至少要 2 人（兩隊各 1 人）才能開戰，先揪朋友進來！"
            : blueTotal === 0 || orangeTotal === 0
              ? "兩隊都要有人才能開戰"
              : readyCount < state.players.length
                ? `等大家都按 OK（${readyCount}/${state.players.length}），全員就緒自動倒數 5 秒`
                : "全員就緒，準備倒數！"}
        </p>
        <p className="mt-1 text-center text-xs text-[var(--dim)]">
          👁 人物偵測模型已在背景載入：開戰後畫面會框出人，準星對準身體就命中、對準頭部爆頭（影像只在手機本機處理）。
        </p>

        {state.events.length > 0 && (
          <div className="mt-5 rounded-2xl border border-[var(--border)] bg-black/30 p-3 text-sm text-[var(--dim)]">
            {state.events.slice(-5).map((e) => (
              <p key={e.id} className="py-0.5">{e.text}</p>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => leave.mutate()}
          className="mt-3 w-full rounded-xl border border-[var(--border)] py-3 font-bold text-[var(--dim)]"
        >
          離開房間
        </button>
      </div>
    );
  }

  // ---------- battle ----------
  return (
    <div className="battle-root fixed inset-0 overflow-hidden select-none">
      <CameraFeed videoRef={videoRef} zoom={zoom} label="手機鏡頭瞄準畫面" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />
      {/* 人物偵測框：框出畫面中的人與頭部區，準星對到會變色 */}
      <canvas
        ref={detect.canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {hurtFlash > 0 && <div key={hurtFlash} className="flash-red pointer-events-none absolute inset-0 bg-red-600/60" />}
      {!me.alive && room.status === "playing" && <div className="pointer-events-none absolute inset-0 bg-black/55 grayscale" />}

      {/* top score bar, like the reference photo */}
      <div className="absolute inset-x-0 top-0 pt-safe">
        <div className="mx-auto flex max-w-2xl items-stretch justify-center gap-1 px-3 pt-2">
          <div className="clip-tag flex-1 bg-[#0c2a3d]/90 px-3 py-1.5 text-right">
            <span className="hud-font text-sm font-bold text-[#7dd3fc]">藍隊 </span>
            <span className="score-num hud-font text-3xl font-black text-white">{blueAlive}</span>
            <span className="text-xs text-[#7dd3fc]">/{blueTotal} 存活</span>
          </div>
          <div className="clip-tag bg-black/85 px-3 py-1.5 text-center">
            <span className={`score-num hud-font text-3xl font-black ${remainingMs < 30000 && room.status === "playing" ? "text-red-400" : "text-white"}`}>
              {room.status === "countdown" ? fmtClock(room.durationSec * 1000) : fmtClock(remainingMs)}
            </span>
          </div>
          <div className="clip-tag flex-1 bg-[#3d1e0c]/90 px-3 py-1.5">
            <span className="score-num hud-font text-3xl font-black text-white">{orangeAlive}</span>
            <span className="text-xs text-[#fdba74]">/{orangeTotal} 存活</span>
            <span className="hud-font text-sm font-bold text-[#fdba74]"> 橘隊</span>
          </div>
        </div>
        <div className="mx-auto mt-1 flex max-w-2xl flex-wrap items-center justify-between gap-1 px-3 text-[11px] text-white/85">
          <span className="rounded bg-black/55 px-2 py-0.5">
            {sensors.hasGps ? "📍 GPS 已定位" : "📍 GPS 未定位"} · {sensors.hasCompass ? "🧭 羅盤 OK" : "🧭 羅盤未就緒"}
          </span>
          <span
            className={`rounded px-2 py-0.5 font-bold ${
              detect.status === "ready"
                ? "bg-sky-600/80 text-white"
                : detect.status === "error"
                  ? "bg-red-700/85 text-white"
                  : "bg-black/55"
            }`}
          >
            {detect.status === "ready"
              ? `👁 人物偵測中（畫面 ${detect.peopleCount} 人）`
              : detect.status === "error"
                ? "👁 人物偵測載入失敗，開火不會命中"
                : "👁 人物偵測載入中…"}
          </span>
          {detect.status === "error" && (
            <button
              type="button"
              onClick={detect.retry}
              className="rounded bg-amber-400 px-2 py-0.5 font-bold text-black [min-height:0]"
            >
              重試偵測
            </button>
          )}
          <span className="rounded bg-black/55 px-2 py-0.5">{room.code} · {state.players.length} 人</span>
        </div>
        {!sensors.hasCompass && (
          <div className="mt-2 text-center">
            <button type="button" onClick={() => void sensors.requestCompass()} className="clip-tag bg-amber-400 px-4 py-2 font-bold text-black">
              {sensors.compassDenied
                ? "陀螺儀/羅盤授權被拒，請到瀏覽器設定開啟動作感測"
                : "點此啟用陀螺儀/羅盤（分辨打中誰需要）"}
            </button>
          </div>
        )}
        {cameraError && <p className="mt-1 px-4 text-center text-xs text-amber-200">{cameraError}</p>}
      </div>

      {!cameraOn && !cameraError && (
        <p className="pointer-events-none absolute top-[30%] left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-sm font-bold whitespace-nowrap text-white/90">
          📷 鏡頭畫面載入中…
        </p>
      )}
      <p className="portrait-hint pointer-events-none absolute top-[16%] left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-4 py-1.5 text-sm font-bold whitespace-nowrap text-amber-200">
        📱 橫放手機，視野更寬
      </p>

      {/* crosshair：對到人體變橘、對到頭部變紅 */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div className="crosshair-box relative h-28 w-28">
          {(() => {
            const crossCls =
              detect.aimZone === "head"
                ? "border-red-500"
                : detect.aimZone === "body"
                  ? "border-amber-400"
                  : "border-white/90";
            const tickCls =
              detect.aimZone === "head"
                ? "bg-red-500"
                : detect.aimZone === "body"
                  ? "bg-amber-400"
                  : "bg-white/90";
            return (
              <>
                <span className={`absolute top-0 left-0 h-6 w-6 border-t-[3px] border-l-[3px] ${crossCls}`} />
                <span className={`absolute top-0 right-0 h-6 w-6 border-t-[3px] border-r-[3px] ${crossCls}`} />
                <span className={`absolute bottom-0 left-0 h-6 w-6 border-b-[3px] border-l-[3px] ${crossCls}`} />
                <span className={`absolute right-0 bottom-0 h-6 w-6 border-r-[3px] border-b-[3px] ${crossCls}`} />
                <span className={`absolute top-1/2 left-[18%] h-[2px] w-4 -translate-y-1/2 ${tickCls}`} />
                <span className={`absolute top-1/2 right-[18%] h-[2px] w-4 -translate-y-1/2 ${tickCls}`} />
                <span className={`absolute top-[18%] left-1/2 h-4 w-[2px] -translate-x-1/2 ${tickCls}`} />
                <span className={`absolute bottom-[18%] left-1/2 h-4 w-[2px] -translate-x-1/2 ${tickCls}`} />
              </>
            );
          })()}
          <span
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 ${
              detect.aimZone ? "h-2.5 w-2.5" : "h-1.5 w-1.5"
            }`}
          />
          {hitmark && (
            <span className={`absolute inset-0 flex items-center justify-center text-5xl font-black ${hitmark === "kill" ? "text-red-500" : "text-amber-300"}`}>
              ✕
            </span>
          )}
        </div>
        {detect.aimZone && room.status === "playing" && me.alive && (
          <p
            className={`hud-font mt-1 text-center text-sm font-black drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] ${
              detect.aimZone === "head" ? "text-red-400" : "text-amber-300"
            }`}
          >
            {detect.aimZone === "head" ? "爆頭區！開火" : "鎖定人體，開火"}
          </p>
        )}
      </div>

      {/* damage popups */}
      <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 text-center" aria-live="polite">
        {popups.map((p) => (
          <p key={p.id} className="pop-damage hud-font text-3xl font-black drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]" style={{ color: p.color }}>
            {p.text}
          </p>
        ))}
      </div>

      {/* kill feed */}
      <div className="pointer-events-none absolute top-[19%] left-3 max-w-[62%] space-y-1 text-xs">
        {state.events.filter((e) => e.kind === "kill").slice(-3).map((e) => (
          <p key={e.id} className="rounded bg-black/60 px-2 py-1 text-white/95">{e.text}</p>
        ))}
      </div>

      {/* team voice status */}
      <div className="absolute top-[27%] left-3 max-w-[70%]">
        <div className="mb-1 flex items-center gap-2">
          <span className={`rounded px-2 py-1 text-xs font-bold ${voice.voiceOn ? "bg-green-600/85 text-white" : "bg-black/60 text-white/80"}`}>
            🎙️ {voice.status}
          </span>
          {voice.voiceOn && (
            <button
              type="button"
              onClick={voice.disable}
              aria-label="關閉隊伍語音"
              className="rounded bg-black/60 px-2 py-1 text-xs font-bold text-white/85 [min-height:0]"
            >
              關閉
            </button>
          )}
        </div>
        {voice.voiceOn && <VoiceChips voice={voice} teammates={teammates} meName={me.name} />}
        {voice.error && <p role="alert" className="mt-1 rounded bg-red-900/80 px-2 py-1 text-xs text-red-100">{voice.error}</p>}
      </div>

      {/* gun */}
      <GunView weaponId={weapon.id} flash={flash} recoil={recoil} />

      {/* bottom HUD */}
      <div className="absolute inset-x-0 bottom-0 pb-safe">
        <div className="bottom-hud flex items-end justify-between gap-3 px-4 pb-4">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-label={`切換瞄準倍率，目前 ${zoom} 倍`}
                onClick={() => setZoom(zoom === 1 ? 2 : 1)}
                className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-white/70 bg-black/55 text-white"
              >
                <span className="text-lg leading-none">🔍</span>
                <span className="hud-font text-xs font-bold">{zoom}.0x</span>
              </button>
              <button
                type="button"
                aria-label={voice.voiceOn ? (voice.muted ? "取消靜音，跟隊友說話" : "靜音") : "開啟同隊即時語音"}
                aria-pressed={voice.voiceOn && !voice.muted}
                disabled={voice.busy}
                onClick={() => (voice.voiceOn ? voice.toggleMute() : void voice.enable())}
                className={`flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 text-white disabled:opacity-50 ${
                  voice.voiceOn && !voice.muted
                    ? "border-green-400 bg-green-600/80"
                    : voice.voiceOn
                      ? "border-red-400 bg-red-700/80"
                      : "border-white/70 bg-black/55"
                }`}
              >
                <span className="text-lg leading-none">{voice.voiceOn && voice.muted ? "🔇" : "🎙️"}</span>
                <span className="text-[10px] font-bold">{voice.voiceOn ? (voice.muted ? "已靜音" : "語音中") : "語音"}</span>
              </button>
              <LandscapeButton className="h-14 rounded-full border-2 border-white/70 bg-black/55 px-3 font-bold text-white" />
              <FullscreenButton
                variant="round"
                className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-white/70 bg-black/55 text-white"
              />
              <CamRotateButton className="h-14 rounded-full border-2 border-white/70 bg-black/55 px-3 font-bold text-white" />
            </div>
            <p className="hud-font text-lg font-black text-white drop-shadow">
              {me.name} <span style={{ color: TEAM_COLOR[me.team] }}>· {TEAM_LABEL[me.team]}</span>
            </p>
            <div className="mt-1 h-4 w-44 max-w-full overflow-hidden rounded border border-white/50 bg-black/60">
              <div
                className="h-full transition-all duration-300"
                style={{ width: `${me.hp}%`, background: me.hp > 50 ? "#4ade80" : me.hp > 25 ? "#facc15" : "#ef4444" }}
              />
            </div>
            <p className="hud-font mt-0.5 text-sm font-bold text-white">HP {me.hp}/100 · 擊倒 {me.kills}</p>
            <p className="hud-font text-base font-bold text-amber-200">{weapon.name} · ∞ 無限子彈</p>
            {room.status === "playing" && me.alive && (
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => report.mutate("body")}
                  className="rounded-lg bg-white/15 px-3 py-2 text-xs font-bold text-white backdrop-blur"
                >
                  我身體中彈了
                </button>
                <button
                  type="button"
                  onClick={() => report.mutate("head")}
                  className="rounded-lg bg-red-600/80 px-3 py-2 text-xs font-bold text-white"
                >
                  我被爆頭了
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="開火（按住連射）"
            disabled={room.status !== "playing" || !me.alive}
            onPointerDown={(e) => { e.preventDefault(); holdingRef.current = true; shoot(); }}
            onPointerUp={() => { holdingRef.current = false; }}
            onPointerLeave={() => { holdingRef.current = false; }}
            onPointerCancel={() => { holdingRef.current = false; }}
            onContextMenu={(e) => e.preventDefault()}
            className="fire-btn flex h-28 w-28 shrink-0 touch-none flex-col items-center justify-center rounded-full border-4 border-white/80 bg-red-600/85 text-white shadow-[0_0_30px_rgba(239,68,68,0.55)] active:scale-95 disabled:opacity-40"
          >
            <span className="text-3xl leading-none">◎</span>
            <span className="hud-font text-lg font-black">開火</span>
            <span className="text-[10px]">按住連射</span>
          </button>
        </div>
        {notice && <p role="alert" className="mx-4 mb-2 rounded-lg bg-black/75 px-3 py-2 text-center text-sm text-amber-200">{notice}</p>}
      </div>

      {/* countdown overlay */}
      {room.status === "countdown" && countdownSec !== null && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45">
          <p className="hud-font text-2xl font-bold tracking-widest text-white">全員就緒，戰鬥即將開始</p>
          <p key={countdownSec} className="hud-font text-[9rem] leading-none font-black text-[var(--accent)] drop-shadow-[0_0_35px_rgba(56,189,248,0.8)]">
            {Math.max(1, countdownSec)}
          </p>
          <p className="text-white/90">舉起手機，準星對準敵人！</p>
        </div>
      )}

      {/* dead overlay */}
      {room.status === "playing" && !me.alive && (
        <div className="pointer-events-none absolute inset-x-0 top-[30%] text-center">
          <p className="hud-font text-5xl font-black text-red-500 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">你已陣亡</p>
          <p className="mt-2 text-white/90">觀戰中，等隊友分出勝負…</p>
        </div>
      )}

      {/* finished overlay */}
      {room.status === "finished" && (
        <div className="absolute inset-0 overflow-y-auto bg-black/70 px-4 pt-safe pb-safe">
          <div className="mx-auto max-w-xl py-8 text-center">
            <p className="hud-font text-lg tracking-[0.3em] text-white/80">戰鬥結束</p>
            <h2
              className="hud-font mt-1 text-6xl font-black"
              style={{ color: room.winner === "draw" ? "#e2e8f0" : TEAM_COLOR[room.winner ?? "blue"] }}
            >
              {room.winner === "draw" ? "平手！" : `${TEAM_LABEL[room.winner ?? "blue"]}獲勝！`}
            </h2>
            <p className="mt-2 text-white/90">
              藍隊存活 {blueAlive}/{blueTotal} · 橘隊存活 {orangeAlive}/{orangeTotal}
            </p>
            <div className="mt-5 space-y-2 text-left">
              {[...state.players]
                .sort((a, b) => b.kills - a.kills || b.headshots - a.headshots || Number(b.alive) - Number(a.alive))
                .map((p) => (
                  <PlayerRow key={p.pubId} p={p} isMe={p.pubId === me.pubId} />
                ))}
            </div>
            {me.isHost ? (
              <button
                type="button"
                disabled={restart.isPending}
                onClick={() => restart.mutate()}
                className="clip-tag mt-6 w-full bg-[var(--accent)] py-4 text-xl font-black text-[var(--on-accent)] disabled:opacity-50"
              >
                再來一局（回大廳選槍）
              </button>
            ) : (
              <p className="mt-6 text-white/85">等房主按「再來一局」，或離開房間</p>
            )}
            <button
              type="button"
              onClick={() => leave.mutate()}
              className="mt-3 w-full rounded-xl border border-white/40 py-3 font-bold text-white"
            >
              離開房間
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- solo practice ----------
// Aiming: targets live in a "world" layer that the player pans across the
// fixed centre crosshair — by dragging the scene, or by physically turning
// the phone (device orientation). Either way an enemy can be brought into
// the crosshair and shot; the first target spawns right in front of it.
interface Target {
  id: number;
  x: number; // % of screen width (world layer, before aim offset)
  y: number; // % of screen height (world layer, before aim offset)
  size: number; // px height
  hp: number;
  vx: number; // %/s drift
  born: number;
  nextShotAt: number; // when this target fires back at the player
  hitAt: number; // last time it was hit (flash feedback, no HP bar shown)
}

const clampNum = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const wrapDeg = (d: number) => ((d + 540) % 360) - 180;

function Practice({ onExit }: { onExit: () => void }) {
  const [weaponId, setWeaponId] = useState("ak47");
  const [started, setStarted] = useState(false);
  const weapon = weaponById(weaponId);
  const { videoRef, cameraOn, cameraError } = useCamera(started);
  // 練習模式也開人物偵測：一個人就能先測準星對到真人有沒有鎖定。
  useEffect(() => {
    preloadPersonDetector();
  }, []);
  const detect = usePersonDetection(started, videoRef);
  const [targets, setTargets] = useState<Target[]>([]);
  const [score, setScore] = useState({ shots: 0, hits: 0, kills: 0, headshots: 0, deaths: 0 });
  const [playerHp, setPlayerHp] = useState(100);
  const [locked, setLocked] = useState(false);
  const [flash, setFlash] = useState(false);
  const [recoil, setRecoil] = useState(0);
  const [popups, setPopup] = useState<Popup[]>([]);
  const [hitmark, setHitmark] = useState<"" | "hit" | "kill">("");
  const [hurtFlash, setHurtFlash] = useState(0);
  const holdingRef = useRef(false);
  const lastShotRef = useRef(0);
  const idRef = useRef(0);
  const popupId = useRef(0);
  const targetsRef = useRef<Target[]>([]);
  targetsRef.current = targets;
  const playerHpRef = useRef(100);
  const invulnerableUntilRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const aimRef = useRef({ x: 0, y: 0 });
  const worldRef = useRef<HTMLDivElement | null>(null);
  const lockedRef = useRef(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const gyroOffsetRef = useRef({ x: 0, y: 0 });
  const gyroBaseRef = useRef<{ yaw: number; pitch: number } | null>(null);
  const dragRef = useRef<{ pointerId: number; lastX: number; lastY: number } | null>(null);
  // Gyro availability is shown, not assumed: "waiting" until the first real
  // reading, then "on"; if nothing arrives the webview/permission is not
  // exposing the gyroscope and the player is told to drag instead.
  const [gyroState, setGyroState] = useState<"waiting" | "on" | "off" | "denied">("waiting");
  const gyroSeenRef = useRef(false);

  const pushPopup = useCallback((text: string, color: string) => {
    const id = ++popupId.current;
    setPopup((prev) => [...prev.slice(-4), { id, text, color }]);
    setTimeout(() => setPopup((prev) => prev.filter((p) => p.id !== id)), 950);
  }, []);

  const targetCenter = useCallback((t: Target, aimX: number, aimY: number, now: number) => {
    const bob = Math.sin(now / 650 + t.id * 1.7) * 1.1;
    return {
      x: (t.x / 100) * effW() + aimX,
      y: ((t.y + bob) / 100) * effH() + aimY,
      bob,
    };
  }, []);

  const computeLocked = useCallback(
    (list: Target[], aimX: number, aimY: number) => {
      const now = Date.now();
      const cx = effW() / 2;
      const cy = effH() / 2;
      return list.some((t) => {
        const c = targetCenter(t, aimX, aimY, now);
        return (
          Math.hypot(cx - c.x, cy - (c.y - t.size * 0.36)) <= t.size * 0.21 ||
          (Math.abs(cx - c.x) < t.size * 0.34 && Math.abs(cy - c.y) < t.size * 0.56)
        );
      });
    },
    [targetCenter],
  );

  // Aiming must not go through React state: deviceorientation fires up to
  // ~60x/sec, and re-rendering the whole battle tree per reading (on top of
  // the camera feed and WebGL gun) saturates a phone's main thread and
  // freezes the game. Move the world layer imperatively instead, and only
  // touch state when the crosshair lock actually flips.
  const applyAim = useCallback(() => {
    const vw = effW();
    const vh = effH();
    const x = clampNum(dragOffsetRef.current.x + gyroOffsetRef.current.x, -vw * 0.65, vw * 0.65);
    const y = clampNum(dragOffsetRef.current.y + gyroOffsetRef.current.y, -vh * 0.4, vh * 0.4);
    aimRef.current = { x, y };
    if (worldRef.current) {
      worldRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    const nowLocked = computeLocked(targetsRef.current, x, y);
    if (nowLocked !== lockedRef.current) {
      lockedRef.current = nowLocked;
      setLocked(nowLocked);
    }
  }, [computeLocked]);

  const recenter = useCallback(() => {
    dragOffsetRef.current = { x: 0, y: 0 };
    gyroOffsetRef.current = { x: 0, y: 0 };
    gyroBaseRef.current = null; // next orientation reading becomes the new centre
    applyAim();
  }, [applyAim]);

  // Gyro aiming: turn the phone to swing the world across the crosshair.
  useEffect(() => {
    if (!started) return;
    gyroSeenRef.current = false;
    setGyroState((s) => (s === "denied" ? s : "waiting"));
    const noSignalTimer = setTimeout(() => {
      if (!gyroSeenRef.current) setGyroState((s) => (s === "denied" ? s : "off"));
    }, 2500);
    // Some Android webviews only fire the absolute variant; first source wins.
    let source: string | null = null;
    const handler = (e: DeviceOrientationEvent) => {
      if (e.alpha === null || e.beta === null || e.gamma === null) return;
      if (source === null) source = e.type;
      if (e.type !== source) return;
      if (!gyroSeenRef.current) {
        gyroSeenRef.current = true;
        setGyroState("on");
      }
      const a = (e.alpha * Math.PI) / 180;
      const b = (e.beta * Math.PI) / 180;
      const g = (e.gamma * Math.PI) / 180;
      // Rear-camera forward vector in world coords (x east, y north, z up),
      // from the Z-X-Y intrinsic rotation alpha/beta/gamma.
      const fx = -Math.sin(g) * Math.cos(a) - Math.cos(g) * Math.sin(b) * Math.sin(a);
      const fy = -Math.sin(g) * Math.sin(a) + Math.cos(g) * Math.sin(b) * Math.cos(a);
      const fz = -Math.cos(g) * Math.cos(b);
      const yaw = (Math.atan2(fx, fy) * 180) / Math.PI;
      const pitch = (Math.asin(clampNum(fz, -1, 1)) * 180) / Math.PI;
      if (!gyroBaseRef.current) {
        gyroBaseRef.current = { yaw, pitch };
        return;
      }
      const pxPerDeg = Math.max(window.innerWidth, window.innerHeight) / 55;
      const targetX = -wrapDeg(yaw - gyroBaseRef.current.yaw) * pxPerDeg;
      const targetY = (pitch - gyroBaseRef.current.pitch) * pxPerDeg;
      gyroOffsetRef.current = {
        x: gyroOffsetRef.current.x + (targetX - gyroOffsetRef.current.x) * 0.4,
        y: gyroOffsetRef.current.y + (targetY - gyroOffsetRef.current.y) * 0.4,
      };
      applyAim();
    };
    const onResize = () => {
      gyroBaseRef.current = null; // portrait<->landscape flips the axes; recalibrate
    };
    window.addEventListener("deviceorientation", handler);
    window.addEventListener("deviceorientationabsolute", handler as EventListener);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(noSignalTimer);
      window.removeEventListener("deviceorientation", handler);
      window.removeEventListener("deviceorientationabsolute", handler as EventListener);
      window.removeEventListener("resize", onResize);
    };
  }, [started, applyAim]);

  // Re-request motion access from a tap (iOS requires the gesture). If the
  // platform has no permission API and readings still never come, the
  // embedded webview simply is not exposing the gyroscope.
  const enableGyro = useCallback(async () => {
    const doe = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    gyroBaseRef.current = null;
    if (typeof doe.requestPermission !== "function") {
      setGyroState(gyroSeenRef.current ? "on" : "waiting");
      setTimeout(() => {
        if (!gyroSeenRef.current) setGyroState("off");
      }, 2500);
      return;
    }
    try {
      const res = await doe.requestPermission();
      if (res === "granted") {
        gyroSeenRef.current = false;
        setGyroState("waiting");
        setTimeout(() => {
          if (!gyroSeenRef.current) setGyroState("off");
        }, 2500);
      } else {
        setGyroState("denied");
      }
    } catch {
      setGyroState("denied");
    }
  }, []);

  const makeTarget = useCallback((first: boolean): Target => {
    const vh = effH();
    const baseSize = clampNum(vh * 0.34, 130, 240);
    const now = Date.now();
    return {
      id: ++idRef.current,
      x: first ? 50 : 20 + Math.random() * 60,
      y: first ? 50 : 36 + Math.random() * 28,
      size: baseSize * (first ? 1 : 0.8 + Math.random() * 0.35),
      hp: 100,
      vx: (Math.random() - 0.5) * (first ? 1.2 : 3),
      born: now,
      nextShotAt: now + 5500 + Math.random() * 2500,
      hitAt: 0,
    };
  }, []);

  // World tick: drift targets, spawn new ones, let survivors shoot back.
  useEffect(() => {
    if (!started) return;
    const tick = setInterval(() => {
      const now = Date.now();
      let list = targetsRef.current
        .filter((t) => now - t.born < 14000)
        .map((t) => {
          let x = t.x + t.vx * 0.1;
          let vx = t.vx;
          if (x < 10 || x > 90) {
            vx = -vx;
            x = clampNum(x, 10, 90);
          }
          return { ...t, x, vx };
        });
      if (list.length < 3 && now - lastSpawnRef.current > 1500) {
        lastSpawnRef.current = now;
        list = [...list, makeTarget(false)];
      }
      let damage = 0;
      list = list.map((t) => {
        if (now >= t.nextShotAt) {
          damage += 5;
          return { ...t, nextShotAt: now + 4200 + Math.random() * 1800 };
        }
        return t;
      });
      if (damage > 0 && now > invulnerableUntilRef.current) {
        const hpLeft = playerHpRef.current - damage;
        setHurtFlash(now);
        if (hpLeft <= 0) {
          playerHpRef.current = 100;
          setPlayerHp(100);
          setScore((s) => ({ ...s, deaths: s.deaths + 1 }));
          invulnerableUntilRef.current = now + 2500;
          list = [makeTarget(true)];
          lastSpawnRef.current = now;
          pushPopup("你陣亡了，重新開始！", "#f87171");
          playShot(weaponById("ak47"), { distanceM: 18, pan: Math.random() * 1.2 - 0.6 });
          playTone(90, 0.35, 0.3);
          vibrate([200, 80, 300]);
        } else {
          playerHpRef.current = hpLeft;
          setPlayerHp(hpLeft);
          pushPopup(`敵人開火 -${damage} HP`, "#f87171");
          playShot(weaponById(Math.random() < 0.5 ? "ak47" : "galil"), {
            distanceM: 22 + Math.random() * 35,
            pan: Math.random() * 1.4 - 0.7,
          });
          vibrate(110);
        }
      }
      setTargets(list);
      // Targets drift even when the phone is still, so the lock can flip
      // without any aiming input.
      const nowLocked = computeLocked(list, aimRef.current.x, aimRef.current.y);
      if (nowLocked !== lockedRef.current) {
        lockedRef.current = nowLocked;
        setLocked(nowLocked);
      }
    }, 100);
    return () => clearInterval(tick);
  }, [started, makeTarget, pushPopup, computeLocked]);

  const shoot = useCallback(() => {
    const now = Date.now();
    if (now - lastShotRef.current < weapon.intervalMs) return;
    lastShotRef.current = now;
    playShot(weapon);
    vibrate(18);
    setFlash(true);
    setRecoil(7);
    setTimeout(() => { setFlash(false); setRecoil(0); }, 70);
    setScore((s) => ({ ...s, shots: s.shots + 1 }));
    // 準星對到真人（人物偵測）也算命中，讓玩家能單人驗證偵測有沒有作用。
    const personAim = currentAim(detect.aimRef);
    if (personAim) {
      setHitmark(personAim === "head" ? "kill" : "hit");
      setTimeout(() => setHitmark(""), 260);
      playTone(personAim === "head" ? 1320 : 990, 0.11, 0.22);
      pushPopup(
        personAim === "head" ? "偵測命中：爆頭！" : `偵測命中人體 +${weapon.damage}`,
        personAim === "head" ? "#f87171" : "#fde68a",
      );
    }
    const cx = effW() / 2;
    const cy = effH() / 2;
    // Generous hit zones (a bit larger than the silhouette) so a shot that
    // visually lands on the enemy always counts. Head hits win over body.
    let best: { t: Target; head: boolean; dist: number } | null = null;
    for (const t of targetsRef.current) {
      const c = targetCenter(t, aimRef.current.x, aimRef.current.y, now);
      const headDist = Math.hypot(cx - c.x, cy - (c.y - t.size * 0.36));
      const bodyHit = Math.abs(cx - c.x) < t.size * 0.34 && Math.abs(cy - c.y) < t.size * 0.56;
      if (headDist <= t.size * 0.21) {
        if (!best || !best.head || headDist < best.dist) best = { t, head: true, dist: headDist };
      } else if (bodyHit) {
        const dist = Math.hypot(cx - c.x, cy - c.y);
        if (!best || (!best.head && dist < best.dist)) best = { t, head: false, dist };
      }
    }
    if (!best) return;
    const { t, head } = best;
    const hpLeft = head ? 0 : t.hp - weapon.damage;
    const killed = hpLeft <= 0;
    setHitmark(killed ? "kill" : "hit");
    setTimeout(() => setHitmark(""), 260);
    playTone(killed ? 1320 : 990, 0.11, 0.22);
    pushPopup(
      head ? "爆頭！" : killed ? `擊倒 +${weapon.damage}` : `+${weapon.damage}`,
      killed ? "#f87171" : "#fde68a",
    );
    setScore((s) => ({
      ...s,
      hits: s.hits + 1,
      kills: s.kills + (killed ? 1 : 0),
      headshots: s.headshots + (head ? 1 : 0),
    }));
    setTargets((prev) =>
      killed
        ? prev.filter((p) => p.id !== t.id)
        : prev.map((p) => (p.id === t.id ? { ...p, hp: hpLeft, hitAt: now } : p)),
    );
  }, [weapon, targetCenter, pushPopup, detect.aimRef]);

  useEffect(() => {
    if (!started) return;
    const t = setInterval(() => { if (holdingRef.current) shoot(); }, 45);
    return () => clearInterval(t);
  }, [started, shoot]);

  useEffect(() => {
    const onHidden = () => {
      if (document.hidden) holdingRef.current = false;
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.removeEventListener("visibilitychange", onHidden);
      holdingRef.current = false;
      releaseLandscape();
    };
  }, []);

  const startPractice = async () => {
    // iOS needs a user-gesture permission for gyro aiming; dragging works regardless.
    const doe = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof doe.requestPermission === "function") {
      try {
        const res = await Promise.race([
          doe.requestPermission(),
          new Promise<string>((resolve) => setTimeout(() => resolve("timeout"), 1500)),
        ]);
        setGyroState(res === "granted" ? "waiting" : res === "timeout" ? "waiting" : "denied");
      } catch {
        setGyroState("denied"); /* drag aiming still works */
      }
    } else {
      setGyroState("waiting");
    }
    setScore({ shots: 0, hits: 0, kills: 0, headshots: 0, deaths: 0 });
    playerHpRef.current = 100;
    setPlayerHp(100);
    dragOffsetRef.current = { x: 0, y: 0 };
    gyroOffsetRef.current = { x: 0, y: 0 };
    gyroBaseRef.current = null;
    aimRef.current = { x: 0, y: 0 };
    if (worldRef.current) worldRef.current.style.transform = "";
    lockedRef.current = false;
    setLocked(false);
    invulnerableUntilRef.current = Date.now() + 2000;
    lastSpawnRef.current = Date.now();
    setTargets([makeTarget(true)]);
    setStarted(true);
  };

  const endPractice = () => {
    holdingRef.current = false;
    setStarted(false);
    releaseLandscape();
  };

  if (!started) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 pb-10 landscape:max-w-4xl">
        <div className="pt-6 pb-4 text-center">
          <h2 className="hud-font text-3xl font-black">單人練習</h2>
          <p className="mt-2 text-sm text-[var(--dim)]">
            建議把手機橫放。敵人會出現在鏡頭畫面裡：<b className="text-[var(--text)]">拖動畫面</b>把敵人拉進準星，或
            <b className="text-[var(--text)]">轉動手機</b>瞄準，按住開火連射；打中頭部直接爆頭。敵人也會還擊，注意自己的血條！
            陀螺儀不是測試版限制，但需要手機授權動作感測；開始後畫面上方會顯示陀螺儀是否已啟用，沒啟用時拖動瞄準照常可用。
            練習也開了人物偵測：把鏡頭對著真人，畫面會框出人，準星對到身體／頭部開火會顯示偵測命中，可先單人驗證。
          </p>
        </div>
        <div className="mb-4 flex gap-2">
          <FullscreenButton className="clip-tag flex-1 bg-[var(--accent)] py-3.5 text-lg font-black text-[var(--on-accent)]" />
          <LandscapeButton
            label="📱 橫放（畫面直接轉橫向）"
            className="clip-tag flex-1 border border-[var(--border)] bg-[var(--surface)] py-3.5 text-lg font-bold"
          />
        </div>
        <WeaponPicker selectedId={weaponId} onSelect={(w) => { setWeaponId(w.id); playShot(w); }} />
        <button
          type="button"
          onClick={() => void startPractice()}
          className="clip-tag mt-5 w-full bg-[var(--accent)] py-4 text-2xl font-black text-[var(--on-accent)]"
        >
          開始練習（{weapon.name}）
        </button>
        <button type="button" onClick={onExit} className="mt-3 w-full rounded-xl border border-[var(--border)] py-3 font-bold text-[var(--dim)]">
          回到首頁
        </button>
      </div>
    );
  }

  const now = Date.now();
  const personLocked = detect.aimZone !== null;
  const crossCls =
    locked || detect.aimZone === "head"
      ? "border-red-500"
      : detect.aimZone === "body"
        ? "border-amber-400"
        : "border-white/90";

  return (
    <div
      className="battle-root fixed inset-0 touch-none overflow-hidden select-none"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        dragRef.current = { pointerId: e.pointerId, lastX: e.clientX, lastY: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== e.pointerId) return;
        const rawDx = e.clientX - drag.lastX;
        const rawDy = e.clientY - drag.lastY;
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        // In simulated landscape the screen axes are rotated 90 degrees
        // relative to the game surface; remap the drag into surface axes.
        const dx = landscapeDir === 1 ? rawDy : landscapeDir === -1 ? -rawDy : rawDx;
        const dy = landscapeDir === 1 ? -rawDx : landscapeDir === -1 ? rawDx : rawDy;
        dragOffsetRef.current = {
          x: clampNum(dragOffsetRef.current.x + dx, -effW() * 0.65, effW() * 0.65),
          y: clampNum(dragOffsetRef.current.y + dy, -effH() * 0.4, effH() * 0.4),
        };
        applyAim();
      }}
      onPointerUp={(e) => {
        if (dragRef.current?.pointerId === e.pointerId) dragRef.current = null;
      }}
      onPointerCancel={(e) => {
        if (dragRef.current?.pointerId === e.pointerId) dragRef.current = null;
      }}
    >
      <CameraFeed videoRef={videoRef} label="練習瞄準畫面" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />
      <canvas
        ref={detect.canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      {hurtFlash > 0 && <div key={hurtFlash} className="flash-red pointer-events-none absolute inset-0 bg-red-600/60" />}

      {/* World layer: aiming translates this div directly (see applyAim),
          targets inside are positioned in un-shifted world coordinates. */}
      <div ref={worldRef} className="pointer-events-none absolute inset-0 will-change-transform">
      {targets.map((t) => {
        const c = targetCenter(t, 0, 0, now);
        return (
          <div
            key={t.id}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${c.x}px`, top: `${c.y}px` }}
            aria-hidden="true"
          >
            <svg
              key={`${t.id}-${t.hitAt}`}
              className={t.hitAt > 0 ? "target-hit" : undefined}
              width={t.size * 0.62}
              height={t.size}
              viewBox="0 0 62 100"
            >
              <circle cx="31" cy="14" r="13" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
              <path d="M14 34 Q31 26 48 34 L52 72 L40 72 L38 100 L24 100 L22 72 L10 72 Z" fill="#b45309" stroke="#92400e" strokeWidth="2" />
              <circle cx="26" cy="12" r="2.4" fill="#1f2937" />
              <circle cx="36" cy="12" r="2.4" fill="#1f2937" />
            </svg>
          </div>
        );
      })}
      </div>

      <div className="absolute inset-x-0 top-0 pt-safe">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 pt-2">
          <span className="clip-tag bg-black/80 px-2 py-1.5 text-xs font-bold whitespace-nowrap text-white">
            擊倒 {score.kills}·爆頭 {score.headshots}·命中 {score.hits}/{score.shots}
          </span>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={recenter}
              aria-label="準星歸中"
              className="clip-tag bg-white/15 px-2 py-2 text-sm font-bold whitespace-nowrap text-white backdrop-blur"
            >
              歸中
            </button>
            <LandscapeButton className="clip-tag bg-white/15 px-2 py-2 text-sm font-bold whitespace-nowrap text-white backdrop-blur" />
            <FullscreenButton
              variant="short"
              className="clip-tag bg-white/15 px-2 py-2 text-sm font-bold whitespace-nowrap text-white backdrop-blur"
            />
            <CamRotateButton className="clip-tag bg-white/15 px-2 py-2 text-sm font-bold whitespace-nowrap text-white backdrop-blur" />
            <button
              type="button"
              onClick={endPractice}
              className="clip-tag bg-white/15 px-2 py-2 text-sm font-bold whitespace-nowrap text-white backdrop-blur"
            >
              結束
            </button>
          </div>
        </div>
        {cameraError && <p className="mt-1 px-4 text-center text-xs text-amber-200">{cameraError}，靶子照常出現</p>}
        <div className="mt-1 flex items-center justify-center gap-2 px-3">
          <span className="rounded bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white/90">
            {gyroState === "on"
              ? "🧭 陀螺儀已啟用，轉動手機瞄準"
              : gyroState === "waiting"
                ? "🧭 陀螺儀偵測中…"
                : gyroState === "denied"
                  ? "🧭 陀螺儀授權被拒，請開啟動作感測權限"
                  : "🧭 未收到陀螺儀訊號，先拖動畫面瞄準"}
          </span>
          {gyroState !== "on" && gyroState !== "waiting" && (
            <button
              type="button"
              onClick={() => void enableGyro()}
              className="clip-tag bg-amber-400 px-3 py-1.5 text-xs font-bold text-black"
            >
              啟用陀螺儀
            </button>
          )}
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-bold ${
              detect.status === "ready"
                ? "bg-sky-600/80 text-white"
                : detect.status === "error"
                  ? "bg-red-700/85 text-white"
                  : "bg-black/60 text-white/90"
            }`}
          >
            {detect.status === "ready"
              ? `👁 人物偵測中（畫面 ${detect.peopleCount} 人）`
              : detect.status === "error"
                ? "👁 人物偵測載入失敗"
                : "👁 人物偵測載入中…"}
          </span>
          {detect.status === "error" && (
            <button
              type="button"
              onClick={detect.retry}
              className="clip-tag bg-amber-400 px-3 py-1.5 text-xs font-bold text-black"
            >
              重試偵測
            </button>
          )}
        </div>
      </div>

      {!cameraOn && !cameraError && (
        <p className="pointer-events-none absolute top-[30%] left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-sm font-bold whitespace-nowrap text-white/90">
          📷 鏡頭畫面載入中…
        </p>
      )}
      <p className="portrait-hint pointer-events-none absolute top-[16%] left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-4 py-1.5 text-sm font-bold whitespace-nowrap text-amber-200">
        📱 橫放手機，視野更寬
      </p>

      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div className="crosshair-box relative h-28 w-28">
          <span className={`absolute top-0 left-0 h-6 w-6 border-t-[3px] border-l-[3px] ${crossCls}`} />
          <span className={`absolute top-0 right-0 h-6 w-6 border-t-[3px] border-r-[3px] ${crossCls}`} />
          <span className={`absolute bottom-0 left-0 h-6 w-6 border-b-[3px] border-l-[3px] ${crossCls}`} />
          <span className={`absolute right-0 bottom-0 h-6 w-6 border-r-[3px] border-b-[3px] ${crossCls}`} />
          <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 ${locked ? "h-2.5 w-2.5" : "h-1.5 w-1.5"}`} />
          {hitmark && (
            <span className={`absolute inset-0 flex items-center justify-center text-5xl font-black ${hitmark === "kill" ? "text-red-500" : "text-amber-300"}`}>✕</span>
          )}
        </div>
        {(locked || personLocked) && (
          <p
            className={`hud-font mt-1 text-center text-sm font-black ${
              detect.aimZone === "body" && !locked ? "text-amber-300" : "text-red-400"
            }`}
          >
            {detect.aimZone === "head"
              ? "爆頭區！開火"
              : detect.aimZone === "body"
                ? "鎖定人體，開火"
                : "鎖定！開火"}
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 text-center" aria-live="polite">
        {popups.map((p) => (
          <p key={p.id} className="pop-damage hud-font text-3xl font-black drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]" style={{ color: p.color }}>{p.text}</p>
        ))}
      </div>

      <GunView weaponId={weapon.id} flash={flash} recoil={recoil} />

      <div className="absolute inset-x-0 bottom-0 pb-safe">
        <div className="bottom-hud flex items-end justify-between gap-3 px-4 pb-4">
          <div className="min-w-0">
            <p className="hud-font text-lg font-black text-white drop-shadow">你</p>
            <div className="mt-1 h-4 w-44 max-w-full overflow-hidden rounded border border-white/50 bg-black/60">
              <div
                className="h-full transition-all duration-300"
                style={{ width: `${playerHp}%`, background: playerHp > 50 ? "#4ade80" : playerHp > 25 ? "#facc15" : "#ef4444" }}
              />
            </div>
            <p className="hud-font mt-0.5 text-sm font-bold text-white">HP {playerHp}/100{score.deaths > 0 ? ` · 陣亡 ${score.deaths} 次` : ""}</p>
            <p className="hud-font text-base font-bold text-amber-200">{weapon.name} · ∞ 無限子彈</p>
            <p className="mt-0.5 text-xs text-white/80">拖動畫面或轉動手機瞄準</p>
          </div>
          <button
            type="button"
            aria-label="開火（按住連射）"
            onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); holdingRef.current = true; shoot(); }}
            onPointerUp={(e) => { e.stopPropagation(); holdingRef.current = false; }}
            onPointerLeave={() => { holdingRef.current = false; }}
            onPointerCancel={() => { holdingRef.current = false; }}
            onContextMenu={(e) => e.preventDefault()}
            className="fire-btn flex h-28 w-28 shrink-0 touch-none flex-col items-center justify-center rounded-full border-4 border-white/80 bg-red-600/85 text-white shadow-[0_0_30px_rgba(239,68,68,0.55)] active:scale-95"
          >
            <span className="text-3xl leading-none">◎</span>
            <span className="hud-font text-lg font-black">開火</span>
            <span className="text-[10px]">按住連射</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- root ----------
export function App() {
  useSpaceViewer();
  const playerId = useMemo(getPlayerId, []);
  const [screen, setScreen] = useState<"home" | "practice" | "room">("home");

  // Clear any stale fullscreen state from a previous version (reopening
  // into a leftover black fullscreen), and warm the lazy 3D-gun chunk after
  // the home screen is up so entering a battle doesn't stall on three.js.
  useEffect(() => {
    exitStaleFullscreen();
    const t = setTimeout(() => {
      void import("./Gun3D").catch(() => {});
      preloadGunSounds();
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  const landscape = useLandscapeDir();
  const [isPortrait, setIsPortrait] = useState(
    () => typeof window === "undefined" || window.innerHeight >= window.innerWidth,
  );
  const [visRect, setVisRect] = useState<VisibleRect | null>(null);
  useEffect(() => {
    const onResize = () => {
      const portrait = window.innerHeight >= window.innerWidth;
      setIsPortrait(portrait);
      // The OS rotated for real: hand over to the true landscape viewport.
      if (!portrait) setLandscapeDir(0);
      const rect = measureVisibleRect();
      setVisRect((prev) =>
        prev &&
        prev.left === rect.left &&
        prev.top === rect.top &&
        prev.width === rect.width &&
        prev.height === rect.height
          ? prev
          : rect,
      );
    };
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    // Entering/leaving fullscreen resizes the viewport; re-measure the
    // visible rect explicitly too, in case a browser fires this before
    // (or without) a resize, so the rotated surface refits at once.
    document.addEventListener("fullscreenchange", onResize);
    document.addEventListener("webkitfullscreenchange", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("scroll", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      document.removeEventListener("fullscreenchange", onResize);
      document.removeEventListener("webkitfullscreenchange", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", onResize);
    };
  }, []);
  // Re-measure when landscape toggles: shell header/tab-bar offsets can
  // change with the surface, and the rotated box must match the visible
  // area exactly or its edges slide under the shell bars and get cut off.
  useEffect(() => {
    if (landscape !== 0) setVisRect(measureVisibleRect());
  }, [landscape]);
  const rotated = landscape !== 0 && isPortrait;
  const rootRef = useRef<HTMLDivElement>(null);
  useRotatedDragScroll(rootRef, rotated, landscape);
  const [roomCode, setRoomCode] = useState("");
  const [initialState, setInitialState] = useState<RoomState | null>(null);

  return (
    <div
      ref={rootRef}
      className={rotated ? "fake-landscape" : undefined}
      style={
        rotated
          ? (() => {
              // Fit exactly inside the visible rect (between the shell's
              // header and tab bar), not the raw viewport: 100dvh/100dvw
              // overshoots that area and the overshoot is what was being
              // cut off on the sides.
              const r = visRect ?? measureVisibleRect();
              return {
                position: "fixed" as const,
                top: r.top,
                left: r.left,
                width: r.height,
                height: r.width,
                transformOrigin: "0 0",
                transform:
                  landscape === 1
                    ? `translateX(${r.width}px) rotate(90deg)`
                    : `translateY(${r.height}px) rotate(-90deg)`,
                overflowY: "auto" as const,
                overflowX: "hidden" as const,
                // Native touch panning doesn't follow the rotated axes
                // (the lobby wouldn't scroll and the player was stuck);
                // useRotatedDragScroll handles the gesture instead.
                touchAction: "none" as const,
                overscrollBehavior: "contain" as const,
                background: "var(--bg)",
                zIndex: 40,
              };
            })()
          : undefined
      }
    >
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      {screen === "home" && (
        <Home
          playerId={playerId}
          onEnterRoom={(code, state) => { setRoomCode(code); setInitialState(state); setScreen("room"); }}
          onPractice={() => setScreen("practice")}
        />
      )}
      {screen === "practice" && <Practice onExit={() => setScreen("home")} />}
      {screen === "room" && initialState && (
        <Room
          code={roomCode}
          playerId={playerId}
          initial={initialState}
          onLeave={() => { setScreen("home"); setInitialState(null); }}
        />
      )}
      <FullscreenToast />
    </div>
    </div>
  );
}

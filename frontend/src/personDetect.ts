// 即時人物偵測：用 Google MediaPipe Pose Landmarker（lite 模型）在手機
// 本機辨識鏡頭畫面中的人，判斷準星（畫面中心）是否落在人體或頭部。
// 影像只在手機上處理、不上傳；開火時只把「打中身體／爆頭」結果送伺服器。
//
// 效能取捨：
// - 模型與 WASM 在進入房間大廳／練習準備畫面時就背景預載，開戰時已就緒；
//   之後靠瀏覽器快取，不必每次重下載。
// - 偵測節流到約 11 次/秒（慢手機自動降頻），不跟鏡頭 30fps 與 3D 槍搶資源。
// - GPU delegate 優先，失敗自動退 CPU；整體載入失敗（沒網路、瀏覽器不支援）
//   時 status = "error"，此時開火不會命中（必須偵測到真人才命中，沒有
//   GPS 備援），畫面會提示按「重試偵測」。

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

// 版本釘死，WASM 與 JS 必須同版。模型為官方 lite 版（float16）。
const TASKS_VISION_URL =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";
const WASM_BASE_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";

export type PersonAimZone = "head" | "body";
export type PersonDetectStatus = "off" | "loading" | "ready" | "error";

export interface PersonAim {
  zone: PersonAimZone;
  /** 偵測到這一幀的時間（Date.now()）。 */
  at: number;
  /** 這一幀瞄準結果可信的時間長度；開火時超過就當沒對準。 */
  validMs: number;
}

interface Landmark {
  x: number;
  y: number;
  visibility?: number;
}

interface PoseLandmarkerLike {
  detectForVideo: (
    video: HTMLVideoElement,
    timestampMs: number,
  ) => { landmarks?: Landmark[][] };
}

interface TasksVisionModule {
  FilesetResolver: { forVisionTasks: (basePath: string) => Promise<unknown> };
  PoseLandmarker: {
    createFromOptions: (vision: unknown, options: unknown) => Promise<PoseLandmarkerLike>;
  };
}

let landmarkerPromise: Promise<PoseLandmarkerLike> | null = null;

function loadLandmarker(): Promise<PoseLandmarkerLike> {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const mod = (await import(/* @vite-ignore */ TASKS_VISION_URL)) as TasksVisionModule;
      const vision = await mod.FilesetResolver.forVisionTasks(WASM_BASE_URL);
      const options = (delegate: "GPU" | "CPU") => ({
        baseOptions: { modelAssetPath: MODEL_URL, delegate },
        runningMode: "VIDEO",
        numPoses: 4,
        // 門檻拉高：寧可漏掉遠處小人影，也不要把牆壁、樹影誤判成人
        // ——誤判的框會讓玩家對著空地開槍也命中。
        minPoseDetectionConfidence: 0.6,
        minPosePresenceConfidence: 0.6,
        minTrackingConfidence: 0.55,
        outputSegmentationMasks: false,
      });
      try {
        return await mod.PoseLandmarker.createFromOptions(vision, options("GPU"));
      } catch {
        // 部分手機 WebGL 不支援 GPU delegate，退回 CPU（已節流，不會拖垮畫面）。
        return mod.PoseLandmarker.createFromOptions(vision, options("CPU"));
      }
    })().catch((e: unknown) => {
      // 失敗不要把 rejected promise 留著，按「重試」或下次進房間能再載。
      landmarkerPromise = null;
      throw e;
    });
  }
  return landmarkerPromise;
}

/** 在大廳／練習準備畫面背景預載模型，開戰時直接可用。失敗靜默，戰鬥畫面會再提示。 */
export function preloadPersonDetector(): void {
  void loadLandmarker().catch(() => {});
}

// ---------- 骨架點 -> 人體框 + 頭部區（影格像素座標） ----------
interface PersonBox {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  headCx: number;
  headCy: number;
  headR: number;
  aim: PersonAimZone | null;
}

const NOSE = 0;
const EAR_L = 7;
const EAR_R = 8;
const SHOULDER_L = 11;
const SHOULDER_R = 12;
const HIP_L = 23;
const HIP_R = 24;
// 用來圍出人體範圍的核心點（不含手腕／腳踝，避免手腳伸展把框撐太大）。
const CORE_POINTS = [NOSE, EAR_L, EAR_R, SHOULDER_L, SHOULDER_R, 13, 14, HIP_L, HIP_R, 25, 26];

function personBox(landmarks: Landmark[], frameW: number, frameH: number): PersonBox | null {
  const px = (i: number): { x: number; y: number } | null => {
    const lm = landmarks[i];
    if (!lm || (lm.visibility !== undefined && lm.visibility < 0.5)) return null;
    return { x: lm.x * frameW, y: lm.y * frameH };
  };
  const core = CORE_POINTS.map(px).filter((p): p is { x: number; y: number } => p !== null);
  const shoulderL = px(SHOULDER_L);
  const shoulderR = px(SHOULDER_R);
  const hipL = px(HIP_L);
  const hipR = px(HIP_R);
  // 至少要看到肩膀（雙肩，或單肩＋頭部點）才算人：只有零星骨架點的
  // 多半是背景誤判，不畫框、也不能被打中。躲在掩體後只露出上半身的
  // 人仍有肩膀＋頭，不受影響。
  const headSeen = px(NOSE) !== null || px(EAR_L) !== null || px(EAR_R) !== null;
  const shouldersSeen = (shoulderL !== null && shoulderR !== null) || ((shoulderL ?? shoulderR) !== null && headSeen);
  if (core.length < 4 || !shouldersSeen) return null;

  const dist = (a: { x: number; y: number } | null, b: { x: number; y: number } | null) =>
    a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  const shoulderW = dist(shoulderL, shoulderR);
  const hipW = dist(hipL, hipR);
  const torsoW = Math.max(shoulderW, hipW * 1.3, frameW * 0.025);

  // 頭部中心：鼻子優先，其次雙耳中點，再不行用肩膀中點往上推。
  const nose = px(NOSE);
  const earL = px(EAR_L);
  const earR = px(EAR_R);
  const shoulderMid =
    shoulderL && shoulderR
      ? { x: (shoulderL.x + shoulderR.x) / 2, y: (shoulderL.y + shoulderR.y) / 2 }
      : (shoulderL ?? shoulderR);
  const headCenter =
    nose ??
    (earL && earR
      ? { x: (earL.x + earR.x) / 2, y: (earL.y + earR.y) / 2 }
      : shoulderMid
        ? { x: shoulderMid.x, y: shoulderMid.y - torsoW * 0.55 }
        : null);
  if (!headCenter) return null;
  const earDist = dist(earL, earR);
  const headR = Math.min(
    frameH * 0.16,
    Math.max(earDist * 1.15, torsoW * 0.34, frameH * 0.035),
  );

  const xs = core.map((p) => p.x);
  const ys = core.map((p) => p.y);
  const torsoCx = shoulderMid?.x ?? (Math.min(...xs) + Math.max(...xs)) / 2;
  // 身體半寬以軀幹為準，手臂張開不該讓旁邊的空地也算命中。
  const halfW = Math.min(
    Math.max(torsoW * 0.85, frameW * 0.02),
    Math.max((Math.max(...xs) - Math.min(...xs)) / 2, torsoW * 0.85),
  );
  const box: PersonBox = {
    x0: torsoCx - halfW,
    x1: torsoCx + halfW,
    y0: Math.min(headCenter.y - headR * 1.35, Math.min(...ys)),
    y1: Math.max(...ys) + torsoW * 0.22,
    headCx: headCenter.x,
    headCy: headCenter.y,
    headR,
    aim: null,
  };
  // 太小的人影多半是遠處誤判（樹影、牆面紋理）；框高至少約畫面 10%
  // 才算真人，太遠的人要靠近一點才打得到。
  if (box.y1 - box.y0 < frameH * 0.1) return null;

  // 準星就是影格中心（object-cover 與縮放都以中心為基準，中心永遠對中心）。
  const aimX = frameW / 2;
  const aimY = frameH / 2;
  const headDx = (aimX - box.headCx) / box.headR;
  const headDy = (aimY - box.headCy) / (box.headR * 1.3);
  if (headDx * headDx + headDy * headDy <= 1) box.aim = "head";
  else if (aimX >= box.x0 && aimX <= box.x1 && aimY >= box.y0 && aimY <= box.y1) box.aim = "body";
  return box;
}

// ---------- 把影格座標畫到覆蓋 canvas（處理 object-cover 裁切、
// 鏡頭旋轉修正與瞄準縮放；直接讀 video 的實際 transform，不猜版面） ----------
function drawBoxes(
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement,
  boxes: PersonBox[],
): void {
  const parent = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  if (!parent || !ctx) return;
  const w = parent.clientWidth;
  const h = parent.clientHeight;
  if (w === 0 || h === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (boxes.length === 0 || video.videoWidth === 0) return;

  const ew = video.clientWidth;
  const eh = video.clientHeight;
  if (ew === 0 || eh === 0) return;
  const cover = Math.max(ew / video.videoWidth, eh / video.videoHeight);
  const ox = (ew - video.videoWidth * cover) / 2;
  const oy = (eh - video.videoHeight * cover) / 2;
  // video 的 CSS transform（旋轉/縮放/平移）以元素中心為原點。
  let [a, b, c, d, e, f] = [1, 0, 0, 1, 0, 0];
  const transform = getComputedStyle(video).transform;
  const match = /matrix\(([^)]+)\)/.exec(transform);
  if (match?.[1]) {
    const parts = match[1].split(",").map((s) => Number(s.trim()));
    if (parts.length === 6 && parts.every((n) => Number.isFinite(n))) {
      [a, b, c, d, e, f] = parts as [number, number, number, number, number, number];
    }
  }
  const originX = ew / 2;
  const originY = eh / 2;
  const toScreen = (frameX: number, frameY: number) => {
    const relX = ox + frameX * cover - originX;
    const relY = oy + frameY * cover - originY;
    return {
      x: video.offsetLeft + originX + a * relX + c * relY + e,
      y: video.offsetTop + originY + b * relX + d * relY + f,
    };
  };

  for (const box of boxes) {
    const corners = [
      toScreen(box.x0, box.y0),
      toScreen(box.x1, box.y0),
      toScreen(box.x1, box.y1),
      toScreen(box.x0, box.y1),
    ];
    const minX = Math.min(...corners.map((p) => p.x));
    const maxX = Math.max(...corners.map((p) => p.x));
    const minY = Math.min(...corners.map((p) => p.y));
    const maxY = Math.max(...corners.map((p) => p.y));
    const color = box.aim === "head" ? "#ef4444" : box.aim === "body" ? "#f59e0b" : "#38bdf8";
    ctx.strokeStyle = color;
    ctx.lineWidth = box.aim ? 3.5 : 2.5;
    ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
    // 頭部區畫圈，讓玩家知道準星要對哪裡才爆頭。
    const head = toScreen(box.headCx, box.headCy);
    const headEdge = toScreen(box.headCx + box.headR, box.headCy);
    const headScreenR = Math.max(6, Math.hypot(headEdge.x - head.x, headEdge.y - head.y));
    ctx.beginPath();
    ctx.arc(head.x, head.y, headScreenR, 0, Math.PI * 2);
    ctx.stroke();
    const label = box.aim === "head" ? "爆頭區" : box.aim === "body" ? "鎖定人體" : "人物";
    ctx.font = "bold 13px system-ui, sans-serif";
    const labelW = ctx.measureText(label).width + 12;
    ctx.fillStyle = color;
    ctx.fillRect(minX, Math.max(0, minY - 22), labelW, 20);
    ctx.fillStyle = "#0b0f14";
    ctx.fillText(label, minX + 6, Math.max(0, minY - 22) + 15);
  }
}

export function usePersonDetection(
  enabled: boolean,
  videoRef: RefObject<HTMLVideoElement | null>,
) {
  const [status, setStatus] = useState<PersonDetectStatus>("off");
  const [peopleCount, setPeopleCount] = useState(0);
  const [aimZone, setAimZone] = useState<PersonAimZone | null>(null);
  const aimRef = useRef<PersonAim | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [retrySeq, setRetrySeq] = useState(0);
  const retry = useCallback(() => {
    landmarkerPromise = null;
    setRetrySeq((s) => s + 1);
  }, []);

  useEffect(() => {
    if (!enabled) {
      aimRef.current = null;
      setAimZone(null);
      setPeopleCount(0);
      const canvas = canvasRef.current;
      canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    setStatus("loading");

    const clearAim = () => {
      aimRef.current = null;
      setAimZone((z) => (z === null ? z : null));
      setPeopleCount((n) => (n === 0 ? n : 0));
      const canvas = canvasRef.current;
      const video = videoRef.current;
      if (canvas && video) drawBoxes(canvas, video, []);
    };

    loadLandmarker()
      .then((landmarker) => {
        if (cancelled) return;
        setStatus("ready");
        // 瞄準連續確認：準星要在真人框內連續兩幀才算鎖定，單幀閃現的
        // 誤判（樹影晃動等）開槍不會命中。代價是鎖定慢約 0.1 秒。
        let aimStreakZone: PersonAimZone | null = null;
        let aimStreak = 0;
        const tick = () => {
          if (cancelled) return;
          const startedAt = performance.now();
          const video = videoRef.current;
          if (
            video &&
            video.readyState >= 2 &&
            video.videoWidth > 0 &&
            !document.hidden
          ) {
            try {
              const result = landmarker.detectForVideo(video, startedAt);
              const boxes = (result.landmarks ?? [])
                .map((lm) => personBox(lm, video.videoWidth, video.videoHeight))
                .filter((b): b is PersonBox => b !== null);
              // 準星同時落在多人身上時，頭部優先，其次框最小（最精準對準）的人。
              const aimed = boxes
                .filter((b) => b.aim !== null)
                .sort((p, q) =>
                  p.aim === q.aim
                    ? (p.x1 - p.x0) * (p.y1 - p.y0) - (q.x1 - q.x0) * (q.y1 - q.y0)
                    : p.aim === "head"
                      ? -1
                      : 1,
                )[0];
              const detectMs = performance.now() - startedAt;
              // 慢手機自動降頻：偵測本身越久，間隔拉越長，畫面不被拖住。
              const periodMs = Math.min(240, Math.max(90, detectMs * 1.8));
              const rawZone = aimed?.aim ?? null;
              if (rawZone !== null && rawZone === aimStreakZone) aimStreak += 1;
              else {
                aimStreakZone = rawZone;
                aimStreak = rawZone === null ? 0 : 1;
              }
              const confirmedZone = aimStreak >= 2 ? rawZone : null;
              // 框的顏色也跟著確認結果走：只有已確認鎖定的那個人變橘／紅，
              // 未確認的框維持藍色，不誤導開火。
              for (const b of boxes) b.aim = b === aimed ? confirmedZone : null;
              aimRef.current = confirmedZone
                ? { zone: confirmedZone, at: Date.now(), validMs: Math.max(280, periodMs * 1.6) }
                : null;
              setAimZone((z) => (z === confirmedZone ? z : confirmedZone));
              setPeopleCount((n) => (n === boxes.length ? n : boxes.length));
              const canvas = canvasRef.current;
              if (canvas) drawBoxes(canvas, video, boxes);
              timer = setTimeout(tick, Math.max(30, periodMs - detectMs));
              return;
            } catch (err) {
              // 單幀偵測失敗（鏡頭切換中）不該讓整個功能死掉，下一幀再試。
              console.warn("person detection frame failed", err);
            }
          } else {
            clearAim();
          }
          timer = setTimeout(tick, 160);
        };
        tick();
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        console.warn("person detection unavailable; shots cannot hit until it loads", err);
        setStatus("error");
        clearAim();
      });

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      aimRef.current = null;
    };
  }, [enabled, videoRef, retrySeq]);

  return { status, peopleCount, aimZone, aimRef, canvasRef, retry };
}

/** 開火當下準星是否對著人（偵測結果還夠新才算）。 */
export function currentAim(aimRef: RefObject<PersonAim | null>): PersonAimZone | null {
  const aim = aimRef.current;
  if (!aim || Date.now() - aim.at > aim.validMs) return null;
  return aim.zone;
}

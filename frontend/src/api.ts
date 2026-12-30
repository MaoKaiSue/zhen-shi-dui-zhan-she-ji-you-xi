// 獨立部署版的伺服器呼叫：把動作 POST 到 Render 伺服器的 /actions。
// 伺服器網址來自 config.js（window.GAME_SERVER_URL），部署後改那一行即可；
// 也可用 ?server=https://... 暫時覆寫，方便測試。

declare global {
  interface Window {
    GAME_SERVER_URL?: string;
  }
}

function serverBase(): string {
  const fromQuery = new URLSearchParams(window.location.search).get("server");
  const raw = (fromQuery || window.GAME_SERVER_URL || "").trim();
  return raw.replace(/\/+$/, "");
}

export type Team = "blue" | "orange";

export interface RoomState {
  serverNow: number;
  room: {
    code: string;
    name: string;
    durationSec: number;
    status: "lobby" | "countdown" | "playing" | "finished";
    startsAt: number | null;
    endsAt: number | null;
    winner: "blue" | "orange" | "draw" | null;
  };
  players: {
    pubId: string;
    name: string;
    team: Team;
    weaponId: string;
    ready: boolean;
    hp: number;
    alive: boolean;
    kills: number;
    deaths: number;
    headshots: number;
    isHost: boolean;
    hasPosition: boolean;
    voiceOn: boolean;
  }[];
  events: { id: number; kind: string; text: string; createdAt: number }[];
  shots: {
    id: number;
    weaponId: string;
    team: Team;
    distanceM: number | null;
    bearingDeg: number | null;
    createdAt: number;
  }[];
  mePubId: string;
}

interface FireResult {
  result: "hit" | "headshot" | "kill" | "miss" | "friendly" | "noPosition" | "tooFast" | "notPlaying" | "dead";
  damage: number;
  targetName: string | null;
  distanceM: number | null;
}

interface VoicePollResult {
  signals: { id: number; fromPubId: string; kind: string; payload: string }[];
  peers: { pubId: string; name: string; voiceOn: boolean }[];
  chunks: { id: number; fromPubId: string; seq: number; data: string; createdAt: number }[];
  chunkCursor: number;
}

export interface Api {
  createRoom(args: {
    roomName: string;
    password: string;
    durationMin: number;
    playerName: string;
    team: Team;
    playerId: string;
  }): Promise<RoomState>;
  joinRoom(args: {
    code: string;
    password: string;
    playerName: string;
    team: Team | "auto";
    playerId: string;
  }): Promise<RoomState>;
  getState(args: { code: string; playerId: string }): Promise<RoomState>;
  updatePlayer(args: {
    code: string;
    playerId: string;
    weaponId?: string;
    team?: Team;
    ready?: boolean;
  }): Promise<RoomState>;
  updatePosition(args: {
    code: string;
    playerId: string;
    lat: number | null;
    lng: number | null;
    heading: number | null;
  }): Promise<{ ok: boolean }>;
  fire(args: {
    code: string;
    playerId: string;
    lat: number | null;
    lng: number | null;
    heading: number | null;
    // 手機本機人物偵測：準星對著頭部/身體時才送，伺服器直接判定命中。
    detected?: "head" | "body";
  }): Promise<FireResult>;
  reportHit(args: {
    code: string;
    playerId: string;
    zone: "body" | "head";
  }): Promise<{ hp: number; alive: boolean; attackerName: string | null; damage: number }>;
  leaveRoom(args: { code: string; playerId: string }): Promise<{ ok: boolean }>;
  voiceSet(args: { code: string; playerId: string; on: boolean }): Promise<{ ok: boolean }>;
  voiceSignal(args: {
    code: string;
    playerId: string;
    toPubId: string;
    kind: "offer" | "answer" | "ice" | "bye";
    payload: string;
  }): Promise<{ ok: boolean }>;
  voicePoll(args: { code: string; playerId: string; afterChunkId?: number }): Promise<VoicePollResult>;
  voiceChunk(args: {
    code: string;
    playerId: string;
    seq: number;
    data: string;
  }): Promise<{ ok: boolean; id: number }>;
  restartRoom(args: { code: string; playerId: string }): Promise<RoomState>;
}

export type ApiResponse<TApi, K extends keyof TApi> = TApi[K] extends (
  ...args: never[]
) => Promise<infer R>
  ? R
  : never;

// 建房/加入要等 Render 免費版冷啟動（約 1 分鐘），給長一點的逾時；
// 其他動作（輪詢、開火、語音）逾時短一點，失敗就等下一次輪詢。
const LONG_WAIT = new Set(["createRoom", "joinRoom"]);

async function call(action: string, args: unknown): Promise<unknown> {
  const base = serverBase();
  if (!base) {
    throw new Error("尚未設定伺服器網址，請先在 config.js 填入 Render 伺服器網址");
  }
  const controller = new AbortController();
  const timeoutMs = LONG_WAIT.has(action) ? 120_000 : 20_000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(`${base}/actions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, args }),
      signal: controller.signal,
    });
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") {
      throw new Error("連線逾時，伺服器可能還在喚醒中，請再按一次");
    }
    throw new Error("連不上遊戲伺服器，請檢查網路後再試一次");
  } finally {
    clearTimeout(timer);
  }
  const data: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const msg =
      data && typeof data === "object" && "error" in data && typeof data.error === "string"
        ? data.error
        : "伺服器忙碌中，請稍後再試";
    throw new Error(msg);
  }
  return data;
}

export const api = new Proxy({} as Api, {
  get(_target, prop) {
    if (typeof prop !== "string") return undefined;
    return (args: unknown) => call(prop, args);
  },
});

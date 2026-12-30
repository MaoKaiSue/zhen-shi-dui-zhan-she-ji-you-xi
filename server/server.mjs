// 真實對戰射擊遊戲 — Render 免費版伺服器（零依賴，Node >= 18）
//
// 這支程式把 Muse 空間版 server/src/actions.ts 的遊戲邏輯原樣移植成
// 一支獨立的 HTTP 伺服器：房間、隊伍、選槍、開火命中判定、同隊語音
// 信令（WebRTC）與語音中繼（行動數據穿透不了時走這裡）。
//
// 資料放在記憶體裡：Render 免費版閒置 15 分鐘會睡著，睡著時房間會
// 消失——這是刻意的取捨（房間本來就是約好時間開打的臨時局，不需要
// 永久保存）。遊戲進行中前端每 1.2 秒輪詢一次，伺服器不會睡著。
//
// 前端（GitHub Pages）用 POST /actions 呼叫，格式 { action, args }，
// 回傳就是該動作的結果 JSON；錯誤回 { error: "中文訊息" }。

import { createServer } from "node:http";
import { createHash, randomInt } from "node:crypto";

// ---------- 武器表（與空間版 server/src/weapons.ts 相同數值） ----------
const WEAPONS = [
  { id: "glock18", name: "Glock-18", damage: 16, intervalMs: 180, rangeM: 35, coneDeg: 7, headConeDeg: 1.6 },
  { id: "usps", name: "USP-S", damage: 22, intervalMs: 260, rangeM: 40, coneDeg: 6, headConeDeg: 1.5 },
  { id: "p250", name: "P250", damage: 26, intervalMs: 300, rangeM: 38, coneDeg: 6, headConeDeg: 1.5 },
  { id: "fiveseven", name: "Five-SeveN", damage: 24, intervalMs: 220, rangeM: 42, coneDeg: 5.5, headConeDeg: 1.4 },
  { id: "deagle", name: "Desert Eagle", damage: 53, intervalMs: 550, rangeM: 50, coneDeg: 4.5, headConeDeg: 1.2 },
  { id: "galil", name: "Galil AR", damage: 24, intervalMs: 150, rangeM: 60, coneDeg: 5.5, headConeDeg: 1.3 },
  { id: "famas", name: "FAMAS", damage: 26, intervalMs: 140, rangeM: 62, coneDeg: 5.5, headConeDeg: 1.3 },
  { id: "ak47", name: "AK-47", damage: 36, intervalMs: 160, rangeM: 70, coneDeg: 5, headConeDeg: 1.2 },
  { id: "m4a1", name: "M4A1-S", damage: 33, intervalMs: 145, rangeM: 70, coneDeg: 4.5, headConeDeg: 1.1 },
  { id: "awp", name: "AWP", damage: 90, intervalMs: 1500, rangeM: 120, coneDeg: 2.5, headConeDeg: 0.8 },
  { id: "m249", name: "M249", damage: 18, intervalMs: 110, rangeM: 55, coneDeg: 7, headConeDeg: 1.8 },
  { id: "negev", name: "Negev", damage: 16, intervalMs: 90, rangeM: 50, coneDeg: 8, headConeDeg: 2.0 },
  { id: "rpk", name: "RPK-74", damage: 21, intervalMs: 130, rangeM: 65, coneDeg: 6, headConeDeg: 1.5 },
  { id: "pkm", name: "PKM", damage: 26, intervalMs: 150, rangeM: 75, coneDeg: 5.5, headConeDeg: 1.4 },
  { id: "mg42", name: "MG42", damage: 20, intervalMs: 80, rangeM: 60, coneDeg: 8.5, headConeDeg: 2.0 },
];
const weaponById = (id) => WEAPONS.find((w) => w.id === id) ?? WEAPONS[0];

const MAX_PLAYERS = 16;
const MAX_TEAM = 8;
const COUNTDOWN_MS = 5000;
const MAX_ROOMS = 500;

// ---------- 記憶體資料 ----------
/** @type {Map<string, object>} code -> room */
const rooms = new Map();
/** @type {Map<string, string>} playerId -> room code（一支手機同時只在一間房） */
const playerRoom = new Map();
let eventSeq = 0;
let signalSeq = 0;
let chunkSeq = 0;

const sha = (s) => createHash("sha256").update(s).digest("hex");
const pubId = (playerId) => sha("pub:" + playerId).slice(0, 24);

function makeCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += alphabet[randomInt(alphabet.length)];
  return code;
}

function distanceM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function bearingDeg(lat1, lng1, lat2, lng2) {
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function angleDiff(a, b) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

// ---------- 輸入驗證（對應空間版的 zod 限制） ----------
function fail(msg) {
  const e = new Error(msg);
  e.status = 400;
  throw e;
}
function reqString(v, { min = 0, max = 1000, trim = false, msg } = {}) {
  if (typeof v !== "string") fail(msg ?? "輸入格式錯誤，請重新整理再試");
  const s = trim ? v.trim() : v;
  if (s.length < min || s.length > max) fail(msg ?? "輸入長度不正確");
  return s;
}
const nameField = (v) => reqString(v, { min: 1, max: 16, trim: true, msg: "請輸入名字（最多 16 字）" });
const codeField = (v) => reqString(v, { min: 4, max: 10, trim: true, msg: "請輸入房間代碼" }).toUpperCase();
const playerIdField = (v) => reqString(v, { min: 8, max: 64, msg: "玩家身分遺失，請重新整理頁面" });
function optNumber(v, min, max) {
  if (v === null || v === undefined) return null;
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max) fail("定位資料格式錯誤");
  return v;
}
function teamField(v, allowAuto = false) {
  if (v === "blue" || v === "orange" || (allowAuto && v === "auto")) return v;
  fail("請選擇隊伍");
}

// ---------- 房間核心邏輯（與空間版 actions.ts 相同規則） ----------
function loadRoom(code) {
  const room = rooms.get(code);
  if (!room) fail("找不到這個房間，請確認房間代碼");
  return room;
}
function playersOf(room) {
  return [...room.players.values()].sort((a, b) => a.joinedAt - b.joinedAt);
}
function requirePlayer(room, playerId) {
  const me = room.players.get(playerId);
  if (!me) fail("你不在這個房間裡，請重新加入");
  return me;
}
function addEvent(room, kind, text) {
  room.events.push({ id: ++eventSeq, kind, text, createdAt: Date.now() });
  if (room.events.length > 300) room.events.splice(0, room.events.length - 300);
}
const aliveCount = (players, team) => players.filter((p) => p.team === team && p.alive === 1).length;

// 惰性狀態機：countdown -> playing -> finished，每次讀寫時評估。
function advanceState(room) {
  const now = Date.now();
  if (room.status === "countdown" && room.startsAt && now >= room.startsAt) {
    room.status = "playing";
    room.endsAt = room.startsAt + room.durationSec * 1000;
    addEvent(room, "system", "戰鬥開始！");
  }
  if (room.status === "playing") {
    const players = playersOf(room);
    const blueAlive = aliveCount(players, "blue");
    const orangeAlive = aliveCount(players, "orange");
    const blueTotal = players.filter((p) => p.team === "blue").length;
    const orangeTotal = players.filter((p) => p.team === "orange").length;
    const eliminated = (blueTotal > 0 && blueAlive === 0) || (orangeTotal > 0 && orangeAlive === 0);
    const timeUp = room.endsAt !== null && now >= room.endsAt;
    if (eliminated || timeUp) {
      room.status = "finished";
      room.winner = blueAlive === orangeAlive ? "draw" : blueAlive > orangeAlive ? "blue" : "orange";
      addEvent(
        room,
        "system",
        room.winner === "draw" ? "時間到，雙方平手！" : `${room.winner === "blue" ? "藍隊" : "橘隊"}獲勝！`,
      );
    }
  }
  return room;
}

function maybeStartCountdown(room) {
  if (room.status !== "lobby") return room;
  const players = playersOf(room);
  const blue = players.filter((p) => p.team === "blue").length;
  const orange = players.filter((p) => p.team === "orange").length;
  if (players.length >= 2 && blue >= 1 && orange >= 1 && players.every((p) => p.ready === 1)) {
    room.status = "countdown";
    room.startsAt = Date.now() + COUNTDOWN_MS;
    room.endsAt = null;
    room.winner = null;
    addEvent(room, "system", "全員就緒，倒數 5 秒開始！");
  }
  return room;
}

function buildState(roomIn, meId) {
  const room = advanceState(roomIn);
  const players = playersOf(room);
  const me = room.players.get(meId);
  const now = Date.now();
  const shots = room.events
    .filter((e) => e.kind === "shot" && e.createdAt > now - 4000 && e.text !== meId)
    .slice(-40)
    .map((e) => {
      const shooter = room.players.get(e.text);
      if (!shooter) return null;
      const bothPos =
        me?.lat != null && me?.lng != null &&
        shooter.lat != null && shooter.lng != null &&
        shooter.posAt !== null && now - shooter.posAt < 20000;
      return {
        id: e.id,
        weaponId: shooter.weaponId,
        team: shooter.team,
        distanceM: bothPos ? Math.round(distanceM(me.lat, me.lng, shooter.lat, shooter.lng)) : null,
        bearingDeg: bothPos ? Math.round(bearingDeg(me.lat, me.lng, shooter.lat, shooter.lng)) : null,
        createdAt: e.createdAt,
      };
    })
    .filter(Boolean);
  return {
    serverNow: now,
    room: {
      code: room.code,
      name: room.name,
      durationSec: room.durationSec,
      status: room.status,
      startsAt: room.startsAt,
      endsAt: room.endsAt,
      winner: room.winner,
    },
    players: players.map((p) => ({
      pubId: pubId(p.id),
      name: p.name,
      team: p.team,
      weaponId: p.weaponId,
      ready: p.ready === 1,
      // 只有自己的血量看得到；別人的在伺服器端就遮住。
      hp: p.id === meId ? p.hp : p.alive === 1 ? 100 : 0,
      alive: p.alive === 1,
      kills: p.kills,
      deaths: p.deaths,
      headshots: p.headshots,
      isHost: room.hostPlayerId === p.id,
      hasPosition: p.lat !== null && p.posAt !== null && now - p.posAt < 20000,
      // 語音狀態只分享給同隊。
      voiceOn:
        p.voiceOn === 1 && p.voiceAt !== null && now - p.voiceAt < 20000 &&
        me !== undefined && p.team === me.team,
    })),
    events: room.events
      .filter((e) => e.kind !== "shot")
      .slice(-12)
      .map((e) => ({ id: e.id, kind: e.kind, text: e.text, createdAt: e.createdAt })),
    shots,
    mePubId: pubId(meId),
  };
}

function applyDamage(room, shooter, target, damage, headshot) {
  const hpLeft = headshot ? 0 : Math.max(0, target.hp - damage);
  const killed = hpLeft <= 0;
  target.hp = hpLeft;
  target.alive = killed ? 0 : 1;
  if (killed) target.deaths += 1;
  if (shooter && killed) {
    shooter.kills += 1;
    if (headshot) shooter.headshots += 1;
  }
  const weaponName = shooter ? weaponById(shooter.weaponId).name : "不明火力";
  if (killed) {
    addEvent(
      room,
      "kill",
      headshot
        ? `${shooter?.name ?? "有人"} 用 ${weaponName} 爆頭擊倒 ${target.name}！`
        : `${shooter?.name ?? "有人"} 用 ${weaponName} 擊倒 ${target.name}`,
    );
  }
  return { killed, hpLeft };
}

function newPlayer(id, name, team) {
  return {
    id, name, team,
    weaponId: "glock18", ready: 0, hp: 100, alive: 1,
    kills: 0, deaths: 0, headshots: 0,
    lat: null, lng: null, heading: null, posAt: null,
    lastShotAt: 0, joinedAt: Date.now(),
    voiceOn: 0, voiceAt: null,
  };
}

// 把玩家從房間完全移除：語音資料、房主交接、倒數重置、空房刪除。
function detachPlayerFromRoom(room, me) {
  room.players.delete(me.id);
  if (playerRoom.get(me.id) === room.code) playerRoom.delete(me.id);
  room.voiceSignals = room.voiceSignals.filter((s) => s.fromPlayerId !== me.id && s.toPlayerId !== me.id);
  room.voiceChunks = room.voiceChunks.filter((c) => c.fromPlayerId !== me.id);
  const rest = playersOf(room);
  if (rest.length === 0) {
    rooms.delete(room.code);
    return;
  }
  if (room.hostPlayerId === me.id && rest[0]) room.hostPlayerId = rest[0].id;
  if (room.status === "countdown") {
    room.status = "lobby";
    room.startsAt = null;
    for (const p of rest) p.ready = 0;
  }
  addEvent(room, "system", `${me.name} 離開了房間`);
  advanceState(room);
}

// 這支手機若還留在舊房間（沒按離開就關掉），建/加入新房前先自動離開。
function detachPlayerEverywhere(playerId) {
  const code = playerRoom.get(playerId);
  if (!code) return;
  const room = rooms.get(code);
  const me = room?.players.get(playerId);
  if (!room || !me) {
    playerRoom.delete(playerId);
    return;
  }
  detachPlayerFromRoom(room, me);
}

function sweepOldRooms() {
  const cutoff = Date.now() - 24 * 3600 * 1000;
  for (const room of [...rooms.values()]) {
    if (room.createdAt < cutoff) {
      for (const p of room.players.values()) {
        if (playerRoom.get(p.id) === room.code) playerRoom.delete(p.id);
      }
      rooms.delete(room.code);
    }
  }
}
setInterval(sweepOldRooms, 3600 * 1000).unref();

// ---------- 動作（與空間版同名、同參數、同回傳） ----------
const actions = {
  createRoom(args) {
    const roomName = reqString(args.roomName, { min: 1, max: 24, trim: true, msg: "請輸入房間名稱（最多 24 字）" });
    const password = reqString(args.password, { min: 4, max: 20, msg: "密碼至少 4 個字、最多 20 個字" });
    const durationMin = args.durationMin;
    if (!Number.isInteger(durationMin) || durationMin < 1 || durationMin > 10) fail("遊戲時間請選 1 到 10 分鐘");
    const playerName = nameField(args.playerName);
    const team = teamField(args.team);
    const playerId = playerIdField(args.playerId);
    sweepOldRooms();
    if (rooms.size >= MAX_ROOMS) fail("伺服器房間已滿，請稍後再試");
    let room = null;
    for (let attempt = 0; attempt < 8 && !room; attempt++) {
      const code = makeCode();
      if (rooms.has(code)) continue;
      room = {
        code,
        name: roomName,
        passwordHash: sha(code + ":" + password),
        hostPlayerId: playerId,
        durationSec: durationMin * 60,
        status: "lobby",
        startsAt: null,
        endsAt: null,
        winner: null,
        createdAt: Date.now(),
        players: new Map(),
        events: [],
        voiceSignals: [],
        voiceChunks: [],
      };
      rooms.set(code, room);
    }
    if (!room) fail("建立房間失敗，請再試一次");
    detachPlayerEverywhere(playerId);
    room.players.set(playerId, newPlayer(playerId, playerName, team));
    playerRoom.set(playerId, room.code);
    addEvent(room, "system", `${playerName} 建立了房間`);
    return buildState(room, playerId);
  },

  joinRoom(args) {
    const code = codeField(args.code);
    const password = reqString(args.password, { min: 1, max: 20, msg: "請輸入房間密碼" });
    const playerName = nameField(args.playerName);
    const teamArg = teamField(args.team, true);
    const playerId = playerIdField(args.playerId);
    const room = advanceState(loadRoom(code));
    if (room.passwordHash !== sha(room.code + ":" + password)) fail("房間密碼錯誤");
    if (room.players.has(playerId)) return buildState(room, playerId);
    if (room.status !== "lobby") fail("遊戲已經開始，等下一局再加入");
    const players = playersOf(room);
    if (players.length >= MAX_PLAYERS) fail("房間已滿（最多 16 人）");
    const blue = players.filter((p) => p.team === "blue").length;
    const orange = players.filter((p) => p.team === "orange").length;
    const team = teamArg === "auto" ? (blue <= orange ? "blue" : "orange") : teamArg;
    if ((team === "blue" ? blue : orange) >= MAX_TEAM) {
      fail(`${team === "blue" ? "藍隊" : "橘隊"}已滿（每隊最多 8 人），請換一隊`);
    }
    detachPlayerEverywhere(playerId);
    room.players.set(playerId, newPlayer(playerId, playerName, team));
    playerRoom.set(playerId, room.code);
    addEvent(room, "system", `${playerName} 加入${team === "blue" ? "藍隊" : "橘隊"}`);
    return buildState(room, playerId);
  },

  getState(args) {
    const room = loadRoom(codeField(args.code));
    const playerId = playerIdField(args.playerId);
    requirePlayer(room, playerId);
    return buildState(room, playerId);
  },

  updatePlayer(args) {
    const room = advanceState(loadRoom(codeField(args.code)));
    const playerId = playerIdField(args.playerId);
    const me = requirePlayer(room, playerId);
    if (room.status !== "lobby") fail("遊戲進行中不能更改裝備");
    if (args.weaponId !== undefined) {
      me.weaponId = weaponById(reqString(args.weaponId, { max: 32 })).id;
    }
    if (args.team !== undefined) {
      const team = teamField(args.team);
      if (team !== me.team) {
        const count = playersOf(room).filter((p) => p.team === team).length;
        if (count >= MAX_TEAM) fail("那一隊已滿（每隊最多 8 人）");
        me.team = team;
        me.ready = 0;
      }
    }
    if (args.ready !== undefined) {
      if (typeof args.ready !== "boolean") fail("輸入格式錯誤");
      me.ready = args.ready ? 1 : 0;
    }
    maybeStartCountdown(room);
    return buildState(room, playerId);
  },

  updatePosition(args) {
    const room = loadRoom(codeField(args.code));
    const me = requirePlayer(room, playerIdField(args.playerId));
    me.lat = optNumber(args.lat, -90, 90);
    me.lng = optNumber(args.lng, -180, 180);
    me.heading = optNumber(args.heading, 0, 360);
    me.posAt = Date.now();
    return { ok: true };
  },

  fire(args) {
    const room = advanceState(loadRoom(codeField(args.code)));
    const me = requirePlayer(room, playerIdField(args.playerId));
    const miss = { damage: 0, targetName: null, distanceM: null };
    if (room.status !== "playing") return { result: "notPlaying", ...miss };
    if (me.alive !== 1) return { result: "dead", ...miss };
    const weapon = weaponById(me.weaponId);
    const now = Date.now();
    if (now - me.lastShotAt < weapon.intervalMs) return { result: "tooFast", ...miss };
    const lat = optNumber(args.lat, -90, 90) ?? me.lat;
    const lng = optNumber(args.lng, -180, 180) ?? me.lng;
    const heading = optNumber(args.heading, 0, 360) ?? me.heading;
    me.lastShotAt = now;
    me.lat = lat;
    me.lng = lng;
    me.heading = heading;
    me.posAt = now;
    // 記錄這一槍：讓中彈申報能歸因、其他手機能聽到遠處槍聲。
    room.events = room.events.filter((e) => e.kind !== "shot" || e.createdAt >= now - 10000);
    addEvent(room, "shot", me.id);
    // 人物偵測命中：手機本機偵測到準星對著畫面裡的人（detected=head/body），
    // 這一槍一定打中扣血。GPS＋羅盤只用來分辨打中哪一位敵人，並避免把
    // 明顯對準的隊友當敵人打。沒有定位時，剩一位敵人就是他，多人取第一位。
    if (args.detected === "head" || args.detected === "body") {
      const players = playersOf(room);
      const enemies = players.filter((p) => p.team !== me.team && p.alive === 1);
      if (enemies.length === 0) return { result: "miss", ...miss };
      let bestEnemy = null;
      let bestTeammate = null;
      if (lat !== null && lng !== null && heading !== null) {
        for (const p of players) {
          if (p.id === me.id || p.alive !== 1) continue;
          if (p.lat === null || p.lng === null || p.posAt === null) continue;
          if (now - p.posAt > 20000) continue;
          const dist = distanceM(lat, lng, p.lat, p.lng);
          if (dist < 1) continue;
          const diff = angleDiff(heading, bearingDeg(lat, lng, p.lat, p.lng));
          if (p.team !== me.team) {
            if (!bestEnemy || diff < bestEnemy.diff) bestEnemy = { target: p, diff, dist };
          } else if (!bestTeammate || diff < bestTeammate.diff) {
            bestTeammate = { target: p, diff, dist };
          }
        }
      }
      if (
        bestTeammate &&
        bestTeammate.diff <= 12 &&
        (!bestEnemy || bestTeammate.diff + 8 < bestEnemy.diff)
      ) {
        return {
          result: "friendly",
          damage: 0,
          targetName: bestTeammate.target.name,
          distanceM: Math.round(bestTeammate.dist),
        };
      }
      const target = bestEnemy?.target ?? enemies[0];
      const headshot = args.detected === "head";
      const damage = headshot ? 100 : weapon.damage;
      const { killed } = applyDamage(room, me, target, damage, headshot);
      advanceState(room);
      return {
        result: headshot ? "headshot" : killed ? "kill" : "hit",
        damage,
        targetName: target.name,
        distanceM: bestEnemy ? Math.round(bestEnemy.dist) : null,
      };
    }
    if (args.detected !== undefined) fail("偵測資料格式錯誤");
    // 沒偵測到人（或偵測未啟用）：原本的 GPS＋羅盤判定當備援。
    if (lat === null || lng === null || heading === null) return { result: "noPosition", ...miss };
    let best = null;
    for (const p of playersOf(room)) {
      if (p.team === me.team || p.alive !== 1) continue;
      if (p.lat === null || p.lng === null || p.posAt === null) continue;
      if (now - p.posAt > 20000) continue;
      const dist = distanceM(lat, lng, p.lat, p.lng);
      if (dist > weapon.rangeM || dist < 1) continue;
      const diff = angleDiff(heading, bearingDeg(lat, lng, p.lat, p.lng));
      if (diff > weapon.coneDeg) continue;
      if (!best || diff < best.diff) best = { target: p, diff, dist };
    }
    if (!best) return { result: "miss", ...miss };
    const headshot = best.diff <= weapon.headConeDeg;
    // 爆頭傷害顯示 100，不洩漏對方實際剩餘血量。
    const damage = headshot ? 100 : weapon.damage;
    const { killed } = applyDamage(room, me, best.target, damage, headshot);
    advanceState(room);
    return {
      result: headshot ? "headshot" : killed ? "kill" : "hit",
      damage,
      targetName: best.target.name,
      distanceM: Math.round(best.dist),
    };
  },

  reportHit(args) {
    const room = advanceState(loadRoom(codeField(args.code)));
    const me = requirePlayer(room, playerIdField(args.playerId));
    if (args.zone !== "body" && args.zone !== "head") fail("請選擇中彈部位");
    if (room.status !== "playing") fail("遊戲尚未開始");
    if (me.alive !== 1) fail("你已經陣亡");
    let attacker = null;
    const recentShots = room.events.filter((e) => e.kind === "shot").slice(-20).reverse();
    for (const shot of recentShots) {
      if (Date.now() - shot.createdAt > 8000) break;
      const shooter = room.players.get(shot.text);
      if (shooter && shooter.team !== me.team) {
        attacker = shooter;
        break;
      }
    }
    const headshot = args.zone === "head";
    const damage = headshot ? me.hp : attacker ? weaponById(attacker.weaponId).damage : 25;
    const { killed, hpLeft } = applyDamage(room, attacker, me, damage, headshot);
    advanceState(room);
    return { hp: hpLeft, alive: !killed, attackerName: attacker?.name ?? null, damage };
  },

  leaveRoom(args) {
    const room = loadRoom(codeField(args.code));
    const me = room.players.get(playerIdField(args.playerId));
    if (me) detachPlayerFromRoom(room, me);
    return { ok: true };
  },

  voiceSet(args) {
    const room = loadRoom(codeField(args.code));
    const me = requirePlayer(room, playerIdField(args.playerId));
    if (typeof args.on !== "boolean") fail("輸入格式錯誤");
    me.voiceOn = args.on ? 1 : 0;
    me.voiceAt = Date.now();
    if (!args.on) {
      room.voiceSignals = room.voiceSignals.filter((s) => s.fromPlayerId !== me.id);
    }
    return { ok: true };
  },

  voiceSignal(args) {
    const room = loadRoom(codeField(args.code));
    const me = requirePlayer(room, playerIdField(args.playerId));
    const toPubId = reqString(args.toPubId, { min: 1, max: 64 });
    if (!["offer", "answer", "ice", "bye"].includes(args.kind)) fail("語音連線資料格式錯誤");
    const payload = reqString(args.payload, { max: 30000 });
    const target = playersOf(room).find((p) => pubId(p.id) === toPubId);
    if (!target || target.id === me.id) fail("找不到隊友");
    if (target.team !== me.team) fail("語音只能跟同隊隊友連線");
    if (args.kind !== "bye" && me.voiceOn !== 1) fail("請先開啟隊伍語音");
    room.voiceSignals = room.voiceSignals.filter((s) => s.createdAt >= Date.now() - 60000);
    room.voiceSignals.push({
      id: ++signalSeq,
      fromPlayerId: me.id,
      toPlayerId: target.id,
      kind: args.kind,
      payload,
      createdAt: Date.now(),
    });
    return { ok: true };
  },

  voicePoll(args) {
    const room = loadRoom(codeField(args.code));
    const me = requirePlayer(room, playerIdField(args.playerId));
    const afterChunkId = args.afterChunkId ?? 0;
    if (!Number.isInteger(afterChunkId) || afterChunkId < -1) fail("語音資料格式錯誤");
    if (me.voiceOn === 1 && (me.voiceAt === null || Date.now() - me.voiceAt > 4000)) {
      me.voiceAt = Date.now();
    }
    const rows = room.voiceSignals.filter((s) => s.toPlayerId === me.id).slice(0, 60);
    if (rows.length > 0) {
      const ids = new Set(rows.map((r) => r.id));
      room.voiceSignals = room.voiceSignals.filter((s) => !ids.has(s.id));
    }
    // 中繼語音片段：戶外各自行動數據、手機直連不到時走這條路，
    // 跟遊戲本身同一條 HTTPS 通道。同隊限定、不回傳自己的、不回舊的。
    let chunks = [];
    let chunkCursor = afterChunkId;
    if (afterChunkId === 0) {
      // 剛開啟語音：只給基準游標，不重播加入前的聲音。
      chunkCursor = room.voiceChunks.length > 0 ? room.voiceChunks[room.voiceChunks.length - 1].id : -1;
    } else {
      const chunkRows = room.voiceChunks
        .filter((c) => c.id > afterChunkId && c.createdAt > Date.now() - 15000)
        .slice(0, 32);
      if (chunkRows.length > 0) chunkCursor = chunkRows[chunkRows.length - 1].id;
      chunks = chunkRows
        .filter((c) => c.fromPlayerId !== me.id && room.players.get(c.fromPlayerId)?.team === me.team)
        .map((c) => ({ id: c.id, fromPubId: pubId(c.fromPlayerId), seq: c.seq, data: c.data, createdAt: c.createdAt }));
    }
    return {
      signals: rows
        .filter((r) => room.players.get(r.fromPlayerId)?.team === me.team)
        .map((r) => ({ id: r.id, fromPubId: pubId(r.fromPlayerId), kind: r.kind, payload: r.payload })),
      peers: playersOf(room)
        .filter((p) => p.team === me.team && p.id !== me.id)
        .map((p) => ({
          pubId: pubId(p.id),
          name: p.name,
          voiceOn: p.voiceOn === 1 && p.voiceAt !== null && Date.now() - p.voiceAt < 20000,
        })),
      chunks,
      chunkCursor,
    };
  },

  voiceChunk(args) {
    const room = loadRoom(codeField(args.code));
    const me = requirePlayer(room, playerIdField(args.playerId));
    if (!Number.isInteger(args.seq) || args.seq < 0 || args.seq > 1000000000) fail("語音資料格式錯誤");
    const data = reqString(args.data, { min: 100, max: 6000, msg: "語音資料格式錯誤" });
    if (!/^[A-Za-z0-9+/=]+$/.test(data)) fail("語音資料格式錯誤");
    if (me.voiceOn !== 1) fail("請先開啟隊伍語音");
    const now = Date.now();
    const mine = room.voiceChunks.filter((c) => c.fromPlayerId === me.id);
    const last = mine[mine.length - 1];
    // 每段是 400ms 語音；太快的直接丟掉，避免塞爆隊友的流量。
    if (last && now - last.createdAt < 150) return { ok: false, id: 0 };
    const chunk = { id: ++chunkSeq, fromPlayerId: me.id, seq: args.seq, data, createdAt: now };
    room.voiceChunks.push(chunk);
    room.voiceChunks = room.voiceChunks.filter((c) => c.createdAt >= now - 25000);
    if (me.voiceAt === null || now - me.voiceAt > 4000) me.voiceAt = now;
    return { ok: true, id: chunk.id };
  },

  restartRoom(args) {
    const room = loadRoom(codeField(args.code));
    const playerId = playerIdField(args.playerId);
    requirePlayer(room, playerId);
    if (room.hostPlayerId !== playerId) fail("只有房主可以重開一局");
    room.status = "lobby";
    room.startsAt = null;
    room.endsAt = null;
    room.winner = null;
    for (const p of room.players.values()) {
      p.ready = 0;
      p.hp = 100;
      p.alive = 1;
      p.kills = 0;
      p.deaths = 0;
      p.headshots = 0;
    }
    addEvent(room, "system", "房主重開一局，重新選裝備按 OK");
    return buildState(room, playerId);
  },
};

// ---------- HTTP 層 ----------
const PORT = Number(process.env.PORT) || 10000;
// 允許的前端來源。預設全開方便測試；上線後可在 Render 設定
// ALLOWED_ORIGINS=https://你的帳號.github.io 只放行自己的前端。
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "*")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

function corsHeaders(req) {
  const origin = req.headers.origin;
  let allow = null;
  if (ALLOWED_ORIGINS.includes("*")) allow = "*";
  else if (origin && ALLOWED_ORIGINS.includes(origin)) allow = origin;
  const headers = { Vary: "Origin" };
  if (allow) {
    headers["Access-Control-Allow-Origin"] = allow;
    headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return headers;
}

function sendJson(req, res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...corsHeaders(req),
  });
  res.end(text);
}

const server = createServer((req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  if (req.method === "OPTIONS") {
    res.writeHead(204, corsHeaders(req));
    res.end();
    return;
  }
  if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/healthz")) {
    sendJson(req, res, 200, {
      ok: true,
      service: "zhen-shi-dui-zhan-she-ji-you-xi",
      rooms: rooms.size,
      serverNow: Date.now(),
    });
    return;
  }
  const actionMatch = url.pathname.match(/^\/actions(?:\/([A-Za-z]+))?$/);
  if (req.method !== "POST" || !actionMatch) {
    sendJson(req, res, 404, { error: "找不到這個路徑" });
    return;
  }
  let size = 0;
  const parts = [];
  req.on("data", (chunk) => {
    size += chunk.length;
    if (size > 128 * 1024) {
      sendJson(req, res, 413, { error: "資料太大" });
      req.destroy();
      return;
    }
    parts.push(chunk);
  });
  req.on("end", () => {
    let body;
    try {
      body = JSON.parse(Buffer.concat(parts).toString("utf8") || "{}");
    } catch {
      sendJson(req, res, 400, { error: "資料格式錯誤" });
      return;
    }
    const actionName = actionMatch[1] || body.action;
    const handler = actions[actionName];
    if (!handler) {
      sendJson(req, res, 404, { error: "未知的動作" });
      return;
    }
    try {
      const result = handler(body.args ?? body ?? {});
      sendJson(req, res, 200, result);
    } catch (e) {
      const status = e && typeof e.status === "number" ? e.status : 500;
      if (status >= 500) console.error("action failed", actionName, e);
      sendJson(req, res, status, {
        error: status >= 500 ? "伺服器忙碌中，請稍後再試" : e.message,
      });
    }
  });
  req.on("error", () => {
    if (!res.headersSent) sendJson(req, res, 400, { error: "連線中斷，請再試一次" });
  });
});

server.listen(PORT, () => {
  console.log(`game server listening on :${PORT}`);
});

// Dịch vụ đồng bộ Rồng Thần Trái Đất & Rồng Thần Namek (Supabase Transaction RPC + Realtime + Fallback cục bộ)
import { getSupabaseClient } from './supabase';
import {
  EARTH_SHENRON_ALLOWED_MAP_IDS,
  EARTH_SHENRON_COOLDOWN_SEC,
  EARTH_SHENRON_TIMEOUT_SEC,
  NAMEK_SHENRON_COOLDOWN_SEC,
  NAMEK_SHENRON_TIMEOUT_SEC,
  NAMEK_SPAWN_MAP_IDS,
  NAMEK_SUMMON_MAP_ID,
  SUPER_SHENRON_COOLDOWN_SEC,
  SUPER_SHENRON_TIMEOUT_SEC
} from '../game/shenronData';

const LOCAL_DRAGON_KEY = 'nro_dragon_state_v1';
const LOCAL_NAMEK_KEY = 'nro_namek_balls_v1';

let remoteSchemaUnavailableUntil = 0;

function isRemoteSchemaReady() {
  return Date.now() >= remoteSchemaUnavailableUntil;
}

function handleRemoteSchemaError(error) {
  const code = String(error?.code || '');
  const msg = String(error?.message || '');
  if (code === 'PGRST202' || code === '42P01' || code === 'PGRST205' || msg.includes('Could not find')) {
    remoteSchemaUnavailableUntil = Date.now() + 60000;
  }
}

const DEFAULT_NAMEK_BALLS = [
  { ball_star: 1, map_id: 20, pos_x: 560, pos_y: 144, holder_name: null },
  { ball_star: 2, map_id: 22, pos_x: 640, pos_y: 336, holder_name: null },
  { ball_star: 3, map_id: 38, pos_x: 480, pos_y: 144, holder_name: null },
  { ball_star: 4, map_id: 39, pos_x: 510, pos_y: 336, holder_name: null },
  { ball_star: 5, map_id: 9,  pos_x: 620, pos_y: 312, holder_name: null },
  { ball_star: 6, map_id: 25, pos_x: 520, pos_y: 168, holder_name: null },
  { ball_star: 7, map_id: 27, pos_x: 460, pos_y: 144, holder_name: null }
];

function readLocalDragons() {
  const defaults = {
    earth: { dragon_type: 'earth', status: 'IDLE', summoner_name: null, map_id: null, zone_id: 1, expires_at: null, next_available_at: null },
    namek: { dragon_type: 'namek', status: 'IDLE', summoner_name: null, map_id: null, zone_id: 1, expires_at: null, next_available_at: null },
    super: { dragon_type: 'super', status: 'IDLE', summoner_name: null, map_id: null, zone_id: 1, expires_at: null, next_available_at: null }
  };
  try {
    const raw = localStorage.getItem(LOCAL_DRAGON_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...defaults, ...parsed };
    }
  } catch {}
  return defaults;
}

function writeLocalDragons(all) {
  try { localStorage.setItem(LOCAL_DRAGON_KEY, JSON.stringify(all)); } catch {}
}

function readLocalNamekBalls() {
  try {
    const raw = localStorage.getItem(LOCAL_NAMEK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 7) return parsed;
    }
  } catch {}
  return DEFAULT_NAMEK_BALLS.map((b) => ({ ...b }));
}

function writeLocalNamekBalls(balls) {
  try { localStorage.setItem(LOCAL_NAMEK_KEY, JSON.stringify(balls)); } catch {}
}

function normalizeLocalDragonRow(row, dragonType = row?.dragon_type || 'earth') {
  const now = Date.now();
  const cdSec = dragonType === 'super'
    ? SUPER_SHENRON_COOLDOWN_SEC
    : (dragonType === 'namek' ? NAMEK_SHENRON_COOLDOWN_SEC : EARTH_SHENRON_COOLDOWN_SEC);
  if ((row.status === 'SUMMONING' || row.status === 'WAITING_WISH') && row.expires_at && now > Date.parse(row.expires_at)) {
    row.status = 'COOLDOWN';
    row.next_available_at = new Date(now + cdSec * 1000).toISOString();
    row.summoner_name = null;
    row.map_id = null;
  } else if (row.status === 'COOLDOWN' && row.next_available_at && now >= Date.parse(row.next_available_at)) {
    row.status = 'IDLE';
    row.summoner_name = null;
    row.map_id = null;
  }
  return row;
}

export function formatCountdownSec(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

export async function fetchDragonSnapshot(dragonType = 'earth') {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady() && dragonType !== 'super') {
    try {
      const { data, error } = await client.rpc('get_dragon_state', { p_dragon_type: dragonType });
      if (error) handleRemoteSchemaError(error);
      if (!error && data?.ok && data.state) {
        const all = readLocalDragons();
        all[dragonType] = data.state;
        writeLocalDragons(all);
        return { ok: true, state: data.state, serverNow: data.server_now, source: 'supabase' };
      }
    } catch {}
  }
  const all = readLocalDragons();
  const row = normalizeLocalDragonRow(all[dragonType] || { dragon_type: dragonType, status: 'IDLE' }, dragonType);
  all[dragonType] = row;
  writeLocalDragons(all);
  return { ok: true, state: row, serverNow: new Date().toISOString(), source: 'local' };
}

export async function requestEarthDragonSummon(playerName, mapId, zoneId = 1) {
  if (!EARTH_SHENRON_ALLOWED_MAP_IDS.includes(mapId)) {
    return {
      ok: false,
      code: 'INVALID_MAP',
      error: 'Không thể gọi Rồng Thần ở đây! Chỉ gọi được ngoài trời tại Làng Aru/Mori/Kakarot, Vách Núi hoặc Đảo Kame.'
    };
  }

  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client.rpc('summon_earth_dragon', {
        p_summoner_name: playerName,
        p_map_id: mapId,
        p_zone_id: zoneId
      });
      if (error) handleRemoteSchemaError(error);
      if (!error && data) {
        if (data.ok && data.state) {
          const all = readLocalDragons();
          all.earth = data.state;
          writeLocalDragons(all);
        }
        return data;
      }
    } catch {}
  }

  const all = readLocalDragons();
  const row = normalizeLocalDragonRow(all.earth || { dragon_type: 'earth', status: 'IDLE' });
  const now = Date.now();
  if (row.status === 'SUMMONING' || row.status === 'WAITING_WISH') {
    const rem = Math.max(1, Math.ceil((Date.parse(row.expires_at) - now) / 1000));
    return { ok: false, code: 'BUSY_ACTIVE', remaining_sec: rem, error: `Chiến binh ${row.summoner_name || 'khác'} đang gọi Rồng Thần (${formatCountdownSec(rem)})!` };
  }
  if (row.status === 'COOLDOWN' && row.next_available_at && now < Date.parse(row.next_available_at)) {
    const rem = Math.max(1, Math.ceil((Date.parse(row.next_available_at) - now) / 1000));
    return { ok: false, code: 'GLOBAL_COOLDOWN', remaining_sec: rem, error: `Rồng Thần đang hồi sức! Vui lòng chờ ${formatCountdownSec(rem)} nữa.` };
  }

  const startedAt = new Date(now).toISOString();
  const expiresAt = new Date(now + EARTH_SHENRON_TIMEOUT_SEC * 1000).toISOString();
  all.earth = {
    dragon_type: 'earth',
    status: 'WAITING_WISH',
    summoner_name: playerName,
    map_id: mapId,
    zone_id: zoneId,
    started_at: startedAt,
    expires_at: expiresAt,
    next_available_at: row.next_available_at || startedAt
  };
  writeLocalDragons(all);
  return { ok: true, state: all.earth, source: 'local' };
}

export async function requestEarthDragonWish(playerName, wishId) {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client.rpc('wish_earth_dragon', {
        p_summoner_name: playerName,
        p_wish_id: wishId
      });
      if (error) handleRemoteSchemaError(error);
      if (!error && data) {
        if (data.ok) {
          const all = readLocalDragons();
          all.earth = {
            dragon_type: 'earth',
            status: 'COOLDOWN',
            summoner_name: null,
            map_id: null,
            zone_id: 1,
            expires_at: null,
            next_available_at: data.next_available_at,
            last_wish_id: wishId
          };
          writeLocalDragons(all);
        }
        return data;
      }
    } catch {}
  }

  const all = readLocalDragons();
  const row = normalizeLocalDragonRow(all.earth || { dragon_type: 'earth', status: 'IDLE' });
  if (row.status !== 'WAITING_WISH') {
    return { ok: false, code: 'NOT_ACTIVE', error: 'Rồng Thần đã hết thời gian hoặc biến mất!' };
  }
  if (row.summoner_name !== playerName) {
    return { ok: false, code: 'NOT_OWNER', error: 'Chỉ người triệu hồi mới có thể chọn điều ước!' };
  }
  const now = Date.now();
  all.earth = {
    dragon_type: 'earth',
    status: 'COOLDOWN',
    summoner_name: null,
    map_id: null,
    zone_id: 1,
    expires_at: null,
    next_available_at: new Date(now + EARTH_SHENRON_COOLDOWN_SEC * 1000).toISOString(),
    last_wish_id: wishId
  };
  writeLocalDragons(all);
  return { ok: true, next_available_at: all.earth.next_available_at, source: 'local' };
}

export async function requestExpireDragon(dragonType = 'earth') {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { error } = await client.rpc('expire_earth_dragon', { p_dragon_type: dragonType });
      if (error) handleRemoteSchemaError(error);
    } catch {}
  }
  const all = readLocalDragons();
  const row = all[dragonType];
  if (row && (row.status === 'SUMMONING' || row.status === 'WAITING_WISH')) {
    all[dragonType] = {
      ...row,
      status: 'COOLDOWN',
      summoner_name: null,
      map_id: null,
      next_available_at: new Date(Date.now() + EARTH_SHENRON_COOLDOWN_SEC * 1000).toISOString()
    };
    writeLocalDragons(all);
  }
}

export async function fetchNamekBalls() {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client
        .from('namek_dragon_balls')
        .select('*')
        .order('ball_star', { ascending: true });
      if (error) handleRemoteSchemaError(error);
      if (!error && Array.isArray(data) && data.length === 7) {
        writeLocalNamekBalls(data);
        return data;
      }
    } catch {}
  }
  return readLocalNamekBalls();
}

export async function requestPickupNamekBall(star, playerName, mapId) {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client.rpc('pickup_namek_ball', {
        p_ball_star: star,
        p_player_name: playerName,
        p_map_id: mapId
      });
      if (error) handleRemoteSchemaError(error);
      if (!error && data) return data;
    } catch {}
  }
  const balls = readLocalNamekBalls();
  const target = balls.find((b) => b.ball_star === star);
  if (!target) return { ok: false, error: 'Không tìm thấy viên ngọc Namek.' };
  if (target.holder_name) return { ok: false, error: `Viên ${star}★ Namek đang được ${target.holder_name} giữ!` };
  if (target.map_id !== mapId) return { ok: false, error: 'Viên ngọc không nằm ở bản đồ này.' };
  target.holder_name = playerName;
  writeLocalNamekBalls(balls);
  return { ok: true, ball_star: star, holder_name: playerName };
}

export async function requestDropNamekBalls(playerName, mapId, x, y) {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client.rpc('drop_namek_balls', {
        p_player_name: playerName,
        p_map_id: mapId,
        p_pos_x: Math.round(x),
        p_pos_y: Math.round(y)
      });
      if (error) handleRemoteSchemaError(error);
      if (!error && data) return data;
    } catch {}
  }
  const balls = readLocalNamekBalls();
  let dropped = 0;
  balls.forEach((b) => {
    if (b.holder_name === playerName) {
      b.holder_name = null;
      b.map_id = mapId;
      b.pos_x = Math.max(80, Math.round(x + (b.ball_star - 4) * 18));
      b.pos_y = Math.round(y);
      dropped++;
    }
  });
  writeLocalNamekBalls(balls);
  return { ok: true, dropped };
}

export async function requestNamekDragonSummon(playerName, mapId, zoneId = 1) {
  if (mapId !== NAMEK_SUMMON_MAP_ID) {
    return { ok: false, error: 'Rồng Thần Namek (Porunga) chỉ có thể triệu hồi tại Làng Mori!' };
  }
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client.rpc('summon_namek_dragon', {
        p_summoner_name: playerName,
        p_map_id: mapId,
        p_zone_id: zoneId
      });
      if (error) handleRemoteSchemaError(error);
      if (!error && data) return data;
    } catch {}
  }
  const balls = readLocalNamekBalls();
  const held = balls.filter((b) => b.holder_name === playerName);
  if (held.length < 7) {
    return { ok: false, error: `Cần mang đủ 7 viên Ngọc Rồng Namek tại Làng Mori (hiện giữ ${held.length}/7 viên)!` };
  }
  const all = readLocalDragons();
  const row = normalizeLocalDragonRow(all.namek || { dragon_type: 'namek', status: 'IDLE' });
  const now = Date.now();
  if (row.status === 'COOLDOWN' && row.next_available_at && now < Date.parse(row.next_available_at)) {
    const rem = Math.max(1, Math.ceil((Date.parse(row.next_available_at) - now) / 1000));
    return { ok: false, error: `Rồng Namek đang hồi sức! Còn ${formatCountdownSec(rem)}.` };
  }
  balls.forEach((b) => {
    b.holder_name = null;
    b.map_id = NAMEK_SPAWN_MAP_IDS[Math.floor(Math.random() * NAMEK_SPAWN_MAP_IDS.length)];
    b.pos_x = 180 + Math.floor(Math.random() * 580);
    b.pos_y = 144;
  });
  writeLocalNamekBalls(balls);
  all.namek = {
    dragon_type: 'namek',
    status: 'WAITING_WISH',
    summoner_name: playerName,
    map_id: mapId,
    zone_id: zoneId,
    started_at: new Date(now).toISOString(),
    expires_at: new Date(now + NAMEK_SHENRON_TIMEOUT_SEC * 1000).toISOString(),
    next_available_at: row.next_available_at || null
  };
  writeLocalDragons(all);
  return { ok: true, state: all.namek };
}

export async function requestNamekDragonWish(playerName, wishId) {
  const client = getSupabaseClient();
  if (client && isRemoteSchemaReady()) {
    try {
      const { data, error } = await client.rpc('wish_namek_dragon', {
        p_summoner_name: playerName,
        p_wish_id: wishId
      });
      if (error) handleRemoteSchemaError(error);
      if (!error && data) return data;
    } catch {}
  }
  const all = readLocalDragons();
  const now = Date.now();
  all.namek = {
    dragon_type: 'namek',
    status: 'COOLDOWN',
    summoner_name: null,
    map_id: null,
    zone_id: 1,
    expires_at: null,
    next_available_at: new Date(now + NAMEK_SHENRON_COOLDOWN_SEC * 1000).toISOString(),
    last_wish_id: wishId
  };
  writeLocalDragons(all);
  return { ok: true };
}

export async function requestSuperDragonSummon(playerName, mapId, zoneId = 1) {
  const all = readLocalDragons();
  const row = normalizeLocalDragonRow(all.super || { dragon_type: 'super', status: 'IDLE' }, 'super');
  const now = Date.now();
  if (row.status === 'SUMMONING' || row.status === 'WAITING_WISH') {
    const rem = Math.max(1, Math.ceil((Date.parse(row.expires_at) - now) / 1000));
    return { ok: false, code: 'BUSY_ACTIVE', remaining_sec: rem, error: `Chiến binh ${row.summoner_name || 'khác'} đang gọi Rồng Thần Siêu Cấp (${formatCountdownSec(rem)})!` };
  }
  if (row.status === 'COOLDOWN' && row.next_available_at && now < Date.parse(row.next_available_at)) {
    const rem = Math.max(1, Math.ceil((Date.parse(row.next_available_at) - now) / 1000));
    return { ok: false, code: 'GLOBAL_COOLDOWN', remaining_sec: rem, error: `Rồng Thần Siêu Cấp đang hồi sức! Vui lòng chờ ${formatCountdownSec(rem)} nữa.` };
  }
  const startedAt = new Date(now).toISOString();
  const expiresAt = new Date(now + SUPER_SHENRON_TIMEOUT_SEC * 1000).toISOString();
  all.super = {
    dragon_type: 'super',
    status: 'WAITING_WISH',
    summoner_name: playerName,
    map_id: mapId,
    zone_id: zoneId,
    started_at: startedAt,
    expires_at: expiresAt,
    next_available_at: row.next_available_at || startedAt
  };
  writeLocalDragons(all);
  return { ok: true, state: all.super, source: 'local' };
}

export async function requestSuperDragonWish(playerName, wishId) {
  const all = readLocalDragons();
  const row = normalizeLocalDragonRow(all.super || { dragon_type: 'super', status: 'IDLE' }, 'super');
  if (row.status !== 'WAITING_WISH') {
    return { ok: false, code: 'NOT_ACTIVE', error: 'Rồng Thần Siêu Cấp đã hết thời gian hoặc biến mất!' };
  }
  if (row.summoner_name !== playerName) {
    return { ok: false, code: 'NOT_OWNER', error: 'Chỉ người triệu hồi mới có thể chọn điều ước!' };
  }
  const now = Date.now();
  all.super = {
    dragon_type: 'super',
    status: 'COOLDOWN',
    summoner_name: null,
    map_id: null,
    zone_id: 1,
    expires_at: null,
    next_available_at: new Date(now + SUPER_SHENRON_COOLDOWN_SEC * 1000).toISOString(),
    last_wish_id: wishId
  };
  writeLocalDragons(all);
  return { ok: true, next_available_at: all.super.next_available_at, source: 'local' };
}

export function subscribeShenronRealtime(onDragonUpdate, onNamekBallsUpdate) {
  const client = getSupabaseClient();
  if (!client) return () => {};
  const ch = client
    .channel('nro_shenron_live')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'dragon_global_state' },
      (payload) => {
        if (payload?.new && onDragonUpdate) onDragonUpdate(payload.new);
      }
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'namek_dragon_balls' },
      (payload) => {
        if (payload?.new && onNamekBallsUpdate) onNamekBallsUpdate(payload.new);
      }
    )
    .subscribe();
  return () => {
    try { client.removeChannel(ch); } catch {}
  };
}

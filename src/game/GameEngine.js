// Engine Trò Chơi Ngọc Rồng Online Web Edition — Port 1:1 chuẩn LibGDX DANG-PH/ngoc-rong-online
// Tọa độ Virtual Viewport: 1020 x 610 (Gốc (0,0) ở góc dưới-trái chuẩn LibGDX)
// 100% Texture thật từ /assets/ — KHÔNG vẽ hình học MS-Paint giả!

import { assets } from './assetLoader';
import { selectionHead, partAnchors, starterFrame, waypointSigns, savedPosition } from './worldVisuals.js';
import { sound } from './audio';
import {
  VIRTUAL_W,
  VIRTUAL_H,
  PLANET_DEFS,
  NPC_OFFSETS,
  PLANET_SKILLS,
  ITEM_CATALOG,
  STORY_QUESTS,
  MONSTER_TEMPLATES,
  MAPS_CONFIG,
  createStarterSkillLevels,
  createStarterEquipment,
  formatNroNum
} from './nroData';
import { getServerConfig } from './dataNroArchive';
import { EARTH_SHENRON_ALLOWED_MAP_IDS, NAMEK_SUMMON_MAP_ID } from './shenronData';
import {
  fetchDragonSnapshot,
  fetchNamekBalls,
  requestPickupNamekBall,
  requestDropNamekBalls,
  subscribeShenronRealtime
} from '../services/shenronService';
import {
  NroHudRenderer,
  JOYSTICK_CX,
  JOYSTICK_CY,
  JOYSTICK_R_NGOAI,
  JOYSTICK_NGUONG
} from './NroHudRenderer';
import {
  BG_ITEM_TEMPLATES,
  TORI_MAPS,
  getToriMap,
  getToriMapByName,
  getToriTouchY,
  isToriWallBlocked,
  findToriCliffTopAbove,
  resolveUnstuckToriY
} from './toriMapData';
import {
  MODULAR_PART_ANCHORS,
  NUMERIC_FULL_CAITRANG,
  CAITRANG_SCALE_MULT,
  HEAD_SCALE_MULT,
  CAITRANG_ATTACK_FRAMES
} from './modularPartAnchors';

// Ánh xạ Cải Trang chỉ có đầu rời dùng ghép bộ (Goku SSJ God)
const NUMERIC_CAITRANG_PARTS = {
  goku_ssj_god: { standHead: '11062.png', runHead: '11063.png', avt: '11064.png', suit: 'set_huy_diet' }
};

function resolveCaitrangVisual(caitrangKey, eqItem = null) {
  if (caitrangKey) {
    return { mode: 'modular', key: caitrangKey };
  }
  const itemDef = eqItem ? ITEM_CATALOG[eqItem.id] : null;
  if (!itemDef) return null;
  if (itemDef.caitrangKey) {
    return { mode: 'modular', key: itemDef.caitrangKey };
  }
  if (itemDef.bossTexKey) {
    return { mode: 'boss', key: itemDef.bossTexKey, tintGold: String(eqItem.id) === '629' };
  }
  const n = String(itemDef.name || '').toLowerCase();
  if (n.includes('rosé') || n.includes('rose')) return { mode: 'modular', key: 'goku_black_rose' };
  if (n.includes('black')) return { mode: 'modular', key: 'goku_black' };
  if (n.includes('broly')) return { mode: 'modular', key: 'broly_lssj' };
  if (n.includes('gohan')) return { mode: 'modular', key: 'gohan_beast' };
  if (n.includes('fide')) return { mode: 'boss', key: 'fide_3', tintGold: n.includes('vàng') };
  if (n.includes('mabư') || n.includes('ma bư') || n.includes('bư')) return { mode: 'boss', key: 'mabu' };
  if (n.includes('cooler')) return { mode: 'boss', key: 'cooler_2' };
  if (n.includes('xên') || n.includes('bọ hung')) return { mode: 'boss', key: 'xen_ht' };
  if (n.includes('siêu thần') || n.includes('thần goku')) return { mode: 'modular', key: 'goku_ssj_god' };
  if (n.includes('cađíc') || n.includes('ca díc') || n.includes('vegeta')) return { mode: 'modular', key: 'hop_the_thuong_xayda' };
  if (n.includes('pô cô lô') || n.includes('pôcôlô') || n.includes('piccolo')) return { mode: 'modular', key: 'hop_the_thuong_namek' };
  if (n.includes('karin')) return { mode: 'npc', tex: 'nhanvat/npc/than_meo_karin.png' };
  if (n.includes('tàu pảy pảy')) return { mode: 'boss', key: 'tau_pay_pay' };
  if (n.includes('kuku')) return { mode: 'boss', key: 'kuku' };
  if (n.includes('rambo')) return { mode: 'boss', key: 'rambo' };
  if (n.includes('khỉ')) return { mode: 'modular', key: 'khi_7' };
  if (itemDef.icon !== undefined && itemDef.icon !== null) {
    return { mode: 'icon_head', iconPath: itemDef.icon };
  }
  return null;
}

export class GameEngine {
  constructor(canvas, initialPlayer = {}, callbacks = {}) {
    this.canvas = canvas;
    // Bật Context 2D tăng tốc phần cứng (alpha: false bỏ pha trộn nền DOM, desynchronized: true giảm độ trễ khung hình!)
    this.ctx = canvas.getContext('2d', { alpha: false, desynchronized: true }) || canvas.getContext('2d');
    this.onStateSync = callbacks.onStateSync || null;
    this.onReturnToMenu = callbacks.onReturnToMenu || null;
    this.onTextInputToggle = callbacks.onTextInputToggle || null;

    this.virtualW = initialPlayer.virtualW || VIRTUAL_W;
    this.virtualH = initialPlayer.virtualH || VIRTUAL_H;

    // Cache kích thước Viewport & Gradient Bầu Trời để KHÔNG gọi layout read (innerWidth/createLinearGradient) 60 lần/giây!
    this._winW = this.virtualW;
    this._winH = this.virtualH;
    this._isPortrait = false;
    this._fitScale = 1;
    this._targetW = this.virtualW;
    this._targetH = this.virtualH;
    this._skyGradCache = new Map();
    this._worldNames = [];
    this._syncCanvasResolution();

    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.animClock = 0;
    this.zoneId = 1;
    this.serverCfg = getServerConfig(initialPlayer.serverId || (typeof localStorage !== 'undefined' ? localStorage.getItem('nro_server') : 1) || 1);

    // Khởi tạo dữ liệu người chơi chuẩn cốt truyện Hậu Bối 3 Chủng Tộc (Nhà Gôhan: 0 | Nhà Paragus: 24 | Nhà Moori: 19)
    const planetIdx = [0, 1, 2].includes(Number(initialPlayer.planet)) ? Number(initialPlayer.planet) : 0;
    const planetDef = PLANET_DEFS[planetIdx];
    const isLegacySave = initialPlayer.saveVersion !== 4;
    const startMapId = !isLegacySave && typeof initialPlayer.mapId === 'number' && MAPS_CONFIG[initialPlayer.mapId]
      ? initialPlayer.mapId
      : (typeof initialPlayer.mapId === 'number' && MAPS_CONFIG[initialPlayer.mapId] && initialPlayer.saveVersion === 3
        ? (initialPlayer.mapId <= 4 ? initialPlayer.mapId : planetDef.homeMapId)
        : planetDef.homeMapId);
    const mapDef = MAPS_CONFIG[startMapId];

    const { x: startX, y: startY } = savedPosition(mapDef, initialPlayer);

    // Chuẩn hóa kỹ năng khởi đầu chuẩn 100% Ngọc Rồng Online:
    // Tân thủ mới vào game (chưa bái sư Minh Sư ở NV 3) CHỈ mở khóa duy nhất Chiêu 1 (Đấm cơ bản Cấp 1) ở Ô số 1, các ô 2..5 để trống (-1)!
    const questIdInit = Number(initialPlayer.questId) || 1;
    let initSkillLevels = initialPlayer.skillLevels && typeof initialPlayer.skillLevels === 'object'
      ? { ...initialPlayer.skillLevels }
      : createStarterSkillLevels(planetIdx);
    let initSkillLoadout = Array.isArray(initialPlayer.skillLoadout) && initialPlayer.skillLoadout.length === 5
      ? [...initialPlayer.skillLoadout]
      : [0, -1, -1, -1, -1];

    if (isLegacySave && questIdInit < 3) {
      initSkillLevels = createStarterSkillLevels(planetIdx);
      initSkillLoadout = [0, -1, -1, -1, -1];
    }

    this.player = {
      saveVersion: 4,
      name: initialPlayer.name || planetDef.defaultPlayerName,
      returnMapFromFuture: initialPlayer.returnMapFromFuture ?? null,
      planet: planetIdx,
      characterIndex: Number(initialPlayer.characterIndex) || 0,
      x: startX,
      y: startY,
      vx: 0,
      vy: 0,
      dir: 1,
      onGround: getToriTouchY(this._resolveToriMap(mapDef), startX, startY) === startY,
      isFlying: false,
      isCharging: false,
      attackAnimTimer: 0,
      attackFrame: 0,

      baseMaxHp: isLegacySave && questIdInit < 2 ? planetDef.baseStats.maxHp : (Number(initialPlayer.baseMaxHp || initialPlayer.maxHp) || planetDef.baseStats.maxHp),
      baseMaxKi: isLegacySave && questIdInit < 2 ? planetDef.baseStats.maxKi : (Number(initialPlayer.baseMaxKi || initialPlayer.maxKi) || planetDef.baseStats.maxKi),
      baseAttack: isLegacySave && questIdInit < 2 ? planetDef.baseStats.attack : (Number(initialPlayer.baseAttack || initialPlayer.attack) || planetDef.baseStats.attack),
      baseDefense: isLegacySave && questIdInit < 2 ? planetDef.baseStats.defense : (Number(initialPlayer.baseDefense || initialPlayer.defense) || planetDef.baseStats.defense),
      baseCrit: isLegacySave && questIdInit < 2 ? planetDef.baseStats.crit : (Number(initialPlayer.baseCrit || initialPlayer.crit) || planetDef.baseStats.crit),

      maxHp: Number(initialPlayer.maxHp) || planetDef.baseStats.maxHp,
      hp: Number(initialPlayer.hp) || planetDef.baseStats.hp,
      maxKi: Number(initialPlayer.maxKi) || planetDef.baseStats.maxKi,
      ki: Number(initialPlayer.ki) || planetDef.baseStats.ki,
      attack: Number(initialPlayer.attack) || planetDef.baseStats.attack,
      defense: Number(initialPlayer.defense) || planetDef.baseStats.defense,
      crit: Number(initialPlayer.crit) || planetDef.baseStats.crit,

      power: Number(initialPlayer.power) || 1200,
      potential: Number(initialPlayer.potential) || 1200,
      gold: Number(initialPlayer.gold) ?? 2000,
      gem: Number(initialPlayer.gem) ?? 20,
      senzuCount: Number(initialPlayer.senzuCount) ?? 5,
      senzuLevel: Number(initialPlayer.senzuLevel) || 1,

      questId: questIdInit,
      questStep: Number(initialPlayer.questStep) || 0,
      questProgress: Number(initialPlayer.questProgress) || 0,
      mapId: startMapId,

      equipped: (initialPlayer.equipped && initialPlayer.equipped.ao) ? initialPlayer.equipped : createStarterEquipment(planetIdx),
      bag: Array.isArray(initialPlayer.bag) ? initialPlayer.bag : [],
      chest: Array.isArray(initialPlayer.chest) ? initialPlayer.chest : [],
      redeemedCodes: Array.isArray(initialPlayer.redeemedCodes) ? initialPlayer.redeemedCodes : [],
      claimedStarterGift: Boolean(initialPlayer.claimedStarterGift),

      skillLoadout: initSkillLoadout,
      skillLevels: initSkillLevels,
      activeSkillSlot: 0,
      cooldowns: {},

      tempTransformKey: null,
      tempTransformTimer: 0,
      shieldTimer: 0,
      isFused: false,
      fusionTier: 1,
      buffs: { atk: 0, hp: 0, ki: 0 },
      detu: initialPlayer.detu || null,
      chatBubble: null,
      moveTargetX: null,
      moveTargetY: null
    };

    // Pet đi theo sau
    this.petFollower = { x: this.player.x - 42, y: this.player.y, dir: 1 };

    // Camera chuẩn QuanLyCamera.java (hỗ trợ kéo camera quan sát bản đồ!)
    this.worldZoom = 1;
    this.camX = 510;
    this.camY = 305;
    this.camDragPointerId = null;
    this.camDragging = false;
    this.camDragStartGx = 0;
    this.camDragStartGy = 0;
    this.camDragStartCamX = 510;
    this.camDragStartCamY = 305;

    // Theo dõi ngón tay / chuột đang giữ Joystick điều hướng ảo (chuẩn ThaoTac.java dòng 31)
    this.joystickPointerId = null;
    this.joystickUpHoldTime = 0;

    // Thực thể bản đồ hiện tại
    this.currentMapId = startMapId;
    this.npcs = [];
    this.monsters = [];
    this.groundDrops = [];
    this.projectiles = [];
    this.skillEffects = [];
    this.floatingTexts = [];
    this.clickMarker = null;
    this.selectedTarget = null;

    // Màn hình chuyển cảnh chuẩn ManHinhSplash.java & Tàu Vũ Trụ Capsule
    this.mapTransitionTimer = 0;
    this.mapTransitionMinWait = 0;
    this.mapTransitionMaxWait = 0;
    this._mapPreloadDone = true;
    this._mapPreloadSeq = 0;
    this.mapTransitionLabel = '';
    this.spaceshipAnim = initialPlayer.isNewCharacter
      ? { phase: 'landing', x: startX, y: startY + 340, targetY: startY, timer: 0 }
      : null;

    // Bàn phím & Đồng bộ Rồng Thần toàn server
    this.keys = {};
    this.dragonSyncState = { earth: null, namek: null, super: null };
    this.namekBalls = [];
    this._pickingNamekStars = new Set();
    this._dragonPollTimer = 0;
    this._unsubShenron = null;

    // Mèo xanh bay hướng dẫn cốt truyện & báo vị trí Rồng Thần (Puar npc_pet/traidat)
    this.guideCat = {
      mode: 'hidden', // 'hidden' | 'entering' | 'guiding' | 'leaving'
      x: startX + 42,
      y: startY + 56,
      dir: -1,
      vx: 0,
      vy: 0,
      leaveTimer: 0,
      text: '',
      ttl: 0,
      kind: 'quest',
      sourceKey: ''
    };
    this.guideCatBubbleRect = null;
    this._lastDragonGuideKey = null;

    // HUD chuẩn LibGDX
    this.hud = new NroHudRenderer(this);

    this.recalcStats();
    if (initialPlayer.isNewCharacter) {
      this.player.hp = this.player.maxHp;
      this.player.ki = this.player.maxKi;
    }
    if (this.player.equipped?.caitrang) this._preloadItemVisualAssets(this.player.equipped.caitrang.id);
    if (this.player.detu?.equipped?.caitrang) this._preloadItemVisualAssets(this.player.detu.equipped.caitrang.id);
    if (this.player.equipped?.pet) this._preloadItemVisualAssets(this.player.equipped.pet.id);
    this.worldZoom = this.getWorldZoom(MAPS_CONFIG[this.currentMapId]);
    this.loadMapEntities(this.currentMapId, true);
    this.updateCamera(1);

    this._bindEvents();
  }

  // ==================== TÍNH TOÁN CHỈ SỐ TỔNG HỢP ====================
  recalcDetuStats() {
    const d = this.player?.detu;
    if (!d) return;
    if (!d.equipped) d.equipped = { caitrang: null };
    if (typeof d.baseMaxHp !== 'number' || d.baseMaxHp <= 0) d.baseMaxHp = Number(d.maxHp) || 2800;
    if (typeof d.baseAttack !== 'number' || d.baseAttack <= 0) d.baseAttack = Number(d.attack) || 95;
    if (typeof d.baseDefense !== 'number') d.baseDefense = Number(d.defense) || 20;
    if (typeof d.baseCrit !== 'number') d.baseCrit = Number(d.crit) || 5;

    let bonusHp = 0;
    let bonusAtk = 0;
    let bonusDef = 0;
    let bonusCrit = 0;
    let pctHp = 0;
    let pctAtk = 0;
    let pctDef = 0;

    const eqCt = d.equipped.caitrang;
    if (eqCt && ITEM_CATALOG[eqCt.id]) {
      const def = ITEM_CATALOG[eqCt.id];
      const starMult = 1 + (eqCt.stars || 0) * 0.08;
      if (def.stats) {
        bonusHp += Math.round((def.stats.maxHp || def.stats.hp || 0) * starMult);
        bonusAtk += Math.round((def.stats.attack || def.stats.atk || 0) * starMult);
        bonusDef += Math.round((def.stats.defense || def.stats.def || 0) * starMult);
        bonusCrit += def.stats.crit || 0;
        pctHp += def.stats.hpPct || 0;
        pctAtk += def.stats.atkPct || 0;
        pctDef += def.stats.defPct || 0;
      }
      if (Array.isArray(eqCt.socketStats)) {
        eqCt.socketStats.forEach((st) => {
          if (!st) return;
          pctHp += st.hpPct || 0;
          pctAtk += st.atkPct || 0;
        });
      }
    }

    const prevMaxHp = d.maxHp || d.baseMaxHp;
    d.maxHp = Math.max(500, Math.round((d.baseMaxHp + bonusHp) * (1 + pctHp / 100)));
    d.attack = Math.max(10, Math.round((d.baseAttack + bonusAtk) * (1 + pctAtk / 100)));
    d.defense = Math.max(0, Math.round((d.baseDefense + bonusDef) * (1 + pctDef / 100)));
    d.crit = Math.min(95, d.baseCrit + bonusCrit);
    if (d.hp > d.maxHp || d.hp === prevMaxHp) d.hp = d.maxHp;
  }

  recalcStats() {
    this.recalcDetuStats();
    const p = this.player;
    let bonusHp = 0;
    let bonusKi = 0;
    let bonusAtk = 0;
    let bonusDef = 0;
    let bonusCrit = 0;
    let pctHp = 0;
    let pctKi = 0;
    let pctAtk = 0;
    let pctDef = 0;
    let pctTnsm = 0;
    let pctSpeed = 0;

    Object.values(p.equipped || {}).forEach((eq) => {
      if (!eq || !ITEM_CATALOG[eq.id]) return;
      const def = ITEM_CATALOG[eq.id];
      const stars = eq.stars || 0;
      const starMult = 1 + stars * 0.08;
      if (def.stats) {
        bonusHp += Math.round((def.stats.maxHp || def.stats.hp || 0) * starMult);
        bonusKi += Math.round((def.stats.maxKi || def.stats.ki || 0) * starMult);
        bonusAtk += Math.round((def.stats.attack || def.stats.atk || 0) * starMult);
        bonusDef += Math.round((def.stats.defense || def.stats.def || 0) * starMult);
        bonusCrit += def.stats.crit || 0;
        pctHp += def.stats.hpPct || 0;
        pctKi += def.stats.kiPct || 0;
        pctAtk += def.stats.atkPct || 0;
        pctDef += def.stats.defPct || 0;
        pctTnsm += def.stats.tnsmPct || 0;
        pctSpeed += def.stats.speedPct || 0;
      }
      if (Array.isArray(eq.socketStats)) {
        eq.socketStats.forEach((st) => {
          if (!st) return;
          pctHp += st.hpPct || 0;
          pctKi += st.kiPct || 0;
          pctAtk += st.atkPct || 0;
        });
      }
    });

    let totalHp = Math.round((p.baseMaxHp + bonusHp) * (1 + pctHp / 100));
    let totalKi = Math.round((p.baseMaxKi + bonusKi) * (1 + pctKi / 100));
    let totalAtk = Math.round((p.baseAttack + bonusAtk) * (1 + pctAtk / 100));
    let totalDef = Math.round((p.baseDefense + bonusDef) * (1 + pctDef / 100));
    let totalCrit = Math.min(95, p.baseCrit + bonusCrit);

    if (p.buffs.hp > 0) totalHp = Math.round(totalHp * 1.5);
    if (p.buffs.ki > 0) totalKi = Math.round(totalKi * 1.5);
    if (p.buffs.atk > 0) totalAtk = Math.round(totalAtk * 1.5);

    if (p.tempTransformKey) {
      totalAtk = Math.round(totalAtk * 1.9);
      totalHp = Math.round(totalHp * 1.35);
    }

    if (p.isFused && p.detu) {
      const fMult = p.fusionTier === 2 ? 2.1 : 1.6;
      totalHp = Math.round((totalHp + p.detu.maxHp * 0.5) * fMult);
      totalKi = Math.round(totalKi * fMult);
      totalAtk = Math.round((totalAtk + p.detu.attack * 0.5) * fMult);
    }

    p.maxHp = Math.max(100, totalHp);
    p.maxKi = Math.max(100, totalKi);
    p.attack = Math.max(10, totalAtk);
    p.defense = Math.max(0, totalDef);
    p.crit = totalCrit;
    p.tnsmPct = pctTnsm;
    p.speedPct = pctSpeed;
    p.hp = Math.min(p.hp, p.maxHp);
    p.ki = Math.min(p.ki, p.maxKi);
  }

  upgradeBaseStat(statKey, cost) {
    const p = this.player;
    if (p.potential < cost) {
      this.hud.pushBanner(`Cần ${formatNroNum(cost)} Tiềm năng để nâng chỉ số!`, '#fca5a5');
      return;
    }
    p.potential -= cost;
    if (statKey === 'hp') p.baseMaxHp += 120;
    else if (statKey === 'ki') p.baseMaxKi += 120;
    else if (statKey === 'atk') p.baseAttack += 12;
    else if (statKey === 'def') {
      p.baseDefense += 4;
      p.baseCrit = Math.min(50, p.baseCrit + 1);
    }
    this.recalcStats();
    p.hp = p.maxHp;
    p.ki = p.maxKi;
    sound.playHeal();
  }

  // ==================== QUẢN LÝ TÚI ĐỒ, TRANG BỊ, ĐỆ TỬ, HỢP THỂ ====================
  addItemToBag(itemId) {
    const def = ITEM_CATALOG[itemId];
    if (!def) return false;
    if (this.player.bag.length >= 20) return false;
    this.player.bag.push({ id: itemId, stars: 0, sockets: 0 });
    return true;
  }

  _preloadItemVisualAssets(itemId) {
    const eqItem = { id: itemId };
    const vis = resolveCaitrangVisual(null, eqItem);
    const paths = [];
    if (vis?.mode === 'modular') {
      const fullNum = NUMERIC_FULL_CAITRANG[vis.key];
      const numParts = NUMERIC_CAITRANG_PARTS[vis.key];
      const base = `nhanvat/caitrang/${vis.key}/`;
      if (fullNum) {
        paths.push(
          `${base}${fullNum.avt}`, `${base}${fullNum.daudung}`, `${base}${fullNum.dauchay}`,
          `${base}${fullNum.thandung}`, `${base}${fullNum.thannhay}`, `${base}${fullNum.thanroi}`,
          `${base}${fullNum.thanbay}`, `${base}${fullNum.thanthu}`,
          `${base}${fullNum.chandung}`, `${base}${fullNum.changong}`, `${base}${fullNum.channhay}`,
          `${base}${fullNum.chanroi}`, `${base}${fullNum.chanbay}`,
          ...fullNum.thanchay.map((f) => `${base}${f}`),
          ...fullNum.chanchay.map((f) => `${base}${f}`),
          ...fullNum.attack.map((f) => `${base}${f}`)
        );
      } else if (numParts) {
        paths.push(`${base}${numParts.standHead}`, `${base}${numParts.runHead}`, `${base}${numParts.avt}`);
      } else {
        paths.push(`${base}avt.png`, `${base}daudung.png`, `${base}dauchay.png`, `${base}thandung.png`, `${base}chandung.png`, `${base}thannhay.png`, `${base}channhay.png`, `${base}thanroi.png`, `${base}chanroi.png`, `${base}chanbay.png`, `${base}changong.png`, `${base}thanthu.png`);
        for (let k = 1; k <= 5; k++) paths.push(`${base}thanchay (${k}).png`, `${base}chanchay (${k}).png`);
        const atkFrames = CAITRANG_ATTACK_FRAMES[vis.key];
        if (Array.isArray(atkFrames)) atkFrames.forEach((f) => paths.push(`${base}${f}`));
      }
    } else if (vis?.mode === 'boss') {
      paths.push(`nhanvat/quai/boss/${vis.key}/f0.png`, `nhanvat/quai/boss/${vis.key}/f1.png`, `nhanvat/quai/boss/${vis.key}/f2.png`);
    } else if (vis?.mode === 'npc' && vis.tex) {
      paths.push(vis.tex);
    } else if (vis?.mode === 'icon_head' && vis.iconPath) {
      paths.push(vis.iconPath);
    }
    const def = ITEM_CATALOG[itemId];
    if (def?.petKey && Array.isArray(def.frames)) {
      def.frames.forEach((f) => paths.push(`vatpham/vatphamgame/pet/${def.petKey}/${f}.png`));
    }
    if (paths.length > 0) {
      assets.preloadBatch(paths).catch(() => {});
    }
  }

  useOrEquipBagItem(bagIdx) {
    const p = this.player;
    const item = p.bag[bagIdx];
    if (!item) return;
    const def = ITEM_CATALOG[item.id];
    if (!def) return;

    const equippableSlots = ['ao', 'quan', 'gang', 'giay', 'rada', 'caitrang', 'vanbay', 'deolung', 'pet', 'aura'];
    if (equippableSlots.includes(def.slot)) {
      const prev = p.equipped[def.slot];
      p.equipped[def.slot] = item;
      if (prev) {
        p.bag[bagIdx] = prev;
      } else {
        p.bag.splice(bagIdx, 1);
      }
      this._preloadItemVisualAssets(item.id);
      if (def.slot === 'caitrang' && p.tempTransformKey) {
        p.tempTransformKey = null;
        p.tempTransformTimer = 0;
      }
      this.recalcStats();
      sound.playHeal();
      this.hud.pushBanner(`Đã trang bị [${def.name}]!`, '#86efac');
      return;
    }

    if (def.slot === 'consumable') {
      if (def.action === 'open_capsule') {
        if (this.isCarryingNamekBall()) {
          sound.playPunch();
          this.hud.pushBanner('Đang mang Ngọc Rồng Namek! Bị khóa Capsule bay nhanh, phải đi bộ qua cổng map!', '#fca5a5');
          return;
        }
        sound.playHeal();
        this.hud.popupOpen = true;
        this.hud.popupTab = 4;
        this.hud.functionSubView = 'capsule';
        this.hud.pushBanner('Viên Capsule Đặc Biệt sẵn sàng! Chọn bản đồ bất kỳ để bay ngay!', '#67e8f9');
        return;
      }
      if (def.action === 'open_namek_radar') {
        sound.playDialog();
        this.hud.popupOpen = false;
        this.hud.activePanel = 'NAMEK_RADAR';
        fetchNamekBalls().then((rows) => { if (rows) this.namekBalls = rows; }).catch(() => {});
        return;
      }
      if (def.action === 'portal_prison') {
        if (this.isCarryingNamekBall()) {
          sound.playPunch();
          this.hud.pushBanner('Đang giữ Ngọc Rồng Namek, không thể dùng Nhẫn Thời Không dịch chuyển!', '#fca5a5');
          return;
        }
        sound.playSuperSaiyan();
        this.skillEffects.push({ type: 'SolarFlash', x: p.x, y: p.y + 34, timer: 0, duration: 0.45 });
        this.hud.popupOpen = false;
        this.hud.bagSelectedIndex = -1;
        this.hud.pushBanner('Nhẫn Thời Không xé toạc không gian dẫn tới Hành Tinh Ngục Tù!', '#c084fc');
        this.changeMap(32, 140, 168);
        return;
      }
      if (def.action === 'hatch_detu') {
        p.bag.splice(bagIdx, 1);
        this.unlockDetu(false);
        return;
      }
      if (def.action === 'fusion' || def.action === 'fusion2') {
        this.toggleFusion(def.action === 'fusion2' ? 2 : 1);
        return;
      }
      if (def.action === 'buff_atk') {
        p.bag.splice(bagIdx, 1);
        p.buffs.atk = 300;
        this.recalcStats();
        sound.playSuperSaiyan();
        this.hud.pushBanner('Kích hoạt Cuồng Nộ: +50% Sức đánh trong 5 phút!', '#fde047');
        return;
      }
      if (def.action === 'buff_hp') {
        p.bag.splice(bagIdx, 1);
        p.buffs.hp = 300;
        this.recalcStats();
        p.hp = p.maxHp;
        sound.playHeal();
        this.hud.pushBanner('Kích hoạt Bổ Huyết: +50% HP tối đa!', '#86efac');
        return;
      }
      if (def.action === 'buff_ki') {
        p.bag.splice(bagIdx, 1);
        p.buffs.ki = 300;
        this.recalcStats();
        p.ki = p.maxKi;
        sound.playHeal();
        this.hud.pushBanner('Kích hoạt Bổ Khí: +50% KI tối đa!', '#67e8f9');
        return;
      }
    }

    if (def.slot === 'crystal') {
      this.hud.pushBanner('Hãy đem Đá Pha Lê tới gặp Bà Hạt Mít tại Đảo Kame để Ép Sao!', '#fde047');
      return;
    }

    if (def.slot === 'material') {
      this.hud.pushBanner('Hãy gặp Thượng Đế (Thần Điện) hoặc Vòng Quay (Làng Aru) để dùng Vé Quay!', '#fde047');
      return;
    }

    if (def.slot === 'namek_ball') {
      this.hud.trySummonNamekShenron(item, bagIdx);
    }
  }

  isCarryingNamekBall() {
    const p = this.player;
    if (!p) return false;
    if (Array.isArray(p.bag) && p.bag.some((it) => it && ITEM_CATALOG[it.id]?.slot === 'namek_ball')) {
      return true;
    }
    return Array.isArray(this.namekBalls) && this.namekBalls.some((b) => b.holder_name === p.name);
  }

  _preloadShenronAssets() {
    const paths = [
      'hieuung/hieuunggame/rong_than/lua_1.png',
      'hieuung/hieuunggame/rong_than/lua_2.png',
      'hieuung/hieuunggame/rong_than/lua_den_1.png',
      'hieuung/hieuunggame/rong_than/lua_den_2.png',
      'hieuung/hieuunggame/aura/xanh nhạt/Small982.png',
      'hieuung/hieuunggame/aura/xanh nhạt/Small983.png',
      'hieuung/hieuunggame/aura/xanh nhạt/Small984.png',
      'hieuung/hieuunggame/aura/xanh nhạt/Small985.png'
    ];
    for (let i = 1; i <= 9; i++) {
      paths.push(`hieuung/hieuunggame/rong_than/r${i}.png`, `hieuung/hieuunggame/rong_than/rd${i}.png`);
    }
    for (let i = 1; i <= 5; i++) paths.push(`hieuung/hieuunggame/rong_than/set_${i}.png`);
    for (let i = 2280; i <= 2286; i++) paths.push(`vatpham/vatphamgame/ngocrong/${i}.png`);
    assets.preloadBatch(paths).catch(() => {});
  }

  _syncShenronFromServer() {
    Promise.all([
      fetchDragonSnapshot('earth'),
      fetchDragonSnapshot('namek'),
      fetchDragonSnapshot('super'),
      fetchNamekBalls()
    ]).then(([earthRes, namekRes, superRes, balls]) => {
      if (earthRes?.ok && earthRes.state) {
        this.dragonSyncState.earth = earthRes.state;
        this.hud?.syncGlobalDragonState('earth', earthRes.state);
      }
      if (namekRes?.ok && namekRes.state) {
        this.dragonSyncState.namek = namekRes.state;
        this.hud?.syncGlobalDragonState('namek', namekRes.state);
      }
      if (superRes?.ok && superRes.state) {
        this.dragonSyncState.super = superRes.state;
        this.hud?.syncGlobalDragonState('super', superRes.state);
      }
      if (Array.isArray(balls)) {
        this.namekBalls = balls;
        const p = this.player;
        if (p && Array.isArray(p.bag) && !this._pickingNamekStars.size && Date.now() - (this._lastNamekPickupAt || 0) > 4000) {
          const validStars = new Set(balls.filter((b) => b && b.holder_name === p.name).map((b) => `nr_nm_${b.ball_star}s`));
          const cleaned = p.bag.filter((it) => !it || ITEM_CATALOG[it.id]?.slot !== 'namek_ball' || validStars.has(it.id));
          if (cleaned.length !== p.bag.length) {
            p.bag = cleaned;
          }
        }
      }
    }).catch(() => {});
  }

  unequipSlot(slotKey) {
    const p = this.player;
    const eq = p.equipped[slotKey];
    if (!eq) return;
    if (p.bag.length >= 20) {
      this.hud.pushBanner('Hành trang đã đầy, không thể tháo trang bị!', '#fca5a5');
      return;
    }
    p.bag.push(eq);
    p.equipped[slotKey] = null;
    this.recalcStats();
  }

  equipDetuCaitrang(bagIdx) {
    const p = this.player;
    if (!p.detu) {
      sound.playPunch();
      this.hud.pushBanner('Bạn chưa có Đệ Tử để mặc Cải Trang!', '#fca5a5');
      return false;
    }
    const item = p.bag[bagIdx];
    if (!item) return false;
    const def = ITEM_CATALOG[item.id];
    if (!def || def.slot !== 'caitrang') {
      this.hud.pushBanner('Đệ Tử chỉ có thể trang bị vật phẩm loại [Cải Trang]!', '#fca5a5');
      return false;
    }
    if (!p.detu.equipped) p.detu.equipped = { caitrang: null };
    const prev = p.detu.equipped.caitrang;
    p.detu.equipped.caitrang = item;
    if (prev) {
      p.bag[bagIdx] = prev;
    } else {
      p.bag.splice(bagIdx, 1);
    }
    this._preloadItemVisualAssets(item.id);
    this.recalcStats();
    sound.playHeal();
    this.hud.pushBanner(`Đệ Tử đã mặc [${def.name}]!`, '#67e8f9');
    return true;
  }

  unequipDetuCaitrang() {
    const p = this.player;
    const eq = p.detu?.equipped?.caitrang;
    if (!eq) return false;
    if (p.bag.length >= 20) {
      sound.playPunch();
      this.hud.pushBanner('Hành trang đã đầy, không thể tháo Cải Trang Đệ Tử!', '#fca5a5');
      return false;
    }
    p.bag.push(eq);
    p.detu.equipped.caitrang = null;
    this.recalcStats();
    sound.playClick();
    this.hud.pushBanner('Đã tháo Cải Trang Đệ Tử vào Hành Trang!', '#fde047');
    return true;
  }

  unlockDetu(godTier = false) {
    const p = this.player;
    const randPlanet = Math.floor(Math.random() * 3);
    p.detu = {
      name: godTier ? 'Đệ Tử Thần' : 'Đệ Tử Mabư',
      planet: randPlanet,
      power: godTier ? 250000 : 8000,
      baseMaxHp: godTier ? 18000 : 2800,
      maxHp: godTier ? 18000 : 2800,
      hp: godTier ? 18000 : 2800,
      baseAttack: godTier ? 650 : 95,
      attack: godTier ? 650 : 95,
      equipped: { caitrang: null },
      mode: 'attack',
      modeLabel: 'Tấn Công',
      x: p.x - 45,
      y: p.y,
      dir: 1,
      isMoving: false,
      isFlying: false,
      attackAnimTimer: 0,
      attackFrame: 0,
      atkTimer: 0
    };
    this.recalcStats();
    sound.playSuperSaiyan();
    this.hud.pushBanner(`Chúc mừng! Bạn đã thu nhận [${p.detu.name}] sát cánh chiến đấu!`, '#fde047');
  }

  toggleFusion(tier = 1) {
    const p = this.player;
    if (!p.detu) {
      this.hud.pushBanner('Bạn cần có Đệ Tử trước khi Hợp Thể Porata!', '#fca5a5');
      return;
    }
    p.isFused = !p.isFused;
    p.fusionTier = tier;
    this.recalcStats();
    p.hp = p.maxHp;
    p.ki = p.maxKi;
    sound.playSuperSaiyan();
    this.skillEffects.push({
      type: 'SolarFlash',
      x: p.x,
      y: p.y + 32,
      timer: 0,
      duration: 0.55
    });
    this.hud.pushBanner(
      p.isFused ? 'HỢP THỂ PORATA THÀNH CÔNG! Sức mạnh tăng bùng nổ!' : 'Đã tách Hợp Thể trở lại bình thường!',
      '#fde047'
    );
  }

  eatSenzu() {
    const p = this.player;
    if (p.senzuCount <= 0) {
      this.hud.pushBanner('Đã hết Đậu Thần! Hãy về Nhà Gôhan thu hoạch trên Cây Đậu Thần!', '#fca5a5');
      return;
    }
    if (this.hud.senzuFillH < 52.5) {
      this.hud.pushBanner('Đậu Thần đang hồi chiêu, vui lòng chờ giây lát!', '#fde047');
      return;
    }
    p.senzuCount--;
    this.hud.senzuFillH = 0;
    const healHp = Math.round(p.maxHp * 0.65);
    const healKi = Math.round(p.maxKi * 0.65);
    p.hp = Math.min(p.maxHp, p.hp + healHp);
    p.ki = Math.min(p.maxKi, p.ki + healKi);
    sound.playHeal();
    this.spawnFloatingText(p.x, p.y + 72, `+${formatNroNum(healHp)} HP  +${formatNroNum(healKi)} KI`, '#4ade80');
  }

  // ==================== MỞ KHÓA BÍ KÍP VÕ CÔNG & CỐT TRUYỆN CHUẨN NRO ====================
  unlockSkill(skillIdx, preferredSlot = -1) {
    const p = this.player;
    const planetKey = PLANET_DEFS[p.planet]?.key || 'traidat';
    const skills = PLANET_SKILLS[planetKey] || PLANET_SKILLS.traidat;
    const sk = skills[skillIdx];
    if (!sk) return null;

    if (!p.skillLevels) p.skillLevels = {};
    if ((p.skillLevels[sk.id] || 0) < 1) {
      p.skillLevels[sk.id] = 1;
    }

    if (!Array.isArray(p.skillLoadout) || p.skillLoadout.length !== 5) {
      p.skillLoadout = [0, -1, -1, -1, -1];
    }
    if (!p.skillLoadout.includes(skillIdx)) {
      if (preferredSlot >= 0 && preferredSlot < 5 && p.skillLoadout[preferredSlot] < 0) {
        p.skillLoadout[preferredSlot] = skillIdx;
      } else {
        const emptyIdx = p.skillLoadout.findIndex((v) => v === null || v === undefined || v < 0);
        if (emptyIdx >= 0) p.skillLoadout[emptyIdx] = skillIdx;
      }
    }
    return sk;
  }

  spawnKorinChallengeBoss() {
    if (this.currentMapId !== 11) return;
    const existing = this.monsters.find((m) => m.templateId === 'boss_than_meo' && !m.dead);
    if (existing) {
      this.selectedTarget = existing;
      return;
    }
    const tpl = MONSTER_TEMPLATES.boss_than_meo;
    const boss = {
      uid: `mob_11_korin_${Date.now()}`,
      targetKind: 'monster',
      templateId: 'boss_than_meo',
      name: tpl.name,
      renderType: tpl.renderType,
      frames: tpl.frames,
      nativeLeft: Boolean(tpl.nativeLeft),
      frameCount: 1,
      drawW: 38,
      drawH: 38,
      flyOffset: 0,
      scale: tpl.scale || 0.31,
      isBoss: true,
      noAutoRespawn: true,
      x: 420,
      y: 192,
      spawnX: 420,
      minX: 230,
      maxX: 470,
      dir: -1,
      speed: tpl.speed,
      maxHp: tpl.hp,
      hp: tpl.hp,
      attack: tpl.attack,
      exp: tpl.exp,
      gold: tpl.gold,
      dead: false,
      respawnTimer: 9999,
      respawnSec: 9999,
      stunTimer: 0,
      hurtTimer: 0,
      atkCooldown: 1.2
    };
    this.monsters.push(boss);
    this.selectedTarget = boss;
    sound.playSuperSaiyan();
    this.hud.pushBanner('Thần Mèo Karin bước ra tỷ thí! Hãy đánh bại Thần Mèo!', '#fde047');
  }

  advanceQuestEvent(eventType, targetId, amount = 1) {
    const p = this.player;
    const quest = STORY_QUESTS.find((q) => q.id === p.questId);
    if (!quest) return false;
    const stepIdx = p.questStep || 0;
    const curStep = quest.steps[stepIdx];
    if (!curStep) return false;

    const isElderMatch = curStep.type === 'talk_elder' && eventType === 'talk' && ['ong_gohan', 'ong_paragus', 'ong_moori'].includes(targetId);
    const isMasterMatch = curStep.type === 'talk_master' && eventType === 'talk' && ['quy_lao_kame', 'vua_vegeta', 'truong_lao_guru'].includes(targetId);
    const questAlias = eventType === 'kill' ? MONSTER_TEMPLATES[targetId]?.questTargetId : null;
    const isExactMatch = curStep.type === eventType && (curStep.targetId === targetId || (questAlias && curStep.targetId === questAlias));

    if (!isElderMatch && !isMasterMatch && !isExactMatch) return false;

    // Nếu bước nhiệm vụ này truyền thụ tuyệt kỹ Chưởng Khí số 2 (Quy Lão Kame / Vua Vegeta / Trưởng Lão Guru dạy Kamejoko / Antomic / Masenko!)
    if (curStep.unlockSkill2) {
      const learned = this.unlockSkill(1, 1);
      this.addItemToBag('ao_cam');
      const masterTitle = PLANET_DEFS[p.planet]?.masterName || 'Minh Sư';
      if (learned) {
        sound.playSuperSaiyan();
        this.hud.pushBanner(`${masterTitle} truyền thụ tuyệt kỹ [${learned.name} Cấp 1] vào Ô số 2 & tặng Áo Võ Phục!`, '#fde047');
      }
    }

    p.questProgress = Math.min(curStep.count, (p.questProgress || 0) + amount);
    if (p.questProgress >= curStep.count) {
      if (stepIdx < quest.steps.length - 1) {
        p.questStep = stepIdx + 1;
        p.questProgress = 0;
        const nextStep = quest.steps[p.questStep];
        sound.playCoin();
        this.hud.pushBanner(`Hoàn thành! Tiếp theo: ${nextStep.text}`, '#86efac');
        this.showStoryQuestGuide(true, 12);
      } else {
        this.completeCurrentQuest();
      }
    }
    return true;
  }

  completeCurrentQuest() {
    const p = this.player;
    const quest = STORY_QUESTS.find((q) => q.id === p.questId);
    if (!quest) return;

    p.gold += quest.reward.gold || 0;
    p.gem += quest.reward.gem || 0;
    p.power += quest.reward.power || 0;
    p.potential += quest.reward.power || 0;
    if (quest.reward.item) {
      this.addItemToBag(quest.reward.item);
    }

    sound.playCoin();
    this.hud.pushBanner(
      `Hoàn thành [${quest.title}]! +${formatNroNum(quest.reward.power)} SM & TN!`,
      '#fde047'
    );

    p.questId = quest.id + 1;
    p.questStep = 0;
    p.questProgress = 0;
    this.recalcStats();
    this.showStoryQuestGuide(true, 12);
  }

  onMonsterKilled(m) {
    this.advanceQuestEvent('kill', m.templateId, 1);

    const rawGround = this.getGroundTopAt(m.x);
    const groundY = rawGround > -100 ? rawGround : m.y;

    this.groundDrops.push({
      kind: 'gold',
      amount: m.gold + Math.floor(Math.random() * 50),
      icon: 'hud/giaodientrong/vang.png',
      x: m.x - 10,
      y: groundY,
      ttl: 25
    });

    if (m.templateId === 'moc_nhan') return;

    const tpl = MONSTER_TEMPLATES[m.templateId];
    if (tpl?.guaranteedDrop && ITEM_CATALOG[tpl.guaranteedDrop]) {
      const gd = ITEM_CATALOG[tpl.guaranteedDrop];
      this.groundDrops.push({
        kind: 'item',
        itemId: gd.id,
        icon: gd.icon,
        label: gd.name,
        x: m.x,
        y: groundY,
        ttl: 45
      });
    }

    // Khủng Long rơi Đùi Gà chuẩn nhiệm vụ "Thu thập 10 Đùi Gà" của Ngọc Rồng Online!
    if (MONSTER_TEMPLATES[m.templateId]?.dropsMeat) {
      const meatCount = pQuestNeedsMeat(this.player) ? 2 : 1;
      for (let k = 0; k < meatCount; k++) {
        this.groundDrops.push({
          kind: 'meat_drop',
          icon: 'map/traidat/chung/trangtri/duiga.png',
          label: 'Đùi Gà',
          x: m.x + 12 + k * 18,
          y: groundY,
          ttl: 35
        });
      }
    }

    const roll = Math.random();
    if (m.isBoss || roll < 0.12) {
      const dbStars = m.isBoss ? [1, 2, 3, 4, 5, 6, 7] : [4, 5, 6, 7];
      const star = dbStars[Math.floor(Math.random() * dbStars.length)];
      this.groundDrops.push({
        kind: 'item',
        itemId: `nr_${star}s`,
        icon: `vatpham/vatphamgame/ngocrong/nr${star}s.png`,
        label: `Ngọc Rồng ${star} Sao`,
        x: m.x + 18,
        y: groundY,
        ttl: 35
      });
    } else if (roll < 0.26) {
      const crystals = ['da_pha_le_dame', 'da_pha_le_hp', 'da_pha_le_ki'];
      const cid = crystals[Math.floor(Math.random() * crystals.length)];
      this.groundDrops.push({
        kind: 'item',
        itemId: cid,
        icon: ITEM_CATALOG[cid].icon,
        label: ITEM_CATALOG[cid].name,
        x: m.x + 14,
        y: groundY,
        ttl: 28
      });
    }
  }

  // Bay xuyên hành tinh bằng Tàu Vũ Trụ Capsule chuẩn Ngọc Rồng Online!
  flyBySpaceship(targetMapId, spawnX, spawnY) {
    if (this.isCarryingNamekBall()) {
      sound.playPunch();
      this.hud.pushBanner('Đang mang Ngọc Rồng Namek! Không thể bay Tàu Vũ Trụ hay Capsule, buộc phải chạy bộ qua map!', '#fca5a5');
      return;
    }
    const p = this.player;
    p.vx = 0;
    p.vy = 0;
    p.moveTargetX = null;
    p.moveTargetY = null;
    sound.playAirship();
    this.spaceshipAnim = {
      phase: 'takeoff',
      x: p.x,
      y: p.y,
      timer: 0,
      targetMapId,
      spawnX,
      spawnY
    };
  }

  _resolveToriMap(mapCfg) {
    if (!mapCfg) return null;
    return (mapCfg.toriMapId !== undefined ? getToriMap(mapCfg.toriMapId) : null)
      || (mapCfg.teaMobiMapId !== undefined ? getToriMap(mapCfg.teaMobiMapId) : null)
      || getToriMap(mapCfg.id)
      || getToriMapByName(mapCfg.name);
  }

  _collectMapAssetPaths(mapCfg) {
    const paths = new Set();
    if (!mapCfg) return [];
    const toriMap = this._resolveToriMap(mapCfg);

    if (toriMap) {
      if (toriMap.tiles && toriMap.tileID && toriMap.tileID !== 13) {
        const seenTiles = new Set();
        for (let i = 0; i < toriMap.tiles.length; i++) {
          const tv = toriMap.tiles[i];
          if (tv > 0 && !(toriMap.tileID === 1 && tv === 39) && !seenTiles.has(tv)) {
            seenTiles.add(tv);
            paths.add(`tile/${toriMap.tileID}_${tv}.png`);
          }
        }
      }
      if (toriMap.bgItems) {
        for (let i = 0; i < toriMap.bgItems.length; i++) {
          const tpl = BG_ITEM_TEMPLATES[toriMap.bgItems[i].id];
          if (tpl) paths.add(`bgItem/${tpl.idImage}.png`);
        }
      }
    }

    if (mapCfg.id === 0 || toriMap?.id === 21) {
      for (let i = 1; i <= 4; i++) paths.add(`hieuung/hieuungmap/lua${i}.png`);
    }
    const bgDef = this._getBgDefinition(mapCfg, toriMap);
    if (bgDef.sun) paths.add(bgDef.sun.path);
    for (let i = 0; i < bgDef.layers.length; i++) paths.add(bgDef.layers[i].path);

    for (const n of mapCfg.npcs || []) {
      if (n.tex) paths.add(n.tex);
      if (n.kind === 'modular' && n.folder) {
        paths.add(`nhanvat/npc/${n.folder}/chan.png`);
        paths.add(`nhanvat/npc/${n.folder}/than.png`);
        paths.add(`nhanvat/npc/${n.folder}/dau.png`);
      }
      if (n.kind === 'senzu_tree') {
        const lv = Math.min(10, Math.max(1, this.player?.senzuCount || 5));
        paths.add(`nhanvat/npc/dau_traidat/caydau${lv}.png`);
      }
    }

    const addMobTex = (tpl) => {
      if (!tpl) return;
      if (tpl.idleTex) paths.add(tpl.idleTex);
      if (tpl.hitTex) paths.add(tpl.hitTex);
      if (tpl.frames) tpl.frames.forEach((f) => paths.add(f));
      if (tpl.sheet) paths.add(tpl.sheet);
      if (tpl.caitrangKey) {
        const b = `nhanvat/caitrang/${tpl.caitrangKey}/`;
        paths.add(`${b}daudung.png`);
        paths.add(`${b}thandung.png`);
        paths.add(`${b}chandung.png`);
        paths.add(`${b}dauchay.png`);
        for (let k = 1; k <= 5; k++) {
          paths.add(`${b}thanchay (${k}).png`);
          paths.add(`${b}chanchay (${k}).png`);
        }
      }
    };
    for (const m of mapCfg.monsters || []) {
      const tpl = MONSTER_TEMPLATES[m.template];
      addMobTex(tpl);
      if (tpl?.nextForm) addMobTex(MONSTER_TEMPLATES[tpl.nextForm]);
    }
    return [...paths];
  }

  get currentMap() {
    return MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];
  }

  changeMap(targetMapId, spawnX, spawnY, withPodLanding = false) {
    const mapCfg = MAPS_CONFIG[targetMapId];
    if (!mapCfg) return;

    this.currentMapId = targetMapId;
    this.player.mapId = targetMapId;
    const rawSpawnX = spawnX ?? mapCfg.defaultSpawn?.x ?? Math.round(mapCfg.width * 0.5);
    this.player.x = Math.max(40, Math.min(mapCfg.width - 40, rawSpawnX));
    const gTopCue = typeof spawnY === 'number'
      ? this.getGroundTopAt(this.player.x, mapCfg, spawnY + 12)
      : -500;
    const gTop = gTopCue > 24 ? gTopCue : this.getGroundTopAt(this.player.x, mapCfg, null);
    this.player.y = (typeof spawnY === 'number' && spawnY > gTop + 40)
      ? Math.min(mapCfg.height - 95, spawnY)
      : (gTop > 24 ? gTop : (mapCfg.defaultSpawn?.y || 144));
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.isFlying = false;
    this.player.onGround = this.player.y === gTop;
    this.player.moveTargetX = null;
    this.player.moveTargetY = null;
    this.pendingInteractNpc = null;
    this.pendingWaypoint = null;
    this.worldZoom = this.getWorldZoom(mapCfg);

    if (this.player.detu) {
      this.player.detu.x = this.player.x - 45;
      this.player.detu.y = this.player.y;
    }
    this.petFollower.x = this.player.x - 36;
    this.petFollower.y = this.player.y;

    // Nếu người chơi dùng Capsule bay thẳng sang Thế Giới Tương Lai (30) ở bước gặp Calích
    if (targetMapId === 30) {
      const q = STORY_QUESTS.find((it) => it.id === this.player.questId);
      const curStep = q?.steps?.[this.player.questStep || 0];
      if (curStep && curStep.type === 'talk' && curStep.targetId === 'calich') {
        this.advanceQuestEvent('talk', 'calich', 1);
      }
    }

    this._preloadMap(mapCfg, 0.45);

    if (withPodLanding) {
      this.spaceshipAnim = {
        phase: 'landing',
        x: this.player.x,
        y: this.player.y + 340,
        targetY: this.player.y,
        timer: -0.50
      };
    } else {
      this.spaceshipAnim = null;
    }

    this.loadMapEntities(targetMapId, false);
    this.updateCamera(1);
    sound.playJump();
    if (this.hud) {
      this.hud.syncGlobalDragonState('earth', this.dragonSyncState?.earth);
      this.hud.syncGlobalDragonState('namek', this.dragonSyncState?.namek);
    }
  }

  _preloadMap(mapCfg, minWait = 0) {
    const seq = ++this._mapPreloadSeq;
    this.mapTransitionLabel = mapCfg.name;
    this.mapTransitionMinWait = minWait;
    this.mapTransitionTimer = this.mapTransitionMaxWait = 2.5;
    this._mapPreloadDone = false;
    assets.preloadBatch(this._collectMapAssetPaths(mapCfg)).catch(() => {}).finally(() => {
      if (this._mapPreloadSeq === seq) this._mapPreloadDone = true;
    });
  }

  loadMapEntities(mapId, preloadExtra = true) {
    const mapCfg = MAPS_CONFIG[mapId] || MAPS_CONFIG[0];
    this.selectedTarget = null;
    this.groundDrops = [];
    this.projectiles = [];
    this.skillEffects = [];

    if (preloadExtra) this._preloadMap(mapCfg);

    this.npcs = (mapCfg.npcs || []).map((n) => {
      const cueY = typeof n.y === 'number' ? n.y + 12 : null;
      const gTopCue = this.getGroundTopAt(n.x, mapCfg, cueY);
      const gTop = gTopCue > 24 ? gTopCue : this.getGroundTopAt(n.x, mapCfg, null);
      return {
        ...n,
        targetKind: 'npc',
        y: gTop > 24 ? gTop : (n.y || mapCfg.defaultSpawn?.y || 144)
      };
    });

    this.monsters = (mapCfg.monsters || []).map((m, idx) => {
      const tpl = MONSTER_TEMPLATES[m.template];
      const cueY = typeof m.y === 'number' ? m.y + 12 : null;
      const rawGround = this.getGroundTopAt(m.x, mapCfg, cueY);
      const groundY = rawGround > 24
        ? rawGround
        : (this.getGroundTopAt(m.x, mapCfg, null) > 24 ? this.getGroundTopAt(m.x, mapCfg, null) : (mapCfg.defaultSpawn?.y || 144));
      return {
        uid: `mob_${mapId}_${idx}`,
        targetKind: 'monster',
        templateId: m.template,
        name: tpl.name,
        renderType: tpl.renderType,
        idleTex: tpl.idleTex || null,
        hitTex: tpl.hitTex || null,
        frames: tpl.frames || null,
        sheet: tpl.sheet || null,
        nativeLeft: Boolean(tpl.nativeLeft),
        frameCount: tpl.frameCount || 1,
        drawW: tpl.drawW || 38,
        drawH: tpl.drawH || 38,
        flyOffset: tpl.flyOffset || 0,
        caitrangKey: tpl.caitrangKey || null,
        auraColor: tpl.auraColor || null,
        scale: tpl.scale || 0.4,
        isBoss: Boolean(tpl.isBoss),
        x: m.x,
        y: groundY + (tpl.flyOffset || 0),
        spawnX: m.x,
        minX: m.minX,
        maxX: m.maxX,
        dir: idx % 2 === 0 ? -1 : 1,
        speed: tpl.speed ?? 48,
        maxHp: tpl.hp,
        hp: tpl.hp,
        attack: tpl.attack,
        exp: tpl.exp,
        gold: tpl.gold,
        dead: false,
        respawnTimer: 0,
        respawnSec: tpl.respawnSec || 7,
        stunTimer: 0,
        hurtTimer: 0,
        atkCooldown: 1.5
      };
    });
  }

  getGroundTopAt(wx, mapCfgOverride = null, curWy = null) {
    const mapCfg = mapCfgOverride || MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];
    const toriMap = this._resolveToriMap(mapCfg);

    if (toriMap) {
      const tileGround = getToriTouchY(toriMap, wx, curWy);
      if (typeof tileGround === 'number' && tileGround > 0) {
        return tileGround;
      }
      if (toriMap._groundTops) {
        return -500;
      }
    }

    let found = false;
    let bestTop = -500;
    if (mapCfg.hitboxes && mapCfg.hitboxes.length > 0) {
      for (let i = 0; i < mapCfg.hitboxes.length; i++) {
        const hb = mapCfg.hitboxes[i];
        if (wx >= hb.x && wx <= hb.x + hb.w) {
          const top = hb.y + hb.h;
          if (curWy === null || curWy === undefined || top <= curWy + 24) {
            bestTop = Math.max(bestTop, top);
            found = true;
          }
        }
      }
    }
    return (found && bestTop > -200) ? bestTop : (mapCfg.defaultSpawn?.y || 144);
  }

  // ==================== CHIẾN ĐẤU & KỸ NĂNG ====================
  cycleTarget() {
    const candidates = [
      ...this.monsters.filter((m) => !m.dead && Math.abs(m.x - this.player.x) < 620),
      ...this.npcs.filter((n) => Math.abs(n.x - this.player.x) < 420)
    ];
    if (candidates.length === 0) {
      this.selectedTarget = null;
      return;
    }
    const curIdx = candidates.indexOf(this.selectedTarget);
    this.selectedTarget = candidates[(curIdx + 1) % candidates.length];
  }

  findNearestTarget() {
    let best = null;
    let bestDist = 480;
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (m.dead) continue;
      const d = Math.hypot(m.x - this.player.x, m.y - this.player.y);
      if (d < bestDist) {
        bestDist = d;
        best = m;
      }
    }
    if (best) return best;

    for (let i = 0; i < this.npcs.length; i++) {
      const n = this.npcs[i];
      const d = Math.hypot(n.x - this.player.x, n.y - this.player.y);
      if (d < 160) return n;
    }
    return null;
  }

  handlePrimaryAction() {
    if (this.hud.npcDialog || this.hud.shenronActive) return;

    // Nếu đang đứng ngay trước cửa ra/vào nhà mà chưa khoá mục tiêu quái thì cho qua cửa luôn!
    const mapCfg = MAPS_CONFIG[this.currentMapId];
    const doorWp = mapCfg?.waypoints.find(
      (w) => w.kind === 'door' && w.doorRangeX && this.player.x >= w.doorRangeX[0] && this.player.x <= w.doorRangeX[1]
    );
    if (doorWp && (!this.selectedTarget || (this.selectedTarget.targetKind === 'monster' && this.selectedTarget.dead))) {
      this.changeMap(doorWp.targetMapId, doorWp.targetX, doorWp.targetY);
      return;
    }

    if (!this.selectedTarget || (this.selectedTarget.targetKind === 'monster' && this.selectedTarget.dead)) {
      this.selectedTarget = this.findNearestTarget();
    }

    if (this.selectedTarget && this.selectedTarget.targetKind === 'npc') {
      const dist = Math.abs(this.selectedTarget.x - this.player.x);
      if (dist <= 115) {
        this.hud.openNpcDialog(this.selectedTarget);
      } else {
        this.player.moveTargetX = this.selectedTarget.x + (this.player.x < this.selectedTarget.x ? -55 : 55);
        this.pendingInteractNpc = this.selectedTarget;
      }
      return;
    }

    this.castSkillBySlot(this.player.activeSkillSlot || 0);
  }

  castSkillBySlot(slotIdx) {
    const p = this.player;
    const planetKey = PLANET_DEFS[p.planet]?.key || 'traidat';
    const skills = PLANET_SKILLS[planetKey] || PLANET_SKILLS.traidat;
    const skIdx = p.skillLoadout?.[slotIdx];
    if (skIdx === undefined || skIdx === null || skIdx < 0) {
      this.hud.pushBanner('Ô kỹ năng đang trống! Hãy bái sư Quy Lão Kame hoặc mở Tab Kỹ Năng để học chiêu!', '#fde047');
      return;
    }
    const skill = skills[skIdx];
    if (!skill) return;

    const skillLv = p.skillLevels?.[skill.id] || 0;
    if (skillLv < 1) {
      this.hud.pushBanner(`Bạn chưa mở khóa [${skill.name}]! Hãy học trong Tab Kỹ Năng!`, '#fca5a5');
      return;
    }

    if ((p.cooldowns[skill.id] || 0) > 0.02) return;

    if (p.ki < skill.kiCost) {
      this.hud.pushBanner('Không đủ KI! Hãy ăn Đậu Thần hoặc dùng Tái Tạo Năng Lượng!', '#fca5a5');
      return;
    }

    // Tự khoá quái gần nhất nếu chưa chọn quái
    if (!this.selectedTarget || this.selectedTarget.targetKind !== 'monster' || this.selectedTarget.dead) {
      const nearMob = this.monsters
        .filter((m) => !m.dead)
        .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
      if (nearMob && Math.abs(nearMob.x - p.x) < 620) {
        this.selectedTarget = nearMob;
      }
    }

    const targetMob = this.selectedTarget?.targetKind === 'monster' && !this.selectedTarget.dead
      ? this.selectedTarget
      : null;

    // Nếu đòn cận chiến mà đứng xa mục tiêu -> lao nhanh vào tầm đánh
    if (skill.type === 'melee' && targetMob) {
      const dist = Math.hypot(targetMob.x - p.x, targetMob.y - p.y);
      if (dist > skill.range + 22) {
        p.moveTargetX = targetMob.x + (p.x < targetMob.x ? -52 : 52);
        p.dir = targetMob.x >= p.x ? 1 : -1;
        return;
      }
    }

    p.ki -= skill.kiCost;
    p.cooldowns[skill.id] = skill.cd;
    const lvMult = 1 + (skillLv - 1) * 0.15;

    if (targetMob) {
      p.dir = targetMob.x >= p.x ? 1 : -1;
    }

    // Xử lý từng loại chiêu thức chuẩn Dragon Boy
    if (skill.type === 'melee') {
      p.attackAnimTimer = 0.28;
      p.attackFrame = (p.attackFrame + 1) % 5;
      sound.playPunch();

      const hitTargets = this.monsters.filter(
        (m) => !m.dead && Math.abs(m.x - (p.x + p.dir * 38)) <= 76 && Math.abs(m.y - p.y) <= 85
      );
      hitTargets.forEach((m) => {
        this.applyDamageToMonster(m, p.attack * skill.mult * lvMult);
        this.skillEffects.push({ type: 'HitSpark', x: m.x, y: m.y + 28, timer: 0, duration: 0.25 });
      });
    } else if (skill.type === 'beam') {
      p.attackAnimTimer = 0.42;
      sound.playBeam(p.planet);
      const tx = targetMob ? targetMob.x : p.x + p.dir * 420;
      const ty = targetMob ? targetMob.y + 18 : p.y + 20;
      const angle = Math.atan2(ty - (p.y + 20), tx - (p.x + p.dir * 16));
      this.projectiles.push({
        kind: 'beam',
        startX: p.x + p.dir * 16,
        startY: p.y + 20,
        x: p.x + p.dir * 16,
        y: p.y + 20,
        vx: Math.cos(angle) * 860,
        vy: Math.sin(angle) * 860,
        color: skill.color || '#38bdf8',
        core: skill.core || '#ffffff',
        dmg: p.attack * skill.mult * lvMult,
        ttl: 0.65,
        hitSet: new Set()
      });
    } else if (skill.type === 'solar') {
      sound.playSolarFlare();
      this.skillEffects.push({ type: 'SolarFlash', x: p.x, y: p.y + 26, timer: 0, duration: 0.6 });
      this.monsters.forEach((m) => {
        if (!m.dead && Math.hypot(m.x - p.x, m.y - p.y) <= skill.range) {
          m.stunTimer = 4.0;
          this.applyDamageToMonster(m, p.attack * skill.mult * lvMult);
          this.spawnFloatingText(m.x, m.y + 44, 'CHOÁNG!', '#fde047');
        }
      });
    } else if (skill.type === 'spirit') {
      sound.playBeam(p.planet);
      const tx = targetMob ? targetMob.x : p.x + p.dir * 260;
      const ty = targetMob ? targetMob.y + 16 : p.y + 16;
      this.projectiles.push({
        kind: 'orb',
        x: p.x,
        y: p.y + 72,
        vx: (tx - p.x) * 1.9,
        vy: (ty - (p.y + 72)) * 1.9,
        color: skill.color || '#60a5fa',
        dmg: p.attack * skill.mult * lvMult,
        aoe: 150,
        ttl: 0.58
      });
    } else if (skill.type === 'transform') {
      p.tempTransformKey = p.tempTransformKey === skill.caitrang ? null : skill.caitrang;
      p.tempTransformTimer = p.tempTransformKey ? 45 : 0;
      this.recalcStats();
      p.hp = p.maxHp;
      sound.playSuperSaiyan();
      this.skillEffects.push({ type: 'SolarFlash', x: p.x, y: p.y + 22, timer: 0, duration: 0.5 });
      this.hud.pushBanner(
        p.tempTransformKey ? `Biến hình [${skill.name}]! Sức chiến đấu tăng vọt!` : 'Đã thu hồi trạng thái Biến Hình.',
        '#fde047'
      );
    } else if (skill.type === 'charge') {
      p.isCharging = true;
      setTimeout(() => { p.isCharging = false; }, 900);
      const addHp = Math.round(p.maxHp * 0.58);
      const addKi = Math.round(p.maxKi * 0.65);
      p.hp = Math.min(p.maxHp, p.hp + addHp);
      p.ki = Math.min(p.maxKi, p.ki + addKi);
      sound.playAuraCharge();
      this.spawnFloatingText(p.x, p.y + 48, `+${formatNroNum(addHp)} HP / +${formatNroNum(addKi)} KI`, '#67e8f9');
    } else if (skill.type === 'shield') {
      p.shieldTimer = 8.5;
      sound.playHeal();
      this.hud.pushBanner('Khiên Năng Lượng kích hoạt (Giảm 75% sát thương trong 8.5s)!', '#67e8f9');
    } else if (skill.type === 'tele') {
      if (targetMob) {
        this.skillEffects.push({ type: 'Tele', x: p.x, y: p.y, timer: 0, duration: 0.25 });
        p.x = targetMob.x - p.dir * 26;
        p.y = targetMob.y;
        sound.playJump();
        this.applyDamageToMonster(targetMob, p.attack * skill.mult * lvMult, true);
        this.skillEffects.push({ type: 'HitSpark', x: targetMob.x, y: targetMob.y + 18, timer: 0, duration: 0.3 });
      }
    } else if (skill.type === 'whistle') {
      p.buffs.hp = 180;
      this.recalcStats();
      p.hp = p.maxHp;
      sound.playHeal();
      this.hud.pushBanner('Huýt Sáo! Tăng mạnh sinh lực tối đa!', '#86efac');
    } else if (skill.type === 'egg') {
      this.unlockDetu(false);
    } else if (skill.type === 'sleep') {
      // Thôi miên (DataNRO #22): Ru ngủ kẻ thù 5s..11s, đòn tiếp theo gây x2.2 sát thương!
      const m = targetMob || this.monsters.find((it) => !it.dead && Math.hypot(it.x - p.x, it.y - p.y) < 380);
      sound.playSolarFlare();
      if (m) {
        m.sleepTimer = 4.5 + skillLv;
        this.spawnFloatingText(m.x, m.y + 72, `💤 THÔI MIÊN (${Math.round(m.sleepTimer)}s)!`, '#c084fc');
        this.skillEffects.push({ type: 'SolarFlash', x: m.x, y: m.y + 30, timer: 0, duration: 0.45 });
      }
    } else if (skill.type === 'socola') {
      // Biến Sôcôla (DataNRO #18): Biến quái/BOSS thành viên Sôcôla bất lực & nhận +65% sát thương!
      const m = targetMob || this.monsters.find((it) => !it.dead && Math.hypot(it.x - p.x, it.y - p.y) < 420);
      sound.playBeam(p.planet);
      if (m) {
        m.socolaTimer = 5.5 + skillLv;
        this.applyDamageToMonster(m, p.attack * skill.mult * lvMult);
        this.spawnFloatingText(m.x, m.y + 74, '🍫 HÓA SÔCÔLA!', '#f59e0b');
        this.skillEffects.push({ type: 'SolarFlash', x: m.x, y: m.y + 30, timer: 0, duration: 0.45 });
      }
    } else if (skill.type === 'bind') {
      // Trói (DataNRO #23): Khóa chặt mục tiêu bằng vòng năng lượng!
      const m = targetMob || this.monsters.find((it) => !it.dead && Math.hypot(it.x - p.x, it.y - p.y) < 400);
      sound.playSolarFlare();
      if (m) {
        m.bindTimer = 4.5 + skillLv;
        this.applyDamageToMonster(m, p.attack * skill.mult * lvMult);
        this.spawnFloatingText(m.x, m.y + 72, `⛓️ TRÓI CHẶT (${Math.round(m.bindTimer)}s)!`, '#fde047');
      }
    } else if (skill.type === 'barrage') {
      // Liên hoàn / Cađíc liên hoàn chưởng (DataNRO #17 & #25): Bắn loạt cầu năng lượng dồn dập!
      p.attackAnimTimer = 0.55;
      sound.playBeam(p.planet);
      const tx = targetMob ? targetMob.x : p.x + p.dir * 380;
      const ty = targetMob ? targetMob.y + 26 : p.y + 28;
      for (let b = 0; b < 5; b++) {
        const spreadY = (b - 2) * 18;
        const ang = Math.atan2((ty + spreadY) - (p.y + 34), tx - (p.x + p.dir * 20));
        this.projectiles.push({
          kind: 'beam',
          startX: p.x + p.dir * 20,
          startY: p.y + 34 + spreadY * 0.4,
          x: p.x + p.dir * 20 - b * p.dir * 26,
          y: p.y + 34 + spreadY * 0.4,
          vx: Math.cos(ang) * 920,
          vy: Math.sin(ang) * 920,
          color: skill.color || '#facc15',
          core: skill.core || '#ffffff',
          dmg: (p.attack * skill.mult * lvMult) / 3.2,
          ttl: 0.72,
          hitSet: new Set()
        });
      }
    } else if (skill.type === 'super_beam') {
      // Super Kamejoko (DataNRO Skill 9 #24): Đại chưởng lực cực đại xuyên màn hình!
      p.attackAnimTimer = 0.62;
      sound.playSuperSaiyan();
      sound.playBeam(0);
      const tx = targetMob ? targetMob.x : p.x + p.dir * 560;
      const ty = targetMob ? targetMob.y + 28 : p.y + 32;
      const angle = Math.atan2(ty - (p.y + 32), tx - (p.x + p.dir * 24));
      this.skillEffects.push({ type: 'SolarFlash', x: p.x + p.dir * 28, y: p.y + 34, timer: 0, duration: 0.4 });
      for (const offY of [-12, 0, 12]) {
        this.projectiles.push({
          kind: 'beam',
          startX: p.x + p.dir * 24,
          startY: p.y + 32 + offY,
          x: p.x + p.dir * 24,
          y: p.y + 32 + offY,
          vx: Math.cos(angle) * 980,
          vy: Math.sin(angle) * 980,
          color: skill.color || '#2563eb',
          core: '#ffffff',
          dmg: (p.attack * skill.mult * lvMult) / 2.2,
          ttl: 0.78,
          hitSet: new Set()
        });
      }
    } else if (skill.type === 'mafuba') {
      // Ma phong ba (DataNRO Skill 9 #26): Lốc xoáy phong ấn rút máu chuẩn cực mạnh!
      sound.playSuperSaiyan();
      const m = targetMob || this.monsters.find((it) => !it.dead && Math.hypot(it.x - p.x, it.y - p.y) < 480);
      if (m) {
        m.bindTimer = 4.5;
        const trueBonus = Math.round(p.maxHp * (0.25 + skillLv * 0.08));
        this.applyDamageToMonster(m, p.attack * skill.mult * lvMult + trueBonus, true);
        this.skillEffects.push({ type: 'Explosion', x: m.x, y: m.y + 34, timer: 0, duration: 0.55, big: true });
        this.spawnFloatingText(m.x, m.y + 78, '🏺 MA PHONG BA!', '#34d399');
      }
    }
  }

  applyDamageToMonster(m, rawDmg, forceCrit = false) {
    if (!m || m.dead) return;
    const p = this.player;
    const wokeFromSleep = (m.sleepTimer || 0) > 0;
    if (wokeFromSleep) {
      m.sleepTimer = 0;
    }
    const debuffMult = (wokeFromSleep ? 2.2 : 1) * ((m.socolaTimer || 0) > 0 ? 1.65 : 1);
    const isCrit = forceCrit || wokeFromSleep || Math.random() * 100 < p.crit;
    const finalDmg = Math.max(1, Math.round(rawDmg * debuffMult * (isCrit ? 1.85 : 1) * (0.94 + Math.random() * 0.12)));

    m.hp = Math.max(0, m.hp - finalDmg);
    m.hurtTimer = 0.18;

    // Cộng Sức mạnh & Tiềm năng nhân với Hệ Số Máy Chủ DataNRO (expRate), Bonus Bản Đồ & Cải Trang/Pet (tnsmPct)!
    const curMapCfg = MAPS_CONFIG[this.currentMapId];
    const expMult = (this.serverCfg?.expRate || 1) * (curMapCfg?.expBonus || 1) * (1 + (p.tnsmPct || 0) / 100);
    const gainSm = Math.max(8, Math.round(finalDmg * 0.45 * expMult));
    p.power += gainSm;
    p.potential += gainSm;

    this.spawnFloatingText(
      m.x + (Math.random() * 20 - 10),
      m.y + 56,
      isCrit ? `CHÍ MẠNG -${formatNroNum(finalDmg)}` : `-${formatNroNum(finalDmg)}`,
      isCrit ? '#facc15' : '#ffffff'
    );
    this.spawnFloatingText(p.x, p.y + 78, `+${formatNroNum(gainSm)} TNSM`, '#86efac');

    if (m.hp <= 0) {
      const curTpl = MONSTER_TEMPLATES[m.templateId];
      sound.playExplosion();
      this.skillEffects.push({ type: 'Explosion', x: m.x, y: m.y + 24, timer: 0, duration: 0.4 });
      this.onMonsterKilled(m);

      // CƠ CHẾ BIẾN HÌNH LIÊN TIẾP TRÊN CHIẾN TRƯỜNG (Fide Cấp 1 -> 2 -> 3, Xên Hoàn Thiện -> Siêu Bọ Hùng, Black -> Rosé!)
      if (curTpl?.nextForm && MONSTER_TEMPLATES[curTpl.nextForm]) {
        const nextTpl = MONSTER_TEMPLATES[curTpl.nextForm];
        m.templateId = nextTpl.id;
        m.name = nextTpl.name;
        m.renderType = nextTpl.renderType;
        m.frames = nextTpl.frames || null;
        m.sheet = nextTpl.sheet || null;
        m.caitrangKey = nextTpl.caitrangKey || null;
        m.auraColor = nextTpl.auraColor || null;
        m.nativeLeft = Boolean(nextTpl.nativeLeft);
        m.scale = nextTpl.scale || 0.62;
        m.maxHp = nextTpl.hp;
        m.hp = nextTpl.hp;
        m.attack = nextTpl.attack;
        m.exp = nextTpl.exp;
        m.gold = nextTpl.gold;
        m.speed = nextTpl.speed || 76;
        m.respawnSec = nextTpl.respawnSec || 18;
        m.resetForm = nextTpl.resetForm || null;
        m.dead = false;
        m.stunTimer = 0.65;
        sound.playSuperSaiyan();
        this.skillEffects.push({ type: 'SolarFlash', x: m.x, y: m.y + 38, timer: 0, duration: 0.55 });
        this.hud.pushBanner(`⚠️ BOSS BIẾN HÌNH: [${nextTpl.name}] trỗi dậy!`, '#fde047');
        return;
      }

      m.resetForm = curTpl?.resetForm || null;
      m.dead = true;
      m.respawnTimer = m.respawnSec;
    }
  }

  spawnFloatingText(wx, wy, text, color = '#ffffff') {
    this.floatingTexts.push({ x: wx, y: wy, text, color, ttl: 1.05 });
    if (this.floatingTexts.length > 28) this.floatingTexts.shift();
  }

  // ==================== VÒNG LẶP VẬT LÝ & AI (60 FPS) ====================
  update(dt) {
    this.animClock += dt;
    const p = this.player;
    const mapCfg = MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];

    if (this.mapTransitionTimer > 0) {
      this.mapTransitionMinWait = Math.max(0, (this.mapTransitionMinWait || 0) - dt);
      this.mapTransitionMaxWait = Math.max(0, (this.mapTransitionMaxWait || 0) - dt);
      if ((this._mapPreloadDone && this.mapTransitionMinWait <= 0) || this.mapTransitionMaxWait <= 0) {
        this.mapTransitionTimer = 0;
      } else {
        this.mapTransitionTimer = Math.max(this.mapTransitionMinWait, this.mapTransitionMaxWait);
      }
      return; // Đang hiện màn hình đen "Xin chờ..." chuẩn ManHinhSplash thì tạm dừng vật lý!
    }

    // Hoạt cảnh Tàu Vũ Trụ Capsule cất cánh / hạ cánh chuẩn Ngọc Rồng Online!
    if (this.spaceshipAnim) {
      const sa = this.spaceshipAnim;
      sa.timer += dt;
      if (sa.phase === 'takeoff') {
        sa.y += 680 * dt;
        if (sa.timer >= 0.52) {
          const destMap = sa.targetMapId;
          const dx = sa.spawnX;
          const dy = sa.spawnY;
          this.spaceshipAnim = null;
          this.changeMap(destMap, dx, dy, true);
        }
        return;
      }
      if (sa.phase === 'landing') {
        if (sa.y > sa.targetY) {
          sa.y = Math.max(sa.targetY, sa.y - 620 * dt);
          if (sa.y === sa.targetY) sound.playExplosion();
          return;
        }
        if (sa.timer >= 0.48) {
          this.spaceshipAnim = null;
        }
        return;
      }
    }

    // Giảm hồi chiêu & hiệu lực buff
    Object.keys(p.cooldowns).forEach((k) => {
      if (p.cooldowns[k] > 0) p.cooldowns[k] = Math.max(0, p.cooldowns[k] - dt);
    });
    if (p.attackAnimTimer > 0) p.attackAnimTimer = Math.max(0, p.attackAnimTimer - dt);
    if (p.shieldTimer > 0) p.shieldTimer = Math.max(0, p.shieldTimer - dt);
    if (p.tempTransformTimer > 0) {
      p.tempTransformTimer -= dt;
      if (p.tempTransformTimer <= 0) {
        p.tempTransformKey = null;
        this.recalcStats();
      }
    }
    ['atk', 'hp', 'ki'].forEach((bk) => {
      if (p.buffs[bk] > 0) {
        p.buffs[bk] = Math.max(0, p.buffs[bk] - dt);
        if (p.buffs[bk] === 0) this.recalcStats();
      }
    });
    if (p.chatBubble) {
      p.chatBubble.ttl -= dt;
      if (p.chatBubble.ttl <= 0) p.chatBubble = null;
    }

    // Đồng bộ định kỳ Rồng Thần toàn server (phòng trường hợp Realtime trễ + auto nhặt Ngọc Rồng Namek trên map)
    this._dragonPollTimer = (this._dragonPollTimer || 0) + dt;
    if (this._dragonPollTimer >= 5.5) {
      this._dragonPollTimer = 0;
      this._syncShenronFromServer();
    }

    if (Array.isArray(this.namekBalls) && p.hp > 0) {
      for (let bi = 0; bi < this.namekBalls.length; bi++) {
        const nb = this.namekBalls[bi];
        if (!nb || nb.holder_name || nb.map_id !== this.currentMapId) continue;
        if (this._pickingNamekStars.has(nb.ball_star)) continue;
        const bx = nb.pos_x || 420;
        const by = this.getGroundTopAt(bx, mapCfg, nb.pos_y) > 24 ? this.getGroundTopAt(bx, mapCfg, nb.pos_y) : (nb.pos_y || p.y);
        if (Math.hypot(bx - p.x, by - p.y) < 58) {
          if (p.bag.length >= 20) {
            this.hud.pushBanner('Hành trang đã đầy, không thể nhặt Ngọc Rồng Namek!', '#fca5a5');
          } else {
            this._pickingNamekStars.add(nb.ball_star);
            requestPickupNamekBall(nb.ball_star, p.name, this.currentMapId).then((res) => {
              this._pickingNamekStars.delete(nb.ball_star);
              if (res?.ok) {
                nb.holder_name = p.name;
                this._lastNamekPickupAt = Date.now();
                this.addItemToBag(`nr_nm_${nb.ball_star}s`);
                sound.playCoin();
                this.hud.pushBanner(`Nhặt được Ngọc Namek ${nb.ball_star}★! Đã bật cờ PK & khóa Capsule bay nhanh!`, '#86efac');
              } else if (res?.error) {
                this.hud.pushBanner(res.error, '#fca5a5');
                this._syncShenronFromServer();
              }
            });
          }
        }
      }
    }

    // Gồng KI bằng phím L / G
    p.isCharging = Boolean(this.keys['KeyL'] || this.keys['KeyG']);
    if (p.isCharging && !this.hud.chatOpen) {
      p.ki = Math.min(p.maxKi, p.ki + p.maxKi * 0.22 * dt);
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.08 * dt);
    }

    // Điều khiển di chuyển: Bàn phím + Joystick kéo thả 360 độ + Click chuột xuống đất
    const moveSpeed = (p.isFlying ? 295 : 245) * (1 + (p.speedPct || 0) / 100);
    let inputX = 0;
    let inputY = 0;

    if (!this.hud.chatOpen && !this.hud.shenronActive) {
      if (this.keys['ArrowLeft'] || this.keys['KeyA']) inputX -= 1;
      if (this.keys['ArrowRight'] || this.keys['KeyD']) inputX += 1;
      if (this.keys['ArrowUp'] || this.keys['KeyW']) inputY += 1;
      if (this.keys['ArrowDown'] || this.keys['KeyS']) inputY -= 1;

      // Đọc vị trí kéo nút điều hướng Joystick chuẩn ThaoTac.java dòng 511-543
      if (this.hud.joystickActive) {
        const jdx = this.hud.joystickDx;
        const jdy = this.hud.joystickDy;
        if (Math.abs(jdx) > JOYSTICK_NGUONG) {
          inputX = Math.max(-1, Math.min(1, jdx / (JOYSTICK_R_NGOAI * 0.78)));
        }
        if (Math.abs(jdy) > JOYSTICK_NGUONG) {
          inputY = Math.max(-1, Math.min(1, jdy / (JOYSTICK_R_NGOAI * 0.78)));
        }
      }
    }

    if (inputX !== 0 || inputY !== 0) {
      p.moveTargetX = null;
      p.moveTargetY = null;
      this.pendingInteractNpc = null;
      this.pendingWaypoint = null;
    }

    if (inputX !== 0) {
      p.vx = inputX * moveSpeed;
      p.dir = inputX > 0 ? 1 : -1;
    } else if (p.moveTargetX !== null) {
      const dx = p.moveTargetX - p.x;
      if (Math.abs(dx) > 10) {
        p.vx = Math.sign(dx) * moveSpeed;
        p.dir = dx > 0 ? 1 : -1;
      } else {
        p.vx = 0;
        p.moveTargetX = null;
        if (this.pendingInteractNpc) {
          const npc = this.pendingInteractNpc;
          this.pendingInteractNpc = null;
          this.hud.openNpcDialog(npc);
        }
        if (this.pendingWaypoint) {
          const wp = this.pendingWaypoint;
          this.pendingWaypoint = null;
          this.changeMap(wp.targetMapId, wp.targetX, wp.targetY);
          return;
        }
      }
    } else {
      p.vx = 0;
    }

    // ==================== VẬT LÝ TRỌNG LỰC & VA CHẠM VÁCH ĐẤT CHUẨN 100% NhanVat.java + HitboxDat.java ====================
    const hasMount = Boolean(p.equipped?.vanbay);
    const hasFlyKi = hasMount || p.ki > 1.5;
    const holdingHoriz = Math.abs(inputX) > 0.18;
    const holdingUp = inputY > 0.24;

    if (typeof this.flyIdleTimer !== 'number') this.flyIdleTimer = 0;

    if (p.onGround) {
      this.flyIdleTimer = 0;
      if (holdingUp && holdingHoriz && hasFlyKi) {
        // Đứng đất giữ Trái/Phải + Lên -> cất cánh bay chéo chuẩn NhanVat.java dòng 737!
        p.vy = 260;
        p.onGround = false;
        p.isFlying = true;
        sound.playFly();
      } else if (holdingUp) {
        // Đứng đất chỉ bấm Lên -> Nhảy cao rồi rơi xuống có trọng lực chuẩn NhanVat.java dòng 746!
        p.vy = 540;
        p.onGround = false;
        p.isFlying = false;
        sound.playJump();
      }
    } else {
      // Đang ở trên không trung (!p.onGround)
      if (holdingUp && hasFlyKi && (p.vy < 180 || this.joystickUpHoldTime > 0.14 || p.isFlying)) {
        this.joystickUpHoldTime += dt;
        p.isFlying = true;
        p.vy = inputY * 270;
        this.flyIdleTimer = 0;
        sound.playFly();
      } else if (p.moveTargetY !== null && hasFlyKi) {
        // Đang tự bay tới điểm click trên cao
        p.isFlying = true;
        this.flyIdleTimer = 0;
        const dyTarget = p.moveTargetY - p.y;
        if (Math.abs(dyTarget) > 14) {
          p.vy = Math.sign(dyTarget) * 235;
        } else {
          p.vy = 0;
          if (p.moveTargetX === null) {
            p.moveTargetY = null;
          }
        }
      } else if (holdingHoriz && p.vy <= 0 && hasFlyKi) {
        // Đang rơi trên không mà giữ Trái/Phải -> lướt bay ngang chuẩn NhanVat.java dòng 752!
        p.isFlying = true;
        this.flyIdleTimer = 0;
        p.vy = inputY < -0.18 ? inputY * 270 : 0;
      } else if (p.isFlying) {
        if (inputY < -0.2) {
          // Kéo xuống -> hạ độ cao nhanh, buông bay để đáp đất
          p.vy = inputY * 320;
          this.flyIdleTimer += dt * 1.5;
          if (this.flyIdleTimer > 0.18) p.isFlying = false;
        } else {
          // KHÔNG giữ phím di chuyển/bay nữa -> đếm 0.2s (12 frame giống delayRoi=15 trong NhanVat.java dòng 774) rồi NGẮT BAY để TRỌNG LỰC kéo rơi xuống đất!
          p.vy = 0;
          if (!holdingHoriz && p.moveTargetX === null) {
            this.flyIdleTimer += dt;
            if (this.flyIdleTimer >= 0.2 || !hasFlyKi) {
              p.isFlying = false;
            }
          }
        }
      }

      if (!holdingUp) {
        this.joystickUpHoldTime = 0;
      }
    }

    // Tiêu hao KI khi bay (nếu không cưỡi Cân Đẩu Vân / Phượng Hoàng chuẩn NhanVat.java dòng 1060)
    if (p.isFlying && !hasMount) {
      p.ki = Math.max(0, p.ki - 11 * dt);
      if (p.ki <= 0) {
        p.isFlying = false;
      }
    }

    // TRỌNG LỰC LUÔN TÁC ĐỘNG KHI KHÔNG ĐỨNG ĐẤT VÀ KHÔNG BAY!
    if (!p.onGround && !p.isFlying) {
      p.vy = Math.max(-920, p.vy - 1380 * dt);
    }

    // Sub-step va chạm vách đá ngang, trần hang & mặt đất bậc thang chuẩn TeaMobi!
    const toriMap = this._resolveToriMap(mapCfg);
    const nextX = p.x + p.vx * dt;
    const moveDir = p.vx >= 0 ? 1 : -1;
    const wallBlocked = toriMap && Math.abs(p.vx) > 0.1
      ? isToriWallBlocked(toriMap, nextX, p.y, moveDir, 8)
      : false;
    const groundAtNextX = this.getGroundTopAt(nextX, mapCfg, p.y);
    if (wallBlocked || (!p.isFlying && groundAtNextX > p.y + 25)) {
      const cliffTop = toriMap ? findToriCliffTopAbove(toriMap, nextX, p.y) : groundAtNextX;
      if (p.moveTargetX !== null && p.onGround && cliffTop && cliffTop - p.y <= 150) {
        p.vy = Math.min(760, Math.max(540, Math.round(Math.sqrt(2 * 1380 * (cliffTop - p.y + 42)))));
        p.onGround = false;
        sound.playJump();
      } else {
        p.vx = 0;
      }
    } else {
      p.x = nextX;
    }

    const prevY = p.y;
    p.y += p.vy * dt;

    // Chặn đụng trần đá đặc khi nhảy/bay lên trong hang động
    if (p.vy > 0 && toriMap && toriMap._solid) {
      const txHead = Math.max(1, Math.min(toriMap.tmw - 2, Math.floor(p.x / 24)));
      const headTy = Math.floor((toriMap.height - (p.y + 40)) / 24);
      if (headTy >= 1 && headTy < toriMap.tmh - 1 && toriMap._solid[headTy * toriMap.tmw + txHead] === 1) {
        p.y = prevY;
        p.vy = 0;
      }
    }

    const curGroundY = this.getGroundTopAt(p.x, mapCfg, p.y);
    if (curGroundY > -200 && p.vy <= 0 && prevY >= curGroundY - 26 && p.y <= curGroundY) {
      p.y = curGroundY;
      p.vy = 0;
      p.onGround = true;
      p.isFlying = false;
      p.moveTargetY = null;
      this.flyIdleTimer = 0;
    } else if (p.onGround && (curGroundY < p.y - 4 || curGroundY <= -200)) {
      // Bước hụt khỏi gờ vách đá / mép Đài Tháp Karin -> rơi tự do theo trọng lực!
      p.onGround = false;
    }

    // Chống kẹt trong khối đất đặc (nếu lỡ rớt nhanh hoặc đứng sát gờ đá)
    if (toriMap && !p.isFlying) {
      const fixedY = resolveUnstuckToriY(toriMap, p.x, p.y);
      if (fixedY > p.y) {
        p.y = fixedY;
        p.vy = 0;
        p.onGround = true;
      }
    }

    // Tiếng bước chân chạy trên mặt đất chuẩn DragonBoy (sound/1.wav)
    if (p.onGround && Math.abs(p.vx) > 35) {
      sound.playStep();
    }

    // Rơi xuống vực sâu ở Phòng Tập Thời Gian (36) hoặc Thần Điện (12)
    if (mapCfg.key === 'phong_tap_thoi_gian' && p.y < 30 && this.mapTransitionTimer <= 0) {
      this.changeMap(12, 360, 192);
      return;
    }
    if (mapCfg.key === 'than_dien' && p.y < 30 && this.mapTransitionTimer <= 0) {
      this.changeMap(11, 360, 320);
      return;
    }
    // Rơi xuống vực sâu ở Đỉnh Tháp Karin (11) -> rơi thẳng về chân Tháp Karin ở giữa Rừng Karin (10)!
    if (mapCfg.key === 'thap_karin' && p.y < 30 && this.mapTransitionTimer <= 0) {
      this.changeMap(10, 480, 280);
      return;
    }
    // Khỏi lọt đáy ở các bản đồ mặt đất thường
    if (mapCfg.key !== 'thap_karin' && mapCfg.key !== 'than_dien' && mapCfg.key !== 'phong_tap_thoi_gian' && p.y < 40) {
      const topGround = this.getGroundTopAt(p.x, mapCfg, null);
      const safeTop = topGround > 24 ? topGround : (curGroundY > 24 ? curGroundY : (mapCfg.defaultSpawn?.y || 144));
      p.y = safeTop;
      p.vy = 0;
      p.onGround = true;
      p.isFlying = false;
    }

    // Giới hạn trần bản đồ & Leo cột Tháp Karin ở chính giữa Rừng Karin lên Đỉnh Tháp Karin!
    for (let i = 0; i < mapCfg.waypoints.length; i++) {
      const wp = mapCfg.waypoints[i];
      if (wp.towerClimbX && wp.towerClimbY && p.x >= wp.towerClimbX[0] && p.x <= wp.towerClimbX[1] && p.y >= wp.towerClimbY && this.mapTransitionTimer <= 0) {
        this.changeMap(wp.targetMapId, wp.targetX, wp.targetY);
        return;
      }
    }

    if (p.y > mapCfg.height - 95) {
      p.y = mapCfg.height - 95;
      p.vy = 0;
    }

    // Kiểm tra đi bộ chạm mép trái/phải chuyển Map tự động chuẩn checkQuaMap() trong ManHinhLangAru.java & ManHinhDoiHoaCuc.java!
    let hasLeftEdgeExit = false;
    let hasRightEdgeExit = false;
    const nearGroundWalkable = p.y <= Math.max(460, mapCfg.height - 60);
    for (let i = 0; i < mapCfg.waypoints.length; i++) {
      const wp = mapCfg.waypoints[i];
      if (wp.kind === 'left_edge') hasLeftEdgeExit = true;
      if (wp.kind === 'right_edge') hasRightEdgeExit = true;
      if (wp.edgeTriggerX && nearGroundWalkable && p.x >= wp.edgeTriggerX[0] && p.x <= wp.edgeTriggerX[1] && this.mapTransitionTimer <= 0) {
        this.changeMap(wp.targetMapId, wp.targetX, wp.targetY);
        return;
      }
    }

    // Mở biên khi có lối qua map ở rìa trái/phải (đúng hệt setLaiToaDoNhanVat() của ManHinhLangAru.java)
    const minBoundX = hasLeftEdgeExit && nearGroundWalkable ? -80 : 28;
    const maxBoundX = hasRightEdgeExit && nearGroundWalkable ? mapCfg.width + 80 : mapCfg.width - 28;
    p.x = Math.max(minBoundX, Math.min(maxBoundX, p.x));

    // Cập nhật Pet chạy theo & đồng bộ hướng quay cùng chủ nhân
    if (p.equipped.pet) {
      const targetPetX = p.x - p.dir * 38;
      this.petFollower.x += (targetPetX - this.petFollower.x) * Math.min(1, dt * 6.5);
      const petG = this.getGroundTopAt(this.petFollower.x, mapCfg, this.petFollower.y);
      this.petFollower.y = petG > 24 ? petG : p.y;
      this.petFollower.dir = p.dir;
    }

    // Cập nhật Mèo Xanh Bay hướng dẫn cốt truyện & Rồng Thần
    this._updateGuideCat(dt);

    // Cập nhật Đệ Tử AI chiến đấu tự động & chuyển động mượt
    if (p.detu && !p.isFused && p.detu.mode !== 'home') {
      const d = p.detu;
      d.attackAnimTimer = Math.max(0, (d.attackAnimTimer || 0) - dt);
      d.isMoving = false;
      d.isFlying = false;
      let targetMob = null;
      if (d.mode === 'attack' || d.mode === 'protect') {
        // Tìm mục tiêu gần nhất trong O(N) không tạo mảng trung gian filter/sort mỗi frame!
        let bestDist = Infinity;
        for (let mi = 0; mi < this.monsters.length; mi++) {
          const cand = this.monsters[mi];
          if (cand.dead || Math.abs(cand.x - p.x) >= 380) continue;
          const distD = Math.abs(cand.x - d.x);
          if (distD < bestDist) {
            bestDist = distD;
            targetMob = cand;
          }
        }
      }

      if (targetMob) {
        const dx = targetMob.x - d.x;
        d.dir = dx >= 0 ? 1 : -1;
        if (Math.abs(dx) > 46) {
          d.x += Math.sign(dx) * 195 * dt;
          d.isMoving = true;
        } else {
          d.atkTimer = (d.atkTimer || 0) - dt;
          if (d.atkTimer <= 0) {
            d.atkTimer = 0.85;
            d.attackAnimTimer = 0.28;
            d.attackFrame = ((d.attackFrame || 0) + 1) % 5;
            this.applyDamageToMonster(targetMob, d.attack);
            this.skillEffects.push({ type: 'HitSpark', x: targetMob.x, y: targetMob.y + 24, timer: 0, duration: 0.22 });
          }
        }
      } else {
        const followX = p.x - p.dir * 56;
        if (Math.abs(followX - d.x) > 12) {
          d.dir = followX > d.x ? 1 : -1;
          d.x += Math.sign(followX - d.x) * 190 * dt;
          d.isMoving = true;
        }
      }
      if (p.isFlying) {
        d.isFlying = true;
        d.y += (p.y - d.y) * Math.min(1, dt * 6.5);
      } else {
        const detuG = this.getGroundTopAt(d.x, mapCfg, d.y);
        if (detuG > 24) {
          d.y = toriMap ? resolveUnstuckToriY(toriMap, d.x, detuG) : detuG;
        } else {
          d.y = p.y;
          if (p.isFlying) d.isFlying = true;
        }
      }
    }

    const canMobStepTo = (m, candX) => {
      if (candX < 28 || candX > mapCfg.width - 28) return false;
      const baseY = m.flyOffset ? (m.baseGroundY || (m.y - m.flyOffset)) : m.y;
      if (!m.flyOffset && toriMap && isToriWallBlocked(toriMap, candX, baseY, m.dir, 8)) return false;
      const nextG = this.getGroundTopAt(candX, mapCfg, baseY);
      if (nextG <= 24 || Math.abs(nextG - baseY) > 48) return false;
      return true;
    };

    // Cập nhật Quái vật & Boss
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (m.dead) {
        if (m.noAutoRespawn) continue;
        m.respawnTimer -= dt;
        if (m.respawnTimer <= 0) {
          if (m.resetForm && MONSTER_TEMPLATES[m.resetForm]) {
            const rt = MONSTER_TEMPLATES[m.resetForm];
            m.templateId = rt.id;
            m.name = rt.name;
            m.renderType = rt.renderType;
            m.frames = rt.frames || null;
            m.sheet = rt.sheet || null;
            m.caitrangKey = rt.caitrangKey || null;
            m.auraColor = rt.auraColor || null;
            m.nativeLeft = Boolean(rt.nativeLeft);
            m.scale = rt.scale || 0.56;
            m.maxHp = rt.hp;
            m.attack = rt.attack;
            m.exp = rt.exp;
            m.gold = rt.gold;
            m.speed = rt.speed || 70;
            m.resetForm = null;
          }
          m.dead = false;
          m.hp = m.maxHp;
          m.x = m.spawnX;
          const spG = this.getGroundTopAt(m.spawnX, mapCfg, null);
          const safeSpG = spG > 24 ? spG : (mapCfg.defaultSpawn?.y || 144);
          m.baseGroundY = safeSpG;
          m.y = safeSpG + (m.flyOffset || 0);
          m.stunTimer = 0;
        }
        continue;
      }

      if (m.hurtTimer > 0) m.hurtTimer = Math.max(0, m.hurtTimer - dt);
      if (m.sleepTimer > 0) m.sleepTimer = Math.max(0, m.sleepTimer - dt);
      if (m.socolaTimer > 0) m.socolaTimer = Math.max(0, m.socolaTimer - dt);
      if (m.bindTimer > 0) m.bindTimer = Math.max(0, m.bindTimer - dt);
      if (m.stunTimer > 0 || m.sleepTimer > 0 || m.socolaTimer > 0 || m.bindTimer > 0) {
        m.stunTimer = Math.max(0, m.stunTimer - dt);
        continue;
      }

      const maxChaseR = m.isBoss ? 340 : 210;
      const dxP = p.x - m.x;
      const dyP = p.y - m.y;
      const inChaseBox = Math.abs(dxP) < maxChaseR && Math.abs(dyP) < maxChaseR;
      const distToPlayer = inChaseBox ? Math.hypot(dxP, dyP) : 9999;
      if (m.speed <= 0) {
        // Mộc nhân đứng yên chịu đòn chuẩn game gốc!
      } else if (distToPlayer < maxChaseR && m.hp < m.maxHp) {
        // Đuổi đánh người chơi khi bị khiêu khích (dừng ở mép vách đá/vực, không rơi xuyên đất!)
        m.dir = p.x >= m.x ? 1 : -1;
        if (Math.abs(p.x - m.x) > 48) {
          const candX = m.x + m.dir * m.speed * 1.25 * dt;
          if (canMobStepTo(m, candX)) {
            m.x = candX;
          }
        } else {
          m.atkCooldown -= dt;
          if (m.atkCooldown <= 0) {
            m.atkCooldown = m.isBoss ? 1.15 : 1.55;
            const rawTaken = Math.max(1, m.attack - p.defense);
            const actualTaken = p.shieldTimer > 0 ? Math.max(1, Math.round(rawTaken * 0.25)) : rawTaken;
            p.hp = Math.max(0, p.hp - actualTaken);
            this.spawnFloatingText(p.x, p.y + 58, `-${formatNroNum(actualTaken)}`, '#f87171');
            if (p.hp <= 0) {
              // Bị hạ -> Rớt toàn bộ Ngọc Rồng Namek đang mang (nếu có) & hồi sinh tại Quê Nhà!
              if (this.isCarryingNamekBall()) {
                p.bag = (p.bag || []).filter((it) => ITEM_CATALOG[it?.id]?.slot !== 'namek_ball');
                requestDropNamekBalls(p.name, this.currentMapId, p.x, p.y).then(() => this._syncShenronFromServer());
              }
              const pDef = PLANET_DEFS[p.planet] || PLANET_DEFS[0];
              p.hp = Math.round(p.maxHp * 0.5);
              this.hud.pushBanner(`Bạn đã kiệt sức và được ${pDef.elderName} cứu về quê nhà!`, '#fca5a5');
              this.changeMap(pDef.homeMapId, 325, 144);
              return;
            }
          }
        }
      } else {
        // Tuần tra tự nhiên trong vùng minX..maxX và quay đầu nếu gặp vách đá / mép vực
        const candX = m.x + m.dir * m.speed * 0.65 * dt;
        if (candX <= m.minX) {
          m.x = m.minX;
          m.dir = 1;
        } else if (candX >= m.maxX) {
          m.x = m.maxX;
          m.dir = -1;
        } else if (!canMobStepTo(m, candX)) {
          m.dir = -m.dir;
        } else {
          m.x = candX;
        }
      }

      const curBaseY = m.flyOffset ? (m.baseGroundY || (m.y - m.flyOffset)) : m.y;
      const mobGround = this.getGroundTopAt(m.x, mapCfg, curBaseY);
      if (mobGround > 24 && Math.abs(mobGround - curBaseY) <= 72) {
        m.baseGroundY = mobGround;
        m.y = mobGround + (m.flyOffset ? m.flyOffset + Math.sin(this.animClock * 4 + i) * 6 : 0);
      } else if (m.flyOffset && m.baseGroundY) {
        m.y = m.baseGroundY + m.flyOffset + Math.sin(this.animClock * 4 + i) * 6;
      }
    }

    // Nhặt vật phẩm rơi trên đất tự động khi lại gần
    for (let i = this.groundDrops.length - 1; i >= 0; i--) {
      const d = this.groundDrops[i];
      d.ttl -= dt;
      if (d.ttl <= 0) {
        this.groundDrops.splice(i, 1);
        continue;
      }
      if (Math.hypot(d.x - p.x, d.y - p.y) < 68) {
        if (d.kind === 'gold') {
          p.gold += d.amount;
          sound.playCoin();
          this.spawnFloatingText(d.x, d.y + 28, `+${formatNroNum(d.amount)} Vàng`, '#fde047');
          this.groundDrops.splice(i, 1);
        } else if (d.kind === 'meat_drop') {
          sound.playCoin();
          p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.15));
          p.ki = Math.min(p.maxKi, p.ki + Math.round(p.maxKi * 0.15));
          this.advanceQuestEvent('pickup_meat', 'duiga_drop', 1);
          this.spawnFloatingText(d.x, d.y + 32, '+1 Đùi Gà', '#86efac');
          this.groundDrops.splice(i, 1);
        } else if (d.kind === 'item') {
          if (this.addItemToBag(d.itemId)) {
            sound.playCoin();
            this.hud.pushBanner(`Nhặt được [${d.label}]!`, '#fde047');
            this.groundDrops.splice(i, 1);
          }
        }
      }
    }

    // Cập nhật Đạn Chưởng / Quả Cầu Kênh Khi
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.ttl -= dt;

      if (pr.kind === 'beam') {
        for (let m of this.monsters) {
          if (!m.dead && !pr.hitSet.has(m.uid) && Math.hypot(m.x - pr.x, (m.y + 28) - pr.y) < 52) {
            pr.hitSet.add(m.uid);
            this.applyDamageToMonster(m, pr.dmg);
            this.skillEffects.push({ type: 'Explosion', x: m.x, y: m.y + 28, timer: 0, duration: 0.32 });
          }
        }
      } else if (pr.kind === 'orb') {
        let exploded = pr.ttl <= 0 || pr.y <= this.getGroundTopAt(pr.x, mapCfg) + 12;
        for (let m of this.monsters) {
          if (!m.dead && Math.hypot(m.x - pr.x, (m.y + 28) - pr.y) < 54) {
            exploded = true;
            break;
          }
        }
        if (exploded) {
          sound.playExplosion();
          this.skillEffects.push({ type: 'Explosion', x: pr.x, y: pr.y, timer: 0, duration: 0.45, big: true });
          this.monsters.forEach((m) => {
            if (!m.dead && Math.hypot(m.x - pr.x, m.y - pr.y) <= (pr.aoe || 140)) {
              this.applyDamageToMonster(m, pr.dmg, true);
            }
          });
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      if (pr.ttl <= 0) this.projectiles.splice(i, 1);
    }

    // Cập nhật hiệu ứng kỹ năng & chữ sát thương bay
    for (let i = this.skillEffects.length - 1; i >= 0; i--) {
      this.skillEffects[i].timer += dt;
      if (this.skillEffects[i].timer >= this.skillEffects[i].duration) {
        this.skillEffects.splice(i, 1);
      }
    }
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].y += 38 * dt;
      this.floatingTexts[i].ttl -= dt;
      if (this.floatingTexts[i].ttl <= 0) this.floatingTexts.splice(i, 1);
    }
    if (this.clickMarker) {
      this.clickMarker.timer += dt;
      if (this.clickMarker.timer >= 0.4) this.clickMarker = null;
    }

    this.updateCamera(dt);
    this.hud.update(dt);
  }

  getWorldZoom(mapCfg = null) {
    const cfg = mapCfg || MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];
    if (!cfg) return 1;
    const mapW = cfg.width || 1248;
    const usableH = Math.max(240, (cfg.height || 480) - 24);
    const zx = mapW < this.vw ? (this.vw / mapW) : 1;
    const zy = usableH < this.vh ? (this.vh / usableH) : 1;
    return Math.max(1.42, zx, zy);
  }

  updateCamera(dt) {
    const mapCfg = MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];
    const z = (this.worldZoom = this.getWorldZoom(mapCfg));
    const effW = this.vw / z;
    const effH = this.vh / z;
    const halfW = effW / 2;
    const halfH = effH / 2;
    const minCamX = mapCfg.width <= effW ? mapCfg.width / 2 : halfW;
    const maxCamX = mapCfg.width <= effW ? mapCfg.width / 2 : mapCfg.width - halfW;
    const minCamY = mapCfg.height >= effH + 24 ? halfH + 24 : halfH;
    const maxCamY = Math.max(minCamY, mapCfg.height - halfH);

    if (this.camDragging) {
      this.camX = Math.max(minCamX, Math.min(maxCamX, this.camX));
      this.camY = mapCfg.height <= effH ? minCamY : Math.max(minCamY, Math.min(maxCamY, this.camY));
      return;
    }
    const targetCamX = Math.max(minCamX, Math.min(maxCamX, this.player.x));
    const targetCamY = mapCfg.height <= effH
      ? minCamY
      : Math.max(minCamY, Math.min(maxCamY, this.player.y + 85));
    const lerp = Math.min(1, dt * 8.5);
    this.camX += (targetCamX - this.camX) * lerp;
    this.camY += (targetCamY - this.camY) * lerp;
  }

  // ==================== KẾT XUẤT WORLD & BẢN ĐỒ CHUẨN LIBGDX ====================
  updateDimensions(virtualW, virtualH) {
    if (virtualW) this.virtualW = virtualW;
    if (virtualH) this.virtualH = virtualH;
    if (this.hud) {
      this.hud.virtualW = this.virtualW;
      this.hud.virtualH = this.virtualH;
    }
    this._syncCanvasResolution();
    this.updateCamera(1);
  }

  get vw() {
    return this.virtualW || VIRTUAL_W;
  }

  get vh() {
    return this.virtualH || VIRTUAL_H;
  }

  worldToView(wx, wy) {
    const z = this.worldZoom || 1;
    const camLeft = this.camX - this.vw / (2 * z);
    const camBot = this.camY - this.vh / (2 * z);
    return {
      vx: (wx - camLeft) * z,
      vy: (wy - camBot) * z
    };
  }

  _syncCanvasResolution() {
    if (typeof window === 'undefined' || !this.canvas) return;
    const winW = window.innerWidth || this.vw;
    const winH = window.innerHeight || this.vh;
    const isPortrait = winH > winW;
    const landW = isPortrait ? winH : winW;
    const landH = isPortrait ? winW : winH;
    const fitScale = Math.max(0.1, Math.min(landW / this.vw, landH / this.vh));

    this._winW = winW;
    this._winH = winH;
    this._isPortrait = isPortrait;
    this._fitScale = fitScale;

    // Giới hạn độ phân giải nội bộ tối đa 1.35x chuẩn HD sắc nét, giảm tới ~3.8x gánh nặng tô pixel (fillrate) trên màn Retina/Mobile!
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const renderScale = Math.min(1.35, Math.max(1, fitScale * dpr));
    const targetW = Math.max(1, Math.round(this.vw * renderScale));
    const targetH = Math.max(1, Math.round(this.vh * renderScale));

    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
      this._skyGradCache.clear();
    }
    this._targetW = targetW;
    this._targetH = targetH;
  }

  _getSkyGradient(ctx, style) {
    let grad = this._skyGradCache.get(style);
    if (grad) return grad;
    grad = ctx.createLinearGradient(0, 0, 0, this.vh);
    if (style === 'than_dien') {
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(0.55, '#4338ca');
      grad.addColorStop(1, '#bae6fd');
    } else if (style === 'thap_karin') {
      grad.addColorStop(0, '#0284c7');
      grad.addColorStop(0.65, '#7dd3fc');
      grad.addColorStop(1, '#e0f2fe');
    } else if (style === 'bill_planet') {
      grad.addColorStop(0, '#1e1035');
      grad.addColorStop(0.5, '#4c1d95');
      grad.addColorStop(1, '#0f766e');
    }
    this._skyGradCache.set(style, grad);
    return grad;
  }

  drawWorldTex(ctx, relPath, wx, wy, ww, wh, flipX = false, img = assets.tex(relPath)) {
    if (!img) return;
    const z = this.worldZoom || 1;
    const { vx, vy } = this.worldToView(wx, wy);
    const absW = (ww || img.naturalWidth * 0.5) * z;
    const absH = (wh || img.naturalHeight * 0.5) * z;

    // 2D Frustum Culling cả trục X lẫn trục Y
    if (vx + absW < -80 || vx > this.vw + 80 || vy + absH < -80 || vy > this.vh + 80) return;

    const cy = this.vh - vy - absH;
    const isPixelArt = typeof relPath === 'string' && (relPath.includes('/datanro/') || relPath.includes('/boss/') || relPath.startsWith('tile/') || relPath.startsWith('icon/'));
    if (isPixelArt) ctx.imageSmoothingEnabled = false;

    if (flipX) {
      ctx.save();
      ctx.translate(vx + absW, cy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, absW, absH);
      ctx.restore();
      if (isPixelArt) ctx.imageSmoothingEnabled = true;
      return;
    }

    // Thuật toán Viewport Sub-Rect Source Clipping: Cắt đúng lát cắt cho ảnh nền khổng lồ, giảm 75-80% băng thông GPU!
    if (absW > this.vw + 64 || absH > this.vh + 64) {
      const x0 = vx < 0 ? 0 : vx;
      const y0 = cy < 0 ? 0 : cy;
      const x1 = vx + absW > this.vw ? this.vw : vx + absW;
      const y1 = cy + absH > this.vh ? this.vh : cy + absH;
      const dw = x1 - x0;
      const dh = y1 - y0;
      if (dw <= 0.5 || dh <= 0.5) {
        if (isPixelArt) ctx.imageSmoothingEnabled = true;
        return;
      }
      const invW = img.naturalWidth / absW;
      const invH = img.naturalHeight / absH;
      ctx.drawImage(
        img,
        (x0 - vx) * invW,
        (y0 - cy) * invH,
        dw * invW,
        dh * invH,
        x0,
        y0,
        dw,
        dh
      );
      if (isPixelArt) ctx.imageSmoothingEnabled = true;
      return;
    }

    ctx.drawImage(img, vx, cy, absW, absH);
    if (isPixelArt) ctx.imageSmoothingEnabled = true;
  }

  render() {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.setTransform(this._targetW / this.vw, 0, 0, this._targetH / this.vh, 0, 0);
    ctx.imageSmoothingEnabled = true;

    const mapCfg = MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];

    // NẾU ĐANG CHUYỂN MAP -> VẼ MÀN HÌNH ĐEN TUYỆT ĐỐI CHUẨN ManHinhSplash.java (chuberong.png + "Xin chờ..." + nr5s xoay)
    if (this.mapTransitionTimer > 0) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, this.vw, this.vh);

      this.hud.drawTex(ctx, 'hud/giaodienngoai/chung/chuberong.png', this.vw / 2 - 156, this.vh / 2 + 8, 320, 195);
      this.hud.drawText(ctx, 'Xin chờ...', this.vw / 2, this.vh / 2 - 36, {
        size: 13.5, color: '#ffffff', stroke: null, strokeWidth: 0, align: 'center'
      });

      const dbImg = assets.tex('vatpham/vatphamgame/ngocrong/nr5s.png');
      if (dbImg) {
        ctx.save();
        ctx.translate(this.vw / 2, this.vh - this.vh / 2);
        ctx.rotate(performance.now() * 0.012);
        ctx.drawImage(dbImg, -13, -13, 26, 26);
        ctx.restore();
      }
      return;
    }

    // 1. NỀN TRỜI & PARALLAX NÚI XA CHUẨN HÀNH TINH
    this.renderParallaxBackground(ctx, mapCfg);

    // 2. LỚP BẢN ĐỒ CHÍNH (NỀN ĐẤT & CẢNH VẬT TRƯỚC NHÂN VẬT)
    this.renderMapMainLayer(ctx, mapCfg);

    // 3. VẬT PHẨM RƠI TRÊN ĐẤT & DẤU CLICK DI CHUYUYỂN
    this.renderGroundDropsAndMarkers(ctx);

    // 4. NPC CHUẨN MODULAR / CÂY ĐẬU THẦN / RƯƠNG ĐỒ / TÀU VŨ TRỤ
    this._worldNames.length = 0;
    this.renderNpcs(ctx);

    // 5. QUÁI VẬT & BOSS DÙNG 100% SPRITE THẬT
    this.renderMonsters(ctx);

    // 6. PET, ĐỆ TỬ, NHÂN VẬT HOẶC HOẠT CẢNH TÀU VŨ TRỤ HẠ CÁNH
    if (this.player.equipped.pet) {
      this.renderPetFollower(ctx);
    }
    if (this.player.detu && !this.player.isFused && this.player.detu.mode !== 'home') {
      this.renderDeTu(ctx);
    }
    if (this.spaceshipAnim) {
      this.renderSpaceshipCutscene(ctx);
    } else {
      this.renderPlayer(ctx);
    }

    // 7. CHƯỞNG KHÍ, HIỆU ỨNG KỸ NĂNG & CHỮ SÁT THƯƠNG
    this.renderProjectilesAndEffects(ctx);

    // 7b. MÈO XANH BAY HƯỚNG DẪN (Puar — hiển thị khi có hướng dẫn hoặc gọi Rồng Thần, bay đi khi hết!)
    this.renderGuideCat(ctx);

    // 8. LỚP TIỀN CẢNH BẢN ĐỒ
    this.renderMapForegroundLayer(ctx, mapCfg);
    const signs = waypointSigns(this, mapCfg);
    this._drawWorldNames(ctx, signs);

    // 9. BẢNG TÊN LỐI CHUYỂN MAP CHUẨN ManHinhNhaGohan / ManHinhLangAru
    this.renderWaypointSigns(ctx, mapCfg, signs);

    // 10. GIAO DIỆN HUD TRONG GAME CHUẨN VEHUD.JAVA
    this.hud.render(ctx);
  }

  // ==================== CẤU HÌNH PARALLAX CHUẨN TEA MOBI THEO CẶP (bgID, bgType) ====================
  _getBgDefinition(mapCfg, toriMap = null) {
    if (toriMap && toriMap.id === 148) {
      return { sky: ['#020806', '#04120e', '#081e18'], layers: [] };
    }
    const bgId = (toriMap && typeof toriMap.bgID === 'number' && toriMap.bgID >= 0)
      ? toriMap.bgID
      : (typeof mapCfg?.bgID === 'number' && mapCfg.bgID >= 0 ? mapCfg.bgID : 0);
    const bgType = toriMap && typeof toriMap.bgType === 'number' ? toriMap.bgType : 0;

    const BG_TABLE = {
      '0:0': {
        sky: ['#16a3f2', '#3bcdf8', '#4cb65d'],
        sun: { path: 'bg/sun0.png', rx: 0.72, topY: 38, scale: 0.5 },
        layers: [
          { path: 'bg/b03.png', sx: 0.03, baseY: 380, h: 150, sy: 0.05, fillBelow: '#3bcdf8' },
          { path: 'bg/b02.png', sx: 0.10, baseY: 235, h: 154, sy: 0.14, fillBelow: '#4cb65d' },
          { path: 'bg/b01.png', sx: 0.22, baseY: 155, h: 146, sy: 0.24, fillBelow: '#147414' },
          { path: 'bg/b00.png', sx: 0.38, baseY: 60, h: 160, sy: 0.35, fillBelow: '#155e1d' }
        ]
      },
      '0:1': {
        sky: ['#0b1463', '#02297a', '#604010'],
        sun: { path: 'bg/sun0.png', rx: 0.72, topY: 38, scale: 0.5 },
        layers: [
          { path: 'bg/b03-1.png', sx: 0.03, baseY: 380, h: 150, sy: 0.05, fillBelow: '#0072b6' },
          { path: 'bg/b02-1.png', sx: 0.10, baseY: 235, h: 154, sy: 0.14, fillBelow: '#0c2c4c' },
          { path: 'bg/b01-1.png', sx: 0.22, baseY: 155, h: 146, sy: 0.24, fillBelow: '#604010' },
          { path: 'bg/b00-1.png', sx: 0.38, baseY: 60, h: 160, sy: 0.35, fillBelow: '#755c24' }
        ]
      },
      '0:2': {
        sky: ['#119cf7', '#4ebbfb', '#84d6ff'],
        sun: { path: 'bg/sun0.png', rx: 0.72, topY: 38, scale: 0.5 },
        layers: [
          { path: 'bg/b03-2.png', sx: 0.03, baseY: 380, h: 150, sy: 0.05, fillBelow: '#84d6ff' },
          { path: 'bg/b02-2.png', sx: 0.10, baseY: 235, h: 154, sy: 0.14, fillBelow: '#ac7c3c' },
          { path: 'bg/b01-2.png', sx: 0.22, baseY: 155, h: 146, sy: 0.24, fillBelow: '#ad7b39' },
          { path: 'bg/b00-2.png', sx: 0.38, baseY: 60, h: 160, sy: 0.35, fillBelow: '#7a502b' }
        ]
      },
      '0:3': {
        sky: ['#c1b57d', '#dbda9b', '#826e49'],
        sun: { path: 'bg/sun0.png', rx: 0.72, topY: 38, scale: 0.5 },
        layers: [
          { path: 'bg/b03-3.png', sx: 0.03, baseY: 380, h: 140, sy: 0.05, fillBelow: '#e9e9c8' },
          { path: 'bg/b02-3.png', sx: 0.10, baseY: 235, h: 146, sy: 0.14, fillBelow: '#c4ab78' },
          { path: 'bg/b01-3.png', sx: 0.22, baseY: 155, h: 154, sy: 0.24, fillBelow: '#dad39f' },
          { path: 'bg/b00-3.png', sx: 0.38, baseY: 60, h: 160, sy: 0.35, fillBelow: '#826e49' }
        ]
      },
      '0:4': {
        sky: ['#03c1a5', '#3adeab', '#bcf8d9'],
        sun: { path: 'bg/sun5.png', rx: 0.65, topY: 36, scale: 0.5 },
        layers: [
          { path: 'bg/b03-4.png', sx: 0.03, baseY: 375, h: 150, sy: 0.05, fillBelow: '#bcf8d9' },
          { path: 'bg/b02-4.png', sx: 0.10, baseY: 235, h: 154, sy: 0.14, fillBelow: '#45a32f' },
          { path: 'bg/b01-4.png', sx: 0.22, baseY: 155, h: 146, sy: 0.24, fillBelow: '#31b253' },
          { path: 'bg/b00-4.png', sx: 0.38, baseY: 60, h: 160, sy: 0.35, fillBelow: '#735e1c' }
        ]
      },
      '0:5': {
        sky: ['#de60a0', '#e573ad', '#f4a5ce'],
        layers: [
          { path: 'bg/b03-5.png', sx: 0.03, baseY: 380, h: 140, sy: 0.05, fillBelow: '#f4a5ce' },
          { path: 'bg/b02-5.png', sx: 0.10, baseY: 245, h: 154, sy: 0.12, fillBelow: '#88c3f0' },
          { path: 'bg/b01-5.png', sx: 0.20, baseY: 140, h: 146, sy: 0.22, fillBelow: '#94c9f1' },
          { path: 'bg/b00-5.png', sx: 0.35, baseY: 20, h: 160, sy: 0.32, fillBelow: '#55a9e9' }
        ]
      },
      '1:0': {
        sky: ['#97edd1', '#b2f6e9', '#a1e2c6'],
        sun: { path: 'bg/sun1.png', rx: 0.68, topY: 42, scale: 0.5 },
        layers: [
          { path: 'bg/b13.png', sx: 0.06, baseY: 200, h: 300, sy: 0.10, fillBelow: '#a1e2c6' },
          { path: 'bg/b11.png', sx: 0.18, baseY: 130, h: 230, sy: 0.22 },
          { path: 'bg/b10.png', sx: 0.36, baseY: 45, h: 176, sy: 0.34, fillBelow: '#0b490b' }
        ]
      },
      '2:0': {
        sky: ['#01a9e1', '#5bd3ef', '#97f1f9'],
        sun: { path: 'bg/sun2.png', rx: 0.78, topY: 36, scale: 0.5 },
        layers: [
          { path: 'bg/b24.png', sx: 0.03, baseY: 345, h: 130, sy: 0.05, fillBelow: '#97f1f9' },
          { path: 'bg/b22.png', sx: 0.08, baseY: 280, h: 68, sy: 0.08, fillBelow: '#34aff7' },
          { path: 'bg/b23.png', sx: 0.12, baseY: 268, h: 30, sy: 0.10 },
          { path: 'bg/b21.png', sx: 0.20, baseY: 218, h: 52, sy: 0.16, fillBelow: '#8ef6ea' },
          { path: 'bg/b20.png', sx: 0.34, baseY: 94, h: 126, sy: 0.24, fillBelow: '#f4b056' }
        ]
      },
      '3:0': {
        sky: ['#69c8f0', '#bfe3d6', '#e8f0c8'],
        sun: { path: 'bg/sun3.png', rx: 0.72, topY: 38, scale: 0.5 },
        layers: [
          { path: 'bg/b32.png', sx: 0.06, baseY: 270, h: 224, sy: 0.10, fillBelow: '#e8f0c8' },
          { path: 'bg/b31.png', sx: 0.18, baseY: 210, h: 86, sy: 0.20, fillBelow: '#56a82a' },
          { path: 'bg/b30.png', sx: 0.34, baseY: 15, h: 358, sy: 0.32, fillBelow: '#4a8c32' }
        ]
      },
      '5:0': {
        sky: ['#09c7e7', '#41edf7', '#84faff'],
        sun: { path: 'bg/sun5.png', rx: 0.65, topY: 38, scale: 0.5 },
        layers: [
          { path: 'bg/b53.png', sx: 0.04, baseY: 310, h: 162, sy: 0.06, fillBelow: '#84faff' },
          { path: 'bg/b52.png', sx: 0.12, baseY: 220, h: 158, sy: 0.14 },
          { path: 'bg/b51.png', sx: 0.24, baseY: 145, h: 128, sy: 0.24 },
          { path: 'bg/b50.png', sx: 0.38, baseY: 90, h: 70, sy: 0.34, fillBelow: '#22835b' }
        ]
      },
      '6:0': {
        sky: ['#306b79', '#30818b', '#30a894'],
        sun: { path: 'bg/sun6.png', rx: 0.65, topY: 40, scale: 0.5 },
        layers: [
          { path: 'bg/b64.png', sx: 0.04, baseY: 300, h: 178, sy: 0.06, fillBelow: '#30a894' },
          { path: 'bg/b63.png', sx: 0.10, baseY: 220, h: 128, sy: 0.12, fillBelow: '#37916d' },
          { path: 'bg/b62.png', sx: 0.18, baseY: 175, h: 76, sy: 0.20 },
          { path: 'bg/b61.png', sx: 0.28, baseY: 100, h: 138, sy: 0.28 },
          { path: 'bg/b60.png', sx: 0.40, baseY: 50, h: 62, sy: 0.36, fillBelow: '#4a8c52' }
        ]
      },
      '7:0': {
        sky: ['#28c89a', '#31cb9e', '#6acead'],
        sun: { path: 'bg/sun7.png', rx: 0.68, topY: 36, scale: 0.5 },
        layers: [
          { path: 'bg/b73.png', sx: 0.04, baseY: 345, h: 110, sy: 0.06, fillBelow: '#6acead' },
          { path: 'bg/b72.png', sx: 0.12, baseY: 275, h: 70, sy: 0.14, fillBelow: '#bcb19e' },
          { path: 'bg/b71.png', sx: 0.22, baseY: 228, h: 52, sy: 0.22, fillBelow: '#b9af9b' },
          { path: 'bg/b70.png', sx: 0.34, baseY: 155, h: 78, sy: 0.30, fillBelow: '#12d2c3' }
        ]
      },
      '8:0': {
        sky: ['#dea96b', '#e5c984', '#e5dc8c'],
        sun: { path: 'bg/sun8.png', rx: 0.72, topY: 34, scale: 0.55 },
        layers: [
          { path: 'bg/b83.png', sx: 0.04, baseY: 330, h: 154, sy: 0.06, fillBelow: '#e5dc8c' },
          { path: 'bg/b82.png', sx: 0.12, baseY: 235, h: 140, sy: 0.14, fillBelow: '#b59b46' },
          { path: 'bg/b81.png', sx: 0.24, baseY: 135, h: 198, sy: 0.24, fillBelow: '#734734' },
          { path: 'bg/b80.png', sx: 0.38, baseY: 40, h: 206, sy: 0.34, fillBelow: '#724730' }
        ]
      },
      '8:1': {
        sky: ['#26adf9', '#4abbf9', '#68c3f4'],
        sun: { path: 'bg/sun8.png', rx: 0.72, topY: 34, scale: 0.5 },
        layers: [
          { path: 'bg/b83-1.png', sx: 0.04, baseY: 330, h: 154, sy: 0.06, fillBelow: '#68c3f4' },
          { path: 'bg/b82-1.png', sx: 0.12, baseY: 235, h: 134, sy: 0.14, fillBelow: '#88bfe3' },
          { path: 'bg/b81-1.png', sx: 0.24, baseY: 135, h: 198, sy: 0.24, fillBelow: '#6892d8' },
          { path: 'bg/b80-1.png', sx: 0.38, baseY: 40, h: 206, sy: 0.34, fillBelow: '#808878' }
        ]
      },
      '8:2': {
        sky: ['#26adf9', '#4abbf9', '#68c3f4'],
        layers: [
          { path: 'bg/b83-2.png', sx: 0.04, baseY: 330, h: 154, sy: 0.06, fillBelow: '#68c3f4' },
          { path: 'bg/b82-2.png', sx: 0.12, baseY: 235, h: 134, sy: 0.14, fillBelow: '#a8bae8' },
          { path: 'bg/b81-2.png', sx: 0.24, baseY: 135, h: 198, sy: 0.24, fillBelow: '#037851' },
          { path: 'bg/b80-2.png', sx: 0.38, baseY: 35, h: 206, sy: 0.34, fillBelow: '#037042' }
        ]
      },
      '8:4': {
        sky: ['#7bb5a3', '#73bbc1', '#d3efbd'],
        layers: [
          { path: 'bg/b83-4.png', sx: 0.04, baseY: 270, h: 220, sy: 0.06, fillBelow: '#d3efbd' },
          { path: 'bg/b82-4.png', sx: 0.12, baseY: 190, h: 226, sy: 0.14, fillBelow: '#aeb4c8' },
          { path: 'bg/b81-4.png', sx: 0.24, baseY: 115, h: 196, sy: 0.24, fillBelow: '#f9f9f9' },
          { path: 'bg/b80-4.png', sx: 0.38, baseY: 20, h: 240, sy: 0.32, fillBelow: '#4b443e' }
        ]
      },
      '8:5': {
        sky: ['#97ece4', '#b3f4f6', '#98ceec'],
        layers: [
          { path: 'bg/b83-5.png', sx: 0.04, baseY: 210, h: 304, sy: 0.06, fillBelow: '#98ceec' },
          { path: 'bg/b82-5.png', sx: 0.12, baseY: 195, h: 144, sy: 0.14, fillBelow: '#f7f7f8' },
          { path: 'bg/b81-5.png', sx: 0.24, baseY: 105, h: 218, sy: 0.24, fillBelow: '#0588d7' },
          { path: 'bg/b80-5.png', sx: 0.38, baseY: 45, h: 96, sy: 0.32, fillBelow: '#0588d7' }
        ]
      },
      '9:0': {
        sky: ['#5e90a2', '#689bae', '#b7d6db'],
        sun: { path: 'bg/sun9.png', rx: 0.70, topY: 38, scale: 0.55 },
        layers: [
          { path: 'bg/b93.png', sx: 0.04, baseY: 340, h: 96, sy: 0.06, fillBelow: '#b7d6db' },
          { path: 'bg/b92.png', sx: 0.12, baseY: 255, h: 118, sy: 0.14, fillBelow: '#3a8e4e' },
          { path: 'bg/b91.png', sx: 0.24, baseY: 140, h: 198, sy: 0.24, fillBelow: '#4b7350' },
          { path: 'bg/b90.png', sx: 0.38, baseY: 45, h: 176, sy: 0.34, fillBelow: '#725b1c' }
        ]
      },
      '10:0': {
        sky: ['#ea716b', '#ea8180', '#fa9d99'],
        sun: { path: 'bg/sun10.png', rx: 0.75, topY: 40, scale: 0.5 },
        layers: [
          { path: 'bg/b101.png', sx: 0.08, baseY: 280, h: 162, sy: 0.10, fillBelow: '#fa9d99' },
          { path: 'bg/b100.png', sx: 0.26, baseY: 135, h: 150, sy: 0.24, fillBelow: '#1e6233' }
        ]
      },
      '11:0': {
        sky: ['#131329', '#101036', '#080808'],
        layers: [
          { path: 'bg/b112.png', sx: 0.04, baseY: 240, h: 256, sy: 0.06, fillBelow: '#080808' },
          { path: 'bg/b113.png', sx: 0.12, baseY: 140, h: 224, sy: 0.14 },
          { path: 'bg/b111.png', sx: 0.24, baseY: 135, h: 82, sy: 0.22 },
          { path: 'bg/b110.png', sx: 0.38, baseY: 35, h: 164, sy: 0.32, fillBelow: '#2b1f06' }
        ]
      },
      '11:1': {
        sky: ['#26adf9', '#52bcef', '#d5ffeb'],
        layers: [
          { path: 'bg/b112-1.png', sx: 0.04, baseY: 300, h: 154, sy: 0.06, fillBelow: '#d5ffeb' },
          { path: 'bg/b111-1.png', sx: 0.18, baseY: 165, h: 200, sy: 0.18 },
          { path: 'bg/b110-1.png', sx: 0.34, baseY: 55, h: 172, sy: 0.30, fillBelow: '#5bb251' }
        ]
      },
      '11:2': {
        sky: ['#cfde63', '#c6e572', '#bfe8f6'],
        layers: [
          { path: 'bg/b112-2.png', sx: 0.04, baseY: 260, h: 236, sy: 0.06, fillBelow: '#bfe8f6' },
          { path: 'bg/b111-2.png', sx: 0.18, baseY: 155, h: 152, sy: 0.18, fillBelow: '#5aaa52' },
          { path: 'bg/b110-2.png', sx: 0.34, baseY: 45, h: 188, sy: 0.30, fillBelow: '#283603' }
        ]
      },
      '12:0': {
        sky: ['#0284c7', '#7dd3fc', '#ddffff'],
        sun: { path: 'bg/sun12.png', rx: 0.72, topY: 38, scale: 0.55 },
        layers: [
          { path: 'bg/b120.png', sx: 0.12, baseY: 185, h: 114, sy: 0.15, fillBelow: '#ddffff' },
          { path: 'bg/b120.png', sx: 0.26, baseY: 45, h: 114, sy: 0.25, fillBelow: '#bae6fd' }
        ]
      },
      '13:0': {
        sky: ['#f0fafa', '#e8f8f8', '#e6f8f8'],
        layers: [
          { path: 'bg/b130.png', sx: 0.04, baseY: 220, h: 130, sy: 0.05, fillBelow: '#e6f8f8' },
          { path: 'bg/b131.png', sx: 0.18, baseY: 140, h: 160, sy: 0.18 }
        ]
      },
      '15:0': {
        sky: ['#282844', '#4f6071', '#15bf40'],
        sun: { path: 'bg/sun15.png', rx: 0.72, topY: 32, scale: 0.5 },
        layers: [
          { path: 'bg/b151.png', sx: 0.08, baseY: 90, h: 450, sy: 0.08, fillBelow: '#556677' },
          { path: 'bg/b150.png', sx: 0.25, baseY: 75, h: 76, sy: 0.22, fillBelow: '#15bf40' }
        ]
      },
      '16:0': {
        sky: ['#c78194', '#d694a6', '#e6a0b3'],
        sun: { path: 'bg/sun160.png', rx: 0.74, topY: 28, scale: 0.65 },
        layers: [
          { path: 'bg/b163.png', sx: 0.03, baseY: 160, h: 416, sy: 0.05, fillBelow: '#e6a0b3' },
          { path: 'bg/b162.png', sx: 0.10, baseY: 215, h: 154, sy: 0.12, fillBelow: '#de98af' },
          { path: 'bg/b161.png', sx: 0.20, baseY: 140, h: 146, sy: 0.20, fillBelow: '#98b6d4' },
          { path: 'bg/b160.png', sx: 0.34, baseY: 25, h: 268, sy: 0.30, fillBelow: '#665065' }
        ]
      },
      '17:0': {
        sky: ['#8d3cf1', '#9c57f0', '#c29ee4'],
        sun: { path: 'bg/sun170.png', rx: 0.70, topY: 34, scale: 0.65 },
        layers: [
          { path: 'bg/b173.png', sx: 0.03, baseY: 160, h: 416, sy: 0.05, fillBelow: '#c29ee4' },
          { path: 'bg/b172.png', sx: 0.10, baseY: 215, h: 154, sy: 0.12 },
          { path: 'bg/b171.png', sx: 0.20, baseY: 140, h: 146, sy: 0.20 },
          { path: 'bg/b170.png', sx: 0.34, baseY: 25, h: 268, sy: 0.30, fillBelow: '#9cc468' }
        ]
      },
      '18:0': {
        sky: ['#dc505d', '#f28197', '#ffbcce'],
        sun: { path: 'bg/sun18.png', rx: 0.70, topY: 36, scale: 0.6 },
        layers: [
          { path: 'bg/b183.png', sx: 0.03, baseY: 160, h: 416, sy: 0.05, fillBelow: '#ffbcce' },
          { path: 'bg/b182.png', sx: 0.10, baseY: 215, h: 154, sy: 0.12, fillBelow: '#de9fc1' },
          { path: 'bg/b181.png', sx: 0.20, baseY: 140, h: 146, sy: 0.20, fillBelow: '#eb9aa1' },
          { path: 'bg/b180.png', sx: 0.34, baseY: 25, h: 268, sy: 0.30, fillBelow: '#472231' }
        ]
      },
      '19:0': {
        sky: ['#c86060', '#c35252', '#c73030'],
        sun: { path: 'bg/sun190.png', rx: 0.72, topY: 38, scale: 0.6 },
        layers: [
          { path: 'bg/b194.png', sx: 0.04, baseY: 325, h: 122, sy: 0.05, fillBelow: '#c73030' },
          { path: 'bg/b193.png', sx: 0.10, baseY: 295, h: 30, sy: 0.08, fillBelow: '#c73030' },
          { path: 'bg/b192.png', sx: 0.18, baseY: 235, h: 64, sy: 0.14, fillBelow: '#c72f2f' },
          { path: 'bg/b191.png', sx: 0.26, baseY: 185, h: 52, sy: 0.20, fillBelow: '#d06f6f' },
          { path: 'bg/b190.png', sx: 0.36, baseY: 60, h: 126, sy: 0.28, fillBelow: '#bf9370' }
        ]
      }
    };

    return BG_TABLE[`${bgId}:${bgType}`] || BG_TABLE[`${bgId}:0`] || BG_TABLE['0:0'];
  }

  // ==================== VẼ PARALLAX NỀN TRỜI 3 HÀNH TINH & ĐA VŨ TRỤ (CHUẨN 100% TEA MOBI / TORI) ====================
  renderParallaxBackground(ctx, mapCfg) {
    const toriMap = this._resolveToriMap(mapCfg);
    const bgDef = this._getBgDefinition(mapCfg, toriMap);
    const z = this.worldZoom || 1;
    const camOffX = Math.max(0, this.camX - this.vw / (2 * z));
    const camOffY = Math.max(0, this.camY - this.vh / (2 * z) - 24);

    const isShenronDark = Boolean(this.hud?.shenronActive);

    // 1. NỀN TRỜI ĐỒNG BỘ MÀU ĐỈNH LỚP MÂY ĐỂ KHÔNG TẠO ĐƯỜNG CẮT ĐỘT NGỘT (tối đen sấm sét khi có Rồng Thần!)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, this.vh);
    if (isShenronDark) {
      skyGrad.addColorStop(0, '#000000');
      skyGrad.addColorStop(0.55, '#020308');
      skyGrad.addColorStop(1, '#050814');
    } else {
      skyGrad.addColorStop(0, bgDef.sky[0]);
      skyGrad.addColorStop(0.55, bgDef.sky[1]);
      skyGrad.addColorStop(1, bgDef.sky[2]);
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, this.vw, this.vh);

    // 2. VẬT THỂ BẦU TRỜI (MẶT TRỜI / TRĂNG — ẩn đi khi trời tối đen gọi Rồng Thần)
    if (bgDef.sun && !isShenronDark) {
      const sunImg = assets.tex(bgDef.sun.path);
      if (sunImg && sunImg.naturalWidth > 0) {
        const sw = sunImg.naturalWidth * (bgDef.sun.scale || 0.5);
        const sh = sunImg.naturalHeight * (bgDef.sun.scale || 0.5);
        const sx = Math.round(this.vw * bgDef.sun.rx - camOffX * 0.015);
        const sy = Math.round(bgDef.sun.topY - camOffY * 0.015);
        ctx.drawImage(sunImg, sx, sy, sw, sh);
      }
    }

    // 3. CÁC LỚP PARALLAX TỪ XA ĐẾN GẦN (CHỐNG RẠN DỌC VỚI LÁT GẠCH W+1px VÀ LẤP KÍN ĐÁY DƯỚI)
    for (let i = 0; i < bgDef.layers.length; i++) {
      const layer = bgDef.layers[i];
      const img = assets.tex(layer.path);
      if (!img || img.naturalWidth <= 0) continue;
      const w = img.naturalWidth;
      const h = layer.h || img.naturalHeight;
      const shiftX = ((camOffX * layer.sx) % w + w) % w;
      const drawY = layer.baseY - Math.min(80, camOffY * layer.sy);
      const cy = Math.round(this.vh - drawY - h);
      if (layer.fillBelow && cy + h < this.vh) {
        ctx.fillStyle = layer.fillBelow;
        ctx.fillRect(0, cy + h - 1, this.vw, this.vh - (cy + h) + 2);
      }
      for (let x = Math.floor(-shiftX); x < this.vw; x += w) {
        ctx.drawImage(img, x, cy, w + 1, h);
      }
    }

    // Phủ lớp màn đêm đen kịt lên nền mây/biển/núi xa khi Rồng Thần xuất hiện
    if (isShenronDark) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.94)';
      ctx.fillRect(0, 0, this.vw, this.vh);
      if (Math.sin(this.animClock * 11) > 0.95 && Math.sin(this.animClock * 23) > 0.3) {
        ctx.fillStyle = 'rgba(186, 200, 255, 0.08)';
        ctx.fillRect(0, 0, this.vw, this.vh);
      }
    }
  }

  // ==================== VẼ LỚP BẢN ĐỒ CHÍNH (CHUẨN 100% TEA MOBI / TORI) ====================
  _drawToriBgItemLayer(ctx, toriMap, minLayer, maxLayer) {
    if (!toriMap || !toriMap.bgItems || toriMap.bgItems.length === 0) return;
    const isFullDouble = [45, 46, 48, 51, 148].includes(toriMap.id);
    const isArenaDouble = [52, 103, 112, 113, 115, 117, 118, 119, 120, 121, 125, 129, 130].includes(toriMap.id);
    const mapW = toriMap.width || 720;

    for (let i = 0; i < toriMap.bgItems.length; i++) {
      const item = toriMap.bgItems[i];
      const tpl = BG_ITEM_TEMPLATES[item.id];
      if (!tpl || tpl.layer < minLayer || tpl.layer > maxLayer) continue;
      const imgId = tpl.idImage;
      const rel = `bgItem/${imgId}.png`;
      const img = assets.tex(rel);
      if (!img || img.naturalWidth <= 0) continue;
      const x_db = item.x * 24 + tpl.dx;
      const y_db = item.y * 24 + tpl.dy;
      const w = img.naturalWidth * 0.5;
      const h = img.naturalHeight * 0.5;
      const wx = x_db;
      const wy = toriMap.height - y_db - h;
      this.drawWorldTex(ctx, rel, wx, wy, w, h, false);

      const mirrorCenter = isFullDouble || (isArenaDouble && imgId >= 145 && imgId <= 178 && wx + w <= mapW / 2 + 12);
      if (mirrorCenter) {
        const mwx = mapW - (wx + w);
        if (Math.abs(mwx - wx) > 1) {
          this.drawWorldTex(ctx, rel, mwx, wy, w, h, true);
        }
      }
    }
  }

  renderMapMainLayer(ctx, mapCfg) {
    const fireFrame = (Math.floor(this.animClock * 10) % 4) + 1;
    const toriMap = this._resolveToriMap(mapCfg);

    // 1. VẼ CẢNH VẬT BACKGROUND ITEM NGUYÊN BẢN (LAYER 1 & 2: NHÀ CỬA, THẦN ĐIỆN, THÁP KARIN, ĐẤU TRƯỜNG)
    this._drawToriBgItemLayer(ctx, toriMap, 1, 2);

    // 2. VẼ TILE NỀN ĐẤT & MẶT ĐẤT (Bỏ qua tileID=13 của map trên không Thần Điện/Tháp Karin/Kaio vì tile 13 chỉ là mặt nạ va chạm)
    let hasOfficialTiles = false;
    if (toriMap && toriMap.tiles && toriMap.tiles.length > 0 && toriMap.tileID) {
      hasOfficialTiles = true;
      if (toriMap.tileID !== 13) {
        const z = this.worldZoom || 1;
        const tmw = toriMap.tmw;
        const tmh = toriMap.tmh;
        const tileID = toriMap.tileID;
        const mapH = toriMap.height;
        const camLeft = this.camX - this.vw / (2 * z);
        const camBot = this.camY - this.vh / (2 * z);

        const minTileX = Math.max(0, Math.floor((camLeft - 48) / 24));
        const maxTileX = Math.min(tmw - 1, Math.ceil((camLeft + this.vw / z + 48) / 24));

        // Cột biên (tx=0, tx=tmw-1) & hàng đáy (ty=tmh-1) chứa gạch đánh dấu va chạm đơn sắc (14_6 xanh lá, 15_6/7, 22_17 đen...): thay bằng gạch lân cận hoặc bỏ qua
        const BORDER_SENTINEL_TILES = {
          14: [6],
          15: [6, 7],
          22: [17],
          23: [20],
          26: [6],
          28: [34],
          29: [37],
          30: [28],
          31: [30],
          32: [33],
        };
        const sentinels = BORDER_SENTINEL_TILES[tileID] || [];
        const isEdgeCell = (tx, ty) => tx === 0 || tx === tmw - 1 || ty === tmh - 1;
        const isOpaqueSentinel = (val, tx, ty) => (tileID === 1 && val === 39) || (isEdgeCell(tx, ty) && sentinels.includes(val));

        // Round shared edges once in backing-store pixels, including fractional DPR.
        const sx = this._targetW / this.vw;
        const sy = this._targetH / this.vh;
        const edgeX = tx => Math.round((tx * 24 - camLeft) * z * sx) / sx;
        const edgeY = ty => Math.round((this.vh - (mapH - ty * 24 - camBot) * z) * sy) / sy;
        const prevSmooth = ctx.imageSmoothingEnabled;
        ctx.imageSmoothingEnabled = false;
        for (let ty = 0; ty < tmh; ty++) {
          const rowIdx = ty * tmw;
          const wy = mapH - (ty + 1) * 24;
          const vy = (wy - camBot) * z;
          if (vy + 24 * z < -48 || vy > this.vh + 48) continue;

          const py0 = edgeY(ty);
          const ph = edgeY(ty + 1) - py0;

          for (let tx = minTileX; tx <= maxTileX; tx++) {
            let tVal = toriMap.tiles[rowIdx + tx];
            if (isOpaqueSentinel(tVal, tx, ty) || (ty === tmh - 1 && tVal <= 0)) {
              const srcTy = (ty === tmh - 1 && ty > 0) ? tmh - 2 : ty;
              const srcTx = tx === 0 && tmw > 1 ? 1 : (tx === tmw - 1 && tmw > 1 ? tmw - 2 : tx);
              const neighbor = toriMap.tiles[srcTy * tmw + srcTx];
              tVal = (neighbor > 0 && !isOpaqueSentinel(neighbor, srcTx, srcTy)) ? neighbor : 0;
            }
            if (tVal <= 0) continue;

            const tileImg = assets.tex(`tile/${tileID}_${tVal}.png`);
            if (!tileImg || tileImg.naturalWidth <= 0) continue;

            const px0 = edgeX(tx);
            const pw = edgeX(tx + 1) - px0;
            ctx.drawImage(tileImg, px0, py0, pw, ph);
          }
        }
        ctx.imageSmoothingEnabled = prevSmooth;
      }
    }

    // Fallback nền đất mượt mà NẾU bản đồ không có tileset chính thức từ TORI
    if (!hasOfficialTiles) {
      const z = this.worldZoom || 1;
      const theme = mapCfg.planetTheme || 'traidat';
      const camOffX = this.camX - this.vw / (2 * z);
      const maxTiles = Math.ceil(mapCfg.width / 48) + 3;
      const startI = Math.max(-2, Math.floor((camOffX - 60) / 48));
      const endI = Math.min(maxTiles, Math.ceil((camOffX + this.vw / z + 60) / 48));

      if (theme === 'xayda') {
        for (let i = startI; i < endI; i++) {
          const tx = i * 48;
          const mIdx = ((i + 50) % 5) + 1;
          const dIdx = ((i + 30) % 3) + 1;
          this.drawWorldTex(ctx, `map/xayda/chung/dat/matdat_xayda${mIdx}.png`, tx, 125, 49, 49);
          this.drawWorldTex(ctx, `map/xayda/chung/dat/dat_xayda${dIdx}.png`, tx, 75, 49, 49);
          this.drawWorldTex(ctx, `map/xayda/chung/dat/longdat_xayda${dIdx}.png`, tx, 25, 49, 49);
        }
      } else if (theme === 'namek') {
        for (let i = startI; i < endI; i++) {
          const tx = i * 48;
          const mIdx = ((i + 48) % 3) + 1;
          const dIdx = ((i + 30) % 2) + 1;
          this.drawWorldTex(ctx, `map/namek/matdat_namek${mIdx}.png`, tx, 125, 49, 49);
          this.drawWorldTex(ctx, `map/namek/dat_namek${dIdx}.png`, tx, 75, 49, 49);
          this.drawWorldTex(ctx, `map/namek/longdat_namek1.png`, tx, 25, 49, 49);
        }
      } else {
        for (let i = startI; i < endI; i++) {
          const tx = i * 48;
          const mIdx = ((i + 48) % 3) + 1;
          const dIdx = ((i + 30) % 2) + 1;
          this.drawWorldTex(ctx, `map/traidat/chung/dat/matdat_traidat${mIdx}.png`, tx, 125, 49, 49);
          this.drawWorldTex(ctx, `map/traidat/chung/dat/dat_traidat${dIdx}.png`, tx, 75, 49, 49);
          this.drawWorldTex(ctx, `map/traidat/chung/dat/longdat_traidat${dIdx}.png`, tx, 25, 49, 49);
        }
      }
    }

    // Lửa nướng đùi gà sinh động tại bếp lửa Nhà Gôhan
    if (mapCfg.id === 0 || (toriMap && toriMap.id === 21)) {
      this.drawWorldTex(ctx, `hieuung/hieuungmap/lua${fireFrame}.png`, 276, 144, 32, 38);
    }
  }

  // ==================== VẼ LỚP TIỀN CẢNH CHE PHỦ TRƯỚC NHÂN VẬT (CHUẨN 100% TEA MOBI / TORI) ====================
  renderMapForegroundLayer(ctx, mapCfg) {
    const toriMap = this._resolveToriMap(mapCfg);

    // VẼ CẢNH VẬT TIỀN CẢNH (LAYER 3 & 4: BỤI CỎ, HOA TRẮNG, CÂY PHÍA TRƯỚC NHÂN VẬT)
    this._drawToriBgItemLayer(ctx, toriMap, 3, 4);

    // Hiệu ứng ánh sáng nhẹ
    if (mapCfg.id === 0 || mapCfg.id === 1 || (toriMap && (toriMap.id === 0 || toriMap.id === 21))) {
      ctx.save();
      ctx.globalAlpha = 0.15;
      this.drawWorldTex(ctx, 'hieuung/hieuungmap/light.png', 140, 310, 560, 460);
      ctx.restore();
    }
  }

  // ==================== BẢNG TÊN QUA MAP CHUẨN 100% ManHinhNhaGohan & ManHinhLangAru ====================
  renderWaypointSigns(ctx, mapCfg, signs) {
    for (let i = 0; i < mapCfg.waypoints.length; i++) {
      const wp = mapCfg.waypoints[i];

      // Vệt sáng trắng xanh sát mặt đất ở rìa lối đi chuẩn Ngọc Rồng Online Teamobi
      if (typeof wp.groundGlowX === 'number') {
        const gTop = this.getGroundTopAt(wp.groundGlowX, mapCfg, this.player.y);
        if (gTop < 0) continue;
        const gv = this.worldToView(wp.groundGlowX, gTop);
        if (gv.vx > -60 && gv.vx < this.vw + 60) {
          const pulse = 0.55 + Math.sin(this.animClock * 5) * 0.2;
          ctx.save();
          ctx.globalAlpha = pulse;
          this.hud.fillRectGdx(ctx, gv.vx - 19, gv.vy - 1, 38, 6, '#e0f2fe', '#38bdf8', 1.2);
          ctx.restore();
        }
      }
    }

    for (const { wp, x, y, w, h } of signs) {
      this.hud.fillRectGdx(ctx, x, y, w, h, 'rgba(0, 0, 0, 0.56)', null);
      this.hud.drawText(ctx, wp.label, x + w / 2, y + 17, {
        size: 12.5,
        color: '#ffffff',
        stroke: '#3f3f46',
        strokeWidth: 2,
        align: 'center'
      });
    }
  }

  // ==================== VẼ NPC CHUẨN MODULAR ====================
  // Lay out labels after the foreground so foliage and nearby actors cannot
  // cover them. Keep the player nearest their head when sharing an NPC's X.
  _drawWorldNames(ctx, signs) {
    const occupied = signs.slice();
    for (const label of this._worldNames) {
      const { text, color, size, marker } = label;
      if (!text) continue;
      const w = Math.max(38, text.length * size * 0.64 + 8);
      const x = Math.max(3, Math.min(this.vw - w - 3, label.vx - w / 2));
      const h = marker ? 46 : 17;
      let y = Math.round(label.vy) - 4;
      if (label.vx < -w / 2 || label.vx > this.vw + w / 2 || y < 0 || y > this.vh) continue;
      for (let i = 0; i < occupied.length; i++) {
        const hit = occupied.find(b => x < b.x + b.w && x + w > b.x && y < b.y + b.h && y + h > b.y);
        if (!hit) break;
        y = hit.y + hit.h + 2;
      }
      y = Math.min(y, this.vh - h);
      occupied.push({ x, y, w, h });
      this.hud.drawText(ctx, text, x + w / 2, y + 4, { size, color, align: 'center' });
      if (marker) {
        this.hud.drawTex(ctx, marker, x + w / 2 - 10, y + 18 + Math.sin(this.animClock * 6) * 3, 20, 24);
      }
    }
  }

  renderNpcs(ctx) {
    const mapCfg = MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];
    const z = this.worldZoom || 1;
    const camLeft = this.camX - this.vw / (2 * z);
    const bob = Math.floor(this.animClock * 3) % 2 === 0 ? 0 : -0.7;
    const quest = STORY_QUESTS.find((q) => q.id === this.player.questId);
    const curStep = quest ? quest.steps[this.player.questStep || 0] : null;

    const toriMap = this._resolveToriMap(mapCfg);
    const hasBgTree = toriMap && toriMap.bgItems && toriMap.bgItems.some((it) => BG_ITEM_TEMPLATES[it.id]?.idImage === 100);
    const hasBgChest = toriMap && toriMap.bgItems && toriMap.bgItems.some((it) => BG_ITEM_TEMPLATES[it.id]?.idImage === 99);

    for (let i = 0; i < this.npcs.length; i++) {
      const npc = this.npcs[i];
      if (npc.kind === 'meat' && npc.eaten) continue;
      // Frustum Culling cho NPC nằm ngoài tầm nhìn Camera
      if (npc.x < camLeft - 180 || npc.x > camLeft + this.vw / z + 180) continue;

      let headTopY = npc.y + 42;

      if (npc.kind === 'senzu_tree') {
        if (!hasBgTree) {
          const lv = Math.min(10, Math.max(1, this.player.senzuCount || 5));
          const treePath = `nhanvat/npc/dau_traidat/caydau${lv}.png`;
          const img = assets.tex(treePath);
          const tw = img ? img.naturalWidth * 0.36 : 50;
          const th = img ? img.naturalHeight * 0.36 : 70;
          this.drawWorldTex(ctx, treePath, npc.x - tw / 2, npc.y, tw, th);
          headTopY = npc.y + th + 4;
        } else {
          headTopY = npc.y + 72;
        }
      } else if (npc.kind === 'spaceship') {
        const img = assets.tex(npc.tex);
        const iw = img ? img.naturalWidth * 0.90 : 62;
        const ih = img ? img.naturalHeight * 0.90 : 54;
        this.drawWorldTex(ctx, npc.tex, npc.x - iw / 2, npc.y, iw, ih);
        headTopY = npc.y + ih + 5;
      } else if (npc.kind === 'sprite') {
        const img = assets.tex(npc.tex);
        const sc = npc.scale || 0.29;
        const iw = img ? img.naturalWidth * sc : 36;
        const ih = img ? img.naturalHeight * sc : 44;
        const flipNpc = npc.nativeRight ? this.player.x < npc.x : this.player.x > npc.x;
        this.drawWorldTex(ctx, npc.tex, npc.x - iw / 2, npc.y + bob * 0.5, iw, ih, flipNpc);
        headTopY = npc.y + ih + 4;
      } else if (npc.kind === 'chest') {
        if (!hasBgChest) {
          const img = assets.tex(npc.tex);
          const iw = img ? img.naturalWidth * 0.36 : 34;
          const ih = img ? img.naturalHeight * 0.36 : 24;
          this.drawWorldTex(ctx, npc.tex, npc.x - iw / 2, npc.y, iw, ih);
          headTopY = npc.y + ih + 5;
        } else {
          headTopY = npc.y + 28;
        }
      } else if (npc.kind === 'meat') {
        const img = assets.tex(npc.tex);
        const iw = img ? img.naturalWidth * 0.62 : 20;
        const ih = img ? img.naturalHeight * 0.62 : 15;
        this.drawWorldTex(ctx, npc.tex, npc.x - iw / 2, npc.y, iw, ih);
        headTopY = npc.y + ih + 5;
      } else if (npc.kind === 'modular') {
        const off = NPC_OFFSETS[npc.folder] || { chanX: 0, chanY: 0, thanX: 0, thanY: 0, dauX: 0, dauY: -18, extraThanY: 0 };
        const chanPath = `nhanvat/npc/${npc.folder}/chan.png`;
        const thanPath = `nhanvat/npc/${npc.folder}/than.png`;
        const dauPath = `nhanvat/npc/${npc.folder}/dau.png`;
        const chanImg = assets.tex(chanPath);
        const thanImg = assets.tex(thanPath);
        const dauImg = assets.tex(dauPath);

        if (chanImg && thanImg && dauImg) {
          const s = npc.scale || 0.29;
          const cw = chanImg.naturalWidth * s;
          const ch = chanImg.naturalHeight * s;
          const tw = thanImg.naturalWidth * s;
          const th = thanImg.naturalHeight * s;
          const dw = dauImg.naturalWidth * s;
          const dh = dauImg.naturalHeight * s;

          if (off.mode === 'tori') {
            const u = s * 4;
            const lx = npc.x + (-9 + off.l[0]) * u;
            const ly = npc.y + ((off.legAnchorY || 12) - off.l[1]) * u - ch;
            const bx = npc.x + (-9 + off.b[0]) * u;
            const by = npc.y + (18 - off.b[1]) * u - th + bob;
            const hx = npc.x + (-9 + off.h[0]) * u;
            const hy = npc.y + ((off.headAnchorY || 34) - off.h[1]) * u - dh + bob;
            this.drawWorldTex(ctx, chanPath, lx, ly, cw, ch);
            if (off.order === 'body_top') {
              this.drawWorldTex(ctx, dauPath, hx, hy, dw, dh);
              this.drawWorldTex(ctx, thanPath, bx, by, tw, th);
            } else {
              this.drawWorldTex(ctx, thanPath, bx, by, tw, th);
              this.drawWorldTex(ctx, dauPath, hx, hy, dw, dh);
            }
            headTopY = Math.max(hy + dh, by + th) + 4;
          } else {
            const sr = s / 0.5;
            const chanY = npc.y + off.chanY * sr;
            const thanY = npc.y + ch + bob + (-10.2 + off.thanY + (off.extraThanY || 0)) * sr;
            const dauY = npc.y + ch + bob + th + off.dauY * sr;

            this.drawWorldTex(ctx, chanPath, npc.x - cw / 2 + off.chanX * sr, chanY, cw, ch);
            this.drawWorldTex(ctx, dauPath, npc.x - dw / 2 + off.dauX * sr, dauY, dw, dh);
            this.drawWorldTex(ctx, thanPath, npc.x - tw / 2 + off.thanX * sr, thanY, tw, th);
            headTopY = dauY + dh + 4;
          }
        }
      }

      const { vx, vy } = this.worldToView(npc.x, headTopY);

      // Hiển thị dấu chấm hỏi nhiệm vụ ngay trên NPC cần tương tác của bước hiện tại!
      const isNpcQuestTarget = curStep && (
        curStep.targetId === npc.id ||
        (curStep.type === 'talk_elder' && ['ong_gohan', 'ong_paragus', 'ong_moori'].includes(npc.id)) ||
        (curStep.type === 'talk_master' && ['quy_lao_kame', 'vua_vegeta', 'truong_lao_guru'].includes(npc.id))
      );
      const marker = this.selectedTarget === npc ? 'hud/giaodientrong/clicknpc.png'
        : isNpcQuestTarget ? 'hud/giaodientrong/dauhoicham.png' : null;
      this._worldNames.push({ text: npc.name, vx, vy, marker, size: 11, color: '#fde047' });
    }
  }

  // ==================== VẼ QUÁI VẬT & BOSS (100% SPRITE THẬT!) ====================
  renderMonsters(ctx) {
    const z = this.worldZoom || 1;
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (m.dead) continue;

      const { vx, vy } = this.worldToView(m.x, m.y);
      if (vx < -160 || vx > this.vw + 160) continue;

      let topOffset = 58;
      // Kiểm tra hướng gốc của từng sprite (nativeLeft: true thì đi sang phải cần flip, ngược lại đi sang trái cần flip)
      const flipX = m.nativeLeft ? m.dir > 0 : m.dir < 0;

      // Loại bỏ hoàn toàn ctx.filter = 'brightness(1.6)' (vốn ép trình duyệt fallback về CPU/FBO gây khựng nặng khi đánh nhanh!)
      const isHurt = m.hurtTimer > 0;
      if (isHurt) {
        ctx.globalAlpha = 0.78;
      }

      if ((m.socolaTimer || 0) > 0) {
        // Đang bị Biến Sôcôla (DataNRO #18) -> Vẽ thanh Sôcôla 4133.png nảy nhẹ trên mặt đất!
        const bobChoc = Math.abs(Math.sin(this.animClock * 6)) * 4;
        this.drawWorldTex(ctx, 'vatpham/datanro/4133.png', m.x - 14, m.y + bobChoc, 28, 28);
        topOffset = 34;
      } else if (m.renderType === 'dummy') {
        const texPath = m.hurtTimer > 0 ? m.hitTex : m.idleTex;
        const img = assets.tex(texPath);
        if (img) {
          const w = img.naturalWidth * m.scale;
          const h = img.naturalHeight * m.scale;
          this.drawWorldTex(ctx, texPath, m.x - w / 2, m.y, w, h, false);
          topOffset = h + 4;
        }
      } else if (m.renderType === 'frames' && m.frames) {
        if (m.isBoss && m.auraColor) {
          const auraFrames = m.auraColor === 'tim'
            ? ['Small975.png', 'Small977.png', 'Small978.png', 'Small986.png']
            : ['Small982.png', 'Small983.png', 'Small984.png', 'Small985.png'];
          const auraFolder = m.auraColor === 'tim' ? 'tím' : 'xanh nhạt';
          const af = auraFrames[Math.floor(this.animClock * 10) % auraFrames.length];
          this.drawWorldTex(ctx, `hieuung/hieuunggame/aura/${auraFolder}/${af}`, m.x - 33, m.y - 4, 66, 74);
        }
        const fIdx = Math.floor(this.animClock * 7 + i) % m.frames.length;
        const fPath = m.frames[fIdx];
        const img = assets.tex(fPath);
        if (img) {
          const w = img.naturalWidth * m.scale;
          const h = img.naturalHeight * m.scale;
          this.drawWorldTex(ctx, fPath, m.x - w / 2, m.y, w, h, flipX);
          topOffset = h + 4;
        }
      } else if (m.renderType === 'sheet_vertical' && m.sheet) {
        const img = assets.tex(m.sheet);
        if (img) {
          const fh = img.naturalHeight / m.frameCount;
          const fIdx = Math.floor(this.animClock * 8 + i) % m.frameCount;
          const dw = m.drawW * z;
          const dh = m.drawH * z;
          const cy = this.vh - vy - dh;
          if (flipX) {
            ctx.save();
            ctx.translate(vx + dw / 2, cy);
            ctx.scale(-1, 1);
            ctx.drawImage(img, 0, fIdx * fh, img.naturalWidth, fh, 0, 0, dw, dh);
            ctx.restore();
          } else {
            ctx.drawImage(img, 0, fIdx * fh, img.naturalWidth, fh, vx - dw / 2, cy, dw, dh);
          }
          topOffset = m.drawH + 4;
        }
      } else if (m.renderType === 'caitrang' && m.caitrangKey) {
        if (m.isBoss) {
          const auraFrames = m.auraColor === 'tim'
            ? ['Small975.png', 'Small977.png', 'Small978.png', 'Small986.png']
            : ['Small982.png', 'Small983.png', 'Small984.png', 'Small985.png'];
          const auraFolder = m.auraColor === 'tim' ? 'tím' : 'xanh nhạt';
          const af = auraFrames[Math.floor(this.animClock * 10) % auraFrames.length];
          this.drawWorldTex(ctx, `hieuung/hieuunggame/aura/${auraFolder}/${af}`, m.x - 29, m.y - 4, 58, 66);
        }
        topOffset = this.drawModularCharacter(ctx, {
          wx: m.x,
          wy: m.y,
          dir: m.dir,
          state: m.caitrangKey === 'khi_7' ? 'DUNG_YEN' : (m.stunTimer > 0 ? 'DUNG_YEN' : 'DI_CHUYEN'),
          runFrame: Math.floor(this.animClock * 9 + i) % 5,
          caitrangKey: m.caitrangKey,
          scale: m.scale || 0.35
        });
      }

      if (isHurt) {
        ctx.globalAlpha = 1;
      }

      // Hiệu ứng vòng Trói (DataNRO #23) hoặc Ngủ Say Thôi Miên (DataNRO #22)
      if ((m.bindTimer || 0) > 0) {
        ctx.save();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(vx, this.vh - vy - 18 * z, 22 * z, 8 * z, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if ((m.sleepTimer || 0) > 0) {
        this.hud.drawText(ctx, '💤 Zzz', vx, vy + (topOffset + 12) * z, { size: 10.5, color: '#e879f9', align: 'center' });
      }

      const barW = m.isBoss ? 58 : 38;
      const barH = m.isBoss ? 6 : 4;
      const hpRatio = m.maxHp > 0 ? Math.max(0, m.hp / m.maxHp) : 0;
      const headY = vy + topOffset * z;

      this.hud.fillRectGdx(ctx, vx - barW / 2, headY, barW, barH, '#111827', '#000000', 1);
      this.hud.fillRectGdx(ctx, vx - barW / 2 + 1, headY + 1, (barW - 2) * hpRatio, barH - 2, m.isBoss ? '#f59e0b' : '#ef4444', null);

      if (m.isBoss || m.renderType === 'dummy' || this.selectedTarget === m) {
        this._worldNames.push({ text: m.name, vx, vy: headY + barH + 5,
          size: m.isBoss ? 11 : 10,
          color: m.isBoss ? '#fca5a5' : '#ffffff'
        });
      }

      if (this.selectedTarget === m) {
        this.hud.drawTex(ctx, 'hud/giaodientrong/clicknpc.png', vx - 8, headY + barH + 15 + Math.sin(this.animClock * 8) * 2.5, 16, 16);
      }
    }
  }

  // ==================== HOẠT CẢNH TÀU VŨ TRỤ CAPSULE CẤT / HẠ CÁNH ====================
  renderSpaceshipCutscene(ctx) {
    const sa = this.spaceshipAnim;
    if (!sa) return;
    const isOpen = sa.phase === 'landing' && sa.y <= sa.targetY + 2;
    const podTex = isOpen ? 'vatpham/taubay/myTexture2dmaybay4b.png' : 'vatpham/taubay/myTexture2dmaybay4a.png';
    const podW = isOpen ? 60 : 46;
    const podH = 46;

    if (!isOpen) {
      // Vệt lửa phản lực bên dưới tàu vũ trụ
      const fireF = (Math.floor(this.animClock * 16) % 4) + 1;
      this.drawWorldTex(ctx, `hieuung/hieuungmap/lua${fireF}.png`, sa.x - 12, sa.y - 16, 24, 26);
    }
    this.drawWorldTex(ctx, podTex, sa.x - podW / 2, sa.y, podW, podH);
    if (isOpen) {
      this.renderPlayer(ctx);
    }
  }

  // ==================== VẼ NHÂN VẬT MODULAR CHUẨN KHỚP NỐI CHÂN-THÂN-ĐẦU ====================
  _getCharacterAvatarPath(caitrangItem, tempTransformKey, planetIdx, charIdx, isDetu = false) {
    const vis = resolveCaitrangVisual(tempTransformKey, caitrangItem);
    if (vis?.mode === 'modular') {
      const fullNum = NUMERIC_FULL_CAITRANG[vis.key];
      if (fullNum) return `nhanvat/caitrang/${vis.key}/${fullNum.avt}`;
      const numParts = NUMERIC_CAITRANG_PARTS[vis.key];
      if (numParts) return `nhanvat/caitrang/${vis.key}/${numParts.avt}`;
      return `nhanvat/caitrang/${vis.key}/avt.png`;
    }
    if (vis?.mode === 'boss') {
      const defIcon = caitrangItem ? ITEM_CATALOG[caitrangItem.id]?.icon : null;
      return defIcon || `nhanvat/quai/boss/${vis.key}/f0.png`;
    }
    if (vis?.mode === 'npc' && vis.tex) return vis.tex;
    if (vis?.mode === 'icon_head' && vis.iconPath) return vis.iconPath;

    if (isDetu) {
      const detuPlanet = PLANET_DEFS[planetIdx || 0] || PLANET_DEFS[0];
      return `nhanvat/detu/${detuPlanet.key}/avtlon.png`;
    }
    if (planetIdx === 0) {
      const avts = ['Goku_base', 'Krillin_base', 'Yamcha_base'];
      return `nhanvat/traidat/avatar/${avts[charIdx] || 'Goku_base'}/avt.png`;
    }
    return selectionHead(planetIdx, charIdx);
  }

  getPlayerAvatarPath() {
    const p = this.player;
    return this._getCharacterAvatarPath(p.equipped?.caitrang, p.tempTransformKey, p.planet, p.characterIndex, false);
  }

  getDetuAvatarPath() {
    const d = this.player?.detu;
    if (!d) return 'nhanvat/detu/traidat/avtlon.png';
    return this._getCharacterAvatarPath(d.equipped?.caitrang, null, d.planet || 0, 1, true);
  }

  drawModularCharacter(ctx, cfg) {
    const {
      wx,
      wy,
      dir,
      state, // 'DUNG_YEN' | 'DI_CHUYEN' | 'NHAY' | 'ROI' | 'BAY' | 'GONG'
      runFrame = 0,
      planetIdx = 0,
      charIdx = 0,
      aoSet = 'set_base',
      quanSet = 'set_base',
      caitrangKey = null,
      caitrangVis = null,
      attackTimer = 0,
      attackFrame = 0,
      scale = 0.5
    } = cfg;

    const flipX = dir < 0;
    const dirSign = flipX ? -1 : 1;
    const vis = caitrangVis || (caitrangKey ? { mode: 'modular', key: caitrangKey } : null);

    // 1. Hỗ trợ Cải Trang hóa BOSS / NPC nguyên khối (Fide Vàng #629, Mabư, Xên, Cooler...)
    if (vis && (vis.mode === 'boss' || vis.mode === 'npc')) {
      const fIdx = Math.floor(this.animClock * 6) % 3;
      const texPath = vis.mode === 'boss' ? `nhanvat/quai/boss/${vis.key}/f${fIdx}.png` : vis.tex;
      const img = assets.tex(texPath);
      if (img) {
        const ratio = scale / 0.29;
        const drawScale = 0.34 * ratio;
        const w = img.naturalWidth * drawScale;
        const h = img.naturalHeight * drawScale;
        if (vis.tintGold) {
          ctx.save();
          ctx.shadowColor = '#facc15';
          ctx.shadowBlur = 10;
          this.drawWorldTex(ctx, texPath, wx - w / 2, wy, w, h, flipX);
          ctx.restore();
        } else {
          this.drawWorldTex(ctx, texPath, wx - w / 2, wy, w, h, flipX);
        }
        return h + 6;
      }
    }

    const effCaitrangKey = vis?.mode === 'modular' ? vis.key : null;
    const fullNum = effCaitrangKey ? NUMERIC_FULL_CAITRANG[effCaitrangKey] : null;
    const headNum = effCaitrangKey && !fullNum ? NUMERIC_CAITRANG_PARTS[effCaitrangKey] : null;
    const pFolder = planetIdx === 1 ? 'xayda' : 'traidat';
    const resolveCloth = (s) => (s === 'set_huy_diet' || s === 'set_thien_su' || s === 'set_than_linh')
      ? 'set_huy_diet'
      : (s === 'set_base' ? 'set_base' : 'set_cam');
    const safeAoSet = headNum?.suit || (vis?.mode === 'icon_head' ? 'set_huy_diet' : resolveCloth(aoSet));
    const safeQuanSet = headNum?.suit || (vis?.mode === 'icon_head' ? 'set_huy_diet' : resolveCloth(quanSet));
    // The shared action set has complete attack/charge frames. Xayda's
    // "bay" files duplicate the idle pose with incompatible joint coordinates.
    const clothBase = set => `nhanvat/${set === 'set_cam' ? 'traidat' : pFolder}/do/${set}/`;
    const aoBase = clothBase(safeAoSet);
    const quanBase = clothBase(safeQuanSet);
    const starter = !effCaitrangKey && vis?.mode !== 'icon_head';
    const idlePiece = (set, part, base) => {
      if (starter && (set === 'set_namek' || set === 'set_xayda')) {
        const key = set.slice(4);
        return `hud/giaodienngoai/${key}/${part}${key}.png`;
      }
      return base + part + 'dung.png';
    };

    let dauPath = '';
    let thanPath = '';
    let chanPath = '';
    let fallbackDau = '';
    let fallbackThan = '';
    let fallbackChan = '';

    if (fullNum) {
      const base = `nhanvat/caitrang/${effCaitrangKey}/`;
      dauPath = state === 'DI_CHUYEN' ? `${base}${fullNum.dauchay}` : `${base}${fullNum.daudung}`;
      fallbackDau = `${base}${fullNum.daudung}`;
      fallbackThan = `${base}${fullNum.thandung}`;
      fallbackChan = `${base}${fullNum.chandung}`;
      if (attackTimer > 0 && fullNum.attack?.length) {
        thanPath = `${base}${fullNum.attack[attackFrame % fullNum.attack.length]}`;
        chanPath = state === 'DI_CHUYEN'
          ? `${base}${fullNum.chanchay[runFrame % fullNum.chanchay.length]}`
          : (state === 'NHAY' || state === 'ROI' || state === 'BAY')
            ? `${base}${fullNum.channhay}`
            : `${base}${fullNum.changong || fullNum.chandung}`;
      } else if (state === 'DI_CHUYEN') {
        thanPath = `${base}${fullNum.thanchay[runFrame % fullNum.thanchay.length]}`;
        chanPath = `${base}${fullNum.chanchay[runFrame % fullNum.chanchay.length]}`;
      } else if (state === 'NHAY') {
        thanPath = `${base}${fullNum.thannhay}`;
        chanPath = `${base}${fullNum.channhay}`;
      } else if (state === 'ROI') {
        thanPath = `${base}${fullNum.thanroi}`;
        chanPath = `${base}${fullNum.chanroi}`;
      } else if (state === 'BAY') {
        thanPath = `${base}${fullNum.thanbay}`;
        chanPath = `${base}${fullNum.chanbay}`;
      } else if (state === 'GONG') {
        thanPath = `${base}${fullNum.thanthu || fullNum.thandung}`;
        chanPath = `${base}${fullNum.changong || fullNum.chandung}`;
      } else {
        thanPath = fallbackThan;
        chanPath = fallbackChan;
      }
    } else if (effCaitrangKey && !headNum) {
      const base = `nhanvat/caitrang/${effCaitrangKey}/`;
      dauPath = state === 'DI_CHUYEN' ? `${base}dauchay.png` : `${base}daudung.png`;
      fallbackDau = `${base}daudung.png`;
      fallbackThan = `${base}thandung.png`;
      fallbackChan = `${base}chandung.png`;

      const atkList = CAITRANG_ATTACK_FRAMES[effCaitrangKey];
      if (attackTimer > 0 && Array.isArray(atkList) && atkList.length > 0) {
        thanPath = `${base}${atkList[attackFrame % atkList.length]}`;
        if (state === 'DI_CHUYEN') chanPath = `${base}chanchay (${(runFrame % 5) + 1}).png`;
        else if (state === 'NHAY' || state === 'ROI' || state === 'BAY') chanPath = `${base}channhay.png`;
        else chanPath = assets.tex(`${base}changong.png`) ? `${base}changong.png` : fallbackChan;
      } else if (state === 'DI_CHUYEN') {
        thanPath = `${base}thanchay (${(runFrame % 5) + 1}).png`;
        chanPath = `${base}chanchay (${(runFrame % 5) + 1}).png`;
      } else if (state === 'NHAY') {
        thanPath = `${base}thannhay.png`;
        chanPath = `${base}channhay.png`;
      } else if (state === 'ROI') {
        thanPath = `${base}thanroi.png`;
        chanPath = `${base}chanroi.png`;
      } else if (state === 'BAY') {
        thanPath = assets.tex(`${base}thanbay.png`) ? `${base}thanbay.png` : `${base}thannhay.png`;
        chanPath = `${base}chanbay.png`;
      } else if (state === 'GONG') {
        thanPath = assets.tex(`${base}thanthu.png`) ? `${base}thanthu.png` : fallbackThan;
        chanPath = assets.tex(`${base}changong.png`) ? `${base}changong.png` : fallbackChan;
      } else {
        thanPath = fallbackThan;
        chanPath = fallbackChan;
      }
    } else {
      if (headNum) {
        const base = `nhanvat/caitrang/${effCaitrangKey}/`;
        dauPath = state === 'DI_CHUYEN' ? `${base}${headNum.runHead}` : `${base}${headNum.standHead}`;
        fallbackDau = `${base}${headNum.standHead}`;
      } else if (vis?.mode === 'icon_head') {
        dauPath = vis.iconPath;
        fallbackDau = vis.iconPath;
      } else if (planetIdx === 0) {
        const avts = ['Goku_base', 'Krillin_base', 'Yamcha_base'];
        const av = avts[charIdx % 3] || 'Goku_base';
        dauPath = `nhanvat/traidat/avatar/${av}/${state === 'DI_CHUYEN' ? 'dauchay.png' : 'daudung.png'}`;
        fallbackDau = `nhanvat/traidat/avatar/${av}/daudung.png`;
      } else {
        dauPath = fallbackDau = selectionHead(planetIdx, charIdx);
      }

      fallbackChan = idlePiece(quanSet, 'chan', quanBase);
      fallbackThan = idlePiece(aoSet, 'than', aoBase);

      if (attackTimer > 0) {
        const atkFrames = safeAoSet === 'set_huy_diet'
          ? ['6261.png', '6262.png', '6263.png', '6264.png', '6265.png']
          : (safeAoSet === 'set_base'
            ? ['588.png', '589.png', '590.png', '591.png', '592.png']
            : ['thanthu.png', 'thanban.png', 'thannhay.png', 'thanthu.png', 'thanban.png']);
        const cand = `${aoBase}${atkFrames[attackFrame % atkFrames.length]}`;
        thanPath = assets.tex(cand) ? cand : `${aoBase}thannhay.png`;
        if (state === 'DI_CHUYEN') chanPath = `${quanBase}chanchay (${(runFrame % 5) + 1}).png`;
        else if (state === 'NHAY' || state === 'ROI' || state === 'BAY') chanPath = `${quanBase}channhay.png`;
        else chanPath = assets.tex(`${quanBase}changong.png`) ? `${quanBase}changong.png` : `${quanBase}chandung.png`;
      } else if (state === 'DI_CHUYEN') {
        thanPath = `${aoBase}thanchay (${(runFrame % 5) + 1}).png`;
        chanPath = `${quanBase}chanchay (${(runFrame % 5) + 1}).png`;
      } else if (state === 'NHAY') {
        thanPath = `${aoBase}thannhay.png`;
        chanPath = `${quanBase}channhay.png`;
      } else if (state === 'ROI') {
        thanPath = `${aoBase}thanroi.png`;
        chanPath = `${quanBase}chanroi.png`;
      } else if (state === 'BAY') {
        thanPath = `${aoBase}thannhay.png`;
        chanPath = `${quanBase}chanbay${pFolder === 'xayda' && safeQuanSet !== 'set_cam' ? '1' : ''}.png`;
      } else if (state === 'GONG') {
        thanPath = assets.tex(`${aoBase}thangong.png`) ? `${aoBase}thangong.png` : (assets.tex(`${aoBase}thanthu.png`) ? `${aoBase}thanthu.png` : fallbackThan);
        chanPath = assets.tex(`${quanBase}changong.png`) ? `${quanBase}changong.png` : fallbackChan;
      } else {
        thanPath = fallbackThan;
        chanPath = fallbackChan;
      }
      // The fourth orange running frame is cropped through both boots.
      if (safeQuanSet === 'set_cam' && chanPath.endsWith('chanchay (4).png')) {
        chanPath = quanBase + 'chanchay (2).png';
      }
    }

    const defaultChan = 'nhanvat/traidat/do/set_cam/chandung.png';
    const defaultThan = 'nhanvat/traidat/do/set_cam/thandung.png';
    const defaultDau = selectionHead(planetIdx, charIdx);

    // Switch poses atomically so a late torso cannot be combined with running
    // legs or the head of a different costume.
    let actualChanPath = chanPath, actualThanPath = thanPath, actualDauPath = dauPath;
    const ready = (legs, body, head) => {
      const c = assets.tex(legs), t = assets.tex(body), d = assets.tex(head);
      return c && t && d;
    };
    let usingDefault = false;
    if (!ready(chanPath, thanPath, dauPath)) {
      if (ready(fallbackChan, fallbackThan, fallbackDau)) {
        actualChanPath = fallbackChan;
        actualThanPath = fallbackThan;
        actualDauPath = fallbackDau;
      } else {
        usingDefault = true;
        actualChanPath = defaultChan;
        actualThanPath = defaultThan;
        actualDauPath = defaultDau;
      }
    }

    const chanImg = assets.tex(actualChanPath);
    const thanImg = assets.tex(actualThanPath);
    const dauImg = assets.tex(actualDauPath);
    if (!chanImg || !thanImg || !dauImg) return 68;

    const effScale = scale * (!usingDefault && effCaitrangKey && CAITRANG_SCALE_MULT[effCaitrangKey] ? CAITRANG_SCALE_MULT[effCaitrangKey] : 1);
    const cw = chanImg.naturalWidth * effScale;
    const ch = chanImg.naturalHeight * effScale;
    const tw = thanImg.naturalWidth * effScale;
    const th = thanImg.naturalHeight * effScale;
    const isIconHead = vis?.mode === 'icon_head' && actualDauPath === vis.iconPath;
    const hMult = !usingDefault && effCaitrangKey && HEAD_SCALE_MULT[effCaitrangKey] ? HEAD_SCALE_MULT[effCaitrangKey] : 1;
    const headScale = isIconHead ? Math.min(effScale * 1.65, 28 / Math.max(1, dauImg.naturalWidth)) : effScale * hMult;
    const dw = dauImg.naturalWidth * headScale;
    const dh = dauImg.naturalHeight * headScale;

    const cAnc = partAnchors[actualChanPath] || MODULAR_PART_ANCHORS[actualChanPath] || [chanImg.naturalWidth, chanImg.naturalHeight, chanImg.naturalWidth / 2, chanImg.naturalHeight * 0.88, 0];
    const tAnc = partAnchors[actualThanPath] || MODULAR_PART_ANCHORS[actualThanPath] || [thanImg.naturalWidth, thanImg.naturalHeight, thanImg.naturalWidth / 2, 2, thanImg.naturalWidth / 2, thanImg.naturalHeight * 0.85];
    const dAnc = isIconHead
      ? [dauImg.naturalWidth, dauImg.naturalHeight, dauImg.naturalWidth / 2, 2]
      : (partAnchors[actualDauPath] || MODULAR_PART_ANCHORS[actualDauPath] || [dauImg.naturalWidth, dauImg.naturalHeight, dauImg.naturalWidth / 2, 2]);

    const scaleRatio = effScale / 0.5;
    const bob = state === 'DUNG_YEN'
      ? Math.sin(this.animClock * 4.5) * 0.75 * scaleRatio
      : (state === 'DI_CHUYEN'
        ? [0, -0.8, 0, -1.0, -0.4][runFrame % 5] * scaleRatio
        : (state === 'GONG' ? Math.sin(this.animClock * 24) * 0.6 * scaleRatio : 0));

    // Chuỗi khớp nối cứng từ bàn chân -> hông (chân/thân) -> cổ/cằm (thân/đầu): vẽ Đầu lên trên Thân chuẩn NRO
    const chanBottomY = wy - (cAnc[4] || 0) * effScale;
    const pelvisX = wx;
    const pelvisY = chanBottomY + cAnc[3] * effScale + bob;
    const thanBottomY = pelvisY - tAnc[3] * effScale;
    const neckX = pelvisX + (tAnc[4] - tAnc[2]) * effScale * dirSign;
    const neckY = thanBottomY + tAnc[5] * effScale;
    const dauBottomY = neckY - dAnc[3] * headScale;

    const alignX = (targetX, drawW, anchorPx, curScale) => targetX - (flipX ? (drawW - anchorPx * curScale) : anchorPx * curScale);
    const chanX = alignX(pelvisX, cw, cAnc[2], effScale);
    const thanX = alignX(pelvisX, tw, tAnc[2], effScale);
    const dauX = alignX(neckX, dw, dAnc[2], headScale);

    const variant = (path, img, set) => starter && path.includes('/do/set_cam/') ? starterFrame(img, set) : img;
    this.drawWorldTex(ctx, actualChanPath, chanX, chanBottomY, cw, ch, flipX, variant(actualChanPath, chanImg, quanSet));
    this.drawWorldTex(ctx, actualThanPath, thanX, thanBottomY, tw, th, flipX, variant(actualThanPath, thanImg, aoSet));
    this.drawWorldTex(ctx, actualDauPath, dauX, dauBottomY, dw, dh, flipX, dauImg);

    return Math.max((dauBottomY - wy) + dh, (thanBottomY - wy) + th) + 6;
  }

  renderPlayer(ctx) {
    const p = this.player;
    let state = 'DUNG_YEN';
    if (p.isCharging) state = 'GONG';
    else if (p.isFlying) state = 'BAY';
    else if (!p.onGround) state = p.vy >= 0 ? 'NHAY' : 'ROI';
    else if (Math.abs(p.vx) > 5) state = 'DI_CHUYEN';

    // 1. Vẽ Aura trang bị, Aura Ngọc Namek hoặc Aura Biến Hình / Hợp Thể phía sau nhân vật
    const carryingNamek = this.isCarryingNamekBall();
    if (carryingNamek) {
      const auraPulse = 0.28 + 0.14 * Math.sin(this.animClock * 6);
      const { vx: avx, vy: avy } = this.worldToView(p.x, p.y);
      const az = this.worldZoom || 1;
      ctx.save();
      const grad = ctx.createRadialGradient(avx, this.vh - (avy + 26 * az), 5 * az, avx, this.vh - (avy + 26 * az), 42 * az);
      grad.addColorStop(0, `rgba(74, 222, 128, ${auraPulse})`);
      grad.addColorStop(1, 'rgba(34, 197, 94, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(avx, this.vh - (avy + 26 * az), 42 * az, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const auraFrames = ['Small982.png', 'Small983.png', 'Small984.png', 'Small985.png'];
      const af = auraFrames[Math.floor(this.animClock * 11) % auraFrames.length];
      this.drawWorldTex(ctx, `hieuung/hieuunggame/aura/xanh nhạt/${af}`, p.x - 24, p.y - 4, 48, 56);
    } else if (p.equipped.aura || p.tempTransformKey || p.isFused) {
      const auraFrames = ['Small975.png', 'Small977.png', 'Small978.png', 'Small986.png'];
      const af = auraFrames[Math.floor(this.animClock * 12) % auraFrames.length];
      this.drawWorldTex(ctx, `hieuung/hieuunggame/aura/tím/${af}`, p.x - 25, p.y - 4, 50, 58);
    }

    // 2. Vẽ hiệu ứng Gồng KI Tái Tạo Năng Lượng (ttnl1..4.png)
    if (p.isCharging) {
      const tf = (Math.floor(this.animClock * 12) % 4) + 1;
      this.drawWorldTex(ctx, `hieuung/hieuunggame/bien_khi/ttnl${tf}.png`, p.x - 28, p.y - 5, 56, 62);
    }

    // 3. Vẽ Ván Bay (Cân Đẩu Vân / Phượng Hoàng Lửa) hoặc luồng khí bay aura_bay
    if (p.isFlying) {
      const vbItem = p.equipped.vanbay ? ITEM_CATALOG[p.equipped.vanbay.id] : null;
      const fIdx = (Math.floor(this.animClock * 10) % 4) + 1;
      if (vbItem && vbItem.vanbayKey === 'candauvan') {
        this.drawWorldTex(ctx, `vatpham/vanbay/candauvan/candauvan${fIdx}.png`, p.x - 23, p.y - 8, 46, 22, p.dir < 0);
      } else if (vbItem && vbItem.vanbayKey === 'phuong_hoang_lua') {
        this.drawWorldTex(ctx, `vatpham/vanbay/phuong_hoang_lua/phuong_hoang_lua${fIdx}.png`, p.x - 33, p.y - 16, 66, 40, p.dir < 0);
      } else {
        this.drawWorldTex(ctx, `hieuung/hieuunggame/aura_bay/${fIdx}.png`, p.x - 22, p.y - 5, 44, 29, p.dir < 0);
      }
    }

    // 4. Vẽ Phụ kiện Đeo Lưng (Kiếm Trunks / Cánh Thiên Thần) phía sau lưng
    if (p.equipped.deolung) {
      const dlDef = ITEM_CATALOG[p.equipped.deolung.id];
      if (dlDef && dlDef.deolungKey) {
        const fIdx = (Math.floor(this.animClock * 6) % (dlDef.frames || 1)) + 1;
        this.drawWorldTex(ctx, `vatpham/vatphamgame/deo_lung/${dlDef.deolungKey}/${fIdx}.png`, p.x - 17, p.y + 7, 34, 34, p.dir < 0);
      }
    }

    // 5. Vẽ Nhân Vật Modular (Mặc định set_cam võ phục truyền thống, tỉ lệ 0.29 chuẩn 1:1 với bản đồ TORI)
    const aoSet = p.equipped?.ao ? (ITEM_CATALOG[p.equipped.ao.id]?.setVisual || 'set_cam') : 'set_cam';
    const quanSet = p.equipped?.quan ? (ITEM_CATALOG[p.equipped.quan.id]?.setVisual || 'set_cam') : 'set_cam';
    const transformVis = p.tempTransformKey
      ? { mode: 'modular', key: p.tempTransformKey }
      : (p.isFused ? { mode: 'modular', key: p.planet === 1 ? 'broly_lssj' : 'gohan_beast' } : null);
    const activeCtVis = transformVis || resolveCaitrangVisual(null, p.equipped?.caitrang);

    const topH = this.drawModularCharacter(ctx, {
      wx: p.x,
      wy: p.y,
      dir: p.dir,
      state,
      runFrame: Math.floor(this.animClock * 13) % 5,
      planetIdx: p.planet,
      charIdx: p.characterIndex,
      aoSet,
      quanSet,
      caitrangKey: activeCtVis?.mode === 'modular' ? activeCtVis.key : null,
      caitrangVis: activeCtVis,
      attackTimer: p.attackAnimTimer,
      attackFrame: p.attackFrame,
      scale: 0.29
    });

    // 6. Khiên Năng Lượng nếu đang bật
    const z = this.worldZoom || 1;
    const { vx, vy } = this.worldToView(p.x, p.y);
    if (p.shieldTimer > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 2 * z;
      ctx.beginPath();
      ctx.arc(vx, this.vh - (vy + 20 * z), 26 * z, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 7. Tên nhân vật, Cờ PK Ngọc Namek & Bong bóng Chat trên đầu
    const headTop = vy + topH * z;
    this._worldNames.unshift({
      text: p.isFused ? `[Hợp Thể] ${p.name}` : p.name,
      vx, vy: headTop, size: 11, color: carryingNamek ? '#fde047' : '#86efac'
    });
    if (carryingNamek) {
      this.hud.drawText(ctx, '🚩 PK • NGỌC RỒNG NAMEK', vx, headTop + 14, {
        size: 9.5, color: '#f87171', align: 'center'
      });
    }

    if (p.chatBubble) {
      const bw = Math.max(90, p.chatBubble.text.length * 7.5 + 24);
      this.hud.fillRectGdx(ctx, vx - bw / 2, headTop + 16, bw, 28, '#ffffff', '#000000', 2);
      this.hud.drawText(ctx, p.chatBubble.text, vx, headTop + 25, {
        size: 11, color: '#111827', stroke: null, strokeWidth: 0, align: 'center'
      });
    }
  }

  renderPetFollower(ctx) {
    const petItem = this.player.equipped.pet;
    const def = petItem ? ITEM_CATALOG[petItem.id] : null;
    if (!def) return;
    // Toàn bộ 6 linh thú (cho_vang, ky_lan, meo_den, trau, tuan_loc, zinba) gốc hướng PHẢI => flip khi quay TRÁI (dir < 0)!
    const flipX = Boolean(def.nativeLeft) ? (this.petFollower.dir > 0) : (this.petFollower.dir < 0);
    if (def.petKey && Array.isArray(def.frames) && def.frames.length > 0) {
      const fName = def.frames[Math.floor(this.animClock * 9) % def.frames.length];
      const path = `vatpham/vatphamgame/pet/${def.petKey}/${fName}.png`;
      const img = assets.tex(path);
      if (!img) return;
      const w = img.naturalWidth * 0.32;
      const h = img.naturalHeight * 0.32;
      this.drawWorldTex(ctx, path, this.petFollower.x - w / 2, this.petFollower.y, w, h, flipX);
    } else if (def.icon !== undefined && def.icon !== null) {
      const img = assets.tex(def.icon);
      if (!img) return;
      const bob = Math.sin(this.animClock * 5) * 3;
      const size = 28;
      this.drawWorldTex(ctx, def.icon, this.petFollower.x - size / 2, this.petFollower.y + 8 + bob, size, size, flipX);
    }
  }

  renderDeTu(ctx) {
    const d = this.player.detu;
    if (!d) return;
    const z = this.worldZoom || 1;
    const detuCtVis = resolveCaitrangVisual(null, d.equipped?.caitrang);
    const detuState = d.isFlying ? 'BAY' : (d.isMoving ? 'DI_CHUYEN' : 'DUNG_YEN');
    const topH = this.drawModularCharacter(ctx, {
      wx: d.x,
      wy: d.y,
      dir: d.dir,
      state: detuState,
      runFrame: Math.floor(this.animClock * 11) % 5,
      planetIdx: d.planet,
      charIdx: 1,
      aoSet: ['set_cam', 'set_xayda', 'set_namek'][d.planet],
      quanSet: ['set_cam', 'set_xayda', 'set_namek'][d.planet],
      caitrangKey: detuCtVis?.mode === 'modular' ? detuCtVis.key : null,
      caitrangVis: detuCtVis,
      attackTimer: d.attackAnimTimer || 0,
      attackFrame: d.attackFrame || 0,
      scale: 0.27
    });
    const { vx, vy } = this.worldToView(d.x, d.y);
    this._worldNames.push({ text: d.name, vx, vy: vy + topH * z, size: 10, color: '#67e8f9' });
  }

  // ==================== VẬT PHẨM RƠI, CHƯỞNG KHÍ & HIỆU ỨNG ====================
  renderGroundDropsAndMarkers(ctx) {
    if (this.clickMarker) {
      const f = (Math.floor(this.clickMarker.timer * 14) % 4) + 1;
      this.drawWorldTex(ctx, `hieuung/hieuunggame/click_di_chuyen/${f}.png`, this.clickMarker.x - 11, this.clickMarker.y - 5, 22, 16);
    }

    for (let i = 0; i < this.groundDrops.length; i++) {
      const d = this.groundDrops[i];
      const bob = Math.abs(Math.sin(this.animClock * 5 + i)) * 4;
      this.drawWorldTex(ctx, d.icon, d.x - 10, d.y + bob, 20, 20);
    }

    // Vẽ Ngọc Rồng Namek toàn server đang nằm trên bản đồ hiện tại
    if (Array.isArray(this.namekBalls)) {
      for (let i = 0; i < this.namekBalls.length; i++) {
        const nb = this.namekBalls[i];
        if (!nb || nb.holder_name || nb.map_id !== this.currentMapId) continue;
        const bx = nb.pos_x || 420;
        const gY = this.getGroundTopAt(bx, MAPS_CONFIG[this.currentMapId], nb.pos_y);
        const by = (gY > 24 ? gY : (nb.pos_y || 144)) + Math.abs(Math.sin(this.animClock * 4 + i)) * 6;
        const { vx, vy } = this.worldToView(bx, by);
        const z = this.worldZoom || 1;
        this.drawWorldTex(ctx, `vatpham/vatphamgame/ngocrong/${2279 + nb.ball_star}.png`, bx - 16, by, 32, 32);
        this.hud.drawText(ctx, `Ngọc Namek ${nb.ball_star}★`, vx, vy + 36 * z, {
          size: 9.8, color: '#fde047', align: 'center'
        });
      }
    }
  }

  renderProjectilesAndEffects(ctx) {
    const z = this.worldZoom || 1;
    // Tia Chưởng Kamejoko / Antomic / Masenko & Quả Cầu Kênh Khi
    for (let i = 0; i < this.projectiles.length; i++) {
      const pr = this.projectiles[i];
      const { vx, vy } = this.worldToView(pr.x, pr.y);
      const cy = this.vh - vy;

      if (pr.kind === 'beam') {
        const startV = this.worldToView(pr.startX, pr.startY);
        const scy = this.vh - startV.vy;
        ctx.save();
        ctx.strokeStyle = pr.color;
        ctx.lineWidth = 14 * z;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(startV.vx, scy);
        ctx.lineTo(vx, cy);
        ctx.stroke();

        ctx.strokeStyle = pr.core;
        ctx.lineWidth = 6 * z;
        ctx.beginPath();
        ctx.moveTo(startV.vx, scy);
        ctx.lineTo(vx, cy);
        ctx.stroke();
        ctx.restore();

        // Đầu chưởng & gốc chưởng cắt đúng frame từ spritesheet dọc e_0.png & e_2.png
        const headImg = assets.tex('hieuung/hieuungkynang/e_0.png');
        if (headImg) {
          const fh = headImg.naturalHeight / 4;
          const fIdx = Math.floor(this.animClock * 18) % 2;
          ctx.save();
          ctx.translate(vx, cy);
          if (pr.vx < 0) ctx.scale(-1, 1);
          ctx.drawImage(headImg, 0, fIdx * fh, headImg.naturalWidth, fh, -18 * z, -17 * z, 36 * z, 34 * z);
          ctx.restore();
        }
        const origImg = assets.tex('hieuung/hieuungkynang/e_2.png');
        if (origImg) {
          const fh = origImg.naturalHeight / 4;
          const fIdx = Math.floor(this.animClock * 18) % 2;
          ctx.save();
          ctx.translate(startV.vx, scy);
          if (pr.vx < 0) ctx.scale(-1, 1);
          ctx.drawImage(origImg, 0, fIdx * fh, origImg.naturalWidth, fh, -16 * z, -16 * z, 32 * z, 32 * z);
          ctx.restore();
        }
      } else if (pr.kind === 'orb') {
        ctx.save();
        const grad = ctx.createRadialGradient(vx, cy, 5 * z, vx, cy, 30 * z);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.45, pr.color);
        grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(vx, cy, 30 * z, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Hiệu ứng Nổ / Đánh trúng / Dịch chuyển / Thái Dương Hạ San
    for (let i = 0; i < this.skillEffects.length; i++) {
      const ef = this.skillEffects[i];
      if (ef.type === 'HitSpark') {
        const sparkImg = assets.tex('hieuung/hieuungkynang/e_0.png');
        if (sparkImg) {
          const fh = sparkImg.naturalHeight / 4;
          const { vx, vy } = this.worldToView(ef.x, ef.y);
          ctx.drawImage(sparkImg, 0, 2 * fh, sparkImg.naturalWidth, fh, vx - 14 * z, this.vh - vy - 14 * z, 28 * z, 28 * z);
        }
      } else if (ef.type === 'Explosion') {
        const ratio = ef.timer / ef.duration;
        const size = (ef.big ? 86 : 48) * (0.65 + ratio * 0.55);
        const bomTex = ratio < 0.5 ? 'hieuung/hieuunggame/bien_khi/bom1.png' : 'hieuung/hieuunggame/bien_khi/bom2.png';
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - ratio * 0.85);
        this.drawWorldTex(ctx, bomTex, ef.x - size / 2, ef.y - size / 2, size, size);
        ctx.restore();
      } else if (ef.type === 'Tele') {
        const f = Math.min(3, Math.floor((ef.timer / ef.duration) * 3) + 1);
        this.drawWorldTex(ctx, `hieuung/hieuunggame/bien_mat/${f}.png`, ef.x - 15, ef.y, 30, 40);
      } else if (ef.type === 'SolarFlash') {
        const alpha = 1 - ef.timer / ef.duration;
        ctx.save();
        ctx.fillStyle = `rgba(254, 249, 195, ${alpha * 0.72})`;
        ctx.fillRect(0, 0, this.vw, this.vh);
        ctx.restore();
      }
    }

    // Chữ sát thương & TNSM bay lên
    for (let i = 0; i < this.floatingTexts.length; i++) {
      const ft = this.floatingTexts[i];
      const { vx, vy } = this.worldToView(ft.x, ft.y);
      this.hud.drawText(ctx, ft.text, vx, vy, { size: 12, color: ft.color, align: 'center' });
    }
  }

  // ==================== MÈO XANH BAY HƯỚNG DẪN (PUAR — CỐT TRUYỆN & VỊ TRÍ RỒNG THẦN) ====================
  showGuideCat(text, { duration = 12, kind = 'quest', sourceKey = '' } = {}) {
    if (!text) return;
    const p = this.player;
    const gc = this.guideCat;
    const wasHidden = gc.mode === 'hidden' || gc.mode === 'leaving';
    if (wasHidden) {
      gc.x = p.x + p.dir * 160;
      gc.y = p.y + 185;
      gc.mode = 'entering';
    }
    gc.dir = gc.x >= p.x ? -1 : 1;
    gc.vx = 0;
    gc.vy = 0;
    gc.leaveTimer = 0;
    gc.text = text;
    gc.ttl = duration;
    gc.kind = kind;
    gc.sourceKey = sourceKey;
  }

  dismissGuideCat() {
    const gc = this.guideCat;
    if (!gc || gc.mode === 'hidden' || gc.mode === 'leaving') return;
    gc.mode = 'leaving';
    gc.text = '';
    gc.ttl = 0;
    gc.leaveTimer = 0;
    gc.dir = this.player?.dir >= 0 ? 1 : -1;
    this.guideCatBubbleRect = null;
  }

  showStoryQuestGuide(force = false, duration = 13) {
    const p = this.player;
    if (!p) return;
    const quest = STORY_QUESTS.find((q) => q.id === p.questId);
    const curStep = quest?.steps?.[p.questStep || 0];
    if (quest && curStep) {
      const isTalk = curStep.type === 'talk' || curStep.type === 'talk_elder' || curStep.type === 'talk_master';
      const prog = isTalk ? '' : ` (${Math.min(p.questProgress || 0, curStep.count)}/${curStep.count})`;
      const tipSuffix = curStep.type === 'shenron'
        ? ' • Mở Hành Trang chọn Ngọc Rồng 1★ hoặc Siêu Cấp!'
        : '';
      const msg = `Cốt truyện [${quest.title}]: ${curStep.text}${prog}${tipSuffix}`;
      this.showGuideCat(msg, { duration, kind: 'quest', sourceKey: `q_${quest.id}_${p.questStep || 0}` });
      return;
    }
    if (force) {
      this.showGuideCat(
        'Hành trang có đủ Ngọc Rồng Thường 1★–7★ & Ngọc Siêu Cấp! Đứng ngoài trời bấm Sử Dụng để gọi Rồng Thần!',
        { duration: 10, kind: 'tip', sourceKey: 'free_dragon_tip' }
      );
    }
  }

  triggerShenronFarewellGuide(dragonType = 'earth') {
    const label = dragonType === 'namek'
      ? 'Rồng Thần Namek'
      : (dragonType === 'super' ? 'Rồng Thần Siêu Cấp' : 'Rồng Thần');
    this.showGuideCat(`${label} đã thực hiện điều ước và rời đi!`, {
      duration: 3.5,
      kind: 'farewell',
      sourceKey: `bye_${dragonType}_${Date.now()}`
    });
  }

  _updateGuideCat(dt) {
    const p = this.player;
    const gc = this.guideCat;
    if (!p || !gc) return;

    // 1. Kiểm tra xem toàn server có Rồng Thần (Trái Đất / Namek / Siêu Cấp) đang được gọi hay không
    const order = ['super', 'namek', 'earth'];
    let activeType = null;
    let activeRow = null;
    const nowMs = Date.now();
    for (let i = 0; i < order.length; i++) {
      const tKey = order[i];
      const row = this.dragonSyncState?.[tKey];
      if (!row) continue;
      const isActivePhase = row.status === 'SUMMONING' || row.status === 'WAITING_WISH';
      const notExpired = !row.expires_at || nowMs <= Date.parse(row.expires_at);
      if (isActivePhase && notExpired) {
        activeType = tKey;
        activeRow = row;
        break;
      }
    }

    if (activeRow) {
      const dLabel = activeType === 'namek'
        ? 'Rồng Thần Namek (Porunga)'
        : (activeType === 'super' ? 'Rồng Thần Siêu Cấp' : 'Rồng Thần Trái Đất');
      const locName = MAPS_CONFIG[activeRow.map_id]?.name || 'Làng Aru';
      const zoneNum = activeRow.zone_id || 1;
      const dKey = `${activeType}:${activeRow.summoner_name || ''}:${activeRow.map_id}:${zoneNum}`;
      const guideText = activeRow.summoner_name === p.name
        ? `Ngươi đang triệu hồi ${dLabel} tại ${locName} (Khu ${zoneNum})! Hãy chọn điều ước!`
        : `[${activeRow.summoner_name || 'Chiến binh'}] đang gọi ${dLabel} tại ${locName} (Khu ${zoneNum})!`;

      if (this._lastDragonGuideKey !== dKey) {
        this._lastDragonGuideKey = dKey;
        this.showGuideCat(guideText, { duration: 300, kind: 'dragon', sourceKey: dKey });
      } else if (gc.mode === 'entering' || gc.mode === 'guiding') {
        gc.text = guideText;
        gc.kind = 'dragon';
        gc.ttl = 300;
      }
    } else if (this._lastDragonGuideKey) {
      this._lastDragonGuideKey = null;
      if (gc.kind === 'dragon' && gc.mode !== 'hidden' && gc.mode !== 'leaving') {
        this.triggerShenronFarewellGuide('earth');
      }
    }

    if (gc.mode === 'hidden') {
      this.guideCatBubbleRect = null;
      return;
    }

    if (gc.mode === 'leaving') {
      gc.leaveTimer += dt;
      gc.x += gc.dir * 215 * dt;
      gc.y += 185 * dt;
      this.guideCatBubbleRect = null;
      const { vy } = this.worldToView(gc.x, gc.y);
      if (vy > this.vh + 60 || gc.leaveTimer > 2.2) {
        gc.mode = 'hidden';
      }
      return;
    }

    // 2. Đếm ngược thời gian hướng dẫn cốt truyện/mẹo -> Hết hướng dẫn sẽ bay đi chỗ khác!
    if (gc.kind !== 'dragon') {
      gc.ttl -= dt;
      if (gc.ttl <= 0) {
        this.dismissGuideCat();
        return;
      }
    }

    // 3. Bay lơ lửng theo sau/bên cạnh nhân vật mượt mà
    const targetX = p.x + p.dir * 42;
    const targetY = p.y + 54;
    const dx = targetX - gc.x;
    const dy = targetY - gc.y;
    const dist = Math.hypot(dx, dy);
    const lerp = Math.min(1, dt * 6.0);
    gc.x += dx * lerp;
    gc.y += dy * lerp;
    if (dist > 18) {
      gc.mode = 'entering';
      gc.dir = Math.abs(dx) > 4 ? Math.sign(dx) : (gc.x >= p.x ? -1 : 1);
    } else {
      gc.mode = 'guiding';
      gc.dir = gc.x >= p.x ? -1 : 1;
    }
  }

  renderGuideCat(ctx) {
    const gc = this.guideCat;
    if (!gc || gc.mode === 'hidden') {
      this.guideCatBubbleRect = null;
      return;
    }

    const bob = Math.sin(this.animClock * 7.5) * 4.5;
    const frame = (Math.floor(this.animClock * 8) % 2) + 1;
    const catPath = `nhanvat/npc/npc_pet/traidat/${frame}.png`;
    const drawY = gc.y + bob;
    this.drawWorldTex(ctx, catPath, gc.x - 16, drawY, 32, 34, gc.dir < 0);

    // Khi đang rời đi ("bay đi chỗ khác") hoặc popup toàn màn hình Rồng Thần đang che thì không vẽ bong bóng trong thế giới
    if (gc.mode === 'leaving' || !gc.text || this.hud?.shenronActive) {
      this.guideCatBubbleRect = null;
      return;
    }

    const { vx, vy } = this.worldToView(gc.x, drawY + 34);
    const maxLineW = 205;
    const fontSize = 10;
    const lineH = 14;
    ctx.save();
    ctx.font = `600 ${fontSize}px 'Signika', 'DragonBoyThuong', -apple-system, sans-serif`;
    const words = gc.text.split(' ');
    const lines = [];
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      const cand = cur ? `${cur} ${words[i]}` : words[i];
      if (ctx.measureText(cand).width > maxLineW && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = cand;
      }
    }
    if (cur) lines.push(cur);
    ctx.restore();

    const maxLines = Math.min(lines.length, 4);
    const displayLines = lines.slice(0, maxLines);
    const bw = 224;
    const bh = 22 + displayLines.length * lineH;
    const bx = Math.max(12, Math.min(this.vw - bw - 12, vx - bw / 2));
    const by = Math.max(92, Math.min(this.vh - bh - 56, vy + 8));

    const borderColor = gc.kind === 'dragon' ? '#f59e0b' : '#0ea5e9';
    const bgColor = gc.kind === 'dragon' ? 'rgba(255, 251, 235, 0.96)' : 'rgba(240, 249, 255, 0.95)';
    this.hud.fillRectGdx(ctx, bx, by, bw, bh, bgColor, borderColor, 1.8);
    this.hud.drawText(ctx, gc.kind === 'dragon' ? 'Mèo Puar • Tin Rồng Thần' : 'Mèo Puar • Hướng Dẫn', bx + 8, by + bh - 14, {
      size: 9.5,
      color: gc.kind === 'dragon' ? '#b45309' : '#0369a1',
      stroke: null,
      strokeWidth: 0
    });
    this.hud.drawText(ctx, '✕', bx + bw - 14, by + bh - 14, {
      size: 9.5,
      color: '#64748b',
      stroke: null,
      strokeWidth: 0
    });

    for (let i = 0; i < displayLines.length; i++) {
      this.hud.drawText(ctx, displayLines[i], bx + 8, by + bh - 28 - i * lineH, {
        size: fontSize,
        color: '#1e293b',
        stroke: null,
        strokeWidth: 0
      });
    }

    this.guideCatBubbleRect = { x: bx, y: by, w: bw, h: bh };
  }

  // ==================== BẮT SỰ KIỆN KÉO JOYSTICK, KÉO CAMERA, CHẠM ĐÔI & BÀN PHÍM CHUẨN ThaoTac.java ====================
  clientToVirtual(clientX, clientY) {
    // Ưu tiên tính từ khung hình thực tế của canvas (chính xác 100% kể cả khi xoay ngang, zoom trình duyệt hay fullscreen!)
    const rect = this.canvas?.getBoundingClientRect?.();
    if (rect && rect.width > 10 && rect.height > 10) {
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = clientX - cx;
      const dy = clientY - cy;
      if (this._isPortrait) {
        const scale = Math.max(0.1, rect.height / this.vw);
        return {
          gx: this.vw * 0.5 + dy / scale,
          gy: this.vh * 0.5 + dx / scale
        };
      }
      const scale = Math.max(0.1, rect.width / this.vw);
      return {
        gx: this.vw * 0.5 + dx / scale,
        gy: this.vh * 0.5 - dy / scale
      };
    }

    const winW = this._winW || this.vw;
    const winH = this._winH || this.vh;
    const fitScale = this._fitScale || 1;
    const dx = clientX - winW * 0.5;
    const dy = clientY - winH * 0.5;

    if (this._isPortrait) {
      return {
        gx: this.vw * 0.5 + dy / fitScale,
        gy: this.vh * 0.5 + dx / fitScale
      };
    }
    return {
      gx: this.vw * 0.5 + dx / fitScale,
      gy: this.vh * 0.5 - dy / fitScale
    };
  }

  _resetInputState() {
    this.keys = {};
    this._releaseJoystick();
    this.camDragPointerId = null;
    this.camDragging = false;
    if (this.player) {
      this.player.moveTargetX = null;
      this.player.moveTargetY = null;
      this.player.isCharging = false;
    }
  }

  _updateJoystickFromVirtual(gx, gy) {
    let dx = gx - JOYSTICK_CX;
    let dy = gy - JOYSTICK_CY;
    const dist = Math.hypot(dx, dy);
    if (dist > JOYSTICK_R_NGOAI) {
      dx = (dx / dist) * JOYSTICK_R_NGOAI;
      dy = (dy / dist) * JOYSTICK_R_NGOAI;
    }
    this.hud.joystickDx = dx;
    this.hud.joystickDy = dy;
  }

  _releaseJoystick() {
    this.joystickPointerId = null;
    this.hud.joystickActive = false;
    this.hud.joystickDx = 0;
    this.hud.joystickDy = 0;
    this.joystickUpHoldTime = 0;
  }

  _handleWorldTap(gx, gy) {
    const z = this.worldZoom || 1;
    const wx = (this.camX - this.vw / (2 * z)) + gx / z;
    const wy = (this.camY - this.vh / (2 * z)) + gy / z;
    const mapCfg = MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];

    // 1. Click vào bảng tên Waypoint khi đang đứng gần cửa / rìa map
    for (const { wp, x, y, w, h } of waypointSigns(this, mapCfg)) {
      if (gx >= x && gx <= x + w && gy >= y && gy <= y + h) {
        if (wp.kind === 'door') {
          if (wp.doorRangeX && (this.player.x < wp.doorRangeX[0] || this.player.x > wp.doorRangeX[1])) {
            this.player.moveTargetX = (wp.doorRangeX[0] + wp.doorRangeX[1]) / 2;
            this.pendingWaypoint = wp;
          } else {
            this.changeMap(wp.targetMapId, wp.targetX, wp.targetY);
          }
        } else if (wp.kind === 'left_edge') {
          this.player.moveTargetX = -35;
        } else if (wp.kind === 'right_edge') {
          this.player.moveTargetX = mapCfg.width + 35;
        }
        return;
      }
    }

    // 2. Click vào NPC / Tàu Vũ Trụ / Đùi Gà (Chạm 1 khoá mục tiêu, chạm đôi hoặc đứng gần mở thoại luôn)
    for (let npc of this.npcs) {
      if (npc.kind === 'meat' && npc.eaten) continue;
      const hitHalfW = npc.kind === 'spaceship' ? 58 : 44;
      if (Math.abs(wx - npc.x) <= hitHalfW && wy >= npc.y - 10 && wy <= npc.y + 98) {
        if (this.selectedTarget === npc || Math.abs(this.player.x - npc.x) <= 110) {
          this.selectedTarget = npc;
          if (Math.abs(this.player.x - npc.x) <= 115) {
            this.hud.openNpcDialog(npc);
          } else {
            this.player.moveTargetX = npc.x + (this.player.x < npc.x ? -55 : 55);
            this.pendingInteractNpc = npc;
          }
        } else {
          this.selectedTarget = npc;
          sound.playPunch();
        }
        return;
      }
    }

    // 3. Click vào Quái vật / Boss chuẩn Ngọc Rồng Online: Click 1 chọn mục tiêu, Click 2 (hoặc bấm nút Đánh) lao vào đánh!
    for (let m of this.monsters) {
      if (!m.dead && Math.abs(wx - m.x) <= 48 && wy >= m.y - 12 && wy <= m.y + 95) {
        if (this.selectedTarget === m) {
          this.castSkillBySlot(this.player.activeSkillSlot || 0);
        } else {
          this.selectedTarget = m;
          sound.playPunch();
        }
        return;
      }
    }

    // 4. Click xuống mặt đất / bầu trời để di chuyển tới điểm chỉ định (click_di_chuyen)
    let allowMinX = mapCfg.key === 'thap_karin' ? 225 : 28;
    let allowMaxX = mapCfg.key === 'thap_karin' ? 475 : mapCfg.width - 28;
    if (mapCfg.waypoints.some((w) => w.kind === 'left_edge')) allowMinX = -45;
    if (mapCfg.waypoints.some((w) => w.kind === 'right_edge')) allowMaxX = mapCfg.width + 45;
    this.player.moveTargetX = Math.max(allowMinX, Math.min(allowMaxX, wx));
    const rawTop = this.getGroundTopAt(this.player.moveTargetX, mapCfg);
    const gTop = rawTop > -100 ? rawTop : 175;
    const hasFlyCap = Boolean(this.player.equipped?.vanbay) || this.player.ki > 10;
    if (wy > gTop + 145 && hasFlyCap) {
      // Chỉ bay lên khi người chơi chủ động chạm thật cao trên bầu trời (vd leo Tháp Karin!)
      this.player.isFlying = true;
      this.player.onGround = false;
      this.player.moveTargetY = Math.min(mapCfg.height - 95, wy);
    } else {
      this.player.moveTargetY = null;
      if (this.player.isFlying && wy <= gTop + 65) {
        this.player.isFlying = false;
      }
    }
    this.clickMarker = { x: wx, y: Math.max(gTop, wy), timer: 0 };
  }

  _bindEvents() {
    this._onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      sound.startBGM();
      if (!this.hud.chatOpen && this.canvas?.focus) {
        try { this.canvas.focus({ preventScroll: true }); } catch {}
      }
      const { gx, gy } = this.clientToVirtual(e.clientX, e.clientY);
      if (gx < -10 || gx > this.vw + 10 || gy < -10 || gy > this.vh + 10) return;

      // 1. Kiểm tra chạm vào vòng Joystick điều hướng ảo trước tiên (chuẩn ThaoTac.java dòng 158-178)
      if (
        this.hud.showVirtualControls &&
        !this.hud.popupOpen &&
        !this.hud.isBlockingWorldClick() &&
        Math.hypot(gx - JOYSTICK_CX, gy - JOYSTICK_CY) <= JOYSTICK_R_NGOAI + 18
      ) {
        this.joystickPointerId = e.pointerId;
        this.hud.joystickActive = true;
        this.player.moveTargetX = null;
        this.player.moveTargetY = null;
        try { this.canvas.setPointerCapture(e.pointerId); } catch {}
        this._updateJoystickFromVirtual(gx, gy);
        return;
      }

      // 2. Kiểm tra click vào các nút HUD / Popup / Cửa hàng / Hộp thoại NPC / Rồng Thần
      if (this.hud.handlePointerDown(gx, gy)) {
        return;
      }

      // 3. Bắt đầu theo dõi Kéo Camera hoặc Chạm Di Chuyển trên bản đồ (chuẩn QuanLyCamera.java dòng 61-106)
      if (this.camDragPointerId === null) {
        this.camDragPointerId = e.pointerId;
        this.camDragging = false;
        this.camDragStartGx = gx;
        this.camDragStartGy = gy;
        this.camDragStartCamX = this.camX;
        this.camDragStartCamY = this.camY;
        try { this.canvas.setPointerCapture(e.pointerId); } catch {}
      }
    };

    this._onPointerMove = (e) => {
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        if (this.joystickPointerId !== null) this._releaseJoystick();
        if (this.camDragPointerId !== null) {
          this.camDragPointerId = null;
          this.camDragging = false;
        }
        return;
      }

      if (e.pointerId === this.joystickPointerId) {
        const { gx, gy } = this.clientToVirtual(e.clientX, e.clientY);
        this._updateJoystickFromVirtual(gx, gy);
        return;
      }

      if (e.pointerId === this.camDragPointerId) {
        const { gx, gy } = this.clientToVirtual(e.clientX, e.clientY);
        const dx = gx - this.camDragStartGx;
        const dy = gy - this.camDragStartGy;
        if (!this.camDragging && Math.hypot(dx, dy) > 9) {
          this.camDragging = true;
        }
        if (this.camDragging) {
          const mapCfg = MAPS_CONFIG[this.currentMapId] || MAPS_CONFIG[0];
          const z = this.worldZoom || 1;
          const effW = this.vw / z;
          const effH = this.vh / z;
          const halfW = effW / 2;
          const halfH = effH / 2;
          const minCamX = mapCfg.width <= effW ? mapCfg.width / 2 : halfW;
          const maxCamX = mapCfg.width <= effW ? mapCfg.width / 2 : mapCfg.width - halfW;
          const minCamY = mapCfg.height >= effH + 24 ? halfH + 24 : halfH;
          const maxCamY = Math.max(minCamY, mapCfg.height - halfH);
          this.camX = Math.max(minCamX, Math.min(maxCamX, this.camDragStartCamX - (dx * 1.35) / z));
          this.camY = mapCfg.height <= effH ? minCamY : Math.max(minCamY, Math.min(maxCamY, this.camDragStartCamY - (dy * 1.35) / z));
        }
      }
    };

    this._onPointerUp = (e) => {
      if (e.pointerId === this.joystickPointerId) {
        try { if (this.canvas.hasPointerCapture?.(e.pointerId)) this.canvas.releasePointerCapture(e.pointerId); } catch {}
        this._releaseJoystick();
        return;
      }

      if (e.pointerId === this.camDragPointerId) {
        try { if (this.canvas.hasPointerCapture?.(e.pointerId)) this.canvas.releasePointerCapture(e.pointerId); } catch {}
        const wasDragging = this.camDragging;
        this.camDragPointerId = null;
        this.camDragging = false;
        if (!wasDragging && e.type !== 'pointercancel' && e.type !== 'lostpointercapture') {
          const { gx, gy } = this.clientToVirtual(e.clientX, e.clientY);
          this._handleWorldTap(gx, gy);
        }
      }
    };

    this._onKeyDown = (e) => {
      if (this.hud.chatOpen) {
        if (e.key === 'Escape') {
          this.hud.chatOpen = false;
          if (this.onTextInputToggle) this.onTextInputToggle(false, '');
        }
        return;
      }

      if (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'Tab' || e.code === 'Space') {
        e.preventDefault();
      }
      this.keys[e.code] = true;

      if (e.code === 'Digit1') { this.player.activeSkillSlot = 0; this.castSkillBySlot(0); }
      else if (e.code === 'Digit2') { this.player.activeSkillSlot = 1; this.castSkillBySlot(1); }
      else if (e.code === 'Digit3') { this.player.activeSkillSlot = 2; this.castSkillBySlot(2); }
      else if (e.code === 'Digit4') { this.player.activeSkillSlot = 3; this.castSkillBySlot(3); }
      else if (e.code === 'Digit5') { this.player.activeSkillSlot = 4; this.castSkillBySlot(4); }
      else if (e.code === 'Digit6' || e.code === 'KeyH') { this.eatSenzu(); }
      else if (e.code === 'Space' || e.code === 'KeyJ') {
        this.handlePrimaryAction();
      } else if (e.code === 'KeyE') {
        const nearNpc = this.npcs.find((n) => Math.abs(n.x - this.player.x) <= 130);
        if (nearNpc) {
          this.selectedTarget = nearNpc;
          this.hud.openNpcDialog(nearNpc);
        } else {
          // Kiểm tra đứng trước cửa Nhà Gôhan ở Làng Aru
          const mapCfg = MAPS_CONFIG[this.currentMapId];
          const portalWp = mapCfg?.waypoints.find((w) => pInRange(this.player.x, w.showRangeX));
          if (portalWp) this.changeMap(portalWp.targetMapId, portalWp.targetX, portalWp.targetY);
        }
      } else if (e.code === 'Tab') {
        this.cycleTarget();
      } else if (e.code === 'KeyM' || e.code === 'KeyB' || e.code === 'KeyC') {
        this.hud.popupOpen = !this.hud.popupOpen;
      } else if (e.code === 'Enter') {
        // Chuẩn ManHinhNhaGohan dòng 487 & ManHinhLangAru dòng 461: đứng ngay cửa bấm Enter là vào/ra nhà!
        const mapCfg = MAPS_CONFIG[this.currentMapId];
        const doorWp = mapCfg?.waypoints.find(
          (w) => w.kind === 'door' && w.doorRangeX && this.player.x >= w.doorRangeX[0] && this.player.x <= w.doorRangeX[1]
        );
        if (doorWp) {
          this.changeMap(doorWp.targetMapId, doorWp.targetX, doorWp.targetY);
        } else {
          this.hud.openChatBox('CHAT');
        }
      } else if (e.code === 'Escape') {
        this.hud.closeAllModals();
      }
    };

    this._onKeyUp = (e) => {
      this.keys[e.code] = false;
    };

    this._onResize = () => {
      this._syncCanvasResolution();
    };

    this._onBlur = () => {
      this._resetInputState();
    };

    this._onVisibilityChange = () => {
      if (document.hidden) this._resetInputState();
    };

    this._onContextMenu = (e) => {
      e.preventDefault();
    };

    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    this.canvas.addEventListener('lostpointercapture', this._onPointerUp);
    this.canvas.addEventListener('contextmenu', this._onContextMenu);
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    window.addEventListener('pointerup', this._onPointerUp, { passive: true });
    window.addEventListener('pointercancel', this._onPointerUp, { passive: true });
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    document.addEventListener('visibilitychange', this._onVisibilityChange);
    document.addEventListener('fullscreenchange', this._onBlur);
    window.addEventListener('resize', this._onResize, { passive: true });
    window.addEventListener('orientationchange', this._onResize, { passive: true });
  }

  start() {
    if (this.running) return;
    this.running = true;
    this._resetInputState();
    this._syncCanvasResolution();
    this._preloadShenronAssets();
    this._syncShenronFromServer();
    this.showStoryQuestGuide(false, 13);
    this._unsubShenron = subscribeShenronRealtime(
      (dragonRow) => {
        if (dragonRow?.dragon_type) {
          this.dragonSyncState[dragonRow.dragon_type] = dragonRow;
          this.hud?.syncGlobalDragonState(dragonRow.dragon_type, dragonRow);
        }
      },
      (ballRow) => {
        if (ballRow?.ball_star && Array.isArray(this.namekBalls)) {
          const idx = this.namekBalls.findIndex((b) => b.ball_star === ballRow.ball_star);
          if (idx >= 0) this.namekBalls[idx] = ballRow;
          else this.namekBalls.push(ballRow);
        }
      }
    );
    if (this.canvas?.focus) {
      try { this.canvas.focus({ preventScroll: true }); } catch {}
    }
    this.lastTime = performance.now();
    sound.startBGM();

    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;

      this.update(dt);
      this.render();

      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  destroy() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this._unsubShenron) {
      this._unsubShenron();
      this._unsubShenron = null;
    }
    this._resetInputState();
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    this.canvas.removeEventListener('lostpointercapture', this._onPointerUp);
    this.canvas.removeEventListener('contextmenu', this._onContextMenu);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    document.removeEventListener('fullscreenchange', this._onBlur);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('orientationchange', this._onResize);
  }
}

function pInRange(x, range) {
  return Array.isArray(range) && x >= range[0] && x <= range[1];
}

function pQuestNeedsMeat(player) {
  if (!player) return false;
  const q = STORY_QUESTS.find((it) => it.id === player.questId);
  const st = q?.steps?.[player.questStep || 0];
  return Boolean(st && st.type === 'pickup_meat');
}

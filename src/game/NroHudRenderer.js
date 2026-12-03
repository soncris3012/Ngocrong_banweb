// Trình kết xuất HUD & Toàn bộ Cửa sổ Giao Diện Trong Game chuẩn LibGDX (VeHUD + HUDPopupRenderer + HUDRongThan)
// KHÔNG sử dụng thẻ HTML/Tailwind giả — 100% vẽ bằng Texture thật từ /assets/hud/giaodientrong/ & /assets/

import { assets } from './assetLoader';
import {
  VIRTUAL_W,
  VIRTUAL_H,
  PLANET_DEFS,
  PLANET_SKILLS,
  ITEM_CATALOG,
  SHOP_TABS,
  NPC_SHOPS,
  STORY_QUESTS,
  MAPS_CONFIG,
  WORLD_TOPOLOGY_LINES,
  GIFTCODES,
  formatNroNum
} from './nroData';
import {
  DATANRO_MAPS_CATALOG,
  DATANRO_MOBS_CATALOG,
  DATANRO_NPCS_CATALOG,
  DATANRO_SERVERS
} from './dataNroArchive';
import { TORI_ITEM_CATALOG } from './toriData';
import { sound } from './audio';
import { fetchLeaderboard, saveCharacterData, sendChatMessage } from '../services/supabase';
import {
  EARTH_SHENRON_ALLOWED_MAP_IDS,
  NAMEK_SUMMON_MAP_ID,
  EARTH_WISHES,
  NAMEK_WISHES,
  SUPER_WISHES
} from './shenronData';
import {
  fetchNamekBalls,
  requestEarthDragonSummon,
  requestEarthDragonWish,
  requestExpireDragon,
  requestNamekDragonSummon,
  requestNamekDragonWish,
  requestSuperDragonSummon,
  requestSuperDragonWish,
  formatCountdownSec
} from '../services/shenronService';

export const JOYSTICK_CX = 100;
export const JOYSTICK_CY = 100;
export const JOYSTICK_R_NGOAI = 65;
export const JOYSTICK_R_TRONG = 30;
export const JOYSTICK_NGUONG = 16;

// Cụm nút góc phải dưới xếp hình tam giác chuẩn VeHUD.java dòng 115-125
export const NUT_ATTACK_W = 90;
export const NUT_ATTACK_H = 90;
export const NUT_ATTACK_X = VIRTUAL_W - NUT_ATTACK_W - 15; // 915
export const NUT_ATTACK_Y = 25;

export const NUT_CHANGE_W = 55;
export const NUT_CHANGE_H = 55;
export const NUT_CHANGE_X = NUT_ATTACK_X + 32; // 947
export const NUT_CHANGE_Y = NUT_ATTACK_Y + NUT_ATTACK_H + 12; // 127

export const NUT_DAUTHAN_W = 55;
export const NUT_DAUTHAN_H = 55;
export const NUT_DAUTHAN_X = NUT_ATTACK_X - NUT_DAUTHAN_W - 12; // 848
export const NUT_DAUTHAN_Y = NUT_ATTACK_Y - 10; // 15

export class NroHudRenderer {
  constructor(engine) {
    this.engine = engine;
    this.virtualW = engine?.virtualW || VIRTUAL_W;
    this.virtualH = engine?.virtualH || VIRTUAL_H;
    // Object Pool cho Hit Regions (không cấp phát mảng mới 60 lần/giây tránh GC lag!)
    this._hitPool = [];
    this.hitCount = 0;

    // Bộ nhớ đệm LRU Offscreen Bitmap cho chữ viền (giảm 95% chi phí CPU strokeText/fillText mỗi frame!)
    this._textCache = new Map();
    this._textCacheMax = 320;
    this._measureCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
    this._measureCtx = this._measureCanvas ? this._measureCanvas.getContext('2d') : null;

    // Nút điều hướng ảo kéo thả (Joystick + Cụm tam giác Tấn công/Đổi mục tiêu/Đậu thần)
    const savedCtrl = localStorage.getItem('nro_virtual_controls');
    this.showVirtualControls = savedCtrl === null ? true : savedCtrl === 'true';
    this.joystickActive = false;
    this.joystickDx = 0;
    this.joystickDy = 0;
    this.attackClickTimer = 0;
    this.changeClickTimer = 0;
    this.senzuClickTimer = 0;
    // Chiều cao nền trắng hồi chiêu Đậu Thần bên dưới lòng trái tim odauthan.png chuẩn VeHUD.java (0 -> 53 trong 5s)
    this.senzuFillH = 53;

    // Trạng thái cửa sổ Popup Nhân Vật (popupnhanvat.jpg)
    this.popupOpen = false;
    this.popupTab = 1; // 0: Nhiệm vụ, 1: Hành trang, 2: Kỹ năng, 3: Đệ tử, 4: Chức năng
    this.selectedBagIdx = -1;
    this.selectedEquipSlot = null;
    this.selectedSkillIdx = 0;
    this.functionSubView = 'main'; // 'main' | 'capsule'

    // Trạng thái Cửa Hàng / Rương Đồ / Pha Lê / Gacha / Bảng Xếp Hạng / Sơ Đồ Thế Giới / Từ Điển DataNRO
    this.activePanel = null; // null | 'SHOP' | 'CHEST' | 'CRYSTAL' | 'GACHA' | 'LEADERBOARD' | 'WORLD_MAP' | 'DATANRO_WIKI'
    this.capsuleRegionIdx = 0;
    this.wikiTab = 0; // 0: 187 Map, 1: 97 Quái, 2: 83 NPC, 3: 2.112 Item
    this.wikiPage = 0;
    this.shopTabIdx = 0;
    this.shopPage = 0;
    this.chestPage = 0;
    this.selectedChestIdx = -1;
    this.shopNpcKey = null;
    this.selectedShopItemId = null;
    this.crystalEquipSlot = null;
    this.crystalItemIdx = -1;

    // Vòng quay Hải Đăng
    this.gachaSpinning = false;
    this.gachaTimer = 0;
    this.gachaFrame = 1;
    this.gachaResult = null;

    // Trạng thái Hộp thoại NPC chuẩn NPC_KHUNG_CHUNG
    this.npcDialog = null; // { npc, text, buttons: [{ label, action }] }

    // Trạng thái Khung Chat / Nhập Giftcode (khungchat.png)
    this.chatOpen = false;
    this.chatMode = 'CHAT'; // 'CHAT' | 'GIFTCODE'
    this.chatInputText = '';

    // Trạng thái Rồng Thần 9 khúc (HUDRongThan + Trái Đất / Namek Server Sync)
    this.shenronActive = false;
    this.shenronType = 'earth'; // 'earth' | 'namek'
    this.shenronState = null;
    this.shenronError = null;
    this._shenronBusy = false;
    this.shenronTimer = 0;
    this.activeTrade = false;

    // Bảng xếp hạng từ Supabase
    this.leaderboardRows = [];
    this.leaderboardLoading = false;

    // Thông báo nổi kiểu NRO (giữa trên màn hình)
    this.banners = [];
  }

  pushBanner(text, color = '#fef08a') {
    this.banners.push({ text, color, ttl: 3.2 });
    if (this.banners.length > 4) this.banners.shift();
  }

  closeAllModals() {
    this.popupOpen = false;
    this.activePanel = null;
    this.npcDialog = null;
    this.chatOpen = false;
    if (!this.shenronActive) {
      this.shenronError = null;
    }
    this.selectedBagIdx = -1;
    this.selectedEquipSlot = null;
    if (this.engine.onTextInputToggle) {
      this.engine.onTextInputToggle(false, '');
    }
  }

  isBlockingWorldClick() {
    const isSummoner = this.shenronActive && this.shenronState?.summoner_name === this.engine.player?.name;
    return Boolean(
      this.npcDialog ||
      isSummoner ||
      this.chatOpen ||
      this.activePanel === 'GACHA' ||
      this.activePanel === 'LEADERBOARD' ||
      this.activePanel === 'WORLD_MAP' ||
      this.activePanel === 'DATANRO_WIKI' ||
      this.activePanel === 'NAMEK_RADAR'
    );
  }

  get vw() {
    return this.virtualW || (this.engine && this.engine.virtualW) || VIRTUAL_W;
  }

  get vh() {
    return this.virtualH || (this.engine && this.engine.virtualH) || VIRTUAL_H;
  }

  get nutAttackX() {
    return this.vw - NUT_ATTACK_W - 15;
  }

  get nutChangeX() {
    return this.nutAttackX + 32;
  }

  get nutDauthanX() {
    return this.nutAttackX - NUT_DAUTHAN_W - 12;
  }

  // ==================== TIỆN ÍCH VẼ TOẠ ĐỘ LIBGDX (GỐC DƯỚI-TRÁI) ====================
  gyToCy(gy, gh = 0) {
    return this.vh - gy - gh;
  }

  drawTex(ctx, relPath, gx, gy, gw, gh) {
    const img = assets.tex(relPath);
    if (!img) return false;
    ctx.drawImage(img, gx, this.vh - gy - gh, gw, gh);
    return true;
  }

  drawTexCropX(ctx, relPath, gx, gy, fullW, gh, ratio) {
    const r = Math.max(0, Math.min(1, ratio));
    if (r <= 0.002) return;
    const img = assets.tex(relPath);
    if (!img) return;
    const sw = Math.max(1, Math.floor(img.naturalWidth * r));
    const dw = Math.max(1, fullW * r);
    ctx.drawImage(img, 0, 0, sw, img.naturalHeight, gx, this.vh - gy - gh, dw, gh);
  }

  fillRectGdx(ctx, gx, gy, gw, gh, fillStyle, strokeStyle = null, lineWidth = 2) {
    const cy = this.vh - gy - gh;
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fillRect(gx, cy, gw, gh);
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.strokeRect(gx, cy, gw, gh);
    }
  }

  _isDarkTextColor(color) {
    if (typeof color !== 'string' || !color.startsWith('#')) return false;
    let hex = color.slice(1).trim();
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    if (hex.length < 6) return false;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 150;
  }

  drawText(ctx, text, gx, gy, opts = {}) {
    const str = String(text ?? '');
    if (!str) return;
    const color = opts.color ?? '#ffffff';
    const isDark = this._isDarkTextColor(color);
    const size = opts.size ?? 13;
    const stroke = opts.stroke !== undefined ? opts.stroke : (isDark ? null : '#000000');
    const strokeWidth = opts.strokeWidth !== undefined ? opts.strokeWidth : (isDark ? 0 : 2.2);
    const align = opts.align ?? 'left';
    const bold = opts.bold !== undefined ? opts.bold : true;
    const font = opts.font ?? "'Signika', 'DragonBoyThuong', -apple-system, BlinkMacSystemFont, sans-serif";

    const cy = this.vh - gy;

    // Tra cứu LRU Offscreen Text Sprite Cache (O(1) — biến tác vụ dựng font vector nặng thành 1 lệnh blit ảnh GPU siêu nhẹ!)
    if (this._measureCtx && str.length <= 72) {
      const sw = stroke && strokeWidth > 0 ? strokeWidth : 0;
      const key = `${str}|${size}|${color}|${sw > 0 ? stroke : ''}|${sw}|${bold ? 1 : 0}|${font}`;
      let entry = this._textCache.get(key);

      if (entry) {
        // Làm mới thứ tự LRU
        this._textCache.delete(key);
        this._textCache.set(key, entry);
      } else {
        const scale = 2;
        const weight = bold ? '600 ' : '400 ';
        const fontSpec = `${weight}${size}px ${font}`;
        const mctx = this._measureCtx;
        mctx.font = fontSpec;
        const metrics = mctx.measureText(str);
        const padX = Math.ceil(sw + 4);
        const ascent = Math.ceil((metrics.actualBoundingBoxAscent || size * 0.88) + sw + 2);
        const descent = Math.ceil((metrics.actualBoundingBoxDescent || size * 0.32) + sw + 2);
        const logicalW = Math.max(4, Math.ceil(metrics.width) + padX * 2);
        const logicalH = Math.max(4, ascent + descent);

        const off = document.createElement('canvas');
        off.width = Math.max(1, Math.ceil(logicalW * scale));
        off.height = Math.max(1, Math.ceil(logicalH * scale));
        const octx = off.getContext('2d');
        octx.scale(scale, scale);
        octx.font = fontSpec;
        octx.textAlign = 'left';
        octx.textBaseline = 'alphabetic';
        if (sw > 0) {
          octx.strokeStyle = stroke;
          octx.lineWidth = sw;
          octx.lineJoin = 'round';
          octx.strokeText(str, padX, ascent);
        }
        octx.fillStyle = color;
        octx.fillText(str, padX, ascent);

        entry = { canvas: off, logicalW, logicalH, textW: metrics.width, padX, ascent };
        if (this._textCache.size >= this._textCacheMax) {
          const oldestKey = this._textCache.keys().next().value;
          this._textCache.delete(oldestKey);
        }
        this._textCache.set(key, entry);
      }

      let drawX = gx - entry.padX;
      if (align === 'center') drawX = gx - entry.padX - entry.textW * 0.5;
      else if (align === 'right') drawX = gx - entry.padX - entry.textW;

      ctx.drawImage(entry.canvas, drawX, cy - entry.ascent, entry.logicalW, entry.logicalH);
      return;
    }

    ctx.save();
    ctx.font = `${bold ? '600 ' : '400 '}${size}px ${font}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    if (stroke && strokeWidth > 0) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = strokeWidth;
      ctx.lineJoin = 'round';
      ctx.strokeText(str, gx, cy);
    }
    ctx.fillStyle = color;
    ctx.fillText(str, gx, cy);
    ctx.restore();
  }

  drawWrappedText(ctx, text, gx, gyTop, maxWidth, lineHeight = 18, opts = {}) {
    const words = String(text || '').split(' ');
    let line = '';
    let curY = gyTop;
    const size = opts.size || 13;
    const font = opts.font || "'Signika', 'DragonBoyThuong', -apple-system, BlinkMacSystemFont, sans-serif";
    const mctx = this._measureCtx || ctx;
    mctx.font = `${opts.bold !== false ? '600 ' : '400 '}${size}px ${font}`;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (mctx.measureText(testLine).width > maxWidth && line) {
        this.drawText(ctx, line, gx, curY, opts);
        line = words[i];
        curY -= lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      this.drawText(ctx, line, gx, curY, opts);
      curY -= lineHeight;
    }
    return curY;
  }

  addHit(id, gx, gy, gw, gh, onClick) {
    let slot = this._hitPool[this.hitCount];
    if (!slot) {
      slot = { id: '', x: 0, y: 0, w: 0, h: 0, onClick: null };
      this._hitPool[this.hitCount] = slot;
    }
    slot.id = id;
    slot.x = gx;
    slot.y = gy;
    slot.w = gw;
    slot.h = gh;
    slot.onClick = onClick;
    this.hitCount++;
  }

  handlePointerDown(gx, gy) {
    // Duyệt từ trên xuống dưới trong Object Pool (phần tử vẽ sau ưu tiên nhận click trước)
    for (let i = this.hitCount - 1; i >= 0; i--) {
      const r = this._hitPool[i];
      if (gx >= r.x && gx <= r.x + r.w && gy >= r.y && gy <= r.y + r.h) {
        sound.playClick();
        r.onClick();
        return true;
      }
    }
    // Nếu đang mở popup bên trái và click vào vùng nền popup thì chặn click xuống đất
    if (this.popupOpen && gx <= (this.isDualPanel() ? 710 : 355)) {
      return true;
    }
    if (this.isBlockingWorldClick()) {
      return true;
    }
    return false;
  }

  isDualPanel() {
    return this.activePanel === 'SHOP' || this.activePanel === 'CHEST' || this.activePanel === 'CRYSTAL';
  }

  // ==================== CẬP NHẬT LOGIC HUD ====================
  update(dt) {
    for (let i = this.banners.length - 1; i >= 0; i--) {
      this.banners[i].ttl -= dt;
      if (this.banners[i].ttl <= 0) this.banners.splice(i, 1);
    }

    if (this.attackClickTimer > 0) this.attackClickTimer = Math.max(0, this.attackClickTimer - dt);
    if (this.changeClickTimer > 0) this.changeClickTimer = Math.max(0, this.changeClickTimer - dt);
    if (this.senzuClickTimer > 0) this.senzuClickTimer = Math.max(0, this.senzuClickTimer - dt);
    if (this.senzuFillH < 53) this.senzuFillH = Math.min(53, this.senzuFillH + 10.6 * dt);

    if (this.shenronActive) {
      this.shenronTimer += dt;
      if (this.shenronState?.expires_at && Date.now() > Date.parse(this.shenronState.expires_at) && !this._shenronBusy) {
        this._shenronBusy = true;
        const expiredType = this.shenronType;
        this.shenronActive = false;
        this.shenronState = null;
        this.shenronError = null;
        this.pushBanner('Hết thời gian 5 phút ước nguyện! Rồng Thần đã tan biến (không hoàn lại ngọc).', '#fca5a5');
        requestExpireDragon(expiredType).finally(() => {
          this._shenronBusy = false;
        });
      }
    }

    if (this.gachaSpinning) {
      this.gachaTimer += dt;
      this.gachaFrame = (Math.floor(this.gachaTimer * 24) % 17) + 1;
      if (this.gachaTimer >= 2.1) {
        this.gachaSpinning = false;
        this.finishGachaSpin();
      }
    }
  }

  openShop(npcKey = null) {
    this.npcDialog = null;
    this.popupOpen = true;
    this.popupTab = 1;
    this.shopNpcKey = npcKey && NPC_SHOPS[npcKey] ? npcKey : null;
    this.shopTabIdx = 0;
    this.shopPage = 0;
    this.selectedShopItemId = null;
    this.activePanel = 'SHOP';
  }

  openDataNroNpcDialog(npc) {
    const p = this.engine.player;
    const id = npc.id;
    const avt = npc.avt || `nhanvat/npc/datanro/${id}/avt.png`;

    // Nhóm NPC mở Shop chuẩn DataNRO
    if (NPC_SHOPS[id] && id !== 'whis') {
      sound.playDialog();
      const cfg = NPC_SHOPS[id];
      const msgMap = {
        bunma: `Chào ${p.name}! Tiệm Bunma có đủ Áo, Quần, Găng, Giầy, Rađa Trái Đất Lv1–12 và Capsule hỗ trợ!`,
        bunma_tl: `Thế giới Tương Lai đang gặp nguy! Ta có dự trữ trang bị Thần Linh, Hủy Diệt và nhu yếu phẩm cho cậu đây.`,
        dende: `Chào chiến binh Namếc! Ta bán trang bị Namếc Lv1–12 và Đậu thần, Capsule du hành.`,
        appule: `Hừ! Ta là Appule, chuyên cung cấp giáp trụ chiến đấu Xayda Lv1–12 và Rađa dò sức mạnh!`,
        santa: `Ho ho ho! Santa mang tới Cải Trang hiếm, Ván bay VIP, Thú cưng và Bông tai Porata đây!`,
        uron: `Uron xin chào! Tại đây có đủ Bùa phép, Đậu thần cấp cao, Sao Pha Lê, Đá Nâng Cấp và Ngọc Rồng!`
      };
      this.npcDialog = {
        npc,
        avt: cfg.avt || avt,
        text: msgMap[id] || `Chào ${p.name}! Bạn muốn xem hàng hóa tại ${cfg.title} không?`,
        buttons: [
          { label: 'Mở Cửa Hàng', action: () => this.openShop(id) },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return true;
    }

    if (id === 'ba_hat_mit') {
      sound.playDialog();
      this.npcDialog = {
        npc,
        avt,
        text: `Hừm... ${p.name} tìm lão Bà Hạt Mít có việc gì? Ta có thể Pha Lê Hóa trang bị lên 7 Sao hoặc bán Đá & Bùa phép!`,
        buttons: [
          {
            label: 'Pha Lê Hóa\n(Ép Sao)',
            action: () => {
              this.npcDialog = null;
              this.popupOpen = true;
              this.popupTab = 1;
              this.activePanel = 'CRYSTAL';
            }
          },
          { label: 'Mua Bùa &\nSao Pha Lê', action: () => this.openShop('uron') },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return true;
    }

    if (id === 'ly_tieu_nuong') {
      sound.playDialog();
      this.npcDialog = {
        npc,
        avt,
        text: `Chào ${p.name}! Hãy thử vận may tại Vòng Quay Thượng Đế hoặc xem Bảng Xếp Hạng Cao Thủ nhé!`,
        buttons: [
          {
            label: 'Vòng Quay\nMay Mắn',
            action: () => {
              this.npcDialog = null;
              this.popupOpen = false;
              this.activePanel = 'GACHA';
            }
          },
          {
            label: 'Bảng Xếp Hạng',
            action: () => {
              this.npcDialog = null;
              this.popupOpen = false;
              this.activePanel = 'LEADERBOARD';
              if (this.loadLeaderboard) this.loadLeaderboard();
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return true;
    }

    if (id === 'mr_popo') {
      sound.playDialog();
      const inVillage = this.engine.currentMap?.id === 1;
      this.npcDialog = {
        npc,
        avt,
        text: inVillage
          ? `Xin chào ${p.name}! Ta là Mr. Popo. Ta có thể hỗ trợ hồi phục HP/KI, phát quà Tân Thủ hoặc đưa bạn thăm Thần Điện!`
          : `Chào mừng ${p.name} đến Thần Điện! Khi đạt mốc sức mạnh cao, hãy vào Phòng Tập Thời Gian hoặc qua gặp Thượng Đế & Whis.`,
        buttons: [
          {
            label: 'Hồi Phục HP/KI',
            action: () => {
              p.hp = p.maxHp;
              p.ki = p.maxKi;
              sound.playCoin();
              this.pushBanner('Mr. Popo đã hồi phục đầy 100% HP & KI!', '#86efac');
              this.npcDialog = null;
            }
          },
          {
            label: inVillage ? 'Tới Thần Điện' : 'Về Làng Aru',
            action: () => {
              this.npcDialog = null;
              this.engine.changeMap(inVillage ? 12 : 1, 220, 168);
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return true;
    }

    const loreMap = {
      dr_brief: { text: `Ta là Tiến Sĩ Brief (Capsule Corp). Phi thuyền liên hành tinh đã sẵn sàng đưa cậu tới Namếc, Xayda, Siêu Thị và Hành Tinh Cold!`, actionLabel: 'Du Hành Vũ Trụ', fn: () => { this.npcDialog = null; this.popupOpen = true; this.popupTab = 4; this.functionSubView = 'capsule'; } },
      cargo: { text: `Chào ${p.name}! Ta là Cargo người Namếc. Cần phi thuyền tới Trái Đất, Xayda hay Siêu Thị hãy dùng Tàu Vũ Trụ ngay đây nhé!`, actionLabel: 'Mở Bản Đồ Capsule', fn: () => { this.npcDialog = null; this.popupOpen = true; this.popupTab = 4; this.functionSubView = 'capsule'; } },
      cui: { text: `Ta là Cui! Hành tinh Xayda đầy rẫy chiến binh hung hãn. Cần mua thêm trang bị hoặc bay tới hành tinh khác thì bấm bên dưới!`, actionLabel: 'Mở Shop Xayda', fn: () => this.openShop('appule') },
      ky_gui: { text: `Chào mừng tới Cửa Hàng Ký Gửi & Giao Dịch Liên Hành Tinh! Bạn có thể kiểm tra Rương Đồ Chung hoặc xem Top Cao Thủ.`, actionLabel: 'Mở Rương Đồ', fn: () => { this.npcDialog = null; this.popupOpen = true; this.popupTab = 1; this.activePanel = 'CHEST'; } },
      ghi_danh: { text: `Đại Hội Võ Thuật Liên Vũ Trụ! Hãy rèn luyện thật mạnh để chinh phục Tàu Babidi và Võ Đài Xên Bọ Hùng!`, actionLabel: 'Bảng Xếp Hạng', fn: () => { this.npcDialog = null; this.activePanel = 'LEADERBOARD'; if (this.loadLeaderboard) this.loadLeaderboard(); } },
      trong_tai: { text: `Ta là Trọng Tài Đại Hội Võ Thuật! Hãy chiến đấu công bằng và giữ vững tinh thần võ đạo!`, actionLabel: 'Hồi Phục Thể Lực', fn: () => { p.hp = p.maxHp; p.ki = p.maxKi; this.pushBanner('Trọng Tài đã hồi phục thể lực cho bạn!', '#86efac'); this.npcDialog = null; } },
      to_su_kaio: { text: `Chào chiến binh trẻ! Ta là Tổ Sư Kaio tại Thánh Địa Kaio. Nơi đây hội tụ linh khí giúp tu luyện cực nhanh!`, actionLabel: 'Chúc Phúc (+HP/KI)', fn: () => { p.hp = p.maxHp; p.ki = p.maxKi; this.pushBanner('Tổ Sư Kaio ban phước hồi đầy HP & KI!', '#fde047'); this.npcDialog = null; } },
      kibit: { text: `Ta là Kibit, hộ vệ của Thần Tối Cao Ôsin. Nếu cần dịch chuyển về Thần Điện hoặc Hành Tinh Bill hãy báo ta!`, actionLabel: 'Tới Hành Tinh Bill', fn: () => { this.npcDialog = null; this.engine.changeMap(14, 300, 168); } },
      bill: { text: `Ngươi dám làm phiền giấc ngủ của Thần Hủy Diệt Beerus ư?! Nếu đủ bản lĩnh, hãy qua gặp Whis đổi Set Hủy Diệt & Thiên Sứ!`, actionLabel: 'Shop Thiên Sứ', fn: () => this.openShop('whis') },
      jaco: { text: `Ta là Jaco - Tuần Tra Viên Ngân Hà! Hãy cảnh giác với đội quân Fide và sinh vật nhân bản ở Potaufeu!`, actionLabel: 'Mở Bản Đồ Capsule', fn: () => { this.npcDialog = null; this.popupOpen = true; this.popupTab = 4; this.functionSubView = 'capsule'; } },
      king_furry: { text: `Quốc Vương Trái Đất xin chào ${p.name}! Cảm ơn bạn đã bảo vệ hòa bình thế giới khỏi quân đoàn Độc Nhãn và Xên Bọ Hùng.`, actionLabel: 'Sơ Đồ Thế Giới', fn: () => { this.npcDialog = null; this.activePanel = 'WORLD_MAP'; } },
      tapion: { text: `Ta là Tapion, người canh giữ thanh kiếm ma thuật và phong ấn Ma Thần Hirudegarn!`, actionLabel: 'Tới Địa Ngục', fn: () => { this.npcDialog = null; this.engine.changeMap(46, 180, 168); } },
      yarirobe: { text: `Tôi là Yarirobe đây! Hãy đánh thử Máy Đo Sức Mạnh ở Phòng Tập Thời Gian (x2 TNSM) và ăn Đậu Thần miễn phí khi mệt nhé!`, actionLabel: 'Hồi Đầy HP/KI', fn: () => { p.hp = p.maxHp; p.ki = p.maxKi; this.pushBanner('Yarirobe chia cho bạn 1 hạt Đậu Thần!', '#86efac'); this.npcDialog = null; } },
      rong_omega: { text: `Ta là Rồng Omega! Khi thu thập đủ 7 Viên Ngọc Rồng (1s–7s), hãy mở Hành Trang bấm Sử Dụng để triệu hồi Rồng Thần!`, actionLabel: 'Thử Triệu Hồi', fn: () => { this.npcDialog = null; this.trySummonShenron(); } },
      duong_tang: { text: `A Di Đà Phật! Bần tăng là Đường Tăng tại Ngũ Hành Sơn. Thí chủ hãy hàng phục yêu quái nơi đây nhé!`, actionLabel: 'Hồi Phục Thể Lực', fn: () => { p.hp = p.maxHp; p.ki = p.maxKi; this.pushBanner('Đường Tăng tụng kinh giúp bạn hồi phục 100% HP/KI!', '#fde047'); this.npcDialog = null; } },
      tori_bot: { text: `Beep Boop! Ta là Tori-Bot! Bạn có thể tra cứu trọn bộ 187 Map, 97 Quái, 83 NPC và 2.112 Vật Phẩm DataNRO ngay tại đây!`, actionLabel: 'Mở Từ Điển DataNRO', fn: () => { this.npcDialog = null; this.popupOpen = false; this.activePanel = 'DATANRO_WIKI'; this.wikiPage = 0; } },
      babiday: { text: `Khà khà! Ta là Pháp sư Babiday! Mau tiến vào Lõi Phi Thuyền Babidi đối mặt Ma Nhân Mabư đi!`, actionLabel: 'Hồi Phục & Chiến Đấu', fn: () => { p.hp = p.maxHp; p.ki = p.maxKi; this.npcDialog = null; this.engine.changeMap(16, 680, 144); } },
      mabu_map: { text: `Mabư đói bụng quá... cho Mabư kẹo hoặc thử dùng Trứng Đệ Tử Mabư để kết bạn cùng ta nhé!`, actionLabel: 'Nhận Kẹo (Hồi Đầy)', fn: () => { p.hp = p.maxHp; p.ki = p.maxKi; sound.playCoin(); this.pushBanner('Mabư Mập chia cho bạn viên Kẹo hồi đầy 100% HP & KI!', '#f9a8d4'); this.npcDialog = null; } },
      mai: { text: `Cỗ máy thời gian đã tích đủ năng lượng! Bạn muốn dịch chuyển giữa Hiện Tại (Đảo Kame) và Thế Giới Tương Lai ngay bây giờ không?`, actionLabel: this.engine.currentMap?.id === 30 ? 'Về Đảo Kame' : 'Tới Tương Lai', fn: () => { this.npcDialog = null; this.engine.changeMap(this.engine.currentMap?.id === 30 ? 8 : 30, 260, 168); } },
      linh_canh: { text: `Đứng lại! Phía trước là khu vực rừng nguy hiểm thông tới Rừng Karin và Doanh Trại Độc Nhãn! Hãy chuẩn bị kỹ trước khi đi.`, actionLabel: 'Đóng', fn: () => { this.npcDialog = null; } },
      doc_nhan: { text: `Quân Đoàn Ruy Băng Đỏ sẽ không dễ dàng tha cho kẻ xâm nhập Doanh Trại Độc Nhãn đâu!`, actionLabel: 'Đóng', fn: () => { this.npcDialog = null; } },
      dr_myuu: { text: `Ha ha ha! Phòng thí nghiệm Dr. Myuu sẽ tạo ra những chiến binh máy mạnh nhất vũ trụ!`, actionLabel: 'Đóng', fn: () => { this.npcDialog = null; } }
    };

    if (loreMap[id]) {
      sound.playDialog();
      const cfg = loreMap[id];
      const buttons = cfg.actionLabel === 'Đóng'
        ? [{ label: 'Đóng', action: cfg.fn }]
        : [{ label: cfg.actionLabel, action: cfg.fn }, { label: 'Đóng', action: () => { this.npcDialog = null; } }];
      this.npcDialog = { npc, avt, text: cfg.text, buttons };
      return true;
    }

    return false;
  }

  // ==================== TƯƠNG TÁC NPC CHUẨN CỐT TRUYỆN ====================
  openNpcDialog(npc) {
    if (this.openDataNroNpcDialog(npc)) return;
    const p = this.engine.player;
    const quest = STORY_QUESTS.find((q) => q.id === p.questId);

    if (npc.id === 'ruong_do') {
      this.popupOpen = true;
      this.popupTab = 1;
      this.activePanel = 'CHEST';
      return;
    }

    if (npc.id === 'dui_ga') {
      p.hp = p.maxHp;
      p.ki = p.maxKi;
      npc.eaten = true;
      sound.playHeal();
      this.engine.advanceQuestEvent('eat_meat', 'dui_ga', 1);
      this.pushBanner('Bạn vừa ăn Đùi Gà Nướng thơm phức! Hồi 100% HP & KI!', '#86efac');
      return;
    }

    if (npc.id === 'tau_vu_tru') {
      sound.playDialog();
      const curMap = this.engine.currentMapId;
      const destinations = [
        { mapId: 3, x: 520, y: 175, label: 'Trạm Vũ Trụ\nTrái Đất' },
        { mapId: 21, x: 320, y: 175, label: 'Trạm Vũ Trụ\nNamếc' },
        { mapId: 26, x: 320, y: 175, label: 'Trạm Vũ Trụ\nXayda' },
        { mapId: 28, x: 320, y: 175, label: 'Siêu Thị\nKý Gửi Đạt' },
        { mapId: 31, x: 240, y: 175, label: 'Hành Tinh\nCold (Tuyết)' },
        { mapId: 44, x: 260, y: 175, label: 'Hành Tinh\nM-2 (Robot)' },
        { mapId: 45, x: 260, y: 175, label: 'Hành Tinh\nPotaufeu' }
      ];
      const btns = destinations
        .filter((d) => d.mapId !== curMap)
        .map((d) => ({
          label: d.label,
          action: () => {
            this.npcDialog = null;
            this.engine.flyBySpaceship(d.mapId, d.x, d.y);
          }
        }));
      btns.push({ label: 'Đóng', action: () => { this.npcDialog = null; } });

      this.npcDialog = {
        npc,
        avt: npc.tex || 'vatpham/taubay/myTexture2dmaybay4b.png',
        text: 'Trục Giao Thông Liên Hành Tinh đã sẵn sàng khởi hành!\nChiến binh muốn đáp phi thuyền tới hành tinh nào?',
        buttons: btns
      };
      return;
    }

    if (npc.id === 'dau_traidat') {
      this.npcDialog = {
        npc,
        avt: `nhanvat/npc/dau_traidat/caydau${Math.min(10, Math.max(1, p.senzuCount || 5))}.png`,
        text: `Cây Đậu Thần Cấp ${p.senzuLevel || 1}\nHiện có: ${p.senzuCount} hạt Đậu Thần trong túi.\nĐậu thần giúp hồi phục tức thì HP và KI khi chiến đấu!`,
        buttons: [
          {
            label: 'Thu Hoạch',
            action: () => {
              p.senzuCount = 10 + (p.senzuLevel - 1) * 2;
              sound.playHeal();
              this.engine.advanceQuestEvent('harvest_senzu', 'dau_traidat', 1);
              this.pushBanner(`Đã thu hoạch đầy ${p.senzuCount} Đậu Thần!`, '#86efac');
              this.npcDialog = null;
            }
          },
          {
            label: `Nâng Cấp\n(${(p.senzuLevel || 1) * 15}K Vàng)`,
            action: () => {
              const cost = (p.senzuLevel || 1) * 15000;
              if (p.gold < cost) {
                this.pushBanner('Không đủ Vàng để nâng cấp Cây Đậu Thần!', '#fca5a5');
                return;
              }
              p.gold -= cost;
              p.senzuLevel = (p.senzuLevel || 1) + 1;
              p.senzuCount = 10 + (p.senzuLevel - 1) * 2;
              sound.playHeal();
              this.pushBanner(`Cây Đậu Thần đã lên Cấp ${p.senzuLevel}!`, '#fde047');
              this.npcDialog = null;
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'ong_gohan' || npc.id === 'ong_moori' || npc.id === 'ong_paragus') {
      sound.playDialog();
      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      const elderTitle = npc.name;
      let msg = `Chào hậu bối ${p.name}! Hãy chăm chỉ rèn luyện từ những đòn căn bản nhất để bảo vệ quê hương nhé!`;
      const btns = [];

      const canReport = quest && curStep && (
        curStep.type === 'talk_elder' ||
        (curStep.type === 'talk' && curStep.targetId === npc.id)
      );

      if (canReport) {
        msg = curStep.dialogReply || `Khá lắm ${p.name}! Con đã hoàn thành nhiệm vụ "${quest.title}"!`;
        btns.push({
          label: 'Báo Cáo\nNhận Thưởng',
          action: () => {
            this.engine.advanceQuestEvent('talk', npc.id, 1);
            this.npcDialog = null;
          }
        });
      } else if (quest && curStep) {
        msg = `[${quest.era}]\nNhiệm vụ: ${quest.title}\n- ${curStep.text} (${Math.min(p.questProgress, curStep.count)}/${curStep.count})`;
      }

      btns.push({
        label: 'Hồi Phục\n100% HP/KI',
        action: () => {
          p.hp = p.maxHp;
          p.ki = p.maxKi;
          sound.playHeal();
          this.pushBanner(`${elderTitle} đã truyền khí hồi 100% HP & KI cho bạn!`, '#86efac');
          this.npcDialog = null;
        }
      });
      btns.push({ label: 'Đóng', action: () => { this.npcDialog = null; } });

      const avtPath = npc.id === 'ong_paragus'
        ? 'nhanvat/npc/datanro/ong_paragus/avt.png'
        : (npc.id === 'ong_moori' ? 'nhanvat/npc/datanro/ong_moori/avt.png' : 'nhanvat/npc/datanro/ong_gohan/avt.png');
      this.npcDialog = { npc, avt: avtPath, text: msg, buttons: btns };
      return;
    }

    if (npc.id === 'admin_dungle') {
      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/admin_dungle/avt.png',
        text: `Xin chào anh em ${p.name}! Mình là Admin Sơn!\nNhập ngay Giftcode độc quyền của phòng anh em (Sơn•Quyết•Bảo•Hùng•Đạt•Khánh•Ba Chíp):\nANHEMPHONG | BACHIP | TANTHU | NROWEB | NGOCRONG`,
        buttons: [
          {
            label: 'Nhập Giftcode',
            action: () => {
              this.npcDialog = null;
              this.openChatBox('GIFTCODE');
            }
          },
          {
            label: 'Hỗ Trợ Tân Thủ',
            action: () => {
              if (p.claimedStarterGift) {
                this.pushBanner('Bạn đã nhận Quà Admin Sơn rồi! Nhập thêm code ANHEMPHONG nhé!', '#fde047');
              } else {
                p.claimedStarterGift = true;
                p.gold += 20000;
                p.gem += 50;
                p.senzuCount += 8;
                this.engine.addItemToBag('capsule_vip');
                sound.playCoin();
                this.pushBanner('Quà Admin Sơn: +20K Vàng, +50 Ngọc, +8 Đậu & Viên Capsule VIP!', '#86efac');
              }
              this.npcDialog = null;
            }
          },
          {
            label: 'BXH Cao Thủ',
            action: () => {
              this.npcDialog = null;
              this.openLeaderboard();
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'ba_chip') {
      sound.playDialog();
      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/admin_huykhoi/avt.png',
        text: `Yo anh em ${p.name}! Đại Ca Ba Chíp đây!\nAnh em trong phòng (Sơn, Quyết, Bảo, Hùng, Đạt, Khánh, Ba Chíp) muốn nhận Buff +50% Toàn Bộ Sức Mạnh hay bay thẳng sang Ngũ Hành Sơn & Phòng Tập Thời Gian x2 TNSM?`,
        buttons: [
          {
            label: 'Buff Anh Em\n(+50% Tất Cả)',
            action: () => {
              p.buffs.atk = 300;
              p.buffs.hp = 300;
              p.buffs.ki = 300;
              this.engine.recalcStats();
              p.hp = p.maxHp;
              p.ki = p.maxKi;
              sound.playSuperSaiyan();
              this.pushBanner('Đại Ca Ba Chíp chúc phúc: +50% Công/HP/KI trong 5 phút!', '#fde047');
              this.npcDialog = null;
            }
          },
          {
            label: 'Tới Ngũ\nHành Sơn',
            action: () => {
              this.npcDialog = null;
              this.engine.changeMap(43, 140, 175);
            }
          },
          {
            label: 'Phòng Tập\n(x2 TNSM)',
            action: () => {
              this.npcDialog = null;
              this.engine.changeMap(36, 280, 200);
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'quy_lao_kame' || npc.id === 'truong_lao_guru' || npc.id === 'vua_vegeta') {
      sound.playDialog();
      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      const btns = [];
      let msg = `Chào hậu bối ${p.name}! Ta là ${npc.name}.\nHãy chăm chỉ tu luyện Sức Mạnh & Tiềm Năng để lĩnh hội thêm các bí kíp võ công trấn phái nhé!`;

      const canReport = quest && curStep && (
        curStep.type === 'talk_master' ||
        (curStep.type === 'talk' && curStep.targetId === npc.id)
      );

      if (canReport) {
        msg = curStep.dialogReply || `Khá lắm đệ tử ${p.name}! Hãy nhận phần thưởng nhiệm vụ của con!`;
        btns.push({
          label: curStep.unlockSkill2 ? 'Bái Sư &\nHọc Chưởng' : 'Báo Cáo\nNhận Thưởng',
          action: () => {
            this.engine.advanceQuestEvent('talk', npc.id, 1);
            this.npcDialog = null;
          }
        });
      } else if (quest && curStep) {
        msg = `[${quest.era}]\nNhiệm vụ: ${quest.title}\n- ${curStep.text}`;
      }

      btns.push({
        label: 'Học Bí Kíp\nVõ Công',
        action: () => {
          this.npcDialog = null;
          this.popupOpen = true;
          this.popupTab = 2;
        }
      });
      if (npc.id === 'quy_lao_kame') {
        btns.push({
          label: 'Phó Bản\nKho Báu',
          action: () => {
            this.npcDialog = null;
            this.engine.changeMap(33, 160, 864);
          }
        });
      }
      btns.push({
        label: 'Hồi Phục\n100% HP/KI',
        action: () => {
          p.hp = p.maxHp;
          p.ki = p.maxKi;
          sound.playHeal();
          this.pushBanner(`${npc.name} truyền khí hồi 100% HP & KI!`, '#86efac');
          this.npcDialog = null;
        }
      });
      btns.push({ label: 'Đóng', action: () => { this.npcDialog = null; } });

      const masterAvt = npc.id === 'quy_lao_kame'
        ? 'nhanvat/npc/datanro/quy_lao_kame/avt.png'
        : (npc.id === 'vua_vegeta' ? 'nhanvat/npc/datanro/vua_vegeta/avt.png' : 'nhanvat/npc/datanro/truong_lao_guru/avt.png');

      this.npcDialog = {
        npc,
        avt: masterAvt,
        text: msg,
        buttons: btns
      };
      return;
    }

    if (npc.id === 'bo_mong') {
      sound.playDialog();
      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      const btns = [];
      let msg = `Chào chiến binh ${p.name}! Ngay chính giữa Rừng Karin (bên phải ta) là Cột Tháp Karin dẫn thẳng lên Tháp Karin và Thần Điện!`;

      if (quest && curStep && curStep.type === 'talk' && curStep.targetId === 'bo_mong') {
        msg = curStep.dialogReply;
        btns.push({
          label: 'Nhận Thử Thách',
          action: () => {
            this.engine.advanceQuestEvent('talk', 'bo_mong', 1);
            this.npcDialog = null;
          }
        });
      }

      btns.push({
        label: 'Lên Đỉnh\nTháp Karin',
        action: () => {
          this.npcDialog = null;
          this.engine.changeMap(11, 360, 192);
        }
      });
      btns.push({ label: 'Đóng', action: () => { this.npcDialog = null; } });

      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/bo_mong/avt.png',
        text: msg,
        buttons: btns
      };
      return;
    }

    if (npc.id === 'than_meo_karin') {
      sound.playDialog();
      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      const needFight = quest && curStep && curStep.targetId === 'boss_than_meo';
      const msg = needFight
        ? `Meow~ Con leo được tới tận Đỉnh Tháp Karin này thật đáng khen!\nHãy bấm "Thách Đấu" và đánh thắng ta trước khi xuống chân tháp hạ Sát Thủ Tàu Pảy Pảy!`
        : `Meow~ Đây là Tháp Karin! Phía trên đỉnh tháp có Gậy Như Ý nối thẳng lên Thần Điện của Thượng Đế và Thiên Sứ Whis!`;

      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/than_meo_karin.png',
        text: msg,
        buttons: [
          {
            label: 'Thách Đấu\nThần Mèo',
            action: () => {
              this.npcDialog = null;
              this.engine.spawnKorinChallengeBoss();
            }
          },
          {
            label: 'Lên\nThần Điện',
            action: () => {
              this.npcDialog = null;
              this.engine.changeMap(12, 360, 192);
            }
          },
          {
            label: 'Uống Siêu\nThần Thủy',
            action: () => {
              p.hp = p.maxHp;
              p.ki = p.maxKi;
              p.buffs.atk = 180;
              this.engine.recalcStats();
              sound.playHeal();
              this.pushBanner('Uống Siêu Thần Thủy! Hồi 100% HP/KI & +50% Sức đánh!', '#fde047');
              this.npcDialog = null;
            }
          },
          {
            label: 'Xuống Chân\nTháp Karin',
            action: () => {
              this.npcDialog = null;
              this.engine.changeMap(10, 480, 144);
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'calich' || npc.id === 'calich_back') {
      sound.playDialog();
      if (npc.id === 'calich_back') {
        const curStepFuture = quest ? quest.steps[p.questStep || 0] : null;
        if (quest && curStepFuture && curStepFuture.type === 'talk' && curStepFuture.targetId === 'calich') {
          this.engine.advanceQuestEvent('talk', 'calich', 1);
        }
        this.npcDialog = {
          npc,
          avt: 'nhanvat/npc/npc_calich.png',
          text: `Cỗ Máy Thời Gian Capsule đã nạp đủ năng lượng!\nBạn muốn quay trở về dòng thời gian Hiện Tại chứ?`,
          buttons: [
            {
              label: 'Về Hiện Tại',
              action: () => {
                const retMap = p.returnMapFromFuture || 2;
                this.npcDialog = null;
                this.engine.flyBySpaceship(retMap, undefined, undefined);
              }
            },
            { label: 'Ở Lại', action: () => { this.npcDialog = null; } }
          ]
        };
        return;
      }

      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      let msg = `Tôi là Calích (Future Trunks) đến từ 20 năm sau!\nThế giới Tương Lai đang bị Black Goku & Super Black Goku Rosé hủy diệt — hãy lên Cỗ Máy Thời Gian cùng tôi đoạt Nhẫn Thời Không!`;
      if (quest && curStep && curStep.type === 'talk' && curStep.targetId === 'calich') {
        msg = curStep.dialogReply;
      }
      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/npc_calich.png',
        text: msg,
        buttons: [
          {
            label: 'Đi Tương Lai\n(Cỗ Máy TG)',
            action: () => {
              p.returnMapFromFuture = this.engine.currentMapId;
              this.engine.advanceQuestEvent('talk', 'calich', 1);
              this.npcDialog = null;
              this.engine.flyBySpaceship(30, 220, 175);
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'whis') {
      sound.playDialog();
      const inBill = this.engine.currentMapId === 14;
      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      let msg = inBill
        ? `Hoan nghênh ${p.name} tới Hành Tinh Bill của Ngài Thần Hủy Diệt Beerus!\nTại đây ta có thể trao đổi Trang Bị Hủy Diệt & Thiên Sứ tối thượng cho con!`
        : `Ồ hố hố~ Ta là Thiên Sứ Whis!\nCon muốn theo ta bay lên Hành Tinh Bill để tu luyện thần lực và đổi Trang Bị Hủy Diệt, Thiên Sứ chứ?`;
      if (quest && curStep && curStep.type === 'talk' && curStep.targetId === 'whis') {
        msg = curStep.dialogReply;
      }

      const btns = [];
      if (!inBill) {
        btns.push({
          label: 'Bay Tới\nHành Tinh Bill',
          action: () => {
            this.engine.advanceQuestEvent('talk', 'whis', 1);
            this.npcDialog = null;
            this.engine.changeMap(14, 260, 175);
          }
        });
      } else {
        if (quest && curStep && curStep.type === 'talk' && curStep.targetId === 'whis') {
          btns.push({
            label: 'Thọ Giáo\nThiên Sứ Whis',
            action: () => {
              this.engine.advanceQuestEvent('talk', 'whis', 1);
              this.npcDialog = null;
            }
          });
        }
        btns.push({
          label: 'Về Lại\nThần Điện',
          action: () => {
            this.npcDialog = null;
            this.engine.changeMap(12, 420, 192);
          }
        });
      }
      btns.push({
        label: 'Đổi Trang Bị\nHủy Diệt',
        action: () => {
          this.openShop('whis');
        }
      });
      btns.push({ label: 'Đóng', action: () => { this.npcDialog = null; } });

      this.npcDialog = { npc, avt: 'nhanvat/npc/npc_whis.png', text: msg, buttons: btns };
      return;
    }

    if (npc.id === 'mr_popo' || npc.id === 'linh_doc_nhan' || npc.id === 'thuong_de' || npc.id === 'bac_kaio' || npc.id === 'osin') {
      sound.playDialog();
      if (npc.id === 'mr_popo') {
        this.npcDialog = {
          npc,
          avt: 'nhanvat/npc/mr_popo/avt.png',
          text: `Chào ${p.name}! Ta là Mr. Popo canh giữ Thần Điện!\nNgươi muốn vào [Phó Bản: Khí Gas Hủy Diệt] săn Hatchiyack hay bước vào [Phòng Tập Thời Gian x2 TNSM]?`,
          buttons: [
            {
              label: 'Phó Bản\nKhí Gas',
              action: () => {
                this.npcDialog = null;
                this.engine.changeMap(35, 100, 175);
              }
            },
            {
              label: 'Phòng Tập\n(x2 TNSM)',
              action: () => {
                this.npcDialog = null;
                this.engine.changeMap(36, 280, 200);
              }
            },
            { label: 'Đóng', action: () => { this.npcDialog = null; } }
          ]
        };
        return;
      }
      if (npc.id === 'linh_doc_nhan') {
        this.npcDialog = {
          npc,
          avt: 'nhanvat/npc/linh_doc_nhan/avt.png',
          text: `Ta là Tướng Quân Khánh trấn thủ cửa ải Đông Karin!\nPhía trước là [Phó Bản: Doanh Trại Độc Nhãn] — đánh bại Độc Nhãn Đại Tướng sẽ rơi rất nhiều Vàng, Tiềm Năng và Ngọc Rồng!`,
          buttons: [
            {
              label: 'Đột Kích\nĐộc Nhãn',
              action: () => {
                this.npcDialog = null;
                this.engine.changeMap(34, 100, 175);
              }
            },
            { label: 'Đóng', action: () => { this.npcDialog = null; } }
          ]
        };
        return;
      }
      if (npc.id === 'thuong_de') {
        this.npcDialog = {
          npc,
          avt: 'nhanvat/npc/thuong_de/avt.png',
          text: `Chào hậu bối ${p.name}! Ta là Thượng Đế (Thần Điện)!\nHãy thử vận may tại Vòng Quay Thượng Đế săn Cải Trang VIP, hoặc rẽ phải qua Con Đường Rắn Độc & Địa Ngục!`,
          buttons: [
            {
              label: 'Vòng Quay\nThượng Đế',
              action: () => {
                this.npcDialog = null;
                this.popupOpen = false;
                this.activePanel = 'GACHA';
                this.gachaResult = null;
              }
            },
            { label: 'Đóng', action: () => { this.npcDialog = null; } }
          ]
        };
        return;
      }
      if (npc.id === 'bac_kaio') {
        this.npcDialog = {
          npc,
          avt: 'nhanvat/npc/bac_kaio/avt.png',
          text: `Ồ, con đã chạy hết Con Đường Rắn Độc tới Hành Tinh Kaio của ta!\nHãy mở bảng Võ Công lĩnh hội tuyệt kỹ Kaioken và Quả Cầu Kênh Khi nhé!`,
          buttons: [
            {
              label: 'Lĩnh Hội\nTuyệt Kỹ',
              action: () => {
                this.npcDialog = null;
                this.popupOpen = true;
                this.popupTab = 2;
              }
            },
            { label: 'Đóng', action: () => { this.npcDialog = null; } }
          ]
        };
        return;
      }
      if (npc.id === 'osin') {
        this.npcDialog = {
          npc,
          avt: `nhanvat/npc/${npc.folder || 'osin'}/avt.png`,
          text: `Tôi là Thần Tối Cao Kaioshin (Osin)!\nPhù thủy Babidi đã giải phong ấn Ma Nhân Mabư ngay phía sâu trong Phi Thuyền — hãy đánh bại Mabư để thu phục Quả Trứng Đệ Tử!`,
          buttons: [
            {
              label: 'Nhận Phù Hộ\n(+50% Công)',
              action: () => {
                p.buffs.atk = 300;
                p.hp = p.maxHp;
                p.ki = p.maxKi;
                this.engine.recalcStats();
                sound.playSuperSaiyan();
                this.pushBanner('Thần Osin chúc phúc: Hồi 100% HP/KI & +50% Sức đánh!', '#fde047');
                this.npcDialog = null;
              }
            },
            { label: 'Đóng', action: () => { this.npcDialog = null; } }
          ]
        };
        return;
      }
    }

    if (npc.id === 'admin_thanhle') {
      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/admin_thanhle/avt.png',
        text: `Chào mừng ${p.name} ghé thăm ${npc.name}!\nTại đây phân phối trọn bộ Trang bị Thần Linh, Hủy Diệt, Thiên Sứ (DataNRO), Cân Đẩu Vân, Bông tai Porata và Ngọc Rồng!`,
        buttons: [
          {
            label: 'Mở Cửa Hàng',
            action: () => {
              this.npcDialog = null;
              this.popupOpen = true;
              this.popupTab = 1;
              this.activePanel = 'SHOP';
              this.shopTabIdx = 0;
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'admin_haidang') {
      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/admin_haidang/avt.png',
        text: `Chào anh em ${p.name}! Thần Tài Hùng phụ trách Vòng Quay May Mắn đây!\nQuay trúng ngay Cải Trang Broly, Super Black Rosé, Phượng Hoàng Lửa và Ngọc Rồng 1-3 Sao!`,
        buttons: [
          {
            label: 'Vòng Quay',
            action: () => {
              this.npcDialog = null;
              this.popupOpen = false;
              this.activePanel = 'GACHA';
              this.gachaResult = null;
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'thay_hieu') {
      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/thay_hieu/avt.png',
        text: `Chào ${p.name}! Mình là ${npc.name}!\nĐưa Trang Bị đây Quyết giúp đục lỗ Pha Lê Hóa 7 Sao Đen và Ép Đá Pha Lê tăng vọt sức chiến đấu nhé!`,
        buttons: [
          {
            label: 'Ép Sao Pha Lê',
            action: () => {
              this.npcDialog = null;
              this.popupOpen = true;
              this.popupTab = 1;
              this.activePanel = 'CRYSTAL';
            }
          },
          { label: 'Đóng', action: () => { this.npcDialog = null; } }
        ]
      };
      return;
    }

    if (npc.id === 'admin_huykhoi') {
      const curStep = quest ? quest.steps[p.questStep || 0] : null;
      const btns = [];
      let msg = 'Ta là Sứ Giả Quy Lão tại Thung Lũng Tre!\nMuốn bay ra ngoài vũ trụ tới Hành tinh Xayda hoặc Namếc, con hãy tới Trạm Tàu Vũ Trụ ở Vách núi Aru (phía Tây Làng Aru) nhé!';

      if (quest && curStep && curStep.type === 'talk' && curStep.targetId === 'admin_huykhoi') {
        msg = curStep.dialogReply || 'Khá lắm thiếu hiệp! Hãy nhận lấy phần thưởng xứng đáng!';
        btns.push({
          label: 'Báo Cáo\nNhận Thưởng',
          action: () => {
            this.engine.advanceQuestEvent('talk', 'admin_huykhoi', 1);
            this.npcDialog = null;
          }
        });
      }
      btns.push({
        label: 'Về Trạm\nTàu Vũ Trụ',
        action: () => {
          this.npcDialog = null;
          this.engine.changeMap(3, 330, 175);
        }
      });
      btns.push({ label: 'Đóng', action: () => { this.npcDialog = null; } });

      this.npcDialog = {
        npc,
        avt: 'nhanvat/npc/bo_mong/avt.png',
        text: msg,
        buttons: btns
      };
    }
  }

  openChatBox(mode = 'CHAT') {
    this.chatMode = mode;
    this.chatOpen = true;
    this.chatInputText = '';
    if (this.engine.onTextInputToggle) {
      this.engine.onTextInputToggle(true, '');
    }
  }

  submitChatOrGiftcode(rawText) {
    const text = String(rawText || this.chatInputText || '').trim();
    this.chatOpen = false;
    if (this.engine.onTextInputToggle) {
      this.engine.onTextInputToggle(false, '');
    }
    if (!text) return;

    const p = this.engine.player;
    const upper = text.toUpperCase();

    // Kiểm tra Giftcode (dù gõ trong khung Chat hay khung Giftcode đều nhận tiện lợi!)
    if (GIFTCODES[upper]) {
      if (!p.redeemedCodes) p.redeemedCodes = [];
      if (p.redeemedCodes.includes(upper)) {
        this.pushBanner(`Mã Giftcode ${upper} đã được sử dụng trước đó!`, '#fca5a5');
        return;
      }
      const reward = GIFTCODES[upper];
      p.redeemedCodes.push(upper);
      p.gold += reward.gold || 0;
      p.gem += reward.gem || 0;
      (reward.items || []).forEach((id) => this.engine.addItemToBag(id));
      sound.playCoin();
      this.pushBanner(reward.msg, '#86efac');
      this.engine.recalcStats();
      return;
    }

    if (this.chatMode === 'GIFTCODE') {
      this.pushBanner('Mã Giftcode không hợp lệ! Thử: TANTHU, NROWEB, DRAGONBOY, NGOCRONG', '#fca5a5');
      return;
    }

    // Chat nhân vật trên đầu + đồng bộ Supabase
    p.chatBubble = { text: text.slice(0, 48), ttl: 4.5 };
    sendChatMessage(p.name, p.planet, text.slice(0, 80));
  }

  openLeaderboard() {
    this.activePanel = 'LEADERBOARD';
    this.leaderboardLoading = true;
    fetchLeaderboard().then((rows) => {
      this.leaderboardRows = rows || [];
      this.leaderboardLoading = false;
    });
  }

  // ==================== VÒNG QUAY HẢI ĐĂNG ====================
  startGachaSpin() {
    if (this.gachaSpinning) return;
    const p = this.engine.player;
    const ticketIdx = p.bag.findIndex((it) => it && it.id === 've_quay');
    if (ticketIdx >= 0) {
      p.bag.splice(ticketIdx, 1);
    } else if (p.gem >= 10) {
      p.gem -= 10;
    } else {
      this.pushBanner('Cần 1 Vé Quay Thượng Đế hoặc 10 Ngọc Xanh để quay!', '#fca5a5');
      return;
    }
    sound.playAuraCharge();
    this.gachaSpinning = true;
    this.gachaTimer = 0;
    this.gachaResult = null;
  }

  finishGachaSpin() {
    const pool = [
      'ct_broly_lssj',
      'ct_black_rose',
      'ct_xiao',
      'vb_phuonghoang',
      'pet_ky_lan',
      'dl_canh_thien_than',
      'aura_rong',
      'nr_1s',
      'nr_2s',
      'nr_3s',
      'bong_tai_c2'
    ];
    const pickedId = pool[Math.floor(Math.random() * pool.length)];
    this.engine.addItemToBag(pickedId);
    const def = ITEM_CATALOG[pickedId];
    this.gachaResult = def;
    sound.playCoin();
    this.pushBanner(`Chúc mừng! Bạn quay trúng [${def.name}]!`, '#fde047');
  }

  // ==================== GỌI RỒNG THẦN TRÁI ĐẤT & NAMEK (SERVER TRANSACTION + 9 KHÚC) ====================
  syncGlobalDragonState(dragonType, row) {
    const p = this.engine.player;
    if (!p || !row) return;
    if (this._shenronBusy) return;
    const isActivePhase = row.status === 'SUMMONING' || row.status === 'WAITING_WISH';
    const notExpired = !row.expires_at || Date.now() <= Date.parse(row.expires_at);
    const sameScene = row.map_id === this.engine.currentMapId && (row.zone_id || 1) === (this.engine.zoneId || 1);

    if (isActivePhase && notExpired && sameScene) {
      const wasActive = this.shenronActive && this.shenronType === dragonType && this.shenronState?.summoner_name === row.summoner_name;
      this.shenronType = dragonType;
      this.shenronState = row;
      this.shenronActive = true;
      if (!wasActive) {
        this.shenronTimer = 0;
        this.shenronError = null;
        sound.playSuperSaiyan();
        if (row.summoner_name !== p.name) {
          this.pushBanner(`⚡ [${row.summoner_name}] đã triệu hồi Rồng Thần tại khu vực này!`, '#fde047');
        }
      }
      return;
    }

    if (isActivePhase && !notExpired) {
      requestExpireDragon(dragonType).catch(() => {});
    }

    // Tránh gói tin get_dragon_state cũ ghi đè đóng Rồng ngay khi vừa bấm triệu hồi
    if (Date.now() - (this._shenronSummonedAt || 0) < 4000) return;

    if (this.shenronActive && this.shenronType === dragonType) {
      this.shenronActive = false;
      this.shenronState = null;
      this.shenronError = null;
    }
  }

  async trySummonShenron(clickedItem = null) {
    if (this._shenronBusy) return false;
    const p = this.engine.player;
    const e = this.engine;

    // 1a. Nếu bấm trực tiếp từ túi đồ -> BẮT BUỘC thao tác kích hoạt trên viên 1 Sao!
    if (clickedItem && clickedItem.id !== 'nr_1s' && String(clickedItem.id) !== '14') {
      this.pushBanner('Chỉ có thể kích hoạt gọi Rồng Thần trực tiếp từ [Ngọc Rồng 1 Sao]!', '#fca5a5');
      return false;
    }

    // 1b. Kiểm tra đủ 7 viên Ngọc Rồng Trái Đất (1★–7★)
    const missing = [];
    for (let s = 1; s <= 7; s++) {
      const altId = String(13 + s);
      const has = p.bag.some((it) => it && (it.id === `nr_${s}s` || String(it.id) === altId));
      if (!has) missing.push(`${s} Sao`);
    }
    if (missing.length > 0) {
      this.pushBanner(`Chưa đủ 7 Viên Ngọc Rồng (1★–7★)! Còn thiếu: ${missing.join(', ')}`, '#fca5a5');
      return false;
    }

    // 2. Kiểm tra Bản đồ hợp lệ (Map Whitelist ngoài trời)
    if (!EARTH_SHENRON_ALLOWED_MAP_IDS.includes(e.currentMapId)) {
      this.pushBanner('Không thể gọi Rồng ở đây! Chỉ gọi được tại Làng Aru/Mori/Kakarot, Vách Núi hoặc Đảo Kame.', '#fca5a5');
      return false;
    }

    // 3. Kiểm tra Trạng thái nhân vật (Còn sống, đứng mặt đất, không bay, không Trade, không bị khống chế)
    if (p.hp <= 0) {
      this.pushBanner('Nhân vật đã kiệt sức, không thể gọi Rồng Thần!', '#fca5a5');
      return false;
    }
    if (!p.onGround || p.isFlying) {
      this.pushBanner('Phải đứng vững trên mặt đất (không đang bay lơ lửng) mới gọi được Rồng Thần!', '#fca5a5');
      return false;
    }
    if (this.activeTrade) {
      this.pushBanner('Hãy đóng giao dịch trước khi gọi Rồng Thần!', '#fca5a5');
      return false;
    }
    if (p.stunTimer > 0 || p.sleepTimer > 0 || p.socolaTimer > 0 || p.bindTimer > 0) {
      this.pushBanner('Đang bị khống chế, không thể triệu hồi Rồng Thần!', '#fca5a5');
      return false;
    }

    // 4. Khóa nguyên tử + Kiểm tra Global Cooldown trên Server
    this._shenronBusy = true;
    try {
      const res = await requestEarthDragonSummon(p.name, e.currentMapId, e.zoneId || 1);
      if (!res?.ok) {
        this.pushBanner(res?.error || 'Không thể triệu hồi Rồng Thần lúc này!', '#fca5a5');
        return false;
      }

      // Trừ ngay 7 viên Ngọc (1★–7★) ngay khi lock server thành công
      for (let s = 1; s <= 7; s++) {
        const altId = String(13 + s);
        const idx = p.bag.findIndex((it) => it && (it.id === `nr_${s}s` || String(it.id) === altId));
        if (idx >= 0) {
          if ((p.bag[idx].qty || 1) > 1) p.bag[idx].qty -= 1;
          else p.bag.splice(idx, 1);
        }
      }
      saveCharacterData(p);

      this.popupOpen = false;
      this.activePanel = null;
      this.npcDialog = null;
      this.shenronType = 'earth';
      this.shenronState = res.state;
      this.shenronError = null;
      this.shenronActive = true;
      this.shenronTimer = 0;
      this._shenronSummonedAt = Date.now();
      this.engine.dragonSyncState.earth = res.state;
      this.engine._preloadShenronAssets();
      sound.playSuperSaiyan();
      return true;
    } finally {
      this._shenronBusy = false;
    }
  }

  async trySummonNamekShenron(clickedItem = null) {
    if (this._shenronBusy) return false;
    const p = this.engine.player;
    const e = this.engine;

    if (e.currentMapId !== NAMEK_SUMMON_MAP_ID) {
      this.pushBanner('Rồng Thần Namek (Porunga) chỉ có thể triệu hồi tại Làng Mori (Namếc)!', '#fca5a5');
      return false;
    }
    if (!p.onGround || p.isFlying || p.hp <= 0) {
      this.pushBanner('Cần đứng trên mặt đất tại Làng Mori để triệu hồi Rồng Namek!', '#fca5a5');
      return false;
    }

    const missing = [];
    for (let s = 1; s <= 7; s++) {
      const has = p.bag.some((it) => it && it.id === `nr_nm_${s}s`);
      if (!has) missing.push(`${s}★`);
    }
    if (missing.length > 0) {
      this.pushBanner(`Chưa đủ 7 viên Ngọc Namek tại Làng Mori! Thiếu: ${missing.join(', ')}`, '#fca5a5');
      return false;
    }

    this._shenronBusy = true;
    try {
      const res = await requestNamekDragonSummon(p.name, e.currentMapId, e.zoneId || 1);
      if (!res?.ok) {
        this.pushBanner(res?.error || 'Chưa thể gọi Rồng Namek lúc này!', '#fca5a5');
        return false;
      }

      p.bag = p.bag.filter((it) => ITEM_CATALOG[it?.id]?.slot !== 'namek_ball');
      saveCharacterData(p);
      e._syncShenronFromServer();

      this.popupOpen = false;
      this.activePanel = null;
      this.npcDialog = null;
      this.shenronType = 'namek';
      this.shenronState = res.state || { dragon_type: 'namek', status: 'WAITING_WISH', summoner_name: p.name, map_id: e.currentMapId, zone_id: e.zoneId || 1, expires_at: new Date(Date.now() + 300000).toISOString() };
      this.shenronError = null;
      this.shenronActive = true;
      this.shenronTimer = 0;
      this._shenronSummonedAt = Date.now();
      this.engine._preloadShenronAssets();
      sound.playSuperSaiyan();
      return true;
    } finally {
      this._shenronBusy = false;
    }
  }

  async trySummonSuperShenron(clickedItem = null) {
    if (this._shenronBusy) return false;
    const p = this.engine.player;
    const e = this.engine;
    const clickedDef = clickedItem ? ITEM_CATALOG[clickedItem.id] : null;
    const isBlackBall = clickedDef?.slot === 'black_dragonball';

    if (isBlackBall && String(clickedItem.id) !== '372') {
      this.pushBanner('Hãy bấm vào [Ngọc Rồng 1 Sao Đen] khi đủ bộ 7 viên để gọi Rồng Thần Siêu Cấp!', '#fca5a5');
      return false;
    }

    if (isBlackBall) {
      const missing = [];
      for (let s = 1; s <= 7; s++) {
        const bId = String(371 + s);
        if (!p.bag.some((it) => it && String(it.id) === bId)) missing.push(`${s}★ Đen`);
      }
      if (missing.length > 0) {
        this.pushBanner(`Chưa đủ 7 Viên Ngọc Rồng Sao Đen! Thiếu: ${missing.join(', ')}`, '#fca5a5');
        return false;
      }
    } else if (!p.bag.some((it) => it && String(it.id) === '1015')) {
      this.pushBanner('Không tìm thấy [Ngọc Rồng Siêu Cấp] trong Hành Trang!', '#fca5a5');
      return false;
    }

    const mapKey = MAPS_CONFIG[e.currentMapId]?.key || '';
    if (['nha_gohan', 'nha_moori', 'nha_paragus'].includes(mapKey)) {
      this.pushBanner('Hãy bước ra ngoài trời để triệu hồi Rồng Thần Siêu Cấp!', '#fca5a5');
      return false;
    }
    if (p.hp <= 0 || !p.onGround || p.isFlying || this.activeTrade || p.stunTimer > 0 || p.sleepTimer > 0 || p.socolaTimer > 0 || p.bindTimer > 0) {
      this.pushBanner('Cần đứng vững trên mặt đất, không bay/giao dịch hoặc bị khống chế để gọi Rồng Thần Siêu Cấp!', '#fca5a5');
      return false;
    }

    this._shenronBusy = true;
    try {
      const res = await requestSuperDragonSummon(p.name, e.currentMapId, e.zoneId || 1);
      if (!res?.ok) {
        this.pushBanner(res?.error || 'Chưa thể triệu hồi Rồng Thần Siêu Cấp lúc này!', '#fca5a5');
        return false;
      }

      if (isBlackBall) {
        for (let s = 1; s <= 7; s++) {
          const idx = p.bag.findIndex((it) => it && String(it.id) === String(371 + s));
          if (idx >= 0) {
            if ((p.bag[idx].qty || 1) > 1) p.bag[idx].qty -= 1;
            else p.bag.splice(idx, 1);
          }
        }
      } else {
        const idx = p.bag.findIndex((it) => it && String(it.id) === '1015');
        if (idx >= 0) {
          if ((p.bag[idx].qty || 1) > 1) p.bag[idx].qty -= 1;
          else p.bag.splice(idx, 1);
        }
      }
      saveCharacterData(p);

      this.popupOpen = false;
      this.activePanel = null;
      this.npcDialog = null;
      this.shenronType = 'super';
      this.shenronState = res.state;
      this.shenronError = null;
      this.shenronActive = true;
      this.shenronTimer = 0;
      this._shenronSummonedAt = Date.now();
      this.engine.dragonSyncState.super = res.state;
      this.engine._preloadShenronAssets();
      sound.playSuperSaiyan();
      return true;
    } finally {
      this._shenronBusy = false;
    }
  }

  async grantShenronWish(wishCfg) {
    if (this._shenronBusy || !wishCfg) return;
    const p = this.engine.player;
    const isSummoner = !this.shenronState || this.shenronState.summoner_name === p.name;
    if (!isSummoner) {
      this.pushBanner('Chỉ người triệu hồi mới được phép chọn điều ước!', '#fca5a5');
      return;
    }

    // 1. Kiểm tra điều kiện riêng của điều ước -> Nếu không đạt, GIỮ NGUYÊN RỒNG để chọn lại!
    const check = wishCfg.validate ? wishCfg.validate(p, this.engine) : { ok: true };
    if (!check.ok) {
      sound.playPunch();
      this.shenronError = check.error;
      this.pushBanner(check.error, '#fca5a5');
      return;
    }

    this._shenronBusy = true;
    try {
      const curType = this.shenronType;
      const srvRes = curType === 'super'
        ? await requestSuperDragonWish(p.name, wishCfg.id)
        : (curType === 'namek'
          ? await requestNamekDragonWish(p.name, wishCfg.id)
          : await requestEarthDragonWish(p.name, wishCfg.id));

      if (!srvRes?.ok) {
        this.shenronError = srvRes?.error || 'Không thể thực hiện điều ước này!';
        this.pushBanner(this.shenronError, '#fca5a5');
        if (srvRes?.code === 'NOT_ACTIVE' || srvRes?.code === 'EXPIRED') {
          this.shenronActive = false;
          this.shenronState = null;
        }
        return;
      }

      const resultMsg = wishCfg.apply(p, this.engine);
      this.engine.recalcStats();
      p.hp = p.maxHp;
      p.ki = p.maxKi;
      this.engine.advanceQuestEvent('shenron', 'shenron', 1);
      saveCharacterData(p);

      sound.playHeal();
      this.shenronActive = false;
      this.shenronState = null;
      this.shenronError = null;
      if (this.engine.dragonSyncState?.[curType]) {
        this.engine.dragonSyncState[curType] = {
          ...this.engine.dragonSyncState[curType],
          status: 'COOLDOWN',
          summoner_name: null,
          map_id: null
        };
      }
      this.engine.triggerShenronFarewellGuide?.(curType);
      this.pushBanner(`${resultMsg} — Rồng Thần: "Điều ước đã thành hiện thực!"`, '#fde047');
    } finally {
      this._shenronBusy = false;
    }
  }

  // ==================== VẼ TOÀN BỘ GIAO DIỆN HUD ====================
  render(ctx) {
    this.hitCount = 0;

    // Nếu đang có Rồng Thần xuất hiện ở map/khu này:
    // - Người triệu hồi mở full màn hình Chọn Điều Ước
    // - Người chơi khác trong cùng map/khu thấy bầu trời tối + sấm sét + Rồng Thần 9 khúc bay trên trời!
    const isSummoner = this.shenronActive && (!this.shenronState?.summoner_name || this.shenronState.summoner_name === this.engine.player?.name);
    if (this.shenronActive && isSummoner) {
      this.renderShenron(ctx, true);
      this.renderBanners(ctx);
      return;
    }
    if (this.shenronActive && !isSummoner) {
      this.renderShenron(ctx, false);
    }

    this.renderTopLeftScouter(ctx);
    this.renderTargetBar(ctx);
    this.renderTopRightZoneAndChat(ctx);
    this.renderBottomSkillAndActionBar(ctx);

    const gcRect = this.engine.guideCatBubbleRect;
    if (gcRect && this.engine.guideCat?.mode !== 'leaving' && this.engine.guideCat?.mode !== 'hidden') {
      this.addHit('dismiss_guide_cat', gcRect.x, gcRect.y, gcRect.w, gcRect.h, () => {
        this.engine.dismissGuideCat();
      });
    }

    if (!this.popupOpen) {
      // Nền tam giác đen mờ + Nút mở Popup Nhân Vật (nutpopup.png ở mép trái chuẩn VeHUD.java dòng 987 & 1121)
      const popY = this.vh * 0.75;
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.beginPath();
      ctx.moveTo(0, this.vh - (popY - 10));
      ctx.lineTo(0, this.vh - (popY + 48));
      ctx.lineTo(29, this.vh - (popY + 19));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      this.drawTex(ctx, 'hud/giaodientrong/nutpopup.png', 0, popY, 22, 38);
      this.addHit('btn_open_popup', 0, popY - 10, 34, 58, () => {
        this.popupOpen = true;
        this.activePanel = null;
      });
    } else {
      this.renderCharacterPopup(ctx);
      if (this.isDualPanel()) {
        this.renderRightDualPanel(ctx);
      }
    }

    if (this.activePanel === 'GACHA') {
      this.renderGachaModal(ctx);
    } else if (this.activePanel === 'LEADERBOARD') {
      this.renderLeaderboardModal(ctx);
    } else if (this.activePanel === 'WORLD_MAP') {
      this.renderWorldMapModal(ctx);
    } else if (this.activePanel === 'DATANRO_WIKI') {
      this.renderDataNroWikiModal(ctx);
    } else if (this.activePanel === 'NAMEK_RADAR') {
      this.renderNamekRadarModal(ctx);
    }

    if (this.npcDialog) {
      this.renderNpcDialog(ctx);
    }

    if (this.chatOpen) {
      this.renderChatBox(ctx);
    }

    this.renderBanners(ctx);
  }

  // 1. THANH MÁU / KI / SCOUTER GÓC TRÊN TRÁI (thanhhp1.png, thanhhp.png, thanhki.png chuẩn VeHUD.java dòng 993-1005 & 1189-1191)
  renderTopLeftScouter(ctx) {
    const p = this.engine.player;
    this.drawTex(ctx, 'hud/giaodientrong/thanhhp1.png', 0, 530, 308, 80);

    this.addHit('scouter_open_popup', 0, 530, 160, 80, () => {
      this.popupOpen = !this.popupOpen;
      if (!this.popupOpen) this.activePanel = null;
    });

    // Tên nhân vật & Sức mạnh hiển thị trên mặt kính xanh lá Scouter [2.5..157.5] bằng màu xanh đậm LCD #005325 chuẩn VeHUD.java dòng 1189!
    this.drawText(ctx, p.name, 80, 576, {
      size: 13, color: '#005325', stroke: null, strokeWidth: 0, align: 'center'
    });
    this.drawText(ctx, `SM: ${formatNroNum(p.power)}`, 80, 555, {
      size: 11, color: '#005325', stroke: null, strokeWidth: 0, align: 'center'
    });

    // Thanh HP (thanhhp.png: 132x20 tại 165, 580)
    const hpRatio = p.maxHp > 0 ? p.hp / p.maxHp : 0;
    this.drawTexCropX(ctx, 'hud/giaodientrong/thanhhp.png', 165, 580, 132, 20, hpRatio);
    this.drawText(ctx, `${formatNroNum(p.hp)}/${formatNroNum(p.maxHp)}`, 231, 586, {
      size: 10, color: '#ffffff', stroke: '#000000', strokeWidth: 2, align: 'center'
    });

    // Thanh KI (thanhki.png: 119x12 tại 165, 560)
    const kiRatio = p.maxKi > 0 ? p.ki / p.maxKi : 0;
    this.drawTexCropX(ctx, 'hud/giaodientrong/thanhki.png', 165, 560, 119, 12, kiRatio);
    this.drawText(ctx, `${formatNroNum(p.ki)}/${formatNroNum(p.maxKi)}`, 224.5, 562, {
      size: 9, color: '#e0f2fe', stroke: '#000000', strokeWidth: 1.8, align: 'center'
    });

    // Vàng & Ngọc hiển thị gọn ngay dưới thanh KI của Scouter
    this.drawTex(ctx, 'hud/giaodientrong/vang.png', 165, 538, 15, 15);
    this.drawText(ctx, formatNroNum(p.gold), 183, 541, { size: 10, color: '#fde047' });
    this.drawTex(ctx, 'hud/giaodientrong/ngoc.png', 240, 538, 14, 14);
    this.drawText(ctx, formatNroNum(p.gem), 257, 541, { size: 10, color: '#67e8f9' });

    // Hàng biểu tượng Buff đang kích hoạt
    let bx = 8;
    if (p.buffs.atk > 0) {
      this.drawTex(ctx, 'vatpham/vatphamgame/phu_tro/cuong_no.png', bx, 504, 22, 22);
      bx += 26;
    }
    if (p.buffs.hp > 0) {
      this.drawTex(ctx, 'vatpham/vatphamgame/phu_tro/bo_huyet.png', bx, 504, 22, 22);
      bx += 26;
    }
    if (p.buffs.ki > 0) {
      this.drawTex(ctx, 'vatpham/vatphamgame/phu_tro/bo_khi.png', bx, 504, 22, 22);
      bx += 26;
    }
    if (p.shieldTimer > 0) {
      this.drawTex(ctx, 'kynang/iconkynang/traidat/skill7_traidat.png', bx, 504, 22, 22);
      bx += 26;
    }
    if (p.isFused) {
      this.drawTex(ctx, 'vatpham/vatphamgame/bongtai/bongtaic1.png', bx, 504, 22, 22);
    }
  }

  // 2. KHUNG MỤC TIÊU ĐANG KHOÁ Ở GIỮA TRÊN MÀN HÌNH
  renderTargetBar(ctx) {
    const t = this.engine.selectedTarget;
    if (!t) return;
    if (t.targetKind === 'monster' && t.dead) return;

    if (t.targetKind === 'monster') {
      const bw = 216;
      const bh = 38;
      const bx = (this.vw - bw) / 2;
      const by = 564;

      this.fillRectGdx(ctx, bx, by, bw, bh, 'rgba(69, 26, 3, 0.85)', '#f59e0b', 2);
      this.drawText(ctx, t.name, bx + bw / 2, by + 23, {
        size: 11.5,
        color: t.isBoss ? '#fca5a5' : '#fde047',
        align: 'center'
      });

      const ratio = t.maxHp > 0 ? Math.max(0, t.hp / t.maxHp) : 0;
      this.fillRectGdx(ctx, bx + 14, by + 6, bw - 28, 11, '#1f2937', '#000000', 1);
      this.fillRectGdx(ctx, bx + 15, by + 7, (bw - 30) * ratio, 9, '#dc2626', null);
      this.drawText(ctx, `${formatNroNum(t.hp)} / ${formatNroNum(t.maxHp)}`, bx + bw / 2, by + 8, {
        size: 9.5,
        color: '#ffffff',
        align: 'center'
      });
    } else {
      // NPC / Tàu vũ trụ: Khung tên mục tiêu gọn gàng chuẩn nguyên bản Dragon Boy
      const bw = Math.max(128, t.name.length * 10.5 + 28);
      const bh = 26;
      const bx = (this.vw - bw) / 2;
      const by = 574;

      this.fillRectGdx(ctx, bx, by, bw, bh, 'rgba(69, 26, 3, 0.85)', '#f59e0b', 1.8);
      this.drawText(ctx, t.name, bx + bw / 2, by + 7, {
        size: 11.5,
        color: '#fde047',
        align: 'center'
      });
    }
  }

  // 3. TÊN BẢN ĐỒ, KHU VỰC, NHIỆM VỤ GỌN & NÚT CHAT GÓC TRÊN PHẢI (ochat.png)
  renderTopRightZoneAndChat(ctx) {
    const p = this.engine.player;
    const mapCfg = MAPS_CONFIG[this.engine.currentMapId] || MAPS_CONFIG[0];

    const svCfg = this.engine.serverCfg;
    const rateTag = svCfg && svCfg.expRate > 1 ? ` [${svCfg.name} x${svCfg.expRate}]` : '';
    const trTextX = this.vw - 82;
    this.drawText(ctx, `${mapCfg.name} - Khu ${this.engine.zoneId || 1}${rateTag}`, trTextX, 584, {
      size: 12.5,
      color: '#fef08a',
      align: 'right'
    });

    const quest = STORY_QUESTS.find((q) => q.id === p.questId);
    if (quest) {
      const curStep = quest.steps[p.questStep || 0];
      if (curStep) {
        const isTalkStep = curStep.type === 'talk' || curStep.type === 'talk_elder' || curStep.type === 'talk_master';
        let qStr = isTalkStep
          ? `NV: ${curStep.text}`
          : `NV: ${curStep.text} (${Math.min(p.questProgress, curStep.count)}/${curStep.count})`;
        if (this.popupOpen && this.isDualPanel() && qStr.length > 34) {
          qStr = `${qStr.slice(0, 32)}...`;
        }
        this.drawText(ctx, qStr, trTextX, 565, {
          size: 10.5,
          color: isTalkStep ? '#4ade80' : '#ffffff',
          align: 'right'
        });
        this.addHit('btn_call_quest_guide', trTextX - 310, 558, 310, 22, () => {
          this.engine.showStoryQuestGuide(true, 13);
        });
      }
    } else {
      this.drawText(ctx, 'Mèo Hướng Dẫn (Bấm xem)', trTextX, 565, {
        size: 10, color: '#bae6fd', align: 'right'
      });
      this.addHit('btn_call_quest_guide', trTextX - 180, 558, 180, 22, () => {
        this.engine.showStoryQuestGuide(true, 10);
      });
    }

    // Nút Chat chuẩn ochat.png (neo theo góc phải trên this.vw - 72)
    const chatBtnX = this.vw - 72;
    this.drawTex(ctx, 'hud/giaodientrong/ochat.png', chatBtnX, 542, 56, 56);
    this.addHit('btn_chat', chatBtnX, 542, 56, 56, () => {
      this.openChatBox('CHAT');
    });
  }

  // 4. JOYSTICK KÉO THẢ + THANH KỸ NĂNG 5 Ô + CỤM TAM GIÁC TẤN CÔNG / ĐỔI MỤC TIÊU / ĐẬU THẦN CHUẨN VeHUD.java!
  renderBottomSkillAndActionBar(ctx) {
    const p = this.engine.player;
    const planetKey = PLANET_DEFS[p.planet]?.key || 'traidat';
    const allSkills = PLANET_SKILLS[planetKey] || PLANET_SKILLS.traidat;
    const loadout = Array.isArray(p.skillLoadout) ? p.skillLoadout : [0, -1, -1, -1, -1];

    // Vị trí 5 ô kỹ năng chuẩn ThaoTac.java dòng 559: căn giữa theo vw khi bật Joystick, lệch trái x=30 khi tắt Joystick
    const oskillW = 50;
    const oskillH = 50;
    const skillBaseX = this.showVirtualControls ? (this.vw - (4 * 65 + oskillW)) / 2 : 30;
    const skillY = 25;

    for (let i = 0; i < 5; i++) {
      const skIdx = typeof loadout[i] === 'number' ? loadout[i] : -1;
      const rawSk = skIdx >= 0 ? allSkills[skIdx] : null;
      const skill = rawSk && ((p.skillLevels?.[rawSk.id] || 0) >= 1) ? rawSk : null;
      const sx = skillBaseX + i * 65;
      const sy = skillY;
      const isSelected = p.activeSkillSlot === i;

      this.drawTex(
        ctx,
        isSelected ? 'hud/giaodientrong/oskillclick.png' : 'hud/giaodientrong/oskill.png',
        sx,
        sy,
        oskillW,
        oskillH
      );

      if (skill) {
        // Icon nằm lọt gọn bên trong khung bo góc oskill.png chuẩn VeHUD.java dòng 1058 (x + 6.9, y + 6.9, 36.2x36.2)
        this.drawTex(ctx, skill.icon, sx + 6.9, sy + 6.9, 36.2, 36.2);
        const cdRem = p.cooldowns[skill.id] || 0;
        if (cdRem > 0.05) {
          const ratio = Math.min(1, cdRem / Math.max(0.1, skill.cd));
          this.fillRectGdx(ctx, sx + 6.9, sy + 6.9, 36.2, 36.2 * ratio, 'rgba(0,0,0,0.62)', null);
          this.drawText(ctx, cdRem.toFixed(1), sx + 25, sy + 21, {
            size: 11, color: '#ffffff', align: 'center'
          });
        }
      }

      // Phím tắt 1..5 chỉ vẽ phía trên ô khi tắt điều khiển ảo (chế độ PC) chuẩn VeHUD.java dòng 1110-1115
      if (!this.showVirtualControls) {
        this.drawText(ctx, `${i + 1}`, sx + 25, sy + oskillH + 6, {
          size: 11, color: '#ffffff', align: 'center'
        });
      }

      this.addHit(`skill_slot_${i}`, sx, sy, oskillW, oskillH, () => {
        if (!skill) {
          this.pushBanner('Ô kỹ năng đang trống! Hãy bái sư Quy Lão Kame hoặc mở Tab Kỹ Năng học chiêu!', '#fde047');
          return;
        }
        p.activeSkillSlot = i;
        this.engine.castSkillBySlot(i);
      });
    }

    if (this.showVirtualControls) {
      // === A. JOYSTICK ẢO KÉO THẢ GÓC TRÁI DƯỚI VẼ VECTOR SẮC NÉT 1:1 CHUẨN VeHUD.java dòng 1146-1161 ===
      if (!this.popupOpen) {
        const jcx = JOYSTICK_CX;
        const jcy = this.vh - JOYSTICK_CY;

        ctx.save();
        ctx.beginPath();
        ctx.arc(jcx, jcy, JOYSTICK_R_NGOAI, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.62)';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(jcx + this.joystickDx, jcy - this.joystickDy, JOYSTICK_R_TRONG, 0, Math.PI * 2);
        ctx.fillStyle = this.joystickActive ? 'rgba(255, 82, 5, 1.0)' : 'rgba(255, 82, 5, 0.72)';
        ctx.fill();
        ctx.restore();
      }

      // === B. CỤM TAM GIÁC GÓC PHẢI DƯỚI CHUẨN 1:1 VeHUD.java dòng 974-982 & 1125-1186 ===
      // 1. Ô Đậu Thần thu nhỏ (55x55): Hiển thị khung odauthan.png + Đậu Thần xanh chính chủ icon/241.png ở tâm!
      const szScale = this.senzuClickTimer > 0 ? 1 - 0.14 * (this.senzuClickTimer / 0.2) : 1;
      const szW = NUT_DAUTHAN_W * szScale;
      const szH = NUT_DAUTHAN_H * szScale;
      const curNutDauX = this.nutDauthanX;
      const szX = curNutDauX + (NUT_DAUTHAN_W - szW) / 2;
      const szY = NUT_DAUTHAN_Y + (NUT_DAUTHAN_H - szH) / 2;

      this.drawTex(
        ctx,
        this.senzuClickTimer > 0 ? 'hud/giaodientrong/odauthanclick.png' : 'hud/giaodientrong/odauthan.png',
        szX,
        szY,
        szW,
        szH
      );

      // Icon Hạt Đậu Thần chuẩn NRO (icon/241.png)
      const beanSize = szW * 0.44;
      this.drawTex(
        ctx,
        'icon/241.png',
        szX + (szW - beanSize) / 2,
        szY + (szH - beanSize) / 2 - 2,
        beanSize,
        beanSize
      );

      // Số lượng đậu còn lại với viền đậm nổi bật
      this.drawText(ctx, `${p.senzuCount}`, szX + szW / 2, szY + szH * 0.72, {
        size: 11, color: '#fde047', stroke: '#000000', strokeWidth: 2, align: 'center'
      });
      this.addHit('btn_eat_senzu', curNutDauX, NUT_DAUTHAN_Y, NUT_DAUTHAN_W, NUT_DAUTHAN_H, () => {
        this.senzuClickTimer = 0.2;
        this.engine.eatSenzu();
      });

      // 2. Nút Tấn Công / Giao Tiếp chính (90x90) chuẩn NRO:
      const atkScale = this.attackClickTimer > 0 ? 1 - 0.15 * (this.attackClickTimer / 0.2) : 1;
      const atkW = NUT_ATTACK_W * atkScale;
      const atkH = NUT_ATTACK_H * atkScale;
      const curNutAtkX = this.nutAttackX;
      const atkX = curNutAtkX + (NUT_ATTACK_W - atkW) / 2;
      const atkY = NUT_ATTACK_Y + (NUT_ATTACK_H - atkH) / 2;
      this.drawTex(
        ctx,
        this.attackClickTimer > 0 ? 'hud/giaodientrong/bg_attack_click.png' : 'hud/giaodientrong/bg_attack.png',
        atkX,
        atkY,
        atkW,
        atkH
      );

      // Nếu người chơi chọn chiêu đặc biệt khác đấm thường (activeSkillSlot > 0), vẽ icon bo tròn lọt gọn vào tâm nút!
      const curSlotSkIdx = loadout[p.activeSkillSlot || 0];
      const curSlotSk = typeof curSlotSkIdx === 'number' && curSlotSkIdx >= 0 ? allSkills[curSlotSkIdx] : null;
      if (curSlotSk && p.activeSkillSlot > 0 && (p.skillLevels?.[curSlotSk.id] || 0) >= 1) {
        const skIconW = atkW * 0.44;
        const iconCenterX = atkX + atkW / 2;
        const iconCenterY = this.vh - (atkY + atkH / 2);
        ctx.save();
        ctx.beginPath();
        ctx.arc(iconCenterX, iconCenterY, skIconW / 2, 0, Math.PI * 2);
        ctx.clip();
        this.drawTex(ctx, curSlotSk.icon, atkX + (atkW - skIconW) / 2, atkY + (atkH - skIconW) / 2, skIconW, skIconW);
        ctx.restore();
      }

      this.addHit('btn_attack_main', curNutAtkX, NUT_ATTACK_Y, NUT_ATTACK_W, NUT_ATTACK_H, () => {
        this.attackClickTimer = 0.2;
        if (!curSlotSk || (p.skillLevels?.[curSlotSk.id] || 0) < 1) {
          p.activeSkillSlot = 0;
        }
        this.engine.handlePrimaryAction();
      });

      // 3. Nút Đổi Mục Tiêu phía trên nút Tấn Công (55x55)
      const chgScale = this.changeClickTimer > 0 ? 1 - 0.15 * (this.changeClickTimer / 0.2) : 1;
      const chgW = NUT_CHANGE_W * chgScale;
      const chgH = NUT_CHANGE_H * chgScale;
      const curNutChgX = this.nutChangeX;
      const chgX = curNutChgX + (NUT_CHANGE_W - chgW) / 2;
      const chgY = NUT_CHANGE_Y + (NUT_CHANGE_H - chgH) / 2;
      this.drawTex(
        ctx,
        this.changeClickTimer > 0 ? 'hud/giaodientrong/change_click.png' : 'hud/giaodientrong/change.png',
        chgX,
        chgY,
        chgW,
        chgH
      );
      this.addHit('btn_change_target', curNutChgX, NUT_CHANGE_Y, NUT_CHANGE_W, NUT_CHANGE_H, () => {
        this.changeClickTimer = 0.2;
        this.engine.cycleTarget();
      });
    } else {
      // Chế độ PC truyền thống (tắt nút ảo): Ô Đậu Thần lớn 75x75 góc phải dưới chuẩn VeHUD.java dòng 981 & 1125-1135
      const odX = this.vw - 85;
      const odY = 10;
      this.drawTex(
        ctx,
        this.senzuClickTimer > 0 ? 'hud/giaodientrong/odauthanclick.png' : 'hud/giaodientrong/odauthan.png',
        odX,
        odY,
        75,
        75
      );
      this.drawTex(ctx, 'icon/241.png', odX + 22, odY + 22, 32, 32);
      this.drawText(ctx, `${p.senzuCount}`, odX + 37.5, odY + 46, {
        size: 13, color: '#fde047', stroke: '#000000', strokeWidth: 2, align: 'center'
      });
      this.addHit('btn_eat_senzu_pc', odX, odY, 75, 75, () => {
        this.senzuClickTimer = 0.2;
        this.engine.eatSenzu();
      });
    }
  }

  // 5. CỬA SỔ NHÂN VẬT 5 TAB BÊN TRÁI (popupnhanvat.jpg + nutchucnang.png + ttluc.jpg)
  renderCharacterPopup(ctx) {
    const p = this.engine.player;
    const planetDef = PLANET_DEFS[p.planet] || PLANET_DEFS[0];

    this.drawTex(ctx, 'hud/giaodientrong/popupnhanvat.jpg', 0, 0, 355, 610);

    // Nút Đóng nutX.png
    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', 316, 572, 28, 28);
    this.addHit('btn_close_popup', 310, 566, 38, 38, () => {
      this.popupOpen = false;
      this.activePanel = null;
      this.selectedBagIdx = -1;
      this.selectedEquipSlot = null;
    });

    // Thông tin đầu trang trên nền gỗ popupnhanvat.jpg
    this.drawTex(ctx, this.engine.getPlayerAvatarPath(), 18, 516, 48, 52);
    this.drawText(ctx, `${p.name} (${planetDef.name})`, 74, 554, { size: 13, color: '#fde047' });
    this.drawText(ctx, `Sức mạnh: ${formatNroNum(p.power)}`, 74, 536, { size: 11, color: '#ffffff' });
    this.drawText(ctx, `Tiềm năng: ${formatNroNum(p.potential)}`, 74, 519, { size: 11, color: '#86efac' });

    this.drawTex(ctx, 'hud/giaodientrong/vang.png', 20, 494, 16, 16);
    this.drawText(ctx, formatNroNum(p.gold), 40, 497, { size: 11, color: '#fde047' });
    this.drawTex(ctx, 'hud/giaodientrong/ngoc.png', 180, 494, 16, 16);
    this.drawText(ctx, formatNroNum(p.gem), 200, 497, { size: 11, color: '#67e8f9' });

    // 5 Tab nutchucnang.png (căn đều trong khung 355px, không bị tràn mép phải)
    const tabs = ['Nhiệm Vụ', 'Hành Trang', 'Kỹ Năng', 'Đệ Tử', 'Chức Năng'];
    for (let i = 0; i < tabs.length; i++) {
      const tx = 12 + i * 66;
      const ty = 456;
      const tabW = 64;
      const active = this.popupTab === i;
      this.drawTex(
        ctx,
        active ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png',
        tx,
        ty,
        tabW,
        30
      );
      this.drawText(ctx, tabs[i], tx + tabW / 2, ty + 11, {
        size: 10,
        color: active ? '#14532d' : '#451a03',
        bold: true,
        align: 'center'
      });
      this.addHit(`popup_tab_${i}`, tx, ty, tabW, 30, () => {
        this.popupTab = i;
        this.selectedBagIdx = -1;
        this.selectedEquipSlot = null;
        if (i === 4) this.functionSubView = 'main';
      });
    }

    // Nền giấy da tự nhiên trong popupnhanvat.jpg (#d9c8b4), hoàn toàn không vẽ ttluc.jpg đè lên!

    if (this.popupTab === 0) this.renderTabQuest(ctx);
    else if (this.popupTab === 1) this.renderTabBagAndStats(ctx);
    else if (this.popupTab === 2) this.renderTabSkills(ctx);
    else if (this.popupTab === 3) this.renderTabDeTu(ctx);
    else if (this.popupTab === 4) this.renderTabFunctions(ctx);
  }

  // --- TAB 0: NHIỆM VỤ CHUẨN TEA MOBI DRAGON BOY (KHÔNG NỀN XANH, CHỮ NÂU ĐẬM/ĐỎ TRÊN GIẤY DA) ---
  renderTabQuest(ctx) {
    const p = this.engine.player;
    const quest = STORY_QUESTS.find((q) => q.id === p.questId);

    if (!quest) {
      this.drawText(ctx, 'Hoàn thành cốt truyện!', 177, 420, {
        size: 14, color: '#78350f', bold: true, align: 'center'
      });
      this.drawWrappedText(
        ctx,
        'Chúc mừng chiến binh! Bạn đã chinh phục toàn bộ nhiệm vụ cốt truyện. Hãy tiếp tục luyện cấp, săn BOSS Broly, Black Goku Rosé và thu thập Ngọc Rồng gọi Rồng Thần!',
        24,
        385,
        305,
        20,
        { size: 11.5, color: '#292524', bold: false }
      );
      return;
    }

    if (quest.era) {
      this.drawText(ctx, quest.era, 177, 436, {
        size: 10, color: '#78350f', bold: true, align: 'center'
      });
    }
    this.drawText(ctx, quest.title, 177, 416, {
      size: 13.5, color: '#991b1b', bold: true, align: 'center'
    });

    // Đường gạch chỉ phân cách dưới tiêu đề nhiệm vụ
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(35, 610 - 406);
    ctx.lineTo(320, 610 - 406);
    ctx.stroke();

    // Các phần nhiệm vụ: đã xong (xanh lá đậm), đang làm (đỏ đậm kèm tiến độ), chưa mở ("- ...")
    const curStepIdx = p.questStep || 0;
    let curY = 388;
    for (let i = 0; i < quest.steps.length; i++) {
      const st = quest.steps[i];
      const isTalkStep = st.type === 'talk' || st.type === 'talk_elder' || st.type === 'talk_master';
      if (i < curStepIdx) {
        const doneTxt = st.count > 1 ? `✔ - ${st.text} (${st.count}/${st.count})` : `✔ - ${st.text} (Xong)`;
        this.drawText(ctx, doneTxt, 22, curY, { size: 10.5, color: '#15803d', bold: true });
        curY -= 20;
      } else if (i === curStepIdx) {
        const activeTxt = isTalkStep
          ? `▶ - ${st.text}`
          : `▶ - ${st.text} (${Math.min(p.questProgress, st.count)}/${st.count})`;
        this.drawText(ctx, activeTxt, 22, curY, { size: 10.5, color: '#b91c1c', bold: true });
        curY -= 20;
      } else {
        this.drawText(ctx, '- ...', 22, curY, { size: 10.5, color: '#78716c' });
        curY -= 20;
        break;
      }
    }

    // Đoạn mô tả chi tiết & cốt truyện (chữ đen/nâu sắc nét trên nền giấy da)
    curY -= 6;
    const descParts = String(quest.desc || '').split('\n');
    for (let i = 0; i < descParts.length; i++) {
      curY = this.drawWrappedText(ctx, descParts[i], 22, curY, 308, 18, {
        size: 11, color: '#292524', bold: false
      });
      curY -= 4;
    }

    // Khung phần thưởng giấy da viền gỗ cổ điển ở cuối khung
    this.fillRectGdx(ctx, 18, 18, 319, 78, '#cbb396', '#78350f', 1.5);
    this.drawText(ctx, 'Phần thưởng khi hoàn thành:', 28, 76, { size: 10.5, color: '#78350f', bold: true });
    const itemReward = quest.reward.item ? ITEM_CATALOG[quest.reward.item]?.name : '';
    this.drawText(ctx, `+ ${formatNroNum(quest.reward.power)} Sức mạnh & Tiềm năng`, 28, 56, {
      size: 10, color: '#15803d', bold: true
    });
    this.drawTex(ctx, 'hud/giaodientrong/vang.png', 28, 33, 16, 14);
    this.drawText(
      ctx,
      `+ ${formatNroNum(quest.reward.gold)} Vàng${itemReward ? `  |  [${itemReward}]` : ''}`,
      48,
      35,
      { size: 10, color: '#b45309', bold: true }
    );

    this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', 97, 102, 160, 28);
    this.drawText(ctx, 'Gọi Mèo Hướng Dẫn', 177, 111, {
      size: 10.5, color: '#451a03', bold: true, align: 'center'
    });
    this.addHit('btn_quest_call_cat', 97, 102, 160, 28, () => {
      this.popupOpen = false;
      this.engine.showStoryQuestGuide(true, 14);
    });
  }

  // --- TAB 1: HÀNH TRANG + TRANG BỊ ĐANG MẶC + CỘNG TIỀM NĂNG ---
  renderTabBagAndStats(ctx) {
    const p = this.engine.player;

    // 1. Nâng chỉ số nhanh bằng Tiềm Năng (ochiso.png)
    const statRows = [
      { key: 'hp', label: `HP Gốc: ${formatNroNum(p.maxHp)}`, cost: 200, gain: '+120 HP' },
      { key: 'ki', label: `KI Gốc: ${formatNroNum(p.maxKi)}`, cost: 200, gain: '+120 KI' },
      { key: 'atk', label: `Sức Đánh: ${formatNroNum(p.attack)}`, cost: 350, gain: '+12 SĐ' },
      { key: 'def', label: `Giáp: ${p.defense} | Chí mạng: ${p.crit}%`, cost: 400, gain: '+4 Giáp' }
    ];

    for (let i = 0; i < statRows.length; i++) {
      const row = statRows[i];
      const ry = 418 - i * 26;
      this.drawTex(ctx, 'hud/giaodientrong/ochiso.png', 20, ry, 232, 23);
      this.drawText(ctx, row.label, 28, ry + 7, { size: 10.5, color: '#451a03', bold: true });

      this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', 258, ry, 76, 23);
      this.drawText(ctx, row.gain, 296, ry + 7, { size: 9.5, color: '#15803d', bold: true, align: 'center' });
      this.addHit(`upg_stat_${row.key}`, 258, ry, 76, 23, () => {
        this.engine.upgradeBaseStat(row.key, row.cost);
      });
    }

    // 2. Hàng Trang Bị Đang Mặc (10 ô dùng ohanhtrangdangmac.jpg)
    const equipSlots = [
      { key: 'ao', label: 'Áo' },
      { key: 'quan', label: 'Quần' },
      { key: 'gang', label: 'Găng' },
      { key: 'giay', label: 'Giày' },
      { key: 'rada', label: 'Rađa' },
      { key: 'caitrang', label: 'C.Trang' },
      { key: 'vanbay', label: 'V.Bay' },
      { key: 'deolung', label: 'Đ.Lưng' },
      { key: 'pet', label: 'Pet' },
      { key: 'aura', label: 'Aura' }
    ];

    this.drawText(ctx, 'Trang bị đang mặc:', 22, 326, { size: 10.5, color: '#78350f', bold: true });
    for (let i = 0; i < equipSlots.length; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const ex = 22 + col * 62;
      const ey = 282 - row * 44;
      const slotInfo = equipSlots[i];
      const eqItem = p.equipped[slotInfo.key];
      const isSel = this.selectedEquipSlot === slotInfo.key;

      this.drawTex(
        ctx,
        isSel ? 'hud/giaodientrong/ohanhtrangdangmacclick.jpg' : 'hud/giaodientrong/ohanhtrangdangmac.jpg',
        ex,
        ey,
        54,
        40
      );

      if (eqItem) {
        const def = ITEM_CATALOG[eqItem.id];
        if (def) this.drawTex(ctx, def.icon, ex + 11, ey + 5, 32, 30);
        if (eqItem.stars > 0) {
          this.drawText(ctx, `${eqItem.stars}★`, ex + 4, ey + 5, { size: 8.5, color: '#0284c7', bold: true });
        }
      } else {
        this.drawText(ctx, slotInfo.label, ex + 27, ey + 15, {
          size: 8.5, color: '#854d0e', bold: true, align: 'center'
        });
      }

      this.addHit(`equip_slot_${slotInfo.key}`, ex, ey, 54, 40, () => {
        this.selectedBagIdx = -1;
        this.selectedEquipSlot = slotInfo.key;
        if (this.activePanel === 'CRYSTAL' && eqItem) {
          this.crystalEquipSlot = slotInfo.key;
        }
      });
    }

    // 3. Lưới Hành Trang 20 ô (5 cột x 4 hàng dùng ohanhtrang.jpg)
    this.drawText(ctx, `Túi hành trang (${p.bag.length}/20):`, 22, 224, {
      size: 10.5, color: '#78350f', bold: true
    });
    const chestOpen = this.activePanel === 'CHEST';
    this.drawTex(ctx, chestOpen ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png', 234, 219, 102, 21);
    this.drawText(ctx, `Rương Đồ (${p.chest.length})`, 285, 226, {
      size: 9.5, color: chestOpen ? '#14532d' : '#451a03', bold: true, align: 'center'
    });
    this.addHit('btn_toggle_chest', 234, 219, 102, 21, () => {
      if (this.activePanel === 'CHEST') {
        this.activePanel = null;
      } else {
        this.chestPage = 0;
        this.selectedChestIdx = -1;
        this.activePanel = 'CHEST';
      }
    });

    for (let idx = 0; idx < 20; idx++) {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const bx = 22 + col * 62;
      const by = 180 - row * 42;
      const item = p.bag[idx];
      const isSel = this.selectedBagIdx === idx;

      this.drawTex(
        ctx,
        isSel ? 'hud/giaodientrong/ohanhtrangclick.jpg' : 'hud/giaodientrong/ohanhtrang.jpg',
        bx,
        by,
        54,
        38
      );

      if (item) {
        const def = ITEM_CATALOG[item.id];
        if (def) {
          this.drawTex(ctx, def.icon, bx + 11, by + 4, 32, 30);
          if (item.qty && item.qty > 1) {
            this.drawText(ctx, `x${item.qty}`, bx + 50, by + 5, { size: 8.5, color: '#78350f', bold: true, align: 'right' });
          }
          if (item.stars > 0) {
            this.drawText(ctx, `${item.stars}★`, bx + 4, by + 5, { size: 8.5, color: '#0284c7', bold: true });
          }
        }
      }

      this.addHit(`bag_slot_${idx}`, bx, by, 54, 38, () => {
        if (!item) {
          this.selectedBagIdx = -1;
          return;
        }
        this.selectedEquipSlot = null;
        if (this.selectedBagIdx === idx && this.activePanel !== 'CHEST') {
          const clickedDef = ITEM_CATALOG[item.id];
          if (clickedDef?.slot === 'dragonball') {
            this.trySummonShenron(item, idx);
          } else if (clickedDef?.slot === 'super_dragonball' || clickedDef?.slot === 'black_dragonball') {
            this.trySummonSuperShenron(item, idx);
          } else if (clickedDef?.slot === 'namek_ball') {
            this.trySummonNamekShenron(item, idx);
          } else {
            this.engine.useOrEquipBagItem(idx);
            this.selectedBagIdx = -1;
          }
          return;
        }
        this.selectedBagIdx = idx;
      });
    }

    // 4. Thanh thao tác vật phẩm đang chọn ở cuối bảng Hành trang
    if (this.selectedBagIdx >= 0 && p.bag[this.selectedBagIdx]) {
      const bagItem = p.bag[this.selectedBagIdx];
      const def = ITEM_CATALOG[bagItem.id];
      if (def) {
        const showDetuCtBtn = def.slot === 'caitrang' && this.activePanel !== 'CHEST';
        this.fillRectGdx(ctx, 18, 16, 319, 36, '#cbb396', '#78350f', 1.5);
        this.drawText(ctx, def.name.slice(0, showDetuCtBtn ? 21 : 30), 26, 37, { size: 10, color: '#78350f', bold: true });
        const stParts = [];
        if (def.stats) {
          if (def.stats.atkPct) stParts.push(`+${def.stats.atkPct}% SĐ`);
          if (def.stats.hpPct) stParts.push(`+${def.stats.hpPct}% HP`);
          if (def.stats.kiPct) stParts.push(`+${def.stats.kiPct}% KI`);
          if (def.stats.attack) stParts.push(`+${formatNroNum(def.stats.attack)} SĐ`);
          if (def.stats.maxHp || def.stats.hp) stParts.push(`+${formatNroNum(def.stats.maxHp || def.stats.hp)} HP`);
          if (def.stats.maxKi || def.stats.ki) stParts.push(`+${formatNroNum(def.stats.maxKi || def.stats.ki)} KI`);
          if (def.stats.defense) stParts.push(`+${formatNroNum(def.stats.defense)} Giáp`);
          if (def.stats.crit) stParts.push(`+${def.stats.crit}% CM`);
          if (def.stats.tnsmPct) stParts.push(`+${def.stats.tnsmPct}% TN`);
          if (def.stats.speedPct) stParts.push(`+${def.stats.speedPct}% Tốc`);
        }
        const rawSub = stParts.length > 0 ? stParts.slice(0, showDetuCtBtn ? 2 : 3).join(' • ') : def.desc.slice(0, showDetuCtBtn ? 24 : 40);
        this.drawText(ctx, rawSub, 26, 22, { size: 8.5, color: stParts.length > 0 ? '#14532d' : '#292524', bold: stParts.length > 0 });

        if (showDetuCtBtn) {
          this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', 172, 20, 76, 28);
          this.drawText(ctx, 'Cho Đệ Tử', 210, 30, { size: 9, color: p.detu ? '#451a03' : '#78716c', bold: true, align: 'center' });
          this.addHit('btn_equip_detu_ct', 172, 20, 76, 28, () => {
            if (this.engine.equipDetuCaitrang(this.selectedBagIdx)) {
              this.selectedBagIdx = -1;
            }
          });
        }

        const isGear = ['ao', 'quan', 'gang', 'giay', 'rada', 'caitrang', 'vanbay', 'deolung', 'pet', 'aura'].includes(def.slot);
        const isEarthOneStar = def.id === 'nr_1s' || String(def.id) === '14';
        const isBlackOneStar = String(def.id) === '372';
        const actionLabel = def.slot === 'namek_ball'
          ? 'Gọi Porunga'
          : (def.slot === 'super_dragonball'
            ? 'Gọi Siêu Thần'
            : (def.slot === 'black_dragonball'
              ? (isBlackOneStar ? 'Gọi Sao Đen' : 'Dùng 1★ Đen')
              : (def.slot === 'dragonball'
                ? (isEarthOneStar ? 'Gọi Rồng' : 'Dùng 1★')
                : (this.activePanel === 'CHEST' ? 'Cất Rương' : (isGear ? 'Trang Bị' : 'Sử Dụng')))));

        this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', 252, 20, 80, 28);
        this.drawText(ctx, actionLabel, 292, 30, { size: 9.2, color: '#14532d', bold: true, align: 'center' });
        this.addHit('btn_use_bag_item', 252, 20, 80, 28, () => {
          if (this.activePanel === 'CHEST') {
            p.chest.push(bagItem);
            p.bag.splice(this.selectedBagIdx, 1);
            this.selectedBagIdx = -1;
            this.pushBanner(`Đã cất [${def.name}] vào Rương Đồ!`, '#15803d');
          } else if (def.slot === 'dragonball') {
            this.trySummonShenron(bagItem, this.selectedBagIdx);
          } else if (def.slot === 'super_dragonball' || def.slot === 'black_dragonball') {
            this.trySummonSuperShenron(bagItem, this.selectedBagIdx);
          } else if (def.slot === 'namek_ball') {
            this.trySummonNamekShenron(bagItem, this.selectedBagIdx);
          } else {
            this.engine.useOrEquipBagItem(this.selectedBagIdx);
            this.selectedBagIdx = -1;
          }
        });
      }
    } else if (this.selectedEquipSlot && p.equipped[this.selectedEquipSlot]) {
      const eqItem = p.equipped[this.selectedEquipSlot];
      const def = ITEM_CATALOG[eqItem.id];
      if (def) {
        this.fillRectGdx(ctx, 18, 16, 319, 36, '#cbb396', '#78350f', 1.5);
        this.drawText(ctx, `${def.name} (+${eqItem.stars || 0} Sao)`, 26, 36, { size: 10, color: '#78350f', bold: true });
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', 252, 20, 80, 28);
        this.drawText(ctx, 'Tháo Ra', 292, 30, { size: 9.5, color: '#451a03', bold: true, align: 'center' });
        this.addHit('btn_unequip_slot', 252, 20, 80, 28, () => {
          this.engine.unequipSlot(this.selectedEquipSlot);
          this.selectedEquipSlot = null;
        });
      }
    }
  }

  // --- TAB 2: KỸ NĂNG HÀNH TINH (MỞ KHÓA THEO SỨC MẠNH & TIỀM NĂNG TRÊN NỀN GIẤY DA) ---
  renderTabSkills(ctx) {
    const p = this.engine.player;
    const planetKey = PLANET_DEFS[p.planet]?.key || 'traidat';
    const skills = PLANET_SKILLS[planetKey] || PLANET_SKILLS.traidat;

    this.drawText(ctx, 'BÍ KÍP VÕ CÔNG HÀNH TINH', 177, 434, {
      size: 12, color: '#78350f', bold: true, align: 'center'
    });

    for (let i = 0; i < skills.length; i++) {
      const sk = skills[i];
      const col = i % 3;
      const row = Math.floor(i / 3);
      const sx = 22 + col * 105;
      const sy = 370 - row * 66;
      const isSel = this.selectedSkillIdx === i;
      const lvl = p.skillLevels?.[sk.id] || 0;
      const unlocked = lvl >= 1;

      this.drawTex(
        ctx,
        isSel ? 'hud/giaodientrong/oskillclick.png' : 'hud/giaodientrong/oskill.png',
        sx,
        sy,
        100,
        58
      );

      ctx.save();
      if (!unlocked) ctx.globalAlpha = 0.4;
      this.drawTex(ctx, sk.icon, sx + 8, sy + 14, 32, 32);
      ctx.restore();

      if (unlocked) {
        this.drawText(ctx, `Cấp ${lvl}`, sx + 48, sy + 34, { size: 9.5, color: '#15803d', bold: true });
        this.drawText(ctx, sk.name.slice(0, 11), sx + 8, sy + 6, { size: 8.5, color: '#451a03', bold: true });
      } else {
        this.drawText(ctx, 'Chưa học', sx + 46, sy + 33, { size: 8.5, color: '#78716c', bold: false });
        this.drawText(ctx, sk.name.slice(0, 11), sx + 8, sy + 6, { size: 8.5, color: '#78716c', bold: false });
      }

      this.addHit(`sel_skill_${i}`, sx, sy, 100, 58, () => {
        this.selectedSkillIdx = i;
      });
    }

    const selSkill = skills[this.selectedSkillIdx] || skills[0];
    if (!selSkill) return;

    const lvl = p.skillLevels?.[selSkill.id] || 0;
    this.fillRectGdx(ctx, 18, 18, 319, 180, '#cbb396', '#78350f', 1.5);

    if (lvl < 1) {
      const reqSm = selSkill.reqPower || 0;
      const learnCost = selSkill.learnCost || 1500;
      const enoughSm = p.power >= reqSm;
      const enoughTn = p.potential >= learnCost;

      this.drawText(ctx, `${selSkill.name} (Chưa mở khóa)`, 28, 178, { size: 11.5, color: '#991b1b', bold: true });
      this.drawWrappedText(ctx, selSkill.desc, 28, 158, 298, 15, { size: 9.8, color: '#292524', bold: false });
      this.drawText(
        ctx,
        `Yêu cầu Sức mạnh: ${formatNroNum(reqSm)}`,
        28,
        116,
        { size: 10, color: enoughSm ? '#15803d' : '#991b1b', bold: true }
      );
      this.drawText(
        ctx,
        `Tiềm năng cần học: ${formatNroNum(learnCost)} TN`,
        28,
        96,
        { size: 10, color: enoughTn ? '#b45309' : '#991b1b', bold: true }
      );

      this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', 52, 38, 250, 40);
      this.drawText(ctx, `LĨNH HỘI BÍ KÍP (${formatNroNum(learnCost)} TN)`, 177, 54, {
        size: 10.5, color: '#14532d', bold: true, align: 'center'
      });
      this.addHit('btn_learn_skill', 52, 38, 250, 40, () => {
        if (p.power < reqSm) {
          this.pushBanner(`Cần đạt ${formatNroNum(reqSm)} Sức mạnh mới có thể học [${selSkill.name}]!`, '#fca5a5');
          return;
        }
        if (p.potential < learnCost) {
          this.pushBanner(`Cần ${formatNroNum(learnCost)} Tiềm năng để lĩnh hội [${selSkill.name}]!`, '#fca5a5');
          return;
        }
        p.potential -= learnCost;
        this.engine.unlockSkill(this.selectedSkillIdx);
        sound.playSuperSaiyan();
        this.pushBanner(`Đã lĩnh hội thành công [${selSkill.name} Cấp 1] & tự gán vào thanh kỹ năng!`, '#15803d');
      });
      return;
    }

    // Kỹ năng đã mở khóa
    const maxLv = selSkill.maxPoint || 7;
    const upgCost = lvl * 2000;
    this.drawText(ctx, `${selSkill.name} (Cấp ${lvl}/${maxLv})`, 28, 178, { size: 11.5, color: '#78350f', bold: true });
    if (selSkill.damInfo) {
      this.drawText(ctx, selSkill.damInfo.slice(0, 44), 28, 160, { size: 9.5, color: '#15803d', bold: true });
    }
    this.drawWrappedText(ctx, selSkill.desc, 28, 144, 298, 14, { size: 9.2, color: '#292524', bold: false });
    this.drawText(ctx, `Hồi chiêu: ${selSkill.cd}s   |   Tiêu hao: ${selSkill.kiCost} KI`, 28, 114, {
      size: 9.8, color: '#0369a1', bold: true
    });

    this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', 28, 74, 165, 32);
    this.drawText(ctx, lvl >= maxLv ? `Đã Tối Đa (Lv.${maxLv})` : `Nâng Cấp (${formatNroNum(upgCost)} TN)`, 110.5, 86, {
      size: 9.5, color: '#14532d', bold: true, align: 'center'
    });
    this.addHit('btn_upg_skill', 28, 74, 165, 32, () => {
      if (lvl >= maxLv) {
        this.pushBanner(`Kỹ năng đã đạt cấp tối đa (Lv.${maxLv})!`, '#78350f');
        return;
      }
      if (p.potential < upgCost) {
        this.pushBanner(`Cần ${formatNroNum(upgCost)} Tiềm năng để nâng cấp!`, '#fca5a5');
        return;
      }
      p.potential -= upgCost;
      p.skillLevels[selSkill.id] = lvl + 1;
      sound.playHeal();
      this.pushBanner(`Đã nâng [${selSkill.name}] lên Cấp ${lvl + 1}/${maxLv}! (+15% Uy lực)`, '#15803d');
    });

    this.drawText(ctx, 'Gán vào phím tắt:', 28, 54, { size: 10, color: '#78350f', bold: true });
    for (let slot = 0; slot < 5; slot++) {
      const bx = 28 + slot * 58;
      const by = 22;
      this.drawTex(ctx, 'hud/giaodientrong/oskill.png', bx, by, 48, 28);
      this.drawText(ctx, `Phím ${slot + 1}`, bx + 24, by + 9, { size: 9, color: '#451a03', bold: true, align: 'center' });
      this.addHit(`assign_skill_slot_${slot}`, bx, by, 48, 28, () => {
        p.skillLoadout[slot] = this.selectedSkillIdx;
        this.pushBanner(`Đã gán [${selSkill.name}] vào phím số [${slot + 1}]!`, '#15803d');
      });
    }
  }

  // --- TAB 3: ĐỆ TỬ (AI SÁT CÁNH & HỢP THỂ PORATA) ---
  renderTabDeTu(ctx) {
    const p = this.engine.player;
    const detu = p.detu;

    this.drawText(ctx, 'ĐỆ TỬ ĐỒNG HÀNH', 177, 434, {
      size: 13.5, color: '#78350f', bold: true, align: 'center'
    });

    if (!detu) {
      this.drawTex(ctx, 'vatpham/vatphamgame/phu_tro/trung_de_tu.png', 145, 320, 64, 72);
      this.drawWrappedText(
        ctx,
        'Bạn chưa có Đệ Tử! Hãy nhận Quà Tân Thủ từ Admin Sơn (Nhà Gôhan) hoặc mua Quả Trứng Đệ Tử tại Chủ Tiệm Bảo (Làng Aru) để ấp nở Đệ Tử chiến đấu tự động!',
        28,
        290,
        298,
        19,
        { size: 11.5, color: '#292524', bold: false }
      );
      return;
    }

    const detuPlanet = PLANET_DEFS[detu.planet || 0] || PLANET_DEFS[0];
    this.fillRectGdx(ctx, 18, 224, 319, 192, '#cbb396', '#78350f', 1.5);
    this.drawTex(ctx, this.engine.getDetuAvatarPath(), 30, 338, 56, 62);

    this.drawText(ctx, `${detu.name} (${detuPlanet.name})`, 96, 390, { size: 12, color: '#78350f', bold: true });
    this.drawText(ctx, `Sức mạnh: ${formatNroNum(detu.power)}`, 96, 370, { size: 10.5, color: '#292524' });
    this.drawText(ctx, `HP: ${formatNroNum(detu.hp)} / ${formatNroNum(detu.maxHp)}`, 96, 350, { size: 10.5, color: '#b91c1c', bold: true });
    this.drawText(ctx, `Sức đánh: ${formatNroNum(detu.attack)}`, 96, 330, { size: 10.5, color: '#0369a1', bold: true });
    this.drawText(ctx, `Trạng thái: ${p.isFused ? 'ĐANG HỢP THỂ' : detu.modeLabel}`, 30, 304, {
      size: 11, color: '#15803d', bold: true
    });

    // Ô Cải Trang Đệ Tử
    const eqCt = detu.equipped?.caitrang;
    const ctDef = eqCt ? ITEM_CATALOG[eqCt.id] : null;
    this.fillRectGdx(ctx, 26, 232, 303, 56, '#bfa17c', '#78350f', 1);
    this.drawTex(ctx, 'hud/giaodientrong/ohanhtrang.jpg', 32, 239, 44, 42);
    if (ctDef) {
      this.drawTex(ctx, ctDef.icon, 38, 243, 32, 34);
      if (eqCt.stars > 0) {
        this.drawText(ctx, `${eqCt.stars}★`, 35, 242, { size: 8, color: '#0284c7', bold: true });
      }
      this.drawText(ctx, ctDef.name.slice(0, 22), 84, 267, { size: 10, color: '#78350f', bold: true });
      const ctStats = [];
      if (ctDef.stats?.atkPct) ctStats.push(`+${ctDef.stats.atkPct}% SĐ`);
      if (ctDef.stats?.hpPct) ctStats.push(`+${ctDef.stats.hpPct}% HP`);
      if (ctDef.stats?.crit) ctStats.push(`+${ctDef.stats.crit}% CM`);
      this.drawText(ctx, ctStats.join(' • ') || 'Cải Trang Đệ Tử', 84, 248, { size: 8.8, color: '#14532d', bold: true });

      this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', 252, 245, 70, 30);
      this.drawText(ctx, 'Tháo CT', 287, 256, { size: 9.5, color: '#451a03', bold: true, align: 'center' });
      this.addHit('btn_unequip_detu_ct', 252, 245, 70, 30, () => {
        this.engine.unequipDetuCaitrang();
      });
    } else {
      this.drawText(ctx, 'Cải Trang: Chưa mặc', 84, 267, { size: 10, color: '#451a03', bold: true });
      this.drawText(ctx, 'Chọn Cải Trang ở Hành Trang', 84, 248, { size: 8.5, color: '#292524' });
      this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', 252, 245, 70, 30);
      this.drawText(ctx, 'Mặc CT', 287, 256, { size: 9.5, color: '#14532d', bold: true, align: 'center' });
      this.addHit('btn_open_bag_for_detu_ct', 252, 245, 70, 30, () => {
        this.popupTab = 1;
        this.pushBanner('Chọn 1 Cải Trang trong Hành Trang rồi bấm [Cho Đệ Tử]!', '#fde047');
      });
    }

    const modes = [
      { key: 'attack', label: 'Tấn Công' },
      { key: 'protect', label: 'Bảo Vệ' },
      { key: 'follow', label: 'Đi Theo' },
      { key: 'home', label: 'Về Nhà' }
    ];
    for (let i = 0; i < modes.length; i++) {
      const m = modes[i];
      const mx = 20 + (i % 2) * 160;
      const my = 172 - Math.floor(i / 2) * 44;
      const active = detu.mode === m.key;
      this.drawTex(
        ctx,
        active ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png',
        mx,
        my,
        152,
        36
      );
      this.drawText(ctx, m.label, mx + 76, my + 13, { size: 11, color: active ? '#14532d' : '#451a03', bold: true, align: 'center' });
      this.addHit(`detu_mode_${m.key}`, mx, my, 152, 36, () => {
        detu.mode = m.key;
        detu.modeLabel = m.label;
        this.pushBanner(`Đệ tử chuyển sang chế độ: ${m.label}!`, '#15803d');
      });
    }

    // Nút Hợp Thể nhanh
    this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', 52, 52, 250, 44);
    this.drawText(ctx, p.isFused ? 'TÁCH HỢP THỂ' : 'HỢP THỂ PORATA', 177, 69, {
      size: 12.5, color: '#14532d', bold: true, align: 'center'
    });
    this.addHit('btn_toggle_fusion', 52, 52, 250, 44, () => {
      this.engine.toggleFusion(1);
    });
  }

  // --- TAB 4: CHỨC NĂNG HỆ THỐNG & CAPSULE (CHUẨN DRAGON BOY) ---
  renderTabFunctions(ctx) {
    const p = this.engine.player;

    if (this.functionSubView === 'capsule') {
      // Chế độ 2: Danh sách điểm bay Capsule 48 Map
      this.drawText(ctx, 'VIÊN CAPSULE BAY (DỊCH CHUYỂN)', 177, 434, {
        size: 11.5, color: '#78350f', bold: true, align: 'center'
      });

      // 5 Vùng đất
      const regionGroups = [
        { label: 'T.Đất', filter: (m) => m.region === 'Trái Đất' },
        { label: 'Karin/Thần', filter: (m) => m.region === 'Thần Giới & Karin' },
        { label: 'Mở Rộng', filter: (m) => m.region === 'Trái Đất Mở Rộng' },
        { label: 'NM / XD', filter: (m) => m.region === 'Hành Tinh Namếc' || m.region === 'Hành Tinh Xayda' },
        { label: 'VũTrụ/PB', filter: (m) => m.region === 'Vũ Trụ & Phó Bản' }
      ];

      for (let r = 0; r < regionGroups.length; r++) {
        const rx = 18 + r * 64;
        const ry = 400;
        const active = (this.capsuleRegionIdx || 0) === r;
        this.drawTex(
          ctx,
          active ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png',
          rx,
          ry,
          61,
          26
        );
        this.drawText(ctx, regionGroups[r].label, rx + 30.5, ry + 9, {
          size: 8.5, color: active ? '#14532d' : '#451a03', bold: true, align: 'center'
        });
        this.addHit(`cap_reg_${r}`, rx, ry, 61, 26, () => {
          this.capsuleRegionIdx = r;
        });
      }

      const curGroup = regionGroups[this.capsuleRegionIdx || 0] || regionGroups[0];
      const groupMaps = MAPS_CONFIG.filter(curGroup.filter).slice(0, 10);
      for (let i = 0; i < groupMaps.length; i++) {
        const m = groupMaps[i];
        const col = i % 2;
        const row = Math.floor(i / 2);
        const mx = 20 + col * 160;
        const my = 360 - row * 37;
        const isCur = this.engine.currentMapId === m.id;
        this.drawTex(
          ctx,
          isCur ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png',
          mx,
          my,
          152,
          32
        );
        const displayName = isCur ? `★ ${m.name}` : m.name;
        this.drawText(ctx, displayName, mx + 76, my + 11, {
          size: 9.2, color: isCur ? '#14532d' : '#451a03', bold: true, align: 'center'
        });
        this.addHit(`teleport_map_${m.id}`, mx, my, 152, 32, () => {
          if (this.engine.isCarryingNamekBall()) {
            this.pushBanner('Đang giữ Ngọc Rồng Namek! Bị khóa Capsule bay nhanh, phải đi bộ qua map!', '#fca5a5');
            return;
          }
          if (!isCur) {
            this.popupOpen = false;
            this.engine.changeMap(m.id, m.defaultSpawn.x, m.defaultSpawn.y);
          }
        });
      }

      // Nút quay lại Menu chức năng
      this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', 77, 30, 200, 36);
      this.drawText(ctx, '◀ Quay lại Menu Chức Năng', 177, 43, {
        size: 10.5, color: '#451a03', bold: true, align: 'center'
      });
      this.addHit('btn_back_to_func_menu', 77, 30, 200, 36, () => {
        this.functionSubView = 'main';
      });
      return;
    }

    // Chế độ 1: Menu Chức Năng chính (Gốc TeaMobi Dragon Boy)
    this.drawText(ctx, 'CÀI ĐẶT & CHỨC NĂNG HỆ THỐNG', 177, 434, {
      size: 12, color: '#78350f', bold: true, align: 'center'
    });

    // Đường kẻ phân cách
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(35, 610 - 424);
    ctx.lineTo(320, 610 - 424);
    ctx.stroke();

    const mainFuncBtns = [
      {
        label: 'Sơ Đồ Thế Giới',
        onClick: () => {
          this.popupOpen = false;
          this.activePanel = 'WORLD_MAP';
        }
      },
      {
        label: 'Viên Capsule Bay',
        onClick: () => {
          if (this.engine.isCarryingNamekBall()) {
            this.pushBanner('Đang giữ Ngọc Rồng Namek! Khóa Capsule bay nhanh, buộc phải đi bộ qua cổng map!', '#fca5a5');
            return;
          }
          this.functionSubView = 'capsule';
        }
      },
      {
        label: `Nút Ảo: ${this.showVirtualControls ? 'BẬT' : 'TẮT'}`,
        onClick: () => {
          this.showVirtualControls = !this.showVirtualControls;
          localStorage.setItem('nro_virtual_controls', String(this.showVirtualControls));
          this.pushBanner(
            `Nút điều hướng kéo thả: ${this.showVirtualControls ? 'BẬT' : 'TẮT'}!`,
            '#15803d'
          );
        }
      },
      {
        label: `Âm Thanh: ${sound.isMuted ? 'TẮT' : 'BẬT'}`,
        onClick: () => {
          sound.toggleMute();
        }
      },
      {
        label: 'Bảng Xếp Hạng',
        onClick: () => {
          this.popupOpen = false;
          this.openLeaderboard();
        }
      },
      {
        label: 'Rađa Ngọc Namek',
        onClick: () => {
          this.popupOpen = false;
          this.activePanel = 'NAMEK_RADAR';
          fetchNamekBalls().then((rows) => { if (rows) this.engine.namekBalls = rows; }).catch(() => {});
        }
      },
      {
        label: 'Từ Điển DataNRO',
        onClick: () => {
          this.popupOpen = false;
          this.wikiPage = 0;
          this.activePanel = 'DATANRO_WIKI';
        }
      },
      {
        label: 'Đổi Tài Khoản',
        onClick: () => {
          saveCharacterData(p);
          if (this.engine.onReturnToMenu) this.engine.onReturnToMenu();
        }
      },
      {
        label: `Rương Đồ (${p.chest.length})`,
        onClick: () => {
          this.popupTab = 1;
          this.chestPage = 0;
          this.selectedChestIdx = -1;
          this.activePanel = 'CHEST';
        }
      },
      {
        label: 'Mèo Hướng Dẫn',
        onClick: () => {
          this.popupOpen = false;
          this.engine.showStoryQuestGuide(true, 14);
        }
      }
    ];

    for (let i = 0; i < mainFuncBtns.length; i++) {
      const b = mainFuncBtns[i];
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 20 + col * 160;
      const by = 370 - row * 44;
      this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', bx, by, 152, 38);
      this.drawText(ctx, b.label, bx + 76, by + 13, {
        size: 11.5, color: '#451a03', bold: true, align: 'center'
      });
      this.addHit(`func_btn_${i}`, bx, by, 152, 38, b.onClick);
    }

    // Khung hướng dẫn phím & thông tin phiên bản ở dưới
    this.fillRectGdx(ctx, 18, 20, 319, 162, '#eadbc8', '#78350f', 1.5);
    this.drawText(ctx, 'THÔNG TIN BẢN QUYỀN & PHÍM TẮT', 177, 164, {
      size: 11, color: '#78350f', bold: true, align: 'center'
    });
    this.drawText(ctx, `• Máy chủ: ${this.engine.serverCfg?.name || 'Vũ trụ 1'} (Chuẩn TeaMobi)`, 28, 144, {
      size: 10.5, color: '#451a03', bold: false
    });
    this.drawText(ctx, '• Phiên bản: Dragon Boy v1.9.8 chuẩn DataNRO', 28, 128, {
      size: 10.5, color: '#451a03', bold: false
    });
    this.drawText(ctx, '• Phím [A, W, S, D] hoặc [Mũi tên]: Di chuyển', 28, 110, {
      size: 10.5, color: '#14532d', bold: false
    });
    this.drawText(ctx, '• Phím [Space] hoặc [J]: Tấn công thường', 28, 92, {
      size: 10.5, color: '#14532d', bold: false
    });
    this.drawText(ctx, '• Phím số [1] .. [5]: Xuất chiêu Kỹ năng', 28, 74, {
      size: 10.5, color: '#14532d', bold: false
    });
    this.drawText(ctx, '• Click vào NPC / Quái: Tự động khóa mục tiêu', 28, 56, {
      size: 10.5, color: '#14532d', bold: false
    });
    this.drawText(ctx, '• Chạm / Click vào người để mở menu Hành trang', 28, 38, {
      size: 10.5, color: '#14532d', bold: false
    });
  }

  // ==================== BẢNG ĐÔI BÊN PHẢI (SHOP THÀNH LÊ / RƯƠNG ĐỒ / PHA LÊ THẦY HIẾU) ====================
  renderRightDualPanel(ctx) {
    const p = this.engine.player;
    const ox = 355;

    this.drawTex(ctx, 'hud/giaodientrong/popupnhanvat.jpg', ox, 0, 355, 610);

    // Nút đóng bảng phải
    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', ox + 316, 572, 28, 28);
    this.addHit('btn_close_dual', ox + 310, 566, 38, 38, () => {
      this.activePanel = null;
    });

    if (this.activePanel === 'SHOP') {
      const shopCfg = this.shopNpcKey && NPC_SHOPS[this.shopNpcKey] ? NPC_SHOPS[this.shopNpcKey] : null;
      const tabs = shopCfg ? shopCfg.tabs : SHOP_TABS;
      if (this.shopTabIdx >= tabs.length) this.shopTabIdx = 0;
      const shopAvt = shopCfg?.avt || 'nhanvat/npc/datanro/bunma/avt.png';
      const shopTitle = shopCfg?.title || 'CỬA HÀNG ĐA HÀNH TINH DATANRO';
      const shopSub = shopCfg?.subtitle || 'Trang bị, Cải Trang, Bùa & Vật Phẩm Chuẩn DataNRO';

      this.drawTex(ctx, shopAvt, ox + 20, 518, 46, 50);
      this.drawText(ctx, shopTitle, ox + 78, 550, { size: 12, color: '#78350f', bold: true });
      this.drawText(ctx, shopSub, ox + 78, 530, { size: 10, color: '#451a03' });

      const tabW = Math.min(106, Math.floor(322 / Math.max(1, tabs.length)) - 6);
      for (let t = 0; t < tabs.length; t++) {
        const tx = ox + 16 + t * (tabW + 6);
        const active = this.shopTabIdx === t;
        this.drawTex(
          ctx,
          active ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png',
          tx,
          496,
          tabW,
          28
        );
        this.drawText(ctx, tabs[t].label, tx + tabW / 2, 506, {
          size: 10, color: active ? '#14532d' : '#451a03', bold: true, align: 'center'
        });
        this.addHit(`shop_tab_${t}`, tx, 496, tabW, 28, () => {
          this.shopTabIdx = t;
          this.shopPage = 0;
          this.selectedShopItemId = null;
        });
      }

      const tabItems = tabs[this.shopTabIdx]?.items || [];
      const pageSize = 10;
      const totalPages = Math.max(1, Math.ceil(tabItems.length / pageSize));
      const curPage = Math.max(0, Math.min(this.shopPage || 0, totalPages - 1));
      const pageItems = tabItems.slice(curPage * pageSize, curPage * pageSize + pageSize);

      for (let i = 0; i < pageItems.length; i++) {
        const itemId = pageItems[i];
        const def = ITEM_CATALOG[itemId];
        if (!def) continue;
        const col = i % 2;
        const row = Math.floor(i / 2);
        const ix = ox + 20 + col * 160;
        const iy = 430 - row * 54;

        const isSel = this.selectedShopItemId === itemId;
        this.fillRectGdx(
          ctx,
          ix,
          iy,
          154,
          48,
          isSel ? 'rgba(254,240,138,0.95)' : 'rgba(255,251,235,0.86)',
          isSel ? '#d97706' : '#92400e',
          1.5
        );
        this.drawTex(ctx, def.icon, ix + 6, iy + 8, 32, 32);
        this.drawText(ctx, def.name.slice(0, 15), ix + 42, iy + 30, {
          size: 9.5, color: '#7c2d12', stroke: null, strokeWidth: 0
        });
        const priceStr = def.gem > 0 ? `${def.gem} Ngọc` : `${formatNroNum(def.gold)} Vàng`;
        this.drawText(ctx, priceStr, ix + 42, iy + 12, {
          size: 9.5, color: def.gem > 0 ? '#0284c7' : '#b45309', stroke: null, strokeWidth: 0
        });

        this.addHit(`shop_item_${itemId}`, ix, iy, 154, 48, () => {
          this.selectedShopItemId = itemId;
        });
      }

      if (totalPages > 1) {
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', ox + 20, 146, 82, 28);
        this.drawText(ctx, '◄ Trước', ox + 61, 156, { size: 10, color: '#451a03', bold: true, align: 'center' });
        this.addHit('shop_prev_page', ox + 20, 146, 82, 28, () => {
          this.shopPage = (curPage - 1 + totalPages) % totalPages;
        });
        this.drawText(ctx, `Trang ${curPage + 1}/${totalPages}`, ox + 178, 156, { size: 10.5, color: '#78350f', bold: true, align: 'center' });
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', ox + 252, 146, 82, 28);
        this.drawText(ctx, 'Sau ►', ox + 293, 156, { size: 10, color: '#451a03', bold: true, align: 'center' });
        this.addHit('shop_next_page', ox + 252, 146, 82, 28, () => {
          this.shopPage = (curPage + 1) % totalPages;
        });
      }

      if (this.selectedShopItemId && ITEM_CATALOG[this.selectedShopItemId]) {
        const def = ITEM_CATALOG[this.selectedShopItemId];
        this.fillRectGdx(ctx, ox + 18, 18, 319, 64, '#cbb396', '#78350f', 1.5);
        this.drawText(ctx, def.name, ox + 28, 63, { size: 11, color: '#78350f', bold: true });
        this.drawText(ctx, def.desc.slice(0, 44), ox + 28, 45, { size: 9, color: '#292524', bold: false });

        this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', ox + 240, 26, 88, 36);
        this.drawText(ctx, 'MUA NGAY', ox + 284, 40, { size: 10.5, color: '#14532d', bold: true, align: 'center' });
        this.addHit('btn_buy_shop_item', ox + 240, 26, 88, 36, () => {
          this.buyItem(def);
        });
      }
    } else if (this.activePanel === 'CHEST') {
      this.drawTex(ctx, 'nhanvat/npc/ruong_do/avt_ruong.png', ox + 20, 520, 46, 46);
      this.drawText(ctx, `RƯƠNG ĐỒ (${p.chest.length} MÓN)`, ox + 78, 548, { size: 13.5, color: '#78350f', bold: true });
      this.drawText(ctx, 'Chọn vật phẩm để xem • Bấm 2 lần hoặc Lấy để rút', ox + 78, 528, { size: 10, color: '#451a03' });

      const chestPageSize = 25;
      const totalChestPages = Math.max(1, Math.ceil(p.chest.length / chestPageSize));
      const curChestPage = Math.min(this.chestPage || 0, totalChestPages - 1);
      this.chestPage = curChestPage;
      const startOffset = curChestPage * chestPageSize;

      const withdrawChestItem = (globalIdx) => {
        const chestItem = p.chest[globalIdx];
        if (!chestItem) return;
        const cDef = ITEM_CATALOG[chestItem.id];
        if (cDef?.stackable) {
          const existing = p.bag.find((b) => b && b.id === chestItem.id);
          if (existing) {
            existing.qty = (existing.qty || 1) + (chestItem.qty || 1);
            p.chest.splice(globalIdx, 1);
            this.selectedChestIdx = -1;
            this.pushBanner(`Đã lấy [${cDef.name}] vào Hành Trang!`, '#15803d');
            return;
          }
        }
        if (p.bag.length >= 20) {
          this.pushBanner('Túi Hành Trang đã đầy (20/20)!', '#fca5a5');
          return;
        }
        p.bag.push(chestItem);
        p.chest.splice(globalIdx, 1);
        this.selectedChestIdx = -1;
        this.pushBanner(`Đã lấy [${cDef?.name || chestItem.id}] từ Rương vào Hành Trang!`, '#15803d');
      };

      for (let slotIdx = 0; slotIdx < chestPageSize; slotIdx++) {
        const globalIdx = startOffset + slotIdx;
        const col = slotIdx % 5;
        const row = Math.floor(slotIdx / 5);
        const cx = ox + 24 + col * 62;
        const cy = 442 - row * 48;
        const item = p.chest[globalIdx];
        const isSel = this.selectedChestIdx === globalIdx && Boolean(item);
        this.drawTex(ctx, isSel ? 'hud/giaodientrong/ohanhtrangclick.jpg' : 'hud/giaodientrong/ohanhtrang.jpg', cx, cy, 54, 42);
        if (item && ITEM_CATALOG[item.id]) {
          this.drawTex(ctx, ITEM_CATALOG[item.id].icon, cx + 11, cy + 5, 32, 32);
          if (item.qty && item.qty > 1) {
            this.drawText(ctx, `x${item.qty}`, cx + 50, cy + 5, { size: 8.5, color: '#78350f', bold: true, align: 'right' });
          }
          if (item.stars > 0) {
            this.drawText(ctx, `${item.stars}★`, cx + 4, cy + 5, { size: 8.5, color: '#0284c7', bold: true });
          }
          this.addHit(`chest_take_${globalIdx}`, cx, cy, 54, 42, () => {
            if (this.selectedChestIdx === globalIdx) {
              withdrawChestItem(globalIdx);
            } else {
              this.selectedChestIdx = globalIdx;
            }
          });
        }
      }

      if (totalChestPages > 1) {
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', ox + 20, 146, 82, 28);
        this.drawText(ctx, '◄ Trước', ox + 61, 156, { size: 10, color: '#451a03', bold: true, align: 'center' });
        this.addHit('chest_prev_page', ox + 20, 146, 82, 28, () => {
          this.chestPage = (curChestPage - 1 + totalChestPages) % totalChestPages;
          this.selectedChestIdx = -1;
        });
        this.drawText(ctx, `Trang ${curChestPage + 1}/${totalChestPages}`, ox + 178, 156, { size: 10.5, color: '#78350f', bold: true, align: 'center' });
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', ox + 252, 146, 82, 28);
        this.drawText(ctx, 'Sau ►', ox + 293, 156, { size: 10, color: '#451a03', bold: true, align: 'center' });
        this.addHit('chest_next_page', ox + 252, 146, 82, 28, () => {
          this.chestPage = (curChestPage + 1) % totalChestPages;
          this.selectedChestIdx = -1;
        });
      }

      if (this.selectedChestIdx >= 0 && p.chest[this.selectedChestIdx]) {
        const selItem = p.chest[this.selectedChestIdx];
        const cDef = ITEM_CATALOG[selItem.id];
        if (cDef) {
          this.fillRectGdx(ctx, ox + 18, 18, 319, 64, '#cbb396', '#78350f', 1.5);
          const starTxt = selItem.stars > 0 ? ` (+${selItem.stars}★)` : '';
          this.drawText(ctx, `${cDef.name}${starTxt}`.slice(0, 32), ox + 28, 63, { size: 10.5, color: '#78350f', bold: true });
          this.drawText(ctx, (cDef.desc || '').slice(0, 42), ox + 28, 45, { size: 9, color: '#292524', bold: false });
          this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', ox + 240, 26, 88, 36);
          this.drawText(ctx, 'Lấy Ra Túi', ox + 284, 40, { size: 10, color: '#14532d', bold: true, align: 'center' });
          this.addHit('btn_chest_withdraw_sel', ox + 240, 26, 88, 36, () => {
            withdrawChestItem(this.selectedChestIdx);
          });
        }
      }
    } else if (this.activePanel === 'CRYSTAL') {
      this.drawTex(ctx, 'nhanvat/npc/datanro/ba_hat_mit/avt.png', ox + 20, 518, 46, 50);
      this.drawText(ctx, 'BÀ HẠT MÍT • PHA LÊ HÓA', ox + 78, 548, { size: 13, color: '#78350f', bold: true });
      this.drawText(ctx, 'Chọn Trang Bị đang mặc bên trái để nâng Sao', ox + 78, 528, { size: 10, color: '#451a03' });

      const slotKey = this.crystalEquipSlot || this.selectedEquipSlot || 'ao';
      const targetEq = p.equipped[slotKey];

      if (!targetEq || !ITEM_CATALOG[targetEq.id]) {
        this.drawWrappedText(
          ctx,
          'Hãy mặc một món Trang Bị (Áo, Quần, Găng, Giày, Rađa hoặc Cải Trang) và click vào ô Trang Bị Đang Mặc ở khung bên trái!',
          ox + 28,
          440,
          298,
          20,
          { size: 11.5, color: '#7c2d12', stroke: null, strokeWidth: 0 }
        );
      } else {
        const def = ITEM_CATALOG[targetEq.id];
        const sockets = targetEq.sockets || 0;
        const stars = targetEq.stars || 0;

        this.fillRectGdx(ctx, ox + 24, 290, 307, 175, '#cbb396', '#78350f', 1.5);
        this.drawTex(ctx, def.icon, ox + 154, 405, 48, 48);
        this.drawText(ctx, def.name, ox + 177, 386, { size: 12, color: '#78350f', bold: true, align: 'center' });

        // Vẽ 7 ngôi sao (saoxanh.png đã ép, saoden.png lỗ trống)
        for (let s = 0; s < 7; s++) {
          const sx = ox + 64 + s * 34;
          if (s < stars) {
            this.drawTex(ctx, 'hud/giaodientrong/saoxanh.png', sx, 348, 24, 24);
          } else if (s < sockets) {
            this.drawTex(ctx, 'hud/giaodientrong/saoden.png', sx, 348, 24, 24);
          } else {
            this.fillRectGdx(ctx, sx + 5, 353, 14, 14, 'rgba(255,255,255,0.15)', '#64748b', 1);
          }
        }

        this.drawText(ctx, `Số lỗ Pha Lê: ${sockets}/7   |   Đã ép: ${stars} Sao (+${stars * 8}% Chỉ số)`, ox + 177, 315, {
          size: 10.5, color: '#67e8f9', align: 'center'
        });

        // Nút 1: Đục lỗ Pha Lê Hóa (tốn Vàng)
        const socketCost = (sockets + 1) * 15000;
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', ox + 42, 210, 270, 44);
        this.drawText(ctx, `PHA LÊ HÓA ĐỤC LỖ (${formatNroNum(socketCost)} Vàng)`, ox + 177, 227, {
          size: 11, color: '#fef08a', align: 'center'
        });
        this.addHit('btn_drill_socket', ox + 42, 210, 270, 44, () => {
          if (sockets >= 7) {
            this.pushBanner('Trang bị đã đạt tối đa 7 lỗ Pha Lê!', '#fde047');
            return;
          }
          if (p.gold < socketCost) {
            this.pushBanner(`Cần ${formatNroNum(socketCost)} Vàng để Pha Lê Hóa!`, '#fca5a5');
            return;
          }
          p.gold -= socketCost;
          targetEq.sockets = sockets + 1;
          sound.playHeal();
          this.pushBanner(`Đục lỗ thành công! Trang bị hiện có ${targetEq.sockets} lỗ Sao Pha Lê!`, '#86efac');
        });

        // Nút 2: Ép Sao Pha Lê (dùng Đá Pha Lê hoặc 10 Ngọc Xanh)
        this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', ox + 42, 145, 270, 44);
        this.drawText(ctx, 'ÉP SAO CƯỜNG HÓA (1 Đá Pha Lê / 10 Ngọc)', ox + 177, 162, {
          size: 10.5, color: '#86efac', align: 'center'
        });
        this.addHit('btn_inlay_star', ox + 42, 145, 270, 44, () => {
          if ((targetEq.stars || 0) >= (targetEq.sockets || 0)) {
            this.pushBanner('Hãy bấm [Pha Lê Hóa Đục Lỗ] trước khi ép thêm Sao!', '#fca5a5');
            return;
          }
          const crystalIdx = p.bag.findIndex((it) => it && ITEM_CATALOG[it.id]?.slot === 'crystal');
          if (crystalIdx >= 0) {
            p.bag.splice(crystalIdx, 1);
          } else if (p.gem >= 10) {
            p.gem -= 10;
          } else {
            this.pushBanner('Cần 1 Đá Pha Lê trong túi hoặc 10 Ngọc Xanh!', '#fca5a5');
            return;
          }
          targetEq.stars = (targetEq.stars || 0) + 1;
          this.engine.recalcStats();
          sound.playSuperSaiyan();
          this.pushBanner(`Ép Sao thành công! [${def.name}] đạt ${targetEq.stars} Sao Pha Lê!`, '#fde047');
        });
      }
    }
  }

  buyItem(def) {
    const p = this.engine.player;
    if (p.bag.length >= 20) {
      this.pushBanner('Hành trang đã đầy (20/20)! Hãy cất bớt vào Rương Đồ!', '#fca5a5');
      return;
    }
    if (def.gem > 0) {
      if (p.gem < def.gem) {
        this.pushBanner(`Không đủ Ngọc Xanh! Cần ${def.gem} Ngọc.`, '#fca5a5');
        return;
      }
      p.gem -= def.gem;
    } else {
      if (p.gold < def.gold) {
        this.pushBanner(`Không đủ Vàng! Cần ${formatNroNum(def.gold)} Vàng.`, '#fca5a5');
        return;
      }
      p.gold -= def.gold;
    }
    this.engine.addItemToBag(def.id);
    sound.playCoin();
    this.pushBanner(`Mua thành công [${def.name}]! Mở Hành Trang để sử dụng!`, '#86efac');
  }

  // ==================== VÒNG QUAY MAY MẮN HẢI ĐĂNG (/assets/gacha/) ====================
  renderGachaModal(ctx) {
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.68)', null);

    const mw = 480;
    const mh = 430;
    const mx = (this.vw - mw) / 2;
    const my = (this.vh - mh) / 2;

    this.drawTex(ctx, 'hud/giaodientrong/popupnhanvat.jpg', mx, my, mw, mh);
    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', mx + mw - 38, my + mh - 38, 28, 28);
    this.addHit('close_gacha', mx + mw - 44, my + mh - 44, 38, 38, () => {
      if (!this.gachaSpinning) this.activePanel = null;
    });

    this.drawText(ctx, 'VÒNG QUAY THƯỢNG ĐẾ HẢI ĐĂNG', mx + mw / 2, my + mh - 34, {
      size: 14, color: '#fde047', align: 'center'
    });

    // Vẽ Vòng quay thật từ /assets/gacha/1/vongquay (1..17).png
    this.drawTex(ctx, `gacha/1/vongquay (${this.gachaFrame}).png`, mx + 125, my + 125, 230, 210);

    // Các icon giải thưởng nổi bật xung quanh
    this.drawTex(ctx, 'gacha/caitrang.png', mx + 42, my + 265, 52, 52);
    this.drawTex(ctx, 'gacha/ngocrong.png', mx + 42, my + 175, 52, 52);
    this.drawTex(ctx, 'gacha/deolung.png', mx + mw - 94, my + 265, 52, 52);
    this.drawTex(ctx, 'gacha/aura.png', mx + mw - 94, my + 175, 52, 52);

    if (this.gachaResult) {
      this.fillRectGdx(ctx, mx + 95, my + 82, mw - 190, 44, 'rgba(20,83,45,0.95)', '#facc15', 2);
      this.drawTex(ctx, this.gachaResult.icon, mx + 106, my + 88, 32, 32);
      this.drawText(ctx, `Trúng: ${this.gachaResult.name}`, mx + 148, my + 100, {
        size: 11.5, color: '#fde047'
      });
    }

    this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', mx + 135, my + 26, 210, 44);
    this.drawText(
      ctx,
      this.gachaSpinning ? 'ĐANG QUAY...' : 'QUAY NGAY (1 Vé / 10 Ngọc)',
      mx + mw / 2,
      my + 43,
      { size: 11.5, color: '#14532d', bold: true, align: 'center' }
    );
    this.addHit('btn_spin_gacha', mx + 135, my + 26, 210, 44, () => {
      this.startGachaSpin();
    });
  }

  // ==================== BẢNG XẾP HẠNG SUPABASE CLOUD ====================
  renderLeaderboardModal(ctx) {
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.68)', null);
    const mw = 520;
    const mh = 450;
    const mx = (this.vw - mw) / 2;
    const my = (this.vh - mh) / 2;

    this.drawTex(ctx, 'hud/giaodientrong/popupnhanvat.jpg', mx, my, mw, mh);
    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', mx + mw - 38, my + mh - 38, 28, 28);
    this.addHit('close_lb', mx + mw - 44, my + mh - 44, 38, 38, () => {
      this.activePanel = null;
    });

    this.drawText(ctx, 'BẢNG XẾP HẠNG CAO THỦ SERVER', mx + mw / 2, my + mh - 34, {
      size: 14, color: '#fde047', align: 'center'
    });

    if (this.leaderboardLoading) {
      this.drawText(ctx, 'Đang tải dữ liệu từ Supabase Cloud...', mx + mw / 2, my + 220, {
        size: 12.5, color: '#7c2d12', stroke: null, strokeWidth: 0, align: 'center'
      });
      return;
    }

    for (let i = 0; i < Math.min(8, this.leaderboardRows.length); i++) {
      const r = this.leaderboardRows[i];
      const ry = my + mh - 118 - i * 42;
      const pName = PLANET_DEFS[r.planet]?.name || 'Trái Đất';
      this.fillRectGdx(
        ctx,
        mx + 28,
        ry,
        mw - 56,
        36,
        i === 0 ? 'rgba(254,240,138,0.95)' : 'rgba(255,251,235,0.88)',
        i < 3 ? '#d97706' : '#92400e',
        1.5
      );
      this.drawText(ctx, `#${i + 1}  ${r.name} (${pName})`, mx + 40, ry + 13, {
        size: 11.5, color: i === 0 ? '#b45309' : '#1e293b', stroke: null, strokeWidth: 0
      });
      this.drawText(ctx, `SM: ${formatNroNum(r.power)}`, mx + mw - 42, ry + 13, {
        size: 11.5, color: '#15803d', stroke: null, strokeWidth: 0, align: 'right'
      });
    }
  }

  // ==================== HỘP THOẠI NPC CHUẨN NPC_KHUNG_CHUNG ====================
  renderNpcDialog(ctx) {
    const dlg = this.npcDialog;
    if (!dlg) return;

    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.42)', null);

    // Khung trắng viền đen 2px chuẩn Dragon Boy (rộng 640, cao 135, phía trên hàng nút nutvuong)
    const boxW = Math.min(660, this.vw - 40);
    const boxH = 132;
    const boxX = (this.vw - boxW) / 2;
    const boxY = 128;

    this.fillRectGdx(ctx, boxX, boxY, boxW, boxH, '#ffffff', '#000000', 3);
    this.fillRectGdx(ctx, boxX + 4, boxY + 4, boxW - 8, boxH - 8, '#fffbeb', '#d97706', 1.5);

    // Avatar NPC nhấp nhô bên trái khung thoại
    const bob = Math.sin(performance.now() * 0.006) * 3;
    if (dlg.avt) {
      this.drawTex(ctx, dlg.avt, boxX + 20, boxY + boxH - 36 + bob, 64, 72);
    }

    // Tên NPC
    this.drawText(ctx, dlg.npc.name, boxX + 98, boxY + boxH - 22, {
      size: 13.5, color: '#b45309', stroke: null, strokeWidth: 0
    });

    // Nội dung lời thoại (hỗ trợ xuống dòng \n)
    const lines = String(dlg.text || '').split('\n');
    let curY = boxY + boxH - 46;
    for (let i = 0; i < lines.length; i++) {
      curY = this.drawWrappedText(ctx, lines[i], boxX + 98, curY, boxW - 118, 20, {
        size: 12, color: '#111827', stroke: null, strokeWidth: 0, bold: false
      });
    }

    // Hàng nút vuông chuẩn nutvuong.png ở đáy màn hình (tự động co giãn nếu có 6-7 điểm đến Tàu Vũ Trụ)
    const btns = dlg.buttons || [];
    const btnW = btns.length > 5 ? 114 : 124;
    const btnH = btns.length > 5 ? 90 : 96;
    const gap = btns.length > 5 ? 10 : 18;
    const totalW = btns.length * btnW + Math.max(0, btns.length - 1) * gap;
    const startX = (this.vw - totalW) / 2;

    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      const bx = startX + i * (btnW + gap);
      const by = 16;
      this.drawTex(ctx, 'hud/giaodientrong/nutvuong.png', bx, by, btnW, btnH);
      this.drawWrappedText(ctx, b.label, bx + btnW / 2, by + (btns.length > 5 ? 52 : 56), btnW - 18, 15, {
        size: btns.length > 5 ? 10.5 : 11.5, color: '#532905', stroke: '#fef3c7', strokeWidth: 2, align: 'center'
      });
      this.addHit(`npc_btn_${i}`, bx, by, btnW, btnH, b.action);
    }
  }

  // ==================== SƠ ĐỒ THẾ GIỚI 2 TRỤC LIÊN THÔNG CHUẨN NGỌC RỒNG ONLINE ====================
  renderWorldMapModal(ctx) {
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.72)', null);
    const mw = Math.min(860, this.vw - 40);
    const mh = Math.min(510, this.vh - 40);
    const mx = (this.vw - mw) / 2;
    const my = (this.vh - mh) / 2;

    this.fillRectGdx(ctx, mx, my, mw, mh, '#0f172a', '#f59e0b', 3);
    this.fillRectGdx(ctx, mx + 6, my + 6, mw - 12, mh - 12, 'rgba(15, 23, 42, 0.96)', '#38bdf8', 1.5);

    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', mx + mw - 42, my + mh - 42, 30, 30);
    this.addHit('close_world_map', mx + mw - 48, my + mh - 48, 42, 42, () => {
      this.activePanel = null;
    });

    const curMap = MAPS_CONFIG[this.engine.currentMapId] || MAPS_CONFIG[0];
    this.drawText(ctx, 'SƠ ĐỒ KẾT NỐI THẾ GIỚI NGỌC RỒNG ONLINE (48 MAP THỰC CHIẾN)', mx + mw / 2, my + mh - 32, {
      size: 13.5, color: '#fde047', align: 'center'
    });
    this.drawText(ctx, `Vị trí hiện tại: [${curMap.name}] (${curMap.region})`, mx + mw / 2, my + mh - 54, {
      size: 11.5, color: '#86efac', align: 'center'
    });

    for (let i = 0; i < WORLD_TOPOLOGY_LINES.length; i++) {
      const ly = my + mh - 86 - i * 24;
      this.drawText(ctx, WORLD_TOPOLOGY_LINES[i], mx + 24, ly, {
        size: 10.5,
        color: i % 3 === 0 ? '#e0f2fe' : '#f8fafc',
        font: 'monospace',
        bold: true
      });
    }
  }

  // ==================== TỪ ĐIỂN GỐC ElectroHeavenVN/DataNRO (187 MAP • 97 QUÁI • 25 SERVER) ====================
  renderDataNroWikiModal(ctx) {
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.75)', null);
    const mw = Math.min(840, this.vw - 40);
    const mh = Math.min(510, this.vh - 40);
    const mx = (this.vw - mw) / 2;
    const my = (this.vh - mh) / 2;

    this.fillRectGdx(ctx, mx, my, mw, mh, '#0f172a', '#f59e0b', 3);
    this.fillRectGdx(ctx, mx + 6, my + 6, mw - 12, mh - 12, 'rgba(15, 23, 42, 0.96)', '#38bdf8', 1.5);

    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', mx + mw - 42, my + mh - 42, 30, 30);
    this.addHit('close_datanro_wiki', mx + mw - 48, my + mh - 48, 42, 42, () => {
      this.activePanel = null;
    });

    this.drawText(ctx, 'TỪ ĐIỂN DỮ LIỆU GỐC ElectroHeavenVN/DataNRO', mx + mw / 2, my + mh - 30, {
      size: 14, color: '#fde047', align: 'center'
    });

    const wTabs = [
      `187 Map TeaMobi`,
      `97 Quái DataNRO`,
      `83 NPC DataNRO`,
      `2.112 Vật Phẩm`
    ];
    for (let t = 0; t < wTabs.length; t++) {
      const tx = mx + 24 + t * 198;
      const ty = my + mh - 74;
      const act = (this.wikiTab || 0) === t;
      this.drawTex(
        ctx,
        act ? 'hud/giaodientrong/nutchucnangclick.png' : 'hud/giaodientrong/nutchucnang.png',
        tx,
        ty,
        190,
        30
      );
      this.drawText(ctx, wTabs[t], tx + 95, ty + 10, {
        size: 10, color: act ? '#fef08a' : '#ffffff', align: 'center'
      });
      this.addHit(`wiki_tab_${t}`, tx, ty, 190, 30, () => {
        this.wikiTab = t;
        this.wikiPage = 0;
      });
    }

    const wikiItemsList = this.wikiTab === 3 ? (this._wikiItemsCache || (this._wikiItemsCache = Object.values(TORI_ITEM_CATALOG))) : null;
    const list = this.wikiTab === 1
      ? DATANRO_MOBS_CATALOG
      : (this.wikiTab === 2 ? DATANRO_NPCS_CATALOG : (this.wikiTab === 3 ? wikiItemsList : DATANRO_MAPS_CATALOG));
    const pageSize = 24;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    const curPage = Math.min(totalPages - 1, Math.max(0, this.wikiPage || 0));
    const slice = list.slice(curPage * pageSize, (curPage + 1) * pageSize);

    for (let i = 0; i < slice.length; i++) {
      const item = slice[i];
      const col = i % 3;
      const row = Math.floor(i / 3);
      const ix = mx + 24 + col * 268;
      const iy = my + mh - 126 - row * 42;
      this.fillRectGdx(ctx, ix, iy, 256, 36, 'rgba(30, 41, 59, 0.9)', '#334155', 1);

      if (this.wikiTab === 1) {
        this.drawText(ctx, `#${item.id} ${item.name}`, ix + 8, iy + 21, { size: 9.8, color: '#fde047' });
        this.drawText(ctx, `HP gốc: ${formatNroNum(item.hp)} | Tốc: ${item.speed}`, ix + 8, iy + 7, { size: 8.8, color: '#86efac' });
      } else if (this.wikiTab === 2) {
        this.drawText(ctx, `#${item.id} ${item.name}`, ix + 8, iy + 21, { size: 9.8, color: '#fde047' });
        this.drawText(ctx, `Part H:${item.headId} B:${item.bodyId} L:${item.legId}`, ix + 8, iy + 7, { size: 8.8, color: '#67e8f9' });
      } else if (this.wikiTab === 3) {
        this.drawTex(ctx, item.icon, ix + 4, iy + 4, 28, 28);
        this.drawText(ctx, `#${item.id} ${item.name.slice(0, 22)}`, ix + 36, iy + 21, { size: 9.2, color: '#fde047' });
        const sub = item.gem > 0 ? `${item.gem} Ngọc` : (item.gold > 0 ? `${formatNroNum(item.gold)} Vàng` : `Lv.${item.level || 1}`);
        this.drawText(ctx, sub, ix + 36, iy + 7, { size: 8.5, color: '#86efac' });
      } else {
        this.drawText(ctx, `[Map #${item.id}] ${item.name}`, ix + 10, iy + 14, { size: 10, color: '#f8fafc' });
      }
    }

    // Phân trang
    this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', mx + 220, my + 16, 120, 32);
    this.drawText(ctx, '◄ Trang Trước', mx + 280, my + 28, { size: 10, color: '#fef08a', align: 'center' });
    this.addHit('wiki_prev', mx + 220, my + 16, 120, 32, () => {
      this.wikiPage = (curPage - 1 + totalPages) % totalPages;
    });

    this.drawText(ctx, `Trang ${curPage + 1} / ${totalPages}`, mx + mw / 2, my + 28, {
      size: 11, color: '#ffffff', align: 'center'
    });

    this.drawTex(ctx, 'hud/giaodientrong/nutchucnang.png', mx + mw - 340, my + 16, 120, 32);
    this.drawText(ctx, 'Trang Sau ►', mx + mw - 280, my + 28, { size: 10, color: '#fef08a', align: 'center' });
    this.addHit('wiki_next', mx + mw - 340, my + 16, 120, 32, () => {
      this.wikiPage = (curPage + 1) % totalPages;
    });
  }

  // ==================== KHUNG CHAT & NHẬP GIFTCODE (khungchat.png) ====================
  renderChatBox(ctx) {
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.45)', null);
    const cw = Math.min(528, this.vw - 40);
    const ch = 152;
    const cx = (this.vw - cw) / 2;
    const cy = 220;

    this.drawTex(ctx, 'hud/giaodienngoai/chung/khungchat.png', cx, cy, cw, ch);
    this.drawText(
      ctx,
      this.chatMode === 'GIFTCODE'
        ? 'NHẬP MÃ GIFTCODE (VD: TANTHU, NROWEB, DRAGONBOY, NGOCRONG)'
        : 'TRÒ CHUYỆN KÊNH THẾ GIỚI (Cũng có thể gõ trực tiếp Giftcode)',
      cx + cw / 2,
      cy + ch - 32,
      { size: 11.5, color: '#532905', stroke: null, strokeWidth: 0, align: 'center' }
    );

    this.fillRectGdx(ctx, cx + 36, cy + 68, cw - 72, 36, '#ffffff', '#78350f', 2);
    const cursor = Math.floor(performance.now() / 450) % 2 === 0 ? '|' : '';
    this.drawText(ctx, `${this.chatInputText}${cursor}`, cx + 48, cy + 81, {
      size: 13, color: '#111827', stroke: null, strokeWidth: 0
    });

    // Nút Gửi & Đóng
    this.drawTex(ctx, 'hud/giaodienngoai/chung/nutdangnhap2.png', cx + 120, cy + 14, 128, 42);
    this.drawText(ctx, 'Xác Nhận', cx + 184, cy + 30, {
      size: 12, color: '#532905', stroke: null, strokeWidth: 0, align: 'center'
    });
    this.addHit('chat_submit', cx + 120, cy + 14, 128, 42, () => {
      this.submitChatOrGiftcode(this.chatInputText);
    });

    this.drawTex(ctx, 'hud/giaodienngoai/chung/nutdangnhap2.png', cx + 280, cy + 14, 128, 42);
    this.drawText(ctx, 'Đóng', cx + 344, cy + 30, {
      size: 12, color: '#532905', stroke: null, strokeWidth: 0, align: 'center'
    });
    this.addHit('chat_cancel', cx + 280, cy + 14, 128, 42, () => {
      this.chatOpen = false;
      if (this.engine.onTextInputToggle) this.engine.onTextInputToggle(false, '');
    });
  }

  // ==================== RAĐA DÒ NGỌC RỒNG NAMEK ====================
  renderNamekRadarModal(ctx) {
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, 'rgba(0,0,0,0.68)', null);
    const mw = Math.min(720, this.vw - 40);
    const mh = 430;
    const mx = (this.vw - mw) / 2;
    const my = 92;

    this.fillRectGdx(ctx, mx, my, mw, mh, '#0f172a', '#22c55e', 3);
    this.fillRectGdx(ctx, mx + 6, my + 6, mw - 12, mh - 12, '#022c22', '#15803d', 1.5);
    this.drawText(ctx, 'RAĐA DÒ 7 VIÊN NGỌC RỒNG NAMEK (PORUNGA)', mx + mw / 2, my + mh - 32, {
      size: 13.5, color: '#86efac', align: 'center'
    });
    this.drawText(ctx, 'Thu thập đủ 7 viên mang về Làng Mori để triệu hồi Rồng Thần Namek!', mx + mw / 2, my + mh - 50, {
      size: 10, color: '#bbf7d0', align: 'center'
    });

    this.drawTex(ctx, 'hud/giaodientrong/nutX.png', mx + mw - 38, my + mh - 38, 28, 28);
    this.addHit('radar_close', mx + mw - 42, my + mh - 42, 38, 38, () => {
      this.activePanel = null;
    });

    const balls = Array.isArray(this.engine.namekBalls) ? this.engine.namekBalls : [];
    const p = this.engine.player;
    for (let i = 0; i < 7; i++) {
      const b = balls.find((x) => x.ball_star === i + 1) || { ball_star: i + 1, map_id: 20, pos_x: 420, holder_name: null };
      const ry = my + mh - 102 - i * 44;
      const mName = MAPS_CONFIG[b.map_id]?.name || `Map #${b.map_id}`;
      const isMine = b.holder_name && b.holder_name === p.name;
      const isHere = !b.holder_name && b.map_id === this.engine.currentMapId;

      this.fillRectGdx(ctx, mx + 22, ry, mw - 44, 38, isMine ? 'rgba(21,128,61,0.45)' : 'rgba(15,23,42,0.85)', isHere ? '#facc15' : '#166534', 1.5);
      this.drawTex(ctx, `vatpham/vatphamgame/ngocrong/${2280 + i}.png`, mx + 30, ry + 5, 28, 28);
      this.drawText(ctx, `Viên ${i + 1}★ Namek`, mx + 68, ry + 14, { size: 11, color: '#fde047' });

      if (b.holder_name) {
        this.drawText(
          ctx,
          isMine ? '✔ Bạn đang mang trên người!' : `🚩 Đang giữ bởi: ${b.holder_name}`,
          mx + 220,
          ry + 14,
          { size: 10.5, color: isMine ? '#4ade80' : '#fca5a5' }
        );
      } else {
        const dist = isHere ? Math.round(Math.abs((b.pos_x || 420) - p.x) / 12) : null;
        const statusStr = isHere
          ? `★ Đang ở map này! Cách ${dist}m (${(b.pos_x || 420) >= p.x ? 'Phải ►' : '◄ Trái'})`
          : `Vị trí: ${mName}`;
        this.drawText(ctx, statusStr, mx + 220, ry + 14, { size: 10.5, color: isHere ? '#fde047' : '#e2e8f0' });
      }
    }

    this.drawTex(ctx, 'hud/giaodientrong/nutchucnangclick.png', mx + mw / 2 - 76, my + 12, 152, 32);
    this.drawText(ctx, 'Quét Lại Rađa', mx + mw / 2, my + 23, { size: 10.5, color: '#14532d', align: 'center' });
    this.addHit('radar_refresh', mx + mw / 2 - 76, my + 12, 152, 32, () => {
      fetchNamekBalls().then((rows) => {
        if (rows) this.engine.namekBalls = rows;
        this.pushBanner('Đã làm mới tọa độ 7 viên Ngọc Rồng Namek!', '#86efac');
      });
    });
  }

  // ==================== RỒNG THẦN 9 KHÚC HUYỀN THOẠI CHUẨN HUDRongThan.java ====================
  renderShenron(ctx, isSummoner = true) {
    const isNamek = this.shenronType === 'namek';
    const isSuper = this.shenronType === 'super';
    const dragonLabel = isNamek
      ? 'Rồng Thần Namek (Porunga)'
      : (isSuper ? 'Rồng Thần Siêu Cấp' : 'Rồng Thần Trái Đất');
    // Bầu trời tối đen sầm sấm chớp toàn khu vực (kết hợp với nền trời #000 từ renderParallaxBackground)
    this.fillRectGdx(ctx, 0, 0, this.vw, this.vh, isSummoner ? 'rgba(0, 0, 0, 0.78)' : 'rgba(0, 0, 0, 0.48)', null);

    const t = this.shenronTimer;
    if (isSuper) {
      ctx.save();
      const grad = ctx.createRadialGradient(this.vw / 2, this.vh - 340, 20, this.vw / 2, this.vh - 340, 240);
      grad.addColorStop(0, 'rgba(250, 204, 21, 0.34)');
      grad.addColorStop(0.55, 'rgba(168, 85, 247, 0.20)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.vw, this.vh);
      ctx.restore();
    }
    const lightningIdx = (Math.floor(t * 10) % 5) + 1;
    this.drawTex(ctx, `hieuung/hieuunggame/rong_than/set_${lightningIdx}.png`, 130, 250, 210, 320);
    this.drawTex(ctx, `hieuung/hieuunggame/rong_than/set_${((lightningIdx + 2) % 5) + 1}.png`, this.vw - 330, 240, 210, 330);

    // Ghép 9 khúc Rồng Thần theo ĐÚNG công thức toạ độ pixel của HUDRongThan.java (Trái Đất: r1..9, Namek: rd1..9)
    const pref = isNamek ? 'rd' : 'r';
    const rImgs = [];
    for (let i = 1; i <= 9; i++) {
      rImgs.push(assets.tex(`hieuung/hieuunggame/rong_than/${pref}${i}.png`));
    }
    const luaIdx = (Math.floor(t * 8) % 2) + 1;
    const luaPath = isNamek
      ? `hieuung/hieuunggame/rong_than/lua_den_${luaIdx}.png`
      : `hieuung/hieuunggame/rong_than/lua_${luaIdx}.png`;
    const luaImg = assets.tex(luaPath);

    if (rImgs.every(Boolean)) {
      const s = isSummoner ? 1.45 : 1.15;
      const k = s / 2;
      const daoDong = Math.sin(t * 3.2) * 2.5;
      const w = rImgs.map((im) => im.naturalWidth * s);
      const h = rImgs.map((im) => im.naturalHeight * s);

      const baseX = this.vw / 2 + 18;
      const baseY = isSummoner ? 210 : 250;

      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}8.png`, baseX, baseY, w[7], h[7]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}7.png`, baseX - 75 * k, baseY + h[7] - 10 * k + daoDong, w[6], h[6]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}6.png`, baseX - 78 * k, baseY + h[7] + h[6] - 18 * k, w[5], h[5]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}9.png`, baseX - 5 * k, baseY + h[7] + h[6] - 18 * k + daoDong * 1.1, w[8], h[8]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}3.png`, baseX - 78 * k, baseY + h[7] + h[6] + h[5] - 26 * k, w[2], h[2]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}4.png`, baseX + 25 * k, baseY + h[7] + h[6] + h[5] + h[2] - 26 * k, w[3], h[3]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}2.png`, baseX - 147 * k, baseY + h[7] + h[6] + h[5] - 20 * k + daoDong * 0.8, w[1], h[1]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}1.png`, baseX - 75 * k, baseY + h[7] + h[6] + h[5] + h[2] - 50 * k + daoDong * 1.2, w[0], h[0]);
      this.drawTex(ctx, `hieuung/hieuunggame/rong_than/${pref}5.png`, baseX - 5 * k, baseY + h[7] + h[6] - 10 * k + daoDong * 0.7, w[4], h[4]);

      if (luaImg) {
        this.drawTex(ctx, luaPath, baseX - 8 * k, baseY - 6, luaImg.naturalWidth * s, luaImg.naturalHeight * s);
      }
    } else {
      // Vòng sáng triệu hồi dự phòng trong lúc tải 9 khúc Rồng Thần từ CDN
      ctx.save();
      const orbY = this.vh - 340;
      const g = ctx.createRadialGradient(this.vw / 2, orbY, 8, this.vw / 2, orbY, 95);
      g.addColorStop(0, isNamek ? 'rgba(74, 222, 128, 0.85)' : 'rgba(250, 204, 21, 0.85)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(this.vw / 2, orbY, 95, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const remSec = this.shenronState?.expires_at
      ? Math.max(0, Math.ceil((Date.parse(this.shenronState.expires_at) - Date.now()) / 1000))
      : 300;
    const remStr = formatCountdownSec(remSec);
    const summonMapName = MAPS_CONFIG[this.shenronState?.map_id ?? this.engine.currentMapId]?.name || 'Làng Aru';
    const summonZone = this.shenronState?.zone_id || this.engine.zoneId || 1;

    if (!isSummoner) {
      const bCatFrame = (Math.floor(t * 8) % 2) + 1;
      const bCatY = this.vh - 68 + Math.sin(t * 7.5) * 4;
      this.drawTex(ctx, `nhanvat/npc/npc_pet/traidat/${bCatFrame}.png`, this.vw / 2 - 280, bCatY, 32, 34);
      this.drawText(
        ctx,
        `⚡ [${this.shenronState?.summoner_name || 'Chiến binh'}] đang ước nguyện cùng ${dragonLabel} tại ${summonMapName} - Khu ${summonZone} (${remStr})`,
        this.vw / 2 + 12,
        this.vh - 54,
        { size: 12, color: '#fde047', align: 'center' }
      );
      return;
    }

    // Khung thoại trắng viền đen chuẩn HUDRongThan.java (chỉ hiển thị cho người triệu hồi)
    const boxW = Math.min(736, this.vw - 36);
    const boxH = this.shenronError ? 82 : 66;
    const boxX = (this.vw - boxW) / 2;
    const boxY = 122;
    this.fillRectGdx(ctx, boxX, boxY, boxW, boxH, '#ffffff', '#000000', 2.5);
    this.drawWrappedText(
      ctx,
      `${dragonLabel}: Hãy chọn 1 điều ước của ngươi! (Thời gian còn lại: ${remStr})`,
      this.vw / 2,
      boxY + boxH - 22,
      boxW - 44,
      18,
      { size: 12, color: '#111827', stroke: null, strokeWidth: 0, align: 'center' }
    );
    if (this.shenronError) {
      this.drawText(ctx, `⚠ ${this.shenronError}`, this.vw / 2, boxY + 12, {
        size: 10.5, color: '#dc2626', stroke: null, strokeWidth: 0, align: 'center'
      });
    }

    // Con Mèo Xanh Bay (Puar) hướng dẫn ngay cạnh khung điều ước vị trí gọi Rồng Thần (không chạm lửa đuôi Rồng)!
    const catFrame = (Math.floor(t * 8) % 2) + 1;
    const catY = boxY + boxH + 14 + Math.sin(t * 7.5) * 4;
    this.drawTex(ctx, `nhanvat/npc/npc_pet/traidat/${catFrame}.png`, boxX + 8, catY, 36, 38);
    const guideW = Math.min(286, boxW - 56);
    this.fillRectGdx(ctx, boxX + 48, catY + 2, guideW, 38, 'rgba(240, 249, 255, 0.96)', '#0ea5e9', 1.8);
    this.drawText(ctx, 'Mèo Puar • Hướng Dẫn Gọi Rồng:', boxX + 56, catY + 25, {
      size: 9.5, color: '#0369a1', stroke: null, strokeWidth: 0
    });
    const locMsg = `${dragonLabel} ở ${summonMapName} (Khu ${summonZone})!`.slice(0, 44);
    this.drawText(ctx, locMsg, boxX + 56, catY + 10, {
      size: 9.8, color: '#1e293b', stroke: null, strokeWidth: 0
    });

    const wishes = isSuper ? SUPER_WISHES : (isNamek ? NAMEK_WISHES : EARTH_WISHES);
    const wBtnW = Math.min(118, Math.floor((this.vw - 36) / wishes.length) - 6);
    const wGap = 6;
    const totalWishesW = wishes.length * wBtnW + (wishes.length - 1) * wGap;
    const startWishX = (this.vw - totalWishesW) / 2;
    for (let i = 0; i < wishes.length; i++) {
      const wCfg = wishes[i];
      const bx = startWishX + i * (wBtnW + wGap);
      const by = 6;
      const lines = wCfg.title.split('\n');
      this.drawTex(ctx, 'hud/giaodientrong/nutvuong.png', bx, by, wBtnW, 110);
      this.drawText(ctx, lines[0] || '', bx + wBtnW / 2, by + 64, {
        size: 10, color: '#532905', stroke: '#fef3c7', strokeWidth: 2, align: 'center'
      });
      if (lines[1]) {
        this.drawText(ctx, lines[1], bx + wBtnW / 2, by + 44, {
          size: 9.8, color: '#78350f', stroke: '#fef3c7', strokeWidth: 2, align: 'center'
        });
      }
      this.addHit(`wish_btn_${wCfg.id}`, bx, by, wBtnW, 110, () => {
        this.grantShenronWish(wCfg);
      });
    }
  }

  // ==================== THÔNG BÁO NỔI GIỮA TRÊN ====================
  renderBanners(ctx) {
    if (this.shenronActive) return;
    const panelRight = this.popupOpen ? (this.isDualPanel() ? 718 : 365) : 0;
    const freeW = this.vw - panelRight;
    const useRightArea = this.popupOpen && freeW >= 320;
    const centerX = useRightArea ? panelRight + freeW / 2 : this.vw / 2;
    const maxW = useRightArea ? freeW - 28 : this.vw - 60;

    for (let i = 0; i < this.banners.length; i++) {
      const b = this.banners[i];
      const by = 515 - i * 28;
      const bw = Math.min(560, Math.max(280, maxW));
      const bx = centerX - bw / 2;
      this.fillRectGdx(ctx, bx, by, bw, 24, 'rgba(0,0,0,0.84)', '#f59e0b', 1.2);
      this.drawText(ctx, b.text, centerX, by + 7, {
        size: 10.5, color: b.color, align: 'center'
      });
    }
  }
}

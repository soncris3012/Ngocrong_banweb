// Tài khoản VIP Full Đồ 3 Hành Tinh / 3 Máy Chủ (Trái Đất, Xayda, Namếc)
import { getServerPlanetId } from './dataNroArchive';

export const VIP_CREDENTIALS = {
  adminvip: '123456',
  thanvip: '123456'
};

export const VIP_REVISION = 3;

const VIP_PLANET_TEMPLATES = {
  0: {
    serverId: 1,
    planet: 0,
    name: 'ThầnChiếnVIP',
    mapId: 1, // Làng Aru (Ngoài trời, gọi Rồng Thần trực tiếp)
    x: 372,
    y: 144,
    skillPrefix: 'td',
    thienSu: { ao: '1048', quan: '1051', gang: '1054', giay: '1057', rada: '1060' },
    huyDiet: ['650', '651', '657', '658', '656'],
    thanLinh: ['555', '556', '562', '563', '561'],
    tanThu: ['0', '6', '21', '27', '12'],
    caitrang: 'ct_goku_ssj_god',
    detuName: 'Đệ Tử Trái Đất VIP',
    detuSkill2: 'Kamejoko',
    detuSkill3: 'Thái Dương Hạ San',
    detuCaitrang: 'ct_black_rose'
  },
  1: {
    serverId: 2,
    planet: 1,
    name: 'ThầnChiếnXD',
    mapId: 25, // Làng Kakarot (Ngoài trời, gọi Rồng Thần trực tiếp)
    x: 401,
    y: 168,
    skillPrefix: 'xd',
    thienSu: { ao: '1050', quan: '1053', gang: '1056', giay: '1059', rada: '1062' },
    huyDiet: ['654', '655', '661', '662', '656'],
    thanLinh: ['559', '560', '566', '567', '561'],
    tanThu: ['2', '8', '23', '29', '58'],
    caitrang: 'ct_broly_lssj',
    detuName: 'Đệ Tử Xayda VIP',
    detuSkill2: 'Antomic',
    detuSkill3: 'Tái Tạo Năng Lượng',
    detuCaitrang: 'ct_gohan_beast'
  },
  2: {
    serverId: 3,
    planet: 2,
    name: 'ThầnChiếnNM',
    mapId: 20, // Làng Mori (Ngoài trời, gọi cả Rồng Trái Đất & Porunga!)
    x: 401,
    y: 144,
    skillPrefix: 'nm',
    thienSu: { ao: '1049', quan: '1052', gang: '1055', giay: '1058', rada: '1061' },
    huyDiet: ['652', '653', '659', '660', '656'],
    thanLinh: ['557', '558', '564', '565', '561'],
    tanThu: ['1', '7', '22', '28', '57'],
    caitrang: 'ct_xiao',
    detuName: 'Đệ Tử Namếc VIP',
    detuSkill2: 'Masenko',
    detuSkill3: 'Khiên Năng Lượng',
    detuCaitrang: 'ct_ayaka'
  }
};

function buildVipChest(tpl) {
  const thienSuIds = [tpl.thienSu.ao, tpl.thienSu.quan, tpl.thienSu.gang, tpl.thienSu.giay, tpl.thienSu.rada];
  const gearItems = [
    ...tpl.huyDiet.map((id) => ({ id, stars: 7, sockets: 7 })),
    ...tpl.thanLinh.map((id) => ({ id, stars: 7, sockets: 7 })),
    ...thienSuIds.map((id) => ({ id, stars: 7, sockets: 7 })),
    ...tpl.tanThu.map((id) => ({ id, stars: 3, sockets: 3 }))
  ];

  const dragonBalls = [
    { id: '1015', qty: 9 },
    { id: 'nr_1s', qty: 9 },
    { id: 'nr_2s', qty: 9 },
    { id: 'nr_3s', qty: 9 },
    { id: 'nr_4s', qty: 9 },
    { id: 'nr_5s', qty: 9 },
    { id: 'nr_6s', qty: 9 },
    { id: 'nr_7s', qty: 9 },
    { id: '372', qty: 5 },
    { id: '373', qty: 5 },
    { id: '374', qty: 5 },
    { id: '375', qty: 5 },
    { id: '376', qty: 5 },
    { id: '377', qty: 5 },
    { id: '378', qty: 5 },
    { id: '14', qty: 5 },
    { id: '15', qty: 5 },
    { id: '16', qty: 5 },
    { id: '17', qty: 5 },
    { id: '18', qty: 5 },
    { id: '19', qty: 5 },
    { id: '20', qty: 5 }
  ];

  const extras = [
    { id: 'ct_gohan_beast', stars: 7, sockets: 7 },
    { id: 'ct_broly_lssj', stars: 7, sockets: 7 },
    { id: 'ct_black_rose', stars: 7, sockets: 7 },
    { id: 'ct_goku_black', stars: 7, sockets: 7 },
    { id: 'ct_goku_ssj_god', stars: 7, sockets: 7 },
    { id: 'ct_xiao', stars: 7, sockets: 7 },
    { id: 'ct_ayaka', stars: 7, sockets: 7 },
    { id: '1378', stars: 7, sockets: 7 },
    { id: '1379', stars: 7, sockets: 7 },
    { id: '629', stars: 7, sockets: 7 },
    { id: 'vb_candauvan', stars: 0, sockets: 0 },
    { id: 'vb_phuonghoang', stars: 0, sockets: 0 },
    { id: 'dl_kiem_vip', stars: 0, sockets: 0 },
    { id: 'dl_canh_thien_than', stars: 0, sockets: 0 },
    { id: '1021', stars: 0, sockets: 0 },
    { id: 'pet_cho_vang', stars: 0, sockets: 0 },
    { id: 'pet_ky_lan', stars: 0, sockets: 0 },
    { id: 'pet_zinba', stars: 0, sockets: 0 },
    { id: 'aura_rong', stars: 0, sockets: 0 },
    { id: 'bong_tai_c1', stars: 0, sockets: 0 },
    { id: 'bong_tai_c2', stars: 0, sockets: 0 },
    { id: 'trung_de_tu', qty: 2 },
    { id: 'da_pha_le_dame', qty: 50 },
    { id: 'da_pha_le_hp', qty: 50 },
    { id: 'da_pha_le_ki', qty: 50 },
    { id: 'cuong_no', qty: 50 },
    { id: 'bo_huyet', qty: 50 },
    { id: 'bo_khi', qty: 50 }
  ];

  return [...dragonBalls, ...gearItems, ...extras];
}

export function createAdminVipCharacter(serverId = 1) {
  const planetId = getServerPlanetId(serverId);
  const tpl = VIP_PLANET_TEMPLATES[planetId] || VIP_PLANET_TEMPLATES[0];
  const skillLevels = {};
  for (let i = 1; i <= 9; i++) {
    skillLevels[`${tpl.skillPrefix}_${i}`] = i === 9 ? 9 : 7;
  }

  return {
    saveVersion: 4,
    vipRevision: VIP_REVISION,
    isVipAccount: true,
    serverId: serverId ?? tpl.serverId,
    name: tpl.name,
    planet: tpl.planet,
    characterIndex: 0,
    mapId: tpl.mapId,
    x: tpl.x,
    y: tpl.y,

    baseMaxHp: 2500000,
    baseMaxKi: 2500000,
    baseAttack: 250000,
    baseDefense: 25000,
    baseCrit: 6,

    maxHp: 5000000,
    hp: 5000000,
    maxKi: 5000000,
    ki: 5000000,
    attack: 500000,
    defense: 50000,
    crit: 75,

    power: 150000000000,
    potential: 50000000000,
    gold: 500000000,
    gem: 99999,
    senzuCount: 30,
    senzuLevel: 10,

    questId: 13,
    questStep: 2,
    questProgress: 0,
    claimedStarterGift: true,
    redeemedCodes: ['TANTHU', 'NROWEB', 'TUONGLAI', 'DATANRO', 'NGOCRONG'],

    skillLoadout: [0, 1, 2, 7, 8],
    skillLevels,

    detu: {
      name: tpl.detuName,
      planet: tpl.planet,
      power: 80000000000,
      maxHp: 1200000,
      hp: 1200000,
      attack: 95000,
      mode: 'attack',
      modeLabel: 'Tấn Công',
      skill2: tpl.detuSkill2,
      skill3: tpl.detuSkill3,
      equipped: {
        caitrang: { id: tpl.detuCaitrang, stars: 7, sockets: 7 }
      },
      x: tpl.x - 45,
      y: tpl.y,
      dir: 1,
      atkTimer: 0
    },

    equipped: {
      ao: { id: tpl.thienSu.ao, stars: 7, sockets: 7 },
      quan: { id: tpl.thienSu.quan, stars: 7, sockets: 7 },
      gang: { id: tpl.thienSu.gang, stars: 6, sockets: 7 },
      giay: { id: tpl.thienSu.giay, stars: 7, sockets: 7 },
      rada: { id: tpl.thienSu.rada, stars: 7, sockets: 7 },
      caitrang: { id: tpl.caitrang, stars: 7, sockets: 7 },
      vanbay: { id: 'vb_phuonghoang', stars: 7, sockets: 7 },
      deolung: { id: 'dl_canh_thien_than', stars: 7, sockets: 7 },
      pet: { id: 'pet_ky_lan', stars: 7, sockets: 7 },
      aura: { id: 'aura_rong', stars: 7, sockets: 7 }
    },

    // Túi Hành Trang (19/20 ô - chừa sẵn 1 ô trống): Ngọc Rồng Thường 1★–7★ + Ngọc Rồng Siêu Cấp + Cải Trang + Hỗ Trợ
    bag: [
      { id: 'nr_1s', qty: 9 },
      { id: 'nr_2s', qty: 9 },
      { id: 'nr_3s', qty: 9 },
      { id: 'nr_4s', qty: 9 },
      { id: 'nr_5s', qty: 9 },
      { id: 'nr_6s', qty: 9 },
      { id: 'nr_7s', qty: 9 },
      { id: '1015', qty: 9 },
      { id: 'ct_gohan_beast', stars: 7, sockets: 7 },
      { id: 'ct_broly_lssj', stars: 7, sockets: 7 },
      { id: 'ct_black_rose', stars: 7, sockets: 7 },
      { id: '629', stars: 7, sockets: 7 },
      { id: '904', stars: 7, sockets: 7 },
      { id: 'rada_namek', stars: 0, sockets: 0 },
      { id: 'capsule_vip', stars: 0, sockets: 0 },
      { id: 'nhan_thoi_khong', stars: 0, sockets: 0 },
      { id: 'bong_tai_c2', stars: 0, sockets: 0 },
      { id: 'cuong_no', qty: 20 },
      { id: 've_quay', qty: 50 }
    ],

    chest: buildVipChest(tpl)
  };
}

export function getAllVipServerPresets() {
  return [1, 2, 3].map((sv) => createAdminVipCharacter(sv));
}

export function isVipUsername(username) {
  const key = String(username || '').trim().toLowerCase();
  return (
    Object.prototype.hasOwnProperty.call(VIP_CREDENTIALS, key) ||
    key === 'thầnchiếnvip' ||
    key === 'thầnchiếnxd' ||
    key === 'thầnchiếnnm'
  );
}

export function verifyVipLogin(username, password, serverId = 1) {
  const key = String(username || '').trim().toLowerCase();
  const normalizedKey = key.startsWith('thầnchiến') ? 'adminvip' : key;
  if (!Object.prototype.hasOwnProperty.call(VIP_CREDENTIALS, normalizedKey)) {
    return { isVip: false };
  }
  if (String(password || '').trim() !== VIP_CREDENTIALS[normalizedKey]) {
    return { isVip: true, ok: false, error: 'Sai mật khẩu tài khoản VIP! (Mật khẩu: 123456)' };
  }
  return { isVip: true, ok: true, preset: createAdminVipCharacter(serverId) };
}

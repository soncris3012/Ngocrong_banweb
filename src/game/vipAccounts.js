// Tài khoản VIP Full Đồ, Cải Trang & Sức Mạnh Khủng (hỗ trợ đăng nhập trên mọi trình duyệt / Web Live)

export const VIP_CREDENTIALS = {
  adminvip: '123456',
  thanvip: '123456'
};

export function createAdminVipCharacter() {
  return {
    saveVersion: 4,
    vipRevision: 2,
    isVipAccount: true,
    name: 'ThầnChiếnVIP',
    planet: 0,
    characterIndex: 0,
    mapId: 8, // Đảo Kame (Hub chính)
    x: 980,
    y: 312,

    baseMaxHp: 2500000,
    baseMaxKi: 2500000,
    baseAttack: 250000,
    baseDefense: 25000,
    baseCrit: 8,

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

    questId: 14,
    questStep: 0,
    questProgress: 0,
    claimedStarterGift: true,
    redeemedCodes: ['TANTHU', 'NROWEB', 'TUONGLAI', 'DATANRO', 'NGOCRONG'],

    // Mở full 9 chiêu Trái Đất Cấp 7, trang bị 5 chiêu tối thượng
    skillLoadout: [0, 1, 2, 7, 8],
    skillLevels: {
      td_1: 7,
      td_2: 7,
      td_3: 7,
      td_4: 7,
      td_5: 7,
      td_6: 7,
      td_7: 7,
      td_8: 7,
      td_9: 7
    },

    // Đệ tử Thần cấp sức mạnh khủng sẵn sàng Hợp Thể Porata
    detu: {
      name: 'Đệ Tử Thần VIP',
      planet: 0,
      power: 80000000000,
      maxHp: 1200000,
      hp: 1200000,
      attack: 95000,
      mode: 'attack',
      modeLabel: 'Tấn Công',
      skill2: 'Kamejoko',
      skill3: 'Thái Dương Hạ San',
      x: 935,
      y: 312,
      dir: 1,
      atkTimer: 0
    },

    // Đang mặc Full Set Thiên Sứ (Găng 6★ để test điều ước Nâng Cấp Găng 6★→7★) + Full Cải Trang / Ván Bay / Cánh / Pet / Aura
    equipped: {
      ao: { id: '1048', stars: 7, sockets: 7 },
      quan: { id: '1051', stars: 7, sockets: 7 },
      gang: { id: '1054', stars: 6, sockets: 7 },
      giay: { id: '1057', stars: 7, sockets: 7 },
      rada: { id: '1060', stars: 7, sockets: 7 },
      caitrang: { id: 'ct_black_rose', stars: 7, sockets: 7 },
      vanbay: { id: 'vb_phuonghoang', stars: 7, sockets: 7 },
      deolung: { id: 'dl_canh_thien_than', stars: 7, sockets: 7 },
      pet: { id: 'pet_ky_lan', stars: 7, sockets: 7 },
      aura: { id: 'aura_rong', stars: 7, sockets: 7 }
    },

    // Túi Hành Trang (19/20 ô - chừa sẵn 1 ô trống test điều ước Đẹp Trai): Full 7 Viên Ngọc Rồng (x9) + Cải Trang + Rađa Namek + Pet + Hỗ trợ
    bag: [
      { id: 'nr_1s', qty: 9 },
      { id: 'nr_2s', qty: 9 },
      { id: 'nr_3s', qty: 9 },
      { id: 'nr_4s', qty: 9 },
      { id: 'nr_5s', qty: 9 },
      { id: 'nr_6s', qty: 9 },
      { id: 'nr_7s', qty: 9 },
      { id: 'ct_gohan_beast', stars: 7, sockets: 7 },
      { id: 'ct_broly_lssj', stars: 7, sockets: 7 },
      { id: '629', stars: 7, sockets: 7 },
      { id: 'ct_goku_ssj_god', stars: 7, sockets: 7 },
      { id: '904', stars: 7, sockets: 7 },
      { id: 'rada_namek', stars: 0, sockets: 0 },
      { id: 'capsule_vip', stars: 0, sockets: 0 },
      { id: 'nhan_thoi_khong', stars: 0, sockets: 0 },
      { id: 'bong_tai_c2', stars: 0, sockets: 0 },
      { id: 'pet_cho_vang', stars: 0, sockets: 0 },
      { id: 'cuong_no', qty: 20 },
      { id: 've_quay', qty: 50 }
    ],

    // Rương Đồ 20 ô: Trọn bộ Hủy Diệt + Thần Linh + 7 Viên Ngọc Rồng + Sao Pha Lê
    chest: [
      { id: '650', stars: 7, sockets: 7 },
      { id: '651', stars: 7, sockets: 7 },
      { id: '657', stars: 7, sockets: 7 },
      { id: '658', stars: 7, sockets: 7 },
      { id: '656', stars: 7, sockets: 7 },
      { id: '555', stars: 7, sockets: 7 },
      { id: '556', stars: 7, sockets: 7 },
      { id: '562', stars: 7, sockets: 7 },
      { id: '563', stars: 7, sockets: 7 },
      { id: '561', stars: 7, sockets: 7 },
      { id: 'nr_1s', qty: 3 },
      { id: 'nr_2s', qty: 3 },
      { id: 'nr_3s', qty: 3 },
      { id: 'nr_4s', qty: 3 },
      { id: 'nr_5s', qty: 3 },
      { id: 'nr_6s', qty: 3 },
      { id: 'nr_7s', qty: 3 },
      { id: 'bong_tai_c1', stars: 0, sockets: 0 },
      { id: 'da_pha_le_hp', qty: 30 },
      { id: 'da_pha_le_ki', qty: 30 }
    ]
  };
}

export function isVipUsername(username) {
  const key = String(username || '').trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(VIP_CREDENTIALS, key) || key === 'thầnchiếnvip';
}

export function verifyVipLogin(username, password) {
  const key = String(username || '').trim().toLowerCase();
  const normalizedKey = key === 'thầnchiếnvip' ? 'adminvip' : key;
  if (!Object.prototype.hasOwnProperty.call(VIP_CREDENTIALS, normalizedKey)) {
    return { isVip: false };
  }
  if (String(password || '').trim() !== VIP_CREDENTIALS[normalizedKey]) {
    return { isVip: true, ok: false, error: 'Sai mật khẩu tài khoản VIP! (Mật khẩu: 123456)' };
  }
  return { isVip: true, ok: true, preset: createAdminVipCharacter() };
}

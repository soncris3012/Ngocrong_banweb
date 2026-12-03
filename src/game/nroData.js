// Dữ liệu Thế Giới & Cốt Truyện Chuẩn 100% Chú Bé Rồng Online (Ngọc Rồng Online - TeaMobi)
// Người chơi nhập vai Chiến Binh Hậu Bối của 3 chủng tộc (Trái Đất, Namếc, Xayda),
// hành trình qua 5 Giai Đoạn Cốt Truyện Chính Tuyến & Mạng Lưới 36 Bản Đồ Liên Thông!

import { TORI_ITEM_CATALOG, TORI_MAPS, TORI_MOBS } from './toriData.js';

export { TORI_MAPS, TORI_MOBS };

export const VIRTUAL_W = 1020;
export const VIRTUAL_H = 610;

export const PLANET_DEFS = [
  {
    id: 0,
    key: 'traidat',
    name: 'Trái Đất', toriMapId: 21, bgID: 0,
    avatars: ['Goku_base', 'Krillin_base', 'Yamcha_base'],
    charNames: ['Võ Sinh Aru', 'Thiếu Lâm TĐ', 'Kiếm Khách TĐ'],
    defaultPlayerName: 'HậuBốiTĐ',
    homeMapId: 0,
    villageMapId: 1,
    elderId: 'ong_gohan',
    elderName: 'Ông Gôhan',
    masterId: 'quy_lao_kame',
    masterName: 'Quy Lão Kame',
    masterMapId: 8,
    baseStats: { maxHp: 360, hp: 360, maxKi: 360, ki: 360, attack: 26, defense: 4, crit: 3 }
  },
  {
    id: 1,
    key: 'xayda',
    name: 'Xayda', toriMapId: 0, bgID: 0,
    avatars: ['Cađíc_base', 'Rađíc_base', 'Kakalot_base'],
    charNames: ['Tân Binh Xayda', 'Chiến Binh Lửa', 'Hậu Duệ Xayda'],
    defaultPlayerName: 'HậuBốiXD',
    homeMapId: 24,
    villageMapId: 25,
    elderId: 'ong_paragus',
    elderName: 'Ông Paragus',
    masterId: 'vua_vegeta',
    masterName: 'Vua Vegeta',
    masterMapId: 27,
    baseStats: { maxHp: 420, hp: 420, maxKi: 300, ki: 300, attack: 32, defense: 5, crit: 6 }
  },
  {
    id: 2,
    key: 'namek',
    name: 'Namếc', toriMapId: 42, bgID: 0,
    avatars: ['namek_base', 'namek_base', 'namek_base'],
    charNames: ['Hậu Duệ Mori', 'Chiến Binh Namếc', 'Tu Sĩ Long Tộc'],
    defaultPlayerName: 'HậuBốiNM',
    homeMapId: 19,
    villageMapId: 20,
    elderId: 'ong_moori',
    elderName: 'Ông Moori',
    masterId: 'truong_lao_guru',
    masterName: 'Trưởng Lão Guru',
    masterMapId: 22,
    baseStats: { maxHp: 440, hp: 440, maxKi: 450, ki: 450, attack: 25, defense: 6, crit: 3 }
  }
];

export const MODULAR_STATE_OFFSETS = {
  DUNG_YEN: { dauX: -0.3, dauY: -15.5, thanX: 0, thanY: 0, chanX: 0, chanY: 0 },
  DI_CHUYEN: [
    { dauX: 3.3, dauY: -9.0, thanX: 1.5, thanY: 5.2, chanX: 0, chanY: 0 },
    { dauX: 3.3, dauY: -7.0, thanX: 1.5, thanY: 5.0, chanX: 0, chanY: 0 },
    { dauX: 3.3, dauY: -8.5, thanX: 1.5, thanY: 5.2, chanX: 0, chanY: 0 },
    { dauX: 3.3, dauY: -8.5, thanX: 1.5, thanY: 5.2, chanX: 0, chanY: 0 },
    { dauX: 3.3, dauY: -11.0, thanX: 1.5, thanY: 5.2, chanX: 0, chanY: 0 }
  ],
  NHAY: { dauX: 3.0, dauY: -23.5, thanX: -4.0, thanY: 6.0, chanX: 0, chanY: 0 },
  ROI: { dauX: 0.2, dauY: -31.0, thanX: -5.5, thanY: 6.5, chanX: 0, chanY: 0 },
  BAY: { dauX: 12.0, dauY: -22.0, thanX: 5.0, thanY: 8.0, chanX: -4.0, chanY: 2.0 },
  GONG: { dauX: -0.5, dauY: -16.5, thanX: 0, thanY: -1.0, chanX: 0, chanY: 0 }
};

export const NPC_OFFSETS = {
  ong_gohan: { chanX: 0, chanY: 0, thanX: 0, thanY: 0, dauX: 0, dauY: -20.0, extraThanY: 8.5 },
  admin_haidang: { chanX: 0, chanY: 0, thanX: 0, thanY: -1.5, dauX: -0.3, dauY: -16.0, extraThanY: 0 },
  admin_thanhle: { chanX: 0, chanY: 0, thanX: 0, thanY: -1.0, dauX: -1.2, dauY: -16.0, extraThanY: 0 },
  admin_dungle: { chanX: 0, chanY: 0, thanX: 0, thanY: -0.5, dauX: 1.0, dauY: -19.0, extraThanY: 0 },
  thay_hieu: { chanX: 0, chanY: 0, thanX: 0, thanY: -1.5, dauX: -0.3, dauY: -16.0, extraThanY: 0 },
  admin_huykhoi: { chanX: 0, chanY: 0, thanX: 0, thanY: -3.0, dauX: -1.2, dauY: -18.0, extraThanY: 0 },
  thuong_de: { mode: 'tori', h: [2, 0], b: [-8, 0], l: [0, 0], headAnchorY: 34, legAnchorY: 12, order: 'body_top' },
  mr_popo: { mode: 'tori', h: [4, 0], b: [-1, 1], l: [0, 0], headAnchorY: 34, legAnchorY: 14, order: 'body_top' },
  ong_moori: { mode: 'tori', h: [3, 0], b: [-3, -2], l: [-1, -13], headAnchorY: 32, legAnchorY: 12, order: 'head_top' },
  ong_paragus: { mode: 'tori', h: [1, -6], b: [-2, -4], l: [-4, 4], headAnchorY: 33, legAnchorY: 12, order: 'head_top' },
  truong_lao_guru: { mode: 'tori', h: [3, 1], b: [-4, -1], l: [-2, -13], headAnchorY: 32, legAnchorY: 12, order: 'head_top' },
  vua_vegeta: { mode: 'tori', h: [3, -6], b: [-3, -4], l: [-4, 0], headAnchorY: 35, legAnchorY: 12, order: 'head_top' },
  bo_mong: { mode: 'tori', h: [2, -1], b: [-3, -21], l: [-2, 0], headAnchorY: 37, legAnchorY: 12, order: 'head_top' },
  bac_kaio: { mode: 'tori', h: [1, 1], b: [-4, 1], l: [1, -8], headAnchorY: 34, legAnchorY: 14, order: 'body_top' },
  osin: { mode: 'tori', h: [2, -8], b: [-2, -5], l: [0, -2], headAnchorY: 33, legAnchorY: 12, order: 'head_top' },
  to_su_kaio: { mode: 'tori', h: [3, -4], b: [-2, -4], l: [1, -1], headAnchorY: 32, legAnchorY: 12, order: 'head_top' },
  linh_doc_nhan: { mode: 'tori', h: [8, 2], b: [0, -4], l: [-1, 1], headAnchorY: 35, legAnchorY: 12, order: 'body_top' }
};

// Hệ thống 27 Bí Kíp Chiêu Thức chuẩn 100% NClasses.json từ ElectroHeavenVN/DataNRO (TeaMobi)
export const PLANET_SKILLS = {
  traidat: [
    { id: 'td_1', dataNroId: 0, slotIdx: 0, maxPoint: 7, starter: true, reqPower: 0, learnCost: 0, name: 'Chiêu đấm Dragon', type: 'melee', mult: 1.25, kiCost: 1, cd: 0.5, range: 78, icon: 'kynang/datanro/539.png', damInfo: 'Tăng sức đánh: 100% → 160%', desc: 'Tấn công cận chiến chuẩn Trái Đất (Học tại Ông Gôhan ngay lúc đầu).' },
    { id: 'td_2', dataNroId: 1, slotIdx: 1, maxPoint: 7, reqPower: 10000, learnCost: 500, name: 'Chiêu Kamejoko', type: 'beam', mult: 2.8, kiCost: 30, cd: 1.8, range: 540, color: '#38bdf8', core: '#e0f2fe', icon: 'kynang/datanro/540.png', damInfo: 'Tăng sức đánh: 150% → 450%', desc: 'Đánh xa nhờ năng lượng (Học tại Quy Lão Kame).' },
    { id: 'td_3', dataNroId: 6, slotIdx: 2, maxPoint: 7, reqPower: 60000, learnCost: 3500, name: 'Thái Dương Hạ San', type: 'solar', mult: 1.8, kiCost: 45, cd: 8.5, range: 300, icon: 'kynang/datanro/717.png', damInfo: 'Chói mắt đối phương: 3s → 9s', desc: 'Làm chói mắt và choáng toàn bộ kẻ địch xung quanh.' },
    { id: 'td_4', dataNroId: 9, slotIdx: 3, maxPoint: 7, reqPower: 120000, learnCost: 12000, name: 'Kaioken', type: 'transform', caitrang: 'gohan_beast', mult: 2.2, kiCost: 65, cd: 12.0, range: 90, icon: 'kynang/datanro/716.png', damInfo: 'Bộc phát giới hạn Sức đánh: +90% → +160%', desc: 'Bộc phát giới hạn cơ thể cường hóa cực mạnh đòn cận chiến & tốc độ.' },
    { id: 'td_5', dataNroId: 10, slotIdx: 4, maxPoint: 7, reqPower: 250000, learnCost: 25000, name: 'Quả cầu kênh khi', type: 'spirit', mult: 5.8, kiCost: 110, cd: 11.0, range: 480, color: '#60a5fa', icon: 'kynang/datanro/711.png', damInfo: 'Sát thương diện rộng: 500% → 1100%', desc: 'Tụ nguyên khí vạn vật tạo Quả Cầu Năng Lượng hủy diệt diện rộng.' },
    { id: 'td_6', dataNroId: 20, slotIdx: 5, maxPoint: 7, reqPower: 80000, learnCost: 9000, name: 'Dịch chuyển tức thời', type: 'tele', mult: 2.6, kiCost: 40, cd: 5.0, range: 460, icon: 'kynang/datanro/3783.png', damInfo: 'Áp sát chí mạng & gây choáng 2.5s', desc: 'Bí thuật Hành tinh Yardrat dịch chuyển ngay tới mục tiêu & gây choáng.' },
    { id: 'td_7', dataNroId: 22, slotIdx: 6, maxPoint: 7, reqPower: 150000, learnCost: 18000, name: 'Thôi miên', type: 'sleep', mult: 1.5, kiCost: 50, cd: 9.5, range: 380, icon: 'kynang/datanro/3782.png', damInfo: 'Ru ngủ kẻ thù: 5s → 11s (x2 sát thương đòn kế)', desc: 'Bí kỹ Trái Đất ru ngủ mục tiêu đứng im, đòn đánh tiếp theo gây x2 sát thương!' },
    { id: 'td_8', dataNroId: 19, slotIdx: 7, maxPoint: 7, reqPower: 200000, learnCost: 30000, name: 'Khiên năng lượng', type: 'shield', mult: 0, kiCost: 55, cd: 13.0, range: 0, icon: 'kynang/datanro/3784.png', damInfo: 'Vô hiệu đòn tấn công: 8s → 16s', desc: 'Tạo lá chắn năng lượng giảm 80% sát thương nhận vào.' },
    { id: 'td_9', dataNroId: 24, slotIdx: 8, maxPoint: 9, reqPower: 600000, learnCost: 120000, name: 'Super Kamejoko', type: 'super_beam', mult: 6.8, kiCost: 140, cd: 8.0, range: 640, color: '#2563eb', core: '#ffffff', icon: 'kynang/datanro/11162.png', damInfo: 'Skill 9 Tối Thượng: 550% → 1000% (Max Cấp 9)', desc: 'Tuyệt kỹ Skill 9 tối thượng của Trái Đất xuyên phá toàn màn hình!' }
  ],
  xayda: [
    { id: 'xd_1', dataNroId: 4, slotIdx: 0, maxPoint: 7, starter: true, reqPower: 0, learnCost: 0, name: 'Chiêu đấm Galick', type: 'melee', mult: 1.35, kiCost: 1, cd: 0.5, range: 78, icon: 'kynang/datanro/539.png', damInfo: 'Tăng sức đánh: 110% → 170%', desc: 'Tấn công cận chiến dũng mãnh của chiến binh Xayda.' },
    { id: 'xd_2', dataNroId: 5, slotIdx: 1, maxPoint: 7, reqPower: 10000, learnCost: 500, name: 'Chiêu Antomic', type: 'beam', mult: 3.1, kiCost: 32, cd: 1.7, range: 540, color: '#c084fc', core: '#faf5ff', icon: 'kynang/datanro/540.png', damInfo: 'Tăng sức đánh: 110% → 290%', desc: 'Tia chưởng năng lượng tím Antomic do Vua Vegeta truyền dạy.' },
    { id: 'xd_3', dataNroId: 8, slotIdx: 2, maxPoint: 7, reqPower: 40000, learnCost: 2500, name: 'Tái tạo năng lượng', type: 'charge', mult: 0, kiCost: 0, cd: 7.5, range: 0, icon: 'kynang/datanro/720.png', damInfo: 'Tự tái tạo HP & KI: 55% → 85%', desc: 'Bộc phát nguyên khí tự tái tạo nhanh HP và KI.' },
    { id: 'xd_4', dataNroId: 13, slotIdx: 3, maxPoint: 7, reqPower: 150000, learnCost: 18000, name: 'Biến hình (Khỉ Đột)', type: 'transform', caitrang: 'khi_7', mult: 2.3, kiCost: 75, cd: 14.0, range: 0, icon: 'kynang/datanro/718.png', damInfo: 'Hóa Khỉ Khổng Lồ (+100% Sức đánh & HP)', desc: 'Biến hình Khỉ Đột Khổng Lồ tăng gấp đôi Sức đánh, HP và tốc độ!' },
    { id: 'xd_5', dataNroId: 14, slotIdx: 4, maxPoint: 7, reqPower: 250000, learnCost: 28000, name: 'Tự phát nổ', type: 'spirit', mult: 6.5, kiCost: 135, cd: 11.0, range: 380, color: '#facc15', icon: 'kynang/datanro/2248.png', damInfo: 'Phát nổ nguyên khí gây sát thương cực đại', desc: 'Giải phóng toàn bộ KI tạo vụ nổ hoàng kim hủy diệt mọi kẻ thù xung quanh!' },
    { id: 'xd_6', dataNroId: 21, slotIdx: 5, maxPoint: 7, reqPower: 80000, learnCost: 9000, name: 'Huýt sáo', type: 'whistle', mult: 0, kiCost: 45, cd: 14.0, range: 0, icon: 'kynang/datanro/3781.png', damInfo: 'Tăng tạm thời +40% → +100% HP tối đa', desc: 'Huýt sáo kích phát huyết thống Xayda tăng mạnh HP tối đa & Chí mạng.' },
    { id: 'xd_7', dataNroId: 23, slotIdx: 6, maxPoint: 7, reqPower: 130000, learnCost: 16000, name: 'Trói', type: 'bind', mult: 2.1, kiCost: 48, cd: 8.5, range: 400, icon: 'kynang/datanro/3779.png', damInfo: 'Trói chặt kẻ thù: 5s → 11s', desc: 'Phóng vòng năng lượng khóa chặt mục tiêu đứng im chịu đòn!' },
    { id: 'xd_8', dataNroId: 19, slotIdx: 7, maxPoint: 7, reqPower: 200000, learnCost: 30000, name: 'Khiên năng lượng', type: 'shield', mult: 0, kiCost: 55, cd: 13.0, range: 0, icon: 'kynang/datanro/3784.png', damInfo: 'Vô hiệu đòn tấn công: 8s → 16s', desc: 'Tạo lá chắn năng lượng giảm 80% sát thương nhận vào.' },
    { id: 'xd_9', dataNroId: 25, slotIdx: 8, maxPoint: 9, reqPower: 600000, learnCost: 120000, name: 'Cađíc liên hoàn chưởng', type: 'barrage', mult: 7.2, kiCost: 145, cd: 8.0, range: 580, color: '#facc15', core: '#fef9c3', icon: 'kynang/datanro/11193.png', damInfo: 'Skill 9 Tối Thượng: 550% → 1000% (Max Cấp 9)', desc: 'Tuyệt kỹ Skill 9 của Hoàng tử Xayda bắn mưa cầu năng lượng liên hoàn hủy diệt!' }
  ],
  namek: [
    { id: 'nm_1', dataNroId: 2, slotIdx: 0, maxPoint: 7, starter: true, reqPower: 0, learnCost: 0, name: 'Chiêu đấm Demon', type: 'melee', mult: 1.25, kiCost: 1, cd: 0.42, range: 84, icon: 'kynang/datanro/539.png', damInfo: 'Tăng sức đánh: 95% → 155%', desc: 'Đòn cận chiến tầm xa linh hoạt của tộc Namếc.' },
    { id: 'nm_2', dataNroId: 3, slotIdx: 1, maxPoint: 7, reqPower: 10000, learnCost: 500, name: 'Chiêu Masenko', type: 'beam', mult: 2.7, kiCost: 24, cd: 1.2, range: 530, color: '#4ade80', core: '#dcfce7', icon: 'kynang/datanro/540.png', damInfo: 'Tăng sức đánh: 100% → 160% (Hồi chiêu cực nhanh)', desc: 'Chưởng khí Masenko tốc độ cao do Trưởng Lão Guru truyền dạy.' },
    { id: 'nm_3', dataNroId: 7, slotIdx: 2, maxPoint: 7, reqPower: 40000, learnCost: 2500, name: 'Trị thương', type: 'charge', mult: 0, kiCost: 30, cd: 6.5, range: 0, icon: 'kynang/datanro/724.png', damInfo: 'Phục hồi: 50% → 80% HP và KI', desc: 'Thiên phú trị thương thần tốc của Long Tộc Namếc.' },
    { id: 'nm_4', dataNroId: 11, slotIdx: 3, maxPoint: 7, reqPower: 180000, learnCost: 22000, name: 'Makankosappo', type: 'spirit', mult: 5.9, kiCost: 115, cd: 9.5, range: 520, color: '#22c55e', icon: 'kynang/datanro/723.png', damInfo: 'Tia xoắn ốc xuyên thủng mọi lớp giáp', desc: 'Tụ lực đầu ngón tay bắn tia sáng xoắn ốc Makankosappo chí mạng!' },
    { id: 'nm_5', dataNroId: 12, slotIdx: 4, maxPoint: 7, reqPower: 120000, learnCost: 15000, name: 'Đẻ trứng', type: 'egg', mult: 0, kiCost: 90, cd: 18.0, range: 0, icon: 'kynang/datanro/722.png', damInfo: 'Tạo Đệ Tử đi theo hỗ trợ chiến đấu', desc: 'Sinh ra Quả Trứng triệu hồi Đệ Tử sát cánh tấn công mục tiêu.' },
    { id: 'nm_6', dataNroId: 17, slotIdx: 5, maxPoint: 7, reqPower: 90000, learnCost: 10000, name: 'Liên hoàn', type: 'barrage', mult: 3.6, kiCost: 48, cd: 3.2, range: 420, color: '#34d399', core: '#ecfdf5', icon: 'kynang/datanro/3778.png', damInfo: 'Liên hoàn chưởng tốc độ cao: 160% → 190%', desc: 'Tung loạt chưởng khí liên hoàn dồn dập vào kẻ thù.' },
    { id: 'nm_7', dataNroId: 18, slotIdx: 6, maxPoint: 7, reqPower: 150000, learnCost: 18000, name: 'Biến Sôcôla', type: 'socola', mult: 2.2, kiCost: 52, cd: 9.0, range: 420, icon: 'kynang/datanro/3780.png', damInfo: 'Biến quái & BOSS thành Sôcôla (+65% sát thương nhận vào)', desc: 'Phóng tia phép biến mục tiêu thành thanh Sôcôla bất lực trong 7 giây!' },
    { id: 'nm_8', dataNroId: 19, slotIdx: 7, maxPoint: 7, reqPower: 200000, learnCost: 30000, name: 'Khiên năng lượng', type: 'shield', mult: 0, kiCost: 55, cd: 13.0, range: 0, icon: 'kynang/datanro/3784.png', damInfo: 'Vô hiệu đòn tấn công: 8s → 16s', desc: 'Tạo lá chắn năng lượng giảm 80% sát thương nhận vào.' },
    { id: 'nm_9', dataNroId: 26, slotIdx: 8, maxPoint: 9, reqPower: 600000, learnCost: 120000, name: 'Ma phong ba', type: 'mafuba', mult: 7.0, kiCost: 140, cd: 8.5, range: 480, color: '#10b981', core: '#d1fae5', icon: 'kynang/datanro/11194.png', damInfo: 'Skill 9 Tối Thượng: Phong ấn Mafuba rút máu chuẩn (Max Cấp 9)', desc: 'Tuyệt kỹ Skill 9 Ma Phong Ba cuốn phăng kẻ địch vào bình phong ấn!' }
  ]
};

export function createStarterSkillLevels(planetId = 0) {
  const pKey = PLANET_DEFS[planetId]?.key || 'traidat';
  const list = PLANET_SKILLS[pKey] || PLANET_SKILLS.traidat;
  return { [list[0].id]: 1 };
}

// Bộ trang bị Tân thủ chuẩn 3 hành tinh từ TORI (không bị cởi trần/trần như nhộng)
export function createStarterEquipment(planetId) {
  if (planetId === 1) {
    // Xayda (gender = 2 trong DataNRO: 2 Áo vải thô, 8 Quần vải thô, 23 Găng vải thô, 29 Giầy vải thô)
    return {
      ao: { id: '2', stars: 0, sockets: 1 },
      quan: { id: '8', stars: 0, sockets: 1 },
      gang: { id: '23', stars: 0, sockets: 1 },
      giay: { id: '29', stars: 0, sockets: 1 },
      rada: { id: '12', stars: 0, sockets: 1 },
      caitrang: null, vanbay: null, deolung: null, pet: null, aura: null
    };
  }
  if (planetId === 2) {
    // Namếc (gender = 1 trong DataNRO: 1 Áo sợi len, 7 Quần sợi len, 22 Găng sợi len, 28 Giầy sợi len)
    return {
      ao: { id: '1', stars: 0, sockets: 1 },
      quan: { id: '7', stars: 0, sockets: 1 },
      gang: { id: '22', stars: 0, sockets: 1 },
      giay: { id: '28', stars: 0, sockets: 1 },
      rada: { id: '12', stars: 0, sockets: 1 },
      caitrang: null, vanbay: null, deolung: null, pet: null, aura: null
    };
  }
  // Trái Đất (gender = 0 trong DataNRO: 0 Áo vải 3 lỗ, 6 Quần vải đen, 21 Găng vải đen, 27 Giầy nhựa)
  return {
    ao: { id: '0', stars: 0, sockets: 1 },
    quan: { id: '6', stars: 0, sockets: 1 },
    gang: { id: '21', stars: 0, sockets: 1 },
    giay: { id: '27', stars: 0, sockets: 1 },
    rada: { id: '12', stars: 0, sockets: 1 },
    caitrang: null, vanbay: null, deolung: null, pet: null, aura: null
  };
}

export const ITEM_CATALOG = {
  ...TORI_ITEM_CATALOG,
  // Tân Thủ (tương thích save cũ & phần thưởng nhiệm vụ)
  ao_cam: { id: 'ao_cam', name: 'Áo Vải 3 Lỗ (Tân Thủ)', slot: 'ao', icon: 390, setVisual: 'set_cam', gold: 500, gem: 0, stats: { defense: 8, hp: 30 }, maxSocket: 7, desc: 'Trang bị khởi đầu môn phái Quy Lão (DataNRO #0).' },
  quan_cam: { id: 'quan_cam', name: 'Quần Vải Đen (Tân Thủ)', slot: 'quan', icon: 395, setVisual: 'set_cam', gold: 400, gem: 0, stats: { hp: 80, ki: 25 }, maxSocket: 7, desc: 'Quần võ sinh dẻo dai (DataNRO #6).' },
  gang_cam: { id: 'gang_cam', name: 'Găng Vải Đen (Tân Thủ)', slot: 'gang', icon: 402, setVisual: 'set_cam', gold: 700, gem: 0, stats: { attack: 14 }, maxSocket: 7, desc: 'Găng tay võ thuật tăng lực đấm (DataNRO #21).' },
  giay_cam: { id: 'giay_cam', name: 'Giầy Nhựa (Tân Thủ)', slot: 'giay', icon: 401, setVisual: 'set_cam', gold: 300, gem: 0, stats: { ki: 65, defense: 4 }, maxSocket: 7, desc: 'Giầy nhựa chuẩn DataNRO (#27) giúp tăng KI tối đa.' },
  rada_cap1: { id: 'rada_cap1', name: 'Rada Cấp 1', slot: 'rada', icon: 410, setVisual: 'set_cam', gold: 600, gem: 0, stats: { crit: 3, hp: 40, ki: 40 }, maxSocket: 7, desc: 'Rada dò ngọc & sinh lực cấp 1 (DataNRO #12).' },

  // Thần Linh / Hủy Diệt / Thiên Sứ (alias nhiệm vụ & save cũ dùng icon DataNRO chuẩn)
  ao_than_linh: { id: 'ao_than_linh', name: 'Áo Thần Linh', slot: 'ao', icon: 4647, setVisual: 'set_than_linh', gold: 0, gem: 180, stats: { defense: 850, hp: 12000 }, maxSocket: 7, desc: 'Áo Thần Linh cấp 13 chính chủ DataNRO (#555).' },
  quan_than_linh: { id: 'quan_than_linh', name: 'Quần Thần Linh', slot: 'quan', icon: 4648, setVisual: 'set_than_linh', gold: 0, gem: 180, stats: { hp: 48000, ki: 8000 }, maxSocket: 7, desc: 'Quần Thần Linh cấp 13 chính chủ DataNRO (#556).' },
  gang_than_linh: { id: 'gang_than_linh', name: 'Găng Thần Linh', slot: 'gang', icon: 4650, setVisual: 'set_than_linh', gold: 0, gem: 220, stats: { attack: 4400 }, maxSocket: 7, desc: 'Găng Thần Linh cấp 13 chính chủ DataNRO (#562).' },
  nhan_than_linh: { id: 'nhan_than_linh', name: 'Nhẫn Thần Linh', slot: 'rada', icon: 6314, setVisual: 'set_than_linh', gold: 0, gem: 200, stats: { crit: 15, attack: 1200, hp: 15000, ki: 15000 }, maxSocket: 7, desc: 'Nhẫn Thần Linh cấp 13 chính chủ DataNRO (#561).' },
  ao_huy_diet: { id: 'ao_huy_diet', name: 'Áo Hủy Diệt', slot: 'ao', icon: 6315, setVisual: 'set_huy_diet', gold: 0, gem: 420, stats: { defense: 1450, hp: 25000, hpPct: 5 }, maxSocket: 7, desc: 'Áo Hủy Diệt cấp 14 đổi từ Thần Linh & Thức Ăn (#650).' },
  quan_huy_diet: { id: 'quan_huy_diet', name: 'Quần Hủy Diệt', slot: 'quan', icon: 6316, setVisual: 'set_huy_diet', gold: 0, gem: 420, stats: { hp: 80000, ki: 16000, hpPct: 5 }, maxSocket: 7, desc: 'Quần Hủy Diệt cấp 14 (#651).' },
  gang_huy_diet: { id: 'gang_huy_diet', name: 'Găng Hủy Diệt', slot: 'gang', icon: 6318, setVisual: 'set_huy_diet', gold: 0, gem: 480, stats: { attack: 7800, atkPct: 5 }, maxSocket: 7, desc: 'Găng Hủy Diệt cấp 14 (#657).' },
  ao_thien_su: { id: 'ao_thien_su', name: 'Áo Thiên Sứ', slot: 'ao', icon: 10165, setVisual: 'set_thien_su', gold: 0, gem: 850, stats: { defense: 2200, hp: 45000, hpPct: 10 }, maxSocket: 7, desc: 'Áo Thiên Sứ cấp 15 (#1048) từ Whis Hành Tinh Bill.' },
  quan_thien_su: { id: 'quan_thien_su', name: 'Quần Thiên Sứ', slot: 'quan', icon: 10166, setVisual: 'set_thien_su', gold: 0, gem: 850, stats: { hp: 130000, ki: 30000, hpPct: 10 }, maxSocket: 7, desc: 'Quần Thiên Sứ cấp 15 (#1051).' },
  gang_thien_su: { id: 'gang_thien_su', name: 'Găng Thiên Sứ', slot: 'gang', icon: 10168, setVisual: 'set_thien_su', gold: 0, gem: 950, stats: { attack: 12500, atkPct: 10 }, maxSocket: 7, desc: 'Găng Thiên Sứ cấp 15 (#1054).' },

  // Capsule, Nhẫn Thời Không & Phụ trợ
  capsule_vip: { id: 'capsule_vip', name: 'Viên Capsule Đặc Biệt', slot: 'consumable', action: 'open_capsule', stackable: false, icon: 1088, gold: 0, gem: 1000, desc: 'Dịch chuyển tức thời tới bất kỳ bản đồ nào đã khai mở (#194).' },
  nhan_thoi_khong: { id: 'nhan_thoi_khong', name: 'Nhẫn Thời Không Sai Lệch', slot: 'consumable', action: 'portal_prison', stackable: false, icon: 'vatpham/datanro/9067.png', gold: 0, gem: 90, desc: 'Nhẫn Thần Kaioshin dịch chuyển thẳng tới Tương Lai hoặc Hành Tinh Ngục Tù (#992).' },

  // Cải Trang, Ván Bay, Đeo Lưng, Pet & Aura
  ct_gohan_beast: { id: 'ct_gohan_beast', name: 'Cải Trang Gohan Beast', slot: 'caitrang', caitrangKey: 'gohan_beast', icon: 'nhanvat/caitrang/gohan_beast/avt.png', gold: 0, gem: 380, stats: { atkPct: 22, hpPct: 18, kiPct: 18, crit: 10 }, desc: 'Biến hình Gohan Beast tối thượng.' },
  ct_broly_lssj: { id: 'ct_broly_lssj', name: 'Cải Trang Siêu Xayda Broly', slot: 'caitrang', caitrangKey: 'broly_lssj', icon: 'nhanvat/caitrang/broly_lssj/avt.png', gold: 0, gem: 420, stats: { atkPct: 25, hpPct: 24, crit: 8 }, desc: 'Cải trang Broly Huyền Thoại (#1018).' },
  ct_black_rose: { id: 'ct_black_rose', name: 'Cải Trang Super Black Goku Rosé', slot: 'caitrang', caitrangKey: 'goku_black_rose', icon: 'nhanvat/caitrang/goku_black_rose/avt.png', gold: 0, gem: 550, stats: { atkPct: 28, hpPct: 20, kiPct: 22, crit: 14, tnsmPct: 15 }, desc: 'Hóa thân Black Goku SSJ Rosé (#1454).' },
  ct_xiao: { id: 'ct_xiao', name: 'Cải Trang Chiến Thần Xiao', slot: 'caitrang', caitrangKey: 'xiao', icon: 'nhanvat/caitrang/xiao/avt.png', gold: 0, gem: 320, stats: { atkPct: 18, hpPct: 15, kiPct: 15, speedPct: 12 }, desc: 'Cải trang đặc biệt tăng tốc chạy & sức đánh.' },
  ct_goku_black: { id: 'ct_goku_black', name: 'Cải Trang Black Goku', slot: 'caitrang', caitrangKey: 'goku_black', icon: 'nhanvat/caitrang/goku_black/avt.png', gold: 0, gem: 420, stats: { atkPct: 22, hpPct: 18, kiPct: 20, crit: 11 }, desc: 'Hóa thân Black Goku Tương Lai (#904).' },
  ct_ayaka: { id: 'ct_ayaka', name: 'Cải Trang Bạch Hạc Ayaka', slot: 'caitrang', caitrangKey: 'ayaka', icon: 'nhanvat/caitrang/ayaka/avt.png', gold: 0, gem: 360, stats: { atkPct: 20, hpPct: 16, kiPct: 18, speedPct: 14 }, desc: 'Cải trang kiếm khách Bạch Hạc tăng tốc & sát thương.' },
  ct_goku_ssj_god: { id: 'ct_goku_ssj_god', name: 'Cải Trang Goku Siêu Thần', slot: 'caitrang', caitrangKey: 'goku_ssj_god', icon: 'nhanvat/caitrang/goku_ssj_god/11062.png', gold: 0, gem: 450, stats: { atkPct: 24, hpPct: 20, kiPct: 20, crit: 12 }, desc: 'Biến thân Super Saiyan God rực lửa.' },
  '591': { ...TORI_ITEM_CATALOG['591'], caitrangKey: 'goku_ssj_god' },
  '629': { ...TORI_ITEM_CATALOG['629'], bossTexKey: 'fide_3' },
  '765': { ...TORI_ITEM_CATALOG['765'], caitrangKey: 'gohan_beast' },
  '876': { ...TORI_ITEM_CATALOG['876'], caitrangKey: 'gohan_beast' },
  '904': { ...TORI_ITEM_CATALOG['904'], caitrangKey: 'goku_black' },
  '1018': { ...TORI_ITEM_CATALOG['1018'], caitrangKey: 'broly_lssj' },
  '1019': { ...TORI_ITEM_CATALOG['1019'], caitrangKey: 'broly_lssj' },
  '1020': { ...TORI_ITEM_CATALOG['1020'], caitrangKey: 'broly_lssj' },
  '1362': { ...TORI_ITEM_CATALOG['1362'], caitrangKey: 'gohan_beast' },
  '1378': { ...TORI_ITEM_CATALOG['1378'], caitrangKey: 'hop_the_thuong_xayda' },
  '1379': { ...TORI_ITEM_CATALOG['1379'], caitrangKey: 'hop_the_thuong_namek' },
  '1384': { ...TORI_ITEM_CATALOG['1384'], caitrangKey: 'gohan_beast' },
  '1454': { ...TORI_ITEM_CATALOG['1454'], caitrangKey: 'goku_black_rose' },
  '1731': { ...TORI_ITEM_CATALOG['1731'], caitrangKey: 'goku_black_rose' },
  '1732': { ...TORI_ITEM_CATALOG['1732'], caitrangKey: 'goku_black' },
  vb_candauvan: { id: 'vb_candauvan', name: 'Cân Đẩu Vân Hoàng Kim', slot: 'vanbay', vanbayKey: 'candauvan', icon: 'vatpham/vanbay/candauvan/candauvan.png', gold: 200000, gem: 0, stats: { speedPct: 20 }, desc: 'Ván bay thần kỳ không tốn KI (#346).' },
  vb_phuonghoang: { id: 'vb_phuonghoang', name: 'Phượng Hoàng Lửa VIP', slot: 'vanbay', vanbayKey: 'phuong_hoang_lua', icon: 'vatpham/vanbay/phuong_hoang_lua/phuonghoanglua.png', gold: 0, gem: 250, stats: { speedPct: 30, atkPct: 6, hpPct: 6 }, desc: 'Thú cưỡi bay hồi phục HP/KI siêu nhanh.' },
  dl_kiem_vip: { id: 'dl_kiem_vip', name: 'Kiếm Ánh Sáng Ca Lích', slot: 'deolung', deolungKey: 'kiem_vip', frames: 7, icon: 'vatpham/vatphamgame/deo_lung/kiem_vip/icon.png', gold: 0, gem: 180, stats: { atkPct: 10, crit: 5 }, desc: 'Thanh bảo kiếm của Future Trunks.' },
  dl_canh_thien_than: { id: 'dl_canh_thien_than', name: 'Đôi Cánh Thiên Sứ', slot: 'deolung', deolungKey: 'canh_thien_than', frames: 4, icon: 'vatpham/vatphamgame/deo_lung/canh_thien_than/1.png', gold: 0, gem: 300, stats: { atkPct: 12, hpPct: 12, kiPct: 12, speedPct: 8 }, desc: 'Cánh thiên thần phát sáng tăng toàn diện chỉ số.' },
  pet_cho_vang: { id: 'pet_cho_vang', name: 'Pet Cún Vàng', slot: 'pet', petKey: 'cho_vang', nativeLeft: false, frames: ['6156','6157','6158','6159','6160','6161','6162'], icon: 'vatpham/vatphamgame/pet/cho_vang/6156.png', gold: 250000, gem: 0, stats: { tnsmPct: 12, hpPct: 6 }, desc: 'Linh thú đồng hành +12% TNSM.' },
  pet_ky_lan: { id: 'pet_ky_lan', name: 'Pet Kỳ Lân Thần Thú', slot: 'pet', petKey: 'ky_lan', nativeLeft: false, frames: ['7072','7073','7074','7075','7076','7077','7078'], icon: 'vatpham/vatphamgame/pet/ky_lan/7072.png', gold: 0, gem: 280, stats: { atkPct: 10, hpPct: 12, tnsmPct: 18 }, desc: 'Linh thú Kỳ Lân +18% TNSM.' },
  pet_meo_den: { id: 'pet_meo_den', name: 'Pet Mèo Đen Huyền Bí', slot: 'pet', petKey: 'meo_den', nativeLeft: false, frames: ['10877','10878','10879','10880','10881','10882','10883'], icon: 'vatpham/vatphamgame/pet/meo_den/10877.png', gold: 0, gem: 220, stats: { tnsmPct: 15, crit: 5 }, desc: 'Mèo đen +15% TNSM & +5% Chí mạng.' },
  pet_trau: { id: 'pet_trau', name: 'Pet Ngưu Ma Vương', slot: 'pet', petKey: 'trau', nativeLeft: false, frames: ['7482','7483','7484','7485','7486','7487','7488'], icon: 'vatpham/vatphamgame/pet/trau/7482.png', gold: 0, gem: 240, stats: { hpPct: 15, atkPct: 8 }, desc: 'Linh thú Trâu chiến +15% HP & +8% SĐ.' },
  pet_tuan_loc: { id: 'pet_tuan_loc', name: 'Pet Tuần Lộc Noel', slot: 'pet', petKey: 'tuan_loc', nativeLeft: false, frames: ['6680','6681','6682','6683','6684','6685','6686'], icon: 'vatpham/vatphamgame/pet/tuan_loc/6680.png', gold: 0, gem: 260, stats: { tnsmPct: 16, speedPct: 10 }, desc: 'Tuần Lộc +16% TNSM & +10% Tốc chạy.' },
  pet_zinba: { id: 'pet_zinba', name: 'Pet Sư Tử Zinba', slot: 'pet', petKey: 'zinba', nativeLeft: false, frames: ['25200','25201','25202','25203','25204','25205','25206','25207'], icon: 'vatpham/vatphamgame/pet/zinba/25200.png', gold: 0, gem: 320, stats: { atkPct: 14, hpPct: 10, tnsmPct: 16 }, desc: 'Vua Sư Tử Zinba +14% SĐ & +16% TNSM.' },
  aura_rong: { id: 'aura_rong', name: 'Hào Quang Rồng Thần', slot: 'aura', icon: 'gacha/aura.png', gold: 0, gem: 350, stats: { atkPct: 12, hpPct: 12, kiPct: 12, crit: 5 }, desc: 'Vòng hào quang Rồng Thần bao quanh chiến binh.' },

  // Alias DataNRO số học cho vật phẩm dùng trực tiếp
  '193': { ...TORI_ITEM_CATALOG['193'], slot: 'consumable', action: 'open_capsule' },
  '194': { ...TORI_ITEM_CATALOG['194'], slot: 'consumable', action: 'open_capsule' },
  '992': { ...TORI_ITEM_CATALOG['992'], slot: 'consumable', action: 'portal_prison' },
  '454': { ...TORI_ITEM_CATALOG['454'], slot: 'consumable', action: 'fusion' },
  '921': { ...TORI_ITEM_CATALOG['921'], slot: 'consumable', action: 'fusion2' },
  '568': { ...TORI_ITEM_CATALOG['568'], slot: 'consumable', action: 'hatch_detu' },
  '381': { ...TORI_ITEM_CATALOG['381'], slot: 'consumable', action: 'buff_atk' },
  '382': { ...TORI_ITEM_CATALOG['382'], slot: 'consumable', action: 'buff_hp' },
  '383': { ...TORI_ITEM_CATALOG['383'], slot: 'consumable', action: 'buff_ki' },
  '663': { ...TORI_ITEM_CATALOG['663'], slot: 'consumable', action: 'buff_atk' },
  '664': { ...TORI_ITEM_CATALOG['664'], slot: 'consumable', action: 'buff_hp' },
  '665': { ...TORI_ITEM_CATALOG['665'], slot: 'consumable', action: 'buff_ki' },
  '441': { ...TORI_ITEM_CATALOG['441'], slot: 'crystal', crystalStat: { atkPct: 5 } },
  '442': { ...TORI_ITEM_CATALOG['442'], slot: 'crystal', crystalStat: { kiPct: 5 } },
  '443': { ...TORI_ITEM_CATALOG['443'], slot: 'crystal', crystalStat: { hpPct: 5 } },
  '14': { ...TORI_ITEM_CATALOG['14'], slot: 'dragonball' },
  '15': { ...TORI_ITEM_CATALOG['15'], slot: 'dragonball' },
  '16': { ...TORI_ITEM_CATALOG['16'], slot: 'dragonball' },
  '17': { ...TORI_ITEM_CATALOG['17'], slot: 'dragonball' },
  '18': { ...TORI_ITEM_CATALOG['18'], slot: 'dragonball' },
  '19': { ...TORI_ITEM_CATALOG['19'], slot: 'dragonball' },
  '20': { ...TORI_ITEM_CATALOG['20'], slot: 'dragonball' },

  // Bông tai, Trứng, Dược phẩm, Pha lê, Ngọc Rồng
  bong_tai_c1: { id: 'bong_tai_c1', name: 'Bông Tai Porata (#454)', slot: 'consumable', action: 'fusion', stackable: false, icon: 3896, gold: 0, gem: 100, desc: 'Hợp thể với Đệ Tử nhân đôi sức mạnh (#454).' },
  bong_tai_c2: { id: 'bong_tai_c2', name: 'Bông Tai Porata Cấp 2 (#921)', slot: 'consumable', action: 'fusion2', stackable: false, icon: 'vatpham/vatphamgame/bongtai/bongtaic2.png', gold: 0, gem: 280, desc: 'Hợp thể cấp 2 cộng thêm +25% toàn chỉ số (#921).' },
  trung_de_tu: { id: 'trung_de_tu', name: 'Trứng Đệ Tử Mabư (#568)', slot: 'consumable', action: 'hatch_detu', stackable: true, icon: 4724, gold: 0, gem: 120, desc: 'Mở ra Đệ Tử Mabư chiến đấu cùng Sư Phụ.' },
  cuong_no: { id: 'cuong_no', name: 'Cuồng Nộ (#381)', slot: 'consumable', action: 'buff_atk', stackable: true, icon: 2754, gold: 0, gem: 5, desc: 'Tăng +100% Sức Đánh trong 10 phút (#381).' },
  bo_huyet: { id: 'bo_huyet', name: 'Bổ Huyết (#382)', slot: 'consumable', action: 'buff_hp', stackable: true, icon: 2755, gold: 0, gem: 5, desc: 'Tăng +100% HP tối đa trong 10 phút (#382).' },
  bo_khi: { id: 'bo_khi', name: 'Bổ Khí (#383)', slot: 'consumable', action: 'buff_ki', stackable: true, icon: 2756, gold: 0, gem: 5, desc: 'Tăng +100% KI tối đa trong 10 phút (#383).' },
  ve_quay: { id: 've_quay', name: 'Vé Quay Thượng Đế', slot: 'consumable', stackable: true, icon: 'vatpham/vatphamgame/ve_quay_npc_haidang/vequay.png', gold: 50000, gem: 5, desc: 'Dùng quay Vòng Quay May Mắn tại Lý Tiểu Nương / Đảo Kame.' },
  da_pha_le_dame: { id: 'da_pha_le_dame', name: 'Sao Pha Lê Sức Đánh', slot: 'crystal', stackable: true, icon: 3887, gold: 120000, gem: 0, crystalStat: { atkPct: 5 }, desc: 'Ép tại Bà Hạt Mít: +5% Sức Đánh mỗi viên (#441).' },
  da_pha_le_hp: { id: 'da_pha_le_hp', name: 'Sao Pha Lê Đỏ (HP)', slot: 'crystal', stackable: true, icon: 3889, gold: 100000, gem: 0, crystalStat: { hpPct: 5 }, desc: 'Ép tại Bà Hạt Mít: +5% HP mỗi viên (#443).' },
  da_pha_le_ki: { id: 'da_pha_le_ki', name: 'Sao Pha Lê Lam (KI)', slot: 'crystal', stackable: true, icon: 3888, gold: 100000, gem: 0, crystalStat: { kiPct: 5 }, desc: 'Ép tại Bà Hạt Mít: +5% KI mỗi viên (#442).' },
  nr_1s: { id: 'nr_1s', name: 'Ngọc Rồng 1 Sao', star: 1, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr1s.png', gold: 0, gem: 300, desc: 'Dùng viên 1 Sao khi đủ bộ 1★–7★ tại map hợp lệ để gọi Rồng Thần.' },
  nr_2s: { id: 'nr_2s', name: 'Ngọc Rồng 2 Sao', star: 2, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr2s.png', gold: 0, gem: 180, desc: 'Thu thập đủ 7 viên (bấm vào viên 1★ để gọi Rồng Thần).' },
  nr_3s: { id: 'nr_3s', name: 'Ngọc Rồng 3 Sao', star: 3, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr3s.png', gold: 0, gem: 90, desc: 'Thu thập đủ 7 viên (bấm vào viên 1★ để gọi Rồng Thần).' },
  nr_4s: { id: 'nr_4s', name: 'Ngọc Rồng 4 Sao', star: 4, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr4s.png', gold: 250000, gem: 0, desc: 'Ngọc Rồng 4 Sao kỷ vật của Goku (#17).' },
  nr_5s: { id: 'nr_5s', name: 'Ngọc Rồng 5 Sao', star: 5, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr5s.png', gold: 150000, gem: 0, desc: 'Thu thập đủ 7 viên (bấm vào viên 1★ để gọi Rồng Thần).' },
  nr_6s: { id: 'nr_6s', name: 'Ngọc Rồng 6 Sao', star: 6, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr6s.png', gold: 80000, gem: 0, desc: 'Thu thập đủ 7 viên (bấm vào viên 1★ để gọi Rồng Thần).' },
  nr_7s: { id: 'nr_7s', name: 'Ngọc Rồng 7 Sao', star: 7, dragonKind: 'earth', slot: 'dragonball', stackable: true, icon: 'vatpham/vatphamgame/ngocrong/nr7s.png', gold: 45000, gem: 0, desc: 'Thu thập đủ 7 viên (bấm vào viên 1★ để gọi Rồng Thần).' },
  nr_nm_1s: { id: 'nr_nm_1s', name: 'Ngọc Rồng Namek 1 Sao', star: 1, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2280.png', gold: 0, gem: 0, desc: 'Ngọc Namek 1★! Mang đủ 7 viên về Làng Mori gọi Porunga.' },
  nr_nm_2s: { id: 'nr_nm_2s', name: 'Ngọc Rồng Namek 2 Sao', star: 2, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2281.png', gold: 0, gem: 0, desc: 'Ngọc Namek 2★! Tự động bật cờ PK & khóa Capsule.' },
  nr_nm_3s: { id: 'nr_nm_3s', name: 'Ngọc Rồng Namek 3 Sao', star: 3, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2282.png', gold: 0, gem: 0, desc: 'Ngọc Namek 3★! Tự động bật cờ PK & khóa Capsule.' },
  nr_nm_4s: { id: 'nr_nm_4s', name: 'Ngọc Rồng Namek 4 Sao', star: 4, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2283.png', gold: 0, gem: 0, desc: 'Ngọc Namek 4★! Tự động bật cờ PK & khóa Capsule.' },
  nr_nm_5s: { id: 'nr_nm_5s', name: 'Ngọc Rồng Namek 5 Sao', star: 5, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2284.png', gold: 0, gem: 0, desc: 'Ngọc Namek 5★! Tự động bật cờ PK & khóa Capsule.' },
  nr_nm_6s: { id: 'nr_nm_6s', name: 'Ngọc Rồng Namek 6 Sao', star: 6, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2285.png', gold: 0, gem: 0, desc: 'Ngọc Namek 6★! Tự động bật cờ PK & khóa Capsule.' },
  nr_nm_7s: { id: 'nr_nm_7s', name: 'Ngọc Rồng Namek 7 Sao', star: 7, dragonKind: 'namek', slot: 'namek_ball', stackable: false, icon: 'vatpham/vatphamgame/ngocrong/2286.png', gold: 0, gem: 0, desc: 'Ngọc Namek 7★! Tự động bật cờ PK & khóa Capsule.' },
  '372': { ...TORI_ITEM_CATALOG['372'], slot: 'black_dragonball', star: 1, dragonKind: 'super', stackable: true, desc: 'Thu thập đủ 7 viên Ngọc Rồng Sao Đen (1★–7★), bấm viên 1★ để gọi Rồng Thần Siêu Cấp!' },
  '373': { ...TORI_ITEM_CATALOG['373'], slot: 'black_dragonball', star: 2, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng 2 Sao Đen (bấm viên 1★ Đen để triệu hồi Rồng Thần Siêu Cấp).' },
  '374': { ...TORI_ITEM_CATALOG['374'], slot: 'black_dragonball', star: 3, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng 3 Sao Đen (bấm viên 1★ Đen để triệu hồi Rồng Thần Siêu Cấp).' },
  '375': { ...TORI_ITEM_CATALOG['375'], slot: 'black_dragonball', star: 4, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng 4 Sao Đen (bấm viên 1★ Đen để triệu hồi Rồng Thần Siêu Cấp).' },
  '376': { ...TORI_ITEM_CATALOG['376'], slot: 'black_dragonball', star: 5, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng 5 Sao Đen (bấm viên 1★ Đen để triệu hồi Rồng Thần Siêu Cấp).' },
  '377': { ...TORI_ITEM_CATALOG['377'], slot: 'black_dragonball', star: 6, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng 6 Sao Đen (bấm viên 1★ Đen để triệu hồi Rồng Thần Siêu Cấp).' },
  '378': { ...TORI_ITEM_CATALOG['378'], slot: 'black_dragonball', star: 7, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng 7 Sao Đen (bấm viên 1★ Đen để triệu hồi Rồng Thần Siêu Cấp).' },
  '1015': { ...TORI_ITEM_CATALOG['1015'], slot: 'super_dragonball', star: 0, dragonKind: 'super', stackable: true, desc: 'Ngọc Rồng Siêu Cấp! Bấm Sử Dụng tại bản đồ ngoài trời để triệu hồi Rồng Thần Siêu Cấp.' },
  rada_namek: { id: 'rada_namek', name: 'Rađa Dò Ngọc Namek', slot: 'consumable', action: 'open_namek_radar', stackable: false, icon: 410, gold: 50000, gem: 0, desc: 'Dò tọa độ 7 viên Ngọc Rồng Namek rải rác khắp vũ trụ.' }
};

export const SHOP_TABS = [
  {
    key: 'AO_QUAN',
    label: 'Trang Bị',
    items: [
      '0', '6', '21', '27', '12',
      '1', '7', '22', '28', '57',
      '2', '8', '23', '29', '58',
      '555', '556', '562', '563', '561',
      '557', '558', '564', '565',
      '559', '560', '566', '567',
      '650', '651', '657', '658', '656',
      '652', '653', '659', '660',
      '654', '655', '661', '662',
      '1048', '1051', '1054', '1057', '1060',
      '1049', '1052', '1055', '1058', '1061',
      '1050', '1053', '1056', '1059', '1062'
    ]
  },
  {
    key: 'PHU_KIEN',
    label: 'Cải Trang',
    items: [
      '904', '1454', '1731', '1732', '1018', '1019', '1020',
      '1362', '1378', '1384', '629', '765', '876', '591',
      '282', '285', '405', '406', '407', '526', '528',
      'ct_gohan_beast', 'ct_broly_lssj', 'ct_black_rose', 'ct_xiao',
      '346', '347', '348', '349', '350', '351', '733', 'vb_candauvan', 'vb_phuonghoang',
      '467', '740', '741', 'dl_kiem_vip', 'dl_canh_thien_than',
      '892', '893', '942', 'pet_cho_vang', 'pet_ky_lan', 'aura_rong'
    ]
  },
  {
    key: 'DAC_BIET',
    label: 'Đặc Biệt',
    items: [
      '213', '214', '215', '216', '217',
      '298', '194', '992', '454', '921',
      '381', '382', '383', '384',
      '663', '664', '665', '666', '667',
      '441', '442', '443', '220', '221', '222',
      'trung_de_tu', 've_quay', '17', '18', '19', '20'
    ]
  }
];

export const NPC_SHOPS = {
  bunma: {
    title: 'CỬA HÀNG BUNMA (TRÁI ĐẤT)',
    subtitle: 'Trang bị Trái Đất Lv1-12 & Phụ kiện DataNRO',
    avt: 'nhanvat/npc/datanro/bunma/avt.png',
    tabs: [
      { key: 'TD_AO_QUAN', label: 'Áo - Quần', items: ['0', '33', '3', '34', '136', '137', '138', '139', '230', '231', '232', '233', '6', '35', '9', '36', '140', '141', '142', '143', '242', '243', '244', '245'] },
      { key: 'TD_PHU_KIEN', label: 'Găng - Giầy - Rađa', items: ['21', '37', '24', '38', '144', '145', '146', '147', '254', '255', '256', '257', '27', '39', '30', '40', '148', '149', '150', '151', '266', '267', '268', '269', '12', '57', '58', '59', '184', '185'] },
      { key: 'TD_DAC_BIET', label: 'Đặc Biệt', items: ['193', '194', '293', '298', '361', '346', '349', '381', '382', '383'] }
    ]
  },
  bunma_tl: {
    title: 'TIỆM BUNMA (TƯƠNG LAI)',
    subtitle: 'Vật phẩm sinh tồn & Trang bị Tương Lai',
    avt: 'nhanvat/npc/datanro/bunma_tl/avt.png',
    tabs: [
      { key: 'TL_GEAR', label: 'Thần Linh - Hủy Diệt', items: ['555', '556', '562', '563', '561', '650', '651', '657', '658', '656', '1362', '1378', '1384'] },
      { key: 'TL_SUPPLIES', label: 'Hỗ Trợ', items: ['298', '194', '992', '381', '382', '383', '384', '663', '664', 've_quay'] }
    ]
  },
  dende: {
    title: 'CỬA HÀNG DENDE (NAMẾC)',
    subtitle: 'Trang bị Namếc Lv1-12 & Phụ kiện DataNRO',
    avt: 'nhanvat/npc/datanro/dende/avt.png',
    tabs: [
      { key: 'NM_AO_QUAN', label: 'Áo - Quần', items: ['1', '41', '4', '42', '152', '153', '154', '155', '234', '235', '236', '237', '7', '43', '10', '44', '156', '157', '158', '159', '246', '247', '248', '249'] },
      { key: 'NM_PHU_KIEN', label: 'Găng - Giầy - Rađa', items: ['22', '45', '25', '46', '160', '161', '162', '163', '258', '259', '260', '261', '28', '47', '31', '48', '164', '165', '166', '167', '270', '271', '272', '273', '12', '57', '58', '59', '184', '185'] },
      { key: 'NM_DAC_BIET', label: 'Đặc Biệt', items: ['193', '194', '293', '298', '361', '347', '350', '381', '382', '383'] }
    ]
  },
  appule: {
    title: 'CỬA HÀNG APPULE (XAYDA)',
    subtitle: 'Trang bị Xayda Lv1-12 & Phụ kiện DataNRO',
    avt: 'nhanvat/npc/datanro/appule/avt.png',
    tabs: [
      { key: 'XD_AO_QUAN', label: 'Áo - Quần', items: ['2', '49', '5', '50', '168', '169', '170', '171', '238', '239', '240', '241', '8', '51', '11', '52', '172', '173', '174', '175', '250', '251', '252', '253'] },
      { key: 'XD_PHU_KIEN', label: 'Găng - Giầy - Rađa', items: ['23', '53', '26', '54', '176', '177', '178', '179', '262', '263', '264', '265', '29', '55', '32', '56', '180', '181', '182', '183', '274', '275', '276', '277', '12', '57', '58', '59', '184', '185'] },
      { key: 'XD_DAC_BIET', label: 'Đặc Biệt', items: ['193', '194', '297', '298', '361', '348', '351', '381', '382', '383'] }
    ]
  },
  santa: {
    title: 'CỬA HÀNG SANTA (VIP)',
    subtitle: 'Cải Trang, Ván Bay, Đeo Lưng & Thú Cưng Chính Hiệu',
    avt: 'nhanvat/npc/datanro/santa/avt.png',
    tabs: [
      { key: 'ST_CAITRANG', label: 'Cải Trang', items: ['ct_black_rose', 'ct_gohan_beast', 'ct_broly_lssj', 'ct_goku_ssj_god', 'ct_ayaka', 'ct_xiao', '904', '1454', '1731', '1732', '1018', '1019', '1020', '1362', '1378', '1384', '629', '765', '876', '591'] },
      { key: 'ST_PHUKIEN', label: 'Bay & Đeo Lưng', items: ['346', '347', '348', '349', '350', '351', '733', '467', '740', '741', 'dl_kiem_vip', 'dl_canh_thien_than', 'vb_candauvan', 'vb_phuonghoang', 'aura_rong'] },
      { key: 'ST_PET', label: 'Pet & Hợp Thể', items: ['pet_cho_vang', 'pet_ky_lan', 'pet_meo_den', 'pet_trau', 'pet_tuan_loc', 'pet_zinba', '892', '893', '942', '454', '921', 'trung_de_tu'] }
    ]
  },
  uron: {
    title: 'TIỆM URON (TRẠM TÀU VŨ TRỤ)',
    subtitle: 'Bùa Phép, Đậu Thần, Capsule & Ngọc Rồng',
    avt: 'nhanvat/npc/datanro/uron/avt.png',
    tabs: [
      { key: 'UR_BUA', label: 'Bùa & Hỗ Trợ', items: ['213', '214', '215', '216', '217', '381', '382', '383', '384', '298', '194', '992', '454', '921', 've_quay', 'trung_de_tu'] },
      { key: 'UR_PHALE', label: 'Pha Lê & Đá', items: ['441', '442', '443', '444', '445', '446', '447', '220', '221', '222', '223', '224'] },
      { key: 'UR_NGOCRONG', label: 'Ngọc Rồng & Thức Ăn', items: ['nr_1s', 'nr_2s', 'nr_3s', '17', '18', '19', '20', 'rada_namek', '663', '664', '665', '666', '667'] }
    ]
  },
  whis: {
    title: 'KHO BÁU THIÊN SỨ WHIS',
    subtitle: 'Trang bị Thần Linh, Hủy Diệt & Thiên Sứ Tối Thượng',
    avt: 'nhanvat/npc/npc_whis.png',
    tabs: [
      { key: 'WH_THANLINH', label: 'Thần Linh', items: ['555', '556', '562', '563', '561', '557', '558', '564', '565', '559', '560', '566', '567'] },
      { key: 'WH_HUYDIET', label: 'Hủy Diệt', items: ['650', '651', '657', '658', '656', '652', '653', '659', '660', '654', '655', '661', '662'] },
      { key: 'WH_THIENSU', label: 'Thiên Sứ', items: ['1048', '1051', '1054', '1057', '1060', '1049', '1052', '1055', '1058', '1061', '1050', '1053', '1056', '1059', '1062'] }
    ]
  }
};

export const STORY_QUESTS = [
  // -------------------- GIAI ĐOẠN 1: KHỞI ĐẦU TÂN THỦ --------------------
  {
    id: 1,
    era: 'Giai đoạn 1: Khởi đầu Tân Thủ',
    title: 'Bài học vỡ lòng nơi quê nhà',
    steps: [
      { type: 'kill', targetId: 'moc_nhan', count: 5, text: 'Đánh ngã 5 Mộc Nhân đầu làng' },
      { type: 'talk_elder', targetId: 'home_elder', count: 1, text: 'Về nhà báo cáo Trưởng Bối quê nhà', dialogReply: 'Khá lắm hậu bối! Đòn đấm căn bản của con đã vững. Giờ hãy ra ngoài làng săn Khủng Long nhặt 10 chiếc Đùi Gà mang về đây!' }
    ],
    desc: 'Thức tỉnh tại quê nhà với 1 chiêu Đấm căn bản duy nhất! Hãy ra ngoài làng (Làng Aru / Làng Kakarot / Làng Mori) đánh ngã 5 Mộc Nhân rồi quay vào nhà báo cáo Ông Gôhan / Ông Paragus / Ông Moori.',
    reward: { power: 2500, gold: 3000, gem: 10 }
  },
  {
    id: 2,
    era: 'Giai đoạn 1: Khởi đầu Tân Thủ',
    title: 'Thu thập 10 Đùi Gà',
    steps: [
      { type: 'pickup_meat', targetId: 'duiga_drop', count: 10, text: 'Đánh Khủng Long nhặt 10 Đùi Gà' },
      { type: 'talk_elder', targetId: 'home_elder', count: 1, text: 'Mang 10 Đùi Gà về báo cáo Trưởng Bối', dialogReply: 'Tốt lắm! Con đã biết tự sinh tồn. Hãy tiến sâu qua các cánh rừng để tìm gặp bậc Minh Sư của tộc ta học tuyệt kỹ chưởng khí!' }
    ],
    desc: 'Đánh bại bầy Khủng Long ngoài làng hoặc Đồi Hoa Cúc để nhặt đủ 10 chiếc Đùi Gà rơi trên đất, sau đó mang về nhà báo cáo Trưởng Bối.',
    reward: { power: 5500, gold: 8000, gem: 15, item: 'quan_cam' }
  },
  {
    id: 3,
    era: 'Giai đoạn 1: Khởi đầu Tân Thủ',
    title: 'Băng rừng bái kiến Minh Sư',
    steps: [
      { type: 'kill', targetId: 'lon_loi', count: 8, text: 'Hạ 8 Lợn Lòi trên đường băng rừng' },
      { type: 'kill', targetId: 'khung_long_me', count: 5, text: 'Hạ 5 Khủng Long Mẹ trong rừng sâu' },
      { type: 'talk_master', targetId: 'planet_master', count: 1, unlockSkill2: true, text: 'Bái sư Quy Lão Kame / Vua Vegeta / Trưởng Lão Guru', dialogReply: 'Khí chất phi phàm! Ta chính thức nhận con làm đệ tử và truyền thụ tuyệt kỹ Chưởng Khí trấn phái vào Ô Chiêu Số 2!' }
    ],
    desc: 'Vượt qua chuỗi bản đồ rừng (Đồi Hoa Cúc → Thung Lũng Tre → Rừng Nấm → Rừng Xương → Đảo Kame, hoặc TP. Vegeta / Đảo Guru) tiêu diệt Lợn Lòi & Khủng Long Mẹ để bái kiến Minh Sư học Chưởng Khí!',
    reward: { power: 14000, gold: 18000, gem: 20, item: 'gang_cam' }
  },
  {
    id: 4,
    era: 'Giai đoạn 1: Khởi đầu Tân Thủ',
    title: 'Hạ Tàu Pảy Pảy & Vượt Tháp Karin',
    steps: [
      { type: 'talk', targetId: 'bo_mong', count: 1, text: 'Qua Đông Karin hoặc Đồi Hoa Cúc tới Rừng Karin gặp Bò Mộng', dialogReply: 'Sát thủ Tàu Pảy Pảy đang hoành hành dưới chân tháp! Hãy leo lên Tháp Karin ngay giữa khu rừng này tỷ thí với Thần Mèo Karin trước!' },
      { type: 'kill', targetId: 'boss_than_meo', count: 1, text: 'Leo lên Tháp Karin thách đấu thắng Thần Mèo Karin' },
      { type: 'kill', targetId: 'tau_pay_pay', count: 1, text: 'Xuống Rừng Karin đánh bại Sát Thủ Tàu Pảy Pảy' },
      { type: 'talk', targetId: 'quy_lao_kame', count: 1, text: 'Về Đảo Kame báo tin cho Quy Lão Kame', dialogReply: 'Hạ gục Tàu Pảy Pảy và vượt qua Tháp Karin rồi ư! Quân đoàn Fide đang xâm lược Namếc và Xayda — hãy ra Trạm Tàu Vũ Trụ hội quân ngay!' }
    ],
    desc: 'Về Trái Đất (Namếc/Xayda bay qua Trạm Tàu Vũ Trụ), từ Đảo Kame qua Đông Karin hoặc từ Đồi Hoa Cúc bước vào Rừng Karin gặp Bò Mộng, leo Tháp Karin đánh thắng Thần Mèo Karin rồi xuống hạ Tàu Pảy Pảy!',
    reward: { power: 45000, gold: 45000, gem: 35, item: 'vb_candauvan' }
  },

  // -------------------- GIAI ĐOẠN 2: ĐẠI CHIẾN QUÂN ĐOÀN FIDE --------------------
  {
    id: 5,
    era: 'Giai đoạn 2: Đại chiến Quân đoàn Fide',
    title: 'Truy quét Kuku, Mập Đầu Đinh, Rambo',
    steps: [
      { type: 'kill', targetId: 'boss_kuku', count: 1, text: 'Bay sang Đảo Guru (Namếc) tiêu diệt Kuku' },
      { type: 'kill', targetId: 'boss_map_dau_dinh', count: 1, text: 'Bay sang TP. Vegeta (Xayda) hạ Mập Đầu Đinh' },
      { type: 'kill', targetId: 'boss_rambo', count: 1, text: 'Tiêu diệt Rambo tại TP. Vegeta (Xayda)' }
    ],
    desc: 'Liên minh 3 hành tinh! Hãy tới Trạm Tàu Vũ Trụ đáp phi thuyền qua lại giữa Hành tinh Namếc và Hành tinh Xayda để tiêu diệt bộ ba tay sai Kuku, Mập Đầu Đinh và Rambo!',
    reward: { power: 85000, gold: 75000, gem: 45, item: 'rada_cap1' }
  },
  {
    id: 6,
    era: 'Giai đoạn 2: Đại chiến Quân đoàn Fide',
    title: 'Đánh bại 5 Tiểu Đội Sát Thủ',
    steps: [
      { type: 'kill', targetId: 'tdst_so4', count: 1, text: 'Hạ Số 4 Guldo tại Vực Maima (Namếc)' },
      { type: 'kill', targetId: 'tdst_so3', count: 1, text: 'Hạ Số 3 Recoome tại Vực Maima' },
      { type: 'kill', targetId: 'tdst_so2_so1', count: 2, text: 'Hạ cặp đôi Burter & Jeice (Số 2 & Số 1)' },
      { type: 'kill', targetId: 'tdst_ginyu', count: 1, text: 'Đánh bại Đội Trưởng Ginyu' }
    ],
    desc: 'Tiểu Đội Sát Thủ Ginyu gồm 5 thành viên tinh nhuệ của Fide vừa đáp xuống Vực Maima (đi sang phải từ Đảo Guru - Namếc). Hãy đánh bại toàn bộ 5 thành viên của chúng!',
    reward: { power: 150000, gold: 110000, gem: 60 }
  },
  {
    id: 7,
    era: 'Giai đoạn 2: Đại chiến Quân đoàn Fide',
    title: 'Tiêu diệt Fide Đại Đế (3 Cấp)',
    steps: [
      { type: 'kill', targetId: 'fide_cap_1', count: 1, text: 'Đánh bại Fide Đại Đế Cấp 1 (Vực Maima)' },
      { type: 'kill', targetId: 'fide_cap_2', count: 1, text: 'Đánh bại Fide Đại Đế Cấp 2' },
      { type: 'kill', targetId: 'fide_cap_3', count: 1, text: 'Tiêu diệt Fide Đại Đế Hoàn Thiện (Cấp 3)' },
      { type: 'talk', targetId: 'truong_lao_guru', count: 1, text: 'Báo tin bình định Namếc cho Trưởng Lão Guru', dialogReply: 'Ác đế Fide đã bị tiêu diệt! Nhưng tại Trái Đất, hiểm họa Robot Sát Thủ của Tiến sĩ Kôrê đang trỗi dậy ở phía Nam Đảo Kame!' }
    ],
    desc: 'Quyết chiến sinh tử với Fide Đại Đế qua 3 cấp biến hình liên tiếp ngay tại Vực Maima (Hành tinh Namếc), sau đó báo tin chiến thắng cho Trưởng Lão Guru!',
    reward: { power: 260000, gold: 160000, gem: 80, item: 'nr_3s' }
  },

  // -------------------- GIAI ĐOẠN 3: HIỂM HỌA ROBOT VÀ XÊN BỌ HÙNG --------------------
  {
    id: 8,
    era: 'Giai đoạn 3: Hiểm họa Robot & Xên Bọ Hùng',
    title: 'Chặn đứng Android 19 & Dr. Kôrê',
    steps: [
      { type: 'kill', targetId: 'android_19', count: 1, text: 'Qua Nam Kame tới TP. Phía Đông hạ Android 19' },
      { type: 'kill', targetId: 'dr_kore', count: 1, text: 'Tiêu diệt Tiến sĩ Kôrê (Android 20)' }
    ],
    desc: 'Từ Đảo Kame đi sang nhánh phải qua Nam Kame → TP. Phía Đông & Thị Trấn Ginder để chặn đứng hai cỗ máy hút năng lượng Android 19 và Dr. Kôrê!',
    reward: { power: 360000, gold: 200000, gem: 90 }
  },
  {
    id: 9,
    era: 'Giai đoạn 3: Hiểm họa Robot & Xên Bọ Hùng',
    title: 'Bảo vệ Sân Sau Siêu Thị (Android 13-14-15)',
    steps: [
      { type: 'kill', targetId: 'android_15_14', count: 2, text: 'Bay tới Siêu Thị → Sân Sau hạ Android 15 & 14' },
      { type: 'kill', targetId: 'android_13', count: 1, text: 'Đánh bại Super Android 13' }
    ],
    desc: 'Từ Trạm Tàu Vũ Trụ bất kỳ, bay tới Siêu Thị Liên Hành Tinh rồi đi qua cổng phải sang Sân Sau Siêu Thị tiêu diệt bộ ba sát thủ Android 15, Android 14 và Super Android 13!',
    reward: { power: 480000, gold: 250000, gem: 100 }
  },
  {
    id: 10,
    era: 'Giai đoạn 3: Hiểm họa Robot & Xên Bọ Hùng',
    title: 'Quyết đấu Võ Đài Xên Bọ Hùng',
    steps: [
      { type: 'kill', targetId: 'pic_poc_kk', count: 3, text: 'Quét sạch nhóm Pic, Poc, King Kong (Thị Trấn Ginder)' },
      { type: 'kill', targetId: 'xen_con', count: 5, text: 'Tiêu diệt 5 Xên Con tại Võ Đài Xên' },
      { type: 'kill', targetId: 'xen_hoan_thien', count: 1, text: 'Đánh bại Xên Hoàn Thiện' },
      { type: 'kill', targetId: 'sieu_bo_hung', count: 1, text: 'Hủy diệt Siêu Bọ Hùng tại Võ Đài Xên!' }
    ],
    desc: 'Tiến qua Thị Trấn Ginder đánh bại nhóm Pic - Poc - King Kong, sau đó bước vào Võ Đài Xên Bọ Hùng quyết chiến với đàn Xên Con, Xên Hoàn Thiện và Siêu Bọ Hùng!',
    reward: { power: 750000, gold: 380000, gem: 140, item: 'bong_tai_c1' }
  },

  // -------------------- GIAI ĐOẠN 4: GIẢI CỨU TƯƠNG LAI --------------------
  {
    id: 11,
    era: 'Giai đoạn 4: Giải cứu Tương Lai',
    title: 'Cỗ Máy Thời Gian & Nhẫn Thời Không',
    steps: [
      { type: 'talk', targetId: 'calich', count: 1, text: 'Gặp Calích ở Vách Núi (Aru/Moori/Kakarot) sang Tương Lai', dialogReply: 'Thế giới Tương Lai của tôi đang bị Black Goku tàn phá! Hãy bước lên Cỗ Máy Thời Gian cùng tôi tiêu diệt hắn và đoạt lấy Nhẫn Thời Không!' },
      { type: 'kill', targetId: 'black_goku', count: 1, text: 'Đánh bại Black Goku tại Thế Giới Tương Lai' },
      { type: 'kill', targetId: 'super_black_goku', count: 1, text: 'Tiêu diệt Super Black Goku Rosé đoạt Nhẫn Thời Không!' }
    ],
    desc: 'Tìm gặp NPC Calích (Future Trunks) tại Vách Núi Aru / Vách Núi Moori / Vách Núi Kakarot để đi Cỗ Máy Thời Gian tới Tương Lai, hạ Black Goku & Super Black Goku đoạt Nhẫn Thời Không!',
    reward: { power: 1200000, gold: 550000, gem: 180, item: 'nhan_thoi_khong' }
  },

  // -------------------- GIAI ĐOẠN 5: KỶ NGUYÊN THẦN HỦY DIỆT & ĐA VŨ TRỤ --------------------
  {
    id: 12,
    era: 'Giai đoạn 5: Thần Hủy Diệt & Đa Vũ Trụ',
    title: 'Phi Thuyền Babidi & Hành Tinh Cold',
    steps: [
      { type: 'kill', targetId: 'boss_mabu', count: 1, text: 'Qua Nam Kame vào Đại Hội / Phi Thuyền Babidi thu phục Mabư' },
      { type: 'kill', targetId: 'boss_cooler', count: 1, text: 'Đáp Tàu Vũ Trụ tới Hành Tinh Cold chinh phạt BOSS Cooler' }
    ],
    desc: 'Từ Nam Kame vào Đại Hội Võ Thuật gặp Osin xuống Phi Thuyền Babidi thu phục Ma Nhân Mabư (nhận Trứng Đệ Tử!), sau đó đi Tàu Vũ Trụ tới Hành Tinh Cold hạ BOSS Cooler săn đồ Thần Linh!',
    reward: { power: 2000000, gold: 800000, gem: 250, item: 'trung_de_tu' }
  },
  {
    id: 13,
    era: 'Giai đoạn 5: Thần Hủy Diệt & Đa Vũ Trụ',
    title: 'Hành Tinh Bill & Ác Thần Cumber',
    steps: [
      { type: 'talk', targetId: 'whis', count: 1, text: 'Lên Tháp Karin → Thần Điện gặp Whis tới Hành Tinh Bill', dialogReply: 'Hoan nghênh chiến binh phàm trần đặt chân tới Hành tinh của Ngài Beerus! Hãy dùng Nhẫn Thời Không trong Hành Trang để trấn áp tên Xayda cổ đại Cumber ở Hành Tinh Ngục Tù!' },
      { type: 'kill', targetId: 'boss_cumber', count: 1, text: 'Dùng Nhẫn Thời Không tới Hành Tinh Ngục Tù hạ BOSS Cumber' },
      { type: 'shenron', targetId: 'shenron', count: 1, text: 'Tập hợp 7 Viên Ngọc Rồng & Triệu hồi Rồng Thần' }
    ],
    desc: 'Từ Tháp Karin bay lên Thần Điện gặp Thiên Sứ Whis tới Hành Tinh Bill tu luyện, mở Hành Trang bấm Sử Dụng [Nhẫn Thời Không] sang Hành Tinh Ngục Tù đánh bại Cumber và gọi Rồng Thần!',
    reward: { power: 5000000, gold: 2000000, gem: 500, item: 'ao_huy_diet' }
  }
];

// =========================================================================
// MẪU QUÁI VẬT & BOSS XUYÊN SUỐT 5 GIAI ĐOẠN (CÓ BIẾN HÌNH LIÊN TIẾP TRÊN CHIẾN TRƯỜNG!)
// =========================================================================
export const MONSTER_TEMPLATES = {
  "moc_nhan": {
    "id": "moc_nhan",
    "name": "Mộc Nhân",
    "dataNroId": 0,
    "renderType": "dummy",
    "idleTex": "nhanvat/quai/datanro/0/f0.png",
    "hitTex": "nhanvat/quai/datanro/0/f2.png",
    "frames": [
      "nhanvat/quai/datanro/0/f0.png",
      "nhanvat/quai/datanro/0/f1.png",
      "nhanvat/quai/datanro/0/f2.png",
      "nhanvat/quai/datanro/0/f3.png"
    ],
    "scale": 0.34,
    "hp": 120,
    "attack": 0,
    "exp": 65,
    "gold": 80,
    "speed": 0,
    "respawnSec": 3.0
  },
  "khung_long": {
    "id": "khung_long",
    "name": "Khủng Long",
    "dataNroId": 1,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/1/f0.png",
      "nhanvat/quai/datanro/1/f1.png",
      "nhanvat/quai/datanro/1/f2.png",
      "nhanvat/quai/datanro/1/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.36,
    "hp": 240,
    "attack": 10,
    "exp": 140,
    "gold": 160,
    "dropsMeat": true,
    "speed": 42
  },
  "lon_loi": {
    "id": "lon_loi",
    "name": "Lợn Lòi",
    "dataNroId": 2,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/2/f0.png",
      "nhanvat/quai/datanro/2/f1.png",
      "nhanvat/quai/datanro/2/f2.png",
      "nhanvat/quai/datanro/2/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.36,
    "hp": 560,
    "attack": 22,
    "exp": 320,
    "gold": 350,
    "speed": 48
  },
  "khung_long_me": {
    "id": "khung_long_me",
    "name": "Khủng Long Mẹ",
    "dataNroId": 4,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/4/f0.png",
      "nhanvat/quai/datanro/4/f1.png",
      "nhanvat/quai/datanro/4/f2.png",
      "nhanvat/quai/datanro/4/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 1100,
    "attack": 38,
    "exp": 620,
    "gold": 640,
    "dropsMeat": true,
    "speed": 46
  },
  "than_lan_xanh": {
    "id": "than_lan_xanh",
    "name": "Thằn Lằn Xanh",
    "dataNroId": 43,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/43/f0.png",
      "nhanvat/quai/datanro/43/f1.png",
      "nhanvat/quai/datanro/43/f2.png",
      "nhanvat/quai/datanro/43/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 28,
    "scale": 0.28,
    "hp": 1600,
    "attack": 46,
    "exp": 780,
    "gold": 720,
    "speed": 52
  },
  "quy_xuong": {
    "id": "quy_xuong",
    "name": "Quỷ Đất",
    "dataNroId": 3,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/3/f0.png",
      "nhanvat/quai/datanro/3/f1.png",
      "nhanvat/quai/datanro/3/f2.png",
      "nhanvat/quai/datanro/3/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.36,
    "hp": 1950,
    "attack": 58,
    "exp": 980,
    "gold": 880,
    "speed": 54
  },
  "khung_long_bay": {
    "id": "khung_long_bay",
    "name": "Thằn Lằn Bay",
    "dataNroId": 7,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/7/f0.png",
      "nhanvat/quai/datanro/7/f1.png",
      "nhanvat/quai/datanro/7/f2.png",
      "nhanvat/quai/datanro/7/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 34,
    "scale": 0.33,
    "hp": 1400,
    "attack": 42,
    "exp": 740,
    "gold": 680,
    "speed": 62
  },
  "lon_loi_me": {
    "id": "lon_loi_me",
    "name": "Lợn Lòi Mẹ",
    "dataNroId": 5,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/5/f0.png",
      "nhanvat/quai/datanro/5/f1.png",
      "nhanvat/quai/datanro/5/f2.png",
      "nhanvat/quai/datanro/5/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.32,
    "hp": 2400,
    "attack": 65,
    "exp": 1150,
    "gold": 960,
    "speed": 50
  },
  "quy_dat_me": {
    "id": "quy_dat_me",
    "name": "Quỷ Đất Mẹ",
    "dataNroId": 6,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/6/f0.png",
      "nhanvat/quai/datanro/6/f1.png",
      "nhanvat/quai/datanro/6/f2.png",
      "nhanvat/quai/datanro/6/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 2600,
    "attack": 70,
    "exp": 1220,
    "gold": 1020,
    "speed": 52
  },
  "phi_long": {
    "id": "phi_long",
    "name": "Phi Long",
    "dataNroId": 8,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/8/f0.png",
      "nhanvat/quai/datanro/8/f1.png",
      "nhanvat/quai/datanro/8/f2.png",
      "nhanvat/quai/datanro/8/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 32,
    "scale": 0.32,
    "hp": 1800,
    "attack": 55,
    "exp": 900,
    "gold": 820,
    "speed": 64
  },
  "quy_bay": {
    "id": "quy_bay",
    "name": "Quỷ Bay",
    "dataNroId": 9,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/9/f0.png",
      "nhanvat/quai/datanro/9/f1.png",
      "nhanvat/quai/datanro/9/f2.png",
      "nhanvat/quai/datanro/9/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 34,
    "scale": 0.33,
    "hp": 1950,
    "attack": 60,
    "exp": 950,
    "gold": 860,
    "speed": 64
  },
  "phi_long_me": {
    "id": "phi_long_me",
    "name": "Phi Long Mẹ",
    "dataNroId": 11,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/11/f0.png",
      "nhanvat/quai/datanro/11/f1.png",
      "nhanvat/quai/datanro/11/f2.png",
      "nhanvat/quai/datanro/11/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 32,
    "scale": 0.31,
    "hp": 4200,
    "attack": 110,
    "exp": 1900,
    "gold": 1500,
    "speed": 58
  },
  "oc_muon_hon": {
    "id": "oc_muon_hon",
    "name": "Ốc Mượn Hồn",
    "dataNroId": 13,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/13/f0.png",
      "nhanvat/quai/datanro/13/f1.png",
      "nhanvat/quai/datanro/13/f2.png",
      "nhanvat/quai/datanro/13/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.35,
    "hp": 3200,
    "attack": 62,
    "exp": 1100,
    "gold": 960,
    "speed": 52
  },
  "oc_sen": {
    "id": "oc_sen",
    "name": "Ốc Sên",
    "dataNroId": 14,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/14/f0.png",
      "nhanvat/quai/datanro/14/f1.png",
      "nhanvat/quai/datanro/14/f2.png",
      "nhanvat/quai/datanro/14/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.36,
    "hp": 3500,
    "attack": 75,
    "exp": 1450,
    "gold": 1180,
    "speed": 50
  },
  "heo_da_xanh": {
    "id": "heo_da_xanh",
    "name": "Heo Da Xanh",
    "dataNroId": 17,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/17/f0.png",
      "nhanvat/quai/datanro/17/f1.png",
      "nhanvat/quai/datanro/17/f2.png",
      "nhanvat/quai/datanro/17/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 4800,
    "attack": 120,
    "exp": 2100,
    "gold": 1650,
    "speed": 54
  },
  "heo_xayda": {
    "id": "heo_xayda",
    "name": "Heo Xayda",
    "dataNroId": 18,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/18/f0.png",
      "nhanvat/quai/datanro/18/f1.png",
      "nhanvat/quai/datanro/18/f2.png",
      "nhanvat/quai/datanro/18/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 3600,
    "attack": 85,
    "exp": 1600,
    "gold": 1350,
    "speed": 54
  },
  "heo_rung_me": {
    "id": "heo_rung_me",
    "name": "Heo Rừng Mẹ",
    "dataNroId": 19,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/19/f0.png",
      "nhanvat/quai/datanro/19/f1.png",
      "nhanvat/quai/datanro/19/f2.png",
      "nhanvat/quai/datanro/19/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.3,
    "hp": 12000,
    "attack": 180,
    "exp": 4200,
    "gold": 3200,
    "speed": 56
  },
  "alien": {
    "id": "alien",
    "name": "Alien",
    "dataNroId": 21,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/21/f0.png",
      "nhanvat/quai/datanro/21/f1.png",
      "nhanvat/quai/datanro/21/f2.png",
      "nhanvat/quai/datanro/21/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 30,
    "scale": 0.32,
    "hp": 12000,
    "attack": 220,
    "exp": 4800,
    "gold": 3600,
    "speed": 62
  },
  "bulon_ukulele": {
    "id": "bulon_ukulele",
    "name": "Bulon (Đảo Bulông)",
    "dataNroId": 22,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/22/f0.png",
      "nhanvat/quai/datanro/22/f1.png",
      "nhanvat/quai/datanro/22/f2.png",
      "nhanvat/quai/datanro/22/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 6000,
    "attack": 140,
    "exp": 2800,
    "gold": 2200,
    "speed": 56
  },
  "ukulele": {
    "id": "ukulele",
    "name": "Ukulele",
    "dataNroId": 23,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/23/f0.png",
      "nhanvat/quai/datanro/23/f1.png",
      "nhanvat/quai/datanro/23/f2.png",
      "nhanvat/quai/datanro/23/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 6500,
    "attack": 150,
    "exp": 3000,
    "gold": 2400,
    "speed": 56
  },
  "quy_map": {
    "id": "quy_map",
    "name": "Quỷ Mập",
    "dataNroId": 24,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/24/f0.png",
      "nhanvat/quai/datanro/24/f1.png",
      "nhanvat/quai/datanro/24/f2.png",
      "nhanvat/quai/datanro/24/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 9000,
    "attack": 175,
    "exp": 3600,
    "gold": 2800,
    "speed": 52
  },
  "tambourine": {
    "id": "tambourine",
    "name": "Tambourine",
    "dataNroId": 25,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/25/f0.png",
      "nhanvat/quai/datanro/25/f1.png",
      "nhanvat/quai/datanro/25/f2.png",
      "nhanvat/quai/datanro/25/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 32,
    "scale": 0.33,
    "hp": 20000,
    "attack": 260,
    "exp": 7200,
    "gold": 5400,
    "speed": 64
  },
  "khong_tac": {
    "id": "khong_tac",
    "name": "Không Tặc",
    "dataNroId": 31,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/31/f0.png",
      "nhanvat/quai/datanro/31/f1.png",
      "nhanvat/quai/datanro/31/f2.png",
      "nhanvat/quai/datanro/31/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 34,
    "scale": 0.3,
    "hp": 4500,
    "attack": 115,
    "exp": 2100,
    "gold": 1700,
    "speed": 62
  },
  "quy_dia_nguc": {
    "id": "quy_dia_nguc",
    "name": "Quỷ Địa Ngục",
    "dataNroId": 33,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/33/f0.png",
      "nhanvat/quai/datanro/33/f1.png",
      "nhanvat/quai/datanro/33/f2.png",
      "nhanvat/quai/datanro/33/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 32,
    "scale": 0.33,
    "hp": 14000,
    "attack": 240,
    "exp": 5600,
    "gold": 4200,
    "speed": 60
  },
  "linh_doc_nhan_mob": {
    "id": "linh_doc_nhan_mob",
    "name": "Lính Độc Nhãn",
    "dataNroId": 34,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/34/f0.png",
      "nhanvat/quai/datanro/34/f1.png",
      "nhanvat/quai/datanro/34/f2.png",
      "nhanvat/quai/datanro/34/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 22000,
    "attack": 280,
    "exp": 9000,
    "gold": 7500,
    "speed": 58
  },
  "soi_xam": {
    "id": "soi_xam",
    "name": "Sói Xám Hải Tặc",
    "dataNroId": 36,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/36/f0.png",
      "nhanvat/quai/datanro/36/f1.png",
      "nhanvat/quai/datanro/36/f2.png",
      "nhanvat/quai/datanro/36/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 28000,
    "attack": 320,
    "exp": 11000,
    "gold": 9200,
    "speed": 64
  },
  "robot_thep": {
    "id": "robot_thep",
    "name": "Robot Thép Độc Nhãn",
    "dataNroId": 38,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/38/f0.png",
      "nhanvat/quai/datanro/38/f1.png",
      "nhanvat/quai/datanro/38/f2.png",
      "nhanvat/quai/datanro/38/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.28,
    "hp": 35000,
    "attack": 360,
    "exp": 14000,
    "gold": 12000,
    "speed": 52
  },
  "nappa_fide": {
    "id": "nappa_fide",
    "name": "Chiến Binh Nappa",
    "dataNroId": 39,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/39/f0.png",
      "nhanvat/quai/datanro/39/f1.png",
      "nhanvat/quai/datanro/39/f2.png",
      "nhanvat/quai/datanro/39/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.32,
    "hp": 40000,
    "attack": 390,
    "exp": 16000,
    "gold": 14000,
    "speed": 60
  },
  "appule_mob": {
    "id": "appule_mob",
    "name": "Lính Appule",
    "dataNroId": 41,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/41/f0.png",
      "nhanvat/quai/datanro/41/f1.png",
      "nhanvat/quai/datanro/41/f2.png",
      "nhanvat/quai/datanro/41/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 52000,
    "attack": 440,
    "exp": 21000,
    "gold": 18000,
    "speed": 58
  },
  "quy_chim": {
    "id": "quy_chim",
    "name": "Quỷ Chim",
    "dataNroId": 50,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/50/f0.png",
      "nhanvat/quai/datanro/50/f1.png",
      "nhanvat/quai/datanro/50/f2.png",
      "nhanvat/quai/datanro/50/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 34,
    "scale": 0.29,
    "hp": 95000,
    "attack": 650,
    "exp": 42000,
    "gold": 36000,
    "speed": 66
  },
  "linh_vu_tru": {
    "id": "linh_vu_tru",
    "name": "Lính Vũ Trụ",
    "dataNroId": 53,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/53/f0.png",
      "nhanvat/quai/datanro/53/f1.png",
      "nhanvat/quai/datanro/53/f2.png",
      "nhanvat/quai/datanro/53/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 110000,
    "attack": 700,
    "exp": 48000,
    "gold": 40000,
    "speed": 62
  },
  "khi_dot": {
    "id": "khi_dot",
    "name": "Khỉ Lông Đen",
    "dataNroId": 54,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/54/f0.png",
      "nhanvat/quai/datanro/54/f1.png",
      "nhanvat/quai/datanro/54/f2.png",
      "nhanvat/quai/datanro/54/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 42000,
    "attack": 360,
    "exp": 18000,
    "gold": 16000,
    "speed": 62
  },
  "khi_giap_sat": {
    "id": "khi_giap_sat",
    "name": "Khỉ Giáp Sắt",
    "dataNroId": 55,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/55/f0.png",
      "nhanvat/quai/datanro/55/f1.png",
      "nhanvat/quai/datanro/55/f2.png",
      "nhanvat/quai/datanro/55/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 120000,
    "attack": 720,
    "exp": 56000,
    "gold": 48000,
    "speed": 62
  },
  "khi_long_do": {
    "id": "khi_long_do",
    "name": "Khỉ Lông Đỏ",
    "dataNroId": 56,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/56/f0.png",
      "nhanvat/quai/datanro/56/f1.png",
      "nhanvat/quai/datanro/56/f2.png",
      "nhanvat/quai/datanro/56/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 145000,
    "attack": 800,
    "exp": 68000,
    "gold": 56000,
    "speed": 64
  },
  "khi_long_vang": {
    "id": "khi_long_vang",
    "name": "Khỉ Lông Vàng",
    "dataNroId": 57,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/57/f0.png",
      "nhanvat/quai/datanro/57/f1.png",
      "nhanvat/quai/datanro/57/f2.png",
      "nhanvat/quai/datanro/57/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.31,
    "hp": 175000,
    "attack": 920,
    "exp": 82000,
    "gold": 70000,
    "speed": 66
  },
  "khi_long_xanh": {
    "id": "khi_long_xanh",
    "name": "Khỉ Lông Xanh",
    "dataNroId": 78,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/78/f0.png",
      "nhanvat/quai/datanro/78/f1.png",
      "nhanvat/quai/datanro/78/f2.png",
      "nhanvat/quai/datanro/78/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.32,
    "hp": 220000,
    "attack": 1050,
    "exp": 110000,
    "gold": 92000,
    "speed": 66
  },
  "tai_tim": {
    "id": "tai_tim",
    "name": "Tai Tím",
    "dataNroId": 66,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/66/f0.png",
      "nhanvat/quai/datanro/66/f1.png",
      "nhanvat/quai/datanro/66/f2.png",
      "nhanvat/quai/datanro/66/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 160000,
    "attack": 880,
    "exp": 76000,
    "gold": 64000,
    "speed": 62
  },
  "kado": {
    "id": "kado",
    "name": "Kado (Rừng Băng)",
    "dataNroId": 68,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/68/f0.png",
      "nhanvat/quai/datanro/68/f1.png",
      "nhanvat/quai/datanro/68/f2.png",
      "nhanvat/quai/datanro/68/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 150000,
    "attack": 860,
    "exp": 75000,
    "gold": 65000,
    "speed": 62
  },
  "da_xanh": {
    "id": "da_xanh",
    "name": "Da Xanh (Cold)",
    "dataNroId": 69,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/69/f0.png",
      "nhanvat/quai/datanro/69/f1.png",
      "nhanvat/quai/datanro/69/f2.png",
      "nhanvat/quai/datanro/69/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 30,
    "scale": 0.29,
    "hp": 190000,
    "attack": 980,
    "exp": 92000,
    "gold": 78000,
    "speed": 66
  },
  "vua_bach_tuoc": {
    "id": "vua_bach_tuoc",
    "name": "Bạch Tuộc Kho Báu (#71)",
    "dataNroId": 71,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/71/f0.png",
      "nhanvat/quai/datanro/71/f1.png",
      "nhanvat/quai/datanro/71/f2.png",
      "nhanvat/quai/datanro/71/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.3,
    "hp": 65000,
    "attack": 480,
    "exp": 32000,
    "gold": 28000,
    "speed": 56
  },
  "vua_hai_tac": {
    "id": "vua_hai_tac",
    "name": "Vua Hải Tặc (#77)",
    "dataNroId": 77,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/77/f0.png",
      "nhanvat/quai/datanro/77/f1.png",
      "nhanvat/quai/datanro/77/f2.png",
      "nhanvat/quai/datanro/77/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.29,
    "hp": 320000,
    "attack": 1350,
    "exp": 260000,
    "gold": 300000,
    "speed": 62,
    "respawnSec": 14
  },
  "robot_bao_ve": {
    "id": "robot_bao_ve",
    "name": "Chiến Binh Hải Tặc (#72)",
    "dataNroId": 72,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/72/f0.png",
      "nhanvat/quai/datanro/72/f1.png",
      "nhanvat/quai/datanro/72/f2.png",
      "nhanvat/quai/datanro/72/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.3,
    "hp": 195000,
    "attack": 980,
    "exp": 110000,
    "gold": 95000,
    "speed": 60
  },
  "kawazu": {
    "id": "kawazu",
    "name": "Kawazu (Khí Gas)",
    "dataNroId": 73,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/73/f0.png",
      "nhanvat/quai/datanro/73/f1.png",
      "nhanvat/quai/datanro/73/f2.png",
      "nhanvat/quai/datanro/73/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.33,
    "hp": 50000,
    "attack": 420,
    "exp": 24000,
    "gold": 20000,
    "speed": 64
  },
  "kinkarn": {
    "id": "kinkarn",
    "name": "Kinkarn (Khí Gas)",
    "dataNroId": 74,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/74/f0.png",
      "nhanvat/quai/datanro/74/f1.png",
      "nhanvat/quai/datanro/74/f2.png",
      "nhanvat/quai/datanro/74/f3.png"
    ],
    "nativeLeft": true,
    "scale": 0.33,
    "hp": 55000,
    "attack": 460,
    "exp": 26000,
    "gold": 22000,
    "speed": 64
  },
  "arbee": {
    "id": "arbee",
    "name": "Arbee (Khí Gas)",
    "dataNroId": 75,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/75/f0.png",
      "nhanvat/quai/datanro/75/f1.png",
      "nhanvat/quai/datanro/75/f2.png",
      "nhanvat/quai/datanro/75/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 34,
    "scale": 0.33,
    "hp": 60000,
    "attack": 500,
    "exp": 28000,
    "gold": 24000,
    "speed": 66
  },
  "quy_do_dia_nguc": {
    "id": "quy_do_dia_nguc",
    "name": "Quỷ Đỏ Địa Ngục (#88)",
    "dataNroId": 88,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/88/f0.png",
      "nhanvat/quai/datanro/88/f1.png",
      "nhanvat/quai/datanro/88/f2.png",
      "nhanvat/quai/datanro/88/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.33,
    "hp": 210000,
    "attack": 1020,
    "exp": 105000,
    "gold": 90000,
    "speed": 62
  },
  "quy_xanh_dia_nguc": {
    "id": "quy_xanh_dia_nguc",
    "name": "Quỷ Xanh Địa Ngục (#89)",
    "dataNroId": 89,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/89/f0.png",
      "nhanvat/quai/datanro/89/f1.png",
      "nhanvat/quai/datanro/89/f2.png",
      "nhanvat/quai/datanro/89/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.33,
    "hp": 240000,
    "attack": 1120,
    "exp": 120000,
    "gold": 105000,
    "speed": 62
  },
  "boss_than_meo": {
    "id": "boss_than_meo",
    "name": "Thần Mèo Karin (Thách Đấu)",
    "renderType": "frames",
    "frames": [
      "nhanvat/npc/than_meo_karin.png"
    ],
    "nativeLeft": true,
    "isBoss": true,
    "scale": 0.31,
    "hp": 4500,
    "attack": 85,
    "exp": 4500,
    "gold": 6000,
    "speed": 58,
    "respawnSec": 8
  },
  "tau_pay_pay": {
    "id": "tau_pay_pay",
    "name": "Sát Thủ Tàu Pảy Pảy",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/tau_pay_pay.png"
    ],
    "nativeLeft": true,
    "isBoss": true,
    "scale": 0.32,
    "hp": 6200,
    "attack": 110,
    "exp": 6500,
    "gold": 8500,
    "speed": 65,
    "respawnSec": 8
  },
  "boss_kuku": {
    "id": "boss_kuku",
    "name": "BOSS Kuku",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/kuku/f0.png",
      "nhanvat/quai/boss/kuku/f1.png",
      "nhanvat/quai/boss/kuku/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.34,
    "hp": 12000,
    "attack": 160,
    "exp": 12000,
    "gold": 15000,
    "speed": 68,
    "respawnSec": 10
  },
  "boss_map_dau_dinh": {
    "id": "boss_map_dau_dinh",
    "name": "BOSS Mập Đầu Đinh",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/map_dau_dinh/f0.png",
      "nhanvat/quai/boss/map_dau_dinh/f1.png",
      "nhanvat/quai/boss/map_dau_dinh/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 18000,
    "attack": 220,
    "exp": 18000,
    "gold": 22000,
    "speed": 66,
    "respawnSec": 10
  },
  "boss_rambo": {
    "id": "boss_rambo",
    "name": "BOSS Rambo",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/rambo/f0.png",
      "nhanvat/quai/boss/rambo/f1.png",
      "nhanvat/quai/boss/rambo/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 22000,
    "attack": 260,
    "exp": 22000,
    "gold": 26000,
    "speed": 70,
    "respawnSec": 10
  },
  "tdst_so4": {
    "id": "tdst_so4",
    "name": "Số 4 Guldo (TDST)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/tdst_so4/f0.png",
      "nhanvat/quai/boss/tdst_so4/f1.png",
      "nhanvat/quai/boss/tdst_so4/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.34,
    "hp": 28000,
    "attack": 290,
    "exp": 28000,
    "gold": 32000,
    "speed": 72,
    "respawnSec": 12
  },
  "tdst_so3": {
    "id": "tdst_so3",
    "name": "Số 3 Recoome (TDST)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/tdst_so3/f0.png",
      "nhanvat/quai/boss/tdst_so3/f1.png",
      "nhanvat/quai/boss/tdst_so3/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 35000,
    "attack": 340,
    "exp": 34000,
    "gold": 38000,
    "speed": 72,
    "respawnSec": 12
  },
  "tdst_so2": {
    "id": "tdst_so2",
    "questTargetId": "tdst_so2_so1",
    "name": "Số 2 Burter (TDST)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/tdst_so2/f0.png",
      "nhanvat/quai/boss/tdst_so2/f1.png",
      "nhanvat/quai/boss/tdst_so2/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 42000,
    "attack": 390,
    "exp": 40000,
    "gold": 44000,
    "speed": 78,
    "respawnSec": 12
  },
  "tdst_so2_so1": {
    "id": "tdst_so2_so1",
    "name": "Số 1 Jeice (TDST)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/tdst_so1/f0.png",
      "nhanvat/quai/boss/tdst_so1/f1.png",
      "nhanvat/quai/boss/tdst_so1/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 42000,
    "attack": 390,
    "exp": 40000,
    "gold": 44000,
    "speed": 76,
    "respawnSec": 12
  },
  "tdst_ginyu": {
    "id": "tdst_ginyu",
    "name": "Đội Trưởng Ginyu (TDST)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/tdst_ginyu/f0.png",
      "nhanvat/quai/boss/tdst_ginyu/f1.png",
      "nhanvat/quai/boss/tdst_ginyu/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.36,
    "hp": 55000,
    "attack": 460,
    "exp": 56000,
    "gold": 60000,
    "speed": 78,
    "respawnSec": 12
  },
  "fide_cap_1": {
    "id": "fide_cap_1",
    "name": "Fide Đại Đế (Cấp 1)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/fide_1/f0.png",
      "nhanvat/quai/boss/fide_1/f1.png",
      "nhanvat/quai/boss/fide_1/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.34,
    "hp": 65000,
    "attack": 520,
    "exp": 65000,
    "gold": 75000,
    "speed": 72,
    "nextForm": "fide_cap_2",
    "respawnSec": 14
  },
  "fide_cap_2": {
    "id": "fide_cap_2",
    "name": "Fide Đại Đế (Cấp 2)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/fide_2/f0.png",
      "nhanvat/quai/boss/fide_2/f1.png",
      "nhanvat/quai/boss/fide_2/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.36,
    "hp": 85000,
    "attack": 650,
    "exp": 90000,
    "gold": 95000,
    "speed": 76,
    "nextForm": "fide_cap_3",
    "respawnSec": 14
  },
  "fide_cap_3": {
    "id": "fide_cap_3",
    "name": "Fide Đại Đế Hoàn Thiện (Cấp 3)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/fide_dai_de.png"
    ],
    "nativeLeft": true,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.38,
    "hp": 115000,
    "attack": 820,
    "exp": 135000,
    "gold": 140000,
    "speed": 80,
    "respawnSec": 14
  },
  "android_19": {
    "id": "android_19",
    "name": "BOSS Android 19",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/android_19/f0.png",
      "nhanvat/quai/boss/android_19/f1.png",
      "nhanvat/quai/boss/android_19/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.34,
    "hp": 72000,
    "attack": 540,
    "exp": 62000,
    "gold": 70000,
    "speed": 70,
    "respawnSec": 12
  },
  "dr_kore": {
    "id": "dr_kore",
    "name": "BOSS Tiến Sĩ Kôrê (Android 20)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/dr_kore/f0.png",
      "nhanvat/quai/boss/dr_kore/f1.png",
      "nhanvat/quai/boss/dr_kore/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.34,
    "hp": 82000,
    "attack": 600,
    "exp": 74000,
    "gold": 85000,
    "speed": 72,
    "respawnSec": 12
  },
  "android_15_14": {
    "id": "android_15_14",
    "name": "BOSS Android 15",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/android_15/f0.png",
      "nhanvat/quai/boss/android_15/f1.png",
      "nhanvat/quai/boss/android_15/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 95000,
    "attack": 680,
    "exp": 88000,
    "gold": 95000,
    "speed": 76,
    "respawnSec": 12
  },
  "android_14": {
    "id": "android_14",
    "questTargetId": "android_15_14",
    "name": "BOSS Android 14",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/android_14/f0.png",
      "nhanvat/quai/boss/android_14/f1.png",
      "nhanvat/quai/boss/android_14/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 95000,
    "attack": 680,
    "exp": 88000,
    "gold": 95000,
    "speed": 76,
    "respawnSec": 12
  },
  "android_13": {
    "id": "android_13",
    "name": "BOSS Super Android 13",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/android_13/f0.png",
      "nhanvat/quai/boss/android_13/f1.png",
      "nhanvat/quai/boss/android_13/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "xanh",
    "scale": 0.37,
    "hp": 135000,
    "attack": 880,
    "exp": 145000,
    "gold": 150000,
    "speed": 80,
    "respawnSec": 14
  },
  "boss_pic": {
    "id": "boss_pic",
    "questTargetId": "pic_poc_kk",
    "name": "BOSS Pic (Thị Trấn Ginder)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/pic/f0.png",
      "nhanvat/quai/boss/pic/f1.png",
      "nhanvat/quai/boss/pic/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 88000,
    "attack": 620,
    "exp": 80000,
    "gold": 85000,
    "speed": 75,
    "respawnSec": 10
  },
  "boss_poc": {
    "id": "boss_poc",
    "questTargetId": "pic_poc_kk",
    "name": "BOSS Poc (Thị Trấn Ginder)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/poc/f0.png",
      "nhanvat/quai/boss/poc/f1.png",
      "nhanvat/quai/boss/poc/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.35,
    "hp": 88000,
    "attack": 620,
    "exp": 80000,
    "gold": 85000,
    "speed": 75,
    "respawnSec": 10
  },
  "pic_poc_kk": {
    "id": "pic_poc_kk",
    "name": "BOSS King Kong (Thị Trấn Ginder)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/king_kong/f0.png",
      "nhanvat/quai/boss/king_kong/f1.png",
      "nhanvat/quai/boss/king_kong/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.37,
    "hp": 105000,
    "attack": 700,
    "exp": 95000,
    "gold": 95000,
    "speed": 74,
    "respawnSec": 10
  },
  "xen_con": {
    "id": "xen_con",
    "name": "Xên Con Cấp 1",
    "dataNroId": 58,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/58/f0.png",
      "nhanvat/quai/datanro/58/f1.png",
      "nhanvat/quai/datanro/58/f2.png",
      "nhanvat/quai/datanro/58/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 45000,
    "attack": 420,
    "exp": 48000,
    "gold": 52000,
    "speed": 84
  },
  "xen_con_2": {
    "id": "xen_con_2",
    "questTargetId": "xen_con",
    "name": "Xên Con Cấp 2 (Tương Lai)",
    "dataNroId": 59,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/59/f0.png",
      "nhanvat/quai/datanro/59/f1.png",
      "nhanvat/quai/datanro/59/f2.png",
      "nhanvat/quai/datanro/59/f3.png"
    ],
    "nativeLeft": false,
    "scale": 0.34,
    "hp": 62000,
    "attack": 520,
    "exp": 62000,
    "gold": 68000,
    "speed": 86
  },
  "xen_hoan_thien": {
    "id": "xen_hoan_thien",
    "name": "Xên Bọ Hung Hoàn Thiện",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/xen_1/f0.png",
      "nhanvat/quai/boss/xen_1/f1.png",
      "nhanvat/quai/boss/xen_1/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.36,
    "hp": 145000,
    "attack": 920,
    "exp": 165000,
    "gold": 175000,
    "speed": 78,
    "nextForm": "sieu_bo_hung",
    "respawnSec": 14
  },
  "sieu_bo_hung": {
    "id": "sieu_bo_hung",
    "name": "BOSS Siêu Bọ Hùng",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/xen_hoan_thien.png"
    ],
    "nativeLeft": true,
    "isBoss": true,
    "auraColor": "xanh",
    "scale": 0.4,
    "hp": 220000,
    "attack": 1150,
    "exp": 260000,
    "gold": 280000,
    "speed": 82,
    "respawnSec": 16
  },
  "black_goku": {
    "id": "black_goku",
    "name": "BOSS Black Goku",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/black_goku/f0.png",
      "nhanvat/quai/boss/black_goku/f1.png",
      "nhanvat/quai/boss/black_goku/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.36,
    "hp": 260000,
    "attack": 1250,
    "exp": 320000,
    "gold": 350000,
    "speed": 82,
    "nextForm": "super_black_goku",
    "respawnSec": 15
  },
  "super_black_goku": {
    "id": "super_black_goku",
    "name": "BOSS Super Black Goku Rosé",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/super_black_goku/f0.png",
      "nhanvat/quai/boss/super_black_goku/f1.png",
      "nhanvat/quai/boss/super_black_goku/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.38,
    "hp": 360000,
    "attack": 1550,
    "exp": 480000,
    "gold": 520000,
    "speed": 86,
    "respawnSec": 16
  },
  "boss_mabu": {
    "id": "boss_mabu",
    "name": "BOSS Ma Nhân Mabư (Phi Thuyền Babidi)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/mabu/f0.png",
      "nhanvat/quai/boss/mabu/f1.png",
      "nhanvat/quai/boss/mabu/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.36,
    "hp": 320000,
    "attack": 1400,
    "exp": 390000,
    "gold": 440000,
    "speed": 80,
    "respawnSec": 16
  },
  "boss_cooler": {
    "id": "boss_cooler",
    "name": "BOSS Cooler Hoàn Thiện (Cold)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/cooler_boss.png"
    ],
    "nativeLeft": true,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.38,
    "hp": 420000,
    "attack": 1650,
    "exp": 560000,
    "gold": 620000,
    "speed": 84,
    "respawnSec": 18
  },
  "boss_cumber": {
    "id": "boss_cumber",
    "name": "ÁC THẦN XAYDA CUMBER",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/cumber_boss.png"
    ],
    "nativeLeft": true,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.41,
    "hp": 650000,
    "attack": 2200,
    "exp": 1200000,
    "gold": 1200000,
    "speed": 86,
    "respawnSec": 20
  },
  "boss_broly": {
    "id": "boss_broly",
    "name": "Siêu Xayda Huyền Thoại Broly",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/super_broly/f0.png",
      "nhanvat/quai/boss/super_broly/f1.png",
      "nhanvat/quai/boss/super_broly/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "xanh",
    "scale": 0.37,
    "hp": 195000,
    "attack": 1020,
    "exp": 210000,
    "gold": 230000,
    "speed": 78,
    "respawnSec": 15
  },
  "doc_nhan_tuong": {
    "id": "doc_nhan_tuong",
    "name": "Trung Úy Trắng (Doanh Trại)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/trung_uy_trang/f0.png",
      "nhanvat/quai/boss/trung_uy_trang/f1.png",
      "nhanvat/quai/boss/trung_uy_trang/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.3,
    "hp": 120000,
    "attack": 780,
    "exp": 120000,
    "gold": 140000,
    "speed": 74,
    "respawnSec": 14
  },
  "tuong_xanh_lo": {
    "id": "tuong_xanh_lo",
    "name": "Trung Úy Xanh Lơ (Kho Báu)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/trung_uy_xanh_lo/f0.png",
      "nhanvat/quai/boss/trung_uy_xanh_lo/f1.png",
      "nhanvat/quai/boss/trung_uy_xanh_lo/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.29,
    "hp": 150000,
    "attack": 860,
    "exp": 155000,
    "gold": 180000,
    "speed": 76,
    "respawnSec": 14
  },
  "hatchiyack": {
    "id": "hatchiyack",
    "name": "Hirudegarn / Hatchiyack Khổng Lồ (#76)",
    "dataNroId": 76,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/76/f0.png",
      "nhanvat/quai/datanro/76/f1.png",
      "nhanvat/quai/datanro/76/f2.png",
      "nhanvat/quai/datanro/76/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.28,
    "hp": 280000,
    "attack": 1350,
    "exp": 320000,
    "gold": 380000,
    "speed": 50,
    "respawnSec": 16
  },
  "dr_lychee": {
    "id": "dr_lychee",
    "name": "BOSS Bác Sĩ Lychee (Khí Gas)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/dr_lychee/f0.png",
      "nhanvat/quai/boss/dr_lychee/f1.png",
      "nhanvat/quai/boss/dr_lychee/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.35,
    "hp": 180000,
    "attack": 950,
    "exp": 190000,
    "gold": 210000,
    "speed": 72,
    "respawnSec": 14
  },
  "may_do_suc_manh": {
    "id": "may_do_suc_manh",
    "name": "Máy Đo Sức Mạnh (#94)",
    "dataNroId": 94,
    "renderType": "dummy",
    "idleTex": "nhanvat/quai/datanro/38/f0.png",
    "hitTex": "nhanvat/quai/datanro/38/f2.png",
    "frames": [
      "nhanvat/quai/datanro/38/f0.png",
      "nhanvat/quai/datanro/38/f1.png",
      "nhanvat/quai/datanro/38/f2.png",
      "nhanvat/quai/datanro/38/f3.png"
    ],
    "scale": 0.28,
    "hp": 5000000,
    "attack": 0,
    "exp": 45000,
    "gold": 15000,
    "speed": 0,
    "respawnSec": 2.0
  },
  "voi_chin_nga": {
    "id": "voi_chin_nga",
    "name": "Gấu Tướng Cướp (Ngũ Hành Sơn)",
    "dataNroId": 77,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/77/f0.png",
      "nhanvat/quai/datanro/77/f1.png",
      "nhanvat/quai/datanro/77/f2.png",
      "nhanvat/quai/datanro/77/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "scale": 0.26,
    "hp": 320000,
    "attack": 1450,
    "exp": 220000,
    "gold": 260000,
    "speed": 62,
    "respawnSec": 16
  },
  "ga_chin_cua": {
    "id": "ga_chin_cua",
    "name": "Taburine Đỏ (Ngũ Hành Sơn)",
    "dataNroId": 79,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/79/f0.png",
      "nhanvat/quai/datanro/79/f1.png",
      "nhanvat/quai/datanro/79/f2.png",
      "nhanvat/quai/datanro/79/f3.png"
    ],
    "nativeLeft": false,
    "mobType": 4,
    "flyOffset": 34,
    "scale": 0.33,
    "hp": 165000,
    "attack": 940,
    "exp": 92000,
    "gold": 85000,
    "speed": 68
  },
  "copy_vegeta": {
    "id": "copy_vegeta",
    "name": "BOSS Nhân Bản Copy-Vegeta",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/super_black_goku/f0.png",
      "nhanvat/quai/boss/super_black_goku/f1.png",
      "nhanvat/quai/boss/super_black_goku/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.36,
    "hp": 380000,
    "attack": 1600,
    "exp": 340000,
    "gold": 360000,
    "speed": 84,
    "respawnSec": 16
  },
  "hirudegarn": {
    "id": "hirudegarn",
    "name": "MA THẦN HIRUDEGARN (Địa Ngục)",
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/boss/cooler/f0.png",
      "nhanvat/quai/boss/cooler/f1.png",
      "nhanvat/quai/boss/cooler/f2.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "tim",
    "scale": 0.38,
    "hp": 520000,
    "attack": 1950,
    "exp": 580000,
    "gold": 600000,
    "speed": 80,
    "respawnSec": 18
  },
  "abo_kado": {
    "id": "abo_kado",
    "name": "BOSS Chiến Binh Abo (#67)",
    "dataNroId": 67,
    "renderType": "frames",
    "frames": [
      "nhanvat/quai/datanro/67/f0.png",
      "nhanvat/quai/datanro/67/f1.png",
      "nhanvat/quai/datanro/67/f2.png",
      "nhanvat/quai/datanro/67/f3.png"
    ],
    "nativeLeft": false,
    "isBoss": true,
    "auraColor": "xanh",
    "scale": 0.34,
    "hp": 350000,
    "attack": 1480,
    "exp": 310000,
    "gold": 340000,
    "speed": 78,
    "respawnSec": 16
  }
};

export const MAPS_CONFIG = [
  {"id": 0, "key": "nha_gohan", "name": "Nhà Gôhan", "toriMapId": 21, "teaMobiMapId": 21, "bgID": 0, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "home_earth", "width": 768, "height": 480, "defaultSpawn": {"x": 348, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_0_1", "label": "Làng Aru", "kind": "door", "signRect": {"x": 432, "y": 220, "w": 120, "h": 36}, "showRangeX": [432, 552], "doorRangeX": [447, 537], "groundGlowX": 492, "targetMapId": 1, "targetX": 372, "targetY": 144, "edgeTriggerX": [720, 780]}], "npcs": [{"id": "ruong_do", "name": "Rương Đồ", "kind": "chest", "x": 110, "y": 144, "tex": "nhanvat/npc/ruong_do/1.png", "avt": "nhanvat/npc/ruong_do/avt_ruong.png"}, {"id": "dau_traidat", "name": "Cây Đậu Thần", "kind": "senzu_tree", "x": 176, "y": 144}, {"id": "ong_gohan", "name": "Ông Gôhan", "kind": "sprite", "x": 230, "tex": "nhanvat/npc/ong_gohan_hd.png", "avt": "nhanvat/npc/ong_gohan/avt.png", "scale": 0.32, "nativeRight": false}], "monsters": []},
  {"id": 1, "key": "lang_aru", "name": "Làng Aru", "toriMapId": 0, "teaMobiMapId": 0, "bgID": 0, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "lang_aru", "width": 1248, "height": 576, "defaultSpawn": {"x": 372, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 144}], "waypoints": [{"id": "wp_1_2", "label": "Vách núi Aru", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 2, "targetX": 1380, "targetY": 144}, {"id": "wp_1_3", "label": "Trạm Tàu Vũ Trụ", "kind": "door", "signRect": {"x": 120, "y": 220, "w": 120, "h": 36}, "showRangeX": [120, 240], "doorRangeX": [135, 225], "groundGlowX": 180, "targetMapId": 3, "targetX": 230, "targetY": 144}, {"id": "wp_1_0", "label": "Nhà Gôhan", "kind": "door", "signRect": {"x": 264, "y": 220, "w": 120, "h": 36}, "showRangeX": [264, 384], "doorRangeX": [279, 369], "groundGlowX": 324, "targetMapId": 0, "targetX": 444, "targetY": 144}, {"id": "wp_1_4", "label": "Đồi hoa cúc", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 4, "targetX": 60, "targetY": 192}], "npcs": [{"id": "bunma", "name": "Bunma", "kind": "sprite", "x": 300, "tex": "nhanvat/npc/datanro/bunma/stand.png", "avt": "nhanvat/npc/datanro/bunma/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "mr_popo", "name": "Mr Popo", "kind": "sprite", "x": 480, "tex": "nhanvat/npc/datanro/mr_popo/stand.png", "avt": "nhanvat/npc/datanro/mr_popo/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "moc_nhan", "x": 264, "minX": 124, "maxX": 404}, {"template": "moc_nhan", "x": 444, "minX": 304, "maxX": 584}, {"template": "moc_nhan", "x": 624, "minX": 484, "maxX": 764}, {"template": "moc_nhan", "x": 804, "minX": 664, "maxX": 944}, {"template": "moc_nhan", "x": 984, "minX": 844, "maxX": 1124}]},
  {"id": 2, "key": "vach_nui_aru", "name": "Vách Núi Aru", "toriMapId": 42, "teaMobiMapId": 42, "bgID": 0, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "cliff_earth", "width": 1440, "height": 576, "defaultSpawn": {"x": 1380, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1680, "h": 144}], "waypoints": [{"id": "wp_2_1", "label": "Làng Aru", "kind": "right_edge", "signRect": {"x": 1310, "y": 220, "w": 120, "h": 36}, "showRangeX": [1340, 1490], "edgeTriggerX": [1416, 1490], "groundGlowX": 1424, "targetMapId": 1, "targetX": 60, "targetY": 144}], "npcs": [{"id": "ba_hat_mit", "name": "Bà Hạt Mít", "kind": "sprite", "x": 590, "tex": "nhanvat/npc/datanro/ba_hat_mit/stand.png", "avt": "nhanvat/npc/datanro/ba_hat_mit/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "calich", "name": "Ca Lích (Tương Lai)", "kind": "sprite", "x": 320, "tex": "nhanvat/npc/npc_calich.png", "avt": "nhanvat/npc/npc_calich.png", "scale": 0.3, "nativeRight": false}], "monsters": [{"template": "khung_long_bay", "x": 450, "minX": 310, "maxX": 590}, {"template": "khung_long_bay", "x": 990, "minX": 850, "maxX": 1130}]},
  {"id": 3, "key": "tram_tau_traidat", "name": "Trạm Tàu Vũ Trụ Trái Đất", "toriMapId": 24, "teaMobiMapId": 24, "bgID": 0, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "spaceport_earth", "width": 768, "height": 480, "defaultSpawn": {"x": 230, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_3_1", "label": "Làng Aru", "kind": "door", "signRect": {"x": 168, "y": 220, "w": 120, "h": 36}, "showRangeX": [168, 288], "doorRangeX": [183, 273], "groundGlowX": 228, "targetMapId": 1, "targetX": 180, "targetY": 144}], "npcs": [{"id": "tau_vu_tru", "name": "Tàu Vũ Trụ Trái Đất", "kind": "spaceship", "x": 420, "y": 144, "tex": "vatpham/taubay/myTexture2dmaybay4b.png"}, {"id": "uron", "name": "Uron", "kind": "sprite", "x": 285, "tex": "nhanvat/npc/datanro/uron/stand.png", "avt": "nhanvat/npc/datanro/uron/avt.png", "scale": 0.33, "nativeRight": true}, {"id": "dr_brief", "name": "Dr. Brief", "kind": "sprite", "x": 535, "tex": "nhanvat/npc/datanro/dr_brief/stand.png", "avt": "nhanvat/npc/datanro/dr_brief/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "jaco", "name": "Jaco", "kind": "sprite", "x": 170, "tex": "nhanvat/npc/datanro/jaco/stand.png", "avt": "nhanvat/npc/datanro/jaco/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "rong_omega", "name": "Rồng Omega", "kind": "sprite", "x": 660, "tex": "nhanvat/npc/datanro/rong_omega/stand.png", "avt": "nhanvat/npc/datanro/rong_omega/avt.png", "scale": 0.28, "nativeRight": false}], "monsters": []},
  {"id": 4, "key": "doi_hoa_cuc", "name": "Đồi Hoa Cúc", "toriMapId": 1, "teaMobiMapId": 1, "bgID": 0, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "doi_hoa_cuc", "width": 1536, "height": 576, "defaultSpawn": {"x": 60, "y": 192}, "hitboxes": [{"x": -120, "y": 0, "w": 1776, "h": 192}], "waypoints": [{"id": "wp_4_1", "label": "Làng Aru", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 1, "targetX": 1200, "targetY": 144}, {"id": "wp_4_5", "label": "Thung lũng tre", "kind": "right_edge", "signRect": {"x": 1406, "y": 220, "w": 120, "h": 36}, "showRangeX": [1436, 1586], "edgeTriggerX": [1512, 1586], "groundGlowX": 1520, "targetMapId": 5, "targetX": 60, "targetY": 144}, {"id": "wp_4_10", "label": "Rừng Karin", "kind": "door", "signRect": {"x": 1176, "y": 270, "w": 120, "h": 36}, "showRangeX": [1176, 1296], "doorRangeX": [1195, 1277], "groundGlowX": 1236, "targetMapId": 10, "targetX": 65, "targetY": 144}], "npcs": [{"id": "thay_hieu", "name": "Thầy Quyết Pha Lê", "kind": "modular", "folder": "thay_hieu", "x": 468, "y": 168}], "monsters": [{"template": "khung_long", "x": 278, "minX": 138, "maxX": 418}, {"template": "khung_long", "x": 474, "minX": 334, "maxX": 614}, {"template": "khung_long", "x": 670, "minX": 530, "maxX": 810}, {"template": "khung_long", "x": 866, "minX": 726, "maxX": 1006}, {"template": "lon_loi", "x": 1062, "minX": 922, "maxX": 1202}, {"template": "lon_loi", "x": 1258, "minX": 1118, "maxX": 1398}]},
  {"id": 5, "key": "thung_lung_tre", "name": "Thung Lũng Tre", "toriMapId": 2, "teaMobiMapId": 2, "bgID": 0, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "forest_earth", "width": 1248, "height": 576, "defaultSpawn": {"x": 60, "y": 216}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 216}], "waypoints": [{"id": "wp_5_4", "label": "Đồi hoa cúc", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 4, "targetX": 1476, "targetY": 216}, {"id": "wp_5_3", "label": "Trạm tàu vũ trụ", "kind": "door", "signRect": {"x": 528, "y": 220, "w": 120, "h": 36}, "showRangeX": [528, 648], "doorRangeX": [543, 633], "groundGlowX": 588, "targetMapId": 3, "targetX": 230, "targetY": 144}, {"id": "wp_5_6", "label": "Rừng nấm", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 6, "targetX": 60, "targetY": 144}], "npcs": [], "monsters": [{"template": "lon_loi", "x": 238, "minX": 98, "maxX": 378}, {"template": "lon_loi", "x": 366, "minX": 226, "maxX": 506}, {"template": "khung_long_me", "x": 495, "minX": 355, "maxX": 635}, {"template": "khung_long_me", "x": 624, "minX": 484, "maxX": 764}, {"template": "khung_long_me", "x": 752, "minX": 612, "maxX": 892}, {"template": "khung_long", "x": 881, "minX": 741, "maxX": 1021}, {"template": "khung_long", "x": 1009, "minX": 869, "maxX": 1149}]},
  {"id": 6, "key": "rung_nam", "name": "Rừng Nấm", "toriMapId": 3, "teaMobiMapId": 3, "bgID": 1, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "forest_earth", "width": 1632, "height": 552, "defaultSpawn": {"x": 60, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1872, "h": 144}], "waypoints": [{"id": "wp_6_5", "label": "Thung lũng tre", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 5, "targetX": 1188, "targetY": 288}, {"id": "wp_6_7", "label": "Rừng xương", "kind": "right_edge", "signRect": {"x": 1502, "y": 220, "w": 120, "h": 36}, "showRangeX": [1532, 1682], "edgeTriggerX": [1608, 1682], "groundGlowX": 1616, "targetMapId": 7, "targetX": 60, "targetY": 192}], "npcs": [], "monsters": [{"template": "khung_long_me", "x": 270, "minX": 130, "maxX": 410}, {"template": "khung_long_me", "x": 452, "minX": 312, "maxX": 592}, {"template": "khung_long_bay", "x": 634, "minX": 494, "maxX": 774}, {"template": "khung_long_bay", "x": 816, "minX": 676, "maxX": 956}, {"template": "khung_long_bay", "x": 997, "minX": 857, "maxX": 1137}, {"template": "than_lan_xanh", "x": 1179, "minX": 1039, "maxX": 1319}, {"template": "than_lan_xanh", "x": 1361, "minX": 1221, "maxX": 1501}]},
  {"id": 7, "key": "rung_xuong", "name": "Rừng Xương", "toriMapId": 4, "teaMobiMapId": 4, "bgID": 1, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "cliff_earth", "width": 1632, "height": 504, "defaultSpawn": {"x": 60, "y": 192}, "hitboxes": [{"x": -120, "y": 0, "w": 1872, "h": 192}], "waypoints": [{"id": "wp_7_6", "label": "Rừng nấm", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 6, "targetX": 1572, "targetY": 216}, {"id": "wp_7_8", "label": "Đảo Kame", "kind": "right_edge", "signRect": {"x": 1502, "y": 220, "w": 120, "h": 36}, "showRangeX": [1532, 1682], "edgeTriggerX": [1608, 1682], "groundGlowX": 1616, "targetMapId": 8, "targetX": 60, "targetY": 312}], "npcs": [], "monsters": [{"template": "quy_xuong", "x": 286, "minX": 146, "maxX": 426}, {"template": "quy_xuong", "x": 498, "minX": 358, "maxX": 638}, {"template": "quy_xuong", "x": 710, "minX": 570, "maxX": 850}, {"template": "quy_xuong", "x": 922, "minX": 782, "maxX": 1062}, {"template": "khung_long_bay", "x": 1134, "minX": 994, "maxX": 1274}, {"template": "khung_long_bay", "x": 1346, "minX": 1206, "maxX": 1486}]},
  {"id": 8, "key": "dao_kame", "name": "Đảo Kame", "toriMapId": 5, "teaMobiMapId": 5, "bgID": 2, "region": "Trái Đất", "planetTheme": "traidat", "renderStyle": "dao_kame", "width": 1728, "height": 600, "defaultSpawn": {"x": 340, "y": 312}, "hitboxes": [{"x": -120, "y": 0, "w": 1968, "h": 312}], "waypoints": [{"id": "wp_8_7", "label": "Rừng xương", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 7, "targetX": 1572, "targetY": 168}, {"id": "wp_8_9", "label": "Đông Karin", "kind": "door", "signRect": {"x": 1060, "y": 220, "w": 120, "h": 36}, "showRangeX": [1060, 1180], "doorRangeX": [1075, 1165], "groundGlowX": 1120, "targetMapId": 9, "targetX": 60, "targetY": 144}, {"id": "wp_8_15", "label": "Nam Kame", "kind": "right_edge", "signRect": {"x": 1598, "y": 220, "w": 120, "h": 36}, "showRangeX": [1628, 1778], "edgeTriggerX": [1704, 1778], "groundGlowX": 1712, "targetMapId": 15, "targetX": 48, "targetY": 336}], "npcs": [{"id": "ruong_do", "name": "Rương Đồ", "kind": "sprite", "x": 690, "tex": "nhanvat/npc/ruong_do/1.png", "scale": 0.3}, {"id": "santa", "name": "Santa", "kind": "sprite", "x": 815, "tex": "nhanvat/npc/datanro/santa/stand.png", "avt": "nhanvat/npc/datanro/santa/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "quy_lao_kame", "name": "Quy Lão Kame", "kind": "sprite", "x": 945, "tex": "nhanvat/npc/quy_lao_kame.png", "avt": "nhanvat/npc/datanro/quy_lao_kame/avt.png", "scale": 0.3, "nativeRight": false}, {"id": "ba_hat_mit", "name": "Bà Hạt Mít", "kind": "sprite", "x": 1075, "tex": "nhanvat/npc/datanro/ba_hat_mit/stand.png", "avt": "nhanvat/npc/datanro/ba_hat_mit/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "uron", "name": "Uron", "kind": "sprite", "x": 1195, "tex": "nhanvat/npc/datanro/uron/stand.png", "avt": "nhanvat/npc/datanro/uron/avt.png", "scale": 0.33, "nativeRight": true}, {"id": "ly_tieu_nuong", "name": "Lý Tiểu Nương", "kind": "sprite", "x": 1315, "tex": "nhanvat/npc/datanro/ly_tieu_nuong/stand.png", "avt": "nhanvat/npc/datanro/ly_tieu_nuong/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "ghi_danh", "name": "Ghi Danh Võ Đài", "kind": "sprite", "x": 1455, "tex": "nhanvat/npc/datanro/ghi_danh/stand.png", "avt": "nhanvat/npc/datanro/ghi_danh/avt.png", "scale": 0.28, "nativeRight": false}, {"id": "tapion", "name": "Tapion", "kind": "sprite", "x": 1595, "tex": "nhanvat/npc/datanro/tapion/stand.png", "avt": "nhanvat/npc/datanro/tapion/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "tori_bot", "name": "Tori-Bot", "kind": "sprite", "x": 1656, "tex": "nhanvat/npc/datanro/tori_bot/stand.png", "avt": "nhanvat/npc/datanro/tori_bot/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": []},
  {"id": 9, "key": "dong_karin", "name": "Đông Karin", "toriMapId": 6, "teaMobiMapId": 6, "bgID": 3, "region": "Thần Giới & Karin", "planetTheme": "traidat", "renderStyle": "forest_earth", "width": 1248, "height": 480, "defaultSpawn": {"x": 60, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 144}], "waypoints": [{"id": "wp_9_8", "label": "Đảo Kame", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 8, "targetX": 1120, "targetY": 144}, {"id": "wp_9_34", "label": "Doanh Trại Độc Nhãn", "kind": "door", "signRect": {"x": 760, "y": 225, "w": 130, "h": 36}, "showRangeX": [760, 880], "doorRangeX": [775, 865], "groundGlowX": 820, "targetMapId": 34, "targetX": 100, "targetY": 120}, {"id": "wp_9_10", "label": "Rừng Karin", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 10, "targetX": 890, "targetY": 144}], "npcs": [{"id": "linh_canh", "name": "Lính canh", "kind": "sprite", "x": 1040, "tex": "nhanvat/npc/datanro/linh_canh/stand.png", "avt": "nhanvat/npc/datanro/linh_canh/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "mai", "name": "Mai (Tương Lai)", "kind": "sprite", "x": 1190, "tex": "nhanvat/npc/datanro/mai/stand.png", "avt": "nhanvat/npc/datanro/mai/avt.png", "scale": 0.29, "nativeRight": true}], "monsters": [{"template": "heo_rung_me", "x": 286, "minX": 146, "maxX": 426}, {"template": "heo_rung_me", "x": 511, "minX": 371, "maxX": 651}, {"template": "heo_rung_me", "x": 736, "minX": 596, "maxX": 876}, {"template": "tambourine", "x": 961, "minX": 821, "maxX": 1101}]},
  {"id": 10, "key": "rung_karin", "name": "Rừng Karin", "toriMapId": 47, "teaMobiMapId": 47, "bgID": 3, "region": "Thần Giới & Karin", "planetTheme": "traidat", "renderStyle": "rung_karin", "width": 960, "height": 480, "defaultSpawn": {"x": 480, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1200, "h": 144}], "waypoints": [{"id": "wp_10_4", "label": "Đồi Hoa Cúc", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 4, "targetX": 1236, "targetY": 216}, {"id": "wp_10_11", "label": "Lên Tháp Karin", "kind": "door", "signRect": {"x": 636, "y": 285, "w": 120, "h": 36}, "showRangeX": [620, 770], "doorRangeX": [648, 744], "groundGlowX": 696, "targetMapId": 11, "targetX": 360, "targetY": 192, "towerClimbX": [620, 770], "towerClimbY": 360}, {"id": "wp_10_9", "label": "Đông Karin", "kind": "right_edge", "signRect": {"x": 830, "y": 220, "w": 120, "h": 36}, "showRangeX": [860, 1010], "edgeTriggerX": [936, 1010], "groundGlowX": 944, "targetMapId": 9, "targetX": 1170, "targetY": 144}], "npcs": [{"id": "bo_mong", "name": "Bò Mộng", "kind": "sprite", "x": 620, "tex": "nhanvat/npc/datanro/bo_mong/stand.png", "avt": "nhanvat/npc/datanro/bo_mong/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "yarirobe", "name": "Yarirobe", "kind": "sprite", "x": 460, "tex": "nhanvat/npc/datanro/yarirobe/stand.png", "avt": "nhanvat/npc/datanro/yarirobe/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "quy_xuong", "x": 220, "minX": 80, "maxX": 360}, {"template": "quy_xuong", "x": 393, "minX": 253, "maxX": 533}, {"template": "quy_xuong", "x": 566, "minX": 426, "maxX": 706}, {"template": "tau_pay_pay", "x": 739, "minX": 599, "maxX": 879}]},
  {"id": 11, "key": "thap_karin", "name": "Tháp Karin", "toriMapId": 46, "teaMobiMapId": 46, "bgID": 12, "region": "Thần Giới & Karin", "planetTheme": "traidat", "renderStyle": "thap_karin", "width": 720, "height": 600, "defaultSpawn": {"x": 360, "y": 192}, "hitboxes": [{"x": -120, "y": 0, "w": 960, "h": 192}], "waypoints": [{"id": "wp_11_10", "label": "Xuống Rừng Karin", "kind": "door", "signRect": {"x": 300, "y": 285, "w": 120, "h": 36}, "showRangeX": [300, 420], "doorRangeX": [315, 405], "groundGlowX": 360, "targetMapId": 10, "targetX": 480, "targetY": 144}, {"id": "wp_11_12", "label": "Lên Thần Điện", "kind": "door", "signRect": {"x": 245, "y": 415, "w": 230, "h": 52}, "showRangeX": [220, 500], "doorRangeX": [275, 445], "towerClimbX": [230, 490], "towerClimbY": 440, "targetMapId": 12, "targetX": 360, "targetY": 192}], "npcs": [{"id": "than_meo_karin", "name": "Thần Mèo Karin", "kind": "sprite", "x": 220, "tex": "nhanvat/npc/than_meo_karin.png", "avt": "nhanvat/npc/datanro/than_meo_karin/avt.png", "scale": 0.3, "nativeRight": false}, {"id": "dau_traidat", "name": "Cây Đậu Thần", "kind": "senzu_tree", "x": 440, "y": 192}], "monsters": [{"template": "boss_than_meo", "x": 456, "minX": 250, "maxX": 486}]},
  {"id": 12, "key": "than_dien", "name": "Thần Điện", "toriMapId": 45, "teaMobiMapId": 45, "bgID": 12, "region": "Thần Giới & Karin", "planetTheme": "traidat", "renderStyle": "than_dien", "width": 720, "height": 600, "defaultSpawn": {"x": 295, "y": 192}, "hitboxes": [{"x": -120, "y": 0, "w": 960, "h": 192}], "waypoints": [{"id": "wp_12_35", "label": "Phó Bản Khí Gas", "kind": "door", "signRect": {"x": 185, "y": 290, "w": 120, "h": 36}, "showRangeX": [200, 280], "doorRangeX": [215, 275], "groundGlowX": 245, "targetMapId": 35, "targetX": 120, "targetY": 144}, {"id": "wp_12_36", "label": "Phòng Tập Thời Gian", "kind": "door", "signRect": {"x": 255, "y": 290, "w": 120, "h": 36}, "showRangeX": [275, 345], "doorRangeX": [285, 335], "groundGlowX": 310, "targetMapId": 36, "targetX": 220, "targetY": 144}, {"id": "wp_12_11", "label": "Xuống Tháp Karin", "kind": "door", "signRect": {"x": 330, "y": 290, "w": 120, "h": 36}, "showRangeX": [350, 420], "doorRangeX": [360, 410], "groundGlowX": 385, "targetMapId": 11, "targetX": 360, "targetY": 192}, {"id": "wp_12_13", "label": "Con Đường Rắn Độc", "kind": "door", "signRect": {"x": 405, "y": 290, "w": 120, "h": 36}, "showRangeX": [425, 500], "doorRangeX": [435, 490], "groundGlowX": 465, "targetMapId": 13, "targetX": 120, "targetY": 144}], "npcs": [{"id": "mr_popo", "name": "Mr. Popo", "kind": "sprite", "x": 250, "tex": "nhanvat/npc/datanro/mr_popo/stand.png", "avt": "nhanvat/npc/datanro/mr_popo/avt.png", "scale": 0.3, "nativeRight": true, "y": 192}, {"id": "thuong_de", "name": "Thượng Đế (Thần Điện)", "kind": "sprite", "x": 360, "tex": "nhanvat/npc/datanro/thuong_de/stand.png", "avt": "nhanvat/npc/datanro/thuong_de/avt.png", "scale": 0.31, "nativeRight": true, "y": 192}, {"id": "whis", "name": "Thiên Sứ Whis", "kind": "sprite", "x": 460, "tex": "nhanvat/npc/npc_whis.png", "avt": "nhanvat/npc/datanro/whis/avt.png", "scale": 0.3, "nativeRight": false, "y": 192}], "monsters": []},
  {"id": 13, "key": "con_duong_ran_doc", "name": "Con Đường Rắn Độc & Kaio", "toriMapId": 141, "teaMobiMapId": 141, "bgID": 0, "region": "Thần Giới & Karin", "planetTheme": "xayda", "renderStyle": "kaio_road", "width": 1680, "height": 480, "defaultSpawn": {"x": 109, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 144}], "waypoints": [{"id": "wp_13_12", "label": "Thần Điện", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 12, "targetX": 360, "targetY": 192}, {"id": "wp_13_46", "label": "Địa Ngục Tầng 1-4", "kind": "right_edge", "signRect": {"x": 1550, "y": 220, "w": 120, "h": 36}, "showRangeX": [1580, 1730], "edgeTriggerX": [1656, 1730], "groundGlowX": 1664, "targetMapId": 46, "targetX": 67, "targetY": 312}], "npcs": [{"id": "bac_kaio", "name": "Thần Vũ Trụ (Bắc Kaio)", "kind": "sprite", "x": 260, "tex": "nhanvat/npc/datanro/bac_kaio/stand.png", "avt": "nhanvat/npc/datanro/bac_kaio/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "quy_map", "x": 290, "minX": 150, "maxX": 430}, {"template": "quy_map", "x": 510, "minX": 370, "maxX": 650}, {"template": "quy_map", "x": 730, "minX": 590, "maxX": 870}, {"template": "quy_dia_nguc", "x": 950, "minX": 810, "maxX": 1090}, {"template": "quy_dia_nguc", "x": 1170, "minX": 1030, "maxX": 1310}, {"template": "quy_dia_nguc", "x": 1390, "minX": 1250, "maxX": 1530}]},
  {"id": 14, "key": "hanh_tinh_bill", "name": "Hành Tinh Bill & Thực Vật", "toriMapId": 154, "teaMobiMapId": 154, "bgID": 16, "region": "Thần Giới & Karin", "planetTheme": "namek", "renderStyle": "bill_planet", "width": 960, "height": 480, "defaultSpawn": {"x": 128, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1200, "h": 168}], "waypoints": [{"id": "wp_14_12", "label": "Về Thần Điện", "kind": "door", "signRect": {"x": 29, "y": 310, "w": 120, "h": 36}, "showRangeX": [29, 149], "doorRangeX": [44, 134], "groundGlowX": 89, "targetMapId": 12, "targetX": 360, "targetY": 192}], "npcs": [{"id": "mai", "name": "Mai", "kind": "sprite", "x": 215, "tex": "nhanvat/npc/datanro/mai/stand.png", "avt": "nhanvat/npc/datanro/mai/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "bill", "name": "Thần Hủy Diệt Bill", "kind": "sprite", "x": 540, "tex": "nhanvat/npc/datanro/bill/stand.png", "avt": "nhanvat/npc/datanro/bill/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "whis", "name": "Thiên Sứ Whis (Đổi Hủy Diệt)", "kind": "sprite", "x": 630, "tex": "nhanvat/npc/npc_whis.png", "avt": "nhanvat/npc/datanro/whis/avt.png", "scale": 0.3, "nativeRight": false}, {"id": "osin", "name": "Thần Tối Cao Ôsin", "kind": "sprite", "x": 730, "tex": "nhanvat/npc/datanro/osin/stand.png", "avt": "nhanvat/npc/datanro/osin/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": []},
  {"id": 15, "key": "nam_kame", "name": "Nam Kame & Đảo Bulông", "toriMapId": 29, "teaMobiMapId": 29, "bgID": 2, "region": "Trái Đất Mở Rộng", "planetTheme": "traidat", "renderStyle": "dao_kame", "width": 1560, "height": 504, "defaultSpawn": {"x": 52, "y": 336}, "hitboxes": [{"x": -120, "y": 0, "w": 1800, "h": 336}], "waypoints": [{"id": "wp_15_8", "label": "Đảo Kame", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 8, "targetX": 1668, "targetY": 312}, {"id": "wp_15_43", "label": "Ngũ Hành Sơn", "kind": "door", "signRect": {"x": 404, "y": 265, "w": 120, "h": 36}, "showRangeX": [404, 524], "doorRangeX": [419, 509], "groundGlowX": 464, "targetMapId": 43, "targetX": 90, "targetY": 192}, {"id": "wp_15_16", "label": "Đại Hội / Babidi", "kind": "door", "signRect": {"x": 836, "y": 230, "w": 120, "h": 36}, "showRangeX": [836, 956], "doorRangeX": [851, 941], "groundGlowX": 896, "targetMapId": 16, "targetX": 73, "targetY": 144}, {"id": "wp_15_17", "label": "TP. Phía Đông & Ginder", "kind": "right_edge", "signRect": {"x": 1430, "y": 220, "w": 120, "h": 36}, "showRangeX": [1460, 1610], "edgeTriggerX": [1536, 1610], "groundGlowX": 1544, "targetMapId": 17, "targetX": 48, "targetY": 168}], "npcs": [], "monsters": [{"template": "oc_muon_hon", "x": 265, "minX": 125, "maxX": 405}, {"template": "oc_muon_hon", "x": 437, "minX": 297, "maxX": 577}, {"template": "oc_muon_hon", "x": 608, "minX": 468, "maxX": 748}, {"template": "khong_tac", "x": 780, "minX": 640, "maxX": 920}, {"template": "khong_tac", "x": 951, "minX": 811, "maxX": 1091}, {"template": "bulon_ukulele", "x": 1122, "minX": 982, "maxX": 1262}, {"template": "bulon_ukulele", "x": 1294, "minX": 1154, "maxX": 1434}]},
  {"id": 16, "key": "phi_thuyen_babidi", "name": "Đại Hội Võ Thuật & Tàu Babidi", "toriMapId": 52, "teaMobiMapId": 52, "bgID": 8, "region": "Trái Đất Mở Rộng", "planetTheme": "xayda", "renderStyle": "babidi_ship", "width": 768, "height": 480, "defaultSpawn": {"x": 73, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_16_15", "label": "Nam Kame", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 15, "targetX": 896, "targetY": 144}, {"id": "wp_16_37", "label": "Thánh Địa Kaio", "kind": "right_edge", "signRect": {"x": 638, "y": 220, "w": 120, "h": 36}, "showRangeX": [668, 818], "edgeTriggerX": [744, 818], "groundGlowX": 752, "targetMapId": 37, "targetX": 48, "targetY": 144}], "npcs": [{"id": "osin", "name": "Ôsin", "kind": "sprite", "x": 160, "tex": "nhanvat/npc/datanro/osin/stand.png", "avt": "nhanvat/npc/datanro/osin/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "kibit", "name": "Kibit", "kind": "sprite", "x": 240, "tex": "nhanvat/npc/datanro/kibit/stand.png", "avt": "nhanvat/npc/datanro/kibit/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "babiday", "name": "Babiday", "kind": "sprite", "x": 325, "tex": "nhanvat/npc/datanro/babiday/stand.png", "avt": "nhanvat/npc/datanro/babiday/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "mabu_map", "name": "Mabư Mập", "kind": "sprite", "x": 425, "tex": "nhanvat/npc/datanro/mabu_map/stand.png", "avt": "nhanvat/npc/datanro/mabu_map/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "ghi_danh", "name": "Ghi Danh Đại Hội", "kind": "sprite", "x": 530, "tex": "nhanvat/npc/datanro/ghi_danh/stand.png", "avt": "nhanvat/npc/datanro/ghi_danh/avt.png", "scale": 0.28, "nativeRight": false}], "monsters": [{"template": "ukulele", "x": 199, "minX": 59, "maxX": 339}, {"template": "ukulele", "x": 384, "minX": 244, "maxX": 524}, {"template": "boss_mabu", "x": 568, "minX": 428, "maxX": 708}]},
  {"id": 17, "key": "thi_tran_ginder", "name": "TP. Phía Đông & Thị Trấn Ginder", "toriMapId": 92, "teaMobiMapId": 92, "bgID": 8, "region": "Trái Đất Mở Rộng", "planetTheme": "traidat", "renderStyle": "city_earth", "width": 1440, "height": 528, "defaultSpawn": {"x": 48, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1680, "h": 168}], "waypoints": [{"id": "wp_17_15", "label": "Nam Kame", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 15, "targetX": 1504, "targetY": 144}, {"id": "wp_17_47", "label": "Phòng TN Dr. Myuu", "kind": "door", "signRect": {"x": 660, "y": 315, "w": 120, "h": 36}, "showRangeX": [660, 780], "doorRangeX": [675, 765], "groundGlowX": 720, "targetMapId": 47, "targetX": 86, "targetY": 216}, {"id": "wp_17_18", "label": "Võ Đài Xên Bọ Hùng", "kind": "right_edge", "signRect": {"x": 1310, "y": 220, "w": 120, "h": 36}, "showRangeX": [1340, 1490], "edgeTriggerX": [1416, 1490], "groundGlowX": 1424, "targetMapId": 18, "targetX": 48, "targetY": 168}], "npcs": [], "monsters": [{"template": "xen_con", "x": 247, "minX": 107, "maxX": 387}, {"template": "xen_con", "x": 382, "minX": 242, "maxX": 522}, {"template": "xen_con", "x": 517, "minX": 377, "maxX": 657}, {"template": "android_19", "x": 652, "minX": 512, "maxX": 792}, {"template": "dr_kore", "x": 787, "minX": 647, "maxX": 927}, {"template": "boss_pic", "x": 922, "minX": 782, "maxX": 1062}, {"template": "boss_poc", "x": 1057, "minX": 917, "maxX": 1197}, {"template": "pic_poc_kk", "x": 1192, "minX": 1052, "maxX": 1332}]},
  {"id": 18, "key": "vo_dai_xen", "name": "Võ Đài Xên Bọ Hùng", "toriMapId": 103, "teaMobiMapId": 103, "bgID": 8, "region": "Trái Đất Mở Rộng", "planetTheme": "traidat", "renderStyle": "cell_arena", "width": 768, "height": 480, "defaultSpawn": {"x": 48, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 168}], "waypoints": [{"id": "wp_18_17", "label": "Thị Trấn Ginder", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 17, "targetX": 1388, "targetY": 168}], "npcs": [{"id": "trong_tai", "name": "Trọng Tài", "kind": "sprite", "x": 190, "tex": "nhanvat/npc/datanro/trong_tai/stand.png", "avt": "nhanvat/npc/datanro/trong_tai/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "xen_con", "x": 162, "minX": 48, "maxX": 302}, {"template": "xen_con", "x": 273, "minX": 133, "maxX": 413}, {"template": "xen_con", "x": 384, "minX": 244, "maxX": 524}, {"template": "xen_con", "x": 494, "minX": 354, "maxX": 634}, {"template": "xen_hoan_thien", "x": 605, "minX": 465, "maxX": 720}]},
  {"id": 19, "key": "nha_moori", "name": "Nhà Moori (Namếc)", "toriMapId": 22, "teaMobiMapId": 22, "bgID": 0, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "home_namek", "width": 768, "height": 480, "defaultSpawn": {"x": 325, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_19_20", "label": "Làng Mori", "kind": "door", "signRect": {"x": 432, "y": 220, "w": 120, "h": 36}, "showRangeX": [432, 552], "doorRangeX": [447, 537], "groundGlowX": 492, "targetMapId": 20, "targetX": 420, "targetY": 144}], "npcs": [{"id": "ong_moori", "name": "Ông Moori", "kind": "sprite", "x": 516, "tex": "nhanvat/npc/datanro/ong_moori/stand.png", "avt": "nhanvat/npc/datanro/ong_moori/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "ruong_do", "name": "Rương Đồ", "kind": "chest", "x": 110, "y": 144, "tex": "nhanvat/npc/ruong_do/1.png", "avt": "nhanvat/npc/ruong_do/avt_ruong.png"}, {"id": "dau_traidat", "name": "Cây Đậu Thần", "kind": "senzu_tree", "x": 176, "y": 144}], "monsters": []},
  {"id": 20, "key": "lang_mori", "name": "Làng Mori", "toriMapId": 7, "teaMobiMapId": 7, "bgID": 0, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "namek_field", "width": 1248, "height": 576, "defaultSpawn": {"x": 401, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 144}], "waypoints": [{"id": "wp_20_21", "label": "Vách núi Moori & Trạm", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 21, "targetX": 717, "targetY": 216}, {"id": "wp_20_19", "label": "Nhà Moori", "kind": "door", "signRect": {"x": 341, "y": 300, "w": 120, "h": 36}, "showRangeX": [341, 461], "doorRangeX": [356, 446], "groundGlowX": 401, "targetMapId": 19, "targetX": 473, "targetY": 144}, {"id": "wp_20_38", "label": "Đồi Nấm Tím & TT. Moori", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 38, "targetX": 48, "targetY": 144}], "npcs": [{"id": "dende", "name": "Dende", "kind": "sprite", "x": 310, "tex": "nhanvat/npc/datanro/dende/stand.png", "avt": "nhanvat/npc/datanro/dende/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "cargo", "name": "Cargo", "kind": "sprite", "x": 495, "tex": "nhanvat/npc/datanro/cargo/stand.png", "avt": "nhanvat/npc/datanro/cargo/avt.png", "scale": 0.31, "nativeRight": true}], "monsters": [{"template": "moc_nhan", "x": 238, "minX": 98, "maxX": 378}, {"template": "moc_nhan", "x": 366, "minX": 226, "maxX": 506}, {"template": "moc_nhan", "x": 495, "minX": 355, "maxX": 635}, {"template": "khung_long", "x": 624, "minX": 484, "maxX": 764}, {"template": "khung_long", "x": 752, "minX": 612, "maxX": 892}, {"template": "lon_loi", "x": 881, "minX": 741, "maxX": 1021}, {"template": "lon_loi", "x": 1009, "minX": 869, "maxX": 1149}]},
  {"id": 21, "key": "tram_tau_namek", "name": "Trạm Namếc & Vách Núi Moori", "toriMapId": 25, "teaMobiMapId": 25, "bgID": 0, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "namek_field", "width": 768, "height": 480, "defaultSpawn": {"x": 137, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_21_20", "label": "Làng Mori", "kind": "right_edge", "signRect": {"x": 638, "y": 220, "w": 120, "h": 36}, "showRangeX": [668, 818], "edgeTriggerX": [744, 818], "groundGlowX": 752, "targetMapId": 20, "targetX": 48, "targetY": 168}], "npcs": [{"id": "tau_vu_tru", "name": "Tàu Vũ Trụ Namếc", "kind": "spaceship", "x": 119, "y": 144, "tex": "vatpham/taubay/myTexture2dmaybay2.png"}, {"id": "cargo", "name": "Cargo", "kind": "sprite", "x": 345, "tex": "nhanvat/npc/datanro/cargo/stand.png", "avt": "nhanvat/npc/datanro/cargo/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "uron", "name": "Uron", "kind": "sprite", "x": 495, "tex": "nhanvat/npc/datanro/uron/stand.png", "avt": "nhanvat/npc/datanro/uron/avt.png", "scale": 0.33, "nativeRight": true}, {"id": "rong_omega", "name": "Rồng Omega", "kind": "sprite", "x": 120, "tex": "nhanvat/npc/datanro/rong_omega/stand.png", "avt": "nhanvat/npc/datanro/rong_omega/avt.png", "scale": 0.28, "nativeRight": false}, {"id": "calich", "name": "Ca Lích (Tương Lai)", "kind": "sprite", "x": 660, "tex": "nhanvat/npc/npc_calich.png", "avt": "nhanvat/npc/npc_calich.png", "scale": 0.3, "nativeRight": false}], "monsters": [{"template": "phi_long", "x": 245, "minX": 105, "maxX": 385}, {"template": "phi_long", "x": 522, "minX": 382, "maxX": 662}]},
  {"id": 22, "key": "dao_guru", "name": "Thung Lũng Namếc & Đảo Guru", "toriMapId": 13, "teaMobiMapId": 13, "bgID": 7, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "namek_field", "width": 1728, "height": 600, "defaultSpawn": {"x": 53, "y": 336}, "hitboxes": [{"x": -120, "y": 0, "w": 1968, "h": 336}], "waypoints": [{"id": "wp_22_38", "label": "Đồi Nấm Tím & TT. Moori", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 38, "targetX": 1200, "targetY": 168}, {"id": "wp_22_39", "label": "Núi Hoa Vàng & Hoa Tím", "kind": "door", "signRect": {"x": 804, "y": 315, "w": 120, "h": 36}, "showRangeX": [804, 924], "doorRangeX": [819, 909], "groundGlowX": 864, "targetMapId": 39, "targetX": 54, "targetY": 336}, {"id": "wp_22_23", "label": "Vực Maima (Fide)", "kind": "right_edge", "signRect": {"x": 1598, "y": 220, "w": 120, "h": 36}, "showRangeX": [1628, 1778], "edgeTriggerX": [1704, 1778], "groundGlowX": 1712, "targetMapId": 23, "targetX": 55, "targetY": 240}], "npcs": [{"id": "truong_lao_guru", "name": "Trưởng Lão Guru", "kind": "sprite", "x": 720, "tex": "nhanvat/npc/datanro/truong_lao_guru/stand.png", "avt": "nhanvat/npc/datanro/truong_lao_guru/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "trong_tai", "name": "Trọng Tài", "kind": "sprite", "x": 590, "tex": "nhanvat/npc/datanro/trong_tai/stand.png", "avt": "nhanvat/npc/datanro/trong_tai/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "santa", "name": "Santa", "kind": "sprite", "x": 845, "tex": "nhanvat/npc/datanro/santa/stand.png", "avt": "nhanvat/npc/datanro/santa/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "oc_sen", "x": 351, "minX": 211, "maxX": 491}, {"template": "oc_sen", "x": 693, "minX": 553, "maxX": 833}, {"template": "oc_sen", "x": 1035, "minX": 895, "maxX": 1175}, {"template": "boss_kuku", "x": 1377, "minX": 1237, "maxX": 1517}]},
  {"id": 23, "key": "vuc_maima", "name": "Vực Maima (Quyết Chiến Fide)", "toriMapId": 12, "teaMobiMapId": 12, "bgID": 6, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "namek_field", "width": 1584, "height": 648, "defaultSpawn": {"x": 55, "y": 240}, "hitboxes": [{"x": -120, "y": 0, "w": 1824, "h": 240}], "waypoints": [{"id": "wp_23_22", "label": "Đảo Guru", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 22, "targetX": 1662, "targetY": 264}], "npcs": [], "monsters": [{"template": "tdst_so4", "x": 282, "minX": 142, "maxX": 422}, {"template": "tdst_so3", "x": 486, "minX": 346, "maxX": 626}, {"template": "tdst_so2", "x": 690, "minX": 550, "maxX": 830}, {"template": "tdst_so2_so1", "x": 894, "minX": 754, "maxX": 1034}, {"template": "tdst_ginyu", "x": 1098, "minX": 958, "maxX": 1238}, {"template": "fide_cap_1", "x": 1302, "minX": 1162, "maxX": 1442}]},
  {"id": 24, "key": "nha_paragus", "name": "Nhà Paragus (Xayda)", "toriMapId": 23, "teaMobiMapId": 23, "bgID": 8, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "home_xayda", "width": 768, "height": 480, "defaultSpawn": {"x": 325, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_24_25", "label": "Làng Kakarot", "kind": "door", "signRect": {"x": 432, "y": 220, "w": 120, "h": 36}, "showRangeX": [432, 552], "doorRangeX": [447, 537], "groundGlowX": 492, "targetMapId": 25, "targetX": 540, "targetY": 168}], "npcs": [{"id": "ong_paragus", "name": "Ông Paragus", "kind": "sprite", "x": 230, "tex": "nhanvat/npc/datanro/ong_paragus/stand.png", "avt": "nhanvat/npc/datanro/ong_paragus/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "ruong_do", "name": "Rương Đồ", "kind": "chest", "x": 110, "y": 144, "tex": "nhanvat/npc/ruong_do/1.png", "avt": "nhanvat/npc/ruong_do/avt_ruong.png"}, {"id": "dau_traidat", "name": "Cây Đậu Thần", "kind": "senzu_tree", "x": 176, "y": 144}], "monsters": []},
  {"id": 25, "key": "lang_kakarot", "name": "Làng Kakarot", "toriMapId": 14, "teaMobiMapId": 14, "bgID": 8, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "xayda_field", "width": 1248, "height": 576, "defaultSpawn": {"x": 401, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 168}], "waypoints": [{"id": "wp_25_26", "label": "Vách núi Kakarot & Trạm", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 26, "targetX": 717, "targetY": 240}, {"id": "wp_25_24", "label": "Nhà Paragus", "kind": "door", "signRect": {"x": 341, "y": 300, "w": 120, "h": 36}, "showRangeX": [341, 461], "doorRangeX": [356, 446], "groundGlowX": 401, "targetMapId": 24, "targetX": 473, "targetY": 144}, {"id": "wp_25_40", "label": "Đồi Hoang & Làng Plant", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 40, "targetX": 48, "targetY": 168}], "npcs": [{"id": "appule", "name": "Appule", "kind": "sprite", "x": 395, "tex": "nhanvat/npc/datanro/appule/stand.png", "avt": "nhanvat/npc/datanro/appule/avt.png", "scale": 0.31, "nativeRight": true}], "monsters": [{"template": "moc_nhan", "x": 238, "minX": 98, "maxX": 378}, {"template": "moc_nhan", "x": 366, "minX": 226, "maxX": 506}, {"template": "moc_nhan", "x": 495, "minX": 355, "maxX": 635}, {"template": "khung_long", "x": 624, "minX": 484, "maxX": 764}, {"template": "khung_long", "x": 752, "minX": 612, "maxX": 892}, {"template": "lon_loi", "x": 881, "minX": 741, "maxX": 1021}, {"template": "lon_loi", "x": 1009, "minX": 869, "maxX": 1149}]},
  {"id": 26, "key": "tram_tau_xayda", "name": "Trạm Xayda & Vách Núi Kakarot", "toriMapId": 26, "teaMobiMapId": 26, "bgID": 8, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "xayda_field", "width": 768, "height": 480, "defaultSpawn": {"x": 137, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1008, "h": 144}], "waypoints": [{"id": "wp_26_25", "label": "Làng Kakarot", "kind": "right_edge", "signRect": {"x": 638, "y": 220, "w": 120, "h": 36}, "showRangeX": [668, 818], "edgeTriggerX": [744, 818], "groundGlowX": 752, "targetMapId": 25, "targetX": 48, "targetY": 168}], "npcs": [{"id": "tau_vu_tru", "name": "Tàu Vũ Trụ Xayda", "kind": "spaceship", "x": 119, "y": 144, "tex": "vatpham/taubay/myTexture2dmaybay3.png"}, {"id": "cui", "name": "Cui", "kind": "sprite", "x": 230, "tex": "nhanvat/npc/datanro/cui/stand.png", "avt": "nhanvat/npc/datanro/cui/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "uron", "name": "Uron", "kind": "sprite", "x": 495, "tex": "nhanvat/npc/datanro/uron/stand.png", "avt": "nhanvat/npc/datanro/uron/avt.png", "scale": 0.33, "nativeRight": true}, {"id": "rong_omega", "name": "Rồng Omega", "kind": "sprite", "x": 110, "tex": "nhanvat/npc/datanro/rong_omega/stand.png", "avt": "nhanvat/npc/datanro/rong_omega/avt.png", "scale": 0.28, "nativeRight": false}, {"id": "calich", "name": "Ca Lích (Tương Lai)", "kind": "sprite", "x": 660, "tex": "nhanvat/npc/datanro/ca_lich/stand.png", "avt": "nhanvat/npc/datanro/ca_lich/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "quy_bay", "x": 245, "minX": 105, "maxX": 385}, {"template": "quy_bay", "x": 522, "minX": 382, "maxX": 662}]},
  {"id": 27, "key": "tp_vegeta", "name": "TP. Vegeta & Cụm Núi Khỉ", "toriMapId": 19, "teaMobiMapId": 19, "bgID": 10, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "xayda_field", "width": 1248, "height": 504, "defaultSpawn": {"x": 48, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 144}], "waypoints": [{"id": "wp_27_41", "label": "Rừng Nguyên Sinh & Thông XD", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 41, "targetX": 1527, "targetY": 264}, {"id": "wp_27_42", "label": "Vách Núi Đen & Hang Khỉ", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 42, "targetX": 66, "targetY": 144}], "npcs": [{"id": "vua_vegeta", "name": "Vua Vegeta", "kind": "sprite", "x": 360, "tex": "nhanvat/npc/datanro/vua_vegeta/stand.png", "avt": "nhanvat/npc/datanro/vua_vegeta/avt.png", "scale": 0.31, "nativeRight": true}, {"id": "cui", "name": "Cui", "kind": "sprite", "x": 960, "tex": "nhanvat/npc/datanro/cui/stand.png", "avt": "nhanvat/npc/datanro/cui/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "tapion", "name": "Tapion", "kind": "sprite", "x": 1070, "tex": "nhanvat/npc/datanro/tapion/stand.png", "avt": "nhanvat/npc/datanro/tapion/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "alien", "x": 238, "minX": 98, "maxX": 378}, {"template": "alien", "x": 366, "minX": 226, "maxX": 506}, {"template": "boss_map_dau_dinh", "x": 495, "minX": 355, "maxX": 635}, {"template": "boss_rambo", "x": 624, "minX": 484, "maxX": 764}, {"template": "khi_dot", "x": 752, "minX": 612, "maxX": 892}, {"template": "khi_dot", "x": 881, "minX": 741, "maxX": 1021}, {"template": "boss_broly", "x": 1009, "minX": 869, "maxX": 1149}]},
  {"id": 28, "key": "sieu_thi", "name": "Siêu Thị Liên Hành Tinh", "toriMapId": 84, "teaMobiMapId": 84, "bgID": 8, "region": "Vũ Trụ & Phó Bản", "planetTheme": "traidat", "renderStyle": "city_earth", "width": 1080, "height": 480, "defaultSpawn": {"x": 203, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1320, "h": 144}], "waypoints": [{"id": "wp_28_29", "label": "Sân Sau Siêu Thị", "kind": "right_edge", "signRect": {"x": 950, "y": 220, "w": 120, "h": 36}, "showRangeX": [980, 1130], "edgeTriggerX": [1056, 1130], "groundGlowX": 1064, "targetMapId": 29, "targetX": 48, "targetY": 144}], "npcs": [{"id": "tau_vu_tru", "name": "Tàu Vũ Trụ Siêu Thị", "kind": "spaceship", "x": 140, "y": 144, "tex": "vatpham/taubay/myTexture2dmaybay4b.png"}, {"id": "bo_mong", "name": "Bò Mộng", "kind": "sprite", "x": 230, "tex": "nhanvat/npc/datanro/bo_mong/stand.png", "avt": "nhanvat/npc/datanro/bo_mong/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "bunma", "name": "Bunma (Shop Trái Đất)", "kind": "sprite", "x": 330, "tex": "nhanvat/npc/datanro/bunma/stand.png", "avt": "nhanvat/npc/datanro/bunma/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "dende", "name": "Dende (Shop Namếc)", "kind": "sprite", "x": 430, "tex": "nhanvat/npc/datanro/dende/stand.png", "avt": "nhanvat/npc/datanro/dende/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "appule", "name": "Appule (Shop Xayda)", "kind": "sprite", "x": 530, "tex": "nhanvat/npc/datanro/appule/stand.png", "avt": "nhanvat/npc/datanro/appule/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "uron", "name": "Uron (Đặc Biệt)", "kind": "sprite", "x": 625, "tex": "nhanvat/npc/datanro/uron/stand.png", "avt": "nhanvat/npc/datanro/uron/avt.png", "scale": 0.32, "nativeRight": true}, {"id": "ba_hat_mit", "name": "Bà Hạt Mít (Pha Lê)", "kind": "sprite", "x": 720, "tex": "nhanvat/npc/datanro/ba_hat_mit/stand.png", "avt": "nhanvat/npc/datanro/ba_hat_mit/avt.png", "scale": 0.28, "nativeRight": true}, {"id": "ky_gui", "name": "Cửa Hàng Ký Gửi", "kind": "sprite", "x": 830, "tex": "nhanvat/npc/datanro/ky_gui/stand.png", "avt": "nhanvat/npc/datanro/ky_gui/avt.png", "scale": 0.27, "nativeRight": false}, {"id": "king_furry", "name": "Quốc Vương King Furry", "kind": "sprite", "x": 940, "tex": "nhanvat/npc/datanro/king_furry/stand.png", "avt": "nhanvat/npc/datanro/king_furry/avt.png", "scale": 0.29, "nativeRight": true}, {"id": "ruong_do", "name": "Rương Đồ Chung", "kind": "chest", "x": 483, "y": 144, "tex": "nhanvat/npc/ruong_do/1.png", "avt": "nhanvat/npc/ruong_do/avt_ruong.png"}], "monsters": []},
  {"id": 29, "key": "san_sau_sieu_thi", "name": "Sân Sau Siêu Thị", "toriMapId": 104, "teaMobiMapId": 104, "bgID": 8, "region": "Vũ Trụ & Phó Bản", "planetTheme": "traidat", "renderStyle": "city_earth", "width": 960, "height": 480, "defaultSpawn": {"x": 48, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1200, "h": 144}], "waypoints": [{"id": "wp_29_28", "label": "Siêu Thị", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 28, "targetX": 1016, "targetY": 144}], "npcs": [], "monsters": [{"template": "android_15_14", "x": 249, "minX": 109, "maxX": 389}, {"template": "android_14", "x": 480, "minX": 340, "maxX": 620}, {"template": "android_13", "x": 710, "minX": 570, "maxX": 850}]},
  {"id": 30, "key": "tuong_lai", "name": "Thế Giới Tương Lai", "toriMapId": 93, "teaMobiMapId": 93, "bgID": 8, "region": "Vũ Trụ & Phó Bản", "planetTheme": "xayda", "renderStyle": "future_ruins", "width": 1680, "height": 528, "defaultSpawn": {"x": 185, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 168}], "waypoints": [], "npcs": [{"id": "bunma_tl", "name": "Bunma (Tương Lai)", "kind": "sprite", "x": 130, "tex": "nhanvat/npc/datanro/bunma_tl/stand.png", "avt": "nhanvat/npc/datanro/bunma_tl/avt.png", "scale": 0.3, "nativeRight": true, "y": 168}, {"id": "mai", "name": "Mai (Tương Lai)", "kind": "sprite", "x": 245, "tex": "nhanvat/npc/datanro/mai/stand.png", "avt": "nhanvat/npc/datanro/mai/avt.png", "scale": 0.29, "nativeRight": true, "y": 168}, {"id": "calich_back", "name": "Ca Lích (Về Hiện Tại)", "kind": "sprite", "x": 295, "tex": "nhanvat/npc/npc_calich.png", "avt": "nhanvat/npc/npc_calich.png", "scale": 0.3, "nativeRight": false, "y": 168}], "monsters": [{"template": "xen_con_2", "x": 345, "minX": 205, "maxX": 485}, {"template": "xen_con_2", "x": 675, "minX": 535, "maxX": 815}, {"template": "xen_con_2", "x": 1005, "minX": 865, "maxX": 1145}, {"template": "black_goku", "x": 1335, "minX": 1195, "maxX": 1475}]},
  {"id": 31, "key": "hanh_tinh_cold", "name": "Hành Tinh Cold (Rừng Tuyết)", "toriMapId": 109, "teaMobiMapId": 109, "bgID": 8, "region": "Vũ Trụ & Phó Bản", "planetTheme": "traidat", "renderStyle": "cold_planet", "width": 1680, "height": 576, "defaultSpawn": {"x": 197, "y": 408}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 408}], "waypoints": [], "npcs": [{"id": "tau_vu_tru", "name": "Tàu Vũ Trụ Cold", "kind": "spaceship", "x": 148, "y": 408, "tex": "vatpham/taubay/myTexture2dmaybay3.png"}], "monsters": [{"template": "kado", "x": 274, "minX": 134, "maxX": 414}, {"template": "kado", "x": 462, "minX": 322, "maxX": 602}, {"template": "kado", "x": 651, "minX": 511, "maxX": 791}, {"template": "kado", "x": 840, "minX": 700, "maxX": 980}, {"template": "da_xanh", "x": 1028, "minX": 888, "maxX": 1168}, {"template": "da_xanh", "x": 1217, "minX": 1077, "maxX": 1357}, {"template": "boss_cooler", "x": 1405, "minX": 1265, "maxX": 1545}]},
  {"id": 32, "key": "hanh_tinh_nguc_tu", "name": "Hành Tinh Ngục Tù & Yardrat", "toriMapId": 155, "teaMobiMapId": 155, "bgID": 17, "region": "Vũ Trụ & Phó Bản", "planetTheme": "xayda", "renderStyle": "prison_planet", "width": 1440, "height": 960, "defaultSpawn": {"x": 140, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1680, "h": 168}], "waypoints": [{"id": "wp_32_3", "label": "Khe Nứt Về Trái Đất", "kind": "door", "signRect": {"x": 66, "y": 310, "w": 120, "h": 36}, "showRangeX": [66, 186], "doorRangeX": [81, 171], "groundGlowX": 126, "targetMapId": 3, "targetX": 520, "targetY": 144}], "npcs": [{"id": "tau_vu_tru", "name": "Tàu Vũ Trụ", "kind": "spaceship", "x": 210, "y": 168, "tex": "vatpham/taubay/myTexture2dmaybay4b.png"}, {"id": "osin", "name": "Ôsin", "kind": "sprite", "x": 135, "tex": "nhanvat/npc/datanro/osin/stand.png", "avt": "nhanvat/npc/datanro/osin/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "khi_long_xanh", "x": 288, "minX": 148, "maxX": 428}, {"template": "khi_long_xanh", "x": 504, "minX": 364, "maxX": 644}, {"template": "khi_long_xanh", "x": 720, "minX": 580, "maxX": 860}, {"template": "khi_long_xanh", "x": 936, "minX": 796, "maxX": 1076}, {"template": "boss_cumber", "x": 1152, "minX": 1012, "maxX": 1292}]},
  {"id": 33, "key": "ban_do_kho_bau", "name": "Phó Bản: Bản Đồ Kho Báu", "toriMapId": 135, "teaMobiMapId": 135, "bgID": 0, "region": "Vũ Trụ & Phó Bản", "planetTheme": "traidat", "renderStyle": "dao_kame", "width": 1200, "height": 1200, "defaultSpawn": {"x": 160, "y": 864}, "hitboxes": [{"x": -120, "y": 0, "w": 1440, "h": 864}], "waypoints": [{"id": "wp_33_8", "label": "Rời Kho Báu (Đảo Kame)", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 8, "targetX": 430, "targetY": 312}], "npcs": [], "monsters": [{"template": "vua_bach_tuoc", "x": 240, "minX": 100, "maxX": 380}, {"template": "vua_bach_tuoc", "x": 384, "minX": 244, "maxX": 524}, {"template": "robot_bao_ve", "x": 528, "minX": 388, "maxX": 668}, {"template": "robot_bao_ve", "x": 672, "minX": 532, "maxX": 812}, {"template": "vua_hai_tac", "x": 816, "minX": 676, "maxX": 956}, {"template": "tuong_xanh_lo", "x": 960, "minX": 820, "maxX": 1100}]},
  {"id": 34, "key": "doanh_trai_doc_nhan", "name": "Phó Bản: Doanh Trại Độc Nhãn", "toriMapId": 53, "teaMobiMapId": 53, "bgID": 8, "region": "Vũ Trụ & Phó Bản", "planetTheme": "xayda", "renderStyle": "city_earth", "width": 1680, "height": 552, "defaultSpawn": {"x": 88, "y": 120}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 120}], "waypoints": [{"id": "wp_34_9", "label": "Rời Doanh Trại (Đông Karin)", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 9, "targetX": 950, "targetY": 144}], "npcs": [{"id": "doc_nhan", "name": "Tổng Tư Lệnh Độc Nhãn", "kind": "sprite", "x": 180, "tex": "nhanvat/npc/datanro/doc_nhan/stand.png", "avt": "nhanvat/npc/datanro/doc_nhan/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "linh_doc_nhan_mob", "x": 290, "minX": 150, "maxX": 430}, {"template": "linh_doc_nhan_mob", "x": 510, "minX": 370, "maxX": 650}, {"template": "linh_doc_nhan_mob", "x": 730, "minX": 590, "maxX": 870}, {"template": "robot_thep", "x": 950, "minX": 810, "maxX": 1090}, {"template": "robot_thep", "x": 1170, "minX": 1030, "maxX": 1310}, {"template": "doc_nhan_tuong", "x": 1390, "minX": 1250, "maxX": 1530}]},
  {"id": 35, "key": "khi_gas_huy_diet", "name": "Phó Bản: Khí Gas Hủy Diệt", "toriMapId": 148, "teaMobiMapId": 148, "bgID": 0, "region": "Vũ Trụ & Phó Bản", "planetTheme": "namek", "renderStyle": "prison_planet", "width": 960, "height": 624, "defaultSpawn": {"x": 51, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1200, "h": 144}], "waypoints": [{"id": "wp_35_12", "label": "Về Thần Điện", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 12, "targetX": 360, "targetY": 192}], "npcs": [], "monsters": [{"template": "khi_long_xanh", "x": 177, "minX": 48, "maxX": 317}, {"template": "khi_long_xanh", "x": 263, "minX": 123, "maxX": 403}, {"template": "kawazu", "x": 350, "minX": 210, "maxX": 490}, {"template": "kawazu", "x": 436, "minX": 296, "maxX": 576}, {"template": "arbee", "x": 523, "minX": 383, "maxX": 663}, {"template": "arbee", "x": 609, "minX": 469, "maxX": 749}, {"template": "dr_lychee", "x": 696, "minX": 556, "maxX": 836}, {"template": "hatchiyack", "x": 782, "minX": 642, "maxX": 912}]},
  {"id": 36, "key": "phong_tap_thoi_gian", "name": "Phòng Tập Thời Gian (x2 TNSM)", "toriMapId": 49, "teaMobiMapId": 49, "bgID": 13, "region": "Thần Giới & Karin", "planetTheme": "traidat", "renderStyle": "than_dien", "width": 1200, "height": 600, "defaultSpawn": {"x": 224, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1440, "h": 144}], "waypoints": [{"id": "wp_36_12", "label": "Về Thần Điện", "kind": "door", "signRect": {"x": 164, "y": 320, "w": 120, "h": 36}, "showRangeX": [164, 284], "doorRangeX": [179, 269], "groundGlowX": 224, "targetMapId": 12, "targetX": 360, "targetY": 192}], "npcs": [{"id": "yarirobe", "name": "Yarirobe (Phòng Tập)", "kind": "sprite", "x": 240, "tex": "nhanvat/npc/datanro/yarirobe/stand.png", "avt": "nhanvat/npc/datanro/yarirobe/avt.png", "scale": 0.31, "nativeRight": true, "y": 144}], "monsters": [{"template": "may_do_suc_manh", "x": 620, "minX": 520, "maxX": 720}]},
  {"id": 37, "key": "thanh_dia_kaio", "name": "Thánh Địa Kaio (DataNRO)", "toriMapId": 50, "teaMobiMapId": 50, "bgID": 11, "region": "Thần Giới & Karin", "planetTheme": "namek", "renderStyle": "bill_planet", "width": 720, "height": 480, "defaultSpawn": {"x": 48, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 960, "h": 144}], "waypoints": [{"id": "wp_37_16", "label": "Về Tàu Babidi", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 16, "targetX": 720, "targetY": 144}], "npcs": [{"id": "to_su_kaio", "name": "Tổ Sư Kaio", "kind": "sprite", "x": 210, "tex": "nhanvat/npc/datanro/to_su_kaio/stand.png", "avt": "nhanvat/npc/datanro/to_su_kaio/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "osin", "name": "Ôsin", "kind": "sprite", "x": 310, "tex": "nhanvat/npc/datanro/osin/stand.png", "avt": "nhanvat/npc/datanro/osin/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "kibit", "name": "Kibit", "kind": "sprite", "x": 400, "tex": "nhanvat/npc/datanro/kibit/stand.png", "avt": "nhanvat/npc/datanro/kibit/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "khi_long_vang", "x": 186, "minX": 48, "maxX": 326}, {"template": "khi_long_vang", "x": 360, "minX": 220, "maxX": 500}, {"template": "black_goku", "x": 533, "minX": 393, "maxX": 672}]},
  {"id": 38, "key": "doi_nam_tim", "name": "Đồi Nấm Tím & TT. Moori", "toriMapId": 8, "teaMobiMapId": 8, "bgID": 0, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "namek_field", "width": 1248, "height": 576, "defaultSpawn": {"x": 48, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 144}], "waypoints": [{"id": "wp_38_20", "label": "Làng Mori", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 20, "targetX": 1200, "targetY": 144}, {"id": "wp_38_22", "label": "Thung Lũng Namếc & Đảo Guru", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 22, "targetX": 53, "targetY": 336}], "npcs": [], "monsters": [{"template": "lon_loi", "x": 264, "minX": 124, "maxX": 404}, {"template": "lon_loi", "x": 444, "minX": 304, "maxX": 584}, {"template": "lon_loi", "x": 624, "minX": 484, "maxX": 764}, {"template": "oc_muon_hon", "x": 804, "minX": 664, "maxX": 944}, {"template": "oc_muon_hon", "x": 984, "minX": 844, "maxX": 1124}]},
  {"id": 39, "key": "nui_hoa_vang_tim", "name": "Núi Hoa Vàng & Hoa Tím", "toriMapId": 31, "teaMobiMapId": 31, "bgID": 6, "region": "Hành Tinh Namếc", "planetTheme": "namek", "renderStyle": "namek_field", "width": 1320, "height": 576, "defaultSpawn": {"x": 54, "y": 336}, "hitboxes": [{"x": -120, "y": 0, "w": 1560, "h": 336}], "waypoints": [{"id": "wp_39_22", "label": "Về Đảo Guru", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 22, "targetX": 864, "targetY": 216}], "npcs": [], "monsters": [{"template": "heo_da_xanh", "x": 248, "minX": 108, "maxX": 388}, {"template": "heo_da_xanh", "x": 385, "minX": 245, "maxX": 525}, {"template": "heo_da_xanh", "x": 522, "minX": 382, "maxX": 662}, {"template": "phi_long_me", "x": 660, "minX": 520, "maxX": 800}, {"template": "phi_long_me", "x": 797, "minX": 657, "maxX": 937}, {"template": "bulon_ukulele", "x": 934, "minX": 794, "maxX": 1074}, {"template": "bulon_ukulele", "x": 1071, "minX": 931, "maxX": 1211}]},
  {"id": 40, "key": "doi_hoang_plant", "name": "Đồi Hoang & Làng Plant", "toriMapId": 15, "teaMobiMapId": 15, "bgID": 8, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "xayda_field", "width": 1248, "height": 576, "defaultSpawn": {"x": 48, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 168}], "waypoints": [{"id": "wp_40_25", "label": "Làng Kakarot", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 25, "targetX": 1200, "targetY": 168}, {"id": "wp_40_41", "label": "Rừng Nguyên Sinh & Thông XD", "kind": "right_edge", "signRect": {"x": 1118, "y": 220, "w": 120, "h": 36}, "showRangeX": [1148, 1298], "edgeTriggerX": [1224, 1298], "groundGlowX": 1232, "targetMapId": 41, "targetX": 53, "targetY": 264}], "npcs": [], "monsters": [{"template": "quy_xuong", "x": 238, "minX": 98, "maxX": 378}, {"template": "quy_xuong", "x": 366, "minX": 226, "maxX": 506}, {"template": "quy_xuong", "x": 495, "minX": 355, "maxX": 635}, {"template": "quy_xuong", "x": 624, "minX": 484, "maxX": 764}, {"template": "heo_xayda", "x": 752, "minX": 612, "maxX": 892}, {"template": "heo_xayda", "x": 881, "minX": 741, "maxX": 1021}, {"template": "heo_xayda", "x": 1009, "minX": 869, "maxX": 1149}]},
  {"id": 41, "key": "rung_thong_xayda", "name": "Rừng Nguyên Sinh & Thông XD", "toriMapId": 17, "teaMobiMapId": 17, "bgID": 9, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "xayda_field", "width": 1584, "height": 576, "defaultSpawn": {"x": 53, "y": 264}, "hitboxes": [{"x": -120, "y": 0, "w": 1824, "h": 264}], "waypoints": [{"id": "wp_41_40", "label": "Đồi Hoang & Làng Plant", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 40, "targetX": 1200, "targetY": 312}, {"id": "wp_41_27", "label": "TP. Vegeta & Núi Khỉ", "kind": "right_edge", "signRect": {"x": 1454, "y": 220, "w": 120, "h": 36}, "showRangeX": [1484, 1634], "edgeTriggerX": [1560, 1634], "groundGlowX": 1568, "targetMapId": 27, "targetX": 48, "targetY": 144}], "npcs": [], "monsters": [{"template": "quy_dat_me", "x": 267, "minX": 127, "maxX": 407}, {"template": "quy_dat_me", "x": 442, "minX": 302, "maxX": 582}, {"template": "quy_bay", "x": 617, "minX": 477, "maxX": 757}, {"template": "quy_bay", "x": 792, "minX": 652, "maxX": 932}, {"template": "quy_bay", "x": 966, "minX": 826, "maxX": 1106}, {"template": "nappa_fide", "x": 1141, "minX": 1001, "maxX": 1281}, {"template": "nappa_fide", "x": 1316, "minX": 1176, "maxX": 1456}]},
  {"id": 42, "key": "hang_khi_den", "name": "Vách Núi Đen & Hang Khỉ Đen", "toriMapId": 83, "teaMobiMapId": 83, "bgID": 0, "region": "Hành Tinh Xayda", "planetTheme": "xayda", "renderStyle": "prison_planet", "width": 1680, "height": 480, "defaultSpawn": {"x": 66, "y": 144}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 144}], "waypoints": [{"id": "wp_42_27", "label": "Về TP. Vegeta", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 27, "targetX": 1194, "targetY": 144}], "npcs": [], "monsters": [{"template": "khi_giap_sat", "x": 274, "minX": 134, "maxX": 414}, {"template": "khi_giap_sat", "x": 462, "minX": 322, "maxX": 602}, {"template": "khi_giap_sat", "x": 651, "minX": 511, "maxX": 791}, {"template": "khi_giap_sat", "x": 840, "minX": 700, "maxX": 980}, {"template": "khi_long_do", "x": 1028, "minX": 888, "maxX": 1168}, {"template": "khi_long_do", "x": 1217, "minX": 1077, "maxX": 1357}, {"template": "boss_broly", "x": 1405, "minX": 1265, "maxX": 1545}]},
  {"id": 43, "key": "ngu_hanh_son", "name": "Ngũ Hành Sơn (DataNRO)", "toriMapId": 122, "teaMobiMapId": 122, "bgID": 0, "region": "Trái Đất Mở Rộng", "planetTheme": "traidat", "renderStyle": "cliff_earth", "width": 1536, "height": 576, "defaultSpawn": {"x": 90, "y": 192}, "hitboxes": [{"x": -120, "y": 0, "w": 1776, "h": 192}], "waypoints": [{"id": "wp_43_15", "label": "Về Nam Kame", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 15, "targetX": 464, "targetY": 264}], "npcs": [{"id": "duong_tang", "name": "Đường Tăng", "kind": "sprite", "x": 190, "tex": "nhanvat/npc/datanro/duong_tang/stand.png", "avt": "nhanvat/npc/datanro/duong_tang/avt.png", "scale": 0.3, "nativeRight": true}, {"id": "tori_bot", "name": "Tori-Bot (Sự Kiện)", "kind": "sprite", "x": 320, "tex": "nhanvat/npc/datanro/tori_bot/stand.png", "avt": "nhanvat/npc/datanro/tori_bot/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "khi_long_do", "x": 297, "minX": 157, "maxX": 437}, {"template": "khi_long_do", "x": 532, "minX": 392, "maxX": 672}, {"template": "ga_chin_cua", "x": 768, "minX": 628, "maxX": 908}, {"template": "ga_chin_cua", "x": 1003, "minX": 863, "maxX": 1143}, {"template": "voi_chin_nga", "x": 1238, "minX": 1098, "maxX": 1378}]},
  {"id": 44, "key": "hanh_tinh_m2", "name": "Hành Tinh M-2 & Rudeeze", "toriMapId": 85, "teaMobiMapId": 85, "bgID": 0, "region": "Vũ Trụ & Phó Bản", "planetTheme": "xayda", "renderStyle": "babidi_ship", "width": 1680, "height": 528, "defaultSpawn": {"x": 224, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 168}], "waypoints": [], "npcs": [{"id": "tau_vu_tru", "name": "Phi Thuyền M-2", "kind": "spaceship", "x": 155, "y": 168, "tex": "vatpham/taubay/myTexture2dmaybay4b.png"}], "monsters": [{"template": "robot_bao_ve", "x": 290, "minX": 150, "maxX": 430}, {"template": "robot_bao_ve", "x": 510, "minX": 370, "maxX": 650}, {"template": "robot_bao_ve", "x": 730, "minX": 590, "maxX": 870}, {"template": "khi_long_vang", "x": 950, "minX": 810, "maxX": 1090}, {"template": "khi_long_vang", "x": 1170, "minX": 1030, "maxX": 1310}, {"template": "quy_chim", "x": 1390, "minX": 1250, "maxX": 1530}]},
  {"id": 45, "key": "hanh_tinh_potaufeu", "name": "Hành Tinh Potaufeu", "toriMapId": 139, "teaMobiMapId": 139, "bgID": 8, "region": "Vũ Trụ & Phó Bản", "planetTheme": "namek", "renderStyle": "bill_planet", "width": 1248, "height": 576, "defaultSpawn": {"x": 166, "y": 168}, "hitboxes": [{"x": -120, "y": 0, "w": 1488, "h": 168}], "waypoints": [], "npcs": [{"id": "tau_vu_tru", "name": "Phi Thuyền Jaco (Potaufeu)", "kind": "spaceship", "x": 115, "y": 168, "tex": "vatpham/taubay/myTexture2dmaybay2.png"}, {"id": "jaco", "name": "Jaco", "kind": "sprite", "x": 210, "tex": "nhanvat/npc/datanro/jaco/stand.png", "avt": "nhanvat/npc/datanro/jaco/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "linh_vu_tru", "x": 264, "minX": 124, "maxX": 404}, {"template": "linh_vu_tru", "x": 444, "minX": 304, "maxX": 584}, {"template": "linh_vu_tru", "x": 624, "minX": 484, "maxX": 764}, {"template": "linh_vu_tru", "x": 804, "minX": 664, "maxX": 944}, {"template": "copy_vegeta", "x": 984, "minX": 844, "maxX": 1124}]},
  {"id": 46, "key": "dia_nguc", "name": "Địa Ngục Tầng 1-4 (DataNRO)", "toriMapId": 167, "teaMobiMapId": 167, "bgID": 19, "region": "Thần Giới & Karin", "planetTheme": "xayda", "renderStyle": "future_ruins", "width": 1728, "height": 600, "defaultSpawn": {"x": 67, "y": 312}, "hitboxes": [{"x": -120, "y": 0, "w": 1968, "h": 312}], "waypoints": [{"id": "wp_46_13", "label": "Về Con Đường Rắn Độc", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 13, "targetX": 1598, "targetY": 144}], "npcs": [], "monsters": [{"template": "quy_do_dia_nguc", "x": 294, "minX": 154, "maxX": 434}, {"template": "quy_do_dia_nguc", "x": 522, "minX": 382, "maxX": 662}, {"template": "quy_do_dia_nguc", "x": 750, "minX": 610, "maxX": 890}, {"template": "quy_xanh_dia_nguc", "x": 978, "minX": 838, "maxX": 1118}, {"template": "quy_xanh_dia_nguc", "x": 1206, "minX": 1066, "maxX": 1346}, {"template": "hirudegarn", "x": 1434, "minX": 1294, "maxX": 1574}]},
  {"id": 47, "key": "phong_tn_myuu", "name": "Phòng TN Dr. Myuu & Thành Cổ", "toriMapId": 151, "teaMobiMapId": 179, "bgID": 11, "region": "Trái Đất Mở Rộng", "planetTheme": "xayda", "renderStyle": "city_earth", "width": 1680, "height": 504, "defaultSpawn": {"x": 86, "y": 216}, "hitboxes": [{"x": -120, "y": 0, "w": 1920, "h": 216}], "waypoints": [{"id": "wp_47_17", "label": "Về Thị Trấn Ginder", "kind": "left_edge", "signRect": {"x": 10, "y": 220, "w": 120, "h": 36}, "showRangeX": [-50, 100], "edgeTriggerX": [-50, 24], "groundGlowX": 16, "targetMapId": 17, "targetX": 720, "targetY": 168}], "npcs": [{"id": "dr_myuu", "name": "Dr. Myuu", "kind": "sprite", "x": 200, "tex": "nhanvat/npc/datanro/dr_myuu/stand.png", "avt": "nhanvat/npc/datanro/dr_myuu/avt.png", "scale": 0.3, "nativeRight": true}], "monsters": [{"template": "robot_bao_ve", "x": 312, "minX": 172, "maxX": 452}, {"template": "robot_bao_ve", "x": 576, "minX": 436, "maxX": 716}, {"template": "tai_tim", "x": 840, "minX": 700, "maxX": 980}, {"template": "tai_tim", "x": 1104, "minX": 964, "maxX": 1244}, {"template": "abo_kado", "x": 1368, "minX": 1228, "maxX": 1508}]}
];

export const WORLD_TOPOLOGY_LINES = [
  '[Hành Tinh Bill (14: Whis/Bill)] ↔ [Thánh Địa Kaio (37: Tổ Sư Kaio/Ôsin)]   [Phòng Tập (36: Yarirobe)]',
  '        ↑ (NPC Whis)                                      ↑',
  '[Khí Gas (35: Hatchiyack)] ← [THẦN ĐIỆN (12: Thượng Đế/Mr.Popo)] → [Rắn Độc (13: Bắc Kaio)] → [Địa Ngục (46)]',
  '        ↑',
  '  [Tháp Karin (11)] ↑ [Rừng Karin (10: Bò Mộng)] ↔ [Đông Karin (9: Lính canh)] → [Độc Nhãn (34)]',
  '                                              ↕',
  '[Vách Núi Aru (2: Bà Hạt Mít/Ca Lích)] ↔ [Làng Aru (1: Bunma/Mr.Popo)] → [Đồi Hoa Cúc (4)..Rừng (7)] → [ĐẢO KAME (8: Quy Lão/Santa)]',
  '   ↓ (Ca Lích)            ↕                                                                      ↓',
  '[TƯƠNG LAI (30: Bunma TL)] [Nhà Gôhan (0) / Trạm TĐ (3: Dr.Brief/Uron)]   [Nam Kame (15)] → [Ngũ Hành Sơn (43: Đường Tăng)]',
  '                         ↕                                                   ↓         → [Đại Hội/Babidi (16: Ôsin/Kibit)]',
  '    ┌────────────────────┼────────────────────┐                        [TP. Đông & Ginder (17)] → [Dr. Myuu (47)]',
  '    ↕                    ↕                    ↕                              ↓',
  '[TRẠM NAMẾC (21)]   [TRẠM XAYDA (26)]   [SIÊU THỊ (28: Ký Gửi)]           [Võ Đài Xên (18)]',
  '↔ Làng Mori (20: Dende)  ↔ Làng Kakarot (25: Appule) → Sân Sau (29) • Cold (31: Cooler)',
  '→ Đồi Nấm Tím (38)       → Làng Plant (40)           • M-2 (44) & Potaufeu (45: Jaco)',
  '→ Đảo Guru (22-23: Fide) → TP. Vegeta (27: Tapion)   • Ngục Tù (32: Cumber)'
];

export const GIFTCODES = {
  TANTHU: { gold: 50000, gem: 50, items: ['ve_quay', 'cuong_no', 'bo_huyet'], msg: 'Nhận Giftcode TANTHU: +50K Vàng, +50 Ngọc, Vé quay & Dược phẩm!' },
  NROWEB: { gold: 150000, gem: 120, items: ['vb_candauvan', 'trung_de_tu', 'bong_tai_c1'], msg: 'Nhận Giftcode NROWEB: +150K Vàng, +120 Ngọc, Cân Đẩu Vân, Trứng Đệ Tử & Bông Tai!' },
  TUONGLAI: { gold: 200000, gem: 150, items: ['nhan_thoi_khong', 'dl_kiem_vip'], msg: 'Nhận Giftcode TUONGLAI: Nhẫn Thời Không & Kiếm Ánh Sáng Ca Lích!' },
  DATANRO: { gold: 300000, gem: 250, items: ['capsule_vip', 'ao_thien_su', 'bong_tai_c2'], msg: 'Giftcode Chuẩn DataNRO: +300K Vàng, +250 Ngọc, Capsule VIP & Áo Thiên Sứ!' },
  BACHIP: { gold: 300000, gem: 250, items: ['capsule_vip', 'ao_thien_su', 'bong_tai_c2'], msg: 'Quà Tân Thủ Thiên Sứ: +300K Vàng, +250 Ngọc, Capsule VIP & Áo Thiên Sứ!' },
  ANHEMPHONG: { gold: 500000, gem: 350, items: ['ao_thien_su', 'quan_thien_su', 'gang_thien_su'], msg: 'Giftcode Thiên Sứ Tối Thượng: Trọn bộ Áo-Quần-Găng Thiên Sứ!' },
  NGOCRONG: { gold: 100000, gem: 100, items: ['nr_1s', 'nr_2s', 'nr_3s', 'nr_4s', 'nr_5s', 'nr_6s', 'nr_7s'], msg: 'Nhận trọn bộ 7 Viên Ngọc Rồng! Hãy mở Hành Trang gọi Rồng Thần ngay!' }
};

export function formatNroNum(n) {
  const num = Math.floor(Number(n) || 0);
  return num.toLocaleString('vi-VN');
}

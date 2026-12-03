// Cấu hình chuẩn Asset-Locked cho hệ thống Rồng Thần Trái Đất & Rồng Thần Namek (Porunga)

export const EARTH_SHENRON_ALLOWED_MAP_IDS = [1, 2, 8, 20, 21, 25, 26];
// 1: Làng Aru | 2: Vách Núi Aru | 8: Đảo Kame | 20: Làng Mori | 21: Vách Núi Moori | 25: Làng Kakarot | 26: Vách Núi Kakarot

export const NAMEK_SPAWN_MAP_IDS = [1, 2, 4, 5, 6, 7, 8, 9, 10, 20, 21, 22, 25, 26, 27, 38, 39, 40, 41];
export const NAMEK_SUMMON_MAP_ID = 20; // Làng Mori (Namếc)

export const EARTH_SHENRON_COOLDOWN_SEC = 30 * 60; // 30 phút toàn server
export const EARTH_SHENRON_TIMEOUT_SEC = 5 * 60;   // 5 phút chờ ước
export const NAMEK_SHENRON_COOLDOWN_SEC = 30 * 60;
export const NAMEK_SHENRON_TIMEOUT_SEC = 5 * 60;
export const SUPER_SHENRON_COOLDOWN_SEC = 30;      // Ngọc Rồng Siêu Cấp hồi nhanh
export const SUPER_SHENRON_TIMEOUT_SEC = 5 * 60;

export const GOLD_CAP = 2_000_000_000;
export const GEM_CAP = 10_000_000;
export const BASE_CRIT_CAP = 10; // Tối đa 10% chí mạng gốc từ điều ước Rồng Thần
export const SUPER_CRIT_CAP = 20; // Tối đa 20% chí mạng gốc từ Rồng Thần Siêu Cấp
export const GLOVE_MAX_UPGRADE = 7; // Tối đa 7★ găng tay
export const SUPER_EQUIP_MAX_UPGRADE = 8; // Tối đa 8★ khi ước Rồng Thần Siêu Cấp
export const POWER_WISH_MIN_THRESHOLD = 1000; // Tránh lạm phát tài khoản chưa rèn luyện

export const EARTH_WISHES = [
  {
    id: 'glove_up',
    title: 'Nâng 1 Cấp\nGăng Đang Mang',
    desc: 'Tăng +1 cấp sao cho Găng tay đang trang bị (tối đa 7★) & tính lại Sức đánh.',
    validate(player) {
      const glove = player.equipped?.gang;
      if (!glove) return { ok: false, error: 'Bạn chưa trang bị Găng tay nào trên người!' };
      const curStar = Number(glove.stars || 0);
      if (curStar >= GLOVE_MAX_UPGRADE) {
        return { ok: false, error: `Găng tay đang mang đã đạt cấp tối đa (${GLOVE_MAX_UPGRADE}★)!` };
      }
      return { ok: true };
    },
    apply(player, engine) {
      const glove = player.equipped.gang;
      glove.stars = Math.min(GLOVE_MAX_UPGRADE, (glove.stars || 0) + 1);
      glove.sockets = Math.max(glove.sockets || 0, glove.stars);
      engine.recalcStats();
      return `Rồng Thần phù phép: Găng đang mang thăng lên ${glove.stars}★! Sức đánh: ${engine.player.attack.toLocaleString('vi-VN')}`;
    }
  },
  {
    id: 'detu_reroll',
    title: 'Đổi Chiêu 2, 3\nĐệ Tử',
    desc: 'Ngẫu nhiên đổi lại Chiêu 2 và Chiêu 3 cho Đệ Tử đã mở khóa kỹ năng.',
    validate(player) {
      if (!player.detu) return { ok: false, error: 'Bạn chưa sở hữu Đệ Tử! Không thể thực hiện điều ước này.' };
      const unlocked = (player.detu.power || 0) >= 10000 || Boolean(player.detu.skill2) || Boolean(player.detu.skill3);
      if (!unlocked) {
        return { ok: false, error: 'Đệ Tử chưa mở khóa Chiêu 2 hoặc Chiêu 3 (cần >= 10.000 SM)!' };
      }
      return { ok: true };
    },
    apply(player) {
      const s2Pool = ['Kamejoko', 'Antomic', 'Masenko'];
      const s3Pool = ['Thái Dương Hạ San', 'Tái Tạo Năng Lượng', 'Khiên Năng Lượng'];
      const prev2 = player.detu.skill2;
      const prev3 = player.detu.skill3;
      const pickDiff = (pool, prev) => {
        const filtered = pool.filter((x) => x !== prev);
        return (filtered.length > 0 ? filtered : pool)[Math.floor(Math.random() * (filtered.length || pool.length))];
      };
      player.detu.skill2 = pickDiff(s2Pool, prev2);
      player.detu.skill3 = pickDiff(s3Pool, prev3);
      return `Rồng Thần cải tạo Đệ Tử: Chiêu 2 [${player.detu.skill2}] • Chiêu 3 [${player.detu.skill3}]!`;
    }
  },
  {
    id: 'crit_up',
    title: 'Tăng +2%\nChí Mạng Gốc',
    desc: `Cộng vĩnh viễn +2% Chí mạng gốc (trần tối đa ${BASE_CRIT_CAP}% đối với ước nguyện thường).`,
    validate(player) {
      if (Number(player.baseCrit || 0) >= BASE_CRIT_CAP) {
        return { ok: false, error: `Chí mạng gốc đã đạt ngưỡng tối đa (${BASE_CRIT_CAP}%)!` };
      }
      if (Number(player.crit || 0) >= 95) {
        return { ok: false, error: 'Chỉ số Chí mạng tổng đã đạt ngưỡng tối đa!' };
      }
      return { ok: true };
    },
    apply(player, engine) {
      player.baseCrit = Math.min(BASE_CRIT_CAP, Number(player.baseCrit || 0) + 2);
      engine.recalcStats();
      return `Rồng Thần ban phước: +2% Chí mạng gốc vĩnh viễn (Chí mạng gốc: ${player.baseCrit}% • Tổng: ${player.crit}%)!`;
    }
  },
  {
    id: 'rich_wealth',
    title: 'Giàu Có\n+2Tr Vàng / +500 Ngọc',
    desc: 'Nhận ngay 2.000.000 Vàng & 500 Ngọc Xanh (kiểm tra giới hạn trần Gold/Gem).',
    validate(player) {
      if (Number(player.gold || 0) + 2_000_000 > GOLD_CAP) {
        return { ok: false, error: 'Số Vàng sau khi nhận vượt quá giới hạn tối đa (2 Tỷ Vàng)!' };
      }
      if (Number(player.gem || 0) + 500 > GEM_CAP) {
        return { ok: false, error: 'Số Ngọc sau khi nhận vượt quá giới hạn tối đa!' };
      }
      return { ok: true };
    },
    apply(player) {
      player.gold = Number(player.gold || 0) + 2_000_000;
      player.gem = Number(player.gem || 0) + 500;
      return 'Rồng Thần ban kho báu: +2.000.000 Vàng & +500 Ngọc Xanh!';
    }
  },
  {
    id: 'power_up',
    title: 'Tăng +500K\nSức Mạnh & TN',
    desc: 'Cộng trực tiếp +500.000 Sức mạnh & +500.000 Tiềm năng cho chiến binh.',
    validate(player) {
      if (Number(player.power || 0) < POWER_WISH_MIN_THRESHOLD) {
        return { ok: false, error: `Cần đạt ít nhất ${POWER_WISH_MIN_THRESHOLD.toLocaleString('vi-VN')} Sức mạnh để nhận tinh hoa Rồng Thần!` };
      }
      return { ok: true };
    },
    apply(player, engine) {
      player.power = Number(player.power || 0) + 500_000;
      player.potential = Number(player.potential || 0) + 500_000;
      engine.recalcStats();
      return 'Rồng Thần khai mở khí lực: +500.000 Sức Mạnh & +500.000 Tiềm Năng!';
    }
  },
  {
    id: 'handsome',
    title: 'Đẹp Trai\nNhất Vũ Trụ',
    desc: 'Nhận Cải Trang & Danh hiệu Bạch Hạc Tuyệt Mỹ (yêu cầu còn 1 ô hành trang).',
    validate(player) {
      if (!Array.isArray(player.bag) || player.bag.length >= 20) {
        return { ok: false, error: 'Hành trang không còn chỗ trống! Hãy dọn ít nhất 1 ô rồi ước lại.' };
      }
      return { ok: true };
    },
    apply(player, engine) {
      engine.addItemToBag('ct_ayaka');
      player.handsomeTitle = true;
      return 'Rồng Thần mỉm cười: Bạn đã trở thành Đẹp Trai Nhất Vũ Trụ (+Cải Trang Bạch Hạc)!';
    }
  }
];

export const NAMEK_WISHES = [
  {
    id: 'nm_gem_fortune',
    title: 'Ước Kho Báu\n+1.000 Ngọc Xanh',
    desc: 'Porunga ban 1.000 Ngọc Xanh & +10.000.000 Vàng toàn đội/chiến binh.',
    validate(player) {
      if (Number(player.gem || 0) + 1000 > GEM_CAP) {
        return { ok: false, error: 'Số Ngọc vượt quá giới hạn tối đa!' };
      }
      return { ok: true };
    },
    apply(player) {
      player.gem = Number(player.gem || 0) + 1000;
      player.gold = Math.min(GOLD_CAP, Number(player.gold || 0) + 10_000_000);
      return 'Porunga ban phước: +1.000 Ngọc Xanh & +10.000.000 Vàng!';
    }
  },
  {
    id: 'nm_power_surge',
    title: 'Thức Tỉnh Namek\n+1Tr SM & Tiềm Năng',
    desc: 'Tăng +1.000.000 Sức Mạnh & +1.000.000 Tiềm Năng.',
    validate() {
      return { ok: true };
    },
    apply(player, engine) {
      player.power = Number(player.power || 0) + 1_000_000;
      player.potential = Number(player.potential || 0) + 1_000_000;
      engine.recalcStats();
      return 'Porunga khai thông kinh mạch: +1.000.000 Sức Mạnh & +1.000.000 Tiềm Năng!';
    }
  },
  {
    id: 'nm_gang_vip',
    title: 'Rèn Trang Bị\n+1★ Toàn Thân',
    desc: 'Cộng thêm +1★ (tối đa 7★) cho các món Áo, Quần, Găng, Giày, Rađa đang mặc.',
    validate(player) {
      const slots = ['ao', 'quan', 'gang', 'giay', 'rada'];
      const hasUpgradable = slots.some((s) => player.equipped?.[s] && (player.equipped[s].stars || 0) < 7);
      if (!hasUpgradable) {
        return { ok: false, error: 'Trang bị chính đều đã đạt tối đa 7★ hoặc chưa mặc!' };
      }
      return { ok: true };
    },
    apply(player, engine) {
      ['ao', 'quan', 'gang', 'giay', 'rada'].forEach((s) => {
        const eq = player.equipped?.[s];
        if (eq && (eq.stars || 0) < 7) {
          eq.stars = (eq.stars || 0) + 1;
          eq.sockets = Math.max(eq.sockets || 0, eq.stars);
        }
      });
      engine.recalcStats();
      return 'Porunga cường hóa: Toàn bộ trang bị đang mặc tăng +1★!';
    }
  },
  {
    id: 'nm_caitrang_god',
    title: 'Chiến Thần Namek\nCải Trang + Hào Quang',
    desc: 'Nhận ngay Cải Trang Super Saiyan God & Hào Quang Rồng Thần (cần >= 1 ô trống).',
    validate(player) {
      if (!Array.isArray(player.bag) || player.bag.length >= 20) {
        return { ok: false, error: 'Hành trang đã đầy! Cần tối thiểu 1 ô trống.' };
      }
      return { ok: true };
    },
    apply(player, engine) {
      engine.addItemToBag('ct_goku_ssj_god');
      if (player.bag.length < 20) engine.addItemToBag('aura_rong');
      return 'Porunga trao tặng Cải Trang Goku Siêu Thần & Hào Quang Rồng Thần!';
    }
  }
];

export const SUPER_WISHES = [
  {
    id: 'super_gear_up',
    title: 'Thăng +1★\nToàn Trang Bị',
    desc: `Nâng +1★ (tối đa ${SUPER_EQUIP_MAX_UPGRADE}★) cho Áo, Quần, Găng, Giày, Rađa đang mặc.`,
    validate(player) {
      const slots = ['ao', 'quan', 'gang', 'giay', 'rada'];
      const hasUpgradable = slots.some((s) => player.equipped?.[s] && Number(player.equipped[s].stars || 0) < SUPER_EQUIP_MAX_UPGRADE);
      if (!hasUpgradable) {
        return { ok: false, error: `Trang bị chính đều đã đạt giới hạn tối thượng (${SUPER_EQUIP_MAX_UPGRADE}★)!` };
      }
      return { ok: true };
    },
    apply(player, engine) {
      let upgraded = 0;
      ['ao', 'quan', 'gang', 'giay', 'rada'].forEach((s) => {
        const eq = player.equipped?.[s];
        if (eq && Number(eq.stars || 0) < SUPER_EQUIP_MAX_UPGRADE) {
          eq.stars = Number(eq.stars || 0) + 1;
          eq.sockets = Math.max(eq.sockets || 0, Math.min(7, eq.stars));
          upgraded += 1;
        }
      });
      engine.recalcStats();
      return `Rồng Thần Siêu Cấp ban thần lực: Nâng +1★ cho ${upgraded} trang bị đang mặc!`;
    }
  },
  {
    id: 'super_crit_up',
    title: 'Tăng +4%\nChí Mạng Gốc',
    desc: `Cộng vĩnh viễn +4% Chí mạng gốc (trần Siêu Cấp ${SUPER_CRIT_CAP}%).`,
    validate(player) {
      if (Number(player.baseCrit || 0) >= SUPER_CRIT_CAP) {
        return { ok: false, error: `Chí mạng gốc đã đạt đỉnh Siêu Cấp (${SUPER_CRIT_CAP}%)!` };
      }
      return { ok: true };
    },
    apply(player, engine) {
      player.baseCrit = Math.min(SUPER_CRIT_CAP, Number(player.baseCrit || 0) + 4);
      engine.recalcStats();
      return `Rồng Thần Siêu Cấp gia tăng chí mạng gốc lên ${player.baseCrit}% (Tổng: ${player.crit}%)!`;
    }
  },
  {
    id: 'super_wealth',
    title: 'Kho Báu VIP\n+20Tr Vàng / +2K Ngọc',
    desc: 'Nhận ngay +20.000.000 Vàng & +2.000 Ngọc Xanh Siêu Cấp.',
    validate(player) {
      if (Number(player.gold || 0) + 20_000_000 > GOLD_CAP && Number(player.gem || 0) + 2000 > GEM_CAP) {
        return { ok: false, error: 'Kho Vàng & Ngọc đã đầy giới hạn trần!' };
      }
      return { ok: true };
    },
    apply(player) {
      player.gold = Math.min(GOLD_CAP, Number(player.gold || 0) + 20_000_000);
      player.gem = Math.min(GEM_CAP, Number(player.gem || 0) + 2000);
      return 'Rồng Thần Siêu Cấp ban kho báu: +20.000.000 Vàng & +2.000 Ngọc Xanh!';
    }
  },
  {
    id: 'super_power',
    title: 'Bộc Phát +5Tr\nSức Mạnh & TN',
    desc: 'Cộng trực tiếp +5.000.000 Sức Mạnh & +5.000.000 Tiềm Năng.',
    validate() {
      return { ok: true };
    },
    apply(player, engine) {
      player.power = Number(player.power || 0) + 5_000_000;
      player.potential = Number(player.potential || 0) + 5_000_000;
      engine.recalcStats();
      return 'Rồng Thần Siêu Cấp khai mở giới hạn: +5.000.000 Sức Mạnh & +5.000.000 Tiềm Năng!';
    }
  },
  {
    id: 'super_detu_awaken',
    title: 'Thức Tỉnh\nĐệ Tử Thần',
    desc: 'Tăng +2.000.000 SM Đệ Tử & đổi lại Chiêu 2, 3 tối ưu (hoặc ban Đệ Tử nếu chưa có).',
    validate() {
      return { ok: true };
    },
    apply(player, engine) {
      if (!player.detu && typeof engine.unlockDetu === 'function') {
        engine.unlockDetu(true);
      }
      if (player.detu) {
        player.detu.power = Number(player.detu.power || 0) + 2_000_000;
        player.detu.maxHp = Math.max(player.detu.maxHp || 1000, Number(player.detu.maxHp || 0) + 120000);
        player.detu.hp = player.detu.maxHp;
        player.detu.attack = Number(player.detu.attack || 0) + 12000;
        const s2Pool = ['Kamejoko', 'Antomic', 'Masenko'];
        const s3Pool = ['Thái Dương Hạ San', 'Tái Tạo Năng Lượng', 'Khiên Năng Lượng'];
        player.detu.skill2 = s2Pool[Math.floor(Math.random() * s2Pool.length)];
        player.detu.skill3 = s3Pool[Math.floor(Math.random() * s3Pool.length)];
      }
      return `Rồng Thần Siêu Cấp thức tỉnh Đệ Tử: +2.000.000 SM (${player.detu?.skill2 || 'Kamejoko'} • ${player.detu?.skill3 || 'Khiên Năng Lượng'})!`;
    }
  },
  {
    id: 'super_cosmetic',
    title: 'Cải Trang &\nHào Quang Thần',
    desc: 'Nhận ngay Cải Trang Super Black Rosé + Hào Quang Rồng Thần (cần >= 1 ô trống).',
    validate(player) {
      if (!Array.isArray(player.bag) || player.bag.length >= 20) {
        return { ok: false, error: 'Hành trang không còn chỗ trống! Hãy dọn ít nhất 1 ô rồi ước lại.' };
      }
      return { ok: true };
    },
    apply(player, engine) {
      engine.addItemToBag('ct_black_rose');
      if (player.bag.length < 20) engine.addItemToBag('aura_rong');
      player.handsomeTitle = true;
      return 'Rồng Thần Siêu Cấp ban tặng Cải Trang Super Black Rosé & Hào Quang Rồng Thần!';
    }
  }
];

// Tự động hiệu chuẩn tọa độ khớp nối nguyên bản (Chân <-> Thân <-> Đầu) cho toàn bộ nhân vật & Cải Trang
// chan: [w, h, hipX, hipYFromBot, footPadBot]
// than: [w, h, hipX, hipYFromBot, neckX, neckYFromBot]
// dau : [w, h, chinX, chinYFromBot]

export const NUMERIC_FULL_CAITRANG = {
  "bong_tai_1_namek": {
    "daudung": "5306.png",
    "dauchay": "5307.png",
    "avt": "5342.png",
    "thandung": "5309.png",
    "thanchay": [
      "5310.png",
      "5308.png",
      "5311.png",
      "5315.png",
      "5310.png"
    ],
    "thannhay": "5322.png",
    "thanroi": "5319.png",
    "thanbay": "5312.png",
    "thanthu": "5315.png",
    "attack": [
      "5314.png",
      "5313.png",
      "5317.png",
      "5321.png",
      "5316.png"
    ],
    "chandung": "5324.png",
    "changong": "5332.png",
    "chanchay": [
      "5328.png",
      "5329.png",
      "5330.png",
      "5326.png",
      "5327.png"
    ],
    "channhay": "5333.png",
    "chanroi": "5336.png",
    "chanbay": "5331.png"
  },
  "bong_tai_2_namek": {
    "daudung": "8026.png",
    "dauchay": "8027.png",
    "avt": "8057.png",
    "thandung": "8029.png",
    "thanchay": [
      "8030.png",
      "8031.png",
      "8032.png",
      "8033.png",
      "8034.png"
    ],
    "thannhay": "8037.png",
    "thanroi": "8036.png",
    "thanbay": "8041.png",
    "thanthu": "8028.png",
    "attack": [
      "8038.png",
      "8039.png",
      "8040.png",
      "8042.png",
      "8043.png"
    ],
    "chandung": "8045.png",
    "changong": "8053.png",
    "chanchay": [
      "8046.png",
      "8047.png",
      "8048.png",
      "8049.png",
      "8050.png"
    ],
    "channhay": "8051.png",
    "chanroi": "8052.png",
    "chanbay": "8044.png"
  },
  "bong_tai_3_namek": {
    "daudung": "18026.png",
    "dauchay": "18027.png",
    "avt": "18057.png",
    "thandung": "18029.png",
    "thanchay": [
      "18030.png",
      "18031.png",
      "18032.png",
      "18033.png",
      "18034.png"
    ],
    "thannhay": "18037.png",
    "thanroi": "18036.png",
    "thanbay": "18041.png",
    "thanthu": "18028.png",
    "attack": [
      "18038.png",
      "18039.png",
      "18040.png",
      "18042.png",
      "18043.png"
    ],
    "chandung": "18045.png",
    "changong": "18053.png",
    "chanchay": [
      "18046.png",
      "18047.png",
      "18048.png",
      "18049.png",
      "18050.png"
    ],
    "channhay": "18051.png",
    "chanroi": "18052.png",
    "chanbay": "18044.png"
  },
  "hop_the_thuong_namek": {
    "daudung": "3901.png",
    "dauchay": "3902.png",
    "avt": "3932.png",
    "thandung": "3903.png",
    "thanchay": [
      "3904.png",
      "3905.png",
      "3906.png",
      "3907.png",
      "3908.png"
    ],
    "thannhay": "3911.png",
    "thanroi": "3913.png",
    "thanbay": "3931.png",
    "thanthu": "3917.png",
    "attack": [
      "3910.png",
      "3912.png",
      "3914.png",
      "3915.png",
      "3909.png"
    ],
    "chandung": "3918.png",
    "changong": "3924.png",
    "chanchay": [
      "3919.png",
      "3920.png",
      "3921.png",
      "3922.png",
      "3923.png"
    ],
    "channhay": "3930.png",
    "chanroi": "3928.png",
    "chanbay": "3929.png"
  },
  "hop_the_thuong_xayda": {
    "daudung": "5834.png",
    "dauchay": "5835.png",
    "avt": "5929.png",
    "thandung": "5838.png",
    "thanchay": [
      "5839.png",
      "5840.png",
      "5841.png",
      "5842.png",
      "5843.png"
    ],
    "thannhay": "5844.png",
    "thanroi": "5846.png",
    "thanbay": "5850.png",
    "thanthu": "5836.png",
    "attack": [
      "5837.png",
      "5847.png",
      "5848.png",
      "5849.png",
      "5845.png"
    ],
    "chandung": "5852.png",
    "changong": "5854.png",
    "chanchay": [
      "5860.png",
      "5861.png",
      "5862.png",
      "5863.png",
      "5864.png"
    ],
    "channhay": "5857.png",
    "chanroi": "5859.png",
    "chanbay": "5858.png"
  }
};

export const CAITRANG_ATTACK_FRAMES = {
  "ayaka": [
    "thanthu.png",
    "22693.png",
    "22694.png",
    "22695.png",
    "22696.png"
  ],
  "bong_tai_1_namek": [
    "5314.png",
    "5313.png",
    "5317.png",
    "5321.png",
    "5316.png"
  ],
  "bong_tai_1_traidat": [
    "thanthu.png",
    "3831.png",
    "3832.png",
    "3833.png",
    "3834.png"
  ],
  "bong_tai_1_xayda": [
    "3831.png",
    "3832.png",
    "3833.png",
    "3834.png",
    "3835.png",
    "3836.png"
  ],
  "bong_tai_2_namek": [
    "8038.png",
    "8039.png",
    "8040.png",
    "8042.png",
    "8043.png"
  ],
  "bong_tai_2_traidat": [
    "thanthu.png",
    "7972.png",
    "7973.png",
    "7974.png",
    "7975.png"
  ],
  "bong_tai_2_xayda": [
    "7996.png",
    "8005.png",
    "8006.png",
    "8007.png",
    "8008.png",
    "8009.png"
  ],
  "bong_tai_3_namek": [
    "18038.png",
    "18039.png",
    "18040.png",
    "18042.png",
    "18043.png"
  ],
  "bong_tai_3_traidat": [
    "thanthu.png",
    "13609.png",
    "13610.png",
    "13611.png",
    "13612.png"
  ],
  "bong_tai_3_xayda": [
    "thanthu.png",
    "17972.png",
    "17973.png",
    "17974.png",
    "17975.png"
  ],
  "broly_lssj": [
    "thanthu.png",
    "21849.png",
    "21850.png",
    "21852.png",
    "21853.png"
  ],
  "gohan_beast": [
    "thanthu.png",
    "12110.png",
    "12111.png",
    "12113.png",
    "12114.png"
  ],
  "goku_black": [
    "thanthu.png",
    "5150.png",
    "5153.png",
    "5154.png",
    "5155.png"
  ],
  "goku_black_rose": [
    "thanthu.png",
    "5150.png",
    "5153.png",
    "5154.png",
    "5155.png"
  ],
  "hop_the_thuong_namek": [
    "3910.png",
    "3912.png",
    "3914.png",
    "3915.png",
    "3909.png"
  ],
  "hop_the_thuong_traidat": [
    "3800.png",
    "3801.png",
    "3802.png",
    "3803.png",
    "3804.png",
    "3805.png"
  ],
  "hop_the_thuong_xayda": [
    "5837.png",
    "5847.png",
    "5848.png",
    "5849.png",
    "5845.png"
  ],
  "khi_1": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_2": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_3": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_4": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_5": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_6": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_7": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "khi_8": [
    "thanthu.png",
    "2209.png",
    "2216.png",
    "2220.png",
    "2221.png",
    "2228.png"
  ],
  "set_base_traidat": [
    "thanthu.png",
    "2839.png",
    "2840.png",
    "2841.png",
    "2842.png"
  ],
  "xiao": [
    "thanthu.png",
    "22659.png",
    "22660.png",
    "22661.png",
    "22662.png"
  ]
};

export const HEAD_ON_TOP_CAITRANG = new Set(["ayaka", "xiao"]);

export const HEAD_SCALE_MULT = {
  goku_ssj_god: 0.84,
  goku_black: 0.90
};

export const CAITRANG_SCALE_MULT = {
  ayaka: 0.80,
  xiao: 0.86,
  gohan_beast: 0.85,
  broly_lssj: 0.88,
  bong_tai_1_traidat: 0.90,
  bong_tai_1_xayda: 0.90,
  bong_tai_2_traidat: 0.92,
  bong_tai_2_xayda: 0.92,
  bong_tai_3_traidat: 0.88,
  bong_tai_3_xayda: 0.90,
  hop_the_thuong_traidat: 0.90,
  khi_1: 0.72, khi_2: 0.72, khi_3: 0.72, khi_4: 0.68,
  khi_5: 0.68, khi_6: 0.68, khi_7: 0.68, khi_8: 0.68,
  set_base_traidat: 1.05,
  goku_ssj_god: 0.96
};

export const MODULAR_PART_ANCHORS = {"nhanvat/traidat/avatar/Goku_base/dauchay.png":[96,80,55.6,1],"nhanvat/traidat/avatar/Goku_base/daudung.png":[96,80,49.4,6],"nhanvat/traidat/avatar/Krillin_base/dauchay.png":[56,60,35.4,4],"nhanvat/traidat/avatar/Krillin_base/daudung.png":[52,60,29.4,3],"nhanvat/traidat/avatar/Yamcha_base/dauchay.png":[96,92,54.9,13],"nhanvat/traidat/avatar/Yamcha_base/daudung.png":[96,96,50.8,18],"nhanvat/xayda/avatar/Cađíc_base/dauchay.png":[92,96,47.9,3],"nhanvat/xayda/avatar/Cađíc_base/daudung.png":[92,100,48.4,4],"nhanvat/xayda/avatar/Rađíc_base/dauchay.png":[56,60,35.4,4],"nhanvat/xayda/avatar/Rađíc_base/daudung.png":[52,60,29.4,3],"nhanvat/xayda/avatar/Kakalot_base/dauchay.png":[96,92,54.9,13],"nhanvat/xayda/avatar/Kakalot_base/daudung.png":[96,96,50.8,18],"nhanvat/namek/avatar/namek_base/dauchay.png":[92,76,44.8,6],"nhanvat/namek/avatar/namek_base/daudung.png":[96,80,46.4,6],"nhanvat/traidat/do/set_cam/chanbay.png":[72,48,56.7,36,0],"nhanvat/traidat/do/set_cam/chanchay (1).png":[56,48,31.3,45.0,0],"nhanvat/traidat/do/set_cam/chanchay (2).png":[84,40,44.0,37.0,0],"nhanvat/traidat/do/set_cam/chanchay (3).png":[56,44,32.1,41.0,0],"nhanvat/traidat/do/set_cam/chanchay (4).png":[88,44,41.6,41.0,0],"nhanvat/traidat/do/set_cam/chanchay (5).png":[68,48,31.7,45.0,1],"nhanvat/traidat/do/set_cam/chandung.png":[68,48,32.0,45.0,0],"nhanvat/traidat/do/set_cam/changong.png":[88,44,53.1,41.0,0],"nhanvat/traidat/do/set_cam/channhay.png":[60,60,23.6,52.0,0],"nhanvat/traidat/do/set_cam/chanroi.png":[60,76,19.6,72.0,0],"nhanvat/traidat/do/set_cam/thanban.png":[88,48,47.1,4.0,57.2,32.0],"nhanvat/traidat/do/set_cam/thanchay (1).png":[56,32,21.5,2.0,19.4,27.0],"nhanvat/traidat/do/set_cam/thanchay (2).png":[80,28,34.0,4.0,27.1,23.0],"nhanvat/traidat/do/set_cam/thanchay (3).png":[60,32,27.7,5.0,26.7,26.0],"nhanvat/traidat/do/set_cam/thanchay (4).png":[72,32,36.3,2.0,35.0,24.0],"nhanvat/traidat/do/set_cam/thanchay (5).png":[60,36,35.5,6.0,29.9,27.5],"nhanvat/traidat/do/set_cam/thandung.png":[72,48,35.0,21.0,35.8,38.0],"nhanvat/traidat/do/set_cam/thangong.png":[72,44,34.9,2.0,34.8,26.0],"nhanvat/traidat/do/set_cam/thannhay.png":[96,48,49.4,2.0,48.2,17.0],"nhanvat/traidat/do/set_cam/thanroi.png":[108,72,60.9,2.0,66.0,18.5],"nhanvat/traidat/do/set_cam/thanthu.png":[72,48,30.4,2.0,41.4,40.0],"nhanvat/traidat/do/set_base/588.png":[68,96,38.9,14.0,48.4,89.0],"nhanvat/traidat/do/set_base/589.png":[96,40,34.0,2.0,32.0,26.0],"nhanvat/traidat/do/set_base/590.png":[100,56,41.1,18.0,52.4,38.0],"nhanvat/traidat/do/set_base/591.png":[64,60,36.7,2.0,36.0,33.0],"nhanvat/traidat/do/set_base/592.png":[76,44,42.0,10.0,38.4,37.0],"nhanvat/traidat/do/set_base/593.png":[72,44,31.7,3.0,23.7,37.0],"nhanvat/traidat/do/set_base/594.png":[88,48,39.0,6.0,34.8,31.0],"nhanvat/traidat/do/set_base/605.png":[80,88,34.3,8.0,46.5,80.0],"nhanvat/traidat/do/set_base/606.png":[96,96,19.7,18.0,44.4,74.0],"nhanvat/traidat/do/set_base/607.png":[108,92,35.9,33.0,64.7,69.0],"nhanvat/traidat/do/set_base/chanbay.png":[72,48,54.9,36,0],"nhanvat/traidat/do/set_base/chanchay (1).png":[56,48,31.2,45.0,0],"nhanvat/traidat/do/set_base/chanchay (2).png":[88,40,44.1,37.0,0],"nhanvat/traidat/do/set_base/chanchay (3).png":[56,44,33.8,41.0,0],"nhanvat/traidat/do/set_base/chanchay (4).png":[92,44,45.0,41.0,0],"nhanvat/traidat/do/set_base/chanchay (5).png":[72,48,31.3,45.0,0],"nhanvat/traidat/do/set_base/chandung.png":[68,48,31.4,45.0,0],"nhanvat/traidat/do/set_base/changong.png":[88,44,50.1,41.0,0],"nhanvat/traidat/do/set_base/channhay.png":[60,60,23.5,48.0,0],"nhanvat/traidat/do/set_base/chanroi.png":[61,75,20.8,68.0,0],"nhanvat/traidat/do/set_base/thanchay (1).png":[56,32,22.1,3.0,19.4,26.0],"nhanvat/traidat/do/set_base/thanchay (2).png":[80,32,35.0,6.0,29.7,25.0],"nhanvat/traidat/do/set_base/thanchay (3).png":[60,32,26.5,5.0,21.3,27.0],"nhanvat/traidat/do/set_base/thanchay (4).png":[72,32,32.6,4.0,27.5,24.0],"nhanvat/traidat/do/set_base/thanchay (5).png":[60,36,28.3,12.0,23.2,30.0],"nhanvat/traidat/do/set_base/thandung.png":[72,48,32.0,22.0,29.4,40.0],"nhanvat/traidat/do/set_base/thannhay.png":[96,48,48.2,2.0,43.1,20.0],"nhanvat/traidat/do/set_base/thanroi.png":[108,72,62.0,2.0,65.1,13.1],"nhanvat/traidat/do/set_base/thanthu.png":[72,48,30.6,2.0,41.8,40.0],"nhanvat/traidat/do/set_huy_diet/6261.png":[64,60,37.2,2.0,37.2,36.0],"nhanvat/traidat/do/set_huy_diet/6262.png":[104,56,45.5,12.0,51.8,33.0],"nhanvat/traidat/do/set_huy_diet/6263.png":[104,40,34.9,2.0,47.2,34.0],"nhanvat/traidat/do/set_huy_diet/6264.png":[76,96,38.5,12.0,49.4,89.0],"nhanvat/traidat/do/set_huy_diet/6265.png":[96,48,60.3,2.0,68.6,36.0],"nhanvat/traidat/do/set_huy_diet/6266.png":[88,44,40.1,2.0,40.2,29.0],"nhanvat/traidat/do/set_huy_diet/6267.png":[92,44,43.7,6.0,37.4,37.0],"nhanvat/traidat/do/set_huy_diet/6275.png":[104,88,27.7,15.0,44.7,60.0],"nhanvat/traidat/do/set_huy_diet/6276.png":[76,96,30.7,8.0,37.3,69.0],"nhanvat/traidat/do/set_huy_diet/6277.png":[96,92,16.6,12.0,31.9,73.0],"nhanvat/traidat/do/set_huy_diet/chanbay.png":[72,56,56.0,42,0],"nhanvat/traidat/do/set_huy_diet/chanchay (1).png":[56,48,31.6,45.0,0],"nhanvat/traidat/do/set_huy_diet/chanchay (2).png":[84,40,46.9,35.0,0],"nhanvat/traidat/do/set_huy_diet/chanchay (3).png":[56,44,33.2,41.0,0],"nhanvat/traidat/do/set_huy_diet/chanchay (4).png":[88,44,44.3,41.0,0],"nhanvat/traidat/do/set_huy_diet/chanchay (5).png":[68,48,31.2,45.0,0],"nhanvat/traidat/do/set_huy_diet/chandung.png":[68,44,35.4,41.0,0],"nhanvat/traidat/do/set_huy_diet/changong.png":[92,44,51.7,41.0,0],"nhanvat/traidat/do/set_huy_diet/channhay.png":[60,60,24.1,53.0,0],"nhanvat/traidat/do/set_huy_diet/chanroi.png":[60,76,17.8,69.0,0],"nhanvat/traidat/do/set_huy_diet/thanchay (1).png":[56,40,25.9,3.0,27.2,29.0],"nhanvat/traidat/do/set_huy_diet/thanchay (2).png":[80,36,39.8,5.0,36.6,26.0],"nhanvat/traidat/do/set_huy_diet/thanchay (3).png":[56,36,28.5,3.0,23.2,24.0],"nhanvat/traidat/do/set_huy_diet/thanchay (4).png":[60,32,27.0,2.0,20.8,22.0],"nhanvat/traidat/do/set_huy_diet/thanchay (5).png":[52,36,22.0,4.0,17.6,25.0],"nhanvat/traidat/do/set_huy_diet/thandung.png":[84,52,41.2,12.0,41.1,34.0],"nhanvat/traidat/do/set_huy_diet/thannhay.png":[96,48,50.1,2.0,48.5,21.0],"nhanvat/traidat/do/set_huy_diet/thanroi.png":[108,76,64.8,2.0,65.5,25.8],"nhanvat/traidat/do/set_huy_diet/thanthu.png":[72,48,31.9,2.0,38.2,39.0],"nhanvat/xayda/do/set_cam/chanbay.png":[68,48,52.3,36,0],"nhanvat/xayda/do/set_cam/chanbay1.png":[72,48,56.7,36,0],"nhanvat/xayda/do/set_cam/chanchay (1).png":[56,48,31.3,45.0,0],"nhanvat/xayda/do/set_cam/chanchay (2).png":[84,40,44.0,37.0,0],"nhanvat/xayda/do/set_cam/chanchay (3).png":[56,44,32.1,41.0,0],"nhanvat/xayda/do/set_cam/chanchay (4).png":[88,44,41.6,41.0,0],"nhanvat/xayda/do/set_cam/chanchay (5).png":[68,48,31.7,45.0,1],"nhanvat/xayda/do/set_cam/chandung.png":[68,48,32.0,45.0,0],"nhanvat/xayda/do/set_cam/channhay.png":[60,60,23.6,52.0,0],"nhanvat/xayda/do/set_cam/chanroi.png":[60,76,19.6,72.0,0],"nhanvat/xayda/do/set_cam/thanbay.png":[72,48,13.4,20.8,54.8,33.1],"nhanvat/xayda/do/set_cam/thanbay1.png":[96,48,23.1,20.9,86.1,25.6],"nhanvat/xayda/do/set_cam/thanchay (1).png":[56,32,21.5,2.0,19.4,27.0],"nhanvat/xayda/do/set_cam/thanchay (2).png":[80,28,34.0,4.0,27.1,23.0],"nhanvat/xayda/do/set_cam/thanchay (3).png":[60,32,27.7,5.0,26.7,26.0],"nhanvat/xayda/do/set_cam/thanchay (4).png":[72,32,36.3,2.0,35.0,24.0],"nhanvat/xayda/do/set_cam/thanchay (5).png":[60,36,35.5,6.0,29.9,27.5],"nhanvat/xayda/do/set_cam/thandung.png":[72,48,35.0,21.0,35.8,38.0],"nhanvat/xayda/do/set_cam/thannhay.png":[96,48,49.4,2.0,48.2,17.0],"nhanvat/xayda/do/set_cam/thanroi.png":[108,72,60.9,2.0,66.0,18.5],"nhanvat/xayda/do/set_base/588.png":[68,96,38.9,14.0,48.4,89.0],"nhanvat/xayda/do/set_base/589.png":[96,40,34.0,2.0,32.0,26.0],"nhanvat/xayda/do/set_base/590.png":[100,56,41.1,18.0,52.4,38.0],"nhanvat/xayda/do/set_base/591.png":[64,60,36.7,2.0,36.0,33.0],"nhanvat/xayda/do/set_base/592.png":[76,44,42.0,10.0,38.4,37.0],"nhanvat/xayda/do/set_base/593.png":[72,44,31.7,3.0,23.7,37.0],"nhanvat/xayda/do/set_base/594.png":[88,48,39.0,6.0,34.8,31.0],"nhanvat/xayda/do/set_base/595.png":[72,48,44.9,10.0,37.0,37.0],"nhanvat/xayda/do/set_base/604.png":[88,44,67.8,3.0,62.6,30.0],"nhanvat/xayda/do/set_base/605.png":[80,88,34.3,8.0,46.5,80.0],"nhanvat/xayda/do/set_base/606.png":[96,96,19.7,18.0,44.4,74.0],"nhanvat/xayda/do/set_base/607.png":[108,92,35.9,33.0,64.7,69.0],"nhanvat/xayda/do/set_base/608.png":[72,48,30.6,2.0,41.2,40.0],"nhanvat/xayda/do/set_base/chanbay.png":[68,48,51.2,36,0],"nhanvat/xayda/do/set_base/chanbay1.png":[72,48,54.9,36,0],"nhanvat/xayda/do/set_base/chanchay (1).png":[56,48,31.2,45.0,0],"nhanvat/xayda/do/set_base/chanchay (2).png":[88,40,44.1,37.0,0],"nhanvat/xayda/do/set_base/chanchay (3).png":[56,44,33.8,41.0,0],"nhanvat/xayda/do/set_base/chanchay (4).png":[92,44,45.0,41.0,0],"nhanvat/xayda/do/set_base/chanchay (5).png":[72,48,31.3,45.0,0],"nhanvat/xayda/do/set_base/chandung.png":[68,48,31.4,45.0,0],"nhanvat/xayda/do/set_base/channhay.png":[60,60,23.5,48.0,0],"nhanvat/xayda/do/set_base/chanroi.png":[61,75,20.8,68.0,0],"nhanvat/xayda/do/set_base/thanbay.png":[72,48,13.8,22.1,54.2,32.3],"nhanvat/xayda/do/set_base/thanbay1.png":[96,48,23.9,21.4,89.6,25.2],"nhanvat/xayda/do/set_base/thanchay (1).png":[56,32,22.1,3.0,19.4,26.0],"nhanvat/xayda/do/set_base/thanchay (2).png":[80,32,35.0,6.0,29.7,25.0],"nhanvat/xayda/do/set_base/thanchay (3).png":[60,32,26.5,5.0,21.3,27.0],"nhanvat/xayda/do/set_base/thanchay (4).png":[72,32,32.6,4.0,27.5,24.0],"nhanvat/xayda/do/set_base/thanchay (5).png":[60,36,28.3,12.0,23.2,30.0],"nhanvat/xayda/do/set_base/thandung.png":[72,48,32.0,22.0,29.4,40.0],"nhanvat/xayda/do/set_base/thannhay.png":[96,48,48.2,2.0,43.1,20.0],"nhanvat/xayda/do/set_base/thanroi.png":[108,72,62.0,2.0,65.1,13.1],"nhanvat/xayda/do/set_huy_diet/6252.png":[72,48,31.9,2.0,38.8,39.0],"nhanvat/xayda/do/set_huy_diet/6261.png":[64,60,37.2,2.0,37.2,36.0],"nhanvat/xayda/do/set_huy_diet/6262.png":[104,56,45.5,12.0,51.8,33.0],"nhanvat/xayda/do/set_huy_diet/6263.png":[104,40,34.9,2.0,47.2,34.0],"nhanvat/xayda/do/set_huy_diet/6264.png":[76,96,38.5,12.0,49.4,89.0],"nhanvat/xayda/do/set_huy_diet/6265.png":[96,48,60.3,2.0,68.6,36.0],"nhanvat/xayda/do/set_huy_diet/6266.png":[88,44,40.1,2.0,40.2,29.0],"nhanvat/xayda/do/set_huy_diet/6267.png":[92,44,43.7,6.0,37.4,37.0],"nhanvat/xayda/do/set_huy_diet/6275.png":[104,88,27.7,15.0,44.7,60.0],"nhanvat/xayda/do/set_huy_diet/6276.png":[76,96,30.7,8.0,37.3,69.0],"nhanvat/xayda/do/set_huy_diet/6277.png":[96,92,16.6,12.0,31.9,73.0],"nhanvat/xayda/do/set_huy_diet/6280.png":[92,44,46.9,12.0,45.8,37.0],"nhanvat/xayda/do/set_huy_diet/chanbay.png":[68,44,51.5,33,0],"nhanvat/xayda/do/set_huy_diet/chanbay1.png":[72,56,56.0,42,0],"nhanvat/xayda/do/set_huy_diet/chanchay (1).png":[56,48,31.6,45.0,0],"nhanvat/xayda/do/set_huy_diet/chanchay (2).png":[84,40,46.9,35.0,0],"nhanvat/xayda/do/set_huy_diet/chanchay (3).png":[56,44,33.2,41.0,0],"nhanvat/xayda/do/set_huy_diet/chanchay (4).png":[88,44,44.3,41.0,0],"nhanvat/xayda/do/set_huy_diet/chanchay (5).png":[68,48,31.2,45.0,0],"nhanvat/xayda/do/set_huy_diet/chandung.png":[68,44,35.4,41.0,0],"nhanvat/xayda/do/set_huy_diet/channhay.png":[60,60,24.1,53.0,0],"nhanvat/xayda/do/set_huy_diet/chanroi.png":[60,76,17.8,69.0,0],"nhanvat/xayda/do/set_huy_diet/thanbay.png":[84,52,18.4,20.4,65.2,34.2],"nhanvat/xayda/do/set_huy_diet/thanchay (1).png":[56,40,25.9,3.0,27.2,29.0],"nhanvat/xayda/do/set_huy_diet/thanchay (2).png":[80,36,39.8,5.0,36.6,26.0],"nhanvat/xayda/do/set_huy_diet/thanchay (3).png":[56,36,28.5,3.0,23.2,24.0],"nhanvat/xayda/do/set_huy_diet/thanchay (4).png":[60,32,27.0,2.0,20.8,22.0],"nhanvat/xayda/do/set_huy_diet/thanchay (5).png":[52,36,22.0,4.0,17.6,25.0],"nhanvat/xayda/do/set_huy_diet/thandung.png":[84,52,41.2,12.0,41.1,34.0],"nhanvat/xayda/do/set_huy_diet/thannhay.png":[96,48,50.1,2.0,48.5,21.0],"nhanvat/xayda/do/set_huy_diet/thanroi.png":[108,76,64.8,2.0,65.5,25.8],"nhanvat/caitrang/ayaka/22693.png":[62,88,28.1,30.3,22.6,62.0],"nhanvat/caitrang/ayaka/22694.png":[84,81,40.8,42.2,42.4,77.0],"nhanvat/caitrang/ayaka/22695.png":[77,74,32.3,32.2,30.7,67.0],"nhanvat/caitrang/ayaka/22696.png":[72,104,42.7,40.7,40.0,75.0],"nhanvat/caitrang/ayaka/22697.png":[77,87,33.9,31.8,27.4,64.0],"nhanvat/caitrang/ayaka/22698.png":[67,73,32.5,33.2,31.1,67.0],"nhanvat/caitrang/ayaka/22699.png":[90,84,43.8,43.1,45.1,79.0],"nhanvat/caitrang/ayaka/22710.png":[60,58,22.1,14.4,22.1,29.0],"nhanvat/caitrang/ayaka/22711.png":[78,89,28.5,39.2,28.5,60.0],"nhanvat/caitrang/ayaka/22712.png":[73,69,29.5,33.0,29.5,46.0],"nhanvat/caitrang/ayaka/chanbay.png":[71,56,52.0,43,1],"nhanvat/caitrang/ayaka/chanchay (1).png":[66,59,38.1,54.0,0],"nhanvat/caitrang/ayaka/chanchay (2).png":[76,51,36.9,47.0,1],"nhanvat/caitrang/ayaka/chanchay (3).png":[56,61,31.5,57.0,1],"nhanvat/caitrang/ayaka/chanchay (4).png":[102,47,48.1,43.0,1],"nhanvat/caitrang/ayaka/chanchay (5).png":[70,58,35.3,54.0,2],"nhanvat/caitrang/ayaka/chandung.png":[53,68,27.6,65.0,0],"nhanvat/caitrang/ayaka/changong.png":[64,44,35.4,40.0,2],"nhanvat/caitrang/ayaka/channhay.png":[45,56,21.9,52.0,1],"nhanvat/caitrang/ayaka/chanroi.png":[48,69,16.9,66.0,0],"nhanvat/caitrang/ayaka/dauchay.png":[119,169,92.0,85],"nhanvat/caitrang/ayaka/daudung.png":[110,167,68.6,79],"nhanvat/caitrang/ayaka/thanchay (1).png":[81,71,41.4,31.2,44.4,64.0],"nhanvat/caitrang/ayaka/thanchay (2).png":[72,75,34.0,33.6,31.9,69.0],"nhanvat/caitrang/ayaka/thanchay (3).png":[77,81,40.6,42.6,42.0,78.0],"nhanvat/caitrang/ayaka/thanchay (4).png":[80,83,40.6,43.6,42.1,80.0],"nhanvat/caitrang/ayaka/thanchay (5).png":[82,87,43.0,44.6,43.2,81.0],"nhanvat/caitrang/ayaka/thandung.png":[68,78,34.3,35.1,39.2,72.0],"nhanvat/caitrang/ayaka/thannhay.png":[72,80,37.0,31.2,32.8,65.0],"nhanvat/caitrang/ayaka/thanroi.png":[65,94,35.5,32.7,39.0,64.9],"nhanvat/caitrang/ayaka/thanthu.png":[80,90,43.6,43.6,49.4,80.0],"nhanvat/caitrang/bong_tai_1_namek/5306.png":[96,80,48.5,6.0],"nhanvat/caitrang/bong_tai_1_namek/5307.png":[92,76,44.9,6],"nhanvat/caitrang/bong_tai_1_namek/5308.png":[196,80,91.3,2.0,109.4,71.5],"nhanvat/caitrang/bong_tai_1_namek/5309.png":[132,116,77.0,44.0,79.0,82.0],"nhanvat/caitrang/bong_tai_1_namek/5310.png":[168,68,91.2,2.0,96.9,57.5],"nhanvat/caitrang/bong_tai_1_namek/5311.png":[204,84,96.7,2.0,120.3,75.5],"nhanvat/caitrang/bong_tai_1_namek/5312.png":[200,112,48.4,52.9,152.3,85.4],"nhanvat/caitrang/bong_tai_1_namek/5313.png":[236,120,88.8,30.0,137.5,111.5],"nhanvat/caitrang/bong_tai_1_namek/5314.png":[236,124,71.0,34.0,125.6,113.5],"nhanvat/caitrang/bong_tai_1_namek/5315.png":[212,76,107.0,5.0,110.1,63.5],"nhanvat/caitrang/bong_tai_1_namek/5316.png":[200,132,104.3,2.0,136.7,123.5],"nhanvat/caitrang/bong_tai_1_namek/5317.png":[216,128,84.6,42.0,134.1,118.5],"nhanvat/caitrang/bong_tai_1_namek/5319.png":[184,140,78.0,2.0,92.8,72.2],"nhanvat/caitrang/bong_tai_1_namek/5321.png":[216,120,95.6,2.0,104.4,109.0],"nhanvat/caitrang/bong_tai_1_namek/5322.png":[220,116,89.1,27.0,122.0,98.0],"nhanvat/caitrang/bong_tai_1_namek/5324.png":[92,68,47.8,63.0,0],"nhanvat/caitrang/bong_tai_1_namek/5326.png":[108,52,50.0,45.0,1],"nhanvat/caitrang/bong_tai_1_namek/5327.png":[96,52,43.6,47.0,0],"nhanvat/caitrang/bong_tai_1_namek/5328.png":[64,60,32.1,57.0,0],"nhanvat/caitrang/bong_tai_1_namek/5329.png":[56,52,29.9,49.0,0],"nhanvat/caitrang/bong_tai_1_namek/5330.png":[68,60,27.2,57.0,0],"nhanvat/caitrang/bong_tai_1_namek/5331.png":[80,56,61.8,41,0],"nhanvat/caitrang/bong_tai_1_namek/5332.png":[116,60,58.9,57.0,0],"nhanvat/caitrang/bong_tai_1_namek/5333.png":[76,56,31.9,53.0,0],"nhanvat/caitrang/bong_tai_1_namek/5336.png":[64,88,19.4,85.0,0],"nhanvat/caitrang/bong_tai_1_traidat/3831.png":[136,80,56.2,30.0,57.8,64.0],"nhanvat/caitrang/bong_tai_1_traidat/3832.png":[96,116,49.0,10.0,49.3,47.0],"nhanvat/caitrang/bong_tai_1_traidat/3833.png":[116,76,41.8,2.0,45.6,52.0],"nhanvat/caitrang/bong_tai_1_traidat/3834.png":[120,68,47.9,2.0,44.4,51.0],"nhanvat/caitrang/bong_tai_1_traidat/3835.png":[108,68,53.9,2.0,53.8,40.0],"nhanvat/caitrang/bong_tai_1_traidat/3836.png":[104,60,53.1,9.0,53.3,51.0],"nhanvat/caitrang/bong_tai_1_traidat/3845.png":[104,92,14.0,5.0,31.3,69.0],"nhanvat/caitrang/bong_tai_1_traidat/3846.png":[112,100,33.6,16.0,52.6,70.0],"nhanvat/caitrang/bong_tai_1_traidat/3850.png":[92,112,31.0,10.0,37.2,68.0],"nhanvat/caitrang/bong_tai_1_traidat/3851.png":[84,92,48.0,2.0,40.8,86.0],"nhanvat/caitrang/bong_tai_1_traidat/chanbay.png":[92,68,73.7,51,0],"nhanvat/caitrang/bong_tai_1_traidat/chanchay (1).png":[72,56,39.1,53.0,0],"nhanvat/caitrang/bong_tai_1_traidat/chanchay (2).png":[104,52,53.4,49.0,0],"nhanvat/caitrang/bong_tai_1_traidat/chanchay (3).png":[80,60,39.6,57.0,0],"nhanvat/caitrang/bong_tai_1_traidat/chanchay (4).png":[108,48,51.7,45.0,0],"nhanvat/caitrang/bong_tai_1_traidat/chanchay (5).png":[84,64,42.5,61.0,0],"nhanvat/caitrang/bong_tai_1_traidat/chandung.png":[80,56,44.9,53.0,0],"nhanvat/caitrang/bong_tai_1_traidat/changong.png":[116,60,62.2,56.0,0],"nhanvat/caitrang/bong_tai_1_traidat/channhay.png":[76,64,32.1,59.0,0],"nhanvat/caitrang/bong_tai_1_traidat/chanroi.png":[68,92,24.6,89.0,0],"nhanvat/caitrang/bong_tai_1_traidat/dauchay.png":[100,115,58.5,1],"nhanvat/caitrang/bong_tai_1_traidat/dauchay1.png":[100,100,60.2,4],"nhanvat/caitrang/bong_tai_1_traidat/daudung.png":[100,115,56.8,2],"nhanvat/caitrang/bong_tai_1_traidat/daudung1.png":[100,96,54.7,4],"nhanvat/caitrang/bong_tai_1_traidat/thanbay1.png":[152,92,36.0,38.4,106.0,44.8],"nhanvat/caitrang/bong_tai_1_traidat/thanchay (1).png":[84,60,37.5,2.0,37.9,45.0],"nhanvat/caitrang/bong_tai_1_traidat/thanchay (2).png":[112,80,29.7,6.0,39.3,57.5],"nhanvat/caitrang/bong_tai_1_traidat/thanchay (3).png":[100,72,40.3,4.0,34.5,44.5],"nhanvat/caitrang/bong_tai_1_traidat/thanchay (4).png":[108,68,49.9,2.0,35.8,43.0],"nhanvat/caitrang/bong_tai_1_traidat/thanchay (5).png":[92,68,39.6,8.0,33.0,46.5],"nhanvat/caitrang/bong_tai_1_traidat/thandung.png":[108,80,55.4,30.0,53.3,64.0],"nhanvat/caitrang/bong_tai_1_traidat/thannhay.png":[152,92,71.1,2.0,61.8,44.0],"nhanvat/caitrang/bong_tai_1_traidat/thanroi.png":[128,100,80.7,2.0,77.5,41.1],"nhanvat/caitrang/bong_tai_1_traidat/thanthu.png":[88,60,42.0,2.0,42.4,49.0],"nhanvat/caitrang/bong_tai_1_xayda/3831.png":[136,80,56.2,30.0,57.8,64.0],"nhanvat/caitrang/bong_tai_1_xayda/3832.png":[96,116,49.0,10.0,49.3,47.0],"nhanvat/caitrang/bong_tai_1_xayda/3833.png":[116,76,41.8,2.0,45.6,52.0],"nhanvat/caitrang/bong_tai_1_xayda/3834.png":[120,68,47.9,2.0,44.4,51.0],"nhanvat/caitrang/bong_tai_1_xayda/3835.png":[108,68,53.9,2.0,53.8,40.0],"nhanvat/caitrang/bong_tai_1_xayda/3836.png":[104,60,53.1,9.0,53.3,51.0],"nhanvat/caitrang/bong_tai_1_xayda/3837.png":[88,60,42.0,2.0,42.4,49.0],"nhanvat/caitrang/bong_tai_1_xayda/3844.png":[116,60,59.7,21.0,61.7,54.0],"nhanvat/caitrang/bong_tai_1_xayda/3845.png":[104,92,14.0,5.0,31.3,69.0],"nhanvat/caitrang/bong_tai_1_xayda/3846.png":[112,100,33.6,16.0,52.6,70.0],"nhanvat/caitrang/bong_tai_1_xayda/3850.png":[92,112,31.0,10.0,37.2,68.0],"nhanvat/caitrang/bong_tai_1_xayda/3851.png":[84,92,48.0,2.0,40.8,86.0],"nhanvat/caitrang/bong_tai_1_xayda/chanbay.png":[92,68,73.7,51,0],"nhanvat/caitrang/bong_tai_1_xayda/chanchay (1).png":[72,56,39.1,53.0,0],"nhanvat/caitrang/bong_tai_1_xayda/chanchay (2).png":[104,52,53.4,49.0,0],"nhanvat/caitrang/bong_tai_1_xayda/chanchay (3).png":[80,60,39.6,57.0,0],"nhanvat/caitrang/bong_tai_1_xayda/chanchay (4).png":[108,48,51.7,45.0,0],"nhanvat/caitrang/bong_tai_1_xayda/chanchay (5).png":[84,64,42.5,61.0,0],"nhanvat/caitrang/bong_tai_1_xayda/chandung.png":[80,56,44.9,53.0,0],"nhanvat/caitrang/bong_tai_1_xayda/channhay.png":[76,64,32.1,59.0,0],"nhanvat/caitrang/bong_tai_1_xayda/chanroi.png":[68,92,24.6,89.0,0],"nhanvat/caitrang/bong_tai_1_xayda/dauchay.png":[100,100,60.2,4],"nhanvat/caitrang/bong_tai_1_xayda/daudung.png":[100,96,54.7,4],"nhanvat/caitrang/bong_tai_1_xayda/thanbay1.png":[152,92,36.0,38.4,106.0,44.8],"nhanvat/caitrang/bong_tai_1_xayda/thanchay (1).png":[84,60,37.5,2.0,37.9,45.0],"nhanvat/caitrang/bong_tai_1_xayda/thanchay (2).png":[112,80,29.7,6.0,39.3,57.5],"nhanvat/caitrang/bong_tai_1_xayda/thanchay (3).png":[100,72,40.3,4.0,34.5,44.5],"nhanvat/caitrang/bong_tai_1_xayda/thanchay (4).png":[108,68,49.9,2.0,35.8,43.0],"nhanvat/caitrang/bong_tai_1_xayda/thanchay (5).png":[92,68,39.6,8.0,33.0,46.5],"nhanvat/caitrang/bong_tai_1_xayda/thandung.png":[108,80,55.4,30.0,53.3,64.0],"nhanvat/caitrang/bong_tai_1_xayda/thannhay.png":[152,92,71.1,2.0,61.8,44.0],"nhanvat/caitrang/bong_tai_1_xayda/thanroi.png":[128,100,80.7,2.0,77.5,41.1],"nhanvat/caitrang/bong_tai_2_namek/8026.png":[96,80,49.2,6],"nhanvat/caitrang/bong_tai_2_namek/8027.png":[92,76,44.8,6],"nhanvat/caitrang/bong_tai_2_namek/8028.png":[88,64,42.9,2.0,47.1,56.0],"nhanvat/caitrang/bong_tai_2_namek/8029.png":[112,92,64.0,22.0,65.5,67.0],"nhanvat/caitrang/bong_tai_2_namek/8030.png":[84,60,43.1,10.0,45.0,53.0],"nhanvat/caitrang/bong_tai_2_namek/8031.png":[112,76,57.5,14.0,61.9,66.5],"nhanvat/caitrang/bong_tai_2_namek/8032.png":[92,60,41.5,10.0,45.0,51.5],"nhanvat/caitrang/bong_tai_2_namek/8033.png":[96,60,36.0,10.0,45.0,50.0],"nhanvat/caitrang/bong_tai_2_namek/8034.png":[88,60,38.0,10.0,45.0,50.0],"nhanvat/caitrang/bong_tai_2_namek/8036.png":[128,128,78.1,3.0,77.5,70.6],"nhanvat/caitrang/bong_tai_2_namek/8037.png":[92,120,47.7,5.0,33.0,52.0],"nhanvat/caitrang/bong_tai_2_namek/8038.png":[108,68,43.1,2.0,51.0,49.0],"nhanvat/caitrang/bong_tai_2_namek/8039.png":[164,88,59.7,2.0,72.4,69.5],"nhanvat/caitrang/bong_tai_2_namek/8040.png":[84,96,47.8,2.0,27.9,81.0],"nhanvat/caitrang/bong_tai_2_namek/8041.png":[104,68,28.0,32.0,76.0,44.0],"nhanvat/caitrang/bong_tai_2_namek/8042.png":[100,68,46.1,2.0,36.8,46.0],"nhanvat/caitrang/bong_tai_2_namek/8043.png":[116,100,59.8,2.0,67.3,75.0],"nhanvat/caitrang/bong_tai_2_namek/8044.png":[80,56,63.1,42,0],"nhanvat/caitrang/bong_tai_2_namek/8045.png":[112,68,65.3,65.0,0],"nhanvat/caitrang/bong_tai_2_namek/8046.png":[72,56,43.0,53.0,0],"nhanvat/caitrang/bong_tai_2_namek/8047.png":[96,52,42.7,49.0,0],"nhanvat/caitrang/bong_tai_2_namek/8048.png":[84,60,50.6,57.0,0],"nhanvat/caitrang/bong_tai_2_namek/8049.png":[108,56,48.6,53.0,0],"nhanvat/caitrang/bong_tai_2_namek/8050.png":[92,60,50.2,57.0,0],"nhanvat/caitrang/bong_tai_2_namek/8051.png":[96,60,48.2,57.0,1],"nhanvat/caitrang/bong_tai_2_namek/8052.png":[96,96,41.7,93.0,0],"nhanvat/caitrang/bong_tai_2_namek/8053.png":[116,68,63.8,65.0,0],"nhanvat/caitrang/bong_tai_2_traidat/7972.png":[96,116,44.9,8.0,45.9,46.0],"nhanvat/caitrang/bong_tai_2_traidat/7973.png":[120,68,48.4,2.0,46.5,51.0],"nhanvat/caitrang/bong_tai_2_traidat/7974.png":[136,80,58.3,29.0,61.3,66.0],"nhanvat/caitrang/bong_tai_2_traidat/7975.png":[80,100,45.3,2.0,38.5,93.0],"nhanvat/caitrang/bong_tai_2_traidat/7976.png":[104,60,54.2,9.0,54.3,51.0],"nhanvat/caitrang/bong_tai_2_traidat/7977.png":[104,64,51.0,2.0,51.4,41.0],"nhanvat/caitrang/bong_tai_2_traidat/7978.png":[116,76,41.8,2.0,45.6,52.0],"nhanvat/caitrang/bong_tai_2_traidat/7989.png":[80,96,33.2,8.0,40.4,73.0],"nhanvat/caitrang/bong_tai_2_traidat/7990.png":[96,92,16.2,14.0,31.3,75.0],"nhanvat/caitrang/bong_tai_2_traidat/7991.png":[116,96,29.5,20.0,48.5,66.0],"nhanvat/caitrang/bong_tai_2_traidat/chanbay.png":[80,56,63.7,42,0],"nhanvat/caitrang/bong_tai_2_traidat/chanchay (1).png":[60,56,33.3,53.0,0],"nhanvat/caitrang/bong_tai_2_traidat/chanchay (2).png":[108,52,49.2,47.0,1],"nhanvat/caitrang/bong_tai_2_traidat/chanchay (3).png":[64,60,29.0,57.0,0],"nhanvat/caitrang/bong_tai_2_traidat/chanchay (4).png":[96,52,45.5,48.0,0],"nhanvat/caitrang/bong_tai_2_traidat/chanchay (5).png":[76,56,31.9,53.0,0],"nhanvat/caitrang/bong_tai_2_traidat/chandung.png":[84,64,45.9,61.0,0],"nhanvat/caitrang/bong_tai_2_traidat/changong.png":[108,60,61.3,57.0,0],"nhanvat/caitrang/bong_tai_2_traidat/channhay.png":[68,60,26.2,57.0,0],"nhanvat/caitrang/bong_tai_2_traidat/chanroi.png":[68,88,20.5,85.0,0],"nhanvat/caitrang/bong_tai_2_traidat/dauchay.png":[100,100,59.4,2],"nhanvat/caitrang/bong_tai_2_traidat/daudung.png":[100,96,56.3,4],"nhanvat/caitrang/bong_tai_2_traidat/thanchay (1).png":[72,56,32.1,2.0,23.0,43.5],"nhanvat/caitrang/bong_tai_2_traidat/thanchay (2).png":[104,68,49.8,12.0,49.5,60.0],"nhanvat/caitrang/bong_tai_2_traidat/thanchay (3).png":[96,52,41.4,2.0,34.5,40.5],"nhanvat/caitrang/bong_tai_2_traidat/thanchay (4).png":[100,60,41.3,2.0,33.0,43.0],"nhanvat/caitrang/bong_tai_2_traidat/thanchay (5).png":[88,56,37.7,4.0,31.0,45.5],"nhanvat/caitrang/bong_tai_2_traidat/thandung.png":[100,76,54.5,24.0,56.1,61.5],"nhanvat/caitrang/bong_tai_2_traidat/thannhay.png":[136,76,62.4,2.0,68.1,42.0],"nhanvat/caitrang/bong_tai_2_traidat/thanroi.png":[124,100,78.7,2.0,75.0,42.1],"nhanvat/caitrang/bong_tai_2_traidat/thanthu.png":[88,60,42.0,2.0,42.5,47.0],"nhanvat/caitrang/bong_tai_2_xayda/7996.png":[88,60,42.0,2.0,42.5,48.0],"nhanvat/caitrang/bong_tai_2_xayda/8005.png":[96,116,44.9,8.0,45.9,46.0],"nhanvat/caitrang/bong_tai_2_xayda/8006.png":[120,68,48.4,2.0,46.3,51.0],"nhanvat/caitrang/bong_tai_2_xayda/8007.png":[136,80,58.1,29.0,61.9,66.0],"nhanvat/caitrang/bong_tai_2_xayda/8008.png":[80,100,45.3,2.0,38.5,93.0],"nhanvat/caitrang/bong_tai_2_xayda/8009.png":[104,60,54.2,9.0,54.3,51.0],"nhanvat/caitrang/bong_tai_2_xayda/8010.png":[104,64,51.0,2.0,51.4,41.0],"nhanvat/caitrang/bong_tai_2_xayda/8011.png":[116,76,41.8,2.0,45.6,52.0],"nhanvat/caitrang/bong_tai_2_xayda/8021.png":[108,60,59.3,24.0,60.0,56.0],"nhanvat/caitrang/bong_tai_2_xayda/8022.png":[80,96,33.2,8.0,40.4,73.0],"nhanvat/caitrang/bong_tai_2_xayda/8023.png":[96,92,16.2,14.0,31.3,75.0],"nhanvat/caitrang/bong_tai_2_xayda/8024.png":[116,96,29.5,20.0,48.5,66.0],"nhanvat/caitrang/bong_tai_2_xayda/chanbay.png":[80,56,63.7,42,0],"nhanvat/caitrang/bong_tai_2_xayda/chanchay (1).png":[60,56,33.3,53.0,0],"nhanvat/caitrang/bong_tai_2_xayda/chanchay (2).png":[96,52,45.5,48.0,0],"nhanvat/caitrang/bong_tai_2_xayda/chanchay (3).png":[64,60,29.0,57.0,0],"nhanvat/caitrang/bong_tai_2_xayda/chanchay (4).png":[108,52,49.5,48.0,1],"nhanvat/caitrang/bong_tai_2_xayda/chanchay (5).png":[76,56,31.9,53.0,0],"nhanvat/caitrang/bong_tai_2_xayda/chandung.png":[84,64,45.9,61.0,0],"nhanvat/caitrang/bong_tai_2_xayda/channhay.png":[68,60,26.2,57.0,0],"nhanvat/caitrang/bong_tai_2_xayda/chanroi.png":[68,88,20.5,85.0,0],"nhanvat/caitrang/bong_tai_2_xayda/dauchay.png":[100,100,60.2,1],"nhanvat/caitrang/bong_tai_2_xayda/daudung.png":[100,96,56.1,2],"nhanvat/caitrang/bong_tai_2_xayda/thanchay (1).png":[72,56,32.1,2.0,23.0,43.5],"nhanvat/caitrang/bong_tai_2_xayda/thanchay (2).png":[104,68,49.5,12.0,49.5,60.0],"nhanvat/caitrang/bong_tai_2_xayda/thanchay (3).png":[96,52,41.0,2.0,34.5,40.5],"nhanvat/caitrang/bong_tai_2_xayda/thanchay (4).png":[100,60,40.4,2.0,31.2,43.0],"nhanvat/caitrang/bong_tai_2_xayda/thanchay (5).png":[88,56,38.2,4.0,31.0,45.5],"nhanvat/caitrang/bong_tai_2_xayda/thandung.png":[100,76,54.5,24.0,55.7,61.5],"nhanvat/caitrang/bong_tai_2_xayda/thannhay.png":[136,76,62.5,2.0,67.5,43.0],"nhanvat/caitrang/bong_tai_2_xayda/thanroi.png":[124,100,78.6,2.0,75.0,42.1],"nhanvat/caitrang/bong_tai_3_namek/18026.png":[96,80,55.5,16],"nhanvat/caitrang/bong_tai_3_namek/18027.png":[92,76,58.3,17],"nhanvat/caitrang/bong_tai_3_namek/18028.png":[88,64,42.9,2.0,45.7,54.5],"nhanvat/caitrang/bong_tai_3_namek/18029.png":[112,92,64.0,22.0,65.5,67.0],"nhanvat/caitrang/bong_tai_3_namek/18030.png":[84,60,40.3,10.0,45.0,50.0],"nhanvat/caitrang/bong_tai_3_namek/18031.png":[112,76,52.0,14.0,51.9,71.0],"nhanvat/caitrang/bong_tai_3_namek/18032.png":[92,60,42.9,10.0,45.0,51.5],"nhanvat/caitrang/bong_tai_3_namek/18033.png":[96,60,36.0,10.0,45.0,50.0],"nhanvat/caitrang/bong_tai_3_namek/18034.png":[88,60,39.0,10.0,45.0,50.0],"nhanvat/caitrang/bong_tai_3_namek/18036.png":[128,128,78.1,3.0,77.5,70.6],"nhanvat/caitrang/bong_tai_3_namek/18037.png":[92,120,47.7,5.0,33.0,52.0],"nhanvat/caitrang/bong_tai_3_namek/18038.png":[108,68,42.6,2.0,50.0,49.0],"nhanvat/caitrang/bong_tai_3_namek/18039.png":[164,88,47.8,2.0,44.2,76.0],"nhanvat/caitrang/bong_tai_3_namek/18040.png":[84,96,47.8,2.0,28.8,74.5],"nhanvat/caitrang/bong_tai_3_namek/18041.png":[104,68,28.0,32.0,76.0,44.0],"nhanvat/caitrang/bong_tai_3_namek/18042.png":[100,68,49.3,2.0,49.5,44.0],"nhanvat/caitrang/bong_tai_3_namek/18043.png":[116,100,48.7,2.0,54.5,75.0],"nhanvat/caitrang/bong_tai_3_namek/18044.png":[80,56,63.1,42,0],"nhanvat/caitrang/bong_tai_3_namek/18045.png":[112,68,64.3,65.0,0],"nhanvat/caitrang/bong_tai_3_namek/18046.png":[72,56,43.0,53.0,0],"nhanvat/caitrang/bong_tai_3_namek/18047.png":[96,52,42.7,49.0,0],"nhanvat/caitrang/bong_tai_3_namek/18048.png":[84,60,50.6,57.0,0],"nhanvat/caitrang/bong_tai_3_namek/18049.png":[108,56,48.6,53.0,0],"nhanvat/caitrang/bong_tai_3_namek/18050.png":[92,60,50.2,57.0,0],"nhanvat/caitrang/bong_tai_3_namek/18051.png":[96,60,48.2,57.0,1],"nhanvat/caitrang/bong_tai_3_namek/18052.png":[96,96,41.7,93.0,0],"nhanvat/caitrang/bong_tai_3_namek/18053.png":[116,68,63.8,65.0,0],"nhanvat/caitrang/bong_tai_3_traidat/13609.png":[136,92,57.8,28.0,63.0,65.0],"nhanvat/caitrang/bong_tai_3_traidat/13610.png":[96,116,48.0,6.0,48.1,50.0],"nhanvat/caitrang/bong_tai_3_traidat/13611.png":[124,76,49.0,2.0,60.1,56.0],"nhanvat/caitrang/bong_tai_3_traidat/13612.png":[120,74,46.9,2.0,52.6,52.0],"nhanvat/caitrang/bong_tai_3_traidat/13613.png":[72,92,40.2,2.0,27.0,83.0],"nhanvat/caitrang/bong_tai_3_traidat/13614.png":[112,68,54.2,2.0,56.0,40.0],"nhanvat/caitrang/bong_tai_3_traidat/13615.png":[104,72,56.9,4.0,55.3,61.0],"nhanvat/caitrang/bong_tai_3_traidat/13618.png":[128,96,39.2,14.0,61.1,64.0],"nhanvat/caitrang/bong_tai_3_traidat/13620.png":[131,97,50.0,5.0,47.2,71.0],"nhanvat/caitrang/bong_tai_3_traidat/13621.png":[92,96,40.4,9.0,45.8,61.0],"nhanvat/caitrang/bong_tai_3_traidat/chanbay.png":[100,63,78.6,42,0],"nhanvat/caitrang/bong_tai_3_traidat/chanchay (1).png":[141,76,90.4,57.0,0],"nhanvat/caitrang/bong_tai_3_traidat/chanchay (2).png":[145,76,82.4,49.0,0],"nhanvat/caitrang/bong_tai_3_traidat/chanchay (3).png":[117,57,81.2,54.0,0],"nhanvat/caitrang/bong_tai_3_traidat/chanchay (4).png":[133,75,84.9,57.0,0],"nhanvat/caitrang/bong_tai_3_traidat/chanchay (5).png":[166,76,94.2,46.0,0],"nhanvat/caitrang/bong_tai_3_traidat/chandung.png":[152,96,95.9,61.0,0],"nhanvat/caitrang/bong_tai_3_traidat/changong.png":[165,86,99.9,57.0,0],"nhanvat/caitrang/bong_tai_3_traidat/channhay.png":[114,61,69.1,58.0,1],"nhanvat/caitrang/bong_tai_3_traidat/chanroi.png":[96,88,57.4,85.0,0],"nhanvat/caitrang/bong_tai_3_traidat/dauchay.png":[136,156,93.7,55],"nhanvat/caitrang/bong_tai_3_traidat/daudung.png":[136,156,88.3,57],"nhanvat/caitrang/bong_tai_3_traidat/thanchay (1).png":[84,73,41.4,3.0,41.0,69.0],"nhanvat/caitrang/bong_tai_3_traidat/thanchay (2).png":[92,72,45.0,5.0,41.1,64.0],"nhanvat/caitrang/bong_tai_3_traidat/thanchay (3).png":[111,84,52.6,14.0,52.8,80.0],"nhanvat/caitrang/bong_tai_3_traidat/thanchay (4).png":[100,72,57.3,5.0,49.4,56.0],"nhanvat/caitrang/bong_tai_3_traidat/thanchay (5).png":[104,68,41.0,2.0,47.5,55.0],"nhanvat/caitrang/bong_tai_3_traidat/thandung.png":[112,92,60.8,25.0,66.0,68.5],"nhanvat/caitrang/bong_tai_3_traidat/thannhay.png":[144,92,63.1,2.0,82.0,49.0],"nhanvat/caitrang/bong_tai_3_traidat/thanroi.png":[128,102,80.9,2.0,77.5,47.8],"nhanvat/caitrang/bong_tai_3_traidat/thanthu.png":[96,82,48.0,3.0,46.4,68.0],"nhanvat/caitrang/bong_tai_3_xayda/17972.png":[96,116,44.9,8.0,45.8,46.0],"nhanvat/caitrang/bong_tai_3_xayda/17973.png":[120,68,47.9,2.0,44.0,51.0],"nhanvat/caitrang/bong_tai_3_xayda/17974.png":[136,80,55.2,29.0,48.7,68.0],"nhanvat/caitrang/bong_tai_3_xayda/17975.png":[80,100,45.3,2.0,38.8,92.0],"nhanvat/caitrang/bong_tai_3_xayda/17976.png":[104,60,56.6,9.0,61.0,49.0],"nhanvat/caitrang/bong_tai_3_xayda/17977.png":[104,64,46.3,2.0,34.1,52.0],"nhanvat/caitrang/bong_tai_3_xayda/17978.png":[116,76,39.9,2.0,37.1,54.0],"nhanvat/caitrang/bong_tai_3_xayda/17989.png":[80,96,31.9,6.0,41.7,73.0],"nhanvat/caitrang/bong_tai_3_xayda/17990.png":[96,92,16.2,14.0,31.3,75.0],"nhanvat/caitrang/bong_tai_3_xayda/17991.png":[116,96,34.5,29.0,62.2,75.0],"nhanvat/caitrang/bong_tai_3_xayda/chanbay.png":[80,56,63.6,42,0],"nhanvat/caitrang/bong_tai_3_xayda/chanchay (1).png":[60,56,33.3,53.0,0],"nhanvat/caitrang/bong_tai_3_xayda/chanchay (2).png":[96,52,47.1,48.0,0],"nhanvat/caitrang/bong_tai_3_xayda/chanchay (3).png":[64,60,29.0,57.0,0],"nhanvat/caitrang/bong_tai_3_xayda/chanchay (4).png":[108,52,49.9,48.0,1],"nhanvat/caitrang/bong_tai_3_xayda/chanchay (5).png":[76,56,33.7,53.0,0],"nhanvat/caitrang/bong_tai_3_xayda/chandung.png":[84,64,46.3,61.0,0],"nhanvat/caitrang/bong_tai_3_xayda/changong.png":[108,60,60.3,57.0,0],"nhanvat/caitrang/bong_tai_3_xayda/channhay.png":[68,60,26.2,57.0,0],"nhanvat/caitrang/bong_tai_3_xayda/chanroi.png":[68,88,20.5,85.0,0],"nhanvat/caitrang/bong_tai_3_xayda/dauchay.png":[100,115,58.5,1],"nhanvat/caitrang/bong_tai_3_xayda/daudung.png":[100,115,56.8,2],"nhanvat/caitrang/bong_tai_3_xayda/thanchay (1).png":[72,56,33.1,2.0,26.4,48.0],"nhanvat/caitrang/bong_tai_3_xayda/thanchay (2).png":[104,68,30.0,6.0,37.2,59.0],"nhanvat/caitrang/bong_tai_3_xayda/thanchay (3).png":[96,52,41.8,2.0,35.5,44.0],"nhanvat/caitrang/bong_tai_3_xayda/thanchay (4).png":[100,60,41.9,2.0,34.2,49.0],"nhanvat/caitrang/bong_tai_3_xayda/thanchay (5).png":[88,56,38.2,4.0,32.7,47.0],"nhanvat/caitrang/bong_tai_3_xayda/thandung.png":[100,76,48.1,24.0,42.5,65.0],"nhanvat/caitrang/bong_tai_3_xayda/thannhay.png":[136,76,62.5,2.0,67.5,45.0],"nhanvat/caitrang/bong_tai_3_xayda/thanroi.png":[124,100,78.8,2.0,75.0,42.2],"nhanvat/caitrang/bong_tai_3_xayda/thanthu.png":[88,60,36.7,2.0,27.9,50.0],"nhanvat/caitrang/broly_lssj/21849.png":[164,88,49.1,6.0,47.0,70.0],"nhanvat/caitrang/broly_lssj/21850.png":[92,120,46.7,7.0,65.3,112.0],"nhanvat/caitrang/broly_lssj/21852.png":[116,76,43.8,2.0,38.0,52.0],"nhanvat/caitrang/broly_lssj/21853.png":[108,68,49.3,2.0,37.1,48.0],"nhanvat/caitrang/broly_lssj/21854.png":[104,68,40.7,2.0,35.4,50.0],"nhanvat/caitrang/broly_lssj/21855.png":[104,68,56.0,7.0,59.0,56.0],"nhanvat/caitrang/broly_lssj/21856.png":[84,96,46.0,2.0,26.8,88.0],"nhanvat/caitrang/broly_lssj/21858.png":[128,96,55.1,9.0,75.1,76.0],"nhanvat/caitrang/broly_lssj/21860.png":[124,92,36.5,2.0,61.7,71.0],"nhanvat/caitrang/broly_lssj/21861.png":[92,96,38.4,8.0,40.2,58.0],"nhanvat/caitrang/broly_lssj/chanbay.png":[80,56,61.8,42,0],"nhanvat/caitrang/broly_lssj/chanchay (1).png":[92,60,45.7,57.0,0],"nhanvat/caitrang/broly_lssj/chanchay (2).png":[96,52,38.4,49.0,0],"nhanvat/caitrang/broly_lssj/chanchay (3).png":[72,56,42.9,53.0,0],"nhanvat/caitrang/broly_lssj/chanchay (4).png":[84,60,48.8,57.0,0],"nhanvat/caitrang/broly_lssj/chanchay (5).png":[108,56,51.2,53.0,0],"nhanvat/caitrang/broly_lssj/chandung.png":[100,64,55.5,61.0,0],"nhanvat/caitrang/broly_lssj/changong.png":[112,60,62.1,57.0,0],"nhanvat/caitrang/broly_lssj/channhay.png":[92,60,46.9,57.0,0],"nhanvat/caitrang/broly_lssj/chanroi.png":[96,88,42.5,85.0,0],"nhanvat/caitrang/broly_lssj/dauchay.png":[144,121,88.5,9.0],"nhanvat/caitrang/broly_lssj/daudung.png":[124,127,68.5,14.0],"nhanvat/caitrang/broly_lssj/thanchay (1).png":[84,64,38.9,2.0,34.3,54.5],"nhanvat/caitrang/broly_lssj/thanchay (2).png":[112,76,46.5,12.0,46.0,64.5],"nhanvat/caitrang/broly_lssj/thanchay (3).png":[88,68,42.6,4.0,33.1,58.0],"nhanvat/caitrang/broly_lssj/thanchay (4).png":[96,60,39.2,2.0,32.0,46.0],"nhanvat/caitrang/broly_lssj/thanchay (5).png":[100,60,43.0,3.0,35.6,50.0],"nhanvat/caitrang/broly_lssj/thandung.png":[112,88,49.9,6.0,47.8,71.0],"nhanvat/caitrang/broly_lssj/thannhay.png":[132,76,55.0,2.0,68.0,36.0],"nhanvat/caitrang/broly_lssj/thanroi.png":[128,100,80.2,2.0,77.5,38.7],"nhanvat/caitrang/broly_lssj/thanthu.png":[88,64,43.9,2.0,48.1,54.0],"nhanvat/caitrang/gohan_beast/12110.png":[164,88,58.1,27.0,64.3,70.0],"nhanvat/caitrang/gohan_beast/12111.png":[92,120,41.2,7.0,47.9,49.0],"nhanvat/caitrang/gohan_beast/12113.png":[116,76,46.7,2.0,57.3,52.0],"nhanvat/caitrang/gohan_beast/12114.png":[108,68,52.3,2.0,53.5,38.0],"nhanvat/caitrang/gohan_beast/12115.png":[104,68,40.8,2.0,48.5,51.0],"nhanvat/caitrang/gohan_beast/12116.png":[104,68,55.1,8.0,54.2,60.0],"nhanvat/caitrang/gohan_beast/12117.png":[84,96,48.9,2.0,41.7,51.0],"nhanvat/caitrang/gohan_beast/12119.png":[128,96,42.5,17.0,61.8,66.0],"nhanvat/caitrang/gohan_beast/12121.png":[124,92,38.3,2.0,53.9,71.0],"nhanvat/caitrang/gohan_beast/12122.png":[92,96,43.6,8.0,45.0,60.0],"nhanvat/caitrang/gohan_beast/chanbay.png":[80,56,61.9,42,0],"nhanvat/caitrang/gohan_beast/chanchay (1).png":[92,60,49.8,57.0,0],"nhanvat/caitrang/gohan_beast/chanchay (2).png":[108,56,50.9,53.0,0],"nhanvat/caitrang/gohan_beast/chanchay (3).png":[72,56,47.7,53.0,0],"nhanvat/caitrang/gohan_beast/chanchay (4).png":[84,60,53.5,57.0,0],"nhanvat/caitrang/gohan_beast/chanchay (5).png":[96,52,46.7,49.0,0],"nhanvat/caitrang/gohan_beast/chandung.png":[100,64,55.0,61.0,0],"nhanvat/caitrang/gohan_beast/changong.png":[112,60,60.2,57.0,0],"nhanvat/caitrang/gohan_beast/channhay.png":[92,60,49.4,57.0,0],"nhanvat/caitrang/gohan_beast/chanroi.png":[96,88,44.1,85.0,0],"nhanvat/caitrang/gohan_beast/dauchay.png":[160,144,91.5,3],"nhanvat/caitrang/gohan_beast/daudung.png":[160,144,94.5,3.0],"nhanvat/caitrang/gohan_beast/thanchay (1).png":[84,64,41.1,2.0,41.5,58.0],"nhanvat/caitrang/gohan_beast/thanchay (2).png":[112,76,54.8,15.0,54.5,71.0],"nhanvat/caitrang/gohan_beast/thanchay (3).png":[88,68,47.3,2.0,50.0,56.0],"nhanvat/caitrang/gohan_beast/thanchay (4).png":[96,60,42.7,2.0,47.5,47.0],"nhanvat/caitrang/gohan_beast/thanchay (5).png":[100,60,48.0,3.0,49.0,54.0],"nhanvat/caitrang/gohan_beast/thandung.png":[112,88,64.5,26.0,68.0,69.5],"nhanvat/caitrang/gohan_beast/thannhay.png":[132,76,54.3,2.0,75.0,38.0],"nhanvat/caitrang/gohan_beast/thanroi.png":[128,100,80.4,2.0,77.5,37.4],"nhanvat/caitrang/gohan_beast/thanthu.png":[88,64,42.9,2.0,43.6,55.0],"nhanvat/caitrang/goku_black/5150.png":[88,48,42.4,2.0,43.5,32.0],"nhanvat/caitrang/goku_black/5153.png":[72,44,35.9,2.0,35.5,30.0],"nhanvat/caitrang/goku_black/5154.png":[72,40,38.2,4.0,35.6,36.0],"nhanvat/caitrang/goku_black/5155.png":[64,60,36.8,2.0,38.7,34.0],"nhanvat/caitrang/goku_black/5156.png":[108,60,47.5,20.0,44.1,48.0],"nhanvat/caitrang/goku_black/5157.png":[80,40,33.3,6.0,40.1,27.0],"nhanvat/caitrang/goku_black/5158.png":[68,96,34.6,8.0,46.6,88.0],"nhanvat/caitrang/goku_black/5160.png":[112,96,29.3,21.0,48.3,65.0],"nhanvat/caitrang/goku_black/5161.png":[80,96,28.4,10.0,36.5,63.0],"nhanvat/caitrang/goku_black/5172.png":[96,92,13.3,6.0,28.2,72.0],"nhanvat/caitrang/goku_black/chanbay.png":[80,56,61.8,42,0],"nhanvat/caitrang/goku_black/chanchay (1).png":[72,52,30.2,49.0,0],"nhanvat/caitrang/goku_black/chanchay (2).png":[100,48,46.3,43.0,0],"nhanvat/caitrang/goku_black/chanchay (3).png":[96,52,42.4,48.0,0],"nhanvat/caitrang/goku_black/chanchay (4).png":[56,56,30.0,53.0,0],"nhanvat/caitrang/goku_black/chanchay (5).png":[56,52,29.7,49.0,0],"nhanvat/caitrang/goku_black/chandung.png":[72,56,39.1,53.0,0],"nhanvat/caitrang/goku_black/changong.png":[112,60,64.7,57.0,0],"nhanvat/caitrang/goku_black/channhay.png":[60,56,25.3,51.0,0],"nhanvat/caitrang/goku_black/chanroi.png":[64,84,21.9,81.0,0],"nhanvat/caitrang/goku_black/dauchay.png":[128,100,71.4,3],"nhanvat/caitrang/goku_black/daudung.png":[128,96,68.6,3],"nhanvat/caitrang/goku_black/thanchay (1).png":[56,40,25.5,5.0,26.5,30.0],"nhanvat/caitrang/goku_black/thanchay (2).png":[80,32,41.8,4.0,40.5,24.0],"nhanvat/caitrang/goku_black/thanchay (3).png":[52,36,27.6,5.0,25.5,22.0],"nhanvat/caitrang/goku_black/thanchay (4).png":[52,36,26.8,4.0,26.4,26.0],"nhanvat/caitrang/goku_black/thanchay (5).png":[60,32,30.7,2.0,29.8,19.0],"nhanvat/caitrang/goku_black/thandung.png":[84,56,41.8,20.0,38.6,50.0],"nhanvat/caitrang/goku_black/thannhay.png":[96,48,52.2,2.0,60.0,22.0],"nhanvat/caitrang/goku_black/thanroi.png":[108,76,57.5,2.0,62.0,29.0],"nhanvat/caitrang/goku_black/thanthu.png":[68,52,27.2,2.0,37.1,44.0],"nhanvat/caitrang/goku_black_rose/5150.png":[88,48,42.4,2.0,43.5,32.0],"nhanvat/caitrang/goku_black_rose/5153.png":[72,44,35.9,2.0,35.5,30.0],"nhanvat/caitrang/goku_black_rose/5154.png":[72,40,38.2,4.0,35.6,36.0],"nhanvat/caitrang/goku_black_rose/5155.png":[64,60,36.8,2.0,38.7,34.0],"nhanvat/caitrang/goku_black_rose/5156.png":[108,60,47.5,20.0,44.1,48.0],"nhanvat/caitrang/goku_black_rose/5157.png":[80,40,33.3,6.0,40.1,27.0],"nhanvat/caitrang/goku_black_rose/5158.png":[68,96,34.6,8.0,46.6,88.0],"nhanvat/caitrang/goku_black_rose/5160.png":[112,96,29.3,21.0,48.3,65.0],"nhanvat/caitrang/goku_black_rose/5161.png":[80,96,28.4,10.0,36.5,63.0],"nhanvat/caitrang/goku_black_rose/5172.png":[96,92,13.3,6.0,28.2,72.0],"nhanvat/caitrang/goku_black_rose/chanbay.png":[80,56,61.8,42,0],"nhanvat/caitrang/goku_black_rose/chanchay (1).png":[72,52,30.2,49.0,0],"nhanvat/caitrang/goku_black_rose/chanchay (2).png":[100,48,46.3,43.0,0],"nhanvat/caitrang/goku_black_rose/chanchay (3).png":[96,52,42.4,48.0,0],"nhanvat/caitrang/goku_black_rose/chanchay (4).png":[56,56,30.0,53.0,0],"nhanvat/caitrang/goku_black_rose/chanchay (5).png":[56,52,29.7,49.0,0],"nhanvat/caitrang/goku_black_rose/chandung.png":[72,56,39.1,53.0,0],"nhanvat/caitrang/goku_black_rose/changong.png":[112,60,64.7,57.0,0],"nhanvat/caitrang/goku_black_rose/channhay.png":[60,56,25.3,51.0,0],"nhanvat/caitrang/goku_black_rose/chanroi.png":[64,84,21.9,81.0,0],"nhanvat/caitrang/goku_black_rose/dauchay.png":[88,96,58.2,3],"nhanvat/caitrang/goku_black_rose/daudung.png":[88,96,56.4,3],"nhanvat/caitrang/goku_black_rose/thanchay (1).png":[56,40,25.5,5.0,26.5,30.0],"nhanvat/caitrang/goku_black_rose/thanchay (2).png":[80,32,41.8,4.0,40.5,24.0],"nhanvat/caitrang/goku_black_rose/thanchay (3).png":[52,36,27.6,5.0,25.5,22.0],"nhanvat/caitrang/goku_black_rose/thanchay (4).png":[52,36,26.8,4.0,26.4,26.0],"nhanvat/caitrang/goku_black_rose/thanchay (5).png":[60,32,30.7,2.0,29.8,19.0],"nhanvat/caitrang/goku_black_rose/thandung.png":[84,56,41.8,20.0,38.6,50.0],"nhanvat/caitrang/goku_black_rose/thannhay.png":[96,48,52.2,2.0,60.0,22.0],"nhanvat/caitrang/goku_black_rose/thanroi.png":[108,76,57.5,2.0,62.0,29.0],"nhanvat/caitrang/goku_black_rose/thanthu.png":[68,52,27.2,2.0,37.1,44.0],"nhanvat/caitrang/goku_ssj_god/11062.png":[128,96,62.2,10.0],"nhanvat/caitrang/goku_ssj_god/11063.png":[128,100,62.0,10.0],"nhanvat/caitrang/hop_the_thuong_namek/3901.png":[96,80,48.5,6.0],"nhanvat/caitrang/hop_the_thuong_namek/3902.png":[92,76,44.8,6],"nhanvat/caitrang/hop_the_thuong_namek/3903.png":[132,120,77.5,45.0,78.5,83.0],"nhanvat/caitrang/hop_the_thuong_namek/3904.png":[168,68,78.0,2.0,83.2,47.0],"nhanvat/caitrang/hop_the_thuong_namek/3905.png":[204,76,96.8,2.0,119.7,63.0],"nhanvat/caitrang/hop_the_thuong_namek/3906.png":[200,120,114.2,55.0,136.6,90.5],"nhanvat/caitrang/hop_the_thuong_namek/3907.png":[208,128,94.3,48.0,140.8,93.5],"nhanvat/caitrang/hop_the_thuong_namek/3908.png":[216,128,84.6,42.0,144.6,99.5],"nhanvat/caitrang/hop_the_thuong_namek/3909.png":[200,132,103.5,2.0,136.8,123.5],"nhanvat/caitrang/hop_the_thuong_namek/3910.png":[200,72,111.7,5.0,117.0,63.0],"nhanvat/caitrang/hop_the_thuong_namek/3911.png":[236,124,89.7,50.0,172.9,106.0],"nhanvat/caitrang/hop_the_thuong_namek/3912.png":[236,120,91.3,30.0,150.6,99.5],"nhanvat/caitrang/hop_the_thuong_namek/3913.png":[184,140,78.1,2.0,71.5,60.3],"nhanvat/caitrang/hop_the_thuong_namek/3914.png":[220,116,79.2,15.0,103.1,97.5],"nhanvat/caitrang/hop_the_thuong_namek/3915.png":[216,120,95.8,2.0,104.6,109.0],"nhanvat/caitrang/hop_the_thuong_namek/3917.png":[196,72,91.3,2.0,117.1,53.5],"nhanvat/caitrang/hop_the_thuong_namek/3918.png":[84,56,45.8,53.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3919.png":[72,56,39.1,53.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3920.png":[104,52,54.1,49.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3921.png":[80,60,40.7,57.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3922.png":[108,48,51.9,45.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3923.png":[84,64,37.9,61.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3924.png":[116,60,65.3,57.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3928.png":[68,92,23.2,89.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3929.png":[92,68,73.8,51,0],"nhanvat/caitrang/hop_the_thuong_namek/3930.png":[76,64,32.0,59.0,0],"nhanvat/caitrang/hop_the_thuong_namek/3931.png":[192,104,48.3,45.1,149.6,74.0],"nhanvat/caitrang/hop_the_thuong_traidat/3800.png":[136,92,58.1,30.0,64.0,64.0],"nhanvat/caitrang/hop_the_thuong_traidat/3801.png":[96,116,48.0,10.0,48.6,49.0],"nhanvat/caitrang/hop_the_thuong_traidat/3802.png":[124,76,47.2,2.0,40.5,53.0],"nhanvat/caitrang/hop_the_thuong_traidat/3803.png":[120,72,46.9,2.0,46.0,51.0],"nhanvat/caitrang/hop_the_thuong_traidat/3804.png":[72,92,39.9,2.0,26.9,82.0],"nhanvat/caitrang/hop_the_thuong_traidat/3805.png":[112,68,54.1,2.0,56.0,40.0],"nhanvat/caitrang/hop_the_thuong_traidat/3806.png":[104,72,55.0,10.0,55.5,60.0],"nhanvat/caitrang/hop_the_thuong_traidat/3807.png":[96,76,47.7,2.0,47.6,59.0],"nhanvat/caitrang/hop_the_thuong_traidat/3814.png":[116,60,60.4,21.0,62.7,55.0],"nhanvat/caitrang/hop_the_thuong_traidat/3815.png":[104,92,14.2,10.0,31.4,71.0],"nhanvat/caitrang/hop_the_thuong_traidat/3816.png":[112,100,34.5,19.0,53.5,70.0],"nhanvat/caitrang/hop_the_thuong_traidat/3820.png":[92,112,30.5,8.0,37.6,68.0],"nhanvat/caitrang/hop_the_thuong_traidat/chanbay.png":[92,68,73.8,51,0],"nhanvat/caitrang/hop_the_thuong_traidat/chanchay (1).png":[72,56,38.5,53.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/chanchay (2).png":[104,52,54.7,49.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/chanchay (3).png":[80,60,38.9,57.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/chanchay (4).png":[108,48,52.0,45.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/chanchay (5).png":[84,64,42.3,61.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/chandung.png":[80,56,43.7,53.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/channhay.png":[76,64,32.2,58.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/chanroi.png":[68,92,23.9,89.0,0],"nhanvat/caitrang/hop_the_thuong_traidat/dauchay.png":[80,92,52.1,4],"nhanvat/caitrang/hop_the_thuong_traidat/daudung.png":[84,96,52.8,5],"nhanvat/caitrang/hop_the_thuong_traidat/thanchay (1).png":[84,68,41.0,2.0,41.5,64.0],"nhanvat/caitrang/hop_the_thuong_traidat/thanchay (2).png":[112,84,53.0,14.0,53.9,79.0],"nhanvat/caitrang/hop_the_thuong_traidat/thanchay (3).png":[100,72,46.5,7.0,33.5,51.5],"nhanvat/caitrang/hop_the_thuong_traidat/thanchay (4).png":[104,68,38.0,2.0,32.5,49.5],"nhanvat/caitrang/hop_the_thuong_traidat/thanchay (5).png":[92,72,40.6,5.0,31.5,58.5],"nhanvat/caitrang/hop_the_thuong_traidat/thandung.png":[108,92,58.6,30.0,64.0,67.5],"nhanvat/caitrang/hop_the_thuong_traidat/thannhay.png":[144,92,60.4,2.0,36.8,67.0],"nhanvat/caitrang/hop_the_thuong_traidat/thanroi.png":[128,100,80.5,2.0,77.5,44.8],"nhanvat/caitrang/hop_the_thuong_xayda/5834.png":[92,100,48.4,4],"nhanvat/caitrang/hop_the_thuong_xayda/5835.png":[92,96,47.9,3],"nhanvat/caitrang/hop_the_thuong_xayda/5836.png":[88,64,42.8,2.0,43.6,55.0],"nhanvat/caitrang/hop_the_thuong_xayda/5837.png":[132,76,54.7,2.0,66.5,28.0],"nhanvat/caitrang/hop_the_thuong_xayda/5838.png":[112,88,58.7,28.0,56.7,72.0],"nhanvat/caitrang/hop_the_thuong_xayda/5839.png":[84,64,41.3,2.0,41.5,57.0],"nhanvat/caitrang/hop_the_thuong_xayda/5840.png":[112,76,52.6,15.0,52.5,71.0],"nhanvat/caitrang/hop_the_thuong_xayda/5841.png":[88,68,47.5,3.0,41.2,63.0],"nhanvat/caitrang/hop_the_thuong_xayda/5842.png":[96,60,41.8,2.0,47.5,47.0],"nhanvat/caitrang/hop_the_thuong_xayda/5843.png":[100,60,49.9,3.0,49.1,53.0],"nhanvat/caitrang/hop_the_thuong_xayda/5844.png":[164,88,67.0,28.0,118.3,71.0],"nhanvat/caitrang/hop_the_thuong_xayda/5845.png":[92,120,41.7,8.0,47.9,49.0],"nhanvat/caitrang/hop_the_thuong_xayda/5846.png":[128,100,81.0,2.0,77.5,36.9],"nhanvat/caitrang/hop_the_thuong_xayda/5847.png":[116,76,46.5,2.0,57.0,52.0],"nhanvat/caitrang/hop_the_thuong_xayda/5848.png":[108,68,52.0,2.0,53.5,38.0],"nhanvat/caitrang/hop_the_thuong_xayda/5849.png":[104,68,40.6,2.0,48.2,51.0],"nhanvat/caitrang/hop_the_thuong_xayda/5850.png":[104,68,23.8,23.5,81.0,48.1],"nhanvat/caitrang/hop_the_thuong_xayda/5852.png":[100,64,55.4,61.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5854.png":[112,60,60.5,57.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5857.png":[92,60,48.4,57.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5858.png":[96,52,73.7,40,0],"nhanvat/caitrang/hop_the_thuong_xayda/5859.png":[96,88,41.5,85.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5860.png":[92,60,47.5,57.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5861.png":[72,56,44.8,53.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5862.png":[84,60,47.8,57.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5863.png":[80,56,46.3,52.0,0],"nhanvat/caitrang/hop_the_thuong_xayda/5864.png":[108,56,50.9,53.0,0],"nhanvat/caitrang/khi_1/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_1/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_1/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_1/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_1/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_1/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_1/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_1/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_1/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_1/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_1/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_1/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_1/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_1/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_1/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_1/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_1/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_1/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_1/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_1/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_1/dauchay.png":[116,124,90.6,5],"nhanvat/caitrang/khi_1/daudung.png":[112,124,85.3,5],"nhanvat/caitrang/khi_1/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_1/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_1/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_1/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_1/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_1/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_1/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_1/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_1/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_2/2204.png":[112,124,65.0,9.0,57.6,106.0],"nhanvat/caitrang/khi_2/2205.png":[116,124,70.1,8.0,61.0,108.0],"nhanvat/caitrang/khi_2/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_2/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_2/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_2/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_2/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_2/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_2/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_2/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_2/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_2/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_2/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_2/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_2/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_2/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_2/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_2/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_2/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_2/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_2/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_2/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_2/dauchay.png":[116,124,90.4,6],"nhanvat/caitrang/khi_2/daudung.png":[112,124,86.1,6],"nhanvat/caitrang/khi_2/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_2/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_2/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_2/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_2/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_2/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_2/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_2/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_2/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_3/2204.png":[112,124,65.0,9.0,57.6,106.0],"nhanvat/caitrang/khi_3/2205.png":[116,124,70.1,8.0,61.0,108.0],"nhanvat/caitrang/khi_3/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_3/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_3/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_3/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_3/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_3/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_3/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_3/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_3/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_3/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_3/2232.png":[112,124,65.2,9.0,57.6,106.0],"nhanvat/caitrang/khi_3/2233.png":[116,124,70.4,8.0,61.2,108.0],"nhanvat/caitrang/khi_3/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_3/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_3/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_3/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_3/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_3/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_3/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_3/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_3/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_3/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_3/dauchay.png":[148,124,90.6,5],"nhanvat/caitrang/khi_3/daudung.png":[136,124,86.0,4],"nhanvat/caitrang/khi_3/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_3/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_3/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_3/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_3/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_3/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_3/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_3/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_3/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_4/2204.png":[112,124,65.0,9.0,57.6,106.0],"nhanvat/caitrang/khi_4/2205.png":[116,124,70.1,8.0,61.0,108.0],"nhanvat/caitrang/khi_4/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_4/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_4/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_4/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_4/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_4/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_4/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_4/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_4/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_4/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_4/2232.png":[112,124,65.2,9.0,57.6,106.0],"nhanvat/caitrang/khi_4/2233.png":[116,124,70.4,8.0,61.2,108.0],"nhanvat/caitrang/khi_4/2234.png":[136,124,82.0,2.0,66.2,105.0],"nhanvat/caitrang/khi_4/2235.png":[148,124,86.5,2.0,73.9,103.0],"nhanvat/caitrang/khi_4/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_4/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_4/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_4/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_4/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_4/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_4/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_4/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_4/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_4/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_4/dauchay.png":[148,172,116.2,46],"nhanvat/caitrang/khi_4/daudung.png":[148,172,114.2,48],"nhanvat/caitrang/khi_4/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_4/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_4/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_4/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_4/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_4/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_4/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_4/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_4/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_5/2204.png":[112,124,65.0,9.0,57.6,106.0],"nhanvat/caitrang/khi_5/2205.png":[116,124,70.1,8.0,61.0,108.0],"nhanvat/caitrang/khi_5/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_5/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_5/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_5/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_5/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_5/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_5/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_5/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_5/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_5/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_5/2232.png":[112,124,65.2,9.0,57.6,106.0],"nhanvat/caitrang/khi_5/2233.png":[116,124,70.4,8.0,61.2,108.0],"nhanvat/caitrang/khi_5/2234.png":[136,124,82.0,2.0,66.2,105.0],"nhanvat/caitrang/khi_5/2235.png":[148,124,86.5,2.0,73.9,103.0],"nhanvat/caitrang/khi_5/2240.png":[148,172,46.5,32.0,69.8,160.0],"nhanvat/caitrang/khi_5/2241.png":[148,172,72.4,47.0,74.6,154.0],"nhanvat/caitrang/khi_5/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_5/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_5/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_5/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_5/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_5/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_5/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_5/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_5/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_5/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_5/dauchay.png":[188,160,113.5,37],"nhanvat/caitrang/khi_5/daudung.png":[176,160,102.5,42],"nhanvat/caitrang/khi_5/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_5/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_5/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_5/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_5/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_5/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_5/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_5/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_5/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_6/2204.png":[112,124,65.0,9.0,57.6,106.0],"nhanvat/caitrang/khi_6/2205.png":[116,124,70.1,8.0,61.0,108.0],"nhanvat/caitrang/khi_6/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_6/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_6/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_6/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_6/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_6/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_6/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_6/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_6/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_6/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_6/2232.png":[112,124,65.2,9.0,57.6,106.0],"nhanvat/caitrang/khi_6/2233.png":[116,124,70.4,8.0,61.2,108.0],"nhanvat/caitrang/khi_6/2234.png":[136,124,82.0,2.0,66.2,105.0],"nhanvat/caitrang/khi_6/2235.png":[148,124,86.5,2.0,73.9,103.0],"nhanvat/caitrang/khi_6/2236.png":[176,160,90.8,30.0,86.1,141.0],"nhanvat/caitrang/khi_6/2237.png":[188,160,105.5,30.0,98.2,144.0],"nhanvat/caitrang/khi_6/2240.png":[148,172,46.5,32.0,69.8,160.0],"nhanvat/caitrang/khi_6/2241.png":[148,172,72.4,47.0,74.6,154.0],"nhanvat/caitrang/khi_6/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_6/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_6/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_6/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_6/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_6/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_6/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_6/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_6/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_6/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_6/dauchay.png":[188,160,115.5,36],"nhanvat/caitrang/khi_6/daudung.png":[176,160,104.2,42],"nhanvat/caitrang/khi_6/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_6/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_6/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_6/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_6/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_6/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_6/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_6/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_6/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_7/2204.png":[112,124,65.0,9.0,57.6,106.0],"nhanvat/caitrang/khi_7/2205.png":[116,124,70.1,8.0,61.0,108.0],"nhanvat/caitrang/khi_7/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_7/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_7/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_7/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_7/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_7/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_7/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_7/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_7/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_7/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_7/2232.png":[112,124,65.2,9.0,57.6,106.0],"nhanvat/caitrang/khi_7/2233.png":[116,124,70.4,8.0,61.2,108.0],"nhanvat/caitrang/khi_7/2234.png":[136,124,82.0,2.0,66.2,105.0],"nhanvat/caitrang/khi_7/2235.png":[148,124,86.5,2.0,73.9,103.0],"nhanvat/caitrang/khi_7/2236.png":[176,160,90.8,30.0,86.1,141.0],"nhanvat/caitrang/khi_7/2237.png":[188,160,105.5,30.0,98.2,144.0],"nhanvat/caitrang/khi_7/2240.png":[148,172,46.5,32.0,69.8,160.0],"nhanvat/caitrang/khi_7/2241.png":[148,172,72.4,47.0,74.6,154.0],"nhanvat/caitrang/khi_7/2242.png":[176,160,90.8,30.0,86.0,141.0],"nhanvat/caitrang/khi_7/2243.png":[188,160,105.5,30.0,98.3,144.0],"nhanvat/caitrang/khi_7/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_7/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_7/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_7/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_7/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_7/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_7/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_7/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_7/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_7/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_7/dauchay.png":[188,160,129.8,28],"nhanvat/caitrang/khi_7/daudung.png":[176,160,124.1,29],"nhanvat/caitrang/khi_7/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_7/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_7/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_7/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_7/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_7/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_7/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_7/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_7/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/khi_8/2209.png":[152,96,66.9,11.0,67.6,53.0],"nhanvat/caitrang/khi_8/2216.png":[200,96,77.8,11.0,100.8,46.0],"nhanvat/caitrang/khi_8/2220.png":[92,140,24.5,2.0,36.3,91.0],"nhanvat/caitrang/khi_8/2221.png":[156,140,32.5,11.0,59.4,92.0],"nhanvat/caitrang/khi_8/2222.png":[120,168,28.5,2.0,31.5,127.0],"nhanvat/caitrang/khi_8/2224.png":[156,108,75.6,2.0,70.1,59.0],"nhanvat/caitrang/khi_8/2225.png":[180,96,73.0,2.0,95.2,66.0],"nhanvat/caitrang/khi_8/2226.png":[144,144,63.1,13.0,69.1,48.0],"nhanvat/caitrang/khi_8/2228.png":[148,128,104.5,6.0,81.1,88.0],"nhanvat/caitrang/khi_8/2231.png":[152,104,69.3,16.0,72.5,62.0],"nhanvat/caitrang/khi_8/chanbay.png":[128,104,101.1,78,0],"nhanvat/caitrang/khi_8/chanchay (1).png":[84,88,37.5,82.0,0],"nhanvat/caitrang/khi_8/chanchay (2).png":[200,96,131.4,89.0,0],"nhanvat/caitrang/khi_8/chanchay (3).png":[244,120,131.2,88.0,0],"nhanvat/caitrang/khi_8/chanchay (4).png":[220,108,94.7,89.0,0],"nhanvat/caitrang/khi_8/chanchay (5).png":[200,96,111.7,89.0,0],"nhanvat/caitrang/khi_8/chandung.png":[108,72,49.5,64.0,0],"nhanvat/caitrang/khi_8/changong.png":[120,72,55.3,66.0,0],"nhanvat/caitrang/khi_8/channhay.png":[112,92,40.5,87.0,0],"nhanvat/caitrang/khi_8/chanroi.png":[112,128,36.3,123.0,1],"nhanvat/caitrang/khi_8/dauchay.png":[188,160,130.3,29],"nhanvat/caitrang/khi_8/dauchay2.png":[141,120,97.6,22],"nhanvat/caitrang/khi_8/daudung.png":[176,173,121.4,33],"nhanvat/caitrang/khi_8/daudung1 (1).png":[132,130,91.4,25],"nhanvat/caitrang/khi_8/thanchay (1).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_8/thanchay (2).png":[224,96,145.2,10.0,115.1,90.0],"nhanvat/caitrang/khi_8/thanchay (3).png":[152,96,98.5,7.0,75.9,90.0],"nhanvat/caitrang/khi_8/thanchay (4).png":[292,132,133.6,2.0,143.2,124.0],"nhanvat/caitrang/khi_8/thanchay (5).png":[120,96,68.5,2.0,60.0,83.0],"nhanvat/caitrang/khi_8/thandung.png":[152,104,70.2,15.0,72.3,63.0],"nhanvat/caitrang/khi_8/thannhay.png":[184,88,97.9,2.0,94.5,43.0],"nhanvat/caitrang/khi_8/thanroi.png":[176,124,86.6,2.0,97.5,34.6],"nhanvat/caitrang/khi_8/thanthu.png":[128,96,58.8,2.0,65.7,70.0],"nhanvat/caitrang/set_base_traidat/2839.png":[64,60,32.4,10.0,39.6,52.0],"nhanvat/caitrang/set_base_traidat/2840.png":[56,56,29.5,2.0,18.8,46.0],"nhanvat/caitrang/set_base_traidat/2841.png":[72,44,37.8,9.0,25.9,34.0],"nhanvat/caitrang/set_base_traidat/2842.png":[68,40,37.0,6.0,44.0,32.0],"nhanvat/caitrang/set_base_traidat/2843.png":[64,40,33.0,2.0,29.9,30.0],"nhanvat/caitrang/set_base_traidat/2844.png":[76,36,31.7,2.0,31.9,25.0],"nhanvat/caitrang/set_base_traidat/2847.png":[84,36,39.5,5.0,56.2,23.0],"nhanvat/caitrang/set_base_traidat/2855.png":[84,76,11.6,4.0,25.5,62.0],"nhanvat/caitrang/set_base_traidat/2856.png":[72,84,26.1,10.0,30.0,48.0],"nhanvat/caitrang/set_base_traidat/2857.png":[96,84,29.0,18.0,44.8,54.0],"nhanvat/caitrang/set_base_traidat/chanbay.png":[56,44,43.8,33,0],"nhanvat/caitrang/set_base_traidat/chanchay (1).png":[64,40,37.2,31.0,0],"nhanvat/caitrang/set_base_traidat/chanchay (2).png":[80,40,33.1,37.0,1],"nhanvat/caitrang/set_base_traidat/chanchay (3).png":[52,40,16.7,35.0,0],"nhanvat/caitrang/set_base_traidat/chanchay (4).png":[56,40,29.7,33.0,0],"nhanvat/caitrang/set_base_traidat/chanchay (5).png":[76,36,33.7,30.0,0],"nhanvat/caitrang/set_base_traidat/chandung.png":[60,24,32.8,21.0,0],"nhanvat/caitrang/set_base_traidat/changong.png":[68,28,33.7,25.0,0],"nhanvat/caitrang/set_base_traidat/channhay.png":[56,44,23.9,41.0,0],"nhanvat/caitrang/set_base_traidat/chanroi.png":[52,56,22.2,53.0,0],"nhanvat/caitrang/set_base_traidat/dauchay.png":[84,84,47.5,2],"nhanvat/caitrang/set_base_traidat/daudung.png":[80,80,43.1,4],"nhanvat/caitrang/set_base_traidat/thanchay (1).png":[44,32,21.2,2.0,21.5,25.0],"nhanvat/caitrang/set_base_traidat/thanchay (2).png":[76,44,38.1,10.0,23.4,24.0],"nhanvat/caitrang/set_base_traidat/thanchay (3).png":[48,32,26.9,2.0,22.8,23.5],"nhanvat/caitrang/set_base_traidat/thanchay (4).png":[52,40,27.8,6.0,26.0,29.5],"nhanvat/caitrang/set_base_traidat/thanchay (5).png":[72,44,42.5,8.0,39.0,32.0],"nhanvat/caitrang/set_base_traidat/thandung.png":[68,36,33.0,10.0,33.6,21.0],"nhanvat/caitrang/set_base_traidat/thannhay.png":[96,44,48.0,6.0,48.7,22.0],"nhanvat/caitrang/set_base_traidat/thanroi.png":[100,60,55.1,2.0,57.9,17.5],"nhanvat/caitrang/set_base_traidat/thanthu.png":[60,36,29.8,2.0,31.1,29.0],"nhanvat/caitrang/xiao/22659.png":[105,138,58.1,45.6,58.1,94.0],"nhanvat/caitrang/xiao/22660.png":[110,110,48.3,72.9,38.0,101.0],"nhanvat/caitrang/xiao/22661.png":[90,89,38.1,37.4,33.0,78.0],"nhanvat/caitrang/xiao/22662.png":[101,155,40.6,64.6,31.7,126.0],"nhanvat/caitrang/xiao/22663.png":[89,89,46.7,45.0,48.8,70.0],"nhanvat/caitrang/xiao/22664.png":[69,94,35.0,42.2,33.3,88.0],"nhanvat/caitrang/xiao/22665.png":[105,98,46.2,45.3,45.0,90.0],"nhanvat/caitrang/xiao/22676.png":[65,74,23.0,20.8,23.0,38.0],"nhanvat/caitrang/xiao/22677.png":[84,80,35.3,37.8,35.3,55.0],"nhanvat/caitrang/xiao/22678.png":[77,88,26.4,36.0,26.4,62.0],"nhanvat/caitrang/xiao/chanbay.png":[63,57,47.5,44,0],"nhanvat/caitrang/xiao/chanchay (1).png":[66,56,36.4,53.0,1],"nhanvat/caitrang/xiao/chanchay (2).png":[76,49,35.6,45.0,0],"nhanvat/caitrang/xiao/chanchay (3).png":[67,58,36.6,55.0,0],"nhanvat/caitrang/xiao/chanchay (4).png":[96,42,45.3,38.0,0],"nhanvat/caitrang/xiao/chanchay (5).png":[74,61,38.2,56.0,0],"nhanvat/caitrang/xiao/chandung.png":[63,63,30.0,58.0,0],"nhanvat/caitrang/xiao/changong.png":[67,44,36.1,41.0,0],"nhanvat/caitrang/xiao/channhay.png":[46,53,22.1,49.0,1],"nhanvat/caitrang/xiao/chanroi.png":[49,65,18.9,62.0,0],"nhanvat/caitrang/xiao/dauchay.png":[99,124,63.4,34],"nhanvat/caitrang/xiao/daudung.png":[121,106,63.3,23],"nhanvat/caitrang/xiao/thanchay (1).png":[112,113,55.3,51.0,54.9,103.0],"nhanvat/caitrang/xiao/thanchay (2).png":[92,108,44.3,47.0,42.3,98.0],"nhanvat/caitrang/xiao/thanchay (3).png":[81,123,40.7,65.9,45.6,108.0],"nhanvat/caitrang/xiao/thanchay (4).png":[92,125,45.1,70.8,51.9,116.0],"nhanvat/caitrang/xiao/thanchay (5).png":[112,113,55.3,51.0,54.9,103.0],"nhanvat/caitrang/xiao/thandung.png":[105,119,77.3,34.0,78.5,97.5],"nhanvat/caitrang/xiao/thannhay.png":[98,114,45.1,44.5,38.8,84.0],"nhanvat/caitrang/xiao/thanroi.png":[108,128,56.7,44.4,65.0,86.0],"nhanvat/caitrang/xiao/thanthu.png":[90,103,38.8,51.6,38.8,89.0],"hud/giaodienngoai/namek/thannamek.png":[72,44,34.0,18.0,34.7,33.0],"hud/giaodienngoai/namek/channamek.png":[64,44,32.2,41.0,0]};

// The selection screen has three distinct heads for each planet. The in-game
// Xayda/Namek folders have duplicates, so keep the selected portrait in motion.
export function selectionHead(planet, index) {
  const folder = ['traidat', 'xayda', 'namek'][planet] || 'traidat';
  const n = [0, 1, 2].includes(Number(index)) ? Number(index) + 1 : 1;
  return `hud/giaodienngoai/${folder}/dau_${folder}_${n}.png`;
}

// Override generated anchors where sleeves or hair distort the silhouette.
// [width, height, chin or hip X/Y, optional neck X/Y]. Y is measured from below.
export const partAnchors = {
  [selectionHead(0, 0)]: [96, 80, 49, 6],
  [selectionHead(0, 1)]: [52, 60, 29, 3],
  [selectionHead(0, 2)]: [96, 96, 51, 18],
  [selectionHead(1, 0)]: [76, 84, 41, 6],
  [selectionHead(1, 1)]: [104, 120, 73, 30],
  [selectionHead(1, 2)]: [88, 84, 50, 8],
  [selectionHead(2, 0)]: [68, 68, 36, 5],
  [selectionHead(2, 1)]: [68, 80, 36, 5],
  [selectionHead(2, 2)]: [64, 64, 34, 5],
  'hud/giaodienngoai/xayda/thanxayda.png': [80, 44, 38, 18, 37, 34],
  'hud/giaodienngoai/xayda/chanxayda.png': [64, 44, 32, 41, 0],
  'nhanvat/caitrang/broly_lssj/thandung.png': [112, 88, 61, 28, 59, 71],
  'nhanvat/caitrang/xiao/thandung.png': [105, 119, 50, 61, 50, 98],
  'nhanvat/caitrang/gohan_beast/dauchay.png': [160, 144, 91.5, 10]
};

const variants = new WeakMap();

// Only standing artwork exists for the two starter uniforms. Reuse the
// matching action frames and cache each palette once, leaving the source intact.
export function starterFrame(img, set) {
  if (set !== 'set_namek' && set !== 'set_xayda') return img;
  let cached = variants.get(img);
  if (!cached) variants.set(img, cached = new Map());
  if (cached.has(set)) return cached.get(set);
  const out = document.createElement('canvas');
  out.width = img.naturalWidth;
  out.height = img.naturalHeight;
  const ctx = out.getContext('2d');
  let frame;
  try {
    if (!ctx) throw new Error('Canvas 2D unavailable');
    ctx.drawImage(img, 0, 0);
    frame = ctx.getImageData(0, 0, out.width, out.height);
  } catch {
    // Browsers can disable canvas readback. Keep the original pose playable.
    cached.set(set, img);
    return img;
  }
  const pixels = frame.data;
  const namek = set === 'set_namek';
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
    if (!pixels[i + 3] || r < 50 || r <= g || g < b) continue;
    if (b < r * 0.27 && g < r * 0.63) {
      pixels[i] = r * (namek ? 0.58 : 0.10);
      pixels[i + 1] = g * (namek ? 0.34 : 0.96);
      pixels[i + 2] = r * 0.78;
    } else if (namek && r > b + 20) {
      pixels[i] = r * 0.41;
      pixels[i + 1] = g * 0.93;
      pixels[i + 2] = b * 0.32;
    }
  }
  ctx.putImageData(frame, 0, 0);
  cached.set(set, out);
  return out;
}

// Coordinates are in the same bottom-left virtual viewport as the HUD and taps.
export function waypointSigns(engine, map) {
  const signs = [];
  for (const wp of map.waypoints) {
    const [left, right] = wp.showRangeX;
    if (engine.player.x < left || engine.player.x > right) continue;
    const sr = wp.signRect;
    const center = wp.groundGlowX ?? (sr.x + sr.w / 2);
    const ground = engine.getGroundTopAt(center, map, engine.player.y);
    const y = ground > 0 ? Math.max(sr.y, ground + 80) : sr.y;
    const { vx, vy } = engine.worldToView(center, y);
    const w = Math.min(engine.vw - 16, Math.max(96, Math.round(wp.label.length * 7.6 + 22)));
    const x = Math.max(8, Math.min(engine.vw - w - 8, Math.round(vx - w / 2)));
    const h = 26;
    const top = engine.vh - h - 65;
    let bottom = Math.max(86, Math.min(top, Math.round(vy)));
    const overlaps = () => signs.some(s => x < s.x + s.w + 4 && x + w + 4 > s.x && Math.abs(bottom - s.y) < h + 5);
    if (overlaps()) {
      const direction = bottom < top - 62 ? 1 : -1;
      while (overlaps()) bottom += direction * (h + 5);
    }
    signs.push({ wp, x, y: bottom, w, h });
  }
  return signs;
}

export function savedPosition(map, player) {
  const x = Number(player.x), y = Number(player.y);
  if (player.isNewCharacter || !Number.isFinite(x) || !Number.isFinite(y)
      || x < 24 || x > map.width - 24 || y < 40 || y > map.height - 95) {
    return map.defaultSpawn;
  }
  return { x, y };
}

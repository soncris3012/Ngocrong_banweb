import test from 'node:test';
import assert from 'node:assert/strict';
import { MAPS_CONFIG, PLANET_DEFS } from '../src/game/nroData.js';
import { getToriMap, getToriTouchY } from '../src/game/toriMapData.js';
import { selectionHead, partAnchors, waypointSigns, savedPosition } from '../src/game/worldVisuals.js';
import { MENU_PRELOAD_PATHS } from '../src/game/assetLoader.js';

test('all nine faces are distinct, anchored and loaded at character selection', () => {
  const heads = PLANET_DEFS.flatMap(p => p.charNames.map((_, index) => selectionHead(p.id, index)));
  assert.equal(new Set(heads).size, 9);
  for (const head of heads) {
    assert.ok(MENU_PRELOAD_PATHS.includes(head));
    assert.equal(partAnchors[head].length, 4);
  }
});

test('restore coordinates respect each map including high platforms', () => {
  for (const map of MAPS_CONFIG) {
    const spawn = map.defaultSpawn;
    const pos = { ...spawn, x: spawn.x + 1 };
    assert.deepEqual(savedPosition(map, pos), pos);
    assert.deepEqual(savedPosition(map, { x: -1, y: Infinity }), spawn);
    assert.deepEqual(savedPosition(map, { ...pos, isNewCharacter: true }), spawn);
    assert.equal(getToriTouchY(getToriMap(map.toriMapId), spawn.x, spawn.y), spawn.y);
  }
});

test('portal labels are visible above the terrain at the entrance', () => {
  for (const map of MAPS_CONFIG) {
    const terrain = getToriMap(map.toriMapId);
    for (const wp of map.waypoints) {
      const x = (wp.showRangeX[0] + wp.showRangeX[1]) / 2;
      const y = getToriTouchY(terrain, x) || map.defaultSpawn.y;
      for (const [vw, vh] of [[1020, 610], [1440, 610], [1020, 810]]) {
        const engine = {
          vw, vh, player: { x, y },
          getGroundTopAt: (wx, _, wy) => getToriTouchY(terrain, wx, wy),
          worldToView: (wx, wy) => ({ vx: vw / 2 + (wx - x) * 1.5, vy: 170 + (wy - y) * 1.5 })
        };
        const sign = waypointSigns(engine, map).find(s => s.wp === wp);
        assert.ok(sign.x >= 0 && sign.x + sign.w <= vw, wp.id);
        assert.ok(sign.y >= 86 && sign.y + sign.h <= vh, wp.id);
        const ground = engine.getGroundTopAt(wp.groundGlowX ?? x, map, y);
        if (ground > 0) assert.ok(sign.y >= engine.worldToView(x, ground).vy + 70, wp.id);
      }
    }
  }
});

import {
  ACT2_Z2_DRY_GROUND_Y,
  ACT2_Z2_RIVERBED_Y,
  ACT2_Z2_SHRINE2_Y,
  ACT2_Z2_WATER_SURFACE_Y,
  ACT2_Z3_ARENA_FLOOR_Y,
  ACT2_Z3_DRY_DECK_Y,
  ACT2_Z3_SWAMP_FLOOR_Y,
  ACT2_Z3_WATER_SURFACE_Y,
  ACT2_Z4_ASH_BEDS,
  ACT2_Z4_FLOOR_Y,
  ACT2_Z4_LOWER_FLOOR_Y,
  ACT2_Z4_WIDTH,
  ACT2_WIDTH,
  CRYPT_MUD_ZONES,
  CRYPT_FLOOR_Y,
  CRYPT_WIDTH,
  GROUND_Y,
  HAC_THUY_ZONES,
  INFERNO_FLOOR_Y,
  KNIGHT_NPC_Y,
  LAVA_ZONES,
  MO_CO_FLOOR_Y,
  MO_CO_WIDTH,
  MUD_ZONES,
  NAM_THIEN_ARENA_Y,
  PIT1_FLOOR_Y,
  PIT2_FLOOR_Y,
  THACH_CAM_FLOOR_Y,
  THACH_CAM_WIDTH,
  WATCHTOWER_FLOOR_Y,
  WATCHTOWER_ROOF_Y,
  WATCHTOWER_WIDTH,
} from '../constants';
import type { RenderContextState } from '../pixelSprites';
import type { MudZone, Platform } from '../types';

// ============================================================================
// DETERMINISTIC ZERO-GC CHUNK & PIXEL PRIMITIVES
// ============================================================================

const CHUNK_SIZE = 120;

function hash2i(a: number, b: number): number {
  let h = Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b ^ 0xc2b2ae35, 0x27d4eb2f);
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  return h >>> 0;
}

function hash01(seed: number, salt: number): number {
  return (hash2i(seed, salt) & 0xffff) / 65536;
}

function hashRange(seed: number, salt: number, min: number, max: number): number {
  return min + Math.floor(hash01(seed, salt) * (max - min + 1));
}

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

function inZones(x: number, zones: readonly MudZone[], pad = 0): boolean {
  for (let i = 0; i < zones.length; i++) {
    const z = zones[i];
    if (x >= z.x - pad && x <= z.x + z.w + pad) return true;
  }
  return false;
}

// ============================================================================
// SHARED LORE-ACCURATE PROCEDURAL PIXEL-ART PROP & FLORA PAINTERS
// ============================================================================

/** Swaying crimson Hoa Bỉ Ngạn (Red Spider Lily) cluster rooted at (x, baseY). */
function drawHoaBiNganCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
  count: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Subtle dark root tuft
  px(ctx, bx - 4, by - 2, 8, 2, '#1f1014');

  for (let i = 0; i < count; i++) {
    const ox = (i - Math.floor(count * 0.5)) * 5 + hashRange(seed, 10 + i, -2, 2);
    const stemH = 10 + hashRange(seed, 20 + i, 0, 7);
    const sway = Math.round(Math.sin(time * 2.1 + bx * 0.04 + i * 1.3) * 1.4);
    const sx = bx + ox;
    const topY = by - stemH;

    // Slender dark crimson-olive stem
    px(ctx, sx, by - Math.floor(stemH * 0.5), 1, Math.ceil(stemH * 0.5), '#2c3323');
    px(ctx, sx + sway, topY + 2, 1, Math.floor(stemH * 0.5), '#3c452d');

    // Spider-lily umbel crown (flared recurved crimson petals + fine stamens)
    const fx = sx + sway;
    px(ctx, fx - 3, topY, 7, 2, '#9f1239');
    px(ctx, fx - 4, topY + 1, 2, 1, '#be123c');
    px(ctx, fx + 3, topY + 1, 2, 1, '#be123c');
    px(ctx, fx - 2, topY - 2, 5, 2, '#e11d48');
    px(ctx, fx - 1, topY - 3, 3, 1, '#fb7185');
    // Delicate pale-gold stamen tips
    px(ctx, fx - 3, topY - 3, 1, 1, '#fda4af');
    px(ctx, fx + 3, topY - 3, 1, 1, '#fda4af');
    px(ctx, fx, topY - 4, 1, 1, '#fecdd3');
  }
}

/** Cracked mossy Vietnamese stone stele (Bia Đá Cổ) rooted at (x, baseY). */
function drawCrackedStele(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  mossColor: string,
  stoneDark: string,
  stoneMid: string,
  stoneLight: string,
  runeColor: string,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const tilt = hashRange(seed, 1, -1, 1);
  const h = 18 + hashRange(seed, 2, 0, 8);
  const w = 10 + hashRange(seed, 3, 0, 2);
  const halfW = Math.floor(w * 0.5);

  // Plinth base
  px(ctx, bx - halfW - 2, by - 4, w + 4, 4, stoneDark);
  px(ctx, bx - halfW - 1, by - 5, w + 2, 1, stoneMid);

  // Body slab
  px(ctx, bx - halfW + tilt, by - h, w, h - 4, stoneDark);
  px(ctx, bx - halfW + 1 + tilt, by - h + 1, w - 2, h - 6, stoneMid);
  // Crown arch
  px(ctx, bx - halfW + 2 + tilt, by - h - 2, w - 4, 2, stoneMid);
  px(ctx, bx - halfW + 1 + tilt, by - h + 1, 2, h - 7, stoneLight);

  // Chipped corner notch
  if (hash01(seed, 4) > 0.35) {
    px(ctx, bx + halfW - 2 + tilt, by - h, 3, 4, '#000000');
  }

  // Diagonal crack
  px(ctx, bx - 1 + tilt, by - h + 4, 2, 2, '#111318');
  px(ctx, bx + tilt, by - h + 6, 2, 3, '#111318');
  px(ctx, bx + 1 + tilt, by - h + 9, 1, 3, '#111318');

  // Faint carved script / rune marks
  for (let ry = by - h + 4; ry < by - 7; ry += 3) {
    px(ctx, bx - 2 + tilt, ry, 4, 1, runeColor);
  }

  // Moss patches on crown & base
  px(ctx, bx - halfW + 1 + tilt, by - h - 1, 4, 2, mossColor);
  px(ctx, bx - halfW - 1, by - 5, 5, 2, mossColor);
}

/** Bleached skull & bone pile (Đống Xương Cốt) at (x, baseY). */
function drawSkullBonePile(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  ashTone: boolean,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const boneDark = ashTone ? '#474240' : '#574e47';
  const boneMid = ashTone ? '#78716c' : '#9c8f82';
  const boneLight = ashTone ? '#a8a29e' : '#c7bba8';

  // Crossed femur / rib shards
  px(ctx, bx - 8, by - 2, 16, 2, boneDark);
  px(ctx, bx - 7, by - 3, 12, 2, boneMid);
  px(ctx, bx - 5, by - 5, 8, 2, boneDark);
  px(ctx, bx - 4, by - 5, 6, 1, boneLight);

  // Skull sitting on pile
  const skX = bx + hashRange(seed, 7, -3, 3);
  const skY = by - 8;
  px(ctx, skX - 3, skY, 6, 5, boneMid);
  px(ctx, skX - 2, skY - 1, 4, 1, boneLight);
  px(ctx, skX - 2, skY + 4, 4, 2, boneDark);
  // Eye sockets & nasal cavity
  px(ctx, skX - 2, skY + 1, 1, 2, '#140f12');
  px(ctx, skX + 1, skY + 1, 1, 2, '#140f12');
  px(ctx, skX, skY + 3, 1, 1, '#140f12');
}

/** Rusted iron chains (Xiềng Sắt Rỉ Sét) coiled on floor or hanging from above. */
function drawRustedChainProp(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
  hangingLen: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  if (hangingLen > 0) {
    const sway = Math.sin(time * 1.6 + bx * 0.03) * 2.2;
    for (let cy = 0; cy < hangingLen; cy += 5) {
      const off = Math.round((cy / hangingLen) * sway);
      px(ctx, bx + off - 1, by + cy, 3, 4, '#241819');
      px(ctx, bx + off, by + cy + 1, 1, 2, cy % 10 === 0 ? '#6e3f32' : '#4a302c');
    }
    return;
  }
  // Coiled rusted chain links + stake on floor
  px(ctx, bx - 2, by - 7, 4, 7, '#2c1e1d');
  px(ctx, bx - 3, by - 8, 6, 2, '#5c3429');
  const links = 3 + (seed % 3);
  for (let i = 0; i < links; i++) {
    const lx = bx + 2 + i * 4;
    px(ctx, lx, by - 3 + (i % 2), 4, 2, '#3d2520');
    px(ctx, lx + 1, by - 3 + (i % 2), 2, 1, '#754132');
  }
}

/** Flickering underworld stone brazier (Đỉnh Than Đá). */
function drawStoneBrazier(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
  flameTone: 'amber' | 'jade' | 'crimson',
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);

  // Pedestal & carved bowl
  px(ctx, bx - 4, by - 8, 8, 8, '#1e191d');
  px(ctx, bx - 3, by - 8, 2, 8, '#332c33');
  px(ctx, bx - 6, by - 12, 12, 4, '#292228');
  px(ctx, bx - 7, by - 13, 14, 2, '#433840');

  // Flickering flame tongue
  const flick = Math.floor(time * 9 + (seed & 7)) % 3;
  const fH = 5 + flick;
  const cOuter =
    flameTone === 'jade' ? '#0f766e' : flameTone === 'crimson' ? '#be123c' : '#c2410c';
  const cMid =
    flameTone === 'jade' ? '#2dd4bf' : flameTone === 'crimson' ? '#fb7185' : '#f97316';
  const cCore =
    flameTone === 'jade' ? '#ccfbf1' : flameTone === 'crimson' ? '#ffe4e6' : '#fde047';

  px(ctx, bx - 4, by - 14, 8, 2, cOuter);
  px(ctx, bx - 3, by - 13 - fH, 6, fH, cMid);
  px(ctx, bx - 1, by - 13 - Math.max(2, fH - 2), 2, Math.max(2, fH - 2), cCore);
  // Floating spark
  const sparkY = by - 18 - ((Math.floor(time * 12 + seed) % 8));
  const sparkX = bx + Math.round(Math.sin(time * 4 + seed) * 2);
  px(ctx, sparkX, sparkY, 1, 1, cCore);
}

// ============================================================================
// ACT 1 RENDERERS: main / watchtower / crypt
// ============================================================================

function drawAct1InfernoDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  // Solid obsidian shelves & floor bands in Huyết Hỏa Địa Ngục (Y: 1500..2400)
  // 1. Sanctuary ledge Y=1500 (X: 9960..10350)
  // 2. Mid platforms (1730, 1915, 2075, 2145)
  // 3. Deepest Inferno Floor Y=2300 (X: 10100..11080) & outer banks (9716..9784, 11430..11498)
  const spireSurfaces = [
    { minX: 9980, maxX: 10330, y: KNIGHT_NPC_Y },
    { minX: 9990, maxX: 10160, y: 1730 },
    { minX: 9975, maxX: 10165, y: 1915 },
    { minX: 10675, maxX: 10855, y: 2075 },
    { minX: 10130, maxX: 11050, y: INFERNO_FLOOR_Y },
  ];

  for (let s = 0; s < spireSurfaces.length; s++) {
    const surf = spireSurfaces[s];
    if (surf.y < viewT - 50 || surf.y > viewB + 50) continue;
    if (surf.maxX < viewL || surf.minX > viewR) continue;

    const firstChunk = Math.max(
      Math.floor(surf.minX / CHUNK_SIZE),
      Math.floor(viewL / CHUNK_SIZE),
    );
    const lastChunk = Math.min(
      Math.floor(surf.maxX / CHUNK_SIZE),
      Math.floor(viewR / CHUNK_SIZE),
    );

    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 910 + s);
      const pxX = c * CHUNK_SIZE + hashRange(seed, 1, 18, CHUNK_SIZE - 22);
      if (pxX < surf.minX + 12 || pxX > surf.maxX - 12) continue;
      if (inZones(pxX, LAVA_ZONES, 16)) continue;

      // Glowing volcanic ember spire
      const h = 18 + hashRange(seed, 2, 0, 18);
      const w = 8 + hashRange(seed, 3, 0, 5);
      const bx = Math.floor(pxX);
      const by = Math.floor(surf.y);
      const pulse = Math.floor((Math.sin(time * 4.5 + seed) + 1) * 1.5);

      px(ctx, bx - Math.floor(w * 0.5), by - Math.floor(h * 0.55), w, Math.floor(h * 0.55), '#170d12');
      px(ctx, bx - Math.floor(w * 0.35), by - h, Math.max(3, Math.floor(w * 0.7)), Math.floor(h * 0.6), '#29151c');
      px(ctx, bx - 1, by - h - 4, 2, 5, '#3b1d24');
      // Glowing magma fissures
      const coreCol = pulse >= 2 ? '#fb923c' : '#ea580c';
      px(ctx, bx - 1, by - Math.floor(h * 0.7), 2, Math.floor(h * 0.55), coreCol);
      px(ctx, bx, by - Math.floor(h * 0.45), 1, Math.floor(h * 0.35), '#fef08a');
      // Ember base sparks
      const rise = Math.floor((time * 18 + seed) % 22);
      px(ctx, bx + ((seed & 3) - 1) * 3, by - 6 - rise, 1, 1, '#fdba74');

      // Occasional bone pile or rusted chain stump beside obsidian spire
      if (hash01(seed, 5) > 0.45 && pxX + 26 < surf.maxX) {
        drawSkullBonePile(ctx, pxX + 22, surf.y, seed + 19, true);
      } else if (hash01(seed, 6) > 0.55 && pxX - 24 > surf.minX) {
        drawRustedChainProp(ctx, pxX - 20, surf.y, seed + 7, time, 0);
      }
    }
  }
}

function drawAct1MainDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  // 1. Main Ground Floor (GROUND_Y = 224, X: 0..8680)
  if (GROUND_Y >= viewT - 60 && GROUND_Y <= viewB + 60 && viewR > 0 && viewL < 8680) {
    const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
    const lastChunk = Math.min(Math.floor(8640 / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));

    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 101);
      const baseX = c * CHUNK_SIZE;

      // Zone 1 (0..2700): Đài Phán Xét, Sảnh Đá Vỡ, Hành Lang Xiềng Xích
      if (baseX < 2700) {
        const propX = baseX + hashRange(seed, 1, 20, CHUNK_SIZE - 20);
        // Keep spawn altar area (X: 100..320) relatively uncluttered
        if (propX > 330 || propX < 90) {
          const roll = hash01(seed, 2);
          if (roll < 0.32) {
            drawCrackedStele(
              ctx,
              propX,
              GROUND_Y,
              seed,
              '#274237',
              '#1c171b',
              '#302830',
              '#4a3f4a',
              '#63444b',
            );
          } else if (roll < 0.62) {
            drawSkullBonePile(ctx, propX, GROUND_Y, seed, false);
          } else if (roll < 0.84) {
            drawRustedChainProp(ctx, propX, GROUND_Y, seed, time, 0);
          } else {
            drawStoneBrazier(ctx, propX, GROUND_Y, seed, time, 'amber');
          }
        }
        // Extra hanging rusted chains in Hành Lang Xiềng Xích (1600..2700)
        if (baseX >= 1600 && hash01(seed, 8) > 0.4) {
          drawRustedChainProp(ctx, baseX + 58, 0, seed + 3, time, 46 + (seed % 30));
        }
      }

      // Zone 1B & Zone 2 (2700..8200): Bờ Sông Cạn Vong Xuyên, Bờ Hoa Bỉ Ngạn, Cầu Nại Hà & Vạc Canh
      if (baseX >= 2640 && baseX < 8200) {
        // Dense clusters of swaying crimson Hoa Bỉ Ngạn along Vong Xuyên & Bờ Hoa Bỉ Ngạn!
        for (let k = 0; k < 2; k++) {
          const fx = baseX + hashRange(seed, 10 + k, 12, CHUNK_SIZE - 12);
          if (!inZones(fx, MUD_ZONES, -2)) {
            drawHoaBiNganCluster(ctx, fx, GROUND_Y, seed + k * 31, time, 3 + (hash2i(seed, k) % 3));
          }
        }
        // Cracked mossy bia đá steles, bone piles, or braziers on dry stone banks
        const dx = baseX + hashRange(seed, 4, 24, CHUNK_SIZE - 24);
        if (!inZones(dx, MUD_ZONES, 10)) {
          const roll = hash01(seed, 5);
          if (roll < 0.38) {
            drawCrackedStele(
              ctx,
              dx,
              GROUND_Y,
              seed + 13,
              '#2d4c3e',
              '#1d191e',
              '#332b34',
              '#4e4350',
              '#881337',
            );
          } else if (roll < 0.68) {
            drawSkullBonePile(ctx, dx, GROUND_Y, seed + 17, false);
          } else if (roll < 0.86) {
            drawStoneBrazier(ctx, dx, GROUND_Y, seed + 23, time, 'crimson');
          } else {
            drawRustedChainProp(ctx, dx, GROUND_Y, seed + 29, time, 0);
          }
        }
      }

      // Zone 3 West Approach (8200..8680)
      if (baseX >= 8200) {
        const pxX = baseX + hashRange(seed, 1, 20, CHUNK_SIZE - 20);
        if (hash01(seed, 2) < 0.5) {
          drawCrackedStele(ctx, pxX, GROUND_Y, seed, '#26383b', '#1b1a20', '#2e2b36', '#4a4657', '#7c2d12');
        } else {
          drawStoneBrazier(ctx, pxX, GROUND_Y, seed, time, 'amber');
        }
      }
    }
  }

  // 2. Zone 3 Deep Pits (Pit 1 Y=1250, Pit 2 Y=1350)
  if (PIT1_FLOOR_Y >= viewT - 60 && PIT1_FLOOR_Y <= viewB + 60 && viewR > 8740 && viewL < 9660) {
    for (let x = 8790; x <= 9600; x += 135) {
      if (x < viewL || x > viewR) continue;
      const seed = hash2i(x, 303);
      if (hash01(seed, 1) < 0.5) {
        drawSkullBonePile(ctx, x, PIT1_FLOOR_Y, seed, true);
      } else {
        drawRustedChainProp(ctx, x, PIT1_FLOOR_Y, seed, time, 0);
      }
      if (x % 270 === 0) {
        drawStoneBrazier(ctx, x + 36, PIT1_FLOOR_Y, seed + 5, time, 'crimson');
      }
    }
  }
  if (PIT2_FLOOR_Y >= viewT - 60 && PIT2_FLOOR_Y <= viewB + 60 && viewR > 9960 && viewL < 10940) {
    for (let x = 10350; x <= 10890; x += 130) {
      if (x < viewL || x > viewR) continue;
      const seed = hash2i(x, 404);
      if (hash01(seed, 1) < 0.5) {
        drawCrackedStele(ctx, x, PIT2_FLOOR_Y, seed, '#1f2937', '#141118', '#25202c', '#3d3547', '#9f1239');
      } else {
        drawSkullBonePile(ctx, x, PIT2_FLOOR_Y, seed, true);
      }
    }
  }

  // 3. Upper Nam Thiên Môn Plaza (Y = -450)
  if (
    NAM_THIEN_ARENA_Y >= viewT - 60 &&
    NAM_THIEN_ARENA_Y <= viewB + 60 &&
    viewR > 10920 &&
    viewL < 12720
  ) {
    for (let x = 10980; x <= 12620; x += 160) {
      if (x < viewL || x > viewR) continue;
      const seed = hash2i(x, 505);
      if (hash01(seed, 1) < 0.55) {
        drawCrackedStele(
          ctx,
          x,
          NAM_THIEN_ARENA_Y,
          seed,
          '#3f4d43',
          '#27242e',
          '#444052',
          '#69637a',
          '#eab308',
        );
      } else {
        drawStoneBrazier(ctx, x, NAM_THIEN_ARENA_Y, seed, time, 'amber');
      }
    }
  }

  // 4. Huyết Hỏa Địa Ngục (Deep Inferno Biome, cameraY > 1100 or visible Y > 1400)
  if (cameraY > 1100 || viewB > 1440) {
    drawAct1InfernoDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  }
}

function drawAct1WatchtowerDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  // Ground floor (Y = 1020)
  if (WATCHTOWER_FLOOR_Y >= viewT - 50 && WATCHTOWER_FLOOR_Y <= viewB + 50) {
    const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
    const lastChunk = Math.min(Math.floor((WATCHTOWER_WIDTH - 40) / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));
    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 601);
      const pxX = c * CHUNK_SIZE + hashRange(seed, 1, 20, CHUNK_SIZE - 20);
      if (pxX > 115 && pxX < 185) continue; // Keep doorway clear
      const roll = hash01(seed, 2);
      if (roll < 0.35) {
        drawSkullBonePile(ctx, pxX, WATCHTOWER_FLOOR_Y, seed, false);
      } else if (roll < 0.65) {
        drawCrackedStele(ctx, pxX, WATCHTOWER_FLOOR_Y, seed, '#253b33', '#1a161c', '#2d2630', '#483d4d', '#b45309');
      } else if (roll < 0.85) {
        drawRustedChainProp(ctx, pxX, WATCHTOWER_FLOOR_Y, seed, time, 0);
      } else {
        drawStoneBrazier(ctx, pxX, WATCHTOWER_FLOOR_Y, seed, time, 'amber');
      }
    }
  }

  // Key interior landings & summit terrace
  const balconies = [
    { x: 680, y: 924 },
    { x: 1245, y: 828 },
    { x: 590, y: 732 },
    { x: 480, y: 572 },
    { x: 920, y: 508 },
    { x: 830, y: 380 },
    { x: 960, y: WATCHTOWER_ROOF_Y },
    { x: 1120, y: WATCHTOWER_ROOF_Y },
  ];
  for (let i = 0; i < balconies.length; i++) {
    const b = balconies[i];
    if (b.x < viewL || b.x > viewR || b.y < viewT - 40 || b.y > viewB + 40) continue;
    const seed = hash2i(b.x, b.y);
    if (i % 3 === 0) {
      drawStoneBrazier(ctx, b.x, b.y, seed, time, 'amber');
    } else if (i % 3 === 1) {
      drawSkullBonePile(ctx, b.x, b.y, seed, false);
    } else {
      drawHoaBiNganCluster(ctx, b.x, b.y, seed, time, 3);
    }
  }
}

function drawAct1CryptDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  if (CRYPT_FLOOR_Y >= viewT - 60 && CRYPT_FLOOR_Y <= viewB + 60) {
    const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
    const lastChunk = Math.min(Math.floor((CRYPT_WIDTH - 40) / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));
    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 701);
      const baseX = c * CHUNK_SIZE;

      // Dense Hoa Bỉ Ngạn along Hầm Mộ Bỉ Ngạn catacomb floor & mud banks
      const fx = baseX + hashRange(seed, 1, 14, CHUNK_SIZE - 14);
      if (!inZones(fx, CRYPT_MUD_ZONES, -2)) {
        drawHoaBiNganCluster(ctx, fx, CRYPT_FLOOR_Y, seed + 11, time, 3 + (seed % 3));
      }

      const pxX = baseX + hashRange(seed, 2, 22, CHUNK_SIZE - 22);
      if (!inZones(pxX, CRYPT_MUD_ZONES, 8)) {
        const roll = hash01(seed, 3);
        if (roll < 0.34) {
          drawCrackedStele(ctx, pxX, CRYPT_FLOOR_Y, seed, '#254238', '#17151b', '#2b2733', '#443e52', '#be123c');
        } else if (roll < 0.64) {
          drawSkullBonePile(ctx, pxX, CRYPT_FLOOR_Y, seed, true);
        } else if (roll < 0.84) {
          drawStoneBrazier(ctx, pxX, CRYPT_FLOOR_Y, seed, time, 'jade');
        } else {
          drawRustedChainProp(ctx, pxX, CRYPT_FLOOR_Y, seed, time, 0);
        }
      }
    }
  }

  // Catacomb upper balconies
  const ledges = [
    { x: 1060, y: 540 },
    { x: 1420, y: 540 },
    { x: 1560, y: 510 },
    { x: 1960, y: 510 },
  ];
  for (let i = 0; i < ledges.length; i++) {
    const l = ledges[i];
    if (l.x < viewL || l.x > viewR || l.y < viewT - 40 || l.y > viewB + 40) continue;
    drawHoaBiNganCluster(ctx, l.x, l.y, hash2i(l.x, 77), time, 3);
    drawSkullBonePile(ctx, l.x + 26, l.y, hash2i(l.x, 88), true);
  }
}

// ============================================================================
// ACT 2 ZONE 1: THÁNH ĐỊA ĐỀN TẢN VIÊN & SUỐI RÊU (act2_tan_vien)
// ============================================================================

function drawMountainFern(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const sway = Math.round(Math.sin(time * 2.0 + bx * 0.05) * 1.3);
  const fronds = 3 + (seed % 2);
  for (let i = 0; i < fronds; i++) {
    const dir = i === 0 ? -1 : i === 1 ? 1 : 0;
    const len = 7 + hashRange(seed, 10 + i, 0, 5);
    for (let s = 1; s <= len; s += 2) {
      const fx = bx + dir * Math.floor(s * 0.85) + (s > 4 ? sway : 0);
      const fy = by - s;
      const w = Math.max(1, 4 - Math.floor(s * 0.3));
      px(ctx, fx - Math.floor(w * 0.5), fy, w, 2, s > len - 3 ? '#34d399' : '#15803d');
    }
  }
  px(ctx, bx - 3, by - 2, 6, 2, '#064e3b');
}

function drawBambooGrove(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const stalks = 2 + (seed % 2);
  for (let i = 0; i < stalks; i++) {
    const sx = bx + i * 7 - 3;
    const h = 38 + hashRange(seed, 30 + i, 0, 26);
    const lean = (i % 2 === 0 ? -1 : 1) * 2;
    for (let sy = 0; sy < h; sy += 7) {
      const segOff = Math.round((sy / h) * lean + Math.sin(time * 1.4 + bx * 0.02 + i) * (sy / h) * 1.4);
      const segH = Math.min(6, h - sy);
      px(ctx, sx + segOff, by - sy - segH, 3, segH, '#14532d');
      px(ctx, sx + segOff + 1, by - sy - segH, 1, segH, '#22c55e');
      // Bamboo node ring
      px(ctx, sx + segOff - 1, by - sy - segH, 5, 1, '#052e16');
      if (sy > h * 0.55) {
        const leafDir = (i + sy) % 2 === 0 ? -1 : 1;
        px(ctx, sx + segOff + leafDir * 3, by - sy - 3, 5, 2, '#16a34a');
        px(ctx, sx + segOff + leafDir * 6, by - sy - 2, 3, 1, '#4ade80');
      }
    }
  }
}

function drawMieuThoCongShrine(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Mossy stone pedestal
  px(ctx, bx - 9, by - 5, 18, 5, '#273530');
  px(ctx, bx - 7, by - 14, 14, 9, '#374842');
  px(ctx, bx - 5, by - 12, 10, 5, '#131a18');
  // Tiny carved roof with upturned eaves
  px(ctx, bx - 11, by - 16, 22, 3, '#2f453d');
  px(ctx, bx - 9, by - 19, 18, 3, '#476358');
  px(ctx, bx - 5, by - 21, 10, 2, '#5c7c6f');
  px(ctx, bx - 12, by - 17, 2, 2, '#476358');
  px(ctx, bx + 10, by - 17, 2, 2, '#476358');
  // Moss cap & tiny incense ember inside niche
  px(ctx, bx - 7, by - 20, 6, 2, '#22c55e');
  const glow = Math.floor(time * 5) % 2 === 0 ? '#fbbf24' : '#f59e0b';
  px(ctx, bx - 1, by - 9, 2, 2, glow);
}

function drawMossyBoulder(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const w = 14 + hashRange(seed, 1, 0, 10);
  const h = 8 + hashRange(seed, 2, 0, 6);
  const halfW = Math.floor(w * 0.5);
  px(ctx, bx - halfW, by - h + 2, w, h - 2, '#242f2d');
  px(ctx, bx - halfW + 2, by - h, w - 4, 3, '#384844');
  px(ctx, bx - halfW + 3, by - h, Math.floor(w * 0.55), 2, '#16a34a');
  px(ctx, bx - halfW + 4, by - h - 1, Math.floor(w * 0.35), 1, '#4ade80');
}

function drawBanyanRoots(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const rootH = 42 + hashRange(seed, 4, 0, 28);
  for (let i = -1; i <= 1; i++) {
    const rx = bx + i * 5;
    for (let y = 0; y < rootH; y += 4) {
      const wave = Math.round(Math.sin(y * 0.14 + i + seed) * 2);
      px(ctx, rx + wave, by - y - 4, i === 0 ? 3 : 2, 4, i === 0 ? '#3b281d' : '#2a1c14');
      if (y % 12 === 0) {
        px(ctx, rx + wave, by - y - 4, 1, 2, '#15803d');
      }
    }
  }
}

function drawAct2TanVienDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
  const lastChunk = Math.min(Math.floor((ACT2_WIDTH - 40) / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));

  for (let c = firstChunk; c <= lastChunk; c++) {
    const seed = hash2i(c, 2101);
    const baseX = c * CHUNK_SIZE;

    // Determine surface Y for this chunk (Ravine #1: 2260..2490 @ 258, Ravine #2: 3550..3810 @ 260)
    const propX = baseX + hashRange(seed, 1, 18, CHUNK_SIZE - 18);
    const inRavine1 = propX >= 2265 && propX <= 2485;
    const inRavine2 = propX >= 3555 && propX <= 3805;
    const floorY = inRavine1 ? GROUND_Y + 34 : inRavine2 ? GROUND_Y + 36 : GROUND_Y;

    if (floorY >= viewT - 70 && floorY <= viewB + 70) {
      // Mountain ferns across every section
      const fernX = baseX + hashRange(seed, 2, 12, CHUNK_SIZE - 12);
      const fernY =
        fernX >= 2265 && fernX <= 2485
          ? GROUND_Y + 34
          : fernX >= 3555 && fernX <= 3805
            ? GROUND_Y + 36
            : GROUND_Y;
      drawMountainFern(ctx, fernX, fernY, seed + 3, time);

      // Section-specific richer props
      if (propX < 4400) {
        // Bìa Rừng (0..2000) & Thung Lũng Suối Rêu (2000..4400)
        if (inRavine1 || inRavine2) {
          drawMossyBoulder(ctx, propX, floorY, seed);
          drawMountainFern(ctx, propX + 16, floorY, seed + 17, time);
        } else {
          const roll = hash01(seed, 4);
          if (roll < 0.28) {
            drawBambooGrove(ctx, propX, floorY, seed, time);
          } else if (roll < 0.54) {
            drawMossyBoulder(ctx, propX, floorY, seed);
          } else if (roll < 0.78) {
            drawBanyanRoots(ctx, propX, floorY, seed);
          } else {
            drawMieuThoCongShrine(ctx, propX, floorY, time);
          }
        }
      } else {
        // Thánh Địa Đền Tản Viên Sanctuary (4400..6800): serene bamboo groves, mini-shrines, mossy boulders
        // Avoid main NPC/shrine focal points (4580, 4720, 5000, 5350, 5560, 5750)
        const nearNpc =
          Math.abs(propX - 5000) < 60 ||
          Math.abs(propX - 5350) < 55 ||
          Math.abs(propX - 5750) < 55;
        if (!nearNpc) {
          const roll = hash01(seed, 5);
          if (roll < 0.42) {
            drawBambooGrove(ctx, propX, floorY, seed, time);
          } else if (roll < 0.72) {
            drawMieuThoCongShrine(ctx, propX, floorY, time);
          } else {
            drawMossyBoulder(ctx, propX, floorY, seed);
          }
        }
      }
    }

    // Drifting golden mountain fireflies (Đom đóm vàng núi thiêng)
    for (let f = 0; f < 2; f++) {
      const fxBase = baseX + hashRange(seed, 40 + f, 10, CHUNK_SIZE - 10);
      const fyBase = GROUND_Y - 18 - hashRange(seed, 50 + f, 0, 58);
      const fx = Math.floor(fxBase + Math.sin(time * 1.3 + seed + f * 2.1) * 9);
      const fy = Math.floor(fyBase + Math.cos(time * 1.7 + seed * 0.3 + f) * 5);
      if (fy >= viewT && fy <= viewB) {
        const blink = Math.sin(time * 4.2 + seed + f * 1.9);
        if (blink > -0.25) {
          px(ctx, fx, fy, 2, 2, blink > 0.4 ? '#fef08a' : '#f59e0b');
        }
      }
    }
  }
}

// ============================================================================
// ACT 2 ZONE 2: CÁNH ĐỒNG & KÊNH TRẦM THỦY (act2_tram_thuy) — EXTRA RICH!
// ============================================================================

/** Dense cluster of withered, drooping rice stalks (Lúa Héo Quắt / Úa Đen). */
function drawWitheredRiceRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
  flooded: boolean,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const stalks = 4 + (seed % 3);

  for (let i = 0; i < stalks; i++) {
    const sx = bx + (i - 2) * 4 + hashRange(seed, 10 + i, -1, 1);
    const h = 11 + hashRange(seed, 20 + i, 0, 6);
    const droopDir = hash01(seed, 30 + i) > 0.45 ? 1 : -1;
    const sway = Math.round(Math.sin(time * 1.8 + bx * 0.03 + i) * 1.0);
    const stemCol = flooded ? '#1c2421' : '#3d3522';
    const midCol = flooded ? '#3f4534' : '#6b5c34';
    const tipCol = i % 2 === 0 ? '#78683a' : '#26231c';

    // Root & lower stalk (stained black if emerging from Hắc Thủy)
    px(ctx, sx, by - Math.floor(h * 0.55), 1, Math.ceil(h * 0.55), stemCol);
    // Bent upper stalk & wilted drooping grain ear
    const bendX = sx + droopDir * 2 + sway;
    const topY = by - h;
    px(ctx, bendX, topY + 2, 1, Math.floor(h * 0.45), midCol);
    // Wilted bent ear hanging down-sideways
    px(ctx, bendX + droopDir, topY + 1, 2, 2, midCol);
    px(ctx, bendX + droopDir * 2, topY + 3, 2, 3, tipCol);
    // Dried curled leaf blade
    px(ctx, sx - droopDir * 2, by - Math.floor(h * 0.45), 3, 1, stemCol);
  }
}

/** Rotted/wilted vegetable & crop mound (Luống Cây Trồng Héo Quắt) on dry dike furrows. */
function drawDeadRottedCropMound(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Dark mud furrow ridge
  px(ctx, bx - 10, by - 3, 20, 3, '#1b1815');
  px(ctx, bx - 8, by - 4, 16, 1, '#2e2922');

  // Collapsed blackened & yellowed dead crop shoots
  for (let i = -1; i <= 1; i++) {
    const cx = bx + i * 6 + hashRange(seed, 5 + i, -1, 1);
    px(ctx, cx, by - 8, 1, 4, '#363223');
    px(ctx, cx - 2, by - 9, 5, 2, '#4d462b');
    px(ctx, cx - 3, by - 7, 2, 2, '#29261d');
    px(ctx, cx + 2, by - 7, 2, 2, '#6e6036');
  }
}

/** Snapped bamboo dike stake (Cọc Tre Gãy Mục). */
function drawSnappedBambooStake(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const h = 13 + hashRange(seed, 1, 0, 10);
  const lean = hashRange(seed, 2, -2, 2);

  for (let y = 0; y < h; y += 4) {
    const ox = Math.round((y / h) * lean);
    const segH = Math.min(4, h - y);
    px(ctx, bx + ox - 1, by - y - segH, 3, segH, y < 5 ? '#1a201d' : '#4a432b');
    px(ctx, bx + ox, by - y - segH, 1, segH, y < 5 ? '#2b332d' : '#736841');
    if (y % 8 === 0) {
      px(ctx, bx + ox - 2, by - y - 1, 5, 1, '#211d15');
    }
  }
  // Jagged splintered top
  px(ctx, bx + lean - 1, by - h - 2, 1, 2, '#736841');
  px(ctx, bx + lean + 1, by - h - 1, 1, 1, '#4a432b');
}

/** Broken wooden irrigation waterwheel (Cọn Nước Gãy). */
function drawBrokenWaterwheel(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const cx = bx;
  const cy = by - 16;
  const r = 14;

  // Leaning wooden A-frame axle support
  px(ctx, cx - 10, by - 17, 2, 17, '#261a14');
  px(ctx, cx + 8, by - 17, 2, 17, '#261a14');
  px(ctx, cx - 2, cy - 1, 4, 3, '#453024');

  // Partial broken circular rim (missing top-right arc!)
  for (let step = 0; step < 16; step++) {
    if (step >= 2 && step <= 5) continue; // Broken gap in wheel rim
    const ang = (step / 16) * Math.PI * 2 + (seed % 3) * 0.2;
    const rx = Math.round(cx + Math.cos(ang) * r);
    const ry = Math.round(cy + Math.sin(ang) * r);
    px(ctx, rx - 1, ry - 1, 3, 3, '#38261c');
    px(ctx, rx, ry, 1, 1, '#5e4232');
    // Spokes every 2 steps
    if (step % 2 === 0) {
      for (let t = 3; t < r; t += 3) {
        const sx = Math.round(cx + Math.cos(ang) * t);
        const sy = Math.round(cy + Math.sin(ang) * t);
        px(ctx, sx, sy, 1, 1, '#473225');
      }
      // Dangling bamboo scoop tube (ống bương)
      if (step % 4 === 0) {
        px(ctx, rx - 1, ry + 1, 2, 4, '#4d462b');
      }
    }
  }
}

/** Half-sunken wooden sampan hull (Thuyền Gỗ Đắm Nửa Chìm) tilted into water/bank. */
function drawSunkenSampanHull(
  ctx: CanvasRenderingContext2D,
  x: number,
  waterY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const wy = Math.floor(waterY);
  const dir = hash01(seed, 1) > 0.5 ? 1 : -1;

  // Protruding diagonal bow/stern rising from Hắc Thủy
  for (let i = 0; i < 18; i++) {
    const hx = bx + i * dir * 2;
    const hy = wy + 3 - Math.floor(i * 0.75);
    const plankH = Math.max(2, 6 - Math.floor(i * 0.2));
    px(ctx, hx - 1, hy, 3, plankH, '#1f1612');
    px(ctx, hx, hy, 2, Math.max(1, plankH - 2), '#3c2a21');
    // Waterlogged algae stain near waterline
    if (i < 6) {
      px(ctx, hx, hy + plankH - 2, 2, 2, '#17302c');
    }
  }
  // Snapped oar sticking out
  px(ctx, bx + dir * 10, wy - 12, 2, 10, '#4f392d');
  px(ctx, bx + dir * 9, wy - 14, 4, 2, '#2d2019');
}

/** Soggy dead reeds & black-stained water grasses (Cỏ Sậy Úng Nước Đen). */
function drawSoggyBlackReeds(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const blades = 4 + (seed % 3);
  for (let i = 0; i < blades; i++) {
    const rx = bx + (i - 2) * 3 + hashRange(seed, 10 + i, -1, 1);
    const h = 9 + hashRange(seed, 20 + i, 0, 7);
    const sway = Math.round(Math.sin(time * 2.3 + bx * 0.04 + i) * 1.4);
    // Black-stained submerged base
    px(ctx, rx, by - Math.floor(h * 0.5), 1, Math.ceil(h * 0.5), '#0d1514');
    // Soggy dark olive-teal upper reed
    px(ctx, rx + sway, by - h, 1, Math.floor(h * 0.5), '#2b3d36');
    if (i % 2 === 0) {
      // Cattail / soggy reed plume
      px(ctx, rx + sway - 1, by - h, 2, 3, '#261e1a');
    }
  }
}

function drawAct2TramThuyDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  if (ACT2_Z2_RIVERBED_Y < viewT - 60 || ACT2_Z2_DRY_GROUND_Y > viewB + 60) return;

  // Dry dike embankment X ranges
  const dryBanks = [
    { minX: 40, maxX: 810 },
    { minX: 1245, maxX: 1345 },
    { minX: 1625, maxX: 1805 },
    { minX: 2680, maxX: 2865 },
    { minX: 3995, maxX: 4275 },
    { minX: 6165, maxX: 6420 },
    { minX: 6725, maxX: 7035 },
    { minX: 7260, maxX: 7630 },
    { minX: 8055, maxX: 8360 },
  ];

  // 1. Dense withered rice stalks, rotted crops, snapped bamboo stakes & broken waterwheels on dry dikes
  for (let b = 0; b < dryBanks.length; b++) {
    const bank = dryBanks[b];
    if (bank.maxX < viewL || bank.minX > viewR) continue;

    // Dense rows of wilted rice stalks along every dry embankment (spaced ~28px)
    const startX = Math.max(bank.minX + 8, Math.floor(viewL / 28) * 28);
    const endX = Math.min(bank.maxX - 8, viewR);
    for (let x = startX; x <= endX; x += 28) {
      const seed = hash2i(x, 3100 + b);
      // Avoid shrine decks / spawn / portal focal spots slightly
      if (Math.abs(x - 250) < 28 || Math.abs(x - 4150) < 35) continue;
      const surfaceY = x >= 4015 && x <= 4275 ? ACT2_Z2_SHRINE2_Y : ACT2_Z2_DRY_GROUND_Y;
      drawWitheredRiceRow(ctx, x, surfaceY, seed, time, false);

      if (hash01(seed, 3) < 0.55 && x + 14 < bank.maxX) {
        drawDeadRottedCropMound(ctx, x + 13, surfaceY, seed + 7);
      }
      if (hash01(seed, 4) < 0.42) {
        drawSnappedBambooStake(ctx, x - 9, surfaceY, seed + 13);
      }
    }

    // Bank-edge soggy black reeds right at the transition to water
    if (bank.minX > 100 && bank.minX >= viewL && bank.minX <= viewR) {
      drawSoggyBlackReeds(ctx, bank.minX + 2, ACT2_Z2_DRY_GROUND_Y, hash2i(bank.minX, 3201), time);
    }
    if (bank.maxX < 8300 && bank.maxX >= viewL && bank.maxX <= viewR) {
      drawSoggyBlackReeds(ctx, bank.maxX - 2, ACT2_Z2_DRY_GROUND_Y, hash2i(bank.maxX, 3202), time);
    }
  }

  // 2. Broken wooden irrigation wheels (Cọn Nước Gãy) at iconic canal & dam banks
  const waterwheelSpots = [
    { x: 785, y: ACT2_Z2_DRY_GROUND_Y },
    { x: 1665, y: ACT2_Z2_DRY_GROUND_Y },
    { x: 2720, y: ACT2_Z2_DRY_GROUND_Y },
    { x: 4035, y: ACT2_Z2_SHRINE2_Y },
    { x: 6260, y: ACT2_Z2_DRY_GROUND_Y },
    { x: 7590, y: ACT2_Z2_DRY_GROUND_Y },
  ];
  for (let i = 0; i < waterwheelSpots.length; i++) {
    const ww = waterwheelSpots[i];
    if (ww.x + 24 < viewL || ww.x - 24 > viewR) continue;
    drawBrokenWaterwheel(ctx, ww.x, ww.y, hash2i(ww.x, 3300));
  }

  // 3. Flooded channels (HAC_THUY_ZONES): emerging withered paddy stalks, soggy black reeds, snapped stakes, & half-sunken sampan hulls!
  for (let z = 0; z < HAC_THUY_ZONES.length; z++) {
    const pool = HAC_THUY_ZONES[z];
    if (pool.x + pool.w < viewL || pool.x > viewR) continue;
    const pStart = Math.max(pool.x + 16, Math.floor(viewL / 38) * 38);
    const pEnd = Math.min(pool.x + pool.w - 16, viewR);

    for (let x = pStart; x <= pEnd; x += 38) {
      const seed = hash2i(x, 3400 + z);
      const roll = hash01(seed, 1);
      if (roll < 0.46) {
        // Emerging soggy black-stained reeds right at waterline
        drawSoggyBlackReeds(ctx, x, ACT2_Z2_WATER_SURFACE_Y + 2, seed, time);
      } else if (roll < 0.82) {
        // Flooded withered rice stalks protruding above waterline
        drawWitheredRiceRow(ctx, x, ACT2_Z2_WATER_SURFACE_Y + 2, seed, time, true);
      } else {
        // Snapped bamboo stake jutting out of Hắc Thủy
        drawSnappedBambooStake(ctx, x, ACT2_Z2_WATER_SURFACE_Y + 5, seed);
      }

      // Half-sunken sampan hulls in wide flooded lagoons & channels
      if (pool.w >= 260 && hash01(seed, 9) > 0.84) {
        drawSunkenSampanHull(ctx, x + 14, ACT2_Z2_WATER_SURFACE_Y, seed + 51);
      }
    }
  }
}

// ============================================================================
// ACT 2 ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG (act2_bach_dang)
// ============================================================================

function drawIronwoodStakeCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  waterY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const wy = Math.floor(waterY);
  const count = 2 + (seed % 2);
  for (let i = 0; i < count; i++) {
    const sx = bx + i * 9 - 4;
    const h = 16 + hashRange(seed, 10 + i, 0, 12);
    const lean = i % 2 === 0 ? 4 : -3;
    for (let step = 0; step < h; step += 2) {
      const ox = Math.round((step / h) * lean);
      const col = step < 6 ? '#0d191a' : '#2d2019';
      px(ctx, sx + ox - 2, wy + 4 - step, 4, 2, col);
      px(ctx, sx + ox - 1, wy + 4 - step, 1, 2, step < 6 ? '#1b3133' : '#4a3529');
    }
    // Sea-corroded iron tip
    px(ctx, sx + lean - 1, wy + 4 - h - 4, 3, 4, '#3e4c52');
    px(ctx, sx + lean, wy + 4 - h - 6, 1, 2, '#647982');
  }
}

function drawBrokenWarshipMast(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const mastH = 34 + hashRange(seed, 1, 0, 14);
  const tilt = hashRange(seed, 2, -3, 3);

  for (let y = 0; y < mastH; y += 3) {
    const ox = Math.round((y / mastH) * tilt);
    px(ctx, bx + ox - 2, by - y - 3, 4, 3, '#241813');
    px(ctx, bx + ox - 1, by - y - 3, 2, 3, '#3f2b22');
  }
  // Crossbar spar
  px(ctx, bx + tilt - 9, by - mastH + 8, 18, 2, '#2d1f18');
  // Tattered crimson-indigo Đại Việt battle pennant fluttering
  const flagY = by - mastH + 10;
  for (let fx = 0; fx < 12; fx += 2) {
    const flutter = Math.round(Math.sin(time * 3.4 + bx * 0.04 + fx * 0.4) * 1.6);
    const len = Math.max(2, 7 - Math.floor(fx * 0.45));
    px(ctx, bx + tilt + 2 + fx, flagY + flutter, 2, len, fx % 4 === 0 ? '#991b1b' : '#7f1d1d');
    if (fx < 6) {
      px(ctx, bx + tilt + 2 + fx, flagY + flutter, 2, 1, '#ca8a04');
    }
  }
}

function drawDragonStoneLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Barnacle & sea-corroded stone column
  px(ctx, bx - 4, by - 4, 8, 4, '#1b2b2c');
  px(ctx, bx - 2, by - 14, 4, 10, '#273f40');
  // Lantern box
  px(ctx, bx - 5, by - 21, 10, 7, '#1e3233');
  const glow = Math.floor(time * 4 + bx) % 2 === 0 ? '#5eead4' : '#2dd4bf';
  px(ctx, bx - 2, by - 19, 4, 4, glow);
  px(ctx, bx - 1, by - 18, 2, 2, '#ccfbf1');
  // Pagoda dragon cap
  px(ctx, bx - 6, by - 23, 12, 2, '#2e4a4b');
  px(ctx, bx - 3, by - 25, 6, 2, '#3d6163');
}

function drawAct2BachDangDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  // 1. Dry piers, mudbanks & mid-tier warship decks
  const dryDecks = [
    { minX: 20, maxX: 355, y: ACT2_Z3_DRY_DECK_Y },
    { minX: 1035, maxX: 1210, y: 186 },
    { minX: 1925, maxX: 2100, y: 182 },
    { minX: 2190, maxX: 2435, y: 180 },
    { minX: 3505, maxX: 3780, y: 176 },
    { minX: 4735, maxX: 4915, y: 184 },
    { minX: 5350, maxX: 5545, y: 184 },
    { minX: 6605, maxX: 6845, y: ACT2_Z3_DRY_DECK_Y },
    { minX: 7080, maxX: 7285, y: ACT2_Z3_DRY_DECK_Y },
  ];
  for (let d = 0; d < dryDecks.length; d++) {
    const dk = dryDecks[d];
    if (dk.maxX < viewL || dk.minX > viewR || dk.y < viewT - 60 || dk.y > viewB + 60) continue;
    const step = 64;
    for (let x = dk.minX + 18; x < dk.maxX - 18; x += step) {
      const seed = hash2i(x, 4100 + d);
      if (Math.abs(x - 250) < 35) continue; // Keep Bến Cọc shrine clear
      if (d === 0 || d >= 7) {
        drawDragonStoneLantern(ctx, x, dk.y, time);
      } else if (x >= 2100 && x <= 4400) {
        drawBrokenWarshipMast(ctx, x, dk.y, seed, time);
      } else {
        drawSoggyBlackReeds(ctx, x, dk.y, seed, time);
      }
    }
  }

  // 2. Swamp waterline (ACT2_Z3_WATER_SURFACE_Y = 206): Bạch Đằng ironwood stake clusters & marsh reeds
  if (ACT2_Z3_SWAMP_FLOOR_Y >= viewT - 60 && ACT2_Z3_WATER_SURFACE_Y <= viewB + 60) {
    const firstChunk = Math.max(3, Math.floor(viewL / CHUNK_SIZE));
    const lastChunk = Math.min(Math.floor(7260 / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));
    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 4200);
      const pxX = c * CHUNK_SIZE + hashRange(seed, 1, 16, CHUNK_SIZE - 16);
      if (pxX < 370 || (pxX > 6600 && pxX < 6855) || pxX > 7070) continue;
      const roll = hash01(seed, 2);
      if (roll < 0.45) {
        drawIronwoodStakeCluster(ctx, pxX, ACT2_Z3_WATER_SURFACE_Y, seed);
      } else if (roll < 0.8) {
        drawSoggyBlackReeds(ctx, pxX, ACT2_Z3_WATER_SURFACE_Y + 3, seed, time);
      } else if (pxX >= 2100 && pxX <= 4400) {
        drawBrokenWarshipMast(ctx, pxX, ACT2_Z3_WATER_SURFACE_Y + 8, seed, time);
      }
    }
  }

  // 3. Thủy Cung Arena flanks (ACT2_Z3_ARENA_FLOOR_Y = 212, X: 7300..8300)
  if (ACT2_Z3_ARENA_FLOOR_Y >= viewT - 50 && ACT2_Z3_ARENA_FLOOR_Y <= viewB + 50 && viewR > 7300) {
    const arenaLanterns = [7345, 7660, 7960, 8265];
    for (let i = 0; i < arenaLanterns.length; i++) {
      const lx = arenaLanterns[i];
      if (lx < viewL || lx > viewR) continue;
      drawDragonStoneLantern(ctx, lx, ACT2_Z3_ARENA_FLOOR_Y, time);
    }
  }
}

// ============================================================================
// ACT 2 SECRET: THẠCH CẦM ĐỘNG (act2_thach_cam_dong)
// ============================================================================

function drawJadeCrystalCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const shards = 3 + (seed % 2);
  const shimmer = Math.sin(time * 2.6 + bx * 0.05) > 0.3;

  for (let i = 0; i < shards; i++) {
    const sx = bx + (i - 1) * 5;
    const h = 10 + hashRange(seed, 10 + i, 0, 12);
    const w = 4 + (i === 1 ? 2 : 0);
    px(ctx, sx - Math.floor(w * 0.5), by - h + 3, w, h - 3, '#0f766e');
    px(ctx, sx - Math.floor(w * 0.5) + 1, by - h + 1, Math.max(1, w - 2), h - 2, '#14b8a6');
    px(ctx, sx, by - h, 1, h - 4, shimmer ? '#ccfbf1' : '#5eead4');
  }
}

function drawLithophoneSlabs(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Carved basalt pedestal rack
  px(ctx, bx - 12, by - 4, 24, 4, '#182026');
  px(ctx, bx - 10, by - 6, 20, 2, '#273540');

  const pulse = Math.floor(time * 2.4 + bx * 0.02) % 4;
  // 4 graduated ancient basalt phiến đàn đá slabs with harmonic runes
  for (let i = 0; i < 4; i++) {
    const sx = bx - 9 + i * 5;
    const h = 11 + i * 3 + (seed % 2);
    px(ctx, sx, by - 6 - h, 4, h, '#1e293b');
    px(ctx, sx + 1, by - 6 - h + 1, 2, h - 2, '#334155');
    // Harmonic rune glow on slab
    const runeCol = pulse === i ? '#99f6e4' : '#2dd4bf';
    px(ctx, sx + 1, by - 6 - Math.floor(h * 0.55), 2, 2, runeCol);
  }
}

function drawStalagmite(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const h = 14 + hashRange(seed, 1, 0, 14);
  px(ctx, bx - 5, by - Math.floor(h * 0.4), 10, Math.floor(h * 0.4), '#172026');
  px(ctx, bx - 3, by - Math.floor(h * 0.8), 6, Math.floor(h * 0.5), '#24313a');
  px(ctx, bx - 1, by - h, 2, Math.floor(h * 0.3), '#354854');
}

function drawAct2ThachCamDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  if (THACH_CAM_FLOOR_Y >= viewT - 60 && THACH_CAM_FLOOR_Y <= viewB + 60) {
    const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
    const lastChunk = Math.min(Math.floor((THACH_CAM_WIDTH - 40) / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));

    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 5100);
      const pxX = c * CHUNK_SIZE + hashRange(seed, 1, 20, CHUNK_SIZE - 20);
      if (Math.abs(pxX - 120) < 35 || Math.abs(pxX - 2420) < 35) continue;

      const roll = hash01(seed, 2);
      if (roll < 0.42) {
        drawJadeCrystalCluster(ctx, pxX, THACH_CAM_FLOOR_Y, seed, time);
      } else if (roll < 0.72) {
        drawLithophoneSlabs(ctx, pxX, THACH_CAM_FLOOR_Y, seed, time);
      } else {
        drawStalagmite(ctx, pxX, THACH_CAM_FLOOR_Y, seed);
      }
    }
  }

  // Stepped acoustic ledges
  const ledges = [
    { x: 430, y: 174 },
    { x: 710, y: 134 },
    { x: 1025, y: 164 },
    { x: 1320, y: 126 },
    { x: 1645, y: 166 },
    { x: 2070, y: 158 },
    { x: 2710, y: 158 },
  ];
  for (let i = 0; i < ledges.length; i++) {
    const l = ledges[i];
    if (l.x < viewL || l.x > viewR || l.y < viewT - 40 || l.y > viewB + 40) continue;
    drawJadeCrystalCluster(ctx, l.x, l.y, hash2i(l.x, 5200), time);
  }
}

// ============================================================================
// ACT 2 ZONE 4: RỪNG THIÊNG CHÁY RỤI (act2_rung_thieng)
// ============================================================================

function drawCharredStumpOrBranch(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const isStump = hash01(seed, 1) > 0.4;
  const emberCol = Math.floor(time * 5 + seed) % 2 === 0 ? '#ea580c' : '#f97316';

  if (isStump) {
    const h = 14 + hashRange(seed, 2, 0, 10);
    px(ctx, bx - 6, by - h, 12, h, '#140f10');
    px(ctx, bx - 4, by - h + 2, 4, h - 2, '#241b1c');
    // Jagged burnt crown
    px(ctx, bx - 7, by - h - 3, 3, 3, '#140f10');
    px(ctx, bx + 2, by - h - 4, 4, 4, '#140f10');
    // Glowing ember fissure inside charred trunk
    px(ctx, bx - 1, by - Math.floor(h * 0.6), 2, 4, emberCol);
    px(ctx, bx, by - Math.floor(h * 0.55), 1, 2, '#fde047');
  } else {
    // Fallen scorched branch
    px(ctx, bx - 12, by - 4, 24, 4, '#171112');
    px(ctx, bx - 10, by - 5, 16, 2, '#291e1f');
    px(ctx, bx + 4, by - 8, 5, 3, '#171112');
    px(ctx, bx - 3, by - 4, 4, 1, emberCol);
  }
}

function drawSmolderingEmberMound(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  px(ctx, bx - 9, by - 3, 18, 3, '#1c1917');
  px(ctx, bx - 6, by - 5, 12, 2, '#292524');
  const flick = Math.floor(time * 7 + seed) % 3;
  px(ctx, bx - 4, by - 4, 8, 2, '#c2410c');
  px(ctx, bx - 2 + (flick - 1), by - 5, 4, 2, '#fb923c');
  const rise = Math.floor((time * 14 + seed) % 16);
  px(ctx, bx + (seed % 5) - 2, by - 6 - rise, 1, 1, '#fef08a');
}

function drawBurntTempleEaves(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Tilted charred beam & broken clay tiles
  px(ctx, bx - 14, by - 6, 28, 3, '#1a1110');
  px(ctx, bx - 12, by - 9, 20, 3, '#2d1c19');
  px(ctx, bx - 15, by - 8, 4, 2, '#452822');
  px(ctx, bx + 6, by - 11, 5, 2, '#3b221e');
}

function drawBlackenedBrambles(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  for (let i = 0; i < 3; i++) {
    const vx = bx + (i - 1) * 7;
    const vh = 8 + hashRange(seed, 10 + i, 0, 6);
    px(ctx, vx, by - vh, 2, vh, '#171113');
    px(ctx, vx - 2, by - Math.floor(vh * 0.6), 5, 1, '#2b2023');
    px(ctx, vx + 1, by - vh - 1, 2, 1, '#3d2c31');
  }
}

function drawAct2RungThiengDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  // 1. Middle Tier (ACT2_Z4_FLOOR_Y = 236)
  if (ACT2_Z4_FLOOR_Y >= viewT - 60 && ACT2_Z4_FLOOR_Y <= viewB + 60) {
    const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
    const lastChunk = Math.min(Math.floor((ACT2_Z4_WIDTH - 40) / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));
    for (let c = firstChunk; c <= lastChunk; c++) {
      const seed = hash2i(c, 6100);
      const pxX = c * CHUNK_SIZE + hashRange(seed, 1, 18, CHUNK_SIZE - 18);
      // Skip open shaft drops into Lower Root Caverns
      if (
        (pxX >= 1110 && pxX <= 1215) ||
        (pxX >= 1810 && pxX <= 1915) ||
        (pxX >= 3010 && pxX <= 3090) ||
        (pxX >= 3630 && pxX <= 3730) ||
        (pxX >= 5390 && pxX <= 5495) ||
        (pxX >= 6330 && pxX <= 6435)
      ) {
        continue;
      }

      if (inZones(pxX, ACT2_Z4_ASH_BEDS, 4)) {
        drawSmolderingEmberMound(ctx, pxX, ACT2_Z4_FLOOR_Y, seed, time);
        continue;
      }

      const roll = hash01(seed, 2);
      if (pxX >= 2000 && pxX <= 3700 && roll < 0.35) {
        drawBurntTempleEaves(ctx, pxX, ACT2_Z4_FLOOR_Y);
      } else if (roll < 0.45) {
        drawCharredStumpOrBranch(ctx, pxX, ACT2_Z4_FLOOR_Y, seed, time);
      } else if (roll < 0.72) {
        drawSmolderingEmberMound(ctx, pxX, ACT2_Z4_FLOOR_Y, seed, time);
      } else {
        drawBlackenedBrambles(ctx, pxX, ACT2_Z4_FLOOR_Y, seed);
      }
    }
  }

  // 2. Lower Tier Root Caverns (ACT2_Z4_LOWER_FLOOR_Y = 320)
  if (ACT2_Z4_LOWER_FLOOR_Y >= viewT - 60 && ACT2_Z4_LOWER_FLOOR_Y <= viewB + 60) {
    const caverns = [
      { minX: 1100, maxX: 1920 },
      { minX: 3030, maxX: 3740 },
      { minX: 5380, maxX: 6440 },
    ];
    for (let v = 0; v < caverns.length; v++) {
      const cav = caverns[v];
      if (cav.maxX < viewL || cav.minX > viewR) continue;
      for (let x = cav.minX + 35; x < cav.maxX - 35; x += 95) {
        if (x < viewL || x > viewR) continue;
        const seed = hash2i(x, 6200 + v);
        if (inZones(x, ACT2_Z4_ASH_BEDS, 4)) {
          drawSmolderingEmberMound(ctx, x, ACT2_Z4_LOWER_FLOOR_Y, seed, time);
        } else if (hash01(seed, 1) < 0.55) {
          drawBlackenedBrambles(ctx, x, ACT2_Z4_LOWER_FLOOR_Y, seed);
        } else {
          drawCharredStumpOrBranch(ctx, x, ACT2_Z4_LOWER_FLOOR_Y, seed, time);
        }
      }
    }
  }
}

// ============================================================================
// ACT 2 SECRET: MỘ CỔ TƯỚNG QUÂN (act2_mo_co)
// ============================================================================

function drawTuongQuanVoStatue(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Stone plinth
  px(ctx, bx - 7, by - 4, 14, 4, '#292220');
  // Armored torso & cloak
  px(ctx, bx - 5, by - 18, 10, 14, '#3d3431');
  px(ctx, bx - 4, by - 17, 4, 12, '#544843');
  // Helmeted warrior head
  px(ctx, bx - 3, by - 24, 6, 6, '#4a3f3a');
  px(ctx, bx - 4, by - 25, 8, 2, '#63554f');
  // Vertical stone halberd/spear held at side
  const side = hash01(seed, 1) > 0.5 ? 6 : -7;
  px(ctx, bx + side, by - 28, 1, 24, '#594c46');
  px(ctx, bx + side - 1, by - 31, 3, 4, '#73645d');
}

function drawFuneralBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Leaning bronze/ironwood pole
  px(ctx, bx - 1, by - 34, 2, 34, '#3a241b');
  px(ctx, bx - 4, by - 34, 10, 2, '#78472a');

  // Tattered white-gold funeral banner swaying in cold wind
  for (let y = 0; y < 22; y += 2) {
    const sway = Math.round(Math.sin(time * 2.5 + bx * 0.04 + y * 0.18) * (y * 0.14));
    const w = y > 16 ? 3 : 6;
    px(ctx, bx + 2 + sway, by - 32 + y, w, 2, y % 4 === 0 ? '#d6cfc2' : '#9c9384');
    // Gold border trim
    px(ctx, bx + 2 + sway, by - 32 + y, 1, 2, '#b45309');
    if (y === 8 || y === 10) {
      px(ctx, bx + 4 + sway, by - 32 + y, 2, 2, '#854d0e');
    }
  }
  if ((seed & 1) === 0) {
    px(ctx, bx - 3, by - 3, 6, 3, '#2b201c');
  }
}

function drawBronzeIncenseUrn(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Tripod legs & rounded bronze belly
  px(ctx, bx - 5, by - 4, 2, 4, '#4a2f1d');
  px(ctx, bx + 3, by - 4, 2, 4, '#4a2f1d');
  px(ctx, bx - 6, by - 11, 12, 7, '#6b4226');
  px(ctx, bx - 4, by - 10, 5, 5, '#925b34');
  px(ctx, bx - 7, by - 13, 14, 2, '#b47440');
  // Faint glowing incense ember & rising cold smoke wisp
  px(ctx, bx - 2, by - 14, 4, 1, '#ea580c');
  const wispY = by - 16 - (Math.floor(time * 8 + seed) % 10);
  const wispX = bx + Math.round(Math.sin(time * 2.2 + seed) * 2);
  px(ctx, wispX, wispY, 1, 2, '#a8a29e');
}

function drawAct2MoCoDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 80;
  const viewB = cameraY + viewH + 80;

  if (MO_CO_FLOOR_Y < viewT - 60 || MO_CO_FLOOR_Y > viewB + 60) return;

  const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
  const lastChunk = Math.min(Math.floor((MO_CO_WIDTH - 40) / CHUNK_SIZE), Math.floor(viewR / CHUNK_SIZE));

  for (let c = firstChunk; c <= lastChunk; c++) {
    const seed = hash2i(c, 7100);
    const pxX = c * CHUNK_SIZE + hashRange(seed, 1, 20, CHUNK_SIZE - 20);
    // Keep return stair (115), Khắc Minh remains (2250), and shrine (2920) clear
    if (Math.abs(pxX - 115) < 42 || Math.abs(pxX - 2250) < 45 || Math.abs(pxX - 2920) < 35) {
      continue;
    }

    const roll = hash01(seed, 2);
    if (roll < 0.28) {
      drawTuongQuanVoStatue(ctx, pxX, MO_CO_FLOOR_Y, seed);
    } else if (roll < 0.56) {
      drawCrackedStele(
        ctx,
        pxX,
        MO_CO_FLOOR_Y,
        seed,
        '#3f3a36',
        '#1f1816',
        '#382c28',
        '#57453f',
        '#b45309',
      );
    } else if (roll < 0.8) {
      drawFuneralBanner(ctx, pxX, MO_CO_FLOOR_Y, seed, time);
    } else {
      drawBronzeIncenseUrn(ctx, pxX, MO_CO_FLOOR_Y, seed, time);
    }
  }
}

// ============================================================================
// ACT 2 ZONE 5: ĐỈNH ĐỀN TẢN VIÊN (act2_dinh_tan_vien)
// ============================================================================

const ACT2_Z5_WIDTH = 12600;

/**
 * Exact elevation curve for Zone 5 (Đỉnh Đền Tản Viên).
 * - x <= 560: ground y = 480
 * - x = 560..11340: continuous upward slope from y = 480 down to y = 120
 * - x >= 11340: summit y = 120
 */
export function getAct2Z5BaseY(x: number): number {
  if (x <= 560) return 480;
  if (x >= 11340) return 120;
  return 480 - ((x - 560) / 10780) * 360;
}

type TuLinhKind = 'long' | 'ly' | 'quy' | 'phuong';

interface Zone5SpriteCache {
  tuLinh: Record<TuLinhKind, HTMLCanvasElement>;
  fallenWarrior: HTMLCanvasElement;
  fallenDaoist: HTMLCanvasElement;
  biaKyUc: HTMLCanvasElement;
  anTrieuHoi: HTMLCanvasElement;
  congTatArch: HTMLCanvasElement;
  act3Gate: HTMLCanvasElement;
}

let z5SpriteCache: Zone5SpriteCache | null = null;

function createOffscreenStamp(
  w: number,
  h: number,
  paint: (ctx: CanvasRenderingContext2D) => void,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const sctx = canvas.getContext('2d');
  if (sctx) {
    sctx.imageSmoothingEnabled = false;
    paint(sctx);
  }
  return canvas;
}

function getZone5SpriteCache(): Zone5SpriteCache | null {
  if (typeof document === 'undefined') return null;
  if (z5SpriteCache) return z5SpriteCache;

  const stoneDark = '#1d182b';
  const stoneMid = '#322b47';
  const stoneLight = '#4c436b';
  const stoneRim = '#685d8f';

  // 1. Tứ Linh: LONG (Coiled Stone Dragon Pillar, 32x42)
  const longStamp = createOffscreenStamp(32, 42, (s) => {
    // Stepped stone plinth
    px(s, 4, 36, 24, 6, stoneDark);
    px(s, 6, 34, 20, 2, stoneMid);
    px(s, 6, 34, 8, 1, stoneLight);
    // Pillar + coiled dragon body
    px(s, 11, 14, 10, 20, stoneDark);
    px(s, 12, 14, 4, 20, stoneMid);
    px(s, 8, 25, 16, 5, stoneMid);
    px(s, 9, 25, 10, 2, stoneLight);
    px(s, 7, 17, 15, 5, stoneMid);
    px(s, 8, 17, 9, 2, stoneLight);
    // Dragon head, snout, antlers & dorsal ridge
    px(s, 9, 7, 13, 8, stoneMid);
    px(s, 7, 9, 5, 5, stoneLight); // snout
    px(s, 13, 3, 2, 4, stoneRim); // horn
    px(s, 17, 4, 2, 3, stoneLight);
    px(s, 10, 10, 2, 1, '#a855f7'); // weathered eye socket
    // Deep diagonal fracture line across torso
    px(s, 12, 18, 2, 3, '#0b0612');
    px(s, 14, 21, 2, 3, '#0b0612');
    px(s, 16, 24, 2, 4, '#0b0612');
  });

  // 2. Tứ Linh: LY (Seated Qilin / Kỳ Lân Guardian, 32x42)
  const lyStamp = createOffscreenStamp(32, 42, (s) => {
    px(s, 4, 36, 24, 6, stoneDark);
    px(s, 6, 34, 20, 2, stoneMid);
    // Haunches & seated chest
    px(s, 8, 22, 16, 12, stoneDark);
    px(s, 9, 20, 12, 14, stoneMid);
    px(s, 9, 20, 4, 12, stoneLight);
    // Flaming stone mane & head + single swept horn
    px(s, 10, 10, 12, 10, stoneMid);
    px(s, 8, 12, 4, 6, stoneLight);
    px(s, 15, 4, 3, 6, stoneRim);
    px(s, 18, 6, 3, 4, stoneLight);
    px(s, 11, 13, 2, 1, '#a855f7');
    // Chest fracture
    px(s, 13, 21, 2, 3, '#0b0612');
    px(s, 12, 24, 2, 4, '#0b0612');
    px(s, 14, 28, 2, 3, '#0b0612');
  });

  // 3. Tứ Linh: QUY (Sacred Tortoise Monument, 32x42)
  const quyStamp = createOffscreenStamp(32, 42, (s) => {
    px(s, 3, 36, 26, 6, stoneDark);
    px(s, 5, 34, 22, 2, stoneMid);
    // Heavy legs & domed hexagonal carapace
    px(s, 6, 29, 4, 5, stoneDark);
    px(s, 21, 29, 4, 5, stoneDark);
    px(s, 6, 20, 20, 10, stoneDark);
    px(s, 8, 17, 16, 11, stoneMid);
    px(s, 10, 15, 12, 4, stoneLight);
    // Carapace segments
    px(s, 11, 19, 4, 3, stoneRim);
    px(s, 17, 19, 4, 3, stoneRim);
    // Extended stone tortoise head
    px(s, 2, 19, 6, 5, stoneMid);
    px(s, 2, 19, 4, 2, stoneLight);
    px(s, 3, 21, 1, 1, '#a855f7');
    // Cracked shell fissure
    px(s, 14, 16, 2, 3, '#0b0612');
    px(s, 15, 19, 2, 4, '#0b0612');
    px(s, 14, 23, 2, 4, '#0b0612');
  });

  // 4. Tứ Linh: PHƯỢNG (Perched Stone Phoenix, 32x42)
  const phuongStamp = createOffscreenStamp(32, 42, (s) => {
    // Lotus pedestal
    px(s, 5, 36, 22, 6, stoneDark);
    px(s, 7, 32, 18, 4, stoneMid);
    px(s, 9, 30, 14, 2, stoneLight);
    // Perched body & folded flared wings
    px(s, 11, 16, 10, 14, stoneMid);
    px(s, 8, 18, 4, 11, stoneDark);
    px(s, 20, 15, 5, 14, stoneDark);
    px(s, 21, 13, 4, 10, stoneLight);
    // Swept phoenix head & crest plumes
    px(s, 11, 9, 7, 7, stoneMid);
    px(s, 8, 11, 4, 3, stoneLight); // beak
    px(s, 15, 4, 5, 5, stoneRim); // crest plumes
    px(s, 18, 6, 4, 3, stoneLight);
    px(s, 12, 11, 1, 1, '#a855f7');
    // Wing/chest crack
    px(s, 15, 17, 2, 3, '#0b0612');
    px(s, 16, 20, 2, 4, '#0b0612');
    px(s, 17, 24, 2, 4, '#0b0612');
  });

  // Fallen Đại Việt Warrior (24x24)
  const fallenWarrior = createOffscreenStamp(24, 24, (s) => {
    // Slumped/kneeling torso in dark lamellar armor
    px(s, 5, 18, 13, 6, '#1a1826');
    px(s, 7, 12, 9, 8, '#2b283d');
    px(s, 8, 13, 4, 6, '#433f5e');
    // Tilted conical/iron helm (nón sắt)
    px(s, 8, 7, 8, 5, '#322f45');
    px(s, 6, 10, 12, 2, '#524e70');
    px(s, 11, 5, 2, 2, '#6b668f');
    // Planted broken spear beside knee
    px(s, 18, 6, 1, 18, '#3d281f');
    px(s, 17, 4, 3, 3, '#64748b');
    // Outstretched gauntleted hand holding talisman
    px(s, 4, 15, 4, 3, '#3b3752');
  });

  // Fallen Daoist (Đạo Sĩ, 24x24)
  const fallenDaoist = createOffscreenStamp(24, 24, (s) => {
    // Bowed collapsed indigo-violet ritual robe
    px(s, 4, 18, 15, 6, '#171124');
    px(s, 6, 13, 10, 7, '#271e3d');
    px(s, 7, 14, 5, 5, '#3b2e59');
    // Bowed head & topknot hairpin
    px(s, 11, 9, 6, 5, '#2b233d');
    px(s, 14, 6, 3, 3, '#1e192b');
    px(s, 13, 7, 5, 1, '#b45309'); // hairpin
    // Dropped wooden sword / censer at knee
    px(s, 16, 21, 6, 2, '#4a3222');
    // Extended sleeve clutching talisman
    px(s, 3, 15, 4, 3, '#33284d');
  });

  // Bia Đá Ký Ức Stele (30x46)
  const biaKyUc = createOffscreenStamp(30, 46, (s) => {
    // Carved Tortoise plinth (Quy Phu)
    px(s, 2, 40, 26, 6, '#1c1829');
    px(s, 4, 36, 22, 5, '#2f2945');
    px(s, 7, 34, 16, 3, '#483f69');
    // Stele body & dragon-carved curved crown
    px(s, 6, 10, 18, 25, '#262138');
    px(s, 8, 11, 14, 23, '#393254');
    px(s, 8, 11, 2, 23, '#584e80');
    px(s, 8, 5, 14, 6, '#393254');
    px(s, 10, 3, 10, 3, '#584e80');
    px(s, 13, 1, 4, 2, '#7c6fb0');
    // Twin relief side pillars
    px(s, 5, 9, 2, 26, '#1c1829');
    px(s, 23, 9, 2, 26, '#1c1829');
  });

  // Ấn Triệu Hồi Altar Stones (38x24)
  const anTrieuHoi = createOffscreenStamp(38, 24, (s) => {
    // Stepped stone ritual dais
    px(s, 2, 18, 34, 6, '#211c30');
    px(s, 5, 14, 28, 4, '#362f4f');
    px(s, 9, 10, 20, 4, '#4c436e');
    // 3 small rune tablets resting on altar
    px(s, 10, 4, 4, 6, '#3c3457');
    px(s, 17, 2, 4, 8, '#534978');
    px(s, 24, 5, 4, 5, '#3c3457');
  });

  // Cổng Tắt Shortcut Gate Arch (46x64)
  const congTatArch = createOffscreenStamp(46, 64, (s) => {
    // Twin stone pillars
    px(s, 4, 18, 9, 46, '#1d182b');
    px(s, 5, 18, 3, 46, '#372e4f');
    px(s, 33, 18, 9, 46, '#1d182b');
    px(s, 34, 18, 3, 46, '#372e4f');
    // Arch lintel & upturned Đại Việt eaves
    px(s, 2, 12, 42, 7, '#28213b');
    px(s, 0, 10, 46, 3, '#483d69');
    px(s, 7, 5, 32, 6, '#32294a');
    px(s, 13, 2, 20, 4, '#4f4373');
    // Upturned dragon tips
    px(s, 0, 7, 4, 3, '#63558f');
    px(s, 42, 7, 4, 3, '#63558f');
  });

  // Act III Descending Stone Gate (58x76)
  const act3Gate = createOffscreenStamp(58, 76, (s) => {
    // Outer imposing gothic-Vietnamese pillars
    px(s, 4, 22, 11, 54, '#1b1426');
    px(s, 6, 22, 4, 54, '#3b2b4d');
    px(s, 43, 22, 11, 54, '#1b1426');
    px(s, 45, 22, 4, 54, '#3b2b4d');
    // Tiered upturned pagoda roof lintel
    px(s, 0, 15, 58, 8, '#261a33');
    px(s, 2, 12, 54, 4, '#52345e');
    px(s, 9, 6, 40, 7, '#342245');
    px(s, 17, 2, 24, 5, '#613c6b');
    px(s, 27, 0, 4, 3, '#d97706'); // gilded apex finial
    px(s, 0, 9, 5, 4, '#854d0e'); // bronze-gold upturned eaves
    px(s, 53, 9, 5, 4, '#854d0e');
    // Carved descending threshold stairs at base
    px(s, 14, 70, 30, 6, '#261e36');
    px(s, 16, 66, 26, 4, '#3a2d52');
    px(s, 18, 62, 22, 4, '#4d3c6b');
  });

  z5SpriteCache = {
    tuLinh: {
      long: longStamp,
      ly: lyStamp,
      quy: quyStamp,
      phuong: phuongStamp,
    },
    fallenWarrior,
    fallenDaoist,
    biaKyUc,
    anTrieuHoi,
    congTatArch,
    act3Gate,
  };
  return z5SpriteCache;
}

const Z5_TU_LINH_SPOTS: ReadonlyArray<{ x: number; kind: TuLinhKind; summit?: boolean }> = [
  { x: 760, kind: 'long' },
  { x: 1980, kind: 'ly' },
  { x: 3420, kind: 'quy' },
  { x: 4960, kind: 'phuong' },
  { x: 6220, kind: 'long' },
  { x: 8160, kind: 'quy' },
  { x: 9960, kind: 'ly' },
  { x: 10840, kind: 'phuong' },
  // Flanking Thượng Điện summit arena (y = 120)
  { x: 11400, kind: 'long', summit: true },
  { x: 11600, kind: 'ly', summit: true },
  { x: 12140, kind: 'quy', summit: true },
  { x: 12320, kind: 'phuong', summit: true },
];

const Z5_FISSURE_SPOTS = [
  920, 1580, 2340, 3120, 3960, 4780, 5620, 6420, 7180, 7940, 8680, 9480, 10120, 10880, 11480, 12220,
] as const;

function drawTuLinhStatueWithOoze(
  ctx: CanvasRenderingContext2D,
  cache: Zone5SpriteCache,
  x: number,
  baseY: number,
  kind: TuLinhKind,
  time: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const stamp = cache.tuLinh[kind];
  ctx.drawImage(stamp, bx - 16, by - 42);

  // Animated black Hắc Huyết resin oozing down fractures (zero ctx.arc)
  const oozePhase = (time * 0.7 + (seed % 7) * 0.4) % 1;
  px(ctx, bx - 3, by - 24, 2, 5, '#09030c');
  px(ctx, bx - 2, by - 22, 1, 6, '#581c87');
  px(ctx, bx - 1, by - 19, 2, 6, '#881337');
  const dripY = by - 14 + Math.floor(oozePhase * 10);
  px(ctx, bx - 1, dripY, 2, 3, '#1a061c');
  px(ctx, bx - 1, dripY + 1, 1, 1, '#be123c');
  // Small dark resin pool at plinth base
  px(ctx, bx - 5, by - 2, 8, 2, '#110414');
  px(ctx, bx - 3, by - 2, 4, 1, '#7f1d1d');
}

function drawFallenCorpseWithTalisman(
  ctx: CanvasRenderingContext2D,
  cache: Zone5SpriteCache,
  x: number,
  baseY: number,
  isDaoist: boolean,
  time: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const stamp = isDaoist ? cache.fallenDaoist : cache.fallenWarrior;
  ctx.drawImage(stamp, bx - 12, by - 24);

  // Charred paper talisman clutched in hand, twitching in mountain gale
  const flutter = Math.round(Math.sin(time * 7.5 + seed) * 1.3);
  const tx = bx - 9;
  const ty = by - 9;
  px(ctx, tx, ty, 3, 5, '#b45309');
  px(ctx, tx - 1 + flutter, ty + 4, 3, 3, '#78350f');
  px(ctx, tx + 1, ty + 1, 1, 2, '#dc2626'); // vermilion seal stroke
  if ((Math.floor(time * 5 + seed) & 3) === 0) {
    // Smoldering ember speck at charred edge
    px(ctx, tx - 1 + flutter, ty + 6, 1, 1, '#fbbf24');
  }
}

function drawGaleWarBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const h = 38 + (seed % 9);

  // Leaning ironwood pole braced into mountain stone
  px(ctx, bx - 3, by - 3, 6, 3, '#1f182b');
  for (let y = 0; y < h; y += 4) {
    const bend = -Math.floor((y / h) * 3);
    px(ctx, bx + bend - 1, by - y - 4, 2, 4, '#2d1c1e');
    px(ctx, bx + bend, by - y - 4, 1, 4, '#4f2f31');
  }
  const topX = bx - 3;
  const topY = by - h;
  px(ctx, topX - 1, topY - 4, 3, 4, '#9ca3af'); // spear finial
  px(ctx, topX - 8, topY + 2, 10, 2, '#6b4226'); // cross-arm

  // Tattered crimson-violet cloth whipping violently backward (leftward) in gale
  const len = 18 + (seed % 5);
  for (let i = 0; i < len; i += 2) {
    const wave = Math.round(
      Math.sin(time * 10.5 - i * 0.55 + seed) * (1.2 + i * 0.14) +
        Math.sin(time * 17.0 - i * 0.9) * 0.8,
    );
    const pxX = topX - 2 - i;
    const pxY = topY + 4 + wave + Math.floor(i * 0.12);
    const stripH = i > len - 6 ? 2 : i > len - 10 ? 4 : 6;
    const col = i % 4 === 0 ? '#6b21a8' : '#881337';
    px(ctx, pxX, pxY, 2, stripH, col);
    if (i < 10) {
      px(ctx, pxX, pxY, 2, 1, '#ca8a04'); // gold border trim
    }
  }
  // Trailing secondary ritual streamer (cờ phướn rách)
  for (let i = 0; i < 12; i += 2) {
    const wave = Math.round(Math.sin(time * 12.2 - i * 0.65 + seed * 2) * (1 + i * 0.16));
    px(ctx, topX - 2 - i, topY + 12 + wave, 2, 2, i % 4 === 0 ? '#a855f7' : '#be123c');
  }
}

function drawRockFissureBlackLightning(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const pulse = Math.sin(time * 4.5 + seed * 1.3);

  // Jagged obsidian-violet fissure in stone
  px(ctx, bx - 9, by - 2, 18, 3, '#0b0514');
  px(ctx, bx - 7, by - 1, 14, 2, pulse > 0 ? '#7e22ce' : '#581c87');
  px(ctx, bx - 4, by - 1, 8, 1, pulse > 0.35 ? '#e9d5ff' : '#a855f7');

  // Periodic crisp pixel black-lightning sparks (ZERO ctx.arc!)
  const burstCycle = ((time * 1.45 + (seed % 11) * 0.37) % 1 + 1) % 1;
  if (burstCycle < 0.36) {
    const sparkH = 12 + Math.floor((burstCycle / 0.36) * 14);
    let sx = bx;
    for (let sy = 2; sy < sparkH; sy += 3) {
      sx += ((Math.floor(time * 18) + sy + seed) % 3) - 1;
      // Black lightning core with electric violet pixel rim
      px(ctx, sx - 1, by - sy - 3, 3, 3, '#c084fc');
      px(ctx, sx, by - sy - 3, 1, 3, '#090312');
    }
    // Crisp detached pixel sparks
    px(ctx, sx - 3, by - sparkH - 2, 2, 1, '#f3e8ff');
    px(ctx, sx + 2, by - sparkH + 2, 1, 2, '#d8b4fe');
  }
}

function drawZone5CongTatGate(
  ctx: CanvasRenderingContext2D,
  cache: Zone5SpriteCache,
  x: number,
  baseY: number,
  unlocked: boolean,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  ctx.drawImage(cache.congTatArch, bx - 23, by - 64);

  if (unlocked) {
    const shimmer = 0.72 + Math.sin(time * 4.2 + x * 0.01) * 0.28;
    const jadeCol = shimmer > 0.8 ? '#99f6e4' : '#2dd4bf';
    const goldCol = shimmer > 0.85 ? '#fef08a' : '#fbbf24';
    // Glowing jade-gold runes on pillars & keystone
    px(ctx, bx - 2, by - 56, 4, 4, goldCol);
    px(ctx, bx - 1, by - 55, 2, 2, '#ffffff');
    for (let ry = 24; ry <= 48; ry += 6) {
      px(ctx, bx - 16, by - ry, 2, 3, jadeCol);
      px(ctx, bx + 14, by - ry, 2, 3, jadeCol);
    }
    // Jade-gold open doorway threshold shimmer + rising motes
    px(ctx, bx - 10, by - 46, 20, 46, 'rgba(45, 212, 191, 0.16)');
    px(ctx, bx - 6, by - 42, 12, 42, 'rgba(251, 191, 36, 0.12)');
    for (let m = 0; m < 4; m++) {
      const my = by - 6 - Math.floor(((time * 18 + m * 11) % 38));
      const mx = bx - 6 + m * 4;
      px(ctx, mx, my, 1, 2, m % 2 === 0 ? goldCol : jadeCol);
    }
  } else {
    // Visually dimmed dormant seal & iron-violet chains across archway
    px(ctx, bx - 2, by - 56, 4, 4, '#3a3052');
    px(ctx, bx - 10, by - 46, 20, 46, 'rgba(14, 9, 24, 0.45)');
    for (let cx = -10; cx <= 10; cx += 4) {
      px(ctx, bx + cx, by - 32 + Math.abs(Math.floor(cx * 0.3)), 3, 2, '#3b334f');
      px(ctx, bx + cx, by - 18 - Math.abs(Math.floor(cx * 0.25)), 3, 2, '#3b334f');
    }
  }
}

function drawZone5SlopeTrimChunk(
  ctx: CanvasRenderingContext2D,
  chunkStartX: number,
  chunkEndX: number,
  time: number,
): void {
  const inCavern = chunkStartX >= 6800 && chunkStartX <= 10200;

  // Dragon-carved blue-stone stair trim hugging getAct2Z5BaseY(x)
  for (let x = chunkStartX; x < chunkEndX; x += 14) {
    const sy = Math.floor(getAct2Z5BaseY(x));
    const seed = hash2i(x, 8500);
    // Blue-stone stair step cap & carved dragon-scale relief notch
    px(ctx, x, sy, 14, 3, '#263147');
    px(ctx, x, sy, 14, 1, '#475a80');
    px(ctx, x + 2, sy + 3, 10, 4, '#181f2e');
    if ((seed & 3) === 0) {
      px(ctx, x + 5, sy + 1, 4, 2, '#5a6f99'); // dragon relief tooth
    }

    // Cavern amethyst/Hắc Huyết crystal veins on floor in Segment 3 (6800..10200)
    if (inCavern && (seed & 7) === 1) {
      const pulse = Math.sin(time * 2.8 + x * 0.03) > 0;
      px(ctx, x + 3, sy - 4, 2, 4, '#7e22ce');
      px(ctx, x + 5, sy - 6, 2, 6, pulse ? '#e9d5ff' : '#c084fc');
      px(ctx, x + 7, sy - 3, 2, 3, '#9333ea');
    }

    // Scattered ruined curved roof tiles along upper ruined steps & Thượng Điện approach
    if (
      ((x >= 1500 && x <= 2650) || (x >= 5100 && x <= 6450) || (x >= 10350 && x <= 11300)) &&
      (seed & 7) === 3
    ) {
      px(ctx, x + 1, sy - 3, 9, 2, '#242e42');
      px(ctx, x, sy - 5, 4, 2, '#3b4a69'); // broken upturned roof eave shard
      px(ctx, x + 6, sy - 4, 4, 2, '#313d57');
    }
  }
}

/**
 * Chunked zero-GC Zone 5 (Đỉnh Đền Tản Viên) environmental props & landmarks.
 * Can be called directly by Track 4 in `engine.ts` or via `drawZoneEnvironmentalDetails`.
 */
export function renderZone5WorldDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  animTime: number,
  shortcutUnlocked = false,
): void {
  const cache = getZone5SpriteCache();
  if (!cache) return;

  const viewL = cameraX - 80;
  const viewR = cameraX + viewW + 80;
  const viewT = cameraY - 90;
  const viewB = cameraY + viewH + 90;

  // 1. Chunked mountain slope surface trims + procedural props (fallens, banners, fissures)
  const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
  const lastChunk = Math.min(
    Math.floor((ACT2_Z5_WIDTH - 20) / CHUNK_SIZE),
    Math.floor(viewR / CHUNK_SIZE),
  );

  for (let c = firstChunk; c <= lastChunk; c++) {
    const chunkX0 = c * CHUNK_SIZE;
    const chunkX1 = Math.min(ACT2_Z5_WIDTH, chunkX0 + CHUNK_SIZE);
    const midY = getAct2Z5BaseY((chunkX0 + chunkX1) * 0.5);
    if (midY < viewT - 60 || midY > viewB + 60) continue;

    // Dragon-carved blue-stone stair trim & floor veins/tiles
    drawZone5SlopeTrimChunk(ctx, chunkX0, chunkX1, animTime);

    const seed = hash2i(c, 8100);
    const propX = chunkX0 + hashRange(seed, 1, 18, CHUNK_SIZE - 18);

    // Keep landmarks, shrines (360, 10660), shortcuts (520, 9240), stele (7420), summon (11160), & boss center clear
    const nearLandmark =
      Math.abs(propX - 360) < 55 ||
      Math.abs(propX - 520) < 55 ||
      Math.abs(propX - 7420) < 55 ||
      Math.abs(propX - 9240) < 55 ||
      Math.abs(propX - 10660) < 55 ||
      Math.abs(propX - 11160) < 60 ||
      (propX >= 11360 && propX <= 12520);

    if (!nearLandmark) {
      const py = getAct2Z5BaseY(propX);
      const roll = hash01(seed, 2);
      if (roll < 0.34) {
        drawGaleWarBanner(ctx, propX, py, seed, animTime);
      } else if (roll < 0.68) {
        drawFallenCorpseWithTalisman(ctx, cache, propX, py, (seed & 1) === 0, animTime, seed);
      } else if (propX < 6800 || propX > 10200) {
        // Extra secondary banner on exposed windy ridges
        drawGaleWarBanner(ctx, propX + 12, getAct2Z5BaseY(propX + 12), seed + 9, animTime);
      }
    }
  }

  // 2. Cracked Tứ Linh (Long – Ly – Quy – Phượng) stone statues oozing Hắc Huyết resin
  for (let i = 0; i < Z5_TU_LINH_SPOTS.length; i++) {
    const st = Z5_TU_LINH_SPOTS[i];
    if (st.x < viewL || st.x > viewR) continue;
    const sy = st.summit ? 120 : getAct2Z5BaseY(st.x);
    if (sy < viewT - 60 || sy > viewB + 60) continue;
    drawTuLinhStatueWithOoze(ctx, cache, st.x, sy, st.kind, animTime, 900 + i * 17);
  }

  // 3. Glowing rock fissures venting crisp pixel black-lightning sparks
  for (let i = 0; i < Z5_FISSURE_SPOTS.length; i++) {
    const fx = Z5_FISSURE_SPOTS[i];
    if (fx < viewL || fx > viewR) continue;
    const fy = getAct2Z5BaseY(fx);
    if (fy < viewT - 50 || fy > viewB + 50) continue;
    drawRockFissureBlackLightning(ctx, fx, fy, 700 + i * 29, animTime);
  }

  // 4. Landmark: Bia Đá Ký Ức ancient stele at x = 7420
  if (7420 >= viewL && 7420 <= viewR) {
    const by = Math.floor(getAct2Z5BaseY(7420));
    if (by >= viewT - 70 && by <= viewB + 70) {
      ctx.drawImage(cache.biaKyUc, 7420 - 15, by - 46);
      // Glowing pale-violet/jade memory inscriptions
      const pulse = Math.sin(animTime * 2.6) > 0;
      const runeCol = pulse ? '#99f6e4' : '#c4b5fd';
      for (let ry = 14; ry <= 28; ry += 3) {
        px(ctx, 7420 - 4, by - ry, 3, 1, runeCol);
        px(ctx, 7420 + 1, by - ry, 3, 1, '#a78bfa');
      }
      // Flanking miniature incense burners
      drawStoneBrazier(ctx, 7420 - 18, by, 741, animTime, 'jade');
      drawStoneBrazier(ctx, 7420 + 18, by, 742, animTime, 'jade');
    }
  }

  // 5. Landmark: Ấn Triệu Hồi altar stones at x = 11160 (Quan Võ Minh Đức Summon Sign)
  if (11160 >= viewL && 11160 <= viewR) {
    const ay = Math.floor(getAct2Z5BaseY(11160));
    if (ay >= viewT - 60 && ay <= viewB + 60) {
      ctx.drawImage(cache.anTrieuHoi, 11160 - 19, ay - 24);
      const pulse = 0.72 + Math.sin(animTime * 4.2) * 0.28;
      const goldCol = pulse > 0.8 ? '#fef08a' : '#f59e0b';
      // Golden-amber etched sigil & flickering offering candles
      px(ctx, 11160 - 4, ay - 12, 8, 2, goldCol);
      px(ctx, 11160 - 1, ay - 20, 2, 5, goldCol);
      px(ctx, 11160 - 13, ay - 15, 2, 2, '#fbbf24');
      px(ctx, 11160 + 11, ay - 15, 2, 2, '#fbbf24');
    }
  }

  // 6. Landmarks: Cổng Tắt (Shortcut gate arches) at x = 520 and x = 9240
  if (520 >= viewL && 520 <= viewR) {
    const gy = getAct2Z5BaseY(520);
    if (gy >= viewT - 80 && gy <= viewB + 80) {
      drawZone5CongTatGate(ctx, cache, 520, gy, shortcutUnlocked, animTime);
    }
  }
  if (9240 >= viewL && 9240 <= viewR) {
    const gy = getAct2Z5BaseY(9240);
    if (gy >= viewT - 80 && gy <= viewB + 80) {
      drawZone5CongTatGate(ctx, cache, 9240, gy, shortcutUnlocked, animTime);
    }
  }

  // 7. Landmark: Act III descending stone gate at x = 12440 (summit y = 120)
  if (12440 >= viewL && 12440 <= viewR && 120 >= viewT - 90 && 120 <= viewB + 90) {
    const gx = 12440;
    const gy = 120;
    ctx.drawImage(cache.act3Gate, gx - 29, gy - 76);
    // Swirling ominous crimson-gold Act III portal veil
    px(ctx, gx - 12, gy - 54, 24, 40, 'rgba(20, 11, 28, 0.72)');
    for (let py = 0; py < 34; py += 3) {
      const sway = Math.round(Math.sin(animTime * 3.8 + py * 0.35) * 3);
      const col = py % 6 === 0 ? '#d97706' : '#991b1b';
      px(ctx, gx - 6 + sway, gy - 50 + py, 12, 2, col);
    }
    px(ctx, gx - 2, gy - 68, 4, 3, '#fbbf24');
  }
}

/**
 * Optional helper exported for Track 4 (`engine.ts` / `pixelSprites.ts`) to draw
 * tailored Zone 5 platform surface accents (dragon-carved blue-stone stair trim,
 * gnarled roots wrapping hanging ledges, rotted bridge planks, ruined curved roof tiles).
 */
export function renderZone5PlatformAccents(
  ctx: CanvasRenderingContext2D,
  platforms: readonly Platform[],
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  animTime: number,
): void {
  const viewL = cameraX - 40;
  const viewR = cameraX + viewW + 40;
  const viewT = cameraY - 40;
  const viewB = cameraY + viewH + 40;

  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    if (p.x + p.w < viewL || p.x > viewR || p.y + p.h < viewT || p.y > viewB) continue;
    const fx = Math.floor(p.x);
    const fy = Math.floor(p.y);
    const fw = Math.floor(p.w);
    const fh = Math.floor(p.h);
    const baseSlopeY = getAct2Z5BaseY(fx + fw * 0.5);
    const isHangingLedge = fy < baseSlopeY - 24;

    if (fh <= 10 && fw >= 64 && fw <= 170) {
      // Rotted bridge planks + swaying frayed rope ends
      for (let bx = fx; bx < fx + fw; bx += 10) {
        const seed = hash2i(bx, fy + 91);
        if ((seed & 7) === 0) continue; // missing rotted plank gap
        px(ctx, bx, fy, 8, 3, '#3b261d');
        px(ctx, bx + 1, fy, 6, 1, '#5c3c2e');
        px(ctx, bx + 2, fy + 1, 1, 1, '#1f2937'); // rusted nail
      }
      const sway = Math.round(Math.sin(animTime * 4.5 + fx) * 1.5);
      px(ctx, fx + 2 + sway, fy + 3, 1, 7, '#4a3525');
      px(ctx, fx + fw - 3 + sway, fy + 3, 1, 7, '#4a3525');
    } else if (isHangingLedge && fw <= 140) {
      // Gnarled roots wrapping hanging ledges
      px(ctx, fx, fy, fw, 2, '#3d4d6e');
      for (let rx = fx + 4; rx < fx + fw - 4; rx += 16) {
        const seed = hash2i(rx, fy + 37);
        const rootLen = 8 + (seed % 11);
        const sway = Math.round(Math.sin(animTime * 2.4 + rx * 0.05) * 1.2);
        px(ctx, rx - 1, fy - 1, 4, 3, '#2d2038');
        px(ctx, rx, fy + 2, 2, Math.floor(rootLen * 0.6), '#24182e');
        px(ctx, rx + sway, fy + 2 + Math.floor(rootLen * 0.6), 1, Math.ceil(rootLen * 0.4), '#3d2b4d');
      }
    } else if (fh >= 16 || fw >= 140) {
      // Dragon-carved blue-stone stair trim + ruined curved roof tiles on upper eaves
      for (let sx = fx; sx < fx + fw; sx += 14) {
        const w = Math.min(14, fx + fw - sx);
        px(ctx, sx, fy, w, 2, '#475a80');
        px(ctx, sx, fy + 2, w, 2, '#263147');
        if (w >= 8 && (hash2i(sx, fy) & 3) === 0) {
          px(ctx, sx + 3, fy + 1, 4, 2, '#647aa8');
        }
      }
      if (isHangingLedge) {
        // Ruined curved roof tile accents at ledge corners
        px(ctx, fx - 2, fy - 3, 6, 3, '#33415c');
        px(ctx, fx - 3, fy - 5, 3, 2, '#4b5e82');
        px(ctx, fx + fw - 4, fy - 3, 6, 3, '#33415c');
        px(ctx, fx + fw, fy - 5, 3, 2, '#4b5e82');
      }
    }
  }
}

// ============================================================================
// ACT 3 ZONE 1: SƯỜN NÚI TẢN VIÊN & THÔN NHỎ ĐẦU THÀNH (act3_thon_nho)
// ============================================================================

const ACT3_Z1_WIDTH = 5800;

/**
 * Exact elevation curve for Act 3 Zone 1 (act3_thon_nho).
 * - x <= 240: mountain summit trail y = 140
 * - x = 240..4200: smooth downward mountain slope from y = 140 down to y = 440
 * - x >= 4200: flat Thôn Nhỏ Đầu Thành village ground y = 440
 */
export function getAct3Z1BaseY(x: number): number {
  if (x <= 240) return 140;
  if (x >= 4200) return 440;
  return 140 + ((x - 240) / 3960) * 300;
}

interface Act3Z1SpriteCache {
  pineTrunk: HTMLCanvasElement;
  thatchedHouse: HTMLCanvasElement;
  tiledHouse: HTMLCanvasElement;
  herbCottage: HTMLCanvasElement;
  herbDryingRack: HTMLCanvasElement;
  clayMedicineJar: HTMLCanvasElement;
  banyanShrine: HTMLCanvasElement;
  minhDucWallCorner: HTMLCanvasElement;
  congThanhCoGate: HTMLCanvasElement;
}

let act3Z1Cache: Act3Z1SpriteCache | null = null;

function getAct3Z1SpriteCache(): Act3Z1SpriteCache | null {
  if (typeof document === 'undefined') return null;
  if (act3Z1Cache) return act3Z1Cache;

  // 1. Tall Mountain Pine Trunk & Layered Boughs (28x74)
  const pineTrunk = createOffscreenStamp(28, 74, (s) => {
    px(s, 11, 18, 6, 56, '#261b18');
    px(s, 12, 18, 2, 56, '#422f28');
    px(s, 9, 68, 10, 6, '#211816');
    // Bark fissures
    for (let y = 24; y < 66; y += 9) {
      px(s, 14, y, 2, 4, '#17100e');
    }
    // Layered mountain pine needle shelves
    px(s, 4, 4, 20, 6, '#182b24');
    px(s, 6, 2, 16, 3, '#264236');
    px(s, 1, 13, 26, 7, '#162620');
    px(s, 3, 12, 20, 2, '#2d4d3e');
    px(s, 5, 24, 20, 6, '#14241e');
    px(s, 7, 23, 16, 2, '#254033');
  });

  // 2. Rustic Vietnamese Thatched-Roof Village House (Nhà Tranh Vách Đất, 84x58)
  const thatchedHouse = createOffscreenStamp(84, 58, (s) => {
    // Packed-earth plinth
    px(s, 4, 52, 76, 6, '#382a22');
    px(s, 4, 52, 76, 1, '#594336');
    // Woven bamboo & mud walls
    px(s, 10, 28, 64, 24, '#5e4b3c');
    px(s, 12, 28, 60, 22, '#755e4b');
    // Timber support pillars
    px(s, 10, 26, 4, 26, '#362319');
    px(s, 34, 28, 3, 24, '#362319');
    px(s, 68, 26, 4, 26, '#362319');
    // Dark doorway & warm paper window lattice
    px(s, 19, 34, 12, 18, '#17100c');
    px(s, 18, 33, 14, 2, '#472e20');
    px(s, 44, 34, 14, 10, '#2b1b13');
    px(s, 46, 36, 10, 6, '#d98a3c');
    px(s, 50, 36, 2, 6, '#3b2519');
    px(s, 46, 38, 10, 1, '#3b2519');
    // Steep layered thatch roof
    for (let r = 0; r < 22; r++) {
      const rw = 44 + r * 2;
      const rx = Math.floor(42 - rw * 0.5);
      const col = r < 3 ? '#8c7248' : r % 4 === 0 ? '#6e5736' : '#57442a';
      px(s, rx, 8 + r, rw, 1, col);
    }
    // Roof ridge pole
    px(s, 18, 6, 48, 3, '#3b281a');
    px(s, 20, 6, 44, 1, '#9c7e4e');
  });

  // 3. Rustic Tiled-Roof House / Trưởng Thôn Đức Trí Porch (92x62)
  const tiledHouse = createOffscreenStamp(92, 62, (s) => {
    // Stone veranda & porch step
    px(s, 2, 55, 88, 7, '#302c33');
    px(s, 2, 55, 88, 2, '#57505c');
    px(s, 8, 51, 76, 4, '#3e3842');
    // Lime-washed clay walls & dark ironwood columns
    px(s, 10, 28, 72, 23, '#524740');
    px(s, 14, 29, 64, 21, '#6b5e54');
    px(s, 10, 26, 4, 25, '#2b1b14');
    px(s, 32, 28, 3, 23, '#2b1b14');
    px(s, 58, 28, 3, 23, '#2b1b14');
    px(s, 78, 26, 4, 25, '#2b1b14');
    // Open timber porch doorway & warm lantern window
    px(s, 38, 33, 16, 18, '#17100e');
    px(s, 37, 32, 18, 2, '#452b1e');
    px(s, 17, 35, 11, 9, '#2b1b14');
    px(s, 19, 37, 7, 5, '#e89d46');
    px(s, 64, 35, 11, 9, '#2b1b14');
    px(s, 66, 37, 7, 5, '#e89d46');
    // Curved yin-yang clay tile roof (ngói âm dương)
    for (let r = 0; r < 20; r++) {
      const rw = 50 + r * 2;
      const rx = Math.floor(46 - rw * 0.5);
      const col = r % 3 === 0 ? '#6e3428' : '#4a241d';
      px(s, rx, 9 + r, rw, 1, col);
    }
    // Upturned tile eave tips & ridge beam
    px(s, 20, 7, 52, 3, '#3b2421');
    px(s, 22, 6, 48, 2, '#8a4638');
    px(s, 0, 26, 6, 3, '#783c30');
    px(s, 86, 26, 6, 3, '#783c30');
  });

  // 4. Lương Y Huy Hoàng Herb Cottage (92x62)
  const herbCottage = createOffscreenStamp(92, 62, (s) => {
    px(s, 2, 55, 88, 7, '#342c28');
    px(s, 2, 55, 88, 2, '#5e4f45');
    // Timber frame & earthen plaster wall
    px(s, 10, 28, 72, 27, '#4f4339');
    px(s, 14, 29, 64, 25, '#66574a');
    px(s, 10, 26, 4, 29, '#2e1d15');
    px(s, 40, 28, 3, 27, '#2e1d15');
    px(s, 78, 26, 4, 29, '#2e1d15');
    // Warm apothecary doorway & glowing hearth window
    px(s, 46, 34, 14, 21, '#18100d');
    px(s, 48, 36, 10, 17, '#381e12');
    px(s, 18, 34, 16, 10, '#2e1d15');
    px(s, 20, 36, 12, 6, '#e89341');
    // Apothecary timber herb shelf under eaves
    px(s, 62, 41, 14, 3, '#3b2519');
    px(s, 64, 37, 3, 4, '#92400e');
    px(s, 68, 36, 4, 5, '#b45309');
    px(s, 73, 38, 2, 3, '#4d7c0f');
    // Hanging dried medicinal herb bundles under porch beam
    for (let hx = 16; hx <= 72; hx += 10) {
      px(s, hx, 29, 4, 5, hx % 20 === 0 ? '#4d6b38' : '#7a6332');
      px(s, hx + 1, 28, 2, 1, '#a3894b');
    }
    // Moss-touched tiled roof
    for (let r = 0; r < 20; r++) {
      const rw = 50 + r * 2;
      const rx = Math.floor(46 - rw * 0.5);
      const col = r === 19 ? '#526b3d' : r % 3 === 0 ? '#5c3c2c' : '#3d281f';
      px(s, rx, 9 + r, rw, 1, col);
    }
    px(s, 20, 7, 52, 3, '#332018');
    px(s, 22, 6, 48, 1, '#7a523c');
  });

  // 5. Wooden Herb-Drying Rack (Giàn Phơi Thuốc Nam, 32x26)
  const herbDryingRack = createOffscreenStamp(32, 26, (s) => {
    // A-frame bamboo/timber legs
    px(s, 4, 6, 2, 20, '#4a3222');
    px(s, 2, 14, 2, 12, '#382418');
    px(s, 26, 6, 2, 20, '#4a3222');
    px(s, 28, 14, 2, 12, '#382418');
    // Horizontal drying rails
    px(s, 2, 6, 28, 2, '#694730');
    px(s, 1, 14, 30, 2, '#5c3d29');
    // Woven bamboo tray + hanging herb bunches
    px(s, 5, 13, 22, 2, '#8c6b3f');
    for (let hx = 6; hx <= 23; hx += 5) {
      px(s, hx, 8, 3, 5, hx % 2 === 0 ? '#3f6212' : '#854d0e');
      px(s, hx + 1, 16, 3, 6, hx % 2 === 0 ? '#4d7c0f' : '#a16207');
    }
  });

  // 6. Glazed Clay Medicine Jars Cluster (Chum Sành Thuốc, 24x18)
  const clayMedicineJar = createOffscreenStamp(24, 18, (s) => {
    // Large jar (left)
    px(s, 2, 6, 10, 12, '#5c2c18');
    px(s, 3, 5, 8, 11, '#7c3a1f');
    px(s, 4, 6, 3, 8, '#a1502b');
    px(s, 4, 3, 6, 2, '#4a2313');
    px(s, 3, 2, 8, 2, '#b45309'); // cloth seal lid
    // Small jar (right)
    px(s, 14, 9, 8, 9, '#4d2515');
    px(s, 15, 8, 6, 8, '#6b331c');
    px(s, 16, 9, 2, 5, '#8f4627');
    px(s, 16, 6, 4, 2, '#a16207');
  });

  // 7. Banyan Spirit Shrine (Miếu Cây Đa Đầu Làng, 54x64)
  const banyanShrine = createOffscreenStamp(54, 64, (s) => {
    // Gnarled ancient banyan trunk & root buttress
    px(s, 10, 16, 14, 48, '#261e1b');
    px(s, 12, 16, 5, 48, '#3d302a');
    px(s, 4, 54, 26, 10, '#261e1b');
    // Broad banyan foliage crown
    px(s, 2, 2, 42, 16, '#182b20');
    px(s, 6, 0, 34, 6, '#233d2d');
    px(s, 0, 12, 46, 6, '#14241b');
    // Miniature stone Miếu shrine nestled at root base
    px(s, 28, 46, 20, 18, '#36323b');
    px(s, 30, 48, 16, 14, '#4d4754');
    px(s, 34, 52, 8, 10, '#17131a');
    // Mossy upturned rooflet on Miếu
    px(s, 25, 42, 26, 4, '#593028');
    px(s, 28, 39, 20, 3, '#784237');
    px(s, 25, 41, 6, 2, '#46633b');
  });

  // 8. Quan Võ Minh Đức Secluded Stone Wall Corner (48x44)
  const minhDucWallCorner = createOffscreenStamp(48, 44, (s) => {
    // Weathered mossy courtyard corner wall
    px(s, 4, 14, 40, 30, '#282933');
    px(s, 6, 16, 36, 26, '#393b4a');
    px(s, 4, 14, 6, 30, '#4f5266');
    // Stone courses
    for (let wy = 22; wy < 42; wy += 6) {
      px(s, 6, wy, 36, 1, '#23242e');
    }
    // Tiled wall coping with moss patches
    px(s, 2, 10, 44, 4, '#452b26');
    px(s, 4, 8, 40, 2, '#694038');
    px(s, 8, 9, 9, 2, '#3d593a');
    px(s, 28, 11, 7, 2, '#3d593a');
  });

  // 9. Cổng Thành Cổ Gatehouse Archway (66x84)
  const congThanhCoGate = createOffscreenStamp(66, 84, (s) => {
    // Twin massive stone & laterite piers
    px(s, 4, 24, 14, 60, '#292229');
    px(s, 6, 24, 5, 60, '#453942');
    px(s, 48, 24, 14, 60, '#292229');
    px(s, 50, 24, 5, 60, '#453942');
    // Arch lintel & stone keystone
    px(s, 14, 24, 38, 10, '#362d36');
    px(s, 18, 28, 30, 8, '#292229');
    px(s, 29, 23, 8, 9, '#574954');
    // Tiered ancient watch-gable roof
    px(s, 0, 16, 66, 8, '#382220');
    px(s, 2, 13, 62, 4, '#613932');
    px(s, 10, 7, 46, 7, '#472a26');
    px(s, 18, 3, 30, 5, '#704239');
    px(s, 30, 0, 6, 3, '#b45309'); // bronze finial
    // Upturned eaves
    px(s, 0, 10, 5, 4, '#854d0e');
    px(s, 61, 10, 5, 4, '#854d0e');
  });

  act3Z1Cache = {
    pineTrunk,
    thatchedHouse,
    tiledHouse,
    herbCottage,
    herbDryingRack,
    clayMedicineJar,
    banyanShrine,
    minhDucWallCorner,
    congThanhCoGate,
  };
  return act3Z1Cache;
}

function drawAct3Z1SlopeTrimChunk(
  ctx: CanvasRenderingContext2D,
  chunkStartX: number,
  chunkEndX: number,
): void {
  // Crumbling mountain stone steps hugging getAct3Z1BaseY(x)
  for (let x = chunkStartX; x < chunkEndX; x += 14) {
    const sy = Math.floor(getAct3Z1BaseY(x));
    const seed = hash2i(x, 3100);
    px(ctx, x, sy, 14, 3, '#333b4a');
    px(ctx, x, sy, 12, 1, '#58667d');
    px(ctx, x + 2, sy + 3, 10, 4, '#1e242e');
    // Occasional mossy stone step patch or chipped gap
    if ((seed & 3) === 0) {
      px(ctx, x + 3, sy - 1, 5, 2, '#3d593e');
    } else if ((seed & 7) === 5) {
      // Scattered pebbles / cracked slate shard
      px(ctx, x + 4, sy - 2, 4, 2, '#4a5568');
    }
  }
}

function drawBambooFenceSpan(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  baseY: number,
): void {
  const by = Math.floor(baseY);
  // Horizontal bamboo rails
  px(ctx, startX, by - 14, endX - startX, 2, '#6b5a38');
  px(ctx, startX, by - 7, endX - startX, 2, '#594a2e');
  // Vertical bamboo pickets
  for (let fx = startX; fx <= endX; fx += 8) {
    const h = 17 + ((fx * 3) % 4);
    px(ctx, fx, by - h, 2, h, '#4f4329');
    px(ctx, fx, by - h, 1, h - 2, '#826f45');
  }
}

function drawVillageHangingLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  poleH: number,
  time: number,
  seed: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  // Wooden lantern post & cross-arm
  px(ctx, bx - 1, by - poleH, 2, poleH, '#362319');
  px(ctx, bx - 1, by - poleH, 10, 2, '#4d3224');

  const sway = Math.round(Math.sin(time * 2.2 + seed) * 1.4);
  const lx = bx + 7 + sway;
  const ly = by - poleH + 3;
  // Cord + paper lantern body (ZERO ctx.arc)
  px(ctx, lx, ly - 1, 1, 2, '#291a12');
  const flick = 0.8 + Math.sin(time * 6.5 + seed * 1.7) * 0.2;
  px(ctx, lx - 5, ly, 11, 11, `rgba(255, 178, 72, ${(0.22 * flick).toFixed(2)})`);
  px(ctx, lx - 2, ly + 1, 5, 7, '#d97706');
  px(ctx, lx - 1, ly + 2, 3, 5, '#fde047');
  px(ctx, lx - 2, ly + 1, 5, 1, '#451a03');
  px(ctx, lx - 2, ly + 8, 5, 1, '#451a03');
}

function drawAct3Z1CongThanhCoGate(
  ctx: CanvasRenderingContext2D,
  cache: Act3Z1SpriteCache,
  x: number,
  baseY: number,
  unlocked: boolean,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  ctx.drawImage(cache.congThanhCoGate, bx - 33, by - 84);

  if (unlocked) {
    // Raised iron portcullis teeth & warm amber-jade passage shimmer
    px(ctx, bx - 14, by - 50, 28, 50, 'rgba(251, 191, 36, 0.14)');
    px(ctx, bx - 10, by - 46, 20, 46, 'rgba(45, 212, 191, 0.12)');
    for (let rx = -12; rx <= 12; rx += 6) {
      px(ctx, bx + rx, by - 50, 2, 6, '#64748b');
    }
    for (let m = 0; m < 4; m++) {
      const my = by - 6 - Math.floor((time * 16 + m * 12) % 40);
      px(ctx, bx - 7 + m * 5, my, 1, 2, m % 2 === 0 ? '#fde047' : '#5eead4');
    }
    px(ctx, bx - 2, by - 60, 4, 4, '#fbbf24');
  } else {
    // Heavy ironbound timber double doors + dormant bronze seal & lock chain
    px(ctx, bx - 14, by - 50, 28, 50, '#241614');
    px(ctx, bx - 13, by - 48, 12, 46, '#38221d');
    px(ctx, bx + 1, by - 48, 12, 46, '#38221d');
    px(ctx, bx - 14, by - 30, 28, 3, '#475569');
    px(ctx, bx - 14, by - 14, 28, 3, '#475569');
    px(ctx, bx - 2, by - 60, 4, 4, '#78350f');
  }

  // Twin bronze wall torches flanking archway (x = 5654 & 5706)
  for (let side = -1; side <= 1; side += 2) {
    const tx = bx + side * 26;
    const ty = by - 32;
    const flick = Math.floor(time * 10 + side * 3) % 3;
    px(ctx, tx - 2, ty, 4, 7, '#78350f');
    px(ctx, tx - 3, ty - 2, 6, 2, '#b45309');
    px(ctx, tx - 2, ty - 6 - flick, 4, 4 + flick, '#f97316');
    px(ctx, tx - 1, ty - 5 - flick, 2, 3, '#fef08a');
  }
}

/**
 * Chunked zero-GC environmental props & landmarks for Act 3 Zone 1 (act3_thon_nho).
 */
export function renderAct3Zone1WorldDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  animTime: number,
  congThanhCoUnlocked = false,
): void {
  const cache = getAct3Z1SpriteCache();
  if (!cache) return;

  const viewL = cameraX - 110;
  const viewR = cameraX + viewW + 110;
  const viewT = cameraY - 100;
  const viewB = cameraY + viewH + 100;

  // 1. Chunked mountain slope descent (0..4200) & village street (4200..5800)
  const firstChunk = Math.max(0, Math.floor(viewL / CHUNK_SIZE));
  const lastChunk = Math.min(
    Math.floor((ACT3_Z1_WIDTH - 20) / CHUNK_SIZE),
    Math.floor(viewR / CHUNK_SIZE),
  );

  for (let c = firstChunk; c <= lastChunk; c++) {
    const chunkX0 = c * CHUNK_SIZE;
    const chunkX1 = Math.min(ACT3_Z1_WIDTH, chunkX0 + CHUNK_SIZE);
    const midX = (chunkX0 + chunkX1) * 0.5;
    const midY = getAct3Z1BaseY(midX);
    if (midY < viewT - 80 || midY > viewB + 80) continue;

    if (chunkX1 <= 4200) {
      // Mountain descent stone steps & mossy trail trim
      drawAct3Z1SlopeTrimChunk(ctx, chunkX0, chunkX1);
      const seed = hash2i(c, 3110);
      const propX = chunkX0 + hashRange(seed, 1, 20, CHUNK_SIZE - 20);
      const py = Math.floor(getAct3Z1BaseY(propX));
      const roll = hash01(seed, 2);
      if (roll < 0.42) {
        ctx.drawImage(cache.pineTrunk, propX - 14, py - 74);
      } else if (roll < 0.75) {
        drawMountainFern(ctx, propX, py, seed, animTime);
      } else {
        drawMossyBoulder(ctx, propX, py, seed);
      }
      // Secondary small wayside fern/pebble on odd chunks
      if ((c & 1) === 1 && propX + 26 < 4160) {
        drawMountainFern(ctx, propX + 26, Math.floor(getAct3Z1BaseY(propX + 26)), seed + 5, animTime);
      }
    } else {
      // Thôn Nhỏ village flagstone & packed-earth path trim along y = 440
      for (let x = Math.max(4200, chunkX0); x < chunkX1; x += 16) {
        px(ctx, x, 440, 15, 3, '#3d332c');
        px(ctx, x + 1, 440, 12, 1, '#635347');
        if ((hash2i(x, 3190) & 3) === 0) {
          px(ctx, x + 4, 439, 5, 1, '#4a663b');
        }
      }
    }
  }

  // 2. Thôn Nhỏ Đầu Thành village landmarks (x = 4200..5800, y = 440)
  if (viewR >= 4180 && viewL <= ACT3_Z1_WIDTH && 440 >= viewT - 100 && 440 <= viewB + 100) {
    // Banyan Spirit Shrine at village entrance (x = 4390)
    if (4390 >= viewL && 4390 <= viewR) {
      ctx.drawImage(cache.banyanShrine, 4390 - 27, 440 - 64);
      // Swaying hanging aerial banyan roots & glowing Miếu incense ember
      for (let r = 0; r < 3; r++) {
        const rx = 4373 + r * 6;
        const sway = Math.round(Math.sin(animTime * 1.4 + r) * 1.2);
        px(ctx, rx + sway, 440 - 46, 1, 18 + r * 3, '#332822');
      }
      px(ctx, 4399, 440 - 11, 2, 2, '#f97316');
      px(ctx, 4400, 440 - 12, 1, 1, '#fde047');
    }

    // Bamboo courtyard fences along quiet village yard stretches
    const fenceSpans: ReadonlyArray<readonly [number, number]> = [
      [4236, 4328],
      [4466, 4512],
      [4768, 4852],
      [5010, 5094],
      [5300, 5392],
    ];
    for (let i = 0; i < fenceSpans.length; i++) {
      const [fs, fe] = fenceSpans[i];
      if (fe >= viewL && fs <= viewR) {
        drawBambooFenceSpan(ctx, fs, fe, 440);
      }
    }

    // Rustic Vietnamese thatched cottage (x = 4560)
    if (4560 >= viewL - 50 && 4560 <= viewR + 50) {
      ctx.drawImage(cache.thatchedHouse, 4560 - 42, 440 - 58);
    }

    // Flanks for Lư Hương Đầu Thôn (x = 4680, y = 440)
    if (4680 >= viewL && 4680 <= viewR) {
      ctx.drawImage(cache.clayMedicineJar, 4640, 440 - 18);
    }

    // Trưởng Thôn Đức Trí porch tiled house (x = 4920, y = 440)
    if (4920 >= viewL - 50 && 4920 <= viewR + 50) {
      ctx.drawImage(cache.tiledHouse, 4920 - 46, 440 - 62);
    }

    // Lương Y Huy Hoàng herb cottage (x = 5180, y = 440), herb-drying racks & clay medicine jars
    if (5180 >= viewL - 80 && 5180 <= viewR + 80) {
      ctx.drawImage(cache.herbCottage, 5180 - 46, 440 - 62);
      ctx.drawImage(cache.herbDryingRack, 5106, 440 - 26);
      ctx.drawImage(cache.herbDryingRack, 5232, 440 - 26);
      ctx.drawImage(cache.clayMedicineJar, 5142, 440 - 18);
      ctx.drawImage(cache.clayMedicineJar, 5212, 440 - 18);
    }

    // Quan Võ Minh Đức secluded stone wall corner (x = 5460, y = 440) + quiet bamboo
    if (5460 >= viewL - 50 && 5460 <= viewR + 50) {
      ctx.drawImage(cache.minhDucWallCorner, 5460 - 24, 440 - 44);
      drawBambooGrove(ctx, 5434, 440, 5460, animTime);
    }

    // Warm glowing village lanterns on wooden posts
    const lanternXs = [4346, 4614, 4862, 5056, 5286, 5542];
    for (let i = 0; i < lanternXs.length; i++) {
      const lx = lanternXs[i];
      if (lx >= viewL && lx <= viewR) {
        drawVillageHangingLantern(ctx, lx, 440, 34 + (i % 2) * 4, animTime, 510 + i * 19);
      }
    }

    // Cổng Thành Cổ archway (x = 5680, y = 440)
    if (5680 >= viewL - 50 && 5680 <= viewR + 50) {
      drawAct3Z1CongThanhCoGate(ctx, cache, 5680, 440, congThanhCoUnlocked, animTime);
    }
  }
}

/**
 * Tailored platform surface accents for Act 3 Zone 1 (act3_thon_nho):
 * mossy mountain stone ledges & plank bridges on the slope, timber eaves & hanging
 * village paper lanterns in Thôn Nhỏ.
 */
export function renderAct3Zone1PlatformAccents(
  ctx: CanvasRenderingContext2D,
  platforms: readonly Platform[],
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  animTime: number,
): void {
  const viewL = cameraX - 40;
  const viewR = cameraX + viewW + 40;
  const viewT = cameraY - 40;
  const viewB = cameraY + viewH + 40;

  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    if (p.x + p.w < viewL || p.x > viewR || p.y + p.h < viewT || p.y > viewB) continue;
    const fx = Math.floor(p.x);
    const fy = Math.floor(p.y);
    const fw = Math.floor(p.w);
    const fh = Math.floor(p.h);
    const isVillage = fx + fw * 0.5 >= 4200;

    if (isVillage) {
      // Village timber awning / tiled roof ledge trim + small paper lantern on eaves
      for (let tx = fx; tx < fx + fw; tx += 12) {
        const w = Math.min(12, fx + fw - tx);
        px(ctx, tx, fy, w, 2, '#783f32');
        px(ctx, tx, fy + 2, w, 2, '#47251e');
      }
      if (fw >= 48) {
        const sway = Math.round(Math.sin(animTime * 2.4 + fx) * 1.2);
        const lx = fx + Math.floor(fw * 0.5) + sway;
        px(ctx, lx, fy + 4, 1, 3, '#291a12');
        px(ctx, lx - 2, fy + 7, 5, 6, '#d97706');
        px(ctx, lx - 1, fy + 8, 3, 4, '#fde047');
      }
    } else if (fh <= 10 && fw >= 56 && fw <= 160) {
      // Mountain weathered timber footbridge planks
      for (let bx = fx; bx < fx + fw; bx += 9) {
        px(ctx, bx, fy, 7, 3, '#473123');
        px(ctx, bx + 1, fy, 5, 1, '#6e4e38');
      }
    } else {
      // Crumbling mossy mountain slate ledge trim & hanging fern tendrils
      for (let sx = fx; sx < fx + fw; sx += 14) {
        const w = Math.min(14, fx + fw - sx);
        px(ctx, sx, fy, w, 2, '#58667d');
        px(ctx, sx, fy + 2, w, 2, '#2d3545');
        if ((hash2i(sx, fy) & 3) === 0) {
          px(ctx, sx + 2, fy - 1, Math.min(6, w - 2), 2, '#3d593e');
        }
      }
    }
  }
}

// ============================================================================
// ACT 3 ZONE 2: NGOẠI VI THÀNH CỔ LOA (act3_ngoai_vi)
// ============================================================================

const ACT3_Z2_WIDTH = 10000;

interface Act3Z2SpriteCache {
  trenchStakes: HTMLCanvasElement;
  lateriteLoophole: HTMLCanvasElement;
  shatteredCannon: HTMLCanvasElement;
  fallenSoldier: HTMLCanvasElement;
  bulletDeityStatue: HTMLCanvasElement;
  herbNiche: HTMLCanvasElement;
  coloaGate: HTMLCanvasElement;
}

let act3Z2Cache: Act3Z2SpriteCache | null = null;

function getAct3Z2SpriteCache(): Act3Z2SpriteCache | null {
  if (typeof document === 'undefined') return null;
  if (act3Z2Cache) return act3Z2Cache;

  // 1. 15th-16th Century Earthen Trench Stakes (Cọc Chiến Hào, 36x24)
  const trenchStakes = createOffscreenStamp(36, 24, (s) => {
    // Packed earthen berm & sandbag base
    px(s, 2, 18, 32, 6, '#3b241c');
    px(s, 4, 16, 26, 3, '#573628');
    // Angled sharpened hardwood stakes
    for (let i = 0; i < 4; i++) {
      const sx = 5 + i * 7;
      for (let step = 0; step < 14; step += 2) {
        const ox = Math.floor(step * 0.4);
        px(s, sx + ox, 18 - step, 3, 2, step > 10 ? '#9c7853' : '#4a2e1f');
      }
    }
    // Hemp rope cross-lashing
    px(s, 6, 12, 24, 2, '#7c6244');
  });

  // 2. Laterite Stone Bastion & Firing Loopholes (Công Sự Đá Ong, 44x32)
  const lateriteLoophole = createOffscreenStamp(44, 32, (s) => {
    // Deep pitted laterite (đá ong) wall base
    px(s, 2, 8, 40, 24, '#471e1a');
    px(s, 3, 9, 38, 22, '#632b24');
    // Pitted porous laterite texture
    for (let y = 11; y < 29; y += 4) {
      for (let x = 5; x < 38; x += 6) {
        px(s, x + (y % 3), y, 2, 2, '#331512');
      }
    }
    // Crenellated merlons with narrow firing loopholes (lỗ châu mai)
    px(s, 2, 2, 11, 8, '#6e3128');
    px(s, 17, 2, 10, 8, '#6e3128');
    px(s, 31, 2, 11, 8, '#6e3128');
    px(s, 2, 2, 11, 2, '#96473b');
    px(s, 17, 2, 10, 2, '#96473b');
    px(s, 31, 2, 11, 2, '#96473b');
    // Dark firing embrasure slits
    px(s, 6, 11, 3, 7, '#170a09');
    px(s, 21, 11, 3, 7, '#170a09');
    px(s, 35, 11, 3, 7, '#170a09');
  });

  // 3. Shattered Cast-Bronze Cannon (Cỗ Thần Công Đồng Vỡ Nát, 44x28)
  const shatteredCannon = createOffscreenStamp(44, 28, (s) => {
    // Splintered heavy oak gun-carriage
    px(s, 6, 18, 24, 6, '#382117');
    px(s, 8, 16, 18, 3, '#543222');
    // Pixel spoked carriage wheel (ZERO ctx.arc)
    px(s, 14, 15, 10, 12, '#24140e');
    px(s, 15, 16, 8, 10, '#4f2f20');
    px(s, 17, 18, 4, 6, '#1f120d');
    px(s, 18, 20, 2, 2, '#92400e'); // bronze axle hub
    // Cast-bronze cannon barrel with verdigris patina & jagged burst muzzle
    px(s, 10, 10, 22, 7, '#3f5443'); // verdigris bronze base
    px(s, 11, 11, 20, 3, '#787143'); // aged bronze sheen
    px(s, 6, 11, 5, 5, '#575338'); // cascabel breech knob
    // Blown-open fractured muzzle shards
    px(s, 31, 9, 4, 3, '#4f6954');
    px(s, 32, 14, 5, 3, '#2d3d30');
    px(s, 23, 12, 3, 3, '#170b09'); // dark barrel fracture crack
    // Scattered broken iron cannonballs at base
    px(s, 34, 24, 4, 4, '#27272a');
    px(s, 35, 24, 2, 1, '#52525b');
    px(s, 39, 25, 3, 3, '#27272a');
  });

  // 4. Fallen Armored Soldier Clutching Rusted Flintlock (28x22)
  const fallenSoldier = createOffscreenStamp(28, 22, (s) => {
    // Slumped lamellar armor torso
    px(s, 4, 15, 14, 7, '#1f171c');
    px(s, 6, 11, 10, 7, '#3b2429');
    px(s, 7, 12, 4, 5, '#59363c');
    // Tilted rusted iron war helm (mũ trụ)
    px(s, 7, 6, 7, 5, '#362e33');
    px(s, 5, 9, 11, 2, '#574b52');
    // Rusted flintlock matchlock/musket (hỏa mai) clutched in hands
    px(s, 14, 14, 12, 3, '#452b1f'); // wooden stock
    px(s, 17, 12, 10, 2, '#52525b'); // rusted iron barrel
    px(s, 20, 11, 2, 2, '#92400e'); // corroded brass lockplate
  });

  // 5. Bullet-Riddled Fallen Stone Deity Statue (34x32)
  const bulletDeityStatue = createOffscreenStamp(34, 32, (s) => {
    // Broken mossy plinth
    px(s, 2, 25, 28, 7, '#29252b');
    px(s, 4, 23, 24, 3, '#423c45');
    // Tilted weathered guardian deity torso & shoulder armor
    px(s, 9, 10, 16, 14, '#3a363f');
    px(s, 11, 11, 11, 11, '#544e5c');
    px(s, 11, 4, 10, 7, '#4a4552'); // cracked stone head
    px(s, 13, 2, 6, 2, '#696273'); // broken crown
    // Bullet/shrapnel impact craters across chest & face
    px(s, 14, 13, 2, 2, '#141117');
    px(s, 19, 16, 2, 2, '#141117');
    px(s, 13, 19, 3, 2, '#141117');
    px(s, 16, 6, 2, 2, '#141117');
    // Moss crevices
    px(s, 6, 23, 5, 2, '#3d5438');
    px(s, 21, 10, 4, 2, '#3d5438');
  });

  // 6. Hidden Stone-Hollow Herb Niche (Hốc Đá Giấu Thảo Dược, 28x24)
  const herbNiche = createOffscreenStamp(28, 24, (s) => {
    // Mossy laterite boulder framing a recessed stone hollow
    px(s, 2, 6, 24, 18, '#3d2220');
    px(s, 4, 4, 20, 18, '#59302b');
    px(s, 6, 3, 14, 3, '#75413a');
    // Dark recessed niche cavity
    px(s, 8, 9, 12, 12, '#140b0c');
    px(s, 9, 19, 10, 2, '#2d1c1b');
    // Moss patches on boulder lip
    px(s, 4, 6, 5, 2, '#3f6212');
    px(s, 18, 5, 5, 2, '#4d7c0f');
  });

  // 7. Cổng Thành Cổ Loa Citadel Archway (72x92)
  const coloaGate = createOffscreenStamp(72, 92, (s) => {
    // Monumental battered laterite & dark granite piers
    px(s, 4, 26, 16, 66, '#2b1518');
    px(s, 6, 26, 6, 66, '#522526');
    px(s, 52, 26, 16, 66, '#2b1518');
    px(s, 54, 26, 6, 66, '#522526');
    // Stepped Cổ Loa spiral-citadel battlement arch lintel
    px(s, 14, 26, 44, 12, '#3b1c1f');
    px(s, 18, 30, 36, 10, '#241114');
    // Bronze Đông Sơn drum relief plaque on keystone
    px(s, 28, 22, 16, 12, '#78350f');
    px(s, 30, 24, 12, 8, '#b45309');
    px(s, 34, 26, 4, 4, '#fbbf24');
    // Tiered citadel parapet & upturned bronze-tipped eaves
    px(s, 0, 16, 72, 10, '#472122');
    px(s, 2, 13, 68, 4, '#703532');
    px(s, 10, 6, 52, 8, '#36191b');
    px(s, 22, 2, 28, 5, '#612d2b');
    px(s, 34, 0, 4, 3, '#d97706');
    // Crenellation teeth
    for (let cx = 6; cx <= 60; cx += 12) {
      px(s, cx, 11, 6, 3, '#7a3b36');
    }
  });

  act3Z2Cache = {
    trenchStakes,
    lateriteLoophole,
    shatteredCannon,
    fallenSoldier,
    bulletDeityStatue,
    herbNiche,
    coloaGate,
  };
  return act3Z2Cache;
}

function drawTatteredSiegeBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  const h = 40 + (seed % 8);
  // Charred ironwood flagpole
  px(ctx, bx - 3, by - 3, 6, 3, '#2b191b');
  px(ctx, bx - 1, by - h, 2, h, '#3b211d');
  px(ctx, bx - 1, by - h - 4, 2, 4, '#d97706');
  px(ctx, bx - 8, by - h + 3, 10, 2, '#78350f');

  // Whipping crimson-gold military cloth
  const len = 18 + (seed % 5);
  for (let i = 0; i < len; i += 2) {
    const wave = Math.round(Math.sin(time * 9.5 - i * 0.52 + seed) * (1.1 + i * 0.14));
    const pxX = bx - 2 - i;
    const pxY = by - h + 5 + wave + Math.floor(i * 0.14);
    const stripH = i > len - 6 ? 2 : i > len - 10 ? 4 : 6;
    px(ctx, pxX, pxY, 2, stripH, i % 4 === 0 ? '#7f1d1d' : '#991b1b');
    if (i < 12) {
      px(ctx, pxX, pxY, 2, 1, '#eab308'); // gold military border trim
    }
  }
}

function drawLateriteBrazier(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  px(ctx, bx - 5, by - 7, 10, 7, '#3b1b1a');
  px(ctx, bx - 6, by - 11, 12, 4, '#592824');
  px(ctx, bx - 7, by - 12, 14, 2, '#7c3830');

  const flick = Math.floor(time * 10 + (seed & 7)) % 3;
  const fH = 5 + flick;
  px(ctx, bx - 4, by - 13, 8, 2, '#c2410c');
  px(ctx, bx - 3, by - 12 - fH, 6, fH, '#f97316');
  px(ctx, bx - 1, by - 12 - Math.max(2, fH - 2), 2, Math.max(2, fH - 2), '#fde047');
  const sparkY = by - 18 - (Math.floor(time * 14 + seed) % 9);
  const sparkX = bx + Math.round(Math.sin(time * 4.5 + seed) * 2);
  px(ctx, sparkX, sparkY, 1, 1, '#fef08a');
}

function drawHerbNicheWithGlow(
  ctx: CanvasRenderingContext2D,
  cache: Act3Z2SpriteCache,
  x: number,
  baseY: number,
  seed: number,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  ctx.drawImage(cache.herbNiche, bx - 14, by - 24);
  // Swaying medicinal herb sprigs inside recessed niche + subtle emerald-gold glint
  const sway = Math.round(Math.sin(time * 2.5 + seed) * 1.1);
  px(ctx, bx - 3, by - 12, 1, 6, '#3f6212');
  px(ctx, bx - 4 + sway, by - 14, 3, 3, '#65a30d');
  px(ctx, bx + 2, by - 11, 1, 5, '#4d7c0f');
  px(ctx, bx + 1 + sway, by - 13, 3, 2, '#84cc16');
  const pulse = 0.5 + Math.sin(time * 3.8 + seed) * 0.5;
  if (pulse > 0.45) {
    px(ctx, bx - 1, by - 14, 2, 2, '#bef264');
  }
}

function drawColoaCitadelGate(
  ctx: CanvasRenderingContext2D,
  cache: Act3Z2SpriteCache,
  x: number,
  baseY: number,
  unlocked: boolean,
  time: number,
): void {
  const bx = Math.floor(x);
  const by = Math.floor(baseY);
  ctx.drawImage(cache.coloaGate, bx - 36, by - 92);

  if (unlocked) {
    // Open crimson-gold portal threshold & rising ash embers
    px(ctx, bx - 16, by - 56, 32, 56, 'rgba(217, 119, 6, 0.16)');
    px(ctx, bx - 11, by - 50, 22, 50, 'rgba(248, 113, 113, 0.14)');
    for (let m = 0; m < 5; m++) {
      const my = by - 6 - Math.floor((time * 20 + m * 10) % 44);
      px(ctx, bx - 9 + m * 4, my, 1, 2, m % 2 === 0 ? '#fde047' : '#fb923c');
    }
  } else {
    // Heavy bronze-studded fortress doors + crimson-iron seal chain
    px(ctx, bx - 16, by - 56, 32, 56, '#1f0e11');
    px(ctx, bx - 15, by - 54, 14, 52, '#36191d');
    px(ctx, bx + 1, by - 54, 14, 52, '#36191d');
    px(ctx, bx - 16, by - 34, 32, 3, '#78350f');
    px(ctx, bx - 16, by - 16, 32, 3, '#78350f');
    // Bronze door studs
    for (let sy = 48; sy >= 10; sy -= 12) {
      px(ctx, bx - 11, by - sy, 2, 2, '#b45309');
      px(ctx, bx + 9, by - sy, 2, 2, '#b45309');
    }
    px(ctx, bx - 3, by - 36, 6, 6, '#991b1b');
  }

  // Twin flanking siege braziers
  drawLateriteBrazier(ctx, bx - 30, by, 981, time);
  drawLateriteBrazier(ctx, bx + 30, by, 982, time);
}

/**
 * Chunked zero-GC environmental props & landmarks for Act 3 Zone 2 (act3_ngoai_vi).
 */
export function renderAct3Zone2WorldDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  animTime: number,
  coloaUnlocked = false,
): void {
  const cache = getAct3Z2SpriteCache();
  if (!cache) return;

  const viewL = cameraX - 110;
  const viewR = cameraX + viewW + 110;
  const viewT = cameraY - 100;
  const viewB = cameraY + viewH + 100;

  if (300 < viewT - 110 || 300 > viewB + 110) return;

  // Guaranteed solid ground (y = 300) approach & arena flank stretches
  const groundSegments: ReadonlyArray<readonly [number, number]> = [
    [60, 620],
    [4720, 5600],
    [5940, 6280],
    [6820, 7600],
    [8740, 9940],
  ];
  for (let i = 0; i < groundSegments.length; i++) {
    const [gs, ge] = groundSegments[i];
    if (ge < viewL || gs > viewR) continue;
    const sx0 = Math.max(gs, Math.floor(viewL / 16) * 16);
    const sx1 = Math.min(ge, Math.ceil(viewR / 16) * 16);
    for (let x = sx0; x < sx1; x += 16) {
      px(ctx, x, 300, 15, 3, '#45201d');
      px(ctx, x + 1, 300, 12, 1, '#753932');
    }
  }

  // 1. Entry siege works & Lư Hương 1 flanks (x = 420, y = 300)
  if (viewR >= 60 && viewL <= 600) {
    if (140 >= viewL && 140 <= viewR) ctx.drawImage(cache.trenchStakes, 140 - 18, 300 - 24);
    if (230 >= viewL && 230 <= viewR) ctx.drawImage(cache.shatteredCannon, 230 - 22, 300 - 28);
    if (310 >= viewL && 310 <= viewR) drawTatteredSiegeBanner(ctx, 310, 300, 31, animTime);
    if (370 >= viewL && 370 <= viewR) drawLateriteBrazier(ctx, 370, 300, 37, animTime);
    if (470 >= viewL && 470 <= viewR) drawLateriteBrazier(ctx, 470, 300, 47, animTime);
    if (535 >= viewL && 535 <= viewR) ctx.drawImage(cache.fallenSoldier, 535 - 14, 300 - 22);
  }

  // 2. Mid-map Laterite Bastion Mini-Boss flanks (4780..5540)
  if (viewR >= 4720 && viewL <= 5600) {
    if (4755 >= viewL && 4755 <= viewR) ctx.drawImage(cache.lateriteLoophole, 4755 - 22, 300 - 32);
    if (4810 >= viewL && 4810 <= viewR) drawTatteredSiegeBanner(ctx, 4810, 300, 48, animTime);
    if (5525 >= viewL && 5525 <= viewR) drawTatteredSiegeBanner(ctx, 5525, 300, 55, animTime);
    if (5575 >= viewL && 5575 <= viewR) ctx.drawImage(cache.lateriteLoophole, 5575 - 22, 300 - 32);
  }

  // 3. Lư Hương 2 approach & flanks (x = 6120, y = 300)
  if (viewR >= 5940 && viewL <= 6280) {
    if (5985 >= viewL && 5985 <= viewR) ctx.drawImage(cache.bulletDeityStatue, 5985 - 17, 300 - 32);
    if (6045 >= viewL && 6045 <= viewR) drawHerbNicheWithGlow(ctx, cache, 6045, 300, 60, animTime);
    if (6075 >= viewL && 6075 <= viewR) drawLateriteBrazier(ctx, 6075, 300, 61, animTime);
    if (6165 >= viewL && 6165 <= viewR) drawLateriteBrazier(ctx, 6165, 300, 62, animTime);
    if (6225 >= viewL && 6225 <= viewR) ctx.drawImage(cache.fallenSoldier, 6225 - 14, 300 - 22);
  }

  // 4. Lê Thanh Hà clearing borders (6840..7580)
  if (viewR >= 6820 && viewL <= 7600) {
    if (6845 >= viewL && 6845 <= viewR) drawTatteredSiegeBanner(ctx, 6845, 300, 68, animTime);
    if (6875 >= viewL && 6875 <= viewR) ctx.drawImage(cache.bulletDeityStatue, 6875 - 17, 300 - 32);
    if (6910 >= viewL && 6910 <= viewR) drawHerbNicheWithGlow(ctx, cache, 6910, 300, 69, animTime);
    if (7525 >= viewL && 7525 <= viewR) ctx.drawImage(cache.fallenSoldier, 7525 - 14, 300 - 22);
    if (7565 >= viewL && 7565 <= viewR) ctx.drawImage(cache.bulletDeityStatue, 7565 - 17, 300 - 32);
    if (7590 >= viewL && 7590 <= viewR) drawTatteredSiegeBanner(ctx, 7590, 300, 75, animTime);
  }

  // 5. Thiết Giáp Thủ Thành Cổ Loa plaza flanks (8760..9660)
  if (viewR >= 8740 && viewL <= 9700) {
    if (8770 >= viewL && 8770 <= viewR) drawTatteredSiegeBanner(ctx, 8770, 300, 87, animTime);
    if (8805 >= viewL && 8805 <= viewR) ctx.drawImage(cache.shatteredCannon, 8805 - 22, 300 - 28);
    if (8845 >= viewL && 8845 <= viewR) drawLateriteBrazier(ctx, 8845, 300, 88, animTime);
    if (9585 >= viewL && 9585 <= viewR) drawLateriteBrazier(ctx, 9585, 300, 95, animTime);
    if (9625 >= viewL && 9625 <= viewR) ctx.drawImage(cache.shatteredCannon, 9625 - 22, 300 - 28);
    if (9660 >= viewL && 9660 <= viewR) drawTatteredSiegeBanner(ctx, 9660, 300, 96, animTime);
  }

  // 6. Cổng Thành Cổ Loa monumental gate (x = 9840, y = 300)
  if (9840 >= viewL - 60 && 9840 <= viewR + 60) {
    if (9770 >= viewL && 9770 <= viewR) ctx.drawImage(cache.lateriteLoophole, 9770 - 22, 300 - 32);
    drawColoaCitadelGate(ctx, cache, 9840, 300, coloaUnlocked, animTime);
    if (9910 >= viewL && 9910 <= viewR) ctx.drawImage(cache.lateriteLoophole, 9910 - 22, 300 - 32);
  }
}

/**
 * Tailored platform surface accents & grounded battlefield props for Act 3 Zone 2 (act3_ngoai_vi):
 * earthen trench stakes (chiến hào, y = 352), laterite stone bastions & loopholes
 * (công sự đá ong, y = 228 / 184 / 148), shattered bronze cannons, fallen soldiers with
 * rusted flintlocks, bullet-riddled deity statues, tattered banners, and hidden herb niches.
 */
export function renderAct3Zone2PlatformAccents(
  ctx: CanvasRenderingContext2D,
  platforms: readonly Platform[],
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  animTime: number,
): void {
  const cache = getAct3Z2SpriteCache();
  if (!cache) return;

  const viewL = cameraX - 50;
  const viewR = cameraX + viewW + 50;
  const viewT = cameraY - 60;
  const viewB = cameraY + viewH + 60;

  for (let i = 0; i < platforms.length; i++) {
    const p = platforms[i];
    if (p.x + p.w < viewL || p.x > viewR || p.y + p.h < viewT || p.y > viewB) continue;
    const fx = Math.floor(p.x);
    const fy = Math.floor(p.y);
    const fw = Math.floor(p.w);
    const fh = Math.floor(p.h);
    const midX = fx + fw * 0.5;
    const seed = hash2i(fx, fy + 320);

    const isTrench = fy >= 332;
    const isBastion = fy <= 250;

    if (isTrench) {
      // Earthen trench floor trim & mud parapet
      for (let tx = fx; tx < fx + fw; tx += 14) {
        const w = Math.min(14, fx + fw - tx);
        px(ctx, tx, fy, w, 2, '#5c3b29');
        px(ctx, tx, fy + 2, w, 3, '#331f16');
      }
      // Trench stakes, fallen soldiers with flintlocks, herb niches & ember braziers
      if (fw >= 70) {
        ctx.drawImage(cache.trenchStakes, fx + 22 - 18, fy - 24);
      }
      if (fw >= 140) {
        const midSpot = fx + Math.floor(fw * 0.52);
        if ((seed & 3) === 0) {
          drawHerbNicheWithGlow(ctx, cache, midSpot, fy, seed, animTime);
        } else {
          ctx.drawImage(cache.fallenSoldier, midSpot - 14, fy - 22);
        }
      }
      if (fw >= 220) {
        drawLateriteBrazier(ctx, fx + fw - 28, fy, seed + 5, animTime);
      }
    } else if (isBastion) {
      // Laterite stone bastion masonry trim (công sự đá ong)
      for (let bx = fx; bx < fx + fw; bx += 14) {
        const w = Math.min(14, fx + fw - bx);
        px(ctx, bx, fy, w, 2, '#8f4035');
        px(ctx, bx, fy + 2, w, 3, '#4f201c');
        if (w >= 8 && (hash2i(bx, fy) & 3) === 0) {
          px(ctx, bx + 3, fy + 2, 3, 2, '#2d110f');
        }
      }
      // Keep mid-boss center clear while dressing bastion parapets
      const inMidBossCenter = midX > 4880 && midX < 5440;
      if (!inMidBossCenter) {
        if (fw >= 90) {
          ctx.drawImage(cache.lateriteLoophole, fx + 26 - 22, fy - 32);
        }
        if (fw >= 150) {
          if ((seed & 1) === 0) {
            ctx.drawImage(cache.shatteredCannon, fx + fw - 34 - 22, fy - 28);
          } else {
            drawTatteredSiegeBanner(ctx, fx + fw - 26, fy, seed, animTime);
          }
        }
        if (fw >= 230) {
          drawLateriteBrazier(ctx, fx + Math.floor(fw * 0.5), fy, seed + 11, animTime);
        }
      }
    } else {
      // Ground-level approaches & bridges (around y = 300)
      for (let gx = fx; gx < fx + fw; gx += 14) {
        const w = Math.min(14, fx + fw - gx);
        px(ctx, gx, fy, w, 2, '#733830');
        px(ctx, gx, fy + 2, w, 2, '#3d1c19');
      }
      const nearSafeArena =
        Math.abs(midX - 420) < 90 ||
        (midX >= 4760 && midX <= 5560) ||
        Math.abs(midX - 6120) < 90 ||
        (midX >= 6840 && midX <= 7580) ||
        (midX >= 8760 && midX <= 9880);
      if (!nearSafeArena && fh >= 16) {
        for (let pxX = fx + 44; pxX < fx + fw - 44; pxX += 150) {
          const pSeed = hash2i(pxX, fy + 330);
          const roll = hash01(pSeed, 4);
          if (roll < 0.25) {
            ctx.drawImage(cache.trenchStakes, pxX - 18, fy - 24);
          } else if (roll < 0.48) {
            ctx.drawImage(cache.fallenSoldier, pxX - 14, fy - 22);
          } else if (roll < 0.68) {
            ctx.drawImage(cache.bulletDeityStatue, pxX - 17, fy - 32);
          } else if (roll < 0.84) {
            drawTatteredSiegeBanner(ctx, pxX, fy, pSeed, animTime);
          } else {
            drawHerbNicheWithGlow(ctx, cache, pxX, fy, pSeed, animTime);
          }
        }
      }
    }
  }
}

// ============================================================================
// PUBLIC ENTRYPOINT
// ============================================================================

export function drawZoneEnvironmentalDetails(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  const prevSmooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;

  const map = state.currentMap as string;
  if (map === 'main') {
    drawAct1MainDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'watchtower') {
    drawAct1WatchtowerDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'crypt') {
    drawAct1CryptDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_tan_vien') {
    drawAct2TanVienDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_tram_thuy') {
    drawAct2TramThuyDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_bach_dang') {
    drawAct2BachDangDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_thach_cam_dong') {
    drawAct2ThachCamDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_rung_thieng') {
    drawAct2RungThiengDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_mo_co') {
    drawAct2MoCoDetails(ctx, cameraX, cameraY, viewW, viewH, time);
  } else if (map === 'act2_dinh_tan_vien') {
    const z5State = state as RenderContextState & {
      z5ShortcutUnlocked?: boolean;
      dinhTanVienShortcutUnlocked?: boolean;
    };
    const shortcutUnlocked = Boolean(
      z5State.z5ShortcutUnlocked ?? z5State.dinhTanVienShortcutUnlocked ?? false,
    );
    renderZone5WorldDetails(ctx, cameraX, cameraY, viewW, viewH, time, shortcutUnlocked);
  } else if (map === 'act3_thon_nho') {
    const z1State = state as RenderContextState & {
      congThanhCoUnlocked?: boolean;
      act3Z1GateUnlocked?: boolean;
    };
    const unlocked = Boolean(z1State.congThanhCoUnlocked ?? z1State.act3Z1GateUnlocked ?? false);
    renderAct3Zone1WorldDetails(ctx, cameraX, cameraY, viewW, viewH, time, unlocked);
    if (state.platforms) {
      renderAct3Zone1PlatformAccents(ctx, state.platforms, cameraX, cameraY, viewW, viewH, time);
    }
  } else if (map === 'act3_ngoai_vi') {
    const z2State = state as RenderContextState & {
      coloaUnlocked?: boolean;
      coLoaGateUnlocked?: boolean;
      act3Z2GateUnlocked?: boolean;
    };
    const unlocked = Boolean(
      z2State.coloaUnlocked ?? z2State.coLoaGateUnlocked ?? z2State.act3Z2GateUnlocked ?? false,
    );
    renderAct3Zone2WorldDetails(ctx, cameraX, cameraY, viewW, viewH, time, unlocked);
    if (state.platforms) {
      renderAct3Zone2PlatformAccents(ctx, state.platforms, cameraX, cameraY, viewW, viewH, time);
    }
  }

  ctx.imageSmoothingEnabled = prevSmooth;
}

import {
  clamp01,
  makeRng,
  pxDisc,
  pxLightningBolt,
  pxRect,
  pxShockRing,
  pxSlashArc,
  pxStarburst,
} from './pixelVfxCore';
import { ACT2_Z3_ARENA_FLOOR_Y } from '../constants';
import type { RenderContextState } from '../pixelSprites';
import type { Projectile } from '../types';

const DEFAULT_CULL_MARGIN = 84;

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 1;
}

/** Draw a crisp integer-snapped pixel line/segment between two world points. */
function pxLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  thickness: number,
  color: string,
): void {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
  const t = Math.max(1, Math.round(thickness));
  const half = Math.floor(t * 0.5);
  ctx.fillStyle = color;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const px = Math.floor(x0 + dx * u) - half;
    const py = Math.floor(y0 + dy * u) - half;
    ctx.fillRect(px, py, t, t);
  }
}

/**
 * Draw a crisp pixel-snapped rotated arrow/spear without canvas blur.
 * Plots outline, shaft, fletching, and pointed head along (cos, sin).
 */
function pxOrientedArrow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  angle: number,
  length: number,
  headSize: number,
  outlineCol: string,
  shaftCol: string,
  headCol: string,
  tipCol: string,
  fletchCol?: string,
): void {
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const nx = -sa;
  const ny = ca;
  const halfLen = length * 0.5;

  const sx = cx - ca * halfLen;
  const sy = cy - sa * halfLen;
  const ex = cx + ca * halfLen;
  const ey = cy + sa * halfLen;

  // Dark crisp silhouette shaft + barbed head outline
  pxLine(ctx, sx - ca, sy - sa, ex + ca, ey + sa, 3, outlineCol);
  const headBaseX = ex - ca * headSize;
  const headBaseY = ey - sa * headSize;
  pxLine(
    ctx,
    headBaseX + nx * 2.5,
    headBaseY + ny * 2.5,
    ex + ca * 1.2,
    ey + sa * 1.2,
    2,
    outlineCol,
  );
  pxLine(
    ctx,
    headBaseX - nx * 2.5,
    headBaseY - ny * 2.5,
    ex + ca * 1.2,
    ey + sa * 1.2,
    2,
    outlineCol,
  );

  // Inner shaft
  pxLine(ctx, sx, sy, headBaseX, headBaseY, 1.4, shaftCol);

  // Fletching feathers at tail
  if (fletchCol) {
    const f0x = sx + ca * 1;
    const f0y = sy + sa * 1;
    const f1x = sx + ca * 4;
    const f1y = sy + sa * 4;
    pxLine(ctx, f0x + nx * 2, f0y + ny * 2, f1x + nx * 1, f1y + ny * 1, 1, fletchCol);
    pxLine(ctx, f0x - nx * 2, f0y - ny * 2, f1x - nx * 1, f1y - ny * 1, 1, fletchCol);
  }

  // Metallic / elemental arrowhead + gleaming tip
  pxLine(
    ctx,
    headBaseX + nx * 1.5,
    headBaseY + ny * 1.5,
    ex,
    ey,
    1.5,
    headCol,
  );
  pxLine(
    ctx,
    headBaseX - nx * 1.5,
    headBaseY - ny * 1.5,
    ex,
    ey,
    1.5,
    headCol,
  );
  pxLine(ctx, headBaseX, headBaseY, ex, ey, 2, headCol);
  pxRect(ctx, ex - 1, ey - 1, 2, 2, tipCol);
}

/** Jagged pixel wave crest shared by ground waves and surging tidal blasts. */
function drawJaggedPixelWave(
  ctx: CanvasRenderingContext2D,
  proj: Projectile,
  time: number,
  seed: number,
  outlineCol: string,
  bodyCol: string,
  midCol: string,
  crestCol: string,
  sprayCol: string,
  spikeHeight: number,
): void {
  const dir = proj.vx >= 0 ? 1 : -1;
  const x = Math.floor(proj.x);
  const y = Math.floor(proj.y);
  const w = Math.max(8, Math.round(proj.w));
  const h = Math.max(8, Math.round(proj.h));

  // Base dark silhouette & body
  pxRect(ctx, x, y + 3, w, h - 3, outlineCol);
  pxRect(ctx, x + 1, y + 2, Math.max(4, w - 2), Math.max(3, h - 3), bodyCol);
  pxRect(ctx, x + 2, y + 1, Math.max(3, w - 4), Math.max(2, Math.floor(h * 0.55)), midCol);

  // Stepped jagged crest tongues along top edge
  const colStep = 3;
  const rng = makeRng(seed + Math.floor(time * 18));
  for (let ox = 1; ox < w - 2; ox += colStep) {
    const wavePhase = Math.sin(time * 24 + ox * 0.45 * dir + seed);
    const toothH = Math.max(1, Math.round((0.45 + 0.55 * Math.abs(wavePhase)) * spikeHeight));
    const tx = x + ox;
    const ty = y - toothH + 2;
    pxRect(ctx, tx, ty, 2, toothH + 2, midCol);
    pxRect(ctx, tx, ty, 2, Math.max(1, Math.floor(toothH * 0.65)), crestCol);
    if (rng() > 0.58) {
      pxRect(ctx, tx - dir * 1, ty - 2 - Math.floor(rng() * 3), 2, 2, sprayCol);
    }
  }

  // Leading curling crest lip
  const leadX = dir > 0 ? x + w - 4 : x;
  pxRect(ctx, leadX, y - 1, 4, 3, crestCol);
  pxRect(ctx, leadX + (dir > 0 ? 2 : -1), y - 2, 2, 2, sprayCol);
}

/** Draw a flickering pixel Daoist paper talisman with glowing cinnabar strokes. */
function drawPixelTalisman(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  borderCol: string,
  paperCol: string,
  glowCol: string,
  runeCol: string,
  time: number,
  seed: number,
): void {
  const flutter = Math.round(Math.sin(time * 28 + seed) * 1.2);
  const hw = Math.floor(w * 0.5);
  const hh = Math.floor(h * 0.5);

  // Outer crimson/shadow rim
  pxRect(ctx, cx - hw, cy - hh + flutter, w, h, borderCol);
  // Aged gold/vermilion talisman parchment
  pxRect(ctx, cx - hw + 1, cy - hh + 1 + flutter, Math.max(2, w - 2), Math.max(2, h - 2), paperCol);
  // Inner radiant highlight
  pxRect(ctx, cx - hw + 2, cy - hh + 2 + flutter, Math.max(2, w - 4), Math.max(2, h - 4), glowCol);

  // Crisp calligraphic Daoist sigil strokes
  pxRect(ctx, cx - Math.max(2, hw - 3), cy - 2 + flutter, Math.max(4, w - 6), 1, runeCol);
  pxRect(ctx, cx - 1, cy - hh + 2 + flutter, 2, Math.max(4, h - 4), runeCol);
  pxRect(ctx, cx - 2, cy + 1 + flutter, 4, 1, runeCol);
}

/** Draw an individual projectile with bespoke multi-layered pixel art. */
function drawSingleProjectile(
  ctx: CanvasRenderingContext2D,
  proj: Projectile,
  time: number,
): void {
  const cx = Math.floor(proj.x + proj.w * 0.5);
  const cy = Math.floor(proj.y + proj.h * 0.5);
  const dir = proj.vx >= 0 ? 1 : -1;
  const seed = hashString(proj.id);
  const lifeRatio = clamp01(proj.life / Math.max(0.01, proj.maxLife));
  const ang =
    Math.abs(proj.vx) > 0.5 || Math.abs(proj.vy) > 0.5
      ? Math.atan2(proj.vy, proj.vx)
      : dir > 0
        ? 0
        : Math.PI;

  switch (proj.kind) {
    // -----------------------------------------------------------------------
    // 1. BULLETS (flintlock_bullet, enemy_flintlock_bullet, heavy_slug)
    // -----------------------------------------------------------------------
    case 'flintlock_bullet': {
      const isReflected = proj.reflected;
      const trailCol = isReflected ? '#67e8f9' : '#f59e0b';
      const coreCol = isReflected ? '#cffafe' : '#fde68a';
      // Tapered spark & gunsmoke tail
      for (let i = 1; i <= 4; i++) {
        const tx = cx - dir * (i * 4);
        const ty = cy + (i % 2 === 0 ? -1 : 0);
        pxRect(ctx, tx - 1, ty, 3, 2, i <= 2 ? trailCol : '#78716c');
      }
      // Elongated slug silhouette + molten core
      pxRect(ctx, cx - 4, cy - 2, 8, 4, '#1a110e');
      pxRect(ctx, cx - 3, cy - 1, 6, 2, coreCol);
      pxRect(ctx, cx + dir * 2, cy - 1, 2, 2, '#ffffff');
      pxStarburst(ctx, cx + dir * 3, cy, 4, 1, '#ffffff', trailCol);
      break;
    }

    case 'enemy_flintlock_bullet': {
      const isEnemy = !proj.reflected;
      const outerCol = isEnemy ? '#c2410c' : '#eab308';
      const midCol = isEnemy ? '#ff7b3b' : '#fef08a';
      // Gunpowder smoke & ember trail
      for (let i = 1; i <= 4; i++) {
        const tx = cx - dir * (i * 4);
        pxRect(ctx, tx - 1, cy - (i % 2), 3, 2, i <= 2 ? midCol : '#6b5e57');
      }
      pxRect(ctx, cx - 4, cy - 2, 8, 4, '#21090c');
      pxRect(ctx, cx - 3, cy - 1, 6, 2, outerCol);
      pxRect(ctx, cx - 1, cy - 1, 4, 2, midCol);
      pxRect(ctx, cx + dir * 2, cy - 1, 2, 2, '#ffffff');
      pxStarburst(ctx, cx + dir * 3, cy, 4, 1, '#ffffff', midCol);
      break;
    }

    case 'heavy_slug': {
      // Billowing pixel gunsmoke puffs behind slug
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.55;
      pxDisc(ctx, cx - dir * 8, cy, 3, '#8c8882');
      ctx.globalAlpha = prevAlpha * 0.32;
      pxDisc(ctx, cx - dir * 15, cy - 1, 4, '#57534e');
      ctx.globalAlpha = prevAlpha;

      // Trailing sparks
      const rng = makeRng(seed + Math.floor(time * 24));
      for (let s = 0; s < 3; s++) {
        const sx = cx - dir * (5 + s * 4);
        const sy = cy + Math.round((rng() - 0.5) * 6);
        pxRect(ctx, sx, sy, 2, 2, s === 0 ? '#ffd966' : '#f97316');
      }

      // Elongated blazing molten lead slug
      pxDisc(ctx, cx, cy, 4, '#1a110e');
      pxRect(ctx, cx - 5, cy - 3, 10, 6, '#1a110e');
      pxRect(ctx, cx - 4, cy - 2, 8, 4, '#e6581c');
      pxRect(ctx, cx - 2, cy - 2, 5, 4, '#ffd966');
      pxStarburst(ctx, cx + dir * 2, cy, 5, 1, '#ffffff', '#fbbf24');
      break;
    }

    // -----------------------------------------------------------------------
    // 2. ARROWS & STAKES
    // -----------------------------------------------------------------------
    case 'player_arrow': {
      pxOrientedArrow(
        ctx,
        cx,
        cy,
        ang,
        14,
        4,
        '#120e0b',
        '#d4a464',
        '#cbd5e1',
        '#ffffff',
        '#f5ebd6',
      );
      // Wind-slip trailing pixel
      const tx = cx - Math.cos(ang) * 9;
      const ty = cy - Math.sin(ang) * 9;
      pxRect(ctx, tx, ty, 2, 1, 'rgba(245, 235, 214, 0.55)');
      break;
    }

    case 'player_heavy_arrow': {
      // Subtle jade slipstream trail
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      for (let i = 1; i <= 3; i++) {
        pxRect(
          ctx,
          cx - ca * (9 + i * 4),
          cy - sa * (9 + i * 4) + ((i % 2 === 0 ? 1 : -1) * 1),
          2,
          2,
          i === 1 ? '#6ee7b7' : '#059669',
        );
      }
      pxOrientedArrow(
        ctx,
        cx,
        cy,
        ang,
        18,
        5,
        '#0c1a14',
        '#92b886',
        '#a7f3d0',
        '#ffffff',
        '#bbf7d0',
      );
      pxStarburst(ctx, cx + ca * 8, cy + sa * 8, 3, 1, '#ffffff', '#34d399');
      break;
    }

    case 'fire_arrow': {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const shaftCol = proj.reflected ? '#ffe994' : '#c79a63';
      const flameCol = proj.reflected ? '#ffd24d' : '#ff5e24';
      const tipCol = proj.reflected ? '#ffffff' : '#fff7cc';
      const fletchCol = proj.reflected ? '#fef08a' : '#d92626';

      // Flickering fire-spark trail behind arrow
      const rng = makeRng(seed + Math.floor(time * 22));
      for (let i = 0; i < 3; i++) {
        const fx = cx - ca * (7 + i * 4) + (rng() - 0.5) * 3;
        const fy = cy - sa * (7 + i * 4) - i + (rng() - 0.5) * 3;
        pxRect(ctx, fx, fy, 2, 2, i === 0 ? tipCol : flameCol);
      }

      pxOrientedArrow(ctx, cx, cy, ang, 14, 4, '#140b18', shaftCol, flameCol, tipCol, fletchCol);
      pxStarburst(ctx, cx + ca * 6, cy + sa * 6, 4, 1, tipCol, flameCol);
      break;
    }

    case 'black_flame_arrow': {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const shaftCol = proj.reflected ? '#ffe994' : '#b57cff';
      const flameCol = proj.reflected ? '#facc15' : '#8b2cf5';
      const tipCol = proj.reflected ? '#ffffff' : '#f2d9ff';
      const fletchCol = proj.reflected ? '#fde047' : '#30104a';

      const rng = makeRng(seed + Math.floor(time * 24));
      for (let i = 0; i < 4; i++) {
        const fx = cx - ca * (7 + i * 3.5) + (rng() - 0.5) * 3;
        const fy = cy - sa * (7 + i * 3.5) + (rng() - 0.5) * 3;
        pxRect(ctx, fx, fy, 2, 2, i === 0 ? tipCol : i < 3 ? flameCol : '#1e0930');
      }

      pxOrientedArrow(ctx, cx, cy, ang, 15, 4, '#110618', shaftCol, flameCol, tipCol, fletchCol);
      pxStarburst(ctx, cx + ca * 6, cy + sa * 6, 4, 1, tipCol, flameCol);
      break;
    }

    case 'poison_stake_arrow': {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const shaftCol = proj.reflected ? '#fde047' : '#34d399';
      const tipCol = proj.reflected ? '#ffffff' : '#a7f3d0';
      pxOrientedArrow(ctx, cx, cy, ang, 15, 4, '#062018', shaftCol, shaftCol, tipCol, '#065f46');

      // Dripping toxic Hắc Thủy droplets
      const drip = Math.floor((time * 16 + seed) % 4);
      pxRect(ctx, cx + ca * 4, cy + sa * 4 + 2 + drip, 2, 2, proj.reflected ? '#fef08a' : '#2dd4bf');
      pxRect(ctx, cx - ca * 5, cy - sa * 5 + 1, 2, 2, proj.reflected ? '#fde047' : '#10b981');
      break;
    }

    case 'thorn_spike': {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      pxOrientedArrow(ctx, cx, cy, ang, 14, 5, '#1c0f0d', '#5c3828', '#84cc16', '#d9f99d', '#3f2419');
      // Jagged lateral thorn barbs
      pxRect(ctx, cx - ca * 2 - sa * 2, cy - sa * 2 + ca * 2, 2, 2, '#3b211a');
      pxRect(ctx, cx - ca * 2 + sa * 2, cy - sa * 2 - ca * 2, 2, 2, '#3b211a');
      break;
    }

    // -----------------------------------------------------------------------
    // 3. METEORS & ORBS (thuy_tinh_meteor, hac_thuy_orb, spirit_wisp, acoustic_echo_orb, ember_bomb)
    // -----------------------------------------------------------------------
    case 'thuy_tinh_meteor': {
      const isSuspended = proj.vy <= 15;
      const pulse = 0.72 + Math.sin(time * 22 + proj.x * 0.09) * 0.28;
      const rng = makeRng(seed + Math.floor(time * 20));

      // Ground target pixel crosshair & ripple when suspended above Arena Floor
      if (isSuspended) {
        const floorY = ACT2_Z3_ARENA_FLOOR_Y - 2;
        const ringCol = Math.floor(time * 16) % 2 === 0 ? '#22d3ee' : '#a5f3fc';
        pxShockRing(ctx, cx, floorY, 13, 4, '#083344', 2);
        pxShockRing(ctx, cx, floorY, 12, 3, ringCol, 1);
        // Inner crosshair ticks
        pxRect(ctx, cx - 5, floorY, 10, 1, '#cffafe');
        pxRect(ctx, cx, floorY - 2, 1, 5, '#cffafe');
        // Vertical pixel guide droplets descending toward impact point
        for (let gy = cy + 10; gy < floorY - 4; gy += 8) {
          const dropOff = Math.floor((time * 40 + gy) % 6);
          if (gy + dropOff < floorY - 4) {
            pxRect(ctx, cx, gy + dropOff, 1, 3, 'rgba(165, 243, 252, 0.55)');
          }
        }
      }

      // Trailing turbulent pixel water-lightning tail opposite motion
      const tailDx = isSuspended ? 0 : -Math.sign(proj.vx) * 0.4;
      const tailDy = isSuspended ? -1 : -1;
      for (let t = 1; t <= 5; t++) {
        const tx = cx + tailDx * t * 4 + (rng() - 0.5) * 5;
        const ty = cy + tailDy * t * 4 + (rng() - 0.5) * 3;
        const sz = Math.max(1, 4 - Math.floor(t * 0.6));
        pxRect(ctx, tx - 1, ty - 1, sz + 1, sz + 1, '#083344');
        pxRect(ctx, tx, ty, sz, sz, t <= 2 ? '#67e8f9' : '#0891b2');
      }

      // Jagged multi-layered water-lightning comet head (NO plain circle!)
      pxDisc(ctx, cx, cy, 8, '#04242b');
      // Jagged outer spike crown rotating around comet core
      for (let k = 0; k < 6; k++) {
        const sa = time * 8 + (k * Math.PI) / 3 + seed;
        const sx = cx + Math.cos(sa) * 8;
        const sy = cy + Math.sin(sa) * 8;
        pxRect(ctx, sx - 1, sy - 1, 3, 3, k % 2 === 0 ? '#06b6d4' : '#22d3ee');
      }
      pxDisc(ctx, cx, cy, 6, '#0891b2');
      pxDisc(ctx, cx, cy, 4, '#22d3ee');

      // Crackling miniature lightning arc across the meteor core
      const boltAngle = time * 12 + seed;
      pxLightningBolt(
        ctx,
        cx - Math.cos(boltAngle) * 7,
        cy - Math.sin(boltAngle) * 7,
        cx + Math.cos(boltAngle) * 7,
        cy + Math.sin(boltAngle) * 7,
        2.5,
        seed + Math.floor(time * 24),
        '#06b6d4',
        '#ffffff',
        1,
      );
      pxStarburst(ctx, cx, cy, Math.round(5 + pulse * 2), 2, '#ffffff', '#a5f3fc');
      break;
    }

    case 'hac_thuy_orb': {
      const isRefl = proj.reflected;
      const rimCol = isRefl ? '#713f12' : '#042424';
      const midCol = isRefl ? '#eab308' : '#0d9488';
      const brightCol = isRefl ? '#fef08a' : '#2dd4bf';
      const coreCol = isRefl ? '#ffffff' : '#ccfbf1';

      // Swirling cursed aura spikes (pixel-snapped, non-circular silhouette)
      pxDisc(ctx, cx, cy, 6, rimCol);
      for (let k = 0; k < 4; k++) {
        const sa = time * 7 + (k * Math.PI) / 2 + seed;
        const sx = cx + Math.cos(sa) * 6;
        const sy = cy + Math.sin(sa) * 6;
        pxRect(ctx, sx - 1, sy - 1, 3, 3, brightCol);
      }
      pxDisc(ctx, cx, cy, 4, midCol);
      // Cursed inner eye / rune core
      pxRect(ctx, cx - 2, cy - 2, 4, 4, brightCol);
      pxRect(ctx, cx - 1, cy - 1, 2, 2, coreCol);
      // Trailing corrosive droplet
      pxRect(ctx, cx - dir * 6, cy + 2, 2, 3, midCol);
      pxRect(ctx, cx - dir * 9, cy + 1, 2, 2, brightCol);
      break;
    }

    case 'spirit_wisp': {
      const isRefl = proj.reflected;
      const rimCol = isRefl ? '#422006' : '#160821';
      const outerCol = isRefl ? '#eab308' : '#7e22ce';
      const midCol = isRefl ? '#fde047' : '#a84dff';
      const coreCol = isRefl ? '#ffffff' : '#f2d9ff';
      const flutter = Math.round(Math.sin(time * 18 + seed) * 1.5);

      // Ghostly trailing wisp tail
      pxDisc(ctx, cx - dir * 5, cy + flutter, 3, rimCol);
      pxRect(ctx, cx - dir * 7, cy - 1 + flutter, 3, 2, outerCol);
      pxRect(ctx, cx - dir * 10, cy + flutter, 2, 2, midCol);

      // Spectral teardrop flame head
      pxDisc(ctx, cx, cy, 5, rimCol);
      pxRect(ctx, cx - 2, cy - 6 + flutter, 4, 3, outerCol);
      pxDisc(ctx, cx, cy, 3, midCol);
      // Eerie spirit eye slit
      pxRect(ctx, cx - 1, cy - 1, 3, 2, coreCol);
      pxRect(ctx, cx, cy - 1, 1, 1, '#ffffff');
      break;
    }

    case 'acoustic_echo_orb': {
      const noteIdx = proj.acousticNote ?? 0;
      const noteCols = ['#38bdf8', '#2dd4bf', '#fde047', '#a78bfa', '#67e8f9'];
      const accent = noteCols[Math.abs(noteIdx) % noteCols.length];
      const ringRadius = 7 + Math.round(Math.sin(time * 22 + seed) * 1.5);

      // Expanding pixel harmonic shock ring
      pxShockRing(ctx, cx, cy, ringRadius, ringRadius, accent, 1);

      // Faceted octagonal pixel crystal core
      pxRect(ctx, cx - 4, cy - 2, 8, 4, '#082f49');
      pxRect(ctx, cx - 2, cy - 4, 4, 8, '#082f49');
      pxRect(ctx, cx - 3, cy - 2, 6, 4, '#0ea5e9');
      pxRect(ctx, cx - 2, cy - 3, 4, 6, '#38bdf8');
      pxStarburst(ctx, cx, cy, 5, 1, '#ffffff', '#bae6fd');
      break;
    }

    case 'ember_bomb': {
      const rng = makeRng(seed + Math.floor(time * 24));
      // Trailing sparks & ash
      for (let i = 1; i <= 3; i++) {
        pxRect(
          ctx,
          cx - dir * i * 3 + (rng() - 0.5) * 3,
          cy - i * 2 + (rng() - 0.5) * 3,
          2,
          2,
          i === 1 ? '#fef08a' : '#f97316',
        );
      }
      // Faceted iron-clay grenade shell with molten cracks
      pxDisc(ctx, cx, cy, 5, '#291512');
      pxRect(ctx, cx - 5, cy - 1, 10, 2, '#44241e');
      pxDisc(ctx, cx, cy, 3, '#ea580c');
      pxRect(ctx, cx - 1, cy - 1, 2, 2, '#fef08a');
      // Sputtering fuse spark on top
      pxStarburst(ctx, cx, cy - 5, 3, 1, '#ffffff', '#facc15');
      break;
    }

    // -----------------------------------------------------------------------
    // 4. CRESCENTS, WAVES & BEAMS
    // -----------------------------------------------------------------------
    case 'azure_sword_wave': {
      const arcCx = cx - dir * 5;
      const startA = dir > 0 ? -1.2 : Math.PI - 1.2;
      const endA = dir > 0 ? 1.2 : Math.PI + 1.2;
      pxSlashArc(
        ctx,
        arcCx,
        cy,
        15,
        15,
        startA,
        endA,
        7,
        ['#082032', '#0284c7', '#38bdf8', '#bae6fd', '#ffffff'],
        0.96,
      );
      // Frost-sword trailing shard pixels
      pxStarburst(ctx, cx + dir * 10, cy, 4, 1, '#ffffff', '#7dd3fc');
      pxRect(ctx, cx - dir * 3, cy - 9, 3, 2, '#e0f2fe');
      pxRect(ctx, cx - dir * 4, cy + 8, 3, 2, '#7dd3fc');
      break;
    }

    case 'thuy_tinh_crescent': {
      const arcCx = cx - dir * 4;
      const startA = dir > 0 ? -1.2 : Math.PI - 1.2;
      const endA = dir > 0 ? 1.2 : Math.PI + 1.2;
      const palette = proj.reflected
        ? ['#2e1d05', '#a16207', '#facc15', '#fef08a', '#ffffff']
        : ['#042029', '#0e7490', '#06b6d4', '#a5f3fc', '#ffffff'];
      pxSlashArc(ctx, arcCx, cy, 14, 14, startA, endA, 7, palette, 0.96);
      pxStarburst(
        ctx,
        cx + dir * 9,
        cy,
        4,
        1,
        '#ffffff',
        proj.reflected ? '#fde047' : '#22d3ee',
      );
      break;
    }

    case 'acoustic_crescent': {
      const arcCx = cx - dir * 5;
      const startA = dir > 0 ? -1.15 : Math.PI - 1.15;
      const endA = dir > 0 ? 1.15 : Math.PI + 1.15;
      const palette = proj.reflected
        ? ['#2e1d05', '#ca8a04', '#facc15', '#fef08a', '#ffffff']
        : ['#042f2e', '#0f766e', '#2dd4bf', '#99f6e4', '#ffffff'];
      pxSlashArc(ctx, arcCx, cy, 13, 13, startA, endA, 6, palette, 0.96);
      // Secondary trailing harmonic echo crescent
      pxSlashArc(
        ctx,
        arcCx - dir * 5,
        cy,
        9,
        9,
        startA * 0.8,
        endA * 0.8,
        2.5,
        palette,
        0.55,
      );
      break;
    }

    case 'player_acoustic_burst': {
      const arcCx = cx - dir * 7;
      const startA = dir > 0 ? -1.15 : Math.PI - 1.15;
      const endA = dir > 0 ? 1.15 : Math.PI + 1.15;
      pxSlashArc(
        ctx,
        arcCx,
        cy,
        22,
        22,
        startA,
        endA,
        8,
        ['#042f2e', '#0f766e', '#14b8a6', '#5eead4', '#ecfeff'],
        0.95,
      );
      pxSlashArc(
        ctx,
        arcCx + dir * 2,
        cy,
        19,
        19,
        startA * 0.9,
        endA * 0.9,
        4,
        ['#422006', '#ca8a04', '#facc15', '#fef08a', '#ffffff'],
        0.92,
      );
      pxStarburst(ctx, cx + dir * 13, cy, 5, 1, '#ffffff', '#facc15');
      break;
    }

    case 'forget_mist_wave': {
      drawJaggedPixelWave(
        ctx,
        proj,
        time,
        seed,
        '#093626',
        '#145c44',
        '#34d399',
        '#a7f3d0',
        '#ecfdf5',
        5,
      );
      break;
    }

    case 'flame_dash_wave': {
      drawJaggedPixelWave(
        ctx,
        proj,
        time,
        seed,
        '#450a0a',
        '#991b1b',
        '#f97316',
        '#fef08a',
        '#ffffff',
        7,
      );
      break;
    }

    case 'crimson_shockwave': {
      drawJaggedPixelWave(
        ctx,
        proj,
        time,
        seed,
        '#3b070c',
        '#6e0d18',
        '#e6222e',
        '#ffba52',
        '#fff0b3',
        6,
      );
      break;
    }

    case 'hac_thuy_wave': {
      drawJaggedPixelWave(
        ctx,
        proj,
        time,
        seed,
        '#021d1c',
        '#042f2e',
        '#0f766e',
        '#2dd4bf',
        '#ccfbf1',
        6,
      );
      break;
    }

    case 'flame_ground_wave': {
      drawJaggedPixelWave(
        ctx,
        proj,
        time,
        seed,
        '#450a0a',
        '#991b1b',
        '#f97316',
        '#fef08a',
        '#ffffff',
        8,
      );
      break;
    }

    case 'acoustic_quake_wave': {
      // Erupting stepped jade crystal earth spikes
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(10, Math.round(proj.w));
      const h = Math.max(10, Math.round(proj.h));
      const midX = Math.floor(x + w * 0.5);

      // Left & right flanking shards
      pxRect(ctx, x, y + h - 4, w, 4, '#042f2e');
      pxRect(ctx, x + 2, y + 4, Math.max(3, Math.floor(w * 0.28)), Math.max(3, h - 4), '#0f766e');
      pxRect(ctx, x + Math.floor(w * 0.7), y + 3, Math.max(3, Math.floor(w * 0.25)), Math.max(3, h - 3), '#0f766e');
      // Central towering jade crystal spire
      const spireH = h + 6;
      for (let row = 0; row < spireH; row += 2) {
        const u = row / spireH;
        const sw = Math.max(2, Math.round(u * w * 0.55));
        const ry = y - 6 + row;
        pxRect(ctx, midX - Math.floor(sw * 0.5) - 1, ry, sw + 2, 2, '#042f2e');
        pxRect(ctx, midX - Math.floor(sw * 0.5), ry, sw, 2, '#5eead4');
      }
      pxRect(ctx, midX - 1, y - 4, 2, spireH - 3, '#ecfeff');
      pxStarburst(ctx, midX, y - 5, 4, 1, '#ffffff', '#5eead4');
      break;
    }

    case 'soup_wave': {
      drawJaggedPixelWave(
        ctx,
        proj,
        time,
        seed,
        '#0b3624',
        '#135c3e',
        '#24a871',
        '#72ffbe',
        '#c8ffe6',
        5,
      );
      break;
    }

    case 'thuy_tinh_tsunami': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(16, Math.round(proj.w));
      const h = Math.max(24, Math.round(proj.h));
      const rng = makeRng(seed + Math.floor(time * 16));

      // Stepped pixel wave column strata (abyssal base -> cyan -> foam crest)
      const bands = 6;
      for (let b = 0; b < bands; b++) {
        const u = b / bands;
        const by = Math.floor(y + u * h);
        const bh = Math.ceil(h / bands) + 1;
        const overhang = b === 0 ? 6 : b === 1 ? 3 : 0;
        const bx = dir > 0 ? x : x - overhang;
        const bw = w + overhang;
        const col =
          b === 0
            ? '#a5f3fc'
            : b === 1
              ? '#22d3ee'
              : b === 2
                ? '#06b6d4'
                : b === 3
                  ? '#0e7490'
                  : b === 4
                    ? '#084852'
                    : '#041e24';
        pxRect(ctx, bx, by, bw, bh, col);
      }

      // Curling jagged pixel wave crest overhang & foam spray
      const crestX = dir > 0 ? x + w - 6 : x - 2;
      pxRect(ctx, crestX, y - 4, 8, 6, '#a5f3fc');
      pxRect(ctx, crestX + dir * 3, y - 2, 5, 4, '#ecfeff');
      for (let f = 0; f < 6; f++) {
        const fx = x + Math.floor((w * f) / 6) + Math.floor(rng() * 4);
        const fy = y - 2 - Math.floor(rng() * 5);
        pxRect(ctx, fx, fy, 3, 3, f % 2 === 0 ? '#ecfeff' : '#67e8f9');
      }
      break;
    }

    case 'thuy_tinh_beam': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(10, Math.round(proj.w));
      const h = Math.max(6, Math.round(proj.h));
      pxRect(ctx, x, y, w, h, '#062b38');
      pxRect(ctx, x + 2, y + 2, Math.max(4, w - 4), Math.max(2, h - 4), '#06b6d4');
      pxRect(ctx, x + 3, cy - 2, Math.max(4, w - 6), 4, '#cffafe');
      pxRect(ctx, x + 4, cy - 1, Math.max(4, w - 8), 2, '#ffffff');
      // High-pressure water jet ripples along beam edges
      const rng = makeRng(seed + Math.floor(time * 28));
      for (let i = 0; i < 4; i++) {
        const sx = x + Math.floor(rng() * Math.max(4, w - 4));
        const sy = i % 2 === 0 ? y - 2 : y + h;
        pxRect(ctx, sx, sy, 3, 2, '#67e8f9');
      }
      pxStarburst(ctx, dir > 0 ? x + w - 2 : x + 2, cy, 6, 2, '#ffffff', '#22d3ee');
      break;
    }

    case 'water_jet_breath': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(8, Math.round(proj.w));
      const h = Math.max(5, Math.round(proj.h));
      pxRect(ctx, x, y + 1, w, h - 2, '#0c4a6e');
      pxRect(ctx, x + 2, y + 2, Math.max(4, w - 4), Math.max(2, h - 4), '#22d3ee');
      pxRect(ctx, x + 3, cy - 1, Math.max(3, w - 6), 2, '#ecfeff');
      // Droplet spray
      const dOff = Math.floor((time * 28) % 6);
      pxRect(ctx, x + dOff, y - 1, 2, 2, '#a5f3fc');
      pxRect(ctx, x + Math.max(2, w - dOff - 2), y + h - 1, 2, 2, '#67e8f9');
      break;
    }

    case 'acoustic_sonic_beam': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(10, Math.round(proj.w));
      const h = Math.max(6, Math.round(proj.h));
      pxRect(ctx, x, y, w, h, '#0e4f66');
      pxRect(ctx, x + 2, y + 2, Math.max(4, w - 4), Math.max(2, h - 4), '#38bdf8');
      pxRect(ctx, x + 4, cy - 1, Math.max(4, w - 8), 2, '#f0f9ff');
      // Pixel-stepped sinusoidal harmonic wave oscillating across the beam
      const steps = Math.max(8, Math.floor(w / 4));
      for (let i = 0; i <= steps; i++) {
        const bx = x + Math.floor((w * i) / steps);
        const by = cy + Math.round(Math.sin(time * 36 + i * 1.2) * (h * 0.42));
        pxRect(ctx, bx, by - 1, 2, 2, i % 2 === 0 ? '#e0f2fe' : '#5eead4');
      }
      pxStarburst(ctx, dir > 0 ? x + w - 2 : x + 2, cy, 5, 1, '#ffffff', '#7dd3fc');
      break;
    }

    case 'player_water_dragon': {
      // Serpentine roaring jade-cyan water dragon wave
      const segs = 6;
      for (let s = segs - 1; s >= 1; s--) {
        const ox = -dir * s * 5;
        const oy = Math.round(Math.sin(time * 18 + s * 0.9) * 3);
        const rad = Math.max(3, 8 - s);
        pxDisc(ctx, cx + ox, cy + oy, rad, '#083344');
        pxDisc(ctx, cx + ox, cy + oy, Math.max(2, rad - 1), s % 2 === 0 ? '#0e7490' : '#06b6d4');
        // Dorsal water fin spikes
        pxRect(ctx, cx + ox - 1, cy + oy - rad - 2, 2, 3, '#a5f3fc');
      }
      // Dragon head & open jaws facing `dir`
      const hx = cx + dir * 6;
      pxDisc(ctx, hx, cy, 7, '#083344');
      pxDisc(ctx, hx, cy, 6, '#22d3ee');
      // Swept dragon horns
      pxRect(ctx, hx - dir * 5, cy - 8, 4, 3, '#ecfeff');
      pxRect(ctx, hx - dir * 7, cy - 10, 3, 2, '#67e8f9');
      // Snarling upper/lower jaws
      pxRect(ctx, hx + dir * 3, cy - 4, 6, 3, '#ecfeff');
      pxRect(ctx, hx + dir * 2, cy + 2, 5, 3, '#a5f3fc');
      // Fangs
      pxRect(ctx, hx + dir * 7, cy - 1, 2, 2, '#ffffff');
      // Blazing golden dragon eye
      pxRect(ctx, hx + dir * 1, cy - 3, 2, 2, '#fde047');
      break;
    }

    // -----------------------------------------------------------------------
    // 5. LIGHTNING, SEALS & MISC
    // -----------------------------------------------------------------------
    case 'sky_thunder_bolt': {
      const x = cx;
      const topY = Math.floor(proj.y);
      const botY = Math.floor(proj.y + proj.h);
      pxRect(ctx, x - 6, topY, 12, proj.h, 'rgba(28, 9, 46, 0.72)');
      pxLightningBolt(
        ctx,
        x,
        topY,
        x,
        botY,
        7,
        seed + Math.floor(time * 32),
        '#facc15',
        '#ffffff',
        3,
      );
      pxStarburst(ctx, x, botY - 2, 7, 2, '#ffffff', '#facc15');
      break;
    }

    case 'lightning_blade': {
      const arcCx = cx - dir * 5;
      const startA = dir > 0 ? -1.25 : Math.PI - 1.25;
      const endA = dir > 0 ? 1.25 : Math.PI + 1.25;
      pxSlashArc(
        ctx,
        arcCx,
        cy,
        20,
        20,
        startA,
        endA,
        9,
        ['#180526', '#7e22ce', '#f59e0b', '#ffcf48', '#ffffff'],
        0.98,
      );
      // Crackling lightning arc riding along the blade crescent
      pxLightningBolt(
        ctx,
        cx,
        cy - 16,
        cx + dir * 10,
        cy + 16,
        5,
        seed + Math.floor(time * 36),
        '#a855f7',
        '#ffffff',
        2,
      );
      pxStarburst(ctx, cx + dir * 14, cy, 6, 2, '#ffffff', '#ffcf48');
      break;
    }

    case 'black_lightning': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(12, Math.round(proj.w));
      const h = Math.max(8, Math.round(proj.h));
      const outer = proj.reflected ? '#e8a825' : '#14041f';
      const mid = proj.reflected ? '#fff6bd' : '#ffcf54';
      const crackle = proj.reflected ? '#ffffff' : '#ff4d6d';

      pxRect(ctx, x, y + 1, w, h - 2, outer);
      pxLightningBolt(
        ctx,
        x,
        cy,
        x + w,
        cy,
        4,
        seed + Math.floor(time * 38),
        mid,
        '#ffffff',
        2,
      );
      // Crackling side sparks
      const rng = makeRng(seed + Math.floor(time * 40));
      for (let z = 0; z < 3; z++) {
        const zx = x + Math.floor(rng() * Math.max(4, w - 3));
        const zy = z % 2 === 0 ? y - 2 : y + h;
        pxRect(ctx, zx, zy, 3, 2, crackle);
      }
      pxStarburst(ctx, dir > 0 ? x + w - 2 : x + 2, cy, 5, 1, '#ffffff', mid);
      break;
    }

    case 'hellfire_talisman': {
      // Trailing fire tongue behind talisman
      pxRect(ctx, cx - dir * 10, cy - 3, 5, 6, '#ff5924');
      pxRect(ctx, cx - dir * 13, cy - 1, 4, 3, '#ffd25a');
      drawPixelTalisman(
        ctx,
        cx,
        cy,
        14,
        8,
        '#a8141e',
        '#f5b83d',
        '#fff2b8',
        '#d91e2e',
        time,
        seed,
      );
      pxStarburst(ctx, cx + dir * 6, cy, 4, 1, '#fff2b8', '#ff5924');
      break;
    }

    case 'explosive_fire_talisman': {
      // Orbiting pixel ring & spark runes
      pxShockRing(ctx, cx, cy, 10, 10, '#fb923c', 1);
      for (let k = 0; k < 4; k++) {
        const ra = time * 14 + (k * Math.PI) / 2;
        const rx = cx + Math.cos(ra) * 10;
        const ry = cy + Math.sin(ra) * 10;
        pxRect(ctx, rx - 1, ry - 1, 2, 2, '#fef08a');
      }
      drawPixelTalisman(
        ctx,
        cx,
        cy,
        16,
        10,
        '#7f1d1d',
        '#f97316',
        '#fef08a',
        '#991b1b',
        time,
        seed,
      );
      pxStarburst(ctx, cx, cy, 6, 1, '#ffffff', '#f97316');
      break;
    }

    case 'horse_fire_arc': {
      const rng = makeRng(seed + Math.floor(time * 24));
      pxDisc(ctx, cx, cy, 6, '#5c0910');
      // Jagged flame licks
      for (let k = 0; k < 4; k++) {
        const fa = time * 10 + (k * Math.PI) / 2;
        pxRect(ctx, cx + Math.cos(fa) * 5 - 1, cy + Math.sin(fa) * 5 - 1, 3, 3, '#ff4d1f');
      }
      pxDisc(ctx, cx, cy, 4, '#ff4d1f');
      pxRect(ctx, cx - 2, cy - 2, 4, 4, '#ffe58c');
      pxRect(ctx, cx - dir * 6, cy + (rng() > 0.5 ? -2 : 1), 3, 2, '#ff7b24');
      break;
    }

    case 'chain_pull': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(8, Math.round(proj.w));
      // Alternating heavy iron chain links across proj.w
      for (let ox = 0; ox < w - 3; ox += 5) {
        pxRect(ctx, x + ox, y + 2, 5, 4, '#1b1d24');
        pxRect(ctx, x + ox + 1, y + 3, 3, 2, ox % 2 === 0 ? '#9aa8bd' : '#64748b');
      }
      // Barbed grappling hook head at leading end
      const hookX = dir > 0 ? x + w - 3 : x - 2;
      pxRect(ctx, hookX, cy - 4, 5, 8, '#1b1d24');
      pxRect(ctx, hookX + 1, cy - 3, 3, 6, '#e6eef7');
      pxRect(ctx, hookX - dir * 2, cy - 5, 2, 2, '#cbd5e1');
      pxRect(ctx, hookX - dir * 2, cy + 3, 2, 2, '#cbd5e1');
      break;
    }

    case 'thuy_tinh_spear': {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      pxOrientedArrow(ctx, cx, cy, ang, 24, 7, '#06202a', '#0891b2', '#22d3ee', '#ecfeff', '#0e7490');
      // Trident side barbs near spearhead
      const bx = cx + ca * 5;
      const by = cy + sa * 5;
      pxRect(ctx, bx - sa * 3 - 1, by + ca * 3 - 1, 2, 2, '#67e8f9');
      pxRect(ctx, bx + sa * 3 - 1, by - ca * 3 - 1, 2, 2, '#67e8f9');
      pxStarburst(ctx, cx + ca * 11, cy + sa * 11, 4, 1, '#ffffff', '#22d3ee');
      break;
    }

    case 'player_cinnabar_seal': {
      // Golden exorcism pixel ring + 4 cardinal ticks
      pxShockRing(ctx, cx, cy, 10, 10, '#fde047', 1);
      pxRect(ctx, cx - 12, cy, 3, 1, '#fef08a');
      pxRect(ctx, cx + 10, cy, 3, 1, '#fef08a');
      pxRect(ctx, cx, cy - 12, 1, 3, '#fef08a');
      pxRect(ctx, cx, cy + 10, 1, 3, '#fef08a');

      // Vermilion cinnabar square talisman stamp
      pxRect(ctx, cx - 7, cy - 8, 14, 16, '#7f1d1d');
      pxRect(ctx, cx - 6, cy - 7, 12, 14, '#dc2626');
      pxRect(ctx, cx - 4, cy - 5, 8, 10, '#f59e0b');
      // Calligraphic chu-sa seal strokes
      pxRect(ctx, cx - 3, cy - 4, 6, 1, '#7f1d1d');
      pxRect(ctx, cx - 1, cy - 4, 2, 8, '#7f1d1d');
      pxRect(ctx, cx - 3, cy, 6, 1, '#fef08a');
      pxRect(ctx, cx - 2, cy + 3, 4, 1, '#7f1d1d');
      break;
    }

    case 'ash_breath_plume': {
      const r = Math.max(6, Math.round(proj.w * 0.48));
      const jitterX = Math.round(Math.sin(time * 18 + seed) * 2);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * Math.min(0.88, 0.45 + lifeRatio * 0.45);
      pxDisc(ctx, cx, cy, r, '#291512');
      pxDisc(ctx, cx - 3, cy + 1, Math.max(3, r - 2), '#451a12');
      pxDisc(ctx, cx + jitterX, cy - 1, Math.max(3, Math.floor(r * 0.65)), '#ea580c');
      ctx.globalAlpha = prevAlpha;
      // Glowing cinders
      pxRect(ctx, cx - 2 + jitterX, cy - 2, 2, 2, '#fef08a');
      pxRect(ctx, cx + 2, cy + 1, 2, 2, '#fb923c');
      break;
    }

    case 'falling_branch': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(6, Math.round(proj.w));
      const h = Math.max(10, Math.round(proj.h));
      // Gnarled timber silhouette & bark grain
      pxRect(ctx, x, y, w, h, '#261411');
      pxRect(ctx, x + 1, y + 1, Math.max(2, w - 2), Math.max(3, h - 2), '#4f3225');
      pxRect(ctx, x + 2, y + 3, Math.max(1, Math.floor(w * 0.4)), Math.max(2, h - 7), '#6e4736');
      // Jagged twig stubs
      pxRect(ctx, x - 2, y + Math.floor(h * 0.35), 2, 3, '#3b221a');
      pxRect(ctx, x + w, y + Math.floor(h * 0.55), 2, 3, '#3b221a');
      // Blazing fire cap on falling leading edge + rising embers
      pxRect(ctx, x - 1, y + h - 4, w + 2, 4, '#f97316');
      pxRect(ctx, cx - 1, y + h - 2, 3, 3, '#fef08a');
      pxRect(ctx, cx - 2, y - 3, 2, 2, '#fb923c');
      break;
    }

    // -----------------------------------------------------------------------
    // 6. ZONE 5 (ĐỈNH ĐỀN TẢN VIÊN) — TALISMANS, STONE & TAM LINH PHANTOMS
    // -----------------------------------------------------------------------
    case 'black_lightning_talisman': {
      const spin = time * 14 + seed;
      const flutterW = Math.max(4, Math.round(6 + Math.abs(Math.cos(spin)) * 7));
      // Crackling black-violet lightning trail behind spinning talisman
      pxLightningBolt(
        ctx,
        cx - dir * 13,
        cy,
        cx,
        cy,
        3,
        seed + Math.floor(time * 36),
        proj.reflected ? '#fde047' : '#9333ea',
        '#ffffff',
        1,
      );
      drawPixelTalisman(
        ctx,
        cx,
        cy,
        flutterW,
        10,
        '#14051f',
        proj.reflected ? '#78350f' : '#2e1640',
        proj.reflected ? '#fef08a' : '#c084fc',
        proj.reflected ? '#ffffff' : '#f43f5e',
        time,
        seed,
      );
      pxStarburst(ctx, cx + dir * 5, cy, 5, 1, '#ffffff', proj.reflected ? '#fde047' : '#c084fc');
      break;
    }

    case 'falling_stalactite': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(8, Math.round(proj.w));
      const h = Math.max(14, Math.round(proj.h));
      const rng = makeRng(seed + Math.floor(time * 20));
      // Tapering jagged basalt stalactite spear pointing downward
      const rows = Math.max(5, Math.floor(h / 3));
      for (let r = 0; r < rows; r++) {
        const u = r / Math.max(1, rows - 1);
        const rw = Math.max(2, Math.round(w * (1 - u * 0.82)));
        const ry = y + Math.round(u * (h - 3));
        pxRect(ctx, cx - Math.floor(rw * 0.5) - 1, ry, rw + 2, 3, '#0b070a');
        pxRect(ctx, cx - Math.floor(rw * 0.5), ry, rw, 3, '#3b495e');
        if (rw >= 3) {
          pxRect(ctx, cx - Math.floor(rw * 0.5), ry, Math.max(1, Math.floor(rw * 0.45)), 3, '#6b85a8');
        }
      }
      // Sharp basalt spear tip & Hắc Linh violet vein glint
      pxRect(ctx, cx - 1, y + h - 3, 2, 4, '#a3b8d6');
      pxRect(ctx, cx, y + Math.floor(h * 0.35), 1, Math.max(3, Math.floor(h * 0.35)), '#c084fc');
      // Trailing stone dust flecks above stalactite
      for (let d = 0; d < 3; d++) {
        const dx = cx + Math.floor((rng() - 0.5) * w);
        const dy = y - 2 - d * 4 - Math.floor(rng() * 3);
        pxRect(ctx, dx, dy, 2, 2, d === 0 ? '#94a3b8' : '#475569');
      }
      break;
    }

    case 'stone_shockwave': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(14, Math.round(proj.w));
      const h = Math.max(12, Math.round(proj.h));
      const rng = makeRng(seed + Math.floor(time * 16));
      // Ground-hugging stepped basalt wavecrest with pulsing black-blood cracks
      const cols = Math.max(4, Math.floor(w / 5));
      for (let c = 0; c < cols; c++) {
        const u = c / Math.max(1, cols - 1);
        const leadBias = dir > 0 ? u : 1 - u;
        const ch = Math.max(6, Math.round(h * (0.45 + leadBias * 0.55)));
        const cxCol = x + Math.round(u * (w - 5));
        const cyTop = y + h - ch;
        pxRect(ctx, cxCol - 1, cyTop - 1, 7, ch + 1, '#0b070a');
        pxRect(ctx, cxCol, cyTop, 5, ch, '#334154');
        pxRect(ctx, cxCol, cyTop, 2, Math.max(2, ch - 2), '#6b85a8');
        // Black-blood / violet fissure crack
        pxRect(ctx, cxCol + 2, cyTop + Math.floor(ch * 0.35), 2, Math.max(2, Math.floor(ch * 0.45)), '#e11d48');
      }
      // Flying stone rubble flecks at crest
      for (let f = 0; f < 3; f++) {
        pxRect(ctx, x + Math.floor(rng() * w), y - 2 - Math.floor(rng() * 5), 2, 2, f === 0 ? '#f43f5e' : '#94a3b8');
      }
      break;
    }

    case 'stone_boulder': {
      const r = Math.max(7, Math.round(Math.min(proj.w, proj.h) * 0.48));
      const rot = time * 11 * dir + seed;
      const rng = makeRng(seed + Math.floor(time * 20));
      // Trailing purple dust & tumbling rubble behind boulder
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.55;
      pxDisc(ctx, cx - dir * (r + 5), cy + 1, Math.max(3, Math.floor(r * 0.55)), '#581c87');
      ctx.globalAlpha = prevAlpha * 0.35;
      pxDisc(ctx, cx - dir * (r + 11), cy - 1, Math.max(2, Math.floor(r * 0.4)), '#475569');
      ctx.globalAlpha = prevAlpha;
      for (let k = 0; k < 3; k++) {
        pxRect(ctx, cx - dir * (r + 3 + k * 4), cy + Math.floor((rng() - 0.5) * r), 2, 2, k === 0 ? '#c084fc' : '#64748b');
      }
      // Faceted rotating basalt boulder silhouette
      pxDisc(ctx, cx, cy, r + 1, '#0b070a');
      pxDisc(ctx, cx, cy, r, '#332c40');
      pxDisc(ctx, cx - 1, cy - 1, Math.max(3, r - 2), '#564b6b');
      // Rotating chisel facet & glowing Hắc Linh fissure crack
      const fx = Math.round(Math.cos(rot) * (r * 0.45));
      const fy = Math.round(Math.sin(rot) * (r * 0.45));
      pxRect(ctx, cx + fx - 2, cy + fy - 2, 4, 4, '#8d7ead');
      pxLine(ctx, cx - fx, cy - fy, cx + fx, cy + fy, 1.5, '#c084fc');
      break;
    }

    case 'stone_shrapnel': {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const nx = -sa;
      const ny = ca;
      // Sharp angular flying stone splinter along velocity vector
      pxLine(ctx, cx - ca * 6, cy - sa * 6, cx + ca * 6, cy + sa * 6, 4, '#0b070a');
      pxLine(ctx, cx - ca * 5, cy - sa * 5, cx + ca * 5, cy + sa * 5, 2.5, '#455873');
      pxLine(ctx, cx - ca * 2 + nx, cy - sa * 2 + ny, cx + ca * 5, cy + sa * 5, 1.5, '#9cb6d9');
      pxRect(ctx, cx - ca * 7, cy - sa * 7, 2, 2, '#c084fc');
      break;
    }

    case 'phantom_elephant': {
      // Voi Chín Ngà — Massive nine-tusked dark-mist war elephant charging horizontally
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);

      const stomp = Math.round(Math.sin(time * 16 + seed) * 2.5);
      // Swirling violet-black mist aura behind & beneath hooves
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.5;
      pxDisc(ctx, -18, 2, 10, '#3b0764');
      pxDisc(ctx, -26, 4, 7, '#1e0b36');
      ctx.globalAlpha = prevAlpha;

      // Charging muscular elephant legs (4 pillars)
      pxRect(ctx, -15, 6 - stomp, 5, 10, '#171224');
      pxRect(ctx, -14, 7 - stomp, 3, 8, '#3d2c59');
      pxRect(ctx, -7, 6 + stomp, 5, 10, '#0b070a');
      pxRect(ctx, -6, 7 + stomp, 3, 8, '#291d3d');
      pxRect(ctx, 3, 5 + stomp, 5, 11, '#0b070a');
      pxRect(ctx, 4, 6 + stomp, 3, 9, '#291d3d');
      pxRect(ctx, 9, 5 - stomp, 5, 11, '#171224');
      pxRect(ctx, 10, 6 - stomp, 3, 9, '#4c3870');

      // Massive hunched elephant torso & domed skull
      pxDisc(ctx, -4, -1, 13, '#0b070a');
      pxDisc(ctx, -4, -1, 12, '#2d2045');
      pxDisc(ctx, -3, -3, 10, '#4a3670');
      pxDisc(ctx, 9, -4, 9, '#0b070a');
      pxDisc(ctx, 9, -4, 8, '#3b2b59');
      // Flared swept war-ear
      pxRect(ctx, 1, -10, 6, 10, '#1e1530');
      pxRect(ctx, 2, -9, 4, 8, '#6b21a8');
      // Armored bronze forehead plate & blazing crimson-violet eye
      pxRect(ctx, 11, -9, 5, 4, '#c48a2b');
      pxRect(ctx, 13, -8, 2, 2, '#fde047');
      pxRect(ctx, 12, -4, 3, 2, '#f43f5e');

      // Raised curling war-trunk
      pxLine(ctx, 15, -2, 21, 5, 4, '#0b070a');
      pxLine(ctx, 15, -2, 21, 5, 2.5, '#4a3670');
      pxLine(ctx, 21, 5, 24, 1, 3, '#581c87');

      // 9 Gleaming Ivory-Violet Tusks (Chín Ngà) fanning proudly forward!
      for (let t = 0; t < 5; t++) {
        const ty = -1 + t * 1.6;
        const tLen = 11 - Math.abs(t - 2) * 1.5;
        pxLine(ctx, 14, ty, 14 + tLen, ty - 3 + t * 0.5, 1.5, t % 2 === 0 ? '#f8fafc' : '#e9d5ff');
      }
      for (let t = 0; t < 4; t++) {
        const ty = 0 + t * 1.6;
        const tLen = 9 - Math.abs(t - 1.5) * 1.5;
        pxLine(ctx, 12, ty + 1, 12 + tLen, ty - 1 + t * 0.4, 1, '#c084fc');
      }
      // Stomping ground dust
      pxRect(ctx, -18, 13, 6, 3, '#a855f7');
      pxRect(ctx, 8, 13, 5, 3, '#cbd5e1');

      ctx.restore();
      break;
    }

    case 'phantom_rooster': {
      // Gà Chín Cựa — Fierce diving multi-spurred sacred storm rooster swooping diagonally
      ctx.save();
      ctx.translate(cx, cy);
      if (dir < 0) ctx.scale(-1, 1);
      const localAng = dir > 0 ? ang : Math.PI - ang;
      ctx.rotate(Math.max(-0.65, Math.min(0.65, localAng)));

      const flap = Math.round(Math.sin(time * 24 + seed) * 3);
      // Razor-feathered storm wind streaks behind wings
      for (let s = 0; s < 3; s++) {
        pxRect(ctx, -20 - s * 4, -5 + s * 5, 10, 2, s === 0 ? '#fde047' : '#c084fc');
      }
      // Swept storm tail plumes
      pxLine(ctx, -6, -1, -18, -8 + flap * 0.5, 3, '#1e0b36');
      pxLine(ctx, -6, -1, -18, -8 + flap * 0.5, 1.5, '#e11d48');
      pxLine(ctx, -6, 1, -16, -2, 2, '#a855f7');

      // Sleek diving rooster body & swept-up razor wing
      pxDisc(ctx, 0, 0, 6, '#0b070a');
      pxDisc(ctx, 0, 0, 5, '#4c1d95');
      pxLine(ctx, -2, -2, -10, -11 - flap, 4, '#140824');
      pxLine(ctx, -2, -2, -10, -11 - flap, 2, '#f43f5e');
      pxLine(ctx, -1, -1, -7, -8 - flap, 1.5, '#fde047');

      // Fierce crested head, crimson comb & hooked golden beak
      pxDisc(ctx, 6, -3, 4, '#0b070a');
      pxDisc(ctx, 6, -3, 3, '#6b21a8');
      // Jagged crimson-gold comb atop head
      pxRect(ctx, 4, -9, 5, 3, '#e11d48');
      pxRect(ctx, 5, -10, 2, 2, '#fde047');
      // Blazing eye & sharp hooked beak
      pxRect(ctx, 7, -4, 2, 2, '#fef08a');
      pxLine(ctx, 9, -3, 14, -1, 2, '#f59e0b');
      pxRect(ctx, 13, -1, 2, 2, '#ffffff');

      // Multi-spurred talons (Chín Cựa) extended aggressively forward-downward!
      pxLine(ctx, 1, 4, 8, 9, 2, '#f59e0b');
      for (let c = 0; c < 4; c++) {
        pxLine(ctx, 3 + c * 1.4, 5 + c, 6 + c * 1.5, 8 + c * 1.1, 1, '#fef08a');
      }

      ctx.restore();
      break;
    }

    case 'phantom_horse': {
      // Ngựa Chín Hồng Mao — Galloping fiery-violet spectral steed with 9-plumed mane
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);

      const gallop = Math.sin(time * 20 + seed);
      const fStride = Math.round(gallop * 5);
      const hStride = Math.round(-gallop * 5);
      const rng = makeRng(seed + Math.floor(time * 24));

      // Trailing blazing crimson-black embers
      for (let e = 0; e < 5; e++) {
        pxRect(ctx, -18 - e * 4, -4 + Math.floor((rng() - 0.5) * 10), 3, 2, e % 2 === 0 ? '#f43f5e' : '#fde047');
      }

      // Galloping spectral hind & fore legs
      pxLine(ctx, -8, 2, -13 + hStride, 11, 2.5, '#2e1065');
      pxLine(ctx, -6, 2, -10 - hStride, 11, 2.5, '#6b21a8');
      pxLine(ctx, 6, 2, 12 + fStride, 10, 2.5, '#9f1239');
      pxLine(ctx, 7, 2, 14 - fStride, 9, 2.5, '#e11d48');
      // Blazing hooves
      pxRect(ctx, 11 + fStride, 9, 3, 2, '#fde047');
      pxRect(ctx, -14 + hStride, 10, 3, 2, '#f43f5e');

      // Flowing fiery tail
      pxLine(ctx, -10, -2, -20, -4 + Math.round(gallop * 2), 3, '#9f1239');
      pxLine(ctx, -12, -2, -22, -2, 2, '#fde047');

      // Lean muscular equine torso + arched neck + fierce skull
      pxLine(ctx, -9, 0, 7, -1, 7, '#0b070a');
      pxLine(ctx, -9, 0, 7, -1, 5, '#4c1d95');
      pxLine(ctx, 5, -1, 11, -9, 5, '#0b070a');
      pxLine(ctx, 5, -1, 11, -9, 3.5, '#6b21a8');
      // Snarling equine snout + blazing eye
      pxLine(ctx, 10, -9, 17, -6, 4, '#0b070a');
      pxLine(ctx, 10, -9, 17, -6, 2.5, '#9f1239');
      pxRect(ctx, 12, -10, 2, 2, '#fef08a');

      // Nine-plumed blazing crimson-gold mane (Chín Hồng Mao) streaming along neck & crest!
      for (let m = 0; m < 6; m++) {
        const mx = 10 - m * 1.8;
        const my = -11 + m * 1.4;
        pxLine(ctx, mx, my, mx - 5, my - 3 + (m % 2), 2, m % 2 === 0 ? '#e11d48' : '#fde047');
      }

      ctx.restore();
      break;
    }

    case 'vortex_rock': {
      const r = Math.max(5, Math.round(Math.min(proj.w, proj.h) * 0.45));
      const spin = time * 14 + seed;
      // Swirling purple lightning ribbon around obsidian rock chunk
      pxSlashArc(
        ctx,
        cx,
        cy,
        r + 4,
        r + 3,
        spin,
        spin + 2.4,
        3,
        ['#12041f', '#581c87', '#a855f7', '#e879f9', '#ffffff'],
        0.92,
      );
      // Jagged obsidian rock chunk
      pxDisc(ctx, cx, cy, r + 1, '#0b070a');
      pxDisc(ctx, cx, cy, r, '#241b35');
      const hx = Math.round(Math.cos(spin) * (r * 0.4));
      const hy = Math.round(Math.sin(spin) * (r * 0.4));
      pxRect(ctx, cx + hx - 2, cy + hy - 2, 4, 3, '#564b6b');
      pxRect(ctx, cx - 1, cy - 1, 2, 2, '#e879f9');
      break;
    }

    // -----------------------------------------------------------------------
    // 7. ACT 3 (HỒI III — NGOẠI VI & PHÁO ĐÀI ĐÁ ONG)
    // -----------------------------------------------------------------------
    case 'cannonball_explosive': {
      const r = Math.max(5, Math.round(Math.min(proj.w, proj.h) * 0.46));
      const rng = makeRng(seed + Math.floor(time * 22));
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      // Gray-ember smoke wake trailing behind cannonball
      const prevAlpha = ctx.globalAlpha;
      for (let i = 1; i <= 3; i++) {
        ctx.globalAlpha = prevAlpha * (0.55 - i * 0.12);
        const sx = cx - ca * (r + i * 5);
        const sy = cy - sa * (r + i * 5) + (i % 2 === 0 ? -1 : 1);
        pxDisc(ctx, sx, sy, Math.max(2, r - i), i === 1 ? '#57534e' : '#44403c');
        pxRect(ctx, sx + (rng() - 0.5) * 4, sy + (rng() - 0.5) * 4, 2, 2, i === 1 ? '#fb923c' : '#ea580c');
      }
      ctx.globalAlpha = prevAlpha;

      // Heavy black iron sphere (pixel-dithered disc + specular iron rim)
      pxDisc(ctx, cx, cy, r + 1, '#0b070a');
      pxDisc(ctx, cx, cy, r, '#1f242d');
      pxDisc(ctx, cx - 1, cy - 1, Math.max(2, r - 2), '#334155');
      pxRect(ctx, cx - 2, cy - r + 1, 3, 2, '#94a3b8');
      // Pixel dithered shadow notch & iron seam band
      pxRect(ctx, cx - r + 1, cy, r * 2 - 2, 1, '#0f172a');
      pxRect(ctx, cx + 1, cy + 2, 1, 1, '#0b070a');

      // Sizzling fuse & amber spark cluster on top
      const fx = cx - dir * 2;
      const fy = cy - r - 2;
      pxRect(ctx, fx, fy, 2, 3, '#78716c');
      pxStarburst(ctx, fx + (rng() > 0.5 ? 1 : 0), fy - 1, 4, 1, '#ffffff', '#f97316');
      break;
    }

    case 'clay_bomb': {
      const spin = time * 14 * dir + seed;
      const rng = makeRng(seed + Math.floor(time * 24));
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      // Trailing bright fuse embers
      for (let i = 1; i <= 4; i++) {
        const ex = cx - ca * (4 + i * 3.5) + (rng() - 0.5) * 4;
        const ey = cy - sa * (4 + i * 3.5) - i + (rng() - 0.5) * 3;
        pxRect(ctx, ex, ey, 2, 2, i === 1 ? '#ffffff' : i <= 2 ? '#fde047' : '#f97316');
      }

      // Spinning red-brown terracotta gourd bomb
      const tiltX = Math.round(Math.cos(spin) * 2);
      const tiltY = Math.round(Math.sin(spin) * 2);
      pxDisc(ctx, cx, cy, 5, '#1c0907');
      pxDisc(ctx, cx, cy, 4, '#9a3412');
      pxRect(ctx, cx - 3, cy - 2, 6, 4, '#c2410c');
      pxRect(ctx, cx - 1 + Math.floor(tiltX * 0.5), cy - 2 + Math.floor(tiltY * 0.5), 3, 2, '#ea580c');
      // Gourd neck & sizzling fuse
      pxRect(ctx, cx + tiltX - 1, cy + tiltY - 5, 3, 2, '#7c2d12');
      pxStarburst(ctx, cx + tiltX, cy + tiltY - 6, 3, 1, '#ffffff', '#fbbf24');
      break;
    }

    case 'flintlock_volley_shot': {
      const isReflected = proj.reflected;
      const trailCol = isReflected ? '#38bdf8' : '#f59e0b';
      const coreCol = isReflected ? '#e0f2fe' : '#fef08a';
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      // Tapered blinding-gold tracer streak behind slug
      for (let i = 1; i <= 5; i++) {
        const tx = cx - ca * (i * 4.5);
        const ty = cy - sa * (i * 4.5);
        const sz = Math.max(1, 3 - Math.floor(i * 0.45));
        pxRect(ctx, tx - 1, ty - 1, sz + 1, sz, i <= 3 ? trailCol : '#78716c');
      }
      // Crisp white-hot core + dark rim
      pxRect(ctx, cx - 5, cy - 2, 10, 4, '#1c1108');
      pxRect(ctx, cx - 4, cy - 1, 8, 2, trailCol);
      pxRect(ctx, cx - 2, cy - 1, 6, 2, coreCol);
      pxRect(ctx, cx + dir * 2, cy - 1, 3, 2, '#ffffff');
      pxStarburst(ctx, cx + ca * 4, cy + sa * 4, 5, 1, '#ffffff', trailCol);
      break;
    }

    case 'halberd_shockwave': {
      const x = Math.floor(proj.x);
      const y = Math.floor(proj.y);
      const w = Math.max(14, Math.round(proj.w));
      const h = Math.max(12, Math.round(proj.h));
      const rng = makeRng(seed + Math.floor(time * 18));

      // Jagged rolling bronze-crimson ground fissure wavecrest
      const cols = Math.max(4, Math.floor(w / 5));
      for (let c = 0; c < cols; c++) {
        const u = c / Math.max(1, cols - 1);
        const leadBias = dir > 0 ? u : 1 - u;
        const ch = Math.max(6, Math.round(h * (0.42 + leadBias * 0.58)));
        const cxCol = x + Math.round(u * (w - 5));
        const cyTop = y + h - ch;
        pxRect(ctx, cxCol - 1, cyTop - 1, 7, ch + 1, '#0b070a');
        pxRect(ctx, cxCol, cyTop, 5, ch, '#78501c');
        pxRect(ctx, cxCol, cyTop, 2, Math.max(2, ch - 2), '#eab308');
        // Crimson fissure vein & pale gold crest glint
        pxRect(ctx, cxCol + 2, cyTop + Math.floor(ch * 0.3), 2, Math.max(2, Math.floor(ch * 0.5)), '#e11d48');
        if (leadBias > 0.65) {
          pxRect(ctx, cxCol, cyTop - 1, 3, 2, '#fef08a');
        }
      }
      // Flying bronze-crimson debris flecks above crest
      for (let f = 0; f < 3; f++) {
        pxRect(
          ctx,
          x + Math.floor(rng() * w),
          y - 2 - Math.floor(rng() * 6),
          2,
          2,
          f === 0 ? '#fde047' : '#f43f5e',
        );
      }
      break;
    }

    case 'samurai_petal_wave': {
      const arcCx = cx - dir * 5;
      const startA = dir > 0 ? -1.25 : Math.PI - 1.25;
      const endA = dir > 0 ? 1.25 : Math.PI + 1.25;
      const outerPal = proj.reflected
        ? ['#2b1905', '#b45309', '#f59e0b', '#fef08a', '#ffffff']
        : ['#1c0612', '#9f1239', '#fb7185', '#fecdd3', '#ffffff'];
      const innerPal = proj.reflected
        ? ['#2b1905', '#d97706', '#fde047', '#ffffff', '#ffffff']
        : ['#1c0612', '#be123c', '#f43f5e', '#ffe4e6', '#ffffff'];

      // Twin-moon glowing sakura-crimson energy crescents
      pxSlashArc(ctx, arcCx, cy, 18, 18, startA, endA, 7, outerPal, 0.96);
      pxSlashArc(ctx, arcCx - dir * 5, cy, 12, 13, startA + 0.12, endA - 0.12, 4, innerPal, 0.88);
      pxStarburst(
        ctx,
        cx + dir * 12,
        cy,
        5,
        1,
        '#ffffff',
        proj.reflected ? '#fde047' : '#fb7185',
      );

      // Fluttering 2px sakura/Lạc-Việt petals orbiting crescent
      for (let p = 0; p < 5; p++) {
        const wave = Math.sin(time * 12 + p * 1.6 + seed) * 4;
        const px = cx - dir * (2 + p * 4) + wave * 0.4;
        const py = cy + ((p - 2) * 5) + Math.cos(time * 10 + p) * 2;
        pxRect(ctx, px, py, 2, 2, p % 2 === 0 ? '#fda4af' : '#fb7185');
      }
      break;
    }

    default: {
      const _exhaustive: never = proj.kind;
      void _exhaustive;
      break;
    }
  }
}

export function drawPixelProjectiles(
  ctx: CanvasRenderingContext2D,
  projectiles: Projectile[],
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  if (projectiles.length === 0) return;

  const prevSmoothing = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;

  const left = cameraX - DEFAULT_CULL_MARGIN;
  const right = cameraX + viewW + DEFAULT_CULL_MARGIN;
  const top = cameraY - DEFAULT_CULL_MARGIN;
  const bottom = cameraY + viewH + DEFAULT_CULL_MARGIN;

  for (let i = 0; i < projectiles.length; i++) {
    const proj = projectiles[i];
    if (
      proj.x + proj.w < left ||
      proj.x > right ||
      proj.y + proj.h < top ||
      proj.y > bottom
    ) {
      continue;
    }
    drawSingleProjectile(ctx, proj, time);
  }

  ctx.imageSmoothingEnabled = prevSmoothing;
}

export function drawPixelFireTrails(
  ctx: CanvasRenderingContext2D,
  fireTrails: RenderContextState['fireTrails'],
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  if (!fireTrails || fireTrails.length === 0) return;

  const prevSmoothing = ctx.imageSmoothingEnabled;
  const prevAlpha = ctx.globalAlpha;
  ctx.imageSmoothingEnabled = false;

  const left = cameraX - 24;
  const right = cameraX + viewW + 24;
  const top = cameraY - 36;
  const bottom = cameraY + viewH + 24;

  for (let i = 0; i < fireTrails.length; i++) {
    const t = fireTrails[i];
    if (t.x + t.w < left || t.x > right || t.y < top || t.y - 28 > bottom) {
      continue;
    }

    const ratio = clamp01(t.life / Math.max(0.01, t.maxLife));
    const x = Math.floor(t.x);
    const y = Math.floor(t.y);
    const w = Math.max(6, Math.round(t.w));
    const seed = hashString(t.id ?? `${x}_${y}`);
    const rng = makeRng(seed + Math.floor(time * 16));

    ctx.globalAlpha = prevAlpha * Math.min(1, 0.35 + ratio * 0.65);

    // Smoldering ember bed
    pxRect(ctx, x, y - 2, w, 3, '#3b0a0e');
    pxRect(ctx, x + 1, y - 2, Math.max(2, w - 2), 2, '#991b1b');

    // Flickering multi-layered pixel flame tongues across trail width
    const tongueStep = 4;
    for (let ox = 0; ox < w - 1; ox += tongueStep) {
      const wave = 0.6 + 0.4 * Math.sin(time * 22 + ox * 0.7 + seed);
      const fh = Math.max(3, Math.round((6 + wave * 6) * ratio));
      const tw = Math.min(4, w - ox);
      pxRect(ctx, x + ox, y - fh, tw, fh, '#d9261c');
      if (fh > 4) {
        pxRect(ctx, x + ox + 1, y - fh + 2, Math.max(1, tw - 2), fh - 2, '#ff6c1f');
      }
      if (fh > 6) {
        pxRect(
          ctx,
          x + ox + 1,
          y - Math.max(2, Math.floor(fh * 0.55)),
          Math.max(1, tw - 2),
          Math.max(1, Math.floor(fh * 0.4)),
          '#ffe68c',
        );
      }

      // Rising floating embers
      if (rng() > 0.62) {
        const ey = y - fh - 2 - Math.floor(rng() * 7);
        const ex = x + ox + Math.floor((rng() - 0.5) * 3);
        pxRect(ctx, ex, ey, 1, 2, rng() > 0.5 ? '#ffe68c' : '#ff7c24');
      }
    }
  }

  ctx.globalAlpha = prevAlpha;
  ctx.imageSmoothingEnabled = prevSmoothing;
}

export function drawPixelSkyLightningPillars(
  ctx: CanvasRenderingContext2D,
  skyPillars: RenderContextState['skyPillars'],
  cameraX: number,
  cameraY: number,
  viewW: number,
  viewH: number,
  time: number,
): void {
  if (!skyPillars || skyPillars.length === 0) return;

  const prevSmoothing = ctx.imageSmoothingEnabled;
  const prevAlpha = ctx.globalAlpha;
  ctx.imageSmoothingEnabled = false;

  for (let i = 0; i < skyPillars.length; i++) {
    const p = skyPillars[i];
    const halfW = Math.round((p.width ?? 30) * 0.5);
    const px = Math.floor(p.x);
    const yTop = Math.floor(p.yTop);
    const yBottom = Math.floor(p.yBottom);
    const h = Math.max(8, yBottom - yTop);

    if (
      px + halfW + 32 < cameraX ||
      px - halfW - 32 > cameraX + viewW ||
      yBottom < cameraY - 32 ||
      yTop > cameraY + viewH + 32
    ) {
      continue;
    }

    const seed = hashString(p.id ?? `${px}_${yTop}`);
    const chargeProg = clamp01(
      1 - Math.max(0, p.timer - 0.28) / Math.max(0.01, p.maxTelegraph),
    );

    if (p.acousticJade) {
      if (!p.struck) {
        const blink = Math.floor(time * 24) % 2 === 0;
        const beamW = Math.max(6, Math.round(halfW * 2 * (0.38 + chargeProg * 0.62)));
        ctx.globalAlpha = prevAlpha * (blink ? 0.34 : 0.24);
        pxRect(ctx, px - Math.floor(beamW * 0.5), yTop, beamW, h, blink ? '#38bdf8' : '#2dd4bf');
        ctx.globalAlpha = prevAlpha;
        pxRect(ctx, px - 1, yTop, 2, h, blink ? '#e0f2fe' : '#5eead4');
        // Dashed pixel guide ticks along column
        for (let gy = yTop + 8; gy < yBottom - 8; gy += 16) {
          pxRect(ctx, px - 3, gy, 6, 1, '#99f6e4');
        }
        pxShockRing(ctx, px, yBottom - 3, halfW, 4, blink ? '#7dd3fc' : '#2dd4bf', 2);
        pxStarburst(ctx, px, yBottom - 4, 6, 1, '#f0fdfa', '#5eead4');
      } else {
        // Erupting Luminous Blue-Jade Acoustic Resonance Pillar
        ctx.globalAlpha = prevAlpha * 0.78;
        pxRect(ctx, px - halfW, yTop, halfW * 2, h, '#083344');
        ctx.globalAlpha = prevAlpha;
        pxRect(ctx, px - Math.round(halfW * 0.65), yTop, Math.round(halfW * 1.3), h, '#0ea5e9');
        pxRect(ctx, px - Math.round(halfW * 0.35), yTop, Math.round(halfW * 0.7), h, '#5eead4');
        pxRect(ctx, px - 2, yTop, 4, h, '#f0fdfa');
        pxLightningBolt(
          ctx,
          px,
          yTop,
          px,
          yBottom,
          Math.max(4, Math.round(halfW * 0.4)),
          seed + Math.floor(time * 30),
          '#38bdf8',
          '#ffffff',
          2,
        );
        for (let r = 0; r < 3; r++) {
          const ry = Math.floor(yBottom - 18 - r * 36 + Math.sin(time * 16 + r) * 4);
          pxShockRing(ctx, px, ry, halfW + 5, 4, '#e0f2fe', 1);
        }
        pxShockRing(ctx, px, yBottom - 2, halfW + 10, 5, '#5eead4', 2);
        pxStarburst(ctx, px, yBottom - 4, 10, 3, '#ffffff', '#2dd4bf');
      }
      continue;
    }

    if (p.lethalSkyStrike) {
      if (!p.struck) {
        const blink = Math.floor(time * 28) % 2 === 0;
        const beamW = Math.max(8, Math.round(halfW * 2 * (0.42 + chargeProg * 0.58)));
        ctx.globalAlpha = prevAlpha * (blink ? 0.34 : 0.26);
        pxRect(ctx, px - Math.floor(beamW * 0.5), yTop, beamW, h, blink ? '#ffce48' : '#dc2a44');
        ctx.globalAlpha = prevAlpha;
        pxRect(ctx, px - 2, yTop, 4, h, blink ? '#ffe878' : '#ff4252');
        // Precursor crackling lightning thread
        if (chargeProg > 0.45) {
          pxLightningBolt(
            ctx,
            px,
            yTop,
            px,
            yBottom,
            3,
            seed + Math.floor(time * 24),
            '#ff4252',
            '#ffe878',
            1,
          );
        }
        pxShockRing(ctx, px, yBottom - 3, halfW + 2, 4, blink ? '#ff2a38' : '#ffe878', 2);
        pxRect(ctx, px - halfW, yBottom - 3, halfW * 2, 2, blink ? '#ff2a38' : '#ffe878');
        pxStarburst(ctx, px, yBottom - 4, 7, 2, '#ffffff', '#ff4252');
      } else {
        // Massive Vertical Black-Gold Heavenly Lightning Pillar
        ctx.globalAlpha = prevAlpha * 0.88;
        pxRect(ctx, px - halfW, yTop, halfW * 2, h, '#12041c');
        ctx.globalAlpha = prevAlpha;
        pxRect(ctx, px - Math.round(halfW * 0.65), yTop, Math.round(halfW * 1.3), h, '#e8a825');
        pxRect(ctx, px - Math.round(halfW * 0.38), yTop, Math.round(halfW * 0.76), h, '#fff099');
        pxRect(ctx, px - 3, yTop, 6, h, '#ffffff');
        // Twin jagged lightning bolts crashing down the pillar
        pxLightningBolt(
          ctx,
          px - 4,
          yTop,
          px + 2,
          yBottom,
          Math.max(6, Math.round(halfW * 0.7)),
          seed + Math.floor(time * 42),
          '#e8a825',
          '#ffffff',
          3,
        );
        pxLightningBolt(
          ctx,
          px + 4,
          yTop,
          px - 2,
          yBottom,
          Math.max(5, Math.round(halfW * 0.55)),
          seed + 97 + Math.floor(time * 38),
          '#ff4d6d',
          '#fff099',
          2,
        );
        pxShockRing(ctx, px, yBottom - 2, halfW + 12, 5, '#ffe878', 2);
        pxStarburst(ctx, px, yBottom - 4, 12, 3, '#ffffff', '#ffe878');
      }
      continue;
    }

    // Standard Sky Lightning Pillar (violet-crimson telegraph -> black-violet/gold strike)
    if (!p.struck) {
      const blink = Math.floor(time * 24) % 2 === 0;
      ctx.globalAlpha = prevAlpha * (blink ? 0.36 : 0.24);
      pxRect(ctx, px - 10, yTop, 20, h, blink ? '#ff4876' : '#ba54ff');
      ctx.globalAlpha = prevAlpha;
      pxRect(ctx, px - 1, yTop, 2, h, blink ? '#ff85a1' : '#d28cff');
      pxShockRing(ctx, px, yBottom - 3, Math.max(10, halfW), 4, blink ? '#ff85a1' : '#d28cff', 2);
      pxStarburst(ctx, px, yBottom - 4, 5, 1, '#ffffff', '#d28cff');
    } else {
      ctx.globalAlpha = prevAlpha * 0.85;
      pxRect(ctx, px - 12, yTop, 24, h, '#220834');
      ctx.globalAlpha = prevAlpha;
      pxRect(ctx, px - 7, yTop, 14, h, '#c77dff');
      pxRect(ctx, px - 3, yTop, 6, h, '#ffe680');
      pxRect(ctx, px - 1, yTop, 2, h, '#ffffff');
      pxLightningBolt(
        ctx,
        px,
        yTop,
        px,
        yBottom,
        7,
        seed + Math.floor(time * 38),
        '#c77dff',
        '#ffffff',
        2,
      );
      pxShockRing(ctx, px, yBottom - 2, Math.max(14, halfW + 8), 5, '#ffe680', 2);
      pxStarburst(ctx, px, yBottom - 4, 10, 3, '#ffffff', '#ffe680');
    }
  }

  ctx.globalAlpha = prevAlpha;
  ctx.imageSmoothingEnabled = prevSmoothing;
}

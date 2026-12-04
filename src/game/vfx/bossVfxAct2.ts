/**
 * Custom Pixel-Art Boss & Mini-Boss VFX — Act 2 (Hắc Huyết)
 * Covers: Trần (2), Thủy Tinh (3), Mặc (2), Chu (1), Lý (2), Mộc (2)
 * Anchor (0, 0) is ground/feet level facing right; renderer mirrors via scale(-1, 1).
 */

import {
  type VfxDefinition,
  clamp01,
  easeOutCubic,
  easeOutExpo,
  pxRect,
  pxDisc,
  pxStarburst,
  pxSlashArc,
  pxShockRing,
  pxLightningBolt,
  spawnVfxParticle,
  updateVfxParticles,
  drawVfxParticles,
} from './pixelVfxCore';

export type BossAct2VfxKey =
  | 'tran_water_slash'
  | 'tran_tidal_surge'
  | 'thuy_tinh_lightning'
  | 'thuy_tinh_trident_cleave'
  | 'thuy_tinh_tsunami'
  | 'mac_sonic_ring'
  | 'mac_stone_spike'
  | 'chu_fire_vortex'
  | 'ly_molten_cleave'
  | 'ly_furnace_slam'
  | 'moc_root_eruption'
  | 'moc_leaf_vortex'
  | 'htdt_stone_sweep'
  | 'htdt_earth_stomp'
  | 'htdt_mountain_charge'
  | 'st_tan_vien_combo'
  | 'st_stone_pillars'
  | 'st_meteor_boulder'
  | 'st_earth_rend'
  | 'st_black_thunder_wrath'
  | 'st_tam_linh_phantoms'
  | 'st_headwater_vortex'
  | 'st_heaven_sunder';

function drawRotatedLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rot: number,
  size: number,
  fillCol: string,
  highlightCol: string,
): void {
  ctx.save();
  ctx.translate(Math.floor(x), Math.floor(y));
  ctx.rotate(rot);
  const w = Math.max(3, Math.round(size + 2));
  const h = Math.max(2, Math.round(size));
  pxRect(ctx, -w * 0.5, -h * 0.5, w, h, fillCol);
  pxRect(ctx, -w * 0.5 + 1, -h * 0.5, Math.max(1, w - 2), 1, highlightCol);
  ctx.restore();
}

export const BOSS_ACT2_VFX_DEFS: Record<BossAct2VfxKey, VfxDefinition> = {
  /** 1. Trần — Razor-sharp dark-ocean/cyan saber crescent (cx=16, cy=-24, rx=52, ry=28) */
  tran_water_slash: {
    duration: 0.44,
    defaultScale: 1,
    defaultPalette: ['#061826', '#0e4160', '#1888ab', '#4ad8ed', '#ffffff'],
    lightColor: '#38bdf8',
    lightRadius: 78,
    lightIntensity: 0.9,
    init(inst, rng) {
      for (let i = 0; i < 20; i++) {
        const u = i / 20;
        // Horizontal/diagonal saber arc from upper-back (-1.05 rad) through front (+0.78 rad)
        const a = -1.05 + u * 1.83;
        const px = 16 + Math.cos(a) * 52;
        const py = -24 + Math.sin(a) * 28;
        const isMist = i % 4 === 0;
        spawnVfxParticle(inst, {
          x: px + (rng() - 0.5) * 4,
          y: py + (rng() - 0.5) * 4,
          vx: Math.cos(a) * (36 + rng() * 52) - Math.sin(a) * 28,
          vy: Math.sin(a) * (20 + rng() * 34) + Math.cos(a) * 18,
          life: isMist ? 0.24 + rng() * 0.16 : 0.2 + rng() * 0.18,
          size: isMist ? 3 : 2,
          color: isMist ? inst.palette[3] : i % 2 === 0 ? inst.palette[4] : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: isMist ? -10 : 140,
          drag: isMist ? 3.5 : 1.5,
          kind: isMist ? 'smoke' : 'droplet',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.7);
      const sweep = easeOutExpo(clamp01(p * 1.75));
      // Subtle horizontal wake ribbon behind the blade
      pxSlashArc(
        ctx,
        16,
        -24,
        48,
        25,
        -1.08 + sweep * 0.25,
        -1.08 + sweep * 1.85,
        8 * fade,
        [inst.palette[0], inst.palette[1], inst.palette[1], inst.palette[2], inst.palette[3]],
        0.5 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const sweep = easeOutExpo(clamp01(p * 1.7));
      const startA = -1.05 + Math.max(0, p - 0.1) * 0.9;
      const endA = -1.05 + sweep * 1.85;

      pxSlashArc(ctx, 16, -24, 52, 28, startA, endA, 11 * (0.4 + 0.6 * fade), inst.palette, fade);

      // Trailing crisp white-cyan foam flecks along the crescent tail
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      for (let i = 0; i < 6; i++) {
        const u = i / 6;
        const a = startA + (endA - startA) * u * 0.85;
        const fx = 16 + Math.cos(a) * (54 + (i % 2) * 3);
        const fy = -24 + Math.sin(a) * (29 + (i % 2) * 2);
        pxRect(ctx, fx - 1, fy - 1, 2, 2, i % 2 === 0 ? inst.palette[4] : inst.palette[3]);
      }
      ctx.globalAlpha = prevAlpha;

      drawVfxParticles(ctx, inst);
    },
  },

  /** 2. Trần — Surging horizontal crashing wave crest (x advancing 0 -> 76, height 34px) */
  tran_tidal_surge: {
    duration: 0.62,
    defaultScale: 1,
    defaultPalette: ['#061826', '#0e4160', '#1888ab', '#4ad8ed', '#ffffff'],
    lightColor: '#22d3ee',
    lightRadius: 84,
    lightIntensity: 0.95,
    init(inst) {
      inst.data.spawned = 0;
    },
    update(inst, dt, rng) {
      const p = clamp01(inst.t / inst.duration);
      const frontX = easeOutCubic(p) * 76;
      if (p < 0.78 && inst.data.spawned < 24 && rng() < dt * 42) {
        const isFoam = inst.data.spawned % 2 === 0;
        spawnVfxParticle(inst, {
          x: frontX - rng() * 14,
          y: -18 - rng() * 16,
          vx: 26 + rng() * 48,
          vy: -36 - rng() * 54,
          life: 0.24 + rng() * 0.22,
          size: isFoam ? 2 : 3,
          color: isFoam ? inst.palette[4] : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: 195,
          drag: 1.2,
          kind: 'droplet',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const frontX = easeOutCubic(p) * 76;
      const fade = clamp01((1 - p) * 1.65);
      const prevAlpha = ctx.globalAlpha;

      // Trailing sea-foam ground wake behind wave
      ctx.globalAlpha = prevAlpha * 0.75 * fade;
      const wakeW = Math.max(4, Math.round(frontX));
      pxRect(ctx, 0, -4, wakeW, 4, inst.palette[0]);
      pxRect(ctx, 2, -3, Math.max(2, wakeW - 4), 2, inst.palette[1]);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const frontX = easeOutCubic(p) * 76;
      const fade = clamp01((1 - p) * 1.65);
      const crestH = Math.round(34 * Math.sin(clamp01(p * 1.15) * Math.PI * 0.85));
      const prevAlpha = ctx.globalAlpha;

      if (crestH >= 4) {
        ctx.globalAlpha = prevAlpha * fade;
        // Stepped pixel wave body sloping upward toward frontX
        const slices = 7;
        for (let i = 0; i < slices; i++) {
          const u = (i + 1) / slices;
          const sx = Math.max(0, frontX - (slices - i) * 4);
          const sh = Math.max(3, Math.round(crestH * Math.pow(u, 0.8)));
          const sw = 5;
          pxRect(ctx, sx, -sh, sw, sh, inst.palette[0]);
          pxRect(ctx, sx + 1, -sh + 1, sw - 1, Math.max(1, sh - 2), inst.palette[1]);
          pxRect(ctx, sx + 1, -sh + 2, sw - 2, Math.max(1, Math.round(sh * 0.55)), inst.palette[2]);
          // Bright ridge & curling foam pixels at upper crest
          if (i >= slices - 3) {
            pxRect(ctx, sx + 2, -sh, 4, 3, inst.palette[3]);
            pxRect(ctx, sx + 3, -sh - 1, 3, 2, inst.palette[4]);
          }
        }
        // Curling breaking hook over the front lip
        const hookX = frontX + 2;
        const hookY = -crestH + 4;
        pxRect(ctx, hookX, hookY - 2, 5, 4, inst.palette[3]);
        pxRect(ctx, hookX + 2, hookY, 4, 3, inst.palette[4]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 3. Thủy Tinh — Multi-branch heavenly lightning bolt (0,-155)->(0,0) + flash pillar + ground scorch */
  thuy_tinh_lightning: {
    duration: 0.55,
    defaultScale: 1,
    defaultPalette: ['#0b1938', '#1d4ed8', '#38bdf8', '#93c5fd', '#ffffff'],
    lightColor: '#93c5fd',
    lightRadius: 112,
    lightIntensity: 1.2,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + rng() * 0.25;
        const isUp = i % 3 === 0;
        spawnVfxParticle(inst, {
          x: (rng() - 0.5) * 16,
          y: -2 - (isUp ? rng() * 34 : 0),
          vx: Math.cos(a) * (48 + rng() * 78),
          vy: isUp ? -55 - rng() * 75 : -25 - rng() * 45,
          life: 0.22 + rng() * 0.24,
          size: i % 4 === 0 ? 3 : 2,
          color: i % 2 === 0 ? inst.palette[4] : inst.palette[3],
          glowColor: inst.palette[2],
          gravity: 135,
          drag: 2.2,
          kind: 'spark',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const prevAlpha = ctx.globalAlpha;

      // Blinding white-cyan flash pillar during impact window
      if (p < 0.36) {
        const fp = 1 - p / 0.36;
        const colW = Math.max(2, Math.round(22 * fp));
        ctx.globalAlpha = prevAlpha * 0.38 * fp;
        pxRect(ctx, -colW * 0.5, -160, colW, 162, inst.palette[2]);
        ctx.globalAlpha = prevAlpha * 0.65 * fp;
        pxRect(ctx, -Math.max(1, Math.round(colW * 0.45)) * 0.5, -160, Math.max(1, Math.round(colW * 0.45)), 160, inst.palette[4]);
      }

      // Ground scorch mark
      const scorchFade = clamp01((1 - p) * 1.4);
      ctx.globalAlpha = prevAlpha * 0.7 * scorchFade;
      pxDisc(ctx, 0, -2, Math.round(12 + easeOutExpo(p) * 14), inst.palette[0]);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const prevAlpha = ctx.globalAlpha;

      // Multi-branch jagged heavenly lightning bolt
      if (p < 0.52) {
        const bp = 1 - p / 0.52;
        const flicker = Math.floor(inst.t * 36);
        ctx.globalAlpha = prevAlpha * clamp01(bp * 1.35);
        // Main bolt from (0, -155) to (0, 0)
        pxLightningBolt(ctx, 0, -155, 0, 0, 12, inst.seed + flicker, inst.palette[2], inst.palette[4], p < 0.2 ? 3 : 2);
        // Left & right forked secondary branches
        pxLightningBolt(ctx, -2, -112, -26, -34, 8, inst.seed + 7 + flicker, inst.palette[1], inst.palette[3], 1);
        pxLightningBolt(ctx, 3, -84, 28, -22, 8, inst.seed + 13 + flicker, inst.palette[1], inst.palette[4], 1);
      }

      // Expanding ground scorch shock rings
      const exp = easeOutCubic(p);
      const ringFade = clamp01((1 - p) * 1.55);
      ctx.globalAlpha = prevAlpha * ringFade;
      pxShockRing(ctx, 0, -2, 10 + exp * 46, 3 + exp * 11, inst.palette[2], 2);
      pxShockRing(ctx, 0, -2, 6 + exp * 32, 2 + exp * 8, inst.palette[4], 1);

      if (p < 0.35) {
        const sp = 1 - p / 0.35;
        pxStarburst(ctx, 0, -3, 20 * sp + 4, 4, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 4. Thủy Tinh — Massive storm-sea cyan crescent sweep (cx=18, cy=-26, rx=58, ry=36) + mini lightning arcs */
  thuy_tinh_trident_cleave: {
    duration: 0.48,
    defaultScale: 1,
    defaultPalette: ['#071830', '#164e8a', '#2563eb', '#60a5fa', '#eff6ff'],
    lightColor: '#60a5fa',
    lightRadius: 86,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        const u = i / 22;
        const a = -1.9 + u * 2.8;
        const px = 18 + Math.cos(a) * 58;
        const py = -26 + Math.sin(a) * 36;
        const isSpark = i % 2 === 0;
        spawnVfxParticle(inst, {
          x: px,
          y: py,
          vx: -Math.sin(a) * (40 + rng() * 55) + Math.cos(a) * 30,
          vy: Math.cos(a) * (40 + rng() * 55) - 12,
          life: 0.2 + rng() * 0.2,
          size: isSpark ? 2 : 3,
          color: isSpark ? inst.palette[4] : inst.palette[3],
          glowColor: inst.palette[3],
          gravity: isSpark ? 65 : 165,
          drag: 1.8,
          kind: isSpark ? 'spark' : 'droplet',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.6);
      const sweep = easeOutExpo(clamp01(p * 1.65));
      pxSlashArc(
        ctx,
        18,
        -26,
        54,
        33,
        -1.9 + sweep * 0.3,
        -1.9 + sweep * 2.8,
        10 * fade,
        [inst.palette[0], inst.palette[1], inst.palette[1], inst.palette[2], inst.palette[3]],
        0.52 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.7);
      const sweep = easeOutExpo(clamp01(p * 1.6));
      const startA = -1.9 + Math.max(0, p - 0.12) * 1.1;
      const endA = -1.9 + sweep * 2.8;

      pxSlashArc(ctx, 18, -26, 58, 36, startA, endA, 14 * (0.4 + 0.6 * fade), inst.palette, fade);

      // Crackling miniature pxLightningBolt arcs jumping along the crescent blade
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      const flicker = Math.floor(inst.t * 32);
      const span = endA - startA;
      if (span > 0.35) {
        for (let b = 0; b < 2; b++) {
          const a0 = startA + span * (0.15 + b * 0.42);
          const a1 = Math.min(endA, a0 + 0.65);
          pxLightningBolt(
            ctx,
            18 + Math.cos(a0) * 58,
            -26 + Math.sin(a0) * 36,
            18 + Math.cos(a1) * 58,
            -26 + Math.sin(a1) * 36,
            5,
            inst.seed + b * 19 + flicker,
            inst.palette[2],
            inst.palette[4],
            1,
          );
        }
      }
      ctx.globalAlpha = prevAlpha;

      drawVfxParticles(ctx, inst);
    },
  },

  /** 5. Thủy Tinh — Pressurized towering sea-pillar eruption (w=26, h=96 tapering column) */
  thuy_tinh_tsunami: {
    duration: 0.72,
    defaultScale: 1,
    defaultPalette: ['#061826', '#0e4160', '#0284c7', '#38bdf8', '#f0f9ff'],
    lightColor: '#38bdf8',
    lightRadius: 96,
    lightIntensity: 1.05,
    init(inst) {
      inst.data.spawned = 0;
    },
    update(inst, dt, rng) {
      const p = clamp01(inst.t / inst.duration);
      if (p < 0.75 && inst.data.spawned < 26 && rng() < dt * 42) {
        const side = rng() > 0.5 ? 1 : -1;
        const atTop = rng() > 0.4;
        spawnVfxParticle(inst, {
          x: side * (4 + rng() * 12),
          y: atTop ? -64 - rng() * 32 : -6 - rng() * 24,
          vx: side * (28 + rng() * 52),
          vy: atTop ? -45 - rng() * 55 : -30 - rng() * 40,
          life: 0.28 + rng() * 0.26,
          size: rng() > 0.45 ? 2 : 3,
          color: rng() > 0.4 ? inst.palette[4] : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: 210,
          drag: 1.1,
          kind: 'droplet',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.5);
      const exp = easeOutCubic(p);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.75 * fade;
      pxDisc(ctx, 0, -2, 16, inst.palette[0]);
      pxShockRing(ctx, 0, -2, 16 + exp * 28, 4 + exp * 7, inst.palette[1], 3);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const rise = easeOutExpo(clamp01(p * 2.2));
      const fade = clamp01((1 - p) * 1.65);
      const colH = Math.round(96 * rise * (0.45 + 0.55 * fade));
      const prevAlpha = ctx.globalAlpha;

      if (colH >= 6) {
        ctx.globalAlpha = prevAlpha * fade;
        // Tapering pressurized water column (w=26 at base tapering to ~12 at top)
        const bands = 10;
        const bandH = Math.max(2, Math.ceil(colH / bands));
        for (let i = 0; i < bands; i++) {
          const u = i / (bands - 1);
          const yTop = -Math.round((i + 1) * (colH / bands));
          const w = Math.max(10, Math.round(26 - u * 14 + Math.sin(inst.t * 20 + i) * 1.5));
          pxRect(ctx, -w * 0.5, yTop, w, bandH + 1, inst.palette[0]);
          pxRect(ctx, -w * 0.5 + 1, yTop, Math.max(4, w - 2), bandH + 1, inst.palette[2]);
          const innerW = Math.max(2, Math.round(w * 0.5));
          const drift = Math.round(Math.sin(inst.t * 16 + i * 0.9) * 2);
          pxRect(ctx, -innerW * 0.5 + drift, yTop, innerW, bandH + 1, inst.palette[3]);
        }

        // Rising internal white-cyan pressure streaks
        for (let s = 0; s < 4; s++) {
          const sp = ((inst.t * 3.2 + s * 0.25) % 1);
          const sy = -sp * colH;
          const sx = (s - 1.5) * 4;
          pxRect(ctx, sx, sy - 6, 2, 7, inst.palette[4]);
        }

        // Bursting foam crown at the top of the column
        pxDisc(ctx, 0, -colH, Math.round(9 * fade + 3), inst.palette[3]);
        pxDisc(ctx, 0, -colH - 2, Math.round(5 * fade + 2), inst.palette[4]);
      }

      // Spiraling foam pxShockRings at base
      const ringExp = easeOutCubic(p);
      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -3, 14 + ringExp * 26, 4 + ringExp * 6, inst.palette[3], 2);
      pxShockRing(ctx, 0, -14, 10 + ringExp * 18, 3 + ringExp * 4, inst.palette[4], 1);

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 6. Mặc — Concentric expanding harmonic jade-gold soundwave rings + 6 orbiting stone-chime runes */
  mac_sonic_ring: {
    duration: 0.65,
    defaultScale: 1,
    defaultPalette: ['#0b1c17', '#0f766e', '#34d399', '#fbbf24', '#fef3c7'],
    lightColor: '#34d399',
    lightRadius: 86,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = 14 + rng() * 16;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * r,
          y: -24 + Math.sin(a) * r,
          vx: Math.cos(a) * (28 + rng() * 34),
          vy: Math.sin(a) * (28 + rng() * 34),
          life: 0.32 + rng() * 0.24,
          size: 2,
          color: i % 2 === 0 ? inst.palette[2] : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: 0,
          drag: 2.5,
          kind: 'rune',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 4);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = Math.sin(p * Math.PI);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.45 * fade;
      pxDisc(ctx, 0, -24, Math.round(12 + p * 18), inst.palette[0]);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const prevAlpha = ctx.globalAlpha;

      // 3 staggered concentric harmonic jade-gold pxShockRings around (0, -24)
      for (let r = 0; r < 3; r++) {
        const rp = clamp01((p - r * 0.14) / (1 - r * 0.14));
        if (rp <= 0) continue;
        const rad = 8 + easeOutCubic(rp) * 52;
        const fade = clamp01((1 - rp) * 1.45);
        ctx.globalAlpha = prevAlpha * fade;
        const col = r === 0 ? inst.palette[2] : r === 1 ? inst.palette[3] : inst.palette[4];
        pxShockRing(ctx, 0, -24, rad, rad * 0.88, col, r === 0 ? 3 : 2);
      }

      // 6 orbiting stone-chime rune pixels rotating around (0, -24)
      const orbitR = 18 + easeOutCubic(p) * 20;
      const fade = clamp01((1 - p) * 1.6);
      ctx.globalAlpha = prevAlpha * fade;
      for (let i = 0; i < 6; i++) {
        const a = inst.t * 5.6 + (i / 6) * Math.PI * 2;
        const rx = Math.cos(a) * orbitR;
        const ry = -24 + Math.sin(a) * (orbitR * 0.72);
        // Stone-chime pixel glyph: dark frame + jade body + gold chime core
        pxRect(ctx, rx - 2, ry - 3, 4, 6, inst.palette[0]);
        pxRect(ctx, rx - 1, ry - 2, 2, 4, i % 2 === 0 ? inst.palette[2] : inst.palette[3]);
        pxRect(ctx, rx, ry - 1, 1, 2, inst.palette[4]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 7. Mặc — 3 jagged carved basalt & glowing jade-vein monolith spikes erupting from (0,0) to -56px */
  mac_stone_spike: {
    duration: 0.68,
    defaultScale: 1,
    defaultPalette: ['#18161a', '#44403c', '#10b981', '#fbbf24', '#fef3c7'],
    lightColor: '#fbbf24',
    lightRadius: 82,
    lightIntensity: 0.9,
    init(inst, rng) {
      for (let i = 0; i < 20; i++) {
        const isDust = i < 10;
        const dir = i % 2 === 0 ? 1 : -1;
        spawnVfxParticle(inst, {
          x: dir * (4 + rng() * 18),
          y: -2 - rng() * 8,
          vx: dir * (16 + rng() * 48),
          vy: isDust ? -20 - rng() * 24 : -64 - rng() * 68,
          life: isDust ? 0.36 + rng() * 0.24 : 0.28 + rng() * 0.24,
          size: isDust ? 4 : 3,
          color: isDust ? inst.palette[1] : i % 3 === 0 ? inst.palette[3] : inst.palette[1],
          glowColor: inst.palette[4],
          gravity: isDust ? -8 : 225,
          drag: isDust ? 2.6 : 0.9,
          kind: isDust ? 'smoke' : 'shard',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.5);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.7 * fade;
      pxDisc(ctx, 0, -2, 18, inst.palette[0]);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const erupt = easeOutExpo(clamp01(p * 3.1));
      const retract = p > 0.72 ? easeOutCubic((p - 0.72) / 0.28) : 0;
      const scaleH = Math.max(0, erupt - retract);
      const fade = clamp01((1 - p) * 1.8);
      const prevAlpha = ctx.globalAlpha;

      const spikes = [
        { ox: -13, lean: -4, maxH: 40, baseW: 10 },
        { ox: 12, lean: 4, maxH: 44, baseW: 10 },
        { ox: 0, lean: 1, maxH: 56, baseW: 13 },
      ];

      ctx.globalAlpha = prevAlpha * fade;
      for (let s = 0; s < spikes.length; s++) {
        const sp = spikes[s];
        const h = Math.round(sp.maxH * scaleH);
        if (h < 4) continue;
        const steps = 8;
        const segH = Math.max(2, Math.ceil(h / steps));
        for (let i = 0; i < steps; i++) {
          const u = i / (steps - 1);
          const w = Math.max(2, Math.round(sp.baseW * (1 - u * 0.85)));
          const cx = sp.ox + sp.lean * u;
          const yTop = -Math.round((i + 1) * (h / steps));
          pxRect(ctx, cx - w * 0.5, yTop, w, segH + 1, inst.palette[0]);
          if (w > 3) {
            pxRect(ctx, cx - w * 0.5 + 1, yTop, w - 2, segH + 1, inst.palette[1]);
          }
          // Glowing carved jade-gold vein running up the monolith center
          if (i >= 1 && i <= steps - 2) {
            const veinCol = i % 2 === 0 ? inst.palette[2] : inst.palette[3];
            pxRect(ctx, cx + (i % 2 === 0 ? -1 : 0), yTop + 1, 2, Math.max(1, segH - 1), veinCol);
          }
        }
        // Bright tip highlight
        pxRect(ctx, sp.ox + sp.lean - 1, -h, 2, 3, inst.palette[4]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 8. Chu — Spiraling blazing crimson-gold fire tornado column (y=0 to y=-88) */
  chu_fire_vortex: {
    duration: 0.78,
    defaultScale: 1,
    defaultPalette: ['#1c0606', '#991b1b', '#ef4444', '#fb923c', '#fef08a'],
    lightColor: '#ff6b24',
    lightRadius: 102,
    lightIntensity: 1.1,
    init(inst, rng) {
      inst.data.spawned = 0;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * (10 + rng() * 14),
          y: -8 - rng() * 48,
          vx: -Math.sin(a) * 42,
          vy: -48 - rng() * 36,
          life: 0.36 + rng() * 0.28,
          size: i % 3 === 0 ? 4 : 2,
          color: i % 3 === 0 ? inst.palette[0] : i % 2 === 0 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: -18,
          drag: 1.2,
          kind: i % 3 === 0 ? 'smoke' : 'ember',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
    },
    update(inst, dt, rng) {
      const p = clamp01(inst.t / inst.duration);
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        pt.vx += (-pt.x * 3.5) * dt;
      }
      if (p < 0.72 && inst.data.spawned < 26 && rng() < dt * 28) {
        const a = inst.t * 10 + rng() * 1.5;
        const rad = 8 + rng() * 16;
        const isSmoke = rng() < 0.32;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * rad,
          y: -6 - rng() * 24,
          vx: -Math.sin(a) * 48,
          vy: -56 - rng() * 34,
          life: 0.32 + rng() * 0.22,
          size: isSmoke ? 3 : 2,
          color: isSmoke ? inst.palette[0] : rng() > 0.4 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: -16,
          drag: 1.3,
          kind: isSmoke ? 'smoke' : 'ember',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.45) * clamp01(p * 6);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.8 * fade;
      pxShockRing(ctx, 0, -2, 24 + p * 14, 7 + p * 3, inst.palette[1], 3);

      // Rear spiral flame ribbon segments
      for (let i = 0; i < 12; i++) {
        const u = i / 11;
        const spin = inst.t * 11 + u * Math.PI * 3.4;
        if (Math.sin(spin) >= 0) continue;
        const r = 8 + u * 20;
        const fx = Math.cos(spin) * r;
        const fy = -u * 88;
        pxRect(ctx, fx - 4, fy - 3, 8, 6, inst.palette[1]);
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const rise = easeOutCubic(clamp01(p * 2.4));
      const fade = clamp01((1 - p) * 1.5);
      const maxH = Math.round(88 * rise);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      // Oscillating crimson-gold fire tornado column from y=0 to y=-88
      const steps = 14;
      for (let i = 0; i < steps; i++) {
        const u = i / (steps - 1);
        const y = -Math.round(u * maxH);
        const funnelR = 7 + u * 18;
        const wave = Math.sin(inst.t * 14 + u * 5.8) * funnelR * 0.72;
        const w = Math.max(4, Math.round(10 + u * 14));
        pxRect(ctx, wave - w * 0.5, y - 4, w, 6, inst.palette[0]);
        pxRect(ctx, wave - w * 0.42, y - 3, Math.max(3, w * 0.84), 5, inst.palette[2]);
        const coreW = Math.max(2, Math.round(w * 0.5));
        pxRect(ctx, wave - coreW * 0.5, y - 3, coreW, 4, i % 2 === 0 ? inst.palette[3] : inst.palette[4]);
      }

      // Ground blaze ring
      pxShockRing(ctx, 0, -2, 16 + p * 16, 5 + p * 4, inst.palette[3], 2);
      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 9. Lý — Red-hot molten iron mace/blade crescent (cx=16, cy=-26, rx=58, ry=40) dripping fiery slag */
  ly_molten_cleave: {
    duration: 0.52,
    defaultScale: 1,
    defaultPalette: ['#1c0907', '#7c1d0a', '#ea580c', '#fbbf24', '#fff7ed'],
    lightColor: '#ff7b29',
    lightRadius: 86,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        const u = i / 22;
        const a = -2.0 + u * 2.95;
        const px = 16 + Math.cos(a) * 58;
        const py = -26 + Math.sin(a) * 40;
        spawnVfxParticle(inst, {
          x: px + (rng() - 0.5) * 6,
          y: py + (rng() - 0.5) * 6,
          vx: -Math.sin(a) * (24 + rng() * 38) + (rng() - 0.5) * 32,
          vy: Math.cos(a) * 16 - 10 + rng() * 25,
          life: 0.28 + rng() * 0.24,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 3 === 0 ? inst.palette[4] : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: 240,
          drag: 1.1,
          kind: i % 2 === 0 ? 'ember' : 'spark',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.55);
      const sweep = easeOutExpo(clamp01(p * 1.6));
      pxSlashArc(
        ctx,
        16,
        -26,
        54,
        37,
        -2.0 + sweep * 0.3,
        -2.0 + sweep * 2.95,
        11 * fade,
        [inst.palette[0], inst.palette[1], inst.palette[1], inst.palette[2], inst.palette[3]],
        0.55 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.65);
      const sweep = easeOutExpo(clamp01(p * 1.55));
      const startA = -2.0 + Math.max(0, p - 0.14) * 1.15;
      const endA = -2.0 + sweep * 2.95;

      pxSlashArc(ctx, 16, -26, 58, 40, startA, endA, 15 * (0.42 + 0.58 * fade), inst.palette, fade);

      // Molten slag drip beads falling from the lower arc
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      for (let i = 0; i < 6; i++) {
        const a = startA + (endA - startA) * ((i + 0.4) / 6);
        const dx = 16 + Math.cos(a) * 60;
        const dy = -26 + Math.sin(a) * 41 + p * 18;
        pxRect(ctx, dx - 1, dy - 2, 2, 4, inst.palette[3]);
        pxRect(ctx, dx - 1, dy + 1, 2, 2, inst.palette[4]);
      }
      ctx.globalAlpha = prevAlpha;

      drawVfxParticles(ctx, inst);
    },
  },

  /** 10. Lý — Molten furnace ground pxShockRing (rx=76, ry=18) + dark-ember burst disc at (0,-10) */
  ly_furnace_slam: {
    duration: 0.66,
    defaultScale: 1,
    defaultPalette: ['#140a08', '#451208', '#ea580c', '#fb923c', '#fef3c7'],
    lightColor: '#f97316',
    lightRadius: 96,
    lightIntensity: 1.05,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const isSoot = i < 10;
        const dir = i % 2 === 0 ? 1 : -1;
        spawnVfxParticle(inst, {
          x: dir * (4 + rng() * 34),
          y: -4 - rng() * 8,
          vx: dir * (18 + rng() * 68),
          vy: isSoot ? -28 - rng() * 30 : -72 - rng() * 84,
          life: isSoot ? 0.4 + rng() * 0.24 : 0.28 + rng() * 0.24,
          size: isSoot ? 4 + Math.floor(rng() * 2) : 3,
          color: isSoot ? inst.palette[0] : i % 3 === 0 ? inst.palette[4] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: isSoot ? -10 : 215,
          drag: isSoot ? 2.2 : 1.0,
          kind: isSoot ? 'smoke' : 'shard',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.5);
      const discR = Math.round(14 + easeOutExpo(p) * 16);
      const prevAlpha = ctx.globalAlpha;

      // Dark-ember burst disc at (0, -10)
      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxDisc(ctx, 0, -10, discR, inst.palette[0]);
      pxDisc(ctx, 0, -10, Math.max(2, Math.round(discR * 0.62)), inst.palette[1]);
      pxDisc(ctx, 0, -10, Math.max(1, Math.round(discR * 0.3)), inst.palette[2]);

      ctx.globalAlpha = prevAlpha * 0.7 * fade;
      pxShockRing(ctx, 0, -2, 18 + easeOutCubic(p) * 58, 5 + easeOutCubic(p) * 13, inst.palette[0], 3);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const exp = easeOutCubic(p);
      const fade = clamp01((1 - p) * 1.6);
      const rx = 18 + exp * 58; // reaches 76
      const ry = 5 + exp * 13; // reaches 18
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -2, rx, ry, inst.palette[2], 3);
      pxShockRing(ctx, 0, -3, rx * 0.76, ry * 0.76, inst.palette[3], 2);
      pxShockRing(ctx, 0, -3, rx * 0.5, ry * 0.5, inst.palette[4], 1);

      if (p < 0.38) {
        const sp = 1 - p / 0.38;
        pxStarburst(ctx, 0, -10, 20 * sp + 4, 4, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 11. Mộc — 5 tangled dark-bark thorny pixel roots & bioluminescent jade-sap tendrils (y=0 to y=-58) */
  moc_root_eruption: {
    duration: 0.7,
    defaultScale: 1,
    defaultPalette: ['#120e0c', '#3d281c', '#15803d', '#4ade80', '#dcfce7'],
    lightColor: '#4ade80',
    lightRadius: 84,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        spawnVfxParticle(inst, {
          x: (rng() - 0.5) * 44,
          y: -8 - rng() * 44,
          vx: (rng() - 0.5) * 32,
          vy: -22 - rng() * 34,
          life: 0.36 + rng() * 0.3,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 3 === 0 ? inst.palette[4] : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: -14,
          drag: 2.0,
          kind: i % 2 === 0 ? 'ember' : 'rune',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const erupt = easeOutExpo(clamp01(p * 2.8));
      const fade = clamp01((1 - p) * 1.65);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxDisc(ctx, 0, -2, 18, inst.palette[0]);
      // 2 rear tangled dark-bark roots
      const backRoots = [
        { ox: -14, sway: -6, h: 42 },
        { ox: 14, sway: 6, h: 46 },
      ];
      for (let r = 0; r < backRoots.length; r++) {
        const br = backRoots[r];
        const ch = Math.round(br.h * erupt);
        for (let i = 0; i < 7; i++) {
          const u = i / 6;
          const x = br.ox + Math.sin(u * Math.PI * 1.5 + r) * br.sway;
          const y = -Math.round(u * ch);
          pxRect(ctx, x - 2, y - 4, 4, 6, inst.palette[0]);
          pxRect(ctx, x - 1, y - 3, 2, 5, inst.palette[1]);
        }
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const erupt = easeOutExpo(clamp01(p * 2.7));
      const fade = clamp01((1 - p) * 1.7);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      // 3 foreground tangled thorny roots + bioluminescent jade-sap tendrils up to y=-58
      const frontRoots = [
        { ox: -8, sway: 7, h: 52, phase: 0.4 },
        { ox: 0, sway: -5, h: 58, phase: 1.8 },
        { ox: 9, sway: 6, h: 48, phase: 3.1 },
      ];
      for (let r = 0; r < frontRoots.length; r++) {
        const fr = frontRoots[r];
        const ch = Math.round(fr.h * erupt);
        const steps = 9;
        for (let i = 0; i < steps; i++) {
          const u = i / (steps - 1);
          const x = fr.ox + Math.sin(u * Math.PI * 2 + fr.phase) * fr.sway;
          const y = -Math.round(u * ch);
          const w = Math.max(2, Math.round(6 * (1 - u * 0.6)));
          // Bark + core
          pxRect(ctx, x - w * 0.5, y - 5, w, 6, inst.palette[0]);
          pxRect(ctx, x - w * 0.5 + 1, y - 4, Math.max(1, w - 2), 5, inst.palette[1]);
          // Bioluminescent jade-sap tendril vein winding along root
          const vx = x + Math.cos(u * Math.PI * 2.5 + fr.phase) * 2;
          pxRect(ctx, vx, y - 4, 2, 4, i % 2 === 0 ? inst.palette[3] : inst.palette[2]);
          // Sharp pixel thorns sticking out left/right
          if (i % 2 === 1 && i < steps - 1) {
            const thornDir = i % 4 === 1 ? -1 : 1;
            pxRect(ctx, x + thornDir * (w * 0.5), y - 3, 3, 2, inst.palette[1]);
            pxRect(ctx, x + thornDir * (w * 0.5 + 2), y - 4, 1, 1, inst.palette[3]);
          }
        }
        // Glowing emerald bud tip
        const tipX = fr.ox + Math.sin(Math.PI * 2 + fr.phase) * fr.sway;
        pxRect(ctx, tipX - 1, -ch - 2, 2, 3, inst.palette[4]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 12. Mộc — Swirling storm of crisp pixel emerald/amber spirit leaves & jade wind ribbons around (0,-28) */
  moc_leaf_vortex: {
    duration: 0.75,
    defaultScale: 1,
    defaultPalette: ['#071e16', '#047857', '#34d399', '#fbbf24', '#ecfdf5'],
    lightColor: '#34d399',
    lightRadius: 88,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        const a = (i / 22) * Math.PI * 2;
        const rad = 12 + rng() * 24;
        const isLeaf = i < 16;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * rad,
          y: -14 - rng() * 28,
          vx: -Math.sin(a) * (46 + rng() * 34),
          vy: -14 - rng() * 24,
          life: 0.44 + rng() * 0.28,
          size: isLeaf ? 2 + Math.floor(rng() * 2) : 2,
          color: isLeaf ? (i % 3 === 0 ? inst.palette[3] : inst.palette[2]) : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: isLeaf ? 14 : -10,
          drag: 0.9,
          kind: isLeaf ? 'leaf' : 'spark',
          rot: rng() * Math.PI * 2,
          vrot: (rng() > 0.5 ? 1 : -1) * (5 + rng() * 6),
        });
      }
    },
    update(inst, dt) {
      // Keep leaves swirling in a wind vortex around (0, -28)
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        const dx = pt.x;
        const dy = pt.y + 28;
        pt.vx += (-dx * 4.5 - dy * 3.8) * dt;
        pt.vy += (-dy * 3.5 + dx * 2.2) * dt;
      }
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = Math.sin(p * Math.PI);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.65 * fade;
      pxShockRing(ctx, 0, -28, 34, 18, inst.palette[1], 2);
      // Rear glowing jade wind ribbon segments
      for (let i = 0; i < 8; i++) {
        const a = inst.t * 8.5 + (i / 8) * Math.PI * 2;
        if (Math.sin(a) >= 0) continue;
        pxRect(ctx, Math.cos(a) * 32 - 2, -28 + Math.sin(a) * 16 - 1, 5, 2, inst.palette[1]);
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.5) * clamp01(p * 6);
      const prevAlpha = ctx.globalAlpha;

      // Glowing jade wind ribbons sweeping around (0, -28)
      const spin = inst.t * 9.2;
      pxSlashArc(ctx, 0, -28, 36, 18, spin, spin + 2.3, 5 * fade, inst.palette, 0.78 * fade);
      pxSlashArc(ctx, 0, -20, 26, 12, spin + 2.8, spin + 4.8, 4 * fade, inst.palette, 0.65 * fade);

      // Draw crisp rotated emerald/amber pixel spirit leaves + non-leaf sparks
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        const ratio = clamp01(pt.life / Math.max(0.01, pt.maxLife));
        ctx.globalAlpha = prevAlpha * Math.min(1, ratio * 1.45);
        if (pt.kind === 'leaf') {
          drawRotatedLeaf(ctx, pt.x, pt.y, pt.rot, pt.size, pt.color, pt.glowColor ?? inst.palette[4]);
        } else {
          pxRect(ctx, pt.x - 1, pt.y - 1, 2, 2, pt.color);
        }
      }
      ctx.globalAlpha = prevAlpha;
    },
  },

  /** 13. Hắc Thạch Đại Tướng — Heavy blue-stone & black-blood greatsword cleave */
  htdt_stone_sweep: {
    duration: 0.48,
    defaultScale: 1,
    defaultPalette: ['#120814', '#4c0519', '#881337', '#f43f5e', '#ffe4e6'],
    lightColor: '#f43f5e',
    lightRadius: 88,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        const u = i / 22;
        const a = -1.35 + u * 2.1;
        const isRock = i % 3 === 0;
        spawnVfxParticle(inst, {
          x: 18 + Math.cos(a) * 56,
          y: -28 + Math.sin(a) * 24,
          vx: Math.cos(a) * (42 + rng() * 54),
          vy: Math.sin(a) * (20 + rng() * 32) - 18,
          life: 0.28 + rng() * 0.2,
          size: isRock ? 3 : 2,
          color: isRock ? '#6b85a8' : i % 2 === 0 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: isRock ? 260 : 80,
          drag: 1.8,
          kind: isRock ? 'shard' : 'ember',
          rot: rng() * Math.PI,
          vrot: (rng() - 0.5) * 10,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.7);
      const sweep = easeOutExpo(clamp01(p * 1.8));
      pxSlashArc(
        ctx,
        18,
        -28,
        54,
        22,
        -1.35 + sweep * 0.25,
        -1.35 + sweep * 2.15,
        10 * fade,
        ['#0d1117', '#364b63', '#5b7899', '#8da9c9', '#cbd5e1'],
        0.65 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const sweep = easeOutExpo(clamp01(p * 1.75));
      const startA = -1.3 + Math.max(0, p - 0.12) * 1.0;
      const endA = -1.3 + sweep * 2.15;
      pxSlashArc(ctx, 18, -28, 58, 24, startA, endA, 13 * (0.35 + 0.65 * fade), inst.palette, fade);
      drawVfxParticles(ctx, inst);
    },
  },

  /** 14. Hắc Thạch Đại Tướng — Crushing earth stomp shock ring & jagged basalt shards */
  htdt_earth_stomp: {
    duration: 0.56,
    defaultScale: 1,
    defaultPalette: ['#120814', '#364b63', '#881337', '#f43f5e', '#cbd5e1'],
    lightColor: '#e11d48',
    lightRadius: 92,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const side = i % 2 === 0 ? 1 : -1;
        const isRock = i % 3 !== 0;
        spawnVfxParticle(inst, {
          x: side * (6 + rng() * 24),
          y: -2 - rng() * 6,
          vx: side * (36 + rng() * 78),
          vy: -55 - rng() * 95,
          life: 0.34 + rng() * 0.24,
          size: isRock ? 3 : 2,
          color: isRock ? (i % 4 === 0 ? '#5b7899' : '#364b63') : '#f43f5e',
          glowColor: '#ffe4e6',
          gravity: isRock ? 340 : 120,
          drag: 1.2,
          kind: isRock ? 'shard' : 'ember',
          rot: 0,
          vrot: (rng() - 0.5) * 12,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const rad = 14 + easeOutExpo(p) * 56;
      const fade = clamp01((1 - p) * 1.6);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -2, rad, Math.max(4, rad * 0.24), '#5b7899', 2);
      pxShockRing(ctx, 0, -2, rad * 0.68, Math.max(3, rad * 0.16), '#f43f5e', 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const pop = easeOutExpo(clamp01(p * 3.0));
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;

      // Jagged basalt rock spikes erupting around stomp point
      const shards = [-26, -12, 0, 14, 28];
      for (let i = 0; i < shards.length; i++) {
        const sx = shards[i];
        const h = Math.round((i === 2 ? 26 : 16 + (i % 2) * 5) * pop);
        pxRect(ctx, sx - 3, -h, 6, h, '#1b2633');
        pxRect(ctx, sx - 2, -h + 2, 4, Math.max(2, h - 2), '#455873');
        pxRect(ctx, sx - 1, -h + 2, 2, Math.max(1, h - 5), '#8da9c9');
        pxRect(ctx, sx, -Math.round(h * 0.55), 1, Math.round(h * 0.45), '#f43f5e');
      }
      if (p < 0.35) {
        pxStarburst(ctx, 0, -4, 14 * (1 - p * 2.2), 3, '#ffe4e6', '#f43f5e');
      }
      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 15. Hắc Thạch Đại Tướng — Mountain charge horizontal stone ram & black-blood wake */
  htdt_mountain_charge: {
    duration: 0.46,
    defaultScale: 1,
    defaultPalette: ['#120814', '#364b63', '#9e1c4a', '#f43f5e', '#ffe4e6'],
    lightColor: '#e11d48',
    lightRadius: 84,
    lightIntensity: 0.9,
    init(inst, rng) {
      for (let i = 0; i < 20; i++) {
        const isRock = i % 2 === 0;
        spawnVfxParticle(inst, {
          x: -10 + (rng() - 0.5) * 24,
          y: -6 - rng() * 34,
          vx: -60 - rng() * 90,
          vy: -20 - rng() * 45,
          life: 0.25 + rng() * 0.2,
          size: isRock ? 3 : 2,
          color: isRock ? '#6b85a8' : '#f43f5e',
          glowColor: '#ffe4e6',
          gravity: isRock ? 260 : 40,
          drag: 1.6,
          kind: isRock ? 'shard' : 'ember',
          rot: 0,
          vrot: (rng() - 0.5) * 10,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.7);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.75 * fade;
      for (let i = 0; i < 5; i++) {
        const y = -10 - i * 8;
        const len = 28 + (i % 2) * 14;
        pxRect(ctx, -len - p * 18, y, len, 2, i % 2 === 0 ? '#5b7899' : '#9e1c4a');
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      pxSlashArc(ctx, 16, -26, 30, 32, -0.95, 0.95, 11 * fade, inst.palette, fade);
      pxStarburst(ctx, 42, -26, 8 * fade, 2, '#ffe4e6', '#f43f5e');
      drawVfxParticles(ctx, inst);
    },
  },

  /** 16. Sơn Tinh — Tản Viên spear-staff crescent cleave with violet-gold lightning */
  st_tan_vien_combo: {
    duration: 0.44,
    defaultScale: 1,
    defaultPalette: ['#160624', '#581c87', '#a855f7', '#fde047', '#ffffff'],
    lightColor: '#c084fc',
    lightRadius: 92,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 20; i++) {
        const a = -1.25 + (i / 20) * 2.15;
        spawnVfxParticle(inst, {
          x: 20 + Math.cos(a) * 54,
          y: -32 + Math.sin(a) * 30,
          vx: Math.cos(a) * (48 + rng() * 56),
          vy: Math.sin(a) * (24 + rng() * 36),
          life: 0.24 + rng() * 0.18,
          size: 2,
          color: i % 3 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: 50,
          drag: 2.2,
          kind: i % 2 === 0 ? 'spark' : 'ember',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.65);
      const sweep = easeOutExpo(clamp01(p * 1.8));
      pxSlashArc(ctx, 18, -32, 50, 28, -1.25, -1.25 + sweep * 2.15, 8 * fade, inst.palette, 0.55 * fade);
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const sweep = easeOutExpo(clamp01(p * 1.75));
      const startA = -1.25 + Math.max(0, p - 0.1) * 1.0;
      const endA = -1.25 + sweep * 2.15;
      pxSlashArc(ctx, 20, -32, 54, 30, startA, endA, 12 * (0.4 + 0.6 * fade), inst.palette, fade);
      if (p < 0.72) {
        const bx = 20 + Math.cos(endA - 0.5) * 52;
        const by = -32 + Math.sin(endA - 0.5) * 28;
        const ex = 20 + Math.cos(endA) * 54;
        const ey = -32 + Math.sin(endA) * 30;
        pxLightningBolt(ctx, bx, by, ex, ey, 4, inst.seed + Math.floor(inst.t * 34), '#a855f7', '#ffffff', 2);
      }
      drawVfxParticles(ctx, inst);
    },
  },

  /** 17. Sơn Tinh — Erupting basalt stone monolith pillars with Hắc Linh violet veins */
  st_stone_pillars: {
    duration: 0.72,
    defaultScale: 1,
    defaultPalette: ['#12081c', '#2e2440', '#6b21a8', '#c084fc', '#fef08a'],
    lightColor: '#a855f7',
    lightRadius: 96,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const isRock = i % 3 !== 0;
        spawnVfxParticle(inst, {
          x: (rng() - 0.5) * 56,
          y: -4 - rng() * 48,
          vx: (rng() - 0.5) * 65,
          vy: -45 - rng() * 90,
          life: 0.35 + rng() * 0.28,
          size: isRock ? 3 : 2,
          color: isRock ? '#564b6b' : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: isRock ? 280 : -15,
          drag: 1.4,
          kind: isRock ? 'shard' : 'ember',
          rot: 0,
          vrot: (rng() - 0.5) * 10,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.6);
      const rad = 16 + easeOutExpo(p) * 44;
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.8 * fade;
      pxShockRing(ctx, 0, -2, rad, Math.max(4, rad * 0.22), '#a855f7', 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const erupt = easeOutExpo(clamp01(p * 2.8));
      const fade = clamp01((1 - p) * 1.7);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;

      const pillars = [
        { ox: -24, w: 10, h: 46 },
        { ox: -8, w: 12, h: 64 },
        { ox: 10, w: 11, h: 58 },
        { ox: 26, w: 9, h: 42 },
      ];
      for (let i = 0; i < pillars.length; i++) {
        const pl = pillars[i];
        const ch = Math.round(pl.h * erupt);
        pxRect(ctx, pl.ox - pl.w * 0.5, -ch, pl.w, ch, '#12081c');
        pxRect(ctx, pl.ox - pl.w * 0.5 + 1, -ch + 2, Math.max(2, pl.w - 2), Math.max(2, ch - 2), '#332c40');
        pxRect(ctx, pl.ox - Math.floor(pl.w * 0.25), -ch + 3, Math.max(2, Math.floor(pl.w * 0.45)), Math.max(2, ch - 4), '#564b6b');
        // Glowing Hắc Linh rune fissure along pillar face
        pxRect(ctx, pl.ox - 1, -Math.round(ch * 0.85), 2, Math.max(2, Math.round(ch * 0.65)), '#c084fc');
        pxRect(ctx, pl.ox, -ch + 2, 1, 4, '#fef08a');
      }
      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 18. Sơn Tinh — Meteor boulder impact shockwave & faceted basalt shrapnel */
  st_meteor_boulder: {
    duration: 0.58,
    defaultScale: 1,
    defaultPalette: ['#140821', '#3b304d', '#9333ea', '#e879f9', '#fef08a'],
    lightColor: '#d946ef',
    lightRadius: 94,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const isRock = i % 2 === 0;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * 8,
          y: -14 + Math.sin(a) * 6,
          vx: Math.cos(a) * (45 + rng() * 85),
          vy: -40 + Math.sin(a) * 60,
          life: 0.3 + rng() * 0.24,
          size: isRock ? 3 : 2,
          color: isRock ? '#62527d' : inst.palette[4],
          glowColor: '#ffffff',
          gravity: isRock ? 290 : 80,
          drag: 1.3,
          kind: isRock ? 'shard' : 'spark',
          rot: 0,
          vrot: (rng() - 0.5) * 12,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const rad = 12 + easeOutExpo(p) * 54;
      const fade = clamp01((1 - p) * 1.65);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -4, rad, Math.max(4, rad * 0.28), '#9333ea', 2);
      pxDisc(ctx, 0, -10, Math.round(16 * (1 - p * 0.65)), '#2e1065');
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -10, 12 + easeOutCubic(p) * 34, 8 + easeOutCubic(p) * 22, '#f0abfc', 2);
      pxStarburst(ctx, 0, -12, 16 * fade, 4 * fade, '#ffffff', '#e879f9');
      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 19. Sơn Tinh — Earth rend ground-splitting violet-crimson shockwave & jagged rock crests */
  st_earth_rend: {
    duration: 0.62,
    defaultScale: 1,
    defaultPalette: ['#12051a', '#4c0519', '#7e22ce', '#e879f9', '#fef08a'],
    lightColor: '#c084fc',
    lightRadius: 96,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        spawnVfxParticle(inst, {
          x: dir * (4 + rng() * 34),
          y: -2 - rng() * 12,
          vx: dir * (45 + rng() * 90),
          vy: -60 - rng() * 85,
          life: 0.32 + rng() * 0.24,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 3 === 0 ? '#564b6b' : i % 2 === 0 ? '#e11d48' : '#c084fc',
          glowColor: '#fef08a',
          gravity: 300,
          drag: 1.4,
          kind: i % 3 === 0 ? 'shard' : 'ember',
          rot: 0,
          vrot: (rng() - 0.5) * 10,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.6);
      const span = Math.round(20 + easeOutExpo(p) * 64);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      pxRect(ctx, -span, -3, span * 2, 4, '#12051a');
      pxRect(ctx, -span + 4, -2, (span - 4) * 2, 2, '#9333ea');
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const erupt = easeOutExpo(clamp01(p * 2.6));
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;

      for (let s = -3; s <= 3; s++) {
        const sx = s * 13;
        const sh = Math.round((28 - Math.abs(s) * 4) * erupt);
        pxRect(ctx, sx - 3, -sh, 6, sh, '#1c1824');
        pxRect(ctx, sx - 2, -sh + 2, 4, Math.max(2, sh - 2), '#564b6b');
        pxRect(ctx, sx, -sh + 2, 1, Math.max(1, sh - 4), '#e879f9');
      }
      pxLightningBolt(ctx, -44, -3, 44, -3, 3, inst.seed + Math.floor(inst.t * 32), '#e11d48', '#fef08a', 2);
      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 20. Sơn Tinh — Black-violet & gold heavenly lightning wrath */
  st_black_thunder_wrath: {
    duration: 0.58,
    defaultScale: 1,
    defaultPalette: ['#12041f', '#6b21a8', '#c084fc', '#fde047', '#ffffff'],
    lightColor: '#fde047',
    lightRadius: 108,
    lightIntensity: 1.15,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * 10,
          y: -8 - rng() * 34,
          vx: Math.cos(a) * (48 + rng() * 76),
          vy: -30 + Math.sin(a) * 52,
          life: 0.24 + rng() * 0.22,
          size: 2,
          color: i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: '#ffffff',
          gravity: 110,
          drag: 2.0,
          kind: 'spark',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.65);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.72 * fade;
      pxRect(ctx, -14, -124, 28, 124, '#12041f');
      pxShockRing(ctx, 0, -2, 16 + easeOutExpo(p) * 44, 10, '#a855f7', 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const tick = Math.floor(inst.t * 38);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;

      pxLightningBolt(ctx, -4, -126, 2, -2, 8, inst.seed + tick, '#9333ea', '#ffffff', 3);
      pxLightningBolt(ctx, 6, -120, -3, -2, 6, inst.seed + 53 + tick, '#fde047', '#ffffff', 2);
      pxShockRing(ctx, 0, -3, 18 + easeOutExpo(p) * 48, 8, '#fde047', 2);
      pxStarburst(ctx, 0, -4, 18 * fade, 4 * fade, '#ffffff', '#fde047');

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 21. Sơn Tinh — Tam Linh Phantoms summoning seal (Voi, Gà, Ngựa spirit sigils) */
  st_tam_linh_phantoms: {
    duration: 0.68,
    defaultScale: 1,
    defaultPalette: ['#140622', '#7e22ce', '#e11d48', '#fde047', '#ffffff'],
    lightColor: '#e879f9',
    lightRadius: 96,
    lightIntensity: 1.0,
    init(inst, rng) {
      const colors = ['#c084fc', '#fb7185', '#fde047'];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const c = colors[i % 3];
        spawnVfxParticle(inst, {
          x: Math.cos(a) * 16,
          y: -30 + Math.sin(a) * 18,
          vx: Math.cos(a) * (36 + rng() * 48),
          vy: -20 + Math.sin(a) * 28,
          life: 0.34 + rng() * 0.24,
          size: 2,
          color: c,
          glowColor: '#ffffff',
          gravity: -16,
          drag: 1.8,
          kind: i % 2 === 0 ? 'rune' : 'ember',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.65);
      const rad = 14 + easeOutCubic(p) * 32;
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.8 * fade;
      pxShockRing(ctx, 18, -34, rad, rad * 0.72, '#7e22ce', 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const spin = inst.t * 8.0;
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;

      pxSlashArc(ctx, 18, -34, 34, 24, spin, spin + 2.4, 6 * fade, inst.palette, 0.85 * fade);
      // 3 Tam Linh spirit crest nodes orbiting summon seal
      const cols = ['#c084fc', '#f43f5e', '#fde047'];
      for (let k = 0; k < 3; k++) {
        const a = spin + (k * Math.PI * 2) / 3;
        const nx = 18 + Math.cos(a) * 26;
        const ny = -34 + Math.sin(a) * 18;
        pxStarburst(ctx, nx, ny, 7 * fade, 2, '#ffffff', cols[k]);
      }
      pxLightningBolt(ctx, 10, -34, 42, -34, 4, inst.seed + Math.floor(inst.t * 30), '#c084fc', '#fde047', 2);
      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 22. Sơn Tinh — Headwater storm vortex swirling obsidian rock shards & black lightning */
  st_headwater_vortex: {
    duration: 0.78,
    defaultScale: 1,
    defaultPalette: ['#12051f', '#4c1d95', '#a855f7', '#e879f9', '#f5d0fe'],
    lightColor: '#a855f7',
    lightRadius: 102,
    lightIntensity: 1.05,
    init(inst, rng) {
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * Math.PI * 2;
        const rad = 14 + rng() * 28;
        const isRock = i % 3 === 0;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * rad,
          y: -18 - rng() * 34,
          vx: -Math.sin(a) * (54 + rng() * 36),
          vy: -10 - rng() * 20,
          life: 0.45 + rng() * 0.28,
          size: isRock ? 3 : 2,
          color: isRock ? '#564b6b' : i % 2 === 0 ? inst.palette[3] : inst.palette[4],
          glowColor: '#ffffff',
          gravity: 0,
          drag: 0.8,
          kind: isRock ? 'shard' : 'spark',
          rot: 0,
          vrot: (rng() - 0.5) * 12,
        });
      }
    },
    update(inst, dt) {
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        const dx = pt.x;
        const dy = pt.y + 34;
        pt.vx += (-dx * 4.8 - dy * 4.2) * dt;
        pt.vy += (-dy * 3.6 + dx * 2.4) * dt;
      }
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = Math.sin(p * Math.PI);
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.72 * fade;
      pxShockRing(ctx, 0, -34, 42, 18, '#581c87', 2);
      pxShockRing(ctx, 0, -4, 34, 9, '#9333ea', 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.55) * clamp01(p * 5);
      const spin = inst.t * 10.5;
      pxSlashArc(ctx, 0, -36, 44, 19, spin, spin + 2.5, 7 * fade, inst.palette, 0.82 * fade);
      pxSlashArc(ctx, 0, -24, 32, 13, spin + 2.9, spin + 5.1, 5 * fade, inst.palette, 0.72 * fade);
      if (p > 0.12 && p < 0.88) {
        const bx = Math.cos(spin) * 34;
        const by = -34 + Math.sin(spin) * 14;
        pxLightningBolt(ctx, bx, by, -bx, -34 - (by + 34), 4, inst.seed + Math.floor(inst.t * 32), '#c084fc', '#ffffff', 2);
      }
      drawVfxParticles(ctx, inst);
    },
  },

  /** 23. Sơn Tinh — Heaven Sunder monumental downward cleave + lightning & basalt shatter */
  st_heaven_sunder: {
    duration: 0.62,
    defaultScale: 1,
    defaultPalette: ['#160624', '#6b21a8', '#d946ef', '#fde047', '#ffffff'],
    lightColor: '#fde047',
    lightRadius: 112,
    lightIntensity: 1.2,
    init(inst, rng) {
      for (let i = 0; i < 28; i++) {
        const isRock = i % 3 === 0;
        spawnVfxParticle(inst, {
          x: 16 + (rng() - 0.5) * 40,
          y: -8 - rng() * 44,
          vx: (rng() - 0.35) * 110,
          vy: -40 - rng() * 90,
          life: 0.32 + rng() * 0.25,
          size: isRock ? 3 : 2,
          color: isRock ? '#564b6b' : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: '#ffffff',
          gravity: isRock ? 310 : 70,
          drag: 1.4,
          kind: isRock ? 'shard' : 'spark',
          rot: 0,
          vrot: (rng() - 0.5) * 12,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.65);
      const rad = 18 + easeOutExpo(p) * 58;
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxShockRing(ctx, 20, -2, rad, Math.max(4, rad * 0.24), '#a855f7', 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const sweep = easeOutExpo(clamp01(p * 1.9));
      const startA = -1.9 + Math.max(0, p - 0.15) * 1.1;
      const endA = -1.9 + sweep * 2.5;

      pxSlashArc(ctx, 14, -34, 62, 50, startA, endA, 15 * (0.35 + 0.65 * fade), inst.palette, fade);

      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      pxLightningBolt(ctx, 18, -98, 28, -2, 8, inst.seed + Math.floor(inst.t * 36), '#d946ef', '#ffffff', 3);
      pxShockRing(ctx, 26, -3, 18 + easeOutExpo(p) * 52, 8, '#fde047', 2);
      pxStarburst(ctx, 28, -4, 18 * fade, 4 * fade, '#ffffff', '#fde047');
      ctx.globalAlpha = prevAlpha;

      drawVfxParticles(ctx, inst);
    },
  },
};

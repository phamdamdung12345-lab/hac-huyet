/**
 * Custom Pixel-Art Boss, Duelist & Gunpowder VFX — Act 3 (Hắc Huyết)
 * Covers: Gunpowder (flint_muzzle_flash, cannon_blast_burst, clay_bomb_explode),
 *         Đội Trưởng Hỏa Mai (dthm_bayonet_arc),
 *         Thiết Giáp Thủ Thành (tgtt_shield_ram, tgtt_halberd_cleave, tgtt_iron_slam_quake),
 *         Lê Thanh Hà (lth_dual_slash, lth_petal_dash).
 * Strict <= 40 particles per VFX, zero ctx.arc blobs, crisp 1:1 integer-snapped pixels.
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

export type BossAct3VfxKey =
  | 'flint_muzzle_flash'
  | 'cannon_blast_burst'
  | 'clay_bomb_explode'
  | 'dthm_bayonet_arc'
  | 'tgtt_shield_ram'
  | 'tgtt_halberd_cleave'
  | 'tgtt_iron_slam_quake'
  | 'lth_dual_slash'
  | 'lth_petal_dash';

function drawRotatedPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rot: number,
  w: number,
  h: number,
  bodyCol: string,
  hiCol: string,
): void {
  ctx.save();
  ctx.translate(Math.floor(x), Math.floor(y));
  ctx.rotate(rot);
  pxRect(ctx, -w * 0.5, -h * 0.5, w, h, bodyCol);
  pxRect(ctx, -w * 0.5, -h * 0.5, Math.max(1, w - 1), 1, hiCol);
  ctx.restore();
}

/** Crisp stepped pixel smoke puff using staggered rectangles (zero round circle blobs). */
function drawPixelSquareSmokePuff(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  darkCol: string,
  lightCol: string,
): void {
  const s = Math.max(2, Math.round(size));
  const hs = Math.floor(s * 0.5);
  pxRect(ctx, cx - hs - 1, cy - hs, s + 2, s, darkCol);
  pxRect(ctx, cx - hs, cy - hs - 1, s, s + 2, darkCol);
  pxRect(ctx, cx - hs + 1, cy - hs, Math.max(1, s - 1), Math.max(1, s - 1), lightCol);
}

export const BOSS_ACT3_VFX_DEFS: Record<BossAct3VfxKey, VfxDefinition> = {
  /** 1. Sharp directional amber-gold flintlock spark cone + powder smoke puffs (zero circle blobs) */
  flint_muzzle_flash: {
    duration: 0.34,
    defaultScale: 1,
    defaultPalette: ['#292524', '#78716c', '#f59e0b', '#fef08a', '#ffffff'],
    lightColor: '#fbbf24',
    lightRadius: 72,
    lightIntensity: 1.0,
    init(inst, rng) {
      // 20 directional amber sparks + squared gunsmoke flecks (<= 40 cap)
      for (let i = 0; i < 20; i++) {
        const isSmoke = i >= 13;
        const spread = (rng() - 0.5) * (isSmoke ? 0.65 : 0.48);
        const speed = isSmoke ? 32 + rng() * 44 : 88 + rng() * 115;
        spawnVfxParticle(inst, {
          x: 2 + rng() * 6,
          y: (rng() - 0.5) * 4,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed - (isSmoke ? 18 : 0),
          life: isSmoke ? 0.24 + rng() * 0.1 : 0.14 + rng() * 0.14,
          size: isSmoke ? 3 : 2,
          color: isSmoke ? inst.palette[1] : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: isSmoke ? -24 : 110,
          drag: isSmoke ? 4.2 : 2.6,
          kind: isSmoke ? 'shard' : 'spark',
          rot: 0,
          vrot: 0,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 16);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.45);
      const drift = easeOutCubic(p) * 18;
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * 0.68 * fade;

      // Stepped rectangular gunsmoke puffs billowing forward-upward (no round blobs)
      drawPixelSquareSmokePuff(ctx, 6 + drift * 0.6, -2 - p * 5, 6, inst.palette[0], inst.palette[1]);
      drawPixelSquareSmokePuff(ctx, 13 + drift, -4 - p * 8, 5, inst.palette[0], inst.palette[1]);
      drawPixelSquareSmokePuff(ctx, 18 + drift * 1.1, 2 - p * 3, 4, inst.palette[0], inst.palette[1]);

      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const flashFade = clamp01(1 - p * 2.1);
      const coneLen = Math.round(28 * easeOutExpo(clamp01(p * 3.4)));
      const prevAlpha = ctx.globalAlpha;

      if (flashFade > 0.02 && coneLen > 2) {
        ctx.globalAlpha = prevAlpha * flashFade;
        // Sharp stepped angular spark cone rays along +X
        const rays = [-0.34, -0.14, 0, 0.14, 0.34];
        for (let r = 0; r < rays.length; r++) {
          const ang = rays[r];
          const len = r === 2 ? coneLen : Math.round(coneLen * (r === 1 || r === 3 ? 0.8 : 0.6));
          const steps = Math.max(3, Math.floor(len / 3));
          for (let s = 0; s < steps; s++) {
            const u = s / steps;
            const rx = Math.floor(Math.cos(ang) * u * len);
            const ry = Math.floor(Math.sin(ang) * u * len);
            const thick = u < 0.35 ? 3 : u < 0.7 ? 2 : 1;
            const col =
              u < 0.32 ? inst.palette[4] : u < 0.68 ? inst.palette[3] : inst.palette[2];
            pxRect(ctx, rx, ry - Math.floor(thick * 0.5), 3, thick, col);
          }
        }
        // Sharp cross-flare at breech exit
        pxRect(ctx, 0, -7, 2, 14, inst.palette[3]);
        pxRect(ctx, 0, -2, 6, 4, inst.palette[4]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 2. Concussive fiery orange-black shock ring + jagged hot shrapnel sparks */
  cannon_blast_burst: {
    duration: 0.54,
    defaultScale: 1,
    defaultPalette: ['#140907', '#7c2d12', '#ea580c', '#fbbf24', '#fffbeb'],
    lightColor: '#f97316',
    lightRadius: 96,
    lightIntensity: 1.15,
    init(inst, rng) {
      // 28 shrapnel sparks & soot chunks (<= 40 cap)
      for (let i = 0; i < 28; i++) {
        const isSoot = i < 8;
        const a = (i / 28) * Math.PI * 2 + rng() * 0.25;
        const speed = isSoot ? 34 + rng() * 44 : 78 + rng() * 118;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * 4,
          y: -6 + Math.sin(a) * 4,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 28,
          life: isSoot ? 0.34 + rng() * 0.16 : 0.24 + rng() * 0.22,
          size: isSoot ? 4 : i % 3 === 0 ? 3 : 2,
          color: isSoot ? inst.palette[0] : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: isSoot ? -16 : 230,
          drag: isSoot ? 2.4 : 1.5,
          kind: isSoot ? 'smoke' : i % 3 === 0 ? 'shard' : 'spark',
          rot: 0,
          vrot: (rng() - 0.5) * 12,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 4);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.55);
      const rad = 12 + easeOutExpo(p) * 46;
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxDisc(ctx, 0, -6, Math.round(14 * (1 - p * 0.55)), inst.palette[0]);
      pxShockRing(ctx, 0, -6, rad, rad * 0.68, inst.palette[1], 3);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const exp = easeOutExpo(p);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -6, 10 + exp * 44, 7 + exp * 30, inst.palette[2], 3);
      pxShockRing(ctx, 0, -6, 6 + exp * 30, 4 + exp * 20, inst.palette[3], 2);

      // Jagged fiery orange-gold blast spikes radiating outward
      if (p < 0.55) {
        const spikeFade = clamp01(1 - p / 0.55);
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2 + 0.2;
          const dist = 6 + exp * 22;
          const sx = Math.cos(a) * dist;
          const sy = -6 + Math.sin(a) * dist * 0.78;
          pxRect(ctx, sx - 2, sy - 2, 4, 4, k % 2 === 0 ? inst.palette[3] : inst.palette[2]);
        }
        pxStarburst(ctx, 0, -6, 16 * spikeFade, 4 * spikeFade, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 3. Terracotta shatter flecks + crimson-amber burst shockwave */
  clay_bomb_explode: {
    duration: 0.52,
    defaultScale: 1,
    defaultPalette: ['#1c0907', '#7c2d12', '#dc2626', '#fb923c', '#fef08a'],
    lightColor: '#ef4444',
    lightRadius: 88,
    lightIntensity: 1.05,
    init(inst, rng) {
      // 26 terracotta ceramic shards + fiery embers (<= 40 cap)
      for (let i = 0; i < 26; i++) {
        const isShard = i % 2 === 0;
        const a = -Math.PI + (i / 26) * Math.PI * 2 + (rng() - 0.5) * 0.2;
        const speed = 52 + rng() * 96;
        spawnVfxParticle(inst, {
          x: (rng() - 0.5) * 8,
          y: -6 - rng() * 6,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed * 0.75 - 48,
          life: isShard ? 0.34 + rng() * 0.16 : 0.24 + rng() * 0.18,
          size: isShard ? 3 : 2,
          color: isShard ? (i % 4 === 0 ? '#9a3412' : '#c2410c') : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: isShard ? 310 : 120,
          drag: 1.4,
          kind: isShard ? 'shard' : 'ember',
          rot: 0,
          vrot: (rng() - 0.5) * 14,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.6);
      const rad = 10 + easeOutExpo(p) * 42;
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxDisc(ctx, 0, -6, Math.round(12 * (1 - p * 0.5)), inst.palette[0]);
      pxShockRing(ctx, 0, -3, rad, Math.max(4, rad * 0.32), inst.palette[1], 3);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const exp = easeOutExpo(p);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -4, 10 + exp * 40, 5 + exp * 18, inst.palette[2], 3);
      pxShockRing(ctx, 0, -5, 8 + exp * 28, 4 + exp * 14, inst.palette[3], 2);

      // Jagged crimson-amber flame tongues
      if (p < 0.6) {
        const tongueH = Math.round(18 * Math.sin((p / 0.6) * Math.PI));
        for (let t = -2; t <= 2; t++) {
          const tx = t * 6;
          const th = Math.max(3, tongueH - Math.abs(t) * 3);
          pxRect(ctx, tx - 2, -6 - th, 4, th, inst.palette[2]);
          pxRect(ctx, tx - 1, -6 - Math.round(th * 0.65), 2, Math.round(th * 0.65), inst.palette[4]);
        }
        pxStarburst(ctx, 0, -6, 13 * (1 - p / 0.6), 3, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 4. Razor-sharp ember-crimson Mã Tấu bayonet saber crescent */
  dthm_bayonet_arc: {
    duration: 0.42,
    defaultScale: 1,
    defaultPalette: ['#1c0608', '#881337', '#dc2626', '#fb923c', '#fef9c3'],
    lightColor: '#fb923c',
    lightRadius: 82,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 20; i++) {
        const u = i / 20;
        const a = -1.35 + u * 2.05;
        spawnVfxParticle(inst, {
          x: 16 + Math.cos(a) * 48,
          y: -24 + Math.sin(a) * 24,
          vx: Math.cos(a) * (48 + rng() * 58),
          vy: Math.sin(a) * (24 + rng() * 34) - 10,
          life: 0.2 + rng() * 0.16,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 2 === 0 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: 110,
          drag: 2.2,
          kind: i % 2 === 0 ? 'ember' : 'spark',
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
      const sweep = easeOutExpo(clamp01(p * 1.8));
      pxSlashArc(
        ctx,
        14,
        -24,
        44,
        22,
        -1.35 + sweep * 0.25,
        -1.35 + sweep * 2.05,
        8 * fade,
        [inst.palette[0], inst.palette[1], inst.palette[1], inst.palette[2], inst.palette[3]],
        0.55 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const sweep = easeOutExpo(clamp01(p * 1.75));
      const startA = -1.35 + Math.max(0, p - 0.12) * 0.95;
      const endA = -1.35 + sweep * 2.05;

      pxSlashArc(ctx, 16, -24, 48, 24, startA, endA, 11 * (0.4 + 0.6 * fade), inst.palette, fade);
      drawVfxParticles(ctx, inst);
    },
  },

  /** 5. Heavy bronze/dust shockfront ahead of towering shield impact */
  tgtt_shield_ram: {
    duration: 0.46,
    defaultScale: 1,
    defaultPalette: ['#1c130a', '#78501c', '#d97706', '#fde047', '#ffffff'],
    lightColor: '#f59e0b',
    lightRadius: 84,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const isDust = i < 10;
        spawnVfxParticle(inst, {
          x: 18 + rng() * 14,
          y: -8 - rng() * 34,
          vx: 46 + rng() * 88,
          vy: (rng() - 0.5) * 65 - (isDust ? 15 : 0),
          life: isDust ? 0.3 + rng() * 0.14 : 0.22 + rng() * 0.16,
          size: isDust ? 4 : 2,
          color: isDust ? '#78716c' : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: isDust ? -12 : 210,
          drag: 2.0,
          kind: isDust ? 'smoke' : 'shard',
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
      const push = easeOutExpo(p) * 18;
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.72 * fade;
      for (let i = 0; i < 5; i++) {
        const y = -8 - i * 9;
        const len = 20 + (i % 2) * 10;
        pxRect(ctx, 10 + push - len, y, len, 2, i % 2 === 0 ? '#a8a29e' : inst.palette[1]);
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const push = easeOutExpo(p) * 16;

      // Vertical bowed bronze-gold impact shockfront ahead of shield
      pxSlashArc(ctx, 14 + push, -26, 26, 32, -0.95, 0.95, 11 * fade, inst.palette, fade);
      pxSlashArc(ctx, 20 + push * 1.2, -26, 20, 26, -0.78, 0.78, 6 * fade, inst.palette, 0.75 * fade);

      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 26 + push, -2, 16 + p * 18, 5, inst.palette[2], 2);
      pxStarburst(ctx, 40 + push, -26, 9 * fade, 2, inst.palette[4], inst.palette[3]);
      ctx.globalAlpha = prevAlpha;

      drawVfxParticles(ctx, inst);
    },
  },

  /** 6. Massive dark-steel & gold Đại Kích halberd crescent smear */
  tgtt_halberd_cleave: {
    duration: 0.5,
    defaultScale: 1,
    defaultPalette: ['#0d1017', '#334155', '#64748b', '#f5cf64', '#ffffff'],
    lightColor: '#f5cf64',
    lightRadius: 96,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 24; i++) {
        const a = -1.5 + (i / 24) * 2.25;
        const isSteel = i % 3 !== 0;
        spawnVfxParticle(inst, {
          x: 20 + Math.cos(a) * 62,
          y: -30 + Math.sin(a) * 28,
          vx: Math.cos(a) * (48 + rng() * 64),
          vy: Math.sin(a) * (22 + rng() * 34) - 12,
          life: 0.24 + rng() * 0.2,
          size: i % 4 === 0 ? 3 : 2,
          color: isSteel ? inst.palette[2] : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: 130,
          drag: 1.8,
          kind: isSteel ? 'spark' : 'ember',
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
      const sweep = easeOutExpo(clamp01(p * 1.75));
      pxSlashArc(
        ctx,
        18,
        -30,
        58,
        26,
        -1.5 + sweep * 0.25,
        -1.5 + sweep * 2.25,
        11 * fade,
        ['#090b10', '#1e293b', '#475569', '#94a3b8', '#e2e8f0'],
        0.65 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.8);
      const sweep = easeOutExpo(clamp01(p * 1.7));
      const startA = -1.5 + Math.max(0, p - 0.12) * 1.05;
      const endA = -1.5 + sweep * 2.25;

      pxSlashArc(ctx, 20, -30, 62, 28, startA, endA, 14 * (0.38 + 0.62 * fade), inst.palette, fade);
      drawVfxParticles(ctx, inst);
    },
  },

  /** 7. Cracked stone-ground rupture + flying basalt/laterite debris spikes */
  tgtt_iron_slam_quake: {
    duration: 0.62,
    defaultScale: 1,
    defaultPalette: ['#120e14', '#475569', '#b45309', '#f59e0b', '#fef08a'],
    lightColor: '#f59e0b',
    lightRadius: 98,
    lightIntensity: 1.05,
    init(inst, rng) {
      for (let i = 0; i < 28; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const isRock = i % 3 !== 0;
        spawnVfxParticle(inst, {
          x: dir * (6 + rng() * 34),
          y: -2 - rng() * 8,
          vx: dir * (34 + rng() * 84),
          vy: -65 - rng() * 95,
          life: 0.34 + rng() * 0.24,
          size: isRock ? 3 : 2,
          color: isRock ? (i % 4 === 0 ? '#64748b' : '#334155') : inst.palette[3],
          glowColor: inst.palette[4],
          gravity: isRock ? 340 : 120,
          drag: 1.2,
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
      const fade = clamp01((1 - p) * 1.6);
      const span = Math.round(18 + easeOutExpo(p) * 58);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      // Ground rupture fissure bed
      pxRect(ctx, -span, -3, span * 2, 4, '#0b070a');
      pxRect(ctx, -span + 4, -2, Math.max(4, (span - 4) * 2), 2, inst.palette[2]);
      pxShockRing(ctx, 0, -2, span, Math.max(4, span * 0.22), inst.palette[1], 2);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const erupt = easeOutExpo(clamp01(p * 2.8));
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      // Jagged stone debris spikes erupting from crater
      const offsets = [-30, -16, -3, 12, 26];
      for (let i = 0; i < offsets.length; i++) {
        const sx = offsets[i];
        const maxH = i === 2 ? 30 : 18 + (i % 2) * 6;
        const h = Math.round(maxH * erupt);
        if (h < 3) continue;
        pxRect(ctx, sx - 3, -h, 6, h, '#0f172a');
        pxRect(ctx, sx - 2, -h + 2, 4, Math.max(2, h - 2), '#475569');
        pxRect(ctx, sx - 1, -h + 2, 2, Math.max(1, h - 5), '#94a3b8');
        pxRect(ctx, sx, -Math.round(h * 0.55), 1, Math.round(h * 0.45), inst.palette[3]);
      }

      pxLightningBolt(ctx, -40, -3, 40, -3, 3, inst.seed + Math.floor(inst.t * 28), inst.palette[2], inst.palette[4], 2);
      if (p < 0.35) {
        pxStarburst(ctx, 0, -4, 15 * (1 - p / 0.35), 3, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 8. Crimson-sakura & silver-indigo dual crossing blade arcs */
  lth_dual_slash: {
    duration: 0.4,
    defaultScale: 1,
    defaultPalette: ['#1c0612', '#9f1239', '#fb7185', '#fecdd3', '#ffffff'],
    lightColor: '#fb7185',
    lightRadius: 78,
    lightIntensity: 0.95,
    init(inst, rng) {
      // 22 petals + silver-crimson steel sparks (<= 40 cap)
      for (let i = 0; i < 22; i++) {
        const isPetal = i % 2 === 0;
        const a = -1.4 + (i / 22) * 2.4;
        spawnVfxParticle(inst, {
          x: 14 + Math.cos(a) * 36,
          y: -20 + Math.sin(a) * 20,
          vx: Math.cos(a) * (36 + rng() * 54),
          vy: Math.sin(a) * 32 - 18,
          life: isPetal ? 0.32 + rng() * 0.14 : 0.2 + rng() * 0.14,
          size: isPetal ? 3 : 2,
          color: isPetal ? (i % 4 === 0 ? '#fda4af' : '#fb7185') : '#cbd5e1',
          glowColor: '#ffffff',
          gravity: isPetal ? 40 : 120,
          drag: isPetal ? 3.2 : 2.2,
          kind: isPetal ? 'leaf' : 'spark',
          rot: rng() * Math.PI * 2,
          vrot: (rng() - 0.5) * 14,
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 3);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const sweep = easeOutExpo(clamp01(p * 1.9));
      // Silver-indigo Đoản Đao counter-arc crossing opposite angle
      pxSlashArc(
        ctx,
        14,
        -20,
        36,
        24,
        1.15 - sweep * 2.2,
        1.15,
        8 * fade,
        ['#0f172a', '#1e3a8a', '#64748b', '#cbd5e1', '#ffffff'],
        0.85 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.85);
      const sweep = easeOutExpo(clamp01(p * 1.85));
      const startA = -1.35 + Math.max(0, p - 0.12) * 1.0;
      const endA = -1.35 + sweep * 2.2;

      // Crimson-sakura Katana crescent crossing the silver-indigo arc
      pxSlashArc(ctx, 16, -22, 42, 20, startA, endA, 9 * (0.4 + 0.6 * fade), inst.palette, fade);

      const prevAlpha = ctx.globalAlpha;
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        const ratio = clamp01(pt.life / Math.max(0.01, pt.maxLife));
        ctx.globalAlpha = prevAlpha * Math.min(1, ratio * 1.45);
        if (pt.kind === 'leaf') {
          drawRotatedPetal(ctx, pt.x, pt.y, pt.rot, 3, 2, pt.color, '#ffe4e6');
        } else {
          pxRect(ctx, pt.x - 1, pt.y - 1, 2, 2, pt.color);
        }
      }
      ctx.globalAlpha = prevAlpha;
    },
  },

  /** 9. Fast horizontal wind-razor streak shedding crisp rectangular sakura/Lạc-Việt petals */
  lth_petal_dash: {
    duration: 0.44,
    defaultScale: 1,
    defaultPalette: ['#1c0612', '#9f1239', '#f43f5e', '#fda4af', '#ffffff'],
    lightColor: '#f43f5e',
    lightRadius: 76,
    lightIntensity: 0.9,
    init(inst, rng) {
      // 24 crisp fluttering sakura/lac-viet petals (<= 40 cap)
      for (let i = 0; i < 24; i++) {
        spawnVfxParticle(inst, {
          x: -24 + rng() * 52,
          y: -10 - rng() * 22,
          vx: -35 - rng() * 68,
          vy: (rng() - 0.5) * 32 - 8,
          life: 0.28 + rng() * 0.16,
          size: 2 + (i % 2),
          color: i % 4 === 0 ? '#fde047' : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: '#fff1f2',
          gravity: 34,
          drag: 2.8,
          kind: 'leaf',
          rot: rng() * Math.PI * 2,
          vrot: (rng() > 0.5 ? 1 : -1) * (6 + rng() * 8),
        });
      }
    },
    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.75);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.72 * fade;
      for (let i = 0; i < 4; i++) {
        const y = -12 - i * 6;
        const len = 34 + (i % 2) * 16;
        pxRect(ctx, -len - p * 14, y, len, 2, i % 2 === 0 ? '#312e81' : inst.palette[1]);
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.85);
      const streak = easeOutExpo(clamp01(p * 2.2));
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      // Razor-sharp horizontal iaijutsu wind-blade streak across center
      const len = Math.round(58 * streak);
      pxRect(ctx, -18, -21, len, 4, inst.palette[0]);
      pxRect(ctx, -16, -20, Math.max(4, len - 2), 2, inst.palette[2]);
      pxRect(ctx, -10, -20, Math.max(2, len - 8), 1, inst.palette[4]);
      if (p < 0.6) {
        pxStarburst(ctx, -18 + len, -20, 7 * (1 - p / 0.6), 2, inst.palette[4], inst.palette[3]);
      }

      // Fluttering crisp rectangular sakura & Lac-Viet gold petals
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        const ratio = clamp01(pt.life / Math.max(0.01, pt.maxLife));
        ctx.globalAlpha = prevAlpha * Math.min(1, ratio * 1.45);
        drawRotatedPetal(ctx, pt.x, pt.y, pt.rot, pt.size + 1, 2, pt.color, '#ffffff');
      }
      ctx.globalAlpha = prevAlpha;
    },
  },
};

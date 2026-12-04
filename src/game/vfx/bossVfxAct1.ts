/**
 * Custom Pixel-Art Boss & Mini-Boss VFX — Act 1 (Hắc Huyết)
 * Covers: Mạnh Bà (2), Huyết Ma (2), Ngưu Ma (2)
 * Anchor (0, 0) is ground/feet level facing right; renderer mirrors via scale(-1, 1).
 */

import {
  type VfxDefinition,
  clamp01,
  easeOutCubic,
  easeOutExpo,
  makeRng,
  pxRect,
  pxDisc,
  pxStarburst,
  pxSlashArc,
  pxShockRing,
  spawnVfxParticle,
  updateVfxParticles,
  drawVfxParticles,
} from './pixelVfxCore';

export type BossAct1VfxKey =
  | 'manh_ba_curse'
  | 'manh_ba_soul_burst'
  | 'huyet_ma_fire_ring'
  | 'huyet_ma_cleave'
  | 'nguu_ma_ground_slam'
  | 'nguu_ma_chain_reap';

function drawPixelSkullMote(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  craniumColor: string,
  eyeColor: string,
): void {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  // 4x4 pixel skull silhouette: top cranium, eye sockets, jaw pixel
  pxRect(ctx, ix - 2, iy - 2, 4, 3, craniumColor);
  pxRect(ctx, ix - 1, iy + 1, 2, 1, craniumColor);
  pxRect(ctx, ix - 1, iy - 1, 1, 1, eyeColor);
  pxRect(ctx, ix + 1, iy - 1, 1, 1, eyeColor);
}

export const BOSS_ACT1_VFX_DEFS: Record<BossAct1VfxKey, VfxDefinition> = {
  /** 1. Mạnh Bà — Swirling emerald-violet underworld cauldron mist vortex */
  manh_ba_curse: {
    duration: 0.72,
    defaultScale: 1,
    defaultPalette: ['#0b0614', '#2e1647', '#138a63', '#52e5a8', '#d7fff0'],
    lightColor: '#52e5a8',
    lightRadius: 76,
    lightIntensity: 0.9,
    init(inst, rng) {
      inst.data.spawned = 0;
      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2 + rng() * 0.4;
        const rad = 12 + rng() * 20;
        spawnVfxParticle(inst, {
          x: Math.cos(angle) * rad,
          y: -4 - rng() * 14,
          vx: -Math.sin(angle) * 28,
          vy: -32 - rng() * 26,
          life: 0.42 + rng() * 0.25,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: -18,
          drag: 1.6,
          kind: i % 3 === 0 ? 'smoke' : 'ember',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
    },
    update(inst, dt, rng) {
      const p = clamp01(inst.t / inst.duration);
      // Swirl particles inward & upward in a cauldron vortex
      for (let i = 0; i < inst.particles.length; i++) {
        const pt = inst.particles[i];
        const pull = 2.4 * dt;
        pt.vx += (-pt.x * 2.2 - pt.y * 0.3) * pull;
      }
      if (p < 0.7 && inst.data.spawned < 22 && rng() < dt * 28) {
        const a = inst.t * 9 + rng() * 1.4;
        const r = 10 + rng() * 22;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * r,
          y: -2 - rng() * 8,
          vx: -Math.sin(a) * 34,
          vy: -38 - rng() * 24,
          life: 0.35 + rng() * 0.22,
          size: 2,
          color: rng() > 0.4 ? inst.palette[3] : inst.palette[1],
          glowColor: inst.palette[4],
          gravity: -16,
          drag: 1.2,
          kind: rng() > 0.5 ? 'ember' : 'rune',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = Math.sin(p * Math.PI);
      const prevAlpha = ctx.globalAlpha;
      const rx = 28 + easeOutCubic(p) * 16;
      const ry = 8 + easeOutCubic(p) * 4;

      ctx.globalAlpha = prevAlpha * 0.72 * fade;
      pxDisc(ctx, 0, -2, Math.round(rx * 0.52), inst.palette[0]);
      pxShockRing(ctx, 0, -2, rx, ry, inst.palette[1], 3);
      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxShockRing(ctx, 0, -3, rx * 0.76, ry * 0.76, inst.palette[2], 2);

      // Rear spiraling wisp ribbon
      for (let i = 0; i < 8; i++) {
        const u = i / 8;
        const spin = inst.t * 7.5 + u * Math.PI * 2.2;
        if (Math.sin(spin) < 0) {
          const wx = Math.cos(spin) * (20 - u * 8);
          const wy = -6 - u * 44;
          pxRect(ctx, wx - 1, wy - 1, 3, 2, inst.palette[1]);
        }
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.45) * clamp01(p * 6);
      const prevAlpha = ctx.globalAlpha;

      // Front rising emerald-violet spirit wisps
      ctx.globalAlpha = prevAlpha * fade;
      for (let i = 0; i < 12; i++) {
        const u = ((i / 12) + p * 0.85) % 1;
        const spin = inst.t * 8.2 + i * 1.25;
        const rad = (1 - u * 0.45) * (24 + Math.sin(inst.t * 6 + i) * 4);
        const wx = Math.cos(spin) * rad;
        const wy = -4 - u * 54;
        if (Math.sin(spin) >= -0.2) {
          const col = i % 3 === 0 ? inst.palette[4] : i % 2 === 0 ? inst.palette[3] : inst.palette[2];
          pxRect(ctx, wx - 1, wy - 1, 3, 2, col);
          pxRect(ctx, wx, wy + 2, 1, 2, inst.palette[1]);
        }
      }

      // 3 orbiting skull-like soul motes rising through the mist
      for (let s = 0; s < 3; s++) {
        const sp = (p * 1.15 + s * 0.33) % 1;
        const ang = inst.t * 5.2 + s * ((Math.PI * 2) / 3);
        const sx = Math.cos(ang) * (16 + Math.sin(sp * Math.PI) * 8);
        const sy = -10 - sp * 42;
        ctx.globalAlpha = prevAlpha * Math.sin(sp * Math.PI) * fade;
        drawPixelSkullMote(ctx, sx, sy, s === 0 ? inst.palette[4] : inst.palette[3], inst.palette[0]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 2. Mạnh Bà — Imploding dark-jade/violet orb at (0, -24) detonating into rings & tendrils */
  manh_ba_soul_burst: {
    duration: 0.65,
    defaultScale: 1,
    defaultPalette: ['#10081f', '#5b21b6', '#10b981', '#9b5de5', '#e9d5ff'],
    lightColor: '#9b5de5',
    lightRadius: 88,
    lightIntensity: 1.05,
    init(inst) {
      inst.data.detonated = 0;
    },
    update(inst, dt, rng) {
      const p = clamp01(inst.t / inst.duration);
      if (p >= 0.28 && inst.data.detonated === 0) {
        inst.data.detonated = 1;
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2 + (rng() - 0.5) * 0.25;
          const spd = 75 + rng() * 95;
          spawnVfxParticle(inst, {
            x: Math.cos(a) * 4,
            y: -24 + Math.sin(a) * 4,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            life: 0.26 + rng() * 0.2,
            size: i % 4 === 0 ? 3 : 2,
            color: i % 3 === 0 ? inst.palette[4] : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
            glowColor: inst.palette[4],
            gravity: 22,
            drag: 3.4,
            kind: i % 3 === 0 ? 'spark' : 'ember',
            rot: 0,
            vrot: 0,
          });
        }
      }
      updateVfxParticles(inst, dt, 4);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const prevAlpha = ctx.globalAlpha;
      if (p < 0.28) {
        const ip = p / 0.28;
        const r = 24 * (1 - easeOutCubic(ip)) + 4;
        ctx.globalAlpha = prevAlpha * (0.45 + ip * 0.45);
        pxDisc(ctx, 0, -24, r, inst.palette[0]);
        pxShockRing(ctx, 0, -24, r + 3, r + 3, inst.palette[1], 2);
      } else {
        const ep = clamp01((p - 0.28) / 0.72);
        const fade = 1 - easeOutCubic(ep);
        ctx.globalAlpha = prevAlpha * 0.55 * fade;
        pxDisc(ctx, 0, -24, Math.round(14 + ep * 22), inst.palette[0]);
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const prevAlpha = ctx.globalAlpha;

      if (p < 0.28) {
        // Imploding orb phase
        const ip = p / 0.28;
        const r = 18 * (1 - ip) + 3;
        ctx.globalAlpha = prevAlpha * 0.9;
        pxShockRing(ctx, 0, -24, r + 5, r + 5, inst.palette[2], 1);
        pxDisc(ctx, 0, -24, Math.max(2, r * 0.55), inst.palette[3]);
        pxDisc(ctx, 0, -24, 2, inst.palette[4]);
        // Inward pulling pixel wisps
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + ip * 2.2;
          const d = 28 * (1 - ip) + 4;
          pxRect(ctx, Math.cos(a) * d - 1, -24 + Math.sin(a) * d - 1, 2, 2, i % 2 === 0 ? inst.palette[2] : inst.palette[4]);
        }
      } else {
        // Detonation phase
        const ep = clamp01((p - 0.28) / 0.72);
        const fade = 1 - easeOutCubic(ep);
        const ringR = 6 + easeOutExpo(ep) * 52;

        ctx.globalAlpha = prevAlpha * fade;
        pxShockRing(ctx, 0, -24, ringR, ringR * 0.9, inst.palette[1], 3);
        pxShockRing(ctx, 0, -24, ringR * 0.72, ringR * 0.65, inst.palette[2], 2);
        pxShockRing(ctx, 0, -24, ringR * 0.45, ringR * 0.42, inst.palette[4], 1);

        // Tattered spectral tendrils radiating outward
        const rng = makeRng(inst.seed + 17);
        for (let t = 0; t < 7; t++) {
          const baseA = (t / 7) * Math.PI * 2 + rng() * 0.4;
          const reach = 12 + easeOutExpo(ep) * (36 + rng() * 14);
          for (let s = 1; s <= 5; s++) {
            const u = s / 5;
            const bend = Math.sin(u * Math.PI * 1.5 + ep * 6 + t) * 5;
            const tx = Math.cos(baseA) * (reach * u) - Math.sin(baseA) * bend;
            const ty = -24 + Math.sin(baseA) * (reach * u) + Math.cos(baseA) * bend;
            const sz = Math.max(1, Math.round((1 - u * 0.65) * 4));
            const col = s <= 2 ? inst.palette[4] : t % 2 === 0 ? inst.palette[2] : inst.palette[3];
            pxRect(ctx, tx - sz * 0.5, ty - sz * 0.5, sz, sz, col);
          }
        }

        if (ep < 0.45) {
          const starFade = 1 - ep / 0.45;
          ctx.globalAlpha = prevAlpha * starFade;
          pxStarburst(ctx, 0, -24, 18 * (1 - ep), 4, inst.palette[4], inst.palette[2]);
        }
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 3. Huyết Ma — Sweeping 360° hellfire ground ring (rx=68, ry=16) with 12 jagged flame tongues */
  huyet_ma_fire_ring: {
    duration: 0.7,
    defaultScale: 1,
    defaultPalette: ['#240709', '#8f131b', '#e6391e', '#ff7b24', '#fff0a8'],
    lightColor: '#ff541f',
    lightRadius: 96,
    lightIntensity: 1.05,
    init(inst, rng) {
      inst.data.spawned = 0;
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const rx = 24 + rng() * 38;
        const ry = rx * (16 / 68);
        spawnVfxParticle(inst, {
          x: Math.cos(a) * rx,
          y: -2 + Math.sin(a) * ry,
          vx: Math.cos(a) * (18 + rng() * 20),
          vy: -36 - rng() * 32,
          life: 0.34 + rng() * 0.28,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 3 === 0 ? inst.palette[0] : i % 2 === 0 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: -12,
          drag: 1.8,
          kind: i % 3 === 0 ? 'smoke' : 'ember',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
    },
    update(inst, dt, rng) {
      const p = clamp01(inst.t / inst.duration);
      if (p < 0.65 && inst.data.spawned < 26 && rng() < dt * 26) {
        const a = rng() * Math.PI * 2;
        const exp = easeOutCubic(p);
        const rx = (22 + exp * 46) * (0.85 + rng() * 0.25);
        const ry = rx * (16 / 68);
        spawnVfxParticle(inst, {
          x: Math.cos(a) * rx,
          y: -3 + Math.sin(a) * ry,
          vx: Math.cos(a) * 14,
          vy: -44 - rng() * 28,
          life: 0.28 + rng() * 0.2,
          size: 2,
          color: rng() > 0.35 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: -15,
          drag: 1.5,
          kind: 'ember',
          rot: 0,
          vrot: 0,
        });
        inst.data.spawned++;
      }
      updateVfxParticles(inst, dt, 2);
    },
    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const exp = easeOutCubic(p);
      const fade = clamp01((1 - p) * 1.55);
      const rx = 18 + exp * 50; // reaches 68
      const ry = 4 + exp * 12; // reaches 16
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.85 * fade;
      pxShockRing(ctx, 0, -2, rx, ry, inst.palette[0], 3);
      pxShockRing(ctx, 0, -2, rx * 0.9, ry * 0.9, inst.palette[1], 2);

      // Rear half of the 12 jagged flame tongues (sin(a) < 0)
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.15;
        if (Math.sin(a) >= 0) continue;
        const fx = Math.cos(a) * rx;
        const fy = -2 + Math.sin(a) * ry;
        const flicker = Math.sin(inst.t * 24 + i * 2.1) * 4;
        const h = Math.max(4, Math.round((18 + (i % 3) * 4 + flicker) * fade));
        const lean = Math.cos(a) * 3;
        pxRect(ctx, fx - 3, fy - h * 0.6, 6, h * 0.6, inst.palette[1]);
        pxRect(ctx, fx - 2 + lean * 0.4, fy - h, 4, h, inst.palette[2]);
        pxRect(ctx, fx - 1 + lean * 0.7, fy - h * 0.75, 2, h * 0.7, inst.palette[3]);
      }
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const exp = easeOutCubic(p);
      const fade = clamp01((1 - p) * 1.55);
      const rx = 18 + exp * 50;
      const ry = 4 + exp * 12;
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -2, rx * 0.78, ry * 0.78, inst.palette[3], 2);

      // Front half of the 12 jagged flame tongues (sin(a) >= 0)
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.15;
        if (Math.sin(a) < 0) continue;
        const fx = Math.cos(a) * rx;
        const fy = -2 + Math.sin(a) * ry;
        const flicker = Math.sin(inst.t * 26 + i * 1.9) * 4.5;
        const h = Math.max(4, Math.round((20 + (i % 3) * 5 + flicker) * fade));
        const lean = Math.cos(a) * 3;
        pxRect(ctx, fx - 3, fy - h * 0.55, 6, h * 0.55, inst.palette[0]);
        pxRect(ctx, fx - 2, fy - h * 0.85, 5, h * 0.85, inst.palette[2]);
        pxRect(ctx, fx - 1 + lean * 0.5, fy - h, 3, h * 0.9, inst.palette[3]);
        pxRect(ctx, fx + lean * 0.5, fy - h * 0.5, 2, Math.max(2, h * 0.45), inst.palette[4]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 4. Huyết Ma — Colossal flaming crimson crescent (cx=18, cy=-24, rx=58, ry=42) + ember trail */
  huyet_ma_cleave: {
    duration: 0.5,
    defaultScale: 1,
    defaultPalette: ['#1c0608', '#8c121e', '#e82e23', '#ff7b29', '#fff3b0'],
    lightColor: '#ff3b28',
    lightRadius: 88,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 20; i++) {
        const u = i / 20;
        const a = -2.15 + u * 3.1;
        const px = 18 + Math.cos(a) * 58;
        const py = -24 + Math.sin(a) * 42;
        const tx = -Math.sin(a);
        const ty = Math.cos(a);
        spawnVfxParticle(inst, {
          x: px + (rng() - 0.5) * 6,
          y: py + (rng() - 0.5) * 6,
          vx: tx * (35 + rng() * 55) + Math.cos(a) * 28,
          vy: ty * (35 + rng() * 55) - 18,
          life: 0.22 + rng() * 0.24,
          size: i % 4 === 0 ? 3 : 2,
          color: i % 3 === 0 ? inst.palette[4] : i % 2 === 0 ? inst.palette[3] : inst.palette[2],
          glowColor: inst.palette[4],
          gravity: 55,
          drag: 2.2,
          kind: i % 3 === 0 ? 'spark' : 'ember',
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
      const fade = clamp01((1 - p) * 1.6);
      const sweep = easeOutExpo(clamp01(p * 1.65));
      const startA = -2.15 + sweep * 0.35;
      const endA = -2.15 + sweep * 3.15;
      pxSlashArc(ctx, 18, -24, 54, 39, startA, endA, 11 * fade, [inst.palette[0], inst.palette[1], inst.palette[1], inst.palette[2], inst.palette[3]], 0.55 * fade);
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.7);
      const sweep = easeOutExpo(clamp01(p * 1.55));
      const startA = -2.1 + Math.max(0, p - 0.15) * 1.1;
      const endA = -2.1 + sweep * 3.1;

      pxSlashArc(ctx, 18, -24, 58, 42, startA, endA, 15 * (0.45 + 0.55 * fade), inst.palette, fade);

      // Fiery jagged pixel flame licks along the outer edge of the crescent
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      for (let i = 0; i < 8; i++) {
        const u = (i + 0.5) / 8;
        const a = startA + (endA - startA) * u;
        const flicker = Math.sin(inst.t * 32 + i * 1.7) * 3;
        const lx = 18 + Math.cos(a) * (62 + flicker);
        const ly = -24 + Math.sin(a) * (45 + flicker * 0.7);
        pxRect(ctx, lx - 2, ly - 3, 4, 5, i % 2 === 0 ? inst.palette[3] : inst.palette[2]);
        pxRect(ctx, lx - 1, ly - 4, 2, 2, inst.palette[4]);
      }
      ctx.globalAlpha = prevAlpha;

      drawVfxParticles(ctx, inst);
    },
  },

  /** 5. Ngưu Ma — Heavy earth-shattering ground pxShockRing (rx=74, ry=18) + 8 basalt stone slabs */
  nguu_ma_ground_slam: {
    duration: 0.64,
    defaultScale: 1,
    defaultPalette: ['#181214', '#4d3d3c', '#a3351d', '#ff9933', '#fff2b2'],
    lightColor: '#ff9933',
    lightRadius: 94,
    lightIntensity: 1.0,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const isSmoke = i < 12;
        spawnVfxParticle(inst, {
          x: dir * (6 + rng() * 44),
          y: -2 - rng() * 4,
          vx: dir * (16 + rng() * 62),
          vy: isSmoke ? -24 - rng() * 26 : -58 - rng() * 72,
          life: isSmoke ? 0.38 + rng() * 0.24 : 0.25 + rng() * 0.2,
          size: isSmoke ? 4 + Math.floor(rng() * 2) : 2,
          color: isSmoke ? (rng() > 0.4 ? inst.palette[1] : inst.palette[0]) : rng() > 0.4 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: isSmoke ? -8 : 190,
          drag: isSmoke ? 2.4 : 1.0,
          kind: isSmoke ? 'smoke' : 'spark',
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
      const exp = easeOutCubic(p);
      const fade = clamp01((1 - p) * 1.55);
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * 0.75 * fade;
      pxShockRing(ctx, 0, -2, 18 + exp * 56, 5 + exp * 13, inst.palette[0], 3);
      // Dark fissure line on the ground
      const crackW = Math.round(28 + exp * 84);
      pxRect(ctx, -crackW * 0.5, -2, crackW, 2, inst.palette[0]);
      ctx.globalAlpha = prevAlpha;
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const exp = easeOutCubic(p);
      const fade = clamp01((1 - p) * 1.6);
      const rx = 18 + exp * 56; // reaches 74
      const ry = 5 + exp * 13; // reaches 18
      const prevAlpha = ctx.globalAlpha;

      ctx.globalAlpha = prevAlpha * fade;
      pxShockRing(ctx, 0, -2, rx, ry, inst.palette[2], 3);
      pxShockRing(ctx, 0, -3, rx * 0.78, ry * 0.78, inst.palette[3], 2);

      // 8 jagged flying basalt stone slabs
      const rng = makeRng(inst.seed + 31);
      for (let i = 0; i < 8; i++) {
        const side = i < 4 ? -1 : 1;
        const idx = i % 4;
        const vx = side * (22 + idx * 14 + rng() * 14);
        const vy0 = -(75 + (3 - idx) * 16 + rng() * 22);
        const g = 245;
        const sx = side * (8 + idx * 8) + vx * inst.t;
        const sy = Math.min(2, -3 + vy0 * inst.t + 0.5 * g * inst.t * inst.t);
        const w = 5 + (i % 3) * 2;
        const h = 4 + ((i + 1) % 3);
        const slabFade = clamp01((1 - p) * 2.1);
        ctx.globalAlpha = prevAlpha * slabFade;
        // Basalt slab body + beveled rim + ember edge
        pxRect(ctx, sx - w * 0.5, sy - h, w, h, inst.palette[0]);
        pxRect(ctx, sx - w * 0.5 + 1, sy - h + 1, w - 2, Math.max(1, h - 2), inst.palette[1]);
        pxRect(ctx, sx - w * 0.5 + 1, sy - h, Math.max(2, w - 2), 1, i % 2 === 0 ? inst.palette[3] : inst.palette[2]);
      }

      // Gold-crimson impact starburst at early frames
      if (p < 0.42) {
        const sp = 1 - p / 0.42;
        ctx.globalAlpha = prevAlpha * sp;
        pxStarburst(ctx, 0, -5, 22 * sp + 4, 4, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },

  /** 6. Ngưu Ma — Wide violet-crimson halberd/greataxe crescent (cx=16, cy=-26, rx=62, ry=38) + chain sparks */
  nguu_ma_chain_reap: {
    duration: 0.52,
    defaultScale: 1,
    defaultPalette: ['#17071c', '#6b1249', '#be185d', '#d946ef', '#fdf4ff'],
    lightColor: '#d946ef',
    lightRadius: 84,
    lightIntensity: 0.95,
    init(inst, rng) {
      for (let i = 0; i < 22; i++) {
        const u = i / 22;
        const a = -2.25 + u * 3.35;
        const px = 16 + Math.cos(a) * 62;
        const py = -26 + Math.sin(a) * 38;
        spawnVfxParticle(inst, {
          x: px,
          y: py,
          vx: -Math.sin(a) * (42 + rng() * 64) + Math.cos(a) * 34,
          vy: Math.cos(a) * (42 + rng() * 64) - 10,
          life: 0.22 + rng() * 0.24,
          size: i % 3 === 0 ? 3 : 2,
          color: i % 3 === 0 ? '#e2e8f0' : i % 2 === 0 ? inst.palette[3] : inst.palette[4],
          glowColor: inst.palette[4],
          gravity: 120,
          drag: 1.8,
          kind: 'spark',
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
      const fade = clamp01((1 - p) * 1.55);
      const sweep = easeOutExpo(clamp01(p * 1.6));
      pxSlashArc(
        ctx,
        16,
        -26,
        58,
        35,
        -2.25 + sweep * 0.3,
        -2.25 + sweep * 3.35,
        10 * fade,
        [inst.palette[0], inst.palette[1], inst.palette[1], inst.palette[2], inst.palette[3]],
        0.5 * fade,
      );
    },
    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const fade = clamp01((1 - p) * 1.65);
      const sweep = easeOutExpo(clamp01(p * 1.55));
      const startA = -2.2 + Math.max(0, p - 0.12) * 1.25;
      const endA = -2.2 + sweep * 3.35;

      pxSlashArc(ctx, 16, -26, 62, 38, startA, endA, 14 * (0.4 + 0.6 * fade), inst.palette, fade);

      // Metallic chain-link glint segments trailing the outer sweep arc
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade;
      for (let i = 0; i < 9; i++) {
        const u = i / 9;
        const a = startA + (endA - startA) * u;
        const cx = 16 + Math.cos(a) * 65;
        const cy = -26 + Math.sin(a) * 40;
        const isBright = i % 2 === 0;
        pxRect(ctx, cx - 2, cy - 1, 4, 3, '#1e293b');
        pxRect(ctx, cx - 1, cy - 1, 2, 2, isBright ? '#f8fafc' : '#94a3b8');
      }

      // Leading tip starburst
      if (p < 0.65) {
        const tipX = 16 + Math.cos(endA) * 62;
        const tipY = -26 + Math.sin(endA) * 38;
        pxStarburst(ctx, tipX, tipY, 10 * fade, 2, inst.palette[4], inst.palette[3]);
      }

      ctx.globalAlpha = prevAlpha;
      drawVfxParticles(ctx, inst);
    },
  },
};

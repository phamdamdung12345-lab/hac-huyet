import {
  type VfxDefinition,
  type VfxInstance,
  clamp01,
  easeOutCubic,
  easeOutExpo,
  pxRect,
  pxDisc,
  pxStarburst,
  pxSlashArc,
  pxShockRing,
  spawnVfxParticle,
  updateVfxParticles,
  drawVfxParticles,
} from './pixelVfxCore';

export type PlayerVfxKey =
  | 'player_slash_1'
  | 'player_slash_2'
  | 'player_slash_3'
  | 'player_heavy_cleave'
  | 'player_parry_deflect'
  | 'player_hit_impact'
  | 'player_perfect_dodge'
  | 'player_gourd_heal';

const DEFAULT_SLASH_PALETTE = ['#1a0710', '#6e1428', '#d92b4b', '#ff8da1', '#ffffff'];

function drawGourdHelixHalf(
  ctx: CanvasRenderingContext2D,
  inst: VfxInstance,
  frontSide: boolean,
): void {
  const p = clamp01(inst.t / inst.duration);
  const fade = p < 0.15 ? p / 0.15 : clamp01((1 - p) / 0.3);
  if (fade <= 0.02) return;

  const pal = inst.palette;
  const darkCol = pal[1] ?? '#146642';
  const jadeCol = pal[2] ?? '#2ed682';
  const brightCol = pal[3] ?? '#9effc8';
  const goldCol = '#ffd86b';

  const prevAlpha = ctx.globalAlpha;
  ctx.globalAlpha = prevAlpha * fade;

  const baseRise = easeOutCubic(clamp01(p * 1.15));
  const segs = 22;

  for (let strand = 0; strand < 2; strand++) {
    const phaseOffset = strand * Math.PI;
    const primaryCol = strand === 0 ? jadeCol : goldCol;
    const coreCol = strand === 0 ? brightCol : '#ffffff';

    for (let i = 0; i < segs; i++) {
      const u = i / (segs - 1);
      // Travel upward from y=0 to y=-48 as animation progresses
      const head = baseRise * 1.18;
      const tail = Math.max(0, head - 0.58);
      if (u < tail || u > head) continue;

      const ribbonAlpha = Math.sin(clamp01((u - tail) / Math.max(0.05, head - tail)) * Math.PI);
      if (ribbonAlpha <= 0.08) continue;

      const theta = u * Math.PI * 3.6 + p * 6.5 + phaseOffset;
      const depthSin = Math.sin(theta);
      if (frontSide ? depthSin < 0 : depthSin >= 0) continue;

      const rx = 14 - u * 4;
      const x = Math.cos(theta) * rx;
      const y = -u * 48;
      const size = ribbonAlpha > 0.65 ? 3 : 2;

      pxRect(ctx, x - 1, y - 1, size + 1, size + 1, darkCol);
      pxRect(ctx, x, y, size, size, primaryCol);
      if (ribbonAlpha > 0.72) {
        pxRect(ctx, x, y, 1, 1, coreCol);
      }
    }
  }

  ctx.globalAlpha = prevAlpha;
}

export const PLAYER_VFX_DEFS: Record<PlayerVfxKey, VfxDefinition> = {
  /** 1. Light Slash 1: sweeping downward-forward crimson crescent */
  player_slash_1: {
    duration: 0.36,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_SLASH_PALETTE],
    lightColor: '#ff5577',
    lightRadius: 72,
    lightIntensity: 0.9,

    init(inst, rng) {
      const pal = inst.palette;
      const cx = 12;
      const cy = -20;
      const rx = 42;
      const ry = 24;
      const count = 12;
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const a = -1.25 + u * 1.85;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        const tangentX = -Math.sin(a);
        const tangentY = Math.cos(a);
        const speed = 90 + rng() * 140;
        spawnVfxParticle(inst, {
          x: px,
          y: py,
          vx: tangentX * speed + Math.cos(a) * (35 + rng() * 55),
          vy: tangentY * speed - 20 + (rng() - 0.5) * 40,
          life: 0.18 + rng() * 0.16,
          size: rng() > 0.65 ? 2 : 1,
          color: rng() > 0.45 ? pal[4] : pal[3],
          glowColor: pal[2],
          gravity: 320,
          drag: 3.5,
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
      const alpha = (1 - easeOutCubic(clamp01((p - 0.18) / 0.82))) * 0.38;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.44));
      const startA = -1.35;
      const endA = startA + 2.0 * lead;
      pxSlashArc(ctx, 10, -20, 40, 23, startA, endA, 11, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;

      // Sweeping downward-forward crescent (-1.35 -> 0.65 rad)
      const lead = easeOutExpo(clamp01(p / 0.42));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.72));
      const totalSpan = 0.65 - -1.35; // 2.0 rad
      const startA = -1.35 + totalSpan * tail * 0.72;
      const endA = -1.35 + totalSpan * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.28) / 0.72));
      const thick = 10 * (1 - p * 0.45);

      if (endA - startA > 0.08 && alpha > 0.02) {
        pxSlashArc(ctx, 12, -20, 42, 24, startA, endA, thick, pal, alpha);
      }

      // Tip starburst glint along the leading blade edge
      if (p < 0.55) {
        const glintFade = 1 - p / 0.55;
        const tipX = 12 + Math.cos(endA) * 42;
        const tipY = -20 + Math.sin(endA) * 24;
        pxStarburst(
          ctx,
          tipX,
          tipY,
          Math.max(3, Math.round(9 * glintFade)),
          glintFade > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff8da1',
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 2. Light Slash 2: sweeping upward reverse crescent */
  player_slash_2: {
    duration: 0.38,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_SLASH_PALETTE],
    lightColor: '#ff5577',
    lightRadius: 74,
    lightIntensity: 0.9,

    init(inst, rng) {
      const pal = inst.palette;
      const cx = 14;
      const cy = -22;
      const rx = 44;
      const ry = 26;
      const count = 13;
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const a = 0.72 - u * 1.82;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        // Reverse tangent direction for upward slash
        const tangentX = Math.sin(a);
        const tangentY = -Math.cos(a);
        const speed = 95 + rng() * 145;
        spawnVfxParticle(inst, {
          x: px,
          y: py,
          vx: tangentX * speed + Math.cos(a) * (35 + rng() * 50),
          vy: tangentY * speed - 25 + (rng() - 0.5) * 40,
          life: 0.18 + rng() * 0.18,
          size: rng() > 0.6 ? 2 : 1,
          color: rng() > 0.4 ? pal[4] : pal[3],
          glowColor: pal[2],
          gravity: 320,
          drag: 3.5,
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
      const alpha = (1 - easeOutCubic(clamp01((p - 0.18) / 0.82))) * 0.36;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.44));
      const startA = 0.78;
      const endA = startA + (-1.15 - 0.78) * lead;
      pxSlashArc(ctx, 12, -22, 42, 25, startA, endA, 11, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;

      // Sweeping upward reverse crescent (0.78 -> -1.15 rad)
      const lead = easeOutExpo(clamp01(p / 0.42));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.74));
      const totalSpan = -1.15 - 0.78; // -1.93 rad
      const startA = 0.78 + totalSpan * tail * 0.72;
      const endA = 0.78 + totalSpan * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.28) / 0.72));
      const thick = 10.5 * (1 - p * 0.45);

      if (Math.abs(endA - startA) > 0.08 && alpha > 0.02) {
        pxSlashArc(ctx, 14, -22, 44, 26, startA, endA, thick, pal, alpha);
      }

      if (p < 0.56) {
        const glintFade = 1 - p / 0.56;
        const tipX = 14 + Math.cos(endA) * 44;
        const tipY = -22 + Math.sin(endA) * 26;
        pxStarburst(
          ctx,
          tipX,
          tipY,
          Math.max(3, Math.round(10 * glintFade)),
          glintFade > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff8da1',
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 3. Combo Finisher X-Cross: two rapid intersecting slashes crossing at (28, -22) */
  player_slash_3: {
    duration: 0.48,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_SLASH_PALETTE],
    lightColor: '#ff8095',
    lightRadius: 94,
    lightIntensity: 1.15,

    init(inst) {
      inst.data.burst = 0;
    },

    update(inst, dt, rng) {
      // Spawn 14 sparks right when the two slashes cross at (28, -22)
      if (inst.data.burst === 0 && inst.t >= 0.12) {
        inst.data.burst = 1;
        const pal = inst.palette;
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2 + (rng() - 0.5) * 0.35;
          const speed = 130 + rng() * 190;
          spawnVfxParticle(inst, {
            x: 28 + (rng() - 0.5) * 4,
            y: -22 + (rng() - 0.5) * 4,
            vx: Math.cos(a) * speed,
            vy: Math.sin(a) * speed - 35,
            life: 0.2 + rng() * 0.16,
            size: rng() > 0.45 ? 2 : 1,
            color: rng() > 0.35 ? '#ffffff' : pal[3],
            glowColor: pal[2],
            gravity: 300,
            drag: 3.2,
            kind: 'spark',
            rot: 0,
            vrot: 0,
          });
        }
      }
      updateVfxParticles(inst, dt, 2);
    },

    drawFront(ctx, inst) {
      const t = inst.t;
      const pal = inst.palette;

      // White flash window right when the two slashes cross (around t=0.11..0.22)
      const crossFlash = t >= 0.11 && t <= 0.22;
      const activePal = crossFlash
        ? [pal[2], pal[3], '#ffffff', '#ffffff', '#ffffff']
        : pal;

      // Slash A: t=0..0.18 downward arc passing through (28, -22)
      // At a = 0.5236 rad: cx=4 + 27.7*0.866 = 28, cy=-35 + 26*0.5 = -22
      const p1 = clamp01(t / 0.18);
      const fade1 = 1 - easeOutCubic(clamp01((t - 0.22) / 0.26));
      if (fade1 > 0.02) {
        const s1 = -0.88 + clamp01((t - 0.16) / 0.24) * 0.9;
        const e1 = -0.88 + 2.02 * easeOutExpo(p1);
        if (e1 - s1 > 0.06) {
          pxSlashArc(ctx, 4, -35, 27.7, 26, s1, e1, 9.5 * fade1 + 1.5, activePal, fade1);
        }
      }

      // Slash B: t=0.06..0.28 upward arc passing through (28, -22)
      // At a = -0.5236 rad: cx=4 + 27.7*0.866 = 28, cy=-9 + 26*(-0.5) = -22
      if (t >= 0.06) {
        const p2 = clamp01((t - 0.06) / 0.22);
        const fade2 = 1 - easeOutCubic(clamp01((t - 0.26) / 0.22));
        if (fade2 > 0.02) {
          const s2 = 0.88 - clamp01((t - 0.22) / 0.22) * 0.9;
          const e2 = 0.88 - 2.02 * easeOutExpo(p2);
          if (Math.abs(e2 - s2) > 0.06) {
            pxSlashArc(ctx, 4, -9, 27.7, 26, s2, e2, 10 * fade2 + 1.5, activePal, fade2);
          }
        }
      }

      // Big intersection starburst at (28, -22)
      if (t >= 0.1 && t <= 0.38) {
        const bp = clamp01((t - 0.1) / 0.28);
        const flareScale = bp < 0.25 ? bp / 0.25 : 1 - easeOutCubic((bp - 0.25) / 0.75);
        const arm = Math.max(2, Math.round(18 * flareScale));
        const core = flareScale > 0.45 ? 3 : 2;
        pxStarburst(ctx, 28, -22, arm, core, '#ffffff', crossFlash ? '#ffffff' : pal[3]);
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 4. Heavy Cleave: massive overhead-to-ground crimson-gold arc slamming at y=0 */
  player_heavy_cleave: {
    duration: 0.58,
    defaultScale: 1,
    defaultPalette: ['#1c0907', '#781c14', '#e04224', '#ffb444', '#ffffff'],
    lightColor: '#ff7733',
    lightRadius: 96,
    lightIntensity: 1.2,

    init(inst) {
      inst.data.impacted = 0;
    },

    update(inst, dt, rng) {
      // Blade slams into ground at y=0 once swing completes around t=0.18
      if (inst.data.impacted === 0 && inst.t >= 0.18) {
        inst.data.impacted = 1;
        const pal = inst.palette;
        const impactX = 64;

        // Flying stone chips ('shard')
        for (let i = 0; i < 10; i++) {
          const dir = rng() > 0.22 ? 1 : -1;
          spawnVfxParticle(inst, {
            x: impactX + (rng() - 0.5) * 14,
            y: -2,
            vx: dir * (70 + rng() * 170),
            vy: -(120 + rng() * 190),
            life: 0.26 + rng() * 0.16,
            size: rng() > 0.5 ? 3 : 2,
            color: rng() > 0.4 ? pal[3] : '#8c7a72',
            gravity: 540,
            drag: 1.8,
            kind: 'shard',
            rot: 0,
            vrot: 0,
          });
        }

        // Dark-crimson dust puffs ('smoke')
        for (let i = 0; i < 8; i++) {
          const side = i < 5 ? 1 : -1;
          spawnVfxParticle(inst, {
            x: impactX + (rng() - 0.5) * 16,
            y: -3 - rng() * 4,
            vx: side * (35 + rng() * 95),
            vy: -(25 + rng() * 65),
            life: 0.28 + rng() * 0.16,
            size: 3 + rng() * 2,
            color: rng() > 0.45 ? pal[1] : pal[0],
            gravity: -25,
            drag: 4.2,
            kind: 'smoke',
            rot: 0,
            vrot: 0,
          });
        }
      }
      updateVfxParticles(inst, dt, 0);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.65))) * 0.35;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.34));
      const endA = -2.1 + (0.38 - -2.1) * lead;
      pxSlashArc(ctx, 14, -20, 52, 39, -2.1, endA, 15, pal, alpha);
    },

    drawFront(ctx, inst) {
      const t = inst.t;
      const p = clamp01(t / inst.duration);
      const pal = inst.palette;

      // Massive overhead-to-ground arc: cx=16, cy=-20, rx=54, ry=40, -2.1 -> 0.38 rad
      const lead = easeOutExpo(clamp01(p / 0.32));
      const tail = easeOutCubic(clamp01((p - 0.14) / 0.58));
      const span = 0.38 - -2.1; // 2.48 rad
      const startA = -2.1 + span * tail * 0.78;
      const endA = -2.1 + span * lead;
      const arcAlpha = 1 - easeOutCubic(clamp01((p - 0.25) / 0.52));

      if (endA - startA > 0.08 && arcAlpha > 0.02) {
        pxSlashArc(ctx, 16, -20, 54, 40, startA, endA, 14 * (1 - p * 0.35), pal, arcAlpha);
      }

      // Ground shockwave ring at impact point (y=0)
      if (t >= 0.17) {
        const ip = clamp01((t - 0.17) / 0.36);
        const ringAlpha = 1 - easeOutCubic(ip);
        if (ringAlpha > 0.03) {
          const prevAlpha = ctx.globalAlpha;
          const rx = 10 + easeOutExpo(ip) * 42;
          const ry = 3 + easeOutExpo(ip) * 8;
          ctx.globalAlpha = prevAlpha * ringAlpha;
          pxShockRing(ctx, 64, 0, rx, ry, pal[2] ?? '#e04224', 2);
          if (ip < 0.55) {
            pxShockRing(ctx, 64, 0, rx * 0.65, ry * 0.65, pal[3] ?? '#ffb444', 1);
          }
          ctx.globalAlpha = prevAlpha;
        }
        if (t < 0.31) {
          const f = 1 - (t - 0.17) / 0.14;
          pxStarburst(ctx, 64, -2, Math.max(3, Math.round(14 * f)), 2, '#ffffff', pal[3]);
        }
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 5. Perfect Parry: blinding golden starburst + double shock rings + 16 bouncing sparks */
  player_parry_deflect: {
    duration: 0.42,
    defaultScale: 1,
    defaultPalette: ['#291605', '#9e6214', '#f5b82e', '#fff08a', '#ffffff'],
    lightColor: '#ffd859',
    lightRadius: 92,
    lightIntensity: 1.25,

    init(inst, rng) {
      const pal = inst.palette;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + (rng() - 0.5) * 0.25;
        const speed = 130 + rng() * 190;
        spawnVfxParticle(inst, {
          x: 10 + (rng() - 0.5) * 4,
          y: -22 + (rng() - 0.5) * 4,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 55,
          life: 0.24 + rng() * 0.16,
          size: rng() > 0.4 ? 2 : 1,
          color: rng() > 0.45 ? '#ffffff' : pal[2],
          glowColor: pal[3],
          gravity: 480,
          drag: 2.2,
          kind: 'spark',
          rot: 0,
          vrot: 0,
        });
      }
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 0);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const prevAlpha = ctx.globalAlpha;

      // Double expanding shock rings (gold outer + white inner)
      const ringProgress = easeOutExpo(clamp01(p / 0.85));
      const ringAlpha = 1 - easeOutCubic(p);
      if (ringAlpha > 0.03) {
        ctx.globalAlpha = prevAlpha * ringAlpha;
        const outerR = 6 + ringProgress * 36;
        pxShockRing(ctx, 10, -22, outerR, outerR * 0.92, pal[2] ?? '#f5b82e', 2);
        if (p < 0.7) {
          const innerR = 3 + easeOutExpo(clamp01(p / 0.6)) * 24;
          ctx.globalAlpha = prevAlpha * (1 - p / 0.7);
          pxShockRing(ctx, 10, -22, innerR, innerR * 0.92, pal[4] ?? '#ffffff', 1);
        }
        ctx.globalAlpha = prevAlpha;
      }

      // Blinding golden starburst centered at (10, -22)
      if (p < 0.75) {
        const starFade = p < 0.12 ? p / 0.12 : 1 - easeOutCubic((p - 0.12) / 0.63);
        ctx.globalAlpha = prevAlpha * clamp01(starFade);
        const armLen = Math.max(4, Math.round(22 * (0.35 + starFade * 0.65)));
        const coreR = starFade > 0.55 ? 4 : 2;
        pxStarburst(ctx, 10, -22, armLen, coreR, '#ffffff', pal[2] ?? '#f5b82e');
        ctx.globalAlpha = prevAlpha;
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 6. Hit Impact: directional flare + shock ring + 10 high-speed sparks + crisp smoke puffs */
  player_hit_impact: {
    duration: 0.32,
    defaultScale: 1,
    defaultPalette: ['#260a08', '#8a1f16', '#e8502c', '#ffb866', '#ffffff'],
    lightColor: '#ffaa55',
    lightRadius: 68,
    lightIntensity: 1.0,

    init(inst, rng) {
      const pal = inst.palette;
      // 10 high-speed sparks
      for (let i = 0; i < 10; i++) {
        const spread = (rng() - 0.5) * 2.1;
        const speed = 150 + rng() * 190;
        spawnVfxParticle(inst, {
          x: 0,
          y: -20 + (rng() - 0.5) * 6,
          vx: Math.cos(spread) * speed,
          vy: Math.sin(spread) * speed - 20,
          life: 0.16 + rng() * 0.14,
          size: rng() > 0.55 ? 2 : 1,
          color: rng() > 0.4 ? pal[4] : pal[3],
          glowColor: pal[2],
          gravity: 340,
          drag: 3.4,
          kind: 'spark',
          rot: 0,
          vrot: 0,
        });
      }

      // 5 crisp smoke puffs
      for (let i = 0; i < 5; i++) {
        const a = (rng() - 0.5) * Math.PI * 1.4;
        const speed = 35 + rng() * 75;
        spawnVfxParticle(inst, {
          x: (rng() - 0.5) * 6,
          y: -20 + (rng() - 0.5) * 8,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 15,
          life: 0.2 + rng() * 0.12,
          size: 2.5 + rng() * 2,
          color: rng() > 0.5 ? pal[1] : pal[0],
          gravity: -20,
          drag: 4.5,
          kind: 'smoke',
          rot: 0,
          vrot: 0,
        });
      }
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const prevAlpha = ctx.globalAlpha;

      // Expanding shock ring at (0, -20)
      const ringAlpha = 1 - easeOutCubic(p);
      if (ringAlpha > 0.03) {
        const r = 4 + easeOutExpo(p) * 24;
        ctx.globalAlpha = prevAlpha * ringAlpha;
        pxShockRing(ctx, 0, -20, r, r * 0.85, pal[3] ?? '#ffb866', 2);
        ctx.globalAlpha = prevAlpha;
      }

      // Directional impact flare at (0, -20)
      if (p < 0.6) {
        const f = 1 - p / 0.6;
        ctx.globalAlpha = prevAlpha * f;
        pxStarburst(
          ctx,
          0,
          -20,
          Math.max(3, Math.round(14 * f)),
          f > 0.5 ? 3 : 2,
          '#ffffff',
          pal[2] ?? '#e8502c',
        );
        ctx.globalAlpha = prevAlpha;
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 7. Perfect Dodge: ethereal cyan-silver mist puffs + 6 horizontal pixel speed streaks */
  player_perfect_dodge: {
    duration: 0.38,
    defaultScale: 1,
    defaultPalette: ['#0a1a29', '#1f5373', '#49a6d6', '#b8ebff', '#ffffff'],
    lightColor: '#80d8ff',
    lightRadius: 68,
    lightIntensity: 0.85,

    init(inst, rng) {
      const pal = inst.palette;
      // 8 ethereal cyan-silver pixel mist puffs
      for (let i = 0; i < 8; i++) {
        spawnVfxParticle(inst, {
          x: -6 - rng() * 20,
          y: -4 - rng() * 34,
          vx: -(25 + rng() * 65),
          vy: (rng() - 0.5) * 24 - 10,
          life: 0.22 + rng() * 0.14,
          size: 2.5 + rng() * 2,
          color: rng() > 0.5 ? pal[2] : pal[3],
          gravity: -18,
          drag: 4.5,
          kind: 'smoke',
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
      const fade = 1 - easeOutCubic(p);
      if (fade <= 0.03) return;

      const pal = inst.palette;
      const prevAlpha = ctx.globalAlpha;

      // 6 horizontal pixel speed streaks left behind as afterimage trail
      const drift = easeOutExpo(p) * 14;
      const streaks = [
        { x: -16, y: -36, len: 18, h: 2, col: pal[4] },
        { x: -24, y: -30, len: 24, h: 2, col: pal[3] },
        { x: -18, y: -24, len: 20, h: 1, col: pal[2] },
        { x: -28, y: -18, len: 26, h: 2, col: pal[3] },
        { x: -14, y: -11, len: 16, h: 1, col: pal[4] },
        { x: -22, y: -5, len: 20, h: 2, col: pal[2] },
      ];

      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        const w = Math.max(2, Math.round(s.len * (1 - p * 0.55)));
        ctx.globalAlpha = prevAlpha * fade * (0.75 - (i % 2) * 0.15);
        pxRect(ctx, s.x - drift - w * 0.3, s.y, w, s.h, s.col ?? '#b8ebff');
      }

      ctx.globalAlpha = prevAlpha;
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      if (p < 0.35) {
        const f = 1 - p / 0.35;
        pxDisc(ctx, -4, -20, Math.round(5 * f), pal[3] ?? '#b8ebff');
      }
      drawVfxParticles(ctx, inst);
    },
  },

  /** 8. Hồ Lô Heal: 2 spiraling jade-gold pixel ribbons + pulsing base ring + 12 rising motes */
  player_gourd_heal: {
    duration: 0.75,
    defaultScale: 1,
    defaultPalette: ['#072418', '#146642', '#2ed682', '#9effc8', '#ffffff'],
    lightColor: '#4ef29c',
    lightRadius: 78,
    lightIntensity: 0.95,

    init(inst, rng) {
      const pal = inst.palette;
      // 12 rising glowing jade/gold motes (gravity: -35)
      for (let i = 0; i < 12; i++) {
        const a = rng() * Math.PI * 2;
        const r = 4 + rng() * 11;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * r,
          y: -rng() * 18,
          vx: (rng() - 0.5) * 18,
          vy: -(28 + rng() * 34),
          life: 0.45 + rng() * 0.28,
          size: rng() > 0.5 ? 2 : 1,
          color: rng() > 0.35 ? pal[3] : '#ffd86b',
          glowColor: pal[2],
          gravity: -35,
          drag: 1.5,
          kind: 'ember',
          rot: 0,
          vrot: 0,
        });
      }
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 4);
    },

    drawBack(ctx, inst) {
      drawGourdHelixHalf(ctx, inst, false);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const prevAlpha = ctx.globalAlpha;

      // Pulsing base shock ring at y=0
      const pulsePhase = (p * 2.2) % 1;
      const baseFade = 1 - easeOutCubic(clamp01((p - 0.55) / 0.45));
      if (baseFade > 0.03) {
        const rx = 10 + easeOutCubic(pulsePhase) * 16;
        const ry = 3 + easeOutCubic(pulsePhase) * 3;
        ctx.globalAlpha = prevAlpha * baseFade * (1 - pulsePhase * 0.65);
        pxShockRing(ctx, 0, 0, rx, ry, pal[2] ?? '#2ed682', 2);
        pxShockRing(ctx, 0, 0, rx * 0.65, ry * 0.65, '#ffd86b', 1);
        ctx.globalAlpha = prevAlpha;
      }

      drawGourdHelixHalf(ctx, inst, true);
      drawVfxParticles(ctx, inst);
    },
  },
};

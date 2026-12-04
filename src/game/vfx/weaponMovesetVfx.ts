/**
 * Custom 2D Pixel-Art Weapon Moveset VFX for Hắc Huyết.
 * Drives all 21 melee weapons across all 16 WeaponAttackMoveKind animations
 * using palettes derived from EQUIPMENT_VISUALS & elemental infusions.
 */

import type { WeaponAttackMoveKind, WeaponId, WeaponInfusionId } from '../types';
import { EQUIPMENT_VISUALS, type WeaponVisualPalette } from '../equipmentVisuals';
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

export type FiveColorRamp = [string, string, string, string, string];

const DEFAULT_MOVE_PALETTE: FiveColorRamp = ['#140c0d', '#a61726', '#ff384c', '#ff9aa6', '#ffffff'];

const WEAPON_PALETTE_EXTRACTORS: Record<WeaponId, (p: WeaponVisualPalette) => FiveColorRamp> = {
  // Boss & Special Weapons
  huyet_linh_dao: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, '#ff9aa6', p.steelGlint],
  muoi_dong_vong_tinh: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  huyet_nha_dao: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  song_phu_loi_nguc: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.bloodVeinUpgraded, p.steelGlint],
  than_kich_tran_thuy: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdgeUpgraded, p.steelGlint],
  truong_thuong_thiet_hoa: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdgeUpgraded, p.steelGlint],
  thien_thanh_phap_kiem: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdge, p.steelGlint],

  // 10 Đại Việt Traditional Weapons
  truong_con_go_lim: (p) => [p.outline, p.steelSpine, p.steelEdge, p.steelEdgeUpgraded, p.steelGlint],
  te_mi_con_boc_dong: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.tsubaHi, p.steelGlint],
  truong_kiem_thang_long: (p) => [p.outline, p.steelSpine, p.tsubaBase, p.tsubaHi, p.steelGlint],
  sieu_truong_kiem_tran_quoc: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.tsubaHi, p.steelGlint],
  dao_cong_hau_le: (p) => [p.outline, p.steelSpine, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  dai_dao_cong_lam_son: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdgeUpgraded, p.steelGlint],
  truong_dao_can_dai: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdgeUpgraded, p.steelGlint],
  dai_phu_son_cuoc: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdgeUpgraded, p.steelGlint],
  truong_thuong_bach_dang: (p) => [p.outline, p.bloodVeinDark, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  song_chuy_dong_co: (p) => [p.outline, p.steelSpine, p.steelEdge, p.steelEdgeUpgraded, p.steelGlint],

  // 4 Foreign Weapons
  trong_kiem_claymore: (p) => [p.outline, p.steelSpine, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  doan_kiem_rapier: (p) => [p.outline, p.steelSpine, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  thai_dao_uchigatana: (p) => [p.outline, p.steelSpine, p.bloodVeinBright, p.steelEdge, p.steelGlint],
  truong_thai_dao_washing_pole: (p) => [p.outline, p.steelSpine, p.bloodVeinBright, p.steelEdge, p.steelGlint],
};

const INFUSION_RAMPS: Record<Exclude<WeaponInfusionId, 'none'>, FiveColorRamp> = {
  hoa: ['#220704', '#9a1e0e', '#f95316', '#ffc247', '#fff7e0'],
  loi: ['#160b29', '#5b21b6', '#a855f7', '#fde047', '#ffffff'],
  han: ['#081b29', '#0e5a8a', '#38bdf8', '#bae6fd', '#ffffff'],
  xuat_huyet: ['#1b0509', '#7f1d1d', '#dc2626', '#fb7185', '#ffe4e6'],
  tran_ma: ['#241604', '#92540a', '#eab308', '#fef08a', '#ffffff'],
  huyen_minh: ['#071713', '#0f5132', '#10b981', '#6ee7b7', '#ecfdf5'],
};

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function blendHex(a: string, b: string, weightB: number): string {
  const [ar, ag, ab] = parseHexRgb(a);
  const [br, bg, bb] = parseHexRgb(b);
  const w = clamp01(weightB);
  const r = Math.round(ar + (br - ar) * w);
  const g = Math.round(ag + (bg - ag) * w);
  const bl = Math.round(ab + (bb - ab) * w);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

/**
 * Returns a crisp 5-color VFX ramp `[outline, deep, mid, bright, whiteCore]`
 * tailored to the weapon's visual palette & lore, optionally blended with an active infusion.
 */
export function getWeaponVfxPalette(weaponId: WeaponId, infusion?: WeaponInfusionId): string[] {
  const spec = EQUIPMENT_VISUALS.weapons[weaponId];
  const extractor = WEAPON_PALETTE_EXTRACTORS[weaponId];
  const base: FiveColorRamp =
    spec && extractor ? extractor(spec.palette) : [...DEFAULT_MOVE_PALETTE];

  if (!infusion || infusion === 'none') {
    return [...base];
  }

  const infRamp = INFUSION_RAMPS[infusion];
  if (!infRamp) {
    return [...base];
  }

  return [
    blendHex(base[0], infRamp[0], 0.65),
    blendHex(base[1], infRamp[1], 0.78),
    blendHex(base[2], infRamp[2], 0.82),
    blendHex(base[3], infRamp[3], 0.82),
    blendHex(base[4], infRamp[4], 0.85),
  ];
}

export type WeaponMoveVfxKey =
  | 'move_horizontal_slash'
  | 'move_horizontal_reverse'
  | 'move_diagonal_up'
  | 'move_vertical_down'
  | 'move_spin_horizontal'
  | 'move_spin_360'
  | 'move_double_cross'
  | 'move_iaijutsu_draw'
  | 'move_dash_horizontal'
  | 'move_overhead_slam'
  | 'move_earth_smash'
  | 'move_leap_blunt_slam'
  | 'move_thrust'
  | 'move_armor_piercing_thrust'
  | 'move_needle_thrust'
  | 'move_counter_piercing_lunge';

const MOVE_KIND_TO_VFX_KEY: Record<WeaponAttackMoveKind, WeaponMoveVfxKey> = {
  horizontal_slash: 'move_horizontal_slash',
  horizontal_reverse: 'move_horizontal_reverse',
  diagonal_up: 'move_diagonal_up',
  vertical_down: 'move_vertical_down',
  spin_horizontal: 'move_spin_horizontal',
  spin_360_sweep: 'move_spin_360',
  double_cross: 'move_double_cross',
  iaijutsu_draw: 'move_iaijutsu_draw',
  dash_horizontal: 'move_dash_horizontal',
  overhead_slam: 'move_overhead_slam',
  earth_smash: 'move_earth_smash',
  leap_blunt_slam: 'move_leap_blunt_slam',
  thrust: 'move_thrust',
  armor_piercing_thrust: 'move_armor_piercing_thrust',
  needle_thrust: 'move_needle_thrust',
  counter_piercing_lunge: 'move_counter_piercing_lunge',
};

export function resolveWeaponMoveVfxKey(moveKind: WeaponAttackMoveKind): WeaponMoveVfxKey {
  return MOVE_KIND_TO_VFX_KEY[moveKind];
}

function spawnArcSparks(
  inst: VfxInstance,
  rng: () => number,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  startA: number,
  endA: number,
  count: number,
  speedMin: number,
  speedMax: number,
  kind: 'spark' | 'shard' = 'spark',
): void {
  const pal = inst.palette;
  const dir = endA >= startA ? 1 : -1;
  for (let i = 0; i < count; i++) {
    const u = count <= 1 ? 0.5 : i / (count - 1);
    const a = startA + (endA - startA) * u;
    const tx = -Math.sin(a) * dir;
    const ty = Math.cos(a) * dir;
    const spd = speedMin + rng() * (speedMax - speedMin);
    spawnVfxParticle(inst, {
      x: cx + Math.cos(a) * rx,
      y: cy + Math.sin(a) * ry,
      vx: tx * spd + Math.cos(a) * (25 + rng() * 45),
      vy: ty * spd - 15 + (rng() - 0.5) * 36,
      life: 0.17 + rng() * 0.16,
      size: rng() > 0.62 ? 2 : 1,
      color: rng() > 0.45 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
      glowColor: pal[2],
      gravity: kind === 'shard' ? 420 : 280,
      drag: kind === 'shard' ? 2.4 : 3.4,
      kind,
      rot: 0,
      vrot: 0,
    });
  }
}

function drawGroundSlamImpact(
  ctx: CanvasRenderingContext2D,
  inst: VfxInstance,
  impactX: number,
  impactStartT: number,
  maxRingRx: number,
  ringCount: number,
  starArm: number,
): void {
  if (inst.t < impactStartT) return;
  const pal = inst.palette;
  const ip = clamp01((inst.t - impactStartT) / Math.max(0.12, inst.duration - impactStartT));
  const ringAlpha = 1 - easeOutCubic(ip);
  if (ringAlpha > 0.03) {
    const prevAlpha = ctx.globalAlpha;
    const expand = easeOutExpo(ip);
    const rx = 10 + expand * maxRingRx;
    const ry = 3 + expand * Math.round(maxRingRx * 0.22);
    ctx.globalAlpha = prevAlpha * ringAlpha;
    pxShockRing(ctx, impactX, 0, rx, ry, pal[2] ?? '#ff384c', 2);
    if (ringCount >= 2 && ip < 0.68) {
      pxShockRing(ctx, impactX, 0, rx * 0.64, ry * 0.64, pal[3] ?? '#ff9aa6', 1);
    }
    if (ringCount >= 3 && ip < 0.48) {
      pxShockRing(ctx, impactX, 0, rx * 0.36, ry * 0.36, pal[4] ?? '#ffffff', 1);
    }
    ctx.globalAlpha = prevAlpha;
  }
  const flareEnd = impactStartT + 0.15;
  if (inst.t < flareEnd) {
    const f = 1 - (inst.t - impactStartT) / 0.15;
    pxStarburst(
      ctx,
      impactX,
      -2,
      Math.max(3, Math.round(starArm * f)),
      f > 0.45 ? 3 : 2,
      pal[4] ?? '#ffffff',
      pal[3] ?? '#ff9aa6',
    );
  }
}

function spawnGroundSlamDebris(
  inst: VfxInstance,
  rng: () => number,
  impactX: number,
  shardCount: number,
  smokeCount: number,
  shardSizeMax: number = 3,
): void {
  const pal = inst.palette;
  for (let i = 0; i < shardCount; i++) {
    const dir = rng() > 0.2 ? 1 : -1;
    spawnVfxParticle(inst, {
      x: impactX + (rng() - 0.5) * 16,
      y: -2,
      vx: dir * (75 + rng() * 185),
      vy: -(130 + rng() * 210),
      life: 0.26 + rng() * 0.18,
      size: rng() > 0.5 ? shardSizeMax : 2,
      color: rng() > 0.4 ? (pal[3] ?? '#ff9aa6') : '#8c7a72',
      gravity: 560,
      drag: 1.8,
      kind: 'shard',
      rot: 0,
      vrot: 0,
    });
  }
  for (let i = 0; i < smokeCount; i++) {
    const side = i < Math.ceil(smokeCount * 0.6) ? 1 : -1;
    spawnVfxParticle(inst, {
      x: impactX + (rng() - 0.5) * 18,
      y: -3 - rng() * 4,
      vx: side * (36 + rng() * 105),
      vy: -(24 + rng() * 68),
      life: 0.28 + rng() * 0.18,
      size: 3 + rng() * 2.5,
      color: rng() > 0.45 ? (pal[1] ?? '#a61726') : (pal[0] ?? '#140c0d'),
      gravity: -22,
      drag: 4.0,
      kind: 'smoke',
      rot: 0,
      vrot: 0,
    });
  }
}

function spawnNeedleThrustParticles(
  inst: VfxInstance,
  rng: () => number,
  originX: number,
  originY: number,
  count: number,
  speedMin: number,
  speedMax: number,
): void {
  const pal = inst.palette;
  for (let i = 0; i < count; i++) {
    const spreadY = (rng() - 0.5) * 14;
    const vx = speedMin + rng() * (speedMax - speedMin);
    spawnVfxParticle(inst, {
      x: originX + rng() * 26,
      y: originY + spreadY,
      vx,
      vy: spreadY * 3.5 + (rng() - 0.5) * 26,
      life: 0.14 + rng() * 0.14,
      size: rng() > 0.55 ? 2 : 1,
      color: rng() > 0.35 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
      glowColor: pal[2],
      gravity: 40,
      drag: 2.2,
      kind: 'spark',
      rot: 0,
      vrot: 0,
    });
  }
}

function drawPiercingConeAndRings(
  ctx: CanvasRenderingContext2D,
  inst: VfxInstance,
  cfg: {
    startX: number;
    y: number;
    length: number;
    baseHalfH: number;
    ring1X: number;
    ring2X: number;
    ringRy: number;
    starArm: number;
  },
): void {
  const p = clamp01(inst.t / inst.duration);
  const pal = inst.palette;
  const outlineCol = pal[0] ?? '#140c0d';
  const deepCol = pal[1] ?? '#a61726';
  const midCol = pal[2] ?? '#ff384c';
  const brightCol = pal[3] ?? '#ff9aa6';
  const coreCol = pal[4] ?? '#ffffff';

  const extend = easeOutExpo(clamp01(p / 0.28));
  const fade = 1 - easeOutCubic(clamp01((p - 0.24) / 0.76));
  if (fade <= 0.02) return;

  const prevAlpha = ctx.globalAlpha;
  ctx.globalAlpha = prevAlpha * fade;

  const curLen = Math.max(12, Math.round(cfg.length * extend));
  const tipX = cfg.startX + curLen;
  const segs = 16;
  const hScale = 1 - p * 0.45;

  // Razor-sharp horizontal tapered spear/rapier cone (distinct from curved arcs)
  const drawConeLayer = (heightMult: number, xOffset: number, col: string) => {
    for (let i = 0; i < segs; i++) {
      const u = i / segs;
      const taper = Math.pow(1 - u, 1.35);
      const halfH = Math.max(0.5, cfg.baseHalfH * hScale * heightMult * taper);
      const sx = cfg.startX + xOffset + u * curLen;
      const sw = Math.max(2, Math.ceil(curLen / segs) + 1);
      pxRect(ctx, sx, cfg.y - halfH, sw, Math.max(1, Math.round(halfH * 2)), col);
    }
  };

  drawConeLayer(1.35, -2, outlineCol);
  drawConeLayer(1.05, 0, deepCol);
  drawConeLayer(0.75, 2, midCol);
  drawConeLayer(0.45, 4, brightCol);
  // White-hot piercing needle spine
  pxRect(
    ctx,
    cfg.startX + 4,
    cfg.y - 1,
    Math.max(8, curLen - 2),
    cfg.baseHalfH >= 7 ? 2 : 1,
    coreCol,
  );

  // 2 concentric vertical sonic pierce shock rings along the thrust path
  const ringExpand = easeOutExpo(clamp01(p / 0.65));
  const ringAlpha = 1 - easeOutCubic(clamp01((p - 0.12) / 0.82));
  if (ringAlpha > 0.04) {
    ctx.globalAlpha = prevAlpha * ringAlpha;
    const rx1 = Math.max(3, Math.round(4 + ringExpand * 7));
    const ry1 = Math.max(8, Math.round(cfg.ringRy * (0.45 + ringExpand * 0.72)));
    pxShockRing(ctx, cfg.ring1X, cfg.y, rx1, ry1, brightCol, 2);

    const rx2 = Math.max(2, Math.round(3 + ringExpand * 5));
    const ry2 = Math.max(6, Math.round(cfg.ringRy * 0.62 * (0.4 + ringExpand * 0.78)));
    pxShockRing(ctx, cfg.ring2X, cfg.y, rx2, ry2, coreCol, 1);
  }

  // Sharp forward tip flare
  if (p < 0.64) {
    const f = 1 - p / 0.64;
    ctx.globalAlpha = prevAlpha * Math.min(1, fade * 1.2);
    pxStarburst(
      ctx,
      tipX,
      cfg.y,
      Math.max(4, Math.round(cfg.starArm * f)),
      f > 0.5 ? 2 : 1,
      coreCol,
      brightCol,
    );
    // Extended needle tip glint streak
    pxRect(ctx, tipX, cfg.y, Math.max(4, Math.round(14 * f)), 1, coreCol);
  }

  ctx.globalAlpha = prevAlpha;
}

export const WEAPON_MOVE_VFX_DEFS: Record<WeaponMoveVfxKey, VfxDefinition> = {
  /** 1. Horizontal Slash: wide sweeping forward crescent (rx=46, ry=20) + trailing sparks */
  move_horizontal_slash: {
    duration: 0.34,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff5577',
    lightRadius: 76,
    lightIntensity: 0.9,

    init(inst, rng) {
      spawnArcSparks(inst, rng, 12, -21, 46, 20, -1.18, 0.72, 12, 95, 220);
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.84))) * 0.36;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.42));
      pxSlashArc(ctx, 10, -21, 44, 19, -1.18, -1.18 + 1.9 * lead, 11, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.38));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.74));
      const span = 1.9;
      const startA = -1.18 + span * tail * 0.74;
      const endA = -1.18 + span * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.26) / 0.74));

      if (endA - startA > 0.06 && alpha > 0.02) {
        pxSlashArc(ctx, 12, -21, 46, 20, startA, endA, 10.5 * (1 - p * 0.42), pal, alpha);
      }

      if (p < 0.56) {
        const f = 1 - p / 0.56;
        pxStarburst(
          ctx,
          12 + Math.cos(endA) * 46,
          -21 + Math.sin(endA) * 20,
          Math.max(3, Math.round(9 * f)),
          f > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }
      drawVfxParticles(ctx, inst);
    },
  },

  /** 2. Horizontal Reverse: crisp reverse backhand crescent (rx=46, ry=22) + shards */
  move_horizontal_reverse: {
    duration: 0.36,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff5577',
    lightRadius: 76,
    lightIntensity: 0.9,

    init(inst, rng) {
      spawnArcSparks(inst, rng, 14, -22, 46, 22, 0.86, -1.12, 8, 95, 225, 'spark');
      spawnArcSparks(inst, rng, 14, -22, 46, 22, 0.72, -0.95, 6, 80, 180, 'shard');
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.84))) * 0.36;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.42));
      pxSlashArc(ctx, 12, -22, 44, 21, 0.86, 0.86 - 1.98 * lead, 11, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.38));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.74));
      const span = -1.98;
      const startA = 0.86 + span * tail * 0.74;
      const endA = 0.86 + span * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.26) / 0.74));

      if (Math.abs(endA - startA) > 0.06 && alpha > 0.02) {
        pxSlashArc(ctx, 14, -22, 46, 22, startA, endA, 10.5 * (1 - p * 0.42), pal, alpha);
      }

      if (p < 0.56) {
        const f = 1 - p / 0.56;
        pxStarburst(
          ctx,
          14 + Math.cos(endA) * 46,
          -22 + Math.sin(endA) * 22,
          Math.max(3, Math.round(10 * f)),
          f > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }
      drawVfxParticles(ctx, inst);
    },
  },

  /** 3. Diagonal Up: rising uppercut diagonal crescent (rx=44, ry=32, angled upward) + ascending sparks */
  move_diagonal_up: {
    duration: 0.36,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff6688',
    lightRadius: 78,
    lightIntensity: 0.95,

    init(inst, rng) {
      const pal = inst.palette;
      for (let i = 0; i < 13; i++) {
        const u = i / 12;
        const a = 1.05 - u * 2.45;
        const px = 10 + Math.cos(a) * 44;
        const py = -18 + Math.sin(a) * 32;
        spawnVfxParticle(inst, {
          x: px,
          y: py,
          vx: 55 + rng() * 130,
          vy: -(95 + rng() * 165),
          life: 0.18 + rng() * 0.16,
          size: rng() > 0.6 ? 2 : 1,
          color: rng() > 0.4 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
          glowColor: pal[2],
          gravity: 160,
          drag: 2.8,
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
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.84))) * 0.34;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.4));
      ctx.save();
      ctx.rotate(-0.26);
      pxSlashArc(ctx, 10, -16, 42, 30, 1.05, 1.05 - 2.45 * lead, 10, inst.palette, alpha);
      ctx.restore();
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.36));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.72));
      const span = -2.45;
      const startA = 1.05 + span * tail * 0.72;
      const endA = 1.05 + span * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.26) / 0.74));

      ctx.save();
      ctx.rotate(-0.26);
      if (Math.abs(endA - startA) > 0.06 && alpha > 0.02) {
        pxSlashArc(ctx, 12, -16, 44, 32, startA, endA, 11 * (1 - p * 0.4), pal, alpha);
      }
      if (p < 0.56) {
        const f = 1 - p / 0.56;
        pxStarburst(
          ctx,
          12 + Math.cos(endA) * 44,
          -16 + Math.sin(endA) * 32,
          Math.max(3, Math.round(10 * f)),
          f > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }
      ctx.restore();

      drawVfxParticles(ctx, inst);
    },
  },

  /** 4. Vertical Down: heavy overhead vertical chop (rx=32, ry=44) slamming down + dust puff */
  move_vertical_down: {
    duration: 0.42,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff7755',
    lightRadius: 80,
    lightIntensity: 1.0,

    init(inst) {
      inst.data.dusted = 0;
    },

    update(inst, dt, rng) {
      if (inst.data.dusted === 0 && inst.t >= 0.15) {
        inst.data.dusted = 1;
        const pal = inst.palette;
        const hitX = 44;
        for (let i = 0; i < 6; i++) {
          const dir = i < 4 ? 1 : -1;
          spawnVfxParticle(inst, {
            x: hitX + (rng() - 0.5) * 12,
            y: -2,
            vx: dir * (35 + rng() * 75),
            vy: -(22 + rng() * 48),
            life: 0.22 + rng() * 0.14,
            size: 2.5 + rng() * 1.5,
            color: rng() > 0.45 ? (pal[1] ?? '#a61726') : (pal[0] ?? '#140c0d'),
            gravity: -18,
            drag: 4.5,
            kind: 'smoke',
            rot: 0,
            vrot: 0,
          });
        }
        for (let i = 0; i < 8; i++) {
          spawnVfxParticle(inst, {
            x: hitX + (rng() - 0.5) * 8,
            y: -3,
            vx: (rng() - 0.25) * 170,
            vy: -(70 + rng() * 130),
            life: 0.18 + rng() * 0.14,
            size: rng() > 0.55 ? 2 : 1,
            color: rng() > 0.4 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
            glowColor: pal[2],
            gravity: 420,
            drag: 2.5,
            kind: 'spark',
            rot: 0,
            vrot: 0,
          });
        }
      }
      updateVfxParticles(inst, dt, 0);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.72))) * 0.35;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.36));
      pxSlashArc(ctx, 16, -24, 30, 42, -2.02, -2.02 + 2.68 * lead, 12, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.34));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.64));
      const span = 2.68;
      const startA = -2.02 + span * tail * 0.76;
      const endA = -2.02 + span * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.24) / 0.76));

      if (endA - startA > 0.06 && alpha > 0.02) {
        pxSlashArc(ctx, 18, -24, 32, 44, startA, endA, 12 * (1 - p * 0.38), pal, alpha);
      }

      if (inst.t >= 0.14 && inst.t < 0.32) {
        const f = 1 - (inst.t - 0.14) / 0.18;
        pxStarburst(ctx, 44, -2, Math.max(3, Math.round(10 * f)), 2, pal[4] ?? '#ffffff', pal[3] ?? '#ff9aa6');
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 5. Spin Horizontal: dual-sweep wide horizontal spin arc (rx=52, ry=16) with whirlwind sparks */
  move_spin_horizontal: {
    duration: 0.44,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff6688',
    lightRadius: 86,
    lightIntensity: 1.0,

    init(inst, rng) {
      const pal = inst.palette;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + rng() * 0.3;
        const tx = -Math.sin(a);
        const ty = Math.cos(a) * 0.35;
        const spd = 110 + rng() * 150;
        spawnVfxParticle(inst, {
          x: 6 + Math.cos(a) * 48,
          y: -21 + Math.sin(a) * 15,
          vx: tx * spd + Math.cos(a) * 35,
          vy: ty * spd - 12,
          life: 0.2 + rng() * 0.16,
          size: rng() > 0.55 ? 2 : 1,
          color: rng() > 0.4 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
          glowColor: pal[2],
          gravity: 140,
          drag: 3.2,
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
      const pal = inst.palette;
      const alpha = (1 - easeOutCubic(clamp01((p - 0.22) / 0.78))) * 0.48;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.48));
      const startA = -Math.PI * 1.15;
      const endA = startA + Math.PI * 1.35 * lead;
      pxSlashArc(ctx, 4, -22, 50, 15, startA, endA, 9, pal, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.28) / 0.72));

      // Primary wide horizontal sweep
      const lead1 = easeOutExpo(clamp01(p / 0.42));
      const tail1 = easeOutCubic(clamp01((p - 0.1) / 0.72));
      const s1 = -1.3 + 2.55 * tail1 * 0.72;
      const e1 = -1.3 + 2.55 * lead1;
      if (e1 - s1 > 0.06 && alpha > 0.02) {
        pxSlashArc(ctx, 8, -21, 52, 16, s1, e1, 10.5 * (1 - p * 0.35), pal, alpha);
      }

      // Secondary trailing offset wind arc
      if (p > 0.08) {
        const p2 = clamp01((p - 0.08) / 0.92);
        const lead2 = easeOutExpo(clamp01(p2 / 0.46));
        const tail2 = easeOutCubic(clamp01((p2 - 0.14) / 0.7));
        const s2 = -0.9 + 2.2 * tail2 * 0.7;
        const e2 = -0.9 + 2.2 * lead2;
        if (e2 - s2 > 0.06 && alpha > 0.03) {
          pxSlashArc(ctx, 10, -18, 44, 13, s2, e2, 6.5 * (1 - p2 * 0.4), pal, alpha * 0.8);
        }
      }

      if (p < 0.58) {
        const f = 1 - p / 0.58;
        pxStarburst(
          ctx,
          8 + Math.cos(e1) * 52,
          -21 + Math.sin(e1) * 16,
          Math.max(3, Math.round(10 * f)),
          f > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 6. Spin 360 Sweep: full 360° whirlwind ring (drawBack rear + drawFront front) + spinning spark trail */
  move_spin_360: {
    duration: 0.5,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff7799',
    lightRadius: 94,
    lightIntensity: 1.1,

    init(inst, rng) {
      const pal = inst.palette;
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const tx = -Math.sin(a);
        const ty = Math.cos(a) * 0.32;
        const spd = 120 + rng() * 140;
        spawnVfxParticle(inst, {
          x: Math.cos(a) * 52,
          y: -21 + Math.sin(a) * 17,
          vx: tx * spd + Math.cos(a) * 30,
          vy: ty * spd - 10,
          life: 0.24 + rng() * 0.18,
          size: rng() > 0.5 ? 2 : 1,
          color: rng() > 0.35 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
          glowColor: pal[2],
          gravity: 110,
          drag: 3.0,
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
      const pal = inst.palette;
      const alpha = (1 - easeOutCubic(clamp01((p - 0.3) / 0.7))) * 0.72;
      if (alpha <= 0.02) return;

      const sweep = easeOutExpo(clamp01(p / 0.56)) * Math.PI * 2;
      const tail = easeOutCubic(clamp01((p - 0.18) / 0.76)) * Math.PI * 1.45;
      // Rear half of the 360° ellipse spans [PI .. 2*PI]
      const segStart = Math.max(Math.PI, tail);
      const segEnd = Math.min(Math.PI * 2, sweep);
      if (segEnd - segStart > 0.08) {
        pxSlashArc(ctx, 0, -21, 54, 18, segStart, segEnd, 10 * (1 - p * 0.3), pal, alpha);
      }
      // Faint rear whirlwind ring echo
      if (p > 0.15 && alpha > 0.08) {
        const prevAlpha = ctx.globalAlpha;
        ctx.globalAlpha = prevAlpha * alpha * 0.45;
        pxShockRing(ctx, 0, -20, 48 + p * 12, 14 + p * 4, pal[2] ?? '#ff384c', 1);
        ctx.globalAlpha = prevAlpha;
      }
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.32) / 0.68));
      const sweep = easeOutExpo(clamp01(p / 0.56)) * Math.PI * 2;
      const tail = easeOutCubic(clamp01((p - 0.18) / 0.76)) * Math.PI * 1.45;

      // Front half of the 360° ellipse spans [0 .. PI]
      const frontStart1 = Math.max(0, tail);
      const frontEnd1 = Math.min(Math.PI, sweep);
      if (frontEnd1 - frontStart1 > 0.08 && alpha > 0.02) {
        pxSlashArc(ctx, 0, -21, 54, 18, frontStart1, frontEnd1, 11.5 * (1 - p * 0.3), pal, alpha);
      }

      // Wrap-around second pass on front half [2*PI .. 2.35*PI]
      if (sweep > Math.PI * 2 - 0.25 && alpha > 0.02) {
        const wrapEnd = Math.min(Math.PI * 2.45, sweep + 0.35);
        pxSlashArc(ctx, 0, -21, 54, 18, Math.PI * 2, wrapEnd, 8.5 * (1 - p * 0.3), pal, alpha * 0.85);
      }

      // Orbiting starburst tip tracking the full 360° angle
      if (p < 0.72) {
        const f = 1 - p / 0.72;
        const tipA = sweep;
        pxStarburst(
          ctx,
          Math.cos(tipA) * 54,
          -21 + Math.sin(tipA) * 18,
          Math.max(3, Math.round(11 * f)),
          f > 0.45 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 7. Double Cross: rapid intersecting dual X-slash with bright starburst flash at the crossing */
  move_double_cross: {
    duration: 0.48,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff8095',
    lightRadius: 94,
    lightIntensity: 1.15,

    init(inst) {
      inst.data.burst = 0;
    },

    update(inst, dt, rng) {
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
            color: rng() > 0.35 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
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
      const crossFlash = t >= 0.11 && t <= 0.22;
      const activePal = crossFlash
        ? [pal[2], pal[3], pal[4] ?? '#ffffff', pal[4] ?? '#ffffff', '#ffffff']
        : pal;

      const p1 = clamp01(t / 0.18);
      const fade1 = 1 - easeOutCubic(clamp01((t - 0.22) / 0.26));
      if (fade1 > 0.02) {
        const s1 = -0.88 + clamp01((t - 0.16) / 0.24) * 0.9;
        const e1 = -0.88 + 2.02 * easeOutExpo(p1);
        if (e1 - s1 > 0.06) {
          pxSlashArc(ctx, 4, -35, 28, 26, s1, e1, 9.5 * fade1 + 1.5, activePal, fade1);
        }
      }

      if (t >= 0.06) {
        const p2 = clamp01((t - 0.06) / 0.22);
        const fade2 = 1 - easeOutCubic(clamp01((t - 0.26) / 0.22));
        if (fade2 > 0.02) {
          const s2 = 0.88 - clamp01((t - 0.22) / 0.22) * 0.9;
          const e2 = 0.88 - 2.02 * easeOutExpo(p2);
          if (Math.abs(e2 - s2) > 0.06) {
            pxSlashArc(ctx, 4, -9, 28, 26, s2, e2, 10 * fade2 + 1.5, activePal, fade2);
          }
        }
      }

      if (t >= 0.1 && t <= 0.38) {
        const bp = clamp01((t - 0.1) / 0.28);
        const flareScale = bp < 0.25 ? bp / 0.25 : 1 - easeOutCubic((bp - 0.25) / 0.75);
        pxStarburst(
          ctx,
          28,
          -22,
          Math.max(2, Math.round(18 * flareScale)),
          flareScale > 0.45 ? 3 : 2,
          pal[4] ?? '#ffffff',
          crossFlash ? '#ffffff' : (pal[3] ?? '#ff9aa6'),
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 8. Iaijutsu Draw: razor-thin horizontal draw flash across rx=66 + speed streaks + delayed tip starburst glint */
  move_iaijutsu_draw: {
    duration: 0.44,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#e0f2fe',
    lightRadius: 90,
    lightIntensity: 1.05,

    init(inst, rng) {
      const pal = inst.palette;
      for (let i = 0; i < 14; i++) {
        const x = 4 + rng() * 72;
        spawnVfxParticle(inst, {
          x,
          y: -22 + (rng() - 0.5) * 6,
          vx: 160 + rng() * 240,
          vy: (rng() - 0.5) * 28,
          life: 0.16 + rng() * 0.16,
          size: rng() > 0.6 ? 2 : 1,
          color: rng() > 0.35 ? (pal[4] ?? '#ffffff') : (pal[3] ?? '#ff9aa6'),
          glowColor: pal[2],
          gravity: 30,
          drag: 3.0,
          kind: 'spark',
          rot: 0,
          vrot: 0,
        });
      }
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawFront(ctx, inst) {
      const t = inst.t;
      const p = clamp01(t / inst.duration);
      const pal = inst.palette;

      // Ultra-fast razor draw arc across rx=66, ry=9
      const lead = easeOutExpo(clamp01(p / 0.22));
      const tail = easeOutCubic(clamp01((p - 0.08) / 0.55));
      const startA = -0.68 + 1.36 * tail * 0.85;
      const endA = -0.68 + 1.36 * lead;
      const arcAlpha = 1 - easeOutCubic(clamp01((p - 0.18) / 0.65));

      if (endA - startA > 0.04 && arcAlpha > 0.02) {
        pxSlashArc(ctx, 14, -22, 66, 9, startA, endA, 6.5 * (1 - p * 0.5), pal, arcAlpha);
      }

      // Razor-thin horizontal iaijutsu flash line & speed streaks
      const lineFade = 1 - easeOutCubic(clamp01((p - 0.06) / 0.58));
      if (lineFade > 0.03) {
        const prevAlpha = ctx.globalAlpha;
        ctx.globalAlpha = prevAlpha * lineFade;
        const streakW = Math.round(78 * lead);
        pxRect(ctx, -4, -23, streakW, 3, pal[1] ?? '#a61726');
        pxRect(ctx, -2, -22, streakW, 2, pal[3] ?? '#ff9aa6');
        pxRect(ctx, 0, -22, streakW, 1, pal[4] ?? '#ffffff');
        // Crisp parallel speed streaks
        pxRect(ctx, 8, -26, Math.round(44 * lead), 1, pal[2] ?? '#ff384c');
        pxRect(ctx, 18, -18, Math.round(52 * lead), 1, pal[3] ?? '#ff9aa6');
        ctx.globalAlpha = prevAlpha;
      }

      // Delayed tip starburst glint (sheathe snap at t=0.14..0.40)
      if (t >= 0.14 && t <= 0.42) {
        const gp = clamp01((t - 0.14) / 0.28);
        const glintScale = gp < 0.25 ? gp / 0.25 : 1 - easeOutCubic((gp - 0.25) / 0.75);
        pxStarburst(
          ctx,
          76,
          -22,
          Math.max(2, Math.round(16 * glintScale)),
          glintScale > 0.4 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 9. Dash Horizontal: elongated lunging slash streak + dash wind ribbons behind player */
  move_dash_horizontal: {
    duration: 0.46,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff7788',
    lightRadius: 88,
    lightIntensity: 1.0,

    init(inst, rng) {
      const pal = inst.palette;
      for (let i = 0; i < 16; i++) {
        const isBehind = i < 8;
        spawnVfxParticle(inst, {
          x: isBehind ? -8 - rng() * 28 : 22 + rng() * 44,
          y: -12 - rng() * 22,
          vx: isBehind ? -(70 + rng() * 110) : 130 + rng() * 190,
          vy: (rng() - 0.5) * 32,
          life: 0.18 + rng() * 0.16,
          size: rng() > 0.55 ? 2 : 1,
          color: isBehind ? (pal[2] ?? '#ff384c') : (pal[4] ?? '#ffffff'),
          glowColor: pal[3],
          gravity: 80,
          drag: 3.4,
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
      const pal = inst.palette;
      const ribbonFade = 1 - easeOutCubic(clamp01((p - 0.12) / 0.72));
      if (ribbonFade <= 0.02) return;

      // Dash wind ribbons trailing behind player
      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * ribbonFade * 0.82;
      const shift = p * 26;
      pxRect(ctx, -44 - shift * 0.5, -28, 38, 2, pal[1] ?? '#a61726');
      pxRect(ctx, -38 - shift * 0.5, -28, 28, 1, pal[3] ?? '#ff9aa6');
      pxRect(ctx, -50 - shift * 0.7, -21, 46, 2, pal[2] ?? '#ff384c');
      pxRect(ctx, -40 - shift * 0.7, -21, 32, 1, pal[4] ?? '#ffffff');
      pxRect(ctx, -36 - shift * 0.4, -13, 34, 2, pal[1] ?? '#a61726');
      ctx.globalAlpha = prevAlpha;
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.34));
      const tail = easeOutCubic(clamp01((p - 0.12) / 0.7));
      const startA = -1.02 + 2.04 * tail * 0.78;
      const endA = -1.02 + 2.04 * lead;
      const alpha = 1 - easeOutCubic(clamp01((p - 0.24) / 0.76));

      if (endA - startA > 0.06 && alpha > 0.02) {
        pxSlashArc(ctx, 20, -21, 58, 16, startA, endA, 11 * (1 - p * 0.38), pal, alpha);
      }

      if (p < 0.55) {
        const f = 1 - p / 0.55;
        pxStarburst(
          ctx,
          20 + Math.cos(endA) * 58,
          -21 + Math.sin(endA) * 16,
          Math.max(3, Math.round(12 * f)),
          f > 0.5 ? 2 : 1,
          pal[4] ?? '#ffffff',
          pal[3] ?? '#ff9aa6',
        );
      }

      drawVfxParticles(ctx, inst);
    },
  },

  /** 10. Overhead Slam: massive downward arc slamming into y=0, ground shock ring, stone slabs & dust */
  move_overhead_slam: {
    duration: 0.56,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff7733',
    lightRadius: 96,
    lightIntensity: 1.2,

    init(inst) {
      inst.data.impacted = 0;
    },

    update(inst, dt, rng) {
      if (inst.data.impacted === 0 && inst.t >= 0.17) {
        inst.data.impacted = 1;
        spawnGroundSlamDebris(inst, rng, 62, 10, 8, 3);
      }
      updateVfxParticles(inst, dt, 0);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.65))) * 0.35;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.34));
      pxSlashArc(ctx, 14, -21, 50, 39, -2.1, -2.1 + 2.48 * lead, 14, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.31));
      const tail = easeOutCubic(clamp01((p - 0.14) / 0.58));
      const startA = -2.1 + 2.48 * tail * 0.78;
      const endA = -2.1 + 2.48 * lead;
      const arcAlpha = 1 - easeOutCubic(clamp01((p - 0.25) / 0.52));

      if (endA - startA > 0.08 && arcAlpha > 0.02) {
        pxSlashArc(ctx, 16, -21, 52, 41, startA, endA, 13.5 * (1 - p * 0.35), pal, arcAlpha);
      }

      drawGroundSlamImpact(ctx, inst, 62, 0.17, 42, 2, 14);
      drawVfxParticles(ctx, inst);
    },
  },

  /** 11. Earth Smash: colossal seismic greatsword slam with triple shock rings, fissure spikes & flying stone slabs */
  move_earth_smash: {
    duration: 0.64,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ff8833',
    lightRadius: 112,
    lightIntensity: 1.3,

    init(inst) {
      inst.data.impacted = 0;
    },

    update(inst, dt, rng) {
      if (inst.data.impacted === 0 && inst.t >= 0.19) {
        inst.data.impacted = 1;
        spawnGroundSlamDebris(inst, rng, 68, 14, 10, 4);
      }
      updateVfxParticles(inst, dt, 0);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const alpha = (1 - easeOutCubic(clamp01((p - 0.18) / 0.65))) * 0.38;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.34));
      pxSlashArc(ctx, 14, -22, 56, 44, -2.25, -2.25 + 2.7 * lead, 16, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.31));
      const tail = easeOutCubic(clamp01((p - 0.14) / 0.56));
      const startA = -2.25 + 2.7 * tail * 0.78;
      const endA = -2.25 + 2.7 * lead;
      const arcAlpha = 1 - easeOutCubic(clamp01((p - 0.25) / 0.5));

      if (endA - startA > 0.08 && arcAlpha > 0.02) {
        pxSlashArc(ctx, 16, -22, 58, 46, startA, endA, 15.5 * (1 - p * 0.32), pal, arcAlpha);
      }

      // Seismic pixel stone spikes erupting from ground crack
      if (inst.t >= 0.19 && inst.t <= 0.54) {
        const sp = clamp01((inst.t - 0.19) / 0.35);
        const spikeFade = 1 - easeOutCubic(clamp01((sp - 0.35) / 0.65));
        const h1 = Math.round(18 * easeOutExpo(clamp01(sp * 2.2)));
        const h2 = Math.round(12 * easeOutExpo(clamp01(sp * 2.0)));
        const prevAlpha = ctx.globalAlpha;
        ctx.globalAlpha = prevAlpha * spikeFade;
        pxRect(ctx, 65, -h1, 6, h1, pal[0] ?? '#140c0d');
        pxRect(ctx, 66, -h1 + 2, 4, Math.max(1, h1 - 2), pal[2] ?? '#ff384c');
        pxRect(ctx, 67, -h1 + 3, 2, Math.max(1, h1 - 4), pal[4] ?? '#ffffff');
        pxRect(ctx, 54, -h2, 4, h2, pal[1] ?? '#a61726');
        pxRect(ctx, 78, -h2, 4, h2, pal[1] ?? '#a61726');
        ctx.globalAlpha = prevAlpha;
      }

      drawGroundSlamImpact(ctx, inst, 68, 0.19, 54, 3, 18);
      drawVfxParticles(ctx, inst);
    },
  },

  /** 12. Leap Blunt Slam: diving blunt smash into y=0 with shock dome, twin rings, stone slabs & stun sparks */
  move_leap_blunt_slam: {
    duration: 0.58,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ffaa44',
    lightRadius: 98,
    lightIntensity: 1.2,

    init(inst) {
      inst.data.impacted = 0;
    },

    update(inst, dt, rng) {
      if (inst.data.impacted === 0 && inst.t >= 0.18) {
        inst.data.impacted = 1;
        spawnGroundSlamDebris(inst, rng, 56, 11, 9, 3);
        const pal = inst.palette;
        for (let i = 0; i < 8; i++) {
          const a = -Math.PI + (i / 7) * Math.PI;
          const spd = 110 + rng() * 140;
          spawnVfxParticle(inst, {
            x: 56,
            y: -4,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 35,
            life: 0.22 + rng() * 0.14,
            size: 2,
            color: pal[4] ?? '#ffffff',
            glowColor: pal[3],
            gravity: 220,
            drag: 3.5,
            kind: 'spark',
            rot: 0,
            vrot: 0,
          });
        }
      }
      updateVfxParticles(inst, dt, 0);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const alpha = (1 - easeOutCubic(clamp01((p - 0.16) / 0.64))) * 0.35;
      if (alpha <= 0.02) return;
      const lead = easeOutExpo(clamp01(p / 0.32));
      pxSlashArc(ctx, 12, -26, 46, 42, -2.38, -2.38 + 2.86 * lead, 14, inst.palette, alpha);
    },

    drawFront(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const lead = easeOutExpo(clamp01(p / 0.3));
      const tail = easeOutCubic(clamp01((p - 0.14) / 0.56));
      const startA = -2.38 + 2.86 * tail * 0.78;
      const endA = -2.38 + 2.86 * lead;
      const arcAlpha = 1 - easeOutCubic(clamp01((p - 0.24) / 0.5));

      if (endA - startA > 0.08 && arcAlpha > 0.02) {
        pxSlashArc(ctx, 14, -26, 48, 44, startA, endA, 14 * (1 - p * 0.34), pal, arcAlpha);
      }

      // Blunt concussion dome flash at impact
      if (inst.t >= 0.18 && inst.t <= 0.36) {
        const dp = clamp01((inst.t - 0.18) / 0.18);
        const prevAlpha = ctx.globalAlpha;
        ctx.globalAlpha = prevAlpha * (1 - dp) * 0.55;
        pxDisc(ctx, 56, -2, 8 + Math.round(dp * 14), pal[3] ?? '#ff9aa6');
        ctx.globalAlpha = prevAlpha;
      }

      drawGroundSlamImpact(ctx, inst, 56, 0.18, 48, 2, 16);
      drawVfxParticles(ctx, inst);
    },
  },

  /** 13. Thrust: razor-sharp horizontal spear cone + 2 concentric sonic pierce rings + needle sparks */
  move_thrust: {
    duration: 0.36,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#88ddff',
    lightRadius: 84,
    lightIntensity: 1.0,

    init(inst, rng) {
      spawnNeedleThrustParticles(inst, rng, 20, -22, 12, 220, 380);
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawFront(ctx, inst) {
      drawPiercingConeAndRings(ctx, inst, {
        startX: 14,
        y: -22,
        length: 66,
        baseHalfH: 6.5,
        ring1X: 34,
        ring2X: 52,
        ringRy: 19,
        starArm: 13,
      });
      drawVfxParticles(ctx, inst);
    },
  },

  /** 14. Armor-Piercing Thrust: heavy guard-breaker piercing cone + 2 concentric sonic rings + heavy sparks */
  move_armor_piercing_thrust: {
    duration: 0.44,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#ffaa66',
    lightRadius: 94,
    lightIntensity: 1.15,

    init(inst, rng) {
      spawnNeedleThrustParticles(inst, rng, 18, -22, 16, 250, 440);
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawFront(ctx, inst) {
      drawPiercingConeAndRings(ctx, inst, {
        startX: 12,
        y: -22,
        length: 76,
        baseHalfH: 8.5,
        ring1X: 34,
        ring2X: 58,
        ringRy: 24,
        starArm: 16,
      });
      drawVfxParticles(ctx, inst);
    },
  },

  /** 15. Needle Thrust: ultra-fast razor-thin rapier cone + 2 tight sonic rings + rapid needle sparks */
  move_needle_thrust: {
    duration: 0.28,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#e0f2fe',
    lightRadius: 76,
    lightIntensity: 0.95,

    init(inst, rng) {
      spawnNeedleThrustParticles(inst, rng, 18, -22, 10, 280, 460);
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawFront(ctx, inst) {
      drawPiercingConeAndRings(ctx, inst, {
        startX: 16,
        y: -22,
        length: 62,
        baseHalfH: 4,
        ring1X: 36,
        ring2X: 54,
        ringRy: 14,
        starArm: 11,
      });
      drawVfxParticles(ctx, inst);
    },
  },

  /** 16. Counter Piercing Lunge: lunging rapier pierce cone + trailing lunge streaks + 2 sonic rings */
  move_counter_piercing_lunge: {
    duration: 0.42,
    defaultScale: 1,
    defaultPalette: [...DEFAULT_MOVE_PALETTE],
    lightColor: '#fff0aa',
    lightRadius: 96,
    lightIntensity: 1.15,

    init(inst, rng) {
      spawnNeedleThrustParticles(inst, rng, 16, -22, 16, 290, 490);
    },

    update(inst, dt) {
      updateVfxParticles(inst, dt, 2);
    },

    drawBack(ctx, inst) {
      const p = clamp01(inst.t / inst.duration);
      const pal = inst.palette;
      const fade = 1 - easeOutCubic(clamp01((p - 0.1) / 0.72));
      if (fade <= 0.02) return;

      const prevAlpha = ctx.globalAlpha;
      ctx.globalAlpha = prevAlpha * fade * 0.78;
      const drift = p * 22;
      pxRect(ctx, -38 - drift * 0.5, -26, 36, 1, pal[2] ?? '#ff384c');
      pxRect(ctx, -46 - drift * 0.7, -22, 44, 2, pal[3] ?? '#ff9aa6');
      pxRect(ctx, -34 - drift * 0.4, -18, 32, 1, pal[1] ?? '#a61726');
      ctx.globalAlpha = prevAlpha;
    },

    drawFront(ctx, inst) {
      drawPiercingConeAndRings(ctx, inst, {
        startX: 12,
        y: -22,
        length: 84,
        baseHalfH: 5.5,
        ring1X: 38,
        ring2X: 64,
        ringRy: 20,
        starArm: 16,
      });
      drawVfxParticles(ctx, inst);
    },
  },
};

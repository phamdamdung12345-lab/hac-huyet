/**
 * Act 3 Boss, Duelist & Hub NPC 1:1 Native-Pixel Articulated Skeletal Rigs.
 * Strict 1:1 native pixel resolution, +X side-profile silhouette facing,
 * 2-bone IK limbs, grounded feet (botPad = 0), authentic 15th–16th century
 * Đại Việt & Japanese-Vietnamese martial aesthetics, ZERO plain ctx.arc blobs,
 * and ZERO enemy windup telegraph flares.
 */

import {
  HumanoidPalette,
  HumanoidPixelBuffer,
  RigVariant,
  Vec2,
  darkenHex,
  solve2BoneIK,
} from './blasphemousHumanoid';
import { drawGroundedShadow, drawSpectralAura, drawWeaponSmearArc } from '../rigEnhancer';
import type { EnemyEntity, EnemyType } from '../types';

const ACT3_BOSS_TYPES: ReadonlySet<EnemyType> = new Set([
  'doi_truong_hoa_mai',
  'thiet_giap_thu_thanh',
  'le_thanh_ha',
]);

export function hasAct3BossRig(type: EnemyType): boolean {
  return ACT3_BOSS_TYPES.has(type);
}

let sharedBossBuf: HumanoidPixelBuffer | null = null;
function getBossBuf(): HumanoidPixelBuffer {
  if (!sharedBossBuf) {
    sharedBossBuf = new HumanoidPixelBuffer(168, 144, 84, 128);
  }
  sharedBossBuf.clear();
  return sharedBossBuf;
}

let sharedNpcBuf: HumanoidPixelBuffer | null = null;
function getNpcBuf(): HumanoidPixelBuffer {
  if (!sharedNpcBuf) {
    sharedNpcBuf = new HumanoidPixelBuffer(96, 84, 48, 76);
  }
  sharedNpcBuf.clear();
  return sharedNpcBuf;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getCollapseT(e: EnemyEntity): number {
  if (e.state !== 'dying') return 0;
  return clamp(1 - e.stateTimer / 0.85, 0, 1);
}

function getWalkCycle(e: EnemyEntity, time: number, freq: number): number {
  if (e.state === 'dying' || e.state === 'staggered') return 0;
  if (Math.abs(e.vx) < 5) return 0;
  const dir = Math.sign(e.vx) === e.facing ? 1 : -1;
  return Math.sin(time * freq + e.animTime) * dir;
}

function groundLegs(
  backHip: Vec2,
  frontHip: Vec2,
  backFoot: Vec2,
  frontFoot: Vec2,
  thighLen: number,
  shinLen: number,
): {
  shiftY: number;
  backLeg: { mid: Vec2; end: Vec2 };
  frontLeg: { mid: Vec2; end: Vec2 };
} {
  const bLeg = solve2BoneIK(backHip, backFoot, thighLen, shinLen, -1);
  const fLeg = solve2BoneIK(frontHip, frontFoot, thighLen, shinLen, -1);
  const lowest = Math.max(bLeg.end.y, fLeg.end.y);
  const shiftY = -lowest;
  return {
    shiftY,
    backLeg: {
      mid: { x: bLeg.mid.x, y: bLeg.mid.y + shiftY },
      end: { x: bLeg.end.x, y: bLeg.end.y + shiftY },
    },
    frontLeg: {
      mid: { x: fLeg.mid.x, y: fLeg.mid.y + shiftY },
      end: { x: fLeg.end.x, y: fLeg.end.y + shiftY },
    },
  };
}

function draw2BoneArm(
  buf: HumanoidPixelBuffer,
  shoulder: Vec2,
  target: Vec2,
  upperLen: number,
  foreLen: number,
  elbowUp: boolean,
  rRoot: number,
  rMid: number,
  rEnd: number,
  baseHex: string,
  hiHex: string,
  darkHex: string,
  z: number,
): Vec2 {
  const dx = target.x - shoulder.x;
  const bendDir: 1 | -1 = elbowUp ? (dx >= 0 ? -1 : 1) : dx >= 0 ? 1 : -1;
  const { mid, end } = solve2BoneIK(shoulder, target, upperLen, foreLen, bendDir);
  buf.drawTaperedLimb(shoulder.x, shoulder.y, mid.x, mid.y, rRoot, rMid, baseHex, hiHex, darkHex, z);
  buf.drawTaperedLimb(mid.x, mid.y, end.x, end.y, rMid, rEnd, baseHex, hiHex, darkHex, z);
  return end;
}

// ============================================================================
// PALETTES
// ============================================================================

const DUC_TRI_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#7a5844',
  skinBase: '#bd8f73',
  skinHi: '#e3bfa6',
  clothDark: '#26170e',
  clothBase: '#573621',
  clothHi: '#855537',
  armorDark: '#2e2219',
  armorBase: '#4f3a2a',
  armorHi: '#755840',
  armorSpec: '#9c7858',
  trimDark: '#593e18',
  trimBase: '#a87932',
  trimHi: '#dfb05e',
  sashBase: '#7c2d12',
  sashHi: '#c2410c',
  steelDark: '#382e24',
  steelBase: '#786248',
  steelHi: '#b59975',
  eyeColor: '#fde047',
  eyeGlow: '#fef9c3',
};

const HUY_HOANG_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#785745',
  skinBase: '#c29478',
  skinHi: '#e6c4ac',
  clothDark: '#1c211c',
  clothBase: '#313830',
  clothHi: '#4a5447',
  armorDark: '#26211c',
  armorBase: '#3f362d',
  armorHi: '#5c4f41',
  armorSpec: '#85735e',
  trimDark: '#4d3c23',
  trimBase: '#8c6d3f',
  trimHi: '#c9a66b',
  sashBase: '#3b2e24',
  sashHi: '#6b5340',
  steelDark: '#334155',
  steelBase: '#94a3b8',
  steelHi: '#f1f5f9',
  eyeColor: '#a7f3d0',
  eyeGlow: '#ecfdf5',
};

const DOI_TRUONG_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#4d322b',
  skinBase: '#7d5347',
  skinHi: '#ad7868',
  clothDark: '#1a080a',
  clothBase: '#3d1015',
  clothHi: '#6b1c24',
  armorDark: '#141114',
  armorBase: '#361318',
  armorHi: '#6e222b',
  armorSpec: '#b83945',
  trimDark: '#6b4a14',
  trimBase: '#c48d2d',
  trimHi: '#fde047',
  sashBase: '#991b1b',
  sashHi: '#f97316',
  steelDark: '#262b33',
  steelBase: '#576273',
  steelHi: '#cbd5e1',
  eyeColor: '#f97316',
  eyeGlow: '#fef08a',
};

const THIET_GIAP_BOSS_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#2e2422',
  skinBase: '#4f3e3b',
  skinHi: '#755d58',
  clothDark: '#1c070a',
  clothBase: '#471016',
  clothHi: '#781d26',
  armorDark: '#101217',
  armorBase: '#222733',
  armorHi: '#424c61',
  armorSpec: '#7d8ca8',
  trimDark: '#6b4a14',
  trimBase: '#b8862b',
  trimHi: '#f5cf64',
  sashBase: '#7f1d1d',
  sashHi: '#dc2626',
  steelDark: '#29303b',
  steelBase: '#637187',
  steelHi: '#e2e8f0',
  eyeColor: '#ef4444',
  eyeGlow: '#fef08a',
};

const LE_THANH_HA_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#7a584b',
  skinBase: '#c49682',
  skinHi: '#ebd0c0',
  clothDark: '#0f162e',
  clothBase: '#1b2854',
  clothHi: '#2f458a',
  armorDark: '#360711',
  armorBase: '#781227',
  armorHi: '#b81d3d',
  armorSpec: '#f43f5e',
  trimDark: '#6b4d16',
  trimBase: '#c29232',
  trimHi: '#fde047',
  sashBase: '#9f1239',
  sashHi: '#fb7185',
  steelDark: '#3d4757',
  steelBase: '#a3b5cc',
  steelHi: '#ffffff',
  eyeColor: '#fb7185',
  eyeGlow: '#fff1f2',
};

// ============================================================================
// 1. HUB NPCs: CỤ ĐỨC TRÍ & LƯƠNG Y HUY HOÀNG (~34px tall, grounded)
// ============================================================================

export function renderDucTriNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  bottomY: number,
  facing: 1 | -1,
  opts: { time: number },
): void {
  const buf = getNpcBuf();
  const pal = DUC_TRI_PAL;
  const time = opts.time;
  const breath = Math.sin(time * 2.1) * 0.45;

  const backFoot: Vec2 = { x: -2.0, y: 0 };
  const frontFoot: Vec2 = { x: 2.2, y: 0 };
  const rawHipY = -13.6 + breath * 0.25;
  const legs = groundLegs(
    { x: -0.8, y: rawHipY },
    { x: 0.8, y: rawHipY },
    backFoot,
    frontFoot,
    7.4,
    7.4,
  );

  const hip: Vec2 = { x: 0, y: rawHipY + legs.shiftY };
  const chest: Vec2 = { x: 1.5, y: hip.y - 10.2 + breath * 0.35 };
  const head: Vec2 = { x: chest.x + 1.0, y: chest.y - 4.4 + breath * 0.2 };

  // Worn, tattered brown áo dài skirt over legs (sờn rách)
  buf.drawDrapedRobe(
    hip.x - 0.3,
    hip.y - 1.5,
    3.1,
    hip.x - 0.6 + Math.sin(time * 2.5) * 0.4,
    -1.2,
    4.4,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    '#5c432c',
    true,
    9,
  );
  // Subtle patched/frayed cloth tears on worn brown robe
  buf.px(hip.x - 1.2, hip.y + 4.5, pal.clothDark, 10);
  buf.px(hip.x + 1.4, hip.y + 6.5, pal.clothDark, 10);
  buf.px(hip.x - 0.4, hip.y + 8.5, '#785a3d', 10);

  // Legs & dark cloth shoes
  buf.drawTaperedLimb(hip.x - 0.8, hip.y, legs.backLeg.mid.x, legs.backLeg.mid.y, 1.4, 1.1, pal.clothDark, pal.clothBase, pal.outline, 7);
  buf.drawTaperedLimb(legs.backLeg.mid.x, legs.backLeg.mid.y, legs.backLeg.end.x, legs.backLeg.end.y, 1.1, 0.9, '#1c1410', '#33241c', pal.outline, 7);
  buf.drawTaperedLimb(legs.backLeg.end.x, legs.backLeg.end.y - 0.4, legs.backLeg.end.x + 2.0, 0, 0.9, 0.6, '#1c1410', '#33241c', pal.outline, 7);

  buf.drawTaperedLimb(hip.x + 0.8, hip.y, legs.frontLeg.mid.x, legs.frontLeg.mid.y, 1.5, 1.15, pal.clothBase, pal.clothHi, pal.clothDark, 10);
  buf.drawTaperedLimb(legs.frontLeg.mid.x, legs.frontLeg.mid.y, legs.frontLeg.end.x, legs.frontLeg.end.y, 1.15, 0.95, '#241913', '#422e22', pal.outline, 10);
  buf.drawTaperedLimb(legs.frontLeg.end.x, legs.frontLeg.end.y - 0.4, legs.frontLeg.end.x + 2.2, 0, 0.95, 0.65, '#241913', '#422e22', pal.outline, 10);

  // Back arm resting politely behind hip/cane
  draw2BoneArm(
    buf,
    { x: chest.x - 1.4, y: chest.y + 1.0 },
    { x: chest.x + 3.2, y: chest.y + 6.4 },
    4.6,
    4.6,
    false,
    1.35,
    1.15,
    0.9,
    darkenHex(pal.clothBase, 0.78),
    darkenHex(pal.clothHi, 0.78),
    pal.clothDark,
    8,
  );

  // Torso (worn brown áo dài vải nâu sờn rách)
  buf.drawLamellarTorso(hip, chest, 3.0, 3.6, pal, false, 12);

  // Small cracked bronze chime pendant (khánh đồng nhỏ nứt vỡ) hung around neck on chest
  buf.px(chest.x + 0.8, chest.y + 0.4, '#292524', 14);
  buf.px(chest.x + 1.4, chest.y + 1.4, '#292524', 14);
  buf.rect(chest.x + 0.6, chest.y + 2.4, 3.2, 2.2, '#b4822c', 15);
  buf.px(chest.x + 1.2, chest.y + 2.4, '#f5d06e', 16);
  // Crisp dark fracture crack splitting the small bronze chime
  buf.px(chest.x + 2.1, chest.y + 2.5, '#1c1208', 16);
  buf.px(chest.x + 1.8, chest.y + 3.5, '#1c1208', 16);

  // Elder head with neatly tied silver-white hair bun (tóc bạc búi gọn) & flowing white beard
  buf.disc(head.x, head.y, 2.8, pal.skinBase, pal.skinHi, pal.skinDark, 16);
  // Silver-white combed hair cap + neat bun at back (-X) with wooden hairpin
  buf.disc(head.x - 0.5, head.y - 1.3, 2.5, '#cbd5e1', '#f8fafc', '#64748b', 17);
  buf.disc(head.x - 3.0, head.y - 1.8, 1.65, '#cbd5e1', '#ffffff', '#64748b', 17);
  buf.px(head.x - 3.6, head.y - 2.6, '#78350f', 18); // Wooden hairpin
  buf.px(head.x - 2.2, head.y - 1.2, '#78350f', 18);
  // Calm elder eye, white eyebrow & flowing white beard (+X)
  buf.px(head.x + 1.6, head.y - 0.3, '#1e1b18', 18);
  buf.px(head.x + 1.5, head.y - 1.4, '#f1f5f9', 18);
  buf.drawTaperedLimb(head.x + 1.2, head.y + 1.2, head.x + 2.4, head.y + 7.2, 1.6, 0.55, '#cbd5e1', '#f8fafc', '#94a3b8', 18);
  buf.drawTaperedLimb(head.x + 1.8, head.y + 0.8, head.x + 3.4, head.y + 3.2, 0.8, 0.4, '#e2e8f0', '#ffffff', '#94a3b8', 18);

  // Front arm leaning calmly on knotted bamboo cane
  const caneTop: Vec2 = { x: 5.5, y: hip.y - 4.2 };
  const caneHand = draw2BoneArm(
    buf,
    { x: chest.x + 1.2, y: chest.y + 1.2 },
    caneTop,
    4.8,
    4.8,
    false,
    1.5,
    1.25,
    0.95,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    17,
  );
  buf.disc(caneHand.x, caneHand.y, 1.05, pal.skinBase, pal.skinHi, pal.skinDark, 18);

  // Knotted bamboo cane planted firmly onto ground (y = 0)
  buf.drawTaperedLimb(caneHand.x + 0.5, caneHand.y - 1.5, 5.8, 0, 0.9, 0.75, '#8a6b32', '#c7a454', '#4a3616', 19);
  buf.px(caneHand.x + 0.6, caneHand.y - 1.8, '#e5c97b', 20);
  // Bamboo segment nodes
  for (const ny of [-4, -9, -14]) {
    buf.px(5.7, ny, '#4a3616', 20);
  }

  const cx = Math.round(x);
  const gy = Math.round(bottomY);
  drawGroundedShadow(ctx, cx, gy + 1, 9, 2.5, 0.42);
  buf.finalizeAndBlit(ctx, cx, gy, facing, 'normal', 1, 1);
}

export function renderHuyHoangNpc(
  ctx: CanvasRenderingContext2D,
  x: number,
  bottomY: number,
  facing: 1 | -1,
  opts: { time: number },
): void {
  const buf = getNpcBuf();
  const pal = HUY_HOANG_PAL;
  const time = opts.time;
  const breath = Math.sin(time * 2.4 + 1.1) * 0.45;

  const rawHipY = -13.8 + breath * 0.25;
  const legs = groundLegs(
    { x: -0.9, y: rawHipY },
    { x: 0.9, y: rawHipY },
    { x: -2.2, y: 0 },
    { x: 2.2, y: 0 },
    7.5,
    7.5,
  );

  const hip: Vec2 = { x: 0, y: rawHipY + legs.shiftY };
  const chest: Vec2 = { x: 0.6, y: hip.y - 10.2 + breath * 0.35 };
  const head: Vec2 = { x: chest.x + 0.5, y: chest.y - 4.4 + breath * 0.2 };

  // Celadon-jade & indigo áo giao lĩnh lower robe
  buf.drawDrapedRobe(
    hip.x,
    hip.y - 1.2,
    3.1,
    hip.x - 0.5 + Math.sin(time * 2.8) * 0.5,
    -1.2,
    4.4,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    pal.trimBase,
    false,
    9,
  );

  // Legs & boots
  buf.drawTaperedLimb(hip.x - 0.9, hip.y, legs.backLeg.mid.x, legs.backLeg.mid.y, 1.4, 1.1, pal.clothDark, pal.clothBase, pal.outline, 7);
  buf.drawTaperedLimb(legs.backLeg.mid.x, legs.backLeg.mid.y, legs.backLeg.end.x, legs.backLeg.end.y, 1.1, 0.9, '#111827', '#1f2937', pal.outline, 7);
  buf.drawTaperedLimb(legs.backLeg.end.x, legs.backLeg.end.y - 0.4, legs.backLeg.end.x + 2.0, 0, 0.9, 0.6, '#111827', '#1f2937', pal.outline, 7);

  buf.drawTaperedLimb(hip.x + 0.9, hip.y, legs.frontLeg.mid.x, legs.frontLeg.mid.y, 1.5, 1.15, pal.clothBase, pal.clothHi, pal.clothDark, 10);
  buf.drawTaperedLimb(legs.frontLeg.mid.x, legs.frontLeg.mid.y, legs.frontLeg.end.x, legs.frontLeg.end.y, 1.15, 0.95, '#111827', '#334155', pal.outline, 10);
  buf.drawTaperedLimb(legs.frontLeg.end.x, legs.frontLeg.end.y - 0.4, legs.frontLeg.end.x + 2.1, 0, 0.95, 0.65, '#111827', '#334155', pal.outline, 10);

  // Wooden apothecary backpack chest carved with ancient seal script (hòm thuốc gỗ khắc chữ triện cổ) on back (-X)
  const boxX = chest.x - 7.8;
  const boxY = chest.y - 2.6;
  buf.rect(boxX, boxY, 6.2, 10.6, '#422714', 8);
  buf.rect(boxX + 1, boxY + 1, 4.2, 8.6, '#6e4222', 8);
  // Brass corner brackets
  buf.px(boxX, boxY, '#c9a66b', 9);
  buf.px(boxX + 5.2, boxY, '#c9a66b', 9);
  buf.px(boxX, boxY + 9.6, '#c9a66b', 9);
  buf.px(boxX + 5.2, boxY + 9.6, '#c9a66b', 9);
  // Carved ancient seal script (chữ triện cổ) in muted gold ink on wooden box face
  buf.px(boxX + 2.1, boxY + 2.2, '#e2c078', 9);
  buf.px(boxX + 3.1, boxY + 2.2, '#e2c078', 9);
  buf.px(boxX + 2.1, boxY + 3.2, '#e2c078', 9);
  buf.px(boxX + 3.1, boxY + 4.2, '#e2c078', 9);
  buf.px(boxX + 2.1, boxY + 5.2, '#e2c078', 9);
  buf.px(boxX + 3.1, boxY + 6.2, '#e2c078', 9);
  buf.px(boxX + 2.1, boxY + 7.2, '#e2c078', 9);
  buf.px(boxX + 3.1, boxY + 7.2, '#e2c078', 9);

  // Back arm holding bamboo pestle (*chày giã thuốc*)
  const pestleHand = draw2BoneArm(
    buf,
    { x: chest.x - 1.4, y: chest.y + 1.0 },
    { x: chest.x - 3.4, y: chest.y + 5.8 },
    4.5,
    4.5,
    false,
    1.35,
    1.15,
    0.9,
    darkenHex(pal.clothBase, 0.78),
    darkenHex(pal.clothHi, 0.78),
    pal.clothDark,
    8,
  );
  buf.drawTaperedLimb(pestleHand.x, pestleHand.y - 2.0, pestleHand.x + 1.5, pestleHand.y + 4.8, 0.85, 1.05, '#a88446', '#dbb46b', '#5c441e', 9);

  // Torso (muted dark earthy coarse cloth áo vải thô trầm màu + shoulder strap for medicine chest)
  buf.drawLamellarTorso(hip, chest, 3.0, 3.6, pal, false, 12);
  buf.drawTaperedLimb(chest.x - 1.8, chest.y + 0.5, hip.x + 1.2, hip.y - 0.8, 0.75, 0.75, '#4a321d', '#735030', '#24160b', 13);

  // Herb pouch (túi thảo mộc) + silver acupuncture needle roll (kim châm) tucked at hip (+X)
  buf.rect(hip.x + 1.0, hip.y - 0.6, 3.2, 3.4, '#5c4632', 14);
  buf.px(hip.x + 1.6, hip.y - 1.5, '#4ade80', 15); // Peeking herb sprig
  buf.px(hip.x + 2.8, hip.y - 1.8, '#86efac', 15);
  // Leather needle roll with 3 glinting silver acupuncture needles (kim châm)
  buf.rect(hip.x - 1.8, hip.y - 0.4, 2.2, 2.4, '#36261a', 14);
  buf.px(hip.x - 1.4, hip.y - 1.6, '#e2e8f0', 15);
  buf.px(hip.x - 0.6, hip.y - 1.9, '#ffffff', 15);
  buf.px(hip.x + 0.2, hip.y - 1.5, '#cbd5e1', 15);

  // Head + scholar khăn đóng
  buf.drawDaiVietHead(head, 'khan_dong', pal, time, 16);

  // Front arm holding rolled medical scroll tied with crimson cord
  const scrollHand = draw2BoneArm(
    buf,
    { x: chest.x + 1.4, y: chest.y + 1.0 },
    { x: chest.x + 5.2, y: chest.y + 4.6 + breath * 0.25 },
    4.6,
    4.6,
    false,
    1.5,
    1.25,
    0.95,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    17,
  );
  buf.disc(scrollHand.x, scrollHand.y, 1.05, pal.skinBase, pal.skinHi, pal.skinDark, 18);
  // Rolled medical scroll
  buf.drawTaperedLimb(scrollHand.x - 1.2, scrollHand.y + 2.2, scrollHand.x + 2.2, scrollHand.y - 3.8, 1.2, 1.2, '#e8dcc0', '#fef9e7', '#9c8b68', 19);
  buf.px(scrollHand.x + 0.5, scrollHand.y - 0.8, '#dc2626', 20);

  const cx = Math.round(x);
  const gy = Math.round(bottomY);
  drawGroundedShadow(ctx, cx, gy + 1, 9, 2.5, 0.42);
  buf.finalizeAndBlit(ctx, cx, gy, facing, 'normal', 1, 1);
}

// ============================================================================
// 2. MINI-BOSS 1: ĐỘI TRƯỞNG HỎA MAI SA ĐỌA (~52px tall, grounded)
// ============================================================================

function drawTwinBarrelHoaMai(
  buf: HumanoidPixelBuffer,
  backHand: Vec2,
  frontHand: Vec2,
  angle: number,
  pal: HumanoidPalette,
  showSpark: boolean,
  time: number,
  z: number,
): void {
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  const nx = -uy;
  const ny = ux;

  // Ornate gilded wooden buttstock & fore-end
  const buttX = backHand.x - ux * 6.5 - nx * 1.2;
  const buttY = backHand.y - uy * 6.5 - ny * 1.2;
  const foreX = frontHand.x + ux * 2.5;
  const foreY = frontHand.y + uy * 2.5;
  const muzzleX = backHand.x + ux * 22.0;
  const muzzleY = backHand.y + uy * 22.0;

  buf.drawTaperedLimb(buttX, buttY, foreX, foreY, 1.9, 1.3, '#451a14', '#7a2b1e', '#1f0b08', z);

  // Twin stacked steel barrels (upper & lower)
  buf.drawTaperedLimb(backHand.x, backHand.y - 1.4, muzzleX, muzzleY - 1.4, 1.0, 0.9, pal.steelBase, pal.steelHi, pal.steelDark, z + 1);
  buf.drawTaperedLimb(backHand.x + ux * 1.0, backHand.y + 0.2, muzzleX - ux * 1.2, muzzleY + 0.2, 0.95, 0.85, pal.steelDark, pal.steelBase, pal.outline, z + 1);

  // Gilded brass barrel bands
  for (const bandU of [0.28, 0.62, 0.92]) {
    const bx = backHand.x + ux * (22.0 * bandU);
    const by = backHand.y - 0.6 + uy * (22.0 * bandU);
    buf.drawTaperedLimb(bx - nx * 1.6, by - ny * 1.6, bx + nx * 1.6, by + ny * 1.6, 0.9, 0.9, pal.trimBase, pal.trimHi, pal.trimDark, z + 2);
  }

  // Curved Mã Tấu bayonet blade mounted beneath muzzle!
  const bayoBaseX = muzzleX - ux * 6.0 + nx * 1.4;
  const bayoBaseY = muzzleY - uy * 6.0 + ny * 1.4;
  const bayoTipX = muzzleX + ux * 6.5 + nx * 2.4;
  const bayoTipY = muzzleY + uy * 6.5 + ny * 2.4;
  buf.drawTaperedLimb(bayoBaseX, bayoBaseY, bayoTipX, bayoTipY, 1.2, 0.45, pal.steelBase, '#ffffff', pal.steelDark, z + 1);

  // Gilded lockplate + priming pan spark cluster
  const lockX = backHand.x + ux * 3.0;
  const lockY = backHand.y - 1.8 + uy * 3.0;
  buf.rect(lockX - 1, lockY, 4, 2, pal.trimBase, z + 2);
  if (showSpark) {
    const f = Math.floor(time * 28) % 3;
    buf.px(lockX, lockY - 1, '#ffffff', z + 4);
    buf.px(lockX + 1, lockY - 2, '#fef08a', z + 4);
    buf.px(lockX - 1, lockY - 2, '#fbbf24', z + 4);
    buf.px(lockX + (f - 1), lockY - 3, '#f97316', z + 4);
    if (f !== 1) {
      buf.px(lockX + 2, lockY - 2, '#fde047', z + 4);
    }
  }
}

function renderDoiTruongHoaMai(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBossBuf();
  const pal = DOI_TRUONG_PAL;
  const move: string = e.bossMove ?? '';
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 6.2);
  const breath = Math.sin(time * 2.8 + e.animTime) * 0.55;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isP2 = Boolean(e.phase2Triggered);

  let rawHipY = -19.8 + breath * 0.5 + collapse * 11.5;
  let leanX = 1.0 + collapse * 4.5;
  let stride = walk * 6.0;
  let headOffset: Vec2 = { x: 0.8, y: -6.5 };

  let frontHand: Vec2 = { x: 11, y: -27 };
  let backHand: Vec2 = { x: 4, y: -28 };
  let gunAngle = 0.24 + walk * 0.05;
  let bayonetSlashMode = false;
  let bombPitchMode = false;
  let bombHand: Vec2 = { x: -4, y: -44 };

  if (e.state === 'dying') {
    frontHand = { x: 8, y: -9 };
    backHand = { x: -5, y: -12 };
    gunAngle = 1.1;
  } else if (e.state === 'staggered') {
    leanX = -3.4;
    rawHipY = -17.8;
    frontHand = { x: 6, y: -22 };
    backHand = { x: -6, y: -25 };
    gunAngle = 0.65;
  } else if (move === 'dthm_volley') {
    if (isWindup) {
      leanX = 2.0;
      rawHipY = -18.8;
      stride = -2.0;
      backHand = { x: 5.5, y: -32 };
      frontHand = { x: 13.5, y: -32 };
      gunAngle = 0.0;
    } else if (isAttack) {
      // Crisp matchlock volley recoil
      leanX = -1.2;
      backHand = { x: 4.0, y: -32.5 };
      frontHand = { x: 12.0, y: -34.0 };
      gunAngle = -0.16;
    }
  } else if (move === 'dthm_clay_bomb') {
    bombPitchMode = true;
    gunAngle = 0.52;
    if (isWindup) {
      // High overhead pitching arc with lit terracotta clay bomb!
      leanX = -2.6;
      backHand = { x: 6.0, y: -28 };
      frontHand = { x: -4.5, y: -47 };
      bombHand = frontHand;
    } else if (isAttack) {
      leanX = 4.6;
      stride = 6.8;
      backHand = { x: 3.5, y: -29 };
      frontHand = { x: 15.0, y: -32 };
      bombHand = frontHand;
    }
  } else if (move === 'dthm_bayonet_slash') {
    bayonetSlashMode = true;
    if (isWindup) {
      leanX = -2.8;
      rawHipY = -18.5;
      backHand = { x: -4.0, y: -35 };
      frontHand = { x: -1.5, y: -39 };
      gunAngle = -2.15;
    } else if (isAttack) {
      leanX = 6.2;
      rawHipY = -18.2;
      stride = 8.4;
      backHand = { x: 7.5, y: -30 };
      frontHand = { x: 16.5, y: -29 };
      gunAngle = 0.24;
    }
  } else if (isWindup) {
    leanX = -2.0;
    backHand = { x: 5.0, y: -31 };
    frontHand = { x: 12.5, y: -31 };
    gunAngle = -0.05;
  } else if (isAttack) {
    leanX = 4.0;
    frontHand = { x: 15.0, y: -30 };
    gunAngle = 0.12;
  }

  const backFootTarget: Vec2 = { x: -4.2 - stride * 0.72, y: 0 };
  const frontFootTarget: Vec2 = { x: 4.8 + stride * 0.72, y: 0 };
  const legs = e.state === 'dying'
    ? {
        shiftY: 0,
        backLeg: solve2BoneIK({ x: leanX * 0.2 - 1.2, y: rawHipY }, backFootTarget, 10.5, 10.5, -1),
        frontLeg: solve2BoneIK({ x: leanX * 0.2 + 1.2, y: rawHipY }, frontFootTarget, 10.5, 10.5, -1),
      }
    : groundLegs(
        { x: leanX * 0.2 - 1.2, y: rawHipY },
        { x: leanX * 0.2 + 1.2, y: rawHipY },
        backFootTarget,
        frontFootTarget,
        10.5,
        10.5,
      );

  const hip: Vec2 = { x: leanX * 0.2, y: rawHipY + legs.shiftY };
  const chest: Vec2 = { x: leanX, y: hip.y - 14.5 };
  const head: Vec2 = { x: chest.x + headOffset.x, y: chest.y + headOffset.y };

  // Flowing scorched crimson commander cloak behind shoulders (z = 5)
  const capeSway = Math.sin(time * 5.2) * 2.2;
  buf.drawDrapedRobe(
    chest.x - 2.2,
    chest.y - 1,
    2.6,
    hip.x - 7.5 + capeSway,
    Math.min(-1.5, hip.y + 15),
    5.2,
    pal.clothDark,
    pal.clothBase,
    pal.outline,
    pal.trimBase,
    true,
    5,
  );

  // Back leg & boot (z = 7)
  const backArmBase = darkenHex(pal.armorBase, 0.74);
  const backArmHi = darkenHex(pal.armorHi, 0.74);
  const backArmDark = darkenHex(pal.armorDark, 0.76);
  buf.drawTaperedLimb(hip.x - 1.2, hip.y, legs.backLeg.mid.x, legs.backLeg.mid.y, 2.3, 1.8, backArmBase, backArmHi, backArmDark, 7);
  buf.drawTaperedLimb(legs.backLeg.mid.x, legs.backLeg.mid.y, legs.backLeg.end.x, legs.backLeg.end.y, 1.8, 1.4, backArmBase, backArmHi, backArmDark, 7);
  buf.drawTaperedLimb(legs.backLeg.end.x - 1, legs.backLeg.end.y, legs.backLeg.end.x + 3.0, legs.backLeg.end.y + 0.4, 1.4, 1.0, backArmDark, backArmBase, pal.outline, 7);

  // Back arm (z = 8)
  const bHand = draw2BoneArm(
    buf,
    { x: chest.x - 2.0, y: chest.y + 0.5 },
    backHand,
    8.2,
    8.2,
    false,
    1.85,
    1.55,
    1.3,
    backArmBase,
    backArmHi,
    backArmDark,
    8,
  );

  // Crimson war-skirt over hip (z = 10)
  buf.drawDrapedRobe(
    hip.x,
    hip.y - 1,
    4.2,
    hip.x,
    Math.min(-1.5, hip.y + 10.5),
    6.4,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    pal.trimBase,
    true,
    10,
  );

  // Front leg & gilded greave boot (z = 11)
  buf.drawTaperedLimb(hip.x + 1.2, hip.y, legs.frontLeg.mid.x, legs.frontLeg.mid.y, 2.45, 1.9, pal.armorBase, pal.armorHi, pal.armorDark, 11);
  buf.drawTaperedLimb(legs.frontLeg.mid.x, legs.frontLeg.mid.y, legs.frontLeg.end.x, legs.frontLeg.end.y, 1.9, 1.45, pal.armorBase, pal.armorHi, pal.armorDark, 11);
  buf.drawTaperedLimb(legs.frontLeg.end.x - 1, legs.frontLeg.end.y, legs.frontLeg.end.x + 3.2, legs.frontLeg.end.y + 0.4, 1.45, 1.05, pal.armorDark, pal.armorHi, pal.outline, 11);

  // Lacquered crimson-black lamellar cuirass (z = 13)
  buf.drawLamellarTorso(hip, chest, 4.0, 5.2, pal, true, 13);

  // Diagonal chest bandolier slung with 3 terracotta clay bombs! (z = 14..15)
  buf.drawTaperedLimb(chest.x - 3.6, chest.y + 0.5, hip.x + 3.2, hip.y - 1.5, 1.0, 0.85, '#291a12', '#523424', pal.outline, 14);
  for (let b = 0; b < 3; b++) {
    const u = 0.2 + b * 0.3;
    const bx = lerp(chest.x - 3.2, hip.x + 2.8, u);
    const by = lerp(chest.y + 1.2, hip.y - 1.8, u);
    buf.disc(bx, by, 1.55, '#9a3412', '#ea580c', '#431407', 15);
    buf.px(bx, by - 1.5, '#fde047', 15);
  }

  // Head + Tall Plumed Iron Mũ Trụ (z = 16..18)
  buf.drawDaiVietHead(head, 'mu_tru', pal, time, 16);
  // Tall gilded spire & sweeping crimson-gold horsehair plume!
  const plumeWave = Math.sin(time * 6.5) * 1.5;
  buf.drawTaperedLimb(head.x, head.y - 5.0, head.x, head.y - 9.5, 1.0, 0.5, pal.trimBase, pal.trimHi, pal.trimDark, 18);
  buf.drawTaperedLimb(head.x, head.y - 9.2, head.x - 7.5, head.y - 6.0 + plumeWave, 2.0, 0.8, pal.sashBase, pal.sashHi, pal.clothDark, 17);
  buf.drawTaperedLimb(head.x - 5.0, head.y - 7.0 + plumeWave * 0.5, head.x - 10.0, head.y - 2.0 + plumeWave, 1.3, 0.5, pal.trimBase, pal.trimHi, pal.sashBase, 17);

  // Front shoulder pauldron & arm (z = 18)
  const fShoulder: Vec2 = { x: chest.x + 1.8, y: chest.y + 0.5 };
  buf.disc(fShoulder.x + 0.5, fShoulder.y, 2.6, pal.armorBase, pal.armorSpec, pal.armorDark, 18);
  const fHand = draw2BoneArm(
    buf,
    fShoulder,
    frontHand,
    8.4,
    8.4,
    bayonetSlashMode && isWindup,
    2.0,
    1.7,
    1.4,
    pal.armorBase,
    pal.armorHi,
    pal.armorDark,
    18,
  );

  // Weapon: Twin-barrel Súng Hỏa Mai + Mã Tấu bayonet (or overhead lit clay bomb when pitching!)
  const showSpark =
    e.state !== 'dying' &&
    ((e.flintSparkTimer ?? 0) > 0 || (move === 'dthm_volley' && isWindup));
  if (bombPitchMode) {
    drawTwinBarrelHoaMai(buf, bHand, { x: bHand.x + 5, y: bHand.y + 3 }, gunAngle, pal, false, time, 19);
    if (isWindup) {
      // Lit terracotta clay bomb held overhead
      buf.disc(bombHand.x, bombHand.y - 1.5, 2.8, '#9a3412', '#fb923c', '#431407', 20);
      buf.px(bombHand.x, bombHand.y - 4.5, '#ffffff', 21);
      buf.px(bombHand.x + 1, bombHand.y - 5.2, '#fde047', 21);
    }
  } else {
    drawTwinBarrelHoaMai(buf, bHand, fHand, gunAngle, pal, showSpark, time, 19);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 16, 4, 0.58);
    if (isP2) {
      drawSpectralAura(ctx, cx, bottomY - 26, time, {
        radiusX: 28,
        radiusY: 26,
        primaryColor: '#991b1b',
        secondaryColor: '#f97316',
        coreColor: '#fef08a',
        particleStyle: 'embers',
        particleCount: 6,
        phase2: true,
      });
    }
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);

  if (variant === 'normal' && isAttack && bayonetSlashMode) {
    drawWeaponSmearArc(ctx, cx + e.facing * 8, bottomY - 26, e.facing, {
      radiusX: 38,
      radiusY: 22,
      startAngle: -1.6,
      endAngle: 0.65,
      rimColor: '#240709',
      trailColor: '#b91c1c',
      glowColor: '#fb923c',
      coreColor: '#fef08a',
      emberColor: '#fde047',
      thickness: 8,
      time,
    });
  }

  return { topY: Math.round(bottomY + head.y - 12) };
}

// ============================================================================
// 3. MINI-BOSS 2: THIẾT GIÁP THỦ THÀNH (~60px tall, grounded)
// ============================================================================

function drawToweringBronzeShield(
  buf: HumanoidPixelBuffer,
  hand: Vec2,
  pal: HumanoidPalette,
  crouched: boolean,
  z: number,
): void {
  const sx = hand.x + (crouched ? 3.5 : 2.5);
  const sy = hand.y + (crouched ? 1.5 : 0);
  // Towering embossed bronze war-shield (*khiên đồng*) ~22px tall x 11px wide in side-profile
  const halfH = 11;
  for (let dy = -halfH; dy <= halfH; dy++) {
    const u = Math.abs(dy) / halfH;
    const hw = Math.max(2, Math.round(5.6 * (1 - u * u * 0.45)));
    for (let dx = -hw; dx <= hw; dx++) {
      let col = pal.trimDark;
      if (Math.abs(dx) === hw || Math.abs(dy) >= halfH - 1) {
        col = pal.armorDark;
      } else if (dx > 0) {
        col = Math.abs(dy) < 5 && dx > 1 ? pal.trimHi : pal.trimBase;
      }
      buf.px(sx + dx, sy + dy, col, z);
    }
  }
  // Raised concentric bronze boss & battle studs
  buf.disc(sx + 1.5, sy, 3.2, pal.trimBase, pal.trimHi, pal.trimDark, z + 1);
  buf.px(sx + 2.5, sy, '#fef08a', z + 2);
  buf.px(sx + 1, sy - 7, pal.trimHi, z + 1);
  buf.px(sx + 1, sy + 7, pal.trimHi, z + 1);
}

function renderThietGiapThuThanh(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBossBuf();
  const pal = THIET_GIAP_BOSS_PAL;
  const move: string = e.bossMove ?? '';
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 5.2);
  const breath = Math.sin(time * 2.3 + e.animTime) * 0.55;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isP2 = Boolean(e.phase2Triggered);

  const isShieldCharge =
    move === 'tgtt_shield_charge' || e.state === 'guard' || Boolean(e.shieldBlockActive);

  let rawHipY = -23.0 + breath * 0.5 + collapse * 13.5;
  let leanX = 1.2 + collapse * 5.0;
  let stride = walk * 6.5;
  let headOffset: Vec2 = { x: 1.0, y: -8.2 };

  let frontHand: Vec2 = { x: 10, y: -35 };
  let backHand: Vec2 = { x: 11, y: -36 };
  let halberdAngle = -0.82 + walk * 0.08;
  let halberdSweep = false;

  if (e.state === 'dying') {
    frontHand = { x: 10, y: -12 };
    backHand = { x: -4, y: -14 };
    halberdAngle = 1.3;
  } else if (e.state === 'staggered') {
    leanX = -3.8;
    rawHipY = -21.0;
    frontHand = { x: 4, y: -27 };
    backHand = { x: -7, y: -30 };
    halberdAngle = 0.85;
  } else if (isShieldCharge) {
    // Shield lowered forward bulldozing charge behind towering bronze war-shield!
    leanX = isAttack ? 5.8 : 3.2;
    rawHipY = -20.2;
    stride = isAttack ? 8.2 : 4.2;
    backHand = { x: isAttack ? 17.0 : 14.0, y: -32 };
    frontHand = { x: -2.0, y: -38 };
    halberdAngle = isAttack ? -0.15 : -1.35;
  } else if (move === 'tgtt_halberd_sweep') {
    halberdSweep = true;
    if (isWindup) {
      leanX = -3.4;
      frontHand = { x: -6.0, y: -36 };
      backHand = { x: 9.0, y: -35 };
      halberdAngle = -2.28;
    } else if (isAttack) {
      leanX = 5.4;
      stride = 7.8;
      frontHand = { x: 17.5, y: -33 };
      backHand = { x: 10.5, y: -34 };
      halberdAngle = 0.28;
    }
  } else if (move === 'tgtt_iron_slam') {
    if (isWindup) {
      // Two-handed overhead halberd slam windup
      leanX = -2.6;
      rawHipY = -23.8;
      frontHand = { x: 3.0, y: -57 };
      backHand = { x: -2.0, y: -53 };
      halberdAngle = -1.98;
    } else if (isAttack) {
      leanX = 5.6;
      rawHipY = -20.0;
      stride = 7.5;
      frontHand = { x: 16.5, y: -21 };
      backHand = { x: 11.5, y: -24 };
      halberdAngle = 0.72;
    }
  } else if (isWindup) {
    leanX = -2.6;
    frontHand = { x: -4.0, y: -48 };
    halberdAngle = -1.95;
  } else if (isAttack) {
    leanX = 4.8;
    frontHand = { x: 16.0, y: -32 };
    halberdAngle = 0.32;
  }

  const backFootTarget: Vec2 = { x: -5.0 - stride * 0.72, y: 0 };
  const frontFootTarget: Vec2 = { x: 5.5 + stride * 0.72, y: 0 };
  const legs = e.state === 'dying'
    ? {
        shiftY: 0,
        backLeg: solve2BoneIK({ x: leanX * 0.25 - 1.5, y: rawHipY }, backFootTarget, 12.2, 12.2, -1),
        frontLeg: solve2BoneIK({ x: leanX * 0.25 + 1.5, y: rawHipY }, frontFootTarget, 12.2, 12.2, -1),
      }
    : groundLegs(
        { x: leanX * 0.25 - 1.5, y: rawHipY },
        { x: leanX * 0.25 + 1.5, y: rawHipY },
        backFootTarget,
        frontFootTarget,
        12.2,
        12.2,
      );

  const hip: Vec2 = { x: leanX * 0.25, y: rawHipY + legs.shiftY };
  const chest: Vec2 = { x: leanX, y: hip.y - 17.5 };
  const head: Vec2 = { x: chest.x + headOffset.x, y: chest.y + headOffset.y };

  // Heavy tattered citadel cape (z = 5)
  buf.drawDrapedRobe(
    chest.x - 2.5,
    chest.y - 1,
    3.0,
    hip.x - 8.5 + Math.sin(time * 4.5) * 2.0,
    Math.min(-1.5, hip.y + 18),
    6.0,
    pal.clothDark,
    pal.clothBase,
    pal.outline,
    pal.trimBase,
    true,
    5,
  );

  // Back leg (z = 7)
  const bBase = darkenHex(pal.armorBase, 0.74);
  const bHi = darkenHex(pal.armorHi, 0.74);
  const bDark = darkenHex(pal.armorDark, 0.76);
  buf.drawTaperedLimb(hip.x - 1.5, hip.y, legs.backLeg.mid.x, legs.backLeg.mid.y, 2.9, 2.3, bBase, bHi, bDark, 7);
  buf.drawTaperedLimb(legs.backLeg.mid.x, legs.backLeg.mid.y, legs.backLeg.end.x, legs.backLeg.end.y, 2.3, 1.8, bBase, bHi, bDark, 7);
  buf.drawTaperedLimb(legs.backLeg.end.x - 1, legs.backLeg.end.y, legs.backLeg.end.x + 3.4, legs.backLeg.end.y + 0.5, 1.8, 1.2, bDark, bBase, pal.outline, 7);

  // Back arm + towering embossed bronze war-shield (z = 8, shield at z = 21 unless overhead slam)
  const bHand = draw2BoneArm(
    buf,
    { x: chest.x - 2.2, y: chest.y + 0.5 },
    backHand,
    9.2,
    9.2,
    false,
    2.2,
    1.85,
    1.55,
    bBase,
    bHi,
    bDark,
    8,
  );

  // Armored tassets & crimson war-skirt (z = 10)
  buf.drawDrapedRobe(
    hip.x,
    hip.y - 1,
    4.8,
    hip.x,
    Math.min(-1.5, hip.y + 11.5),
    7.2,
    pal.clothDark,
    pal.clothBase,
    pal.outline,
    pal.trimBase,
    true,
    10,
  );

  // Front leg (z = 11)
  buf.drawTaperedLimb(hip.x + 1.5, hip.y, legs.frontLeg.mid.x, legs.frontLeg.mid.y, 3.0, 2.4, pal.armorBase, pal.armorHi, pal.armorDark, 11);
  buf.drawTaperedLimb(legs.frontLeg.mid.x, legs.frontLeg.mid.y, legs.frontLeg.end.x, legs.frontLeg.end.y, 2.4, 1.9, pal.armorBase, pal.armorHi, pal.armorDark, 11);
  buf.drawTaperedLimb(legs.frontLeg.end.x - 1, legs.frontLeg.end.y, legs.frontLeg.end.x + 3.6, legs.frontLeg.end.y + 0.5, 1.9, 1.3, pal.armorDark, pal.armorBase, pal.outline, 11);

  // Colossal black-iron lamellar cuirass & heavy pauldrons (z = 13..18)
  buf.drawLamellarTorso(hip, chest, 4.9, 6.2, pal, true, 13);
  buf.disc(chest.x - 3.2, chest.y + 0.5, 3.0, bBase, bHi, bDark, 9);

  // Head + Horned Iron Mũ Trụ with weathered red horsehair plume (z = 16..18)
  buf.drawDaiVietHead(head, 'mu_sung', pal, time, 16);
  // Weathered red horsehair plume trailing from horn-helm crest
  const plumeWave = Math.sin(time * 5.8) * 1.6;
  buf.drawTaperedLimb(head.x - 0.5, head.y - 5.5, head.x - 8.5, head.y - 3.5 + plumeWave, 2.2, 0.8, pal.sashBase, pal.sashHi, pal.clothDark, 17);
  buf.drawTaperedLimb(head.x - 5.5, head.y - 4.5 + plumeWave * 0.5, head.x - 11.5, head.y + 0.5 + plumeWave, 1.4, 0.5, '#591414', pal.sashBase, pal.outline, 17);

  // Front pauldron + arm + Giant Đại Kích Halberd (z = 18..19)
  const fShoulder: Vec2 = { x: chest.x + 2.2, y: chest.y + 0.5 };
  buf.disc(fShoulder.x + 0.6, fShoulder.y, 3.4, pal.armorBase, pal.armorSpec, pal.armorDark, 18);
  const fHand = draw2BoneArm(
    buf,
    fShoulder,
    frontHand,
    9.4,
    9.4,
    move === 'tgtt_iron_slam' && isWindup,
    2.3,
    1.95,
    1.65,
    pal.armorBase,
    pal.armorHi,
    pal.armorDark,
    18,
  );
  buf.drawArticulatedWeapon(fHand, halberdAngle, 'hoa_kich', pal, 1.42, 19);

  // Towering embossed bronze war-shield (*khiên đồng*) on leading arm
  if (e.state !== 'dying') {
    drawToweringBronzeShield(buf, bHand, pal, isShieldCharge, move === 'tgtt_iron_slam' ? 9 : 21);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 21, 5, 0.64);
    if (isP2) {
      drawSpectralAura(ctx, cx, bottomY - 30, time, {
        radiusX: 34,
        radiusY: 32,
        primaryColor: '#7f1d1d',
        secondaryColor: '#f59e0b',
        coreColor: '#fef08a',
        particleStyle: 'embers',
        particleCount: 7,
        phase2: true,
      });
    }
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);

  if (variant === 'normal' && isAttack && (halberdSweep || move === 'tgtt_iron_slam')) {
    drawWeaponSmearArc(ctx, cx + e.facing * 9, bottomY - 30, e.facing, {
      radiusX: move === 'tgtt_iron_slam' ? 44 : 48,
      radiusY: move === 'tgtt_iron_slam' ? 38 : 18,
      startAngle: move === 'tgtt_iron_slam' ? -1.9 : -1.55,
      endAngle: 0.6,
      rimColor: '#0c0b10',
      trailColor: '#475569',
      glowColor: '#f5cf64',
      coreColor: '#fef9c3',
      emberColor: '#f59e0b',
      thickness: 10,
      time,
    });
  }

  return { topY: Math.round(bottomY + head.y - 13) };
}

// ============================================================================
// 4. DUELIST ENCOUNTER: NỮ SAMURAI LÊ THANH HÀ (~35px tall, grounded)
//    Authentic Japanese-Vietnamese Fusion:
//    Crimson-lacquered dō-maru & kusazuri over deep-indigo áo giao lĩnh,
//    high-tied raven ponytail with bone hairpin, Katana + Đoản Đao Lạc Việt.
// ============================================================================

function drawCurvedKatana(
  buf: HumanoidPixelBuffer,
  hand: Vec2,
  angle: number,
  pal: HumanoidPalette,
  bladeLen: number,
  isKatana: boolean,
  z: number,
): void {
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  const nx = -uy;
  const ny = ux;

  // Wrapped hilt (tsuka)
  const hiltBackX = hand.x - ux * (isKatana ? 4.2 : 2.8);
  const hiltBackY = hand.y - uy * (isKatana ? 4.2 : 2.8);
  const guardX = hand.x + ux * 1.8;
  const guardY = hand.y + uy * 1.8;
  buf.drawTaperedLimb(hiltBackX, hiltBackY, guardX, guardY, 0.85, 0.85, '#3b0712', '#881337', '#140307', z);

  // Gold tsuba / bronze guard
  buf.drawTaperedLimb(
    guardX - nx * (isKatana ? 2.1 : 1.6),
    guardY - ny * (isKatana ? 2.1 : 1.6),
    guardX + nx * (isKatana ? 2.1 : 1.6),
    guardY + ny * (isKatana ? 2.1 : 1.6),
    0.85,
    0.85,
    pal.trimBase,
    pal.trimHi,
    pal.trimDark,
    z + 1,
  );

  // Curved gleaming blade (slight dorsal sori curve)
  const midX = guardX + ux * (bladeLen * 0.55) - nx * 0.7;
  const midY = guardY + uy * (bladeLen * 0.55) - ny * 0.7;
  const tipX = guardX + ux * bladeLen - nx * (isKatana ? 2.0 : 1.4);
  const tipY = guardY + uy * bladeLen - ny * (isKatana ? 2.0 : 1.4);
  buf.drawTaperedLimb(guardX, guardY, midX, midY, 1.05, 0.85, pal.steelBase, pal.steelHi, pal.steelDark, z);
  buf.drawTaperedLimb(midX, midY, tipX, tipY, 0.85, 0.4, pal.steelHi, '#ffffff', pal.steelDark, z);
}

function renderLeThanhHa(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getNpcBuf();
  const pal = LE_THANH_HA_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 8.2);
  const breath = Math.sin(time * 2.8 + e.animTime) * 0.45;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';

  const isPeacefulStance =
    Boolean(e.duelYielded) || (!e.duelSparring && e.state === 'idle');

  let rawHipY = -14.8 + breath * 0.3 + collapse * 7.8;
  let leanX = 0.6 + collapse * 2.5;
  let stride = walk * 4.5;
  let footLift = 0;
  let headOffset: Vec2 = { x: 0.5, y: -4.6 };

  let frontHand: Vec2 = { x: 6.2, y: -19.5 };
  let backHand: Vec2 = { x: -3.5, y: -18.5 };
  let katanaAngle = -0.52 + walk * 0.1;
  let doanDaoAngle = 0.45 - walk * 0.1;
  let weaponsSheathed = false;

  if (e.state === 'dying') {
    weaponsSheathed = true;
    rawHipY = -7.5;
    leanX = 2.0;
    headOffset = { x: 2.2, y: -4.0 };
    frontHand = { x: 5.0, y: -11.0 };
    backHand = { x: 2.0, y: -11.5 };
  } else if (isPeacefulStance) {
    // Calm upright sheathed-hilt warrior posture with slight respectful nod
    weaponsSheathed = true;
    rawHipY = -15.0 + breath * 0.25;
    leanX = 0.4;
    headOffset = { x: 1.0, y: -4.3 + breath * 0.15 };
    frontHand = { x: 3.0, y: -16.5 };
    backHand = { x: -1.8, y: -15.8 };
  } else if (e.state === 'staggered') {
    leanX = -2.4;
    rawHipY = -13.2;
    frontHand = { x: 3.5, y: -16.5 };
    backHand = { x: -5.5, y: -18.5 };
    katanaAngle = 0.85;
    doanDaoAngle = 1.1;
  } else if (move === 'lth_iaijutsu_dash') {
    if (isWindup) {
      // Deep low iaido lunge crouch, katana gripped tight at left hip
      rawHipY = -11.2;
      leanX = 3.2;
      stride = 3.8;
      headOffset = { x: 1.5, y: -4.2 };
      frontHand = { x: 0.5, y: -14.5 };
      backHand = { x: -3.0, y: -14.0 };
      katanaAngle = 2.75;
      doanDaoAngle = 2.55;
    } else if (isAttack) {
      // Blinding horizontal flash lunge +X
      rawHipY = -13.5;
      leanX = 4.8;
      stride = 6.2;
      frontHand = { x: 9.8, y: -21.5 };
      backHand = { x: -5.5, y: -20.5 };
      katanaAngle = 0.04;
      doanDaoAngle = 2.72;
    }
  } else if (move === 'lth_blossom_cross') {
    if (isWindup) {
      rawHipY = -12.2;
      leanX = -1.6;
      frontHand = { x: -2.5, y: -17.0 };
      backHand = { x: -4.0, y: -18.5 };
      katanaAngle = 1.25;
      doanDaoAngle = 1.45;
    } else if (isAttack) {
      // Soaring rising dual X-cross blade sweep
      rawHipY = -16.2;
      footLift = -2.2;
      leanX = 3.0;
      frontHand = { x: 8.8, y: -30.5 };
      backHand = { x: 6.5, y: -28.0 };
      katanaAngle = -0.92;
      doanDaoAngle = -0.45;
    }
  } else if (move === 'lth_dual_flash' || isWindup || isAttack) {
    const alt = combo % 2 === 1;
    if (isWindup) {
      leanX = -1.8;
      frontHand = alt ? { x: -2.0, y: -18.0 } : { x: -2.5, y: -29.5 };
      backHand = alt ? { x: -3.0, y: -28.5 } : { x: 4.5, y: -20.0 };
      katanaAngle = alt ? 1.05 : -2.1;
      doanDaoAngle = alt ? -1.95 : 0.75;
    } else if (isAttack) {
      leanX = 4.0;
      stride = 5.5;
      frontHand = alt ? { x: 8.8, y: -27.5 } : { x: 9.5, y: -20.5 };
      backHand = alt ? { x: 6.8, y: -21.0 } : { x: 7.5, y: -26.5 };
      katanaAngle = alt ? -0.78 : 0.35;
      doanDaoAngle = alt ? 0.38 : -0.68;
    }
  }

  const backFootTarget: Vec2 = { x: -2.8 - stride * 0.75, y: footLift };
  const frontFootTarget: Vec2 = { x: 3.2 + stride * 0.75, y: footLift * 0.6 };
  const legs = e.state === 'dying'
    ? {
        shiftY: 0,
        backLeg: solve2BoneIK({ x: leanX * 0.25 - 0.9, y: rawHipY }, backFootTarget, 7.8, 7.8, -1),
        frontLeg: solve2BoneIK({ x: leanX * 0.25 + 0.9, y: rawHipY }, frontFootTarget, 7.8, 7.8, -1),
      }
    : groundLegs(
        { x: leanX * 0.25 - 0.9, y: rawHipY },
        { x: leanX * 0.25 + 0.9, y: rawHipY },
        backFootTarget,
        frontFootTarget,
        7.8,
        7.8,
      );

  const hip: Vec2 = { x: leanX * 0.25, y: rawHipY + legs.shiftY };
  const chest: Vec2 = { x: leanX, y: hip.y - 10.4 };
  const head: Vec2 = { x: chest.x + headOffset.x, y: chest.y + headOffset.y };

  // Flowing deep-indigo áo giao lĩnh lower robe + crimson silk waist sash trails (z = 5..10)
  const ribbonSway = Math.sin(time * 5.4) * 1.4;
  buf.drawTaperedLimb(hip.x - 1.5, hip.y - 1.0, hip.x - 6.5, hip.y + 5.5 + ribbonSway, 1.1, 0.5, pal.sashBase, pal.sashHi, pal.clothDark, 6);

  // Back leg (deep-indigo hakama/trousers + shin wraps, z = 7)
  const bCloth = darkenHex(pal.clothBase, 0.76);
  const bClothHi = darkenHex(pal.clothHi, 0.76);
  buf.drawTaperedLimb(hip.x - 0.9, hip.y, legs.backLeg.mid.x, legs.backLeg.mid.y, 1.65, 1.35, bCloth, bClothHi, pal.clothDark, 7);
  buf.drawTaperedLimb(legs.backLeg.mid.x, legs.backLeg.mid.y, legs.backLeg.end.x, legs.backLeg.end.y, 1.2, 0.95, '#1c1917', '#44403c', pal.outline, 7);
  buf.drawTaperedLimb(legs.backLeg.end.x, legs.backLeg.end.y - 0.4, legs.backLeg.end.x + 2.0, legs.backLeg.end.y, 0.95, 0.65, '#1c1917', '#44403c', pal.outline, 7);

  // Back arm (deep-indigo flowing sleeve) + offhand Đoản Đao Lạc Việt (z = 8..9)
  const bHand = draw2BoneArm(
    buf,
    { x: chest.x - 1.5, y: chest.y + 0.8 },
    backHand,
    5.0,
    5.0,
    false,
    1.55,
    1.3,
    0.95,
    bCloth,
    bClothHi,
    pal.clothDark,
    8,
  );
  if (!weaponsSheathed) {
    drawCurvedKatana(buf, bHand, doanDaoAngle, pal, 10.5, false, 9);
  }

  // Flowing indigo skirt + crimson-lacquered samurai kusazuri tassets over hip (z = 10..11)
  buf.drawDrapedRobe(
    hip.x,
    hip.y - 1.0,
    3.2,
    hip.x - 0.6,
    Math.min(-1.0, hip.y + 8.5),
    4.8,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    pal.sashHi,
    false,
    10,
  );
  // Crimson-lacquered kusazuri tasset plates
  buf.rect(hip.x - 2.5, hip.y - 0.5, 2.5, 4.2, pal.armorBase, 11);
  buf.rect(hip.x + 0.5, hip.y - 0.5, 2.8, 4.2, pal.armorHi, 11);
  buf.px(hip.x + 1.5, hip.y + 2.5, pal.trimHi, 11);

  // Crimson-black lacquered katana & đoản đao scabbards slung at hip (z = 11)
  const scabTipX = hip.x - 10.5;
  const scabTipY = hip.y + 4.8;
  buf.drawTaperedLimb(hip.x - 0.5, hip.y - 0.5, scabTipX, scabTipY, 1.0, 0.65, '#3b0712', '#881337', pal.outline, 11);
  buf.px(scabTipX, scabTipY, pal.trimBase, 11);
  if (weaponsSheathed) {
    // Hilt protruding forward from scabbard in peaceful/yielded stance!
    buf.drawTaperedLimb(hip.x - 0.5, hip.y - 0.5, hip.x + 3.8, hip.y - 2.6, 0.9, 0.85, '#3b0712', pal.trimHi, pal.outline, 12);
    buf.px(hip.x + 0.5, hip.y - 1.0, pal.trimHi, 12);
  }

  // Front leg (z = 12)
  buf.drawTaperedLimb(hip.x + 0.9, hip.y, legs.frontLeg.mid.x, legs.frontLeg.mid.y, 1.7, 1.4, pal.clothBase, pal.clothHi, pal.clothDark, 12);
  buf.drawTaperedLimb(legs.frontLeg.mid.x, legs.frontLeg.mid.y, legs.frontLeg.end.x, legs.frontLeg.end.y, 1.25, 1.0, '#1c1917', '#57534e', pal.outline, 12);
  buf.drawTaperedLimb(legs.frontLeg.end.x, legs.frontLeg.end.y - 0.4, legs.frontLeg.end.x + 2.2, legs.frontLeg.end.y, 1.0, 0.7, '#1c1917', '#57534e', pal.outline, 12);

  // Torso: deep-indigo áo giao lĩnh under-collar + crimson-lacquered dō-maru chest cuirass (z = 13..14)
  buf.drawLamellarTorso(hip, chest, 3.0, 3.8, pal, true, 13);
  // Crossed deep-indigo áo giao lĩnh collar lapels peaking cleanly above crimson dō-maru!
  buf.drawTaperedLimb(chest.x - 1.8, chest.y - 1.5, chest.x + 1.2, chest.y + 1.8, 1.2, 0.9, pal.clothBase, pal.clothHi, pal.clothDark, 14);
  buf.px(chest.x + 1.0, chest.y + 0.5, '#e2e8f0', 14);
  // Gold dō-maru chest lacing & crimson silk waist sash
  buf.px(chest.x + 1.2, chest.y + 3.0, pal.trimHi, 14);
  buf.px(chest.x + 0.8, chest.y + 5.0, pal.trimBase, 14);

  // Head + High-tied raven ponytail with ivory bone hairpin (z = 16..18)
  buf.disc(head.x, head.y, 2.8, pal.skinBase, pal.skinHi, pal.skinDark, 16);
  buf.rect(head.x + 1, head.y, 2, 2, pal.skinBase, 16);
  buf.px(head.x + 2, head.y - 1, pal.eyeGlow, 17);
  // Raven hair crown & high ponytail trailing -X
  buf.disc(head.x - 0.4, head.y - 1.2, 2.7, '#181626', '#2e2b45', '#0b0a12', 17);
  buf.disc(head.x - 2.4, head.y - 3.4, 1.5, '#181626', '#383454', '#0b0a12', 18);
  const hairWave = Math.sin(time * 6.0) * 1.3;
  buf.drawTaperedLimb(head.x - 2.8, head.y - 3.4, head.x - 8.5, head.y + 0.8 + hairWave, 1.4, 0.5, '#181626', '#34304d', '#0b0a12', 17);
  // Ivory bone hairpin through high ponytail knot
  buf.drawTaperedLimb(head.x - 4.2, head.y - 4.8, head.x - 0.5, head.y - 2.4, 0.55, 0.55, '#f1f5f9', '#ffffff', '#94a3b8', 19);

  // Front arm (flowing indigo sleeve + crimson-lacquered kote vambrace) + Main Katana (z = 19..20)
  const fShoulder: Vec2 = { x: chest.x + 1.4, y: chest.y + 0.8 };
  const fArmIK = solve2BoneIK(fShoulder, frontHand, 5.2, 5.2, move === 'lth_dual_flash' && isWindup ? -1 : 1);
  buf.drawTaperedLimb(fShoulder.x, fShoulder.y, fArmIK.mid.x, fArmIK.mid.y, 1.7, 1.4, pal.clothBase, pal.clothHi, pal.clothDark, 19);
  buf.drawTaperedLimb(fArmIK.mid.x, fArmIK.mid.y, fArmIK.end.x, fArmIK.end.y, 1.25, 0.95, pal.armorBase, pal.armorHi, pal.armorDark, 19);
  buf.disc(fArmIK.end.x, fArmIK.end.y, 1.0, pal.skinBase, pal.skinHi, pal.skinDark, 20);

  if (!weaponsSheathed) {
    drawCurvedKatana(buf, fArmIK.end, katanaAngle, pal, 16.5, true, 19);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 10, 3, 0.45);
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);

  if (variant === 'normal' && isAttack && !isPeacefulStance) {
    const isRising = move === 'lth_blossom_cross';
    const isDash = move === 'lth_iaijutsu_dash';
    drawWeaponSmearArc(ctx, cx + e.facing * 7, bottomY - 20, e.facing, {
      radiusX: isDash ? 34 : 28,
      radiusY: isRising ? 28 : 16,
      startAngle: isRising ? 0.55 : -1.55,
      endAngle: isRising ? -1.45 : 0.65,
      anticlockwise: isRising,
      rimColor: '#1f0610',
      trailColor: '#be123c',
      glowColor: '#fda4af',
      coreColor: '#ffffff',
      emberColor: '#e2e8f0',
      thickness: 6,
      time,
    });
  }

  return { topY: Math.round(bottomY + head.y - 6) };
}

// ============================================================================
// PUBLIC DISPATCHER
// ============================================================================

export function renderAct3BossHumanoid(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant = 'normal',
): { topY: number } {
  switch (e.type) {
    case 'doi_truong_hoa_mai':
      return renderDoiTruongHoaMai(ctx, e, time, variant);
    case 'thiet_giap_thu_thanh':
      return renderThietGiapThuThanh(ctx, e, time, variant);
    case 'le_thanh_ha':
      return renderLeThanhHa(ctx, e, time, variant);
    default:
      return { topY: Math.round(e.y) };
  }
}

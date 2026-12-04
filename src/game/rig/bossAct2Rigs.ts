/**
 * Act 2 Boss & Mini-Boss 1:1 Native-Pixel Articulated Skeletal Rigs.
 * Uses `blasphemousHumanoid.ts` for strict 1:1 native pixel resolution, +X side-profile
 * silhouette facing, 2-bone IK limbs, authentic Đại Việt armor & headgear, and full
 * `e.bossMove` moveset animations — with ZERO European knight armor and ZERO telegraph flares.
 */

import {
  DaiVietHeadgearStyle,
  DaiVietWeaponKind,
  HumanoidPalette,
  HumanoidPixelBuffer,
  RigVariant,
  Vec2,
  darkenHex,
  solve2BoneIK,
} from './blasphemousHumanoid';
import { drawGroundedShadow, drawSpectralAura, drawWeaponSmearArc } from '../rigEnhancer';
import type { EnemyEntity, EnemyType } from '../types';

const ACT2_BOSS_TYPES: ReadonlySet<EnemyType> = new Set([
  'tran_hac_thuy',
  'thuy_tinh',
  'mac_thanh_am',
  'chu_xich_viem',
  'ly_thiet_y',
  'moc_vuong',
  'hac_thach_dai_tuong',
  'son_tinh',
]);

let sharedBuf: HumanoidPixelBuffer | null = null;
function getBuf(): HumanoidPixelBuffer {
  if (!sharedBuf) {
    sharedBuf = new HumanoidPixelBuffer(160, 136, 80, 120);
  }
  sharedBuf.clear();
  return sharedBuf;
}

export function hasAct2BossRig(type: EnemyType): boolean {
  return ACT2_BOSS_TYPES.has(type);
}

// ============================================================================
// PALETTES (Deep Blasphemous Ink Shading + Authentic Đại Việt Materials)
// ============================================================================

const TRAN_HAC_THUY_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#5b6670',
  skinBase: '#8f9ba6',
  skinHi: '#c4cfd9',
  clothDark: '#0d1524',
  clothBase: '#1b2c4a',
  clothHi: '#345282',
  armorDark: '#161c26',
  armorBase: '#2d394a',
  armorHi: '#566b85',
  armorSpec: '#9cb0c9',
  trimDark: '#6b4e1b',
  trimBase: '#b88a32',
  trimHi: '#f2cc6b',
  sashBase: '#7c1922',
  sashHi: '#bd2d38',
  steelDark: '#364552',
  steelBase: '#7d92a6',
  steelHi: '#e2eef7',
  eyeColor: '#2dd4bf',
  eyeGlow: '#ccfbf1',
};

const THUY_TINH_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#5a7378',
  skinBase: '#8faeb3',
  skinHi: '#c7dfe3',
  clothDark: '#072229',
  clothBase: '#0e4754',
  clothHi: '#1c788a',
  armorDark: '#0b1e2e',
  armorBase: '#163f59',
  armorHi: '#296c8f',
  armorSpec: '#58aad1',
  trimDark: '#6e511c',
  trimBase: '#c49635',
  trimHi: '#fae078',
  sashBase: '#0d6b75',
  sashHi: '#22d3ee',
  steelDark: '#164e63',
  steelBase: '#22b8cf',
  steelHi: '#cffafe',
  eyeColor: '#22d3ee',
  eyeGlow: '#ecfeff',
};

const MAC_THANH_AM_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#6f827f',
  skinBase: '#a3bab6',
  skinHi: '#d4e8e4',
  clothDark: '#0a2426',
  clothBase: '#13474a',
  clothHi: '#237578',
  armorDark: '#0f3033',
  armorBase: '#195457',
  armorHi: '#2b8285',
  armorSpec: '#5eead4',
  trimDark: '#6b4f1b',
  trimBase: '#c4963b',
  trimHi: '#fae282',
  sashBase: '#115e59',
  sashHi: '#5eead4',
  steelDark: '#1e3a42',
  steelBase: '#3d707a',
  steelHi: '#99f6e4',
  eyeColor: '#5eead4',
  eyeGlow: '#f0fdfa',
};

const CHU_XICH_VIEM_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#4a261f',
  skinBase: '#7d4135',
  skinHi: '#b36652',
  clothDark: '#260808',
  clothBase: '#5e1412',
  clothHi: '#9e241b',
  armorDark: '#241412',
  armorBase: '#4f281f',
  armorHi: '#854530',
  armorSpec: '#d97736',
  trimDark: '#6e4511',
  trimBase: '#c98524',
  trimHi: '#fcd34d',
  sashBase: '#991b1b',
  sashHi: '#f97316',
  steelDark: '#4a1c14',
  steelBase: '#b8391d',
  steelHi: '#fde047',
  eyeColor: '#f97316',
  eyeGlow: '#fef08a',
};

const LY_THIET_Y_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#2b1d1b',
  skinBase: '#4d332e',
  skinHi: '#785046',
  clothDark: '#1c0707',
  clothBase: '#4a1111',
  clothHi: '#801c1c',
  armorDark: '#16161c',
  armorBase: '#2c2d36',
  armorHi: '#4f5161',
  armorSpec: '#82869e',
  trimDark: '#593b14',
  trimBase: '#a87227',
  trimHi: '#f5c249',
  sashBase: '#7f1d1d',
  sashHi: '#ef4444',
  steelDark: '#261f24',
  steelBase: '#4f4448',
  steelHi: '#fb923c',
  eyeColor: '#ef4444',
  eyeGlow: '#fef08a',
};

const MOC_VUONG_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#1f1712',
  skinBase: '#382a20',
  skinHi: '#594435',
  clothDark: '#142117',
  clothBase: '#213b27',
  clothHi: '#345e3d',
  armorDark: '#1c1510',
  armorBase: '#36271d',
  armorHi: '#594232',
  armorSpec: '#7d604b',
  trimDark: '#6b4714',
  trimBase: '#b88225',
  trimHi: '#f5b942',
  sashBase: '#15803d',
  sashHi: '#34d399',
  steelDark: '#2e221b',
  steelBase: '#4d3a2e',
  steelHi: '#8c6e58',
  eyeColor: '#f59e0b',
  eyeGlow: '#fef08a',
};

const MOC_VUONG_P2_PAL: HumanoidPalette = {
  ...MOC_VUONG_PAL,
  sashBase: '#6b21a8',
  sashHi: '#c084fc',
  steelHi: '#e879f9',
  eyeColor: '#d946ef',
  eyeGlow: '#fae8ff',
};

const HAC_THACH_DAI_TUONG_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#19222e',
  skinBase: '#314257',
  skinHi: '#536c8a',
  clothDark: '#132117',
  clothBase: '#233d29',
  clothHi: '#396142',
  armorDark: '#1b2633',
  armorBase: '#364b63',
  armorHi: '#5b7899',
  armorSpec: '#8da9c9',
  trimDark: '#593e18',
  trimBase: '#a8782e',
  trimHi: '#ebbd5b',
  sashBase: '#4c0519',
  sashHi: '#e11d48',
  steelDark: '#232e3d',
  steelBase: '#4d617a',
  steelHi: '#9cb5d4',
  eyeColor: '#e11d48',
  eyeGlow: '#fda4af',
};

const SON_TINH_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#231c2e',
  skinBase: '#3b304d',
  skinHi: '#62527d',
  clothDark: '#26080d',
  clothBase: '#5e111b',
  clothHi: '#9e1c2c',
  armorDark: '#1c1824',
  armorBase: '#332c40',
  armorHi: '#564b6b',
  armorSpec: '#8d7ead',
  trimDark: '#6b4714',
  trimBase: '#c48a2b',
  trimHi: '#fde047',
  sashBase: '#6b21a8',
  sashHi: '#c084fc',
  steelDark: '#292138',
  steelBase: '#6d489e',
  steelHi: '#f0abfc',
  eyeColor: '#a855f7',
  eyeGlow: '#f5d0fe',
};

const SON_TINH_LUCID_PAL: HumanoidPalette = {
  ...SON_TINH_PAL,
  sashBase: '#059669',
  sashHi: '#34d399',
  steelDark: '#14532d',
  steelBase: '#10b981',
  steelHi: '#fef08a',
  eyeColor: '#34d399',
  eyeGlow: '#fef08a',
};

// ============================================================================
// SHARED ARTICULATED KINEMATICS & DRAWING HELPERS
// ============================================================================

interface ArticulatedRigSpec {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  backFoot: Vec2;
  frontFoot: Vec2;
  backHand: Vec2;
  frontHand: Vec2;
  thighLen: number;
  shinLen: number;
  upperArmLen: number;
  foreArmLen: number;
  thighR: number;
  shinR: number;
  armR: number;
  hipHalfW: number;
  chestHalfW: number;
  armoredTorso: boolean;
  headgear: DaiVietHeadgearStyle;
  frontWeapon: DaiVietWeaponKind;
  frontWeaponAngle: number;
  frontWeaponScale: number;
  backWeapon?: DaiVietWeaponKind;
  backWeaponAngle?: number;
  backWeaponScale?: number;
  robeDrop?: number;
  robeSpread?: number;
  tatteredRobe?: boolean;
  hasCape?: boolean;
  capeLength?: number;
  capeSpeed?: number;
}

function getCollapseT(e: EnemyEntity): number {
  if (e.state !== 'dying') return 0;
  return Math.max(0, Math.min(1, 1 - e.stateTimer / 0.85));
}

function getWalkCycle(e: EnemyEntity, time: number, freq: number): number {
  if (e.state === 'dying' || e.state === 'staggered') return 0;
  const spd = Math.abs(e.vx);
  if (spd < 5) return 0;
  const dir = Math.sign(e.vx) === e.facing ? 1 : -1;
  return Math.sin(time * freq + e.animTime) * dir;
}

function vecFromAngle(origin: Vec2, angle: number, length: number): Vec2 {
  return {
    x: origin.x + Math.cos(angle) * length,
    y: origin.y + Math.sin(angle) * length,
  };
}

function draw2BoneLimb(
  buf: HumanoidPixelBuffer,
  root: Vec2,
  target: Vec2,
  len1: number,
  len2: number,
  bendDir: 1 | -1,
  rRoot: number,
  rMid: number,
  rEnd: number,
  baseHex: string,
  hiHex: string,
  darkHex: string,
  z: number,
): Vec2 {
  const { mid, end } = solve2BoneIK(root, target, len1, len2, bendDir);
  buf.drawTaperedLimb(root.x, root.y, mid.x, mid.y, rRoot, rMid, baseHex, hiHex, darkHex, z);
  buf.drawTaperedLimb(mid.x, mid.y, end.x, end.y, rMid, rEnd, baseHex, hiHex, darkHex, z);
  return end;
}

function drawBootFoot(
  buf: HumanoidPixelBuffer,
  ankle: Vec2,
  r: number,
  baseHex: string,
  hiHex: string,
  darkHex: string,
  z: number,
): void {
  buf.drawTaperedLimb(ankle.x - 1, ankle.y, ankle.x + 3.2, ankle.y + 0.5, r, r * 0.72, baseHex, hiHex, darkHex, z);
}

function renderArticulatedHumanoid(
  buf: HumanoidPixelBuffer,
  spec: ArticulatedRigSpec,
  pal: HumanoidPalette,
  time: number,
  speedTrail: number = 0,
): { frontTip: Vec2; backTip: Vec2 } {
  const backClothBase = darkenHex(pal.clothBase, 0.72);
  const backClothHi = darkenHex(pal.clothHi, 0.72);
  const backClothDark = darkenHex(pal.clothDark, 0.75);
  const backArmorBase = darkenHex(pal.armorBase, 0.74);
  const backArmorHi = darkenHex(pal.armorHi, 0.74);
  const backArmorDark = darkenHex(pal.armorDark, 0.76);

  // 1. Optional draped cloak behind silhouette
  if (spec.hasCape) {
    const wave = Math.sin(time * (spec.capeSpeed ?? 5.0)) * 2.4;
    const len = spec.capeLength ?? 22;
    const botY = Math.min(-1, spec.chest.y + len);
    buf.drawDrapedRobe(
      spec.chest.x - 2,
      spec.chest.y - 1,
      2.6,
      spec.hip.x - 9 + wave + speedTrail,
      botY,
      5.5,
      pal.clothBase,
      pal.clothHi,
      pal.clothDark,
      pal.trimBase,
      true,
      5,
    );
  }

  // 2. Back leg (darkened for crisp depth separation)
  const bAnkle = draw2BoneLimb(
    buf,
    { x: spec.hip.x - 1.5, y: spec.hip.y },
    spec.backFoot,
    spec.thighLen,
    spec.shinLen,
    -1,
    spec.thighR,
    spec.shinR,
    spec.shinR * 0.76,
    spec.armoredTorso ? backArmorBase : backClothBase,
    spec.armoredTorso ? backArmorHi : backClothHi,
    spec.armoredTorso ? backArmorDark : backClothDark,
    7,
  );
  drawBootFoot(buf, bAnkle, spec.shinR * 0.78, backArmorDark, backArmorBase, pal.outline, 7);

  // 3. Back arm + optional off-hand weapon / shield
  const bShoulder = { x: spec.chest.x - 2.2, y: spec.chest.y };
  const bHand = draw2BoneLimb(
    buf,
    bShoulder,
    spec.backHand,
    spec.upperArmLen,
    spec.foreArmLen,
    1,
    spec.armR,
    spec.armR * 0.85,
    spec.armR * 0.72,
    backClothBase,
    backClothHi,
    backClothDark,
    8,
  );
  let backTip = bHand;
  if (spec.backWeapon && spec.backWeapon !== 'none') {
    const wz = spec.backWeapon === 'khien_ho_phu' ? 20 : 9;
    backTip = buf.drawArticulatedWeapon(
      bHand,
      spec.backWeaponAngle ?? 0,
      spec.backWeapon,
      pal,
      spec.backWeaponScale ?? 1,
      wz,
    );
  }

  // 4. Lower skirt / tassets robe drape
  if (spec.robeDrop && spec.robeDrop > 0) {
    const sway = Math.sin(time * 3.8) * 1.4;
    buf.drawDrapedRobe(
      spec.hip.x,
      spec.hip.y - 1,
      spec.hipHalfW + 0.6,
      spec.hip.x + sway * 0.5 + speedTrail * 0.4,
      Math.min(-1, spec.hip.y + spec.robeDrop),
      spec.hipHalfW + (spec.robeSpread ?? 2.6),
      pal.clothBase,
      pal.clothHi,
      pal.clothDark,
      pal.trimBase,
      spec.tatteredRobe ?? true,
      10,
    );
  }

  // 5. Front leg
  const fAnkle = draw2BoneLimb(
    buf,
    { x: spec.hip.x + 1.5, y: spec.hip.y },
    spec.frontFoot,
    spec.thighLen,
    spec.shinLen,
    -1,
    spec.thighR + 0.15,
    spec.shinR + 0.1,
    spec.shinR * 0.78,
    spec.armoredTorso ? pal.armorBase : pal.clothBase,
    spec.armoredTorso ? pal.armorHi : pal.clothHi,
    spec.armoredTorso ? pal.armorDark : pal.clothDark,
    11,
  );
  drawBootFoot(buf, fAnkle, spec.shinR * 0.8, pal.armorDark, pal.armorBase, pal.outline, 11);

  // 6. Tapered Đại Việt torso (lamellar cuirass or áo giao lĩnh)
  buf.drawLamellarTorso(spec.hip, spec.chest, spec.hipHalfW, spec.chestHalfW, pal, spec.armoredTorso, 13);

  // 7. Sculpted Đại Việt head & headgear
  buf.drawDaiVietHead(spec.head, spec.headgear, pal, time, 16);

  // 8. Front arm + pauldron + primary weapon
  const fShoulder = { x: spec.chest.x + 2.2, y: spec.chest.y };
  if (spec.armoredTorso) {
    buf.disc(fShoulder.x, fShoulder.y, spec.armR + 0.8, pal.armorBase, pal.trimHi, pal.armorDark, 17);
  }
  const fHand = draw2BoneLimb(
    buf,
    fShoulder,
    spec.frontHand,
    spec.upperArmLen,
    spec.foreArmLen,
    1,
    spec.armR + 0.1,
    spec.armR * 0.88,
    spec.armR * 0.75,
    spec.armoredTorso ? pal.armorBase : pal.clothBase,
    spec.armoredTorso ? pal.armorHi : pal.clothHi,
    spec.armoredTorso ? pal.armorDark : pal.clothDark,
    17,
  );
  const frontTip = buf.drawArticulatedWeapon(
    fHand,
    spec.frontWeaponAngle,
    spec.frontWeapon,
    pal,
    spec.frontWeaponScale,
    19,
  );

  return { frontTip, backTip };
}

/** Crisp 1:1 pixel flintlock pistol held in off-hand (Súng Hỏa Mai) */
function drawPixelFlintlock(
  buf: HumanoidPixelBuffer,
  hand: Vec2,
  angle: number,
  pal: HumanoidPalette,
  z: number = 15,
): Vec2 {
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  const bx = hand.x - ux * 2;
  const by = hand.y - uy * 2;
  const mx = hand.x + ux * 8;
  const my = hand.y + uy * 8;
  buf.drawTaperedLimb(bx, by, hand.x + ux * 2, hand.y + uy * 2, 1.1, 0.9, '#4a2b19', '#75462b', '#1f120b', z);
  buf.drawTaperedLimb(hand.x, hand.y, mx, my, 1.0, 0.7, pal.steelDark, pal.steelHi, pal.outline, z + 1);
  buf.px(mx, my - 1, pal.trimHi, z + 1);
  return { x: mx, y: my };
}

/** Crisp twin Đại Việt war-banners (`cờ lệnh`) strapped behind Chu Xích Viêm */
function drawTwinCoLenhBanners(
  buf: HumanoidPixelBuffer,
  chest: Vec2,
  time: number,
  isP2: boolean,
): void {
  const wave = Math.sin(time * (isP2 ? 9.5 : 6.8));
  for (let i = 0; i < 2; i++) {
    const bx = chest.x - 4 - i * 3.5;
    const by = chest.y + 1 - i * 1.5;
    const tx = bx - 5 - i * 2;
    const ty = by - 18 - i * 2;
    // Lacquered pole + brass spear finial
    buf.drawTaperedLimb(bx, by + 3, tx, ty, 0.7, 0.6, '#2b1510', '#5e3222', '#0b070a', 4 - i);
    buf.px(tx, ty - 1, '#fcd34d', 4 - i);
    // Tattered crimson-gold pennant flag streaming behind
    buf.drawDrapedRobe(
      tx - 3 + wave * 0.6,
      ty + 1,
      2.6,
      tx - 7 + wave * 1.6,
      ty + 11,
      1.6,
      '#991b1b',
      '#f97316',
      '#450a0a',
      '#facc15',
      true,
      4 - i,
    );
  }
}

// ============================================================================
// 1. ĐÔ ĐỐC TRẦN HẮC THỦY (~44px tall)
// ============================================================================

function renderTranHacThuy(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const pal = TRAN_HAC_THUY_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 7.2);
  const breath = Math.sin(time * 3.0 + e.animTime) * 0.4;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isGuard = e.state === 'guard' || move === 'duelist_guard';
  const isDash = move === 'duelist_dash' || move === 'duelist_dash_slash';
  const isBackstep = move === 'duelist_backstep' && (isWindup || isAttack || e.state === 'recover');
  const isFlintlock = move === 'duelist_flintlock' && (isWindup || isAttack);
  const isTidal = move === 'tran_tidal_surge' && (isWindup || isAttack);
  const isRiposte = move === 'duelist_riposte' && (isWindup || isAttack);
  const isP2 = Boolean(e.phase2Triggered);

  let hipY = -16.5 + breath + collapse * 8.5;
  let leanX = 1.2 + collapse * 5.0;
  let stride = walk * 6.0;
  let frontLift = 0;
  let backLift = 0;

  let frontReach: Vec2 = { x: 10, y: -25 };
  let backReach: Vec2 = { x: -6, y: -23 };
  let saberAngle = -0.32;
  let flintAngle = 0;
  let showFlint = false;

  if (e.state === 'dying') {
    frontReach = { x: 7, y: -8 };
    backReach = { x: -5, y: -12 };
    saberAngle = 1.25;
  } else if (e.state === 'staggered') {
    leanX = -3.2;
    hipY = -14.8;
    frontReach = { x: 6, y: -19 };
    backReach = { x: -9, y: -24 };
    saberAngle = 1.05;
  } else if (isGuard) {
    leanX = -0.6;
    hipY = -15.6 + breath * 0.5;
    stride = 3.5;
    frontReach = { x: 8.5, y: -28.5 };
    backReach = { x: -4.5, y: -24 };
    saberAngle = -1.28;
  } else if (isBackstep) {
    leanX = 2.4;
    hipY = -19.2;
    frontLift = -2.8;
    backLift = -1.8;
    stride = 5.5;
    frontReach = { x: 9, y: -27 };
    backReach = { x: -8, y: -24 };
    saberAngle = 0.25;
  } else if (isFlintlock) {
    leanX = isAttack ? -1.4 : 0.4;
    hipY = -16.2;
    stride = 3.2;
    frontReach = { x: 4, y: -18 };
    saberAngle = 0.72;
    showFlint = true;
    flintAngle = isAttack ? -0.18 : 0.0;
    backReach = vecFromAngle({ x: leanX - 2, y: hipY - 12 }, flintAngle, 12.2);
  } else if (isTidal) {
    leanX = isWindup ? -2.2 : 4.2;
    hipY = isWindup ? -17.2 : -18.5;
    stride = isAttack ? 7.0 : 4.0;
    frontReach = isWindup ? { x: 4, y: -40 } : { x: 11, y: -33 };
    backReach = { x: -8, y: -26 };
    saberAngle = isWindup ? -1.55 : -1.15;
  } else if (isRiposte) {
    leanX = isWindup ? -2.4 : 5.4;
    hipY = -15.2;
    stride = isAttack ? 8.2 : 4.5;
    frontReach = isWindup ? { x: -5, y: -25 } : { x: 15, y: -26 };
    backReach = { x: -9, y: -24 };
    saberAngle = 0.04;
  } else if (isDash) {
    leanX = isWindup ? 3.2 : 5.8;
    hipY = isWindup ? -13.6 : -15.2;
    stride = isWindup ? 5.5 : 8.8;
    frontReach = isWindup ? { x: -6, y: -21 } : { x: 15, y: -25 };
    backReach = { x: -9, y: -23 };
    saberAngle = isWindup ? -2.85 : 0.08;
  } else if (isWindup) {
    if (combo === 1) {
      leanX = 2.2;
      hipY = -14.6;
      frontReach = { x: -3, y: -19 };
      saberAngle = 2.05;
    } else if (combo === 2) {
      leanX = -2.4;
      frontReach = { x: -4, y: -37 };
      saberAngle = -2.35;
    } else {
      leanX = -1.8;
      frontReach = { x: -5, y: -28 };
      saberAngle = -2.65;
    }
  } else if (isAttack) {
    leanX = 4.6;
    hipY = -15.4;
    stride = 7.0;
    if (combo === 1) {
      frontReach = { x: 13, y: -33 };
      saberAngle = -0.62;
    } else if (combo === 2) {
      frontReach = { x: 14, y: -20 };
      saberAngle = 0.42;
    } else {
      frontReach = { x: 14, y: -25 };
      saberAngle = 0.08;
    }
    backReach = { x: -8, y: -23 };
  }

  const hip: Vec2 = { x: leanX * 0.25, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 12.2 };
  const head: Vec2 = { x: chest.x + 1.0, y: chest.y - 6.8 };
  const speedTrail = Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025));

  renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: { x: -3.5 - stride * 0.75, y: backLift },
      frontFoot: { x: 4.5 + stride * 0.75, y: frontLift },
      backHand: backReach,
      frontHand: frontReach,
      thighLen: 8.6,
      shinLen: 8.6,
      upperArmLen: 6.8,
      foreArmLen: 6.8,
      thighR: 2.0,
      shinR: 1.5,
      armR: 1.45,
      hipHalfW: 3.1,
      chestHalfW: 3.8,
      armoredTorso: true,
      headgear: 'non_dau',
      frontWeapon: 'truong_dao',
      frontWeaponAngle: saberAngle,
      frontWeaponScale: 1.05,
      robeDrop: 6.5,
      robeSpread: 1.8,
      tatteredRobe: true,
      hasCape: true,
      capeLength: 21,
      capeSpeed: 5.8,
    },
    pal,
    time,
    speedTrail,
  );

  if (showFlint) {
    drawPixelFlintlock(buf, backReach, flintAngle, pal, 18);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 14, 3.5, 0.56);
    if (isP2) {
      drawSpectralAura(ctx, cx, bottomY - 22, time, {
        radiusX: 24,
        radiusY: 22,
        primaryColor: '#0e7490',
        secondaryColor: '#5eead4',
        coreColor: '#ecfeff',
        particleStyle: 'droplets',
        particleCount: 6,
        phase2: true,
      });
    }
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack && !showFlint && !isBackstep) {
    drawWeaponSmearArc(ctx, cx + e.facing * 6, bottomY - 22, e.facing, {
      radiusX: isDash || isRiposte ? 36 : 30,
      radiusY: isDash || isRiposte ? 10 : combo === 1 ? 26 : 12,
      startAngle: combo === 1 ? 0.5 : -1.45,
      endAngle: combo === 1 ? -1.25 : 0.48,
      anticlockwise: combo === 1,
      rimColor: '#081822',
      trailColor: '#0e7490',
      glowColor: '#5eead4',
      coreColor: '#f8fafc',
      emberColor: '#99f6e4',
      thickness: isDash ? 8 : 6,
      time,
    });
  }

  return { topY: bottomY + head.y - 7 };
}

// ============================================================================
// 2. THỦY TINH – LONG VƯƠNG SA ĐỌA (~62px tall)
// ============================================================================

function renderThuyTinh(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const pal = THUY_TINH_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const intro = e.introPose ?? null;
  const isP2 = Boolean(e.phase2Triggered);
  const isAerial =
    Boolean(e.aerialPhase) ||
    move === 'thuy_tinh_aerial_assault' ||
    move === 'thuy_tinh_sky_slam' ||
    intro === 'leap_down';
  const walk = isAerial ? 0 : getWalkCycle(e, time, 6.2);
  const breath = Math.sin(time * 2.6 + e.animTime) * 0.6;
  const hover = isAerial ? Math.sin(time * 6.5) * 2.8 - 4.0 : 0;
  const laughShake = intro === 'throne_laugh' ? Math.sin(time * 24) * 1.1 : 0;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';

  let hipY = -23.5 + breath + hover + collapse * 14.0;
  let leanX = 0.6 + collapse * 5.0;
  let stride = walk * 7.5;
  let footLift = isAerial ? -4.5 : 0;

  let frontReach: Vec2 = { x: 12, y: -33 };
  let backReach: Vec2 = { x: -7, y: -31 };
  let tridentAngle = -0.45;

  if (intro === 'throne_idle' || intro === 'throne_laugh') {
    leanX = intro === 'throne_laugh' ? -2.8 : -0.6;
    hipY = -22.5 + laughShake * 0.4;
    frontReach = { x: 10, y: -30 };
    backReach = intro === 'throne_laugh' ? { x: -9, y: -38 } : { x: -7, y: -28 };
    tridentAngle = 1.48;
  } else if (intro === 'point_trident') {
    leanX = 2.6;
    frontReach = { x: 14, y: -39 };
    backReach = { x: -7, y: -30 };
    tridentAngle = 0.0;
  } else if (e.state === 'dying') {
    frontReach = { x: 10, y: -12 };
    backReach = { x: -7, y: -16 };
    tridentAngle = 1.32;
  } else if (e.state === 'staggered') {
    leanX = -3.6;
    hipY = -21.0;
    frontReach = { x: 8, y: -26 };
    backReach = { x: -10, y: -34 };
    tridentAngle = 0.78;
  } else if (move === 'thuy_tinh_beam') {
    leanX = isWindup ? -2.0 : 4.2;
    frontReach = { x: 15, y: -39 };
    backReach = { x: 11, y: -38 };
    tridentAngle = isWindup ? -0.1 : 0.0;
  } else if (move === 'thuy_tinh_storm_lightning' || move === 'thuy_tinh_meteor_rain') {
    leanX = -1.6;
    frontReach = { x: 8, y: -52 };
    backReach = { x: -6, y: -51 };
    tridentAngle = -1.56;
  } else if (move === 'thuy_tinh_tsunami') {
    leanX = isWindup ? -3.0 : 4.6;
    frontReach = isWindup ? { x: 6, y: -53 } : { x: 15, y: -25 };
    backReach = isWindup ? { x: -8, y: -49 } : { x: -8, y: -34 };
    tridentAngle = isWindup ? -1.52 : 0.68;
  } else if (move === 'thuy_tinh_aerial_assault' || move === 'thuy_tinh_sky_slam') {
    leanX = isAttack ? 4.4 : 1.8;
    footLift = -5.5;
    stride = 5.0;
    frontReach = isWindup ? { x: 6, y: -50 } : { x: 14, y: -26 };
    backReach = { x: -9, y: -38 };
    tridentAngle = isWindup ? -1.35 : 0.96;
  } else if (move === 'thuy_tinh_wave_rocket') {
    leanX = isWindup ? -2.5 : 6.2;
    hipY = -21.0;
    stride = 9.0;
    frontReach = isWindup ? { x: -4, y: -36 } : { x: 16, y: -37 };
    backReach = { x: -10, y: -32 };
    tridentAngle = 0.02;
  } else if (move === 'thuy_tinh_crescents') {
    leanX = isWindup ? -2.8 : 4.0;
    frontReach = isWindup ? { x: -4, y: -40 } : { x: 15, y: -37 };
    tridentAngle = isWindup ? -0.35 : 0.04;
  } else if (isWindup) {
    leanX = -2.8;
    frontReach = combo === 1 ? { x: -4, y: -25 } : { x: -4, y: -48 };
    tridentAngle = combo === 1 ? 1.05 : -1.95;
  } else if (isAttack) {
    leanX = 4.6;
    stride = 7.5;
    if (combo === 1) {
      frontReach = { x: 13, y: -46 };
      tridentAngle = -0.95;
    } else if (combo === 2) {
      frontReach = { x: 16, y: -37 };
      tridentAngle = 0.04;
    } else {
      frontReach = { x: 15, y: -33 };
      tridentAngle = 0.35;
    }
  }

  const hip: Vec2 = { x: leanX * 0.25, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 17.5 };
  const head: Vec2 = {
    x: chest.x + (intro === 'throne_laugh' ? -1.5 : 1.0),
    y: chest.y - 9.2 + (intro === 'throne_laugh' ? -1.2 : 0),
  };
  const speedTrail = Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025));

  const { frontTip } = renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: { x: -4.5 - stride * 0.8, y: footLift },
      frontFoot: { x: 5.5 + stride * 0.8, y: footLift * 0.6 },
      backHand: backReach,
      frontHand: frontReach,
      thighLen: 12.0,
      shinLen: 12.2,
      upperArmLen: 9.2,
      foreArmLen: 9.2,
      thighR: 2.6,
      shinR: 2.0,
      armR: 2.0,
      hipHalfW: 4.4,
      chestHalfW: 5.5,
      armoredTorso: true,
      headgear: 'long_vuong_crown',
      frontWeapon: 'tam_xoa_kich',
      frontWeaponAngle: tridentAngle,
      frontWeaponScale: 1.28,
      robeDrop: 12.0,
      robeSpread: 3.4,
      tatteredRobe: true,
      hasCape: true,
      capeLength: 31,
      capeSpeed: isP2 ? 7.2 : 4.6,
    },
    pal,
    time,
    speedTrail,
  );

  // Regal glowing dragon core on sea-scale breastplate
  buf.disc(chest.x + 1.5, chest.y + 4.5, 1.8, pal.sashBase, pal.eyeGlow, pal.armorDark, 15);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, isAerial ? 14 : 22, isAerial ? 3.5 : 5, isAerial ? 0.32 : 0.62);
    drawSpectralAura(ctx, cx, bottomY - 30 + hover, time, {
      radiusX: isP2 ? 36 : 26,
      radiusY: isP2 ? 36 : 28,
      primaryColor: '#0284c7',
      secondaryColor: '#38bdf8',
      coreColor: '#ecfeff',
      particleStyle: 'lightning',
      particleCount: isP2 ? 8 : 4,
      phase2: isP2,
    });
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack && (move === 'thuy_tinh_combo' || move === 'thuy_tinh_crescents')) {
    drawWeaponSmearArc(ctx, cx + e.facing * 8, bottomY - 32, e.facing, {
      radiusX: combo === 1 ? 36 : 42,
      radiusY: combo === 1 ? 34 : 12,
      startAngle: combo === 1 ? 0.55 : -1.5,
      endAngle: combo === 1 ? -1.45 : 0.52,
      anticlockwise: combo === 1,
      rimColor: '#042f2e',
      trailColor: isP2 ? '#0284c7' : '#0891b2',
      glowColor: '#38bdf8',
      coreColor: '#ecfeff',
      emberColor: '#a5f3fc',
      thickness: isP2 ? 9 : 7,
      time,
    });
  }

  void frontTip;
  return { topY: bottomY + head.y - 12 };
}

// ============================================================================
// 3. THẠCH CẦM SƯ – MẠC THANH ÂM (~48px tall)
// ============================================================================

function renderMacThanhAm(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const pal = MAC_THANH_AM_PAL;
  const move: string = e.bossMove ?? '';
  const isP2 = Boolean(e.phase2Triggered);
  const collapse = getCollapseT(e);
  const isCounter = (e.counterStanceTimer ?? 0) > 0 || move === 'mac_phan_chan';
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';

  // Graceful court-musician levitation (higher in Phase 2 resonance!)
  const baseFloat = isP2 ? -5.8 : -3.4;
  const hover = e.state === 'dying' ? 0 : baseFloat + Math.sin(time * (isP2 ? 4.8 : 3.0)) * 2.2;
  const isAerialSlam = move === 'mac_aerial_sonic_slam' && (isWindup || isAttack);
  const isSonicDash = move === 'mac_sonic_dash' && (isWindup || isAttack);
  const isGroundQuake =
    (move === 'mac_ground_quake' || move === 'mac_tram_am' || move === 'mac_thien_dia') &&
    (isWindup || isAttack);
  const isFan =
    (move === 'mac_crescent_fan' || move === 'mac_ngu_cung' || move === 'mac_hoi_am' || move === 'mac_cam_vay') &&
    (isWindup || isAttack);
  const isBeam = move === 'mac_doan_hon' && (isWindup || isAttack);

  const hipY = -19.0 + hover + collapse * 10.0;
  let leanX = isSonicDash ? (isAttack ? 5.0 : -2.0) : isWindup ? -2.2 : isAttack ? 2.8 : 0.4;
  if (e.state === 'staggered') leanX = -3.4;

  const strikeOsc = isAttack ? Math.sin(time * 22) : Math.sin(time * 3.8) * 0.25;
  let frontHand: Vec2 = { x: 10, y: hipY - 9 + strikeOsc * 2 };
  let backHand: Vec2 = { x: -7, y: hipY - 10 - strikeOsc * 2 };
  let frontAng = -0.45 - strikeOsc * 0.3;
  let backAng = -0.85 + strikeOsc * 0.3;

  if (e.state === 'dying') {
    frontHand = { x: 7, y: -9 };
    backHand = { x: -6, y: -11 };
    frontAng = 1.2;
    backAng = 1.4;
  } else if (isBeam) {
    frontHand = { x: 13, y: hipY - 12 };
    backHand = { x: 8, y: hipY - 11 };
    frontAng = 0.0;
    backAng = 0.05;
  } else if (isCounter && !isAttack) {
    frontHand = { x: 9, y: hipY - 11 };
    backHand = { x: -7, y: hipY - 11 };
    frontAng = 0.12;
    backAng = -0.12;
  } else if (isGroundQuake || isAerialSlam) {
    if (isWindup) {
      frontHand = { x: 6, y: hipY - 26 };
      backHand = { x: -5, y: hipY - 25 };
      frontAng = -1.55;
      backAng = -1.65;
    } else {
      frontHand = { x: 11, y: hipY - 2 };
      backHand = { x: 7, y: hipY - 3 };
      frontAng = 0.78;
      backAng = 0.88;
    }
  } else if (isSonicDash) {
    frontHand = isWindup ? { x: -7, y: hipY - 12 } : { x: 13, y: hipY - 11 };
    backHand = isWindup ? { x: -9, y: hipY - 14 } : { x: -8, y: hipY - 12 };
    frontAng = isWindup ? -2.3 : 0.1;
    backAng = isWindup ? -2.5 : -2.7;
  } else if (isFan) {
    if (isWindup) {
      frontHand = { x: -5, y: hipY - 22 };
      backHand = { x: -8, y: hipY - 17 };
      frontAng = -2.0;
      backAng = -1.8;
    } else {
      frontHand = { x: 13, y: hipY - 12 + strikeOsc * 4 };
      backHand = { x: 9, y: hipY - 14 - strikeOsc * 4 };
      frontAng = 0.15 - strikeOsc * 0.55;
      backAng = -0.35 + strikeOsc * 0.55;
    }
  } else if (isP2) {
    // Phase 2 levitating resonance channel: poised conducting gesture
    frontHand = { x: 9, y: hipY - 15 + Math.sin(time * 5) * 2.2 };
    backHand = { x: -6, y: hipY - 16 + Math.cos(time * 5) * 2.2 };
    frontAng = -0.65;
    backAng = -2.35;
  }

  const hip: Vec2 = { x: leanX * 0.25, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 13.5 };
  const head: Vec2 = { x: chest.x + 0.6, y: chest.y - 7.5 };
  const sway = Math.sin(time * (isP2 ? 5.6 : 3.4)) * 2.4;

  // Flowing court-musician silk ribbons behind shoulders
  buf.drawTaperedLimb(chest.x - 3, chest.y - 1, chest.x - 12 + sway, chest.y - 7, 1.3, 0.7, pal.clothHi, pal.sashHi, pal.clothDark, 4);
  buf.drawTaperedLimb(chest.x - 12 + sway, chest.y - 7, chest.x - 17 + sway * 1.2, chest.y + 4, 0.8, 0.4, pal.clothBase, pal.sashHi, pal.clothDark, 4);

  renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: { x: -3.5 - sway * 0.3, y: hover - 1.5 },
      frontFoot: { x: 3.5 + sway * 0.3, y: hover - 1.0 },
      backHand,
      frontHand,
      thighLen: 9.0,
      shinLen: 9.0,
      upperArmLen: 7.4,
      foreArmLen: 7.4,
      thighR: 1.9,
      shinR: 1.4,
      armR: 1.75, // wider draped silk sleeves
      hipHalfW: 3.4,
      chestHalfW: 4.1,
      armoredTorso: false,
      headgear: 'blindfold_topknot',
      frontWeapon: 'dui_dan_da',
      frontWeaponAngle: frontAng,
      frontWeaponScale: 1.1,
      backWeapon: 'dui_dan_da',
      backWeaponAngle: backAng,
      backWeaponScale: 1.0,
      robeDrop: 14.5,
      robeSpread: 4.5,
      tatteredRobe: false,
      hasCape: false,
    },
    pal,
    time,
    Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025)),
  );

  // Flowing silk sleeve drapes under both forearms
  buf.drawDrapedRobe(
    chest.x + 2,
    chest.y + 1,
    1.5,
    frontHand.x - 1,
    frontHand.y + 6,
    2.4,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    pal.trimBase,
    false,
    16,
  );

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 15, 3.5, 0.38);
    drawSpectralAura(ctx, cx, bottomY - 26 + hover * 0.5, time, {
      radiusX: isP2 ? 36 : 25,
      radiusY: isP2 ? 32 : 24,
      primaryColor: '#0f766e',
      secondaryColor: '#5eead4',
      coreColor: '#fef08a',
      particleStyle: 'runes',
      particleCount: isP2 ? 8 : 4,
      phase2: isP2,
    });

    // Phase 2: 6 levitating stone-chime lithophone slabs orbiting in resonance semicircle behind him
    if (isP2) {
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const ang = -Math.PI + ((i + 0.5) / 6) * Math.PI;
        const r = 46 + Math.sin(time * 2.5 + i * 1.1) * 3;
        const sx = Math.round(cx + Math.cos(ang) * r);
        const sy = Math.round(bottomY - 26 + Math.sin(ang) * (r * 0.65) + Math.sin(time * 3.8 + i) * 2.5);
        const isLit = Math.floor(time * 5) % 6 === i || move === 'mac_thien_dia';
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(ang + Math.PI * 0.5);
        ctx.fillStyle = isLit ? '#38bdf8' : '#1e3a48';
        ctx.fillRect(-3, -9, 6, 18);
        ctx.strokeStyle = isLit ? '#e0f2fe' : '#5eead4';
        ctx.lineWidth = 1;
        ctx.strokeRect(-3, -9, 6, 18);
        ctx.restore();
      }
      ctx.restore();
    }

    // Orbiting slabs for `mac_cam_vay`
    if ((e.orbitSlabsTimer ?? 0) > 0) {
      ctx.save();
      for (let s = 0; s < 4; s++) {
        const a = time * 4.4 + (s * Math.PI) / 2;
        const ox = Math.round(cx + Math.cos(a) * 32);
        const oy = Math.round(bottomY - 25 + Math.sin(a) * 18);
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = '#29404d';
        ctx.fillRect(-3, -8, 6, 16);
        ctx.fillStyle = '#5eead4';
        ctx.fillRect(-1, -6, 2, 12);
        ctx.restore();
      }
      ctx.restore();
    }
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack && (isFan || isSonicDash)) {
    drawWeaponSmearArc(ctx, cx + e.facing * 8, bottomY - 24, e.facing, {
      radiusX: 32,
      radiusY: 16,
      startAngle: -1.4,
      endAngle: 0.65,
      rimColor: '#042f2e',
      trailColor: '#0f766e',
      glowColor: '#5eead4',
      coreColor: '#f0fdfa',
      emberColor: '#fef08a',
      thickness: 6,
      time,
    });
  }

  return { topY: bottomY + head.y - 7 };
}

// ============================================================================
// 4. HỎA QUỶ TƯỚNG QUÂN – CHU XÍCH VIÊM (~56px tall)
// ============================================================================

function renderChuXichViem(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const pal = CHU_XICH_VIEM_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 6.8);
  const breath = Math.sin(time * 3.2 + e.animTime) * 0.6;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isP2 = Boolean(e.phase2Triggered);

  let hipY = -21.5 + breath + collapse * 13.0;
  let leanX = 1.0 + collapse * 5.0;
  let stride = walk * 7.0;
  let footLift = 0;

  let frontHand: Vec2 = { x: 11, y: -33 };
  let backHand: Vec2 = { x: -7, y: -30 };
  let swordAngle = -0.72 + walk * 0.12;

  if (e.state === 'dying') {
    frontHand = { x: 9, y: -11 };
    backHand = { x: -7, y: -14 };
    swordAngle = 1.25;
  } else if (e.state === 'staggered') {
    leanX = -3.6;
    hipY = -19.5;
    frontHand = { x: 7, y: -26 };
    backHand = { x: -10, y: -31 };
    swordAngle = 0.85;
  } else if (move === 'cxv_ember_dash') {
    leanX = isWindup ? 2.6 : 6.4;
    hipY = isWindup ? -18.5 : -20.5;
    stride = isWindup ? 5.5 : 9.0;
    frontHand = isWindup ? { x: -7, y: -30 } : { x: 15, y: -33 };
    backHand = { x: -9, y: -31 };
    swordAngle = isWindup ? -2.65 : 0.06;
  } else if (move === 'cxv_aerial_fire_slam') {
    leanX = isAttack ? 4.8 : 1.5;
    footLift = -5.5;
    stride = 4.5;
    frontHand = isWindup ? { x: 5, y: -48 } : { x: 13, y: -22 };
    backHand = { x: -8, y: -38 };
    swordAngle = isWindup ? -1.78 : 0.82;
  } else if (move === 'cxv_fire_slam') {
    leanX = isWindup ? -3.2 : 4.8;
    hipY = isWindup ? -22.2 : -19.8;
    frontHand = isWindup ? { x: 4, y: -50 } : { x: 14, y: -21 };
    backHand = isWindup ? { x: 1, y: -47 } : { x: -7, y: -30 };
    swordAngle = isWindup ? -1.85 : 0.68;
  } else if (isWindup) {
    leanX = -2.8;
    frontHand = combo === 1 ? { x: -4, y: -24 } : { x: -6, y: -44 };
    swordAngle = combo === 1 ? 1.15 : -2.18;
  } else if (isAttack) {
    leanX = 4.8;
    stride = 7.5;
    frontHand = combo === 1 ? { x: 13, y: -42 } : { x: 15, y: -31 };
    swordAngle = combo === 1 ? -0.68 : 0.28;
  }

  const hip: Vec2 = { x: leanX * 0.25, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 15.8 };
  const head: Vec2 = { x: chest.x + 1.0, y: chest.y - 8.5 };

  // Twin Đại Việt Cờ Lệnh war-banners behind shoulders
  if (e.state !== 'dying') {
    drawTwinCoLenhBanners(buf, chest, time, isP2);
  }

  renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: { x: -4.5 - stride * 0.75, y: footLift },
      frontFoot: { x: 5.5 + stride * 0.75, y: footLift * 0.6 },
      backHand,
      frontHand,
      thighLen: 11.2,
      shinLen: 11.2,
      upperArmLen: 8.6,
      foreArmLen: 8.6,
      thighR: 2.5,
      shinR: 2.0,
      armR: 2.0,
      hipHalfW: 4.3,
      chestHalfW: 5.4,
      armoredTorso: true,
      headgear: 'mu_sung',
      frontWeapon: 'truong_dao',
      frontWeaponAngle: swordAngle,
      frontWeaponScale: 1.38,
      robeDrop: 9.5,
      robeSpread: 2.6,
      tatteredRobe: true,
      hasCape: true,
      capeLength: 27,
      capeSpeed: 7.4,
    },
    pal,
    time,
    Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025)),
  );

  // Molten furnace-crack seam across crimson-bronze chest armor
  buf.drawTaperedLimb(chest.x - 2, chest.y + 5, chest.x + 3, chest.y + 1, 0.9, 0.7, pal.sashHi, pal.eyeGlow, pal.sashBase, 15);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 20, 4.5, 0.64);
    drawSpectralAura(ctx, cx, bottomY - 28, time, {
      radiusX: isP2 ? 32 : 24,
      radiusY: 28,
      primaryColor: '#b91c1c',
      secondaryColor: '#f97316',
      coreColor: '#fef08a',
      particleStyle: 'embers',
      particleCount: isP2 ? 9 : 5,
      phase2: isP2,
    });
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack) {
    drawWeaponSmearArc(ctx, cx + e.facing * 6, bottomY - 28, e.facing, {
      radiusX: 38,
      radiusY: move === 'cxv_ember_dash' ? 13 : 33,
      startAngle: combo === 1 ? 0.5 : -1.85,
      endAngle: combo === 1 ? -1.4 : 0.55,
      anticlockwise: combo === 1,
      rimColor: '#2b0506',
      trailColor: '#dc2626',
      glowColor: '#fb923c',
      coreColor: '#fef9c3',
      emberColor: '#fde047',
      thickness: 9,
      time,
    });
  }

  return { topY: bottomY + head.y - 10 };
}

// ============================================================================
// 5. HẮC GIÁP CẤM VỆ – LÝ THIẾT Y (~60px tall)
// ============================================================================

function renderLyThietY(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const pal = LY_THIET_Y_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 5.8);
  const breath = Math.sin(time * 2.6 + e.animTime) * 0.6;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isP2 = Boolean(e.phase2Triggered);

  const isShieldGuard = e.state === 'guard' || move === 'lty_shield_guard';
  const isShieldBash = move === 'lty_shield_bash' || move === 'lty_counter_bash';
  const isFireSlam = move === 'lty_fire_slam';
  const isAerialSlam = move === 'lty_aerial_fire_slam';

  let hipY = -23.0 + breath + collapse * 14.0;
  let leanX = 0.8 + collapse * 4.5;
  let stride = walk * 6.2;
  let footLift = 0;

  let frontHand: Vec2 = { x: 9, y: -36 };
  let backHand: Vec2 = { x: 9, y: -35 };
  let maceAngle = -0.35;
  let shieldAngle = 0.0;

  if (e.state === 'dying') {
    frontHand = { x: 8, y: -12 };
    backHand = { x: -4, y: -14 };
    maceAngle = 1.3;
  } else if (e.state === 'staggered') {
    leanX = -3.8;
    hipY = -21.0;
    frontHand = { x: 4, y: -28 };
    backHand = { x: -8, y: -31 };
    maceAngle = 0.9;
    shieldAngle = -0.45;
  } else if (isShieldGuard) {
    // Shield raised firmly forward (+X), mace cocked behind shoulder ready to punish
    leanX = -0.8;
    hipY = -21.8;
    stride = 3.2;
    backHand = { x: 12.5, y: -39 };
    frontHand = { x: -3, y: -44 };
    maceAngle = -1.25;
    shieldAngle = 0.0;
  } else if (isShieldBash) {
    leanX = isWindup ? -2.4 : 6.0;
    stride = isAttack ? 8.0 : 4.0;
    backHand = isWindup ? { x: 6, y: -36 } : { x: 16, y: -37 };
    frontHand = { x: 2, y: -42 };
    maceAngle = -0.95;
  } else if (isAerialSlam) {
    leanX = isAttack ? 4.8 : 1.5;
    footLift = -5.5;
    stride = 4.5;
    frontHand = isWindup ? { x: 4, y: -54 } : { x: 14, y: -23 };
    backHand = { x: 10, y: -32 };
    maceAngle = isWindup ? -2.05 : 0.65;
  } else if (isFireSlam) {
    leanX = isWindup ? -3.4 : 4.6;
    hipY = isWindup ? -23.6 : -21.2;
    frontHand = isWindup ? { x: 2, y: -55 } : { x: 14, y: -22 };
    backHand = { x: 8, y: -34 };
    maceAngle = isWindup ? -2.18 : 0.62;
  } else if (isWindup) {
    leanX = -2.6;
    frontHand = combo === 1 ? { x: -4, y: -24 } : { x: -5, y: -49 };
    backHand = { x: 9, y: -35 };
    maceAngle = combo === 1 ? 0.98 : -2.02;
  } else if (isAttack) {
    leanX = 4.6;
    stride = 7.0;
    frontHand = combo === 1 ? { x: 13, y: -46 } : { x: 15, y: -33 };
    backHand = { x: 8, y: -34 };
    maceAngle = combo === 1 ? -0.75 : 0.36;
  } else {
    // Neutral / patrol / chase: Hổ Phù shield carried steadily at front flank
    backHand = { x: 10.5, y: -35 };
  }

  const hip: Vec2 = { x: leanX * 0.25, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 17.0 };
  const head: Vec2 = { x: chest.x + 0.8, y: chest.y - 9.0 };

  renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: { x: -4.8 - stride * 0.72, y: footLift },
      frontFoot: { x: 5.2 + stride * 0.72, y: footLift * 0.6 },
      backHand,
      frontHand,
      thighLen: 12.0,
      shinLen: 12.0,
      upperArmLen: 9.0,
      foreArmLen: 9.0,
      thighR: 2.9,
      shinR: 2.3,
      armR: 2.25,
      hipHalfW: 4.8,
      chestHalfW: 6.0,
      armoredTorso: true,
      headgear: 'mu_tru',
      frontWeapon: 'chuy_sat',
      frontWeaponAngle: maceAngle,
      frontWeaponScale: 1.28,
      backWeapon: 'khien_ho_phu',
      backWeaponAngle: shieldAngle,
      backWeaponScale: 1.18,
      robeDrop: 10.0,
      robeSpread: 2.8,
      tatteredRobe: true,
      hasCape: true,
      capeLength: 29,
      capeSpeed: isP2 ? 7.0 : 4.8,
    },
    pal,
    time,
    Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025)),
  );

  // Glowing furnace breastplate slits
  buf.drawTaperedLimb(chest.x - 1.5, chest.y + 3, chest.x + 2.5, chest.y + 7, 1.1, 0.8, pal.sashHi, pal.eyeGlow, pal.sashBase, 15);
  buf.px(chest.x + 0.5, chest.y + 5, pal.eyeGlow, 15);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 22, 5, 0.66);
    drawSpectralAura(ctx, cx, bottomY - 28, time, {
      radiusX: isP2 ? 34 : 25,
      radiusY: 28,
      primaryColor: '#991b1b',
      secondaryColor: '#fb923c',
      coreColor: '#fef08a',
      particleStyle: 'embers',
      particleCount: isP2 ? 9 : 5,
      phase2: isP2,
    });
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack && !isShieldBash && !isShieldGuard) {
    drawWeaponSmearArc(ctx, cx + e.facing * 6, bottomY - 28, e.facing, {
      radiusX: 38,
      radiusY: 32,
      startAngle: combo === 1 ? 0.55 : -1.95,
      endAngle: combo === 1 ? -1.4 : 0.6,
      anticlockwise: combo === 1,
      rimColor: '#1f0707',
      trailColor: '#dc2626',
      glowColor: '#fb923c',
      coreColor: '#fef08a',
      emberColor: '#fde047',
      thickness: isP2 ? 10 : 8,
      time,
    });
  }

  return { topY: bottomY + head.y - 9 };
}

// ============================================================================
// 6. CỔ THỤ THÀNH TINH – MỘC VƯƠNG THẦN MỘC (~74px tall)
//    Blasphemous Ref 3 & 4 inspired hunched gnarled banyan deity
// ============================================================================

function renderMocVuong(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const isP2 = Boolean(e.phase2Triggered);
  const pal = isP2 ? MOC_VUONG_P2_PAL : MOC_VUONG_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const walk = getWalkCycle(e, time, 5.2);
  const breath = Math.sin(time * 2.4 + e.animTime) * 1.1;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';

  const isInhale =
    move === 'mv_inhale' ||
    (move === 'mv_ash_breath' && ((e.inhaleTimer ?? 0) > 0 || isWindup));
  const isExhale = move === 'mv_ash_breath' && isAttack;
  const isSkySlam = move === 'mv_sky_root_slam';
  const isCatapult = move === 'mv_root_catapult';
  const isErupt = move === 'mv_erupt_roots' || move === 'mv_vine_frenzy';
  const isCanopy = move === 'mv_canopy_vines';
  const isSwordFrenzy = move === 'mv_sword_frenzy' && (isWindup || isAttack);

  // Colossal hunched anatomy leaning forward +X
  let hipY = -25.0 + breath * 0.5 + collapse * 16.0;
  let torsoLeanX = 10.5 + collapse * 6.0; // massive hunched forward lean!
  let stride = walk * 7.5;
  let footLift = isSkySlam && (isWindup || isAttack) ? -5.0 : 0;

  let frontHand: Vec2 = { x: 24, y: -17 };
  let backHand: Vec2 = { x: 5, y: -19 };
  let frontClawAng = 0.55;
  let backClawAng = 0.95;

  if (e.state === 'dying') {
    torsoLeanX = 13.0;
    frontHand = { x: 22, y: -4 };
    backHand = { x: 4, y: -5 };
    frontClawAng = 1.2;
  } else if (e.state === 'staggered') {
    torsoLeanX = 3.0;
    hipY = -22.5;
    frontHand = { x: 18, y: -15 };
    backHand = { x: -4, y: -21 };
  } else if (isInhale) {
    // Chest-open inhale stance: hunched trunk pulls upright/back, branch-arms spread wide -X!
    torsoLeanX = 1.5;
    hipY = -27.0;
    frontHand = { x: -6, y: -44 };
    backHand = { x: -13, y: -42 };
    frontClawAng = -2.45;
    backClawAng = -2.65;
  } else if (isExhale) {
    torsoLeanX = 14.5;
    frontHand = { x: 18, y: -38 };
    backHand = { x: -6, y: -34 };
    frontClawAng = -0.35;
  } else if (isSkySlam) {
    torsoLeanX = isAttack ? 14.0 : 8.0;
    stride = 5.0;
    if (isWindup) {
      frontHand = { x: 14, y: -74 };
      backHand = { x: -2, y: -70 };
      frontClawAng = -1.45;
      backClawAng = -1.75;
    } else {
      frontHand = { x: 28, y: -4 };
      backHand = { x: 16, y: -5 };
      frontClawAng = 1.15;
      backClawAng = 1.25;
    }
  } else if (isCatapult) {
    torsoLeanX = isWindup ? 3.5 : 16.5;
    stride = 9.0;
    frontHand = isWindup ? { x: -6, y: -34 } : { x: 34, y: -28 };
    backHand = { x: -10, y: -30 };
    frontClawAng = isWindup ? -2.7 : 0.05;
  } else if (isErupt) {
    torsoLeanX = isWindup ? 4.5 : 13.5;
    if (isWindup) {
      frontHand = { x: 14, y: -74 };
      backHand = { x: -2, y: -72 };
      frontClawAng = -1.55;
      backClawAng = -1.65;
    } else {
      frontHand = { x: 26, y: -3 };
      backHand = { x: 15, y: -4 };
      frontClawAng = 1.25;
      backClawAng = 1.35;
    }
  } else if (isCanopy) {
    torsoLeanX = 6.0;
    frontHand = { x: 18, y: -75 };
    backHand = { x: 0, y: -74 };
    frontClawAng = -1.48;
    backClawAng = -1.65;
  } else if (move === 'mv_thorn_volley') {
    torsoLeanX = isWindup ? 5.0 : 13.0;
    frontHand = isWindup ? { x: -2, y: -42 } : { x: 30, y: -36 };
    backHand = { x: -4, y: -32 };
    frontClawAng = isWindup ? -2.2 : -0.05;
  } else if (isSwordFrenzy) {
    const alt = combo % 2 === 0;
    torsoLeanX = isWindup ? 6.0 : 14.0;
    stride = 7.0;
    if (isWindup) {
      frontHand = alt ? { x: 4, y: -68 } : { x: 4, y: -22 };
      frontClawAng = alt ? -2.1 : 1.1;
    } else {
      frontHand = alt ? { x: 32, y: -24 } : { x: 30, y: -52 };
      frontClawAng = alt ? 0.25 : -0.65;
    }
  } else if (isWindup) {
    torsoLeanX = 5.5;
    if (combo === 0) {
      // Wide low root sweep windup
      frontHand = { x: -6, y: -22 };
      frontClawAng = 2.4;
    } else {
      // Overhead double-claw slam windup
      frontHand = { x: 10, y: -74 };
      backHand = { x: -4, y: -68 };
      frontClawAng = -1.85;
      backClawAng = -1.95;
    }
  } else if (isAttack) {
    torsoLeanX = 14.5;
    stride = 7.5;
    if (combo === 0) {
      frontHand = { x: 32, y: -12 };
      frontClawAng = 0.35;
    } else {
      frontHand = { x: 28, y: -6 };
      backHand = { x: 18, y: -8 };
      frontClawAng = 1.05;
    }
  }

  const hip: Vec2 = { x: 0, y: hipY };
  const chest: Vec2 = { x: torsoLeanX, y: hipY - 25.5 + breath * 0.5 };
  // Hunched head set slightly forward & tucked into massive bark shoulders
  const head: Vec2 = { x: chest.x + 7.5, y: chest.y - 7.5 };

  // 1. Splayed buttress root legs + 2-bone IK limbs planted on ground
  const bFootTarget: Vec2 = { x: -11 - stride * 0.65, y: footLift };
  const fFootTarget: Vec2 = { x: 11 + stride * 0.65, y: footLift * 0.5 };

  const bAnkle = draw2BoneLimb(
    buf,
    { x: hip.x - 4, y: hip.y },
    bFootTarget,
    14.5,
    14.0,
    -1,
    4.6,
    3.6,
    2.6,
    darkenHex(pal.armorBase, 0.72),
    darkenHex(pal.armorHi, 0.72),
    pal.outline,
    7,
  );
  const fAnkle = draw2BoneLimb(
    buf,
    { x: hip.x + 4, y: hip.y },
    fFootTarget,
    14.5,
    14.0,
    -1,
    4.8,
    3.8,
    2.8,
    pal.armorBase,
    pal.armorHi,
    pal.armorDark,
    11,
  );

  // Splayed root feet planted firmly on the arena floor
  for (const [ax, ay, z] of [
    [bAnkle.x, bAnkle.y, 7],
    [fAnkle.x, fAnkle.y, 11],
  ] as const) {
    buf.drawTaperedLimb(ax, ay - 2, ax - 7, ay + 0.5, 2.3, 0.8, pal.armorDark, pal.armorBase, pal.outline, z);
    buf.drawTaperedLimb(ax, ay - 2, ax + 8, ay + 0.5, 2.5, 0.9, pal.armorBase, pal.armorHi, pal.outline, z);
    buf.drawTaperedLimb(ax, ay - 1, ax + 3, ay + 0.5, 1.8, 0.7, pal.armorBase, pal.armorHi, pal.outline, z);
  }

  // 2. Back elongated 2-bone clawed branch-arm
  const bSh: Vec2 = { x: chest.x - 5, y: chest.y + 1 };
  const bHandPos = draw2BoneLimb(
    buf,
    bSh,
    backHand,
    17.5,
    18.5,
    1,
    4.0,
    3.0,
    2.2,
    darkenHex(pal.armorBase, 0.72),
    darkenHex(pal.armorHi, 0.72),
    pal.outline,
    8,
  );
  buf.drawArticulatedWeapon(bHandPos, backClawAng, 'mong_vuot_re', pal, 1.25, 9);

  // 3. Massive gnarled anatomical split-bark torso leaning forward +X
  //    Back bark ridge + front rib-bark framing the glowing emerald-amber heart core!
  buf.drawTaperedLimb(hip.x - 3, hip.y, chest.x - 4, chest.y - 3, 7.2, 9.2, pal.armorBase, pal.armorHi, pal.armorDark, 12);
  buf.drawTaperedLimb(hip.x + 3, hip.y, chest.x + 4, chest.y - 2, 6.4, 8.2, pal.armorBase, pal.armorSpec, pal.armorDark, 13);

  // Glowing emerald-amber (Phase 2: violet-amber) heart core exposed in chest cavity
  const coreRadius = (isInhale ? 5.6 : 4.2) + Math.sin(time * (isP2 ? 11 : 5)) * 0.7;
  const coreX = chest.x + 2.5;
  const coreY = chest.y + 6.5;
  buf.disc(
    coreX,
    coreY,
    coreRadius,
    isP2 ? '#9333ea' : '#059669',
    isP2 ? '#f0abfc' : '#6ee7b7',
    pal.armorDark,
    14,
  );
  buf.disc(coreX + 0.5, coreY, coreRadius * 0.52, '#f59e0b', '#fef08a', '#b45309', 15);

  // Embedded ancient relic blade protruding from Mộc Vương's back bark
  if (!isSwordFrenzy) {
    buf.drawTaperedLimb(chest.x - 6, chest.y - 4, chest.x - 16, chest.y - 16, 1.2, 0.8, '#57534e', '#cbd5e1', '#1c1917', 14);
    buf.drawTaperedLimb(chest.x - 14, chest.y - 14, chest.x - 18, chest.y - 12, 0.9, 0.9, pal.trimBase, pal.trimHi, pal.trimDark, 14);
  }

  // Phase 2: cursed violet-amber flames on bark shoulders & antlers
  if (isP2) {
    const fl = Math.sin(time * 16) * 1.4;
    buf.disc(chest.x - 7, chest.y - 5 + fl * 0.4, 2.5, '#a855f7', '#fef08a', '#581c87', 15);
    buf.disc(chest.x + 6, chest.y - 7 - fl * 0.4, 2.4, '#c026d3', '#fde047', '#581c87', 15);
  }

  // 4. Antlered crown `'banyan_antlers'` + expanded colossal gnarled antlers (~74px total height)
  buf.drawDaiVietHead(head, 'banyan_antlers', pal, time, 16);
  buf.drawTaperedLimb(head.x - 3, head.y - 7, head.x - 12, head.y - 20, 2.0, 0.7, pal.armorBase, pal.armorHi, pal.armorDark, 15);
  buf.drawTaperedLimb(head.x + 1, head.y - 8, head.x - 2, head.y - 22, 1.8, 0.6, pal.armorBase, pal.armorSpec, pal.armorDark, 15);
  buf.drawTaperedLimb(head.x + 4, head.y - 7, head.x + 13, head.y - 19, 1.8, 0.7, pal.armorBase, pal.armorHi, pal.armorDark, 16);

  if (isInhale || isExhale) {
    buf.disc(head.x + 4, head.y + 2, 2.6, '#ea580c', '#fef08a', '#7c2d12', 17);
  }

  // 5. Front elongated 2-bone clawed branch-arm (`mong_vuot_re` or wrenched relic greatsword)
  const fSh: Vec2 = { x: chest.x + 4.5, y: chest.y + 1 };
  buf.disc(fSh.x, fSh.y, 4.4, pal.armorBase, pal.armorSpec, pal.armorDark, 17);
  const fHandPos = draw2BoneLimb(
    buf,
    fSh,
    frontHand,
    18.5,
    19.5,
    1,
    4.5,
    3.4,
    2.4,
    pal.armorBase,
    pal.armorSpec,
    pal.armorDark,
    17,
  );
  if (isSwordFrenzy) {
    buf.drawArticulatedWeapon(fHandPos, frontClawAng, 'truong_kiem', pal, 1.85, 19);
  } else {
    buf.drawArticulatedWeapon(fHandPos, frontClawAng, 'mong_vuot_re', pal, 1.4, 19);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 32, 6.5, 0.66);
    drawSpectralAura(ctx, cx, bottomY - 38, time, {
      radiusX: isP2 ? 48 : 38,
      radiusY: isP2 ? 46 : 38,
      primaryColor: isP2 ? '#9333ea' : '#047857',
      secondaryColor: isP2 ? '#f59e0b' : '#34d399',
      coreColor: isP2 ? '#fef08a' : '#d1fae5',
      particleStyle: 'leaves',
      particleCount: isP2 ? 11 : 7,
      phase2: isP2,
    });
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack && (move === 'mv_root_combo' || isSwordFrenzy)) {
    drawWeaponSmearArc(ctx, cx + e.facing * 10, bottomY - 32, e.facing, {
      radiusX: isSwordFrenzy ? 52 : 44,
      radiusY: move === 'mv_root_combo' && combo === 0 ? 15 : 38,
      startAngle: -1.85,
      endAngle: 0.58,
      rimColor: isP2 ? '#1e0836' : '#0a1f16',
      trailColor: isP2 ? '#9333ea' : '#059669',
      glowColor: isP2 ? '#f0abfc' : '#f59e0b',
      coreColor: '#ffffff',
      emberColor: isP2 ? '#fde047' : '#6ee7b7',
      thickness: isSwordFrenzy ? 11 : 9,
      time,
    });
  }

  return { topY: bottomY + head.y - 22 };
}

// ============================================================================
// 7. HẮC THẠCH ĐẠI TƯỚNG (~60px tall)
//    Colossal mossy blue-stone Đại Việt general statue + Đại Đao Đá greatsword
// ============================================================================

function renderHacThachDaiTuong(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const pal = HAC_THACH_DAI_TUONG_PAL;
  const move: string = e.bossMove ?? '';
  const collapse = getCollapseT(e);
  const isStuck = (e.stuckInWallTimer ?? 0) > 0;
  const walk = isStuck ? 0 : getWalkCycle(e, time, 4.8);
  const breath = Math.sin(time * 2.2 + e.animTime) * 0.45;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isRecover = e.state === 'recover';
  const isP2 = Boolean(e.phase2Triggered);

  let hipY = -23.0 + breath + collapse * 14.0;
  let leanX = 1.2 + collapse * 5.0;
  let stride = walk * 6.0;
  let backLift = 0;
  let frontLift = 0;
  let backFootOverride: Vec2 | null = null;
  let frontFootOverride: Vec2 | null = null;

  let frontHand: Vec2 = { x: 11, y: -33 };
  let backHand: Vec2 = { x: 4, y: -32 };
  let swordAngle = -0.58;

  if (e.state === 'dying') {
    frontHand = { x: 12, y: -10 };
    backHand = { x: -2, y: -14 };
    swordAngle = 1.35;
  } else if (isStuck) {
    // Unmistakable blade-jammed-into-ground/wall struggling pose!
    const strain = Math.sin(time * 28) * 0.9;
    leanX = 5.4 + strain * 0.7;
    hipY = -19.8 + Math.abs(strain) * 0.4;
    backFootOverride = { x: -8.5, y: 0 };
    frontFootOverride = { x: 7.5, y: 0 };
    frontHand = { x: 15.5 + strain * 0.5, y: -24.5 };
    backHand = { x: 12.0 + strain * 0.5, y: -27.5 };
    swordAngle = 0.56 + strain * 0.03;
  } else if (e.state === 'staggered') {
    leanX = -3.8;
    hipY = -20.5;
    frontHand = { x: 5, y: -26 };
    backHand = { x: -8, y: -30 };
    swordAngle = 0.92;
  } else if (move === 'htdt_stone_sweep') {
    if (isWindup) {
      leanX = -4.0;
      hipY = -22.2;
      stride = 4.5;
      frontHand = { x: -5, y: -29 };
      backHand = { x: -9, y: -32 };
      swordAngle = -2.42;
    } else if (isAttack) {
      leanX = 5.2;
      hipY = -21.5;
      stride = 7.5;
      frontHand = { x: 17, y: -31 };
      backHand = { x: 11, y: -32 };
      swordAngle = 0.14;
    } else if (isRecover) {
      leanX = 3.2;
      frontHand = { x: 14, y: -26 };
      backHand = { x: 7, y: -28 };
      swordAngle = 0.45;
    }
  } else if (move === 'htdt_earth_stomp') {
    if (isWindup) {
      // Heavy windup: knee raised high, torso leaning back, greatsword hoisted overhead
      leanX = -2.6;
      hipY = -24.5;
      frontLift = -11.5;
      frontFootOverride = { x: 6.5, y: -11.5 };
      backFootOverride = { x: -4.0, y: 0 };
      frontHand = { x: 3, y: -54 };
      backHand = { x: -2, y: -52 };
      swordAngle = -1.78;
    } else if (isAttack) {
      // Crushing stomp impact: front foot slams floor, body drops low, blade slammed down
      leanX = 4.4;
      hipY = -19.5;
      frontFootOverride = { x: 8.5, y: 0 };
      backFootOverride = { x: -6.5, y: 0 };
      frontHand = { x: 15, y: -20 };
      backHand = { x: 9, y: -22 };
      swordAngle = 0.78;
    } else if (isRecover) {
      leanX = 2.8;
      hipY = -21.0;
      frontHand = { x: 13, y: -24 };
      backHand = { x: 6, y: -26 };
      swordAngle = 0.62;
    }
  } else if (move === 'htdt_mountain_charge') {
    if (isWindup) {
      leanX = -3.2;
      hipY = -21.2;
      backFootOverride = { x: -7.5, y: 0 };
      frontFootOverride = { x: 4.5, y: 0 };
      frontHand = { x: 2, y: -31 };
      backHand = { x: -5, y: -33 };
      swordAngle = -0.15;
    } else if (isAttack) {
      // Leaned forward horizontal greatsword ram charge
      leanX = 6.8;
      hipY = -20.5;
      stride = 8.5;
      frontHand = { x: 18, y: -30 };
      backHand = { x: 11, y: -31 };
      swordAngle = 0.04;
    }
  } else if (isWindup) {
    leanX = -3.4;
    frontHand = { x: -4, y: -48 };
    backHand = { x: -7, y: -44 };
    swordAngle = -2.18;
  } else if (isAttack) {
    leanX = 5.0;
    stride = 7.5;
    frontHand = { x: 16, y: -28 };
    backHand = { x: 10, y: -30 };
    swordAngle = 0.22;
  }

  const hip: Vec2 = { x: leanX * 0.28, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 17.5 };
  const head: Vec2 = { x: chest.x + 1.0, y: chest.y - 9.0 };

  renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: backFootOverride ?? { x: -4.8 - stride * 0.75, y: backLift },
      frontFoot: frontFootOverride ?? { x: 5.2 + stride * 0.75, y: frontLift },
      backHand,
      frontHand,
      thighLen: 12.2,
      shinLen: 12.2,
      upperArmLen: 9.2,
      foreArmLen: 9.2,
      thighR: 3.1,
      shinR: 2.5,
      armR: 2.4,
      hipHalfW: 5.0,
      chestHalfW: 6.4,
      armoredTorso: true,
      headgear: 'mu_tru',
      frontWeapon: 'truong_dao',
      frontWeaponAngle: swordAngle,
      frontWeaponScale: 1.48,
      robeDrop: 10.5,
      robeSpread: 2.8,
      tatteredRobe: true,
      hasCape: false,
    },
    pal,
    time,
    0,
  );

  // Colossal heavy stone blade thickening & carved runes for Đại Đao Đá
  const fShoulder = { x: chest.x + 2.2, y: chest.y };
  const fArm = solve2BoneIK(fShoulder, frontHand, 9.2, 9.2, 1);
  const swUx = Math.cos(swordAngle);
  const swUy = Math.sin(swordAngle);
  const swNx = -swUy;
  const swNy = swUx;
  const bladeBase = { x: fArm.end.x + swUx * 5.0, y: fArm.end.y + swUy * 5.0 };
  const bladeTip = { x: fArm.end.x + swUx * 28.0, y: fArm.end.y + swUy * 28.0 };
  buf.drawTaperedLimb(
    bladeBase.x + swNx * -1.1,
    bladeBase.y + swNy * -1.1,
    bladeTip.x,
    bladeTip.y,
    2.6,
    1.1,
    pal.armorBase,
    pal.armorSpec,
    pal.armorDark,
    19,
  );
  buf.drawTaperedLimb(
    bladeBase.x + swUx * 4,
    bladeBase.y + swUy * 4,
    bladeTip.x - swUx * 5,
    bladeTip.y - swUy * 5,
    0.75,
    0.45,
    pal.sashBase,
    pal.sashHi,
    pal.outline,
    20,
  );

  // Carved stone mũ trụ crest & broad stone pauldrons
  buf.drawTaperedLimb(head.x - 1, head.y - 5, head.x + 1, head.y - 11.5, 1.8, 0.7, pal.armorBase, pal.armorSpec, pal.armorDark, 18);
  buf.disc(chest.x + 3.0, chest.y + 0.5, 3.3, pal.armorBase, pal.armorSpec, pal.armorDark, 18);
  buf.disc(chest.x - 3.0, chest.y + 0.5, 2.8, darkenHex(pal.armorBase, 0.78), pal.armorHi, pal.armorDark, 9);

  // Pulsing black-blood roots & mossy wraps coiled around stone torso and shoulders
  const pulse = 0.5 + 0.5 * Math.sin(time * (isP2 ? 9 : 4.5));
  const veinCol = pulse > 0.55 ? pal.sashHi : pal.sashBase;
  buf.drawTaperedLimb(hip.x - 2.5, hip.y - 2, chest.x + 2.0, chest.y + 3, 1.0, 0.7, pal.sashBase, veinCol, pal.outline, 15);
  buf.drawTaperedLimb(chest.x - 3.0, chest.y + 2, chest.x + 3.5, chest.y + 8, 0.85, 0.55, '#171219', veinCol, pal.outline, 15);
  // Moss drape on left shoulder
  buf.drawTaperedLimb(chest.x - 3.5, chest.y - 1, chest.x - 5.5, chest.y + 6.5, 1.5, 0.7, pal.clothBase, pal.clothHi, pal.clothDark, 15);

  if (isStuck) {
    // Ground/wall stone rubble flecks around jammed greatsword tip
    buf.px(bladeTip.x - 2, bladeTip.y - 1, pal.armorSpec, 20);
    buf.px(bladeTip.x + 2, bladeTip.y - 2, pal.sashHi, 20);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 24, 5.5, 0.68);
    if (isP2 || isStuck) {
      drawSpectralAura(ctx, cx, bottomY - 30, time, {
        radiusX: isP2 ? 36 : 26,
        radiusY: 30,
        primaryColor: '#4c0519',
        secondaryColor: '#e11d48',
        coreColor: '#fda4af',
        particleStyle: 'embers',
        particleCount: isP2 ? 8 : 5,
        phase2: isP2,
      });
    }
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);

  if (variant === 'normal' && isAttack && move === 'htdt_stone_sweep') {
    drawWeaponSmearArc(ctx, cx + e.facing * 8, bottomY - 30, e.facing, {
      radiusX: 46,
      radiusY: 18,
      startAngle: -1.65,
      endAngle: 0.62,
      rimColor: '#120814',
      trailColor: '#881337',
      glowColor: '#f43f5e',
      coreColor: '#ffe4e6',
      emberColor: '#94a3b8',
      thickness: 10,
      time,
    });
  }

  return { topY: bottomY + head.y - 12 };
}

// ============================================================================
// 8. SƠN TINH – ĐỨC THÁNH TẢN VIÊN (~66px tall)
//    Ancient Đại Việt Mountain Deity with Thần Trượng Tản Viên & 5 cutscene poses
// ============================================================================

function renderSonTinh(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const buf = getBuf();
  const poseState = e.sonTinhPose ?? null;
  const isLucid = poseState === 'kneel_lucid' || poseState === 'dissolve';
  const pal = isLucid ? SON_TINH_LUCID_PAL : SON_TINH_PAL;
  const move: string = e.bossMove ?? '';
  const combo = e.comboSwingIndex ?? 0;
  const collapse = getCollapseT(e);
  const isP2 = Boolean(e.phase2Triggered);

  const isHoverPose =
    poseState === 'hover_vortex' ||
    move === 'st_headwater_vortex' ||
    ((move === 'st_heaven_sunder' || (move === 'st_tan_vien_combo' && combo === 2)) &&
      (e.state === 'windup' || e.state === 'attack'));
  const walk = isHoverPose || poseState ? 0 : getWalkCycle(e, time, 6.0);
  const breath = Math.sin(time * 2.5 + e.animTime) * 0.6;
  const hover = poseState === 'hover_vortex' || move === 'st_headwater_vortex'
    ? -8.5 + Math.sin(time * 5.2) * 2.4
    : isHoverPose && e.state === 'windup'
      ? -5.5
      : 0;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';

  let hipY = -25.5 + breath + hover + collapse * 14.5;
  let leanX = 0.8 + collapse * 5.0;
  let stride = walk * 7.5;
  let footLift = isHoverPose ? -5.0 : 0;
  let backFootOverride: Vec2 | null = null;
  let frontFootOverride: Vec2 | null = null;
  let headOffset: Vec2 = { x: 1.0, y: -9.8 };

  let frontHand: Vec2 = { x: 13, y: -36 };
  let backHand: Vec2 = { x: -7, y: -33 };
  let staffAngle = -0.52;

  if (poseState === 'kneel_agony') {
    // Dropped to both knees, head bowed in pain, both hands clutching cracked chest
    const convulse = Math.sin(time * 18) * 0.7;
    hipY = -12.5 + Math.abs(convulse) * 0.3;
    leanX = 3.2 + convulse * 0.5;
    backFootOverride = { x: -9.5, y: 0 };
    frontFootOverride = { x: -2.0, y: 0 };
    headOffset = { x: 4.5, y: -5.2 };
    frontHand = { x: leanX + 3.0, y: hipY - 11.5 };
    backHand = { x: leanX - 0.5, y: hipY - 12.0 };
    staffAngle = 1.48;
  } else if (poseState === 'roar_rise') {
    // Rising upright, arms thrown open & head tilted back roaring as eyes ignite
    hipY = -26.5;
    leanX = -2.8;
    backFootOverride = { x: -6.5, y: 0 };
    frontFootOverride = { x: 6.5, y: 0 };
    headOffset = { x: -2.6, y: -10.8 };
    frontHand = { x: 16, y: -40 };
    backHand = { x: -14, y: -42 };
    staffAngle = -0.95;
  } else if (poseState === 'hover_vortex') {
    // Levitating with staff held high channeling swirling black-lightning stone storm
    leanX = -0.8;
    footLift = -6.0;
    stride = 2.5;
    frontHand = { x: 8, y: -62 };
    backHand = { x: -9, y: -46 };
    staffAngle = -1.55;
  } else if (poseState === 'kneel_lucid' || poseState === 'dissolve') {
    // Post-battle kneeling pose with calm dignity & jade-gold spirit glow
    hipY = -13.0 + breath * 0.3;
    leanX = 1.8;
    backFootOverride = { x: -9.0, y: 0 };
    frontFootOverride = { x: 3.5, y: 0 };
    headOffset = { x: 2.8, y: -7.5 };
    frontHand = { x: 9.5, y: -25.5 };
    backHand = { x: 6.5, y: -27.5 };
    staffAngle = 1.54;
  } else if (e.state === 'dying') {
    frontHand = { x: 11, y: -12 };
    backHand = { x: -7, y: -16 };
    staffAngle = 1.32;
  } else if (e.state === 'staggered') {
    leanX = -3.8;
    hipY = -22.5;
    frontHand = { x: 8, y: -28 };
    backHand = { x: -10, y: -34 };
    staffAngle = 0.85;
  } else if (move === 'st_tan_vien_combo') {
    if (isWindup) {
      if (combo === 0) {
        // Sweep windup
        leanX = -3.4;
        frontHand = { x: -5, y: -32 };
        backHand = { x: -9, y: -34 };
        staffAngle = -2.38;
      } else if (combo === 1) {
        // Thrust windup
        leanX = -2.8;
        frontHand = { x: -4, y: -39 };
        backHand = { x: -9, y: -37 };
        staffAngle = 0.02;
      } else {
        // Leaping slam windup
        leanX = -1.5;
        footLift = -5.5;
        frontHand = { x: 4, y: -60 };
        backHand = { x: -4, y: -57 };
        staffAngle = -1.75;
      }
    } else if (isAttack) {
      if (combo === 0) {
        leanX = 4.8;
        stride = 8.0;
        frontHand = { x: 17, y: -36 };
        backHand = { x: 7, y: -35 };
        staffAngle = 0.16;
      } else if (combo === 1) {
        leanX = 6.2;
        stride = 9.0;
        frontHand = { x: 19, y: -39 };
        backHand = { x: 10, y: -39 };
        staffAngle = 0.02;
      } else {
        leanX = 5.2;
        hipY = -21.5;
        frontHand = { x: 16, y: -22 };
        backHand = { x: 9, y: -26 };
        staffAngle = 0.78;
      }
    }
  } else if (move === 'st_stone_pillars') {
    leanX = isWindup ? -2.2 : 3.6;
    hipY = isAttack ? -21.5 : -25.5;
    frontHand = isWindup ? { x: 7, y: -60 } : { x: 13, y: -22 };
    backHand = isWindup ? { x: -3, y: -56 } : { x: 8, y: -26 };
    staffAngle = isWindup ? -1.56 : 1.54;
  } else if (move === 'st_meteor_boulder') {
    leanX = isWindup ? -3.6 : 5.4;
    frontHand = isWindup ? { x: -4, y: -57 } : { x: 17, y: -42 };
    backHand = isWindup ? { x: -8, y: -55 } : { x: -8, y: -34 };
    staffAngle = isWindup ? -2.05 : -0.15;
  } else if (move === 'st_earth_rend') {
    leanX = isWindup ? -3.2 : 4.8;
    hipY = isWindup ? -26.0 : -21.0;
    frontHand = isWindup ? { x: 2, y: -60 } : { x: 16, y: -20 };
    backHand = isWindup ? { x: -4, y: -58 } : { x: 10, y: -24 };
    staffAngle = isWindup ? -1.95 : 0.72;
  } else if (move === 'st_black_thunder_wrath') {
    leanX = -1.6;
    frontHand = { x: 8, y: -61 };
    backHand = { x: -8, y: -38 };
    staffAngle = -1.56;
  } else if (move === 'st_tam_linh_phantoms') {
    leanX = isWindup ? -2.4 : 3.8;
    frontHand = isWindup ? { x: -4, y: -44 } : { x: 18, y: -42 };
    backHand = { x: -8, y: -35 };
    staffAngle = isWindup ? -1.2 : -0.04;
  } else if (move === 'st_headwater_vortex') {
    leanX = -0.8;
    frontHand = { x: 9, y: -62 + hover * 0.2 };
    backHand = { x: -9, y: -46 + hover * 0.2 };
    staffAngle = -1.54 + Math.sin(time * 12) * 0.14;
  } else if (move === 'st_heaven_sunder') {
    if (isWindup) {
      leanX = -3.4;
      footLift = -6.0;
      frontHand = { x: -2, y: -62 };
      backHand = { x: -7, y: -58 };
      staffAngle = -2.22;
    } else if (isAttack) {
      leanX = 6.2;
      hipY = -21.0;
      stride = 8.5;
      frontHand = { x: 18, y: -22 };
      backHand = { x: 11, y: -25 };
      staffAngle = 0.65;
    }
  } else if (isWindup) {
    leanX = -2.8;
    frontHand = { x: -3, y: -54 };
    staffAngle = -2.0;
  } else if (isAttack) {
    leanX = 5.0;
    stride = 7.5;
    frontHand = { x: 17, y: -36 };
    staffAngle = 0.2;
  }

  const hip: Vec2 = { x: leanX * 0.25, y: hipY };
  const chest: Vec2 = { x: leanX, y: hipY - 19.0 };
  const head: Vec2 = { x: chest.x + headOffset.x, y: chest.y + headOffset.y };
  const speedTrail = Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025));

  renderArticulatedHumanoid(
    buf,
    {
      hip,
      chest,
      head,
      backFoot: backFootOverride ?? { x: -4.8 - stride * 0.78, y: footLift },
      frontFoot: frontFootOverride ?? { x: 5.8 + stride * 0.78, y: footLift * 0.6 },
      backHand,
      frontHand,
      thighLen: 12.8,
      shinLen: 12.8,
      upperArmLen: 9.8,
      foreArmLen: 9.8,
      thighR: 2.75,
      shinR: 2.15,
      armR: 2.1,
      hipHalfW: 4.5,
      chestHalfW: 5.8,
      armoredTorso: true,
      headgear: 'long_vuong_crown',
      frontWeapon: 'hoa_kich',
      frontWeaponAngle: staffAngle,
      frontWeaponScale: 1.38,
      robeDrop: 12.5,
      robeSpread: 3.5,
      tatteredRobe: true,
      hasCape: true,
      capeLength: 34,
      capeSpeed: isP2 ? 7.8 : 4.8,
    },
    pal,
    time,
    speedTrail,
  );

  // Royal Đại Việt Bình Thiên / Mũ Tản Viên horned mountain crest & brass brow tablet
  buf.rect(head.x - 4.5, head.y - 7.5, 9.5, 1.5, pal.trimHi, 18);
  buf.px(head.x + 4.5, head.y - 6.0, pal.eyeGlow, 18);
  buf.drawTaperedLimb(head.x - 2, head.y - 6, head.x - 6.5, head.y - 13.5, 1.4, 0.55, pal.trimBase, pal.trimHi, pal.trimDark, 18);
  buf.drawTaperedLimb(head.x + 2, head.y - 6, head.x + 6.5, head.y - 13.0, 1.4, 0.55, pal.trimBase, pal.trimHi, pal.trimDark, 18);

  // Glowing Hắc Linh / Lucid Jade-Gold cracks across chest & front arm
  const pulse =
    poseState === 'kneel_agony'
      ? 0.5 + 0.5 * Math.sin(time * 18)
      : 0.5 + 0.5 * Math.sin(time * (isP2 ? 10 : 5));
  const veinMain = isLucid ? '#34d399' : pulse > 0.5 ? pal.sashHi : pal.sashBase;
  const veinCore = isLucid ? '#fef08a' : '#f5d0fe';
  buf.drawTaperedLimb(chest.x - 1.5, chest.y + 3, chest.x + 2.5, chest.y + 8, 0.9, 0.6, veinMain, veinCore, pal.outline, 15);
  buf.drawTaperedLimb(chest.x + 2.5, chest.y + 3, chest.x - 1.0, chest.y + 9, 0.75, 0.5, veinMain, veinCore, pal.outline, 15);
  buf.disc(chest.x + 1.0, chest.y + 5.5, 1.9, veinMain, veinCore, pal.armorDark, 15);

  // Ornate sun/mountain ring finial near head of Thần Trượng Tản Viên
  const fSh = { x: chest.x + 2.2, y: chest.y };
  const fArm = solve2BoneIK(fSh, frontHand, 9.8, 9.8, 1);
  const stUx = Math.cos(staffAngle);
  const stUy = Math.sin(staffAngle);
  const stHead = { x: fArm.end.x + stUx * 26.5, y: fArm.end.y + stUy * 26.5 };
  buf.disc(stHead.x, stHead.y, 2.2, pal.trimBase, pal.trimHi, pal.trimDark, 20);
  buf.px(stHead.x, stHead.y, veinCore, 20);

  // Upward spirit shimmer motes during 'dissolve'
  if (poseState === 'dissolve') {
    for (let m = 0; m < 10; m++) {
      const cycle = (time * 1.4 + m * 0.13) % 1;
      const mx = chest.x - 9 + (m % 5) * 4.5 + Math.sin(time * 6 + m) * 1.8;
      const my = hip.y + 4 - cycle * 38;
      buf.px(mx, my, m % 2 === 0 ? '#34d399' : '#fef08a', 20);
    }
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (variant === 'normal' && e.state !== 'dying') {
    drawGroundedShadow(
      ctx,
      cx,
      bottomY + 1,
      isHoverPose ? 15 : 23,
      isHoverPose ? 3.5 : 5,
      isHoverPose ? 0.34 : 0.64,
    );
    drawSpectralAura(ctx, cx, bottomY - 34 + hover, time, {
      radiusX: isP2 ? 38 : 28,
      radiusY: isP2 ? 38 : 30,
      primaryColor: isLucid ? '#059669' : '#581c87',
      secondaryColor: isLucid ? '#fde047' : '#c084fc',
      coreColor: isLucid ? '#ecfdf5' : '#f5d0fe',
      particleStyle: isLucid ? 'wisps' : 'lightning',
      particleCount: isLucid ? 7 : isP2 ? 9 : 5,
      phase2: isP2 && !isLucid,
    });
  }

  if (poseState === 'dissolve') {
    const fadeAlpha = 0.58 + 0.25 * Math.sin(time * 4.2);
    ctx.save();
    ctx.globalAlpha *= fadeAlpha;
    buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);
    ctx.restore();
  } else {
    buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant);
  }

  if (
    variant === 'normal' &&
    isAttack &&
    (move === 'st_tan_vien_combo' || move === 'st_earth_rend' || move === 'st_heaven_sunder')
  ) {
    const isOverhead = move === 'st_earth_rend' || move === 'st_heaven_sunder' || combo === 2;
    drawWeaponSmearArc(ctx, cx + e.facing * 8, bottomY - 34 + hover, e.facing, {
      radiusX: move === 'st_heaven_sunder' ? 50 : 44,
      radiusY: isOverhead ? 38 : 14,
      startAngle: isOverhead ? -1.95 : -1.5,
      endAngle: isOverhead ? 0.62 : 0.52,
      rimColor: '#160624',
      trailColor: '#7e22ce',
      glowColor: '#e879f9',
      coreColor: '#fef08a',
      emberColor: '#c084fc',
      thickness: move === 'st_heaven_sunder' ? 11 : 9,
      time,
    });
  }

  return { topY: bottomY + head.y - 14 };
}

// ============================================================================
// PUBLIC DISPATCHER
// ============================================================================

export function renderAct2BossHumanoid(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant = 'normal',
): { topY: number } {
  switch (e.type) {
    case 'tran_hac_thuy':
      return renderTranHacThuy(ctx, e, time, variant);
    case 'thuy_tinh':
      return renderThuyTinh(ctx, e, time, variant);
    case 'mac_thanh_am':
      return renderMacThanhAm(ctx, e, time, variant);
    case 'chu_xich_viem':
      return renderChuXichViem(ctx, e, time, variant);
    case 'ly_thiet_y':
      return renderLyThietY(ctx, e, time, variant);
    case 'moc_vuong':
      return renderMocVuong(ctx, e, time, variant);
    case 'hac_thach_dai_tuong':
      return renderHacThachDaiTuong(ctx, e, time, variant);
    case 'son_tinh':
      return renderSonTinh(ctx, e, time, variant);
    default:
      return { topY: Math.round(e.y) };
  }
}

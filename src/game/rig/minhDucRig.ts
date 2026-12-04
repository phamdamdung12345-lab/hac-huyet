import {
  HumanoidPalette,
  HumanoidPixelBuffer,
  Vec2,
  solve2BoneIK,
} from './blasphemousHumanoid';

export interface MinhDucRenderOpts {
  state?: string;
  time: number;
  animTime?: number;
  vx?: number;
  comboStep?: number;
  hurtFlash?: boolean;
  alpha?: number;
}

/**
 * Shared 1:1 native-pixel offscreen buffer (~34-35px character height, matching Player)
 * for Quan Võ Minh Đức (both Đền Tản Viên Hub NPC & Summoned Companion).
 */
const minhDucBuffer = new HumanoidPixelBuffer(96, 80, 48, 72);

/**
 * Authentic 16th-century Hậu Lê Đại Việt martial officer palette:
 * dark-indigo chiến bào giao lĩnh, gold-embroidered cloud lapel,
 * crimson-gold waist sash, and slate-iron vambraces / mũ võ quan.
 */
const MINH_DUC_PALETTE: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#7a5440',
  skinBase: '#c99a7a',
  skinHi: '#ebd0b5',
  clothDark: '#121c30',
  clothBase: '#1c2a44',
  clothHi: '#2c4266',
  armorDark: '#2c3544',
  armorBase: '#58667a',
  armorHi: '#8a9bb3',
  armorSpec: '#cad8eb',
  trimDark: '#7a561a',
  trimBase: '#b8882e',
  trimHi: '#f5cf6e',
  sashBase: '#a31c24',
  sashHi: '#e83b44',
  steelDark: '#475973',
  steelBase: '#a8c4e0',
  steelHi: '#f0f7ff',
  eyeColor: '#fde047',
  eyeGlow: '#fff7cc',
};

const BOOT_DARK = '#111622';
const BOOT_BASE = '#1e2738';
const BOOT_HI = '#33425c';

const SCABBARD_DARK = '#1c0c08';
const SCABBARD_BASE = '#3b1912';
const SCABBARD_HI = '#612d21';

const JADE_BUCKLE = '#34d399';

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Renders Quan Võ Minh Đức (Xứ Hà Bắc) on a strict 1:1 Blasphemous-grade
 * articulated humanoid skeletal rig (~34-35px tall).
 * Shared identically by both Đền Tản Viên NPC and Summoned Companion.
 */
export function renderMinhDucHumanoid(
  ctx: CanvasRenderingContext2D,
  x: number,
  bottomY: number,
  facing: 1 | -1,
  opts: MinhDucRenderOpts,
): void {
  const buf = minhDucBuffer;
  buf.clear();

  const state = opts.state ?? 'idle';
  const time = opts.time;
  const animTime = opts.animTime ?? time;
  const vx = opts.vx ?? 0;
  const comboStep = opts.comboStep ?? 0;
  const pal = MINH_DUC_PALETTE;

  const isAttack = state === 'attack';
  const isCast = state === 'cast';
  const isDeflect = state === 'deflect' || state === 'guard';
  const isDodge = state === 'dodge' || state === 'dash';
  const isHurt = state === 'hurt';
  const isSummoning = state === 'summoning';
  const isPensive = state === 'pensive';
  const isMoving =
    !isAttack &&
    !isCast &&
    !isDeflect &&
    !isDodge &&
    !isHurt &&
    !isPensive &&
    (Math.abs(vx) > 8 || state === 'engage' || state === 'walk');

  // --- 1. SKELETAL KINEMATICS (strict 1:1 pixel space, Y- is up, +X is facing) ---
  const breath = Math.sin(time * 2.7) * 0.6;
  const stridePhase = animTime * 10.5;
  const strideSin = isMoving ? Math.sin(stridePhase) : 0;
  const strideCos = isMoving ? Math.cos(stridePhase) : 1;

  let hipY = -14.2;
  let hipX = 0;
  let torsoLeanX = 0.6;
  let chestDropY = 0;
  let headShiftX = 0.4;
  let headDropY = 0;

  // Foot targets in local coords (ground = 0, soles at y = -1)
  let frontFootTarget: Vec2 = { x: 2.2, y: -1.2 };
  let backFootTarget: Vec2 = { x: -2.4, y: -1.2 };

  // Hand targets relative to chest/hip & sword angle (0 = +X, PI/2 = down, -PI/2 = up)
  let frontHandOffset: Vec2 = { x: 5.2, y: 5.4 };
  let backHandOffset: Vec2 = { x: -3.2, y: 6.2 };
  let swordAngle = 0.48; // Calm officer carry pointing forward-downward
  let scabbardAngleOffset = 0;

  if (isDodge) {
    // Low dashing lean forward, knees bent, trường kiếm swept trailing back
    hipY = -12.0;
    hipX = 1.2;
    torsoLeanX = 4.2;
    chestDropY = 1.2;
    headShiftX = 1.2;
    headDropY = 0.6;
    frontFootTarget = { x: 5.5, y: -1.2 };
    backFootTarget = { x: -6.2, y: -2.2 };
    frontHandOffset = { x: -4.2, y: 4.5 };
    backHandOffset = { x: 4.0, y: 4.2 };
    swordAngle = 2.65;
    scabbardAngleOffset = -0.25;
  } else if (isHurt) {
    // Recoil lean backward
    hipY = -13.6;
    torsoLeanX = -2.4;
    headShiftX = -1.2;
    frontFootTarget = { x: 2.8, y: -1.2 };
    backFootTarget = { x: -3.2, y: -1.2 };
    frontHandOffset = { x: 3.5, y: 3.0 };
    backHandOffset = { x: -4.0, y: 3.5 };
    swordAngle = -0.35;
  } else if (isDeflect) {
    // Guard / Deflect poise: lowered wide stance, blade held diagonally across chest, off-hand bracing
    hipY = -12.6;
    torsoLeanX = 1.6;
    chestDropY = 0.5;
    frontFootTarget = { x: 4.2, y: -1.2 };
    backFootTarget = { x: -4.4, y: -1.2 };
    frontHandOffset = { x: 4.8, y: 1.6 };
    backHandOffset = { x: 3.2, y: 2.4 };
    swordAngle = -0.88;
  } else if (isCast) {
    // Cast raise: commanding upright poise, trường kiếm raised skyward, off-hand channeling forward-up
    hipY = -14.4;
    torsoLeanX = -0.4;
    chestDropY = -0.5;
    frontFootTarget = { x: 2.6, y: -1.2 };
    backFootTarget = { x: -2.8, y: -1.2 };
    frontHandOffset = { x: 4.4, y: -3.8 };
    backHandOffset = { x: 5.8, y: -0.6 };
    swordAngle = -1.42;
  } else if (isAttack) {
    // Combo 1 / Combo 2 slash swing over ~0.34s cycle
    const swingT = clamp((animTime % 0.36) / 0.32, 0, 1);
    const ease = swingT * swingT * (3 - 2 * swingT);
    const isCombo2 = comboStep % 2 === 1;

    hipY = -13.2;
    torsoLeanX = isCombo2 ? lerp(0.5, 3.0, ease) : lerp(-1.2, 3.6, ease);
    chestDropY = 0.4;
    frontFootTarget = { x: lerp(3.0, 5.4, ease), y: -1.2 };
    backFootTarget = { x: -4.4, y: -1.2 };

    if (!isCombo2) {
      // Combo 1: Overhead-to-low diagonal cleave
      const handAng = lerp(-1.85, 0.55, ease);
      frontHandOffset = {
        x: 2.0 + Math.cos(handAng) * 5.8,
        y: 1.5 + Math.sin(handAng) * 5.8,
      };
      backHandOffset = { x: -3.8, y: 4.8 };
      swordAngle = lerp(-1.95, 0.62, ease);
    } else {
      // Combo 2: Low-to-high rising diagonal slash
      const handAng = lerp(0.95, -1.38, ease);
      frontHandOffset = {
        x: 2.2 + Math.cos(handAng) * 5.8,
        y: 1.5 + Math.sin(handAng) * 5.8,
      };
      backHandOffset = { x: -4.2, y: 3.6 };
      swordAngle = lerp(1.05, -1.45, ease);
    }
    scabbardAngleOffset = -0.18;
  } else if (isMoving) {
    // Walk / martial stride cycle
    const bob = Math.abs(strideSin) * 1.1;
    hipY = -14.2 - bob;
    torsoLeanX = 1.8;
    headShiftX = 0.6;

    const fLift = Math.max(0, strideCos) * 2.4;
    const bLift = Math.max(0, -strideCos) * 2.4;
    frontFootTarget = { x: strideSin * 4.8 + 0.4, y: -1.2 - fLift };
    backFootTarget = { x: -strideSin * 4.8 - 0.4, y: -1.2 - bLift };

    frontHandOffset = { x: 4.4 - strideSin * 1.2, y: 5.2 + strideCos * 0.6 };
    backHandOffset = { x: -2.4 + strideSin * 2.0, y: 5.8 };
    swordAngle = 0.58 - strideSin * 0.14;
    scabbardAngleOffset = Math.sin(stridePhase) * 0.08 - 0.1;
  } else if (isPensive) {
    // Contemplative Act 3 Thôn Nhỏ stance: slight bowed gaze, front hand resting on sheathed trường kiếm hilt at waist
    const slowBreath = Math.sin(time * 1.9) * 0.45;
    torsoLeanX = 0.9;
    chestDropY = 0.35 + slowBreath * 0.45;
    headShiftX = 0.9;
    headDropY = 0.85 + slowBreath * 0.5;
    frontFootTarget = { x: 2.0, y: -1.2 };
    backFootTarget = { x: -2.6, y: -1.2 };
    frontHandOffset = { x: 1.5, y: 7.4 + slowBreath * 0.2 };
    backHandOffset = { x: -2.8, y: 6.4 + slowBreath * 0.2 };
    swordAngle = 2.68;
    scabbardAngleOffset = 0.02;
  } else {
    // Idle breathing (or summoning poise)
    chestDropY = breath * 0.55;
    headDropY = breath * 0.65;
    frontHandOffset = { x: 5.0, y: 5.4 + breath * 0.3 };
    backHandOffset = { x: -3.0, y: 6.0 + breath * 0.25 };
    swordAngle = isSummoning ? 0.32 : 0.48 + breath * 0.03;
  }

  const hip: Vec2 = { x: hipX, y: hipY };
  const chest: Vec2 = { x: hip.x + torsoLeanX, y: hip.y - 9.4 + chestDropY };
  const headCenter: Vec2 = {
    x: chest.x + headShiftX,
    y: chest.y - 4.4 + headDropY,
  };

  // --- 2. SOLVE 2-BONE IK FOR LEGS & ARMS ---
  const backHip: Vec2 = { x: hip.x - 1.0, y: hip.y };
  const frontHip: Vec2 = { x: hip.x + 1.0, y: hip.y };
  const backLegIK = solve2BoneIK(backHip, backFootTarget, 7.2, 7.2, -1);
  const frontLegIK = solve2BoneIK(frontHip, frontFootTarget, 7.2, 7.2, -1);

  const backShoulder: Vec2 = { x: chest.x - 1.6, y: chest.y + 0.8 };
  const frontShoulder: Vec2 = { x: chest.x + 1.4, y: chest.y + 0.8 };
  const backHandTarget: Vec2 = {
    x: chest.x + backHandOffset.x,
    y: chest.y + backHandOffset.y,
  };
  const frontHandTarget: Vec2 = {
    x: chest.x + frontHandOffset.x,
    y: chest.y + frontHandOffset.y,
  };

  const backArmIK = solve2BoneIK(backShoulder, backHandTarget, 4.4, 4.4, 1);
  const frontArmIK = solve2BoneIK(frontShoulder, frontHandTarget, 4.4, 4.4, 1);

  // --- 3. RENDER LAYERED SILHOUETTE ONTO 1:1 BUFFER ---

  // 3a. Flowing dark-indigo chiến bào coat-tails behind legs (z = 6)
  const windSway = Math.sin(time * 4.2) * 0.9 - (isMoving ? 1.8 : 0) - (isDodge ? 3.2 : 0);
  buf.drawDrapedRobe(
    hip.x - 0.5,
    hip.y - 1.5,
    3.2,
    hip.x - 1.4 + windSway * 0.45,
    -4.8,
    4.6,
    pal.clothDark,
    pal.clothBase,
    '#0b111f',
    pal.trimBase,
    false,
    6,
  );

  // 3b. Back Leg (2-bone IK + dark martial boot, z = 7)
  buf.drawTaperedLimb(
    backHip.x,
    backHip.y,
    backLegIK.mid.x,
    backLegIK.mid.y,
    1.6,
    1.3,
    pal.clothDark,
    pal.clothBase,
    '#0a0f1c',
    7,
  );
  buf.drawTaperedLimb(
    backLegIK.mid.x,
    backLegIK.mid.y,
    backLegIK.end.x,
    backLegIK.end.y,
    1.25,
    1.1,
    BOOT_DARK,
    BOOT_BASE,
    '#07090f',
    7,
  );
  // Back boot toe
  buf.drawTaperedLimb(
    backLegIK.end.x - 0.4,
    backLegIK.end.y + 0.3,
    backLegIK.end.x + 1.8,
    backLegIK.end.y + 0.3,
    1.0,
    0.85,
    BOOT_DARK,
    BOOT_BASE,
    '#07090f',
    7,
  );

  // 3c. Back Arm + darkened iron vambrace (z = 8)
  buf.drawTaperedLimb(
    backShoulder.x,
    backShoulder.y,
    backArmIK.mid.x,
    backArmIK.mid.y,
    1.4,
    1.15,
    pal.clothDark,
    pal.clothBase,
    '#0a0f1c',
    8,
  );
  buf.drawTaperedLimb(
    backArmIK.mid.x,
    backArmIK.mid.y,
    backArmIK.end.x,
    backArmIK.end.y,
    1.15,
    1.0,
    pal.armorDark,
    pal.armorBase,
    '#141a24',
    8,
  );
  buf.disc(backArmIK.end.x, backArmIK.end.y, 1.0, pal.skinDark, pal.skinBase, pal.skinDark, 8);

  // 3d. Lacquer scabbard trailing behind hip (-X) with gold locket/chape & crimson cord (z = 10)
  const scabAng = 2.68 + scabbardAngleOffset;
  const scabStart: Vec2 = { x: hip.x - 1.0, y: hip.y - 0.8 };
  const scabEnd: Vec2 = {
    x: scabStart.x + Math.cos(scabAng) * 12.5,
    y: scabStart.y + Math.sin(scabAng) * 12.5,
  };
  buf.drawTaperedLimb(
    scabStart.x,
    scabStart.y,
    scabEnd.x,
    scabEnd.y,
    1.15,
    0.75,
    SCABBARD_BASE,
    SCABBARD_HI,
    SCABBARD_DARK,
    10,
  );
  buf.px(scabStart.x - 1, scabStart.y, pal.trimHi, 11);
  buf.px(scabEnd.x, scabEnd.y, pal.trimBase, 11);
  buf.px(scabStart.x, scabStart.y - 1, pal.sashHi, 11);

  // 3e. Front Leg (2-bone IK + crisp boot with gold cuff trim, z = 11)
  buf.drawTaperedLimb(
    frontHip.x,
    frontHip.y,
    frontLegIK.mid.x,
    frontLegIK.mid.y,
    1.7,
    1.35,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    11,
  );
  buf.drawTaperedLimb(
    frontLegIK.mid.x,
    frontLegIK.mid.y,
    frontLegIK.end.x,
    frontLegIK.end.y,
    1.35,
    1.15,
    BOOT_BASE,
    BOOT_HI,
    BOOT_DARK,
    11,
  );
  buf.px(frontLegIK.mid.x + 0.5, frontLegIK.mid.y + 1, pal.trimBase, 12);
  buf.drawTaperedLimb(
    frontLegIK.end.x - 0.3,
    frontLegIK.end.y + 0.3,
    frontLegIK.end.x + 2.1,
    frontLegIK.end.y + 0.3,
    1.05,
    0.9,
    BOOT_BASE,
    BOOT_HI,
    BOOT_DARK,
    11,
  );

  // 3f. Chiến bào giao lĩnh torso + gold cloud lapel + crimson-gold waist sash & jade-gold buckle (z = 12)
  buf.drawLamellarTorso(hip, chest, 3.2, 3.9, pal, false, 12);
  // Gold-embroidered cloud lapel highlights & jade-gold waist buckle
  buf.px(chest.x + 1, chest.y + 1, pal.trimHi, 13);
  buf.px(chest.x, chest.y + 2, pal.trimBase, 13);
  buf.px(chest.x - 1, chest.y + 3, pal.trimHi, 13);
  buf.px(hip.x + 1, hip.y - 1, pal.trimHi, 13);
  buf.px(hip.x, hip.y - 1, JADE_BUCKLE, 14);

  // 3g. Head & Mũ Võ Quan Chóp Đồng facing +X with glowing eye (z = 16)
  buf.drawDaiVietHead(headCenter, 'vo_quan_cap', pal, time, 16);

  // 3h. Front Arm (dark-indigo sleeve + iron vambrace + gold wrist trim) & Trường Kiếm (z = 18..20)
  buf.drawTaperedLimb(
    frontShoulder.x,
    frontShoulder.y,
    frontArmIK.mid.x,
    frontArmIK.mid.y,
    1.55,
    1.25,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    19,
  );
  // Gold-trimmed shoulder cap
  buf.disc(frontShoulder.x, frontShoulder.y, 1.5, pal.clothHi, pal.trimBase, pal.clothDark, 19);
  // Iron vambrace forearm
  buf.drawTaperedLimb(
    frontArmIK.mid.x,
    frontArmIK.mid.y,
    frontArmIK.end.x,
    frontArmIK.end.y,
    1.25,
    1.05,
    pal.armorBase,
    pal.armorSpec,
    pal.armorDark,
    19,
  );
  buf.px(frontArmIK.end.x - 0.5, frontArmIK.end.y - 0.5, pal.trimHi, 20);

  // Straight Đại Việt trường kiếm: sheathed with hand resting on hilt in 'pensive' state, drawn otherwise
  if (isPensive) {
    // Ornate gold crossguard & wrapped hilt extending forward from waist scabbard beneath hand
    const hiltBase: Vec2 = { x: scabStart.x + 1.2, y: scabStart.y - 0.4 };
    const hiltTip: Vec2 = { x: hiltBase.x + 3.6, y: hiltBase.y - 1.5 };
    buf.drawTaperedLimb(hiltBase.x, hiltBase.y, hiltTip.x, hiltTip.y, 1.05, 0.85, pal.sashBase, pal.trimBase, '#1a0c0a', 18);
    buf.px(hiltBase.x, hiltBase.y - 1, pal.trimHi, 19);
    buf.px(hiltBase.x, hiltBase.y + 1, pal.trimHi, 19);
    buf.px(hiltTip.x, hiltTip.y, pal.trimHi, 19);
  } else {
    buf.drawArticulatedWeapon(frontArmIK.end, swordAngle, 'truong_kiem', pal, 1.0, 18);
  }
  buf.disc(frontArmIK.end.x, frontArmIK.end.y, 1.15, pal.skinBase, pal.skinHi, pal.skinDark, 20);

  // --- 4. FINALIZE 1PX INK OUTLINE & BLIT ---
  const variant = opts.hurtFlash ? 'flash' : 'normal';
  if (opts.alpha !== undefined && opts.alpha !== 1) {
    ctx.save();
    ctx.globalAlpha *= opts.alpha;
    buf.finalizeAndBlit(ctx, x, bottomY, facing, variant);
    ctx.restore();
  } else {
    buf.finalizeAndBlit(ctx, x, bottomY, facing, variant);
  }
}

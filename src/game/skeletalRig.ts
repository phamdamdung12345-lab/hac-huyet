import {
  ENEMY_DEATH_COLLAPSE_SEC,
  ENEMY_DEATH_DURATION_SEC,
  RANGED_WEAPON_DEFINITIONS,
  WEAPON_DEFINITIONS,
  getWeaponAttackMoveSpec,
} from './constants';
import { EnemyEntity, PlayerState, SlashRenderStyle } from './types';

function getDeathCollapseProgress(stateTimer: number): number {
  const elapsed = Math.max(0, ENEMY_DEATH_DURATION_SEC - stateTimer);
  const t = Math.min(1, elapsed / ENEMY_DEATH_COLLAPSE_SEC);
  return t * t * (3 - 2 * t);
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface LegJoints {
  hip: Vec2;
  knee: Vec2;
  ankle: Vec2;
  toe: Vec2;
}

export interface ArmJoints {
  shoulder: Vec2;
  elbow: Vec2;
  hand: Vec2;
}

export interface WeaponSocket {
  x: number;
  y: number;
  angle: number; // radians, 0 = pointing right (+X), +PI/2 = pointing down (+Y), -PI/2 = pointing up (-Y)
  visible: boolean;
  scaleX?: number; // True 2D horizontal perspective projection cos(sweepTheta) during horizontal cuts & kinetic thrust stretch
}

export interface PlayerRigPose {
  // All coordinates are in local character space: origin (0, 0) = ground contact directly under feet center,
  // facing RIGHT (+X). Mirror X when facing === -1.
  hip: Vec2;
  chest: Vec2;
  shoulderBack: Vec2;
  shoulderFront: Vec2;
  neck: Vec2;
  head: Vec2;
  torsoAngle: number; // radians from vertical up (0 = upright, + = leaning forward)
  headAngle: number; // radians (0 = level, - = tilted back e.g. drinking, + = bowed)
  breathOffset: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  rightHandSocket: WeaponSocket; // Primary weapon mount
  offHandWeaponSocket: WeaponSocket | null; // Dual-wield left-hand weapon (e.g. Song Chùy Đồng Cổ)
  rangedSocket: WeaponSocket | null; // Active ranged weapon mount during rangedAimTimer (Bows / Arquebuses / Flintlock)
  leftHandSocket: WeaponSocket; // Off-hand mount (Bình Hồ Lô during drink)
  incenseSocket: WeaponSocket; // 3 glowing incense sticks held in right hand during 1.2s shrine offering
  plantedBlade: WeaponSocket | null; // Huyết Linh Đao planted upright in ground during incense offering
  heavyChargeGlow: number; // 0..1 crimson energy intensity during 0.65s Heavy Attack wind-up
  cloakLift: number; // Negative = hanging down, positive = whipping upward when falling
  ribbonLift: number;
  isKneeling: boolean;
  isDead: boolean;
  showDeflectGlint: boolean;
  somersaultAngle: number; // 0..2*PI forward rotation during 0.32s mid-air double jump somersault
  slashArc: {
    active: boolean;
    style: SlashRenderStyle;
    centerX: number;
    centerY: number;
    radius: number;
    radiusX?: number;
    radiusY?: number;
    tilt?: number;
    thrustLength?: number;
    progress?: number;
    startAngle: number;
    endAngle: number;
    anticlockwise: boolean;
    alpha: number;
    heavy: boolean;
    ultraHeavy?: boolean;
  } | null;
}

export interface VongHonRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  spearSocket: WeaponSocket;
}

export interface QuySaiRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  bladeSocket: WeaponSocket;
  isWindup: boolean;
  isAttack: boolean;
  isStaggered: boolean;
}

export interface CungThuRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  bowSocket: WeaponSocket;
  isDrawing: boolean;
  isStaggered: boolean;
}

export interface ManhBaRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  cauldron: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  ladleSocket: WeaponSocket;
  isWindup: boolean;
  isAttack: boolean;
  isSpinning: boolean;
  isPerilous: boolean;
  isStaggered: boolean;
  isPhase2: boolean;
  spinPhase: number;
}

const DEG = Math.PI / 180;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

// Forward Kinematics for a 2-segment limb measured from DOWNWARD vertical (+Y = 0 rad, +angle = forward/+X, -angle = backward/-X)
export function solveLegFK(
  hip: Vec2,
  thighLen: number,
  shinLen: number,
  thighAngle: number,
  kneeBend: number, // >= 0 bends knee naturally backward (shin rotates behind thigh)
  footLen = 4.5,
  footPitch = 0,
): LegJoints {
  const kneeX = hip.x + Math.sin(thighAngle) * thighLen;
  const kneeY = hip.y + Math.cos(thighAngle) * thighLen;
  const shinAngle = thighAngle - kneeBend;
  const ankleX = kneeX + Math.sin(shinAngle) * shinLen;
  const ankleY = kneeY + Math.cos(shinAngle) * shinLen;
  // Foot points forward (+X) in side-profile
  const toeX = ankleX + Math.cos(footPitch) * footLen;
  const toeY = ankleY + Math.sin(footPitch) * footLen;
  return {
    hip: { ...hip },
    knee: { x: kneeX, y: kneeY },
    ankle: { x: ankleX, y: ankleY },
    toe: { x: toeX, y: toeY },
  };
}

// Forward Kinematics for a 2-segment arm where 0 rad = pointing right (+X), +PI/2 = pointing down (+Y), -PI/2 = up (-Y)
export function solveArmFK(
  shoulder: Vec2,
  upperLen: number,
  foreLen: number,
  upperAngle: number,
  foreAngle: number,
): ArmJoints {
  const elbowX = shoulder.x + Math.cos(upperAngle) * upperLen;
  const elbowY = shoulder.y + Math.sin(upperAngle) * upperLen;
  const handX = elbowX + Math.cos(foreAngle) * foreLen;
  const handY = elbowY + Math.sin(foreAngle) * foreLen;
  return {
    shoulder: { ...shoulder },
    elbow: { x: elbowX, y: elbowY },
    hand: { x: handX, y: handY },
  };
}

// Clamp grounded legs so lowest foot touches y = 0 cleanly
function groundShiftY(backLeg: LegJoints, frontLeg: LegJoints): number {
  const lowest = Math.max(backLeg.ankle.y, backLeg.toe.y, frontLeg.ankle.y, frontLeg.toe.y);
  return -lowest;
}

function shiftLeg(leg: LegJoints, dy: number): LegJoints {
  return {
    hip: { x: leg.hip.x, y: leg.hip.y + dy },
    knee: { x: leg.knee.x, y: leg.knee.y + dy },
    ankle: { x: leg.ankle.x, y: leg.ankle.y + dy },
    toe: { x: leg.toe.x, y: leg.toe.y + dy },
  };
}

// --- PROTAGONIST (VÔ DANH KIẾM SĨ) 100% SIDE-PROFILE PROCEDURAL SKELETAL RIG ---
export function solvePlayerPose(
  p: Pick<
    PlayerState,
    | 'action'
    | 'vx'
    | 'vy'
    | 'onGround'
    | 'walkDist'
    | 'actionTimer'
    | 'actionDuration'
    | 'comboStep'
    | 'deflectTimer'
    | 'hasDrawnBlade'
  > &
    Partial<
      Pick<
        PlayerState,
        | 'somersaultTimer'
        | 'somersaultDuration'
        | 'equippedWeapon'
        | 'equippedRanged'
        | 'rangedAimTimer'
      >
    >,
  time: number,
): PlayerRigPose {
  const thighLen = 8.5;
  const shinLen = 8.5;
  const torsoLen = 12.0;
  const upperArmLen = 6.5;
  const foreArmLen = 6.5;

  // Breathing rhythm: Math.sin(time * 2.5) * 1.5 as specified
  const breath = Math.sin(time * 2.5) * 1.5;

  // Determine effective locomotion state (strictly idle when |vx| < 5 on ground)
  const isStrictlyIdle = p.onGround && Math.abs(p.vx) < 5 && (p.action === 'idle' || p.action === 'run');
  const isRunning = p.onGround && Math.abs(p.vx) >= 5 && (p.action === 'run' || p.action === 'idle');
  const isAirborne =
    !p.onGround &&
    p.action !== 'dash' &&
    p.action !== 'attack' &&
    p.action !== 'heavy_windup' &&
    p.action !== 'heavy_attack' &&
    p.action !== 'deflect' &&
    p.action !== 'incense' &&
    p.action !== 'pickup' &&
    p.action !== 'dead';

  // Default upright side-profile parameters (Katana ZERO / Sekiro calm narrow stance)
  let hipY = -17.0;
  let hipX = 0;
  let torsoAngle = 0.03; // nearly vertical dignified stance
  let headAngle = 0;
  let breathApplied = 0;

  // Legs: narrow straight side-profile by default (front leg slightly ahead, back leg tucked right behind — NO A-stance!)
  let frontHipOffset = 0.8;
  let backHipOffset = -1.6;
  let frontThigh = 0.04;
  let frontKnee = 0.04;
  let backThigh = -0.05;
  let backKnee = 0.03;
  let frontFootPitch = 0;
  let backFootPitch = 0;
  let groundLegs = true;

  // Arms & Weapon angles (0 = right/+X, +PI/2 = down/+Y, -PI/2 = up/-Y)
  // Default Idle Sword Stance: right arm hangs naturally along torso, Huyết Linh Đao angled 35° downward-forward!
  let rightUpper = 84 * DEG;
  let rightFore = 76 * DEG;
  let swordAngle = 35 * DEG; // +35° downward in front of warrior!
  let swordScaleX = 1.0; // Dynamic horizontal perspective projection cos(sweepTheta)
  let offHandScaleX = 1.0;
  let shoulderTwist = 0; // Positive = front shoulder lunges forward while back shoulder twists behind
  let swordVisible = p.hasDrawnBlade;

  let leftUpper = 96 * DEG;
  let leftFore = 82 * DEG;
  let gourdVisible = false;
  let gourdAngle = 0;
  let incenseVisible = false;
  let incenseAngle = -55 * DEG;
  let plantedBlade: WeaponSocket | null = null;
  let heavyChargeGlow = 0;

  let cloakLift = 0;
  let ribbonLift = 0;
  let isKneeling = false;
  let isDead = false;
  let showDeflectGlint = false;
  let somersaultAngle = 0;
  const activeWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
  const activeWeaponDef = WEAPON_DEFINITIONS[activeWeaponId] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const weaponReachBonus = activeWeaponDef.reachBonus ?? 0;
  let slashArc: PlayerRigPose['slashArc'] = null;

  if (p.action === 'dead') {
    isDead = true;
    groundLegs = false;
    hipX = -2;
    hipY = -4.5;
    torsoAngle = 78 * DEG;
    headAngle = 22 * DEG;
    frontThigh = 78 * DEG;
    frontKnee = 18 * DEG;
    backThigh = 66 * DEG;
    backKnee = 30 * DEG;
    rightUpper = 18 * DEG;
    rightFore = 25 * DEG;
    swordAngle = 6 * DEG;
    leftUpper = 40 * DEG;
    leftFore = 15 * DEG;
  } else if (p.action === 'kneel') {
    isKneeling = true;
    groundLegs = true;
    breathApplied = breath * 0.6;
    hipY = -10.5;
    torsoAngle = 10 * DEG;
    headAngle = 12 * DEG;
    // Front knee upright, back knee kneeling on flagstones
    frontHipOffset = 1.5;
    backHipOffset = -1.5;
    frontThigh = 58 * DEG;
    frontKnee = 66 * DEG;
    backThigh = -16 * DEG;
    backKnee = 82 * DEG;
    if (p.hasDrawnBlade) {
      // Resting beside Lư Hương: blade remains planted vertically in flagstones, hands rest calmly on knee
      swordVisible = false;
      plantedBlade = {
        x: -7,
        y: -21,
        angle: 90 * DEG,
        visible: true,
      };
      rightUpper = 72 * DEG + breath * 0.015;
      rightFore = 48 * DEG;
      leftUpper = 86 * DEG;
      leftFore = 34 * DEG;
    } else {
      rightUpper = 72 * DEG;
      rightFore = 52 * DEG;
      swordAngle = 82 * DEG;
      leftUpper = 86 * DEG;
      leftFore = 32 * DEG;
    }
  } else if (p.action === 'pickup') {
    // 0.45s Dark Souls-style crouching/kneeling Item Pickup animation (reach down to floor, gather item, rise smoothly)
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const prog = Math.max(0, Math.min(1, rawProg));
    const dip = prog < 0.42 ? smoothstep(prog / 0.42) : 1 - smoothstep((prog - 0.56) / 0.44);

    isKneeling = dip > 0.45;
    groundLegs = true;
    hipY = lerp(-17.0, -10.8, dip);
    torsoAngle = lerp(3 * DEG, 34 * DEG, dip);
    headAngle = lerp(0, 18 * DEG, dip);

    frontHipOffset = lerp(0.8, 1.8, dip);
    backHipOffset = lerp(-1.6, -1.8, dip);
    frontThigh = lerp(0.04, 54 * DEG, dip);
    frontKnee = lerp(0.04, 64 * DEG, dip);
    backThigh = lerp(-0.05, -18 * DEG, dip);
    backKnee = lerp(0.03, 82 * DEG, dip);

    // Front hand reaches down cleanly toward ground loot while right hand keeps blade angled safely behind
    leftUpper = lerp(94 * DEG, 72 * DEG, dip);
    leftFore = lerp(80 * DEG, 86 * DEG, dip);
    rightUpper = lerp(86 * DEG, 128 * DEG, dip);
    rightFore = lerp(76 * DEG, 124 * DEG, dip);
    swordAngle = lerp(35 * DEG, 146 * DEG, dip);
  } else if (p.action === 'stand_up') {
    // 0.42s Exit Shrine animation: warrior rises smoothly from one knee & pulls Huyết Linh Đao out of the stone floor!
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const prog = Math.max(0, Math.min(1, rawProg));
    const riseT = smoothstep(prog);

    isKneeling = prog < 0.45;
    groundLegs = true;
    breathApplied = breath * 0.4;
    hipY = lerp(-10.5, -17.0, riseT);
    torsoAngle = lerp(12 * DEG, 2 * DEG, riseT);
    headAngle = lerp(12 * DEG, 0, riseT);

    frontHipOffset = lerp(1.5, 0.8, riseT);
    backHipOffset = lerp(-1.5, -1.6, riseT);
    frontThigh = lerp(58 * DEG, 0.03, riseT);
    frontKnee = lerp(66 * DEG, 0.03, riseT);
    backThigh = lerp(-16 * DEG, -0.04, riseT);
    backKnee = lerp(82 * DEG, 0.02, riseT);

    if (prog < 0.44) {
      // Reaching back to grasp hilt of planted blade while pushing up off knee
      const reachT = smoothstep(prog / 0.44);
      swordVisible = false;
      plantedBlade = {
        x: -7,
        y: lerp(-21, -22.5, reachT),
        angle: 90 * DEG,
        visible: p.hasDrawnBlade,
      };
      rightUpper = lerp(72 * DEG, 122 * DEG, reachT);
      rightFore = lerp(48 * DEG, 108 * DEG, reachT);
      leftUpper = lerp(86 * DEG, 94 * DEG, reachT);
      leftFore = lerp(34 * DEG, 76 * DEG, reachT);
    } else {
      // Blade smoothly pulled free from the flagstones and swung forward into ready stance!
      const drawT = smoothstep((prog - 0.44) / 0.56);
      swordVisible = p.hasDrawnBlade;
      plantedBlade = null;
      rightUpper = lerp(122 * DEG, 86 * DEG, drawT);
      rightFore = lerp(108 * DEG, 76 * DEG, drawT);
      swordAngle = lerp(96 * DEG, 35 * DEG, drawT);
      leftUpper = 96 * DEG;
      leftFore = 84 * DEG;
    }
  } else if (p.action === 'draw_blade') {
    // 2.1s Opening Cutscene: Rise from kneeling -> grip hilt in stone pedestal -> wrench Huyết Linh Đao skyward!
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const prog = Math.max(0, Math.min(1, rawProg));
    groundLegs = true;

    if (prog < 0.34) {
      // Phase 1: Stand up smoothly from kneeling & reach forward to clasp hilt on pedestal
      const t = smoothstep(prog / 0.34);
      isKneeling = prog < 0.18;
      hipY = lerp(-10.5, -16.8, t);
      torsoAngle = lerp(12 * DEG, 18 * DEG, t);
      headAngle = lerp(12 * DEG, 4 * DEG, t);
      frontHipOffset = lerp(1.5, 1.4, t);
      backHipOffset = lerp(-1.5, -1.6, t);
      frontThigh = lerp(58 * DEG, 14 * DEG, t);
      frontKnee = lerp(66 * DEG, 18 * DEG, t);
      backThigh = lerp(-16 * DEG, -14 * DEG, t);
      backKnee = lerp(82 * DEG, 14 * DEG, t);
      rightUpper = lerp(72 * DEG, 34 * DEG, t);
      rightFore = lerp(52 * DEG, 28 * DEG, t);
      leftUpper = lerp(86 * DEG, 42 * DEG, t);
      leftFore = lerp(32 * DEG, 30 * DEG, t);
      swordVisible = false;
    } else if (prog < 0.52) {
      // Phase 2: Two-handed straining pull upward against ancient stone seal
      const t = smoothstep((prog - 0.34) / 0.18);
      const strain = Math.sin(time * 48) * 0.45;
      hipY = lerp(-16.8, -17.4, t);
      torsoAngle = lerp(18 * DEG, -10 * DEG, t);
      headAngle = lerp(4 * DEG, -12 * DEG, t);
      frontThigh = 14 * DEG;
      frontKnee = 16 * DEG;
      backThigh = -16 * DEG;
      backKnee = 14 * DEG;
      rightUpper = lerp(34 * DEG, -18 * DEG, t) + strain * 0.04;
      rightFore = lerp(28 * DEG, -42 * DEG, t);
      leftUpper = lerp(42 * DEG, -12 * DEG, t) + strain * 0.04;
      leftFore = lerp(30 * DEG, -38 * DEG, t);
      swordVisible = false;
    } else {
      // Phase 3: Blade wrenched free! Hoisted skyward igniting glowing crimson veins, then settles to ready stance
      const t = smoothstep((prog - 0.52) / 0.48);
      const settle = t > 0.55 ? smoothstep((t - 0.55) / 0.45) : 0;
      hipY = lerp(-17.4, -17.0, settle);
      torsoAngle = lerp(-12 * DEG, 3 * DEG, settle);
      headAngle = lerp(-14 * DEG, 0, settle);
      frontHipOffset = lerp(1.4, 0.8, settle);
      backHipOffset = lerp(-1.6, -1.6, settle);
      frontThigh = lerp(12 * DEG, 0.03, settle);
      frontKnee = lerp(14 * DEG, 0.03, settle);
      backThigh = lerp(-14 * DEG, -0.04, settle);
      backKnee = lerp(12 * DEG, 0.02, settle);
      rightUpper = lerp(-62 * DEG, 86 * DEG, settle);
      rightFore = lerp(-86 * DEG, 76 * DEG, settle);
      leftUpper = lerp(-46 * DEG, 94 * DEG, settle);
      leftFore = lerp(-74 * DEG, 80 * DEG, settle);
      swordVisible = true;
      swordAngle = lerp(-84 * DEG, 34 * DEG, settle);
      heavyChargeGlow = prog < 0.78 ? 1.0 : Math.max(0, 1 - (prog - 0.78) / 0.22);
    }
  } else if (p.action === 'dash') {
    groundLegs = false;
    hipY = -14.5;
    torsoAngle = 32 * DEG;
    headAngle = -14 * DEG;
    frontThigh = 52 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -54 * DEG;
    backKnee = 28 * DEG;
    rightUpper = 148 * DEG;
    rightFore = 166 * DEG;
    swordAngle = 172 * DEG; // blade trailing straight back behind dash!
    leftUpper = 24 * DEG;
    leftFore = -12 * DEG;
    cloakLift = -0.25;
    ribbonLift = -0.2;
  } else if (p.action === 'deflect') {
    // Lowered combat stance, both hands gripping hilt, blade held 45° diagonally across chest!
    hipY = -14.8;
    torsoAngle = 10 * DEG;
    headAngle = -5 * DEG;
    frontHipOffset = 2.0;
    backHipOffset = -2.2;
    frontThigh = 24 * DEG;
    frontKnee = 26 * DEG;
    backThigh = -20 * DEG;
    backKnee = 16 * DEG;
    // Both arms raised diagonally in front of chest gripping the hilt
    rightUpper = 40 * DEG;
    rightFore = -22 * DEG;
    leftUpper = 52 * DEG;
    leftFore = -32 * DEG;
    swordAngle = -45 * DEG; // 45° diagonal guard across chest!
    showDeflectGlint = p.deflectTimer <= 0.2;
  } else if (p.action === 'incense') {
    // 1.2s Incense Offering Ritual at Lư Hương Chấp Niệm:
    // Phase 1 (0..0.30): Plant Huyết Linh Đao vertically into the flagstones & kneel on one knee
    // Phase 2 (0.30..0.72): Draw 3 glowing red incense sticks, lift to forehead & bow respectfully
    // Phase 3 (0.72..1.00): Reach right hand forward to plant the 3 sticks into the Lư Hương ash bowl
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const prog = Math.max(0, Math.min(1, rawProg));
    const kneelT = smoothstep(Math.min(1, prog / 0.28));

    isKneeling = true;
    groundLegs = true;
    breathApplied = breath * 0.35;
    hipY = lerp(-16.5, -10.5, kneelT);
    frontHipOffset = 1.6;
    backHipOffset = -1.6;
    frontThigh = lerp(12 * DEG, 58 * DEG, kneelT);
    frontKnee = lerp(14 * DEG, 66 * DEG, kneelT);
    backThigh = lerp(-10 * DEG, -16 * DEG, kneelT);
    backKnee = lerp(12 * DEG, 82 * DEG, kneelT);

    // Huyết Linh Đao planted vertically into the ground beside the kneeling warrior!
    swordVisible = false;
    plantedBlade = {
      x: -7,
      y: -21,
      angle: 90 * DEG,
      visible: p.hasDrawnBlade,
    };

    if (prog < 0.3) {
      // Lowering onto one knee, right hand drawing 3 incense sticks from sash
      const t = smoothstep(prog / 0.3);
      torsoAngle = lerp(4 * DEG, 10 * DEG, t);
      headAngle = lerp(0, 10 * DEG, t);
      rightUpper = lerp(80 * DEG, 56 * DEG, t);
      rightFore = lerp(65 * DEG, 22 * DEG, t);
      leftUpper = 86 * DEG;
      leftFore = 42 * DEG;
      incenseVisible = prog >= 0.16;
      incenseAngle = -35 * DEG;
    } else if (prog < 0.72) {
      // Lifting 3 glowing incense sticks respectfully to bowed forehead!
      const t = smoothstep((prog - 0.3) / 0.24);
      torsoAngle = lerp(10 * DEG, 15 * DEG, t);
      headAngle = lerp(10 * DEG, 22 * DEG, t);
      rightUpper = lerp(56 * DEG, -24 * DEG, t);
      rightFore = lerp(22 * DEG, -82 * DEG, t);
      // Left hand joins respectfully at chest/wrist
      leftUpper = lerp(86 * DEG, 18 * DEG, t);
      leftFore = lerp(42 * DEG, -48 * DEG, t);
      incenseVisible = true;
      incenseAngle = lerp(-40 * DEG, -68 * DEG, t);
    } else {
      // Reaching right hand smoothly forward to plant the 3 sticks into Lư Hương ash bowl!
      const t = smoothstep((prog - 0.72) / 0.28);
      torsoAngle = lerp(15 * DEG, 24 * DEG, t);
      headAngle = lerp(22 * DEG, 14 * DEG, t);
      rightUpper = lerp(-24 * DEG, -8 * DEG, t);
      rightFore = lerp(-82 * DEG, -10 * DEG, t);
      leftUpper = lerp(18 * DEG, 54 * DEG, t);
      leftFore = lerp(-48 * DEG, 18 * DEG, t);
      incenseVisible = true;
      incenseAngle = lerp(-68 * DEG, -18 * DEG, t);
    }
  } else if (p.action === 'heavy_windup') {
    // Archetype-specific Heavy Attack Wind-Up with vibrating energy!
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const prog = Math.max(0, Math.min(1, rawProg));
    const charge = smoothstep(Math.min(1, prog / 0.78));
    const tremble = Math.sin(time * 58) * (0.35 + prog * 0.95);
    const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, 3, true);

    hipX = -1.8 + tremble * 0.35;
    hipY = -14.0;
    frontHipOffset = 2.4;
    backHipOffset = -2.4;
    frontThigh = 28 * DEG;
    frontKnee = 30 * DEG;
    backThigh = -26 * DEG;
    backKnee = 20 * DEG;
    heavyChargeGlow = 0.28 + prog * 0.72;
    cloakLift = -0.18;
    ribbonLift = -0.15;

    if (
      moveSpec.moveKind === 'armor_piercing_thrust' ||
      moveSpec.moveKind === 'counter_piercing_lunge'
    ) {
      // Coiled horizontal thrust windup: weapon drawn straight back at hip height!
      hipY = -13.2;
      torsoAngle = lerp(8 * DEG, 22 * DEG, charge);
      headAngle = lerp(0, -10 * DEG, charge);
      shoulderTwist = -2.4 * charge;
      rightUpper = lerp(92 * DEG, 152 * DEG, charge) + tremble * 0.02;
      rightFore = lerp(42 * DEG, 18 * DEG, charge);
      swordAngle = lerp(12 * DEG, 0, charge) + tremble * 0.02;
      leftUpper = lerp(42 * DEG, 12 * DEG, charge);
      leftFore = lerp(14 * DEG, -8 * DEG, charge);
    } else if (moveSpec.moveKind === 'dash_horizontal') {
      // Katana Iaijutsu crouched draw stance poised to flash-dash horizontally!
      hipY = -12.6;
      torsoAngle = lerp(12 * DEG, 30 * DEG, charge);
      headAngle = lerp(0, -16 * DEG, charge);
      shoulderTwist = -2.8 * charge;
      rightUpper = lerp(96 * DEG, 132 * DEG, charge) + tremble * 0.02;
      rightFore = lerp(118 * DEG, 146 * DEG, charge);
      swordAngle = lerp(136 * DEG, 168 * DEG, charge) + tremble * 0.03;
      leftUpper = 72 * DEG;
      leftFore = 42 * DEG;
    } else if (moveSpec.moveKind === 'spin_360_sweep') {
      // Polearm coiled 360° twist windup
      torsoAngle = lerp(6 * DEG, -10 * DEG, charge);
      shoulderTwist = -3.0 * charge;
      rightUpper = lerp(74 * DEG, 146 * DEG, charge) + tremble * 0.02;
      rightFore = lerp(46 * DEG, 162 * DEG, charge);
      swordAngle = lerp(24 * DEG, 174 * DEG, charge);
      leftUpper = lerp(52 * DEG, 118 * DEG, charge);
      leftFore = lerp(22 * DEG, 134 * DEG, charge);
    } else if (moveSpec.moveKind === 'leap_blunt_slam') {
      // Spring-loaded deep crouch ready to leap overhead!
      hipY = lerp(-15.2, -11.4, charge);
      torsoAngle = lerp(10 * DEG, 26 * DEG, charge);
      headAngle = -14 * DEG;
      frontThigh = 48 * DEG;
      frontKnee = 54 * DEG;
      backThigh = -22 * DEG;
      backKnee = 42 * DEG;
      rightUpper = lerp(-52 * DEG, -132 * DEG, charge) + tremble * 0.025;
      rightFore = lerp(-72 * DEG, -148 * DEG, charge);
      leftUpper = lerp(-36 * DEG, -116 * DEG, charge);
      leftFore = lerp(-62 * DEG, -138 * DEG, charge);
      swordAngle = lerp(-86 * DEG, -142 * DEG, charge) + tremble * 0.04;
    } else {
      // Greatsword Earth-Shaking Overhead Smash windup (-152°)
      torsoAngle = lerp(4 * DEG, -18 * DEG, charge);
      headAngle = lerp(0, 12 * DEG, charge);
      rightUpper = lerp(-62 * DEG, -144 * DEG, charge) + tremble * 0.025;
      rightFore = lerp(-82 * DEG, -160 * DEG, charge) + tremble * 0.02;
      leftUpper = lerp(-42 * DEG, -126 * DEG, charge) + tremble * 0.02;
      leftFore = lerp(-70 * DEG, -150 * DEG, charge);
      swordAngle = lerp(-96 * DEG, -154 * DEG, charge) + tremble * 0.045;
    }
  } else if (p.action === 'heavy_attack' || p.action === 'attack') {
    const isHeavy = p.action === 'heavy_attack';
    const step = (p.comboStep || 1) as 1 | 2 | 3;
    const moveSpec = getWeaponAttackMoveSpec(activeWeaponId, step, isHeavy);
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const prog = Math.max(0, Math.min(1, rawProg));
    const swing = smoothstep(Math.min(1, prog / (isHeavy ? 0.56 : 0.68)));
    const reachScale = moveSpec.reachMult;
    const baseRx = (isHeavy ? 46 : step === 3 ? 38 : 32) + weaponReachBonus * 0.72;
    const scaledRx = Math.round(baseRx * reachScale);

    hipY = isHeavy ? -13.8 : -15.2;
    frontHipOffset = isHeavy ? 2.8 : 2.3;
    backHipOffset = isHeavy ? -2.8 : -2.3;
    frontThigh = lerp(22 * DEG, isHeavy ? 44 * DEG : 34 * DEG, swing);
    frontKnee = lerp(24 * DEG, isHeavy ? 42 * DEG : 32 * DEG, swing);
    backThigh = lerp(-22 * DEG, isHeavy ? -42 * DEG : -32 * DEG, swing);
    backKnee = lerp(16 * DEG, 14 * DEG, swing);
    if (isHeavy) {
      heavyChargeGlow = Math.max(0, 1 - prog * 1.45);
    }

    switch (moveSpec.moveKind) {
      case 'horizontal_slash':
      case 'iaijutsu_draw':
      case 'dash_horizontal': {
        // True 2D Perspective Horizontal Slash: foreshortened horizontal sweep across torso with cos(theta) blade projection & shoulder twist!
        const isDraw = moveSpec.moveKind === 'iaijutsu_draw';
        const isDash = moveSpec.moveKind === 'dash_horizontal';
        const sweepTheta = lerp(isDraw ? 2.65 : -2.35, isDraw ? -0.35 : 2.15, swing);
        const rawCos = Math.cos(sweepTheta);
        swordScaleX = (rawCos >= 0 ? 1 : -1) * Math.max(0.24, Math.abs(rawCos));
        hipX = lerp(isDash ? -2 : -1, isDash ? 7.5 : 4.2, swing);
        if (isDraw || isDash) hipY = -13.6;
        torsoAngle = lerp(isDraw ? 24 * DEG : -10 * DEG, isDash ? 32 * DEG : 22 * DEG, swing);
        headAngle = lerp(4 * DEG, -10 * DEG, swing);
        shoulderTwist = lerp(-2.6, 3.0, swing);

        // Front arm sweeps horizontally across chest; back arm counter-balances!
        rightUpper = lerp(isDraw ? 128 * DEG : 148 * DEG, 12 * DEG, swing);
        rightFore = lerp(isDraw ? 142 * DEG : 156 * DEG, 4 * DEG, swing);
        swordAngle = Math.sin(sweepTheta) * 0.14;
        leftUpper = lerp(26 * DEG, 138 * DEG, swing);
        leftFore = lerp(8 * DEG, 122 * DEG, swing);
        offHandScaleX = -swordScaleX;

        if (prog > 0.12 && prog < 0.86) {
          const alpha = Math.max(0, 1 - Math.abs(prog - 0.42) * 2.0);
          slashArc = {
            active: true,
            style: 'horizontal_ellipse',
            centerX: isDash ? 12 : 8,
            centerY: isDraw ? -17 : -19,
            radius: scaledRx,
            radiusX: scaledRx,
            radiusY: isHeavy ? 11.5 : 8.5,
            tilt: isDraw ? -0.07 : 0.05,
            progress: prog,
            startAngle: -2.42,
            endAngle: 0.72,
            anticlockwise: false,
            alpha: Math.min(1, alpha),
            heavy: isHeavy || step === 3,
            ultraHeavy: isDash,
          };
        }
        break;
      }

      case 'horizontal_reverse': {
        // Heavy Reverse Horizontal Backhand Sweep (front-to-back across torso!)
        const sweepTheta = lerp(2.25, -2.35, swing);
        const rawCos = Math.cos(sweepTheta);
        swordScaleX = (rawCos >= 0 ? 1 : -1) * Math.max(0.24, Math.abs(rawCos));
        hipX = lerp(0, 4.6, swing);
        torsoAngle = lerp(22 * DEG, -6 * DEG, swing);
        headAngle = lerp(-8 * DEG, 6 * DEG, swing);
        shoulderTwist = lerp(2.8, -2.6, swing);

        rightUpper = lerp(16 * DEG, 146 * DEG, swing);
        rightFore = lerp(6 * DEG, 152 * DEG, swing);
        swordAngle = -Math.sin(sweepTheta) * 0.14;
        leftUpper = lerp(136 * DEG, 22 * DEG, swing);
        leftFore = lerp(120 * DEG, 4 * DEG, swing);
        offHandScaleX = -swordScaleX;

        if (prog > 0.12 && prog < 0.86) {
          const alpha = Math.max(0, 1 - Math.abs(prog - 0.42) * 2.0);
          slashArc = {
            active: true,
            style: 'horizontal_ellipse',
            centerX: 8,
            centerY: -20,
            radius: scaledRx,
            radiusX: scaledRx,
            radiusY: 9.2,
            tilt: -0.09,
            progress: prog,
            startAngle: 0.78,
            endAngle: -2.48,
            anticlockwise: true,
            alpha: Math.min(1, alpha),
            heavy: step === 3,
          };
        }
        break;
      }

      case 'double_cross': {
        // Rapid Double Horizontal Cross-Slash (Katana J3 & Blunt Flurry J3): slashes out (0..0.48) then snaps back (0.50..1.0)!
        const secondHalf = prog >= 0.48;
        const localT = secondHalf
          ? smoothstep(Math.min(1, (prog - 0.48) / 0.42))
          : smoothstep(Math.min(1, prog / 0.44));
        const sweepTheta = secondHalf
          ? lerp(2.15, -2.25, localT)
          : lerp(-2.25, 2.15, localT);
        const rawCos = Math.cos(sweepTheta);
        swordScaleX = (rawCos >= 0 ? 1 : -1) * Math.max(0.24, Math.abs(rawCos));
        offHandScaleX = -swordScaleX;
        hipX = lerp(1.5, 6.2, prog);
        torsoAngle = secondHalf ? lerp(24 * DEG, 6 * DEG, localT) : lerp(-6 * DEG, 24 * DEG, localT);
        shoulderTwist = secondHalf ? lerp(3.0, -2.6, localT) : lerp(-2.6, 3.0, localT);

        rightUpper = secondHalf ? lerp(14 * DEG, 138 * DEG, localT) : lerp(138 * DEG, 14 * DEG, localT);
        rightFore = secondHalf ? lerp(4 * DEG, 148 * DEG, localT) : lerp(148 * DEG, 4 * DEG, localT);
        swordAngle = (secondHalf ? -0.16 : 0.16) + Math.sin(sweepTheta) * 0.1;
        leftUpper = secondHalf ? lerp(132 * DEG, 18 * DEG, localT) : lerp(18 * DEG, 132 * DEG, localT);
        leftFore = secondHalf ? lerp(116 * DEG, 8 * DEG, localT) : lerp(8 * DEG, 116 * DEG, localT);

        if (prog > 0.1 && prog < 0.92) {
          const alpha = Math.max(0, 1 - Math.abs(prog - 0.5) * 1.9);
          slashArc = {
            active: true,
            style: 'horizontal_double',
            centerX: 9,
            centerY: -19,
            radius: scaledRx,
            radiusX: scaledRx,
            radiusY: 9.5,
            tilt: 0.16,
            progress: prog,
            startAngle: -2.35,
            endAngle: 0.72,
            anticlockwise: false,
            alpha: Math.min(1, alpha),
            heavy: true,
          };
        }
        break;
      }

      case 'spin_horizontal':
      case 'spin_360_sweep': {
        // Full 360° Spinning Horizontal Step-Slash / Polearm 360° Wide Sweep!
        const is360Heavy = moveSpec.moveKind === 'spin_360_sweep';
        const spinTheta = lerp(-Math.PI, Math.PI, swing);
        const rawCos = Math.cos(spinTheta);
        swordScaleX = (rawCos >= 0 ? 1 : -1) * Math.max(0.24, Math.abs(rawCos));
        hipX = lerp(0, is360Heavy ? 3.5 : 6.2, swing);
        torsoAngle = lerp(12 * DEG, 26 * DEG, Math.sin(swing * Math.PI));
        shoulderTwist = Math.sin(spinTheta) * 3.4;

        rightUpper = lerp(155 * DEG, 10 * DEG, Math.sin(swing * Math.PI));
        rightFore = lerp(164 * DEG, 2 * DEG, Math.sin(swing * Math.PI));
        swordAngle = Math.sin(spinTheta) * 0.12;
        leftUpper = lerp(24 * DEG, 148 * DEG, swing);
        leftFore = lerp(12 * DEG, 132 * DEG, swing);

        if (prog > 0.08 && prog < 0.9) {
          const alpha = Math.max(0, 1 - Math.abs(prog - 0.45) * 1.95);
          slashArc = {
            active: true,
            style: 'spin_360',
            centerX: is360Heavy ? 0 : 4,
            centerY: -19,
            radius: is360Heavy ? Math.round(scaledRx * 1.05) : scaledRx,
            radiusX: is360Heavy ? Math.round(scaledRx * 1.05) : scaledRx,
            radiusY: is360Heavy ? 13 : 10,
            tilt: 0.04,
            progress: prog,
            startAngle: -Math.PI,
            endAngle: Math.PI,
            anticlockwise: false,
            alpha: Math.min(1, alpha),
            heavy: true,
            ultraHeavy: is360Heavy,
          };
        }
        break;
      }

      case 'thrust':
      case 'armor_piercing_thrust':
      case 'needle_thrust':
      case 'counter_piercing_lunge': {
        // Piercing Thrust: weapon extends dead horizontal straight forward along X-axis with sharp conical wind-piercing shockwave!
        const isNeedle = moveSpec.moveKind === 'needle_thrust';
        const isCounterLunge = moveSpec.moveKind === 'counter_piercing_lunge';
        const thrustIn = smoothstep(Math.min(1, prog / 0.34));
        const retract = prog > 0.62 ? smoothstep((prog - 0.62) / 0.38) : 0;
        const thrustPeak = thrustIn * (1 - retract * 0.45);
        const yJitter = isNeedle ? (step === 2 ? -2.5 : step === 3 ? 1.5 : 0) : 0;

        hipX = lerp(-2.0, isHeavy ? 8.2 : 5.4, thrustPeak);
        hipY = isHeavy ? -13.0 : -14.4;
        torsoAngle = lerp(6 * DEG, isHeavy ? 32 * DEG : 22 * DEG, thrustPeak);
        headAngle = lerp(0, -14 * DEG, thrustPeak);
        shoulderTwist = lerp(-1.5, 3.2, thrustPeak);

        // Front arm punches straight forward along horizontal X-axis; back arm snaps behind for fencing balance!
        rightUpper = lerp(128 * DEG, 4 * DEG, thrustPeak);
        rightFore = lerp(74 * DEG, 0, thrustPeak);
        swordAngle = yJitter * 0.035;
        swordScaleX = 1.0 + thrustPeak * (isHeavy ? 0.18 : 0.1);
        leftUpper = lerp(42 * DEG, 148 * DEG, thrustPeak);
        leftFore = lerp(22 * DEG, 162 * DEG, thrustPeak);

        if (prog > 0.08 && prog < 0.82) {
          const alpha = Math.max(0, 1 - Math.abs(prog - 0.36) * 2.15);
          const thrustLen = Math.round(
            ((isHeavy ? 54 : step === 3 ? 46 : 38) + weaponReachBonus * 0.9) * reachScale,
          );
          slashArc = {
            active: true,
            style: 'thrust_cone',
            centerX: 12,
            centerY: -19 + yJitter,
            radius: thrustLen,
            radiusX: thrustLen,
            radiusY: isHeavy ? 12 : isNeedle ? 7 : 9.5,
            thrustLength: thrustLen,
            progress: prog,
            startAngle: 0,
            endAngle: 0,
            anticlockwise: false,
            alpha: Math.min(1, alpha),
            heavy: isHeavy || step === 3,
            ultraHeavy: isHeavy || isCounterLunge,
          };
        }
        break;
      }

      case 'diagonal_up': {
        // Diagonal Upward Rising Slash (+114° -> -96°)
        hipX = lerp(0, 3.8, swing);
        torsoAngle = lerp(22 * DEG, -10 * DEG, swing);
        headAngle = lerp(-6 * DEG, 6 * DEG, swing);
        rightUpper = lerp(96 * DEG, -88 * DEG, swing);
        rightFore = lerp(112 * DEG, -106 * DEG, swing);
        swordAngle = lerp(116 * DEG, -96 * DEG, swing);
        leftUpper = lerp(135 * DEG, 34 * DEG, swing);
        leftFore = lerp(110 * DEG, 10 * DEG, swing);

        if (prog > 0.12 && prog < 0.84) {
          const alpha = Math.max(0, 1 - Math.abs(prog - 0.44) * 2.1);
          const rad = Math.round((26 + weaponReachBonus * 0.52) * reachScale);
          slashArc = {
            active: true,
            style: 'diagonal_up',
            centerX: 5,
            centerY: -22,
            radius: rad,
            radiusX: rad,
            radiusY: Math.round(rad * 0.85),
            tilt: -0.22,
            progress: prog,
            startAngle: 0.88,
            endAngle: -1.58,
            anticlockwise: true,
            alpha: Math.min(0.98, alpha),
            heavy: false,
          };
        }
        break;
      }

      case 'vertical_down':
      case 'overhead_slam':
      case 'earth_smash':
      case 'leap_blunt_slam':
      default: {
        // Overhead / Vertical Downward Slam (-152° -> +72°) — with leaping air arc for leap_blunt_slam!
        const isLeap = moveSpec.moveKind === 'leap_blunt_slam';
        const isEarthSmash = moveSpec.moveKind === 'earth_smash';
        const slamSwing = isLeap
          ? prog < 0.32
            ? 0
            : smoothstep(Math.min(1, (prog - 0.32) / 0.44))
          : swing;

        if (isLeap && !p.onGround) {
          groundLegs = false;
          hipY = -17.0;
          frontThigh = lerp(52 * DEG, 38 * DEG, slamSwing);
          frontKnee = lerp(62 * DEG, 40 * DEG, slamSwing);
          backThigh = lerp(-28 * DEG, -38 * DEG, slamSwing);
          backKnee = 36 * DEG;
        } else {
          hipX = lerp(-1, isHeavy ? 5.5 : 3.8, slamSwing);
          hipY = isHeavy ? -13.6 : -14.8;
        }
        torsoAngle = lerp(-16 * DEG, isHeavy ? 34 * DEG : 24 * DEG, slamSwing);
        headAngle = lerp(8 * DEG, -10 * DEG, slamSwing);

        rightUpper = lerp(-142 * DEG, 48 * DEG, slamSwing);
        rightFore = lerp(-158 * DEG, 64 * DEG, slamSwing);
        leftUpper = lerp(-124 * DEG, 56 * DEG, slamSwing);
        leftFore = lerp(-148 * DEG, 70 * DEG, slamSwing);
        swordAngle = lerp(-152 * DEG, 72 * DEG, slamSwing);

        if (prog > (isLeap ? 0.28 : 0.08) && prog < 0.88) {
          const peakT = isLeap ? 0.56 : 0.36;
          const alpha = Math.max(0, 1 - Math.abs(prog - peakT) * 1.9);
          const rad = Math.round(((isHeavy ? 42 : 29) + weaponReachBonus * 0.55) * reachScale);
          slashArc = {
            active: true,
            style: 'vertical_arc',
            centerX: isHeavy ? 8 : 5,
            centerY: isHeavy ? -27 : -23,
            radius: rad,
            progress: prog,
            startAngle: -2.14,
            endAngle: 0.58,
            anticlockwise: false,
            alpha: Math.min(1, alpha),
            heavy: isHeavy || step === 3,
            ultraHeavy: isEarthSmash || isLeap,
          };
        }
        break;
      }
    }
  } else if (p.action === 'drink') {
    // 1.0s Gourd Drink: right hand lowers blade near ground, left hand lifts Bình Hồ Lô to tilted-back head, limping slow walk!
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const raise = rawProg < 0.22 ? smoothstep(rawProg / 0.22) : rawProg > 0.82 ? smoothstep((1 - rawProg) / 0.18) : 1;
    const isLimping = Math.abs(p.vx) >= 4;

    breathApplied = breath * 0.4;
    hipY = -16.4 + (isLimping ? Math.abs(Math.sin(p.walkDist * 0.14)) * 1.2 : 0);
    torsoAngle = lerp(2 * DEG, -7 * DEG, raise);
    headAngle = lerp(0, -24 * DEG, raise); // head gently tilted back while sipping!

    if (isLimping) {
      const limpPhase = p.walkDist * 0.14;
      const fSwing = Math.sin(limpPhase);
      const bSwing = Math.sin(limpPhase + Math.PI);
      frontThigh = fSwing * 22 * DEG;
      frontKnee = Math.max(0.06, -Math.cos(limpPhase) * 24 * DEG);
      backThigh = bSwing * 18 * DEG;
      backKnee = Math.max(0.04, -Math.cos(limpPhase + Math.PI) * 20 * DEG);
    } else {
      // Standing narrow side-profile while drinking
      frontHipOffset = 0.8;
      backHipOffset = -1.6;
      frontThigh = 0.04;
      frontKnee = 0.05;
      backThigh = -0.05;
      backKnee = 0.04;
    }

    // Right hand lowers Huyết Linh Đao close to the ground
    rightUpper = 94 * DEG;
    rightFore = 88 * DEG;
    swordAngle = 68 * DEG;

    // Left hand raises Bình Hồ Lô cleanly in front of the warrior's upturned mouth
    leftUpper = lerp(82 * DEG, 12 * DEG, raise);
    leftFore = lerp(52 * DEG, -74 * DEG, raise);
    gourdVisible = true;
    gourdAngle = lerp(10 * DEG, -42 * DEG, raise);
  } else if (p.action === 'hurt' || p.action === 'guard_break') {
    // Crisp 0.35s Hit Stun / Poise Break: torso violently snapped backward away from hit!
    const rawProg = 1 - p.actionTimer / Math.max(0.01, p.actionDuration);
    const recoil = 1 - smoothstep(Math.max(0, rawProg - 0.25) / 0.75);
    hipX = -2.2 * recoil;
    hipY = -15.4;
    torsoAngle = lerp(-10 * DEG, -26 * DEG, recoil);
    headAngle = lerp(-10 * DEG, -26 * DEG, recoil);
    frontThigh = 18 * DEG;
    frontKnee = 20 * DEG;
    backThigh = -22 * DEG;
    backKnee = 16 * DEG;
    rightUpper = 122 * DEG;
    rightFore = 104 * DEG;
    swordAngle = 72 * DEG;
    leftUpper = 42 * DEG;
    leftFore = 8 * DEG;
  } else if (p.action === 'grapple') {
    // Móc Câu Âm Hồn: left arm reaching upward along spectral chain, knees tucked forward, blade swept back!
    groundLegs = false;
    hipY = -17.5;
    torsoAngle = 22 * DEG;
    headAngle = -14 * DEG;
    frontThigh = 58 * DEG;
    frontKnee = 62 * DEG;
    backThigh = -12 * DEG;
    backKnee = 42 * DEG;
    leftUpper = -56 * DEG;
    leftFore = -68 * DEG;
    rightUpper = 142 * DEG;
    rightFore = 158 * DEG;
    swordAngle = 160 * DEG;
    cloakLift = 0.7;
    ribbonLift = 0.8;
  } else if (isAirborne) {
    groundLegs = false;
    const somersaultRem = p.somersaultTimer ?? 0;
    if (somersaultRem > 0) {
      // Crisp 360° mid-air forward somersault over 0.32s: knees tucked tightly to chest, blade tucked compactly!
      const dur = Math.max(0.01, p.somersaultDuration || 0.32);
      const prog = Math.max(0, Math.min(1, 1 - somersaultRem / dur));
      somersaultAngle = prog * Math.PI * 2;
      hipY = -14.2;
      torsoAngle = 38 * DEG;
      headAngle = 24 * DEG;
      frontHipOffset = 0.6;
      backHipOffset = -0.8;
      frontThigh = 108 * DEG;
      frontKnee = 122 * DEG;
      frontFootPitch = 28 * DEG;
      backThigh = 92 * DEG;
      backKnee = 116 * DEG;
      backFootPitch = 28 * DEG;
      rightUpper = 56 * DEG;
      rightFore = 134 * DEG;
      swordAngle = 152 * DEG;
      leftUpper = 42 * DEG;
      leftFore = -18 * DEG;
      cloakLift = 0.85;
      ribbonLift = 0.95;
    } else {
      const falling = p.vy > 20;
      hipY = -17.5;
      if (!falling) {
        // Jump ascent: one knee raised high, other leg naturally extended, blade held across/beside torso
        torsoAngle = 10 * DEG;
        headAngle = -6 * DEG;
        frontThigh = 66 * DEG;
        frontKnee = 68 * DEG;
        backThigh = -16 * DEG;
        backKnee = 18 * DEG;
        rightUpper = 118 * DEG;
        rightFore = 162 * DEG;
        swordAngle = 168 * DEG;
        leftUpper = 38 * DEG;
        leftFore = -12 * DEG;
        cloakLift = -0.15;
        ribbonLift = -0.1;
      } else {
        // Falling: braced legs, cloak & red silk ribbon whip UPWARD!
        torsoAngle = 14 * DEG;
        headAngle = 10 * DEG;
        frontThigh = 34 * DEG;
        frontKnee = 26 * DEG;
        backThigh = -24 * DEG;
        backKnee = 42 * DEG;
        rightUpper = 128 * DEG;
        rightFore = 150 * DEG;
        swordAngle = 152 * DEG;
        leftUpper = -32 * DEG;
        leftFore = -62 * DEG;
        cloakLift = 1.0; // Whip upward!
        ribbonLift = 1.0;
      }
    }
  } else if (isRunning) {
    // Run Cycle: 18° forward torso lean, Huyết Linh Đao swept backward behind back, left arm forward counterbalance,
    // genuine opposite-phase leg stride with real backward knee flexion!
    const runCycle = p.walkDist * 0.2;
    const fSin = Math.sin(runCycle);
    const fCos = Math.cos(runCycle);
    const bSin = Math.sin(runCycle + Math.PI);
    const bCos = Math.cos(runCycle + Math.PI);

    torsoAngle = 18 * DEG; // exact 18° forward lean!
    headAngle = -8 * DEG;
    // Subtle vertical running bounce (2 bounces per full stride)
    hipY = -16.0 - Math.abs(fSin) * 1.4;

    frontHipOffset = 0.5;
    backHipOffset = -0.5;
    frontThigh = fSin * 44 * DEG + 6 * DEG;
    frontKnee = Math.max(4 * DEG, (-fCos * 0.5 + 0.5) * 58 * DEG);
    frontFootPitch = Math.max(-0.2, -fSin * 0.25);

    backThigh = bSin * 44 * DEG + 6 * DEG;
    backKnee = Math.max(4 * DEG, (-bCos * 0.5 + 0.5) * 58 * DEG);
    backFootPitch = Math.max(-0.2, -bSin * 0.25);

    // Right arm sweeps Huyết Linh Đao backward behind the torso
    const armBob = Math.sin(runCycle * 2) * 4 * DEG;
    rightUpper = 140 * DEG + armBob;
    rightFore = 156 * DEG + armBob;
    swordAngle = 156 * DEG + armBob * 0.6; // blade tip pointing backward behind back!

    // Left arm swings slightly forward for balance
    leftUpper = 42 * DEG - fSin * 18 * DEG;
    leftFore = -6 * DEG - fSin * 14 * DEG;
    cloakLift = -0.1;
    ribbonLift = -0.05;
  } else if (isStrictlyIdle) {
    // Dignified narrow side-profile Idle (Katana ZERO / Sekiro)
    // ZERO wide A-stance! Both legs straight & close together, gentle Math.sin(time * 2.5) * 1.5 breathing
    breathApplied = breath;
    hipY = -17.0;
    torsoAngle = 2 * DEG;
    headAngle = 0;
    frontHipOffset = 0.8;
    backHipOffset = -1.6;
    frontThigh = 0.03;
    frontKnee = 0.03;
    backThigh = -0.04;
    backKnee = 0.02;
    // Right arm hangs naturally at side, gripping Huyết Linh Đao pointing 35° downward-forward!
    rightUpper = 86 * DEG + breath * 0.015;
    rightFore = 76 * DEG + breath * 0.015;
    swordAngle = 35 * DEG;
    leftUpper = 96 * DEG;
    leftFore = 84 * DEG;
  }

  // Weapon grip & reach customization for all 18 Arsenal weapons + Ranged aiming pose!
  const equippedWeaponId = p.equippedWeapon ?? 'huyet_linh_dao';
  const weaponDef = WEAPON_DEFINITIONS[equippedWeaponId] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const gripStyle = weaponDef.gripStyle;
  const isRangedAiming =
    (p.rangedAimTimer ?? 0) > 0 &&
    Boolean(p.equippedRanged) &&
    !isDead &&
    !isKneeling &&
    !incenseVisible &&
    p.action !== 'hurt' &&
    p.action !== 'dash';

  let offHandWeaponSocket: WeaponSocket | null = null;
  let rangedSocket: WeaponSocket | null = null;

  if (isRangedAiming && p.equippedRanged) {
    const rDef = RANGED_WEAPON_DEFINITIONS[p.equippedRanged];
    swordVisible = false;
    if (rDef?.rangedKind === 'bow') {
      // Authentic bow-drawing posture: front arm extended holding bow, back arm drawn to cheek!
      torsoAngle = -4 * DEG;
      headAngle = 2 * DEG;
      rightUpper = 2 * DEG;
      rightFore = -2 * DEG;
      leftUpper = -112 * DEG;
      leftFore = -18 * DEG;
    } else if (rDef?.rangedKind === 'arquebus') {
      // Heavy two-handed shoulder-braced arquebus recoil/aim stance
      const recoil = Math.min(1, (p.rangedAimTimer ?? 0) / 0.36);
      torsoAngle = -8 * DEG * recoil;
      rightUpper = 18 * DEG - recoil * 8 * DEG;
      rightFore = -4 * DEG - recoil * 6 * DEG;
      leftUpper = 12 * DEG;
      leftFore = -10 * DEG;
    } else {
      // Light flintlock snap-aim (Súng Hỏa Mai)
      rightUpper = 4 * DEG;
      rightFore = -4 * DEG;
    }
  } else if (isStrictlyIdle || isRunning) {
    if (gripStyle === 'two_hand_heavy') {
      // Colossal greatswords / greataxes rest heavily across back shoulder with two-hand brace
      if (isStrictlyIdle) {
        rightUpper = 112 * DEG;
        rightFore = 165 * DEG;
        swordAngle = -142 * DEG;
        leftUpper = 68 * DEG;
        leftFore = 42 * DEG;
      } else {
        swordAngle = 166 * DEG;
      }
    } else if (gripStyle === 'two_hand_staff' || gripStyle === 'two_hand_polearm') {
      // Long staffs, glaives, and Bạch Đằng spear held diagonally across torso with two hands
      if (isStrictlyIdle) {
        rightUpper = 72 * DEG;
        rightFore = 46 * DEG;
        swordAngle = -24 * DEG;
        leftUpper = 48 * DEG;
        leftFore = 14 * DEG;
      } else {
        swordAngle = 12 * DEG;
      }
    } else if (gripStyle === 'long_katana') {
      // Low sweeping nodachi/washing pole stance
      if (isStrictlyIdle) {
        rightUpper = 84 * DEG;
        rightFore = 62 * DEG;
        swordAngle = 18 * DEG;
        leftUpper = 62 * DEG;
        leftFore = 42 * DEG;
      }
    } else if (gripStyle === 'rapier') {
      // Refined side-profile fencing en-garde stance
      if (isStrictlyIdle) {
        torsoAngle = -4 * DEG;
        rightUpper = 38 * DEG;
        rightFore = 6 * DEG;
        swordAngle = -4 * DEG;
        leftUpper = 132 * DEG;
        leftFore = 158 * DEG;
      }
    } else if (gripStyle === 'dual_wield') {
      // Twin bronze maces ready in both hands!
      if (isStrictlyIdle) {
        rightUpper = 72 * DEG;
        rightFore = 48 * DEG;
        swordAngle = 22 * DEG;
        leftUpper = 60 * DEG;
        leftFore = 26 * DEG;
      }
    }
  }

  // Solve legs from hip
  let backLeg = solveLegFK(
    { x: hipX + backHipOffset, y: hipY },
    thighLen,
    shinLen,
    backThigh,
    backKnee,
    4.5,
    backFootPitch,
  );
  let frontLeg = solveLegFK(
    { x: hipX + frontHipOffset, y: hipY },
    thighLen,
    shinLen,
    frontThigh,
    frontKnee,
    4.5,
    frontFootPitch,
  );

  // Snap feet strictly to y = 0 when grounded so character NEVER floats or sinks!
  let dy = 0;
  if (groundLegs) {
    dy = groundShiftY(backLeg, frontLeg);
    backLeg = shiftLeg(backLeg, dy);
    frontLeg = shiftLeg(frontLeg, dy);
  }

  const hip: Vec2 = { x: hipX, y: hipY + dy };
  // Torso rises from hip along torsoAngle, with subtle breathing lift on chest & shoulders
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + breathApplied,
  };
  const neck: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 2.2,
    y: chest.y - Math.cos(torsoAngle) * 2.2,
  };
  const head: Vec2 = {
    x: neck.x + Math.sin(torsoAngle + headAngle) * 3.8,
    y: neck.y - Math.cos(torsoAngle + headAngle) * 3.8,
  };

  // Side-profile shoulders with dynamic shoulder-twist offset during horizontal slashes & thrusts!
  const shoulderBack: Vec2 = {
    x: chest.x - Math.cos(torsoAngle) * 1.4 - shoulderTwist * 0.65,
    y: chest.y + 0.8,
  };
  const shoulderFront: Vec2 = {
    x: chest.x + Math.cos(torsoAngle) * 1.2 + shoulderTwist * 0.85,
    y: chest.y + 1.0,
  };

  const backArm = solveArmFK(shoulderBack, upperArmLen, foreArmLen, leftUpper, leftFore);
  const frontArm = solveArmFK(shoulderFront, upperArmLen, foreArmLen, rightUpper, rightFore);

  // Populate dual-wield off-hand socket (e.g. Song Chùy Đồng Cổ renders in BOTH hands!)
  if (gripStyle === 'dual_wield' && swordVisible && !gourdVisible && !incenseVisible && !isRangedAiming) {
    const offAngle =
      p.action === 'attack' || p.action === 'heavy_attack'
        ? -swordAngle * 0.65 + (p.comboStep === 2 ? 0.25 : -0.25)
        : isRunning
          ? -32 * DEG
          : -18 * DEG;
    offHandWeaponSocket = {
      x: backArm.hand.x,
      y: backArm.hand.y,
      angle: offAngle,
      visible: true,
      scaleX: offHandScaleX,
    };
  }

  // Populate active ranged weapon socket when firing bow / arquebus / flintlock
  if (isRangedAiming && p.equippedRanged) {
    const rDef = RANGED_WEAPON_DEFINITIONS[p.equippedRanged];
    const recoilPitch =
      rDef?.rangedKind === 'arquebus'
        ? -0.14 * Math.min(1, (p.rangedAimTimer ?? 0) / 0.36)
        : 0;
    rangedSocket = {
      x: frontArm.hand.x + (rDef?.rangedKind === 'bow' ? 2 : 0),
      y: frontArm.hand.y + (rDef?.rangedKind === 'arquebus' ? -1 : 0),
      angle: recoilPitch,
      visible: true,
    };
  }

  return {
    hip,
    chest,
    shoulderBack,
    shoulderFront,
    neck,
    head,
    torsoAngle,
    headAngle,
    breathOffset: breathApplied,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    rightHandSocket: {
      x: frontArm.hand.x,
      y: frontArm.hand.y,
      angle: swordAngle,
      visible: swordVisible,
      scaleX: swordScaleX,
    },
    offHandWeaponSocket,
    rangedSocket,
    leftHandSocket: {
      x: backArm.hand.x,
      y: backArm.hand.y,
      angle: gourdAngle,
      visible: gourdVisible,
    },
    incenseSocket: {
      x: frontArm.hand.x,
      y: frontArm.hand.y,
      angle: incenseAngle,
      visible: incenseVisible,
    },
    plantedBlade,
    heavyChargeGlow,
    cloakLift,
    ribbonLift,
    isKneeling,
    isDead,
    showDeflectGlint,
    somersaultAngle,
    slashArc,
  };
}

// --- KẺ ĐỊCH 1: VONG HỒN LÍNH QUÈN (Hunched Undead Ming Spearman Procedural Skeletal Rig) ---
export function solveVongHonPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer'>,
  time: number,
): VongHonRigPose {
  const thighLen = 7.5;
  const shinLen = 7.5;
  const isMoving = Math.abs(e.vx) > 4;
  const cycle = e.animTime * 5.2;

  let torsoAngle = 24 * DEG; // perpetually hunched undead posture
  let frontThigh = 0.06;
  let frontKnee = 0.14;
  let backThigh = -0.12;
  let backKnee = 0.12;

  if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    frontThigh = fSin * 30 * DEG + 8 * DEG;
    frontKnee = Math.max(8 * DEG, (-fCos * 0.5 + 0.5) * 44 * DEG);
    backThigh = bSin * 30 * DEG + 8 * DEG;
    backKnee = Math.max(8 * DEG, (-bCos * 0.5 + 0.5) * 44 * DEG);
  }

  let rightUpper = 78 * DEG;
  let rightFore = 22 * DEG;
  let leftUpper = 96 * DEG;
  let leftFore = 42 * DEG;
  let spearAngle = 8 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    torsoAngle = (24 + 52 * deathT) * DEG;
    frontThigh = (8 + 60 * deathT) * DEG;
    frontKnee = (14 + 94 * deathT) * DEG;
    backThigh = (-12 - 6 * deathT) * DEG;
    backKnee = (12 + 102 * deathT) * DEG;
    rightUpper = (78 + 18 * deathT) * DEG;
    rightFore = (22 + 54 * deathT) * DEG;
    leftUpper = (96 + 8 * deathT) * DEG;
    leftFore = (42 + 44 * deathT) * DEG;
    spearAngle = (8 - 6 * deathT) * DEG;
  } else if (e.state === 'windup') {
    torsoAngle = 14 * DEG;
    rightUpper = 145 * DEG;
    rightFore = 165 * DEG;
    leftUpper = 42 * DEG;
    leftFore = 10 * DEG;
    spearAngle = -4 * DEG; // coiled back ready to jab!
  } else if (e.state === 'attack') {
    torsoAngle = 34 * DEG;
    rightUpper = 8 * DEG;
    rightFore = 2 * DEG;
    leftUpper = 24 * DEG;
    leftFore = 4 * DEG;
    spearAngle = 2 * DEG; // full forward spear thrust!
  } else if (e.state === 'staggered') {
    // Hunched forward & head drooping heavily during 2.8s Stagger!
    torsoAngle = 46 * DEG;
    frontThigh = 24 * DEG;
    frontKnee = 34 * DEG;
    backThigh = -14 * DEG;
    backKnee = 30 * DEG;
    rightUpper = 92 * DEG;
    rightFore = 84 * DEG;
    leftUpper = 96 * DEG;
    leftFore = 82 * DEG;
    spearAngle = 62 * DEG;
  } else if (e.state === 'hurt') {
    torsoAngle = -8 * DEG;
    rightUpper = 115 * DEG;
    rightFore = 92 * DEG;
    spearAngle = 45 * DEG;
  }

  const hipY = isDying ? -14.8 + 7.4 * deathT : -14.8 + Math.sin(time * 2.2) * 0.5;
  let backLeg = solveLegFK({ x: -1.6, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.0, 0);
  let frontLeg = solveLegFK({ x: 1.0, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.0, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * 10.5,
    y: hip.y - Math.cos(torsoAngle) * 10.5,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + (isDying ? 28 : 14) * DEG) * 4.5,
    y: chest.y - Math.cos(torsoAngle + (isDying ? 28 : 14) * DEG) * 4.5,
  };

  const backArm = solveArmFK({ x: chest.x - 1, y: chest.y + 1 }, 6.0, 6.0, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1, y: chest.y + 1 }, 6.0, 6.0, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    spearSocket: {
      x: isDying ? frontArm.hand.x + 5 * deathT : frontArm.hand.x,
      y: isDying ? frontArm.hand.y * (1 - deathT) - 1.5 * deathT : frontArm.hand.y,
      angle: spearAngle,
      visible: true,
    },
  };
}

// --- KẺ ĐỊCH 2: QUỶ SAI GÁC CỔNG — TINH ANH (Towering ~1.55x Horned Demon Executioner Procedural Skeletal Rig) ---
export function solveQuySaiPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer'>,
  time: number,
): QuySaiRigPose {
  const thighLen = 12.5;
  const shinLen = 12.5;
  const torsoLen = 18.0;
  const upperArmLen = 10.5;
  const foreArmLen = 10.0;
  const isMoving = Math.abs(e.vx) > 5;
  const cycle = e.animTime * 4.4;
  const breath = Math.sin(time * 2.0) * 1.2;

  let hipY = -24.5;
  let torsoAngle = 10 * DEG;
  let frontHipOffset = 2.0;
  let backHipOffset = -2.5;
  let frontThigh = 8 * DEG;
  let frontKnee = 12 * DEG;
  let backThigh = -12 * DEG;
  let backKnee = 10 * DEG;

  // Guard / Patrol: heavy serrated Đại Đao rested across shoulder/held ready with both hands
  let rightUpper = 42 * DEG;
  let rightFore = -56 * DEG;
  let leftUpper = 62 * DEG;
  let leftFore = -38 * DEG;
  let bladeAngle = -132 * DEG; // resting menacingly back over shoulder!

  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isStaggered = e.state === 'staggered';
  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    // 0.5s Heavy kneeling collapse onto flagstones & Đại Đao tumbling to the ground!
    hipY = -24.5 + 13.8 * deathT;
    torsoAngle = (10 + 58 * deathT) * DEG;
    frontThigh = (8 + 62 * deathT) * DEG;
    frontKnee = (12 + 96 * deathT) * DEG;
    backThigh = (-12 - 6 * deathT) * DEG;
    backKnee = (10 + 106 * deathT) * DEG;
    rightUpper = (42 + 54 * deathT) * DEG;
    rightFore = (-56 + 138 * deathT) * DEG;
    leftUpper = (62 + 38 * deathT) * DEG;
    leftFore = (-38 + 124 * deathT) * DEG;
    bladeAngle = (-132 + 136 * deathT) * DEG;
  } else if (isStaggered) {
    // Slumped heavily forward with bowed head & drooping Đại Đao during 2.8s Stagger!
    hipY = -16.5;
    torsoAngle = 42 * DEG;
    frontThigh = 50 * DEG;
    frontKnee = 58 * DEG;
    backThigh = -18 * DEG;
    backKnee = 74 * DEG;
    rightUpper = 92 * DEG;
    rightFore = 82 * DEG;
    leftUpper = 98 * DEG;
    leftFore = 86 * DEG;
    bladeAngle = 76 * DEG; // cleaver slumped toward the ground
  } else if (isWindup) {
    // Hoisting colossal Đại Đao high overhead with BOTH hands!
    hipY = -23.5;
    torsoAngle = -14 * DEG;
    frontThigh = 18 * DEG;
    frontKnee = 20 * DEG;
    backThigh = -22 * DEG;
    backKnee = 14 * DEG;
    rightUpper = -108 * DEG;
    rightFore = -126 * DEG;
    leftUpper = -88 * DEG;
    leftFore = -114 * DEG;
    bladeAngle = -148 * DEG; // raised high overhead ready to smash down!
  } else if (isAttack) {
    // Devastating two-handed overhead cleave downward!
    hipY = -22.0;
    torsoAngle = 28 * DEG;
    frontThigh = 30 * DEG;
    frontKnee = 28 * DEG;
    backThigh = -32 * DEG;
    backKnee = 14 * DEG;
    rightUpper = 24 * DEG;
    rightFore = 34 * DEG;
    leftUpper = 36 * DEG;
    leftFore = 42 * DEG;
    bladeAngle = 38 * DEG; // slammed forward-downward!
  } else if (isMoving) {
    // Heavy stomping stride
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    hipY = -24.0 - Math.abs(fSin) * 1.4;
    torsoAngle = 14 * DEG;
    frontThigh = fSin * 32 * DEG + 6 * DEG;
    frontKnee = Math.max(8 * DEG, (-fCos * 0.5 + 0.5) * 46 * DEG);
    backThigh = bSin * 32 * DEG + 6 * DEG;
    backKnee = Math.max(8 * DEG, (-bCos * 0.5 + 0.5) * 46 * DEG);
  }

  let backLeg = solveLegFK({ x: backHipOffset, y: hipY }, thighLen, shinLen, backThigh, backKnee, 6.5, 0);
  let frontLeg = solveLegFK({ x: frontHipOffset, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 6.5, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + (isDying ? 0 : breath),
  };
  const headPitch = isDying ? 36 * DEG : isStaggered ? 26 * DEG : 6 * DEG;
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + headPitch) * 6.5,
    y: chest.y - Math.cos(torsoAngle + headPitch) * 6.5,
  };

  const backArm = solveArmFK({ x: chest.x - 2.2, y: chest.y + 2 }, upperArmLen, foreArmLen, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 2.2, y: chest.y + 2 }, upperArmLen, foreArmLen, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    bladeSocket: {
      x: isDying ? frontArm.hand.x + 8 * deathT : frontArm.hand.x,
      y: isDying ? frontArm.hand.y * (1 - deathT) - 2.2 * deathT : frontArm.hand.y,
      angle: bladeAngle,
      visible: true,
    },
    isWindup,
    isAttack,
    isStaggered,
  };
}

// --- KẺ ĐỊCH 3: CUNG THỦ XƯƠNG KHÔ (Skeleton Archer Procedural Skeletal Rig) ---
export function solveCungThuPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer'>,
  time: number,
): CungThuRigPose {
  const thighLen = 7.6;
  const shinLen = 7.6;
  const isMoving = Math.abs(e.vx) > 4;
  const cycle = e.animTime * 5.0;
  const isDrawing = e.state === 'windup';
  const isStaggered = e.state === 'staggered';

  let torsoAngle = 10 * DEG;
  let frontThigh = 8 * DEG;
  let frontKnee = 10 * DEG;
  let backThigh = -12 * DEG;
  let backKnee = 10 * DEG;

  // Front arm holds bow forward, back arm draws bowstring back toward cheek
  let rightUpper = 22 * DEG;
  let rightFore = 12 * DEG;
  let leftUpper = 58 * DEG;
  let leftFore = 30 * DEG;
  let bowAngle = 0;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    torsoAngle = (10 + 62 * deathT) * DEG;
    frontThigh = (8 + 60 * deathT) * DEG;
    frontKnee = (10 + 96 * deathT) * DEG;
    backThigh = (-12 - 6 * deathT) * DEG;
    backKnee = (10 + 104 * deathT) * DEG;
    rightUpper = (22 + 72 * deathT) * DEG;
    rightFore = (12 + 70 * deathT) * DEG;
    leftUpper = (58 + 40 * deathT) * DEG;
    leftFore = (30 + 56 * deathT) * DEG;
    bowAngle = 86 * deathT * DEG;
  } else if (isStaggered) {
    torsoAngle = 44 * DEG;
    frontThigh = 24 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -14 * DEG;
    backKnee = 32 * DEG;
    rightUpper = 92 * DEG;
    rightFore = 82 * DEG;
    leftUpper = 98 * DEG;
    leftFore = 86 * DEG;
    bowAngle = 62 * DEG;
  } else if (isDrawing) {
    torsoAngle = -4 * DEG;
    frontThigh = 14 * DEG;
    frontKnee = 14 * DEG;
    backThigh = -18 * DEG;
    backKnee = 12 * DEG;
    rightUpper = 0 * DEG; // Extended straight forward holding drawn bow
    rightFore = -4 * DEG;
    leftUpper = -22 * DEG; // Pulling string back toward skull!
    leftFore = 162 * DEG;
    bowAngle = -3 * DEG;
  } else if (e.state === 'attack') {
    torsoAngle = -10 * DEG;
    rightUpper = -8 * DEG;
    rightFore = -10 * DEG;
    leftUpper = 140 * DEG;
    leftFore = 155 * DEG;
    bowAngle = -8 * DEG;
  } else if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    frontThigh = fSin * 28 * DEG + 6 * DEG;
    frontKnee = Math.max(8 * DEG, (-fCos * 0.5 + 0.5) * 40 * DEG);
    backThigh = bSin * 28 * DEG + 6 * DEG;
    backKnee = Math.max(8 * DEG, (-bCos * 0.5 + 0.5) * 40 * DEG);
  }

  const hipY = isDying ? -15.0 + 7.6 * deathT : -15.0 + Math.sin(time * 2.4) * 0.45;
  let backLeg = solveLegFK({ x: -1.6, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.0, 0);
  let frontLeg = solveLegFK({ x: 1.0, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.0, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * 10.6,
    y: hip.y - Math.cos(torsoAngle) * 10.6,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + (isDying ? 28 : 6) * DEG) * 4.6,
    y: chest.y - Math.cos(torsoAngle + (isDying ? 28 : 6) * DEG) * 4.6,
  };

  const backArm = solveArmFK({ x: chest.x - 1, y: chest.y + 1 }, 5.8, 5.8, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1.2, y: chest.y + 1 }, 6.0, 6.0, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    bowSocket: {
      x: isDying ? frontArm.hand.x + 4 * deathT : frontArm.hand.x,
      y: isDying ? frontArm.hand.y * (1 - deathT) - 1.5 * deathT : frontArm.hand.y,
      angle: bowAngle,
      visible: true,
    },
    isDrawing,
    isStaggered,
  };
}

// --- MINI-BOSS: MẠNH BÀ (BIẾN DỊ) (Hunched Blind Crone with Back Cauldron & Colossal Bronze Ladle) ---
export function solveManhBaPose(
  e: Pick<
    EnemyEntity,
    | 'state'
    | 'vx'
    | 'animTime'
    | 'stateTimer'
    | 'bossMove'
    | 'perilousWarning'
    | 'comboSwingIndex'
    | 'phase2Triggered'
  >,
  time: number,
): ManhBaRigPose {
  const thighLen = 11.2;
  const shinLen = 11.4;
  const torsoLen = 16.5;
  const upperArmLen = 10.2;
  const foreArmLen = 9.8;
  const isMoving = Math.abs(e.vx) > 5;
  const cycle = e.animTime * 4.6;
  const breath = Math.sin(time * 2.3) * 1.1;

  const move = e.bossMove ?? 'ladle_combo';
  const swingIdx = e.comboSwingIndex ?? 0;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isStaggered = e.state === 'staggered';
  const isPhase2 = Boolean(e.phase2Triggered);
  const isPerilous = Boolean(e.perilousWarning) && (isWindup || isAttack);
  const isSpinning = isAttack && move === 'perilous_spin';
  const spinPhase = time * (isPhase2 ? 22 : 18);

  let hipY = -22.2;
  let torsoAngle = 28 * DEG; // Deeply hunched, eerie crone silhouette!
  let frontThigh = 12 * DEG;
  let frontKnee = 16 * DEG;
  let backThigh = -12 * DEG;
  let backKnee = 14 * DEG;

  let rightUpper = 56 * DEG;
  let rightFore = 16 * DEG;
  let leftUpper = 72 * DEG;
  let leftFore = 34 * DEG;
  let ladleAngle = 28 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    hipY = -22.2 + 11.8 * deathT;
    torsoAngle = (28 + 48 * deathT) * DEG;
    frontThigh = (12 + 56 * deathT) * DEG;
    frontKnee = (16 + 92 * deathT) * DEG;
    backThigh = (-12 - 6 * deathT) * DEG;
    backKnee = (14 + 100 * deathT) * DEG;
    rightUpper = (56 + 40 * deathT) * DEG;
    rightFore = (16 + 70 * deathT) * DEG;
    leftUpper = (72 + 28 * deathT) * DEG;
    leftFore = (34 + 54 * deathT) * DEG;
    ladleAngle = (28 - 22 * deathT) * DEG;
  } else if (isStaggered) {
    hipY = -15.5;
    torsoAngle = 54 * DEG;
    frontThigh = 44 * DEG;
    frontKnee = 54 * DEG;
    backThigh = -16 * DEG;
    backKnee = 68 * DEG;
    rightUpper = 95 * DEG;
    rightFore = 86 * DEG;
    leftUpper = 98 * DEG;
    leftFore = 88 * DEG;
    ladleAngle = 82 * DEG;
  } else if (isWindup) {
    if (move === 'ladle_combo' || move === 'gap_closer_lunge') {
      if (move === 'ladle_combo' && swingIdx === 0) {
        // Combo Hit 1 windup: pulled back horizontally for wide sweep
        hipY = -21.2;
        torsoAngle = 14 * DEG;
        rightUpper = 144 * DEG;
        rightFore = 158 * DEG;
        leftUpper = 38 * DEG;
        leftFore = 10 * DEG;
        ladleAngle = 164 * DEG;
      } else if (move === 'ladle_combo' && swingIdx === 1) {
        // Combo Hit 2 windup: low reverse coil for backhand sweep
        hipY = -20.2;
        torsoAngle = 36 * DEG;
        rightUpper = 112 * DEG;
        rightFore = 128 * DEG;
        leftUpper = 62 * DEG;
        leftFore = 40 * DEG;
        ladleAngle = 122 * DEG;
      } else {
        // Combo Hit 3 (delayed overhead slam) OR Estus-Punish Gap-Closer Lunge!
        hipY = -22.8;
        torsoAngle = -2 * DEG;
        rightUpper = -118 * DEG;
        rightFore = -132 * DEG;
        leftUpper = -94 * DEG;
        leftFore = -118 * DEG;
        ladleAngle = -146 * DEG;
      }
    } else if (move === 'soup_splash') {
      // Reaches back into bubbling cauldron to scoop glowing emerald broth!
      hipY = -20.5;
      torsoAngle = 36 * DEG;
      rightUpper = -152 * DEG;
      rightFore = -170 * DEG;
      leftUpper = 42 * DEG;
      leftFore = 12 * DEG;
      ladleAngle = -165 * DEG;
    } else if (move === 'spirit_orbs') {
      // Lifts both arms & cauldron skyward channeling violet soul wisps!
      hipY = -23.0;
      torsoAngle = 8 * DEG;
      rightUpper = -92 * DEG;
      rightFore = -108 * DEG;
      leftUpper = -76 * DEG;
      leftFore = -96 * DEG;
      ladleAngle = -90 * DEG;
    } else {
      // Red Kanji Perilous Spin crouch-coil!
      hipY = -18.5;
      torsoAngle = 42 * DEG;
      frontThigh = 34 * DEG;
      frontKnee = 42 * DEG;
      backThigh = -26 * DEG;
      backKnee = 28 * DEG;
      rightUpper = 148 * DEG;
      rightFore = 162 * DEG;
      leftUpper = 18 * DEG;
      leftFore = -18 * DEG;
      ladleAngle = 172 * DEG;
    }
  } else if (isAttack) {
    if (move === 'ladle_combo' || move === 'gap_closer_lunge') {
      if (move === 'ladle_combo' && swingIdx === 0) {
        // Horizontal sweep 1
        hipY = -20.8;
        torsoAngle = 32 * DEG;
        frontThigh = 26 * DEG;
        frontKnee = 24 * DEG;
        backThigh = -24 * DEG;
        backKnee = 14 * DEG;
        rightUpper = 8 * DEG;
        rightFore = -4 * DEG;
        leftUpper = 122 * DEG;
        leftFore = 104 * DEG;
        ladleAngle = -4 * DEG;
      } else if (move === 'ladle_combo' && swingIdx === 1) {
        // Rising cross sweep 2
        hipY = -21.4;
        torsoAngle = 18 * DEG;
        frontThigh = 22 * DEG;
        frontKnee = 20 * DEG;
        backThigh = -20 * DEG;
        backKnee = 14 * DEG;
        rightUpper = -28 * DEG;
        rightFore = -42 * DEG;
        leftUpper = 92 * DEG;
        leftFore = 74 * DEG;
        ladleAngle = -44 * DEG;
      } else {
        // Delayed Overhead Slam (Hit 3) / Gap-Closer Lunge impact!
        hipY = -19.6;
        torsoAngle = 42 * DEG;
        frontThigh = 30 * DEG;
        frontKnee = 28 * DEG;
        backThigh = -30 * DEG;
        backKnee = 14 * DEG;
        rightUpper = 24 * DEG;
        rightFore = 38 * DEG;
        leftUpper = 40 * DEG;
        leftFore = 48 * DEG;
        ladleAngle = 38 * DEG;
      }
    } else if (move === 'soup_splash') {
      // Sweeps ladle forward hurling 3 waves of Canh Vong Tình!
      hipY = -21.2;
      torsoAngle = 22 * DEG;
      rightUpper = 8 * DEG;
      rightFore = -4 * DEG;
      leftUpper = 68 * DEG;
      leftFore = 42 * DEG;
      ladleAngle = -6 * DEG;
    } else if (move === 'spirit_orbs') {
      // Slams ladle butt into flagstones releasing 3 purple spirit wisps!
      hipY = -19.2;
      torsoAngle = 46 * DEG;
      frontThigh = 28 * DEG;
      frontKnee = 36 * DEG;
      backThigh = -22 * DEG;
      backKnee = 26 * DEG;
      rightUpper = 64 * DEG;
      rightFore = 82 * DEG;
      leftUpper = 48 * DEG;
      leftFore = 72 * DEG;
      ladleAngle = 86 * DEG;
    } else {
      // Perilous Whirlwind Charge!
      const sweep = Math.sin(spinPhase);
      hipY = -20.5;
      torsoAngle = 28 * DEG + sweep * 12 * DEG;
      frontThigh = sweep * 32 * DEG + 12 * DEG;
      frontKnee = 22 * DEG;
      backThigh = -sweep * 32 * DEG - 8 * DEG;
      backKnee = 22 * DEG;
      rightUpper = sweep * 95 * DEG;
      rightFore = sweep * 85 * DEG;
      leftUpper = -sweep * 85 * DEG;
      leftFore = -sweep * 75 * DEG;
      ladleAngle = sweep * 145 * DEG;
    }
  } else if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    hipY = -21.8 - Math.abs(fSin) * 1.2;
    torsoAngle = 30 * DEG;
    frontThigh = fSin * 28 * DEG + 8 * DEG;
    frontKnee = Math.max(10 * DEG, (-fCos * 0.5 + 0.5) * 42 * DEG);
    backThigh = bSin * 28 * DEG + 8 * DEG;
    backKnee = Math.max(10 * DEG, (-bCos * 0.5 + 0.5) * 42 * DEG);
  }

  let backLeg = solveLegFK({ x: -2.0, y: hipY }, thighLen, shinLen, backThigh, backKnee, 5.5, 0);
  let frontLeg = solveLegFK({ x: 1.8, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 5.5, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + breath,
  };
  const headPitch = isStaggered ? 24 * DEG : 18 * DEG;
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + headPitch) * 6.0,
    y: chest.y - Math.cos(torsoAngle + headPitch) * 6.0,
  };
  // Bubbling cauldron strapped directly to her hunched upper back!
  const cauldron: Vec2 = {
    x: chest.x - Math.cos(torsoAngle) * 7.8,
    y: chest.y - Math.sin(torsoAngle) * 5.2 + 2.5,
  };

  const backArm = solveArmFK({ x: chest.x - 1.8, y: chest.y + 1.8 }, upperArmLen, foreArmLen, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 2.0, y: chest.y + 1.8 }, upperArmLen, foreArmLen, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    cauldron,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    ladleSocket: {
      x: isDying ? frontArm.hand.x + 8 * deathT : frontArm.hand.x,
      y: isDying ? frontArm.hand.y * (1 - deathT) - 2.0 * deathT : frontArm.hand.y,
      angle: ladleAngle,
      visible: true,
    },
    isWindup,
    isAttack,
    isSpinning,
    isPerilous,
    isStaggered,
    isPhase2,
    spinPhase,
  };
}

// --- MINI-BOSS: HUYẾT MÃ (QUỶ HÚT MÁU) — 4-LEGGED SKELETAL DEMON WARHORSE RIG ---
export interface HuyetMaRigPose {
  rump: Vec2;
  chest: Vec2;
  neckMid: Vec2;
  head: Vec2;
  jawOpen: number; // 0..1
  backHindLeg: LegJoints;
  frontHindLeg: LegJoints;
  backForeLeg: LegJoints;
  frontForeLeg: LegJoints;
  tailTip: Vec2;
  isRearing: boolean;
  isDashing: boolean;
  isFireSweep: boolean;
  isBloodBite: boolean;
  isWindup: boolean;
  isStaggered: boolean;
  fireAngle: number; // sweeps 0 -> -PI during fire_sweep_180
}

export function solveHuyetMaPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer' | 'bossMove' | 'perilousWarning'>,
  time: number,
): HuyetMaRigPose {
  const move = e.bossMove ?? 'flame_dash';
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isStaggered = e.state === 'staggered';
  const isMoving = Math.abs(e.vx) > 6;
  const isDashing = isAttack && move === 'flame_dash';
  const isFireSweep = isAttack && move === 'fire_sweep_180';
  const isBloodBite = (isWindup || isAttack) && move === 'blood_bite';
  const isRearing = (isWindup && move === 'fire_sweep_180') || isFireSweep;

  const gallopRate = isDashing ? 16 : isMoving ? 9.5 : 3.2;
  const g = e.animTime * gallopRate;

  let bodyY = -20.5 + Math.sin(time * 3.0) * 0.8;
  let bodyPitch = 0; // negative = rearing chest upward
  let neckAngle = -36 * DEG; // forward-upward from chest
  let jawOpen = 0.15;
  let fireAngle = 0;

  let bhThigh = -12 * DEG;
  let bhKnee = 16 * DEG;
  let fhThigh = 10 * DEG;
  let fhKnee = 12 * DEG;
  let bfThigh = -8 * DEG;
  let bfKnee = 10 * DEG;
  let ffThigh = 12 * DEG;
  let ffKnee = 8 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    bodyY = -20.5 + 11.2 * deathT;
    bodyPitch = 24 * deathT * DEG;
    neckAngle = (-36 + 98 * deathT) * DEG;
    jawOpen = 0.65 * deathT;
    bhThigh = (-12 + 64 * deathT) * DEG;
    bhKnee = (16 + 82 * deathT) * DEG;
    fhThigh = (10 + 44 * deathT) * DEG;
    fhKnee = (12 + 86 * deathT) * DEG;
    bfThigh = (-8 + 70 * deathT) * DEG;
    bfKnee = (10 + 94 * deathT) * DEG;
    ffThigh = (12 + 52 * deathT) * DEG;
    ffKnee = (8 + 96 * deathT) * DEG;
  } else if (isStaggered) {
    bodyY = -14.5;
    bodyPitch = 18 * DEG;
    neckAngle = 42 * DEG; // skull drooping heavily down
    jawOpen = 0.45;
    bhThigh = 28 * DEG;
    bhKnee = 42 * DEG;
    fhThigh = 22 * DEG;
    fhKnee = 48 * DEG;
    bfThigh = 44 * DEG;
    bfKnee = 58 * DEG;
    ffThigh = 40 * DEG;
    ffKnee = 64 * DEG;
  } else if (isRearing) {
    // Rears high onto hind legs while sweeping crimson fire 180° from ground straight into the sky!
    bodyY = -22.5;
    bodyPitch = -34 * DEG;
    const sweepProg = isFireSweep ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.85)) : 0;
    fireAngle = 12 * DEG - sweepProg * (192 * DEG); // 0° ground -> -180° high overhead!
    neckAngle = -20 * DEG - sweepProg * 72 * DEG;
    jawOpen = isFireSweep ? 1.0 : 0.6;
    bhThigh = 24 * DEG;
    bhKnee = 36 * DEG;
    fhThigh = 14 * DEG;
    fhKnee = 30 * DEG;
    bfThigh = -52 * DEG + Math.sin(time * 14) * 14 * DEG;
    bfKnee = 78 * DEG;
    ffThigh = -64 * DEG - Math.sin(time * 14) * 14 * DEG;
    ffKnee = 68 * DEG;
  } else if (isBloodBite) {
    if (isWindup) {
      // Coiled predatory crouch with jaws stretched wide
      bodyY = -17.5;
      bodyPitch = 10 * DEG;
      neckAngle = -56 * DEG;
      jawOpen = 0.95;
      bhThigh = 30 * DEG;
      bhKnee = 34 * DEG;
      fhThigh = 22 * DEG;
      fhKnee = 28 * DEG;
      bfThigh = -26 * DEG;
      bfKnee = 44 * DEG;
      ffThigh = -18 * DEG;
      ffKnee = 38 * DEG;
    } else {
      // Feral vampiric lunge biting forward!
      bodyY = -19.5;
      bodyPitch = 4 * DEG;
      neckAngle = 6 * DEG;
      jawOpen = 0.85;
      bhThigh = -38 * DEG;
      bhKnee = 24 * DEG;
      fhThigh = -26 * DEG;
      fhKnee = 18 * DEG;
      bfThigh = 38 * DEG;
      bfKnee = 14 * DEG;
      ffThigh = 46 * DEG;
      ffKnee = 10 * DEG;
    }
  } else if (isDashing || isMoving) {
    // Articulated 4-beat warhorse gallop
    const amp = isDashing ? 42 * DEG : 26 * DEG;
    bodyY = -20.5 - Math.abs(Math.sin(g)) * (isDashing ? 2.8 : 1.4);
    bodyPitch = isDashing ? 8 * DEG : 2 * DEG;
    neckAngle = isDashing ? -6 * DEG : -28 * DEG;
    jawOpen = isDashing ? 0.65 : 0.2;
    bhThigh = Math.sin(g) * amp - 6 * DEG;
    bhKnee = Math.max(8 * DEG, (-Math.cos(g) * 0.5 + 0.5) * 48 * DEG);
    fhThigh = Math.sin(g + 0.7) * amp - 4 * DEG;
    fhKnee = Math.max(8 * DEG, (-Math.cos(g + 0.7) * 0.5 + 0.5) * 48 * DEG);
    bfThigh = Math.sin(g + Math.PI) * amp + 6 * DEG;
    bfKnee = Math.max(8 * DEG, (-Math.cos(g + Math.PI) * 0.5 + 0.5) * 52 * DEG);
    ffThigh = Math.sin(g + Math.PI + 0.65) * amp + 8 * DEG;
    ffKnee = Math.max(8 * DEG, (-Math.cos(g + Math.PI + 0.65) * 0.5 + 0.5) * 52 * DEG);
  }

  const rump: Vec2 = {
    x: -11,
    y: bodyY + Math.sin(bodyPitch) * -8,
  };
  const chest: Vec2 = {
    x: 11,
    y: bodyY + Math.sin(bodyPitch) * 10,
  };

  const legUpper = 10.2;
  const legLower = 10.2;
  let backHindLeg = solveLegFK({ x: rump.x - 1.5, y: rump.y + 1 }, legUpper, legLower, bhThigh, bhKnee, 3.2, 0);
  let frontHindLeg = solveLegFK({ x: rump.x + 2.0, y: rump.y + 1.5 }, legUpper, legLower, fhThigh, fhKnee, 3.2, 0);
  let backForeLeg = solveLegFK({ x: chest.x - 2.0, y: chest.y + 1 }, legUpper, legLower, bfThigh, bfKnee, 3.2, 0);
  let frontForeLeg = solveLegFK({ x: chest.x + 1.5, y: chest.y + 1.5 }, legUpper, legLower, ffThigh, ffKnee, 3.2, 0);

  // Snap lowest grounded hoof to y = 0 (hind hooves when rearing)
  const lowestHoof = isRearing
    ? Math.max(backHindLeg.ankle.y, frontHindLeg.ankle.y)
    : Math.max(backHindLeg.ankle.y, frontHindLeg.ankle.y, backForeLeg.ankle.y, frontForeLeg.ankle.y);
  const dy = -lowestHoof;

  backHindLeg = shiftLeg(backHindLeg, dy);
  frontHindLeg = shiftLeg(frontHindLeg, dy);
  backForeLeg = shiftLeg(backForeLeg, dy);
  frontForeLeg = shiftLeg(frontForeLeg, dy);

  const rFinal: Vec2 = { x: rump.x, y: rump.y + dy };
  const cFinal: Vec2 = { x: chest.x, y: chest.y + dy };
  const neckMid: Vec2 = {
    x: cFinal.x + Math.cos(neckAngle) * 7.5,
    y: cFinal.y + Math.sin(neckAngle) * 7.5 - 2.5,
  };
  const head: Vec2 = {
    x: neckMid.x + Math.cos(neckAngle * 0.7) * 7.0,
    y: neckMid.y + Math.sin(neckAngle * 0.7) * 6.0 - 1.5,
  };
  const tailWave = Math.sin(time * (isDashing ? 16 : 7.5)) * 4.5;
  const tailTip: Vec2 = {
    x: rFinal.x - 12 - (isDashing ? 5 : 0),
    y: rFinal.y + 4 + tailWave,
  };

  return {
    rump: rFinal,
    chest: cFinal,
    neckMid,
    head,
    jawOpen,
    backHindLeg,
    frontHindLeg,
    backForeLeg,
    frontForeLeg,
    tailTip,
    isRearing,
    isDashing,
    isFireSweep,
    isBloodBite,
    isWindup,
    isStaggered,
    fireAngle,
  };
}

// --- ACT 2 ENEMY 1: TÀN BINH NHIỄM HẮC KHÍ (Vietnamese Lê-era Corrupted Warrior Skeletal Rig) ---
export interface TanBinhRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  weaponSocket: WeaponSocket;
  useBroadsword: boolean;
  isWindup: boolean;
  isAttacking: boolean;
  isGuarding: boolean;
  isStaggered: boolean;
  isDying: boolean;
}

export function solveTanBinhPose(
  e: Pick<EnemyEntity, 'id' | 'state' | 'vx' | 'animTime' | 'stateTimer'>,
  time: number,
): TanBinhRigPose {
  const thighLen = 8.2;
  const shinLen = 8.2;
  const torsoLen = 10.6;
  const useBroadsword = e.id.includes('_2');
  const isMoving = Math.abs(e.vx) > 4;
  const cycle = e.animTime * 6.0;
  const breath = Math.sin(time * 2.8 + e.animTime) * 0.6;

  let torsoAngle = 9 * DEG;
  let hipY = -16.2;
  let frontThigh = 10 * DEG;
  let frontKnee = 12 * DEG;
  let backThigh = -12 * DEG;
  let backKnee = 14 * DEG;

  if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    torsoAngle = 15 * DEG;
    hipY = -15.6 - Math.abs(fSin) * 1.1;
    frontThigh = fSin * 36 * DEG + 6 * DEG;
    frontKnee = Math.max(6 * DEG, (-fCos * 0.5 + 0.5) * 48 * DEG);
    backThigh = bSin * 36 * DEG + 6 * DEG;
    backKnee = Math.max(6 * DEG, (-bCos * 0.5 + 0.5) * 48 * DEG);
  }

  let rightUpper = useBroadsword ? 72 * DEG : 84 * DEG;
  let rightFore = useBroadsword ? 34 * DEG : 18 * DEG;
  let leftUpper = useBroadsword ? 92 * DEG : 54 * DEG;
  let leftFore = useBroadsword ? 60 * DEG : 22 * DEG;
  let weaponAngle = useBroadsword ? -28 * DEG : 6 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    torsoAngle = (12 + 64 * deathT) * DEG;
    hipY = -16.2 + 8.5 * deathT;
    frontThigh = (10 + 58 * deathT) * DEG;
    frontKnee = (12 + 95 * deathT) * DEG;
    backThigh = (-12 - 10 * deathT) * DEG;
    backKnee = (14 + 98 * deathT) * DEG;
    rightUpper = (76 + 24 * deathT) * DEG;
    rightFore = (26 + 52 * deathT) * DEG;
    leftUpper = (80 + 18 * deathT) * DEG;
    leftFore = (40 + 48 * deathT) * DEG;
    weaponAngle = (10 + 25 * deathT) * DEG;
  } else if (e.state === 'guard') {
    torsoAngle = 6 * DEG;
    hipY = -15.2;
    frontThigh = 20 * DEG;
    frontKnee = 26 * DEG;
    backThigh = -16 * DEG;
    backKnee = 20 * DEG;
    rightUpper = 56 * DEG;
    rightFore = -22 * DEG;
    leftUpper = 42 * DEG;
    leftFore = -12 * DEG;
    weaponAngle = useBroadsword ? -58 * DEG : -16 * DEG;
  } else if (e.state === 'windup') {
    torsoAngle = -8 * DEG;
    hipY = -15.0;
    frontThigh = 22 * DEG;
    frontKnee = 28 * DEG;
    backThigh = -20 * DEG;
    backKnee = 22 * DEG;
    if (useBroadsword) {
      rightUpper = -118 * DEG;
      rightFore = -152 * DEG;
      leftUpper = 40 * DEG;
      leftFore = -20 * DEG;
      weaponAngle = -152 * DEG;
    } else {
      rightUpper = 148 * DEG;
      rightFore = 166 * DEG;
      leftUpper = 40 * DEG;
      leftFore = 8 * DEG;
      weaponAngle = -5 * DEG;
    }
  } else if (e.state === 'attack') {
    torsoAngle = 28 * DEG;
    hipY = -14.8;
    frontThigh = 34 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -28 * DEG;
    backKnee = 16 * DEG;
    if (useBroadsword) {
      rightUpper = 22 * DEG;
      rightFore = 28 * DEG;
      leftUpper = 112 * DEG;
      leftFore = 128 * DEG;
      weaponAngle = 32 * DEG;
    } else {
      rightUpper = 6 * DEG;
      rightFore = 2 * DEG;
      leftUpper = 22 * DEG;
      leftFore = 4 * DEG;
      weaponAngle = 2 * DEG;
    }
  } else if (e.state === 'staggered') {
    torsoAngle = 38 * DEG;
    hipY = -14.6;
    frontThigh = 24 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -14 * DEG;
    backKnee = 30 * DEG;
    rightUpper = 104 * DEG;
    rightFore = 76 * DEG;
    leftUpper = 116 * DEG;
    leftFore = 88 * DEG;
    weaponAngle = 54 * DEG;
  } else if (e.state === 'hurt') {
    torsoAngle = -14 * DEG;
    rightUpper = 110 * DEG;
    rightFore = 68 * DEG;
    leftUpper = 86 * DEG;
    leftFore = 42 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.4, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.2, 0);
  let frontLeg = solveLegFK({ x: 1.4, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.2, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + (isDying ? 0 : breath),
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 5.2,
    y: chest.y - Math.cos(torsoAngle) * 5.2,
  };
  const backArm = solveArmFK({ x: chest.x - 1.4, y: chest.y + 1.0 }, 6.0, 5.4, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1.2, y: chest.y + 1.0 }, 6.0, 5.4, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    weaponSocket: {
      x: frontArm.hand.x,
      y: frontArm.hand.y,
      angle: weaponAngle,
      visible: true,
    },
    useBroadsword,
    isWindup: e.state === 'windup',
    isAttacking: e.state === 'attack',
    isGuarding: e.state === 'guard',
    isStaggered: e.state === 'staggered',
    isDying,
  };
}

// --- ACT 2 ENEMY 2: MỘC TINH ẨN MÌNH (Hunched Bark-and-Moss Forest Demon Skeletal Rig) ---
export interface MocTinhRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  isHidden: boolean;
  isWindup: boolean;
  isAttacking: boolean;
  isStaggered: boolean;
  isDying: boolean;
}

export function solveMocTinhPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer' | 'ambushHidden'>,
  time: number,
): MocTinhRigPose {
  const thighLen = 7.4;
  const shinLen = 7.6;
  const torsoLen = 9.6;
  const isHidden = Boolean(e.ambushHidden);
  const isMoving = Math.abs(e.vx) > 4;
  const cycle = e.animTime * 7.2;
  const breath = Math.sin(time * 3.4 + e.animTime) * 0.7;

  let torsoAngle = 32 * DEG;
  let hipY = -13.6;
  let frontThigh = 28 * DEG;
  let frontKnee = 42 * DEG;
  let backThigh = -16 * DEG;
  let backKnee = 36 * DEG;
  let rightUpper = 72 * DEG;
  let rightFore = 38 * DEG;
  let leftUpper = 94 * DEG;
  let leftFore = 52 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isHidden) {
    // Coiled low inside mossy undergrowth, claws tucked, violet eyes peering forward!
    torsoAngle = 62 * DEG;
    hipY = -9.2;
    frontThigh = 66 * DEG;
    frontKnee = 94 * DEG;
    backThigh = 48 * DEG;
    backKnee = 88 * DEG;
    rightUpper = 88 * DEG;
    rightFore = 22 * DEG;
    leftUpper = 104 * DEG;
    leftFore = 42 * DEG;
  } else if (isDying) {
    torsoAngle = (32 + 50 * deathT) * DEG;
    hipY = -13.6 + 6.5 * deathT;
    frontThigh = (28 + 44 * deathT) * DEG;
    frontKnee = (42 + 64 * deathT) * DEG;
    backThigh = (-16 - 12 * deathT) * DEG;
    backKnee = (36 + 70 * deathT) * DEG;
    rightUpper = (72 + 28 * deathT) * DEG;
    rightFore = (38 + 45 * deathT) * DEG;
  } else if (e.state === 'windup') {
    // Deep predatory crouch ready to pounce & claw!
    torsoAngle = 48 * DEG;
    hipY = -11.4;
    frontThigh = 46 * DEG;
    frontKnee = 64 * DEG;
    backThigh = -26 * DEG;
    backKnee = 54 * DEG;
    rightUpper = -115 * DEG;
    rightFore = -148 * DEG;
    leftUpper = -86 * DEG;
    leftFore = -120 * DEG;
  } else if (e.state === 'attack') {
    // Lunging slash forward with long bark claws!
    torsoAngle = 42 * DEG;
    hipY = -13.2;
    frontThigh = 42 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -38 * DEG;
    backKnee = 20 * DEG;
    rightUpper = 12 * DEG;
    rightFore = 22 * DEG;
    leftUpper = -18 * DEG;
    leftFore = 4 * DEG;
  } else if (e.state === 'staggered') {
    torsoAngle = 54 * DEG;
    hipY = -12.0;
    frontThigh = 34 * DEG;
    frontKnee = 54 * DEG;
    backThigh = -12 * DEG;
    backKnee = 46 * DEG;
    rightUpper = 112 * DEG;
    rightFore = 84 * DEG;
    leftUpper = 124 * DEG;
    leftFore = 96 * DEG;
  } else if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    torsoAngle = 36 * DEG;
    hipY = -13.0 - Math.abs(fSin) * 1.4;
    frontThigh = fSin * 42 * DEG + 18 * DEG;
    frontKnee = Math.max(18 * DEG, (-fCos * 0.5 + 0.5) * 62 * DEG);
    backThigh = bSin * 42 * DEG + 18 * DEG;
    backKnee = Math.max(18 * DEG, (-bCos * 0.5 + 0.5) * 62 * DEG);
    rightUpper = 64 * DEG + fSin * 28 * DEG;
    rightFore = 24 * DEG + fSin * 22 * DEG;
    leftUpper = 82 * DEG - fSin * 28 * DEG;
    leftFore = 36 * DEG - fSin * 22 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.6, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.5, 0);
  let frontLeg = solveLegFK({ x: 1.6, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.5, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + (isDying ? 0 : breath),
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 4.5 + 1.2,
    y: chest.y - Math.cos(torsoAngle) * 4.5,
  };
  const backArm = solveArmFK({ x: chest.x - 1.5, y: chest.y + 1.0 }, 6.8, 7.0, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1.4, y: chest.y + 1.2 }, 6.8, 7.0, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    isHidden,
    isWindup: e.state === 'windup',
    isAttacking: e.state === 'attack',
    isStaggered: e.state === 'staggered',
    isDying,
  };
}

// --- ACT 2 ENEMY 3: CUNG THỦ LỬA ĐEN (Hooded Archer Drawing Curved Warbow with Black-Flame Arrows) ---
export interface CungThuLuaDenRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  bowSocket: WeaponSocket;
  drawFactor: number; // 0 idle -> 1 fully drawn black-flame arrow!
  isStaggered: boolean;
  isDying: boolean;
}

export function solveCungThuLuaDenPose(
  e: Pick<EnemyEntity, 'state' | 'animTime' | 'stateTimer'>,
  time: number,
): CungThuLuaDenRigPose {
  const thighLen = 8.0;
  const shinLen = 8.0;
  const torsoLen = 10.2;
  const breath = Math.sin(time * 2.5 + e.animTime) * 0.55;

  let torsoAngle = 6 * DEG;
  let hipY = -15.8;
  let frontThigh = 12 * DEG;
  let frontKnee = 14 * DEG;
  let backThigh = -14 * DEG;
  let backKnee = 16 * DEG;
  let frontUpper = 64 * DEG;
  let frontFore = 48 * DEG;
  let backUpper = 92 * DEG;
  let backFore = 68 * DEG;
  let bowAngle = 14 * DEG;
  let drawFactor = 0;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    torsoAngle = (6 + 66 * deathT) * DEG;
    hipY = -15.8 + 8.0 * deathT;
    frontThigh = (12 + 54 * deathT) * DEG;
    frontKnee = (14 + 92 * deathT) * DEG;
    backThigh = (-14 - 8 * deathT) * DEG;
    backKnee = (16 + 96 * deathT) * DEG;
    frontUpper = (64 + 34 * deathT) * DEG;
    frontFore = (48 + 42 * deathT) * DEG;
    bowAngle = (14 + 36 * deathT) * DEG;
  } else if (e.state === 'windup') {
    // Progressive full warbow draw as stateTimer counts down from 0.68 -> 0!
    drawFactor = Math.max(0.18, Math.min(1, 1 - e.stateTimer / 0.68));
    torsoAngle = -4 * DEG;
    hipY = -15.2;
    frontThigh = 18 * DEG;
    frontKnee = 22 * DEG;
    backThigh = -18 * DEG;
    backKnee = 20 * DEG;
    // Front arm extends bow straight out toward target
    frontUpper = -4 * DEG;
    frontFore = -2 * DEG;
    // Back arm pulls bowstring back to cheek!
    backUpper = (-10 - drawFactor * 140) * DEG;
    backFore = (18 + drawFactor * 14) * DEG;
    bowAngle = 0;
  } else if (e.state === 'attack') {
    // Crisp release recoil!
    torsoAngle = 4 * DEG;
    frontUpper = -12 * DEG;
    frontFore = -6 * DEG;
    backUpper = -162 * DEG;
    backFore = -140 * DEG;
    bowAngle = -8 * DEG;
  } else if (e.state === 'staggered') {
    torsoAngle = 38 * DEG;
    hipY = -14.5;
    frontThigh = 24 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -12 * DEG;
    backKnee = 32 * DEG;
    frontUpper = 104 * DEG;
    frontFore = 82 * DEG;
    backUpper = 114 * DEG;
    backFore = 92 * DEG;
    bowAngle = 52 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.4, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.0, 0);
  let frontLeg = solveLegFK({ x: 1.4, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.0, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + (isDying ? 0 : breath),
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 5.0,
    y: chest.y - Math.cos(torsoAngle) * 5.0,
  };
  const frontArm = solveArmFK({ x: chest.x + 1.2, y: chest.y + 1.0 }, 5.8, 5.4, frontUpper, frontFore);
  const backArm = solveArmFK({ x: chest.x - 1.4, y: chest.y + 1.0 }, 5.8, 5.4, backUpper, backFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    bowSocket: {
      x: frontArm.hand.x,
      y: frontArm.hand.y,
      angle: bowAngle,
      visible: true,
    },
    drawFactor,
    isStaggered: e.state === 'staggered',
    isDying,
  };
}

// --- ACT 2 NPCS: LÃO TƯỢNG THẦN (BLACKSMITH) & ĐẠO SĨ THỦ ĐỀN (TEMPLE ELDER) SKELETAL RIGS ---
export interface ElderNpcRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  toolSocket: WeaponSocket;
  strikeImpact: boolean;
}

export function solveElderNpcPose(
  role: 'blacksmith' | 'dao_si' | 'ferryman',
  time: number,
): ElderNpcRigPose {
  const thighLen = 8.0;
  const shinLen = 8.0;
  const torsoLen = role === 'blacksmith' ? 10.8 : role === 'ferryman' ? 10.4 : 11.2;
  const breath = Math.sin(time * 2.2) * 0.6;

  let torsoAngle = role === 'blacksmith' ? 12 * DEG : role === 'ferryman' ? 8 * DEG : 3 * DEG;
  let hipY = role === 'ferryman' ? -15.4 : -16.0;
  let frontThigh = role === 'blacksmith' ? 14 * DEG : role === 'ferryman' ? 10 * DEG : 4 * DEG;
  let frontKnee = role === 'blacksmith' ? 16 * DEG : role === 'ferryman' ? 12 * DEG : 4 * DEG;
  let backThigh = role === 'blacksmith' ? -14 * DEG : role === 'ferryman' ? -8 * DEG : -4 * DEG;
  let backKnee = role === 'blacksmith' ? 14 * DEG : role === 'ferryman' ? 10 * DEG : 4 * DEG;
  let rightUpper = 78 * DEG;
  let rightFore = 52 * DEG;
  let leftUpper = 92 * DEG;
  let leftFore = 62 * DEG;
  let toolAngle = -30 * DEG;
  let strikeImpact = false;

  if (role === 'blacksmith') {
    const phase = (time * 0.72) % 1;
    if (phase < 0.45) {
      const u = phase / 0.45;
      const ease = u * u * (3 - 2 * u);
      torsoAngle = (10 - ease * 14) * DEG;
      rightUpper = (36 - ease * 136) * DEG;
      rightFore = (18 - ease * 158) * DEG;
      toolAngle = (-10 - ease * 110) * DEG;
    } else if (phase < 0.62) {
      const u = (phase - 0.45) / 0.17;
      torsoAngle = (-4 + u * 22) * DEG;
      rightUpper = (-100 + u * 138) * DEG;
      rightFore = (-140 + u * 164) * DEG;
      toolAngle = (-120 + u * 124) * DEG;
      if (u > 0.78) strikeImpact = true;
    } else {
      const u = (phase - 0.62) / 0.38;
      torsoAngle = (18 - u * 8) * DEG;
      rightUpper = (38 - u * 2) * DEG;
      rightFore = (24 - u * 6) * DEG;
      toolAngle = (4 - u * 14) * DEG;
    }
    leftUpper = 46 * DEG;
    leftFore = 16 * DEG;
  } else if (role === 'ferryman') {
    const sway = Math.sin(time * 1.6) * 4 * DEG;
    torsoAngle = 10 * DEG + sway * 0.35;
    rightUpper = 58 * DEG + sway;
    rightFore = 14 * DEG + sway;
    leftUpper = 72 * DEG - sway * 0.6;
    leftFore = 34 * DEG - sway * 0.6;
    toolAngle = -78 * DEG + sway * 0.4;
  } else {
    const sway = Math.sin(time * 1.8) * 3 * DEG;
    torsoAngle = 3 * DEG + sway * 0.3;
    rightUpper = 62 * DEG + sway;
    rightFore = 22 * DEG + sway;
    leftUpper = 84 * DEG - sway;
    leftFore = 44 * DEG - sway;
    toolAngle = -88 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.4, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.0, 0);
  let frontLeg = solveLegFK({ x: 1.4, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.0, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + breath,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 5.2,
    y: chest.y - Math.cos(torsoAngle) * 5.2,
  };
  const backArm = solveArmFK({ x: chest.x - 1.5, y: chest.y + 1.2 }, 6.0, 5.6, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1.3, y: chest.y + 1.2 }, 6.0, 5.6, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    toolSocket: {
      x: frontArm.hand.x,
      y: frontArm.hand.y,
      angle: toolAngle,
      visible: true,
    },
    strikeImpact,
  };
}

// --- ACT 2 ZONE 2 ENEMY 1: LÍNH THỦY BINH ĐẮM TÀU (Barnacle-Rusted Naval Halberdier) ---
export interface LinhThuyBinhRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  halberdSocket: WeaponSocket;
  isAttacking: boolean;
  isWindup: boolean;
  isStaggered: boolean;
  isDying: boolean;
}

export function solveLinhThuyBinhPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer'>,
  time: number,
): LinhThuyBinhRigPose {
  const thighLen = 8.4;
  const shinLen = 8.4;
  const torsoLen = 11.4;
  const breath = Math.sin(time * 2.4 + e.animTime) * 0.65;
  const isMoving = Math.abs(e.vx) > 5 && (e.state === 'patrol' || e.state === 'chase');
  const cycle = e.animTime * 6.8;

  let torsoAngle = 10 * DEG;
  let hipY = -16.6;
  let frontThigh = 12 * DEG;
  let frontKnee = 14 * DEG;
  let backThigh = -14 * DEG;
  let backKnee = 14 * DEG;
  let rightUpper = 72 * DEG;
  let rightFore = 36 * DEG;
  let leftUpper = 56 * DEG;
  let leftFore = 22 * DEG;
  let halberdAngle = -38 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    torsoAngle = (10 + 70 * deathT) * DEG;
    hipY = -16.6 + 8.6 * deathT;
    frontThigh = (12 + 54 * deathT) * DEG;
    frontKnee = (14 + 92 * deathT) * DEG;
    backThigh = (-14 - 8 * deathT) * DEG;
    backKnee = (14 + 96 * deathT) * DEG;
    rightUpper = (72 + 40 * deathT) * DEG;
    rightFore = (36 + 50 * deathT) * DEG;
    halberdAngle = (-38 + 100 * deathT) * DEG;
  } else if (e.state === 'windup') {
    torsoAngle = -10 * DEG;
    hipY = -15.6;
    frontThigh = 24 * DEG;
    frontKnee = 28 * DEG;
    backThigh = -26 * DEG;
    backKnee = 22 * DEG;
    rightUpper = 128 * DEG;
    rightFore = 92 * DEG;
    leftUpper = 42 * DEG;
    leftFore = 16 * DEG;
    halberdAngle = -14 * DEG;
  } else if (e.state === 'attack') {
    torsoAngle = 28 * DEG;
    hipY = -15.0;
    frontThigh = 36 * DEG;
    frontKnee = 30 * DEG;
    backThigh = -34 * DEG;
    backKnee = 14 * DEG;
    rightUpper = 4 * DEG;
    rightFore = -4 * DEG;
    leftUpper = 14 * DEG;
    leftFore = 2 * DEG;
    halberdAngle = 2 * DEG;
  } else if (e.state === 'staggered') {
    torsoAngle = 42 * DEG;
    hipY = -14.8;
    frontThigh = 26 * DEG;
    frontKnee = 40 * DEG;
    backThigh = -16 * DEG;
    backKnee = 36 * DEG;
    rightUpper = 108 * DEG;
    rightFore = 82 * DEG;
    leftUpper = 116 * DEG;
    leftFore = 90 * DEG;
    halberdAngle = 54 * DEG;
  } else if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    torsoAngle = 15 * DEG;
    hipY = -16.2 - Math.abs(fSin) * 1.1;
    frontThigh = fSin * 34 * DEG + 5 * DEG;
    frontKnee = Math.max(6 * DEG, (-fCos * 0.5 + 0.5) * 44 * DEG);
    backThigh = bSin * 34 * DEG + 5 * DEG;
    backKnee = Math.max(6 * DEG, (-bCos * 0.5 + 0.5) * 44 * DEG);
    rightUpper = 68 * DEG + fSin * 12 * DEG;
    rightFore = 32 * DEG + fSin * 10 * DEG;
    leftUpper = 50 * DEG - fSin * 10 * DEG;
    leftFore = 18 * DEG - fSin * 8 * DEG;
    halberdAngle = -28 * DEG + fSin * 6 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.6, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.4, 0);
  let frontLeg = solveLegFK({ x: 1.6, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.4, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + (isDying ? 0 : breath),
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 5.2,
    y: chest.y - Math.cos(torsoAngle) * 5.2,
  };
  const backArm = solveArmFK({ x: chest.x - 1.5, y: chest.y + 1.2 }, 6.2, 6.0, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1.4, y: chest.y + 1.3 }, 6.2, 6.0, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    halberdSocket: {
      x: frontArm.hand.x,
      y: frontArm.hand.y,
      angle: halberdAngle,
      visible: true,
    },
    isAttacking: e.state === 'attack',
    isWindup: e.state === 'windup',
    isStaggered: e.state === 'staggered',
    isDying,
  };
}

// --- ACT 2 ZONE 2 ENEMY 2: THỦY QUỶ PHỤC KÍCH (Submerged Amphibious Finned Ambush Demon) ---
export interface ThuyQuyRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  isHidden: boolean;
  isWindup: boolean;
  isAttacking: boolean;
  isStaggered: boolean;
  isDying: boolean;
}

export function solveThuyQuyPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'animTime' | 'stateTimer' | 'ambushHidden'>,
  time: number,
): ThuyQuyRigPose {
  const thighLen = 7.2;
  const shinLen = 7.4;
  const torsoLen = 9.4;
  const breath = Math.sin(time * 3.4 + e.animTime) * 0.7;
  const isMoving = Math.abs(e.vx) > 5 && (e.state === 'patrol' || e.state === 'chase');
  const cycle = e.animTime * 9.2;
  const isHidden = Boolean(e.ambushHidden);

  let torsoAngle = 36 * DEG;
  let hipY = -12.6;
  let frontThigh = 34 * DEG;
  let frontKnee = 48 * DEG;
  let backThigh = -18 * DEG;
  let backKnee = 42 * DEG;
  let rightUpper = 72 * DEG;
  let rightFore = 26 * DEG;
  let leftUpper = 92 * DEG;
  let leftFore = 40 * DEG;

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;

  if (isDying) {
    torsoAngle = (36 + 52 * deathT) * DEG;
    hipY = -12.6 + 6.5 * deathT;
    frontThigh = (34 + 44 * deathT) * DEG;
    frontKnee = (48 + 70 * deathT) * DEG;
    backThigh = (-18 - 10 * deathT) * DEG;
    backKnee = (42 + 78 * deathT) * DEG;
    rightUpper = (72 + 44 * deathT) * DEG;
    rightFore = (26 + 52 * deathT) * DEG;
  } else if (isHidden) {
    torsoAngle = 56 * DEG;
    hipY = -7.6;
    frontThigh = 78 * DEG;
    frontKnee = 104 * DEG;
    backThigh = 66 * DEG;
    backKnee = 98 * DEG;
    rightUpper = 86 * DEG;
    rightFore = 62 * DEG;
    leftUpper = 96 * DEG;
    leftFore = 72 * DEG;
  } else if (e.state === 'windup') {
    torsoAngle = 46 * DEG;
    hipY = -10.8;
    frontThigh = 48 * DEG;
    frontKnee = 66 * DEG;
    backThigh = -26 * DEG;
    backKnee = 54 * DEG;
    rightUpper = -112 * DEG;
    rightFore = -142 * DEG;
    leftUpper = -84 * DEG;
    leftFore = -116 * DEG;
  } else if (e.state === 'attack') {
    torsoAngle = 40 * DEG;
    hipY = -14.2;
    frontThigh = 44 * DEG;
    frontKnee = 30 * DEG;
    backThigh = -42 * DEG;
    backKnee = 18 * DEG;
    rightUpper = 8 * DEG;
    rightFore = 16 * DEG;
    leftUpper = -14 * DEG;
    leftFore = 6 * DEG;
  } else if (e.state === 'staggered') {
    torsoAngle = 52 * DEG;
    hipY = -11.4;
    frontThigh = 34 * DEG;
    frontKnee = 52 * DEG;
    backThigh = -12 * DEG;
    backKnee = 46 * DEG;
    rightUpper = 112 * DEG;
    rightFore = 84 * DEG;
    leftUpper = 122 * DEG;
    leftFore = 94 * DEG;
  } else if (isMoving) {
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    torsoAngle = 38 * DEG;
    hipY = -12.4 - Math.abs(fSin) * 1.5;
    frontThigh = fSin * 44 * DEG + 18 * DEG;
    frontKnee = Math.max(18 * DEG, (-fCos * 0.5 + 0.5) * 62 * DEG);
    backThigh = bSin * 44 * DEG + 18 * DEG;
    backKnee = Math.max(18 * DEG, (-bCos * 0.5 + 0.5) * 62 * DEG);
    rightUpper = 62 * DEG + fSin * 30 * DEG;
    rightFore = 22 * DEG + fSin * 24 * DEG;
    leftUpper = 80 * DEG - fSin * 30 * DEG;
    leftFore = 34 * DEG - fSin * 24 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.6, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.6, 0);
  let frontLeg = solveLegFK({ x: 1.6, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.6, 0);
  const dy = groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen + (isDying ? 0 : breath),
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 4.4 + 1.4,
    y: chest.y - Math.cos(torsoAngle) * 4.4,
  };
  const backArm = solveArmFK({ x: chest.x - 1.4, y: chest.y + 1.0 }, 6.4, 6.6, leftUpper, leftFore);
  const frontArm = solveArmFK({ x: chest.x + 1.4, y: chest.y + 1.2 }, 6.4, 6.6, rightUpper, rightFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    isHidden,
    isWindup: e.state === 'windup',
    isAttacking: e.state === 'attack',
    isStaggered: e.state === 'staggered',
    isDying,
  };
}

// --- ACT 2 ZONE 2 ENEMY 3: PHÙ THỦY SƯƠNG MÙ (Floating Tattered-Robe Spirit Mage) ---
export interface PhuThuySuongMuRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  orbSocket: Vec2;
  chargeFactor: number;
  floatOffset: number;
  isStaggered: boolean;
  isDying: boolean;
}

export function solvePhuThuySuongMuPose(
  e: Pick<EnemyEntity, 'state' | 'animTime' | 'stateTimer'>,
  time: number,
): PhuThuySuongMuRigPose {
  const torsoLen = 11.4;
  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;
  const floatOffset = isDying ? deathT * 10 : Math.sin(time * 2.8 + e.animTime) * 3.2 - 5.5;

  let torsoAngle = 6 * DEG;
  const hipY = -17.5 + floatOffset;
  let frontUpper = 62 * DEG;
  let frontFore = 26 * DEG;
  let backUpper = 94 * DEG;
  let backFore = 52 * DEG;
  let chargeFactor = 0;

  if (isDying) {
    torsoAngle = (6 + 56 * deathT) * DEG;
    frontUpper = (62 + 48 * deathT) * DEG;
    frontFore = (26 + 56 * deathT) * DEG;
  } else if (e.state === 'windup') {
    chargeFactor = Math.max(0.2, Math.min(1, 1 - e.stateTimer / 0.8));
    torsoAngle = -8 * DEG;
    frontUpper = (-26 - chargeFactor * 24) * DEG;
    frontFore = (-42 - chargeFactor * 16) * DEG;
    backUpper = (-18 - chargeFactor * 20) * DEG;
    backFore = (-34 - chargeFactor * 14) * DEG;
  } else if (e.state === 'attack') {
    torsoAngle = 18 * DEG;
    frontUpper = 2 * DEG;
    frontFore = -4 * DEG;
    backUpper = 12 * DEG;
    backFore = 6 * DEG;
  } else if (e.state === 'staggered') {
    torsoAngle = 36 * DEG;
    frontUpper = 110 * DEG;
    frontFore = 86 * DEG;
    backUpper = 120 * DEG;
    backFore = 96 * DEG;
  }

  const hip: Vec2 = { x: 0, y: hipY };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 5.2,
    y: chest.y - Math.cos(torsoAngle) * 5.2,
  };
  const backArm = solveArmFK({ x: chest.x - 1.5, y: chest.y + 1.2 }, 6.2, 5.8, backUpper, backFore);
  const frontArm = solveArmFK({ x: chest.x + 1.5, y: chest.y + 1.2 }, 6.2, 5.8, frontUpper, frontFore);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backArm,
    frontArm,
    orbSocket: {
      x: frontArm.hand.x + 4.5,
      y: frontArm.hand.y - 1.5,
    },
    chargeFactor,
    floatOffset,
    isStaggered: e.state === 'staggered',
    isDying,
  };
}

// --- ACT 2 ZONE 2 MINI-BOSS: ĐÔ ĐỐC SA NGÃ – TRẦN HẮC THỦY (Player-Proportioned Human Duelist Rig) ---
export interface TranHacThuyRigPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  backLeg: LegJoints;
  frontLeg: LegJoints;
  backArm: ArmJoints;
  frontArm: ArmJoints;
  saberSocket: WeaponSocket;
  flintlockSocket: WeaponSocket;
  saberScaleX: number;
  slashStyle: 'none' | 'horizontal' | 'diagonal_up' | 'thrust' | 'spin';
  isGuarding: boolean;
  isWindup: boolean;
  isAttacking: boolean;
  isFlintlock: boolean;
  isBackstep: boolean;
  isDashSlash: boolean;
  isRiposte: boolean;
  isStaggered: boolean;
  isDying: boolean;
}

export function solveTranHacThuyPose(
  e: Pick<EnemyEntity, 'state' | 'vx' | 'facing' | 'animTime' | 'stateTimer' | 'bossMove' | 'comboSwingIndex'>,
  time: number,
): TranHacThuyRigPose {
  // Player-proportioned human warrior skeleton (upright, agile, noble duelist posture — NO demon proportions!)
  const thighLen = 7.4;
  const shinLen = 7.8;
  const torsoLen = 10.6;
  const upperArmLen = 6.2;
  const foreArmLen = 6.4;

  const breath = Math.sin(time * 2.8 + e.animTime) * 0.45;
  const speedX = Math.abs(e.vx);
  const movingBackward = speedX > 6 && Math.sign(e.vx) !== e.facing;
  const isMoving = speedX > 5 && (e.state === 'patrol' || e.state === 'chase' || e.state === 'recover');
  const cycle = e.animTime * 6.4 * (movingBackward ? -1 : 1);
  const move = e.bossMove ?? 'duelist_combo';
  const combo = e.comboSwingIndex ?? 0;

  // Noble upright fencing/saber duelist ready stance
  let torsoAngle = 6 * DEG;
  let hipY = -15.0 + breath;
  let frontThigh = 16 * DEG;
  let frontKnee = 16 * DEG;
  let backThigh = -16 * DEG;
  let backKnee = 18 * DEG;
  let frontUpper = 32 * DEG;
  let frontFore = -12 * DEG;
  let backUpper = 78 * DEG;
  let backFore = 48 * DEG;
  let saberAngle = -18 * DEG;
  let saberScaleX = 1;
  let flintlockVisible = false;
  let flintlockAngle = 0;
  let slashStyle: TranHacThuyRigPose['slashStyle'] = 'none';

  const isDying = e.state === 'dying';
  const deathT = isDying ? getDeathCollapseProgress(e.stateTimer) : 0;
  const isGuarding = e.state === 'guard' || (move === 'duelist_guard' && e.state === 'windup');
  const isFlintlock = move === 'duelist_flintlock' && (e.state === 'windup' || e.state === 'attack');
  const isBackstep = move === 'duelist_backstep' && (e.state === 'windup' || e.state === 'attack' || e.state === 'recover');
  const isDashSlash = move === 'duelist_dash_slash' && (e.state === 'windup' || e.state === 'attack');
  const isRiposte = move === 'duelist_riposte' && (e.state === 'windup' || e.state === 'attack');

  if (isDying) {
    // Dignified swordsman kneeling fall
    torsoAngle = (6 + 52 * deathT) * DEG;
    hipY = -15.0 + 7.2 * deathT;
    frontThigh = (16 + 58 * deathT) * DEG;
    frontKnee = (16 + 88 * deathT) * DEG;
    backThigh = (-16 - 10 * deathT) * DEG;
    backKnee = (18 + 86 * deathT) * DEG;
    frontUpper = (32 + 56 * deathT) * DEG;
    frontFore = (-12 + 86 * deathT) * DEG;
    saberAngle = (-18 + 96 * deathT) * DEG;
  } else if (e.state === 'staggered') {
    // Guard shattered — reeling backward with chest exposed
    torsoAngle = -14 * DEG;
    hipY = -13.8;
    frontThigh = 24 * DEG;
    frontKnee = 36 * DEG;
    backThigh = -22 * DEG;
    backKnee = 32 * DEG;
    frontUpper = 86 * DEG;
    frontFore = 62 * DEG;
    backUpper = 112 * DEG;
    backFore = 76 * DEG;
    saberAngle = 64 * DEG;
  } else if (e.state === 'guard') {
    // Deflect & Riposte Stance: blade held crisply upright/diagonal across torso!
    torsoAngle = -4 * DEG;
    hipY = -14.4 + breath * 0.5;
    frontThigh = 22 * DEG;
    frontKnee = 26 * DEG;
    backThigh = -20 * DEG;
    backKnee = 22 * DEG;
    frontUpper = 14 * DEG;
    frontFore = -56 * DEG;
    backUpper = 42 * DEG;
    backFore = -24 * DEG;
    saberAngle = -72 * DEG;
  } else if (move === 'duelist_backstep' && (e.state === 'windup' || e.state === 'attack')) {
    // Agile tactical backstep hop (nhảy lùi giữ khoảng cách)
    torsoAngle = 14 * DEG;
    hipY = -16.8;
    frontThigh = 32 * DEG;
    frontKnee = 42 * DEG;
    backThigh = -28 * DEG;
    backKnee = 30 * DEG;
    frontUpper = 46 * DEG;
    frontFore = 18 * DEG;
    backUpper = 118 * DEG;
    backFore = 82 * DEG;
    saberAngle = 18 * DEG;
  } else if (e.state === 'windup') {
    if (move === 'duelist_flintlock') {
      // Drawing off-hand sidearm flintlock level at shoulder height!
      torsoAngle = -2 * DEG;
      hipY = -14.8;
      frontThigh = 18 * DEG;
      frontKnee = 18 * DEG;
      backThigh = -18 * DEG;
      backKnee = 18 * DEG;
      // Saber held low at hip while off-hand aims flintlock straight forward
      frontUpper = 72 * DEG;
      frontFore = 42 * DEG;
      saberAngle = 36 * DEG;
      backUpper = -6 * DEG;
      backFore = -4 * DEG;
      flintlockVisible = true;
      flintlockAngle = 0;
    } else if (move === 'duelist_riposte') {
      // Coiled counter-thrust after deflecting player!
      torsoAngle = 18 * DEG;
      hipY = -13.6;
      frontThigh = 30 * DEG;
      frontKnee = 36 * DEG;
      backThigh = -28 * DEG;
      backKnee = 24 * DEG;
      frontUpper = 128 * DEG;
      frontFore = 146 * DEG;
      backUpper = 46 * DEG;
      backFore = 12 * DEG;
      saberAngle = 4 * DEG;
    } else if (move === 'duelist_dash_slash') {
      // Low iai crouch ready to explode forward into a dash-slash!
      torsoAngle = 24 * DEG;
      hipY = -12.6;
      frontThigh = 38 * DEG;
      frontKnee = 48 * DEG;
      backThigh = -34 * DEG;
      backKnee = 36 * DEG;
      frontUpper = 118 * DEG;
      frontFore = 136 * DEG;
      backUpper = 74 * DEG;
      backFore = 48 * DEG;
      saberAngle = -168 * DEG;
      saberScaleX = 0.78;
    } else {
      // 3-Hit Duelist Saber Combo windups (0: horizontal draw, 1: low diagonal coil, 2: shoulder-twist spin)
      if (combo === 0) {
        torsoAngle = -8 * DEG;
        hipY = -14.4;
        frontThigh = 22 * DEG;
        frontKnee = 24 * DEG;
        backThigh = -22 * DEG;
        backKnee = 20 * DEG;
        frontUpper = 134 * DEG;
        frontFore = 142 * DEG;
        saberAngle = -152 * DEG;
        saberScaleX = 0.72;
      } else if (combo === 1) {
        torsoAngle = 14 * DEG;
        hipY = -13.4;
        frontThigh = 28 * DEG;
        frontKnee = 34 * DEG;
        backThigh = -24 * DEG;
        backKnee = 26 * DEG;
        frontUpper = 112 * DEG;
        frontFore = 82 * DEG;
        saberAngle = 118 * DEG;
      } else {
        torsoAngle = -14 * DEG;
        hipY = -14.2;
        frontThigh = 24 * DEG;
        frontKnee = 26 * DEG;
        backThigh = -26 * DEG;
        backKnee = 24 * DEG;
        frontUpper = -98 * DEG;
        frontFore = -118 * DEG;
        saberAngle = -138 * DEG;
      }
    }
  } else if (e.state === 'attack') {
    if (move === 'duelist_flintlock') {
      // Flintlock recoil kick!
      torsoAngle = -8 * DEG;
      hipY = -14.6;
      frontThigh = 16 * DEG;
      frontKnee = 16 * DEG;
      backThigh = -20 * DEG;
      backKnee = 20 * DEG;
      frontUpper = 76 * DEG;
      frontFore = 48 * DEG;
      saberAngle = 42 * DEG;
      backUpper = -22 * DEG;
      backFore = -28 * DEG;
      flintlockVisible = true;
      flintlockAngle = -16 * DEG;
    } else if (move === 'duelist_riposte') {
      // Lightning-fast piercing counter-thrust!
      torsoAngle = 26 * DEG;
      hipY = -13.6;
      frontThigh = 36 * DEG;
      frontKnee = 24 * DEG;
      backThigh = -38 * DEG;
      backKnee = 12 * DEG;
      frontUpper = -2 * DEG;
      frontFore = 2 * DEG;
      backUpper = 118 * DEG;
      backFore = 92 * DEG;
      saberAngle = 0 * DEG;
      slashStyle = 'thrust';
    } else if (move === 'duelist_dash_slash') {
      // Explosive forward dash-slash follow-through!
      torsoAngle = 28 * DEG;
      hipY = -13.4;
      frontThigh = 38 * DEG;
      frontKnee = 24 * DEG;
      backThigh = -40 * DEG;
      backKnee = 16 * DEG;
      frontUpper = 14 * DEG;
      frontFore = 6 * DEG;
      backUpper = 124 * DEG;
      backFore = 96 * DEG;
      saberAngle = 12 * DEG;
      saberScaleX = 0.88;
      slashStyle = 'horizontal';
    } else {
      // 3-Hit Duelist Combo strikes: 0 horizontal -> 1 diagonal uppercut -> 2 spinning step-slash
      if (combo === 0) {
        torsoAngle = 20 * DEG;
        hipY = -14.2;
        frontThigh = 30 * DEG;
        frontKnee = 24 * DEG;
        backThigh = -28 * DEG;
        backKnee = 18 * DEG;
        frontUpper = 18 * DEG;
        frontFore = 10 * DEG;
        saberAngle = 14 * DEG;
        saberScaleX = 0.85;
        slashStyle = 'horizontal';
      } else if (combo === 1) {
        torsoAngle = -6 * DEG;
        hipY = -15.4;
        frontThigh = 24 * DEG;
        frontKnee = 18 * DEG;
        backThigh = -24 * DEG;
        backKnee = 16 * DEG;
        frontUpper = -48 * DEG;
        frontFore = -62 * DEG;
        saberAngle = -54 * DEG;
        slashStyle = 'diagonal_up';
      } else {
        torsoAngle = 24 * DEG;
        hipY = -14.0;
        frontThigh = 34 * DEG;
        frontKnee = 22 * DEG;
        backThigh = -34 * DEG;
        backKnee = 14 * DEG;
        frontUpper = 16 * DEG;
        frontFore = 8 * DEG;
        saberAngle = 8 * DEG;
        saberScaleX = 0.92;
        slashStyle = 'spin';
      }
    }
  } else if (isMoving) {
    // Crisp, upright human duelist footwork (measured advance or fencing retreat)
    const fSin = Math.sin(cycle);
    const fCos = Math.cos(cycle);
    const bSin = Math.sin(cycle + Math.PI);
    const bCos = Math.cos(cycle + Math.PI);
    torsoAngle = movingBackward ? 2 * DEG : 10 * DEG;
    hipY = -14.8 - Math.abs(fSin) * 1.1;
    frontThigh = fSin * 26 * DEG + 6 * DEG;
    frontKnee = Math.max(8 * DEG, (-fCos * 0.5 + 0.5) * 38 * DEG);
    backThigh = bSin * 26 * DEG + 6 * DEG;
    backKnee = Math.max(8 * DEG, (-bCos * 0.5 + 0.5) * 38 * DEG);
    frontUpper = 30 * DEG + fSin * 8 * DEG;
    frontFore = -10 * DEG + fSin * 6 * DEG;
    backUpper = 78 * DEG + bSin * 12 * DEG;
    backFore = 48 * DEG + bSin * 8 * DEG;
    saberAngle = -16 * DEG + fSin * 5 * DEG;
  }

  let backLeg = solveLegFK({ x: -1.4, y: hipY }, thighLen, shinLen, backThigh, backKnee, 4.0, 0);
  let frontLeg = solveLegFK({ x: 1.4, y: hipY }, thighLen, shinLen, frontThigh, frontKnee, 4.0, 0);
  const dy = move === 'duelist_backstep' && e.state === 'attack' ? -2.2 : groundShiftY(backLeg, frontLeg);
  backLeg = shiftLeg(backLeg, dy);
  frontLeg = shiftLeg(frontLeg, dy);

  const hip: Vec2 = { x: 0, y: hipY + dy };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * torsoLen,
    y: hip.y - Math.cos(torsoAngle) * torsoLen,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle) * 4.8,
    y: chest.y - Math.cos(torsoAngle) * 4.8,
  };

  const backArm = solveArmFK({ x: chest.x - 1.4, y: chest.y + 1.1 }, upperArmLen, foreArmLen, backUpper, backFore);
  const frontArm = solveArmFK({ x: chest.x + 1.4, y: chest.y + 1.0 }, upperArmLen, foreArmLen, frontUpper, frontFore);

  const thrustBonus = e.state === 'attack' && move === 'duelist_riposte' ? 4.5 : 0;
  const saberSocket: WeaponSocket = {
    x: frontArm.hand.x + thrustBonus,
    y: frontArm.hand.y,
    angle: saberAngle,
    visible: true,
  };
  const flintlockSocket: WeaponSocket = {
    x: backArm.hand.x + 2,
    y: backArm.hand.y - 0.5,
    angle: flintlockAngle,
    visible: flintlockVisible,
  };

  return {
    hip,
    chest,
    head,
    torsoAngle,
    backLeg,
    frontLeg,
    backArm,
    frontArm,
    saberSocket,
    flintlockSocket,
    saberScaleX,
    slashStyle,
    isGuarding,
    isWindup: e.state === 'windup',
    isAttacking: e.state === 'attack',
    isFlintlock,
    isBackstep,
    isDashSlash,
    isRiposte,
    isStaggered: e.state === 'staggered',
    isDying,
  };
}





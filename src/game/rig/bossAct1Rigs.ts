import { ENEMY_DEATH_COLLAPSE_SEC, ENEMY_DEATH_DURATION_SEC } from '../constants';
import { EnemyEntity, EnemyType } from '../types';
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

const DEG = Math.PI / 180;

// Lazy-initialized 1:1 native-pixel offscreen buffer (160x144, ground contact at (80, 122)).
// Sized with generous headroom for 58px+ towering wardens, raised polearms, and rearing warhorse.
let sharedBossBuffer: HumanoidPixelBuffer | null = null;

function getBossBuffer(): HumanoidPixelBuffer {
  if (!sharedBossBuffer) {
    sharedBossBuffer = new HumanoidPixelBuffer(160, 144, 80, 122);
  }
  return sharedBossBuffer;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

function getDeathCollapseT(stateTimer: number): number {
  const elapsed = Math.max(0, ENEMY_DEATH_DURATION_SEC - stateTimer);
  return smoothstep(elapsed / Math.max(0.01, ENEMY_DEATH_COLLAPSE_SEC));
}

/**
 * Estimates normalized progress `0 -> 1` within windup or attack without requiring a stored total duration.
 * Uses known Act 1 AI windup/attack durations so windup coils and swings animate smoothly.
 */
function estimatePhaseProgress(remaining: number, expectedTotal: number): number {
  if (expectedTotal <= 0.01) return 1;
  return clamp(1 - remaining / expectedTotal, 0, 1);
}

function darkenPalette(pal: HumanoidPalette, factor: number = 0.7): HumanoidPalette {
  return {
    outline: pal.outline,
    skinDark: darkenHex(pal.skinDark, factor),
    skinBase: darkenHex(pal.skinBase, factor),
    skinHi: darkenHex(pal.skinHi, factor),
    clothDark: darkenHex(pal.clothDark, factor),
    clothBase: darkenHex(pal.clothBase, factor),
    clothHi: darkenHex(pal.clothHi, factor),
    armorDark: darkenHex(pal.armorDark, factor),
    armorBase: darkenHex(pal.armorBase, factor),
    armorHi: darkenHex(pal.armorHi, factor),
    armorSpec: darkenHex(pal.armorSpec, factor),
    trimDark: darkenHex(pal.trimDark, factor),
    trimBase: darkenHex(pal.trimBase, factor),
    trimHi: darkenHex(pal.trimHi, factor),
    sashBase: darkenHex(pal.sashBase, factor),
    sashHi: darkenHex(pal.sashHi, factor),
    steelDark: darkenHex(pal.steelDark, factor),
    steelBase: darkenHex(pal.steelBase, factor),
    steelHi: darkenHex(pal.steelHi, factor),
    eyeColor: pal.eyeColor,
    eyeGlow: pal.eyeGlow,
  };
}

// ============================================================================
// PALETTES (BLASPHEMOUS DARK-GOTHIC & ANCIENT ĐẠI VIỆT UNDERWORLD)
// ============================================================================

const MANH_BA_PAL_P1: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#4f584d',
  skinBase: '#788474',
  skinHi: '#a4b39e',
  clothDark: '#0b1614',
  clothBase: '#162d27',
  clothHi: '#274d42',
  armorDark: '#1a2923',
  armorBase: '#2d443a',
  armorHi: '#4a6b5b',
  armorSpec: '#729e88',
  trimDark: '#3f5236',
  trimBase: '#7a8c50',
  trimHi: '#b6cf78',
  sashBase: '#136b4b',
  sashHi: '#34d399',
  steelDark: '#3c4a3e',
  steelBase: '#6b7e68',
  steelHi: '#a4c298',
  eyeColor: '#10b981',
  eyeGlow: '#6ee7b7',
};

const MANH_BA_PAL_P2: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#593b3f',
  skinBase: '#875c61',
  skinHi: '#b5848a',
  clothDark: '#14060a',
  clothBase: '#2e0d15',
  clothHi: '#571928',
  armorDark: '#260b12',
  armorBase: '#471522',
  armorHi: '#752236',
  armorSpec: '#ad3b54',
  trimDark: '#5e1a1a',
  trimBase: '#a6382b',
  trimHi: '#f87171',
  sashBase: '#991b1b',
  sashHi: '#fb7185',
  steelDark: '#452227',
  steelBase: '#7d3f44',
  steelHi: '#fca5a5',
  eyeColor: '#ef4444',
  eyeGlow: '#fecaca',
};

const HUYET_MA_PAL: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#261414',
  skinBase: '#452020',
  skinHi: '#6b3333',
  clothDark: '#1c0507',
  clothBase: '#420b10',
  clothHi: '#78141c',
  armorDark: '#291a10',
  armorBase: '#573a20',
  armorHi: '#8a6133',
  armorSpec: '#c7974c',
  trimDark: '#6b471b',
  trimBase: '#b88332',
  trimHi: '#f5cb69',
  sashBase: '#b91c1c',
  sashHi: '#fb923c',
  steelDark: '#7a7066',
  steelBase: '#b8ad9e',
  steelHi: '#ebe3d5',
  eyeColor: '#ef4444',
  eyeGlow: '#fde047',
};

const NGUU_DAU_PAL_P1: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#24181a',
  skinBase: '#3d282b',
  skinHi: '#5c3d41',
  clothDark: '#1a0709',
  clothBase: '#380e13',
  clothHi: '#5c1820',
  armorDark: '#1c181d',
  armorBase: '#342d36',
  armorHi: '#574c59',
  armorSpec: '#857787',
  trimDark: '#664a1f',
  trimBase: '#ad8236',
  trimHi: '#ebb95b',
  sashBase: '#991b1b',
  sashHi: '#ef4444',
  steelDark: '#2f323b',
  steelBase: '#5b6170',
  steelHi: '#9ea6b8',
  eyeColor: '#f59e0b',
  eyeGlow: '#fef08a',
};

const MA_DIEN_PAL_P1: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#1e1c26',
  skinBase: '#322f40',
  skinHi: '#4e4963',
  clothDark: '#140812',
  clothBase: '#2d1024',
  clothHi: '#4f1b3d',
  armorDark: '#171921',
  armorBase: '#2b303d',
  armorHi: '#495266',
  armorSpec: '#77849e',
  trimDark: '#5e4921',
  trimBase: '#a38038',
  trimHi: '#e6bd5e',
  sashBase: '#881337',
  sashHi: '#e11d48',
  steelDark: '#323747',
  steelBase: '#636c85',
  steelHi: '#aeb9d6',
  eyeColor: '#fb7185',
  eyeGlow: '#fde68a',
};

const DUO_PAL_P2: HumanoidPalette = {
  outline: '#0b070a',
  skinDark: '#160d24',
  skinBase: '#26173d',
  skinHi: '#3f2863',
  clothDark: '#11061c',
  clothBase: '#290d42',
  clothHi: '#4c1878',
  armorDark: '#100c1c',
  armorBase: '#211838',
  armorHi: '#3d2c63',
  armorSpec: '#6b4fa6',
  trimDark: '#4e1f78',
  trimBase: '#8b3fd1',
  trimHi: '#e9d5ff',
  sashBase: '#6b21a8',
  sashHi: '#d8b4fe',
  steelDark: '#251a3d',
  steelBase: '#4c387a',
  steelHi: '#c084fc',
  eyeColor: '#a855f7',
  eyeGlow: '#f5d0fe',
};

// ============================================================================
// SHARED PIXEL DRAWING HELPERS
// ============================================================================

function drawSpikedPauldron(
  buf: HumanoidPixelBuffer,
  shoulder: Vec2,
  pal: HumanoidPalette,
  scale: number,
  facingForward: boolean,
  z: number,
): void {
  const sx = shoulder.x + (facingForward ? 1 : -1);
  const sy = shoulder.y;
  buf.disc(sx, sy, 3.4 * scale, pal.armorBase, pal.armorHi, pal.armorDark, z);
  buf.disc(sx, sy + 1.5, 2.8 * scale, pal.armorDark, pal.trimBase, pal.outline, z + 1);
  buf.px(sx + (facingForward ? 2 : -2), sy, pal.trimHi, z + 2);
  // Twin curved bronze-iron armor spikes
  const dir = facingForward ? 1 : -1;
  buf.drawTaperedLimb(
    sx,
    sy - 2,
    sx - dir * 3.5 * scale,
    sy - 6.8 * scale,
    1.2 * scale,
    0.4,
    pal.trimBase,
    pal.trimHi,
    pal.trimDark,
    z + 1,
  );
  buf.drawTaperedLimb(
    sx + dir * 1.5,
    sy - 1.5,
    sx + dir * 4.5 * scale,
    sy - 5.2 * scale,
    1.0 * scale,
    0.4,
    pal.armorHi,
    pal.armorSpec,
    pal.armorDark,
    z + 1,
  );
}

function drawLegWithFoot(
  buf: HumanoidPixelBuffer,
  hip: Vec2,
  footTarget: Vec2,
  len1: number,
  len2: number,
  rThigh: number,
  rShin: number,
  baseHex: string,
  hiHex: string,
  darkHex: string,
  bootHex: string,
  bootHi: string,
  z: number,
): { knee: Vec2; ankle: Vec2 } {
  const { mid: knee, end: ankle } = solve2BoneIK(hip, footTarget, len1, len2, 1);
  buf.drawTaperedLimb(hip.x, hip.y, knee.x, knee.y, rThigh, rShin + 0.3, baseHex, hiHex, darkHex, z);
  buf.drawTaperedLimb(knee.x, knee.y, ankle.x, ankle.y, rShin, rShin * 0.72, baseHex, hiHex, darkHex, z);
  // Grounded boot / sandal extending +X
  buf.drawTaperedLimb(ankle.x - 1, ankle.y, ankle.x + 3.2, ankle.y + 0.4, 1.4, 0.9, bootHex, bootHi, darkHex, z + 1);
  return { knee, ankle };
}

function drawCirclingBanner(
  buf: HumanoidPixelBuffer,
  anchor: Vec2,
  poleH: number,
  tiltRad: number,
  pal: HumanoidPalette,
  time: number,
  phaseOffset: number,
  z: number,
): void {
  const tipX = anchor.x - Math.sin(tiltRad) * poleH;
  const tipY = anchor.y - Math.cos(tiltRad) * poleH;
  buf.drawTaperedLimb(anchor.x, anchor.y, tipX, tipY, 0.85, 0.7, '#3d281e', '#6e4c38', '#1c120d', z);
  buf.px(tipX, tipY - 1, pal.trimHi, z + 1);

  // Flowing *cờ lệnh* serrated war pennant trailing -X
  const rows = 13;
  for (let r = 0; r < rows; r++) {
    const u = r / (rows - 1);
    const py = tipY + 2 + r * 0.9;
    const wave = Math.sin(time * 7.2 + phaseOffset + u * 3.8) * (1.2 + u * 2.4);
    const pxBase = tipX - 1 - u * 5.5 + wave * 0.55;
    const len = Math.max(2, Math.round(9 - u * 4.5));
    for (let dx = 0; dx < len; dx++) {
      // Serrated lower pennant border
      if (u > 0.75 && dx % 2 === 1) continue;
      const col = dx === 0 ? pal.trimHi : dx < 3 ? pal.sashHi : pal.sashBase;
      buf.px(pxBase - dx, py + Math.sin(u * 4 + dx * 0.4) * 0.6, col, z + 1);
    }
  }
}

// ============================================================================
// BOSS 1: MẠNH BÀ (BIẾN DỊ) (~48px TALL GOTHIC CRONE + BACK CAULDRON)
// ============================================================================

function drawManhBaCauldron(
  buf: HumanoidPixelBuffer,
  cauldron: Vec2,
  pal: HumanoidPalette,
  isPhase2: boolean,
  time: number,
  surge: number,
  z: number,
): void {
  const cx = cauldron.x;
  const cy = cauldron.y;
  // Iron cauldron body + sculpted dark shading
  buf.disc(cx, cy + 2, 6.2, '#1d2024', '#394047', '#0e1012', z);
  buf.disc(cx, cy + 3, 5.0, '#14171a', '#2b3036', '#0b070a', z + 1);
  // Bronze/rusted rim & rivets
  buf.drawTaperedLimb(cx - 5.5, cy - 2.5, cx + 5.5, cy - 2.5, 1.3, 1.3, pal.trimDark, pal.trimHi, '#121214', z + 2);
  buf.px(cx - 3, cy + 2, pal.trimBase, z + 2);
  buf.px(cx + 2, cy + 2, pal.trimBase, z + 2);
  // Bubbling glowing broth inside rim (emerald P1 -> blood crimson P2)
  const brothCore = isPhase2 ? '#fca5a5' : '#a7f3d0';
  const brothMid = isPhase2 ? '#ef4444' : '#10b981';
  buf.drawTaperedLimb(cx - 4.2, cy - 3.6, cx + 4.2, cy - 3.6, 1.1, 1.1, brothMid, brothCore, pal.clothDark, z + 1);
  // Rising toxic/soul vapor pixels
  const bubbleCount = surge > 0.3 ? 5 : 3;
  for (let i = 0; i < bubbleCount; i++) {
    const cycle = (time * (2.2 + surge * 2.5) + i * 0.37) % 1;
    const bx = cx + Math.sin(time * 5 + i * 2.1) * (2.4 + surge * 1.5);
    const by = cy - 5 - cycle * (6 + surge * 6);
    buf.px(bx, by, cycle < 0.45 ? brothCore : brothMid, z + 2);
  }
}

function renderManhBa(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): number {
  const buf = getBossBuffer();
  buf.clear();

  const isPhase2 = Boolean(e.phase2Triggered);
  const pal = isPhase2 ? MANH_BA_PAL_P2 : MANH_BA_PAL_P1;
  const backPal = darkenPalette(pal, 0.72);
  const move = e.bossMove ?? 'ladle_combo';
  const swingIdx = e.comboSwingIndex ?? 0;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isRecover = e.state === 'recover';
  const isStaggered = e.state === 'staggered';
  const isDying = e.state === 'dying';
  const isMoving = Math.abs(e.vx) > 5;

  const deathT = isDying ? getDeathCollapseT(e.stateTimer) : 0;
  const breath = Math.sin(time * 2.4) * 0.9;
  const walkCycle = e.animTime * 5.2;

  // Base towering crone posture (~48px tall: head at -43, khan_van_crone top at -48)
  let hip: Vec2 = { x: 0, y: -23.5 + breath * 0.4 };
  let torsoAngle = 22 * DEG; // gothic forward hunch
  let headPitch = 14 * DEG;
  let backFoot: Vec2 = { x: -5, y: 0 };
  let frontFoot: Vec2 = { x: 5, y: 0 };
  let backHand: Vec2 = { x: 7, y: -28 };
  let frontHand: Vec2 = { x: 10, y: -26 };
  let ladleAngle = 26 * DEG;
  let ladleScale = 1.38;
  let robeFlare = 0;
  let cauldronSurge = isPhase2 ? 0.35 : 0.1;

  if (isDying) {
    hip = { x: -2 * deathT, y: lerp(-23.5, -10.5, deathT) };
    torsoAngle = lerp(22, 68, deathT) * DEG;
    headPitch = lerp(14, 30, deathT) * DEG;
    backFoot = { x: -6, y: 0 };
    frontFoot = { x: 6, y: 0 };
    backHand = { x: 8, y: lerp(-28, -5, deathT) };
    frontHand = { x: 11, y: lerp(-26, -3, deathT) };
    ladleAngle = lerp(26, 6, deathT) * DEG;
  } else if (isStaggered) {
    hip = { x: -2, y: -15.5 };
    torsoAngle = 48 * DEG;
    headPitch = 28 * DEG;
    backFoot = { x: -7, y: 0 };
    frontFoot = { x: 6, y: 0 };
    backHand = { x: 9, y: -11 };
    frontHand = { x: 12, y: -9 };
    ladleAngle = 72 * DEG;
  } else if (isWindup) {
    const wp = estimatePhaseProgress(e.stateTimer, 0.56);
    if (move === 'ladle_slam' || (move === 'ladle_combo' && swingIdx === 2)) {
      // Overhead two-hand windup
      hip = { x: -1, y: lerp(-23.5, -25.5, wp) };
      torsoAngle = lerp(20, -8, wp) * DEG;
      headPitch = 4 * DEG;
      backFoot = { x: -6, y: 0 };
      frontFoot = { x: 5, y: 0 };
      frontHand = { x: lerp(8, -2, wp), y: lerp(-30, -49, wp) };
      backHand = { x: lerp(6, -5, wp), y: lerp(-29, -47, wp) };
      ladleAngle = lerp(20, -142, wp) * DEG;
    } else if (move === 'ladle_combo' && swingIdx === 0) {
      // Wide horizontal back-coil
      hip = { x: -2, y: -22.5 };
      torsoAngle = lerp(22, 8, wp) * DEG;
      frontHand = { x: lerp(6, -12, wp), y: -31 };
      backHand = { x: 4, y: -27 };
      ladleAngle = lerp(30, 168, wp) * DEG;
    } else if (move === 'ladle_combo' && swingIdx === 1) {
      // Low reverse sweep coil
      hip = { x: -1, y: -21 };
      torsoAngle = 32 * DEG;
      frontHand = { x: -10, y: -20 };
      backHand = { x: -6, y: -22 };
      ladleAngle = 128 * DEG;
    } else if (move === 'perilous_spin') {
      // Deep coiled crouch before whirling robe spin
      hip = { x: 0, y: lerp(-23.5, -18.5, wp) };
      torsoAngle = 38 * DEG;
      backFoot = { x: -7, y: 0 };
      frontFoot = { x: 7, y: 0 };
      frontHand = { x: -11, y: -24 };
      backHand = { x: 9, y: -24 };
      ladleAngle = 172 * DEG;
      robeFlare = 2.5 * wp;
    } else if (move === 'soup_splash' || (move as string) === 'soup_wave') {
      // Reaches ladle over shoulder into cauldron
      hip = { x: -1, y: -22.5 };
      torsoAngle = 30 * DEG;
      frontHand = { x: -9, y: -39 };
      backHand = { x: 5, y: -28 };
      ladleAngle = -152 * DEG;
      cauldronSurge = 0.75;
    } else if (move === 'spirit_orbs') {
      // Cauldron summon raise skyward
      hip = { x: 0, y: -25 };
      torsoAngle = 4 * DEG;
      headPitch = -8 * DEG;
      frontHand = { x: 5, y: -49 };
      backHand = { x: -3, y: -48 };
      ladleAngle = -90 * DEG;
      cauldronSurge = 1.0;
    } else if (move === 'manh_ba_mist_blink') {
      // Low mist-crouch coil
      hip = { x: -3, y: -18 };
      torsoAngle = 44 * DEG;
      backFoot = { x: -7, y: 0 };
      frontFoot = { x: 6, y: 0 };
      frontHand = { x: -9, y: -22 };
      backHand = { x: -4, y: -24 };
      ladleAngle = 160 * DEG;
      cauldronSurge = 0.65;
    } else if (move === 'gap_closer_lunge') {
      // Thrust coil
      hip = { x: -3, y: -21.5 };
      torsoAngle = 14 * DEG;
      frontHand = { x: -9, y: -34 };
      backHand = { x: -4, y: -32 };
      ladleAngle = -168 * DEG;
    }
  } else if (isAttack) {
    if (move === 'ladle_slam' || (move === 'ladle_combo' && swingIdx === 2)) {
      // Crushing two-hand ground slam
      const ap = estimatePhaseProgress(e.stateTimer, 0.26);
      hip = { x: 3, y: lerp(-24, -19.5, ap) };
      torsoAngle = lerp(-4, 46, ap) * DEG;
      headPitch = 20 * DEG;
      backFoot = { x: -8, y: 0 };
      frontFoot = { x: 9, y: 0 };
      frontHand = { x: lerp(8, 15, ap), y: lerp(-44, -14, ap) };
      backHand = { x: lerp(4, 12, ap), y: lerp(-44, -16, ap) };
      ladleAngle = lerp(-60, 42, ap) * DEG;
      robeFlare = 2.0;
    } else if (move === 'ladle_combo' && swingIdx === 0) {
      // Wide sweeping ladle arc
      hip = { x: 2, y: -21.5 };
      torsoAngle = 32 * DEG;
      backFoot = { x: -7, y: 0 };
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: 16, y: -28 };
      backHand = { x: -6, y: -24 };
      ladleAngle = -4 * DEG;
      robeFlare = 2.2;
    } else if (move === 'ladle_combo' && swingIdx === 1) {
      // Rising diagonal backhand sweep
      hip = { x: 2, y: -23 };
      torsoAngle = 14 * DEG;
      backFoot = { x: -6, y: 0 };
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: 15, y: -39 };
      backHand = { x: -4, y: -26 };
      ladleAngle = -42 * DEG;
      robeFlare = 1.8;
    } else if (move === 'perilous_spin') {
      // Whirling gothic robe spin with foreshortened sweeping ladle!
      const spin = time * (isPhase2 ? 22 : 18);
      const s = Math.sin(spin);
      const c = Math.cos(spin);
      hip = { x: 0, y: -22.5 + Math.abs(s) * 1.4 };
      torsoAngle = (22 + s * 14) * DEG;
      backFoot = { x: -6 + s * 5, y: -Math.max(0, c) * 2.5 };
      frontFoot = { x: 6 - s * 5, y: -Math.max(0, -c) * 2.5 };
      frontHand = { x: c * 15, y: -29 + s * 3 };
      backHand = { x: -c * 14, y: -27 - s * 3 };
      ladleAngle = c >= 0 ? s * 28 * DEG : Math.PI - s * 28 * DEG;
      ladleScale = 0.65 + 0.78 * Math.abs(c);
      robeFlare = 5.5 + Math.abs(s) * 3.0;
      cauldronSurge = 0.85;
    } else if (move === 'soup_splash' || (move as string) === 'soup_wave') {
      hip = { x: 2, y: -22.5 };
      torsoAngle = 24 * DEG;
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: 16, y: -31 };
      backHand = { x: 4, y: -27 };
      ladleAngle = -6 * DEG;
      cauldronSurge = 0.8;
    } else if (move === 'spirit_orbs') {
      // Slams ladle butt down releasing wisps
      hip = { x: 1, y: -20 };
      torsoAngle = 42 * DEG;
      backFoot = { x: -6, y: 0 };
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: 12, y: -15 };
      backHand = { x: 8, y: -17 };
      ladleAngle = 86 * DEG;
      cauldronSurge = 1.0;
    } else if (move === 'manh_ba_mist_blink') {
      // Mist dash forward glide
      hip = { x: 4, y: -20.5 };
      torsoAngle = 46 * DEG;
      backFoot = { x: -11, y: -2.5 };
      frontFoot = { x: 8, y: -1 };
      frontHand = { x: 16, y: -25 };
      backHand = { x: -8, y: -26 };
      ladleAngle = -5 * DEG;
      robeFlare = 4.2;
      cauldronSurge = 0.9;
    } else if (move === 'gap_closer_lunge') {
      // Lunging forward thrust
      hip = { x: 5, y: -20.5 };
      torsoAngle = 40 * DEG;
      backFoot = { x: -10, y: 0 };
      frontFoot = { x: 11, y: 0 };
      frontHand = { x: 19, y: -26 };
      backHand = { x: 11, y: -28 };
      ladleAngle = 6 * DEG;
      robeFlare = 2.8;
    }
  } else if (isRecover) {
    hip = { x: 1, y: -22.5 };
    torsoAngle = 28 * DEG;
    frontHand = { x: 12, y: -24 };
    backHand = { x: 7, y: -26 };
    ladleAngle = 36 * DEG;
  } else if (isMoving) {
    const fS = Math.sin(walkCycle);
    const bS = Math.sin(walkCycle + Math.PI);
    hip = { x: 0, y: -23.5 - Math.abs(fS) * 1.1 };
    torsoAngle = 25 * DEG;
    frontFoot = { x: 4 + fS * 6.5, y: -Math.max(0, Math.cos(walkCycle)) * 3.0 };
    backFoot = { x: -4 + bS * 6.5, y: -Math.max(0, Math.cos(walkCycle + Math.PI)) * 3.0 };
    frontHand = { x: 10 - fS * 2, y: -26 + fS * 1.5 };
    backHand = { x: 6 + fS * 2, y: -28 };
    ladleAngle = (24 + fS * 8) * DEG;
    robeFlare = 1.4;
  }

  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * 16.5,
    y: hip.y - Math.cos(torsoAngle) * 16.5 + breath * 0.6,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + headPitch) * 6.2,
    y: chest.y - Math.cos(torsoAngle + headPitch) * 6.2,
  };
  const cauldron: Vec2 = {
    x: chest.x - Math.cos(torsoAngle) * 8.2,
    y: chest.y - Math.sin(torsoAngle) * 4.5 + 2.5,
  };

  // Back leg & back arm (darkened for 3D depth)
  drawLegWithFoot(
    buf,
    { x: hip.x - 2, y: hip.y + 1 },
    backFoot,
    12,
    12,
    2.2,
    1.5,
    backPal.clothBase,
    backPal.clothHi,
    backPal.clothDark,
    backPal.armorDark,
    backPal.armorBase,
    6,
  );
  const backShoulder: Vec2 = { x: chest.x - 2, y: chest.y + 2 };
  const backArmIK = solve2BoneIK(backShoulder, backHand, 9.5, 9.5, 1);
  buf.drawTaperedLimb(backShoulder.x, backShoulder.y, backArmIK.mid.x, backArmIK.mid.y, 2.3, 1.7, backPal.clothBase, backPal.clothHi, backPal.clothDark, 7);
  buf.drawTaperedLimb(backArmIK.mid.x, backArmIK.mid.y, backArmIK.end.x, backArmIK.end.y, 1.7, 1.2, backPal.skinBase, backPal.skinHi, backPal.skinDark, 7);

  // Back bubbling cauldron strapped to hunched shoulders
  drawManhBaCauldron(buf, cauldron, pal, isPhase2, time, cauldronSurge, 6);

  // Deeply shaded gothic layered crone robes & tattered hems
  const skirtBotY = isDying ? Math.min(-1, hip.y + 9) : -1;
  const trailX = isAttack && (move === 'manh_ba_mist_blink' || move === 'gap_closer_lunge') ? -7 : -2;
  // Back tattered gothic cape/mantle
  buf.drawDrapedRobe(
    chest.x - 2,
    chest.y - 1,
    5.5,
    hip.x + trailX - 4,
    skirtBotY - 1,
    10.5 + robeFlare,
    pal.clothDark,
    pal.clothBase,
    '#07090a',
    pal.trimDark,
    true,
    8,
  );
  // Front pleated crone skirt with dramatic folds & tattered hem
  buf.drawDrapedRobe(
    hip.x,
    hip.y - 3,
    6.4,
    hip.x + trailX * 0.3,
    skirtBotY,
    9.5 + robeFlare,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    pal.sashBase,
    true,
    11,
  );

  // Front leg (partially visible through tattered hem slits during strides/lunges)
  drawLegWithFoot(
    buf,
    { x: hip.x + 1.5, y: hip.y + 1 },
    frontFoot,
    12,
    12,
    2.4,
    1.6,
    pal.clothBase,
    pal.clothHi,
    pal.clothDark,
    pal.armorBase,
    pal.armorHi,
    10,
  );

  // Gothic bodice + draped shoulder mantle & cauldron leather harness
  buf.drawLamellarTorso(hip, chest, 5.8, 5.4, pal, false, 12);
  buf.drawDrapedRobe(
    chest.x,
    chest.y - 1,
    5.2,
    hip.x + 1,
    hip.y - 2,
    6.2,
    pal.armorDark,
    pal.armorBase,
    pal.clothDark,
    pal.trimBase,
    true,
    13,
  );
  // Cross-chest cauldron strap
  buf.drawTaperedLimb(chest.x - 4, chest.y + 1, hip.x + 3, hip.y - 1, 0.9, 0.9, '#3d281e', '#6e4c38', '#1c120d', 14);

  // Head ('khan_van_crone' stacked Vietnamese khăn vấn + bone hairpin)
  buf.drawDaiVietHead(head, 'khan_van_crone', pal, time, 16);

  // Front articulated arm + tattered hanging gothic sleeve
  const frontShoulder: Vec2 = { x: chest.x + 2, y: chest.y + 2 };
  const frontArmIK = solve2BoneIK(frontShoulder, frontHand, 9.8, 9.8, 1);
  buf.drawTaperedLimb(frontShoulder.x, frontShoulder.y, frontArmIK.mid.x, frontArmIK.mid.y, 2.7, 2.0, pal.clothBase, pal.clothHi, pal.clothDark, 17);
  buf.drawTaperedLimb(frontArmIK.mid.x, frontArmIK.mid.y, frontArmIK.end.x, frontArmIK.end.y, 2.0, 1.3, pal.skinBase, pal.skinHi, pal.skinDark, 17);
  // Draped hanging sleeve cuff
  buf.drawDrapedRobe(frontArmIK.mid.x, frontArmIK.mid.y, 1.8, frontArmIK.mid.x - 1, frontArmIK.mid.y + 6, 3.0, pal.clothDark, pal.clothBase, '#07090a', pal.trimDark, true, 16);

  // Colossal Bronze Ladle ('muoi_dong')
  buf.drawArticulatedWeapon(frontArmIK.end, ladleAngle, 'muoi_dong', pal, ladleScale, 18);

  const bottomY = Math.round(e.y + e.h);
  buf.finalizeAndBlit(ctx, Math.round(e.x + e.w / 2), bottomY, e.facing, variant, 1, 1);
  return Math.round(bottomY + Math.min(head.y - 7, -46));
}

// ============================================================================
// BOSS 2: HUYẾT MÃ (~50px TALL 4-LEGGED DEMONIC WARHORSE)
// ============================================================================

function drawHorseLeg(
  buf: HumanoidPixelBuffer,
  root: Vec2,
  hoofTarget: Vec2,
  isHind: boolean,
  upperLen: number,
  midLen: number,
  cannonLen: number,
  pal: HumanoidPalette,
  z: number,
): void {
  // Target the hock/carpus slightly above the hoof so the lower cannon drops cleanly to the ground
  const cannonTop: Vec2 = {
    x: hoofTarget.x + (isHind ? -1.8 : 0.8),
    y: hoofTarget.y - cannonLen,
  };
  const bendDir: 1 | -1 = isHind ? -1 : 1;
  const { mid: joint, end: hock } = solve2BoneIK(root, cannonTop, upperLen, midLen, bendDir);

  // Muscular upper thigh/shoulder -> hock/carpus -> slender cannon -> fiery cloven hoof
  buf.drawTaperedLimb(root.x, root.y, joint.x, joint.y, isHind ? 3.8 : 3.2, 2.3, pal.skinBase, pal.skinHi, pal.skinDark, z);
  buf.drawTaperedLimb(joint.x, joint.y, hock.x, hock.y, 2.2, 1.4, pal.skinBase, pal.skinHi, pal.skinDark, z);
  buf.drawTaperedLimb(hock.x, hock.y, hoofTarget.x, hoofTarget.y - 1.5, 1.35, 1.05, pal.skinDark, pal.skinBase, pal.outline, z);
  // Bronze knee/hock greave cap
  buf.disc(hock.x, hock.y, 1.5, pal.armorBase, pal.trimHi, pal.armorDark, z + 1);
  // Fiery molten hoof + crimson-gold fetlock sparks
  buf.drawTaperedLimb(hoofTarget.x - 1.2, hoofTarget.y - 1.5, hoofTarget.x + 2.2, hoofTarget.y, 1.5, 1.2, pal.sashBase, pal.eyeGlow, pal.trimDark, z + 1);
}

function renderHuyetMa(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): number {
  const buf = getBossBuffer();
  buf.clear();

  const pal = HUYET_MA_PAL;
  const backPal = darkenPalette(pal, 0.68);
  const move = e.bossMove ?? 'flame_dash';
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isStaggered = e.state === 'staggered';
  const isDying = e.state === 'dying';
  const isMoving = Math.abs(e.vx) > 6;

  const deathT = isDying ? getDeathCollapseT(e.stateTimer) : 0;
  const breath = Math.sin(time * 3.1) * 0.7;
  const isDashing = isAttack && (move === 'flame_dash' || move === 'huyet_ma_phantom_charge');
  const gallopRate = isDashing ? 18 : isMoving ? 10 : 3.2;
  const g = e.animTime * gallopRate;

  // Center of barrel (~50px tall at head crest, ~44px body span)
  let bodyCx = 0;
  let bodyY = -25.5 + breath * 0.5;
  let bodyPitch = 0; // negative = rearing front chest up!
  let neckAngle = -42 * DEG; // 0 = +X, -90*DEG = straight up
  let headAngle = 12 * DEG;
  let jawOpen = 0.14;

  // Foot targets relative to ground (y = 0)
  let bhHoof: Vec2 = { x: -16, y: 0 };
  let fhHoof: Vec2 = { x: -11, y: 0 };
  let bfHoof: Vec2 = { x: 10, y: 0 };
  let ffHoof: Vec2 = { x: 15, y: 0 };

  if (isDying) {
    bodyY = lerp(-25.5, -10.5, deathT);
    bodyPitch = lerp(0, 22, deathT) * DEG;
    neckAngle = lerp(-42, 48, deathT) * DEG;
    headAngle = 28 * DEG;
    jawOpen = 0.6 * deathT;
    bhHoof = { x: -18, y: 0 };
    fhHoof = { x: -12, y: 0 };
    bfHoof = { x: 11, y: 0 };
    ffHoof = { x: 17, y: 0 };
  } else if (isStaggered) {
    bodyY = -17.5;
    bodyPitch = 16 * DEG;
    neckAngle = 36 * DEG;
    headAngle = 32 * DEG;
    jawOpen = 0.42;
    bhHoof = { x: -17, y: 0 };
    fhHoof = { x: -11, y: 0 };
    bfHoof = { x: 9, y: 0 };
    ffHoof = { x: 14, y: 0 };
  } else if (move === 'fire_sweep_180' && (isWindup || isAttack)) {
    // High rearing windup -> sweeping neck/hoof arc from ground (0°) up into sky (-155°)!
    const ap = isAttack ? estimatePhaseProgress(e.stateTimer, 0.84) : 0;
    const wp = isWindup ? estimatePhaseProgress(e.stateTimer, 0.56) : 1;
    bodyY = lerp(-25.5, -28.5, wp);
    bodyPitch = lerp(-12, -38, wp) * DEG;
    // Neck sweeps smoothly from forward-low (12°) up overhead (-115°) as fire arc sweeps 0°->155°!
    neckAngle = isAttack ? lerp(12, -112, ap) * DEG : lerp(-42, -72, wp) * DEG;
    headAngle = isAttack ? lerp(8, -88, ap) * DEG : -15 * DEG;
    jawOpen = isAttack ? 0.95 : 0.55;
    bhHoof = { x: -16, y: 0 };
    fhHoof = { x: -9, y: 0 };
    const paw = Math.sin(time * 16) * 3.5;
    bfHoof = { x: 17, y: -15 + paw };
    ffHoof = { x: 22, y: -18 - paw };
  } else if (move === 'blood_bite' && (isWindup || isAttack)) {
    if (isWindup) {
      // Coiled predatory crouch with jaws hinged wide open
      const wp = estimatePhaseProgress(e.stateTimer, 0.62);
      bodyCx = lerp(0, -4, wp);
      bodyY = lerp(-25.5, -21, wp);
      bodyPitch = 10 * DEG;
      neckAngle = lerp(-42, -62, wp) * DEG;
      headAngle = 8 * DEG;
      jawOpen = lerp(0.2, 1.0, wp);
      bhHoof = { x: -17, y: 0 };
      fhHoof = { x: -11, y: 0 };
      bfHoof = { x: 8, y: -2 };
      ffHoof = { x: 14, y: 0 };
    } else {
      // Violent forward lunge & jaws snapping shut
      const ap = estimatePhaseProgress(e.stateTimer, 0.34);
      bodyCx = lerp(-2, 6, ap);
      bodyY = -24;
      bodyPitch = 4 * DEG;
      neckAngle = lerp(-18, 6, ap) * DEG;
      headAngle = 4 * DEG;
      jawOpen = lerp(0.95, 0.1, ap);
      bhHoof = { x: -20, y: -3 };
      fhHoof = { x: -14, y: 0 };
      bfHoof = { x: 17, y: -4 };
      ffHoof = { x: 22, y: -1 };
    }
  } else if (isDashing || isMoving) {
    // 4-beat anatomical warhorse gallop / phantom charge
    const strideX = isDashing ? 11.5 : 7.5;
    const liftY = isDashing ? 7.5 : 4.2;
    bodyY = -25.5 - Math.abs(Math.sin(g)) * (isDashing ? 3.0 : 1.3);
    bodyPitch = (isDashing ? 7 : 2) * DEG;
    neckAngle = (move === 'huyet_ma_phantom_charge' ? -4 : isDashing ? -14 : -34) * DEG;
    headAngle = isDashing ? 18 * DEG : 10 * DEG;
    jawOpen = isDashing ? 0.65 : 0.2;

    bhHoof = { x: -14 + Math.sin(g) * strideX, y: -Math.max(0, Math.cos(g)) * liftY };
    fhHoof = { x: -12 + Math.sin(g + 0.85) * strideX, y: -Math.max(0, Math.cos(g + 0.85)) * liftY };
    bfHoof = { x: 13 + Math.sin(g + Math.PI) * strideX, y: -Math.max(0, Math.cos(g + Math.PI)) * liftY };
    ffHoof = { x: 14 + Math.sin(g + Math.PI + 0.85) * strideX, y: -Math.max(0, Math.cos(g + Math.PI + 0.85)) * liftY };
  } else if (isWindup) {
    // Generic windup coil for flame_dash / phantom_charge
    const wp = estimatePhaseProgress(e.stateTimer, 0.52);
    bodyCx = -3 * wp;
    bodyY = lerp(-25.5, -22.5, wp);
    bodyPitch = 8 * DEG;
    neckAngle = -24 * DEG;
    jawOpen = 0.45;
    bhHoof = { x: -17, y: 0 };
    fhHoof = { x: -10, y: 0 };
    bfHoof = { x: 12, y: -5 * wp };
    ffHoof = { x: 16, y: 0 };
  }

  // Compute rump & chest along pitched equine spine
  const cosP = Math.cos(bodyPitch);
  const sinP = Math.sin(bodyPitch);
  const rump: Vec2 = { x: bodyCx - cosP * 13, y: bodyY - sinP * 13 };
  const chest: Vec2 = { x: bodyCx + cosP * 13, y: bodyY + sinP * 13 };

  // Neck -> Head -> Snout
  const neckMid: Vec2 = {
    x: chest.x + Math.cos(neckAngle) * 7.5,
    y: chest.y + Math.sin(neckAngle) * 7.5,
  };
  const head: Vec2 = {
    x: neckMid.x + Math.cos(neckAngle - 0.15) * 7.5,
    y: neckMid.y + Math.sin(neckAngle - 0.15) * 7.5,
  };

  // Back-side legs (darkened, behind ribcage)
  drawHorseLeg(buf, { x: rump.x + 1, y: rump.y + 3 }, bhHoof, true, 10.5, 9.5, 8.5, backPal, 4);
  drawHorseLeg(buf, { x: chest.x - 2, y: chest.y + 3 }, bfHoof, false, 10.0, 9.0, 8.5, backPal, 5);

  // Blazing crimson-gold tail streaming -X
  const tailSegments = 7;
  for (let i = 0; i < tailSegments; i++) {
    const u = i / (tailSegments - 1);
    const wave = Math.sin(time * 9.5 - u * 4.2) * (1.5 + u * 2.5);
    const tx = rump.x - 3 - u * (isDashing ? 16 : 11);
    const ty = rump.y + 1 + u * (isDashing ? 3 : 8) + wave;
    const col = i < 2 ? pal.sashBase : i < 5 ? pal.sashHi : pal.eyeGlow;
    buf.disc(tx, ty, 2.5 - u * 1.4, col, pal.eyeGlow, pal.clothDark, 6);
  }

  // Barrel torso: hollow skeletal dark cavity + exposed pale ribs + ancient bronze armor plates
  buf.drawTaperedLimb(rump.x, rump.y + 1, chest.x, chest.y + 1, 6.2, 6.8, pal.skinDark, pal.skinBase, pal.outline, 8);
  // Dark ribcage hollow cavity along flank
  buf.drawTaperedLimb(rump.x + 3, rump.y + 2, chest.x - 3, chest.y + 2.5, 3.8, 4.2, '#14080a', '#260d11', '#0b070a', 9);
  // 5 exposed curved skeletal ribs
  for (let r = 0; r < 5; r++) {
    const u = 0.2 + r * 0.15;
    const rx = lerp(rump.x, chest.x, u);
    const ry = lerp(rump.y, chest.y, u);
    buf.drawTaperedLimb(rx - 0.5, ry - 2.5, rx + 0.5, ry + 5.2, 1.0, 0.7, pal.steelBase, pal.steelHi, pal.steelDark, 10);
  }
  // Ancient bronze crupper (rump) & chest peytral armor plates
  buf.disc(rump.x - 1, rump.y, 6.0, pal.armorBase, pal.armorHi, pal.armorDark, 11);
  buf.disc(chest.x + 1, chest.y + 0.5, 6.8, pal.armorBase, pal.armorSpec, pal.armorDark, 11);
  buf.drawTaperedLimb(chest.x + 3, chest.y - 3, chest.x + 5, chest.y + 5, 1.6, 1.2, pal.trimBase, pal.trimHi, pal.trimDark, 12);
  // Crimson-gold spine crest & saddlecloth trim
  buf.drawTaperedLimb(rump.x + 2, rump.y - 4.5, chest.x - 2, chest.y - 5, 1.6, 1.6, pal.sashBase, pal.trimHi, pal.clothDark, 11);

  // Muscular equine neck + bronze neck barding + blazing crimson-gold mane
  buf.drawTaperedLimb(chest.x, chest.y, neckMid.x, neckMid.y, 4.6, 3.6, pal.skinBase, pal.skinHi, pal.skinDark, 12);
  buf.drawTaperedLimb(neckMid.x, neckMid.y, head.x, head.y, 3.5, 2.8, pal.skinBase, pal.skinHi, pal.skinDark, 12);
  // Neck bronze plate ridges
  buf.drawTaperedLimb(chest.x + 1, chest.y - 1, neckMid.x + 1, neckMid.y, 2.4, 2.0, pal.armorBase, pal.trimHi, pal.armorDark, 13);
  // Blazing mane locks along back of neck
  for (let m = 0; m < 5; m++) {
    const mu = m / 4;
    const mx = lerp(chest.x - 2, head.x - 2, mu);
    const my = lerp(chest.y - 3, head.y - 3, mu);
    const flameTipX = mx - 4.5 - Math.sin(time * 12 + m) * 1.8;
    const flameTipY = my - 3.0 + Math.cos(time * 10 + m) * 1.4;
    buf.drawTaperedLimb(mx, my, flameTipX, flameTipY, 2.0, 0.5, pal.sashBase, pal.eyeGlow, pal.clothDark, 11);
  }

  // Skull Barding Head facing +X with articulated snapping jaw!
  const hCos = Math.cos(headAngle);
  const hSin = Math.sin(headAngle);
  const snoutTip: Vec2 = { x: head.x + hCos * 8.5, y: head.y + hSin * 8.5 + 1.0 };
  const jawAngle = headAngle + 0.12 + jawOpen * 0.62;
  const jawTip: Vec2 = {
    x: head.x + Math.cos(jawAngle) * 7.5,
    y: head.y + 2.0 + Math.sin(jawAngle) * 7.5,
  };
  // Lower jaw (bone + teeth)
  buf.drawTaperedLimb(head.x, head.y + 2, jawTip.x, jawTip.y, 1.8, 0.9, pal.steelBase, pal.steelHi, pal.steelDark, 14);
  buf.px(jawTip.x - hCos * 1.5, jawTip.y - 1, '#ffffff', 15);
  // Upper skull cranium + nasal barding plate
  buf.disc(head.x, head.y - 0.5, 3.8, pal.steelBase, pal.steelHi, pal.steelDark, 15);
  buf.drawTaperedLimb(head.x + hCos * 1.5, head.y + hSin * 1.5, snoutTip.x, snoutTip.y, 2.5, 1.2, pal.steelBase, pal.steelHi, pal.steelDark, 15);
  // Bronze barding nasal crest + swept demonic skull horns/ears
  buf.drawTaperedLimb(head.x - hCos * 1, head.y - 3, snoutTip.x - hCos * 1.5, snoutTip.y - 1.5, 1.1, 0.7, pal.trimBase, pal.trimHi, pal.trimDark, 16);
  buf.drawTaperedLimb(head.x - 1, head.y - 3.5, head.x - 4.5, head.y - 9.5, 1.3, 0.5, pal.trimHi, '#ffffff', pal.trimDark, 16);
  buf.drawTaperedLimb(head.x + 1.5, head.y - 3.5, head.x + 0.5, head.y - 8.5, 1.0, 0.4, pal.armorHi, pal.trimHi, pal.armorDark, 16);
  // Glowing fiery eye socket
  buf.px(head.x + hCos * 2.5, head.y - 1, pal.eyeColor, 17);
  buf.px(head.x + hCos * 3.0, head.y - 1, pal.eyeGlow, 17);

  // Front-side legs (full palette, foreground depth)
  drawHorseLeg(buf, { x: rump.x + 2, y: rump.y + 3 }, fhHoof, true, 10.5, 9.5, 8.5, pal, 14);
  drawHorseLeg(buf, { x: chest.x, y: chest.y + 3 }, ffHoof, false, 10.0, 9.0, 8.5, pal, 15);

  const bottomY = Math.round(e.y + e.h);
  buf.finalizeAndBlit(ctx, Math.round(e.x + e.w / 2), bottomY, e.facing, variant, 1, 1);
  return Math.round(bottomY + Math.min(head.y - 10, -49));
}

// ============================================================================
// BOSS 3 & 4: NGƯU ĐẦU (~58px) & MÃ DIỆN (~56px) UNDERWORLD WARDENS
// ============================================================================

interface WardenSpec {
  isOx: boolean;
  headStyle: DaiVietHeadgearStyle;
  weaponKind: DaiVietWeaponKind;
  weaponScale: number;
  hipY: number;
  torsoLen: number;
  legSeg1: number;
  legSeg2: number;
  armSeg1: number;
  armSeg2: number;
  hipHalfW: number;
  chestHalfW: number;
  headOffset: number;
  topHeight: number;
}

const NGUU_DAU_SPEC: WardenSpec = {
  isOx: true,
  headStyle: 'ox_skull',
  weaponKind: 'dai_phu',
  weaponScale: 1.55,
  hipY: -28.0,
  torsoLen: 20.0,
  legSeg1: 14.5,
  legSeg2: 14.5,
  armSeg1: 12.2,
  armSeg2: 11.8,
  hipHalfW: 6.8,
  chestHalfW: 8.6,
  headOffset: 7.2,
  topHeight: 58,
};

const MA_DIEN_SPEC: WardenSpec = {
  isOx: false,
  headStyle: 'horse_skull',
  weaponKind: 'hoa_kich',
  weaponScale: 1.52,
  hipY: -27.5,
  torsoLen: 19.2,
  legSeg1: 14.2,
  legSeg2: 14.2,
  armSeg1: 11.8,
  armSeg2: 11.6,
  hipHalfW: 5.8,
  chestHalfW: 7.4,
  headOffset: 6.8,
  topHeight: 56,
};

function drawLightningSparks(
  buf: HumanoidPixelBuffer,
  origin: Vec2,
  pal: HumanoidPalette,
  time: number,
  isPhase2: boolean,
  z: number,
): void {
  const c1 = isPhase2 ? '#f5d0fe' : '#fef08a';
  const c2 = isPhase2 ? '#a855f7' : '#f59e0b';
  for (let i = 0; i < 4; i++) {
    const a = time * 18 + i * 1.57;
    const jx = origin.x + Math.cos(a) * 5;
    const jy = origin.y + Math.sin(a * 1.3) * 6 - 3;
    buf.drawTaperedLimb(origin.x, origin.y, jx, jy, 0.65, 0.4, c2, c1, pal.outline, z);
  }
  buf.disc(origin.x, origin.y, 1.8, c1, '#ffffff', c2, z + 1);
}

function renderDuoWarden(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): number {
  const buf = getBossBuffer();
  buf.clear();

  const isOx = e.type === 'nguu_dau';
  const spec = isOx ? NGUU_DAU_SPEC : MA_DIEN_SPEC;
  const isPhase2 = Boolean(e.phase2Triggered);
  const pal = isPhase2 ? DUO_PAL_P2 : isOx ? NGUU_DAU_PAL_P1 : MA_DIEN_PAL_P1;
  const backPal = darkenPalette(pal, 0.7);

  const move = e.bossMove ?? (isOx ? 'axe_slam' : 'spear_lunge');
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isRecover = e.state === 'recover';
  const isStaggered = e.state === 'staggered';
  const isDying = e.state === 'dying';
  const isMoving = Math.abs(e.vx) > 5;

  const deathT = isDying ? getDeathCollapseT(e.stateTimer) : 0;
  const breath = Math.sin(time * 2.1 + (isOx ? 0 : 1.1)) * 0.8;
  const walkCycle = e.animTime * (isOx ? 4.6 : 5.6);

  // Towering idle stance (~58px Ngưu Đầu / ~56px Mã Diện)
  let hip: Vec2 = { x: 0, y: spec.hipY + breath * 0.35 };
  let torsoAngle = (isOx ? 8 : 5) * DEG;
  let headPitch = 4 * DEG;
  let backFoot: Vec2 = { x: -7, y: 0 };
  let frontFoot: Vec2 = { x: 7, y: 0 };
  let backHand: Vec2 = { x: 5, y: spec.hipY - 9 };
  let frontHand: Vec2 = { x: 11, y: spec.hipY - 8 };
  let weaponAngle = (isOx ? 22 : -14) * DEG;
  let showChainExtend = false;
  let chainExtendLen = 0;
  let showWeaponLightning = false;

  if (isDying) {
    hip = { x: -2 * deathT, y: lerp(spec.hipY, -11, deathT) };
    torsoAngle = lerp(8, 66, deathT) * DEG;
    headPitch = lerp(4, 28, deathT) * DEG;
    backFoot = { x: -8, y: 0 };
    frontFoot = { x: 8, y: 0 };
    frontHand = { x: 13, y: lerp(spec.hipY - 8, -3, deathT) };
    backHand = { x: 7, y: lerp(spec.hipY - 9, -5, deathT) };
    weaponAngle = lerp(20, 4, deathT) * DEG;
  } else if (isStaggered) {
    hip = { x: -2, y: -17 };
    torsoAngle = 42 * DEG;
    headPitch = 28 * DEG;
    backFoot = { x: -8, y: 0 };
    frontFoot = { x: 7, y: 0 };
    frontHand = { x: 11, y: -11 };
    backHand = { x: 7, y: -12 };
    weaponAngle = 68 * DEG;
  } else if (isWindup) {
    if (move === 'axe_slam' || move === 'axe_shockwave') {
      const wp = estimatePhaseProgress(e.stateTimer, 0.5);
      hip = { x: -2, y: lerp(spec.hipY, spec.hipY - 1.5, wp) };
      torsoAngle = lerp(6, -14, wp) * DEG;
      headPitch = -6 * DEG;
      backFoot = { x: -8, y: 0 };
      frontFoot = { x: 7, y: 0 };
      frontHand = { x: lerp(9, -3, wp), y: lerp(-36, -60, wp) };
      backHand = { x: lerp(6, -7, wp), y: lerp(-36, -58, wp) };
      weaponAngle = lerp(10, -138, wp) * DEG;
    } else if (move === 'axe_anti_air') {
      // Low coiled crouch dipping greataxe behind heel before upward diagonal slash
      const wp = estimatePhaseProgress(e.stateTimer, 0.34);
      hip = { x: -2, y: lerp(spec.hipY, -21, wp) };
      torsoAngle = 36 * DEG;
      backFoot = { x: -9, y: 0 };
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: -10, y: -19 };
      backHand = { x: -6, y: -22 };
      weaponAngle = 145 * DEG;
    } else if (move === 'perilous_charge') {
      const wp = estimatePhaseProgress(e.stateTimer, 0.72);
      hip = { x: -4 * wp, y: lerp(spec.hipY, -21, wp) };
      torsoAngle = lerp(12, 34, wp) * DEG;
      headPitch = 16 * DEG;
      backFoot = { x: -11, y: 0 };
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: 5, y: -25 };
      backHand = { x: -5, y: -26 };
      weaponAngle = 12 * DEG;
    } else if (move === 'spear_lunge' || move === 'flank_dash') {
      const wp = estimatePhaseProgress(e.stateTimer, 0.5);
      hip = { x: -3 * wp, y: -24.5 };
      torsoAngle = -8 * DEG;
      backFoot = { x: -9, y: 0 };
      frontFoot = { x: 6, y: 0 };
      frontHand = { x: lerp(9, -6, wp), y: -33 };
      backHand = { x: lerp(4, -10, wp), y: -35 };
      weaponAngle = -4 * DEG;
    } else if (move === 'chain_pull') {
      const wp = estimatePhaseProgress(e.stateTimer, 0.5);
      hip = { x: -2, y: -25 };
      torsoAngle = -10 * DEG;
      frontHand = { x: 8, y: -32 };
      backHand = { x: lerp(4, -12, wp), y: -35 };
      weaponAngle = -68 * DEG;
    } else if (move === 'black_lightning_throw' || (move as string) === 'black_lightning') {
      // Tall stance thrusting weapon skyward to summon heaven's black lightning!
      const wp = estimatePhaseProgress(e.stateTimer, 0.9);
      hip = { x: 0, y: spec.hipY - 1.5 };
      torsoAngle = -8 * DEG;
      headPitch = -14 * DEG;
      backFoot = { x: -9, y: 0 };
      frontFoot = { x: 9, y: 0 };
      frontHand = { x: 6, y: lerp(-38, -62, wp) };
      backHand = { x: 2, y: lerp(-36, -56, wp) };
      weaponAngle = -90 * DEG;
      showWeaponLightning = wp > 0.25;
    } else if (move === 'sky_lightning_pillar') {
      const wp = estimatePhaseProgress(e.stateTimer, 0.44);
      hip = { x: 0, y: spec.hipY - 1.0 };
      torsoAngle = -6 * DEG;
      headPitch = -10 * DEG;
      frontHand = { x: 8, y: lerp(-38, -58, wp) };
      backHand = { x: 11, y: -48 };
      weaponAngle = -72 * DEG;
      showWeaponLightning = true;
    } else if (move === 'duo_aerial_slam') {
      const wp = estimatePhaseProgress(e.stateTimer, 0.48);
      hip = { x: -2, y: lerp(spec.hipY, -19, wp) };
      torsoAngle = 32 * DEG;
      backFoot = { x: -8, y: 0 };
      frontFoot = { x: 8, y: 0 };
      frontHand = { x: -7, y: -34 };
      backHand = { x: -10, y: -36 };
      weaponAngle = -142 * DEG;
    }
  } else if (isAttack) {
    if (move === 'axe_slam' || move === 'axe_shockwave') {
      const ap = estimatePhaseProgress(e.stateTimer, 0.28);
      hip = { x: 4, y: lerp(spec.hipY, -21, ap) };
      torsoAngle = lerp(-8, 36, ap) * DEG;
      headPitch = 16 * DEG;
      backFoot = { x: -10, y: 0 };
      frontFoot = { x: 11, y: 0 };
      frontHand = { x: lerp(8, 17, ap), y: lerp(-52, -16, ap) };
      backHand = { x: lerp(4, 13, ap), y: lerp(-50, -19, ap) };
      weaponAngle = lerp(-68, 36, ap) * DEG;
    } else if (move === 'axe_anti_air') {
      // Explosive upward diagonal greataxe sweep
      const ap = estimatePhaseProgress(e.stateTimer, 0.28);
      hip = { x: 3, y: lerp(-22, spec.hipY + 1, ap) };
      torsoAngle = lerp(24, -14, ap) * DEG;
      headPitch = -12 * DEG;
      backFoot = { x: -8, y: 0 };
      frontFoot = { x: 10, y: 0 };
      frontHand = { x: lerp(6, 16, ap), y: lerp(-20, -56, ap) };
      backHand = { x: lerp(2, 11, ap), y: lerp(-22, -50, ap) };
      weaponAngle = lerp(60, -58, ap) * DEG;
    } else if (move === 'perilous_charge') {
      const stride = Math.sin(time * 22);
      hip = { x: 4, y: -23 - Math.abs(stride) * 1.5 };
      torsoAngle = 36 * DEG;
      headPitch = 12 * DEG;
      backFoot = { x: -10 + stride * 9, y: -Math.max(0, -stride) * 4 };
      frontFoot = { x: 9 - stride * 9, y: -Math.max(0, stride) * 4 };
      frontHand = { x: 17, y: -29 };
      backHand = { x: 8, y: -30 };
      weaponAngle = 6 * DEG;
    } else if (move === 'spear_lunge' || move === 'flank_dash') {
      const ap = estimatePhaseProgress(e.stateTimer, 0.28);
      hip = { x: 5, y: -23.5 };
      torsoAngle = 28 * DEG;
      backFoot = { x: -12, y: 0 };
      frontFoot = { x: 13, y: 0 };
      frontHand = { x: lerp(6, 22, ap), y: -32 };
      backHand = { x: lerp(0, 14, ap), y: -33 };
      weaponAngle = -2 * DEG;
    } else if (move === 'chain_pull') {
      const ap = estimatePhaseProgress(e.stateTimer, 0.32);
      hip = { x: -2, y: -25 };
      torsoAngle = -14 * DEG;
      backFoot = { x: -10, y: 0 };
      frontFoot = { x: 9, y: 0 };
      frontHand = { x: 8, y: -32 };
      backHand = { x: lerp(2, 23, ap), y: -35 };
      weaponAngle = -72 * DEG;
      showChainExtend = true;
      chainExtendLen = lerp(6, 36, ap);
    } else if (move === 'black_lightning_throw' || (move as string) === 'black_lightning') {
      // Weapon held high skyward channeling the lethal bolt
      hip = { x: 0, y: spec.hipY - 1.5 };
      torsoAngle = -10 * DEG;
      headPitch = -16 * DEG;
      backFoot = { x: -9, y: 0 };
      frontFoot = { x: 9, y: 0 };
      frontHand = { x: 8, y: -62 };
      backHand = { x: 3, y: -56 };
      weaponAngle = -90 * DEG;
      showWeaponLightning = true;
    } else if (move === 'sky_lightning_pillar') {
      const ap = estimatePhaseProgress(e.stateTimer, 0.36);
      hip = { x: 2, y: -24.5 };
      torsoAngle = 24 * DEG;
      frontHand = { x: 14, y: lerp(-54, -26, ap) };
      backHand = { x: 16, y: -42 };
      weaponAngle = lerp(-62, 48, ap) * DEG;
      showWeaponLightning = true;
    } else if (move === 'duo_aerial_slam') {
      const leap = e.aerialLeap;
      const t = leap ? clamp(leap.elapsed / Math.max(0.05, leap.duration), 0, 1) : 0.7;
      if (t < 0.45) {
        // Ascending mid-air leap with weapon raised high
        hip = { x: 0, y: -25 };
        torsoAngle = -8 * DEG;
        backFoot = { x: -7, y: -4 };
        frontFoot = { x: 6, y: -7 };
        frontHand = { x: 3, y: -58 };
        backHand = { x: -2, y: -56 };
        weaponAngle = -125 * DEG;
      } else {
        // Meteoric downward plunge slam
        hip = { x: 4, y: -22 };
        torsoAngle = 38 * DEG;
        backFoot = { x: -9, y: -2 };
        frontFoot = { x: 9, y: -1 };
        frontHand = { x: 16, y: -20 };
        backHand = { x: 12, y: -22 };
        weaponAngle = 44 * DEG;
      }
    }
  } else if (isRecover) {
    hip = { x: 1, y: spec.hipY - 1.5 };
    torsoAngle = 20 * DEG;
    frontHand = { x: 13, y: -26 };
    backHand = { x: 7, y: -28 };
    weaponAngle = 34 * DEG;
  } else if (isMoving) {
    const fS = Math.sin(walkCycle);
    const bS = Math.sin(walkCycle + Math.PI);
    hip = { x: 0, y: spec.hipY - Math.abs(fS) * 1.2 };
    torsoAngle = (isOx ? 12 : 8) * DEG;
    frontFoot = { x: 5 + fS * 8.5, y: -Math.max(0, Math.cos(walkCycle)) * 4.0 };
    backFoot = { x: -5 + bS * 8.5, y: -Math.max(0, Math.cos(walkCycle + Math.PI)) * 4.0 };
    frontHand = { x: 11 - fS * 2.5, y: spec.hipY - 8 + fS * 1.5 };
    backHand = { x: 5 + fS * 2.5, y: spec.hipY - 9 };
    weaponAngle = ((isOx ? 22 : -12) + fS * 8) * DEG;
  }

  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * spec.torsoLen,
    y: hip.y - Math.cos(torsoAngle) * spec.torsoLen + breath * 0.55,
  };
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + headPitch) * spec.headOffset,
    y: chest.y - Math.cos(torsoAngle + headPitch) * spec.headOffset,
  };

  // Back-side *cờ lệnh* war banners strapped behind shoulders (z = 4..5)
  drawCirclingBanner(
    buf,
    { x: chest.x - 5, y: chest.y + 4 },
    26,
    torsoAngle + 14 * DEG,
    pal,
    time,
    isOx ? 0 : 1.7,
    4,
  );
  drawCirclingBanner(
    buf,
    { x: chest.x - 3, y: chest.y + 3 },
    23,
    torsoAngle + 6 * DEG,
    backPal,
    time,
    isOx ? 2.4 : 0.6,
    3,
  );

  // Back leg & back arm (darkened)
  drawLegWithFoot(
    buf,
    { x: hip.x - 2.5, y: hip.y + 1 },
    backFoot,
    spec.legSeg1,
    spec.legSeg2,
    isOx ? 3.4 : 2.9,
    isOx ? 2.4 : 2.0,
    backPal.armorBase,
    backPal.armorHi,
    backPal.armorDark,
    backPal.armorDark,
    backPal.trimBase,
    6,
  );
  const backShoulder: Vec2 = { x: chest.x - 3, y: chest.y + 2.5 };
  const backArmIK = solve2BoneIK(backShoulder, backHand, spec.armSeg1, spec.armSeg2, 1);
  buf.drawTaperedLimb(backShoulder.x, backShoulder.y, backArmIK.mid.x, backArmIK.mid.y, isOx ? 3.1 : 2.6, 2.3, backPal.armorBase, backPal.armorHi, backPal.armorDark, 7);
  buf.drawTaperedLimb(backArmIK.mid.x, backArmIK.mid.y, backArmIK.end.x, backArmIK.end.y, 2.3, 1.7, backPal.skinBase, backPal.armorBase, backPal.skinDark, 7);
  drawSpikedPauldron(buf, backShoulder, backPal, isOx ? 1.15 : 1.0, false, 8);

  // Extended barbed iron chain during `chain_pull`
  if (showChainExtend && chainExtendLen > 2) {
    const startX = backArmIK.end.x;
    const startY = backArmIK.end.y;
    const tipX = startX + chainExtendLen;
    for (let cx = 0; cx < chainExtendLen; cx += 3) {
      const col = (Math.floor(cx / 3) & 1) === 0 ? pal.steelHi : pal.steelDark;
      buf.rect(startX + cx, startY - 0.5, 2, 2, col, 19);
    }
    // Barbed iron hook head
    buf.drawTaperedLimb(tipX - 1, startY, tipX + 4, startY, 1.6, 0.6, pal.steelHi, '#ffffff', pal.steelDark, 19);
    buf.drawTaperedLimb(tipX + 2, startY - 2, tipX, startY - 4, 0.8, 0.5, pal.trimHi, '#ffffff', pal.trimDark, 19);
  }

  // Front armored leg + greaves
  drawLegWithFoot(
    buf,
    { x: hip.x + 2.5, y: hip.y + 1 },
    frontFoot,
    spec.legSeg1,
    spec.legSeg2,
    isOx ? 3.6 : 3.0,
    isOx ? 2.5 : 2.1,
    pal.armorBase,
    pal.armorHi,
    pal.armorDark,
    pal.armorBase,
    pal.trimHi,
    10,
  );

  // Spiked bronze-iron lamellar *giáp vảy* torso + crimson waist sash + thigh tassets (*hộ tất*)
  buf.drawLamellarTorso(hip, chest, spec.hipHalfW, spec.chestHalfW, pal, true, 12);
  buf.drawDrapedRobe(
    hip.x + 1,
    hip.y - 1,
    spec.hipHalfW - 0.8,
    hip.x + 2,
    hip.y + 11,
    spec.hipHalfW + 1.8,
    pal.sashBase,
    pal.sashHi,
    pal.clothDark,
    pal.trimHi,
    true,
    13,
  );

  // Sculpted Skull Headgear ('ox_skull' / 'horse_skull')
  buf.drawDaiVietHead(head, spec.headStyle, pal, time, 16);
  // Boss-scale horn tips & armored brow crest for towering silhouette
  if (isOx) {
    buf.drawTaperedLimb(head.x + 2, head.y - 3, head.x + 9, head.y - 11.5, 1.7, 0.5, pal.trimHi, '#ffffff', pal.trimDark, 17);
    buf.drawTaperedLimb(head.x - 1, head.y - 3, head.x - 7, head.y - 11, 1.7, 0.5, pal.trimHi, '#ffffff', pal.trimDark, 15);
  } else {
    buf.drawTaperedLimb(head.x - 1, head.y - 4, head.x + 2, head.y - 7.5, 1.5, 0.6, pal.trimBase, pal.trimHi, pal.trimDark, 17);
  }

  // Front articulated arm + spiked pauldron
  const frontShoulder: Vec2 = { x: chest.x + 2.5, y: chest.y + 2.5 };
  const frontArmIK = solve2BoneIK(frontShoulder, frontHand, spec.armSeg1, spec.armSeg2, 1);
  buf.drawTaperedLimb(frontShoulder.x, frontShoulder.y, frontArmIK.mid.x, frontArmIK.mid.y, isOx ? 3.3 : 2.8, 2.4, pal.armorBase, pal.armorHi, pal.armorDark, 17);
  buf.drawTaperedLimb(frontArmIK.mid.x, frontArmIK.mid.y, frontArmIK.end.x, frontArmIK.end.y, 2.4, 1.8, pal.armorDark, pal.trimBase, pal.outline, 17);
  drawSpikedPauldron(buf, frontShoulder, pal, isOx ? 1.2 : 1.05, true, 18);

  // Giant weapon ('dai_phu' for Ngưu Đầu, 'hoa_kich' for Mã Diện)
  const weaponTip = buf.drawArticulatedWeapon(frontArmIK.end, weaponAngle, spec.weaponKind, pal, spec.weaponScale, 18);

  if (showWeaponLightning) {
    drawLightningSparks(buf, weaponTip, pal, time, isPhase2, 20);
  }

  const bottomY = Math.round(e.y + e.h);
  buf.finalizeAndBlit(ctx, Math.round(e.x + e.w / 2), bottomY, e.facing, variant, 1, 1);
  return Math.round(bottomY + Math.min(head.y - 11, -spec.topHeight));
}

// ============================================================================
// PUBLIC API
// ============================================================================

export function hasAct1BossRig(type: EnemyType): boolean {
  return type === 'manh_ba' || type === 'huyet_ma' || type === 'nguu_dau' || type === 'ma_dien';
}

export function renderAct1BossHumanoid(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant,
): { topY: number } {
  if (e.type === 'manh_ba') {
    return { topY: renderManhBa(ctx, e, time, variant) };
  }
  if (e.type === 'huyet_ma') {
    return { topY: renderHuyetMa(ctx, e, time, variant) };
  }
  if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
    return { topY: renderDuoWarden(ctx, e, time, variant) };
  }
  return { topY: Math.round(e.y) };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DASH_COOLDOWN_SEC,
  DRINK_DURATION_SEC,
  DRINK_SPEED_MULTIPLIER,
} from './constants';
import {
  EQUIPMENT_VISUALS,
  compileWeaponRigPixels,
  getArmorVisualSpec,
  getWeaponVisualSpec,
} from './equipmentVisuals';
import {
  solveCungThuPose,
  solveHuyetMaPose,
  solveManhBaPose,
  solvePlayerPose,
  solveQuySaiPose,
  solveVongHonPose,
} from './skeletalRig';

const RAD_TO_DEG = 180 / Math.PI;

const BASE_PLAYER = {
  action: 'idle' as const,
  vx: 0,
  vy: 0,
  onGround: true,
  walkDist: 0,
  actionTimer: 0,
  actionDuration: 0,
  comboStep: 0 as const,
  deflectTimer: 0,
  hasDrawnBlade: true,
};

test('Soulslike nerf timings match specification (Dash 0.8s, Drink 1.0s, 60% slower walk)', () => {
  assert.equal(DASH_COOLDOWN_SEC, 0.8);
  assert.equal(DRINK_DURATION_SEC, 1.0);
  assert.equal(DRINK_SPEED_MULTIPLIER, 0.4);
});

test('Idle pose stands upright with narrow closed side-profile legs (zero A-stance), gentle breathing, and 35° downward sword', () => {
  const p0 = solvePlayerPose(BASE_PLAYER, 0);
  const pPeak = solvePlayerPose(BASE_PLAYER, Math.PI / (2 * 2.5));

  // Narrow side-profile ankles — NEVER wide A-stance!
  const ankleSeparation = Math.abs(p0.frontLeg.ankle.x - p0.backLeg.ankle.x);
  assert.ok(ankleSeparation <= 4.5, `Idle ankle separation ${ankleSeparation} too wide (A-stance!)`);
  assert.ok(Math.abs(p0.frontLeg.ankle.y) < 0.6, 'Front foot must touch ground y=0');
  assert.ok(Math.abs(p0.backLeg.ankle.y) < 0.6, 'Back foot must touch ground y=0');

  // Breathing oscillation matches Math.sin(t * 2.5) * 1.5
  assert.ok(Math.abs(pPeak.breathOffset - 1.5) < 0.01);
  assert.ok(pPeak.chest.y > p0.chest.y + 1.0);

  // Sword held at 35° downward-forward
  const swordDeg = p0.rightHandSocket.angle * RAD_TO_DEG;
  assert.ok(Math.abs(swordDeg - 35) < 1.0, `Expected 35° idle sword angle, got ${swordDeg}`);
});

test('Run cycle leans 18° forward, strides legs opposite-phase with real knee bend, and sweeps blade backward', () => {
  const runA = solvePlayerPose({ ...BASE_PLAYER, action: 'run', vx: 124, walkDist: 8 }, 1);
  const runB = solvePlayerPose({ ...BASE_PLAYER, action: 'run', vx: 124, walkDist: 8 + Math.PI / 0.2 }, 1.2);

  // 18° forward lean
  assert.ok(Math.abs(runA.torsoAngle * RAD_TO_DEG - 18) < 0.5);

  // Opposite-phase leg stride: front & back ankles swap forward/back across half cycle
  assert.ok(
    (runA.frontLeg.ankle.x - runA.backLeg.ankle.x) *
      (runB.frontLeg.ankle.x - runB.backLeg.ankle.x) <
      0,
    'Legs must stride strictly out of phase',
  );

  // Huyết Linh Đao swept backward behind the body (angle > 120° pointing backward!)
  assert.ok(runA.rightHandSocket.angle * RAD_TO_DEG > 120);
});

test('Jump tucks front knee high while Fall whips cloak and silk ribbon upward', () => {
  const jump = solvePlayerPose({ ...BASE_PLAYER, action: 'jump', onGround: false, vy: -180 }, 1);
  const fall = solvePlayerPose({ ...BASE_PLAYER, action: 'fall', onGround: false, vy: 140 }, 1);

  assert.ok(jump.frontLeg.knee.y < jump.backLeg.knee.y - 2, 'Front knee should lift higher during jump');
  assert.ok(fall.cloakLift >= 0.9 && fall.ribbonLift >= 0.9, 'Cloak & ribbon must whip upward while falling');
});

test('Deflect lowers stance, raises sword diagonally 45° across chest, and flashes during 200ms window', () => {
  const idle = solvePlayerPose(BASE_PLAYER, 0);
  const deflectPerfect = solvePlayerPose(
    { ...BASE_PLAYER, action: 'deflect', deflectTimer: 0.1 },
    0,
  );
  const deflectLate = solvePlayerPose(
    { ...BASE_PLAYER, action: 'deflect', deflectTimer: 0.35 },
    0,
  );

  assert.ok(deflectPerfect.hip.y > idle.hip.y, 'Deflect must lower center of gravity');
  assert.ok(Math.abs(deflectPerfect.rightHandSocket.angle * RAD_TO_DEG - -45) < 1.0);
  assert.equal(deflectPerfect.showDeflectGlint, true);
  assert.equal(deflectLate.showDeflectGlint, false);
});

test('3-hit combo sweeps sword across wide distinct trajectories (-110° to +120°) with synced slash arcs', () => {
  const c1Start = solvePlayerPose(
    { ...BASE_PLAYER, action: 'attack', comboStep: 1, actionDuration: 0.25, actionTimer: 0.24 },
    0,
  );
  const c1End = solvePlayerPose(
    { ...BASE_PLAYER, action: 'attack', comboStep: 1, actionDuration: 0.25, actionTimer: 0.05 },
    0,
  );
  const c2Mid = solvePlayerPose(
    { ...BASE_PLAYER, action: 'attack', comboStep: 2, actionDuration: 0.25, actionTimer: 0.12 },
    0,
  );
  const c3End = solvePlayerPose(
    { ...BASE_PLAYER, action: 'attack', comboStep: 3, actionDuration: 0.34, actionTimer: 0.05 },
    0,
  );

  assert.ok(c1Start.rightHandSocket.angle * RAD_TO_DEG < -100);
  assert.ok(c1End.rightHandSocket.angle * RAD_TO_DEG > 70);
  assert.equal(c2Mid.slashArc?.anticlockwise, true);
  assert.ok(c3End.rightHandSocket.angle * RAD_TO_DEG > 110);
});

test('Drink gourd lowers right-hand sword, raises left-hand Bình Hồ Lô, tilts head back, and supports limping walk', () => {
  const drinkMid = solvePlayerPose(
    {
      ...BASE_PLAYER,
      action: 'drink',
      vx: 48,
      walkDist: 10,
      actionDuration: 1.0,
      actionTimer: 0.5,
    },
    1,
  );

  assert.equal(drinkMid.leftHandSocket.visible, true);
  assert.ok(drinkMid.headAngle < -0.2, 'Head must tilt backward while sipping gourd');
  assert.ok(drinkMid.rightHandSocket.angle * RAD_TO_DEG > 60, 'Sword must drop low near ground');
  assert.ok(drinkMid.leftHandSocket.y < drinkMid.chest.y, 'Gourd hand must lift up toward head');
});

test('Vong Hồn Lính Quèn and Quỷ Sai Gác Cổng procedural rigs solve finite articulated joints & weapon sockets', () => {
  const vhWalk = solveVongHonPose({ state: 'patrol', vx: 32, animTime: 1.5, stateTimer: 0 }, 1.5);
  const vhThrust = solveVongHonPose({ state: 'attack', vx: 0, animTime: 2.0, stateTimer: 0.1 }, 2.0);
  assert.ok(vhThrust.spearSocket.x > vhWalk.spearSocket.x, 'Vong Hồn attack should thrust spear forward');

  const qsGuard = solveQuySaiPose({ state: 'guard', vx: 0, animTime: 0, stateTimer: 0 }, 0);
  const qsWindup = solveQuySaiPose({ state: 'windup', vx: 0, animTime: 0.5, stateTimer: 0.3 }, 0.5);
  const qsAttack = solveQuySaiPose({ state: 'attack', vx: 0, animTime: 0.9, stateTimer: 0.1 }, 0.9);
  const qsStagger = solveQuySaiPose({ state: 'staggered', vx: 0, animTime: 1.0, stateTimer: 2.0 }, 1.0);
  const vhStagger = solveVongHonPose({ state: 'staggered', vx: 0, animTime: 1.0, stateTimer: 2.0 }, 1.0);

  assert.ok(qsWindup.bladeSocket.y < qsGuard.bladeSocket.y, 'Quỷ Sai windup must hoist Đại Đao high overhead');
  assert.ok(qsAttack.bladeSocket.y > qsWindup.bladeSocket.y + 10, 'Quỷ Sai attack must cleave downward');
  assert.ok(qsStagger.torsoAngle * RAD_TO_DEG >= 38, 'Quỷ Sai staggered pose must slump deeply forward');
  assert.ok(vhStagger.torsoAngle * RAD_TO_DEG >= 40, 'Vong Hồn staggered pose must hunch forward');
});

test('Heavy Attack wind-up pulls glowing sword behind shoulder, then slams downward with double-size crimson arc', () => {
  const windup = solvePlayerPose(
    { ...BASE_PLAYER, action: 'heavy_windup', actionDuration: 0.65, actionTimer: 0.12 },
    1.0,
  );
  const strike = solvePlayerPose(
    { ...BASE_PLAYER, action: 'heavy_attack', actionDuration: 0.36, actionTimer: 0.22 },
    1.3,
  );

  assert.ok(windup.rightHandSocket.angle * RAD_TO_DEG < -120, 'Heavy wind-up must pull sword back behind shoulder');
  assert.ok(windup.heavyChargeGlow > 0.7, 'Heavy wind-up must radiate strong crimson charge glow');
  assert.equal(strike.slashArc?.ultraHeavy, true);
  assert.ok((strike.slashArc?.radius ?? 0) >= 42, 'Heavy strike slash arc must be double-sized');
  assert.ok(strike.hip.x > 1.5, 'Heavy strike must step front foot forward');
});

test('Hit Stun snaps torso sharply backward and Incense Offering kneels with planted sword & 3 glowing sticks', () => {
  const hurt = solvePlayerPose(
    { ...BASE_PLAYER, action: 'hurt', actionDuration: 0.35, actionTimer: 0.30 },
    0,
  );
  assert.ok(hurt.torsoAngle * RAD_TO_DEG < -18, 'Hit Stun must snap torso sharply backward');

  const incenseBow = solvePlayerPose(
    { ...BASE_PLAYER, action: 'incense', actionDuration: 1.2, actionTimer: 0.6 },
    0.6,
  );
  const incensePlant = solvePlayerPose(
    { ...BASE_PLAYER, action: 'incense', actionDuration: 1.2, actionTimer: 0.05 },
    1.15,
  );

  assert.equal(incenseBow.isKneeling, true);
  assert.equal(incenseBow.rightHandSocket.visible, false, 'Sword must leave hand while planted in ground');
  assert.equal(incenseBow.plantedBlade?.visible, true, 'Huyết Linh Đao must be planted upright beside warrior');
  assert.equal(incenseBow.incenseSocket.visible, true, '3 incense sticks must be held during bow');
  assert.ok(incenseBow.headAngle * RAD_TO_DEG > 15, 'Warrior must bow respectfully when raising incense');
  assert.ok(
    incensePlant.incenseSocket.x > incenseBow.incenseSocket.x + 2,
    'Warrior must reach forward to plant the 3 sticks into Lư Hương',
  );
});

test('Shrine kneel keeps Huyết Linh Đao planted vertically and stand_up smoothly rises & draws blade back into hand', () => {
  const restingKneel = solvePlayerPose(
    { ...BASE_PLAYER, action: 'kneel', hasDrawnBlade: true },
    0.5,
  );
  assert.equal(restingKneel.isKneeling, true);
  assert.equal(restingKneel.plantedBlade?.visible, true);
  assert.equal(restingKneel.rightHandSocket.visible, false);

  const standEarly = solvePlayerPose(
    { ...BASE_PLAYER, action: 'stand_up', actionDuration: 0.42, actionTimer: 0.34, hasDrawnBlade: true },
    0.1,
  );
  const standLate = solvePlayerPose(
    { ...BASE_PLAYER, action: 'stand_up', actionDuration: 0.42, actionTimer: 0.04, hasDrawnBlade: true },
    0.4,
  );
  assert.equal(standEarly.plantedBlade?.visible, true, 'Early stand_up still grasps planted hilt');
  assert.equal(standLate.plantedBlade, null, 'Late stand_up has pulled Huyết Linh Đao free from stone');
  assert.equal(standLate.rightHandSocket.visible, true, 'Late stand_up holds Huyết Linh Đao in right hand');
  assert.ok(standLate.hip.y < standEarly.hip.y - 2, 'Warrior rises smoothly from kneeling to standing');
});

test('Zone 2: Player grapple pose reaches hook hand skyward while Cung Thủ and Mạnh Bà rigs solve articulated moves', () => {
  const grapple = solvePlayerPose({ ...BASE_PLAYER, action: 'grapple', onGround: false, vy: -90 }, 1.2);
  assert.ok(
    Math.min(grapple.frontArm.hand.y, grapple.backArm.hand.y) < grapple.chest.y - 5,
    'Grapple pose must extend grappling hand upward',
  );

  const archerWindup = solveCungThuPose({ state: 'windup', vx: 0, animTime: 1, stateTimer: 0.25 }, 1);
  const archerStagger = solveCungThuPose({ state: 'staggered', vx: 0, animTime: 1, stateTimer: 1.5 }, 1);
  assert.equal(archerWindup.isDrawing, true, 'Cung Thủ windup must draw bowstring taut');
  assert.ok(archerStagger.torsoAngle * RAD_TO_DEG >= 30, 'Cung Thủ staggered pose must slump forward');

  const bossIdle = solveManhBaPose({ state: 'idle', vx: 0, animTime: 1, stateTimer: 0 }, 1);
  const bossPerilousWindup = solveManhBaPose(
    { state: 'windup', vx: 0, animTime: 1.5, stateTimer: 0.35, bossMove: 'perilous_spin', perilousWarning: true },
    1.5,
  );
  const bossSpin = solveManhBaPose(
    { state: 'attack', vx: 0, animTime: 2, stateTimer: 0.12, bossMove: 'perilous_spin', perilousWarning: true },
    2,
  );
  const bossStagger = solveManhBaPose({ state: 'staggered', vx: 0, animTime: 3, stateTimer: 1.8 }, 3);
  assert.ok(bossIdle.torsoAngle * RAD_TO_DEG >= 16, 'Mạnh Bà must hunch over naturally under her cauldron');
  assert.equal(bossPerilousWindup.isPerilous, true, 'Mạnh Bà perilous_spin windup must flag perilous state');
  assert.equal(bossSpin.isSpinning, true, 'Mạnh Bà perilous_spin attack must activate cauldron spin');
  assert.ok(bossStagger.torsoAngle * RAD_TO_DEG >= 36, 'Mạnh Bà staggered pose must buckle sharply');
});

test('Zone 2 Remake: Pickup animation kneels to ground and Mạnh Bà solves ladle_combo, spirit_orbs, and Phase 2 enrage', () => {
  const idle = solvePlayerPose(BASE_PLAYER, 0);
  const pickupMid = solvePlayerPose(
    { ...BASE_PLAYER, action: 'pickup', actionDuration: 0.45, actionTimer: 0.22 },
    0.5,
  );
  assert.equal(pickupMid.isKneeling, true, 'Pickup mid-frame must kneel cleanly');
  assert.ok(pickupMid.hip.y > idle.hip.y + 2, 'Pickup crouch must lower hip toward the item');
  assert.ok(pickupMid.torsoAngle > idle.torsoAngle + 0.35, 'Pickup crouch must lean torso forward toward loot');
  assert.ok(pickupMid.backArm.hand.y > idle.backArm.hand.y + 2, 'Pickup hand must reach down to gather item');

  const comboSwing2 = solveManhBaPose(
    {
      state: 'attack',
      vx: 0,
      animTime: 1.4,
      stateTimer: 0.14,
      bossMove: 'ladle_combo',
      comboSwingIndex: 2,
      phase2Triggered: true,
    },
    1.4,
  );
  const spiritCast = solveManhBaPose(
    {
      state: 'windup',
      vx: 0,
      animTime: 2.0,
      stateTimer: 0.3,
      bossMove: 'spirit_orbs',
      phase2Triggered: true,
    },
    2.0,
  );
  assert.equal(comboSwing2.isPhase2, true, 'Phase 2 flag must propagate to Mạnh Bà rig');
  assert.ok(comboSwing2.ladleSocket.y > spiritCast.ladleSocket.y, 'Overhead combo slam should drive ladle downward');
  assert.equal(spiritCast.isPhase2, true);
});

test('Enemy & Mini-Boss 1.4s Death Animation collapses hips onto knees and drops weapon to floor within 0.5s', () => {
  // Vong Hồn kneeling collapse
  const vhIdle = solveVongHonPose({ state: 'idle', vx: 0, animTime: 0.5, stateTimer: 0 }, 0.5);
  const vhDying = solveVongHonPose({ state: 'dying', vx: 0, animTime: 1.0, stateTimer: 0.85 }, 1.0);
  assert.ok(vhDying.hip.y > vhIdle.hip.y + 4, 'Dying Vong Hồn must sink onto knees');
  assert.ok(vhDying.spearSocket.y > vhIdle.spearSocket.y + 4, 'Dying Vong Hồn must drop spear toward ground');

  // Quỷ Sai kneeling collapse
  const qsIdle = solveQuySaiPose({ state: 'idle', vx: 0, animTime: 0.5, stateTimer: 0 }, 0.5);
  const qsDying = solveQuySaiPose({ state: 'dying', vx: 0, animTime: 1.0, stateTimer: 0.85 }, 1.0);
  assert.ok(qsDying.hip.y > qsIdle.hip.y + 6, 'Dying Quỷ Sai must collapse downward');
  assert.ok(qsDying.bladeSocket.y > qsIdle.bladeSocket.y + 6, 'Dying Quỷ Sai must drop blade onto floor');

  // Mạnh Bà kneeling collapse
  const mbIdle = solveManhBaPose({ state: 'idle', vx: 0, animTime: 0.5, stateTimer: 0 }, 0.5);
  const mbDying = solveManhBaPose({ state: 'dying', vx: 0, animTime: 1.0, stateTimer: 0.85 }, 1.0);
  assert.ok(mbDying.hip.y > mbIdle.hip.y + 5, 'Dying Mạnh Bà must collapse onto knees');
  assert.ok(mbDying.ladleSocket.y > mbIdle.ladleSocket.y + 5, 'Dying Mạnh Bà must drop ladle onto floor');

  // Huyết Mã demonic warhorse kneeling collapse
  const hmIdle = solveHuyetMaPose({ state: 'idle', vx: 0, animTime: 0.5, stateTimer: 0 }, 0.5);
  const hmDying = solveHuyetMaPose({ state: 'dying', vx: 0, animTime: 1.0, stateTimer: 0.85 }, 1.0);
  assert.ok(hmDying.chest.y > hmIdle.chest.y + 5, 'Dying Huyết Mã chest must collapse downward');
  assert.ok(hmDying.head.y > hmIdle.head.y + 6, 'Dying Huyết Mã head must sink toward ground');
});

test('Unified EQUIPMENT_VISUALS drives both Huyết Linh Đao rig grid and distinct Lam Sơn vs Trấn Nam armor specs', () => {
  const bladeSpec = getWeaponVisualSpec('huyet_linh_dao');
  const rigLv0 = compileWeaponRigPixels('huyet_linh_dao', 0);
  const rigLv2 = compileWeaponRigPixels('huyet_linh_dao', 2);

  assert.ok(rigLv0.pixels.length > 40);
  assert.equal(rigLv0.width, rigLv2.width);
  assert.equal(rigLv0.height, rigLv2.height);

  const hexSet0 = new Set(rigLv0.pixels.map((p) => p.hex));
  const hexSet2 = new Set(rigLv2.pixels.map((p) => p.hex));
  assert.ok(hexSet0.has(bladeSpec.palette.steelEdge), 'Rig +0 must include base steel edge color');
  assert.ok(hexSet0.has(bladeSpec.palette.tsubaBase), 'Rig +0 must include bronze tsuba color');
  assert.ok(hexSet0.has(bladeSpec.palette.tasselBase), 'Rig +0 must include crimson silk tassel');
  assert.ok(hexSet2.has(bladeSpec.palette.steelEdgeUpgraded), 'Rig +2 must brighten steel edge');
  assert.ok(hexSet2.has(bladeSpec.palette.bloodVeinUpgraded), 'Rig +2 must brighten pulsing blood vein');

  const lamSon = getArmorVisualSpec('chien_bao_lam_son');
  const tranNam = getArmorVisualSpec('giap_sat_tran_nam');
  assert.equal(EQUIPMENT_VISUALS.armors.chien_bao_lam_son, lamSon);
  assert.equal(EQUIPMENT_VISUALS.armors.giap_sat_tran_nam, tranNam);

  assert.equal(lamSon.silhouette, 'light_tunic');
  assert.equal(lamSon.bulkWidthBonus, 0);
  assert.equal(lamSon.hasBroadPauldrons, false);
  assert.equal(lamSon.hasIronGreaves, false);
  assert.equal(lamSon.hasTatteredHem, true);

  assert.equal(tranNam.silhouette, 'heavy_plate');
  assert.ok(tranNam.bulkWidthBonus > 0, 'Heavy iron armor must visibly bulk up torso silhouette');
  assert.equal(tranNam.hasBroadPauldrons, true);
  assert.equal(tranNam.hasIronGreaves, true);
  assert.equal(tranNam.hasChestCrest, true);
  assert.notEqual(lamSon.palette.bodyBase, tranNam.palette.bodyBase);

  // Act 2 Boss weapons share the unified EQUIPMENT_VISUALS pipeline
  for (const wid of ['muoi_dong_vong_tinh', 'huyet_nha_dao', 'song_phu_loi_nguc'] as const) {
    const spec = getWeaponVisualSpec(wid);
    assert.equal(EQUIPMENT_VISUALS.weapons[wid], spec);
    const rig = compileWeaponRigPixels(wid, 1);
    assert.ok(rig.pixels.length > 30, `Boss weapon ${wid} rig must compile pixel cells`);
  }
});




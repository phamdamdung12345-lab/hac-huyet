import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACT2_BLACKSMITH_X,
  ACT2_PLATFORMS,
  ACT2_SANCTUARY_START_X,
  ACT2_SHRINE_X,
  ARMOR_DEFINITIONS,
  BLACKSMITH_MAX_UPGRADE_LEVEL,
  BOSS_ASH_DEFINITIONS,
  BOSS_ASH_TRANSMUTATIONS,
  CAMERA_MAX_Y,
  CONSUMABLE_DEFINITIONS,
  createInitialAttributes,
  createInitialEnemies,
  CRYPT_HEIGHT,
  CRYPT_PLATFORMS,
  CRYPT_WIDTH,
  DAMAGE_TRAIL_HOLD_SEC,
  DOORWAYS,
  ENEMY_DEATH_COLLAPSE_SEC,
  ENEMY_DEATH_DURATION_SEC,
  getLanternsForMap,
  GOURD_BUFF_DURATION_SEC,
  GOURD_MANA_RESTORE_AMOUNT,
  GRAPPLE_LAUNCH_VY,
  GRAPPLE_RANGE_PX,
  GUN_PARRY_WINDOW_SEC,
  HEAVY_STAMINA_COST,
  HEAVY_WINDUP_SEC,
  HERB_DEFINITIONS,
  HIT_STUN_DURATION_SEC,
  INCENSE_OFFERING_SEC,
  INFERNO_FLOOR_Y,
  INITIAL_PLAYER_LEVEL,
  LAVA_ZONES,
  LIGHTNING_BLADE_DAMAGE,
  MAX_PLATFORM_GAP_X,
  MAX_PLATFORM_STEP_Y,
  MAX_UPGRADE_LEVEL,
  NAM_THIEN_PORTAL_X,
  NAM_THIEN_STATUE_POEM,
  OLD_MAN_DISGUISED_DIALOGUE,
  PERFECT_DODGE_HITSTOP_SEC,
  PERFECT_DODGE_WINDOW_SEC,
  PICKUP_DURATION_SEC,
  PLAYER_GRAVITY,
  PLAYER_JUMP_VELOCITY,
  PLAYER_LIGHTNING_CHARGE_SEC,
  PLAYER_MAX_JUMP_HEIGHT,
  POETRY_STATUE_X,
  QUEN_LANG_DURATION_SEC,
  RECIPE_DEFINITIONS,
  REGULAR_ENEMY_HERB_DROP_CHANCE,
  SKY_LIGHTNING_TELEGRAPH_SEC,
  SOMERSAULT_DURATION_SEC,
  SPELL_DEFINITIONS,
  SPIRIT_LANTERNS,
  STAGGER_DURATION_SEC,
  SUBSEQUENT_QUY_SAI_SHARD_DROP_CHANCE,
  UPGRADE_MATERIAL_DEFINITIONS,
  VIRTUAL_HEIGHT,
  WATCHTOWER_HEIGHT,
  WATCHTOWER_PLATFORMS,
  WATCHTOWER_WIDTH,
  SHRINE_LOCATIONS,
  WEAPON_DEFINITIONS,
  createInitialWorldItems,
} from './constants';
import {
  applyEnemyDamageTrail,
  applyGourdDrink,
  BASE_LIGHT_POSTURE_DAMAGE,
  BASE_LIGHT_SLASH_DAMAGE,
  brewGourdPotion,
  canUnlockBridgeGate,
  canUnlockIronGate,
  canUnlockNamThienGate,
  clampDt,
  computeVerticalCameraTarget,
  consumeBossSoulAsh,
  craftConsumableItem,
  cycleSelectedConsumable,
  distributeSoulOrbs,
  evaluateManhBaEstusPunish,
  findNearestGrappleLantern,
  forgeArmorUpgrade,
  forgeWeaponUpgrade,
  getBuaHoaNgucDamage,
  getCharacterStatSheet,
  getDuoBossSpeedMultiplier,
  getItemUpgradeLevel,
  getLevelUpCost,
  getManhBaSpeedMultiplier,
  getPlayerAttackDamage,
  getPostureRecoveryMultiplier,
  getScaledHudBarWidth,
  getStaminaRegenMultiplier,
  normalizeItemUpgrades,
  isActionLockedByQuenLang,
  isArmorOverencumbered,
  isConsumableRecipeUnlocked,
  isHerbInfusionUnlocked,
  isLethalLightningGrounding,
  isManhBaPhase2,
  resolveEnemyDrop,
  resolveFlintlockShot,
  resolveIncomingEnemyHit,
  resolveLavaFall,
  resolveLethalLightningContact,
  resolveSkyLightningStrike,
  resolvePlayerSlashOnEnemy,
  stepEnemyDamageTrail,
  stepTramLuan,
  syncSelectedConsumable,
  transmuteBossSoulAsh,
} from './rules';
import { InventoryState } from './types';

test('combat & ritual timings match specification', () => {
  assert.equal(STAGGER_DURATION_SEC, 2.8);
  assert.equal(PERFECT_DODGE_WINDOW_SEC, 0.18);
  assert.equal(PERFECT_DODGE_HITSTOP_SEC, 0.05);
  assert.equal(HIT_STUN_DURATION_SEC, 0.35);
  assert.equal(HEAVY_WINDUP_SEC, 0.65);
  assert.equal(HEAVY_STAMINA_COST, 35);
  assert.equal(INCENSE_OFFERING_SEC, 1.2);
});

test('clampDt caps delta time at 0.05s and guards invalid inputs', () => {
  assert.equal(clampDt(0.016), 0.016);
  assert.equal(clampDt(0.25), 0.05);
  assert.equal(clampDt(-1), 0);
  assert.equal(clampDt(Number.NaN), 0);
});

test('Perfect Dodge within 180ms deals 0 HP loss, relieves 35% Posture, and restores +15 Stamina', () => {
  const outcome = resolveIncomingEnemyHit({
    damage: 26,
    postureDamage: 28,
    isInvulnerable: true,
    isPerfectDodgeWindow: true,
    isGuarding: false,
    deflectTimer: 0,
    activeBuffs: [],
    currentPosture: 80,
    maxPosture: 100,
  });

  assert.equal(outcome.kind, 'perfect_dodge');
  assert.equal(outcome.hpLoss, 0);
  assert.equal(outcome.playerPostureGain, 0);
  assert.equal(outcome.playerPostureRelief, 35);
  assert.equal(outcome.staminaGain, 15);
  assert.equal(outcome.interruptsPlayer, false);
});

test('perfect deflect within 200ms deals heavy enemy posture damage with zero HP loss', () => {
  const outcome = resolveIncomingEnemyHit({
    damage: 28,
    postureDamage: 24,
    isInvulnerable: false,
    isPerfectDodgeWindow: false,
    isGuarding: true,
    deflectTimer: 0.12,
    activeBuffs: [],
    currentPosture: 10,
    maxPosture: 100,
  });

  assert.equal(outcome.kind, 'perfect_deflect');
  assert.equal(outcome.hpLoss, 0);
  assert.ok(outcome.enemyPostureDamage >= 35);
  assert.equal(outcome.interruptsPlayer, false);
});

test('mistimed guard (>200ms) absorbs HP but costs stamina and posture; Bùn Lạnh reduces posture gain by 35%', () => {
  const withoutBuff = resolveIncomingEnemyHit({
    damage: 28,
    postureDamage: 30,
    isInvulnerable: false,
    isPerfectDodgeWindow: false,
    isGuarding: true,
    deflectTimer: 0.35,
    activeBuffs: [],
    currentPosture: 0,
    maxPosture: 100,
  });

  const withMudBuff = resolveIncomingEnemyHit({
    damage: 28,
    postureDamage: 30,
    isInvulnerable: false,
    isPerfectDodgeWindow: false,
    isGuarding: true,
    deflectTimer: 0.35,
    activeBuffs: [{ herbId: 'bun_lanh', remaining: 10, duration: 15 }],
    currentPosture: 0,
    maxPosture: 100,
  });

  assert.equal(withoutBuff.kind, 'guard');
  assert.equal(withoutBuff.hpLoss, 0);
  assert.ok(withMudBuff.playerPostureGain < withoutBuff.playerPostureGain);
  assert.equal(withMudBuff.playerPostureGain, Math.round(30 * 0.9 * 0.65));
});

test('Cánh Hoa Bỉ Ngạn increases slash damage by 20% and Tro Tàn boosts stamina regen & poise against Hit Stun', () => {
  const base = getPlayerAttackDamage(3, []);
  const buffed = getPlayerAttackDamage(3, [{ herbId: 'bi_ngan', remaining: 12, duration: 15 }]);
  assert.equal(buffed, Math.round(base * 1.2));

  assert.equal(getStaminaRegenMultiplier([]), 1.0);
  assert.equal(
    getStaminaRegenMultiplier([{ herbId: 'tro_tan', remaining: 10, duration: 15 }]),
    1.5,
  );

  const hitWithoutPoise = resolveIncomingEnemyHit({
    damage: 20,
    postureDamage: 15,
    isInvulnerable: false,
    isGuarding: false,
    deflectTimer: 0,
    activeBuffs: [],
    currentPosture: 0,
    maxPosture: 100,
  });
  assert.equal(hitWithoutPoise.kind, 'hit');
  assert.equal(hitWithoutPoise.interruptsPlayer, true);

  const hitWithPoise = resolveIncomingEnemyHit({
    damage: 20,
    postureDamage: 15,
    isInvulnerable: false,
    isGuarding: false,
    deflectTimer: 0,
    activeBuffs: [{ herbId: 'tro_tan', remaining: 8, duration: 15 }],
    currentPosture: 0,
    maxPosture: 100,
  });
  assert.equal(hitWithPoise.kind, 'hit');
  assert.equal(hitWithPoise.interruptsPlayer, false);
});

test('Heavy Attack deals 250% HP and 200% Posture vs light slash, and punishes Staggered enemies', () => {
  const light = resolvePlayerSlashOnEnemy({
    comboStep: 1,
    activeBuffs: [],
    enemyGuarding: false,
    enemyStaggered: false,
    isHeavy: false,
  });
  const heavy = resolvePlayerSlashOnEnemy({
    comboStep: 1,
    activeBuffs: [],
    enemyGuarding: false,
    enemyStaggered: false,
    isHeavy: true,
  });
  const heavyOnStaggered = resolvePlayerSlashOnEnemy({
    comboStep: 1,
    activeBuffs: [],
    enemyGuarding: false,
    enemyStaggered: true,
    isHeavy: true,
  });
  const blockedLight = resolvePlayerSlashOnEnemy({
    comboStep: 1,
    activeBuffs: [],
    enemyGuarding: true,
    enemyStaggered: false,
    isHeavy: false,
  });
  const blockedHeavy = resolvePlayerSlashOnEnemy({
    comboStep: 1,
    activeBuffs: [],
    enemyGuarding: true,
    enemyStaggered: false,
    isHeavy: true,
  });

  assert.equal(light.hpDamage, BASE_LIGHT_SLASH_DAMAGE);
  assert.equal(light.postureDamage, BASE_LIGHT_POSTURE_DAMAGE);
  assert.equal(heavy.hpDamage, Math.round(BASE_LIGHT_SLASH_DAMAGE * 2.5));
  assert.equal(heavy.postureDamage, Math.round(BASE_LIGHT_POSTURE_DAMAGE * 2.0));
  assert.ok(heavyOnStaggered.hpDamage > heavy.hpDamage);
  assert.equal(heavyOnStaggered.postureDamage, 0);
  assert.equal(blockedLight.wasBlocked, true);
  assert.ok(blockedHeavy.postureDamage >= 20 && blockedHeavy.postureDamage > blockedLight.postureDamage * 3);
});

test('Trầm Luân builds in mud, triggers curse at 100, and decays out of mud', () => {
  const rising = stepTramLuan(50, 100, true, 0.5);
  assert.equal(rising.triggeredCurse, false);
  assert.ok(rising.value > 50);

  const cursed = stepTramLuan(95, 100, true, 0.5);
  assert.equal(cursed.triggeredCurse, true);
  assert.equal(cursed.value, 0);

  const decaying = stepTramLuan(40, 100, false, 1.0);
  assert.equal(decaying.triggeredCurse, false);
  assert.ok(decaying.value < 40);
});

test('Luyện Tửu enforces herb ownership, recipe unlock & max 2 steeped herbs; drinking applies heal + 30s buffs', () => {
  const inv: InventoryState = {
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    hasSungHoaMai: false,
    equippedRanged: null,
    hasBuaHoaNguc: false,
    equippedSpell: null,
    herbs: { bi_ngan: 2, bun_lanh: 1, tro_tan: 0, hoa_u_lan: 0, mat_dang: 0, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: [],
    consumables: { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 0, huyet_dan_cap_toc: 0, linh_tuc_dan: 0, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: ['bi_kip_ngam_ruou_am_ty'],
    honPhach: 120,
    thanThiet: 1,
    upgradeMaterials: { than_thiet: 1, khoi_than_thiet_lon: 0, manh_than_thiet_co: 0, than_thiet_nguyen_khoi: 0, than_hong_ngan_nam: 0 },
    weaponLevel: 0,
    armorLevel: 0,
    itemUpgrades: { huyet_linh_dao: 0, chien_bao_lam_son: 0 },
    ownedArmors: ['chien_bao_lam_son'],
    equippedArmor: 'chien_bao_lam_son',
    attributes: createInitialAttributes(),
  };

  const badBrew = brewGourdPotion(inv, ['bi_ngan', 'tro_tan']);
  assert.equal(badBrew.ok, false);

  const goodBrew = brewGourdPotion(inv, ['bi_ngan', 'bun_lanh']);
  assert.equal(goodBrew.ok, true);
  assert.deepEqual(goodBrew.nextSteeped, ['bi_ngan', 'bun_lanh']);

  const drunk = applyGourdDrink(40, 100, 3, goodBrew.nextSteeped);
  assert.equal(drunk.consumed, true);
  assert.equal(drunk.nextCharges, 2);
  assert.equal(drunk.nextHp, 88);
  assert.equal(drunk.newBuffs.length, 2);
  assert.equal(drunk.newBuffs[0].duration, GOURD_BUFF_DURATION_SEC);

  assert.equal(canUnlockIronGate(false), false);
  assert.equal(canUnlockIronGate(true), true);
});

test('Đúc Binh Khí & Đúc Giáp Trụ upgrade stats, consume materials, and mitigate damage & Trầm Luân', () => {
  const inv: InventoryState = {
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    hasSungHoaMai: false,
    equippedRanged: null,
    hasBuaHoaNguc: false,
    equippedSpell: null,
    herbs: { bi_ngan: 1, bun_lanh: 1, tro_tan: 1, hoa_u_lan: 0, mat_dang: 0, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: [],
    consumables: { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 0, huyet_dan_cap_toc: 0, linh_tuc_dan: 0, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: [],
    honPhach: 220,
    thanThiet: 2,
    upgradeMaterials: { than_thiet: 2, khoi_than_thiet_lon: 0, manh_than_thiet_co: 0, than_thiet_nguyen_khoi: 0, than_hong_ngan_nam: 0 },
    weaponLevel: 0,
    armorLevel: 0,
    itemUpgrades: { huyet_linh_dao: 0, chien_bao_lam_son: 0 },
    ownedArmors: ['chien_bao_lam_son'],
    equippedArmor: 'chien_bao_lam_son',
    attributes: createInitialAttributes(),
  };

  const wUp = forgeWeaponUpgrade(inv);
  assert.equal(wUp.ok, true);
  assert.equal(wUp.nextLevel, 1);
  assert.equal(wUp.nextHonPhach, 120);
  assert.equal(wUp.nextThanThiet, 1);

  const dmgBase = getPlayerAttackDamage(1, [], false, 0);
  const dmgPlus1 = getPlayerAttackDamage(1, [], false, 1);
  assert.ok(dmgPlus1 > dmgBase, 'Weapon +1 must deal higher HP damage than +0');

  const aUp = forgeArmorUpgrade({
    ...inv,
    honPhach: wUp.nextHonPhach,
    thanThiet: wUp.nextThanThiet,
    upgradeMaterials: wUp.nextUpgradeMaterials,
  });
  assert.equal(aUp.ok, true);
  assert.equal(aUp.nextLevel, 1);
  assert.equal(aUp.nextHonPhach, 30);

  const hitBase = resolveIncomingEnemyHit({
    damage: 26,
    postureDamage: 20,
    isInvulnerable: false,
    isGuarding: false,
    deflectTimer: 0,
    activeBuffs: [],
    currentPosture: 0,
    maxPosture: 100,
    armorLevel: 0,
  });
  const hitArmor2 = resolveIncomingEnemyHit({
    damage: 26,
    postureDamage: 20,
    isInvulnerable: false,
    isGuarding: false,
    deflectTimer: 0,
    activeBuffs: [],
    currentPosture: 0,
    maxPosture: 100,
    armorLevel: 2,
  });
  assert.ok(hitArmor2.hpLoss < hitBase.hpLoss, 'Upgraded armor must reduce incoming physical HP loss');

  const mudBase = stepTramLuan(0, 100, true, 1.0, 0);
  const mudArmor2 = stepTramLuan(0, 100, true, 1.0, 2);
  assert.ok(mudArmor2.value < mudBase.value, 'Upgraded armor must slow Trầm Luân mud buildup');
});

test('Pha Chế crafts pocket consumables from herbs + Hồn Phách when recipe is unlocked and rejects locked/missing stock', () => {
  const inv: InventoryState = {
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    hasSungHoaMai: false,
    equippedRanged: null,
    hasBuaHoaNguc: false,
    equippedSpell: null,
    herbs: { bi_ngan: 0, bun_lanh: 1, tro_tan: 1, hoa_u_lan: 0, mat_dang: 0, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: [],
    consumables: { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 0, huyet_dan_cap_toc: 0, linh_tuc_dan: 0, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: ['bi_kip_ho_than'],
    honPhach: 100,
    thanThiet: 0,
    upgradeMaterials: { than_thiet: 0, khoi_than_thiet_lon: 0, manh_than_thiet_co: 0, than_thiet_nguyen_khoi: 0, than_hong_ngan_nam: 0 },
    weaponLevel: 0,
    armorLevel: 0,
    itemUpgrades: { huyet_linh_dao: 0, chien_bao_lam_son: 0 },
    ownedArmors: ['chien_bao_lam_son'],
    equippedArmor: 'chien_bao_lam_son',
    attributes: createInitialAttributes(),
  };

  const lockedWithoutScroll = craftConsumableItem({ ...inv, unlockedRecipes: [] }, 'bot_tro_ho_than');
  assert.equal(lockedWithoutScroll.ok, false);

  const crafted = craftConsumableItem(inv, 'bot_tro_ho_than');
  assert.equal(crafted.ok, true);
  assert.equal(crafted.nextHerbs.tro_tan, 0);
  assert.equal(crafted.nextConsumables.bot_tro_ho_than, 1);
  assert.equal(crafted.nextHonPhach, 65);

  const missingHerb = craftConsumableItem(inv, 'huyet_dan_cap_toc');
  assert.equal(missingHerb.ok, false);
});

test('Zone 2: Unblockable Red Kanji bypasses Guard/Deflect but yields to 180ms Perfect Dodge', () => {
  const blockedAttempt = resolveIncomingEnemyHit({
    damage: 34,
    postureDamage: 32,
    isInvulnerable: false,
    isPerfectDodgeWindow: false,
    isGuarding: true,
    deflectTimer: 0.08,
    activeBuffs: [],
    currentPosture: 20,
    maxPosture: 100,
    unblockable: true,
  });
  assert.equal(blockedAttempt.kind, 'hit');
  assert.ok(blockedAttempt.hpLoss > 0);
  assert.equal(blockedAttempt.interruptsPlayer, true);

  const dodgedAttempt = resolveIncomingEnemyHit({
    damage: 34,
    postureDamage: 32,
    isInvulnerable: true,
    isPerfectDodgeWindow: true,
    isGuarding: false,
    deflectTimer: 0,
    activeBuffs: [],
    currentPosture: 75,
    maxPosture: 100,
    unblockable: true,
  });
  assert.equal(dodgedAttempt.kind, 'perfect_dodge');
  assert.equal(dodgedAttempt.hpLoss, 0);
  assert.equal(dodgedAttempt.playerPostureRelief, 35);
  assert.equal(dodgedAttempt.staminaGain, 15);
});

test('Zone 2: Quên Lãng locks Heavy & Dash, Mật Đắng cures debuffs +25% posture recovery, Grapple targets nearest Đèn Hồn', () => {
  assert.equal(isActionLockedByQuenLang(5.2, 'heavy'), true);
  assert.equal(isActionLockedByQuenLang(5.2, 'dash'), true);
  assert.equal(isActionLockedByQuenLang(0, 'heavy'), false);
  assert.equal(isActionLockedByQuenLang(0, 'dash'), false);

  const drinkResult = applyGourdDrink(50, 100, 3, ['mat_dang']);
  assert.equal(drinkResult.consumed, true);
  assert.equal(drinkResult.curesDebuffs, true);
  assert.equal(drinkResult.newBuffs.length, 1);
  assert.equal(drinkResult.newBuffs[0].duration, GOURD_BUFF_DURATION_SEC);
  assert.equal(getPostureRecoveryMultiplier(drinkResult.newBuffs), 1.25);
  assert.equal(getPostureRecoveryMultiplier([]), 1.0);

  const mainLanterns = getLanternsForMap('main');
  const firstLantern = mainLanterns[0];
  const found = findNearestGrappleLantern(firstLantern.x - 90, firstLantern.y + 40, 1, mainLanterns, GRAPPLE_RANGE_PX);
  assert.equal(found?.id, firstLantern.id);

  const tooFar = findNearestGrappleLantern(100, 200, 1, mainLanterns, GRAPPLE_RANGE_PX);
  assert.equal(tooFar, null);

  assert.equal(canUnlockBridgeGate(false), false);
  assert.equal(canUnlockBridgeGate(true), true);
});

test('Zone 2 Remake: Mạnh Bà Estus Punish AI triggers 75% chance & picks lunge (<=155px) or soup splash (>155px)', () => {
  assert.equal(QUEN_LANG_DURATION_SEC, 7.0);
  assert.equal(PICKUP_DURATION_SEC, 0.45);

  const midPunish = evaluateManhBaEstusPunish('chase', 120, 0.4);
  assert.equal(midPunish, 'gap_closer_lunge');

  const longPunish = evaluateManhBaEstusPunish('idle', 260, 0.74);
  assert.equal(longPunish, 'soup_splash');

  const noPunishRoll = evaluateManhBaEstusPunish('chase', 120, 0.82);
  assert.equal(noPunishRoll, null);

  const noPunishStaggered = evaluateManhBaEstusPunish('staggered', 120, 0.1);
  assert.equal(noPunishStaggered, null);
});

test('Zone 2 Remake: Mạnh Bà Phase 2 enrages under 50% HP with +20% attack speed', () => {
  assert.equal(isManhBaPhase2(260, 520), false);
  assert.equal(isManhBaPhase2(259, 520), true);
  assert.equal(getManhBaSpeedMultiplier(300, 520), 1.0);
  assert.equal(getManhBaSpeedMultiplier(200, 520), 1.2);
});

test('Zone 2 Remake: Physical Soul Orbs split into 3-8 orbs summing strictly to total Hồn Phách', () => {
  for (const total of [18, 45, 75, 160, 320]) {
    const orbs = distributeSoulOrbs(total);
    assert.ok(orbs.length >= 3 && orbs.length <= 8, `Expected 3..8 orbs, got ${orbs.length}`);
    const sum = orbs.reduce((a, b) => a + b, 0);
    assert.equal(sum, total, `Orb values must sum strictly to ${total}`);
    assert.ok(orbs.every((v) => v > 0), 'Every soul orb must carry positive Hồn Phách');
  }
});

test('Zone 2 Remake: Vertical camera locks at 0 in Zone 1 and pans vertically across Watchtower (1400x1100) & Crypt (2200x750) bounds', () => {
  assert.equal(computeVerticalCameraTarget('main', 1200, 120), 0);
  const watchtowerTopCam = computeVerticalCameraTarget('watchtower', 1100, 180);
  const watchtowerBottomCam = computeVerticalCameraTarget('watchtower', 150, 1020);
  assert.ok(watchtowerTopCam >= 0 && watchtowerTopCam < 120, `Unexpected watchtower top cameraY: ${watchtowerTopCam}`);
  assert.equal(watchtowerBottomCam, WATCHTOWER_HEIGHT - VIRTUAL_HEIGHT);
  const cryptCam = computeVerticalCameraTarget('crypt', 900, 600);
  assert.ok(cryptCam > 300 && cryptCam <= CRYPT_HEIGHT - VIRTUAL_HEIGHT, `Unexpected crypt cameraY: ${cryptCam}`);
});

test('Zone 2 Sub-Areas: Strict jump calibration (deltaY <= 65% maxJumpHeight, deltaX <= 140px) & exact enemy counts', () => {
  const expectedMaxJump = (PLAYER_JUMP_VELOCITY * PLAYER_JUMP_VELOCITY) / (2 * PLAYER_GRAVITY);
  assert.ok(Math.abs(PLAYER_MAX_JUMP_HEIGHT - expectedMaxJump) < 0.01);
  assert.ok(MAX_PLATFORM_STEP_Y <= expectedMaxJump * 0.65);
  assert.equal(WATCHTOWER_WIDTH, 1400);
  assert.equal(WATCHTOWER_HEIGHT, 1100);
  assert.equal(CRYPT_WIDTH, 2200);
  assert.equal(CRYPT_HEIGHT, 750);

  // Every ascending platform in Watchtower & Crypt must be reachable from a lower platform within deltaY <= MAX_PLATFORM_STEP_Y and horizontal gap <= MAX_PLATFORM_GAP_X
  const verifyReachable = (platforms: typeof WATCHTOWER_PLATFORMS, label: string) => {
    const sorted = [...platforms].sort((a, b) => b.y - a.y);
    const maxY = sorted[0].y;
    for (const plat of sorted) {
      if (plat.y === maxY) continue;
      const hasSteppingStone = sorted.some((lower) => {
        if (lower.y <= plat.y) return false;
        const dy = lower.y - plat.y;
        if (dy > MAX_PLATFORM_STEP_Y) return false;
        const gapX = Math.max(0, plat.x - (lower.x + lower.w), lower.x - (plat.x + plat.w));
        return gapX <= MAX_PLATFORM_GAP_X;
      });
      assert.ok(hasSteppingStone, `${label} platform at (${plat.x}, ${plat.y}) is unreachable without jump-calibration violation`);
    }
  };
  verifyReachable(WATCHTOWER_PLATFORMS, 'Watchtower');
  verifyReachable(CRYPT_PLATFORMS, 'Crypt');

  const allEnemies = createInitialEnemies();
  const z2Enemies = allEnemies.filter(
    (e) => e.mapId !== 'main' || (e.x >= 3600 && e.x < 8100),
  );
  const countByType = (t: string) => z2Enemies.filter((e) => e.type === t).length;
  assert.equal(countByType('quy_sai'), 3);
  assert.equal(countByType('cung_thu'), 6);
  assert.equal(countByType('vong_hon'), 5);
  assert.equal(countByType('manh_ba'), 1);

  assert.ok(DOORWAYS.some((d) => d.mapId === 'main' && d.targetMapId === 'watchtower'));
  assert.ok(DOORWAYS.some((d) => d.mapId === 'watchtower' && d.targetMapId === 'main'));
  assert.ok(DOORWAYS.some((d) => d.mapId === 'main' && d.targetMapId === 'crypt'));
  assert.ok(DOORWAYS.some((d) => d.mapId === 'crypt' && d.targetMapId === 'main'));
});

test('Zone 3: Over-encumbrance Fat-Roll, Nam Thiên Gate key, Duo Boss speed, Ghost/Bell/Lever lanterns & deep chasm camera', () => {
  // Fat-roll rule: Giáp Sắt Trấn Nam requires Endurance >= 14
  assert.equal(isArmorOverencumbered('chien_bao_lam_son', 10), false);
  assert.equal(isArmorOverencumbered('giap_sat_tran_nam', 10), true);
  assert.equal(isArmorOverencumbered('giap_sat_tran_nam', 13), true);
  assert.equal(isArmorOverencumbered('giap_sat_tran_nam', 14), false);

  // Gate & Duo Boss Phase 2 speed
  assert.equal(canUnlockNamThienGate(false), false);
  assert.equal(canUnlockNamThienGate(true), true);
  assert.equal(getDuoBossSpeedMultiplier(false), 1.0);
  assert.equal(getDuoBossSpeedMultiplier(true), 1.25);

  // Disabled Spirit Lanterns (phased-out Ghost Lantern or unactivated Lever Lantern) must be skipped
  const z3Lanterns = SPIRIT_LANTERNS.filter((l) => l.x >= 8200);
  const ghostLantern = z3Lanterns.find((l) => l.kind === 'ghost');
  const bellLantern = z3Lanterns.find((l) => l.kind === 'bell');
  const leverLanterns = z3Lanterns.filter((l) => l.requiresLever);
  assert.ok(ghostLantern, 'Zone 3 must include Ghost Spirit Lanterns');
  assert.ok(bellLantern, 'Zone 3 must include Giant Swaying Bronze Bell grapple anchors');
  assert.ok(leverLanterns.length >= 3, 'Pit 2 lever must activate at least 3 Spirit Lanterns');

  const disabled = new Set<string>([ghostLantern!.id]);
  const skipped = findNearestGrappleLantern(
    ghostLantern!.x - 60,
    ghostLantern!.y + 30,
    1,
    [ghostLantern!],
    GRAPPLE_RANGE_PX,
    disabled,
  );
  assert.equal(skipped, null);

  // Zone 3 vertical camera supports both deep Abyssal Pits (Y > 1000) and elevated Nam Thiên Môn (Y < 0)
  const pitCamY = computeVerticalCameraTarget('main', 9100, 1280);
  assert.ok(pitCamY > 600, `Expected deep chasm cameraY > 600, got ${pitCamY}`);
  const gateCamY = computeVerticalCameraTarget('main', 11500, -280);
  assert.ok(gateCamY < -200, `Expected elevated Nam Thiên Môn cameraY < -200, got ${gateCamY}`);

  // Zone 3 enemy roster includes Quỷ Sai Hắc Ám and Duo Boss Ngưu Đầu & Mã Diện
  const allEnemies = createInitialEnemies();
  const z3Enemies = allEnemies.filter((e) => e.mapId === 'main' && e.x >= 8200);
  assert.ok(z3Enemies.some((e) => e.type === 'quy_sai_hac_am'));
  assert.ok(z3Enemies.some((e) => e.type === 'nguu_dau' && e.isBoss));
  assert.ok(z3Enemies.some((e) => e.type === 'ma_dien' && e.isBoss));
});

test('Movement & Grapple Polish: +22% jump velocity, 340px grapple targeting highest/forwardmost lantern, and clean lantern spacing', () => {
  assert.equal(PLAYER_JUMP_VELOCITY, 339);
  assert.equal(SOMERSAULT_DURATION_SEC, 0.32);
  assert.equal(GRAPPLE_RANGE_PX, 340);
  assert.equal(GRAPPLE_LAUNCH_VY, -520);

  // Auto-target prioritizes higher & forwardmost lantern within 340px over lower/behind lanterns
  const mockLanterns = [
    { id: 'behind', x: 90, y: 120, label: 'Sau lưng', mapId: 'main' as const, kind: 'red' as const },
    { id: 'below', x: 240, y: 360, label: 'Bên dưới', mapId: 'main' as const, kind: 'red' as const },
    { id: 'low_front', x: 310, y: 170, label: 'Thấp phía trước', mapId: 'main' as const, kind: 'red' as const },
    { id: 'high_front', x: 370, y: 20, label: 'Cao phía trước', mapId: 'main' as const, kind: 'red' as const },
  ];
  const chosenRight = findNearestGrappleLantern(200, 210, 1, mockLanterns, GRAPPLE_RANGE_PX);
  assert.equal(chosenRight?.id, 'high_front');

  const chosenLeft = findNearestGrappleLantern(200, 210, -1, mockLanterns, GRAPPLE_RANGE_PX);
  assert.equal(chosenLeft?.id, 'behind');

  // Verify zero cluttered/overlapping main-world Spirit Lanterns (every pair >= 170px apart)
  const mainLanterns = getLanternsForMap('main');
  for (let i = 0; i < mainLanterns.length; i++) {
    for (let j = i + 1; j < mainLanterns.length; j++) {
      const dist = Math.hypot(
        mainLanterns[i].x - mainLanterns[j].x,
        mainLanterns[i].y - mainLanterns[j].y,
      );
      assert.ok(
        dist >= 170,
        `Lanterns ${mainLanterns[i].id} and ${mainLanterns[j].id} are too close (${dist.toFixed(1)}px)`,
      );
    }
  }
});

test('Súng Hỏa Mai 100ms Gun Parry triggers instant 100% posture stagger while off-window shots deal 15 DMG', () => {
  assert.equal(GUN_PARRY_WINDOW_SEC, 0.1);

  const parried = resolveFlintlockShot({
    enemyState: 'windup',
    enemyStateTimer: 0.08,
    enemyMaxPosture: 190,
  });
  assert.equal(parried.isGunParry, true);
  assert.equal(parried.instantStagger, true);
  assert.equal(parried.hpDamage, 15);
  assert.equal(parried.postureDamage, 190);

  const tooEarly = resolveFlintlockShot({
    enemyState: 'windup',
    enemyStateTimer: 0.35,
    enemyMaxPosture: 190,
  });
  assert.equal(tooEarly.isGunParry, false);
  assert.equal(tooEarly.instantStagger, false);
  assert.equal(tooEarly.hpDamage, 15);

  const idleShot = resolveFlintlockShot({
    enemyState: 'idle',
    enemyStateTimer: 0.04,
    enemyMaxPosture: 120,
  });
  assert.equal(idleShot.isGunParry, false);
  assert.equal(idleShot.hpDamage, 15);
});

test('Bùa Hỏa Ngục scales with Trí Tuệ (INT) & Lethal Weapon Lightning requires airborne slash reversal', () => {
  const baseAttr = createInitialAttributes();
  const highIntAttr = { ...baseAttr, intelligence: baseAttr.intelligence + 8 };
  const baseSpellDmg = getBuaHoaNgucDamage(baseAttr);
  const highSpellDmg = getBuaHoaNgucDamage(highIntAttr);
  assert.equal(baseSpellDmg, 38);
  assert.ok(highSpellDmg > baseSpellDmg, `Expected INT-scaled spell damage (${highSpellDmg}) > base (${baseSpellDmg})`);

  const groundedHit = resolveLethalLightningContact({
    playerOnGround: true,
    playerAttackingMidAir: false,
  });
  assert.equal(groundedHit.kind, 'instant_death');

  const airborneNoAttack = resolveLethalLightningContact({
    playerOnGround: false,
    playerAttackingMidAir: false,
  });
  assert.equal(airborneNoAttack.kind, 'instant_death');

  const reversed = resolveLethalLightningContact({
    playerOnGround: false,
    playerAttackingMidAir: true,
  });
  assert.equal(reversed.kind, 'reversal');
  assert.equal(reversed.bossReflectDamage, 260);
  assert.equal(reversed.instantBossStagger, true);
});

test('Deep Abyssal Fire Biome: River of Fire lava zones, deep camera bounds, and Mini-Boss Huyết Mã roster', () => {
  assert.ok(CAMERA_MAX_Y >= 2500, `Expected CAMERA_MAX_Y >= 2500, got ${CAMERA_MAX_Y}`);
  assert.ok(LAVA_ZONES.length >= 4, `Expected at least 4 lava zones, got ${LAVA_ZONES.length}`);

  const infernoCamY = computeVerticalCameraTarget('main', 10500, INFERNO_FLOOR_Y - 20);
  assert.ok(infernoCamY > 1600, `Expected deep Inferno cameraY > 1600, got ${infernoCamY}`);

  const enemies = createInitialEnemies();
  const huyetMa = enemies.find((e) => e.id === 'boss_huyet_ma');
  assert.ok(huyetMa, 'Expected Mini-Boss Huyết Mã in initial enemy roster');
  assert.equal(huyetMa!.type, 'huyet_ma');
  assert.equal(huyetMa!.maxHp, 920);
  assert.equal(huyetMa!.maxPosture, 190);
  assert.equal(huyetMa!.isBoss, true);
  assert.equal(huyetMa!.y, INFERNO_FLOOR_Y - 38);
});

test('Sky-Summoned Lightning Reversal (Lôi Phạt Thiên Giáng) & Enemy Death timing constants', () => {
  assert.equal(SKY_LIGHTNING_TELEGRAPH_SEC, 0.85);
  assert.equal(LIGHTNING_BLADE_DAMAGE, 260);
  assert.equal(PLAYER_LIGHTNING_CHARGE_SEC, 0.95);
  assert.equal(ENEMY_DEATH_DURATION_SEC, 1.4);
  assert.equal(ENEMY_DEATH_COLLAPSE_SEC, 0.5);

  assert.equal(resolveSkyLightningStrike({ playerOnGround: true }).kind, 'instant_death');
  assert.equal(resolveSkyLightningStrike({ playerOnGround: false }).kind, 'absorb');
  assert.equal(isLethalLightningGrounding(1.2, true), true);
  assert.equal(isLethalLightningGrounding(1.2, false), false);
  assert.equal(isLethalLightningGrounding(0, true), false);
});

test('Mysterious Old Man NPC omits all Diêm Vương references & Nam Thiên Môn sits at X: 12550', () => {
  const fullText = `${OLD_MAN_DISGUISED_DIALOGUE.speaker} ${OLD_MAN_DISGUISED_DIALOGUE.lines.join(' ')}`;
  assert.equal(fullText.includes('Diêm'), false, 'Ông Lão Quét Lá must never mention Diêm Vương / Diêm La Vương');
  assert.equal(NAM_THIEN_PORTAL_X, 12550);
});

test('Persistent Auto-Save (huyet_le_nam_thien_save_v1) roundtrip, storage helpers & Act 1 Reset retention', async () => {
  const saveMod = await import('./saveSystem');
  assert.equal(saveMod.SAVE_STORAGE_KEY, 'huyet_le_nam_thien_save_v1');

  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
  };

  const sampleSave = {
    version: 1 as const,
    savedAt: 1700000000000,
    attributes: {
      level: 12,
      vigor: 14,
      endurance: 15,
      strength: 12,
      dexterity: 11,
      intelligence: 13,
    },
    honPhach: 740,
    thanThiet: 5,
    upgradeMaterials: {
      than_thiet: 5,
      khoi_than_thiet_lon: 2,
      manh_than_thiet_co: 1,
      than_thiet_nguyen_khoi: 0,
      than_hong_ngan_nam: 0,
    },
    weaponLevel: 2,
    armorLevel: 2,
    itemUpgrades: { huyet_linh_dao: 2, chien_bao_lam_son: 1, giap_sat_tran_nam: 2 },
    ownedArmors: ['chien_bao_lam_son' as const, 'giap_sat_tran_nam' as const],
    equippedArmor: 'giap_sat_tran_nam' as const,
    hasSungHoaMai: true,
    equippedRanged: 'sung_hoa_mai' as const,
    hasBuaHoaNguc: true,
    equippedSpell: 'bua_hoa_nguc' as const,
    herbs: { bi_ngan: 3, bun_lanh: 2, tro_tan: 4, hoa_u_lan: 2, mat_dang: 1, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: ['bi_ngan' as const, 'mat_dang' as const],
    consumables: { dan_hoan_hoi_khi: 2, bot_tro_ho_than: 1, huyet_dan_cap_toc: 3, linh_tuc_dan: 1, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: ['bi_kip_ho_than' as const, 'bi_kip_huyet_dan' as const],
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: true,
    hasChiaKhoaNamThienMon: true,
    hasAnTinNamThienMon: true,
    hasVongCuongHuyetMa: true,
    unlockedShrines: ['dai_phan_xet' as const, 'bo_song_vong_xuyen' as const, 'chan_cong_troi' as const],
    activeShrineId: 'chan_cong_troi' as const,
    shrineLit: true,
    shrine2Lit: true,
    shrine3Lit: true,
    gateUnlocked: true,
    upperBridgeGateUnlocked: true,
    watchtowerLeverPulled: true,
    bridgeGateUnlocked: true,
    namThienGateUnlocked: true,
    pit2LeverPulled: true,
    chestOpened: true,
    collectedItemIds: ['item_lenh_bai', 'item_chest_giap_sat'],
    manhBaDefeated: true,
    huyetMaDefeated: true,
    duoBossDefeated: true,
    knightQuestState: 'completed' as const,
    oldManMet: true,
    firstQuySaiShardDropped: true,
  };

  assert.equal(saveMod.writeSaveData(sampleSave, mockStorage), true);
  const loaded = saveMod.loadSaveData(mockStorage);
  assert.ok(loaded);
  assert.equal(loaded!.attributes.level, 12);
  assert.equal(loaded!.honPhach, 740);
  assert.equal(loaded!.hasSungHoaMai, true);
  assert.equal(loaded!.hasBuaHoaNguc, true);
  assert.equal(loaded!.duoBossDefeated, true);

  const summary = saveMod.getSaveSummary(loaded);
  assert.deepEqual(summary, {
    exists: true,
    level: 12,
    activeShrineId: 'chan_cong_troi',
    savedAt: 1700000000000,
  });

  // Act 1 Reset: resets bosses/gates/quests/items/keys/shrines while preserving RPG stats, currency, upgrades, gear, herbs, gun & spell
  const act1Reset = saveMod.buildAct1ResetSaveData(loaded!);
  assert.equal(act1Reset.activeShrineId, 'dai_phan_xet');
  assert.deepEqual(act1Reset.unlockedShrines, ['dai_phan_xet']);
  assert.equal(act1Reset.gateUnlocked, false);
  assert.equal(act1Reset.bridgeGateUnlocked, false);
  assert.equal(act1Reset.namThienGateUnlocked, false);
  assert.equal(act1Reset.manhBaDefeated, false);
  assert.equal(act1Reset.huyetMaDefeated, false);
  assert.equal(act1Reset.duoBossDefeated, false);
  assert.equal(act1Reset.knightQuestState, 'not_started');
  assert.equal(act1Reset.oldManMet, false);
  assert.deepEqual(act1Reset.collectedItemIds, []);
  assert.equal(act1Reset.hasLenhBai, false);
  assert.equal(act1Reset.hasChiaKhoaCauNaiHa, false);
  assert.equal(act1Reset.hasChiaKhoaNamThienMon, false);
  assert.equal(act1Reset.hasAnTinNamThienMon, false);
  assert.equal(act1Reset.hasVongCuongHuyetMa, false);

  // Retained RPG progression:
  assert.equal(act1Reset.attributes.level, 12);
  assert.equal(act1Reset.attributes.endurance, 15);
  assert.equal(act1Reset.honPhach, 740);
  assert.equal(act1Reset.thanThiet, 5);
  assert.equal(act1Reset.weaponLevel, 2);
  assert.equal(act1Reset.armorLevel, 2);
  assert.equal(act1Reset.itemUpgrades?.chien_bao_lam_son, 1);
  assert.equal(act1Reset.itemUpgrades?.giap_sat_tran_nam, 2);
  assert.equal(act1Reset.equippedArmor, 'giap_sat_tran_nam');
  assert.deepEqual(act1Reset.ownedArmors, ['chien_bao_lam_son', 'giap_sat_tran_nam']);
  assert.equal(act1Reset.herbs.bi_ngan, 3);
  assert.equal(act1Reset.consumables.huyet_dan_cap_toc, 3);
  assert.equal(act1Reset.hasSungHoaMai, true);
  assert.equal(act1Reset.hasBuaHoaNguc, true);

  // Hard reset clears storage completely
  saveMod.clearSaveData(mockStorage);
  assert.equal(saveMod.loadSaveData(mockStorage), null);
  assert.equal(saveMod.getSaveSummary(saveMod.loadSaveData(mockStorage)), null);

  // Tutorial seen-card persistence in huyet_le_nam_thien_tutorials_v1
  assert.equal(saveMod.TUTORIAL_STORAGE_KEY, 'huyet_le_nam_thien_tutorials_v1');
  assert.equal(saveMod.loadSeenTutorials(mockStorage).size, 0);
  saveMod.markTutorialSeen('movement', mockStorage);
  saveMod.markTutorialSeen('flintlock', mockStorage);
  const seen = saveMod.loadSeenTutorials(mockStorage);
  assert.equal(seen.has('movement'), true);
  assert.equal(seen.has('flintlock'), true);
  assert.equal(seen.has('spell'), false);
  saveMod.clearSeenTutorials(mockStorage);
  assert.equal(saveMod.loadSeenTutorials(mockStorage).size, 0);
});

test('Zone 3 Lava Safe Respawn, Bỏng Hắc Hỏa debuff, Inferno Lantern >=190px clearance, Character Stat Sheet, Pure Lore & Hán Việt Statue', () => {
  // 1. Lava fall deals 25% Max HP, inflicts 5.0s Bỏng Hắc Hỏa (-40% Stamina regen), 1.0s invuln
  const lavaHit = resolveLavaFall(120);
  assert.equal(lavaHit.damage, 30);
  assert.equal(lavaHit.burnDuration, 5.0);
  assert.equal(lavaHit.invulnDuration, 1.0);
  assert.equal(getStaminaRegenMultiplier([], 3.5), 0.6);
  assert.ok(Math.abs(getStaminaRegenMultiplier([{ herbId: 'tro_tan', remaining: 8, duration: 15 }], 3.5) - 0.9) < 0.001);

  // 2. All Inferno lanterns situated above any LAVA_ZONES tier have >= 190px clearance above lava surface
  const infernoLanterns = SPIRIT_LANTERNS.filter((l) => l.id.startsWith('inferno_lantern_'));
  assert.ok(infernoLanterns.length >= 6);
  for (const lantern of infernoLanterns) {
    for (const lz of LAVA_ZONES) {
      // Only check lanterns in the airspace above or at this lava pool (not lower caverns beneath its solid obsidian riverbed)
      if (lantern.x >= lz.x && lantern.x <= lz.x + lz.w && lantern.y <= lz.y + 40) {
        const clearance = lz.y - lantern.y;
        assert.ok(
          clearance >= 190,
          `Lantern ${lantern.id} clearance above lava ${lz.id} is ${clearance}px (< 190px)`,
        );
      }
    }
  }

  // 3. Character Stat Sheet reflects attribute upgrades cleanly
  const baseAttr = createInitialAttributes();
  const baseSheet = getCharacterStatSheet(baseAttr, 0);
  const strUpSheet = getCharacterStatSheet({ ...baseAttr, strength: baseAttr.strength + 1 }, 0);
  const intUpSheet = getCharacterStatSheet({ ...baseAttr, intelligence: baseAttr.intelligence + 1 }, 0);
  assert.ok(strUpSheet.physicalAttack > baseSheet.physicalAttack);
  assert.ok(strUpSheet.postureBreak > baseSheet.postureBreak);
  assert.ok(intUpSheet.maxMana > baseSheet.maxMana);
  assert.ok(intUpSheet.spellAttack > baseSheet.spellAttack);

  // 4. Pure Soulslike Item Lore: ZERO digits in herb, consumable, or armor lore/descriptions
  for (const herb of Object.values(HERB_DEFINITIONS)) {
    assert.equal(/\d/.test(herb.shortEffect), false, `Herb shortEffect contains digit: ${herb.shortEffect}`);
    assert.equal(/\d/.test(herb.description), false, `Herb description contains digit: ${herb.description}`);
  }
  for (const cons of Object.values(CONSUMABLE_DEFINITIONS)) {
    assert.equal(/\d/.test(cons.shortEffect), false, `Consumable shortEffect contains digit: ${cons.shortEffect}`);
    assert.equal(/\d/.test(cons.description), false, `Consumable description contains digit: ${cons.description}`);
  }
  for (const armor of Object.values(ARMOR_DEFINITIONS)) {
    assert.equal(/\d/.test(armor.lore), false, `Armor lore contains digit: ${armor.lore}`);
  }

  // 5. Ancient Poetry Statue at X: 11320 has exact 4-line Hán Việt poem
  assert.equal(POETRY_STATUE_X, 11320);
  assert.equal(NAM_THIEN_STATUE_POEM.length, 4);
  assert.equal(NAM_THIEN_STATUE_POEM[0], 'Cửu thiên huyền lôi giáng, bất động tức hóa trần.');
  assert.equal(NAM_THIEN_STATUE_POEM[3], 'Nhược xúc hoàng tuyền thổ, hồn tán nhập u minh.');
});

test('Progression, Quick-Slot Cycling [2]/[1], +10 Tiered Upgrades, Hoa U Lan & Drop Rates', () => {
  // 1. Level 1 start & dynamic HUD bar width scaling
  const initAttr = createInitialAttributes();
  assert.equal(INITIAL_PLAYER_LEVEL, 1);
  assert.equal(initAttr.level, 1);
  assert.equal(getLevelUpCost(1), 50);
  assert.equal(getLevelUpCost(2), 70);
  assert.equal(getScaledHudBarWidth(100, 100, 180, 320), 180);
  assert.ok(getScaledHudBarWidth(200, 100, 180, 320) > 180);
  assert.equal(getScaledHudBarWidth(1000, 100, 180, 320), 320);

  // 2. Dark Souls Quick-Item cycling [2] & auto-sync [1]
  const bag = { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 2, huyet_dan_cap_toc: 1, linh_tuc_dan: 3, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 };
  const first = syncSelectedConsumable(null, bag);
  assert.equal(first, 'bot_tro_ho_than');
  const second = cycleSelectedConsumable(first, bag);
  assert.equal(second, 'huyet_dan_cap_toc');
  const third = cycleSelectedConsumable(second, bag);
  assert.equal(third, 'linh_tuc_dan');
  const wrapped = cycleSelectedConsumable(third, bag);
  assert.equal(wrapped, 'bot_tro_ho_than');
  assert.equal(syncSelectedConsumable('huyet_dan_cap_toc', { ...bag, huyet_dan_cap_toc: 0 }), 'bot_tro_ho_than');
  assert.equal(
    syncSelectedConsumable('bot_tro_ho_than', {
      dan_hoan_hoi_khi: 0,
      bot_tro_ho_than: 0,
      huyet_dan_cap_toc: 0,
      linh_tuc_dan: 0,
      dan_giai_doc_hac_thuy: 0,
      linh_dan_cuong_can: 0,
      tu_linh_dan: 0,
      huyet_khi_tan: 0,
      thanh_tam_dan: 0,
      ho_mach_dan: 0,
      thanh_hon_tan: 0,
    }),
    null,
  );

  // 3. Tiered +1 to +10 upgrades across all 4 materials
  assert.equal(MAX_UPGRADE_LEVEL, 10);
  let inv: InventoryState = {
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    hasSungHoaMai: false,
    equippedRanged: null,
    hasBuaHoaNguc: false,
    equippedSpell: null,
    herbs: { bi_ngan: 1, bun_lanh: 1, tro_tan: 1, hoa_u_lan: 2, mat_dang: 1, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: [],
    consumables: { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 0, huyet_dan_cap_toc: 0, linh_tuc_dan: 0, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: ['bi_kip_ho_than', 'bi_kip_huyet_dan', 'bi_kip_ngam_ruou_am_ty'],
    honPhach: 50000,
    thanThiet: 10,
    upgradeMaterials: {
      than_thiet: 10,
      khoi_than_thiet_lon: 10,
      manh_than_thiet_co: 10,
      than_thiet_nguyen_khoi: 2,
      than_hong_ngan_nam: 0,
    },
    weaponLevel: 0,
    armorLevel: 0,
    itemUpgrades: { huyet_linh_dao: 0, chien_bao_lam_son: 0 },
    ownedArmors: ['chien_bao_lam_son'],
    equippedArmor: 'chien_bao_lam_son',
    attributes: createInitialAttributes(),
  };
  for (let lv = 1; lv <= 10; lv++) {
    const res = forgeWeaponUpgrade(inv);
    assert.equal(res.ok, true, `Weapon upgrade to +${lv} failed: ${res.reason}`);
    assert.equal(res.nextLevel, lv);
    inv = {
      ...inv,
      weaponLevel: res.nextLevel,
      itemUpgrades: res.nextItemUpgrades,
      honPhach: res.nextHonPhach,
      thanThiet: res.nextThanThiet,
      upgradeMaterials: res.nextUpgradeMaterials,
    };
  }
  assert.equal(inv.weaponLevel, 10);
  assert.equal(inv.itemUpgrades.huyet_linh_dao, 10);
  assert.equal(inv.upgradeMaterials.than_thiet_nguyen_khoi, 1);
  assert.equal(forgeWeaponUpgrade(inv).ok, false);

  // 4. Recipe-locked visibility checks
  assert.equal(isConsumableRecipeUnlocked('dan_hoan_hoi_khi', []), true);
  assert.equal(isConsumableRecipeUnlocked('bot_tro_ho_than', []), false);
  assert.equal(isConsumableRecipeUnlocked('bot_tro_ho_than', ['bi_kip_ho_than']), true);
  assert.equal(isHerbInfusionUnlocked('tro_tan', []), true);
  assert.equal(isHerbInfusionUnlocked('hoa_u_lan', []), false);
  assert.equal(isHerbInfusionUnlocked('hoa_u_lan', ['bi_kip_ngam_ruou_am_ty']), true);

  // 5. Hoa U Lan world spawns & Gourd Infusion +42 Mana + 30s duration
  const worldHoaULan = createInitialWorldItems().filter((i) => i.herbId === 'hoa_u_lan');
  assert.ok(worldHoaULan.length >= 4, 'Expected Hoa U Lan flowers spawned across zones');
  const manaDrink = applyGourdDrink(60, 100, 3, ['hoa_u_lan'], 10, 80);
  assert.equal(manaDrink.consumed, true);
  assert.equal(manaDrink.manaRestored, GOURD_MANA_RESTORE_AMOUNT);
  assert.equal(manaDrink.nextMana, 52);
  assert.equal(manaDrink.newBuffs[0].duration, 30);

  // 6. Rebalanced enemy drop rates: 100% first Quỷ Sai Gác Cổng, 5% subsequent Quỷ Sai, 22% regular herbs
  assert.equal(REGULAR_ENEMY_HERB_DROP_CHANCE, 0.22);
  assert.equal(SUBSEQUENT_QUY_SAI_SHARD_DROP_CHANCE, 0.05);
  const firstQuySai = resolveEnemyDrop({
    enemyId: 'quy_sai_gac_cong',
    enemyType: 'quy_sai',
    isElite: true,
    firstQuySaiShardDropped: false,
    rngHerb: 0.99,
    rngShard: 0.99,
  });
  assert.equal(firstQuySai.materialDrop, 'than_thiet');
  assert.equal(firstQuySai.markFirstQuySaiDropped, true);

  const secondQuySaiMiss = resolveEnemyDrop({
    enemyId: 'quy_sai_gac_cong',
    enemyType: 'quy_sai',
    isElite: true,
    firstQuySaiShardDropped: true,
    rngHerb: 0.99,
    rngShard: 0.06,
  });
  assert.equal(secondQuySaiMiss.materialDrop, null);

  const secondQuySaiHit = resolveEnemyDrop({
    enemyId: 'quy_sai_2',
    enemyType: 'quy_sai',
    isElite: true,
    firstQuySaiShardDropped: true,
    rngHerb: 0.99,
    rngShard: 0.04,
  });
  assert.equal(secondQuySaiHit.materialDrop, 'than_thiet');

  const regHerbHit = resolveEnemyDrop({
    enemyId: 'vong_hon_1',
    enemyType: 'vong_hon',
    isElite: false,
    firstQuySaiShardDropped: false,
    rngHerb: 0.21,
    rngShard: 0.01,
  });
  assert.ok(regHerbHit.herbDrop !== null);
  assert.equal(regHerbHit.materialDrop, null);

  const regHerbMiss = resolveEnemyDrop({
    enemyId: 'vong_hon_1',
    enemyType: 'vong_hon',
    isElite: false,
    firstQuySaiShardDropped: false,
    rngHerb: 0.23,
    rngShard: 0.01,
  });
  assert.equal(regHerbMiss.herbDrop, null);

  // 7. Pure Soulslike Lore: zero digits in recipe & upgrade material descriptions
  for (const r of Object.values(RECIPE_DEFINITIONS)) {
    assert.equal(/\d/.test(r.shortEffect), false, `Recipe shortEffect has digit: ${r.shortEffect}`);
    assert.equal(/\d/.test(r.description), false, `Recipe description has digit: ${r.description}`);
  }
  for (const m of Object.values(UPGRADE_MATERIAL_DEFINITIONS)) {
    assert.equal(/\d/.test(m.description), false, `Material description has digit: ${m.description}`);
  }
});

test('Act 1 Material Cap, Boss Soul Ash Consumption/Transmutation, Yellow Damage Trail & Zero-Digit Lore', async () => {
  // 1. Act 1 enemy drops strictly yield Mảnh Vỡ Thần Thiết (capping Act 1 upgrades naturally at +3)
  const darkGuardDrop = resolveEnemyDrop({
    enemyId: 'quy_sai_hac_am_1',
    enemyType: 'quy_sai_hac_am',
    isElite: true,
    firstQuySaiShardDropped: true,
    rngHerb: 0.99,
    rngShard: 0.01,
  });
  assert.equal(darkGuardDrop.materialDrop, 'than_thiet');

  // Save system defaults starting upgrade materials to 0 when omitted
  const saveMod = await import('./saveSystem');
  const parsedEmpty = saveMod.parseSaveData(
    JSON.stringify({ version: 1, savedAt: 1, attributes: createInitialAttributes() }),
  );
  assert.ok(parsedEmpty);
  assert.equal(parsedEmpty!.thanThiet, 0);
  assert.equal(parsedEmpty!.upgradeMaterials?.than_thiet, 0);
  assert.equal(parsedEmpty!.upgradeMaterials?.khoi_than_thiet_lon, 0);
  assert.equal(parsedEmpty!.upgradeMaterials?.manh_than_thiet_co, 0);
  assert.equal(parsedEmpty!.upgradeMaterials?.than_thiet_nguyen_khoi, 0);

  // 2. Boss Soul Ash consumption (+400 / +1000 Hồn Phách) & Save Data Migration Cleanup
  const baseInv: InventoryState = {
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    hasSungHoaMai: false,
    equippedRanged: null,
    hasBuaHoaNguc: false,
    equippedSpell: null,
    ownedSpells: [],
    bossAshes: { tan_tro_manh_ba: 2, tan_tro_huyet_ma: 1, tan_tro_nguu_ma: 2, tan_tro_thuy_tinh: 0, tan_tro_moc_vuong: 0, tan_tro_son_tinh: 0 },
    ownedWeapons: ['huyet_linh_dao'],
    equippedWeapon: 'huyet_linh_dao',
    herbs: { bi_ngan: 0, bun_lanh: 0, tro_tan: 0, hoa_u_lan: 0, mat_dang: 0, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: [],
    consumables: { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 0, huyet_dan_cap_toc: 0, linh_tuc_dan: 0, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: [],
    honPhach: 0,
    thanThiet: 0,
    upgradeMaterials: { than_thiet: 0, khoi_than_thiet_lon: 0, manh_than_thiet_co: 0, than_thiet_nguyen_khoi: 0, than_hong_ngan_nam: 0 },
    weaponLevel: 0,
    armorLevel: 0,
    itemUpgrades: { huyet_linh_dao: 0, chien_bao_lam_son: 0 },
    ownedArmors: ['chien_bao_lam_son'],
    equippedArmor: 'chien_bao_lam_son',
    attributes: createInitialAttributes(),
  };

  const crushManhBa = consumeBossSoulAsh(baseInv, 'tan_tro_manh_ba');
  assert.equal(crushManhBa.ok, true);
  assert.equal(crushManhBa.gainedSouls, 400);
  assert.equal(crushManhBa.nextHonPhach, 400);
  assert.equal(crushManhBa.nextBossAshes.tan_tro_manh_ba, 1);

  const crushNguuMa = consumeBossSoulAsh(baseInv, 'tan_tro_nguu_ma');
  assert.equal(crushNguuMa.ok, true);
  assert.equal(crushNguuMa.gainedSouls, 1000);
  assert.equal(crushNguuMa.nextBossAshes.tan_tro_nguu_ma, 1);

  // Act 2 Save Data preserves unlocked Boss weapons & spells, Act 2 shrine, and Boss Soul Ashes
  const act2Save = saveMod.parseSaveData(
    JSON.stringify({
      version: 1,
      savedAt: 1000,
      attributes: createInitialAttributes(),
      ownedWeapons: ['huyet_linh_dao', 'muoi_dong_vong_tinh', 'huyet_nha_dao', 'song_phu_loi_nguc'],
      equippedWeapon: 'song_phu_loi_nguc',
      hasBuaHoaNguc: true,
      ownedSpells: ['bua_hoa_nguc', 'bua_vong_tinh', 'hoa_nguc_xung_kich', 'thien_loi_giang_the'],
      equippedSpell: 'thien_loi_giang_the',
      bossAshes: { tan_tro_manh_ba: 1, tan_tro_huyet_ma: 1, tan_tro_nguu_ma: 1 },
      act2Unlocked: true,
      shrineTanVienLit: true,
      activeShrineId: 'den_tan_vien',
      unlockedShrines: ['dai_phan_xet', 'den_tan_vien'],
    }),
  );
  assert.ok(act2Save);
  assert.deepEqual(act2Save!.ownedWeapons, [
    'huyet_linh_dao',
    'muoi_dong_vong_tinh',
    'huyet_nha_dao',
    'song_phu_loi_nguc',
  ]);
  assert.equal(act2Save!.equippedWeapon, 'song_phu_loi_nguc');
  assert.deepEqual(act2Save!.ownedSpells, [
    'bua_hoa_nguc',
    'bua_vong_tinh',
    'hoa_nguc_xung_kich',
    'thien_loi_giang_the',
  ]);
  assert.equal(act2Save!.equippedSpell, 'thien_loi_giang_the');
  assert.equal(act2Save!.act2Unlocked, true);
  assert.equal(act2Save!.shrineTanVienLit, true);
  assert.equal(act2Save!.activeShrineId, 'den_tan_vien');
  assert.deepEqual(act2Save!.bossAshes, {
    tan_tro_manh_ba: 1,
    tan_tro_huyet_ma: 1,
    tan_tro_nguu_ma: 1,
    tan_tro_thuy_tinh: 0,
    tan_tro_moc_vuong: 0,
    tan_tro_son_tinh: 0,
  });

  // Act 2 Blacksmith Transmutation: Boss Soul Ash -> Weapon or Spell
  const richInv: InventoryState = {
    ...baseInv,
    honPhach: 5000,
    upgradeMaterials: {
      than_thiet: 20,
      khoi_than_thiet_lon: 10,
      manh_than_thiet_co: 0,
      than_thiet_nguyen_khoi: 0,
      than_hong_ngan_nam: 2,
    },
    thanThiet: 20,
    itemUpgrades: { huyet_linh_dao: 3, chien_bao_lam_son: 3 },
    weaponLevel: 3,
    armorLevel: 3,
  };
  assert.equal(Object.keys(BOSS_ASH_TRANSMUTATIONS).length, 3);
  const forgedWeapon = transmuteBossSoulAsh(richInv, 'tan_tro_manh_ba', 'weapon');
  assert.equal(forgedWeapon.ok, true);
  assert.equal(forgedWeapon.craftedId, 'muoi_dong_vong_tinh');
  assert.ok(forgedWeapon.nextOwnedWeapons.includes('muoi_dong_vong_tinh'));
  assert.equal(forgedWeapon.nextBossAshes.tan_tro_manh_ba, 1);

  const forgedSpell = transmuteBossSoulAsh(richInv, 'tan_tro_nguu_ma', 'spell');
  assert.equal(forgedSpell.ok, true);
  assert.equal(forgedSpell.craftedId, 'thien_loi_giang_the');
  assert.ok(forgedSpell.nextOwnedSpells.includes('thien_loi_giang_the'));

  // Act 2 Blacksmith supports reinforcing weapons & armor past +3 up to +6 using Khối Thần Thiết Lớn
  assert.equal(BLACKSMITH_MAX_UPGRADE_LEVEL, 6);
  const shrineCapBlocked = forgeWeaponUpgrade(richInv, 'huyet_linh_dao', 3);
  assert.equal(shrineCapBlocked.ok, false);
  const blacksmithPlus4 = forgeWeaponUpgrade(richInv, 'huyet_linh_dao', BLACKSMITH_MAX_UPGRADE_LEVEL);
  assert.equal(blacksmithPlus4.ok, true);
  assert.equal(blacksmithPlus4.nextLevel, 4);
  assert.equal(blacksmithPlus4.nextUpgradeMaterials.khoi_than_thiet_lon, 9);

  const blacksmithArmorPlus4 = forgeArmorUpgrade(
    richInv,
    'chien_bao_lam_son',
    BLACKSMITH_MAX_UPGRADE_LEVEL,
  );
  assert.equal(blacksmithArmorPlus4.ok, true);
  assert.equal(blacksmithArmorPlus4.nextLevel, 4);

  // Act 2 Zone 1 & Đền Tản Viên geometry, shrine, enemies, and first Khối Thần Thiết Lớn chest
  assert.ok(ACT2_PLATFORMS.length >= 6);
  assert.ok(ACT2_SANCTUARY_START_X === 4400 && ACT2_SHRINE_X === 5000 && ACT2_BLACKSMITH_X === 5350);
  const tanVienShrine = SHRINE_LOCATIONS.find((s) => s.id === 'den_tan_vien');
  assert.ok(tanVienShrine && tanVienShrine.act === 2 && tanVienShrine.mapId === 'act2_tan_vien');
  const act2Enemies = createInitialEnemies().filter((e) => e.mapId === 'act2_tan_vien');
  assert.ok(act2Enemies.some((e) => e.type === 'moc_tinh'));
  assert.ok(act2Enemies.some((e) => e.type === 'tan_binh'));
  assert.ok(act2Enemies.some((e) => e.type === 'cung_thu_lua_den'));
  assert.ok(act2Enemies.every((e) => e.spawnX < ACT2_SANCTUARY_START_X));
  const act2Chest = createInitialWorldItems().find(
    (it) => it.mapId === 'act2_tan_vien' && it.kind === 'ruong_khoi_than_thiet_lon',
  );
  assert.ok(act2Chest);

  // 3. Elden Ring Golden-Yellow Damage Trail holds for 0.45s then smoothly shrinks to current HP
  assert.equal(DAMAGE_TRAIL_HOLD_SEC, 0.45);
  const dummyEnemy = {
    hp: 440,
    maxHp: 500,
    trailHp: 500,
    trailHoldTimer: 0,
    recentDamage: 0,
    recentDamageAlpha: 0,
  };
  applyEnemyDamageTrail(dummyEnemy, 60, 500);
  assert.equal(dummyEnemy.trailHp, 500);
  assert.equal(dummyEnemy.trailHoldTimer, 0.45);
  assert.equal(dummyEnemy.recentDamage, 60);
  assert.equal(dummyEnemy.recentDamageAlpha, 1);

  // Combo follow-up accumulates recentDamage & resets hold timer
  dummyEnemy.hp = 380;
  dummyEnemy.trailHoldTimer = 0.2;
  applyEnemyDamageTrail(dummyEnemy, 60, 440);
  assert.equal(dummyEnemy.trailHp, 500);
  assert.equal(dummyEnemy.recentDamage, 120);
  assert.equal(dummyEnemy.trailHoldTimer, 0.45);

  // During 0.45s hold, trailHp remains locked at 500
  stepEnemyDamageTrail(dummyEnemy, 0.3);
  assert.equal(dummyEnemy.trailHp, 500);
  assert.ok(dummyEnemy.trailHoldTimer > 0);

  // After 0.45s expires, trailHp smoothly shrinks toward 380
  stepEnemyDamageTrail(dummyEnemy, 0.2);
  stepEnemyDamageTrail(dummyEnemy, 0.1);
  assert.ok(dummyEnemy.trailHp < 500 && dummyEnemy.trailHp >= 380);
  for (let i = 0; i < 20; i++) {
    stepEnemyDamageTrail(dummyEnemy, 0.05);
  }
  assert.equal(dummyEnemy.trailHp, 380);
  assert.equal(dummyEnemy.recentDamageAlpha, 0);

  // 4. Zero-digit pure lore check on Boss Ashes, Boss Weapons & Boss Spells
  for (const ash of Object.values(BOSS_ASH_DEFINITIONS)) {
    assert.equal(/\d/.test(ash.description), false, `Boss ash description has digit: ${ash.description}`);
    assert.equal(/\d/.test(ash.lore), false, `Boss ash lore has digit: ${ash.lore}`);
  }
  for (const w of Object.values(WEAPON_DEFINITIONS)) {
    assert.equal(/\d/.test(w.description), false, `Weapon description has digit: ${w.description}`);
    assert.equal(/\d/.test(w.lore), false, `Weapon lore has digit: ${w.lore}`);
  }
  for (const s of Object.values(SPELL_DEFINITIONS)) {
    assert.equal(/\d/.test(s.description), false, `Spell description has digit: ${s.description}`);
    assert.equal(/\d/.test(s.lore), false, `Spell lore has digit: ${s.lore}`);
  }
});

test('Per-Item Upgrade Levels (itemUpgrades) isolate individual weapons & armors and migrate legacy saves safely', async () => {
  let inv: InventoryState = {
    hasLenhBai: true,
    hasChiaKhoaCauNaiHa: false,
    hasChiaKhoaNamThienMon: false,
    hasAnTinNamThienMon: false,
    hasVongCuongHuyetMa: false,
    hasSungHoaMai: true,
    equippedRanged: 'sung_hoa_mai',
    hasBuaHoaNguc: false,
    equippedSpell: null,
    ownedSpells: [],
    bossAshes: { tan_tro_manh_ba: 0, tan_tro_huyet_ma: 0, tan_tro_nguu_ma: 0, tan_tro_thuy_tinh: 0, tan_tro_moc_vuong: 0, tan_tro_son_tinh: 0 },
    ownedWeapons: ['huyet_linh_dao'],
    equippedWeapon: 'huyet_linh_dao',
    herbs: { bi_ngan: 0, bun_lanh: 0, tro_tan: 0, hoa_u_lan: 0, mat_dang: 0, thuy_lien_den: 0, re_da_ngan_nam: 0, suong_mu_thao: 0, huyet_duong_xi: 0, thao_duoc_bach_cot: 0 },
    steepedHerbs: [],
    consumables: { dan_hoan_hoi_khi: 0, bot_tro_ho_than: 0, huyet_dan_cap_toc: 0, linh_tuc_dan: 0, dan_giai_doc_hac_thuy: 0, linh_dan_cuong_can: 0, tu_linh_dan: 0, huyet_khi_tan: 0, thanh_tam_dan: 0, ho_mach_dan: 0, thanh_hon_tan: 0 },
    unlockedRecipes: [],
    honPhach: 2000,
    thanThiet: 10,
    upgradeMaterials: { than_thiet: 10, khoi_than_thiet_lon: 0, manh_than_thiet_co: 0, than_thiet_nguyen_khoi: 0, than_hong_ngan_nam: 0 },
    weaponLevel: 0,
    armorLevel: 0,
    itemUpgrades: { huyet_linh_dao: 0, chien_bao_lam_son: 0 },
    ownedArmors: ['chien_bao_lam_son', 'giap_sat_tran_nam'],
    equippedArmor: 'chien_bao_lam_son',
    attributes: createInitialAttributes(),
  };

  // Upgrading Chiến Bào Rách Lam Sơn to +1 MUST NOT upgrade Giáp Sắt Trấn Nam
  const upLamSon1 = forgeArmorUpgrade(inv, 'chien_bao_lam_son');
  assert.equal(upLamSon1.ok, true);
  assert.equal(upLamSon1.itemId, 'chien_bao_lam_son');
  assert.equal(upLamSon1.nextLevel, 1);
  inv = {
    ...inv,
    honPhach: upLamSon1.nextHonPhach,
    thanThiet: upLamSon1.nextThanThiet,
    upgradeMaterials: upLamSon1.nextUpgradeMaterials,
    itemUpgrades: upLamSon1.nextItemUpgrades,
    armorLevel: getItemUpgradeLevel({ ...inv, itemUpgrades: upLamSon1.nextItemUpgrades }, inv.equippedArmor),
  };
  assert.equal(getItemUpgradeLevel(inv, 'chien_bao_lam_son'), 1);
  assert.equal(getItemUpgradeLevel(inv, 'giap_sat_tran_nam'), 0);
  assert.equal(inv.armorLevel, 1);

  // Equipping Giáp Sắt Trấn Nam shows its independent +0 level
  const swappedInv: InventoryState = {
    ...inv,
    equippedArmor: 'giap_sat_tran_nam',
    armorLevel: getItemUpgradeLevel(inv, 'giap_sat_tran_nam'),
  };
  assert.equal(swappedInv.armorLevel, 0);

  // Forging Giáp Sắt Trấn Nam individually increments ONLY Giáp Sắt Trấn Nam
  const upGiapSat1 = forgeArmorUpgrade(swappedInv, 'giap_sat_tran_nam');
  assert.equal(upGiapSat1.ok, true);
  assert.equal(upGiapSat1.itemId, 'giap_sat_tran_nam');
  assert.equal(upGiapSat1.nextLevel, 1);

  const upLamSon2 = forgeArmorUpgrade(
    {
      ...swappedInv,
      honPhach: upGiapSat1.nextHonPhach,
      thanThiet: upGiapSat1.nextThanThiet,
      upgradeMaterials: upGiapSat1.nextUpgradeMaterials,
      itemUpgrades: upGiapSat1.nextItemUpgrades,
    },
    'chien_bao_lam_son',
  );
  assert.equal(upLamSon2.ok, true);
  assert.equal(upLamSon2.nextLevel, 2);
  assert.equal(upLamSon2.nextItemUpgrades.chien_bao_lam_son, 2);
  assert.equal(upLamSon2.nextItemUpgrades.giap_sat_tran_nam, 1);
  assert.equal(upLamSon2.nextItemUpgrades.huyet_linh_dao, 0);

  // normalizeItemUpgrades only maps legacy scalar levels onto the equipped item
  const normalizedLegacy = normalizeItemUpgrades({
    equippedWeapon: 'huyet_linh_dao',
    equippedArmor: 'chien_bao_lam_son',
    weaponLevel: 2,
    armorLevel: 3,
  });
  assert.deepEqual(normalizedLegacy, {
    huyet_linh_dao: 2,
    chien_bao_lam_son: 3,
  });

  // Save migration without itemUpgrades assigns armorLevel only to equippedArmor, leaving other armor at +0
  const saveMod = await import('./saveSystem');
  const legacyNoMapSave = saveMod.parseSaveData(
    JSON.stringify({
      version: 1,
      savedAt: 2000,
      attributes: createInitialAttributes(),
      ownedArmors: ['chien_bao_lam_son', 'giap_sat_tran_nam'],
      equippedArmor: 'chien_bao_lam_son',
      weaponLevel: 2,
      armorLevel: 2,
    }),
  );
  assert.ok(legacyNoMapSave);
  assert.equal(legacyNoMapSave!.itemUpgrades?.huyet_linh_dao, 2);
  assert.equal(legacyNoMapSave!.itemUpgrades?.chien_bao_lam_son, 2);
  assert.equal(legacyNoMapSave!.itemUpgrades?.giap_sat_tran_nam ?? 0, 0);
});









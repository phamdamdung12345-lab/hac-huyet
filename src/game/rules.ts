import {
  ARMOR_DEFINITIONS,
  ARMOR_UPGRADE_TIERS,
  BASE_MAX_HP,
  BASE_MAX_MANA,
  BASE_MAX_STAMINA,
  BASE_STAT_VALUE,
  BLACK_FIRE_BURN_DURATION_SEC,
  BLACK_FIRE_STAMINA_MULT,
  BOSS_ASH_DEFINITIONS,
  BOSS_ASH_TRANSMUTATIONS,
  BUA_HOA_NGUC_BASE_DAMAGE,
  CAMERA_MAX_Y,
  CAMERA_MIN_Y,
  CONSUMABLE_DEFINITIONS,
  CONSUMABLE_ORDER,
  CRYPT_HEIGHT,
  DAMAGE_TRAIL_HOLD_SEC,
  DAMAGE_TRAIL_SHRINK_RATIO,
  DEFLECT_WINDOW_SEC,
  DEX_LIGHT_SPEED_PCT,
  DEX_STAGGER_CRIT_PCT,
  GOURD_BUFF_DURATION_SEC,
  GOURD_HEAL_AMOUNT,
  GOURD_MANA_RESTORE_AMOUNT,
  GRAPPLE_RANGE_PX,
  GUN_BASE_DAMAGE,
  GUN_PARRY_WINDOW_SEC,
  HEAVY_HP_MULTIPLIER,
  HEAVY_POSTURE_MULTIPLIER,
  HERB_DEFINITIONS,
  HP_PER_VIGOR,
  INT_SPELL_POWER_PCT,
  LAVA_BURN_HP_RATIO,
  LAVA_RESPAWN_INVULN_SEC,
  LIGHT_COMBO_DURATIONS,
  MANA_PER_INTELLIGENCE,
  MAX_UPGRADE_LEVEL,
  PERFECT_DODGE_POSTURE_RELIEF_RATIO,
  PERFECT_DODGE_STAMINA_GAIN,
  REGULAR_ENEMY_HERB_DROP_CHANCE,
  SPELL_DEFINITIONS,
  STAMINA_PER_ENDURANCE,
  STR_HEAVY_POSTURE_PCT,
  SUBSEQUENT_QUY_SAI_SHARD_DROP_CHANCE,
  UPGRADE_MATERIAL_DEFINITIONS,
  VIRTUAL_HEIGHT,
  WATCHTOWER_HEIGHT,
  WEAPON_DEFINITIONS,
  WEAPON_UPGRADE_TIERS,
} from './constants';
import {
  ActiveBuff,
  ArmorId,
  BossAshId,
  BossMoveType,
  ConsumableId,
  EnemyEntity,
  EnemyState,
  EnemyType,
  HerbId,
  InventoryState,
  MapId,
  PlayerAttributes,
  RecipeId,
  SpellId,
  SpiritLantern,
  StatKey,
  UpgradeMaterialId,
  WeaponId,
} from './types';

export function clampDt(rawDt: number): number {
  if (!Number.isFinite(rawDt) || rawDt < 0) return 0;
  return Math.min(rawDt, 0.05);
}

export function hasActiveBuff(buffs: ActiveBuff[], herbId: HerbId): boolean {
  return buffs.some((b) => b.herbId === herbId && b.remaining > 0);
}

export const BASE_LIGHT_SLASH_DAMAGE = 18;
export const BASE_LIGHT_POSTURE_DAMAGE = 13;

export function getWeaponStats(weaponLevel: number) {
  const idx = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(weaponLevel)));
  const tier = WEAPON_UPGRADE_TIERS[idx];
  const combo1 = Math.round(BASE_LIGHT_SLASH_DAMAGE * tier.hpMult);
  const combo2 = Math.round(22 * tier.hpMult);
  const combo3 = Math.round(32 * tier.hpMult);
  const heavyHp = Math.round(BASE_LIGHT_SLASH_DAMAGE * HEAVY_HP_MULTIPLIER * tier.hpMult);
  const lightPosture = Math.round(BASE_LIGHT_POSTURE_DAMAGE * tier.postureMult);
  const heavyPosture = Math.round(BASE_LIGHT_POSTURE_DAMAGE * HEAVY_POSTURE_MULTIPLIER * tier.postureMult);
  return {
    level: idx,
    hpMult: tier.hpMult,
    postureMult: tier.postureMult,
    combo1,
    combo2,
    combo3,
    heavyHp,
    lightPosture,
    heavyPosture,
    bladeNote: tier.bladeNote,
  };
}

export function getLevelUpCost(currentLevel: number): number {
  return 30 + Math.max(1, Math.floor(currentLevel)) * 20;
}

export function getScaledHudBarWidth(
  maxStat: number,
  baseMaxStat: number,
  baseWidth: number,
  maxWidth: number,
): number {
  const scaled = baseWidth + Math.max(0, maxStat - baseMaxStat) * 0.45;
  return Math.round(Math.max(baseWidth, Math.min(maxWidth, scaled)));
}

export function isConsumableRecipeUnlocked(
  consumableId: ConsumableId,
  unlockedRecipes: readonly RecipeId[] = [],
): boolean {
  const req = CONSUMABLE_DEFINITIONS[consumableId].requiredRecipe;
  return !req || unlockedRecipes.includes(req);
}

export function isHerbInfusionUnlocked(
  herbId: HerbId,
  unlockedRecipes: readonly RecipeId[] = [],
): boolean {
  const req = HERB_DEFINITIONS[herbId].requiredRecipe;
  return !req || unlockedRecipes.includes(req);
}

export function getOwnedConsumables(
  consumables: Record<ConsumableId, number>,
): ConsumableId[] {
  return CONSUMABLE_ORDER.filter((id) => (consumables[id] ?? 0) > 0);
}

export function syncSelectedConsumable(
  current: ConsumableId | null,
  consumables: Record<ConsumableId, number>,
): ConsumableId | null {
  const owned = getOwnedConsumables(consumables);
  if (owned.length === 0) return null;
  if (current && owned.includes(current)) return current;
  return owned[0];
}

export function cycleSelectedConsumable(
  current: ConsumableId | null,
  consumables: Record<ConsumableId, number>,
): ConsumableId | null {
  const owned = getOwnedConsumables(consumables);
  if (owned.length === 0) return null;
  if (!current) return owned[0];
  const idx = owned.indexOf(current);
  if (idx === -1) return owned[0];
  return owned[(idx + 1) % owned.length];
}

export function getDerivedPlayerStats(attributes?: PlayerAttributes) {
  const vigor = attributes?.vigor ?? BASE_STAT_VALUE;
  const endurance = attributes?.endurance ?? BASE_STAT_VALUE;
  const strength = attributes?.strength ?? BASE_STAT_VALUE;
  const dexterity = attributes?.dexterity ?? BASE_STAT_VALUE;
  const intelligence = attributes?.intelligence ?? BASE_STAT_VALUE;

  const extraVig = Math.max(0, vigor - BASE_STAT_VALUE);
  const extraEnd = Math.max(0, endurance - BASE_STAT_VALUE);
  const extraStr = Math.max(0, strength - BASE_STAT_VALUE);
  const extraDex = Math.max(0, dexterity - BASE_STAT_VALUE);
  const extraInt = Math.max(0, intelligence - BASE_STAT_VALUE);

  return {
    maxHp: BASE_MAX_HP + extraVig * HP_PER_VIGOR,
    maxStamina: BASE_MAX_STAMINA + extraEnd * STAMINA_PER_ENDURANCE,
    maxMana: BASE_MAX_MANA + extraInt * MANA_PER_INTELLIGENCE,
    heavyDamageMult: 1 + extraStr * STR_HEAVY_POSTURE_PCT,
    postureDamageMult: 1 + extraStr * STR_HEAVY_POSTURE_PCT,
    lightSpeedMult: 1 + extraDex * DEX_LIGHT_SPEED_PCT,
    staggerCritMult: 1.4 + extraDex * DEX_STAGGER_CRIT_PCT,
    spellPowerPct: 100 + extraInt * INT_SPELL_POWER_PCT,
  };
}

export function getCharacterStatSheet(attributes: PlayerAttributes, weaponLevel = 0) {
  const derived = getDerivedPlayerStats(attributes);
  const weapon = getWeaponStats(weaponLevel);
  return {
    maxHp: derived.maxHp,
    maxStamina: derived.maxStamina,
    maxMana: derived.maxMana,
    physicalAttack: Math.round(weapon.heavyHp * derived.heavyDamageMult),
    postureBreak: Math.round(weapon.heavyPosture * derived.postureDamageMult),
    attackSpeedPct: Math.round(derived.lightSpeedMult * 100),
    spellPowerPct: derived.spellPowerPct,
    spellAttack: Math.round(BUA_HOA_NGUC_BASE_DAMAGE * (derived.spellPowerPct / 100)),
    heavyArmorProgress: attributes.endurance,
    heavyArmorThreshold: ARMOR_DEFINITIONS.giap_sat_tran_nam.enduranceRequired,
  };
}

export function resolveLavaFall(maxHp: number): {
  damage: number;
  burnDuration: number;
  invulnDuration: number;
} {
  return {
    damage: Math.max(1, Math.round(maxHp * LAVA_BURN_HP_RATIO)),
    burnDuration: BLACK_FIRE_BURN_DURATION_SEC,
    invulnDuration: LAVA_RESPAWN_INVULN_SEC,
  };
}

export function getLightComboDuration(
  comboStep: 1 | 2 | 3,
  attributes?: PlayerAttributes,
): number {
  const { lightSpeedMult } = getDerivedPlayerStats(attributes);
  const base = LIGHT_COMBO_DURATIONS[comboStep];
  return Number((base / Math.min(1.45, lightSpeedMult)).toFixed(3));
}

export function canEquipArmor(
  armorId: ArmorId,
  endurance: number,
): { ok: boolean; required: number; reason?: string } {
  const def = ARMOR_DEFINITIONS[armorId];
  if (endurance < def.enduranceRequired) {
    return {
      ok: false,
      required: def.enduranceRequired,
      reason: 'Không đủ Bền Bỉ để mặc giáp này!',
    };
  }
  return { ok: true, required: def.enduranceRequired };
}

export function isArmorOverencumbered(armorId: ArmorId, endurance: number): boolean {
  const def = ARMOR_DEFINITIONS[armorId];
  return endurance < def.enduranceRequired;
}

export function levelUpPlayerStat(
  inventory: InventoryState,
  stat: StatKey,
): {
  ok: boolean;
  reason?: string;
  cost: number;
  nextHonPhach: number;
  nextAttributes: PlayerAttributes;
} {
  const cost = getLevelUpCost(inventory.attributes.level);
  if (inventory.honPhach < cost) {
    return {
      ok: false,
      reason: `Cần ${cost} Hồn Phách để lên Cấp ${inventory.attributes.level + 1}.`,
      cost,
      nextHonPhach: inventory.honPhach,
      nextAttributes: { ...inventory.attributes },
    };
  }
  const nextAttributes: PlayerAttributes = {
    ...inventory.attributes,
    level: inventory.attributes.level + 1,
    [stat]: inventory.attributes[stat] + 1,
  };
  return {
    ok: true,
    cost,
    nextHonPhach: inventory.honPhach - cost,
    nextAttributes,
  };
}

export function getArmorStats(
  armorLevel: number,
  equippedArmor: ArmorId = 'chien_bao_lam_son',
) {
  const idx = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(armorLevel)));
  const tier = ARMOR_UPGRADE_TIERS[idx];
  const def = ARMOR_DEFINITIONS[equippedArmor] ?? ARMOR_DEFINITIONS.chien_bao_lam_son;
  const damageReduction = Math.min(0.55, Number((tier.damageReduction + def.baseDamageReduction).toFixed(2)));
  const mudResistance = Math.min(0.75, Number((tier.mudResistance + def.baseMudResistance).toFixed(2)));
  return {
    level: idx,
    armorId: def.id,
    armorName: def.name,
    weightClass: def.weightClass,
    enduranceRequired: def.enduranceRequired,
    damageReduction,
    mudResistance,
    armorNote:
      def.id === 'giap_sat_tran_nam'
        ? 'Trọng giáp thiết trụ phương Nam, trầm nặng và kiên cố trước tà khí Vong Xuyên'
        : tier.armorNote,
  };
}

export function getPlayerAttackDamage(
  comboStep: 1 | 2 | 3,
  activeBuffs: ActiveBuff[],
  isHeavy = false,
  weaponLevel = 0,
  attributes?: PlayerAttributes,
  equippedWeapon: WeaponId = 'huyet_linh_dao',
): number {
  const stats = getWeaponStats(weaponLevel);
  const wDef = WEAPON_DEFINITIONS[equippedWeapon] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const derived = getDerivedPlayerStats(attributes);
  const baseByStep: Record<1 | 2 | 3, number> = {
    1: stats.combo1,
    2: stats.combo2,
    3: stats.combo3,
  };
  const base = (isHeavy ? stats.heavyHp * derived.heavyDamageMult : baseByStep[comboStep]) * wDef.damageMult;
  const multiplier = hasActiveBuff(activeBuffs, 'bi_ngan') ? 1.2 : 1.0;
  return Math.round(base * multiplier);
}

export function getStaminaRegenMultiplier(
  activeBuffs: ActiveBuff[],
  blackFireBurnTimer = 0,
): number {
  const buffMult = hasActiveBuff(activeBuffs, 'tro_tan') ? 1.5 : 1.0;
  const burnMult = blackFireBurnTimer > 0 ? BLACK_FIRE_STAMINA_MULT : 1.0;
  return Number((buffMult * burnMult).toFixed(4));
}

export function getPostureRecoveryMultiplier(activeBuffs: ActiveBuff[]): number {
  return hasActiveBuff(activeBuffs, 'mat_dang') ? 1.25 : 1.0;
}

export function hasPoiseProtection(activeBuffs: ActiveBuff[]): boolean {
  return hasActiveBuff(activeBuffs, 'tro_tan');
}

export function isActionLockedByQuenLang(
  quenLangTimer: number,
  action: 'heavy' | 'dash',
): boolean {
  return quenLangTimer > 0 && (action === 'heavy' || action === 'dash');
}

export function findNearestGrappleLantern(
  playerCenterX: number,
  playerCenterY: number,
  facing: 1 | -1,
  lanterns: SpiritLantern[],
  maxRange = GRAPPLE_RANGE_PX,
  disabledIds?: ReadonlySet<string>,
): SpiritLantern | null {
  let best: SpiritLantern | null = null;
  let bestScore = Infinity;

  for (const l of lanterns) {
    if (disabledIds && disabledIds.has(l.id)) continue;
    const dx = l.x - playerCenterX;
    const dy = l.y - playerCenterY;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRange || dist < 18) continue;

    // Prioritize highest & forwardmost lantern in the player's facing direction (prevents accidental downward/backward pulls)
    const forwardness = dx * facing;
    const elevation = playerCenterY - l.y; // positive = higher than player
    let score = dist * 0.55;
    if (elevation > 10) {
      score -= Math.min(180, elevation * 0.72);
    } else if (elevation < -20) {
      score += Math.abs(elevation) * 1.15;
    }
    if (forwardness > 10) {
      score -= Math.min(95, forwardness * 0.35);
    } else if (forwardness < -24) {
      score += 160 + Math.abs(forwardness) * 0.4;
    }

    if (score < bestScore) {
      bestScore = score;
      best = l;
    }
  }
  return best;
}

export interface IncomingHitInput {
  damage: number;
  postureDamage: number;
  isInvulnerable: boolean;
  isPerfectDodgeWindow?: boolean; // True within 180ms right after pressing Dash
  isGuarding: boolean;
  deflectTimer: number; // elapsed seconds since deflect button pressed
  activeBuffs: ActiveBuff[];
  currentPosture: number;
  maxPosture: number;
  armorLevel?: number;
  equippedArmor?: ArmorId;
  unblockable?: boolean; // True for Red Kanji Perilous attacks (cannot be deflected or guarded!)
}

export interface IncomingHitOutcome {
  kind: 'perfect_dodge' | 'evaded' | 'perfect_deflect' | 'guard' | 'guard_break' | 'hit';
  hpLoss: number;
  playerPostureGain: number;
  playerPostureRelief: number;
  enemyPostureDamage: number;
  staminaLoss: number;
  staminaGain: number;
  interruptsPlayer: boolean;
}

export function resolveIncomingEnemyHit(input: IncomingHitInput): IncomingHitOutcome {
  // 180ms Perfect Dodge works even against Red Kanji Perilous attacks!
  if (input.isPerfectDodgeWindow) {
    return {
      kind: 'perfect_dodge',
      hpLoss: 0,
      playerPostureGain: 0,
      playerPostureRelief: Math.round(input.maxPosture * PERFECT_DODGE_POSTURE_RELIEF_RATIO),
      enemyPostureDamage: 0,
      staminaLoss: 0,
      staminaGain: PERFECT_DODGE_STAMINA_GAIN,
      interruptsPlayer: false,
    };
  }

  if (input.isInvulnerable) {
    return {
      kind: 'evaded',
      hpLoss: 0,
      playerPostureGain: 0,
      playerPostureRelief: 0,
      enemyPostureDamage: 0,
      staminaLoss: 0,
      staminaGain: 0,
      interruptsPlayer: false,
    };
  }

  const mudReduction = hasActiveBuff(input.activeBuffs, 'bun_lanh') ? 0.65 : 1.0;
  const armor = getArmorStats(input.armorLevel ?? 0, input.equippedArmor ?? 'chien_bao_lam_son');
  const reducedDamage = Math.max(1, Math.round(input.damage * (1 - armor.damageReduction)));

  // Perilous Red Kanji attacks bypass both Deflect and Guard completely!
  if (!input.unblockable && input.isGuarding && input.deflectTimer <= DEFLECT_WINDOW_SEC) {
    // Perfect deflect within 200ms: zero HP loss, massive posture damage to enemy, tiny self posture
    const selfPosture = Math.round(input.postureDamage * 0.25 * mudReduction);
    return {
      kind: 'perfect_deflect',
      hpLoss: 0,
      playerPostureGain: selfPosture,
      playerPostureRelief: 0,
      enemyPostureDamage: Math.round(input.postureDamage * 1.65),
      staminaLoss: 6,
      staminaGain: 0,
      interruptsPlayer: false,
    };
  }

  if (!input.unblockable && input.isGuarding) {
    // Normal block/mistimed guard: absorbs HP, costs stamina & substantial self posture
    const selfPosture = Math.round(input.postureDamage * 0.9 * mudReduction);
    const guardBroken = input.currentPosture + selfPosture >= input.maxPosture;
    return {
      kind: guardBroken ? 'guard_break' : 'guard',
      hpLoss: guardBroken ? Math.round(reducedDamage * 0.35) : 0,
      playerPostureGain: selfPosture,
      playerPostureRelief: 0,
      enemyPostureDamage: Math.round(input.postureDamage * 0.2),
      staminaLoss: 18,
      staminaGain: 0,
      interruptsPlayer: guardBroken,
    };
  }

  // Direct hit — triggers 0.35s Hit Stun unless Tro Tàn Nhân Gian / Bột Tro Hộ Thân poise buff is active
  const poiseProtected = hasPoiseProtection(input.activeBuffs) && !input.unblockable;
  return {
    kind: 'hit',
    hpLoss: reducedDamage,
    playerPostureGain: Math.round(input.postureDamage * 0.6 * mudReduction),
    playerPostureRelief: 0,
    enemyPostureDamage: 0,
    staminaLoss: 0,
    staminaGain: 0,
    interruptsPlayer: !poiseProtected,
  };
}

export interface PlayerSlashOnEnemyInput {
  comboStep: 1 | 2 | 3;
  activeBuffs: ActiveBuff[];
  enemyGuarding: boolean;
  enemyStaggered: boolean;
  isHeavy?: boolean;
  weaponLevel?: number;
  equippedWeapon?: WeaponId;
  attributes?: PlayerAttributes;
}

export interface PlayerSlashOnEnemyOutcome {
  hpDamage: number;
  postureDamage: number;
  wasBlocked: boolean;
}

export function resolvePlayerSlashOnEnemy(
  input: PlayerSlashOnEnemyInput,
): PlayerSlashOnEnemyOutcome {
  const isHeavy = Boolean(input.isHeavy);
  const wLevel = input.weaponLevel ?? 0;
  const equippedWeapon = input.equippedWeapon ?? 'huyet_linh_dao';
  const wDef = WEAPON_DEFINITIONS[equippedWeapon] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const wStats = getWeaponStats(wLevel);
  const derived = getDerivedPlayerStats(input.attributes);
  const fullDamage = getPlayerAttackDamage(
    input.comboStep,
    input.activeBuffs,
    isHeavy,
    wLevel,
    input.attributes,
    equippedWeapon,
  );
  const basePosture = isHeavy
    ? wStats.heavyPosture
    : input.comboStep === 3
      ? Math.round(22 * wStats.postureMult)
      : wStats.lightPosture;
  const fullPosture = Math.round(basePosture * derived.postureDamageMult * wDef.postureMult);

  if (input.enemyStaggered) {
    // Golden 2.8s Stagger window: uncontested full combo & heavy attack punish (scales with DEX!)
    return {
      hpDamage: Math.round(fullDamage * derived.staggerCritMult),
      postureDamage: 0,
      wasBlocked: false,
    };
  }
  if (input.enemyGuarding) {
    // Quỷ Sai blocks light slashes heavily, while Heavy Attack still hammers Posture!
    if (isHeavy) {
      return {
        hpDamage: Math.max(12, Math.round(fullDamage * 0.45)),
        postureDamage: Math.round(fullPosture * 0.85),
        wasBlocked: true,
      };
    }
    return {
      hpDamage: Math.max(3, Math.round(fullDamage * 0.2)),
      postureDamage: Math.round((input.comboStep === 3 ? 11 : 6) * derived.postureDamageMult * wDef.postureMult),
      wasBlocked: true,
    };
  }
  return {
    hpDamage: fullDamage,
    postureDamage: fullPosture,
    wasBlocked: false,
  };
}

export function stepTramLuan(
  current: number,
  max: number,
  inMud: boolean,
  dt: number,
  armorLevel = 0,
  equippedArmor: ArmorId = 'chien_bao_lam_son',
): { value: number; triggeredCurse: boolean } {
  if (inMud) {
    const armor = getArmorStats(armorLevel, equippedArmor);
    const rate = 28 * (1 - armor.mudResistance);
    const next = current + rate * dt;
    if (next >= max) {
      return { value: 0, triggeredCurse: true };
    }
    return { value: next, triggeredCurse: false };
  }
  return { value: Math.max(0, current - 22 * dt), triggeredCurse: false };
}

export function applyGourdDrink(
  hp: number,
  maxHp: number,
  gourdCharges: number,
  steepedHerbs: HerbId[],
  mana = 0,
  maxMana = BASE_MAX_MANA,
): {
  consumed: boolean;
  nextHp: number;
  nextMana: number;
  manaRestored: number;
  nextCharges: number;
  newBuffs: ActiveBuff[];
  curesDebuffs: boolean;
} {
  if (gourdCharges <= 0) {
    return {
      consumed: false,
      nextHp: hp,
      nextMana: mana,
      manaRestored: 0,
      nextCharges: gourdCharges,
      newBuffs: [],
      curesDebuffs: false,
    };
  }
  const nextHp = Math.min(maxHp, hp + GOURD_HEAL_AMOUNT);
  const selected = steepedHerbs.slice(0, 2);
  const hasManaFlower = selected.includes('hoa_u_lan');
  const nextMana = hasManaFlower ? Math.min(maxMana, mana + GOURD_MANA_RESTORE_AMOUNT) : mana;
  const manaRestored = Math.max(0, nextMana - mana);
  const newBuffs: ActiveBuff[] = selected.map((herbId) => ({
    herbId,
    remaining: GOURD_BUFF_DURATION_SEC,
    duration: GOURD_BUFF_DURATION_SEC,
  }));
  return {
    consumed: true,
    nextHp,
    nextMana,
    manaRestored,
    nextCharges: gourdCharges - 1,
    newBuffs,
    curesDebuffs: selected.includes('mat_dang'),
  };
}

export function brewGourdPotion(
  inventory: InventoryState,
  selectedHerbs: HerbId[],
): { ok: boolean; reason?: string; nextSteeped: HerbId[] } {
  const unique = Array.from(new Set(selectedHerbs)).slice(0, 2);
  const unlockedRecipes = inventory.unlockedRecipes ?? [];
  for (const h of unique) {
    if ((inventory.herbs[h] ?? 0) <= 0) {
      return {
        ok: false,
        reason: 'Chưa sở hữu dược liệu đã chọn trong túi đồ.',
        nextSteeped: inventory.steepedHerbs,
      };
    }
    if (!isHerbInfusionUnlocked(h, unlockedRecipes)) {
      return {
        ok: false,
        reason: 'Chưa tìm thấy cuộn công thức ngâm vị dược liệu này.',
        nextSteeped: inventory.steepedHerbs,
      };
    }
  }
  return {
    ok: true,
    nextSteeped: unique,
  };
}

function getNormalizedUpgradeMaterials(
  inventory: InventoryState,
): Record<UpgradeMaterialId, number> {
  const mats = inventory.upgradeMaterials;
  return {
    than_thiet: mats?.than_thiet ?? inventory.thanThiet ?? 0,
    khoi_than_thiet_lon: mats?.khoi_than_thiet_lon ?? 0,
    manh_than_thiet_co: mats?.manh_than_thiet_co ?? 0,
    than_thiet_nguyen_khoi: mats?.than_thiet_nguyen_khoi ?? 0,
  };
}

export function normalizeItemUpgrades(
  inventory: Partial<
    Pick<InventoryState, 'itemUpgrades' | 'weaponLevel' | 'armorLevel' | 'equippedWeapon' | 'equippedArmor'>
  >,
): Record<string, number> {
  const out: Record<string, number> = {};
  if (inventory.itemUpgrades && typeof inventory.itemUpgrades === 'object') {
    for (const [key, val] of Object.entries(inventory.itemUpgrades)) {
      if (typeof val === 'number' && Number.isFinite(val)) {
        out[key] = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(val)));
      }
    }
  }
  const eqWeapon = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const eqArmor = inventory.equippedArmor ?? 'chien_bao_lam_son';
  if (out[eqWeapon] === undefined && typeof inventory.weaponLevel === 'number' && inventory.weaponLevel > 0) {
    out[eqWeapon] = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(inventory.weaponLevel)));
  }
  if (out[eqArmor] === undefined && typeof inventory.armorLevel === 'number' && inventory.armorLevel > 0) {
    out[eqArmor] = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(inventory.armorLevel)));
  }
  return out;
}

export function getItemUpgradeLevel(
  inventory: Partial<
    Pick<InventoryState, 'itemUpgrades' | 'weaponLevel' | 'armorLevel' | 'equippedWeapon' | 'equippedArmor'>
  >,
  itemId: string,
): number {
  if (inventory.itemUpgrades && typeof inventory.itemUpgrades[itemId] === 'number') {
    return Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(inventory.itemUpgrades[itemId])));
  }
  if (inventory.itemUpgrades) {
    // Explicit itemUpgrades map exists without this item -> strictly +0 (never leak shared levels!)
    return 0;
  }
  const eqWeapon = inventory.equippedWeapon ?? 'huyet_linh_dao';
  if (itemId === eqWeapon) {
    return Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(inventory.weaponLevel ?? 0)));
  }
  if (inventory.equippedArmor && itemId === inventory.equippedArmor) {
    return Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(inventory.armorLevel ?? 0)));
  }
  return 0;
}

export function forgeWeaponUpgrade(
  inventory: InventoryState,
  targetWeaponId?: WeaponId,
  maxLevel = MAX_UPGRADE_LEVEL,
): {
  ok: boolean;
  reason?: string;
  itemId: WeaponId;
  nextLevel: number;
  nextHonPhach: number;
  nextThanThiet: number;
  nextUpgradeMaterials: Record<UpgradeMaterialId, number>;
  nextItemUpgrades: Record<string, number>;
} {
  const weaponId: WeaponId = targetWeaponId ?? inventory.equippedWeapon ?? 'huyet_linh_dao';
  const weaponName = (WEAPON_DEFINITIONS[weaponId] ?? WEAPON_DEFINITIONS.huyet_linh_dao).name;
  const currentUpgrades = normalizeItemUpgrades(inventory);
  const currentLevel = currentUpgrades[weaponId] ?? 0;
  const mats = getNormalizedUpgradeMaterials(inventory);
  const effectiveCap = Math.max(1, Math.min(MAX_UPGRADE_LEVEL, Math.floor(maxLevel)));
  if (currentLevel >= effectiveCap) {
    return {
      ok: false,
      reason: `${weaponName} đã đạt giới hạn rèn đúc tại đây (+${effectiveCap}).`,
      itemId: weaponId,
      nextLevel: currentLevel,
      nextHonPhach: inventory.honPhach,
      nextThanThiet: mats.than_thiet,
      nextUpgradeMaterials: mats,
      nextItemUpgrades: currentUpgrades,
    };
  }
  const nextTier = WEAPON_UPGRADE_TIERS[currentLevel + 1];
  if (inventory.honPhach < nextTier.soulCost) {
    return {
      ok: false,
      reason: `Cần ${nextTier.soulCost} Hồn Phách để rèn lên +${nextTier.level}.`,
      itemId: weaponId,
      nextLevel: currentLevel,
      nextHonPhach: inventory.honPhach,
      nextThanThiet: mats.than_thiet,
      nextUpgradeMaterials: mats,
      nextItemUpgrades: currentUpgrades,
    };
  }
  const matId = nextTier.materialId;
  if (matId && nextTier.materialCost > 0) {
    const owned = mats[matId] ?? 0;
    if (owned < nextTier.materialCost) {
      const matName = UPGRADE_MATERIAL_DEFINITIONS[matId].name;
      return {
        ok: false,
        reason: `Cần ${nextTier.materialCost} ${matName} để rèn lên +${nextTier.level}.`,
        itemId: weaponId,
        nextLevel: currentLevel,
        nextHonPhach: inventory.honPhach,
        nextThanThiet: mats.than_thiet,
        nextUpgradeMaterials: mats,
        nextItemUpgrades: currentUpgrades,
      };
    }
  }
  const nextUpgradeMaterials: Record<UpgradeMaterialId, number> = {
    ...mats,
    ...(matId && nextTier.materialCost > 0
      ? { [matId]: Math.max(0, mats[matId] - nextTier.materialCost) }
      : {}),
  };
  return {
    ok: true,
    itemId: weaponId,
    nextLevel: nextTier.level,
    nextHonPhach: inventory.honPhach - nextTier.soulCost,
    nextThanThiet: nextUpgradeMaterials.than_thiet,
    nextUpgradeMaterials,
    nextItemUpgrades: {
      ...currentUpgrades,
      [weaponId]: nextTier.level,
    },
  };
}

export function forgeArmorUpgrade(
  inventory: InventoryState,
  targetArmorId?: ArmorId,
  maxLevel = MAX_UPGRADE_LEVEL,
): {
  ok: boolean;
  reason?: string;
  itemId: ArmorId;
  nextLevel: number;
  nextHonPhach: number;
  nextThanThiet: number;
  nextUpgradeMaterials: Record<UpgradeMaterialId, number>;
  nextItemUpgrades: Record<string, number>;
} {
  const armorId: ArmorId = targetArmorId ?? inventory.equippedArmor;
  const currentUpgrades = normalizeItemUpgrades(inventory);
  const currentLevel = currentUpgrades[armorId] ?? 0;
  const mats = getNormalizedUpgradeMaterials(inventory);
  if (!inventory.ownedArmors.includes(armorId)) {
    return {
      ok: false,
      reason: 'Chưa sở hữu bộ giáp trụ này để gia cố.',
      itemId: armorId,
      nextLevel: currentLevel,
      nextHonPhach: inventory.honPhach,
      nextThanThiet: mats.than_thiet,
      nextUpgradeMaterials: mats,
      nextItemUpgrades: currentUpgrades,
    };
  }
  const armorName = ARMOR_DEFINITIONS[armorId].name;
  const effectiveCap = Math.max(1, Math.min(MAX_UPGRADE_LEVEL, Math.floor(maxLevel)));
  if (currentLevel >= effectiveCap) {
    return {
      ok: false,
      reason: `${armorName} đã đạt giới hạn gia cố tại đây (+${effectiveCap}).`,
      itemId: armorId,
      nextLevel: currentLevel,
      nextHonPhach: inventory.honPhach,
      nextThanThiet: mats.than_thiet,
      nextUpgradeMaterials: mats,
      nextItemUpgrades: currentUpgrades,
    };
  }
  const nextTier = ARMOR_UPGRADE_TIERS[currentLevel + 1];
  if (inventory.honPhach < nextTier.soulCost) {
    return {
      ok: false,
      reason: `Cần ${nextTier.soulCost} Hồn Phách để gia cố lên +${nextTier.level}.`,
      itemId: armorId,
      nextLevel: currentLevel,
      nextHonPhach: inventory.honPhach,
      nextThanThiet: mats.than_thiet,
      nextUpgradeMaterials: mats,
      nextItemUpgrades: currentUpgrades,
    };
  }
  const matId = nextTier.materialId;
  if (matId && nextTier.materialCost > 0) {
    const owned = mats[matId] ?? 0;
    if (owned < nextTier.materialCost) {
      const matName = UPGRADE_MATERIAL_DEFINITIONS[matId].name;
      return {
        ok: false,
        reason: `Cần ${nextTier.materialCost} ${matName} để gia cố lên +${nextTier.level}.`,
        itemId: armorId,
        nextLevel: currentLevel,
        nextHonPhach: inventory.honPhach,
        nextThanThiet: mats.than_thiet,
        nextUpgradeMaterials: mats,
        nextItemUpgrades: currentUpgrades,
      };
    }
  }
  const nextUpgradeMaterials: Record<UpgradeMaterialId, number> = {
    ...mats,
    ...(matId && nextTier.materialCost > 0
      ? { [matId]: Math.max(0, mats[matId] - nextTier.materialCost) }
      : {}),
  };
  return {
    ok: true,
    itemId: armorId,
    nextLevel: nextTier.level,
    nextHonPhach: inventory.honPhach - nextTier.soulCost,
    nextThanThiet: nextUpgradeMaterials.than_thiet,
    nextUpgradeMaterials,
    nextItemUpgrades: {
      ...currentUpgrades,
      [armorId]: nextTier.level,
    },
  };
}

export function craftConsumableItem(
  inventory: InventoryState,
  consumableId: ConsumableId,
): {
  ok: boolean;
  reason?: string;
  nextHerbs: Record<HerbId, number>;
  nextConsumables: Record<ConsumableId, number>;
  nextHonPhach: number;
} {
  const def = CONSUMABLE_DEFINITIONS[consumableId];
  if (!isConsumableRecipeUnlocked(consumableId, inventory.unlockedRecipes ?? [])) {
    return {
      ok: false,
      reason: 'Chưa thu thập cuộn công thức để pha chế vật phẩm này.',
      nextHerbs: { ...inventory.herbs },
      nextConsumables: { ...inventory.consumables },
      nextHonPhach: inventory.honPhach,
    };
  }
  const ownedHerb = inventory.herbs[def.herbCost.herbId] ?? 0;
  if (ownedHerb < def.herbCost.qty) {
    return {
      ok: false,
      reason: 'Không đủ dược liệu để pha chế vật phẩm này.',
      nextHerbs: { ...inventory.herbs },
      nextConsumables: { ...inventory.consumables },
      nextHonPhach: inventory.honPhach,
    };
  }
  if (inventory.honPhach < def.soulCost) {
    return {
      ok: false,
      reason: `Cần ${def.soulCost} Hồn Phách để luyện chế.`,
      nextHerbs: { ...inventory.herbs },
      nextConsumables: { ...inventory.consumables },
      nextHonPhach: inventory.honPhach,
    };
  }
  return {
    ok: true,
    nextHerbs: {
      ...inventory.herbs,
      [def.herbCost.herbId]: ownedHerb - def.herbCost.qty,
    },
    nextConsumables: {
      ...inventory.consumables,
      [consumableId]: (inventory.consumables[consumableId] ?? 0) + 1,
    },
    nextHonPhach: inventory.honPhach - def.soulCost,
  };
}

export function resolveEnemyDrop(input: {
  enemyId: string;
  enemyType: EnemyType;
  isElite: boolean;
  firstQuySaiShardDropped: boolean;
  rngHerb: number;
  rngShard: number;
}): {
  herbDrop: HerbId | null;
  materialDrop: UpgradeMaterialId | null;
  markFirstQuySaiDropped: boolean;
} {
  let materialDrop: UpgradeMaterialId | null = null;
  let markFirstQuySaiDropped = false;

  if (input.enemyId === 'quy_sai_gac_cong' && !input.firstQuySaiShardDropped) {
    materialDrop = 'than_thiet';
    markFirstQuySaiDropped = true;
  } else if (input.enemyType === 'quy_sai' || input.enemyType === 'quy_sai_hac_am') {
    if (input.rngShard < SUBSEQUENT_QUY_SAI_SHARD_DROP_CHANCE) {
      // Act 1 drops ONLY Mảnh Vỡ Thần Thiết (capping Act 1 upgrades naturally at +3)
      materialDrop = 'than_thiet';
    }
  } else if (input.enemyType === 'tan_binh') {
    if (input.rngShard < 0.14) {
      materialDrop = 'khoi_than_thiet_lon';
    }
  }

  let herbDrop: HerbId | null = null;
  const herbChance = input.isElite ? 0.25 : REGULAR_ENEMY_HERB_DROP_CHANCE;
  if (input.rngHerb < herbChance) {
    if (input.enemyType === 'vong_hon' || input.enemyType === 'moc_tinh') {
      herbDrop = input.rngHerb < herbChance * 0.3 ? 'hoa_u_lan' : 'bi_ngan';
    } else if (input.enemyType === 'oan_hon') {
      herbDrop = input.rngHerb < herbChance * 0.35 ? 'hoa_u_lan' : 'bun_lanh';
    } else if (input.enemyType === 'quy_sai_hac_am' || input.enemyType === 'cung_thu_lua_den') {
      herbDrop = 'hoa_u_lan';
    } else {
      herbDrop = 'tro_tan';
    }
  }

  return {
    herbDrop,
    materialDrop,
    markFirstQuySaiDropped,
  };
}

export function canUnlockIronGate(hasLenhBai: boolean): boolean {
  return hasLenhBai;
}

export function canUnlockBridgeGate(hasChiaKhoaCauNaiHa: boolean): boolean {
  return hasChiaKhoaCauNaiHa;
}

export function canUnlockNamThienGate(hasChiaKhoaNamThienMon: boolean): boolean {
  return hasChiaKhoaNamThienMon;
}

export function getDuoBossSpeedMultiplier(phase2: boolean): number {
  return phase2 ? 1.25 : 1.0;
}

// --- MẠNH BÀ (BIẾN DỊ) PHASE 2 ENRAGE & REACTIVE ESTUS/GOURD PUNISH AI ---

export function isManhBaPhase2(hp: number, maxHp: number): boolean {
  return maxHp > 0 && hp > 0 && hp < maxHp * 0.5;
}

export function getManhBaSpeedMultiplier(hp: number, maxHp: number): number {
  return isManhBaPhase2(hp, maxHp) ? 1.2 : 1.0;
}

export function evaluateManhBaEstusPunish(
  bossState: EnemyState,
  absDistanceX: number,
  rngValue: number,
): BossMoveType | null {
  // Can only interrupt neutral idle/chase/patrol states
  if (bossState !== 'idle' && bossState !== 'chase' && bossState !== 'patrol') {
    return null;
  }
  // 75% reactive punish chance on player drinking Hồ Lô [R]!
  if (rngValue >= 0.75) {
    return null;
  }
  // Mid-range -> high-speed gap-closer ladle lunge; Long-range -> fast broth wave volley
  return absDistanceX <= 155 ? 'gap_closer_lunge' : 'soup_splash';
}

// --- DARK SOULS-STYLE PHYSICAL SOUL ORBS (3 to 8 glowing orbs summing strictly to totalSouls) ---

export function distributeSoulOrbs(totalSouls: number, orbCount?: number): number[] {
  const safeTotal = Math.max(1, Math.round(totalSouls));
  const clampedCount = Math.max(
    3,
    Math.min(8, orbCount ?? (safeTotal >= 240 ? 8 : safeTotal >= 120 ? 6 : safeTotal >= 60 ? 5 : 4)),
  );
  const base = Math.floor(safeTotal / clampedCount);
  const remainder = safeTotal - base * clampedCount;
  const values: number[] = [];
  for (let i = 0; i < clampedCount; i++) {
    values.push(base + (i < remainder ? 1 : 0));
  }
  return values;
}

// --- VERTICAL CAMERA TARGET FOR MULTI-DIMENSIONAL ZONE 2 & SUB-AREAS ---

export function computeVerticalCameraTarget(
  mapId: MapId,
  playerX: number,
  playerY: number,
): number {
  // Keep Zone 1 (X < 3550) locked cleanly at cameraY = 0 so Zone 1 framing stays 100% identical!
  if (mapId === 'main' && playerX < 3550) {
    return 0;
  }
  const desired = playerY - VIRTUAL_HEIGHT * 0.56;
  if (mapId === 'main') {
    // Zone 3 (X >= 8050): full vertical freedom from shattered Heavenly Gate (-1000) down to deep Abyssal Pits (+1400)!
    if (playerX >= 8050) {
      return Math.max(CAMERA_MIN_Y, Math.min(CAMERA_MAX_Y - VIRTUAL_HEIGHT, desired));
    }
    // Zone 2: allow climbing high above towers while keeping ground floor cleanly framed at y=0
    return Math.max(CAMERA_MIN_Y, Math.min(0, desired));
  }
  if (mapId === 'act2_tan_vien') {
    // Serene forest canopy & temple framing: allow vertical sky view during portal drop, grounded cleanly at y=0
    return Math.max(-240, Math.min(0, desired));
  }
  if (mapId === 'watchtower') {
    // Spacious 1400x1100 Watchtower (Y: 0 ceiling down to Y: 1100 foundation)
    return Math.max(0, Math.min(WATCHTOWER_HEIGHT - VIRTUAL_HEIGHT, desired));
  }
  // Wide 2200x750 Underground Crypt (Y: 0 ceiling down to Y: 750 floor foundation)
  return Math.max(0, Math.min(CRYPT_HEIGHT - VIRTUAL_HEIGHT, desired));
}

// --- SÚNG HỎA MAI (100ms FLINTLOCK GUN PARRY), BÙA HỎA NGỤC & LETHAL LIGHTNING REVERSAL ---

export interface FlintlockShotInput {
  enemyState: EnemyState;
  enemyStateTimer: number; // remaining windup seconds before attack hits
  enemyMaxPosture: number;
  baseDamage?: number;
}

export interface FlintlockShotOutcome {
  isGunParry: boolean;
  hpDamage: number;
  postureDamage: number;
  instantStagger: boolean;
}

export function resolveFlintlockShot(input: FlintlockShotInput): FlintlockShotOutcome {
  const baseDmg = input.baseDamage ?? GUN_BASE_DAMAGE;
  // Exact 100ms (0.10s) window right before the enemy's strike lands!
  const isGunParry =
    input.enemyState === 'windup' &&
    input.enemyStateTimer > 0 &&
    input.enemyStateTimer <= GUN_PARRY_WINDOW_SEC;

  if (isGunParry) {
    return {
      isGunParry: true,
      hpDamage: baseDmg,
      postureDamage: Math.max(1, Math.ceil(input.enemyMaxPosture)),
      instantStagger: true,
    };
  }

  return {
    isGunParry: false,
    hpDamage: baseDmg,
    postureDamage: 10,
    instantStagger: false,
  };
}

export function getBuaHoaNgucDamage(attributes?: PlayerAttributes): number {
  const derived = getDerivedPlayerStats(attributes);
  return Math.round(BUA_HOA_NGUC_BASE_DAMAGE * (derived.spellPowerPct / 100));
}

export function resolveLethalLightningContact(input: {
  playerOnGround: boolean;
  playerAttackingMidAir: boolean;
}): { kind: 'reversal' | 'instant_death'; bossReflectDamage: number; instantBossStagger: boolean } {
  if (!input.playerOnGround && input.playerAttackingMidAir) {
    return {
      kind: 'reversal',
      bossReflectDamage: 260,
      instantBossStagger: true,
    };
  }
  return {
    kind: 'instant_death',
    bossReflectDamage: 0,
    instantBossStagger: false,
  };
}

/**
 * Sky-Summoned Lightning Reversal (Lôi Phạt Thiên Giáng):
 * - Grounded player struck by sky bolt -> 100% lethal instant death.
 * - Airborne player (e.g. Double Jump Space x2) struck by sky bolt -> absorbs/catches the lightning
 *   and must press [J] before touching the ground to unleash Lưỡi Kiếm Sét!
 */
export function resolveSkyLightningStrike(input: {
  playerOnGround: boolean;
}): { kind: 'absorb' | 'instant_death' } {
  if (!input.playerOnGround) {
    return { kind: 'absorb' };
  }
  return { kind: 'instant_death' };
}

/**
 * Grounding check while carrying absorbed Sky-Summoned Lightning:
 * touching the ground before discharging [J] causes instant lethal electrocution!
 */
export function isLethalLightningGrounding(
  lightningChargeTimer: number,
  playerOnGround: boolean,
): boolean {
  return lightningChargeTimer > 0 && playerOnGround;
}

export function getSpellDamage(spellId: SpellId, attributes?: PlayerAttributes): number {
  const def = SPELL_DEFINITIONS[spellId] ?? SPELL_DEFINITIONS.bua_hoa_nguc;
  const derived = getDerivedPlayerStats(attributes);
  return Math.round(def.baseDamage * (derived.spellPowerPct / 100));
}

// --- BOSS SOUL ASH (TÀN TRO LINH HỒN TRÙM — DUAL USAGE) ---

export function getNormalizedBossAshes(
  inventory: InventoryState,
): Record<BossAshId, number> {
  return {
    tan_tro_manh_ba: inventory.bossAshes?.tan_tro_manh_ba ?? 0,
    tan_tro_huyet_ma: inventory.bossAshes?.tan_tro_huyet_ma ?? 0,
    tan_tro_nguu_ma: inventory.bossAshes?.tan_tro_nguu_ma ?? 0,
  };
}

export function consumeBossSoulAsh(
  inventory: InventoryState,
  ashId: BossAshId,
): {
  ok: boolean;
  reason?: string;
  gainedSouls: number;
  nextHonPhach: number;
  nextBossAshes: Record<BossAshId, number>;
} {
  const ashes = getNormalizedBossAshes(inventory);
  const owned = ashes[ashId] ?? 0;
  if (owned <= 0) {
    return {
      ok: false,
      reason: 'Không còn Tàn Tro Linh Hồn này trong túi đồ.',
      gainedSouls: 0,
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
    };
  }
  const def = BOSS_ASH_DEFINITIONS[ashId];
  return {
    ok: true,
    gainedSouls: def.soulValue,
    nextHonPhach: inventory.honPhach + def.soulValue,
    nextBossAshes: {
      ...ashes,
      [ashId]: owned - 1,
    },
  };
}

export function transmuteBossSoulAsh(
  inventory: InventoryState,
  ashId: BossAshId,
  targetKind: 'weapon' | 'spell',
): {
  ok: boolean;
  reason?: string;
  craftedId: WeaponId | SpellId;
  craftedName: string;
  nextHonPhach: number;
  nextBossAshes: Record<BossAshId, number>;
  nextOwnedWeapons: WeaponId[];
  nextOwnedSpells: SpellId[];
  nextItemUpgrades: Record<string, number>;
} {
  const recipe = BOSS_ASH_TRANSMUTATIONS[ashId];
  const ashes = getNormalizedBossAshes(inventory);
  const ownedWeapons: WeaponId[] = Array.from(
    new Set([...(inventory.ownedWeapons ?? ['huyet_linh_dao'])]),
  );
  const ownedSpells: SpellId[] = Array.from(
    new Set([
      ...(inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])),
    ]),
  );
  const upgrades = normalizeItemUpgrades(inventory);
  const craftedId = targetKind === 'weapon' ? recipe.weaponId : recipe.spellId;
  const craftedName =
    targetKind === 'weapon'
      ? WEAPON_DEFINITIONS[recipe.weaponId].name
      : SPELL_DEFINITIONS[recipe.spellId].name;

  if (targetKind === 'weapon' && ownedWeapons.includes(recipe.weaponId)) {
    return {
      ok: false,
      reason: `Ngươi đã sở hữu ${craftedName} trong túi đồ.`,
      craftedId,
      craftedName,
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
      nextOwnedWeapons: ownedWeapons,
      nextOwnedSpells: ownedSpells,
      nextItemUpgrades: upgrades,
    };
  }
  if (targetKind === 'spell' && ownedSpells.includes(recipe.spellId)) {
    return {
      ok: false,
      reason: `Ngươi đã lĩnh ngộ ${craftedName}.`,
      craftedId,
      craftedName,
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
      nextOwnedWeapons: ownedWeapons,
      nextOwnedSpells: ownedSpells,
      nextItemUpgrades: upgrades,
    };
  }
  if ((ashes[ashId] ?? 0) <= 0) {
    return {
      ok: false,
      reason: `Cần 1 ${BOSS_ASH_DEFINITIONS[ashId].name} để đúc ${craftedName}.`,
      craftedId,
      craftedName,
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
      nextOwnedWeapons: ownedWeapons,
      nextOwnedSpells: ownedSpells,
      nextItemUpgrades: upgrades,
    };
  }
  if (inventory.honPhach < recipe.soulCost) {
    return {
      ok: false,
      reason: `Cần ${recipe.soulCost} Hồn Phách để Lão Tượng Thần luyện hóa tàn tro.`,
      craftedId,
      craftedName,
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
      nextOwnedWeapons: ownedWeapons,
      nextOwnedSpells: ownedSpells,
      nextItemUpgrades: upgrades,
    };
  }

  const nextOwnedWeapons =
    targetKind === 'weapon' ? [...ownedWeapons, recipe.weaponId] : ownedWeapons;
  const nextOwnedSpells =
    targetKind === 'spell' ? [...ownedSpells, recipe.spellId] : ownedSpells;
  const nextItemUpgrades =
    targetKind === 'weapon' && upgrades[recipe.weaponId] === undefined
      ? { ...upgrades, [recipe.weaponId]: 0 }
      : upgrades;

  return {
    ok: true,
    craftedId,
    craftedName,
    nextHonPhach: inventory.honPhach - recipe.soulCost,
    nextBossAshes: {
      ...ashes,
      [ashId]: Math.max(0, (ashes[ashId] ?? 0) - 1),
    },
    nextOwnedWeapons,
    nextOwnedSpells,
    nextItemUpgrades,
  };
}

// --- ELDEN RING-STYLE YELLOW DAMAGE TRAIL ON ENEMY & BOSS HP BARS ---

export function applyEnemyDamageTrail(
  enemy: Pick<EnemyEntity, 'hp' | 'maxHp' | 'trailHp' | 'trailHoldTimer' | 'recentDamage' | 'recentDamageAlpha'>,
  damageDealt: number,
  previousHp?: number,
): void {
  const safeDamage = Math.max(0, Math.round(damageDealt));
  if (safeDamage <= 0) return;
  const prevHp = previousHp ?? Math.min(enemy.maxHp, enemy.hp + safeDamage);
  const currentTrail = enemy.trailHp ?? prevHp;
  enemy.trailHp = Math.max(currentTrail, prevHp);
  const isComboActive = (enemy.trailHoldTimer ?? 0) > 0 || (enemy.recentDamageAlpha ?? 0) > 0.05;
  enemy.recentDamage = isComboActive ? (enemy.recentDamage ?? 0) + safeDamage : safeDamage;
  enemy.trailHoldTimer = DAMAGE_TRAIL_HOLD_SEC; // Hold bright yellow bar for 0.45s
  enemy.recentDamageAlpha = 1;
}

export function stepEnemyDamageTrail(
  enemy: Pick<EnemyEntity, 'hp' | 'maxHp' | 'trailHp' | 'trailHoldTimer' | 'recentDamage' | 'recentDamageAlpha'>,
  dt: number,
): void {
  if (enemy.trailHp === undefined) {
    enemy.trailHp = enemy.hp;
  }
  if (enemy.trailHp < enemy.hp) {
    // Sync upward if boss healed (e.g. Huyết Mã bite or Phase 2 fusion)
    enemy.trailHp = enemy.hp;
  }

  if ((enemy.trailHoldTimer ?? 0) > 0) {
    enemy.trailHoldTimer = Math.max(0, (enemy.trailHoldTimer ?? 0) - dt);
    enemy.recentDamageAlpha = 1;
    return;
  }

  if (enemy.trailHp > enemy.hp) {
    const shrinkSpeed = Math.max(28, enemy.maxHp * DAMAGE_TRAIL_SHRINK_RATIO);
    enemy.trailHp = Math.max(enemy.hp, enemy.trailHp - shrinkSpeed * dt);
    const gap = Math.max(0, enemy.trailHp - enemy.hp);
    const fadeTarget = Math.min(1, gap / Math.max(12, enemy.maxHp * 0.06));
    enemy.recentDamageAlpha = Math.max(0, Math.min(enemy.recentDamageAlpha ?? 1, fadeTarget));
  } else if ((enemy.recentDamageAlpha ?? 0) > 0) {
    enemy.recentDamageAlpha = Math.max(0, (enemy.recentDamageAlpha ?? 0) - dt * 3.2);
    if (enemy.recentDamageAlpha <= 0) {
      enemy.recentDamage = 0;
    }
  }
}





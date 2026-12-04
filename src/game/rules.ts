import {
  ARMOR_DEFINITIONS,
  ARMOR_UPGRADE_TIERS,
  BASE_GOURD_CHARGES,
  BASE_MANA_REGEN_PER_SEC,
  BASE_MAX_HP,
  BASE_MAX_MANA,
  BASE_MAX_STAMINA,
  BASE_SPELL_SLOTS,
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
  FERRYMAN_PRICES,
  GOURD_BUFF_DURATION_SEC,
  GOURD_HEAL_AMOUNT,
  GOURD_MANA_RESTORE_AMOUNT,
  GOURD_POTENCY_BONUS_PER_LEVEL,
  GRAPPLE_RANGE_PX,
  GUN_BASE_DAMAGE,
  GUN_PARRY_WINDOW_SEC,
  HAC_THUY_DAMAGE_PER_SEC,
  HAC_THUY_SLOW_PENALTY,
  HEAVY_HP_MULTIPLIER,
  HEAVY_POSTURE_MULTIPLIER,
  HERB_DEFINITIONS,
  HP_PER_VIGOR,
  INFUSION_EMBER_DEFINITIONS,
  INT_SPELL_POWER_PCT,
  LAVA_BURN_HP_RATIO,
  LAVA_RESPAWN_INVULN_SEC,
  LIGHT_COMBO_DURATIONS,
  MANA_PER_INTELLIGENCE,
  MANA_REGEN_PER_INT,
  MAX_SPELL_SLOTS,
  MAX_UPGRADE_LEVEL,
  PERFECT_DODGE_POSTURE_RELIEF_RATIO,
  PERFECT_DODGE_STAMINA_GAIN,
  RANGED_WEAPON_DEFINITIONS,
  REGULAR_ENEMY_HERB_DROP_CHANCE,
  RING_DEFINITIONS,
  SPELL_DEFINITIONS,
  SPELL_ORDER,
  STAMINA_PER_ENDURANCE,
  STR_HEAVY_POSTURE_PCT,
  SUBSEQUENT_QUY_SAI_SHARD_DROP_CHANCE,
  UPGRADE_MATERIAL_DEFINITIONS,
  VIRTUAL_HEIGHT,
  WATCHTOWER_HEIGHT,
  WEAPON_DEFINITIONS,
  WEAPON_INFUSION_DEFINITIONS,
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
  InfusionEmberId,
  InventoryState,
  MapId,
  PlayerAttributes,
  RangedWeaponId,
  RecipeId,
  RingId,
  ScalingGrade,
  SpellId,
  SpiritLantern,
  StatKey,
  UpgradeMaterialId,
  WeaponId,
  WeaponInfusionId,
} from './types';

export function clampDt(rawDt: number): number {
  if (!Number.isFinite(rawDt) || rawDt < 0) return 0;
  return Math.min(rawDt, 0.05);
}

export function hasActiveBuff(buffs: ActiveBuff[], herbId: HerbId): boolean {
  return buffs.some((b) => b.herbId === herbId && b.remaining > 0);
}

export function getConsumableHerbCosts(
  def: Pick<import('./types').ConsumableDefinition, 'herbCost' | 'extraHerbCosts'>,
): Array<{ herbId: HerbId; qty: number }> {
  const combined = [def.herbCost, ...(def.extraHerbCosts ?? [])];
  const merged = new Map<HerbId, number>();
  for (const item of combined) {
    merged.set(item.herbId, (merged.get(item.herbId) ?? 0) + item.qty);
  }
  return Array.from(merged.entries()).map(([herbId, qty]) => ({ herbId, qty }));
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

export function getSpellSlotLimit(intelligence: number, spellSlotUpgrades = 0): number {
  const safeInt = Number.isFinite(intelligence) ? Math.floor(intelligence) : BASE_STAT_VALUE;
  const extraSlots = Number.isFinite(spellSlotUpgrades) ? Math.max(0, Math.floor(spellSlotUpgrades)) : 0;
  let intSlots = BASE_SPELL_SLOTS;
  if (safeInt >= 40) intSlots = 8;
  else if (safeInt >= 35) intSlots = 7;
  else if (safeInt >= 30) intSlots = 6;
  else if (safeInt >= 26) intSlots = 5;
  else if (safeInt >= 22) intSlots = 4;
  else if (safeInt >= 18) intSlots = 3;
  else if (safeInt >= 14) intSlots = 2;
  return Math.max(BASE_SPELL_SLOTS, Math.min(MAX_SPELL_SLOTS, intSlots + extraSlots));
}

export function meetsSpellRequirements(
  spellId: SpellId,
  attributes?: PlayerAttributes,
): { ok: boolean; reqInt: number; currentInt: number } {
  const def = SPELL_DEFINITIONS[spellId] ?? SPELL_DEFINITIONS.bua_hoa_nguc;
  const reqInt = def.reqInt ?? 0;
  const currentInt = attributes?.intelligence ?? BASE_STAT_VALUE;
  return {
    ok: currentInt >= reqInt,
    reqInt,
    currentInt,
  };
}

export function getSoftcappedExtraStat(rawValue: number): number {
  const safeVal = Number.isFinite(rawValue) ? rawValue : BASE_STAT_VALUE;
  const rawExtra = Math.max(0, safeVal - BASE_STAT_VALUE);
  // 100% gain up to stat 25 (15 extra pts), 50% gain from 25..40 (next 15 pts), 25% gain past 40
  const tier1 = Math.min(15, rawExtra);
  const tier2 = Math.min(15, Math.max(0, rawExtra - 15)) * 0.5;
  const tier3 = Math.max(0, rawExtra - 30) * 0.25;
  return tier1 + tier2 + tier3;
}

export function getPassiveManaRegenPerSec(
  intelligence: number,
  equippedRings?: Array<RingId | null>,
): number {
  const effInt = getSoftcappedExtraStat(intelligence);
  const baseRate = BASE_MANA_REGEN_PER_SEC + effInt * MANA_REGEN_PER_INT;
  return Math.round(baseRate * getManaRegenMultiplier(equippedRings) * 100) / 100;
}

export function getRespecTotalPoints(attributes: PlayerAttributes): number {
  return (
    Math.max(0, attributes.vigor - BASE_STAT_VALUE) +
    Math.max(0, attributes.endurance - BASE_STAT_VALUE) +
    Math.max(0, attributes.strength - BASE_STAT_VALUE) +
    Math.max(0, attributes.dexterity - BASE_STAT_VALUE) +
    Math.max(0, attributes.intelligence - BASE_STAT_VALUE)
  );
}

export function validateAndApplyRespec(
  current: PlayerAttributes,
  proposed: Omit<PlayerAttributes, 'level'>,
): { ok: boolean; reason?: string; nextAttributes: PlayerAttributes } {
  const totalBudget = getRespecTotalPoints(current);
  const keys: StatKey[] = ['vigor', 'endurance', 'strength', 'dexterity', 'intelligence'];
  let spent = 0;
  for (const k of keys) {
    const val = Math.floor(proposed[k]);
    if (!Number.isFinite(val) || val < BASE_STAT_VALUE) {
      return {
        ok: false,
        reason: 'Mỗi căn cốt không thể thấp hơn mức căn bản.',
        nextAttributes: { ...current },
      };
    }
    spent += val - BASE_STAT_VALUE;
  }
  if (spent !== totalBudget) {
    return {
      ok: false,
      reason:
        spent < totalBudget
          ? `Vẫn còn ${totalBudget - spent} điểm căn cốt chưa phân bổ.`
          : 'Điểm căn cốt vượt quá cấp độ hiện tại.',
      nextAttributes: { ...current },
    };
  }
  return {
    ok: true,
    nextAttributes: {
      level: current.level,
      vigor: Math.floor(proposed.vigor),
      endurance: Math.floor(proposed.endurance),
      strength: Math.floor(proposed.strength),
      dexterity: Math.floor(proposed.dexterity),
      intelligence: Math.floor(proposed.intelligence),
    },
  };
}

export function sortSpellsByCanonicalOrder(spells: readonly SpellId[]): SpellId[] {
  const unique = Array.from(new Set(spells));
  return unique.sort((a, b) => SPELL_ORDER.indexOf(a) - SPELL_ORDER.indexOf(b));
}

export function syncEquippedSpells(input: {
  ownedSpells: readonly SpellId[];
  equippedSpells?: readonly SpellId[] | null;
  equippedSpell?: SpellId | null;
  intelligence: number;
  spellSlotUpgrades?: number;
}): {
  equippedSpells: SpellId[];
  equippedSpell: SpellId | null;
  maxSlots: number;
} {
  const maxSlots = getSpellSlotLimit(input.intelligence, input.spellSlotUpgrades ?? 0);
  const owned = sortSpellsByCanonicalOrder(input.ownedSpells);
  if (owned.length === 0) {
    return { equippedSpells: [], equippedSpell: null, maxSlots };
  }
  const rawEquipped = Array.isArray(input.equippedSpells)
    ? input.equippedSpells.filter((s): s is SpellId => owned.includes(s))
    : [];
  const merged = Array.from(new Set(rawEquipped));
  if (input.equippedSpell && owned.includes(input.equippedSpell) && !merged.includes(input.equippedSpell)) {
    merged.unshift(input.equippedSpell);
  }
  if (merged.length === 0) {
    merged.push(owned[0]);
  }
  const clamped = sortSpellsByCanonicalOrder(merged.slice(0, maxSlots));
  const active: SpellId | null =
    input.equippedSpell && clamped.includes(input.equippedSpell)
      ? input.equippedSpell
      : (clamped[0] ?? null);
  return {
    equippedSpells: clamped,
    equippedSpell: active,
    maxSlots,
  };
}

export function equipSpellInMemorySlots(input: {
  ownedSpells: readonly SpellId[];
  equippedSpells?: readonly SpellId[] | null;
  equippedSpell?: SpellId | null;
  spellId: SpellId;
  intelligence: number;
  spellSlotUpgrades?: number;
}): {
  ok: boolean;
  equippedSpells: SpellId[];
  equippedSpell: SpellId | null;
  maxSlots: number;
  action: 'activated' | 'added' | 'replaced' | 'denied';
} {
  const synced = syncEquippedSpells(input);
  if (!input.ownedSpells.includes(input.spellId)) {
    return { ...synced, ok: false, action: 'denied' };
  }
  if (synced.equippedSpells.includes(input.spellId)) {
    return {
      ok: true,
      equippedSpells: synced.equippedSpells,
      equippedSpell: input.spellId,
      maxSlots: synced.maxSlots,
      action: 'activated',
    };
  }
  if (synced.equippedSpells.length < synced.maxSlots) {
    const next = sortSpellsByCanonicalOrder([...synced.equippedSpells, input.spellId]);
    return {
      ok: true,
      equippedSpells: next,
      equippedSpell: input.spellId,
      maxSlots: synced.maxSlots,
      action: 'added',
    };
  }
  // All slots full: replace currently active spell slot (or last slot)
  const nextList = [...synced.equippedSpells];
  const replaceIdx =
    synced.equippedSpell !== null ? nextList.indexOf(synced.equippedSpell) : nextList.length - 1;
  nextList[replaceIdx >= 0 ? replaceIdx : nextList.length - 1] = input.spellId;
  return {
    ok: true,
    equippedSpells: sortSpellsByCanonicalOrder(nextList),
    equippedSpell: input.spellId,
    maxSlots: synced.maxSlots,
    action: 'replaced',
  };
}

export function unequipSpellFromMemorySlots(input: {
  ownedSpells: readonly SpellId[];
  equippedSpells?: readonly SpellId[] | null;
  equippedSpell?: SpellId | null;
  spellId: SpellId;
  intelligence: number;
  spellSlotUpgrades?: number;
}): {
  ok: boolean;
  equippedSpells: SpellId[];
  equippedSpell: SpellId | null;
  maxSlots: number;
} {
  const synced = syncEquippedSpells(input);
  if (!synced.equippedSpells.includes(input.spellId) || synced.equippedSpells.length <= 1) {
    return { ...synced, ok: false };
  }
  const remaining = synced.equippedSpells.filter((s) => s !== input.spellId);
  const nextActive =
    synced.equippedSpell === input.spellId ? (remaining[0] ?? null) : synced.equippedSpell;
  return {
    ok: true,
    equippedSpells: remaining,
    equippedSpell: nextActive,
    maxSlots: synced.maxSlots,
  };
}

export function cycleEquippedSpell(
  equippedSpells: readonly SpellId[],
  currentSpell: SpellId | null,
): SpellId | null {
  const ordered = sortSpellsByCanonicalOrder(equippedSpells);
  if (ordered.length === 0) return null;
  if (!currentSpell) return ordered[0];
  const idx = ordered.indexOf(currentSpell);
  if (idx === -1) return ordered[0];
  return ordered[(idx + 1) % ordered.length];
}

export function getDerivedPlayerStats(
  attributes?: PlayerAttributes,
  spellSlotUpgrades = 0,
) {
  const vigor = attributes?.vigor ?? BASE_STAT_VALUE;
  const endurance = attributes?.endurance ?? BASE_STAT_VALUE;
  const strength = attributes?.strength ?? BASE_STAT_VALUE;
  const dexterity = attributes?.dexterity ?? BASE_STAT_VALUE;
  const intelligence = attributes?.intelligence ?? BASE_STAT_VALUE;

  const extraVig = getSoftcappedExtraStat(vigor);
  const extraEnd = getSoftcappedExtraStat(endurance);
  const extraStr = getSoftcappedExtraStat(strength);
  const extraDex = getSoftcappedExtraStat(dexterity);
  const extraInt = getSoftcappedExtraStat(intelligence);

  return {
    maxHp: Math.round(BASE_MAX_HP + extraVig * HP_PER_VIGOR),
    maxStamina: Math.round(BASE_MAX_STAMINA + extraEnd * STAMINA_PER_ENDURANCE),
    maxMana: Math.round(BASE_MAX_MANA + extraInt * MANA_PER_INTELLIGENCE),
    linhLucRegenPerSec: Math.round((BASE_MANA_REGEN_PER_SEC + extraInt * MANA_REGEN_PER_INT) * 100) / 100,
    heavyDamageMult: Number((1 + extraStr * STR_HEAVY_POSTURE_PCT).toFixed(4)),
    postureDamageMult: Number((1 + extraStr * STR_HEAVY_POSTURE_PCT).toFixed(4)),
    // Cap attack-speed scaling at +28% so 180ms Parry timing and combo animations never break at high DEX
    lightSpeedMult: Number(Math.min(1.28, 1 + extraDex * DEX_LIGHT_SPEED_PCT).toFixed(4)),
    staggerCritMult: Number((1.4 + extraDex * DEX_STAGGER_CRIT_PCT).toFixed(4)),
    spellPowerPct: Math.round(100 + extraInt * INT_SPELL_POWER_PCT),
    spellSlots: getSpellSlotLimit(intelligence, spellSlotUpgrades),
  };
}

export function getCharacterStatSheet(
  attributes: PlayerAttributes,
  weaponLevel = 0,
  spellSlotUpgrades = 0,
) {
  const derived = getDerivedPlayerStats(attributes, spellSlotUpgrades);
  const weapon = getWeaponStats(weaponLevel);
  return {
    maxHp: derived.maxHp,
    maxStamina: derived.maxStamina,
    maxMana: derived.maxMana,
    linhLucRegenPerSec: derived.linhLucRegenPerSec,
    physicalAttack: Math.round(weapon.heavyHp * derived.heavyDamageMult),
    postureBreak: Math.round(weapon.heavyPosture * derived.postureDamageMult),
    attackSpeedPct: Math.round(derived.lightSpeedMult * 100),
    spellPowerPct: derived.spellPowerPct,
    spellAttack: Math.round(BUA_HOA_NGUC_BASE_DAMAGE * (derived.spellPowerPct / 100)),
    spellSlots: derived.spellSlots,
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

const SCALING_GRADE_LADDER: readonly ScalingGrade[] = ['E', 'D', 'C', 'B', 'A', 'S'];

export function getScalingGradeFactor(grade?: ScalingGrade): number {
  switch (grade) {
    case 'S':
      return 0.044;
    case 'A':
      return 0.034;
    case 'B':
      return 0.024;
    case 'C':
      return 0.015;
    case 'D':
      return 0.008;
    case 'E':
      return 0.003;
    default:
      return 0;
  }
}

function advanceScalingGrade(
  baseGrade: ScalingGrade | undefined,
  maxGrade: ScalingGrade | undefined,
  weaponLevel: number,
  thresholdLevel: number,
): ScalingGrade {
  const base = baseGrade ?? 'C';
  if (base === '-' || !maxGrade || maxGrade === '-') return base;
  const baseIdx = SCALING_GRADE_LADDER.indexOf(base);
  const maxIdx = SCALING_GRADE_LADDER.indexOf(maxGrade);
  if (baseIdx < 0 || maxIdx <= baseIdx) return base;
  const lv = Math.max(0, Math.floor(weaponLevel));
  if (lv < thresholdLevel) return base;
  const span = maxIdx - baseIdx;
  if (span === 1) return maxGrade;
  const progress = Math.min(1, (lv - thresholdLevel + 1) / Math.max(1, MAX_UPGRADE_LEVEL - thresholdLevel + 1));
  const step = Math.max(1, Math.round(span * progress));
  return SCALING_GRADE_LADDER[Math.min(maxIdx, baseIdx + step)];
}

export function getEffectiveWeaponScaling(
  weaponId: WeaponId,
  weaponLevel = 0,
  infusion: WeaponInfusionId = 'none',
): { scaleStr: ScalingGrade; scaleDex: ScalingGrade; scaleInt: ScalingGrade } {
  const def = WEAPON_DEFINITIONS[weaponId] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const baseStr = def.scaleStr ?? 'C';
  const baseDex = def.scaleDex ?? 'C';
  const baseInt = def.scaleInt ?? '-';
  const strThreshold = baseStr === 'E' ? 6 : 4;
  const dexThreshold = baseDex === 'E' ? 6 : 7;
  const intThreshold = baseInt === 'E' ? 6 : 5;
  let scaleStr = advanceScalingGrade(baseStr, def.maxScaleStr, weaponLevel, strThreshold);
  let scaleDex = advanceScalingGrade(baseDex, def.maxScaleDex, weaponLevel, dexThreshold);
  let scaleInt = advanceScalingGrade(baseInt, def.maxScaleInt, weaponLevel, intThreshold);
  if (infusion === 'huyen_minh') {
    // Khảm Huyền Minh converts standard weapons into potent INT-scaling mage blades
    const stepDown = (g: ScalingGrade): ScalingGrade => {
      if (g === '-' || g === 'E') return g;
      const idx = SCALING_GRADE_LADDER.indexOf(g);
      return idx > 0 ? SCALING_GRADE_LADDER[Math.max(0, idx - 2)] : 'E';
    };
    scaleStr = stepDown(scaleStr);
    scaleDex = stepDown(scaleDex);
    scaleInt = weaponLevel >= 6 ? 'S' : 'A';
  }
  return { scaleStr, scaleDex, scaleInt };
}

export const BASE_WEAPON_DISPLAY_ATTACK = 26.25;

export function getWeaponBaseAttack(weaponId: WeaponId, weaponLevel = 0): number {
  const def = WEAPON_DEFINITIONS[weaponId] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const stats = getWeaponStats(weaponLevel);
  const effectiveHpMult =
    weaponId === 'huyet_linh_dao' ? 1 + (stats.hpMult - 1) * 0.68 : stats.hpMult;
  return Math.max(1, Math.round(BASE_WEAPON_DISPLAY_ATTACK * effectiveHpMult * def.damageMult));
}

export function meetsWeaponRequirements(
  weaponId: WeaponId,
  attributes?: PlayerAttributes,
): { ok: boolean; reqStr: number; reqDex: number; reqInt: number } {
  const def = WEAPON_DEFINITIONS[weaponId] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const reqStr = def.reqStr ?? BASE_STAT_VALUE;
  const reqDex = def.reqDex ?? BASE_STAT_VALUE;
  const reqInt = def.reqInt ?? BASE_STAT_VALUE;
  const str = attributes?.strength ?? BASE_STAT_VALUE;
  const dex = attributes?.dexterity ?? BASE_STAT_VALUE;
  const intel = attributes?.intelligence ?? BASE_STAT_VALUE;
  return {
    ok: str >= reqStr && dex >= reqDex && intel >= reqInt,
    reqStr,
    reqDex,
    reqInt,
  };
}

export function meetsRangedRequirements(
  rangedId: RangedWeaponId,
  attributes?: PlayerAttributes,
): { ok: boolean; reqStr: number; reqDex: number } {
  const def = RANGED_WEAPON_DEFINITIONS[rangedId] ?? RANGED_WEAPON_DEFINITIONS.sung_hoa_mai;
  const str = attributes?.strength ?? BASE_STAT_VALUE;
  const dex = attributes?.dexterity ?? BASE_STAT_VALUE;
  return {
    ok: str >= def.reqStr && dex >= def.reqDex,
    reqStr: def.reqStr,
    reqDex: def.reqDex,
  };
}

export function getWeaponStatScalingMult(
  weaponId: WeaponId,
  attributes?: PlayerAttributes,
  weaponLevel = 0,
  infusion: WeaponInfusionId = 'none',
): number {
  if (!attributes) return 1.0;
  const eff = getEffectiveWeaponScaling(weaponId, weaponLevel, infusion);
  const extraStr = getSoftcappedExtraStat(attributes.strength);
  const extraDex = getSoftcappedExtraStat(attributes.dexterity);
  const extraInt = getSoftcappedExtraStat(attributes.intelligence);
  const bonus =
    extraStr * getScalingGradeFactor(eff.scaleStr) +
    extraDex * getScalingGradeFactor(eff.scaleDex) +
    extraInt * getScalingGradeFactor(eff.scaleInt);
  const req = meetsWeaponRequirements(weaponId, attributes);
  const mult = (1 + bonus) * (req.ok ? 1.0 : 0.1);
  return Number(mult.toFixed(3));
}

export function getRangedShotDamage(
  rangedId: RangedWeaponId,
  attributes?: PlayerAttributes,
): { damage: number; postureDamage: number; meetsReq: boolean } {
  const def = RANGED_WEAPON_DEFINITIONS[rangedId] ?? RANGED_WEAPON_DEFINITIONS.sung_hoa_mai;
  if (!attributes) {
    return {
      damage: def.baseDamage,
      postureDamage: def.postureDamage,
      meetsReq: true,
    };
  }
  const extraStr = getSoftcappedExtraStat(attributes.strength);
  const extraDex = getSoftcappedExtraStat(attributes.dexterity);
  const extraInt = getSoftcappedExtraStat(attributes.intelligence);
  const bonus =
    extraStr * getScalingGradeFactor(def.scaleStr) +
    extraDex * getScalingGradeFactor(def.scaleDex) +
    extraInt * getScalingGradeFactor(def.scaleInt);
  const req = meetsRangedRequirements(rangedId, attributes);
  const mult = (1 + bonus) * (req.ok ? 1.0 : 0.65);
  return {
    damage: Math.max(1, Math.round(def.baseDamage * mult)),
    postureDamage: Math.max(1, Math.round(def.postureDamage * (req.ok ? 1 + bonus * 0.55 : 0.7))),
    meetsReq: req.ok,
  };
}

export function getLightComboDuration(
  comboStep: 1 | 2 | 3,
  attributes?: PlayerAttributes,
  equippedWeapon?: WeaponId,
): number {
  const { lightSpeedMult } = getDerivedPlayerStats(attributes);
  const weaponSpeed = equippedWeapon
    ? (WEAPON_DEFINITIONS[equippedWeapon]?.speedMult ?? 1.0)
    : 1.0;
  const reqPenalty =
    equippedWeapon && attributes && !meetsWeaponRequirements(equippedWeapon, attributes).ok
      ? 1.22
      : 1.0;
  const base = LIGHT_COMBO_DURATIONS[comboStep];
  const combinedSpeed = Math.max(0.65, Math.min(1.65, lightSpeedMult * weaponSpeed));
  return Number(((base / combinedSpeed) * reqPenalty).toFixed(3));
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

export function hasEquippedRing(
  equippedRings: Array<RingId | null> | undefined,
  ringId: RingId,
): boolean {
  return Boolean(equippedRings && equippedRings.includes(ringId));
}

export function getMaxHpWithRings(
  baseMaxHp: number,
  equippedRings?: Array<RingId | null>,
): number {
  return hasEquippedRing(equippedRings, 'nhan_ho_tam_dong_co')
    ? Math.round(baseMaxHp * 1.1)
    : baseMaxHp;
}

export function getSoulGainMultiplier(equippedRings?: Array<RingId | null>): number {
  let mult = 1.0;
  if (hasEquippedRing(equippedRings, 'nhan_hut_hon_bach_ngoc')) mult *= 1.15;
  if (hasEquippedRing(equippedRings, 'nhan_chien_hon_tan_vien')) mult *= 1.18;
  return Number(mult.toFixed(3));
}

export function getKillStaminaRestore(equippedRings?: Array<RingId | null>): number {
  return hasEquippedRing(equippedRings, 'nhan_chien_hon_tan_vien') ? 16 : 0;
}

export function getDeflectWindowSec(equippedRings?: Array<RingId | null>): number {
  return hasEquippedRing(equippedRings, 'bua_tam_nhan_phan_don')
    ? DEFLECT_WINDOW_SEC + 0.035
    : DEFLECT_WINDOW_SEC;
}

export function getDeflectStaminaRestore(equippedRings?: Array<RingId | null>): number {
  return hasEquippedRing(equippedRings, 'bua_tam_nhan_phan_don') ? 12 : 0;
}

export function getDeflectManaRestore(equippedRings?: Array<RingId | null>): number {
  return hasEquippedRing(equippedRings, 'nhan_hoa_am_ngoc_bich') ? 12 : 0;
}

export function getDeflectPostureBonusMultiplier(equippedRings?: Array<RingId | null>): number {
  return hasEquippedRing(equippedRings, 'nhan_hoa_am_ngoc_bich') ? 1.35 : 1.0;
}

export function getManaRegenMultiplier(equippedRings?: Array<RingId | null>): number {
  return hasEquippedRing(equippedRings, 'ngoc_boi_long_vuong') ? 1.25 : 1.0;
}

export function getBurnResistanceMultiplier(equippedRings?: Array<RingId | null>): number {
  const hoaTinh = hasEquippedRing(equippedRings, 'hoa_tinh_ngoc_boi') ? 0.55 : 1.0;
  const hoMenh = hasEquippedRing(equippedRings, 'ho_menh_tran_son') ? 0.7 : 1.0;
  return Number((hoaTinh * hoMenh).toFixed(4));
}

export function getFireSpellRingMultiplier(
  spellId: SpellId,
  equippedRings?: Array<RingId | null>,
): number {
  const isFireSpell =
    spellId === 'bua_hoa_nguc' ||
    spellId === 'hoa_nguc_xung_kich' ||
    spellId === 'hoa_vu_ho_than_chu' ||
    spellId === 'liet_hoa_bao_phu';
  return isFireSpell && hasEquippedRing(equippedRings, 'hoa_tinh_ngoc_boi') ? 1.22 : 1.0;
}

export function getArmorStats(
  armorLevel: number,
  equippedArmor: ArmorId = 'chien_bao_lam_son',
) {
  const idx = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Math.floor(armorLevel)));
  const tier = ARMOR_UPGRADE_TIERS[idx];
  const def = ARMOR_DEFINITIONS[equippedArmor] ?? ARMOR_DEFINITIONS.chien_bao_lam_son;
  const damageReduction = Math.min(0.6, Number((tier.damageReduction + def.baseDamageReduction).toFixed(2)));
  const mudResistance = Math.min(0.75, Number((tier.mudResistance + def.baseMudResistance).toFixed(2)));
  const corrosionResistance = Math.min(0.85, Number((def.corrosionResistance ?? 0).toFixed(2)));
  return {
    level: idx,
    armorId: def.id,
    armorName: def.name,
    weightClass: def.weightClass,
    enduranceRequired: def.enduranceRequired,
    damageReduction,
    mudResistance,
    corrosionResistance,
    staminaRegenBonus: def.staminaRegenBonus ?? 0,
    dodgeDurationMult: def.dodgeDurationMult ?? 1,
    postureResistance: def.postureResistance ?? 0,
    moveSpeedMult: def.moveSpeedMult ?? 1,
    armorNote:
      def.id === 'giap_vai_day_hanh_gia'
        ? 'Giáp vải đay nhẹ nhàng, khơi thông hơi thở hồi Thể Lực và nới rộng bước lướt né'
        : def.id === 'giap_da_tho_san_nui_tan'
          ? 'Giáp da thợ săn Ba Vì, bền chắc trước chướng khí cùng độc nước Hắc Thủy'
          : def.id === 'giap_sat_tuan_dinh_hau_le'
            ? 'Giáp lân phiến Hậu Lê, phòng thủ cân bằng và giữ vững Thế Đỡ trong cận chiến'
            : def.id === 'trong_giap_ho_ve_den_tan'
              ? 'Trọng giáp hộ vệ Đền Tản kiên cố như bàn thạch, chống choáng vượt trội song nặng nề bước chân'
              : def.id === 'giap_sat_tran_nam'
                ? 'Trọng giáp thiết trụ phương Nam, trầm nặng và kiên cố trước tà khí Vong Xuyên'
                : def.id === 'giap_vay_giao_long'
                  ? 'Khinh giáp vảy giao long, đẩy lùi mạnh mẽ độc tính ăn mòn Hắc Thủy và nhẹ bước trên đầm sâu'
                  : tier.armorNote,
  };
}

export function getMaxGourdCharges(inventory: Pick<InventoryState, 'gourdChargeUpgrades'>): number {
  return BASE_GOURD_CHARGES + Math.max(0, Math.floor(inventory.gourdChargeUpgrades ?? 0));
}

export function getGourdHealAmount(inventory: Pick<InventoryState, 'gourdPotencyUpgrades'>): number {
  return GOURD_HEAL_AMOUNT + Math.max(0, Math.floor(inventory.gourdPotencyUpgrades ?? 0)) * GOURD_POTENCY_BONUS_PER_LEVEL;
}

export function upgradeGourdChargesInInventory(inventory: InventoryState): {
  ok: boolean;
  reason?: string;
  nextInventory: InventoryState;
  nextMaxCharges: number;
} {
  const shards = inventory.manhBauRuou ?? 0;
  if (shards < 1) {
    return {
      ok: false,
      reason: 'Không có Mảnh Bầu Rượu để cường hóa dung lượng Bình Hồ Lô.',
      nextInventory: inventory,
      nextMaxCharges: getMaxGourdCharges(inventory),
    };
  }
  const nextUpgrades = (inventory.gourdChargeUpgrades ?? 0) + 1;
  const nextInventory: InventoryState = {
    ...inventory,
    manhBauRuou: shards - 1,
    gourdChargeUpgrades: nextUpgrades,
  };
  return {
    ok: true,
    nextInventory,
    nextMaxCharges: getMaxGourdCharges(nextInventory),
  };
}

export function upgradeGourdPotencyInInventory(inventory: InventoryState): {
  ok: boolean;
  reason?: string;
  nextInventory: InventoryState;
  nextHealAmount: number;
} {
  const seeds = inventory.hatGiongCoThu ?? 0;
  if (seeds < 1) {
    return {
      ok: false,
      reason: 'Không có Hạt Giống Cổ Thụ để tăng dược tính Bình Hồ Lô.',
      nextInventory: inventory,
      nextHealAmount: getGourdHealAmount(inventory),
    };
  }
  const nextUpgrades = (inventory.gourdPotencyUpgrades ?? 0) + 1;
  const nextInventory: InventoryState = {
    ...inventory,
    hatGiongCoThu: seeds - 1,
    gourdPotencyUpgrades: nextUpgrades,
  };
  return {
    ok: true,
    nextInventory,
    nextHealAmount: getGourdHealAmount(nextInventory),
  };
}

export function getPlayerAttackDamage(
  comboStep: 1 | 2 | 3,
  activeBuffs: ActiveBuff[],
  isHeavy = false,
  weaponLevel = 0,
  attributes?: PlayerAttributes,
  equippedWeapon: WeaponId = 'huyet_linh_dao',
  equippedRings?: Array<RingId | null>,
  weaponInfusion: WeaponInfusionId = 'none',
): number {
  const stats = getWeaponStats(weaponLevel);
  const wDef = WEAPON_DEFINITIONS[equippedWeapon] ?? WEAPON_DEFINITIONS.huyet_linh_dao;
  const derived = getDerivedPlayerStats(attributes);
  const statScale = getWeaponStatScalingMult(equippedWeapon, attributes, weaponLevel, weaponInfusion);
  const baseByStep: Record<1 | 2 | 3, number> = {
    1: stats.combo1,
    2: stats.combo2,
    3: stats.combo3,
  };
  const starterGrowthScale =
    equippedWeapon === 'huyet_linh_dao'
      ? (1 + (stats.hpMult - 1) * 0.68) / Math.max(0.01, stats.hpMult)
      : 1;
  const base =
    (isHeavy ? stats.heavyHp * derived.heavyDamageMult : baseByStep[comboStep]) *
    wDef.damageMult *
    starterGrowthScale *
    statScale;
  const biNganMult = hasActiveBuff(activeBuffs, 'bi_ngan') ? 1.2 : 1.0;
  const huyetKhiMult = activeBuffs.some(
    (b) => b.remaining > 0 && (b.effectId === 'huyet_khi_tan' || (b.physicalAttackMult ?? 1) > 1),
  )
    ? Math.max(
        1,
        ...activeBuffs
          .filter((b) => b.remaining > 0 && (b.effectId === 'huyet_khi_tan' || (b.physicalAttackMult ?? 1) > 1))
          .map((b) => b.physicalAttackMult ?? 1.25),
      )
    : 1.0;
  const ringPhysicalMult = hasEquippedRing(equippedRings, 'nhan_cuong_luc_son_than') ? 1.12 : 1.0;
  const ringHeavyTramThuy =
    isHeavy && hasEquippedRing(equippedRings, 'an_do_doc_tram_thuy') ? 1.12 : 1.0;
  const ringHeavyTranSon =
    isHeavy && hasEquippedRing(equippedRings, 'ho_menh_tran_son') ? 1.14 : 1.0;
  return Math.max(
    1,
    Math.round(base * biNganMult * huyetKhiMult * ringPhysicalMult * ringHeavyTramThuy * ringHeavyTranSon),
  );
}

export function getDashStaminaMultiplier(equippedArmor: ArmorId = 'chien_bao_lam_son'): number {
  const baseDr = ARMOR_DEFINITIONS[equippedArmor]?.baseDamageReduction ?? 0.08;
  // Light Armor (baseDamageReduction <= 0.14) reduces dash [Shift] stamina cost by 20%
  return baseDr <= 0.14 ? 0.8 : 1.0;
}

export function getStaminaRegenMultiplier(
  activeBuffs: ActiveBuff[],
  blackFireBurnTimer = 0,
  equippedArmor: ArmorId = 'chien_bao_lam_son',
): number {
  const troTanMult = activeBuffs.some(
    (b) => b.remaining > 0 && b.herbId === 'tro_tan',
  )
    ? 1.5
    : 1.0;
  const cuongCanMult = activeBuffs.some(
    (b) => b.remaining > 0 && (b.effectId === 'linh_dan_cuong_can' || (b.staminaRegenMult ?? 1) > 1),
  )
    ? Math.max(
        1,
        ...activeBuffs
          .filter((b) => b.remaining > 0 && (b.staminaRegenMult ?? 1) > 1)
          .map((b) => b.staminaRegenMult ?? 1.35),
      )
    : 1.0;
  const buffMult = Math.max(troTanMult, cuongCanMult);
  const armorDef = ARMOR_DEFINITIONS[equippedArmor];
  const armorBonus = armorDef?.staminaRegenBonus ?? 0;
  // Light Armor (baseDamageReduction <= 0.14) grants +15% stamina regen identity bonus
  const lightArmorRegenBonus = (armorDef?.baseDamageReduction ?? 0.08) <= 0.14 ? 0.15 : 0;
  const burnMult = blackFireBurnTimer > 0 ? BLACK_FIRE_STAMINA_MULT : 1.0;
  return Number((buffMult * (1 + armorBonus + lightArmorRegenBonus) * burnMult).toFixed(4));
}

export function getPostureRecoveryMultiplier(
  activeBuffs: ActiveBuff[],
  equippedRings?: Array<RingId | null>,
): number {
  const matDangMult = hasActiveBuff(activeBuffs, 'mat_dang') ? 1.25 : 1.0;
  const huyetKhiMult = activeBuffs.some(
    (b) => b.remaining > 0 && (b.effectId === 'huyet_khi_tan' || (b.postureRecoveryMult ?? 1) > 1),
  )
    ? Math.max(
        1,
        ...activeBuffs
          .filter((b) => b.remaining > 0 && (b.postureRecoveryMult ?? 1) > 1)
          .map((b) => b.postureRecoveryMult ?? 1.35),
      )
    : 1.0;
  const ringMult = hasEquippedRing(equippedRings, 'ngoc_boi_thanh_am') ? 1.38 : 1.0;
  return Number((matDangMult * huyetKhiMult * ringMult).toFixed(4));
}

export function hasPoiseProtection(activeBuffs: ActiveBuff[]): boolean {
  return activeBuffs.some(
    (b) =>
      b.remaining > 0 &&
      (Boolean(b.poiseProtection) ||
        b.effectId === 'kim_cang_phu' ||
        b.effectId === 'thiet_bo_sam_phu' ||
        (b.herbId === 'tro_tan' && b.effectId !== 'dan_hoan_hoi_khi')),
  );
}

export function getBuffMoveSpeedMultiplier(activeBuffs: ActiveBuff[]): number {
  let best = 1.0;
  for (const b of activeBuffs) {
    if (b.remaining > 0 && b.moveSpeedMult && b.moveSpeedMult > best) {
      best = b.moveSpeedMult;
    }
  }
  return best;
}

export function getBuffDodgeAgilityMultiplier(activeBuffs: ActiveBuff[]): number {
  let best = 1.0;
  for (const b of activeBuffs) {
    if (b.remaining > 0 && b.dodgeAgilityMult && b.dodgeAgilityMult > best) {
      best = b.dodgeAgilityMult;
    }
  }
  return best;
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
  equippedRings?: Array<RingId | null>;
  damageElement?: 'physical' | 'water' | 'lightning' | 'fire';
  unblockable?: boolean; // True for Red Kanji Perilous attacks (cannot be deflected or guarded!)
  playerInAttackWindup?: boolean; // True during player melee/heavy windups for Heavy Armor Poise
  playerHasHyperArmor?: boolean; // True during active swing frames of slow heavy weapons (speedMult <= 0.90)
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
  const buffPostureMult = input.activeBuffs.reduce(
    (mult, b) => (b.remaining > 0 && b.postureDamageMult ? mult * b.postureDamageMult : mult),
    1.0,
  );
  const armor = getArmorStats(input.armorLevel ?? 0, input.equippedArmor ?? 'chien_bao_lam_son');
  const postureMitigation =
    mudReduction * buffPostureMult * Math.max(0.5, 1 - armor.postureResistance);
  const defenseDelta = input.activeBuffs.reduce(
    (sum, b) => (b.remaining > 0 && b.physicalDefenseDelta ? sum + b.physicalDefenseDelta : sum),
    0,
  );
  const elementalMult =
    (input.damageElement === 'water' || input.damageElement === 'lightning') &&
    hasEquippedRing(input.equippedRings, 'ngoc_boi_long_vuong')
      ? 0.65
      : input.damageElement === 'fire'
        ? getBurnResistanceMultiplier(input.equippedRings)
        : 1.0;
  const incomingScale = Math.max(0.05, (1 - armor.damageReduction - defenseDelta) * elementalMult);
  const reducedDamage = Math.max(1, Math.round(input.damage * incomingScale));
  const deflectWindow = getDeflectWindowSec(input.equippedRings);
  const deflectStaminaGain = getDeflectStaminaRestore(input.equippedRings);

  // Perilous Red Kanji attacks bypass both Deflect and Guard completely!
  if (!input.unblockable && input.isGuarding && input.deflectTimer <= deflectWindow) {
    // Perfect deflect within 200ms (+35ms with Bùa Tâm Nhãn Phản Đòn): zero HP loss, massive posture damage to enemy
    const selfPosture = Math.round(input.postureDamage * 0.25 * postureMitigation);
    const deflectPostureBonus = getDeflectPostureBonusMultiplier(input.equippedRings);
    return {
      kind: 'perfect_deflect',
      hpLoss: 0,
      playerPostureGain: selfPosture,
      playerPostureRelief: 0,
      enemyPostureDamage: Math.round(input.postureDamage * 1.65 * deflectPostureBonus),
      staminaLoss: 6,
      staminaGain: deflectStaminaGain,
      interruptsPlayer: false,
    };
  }

  if (!input.unblockable && input.isGuarding) {
    // Normal block/mistimed guard: absorbs HP, costs stamina & substantial self posture
    const selfPosture = Math.round(input.postureDamage * 0.9 * postureMitigation);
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

  // Direct hit — Heavy Armor (baseDamageReduction >= 0.22) grants Poise so light hits do not interrupt attack windups,
  // and slow Heavy Weapons (speedMult <= 0.90) grant Hyper Armor during active Heavy Attack [U] swings!
  const armorDef = ARMOR_DEFINITIONS[input.equippedArmor ?? 'chien_bao_lam_son'];
  const isHeavyArmor = (armorDef?.baseDamageReduction ?? 0) >= 0.22;
  const heavyArmorPoise =
    (isHeavyArmor && input.postureDamage <= 26 && (input.playerInAttackWindup || armor.postureResistance >= 0.25)) ||
    (armor.postureResistance >= 0.35 && input.postureDamage <= 22);
  const hyperArmorPoise = Boolean(input.playerHasHyperArmor);
  const poiseProtected =
    (hasPoiseProtection(input.activeBuffs) || heavyArmorPoise || hyperArmorPoise) && !input.unblockable;
  return {
    kind: 'hit',
    hpLoss: reducedDamage,
    playerPostureGain: Math.round(input.postureDamage * 0.6 * postureMitigation),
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
  weaponInfusion?: WeaponInfusionId;
  equippedRings?: Array<RingId | null>;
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
    input.equippedRings,
    input.weaponInfusion ?? 'none',
  );
  const basePosture = isHeavy
    ? wStats.heavyPosture
    : input.comboStep === 3
      ? Math.round(22 * wStats.postureMult)
      : wStats.lightPosture;
  const ringPostureMult = hasEquippedRing(input.equippedRings, 'nhan_cuong_luc_son_than') ? 1.15 : 1.0;
  const reqOk = input.attributes
    ? meetsWeaponRequirements(equippedWeapon, input.attributes).ok
    : true;
  const clumsyPostureMult = reqOk ? 1.0 : 0.25;
  const fullPosture = Math.round(
    basePosture * derived.postureDamageMult * wDef.postureMult * ringPostureMult * clumsyPostureMult,
  );

  if (input.enemyStaggered) {
    // Golden 2.8s Stagger window: uncontested full combo & heavy attack punish (scales with DEX!)
    return {
      hpDamage: Math.max(1, Math.round(fullDamage * derived.staggerCritMult)),
      postureDamage: 0,
      wasBlocked: false,
    };
  }
  if (input.enemyGuarding) {
    // Quỷ Sai blocks light slashes heavily, while Heavy Attack still hammers Posture!
    if (isHeavy) {
      return {
        hpDamage: Math.max(reqOk ? 12 : 1, Math.round(fullDamage * 0.45)),
        postureDamage: Math.round(fullPosture * 0.85),
        wasBlocked: true,
      };
    }
    return {
      hpDamage: Math.max(reqOk ? 3 : 1, Math.round(fullDamage * 0.2)),
      postureDamage: Math.round(
        (input.comboStep === 3 ? 11 : 6) *
          derived.postureDamageMult *
          wDef.postureMult *
          ringPostureMult *
          clumsyPostureMult,
      ),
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
  const hasManaFlower = selected.includes('hoa_u_lan') || selected.includes('thuy_lien_den');
  const nextMana = hasManaFlower ? Math.min(maxMana, mana + GOURD_MANA_RESTORE_AMOUNT) : mana;
  const manaRestored = Math.max(0, nextMana - mana);
  const newBuffs: ActiveBuff[] = selected.map((herbId) => ({
    herbId,
    remaining: GOURD_BUFF_DURATION_SEC,
    duration: GOURD_BUFF_DURATION_SEC,
    ...(herbId === 're_da_ngan_nam' ? { staminaRegenMult: 1.25 } : {}),
    ...(herbId === 'suong_mu_thao' ? { spellDamageMult: 1.12 } : {}),
    ...(herbId === 'huyet_duong_xi' ? { physicalAttackMult: 1.12 } : {}),
    ...(herbId === 'thao_duoc_bach_cot' ? { postureRecoveryMult: 1.25 } : {}),
  }));
  return {
    consumed: true,
    nextHp,
    nextMana,
    manaRestored,
    nextCharges: gourdCharges - 1,
    newBuffs,
    curesDebuffs: selected.includes('mat_dang') || selected.includes('thao_duoc_bach_cot'),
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
    than_hong_ngan_nam: mats?.than_hong_ngan_nam ?? 0,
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
  const costs = getConsumableHerbCosts(def);
  for (const cost of costs) {
    const ownedHerb = inventory.herbs[cost.herbId] ?? 0;
    if (ownedHerb < cost.qty) {
      return {
        ok: false,
        reason: 'Không đủ dược liệu để pha chế vật phẩm này.',
        nextHerbs: { ...inventory.herbs },
        nextConsumables: { ...inventory.consumables },
        nextHonPhach: inventory.honPhach,
      };
    }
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
  const nextHerbs: Record<HerbId, number> = { ...inventory.herbs };
  for (const cost of costs) {
    nextHerbs[cost.herbId] = Math.max(0, (nextHerbs[cost.herbId] ?? 0) - cost.qty);
  }
  return {
    ok: true,
    nextHerbs,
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
  } else if (input.enemyType === 'linh_thuy_binh' || input.enemyType === 'tuong_dam_tau') {
    if (input.rngShard < 0.18) {
      materialDrop = 'khoi_than_thiet_lon';
    }
  }

  let herbDrop: HerbId | null = null;
  const isZone3SwampEnemy =
    input.enemyType === 'tuong_dam_tau' ||
    input.enemyType === 'xa_thu_ngon_coc' ||
    input.enemyType === 'giao_long_con';
  const herbChance = isZone3SwampEnemy ? 0.2 : REGULAR_ENEMY_HERB_DROP_CHANCE;
  if (input.rngHerb < herbChance) {
    if (input.enemyType === 'vong_hon' || input.enemyType === 'oan_hon' || input.enemyType === 'cung_thu' || input.enemyType === 'quy_sai' || input.enemyType === 'quy_sai_hac_am') {
      // Act 1 biome drop: Hoa U Lan (weighted primary) + classic Act 1 herbs
      herbDrop = 'hoa_u_lan';
    } else if (
      input.enemyType === 'moc_tinh' ||
      input.enemyType === 'tan_binh' ||
      input.enemyType === 'cung_thu_lua_den'
    ) {
      // Act 2 Zone 1 (Rừng Tản Viên): Rễ Đa Ngàn Năm & Huyết Dương Xỉ
      herbDrop = input.rngHerb < herbChance * 0.5 ? 're_da_ngan_nam' : 'huyet_duong_xi';
    } else if (
      input.enemyType === 'linh_thuy_binh' ||
      input.enemyType === 'thuy_quy_phuc_kich' ||
      input.enemyType === 'phu_thuy_suong_mu' ||
      isZone3SwampEnemy
    ) {
      // Act 2 Zones 2–3 (Cánh Đồng Trầm Thủy / Đầm Lầy Bạch Đằng): Thủy Liên Đen & Sương Mù Thảo
      herbDrop = input.rngHerb < herbChance * 0.5 ? 'thuy_lien_den' : 'suong_mu_thao';
    } else if (
      input.enemyType === 'tan_quan_hoa_mai' ||
      input.enemyType === 'phao_thu_sa_doa' ||
      input.enemyType === 'thiet_giap_cam_ve'
    ) {
      // Act 3 Zones 1–2: Hoa U Lan & Rễ Đa Ngàn Năm
      herbDrop = input.rngHerb < herbChance * 0.5 ? 'hoa_u_lan' : 're_da_ngan_nam';
    } else {
      herbDrop = 'hoa_u_lan';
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
  if (mapId === 'act2_tram_thuy') {
    // Sunken Floodplains & Bell Tower summit framing: smooth upward view on bell tower & high belfry alcove, grounded at y=0
    return Math.max(-205, Math.min(0, desired));
  }
  if (mapId === 'act2_bach_dang') {
    // 3-Tier Bạch Đằng Swamp & Thủy Cung Arena: smooth vertical framing from broken crow's-nest masts down to deep root caverns
    return Math.max(-215, Math.min(18, desired));
  }
  if (mapId === 'act2_thach_cam_dong') {
    // Vaulted underground limestone cavern: crystal ceiling visible while keeping cavern floor crisp at y=0
    return Math.max(-96, Math.min(0, desired));
  }
  if (mapId === 'act2_rung_thieng') {
    // 3-Tier Scorched Ancient Forest: high giant banyan canopies (-185) down to subterranean ember root caverns (+115)
    return Math.max(-185, Math.min(115, desired));
  }
  if (mapId === 'act2_dinh_tan_vien') {
    // Ascending mountain path from Chân Dốc Tản Viên (Y=480) up to Thượng Điện Tế Trời (Y=120)
    return Math.max(-180, Math.min(340, desired));
  }
  if (mapId === 'act3_thon_nho') {
    // Descending mountain trail from Y=140 down to Thôn Nhỏ Đầu Thành (Y=440)
    return Math.max(-40, Math.min(280, desired));
  }
  if (mapId === 'act3_ngoai_vi') {
    // Multi-tier trenches (Y=352), bastions (Y=148), and Cổ Loa approach (Y=300)
    return Math.max(-140, Math.min(140, desired));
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
  scaledPostureDamage?: number;
  canGunParry?: boolean;
}

export interface FlintlockShotOutcome {
  isGunParry: boolean;
  isCounterShot: boolean;
  hpDamage: number;
  postureDamage: number;
  instantStagger: boolean;
}

export function resolveFlintlockShot(input: FlintlockShotInput): FlintlockShotOutcome {
  const baseDmg = input.baseDamage ?? GUN_BASE_DAMAGE;
  const basePosture = input.scaledPostureDamage ?? 16;
  const parryAllowed = input.canGunParry ?? true;
  // Exact 100ms (0.10s) window right before the enemy's strike lands — ONLY allowed for starter Súng Hỏa Mai!
  const isGunParry =
    parryAllowed &&
    input.enemyState === 'windup' &&
    input.enemyStateTimer > 0 &&
    input.enemyStateTimer <= GUN_PARRY_WINDOW_SEC;

  if (isGunParry) {
    return {
      isGunParry: true,
      isCounterShot: true,
      hpDamage: Math.round(baseDmg * 1.25),
      postureDamage: Math.max(1, Math.ceil(input.enemyMaxPosture)),
      instantStagger: true,
    };
  }

  // Counter-shot (hitting enemy mid-windup or mid-attack outside the 100ms parry window): bonus Posture impact!
  const isCounterShot = input.enemyState === 'windup' || input.enemyState === 'attack';
  return {
    isGunParry: false,
    isCounterShot,
    hpDamage: isCounterShot ? Math.round(baseDmg * 1.2) : baseDmg,
    postureDamage: isCounterShot ? Math.round(basePosture * 1.85) + 18 : basePosture,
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

export function getSpellDamage(
  spellId: SpellId,
  attributes?: PlayerAttributes,
  activeBuffs: ActiveBuff[] = [],
  equippedRings?: Array<RingId | null>,
): number {
  const def = SPELL_DEFINITIONS[spellId] ?? SPELL_DEFINITIONS.bua_hoa_nguc;
  const derived = getDerivedPlayerStats(attributes);
  const spellBuffMult = activeBuffs.some(
    (b) => b.remaining > 0 && (b.effectId === 'tu_linh_dan' || (b.spellDamageMult ?? 1) > 1),
  )
    ? Math.max(
        1,
        ...activeBuffs
          .filter((b) => b.remaining > 0 && (b.spellDamageMult ?? 1) > 1)
          .map((b) => b.spellDamageMult ?? 1.2),
      )
    : 1.0;
  const folkSpellRingMult = hasEquippedRing(equippedRings, 'ngoc_boi_thanh_am') ? 1.22 : 1.0;
  const fireSpellRingMult = getFireSpellRingMultiplier(spellId, equippedRings);
  return Math.round(
    def.baseDamage *
      (derived.spellPowerPct / 100) *
      spellBuffMult *
      folkSpellRingMult *
      fireSpellRingMult,
  );
}

// --- BOSS SOUL ASH (TÀN TRO LINH HỒN TRÙM — DUAL USAGE) ---

export function getNormalizedBossAshes(
  inventory: InventoryState,
): Record<BossAshId, number> {
  return {
    tan_tro_manh_ba: inventory.bossAshes?.tan_tro_manh_ba ?? 0,
    tan_tro_huyet_ma: inventory.bossAshes?.tan_tro_huyet_ma ?? 0,
    tan_tro_nguu_ma: inventory.bossAshes?.tan_tro_nguu_ma ?? 0,
    tan_tro_thuy_tinh: inventory.bossAshes?.tan_tro_thuy_tinh ?? 0,
    tan_tro_moc_vuong: inventory.bossAshes?.tan_tro_moc_vuong ?? 0,
    tan_tro_son_tinh: inventory.bossAshes?.tan_tro_son_tinh ?? 0,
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
  const gainedSouls = def?.soulValue ?? 1800;
  return {
    ok: true,
    gainedSouls,
    nextHonPhach: inventory.honPhach + gainedSouls,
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
  nextUpgradeMaterials: Record<UpgradeMaterialId, number>;
  nextOwnedWeapons: WeaponId[];
  nextOwnedSpells: SpellId[];
  nextItemUpgrades: Record<string, number>;
} {
  const recipe = BOSS_ASH_TRANSMUTATIONS[ashId];
  const ashes = getNormalizedBossAshes(inventory);
  const mats = getNormalizedUpgradeMaterials(inventory);
  const ownedWeapons: WeaponId[] = Array.from(
    new Set([...(inventory.ownedWeapons ?? ['huyet_linh_dao'])]),
  );
  const ownedSpells: SpellId[] = Array.from(
    new Set([
      ...(inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])),
    ]),
  );
  const upgrades = normalizeItemUpgrades(inventory);
  if (!recipe) {
    return {
      ok: false,
      reason: 'Tàn tro này ẩn chứa cổ linh chưa thể luyện hóa tại lò rèn hiện tại.',
      craftedId: 'huyet_linh_dao',
      craftedName: BOSS_ASH_DEFINITIONS[ashId]?.name ?? 'Tàn Tro Linh Hồn',
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
      nextUpgradeMaterials: mats,
      nextOwnedWeapons: ownedWeapons,
      nextOwnedSpells: ownedSpells,
      nextItemUpgrades: upgrades,
    };
  }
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
      nextUpgradeMaterials: mats,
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
      nextUpgradeMaterials: mats,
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
      nextUpgradeMaterials: mats,
      nextOwnedWeapons: ownedWeapons,
      nextOwnedSpells: ownedSpells,
      nextItemUpgrades: upgrades,
    };
  }
  if ((mats.than_hong_ngan_nam ?? 0) < 1) {
    return {
      ok: false,
      reason:
        'Cần 1 Than Hồng Ngàn Năm (chỉ tìm thấy tại Hồi IV – Hồi V) để Lão Tượng Thần luyện hóa Tàn Tro Linh Hồn.',
      craftedId,
      craftedName,
      nextHonPhach: inventory.honPhach,
      nextBossAshes: ashes,
      nextUpgradeMaterials: mats,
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
      nextUpgradeMaterials: mats,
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
    nextUpgradeMaterials: {
      ...mats,
      than_hong_ngan_nam: Math.max(0, (mats.than_hong_ngan_nam ?? 0) - 1),
    },
    nextOwnedWeapons,
    nextOwnedSpells,
    nextItemUpgrades,
  };
}

// --- LÃO TƯỢNG THẦN WEAPON SHOP (MUA BINH KHÍ) ---

export function buyShopWeapon(
  inventory: InventoryState,
  weaponId: WeaponId,
): {
  ok: boolean;
  reason?: string;
  nextHonPhach: number;
  nextOwnedWeapons: WeaponId[];
  nextItemUpgrades: Record<string, number>;
} {
  const def = WEAPON_DEFINITIONS[weaponId];
  const owned: WeaponId[] = Array.from(
    new Set([...(inventory.ownedWeapons ?? ['huyet_linh_dao'])]),
  );
  const upgrades = normalizeItemUpgrades(inventory);
  if (!def || typeof def.price !== 'number') {
    return {
      ok: false,
      reason: 'Binh khí này không được bày bán tại lò rèn.',
      nextHonPhach: inventory.honPhach,
      nextOwnedWeapons: owned,
      nextItemUpgrades: upgrades,
    };
  }
  if (owned.includes(weaponId)) {
    return {
      ok: false,
      reason: `Ngươi đã sở hữu ${def.name} trong hành trang.`,
      nextHonPhach: inventory.honPhach,
      nextOwnedWeapons: owned,
      nextItemUpgrades: upgrades,
    };
  }
  if (inventory.honPhach < def.price) {
    return {
      ok: false,
      reason: `Cần ${def.price.toLocaleString('vi-VN')} Hồn Phách để mua ${def.name}.`,
      nextHonPhach: inventory.honPhach,
      nextOwnedWeapons: owned,
      nextItemUpgrades: upgrades,
    };
  }
  return {
    ok: true,
    nextHonPhach: inventory.honPhach - def.price,
    nextOwnedWeapons: [...owned, weaponId],
    nextItemUpgrades: {
      ...upgrades,
      [weaponId]: upgrades[weaponId] ?? 0,
    },
  };
}

export function buyShopRangedWeapon(
  inventory: InventoryState,
  rangedId: RangedWeaponId,
): {
  ok: boolean;
  reason?: string;
  nextHonPhach: number;
  nextOwnedRanged: RangedWeaponId[];
} {
  const def = RANGED_WEAPON_DEFINITIONS[rangedId];
  const owned: RangedWeaponId[] = Array.from(
    new Set([
      ...(inventory.ownedRangedWeapons ?? []),
      ...(inventory.hasSungHoaMai ? (['sung_hoa_mai'] as RangedWeaponId[]) : []),
    ]),
  );
  if (!def || typeof def.price !== 'number') {
    return {
      ok: false,
      reason: 'Binh khí viễn chiến này không được bày bán.',
      nextHonPhach: inventory.honPhach,
      nextOwnedRanged: owned,
    };
  }
  if (owned.includes(rangedId)) {
    return {
      ok: false,
      reason: `Ngươi đã sở hữu ${def.name} trong hành trang.`,
      nextHonPhach: inventory.honPhach,
      nextOwnedRanged: owned,
    };
  }
  if (inventory.honPhach < def.price) {
    return {
      ok: false,
      reason: `Cần ${def.price.toLocaleString('vi-VN')} Hồn Phách để mua ${def.name}.`,
      nextHonPhach: inventory.honPhach,
      nextOwnedRanged: owned,
    };
  }
  return {
    ok: true,
    nextHonPhach: inventory.honPhach - def.price,
    nextOwnedRanged: [...owned, rangedId],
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

// --- ACT 2 ZONE 2: HẮC THỦY CORROSION MITIGATION & LÃO LÁI ĐÒ MÙ MERCHANT ---

export function computeHacThuyEffects(input: {
  inHacThuy: boolean;
  resistTimer: number;
  equippedArmor: ArmorId;
  hasThuyHanhPhu: boolean;
  equippedRings?: Array<RingId | null>;
}): { corroded: boolean; moveSpeedMult: number; damagePerSec: number } {
  if (!input.inHacThuy) {
    return { corroded: false, moveSpeedMult: 1, damagePerSec: 0 };
  }
  const hasThuyHanhActive =
    input.equippedRings !== undefined
      ? hasEquippedRing(input.equippedRings, 'thuy_hanh_phu')
      : input.hasThuyHanhPhu;
  const slowPenalty = hasThuyHanhActive
    ? HAC_THUY_SLOW_PENALTY * 0.5
    : HAC_THUY_SLOW_PENALTY;
  const moveSpeedMult = Math.max(0.4, 1 - slowPenalty);
  const armorDef = ARMOR_DEFINITIONS[input.equippedArmor] ?? ARMOR_DEFINITIONS.chien_bao_lam_son;
  const armorResist = armorDef.corrosionResistance ?? 0;
  const ringResist =
    (hasEquippedRing(input.equippedRings, 'an_do_doc_tram_thuy') ? 0.25 : 0) +
    (hasEquippedRing(input.equippedRings, 'ngoc_boi_long_vuong') ? 0.35 : 0);
  const baseResist = Math.min(0.95, armorResist + ringResist);
  if (input.resistTimer > 0) {
    // +80% Hắc Thủy / Poison resistance for 45s (stacks cleanly with armor & rings; cures Ăn Mòn status!)
    const totalResist = Math.min(1, 0.8 + baseResist);
    const mitigatedDmg = Number((HAC_THUY_DAMAGE_PER_SEC * (1 - totalResist)).toFixed(2));
    return { corroded: false, moveSpeedMult, damagePerSec: mitigatedDmg };
  }
  const damagePerSec = Number((HAC_THUY_DAMAGE_PER_SEC * (1 - baseResist)).toFixed(2));
  return { corroded: true, moveSpeedMult, damagePerSec };
}

export function buyShopArmor(
  inventory: InventoryState,
  armorId: ArmorId,
  defeatedBosses?: readonly string[],
): {
  ok: boolean;
  reason?: string;
  cost: number;
  nextHonPhach: number;
  nextOwnedArmors: ArmorId[];
  nextItemUpgrades: Record<string, number>;
} {
  const def = ARMOR_DEFINITIONS[armorId];
  const cost = def?.price ?? 0;
  const owned = [...inventory.ownedArmors];
  if (!def || cost <= 0) {
    return {
      ok: false,
      reason: 'Giáp trụ này không bày bán tại Lò Rèn',
      cost: 0,
      nextHonPhach: inventory.honPhach,
      nextOwnedArmors: owned,
      nextItemUpgrades: { ...inventory.itemUpgrades },
    };
  }
  if (def.requiredBoss && !(defeatedBosses ?? []).includes(def.requiredBoss)) {
    return {
      ok: false,
      reason: 'Cần lập chiến công hạ gục vị Trùm tương ứng để Lão Tượng Thần rèn bộ chiến giáp này',
      cost,
      nextHonPhach: inventory.honPhach,
      nextOwnedArmors: owned,
      nextItemUpgrades: { ...inventory.itemUpgrades },
    };
  }
  if (owned.includes(armorId)) {
    return {
      ok: false,
      reason: 'Bạn đã sở hữu bộ giáp trụ này rồi',
      cost,
      nextHonPhach: inventory.honPhach,
      nextOwnedArmors: owned,
      nextItemUpgrades: { ...inventory.itemUpgrades },
    };
  }
  if (inventory.honPhach < cost) {
    return {
      ok: false,
      reason: `Cần ${cost} Hồn Phách để mua ${def.name}`,
      cost,
      nextHonPhach: inventory.honPhach,
      nextOwnedArmors: owned,
      nextItemUpgrades: { ...inventory.itemUpgrades },
    };
  }
  return {
    ok: true,
    cost,
    nextHonPhach: inventory.honPhach - cost,
    nextOwnedArmors: [...owned, armorId],
    nextItemUpgrades: {
      ...inventory.itemUpgrades,
      [armorId]: inventory.itemUpgrades?.[armorId] ?? 0,
    },
  };
}

export function buyShopRing(
  inventory: InventoryState,
  ringId: RingId,
): {
  ok: boolean;
  reason?: string;
  cost: number;
  nextHonPhach: number;
  nextOwnedRings: RingId[];
} {
  const def = RING_DEFINITIONS[ringId];
  const cost = def?.price ?? 0;
  const owned = [...(inventory.ownedRings ?? [])];
  if (!def || cost <= 0) {
    return {
      ok: false,
      reason: 'Vật phẩm hộ mệnh này không bày bán tại Lò Rèn',
      cost: 0,
      nextHonPhach: inventory.honPhach,
      nextOwnedRings: owned,
    };
  }
  if (owned.includes(ringId)) {
    return {
      ok: false,
      reason: 'Bạn đã sở hữu Nhẫn / Bùa hộ mệnh này rồi',
      cost,
      nextHonPhach: inventory.honPhach,
      nextOwnedRings: owned,
    };
  }
  if (inventory.honPhach < cost) {
    return {
      ok: false,
      reason: `Cần ${cost} Hồn Phách để mua ${def.name}`,
      cost,
      nextHonPhach: inventory.honPhach,
      nextOwnedRings: owned,
    };
  }
  return {
    ok: true,
    cost,
    nextHonPhach: inventory.honPhach - cost,
    nextOwnedRings: [...owned, ringId],
  };
}

export function equipRingInSlot(
  inventory: InventoryState,
  ringId: RingId,
  slotIndex: 0 | 1,
): {
  ok: boolean;
  reason?: string;
  nextEquippedRings: Array<RingId | null>;
} {
  const current: Array<RingId | null> = [
    inventory.equippedRings?.[0] ?? null,
    inventory.equippedRings?.[1] ?? null,
  ];
  if (!inventory.ringSlotsUnlocked) {
    return {
      ok: false,
      reason: 'Chưa Mở Khóa — Hãy Trò Chuyện với Lão Tượng Thần tại Đền Tản Viên',
      nextEquippedRings: current,
    };
  }
  if (!(inventory.ownedRings ?? []).includes(ringId)) {
    return {
      ok: false,
      reason: 'Chưa sở hữu Nhẫn / Bùa hộ mệnh này',
      nextEquippedRings: current,
    };
  }
  const otherSlot: 0 | 1 = slotIndex === 0 ? 1 : 0;
  if (current[otherSlot] === ringId) {
    return {
      ok: false,
      reason: 'Không thể đeo trùng cùng một món Nhẫn / Bùa ở cả hai ô!',
      nextEquippedRings: current,
    };
  }
  const next: Array<RingId | null> = [...current];
  next[slotIndex] = ringId;
  return {
    ok: true,
    nextEquippedRings: next,
  };
}

export function unequipRingSlot(
  inventory: InventoryState,
  slotIndex: 0 | 1,
): Array<RingId | null> {
  const next: Array<RingId | null> = [
    inventory.equippedRings?.[0] ?? null,
    inventory.equippedRings?.[1] ?? null,
  ];
  next[slotIndex] = null;
  return next;
}

export type FerrymanGoodId = 'dan_giai_doc_hac_thuy' | 'hoa_u_lan' | 'giap_vay_giao_long';

export function buyFerrymanItem(
  inventory: InventoryState,
  goodId: FerrymanGoodId,
): { ok: boolean; nextInventory: InventoryState; cost: number; message: string } {
  const cost = FERRYMAN_PRICES[goodId];
  if (goodId === 'giap_vay_giao_long' && inventory.ownedArmors.includes('giap_vay_giao_long')) {
    return {
      ok: false,
      nextInventory: inventory,
      cost,
      message: 'Ngươi đã sở hữu Giáp Vảy Giao Long rồi.',
    };
  }
  if (inventory.honPhach < cost) {
    return {
      ok: false,
      nextInventory: inventory,
      cost,
      message: `Không đủ Hồn Phách (cần ${cost} Hồn Phách).`,
    };
  }

  const nextInventory: InventoryState = {
    ...inventory,
    honPhach: inventory.honPhach - cost,
    herbs: { ...inventory.herbs },
    consumables: { ...inventory.consumables },
    ownedArmors: [...inventory.ownedArmors],
  };

  if (goodId === 'dan_giai_doc_hac_thuy') {
    nextInventory.consumables.dan_giai_doc_hac_thuy =
      (nextInventory.consumables.dan_giai_doc_hac_thuy ?? 0) + 1;
    return {
      ok: true,
      nextInventory,
      cost,
      message: 'Đã mua 1x Đan Giải Độc Hắc Thủy.',
    };
  }
  if (goodId === 'hoa_u_lan') {
    nextInventory.herbs.hoa_u_lan = (nextInventory.herbs.hoa_u_lan ?? 0) + 1;
    return {
      ok: true,
      nextInventory,
      cost,
      message: 'Đã mua 1x Hoa U Lan.',
    };
  }
  nextInventory.ownedArmors.push('giap_vay_giao_long');
  return {
    ok: true,
    nextInventory,
    cost,
    message: 'Đã mua Giáp Vảy Giao Long — đẩy lùi độc tính ăn mòn của dòng Hắc Thủy!',
  };
}

// --- ELEMENTAL INFUSION & WEAKNESS MATRIX (HỎA / LÔI / HÀN / XUẤT HUYẾT / TRẤN MA) ---

export function getWeaponInfusion(
  inventory: Pick<InventoryState, 'weaponInfusions'>,
  weaponId: WeaponId,
): WeaponInfusionId {
  return inventory.weaponInfusions?.[weaponId] ?? 'none';
}

export interface ElementalMatchupResult {
  damageMult: number;
  postureMult: number;
  relation: 'weak' | 'neutral' | 'resist';
  procLabel: string | null;
  burnSec?: number;
  slowSec?: number;
  bleedBuild?: number;
  frostBuild?: number;
  shockVulnSec?: number;
  accentColor: string;
}

export function isFireVulnerableEnemy(enemyType: EnemyType): boolean {
  // Thảo Mộc & Huyết Nhục enemies take heightened burn & stagger from Bùa Hỏa Ngục
  return (
    enemyType === 'moc_tinh' ||
    enemyType === 'moc_tinh_kho_heo' ||
    enemyType === 'yeu_cay_gai_doc' ||
    enemyType === 'moc_vuong' ||
    enemyType === 'xa_thu_ngon_coc' ||
    enemyType === 'tan_binh' ||
    enemyType === 'tan_binh_hoa_nguc' ||
    enemyType === 'cung_thu' ||
    enemyType === 'tran_hac_thuy' ||
    enemyType === 'giao_long_con' ||
    enemyType === 'tuong_dam_tau' ||
    enemyType === 'hac_linh_lang' ||
    enemyType === 'nguu_dau'
  );
}

export function getEnemyTaxonomy(enemyType: EnemyType): 'thao_moc' | 'giap_kim' | 'am_linh' | 'huyet_nhuc' {
  if (
    enemyType === 'moc_tinh' ||
    enemyType === 'moc_tinh_kho_heo' ||
    enemyType === 'yeu_cay_gai_doc' ||
    enemyType === 'moc_vuong'
  ) {
    return 'thao_moc';
  }
  if (
    enemyType === 'thach_linh_ho_ve' ||
    enemyType === 'linh_gac_lang_mo' ||
    enemyType === 'ly_thiet_y' ||
    enemyType === 'thach_binh' ||
    enemyType === 'hac_thach_dai_tuong' ||
    enemyType === 'son_tinh' ||
    enemyType === 'thiet_giap_cam_ve' ||
    enemyType === 'thiet_giap_thu_thanh'
  ) {
    return 'giap_kim';
  }
  if (
    enemyType === 'vong_hon' ||
    enemyType === 'oan_hon' ||
    enemyType === 'oan_hon_kiem_si' ||
    enemyType === 'phu_thuy_suong_mu' ||
    enemyType === 'mac_thanh_am' ||
    enemyType === 'quy_sai' ||
    enemyType === 'quy_sai_hac_am' ||
    enemyType === 'nguu_dau' ||
    enemyType === 'ma_dien' ||
    enemyType === 'dao_si_sa_doa' ||
    enemyType === 'son_yeu_gio_den'
  ) {
    return 'am_linh';
  }
  // Includes 'hac_linh_lang', 'tan_quan_hoa_mai', 'phao_thu_sa_doa', 'doi_truong_hoa_mai', 'le_thanh_ha' and other flesh beasts/soldiers
  return 'huyet_nhuc';
}

export function isBleedImmuneEnemy(enemyType: EnemyType): boolean {
  return getEnemyTaxonomy(enemyType) !== 'huyet_nhuc';
}

export function getBossDamageNegation(enemyType: EnemyType): number {
  switch (enemyType) {
    case 'manh_ba':
    case 'huyet_ma':
      return 0.1;
    case 'nguu_dau':
    case 'ma_dien':
      return 0.14;
    case 'tran_hac_thuy':
      return 0.16;
    case 'mac_thanh_am':
      return 0.18;
    case 'thuy_tinh':
      return 0.22;
    case 'chu_xich_viem':
      return 0.2;
    case 'ly_thiet_y':
      return 0.21;
    case 'moc_vuong':
      return 0.24;
    case 'hac_thach_dai_tuong':
      return 0.22;
    case 'son_tinh':
      return 0.26;
    case 'doi_truong_hoa_mai':
      return 0.16;
    case 'thiet_giap_thu_thanh':
      return 0.24;
    case 'le_thanh_ha':
      return 0.14;
    default:
      return 0;
  }
}

export function isFleshLivingEnemy(enemyType: EnemyType): boolean {
  return !isBleedImmuneEnemy(enemyType);
}

export function isSpiritOrUndeadEnemy(enemyType: EnemyType): boolean {
  // Âm Linh, Oan Hồn & cõi âm tà ma banished fiercely by Trấn Tà Chu Sa Chú
  return (
    enemyType === 'vong_hon' ||
    enemyType === 'oan_hon' ||
    enemyType === 'oan_hon_kiem_si' ||
    enemyType === 'phu_thuy_suong_mu' ||
    enemyType === 'quy_sai' ||
    enemyType === 'quy_sai_hac_am' ||
    enemyType === 'manh_ba' ||
    enemyType === 'nguu_dau' ||
    enemyType === 'ma_dien' ||
    enemyType === 'huyet_ma' ||
    enemyType === 'dao_si_sa_doa' ||
    enemyType === 'son_yeu_gio_den'
  );
}

export function resolveElementalMatchup(
  infusion: WeaponInfusionId,
  enemyType: EnemyType,
  isHeavy: boolean,
  enemyInWater = false,
): ElementalMatchupResult {
  if (infusion === 'none') {
    return {
      damageMult: 1,
      postureMult: 1,
      relation: 'neutral',
      procLabel: null,
      accentColor: '#f8fafc',
    };
  }

  switch (infusion) {
    case 'hoa': {
      if (enemyType === 'thuy_tinh') {
        // Thủy Tinh đứng giữa Hắc Thủy kháng mạnh Hỏa khí (0.4x) và miễn nhiễm Thiêu Đốt
        return {
          damageMult: 0.4,
          postureMult: 0.6,
          relation: 'resist',
          procLabel: 'KHÁNG HỎA!',
          burnSec: 0,
          accentColor: '#38bdf8',
        };
      }
      if (enemyType === 'chu_xich_viem' || enemyType === 'ly_thiet_y') {
        return {
          damageMult: 0.52,
          postureMult: 0.72,
          relation: 'resist',
          procLabel: 'KHÁNG HỎA!',
          burnSec: 0,
          accentColor: '#fb923c',
        };
      }
      if (enemyType === 'son_tinh') {
        return {
          damageMult: 1.32,
          postureMult: 1.25,
          relation: 'weak',
          procLabel: 'HỎA PHÁ THẠCH!',
          burnSec: isHeavy ? 4.0 : 2.8,
          accentColor: '#fb923c',
        };
      }
      const dryWoodWeak =
        enemyType === 'moc_tinh_kho_heo' ||
        enemyType === 'yeu_cay_gai_doc' ||
        enemyType === 'moc_vuong';
      if (dryWoodWeak) {
        return {
          damageMult: 1.55,
          postureMult: 1.35,
          relation: 'weak',
          procLabel: 'CHÁY RỤI!',
          burnSec: isHeavy ? 5.2 : 4.2,
          accentColor: '#ff7b29',
        };
      }
      const weak =
        enemyType === 'moc_tinh' ||
        enemyType === 'xa_thu_ngon_coc' ||
        enemyType === 'tan_binh' ||
        enemyType === 'cung_thu';
      const resist =
        enemyType === 'giao_long_con' ||
        enemyType === 'huyet_ma' ||
        enemyType === 'tan_binh_hoa_nguc' ||
        enemyType === 'linh_gac_lang_mo';
      return {
        damageMult: weak ? 1.32 : resist ? 0.72 : 1.1,
        postureMult: weak ? 1.18 : 1.04,
        relation: weak ? 'weak' : resist ? 'resist' : 'neutral',
        procLabel: weak ? 'KHẮC CHẾ HỎA!' : 'THIÊU ĐỐT',
        burnSec: isHeavy ? 3.2 : 2.2,
        accentColor: '#fb923c',
      };
    }
    case 'huyen_minh': {
      const tax = getEnemyTaxonomy(enemyType);
      const weak = tax === 'giap_kim' || tax === 'am_linh';
      return {
        damageMult: weak ? 1.26 : 1.12,
        postureMult: weak ? 1.16 : 1.06,
        relation: weak ? 'weak' : 'neutral',
        procLabel: weak ? 'HUYỀN MINH XUYÊN GIÁP!' : null,
        slowSec: isHeavy ? 2.2 : 1.2,
        frostBuild: isHeavy ? 18 : 10,
        accentColor: '#7dd3fc',
      };
    }
    case 'loi': {
      if (enemyType === 'son_tinh') {
        return {
          damageMult: 1.0,
          postureMult: 1.0,
          relation: 'neutral',
          procLabel: null,
          accentColor: '#fde047',
        };
      }
      const weak =
        enemyType === 'thuy_tinh' ||
        enemyType === 'giao_long_con' ||
        enemyType === 'tuong_dam_tau' ||
        enemyType === 'linh_thuy_binh' ||
        enemyType === 'thuy_quy_phuc_kich' ||
        enemyType === 'tran_hac_thuy' ||
        enemyType === 'thach_linh_ho_ve' ||
        enemyType === 'linh_gac_lang_mo' ||
        enemyType === 'ly_thiet_y';
      const woodResist =
        enemyType === 'moc_tinh_kho_heo' ||
        enemyType === 'yeu_cay_gai_doc' ||
        enemyType === 'moc_vuong';
      const resist = enemyType === 'nguu_dau' || enemyType === 'moc_tinh' || woodResist;
      const waterAmp = enemyInWater ? 0.14 : 0;
      return {
        damageMult:
          (weak ? 1.38 : enemyType === 'moc_vuong' ? 0.55 : woodResist ? 0.65 : resist ? 0.8 : 1.12) +
          waterAmp,
        postureMult: weak ? 1.35 : woodResist ? 0.75 : 1.15,
        relation: weak || enemyInWater ? 'weak' : resist ? 'resist' : 'neutral',
        procLabel: weak || enemyInWater ? 'KHẮC CHẾ LÔI!' : woodResist ? 'KHÁNG LÔI!' : 'CHẤN LÔI',
        shockVulnSec: woodResist ? 2.2 : isHeavy ? 5.2 : 4.2,
        accentColor: '#fde047',
      };
    }
    case 'han': {
      if (enemyType === 'son_tinh') {
        return {
          damageMult: 0.55,
          postureMult: 0.85,
          relation: 'resist',
          procLabel: 'THỔ KHẮC THỦY!',
          slowSec: isHeavy ? 2.0 : 1.2,
          frostBuild: isHeavy ? 18 : 10,
          accentColor: '#7dd3fc',
        };
      }
      const weak =
        enemyType === 'huyet_ma' ||
        enemyType === 'chu_xich_viem' ||
        enemyType === 'ly_thiet_y' ||
        enemyType === 'linh_gac_lang_mo' ||
        enemyType === 'tan_binh_hoa_nguc' ||
        enemyType === 'cung_thu_lua_den' ||
        enemyType === 'phu_thuy_suong_mu' ||
        enemyType === 'ma_dien' ||
        enemyType === 'thach_linh_ho_ve';
      const resist = enemyType === 'thuy_tinh';
      return {
        damageMult: weak ? 1.34 : resist ? 0.85 : 1.1,
        postureMult: weak ? 1.22 : 1.08,
        relation: weak ? 'weak' : resist ? 'resist' : 'neutral',
        procLabel: weak ? 'KHẮC CHẾ HÀN!' : 'HÀN BĂNG',
        slowSec: isHeavy ? 3.8 : 2.4,
        frostBuild: resist ? 10 : isHeavy ? (weak ? 42 : 30) : weak ? 26 : 18,
        accentColor: '#7dd3fc',
      };
    }
    case 'xuat_huyet': {
      const bleedImmune = isBleedImmuneEnemy(enemyType);
      const heavyBleedResist =
        enemyType === 'thuy_tinh' ||
        enemyType === 'chu_xich_viem' ||
        enemyType === 'tran_hac_thuy' ||
        enemyType === 'manh_ba' ||
        enemyType === 'huyet_ma';
      const fleshWeak =
        enemyType === 'giao_long_con' ||
        enemyType === 'tuong_dam_tau' ||
        enemyType === 'tan_binh' ||
        enemyType === 'tan_binh_hoa_nguc';
      const bleedBuild = bleedImmune
        ? 0
        : heavyBleedResist
          ? isHeavy
            ? 14
            : 9
          : isHeavy
            ? fleshWeak
              ? 26
              : 20
            : fleshWeak
              ? 16
              : 12;
      return {
        damageMult: fleshWeak ? 1.14 : bleedImmune || heavyBleedResist ? 0.9 : 1.06,
        postureMult: 1.04,
        relation: fleshWeak ? 'weak' : bleedImmune ? 'resist' : 'neutral',
        procLabel: bleedImmune ? 'MIỄN XUẤT HUYẾT!' : null,
        bleedBuild,
        accentColor: '#f87171',
      };
    }
    case 'tran_ma': {
      const weak =
        enemyType === 'vong_hon' ||
        enemyType === 'oan_hon' ||
        enemyType === 'oan_hon_kiem_si' ||
        enemyType === 'quy_sai' ||
        enemyType === 'quy_sai_hac_am' ||
        enemyType === 'manh_ba' ||
        enemyType === 'huyet_ma' ||
        enemyType === 'nguu_dau' ||
        enemyType === 'ma_dien' ||
        enemyType === 'phu_thuy_suong_mu' ||
        enemyType === 'thuy_quy_phuc_kich' ||
        enemyType === 'mac_thanh_am';
      return {
        damageMult: weak ? 1.4 : 1.1,
        postureMult: weak ? 1.38 : 1.1,
        relation: weak ? 'weak' : 'neutral',
        procLabel: weak ? 'TRẤN MA!' : 'KIM QUANG',
        accentColor: '#fde047',
      };
    }
  }
}

export function resolveSonTinhWeaponMatchup(input: {
  weaponId?: WeaponId;
  rangedWeaponId?: RangedWeaponId;
  spellId?: SpellId | null;
  isHeavy?: boolean;
  isPlunging?: boolean;
  infusion?: WeaponInfusionId;
}): { mult: number; relation: 'weak' | 'resist' | 'neutral'; label: string | null } {
  if (input.spellId === 'thuy_long_cuong_no') {
    return { mult: 0.55, relation: 'resist', label: 'THỔ KHẮC THỦY!' };
  }
  if (
    input.spellId === 'bua_hoa_nguc' ||
    input.spellId === 'hoa_nguc_xung_kich' ||
    input.spellId === 'liet_hoa_bao_phu' ||
    input.spellId === 'hoa_vu_ho_than_chu' ||
    input.rangedWeaponId === 'sung_hoa_mai' ||
    input.rangedWeaponId === 'sung_hoa_mai_nong_dai' ||
    input.rangedWeaponId === 'sung_hai_nong_tay_duong'
  ) {
    return { mult: 1.32, relation: 'weak', label: 'HỎA KHÍ PHÁ THẠCH!' };
  }
  if (
    input.spellId === 'thanh_tam_tinh_thuy' ||
    input.spellId === 'thanh_tam_tinh_hoa_chu' ||
    input.weaponId === 'truong_con_go_lim' ||
    input.weaponId === 'dai_phu_son_cuoc' ||
    input.weaponId === 'thien_thanh_phap_kiem'
  ) {
    return { mult: 1.38, relation: 'weak', label: 'MỘC KHẮC THỔ!' };
  }
  const hasInfusion = Boolean(input.infusion && input.infusion !== 'none');
  if (!hasInfusion) {
    if (input.isHeavy || input.isPlunging) {
      return { mult: 1.24, relation: 'weak', label: 'PHÁ GIÁP THẠCH!' };
    }
    return { mult: 0.65, relation: 'resist', label: null };
  }
  return { mult: 1.0, relation: 'neutral', label: null };
}

export function handInEmberToBlacksmith(
  inventory: InventoryState,
  emberId: InfusionEmberId,
): {
  ok: boolean;
  reason?: string;
  nextOwnedEmbers: InfusionEmberId[];
  nextUnlockedEmbers: InfusionEmberId[];
} {
  const owned = Array.from(new Set(inventory.ownedEmbers ?? []));
  const unlocked = Array.from(new Set(inventory.unlockedEmbers ?? []));
  if (unlocked.includes(emberId)) {
    return {
      ok: false,
      reason: 'Lò rèn Lão Tượng Thần đã dung nạp ngọn than này rồi.',
      nextOwnedEmbers: owned.filter((id) => id !== emberId),
      nextUnlockedEmbers: unlocked,
    };
  }
  if (!owned.includes(emberId)) {
    return {
      ok: false,
      reason: `Ngươi chưa sở hữu ${INFUSION_EMBER_DEFINITIONS[emberId].name}.`,
      nextOwnedEmbers: owned,
      nextUnlockedEmbers: unlocked,
    };
  }
  return {
    ok: true,
    nextOwnedEmbers: owned.filter((id) => id !== emberId),
    nextUnlockedEmbers: [...unlocked, emberId],
  };
}

export function infuseWeaponInInventory(
  inventory: InventoryState,
  weaponId: WeaponId,
  infusionId: WeaponInfusionId,
): {
  ok: boolean;
  reason?: string;
  cost: number;
  nextHonPhach: number;
  nextWeaponInfusions: Record<string, WeaponInfusionId>;
} {
  const ownedWeapons = inventory.ownedWeapons ?? ['huyet_linh_dao'];
  const currentMap: Record<string, WeaponInfusionId> = {
    ...(inventory.weaponInfusions ?? {}),
  };
  if (!ownedWeapons.includes(weaponId)) {
    return {
      ok: false,
      reason: 'Ngươi chưa sở hữu binh khí này.',
      cost: 0,
      nextHonPhach: inventory.honPhach,
      nextWeaponInfusions: currentMap,
    };
  }
  const existing = currentMap[weaponId] ?? 'none';
  if (existing === infusionId) {
    return {
      ok: false,
      reason: 'Binh khí này đang mang nguyên tố đó rồi.',
      cost: 0,
      nextHonPhach: inventory.honPhach,
      nextWeaponInfusions: currentMap,
    };
  }
  if (infusionId === 'none') {
    const nextMap = { ...currentMap };
    delete nextMap[weaponId];
    return {
      ok: true,
      cost: 0,
      nextHonPhach: inventory.honPhach,
      nextWeaponInfusions: nextMap,
    };
  }
  const def = WEAPON_INFUSION_DEFINITIONS[infusionId];
  const unlocked = inventory.unlockedEmbers ?? [];
  if (def.requiredEmber && !unlocked.includes(def.requiredEmber)) {
    return {
      ok: false,
      reason: `Cần trao ${INFUSION_EMBER_DEFINITIONS[def.requiredEmber].name} cho Lão Tượng Thần trước.`,
      cost: def.soulCost,
      nextHonPhach: inventory.honPhach,
      nextWeaponInfusions: currentMap,
    };
  }
  if (inventory.honPhach < def.soulCost) {
    return {
      ok: false,
      reason: `Cần ${def.soulCost} Hồn Phách để khảm ${def.titleLabel}.`,
      cost: def.soulCost,
      nextHonPhach: inventory.honPhach,
      nextWeaponInfusions: currentMap,
    };
  }
  return {
    ok: true,
    cost: def.soulCost,
    nextHonPhach: inventory.honPhach - def.soulCost,
    nextWeaponInfusions: {
      ...currentMap,
      [weaponId]: infusionId,
    },
  };
}






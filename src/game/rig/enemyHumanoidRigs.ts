/**
 * Blasphemous-Style 1:1 Native-Pixel Articulated Humanoid Rigs for ALL 20 Regular EnemyTypes.
 *
 * Strict 1:1 native pixel resolution (scale = 1.0, zero upscaling/blockiness).
 * Regular humanoids stand ~32–36px tall (~6.5–7 heads slender Blasphemous proportions);
 * heavy elite humanoids (`quy_sai`, `quy_sai_hac_am`, `tuong_dam_tau`, `thach_linh_ho_ve`)
 * stand ~38–42px tall.
 *
 * All locomotion, windup anticipation (pure coiled skeletal pose, zero flash flares),
 * attack lunges, recovery, staggered reeling, and dying ash-collapse animations are
 * driven smoothly by `e.state`, `e.stateTimer`, `e.vx`, `e.ambushHidden`, `e.burrowTimer`, and `time`.
 */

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

export type RegularHumanoidEnemyType =
  | 'moc_tinh'
  | 'moc_tinh_kho_heo'
  | 'yeu_cay_gai_doc'
  | 'vong_hon'
  | 'tan_binh'
  | 'tan_binh_hoa_nguc'
  | 'linh_thuy_binh'
  | 'linh_gac_lang_mo'
  | 'oan_hon_kiem_si'
  | 'cung_thu'
  | 'cung_thu_lua_den'
  | 'xa_thu_ngon_coc'
  | 'quy_sai'
  | 'quy_sai_hac_am'
  | 'tuong_dam_tau'
  | 'thach_linh_ho_ve'
  | 'oan_hon'
  | 'phu_thuy_suong_mu'
  | 'thuy_quy_phuc_kich'
  | 'giao_long_con'
  | 'thach_binh'
  | 'son_yeu_gio_den'
  | 'dao_si_sa_doa'
  | 'hac_linh_lang'
  | 'tan_quan_hoa_mai'
  | 'thiet_giap_cam_ve'
  | 'phao_thu_sa_doa';

type EnemyCategory = 'tree_demon' | 'soldier' | 'archer' | 'heavy_elite' | 'wraith_aquatic' | 'quadruped';
type MoveStyle =
  | 'spear_thrust'
  | 'blade_cleave'
  | 'heavy_overhead'
  | 'bow_draw'
  | 'claw_lunge'
  | 'staff_cast'
  | 'halberd_mixed'
  | 'matchlock_aim'
  | 'hand_cannon';

interface RigProportions {
  thighLen: number;
  shinLen: number;
  torsoLen: number;
  upperArmLen: number;
  foreArmLen: number;
  hipHalfW: number;
  chestHalfW: number;
  limbRadius: number;
  nominalWindup: number;
  nominalAttack: number;
  strideFreq: number;
  strideLen: number;
  headTopPad: number;
}

interface EnemyRigSpec {
  category: EnemyCategory;
  palette: HumanoidPalette;
  headgear: DaiVietHeadgearStyle;
  weapon: DaiVietWeaponKind;
  offhandWeapon: DaiVietWeaponKind;
  weaponScale: number;
  armored: boolean;
  tatteredSkirt: boolean;
  hasCape: boolean;
  floating: boolean;
  hunchBase: number;
  moveStyle: MoveStyle;
  proportions: RigProportions;
  accentHex: string;
  alphaNormal?: number;
}

const REGULAR_STD_PROPS: RigProportions = {
  thighLen: 8.2,
  shinLen: 8.2,
  torsoLen: 10.6,
  upperArmLen: 6.2,
  foreArmLen: 6.0,
  hipHalfW: 2.5,
  chestHalfW: 3.4,
  limbRadius: 1.25,
  nominalWindup: 0.48,
  nominalAttack: 0.24,
  strideFreq: 6.8,
  strideLen: 5.2,
  headTopPad: 6,
};

const ARCHER_PROPS: RigProportions = {
  thighLen: 8.0,
  shinLen: 8.0,
  torsoLen: 10.2,
  upperArmLen: 6.0,
  foreArmLen: 5.8,
  hipHalfW: 2.3,
  chestHalfW: 3.1,
  limbRadius: 1.15,
  nominalWindup: 0.72,
  nominalAttack: 0.22,
  strideFreq: 7.2,
  strideLen: 4.8,
  headTopPad: 6,
};

const TREE_PROPS: RigProportions = {
  thighLen: 8.0,
  shinLen: 8.2,
  torsoLen: 10.8,
  upperArmLen: 7.2,
  foreArmLen: 7.0,
  hipHalfW: 2.7,
  chestHalfW: 3.7,
  limbRadius: 1.35,
  nominalWindup: 0.44,
  nominalAttack: 0.24,
  strideFreq: 6.4,
  strideLen: 5.0,
  headTopPad: 9,
};

const HEAVY_ELITE_PROPS: RigProportions = {
  thighLen: 9.8,
  shinLen: 9.8,
  torsoLen: 12.6,
  upperArmLen: 7.8,
  foreArmLen: 7.4,
  hipHalfW: 3.7,
  chestHalfW: 4.9,
  limbRadius: 1.75,
  nominalWindup: 0.54,
  nominalAttack: 0.26,
  strideFreq: 5.2,
  strideLen: 5.8,
  headTopPad: 8,
};

const AQUATIC_PROPS: RigProportions = {
  thighLen: 7.8,
  shinLen: 7.8,
  torsoLen: 10.2,
  upperArmLen: 6.4,
  foreArmLen: 6.2,
  hipHalfW: 2.6,
  chestHalfW: 3.5,
  limbRadius: 1.3,
  nominalWindup: 0.44,
  nominalAttack: 0.24,
  strideFreq: 7.6,
  strideLen: 5.5,
  headTopPad: 6,
};

const ENEMY_RIG_SPECS: Record<RegularHumanoidEnemyType, EnemyRigSpec> = {
  // ---------------------------------------------------------------------------
  // 1. ROOT-LEGGED HALF-HUMAN TREE DEMONS
  // ---------------------------------------------------------------------------
  moc_tinh: {
    category: 'tree_demon',
    palette: {
      outline: '#0b070a',
      skinDark: '#261a12',
      skinBase: '#3d2a1d',
      skinHi: '#5e422e',
      clothDark: '#102918',
      clothBase: '#1d472a',
      clothHi: '#347345',
      armorDark: '#261912',
      armorBase: '#452e20',
      armorHi: '#6b4934',
      armorSpec: '#8c6348',
      trimDark: '#36261a',
      trimBase: '#57402c',
      trimHi: '#856547',
      sashBase: '#4d2b4f',
      sashHi: '#8c4b8f',
      steelDark: '#2c1f16',
      steelBase: '#523a29',
      steelHi: '#8a684d',
      eyeColor: '#a855f7',
      eyeGlow: '#f0abfc',
    },
    headgear: 'banyan_antlers',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 1.0,
    armored: false,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.36,
    moveStyle: 'claw_lunge',
    proportions: TREE_PROPS,
    accentHex: '#4ade80',
  },

  moc_tinh_kho_heo: {
    category: 'tree_demon',
    palette: {
      outline: '#0b070a',
      skinDark: '#17100e',
      skinBase: '#291c18',
      skinHi: '#4a322a',
      clothDark: '#1f100c',
      clothBase: '#3b1c12',
      clothHi: '#612b18',
      armorDark: '#1c120f',
      armorBase: '#33211b',
      armorHi: '#593b30',
      armorSpec: '#825747',
      trimDark: '#7c2d12',
      trimBase: '#ea580c',
      trimHi: '#fde047',
      sashBase: '#9a3412',
      sashHi: '#fb923c',
      steelDark: '#2e1610',
      steelBase: '#7c2d12',
      steelHi: '#fb923c',
      eyeColor: '#f97316',
      eyeGlow: '#fef08a',
    },
    headgear: 'banyan_antlers',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 1.05,
    armored: false,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.4,
    moveStyle: 'claw_lunge',
    proportions: TREE_PROPS,
    accentHex: '#fb923c',
  },

  yeu_cay_gai_doc: {
    category: 'tree_demon',
    palette: {
      outline: '#0b070a',
      skinDark: '#1a1021',
      skinBase: '#2d1c38',
      skinHi: '#4a2e5c',
      clothDark: '#0f2920',
      clothBase: '#194536',
      clothHi: '#2a7058',
      armorDark: '#1e1226',
      armorBase: '#342042',
      armorHi: '#55356b',
      armorSpec: '#7d5299',
      trimDark: '#064e3b',
      trimBase: '#10b981',
      trimHi: '#a7f3d0',
      sashBase: '#6b21a8',
      sashHi: '#c084fc',
      steelDark: '#065f46',
      steelBase: '#10b981',
      steelHi: '#a7f3d0',
      eyeColor: '#10b981',
      eyeGlow: '#d1fae5',
    },
    headgear: 'banyan_antlers',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 0.95,
    armored: false,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.48,
    moveStyle: 'claw_lunge',
    proportions: { ...TREE_PROPS, torsoLen: 9.8, headTopPad: 8, nominalWindup: 0.54 },
    accentHex: '#10b981',
  },

  // ---------------------------------------------------------------------------
  // 2. CORRUPTED ĐẠI VIỆT SOLDIERS & TOMB GUARDS
  // ---------------------------------------------------------------------------
  vong_hon: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#595247',
      skinBase: '#9c9281',
      skinHi: '#cfc4b2',
      clothDark: '#1e2129',
      clothBase: '#313642',
      clothHi: '#4d5566',
      armorDark: '#2e2420',
      armorBase: '#4f3b31',
      armorHi: '#755748',
      armorSpec: '#947361',
      trimDark: '#3d3326',
      trimBase: '#6e5c44',
      trimHi: '#9e8868',
      sashBase: '#27453b',
      sashHi: '#427866',
      steelDark: '#3d3733',
      steelBase: '#736a63',
      steelHi: '#b0a69d',
      eyeColor: '#10b981',
      eyeGlow: '#a7f3d0',
    },
    headgear: 'non_dau',
    weapon: 'truong_thuong',
    offhandWeapon: 'none',
    weaponScale: 0.86,
    armored: true,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.28,
    moveStyle: 'spear_thrust',
    proportions: { ...REGULAR_STD_PROPS, nominalWindup: 0.52 },
    accentHex: '#6ee7b7',
  },

  tan_binh: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#4f3c33',
      skinBase: '#7d6153',
      skinHi: '#a68574',
      clothDark: '#1e241b',
      clothBase: '#323d2c',
      clothHi: '#4c5c43',
      armorDark: '#2e2a1e',
      armorBase: '#4d4633',
      armorHi: '#73684c',
      armorSpec: '#998b68',
      trimDark: '#4a3519',
      trimBase: '#8c6832',
      trimHi: '#cfa355',
      sashBase: '#6b1820',
      sashHi: '#a82834',
      steelDark: '#343a40',
      steelBase: '#6b7580',
      steelHi: '#b5c0cc',
      eyeColor: '#f59e0b',
      eyeGlow: '#fef08a',
    },
    headgear: 'mu_tru',
    weapon: 'truong_dao',
    offhandWeapon: 'none',
    weaponScale: 0.92,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.14,
    moveStyle: 'blade_cleave',
    proportions: REGULAR_STD_PROPS,
    accentHex: '#cfa355',
  },

  tan_binh_hoa_nguc: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#261a16',
      skinBase: '#422d26',
      skinHi: '#66463b',
      clothDark: '#240b0b',
      clothBase: '#4a1515',
      clothHi: '#782222',
      armorDark: '#1c1512',
      armorBase: '#382923',
      armorHi: '#5e4338',
      armorSpec: '#8c6452',
      trimDark: '#7c2d12',
      trimBase: '#c2410c',
      trimHi: '#fb923c',
      sashBase: '#991b1b',
      sashHi: '#f97316',
      steelDark: '#3b1912',
      steelBase: '#9a3412',
      steelHi: '#fde047',
      eyeColor: '#f97316',
      eyeGlow: '#fef08a',
    },
    headgear: 'mu_tru',
    weapon: 'hoa_kich',
    offhandWeapon: 'none',
    weaponScale: 0.88,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.12,
    moveStyle: 'halberd_mixed',
    proportions: { ...REGULAR_STD_PROPS, chestHalfW: 3.7, nominalWindup: 0.52 },
    accentHex: '#fb923c',
  },

  linh_thuy_binh: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#223b3d',
      skinBase: '#395e61',
      skinHi: '#588a8f',
      clothDark: '#122129',
      clothBase: '#1d3642',
      clothHi: '#2f5363',
      armorDark: '#24302a',
      armorBase: '#3d5247',
      armorHi: '#5c7a6b',
      armorSpec: '#85ab98',
      trimDark: '#2c4237',
      trimBase: '#4b735e',
      trimHi: '#7eb598',
      sashBase: '#115e59',
      sashHi: '#2dd4bf',
      steelDark: '#2a383b',
      steelBase: '#50676b',
      steelHi: '#94b6bd',
      eyeColor: '#14b8a6',
      eyeGlow: '#99f6e4',
    },
    headgear: 'non_dau',
    weapon: 'truong_thuong',
    offhandWeapon: 'none',
    weaponScale: 0.92,
    armored: true,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.16,
    moveStyle: 'spear_thrust',
    proportions: { ...REGULAR_STD_PROPS, nominalWindup: 0.52 },
    accentHex: '#2dd4bf',
  },

  linh_gac_lang_mo: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#2b2220',
      skinBase: '#4a3a36',
      skinHi: '#6b544e',
      clothDark: '#1c1012',
      clothBase: '#381c20',
      clothHi: '#5e2c33',
      armorDark: '#1b191d',
      armorBase: '#332f38',
      armorHi: '#524b59',
      armorSpec: '#786e82',
      trimDark: '#5e431c',
      trimBase: '#a37733',
      trimHi: '#e0ae58',
      sashBase: '#7c2d12',
      sashHi: '#f97316',
      steelDark: '#36323b',
      steelBase: '#696273',
      steelHi: '#b0a7bd',
      eyeColor: '#f97316',
      eyeGlow: '#fef08a',
    },
    headgear: 'mu_tru',
    weapon: 'truong_thuong',
    offhandWeapon: 'khien_ho_phu',
    weaponScale: 0.88,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.1,
    moveStyle: 'spear_thrust',
    proportions: { ...REGULAR_STD_PROPS, chestHalfW: 3.7, nominalWindup: 0.48 },
    accentHex: '#fb923c',
  },

  oan_hon_kiem_si: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#1b474a',
      skinBase: '#33757a',
      skinHi: '#64b5bd',
      clothDark: '#0b2229',
      clothBase: '#163f4a',
      clothHi: '#276a7a',
      armorDark: '#103138',
      armorBase: '#205963',
      armorHi: '#3d8b99',
      armorSpec: '#7cd1de',
      trimDark: '#6b5322',
      trimBase: '#b8903d',
      trimHi: '#f5cf76',
      sashBase: '#0ea5e9',
      sashHi: '#bae6fd',
      steelDark: '#276773',
      steelBase: '#67e8f9',
      steelHi: '#f0fdfa',
      eyeColor: '#38bdf8',
      eyeGlow: '#e0f2fe',
    },
    headgear: 'khan_dong',
    weapon: 'truong_kiem',
    offhandWeapon: 'none',
    weaponScale: 0.96,
    armored: false,
    tatteredSkirt: true,
    hasCape: false,
    floating: true,
    hunchBase: 0.08,
    moveStyle: 'blade_cleave',
    proportions: { ...REGULAR_STD_PROPS, nominalWindup: 0.34, nominalAttack: 0.22 },
    accentHex: '#67e8f9',
    alphaNormal: 0.88,
  },

  // ---------------------------------------------------------------------------
  // 3. ARCHERS & MARKSMEN
  // ---------------------------------------------------------------------------
  cung_thu: {
    category: 'archer',
    palette: {
      outline: '#0b070a',
      skinDark: '#665d4f',
      skinBase: '#ada08b',
      skinHi: '#ded3c1',
      clothDark: '#21241e',
      clothBase: '#383d33',
      clothHi: '#565e4e',
      armorDark: '#2b2822',
      armorBase: '#474237',
      armorHi: '#6e6554',
      armorSpec: '#8f836e',
      trimDark: '#473822',
      trimBase: '#7a623c',
      trimHi: '#b0915d',
      sashBase: '#284a3c',
      sashHi: '#4a856c',
      steelDark: '#3f3d39',
      steelBase: '#78736c',
      steelHi: '#bfb8ad',
      eyeColor: '#10b981',
      eyeGlow: '#a7f3d0',
    },
    headgear: 'non_dau',
    weapon: 'cung_ten',
    offhandWeapon: 'none',
    weaponScale: 0.95,
    armored: false,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.14,
    moveStyle: 'bow_draw',
    proportions: { ...ARCHER_PROPS, nominalWindup: 0.75 },
    accentHex: '#a7f3d0',
  },

  cung_thu_lua_den: {
    category: 'archer',
    palette: {
      outline: '#0b070a',
      skinDark: '#2a1d30',
      skinBase: '#4a3354',
      skinHi: '#6e4d7d',
      clothDark: '#160d1c',
      clothBase: '#2a1836',
      clothHi: '#472959',
      armorDark: '#1b1121',
      armorBase: '#321f3d',
      armorHi: '#523463',
      armorSpec: '#774e8f',
      trimDark: '#591c50',
      trimBase: '#9c2d8a',
      trimHi: '#e879f9',
      sashBase: '#86198f',
      sashHi: '#f0abfc',
      steelDark: '#3b1c47',
      steelBase: '#7e22ce',
      steelHi: '#f5d0fe',
      eyeColor: '#d946ef',
      eyeGlow: '#fdf4ff',
    },
    headgear: 'hood',
    weapon: 'cung_ten',
    offhandWeapon: 'none',
    weaponScale: 0.95,
    armored: false,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.16,
    moveStyle: 'bow_draw',
    proportions: { ...ARCHER_PROPS, nominalWindup: 0.68 },
    accentHex: '#e879f9',
  },

  xa_thu_ngon_coc: {
    category: 'archer',
    palette: {
      outline: '#0b070a',
      skinDark: '#26382b',
      skinBase: '#405e48',
      skinHi: '#618a6c',
      clothDark: '#122117',
      clothBase: '#1f3b28',
      clothHi: '#346142',
      armorDark: '#1b2b1e',
      armorBase: '#2f4a34',
      armorHi: '#4a7051',
      armorSpec: '#6d9c75',
      trimDark: '#473f23',
      trimBase: '#7a6c3c',
      trimHi: '#b5a260',
      sashBase: '#059669',
      sashHi: '#6ee7b7',
      steelDark: '#1e3828',
      steelBase: '#10b981',
      steelHi: '#a7f3d0',
      eyeColor: '#34d399',
      eyeGlow: '#d1fae5',
    },
    headgear: 'non_dau',
    weapon: 'cung_ten',
    offhandWeapon: 'none',
    weaponScale: 0.95,
    armored: false,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.2,
    moveStyle: 'bow_draw',
    proportions: { ...ARCHER_PROPS, nominalWindup: 0.72 },
    accentHex: '#34d399',
  },

  // ---------------------------------------------------------------------------
  // 4. HEAVY ELITE HUMANOIDS (~38–42px TALL)
  // ---------------------------------------------------------------------------
  quy_sai: {
    category: 'heavy_elite',
    palette: {
      outline: '#0b070a',
      skinDark: '#2e1d1a',
      skinBase: '#543832',
      skinHi: '#7d554c',
      clothDark: '#290a0e',
      clothBase: '#59141d',
      clothHi: '#8a222f',
      armorDark: '#1c1821',
      armorBase: '#352e3d',
      armorHi: '#574d63',
      armorSpec: '#7c708c',
      trimDark: '#4d3922',
      trimBase: '#87653c',
      trimHi: '#cfa156',
      sashBase: '#941b28',
      sashHi: '#d43344',
      steelDark: '#28252e',
      steelBase: '#5c5566',
      steelHi: '#a99eb8',
      eyeColor: '#ff4a3d',
      eyeGlow: '#ffe680',
    },
    headgear: 'mu_sung',
    weapon: 'dai_phu',
    offhandWeapon: 'none',
    weaponScale: 1.08,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.14,
    moveStyle: 'heavy_overhead',
    proportions: { ...HEAVY_ELITE_PROPS, nominalWindup: 0.56 },
    accentHex: '#cfa156',
  },

  quy_sai_hac_am: {
    category: 'heavy_elite',
    palette: {
      outline: '#0b070a',
      skinDark: '#1b1629',
      skinBase: '#33294a',
      skinHi: '#534475',
      clothDark: '#130b21',
      clothBase: '#2b1647',
      clothHi: '#4b2878',
      armorDark: '#14111c',
      armorBase: '#272136',
      armorHi: '#463b5e',
      armorSpec: '#726296',
      trimDark: '#4a3566',
      trimBase: '#8a5ec2',
      trimHi: '#d8b4fe',
      sashBase: '#6b21a8',
      sashHi: '#c084fc',
      steelDark: '#221c33',
      steelBase: '#5a4b82',
      steelHi: '#e9d5ff',
      eyeColor: '#c084fc',
      eyeGlow: '#fef08a',
    },
    headgear: 'mu_sung',
    weapon: 'hoa_kich',
    offhandWeapon: 'none',
    weaponScale: 1.12,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.12,
    moveStyle: 'heavy_overhead',
    proportions: { ...HEAVY_ELITE_PROPS, nominalWindup: 0.48 },
    accentHex: '#c084fc',
  },

  tuong_dam_tau: {
    category: 'heavy_elite',
    palette: {
      outline: '#0b070a',
      skinDark: '#1a3638',
      skinBase: '#2e5759',
      skinHi: '#4a8082',
      clothDark: '#0e2124',
      clothBase: '#1a3b40',
      clothHi: '#2c5e66',
      armorDark: '#362819',
      armorBase: '#61492d',
      armorHi: '#8f6c42',
      armorSpec: '#bf9560',
      trimDark: '#1b5c53',
      trimBase: '#3c8c7e',
      trimHi: '#7ee0cc',
      sashBase: '#115e59',
      sashHi: '#2dd4bf',
      steelDark: '#2b343b',
      steelBase: '#596a78',
      steelHi: '#9cb2c4',
      eyeColor: '#2dd4bf',
      eyeGlow: '#ccfbf1',
    },
    headgear: 'mu_tru',
    weapon: 'dai_phu',
    offhandWeapon: 'none',
    weaponScale: 1.1,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.16,
    moveStyle: 'heavy_overhead',
    proportions: { ...HEAVY_ELITE_PROPS, nominalWindup: 0.56 },
    accentHex: '#5eead4',
  },

  thach_linh_ho_ve: {
    category: 'heavy_elite',
    palette: {
      outline: '#0b070a',
      skinDark: '#313836',
      skinBase: '#525c59',
      skinHi: '#7a8783',
      clothDark: '#1b3024',
      clothBase: '#2d4f3b',
      clothHi: '#457559',
      armorDark: '#353d3b',
      armorBase: '#5b6663',
      armorHi: '#859490',
      armorSpec: '#b0bfbb',
      trimDark: '#594722',
      trimBase: '#9c7e3b',
      trimHi: '#dec073',
      sashBase: '#0d9488',
      sashHi: '#5eead4',
      steelDark: '#374240',
      steelBase: '#697a77',
      steelHi: '#a7f3d0',
      eyeColor: '#2dd4bf',
      eyeGlow: '#ccfbf1',
    },
    headgear: 'mu_sung',
    weapon: 'chuy_sat',
    offhandWeapon: 'khien_ho_phu',
    weaponScale: 1.08,
    armored: true,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.08,
    moveStyle: 'heavy_overhead',
    proportions: { ...HEAVY_ELITE_PROPS, nominalWindup: 0.54 },
    accentHex: '#2dd4bf',
  },

  // ---------------------------------------------------------------------------
  // 5. WRAITHS & AQUATIC HALF-DEMONS
  // ---------------------------------------------------------------------------
  oan_hon: {
    category: 'wraith_aquatic',
    palette: {
      outline: '#0b070a',
      skinDark: '#233b3b',
      skinBase: '#456b6b',
      skinHi: '#78a8a8',
      clothDark: '#102124',
      clothBase: '#1d393d',
      clothHi: '#325d63',
      armorDark: '#16292c',
      armorBase: '#26444a',
      armorHi: '#3d6970',
      armorSpec: '#5e969e',
      trimDark: '#28474a',
      trimBase: '#497e82',
      trimHi: '#84cbd1',
      sashBase: '#0d9488',
      sashHi: '#5eead4',
      steelDark: '#234a48',
      steelBase: '#4fa39d',
      steelHi: '#b5f5ef',
      eyeColor: '#2dd4bf',
      eyeGlow: '#ccfbf1',
    },
    headgear: 'hood',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 0.92,
    armored: false,
    tatteredSkirt: true,
    hasCape: false,
    floating: true,
    hunchBase: 0.22,
    moveStyle: 'claw_lunge',
    proportions: { ...REGULAR_STD_PROPS, nominalWindup: 0.46 },
    accentHex: '#5eead4',
    alphaNormal: 0.88,
  },

  phu_thuy_suong_mu: {
    category: 'wraith_aquatic',
    palette: {
      outline: '#0b070a',
      skinDark: '#64748b',
      skinBase: '#cbd5e1',
      skinHi: '#f1f5f9',
      clothDark: '#0b1c22',
      clothBase: '#153640',
      clothHi: '#275b69',
      armorDark: '#0f262e',
      armorBase: '#1b414d',
      armorHi: '#326d7d',
      armorSpec: '#509bb0',
      trimDark: '#155e75',
      trimBase: '#0ea5e9',
      trimHi: '#7dd3fc',
      sashBase: '#0284c7',
      sashHi: '#67e8f9',
      steelDark: '#0f4c5c',
      steelBase: '#14b8a6',
      steelHi: '#ccfbf1',
      eyeColor: '#2dd4bf',
      eyeGlow: '#ccfbf1',
    },
    headgear: 'hood',
    weapon: 'dui_dan_da',
    offhandWeapon: 'none',
    weaponScale: 1.0,
    armored: false,
    tatteredSkirt: true,
    hasCape: true,
    floating: true,
    hunchBase: 0.08,
    moveStyle: 'staff_cast',
    proportions: { ...REGULAR_STD_PROPS, nominalWindup: 0.8 },
    accentHex: '#2dd4bf',
    alphaNormal: 0.92,
  },

  thuy_quy_phuc_kich: {
    category: 'wraith_aquatic',
    palette: {
      outline: '#0b070a',
      skinDark: '#0a2b2e',
      skinBase: '#144f54',
      skinHi: '#247c82',
      clothDark: '#081f21',
      clothBase: '#10383b',
      clothHi: '#1c5c61',
      armorDark: '#0d363a',
      armorBase: '#185c63',
      armorHi: '#2c8f99',
      armorSpec: '#56c2cc',
      trimDark: '#0f766e',
      trimBase: '#14b8a6',
      trimHi: '#67e8f9',
      sashBase: '#0e7490',
      sashHi: '#22d3ee',
      steelDark: '#134e4a',
      steelBase: '#2dd4bf',
      steelHi: '#e0f2fe',
      eyeColor: '#22d3ee',
      eyeGlow: '#cffafe',
    },
    headgear: 'banyan_antlers',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 0.9,
    armored: false,
    tatteredSkirt: false,
    hasCape: false,
    floating: false,
    hunchBase: 0.44,
    moveStyle: 'claw_lunge',
    proportions: { ...AQUATIC_PROPS, nominalWindup: 0.4 },
    accentHex: '#22d3ee',
  },

  giao_long_con: {
    category: 'wraith_aquatic',
    palette: {
      outline: '#0b070a',
      skinDark: '#082124',
      skinBase: '#114a4f',
      skinHi: '#1f7d82',
      clothDark: '#1a3833',
      clothBase: '#336960',
      clothHi: '#5b9a8b',
      armorDark: '#0b2c30',
      armorBase: '#15565c',
      armorHi: '#268891',
      armorSpec: '#4ac1cc',
      trimDark: '#0f766e',
      trimBase: '#14b8a6',
      trimHi: '#67e8f9',
      sashBase: '#0e7490',
      sashHi: '#67e8f9',
      steelDark: '#334155',
      steelBase: '#94a3b8',
      steelHi: '#f1f5f9',
      eyeColor: '#facc15',
      eyeGlow: '#fef08a',
    },
    headgear: 'long_vuong_crown',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 0.92,
    armored: false,
    tatteredSkirt: false,
    hasCape: false,
    floating: false,
    hunchBase: 0.42,
    moveStyle: 'claw_lunge',
    proportions: { ...AQUATIC_PROPS, nominalWindup: 0.48 },
    accentHex: '#67e8f9',
  },

  // ---------------------------------------------------------------------------
  // 6. ZONE 5 (ĐỈNH ĐỀN TẢN VIÊN) — ANCIENT TEMPLE GUARDS, DEMONS & WOLVES
  // ---------------------------------------------------------------------------
  thach_binh: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#1c2430',
      skinBase: '#334154',
      skinHi: '#526580',
      clothDark: '#141926',
      clothBase: '#232c42',
      clothHi: '#394769',
      armorDark: '#232f40',
      armorBase: '#425570',
      armorHi: '#6b85a8',
      armorSpec: '#9cb6d9',
      trimDark: '#4d1128',
      trimBase: '#9e1c4a',
      trimHi: '#f43f5e',
      sashBase: '#4c1d95',
      sashHi: '#c084fc',
      steelDark: '#293445',
      steelBase: '#576b87',
      steelHi: '#a3b8d6',
      eyeColor: '#e11d48',
      eyeGlow: '#fda4af',
    },
    headgear: 'mu_tru',
    weapon: 'hoa_kich',
    offhandWeapon: 'none',
    weaponScale: 1.06,
    armored: true,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.08,
    moveStyle: 'halberd_mixed',
    proportions: {
      ...REGULAR_STD_PROPS,
      thighLen: 8.6,
      shinLen: 8.6,
      torsoLen: 11.0,
      hipHalfW: 2.9,
      chestHalfW: 3.9,
      limbRadius: 1.42,
      nominalWindup: 0.52,
      strideFreq: 5.8,
      headTopPad: 7,
    },
    accentHex: '#f43f5e',
  },

  son_yeu_gio_den: {
    category: 'wraith_aquatic',
    palette: {
      outline: '#0b070a',
      skinDark: '#1b1429',
      skinBase: '#33254a',
      skinHi: '#523d73',
      clothDark: '#100a1c',
      clothBase: '#211438',
      clothHi: '#3b2463',
      armorDark: '#1e162b',
      armorBase: '#3d2f54',
      armorHi: '#67528a',
      armorSpec: '#9d86c4',
      trimDark: '#4c1d95',
      trimBase: '#8b5cf6',
      trimHi: '#ddd6fe',
      sashBase: '#7e22ce',
      sashHi: '#c084fc',
      steelDark: '#271c38',
      steelBase: '#6b4fa3',
      steelHi: '#e9d5ff',
      eyeColor: '#e11d48',
      eyeGlow: '#fef08a',
    },
    headgear: 'mu_sung',
    weapon: 'mong_vuot_re',
    offhandWeapon: 'mong_vuot_re',
    weaponScale: 0.96,
    armored: false,
    tatteredSkirt: true,
    hasCape: false,
    floating: true,
    hunchBase: 0.24,
    moveStyle: 'claw_lunge',
    proportions: {
      ...REGULAR_STD_PROPS,
      torsoLen: 10.0,
      upperArmLen: 6.4,
      foreArmLen: 6.2,
      nominalWindup: 0.44,
      headTopPad: 8,
    },
    accentHex: '#c084fc',
  },

  dao_si_sa_doa: {
    category: 'wraith_aquatic',
    palette: {
      outline: '#0b070a',
      skinDark: '#4a4347',
      skinBase: '#7a7076',
      skinHi: '#ada0a7',
      clothDark: '#0e111f',
      clothBase: '#1e243d',
      clothHi: '#343e66',
      armorDark: '#171926',
      armorBase: '#282d42',
      armorHi: '#424a6b',
      armorSpec: '#68739e',
      trimDark: '#4a1219',
      trimBase: '#991b1b',
      trimHi: '#f59e0b',
      sashBase: '#6b21a8',
      sashHi: '#c084fc',
      steelDark: '#29152b',
      steelBase: '#7e22ce',
      steelHi: '#fde047',
      eyeColor: '#ef4444',
      eyeGlow: '#fde047',
    },
    headgear: 'vo_quan_cap',
    weapon: 'dui_dan_da',
    offhandWeapon: 'none',
    weaponScale: 1.02,
    armored: false,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.1,
    moveStyle: 'staff_cast',
    proportions: {
      ...REGULAR_STD_PROPS,
      torsoLen: 10.4,
      nominalWindup: 0.68,
      strideFreq: 6.0,
      headTopPad: 8,
    },
    accentHex: '#f59e0b',
  },

  hac_linh_lang: {
    category: 'quadruped',
    palette: {
      outline: '#0b070a',
      skinDark: '#0f0c17',
      skinBase: '#1d172b',
      skinHi: '#352a4d',
      clothDark: '#140b1f',
      clothBase: '#241438',
      clothHi: '#3d225c',
      armorDark: '#1a1226',
      armorBase: '#2e2042',
      armorHi: '#4f3870',
      armorSpec: '#8565b0',
      trimDark: '#4c0519',
      trimBase: '#9f1239',
      trimHi: '#f43f5e',
      sashBase: '#6b21a8',
      sashHi: '#c084fc',
      steelDark: '#1f162e',
      steelBase: '#581c87',
      steelHi: '#e9d5ff',
      eyeColor: '#e11d48',
      eyeGlow: '#f0abfc',
    },
    headgear: 'hood',
    weapon: 'none',
    offhandWeapon: 'none',
    weaponScale: 1.0,
    armored: false,
    tatteredSkirt: false,
    hasCape: false,
    floating: false,
    hunchBase: 0,
    moveStyle: 'claw_lunge',
    proportions: {
      ...AQUATIC_PROPS,
      nominalWindup: 0.4,
      nominalAttack: 0.24,
      strideFreq: 10.5,
      strideLen: 6.5,
      headTopPad: 6,
    },
    accentHex: '#c084fc',
  },

  // ---------------------------------------------------------------------------
  // 7. ACT 3 ZONE 1–2 — ĐẠI VIỆT GUNPOWDER REMNANTS & CITADEL GARRISON
  // ---------------------------------------------------------------------------
  tan_quan_hoa_mai: {
    category: 'archer',
    palette: {
      outline: '#0b070a',
      skinDark: '#594236',
      skinBase: '#8c6b58',
      skinHi: '#b58e77',
      clothDark: '#1c1512',
      clothBase: '#362721',
      clothHi: '#543d34',
      armorDark: '#241a14',
      armorBase: '#423025',
      armorHi: '#664a38',
      armorSpec: '#8c6750',
      trimDark: '#694916',
      trimBase: '#b8852c',
      trimHi: '#f0c45d',
      sashBase: '#7c1919',
      sashHi: '#c4322b',
      steelDark: '#262b33',
      steelBase: '#4b5563',
      steelHi: '#9ca3af',
      eyeColor: '#f59e0b',
      eyeGlow: '#fef08a',
    },
    headgear: 'non_dau',
    weapon: 'none',
    offhandWeapon: 'none',
    weaponScale: 1.0,
    armored: true,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.14,
    moveStyle: 'matchlock_aim',
    proportions: {
      ...ARCHER_PROPS,
      thighLen: 8.0,
      shinLen: 8.0,
      torsoLen: 10.0,
      nominalWindup: 0.68,
      nominalAttack: 0.24,
      headTopPad: 6,
    },
    accentHex: '#fbbf24',
  },

  thiet_giap_cam_ve: {
    category: 'heavy_elite',
    palette: {
      outline: '#0b070a',
      skinDark: '#362b28',
      skinBase: '#5c4a45',
      skinHi: '#856c65',
      clothDark: '#1c090c',
      clothBase: '#421218',
      clothHi: '#6e1e28',
      armorDark: '#12151c',
      armorBase: '#232833',
      armorHi: '#424b5e',
      armorSpec: '#75829e',
      trimDark: '#6b4c14',
      trimBase: '#b8882c',
      trimHi: '#f5cf64',
      sashBase: '#8c1922',
      sashHi: '#dc2626',
      steelDark: '#29313d',
      steelBase: '#64748b',
      steelHi: '#cbd5e1',
      eyeColor: '#f59e0b',
      eyeGlow: '#fef08a',
    },
    headgear: 'mu_tru',
    weapon: 'hoa_kich',
    offhandWeapon: 'khien_ho_phu',
    weaponScale: 1.06,
    armored: true,
    tatteredSkirt: true,
    hasCape: true,
    floating: false,
    hunchBase: 0.12,
    moveStyle: 'halberd_mixed',
    proportions: {
      ...HEAVY_ELITE_PROPS,
      thighLen: 9.2,
      shinLen: 9.2,
      torsoLen: 11.8,
      upperArmLen: 7.2,
      foreArmLen: 7.0,
      hipHalfW: 3.3,
      chestHalfW: 4.4,
      limbRadius: 1.55,
      nominalWindup: 0.52,
      nominalAttack: 0.26,
      headTopPad: 7,
    },
    accentHex: '#f5cf64',
  },

  phao_thu_sa_doa: {
    category: 'soldier',
    palette: {
      outline: '#0b070a',
      skinDark: '#3d2f2a',
      skinBase: '#665047',
      skinHi: '#8c6f63',
      clothDark: '#141112',
      clothBase: '#262021',
      clothHi: '#423638',
      armorDark: '#211612',
      armorBase: '#3d2820',
      armorHi: '#634135',
      armorSpec: '#8c5d4c',
      trimDark: '#593d14',
      trimBase: '#9e6f26',
      trimHi: '#deb052',
      sashBase: '#9a3412',
      sashHi: '#f97316',
      steelDark: '#382a18',
      steelBase: '#785a2c',
      steelHi: '#d4a656',
      eyeColor: '#f97316',
      eyeGlow: '#fef08a',
    },
    headgear: 'khan_dong',
    weapon: 'none',
    offhandWeapon: 'none',
    weaponScale: 1.0,
    armored: true,
    tatteredSkirt: true,
    hasCape: false,
    floating: false,
    hunchBase: 0.18,
    moveStyle: 'hand_cannon',
    proportions: {
      ...REGULAR_STD_PROPS,
      thighLen: 8.6,
      shinLen: 8.6,
      torsoLen: 11.4,
      upperArmLen: 6.6,
      foreArmLen: 6.4,
      hipHalfW: 2.9,
      chestHalfW: 4.0,
      limbRadius: 1.42,
      nominalWindup: 0.72,
      nominalAttack: 0.28,
      strideFreq: 5.8,
      headTopPad: 6,
    },
    accentHex: '#f97316',
  },
};

export function hasBlasphemousEnemyRig(type: EnemyType): boolean {
  return Object.prototype.hasOwnProperty.call(ENEMY_RIG_SPECS, type);
}

// Shared zero-allocation 1:1 native pixel buffer (144x128, origin at (72, 114))
let sharedEnemyPixelBuf: HumanoidPixelBuffer | null = null;
function getEnemyPixelBuf(): HumanoidPixelBuffer {
  if (!sharedEnemyPixelBuf) {
    sharedEnemyPixelBuf = new HumanoidPixelBuffer(144, 128, 72, 114);
  }
  return sharedEnemyPixelBuf;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

interface SolvedEnemyPose {
  hip: Vec2;
  chest: Vec2;
  head: Vec2;
  torsoAngle: number;
  headTilt: number;
  backHip: Vec2;
  frontHip: Vec2;
  backKnee: Vec2;
  backFoot: Vec2;
  frontKnee: Vec2;
  frontFoot: Vec2;
  backShoulder: Vec2;
  backElbow: Vec2;
  backHand: Vec2;
  frontShoulder: Vec2;
  frontElbow: Vec2;
  frontHand: Vec2;
  weaponAngle: number;
  offhandAngle: number;
  bowPull: number;
  coilT: number;
  swingT: number;
  collapseT: number;
  ashT: number;
  strideSpeed: number;
  tremble: number;
}

/** Choose elbow bend sign so humanoid arms bend downward/naturally relative to reach direction */
function solveArmIK(shoulder: Vec2, target: Vec2, upperLen: number, foreLen: number, elbowUp: boolean = false): { mid: Vec2; end: Vec2 } {
  const dx = target.x - shoulder.x;
  const bendDir: 1 | -1 = elbowUp ? (dx >= 0 ? -1 : 1) : dx >= 0 ? 1 : -1;
  return solve2BoneIK(shoulder, target, upperLen, foreLen, bendDir);
}

function solveEnemyHumanoidPose(
  e: EnemyEntity,
  spec: EnemyRigSpec,
  time: number,
): SolvedEnemyPose {
  const p = spec.proportions;
  const phaseSeed = e.x * 0.03 + e.animTime * 0.7;
  const breath = Math.sin(time * 2.6 + phaseSeed);
  const speed = Math.abs(e.vx);
  const isMoving = speed > 4 && e.state !== 'dying' && e.state !== 'staggered';
  const isChase = e.state === 'chase';

  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isRecover = e.state === 'recover';
  const isStaggered = e.state === 'staggered';
  const isHurt = e.state === 'hurt';
  const isGuard = e.state === 'guard';
  const isDying = e.state === 'dying';
  const isStoneSentinel = e.type === 'thach_binh' && Boolean(e.ambushHidden) && !isDying;

  const coilT = isWindup ? smoothstep(clamp(1 - e.stateTimer / p.nominalWindup, 0, 1)) : 0;
  const swingT = isAttack ? clamp(1 - e.stateTimer / p.nominalAttack, 0, 1) : 0;
  const swingEase = 1 - Math.pow(1 - swingT, 3);
  const recoverT = isRecover ? smoothstep(clamp(e.stateTimer / 0.72, 0, 1)) : 0;

  const deathElapsed = isDying ? Math.max(0, ENEMY_DEATH_DURATION_SEC - e.stateTimer) : 0;
  const collapseT = isDying ? smoothstep(clamp(deathElapsed / ENEMY_DEATH_COLLAPSE_SEC, 0, 1)) : 0;
  const ashT = isDying
    ? clamp((deathElapsed - ENEMY_DEATH_COLLAPSE_SEC) / Math.max(0.01, ENEMY_DEATH_DURATION_SEC - ENEMY_DEATH_COLLAPSE_SEC), 0, 1)
    : 0;

  const tremble = isStaggered ? Math.sin(time * 26 + phaseSeed) * 0.85 : 0;

  // Standing hip height from ground (slightly bent natural knees)
  const standHipY = -(p.thighLen + p.shinLen - 0.9);
  const hoverY = spec.floating && !isDying ? -3.2 + Math.sin(time * 3.4 + phaseSeed) * 1.4 : 0;

  // Stride targets in ground space (one foot plants and pushes back, other swings forward in arc)
  const strideCycle = (e.animTime * p.strideFreq) % (Math.PI * 2);
  const strideAmp = isMoving ? p.strideLen * (isChase ? 1.12 : 0.82) : 0;

  const computeFootTarget = (cycleAngle: number, baseFootX: number): Vec2 => {
    if (!isMoving) {
      return { x: baseFootX, y: 0 };
    }
    const norm = ((cycleAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (norm < Math.PI) {
      // Swing forward in air
      const u = norm / Math.PI;
      return {
        x: baseFootX + (-1 + 2 * u) * strideAmp,
        y: -Math.sin(u * Math.PI) * 3.2,
      };
    } else {
      // Planted pushback along ground
      const u = (norm - Math.PI) / Math.PI;
      return {
        x: baseFootX + (1 - 2 * u) * strideAmp,
        y: 0,
      };
    }
  };

  let backFootTarget = computeFootTarget(strideCycle + Math.PI, -2.1);
  let frontFootTarget = computeFootTarget(strideCycle, 2.3);

  // Base torso lean & hip displacement
  let torsoAngle = spec.hunchBase + (isChase && isMoving ? 0.14 : isMoving ? 0.06 : 0) + breath * 0.02;
  let headTilt = 0.08;
  let hipX = 0;
  let hipY = standHipY + hoverY + breath * 0.35 + (isMoving ? -Math.abs(Math.sin(strideCycle)) * 0.8 : 0);

  const isShieldCrouching =
    e.type === 'thiet_giap_cam_ve' && (isGuard || Boolean(e.shieldBlockActive));

  if (isStoneSentinel) {
    // Crouched motionless stone-statue sentinel pose until awakened
    torsoAngle = 0.28;
    headTilt = 0.16;
    hipX = -0.6;
    hipY = standHipY + 3.4;
    backFootTarget = { x: -3.2, y: 0 };
    frontFootTarget = { x: 3.0, y: 0 };
  } else if (isShieldCrouching) {
    // Heavy citadel guard crouches forward behind embossed bronze shield
    torsoAngle = spec.hunchBase + 0.22;
    headTilt = 0.14;
    hipY += 2.6;
    if (!isMoving) {
      backFootTarget = { x: -4.2, y: 0 };
      frontFootTarget = { x: 4.5, y: 0 };
    }
  } else if (isGuard) {
    torsoAngle = spec.hunchBase * 0.7 + 0.16;
    hipY += 1.2;
    if (!isMoving) {
      backFootTarget = { x: -3.6, y: 0 };
      frontFootTarget = { x: 4.0, y: 0 };
    }
  }

  if (isWindup) {
    // Coiled skeletal anticipation: lean back -X or crouch deeply before exploding forward
    if (spec.moveStyle === 'matchlock_aim') {
      // Braced firing stance: torso leans steadily into matchlock stock
      torsoAngle = spec.hunchBase + 0.1 * coilT;
      hipX = -1.2 * coilT;
      hipY += 1.0 * coilT;
      backFootTarget = { x: -3.8, y: 0 };
      frontFootTarget = { x: 3.2, y: 0 };
    } else if (spec.moveStyle === 'hand_cannon') {
      // Heavy artilleryman braces wide, leaning forward slightly against shoulder cannon weight
      torsoAngle = spec.hunchBase + 0.16 * coilT;
      hipX = -1.8 * coilT;
      hipY += 1.6 * coilT;
      backFootTarget = { x: -4.6, y: 0 };
      frontFootTarget = { x: 3.6, y: 0 };
    } else if (isShieldCrouching) {
      // Shield-charge windup: stays crouched low behind bronze shield
      torsoAngle = spec.hunchBase + 0.28 * coilT;
      hipX = -1.4 * coilT;
      hipY += 2.8;
      backFootTarget = { x: -4.5, y: 0 };
      frontFootTarget = { x: 3.8, y: 0 };
    } else if (spec.moveStyle === 'claw_lunge' || spec.moveStyle === 'bow_draw') {
      torsoAngle = spec.hunchBase - 0.28 * coilT;
      hipX = -2.4 * coilT;
      hipY += (spec.moveStyle === 'claw_lunge' ? 2.8 : 1.0) * coilT;
      backFootTarget = { x: -4.2 * coilT - 1.5, y: 0 };
      frontFootTarget = { x: 2.6, y: 0 };
    } else {
      torsoAngle = spec.hunchBase - 0.36 * coilT;
      hipX = -2.6 * coilT;
      hipY += 1.5 * coilT;
      backFootTarget = { x: -4.0 * coilT - 1.5, y: 0 };
      frontFootTarget = { x: 2.2, y: 0 };
    }
    headTilt = isShieldCrouching ? 0.12 : -0.14 * coilT;
  } else if (isAttack) {
    // Explosive forward lunge: torso snaps forward +X, front foot stamps forward
    if (spec.moveStyle === 'matchlock_aim') {
      // Crisp flintlock recoil kick
      const recoil = 1 - swingEase;
      torsoAngle = spec.hunchBase - 0.18 * recoil;
      hipX = -1.5 * recoil;
    } else if (spec.moveStyle === 'hand_cannon') {
      // Heavy mortar recoil kickback
      const recoil = 1 - swingEase;
      torsoAngle = spec.hunchBase - 0.28 * recoil;
      hipX = -2.6 * recoil;
      hipY += 1.0 * recoil;
      backFootTarget = { x: -4.8, y: 0 };
      frontFootTarget = { x: 3.2, y: 0 };
    } else if (spec.moveStyle === 'bow_draw') {
      torsoAngle = spec.hunchBase - 0.16 * (1 - swingEase);
      hipX = -1.2 * (1 - swingEase);
    } else if (spec.moveStyle === 'staff_cast') {
      torsoAngle = spec.hunchBase + 0.24 * swingEase;
      hipX = 2.0 * swingEase;
    } else {
      torsoAngle = spec.hunchBase + 0.42 * swingEase;
      hipX = 3.8 * swingEase;
      hipY += 1.6 * swingEase;
      backFootTarget = { x: -4.8, y: 0 };
      frontFootTarget = { x: 5.2 * swingEase + 2.0, y: 0 };
    }
    headTilt = 0.04;
  } else if (isRecover) {
    // Follow-through tapering back into stance
    torsoAngle = spec.hunchBase + 0.28 * recoverT;
    hipX = 2.0 * recoverT;
    hipY += 1.1 * recoverT;
    headTilt = 0.22 * recoverT;
  } else if (isStaggered) {
    // Hunched reeling back posture, head bowed, trembling knees
    torsoAngle = spec.hunchBase + 0.45 + Math.sin(time * 18) * 0.04;
    hipX = -1.4 + tremble * 0.45;
    hipY += 2.6;
    headTilt = 0.52;
    backFootTarget = { x: -3.2, y: 0 };
    frontFootTarget = { x: 3.4, y: 0 };
  } else if (isHurt) {
    torsoAngle = spec.hunchBase - 0.32;
    hipX = -2.2;
    hipY += 0.8;
    headTilt = -0.25;
  } else if (isDying) {
    // Stage 1: buckling onto knees then collapsing forward into ash
    const kneeDrop = clamp(collapseT * 1.4, 0, 1);
    const faceplant = clamp((collapseT - 0.42) / 0.58, 0, 1);
    hipY = standHipY + (Math.abs(standHipY) - 5.8) * kneeDrop + 2.5 * faceplant;
    hipX = -1.5 * kneeDrop + 3.8 * faceplant;
    torsoAngle = spec.hunchBase + 0.42 * kneeDrop + 0.82 * faceplant;
    headTilt = 0.45 * collapseT;
    backFootTarget = { x: -4.8, y: 0 };
    frontFootTarget = { x: 1.8, y: 0 };
  }

  // Solve 2-bone IK for legs (unless floating wraith, which computes gentle dangling anchor)
  const backHip: Vec2 = { x: hipX - 1.1, y: hipY };
  const frontHip: Vec2 = { x: hipX + 1.1, y: hipY };

  let backLeg = solve2BoneIK(backHip, backFootTarget, p.thighLen, p.shinLen, -1);
  let frontLeg = solve2BoneIK(frontHip, frontFootTarget, p.thighLen, p.shinLen, -1);

  if (!spec.floating && !isDying) {
    // Keep lowest planted foot firmly on y = 0 ground line
    const lowestY = Math.max(backLeg.end.y, frontLeg.end.y);
    const groundShift = -lowestY;
    hipY += groundShift;
    backHip.y += groundShift;
    frontHip.y += groundShift;
    backLeg = {
      mid: { x: backLeg.mid.x, y: backLeg.mid.y + groundShift },
      end: { x: backLeg.end.x, y: backLeg.end.y + groundShift },
    };
    frontLeg = {
      mid: { x: frontLeg.mid.x, y: frontLeg.mid.y + groundShift },
      end: { x: frontLeg.end.x, y: frontLeg.end.y + groundShift },
    };
  }

  const hip: Vec2 = { x: hipX, y: hipY };
  const chest: Vec2 = {
    x: hip.x + Math.sin(torsoAngle) * p.torsoLen,
    y: hip.y - Math.cos(torsoAngle) * p.torsoLen,
  };
  const headDist = spec.category === 'heavy_elite' ? 5.2 : 4.5;
  const head: Vec2 = {
    x: chest.x + Math.sin(torsoAngle + headTilt) * headDist,
    y: chest.y - Math.cos(torsoAngle + headTilt) * headDist,
  };

  const backShoulder: Vec2 = { x: chest.x - 1.5, y: chest.y + 1.2 };
  const frontShoulder: Vec2 = { x: chest.x + 1.4, y: chest.y + 1.4 };

  // Compute hand target positions & weapon angles for each moveset archetype!
  let frontHandTarget: Vec2 = { x: frontShoulder.x + 6, y: frontShoulder.y + 4 };
  let backHandTarget: Vec2 = { x: backShoulder.x + 3, y: backShoulder.y + 5 };
  let weaponAngle = -0.35;
  let offhandAngle = 0.35;
  let bowPull = 0;
  let elbowUpFront = false;

  const armReach = p.upperArmLen + p.foreArmLen - 0.6;

  if (isStoneSentinel) {
    // Motionless crouched arms tucked onto upright planted stone halberd
    frontHandTarget = { x: frontShoulder.x + 3.6, y: frontShoulder.y + 5.2 };
    backHandTarget = { x: backShoulder.x + 4.4, y: backShoulder.y + 4.0 };
    weaponAngle = -1.48;
  } else if (isDying) {
    frontHandTarget = { x: frontShoulder.x + 4.5, y: Math.min(-1.0, frontShoulder.y + 9 * collapseT + 4) };
    backHandTarget = { x: backShoulder.x + 2.5, y: Math.min(-1.0, backShoulder.y + 8 * collapseT + 4) };
    weaponAngle = 0.25 + 1.1 * collapseT;
    offhandAngle = 0.8 * collapseT;
  } else if (isStaggered) {
    frontHandTarget = { x: frontShoulder.x + 4.5 + tremble * 0.4, y: frontShoulder.y + 8.5 };
    backHandTarget = { x: backShoulder.x + 2.5 - tremble * 0.4, y: backShoulder.y + 8.5 };
    weaponAngle = 0.95 + tremble * 0.08;
    offhandAngle = 0.85;
  } else if (isHurt) {
    frontHandTarget = { x: frontShoulder.x + 2.0, y: frontShoulder.y + 4.5 };
    backHandTarget = { x: backShoulder.x - 2.5, y: backShoulder.y + 3.5 };
    weaponAngle = -0.9;
  } else {
    switch (spec.moveStyle) {
      case 'bow_draw': {
        // Front hand holds bow forward; back hand smoothly draws string back toward cheek during windup!
        if (isWindup) {
          bowPull = coilT;
          frontHandTarget = { x: frontShoulder.x + armReach * 0.9, y: frontShoulder.y - 0.8 };
          backHandTarget = {
            x: frontHandTarget.x - (3.0 + 7.5 * coilT),
            y: frontShoulder.y - 1.0,
          };
          weaponAngle = 0;
        } else if (isAttack) {
          bowPull = Math.max(0, 1 - swingEase * 3.2);
          frontHandTarget = { x: frontShoulder.x + armReach * 0.9, y: frontShoulder.y - 0.8 };
          backHandTarget = {
            x: backShoulder.x + 1.0 - 2.5 * swingEase,
            y: backShoulder.y + 1.5,
          };
          weaponAngle = -0.05;
        } else {
          const sway = Math.sin(time * 2.4 + phaseSeed) * 0.8;
          frontHandTarget = { x: frontShoulder.x + 6.8, y: frontShoulder.y + 2.8 + sway * 0.4 };
          backHandTarget = { x: backShoulder.x + 3.2, y: backShoulder.y + 4.8 + sway * 0.4 };
          weaponAngle = 0.25;
        }
        break;
      }

      case 'spear_thrust': {
        if (isWindup) {
          // Coiled spear pulled back behind shoulder ready to impale
          frontHandTarget = {
            x: frontShoulder.x - 5.5 * coilT + 2.0,
            y: frontShoulder.y - 2.5 * coilT + 2.0,
          };
          backHandTarget = {
            x: backShoulder.x + 4.0 * (1 - coilT) - 1.5 * coilT,
            y: backShoulder.y + 3.0,
          };
          weaponAngle = -0.14 * coilT;
          elbowUpFront = coilT > 0.45;
        } else if (isAttack) {
          // Explosive horizontal spear thrust +X
          frontHandTarget = {
            x: frontShoulder.x + armReach * (0.35 + 0.65 * swingEase),
            y: frontShoulder.y + 0.5,
          };
          backHandTarget = {
            x: backShoulder.x + 5.5 * swingEase,
            y: backShoulder.y + 1.5,
          };
          weaponAngle = 0.03;
        } else if (isGuard) {
          frontHandTarget = { x: frontShoulder.x + 5.2, y: frontShoulder.y + 3.5 };
          backHandTarget = { x: backShoulder.x + 7.5, y: backShoulder.y + 2.0 };
          weaponAngle = -0.35;
          offhandAngle = 0;
        } else {
          const swing = isMoving ? Math.sin(strideCycle) * 1.8 : Math.sin(time * 2.5 + phaseSeed) * 0.6;
          frontHandTarget = { x: frontShoulder.x + 4.5 + swing * 0.6, y: frontShoulder.y + 4.5 };
          backHandTarget = { x: backShoulder.x + 5.2 - swing * 0.5, y: backShoulder.y + 3.8 };
          weaponAngle = -0.28 + swing * 0.05;
          offhandAngle = 0.05;
        }
        break;
      }

      case 'halberd_mixed': {
        const isBombThrow = e.attackIndex === 1;
        if (isShieldCrouching && !isWindup && !isAttack) {
          // Crouched behind embossed bronze shield (+X), long halberd cocked back
          frontHandTarget = { x: frontShoulder.x + 2.5, y: frontShoulder.y + 3.8 };
          backHandTarget = { x: backShoulder.x + 9.2, y: backShoulder.y + 1.8 };
          weaponAngle = -0.82;
          offhandAngle = 0;
        } else if (isShieldCrouching && (isWindup || isAttack)) {
          // Shield-ram charge forward behind bronze shield!
          frontHandTarget = { x: frontShoulder.x + 2.2, y: frontShoulder.y + 3.2 };
          backHandTarget = { x: backShoulder.x + (isAttack ? 11.2 : 9.6), y: backShoulder.y + 1.2 };
          weaponAngle = isAttack ? -0.25 : -1.25;
          offhandAngle = 0;
        } else if (isWindup) {
          if (isBombThrow) {
            frontHandTarget = { x: frontShoulder.x + 4.0, y: frontShoulder.y + 4.0 };
            backHandTarget = { x: backShoulder.x - 5.5 * coilT, y: backShoulder.y - 7.5 * coilT };
            weaponAngle = -0.55;
          } else {
            frontHandTarget = { x: frontShoulder.x - 5.0 * coilT + 2, y: frontShoulder.y - 3.5 * coilT + 1 };
            backHandTarget = { x: backShoulder.x + 2, y: backShoulder.y + 3 };
            weaponAngle = -0.45 - 0.6 * coilT;
            elbowUpFront = coilT > 0.5;
          }
        } else if (isAttack) {
          if (isBombThrow) {
            frontHandTarget = { x: frontShoulder.x + 4.5, y: frontShoulder.y + 4.5 };
            backHandTarget = { x: backShoulder.x + 9.5 * swingEase, y: backShoulder.y - 2.0 + 3.0 * swingEase };
            weaponAngle = -0.4;
          } else {
            frontHandTarget = { x: frontShoulder.x + armReach * swingEase, y: frontShoulder.y + 1.0 };
            backHandTarget = { x: backShoulder.x + 5.0 * swingEase, y: backShoulder.y + 2.0 };
            weaponAngle = -0.8 + 1.0 * swingEase;
          }
        } else if (isGuard) {
          frontHandTarget = { x: frontShoulder.x + 6.0, y: frontShoulder.y + 3.2 };
          backHandTarget = { x: backShoulder.x + 4.5, y: backShoulder.y + 4.0 };
          weaponAngle = -0.52;
        } else {
          const swing = isMoving ? Math.sin(strideCycle) * 1.6 : breath * 0.4;
          frontHandTarget = { x: frontShoulder.x + 5.0 + swing * 0.5, y: frontShoulder.y + 4.0 };
          backHandTarget = { x: backShoulder.x + 3.0 - swing * 0.5, y: backShoulder.y + 4.5 };
          weaponAngle = -0.48 + swing * 0.04;
        }
        break;
      }

      case 'matchlock_aim': {
        if (isWindup) {
          // Two-handed leveled matchlock aim (+X): back hand at lock/trigger, front hand supporting barrel
          backHandTarget = { x: backShoulder.x + 4.2, y: backShoulder.y + 1.2 };
          frontHandTarget = { x: frontShoulder.x + 8.8, y: frontShoulder.y + 0.8 };
          weaponAngle = -0.02;
        } else if (isAttack) {
          const recoil = 1 - swingEase;
          backHandTarget = { x: backShoulder.x + 3.2, y: backShoulder.y + 0.6 };
          frontHandTarget = { x: frontShoulder.x + 7.8, y: frontShoulder.y - 0.8 * recoil };
          weaponAngle = -0.18 * recoil;
        } else {
          const sway = isMoving ? Math.sin(strideCycle) * 0.9 : breath * 0.35;
          backHandTarget = { x: backShoulder.x + 3.5, y: backShoulder.y + 3.2 + sway * 0.3 };
          frontHandTarget = { x: frontShoulder.x + 7.4, y: frontShoulder.y + 3.8 + sway * 0.4 };
          weaponAngle = 0.2 + sway * 0.03;
        }
        break;
      }

      case 'hand_cannon': {
        if (isWindup) {
          // Heavy bronze mortar braced tightly atop front shoulder
          backHandTarget = { x: backShoulder.x + 2.2, y: backShoulder.y - 0.5 };
          frontHandTarget = { x: frontShoulder.x + 7.4, y: frontShoulder.y - 1.2 };
          weaponAngle = -0.06;
        } else if (isAttack) {
          const recoil = 1 - swingEase;
          backHandTarget = { x: backShoulder.x + 1.0, y: backShoulder.y - 0.4 };
          frontHandTarget = { x: frontShoulder.x + 6.4, y: frontShoulder.y - 2.6 * recoil - 0.6 };
          weaponAngle = -0.36 * recoil - 0.08;
        } else {
          const lug = isMoving ? Math.sin(strideCycle) * 1.1 : breath * 0.4;
          backHandTarget = { x: backShoulder.x + 2.4, y: backShoulder.y + 2.4 + lug * 0.3 };
          frontHandTarget = { x: frontShoulder.x + 6.5, y: frontShoulder.y + 1.8 + lug * 0.4 };
          weaponAngle = -0.16 + lug * 0.02;
        }
        break;
      }

      case 'heavy_overhead': {
        if (isWindup) {
          // Massive executioner weapon hoisted high overhead behind head (-2.1 rad)
          const raise = coilT;
          frontHandTarget = {
            x: frontShoulder.x + 2.5 - 6.5 * raise,
            y: frontShoulder.y + 2.0 - 11.5 * raise,
          };
          backHandTarget = {
            x: backShoulder.x + 1.5 - 5.5 * raise,
            y: backShoulder.y + 2.5 - 10.5 * raise,
          };
          weaponAngle = -0.85 - 1.35 * raise;
          elbowUpFront = raise > 0.35;
        } else if (isAttack) {
          // Crushing overhead cleave down to target arc (+0.55 rad)
          const ang = -2.2 + 2.75 * swingEase;
          frontHandTarget = {
            x: frontShoulder.x + Math.cos(ang * 0.65) * armReach * 0.92,
            y: frontShoulder.y + Math.sin(ang * 0.65) * armReach * 0.85 + 2.0,
          };
          backHandTarget = {
            x: frontHandTarget.x - 2.2,
            y: frontHandTarget.y + 1.2,
          };
          weaponAngle = ang;
        } else if (isGuard) {
          frontHandTarget = { x: frontShoulder.x + 6.5, y: frontShoulder.y + 4.0 };
          backHandTarget = { x: backShoulder.x + 7.5, y: backShoulder.y + 3.5 };
          weaponAngle = -1.25;
          offhandAngle = 0;
        } else {
          const sway = isMoving ? Math.sin(strideCycle) * 1.8 : breath * 0.5;
          frontHandTarget = { x: frontShoulder.x + 5.5 + sway * 0.5, y: frontShoulder.y + 4.8 };
          backHandTarget = { x: backShoulder.x + 4.5 - sway * 0.4, y: backShoulder.y + 4.5 };
          weaponAngle = -1.55 + sway * 0.04;
          offhandAngle = 0.05;
        }
        break;
      }

      case 'blade_cleave': {
        const upSlash = (e.comboSwingIndex ?? 0) % 2 === 1;
        if (isWindup) {
          if (upSlash) {
            frontHandTarget = { x: frontShoulder.x - 4.0 * coilT, y: frontShoulder.y + 5.5 * coilT };
            weaponAngle = 0.85 * coilT + 0.3;
          } else {
            frontHandTarget = { x: frontShoulder.x - 4.5 * coilT + 1.5, y: frontShoulder.y - 8.0 * coilT };
            weaponAngle = -2.05 * coilT - 0.35;
            elbowUpFront = coilT > 0.4;
          }
          backHandTarget = { x: backShoulder.x - 3.5 * coilT, y: backShoulder.y + 4.0 };
        } else if (isAttack) {
          const ang = upSlash ? 1.15 - 1.95 * swingEase : -2.2 + 2.55 * swingEase;
          frontHandTarget = {
            x: frontShoulder.x + Math.cos(ang * 0.6) * armReach * 0.94,
            y: frontShoulder.y + Math.sin(ang * 0.6) * armReach * 0.88 + 1.0,
          };
          backHandTarget = { x: backShoulder.x - 3.0, y: backShoulder.y + 4.2 };
          weaponAngle = ang;
        } else {
          const swing = isMoving ? Math.sin(strideCycle) * 2.2 : breath * 0.5;
          frontHandTarget = { x: frontShoulder.x + 5.5 + swing * 0.5, y: frontShoulder.y + 4.2 };
          backHandTarget = { x: backShoulder.x - 2.5 - swing * 0.5, y: backShoulder.y + 5.2 };
          weaponAngle = -0.52 + swing * 0.06;
        }
        break;
      }

      case 'staff_cast': {
        if (isWindup) {
          // Raising lantern orb high overhead while chanting
          frontHandTarget = {
            x: frontShoulder.x + 6.5,
            y: frontShoulder.y + 1.0 - 7.5 * coilT,
          };
          backHandTarget = {
            x: backShoulder.x + 5.0,
            y: backShoulder.y + 2.0 - 4.5 * coilT,
          };
          weaponAngle = -0.9 - 0.45 * coilT;
          elbowUpFront = coilT > 0.5;
        } else if (isAttack) {
          frontHandTarget = {
            x: frontShoulder.x + armReach * (0.65 + 0.35 * swingEase),
            y: frontShoulder.y - 1.5 + 2.0 * swingEase,
          };
          backHandTarget = { x: backShoulder.x + 4.0, y: backShoulder.y + 3.0 };
          weaponAngle = -0.25 + 0.35 * swingEase;
        } else {
          const floatWave = Math.sin(time * 2.8 + phaseSeed) * 1.1;
          frontHandTarget = { x: frontShoulder.x + 6.2, y: frontShoulder.y + 2.0 + floatWave };
          backHandTarget = { x: backShoulder.x + 2.8, y: backShoulder.y + 4.2 - floatWave * 0.6 };
          weaponAngle = -0.65;
        }
        break;
      }

      case 'claw_lunge':
      default: {
        if (isWindup) {
          // Beastly coiled crouch: both clawed arms pulled sharply back behind torso
          frontHandTarget = {
            x: frontShoulder.x - 6.8 * coilT,
            y: frontShoulder.y - 3.5 * coilT + 2.5,
          };
          backHandTarget = {
            x: backShoulder.x - 7.8 * coilT,
            y: backShoulder.y - 1.5 * coilT + 3.0,
          };
          weaponAngle = -2.15 * coilT - 0.2;
          offhandAngle = -2.35 * coilT;
          elbowUpFront = coilT > 0.4;
        } else if (isAttack) {
          // Explosive forward raking claw swipe
          frontHandTarget = {
            x: frontShoulder.x + armReach * (0.4 + 0.6 * swingEase),
            y: frontShoulder.y + 1.5 + 2.5 * swingEase,
          };
          backHandTarget = {
            x: backShoulder.x + armReach * (0.2 + 0.55 * swingEase),
            y: backShoulder.y + 2.5,
          };
          weaponAngle = -0.3 + 0.75 * swingEase;
          offhandAngle = 0.25 * swingEase;
        } else {
          const swing = isMoving ? Math.sin(strideCycle) * 2.8 : breath * 0.7;
          frontHandTarget = { x: frontShoulder.x + 6.2 + swing * 0.8, y: frontShoulder.y + 6.0 };
          backHandTarget = { x: backShoulder.x + 4.5 - swing * 0.8, y: backShoulder.y + 6.4 };
          weaponAngle = 0.42 + swing * 0.07;
          offhandAngle = 0.52 - swing * 0.07;
        }
        break;
      }
    }
  }

  const backArm = solveArmIK(backShoulder, backHandTarget, p.upperArmLen, p.foreArmLen, false);
  const frontArm = solveArmIK(frontShoulder, frontHandTarget, p.upperArmLen, p.foreArmLen, elbowUpFront);

  return {
    hip,
    chest,
    head,
    torsoAngle,
    headTilt,
    backHip,
    frontHip,
    backKnee: backLeg.mid,
    backFoot: backLeg.end,
    frontKnee: frontLeg.mid,
    frontFoot: frontLeg.end,
    backShoulder,
    backElbow: backArm.mid,
    backHand: backArm.end,
    frontShoulder,
    frontElbow: frontArm.mid,
    frontHand: frontArm.end,
    weaponAngle,
    offhandAngle,
    bowPull,
    coilT,
    swingT,
    collapseT,
    ashT,
    strideSpeed: isMoving ? speed : 0,
    tremble,
  };
}

/** Draws gnarled branching roots on feet for the 3 Tree-Demon EnemyTypes */
function drawTreeRootFoot(buf: HumanoidPixelBuffer, foot: Vec2, isBack: boolean, pal: HumanoidPalette, z: number): void {
  const base = isBack ? darkenHex(pal.armorBase, 0.72) : pal.armorBase;
  const hi = isBack ? darkenHex(pal.armorHi, 0.72) : pal.armorHi;
  const dark = isBack ? darkenHex(pal.armorDark, 0.72) : pal.armorDark;
  buf.drawTaperedLimb(foot.x, foot.y - 1, foot.x + 3.2, 0, 1.1, 0.5, base, hi, dark, z);
  buf.drawTaperedLimb(foot.x, foot.y - 1, foot.x - 2.6, 0, 1.0, 0.5, dark, base, pal.outline, z);
}

/** Draws a curved warbow, pulled bowstring to drawing hand, and nocked arrow */
function drawArticulatedBowAndArrow(
  buf: HumanoidPixelBuffer,
  bowHand: Vec2,
  drawHand: Vec2,
  aimAngle: number,
  pullFactor: number,
  pal: HumanoidPalette,
  accentHex: string,
  z: number,
): void {
  const ux = Math.cos(aimAngle);
  const uy = Math.sin(aimAngle);
  const nx = -uy;
  const ny = ux;
  const bx = bowHand.x + ux * 2.5;
  const by = bowHand.y + uy * 2.5;
  const tipTop = { x: bx - ux * 2.2 - nx * 7.8, y: by - uy * 2.2 - ny * 7.8 };
  const tipBot = { x: bx - ux * 2.2 + nx * 7.8, y: by - uy * 2.2 + ny * 7.8 };

  // Curved bow limbs
  buf.drawTaperedLimb(bx, by, tipTop.x, tipTop.y, 1.1, 0.65, pal.trimBase, pal.trimHi, pal.trimDark, z);
  buf.drawTaperedLimb(bx, by, tipBot.x, tipBot.y, 1.1, 0.65, pal.trimBase, pal.trimHi, pal.trimDark, z);

  // Taut bowstring anchored to drawing hand during windup!
  const stringAnchor = pullFactor > 0.08 ? drawHand : { x: (tipTop.x + tipBot.x) * 0.5, y: (tipTop.y + tipBot.y) * 0.5 };
  buf.drawTaperedLimb(tipTop.x, tipTop.y, stringAnchor.x, stringAnchor.y, 0.4, 0.4, '#e5dcc5', '#ffffff', '#8a8270', z - 1);
  buf.drawTaperedLimb(tipBot.x, tipBot.y, stringAnchor.x, stringAnchor.y, 0.4, 0.4, '#e5dcc5', '#ffffff', '#8a8270', z - 1);

  // Nocked arrow pulled smoothly during windup
  if (pullFactor > 0.12) {
    const arrowTipX = bx + ux * 5.2;
    const arrowTipY = by + uy * 5.2;
    buf.drawTaperedLimb(stringAnchor.x, stringAnchor.y, arrowTipX, arrowTipY, 0.55, 0.55, '#5c4028', '#8f6948', '#2b1b10', z + 1);
    buf.disc(arrowTipX, arrowTipY, 1.2, accentHex, '#ffffff', pal.trimDark, z + 2);
  }
}

/**
 * Draws a crisp 15th–16th century Đại Việt brass-bound matchlock (*súng hỏa mai*)
 * with an optional pixelated amber priming-pan spark cluster on the lockplate.
 */
function drawMatchlockRifle(
  buf: HumanoidPixelBuffer,
  backHand: Vec2,
  frontHand: Vec2,
  aimAngle: number,
  pal: HumanoidPalette,
  showSpark: boolean,
  time: number,
  z: number,
): void {
  const ux = Math.cos(aimAngle);
  const uy = Math.sin(aimAngle);
  const nx = -uy;
  const ny = ux;

  // Walnut buttstock extending behind backHand toward shoulder
  const buttX = backHand.x - ux * 4.5 - nx * 0.8;
  const buttY = backHand.y - uy * 4.5 - ny * 0.8;
  const foreX = frontHand.x + ux * 1.5;
  const foreY = frontHand.y + uy * 1.5;
  const muzzleX = backHand.x + ux * 15.5;
  const muzzleY = backHand.y + uy * 15.5;

  // Wooden stock & fore-end
  buf.drawTaperedLimb(buttX, buttY, foreX, foreY, 1.45, 0.95, '#4a2b18', '#734426', '#21120a', z);
  // Long iron matchlock barrel
  buf.drawTaperedLimb(backHand.x, backHand.y - 0.6, muzzleX, muzzleY - 0.6, 0.95, 0.8, pal.steelBase, pal.steelHi, pal.steelDark, z + 1);
  // Brass barrel bands & flared brass muzzle ring
  for (const bandU of [0.35, 0.72, 0.98]) {
    const bx = backHand.x + ux * (15.5 * bandU);
    const by = backHand.y - 0.6 + uy * (15.5 * bandU);
    buf.drawTaperedLimb(bx - nx * 0.8, by - ny * 0.8, bx + nx * 1.0, by + ny * 1.0, 0.7, 0.7, pal.trimBase, pal.trimHi, pal.trimDark, z + 2);
  }
  // Brass lockplate & serpentine match-holder at breech
  const lockX = backHand.x + ux * 2.2;
  const lockY = backHand.y - 1.2 + uy * 2.2;
  buf.rect(lockX - 1, lockY, 3, 2, pal.trimBase, z + 2);
  buf.px(lockX, lockY - 1, pal.trimHi, z + 2);

  // Crisp pixelated amber priming-pan spark cluster (ZERO circular flare blobs!)
  if (showSpark) {
    const flicker = Math.floor(time * 28) % 3;
    buf.px(lockX, lockY - 1, '#ffffff', z + 4);
    buf.px(lockX + 1, lockY - 2, '#fef08a', z + 4);
    buf.px(lockX - 1, lockY - 2, '#fbbf24', z + 4);
    buf.px(lockX + (flicker - 1), lockY - 3, '#f97316', z + 4);
    if (flicker !== 1) {
      buf.px(lockX + 2, lockY - 1, '#fbbf24', z + 4);
      buf.px(lockX - 2, lockY - 3, '#fde047', z + 4);
    }
  }
}

/**
 * Draws a heavy portable cast-bronze hand-cannon / mortar (*thần công cầm tay*)
 * braced on shoulder with iron reinforcing hoops and touchhole fuse sparks.
 */
function drawHandCannonMortar(
  buf: HumanoidPixelBuffer,
  backHand: Vec2,
  aimAngle: number,
  pal: HumanoidPalette,
  showSpark: boolean,
  time: number,
  z: number,
): void {
  const ux = Math.cos(aimAngle);
  const uy = Math.sin(aimAngle);
  const nx = -uy;
  const ny = ux;

  // Rear wooden tiller stock gripped by backHand
  const tillerEndX = backHand.x - ux * 4.5;
  const tillerEndY = backHand.y - uy * 4.5;
  const breechX = backHand.x + ux * 1.2;
  const breechY = backHand.y + uy * 1.2;
  const muzzleX = backHand.x + ux * 14.5;
  const muzzleY = backHand.y + uy * 14.5;

  buf.drawTaperedLimb(tillerEndX, tillerEndY, breechX, breechY, 1.3, 1.5, '#3d2416', '#633c25', '#1c0f08', z);
  // Thick cast-bronze cannon barrel
  buf.drawTaperedLimb(breechX, breechY - 0.5, muzzleX, muzzleY - 0.5, 2.35, 2.1, pal.steelBase, pal.steelHi, pal.steelDark, z + 1);
  // Flared cast-bronze mortar bell mouth
  buf.drawTaperedLimb(muzzleX - ux * 1.4, muzzleY - 0.5 - uy * 1.4, muzzleX + ux * 0.8, muzzleY - 0.5 + uy * 0.8, 2.75, 2.75, pal.trimBase, pal.trimHi, pal.steelDark, z + 2);
  buf.px(muzzleX + ux * 1.2, muzzleY - 0.5 + uy * 1.2, '#0b070a', z + 3);
  // 2 dark-iron reinforcing hoops
  for (const hoopU of [0.28, 0.66]) {
    const hx = breechX + ux * (13.0 * hoopU);
    const hy = breechY - 0.5 + uy * (13.0 * hoopU);
    buf.drawTaperedLimb(hx - nx * 2.1, hy - ny * 2.1, hx + nx * 2.1, hy + ny * 2.1, 0.9, 0.9, '#1f242d', '#475569', '#0b070a', z + 2);
  }
  // Touchhole & fuse cord at breech
  const fuseX = breechX + ux * 1.8 - nx * 2.0;
  const fuseY = breechY - 0.5 + uy * 1.8 - ny * 2.0;
  buf.px(fuseX, fuseY, pal.trimHi, z + 2);
  buf.px(fuseX - 1, fuseY - 1, '#57534e', z + 2);
  if (showSpark) {
    const flick = Math.floor(time * 30) % 2;
    buf.px(fuseX - 1, fuseY - 2, '#ffffff', z + 4);
    buf.px(fuseX - 2 + flick, fuseY - 3, '#fef08a', z + 4);
    buf.px(fuseX, fuseY - 3, '#f97316', z + 4);
    buf.px(fuseX - 2, fuseY - 1 - flick, '#fbbf24', z + 4);
  }
}

/** Draws an embossed round bronze citadel shield (*khiên đồng*) with central boss & rivets */
function drawEmbossedBronzeShield(
  buf: HumanoidPixelBuffer,
  hand: Vec2,
  angle: number,
  pal: HumanoidPalette,
  radius: number,
  z: number,
): void {
  const sx = hand.x + Math.cos(angle) * 2.2;
  const sy = hand.y + Math.sin(angle) * 2.2;
  buf.disc(sx, sy, radius, pal.armorDark, pal.armorHi, pal.outline, z);
  buf.disc(sx + 0.4, sy, radius * 0.78, pal.trimDark, pal.trimBase, pal.armorDark, z + 1);
  buf.disc(sx + 0.7, sy, radius * 0.42, pal.trimBase, pal.trimHi, pal.trimDark, z + 2);
  buf.px(sx + 1.0, sy, '#fef08a', z + 3);
  // Cardinal bronze rim rivets
  buf.px(sx + 0.5, sy - Math.round(radius * 0.62), pal.trimHi, z + 2);
  buf.px(sx + 0.5, sy + Math.round(radius * 0.62), pal.trimHi, z + 2);
  buf.px(sx + Math.round(radius * 0.65), sy, pal.trimHi, z + 2);
}

/** Special submerged / burrowed silhouettes for ambush & burrowing enemies */
function renderSubmergedMound(
  ctx: CanvasRenderingContext2D,
  buf: HumanoidPixelBuffer,
  e: EnemyEntity,
  spec: EnemyRigSpec,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  buf.clear();

  if (e.type === 'thuy_quy_phuc_kich') {
    // Lurking submerged inside Hắc Thủy: dark fin ridges, water ripples & glowing cyan eyes
    const ripple = Math.sin(time * 4.5 + e.animTime) * 1.5;
    buf.drawTaperedLimb(-11 - ripple, -1, 11 + ripple, -1, 0.7, 0.7, spec.palette.trimDark, spec.palette.trimHi, spec.palette.outline, 6);
    buf.drawTaperedLimb(-6, -2, -2, -8, 1.4, 0.6, spec.palette.armorDark, spec.palette.trimBase, spec.palette.outline, 9);
    buf.drawTaperedLimb(1, -2, 5, -6, 1.2, 0.5, spec.palette.armorDark, spec.palette.trimBase, spec.palette.outline, 9);
    buf.disc(3, -3, 2.2, spec.palette.skinDark, spec.palette.skinBase, spec.palette.outline, 10);
    buf.px(4, -4, spec.palette.eyeGlow, 12);
    buf.px(6, -4, spec.palette.eyeGlow, 12);
    buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);
    return { topY: bottomY - 14 };
  }

  if (e.type === 'yeu_cay_gai_doc') {
    // Underground burrow mound with bristling toxic emerald-violet thorns
    const quiver = Math.sin(time * 26) * 0.9;
    buf.drawTaperedLimb(-8, -2, 8, -2, 3.2, 3.2, spec.palette.armorDark, spec.palette.armorBase, spec.palette.outline, 8);
    buf.drawTaperedLimb(-5, -3, -8 + quiver, -11, 1.3, 0.5, spec.palette.trimDark, spec.palette.trimHi, spec.palette.outline, 10);
    buf.drawTaperedLimb(0, -4, -quiver, -13, 1.4, 0.5, spec.palette.sashBase, spec.palette.sashHi, spec.palette.outline, 11);
    buf.drawTaperedLimb(5, -3, 8 + quiver, -10, 1.3, 0.5, spec.palette.trimDark, spec.palette.trimHi, spec.palette.outline, 10);
    buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);
    return { topY: bottomY - 14 };
  }

  // moc_tinh ambushHidden: disguised mossy-bark thicket mound with peeking purple eyes
  buf.disc(-3, -4, 4.2, spec.palette.clothDark, spec.palette.clothBase, spec.palette.outline, 8);
  buf.disc(3, -4, 4.0, spec.palette.clothDark, spec.palette.clothHi, spec.palette.outline, 8);
  buf.disc(0, -6, 4.6, spec.palette.armorDark, spec.palette.armorBase, spec.palette.outline, 9);
  buf.drawTaperedLimb(-2, -9, -6, -14, 1.2, 0.6, spec.palette.armorBase, spec.palette.armorHi, spec.palette.armorDark, 10);
  buf.drawTaperedLimb(2, -9, 6, -13, 1.1, 0.6, spec.palette.armorBase, spec.palette.armorHi, spec.palette.armorDark, 10);
  buf.px(2, -6, spec.palette.eyeGlow, 12);
  buf.px(4, -6, spec.palette.eyeColor, 12);
  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);
  return { topY: bottomY - 16 };
}

/** Dedicated 1:1 native-pixel quadruped skeletal rig for Hắc Linh Lang (~28px tall, ~42px long) */
function renderQuadrupedWolf(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  spec: EnemyRigSpec,
  time: number,
  variant: RigVariant,
): { topY: number } {
  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  const buf = getEnemyPixelBuf();
  buf.clear();

  const pal = spec.palette;
  const speed = Math.abs(e.vx);
  const isMoving = speed > 4 && e.state !== 'dying' && e.state !== 'staggered';
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isStaggered = e.state === 'staggered';
  const isHurt = e.state === 'hurt';
  const isDying = e.state === 'dying';

  const coilT = isWindup ? smoothstep(clamp(1 - e.stateTimer / spec.proportions.nominalWindup, 0, 1)) : 0;
  const swingT = isAttack ? clamp(1 - e.stateTimer / spec.proportions.nominalAttack, 0, 1) : 0;
  const swingEase = 1 - Math.pow(1 - swingT, 3);
  const deathElapsed = isDying ? Math.max(0, ENEMY_DEATH_DURATION_SEC - e.stateTimer) : 0;
  const collapseT = isDying ? smoothstep(clamp(deathElapsed / ENEMY_DEATH_COLLAPSE_SEC, 0, 1)) : 0;
  const ashT = isDying
    ? clamp((deathElapsed - ENEMY_DEATH_COLLAPSE_SEC) / Math.max(0.01, ENEMY_DEATH_DURATION_SEC - ENEMY_DEATH_COLLAPSE_SEC), 0, 1)
    : 0;

  const breath = Math.sin(time * 3.2 + e.animTime) * 0.4;
  const gallop = isMoving ? (e.animTime * spec.proportions.strideFreq) % (Math.PI * 2) : 0;
  const strideX = isMoving ? 6.8 : 0;

  // Quadruped spine coordinates (local space: 0,0 = ground center, +X = snout, -Y = up)
  let hipX = -9.5;
  let hipY = -12.8 + breath * 0.4;
  let chestX = 7.5;
  let chestY = -14.2 + breath * 0.5;
  let headX = 14.5;
  let headY = -18.5 + breath * 0.5;

  if (isWindup) {
    // Coiled low haunches crouched back ready to spring
    hipX = -11.5;
    hipY = -8.8;
    chestX = 5.5;
    chestY = -10.5;
    headX = 12.0;
    headY = -13.2;
  } else if (isAttack) {
    // Stretched airborne pounce lunge forward +X!
    const leapArc = Math.sin(swingT * Math.PI) * 4.5;
    hipX = -8.5 + 2.0 * swingEase;
    hipY = -13.5 - leapArc;
    chestX = 9.5 + 2.5 * swingEase;
    chestY = -14.0 - leapArc * 0.85;
    headX = 16.5 + 2.5 * swingEase;
    headY = -16.5 - leapArc * 0.7;
  } else if (isStaggered) {
    hipX = -10.5;
    hipY = -10.5;
    chestX = 5.5;
    chestY = -11.8;
    headX = 11.2;
    headY = -12.0;
  } else if (isHurt) {
    hipX = -10.5;
    hipY = -12.0;
    chestX = 6.0;
    chestY = -15.5;
    headX = 11.5;
    headY = -20.0;
  } else if (isDying) {
    hipY = -12.5 + 9.2 * collapseT;
    chestY = -14.0 + 10.4 * collapseT;
    headY = -18.0 + 14.8 * collapseT;
    headX = 14.5 + 2.0 * collapseT;
  } else if (isMoving) {
    const bounce = Math.sin(gallop * 2) * 1.1;
    hipY += bounce;
    chestY -= bounce * 0.7;
    headY -= bounce * 0.5;
  }

  const limbTarget = (baseX: number, phase: number, isFront: boolean): Vec2 => {
    if (isDying) return { x: baseX + (isFront ? 4 : -4) * collapseT, y: 0 };
    if (isAttack) {
      return isFront
        ? { x: baseX + 6.5 * swingEase, y: -3.2 - Math.sin(swingT * Math.PI) * 3.0 }
        : { x: baseX - 5.5 * swingEase, y: -2.0 - Math.sin(swingT * Math.PI) * 2.5 };
    }
    if (isWindup) {
      return isFront ? { x: baseX - 1.5, y: 0 } : { x: baseX - 2.0, y: 0 };
    }
    if (!isMoving) return { x: baseX, y: 0 };
    const s = Math.sin(gallop + phase);
    const lift = Math.max(0, Math.cos(gallop + phase)) * 3.4;
    return { x: baseX + s * strideX, y: -lift };
  };

  // Leg anchors & targets
  const backHip: Vec2 = { x: hipX - 1.2, y: hipY + 1.0 };
  const frontHip: Vec2 = { x: hipX + 0.8, y: hipY + 1.2 };
  const backShoulder: Vec2 = { x: chestX - 1.2, y: chestY + 1.5 };
  const frontShoulder: Vec2 = { x: chestX + 1.2, y: chestY + 1.5 };

  const bhTarget = limbTarget(-10.5, 0.3, false);
  const fhTarget = limbTarget(-7.5, 0.9, false);
  const bfTarget = limbTarget(6.5, Math.PI + 0.2, true);
  const ffTarget = limbTarget(9.5, Math.PI + 0.8, true);

  let bhLeg = solve2BoneIK(backHip, bhTarget, 7.6, 7.6, -1);
  let fhLeg = solve2BoneIK(frontHip, fhTarget, 7.6, 7.6, -1);
  let bfLeg = solve2BoneIK(backShoulder, bfTarget, 7.4, 7.4, 1);
  let ffLeg = solve2BoneIK(frontShoulder, ffTarget, 7.4, 7.4, 1);

  if (!isAttack && !isDying) {
    const lowest = Math.max(bhLeg.end.y, fhLeg.end.y, bfLeg.end.y, ffLeg.end.y);
    const shift = -lowest;
    hipY += shift;
    chestY += shift;
    headY += shift;
    backHip.y += shift;
    frontHip.y += shift;
    backShoulder.y += shift;
    frontShoulder.y += shift;
    for (const leg of [bhLeg, fhLeg, bfLeg, ffLeg]) {
      leg.mid.y += shift;
      leg.end.y += shift;
    }
  }

  const backBase = darkenHex(pal.skinBase, 0.72);
  const backHi = darkenHex(pal.skinHi, 0.72);
  const backDark = pal.outline;

  // 1. Far legs (hind + fore, z = 7)
  buf.drawTaperedLimb(backHip.x, backHip.y, bhLeg.mid.x, bhLeg.mid.y, 2.0, 1.3, backBase, backHi, backDark, 7);
  buf.drawTaperedLimb(bhLeg.mid.x, bhLeg.mid.y, bhLeg.end.x, bhLeg.end.y, 1.3, 0.9, backBase, backHi, backDark, 7);
  buf.drawTaperedLimb(bhLeg.end.x, bhLeg.end.y - 0.5, bhLeg.end.x + 2.2, bhLeg.end.y, 0.9, 0.6, backDark, backBase, pal.outline, 7);

  buf.drawTaperedLimb(backShoulder.x, backShoulder.y, bfLeg.mid.x, bfLeg.mid.y, 1.9, 1.2, backBase, backHi, backDark, 7);
  buf.drawTaperedLimb(bfLeg.mid.x, bfLeg.mid.y, bfLeg.end.x, bfLeg.end.y, 1.2, 0.85, backBase, backHi, backDark, 7);
  buf.drawTaperedLimb(bfLeg.end.x, bfLeg.end.y - 0.5, bfLeg.end.x + 2.2, bfLeg.end.y, 0.9, 0.6, backDark, backBase, pal.outline, 7);

  // 2. Whipping jagged spirit-wolf tail (-X, ~12px long)
  const tailWag = Math.sin(time * (isMoving ? 14 : 6) + e.animTime) * 2.2;
  const tMid: Vec2 = { x: hipX - 6.5, y: hipY - 1.5 + tailWag * 0.5 };
  const tTip: Vec2 = { x: hipX - 12.5, y: hipY - 4.0 + tailWag };
  buf.drawTaperedLimb(hipX - 1.5, hipY, tMid.x, tMid.y, 1.7, 1.1, pal.clothBase, pal.clothHi, pal.outline, 9);
  buf.drawTaperedLimb(tMid.x, tMid.y, tTip.x, tTip.y, 1.1, 0.5, pal.sashBase, pal.sashHi, pal.clothDark, 9);

  // 3. Lean arched lupine torso + obsidian dorsal ridges (z = 11..13)
  const midSpineX = (hipX + chestX) * 0.5;
  const midSpineY = (hipY + chestY) * 0.5 - 1.4;
  buf.drawTaperedLimb(hipX, hipY, midSpineX, midSpineY, 3.0, 3.4, pal.skinBase, pal.skinHi, pal.skinDark, 11);
  buf.drawTaperedLimb(midSpineX, midSpineY, chestX, chestY, 3.4, 4.1, pal.armorBase, pal.armorHi, pal.armorDark, 11);
  // Shaggy dark-violet chest/shoulder mane
  buf.drawTaperedLimb(chestX - 2, chestY + 2, chestX + 3, chestY + 4.5, 2.4, 1.2, pal.clothBase, pal.clothHi, pal.outline, 12);

  // Jagged obsidian dorsal ridges along arched spine
  for (let r = 0; r < 5; r++) {
    const u = 0.1 + r * 0.2;
    const rx = hipX + (chestX - hipX) * u;
    const ry = hipY + (chestY - hipY) * u - 3.0 - Math.sin(u * Math.PI) * 1.3;
    const spikeH = r === 2 || r === 3 ? 4.4 : 3.2;
    buf.drawTaperedLimb(rx, ry, rx - 2.4, ry - spikeH - coilT * 0.8, 1.1, 0.4, pal.armorHi, pal.sashHi, pal.outline, 13);
  }

  // 4. Horned wolf head & jaws facing +X (z = 14..16)
  buf.drawTaperedLimb(chestX + 1, chestY - 1, headX - 1, headY + 1, 2.9, 2.5, pal.skinBase, pal.skinHi, pal.skinDark, 14);
  buf.disc(headX, headY, 3.2, pal.armorBase, pal.armorHi, pal.armorDark, 15);
  // Elongated wolf snout facing +X
  buf.drawTaperedLimb(headX + 1.5, headY - 0.5, headX + 7.2, headY + 0.5, 1.9, 0.9, pal.skinBase, pal.armorHi, pal.skinDark, 15);
  // Snarling lower jaw + fangs when lunging/winding up
  const jawOpen = isAttack ? 2.2 : isWindup ? 1.4 : 0.7;
  buf.drawTaperedLimb(headX + 1.2, headY + 1.2, headX + 6.0, headY + 1.6 + jawOpen, 1.2, 0.6, pal.skinDark, pal.skinBase, pal.outline, 15);
  buf.px(headX + 5.2, headY + 1.0, '#f8fafc', 16);
  // Swept obsidian horns & pointed ears
  buf.drawTaperedLimb(headX - 1.5, headY - 2.5, headX - 5.5, headY - 8.2, 1.3, 0.5, pal.armorBase, pal.sashHi, pal.outline, 16);
  buf.drawTaperedLimb(headX + 0.5, headY - 2.5, headX - 2.2, headY - 7.0, 1.1, 0.5, pal.trimDark, pal.trimHi, pal.outline, 14);
  // Glowing violet-crimson wolf eyes
  buf.px(headX + 2.5, headY - 1.2, pal.eyeColor, 17);
  buf.px(headX + 3.4, headY - 1.2, pal.eyeGlow, 17);

  // 5. Near legs (full contrast, z = 14)
  buf.drawTaperedLimb(frontHip.x, frontHip.y, fhLeg.mid.x, fhLeg.mid.y, 2.3, 1.5, pal.armorBase, pal.armorHi, pal.armorDark, 14);
  buf.drawTaperedLimb(fhLeg.mid.x, fhLeg.mid.y, fhLeg.end.x, fhLeg.end.y, 1.5, 1.0, pal.skinBase, pal.skinHi, pal.skinDark, 14);
  buf.drawTaperedLimb(fhLeg.end.x, fhLeg.end.y - 0.5, fhLeg.end.x + 2.5, fhLeg.end.y, 1.0, 0.65, pal.skinDark, pal.armorHi, pal.outline, 14);

  buf.drawTaperedLimb(frontShoulder.x, frontShoulder.y, ffLeg.mid.x, ffLeg.mid.y, 2.1, 1.4, pal.armorBase, pal.armorHi, pal.armorDark, 14);
  buf.drawTaperedLimb(ffLeg.mid.x, ffLeg.mid.y, ffLeg.end.x, ffLeg.end.y, 1.4, 0.95, pal.skinBase, pal.skinHi, pal.skinDark, 14);
  buf.drawTaperedLimb(ffLeg.end.x, ffLeg.end.y - 0.5, ffLeg.end.x + 2.5, ffLeg.end.y, 1.0, 0.65, pal.skinDark, pal.armorHi, pal.outline, 14);

  if (ashT > 0.05) {
    for (let i = 0; i < 6; i++) {
      const mx = hipX + i * 4.0 + Math.sin(time * 9 + i * 1.7) * 1.4;
      const my = hipY - 2 - ashT * (8 + (i % 3) * 4);
      buf.px(mx, my, i % 2 === 0 ? '#6b21a8' : '#78716c', 20);
    }
  }

  buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);
  return { topY: Math.round(bottomY + headY - 8) };
}

/**
 * Render ANY of the 24 regular `EnemyType`s using the 1:1 native-pixel
 * Blasphemous articulated humanoid / quadruped skeletal rig engine.
 */
export function renderBlasphemousEnemy(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: RigVariant = 'normal',
): { topY: number } {
  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (!hasBlasphemousEnemyRig(e.type) || e.state === 'dead') {
    return { topY: bottomY - 34 };
  }

  const spec = ENEMY_RIG_SPECS[e.type as RegularHumanoidEnemyType];

  if (e.type === 'hac_linh_lang') {
    return renderQuadrupedWolf(ctx, e, spec, time, variant);
  }

  // Handle ambush/burrowed forms cleanly (thach_binh uses motionless sentinel pose below!)
  if (
    e.state !== 'dying' &&
    ((e.type === 'moc_tinh' && e.ambushHidden) ||
      (e.type === 'thuy_quy_phuc_kich' && e.ambushHidden) ||
      (e.type === 'yeu_cay_gai_doc' && (e.burrowTimer ?? 0) > 0))
  ) {
    return renderSubmergedMound(ctx, getEnemyPixelBuf(), e, spec, time, variant);
  }

  const buf = getEnemyPixelBuf();
  buf.clear();

  const pal = spec.palette;
  const pose = solveEnemyHumanoidPose(e, spec, time);
  const p = spec.proportions;
  const isTree = spec.category === 'tree_demon';
  const isHeavy = spec.category === 'heavy_elite';

  const backArmBase = darkenHex(pal.armorBase, 0.72);
  const backArmHi = darkenHex(pal.armorHi, 0.72);
  const backArmDark = darkenHex(pal.armorDark, 0.72);
  const backLegBase = darkenHex(spec.armored ? pal.armorBase : pal.skinBase, 0.72);
  const backLegHi = darkenHex(spec.armored ? pal.armorHi : pal.skinHi, 0.72);
  const backLegDark = darkenHex(spec.armored ? pal.armorDark : pal.skinDark, 0.72);

  // 1. Trailing cape / serpentine tail / fluttering ribbons (behind body, z = 5..6)
  if (spec.hasCape) {
    const sway = Math.sin(time * 4.8 + e.x * 0.04) * (1.8 + Math.min(2.0, pose.strideSpeed * 0.03));
    const capeTopY = pose.chest.y;
    const capeBotY = Math.min(-2, pose.hip.y + (isHeavy ? 14 : 11));
    buf.drawDrapedRobe(
      pose.chest.x - 2.5,
      capeTopY,
      2.2,
      pose.hip.x - 5.5 + sway,
      capeBotY,
      isHeavy ? 4.8 : 3.8,
      pal.clothDark,
      pal.clothBase,
      pal.outline,
      spec.hasCape && e.type === 'tan_binh_hoa_nguc' ? pal.trimBase : undefined,
      true,
      6,
    );
  }

  if (e.type === 'giao_long_con' || e.type === 'thuy_quy_phuc_kich') {
    // Whipping aquatic dragon/amphibian tail behind hip
    const wag = Math.sin(time * 6.5 + e.animTime) * 2.2;
    const tx1 = pose.hip.x - 6.5;
    const ty1 = pose.hip.y + 1.5 + wag * 0.4;
    const tx2 = pose.hip.x - 13.5;
    const ty2 = pose.hip.y - 1.5 + wag;
    buf.drawTaperedLimb(pose.hip.x - 1, pose.hip.y, tx1, ty1, 1.8, 1.2, pal.skinBase, pal.skinHi, pal.skinDark, 6);
    buf.drawTaperedLimb(tx1, ty1, tx2, ty2, 1.2, 0.6, pal.trimBase, pal.trimHi, pal.skinDark, 6);
  }

  if (e.type === 'son_yeu_gio_den') {
    // Tattered bat-like / feathered storm-cloak wings flanking shoulders (side-profile)
    const flap = Math.sin(time * 9.5 + e.animTime) * 3.2 - pose.coilT * 3.0 + (e.state === 'attack' ? 2.8 : 0);
    const drawStormWing = (ox: number, oy: number, reachX: number, reachY: number, zWing: number, isBack: boolean) => {
      const darkCol = isBack ? darkenHex(pal.clothBase, 0.72) : pal.clothBase;
      const midCol = isBack ? darkenHex(pal.clothHi, 0.72) : pal.clothHi;
      const tipCol = isBack ? darkenHex(pal.sashBase, 0.72) : pal.sashHi;
      const elbow = { x: ox + reachX * 0.52, y: oy + reachY * 0.55 - 3.5 };
      const tip = { x: ox + reachX, y: oy + reachY };
      // Bone wing spars
      buf.drawTaperedLimb(ox, oy, elbow.x, elbow.y, 1.2, 0.9, pal.armorBase, pal.armorHi, pal.outline, zWing + 1);
      buf.drawTaperedLimb(elbow.x, elbow.y, tip.x, tip.y, 0.9, 0.45, pal.armorBase, tipCol, pal.outline, zWing + 1);
      // Tattered bat-feather membrane ribs
      for (let f = 0; f < 3; f++) {
        const fx = elbow.x + (tip.x - elbow.x) * (0.25 + f * 0.35);
        const fy = elbow.y + (tip.y - elbow.y) * (0.25 + f * 0.35);
        buf.drawTaperedLimb(fx, fy, fx - 1.5 + f * 1.4, fy + 6.5 - f * 1.1, 1.4, 0.4, darkCol, midCol, pal.outline, zWing);
      }
      buf.drawDrapedRobe(elbow.x, elbow.y, 2.2, elbow.x - 1.5, elbow.y + 7.5, 3.8, darkCol, midCol, pal.outline, undefined, true, zWing);
    };
    drawStormWing(pose.chest.x - 2.0, pose.chest.y + 0.5, -13.5, -6.5 + flap, 4, true);
    drawStormWing(pose.chest.x - 0.5, pose.chest.y + 1.2, -10.5, -4.0 + flap * 0.85, 15, false);
  }

  // 2. Back Arm & Offhand item (z = 7..8)
  buf.drawTaperedLimb(
    pose.backShoulder.x,
    pose.backShoulder.y,
    pose.backElbow.x,
    pose.backElbow.y,
    p.limbRadius,
    p.limbRadius * 0.85,
    backArmBase,
    backArmHi,
    backArmDark,
    7,
  );
  buf.drawTaperedLimb(
    pose.backElbow.x,
    pose.backElbow.y,
    pose.backHand.x,
    pose.backHand.y,
    p.limbRadius * 0.85,
    p.limbRadius * 0.72,
    backArmBase,
    backArmHi,
    backArmDark,
    7,
  );

  if (spec.offhandWeapon !== 'none' && spec.offhandWeapon !== 'khien_ho_phu') {
    buf.drawArticulatedWeapon(pose.backHand, pose.offhandAngle, spec.offhandWeapon, pal, spec.weaponScale * 0.88, 8);
  }
  if (e.type === 'tan_binh_hoa_nguc' && e.attackIndex === 1 && (e.state === 'windup' || e.state === 'attack')) {
    // Glowing ember bomb primed in off-hand!
    buf.disc(pose.backHand.x + 1, pose.backHand.y - 1, 2.2, pal.trimBase, pal.eyeGlow, pal.trimDark, 8);
  }

  // 3. Legs (or billowing ethereal shroud for floating wraiths)
  if (spec.floating) {
    const wave = Math.sin(time * 4.4 + e.animTime) * 1.8;
    const hemY = Math.min(-1.5, pose.hip.y + 13);
    buf.drawDrapedRobe(
      pose.hip.x,
      pose.hip.y - 1,
      p.hipHalfW + 0.6,
      pose.hip.x - 1.2 + wave,
      hemY,
      p.hipHalfW + 2.8,
      pal.clothBase,
      pal.clothHi,
      pal.clothDark,
      pal.sashBase,
      true,
      9,
    );
  } else {
    // Back leg (darkened for 2.5D depth)
    buf.drawTaperedLimb(
      pose.backHip.x,
      pose.backHip.y,
      pose.backKnee.x,
      pose.backKnee.y,
      p.limbRadius * 1.15,
      p.limbRadius * 0.9,
      backLegBase,
      backLegHi,
      backLegDark,
      8,
    );
    buf.drawTaperedLimb(
      pose.backKnee.x,
      pose.backKnee.y,
      pose.backFoot.x,
      pose.backFoot.y,
      p.limbRadius * 0.9,
      p.limbRadius * 0.72,
      backLegBase,
      backLegHi,
      backLegDark,
      8,
    );
    if (isTree) {
      drawTreeRootFoot(buf, pose.backFoot, true, pal, 8);
    } else {
      buf.drawTaperedLimb(pose.backFoot.x, pose.backFoot.y - 0.5, pose.backFoot.x + 2.2, pose.backFoot.y, 0.9, 0.6, backLegDark, backLegBase, pal.outline, 8);
    }
  }

  // 4. Tattered Loincloth / War-Skirt over hip (z = 10)
  if (spec.tatteredSkirt && !spec.floating) {
    const skirtBot = Math.min(-2, pose.hip.y + (isHeavy ? 9 : 7.5));
    buf.drawDrapedRobe(
      pose.hip.x,
      pose.hip.y - 1,
      p.hipHalfW + 0.5,
      pose.hip.x - 0.5,
      skirtBot,
      p.hipHalfW + 1.5,
      pal.clothDark,
      pal.clothBase,
      pal.outline,
      pal.trimBase,
      true,
      10,
    );
  }

  // 5. Torso (lamellar armor or crossed áo giao lĩnh / gnarled bark trunk, z = 12)
  buf.drawLamellarTorso(pose.hip, pose.chest, p.hipHalfW, p.chestHalfW, pal, spec.armored, 12);

  // Archetype-specific chest & spine 1:1 details!
  const midTorsoX = (pose.hip.x + pose.chest.x) * 0.5;
  const midTorsoY = (pose.hip.y + pose.chest.y) * 0.5;

  if (e.type === 'vong_hon') {
    // Exposed skeletal ribs across decayed tunic
    buf.px(midTorsoX + 1, midTorsoY - 2, pal.skinHi, 13);
    buf.px(midTorsoX + 2, midTorsoY - 2, pal.skinHi, 13);
    buf.px(midTorsoX + 1, midTorsoY, pal.skinBase, 13);
    buf.px(midTorsoX + 2, midTorsoY, pal.skinHi, 13);
  } else if (e.type === 'moc_tinh_kho_heo' || e.type === 'tan_binh_hoa_nguc' || e.type === 'linh_gac_lang_mo') {
    // Glowing ember fissures split across chest
    buf.drawTaperedLimb(midTorsoX, midTorsoY + 2, pose.chest.x + 1.5, pose.chest.y + 2, 0.7, 0.5, pal.trimBase, pal.eyeGlow, pal.trimDark, 13);
  } else if (e.type === 'yeu_cay_gai_doc') {
    // Bristling toxic emerald-violet thorns sprouting from hunched spine
    for (let i = 0; i < 3; i++) {
      const u = 0.25 + i * 0.3;
      const sx = pose.hip.x + (pose.chest.x - pose.hip.x) * u - 2.2;
      const sy = pose.hip.y + (pose.chest.y - pose.hip.y) * u;
      buf.drawTaperedLimb(sx, sy, sx - 3.6, sy - 3.2 - pose.coilT * 1.8, 0.9, 0.4, pal.trimDark, pal.trimHi, pal.sashHi, 13);
    }
  } else if (e.type === 'moc_tinh') {
    // Hanging banyan aerial roots & moss drapes on shoulder
    buf.drawTaperedLimb(pose.chest.x - 2, pose.chest.y + 1, pose.hip.x - 3.5, pose.hip.y + 4, 0.9, 0.4, pal.clothBase, pal.clothHi, pal.clothDark, 13);
  } else if (e.type === 'thach_linh_ho_ve') {
    // Glowing turquoise lithophone rune core & moss shoulder drape
    buf.disc(pose.chest.x + 1.4, pose.chest.y + 3.2, 1.6, pal.sashBase, pal.eyeGlow, pal.trimDark, 13);
    buf.disc(pose.chest.x - 2.5, pose.chest.y + 0.5, 1.8, pal.clothBase, pal.clothHi, pal.clothDark, 13);
  } else if (e.type === 'tuong_dam_tau' || e.type === 'linh_thuy_binh') {
    // Encrusted pale sea-barnacles & verdigris seaweed shoulder wrap
    buf.px(pose.chest.x - 2, pose.chest.y + 1, '#e2e8f0', 13);
    buf.px(pose.chest.x + 1, pose.chest.y + 3, pal.trimHi, 13);
    buf.drawTaperedLimb(pose.chest.x - 2.2, pose.chest.y, pose.chest.x - 4.2, pose.chest.y + 5.5, 1.1, 0.5, pal.trimDark, pal.trimHi, pal.outline, 13);
  } else if (e.type === 'giao_long_con' || e.type === 'thuy_quy_phuc_kich') {
    // Jagged cyan dorsal fins along spine
    for (let i = 0; i < 3; i++) {
      const u = 0.2 + i * 0.35;
      const fx = pose.hip.x + (pose.chest.x - pose.hip.x) * u - 2.2;
      const fy = pose.hip.y + (pose.chest.y - pose.hip.y) * u;
      buf.drawTaperedLimb(fx, fy, fx - 3.2, fy - 2.4, 0.85, 0.4, pal.trimBase, pal.trimHi, pal.armorDark, 13);
    }
  } else if (e.type === 'thach_binh') {
    // Cracked blue-stone chest fissures & black Hắc Huyết resin glow (dim when statue sentinel)
    const dormant = Boolean(e.ambushHidden) && e.state !== 'dying';
    const seamCol = dormant ? pal.armorDark : pal.trimBase;
    const seamGlow = dormant ? pal.armorBase : pal.trimHi;
    buf.drawTaperedLimb(pose.chest.x - 1.0, pose.chest.y + 1.5, pose.hip.x + 1.4, pose.hip.y - 1.5, 0.65, 0.45, seamCol, seamGlow, pal.outline, 13);
    buf.px(pose.chest.x + 1.6, pose.chest.y + 2.8, seamGlow, 13);
    buf.px(pose.chest.x - 1.6, pose.chest.y + 4.4, pal.armorDark, 13);
  } else if (e.type === 'dao_si_sa_doa') {
    // Torn indigo-charcoal áo đạo sĩ crimson-gold lapel & hanging talisman sash
    buf.drawTaperedLimb(pose.chest.x + 1.5, pose.chest.y + 1, pose.hip.x + 0.5, pose.hip.y, 0.7, 0.5, pal.trimBase, pal.trimHi, pal.trimDark, 13);
  } else if (e.type === 'tan_quan_hoa_mai') {
    // Torn dark-brown brigandine rivets & leather powder pouch slung at hip
    buf.px(pose.chest.x + 1, pose.chest.y + 2, pal.trimBase, 13);
    buf.px(midTorsoX + 1.5, midTorsoY, pal.trimHi, 13);
    buf.px(midTorsoX - 0.5, midTorsoY + 1, pal.trimBase, 13);
    buf.rect(pose.hip.x - 2.5, pose.hip.y - 1.5, 2.5, 3, '#291a12', 13);
    buf.px(pose.hip.x - 1.5, pose.hip.y - 1.5, pal.trimBase, 13);
  } else if (e.type === 'thiet_giap_cam_ve') {
    // Heavy black-iron lamellar brass chest rivets & crimson citadel emblem
    buf.px(pose.chest.x + 1, pose.chest.y + 2, pal.trimHi, 13);
    buf.px(midTorsoX + 2, midTorsoY - 1, pal.sashHi, 13);
    buf.px(midTorsoX, midTorsoY + 1, pal.trimBase, 13);
  } else if (e.type === 'phao_thu_sa_doa') {
    // Scorched leather-iron cross-strap & glowing soot-stained cartridge pouch
    buf.drawTaperedLimb(pose.chest.x - 2.2, pose.chest.y + 0.8, pose.hip.x + 2.2, pose.hip.y - 0.5, 0.8, 0.65, '#1c1512', pal.trimBase, pal.outline, 13);
    buf.px(pose.hip.x + 1.8, pose.hip.y - 1, pal.sashHi, 13);
  }

  // 6. Front Leg (full contrast, z = 14)
  if (!spec.floating) {
    const legBase = spec.armored ? pal.armorBase : pal.skinBase;
    const legHi = spec.armored ? pal.armorHi : pal.skinHi;
    const legDark = spec.armored ? pal.armorDark : pal.skinDark;
    buf.drawTaperedLimb(
      pose.frontHip.x,
      pose.frontHip.y,
      pose.frontKnee.x,
      pose.frontKnee.y,
      p.limbRadius * 1.2,
      p.limbRadius * 0.95,
      legBase,
      legHi,
      legDark,
      14,
    );
    buf.drawTaperedLimb(
      pose.frontKnee.x,
      pose.frontKnee.y,
      pose.frontFoot.x,
      pose.frontFoot.y,
      p.limbRadius * 0.95,
      p.limbRadius * 0.78,
      legBase,
      legHi,
      legDark,
      14,
    );
    if (isTree) {
      drawTreeRootFoot(buf, pose.frontFoot, false, pal, 14);
    } else {
      buf.drawTaperedLimb(pose.frontFoot.x, pose.frontFoot.y - 0.5, pose.frontFoot.x + 2.5, pose.frontFoot.y, 1.0, 0.65, legDark, legHi, pal.outline, 14);
    }
  }

  // 7. Head & Headgear (z = 16)
  buf.drawDaiVietHead(pose.head, spec.headgear, pal, time, 16);

  // Headgear custom flourishes
  if (spec.category === 'archer') {
    // Quiver slung behind chest/shoulder
    buf.drawTaperedLimb(pose.chest.x - 3.5, pose.chest.y - 3, pose.hip.x - 2.5, pose.hip.y - 1, 1.3, 1.0, pal.trimDark, pal.trimBase, pal.outline, 11);
    buf.px(pose.chest.x - 4, pose.chest.y - 4, spec.accentHex, 12);
    buf.px(pose.chest.x - 2.8, pose.chest.y - 4.2, '#e5dcc5', 12);
  } else if (e.type === 'phu_thuy_suong_mu') {
    // Pale spirit mask beneath hood
    buf.disc(pose.head.x + 1.2, pose.head.y + 0.2, 1.7, pal.skinBase, pal.skinHi, pal.skinDark, 17);
    buf.px(pose.head.x + 2.0, pose.head.y - 0.4, pal.eyeGlow, 18);
  } else if (e.type === 'thach_linh_ho_ve') {
    // Jade crystal crest atop stone helm
    buf.drawTaperedLimb(pose.head.x, pose.head.y - 4, pose.head.x + 0.5, pose.head.y - 9.5, 1.3, 0.5, pal.sashBase, pal.eyeGlow, pal.trimDark, 18);
  } else if (e.type === 'quy_sai_hac_am') {
    // Crackling dark-violet helm crown spark
    buf.px(pose.head.x - 3, pose.head.y - 8, pal.eyeGlow, 18);
    buf.px(pose.head.x + 4, pose.head.y - 8, pal.eyeGlow, 18);
  } else if (e.type === 'giao_long_con' && (e.state === 'windup' || e.state === 'attack')) {
    // Snapping dragon-kin jaw
    buf.drawTaperedLimb(pose.head.x + 1, pose.head.y + 1.5, pose.head.x + 4.8, pose.head.y + 2.5, 1.1, 0.6, pal.skinBase, pal.trimHi, pal.skinDark, 17);
  } else if (e.type === 'thach_binh') {
    // Stone mũ trụ crack seam + dim eyes when sentinel ambushHidden
    const dormant = Boolean(e.ambushHidden) && e.state !== 'dying';
    buf.px(pose.head.x - 1, pose.head.y - 3, dormant ? pal.armorDark : pal.trimHi, 18);
    buf.px(pose.head.x + 2, pose.head.y - 1, dormant ? pal.skinHi : pal.eyeGlow, 18);
  } else if (e.type === 'son_yeu_gio_den') {
    // Carved horned Đại Việt spirit mask over face (+X)
    buf.rect(pose.head.x, pose.head.y - 2, 3, 4, '#cbd5e1', 17);
    buf.px(pose.head.x + 2, pose.head.y - 1, pal.eyeGlow, 18);
    buf.px(pose.head.x + 2, pose.head.y + 1, pal.trimBase, 18);
  } else if (e.type === 'dao_si_sa_doa') {
    // Mũ đạo quan (Daoist lotus crown topknot + horizontal gold-bone hairpin)
    buf.drawDrapedRobe(pose.head.x - 0.5, pose.head.y - 8.5, 1.6, pose.head.x - 0.5, pose.head.y - 4.5, 2.4, pal.clothBase, pal.trimBase, pal.outline, pal.trimHi, false, 18);
    buf.drawTaperedLimb(pose.head.x - 4.5, pose.head.y - 6.0, pose.head.x + 3.5, pose.head.y - 6.0, 0.55, 0.55, pal.trimHi, '#fef08a', pal.trimDark, 19);
  }

  // 8. Front Arm + Primary Weapon / Shield / Orb (z = 17..19)
  const frontArmArmored = spec.armored && e.type !== 'phao_thu_sa_doa';
  const frontArmBase = frontArmArmored ? pal.armorBase : pal.skinBase;
  const frontArmHi = frontArmArmored ? pal.armorHi : pal.skinHi;
  const frontArmDark = frontArmArmored ? pal.armorDark : pal.skinDark;

  if (spec.armored && e.type !== 'phao_thu_sa_doa') {
    buf.disc(pose.frontShoulder.x + 0.3, pose.frontShoulder.y - 0.4, isHeavy ? 2.5 : 1.9, pal.armorBase, pal.armorSpec, pal.armorDark, 17);
  }

  buf.drawTaperedLimb(
    pose.frontShoulder.x,
    pose.frontShoulder.y,
    pose.frontElbow.x,
    pose.frontElbow.y,
    p.limbRadius * 1.05,
    p.limbRadius * 0.9,
    frontArmBase,
    frontArmHi,
    frontArmDark,
    17,
  );
  buf.drawTaperedLimb(
    pose.frontElbow.x,
    pose.frontElbow.y,
    pose.frontHand.x,
    pose.frontHand.y,
    p.limbRadius * 0.9,
    p.limbRadius * 0.78,
    frontArmBase,
    frontArmHi,
    frontArmDark,
    17,
  );

  // Powder-stained charcoal forearm flecks for Pháo Thủ Sa Đọa
  if (e.type === 'phao_thu_sa_doa') {
    buf.px(pose.frontElbow.x + 1, pose.frontElbow.y + 0.5, '#171414', 18);
    buf.px(pose.frontHand.x - 1, pose.frontHand.y, '#26201f', 18);
  }

  if (e.type === 'tan_quan_hoa_mai') {
    const showPrimingSpark = e.state !== 'dying' && (e.state === 'windup' || (e.flintSparkTimer ?? 0) > 0);
    drawMatchlockRifle(buf, pose.backHand, pose.frontHand, pose.weaponAngle, pal, showPrimingSpark, time, 18);
  } else if (e.type === 'phao_thu_sa_doa') {
    const showFuseSpark = e.state !== 'dying' && (e.state === 'windup' || (e.flintSparkTimer ?? 0) > 0);
    drawHandCannonMortar(buf, pose.backHand, pose.weaponAngle, pal, showFuseSpark, time, 18);
  } else if (spec.weapon === 'cung_ten') {
    drawArticulatedBowAndArrow(buf, pose.frontHand, pose.backHand, pose.weaponAngle, pose.bowPull, pal, spec.accentHex, 18);
  } else if (e.type === 'phu_thuy_suong_mu') {
    // Glowing jade mist-lantern orb suspended at front hand
    const orbX = pose.frontHand.x + Math.cos(pose.weaponAngle) * 3.5;
    const orbY = pose.frontHand.y + Math.sin(pose.weaponAngle) * 3.5;
    buf.drawArticulatedWeapon(pose.frontHand, pose.weaponAngle, 'dui_dan_da', pal, 0.9, 18);
    buf.disc(orbX, orbY, 2.2 + pose.coilT * 1.1, pal.steelBase, pal.eyeGlow, pal.trimDark, 19);
  } else if (e.type === 'dao_si_sa_doa') {
    // Daoist ritual rod + floating charred red-black paper talismans orbiting outstretched casting hand
    buf.drawArticulatedWeapon(pose.frontHand, pose.weaponAngle, 'dui_dan_da', pal, 0.95, 18);
    const orbitR = 5.2 + pose.coilT * 1.8;
    for (let t = 0; t < 3; t++) {
      const a = time * 4.8 + (t * Math.PI * 2) / 3;
      const tx = pose.frontHand.x + Math.cos(a) * orbitR;
      const ty = pose.frontHand.y - 1.5 + Math.sin(a) * (orbitR * 0.68);
      buf.rect(tx - 1, ty - 2, 2, 4, '#1c0d12', 19);
      buf.px(tx, ty - 1, '#dc2626', 20);
      buf.px(tx, ty, '#fbbf24', 20);
    }
  } else {
    buf.drawArticulatedWeapon(pose.frontHand, pose.weaponAngle, spec.weapon, pal, spec.weaponScale, 18);
  }

  // Front-layered offhand greatshield for shield-bearing soldiers/guardians
  if (e.type === 'thiet_giap_cam_ve') {
    drawEmbossedBronzeShield(buf, pose.backHand, pose.offhandAngle, pal, 7.4, 20);
  } else if (spec.offhandWeapon === 'khien_ho_phu') {
    buf.drawArticulatedWeapon(pose.backHand, pose.offhandAngle, 'khien_ho_phu', pal, isHeavy ? 0.95 : 0.78, 19);
  }

  // 9. Dying stage 2 ash-scatter motes rising gently during dissolution (0.5s..1.4s)
  if (pose.ashT > 0.05) {
    for (let i = 0; i < 6; i++) {
      const mx = pose.hip.x - 5 + i * 2.5 + Math.sin(time * 9 + i * 1.7) * 1.4;
      const my = pose.hip.y - 2 - pose.ashT * (8 + (i % 3) * 4);
      buf.px(mx, my, i % 2 === 0 ? '#78716c' : pal.trimBase, 20);
    }
  }

  // 10. Strict 1:1 native-pixel blit (scaleX = 1, scaleY = 1 ALWAYS!)
  const useAlpha = variant === 'normal' && spec.alphaNormal !== undefined;
  if (useAlpha) {
    ctx.save();
    ctx.globalAlpha *= spec.alphaNormal!;
    buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);
    ctx.restore();
  } else {
    buf.finalizeAndBlit(ctx, cx, bottomY, e.facing, variant, 1, 1);
  }

  const topY = Math.round(bottomY + pose.head.y - p.headTopPad);
  return { topY };
}

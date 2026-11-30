import { ArmorId, RangedWeaponId, WeaponId } from './types';

export interface WeaponVisualPalette {
  outline: string;
  steelSpine: string;
  steelEdge: string;
  steelEdgeUpgraded: string;
  steelGlint: string;
  bloodVeinDark: string;
  bloodVeinBright: string;
  bloodVeinUpgraded: string;
  tsubaDark: string;
  tsubaBase: string;
  tsubaHi: string;
  hiltCrimson: string;
  hiltDark: string;
  pommelBase: string;
  pommelHi: string;
  tasselDark: string;
  tasselBase: string;
  tasselHi: string;
  glowRgb: string;
  glowRgbUpgraded: string;
}

export interface WeaponVisualSpec {
  id: WeaponId;
  palette: WeaponVisualPalette;
  rigRows: string[];
  rigPivotX: number;
  rigPivotY: number;
  offHandRigRows?: string[];
  offHandPivotX?: number;
  offHandPivotY?: number;
}

export interface ArmorVisualPalette {
  // Primary body material (indigo cloth vs dark-iron lamellar plate)
  bodyDark: string;
  bodyBase: string;
  bodyMid: string;
  bodyHi: string;
  bodySpec: string;
  // Legs / trousers or iron tassets
  legDark: string;
  legBase: string;
  legHi: string;
  // Forearm bracers & shin greaves
  guardDark: string;
  guardBase: string;
  guardHi: string;
  guardSpec: string;
  // Shoulder pauldrons
  pauldronDark: string;
  pauldronBase: string;
  pauldronHi: string;
  pauldronSpec: string;
  // Boots
  bootBase: string;
  bootHi: string;
  // Trim / belt clasp / crest
  trimDark: string;
  trimBase: string;
  trimHi: string;
  // Scarf / war cloak / head ribbon
  scarfDark: string;
  scarfBase: string;
  scarfHi: string;
  ribbonHi: string;
  // War-helm / khăn đóng
  helmDark: string;
  helmBase: string;
  helmHi: string;
  helmSpec: string;
  // Preview aura
  glowRgb: string;
  glowRgbUpgraded: string;
  accentHex: string;
}

export interface ArmorVisualSpec {
  id: ArmorId;
  silhouette: 'light_tunic' | 'heavy_plate';
  headgearStyle?: 'khan_dong' | 'hood' | 'ranger_hat' | 'conical_helm' | 'horned_helm' | 'heavy_helm';
  bulkWidthBonus: number;
  hasBroadPauldrons: boolean;
  hasIronGreaves: boolean;
  hasTatteredHem: boolean;
  hasChestCrest: boolean;
  palette: ArmorVisualPalette;
}

export interface RangedVisualSpec {
  id: RangedWeaponId;
  kind: 'flintlock' | 'bow' | 'arquebus';
  palette: {
    outline: string;
    woodDark: string;
    woodBase: string;
    woodHi: string;
    ironDark: string;
    ironBase: string;
    ironHi: string;
    brassDark: string;
    brassBase: string;
    brassHi: string;
    emberBase: string;
    emberHot: string;
    glowRgb: string;
  };
  rigRows: string[];
  rigPivotX: number;
  rigPivotY: number;
}

export const EQUIPMENT_VISUALS: {
  weapons: Record<WeaponId, WeaponVisualSpec>;
  armors: Record<ArmorId, ArmorVisualSpec>;
  ranged: Record<RangedWeaponId, RangedVisualSpec>;
} = {
  weapons: {
    huyet_linh_dao: {
      id: 'huyet_linh_dao',
      palette: {
        outline: '#140c0d',
        steelSpine: '#5a5566',
        steelEdge: '#d8d4e0',
        steelEdgeUpgraded: '#ffe0b3',
        steelGlint: '#ffffff',
        bloodVeinDark: '#a61726',
        bloodVeinBright: '#ff384c',
        bloodVeinUpgraded: '#ffaa44',
        tsubaDark: '#5e3c18',
        tsubaBase: '#9c6e32',
        tsubaHi: '#e6b85c',
        hiltCrimson: '#8c1722',
        hiltDark: '#261b1d',
        pommelBase: '#c9973e',
        pommelHi: '#ffe49e',
        tasselDark: '#9e1320',
        tasselBase: '#c41e2e',
        tasselHi: '#e63946',
        glowRgb: '196, 36, 48',
        glowRgbUpgraded: '255, 86, 62',
      },
      // Horizontal socket grid (pivot at gripped hilt x=5, y=3) sharing exact palette & silhouette
      rigRows: [
        '                        WW',
        '         G            ssVW',
        '      g  y  kkkkkkKKKssVVw',
        '  pHrhGGykkKvvVVVVVVvvww  ',
        '  tT  g  y  KKwwwwwwwwww  ',
        ' tTT     G                ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    muoi_dong_vong_tinh: {
      id: 'muoi_dong_vong_tinh',
      palette: {
        outline: '#121a14',
        steelSpine: '#4f6b54',
        steelEdge: '#a8d9a0',
        steelEdgeUpgraded: '#d9ffd2',
        steelGlint: '#f0fff4',
        bloodVeinDark: '#166534',
        bloodVeinBright: '#4ade80',
        bloodVeinUpgraded: '#bbf7d0',
        tsubaDark: '#4a3519',
        tsubaBase: '#8c6b35',
        tsubaHi: '#d4b26a',
        hiltCrimson: '#3f5c45',
        hiltDark: '#1c261e',
        pommelBase: '#9c7838',
        pommelHi: '#f0d78c',
        tasselDark: '#14532d',
        tasselBase: '#22c55e',
        tasselHi: '#86efac',
        glowRgb: '52, 184, 108',
        glowRgbUpgraded: '110, 240, 160',
      },
      // Heavy bronze-jade cauldron ladle bludgeon (heavy bowl head + ancient bronze shaft)
      rigRows: [
        '                  kKKKkk  ',
        '                 kKvvVVwk ',
        '      g  y       kKvVVVWwk',
        '  pHrhGGyGGGGGGGGKvvVVWWwk',
        '  tT  g  y       kKvvVVwwk',
        ' tTT             kKKKKkk  ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    huyet_nha_dao: {
      id: 'huyet_nha_dao',
      palette: {
        outline: '#1a080c',
        steelSpine: '#4a1c28',
        steelEdge: '#f5b8c2',
        steelEdgeUpgraded: '#ffe3e8',
        steelGlint: '#ffffff',
        bloodVeinDark: '#9f1239',
        bloodVeinBright: '#f43f5e',
        bloodVeinUpgraded: '#fb7185',
        tsubaDark: '#4a0f18',
        tsubaBase: '#881337',
        tsubaHi: '#fda4af',
        hiltCrimson: '#7f1d1d',
        hiltDark: '#1f0b0e',
        pommelBase: '#be123c',
        pommelHi: '#fecdd3',
        tasselDark: '#881337',
        tasselBase: '#e11d48',
        tasselHi: '#fb7185',
        glowRgb: '225, 29, 72',
        glowRgbUpgraded: '255, 76, 114',
      },
      // Jagged crimson-fang curved lifesteal blade with serrated back teeth
      rigRows: [
        '              k   k   kWW ',
        '         G   kvk kvk ssVW ',
        '      g  y kKKKVVKKKssVVw ',
        '  pHrhGGykKvvVVVVVVvvwww  ',
        '  tT  g  y  KKwwwwwwww    ',
        ' tTT     G                ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    song_phu_loi_nguc: {
      id: 'song_phu_loi_nguc',
      palette: {
        outline: '#120d1c',
        steelSpine: '#3b3352',
        steelEdge: '#d8c8ff',
        steelEdgeUpgraded: '#fff0b3',
        steelGlint: '#ffffff',
        bloodVeinDark: '#6b21a8',
        bloodVeinBright: '#c084fc',
        bloodVeinUpgraded: '#fde047',
        tsubaDark: '#4c3814',
        tsubaBase: '#b88628',
        tsubaHi: '#fde047',
        hiltCrimson: '#581c87',
        hiltDark: '#1b132b',
        pommelBase: '#ca8a04',
        pommelHi: '#fef08a',
        tasselDark: '#581c87',
        tasselBase: '#9333ea',
        tasselHi: '#e9d5ff',
        glowRgb: '168, 85, 247',
        glowRgbUpgraded: '234, 179, 8',
      },
      // Heavy twin-bladed black-gold thunder greataxe
      rigRows: [
        '                kWWwwk    ',
        '               kWVVvKKk   ',
        '      g  y     kWVvKKyKk  ',
        '  pHrhGGyGGGGGGKKyVVyyWwk ',
        '  tT  g  y     kWVvKKyKk  ',
        ' tTT           kWVVvKKk   ',
        '                kWWwwk    ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    than_kich_tran_thuy: {
      id: 'than_kich_tran_thuy',
      palette: {
        outline: '#09151a',
        steelSpine: '#1e4e5c',
        steelEdge: '#67e8f9',
        steelEdgeUpgraded: '#cffafe',
        steelGlint: '#ffffff',
        bloodVeinDark: '#0e7490',
        bloodVeinBright: '#22d3ee',
        bloodVeinUpgraded: '#5eead4',
        tsubaDark: '#3f2e12',
        tsubaBase: '#a88332',
        tsubaHi: '#f5d67b',
        hiltCrimson: '#115e59',
        hiltDark: '#0f2229',
        pommelBase: '#b89138',
        pommelHi: '#fef08a',
        tasselDark: '#0f766e',
        tasselBase: '#14b8a6',
        tasselHi: '#5eead4',
        glowRgb: '34, 211, 238',
        glowRgbUpgraded: '94, 234, 212',
      },
      // Imperial sea-bronze & glowing jade-cyan 3-pronged Dragon Trident (Thần Kích Trấn Thủy)
      rigRows: [
        '                             kWWwwk     ',
        '                            kWVVvvKKk   ',
        '      g  y                kKyGkk        ',
        '  pHrhGGyGGGGGGGGGGGGGGGGGGyGGVVVVVVWWwk',
        '  tT  g  y                kKyGkk        ',
        ' tTT                        kWVVvvKKk   ',
        '                             kWWwwk     ',
      ],
      rigPivotX: 11,
      rigPivotY: 3,
    },
    truong_thuong_thiet_hoa: {
      id: 'truong_thuong_thiet_hoa',
      palette: {
        outline: '#140806',
        steelSpine: '#5c1f14',
        steelEdge: '#fb923c',
        steelEdgeUpgraded: '#fde047',
        steelGlint: '#fff7ed',
        bloodVeinDark: '#7c2d12',
        bloodVeinBright: '#ef4444',
        bloodVeinUpgraded: '#fbbf24',
        tsubaDark: '#26140c',
        tsubaBase: '#7c3a1d',
        tsubaHi: '#f59e0b',
        hiltCrimson: '#991b1b',
        hiltDark: '#1c0c09',
        pommelBase: '#b45309',
        pommelHi: '#fde047',
        tasselDark: '#7f1d1d',
        tasselBase: '#dc2626',
        tasselHi: '#fb923c',
        glowRgb: '249, 115, 22',
        glowRgbUpgraded: '253, 224, 71',
      },
      // Blazing red-hot imperial Xích Long dragon spear (Trường Thương Thiết Hỏa – Xích Long, 54px full two-handed polearm)
      rigRows: [
        '                                          kWWVVwk     ',
        '                                     g  kWWVVVVVVWWwk ',
        '  pHrhGyGGGGGGHrHrGGGGGGGGGGGGGGGGGGyGyKVVVVVVVVVVWWwk',
        '                                    tTTTkWWVVVVVVWWwk ',
        '                                   tTT    kWWVVwk     ',
      ],
      rigPivotX: 14,
      rigPivotY: 2,
    },
    thien_thanh_phap_kiem: {
      id: 'thien_thanh_phap_kiem',
      palette: {
        outline: '#091421',
        steelSpine: '#1e5b88',
        steelEdge: '#7dd3fc',
        steelEdgeUpgraded: '#e0f2fe',
        steelGlint: '#ffffff',
        bloodVeinDark: '#0369a1',
        bloodVeinBright: '#38bdf8',
        bloodVeinUpgraded: '#bae6fd',
        tsubaDark: '#475569',
        tsubaBase: '#94a3b8',
        tsubaHi: '#fde68a',
        hiltCrimson: '#0f4c75',
        hiltDark: '#0b1d2e',
        pommelBase: '#cbd5e1',
        pommelHi: '#fef9c3',
        tasselDark: '#0369a1',
        tasselBase: '#38bdf8',
        tasselHi: '#e0f2fe',
        glowRgb: '56, 189, 248',
        glowRgbUpgraded: '186, 230, 253',
      },
      // Luminous azure-jade Daoist spirit straight sword (Thiên Thanh Pháp Kiếm)
      rigRows: [
        '         y                  ',
        '         G  kssVVVVVVVVssWW ',
        '  pHrhGGyGyKVVVVVVVVVVVVWWwk',
        '  tT     G  kwwwwwwwwwwwwWW ',
        ' tTT     y                  ',
      ],
      rigPivotX: 5,
      rigPivotY: 2,
    },
    // === 10 BINH KHÍ CỔ TRUYỀN ĐẠI VIỆT ===
    truong_con_go_lim: {
      id: 'truong_con_go_lim',
      palette: {
        outline: '#1a110b',
        steelSpine: '#5c381f',
        steelEdge: '#a66b3c',
        steelEdgeUpgraded: '#d99a5b',
        steelGlint: '#f2cba0',
        bloodVeinDark: '#3b2112',
        bloodVeinBright: '#784828',
        bloodVeinUpgraded: '#b87642',
        tsubaDark: '#3d2a18',
        tsubaBase: '#7a522a',
        tsubaHi: '#c48d49',
        hiltCrimson: '#8c2824',
        hiltDark: '#331b11',
        pommelBase: '#634123',
        pommelHi: '#b58045',
        tasselDark: '#7a1f1c',
        tasselBase: '#b8322c',
        tasselHi: '#e65c4c',
        glowRgb: '184, 122, 68',
        glowRgbUpgraded: '224, 162, 92',
      },
      // Long dense ironwood bo staff gripped near center-back with cloth wraps & bronze end caps
      rigRows: [
        '                                      ',
        ' kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk ',
        'kyKvvKvvKrHrHrKvvKvvKvvKvvKvvKvvKvvKyk',
        'kGwwwwwwwHrHrHwwwwwwwwwwwwwwwwwwwwwWGk',
        ' kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk ',
        '                                      ',
      ],
      rigPivotX: 11,
      rigPivotY: 2,
    },
    te_mi_con_boc_dong: {
      id: 'te_mi_con_boc_dong',
      palette: {
        outline: '#17110a',
        steelSpine: '#54351c',
        steelEdge: '#9c6334',
        steelEdgeUpgraded: '#d49a52',
        steelGlint: '#fff0b8',
        bloodVeinDark: '#694a1d',
        bloodVeinBright: '#c9973e',
        bloodVeinUpgraded: '#ffe07d',
        tsubaDark: '#593d18',
        tsubaBase: '#b38232',
        tsubaHi: '#f5ce73',
        hiltCrimson: '#80231e',
        hiltDark: '#2e1810',
        pommelBase: '#b88635',
        pommelHi: '#ffe79e',
        tasselDark: '#7a1919',
        tasselBase: '#c42b2b',
        tasselHi: '#ff6b57',
        glowRgb: '214, 162, 74',
        glowRgbUpgraded: '250, 206, 108',
      },
      // Eyebrow-height hardwood staff capped with embossed Dong Son bronze ferruled sleeves
      rigRows: [
        '                                    ',
        ' kkkkkk kkkkkkkkkkkkkkkkkkkk kkkkkk ',
        'kGGyyGykKvvKrrHrKvvKvvKvvKvvkyGyyGGk',
        'kgyWWyGkwwwHrHrHwwwwwwwwwwwwkGyWWygk',
        ' kkkkkk kkkkkkkkkkkkkkkkkkkk kkkkkk ',
        '                                    ',
      ],
      rigPivotX: 11,
      rigPivotY: 2,
    },
    truong_kiem_thang_long: {
      id: 'truong_kiem_thang_long',
      palette: {
        outline: '#12151c',
        steelSpine: '#5d6b7d',
        steelEdge: '#dce6f2',
        steelEdgeUpgraded: '#fff0cc',
        steelGlint: '#ffffff',
        bloodVeinDark: '#3f4c5e',
        bloodVeinBright: '#9eb2cc',
        bloodVeinUpgraded: '#ffe094',
        tsubaDark: '#63441b',
        tsubaBase: '#ba8834',
        tsubaHi: '#fae08c',
        hiltCrimson: '#7a1c22',
        hiltDark: '#261a1c',
        pommelBase: '#c9973e',
        pommelHi: '#fff0b3',
        tasselDark: '#8c1a22',
        tasselBase: '#d42c38',
        tasselHi: '#ff6b72',
        glowRgb: '188, 212, 240',
        glowRgbUpgraded: '245, 206, 118',
      },
      // Straight double-edged Vietnamese Jian (Trường Kiếm Thăng Long) with golden upturned guard & ridge fuller
      rigRows: [
        '        kGk                     ',
        '        kGykkkkkkkkkkkkkkk      ',
        '  pkHrHrkGyywwwwwwwwwwwwwwWWk   ',
        '  tHrhHrGyyKVVVVVVVVVVVVVVWWWk  ',
        ' tTT    kGyywwwwwwwwwwwwwwWWk   ',
        '        kGk kkkkkkkkkkkkkk      ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    sieu_truong_kiem_tran_quoc: {
      id: 'sieu_truong_kiem_tran_quoc',
      palette: {
        outline: '#0e131a',
        steelSpine: '#4d5b70',
        steelEdge: '#d2e2f7',
        steelEdgeUpgraded: '#fff2cc',
        steelGlint: '#ffffff',
        bloodVeinDark: '#6b4d1b',
        bloodVeinBright: '#d4a23c',
        bloodVeinUpgraded: '#ffe885',
        tsubaDark: '#5c3c12',
        tsubaBase: '#b88228',
        tsubaHi: '#ffe078',
        hiltCrimson: '#6e161d',
        hiltDark: '#1f1517',
        pommelBase: '#c9912c',
        pommelHi: '#fff0a8',
        tasselDark: '#851822',
        tasselBase: '#c72633',
        tasselHi: '#ff6b70',
        glowRgb: '216, 184, 108',
        glowRgbUpgraded: '255, 224, 130',
      },
      // Colossal two-handed Tran Quoc greatsword (39px long!) with wide dragon-wing bronze crossguard
      rigRows: [
        '          kGyk                            ',
        '          kGykkkkkkkkkkkkkkkkkkkkkkkkkk   ',
        '   pHrhHrHkGyywwwwwwwwwwwwwwwwwwwwwwwwWWk ',
        '  tTHrhHrHGyyKKVVVVVVVVVVVVVVVVVVVVVVVWWWk',
        ' tTT      kGyywwwwwwwwwwwwwwwwwwwwwwwwWWk ',
        '          kGyk kkkkkkkkkkkkkkkkkkkkkkkk   ',
      ],
      rigPivotX: 6,
      rigPivotY: 3,
    },
    dao_cong_hau_le: {
      id: 'dao_cong_hau_le',
      palette: {
        outline: '#141114',
        steelSpine: '#4b505e',
        steelEdge: '#d4dae6',
        steelEdgeUpgraded: '#ffe8bd',
        steelGlint: '#ffffff',
        bloodVeinDark: '#363b47',
        bloodVeinBright: '#8c96ab',
        bloodVeinUpgraded: '#f0c478',
        tsubaDark: '#593b1a',
        tsubaBase: '#a87430',
        tsubaHi: '#ebb963',
        hiltCrimson: '#75241f',
        hiltDark: '#261a18',
        pommelBase: '#a87430',
        pommelHi: '#f5d284',
        tasselDark: '#7a1e1c',
        tasselBase: '#ba2f2b',
        tasselHi: '#eb5e54',
        glowRgb: '184, 196, 214',
        glowRgbUpgraded: '240, 194, 118',
      },
      // Agile curved Le-dynasty military saber (Đao Cong Hậu Lê) with flaring clip point
      rigRows: [
        '                       kWWk ',
        '         kGk       kkkKssWWk',
        '      g  kGykKKKKKKKssVVwwwk',
        '  pHrhGGykGyKKvvvvvvvvwwwwk ',
        '  tT  g  kGk kkkkkkkkkkkkk  ',
        ' tTT                        ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    dai_dao_cong_lam_son: {
      id: 'dai_dao_cong_lam_son',
      palette: {
        outline: '#171110',
        steelSpine: '#4a4752',
        steelEdge: '#d8d4de',
        steelEdgeUpgraded: '#ffdfa8',
        steelGlint: '#ffffff',
        bloodVeinDark: '#6e2320',
        bloodVeinBright: '#b83c32',
        bloodVeinUpgraded: '#ff7d59',
        tsubaDark: '#543516',
        tsubaBase: '#a36e2c',
        tsubaHi: '#ebba63',
        hiltCrimson: '#801e1c',
        hiltDark: '#261715',
        pommelBase: '#b87d32',
        pommelHi: '#fae096',
        tasselDark: '#7a1919',
        tasselBase: '#c72828',
        tasselHi: '#ff5e57',
        glowRgb: '214, 134, 88',
        glowRgbUpgraded: '255, 166, 92',
      },
      // Broad heavy Lam Son cleaver-dao (Đại Đao Cong Lam Sơn) with thick curved cleaver belly & dorsal notch
      rigRows: [
        '                      kkkkWWk  ',
        '                 kkkKKKssVWWwk ',
        '        kGykKKKKKKssVVVVVwwwwk ',
        '  pHrhHrGyyKKKvvvvvvwwwwwwwwk  ',
        ' tT     kGyyKKwwwwwwwwwwwwwk   ',
        '        kGyk kkkkkkkkkkkkkk    ',
      ],
      rigPivotX: 6,
      rigPivotY: 3,
    },
    truong_dao_can_dai: {
      id: 'truong_dao_can_dai',
      palette: {
        outline: '#14110f',
        steelSpine: '#49525e',
        steelEdge: '#d4dce8',
        steelEdgeUpgraded: '#ffe6b5',
        steelGlint: '#ffffff',
        bloodVeinDark: '#5e3c1b',
        bloodVeinBright: '#ad7a36',
        bloodVeinUpgraded: '#f5c762',
        tsubaDark: '#4d2f18',
        tsubaBase: '#8c5a2b',
        tsubaHi: '#d9a452',
        hiltCrimson: '#8c1d22',
        hiltDark: '#291a12',
        pommelBase: '#9e6b2e',
        pommelHi: '#f0c775',
        tasselDark: '#80171e',
        tasselBase: '#cc2931',
        tasselHi: '#ff666b',
        glowRgb: '204, 174, 114',
        glowRgbUpgraded: '248, 206, 118',
      },
      // Long-hafted Dai Viet guandao/glaive (Trường Đao Cán Dài) with red tassel under sweeping blade
      rigRows: [
        '                                 kWWk  ',
        '                          kkkKKKssVWWk ',
        '                        kKKssVVVVVwwwk ',
        '  pGGGGGGHrHrGGGGGGGkGyyKKvvvvwwwwwwk  ',
        '                    tTT kkkkkkkkkkkk   ',
        '                   tTT                 ',
      ],
      rigPivotX: 11,
      rigPivotY: 3,
    },
    dai_phu_son_cuoc: {
      id: 'dai_phu_son_cuoc',
      palette: {
        outline: '#16110e',
        steelSpine: '#3c4047',
        steelEdge: '#c8d0db',
        steelEdgeUpgraded: '#ffe3b3',
        steelGlint: '#ffffff',
        bloodVeinDark: '#59331d',
        bloodVeinBright: '#9e5d34',
        bloodVeinUpgraded: '#e09a58',
        tsubaDark: '#472a16',
        tsubaBase: '#7d4b26',
        tsubaHi: '#ba7c47',
        hiltCrimson: '#69341d',
        hiltDark: '#24160e',
        pommelBase: '#7d4b26',
        pommelHi: '#c98f55',
        tasselDark: '#592518',
        tasselBase: '#8f3f26',
        tasselHi: '#c46442',
        glowRgb: '188, 134, 92',
        glowRgbUpgraded: '235, 170, 108',
      },
      // Heavy mountain-raider bearded battleaxe (Đại Phủ Sơn Cước) with iron-banded oak haft
      rigRows: [
        '                      kkkkk     ',
        '                     kKKwwWk    ',
        '                    kKsvvWWwk   ',
        '  pGGGGGGHrHrGGGGGGkGyyKsvWWwk  ',
        '                    kKsvvWWwk   ',
        '                     kKKwwWk    ',
        '                      kkkkk     ',
      ],
      rigPivotX: 11,
      rigPivotY: 3,
    },
    truong_thuong_bach_dang: {
      id: 'truong_thuong_bach_dang',
      palette: {
        outline: '#11161a',
        steelSpine: '#4b5b6b',
        steelEdge: '#d4e6f5',
        steelEdgeUpgraded: '#fff0c4',
        steelGlint: '#ffffff',
        bloodVeinDark: '#254c5e',
        bloodVeinBright: '#549bb8',
        bloodVeinUpgraded: '#9ce6ff',
        tsubaDark: '#523419',
        tsubaBase: '#8f5f2e',
        tsubaHi: '#d9a452',
        hiltCrimson: '#8c1c22',
        hiltDark: '#261812',
        pommelBase: '#a87634',
        pommelHi: '#f5cf7a',
        tasselDark: '#85161e',
        tasselBase: '#d42632',
        tasselHi: '#ff666e',
        glowRgb: '112, 186, 214',
        glowRgbUpgraded: '164, 224, 248',
      },
      // Extra-long Bach Dang steel war spear (54px full two-handed polearm) with crimson horsehair tassel & leaf-shaped spearhead
      rigRows: [
        '                                                      ',
        '                                          kkkkk       ',
        '                                        kKwwWWWWwk    ',
        '  pGGGGGGGGGGGHrHrGGGGGGGGGGGGGGGGGGkGyyKVVVVVVWWWWWWk',
        '                                    tTTTkKwwWWWWwk    ',
        '                                   tTT    kkkkk       ',
      ],
      rigPivotX: 14,
      rigPivotY: 3,
    },
    song_chuy_dong_co: {
      id: 'song_chuy_dong_co',
      palette: {
        outline: '#17110b',
        steelSpine: '#5c4622',
        steelEdge: '#c99e44',
        steelEdgeUpgraded: '#ffe385',
        steelGlint: '#fff7cc',
        bloodVeinDark: '#2b5946',
        bloodVeinBright: '#4fa380',
        bloodVeinUpgraded: '#8cf0c2',
        tsubaDark: '#4f3314',
        tsubaBase: '#9c6c28',
        tsubaHi: '#ebb854',
        hiltCrimson: '#75201c',
        hiltDark: '#291911',
        pommelBase: '#b07b2c',
        pommelHi: '#fae08c',
        tasselDark: '#7a1919',
        tasselBase: '#c42b2b',
        tasselHi: '#ff6e5e',
        glowRgb: '214, 166, 72',
        glowRgbUpgraded: '132, 230, 178',
      },
      // Dual-wield ancient bronze flanged war maces (right hand + matching offHandRigRows for left hand!)
      rigRows: [
        '               k k k   ',
        '              kKwkWwk  ',
        '      g  y   kKGyVyWWk ',
        '  pHrhGGyGGGGKGyVVyWWk ',
        '  tT  g  y   kKGyVyWWk ',
        '              kKwkWwk  ',
        '               k k k   ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
      offHandRigRows: [
        '              k k k   ',
        '             kKwkWwk  ',
        '     g  y   kKGyVyWWk ',
        ' pHrhGGyGGGGKGyVVyWWk ',
        ' tT  g  y   kKGyVyWWk ',
        '             kKwkWwk  ',
        '              k k k   ',
      ],
      offHandPivotX: 4,
      offHandPivotY: 3,
    },
    // === 4 BINH KHÍ NGOẠI BANG ===
    trong_kiem_claymore: {
      id: 'trong_kiem_claymore',
      palette: {
        outline: '#11141a',
        steelSpine: '#525d6e',
        steelEdge: '#d6e0ed',
        steelEdgeUpgraded: '#ffefc2',
        steelGlint: '#ffffff',
        bloodVeinDark: '#363f4d',
        bloodVeinBright: '#96a7bf',
        bloodVeinUpgraded: '#f5d282',
        tsubaDark: '#3a4252',
        tsubaBase: '#7c8ba3',
        tsubaHi: '#d4e2f5',
        hiltCrimson: '#5c2b1e',
        hiltDark: '#211614',
        pommelBase: '#7c8ba3',
        pommelHi: '#e0ecfa',
        tasselDark: '#4f2419',
        tasselBase: '#7a3b2a',
        tasselHi: '#b05c44',
        glowRgb: '164, 186, 214',
        glowRgbUpgraded: '235, 206, 134',
      },
      // Scottish Claymore Greatsword with signature angled quatrefoil crossguard & long broad fuller blade
      rigRows: [
        '           kGk                         ',
        '          kGykkkkkkkkkkkkkkkkkkkkkkk   ',
        '   pHrhHrHkGyywwwwwwwwwwwwwwwwwwwwwWWk ',
        '  pHrhHrHrkGyyKVVVVVVVVVVVVVVVVVVVVWWWk',
        '          kGyywwwwwwwwwwwwwwwwwwwwwWWk ',
        '           kGkk kkkkkkkkkkkkkkkkkkkk   ',
      ],
      rigPivotX: 6,
      rigPivotY: 3,
    },
    doan_kiem_rapier: {
      id: 'doan_kiem_rapier',
      palette: {
        outline: '#14151c',
        steelSpine: '#6d7787',
        steelEdge: '#e6eef7',
        steelEdgeUpgraded: '#fff5d6',
        steelGlint: '#ffffff',
        bloodVeinDark: '#4a5363',
        bloodVeinBright: '#b8c7db',
        bloodVeinUpgraded: '#fff0ad',
        tsubaDark: '#694e22',
        tsubaBase: '#c49642',
        tsubaHi: '#ffe79e',
        hiltCrimson: '#382a40',
        hiltDark: '#1c1721',
        pommelBase: '#c49642',
        pommelHi: '#fff2ba',
        tasselDark: '#5e431a',
        tasselBase: '#a87d34',
        tasselHi: '#f0ca75',
        glowRgb: '206, 224, 245',
        glowRgbUpgraded: '255, 232, 160',
      },
      // Needle-thin Western fencing Rapier with swept ornate gold basket-hilt guard
      rigRows: [
        '      kGGyk                       ',
        '     kG  yk                       ',
        '  pkHrHrkGyykkkkkkkkkkkkkkkkkkkkk ',
        '  pHrhHrGyyywwwwwwwwwwwwwwwwwwwwWW',
        '     kG  yk kkkkkkkkkkkkkkkkkkkkk ',
        '      kGGyk                       ',
      ],
      rigPivotX: 5,
      rigPivotY: 3,
    },
    thai_dao_uchigatana: {
      id: 'thai_dao_uchigatana',
      palette: {
        outline: '#121318',
        steelSpine: '#464d5c',
        steelEdge: '#dde5f0',
        steelEdgeUpgraded: '#ffe8bd',
        steelGlint: '#ffffff',
        bloodVeinDark: '#6b758a',
        bloodVeinBright: '#c9d6e8',
        bloodVeinUpgraded: '#ffe19c',
        tsubaDark: '#2b2429',
        tsubaBase: '#5c4b3b',
        tsubaHi: '#d4a654',
        hiltCrimson: '#1f293b',
        hiltDark: '#e0d6c3',
        pommelBase: '#4a3d33',
        pommelHi: '#d4a654',
        tasselDark: '#1f293b',
        tasselBase: '#334666',
        tasselHi: '#5e78a3',
        glowRgb: '180, 198, 224',
        glowRgbUpgraded: '245, 212, 140',
      },
      // Classic curved Japanese Uchigatana with diamond tsuka-ito grip wrap, round iron tsuba, wavy hamon edge
      rigRows: [
        '                               kWW',
        '          kGk             kkKssVVW',
        '   pHrHrHrkGykkkkkkkkkKKKssVVwwwwk',
        '   pHrHrHrkGyyKvvvvvvvvwwwwwwwwk  ',
        '          kGk kkkkkkkkkkkkkkkk    ',
        '                                  ',
      ],
      rigPivotX: 6,
      rigPivotY: 3,
    },
    truong_thai_dao_washing_pole: {
      id: 'truong_thai_dao_washing_pole',
      palette: {
        outline: '#101218',
        steelSpine: '#424b5c',
        steelEdge: '#e4ecf7',
        steelEdgeUpgraded: '#ffefc2',
        steelGlint: '#ffffff',
        bloodVeinDark: '#69758c',
        bloodVeinBright: '#d4e2f5',
        bloodVeinUpgraded: '#ffe59c',
        tsubaDark: '#472a18',
        tsubaBase: '#9c6e32',
        tsubaHi: '#f0c76e',
        hiltCrimson: '#5e1a24',
        hiltDark: '#e3d5be',
        pommelBase: '#9c6e32',
        pommelHi: '#fae096',
        tasselDark: '#5e1a24',
        tasselBase: '#a62839',
        tasselHi: '#eb596a',
        glowRgb: '198, 216, 242',
        glowRgbUpgraded: '252, 222, 146',
      },
      // Extra-long Nodachi / Washing Pole (42px long razor-thin curved blade with extended two-hand tsuka!)
      rigRows: [
        '                                        WW',
        '                                  kkKssVVW',
        '           kGk         kkkkkkkKKKKssVVwwwk',
        '  pHrHrHrHrkGykkkkkkkkkKKvvvvvvwwwwwwwwwk ',
        '  pHrHrHrHrkGyywwwwwwwwwwwwwwwwwwwwwwwk   ',
        '           kGk kkkkkkkkkkkkkkkkkkkkkk     ',
      ],
      rigPivotX: 7,
      rigPivotY: 3,
    },
  },
  armors: {
    chien_bao_lam_son: {
      id: 'chien_bao_lam_son',
      silhouette: 'light_tunic',
      bulkWidthBonus: 0,
      hasBroadPauldrons: false,
      hasIronGreaves: false,
      hasTatteredHem: true,
      hasChestCrest: false,
      palette: {
        // Deep-indigo / slate tattered cloth tunic
        bodyDark: '#1c2333',
        bodyBase: '#2c364d',
        bodyMid: '#374461',
        bodyHi: '#4e5f85',
        bodySpec: '#6d82b0',
        // Slate cloth trousers
        legDark: '#151a26',
        legBase: '#242c40',
        legHi: '#394563',
        // Light leather bracers & shin wraps
        guardDark: '#3d281c',
        guardBase: '#694630',
        guardHi: '#946546',
        guardSpec: '#ba8460',
        // Minimal light cloth/leather shoulder wrap
        pauldronDark: '#1c2333',
        pauldronBase: '#3b4763',
        pauldronHi: '#5b6c91',
        pauldronSpec: '#8295bd',
        // Light leather boots
        bootBase: '#2e2018',
        bootHi: '#52392b',
        // Antique bronze sash buckle
        trimDark: '#5e3c18',
        trimBase: '#b88635',
        trimHi: '#f0cb70',
        // Frayed crimson scarf & cloak
        scarfDark: '#591119',
        scarfBase: '#8f1924',
        scarfHi: '#c42736',
        ribbonHi: '#ff5c66',
        // Torn indigo-slate khăn đóng / light helm
        helmDark: '#181e2b',
        helmBase: '#2c354a',
        helmHi: '#4e5c80',
        helmSpec: '#7c8fb8',
        glowRgb: '98, 128, 184',
        glowRgbUpgraded: '194, 146, 78',
        accentHex: '#8cb3e8',
      },
    },
    giap_sat_tran_nam: {
      id: 'giap_sat_tran_nam',
      silhouette: 'heavy_plate',
      bulkWidthBonus: 1.25,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // Heavy dark-iron lamellar breastplate
        bodyDark: '#11141c',
        bodyBase: '#2c3342',
        bodyMid: '#444e63',
        bodyHi: '#6b7a96',
        bodySpec: '#a9bddb',
        // Dark-iron armored leg plates & tassets
        legDark: '#141721',
        legBase: '#2c3342',
        legHi: '#4d5870',
        // Heavy iron greaves & vambraces
        guardDark: '#141821',
        guardBase: '#3c4557',
        guardHi: '#7d8ca8',
        guardSpec: '#c7d6ed',
        // Broad layered steel pauldrons (shoulder guards)
        pauldronDark: '#10131a',
        pauldronBase: '#455063',
        pauldronHi: '#8596b3',
        pauldronSpec: '#cbd8eb',
        // Heavy iron-shod greave boots
        bootBase: '#1d222e',
        bootHi: '#48536b',
        // Dark-gold trim & dragon-sun chest emblem
        trimDark: '#6b481b',
        trimBase: '#b88635',
        trimHi: '#f0c766',
        // Heavy crimson-charcoal war cape
        scarfDark: '#360d12',
        scarfBase: '#631720',
        scarfHi: '#8f222e',
        ribbonHi: '#d93846',
        // Heavy iron plate war-helm
        helmDark: '#10131a',
        helmBase: '#363f4f',
        helmHi: '#6b7994',
        helmSpec: '#b5c7e3',
        glowRgb: '116, 134, 156',
        glowRgbUpgraded: '176, 198, 224',
        accentHex: '#d8e8ff',
      },
    },
    giap_vay_giao_long: {
      id: 'giap_vay_giao_long',
      silhouette: 'light_tunic',
      bulkWidthBonus: 0.45,
      hasBroadPauldrons: false,
      hasIronGreaves: false,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Sea-dragon scale-plated jade-teal light armor (high Hắc Thủy corrosion resistance)
        bodyDark: '#0b2226',
        bodyBase: '#14444a',
        bodyMid: '#1d666b',
        bodyHi: '#2f9694',
        bodySpec: '#7ef2e2',
        // Waterproofed eel-leather dark teal trousers
        legDark: '#0a1c21',
        legBase: '#13363d',
        legHi: '#235e66',
        // Scaled jade-bronze bracers & shin wraps
        guardDark: '#0d262b',
        guardBase: '#1d5c5c',
        guardHi: '#42b8ab',
        guardSpec: '#a3fff0',
        // Compact overlapping dragon-scale shoulder mantles
        pauldronDark: '#0c2429',
        pauldronBase: '#1b5759',
        pauldronHi: '#39a89d',
        pauldronSpec: '#94fce9',
        // Water-strider dark lacquered boots
        bootBase: '#102429',
        bootHi: '#275961',
        // Antique river-bronze trim & Giao Long jade clasp
        trimDark: '#4f3a1a',
        trimBase: '#b08b46',
        trimHi: '#f2d98d',
        // Sea-foam & deep-teal rain cloak / scarf
        scarfDark: '#0c2b33',
        scarfBase: '#18525c',
        scarfHi: '#2d8a8f',
        ribbonHi: '#5eead4',
        // Dragon-scale woven cloth head-wrap
        helmDark: '#0a1f24',
        helmBase: '#16454a',
        helmHi: '#2d8285',
        helmSpec: '#7ef2e2',
        glowRgb: '45, 212, 191',
        glowRgbUpgraded: '153, 246, 228',
        accentHex: '#5eead4',
      },
    },
    giap_vai_day_hanh_gia: {
      id: 'giap_vai_day_hanh_gia',
      silhouette: 'light_tunic',
      headgearStyle: 'hood',
      bulkWidthBonus: 0.25,
      hasBroadPauldrons: false,
      hasIronGreaves: false,
      hasTatteredHem: true,
      hasChestCrest: false,
      palette: {
        // Dark earthy woven hemp traveler tunic & hooded cloak
        bodyDark: '#1f1a14',
        bodyBase: '#45392a',
        bodyMid: '#63523d',
        bodyHi: '#8a7357',
        bodySpec: '#bfa686',
        legDark: '#1a1612',
        legBase: '#332b22',
        legHi: '#524536',
        guardDark: '#211912',
        guardBase: '#4d3a27',
        guardHi: '#7a5d40',
        guardSpec: '#b08b63',
        pauldronDark: '#241e16',
        pauldronBase: '#4f4231',
        pauldronHi: '#78654c',
        pauldronSpec: '#ad9474',
        bootBase: '#241c15',
        bootHi: '#4a3b2c',
        trimDark: '#473720',
        trimBase: '#917447',
        trimHi: '#cfb07a',
        // Mossy charcoal-olive hooded traveler cloak
        scarfDark: '#1b241c',
        scarfBase: '#324234',
        scarfHi: '#526b54',
        ribbonHi: '#89a88b',
        // Draped hemp hood
        helmDark: '#1c1813',
        helmBase: '#3f3427',
        helmHi: '#6b5a45',
        helmSpec: '#9c8568',
        glowRgb: '166, 142, 102',
        glowRgbUpgraded: '214, 189, 138',
        accentHex: '#d6bd8a',
      },
    },
    giap_da_tho_san_nui_tan: {
      id: 'giap_da_tho_san_nui_tan',
      silhouette: 'light_tunic',
      headgearStyle: 'ranger_hat',
      bulkWidthBonus: 0.55,
      hasBroadPauldrons: false,
      hasIronGreaves: false,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // Studded mountain-leather cuirass (tanned russet-brown + brass studs)
        bodyDark: '#24130a',
        bodyBase: '#542f1a',
        bodyMid: '#734224',
        bodyHi: '#9e5d33',
        bodySpec: '#d9985f',
        legDark: '#1b1711',
        legBase: '#362d20',
        legHi: '#594a34',
        guardDark: '#21130b',
        guardBase: '#52301a',
        guardHi: '#85502d',
        guardSpec: '#d49a63',
        pauldronDark: '#26150b',
        pauldronBase: '#5e361c',
        pauldronHi: '#8f552e',
        pauldronSpec: '#d6a469',
        bootBase: '#291a10',
        bootHi: '#573923',
        trimDark: '#5c4119',
        trimBase: '#b8883b',
        trimHi: '#f0ca78',
        // Forest-hunter pine-green cloak & scarf
        scarfDark: '#11261b',
        scarfBase: '#1f4732',
        scarfHi: '#347350',
        ribbonHi: '#63b888',
        // Broad Ba Vì mountain ranger hat
        helmDark: '#21150c',
        helmBase: '#4d321c',
        helmHi: '#7d5330',
        helmSpec: '#ba8856',
        glowRgb: '168, 108, 52',
        glowRgbUpgraded: '224, 166, 92',
        accentHex: '#eab366',
      },
    },
    giap_sat_tuan_dinh_hau_le: {
      id: 'giap_sat_tuan_dinh_hau_le',
      silhouette: 'heavy_plate',
      headgearStyle: 'conical_helm',
      bulkWidthBonus: 0.85,
      hasBroadPauldrons: false,
      hasIronGreaves: true,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // 16th-century Đại Việt iron lamellar coat & gunmetal steel plates
        bodyDark: '#171b22',
        bodyBase: '#343c4a',
        bodyMid: '#4c576b',
        bodyHi: '#74849e',
        bodySpec: '#b5c6e0',
        legDark: '#1a1516',
        legBase: '#3b282b',
        legHi: '#614145',
        guardDark: '#161a21',
        guardBase: '#3c4554',
        guardHi: '#6e7e99',
        guardSpec: '#bdcee8',
        pauldronDark: '#181c24',
        pauldronBase: '#3e4859',
        pauldronHi: '#72829e',
        pauldronSpec: '#bccce6',
        bootBase: '#1f232b',
        bootHi: '#4a5466',
        trimDark: '#69471b',
        trimBase: '#bf8c37',
        trimHi: '#f5cf73',
        // Crimson imperial guard sash & back cape
        scarfDark: '#471017',
        scarfBase: '#871d29',
        scarfHi: '#bd2b3c',
        ribbonHi: '#f25767',
        // Conical iron war helm (nón trụ chóp sắt)
        helmDark: '#14181f',
        helmBase: '#384152',
        helmHi: '#6e7e99',
        helmSpec: '#c2d3ed',
        glowRgb: '132, 152, 184',
        glowRgbUpgraded: '198, 214, 240',
        accentHex: '#93c5fd',
      },
    },
    trong_giap_ho_ve_den_tan: {
      id: 'trong_giap_ho_ve_den_tan',
      silhouette: 'heavy_plate',
      headgearStyle: 'horned_helm',
      bulkWidthBonus: 1.55,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // Thick engraved antique-bronze & forged dark-iron Tản Viên guardian plate
        bodyDark: '#1a1610',
        bodyBase: '#3d3324',
        bodyMid: '#5e4c32',
        bodyHi: '#8f7245',
        bodySpec: '#e3bf76',
        legDark: '#171410',
        legBase: '#332b20',
        legHi: '#5c4b34',
        guardDark: '#1a1611',
        guardBase: '#473a28',
        guardHi: '#856b42',
        guardSpec: '#e0ba6c',
        pauldronDark: '#1c1710',
        pauldronBase: '#574428',
        pauldronHi: '#9e7c44',
        pauldronSpec: '#f5d584',
        bootBase: '#241e15',
        bootHi: '#594932',
        trimDark: '#6b4914',
        trimBase: '#cc9631',
        trimHi: '#ffe082',
        // Sacred temple emerald-jade heavy war mantle
        scarfDark: '#0f2b22',
        scarfBase: '#1b4f3d',
        scarfHi: '#2d7d62',
        ribbonHi: '#5eead4',
        // Ornate bronze-iron horned temple helm
        helmDark: '#1c1710',
        helmBase: '#4d3d26',
        helmHi: '#8f7141',
        helmSpec: '#f2cf7c',
        glowRgb: '214, 162, 68',
        glowRgbUpgraded: '255, 214, 112',
        accentHex: '#fbbf24',
      },
    },
    y_phuc_manh_ba: {
      id: 'y_phuc_manh_ba',
      silhouette: 'light_tunic',
      headgearStyle: 'hood',
      bulkWidthBonus: 0.35,
      hasBroadPauldrons: false,
      hasIronGreaves: false,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Pale charcoal-emerald tattered mist cloak of Mạnh Bà
        bodyDark: '#0c1c18',
        bodyBase: '#183830',
        bodyMid: '#235447',
        bodyHi: '#347d69',
        bodySpec: '#86efac',
        legDark: '#0b1413',
        legBase: '#182926',
        legHi: '#2a4741',
        guardDark: '#12211d',
        guardBase: '#274d42',
        guardHi: '#488f79',
        guardSpec: '#a7f3d0',
        pauldronDark: '#0e1f1b',
        pauldronBase: '#1e4238',
        pauldronHi: '#397a67',
        pauldronSpec: '#86efac',
        bootBase: '#141f1c',
        bootHi: '#2c473f',
        trimDark: '#4a3d1f',
        trimBase: '#a89250',
        trimHi: '#e6d38e',
        // Ghostly emerald-jade Forgetfulness mist shawl
        scarfDark: '#092b1e',
        scarfBase: '#14593e',
        scarfHi: '#22a06b',
        ribbonHi: '#4ade80',
        // Draped charcoal-jade underworld veil hood
        helmDark: '#0d1a17',
        helmBase: '#1c3b32',
        helmHi: '#346e5d',
        helmSpec: '#86efac',
        glowRgb: '74, 222, 128',
        glowRgbUpgraded: '167, 243, 208',
        accentHex: '#4ade80',
      },
    },
    huyet_ma_chien_giap: {
      id: 'huyet_ma_chien_giap',
      silhouette: 'heavy_plate',
      headgearStyle: 'horned_helm',
      bulkWidthBonus: 1.05,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // Charred obsidian-iron plate veined with hellfire crimson
        bodyDark: '#170a0c',
        bodyBase: '#2e1417',
        bodyMid: '#4f1e22',
        bodyHi: '#8a2b30',
        bodySpec: '#fb7185',
        legDark: '#14090b',
        legBase: '#291215',
        legHi: '#4d1f24',
        guardDark: '#1a0b0d',
        guardBase: '#3d171c',
        guardHi: '#78262e',
        guardSpec: '#fda4af',
        pauldronDark: '#17080a',
        pauldronBase: '#45161b',
        pauldronHi: '#962932',
        pauldronSpec: '#ff857a',
        bootBase: '#1f0d0f',
        bootHi: '#4a1c20',
        trimDark: '#6e2a10',
        trimBase: '#d9531e',
        trimHi: '#ffba52',
        // Blazing crimson-ember war mantle
        scarfDark: '#470a10',
        scarfBase: '#8f131f',
        scarfHi: '#d92638',
        ribbonHi: '#ff7a45',
        // Scorched obsidian horned war-helm
        helmDark: '#17090b',
        helmBase: '#381519',
        helmHi: '#7a252d',
        helmSpec: '#ff9c8a',
        glowRgb: '239, 68, 68',
        glowRgbUpgraded: '251, 146, 60',
        accentHex: '#fb7185',
      },
    },
    ho_phap_nam_thien_giap: {
      id: 'ho_phap_nam_thien_giap',
      silhouette: 'heavy_plate',
      headgearStyle: 'horned_helm',
      bulkWidthBonus: 1.6,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // Black-gold celestial gatekeeper plate (Ngưu Đầu – Mã Diện Duo)
        bodyDark: '#13101a',
        bodyBase: '#272038',
        bodyMid: '#3d3157',
        bodyHi: '#624d8a',
        bodySpec: '#d8b4fe',
        legDark: '#110e17',
        legBase: '#221c30',
        legHi: '#3f3459',
        guardDark: '#161221',
        guardBase: '#33294a',
        guardHi: '#634f8f',
        guardSpec: '#e9d5ff',
        pauldronDark: '#181321',
        pauldronBase: '#453563',
        pauldronHi: '#7d60b0',
        pauldronSpec: '#f5d0fe',
        bootBase: '#1c1726',
        bootHi: '#423659',
        trimDark: '#754e12',
        trimBase: '#d49a2a',
        trimHi: '#ffe478',
        // Imperial violet-black thunder cloak
        scarfDark: '#231036',
        scarfBase: '#461f6b',
        scarfHi: '#7335ad',
        ribbonHi: '#c084fc',
        // Massive horned black-gold celestial helm
        helmDark: '#15111f',
        helmBase: '#33284a',
        helmHi: '#695296',
        helmSpec: '#fde047',
        glowRgb: '168, 85, 247',
        glowRgbUpgraded: '250, 204, 21',
        accentHex: '#c084fc',
      },
    },
    chien_giap_do_doc_hac_thuy: {
      id: 'chien_giap_do_doc_hac_thuy',
      silhouette: 'heavy_plate',
      headgearStyle: 'conical_helm',
      bulkWidthBonus: 0.9,
      hasBroadPauldrons: false,
      hasIronGreaves: true,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Tarnished deep-indigo naval admiral lamellar armor (Trần Hắc Thủy)
        bodyDark: '#0c1624',
        bodyBase: '#1b314d',
        bodyMid: '#284a70',
        bodyHi: '#4274a8',
        bodySpec: '#bae6fd',
        legDark: '#0a121c',
        legBase: '#16273d',
        legHi: '#29486b',
        guardDark: '#0e1826',
        guardBase: '#223e5e',
        guardHi: '#4979ad',
        guardSpec: '#cbd5e1',
        pauldronDark: '#0f1b2b',
        pauldronBase: '#264466',
        pauldronHi: '#4d7fb3',
        pauldronSpec: '#e2e8f0',
        bootBase: '#111d2b',
        bootHi: '#2b4766',
        trimDark: '#524628',
        trimBase: '#b89f63',
        trimHi: '#f0e0a8',
        // Windswept abyssal teal-navy admiral cloak
        scarfDark: '#0a212e',
        scarfBase: '#16455c',
        scarfHi: '#287799',
        ribbonHi: '#7dd3fc',
        // Tarnished steel naval conical war hat
        helmDark: '#0d1724',
        helmBase: '#203a57',
        helmHi: '#4674a6',
        helmSpec: '#dbeafe',
        glowRgb: '56, 189, 248',
        glowRgbUpgraded: '186, 230, 253',
        accentHex: '#7dd3fc',
      },
    },
    long_vuong_thuy_cung_giap: {
      id: 'long_vuong_thuy_cung_giap',
      silhouette: 'heavy_plate',
      headgearStyle: 'horned_helm',
      bulkWidthBonus: 1.45,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: false,
      hasChestCrest: true,
      palette: {
        // Abyssal cyan-obsidian dragon-lord armor (Thủy Tinh)
        bodyDark: '#071c26',
        bodyBase: '#0f3b4d',
        bodyMid: '#185e75',
        bodyHi: '#2694b0',
        bodySpec: '#67e8f9',
        legDark: '#061721',
        legBase: '#0d3140',
        legHi: '#1c5c73',
        guardDark: '#081f2b',
        guardBase: '#13495e',
        guardHi: '#298da8',
        guardSpec: '#a5f3fc',
        pauldronDark: '#08222e',
        pauldronBase: '#17576e',
        pauldronHi: '#2fa5c2',
        pauldronSpec: '#cffafe',
        bootBase: '#0a222e',
        bootHi: '#1d566b',
        trimDark: '#6b4c14',
        trimBase: '#d4a135',
        trimHi: '#ffea8a',
        // Surging aquamarine dragon-lord tide cape
        scarfDark: '#062b36',
        scarfBase: '#0e5b6e',
        scarfHi: '#1ca3ba',
        ribbonHi: '#22d3ee',
        // Crowned sea-dragon horned helm
        helmDark: '#07202b',
        helmBase: '#144e63',
        helmHi: '#2b99b5',
        helmSpec: '#a5f3fc',
        glowRgb: '34, 211, 238',
        glowRgbUpgraded: '165, 243, 252',
        accentHex: '#22d3ee',
      },
    },
    thach_cam_nhac_su_bao: {
      id: 'thach_cam_nhac_su_bao',
      silhouette: 'light_tunic',
      headgearStyle: 'ranger_hat',
      bulkWidthBonus: 0.4,
      hasBroadPauldrons: false,
      hasIronGreaves: false,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Regal celadon-jade & antique-gold imperial musician silk robe (Mạc Thanh Âm)
        bodyDark: '#122926',
        bodyBase: '#224f49',
        bodyMid: '#31736a',
        bodyHi: '#4da89b',
        bodySpec: '#99f6e4',
        legDark: '#0f211f',
        legBase: '#1c3d39',
        legHi: '#2f665f',
        guardDark: '#162b28',
        guardBase: '#2a5751',
        guardHi: '#4c9c90',
        guardSpec: '#ccfbf1',
        pauldronDark: '#1b3632',
        pauldronBase: '#336b63',
        pauldronHi: '#59b5a7',
        pauldronSpec: '#d1fae5',
        bootBase: '#1a2926',
        bootHi: '#355750',
        trimDark: '#735118',
        trimBase: '#d9a441',
        trimHi: '#fff0a6',
        // Flowing celadon-gold acoustic silk sleeves & sash
        scarfDark: '#153833',
        scarfBase: '#286e64',
        scarfHi: '#45b3a3',
        ribbonHi: '#fde047',
        // Woven court musician jade-rimmed hat
        helmDark: '#19302c',
        helmBase: '#2f5e56',
        helmHi: '#53a396',
        helmSpec: '#f5e19d',
        glowRgb: '94, 234, 212',
        glowRgbUpgraded: '253, 224, 71',
        accentHex: '#5eead4',
      },
    },
    giap_xich_viem_tuong_quan: {
      id: 'giap_xich_viem_tuong_quan',
      silhouette: 'heavy_plate',
      headgearStyle: 'conical_helm',
      bulkWidthBonus: 1.3,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Scorched blackened bronze plate with molten ember cracks (Chu Xích Viêm)
        bodyDark: '#1c0f0a',
        bodyBase: '#3d2215',
        bodyMid: '#63351d',
        bodyHi: '#a34d22',
        bodySpec: '#ff9e44',
        legDark: '#170d09',
        legBase: '#301b12',
        legHi: '#59311d',
        guardDark: '#1f100a',
        guardBase: '#4a2614',
        guardHi: '#96441d',
        guardSpec: '#ffb866',
        pauldronDark: '#1c0c08',
        pauldronBase: '#542412',
        pauldronHi: '#b5461b',
        pauldronSpec: '#ffcb6b',
        bootBase: '#21120c',
        bootHi: '#4f2a19',
        trimDark: '#7a3310',
        trimBase: '#e8681e',
        trimHi: '#ffe078',
        // Smoldering ember-ash crimson war cape
        scarfDark: '#3d0c09',
        scarfBase: '#7d1c12',
        scarfHi: '#cf361d',
        ribbonHi: '#ff8a3d',
        // Scorched general bronze war helm
        helmDark: '#1c0e09',
        helmBase: '#452414',
        helmHi: '#99471f',
        helmSpec: '#ffd17a',
        glowRgb: '249, 115, 22',
        glowRgbUpgraded: '253, 186, 116',
        accentHex: '#fb923c',
      },
    },
    giap_than_moc_co_thu: {
      id: 'giap_than_moc_co_thu',
      silhouette: 'heavy_plate',
      headgearStyle: 'horned_helm',
      bulkWidthBonus: 1.55,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Petrified charred ironwood bark armor with crimson-violet Hắc Linh sap veins (Mộc Vương)
        bodyDark: '#17110e',
        bodyBase: '#30241c',
        bodyMid: '#4a372a',
        bodyHi: '#70543f',
        bodySpec: '#c7a27c',
        legDark: '#140f0c',
        legBase: '#291f18',
        legHi: '#473629',
        guardDark: '#1a120e',
        guardBase: '#38291f',
        guardHi: '#614735',
        guardSpec: '#d4b490',
        pauldronDark: '#1a100f',
        pauldronBase: '#3d2820',
        pauldronHi: '#6e4938',
        pauldronSpec: '#e8b382',
        bootBase: '#1c1510',
        bootHi: '#403024',
        trimDark: '#5e142e',
        trimBase: '#b82552',
        trimHi: '#ff7096',
        // Scorched banyan-root & glowing violet-crimson sap mantle
        scarfDark: '#260b1c',
        scarfBase: '#54173a',
        scarfHi: '#96285f',
        ribbonHi: '#f472b6',
        // Crowned thorny ironwood horned helm
        helmDark: '#1a120e',
        helmBase: '#3b2b20',
        helmHi: '#694d38',
        helmSpec: '#f9a8d4',
        glowRgb: '190, 24, 93',
        glowRgbUpgraded: '251, 146, 60',
        accentHex: '#f472b6',
      },
    },
    giap_cam_ve_thiet_hoa: {
      id: 'giap_cam_ve_thiet_hoa',
      silhouette: 'heavy_plate',
      headgearStyle: 'horned_helm',
      bulkWidthBonus: 1.45,
      hasBroadPauldrons: true,
      hasIronGreaves: true,
      hasTatteredHem: true,
      hasChestCrest: true,
      palette: {
        // Red-hot charred imperial tomb guard heavy plate armor (Lý Thiết Y)
        bodyDark: '#120a0a',
        bodyBase: '#27191a',
        bodyMid: '#3f2626',
        bodyHi: '#6b3b34',
        bodySpec: '#fca5a5',
        legDark: '#110909',
        legBase: '#231616',
        legHi: '#422826',
        guardDark: '#170a08',
        guardBase: '#331c1a',
        guardHi: '#66342a',
        guardSpec: '#fdba74',
        pauldronDark: '#1a0b09',
        pauldronBase: '#451d17',
        pauldronHi: '#8c3420',
        pauldronSpec: '#fde047',
        bootBase: '#1a0f0e',
        bootHi: '#45241e',
        trimDark: '#7c2d12',
        trimBase: '#ea580c',
        trimHi: '#fde047',
        // Smoldering crimson imperial guard mantle
        scarfDark: '#2a0909',
        scarfBase: '#7f1d1d',
        scarfHi: '#dc2626',
        ribbonHi: '#fb923c',
        // Blazing black-iron imperial horned war helm
        helmDark: '#140a0a',
        helmBase: '#2e1b1b',
        helmHi: '#6b2c23',
        helmSpec: '#fbbf24',
        glowRgb: '234, 88, 12',
        glowRgbUpgraded: '253, 224, 71',
        accentHex: '#fb923c',
      },
    },
  },
  ranged: {
    sung_hoa_mai: {
      id: 'sung_hoa_mai',
      kind: 'flintlock',
      palette: {
        outline: '#17100c',
        woodDark: '#361c10',
        woodBase: '#5c311b',
        woodHi: '#874c2b',
        ironDark: '#26242b',
        ironBase: '#474c59',
        ironHi: '#9ca6ba',
        brassDark: '#7a5428',
        brassBase: '#c9973e',
        brassHi: '#ffe49e',
        emberBase: '#b8251a',
        emberHot: '#ff6a2b',
        glowRgb: '235, 146, 56',
      },
      // Compact light matchlock pistol (for 100ms Gun Parry!)
      rigRows: [
        '       kIk       ',
        '     kkiiBiiBiBBk',
        '   kkWWbbIIIIIbBk',
        '  kWWwkbk        ',
        '  kWw k          ',
      ],
      rigPivotX: 4,
      rigPivotY: 3,
    },
    cung_sung_trau: {
      id: 'cung_sung_trau',
      kind: 'bow',
      palette: {
        outline: '#16110c',
        woodDark: '#2b1e16',
        woodBase: '#593b26',
        woodHi: '#9e6e42',
        ironDark: '#262321',
        ironBase: '#4a433d',
        ironHi: '#b8aa99',
        brassDark: '#69491d',
        brassBase: '#ba8634',
        brassHi: '#f5d27a',
        emberBase: '#d4c8b4',
        emberHot: '#fff7e6',
        glowRgb: '214, 174, 102',
      },
      // Curved Dai Viet recurve water-buffalo horn bow (vertical arc oriented forward on x+)
      rigRows: [
        '   kkk     ',
        '  kWwk     ',
        '   kWBk    ',
        '    kWwk   ',
        '     kWwk  ',
        '     kBBk  ',
        '     kWwk  ',
        '    kWwk   ',
        '   kWBk    ',
        '  kWwk     ',
        '   kkk     ',
      ],
      rigPivotX: 6,
      rigPivotY: 5,
    },
    truong_cung_san_yeu: {
      id: 'truong_cung_san_yeu',
      kind: 'bow',
      palette: {
        outline: '#121713',
        woodDark: '#243022',
        woodBase: '#47593c',
        woodHi: '#7e9968',
        ironDark: '#2a333b',
        ironBase: '#5c6b78',
        ironHi: '#cfe0ed',
        brassDark: '#59421c',
        brassBase: '#b88c38',
        brassHi: '#fae08c',
        emberBase: '#a8d9ba',
        emberHot: '#e6fff0',
        glowRgb: '124, 194, 134',
      },
      // Tall heavy iron-tipped demon-hunter war longbow
      rigRows: [
        '  kIk       ',
        '   kWwk     ',
        '    kWBk    ',
        '     kWwk   ',
        '      kWwk  ',
        '      kWwk  ',
        '      kBBk  ',
        '      kWwk  ',
        '      kWwk  ',
        '     kWwk   ',
        '    kWBk    ',
        '   kWwk     ',
        '  kIk       ',
      ],
      rigPivotX: 7,
      rigPivotY: 6,
    },
    sung_hoa_mai_nong_dai: {
      id: 'sung_hoa_mai_nong_dai',
      kind: 'arquebus',
      palette: {
        outline: '#14100d',
        woodDark: '#381e10',
        woodBase: '#69391e',
        woodHi: '#9e5a33',
        ironDark: '#23262e',
        ironBase: '#484f5e',
        ironHi: '#a4b2c7',
        brassDark: '#755020',
        brassBase: '#c99338',
        brassHi: '#ffe496',
        emberBase: '#c42e1b',
        emberHot: '#ff7d33',
        glowRgb: '240, 148, 64',
      },
      // Extra-long heavy bronze-banded personal arquebus (Súng Hỏa Mai Nòng Dài)
      rigRows: [
        '         kEk                       ',
        '      kkkiiBiiiiBiiiiBiiiBiiBBk    ',
        '  kkkkWWWbbIIIIIIIIIIIIIIIIIbBk    ',
        ' kWWWWWwkbkWWWWWWWWWWWk            ',
        ' kWWwwk                            ',
      ],
      rigPivotX: 8,
      rigPivotY: 3,
    },
    sung_hai_nong_tay_duong: {
      id: 'sung_hai_nong_tay_duong',
      kind: 'arquebus',
      palette: {
        outline: '#121014',
        woodDark: '#2e1614',
        woodBase: '#592822',
        woodHi: '#8f4439',
        ironDark: '#1e222b',
        ironBase: '#434b5c',
        ironHi: '#b6c4db',
        brassDark: '#7a581e',
        brassBase: '#d4a23c',
        brassHi: '#fff0a6',
        emberBase: '#d4311c',
        emberHot: '#ff9040',
        glowRgb: '245, 174, 82',
      },
      // Heavy twin-barreled Western musket/arquebus with gilded brass rib & flared twin muzzles
      rigRows: [
        '         kEk                    ',
        '      kkkiiBiiiBiiiBiiiBBk      ',
        '  kkkkWWWbbIIIIIIIIIIIIbBk      ',
        ' kWWWWWwkbkIIIBIIIBIIIBbBk      ',
        ' kWWwwk    kWWWWWWWWWk          ',
      ],
      rigPivotX: 8,
      rigPivotY: 3,
    },
  },
};

export function getWeaponVisualSpec(weaponId: WeaponId = 'huyet_linh_dao'): WeaponVisualSpec {
  return EQUIPMENT_VISUALS.weapons[weaponId] ?? EQUIPMENT_VISUALS.weapons.huyet_linh_dao;
}

export function getArmorVisualSpec(armorId: ArmorId = 'chien_bao_lam_son'): ArmorVisualSpec {
  return EQUIPMENT_VISUALS.armors[armorId] ?? EQUIPMENT_VISUALS.armors.chien_bao_lam_son;
}

export function getRangedVisualSpec(rangedId: RangedWeaponId = 'sung_hoa_mai'): RangedVisualSpec {
  return EQUIPMENT_VISUALS.ranged[rangedId] ?? EQUIPMENT_VISUALS.ranged.sung_hoa_mai;
}

export interface CompiledWeaponRigPixel {
  x: number;
  y: number;
  hex: string;
}

export interface CompiledWeaponRigGrid {
  width: number;
  height: number;
  pivotX: number;
  pivotY: number;
  pixels: CompiledWeaponRigPixel[];
}

export function compileWeaponRigPixels(
  weaponId: WeaponId,
  level: number,
): CompiledWeaponRigGrid {
  const spec = getWeaponVisualSpec(weaponId);
  const p = spec.palette;
  const lvl = Math.max(0, Math.floor(level || 0));
  const charMap: Record<string, string> = {
    g: p.tsubaDark,
    G: p.tsubaBase,
    y: lvl >= 1 ? p.pommelHi : p.tsubaHi,
    r: p.hiltCrimson,
    H: p.hiltDark,
    h: p.hiltCrimson,
    p: p.pommelBase,
    t: p.tasselDark,
    T: lvl >= 2 ? p.tasselHi : p.tasselBase,
    k: p.outline,
    K: p.steelSpine,
    s: p.steelSpine,
    w: lvl >= 2 ? p.steelEdgeUpgraded : p.steelEdge,
    W: p.steelGlint,
    v: lvl >= 1 ? p.bloodVeinBright : p.bloodVeinDark,
    V: lvl >= 2 ? p.bloodVeinUpgraded : p.bloodVeinBright,
  };
  const height = spec.rigRows.length;
  const width = Math.max(...spec.rigRows.map((r) => r.length));
  const pixels: CompiledWeaponRigPixel[] = [];
  for (let y = 0; y < height; y++) {
    const row = spec.rigRows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ' ') continue;
      const hex = charMap[ch];
      if (!hex) continue;
      pixels.push({ x, y, hex });
    }
  }
  return {
    width,
    height,
    pivotX: spec.rigPivotX,
    pivotY: spec.rigPivotY,
    pixels,
  };
}

export function compileOffHandWeaponRigPixels(
  weaponId: WeaponId,
  level: number,
): CompiledWeaponRigGrid | null {
  const spec = getWeaponVisualSpec(weaponId);
  if (!spec.offHandRigRows || spec.offHandRigRows.length === 0) return null;
  const p = spec.palette;
  const lvl = Math.max(0, Math.floor(level || 0));
  const charMap: Record<string, string> = {
    g: p.tsubaDark,
    G: p.tsubaBase,
    y: lvl >= 1 ? p.pommelHi : p.tsubaHi,
    r: p.hiltCrimson,
    H: p.hiltDark,
    h: p.hiltCrimson,
    p: p.pommelBase,
    t: p.tasselDark,
    T: lvl >= 2 ? p.tasselHi : p.tasselBase,
    k: p.outline,
    K: p.steelSpine,
    s: p.steelSpine,
    w: lvl >= 2 ? p.steelEdgeUpgraded : p.steelEdge,
    W: p.steelGlint,
    v: lvl >= 1 ? p.bloodVeinBright : p.bloodVeinDark,
    V: lvl >= 2 ? p.bloodVeinUpgraded : p.bloodVeinBright,
  };
  const height = spec.offHandRigRows.length;
  const width = Math.max(...spec.offHandRigRows.map((r) => r.length));
  const pixels: CompiledWeaponRigPixel[] = [];
  for (let y = 0; y < height; y++) {
    const row = spec.offHandRigRows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ' ') continue;
      const hex = charMap[ch];
      if (!hex) continue;
      pixels.push({ x, y, hex });
    }
  }
  return {
    width,
    height,
    pivotX: spec.offHandPivotX ?? spec.rigPivotX,
    pivotY: spec.offHandPivotY ?? spec.rigPivotY,
    pixels,
  };
}

export function compileRangedRigPixels(
  rangedId: RangedWeaponId,
): CompiledWeaponRigGrid {
  const spec = getRangedVisualSpec(rangedId);
  const p = spec.palette;
  const charMap: Record<string, string> = {
    k: p.outline,
    w: p.woodDark,
    W: p.woodBase,
    H: p.woodHi,
    i: p.ironBase,
    I: p.ironHi,
    d: p.ironDark,
    b: p.brassDark,
    B: p.brassBase,
    y: p.brassHi,
    e: p.emberBase,
    E: p.emberHot,
  };
  const height = spec.rigRows.length;
  const width = Math.max(...spec.rigRows.map((r) => r.length));
  const pixels: CompiledWeaponRigPixel[] = [];
  for (let y = 0; y < height; y++) {
    const row = spec.rigRows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ' ') continue;
      const hex = charMap[ch];
      if (!hex) continue;
      pixels.push({ x, y, hex });
    }
  }
  return {
    width,
    height,
    pivotX: spec.rigPivotX,
    pivotY: spec.rigPivotY,
    pixels,
  };
}

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function drawPreviewBackdrop(
  ctx: CanvasRenderingContext2D,
  gridSize: number,
  t: number,
  glowRgb: string,
  accentHex: string,
  sparkCount = 5,
) {
  ctx.fillStyle = '#0d090a';
  ctx.fillRect(0, 0, gridSize, gridSize);

  const pulse = 0.55 + 0.25 * Math.sin(t * 2.8);
  ctx.fillStyle = `rgba(${glowRgb}, ${(0.11 * pulse).toFixed(3)})`;
  ctx.fillRect(3, 3, gridSize - 6, gridSize - 6);
  ctx.fillStyle = `rgba(${glowRgb}, ${(0.16 * pulse).toFixed(3)})`;
  ctx.fillRect(7, 7, gridSize - 14, gridSize - 14);
  ctx.fillStyle = `rgba(${glowRgb}, ${(0.22 * pulse).toFixed(3)})`;
  ctx.fillRect(11, 11, gridSize - 22, gridSize - 22);

  // Corner bronze filigree ticks
  px(ctx, 1, 1, 3, 1, '#5e462d');
  px(ctx, 1, 1, 1, 3, '#5e462d');
  px(ctx, gridSize - 4, 1, 3, 1, '#5e462d');
  px(ctx, gridSize - 2, 1, 1, 3, '#5e462d');
  px(ctx, 1, gridSize - 2, 3, 1, '#5e462d');
  px(ctx, 1, gridSize - 4, 1, 3, '#5e462d');
  px(ctx, gridSize - 4, gridSize - 2, 3, 1, '#5e462d');
  px(ctx, gridSize - 2, gridSize - 4, 1, 3, '#5e462d');

  for (let i = 0; i < sparkCount; i++) {
    const seed = i * 7.31;
    const progress = (t * (0.28 + (i % 3) * 0.08) + seed * 0.13) % 1;
    const sx = 5 + ((i * 11 + Math.floor(Math.sin(t * 1.4 + seed) * 2)) % (gridSize - 10));
    const sy = gridSize - 5 - Math.floor(progress * (gridSize - 9));
    ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.85;
    px(ctx, sx, sy, 1, 1, i % 2 === 0 ? accentHex : '#f5e2ba');
  }
  ctx.globalAlpha = 1;
}

export interface RenderWeaponSpriteOptions {
  x?: number;
  y?: number;
  scale?: number;
  time: number;
  level?: number;
  includeBackdrop?: boolean;
  gridSize?: number;
}

/**
 * Single-source-of-truth pixel renderer for equipped weapons (used by Inventory preview and reusable sprites).
 * Colors & silhouettes strictly match EQUIPMENT_VISUALS.weapons[weaponId], synchronized 1:1 with the skeletal rig!
 */
export function renderWeaponSprite(
  ctx: CanvasRenderingContext2D,
  weaponId: WeaponId,
  opts: RenderWeaponSpriteOptions,
) {
  const spec = getWeaponVisualSpec(weaponId);
  const p = spec.palette;
  const t = opts.time;
  const level = Math.max(0, Math.floor(opts.level ?? 0));
  const gridSize = opts.gridSize ?? 35;

  if (opts.includeBackdrop) {
    const glow = level >= 2 ? p.glowRgbUpgraded : level === 1 ? '230, 56, 64' : p.glowRgb;
    drawPreviewBackdrop(
      ctx,
      gridSize,
      t,
      glow,
      level >= 2 ? p.pommelHi : p.bloodVeinBright,
      6 + Math.min(6, level * 2),
    );
  }

  ctx.save();
  if (opts.x || opts.y) ctx.translate(opts.x ?? 0, opts.y ?? 0);
  if (opts.scale && opts.scale !== 1) ctx.scale(opts.scale, opts.scale);

  const bob = opts.includeBackdrop ? Math.round(Math.sin(t * 2.4) * 0.8) : 0;
  const shimmerPos = Math.floor((t * 16) % 24);

  if (weaponId === 'muoi_dong_vong_tinh') {
    // Heavy antique bronze cauldron ladle glowing with emerald-jade Vong Tình mist
    for (let i = 0; i < 18; i++) {
      const sx = 5 + i;
      const sy = 29 - i + bob;
      px(ctx, sx - 1, sy - 1, 4, 4, p.outline);
      px(ctx, sx, sy, 2, 2, i % 4 === 0 ? p.tsubaHi : p.tsubaBase);
    }
    // Pommel ring & jade tassel
    px(ctx, 3, 28 + bob, 4, 4, p.pommelBase);
    px(ctx, 4, 29 + bob, 2, 2, p.pommelHi);
    const sway = Math.round(Math.sin(t * 4.0));
    px(ctx, 5 + sway, 31 + bob, 3, 1, p.tasselHi);
    // Heavy bronze ladle bowl at upper right filled with glowing jade broth
    px(ctx, 19, 4 + bob, 13, 12, p.outline);
    px(ctx, 20, 5 + bob, 11, 10, p.tsubaBase);
    px(ctx, 21, 6 + bob, 9, 8, p.steelSpine);
    px(ctx, 22, 6 + bob, 7, 5, p.bloodVeinBright);
    px(ctx, 23, 7 + bob, 4, 2, level >= 2 ? p.bloodVeinUpgraded : p.steelGlint);
    px(ctx, 20, 5 + bob, 11, 1, p.tsubaHi);
    // Rising emerald mist wisps
    const mistY = Math.round((t * 7) % 4);
    px(ctx, 24, Math.max(1, 3 - mistY + bob), 1, 2, p.tasselHi);
    px(ctx, 27, Math.max(1, 4 - ((mistY + 2) % 4) + bob), 1, 2, p.bloodVeinBright);
    ctx.restore();
    return;
  }

  if (weaponId === 'song_phu_loi_nguc') {
    // Heavy twin-bladed black-gold thunder greataxe (Ngưu Đầu + Mã Diện fusion)
    for (let i = 0; i < 22; i++) {
      const sx = 5 + i;
      const sy = 29 - i + bob;
      px(ctx, sx - 1, sy - 1, 3, 3, p.outline);
      px(ctx, sx, sy, 2, 2, i % 5 === 0 ? p.tsubaHi : p.tsubaDark);
    }
    // Twin crescent axe blades straddling upper shaft
    // Upper-left crescent blade
    px(ctx, 13, 4 + bob, 11, 9, p.outline);
    px(ctx, 14, 5 + bob, 9, 7, p.steelSpine);
    px(ctx, 14, 5 + bob, 9, 2, level >= 2 ? p.steelEdgeUpgraded : p.steelEdge);
    px(ctx, 16, 8 + bob, 5, 2, p.bloodVeinBright);
    // Lower-right crescent blade
    px(ctx, 22, 11 + bob, 10, 11, p.outline);
    px(ctx, 23, 12 + bob, 8, 9, p.steelSpine);
    px(ctx, 29, 12 + bob, 2, 9, level >= 2 ? p.steelEdgeUpgraded : p.steelEdge);
    px(ctx, 25, 14 + bob, 3, 5, p.bloodVeinBright);
    // Golden central socket & spear finial tip
    px(ctx, 20, 9 + bob, 5, 5, p.tsubaBase);
    px(ctx, 21, 10 + bob, 3, 3, p.tsubaHi);
    px(ctx, 26, 4 + bob, 4, 4, p.steelEdge);
    px(ctx, 28, 3 + bob, 2, 2, p.steelGlint);
    // Crackling purple-gold lightning arcs
    const arc = Math.sin(t * 14) > 0;
    px(ctx, arc ? 15 : 18, 6 + bob, 2, 1, p.bloodVeinUpgraded);
    px(ctx, arc ? 27 : 25, 16 + bob, 2, 1, p.bloodVeinUpgraded);
    px(ctx, 3, 28 + bob, 3, 3, p.pommelBase);
    px(ctx, 4, 29 + bob, 1, 1, p.pommelHi);
    ctx.restore();
    return;
  }

  // === 14 BINH KHÍ CỬA HÀNG LÃO TƯỢNG THẦN (ĐỒNG BỘ 1:1 VỚI SKELETAL RIG) ===
  if (weaponId === 'truong_con_go_lim' || weaponId === 'te_mi_con_boc_dong') {
    const isBronzeCapped = weaponId === 'te_mi_con_boc_dong';
    // Diagonal hardwood staff spanning full 35x35 frame
    for (let i = 0; i < 27; i++) {
      const sx = 4 + i;
      const sy = 30 - i + bob;
      px(ctx, sx - 1, sy - 1, 4, 4, p.outline);
      const isEndCap = isBronzeCapped ? i < 6 || i > 20 : i < 2 || i > 24;
      const isGrip = i >= 10 && i <= 15;
      const col = isEndCap
        ? i % 2 === 0
          ? p.tsubaHi
          : p.tsubaBase
        : isGrip
          ? i % 2 === 0
            ? p.hiltCrimson
            : p.hiltDark
          : i % 3 === 0
            ? p.steelEdge
            : p.steelSpine;
      px(ctx, sx, sy, 2, 2, col);
      if (isEndCap && Math.abs(i - shimmerPos) <= 2) {
        px(ctx, sx, sy, 1, 1, p.steelGlint);
      }
    }
    // Carved bronze end rings / Dong Son studs
    if (isBronzeCapped) {
      px(ctx, 9, 24 + bob, 3, 3, p.tsubaHi);
      px(ctx, 23, 10 + bob, 3, 3, p.tsubaHi);
      px(ctx, 29, 3 + bob, 3, 3, p.pommelHi);
      px(ctx, 3, 29 + bob, 3, 3, p.pommelHi);
    } else {
      px(ctx, 3, 29 + bob, 3, 3, p.pommelBase);
      px(ctx, 29, 3 + bob, 3, 3, p.pommelBase);
    }
    ctx.restore();
    return;
  }

  if (
    weaponId === 'truong_kiem_thang_long' ||
    weaponId === 'sieu_truong_kiem_tran_quoc' ||
    weaponId === 'trong_kiem_claymore'
  ) {
    const isGreat =
      weaponId === 'sieu_truong_kiem_tran_quoc' || weaponId === 'trong_kiem_claymore';
    const isClaymore = weaponId === 'trong_kiem_claymore';
    const bladeLen = isGreat ? 23 : 20;
    const startX = isGreat ? 9 : 11;
    const startY = isGreat ? 25 : 23;
    // Straight double-edged blade outline & gleaming ridge fuller
    for (let i = 0; i < bladeLen; i++) {
      const bx = startX + i;
      const by = startY - i + bob;
      px(ctx, bx - 1, by - 1, isGreat ? 5 : 4, isGreat ? 5 : 4, p.outline);
    }
    for (let i = 0; i < bladeLen; i++) {
      const bx = startX + i;
      const by = startY - i + bob;
      const isGlint = Math.abs(i - shimmerPos) <= 1;
      const edgeCol = isGlint
        ? p.steelGlint
        : level >= 2
          ? p.steelEdgeUpgraded
          : p.steelEdge;
      if (isGreat) {
        px(ctx, bx, by, 3, 3, edgeCol);
        px(ctx, bx + 1, by + 1, 1, 1, p.bloodVeinBright);
      } else {
        px(ctx, bx, by, 2, 2, edgeCol);
        px(ctx, bx, by + 1, 1, 1, p.steelSpine);
        if (i > 1 && i < bladeLen - 2) {
          px(ctx, bx + 1, by, 1, 1, p.bloodVeinBright);
        }
      }
    }
    // Sharp spear-diamond tip
    const tipX = startX + bladeLen - 1;
    const tipY = startY - bladeLen + 1 + bob;
    px(ctx, tipX + 1, tipY - 1, 2, 2, p.steelGlint);

    // Distinct crossguards: Tran Quoc wide dragon-gold wings / Claymore angled Scottish quatrefoil / Thang Long golden Jian guard
    if (isClaymore) {
      // Angled V-shaped Scottish Claymore crossguard with quatrefoil rings
      for (let g = -4; g <= 4; g++) {
        const gx = startX + g - 1;
        const gy = startY + g + bob - Math.abs(g) * 0.4;
        px(ctx, gx - 1, gy - 1, 3, 3, p.outline);
        px(ctx, gx, gy, 2, 2, Math.abs(g) === 4 ? p.tsubaHi : p.tsubaBase);
      }
    } else if (isGreat) {
      // Wide embossed Tran Quoc dragon crossguard
      for (let g = -5; g <= 5; g++) {
        px(ctx, startX + g - 1, startY + g + bob - 1, 3, 3, p.outline);
        px(ctx, startX + g, startY + g + bob, 2, 2, g === 0 ? p.tsubaHi : p.tsubaBase);
      }
    } else {
      // Classic upturned Vietnamese bronze Jian guard
      for (let g = -3; g <= 3; g++) {
        px(ctx, startX + g - 1, startY + g + bob - 1, 3, 3, p.outline);
        px(ctx, startX + g, startY + g + bob, 2, 2, Math.abs(g) <= 1 ? p.tsubaHi : p.tsubaBase);
      }
    }

    // Wrapped hilt + pommel
    const hiltLen = isGreat ? 6 : 5;
    for (let i = 1; i <= hiltLen; i++) {
      const hx = startX - i;
      const hy = startY + i + bob;
      px(ctx, hx - 1, hy - 1, 3, 3, p.outline);
      px(ctx, hx, hy, 2, 2, i % 2 === 0 ? p.hiltCrimson : p.hiltDark);
    }
    px(ctx, startX - hiltLen - 2, startY + hiltLen + bob, 3, 3, p.pommelBase);
    px(ctx, startX - hiltLen - 1, startY + hiltLen + 1 + bob, 1, 1, p.pommelHi);
    if (!isClaymore) {
      const sway = Math.round(Math.sin(t * 4.4));
      px(ctx, startX - hiltLen + sway, startY + hiltLen + 2 + bob, 3, 1, p.tasselHi);
    }
    ctx.restore();
    return;
  }

  if (weaponId === 'doan_kiem_rapier') {
    // Needle-thin diagonal fencing blade
    for (let i = 0; i < 22; i++) {
      const bx = 10 + i;
      const by = 24 - i + bob;
      px(ctx, bx - 1, by - 1, 3, 3, p.outline);
      const isGlint = Math.abs(i - shimmerPos) <= 1;
      px(ctx, bx, by, 1, 1, isGlint ? p.steelGlint : p.steelEdge);
      px(ctx, bx, by + 1, 1, 1, p.steelSpine);
    }
    px(ctx, 31, 2 + bob, 2, 2, p.steelGlint);
    // Ornate swept golden basket-hilt guard
    px(ctx, 5, 20 + bob, 9, 9, p.outline);
    px(ctx, 6, 21 + bob, 7, 7, p.tsubaDark);
    px(ctx, 7, 21 + bob, 5, 1, p.tsubaHi);
    px(ctx, 11, 22 + bob, 2, 5, p.tsubaBase);
    px(ctx, 6, 22 + bob, 2, 5, p.tsubaBase);
    px(ctx, 8, 23 + bob, 3, 3, '#100c12');
    px(ctx, 9, 24 + bob, 1, 1, p.tsubaHi);
    // Velvet grip & faceted golden pommel
    for (let i = 0; i < 4; i++) {
      px(ctx, 6 - i, 26 + i + bob, 2, 2, i % 2 === 0 ? p.hiltCrimson : p.hiltDark);
    }
    px(ctx, 2, 29 + bob, 3, 3, p.pommelBase);
    px(ctx, 3, 30 + bob, 1, 1, p.pommelHi);
    ctx.restore();
    return;
  }

  if (weaponId === 'dao_cong_hau_le' || weaponId === 'dai_dao_cong_lam_son') {
    const isHeavy = weaponId === 'dai_dao_cong_lam_son';
    // Curved Vietnamese military dao / broad Lam Son cleaver-dao
    for (let i = 0; i < 20; i++) {
      const curve = i > 11 ? Math.floor((i - 11) * 0.45) : 0;
      const bx = 10 + i;
      const by = 24 - i + curve + bob;
      const thickness = isHeavy ? (i > 11 ? 5 : 4) : i > 13 ? 4 : 3;
      px(ctx, bx - 1, by - 1, thickness + 1, thickness + 1, p.outline);
    }
    for (let i = 0; i < 20; i++) {
      const curve = i > 11 ? Math.floor((i - 11) * 0.45) : 0;
      const bx = 10 + i;
      const by = 24 - i + curve + bob;
      const isGlint = Math.abs(i - shimmerPos) <= 1;
      const edgeCol = isGlint
        ? p.steelGlint
        : level >= 2
          ? p.steelEdgeUpgraded
          : p.steelEdge;
      px(ctx, bx, by, isHeavy ? 3 : 2, isHeavy ? 3 : 2, p.steelSpine);
      px(ctx, bx + (isHeavy ? 2 : 1), by + (isHeavy ? 1 : 1), 1, isHeavy ? 2 : 1, edgeCol);
      if (isHeavy && i > 4 && i < 18) {
        px(ctx, bx + 1, by + 1, 1, 1, p.bloodVeinBright);
      }
    }
    // Broad flaring clip tip
    px(ctx, 29, 6 + bob, isHeavy ? 4 : 3, 3, p.steelEdge);
    px(ctx, 31, 6 + bob, 1, 2, p.steelGlint);
    // Bronze disc guard + wrapped hilt + red tassel
    px(ctx, 7, 21 + bob, 6, 6, p.outline);
    px(ctx, 8, 22 + bob, 4, 4, p.tsubaBase);
    px(ctx, 9, 22 + bob, 2, 2, p.tsubaHi);
    for (let i = 0; i < 5; i++) {
      px(ctx, 7 - i, 25 + i + bob, 2, 2, i % 2 === 0 ? p.hiltCrimson : p.hiltDark);
    }
    px(ctx, 2, 29 + bob, 3, 3, p.pommelBase);
    px(ctx, 3, 30 + bob, 1, 1, p.pommelHi);
    const sway = Math.round(Math.sin(t * 4.5));
    px(ctx, 5 + sway, 31 + bob, 3, 1, p.tasselHi);
    ctx.restore();
    return;
  }

  if (weaponId === 'thai_dao_uchigatana' || weaponId === 'truong_thai_dao_washing_pole') {
    const isWashingPole = weaponId === 'truong_thai_dao_washing_pole';
    const bladeLen = isWashingPole ? 24 : 20;
    const startX = isWashingPole ? 8 : 10;
    const startY = isWashingPole ? 26 : 24;
    // Sleek, gracefully curved Japanese katana / extra-long nodachi blade
    for (let i = 0; i < bladeLen; i++) {
      const curve = Math.floor((i * i) / (isWashingPole ? 155 : 135));
      const bx = startX + i;
      const by = startY - i + curve + bob;
      px(ctx, bx - 1, by - 1, 3, 3, p.outline);
    }
    for (let i = 0; i < bladeLen; i++) {
      const curve = Math.floor((i * i) / (isWashingPole ? 155 : 135));
      const bx = startX + i;
      const by = startY - i + curve + bob;
      const isGlint = Math.abs(i - shimmerPos) <= 1;
      px(ctx, bx, by, 1, 1, p.steelSpine);
      px(ctx, bx + 1, by + 1, 1, 1, isGlint ? p.steelGlint : p.steelEdge);
      if (i % 3 === 0) {
        // Wavy hamon temper line
        px(ctx, bx, by + 1, 1, 1, p.bloodVeinBright);
      }
    }
    // Round tsuba handguard
    px(ctx, startX - 2, startY - 1 + bob, 5, 5, p.outline);
    px(ctx, startX - 1, startY + bob, 3, 3, p.tsubaBase);
    px(ctx, startX, startY + bob, 1, 2, p.tsubaHi);
    // Long diamond-wrapped tsuka-ito hilt
    const hiltLen = isWashingPole ? 6 : 5;
    for (let i = 1; i <= hiltLen; i++) {
      const hx = startX - i;
      const hy = startY + i + bob;
      px(ctx, hx - 1, hy - 1, 3, 3, p.outline);
      px(ctx, hx, hy, 2, 2, i % 2 === 0 ? p.hiltCrimson : p.hiltDark);
    }
    px(ctx, startX - hiltLen - 1, startY + hiltLen + bob, 2, 2, p.pommelHi);
    ctx.restore();
    return;
  }

  if (weaponId === 'truong_dao_can_dai') {
    // Long-hafted Dai Viet Guandao / Glaive (Trường Đao Cán Dài)
    for (let i = 0; i < 18; i++) {
      const sx = 4 + i;
      const sy = 30 - i + bob;
      px(ctx, sx - 1, sy - 1, 3, 3, p.outline);
      px(ctx, sx, sy, 2, 2, i % 4 === 0 ? p.tsubaHi : p.tsubaBase);
    }
    // Red silk tassel knot below blade socket
    const sway = Math.round(Math.sin(t * 4.8));
    px(ctx, 18, 15 + bob, 3, 3, p.tasselBase);
    px(ctx, 19 + sway, 18 + bob, 3, 2, p.tasselHi);
    px(ctx, 20 + sway, 20 + bob, 2, 2, p.tasselDark);
    // Sweeping wide curved guandao blade with dorsal spike
    for (let i = 0; i < 11; i++) {
      const bx = 20 + i;
      const by = 13 - i + Math.floor(i * 0.25) + bob;
      px(ctx, bx - 1, by - 1, 5, 5, p.outline);
    }
    for (let i = 0; i < 11; i++) {
      const bx = 20 + i;
      const by = 13 - i + Math.floor(i * 0.25) + bob;
      const isGlint = Math.abs(i - (shimmerPos % 11)) <= 1;
      px(ctx, bx, by, 3, 3, p.steelSpine);
      px(ctx, bx + 2, by + 1, 1, 2, isGlint ? p.steelGlint : p.steelEdge);
      if (i > 1 && i < 9) px(ctx, bx + 1, by + 1, 1, 1, p.bloodVeinBright);
    }
    px(ctx, 24, 5 + bob, 2, 2, p.tsubaHi);
    px(ctx, 30, 4 + bob, 2, 2, p.steelGlint);
    ctx.restore();
    return;
  }

  if (weaponId === 'dai_phu_son_cuoc') {
    // Heavy mountain-raider bearded battleaxe (Đại Phủ Sơn Cước)
    for (let i = 0; i < 23; i++) {
      const sx = 4 + i;
      const sy = 30 - i + bob;
      px(ctx, sx - 1, sy - 1, 3, 3, p.outline);
      px(ctx, sx, sy, 2, 2, i % 5 === 0 ? p.tsubaHi : p.tsubaBase);
    }
    // Massive bearded crescent axe blade on the upper-right
    px(ctx, 17, 4 + bob, 14, 15, p.outline);
    px(ctx, 18, 5 + bob, 12, 13, p.steelSpine);
    px(ctx, 27, 5 + bob, 3, 13, level >= 2 ? p.steelEdgeUpgraded : p.steelEdge);
    px(ctx, 29, 6 + bob, 1, 10, p.steelGlint);
    px(ctx, 21, 8 + bob, 5, 6, p.bloodVeinBright);
    // Socket iron collar & spike finial
    px(ctx, 19, 10 + bob, 4, 4, p.tsubaHi);
    px(ctx, 26, 3 + bob, 3, 3, p.steelEdge);
    px(ctx, 3, 29 + bob, 3, 3, p.pommelBase);
    ctx.restore();
    return;
  }

  if (weaponId === 'truong_thuong_bach_dang' || weaponId === 'truong_thuong_thiet_hoa') {
    const isXichLong = weaponId === 'truong_thuong_thiet_hoa';
    // Extra-long imperial war spear (Bạch Đằng / Xích Long Thiết Hỏa) with crimson horsehair tassel under collar
    for (let i = 0; i < 21; i++) {
      const sx = 3 + i;
      const sy = 31 - i + bob;
      px(ctx, sx - 1, sy - 1, 3, 3, p.outline);
      const isRing = isXichLong ? i % 4 === 0 || i >= 18 : i % 5 === 0;
      px(ctx, sx, sy, 2, 2, isRing ? p.tsubaHi : p.tsubaBase);
      if (isXichLong && i % 6 === 2) {
        px(ctx, sx, sy, 1, 1, p.bloodVeinBright);
      }
    }
    if (isXichLong) {
      // Glowing dragon collar rings right beneath the blazing Xích Long spearhead
      px(ctx, 20, 11 + bob, 4, 4, p.outline);
      px(ctx, 21, 12 + bob, 2, 2, p.tsubaHi);
      px(ctx, 22, 11 + bob, 2, 2, p.steelEdge);
    }
    // Crimson / crimson-flame horsehair tassel flaring directly under spearhead collar
    const sway = Math.round(Math.sin(t * 5.0));
    px(ctx, 20, 13 + bob, 4, 3, p.tasselBase);
    px(ctx, 21 + sway, 16 + bob, 4, 2, isXichLong ? p.steelEdge : p.tasselHi);
    px(ctx, 22 + sway, 18 + bob, 3, 2, isXichLong ? p.bloodVeinBright : p.tasselDark);
    if (isXichLong) {
      px(ctx, 19, 14 + bob, 2, 2, p.tasselHi);
    }
    // Gleaming spearhead (blazing ember-veined broad Xích Long head vs. leaf-shaped river-iron Bạch Đằng head)
    for (let i = 0; i < 9; i++) {
      const bx = 23 + i;
      const by = 11 - i + bob;
      const w = isXichLong ? (i < 5 ? 5 : i < 7 ? 3 : 2) : i < 4 ? 4 : i < 7 ? 3 : 2;
      px(ctx, bx - 1, by - 1, w + 1, w + 1, p.outline);
      px(ctx, bx, by, w - 1, w - 1, i > 5 ? p.steelGlint : p.steelEdge);
      if (isXichLong) {
        if (i < 7) {
          px(ctx, bx + 1, by + 1, Math.max(1, w - 3), Math.max(1, w - 3), p.bloodVeinBright);
        }
        if (i === 1 || i === 3) {
          px(ctx, bx - 1, by + 1, 1, 1, p.tsubaHi);
          px(ctx, bx + 1, by - 1, 1, 1, p.steelEdge);
        }
      } else if (i < 6) {
        px(ctx, bx, by + 1, 1, 1, p.bloodVeinBright);
      }
    }
    // Clean butt-cap at bottom-left
    px(ctx, 2, 30 + bob, 3, 3, p.pommelHi);
    if (isXichLong) {
      px(ctx, 3, 31 + bob, 1, 1, p.tsubaHi);
    }
    ctx.restore();
    return;
  }

  if (weaponId === 'song_chuy_dong_co') {
    // Crossed twin Dong Son ancient bronze flanged war maces (Song Chùy Đồng Cổ)
    const drawMace = (dir: 1 | -1) => {
      for (let i = 0; i < 18; i++) {
        const sx = dir === 1 ? 6 + i : 28 - i;
        const sy = 28 - i + bob;
        px(ctx, sx - 1, sy - 1, 3, 3, p.outline);
        px(ctx, sx, sy, 2, 2, i < 6 ? p.hiltCrimson : p.tsubaBase);
      }
      const hx = dir === 1 ? 24 : 7;
      const hy = 7 + bob;
      // Flanged spiked bronze mace head with jade patina accent
      px(ctx, hx - 2, hy - 2, 8, 8, p.outline);
      px(ctx, hx - 1, hy - 1, 6, 6, p.steelEdge);
      px(ctx, hx, hy, 4, 4, p.tsubaHi);
      px(ctx, hx + 1, hy + 1, 2, 2, p.bloodVeinBright);
      // Outer bronze spikes
      px(ctx, hx + 1, hy - 3, 2, 2, p.steelGlint);
      px(ctx, hx + 1, hy + 5, 2, 2, p.steelGlint);
      px(ctx, hx - 3, hy + 1, 2, 2, p.steelGlint);
      px(ctx, hx + 5, hy + 1, 2, 2, p.steelGlint);
    };
    drawMace(-1);
    drawMace(1);
    ctx.restore();
    return;
  }

  if (weaponId === 'thien_thanh_phap_kiem') {
    // Gleaming azure-jade spiritual straight sword (Thiên Thanh Pháp Kiếm)
    for (let i = 0; i < 20; i++) {
      const bx = 11 + i;
      const by = 23 - i + bob;
      px(ctx, bx - 1, by - 1, 4, 4, p.outline);
      px(ctx, bx, by, 2, 2, i > 15 ? p.steelGlint : p.steelEdge);
      if (i % 2 === 0 && i < 16) {
        px(ctx, bx, by + 1, 1, 1, p.bloodVeinBright);
      }
    }
    // Silver-gold lotus crossguard
    px(ctx, 8, 20 + bob, 8, 8, p.outline);
    px(ctx, 9, 21 + bob, 6, 2, p.tsubaHi);
    px(ctx, 11, 23 + bob, 4, 2, p.tsubaBase);
    px(ctx, 10, 22 + bob, 2, 2, p.steelGlint);
    // Wrapped azure grip + jade pommel + flowing silk tassel
    for (let h = 0; h < 6; h++) {
      px(ctx, 5 + h, 28 - h + bob, 2, 2, h % 2 === 0 ? p.hiltCrimson : p.hiltDark);
    }
    px(ctx, 3, 28 + bob, 3, 3, p.pommelHi);
    const sway = Math.round(Math.sin(t * 4.8));
    px(ctx, 2, 30 + bob, 2, 2, p.tasselBase);
    px(ctx, 1 + sway, 32 + bob, 3, 2, p.tasselHi);
    ctx.restore();
    return;
  }

  // Pass 1: Dark silhouette outline for curved diagonal saber blade (Huyết Linh Đao & serrated Huyết Nha Đao)
  const isFangBlade = weaponId === 'huyet_nha_dao';
  for (let i = 0; i < 20; i++) {
    const bx = 10 + i;
    const by = 23 - i + (i > 12 ? 1 : 0) + bob;
    px(ctx, bx - 1, by - 1, 4, 4, p.outline);
    if (isFangBlade && i >= 4 && i <= 16 && i % 4 === 0) {
      // Serrated crimson blood-fang spine teeth
      px(ctx, bx - 2, by - 3, 3, 3, p.outline);
      px(ctx, bx - 1, by - 2, 2, 2, p.bloodVeinBright);
    }
  }
  // Pass 2: Steel spine, gleaming edge bevel, and pulsing crimson blood-vein core
  for (let i = 0; i < 20; i++) {
    const bx = 10 + i;
    const by = 23 - i + (i > 12 ? 1 : 0) + bob;
    const isGlint = Math.abs(i - shimmerPos) <= 1;
    px(ctx, bx, by, 2, 2, p.steelSpine);
    px(
      ctx,
      bx + 1,
      by + 1,
      1,
      1,
      isGlint ? p.steelGlint : level >= 2 ? p.steelEdgeUpgraded : p.steelEdge,
    );
    if (isGlint) {
      px(ctx, bx, by, 1, 1, '#fff5e0');
    }
    const veinBright = Math.sin(t * 5.2 - i * 0.45) > -0.15;
    if (i > 1 && i < 18) {
      px(
        ctx,
        bx,
        by + 1,
        1,
        1,
        veinBright ? (level >= 2 ? p.bloodVeinUpgraded : p.bloodVeinBright) : p.bloodVeinDark,
      );
    }
  }
  // Sharp curved tip
  px(ctx, 29, 4 + bob, 2, 2, p.steelEdge);
  px(ctx, 30, 4 + bob, 1, 1, p.steelGlint);

  // Antique bronze handguard (tsuba)
  px(ctx, 7, 21 + bob, 6, 6, p.outline);
  px(ctx, 8, 22 + bob, 4, 4, p.tsubaBase);
  px(ctx, 9, 22 + bob, 2, 2, p.tsubaHi);
  px(ctx, 8, 25 + bob, 2, 1, p.tsubaDark);

  // Diamond-wrapped crimson & obsidian hilt
  for (let i = 0; i < 5; i++) {
    const hx = 7 - i;
    const hy = 25 + i + bob;
    px(ctx, hx - 1, hy - 1, 3, 3, p.outline);
    px(ctx, hx, hy, 2, 2, i % 2 === 0 ? p.hiltCrimson : p.hiltDark);
  }
  // Bronze pommel
  px(ctx, 2, 29 + bob, 3, 3, p.pommelBase);
  px(ctx, 3, 30 + bob, 1, 1, p.pommelHi);

  // Flowing crimson silk tassel
  const sway = Math.round(Math.sin(t * 4.5));
  px(ctx, 4, 30 + bob, 2, 1, p.tasselBase);
  px(ctx, 5 + sway, 31 + bob, 3, 1, p.tasselHi);
  px(ctx, 7 + sway, 32 + bob, 2, 1, p.tasselDark);

  ctx.restore();
}

/**
 * Single-source-of-truth Inventory Mannequin Renderer for Armor Sets.
 * Uses the exact same EQUIPMENT_VISUALS.armors[armorId] palette & silhouette structure as renderPlayerRig!
 */
export function renderArmorPreviewMannequin(
  ctx: CanvasRenderingContext2D,
  armorId: ArmorId,
  t: number,
  level: number,
  gridSize = 35,
) {
  const spec = getArmorVisualSpec(armorId);
  const p = spec.palette;
  const lvl = Math.max(0, Math.floor(level || 0));

  drawPreviewBackdrop(
    ctx,
    gridSize,
    t,
    lvl >= 1 ? p.glowRgbUpgraded : p.glowRgb,
    lvl >= 1 ? p.trimHi : p.accentHex,
    spec.silhouette === 'heavy_plate' ? 6 : 5,
  );

  if (spec.silhouette === 'light_tunic') {
    if (armorId === 'giap_vay_giao_long') {
      // GIÁP VẢY GIAO LONG: Overlapping iridescent jade-teal dragon scales, sea-mist scarf, antique bronze dragon clasp
      const sway = Math.round(Math.sin(t * 2.8));
      const glint = Math.floor((t * 10) % 18);
      // Billowing rain-teal cloak behind scaled tunic
      px(ctx, 6 + sway, 10, 6, 17, p.scarfDark);
      px(ctx, 5 + sway, 15, 5, 13, p.scarfBase);
      px(ctx, 7 + sway, 12, 3, 11, p.scarfHi);
      px(ctx, 23 + sway, 11, 5, 16, p.scarfDark);
      px(ctx, 24 + sway, 16, 4, 12, p.scarfBase);

      // Scaled shoulder mantles (layered jade-teal scales)
      px(ctx, 7, 8, 21, 5, p.pauldronDark);
      px(ctx, 8, 9, 6, 3, p.pauldronBase);
      px(ctx, 9, 9, 4, 1, p.pauldronHi);
      px(ctx, 10, 10, 2, 1, p.pauldronSpec);
      px(ctx, 21, 9, 6, 3, p.pauldronBase);
      px(ctx, 22, 9, 4, 1, p.pauldronHi);
      px(ctx, 23, 10, 2, 1, p.pauldronSpec);

      // High sea-mist collar & bronze scale clasp
      px(ctx, 14, 6, 7, 4, p.scarfDark);
      px(ctx, 15, 7, 5, 2, p.ribbonHi);
      px(ctx, 16, 9, 3, 2, p.trimHi);

      // Overlapping dragon-scale cuirass torso
      px(ctx, 10, 10, 15, 13, p.bodyDark);
      px(ctx, 11, 11, 13, 11, p.bodyBase);
      for (let row = 0; row < 4; row++) {
        const y = 11 + row * 3;
        const offset = (row % 2) * 2;
        for (let sx = 11 + offset; sx < 22; sx += 4) {
          px(ctx, sx, y, 3, 2, p.bodyMid);
          px(ctx, sx + 1, y, 2, 1, row === 0 || lvl >= 2 ? p.bodySpec : p.bodyHi);
        }
      }
      if (glint < 11) {
        px(ctx, 12 + glint, 11, 1, 11, '#ccfbf1');
      }

      // Scaled dragon-hide forearm bracers
      px(ctx, 7, 13, 3, 8, p.guardDark);
      px(ctx, 8, 14, 2, 6, p.guardBase);
      px(ctx, 8, 15, 1, 4, p.guardHi);
      px(ctx, 25, 13, 3, 8, p.guardDark);
      px(ctx, 25, 14, 2, 6, p.guardBase);
      px(ctx, 26, 15, 1, 4, p.guardHi);

      // Bronze dragon-head waist belt & teal waist sash
      px(ctx, 10, 22, 15, 3, p.bodyDark);
      px(ctx, 11, 23, 13, 2, p.scarfHi);
      px(ctx, 15, 22, 5, 4, p.trimBase);
      px(ctx, 16, 23, 3, 2, p.trimHi);
      px(ctx, 17, 23, 1, 1, p.bodySpec);

      // Split scale-plated lower tassets (nimble water-strider hem)
      px(ctx, 11, 25, 4, 6, p.bodyMid);
      px(ctx, 12, 26, 2, 4, p.bodyHi);
      px(ctx, 12, 29, 2, 1, p.trimHi);
      px(ctx, 20, 25, 4, 6, p.bodyMid);
      px(ctx, 21, 26, 2, 4, p.bodyHi);
      px(ctx, 21, 29, 2, 1, p.trimHi);
      px(ctx, 16, 26, 3, 6, p.scarfBase);
      px(ctx, 17, 27, 1, 4, p.ribbonHi);
      return;
    }

    if (armorId === 'giap_vai_day_hanh_gia') {
      // GIÁP VẢI ĐAY HÀNH GIẢ: Hooded dark-hemp traveler tunic & moss-olive cloth cloak
      const sway = Math.round(Math.sin(t * 2.6));
      // Flowing olive-hemp cloak behind shoulders
      px(ctx, 6 + sway, 10, 6, 19, p.scarfDark);
      px(ctx, 5 + sway, 14, 5, 16, p.scarfBase);
      px(ctx, 7 + sway, 12, 3, 14, p.scarfHi);
      px(ctx, 23 + sway, 10, 6, 18, p.scarfDark);
      px(ctx, 24 + sway, 14, 4, 15, p.scarfBase);
      // Draped traveler hood at top center
      px(ctx, 12, 3, 11, 7, p.helmDark);
      px(ctx, 13, 4, 9, 5, p.helmBase);
      px(ctx, 14, 4, 7, 2, p.helmHi);
      px(ctx, 15, 6, 5, 3, '#0f0c0a'); // deep hood shadow
      // Shoulder shawl
      px(ctx, 8, 9, 19, 4, p.pauldronDark);
      px(ctx, 9, 10, 17, 2, p.pauldronBase);
      px(ctx, 11, 10, 13, 1, p.pauldronHi);
      // Woven hemp tunic torso with cross-wrap
      px(ctx, 11, 12, 13, 12, p.bodyDark);
      px(ctx, 12, 13, 11, 10, p.bodyBase);
      px(ctx, 13, 13, 9, 9, p.bodyMid);
      px(ctx, 14, 13, 2, 9, p.bodyHi);
      px(ctx, 19, 15, 2, 7, p.bodyHi);
      // Cloth sleeves & wraps
      px(ctx, 8, 13, 3, 9, p.guardDark);
      px(ctx, 9, 14, 2, 7, p.guardBase);
      px(ctx, 24, 13, 3, 9, p.guardDark);
      px(ctx, 24, 14, 2, 7, p.guardBase);
      // Braided hemp belt & travel pouch
      px(ctx, 11, 22, 13, 3, p.trimDark);
      px(ctx, 12, 23, 11, 1, p.trimBase);
      px(ctx, 16, 22, 3, 3, p.trimHi);
      // Split travel skirt
      px(ctx, 11, 25, 5, 6, p.bodyBase);
      px(ctx, 12, 26, 3, 4, p.bodyMid);
      px(ctx, 19, 25, 5, 6, p.bodyBase);
      px(ctx, 20, 26, 3, 4, p.bodyMid);
      return;
    }

    if (armorId === 'giap_da_tho_san_nui_tan') {
      // GIÁP DA THỢ SĂN NÚI TẢN: Broad Ba Vì ranger hat, forest scarf & brass-studded leather cuirass
      const sway = Math.round(Math.sin(t * 2.5));
      // Broad ranger hat perched above cuirass
      px(ctx, 8, 6, 19, 2, p.helmDark);
      px(ctx, 9, 6, 17, 1, p.helmHi);
      px(ctx, 13, 3, 9, 3, p.helmBase);
      px(ctx, 14, 3, 7, 1, p.helmSpec);
      px(ctx, 13, 5, 9, 1, p.trimBase);
      // Pine-green forest hunter cloak
      px(ctx, 6 + sway, 10, 5, 17, p.scarfDark);
      px(ctx, 7 + sway, 12, 3, 14, p.scarfBase);
      px(ctx, 24 + sway, 10, 5, 17, p.scarfDark);
      px(ctx, 24 + sway, 12, 3, 14, p.scarfHi);
      // Forest-green scarf collar
      px(ctx, 13, 8, 9, 3, p.scarfBase);
      px(ctx, 14, 9, 7, 2, p.scarfHi);
      // Leather shoulder guards
      px(ctx, 7, 10, 21, 4, p.pauldronDark);
      px(ctx, 8, 11, 6, 2, p.pauldronBase);
      px(ctx, 9, 11, 4, 1, p.pauldronHi);
      px(ctx, 21, 11, 6, 2, p.pauldronBase);
      px(ctx, 22, 11, 4, 1, p.pauldronHi);
      // Studded leather cuirass torso
      px(ctx, 10, 12, 15, 12, p.bodyDark);
      px(ctx, 11, 13, 13, 10, p.bodyBase);
      px(ctx, 12, 14, 11, 8, p.bodyMid);
      // Brass studs across leather chest
      for (let sy = 14; sy <= 20; sy += 3) {
        px(ctx, 13, sy, 1, 1, p.trimHi);
        px(ctx, 17, sy, 1, 1, p.trimHi);
        px(ctx, 21, sy, 1, 1, p.trimHi);
      }
      // Leather vambraces
      px(ctx, 7, 14, 3, 8, p.guardDark);
      px(ctx, 8, 15, 2, 6, p.guardBase);
      px(ctx, 25, 14, 3, 8, p.guardDark);
      px(ctx, 25, 15, 2, 6, p.guardBase);
      // Heavy leather hunter belt & bronze buckle
      px(ctx, 10, 22, 15, 3, p.bodyDark);
      px(ctx, 11, 23, 13, 1, p.bodyHi);
      px(ctx, 15, 22, 5, 3, p.trimBase);
      px(ctx, 16, 23, 3, 1, p.trimHi);
      // Leather tassets
      px(ctx, 11, 25, 5, 6, p.bodyBase);
      px(ctx, 12, 26, 3, 4, p.bodyHi);
      px(ctx, 19, 25, 5, 6, p.bodyBase);
      px(ctx, 20, 26, 3, 4, p.bodyHi);
      return;
    }

    // CHIẾN BÀO RÁCH LAM SƠN: Tattered deep-indigo/slate cloth tunic, frayed crimson scarf/cape, light leather bracers
    const sway = Math.round(Math.sin(t * 2.8));

    // Frayed billowing crimson scarf/cloak behind torso
    px(ctx, 6 + sway, 10, 6, 17, p.scarfDark);
    px(ctx, 5 + sway, 15, 5, 13, p.scarfBase);
    px(ctx, 7 + sway, 12, 3, 12, p.scarfHi);
    px(ctx, 23 + sway, 11, 5, 16, p.scarfDark);
    px(ctx, 24 + sway, 16, 4, 12, p.scarfBase);

    // Light slate cloth shoulder wrap (NO bulky pauldrons)
    px(ctx, 8, 8, 19, 4, p.bodyDark);
    px(ctx, 9, 9, 5, 2, lvl >= 1 ? p.trimBase : p.pauldronBase);
    px(ctx, 10, 9, 3, 1, lvl >= 1 ? p.trimHi : p.pauldronHi);
    px(ctx, 21, 9, 5, 2, lvl >= 1 ? p.trimBase : p.pauldronBase);
    px(ctx, 22, 9, 3, 1, lvl >= 1 ? p.trimHi : p.pauldronHi);

    // Frayed crimson neck scarf collar
    px(ctx, 14, 6, 7, 4, p.scarfDark);
    px(ctx, 15, 7, 5, 2, p.scarfHi);
    px(ctx, 16, 9, 2, 4, p.scarfBase);

    // Deep-indigo / slate cloth tunic torso
    px(ctx, 11, 10, 13, 13, p.bodyDark);
    px(ctx, 12, 11, 11, 11, p.bodyBase);
    px(ctx, 13, 11, 9, 10, p.bodyMid);
    // Diagonal cloth fold & slate highlights
    px(ctx, 13, 12, 3, 8, p.bodyHi);
    px(ctx, 18, 13, 3, 7, p.bodyBase);
    px(ctx, 14, 12, 1, 5, lvl >= 2 ? p.trimHi : p.bodySpec);

    // Light leather bracers along the outer arms
    px(ctx, 8, 13, 3, 8, p.guardDark);
    px(ctx, 9, 14, 2, 6, p.guardBase);
    px(ctx, 9, 15, 1, 3, p.guardHi);
    px(ctx, 24, 13, 3, 8, p.guardDark);
    px(ctx, 24, 14, 2, 6, p.guardBase);
    px(ctx, 25, 15, 1, 3, p.guardHi);

    // Crimson waist sash & antique bronze buckle
    px(ctx, 10, 22, 15, 3, p.bodyDark);
    px(ctx, 11, 23, 13, 2, p.scarfBase);
    px(ctx, 16, 22, 3, 4, p.trimBase);
    px(ctx, 17, 23, 1, 2, p.trimHi);

    // Tattered notched lower indigo tunic hem + frayed crimson tail
    px(ctx, 11, 25, 4, 6, p.bodyBase);
    px(ctx, 12, 26, 2, 4, p.bodyHi);
    px(ctx, 11, 30, 2, 2, p.bodyDark); // tattered notch
    px(ctx, 20, 25, 4, 6, p.bodyBase);
    px(ctx, 21, 26, 2, 4, p.bodyHi);
    px(ctx, 22, 30, 2, 2, p.bodyDark); // tattered notch
    px(ctx, 16, 26, 3, 6, p.scarfBase);
    return;
  }

  // GIÁP SẮT TRẤN NAM / GIÁP SẮT TUẦN ĐINH HẬU LÊ / TRỌNG GIÁP HỘ VỆ ĐỀN TẢN
  const glint = Math.floor((t * 12) % 20);
  const sway = Math.round(Math.sin(t * 2.2));
  const isTuanDinh = armorId === 'giap_sat_tuan_dinh_hau_le';
  const isHoVeDenTan = armorId === 'trong_giap_ho_ve_den_tan';

  // Heavy war cape behind plate armor
  px(ctx, 5 + sway, 10, 6, 18, p.scarfDark);
  px(ctx, 24 + sway, 10, 6, 18, p.scarfDark);
  px(ctx, 6 + sway, 14, 4, 13, p.scarfBase);
  px(ctx, 25 + sway, 14, 4, 13, p.scarfBase);

  // Broad layered pauldrons (extra-wide engraved guardian pauldrons for Trọng Giáp Hộ Vệ Đền Tản)
  px(ctx, isHoVeDenTan ? 3 : 4, 7, isHoVeDenTan ? 29 : 27, 7, p.pauldronDark);
  px(ctx, isHoVeDenTan ? 4 : 5, 8, isHoVeDenTan ? 10 : 9, 5, p.pauldronBase);
  px(ctx, 6, 8, 7, 2, p.pauldronHi);
  px(ctx, 7, 8, 5, 1, p.pauldronSpec);
  px(ctx, 7, 11, 2, 1, p.trimHi);
  px(ctx, 21, 8, isHoVeDenTan ? 10 : 9, 5, p.pauldronBase);
  px(ctx, 22, 8, 7, 2, p.pauldronHi);
  px(ctx, 23, 8, 5, 1, p.pauldronSpec);
  px(ctx, 26, 11, 2, 1, p.trimHi);

  if (isTuanDinh) {
    // 16th-century Đại Việt Conical Iron War Helm (Mũ Sắt Đỉnh Nhọn Hậu Lê)
    px(ctx, 11, 5, 13, 3, p.pauldronDark);
    px(ctx, 12, 4, 11, 3, p.pauldronBase);
    px(ctx, 14, 3, 7, 2, p.pauldronHi);
    px(ctx, 16, 2, 3, 2, p.pauldronSpec);
    px(ctx, 17, 1, 1, 2, p.trimHi);
    px(ctx, 13, 7, 9, 2, p.bodyDark);
    px(ctx, 15, 7, 5, 1, p.scarfHi);
  } else if (isHoVeDenTan) {
    // Horned Bronze-and-Iron Temple Guardian Helm (Mũ Đồng Đúc Sừng Thần Núi Tản)
    px(ctx, 8, 2, 3, 4, p.trimDark);
    px(ctx, 9, 1, 2, 4, p.trimHi);
    px(ctx, 24, 2, 3, 4, p.trimDark);
    px(ctx, 24, 1, 2, 4, p.trimHi);
    px(ctx, 12, 3, 11, 6, p.bodyDark);
    px(ctx, 13, 4, 9, 4, p.pauldronBase);
    px(ctx, 14, 4, 7, 2, p.pauldronSpec);
    px(ctx, 16, 2, 3, 4, p.trimHi);
    px(ctx, 14, 7, 7, 1, '#5eead4');
  } else {
    // High armored iron gorget collar
    px(ctx, 13, 5, 9, 5, p.bodyDark);
    px(ctx, 14, 6, 7, 3, p.pauldronBase);
    px(ctx, 15, 6, 5, 1, p.pauldronSpec);
  }

  // Heavy lamellar / guardian breastplate
  px(ctx, 10, 10, 15, 15, p.bodyDark);
  px(ctx, 11, 11, 13, 13, p.bodyBase);
  for (let row = 0; row < 4; row++) {
    const y = 12 + row * 3;
    px(ctx, 11, y, 13, 2, row % 2 === 0 ? p.bodyMid : p.bodyBase);
    px(ctx, 12, y, 11, 1, lvl >= 2 ? p.pauldronSpec : p.bodyHi);
    if (isTuanDinh) {
      // Lamellar lacing rivets
      px(ctx, 13, y + 1, 1, 1, p.trimBase);
      px(ctx, 17, y + 1, 1, 1, p.trimBase);
      px(ctx, 21, y + 1, 1, 1, p.trimBase);
    }
  }

  // Embossed chest crest (Bronze Mountain Emblem for Hộ Vệ Đền Tản / Dragon-Sun for Trấn Nam)
  px(ctx, 15, 13, 5, 5, p.trimDark);
  px(ctx, 16, 14, 3, 3, p.trimBase);
  px(ctx, 17, 15, 1, 1, isHoVeDenTan ? '#5eead4' : p.trimHi);

  // Steel gleam sweep across iron plate
  if (glint < 12) {
    px(ctx, 12 + glint, 11, 1, 12, '#e6f2ff');
  }

  // Heavy war belt
  px(ctx, 9, 23, 17, 4, p.bodyDark);
  px(ctx, 10, 24, 15, 2, p.scarfHi);
  px(ctx, 15, 23, 5, 4, p.trimBase);
  px(ctx, 16, 24, 3, 2, p.trimHi);

  // Tassets & heavy greaves
  px(ctx, 10, 27, 6, 6, p.guardDark);
  px(ctx, 11, 27, 4, 5, p.guardBase);
  px(ctx, 12, 27, 2, 2, p.guardSpec);
  px(ctx, 12, 30, 3, 1, p.trimBase);
  px(ctx, 19, 27, 6, 6, p.guardDark);
  px(ctx, 20, 27, 4, 5, p.guardBase);
  px(ctx, 21, 27, 2, 2, p.guardSpec);
  px(ctx, 20, 30, 3, 1, p.trimBase);
  px(ctx, 16, 27, 3, 5, p.scarfBase);
}

export function renderRangedSprite(
  ctx: CanvasRenderingContext2D,
  rangedId: RangedWeaponId,
  t: number,
  gridSize = 35,
) {
  const spec = getRangedVisualSpec(rangedId);
  const p = spec.palette;
  drawPreviewBackdrop(ctx, gridSize, t, p.glowRgb, p.brassHi, 7);
  const bob = Math.round(Math.sin(t * 2.6) * 0.7);
  const spark = Math.sin(t * 9.5) > 0.1;

  if (rangedId === 'cung_sung_trau' || rangedId === 'truong_cung_san_yeu') {
    const isLongbow = rangedId === 'truong_cung_san_yeu';
    // Curved bow limbs spanning vertically with recurve horns / iron tips
    const limbPoints: Array<[number, number]> = isLongbow
      ? [
          [9, 4], [12, 5], [15, 7], [17, 10], [19, 13],
          [20, 17],
          [19, 21], [17, 24], [15, 27], [12, 29], [9, 30],
        ]
      : [
          [11, 5], [10, 7], [13, 9], [16, 12], [18, 15],
          [19, 17],
          [18, 19], [16, 22], [13, 25], [10, 27], [11, 29],
        ];
    // Bowstring taut behind limbs
    const strX = isLongbow ? 9 : 11;
    for (let y = 5; y <= 29; y++) {
      px(ctx, strX, y + bob, 1, 1, p.emberBase);
    }
    // Bow limbs outline & laminated horn/wood body
    for (let i = 0; i < limbPoints.length; i++) {
      const [lx, ly] = limbPoints[i];
      px(ctx, lx - 1, ly - 1 + bob, 4, 4, p.outline);
    }
    for (let i = 0; i < limbPoints.length; i++) {
      const [lx, ly] = limbPoints[i];
      const isGrip = i === 5;
      const isTip = i === 0 || i === limbPoints.length - 1;
      px(
        ctx,
        lx,
        ly + bob,
        2,
        2,
        isGrip ? p.brassBase : isTip ? p.ironHi : i % 2 === 0 ? p.woodHi : p.woodBase,
      );
    }
    // Nocked arrow resting across bow grip with gleaming steel broadhead & fletching
    px(ctx, 7, 16 + bob, 23, 3, p.outline);
    px(ctx, 8, 17 + bob, 18, 1, p.woodHi);
    px(ctx, 6, 15 + bob, 4, 1, p.emberHot);
    px(ctx, 6, 19 + bob, 4, 1, p.emberHot);
    // Steel broadhead arrowhead
    px(ctx, 25, 15 + bob, 4, 5, p.ironBase);
    px(ctx, 27, 16 + bob, 4, 3, p.ironHi);
    px(ctx, 30, 17 + bob, 2, 1, '#ffffff');
    return;
  }

  if (rangedId === 'sung_hoa_mai_nong_dai' || rangedId === 'sung_hai_nong_tay_duong') {
    const isTwin = rangedId === 'sung_hai_nong_tay_duong';
    // Heavy long-stocked shoulder arquebus / twin-barrel Western musket spanning full diagonal/horizontal frame
    // Heavy flared hardwood buttstock
    px(ctx, 2, 20 + bob, 10, 9, p.outline);
    px(ctx, 3, 21 + bob, 8, 7, p.woodBase);
    px(ctx, 4, 21 + bob, 6, 3, p.woodHi);
    px(ctx, 3, 26 + bob, 2, 2, p.brassBase);
    // Brass lock plate & matchlock serpentine
    px(ctx, 9, 17 + bob, 8, 7, p.outline);
    px(ctx, 10, 18 + bob, 6, 5, p.brassDark);
    px(ctx, 11, 19 + bob, 4, 3, p.brassBase);
    px(ctx, 11, 13 + bob, 3, 5, p.ironBase);
    px(ctx, 14, 13 + bob, 2, 2, spark ? p.emberHot : p.emberBase);
    if (spark) px(ctx, 15, 11 + bob, 1, 1, '#fff3b0');
    // Trigger guard
    px(ctx, 10, 24 + bob, 5, 3, p.brassBase);
    px(ctx, 11, 24 + bob, 3, 2, '#0d090a');
    // Extended heavy barrel(s)
    if (isTwin) {
      // Twin stacked heavy barrels with gilded rib
      px(ctx, 13, 12 + bob, 20, 9, p.outline);
      px(ctx, 14, 13 + bob, 18, 3, p.ironBase);
      px(ctx, 14, 13 + bob, 18, 1, p.ironHi);
      px(ctx, 14, 17 + bob, 18, 3, p.ironBase);
      px(ctx, 14, 17 + bob, 18, 1, p.ironHi);
      px(ctx, 14, 16 + bob, 17, 1, p.brassHi);
      px(ctx, 20, 12 + bob, 2, 9, p.brassBase);
      px(ctx, 27, 12 + bob, 2, 9, p.brassBase);
      px(ctx, 31, 11 + bob, 2, 10, p.brassHi);
    } else {
      // Extra-long personal cannon arquebus barrel with 3 antique brass bands
      px(ctx, 12, 14 + bob, 21, 6, p.outline);
      px(ctx, 13, 15 + bob, 19, 4, p.ironBase);
      px(ctx, 13, 15 + bob, 19, 1, p.ironHi);
      px(ctx, 18, 14 + bob, 2, 6, p.brassBase);
      px(ctx, 24, 14 + bob, 2, 6, p.brassBase);
      px(ctx, 30, 13 + bob, 3, 8, p.brassDark);
      px(ctx, 31, 14 + bob, 2, 6, p.brassHi);
      px(ctx, 15, 19 + bob, 13, 2, p.woodBase);
    }
    return;
  }

  // Starter Súng Hỏa Mai (Light Flintlock Pistol)
  // Rosewood pistol grip & curved stock
  px(ctx, 4, 21 + bob, 9, 10, p.outline);
  px(ctx, 5, 22 + bob, 6, 8, p.woodBase);
  px(ctx, 6, 22 + bob, 4, 6, p.woodHi);
  px(ctx, 5, 28 + bob, 5, 2, p.brassBase);
  px(ctx, 6, 28 + bob, 2, 1, p.brassHi);

  // Lock mechanism & bronze side plate
  px(ctx, 10, 16 + bob, 9, 8, p.outline);
  px(ctx, 11, 17 + bob, 7, 6, p.brassDark);
  px(ctx, 12, 18 + bob, 5, 4, p.brassBase);
  px(ctx, 13, 18 + bob, 3, 1, p.brassHi);

  // Matchlock serpentine hammer & glowing fuse ember
  px(ctx, 12, 11 + bob, 3, 6, p.ironBase);
  px(ctx, 13, 11 + bob, 1, 4, p.ironHi);
  px(ctx, 15, 12 + bob, 2, 2, spark ? p.emberHot : p.emberBase);
  if (spark) {
    px(ctx, 16, 10 + bob, 1, 1, '#fff0a6');
    px(ctx, 18, 11 + bob, 1, 1, '#ffb84d');
  }

  // Trigger guard
  px(ctx, 12, 24 + bob, 5, 3, p.brassDark);
  px(ctx, 13, 24 + bob, 3, 2, '#0d090a');
  px(ctx, 14, 24 + bob, 1, 2, p.brassBase);

  // Octagon barrel with antique brass bands
  px(ctx, 13, 13 + bob, 19, 6, p.outline);
  px(ctx, 14, 14 + bob, 17, 4, p.ironBase);
  px(ctx, 14, 14 + bob, 17, 1, p.ironHi);
  px(ctx, 19, 13 + bob, 2, 6, p.brassBase);
  px(ctx, 26, 13 + bob, 2, 6, p.brassBase);
  px(ctx, 30, 12 + bob, 2, 7, p.brassDark);
  px(ctx, 31, 13 + bob, 1, 5, p.brassHi);
  px(ctx, 17, 18 + bob, 11, 2, p.woodBase);
}

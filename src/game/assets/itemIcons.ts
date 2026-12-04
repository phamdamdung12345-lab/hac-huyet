import { ConsumableId, HerbId } from '../types';
import { bakeIndexedSprite, drawBakedSprite } from './spriteEngine';

export type DetailedItemIconId = HerbId | ConsumableId;

interface IndexedSpriteDef {
  rows: string[];
  palette: Record<string, string>;
}

const OUTLINE = '#0c080a';

const HERB_ICON_DEFS: Record<HerbId, IndexedSpriteDef> = {
  // Hoa Bỉ Ngạn — Crimson curled spider-lily petals, golden stamen, dark stem
  bi_ngan: {
    palette: {
      k: OUTLINE,
      d: '#5c0913',
      r: '#ad1224',
      R: '#e82c42',
      p: '#ff7a8a',
      g: '#d49a24',
      G: '#ffe066',
      w: '#fff7cc',
      s: '#162b1f',
      S: '#2f5940',
    },
    rows: [
      '....k........k....',
      '...kwk..kk..kwk...',
      '...kGk.kwGk.kGk...',
      '....kGk.kg.kGk....',
      '.kk..kGkgGkGk..kk.',
      'kpRk.kRrggrRk.kRpk',
      'kRRrkRrrGrrRrkRRRk',
      '.kdRRrRrrrRrRRrdk.',
      '..kkdRRRRRRRRdkk..',
      '.kprrRRRRRRRRrrpk.',
      'kpRd.kkdRRdkk.dRpk',
      '.kk...ksSsk...kk..',
      '......ksSk........',
      '...kk.ksSk.kk.....',
      '..kSskksSkkSsk....',
      '...kkkksSkkkk.....',
      '......ksSk........',
      '.......kk.........',
    ],
  },

  // Bùn Lành — Glazed dark-clay spirit jar brimming with soothing jade-mud
  bun_lanh: {
    palette: {
      k: OUTLINE,
      c: '#261c17',
      C: '#4a372d',
      b: '#705445',
      B: '#9c7964',
      m: '#16423f',
      M: '#26706a',
      j: '#49b8a9',
      J: '#a3fff0',
      w: '#e0fffb',
    },
    rows: [
      '..................',
      '......kk..........',
      '.....kwJk..kk.....',
      '......kk..kJjk....',
      '....kkkkkkkkkk....',
      '...kBbmjJJjmbBk...',
      '..kBbmMjjJjMmBBk..',
      '..kCCmmmmmmmmCCk..',
      '...kkCbbbbbbCkk...',
      '..kCCbBBbbbbCCck..',
      '.kCCbBbbbbbbbCCck.',
      '.kCCbbbbmJJmbbCCk.',
      '.kCCbbbmmjjmmbCCk.',
      '.kCCcbbbbbbbbCCCk.',
      '..kCCcbbbbbbCCCk..',
      '...kCCCCCCCCCCk...',
      '....kcccccccck....',
      '.....kkkkkkkk.....',
    ],
  },

  // Tro Tàn — Charred bronze censer dish holding smoldering silver-orange ash & ember
  tro_tan: {
    palette: {
      k: OUTLINE,
      b: '#382312',
      B: '#734b24',
      g: '#ad783b',
      G: '#e0aa5e',
      a: '#4a4540',
      A: '#7a736c',
      s: '#b3aba1',
      e: '#c94014',
      E: '#ff8426',
      y: '#ffe066',
    },
    rows: [
      '.......kk.........',
      '......ksskk.......',
      '.......kAak.kk....',
      '......ksk..kyEk...',
      '.....kkAak..kk....',
      '....kAsssak.......',
      '...kAsEyEAsk......',
      '..kAAeeEeeAAk.....',
      '.kkGGGGGGGGGGkk...',
      'kGgBbbbbbbbbBgGk..',
      '.kkBBBBBBBBBBkk...',
      '..kBGgBBBBbBBk....',
      '..kbBBbbbbbbbk....',
      '...kbbbbbbbbk.....',
      '....kkBkkBkk......',
      '...kBBk..kBBk.....',
      '...kkk....kkk.....',
      '..................',
    ],
  },

  // Mật Đắng — Stoppered jade-emerald gall vial with bitter gold glint
  mat_dang: {
    palette: {
      k: OUTLINE,
      w: '#5c3b1b',
      W: '#9e6b37',
      d: '#0c3626',
      e: '#186b4c',
      E: '#2eb880',
      h: '#7df2be',
      g: '#d49a1e',
      G: '#fef08a',
      s: '#d9fff0',
    },
    rows: [
      '......kkkkkk......',
      '......kWWWWk......',
      '......kwwwwk......',
      '.....kkdeedkk.....',
      '.....kdhEeedk.....',
      '......kddddk......',
      '.....kdsEeedk.....',
      '....kdsEEEEEek....',
      '...kdhsEEgGEEek...',
      '..kdhsEEgGEEEEEk..',
      '..kdhEEEEEEEEEek..',
      '..kdhEEEEhEEEEek..',
      '..kdEEEEEgEEEEdk..',
      '...kdEEEEEEEEdk...',
      '...kddEEEEEEddk...',
      '....kddddddddk....',
      '.....kkkkkkkk.....',
      '..................',
    ],
  },

  // Hoa U Lan — Mysterious dark-violet orchid blossom with pale lavender core
  hoa_u_lan: {
    palette: {
      k: OUTLINE,
      v: '#2a1142',
      V: '#59258a',
      l: '#8f50c7',
      L: '#c99af5',
      c: '#eadbff',
      w: '#ffffff',
      s: '#162936',
      S: '#2c516b',
    },
    rows: [
      '......kkkkkk......',
      '.....kLllllLk.....',
      '....kLlVVVVlLk....',
      '.kkkkLVvvVVVLkkkk.',
      'kLllLVvvccvvVLllLk',
      'kLlVVvcwccwcvVVlLk',
      '.kvVVVcwcwccVVVvk.',
      '..kkVVvcwcwcVVkk..',
      '...kVVlccccclVVk..',
      '..kLVVllLLllVVVLk.',
      '..kllVVvkksVVVllk.',
      '...kkvvkkSskvvkk..',
      '....kkk.ksSkkkk...',
      '...kSSskksSkSSsk..',
      '..kSsSSkksSkSSsSk.',
      '...kkkk.ksSkkkkk..',
      '........ksSk......',
      '.........kk.......',
    ],
  },

  // Thủy Liên Đen — Black-indigo lotus flower cradling a glowing cyan droplet
  thuy_lien_den: {
    palette: {
      k: OUTLINE,
      p: '#0d2b2a',
      P: '#1b5752',
      i: '#111629',
      I: '#1f2b4d',
      b: '#344b80',
      c: '#0e9488',
      C: '#47ebd8',
      w: '#e0fffb',
    },
    rows: [
      '..................',
      '.......kkkk.......',
      '......kbIIbk......',
      '...kk.kIccIk.kk...',
      '..kbIkIcCCcIkIbk..',
      '..kIIkIcwcCkIIbk..',
      '.kbIIkIcCCcIkIIbk.',
      '.kIIIbIccccIbIIIk.',
      'kkbIIIbiiiiIbIIIbk',
      'kIIbIIIIiiIIIIbIIk',
      'kIIIbIIIIIIIIbIIIk',
      '.kIIIIbIIIIbIIIIk.',
      '..kIIIIIIIIIIIIk..',
      '.kkPPPPPPPPPPPPkk.',
      'kPPppppppppppppPPk',
      '.kkkkkkkkkkkkkkkk.',
      '..................',
      '..................',
    ],
  },

  // Rễ Đa Ngàn Năm — Knotted ancient brown banyan root intertwined with glowing jade veins
  re_da_ngan_nam: {
    palette: {
      k: OUTLINE,
      b: '#331c0b',
      B: '#663916',
      t: '#9c5c28',
      T: '#cc8341',
      j: '#156e39',
      J: '#2dd46f',
      g: '#9ef7be',
    },
    rows: [
      '......kk..kk......',
      '.....kJgkkgJk.....',
      '....kjjkBBkjjk....',
      '....kkbBTtBBkk....',
      '.....kbBTtJBk.....',
      '.....kbBTJgBk.....',
      '....kbBTtJgBBk....',
      '....kbBtJgBBbk....',
      '...kbBTtJBBbbbk...',
      '..kbBTtJBbBBtBBk..',
      '.kBTtJBBbkkBTtBBk.',
      'kBTtJBbk.kBktTtBBk',
      'kBBjbkk..kBjkBBbBk',
      '.kkk.....kJgk.kkk.',
      '........kBBjk.....',
      '........kbBjk.....',
      '.........kkk......',
      '..................',
    ],
  },

  // Sương Mù Thảo — Ethereal silver-blue mist-herb sprig with dew pearls
  suong_mu_thao: {
    palette: {
      k: OUTLINE,
      s: '#23374d',
      S: '#45688c',
      m: '#7ca3c9',
      M: '#bcdcf7',
      d: '#67e8f9',
      w: '#f0faff',
    },
    rows: [
      '.......kkkk.......',
      '......kdwwdk......',
      '.......kMmk.......',
      '...kkk.kMmSk.kkk..',
      '..kMmMkkmSkkmwdk..',
      '..kSmMkksSkkMmk...',
      '...ksmSksSkmSk....',
      '.kk.kSSksSkSk..kk.',
      'kwdkkMmkssSkkkmMmk',
      '.kMmkSmksSkkMmMSk.',
      '..kmSskksSkmSSkk..',
      '...kSSkksSkSkk....',
      '....kkkksSkkk.....',
      '.....kmMSsk.......',
      '.....kSSsk........',
      '......ksSk........',
      '.......kk.........',
      '..................',
    ],
  },

  // Huyết Dương Xỉ — Serrated crimson-veined underworld fern frond
  huyet_duong_xi: {
    palette: {
      k: OUTLINE,
      d: '#38080c',
      r: '#7a111a',
      R: '#c2212e',
      v: '#ff4f5e',
      e: '#ff9e5e',
    },
    rows: [
      '........kkkk......',
      '.......kevvvk.....',
      '......kvrRddvk....',
      '.....kvrdk..kk....',
      '....kevrk.........',
      '..kkkvvrRkkk......',
      '.kerrRvvrRRek.....',
      '..kddrRvrddk......',
      '.kkkrrRvrRrrrkk...',
      'keRRrrRvrRRrrRek..',
      '.kdddrRvrddrrdk...',
      '..kkkrrvrRrrkkk...',
      '...kRRrvrrRRk.....',
      '....kddvrddk......',
      '......kvrk........',
      '......kvrk........',
      '.......kk.........',
      '..................',
    ],
  },

  // Thảo Dược Bạch Cốt — Ivory-bone pale stem & three-lobed bone-white blossoms with faint jade dew
  thao_duoc_bach_cot: {
    palette: {
      k: OUTLINE,
      g: '#3a424d',
      s: '#7b8794',
      b: '#cbd5e1',
      B: '#f1f5f9',
      w: '#ffffff',
      j: '#5eead4',
    },
    rows: [
      '......kkkkkk......',
      '.....kBwwwwBk.....',
      '....kBwwjwwwBk....',
      '....kBbBwwBbBk....',
      '.kkkkkssBBsskkkkk.',
      'kBwwBkksBBskkBwwBk',
      'kBwjBksBBBBskBwjBk',
      '.kBbBkkBssBkkBbBk.',
      '..kkk..kssk..kkk..',
      '.......ksbk.......',
      '...kk..ksbk..kk...',
      '..kbBk.ksbk.kBbk..',
      '...kBskksbkksBk...',
      '....kkbksbkbkk....',
      '.......kgsk.......',
      '.......kggk.......',
      '........kk........',
      '..................',
    ],
  },
};

const CONSUMABLE_ICON_DEFS: Record<ConsumableId, IndexedSpriteDef> = {
  // Đan Hoàn Hồi Khí — Glowing jade-gold lacquer pill gourd
  dan_hoan_hoi_khi: {
    palette: {
      k: OUTLINE,
      j: '#124532',
      J: '#207d59',
      e: '#42c98e',
      E: '#a8ffcb',
      g: '#8c5611',
      G: '#e8b238',
      y: '#fef08a',
      r: '#b81d2a',
    },
    rows: [
      '.......kkkk.......',
      '......kGyyGk......',
      '......kgGGgk......',
      '.....kkjEEjkk.....',
      '....kjEeEEEJjk....',
      '....jJeEEEEJjj....',
      '....kjJeeeeJjk....',
      '.....kggggggk.....',
      '....kGGGGGGGGk....',
      '...kjjrrrrrJjjk...',
      '..kjEeEEEEJjjJjk..',
      '..jJeEEEEEJJjjJj..',
      '..kjJeeeeeeJJJjk..',
      '..kjJJeeeeeJJJjk..',
      '...kjJJJJJJJJjk...',
      '....kjjjjjjjjk....',
      '.....kkkkkkkk.....',
      '..................',
    ],
  },

  // Bột Tro Hộ Thân — Crimson-edged paper/silk talisman powder pouch
  bot_tro_ho_than: {
    palette: {
      k: OUTLINE,
      r: '#751218',
      R: '#cf2530',
      p: '#6b6052',
      P: '#b0a18c',
      w: '#e8dcc8',
      g: '#d49a24',
      G: '#fde068',
    },
    rows: [
      '......kkkkkk......',
      '.....kPwwwwPk.....',
      '.....kpPPPPpk.....',
      '....kGGGGGGGGk....',
      '....kggggggggk....',
      '...kRRPwwwwPRRk...',
      '..kRrPPwwRwwPPRk..',
      '..kRPPPwRGwRPPPk..',
      '..kRPPPwRGwRPPPk..',
      '..kRPPPwRrwRPPPk..',
      '..kRPPPwRrwRPPPk..',
      '..kRPPPwRrwRPPPk..',
      '..kRrPPppppPPRrk..',
      '...kRRppppppRRk...',
      '...krrrrrrrrrrk...',
      '....kkkkkkkkkk....',
      '..................',
      '..................',
    ],
  },

  // Huyết Đan Cấp Tốc — Radiant arterial-crimson blood elixir vial
  huyet_dan_cap_toc: {
    palette: {
      k: OUTLINE,
      m: '#4a4146',
      M: '#8a7c82',
      d: '#4f0812',
      r: '#a31222',
      R: '#eb283e',
      h: '#ff808e',
      w: '#ffe6e9',
    },
    rows: [
      '......kkkkkk......',
      '......kMMMMk......',
      '......kmmmmk......',
      '.....kkddddkk.....',
      '......kMmdMk......',
      '.....kkddddkk.....',
      '....kdwhRRRddk....',
      '...kdwhRRRRRddk...',
      '..kdhRRRRRRRRddk..',
      '..kdhRRRhhRRRddk..',
      '..kdRRRRhhRRRRdk..',
      '..kdrRRRRRRRRrdk..',
      '...kdrRRRRRRrdk...',
      '....kddrrrrddk....',
      '.....kddddddk.....',
      '......kkkkkk......',
      '..................',
      '..................',
    ],
  },

  // Linh Tức Đan — Deep sapphire-cyan spirit-pill flask
  linh_tuc_dan: {
    palette: {
      k: OUTLINE,
      b: '#0b254f',
      B: '#174e9c',
      c: '#2989d8',
      C: '#5ee0ff',
      w: '#e6fbff',
      g: '#a17028',
      G: '#ebc060',
    },
    rows: [
      '.....kkkkkkkk.....',
      '.....kGGGGGGk.....',
      '......kggggk......',
      '......kbCCbk......',
      '......kBccBk......',
      '....kkbBccBbkk....',
      '...kbwcCCCCcBbk...',
      '..kbwCCwwwwCCBBk..',
      '..kbCCwwCCwwCCBk..',
      '..kbCCcCCCCcCCBk..',
      '..kbBccccccccBBk..',
      '..kbbBBBBBBBBbbk..',
      '...kbbBBBBBBbbk...',
      '....kbbbbbbbbk....',
      '.....kkkkkkkk.....',
      '..................',
      '..................',
      '..................',
    ],
  },

  // Đan Giải Độc Hắc Thủy — Luminous turquoise-pearl antidote pill on lotus dish
  dan_giai_doc_hac_thuy: {
    palette: {
      k: OUTLINE,
      b: '#593812',
      B: '#a87128',
      g: '#d49a35',
      G: '#fde68a',
      t: '#0d4a47',
      T: '#169c92',
      c: '#47ebd8',
      p: '#b8fff6',
      w: '#ffffff',
    },
    rows: [
      '..................',
      '......kkkkkk......',
      '.....ktpccptk.....',
      '....ktpwccccTk....',
      '...ktpwwcccccTk...',
      '...ktpcccccccTk...',
      '...kTcccTTcccTk...',
      '...kTTccccccTTk...',
      '....kTTTccTTTk....',
      '.....kttttttk.....',
      '..kkggggggggggkk..',
      '.kgGGGGGGGGGGGGgk.',
      '.kBBBBBBBBBBBBBBk.',
      '..kbbbbbbbbbbbbk..',
      '...kkkBBBBBBkkk...',
      '......kkkkkk......',
      '..................',
      '..................',
    ],
  },

  // Linh Đan Cường Cân — Heavy bronze-amber iron-strength elixir
  linh_dan_cuong_can: {
    palette: {
      k: OUTLINE,
      i: '#2e1f14',
      I: '#5e4129',
      b: '#8f663f',
      a: '#b85a12',
      A: '#f59e0b',
      y: '#fde047',
      w: '#fef9c3',
    },
    rows: [
      '.....kkkkkkkk.....',
      '.....kbbbbbbk.....',
      '......kIIIIk......',
      '....kkiiiiiiikk...',
      '...kIbIIIIIIbIk...',
      '..kIbaAAyyAAabIk..',
      '..kIaAywyywyAAIk..',
      '..kIaAyyyyyyAAIk..',
      '..kIbaAAAAAAabIk..',
      '..kIIbIIIIIIbIIk..',
      '..kIIbaAAAAabIIk..',
      '..kIIbaaaaaabIIk..',
      '...kIIIIIIIIIIk...',
      '...kiiiiiiiiiiik..',
      '....kkkkkkkkkkk...',
      '..................',
      '..................',
      '..................',
    ],
  },

  // Tụ Linh Đan — Ethereal violet-cyan soul-gathering orb bottle
  tu_linh_dan: {
    palette: {
      k: OUTLINE,
      s: '#475569',
      S: '#cbd5e1',
      v: '#331461',
      V: '#6d28d9',
      l: '#a78bfa',
      c: '#22d3ee',
      w: '#ecfeff',
    },
    rows: [
      '......kkkkkk......',
      '......kSSSSk......',
      '......kssssk......',
      '.......kSSk.......',
      '......kslcsk......',
      '....kkvvllvvkk....',
      '...kvllVccVllvk...',
      '..kvlVVcwwcVVlvk..',
      '..kvlVcwcwccVlvk..',
      '..kvVVVccccVVVvk..',
      '..kvVllVVVVllVvk..',
      '...kvVVllllVVvk...',
      '....kvvvvvvvvk....',
      '.....kkkkkkkk.....',
      '..................',
      '..................',
      '..................',
      '..................',
    ],
  },

  // Huyết Khí Tán — Crimson & gold medicinal powder packet with silk tie
  huyet_khi_tan: {
    palette: {
      k: OUTLINE,
      d: '#570c13',
      r: '#a61724',
      R: '#e03443',
      h: '#ff8a7a',
      g: '#9e6211',
      G: '#f59e0b',
      y: '#fde68a',
    },
    rows: [
      '........kk........',
      '.......kRRk.......',
      '......kRhRRk......',
      '.....kRhRRRRk.....',
      '....kRhRRRRrdk....',
      '...kRhRRRRrrddk...',
      '..kGGGGGGGGGGGGk..',
      '..kggggGyyGggggk..',
      '..kRRrRGyyGRrrdk..',
      '..kRRrrGGGGrrddk..',
      '...kRRrrggrrddk...',
      '....kRrrgrrddk....',
      '.....krrgrddk.....',
      '......krgddk......',
      '.......kddk.......',
      '........kk........',
      '..................',
      '..................',
    ],
  },

  // Thanh Tâm Đan — Serene white-jade & sky-blue calming spirit pill
  thanh_tam_dan: {
    palette: {
      k: OUTLINE,
      t: '#143442',
      T: '#26637a',
      b: '#3898c4',
      B: '#8cd8ff',
      j: '#cbe8f5',
      w: '#f5fbff',
      W: '#ffffff',
    },
    rows: [
      '..................',
      '......kkkkkk......',
      '.....kjjWWjjk.....',
      '....kjWWwwBBjk....',
      '...kjWwwBBBBbjk...',
      '...kjwwBBbwBbjk...',
      '...kjwwBbwBBbjk...',
      '...kjBBbBBBBbjk...',
      '....kjbBBBBbjk....',
      '.....kjjbbjjk.....',
      '...kkTTTTTTTTkk...',
      '..kTTTTTTTTTTTTk..',
      '..kttttttttttttk..',
      '...kkkkkkkkkkkk...',
      '..................',
      '..................',
      '..................',
      '..................',
    ],
  },

  // Hộ Mạch Đan — Warm golden-amber pulse-protecting elixir gourd
  ho_mach_dan: {
    palette: {
      k: OUTLINE,
      d: '#54170a',
      o: '#a63312',
      O: '#e36d19',
      g: '#f5b82e',
      y: '#fef08a',
      r: '#c4212e',
      c: '#8c5a2b',
    },
    rows: [
      '.......kkkk.......',
      '......kcccck......',
      '.....kkddddkk.....',
      '....kOgyygOodk....',
      '....kOgyyggOdk....',
      '.....kOOggOdk.....',
      '....krrrrrrrrk....',
      '...kOgyyggOOodk...',
      '..kOgyyygggOOodk..',
      '..kOgyyggggOOodk..',
      '..kOOgggggOOOodk..',
      '..koOOOOOOOooork..',
      '...kooooooooorrk..',
      '....kddddddddk....',
      '.....kkkkkkkk.....',
      '..................',
      '..................',
      '..................',
    ],
  },

  // Thanh Hồn Tán — Pale porcelain-jade apothecary powder packet with luminous cyan soul seal
  thanh_hon_tan: {
    palette: {
      k: OUTLINE,
      d: '#13313d',
      t: '#1e586b',
      c: '#38bdf8',
      C: '#a5f3fc',
      w: '#f0fdff',
      b: '#cbd5e1',
      B: '#f8fafc',
    },
    rows: [
      '........kk........',
      '.......kBBk.......',
      '......kBwwBk......',
      '.....kBbBBbBk.....',
      '....kBbbCCbbBk....',
      '...kBbbCwwCbbBk...',
      '..kttttCCCCttttk..',
      '..kdBbbCccCbbBdk..',
      '..kdbBBCccCBBbdk..',
      '..kdbbbCCCCbbbdk..',
      '...kdbbbCCbbbdk...',
      '....kdbbbbbddk....',
      '.....kdbbbbdk.....',
      '......kddddk......',
      '.......kkkk.......',
      '..................',
      '..................',
      '..................',
    ],
  },
};

const ALL_ICON_DEFS: Record<DetailedItemIconId, IndexedSpriteDef> = {
  ...HERB_ICON_DEFS,
  ...CONSUMABLE_ICON_DEFS,
};

const dataUrlCache = new Map<DetailedItemIconId, string>();

export function isHerbOrConsumableId(id: string): id is DetailedItemIconId {
  return id in ALL_ICON_DEFS;
}

function getBakedItemSprite(itemId: DetailedItemIconId): HTMLCanvasElement {
  const def = ALL_ICON_DEFS[itemId];
  return bakeIndexedSprite(`item_icon_18::${itemId}`, def.rows, def.palette, false, false);
}

export function drawDetailedItemIcon(
  ctx: CanvasRenderingContext2D,
  itemId: DetailedItemIconId,
  cx: number,
  cy: number,
  scale: number = 1,
): void {
  const sprite = getBakedItemSprite(itemId);
  drawBakedSprite(ctx, sprite, cx, cy, 0.5, 1.0, scale, scale);
}

export function getDetailedItemIconDataUrl(itemId: DetailedItemIconId): string {
  const cached = dataUrlCache.get(itemId);
  if (cached) return cached;

  const sprite = getBakedItemSprite(itemId);
  const canvas = document.createElement('canvas');
  canvas.width = 36;
  canvas.height = 36;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sprite, 0, 0, 36, 36);
  }
  const url = canvas.toDataURL('image/png');
  dataUrlCache.set(itemId, url);
  return url;
}

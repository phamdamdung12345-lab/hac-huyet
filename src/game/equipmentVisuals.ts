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
  bulkWidthBonus: number;
  hasBroadPauldrons: boolean;
  hasIronGreaves: boolean;
  hasTatteredHem: boolean;
  hasChestCrest: boolean;
  palette: ArmorVisualPalette;
}

export interface RangedVisualSpec {
  id: RangedWeaponId;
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
  },
  ranged: {
    sung_hoa_mai: {
      id: 'sung_hoa_mai',
      palette: {
        outline: '#140c0a',
        woodDark: '#472514',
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

  // GIÁP SẮT TRẤN NAM: Heavy dark-iron lamellar breastplate, broad layered steel pauldrons, iron greaves, dark-gold trim
  const glint = Math.floor((t * 12) % 20);
  const sway = Math.round(Math.sin(t * 2.2));

  // Heavy crimson-charcoal war cape behind plate armor
  px(ctx, 5 + sway, 10, 6, 18, p.scarfDark);
  px(ctx, 24 + sway, 10, 6, 18, p.scarfDark);
  px(ctx, 6 + sway, 14, 4, 13, p.scarfBase);
  px(ctx, 25 + sway, 14, 4, 13, p.scarfBase);

  // Broad layered steel pauldrons (wide tiered shoulder guards + dark-gold studs)
  px(ctx, 4, 6, 27, 7, p.pauldronDark);
  px(ctx, 5, 7, 9, 5, p.pauldronBase);
  px(ctx, 6, 7, 7, 2, p.pauldronHi);
  px(ctx, 7, 7, 5, 1, p.pauldronSpec);
  px(ctx, 7, 10, 2, 1, p.trimHi);
  px(ctx, 21, 7, 9, 5, p.pauldronBase);
  px(ctx, 22, 7, 7, 2, p.pauldronHi);
  px(ctx, 23, 7, 5, 1, p.pauldronSpec);
  px(ctx, 26, 10, 2, 1, p.trimHi);

  // High armored iron gorget collar
  px(ctx, 13, 5, 9, 5, p.bodyDark);
  px(ctx, 14, 6, 7, 3, p.pauldronBase);
  px(ctx, 15, 6, 5, 1, p.pauldronSpec);

  // Heavy dark-iron lamellar breastplate
  px(ctx, 10, 10, 15, 15, p.bodyDark);
  px(ctx, 11, 11, 13, 13, p.bodyBase);
  for (let row = 0; row < 4; row++) {
    const y = 12 + row * 3;
    px(ctx, 11, y, 13, 2, row % 2 === 0 ? p.bodyMid : p.bodyBase);
    px(ctx, 12, y, 11, 1, lvl >= 2 ? p.pauldronSpec : p.bodyHi);
  }

  // Dark-gold embossed dragon-sun chest crest
  px(ctx, 15, 13, 5, 5, p.trimDark);
  px(ctx, 16, 14, 3, 3, p.trimBase);
  px(ctx, 17, 15, 1, 1, p.trimHi);

  // Steel gleam sweep across iron plate
  if (glint < 12) {
    px(ctx, 12 + glint, 11, 1, 12, '#e6f2ff');
  }

  // Heavy dark-gold & crimson war belt
  px(ctx, 9, 23, 17, 4, p.bodyDark);
  px(ctx, 10, 24, 15, 2, p.scarfHi);
  px(ctx, 15, 23, 5, 4, p.trimBase);
  px(ctx, 16, 24, 3, 2, p.trimHi);

  // Iron tassets & heavy steel greaves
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
  drawPreviewBackdrop(ctx, gridSize, t, p.glowRgb, '#ffd27a', 7);
  const bob = Math.round(Math.sin(t * 2.6) * 0.7);
  const spark = Math.sin(t * 9.5) > 0.1;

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

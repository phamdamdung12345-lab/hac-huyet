import { getLanternsForMap, GROUND_Y, SHRINE_LOCATIONS } from './constants';
import type { VfxLight } from './vfx/pixelVfxCore';
import type { RenderContextState } from './pixelSprites';
import type { EnemyType, MapId, Projectile, ShrineLocationId } from './types';

interface BiomeLightingPreset {
  /** Base multiply lightmap fill (255 = full bright; lower = richer shadow tint) */
  ambientR: number;
  ambientG: number;
  ambientB: number;
  /** Volumetric god-ray tint */
  rayColor: [number, number, number];
  rayAngle: number;
  rayIntensity: number;
  rayCount: number;
  /** Dust mote / ember color */
  moteColor: string;
  moteRising: boolean;
  /** Bottom ground mist tint */
  mistColor: string;
  /** Corner vignette opacity */
  vignetteAlpha: number;
}

const BIOME_PRESETS: Record<string, BiomeLightingPreset> = {
  main: {
    ambientR: 172,
    ambientG: 158,
    ambientB: 184,
    rayColor: [215, 110, 118],
    rayAngle: 0.24,
    rayIntensity: 0.085,
    rayCount: 4,
    moteColor: 'rgba(255, 185, 148, 0.45)',
    moteRising: true,
    mistColor: 'rgba(26, 12, 22, 0.32)',
    vignetteAlpha: 0.34,
  },
  watchtower: {
    ambientR: 152,
    ambientG: 154,
    ambientB: 182,
    rayColor: [195, 130, 150],
    rayAngle: 0.32,
    rayIntensity: 0.095,
    rayCount: 3,
    moteColor: 'rgba(220, 195, 205, 0.38)',
    moteRising: false,
    mistColor: 'rgba(16, 12, 24, 0.36)',
    vignetteAlpha: 0.4,
  },
  crypt: {
    ambientR: 144,
    ambientG: 162,
    ambientB: 172,
    rayColor: [110, 195, 172],
    rayAngle: 0.16,
    rayIntensity: 0.08,
    rayCount: 3,
    moteColor: 'rgba(145, 235, 205, 0.42)',
    moteRising: true,
    mistColor: 'rgba(10, 26, 24, 0.38)',
    vignetteAlpha: 0.42,
  },
  act2_tan_vien: {
    ambientR: 206,
    ambientG: 218,
    ambientB: 196,
    rayColor: [255, 234, 165],
    rayAngle: 0.28,
    rayIntensity: 0.115,
    rayCount: 5,
    moteColor: 'rgba(248, 242, 175, 0.5)',
    moteRising: true,
    mistColor: 'rgba(22, 54, 36, 0.22)',
    vignetteAlpha: 0.22,
  },
  act2_tram_thuy: {
    ambientR: 162,
    ambientG: 188,
    ambientB: 198,
    rayColor: [165, 222, 232],
    rayAngle: 0.22,
    rayIntensity: 0.085,
    rayCount: 4,
    moteColor: 'rgba(186, 232, 242, 0.36)',
    moteRising: false,
    mistColor: 'rgba(14, 36, 46, 0.3)',
    vignetteAlpha: 0.3,
  },
  act2_bach_dang: {
    ambientR: 164,
    ambientG: 180,
    ambientB: 202,
    rayColor: [152, 215, 228],
    rayAngle: 0.26,
    rayIntensity: 0.09,
    rayCount: 4,
    moteColor: 'rgba(175, 235, 240, 0.4)',
    moteRising: false,
    mistColor: 'rgba(18, 30, 48, 0.32)',
    vignetteAlpha: 0.32,
  },
  act2_thach_cam_dong: {
    ambientR: 150,
    ambientG: 182,
    ambientB: 198,
    rayColor: [100, 232, 215],
    rayAngle: 0.14,
    rayIntensity: 0.105,
    rayCount: 4,
    moteColor: 'rgba(125, 248, 226, 0.52)',
    moteRising: true,
    mistColor: 'rgba(10, 32, 40, 0.34)',
    vignetteAlpha: 0.36,
  },
  act2_rung_thieng: {
    ambientR: 194,
    ambientG: 152,
    ambientB: 140,
    rayColor: [255, 148, 72],
    rayAngle: 0.3,
    rayIntensity: 0.105,
    rayCount: 4,
    moteColor: 'rgba(255, 166, 76, 0.6)',
    moteRising: true,
    mistColor: 'rgba(54, 18, 12, 0.32)',
    vignetteAlpha: 0.34,
  },
  act2_mo_co: {
    ambientR: 148,
    ambientG: 150,
    ambientB: 176,
    rayColor: [195, 165, 132],
    rayAngle: 0.18,
    rayIntensity: 0.085,
    rayCount: 3,
    moteColor: 'rgba(218, 198, 168, 0.42)',
    moteRising: false,
    mistColor: 'rgba(18, 14, 24, 0.38)',
    vignetteAlpha: 0.4,
  },
  act2_dinh_tan_vien: {
    ambientR: 168,
    ambientG: 158,
    ambientB: 196,
    rayColor: [188, 156, 242],
    rayAngle: 0.34,
    rayIntensity: 0.095,
    rayCount: 5,
    moteColor: 'rgba(218, 186, 255, 0.5)',
    moteRising: true,
    mistColor: 'rgba(34, 22, 54, 0.28)',
    vignetteAlpha: 0.3,
  },
  act3_thon_nho: {
    ambientR: 170,
    ambientG: 180,
    ambientB: 206,
    rayColor: [184, 208, 240],
    rayAngle: 0.25,
    rayIntensity: 0.09,
    rayCount: 4,
    moteColor: 'rgba(220, 234, 252, 0.46)',
    moteRising: true,
    mistColor: 'rgba(26, 34, 52, 0.26)',
    vignetteAlpha: 0.28,
  },
  act3_ngoai_vi: {
    ambientR: 196,
    ambientG: 158,
    ambientB: 148,
    rayColor: [242, 162, 108],
    rayAngle: 0.34,
    rayIntensity: 0.105,
    rayCount: 5,
    moteColor: 'rgba(255, 178, 110, 0.54)',
    moteRising: true,
    mistColor: 'rgba(56, 22, 24, 0.28)',
    vignetteAlpha: 0.3,
  },
};

const ZONE5_SHRINE_BRAZIERS = [318, 360, 402, 10618, 10660, 10702] as const;
const ZONE5_FISSURE_XS = [
  920, 1580, 2340, 3120, 3960, 4780, 5620, 6420, 7180, 7940, 8680, 9480, 10120, 10880,
] as const;
const ZONE5_ARENA_GLOW_XS = [11460, 11780, 12100, 12360] as const;

function getZone5LightingY(x: number): number {
  if (x <= 560) return 480;
  if (x >= 11340) return 120;
  return 480 - ((x - 560) / 10780) * 360;
}

function getAct3Z1LightingY(x: number): number {
  if (x <= 240) return 140;
  if (x >= 4200) return 440;
  return 140 + ((x - 240) / 3960) * 300;
}

const ACT3_Z1_SLOPE_LANTERNS = [620, 1340, 2120, 2940, 3760] as const;

const ACT3_Z2_SHRINE_XS = [420, 6120] as const;
const ACT3_Z2_BRAZIER_SPOTS: ReadonlyArray<{
  x: number;
  y: number;
  radius: number;
  kind: 'brazier' | 'cannon' | 'torch';
}> = [
  // Early trench & approach embers
  { x: 960, y: 352, radius: 66, kind: 'brazier' },
  { x: 1480, y: 300, radius: 64, kind: 'cannon' },
  { x: 2040, y: 228, radius: 70, kind: 'brazier' },
  { x: 2620, y: 352, radius: 68, kind: 'brazier' },
  { x: 3240, y: 184, radius: 74, kind: 'cannon' },
  { x: 3860, y: 352, radius: 66, kind: 'brazier' },
  { x: 4380, y: 300, radius: 64, kind: 'cannon' },
  // Mid-map Laterite Bastion Mini-Boss (4780..5540)
  { x: 4810, y: 228, radius: 78, kind: 'brazier' },
  { x: 5160, y: 148, radius: 82, kind: 'cannon' },
  { x: 5510, y: 228, radius: 78, kind: 'brazier' },
  // Outer trenches & Lư Hương 2 approach
  { x: 5860, y: 300, radius: 64, kind: 'brazier' },
  { x: 6420, y: 352, radius: 68, kind: 'brazier' },
  { x: 6680, y: 228, radius: 66, kind: 'cannon' },
  // Post-clearing Cổ Loa outer siege works
  { x: 7820, y: 352, radius: 70, kind: 'brazier' },
  { x: 8240, y: 184, radius: 76, kind: 'cannon' },
  { x: 8560, y: 300, radius: 68, kind: 'brazier' },
  // Thiết Giáp Thủ Thành Cổ Loa plaza (8760..9660) & Cổng Thành Cổ Loa (9840)
  { x: 8820, y: 300, radius: 76, kind: 'brazier' },
  { x: 9600, y: 300, radius: 76, kind: 'brazier' },
  { x: 9810, y: 274, radius: 84, kind: 'torch' },
  { x: 9870, y: 274, radius: 84, kind: 'torch' },
];

interface ScreenLight {
  sx: number;
  sy: number;
  radius: number;
  r: number;
  g: number;
  b: number;
  intensity: number;
  bloom?: boolean;
}

// Reusable half-res lightmap canvas
let lightmapCanvas: HTMLCanvasElement | null = null;
let lightmapCtx: CanvasRenderingContext2D | null = null;
let cachedW = 0;
let cachedH = 0;

function getLightmap(viewW: number, viewH: number): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  lw: number;
  lh: number;
} | null {
  if (typeof document === 'undefined') return null;
  const lw = Math.max(1, Math.ceil(viewW / 2));
  const lh = Math.max(1, Math.ceil(viewH / 2));
  if (!lightmapCanvas || cachedW !== lw || cachedH !== lh) {
    lightmapCanvas = document.createElement('canvas');
    lightmapCanvas.width = lw;
    lightmapCanvas.height = lh;
    lightmapCtx = lightmapCanvas.getContext('2d');
    cachedW = lw;
    cachedH = lh;
  }
  if (!lightmapCtx) return null;
  return { canvas: lightmapCanvas, ctx: lightmapCtx, lw, lh };
}

function parseHexColor(hex: string): [number, number, number] {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16) || 255,
      parseInt(clean[1] + clean[1], 16) || 200,
      parseInt(clean[2] + clean[2], 16) || 140,
    ];
  }
  if (clean.length >= 6) {
    return [
      parseInt(clean.slice(0, 2), 16) || 255,
      parseInt(clean.slice(2, 4), 16) || 200,
      parseInt(clean.slice(4, 6), 16) || 140,
    ];
  }
  return [255, 200, 140];
}

function isShrineLitOnState(id: ShrineLocationId, state: RenderContextState): boolean {
  switch (id) {
    case 'bo_song_vong_xuyen':
      return Boolean(state.shrineLit);
    case 'cau_nai_ha':
      return Boolean(state.shrine2Lit);
    case 'chan_cong_troi':
      return Boolean(state.shrine3Lit);
    case 'dien_phan_xet':
      return Boolean(state.shrineDienPhanXetLit);
    case 'suoi_reu':
      return Boolean(state.shrineSuoiReuLit);
    case 'den_tan_vien':
      return Boolean(state.shrineTanVienLit);
    case 'dau_de':
      return Boolean(state.shrineDauDeLit);
    case 'dinh_ngap_nuoc':
      return Boolean(state.shrineDinhNgapNuocLit);
    case 'ben_coc_bach_dang':
      return Boolean(state.shrineBenCocLit);
    case 'rung_duoc':
      return Boolean(state.shrineRungDuocLit);
    case 'thuy_cung':
      return Boolean(state.shrineThuyCungLit);
    case 'thach_cam_dong':
      return Boolean(state.shrineThachCamLit);
    case 'bia_rung_chay':
      return Boolean(state.shrineBiaRungChayLit);
    case 'thung_lung_tro':
      return Boolean(state.shrineThungLungTroLit);
    case 'rung_thieng':
      return Boolean(state.shrineRungThiengLit);
    case 'mo_co_tuong_quan':
      return Boolean(state.shrineMoCoLit);
    default:
      return false;
  }
}

function getBossAuraColor(type: EnemyType): [number, number, number] {
  switch (type as string) {
    case 'manh_ba':
      return [72, 232, 168]; // eerie jade
    case 'huyet_ma':
    case 'chu_xich_viem':
      return [255, 76, 48]; // crimson inferno
    case 'nguu_dau':
    case 'ma_dien':
      return [255, 138, 56]; // hellfire amber-crimson
    case 'tran_hac_thuy':
    case 'thuy_tinh':
      return [72, 198, 255]; // storm-water cyan
    case 'mac_thanh_am':
      return [96, 240, 212]; // acoustic bioluminescent jade
    case 'ly_thiet_y':
      return [196, 118, 255]; // spectral tomb violet
    case 'moc_vuong':
      return [128, 232, 92]; // ancient forest emerald
    case 'son_tinh':
      return [176, 98, 255]; // storm-violet Hắc Linh aura
    case 'doi_truong_hoa_mai':
      return [255, 118, 44]; // fiery gunpowder amber-crimson
    case 'thiet_giap_thu_thanh':
      return [218, 178, 92]; // cold bronze-iron gold
    default:
      return [240, 96, 96];
  }
}

function getProjectileLightColor(kind: Projectile['kind']): [number, number, number] {
  switch (kind) {
    case 'soup_wave':
    case 'forget_mist_wave':
    case 'acoustic_crescent':
    case 'acoustic_quake_wave':
    case 'acoustic_echo_orb':
    case 'acoustic_sonic_beam':
    case 'player_acoustic_burst':
      return [88, 238, 192];
    case 'black_lightning':
    case 'lightning_blade':
    case 'sky_thunder_bolt':
    case 'thuy_tinh_beam':
    case 'thuy_tinh_crescent':
    case 'thuy_tinh_spear':
    case 'player_water_dragon':
    case 'azure_sword_wave':
      return [110, 205, 255];
    case 'hac_thuy_orb':
    case 'hac_thuy_wave':
    case 'water_jet_breath':
    case 'thuy_tinh_tsunami':
      return [68, 178, 224];
    case 'spirit_wisp':
      return [186, 132, 255];
    default:
      return [255, 142, 68];
  }
}

export function renderEmberwickLighting(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
  fxLights: VfxLight[],
): void {
  const lm = getLightmap(viewW, viewH);
  if (!lm) return;

  const { time, currentMap, cameraX, cameraY } = state;
  const mapStr = currentMap as string;
  const isZone5 = mapStr === 'act2_dinh_tan_vien';
  const isAct3Z1 = mapStr === 'act3_thon_nho';
  const isAct3Z2 = mapStr === 'act3_ngoai_vi';
  const basePreset = BIOME_PRESETS[mapStr] ?? BIOME_PRESETS.main;

  // Deep Underworld Fire Biome override when in Huyết Hỏa Địa Ngục
  let ambR = basePreset.ambientR;
  let ambG = basePreset.ambientG;
  let ambB = basePreset.ambientB;
  let rayR = basePreset.rayColor[0];
  let rayG = basePreset.rayColor[1];
  let rayB = basePreset.rayColor[2];
  let moteColor = basePreset.moteColor;

  if (currentMap === 'main' && cameraY > 1100 && cameraX > 9400) {
    const t = Math.min(1, (cameraY - 1100) / 480);
    ambR = Math.round(ambR + (204 - ambR) * t);
    ambG = Math.round(ambG + (136 - ambG) * t);
    ambB = Math.round(ambB + (122 - ambB) * t);
  } else if (isZone5) {
    // Subterranean Hang Linh Mạch cavern subtle violet deepening (6800..10200)
    const camCenter = cameraX + viewW * 0.5;
    if (camCenter > 6600 && camCenter < 10400) {
      const inT = Math.max(0, Math.min(1, (camCenter - 6600) / 320));
      const outT = Math.max(0, Math.min(1, (10400 - camCenter) / 320));
      const cavT = inT * outT;
      ambR = Math.round(ambR + (148 - ambR) * cavT);
      ambG = Math.round(ambG + (136 - ambG) * cavT);
      ambB = Math.round(ambB + (184 - ambB) * cavT);
    }
  } else if (isAct3Z1) {
    // Smooth blend from misty mountain twilight into warm village paper-lantern amber (x >= 4200)
    const camCenter = cameraX + viewW * 0.5;
    const villageT = Math.max(0, Math.min(1, (camCenter - 3860) / 480));
    ambR = Math.round(ambR + (198 - ambR) * villageT);
    ambG = Math.round(ambG + (176 - ambG) * villageT);
    ambB = Math.round(ambB + (152 - ambB) * villageT);
    rayR = Math.round(rayR + (246 - rayR) * villageT);
    rayG = Math.round(rayG + (192 - rayG) * villageT);
    rayB = Math.round(rayB + (116 - rayB) * villageT);
    if (villageT > 0.5) {
      moteColor = 'rgba(255, 206, 124, 0.5)';
    }
    // Moody cool twilight shadow dip right at Quan Võ Minh Đức's secluded corner (x = 5460)
    const distMinhDuc = Math.abs(camCenter - 5460);
    if (distMinhDuc < 180) {
      const coolT = (1 - distMinhDuc / 180) * 0.45;
      ambR = Math.round(ambR + (142 - ambR) * coolT);
      ambG = Math.round(ambG + (154 - ambG) * coolT);
      ambB = Math.round(ambB + (186 - ambB) * coolT);
    }
  } else if (isAct3Z2) {
    // Duel clearing moonlight tint around x = 7240 (Lê Thanh Hà clearing 6840..7580)
    const camCenter = cameraX + viewW * 0.5;
    if (camCenter > 6720 && camCenter < 7700) {
      const inT = Math.max(0, Math.min(1, (camCenter - 6720) / 240));
      const outT = Math.max(0, Math.min(1, (7700 - camCenter) / 240));
      const moonT = inT * outT;
      ambR = Math.round(ambR + (164 - ambR) * moonT);
      ambG = Math.round(ambG + (178 - ambG) * moonT);
      ambB = Math.round(ambB + (212 - ambB) * moonT);
      rayR = Math.round(rayR + (178 - rayR) * moonT);
      rayG = Math.round(rayG + (208 - rayG) * moonT);
      rayB = Math.round(rayB + (250 - rayB) * moonT);
      if (moonT > 0.5) {
        moteColor = 'rgba(202, 224, 255, 0.48)';
      }
    }
  }

  // 1. Gather all dynamic screen-space lights
  const lights: ScreenLight[] = [];
  const margin = 120;

  // Player soft lantern/spirit rim light
  const px = state.player.x + state.player.w * 0.5 - cameraX;
  const py = state.player.y + state.player.h * 0.45 - cameraY;
  const playerFlicker = 0.94 + Math.sin(time * 5.2) * 0.06;
  lights.push({
    sx: px,
    sy: py,
    radius: 76,
    r: 235,
    g: 205,
    b: 168,
    intensity: 0.44 * playerFlicker,
  });

  // Lit Shrines on current map
  for (let i = 0; i < SHRINE_LOCATIONS.length; i++) {
    const sh = SHRINE_LOCATIONS[i];
    if ((sh.mapId ?? 'main') !== currentMap) continue;
    if (!isShrineLitOnState(sh.id, state)) continue;
    const sx = sh.shrineX - cameraX;
    const sy = (sh.shrineY ?? GROUND_Y) - 18 - cameraY;
    if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
    const flicker = 0.88 + Math.sin(time * 9.5 + i * 2.1) * 0.08 + Math.sin(time * 17.3 + i) * 0.04;
    lights.push({
      sx,
      sy,
      radius: 108 * flicker,
      r: 255,
      g: 178,
      b: 82,
      intensity: 0.78 * flicker,
      bloom: true,
    });
  }

  // Grapple Spirit Lanterns on current map
  const lanterns = getLanternsForMap(currentMap);
  for (let i = 0; i < lanterns.length; i++) {
    const l = lanterns[i];
    const sx = l.x - cameraX;
    const sy = l.y - cameraY;
    if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
    const pulse = 0.9 + Math.sin(time * 6.4 + i * 1.7) * 0.1;
    const isGhost = l.kind === 'ghost';
    const isBell = l.kind === 'bell';
    lights.push({
      sx,
      sy,
      radius: isBell ? 62 : 56,
      r: isGhost ? 105 : isBell ? 255 : 255,
      g: isGhost ? 235 : isBell ? 205 : 108,
      b: isGhost ? 215 : isBell ? 112 : 84,
      intensity: 0.56 * pulse,
      bloom: true,
    });
  }

  // Zone 5 (Đỉnh Đền Tản Viên) landmark braziers, Minh Đức Summon Sign & Hắc Linh fissures
  if (isZone5) {
    // Warm amber lantern/brazier pools around Lư Hương 1 (x = 360) & Lư Hương 2 (x = 10660)
    for (let i = 0; i < ZONE5_SHRINE_BRAZIERS.length; i++) {
      const bx = ZONE5_SHRINE_BRAZIERS[i];
      const sx = bx - cameraX;
      const sy = getZone5LightingY(bx) - 16 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const isCenter = bx === 360 || bx === 10660;
      const flicker =
        0.88 + Math.sin(time * 8.6 + i * 2.1) * 0.08 + Math.sin(time * 16.4 + i) * 0.04;
      lights.push({
        sx,
        sy,
        radius: (isCenter ? 104 : 64) * flicker,
        r: 255,
        g: isCenter ? 182 : 162,
        b: isCenter ? 84 : 68,
        intensity: (isCenter ? 0.72 : 0.54) * flicker,
        bloom: true,
      });
    }

    // Golden-amber aura around Quan Võ Minh Đức's Summon Sign (x = 11160)
    {
      const sx = 11160 - cameraX;
      const sy = getZone5LightingY(11160) - 14 - cameraY;
      if (sx >= -margin && sx <= viewW + margin && sy >= -margin && sy <= viewH + margin) {
        const pulse = 0.9 + Math.sin(time * 4.4) * 0.1;
        lights.push({
          sx,
          sy,
          radius: 84 * pulse,
          r: 255,
          g: 214,
          b: 98,
          intensity: 0.74 * pulse,
          bloom: true,
        });
      }
    }

    // Pulsing dark-violet Hắc Linh glow along ground lightning fissures
    for (let i = 0; i < ZONE5_FISSURE_XS.length; i++) {
      const fx = ZONE5_FISSURE_XS[i];
      const sx = fx - cameraX;
      const sy = getZone5LightingY(fx) - 6 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const pulse = 0.78 + Math.sin(time * 5.6 + i * 1.9) * 0.22;
      lights.push({
        sx,
        sy,
        radius: 66 * pulse,
        r: 158,
        g: 82,
        b: 255,
        intensity: 0.58 * pulse,
        bloom: true,
      });
    }

    // Pulsing dark-violet Hắc Linh aura across Sơn Tinh's summit arena (11340..12440, y = 120)
    for (let i = 0; i < ZONE5_ARENA_GLOW_XS.length; i++) {
      const ax = ZONE5_ARENA_GLOW_XS[i];
      const sx = ax - cameraX;
      const sy = 120 - 16 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const pulse = 0.82 + Math.sin(time * 3.8 + i * 1.5) * 0.18;
      lights.push({
        sx,
        sy,
        radius: 96 * pulse,
        r: 164,
        g: 92,
        b: 255,
        intensity: 0.54 * pulse,
        bloom: true,
      });
    }
  }

  // Act 3 Zone 1 (Thôn Nhỏ Đầu Thành): slope twilight lanterns & village amber pools
  if (isAct3Z1) {
    // Subtle cool twilight stone-lantern anchors along mountain descent
    for (let i = 0; i < ACT3_Z1_SLOPE_LANTERNS.length; i++) {
      const lx = ACT3_Z1_SLOPE_LANTERNS[i];
      const sx = lx - cameraX;
      const sy = getAct3Z1LightingY(lx) - 18 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const pulse = 0.9 + Math.sin(time * 4.8 + i * 1.9) * 0.1;
      lights.push({
        sx,
        sy,
        radius: 64 * pulse,
        r: 224,
        g: 210,
        b: 176,
        intensity: 0.44 * pulse,
      });
    }

    // Lư Hương Đầu Thôn (x = 4680, y = 440)
    {
      const sx = 4680 - cameraX;
      const sy = 440 - 18 - cameraY;
      if (sx >= -margin && sx <= viewW + margin && sy >= -margin && sy <= viewH + margin) {
        const flick = 0.88 + Math.sin(time * 9.1) * 0.08 + Math.sin(time * 16.7) * 0.04;
        lights.push({
          sx,
          sy,
          radius: 108 * flick,
          r: 255,
          g: 184,
          b: 88,
          intensity: 0.78 * flick,
          bloom: true,
        });
      }
    }

    // Trưởng Thôn Đức Trí porch paper lantern (x = 4920, y = 440)
    {
      const sx = 4920 - cameraX;
      const sy = 440 - 28 - cameraY;
      if (sx >= -margin && sx <= viewW + margin && sy >= -margin && sy <= viewH + margin) {
        const flick = 0.9 + Math.sin(time * 7.2 + 1.1) * 0.08;
        lights.push({
          sx,
          sy,
          radius: 86 * flick,
          r: 255,
          g: 194,
          b: 104,
          intensity: 0.68 * flick,
          bloom: true,
        });
      }
    }

    // Lương Y Huy Hoàng herb cottage hearth & lanterns (x = 5180, y = 440)
    {
      const sx = 5180 - cameraX;
      const sy = 440 - 22 - cameraY;
      if (sx >= -margin && sx <= viewW + margin && sy >= -margin && sy <= viewH + margin) {
        const flick = 0.89 + Math.sin(time * 8.4 + 2.3) * 0.09;
        lights.push({
          sx,
          sy,
          radius: 96 * flick,
          r: 255,
          g: 168,
          b: 82,
          intensity: 0.72 * flick,
          bloom: true,
        });
      }
    }

    // Quan Võ Minh Đức secluded stone wall corner (x = 5460, y = 440) — moody cool twilight rim
    {
      const sx = 5460 - cameraX;
      const sy = 440 - 26 - cameraY;
      if (sx >= -margin && sx <= viewW + margin && sy >= -margin && sy <= viewH + margin) {
        const pulse = 0.92 + Math.sin(time * 3.1) * 0.08;
        lights.push({
          sx,
          sy,
          radius: 68 * pulse,
          r: 132,
          g: 164,
          b: 214,
          intensity: 0.36 * pulse,
        });
      }
    }

    // Cổng Thành Cổ archway bronze torchlight (x = 5680, y = 440)
    for (let t = 0; t < 2; t++) {
      const tx = t === 0 ? 5654 : 5706;
      const sx = tx - cameraX;
      const sy = 440 - 32 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const flick = 0.86 + Math.sin(time * 10.2 + t * 2.5) * 0.1;
      lights.push({
        sx,
        sy,
        radius: 76 * flick,
        r: 255,
        g: 152,
        b: 64,
        intensity: 0.68 * flick,
        bloom: true,
      });
    }
  }

  // Act 3 Zone 2 (Ngoại Vi Thành Cổ Loa): shrine pools, trench/bastion braziers, moonlight clearing
  if (isAct3Z2) {
    // Shrine pools at Lư Hương 1 (x = 420) and Lư Hương 2 (x = 6120)
    for (let i = 0; i < ACT3_Z2_SHRINE_XS.length; i++) {
      const sx = ACT3_Z2_SHRINE_XS[i] - cameraX;
      const sy = 300 - 18 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const flick = 0.88 + Math.sin(time * 9.3 + i * 2.4) * 0.08 + Math.sin(time * 17.1 + i) * 0.04;
      lights.push({
        sx,
        sy,
        radius: 112 * flick,
        r: 255,
        g: 184,
        b: 88,
        intensity: 0.78 * flick,
        bloom: true,
      });
    }

    // Flickering orange brazier & cannon ember pools across trenches & bastions
    for (let i = 0; i < ACT3_Z2_BRAZIER_SPOTS.length; i++) {
      const b = ACT3_Z2_BRAZIER_SPOTS[i];
      const sx = b.x - cameraX;
      const sy = b.y - 14 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const flick =
        0.84 + Math.sin(time * 9.8 + i * 1.7) * 0.1 + Math.sin(time * 18.2 + i) * 0.05;
      const isCannon = b.kind === 'cannon';
      lights.push({
        sx,
        sy,
        radius: b.radius * flick,
        r: 255,
        g: isCannon ? 132 : 156,
        b: isCannon ? 48 : 64,
        intensity: (isCannon ? 0.62 : 0.66) * flick,
        bloom: true,
      });
    }

    // Lê Thanh Hà duel clearing cool silver-moonlight pool around x = 7240 (clearing 6840..7580)
    {
      const sx = 7240 - cameraX;
      const sy = 216 - cameraY;
      if (sx >= -180 && sx <= viewW + 180 && sy >= -180 && sy <= viewH + 180) {
        const pulse = 0.92 + Math.sin(time * 2.4) * 0.08;
        lights.push({
          sx,
          sy,
          radius: 168 * pulse,
          r: 184,
          g: 212,
          b: 255,
          intensity: 0.56 * pulse,
          bloom: true,
        });
      }
    }
  }

  // Active Bosses & Elites ominous auras
  for (let i = 0; i < state.enemies.length; i++) {
    const e = state.enemies[i];
    if (e.state === 'dead' || e.mapId !== currentMap) continue;
    if (!e.isBoss && !e.isElite) continue;
    const sx = e.x + e.w * 0.5 - cameraX;
    const sy = e.y + e.h * 0.45 - cameraY;
    if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
    const [r, g, b] = getBossAuraColor(e.type);
    const p2 = Boolean(e.phase2Triggered);
    const pulse = 0.88 + Math.sin(time * (p2 ? 9.0 : 4.2) + i) * 0.12;
    lights.push({
      sx,
      sy,
      radius: (e.isBoss ? (p2 ? 116 : 88) : 58) * pulse,
      r,
      g,
      b,
      intensity: (e.isBoss ? (p2 ? 0.68 : 0.46) : 0.34) * pulse,
      bloom: Boolean(e.isBoss && p2),
    });
  }

  // Fire Trails
  if (state.fireTrails) {
    for (let i = 0; i < state.fireTrails.length; i++) {
      const f = state.fireTrails[i];
      if (f.mapId !== currentMap) continue;
      const sx = f.x + f.w * 0.5 - cameraX;
      const sy = f.y - 6 - cameraY;
      if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
      const lifeRatio = Math.min(1, f.life / Math.max(0.1, f.maxLife * 0.4));
      lights.push({
        sx,
        sy,
        radius: Math.max(36, f.w * 0.85),
        r: 255,
        g: 112,
        b: 38,
        intensity: 0.62 * lifeRatio,
      });
    }
  }

  // Active Projectiles (cap to 16 for perf)
  let projCount = 0;
  for (let i = 0; i < state.projectiles.length && projCount < 16; i++) {
    const p = state.projectiles[i];
    if (p.mapId !== currentMap) continue;
    const sx = p.x - cameraX;
    const sy = p.y - cameraY;
    if (sx < -60 || sx > viewW + 60 || sy < -60 || sy > viewH + 60) continue;
    const [r, g, b] = getProjectileLightColor(p.kind);
    lights.push({
      sx,
      sy,
      radius: 42,
      r,
      g,
      b,
      intensity: 0.54,
      bloom: true,
    });
    projCount++;
  }

  // Sky Lightning Pillars
  if (state.skyPillars) {
    for (let i = 0; i < state.skyPillars.length; i++) {
      const sp = state.skyPillars[i];
      if (sp.mapId !== currentMap) continue;
      const sx = sp.x - cameraX;
      const sy = (sp.yTop + sp.yBottom) * 0.5 - cameraY;
      if (sx < -margin || sx > viewW + margin) continue;
      const struck = sp.struck;
      lights.push({
        sx,
        sy,
        radius: struck ? 115 : 54,
        r: sp.acousticJade ? 96 : 152,
        g: sp.acousticJade ? 245 : 210,
        b: sp.acousticJade ? 215 : 255,
        intensity: struck ? 0.92 : 0.35,
        bloom: struck,
      });
    }
  }

  // Dynamic lights emitted by active pixelfx instances
  for (let i = 0; i < fxLights.length; i++) {
    const fl = fxLights[i];
    const sx = fl.x - cameraX;
    const sy = fl.y - cameraY;
    if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;
    const [r, g, b] = parseHexColor(fl.color);
    lights.push({
      sx,
      sy,
      radius: fl.radius,
      r,
      g,
      b,
      intensity: Math.min(1, fl.intensity),
      bloom: fl.intensity > 0.52,
    });
  }

  // 2. Offscreen Lightmap Pass (half-res, multiply composite)
  const lctx = lm.ctx;
  const scaleX = lm.lw / viewW;
  const scaleY = lm.lh / viewH;

  lctx.save();
  lctx.globalCompositeOperation = 'source-over';
  lctx.fillStyle = `rgb(${ambR}, ${ambG}, ${ambB})`;
  lctx.fillRect(0, 0, lm.lw, lm.lh);

  // Carve / illuminate soft radial pools into the lightmap
  lctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < lights.length; i++) {
    const l = lights[i];
    const lx = l.sx * scaleX;
    const ly = l.sy * scaleY;
    const lr = Math.max(4, l.radius * scaleX);
    const grad = lctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
    const a0 = Math.min(0.95, l.intensity * 0.82);
    const a1 = a0 * 0.36;
    grad.addColorStop(0, `rgba(${l.r}, ${l.g}, ${l.b}, ${a0.toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(${l.r}, ${l.g}, ${l.b}, ${a1.toFixed(3)})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    lctx.fillStyle = grad;
    lctx.beginPath();
    lctx.arc(lx, ly, lr, 0, Math.PI * 2);
    lctx.fill();
  }
  lctx.restore();

  // Multiply lightmap over the rendered world
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lm.canvas, 0, 0, viewW, viewH);
  ctx.restore();

  // 3. Volumetric God Rays / Light Shafts & Drifting Dust Motes (`lighter`)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rr = rayR;
  const rg = rayG;
  const rb = rayB;
  const raySpan = viewW + 160;
  for (let i = 0; i < basePreset.rayCount; i++) {
    const drift = ((i * 137 - cameraX * 0.16 + time * (4 + (i % 2) * 2)) % raySpan + raySpan) % raySpan - 80;
    const width = 28 + (i % 3) * 14;
    const sway = Math.sin(time * 0.45 + i * 1.9) * 8;
    const topX = drift + sway;
    const slant = Math.tan(basePreset.rayAngle) * viewH;
    const pulse = 0.72 + Math.sin(time * 0.7 + i * 2.3) * 0.28;
    const alpha = basePreset.rayIntensity * pulse;

    const rayGrad = ctx.createLinearGradient(topX, 0, topX - slant * 0.4, viewH * 0.92);
    rayGrad.addColorStop(0, `rgba(${rr}, ${rg}, ${rb}, ${(alpha * 1.15).toFixed(3)})`);
    rayGrad.addColorStop(0.55, `rgba(${rr}, ${rg}, ${rb}, ${(alpha * 0.55).toFixed(3)})`);
    rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(topX, -8);
    ctx.lineTo(topX + width, -8);
    ctx.lineTo(topX + width - slant, viewH + 8);
    ctx.lineTo(topX - slant * 0.85, viewH + 8);
    ctx.closePath();
    ctx.fill();
  }

  // Floating dust motes / embers catching the shafts
  ctx.fillStyle = moteColor;
  for (let i = 0; i < 14; i++) {
    const mx =
      (((i * 67 + Math.sin(time * 0.9 + i * 1.4) * 16 - cameraX * 0.25) % viewW) + viewW) % viewW;
    const speed = 7 + (i % 4) * 3.5;
    const my = basePreset.moteRising
      ? viewH - (((time * speed + i * 43) % (viewH + 16)) - 8)
      : ((time * speed + i * 43) % (viewH + 16)) - 8;
    const sz = i % 4 === 0 ? 2 : 1;
    ctx.fillRect(Math.round(mx), Math.round(my), sz, sz);
  }

  // 4. Additive Bloom & Rim Glow Pass (`lighter`)
  for (let i = 0; i < lights.length; i++) {
    const l = lights[i];
    if (!l.bloom) continue;
    const br = l.radius * 0.55;
    const bGrad = ctx.createRadialGradient(l.sx, l.sy, 0, l.sx, l.sy, br);
    const ba = Math.min(0.32, l.intensity * 0.24);
    bGrad.addColorStop(0, `rgba(${l.r}, ${l.g}, ${l.b}, ${ba.toFixed(3)})`);
    bGrad.addColorStop(0.5, `rgba(${l.r}, ${l.g}, ${l.b}, ${(ba * 0.3).toFixed(3)})`);
    bGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(l.sx, l.sy, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // Deflect / Perfect-Dodge radiant rim halo around player
  if (state.deflectFlashTimer > 0) {
    const a = Math.min(0.45, state.deflectFlashTimer * 3.2);
    const g = ctx.createRadialGradient(px, py, 2, px, py, 64);
    g.addColorStop(0, `rgba(255, 232, 138, ${a.toFixed(3)})`);
    g.addColorStop(1, 'rgba(255, 190, 60, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, 64, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.perfectDodgeFlashTimer > 0) {
    const a = Math.min(0.38, state.perfectDodgeFlashTimer * 2.8);
    const g = ctx.createRadialGradient(px, py, 2, px, py, 56);
    g.addColorStop(0, `rgba(186, 234, 255, ${a.toFixed(3)})`);
    g.addColorStop(1, 'rgba(120, 200, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, 56, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 5. Subtle Blasphemous Cinematic Vignette & Ground Mist Band
  ctx.save();
  // Bottom ground mist band
  const mistGrad = ctx.createLinearGradient(0, viewH * 0.72, 0, viewH);
  mistGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  mistGrad.addColorStop(1, basePreset.mistColor);
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, viewH * 0.72, viewW, viewH * 0.28 + 2);

  // Subtle corner vignette
  const cx = viewW * 0.5;
  const cy = viewH * 0.48;
  const outerR = Math.hypot(cx, cy) * 1.08;
  const vigGrad = ctx.createRadialGradient(cx, cy, outerR * 0.52, cx, cy, outerR);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(1, `rgba(4, 2, 8, ${basePreset.vignetteAlpha.toFixed(3)})`);
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, viewW, viewH);
  ctx.restore();
}

import {
  ACT2_BAO_QUYEN_X,
  ACT2_BLACKSMITH_X,
  ACT2_EXIT_GATE_X,
  ACT2_MINH_DUC_X,
  ACT2_MUSICIAN_X,
  ACT2_SANCTUARY_START_X,
  ACT2_SHRINE_SUOI_REU_X,
  ACT2_SHRINE_X,
  ACT2_SPAWN_X,
  ACT2_TAOIST_X,
  ACT2_VALLEY_START_X,
  ACT2_Z2_BELL_CHAIN_X,
  ACT2_Z2_BELL_CHAIN_Y,
  ACT2_Z2_DRAWBRIDGE_PLATFORM,
  ACT2_Z2_DRY_GROUND_Y,
  ACT2_Z2_EXIT_PORTAL_X,
  ACT2_Z2_FERRYMAN_X,
  ACT2_Z2_FERRYMAN_Y,
  ACT2_Z2_RIVERBED_Y,
  ACT2_Z2_SEALED_DOCK_X,
  ACT2_Z2_SHRINE1_X,
  ACT2_Z2_SHRINE2_X,
  ACT2_Z2_SHRINE2_Y,
  ACT2_Z2_SLUICE_GATE_X,
  ACT2_Z2_WATER_SURFACE_Y,
  ACT2_Z2_WIDTH,
  ACT2_Z2_WINCH_X,
  ACT2_Z3_ARENA_FLOOR_Y,
  ACT2_Z3_ARENA_LEFT_PILLAR,
  ACT2_Z3_ARENA_LEFT_X,
  ACT2_Z3_ARENA_RIGHT_PILLAR,
  ACT2_Z3_ARENA_RIGHT_X,
  ACT2_Z3_BOSS_THRONE_X,
  ACT2_Z3_DAN_DA_X,
  ACT2_Z3_DRAGON_ARCH_X,
  ACT2_Z3_DRY_DECK_Y,
  ACT2_Z3_EXIT_GATE_X,
  ACT2_Z3_SHORTCUT_WINCH_X,
  ACT2_Z3_SHORTCUT_WINCH_Y,
  ACT2_Z3_SHRINE1_X,
  ACT2_Z3_SHRINE2_X,
  ACT2_Z3_SHRINE2_Y,
  ACT2_Z3_SHRINE3_X,
  ACT2_Z3_STAKES,
  ACT2_Z3_SWAMP_FLOOR_Y,
  ACT2_Z3_WATER_SURFACE_Y,
  ACT2_Z3_WIDTH,
  ACT2_Z4_ARENA_LEFT_X,
  ACT2_Z4_ARENA_RIGHT_X,
  ACT2_Z4_ASH_BEDS,
  ACT2_Z4_BAO_QUYEN_X,
  ACT2_Z4_BAO_QUYEN_Y,
  ACT2_Z4_BELL_ALTAR_X,
  ACT2_Z4_BELL_LOCATIONS,
  ACT2_Z4_BURNABLE_WALL_X,
  ACT2_Z4_EXIT_GATE_X,
  ACT2_Z4_FLOOR_Y,
  ACT2_Z4_HOLLOW_REAR_X,
  ACT2_Z4_LOWER_FLOOR_Y,
  ACT2_Z4_MINIBOSS_LEFT_X,
  ACT2_Z4_MINIBOSS_RIGHT_X,
  ACT2_Z4_NGOC_BOI_X,
  ACT2_Z4_ROOT_TRAPS,
  ACT2_Z4_SHORTCUT_X,
  ACT2_Z4_SHORTCUT_Y,
  ACT2_Z4_SHRINE_KEEPER_X,
  ACT2_Z4_SHRINE1_X,
  ACT2_Z4_SHRINE2_X,
  ACT2_Z4_SHRINE3_X,
  ACT2_Z4_STAGE2_X,
  ACT2_Z4_STAGE3_X,
  ACT2_Z4_STAGE4_X,
  ACT2_Z4_TOMB_ENTRANCE_X,
  ACT2_Z4_WATER_CHANNEL_X,
  ACT2_Z4_WATER_CHANNEL_Y,
  ACT2_Z4_WATER_WALL_X,
  ACT2_Z4_WIDTH,
  ALTAR_X,
  BRIDGE_GATE_X,
  BRIDGE_UPPER_Y,
  CRYPT_FLOOR_Y,
  CRYPT_HEIGHT,
  CRYPT_MUD_ZONES,
  CRYPT_WIDTH,
  DIEN_PHAN_XET_SHRINE_X,
  DOORWAYS,
  ENEMY_DEATH_COLLAPSE_SEC,
  ENEMY_DEATH_DURATION_SEC,
  FOG_GATE_LEFT_X,
  FOG_GATE_RIGHT_X,
  GATE_X,
  getLanternsForMap,
  getPlatformsForMap,
  GROUND_Y,
  HAC_THUY_ZONES,
  KNIGHT_NPC_X,
  KNIGHT_NPC_Y,
  LAVA_ZONES,
  LIGHTNING_HAZARDS,
  MO_CO_ARENA_LEFT_X,
  MO_CO_ARENA_RIGHT_X,
  MO_CO_CROSSBOW_TRAPS,
  MO_CO_FLOOR_Y,
  MO_CO_KHAC_MINH_X,
  MO_CO_RETURN_X,
  MO_CO_SHRINE_X,
  MO_CO_WIDTH,
  MUD_ZONES,
  NAM_THIEN_ARENA_Y,
  NAM_THIEN_GATE_X,
  NAM_THIEN_PORTAL_X,
  OLD_MAN_NPC_X,
  PIT2_LEVER_X,
  PIT2_LEVER_Y,
  POETRY_STATUE_X,
  PORTAL_X,
  PORTAL_ZONE3_X,
  SHRINE_X,
  SHRINE2_X,
  SHRINE3_X,
  SHRINE3_Y,
  THACH_CAM_ARENA_LEFT_X,
  THACH_CAM_ARENA_RIGHT_X,
  THACH_CAM_FLOOR_Y,
  THACH_CAM_RETURN_X,
  THACH_CAM_SHRINE_X,
  THACH_CAM_WIDTH,
  UPPER_BRIDGE_GATE_X,
  VIRTUAL_HEIGHT,
  VIRTUAL_WIDTH,
  WATCHTOWER_HEIGHT,
  WATCHTOWER_LEVER_X,
  WATCHTOWER_LEVER_Y,
  WATCHTOWER_WIDTH,
  ZONE3_FOG_LEFT_X,
  ZONE3_FOG_RIGHT_X,
} from './constants';
import {
  ACT2_Z5_ACT3_GATE_X,
  ACT2_Z5_ARENA_LEFT_X,
  ACT2_Z5_ARENA_RIGHT_X,
  ACT2_Z5_BIA_DA_X,
  ACT2_Z5_BOSS_X,
  ACT2_Z5_FOG_GATE_X,
  ACT2_Z5_FOOT_Y,
  ACT2_Z5_MINIBOSS_LEFT_X,
  ACT2_Z5_MINIBOSS_RIGHT_X,
  ACT2_Z5_MINIBOSS_Y,
  ACT2_Z5_SHORTCUT_GATE_X,
  ACT2_Z5_SHORTCUT_RETURN_X,
  ACT2_Z5_SHRINE1_X,
  ACT2_Z5_SHRINE2_X,
  ACT2_Z5_SHRINE2_Y,
  ACT2_Z5_SUMMIT_Y,
  getAct2Z5BaseY,
} from './data/act2WorldData';
import {
  ACT3_DUC_TRI_X,
  ACT3_HUY_HOANG_X,
  ACT3_MINH_DUC_X,
  ACT3_Z1_EXIT_GATE_X,
  ACT3_Z1_HUB_FLOOR_Y,
  ACT3_Z1_PLATFORMS,
  ACT3_Z1_SHRINE_X,
  ACT3_Z2_COLOA_GATE_X,
  ACT3_Z2_FLOOR_Y,
  ACT3_Z2_MINIBOSS1_LEFT_X,
  ACT3_Z2_MINIBOSS1_RIGHT_X,
  ACT3_Z2_MINIBOSS2_LEFT_X,
  ACT3_Z2_MINIBOSS2_RIGHT_X,
  ACT3_Z2_PLATFORMS,
  ACT3_Z2_SHRINE1_X,
  ACT3_Z2_SHRINE2_X,
} from './data/act3WorldData';
import {
  drawKhacMinhRemains,
  drawSummonCompanion,
  drawSummonSign,
  renderBaoQuyenNpcRig,
  renderBlacksmithNpcRig,
  renderChuXichViemRig,
  renderCungThuLuaDenRig,
  renderCungThuRig,
  renderDaoSiNpcRig,
  renderFerrymanNpcRig,
  renderGiaoLongConRig,
  renderHuyetMaRig,
  renderLinhGacLangMoRig,
  renderLinhThuyBinhRig,
  renderLyThietYRig,
  renderMacThanhAmNpcRig,
  renderMacThanhAmRig,
  renderManhBaRig,
  renderMinhDucNpcRig,
  renderMocTinhKhoHeoRig,
  renderMocTinhRig,
  renderMocVuongRig,
  renderOanHonKiemSiRig,
  renderPhuThuySuongMuRig,
  renderPlayerRig,
  renderQuySaiRig,
  renderShrineKeeperNpcRig,
  renderTanBinhHoaNgucRig,
  renderTanBinhRig,
  renderThachLinhRig,
  renderThuyQuyRig,
  renderThuyTinhRig,
  renderTranHacThuyRig,
  renderTuongDamTauRig,
  renderVongHonRig,
  renderXaThuNgonCocRig,
  renderYeuCayGaiDocRig,
} from './pixelRigRenderer';
import { hasAct1BossRig, renderAct1BossHumanoid } from './rig/bossAct1Rigs';
import { hasAct2BossRig, renderAct2BossHumanoid } from './rig/bossAct2Rigs';
import {
  hasAct3BossRig,
  renderAct3BossHumanoid,
  renderDucTriNpc,
  renderHuyHoangNpc,
} from './rig/bossAct3Rigs';
import { renderMinhDucHumanoid } from './rig/minhDucRig';
import { hasBlasphemousEnemyRig, renderBlasphemousEnemy } from './rig/enemyHumanoidRigs';
import { drawDetailedItemIcon } from './assets/itemIcons';
import {
  drawZoneEnvironmentalDetails,
  renderAct3Zone1PlatformAccents,
  renderAct3Zone1WorldDetails,
  renderAct3Zone2PlatformAccents,
  renderAct3Zone2WorldDetails,
  renderZone5PlatformAccents,
  renderZone5WorldDetails,
} from './assets/worldDetails';
import { renderBlasphemousBackdrop } from './blasphemousBackdrops';
import {
  drawArmorRimHighlight,
  drawFlowingBannerOrCape,
  drawGlowingEye,
  drawGroundedShadow,
  drawSpectralAura,
  drawWeaponSmearArc,
} from './rigEnhancer';
import { renderEmberwickLighting } from './emberwickLighting';
import { vfxManager } from './vfx';
import {
  drawPixelFireTrails,
  drawPixelProjectiles,
  drawPixelSkyLightningPillars,
} from './vfx/projectileVfx';
import { BakedSpriteSet, SpriteAtlas } from './spriteBaker';
import { SummonCompanionEntity, SummonSignView } from './summonSystem';
import { OAN_HON_SPRITES } from './spriteDataEnemies';
import {
  DIEM_LA_SPRITE,
  PROP_ALTAR_EMPTY,
  PROP_ALTAR_WITH_BLADE,
  PROP_BI_NGAN,
  PROP_CHEST_CLOSED,
  PROP_CHEST_OPEN,
  PROP_LENH_BAI,
  PROP_SHRINE_CENSER,
  PROP_SILK_LANTERN,
  PROP_STONE_LANTERN,
} from './spriteDataWorld';
import {
  Doorway,
  DroppedSouls,
  EnemyEntity,
  FireTrailHazard,
  KnightQuestState,
  MapId,
  Platform,
  PlayerState,
  Projectile,
  SkyLightningPillar,
  SoulOrb,
  SpiritLantern,
  WaterRipple,
  WeaponShockBurst,
  WorldItem,
} from './types';

export interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  kind: 'blood' | 'spark' | 'ash' | 'ember' | 'mud' | 'dust' | 'spirit';
}

export interface FloatingText {
  active: boolean;
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface Afterimage {
  active: boolean;
  x: number;
  y: number;
  facing: 1 | -1;
  life: number;
  maxLife: number;
  tone: 'crimson' | 'silver';
}

export interface RenderContextState {
  time: number;
  currentMap: MapId;
  cameraX: number;
  cameraY: number;
  cameraZoom?: number;
  cutsceneShockwaveTimer?: number;
  shakeX: number;
  shakeY: number;
  gateOpenProgress: number;
  bridgeGateOpenProgress: number;
  upperBridgeGateOpenProgress: number;
  namThienGateOpenProgress: number;
  watchtowerLeverPulled: boolean;
  pit2LeverPulled: boolean;
  shrineLit: boolean;
  shrineWaveTimer: number;
  shrine2Lit: boolean;
  shrine2WaveTimer: number;
  shrine3Lit: boolean;
  shrine3WaveTimer: number;
  shrineDienPhanXetLit?: boolean;
  shrineDienPhanXetWaveTimer?: number;
  shrineSuoiReuLit?: boolean;
  shrineSuoiReuWaveTimer?: number;
  shrineTanVienLit?: boolean;
  shrineTanVienWaveTimer?: number;
  shrineDauDeLit?: boolean;
  shrineDauDeWaveTimer?: number;
  shrineDinhNgapNuocLit?: boolean;
  shrineDinhNgapNuocWaveTimer?: number;
  tramThuyDrawbridgeDropped?: boolean;
  tramThuySluiceOpen?: boolean;
  tramThuySluiceProgress?: number;
  shrineBenCocLit?: boolean;
  shrineBenCocWaveTimer?: number;
  shrineRungDuocLit?: boolean;
  shrineRungDuocWaveTimer?: number;
  shrineThuyCungLit?: boolean;
  shrineThuyCungWaveTimer?: number;
  shrineThachCamLit?: boolean;
  shrineThachCamWaveTimer?: number;
  shrineBiaRungChayLit?: boolean;
  shrineBiaRungChayWaveTimer?: number;
  shrineThungLungTroLit?: boolean;
  shrineThungLungTroWaveTimer?: number;
  shrineRungThiengLit?: boolean;
  shrineRungThiengWaveTimer?: number;
  rungThiengShortcutDropped?: boolean;
  chuXichViemDefeated?: boolean;
  chuXichViemFogGatesActive?: boolean;
  mocVuongDefeated?: boolean;
  mocVuongFogGatesActive?: boolean;
  mocVuongPhase2?: boolean;
  shrineEmergeTimers?: Record<string, number>;
  z4ShrineKeeperState?: KnightQuestState;
  z4WaterChannelOpened?: boolean;
  z4WaterfallTimer?: number;
  z4BurnableWallBroken?: boolean;
  z4BurnableWallHp?: number;
  z4EmberGaleTimer?: number;
  z4GaleTelegraphs?: Array<{ x: number; telegraph: number; spawned: boolean }>;
  z4OilJars?: Array<{ id: string; x: number; y: number; broken: boolean }>;
  z4RootSnareTimer?: number;
  shrineMoCoLit?: boolean;
  shrineMoCoWaveTimer?: number;
  lyThietYDefeated?: boolean;
  lyThietYFogGatesActive?: boolean;
  z4TombWallBroken?: boolean;
  z4BaoQuyenState?: KnightQuestState;
  minhDucCompanionAccepted?: boolean;
  z4HasKhacMinhRelics?: boolean;
  z4BellsCleared?: [boolean, boolean, boolean];
  z4BellRewardClaimed?: boolean;
  thachCamDongUnsealed?: boolean;
  macThanhAmDefeated?: boolean;
  thachCamFogGatesActive?: boolean;
  bachDangShortcutDropped?: boolean;
  thuyTinhDefeated?: boolean;
  thuyTinhFogGatesActive?: boolean;
  platforms?: Platform[];
  z5ShortcutUnlocked?: boolean;
  shrineChanDocTanVienLit?: boolean;
  shrineChanDocTanVienWaveTimer?: number;
  shrineThemCoDienLit?: boolean;
  shrineThemCoDienWaveTimer?: number;
  hacThachDefeated?: boolean;
  hacThachFogGatesActive?: boolean;
  sonTinhDefeated?: boolean;
  sonTinhFogGatesActive?: boolean;
  shrineDauThonLit?: boolean;
  shrineDauThonWaveTimer?: number;
  shrineNgoaiViLit?: boolean;
  shrineNgoaiViWaveTimer?: number;
  shrinePhaoDaiLit?: boolean;
  shrinePhaoDaiWaveTimer?: number;
  doiTruongHoaMaiDefeated?: boolean;
  doiTruongFogGatesActive?: boolean;
  thietGiapThuThanhDefeated?: boolean;
  thietGiapFogGatesActive?: boolean;
  ducTriQuestState?: KnightQuestState;
  huyHoangQuestState?: KnightQuestState;
  leThanhHaDuelWon?: boolean;
  hasCongThanhCoKey?: boolean;
  congThanhCoUnlocked?: boolean;
  coloaUnlocked?: boolean;
  act3Entered?: boolean;
  arenaWaterElectrifiedTimer?: number;
  ferrymanMet?: boolean;
  daoSiMet?: boolean;
  skyRiftAlpha?: number;
  fogGatesActive: boolean;
  zone3FogGatesActive: boolean;
  manhBaDefeated: boolean;
  duoBossDefeated: boolean;
  huyetMaDefeated?: boolean;
  knightQuestState?: KnightQuestState;
  oldManMet?: boolean;
  fireTrails?: FireTrailHazard[];
  skyPillars?: SkyLightningPillar[];
  weaponShockBursts?: WeaponShockBurst[];
  droppedSouls: DroppedSouls | null;
  ghostLanternCooldowns: Map<string, number>;
  bellSwingPhases: Map<string, number>;
  projectiles: Projectile[];
  soulOrbs: SoulOrb[];
  nearestLantern: SpiritLantern | null;
  nearestDoorway: Doorway | null;
  deflectFlashTimer: number;
  perfectDodgeFlashTimer: number;
  player: PlayerState;
  enemies: EnemyEntity[];
  items: WorldItem[];
  particles: Particle[];
  waterRipples?: WaterRipple[];
  floatingTexts: FloatingText[];
  afterimages: Afterimage[];
  summonSigns?: SummonSignView[];
  activeCompanion?: SummonCompanionEntity | null;
}

// Singleton offscreen baked SpriteAtlas (baked once on first render)
let atlasInstance: SpriteAtlas | null = null;
let cachedSkyGrad: CanvasGradient | null = null;

function getAtlas(): SpriteAtlas {
  if (atlasInstance) return atlasInstance;
  const atlas = new SpriteAtlas();

  for (const [key, spec] of Object.entries(OAN_HON_SPRITES)) {
    atlas.register(`oan_hon_${key}`, spec);
  }

  atlas.register('diem_la', DIEM_LA_SPRITE);
  atlas.register('prop_altar_blade', PROP_ALTAR_WITH_BLADE);
  atlas.register('prop_altar_empty', PROP_ALTAR_EMPTY);
  atlas.register('prop_lenh_bai', PROP_LENH_BAI);
  atlas.register('prop_chest_closed', PROP_CHEST_CLOSED);
  atlas.register('prop_chest_open', PROP_CHEST_OPEN);
  atlas.register('prop_shrine', PROP_SHRINE_CENSER);
  atlas.register('prop_stone_lantern', PROP_STONE_LANTERN);
  atlas.register('prop_silk_lantern', PROP_SILK_LANTERN);
  atlas.register('prop_bi_ngan', PROP_BI_NGAN);

  // Pre-baked circular Bayer-dithered pixel halos (ZERO square boxes, ZERO per-frame gradients!)
  atlas.registerHalo('halo_moon', 44, 186, 34, 44, 0.34);
  atlas.registerHalo('halo_diemla', 84, 152, 22, 34, 0.25);
  atlas.registerHalo('halo_amber', 26, 255, 148, 56, 0.36);
  atlas.registerHalo('halo_crimson', 26, 232, 54, 46, 0.38);
  atlas.registerHalo('halo_gold', 20, 248, 204, 86, 0.44);
  atlas.registerHalo('halo_shrine', 54, 245, 92, 42, 0.45);
  atlas.registerHalo('halo_windup', 16, 255, 108, 44, 0.65);
  atlas.registerHalo('halo_buff_red', 19, 225, 42, 48, 0.28);
  atlas.registerHalo('halo_buff_blue', 19, 110, 168, 212, 0.28);
  atlas.registerHalo('halo_buff_ash', 19, 232, 216, 186, 0.28);
  atlas.registerHalo('halo_jade', 24, 68, 226, 148, 0.38);
  atlas.registerHalo('halo_violet', 20, 184, 96, 255, 0.45);
  atlas.registerHalo('halo_soul', 14, 108, 232, 255, 0.52);

  atlasInstance = atlas;
  return atlas;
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
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

// Crisp circular pre-baked Bayer-dithered light stamp
function drawHalo(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  key: string,
  cx: number,
  cy: number,
  scale = 1,
  alpha = 1,
) {
  const img = atlas.getHalo(key);
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  if (alpha < 0.99) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.drawImage(img, Math.round(cx - w / 2), Math.round(cy - h / 2), w, h);
    ctx.restore();
  } else {
    ctx.drawImage(img, Math.round(cx - w / 2), Math.round(cy - h / 2), w, h);
  }
}

function drawBaked(
  ctx: CanvasRenderingContext2D,
  sprite: BakedSpriteSet,
  x: number,
  y: number,
  scale = 1,
  facing: 1 | -1 = 1,
  variant: 'normal' | 'flash' | 'ghost' = 'normal',
) {
  const img =
    variant === 'flash'
      ? facing === 1
        ? sprite.flashRight
        : sprite.flashLeft
      : variant === 'ghost'
        ? facing === 1
          ? sprite.crimsonGhostRight
          : sprite.crimsonGhostLeft
        : facing === 1
          ? sprite.right
          : sprite.left;

  ctx.drawImage(
    img,
    Math.round(x),
    Math.round(y),
    Math.round(sprite.width * scale),
    Math.round(sprite.height * scale),
  );
}

// Helper for authentic East-Asian curved upturned tiled roof eaves
function drawCurvedPagodaRoof(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  baseY: number,
  spanW: number,
  roofH: number,
  darkTile: string,
  midTile: string,
  ridgeColor: string,
) {
  const half = Math.floor(spanW / 2);
  // Central stepped ridge & sloping tiled eaves
  for (let row = 0; row < roofH; row++) {
    const t = row / Math.max(1, roofH - 1);
    const w = Math.floor(spanW * (0.64 + t * 0.36));
    const rx = Math.floor(centerX - w / 2);
    px(ctx, rx, baseY - roofH + row, w, 1, row === 0 ? ridgeColor : row % 2 === 0 ? midTile : darkTile);
  }
  // Curved upturned wingtips (đao mái cổ Việt - Á) on left and right
  for (let i = 0; i < 6; i++) {
    const lift = Math.floor((i * i) / 5);
    px(ctx, centerX - half - i, baseY - 2 - lift, 2, 3, i > 3 ? ridgeColor : midTile);
    px(ctx, centerX + half + i - 2, baseY - 2 - lift, 2, 3, i > 3 ? ridgeColor : midTile);
  }
  // Vertical ribbed roof tile furrows
  for (let tx = centerX - half + 6; tx <= centerX + half - 6; tx += 7) {
    px(ctx, tx, baseY - roofH + 2, 1, roofH - 2, '#0d080c');
    px(ctx, tx + 1, baseY - roofH + 2, 1, roofH - 3, ridgeColor);
  }
}

export function renderWorld(ctx: CanvasRenderingContext2D, state: RenderContextState) {
  ctx.imageSmoothingEnabled = false;
  const atlas = getAtlas();
  const { time, currentMap, cameraX, cameraY, shakeX, shakeY } = state;
  const zoom = state.cameraZoom ?? 1;

  ctx.save();
  // Native 960x540 buffer scaled 2x over 480x270 world units -> exact 2x/3x integer pixel art!
  ctx.scale(2, 2);
  if (zoom > 1.001) {
    const focalX = VIRTUAL_WIDTH * 0.42;
    const focalY = VIRTUAL_HEIGHT * 0.64;
    ctx.translate(focalX, focalY);
    ctx.scale(zoom, zoom);
    ctx.translate(-focalX, -focalY);
  }
  ctx.translate(Math.round(shakeX), Math.round(shakeY));

  // Blasphemous × Emberwick gothic Vietnamese multi-layer parallax backdrops for every zone
  renderBlasphemousBackdrop(ctx, state, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

  // --- WORLD SPACE (1.0x cameraX & cameraY) ---
  ctx.save();
  ctx.translate(-Math.round(cameraX), -Math.round(cameraY));

  if (currentMap === 'main') {
    // Zone-specific East-Asian architecture, lanterns, gnarled willows, Bỉ Ngạn carpet & Cầu Nại Hà piers
    drawZoneArchitecture(ctx, atlas, cameraX, time, state);
  } else if (currentMap === 'act2_tan_vien') {
    drawAct2WorldArchitecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act2_tram_thuy') {
    // Pass 1 (Behind architecture, dry dikes & entities): Single continuous deep Hắc Thủy water layer spanning bottom of Zone 2
    drawHacThuyBackLayer(ctx, cameraX, cameraY, time);
    drawAct2Zone2Architecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act2_bach_dang') {
    // Pass 1 (Behind architecture, dry decks & entities): Continuous bottom-anchored Hắc Thủy + Bạch Đằng stakes, warships, mangroves & Thủy Cung
    drawAct2Zone3BackWater(ctx, cameraX, cameraY, time);
    drawAct2Zone3Architecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act2_thach_cam_dong') {
    drawThachCamDongArchitecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act2_rung_thieng') {
    drawAct2Zone4Architecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act2_mo_co') {
    drawMoCoArchitecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act2_dinh_tan_vien') {
    drawZone5Architecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'act3_thon_nho') {
    drawAct3Zone1Architecture(ctx, atlas, cameraX, time, state);
  } else if (currentMap === 'act3_ngoai_vi') {
    drawAct3Zone2Architecture(ctx, atlas, cameraX, time, state);
  } else if (currentMap === 'watchtower') {
    drawWatchtowerInterior(ctx, atlas, cameraX, cameraY, state.watchtowerLeverPulled, time);
  } else {
    drawCryptInterior(ctx, atlas, cameraX, cameraY, time);
  }

  // Stone Flagstones, Raised Dry Dikes, Sunken Riverbeds, Broken Tiered Platforms & Sub-Map Ledges
  drawPlatforms(
    ctx,
    currentMap,
    cameraX,
    cameraY,
    Boolean(state.tramThuyDrawbridgeDropped),
    Boolean(state.bachDangShortcutDropped),
    Boolean(state.rungThiengShortcutDropped),
  );

  if (currentMap === 'act2_tram_thuy') {
    // Underwater moonlight caustic rays & mossy riverbed stones inside sunken channels
    drawHacThuyChannelDetails(ctx, cameraX, time);
  } else if (currentMap === 'act2_bach_dang' || currentMap === 'act2_thach_cam_dong') {
    if (state.skyPillars && state.skyPillars.length > 0) {
      drawPixelSkyLightningPillars(
        ctx,
        state.skyPillars.filter((p) => p.mapId === currentMap),
        cameraX,
        cameraY,
        VIRTUAL_WIDTH,
        VIRTUAL_HEIGHT,
        time,
      );
    }
  } else if (
    currentMap === 'act2_rung_thieng' ||
    currentMap === 'act2_mo_co' ||
    currentMap === 'act2_dinh_tan_vien'
  ) {
    if (state.fireTrails && state.fireTrails.length > 0) {
      drawPixelFireTrails(
        ctx,
        state.fireTrails.filter((t) => t.mapId === currentMap),
        cameraX,
        cameraY,
        VIRTUAL_WIDTH,
        VIRTUAL_HEIGHT,
        time,
      );
    }
    if (currentMap === 'act2_dinh_tan_vien' && state.skyPillars && state.skyPillars.length > 0) {
      drawPixelSkyLightningPillars(
        ctx,
        state.skyPillars.filter((p) => p.mapId === currentMap),
        cameraX,
        cameraY,
        VIRTUAL_WIDTH,
        VIRTUAL_HEIGHT,
        time,
      );
    }
  }

  if (currentMap === 'crypt') {
    // Sunken water/mud pools along Hầm Mộ Bỉ Ngạn catacomb floor
    drawMudZones(ctx, 'crypt', cameraX, time);
  }

  if (currentMap === 'main') {
    // Bubbling Vong Xuyên Black Mud Pools & Huyết Hỏa Địa Ngục Sông Lửa Âm Ti!
    drawMudZones(ctx, 'main', cameraX, time);
    drawLavaZones(ctx, atlas, cameraX, cameraY, time);
    if (state.fireTrails && state.fireTrails.length > 0) {
      drawPixelFireTrails(
        ctx,
        state.fireTrails.filter((t) => t.mapId === currentMap),
        cameraX,
        cameraY,
        VIRTUAL_WIDTH,
        VIRTUAL_HEIGHT,
        time,
      );
    }

    // Zone 3 Periodic Crimson-Violet Lightning Hazards & Mã Diện Anti-Air Sky Lightning Pillars
    drawLightningHazards(ctx, atlas, cameraX, cameraY, time);
    if (state.skyPillars && state.skyPillars.length > 0) {
      drawPixelSkyLightningPillars(
        ctx,
        state.skyPillars.filter((p) => p.mapId === currentMap),
        cameraX,
        cameraY,
        VIRTUAL_WIDTH,
        VIRTUAL_HEIGHT,
        time,
      );
    }

    // Zone 3 Pit 2 Lever (Cần Gạt Đèn Hồn — Đàn Tế Cổng Trời)
    drawPit2Lever(ctx, atlas, cameraX, cameraY, state.pit2LeverPulled, time);

    // NPC 1: Linh Hồn Kỵ Sĩ Vô Danh at Y: +1500 (Inferno Side Quest)
    drawKnightSpiritNpc(ctx, atlas, KNIGHT_NPC_X, KNIGHT_NPC_Y, state.knightQuestState ?? 'not_started', time);

    // NPC 2: Ông Lão Quét Lá bí ẩn tại bậc thềm Nam Thiên Môn sau khi Song Trùm gục ngã
    if (state.duoBossDefeated) {
      drawOldManNpc(ctx, atlas, OLD_MAN_NPC_X, NAM_THIEN_ARENA_Y, Boolean(state.oldManMet), time);
    }

    // Baked World Props: Stone Sword Altar, Iron/Jade Gates, 3x Lư Hương, Tam Quan & Radiant Nam Thiên Portal
    drawStoneAltar(ctx, atlas, state.player.hasDrawnBlade, time);
    drawIronGateAt(ctx, atlas, GATE_X, GROUND_Y, state.gateOpenProgress, time, 'crimson');
    drawIronGateAt(ctx, atlas, BRIDGE_GATE_X, GROUND_Y, state.bridgeGateOpenProgress, time, 'jade');
    drawIronGateAt(
      ctx,
      atlas,
      UPPER_BRIDGE_GATE_X,
      BRIDGE_UPPER_Y,
      state.upperBridgeGateOpenProgress,
      time,
      'crimson',
    );
    drawAncientPoetryStatue(ctx, atlas, POETRY_STATUE_X, SHRINE3_Y, time);
    drawIronGateAt(
      ctx,
      atlas,
      NAM_THIEN_GATE_X,
      SHRINE3_Y,
      state.namThienGateOpenProgress,
      time,
      'jade',
    );
    drawShrineAt(ctx, atlas, SHRINE_X, GROUND_Y, state.shrineLit, state.shrineWaveTimer, time);
    drawShrineAt(ctx, atlas, SHRINE2_X, GROUND_Y, state.shrine2Lit, state.shrine2WaveTimer, time);
    drawShrineAt(ctx, atlas, SHRINE3_X, SHRINE3_Y, state.shrine3Lit, state.shrine3WaveTimer, time);
    if (state.duoBossDefeated) {
      const emergeRem = state.shrineEmergeTimers?.dien_phan_xet ?? 0;
      const emergeProg = emergeRem > 0 ? Math.max(0, Math.min(1, 1 - emergeRem / 1.15)) : 1;
      drawShrineAt(
        ctx,
        atlas,
        DIEN_PHAN_XET_SHRINE_X,
        NAM_THIEN_ARENA_Y,
        Boolean(state.shrineDienPhanXetLit),
        state.shrineDienPhanXetWaveTimer ?? 0,
        time,
        emergeProg,
      );
    }
    drawTamQuanArch(ctx, PORTAL_X, GROUND_Y, time, false);
    drawTamQuanArch(ctx, PORTAL_ZONE3_X, GROUND_Y, time, !state.manhBaDefeated);
    drawNamThienRadiantPortal(ctx, atlas, NAM_THIEN_PORTAL_X, SHRINE3_Y, state.duoBossDefeated, time);

    // Swirling Arena Fog Gates during Mạnh Bà & Zone 3 Duo Boss fights
    if (state.fogGatesActive) {
      drawFogGate(ctx, FOG_GATE_LEFT_X, GROUND_Y, time, 'jade');
      drawFogGate(ctx, FOG_GATE_RIGHT_X, GROUND_Y, time, 'jade');
    }
    if (state.zone3FogGatesActive) {
      drawFogGate(ctx, ZONE3_FOG_LEFT_X, SHRINE3_Y, time, 'crimson');
      drawFogGate(ctx, ZONE3_FOG_RIGHT_X, SHRINE3_Y, time, 'crimson');
    }
  }

  // Dropped Soul Pile (Soulslike death recovery glow!)
  if (state.droppedSouls && state.droppedSouls.mapId === currentMap) {
    drawDroppedSouls(ctx, atlas, state.droppedSouls, time);
  }

  // Interactive Arched Stone Doorways connecting Main <-> Watchtower & Main <-> Crypt
  drawDoorways(ctx, atlas, currentMap, cameraX, cameraY, state.nearestDoorway, time);

  // Rich Act 1 & Act 2 Lore-Accurate Environmental Props (Hoa Bỉ Ngạn, Lúa Héo Quắt, Cọc Bạch Đằng, etc.)
  if (currentMap === 'act2_dinh_tan_vien') {
    const z5Platforms = state.platforms ?? getPlatformsForMap('act2_dinh_tan_vien');
    renderZone5WorldDetails(
      ctx,
      cameraX,
      cameraY,
      VIRTUAL_WIDTH,
      VIRTUAL_HEIGHT,
      time,
      Boolean(state.z5ShortcutUnlocked),
    );
    renderZone5PlatformAccents(ctx, z5Platforms, cameraX, cameraY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT, time);
  } else if (currentMap === 'act3_thon_nho') {
    const z1Platforms = state.platforms ?? ACT3_Z1_PLATFORMS;
    renderAct3Zone1WorldDetails(
      ctx,
      cameraX,
      cameraY,
      VIRTUAL_WIDTH,
      VIRTUAL_HEIGHT,
      time,
      Boolean(state.congThanhCoUnlocked ?? state.hasCongThanhCoKey),
    );
    renderAct3Zone1PlatformAccents(ctx, z1Platforms, cameraX, cameraY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT, time);
  } else if (currentMap === 'act3_ngoai_vi') {
    const z2Platforms = state.platforms ?? ACT3_Z2_PLATFORMS;
    renderAct3Zone2WorldDetails(
      ctx,
      cameraX,
      cameraY,
      VIRTUAL_WIDTH,
      VIRTUAL_HEIGHT,
      time,
      Boolean(state.coloaUnlocked ?? state.thietGiapThuThanhDefeated),
    );
    renderAct3Zone2PlatformAccents(ctx, z2Platforms, cameraX, cameraY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT, time);
  } else {
    drawZoneEnvironmentalDetails(ctx, state, cameraX, cameraY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT, time);
  }

  // World Items & Chests with Vertical Shimmering Light Beams (filtered by currentMap)
  drawWorldItems(ctx, atlas, currentMap, state.items, cameraX, cameraY, time);

  // Floating Spirit Lanterns (Red, Ghost, Swaying Bronze Bell) & World-space [F] Grapple Prompt
  drawSpiritLanterns(
    ctx,
    atlas,
    currentMap,
    cameraX,
    cameraY,
    state.nearestLantern,
    state.ghostLanternCooldowns,
    state.bellSwingPhases,
    state.pit2LeverPulled,
    time,
  );

  // Custom Pixel-Art VFX Back Layer (behind entities)
  vfxManager.render(ctx, cameraX, cameraY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT, 'back');

  // Act 3 Thôn Nhỏ Hub NPCs rendered AFTER platforms & village houses so they stand crisply grounded in foreground
  if (currentMap === 'act3_thon_nho') {
    drawAct3Zone1Npcs(ctx, atlas, cameraX, time, state);
  }

  // Procedural Skeletal Crimson Dash & Silver-White Perfect Dodge Afterimages
  for (let i = 0; i < state.afterimages.length; i++) {
    const a = state.afterimages[i];
    if (!a.active) continue;
    const isSilver = a.tone === 'silver';
    const alpha = Math.max(0, (a.life / a.maxLife) * (isSilver ? 0.85 : 0.56));
    ctx.save();
    ctx.globalAlpha = alpha;
    renderPlayerRig(
      ctx,
      {
        ...state.player,
        x: a.x,
        y: a.y,
        facing: a.facing,
        action: 'dash',
        scaleX: 1,
        scaleY: 1,
      },
      time,
      isSilver ? 'silver' : 'ghost',
    );
    ctx.restore();
  }

  // Procedural Skeletal Enemies filtered strictly by currentMap!
  for (const enemy of state.enemies) {
    if (enemy.state === 'dead' || enemy.mapId !== currentMap) continue;
    if (
      enemy.x + enemy.w < cameraX - 96 ||
      enemy.x > cameraX + VIRTUAL_WIDTH + 96 ||
      enemy.y + enemy.h < cameraY - 96 ||
      enemy.y > cameraY + VIRTUAL_HEIGHT + 96
    ) {
      continue;
    }
    drawEnemy(ctx, atlas, enemy, time);
  }

  // Spectral Grappling Chain (Móc Câu Âm Hồn) when swinging
  if (state.player.action === 'grapple') {
    drawGrappleChain(ctx, state.player, time);
  }

  // Glowing Golden-Jade Boss-Summon Signs etched onto the ground (Dấu Triệu Hồi Trợ Chiến)
  if (state.summonSigns && state.summonSigns.length > 0) {
    for (const sign of state.summonSigns) {
      if (sign.x < cameraX - 80 || sign.x > cameraX + VIRTUAL_WIDTH + 80) continue;
      drawSummonSign(ctx, sign.x, sign.floorY, time, sign.name, sign.highlighted);
    }
  }

  // Autonomous Summoned NPC Spirit Companion (Trợ Chiến Linh Thân)
  if (state.activeCompanion && state.activeCompanion.mapId === currentMap) {
    drawSummonCompanion(ctx, state.activeCompanion, time);
  }

  // Procedural 2D Skeletal Rig Protagonist (Vô Danh Kiếm Sĩ — 100% Side-Profile + Socketed Huyết Linh Đao)
  drawPlayer(ctx, atlas, state.player, time);

  // Zone 4 Entangling Root Trap (Bẫy Rễ Âm) coiling vines gripping the player's ankles
  if (currentMap === 'act2_rung_thieng' && (state.z4RootSnareTimer ?? 0) > 0) {
    const pxCenter = Math.round(state.player.x + state.player.w * 0.5);
    const pyFeet = Math.round(state.player.y + state.player.h);
    const writhing = Math.sin(time * 22) * 2.5;
    ctx.save();
    ctx.strokeStyle = '#1c0f0e';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(pxCenter - 10, pyFeet);
    ctx.quadraticCurveTo(pxCenter - 2 + writhing, pyFeet - 11, pxCenter + 8, pyFeet - 3);
    ctx.moveTo(pxCenter + 9, pyFeet);
    ctx.quadraticCurveTo(pxCenter - writhing, pyFeet - 13, pxCenter - 9, pyFeet - 4);
    ctx.stroke();
    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    px(ctx, pxCenter - 5, pyFeet - 9, 2, 2, '#f97316');
    px(ctx, pxCenter + 4, pyFeet - 7, 2, 2, '#fde047');
    ctx.restore();
  }

  // Opening Cutscene Crimson Shockwave Ring & Ignition Pillar when drawing Huyết Linh Đao
  if (currentMap === 'main' && (state.cutsceneShockwaveTimer ?? 0) > 0) {
    const sw = state.cutsceneShockwaveTimer ?? 0;
    const progress = Math.max(0, Math.min(1, 1 - sw / 1.15));
    const radius = 8 + progress * 145;
    const alpha = Math.max(0, 1 - progress);
    ctx.save();
    // Vertical crimson awakening beam
    if (progress < 0.7) {
      const beamAlpha = (1 - progress / 0.7) * 0.55;
      const beamW = Math.max(4, Math.round(28 * (1 - progress * 0.6)));
      ctx.globalAlpha = beamAlpha;
      ctx.fillStyle = '#d91e2e';
      ctx.fillRect(Math.round(ALTAR_X - beamW / 2), 0, beamW, GROUND_Y);
      ctx.fillStyle = '#ffd1a6';
      ctx.fillRect(Math.round(ALTAR_X - 3), 0, 6, GROUND_Y);
    }
    // Outer crimson shockwave ring
    ctx.globalAlpha = alpha * 0.9;
    ctx.strokeStyle = '#ff2a3c';
    ctx.lineWidth = Math.max(1.5, 6 * (1 - progress));
    ctx.beginPath();
    ctx.arc(ALTAR_X, GROUND_Y - 22, radius, 0, Math.PI * 2);
    ctx.stroke();
    // Inner golden-white core ring
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = '#ffe5b8';
    ctx.lineWidth = Math.max(1, 2.5 * (1 - progress));
    ctx.beginPath();
    ctx.arc(ALTAR_X, GROUND_Y - 22, radius * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Custom Pixel-Art VFX Projectiles (zero legacy geometric circles)
  drawPixelProjectiles(
    ctx,
    state.projectiles.filter((p) => p.mapId === currentMap),
    cameraX,
    cameraY,
    VIRTUAL_WIDTH,
    VIRTUAL_HEIGHT,
    time,
  );

  // Dark Souls-Style Physical Soul Orbs (Hồn Phách) arcing into player's waist pouch!
  drawSoulOrbs(ctx, atlas, state.soulOrbs, currentMap, time);

  // Boss Weapon Impact Shock Bursts (Song Phủ Lôi Ngục lightning bolt, Muôi Đồng emerald wave, Huyết Nha crimson wave)
  if (state.weaponShockBursts && state.weaponShockBursts.length > 0) {
    for (const burst of state.weaponShockBursts) {
      if (burst.mapId !== currentMap) continue;
      const progress = Math.max(0, Math.min(1, 1 - burst.life / Math.max(0.05, burst.maxLife)));
      const alpha = Math.max(0, 1 - progress);
      const r = 6 + progress * burst.radius;
      ctx.save();
      if (burst.kind === 'lightning') {
        // Localized sky-to-target crackling golden-violet lightning bolt
        if (progress < 0.72) {
          const boltAlpha = (1 - progress / 0.72);
          ctx.globalAlpha = boltAlpha * 0.92;
          const topY = burst.y - 125;
          const segments = 7;
          ctx.lineCap = 'round';
          // Outer abyssal-violet glow bolt
          ctx.strokeStyle = burst.primaryColor;
          ctx.lineWidth = Math.max(2, 6 * (1 - progress));
          ctx.beginPath();
          ctx.moveTo(burst.x, topY);
          for (let s = 1; s < segments; s++) {
            const frac = s / segments;
            const jag = Math.sin(time * 52 + s * 3.1 + burst.x * 0.1) * 9;
            ctx.lineTo(burst.x + jag, topY + frac * 125);
          }
          ctx.lineTo(burst.x, burst.y);
          ctx.stroke();

          // Inner bright golden-white lightning core
          ctx.strokeStyle = burst.secondaryColor;
          ctx.lineWidth = Math.max(1, 2.6 * (1 - progress));
          ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        // Expanding violet + gold ground shock rings
        ctx.globalAlpha = alpha * 0.9;
        ctx.strokeStyle = burst.primaryColor;
        ctx.lineWidth = Math.max(1.2, 3.5 * (1 - progress));
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.95;
        ctx.strokeStyle = burst.secondaryColor;
        ctx.lineWidth = Math.max(1, 2 * (1 - progress));
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // Emerald Vong Tình slow ring or Crimson lifesteal ring
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = burst.primaryColor;
        ctx.lineWidth = Math.max(1.2, 3.2 * (1 - progress));
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.7;
        ctx.strokeStyle = burst.secondaryColor;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(burst.x, burst.y, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Act 2 Zone 2 Pass 2 (IN FRONT OF submerged lower halves of player, enemies & pillars):
  // Elevated translucent Hắc Thủy volume + wave crest + reflections + lotus debris + ripples + Layer 4 foreground atmosphere
  if (currentMap === 'act2_tram_thuy') {
    drawHacThuyForegroundVolume(ctx, atlas, cameraX, cameraY, time, state.waterRipples ?? []);
    drawAct2Zone2ForegroundAtmosphere(ctx, atlas, cameraX, cameraY, time);
  } else if (currentMap === 'act2_bach_dang') {
    drawAct2Zone3ForegroundWater(
      ctx,
      atlas,
      cameraX,
      cameraY,
      time,
      state.waterRipples ?? [],
      state.arenaWaterElectrifiedTimer ?? 0,
    );
  }

  // Custom Pixel-Art VFX Front Layer (in front of entities)
  vfxManager.render(ctx, cameraX, cameraY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT, 'front');

  // Pooled World Particles
  for (let i = 0; i < state.particles.length; i++) {
    const p = state.particles[i];
    if (!p.active) continue;
    if (
      p.x < cameraX - 24 ||
      p.x > cameraX + VIRTUAL_WIDTH + 24 ||
      p.y < cameraY - 24 ||
      p.y > cameraY + VIRTUAL_HEIGHT + 24
    ) {
      continue;
    }
    const alpha = Math.min(1, p.life / Math.max(0.05, p.maxLife * 0.6));
    ctx.globalAlpha = alpha;
    px(ctx, p.x, p.y, p.size, p.size, p.color);
  }
  ctx.globalAlpha = 1;

  // Floating Combat Callouts
  ctx.font = 'bold 8px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  for (let i = 0; i < state.floatingTexts.length; i++) {
    const ft = state.floatingTexts[i];
    if (!ft.active) continue;
    const alpha = Math.min(1, ft.life / Math.max(0.1, ft.maxLife * 0.5));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#080507';
    ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
  }
  ctx.globalAlpha = 1;

  ctx.restore(); // end world space

  // Emberwick-Style 2D Lighting, Volumetric God Rays, Bloom & Cinematic Vignette
  renderEmberwickLighting(
    ctx,
    state,
    VIRTUAL_WIDTH,
    VIRTUAL_HEIGHT,
    vfxManager.getActiveLights(),
  );

  // 5. Foreground Low Mist & Dramatic Screen Flashes
  if (currentMap === 'main') {
    drawMistBand(ctx, cameraX * 1.15 + time * 9, time, 234, 'rgba(22, 12, 16, 0.3)');
  } else if (currentMap === 'crypt') {
    drawMistBand(ctx, cameraX * 0.8 + time * 5, time, 236, 'rgba(14, 34, 28, 0.36)');
  } else if (currentMap === 'act2_tan_vien') {
    drawMistBand(ctx, cameraX * 0.75 + time * 6, time, 238, 'rgba(20, 61, 40, 0.24)');
  } else if (currentMap === 'act2_rung_thieng') {
    drawMistBand(ctx, cameraX * 0.9 + time * 14, time, 238, 'rgba(68, 22, 14, 0.3)');
    if ((state.z4EmberGaleTimer ?? 0) > 0) {
      const galePulse = Math.min(1, (state.z4EmberGaleTimer ?? 0) / 0.8);
      ctx.save();
      ctx.fillStyle = `rgba(180, 48, 16, ${(0.1 * galePulse).toFixed(3)})`;
      ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);
      for (let i = 0; i < 24; i++) {
        const sx =
          ((VIRTUAL_WIDTH - ((time * (260 + (i % 4) * 55) + i * 73) % (VIRTUAL_WIDTH + 140))) +
            VIRTUAL_WIDTH +
            140) %
            (VIRTUAL_WIDTH + 140) -
          70;
        const sy = ((i * 39 + time * (46 + (i % 3) * 18)) % (VIRTUAL_HEIGHT + 24)) - 12;
        const len = 18 + (i % 4) * 10;
        ctx.strokeStyle = i % 3 === 0 ? `rgba(254, 240, 138, ${(0.55 * galePulse).toFixed(2)})` : `rgba(249, 115, 22, ${(0.42 * galePulse).toFixed(2)})`;
        ctx.lineWidth = i % 3 === 0 ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - len, sy + len * 0.28);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  if (state.deflectFlashTimer > 0) {
    ctx.fillStyle = `rgba(255, 214, 110, ${Math.min(0.28, state.deflectFlashTimer * 2.2)})`;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);
  }
  if (state.perfectDodgeFlashTimer > 0) {
    ctx.fillStyle = `rgba(218, 240, 255, ${Math.min(0.24, state.perfectDodgeFlashTimer * 1.9)})`;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);
  }

  // Low-HP crimson pulse screen border (lightweight translucent edge bands, zero per-frame gradient)
  if (state.player.hp > 0 && state.player.hp / state.player.maxHp < 0.35) {
    const pulse = 0.14 + Math.sin(time * 5.2) * 0.05;
    ctx.fillStyle = `rgba(145, 14, 22, ${pulse.toFixed(3)})`;
    ctx.fillRect(0, 0, VIRTUAL_WIDTH, 18);
    ctx.fillRect(0, VIRTUAL_HEIGHT - 18, VIRTUAL_WIDTH, 18);
    ctx.fillRect(0, 18, 18, VIRTUAL_HEIGHT - 36);
    ctx.fillRect(VIRTUAL_WIDTH - 18, 18, 18, VIRTUAL_HEIGHT - 36);
  }

  ctx.restore();
}

function drawBloodMoon(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  scrollX: number,
  time: number,
) {
  const mx = Math.floor(412 - scrollX);
  const my = 46;
  drawHalo(ctx, atlas, 'halo_moon', mx, my, 1.05, 0.92);

  // Crisp pixel circle for blood moon with crater shading
  const r = 16;
  for (let dy = -r; dy <= r; dy++) {
    const span = Math.floor(Math.sqrt(r * r - dy * dy));
    px(
      ctx,
      mx - span,
      my + dy,
      span * 2,
      1,
      dy < -5 ? '#b8323a' : dy > 6 ? '#6b161f' : '#91222b',
    );
  }
  // Moon rim highlight
  px(ctx, mx - 7, my - 13, 12, 2, '#d44c50');
  px(ctx, mx - 11, my - 9, 4, 5, '#c43d44');
  // Subtle dark craters
  px(ctx, mx + 3, my - 4, 5, 4, '#781a24');
  px(ctx, mx - 6, my + 2, 4, 3, '#781a24');

  // Layered drifting night clouds across lower moon
  const cx = Math.floor(((time * 3.5) % 90) - 45);
  px(ctx, mx - 28 + cx * 0.25, my + 5, 42, 3, '#170b11');
  px(ctx, mx - 20 + cx * 0.25, my + 3, 26, 2, '#211018');
  px(ctx, mx - 12 + cx * 0.25, my + 8, 30, 2, '#12080d');
}

function drawKarstMountainsAndPagodas(
  ctx: CanvasRenderingContext2D,
  scrollX: number,
  time: number,
) {
  const step = 104;
  const start = Math.floor(scrollX / step) - 1;
  for (let i = start; i < start + 7; i++) {
    const baseX = Math.floor(i * step - scrollX);
    const h = 64 + Math.abs((i * 41) % 44);
    // Jagged East-Asian ink-wash karst crag
    ctx.fillStyle = '#120a0e';
    ctx.beginPath();
    ctx.moveTo(baseX, GROUND_Y);
    ctx.lineTo(baseX + 24, GROUND_Y - h * 0.65);
    ctx.lineTo(baseX + 44, GROUND_Y - h);
    ctx.lineTo(baseX + 68, GROUND_Y - h * 0.78);
    ctx.lineTo(baseX + step + 18, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Subtle blood-moon rim catch on karst ridge
    px(ctx, baseX + 43, GROUND_Y - h, 2, 16, '#26141c');
    px(ctx, baseX + 23, GROUND_Y - h * 0.65, 2, 12, '#1f1017');

    // Distant curved-eave multi-tier Underworld Pagoda (Tháp Cổ Âm Ti)
    if (Math.abs(i) % 2 === 1) {
      const px0 = baseX + 44;
      const py0 = Math.floor(GROUND_Y - h - 22);
      // Finial spire
      px(ctx, px0 - 1, py0 - 6, 2, 7, '#2b1922');
      // 3 upturned curved pagoda roofs
      for (let tier = 0; tier < 3; tier++) {
        const ty = py0 + tier * 8;
        const tw = 14 + tier * 6;
        drawCurvedPagodaRoof(ctx, px0, ty + 3, tw, 3, '#170d12', '#24141c', '#331c26');
        px(ctx, px0 - tw / 2 + 3, ty + 3, tw - 6, 5, '#140b0f');
        if (tier === 1) {
          const glow = 0.55 + Math.sin(time * 3 + i) * 0.25;
          ctx.fillStyle = `rgba(238, 96, 48, ${glow.toFixed(2)})`;
          ctx.fillRect(Math.floor(px0 - 1), ty + 4, 2, 3);
        }
      }
    }
  }
}

function drawDiemLaSanctuary(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  time: number,
) {
  // Colossal Diêm La Vương sanctuary anchored behind Zone 1 (parallax 0.42)
  const centerX = Math.floor(236 - cameraX * 0.42);
  if (centerX < -250 || centerX > VIRTUAL_WIDTH + 250) return;

  const baseY = GROUND_Y;
  const shimmer = 0.78 + Math.sin(time * 3.1) * 0.2;

  // Distant weathered cracked temple sanctuary ruin wall (wide open sanctuary, NOT a tight box!)
  px(ctx, centerX - 132, baseY - 178, 264, 178, '#10090d');
  // Recessed dark stone arch panels behind the Emperor
  px(ctx, centerX - 96, baseY - 166, 192, 166, '#0c060a');
  // Faint ancient carved stone masonry seams & vertical cracks
  for (let wy = baseY - 160; wy < baseY; wy += 18) {
    px(ctx, centerX - 128, wy, 256, 1, '#180f14');
  }
  // Dramatic diagonal lightning-crack scars in the back temple wall
  px(ctx, centerX - 66, baseY - 156, 2, 18, '#070406');
  px(ctx, centerX - 64, baseY - 138, 2, 16, '#070406');
  px(ctx, centerX + 70, baseY - 148, 2, 22, '#070406');
  px(ctx, centerX + 68, baseY - 126, 2, 18, '#070406');

  // Grand curved East-Asian sanctuary temple roof high overhead (clear of Diêm La's crown!)
  drawCurvedPagodaRoof(ctx, centerX, baseY - 176, 276, 12, '#160f14', '#261a21', '#3d2a34');
  drawCurvedPagodaRoof(ctx, centerX, baseY - 188, 212, 9, '#120c10', '#1f151b', '#36252e');

  // Flanking massive carved stone Dragon Pillars (well outside Diêm La's silhouette!)
  for (const side of [-1, 1]) {
    const colCenter = centerX + side * 116;
    const colX = colCenter - 12;
    px(ctx, colX - 1, baseY - 176, 26, 176, '#080507');
    px(ctx, colX, baseY - 176, 24, 176, '#1c1419');
    px(ctx, colX + 3, baseY - 176, 5, 176, '#2d2028');
    px(ctx, colX + 17, baseY - 176, 3, 176, '#120c10');
    // Carved stone lotus base
    px(ctx, colX - 5, baseY - 14, 34, 14, '#261c22');
    px(ctx, colX - 4, baseY - 14, 32, 2, '#42323b');

    // Heavy stone chain-anchor rings bolted into the pillars
    for (const anchorY of [baseY - 120, baseY - 72]) {
      px(ctx, colX - 3, anchorY - 6, 30, 12, '#090507');
      px(ctx, colX - 2, anchorY - 5, 28, 10, '#2c2027');
      px(ctx, colX + 2, anchorY - 3, 20, 6, '#45333d');
      // Glowing gold Kim Quang seal talisman bolt
      px(ctx, colX + 9, anchorY - 2, 6, 4, `rgba(248, 198, 76, ${shimmer.toFixed(2)})`);
    }
  }

  // Circular pixel-dithered crimson imperial aura behind Diêm La Vương
  drawHalo(ctx, atlas, 'halo_diemla', centerX, baseY - 82, 1.08, 0.9);

  // DRAW OPEN-SILHOUETTE 96x96 DIÊM LA VƯƠNG AT EXACT 1.5x WORLD SCALE (= 3x NATIVE PIXELS!)
  const diemLa = atlas.get('diem_la');
  const scale = 1.5;
  const drawW = diemLa.width * scale;
  const spriteX = Math.floor(centerX - drawW / 2);
  const spriteY = Math.floor(baseY - diemLa.bottomRow * scale);
  drawBaked(ctx, diemLa, spriteX, spriteY, scale, 1, 'normal');

  // Subtle breathing golden eye glow aligned to rows 16..18, cols 41..44 & 52..55
  const eyeY = Math.round(spriteY + 16.5 * scale);
  ctx.fillStyle = `rgba(255, 236, 138, ${(0.35 + shimmer * 0.45).toFixed(2)})`;
  ctx.fillRect(Math.round(spriteX + 41 * scale), eyeY, 6, 3);
  ctx.fillRect(Math.round(spriteX + 52 * scale), eyeY, 6, 3);

  // 4 Taut Luminous Golden Kim Quang Chains pinning his shoulders & outstretched wrists to the stone columns!
  const chainGlow = `rgba(245, 180, 52, ${(0.22 + shimmer * 0.16).toFixed(2)})`;
  const chainRim = `rgba(218, 148, 36, ${(0.78 + shimmer * 0.2).toFixed(2)})`;
  const chainCore = `rgba(255, 244, 188, ${(0.86 + shimmer * 0.14).toFixed(2)})`;

  // Upper-left shoulder shackle (col 28.5, row 37) -> left column upper anchor
  drawGoldenChain(
    ctx,
    centerX - 116,
    baseY - 120,
    spriteX + 28.5 * scale,
    spriteY + 37 * scale,
    chainGlow,
    chainRim,
    chainCore,
    time,
  );
  // Upper-right shoulder shackle (col 67.5, row 37) -> right column upper anchor
  drawGoldenChain(
    ctx,
    centerX + 116,
    baseY - 120,
    spriteX + 67.5 * scale,
    spriteY + 37 * scale,
    chainGlow,
    chainRim,
    chainCore,
    time + 1.1,
  );
  // Lower-left wrist shackle (col 11.5, row 55) -> left column lower anchor
  drawGoldenChain(
    ctx,
    centerX - 116,
    baseY - 72,
    spriteX + 11.5 * scale,
    spriteY + 55 * scale,
    chainGlow,
    chainRim,
    chainCore,
    time + 0.5,
  );
  // Lower-right wrist shackle (col 84.5, row 55) -> right column lower anchor
  drawGoldenChain(
    ctx,
    centerX + 116,
    baseY - 72,
    spriteX + 84.5 * scale,
    spriteY + 55 * scale,
    chainGlow,
    chainRim,
    chainCore,
    time + 1.7,
  );
}

function drawGoldenChain(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  glowColor: string,
  rimColor: string,
  coreColor: string,
  time: number,
) {
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(Math.floor(x1), Math.floor(y1));
  ctx.quadraticCurveTo(
    Math.floor((x1 + x2) / 2),
    Math.floor((y1 + y2) / 2 + 4),
    Math.floor(x2),
    Math.floor(y2),
  );
  ctx.stroke();

  const dist = Math.hypot(x2 - x1, y2 - y1);
  const links = Math.max(12, Math.round(dist / 3.4));
  for (let i = 0; i <= links; i++) {
    const t = i / links;
    const sag = Math.sin(t * Math.PI) * 3.5;
    const sway = Math.sin(time * 2.4 + t * 6) * 0.55;
    const lx = x1 + (x2 - x1) * t + sway;
    const ly = y1 + (y2 - y1) * t + sag;
    if (i % 2 === 0) {
      px(ctx, lx - 3, ly - 2, 6, 4, '#291706');
      px(ctx, lx - 2, ly - 1, 4, 2, rimColor);
      px(ctx, lx - 1, ly - 1, 2, 1, coreColor);
    } else {
      px(ctx, lx - 2, ly - 2, 4, 4, rimColor);
      px(ctx, lx - 1, ly - 1, 2, 2, coreColor);
    }
  }
}

function drawMidEastAsianPillars(ctx: CanvasRenderingContext2D, cameraX: number, time: number) {
  const scroll = cameraX * 0.52;
  for (let i = 0; i < 36; i++) {
    // Keep Zone 1 center unobstructed for Diêm La Vương sanctuary
    if (i === 1 || i === 2) continue;
    const x = Math.floor(i * 165 + 26 - scroll);
    if (x < -48 || x > VIRTUAL_WIDTH + 48) continue;
    const broken = i % 3 === 0;
    const h = broken ? 112 : 196;

    // Carved stone temple column with dark outline, fluted highlight & lotus capital
    px(ctx, x - 1, GROUND_Y - h, 24, h, '#0b080a');
    px(ctx, x, GROUND_Y - h + 1, 22, h - 1, '#1d161b');
    px(ctx, x + 2, GROUND_Y - h + 1, 5, h - 1, '#2d2229');
    px(ctx, x + 16, GROUND_Y - h + 1, 3, h - 1, '#140f13');
    // Stepped stone pedestal base
    px(ctx, x - 5, GROUND_Y - 12, 32, 12, '#261d23');
    px(ctx, x - 4, GROUND_Y - 12, 30, 2, '#40323a');
    if (broken) {
      px(ctx, x + 2, GROUND_Y - h - 5, 7, 5, '#1d161b');
      px(ctx, x + 12, GROUND_Y - h - 3, 6, 3, '#2d2229');
    } else {
      // Ornate East-Asian dougong bracket capital
      px(ctx, x - 6, GROUND_Y - h + 4, 34, 6, '#2b2026');
      px(ctx, x - 9, GROUND_Y - h, 40, 4, '#3a2c33');
    }

    // Swaying tattered crimson funeral banner (Phướn Cổ)
    if (i % 2 === 1 && !broken) {
      px(ctx, x + 3, GROUND_Y - 168, 16, 2, '#6e4e26');
      for (let seg = 0; seg < 10; seg++) {
        const wave = Math.round(Math.sin(time * 2.5 + i + seg * 0.45) * (seg * 0.28));
        const bw = seg > 7 ? 7 - (seg - 7) * 2 : 10;
        px(
          ctx,
          x + 6 + wave,
          GROUND_Y - 166 + seg * 6,
          bw,
          6,
          seg % 3 === 0 ? '#5c141c' : '#450f16',
        );
        if (seg < 6) {
          px(ctx, x + 9 + wave, GROUND_Y - 165 + seg * 6, 4, 4, '#8c2029');
        }
      }
    }
  }
}

function drawZoneArchitecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  time: number,
  _state: RenderContextState,
) {
  const stoneLantern = atlas.get('prop_stone_lantern');
  const silkLantern = atlas.get('prop_silk_lantern');
  const biNgan = atlas.get('prop_bi_ngan');

  // Zone 1 & Zone 2: Baked East-Asian Stone Lanterns with circular dithered amber light halos
  const stoneLanternXs = [68, 460, 845, 1185, 1545, 3720, 4560, 6660, 7040, 7960];
  for (const lx of stoneLanternXs) {
    if (lx + 36 < cameraX || lx - 36 > cameraX + VIRTUAL_WIDTH) continue;
    const flick = 0.85 + Math.sin(time * 7.5 + lx) * 0.14;
    drawHalo(ctx, atlas, 'halo_amber', lx, GROUND_Y - 19, 1.0, flick);
    drawBaked(
      ctx,
      stoneLantern,
      lx - stoneLantern.width / 2,
      GROUND_Y - stoneLantern.bottomRow,
      1,
      1,
    );
  }

  // Zone 3: Hành Lang Xiềng Xích (X: 1600 - 2700) — Gothic East-Asian timber beams, heavy chains, crimson silk lanterns
  if (cameraX + VIRTUAL_WIDTH > 1560 && cameraX < 2760) {
    for (let x = 1640; x < 2680; x += 130) {
      if (x + 90 < cameraX || x - 40 > cameraX + VIRTUAL_WIDTH) continue;
      // Overhead timber & carved stone beam with dougong bracket
      px(ctx, x, 0, 16, 48, '#1a1317');
      px(ctx, x + 2, 0, 3, 48, '#2b2026');
      px(ctx, x - 6, 44, 28, 7, '#2d2128');
      px(ctx, x - 8, 48, 32, 3, '#423139');

      // Heavy swaying iron execution chain
      const sway = Math.sin(time * 1.9 + x * 0.013) * 2.5;
      for (let cy = 51; cy < 154; cy += 6) {
        const off = Math.round(((cy - 51) / 103) * sway);
        px(ctx, x + 6 + off, cy, 4, 5, '#0c090d');
        px(ctx, x + 7 + off, cy + 1, 2, 3, cy % 12 === 0 ? '#5b5663' : '#3a3640');
      }

      // Baked Hanging Crimson Silk Lantern on alternating spans
      if ((x - 1640) % 260 === 0) {
        const lx = x + 65;
        const ly = 64 + Math.round(Math.sin(time * 2.4 + x) * 1.5);
        px(ctx, lx, 0, 1, ly, '#3a3236');
        drawHalo(ctx, atlas, 'halo_crimson', lx, ly + 8, 1.05, 0.9);
        drawBaked(ctx, silkLantern, lx - silkLantern.width / 2, ly, 1, 1);
      }
    }
  }

  // Zone 4 (Bờ Sông Cạn Vong Xuyên) & Zone 2A (Bờ Hoa Bỉ Ngạn): Gnarled weeping willows & Bỉ Ngạn flower carpet!
  if (cameraX + VIRTUAL_WIDTH > 2660 && cameraX < 4900) {
    const trees = [2728, 2948, 3202, 3448, 3780, 4015, 4340, 4680];
    for (const tx of trees) {
      if (tx + 80 < cameraX || tx - 80 > cameraX + VIRTUAL_WIDTH) continue;
      for (let y = 0; y < 78; y += 3) {
        const curve = Math.round(Math.sin(y * 0.055) * 4);
        const thickness = Math.max(5, Math.round(13 - y * 0.1));
        px(ctx, tx - thickness / 2 + curve, GROUND_Y - y - 3, thickness, 3, '#171115');
        px(ctx, tx - thickness / 2 + curve + 1, GROUND_Y - y - 3, 2, 3, '#2d2229');
      }
      for (let bx = -24; bx <= 26; bx += 4) {
        const archY = Math.round((bx * bx) * 0.012);
        px(ctx, tx + bx, GROUND_Y - 79 + archY, 5, 4, '#1a1317');
        px(ctx, tx + bx, GROUND_Y - 79 + archY, 5, 1, '#2e232a');
      }
      for (let v = -22; v <= 28; v += 6) {
        const tendrilH = 26 + (Math.abs(v * 7) % 24);
        const startY = GROUND_Y - 76 + Math.round((v * v) * 0.012);
        for (let ty = 0; ty < tendrilH; ty += 4) {
          const sw = Math.round(Math.sin(time * 1.7 + tx + v + ty * 0.08) * (ty * 0.09));
          px(
            ctx,
            tx + v + sw,
            startY + ty,
            2,
            4,
            ty > tendrilH - 10 ? '#2f252d' : '#1e171c',
          );
        }
      }
    }

    // Zone 1 riverbed flower clusters
    const flowerXs = [2716, 2734, 2936, 3204, 3268, 3328, 3422, 3466];
    for (const fx of flowerXs) {
      if (fx + 14 < cameraX || fx - 14 > cameraX + VIRTUAL_WIDTH) continue;
      drawBaked(ctx, biNgan, fx - 6, GROUND_Y - biNgan.bottomRow, 1, fx % 2 === 0 ? 1 : -1);
    }

    // Zone 2A: Dense Crimson Spider Lily Field (Bờ Hoa Bỉ Ngạn, X: 3600 - 4800)
    if (cameraX + VIRTUAL_WIDTH > 3580 && cameraX < 4840) {
      // Soft glowing crimson flower-field haze right above the flagstones
      const startX = Math.max(3600, Math.floor(cameraX / 24) * 24 - 24);
      const endX = Math.min(4790, cameraX + VIRTUAL_WIDTH + 24);
      ctx.fillStyle = 'rgba(148, 22, 34, 0.14)';
      ctx.fillRect(startX, GROUND_Y - 12, Math.max(0, endX - startX), 12);

      for (let fx = startX; fx < endX; fx += 20) {
        const jitter = ((fx * 19) % 9) - 4;
        const xPos = fx + jitter;
        const glowPulse = 0.55 + Math.sin(time * 2.8 + xPos * 0.05) * 0.25;
        if (fx % 60 === 0) {
          drawHalo(ctx, atlas, 'halo_crimson', xPos, GROUND_Y - 7, 0.55, glowPulse * 0.65);
        }
        drawBaked(ctx, biNgan, xPos - 6, GROUND_Y - biNgan.bottomRow, 1, fx % 40 === 0 ? 1 : -1);
        // Tiny crimson pixel spider-lily blossom buds beside baked cluster
        px(ctx, xPos + 6, GROUND_Y - 6, 2, 2, '#d92634');
        px(ctx, xPos + 7, GROUND_Y - 4, 1, 4, '#29422f');
      }
    }
  }

  // Zone 2B: Cầu Nại Hà Đổ Nát (X: 4800 - 6800) — Colossal weathered marble bridge piers & broken balustrade arches!
  if (cameraX + VIRTUAL_WIDTH > 4760 && cameraX < 6840) {
    // Crimson river-bank spider lilies blooming sparsely under the bridge
    for (let fx = 4860; fx < 6600; fx += 68) {
      if (fx + 14 < cameraX || fx - 14 > cameraX + VIRTUAL_WIDTH) continue;
      if (fx >= 5385 && fx <= 5555) continue; // skip mud bog
      drawBaked(ctx, biNgan, fx - 6, GROUND_Y - biNgan.bottomRow, 1, fx % 2 === 0 ? 1 : -1);
    }

    // Massive carved stone bridge support piers descending from upper deck (y = BRIDGE_UPPER_Y + 14) to GROUND_Y
    const pierXs = [4875, 5115, 5365, 5635, 5895, 6165, 6425, 6565];
    for (const pxCenter of pierXs) {
      if (pxCenter + 40 < cameraX || pxCenter - 40 > cameraX + VIRTUAL_WIDTH) continue;
      const topY = BRIDGE_UPPER_Y + 13;
      const pierH = GROUND_Y - topY;
      // Dark stone pier column with fluted bevels & moss cracks
      px(ctx, pxCenter - 14, topY, 28, pierH, '#161115');
      px(ctx, pxCenter - 12, topY, 5, pierH, '#282026');
      px(ctx, pxCenter + 8, topY, 4, pierH, '#0e0a0d');
      // Carved stone lotus capital under bridge deck
      px(ctx, pxCenter - 19, topY, 38, 7, '#2e252c');
      px(ctx, pxCenter - 17, topY, 34, 2, '#4c3e48');
      // Stepped pier footing on lower bank
      px(ctx, pxCenter - 18, GROUND_Y - 10, 36, 10, '#221a1f');
      px(ctx, pxCenter - 16, GROUND_Y - 10, 32, 2, '#3d3038');
      // Horizontal masonry seams
      for (let sy = topY + 16; sy < GROUND_Y - 10; sy += 16) {
        px(ctx, pxCenter - 12, sy, 24, 1, '#0b080a');
      }
    }

    // Broken carved stone bridge balustrades (lan can đá vỡ) along upper marble spans
    const spanRanges: [number, number][] = [
      [4826, 5148],
      [5328, 5668],
      [5858, 6198],
      [6388, 6602],
    ];
    for (const [sx, ex] of spanRanges) {
      if (ex < cameraX - 24 || sx > cameraX + VIRTUAL_WIDTH + 24) continue;
      for (let bx = sx; bx < ex; bx += 28) {
        const broken = (bx * 7) % 5 === 0;
        const postH = broken ? 9 : 16;
        // Stone balustrade pillar
        px(ctx, bx, BRIDGE_UPPER_Y - postH, 5, postH, '#2b2329');
        px(ctx, bx + 1, BRIDGE_UPPER_Y - postH, 2, postH, '#493c46');
        if (!broken) {
          // Lotus finial cap
          px(ctx, bx - 1, BRIDGE_UPPER_Y - postH - 2, 7, 2, '#5e4f5a');
          // Horizontal cracked stone rail linking to next post
          if (bx + 28 < ex) {
            px(ctx, bx + 5, BRIDGE_UPPER_Y - 10, 23, 3, '#221c21');
            px(ctx, bx + 5, BRIDGE_UPPER_Y - 10, 23, 1, '#3b3038');
          }
        }
      }
    }
  }

  // Zone 2C: Đầu Cầu Bên Kia — Mạnh Bà Soup Pavilion Arena (X: 6840 - 8200)
  if (cameraX + VIRTUAL_WIDTH > 6820) {
    // Ancient ruined East-Asian soup pavilion (Đình Cháo Mạnh Bà) framing the mini-boss arena
    const pavilionCenter = 7500;
    if (pavilionCenter + 220 > cameraX && pavilionCenter - 220 < cameraX + VIRTUAL_WIDTH) {
      // Distant dark timber hall silhouette & grand upturned double roof
      px(ctx, pavilionCenter - 150, GROUND_Y - 140, 300, 140, '#0f0c11');
      for (const colOffset of [-144, -72, 72, 144]) {
        const cx = pavilionCenter + colOffset;
        px(ctx, cx - 7, GROUND_Y - 142, 14, 142, '#1f161b');
        px(ctx, cx - 5, GROUND_Y - 142, 3, 142, '#35262e');
        // Weathered jade-green & red lacquer bands
        px(ctx, cx - 7, GROUND_Y - 122, 14, 4, '#214236');
        px(ctx, cx - 7, GROUND_Y - 38, 14, 4, '#4f181f');
      }
      drawCurvedPagodaRoof(ctx, pavilionCenter, GROUND_Y - 140, 336, 13, '#131716', '#1e2b27', '#354f47');
      drawCurvedPagodaRoof(ctx, pavilionCenter, GROUND_Y - 153, 230, 9, '#101413', '#1a2622', '#2d443d');

      // Hanging wooden plaque "VẠC CANH VONG TÌNH"
      px(ctx, pavilionCenter - 28, GROUND_Y - 134, 56, 12, '#1a110d');
      px(ctx, pavilionCenter - 26, GROUND_Y - 132, 52, 8, '#2b3d35');
      px(ctx, pavilionCenter - 20, GROUND_Y - 129, 40, 2, '#57e3a6');

      // Bubbling emerald cauldron braziers flanking the arena
      for (const brazierX of [7180, 7820]) {
        if (brazierX + 36 < cameraX || brazierX - 36 > cameraX + VIRTUAL_WIDTH) continue;
        const glow = 0.72 + Math.sin(time * 5.2 + brazierX) * 0.22;
        drawHalo(ctx, atlas, 'halo_jade', brazierX, GROUND_Y - 22, 1.1, glow);
        px(ctx, brazierX - 10, GROUND_Y - 18, 20, 12, '#1f2326');
        px(ctx, brazierX - 8, GROUND_Y - 20, 16, 4, '#363d42');
        px(ctx, brazierX - 6, GROUND_Y - 6, 4, 6, '#141719');
        px(ctx, brazierX + 2, GROUND_Y - 6, 4, 6, '#141719');
        // Bubbling emerald ghost flame
        const f = Math.round(Math.sin(time * 11 + brazierX) * 2);
        px(ctx, brazierX - 6, GROUND_Y - 25, 12, 6, '#1e8a5c');
        px(ctx, brazierX - 4 + f * 0.4, GROUND_Y - 30, 8, 8, '#57e3a6');
        px(ctx, brazierX - 1 + f * 0.5, GROUND_Y - 32, 3, 5, '#d8ffec');
      }
    }
  }

  // Zone 3: VỰC VẠN TRƯỢNG & NAM THIÊN MÔN RƠI RỤNG (X: 8200 - 12600)
  if (cameraX + VIRTUAL_WIDTH > 8150) {
    // Shattered Heavenly Jade Columns suspended over the Abyss
    const z3Pillars = [8460, 8920, 9540, 10180, 10820, 11380, 11880, 12360];
    for (const cx of z3Pillars) {
      if (cx + 80 < cameraX || cx - 80 > cameraX + VIRTUAL_WIDTH) continue;
      const topY = cx >= 11000 ? SHRINE3_Y - 190 : -520;
      const colH = cx >= 11000 ? 190 : 1850;
      px(ctx, cx - 15, topY, 30, colH, '#14121b');
      px(ctx, cx - 12, topY, 6, colH, '#252130');
      px(ctx, cx + 8, topY, 4, colH, '#0b0910');
      // Gold celestial cloud-ring bands carved onto fallen heavenly pillars
      for (let ry = topY + 40; ry < topY + colH; ry += 120) {
        px(ctx, cx - 17, ry, 34, 5, '#423629');
        px(ctx, cx - 16, ry + 1, 32, 2, '#9e7c44');
      }
    }

    // Colossal Ruined Nam Thiên Môn Celestial Gate Framing the Final Boss Arena (X: 11400 - 12600, Y: SHRINE3_Y)
    const arenaCenter = 11980;
    if (arenaCenter + 420 > cameraX && arenaCenter - 420 < cameraX + VIRTUAL_WIDTH) {
      px(ctx, arenaCenter - 260, SHRINE3_Y - 165, 520, 165, '#100c14');
      drawCurvedPagodaRoof(ctx, arenaCenter, SHRINE3_Y - 164, 560, 16, '#1a1421', '#2d2338', '#9e7c44');
      drawCurvedPagodaRoof(ctx, arenaCenter, SHRINE3_Y - 180, 380, 11, '#14101a', '#241c2e', '#d4a64a');
      // Imperial Nam Thiên plaque
      px(ctx, arenaCenter - 36, SHRINE3_Y - 156, 72, 14, '#1c120d');
      px(ctx, arenaCenter - 34, SHRINE3_Y - 154, 68, 10, '#4f181e');
      px(ctx, arenaCenter - 26, SHRINE3_Y - 150, 52, 2, '#f5c762');
    }
  }
}

function drawMistBand(
  ctx: CanvasRenderingContext2D,
  scrollX: number,
  time: number,
  y: number,
  color: string,
) {
  ctx.fillStyle = color;
  const w = 136;
  const start = Math.floor(scrollX / w) - 1;
  for (let i = start; i < start + 6; i++) {
    const x = i * w - scrollX + Math.sin(time * 0.55 + i) * 14;
    const h = 16 + (Math.abs(i * 17) % 12);
    ctx.fillRect(Math.floor(x), Math.floor(y), w + 26, h);
  }
}

function drawWatchtowerInterior(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  leverPulled: boolean,
  time: number,
) {
  const startX = Math.max(24, Math.floor(cameraX / 32) * 32 - 32);
  const endX = Math.min(WATCHTOWER_WIDTH - 24, cameraX + VIRTUAL_WIDTH + 64);
  const minY = Math.max(0, Math.floor(cameraY / 24) * 24 - 48);
  const maxY = Math.min(WATCHTOWER_HEIGHT, Math.ceil((cameraY + VIRTUAL_HEIGHT) / 24) * 24 + 48);

  // Recessed interior stone masonry hall across 1400x1100 tower
  px(ctx, startX, minY, Math.max(0, endX - startX), Math.max(0, maxY - minY), '#130d13');
  for (let y = minY; y < maxY; y += 24) {
    px(ctx, startX, y, Math.max(0, endX - startX), 1, '#0b070b');
    const off = (Math.abs(y / 24) % 2) * 16;
    const x0 = Math.max(24, Math.floor((startX - off) / 32) * 32 + off);
    for (let x = x0; x < endX; x += 32) {
      px(ctx, x, y, 1, 24, '#0b070b');
    }
  }

  // Vaulted wooden rafters ceiling near top (Y: 0..32)
  if (cameraY < 60) {
    px(ctx, startX, 0, Math.max(0, endX - startX), 26, '#1a1110');
    px(ctx, startX, 24, Math.max(0, endX - startX), 3, '#33221d');
  }

  // Massive vertical timber support columns, spiral stair silhouettes, gothic windows & flickering wall torches
  const colStart = Math.max(120, Math.floor(startX / 220) * 220);
  for (let cx = colStart; cx <= endX + 120; cx += 220) {
    // Timber watchtower structural pillar
    px(ctx, cx, minY, 18, maxY - minY, '#1b1312');
    px(ctx, cx + 2, minY, 4, maxY - minY, '#2e201d');
    px(ctx, cx + 15, minY, 3, maxY - minY, '#0d0808');

    // Horizontal wooden scaffolding cross-beams & spiral stair braces every 192px
    const beamStart = Math.max(96, Math.floor(minY / 192) * 192);
    for (let by = beamStart; by < maxY; by += 192) {
      px(ctx, Math.max(24, cx - 90), by, 198, 6, '#1f1513');
      px(ctx, Math.max(24, cx - 90), by, 198, 1, '#3b2823');

      // Gothic arched arrow-slit window letting in blood-moon glow
      const wx = cx + 96;
      if (wx + 24 < WATCHTOWER_WIDTH - 24 && wx + 24 >= cameraX && wx - 12 <= cameraX + VIRTUAL_WIDTH) {
        px(ctx, wx - 1, by - 54, 20, 46, '#070407');
        px(ctx, wx, by - 52, 18, 42, '#261019');
        px(ctx, wx + 2, by - 48, 14, 34, '#4d1826');
        px(ctx, wx + 8, by - 52, 2, 42, '#171016');
        px(ctx, wx, by - 31, 18, 2, '#171016');
      }

      // Flickering Wall Torch mounted on the timber column!
      const tx = cx + 9;
      const ty = by - 26;
      if (tx + 36 >= cameraX && tx - 36 <= cameraX + VIRTUAL_WIDTH && ty >= cameraY - 40 && ty <= cameraY + VIRTUAL_HEIGHT + 40) {
        const flick = 0.78 + Math.sin(time * 11.5 + cx * 0.1 + by * 0.05) * 0.2;
        drawHalo(ctx, atlas, 'halo_amber', tx, ty - 6, 0.95, flick);
        px(ctx, tx - 2, ty, 4, 10, '#3d2b1f'); // iron sconce bracket
        px(ctx, tx - 3, ty - 2, 6, 3, '#634832'); // torch cup
        const sway = Math.round(Math.sin(time * 15 + cx) * 1);
        px(ctx, tx - 2 + sway, ty - 7, 4, 5, '#e85d26');
        px(ctx, tx - 1 + sway, ty - 9, 2, 4, '#ffd966');
      }
    }
  }

  // Thick carved stone outer tower walls (left x=0..24, right x=WATCHTOWER_WIDTH-24..WATCHTOWER_WIDTH)
  for (const wallX of [0, WATCHTOWER_WIDTH - 24]) {
    if (wallX + 24 < cameraX || wallX > cameraX + VIRTUAL_WIDTH) continue;
    px(ctx, wallX, minY, 24, maxY - minY, '#231b21');
    px(ctx, wallX === 0 ? 20 : wallX, minY, 4, maxY - minY, '#3d3039');
    for (let y = minY; y < maxY; y += 16) {
      px(ctx, wallX, y, 24, 1, '#0c080b');
    }
  }

  // Top Terrace Bridge-Gate Lever ("Cần Gạt Cổng Cầu") at (WATCHTOWER_LEVER_X, WATCHTOWER_LEVER_Y)
  const lx = WATCHTOWER_LEVER_X;
  const ly = WATCHTOWER_LEVER_Y;
  if (
    lx >= cameraX - 64 &&
    lx <= cameraX + VIRTUAL_WIDTH + 64 &&
    ly >= cameraY - 64 &&
    ly <= cameraY + VIRTUAL_HEIGHT + 64
  ) {
    const pulse = 0.72 + Math.sin(time * 5.2) * 0.24;
    drawHalo(ctx, atlas, leverPulled ? 'halo_jade' : 'halo_gold', lx, ly - 16, 0.95, pulse);
    px(ctx, lx - 10, ly - 6, 20, 6, '#261d21');
    px(ctx, lx - 8, ly - 9, 16, 4, '#47363e');
    const dir = leverPulled ? 1 : -1;
    for (let i = 0; i < 14; i++) {
      px(ctx, lx + Math.round(dir * i * 0.55) - 1, ly - 9 - i, 3, 2, '#8a6b38');
    }
    const knobX = lx + Math.round(dir * 8);
    const knobY = ly - 24;
    px(ctx, knobX - 3, knobY - 3, 6, 6, '#0c080a');
    px(ctx, knobX - 2, knobY - 2, 4, 4, leverPulled ? '#57e3a6' : '#f5c75c');
  }
}

function drawCryptInterior(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  const startX = Math.max(0, Math.floor(cameraX / 32) * 32 - 32);
  const endX = Math.min(CRYPT_WIDTH, cameraX + VIRTUAL_WIDTH + 64);
  const topY = Math.max(0, Math.floor(cameraY / 32) * 32 - 32);
  const botY = Math.min(CRYPT_HEIGHT, cameraY + VIRTUAL_HEIGHT + 64);

  // Damp subterranean catacomb masonry across 2200x750 dungeon
  px(ctx, startX, topY, Math.max(0, endX - startX), Math.max(0, botY - topY), '#0b1013');
  for (let y = topY; y < botY; y += 22) {
    px(ctx, startX, y, Math.max(0, endX - startX), 1, '#06090b');
  }

  // Carved catacomb vault ceiling arches near Y: 0..40
  if (cameraY < 80) {
    px(ctx, startX, 0, Math.max(0, endX - startX), 28, '#131c21');
    px(ctx, startX, 26, Math.max(0, endX - startX), 3, '#23323b');
  }

  // Monumental ancient stone pillars, burial alcoves, roots & eerie BLUE spirit lanterns
  const archStart = Math.floor(startX / 160) * 160;
  for (let ax = archStart; ax <= endX; ax += 160) {
    // Ancient subterranean stone pillar
    px(ctx, ax, 28, 18, CRYPT_FLOOR_Y - 28, '#141d22');
    px(ctx, ax + 2, 28, 4, CRYPT_FLOOR_Y - 28, '#23333b');
    px(ctx, ax + 15, 28, 3, CRYPT_FLOOR_Y - 28, '#080d10');
    // Capital & plinth
    px(ctx, ax - 4, CRYPT_FLOOR_Y - 12, 26, 12, '#1d2930');
    px(ctx, ax - 3, CRYPT_FLOOR_Y - 12, 24, 2, '#334854');

    // Recessed burial alcove lined with ancient skulls & funerary urns
    const ny = ax < 400 ? 290 : 520;
    if (ny + 50 >= cameraY && ny <= cameraY + VIRTUAL_HEIGHT) {
      px(ctx, ax + 52, ny, 48, 48, '#06090b');
      px(ctx, ax + 54, ny + 2, 44, 44, '#0f161a');
      // Arched top trim
      px(ctx, ax + 56, ny + 2, 40, 2, '#22313a');
      for (let sx = 0; sx < 3; sx++) {
        px(ctx, ax + 60 + sx * 12, ny + 32, 7, 7, '#6b6760');
        px(ctx, ax + 61 + sx * 12, ny + 33, 5, 3, '#a19b90');
      }
    }

    // Hanging crimson spider-lily roots penetrating the crypt vault
    for (let r = 0; r < 4; r++) {
      const rx = ax + 30 + r * 30;
      const rootLen = 20 + ((ax + r * 19) % 28);
      const ry0 = ax < 400 ? 180 : 380;
      if (ry0 + rootLen >= cameraY && ry0 <= cameraY + VIRTUAL_HEIGHT) {
        px(ctx, rx, ry0, 2, rootLen, '#47121b');
        px(ctx, rx, ry0 + rootLen - 4, 2, 4, '#a61c2e');
      }
    }

    // Eerie Blue Spirit Lantern (Đèn Lồng U Minh Xanh) hanging & standing along halls!
    const bx = ax + 76;
    const by = ax < 400 ? 358 : CRYPT_FLOOR_Y;
    if (
      bx + 44 >= cameraX &&
      bx - 44 <= cameraX + VIRTUAL_WIDTH &&
      by >= cameraY - 40 &&
      by <= cameraY + VIRTUAL_HEIGHT + 40
    ) {
      const glow = 0.68 + Math.sin(time * 5.8 + ax * 0.03) * 0.24;
      drawHalo(ctx, atlas, 'halo_soul', bx, by - 16, 1.05, glow);
      px(ctx, bx - 6, by - 11, 12, 11, '#162129');
      px(ctx, bx - 4, by - 17, 8, 6, '#1f8ab8');
      px(ctx, bx - 2, by - 20, 4, 6, '#8ce8ff');
      px(ctx, bx - 1, by - 18, 2, 2, '#e8fbff');
    }
  }

  // Carved Ruined Archway Divider separating Sảnh Mộ Cổ (X: 400-1250) & Mật Thất Cốt Khí (X: 1250-2100)
  const divX = 1280;
  if (divX + 60 >= cameraX && divX - 60 <= cameraX + VIRTUAL_WIDTH) {
    px(ctx, divX - 24, 380, 48, 20, '#1c2830');
    px(ctx, divX - 20, 382, 40, 3, '#395161');
    px(ctx, divX - 22, 400, 12, 200, '#151e24');
    px(ctx, divX + 10, 400, 12, 200, '#151e24');
    drawHalo(ctx, atlas, 'halo_soul', divX, 392, 1.15, 0.78);
    px(ctx, divX - 3, 388, 6, 6, '#8ce8ff');
  }
}

function drawDoorways(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  currentMap: MapId,
  cameraX: number,
  cameraY: number,
  nearestDoorway: Doorway | null,
  time: number,
) {
  for (const door of DOORWAYS) {
    if (door.mapId !== currentMap) continue;
    if (
      door.x + 48 < cameraX ||
      door.x - 48 > cameraX + VIRTUAL_WIDTH ||
      door.y + 48 < cameraY ||
      door.y - 72 > cameraY + VIRTUAL_HEIGHT
    ) {
      continue;
    }

    const isTarget = nearestDoorway?.id === door.id;
    const isJade = door.tone === 'jade';
    const x = Math.round(door.x);
    const y = Math.round(door.y);
    const pulse = 0.72 + Math.sin(time * 4.4 + x * 0.03) * 0.22;

    // Glowing lantern frame halo
    drawHalo(ctx, atlas, isJade ? 'halo_jade' : 'halo_crimson', x, y - 24, isTarget ? 1.15 : 0.85, pulse);

    // Carved East-Asian Arched Stone Doorway
    px(ctx, x - 20, y - 46, 40, 46, '#0b080a');
    px(ctx, x - 18, y - 44, 36, 44, '#241c22');
    px(ctx, x - 16, y - 42, 32, 42, '#3a2e36');
    // Recessed dark portal arch opening
    px(ctx, x - 11, y - 36, 22, 36, '#070508');
    px(ctx, x - 9, y - 39, 18, 3, '#070508');
    px(ctx, x - 6, y - 41, 12, 2, '#070508');

    // Subtle interior beckoning glow inside doorway arch
    ctx.fillStyle = isJade
      ? `rgba(68, 226, 148, ${(0.18 + pulse * 0.14).toFixed(2)})`
      : `rgba(232, 68, 56, ${(0.18 + pulse * 0.14).toFixed(2)})`;
    ctx.fillRect(x - 9, y - 34, 18, 34);

    // Twin hanging frame lanterns on doorway pillars
    for (const side of [-15, 13]) {
      px(ctx, x + side, y - 34, 3, 5, '#0c080a');
      px(ctx, x + side + 1, y - 33, 1, 3, isJade ? '#8effc8' : '#ffd26a');
    }
    // Curved lintel cap
    drawCurvedPagodaRoof(
      ctx,
      x,
      y - 44,
      50,
      7,
      isJade ? '#14211e' : '#21151b',
      isJade ? '#223b35' : '#38222b',
      isJade ? '#3d6b5f' : '#573642',
    );

    // World-space [E] prompt badge above doorway when player is close
    if (isTarget) {
      const bx = x - 10;
      const by = y - 64;
      px(ctx, bx - 1, by - 1, 22, 12, '#0a0608');
      px(ctx, bx, by, 20, 10, isJade ? '#122922' : '#2e1518');
      px(ctx, bx, by, 20, 1, isJade ? '#66f0b0' : '#e8b954');
      px(ctx, bx, by + 9, 20, 1, isJade ? '#2d8a62' : '#a87d2e');
      ctx.font = 'bold 7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = isJade ? '#ccffe8' : '#ffe9a8';
      ctx.fillText('[E]', x, by + 7.5);
    }
  }
}

function drawPlatforms(
  ctx: CanvasRenderingContext2D,
  currentMap: MapId,
  cameraX: number,
  cameraY: number,
  drawbridgeDropped = false,
  bachDangShortcutDropped = false,
  rungThiengShortcutDropped = false,
) {
  const allPlatforms = getPlatformsForMap(
    currentMap,
    drawbridgeDropped,
    bachDangShortcutDropped,
    rungThiengShortcutDropped,
  );

  for (const plat of allPlatforms) {
    if (
      plat.x + plat.w < cameraX - 24 ||
      plat.x > cameraX + VIRTUAL_WIDTH + 24 ||
      plat.y + plat.h < cameraY - 24 ||
      plat.y > cameraY + VIRTUAL_HEIGHT + 24
    ) {
      continue;
    }

    if (plat.kind === 'ground') {
      const startX = Math.max(plat.x, Math.floor(cameraX / 16) * 16 - 16);
      const endX = Math.min(plat.x + plat.w, cameraX + VIRTUAL_WIDTH + 32);
      const isRungThieng = currentMap === 'act2_rung_thieng';
      const isMoCo = currentMap === 'act2_mo_co';
      const isZ5 = currentMap === 'act2_dinh_tan_vien';
      const isAct3Z1 = currentMap === 'act3_thon_nho';
      const isAct3Z2 = currentMap === 'act3_ngoai_vi';
      const isTramThuy =
        currentMap === 'act2_tram_thuy' ||
        currentMap === 'act2_bach_dang' ||
        currentMap === 'act2_thach_cam_dong';
      const fillBottom = isTramThuy || isRungThieng || isMoCo || isZ5 || isAct3Z1 || isAct3Z2
        ? Math.max(plat.y + plat.h, cameraY + VIRTUAL_HEIGHT + 32)
        : plat.y + plat.h;
      const fillH = Math.max(plat.h, fillBottom - plat.y);

      px(
        ctx,
        startX,
        plat.y,
        endX - startX,
        fillH,
        isMoCo
          ? '#1a0f0d'
          : isAct3Z2
            ? '#160d0b'
            : isAct3Z1
              ? '#14171c'
              : isZ5
                ? '#131722'
                : isRungThieng
                  ? '#120b09'
                  : currentMap === 'act2_thach_cam_dong'
                    ? '#09151a'
                    : isTramThuy
                      ? '#0b181c'
                      : '#120d10',
      );

      if (isAct3Z1) {
        for (let tx = startX; tx < endX; tx += 18) {
          const isVillage = tx >= 4200;
          px(ctx, tx + 1, plat.y, 16, 3, isVillage ? '#57534e' : '#4b5563');
          px(ctx, tx + 2, plat.y, 14, 1, isVillage ? '#a8a29e' : '#94a3b8');
          px(ctx, tx + 1, plat.y + 3, 16, 7, isVillage ? '#292524' : '#272f3d');
        }
      } else if (isAct3Z2) {
        for (let tx = startX; tx < endX; tx += 18) {
          const isTrench = plat.y >= 340;
          px(ctx, tx + 1, plat.y, 16, 3, isTrench ? '#4a2c22' : '#7c3f2e');
          px(ctx, tx + 2, plat.y, 14, 1, isTrench ? '#784735' : '#a85a43');
          px(ctx, tx + 1, plat.y + 3, 16, 7, isTrench ? '#241410' : '#3d1e17');
        }
      } else if (isZ5) {
        for (let tx = startX; tx < endX; tx += 18) {
          px(ctx, tx + 1, plat.y, 16, 3, '#4b5563');
          px(ctx, tx + 2, plat.y, 14, 1, '#94a3b8');
          px(ctx, tx + 1, plat.y + 3, 16, 7, '#272f40');
        }
      } else if (isMoCo) {
        // Laterite-brick & charred stone royal tomb floor slabs
        for (let tx = startX; tx < endX; tx += 20) {
          px(ctx, tx + 1, plat.y, 18, 4, '#6e3b2e');
          px(ctx, tx + 2, plat.y, 16, 1, '#9c5643');
          px(ctx, tx + 1, plat.y + 4, 18, 7, '#381e19');
          if (Math.abs((tx * 17) % 5) === 0) {
            px(ctx, tx + 6, plat.y + 2, 5, 1, '#ea580c');
          }
        }
      } else if (isRungThieng) {
        // Organic root-covered earthen mounds & charred shrine stone edges (ZERO blocky rectangles)
        ctx.save();
        ctx.fillStyle = '#140c0a';
        ctx.fillRect(startX, plat.y + 4, endX - startX, Math.max(4, fillH - 4));

        // Continuous organic undulating burnt-earth ridge with gnarled surface roots
        ctx.fillStyle = '#2c1b15';
        ctx.beginPath();
        ctx.moveTo(startX, plat.y + 18);
        for (let wx = startX; wx <= endX; wx += 24) {
          const isShrineFloor = (wx >= ACT2_Z4_STAGE2_X && wx < ACT2_Z4_STAGE3_X) || wx >= ACT2_Z4_STAGE4_X;
          const mound = isShrineFloor ? 0 : Math.sin(wx * 0.045) * 2.2 + Math.cos(wx * 0.11) * 1.1;
          ctx.lineTo(wx, plat.y + mound);
        }
        ctx.lineTo(endX, plat.y + 18);
        ctx.closePath();
        ctx.fill();

        // Warm ochre/ash earthen crest highlight + dark root hollows
        ctx.strokeStyle = '#6b4737';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let wx = startX; wx <= endX; wx += 24) {
          const isShrineFloor = (wx >= ACT2_Z4_STAGE2_X && wx < ACT2_Z4_STAGE3_X) || wx >= ACT2_Z4_STAGE4_X;
          const mound = isShrineFloor ? 0 : Math.sin(wx * 0.045) * 2.2 + Math.cos(wx * 0.11) * 1.1;
          if (wx === startX) ctx.moveTo(wx, plat.y + 0.5 + mound);
          else ctx.lineTo(wx, plat.y + 0.5 + mound);
        }
        ctx.stroke();

        for (let tx = startX; tx < endX; tx += 24) {
          const hash = Math.abs((tx * 37) % 11);
          const isShrineFloor = (tx >= ACT2_Z4_STAGE2_X && tx < ACT2_Z4_STAGE3_X) || tx >= ACT2_Z4_STAGE4_X;
          if (isShrineFloor) {
            // Soot-worn carved mountain shrine stone slabs
            px(ctx, tx + 1, plat.y, 21, 3, '#6e5246');
            px(ctx, tx + 2, plat.y, 19, 1, '#947464');
            px(ctx, tx + 1, plat.y + 3, 21, 5, '#362620');
          } else {
            // Coiling gnarled charred roots & scorched moss tufts embedded in earth mounds
            ctx.strokeStyle = '#402418';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(tx + 2, plat.y + 6);
            ctx.quadraticCurveTo(tx + 12, plat.y - 1 + (hash % 3), tx + 22, plat.y + 8);
            ctx.stroke();
            if (hash === 2 || hash === 7) {
              px(ctx, tx + 6, plat.y + 5, 5, 1, hash === 2 ? '#ea580c' : '#9a3412');
              px(ctx, tx + 14, plat.y - 2, 3, 2, '#4c5c33');
            }
          }
          // Subterranean root cross-sections beneath ground crest
          ctx.strokeStyle = '#24140f';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx + 4, plat.y + 12);
          ctx.quadraticCurveTo(tx + 14, plat.y + 20, tx + 20, plat.y + 13);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        for (let tx = startX; tx < endX; tx += 16) {
          const isRiverbed = tx >= 2700 && tx < 3600;
          const isBiNgan = tx >= 3600 && tx < 4800;
          const isBossArena = tx >= 6840;
          const hash = Math.abs((tx * 31) % 7);
          const isAct2 = currentMap === 'act2_tan_vien';
          const isCavern = currentMap === 'act2_thach_cam_dong';
          const isSanctuary = isAct2 && tx >= ACT2_SANCTUARY_START_X;
          const isDamFloor = isTramThuy && tx >= 6160;
          const isRaisedDryDike = isTramThuy && plat.y < ACT2_Z2_WATER_SURFACE_Y;
          const topRim = isCavern
            ? '#3b7d85'
            : isTramThuy
              ? isDamFloor
                ? '#52737a'
                : isRaisedDryDike
                  ? '#3f6e68'
                  : '#1a363b'
              : isAct2
                ? isSanctuary
                  ? '#8f846b'
                  : '#4d6e3a'
                : isBossArena
                  ? '#4b5954'
                  : isBiNgan
                    ? '#52343a'
                    : isRiverbed
                      ? '#4d413d'
                      : '#57484f';
          const topBody = isCavern
            ? '#1a333c'
            : isTramThuy
              ? isDamFloor
                ? '#2e454b'
                : isRaisedDryDike
                  ? '#243c40'
                  : '#13272b'
              : isAct2
                ? isSanctuary
                  ? '#5e5543'
                  : '#334d28'
                : isBossArena
                  ? '#303b38'
                  : isBiNgan
                    ? '#332025'
                    : isRiverbed
                      ? '#362d2b'
                      : '#3d3238';
          const midBody = isTramThuy
            ? isRaisedDryDike
              ? '#17292e'
              : '#0c1a1e'
            : isAct2
              ? isSanctuary
                ? '#383228'
                : '#292218'
              : isRiverbed
                ? '#241e1d'
                : '#261f24';
          const darkLine = isTramThuy ? '#071114' : isAct2 ? '#12100b' : '#0d090b';

          // Flagstone cap with bevel highlight & mortar cracks
          px(ctx, tx, plat.y, 15, 1, darkLine);
          px(ctx, tx + 1, plat.y + 1, 13, 2, topRim);
          px(ctx, tx, plat.y + 3, 15, 4, topBody);
          px(ctx, tx, plat.y + 7, 15, 7, midBody);
          px(ctx, tx + 15, plat.y, 1, 14, darkLine);

          if (hash === 2) {
            px(ctx, tx + 5, plat.y + 2, 2, 5, darkLine);
          }
          if (isTramThuy && isRaisedDryDike && !isDamFloor && (hash === 1 || hash === 5)) {
            px(ctx, tx + 3, plat.y - 2, 2, 2, '#1f6359');
            px(ctx, tx + 9, plat.y - 3, 1, 3, '#2d8a7e');
          } else if (isAct2 && !isSanctuary && (hash === 1 || hash === 4)) {
            px(ctx, tx + 3, plat.y - 2, 2, 2, '#699944');
            px(ctx, tx + 8, plat.y - 3, 1, 3, '#88ba56');
            if (hash === 4) {
              px(ctx, tx + 7, plat.y - 4, 2, 2, tx % 32 === 0 ? '#f7d863' : '#f2ede1');
            }
          } else if (!isAct2 && !isTramThuy && !isRiverbed && hash === 4) {
            px(ctx, tx + 2, plat.y, 4, 2, isBiNgan ? '#6e1925' : '#2d4230');
            px(ctx, tx + 3, plat.y, 2, 1, isBiNgan ? '#a82234' : '#446348');
          }

          const off = (Math.floor(tx / 16) % 2) * 7;
          px(ctx, tx + off, plat.y + 15, 13, 9, isTramThuy ? '#0e1d21' : isAct2 ? '#1f1b13' : '#1c161a');
          px(ctx, tx + off, plat.y + 15, 13, 1, isTramThuy ? '#223b42' : isAct2 ? '#363022' : '#2b2227');
          px(ctx, tx + off + 13, plat.y + 15, 2, 9, darkLine);

          if (isTramThuy && isRaisedDryDike) {
            px(ctx, tx + (3 - off / 2), plat.y + 25, 12, 11, '#0b181c');
            px(ctx, tx + (3 - off / 2), plat.y + 25, 12, 1, '#182c31');
            px(ctx, tx, ACT2_Z2_WATER_SURFACE_Y - 2, 16, 4, '#13322f');
          }
        }
      }

      // Solid sloped stone/earth dike retaining embankments on edges extending down into Hắc Thủy
      if (isTramThuy && plat.y < ACT2_Z2_WATER_SURFACE_Y) {
        const embBottom = Math.max(ACT2_Z2_RIVERBED_Y + 40, fillBottom);
        ctx.save();
        ctx.fillStyle = '#1b2e33';
        if (plat.x > 0 && plat.x >= cameraX - 40 && plat.x <= cameraX + VIRTUAL_WIDTH + 40) {
          ctx.beginPath();
          ctx.moveTo(plat.x, plat.y);
          ctx.lineTo(plat.x + 8, plat.y);
          ctx.lineTo(plat.x + 8, embBottom);
          ctx.lineTo(plat.x - 14, embBottom);
          ctx.lineTo(plat.x - 10, ACT2_Z2_WATER_SURFACE_Y + 6);
          ctx.lineTo(plat.x - 4, plat.y + 4);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#385860';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(plat.x, plat.y);
          ctx.lineTo(plat.x - 4, plat.y + 4);
          ctx.lineTo(plat.x - 10, ACT2_Z2_WATER_SURFACE_Y + 6);
          ctx.stroke();
        }
        const rx = plat.x + plat.w;
        if (rx < ACT2_Z2_WIDTH && rx >= cameraX - 40 && rx <= cameraX + VIRTUAL_WIDTH + 40) {
          ctx.beginPath();
          ctx.moveTo(rx, plat.y);
          ctx.lineTo(rx - 8, plat.y);
          ctx.lineTo(rx - 8, embBottom);
          ctx.lineTo(rx + 14, embBottom);
          ctx.lineTo(rx + 10, ACT2_Z2_WATER_SURFACE_Y + 6);
          ctx.lineTo(rx + 4, plat.y + 4);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#385860';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(rx, plat.y);
          ctx.lineTo(rx + 4, plat.y + 4);
          ctx.lineTo(rx + 10, ACT2_Z2_WATER_SURFACE_Y + 6);
          ctx.stroke();
        }
        ctx.restore();
      }
    } else {
      // Carved broken stone jumping platform / marble bridge deck / bamboo-wood timber ledge / communal temple roofs / charred canopy limbs
      const isAct2 = currentMap === 'act2_tan_vien';
      const isRungThieng = currentMap === 'act2_rung_thieng';
      const isZ5 = currentMap === 'act2_dinh_tan_vien';
      const isAct3Z1 = currentMap === 'act3_thon_nho';
      const isAct3Z2 = currentMap === 'act3_ngoai_vi';
      const isTramThuy = currentMap === 'act2_tram_thuy' || currentMap === 'act2_bach_dang';
      const isBridge = plat.kind === 'bridge';
      const isShortcut = plat.kind === 'shortcut';
      const isTempleRoof = currentMap === 'act2_tram_thuy' && plat.x >= 4300 && plat.x <= 6050 && plat.y <= 155;

      if (isZ5 || isAct3Z1 || isAct3Z2) {
        const startX = Math.max(plat.x, Math.floor(cameraX / 16) * 16 - 16);
        const endX = Math.min(plat.x + plat.w, cameraX + VIRTUAL_WIDTH + 16);
        px(ctx, plat.x - 1, plat.y - 1, plat.w + 2, plat.h + 2, '#0b0e17');
        px(
          ctx,
          plat.x,
          plat.y,
          plat.w,
          plat.h,
          isBridge ? '#4a3525' : isAct3Z2 ? '#3d1f18' : '#262f42',
        );
        for (let sx = startX; sx < endX; sx += 16) {
          const sw = Math.min(14, endX - sx);
          if (sw <= 1) continue;
          px(
            ctx,
            sx,
            plat.y,
            sw,
            3,
            isBridge ? '#785032' : isAct3Z2 ? '#7c3f2e' : '#4b5563',
          );
          px(
            ctx,
            sx + 1,
            plat.y,
            Math.max(1, sw - 2),
            1,
            isBridge ? '#b47b4e' : isAct3Z2 ? '#a85a43' : '#94a3b8',
          );
        }
        continue;
      }

      if (isRungThieng) {
        // ZERO blocky rectangles: weathered wooden bridges with rope railings, felled charred tree shortcut, or carved soot-stained stone temple steps!
        ctx.save();
        if (isShortcut) {
          // Felled ancient ironwood trunk bridge with charred bark & glowing ember seams
          ctx.fillStyle = '#1f100b';
          ctx.beginPath();
          ctx.moveTo(plat.x - 2, plat.y + 3);
          ctx.quadraticCurveTo(plat.x + plat.w * 0.5, plat.y - 2, plat.x + plat.w + 2, plat.y + 3);
          ctx.lineTo(plat.x + plat.w, plat.y + plat.h + 2);
          ctx.quadraticCurveTo(plat.x + plat.w * 0.5, plat.y + plat.h + 4, plat.x, plat.y + plat.h + 1);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#9a4a24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(plat.x + 2, plat.y + 2);
          ctx.quadraticCurveTo(plat.x + plat.w * 0.5, plat.y, plat.x + plat.w - 2, plat.y + 2);
          ctx.stroke();
          for (let bx = plat.x + 14; bx < plat.x + plat.w - 14; bx += 22) {
            px(ctx, bx, plat.y + 5, 9, 2, '#ea580c');
          }
        } else if (isBridge) {
          // Weathered timber plank walkway with sagging rope railings & hanging charred roots
          ctx.strokeStyle = '#5c3c28';
          ctx.lineWidth = 1.2;
          const postCount = Math.max(2, Math.floor(plat.w / 56));
          for (let i = 0; i <= postCount; i++) {
            const postX = plat.x + Math.round((plat.w * i) / postCount);
            px(ctx, postX - 1, plat.y - 13, 3, 14, '#2e1a12');
            px(ctx, postX, plat.y - 12, 1, 12, '#6e452e');
            if (i < postCount) {
              const nextPostX = plat.x + Math.round((plat.w * (i + 1)) / postCount);
              ctx.beginPath();
              ctx.moveTo(postX, plat.y - 10);
              ctx.quadraticCurveTo((postX + nextPostX) * 0.5, plat.y - 4, nextPostX, plat.y - 10);
              ctx.stroke();
            }
          }
          // Individual weathered wood planks & dark beam underside
          ctx.fillStyle = '#1b0f0b';
          ctx.beginPath();
          ctx.moveTo(plat.x - 1, plat.y + 2);
          ctx.lineTo(plat.x + plat.w + 1, plat.y + 2);
          ctx.lineTo(plat.x + plat.w - 3, plat.y + plat.h + 1);
          ctx.lineTo(plat.x + 3, plat.y + plat.h + 1);
          ctx.closePath();
          ctx.fill();
          for (let pxX = plat.x; pxX < plat.x + plat.w - 4; pxX += 11) {
            const plankW = Math.min(9, plat.x + plat.w - pxX);
            const hJitter = ((pxX * 7) % 2);
            px(ctx, pxX, plat.y + hJitter, plankW, 4, '#5e3926');
            px(ctx, pxX + 1, plat.y + hJitter, Math.max(1, plankW - 2), 1, '#8c5a3c');
            px(ctx, pxX, plat.y + 4, plankW, Math.max(2, plat.h - 4), '#2d1a12');
          }
          // Hanging burnt root tendrils beneath canopy bridge
          ctx.strokeStyle = '#24130d';
          ctx.lineWidth = 1.4;
          for (let rx = plat.x + 18; rx < plat.x + plat.w - 14; rx += 34) {
            const len = 8 + ((rx * 13) % 12);
            ctx.beginPath();
            ctx.moveTo(rx, plat.y + plat.h);
            ctx.quadraticCurveTo(rx + 3, plat.y + plat.h + len * 0.5, rx - 2, plat.y + plat.h + len);
            ctx.stroke();
          }
        } else {
          // Carved mossy & soot-stained stone temple steps / ledges with organic chipped bevels
          ctx.fillStyle = '#160e0c';
          ctx.beginPath();
          ctx.moveTo(plat.x - 1, plat.y + 2);
          ctx.lineTo(plat.x + 2, plat.y - 1);
          ctx.lineTo(plat.x + plat.w - 2, plat.y - 1);
          ctx.lineTo(plat.x + plat.w + 1, plat.y + 2);
          ctx.lineTo(plat.x + plat.w - 2, plat.y + plat.h + 2);
          ctx.lineTo(plat.x + 2, plat.y + plat.h + 2);
          ctx.closePath();
          ctx.fill();
          for (let sx = plat.x; sx < plat.x + plat.w - 4; sx += 18) {
            const sw = Math.min(16, plat.x + plat.w - sx);
            px(ctx, sx, plat.y, sw, 3, '#7d6254');
            px(ctx, sx + 1, plat.y, Math.max(2, sw - 2), 1, '#a68976');
            px(ctx, sx, plat.y + 3, sw, Math.max(2, plat.h - 3), '#3d2a23');
            if (((sx * 19) % 5) === 0) {
              // Soot & moss patch on carved stone
              px(ctx, sx + 3, plat.y + 1, 5, 2, '#3d5234');
            }
          }
        }
        ctx.restore();
        continue;
      }

      px(ctx, plat.x - 1, plat.y - 1, plat.w + 2, plat.h + 2, '#081014');
      px(
        ctx,
        plat.x,
        plat.y,
        plat.w,
        plat.h,
        isTramThuy
          ? isShortcut
            ? '#523722'
            : isTempleRoof
              ? '#4f241f'
              : isBridge
                ? '#3b2c1e'
                : '#23363b'
          : isAct2
            ? isBridge
              ? '#4d3622'
              : '#3d3324'
            : isShortcut
              ? '#332924'
              : isBridge
                ? '#2e2629'
                : '#2c2328',
      );
      px(
        ctx,
        plat.x,
        plat.y,
        plat.w,
        3,
        isTramThuy
          ? isShortcut
            ? '#966b43'
            : isTempleRoof
              ? '#873d32'
              : isBridge
                ? '#6e5237'
                : '#3f6369'
          : isAct2
            ? isBridge
              ? '#7d5938'
              : '#5c7d41'
            : isShortcut
              ? '#6b5542'
              : isBridge
                ? '#5a4d54'
                : '#52444b',
      );
      px(
        ctx,
        plat.x + 2,
        plat.y + 1,
        plat.w - 4,
        1,
        isRungThieng
          ? isShortcut
            ? '#fb923c'
            : isBridge
              ? '#a8694c'
              : '#b58d79'
          : isTramThuy
            ? isShortcut
              ? '#d4a36a'
              : isTempleRoof
                ? '#bd6051'
                : isBridge
                  ? '#9e7a54'
                  : '#679ca3'
            : isAct2
            ? isBridge
              ? '#a87d52'
              : '#86ab5e'
            : isShortcut
              ? '#997a5b'
              : isBridge
                ? '#7e6e78'
                : '#73606a',
      );

      // Curved upturned corners on flooded Vietnamese communal house roofs (Mái Đình Cổ)
      if (isTempleRoof) {
        px(ctx, plat.x - 5, plat.y - 3, 6, 3, '#873d32');
        px(ctx, plat.x - 7, plat.y - 5, 4, 2, '#bd6051');
        px(ctx, plat.x + plat.w - 1, plat.y - 3, 6, 3, '#873d32');
        px(ctx, plat.x + plat.w + 3, plat.y - 5, 4, 2, '#bd6051');
      }

      for (let cx = plat.x + 12; cx < plat.x + plat.w - 8; cx += 16) {
        px(ctx, cx, plat.y, 1, plat.h, '#0d1517');
        px(ctx, cx - 5, plat.y + plat.h, 7, 3, isTramThuy ? '#17272b' : isAct2 ? '#292216' : '#1a1418');
        px(ctx, cx - 3, plat.y + plat.h + 3, 4, 2, '#0a1214');
      }
    }
  }
}

function drawMudZones(ctx: CanvasRenderingContext2D, mapId: MapId, cameraX: number, time: number) {
  const zones = mapId === 'crypt' ? CRYPT_MUD_ZONES : MUD_ZONES;
  const isCrypt = mapId === 'crypt';
  for (const mud of zones) {
    if (mud.x + mud.w < cameraX - 12 || mud.x > cameraX + VIRTUAL_WIDTH + 12) continue;
    px(ctx, mud.x, mud.y, mud.w, 12, isCrypt ? '#081017' : '#0a090f');
    px(ctx, mud.x + 2, mud.y + 1, mud.w - 4, 4, isCrypt ? '#142636' : '#1a1a26');
    px(ctx, mud.x + 4, mud.y + 1, mud.w - 8, 1, isCrypt ? '#2c5875' : '#2e354a');
    for (let bx = mud.x + 12; bx < mud.x + mud.w - 12; bx += 22) {
      const phase = (time * 1.8 + bx * 0.13) % 3;
      if (phase < 1.2) {
        const r = Math.floor(phase * 3);
        px(ctx, bx - r, mud.y - 1, r * 2 + 2, 2, isCrypt ? '#3d799e' : '#43536b');
      }
      const wy = mud.y - 2 - ((time * 11 + bx) % 15);
      ctx.fillStyle = isCrypt ? 'rgba(116, 206, 240, 0.36)' : 'rgba(116, 158, 184, 0.36)';
      ctx.fillRect(Math.floor(bx + Math.sin(time * 3 + bx) * 2), Math.floor(wy), 2, 3);
    }
  }
}

function drawStoneAltar(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  bladeDrawn: boolean,
  time: number,
) {
  const sprite = atlas.get(bladeDrawn ? 'prop_altar_empty' : 'prop_altar_blade');
  const x = Math.round(ALTAR_X - sprite.width / 2);
  const y = Math.round(GROUND_Y - sprite.bottomRow);

  if (!bladeDrawn) {
    const pulse = 0.7 + Math.sin(time * 4.2) * 0.25;
    drawHalo(ctx, atlas, 'halo_crimson', ALTAR_X, GROUND_Y - 26, 0.95, pulse);
  }
  drawBaked(ctx, sprite, x, y, 1, 1);
}

function drawIronGateAt(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  openProgress: number,
  time: number,
  sealTone: 'crimson' | 'jade',
) {
  const liftY = Math.round(openProgress * 82);
  const frameTop = baseY - 104;

  // Heavy carved stone gate pillars with curved East-Asian lintel roof
  px(ctx, x - 18, frameTop, 13, 104, '#241c21');
  px(ctx, x - 16, frameTop, 4, 104, '#382c33');
  px(ctx, x + 15, frameTop, 13, 104, '#241c21');
  px(ctx, x + 17, frameTop, 4, 104, '#382c33');
  drawCurvedPagodaRoof(ctx, x + 5, frameTop + 1, 66, 10, '#1e161b', '#2e222a', '#473640');

  // Heavy spiked iron portcullis bars
  const gateBottom = baseY - liftY;
  const gateTop = Math.max(frameTop + 4, gateBottom - 90);
  if (gateBottom > frameTop + 6) {
    px(ctx, x - 5, gateTop, 20, gateBottom - gateTop, '#120f14');
    for (let bx = x - 3; bx <= x + 11; bx += 4) {
      px(ctx, bx, gateTop, 2, gateBottom - gateTop, '#524e5c');
      px(ctx, bx, gateTop, 1, gateBottom - gateTop, '#787487');
      px(ctx, bx, gateBottom, 2, 3, '#787487');
    }
    for (let by = gateTop + 12; by < gateBottom - 4; by += 18) {
      px(ctx, x - 5, by, 20, 4, '#2f2b36');
      px(ctx, x - 5, by, 20, 1, '#5d5769');
    }

    // Glowing Seal Lock when closed
    if (openProgress < 0.05) {
      const glow = 0.72 + Math.sin(time * 4.2) * 0.25;
      drawHalo(
        ctx,
        atlas,
        sealTone === 'jade' ? 'halo_jade' : 'halo_crimson',
        x + 5,
        baseY - 46,
        0.78,
        glow,
      );
      px(ctx, x, baseY - 52, 10, 12, '#0b0608');
      px(ctx, x + 1, baseY - 51, 8, 10, sealTone === 'jade' ? '#1e6e50' : '#8f1b24');
      px(ctx, x + 3, baseY - 49, 4, 6, sealTone === 'jade' ? '#85ffd0' : '#f5c75c');
    }
  }
}

function drawLightningHazards(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  for (const hz of LIGHTNING_HAZARDS) {
    if (
      hz.x + 64 < cameraX ||
      hz.x - 64 > cameraX + VIRTUAL_WIDTH ||
      hz.yBottom < cameraY - 40 ||
      hz.yTop > cameraY + VIRTUAL_HEIGHT + 40
    ) {
      continue;
    }
    const cyclePos = (time + hz.phaseOffset) % hz.period;
    const isWarning = cyclePos >= hz.period - 1.0 && cyclePos < hz.period - 0.34;
    const isStriking = cyclePos >= hz.period - 0.34;
    const x = Math.round(hz.x);

    if (isWarning) {
      const flicker = Math.floor(time * 24) % 2 === 0;
      ctx.fillStyle = flicker ? 'rgba(210, 140, 255, 0.24)' : 'rgba(130, 72, 196, 0.12)';
      ctx.fillRect(x - 2, hz.yTop, 4, hz.yBottom - hz.yTop);
      drawHalo(ctx, atlas, 'halo_violet', x, hz.yTop + 12, 0.85, flicker ? 0.9 : 0.45);
    } else if (isStriking) {
      ctx.save();
      ctx.fillStyle = 'rgba(196, 118, 255, 0.38)';
      ctx.fillRect(x - hz.strikeWidth / 2, hz.yTop, hz.strikeWidth, hz.yBottom - hz.yTop);
      // Jagged bright pixel lightning bolt core
      let curX = x;
      for (let y = hz.yTop; y < hz.yBottom; y += 16) {
        const zig = Math.round(Math.sin(time * 48 + y * 0.09) * 6);
        px(ctx, curX + zig - 2, y, 4, 16, '#d28cff');
        px(ctx, curX + zig - 1, y, 2, 16, '#ffffff');
        curX = x + Math.round(zig * 0.4);
      }
      ctx.restore();
    }
  }
}

function drawPit2Lever(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  leverPulled: boolean,
  time: number,
) {
  const lx = PIT2_LEVER_X;
  const ly = PIT2_LEVER_Y;
  if (
    lx < cameraX - 64 ||
    lx > cameraX + VIRTUAL_WIDTH + 64 ||
    ly < cameraY - 64 ||
    ly > cameraY + VIRTUAL_HEIGHT + 64
  ) {
    return;
  }
  const pulse = 0.72 + Math.sin(time * 5.2) * 0.24;
  drawHalo(ctx, atlas, leverPulled ? 'halo_crimson' : 'halo_gold', lx, ly - 16, 1.0, pulse);
  px(ctx, lx - 10, ly - 6, 20, 6, '#261d21');
  px(ctx, lx - 8, ly - 9, 16, 4, '#47363e');
  const dir = leverPulled ? 1 : -1;
  for (let i = 0; i < 14; i++) {
    px(ctx, lx + Math.round(dir * i * 0.55) - 1, ly - 9 - i, 3, 2, '#a87d40');
  }
  const knobX = lx + Math.round(dir * 8);
  const knobY = ly - 24;
  px(ctx, knobX - 3, knobY - 3, 6, 6, '#0c080a');
  px(ctx, knobX - 2, knobY - 2, 4, 4, leverPulled ? '#ff4a4a' : '#f5c75c');
}

function drawDroppedSouls(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  souls: DroppedSouls,
  time: number,
) {
  const sx = Math.round(souls.x);
  const sy = Math.round(souls.y);
  const bob = Math.round(Math.sin(time * 4.5) * 2.5);
  const pulse = 0.78 + Math.sin(time * 6.5) * 0.22;
  drawHalo(ctx, atlas, 'halo_soul', sx, sy - 14 + bob, 1.15, pulse);
  drawHalo(ctx, atlas, 'halo_gold', sx, sy - 12 + bob, 0.75, pulse);
  // Glowing cyan-gold vertical soul beacon & swirling orb
  ctx.fillStyle = `rgba(122, 233, 255, ${(0.24 * pulse).toFixed(2)})`;
  ctx.fillRect(sx - 4, sy - 38, 8, 38);
  px(ctx, sx - 5, sy - 16 + bob, 10, 10, '#164d5c');
  px(ctx, sx - 3, sy - 14 + bob, 6, 6, '#7ae9ff');
  px(ctx, sx - 1, sy - 12 + bob, 2, 2, '#fff7cc');
  ctx.font = 'bold 6px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d6fbff';
  ctx.fillText(`${souls.amount} HỒN`, sx, sy - 24 + bob);
}

function drawNamThienRadiantPortal(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  unlocked: boolean,
  time: number,
) {
  // Colossal Grand Nam Thiên Môn Gateway — Solid Jade-and-Gold Heavenly Architecture (X: 12550)
  // Wide stepped carved jade plinth base
  px(ctx, x - 64, baseY - 8, 128, 8, '#171f1d');
  px(ctx, x - 60, baseY - 7, 120, 4, '#2c4740');
  px(ctx, x - 56, baseY - 12, 112, 5, '#1d2b28');
  px(ctx, x - 52, baseY - 11, 104, 2, '#d4a64a');

  // Flanking outer side jade guard towers
  px(ctx, x - 56, baseY - 96, 14, 84, '#14201e');
  px(ctx, x - 54, baseY - 94, 10, 82, '#23423b');
  px(ctx, x - 52, baseY - 92, 3, 78, '#4e8a7a');
  px(ctx, x + 42, baseY - 96, 14, 84, '#14201e');
  px(ctx, x + 44, baseY - 94, 10, 82, '#23423b');
  px(ctx, x + 46, baseY - 92, 3, 78, '#4e8a7a');
  drawCurvedPagodaRoof(ctx, x - 49, baseY - 96, 36, 9, '#12211e', '#245246', '#e0b251');
  drawCurvedPagodaRoof(ctx, x + 49, baseY - 96, 36, 9, '#12211e', '#245246', '#e0b251');

  // Colossal central carved Dragon Jade Columns
  px(ctx, x - 40, baseY - 142, 18, 130, '#101c1a');
  px(ctx, x - 38, baseY - 140, 14, 128, '#1e423a');
  px(ctx, x - 36, baseY - 138, 5, 124, '#3d7d6d');
  px(ctx, x + 22, baseY - 142, 18, 130, '#101c1a');
  px(ctx, x + 24, baseY - 140, 14, 128, '#1e423a');
  px(ctx, x + 26, baseY - 138, 5, 124, '#3d7d6d');
  // Coiling golden dragon reliefs wrapping both central jade pillars
  for (let ry = baseY - 130; ry <= baseY - 26; ry += 18) {
    px(ctx, x - 39, ry, 16, 4, '#b8862d');
    px(ctx, x - 37, ry + 1, 10, 2, '#ffe082');
    px(ctx, x + 23, ry, 16, 4, '#b8862d');
    px(ctx, x + 25, ry + 1, 10, 2, '#ffe082');
  }

  // Ornate triple-tiered curved jade-and-gold celestial roofs
  drawCurvedPagodaRoof(ctx, x, baseY - 132, 138, 14, '#11211e', '#23594a', '#e6b853');
  drawCurvedPagodaRoof(ctx, x, baseY - 152, 104, 12, '#0f1c19', '#2b6b59', '#f2c866');
  drawCurvedPagodaRoof(ctx, x, baseY - 169, 68, 10, '#0d1715', '#347d68', '#ffe28c');
  // Golden celestial ridge finials
  px(ctx, x - 3, baseY - 180, 6, 11, '#d9a43b');
  px(ctx, x - 1, baseY - 184, 2, 15, '#fff0b3');

  // Imperial Gold-Framed Plaque: "NAM THIÊN MÔN"
  px(ctx, x - 32, baseY - 146, 64, 14, '#1c1208');
  px(ctx, x - 30, baseY - 144, 60, 10, '#5e3c14');
  px(ctx, x - 29, baseY - 143, 58, 8, '#1f2b26');
  px(ctx, x - 31, baseY - 145, 62, 1, '#ffd978');
  px(ctx, x - 31, baseY - 134, 62, 1, '#ffd978');
  ctx.save();
  ctx.font = 'bold 6px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe594';
  ctx.fillText('NAM THIÊN MÔN', x, baseY - 137);
  ctx.restore();

  // Hanging golden cloud lanterns flanking the archway
  const lanternPulse = 0.78 + Math.sin(time * 5.2) * 0.2;
  drawHalo(ctx, atlas, 'halo_gold', x - 31, baseY - 108, 0.72, lanternPulse);
  drawHalo(ctx, atlas, 'halo_gold', x + 31, baseY - 108, 0.72, lanternPulse);
  px(ctx, x - 34, baseY - 114, 6, 10, '#c78c28');
  px(ctx, x - 33, baseY - 112, 4, 6, '#fff0a8');
  px(ctx, x + 28, baseY - 114, 6, 10, '#c78c28');
  px(ctx, x + 29, baseY - 112, 4, 6, '#fff0a8');

  // Central Gateway Archway Portal (Radiant Jade-Gold Heaven Light once unlocked)
  if (unlocked) {
    const pulse = 0.76 + Math.sin(time * 4.2) * 0.22;
    drawHalo(ctx, atlas, 'halo_gold', x, baseY - 64, 2.0, pulse);
    drawHalo(ctx, atlas, 'halo_jade', x, baseY - 64, 1.55, pulse * 0.7);
    ctx.fillStyle = `rgba(255, 226, 138, ${(0.36 + pulse * 0.22).toFixed(2)})`;
    ctx.fillRect(x - 22, baseY - 122, 44, 110);
    ctx.fillStyle = `rgba(218, 255, 238, ${(0.42 + pulse * 0.2).toFixed(2)})`;
    ctx.fillRect(x - 14, baseY - 118, 28, 106);
    ctx.fillStyle = `rgba(255, 252, 232, ${(0.64 + pulse * 0.24).toFixed(2)})`;
    ctx.fillRect(x - 7, baseY - 114, 14, 102);
  } else {
    // Sealed solid bronze-jade heavenly doors before Duo Boss falls
    px(ctx, x - 22, baseY - 122, 44, 110, '#182422');
    px(ctx, x - 20, baseY - 120, 19, 106, '#243a35');
    px(ctx, x + 1, baseY - 120, 19, 106, '#243a35');
    px(ctx, x - 1, baseY - 122, 2, 110, '#0e1413');
    // Golden door knockers & seal talisman
    px(ctx, x - 8, baseY - 68, 5, 5, '#d4a64a');
    px(ctx, x + 3, baseY - 68, 5, 5, '#d4a64a');
    ctx.fillStyle = 'rgba(130, 26, 46, 0.36)';
    ctx.fillRect(x - 22, baseY - 122, 44, 110);
  }
}

function drawSpiritLanterns(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  currentMap: MapId,
  cameraX: number,
  cameraY: number,
  nearestLantern: SpiritLantern | null,
  ghostCooldowns: Map<string, number>,
  bellSwings: Map<string, number>,
  pit2LeverPulled: boolean,
  time: number,
) {
  const lanterns = getLanternsForMap(currentMap);
  for (const lantern of lanterns) {
    if (
      lantern.x + 54 < cameraX ||
      lantern.x - 54 > cameraX + VIRTUAL_WIDTH ||
      lantern.y + 54 < cameraY ||
      lantern.y - 54 > cameraY + VIRTUAL_HEIGHT
    ) {
      continue;
    }

    const kind = lantern.kind ?? 'red';
    const lockedByLever = Boolean(lantern.requiresLever) && !pit2LeverPulled;
    const ghostCd = ghostCooldowns.get(lantern.id) ?? 0;
    const isPhasedOut = ghostCd > 0;
    const bellAmp = bellSwings.get(lantern.id) ?? 0;
    const swingOff = kind === 'bell' ? Math.round(Math.sin(time * 9) * bellAmp * 10) : 0;
    const bob = Math.round(Math.sin(time * 3.1 + lantern.x * 0.03 + lantern.y * 0.02) * (kind === 'bell' ? 1 : 2.5));
    const lx = Math.round(lantern.x + swingOff);
    const ly = Math.round(lantern.y + bob);
    const isTarget = nearestLantern?.id === lantern.id;
    const pulse = 0.78 + Math.sin(time * 6 + lantern.x) * 0.2;

    if (lockedByLever) {
      // Dim unlit lantern until Pit 2 lever is pulled
      px(ctx, lx - 5, ly - 4, 10, 10, '#18141a');
      px(ctx, lx - 3, ly - 2, 6, 6, '#38303b');
      continue;
    }

    if (kind === 'bell') {
      // Giant Swaying Bronze Spirit Bell (Chuông Đồng Cổ)
      drawHalo(ctx, atlas, 'halo_gold', lx, ly + 2, isTarget ? 1.25 : 0.92, pulse);
      px(ctx, lx - 1, ly - 18, 2, 10, '#806332'); // bronze hanging chain
      px(ctx, lx - 7, ly - 8, 14, 4, '#1a120a');
      px(ctx, lx - 6, ly - 7, 12, 3, '#a87d32');
      px(ctx, lx - 9, ly - 4, 18, 12, '#1a120a');
      px(ctx, lx - 8, ly - 3, 16, 10, '#8f6626');
      px(ctx, lx - 6, ly - 2, 5, 8, '#d9a94e'); // specular highlight
      px(ctx, lx - 10, ly + 7, 20, 4, '#1a120a');
      px(ctx, lx - 9, ly + 8, 18, 2, '#c4933b');
      px(ctx, lx - 2, ly + 10, 4, 3, '#ffe594'); // clapper
    } else if (kind === 'ghost') {
      // Translucent Cyan-White Ghost Lantern (phases out for 1.8s after grapple!)
      ctx.save();
      if (isPhasedOut) {
        ctx.globalAlpha = 0.26;
      } else {
        drawHalo(ctx, atlas, 'halo_soul', lx, ly, isTarget ? 1.15 : 0.85, pulse);
      }
      px(ctx, lx - 1, ly - 10, 2, 4, '#4e7382');
      px(ctx, lx - 6, ly - 4, 12, 10, '#0e1b24');
      px(ctx, lx - 5, ly - 3, 10, 8, isPhasedOut ? '#425159' : '#2597b8');
      px(ctx, lx - 3, ly - 2, 6, 6, isPhasedOut ? '#5f707a' : '#7ae9ff');
      px(ctx, lx - 1, ly - 1, 2, 4, '#ebfcff');
      px(ctx, lx - 1, ly + 8, 2, 5, '#59d2f2');
      ctx.restore();
    } else {
      // Standard Red Spirit Lantern (Đèn Hồn Đỏ)
      drawHalo(ctx, atlas, 'halo_crimson', lx, ly, isTarget ? 1.15 : 0.85, pulse);
      px(ctx, lx - 1, ly - 10, 2, 4, '#6e4e26');
      px(ctx, lx - 5, ly - 6, 10, 2, '#1c1215');
      px(ctx, lx - 4, ly - 5, 8, 1, '#a87e40');
      px(ctx, lx - 6, ly - 4, 12, 10, '#12080a');
      px(ctx, lx - 5, ly - 3, 10, 8, '#a61724');
      px(ctx, lx - 3, ly - 2, 6, 6, '#e83b3b');
      px(ctx, lx - 1, ly - 1, 2, 4, '#ffe5a3');
      px(ctx, lx - 4, ly + 6, 8, 2, '#1c1215');
      px(ctx, lx - 1, ly + 8, 2, 5, '#c92a2a');
    }

    // Crisp high-contrast pulsing [F] diamond reticle when player is within 340px grapple range!
    if (isTarget) {
      const r = 12.5 + Math.sin(time * 9.5) * 1.6;
      const cy = ly + 1;
      const accent = kind === 'ghost' ? '#8aeeff' : '#ffd966';
      const innerAccent = kind === 'ghost' ? '#e0fcff' : '#fff4cc';
      ctx.save();
      // Outer dark silhouette diamond for crisp high-contrast readability against bright sky or dark chasm
      ctx.strokeStyle = 'rgba(8, 4, 7, 0.92)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(lx, cy - r);
      ctx.lineTo(lx + r, cy);
      ctx.lineTo(lx, cy + r);
      ctx.lineTo(lx - r, cy);
      ctx.closePath();
      ctx.stroke();

      // Primary glowing gold / ghostly-cyan diamond reticle
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lx, cy - r);
      ctx.lineTo(lx + r, cy);
      ctx.lineTo(lx, cy + r);
      ctx.lineTo(lx - r, cy);
      ctx.closePath();
      ctx.stroke();

      // 4 crisp cardinal diamond corner ticks
      px(ctx, lx - 1, Math.round(cy - r) - 2, 2, 2, innerAccent);
      px(ctx, lx - 1, Math.round(cy + r) + 1, 2, 2, innerAccent);
      px(ctx, Math.round(lx - r) - 2, cy - 1, 2, 2, innerAccent);
      px(ctx, Math.round(lx + r) + 1, cy - 1, 2, 2, innerAccent);

      const bx = lx - 9;
      const by = ly - 27;
      px(ctx, bx - 1, by - 1, 20, 12, '#080407');
      px(ctx, bx, by, 18, 10, kind === 'ghost' ? '#0f2736' : '#2e1416');
      px(ctx, bx, by, 18, 1, accent);
      px(ctx, bx, by + 9, 18, 1, kind === 'ghost' ? '#2c82a3' : '#a87d2e');
      ctx.font = 'bold 7px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = innerAccent;
      ctx.fillText('[F]', lx, by + 7.5);
      ctx.restore();
    }
  }
}

function drawGrappleChain(ctx: CanvasRenderingContext2D, p: PlayerState, time: number) {
  const startX = Math.round(p.x + p.w / 2 + p.facing * 5);
  const startY = Math.round(p.y + 8);
  const endX = Math.round(p.grappleTargetX);
  const endY = Math.round(p.grappleTargetY);

  ctx.save();
  ctx.strokeStyle = 'rgba(235, 58, 66, 0.45)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(endX, endY);
  ctx.stroke();

  const dist = Math.hypot(endX - startX, endY - startY);
  const links = Math.max(6, Math.round(dist / 5));
  for (let i = 0; i <= links; i++) {
    const t = i / links;
    const lx = startX + (endX - startX) * t;
    const ly = startY + (endY - startY) * t + Math.sin(t * Math.PI + time * 18) * 1.2;
    px(ctx, lx - 2, ly - 1, 4, 3, i % 2 === 0 ? '#180c10' : '#ff6b6b');
    px(ctx, lx - 1, ly, 2, 1, i % 2 === 0 ? '#ffd27d' : '#fff0c2');
  }
  px(ctx, endX - 3, endY - 3, 6, 6, '#ffe5a3');
  ctx.restore();
}

function drawFogGate(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
  tone: 'jade' | 'crimson' = 'jade',
) {
  const topY = baseY - 128;
  for (let i = 0; i < 16; i++) {
    const y = topY + i * 8;
    const sway = Math.round(Math.sin(time * 3.6 + i * 0.65) * 4);
    ctx.fillStyle =
      tone === 'crimson'
        ? i % 2 === 0
          ? 'rgba(136, 22, 34, 0.5)'
          : 'rgba(46, 12, 24, 0.56)'
        : i % 2 === 0
          ? 'rgba(34, 96, 74, 0.46)'
          : 'rgba(18, 48, 42, 0.52)';
    ctx.fillRect(Math.floor(x - 8 + sway), y, 16, 10);
    ctx.fillStyle =
      tone === 'crimson' ? 'rgba(255, 112, 134, 0.36)' : 'rgba(116, 240, 184, 0.34)';
    ctx.fillRect(Math.floor(x - 3 - sway * 0.5), y + 2, 6, 6);
  }
}

function drawProjectiles(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  currentMap: MapId,
  projectiles: Projectile[],
  cameraX: number,
  cameraY: number,
  time: number,
) {
  for (const proj of projectiles) {
    if (proj.mapId !== currentMap) continue;
    if (
      proj.x + proj.w < cameraX - 64 ||
      proj.x > cameraX + VIRTUAL_WIDTH + 64 ||
      proj.y + proj.h < cameraY - 64 ||
      proj.y > cameraY + VIRTUAL_HEIGHT + 64
    ) {
      continue;
    }

    const cx = Math.round(proj.x + proj.w / 2);
    const cy = Math.round(proj.y + proj.h / 2);

    if (proj.kind === 'fire_arrow' || proj.kind === 'black_flame_arrow') {
      const dir = proj.vx >= 0 ? 1 : -1;
      const isBlackFlame = proj.kind === 'black_flame_arrow';
      drawHalo(
        ctx,
        atlas,
        proj.reflected ? 'halo_gold' : isBlackFlame ? 'halo_violet' : 'halo_amber',
        cx,
        cy,
        0.6,
        0.92,
      );
      px(ctx, cx - 7, cy - 1, 14, 2, '#140b18');
      px(ctx, cx - 6, cy, 12, 1, proj.reflected ? '#ffe994' : isBlackFlame ? '#b57cff' : '#c79a63');
      const tipX = dir === 1 ? cx + 5 : cx - 8;
      px(ctx, tipX, cy - 2, 4, 4, proj.reflected ? '#fff6bd' : isBlackFlame ? '#8b2cf5' : '#ff5e24');
      px(ctx, tipX + (dir === 1 ? 1 : 0), cy - 1, 2, 2, isBlackFlame ? '#f2d9ff' : '#fff7cc');
      const tailX = dir === 1 ? cx - 9 : cx + 5;
      px(ctx, tailX, cy - 2, 4, 4, proj.reflected ? '#ffd24d' : isBlackFlame ? '#30104a' : '#d92626');
    } else if (proj.kind === 'player_arrow' || proj.kind === 'player_heavy_arrow') {
      // Player Bow / Longbow Parabolic Arrow rotated strictly along velocity vector!
      const isHeavy = proj.kind === 'player_heavy_arrow';
      const ang = Math.atan2(proj.vy, proj.vx);
      if (isHeavy) {
        drawHalo(ctx, atlas, 'halo_jade', cx, cy, 0.55, 0.72);
      }
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      const len = isHeavy ? 18 : 14;
      // Dark crisp outline + wooden/ironwood arrow shaft
      ctx.fillStyle = '#120e0b';
      ctx.fillRect(-len / 2 - 1, -2, len + 2, 4);
      ctx.fillStyle = isHeavy ? '#92b886' : '#d4a464';
      ctx.fillRect(-len / 2, -1, len - 3, 2);
      // White/emerald fletching feathers at tail
      ctx.fillStyle = isHeavy ? '#bbf7d0' : '#f5ebd6';
      ctx.fillRect(-len / 2 - 1, -2, 4, 1);
      ctx.fillRect(-len / 2 - 1, 1, 4, 1);
      // Gleaming forged steel broadhead arrowhead
      ctx.fillStyle = isHeavy ? '#e6fff5' : '#eef5ff';
      ctx.fillRect(len / 2 - 4, -2, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(len / 2 - 1, -1, 3, 2);
      ctx.restore();
    } else if (proj.kind === 'heavy_slug') {
      // Heavy Arquebus Lead Cannonball / Slug with billowing gunpowder smoke trail!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_amber', cx, cy, 0.95, 0.9);
      // Trailing gunpowder smoke puffs
      ctx.save();
      ctx.globalAlpha = 0.55;
      px(ctx, cx - dir * 8 - 3, cy - 3, 6, 6, '#8c8882');
      ctx.globalAlpha = 0.32;
      px(ctx, cx - dir * 15 - 4, cy - 4, 8, 8, '#66635e');
      ctx.restore();
      // Fiery molten lead slug core
      px(ctx, cx - 5, cy - 4, 10, 8, '#1a110e');
      px(ctx, cx - 4, cy - 3, 8, 6, '#e6581c');
      px(ctx, cx - 2, cy - 2, 5, 4, '#ffd966');
      px(ctx, cx + dir * 1, cy - 1, 2, 2, '#ffffff');
    } else if (proj.kind === 'forget_mist_wave') {
      // Bùa Vong Tình emerald mist wave
      const pulse = 0.8 + Math.sin(time * 22) * 0.2;
      drawHalo(ctx, atlas, 'halo_jade', cx, cy, 1.35, pulse);
      px(ctx, proj.x, proj.y + 3, proj.w, proj.h - 6, '#145c44');
      px(ctx, proj.x + 2, proj.y + 1, proj.w - 4, proj.h - 2, '#34d399');
      px(ctx, proj.x + 4, proj.y + 3, proj.w - 8, 4, '#d1fae5');
    } else if (proj.kind === 'flame_dash_wave') {
      // Hỏa Ngục Xung Kích crimson flame wave
      const pulse = 0.85 + Math.sin(time * 28) * 0.15;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.4, pulse);
      px(ctx, proj.x, proj.y + 2, proj.w, proj.h - 4, '#991b1b');
      px(ctx, proj.x + 2, proj.y + 1, proj.w - 4, proj.h - 2, '#f97316');
      px(ctx, proj.x + 5, proj.y + 3, proj.w - 10, 4, '#fef08a');
    } else if (proj.kind === 'sky_thunder_bolt') {
      // Thiên Lôi Giáng Thế vertical black-gold bolt
      drawHalo(ctx, atlas, 'halo_gold', cx, cy, 1.65, 1);
      drawHalo(ctx, atlas, 'halo_violet', cx, cy, 1.25, 0.9);
      px(ctx, cx - 7, proj.y, 14, proj.h, '#1c092e');
      px(ctx, cx - 4, proj.y, 8, proj.h, '#facc15');
      px(ctx, cx - 1, proj.y, 2, proj.h, '#ffffff');
    } else if (proj.kind === 'spirit_wisp') {
      // Homing purple spirit orb summoned from Mạnh Bà's cauldron (deflectable with [K]!)
      const pulse = 0.8 + Math.sin(time * 16 + proj.x * 0.1) * 0.2;
      drawHalo(ctx, atlas, proj.reflected ? 'halo_gold' : 'halo_violet', cx, cy, 0.78, pulse);
      px(ctx, cx - 4, cy - 4, 8, 8, '#160821');
      px(ctx, cx - 3, cy - 3, 6, 6, proj.reflected ? '#ffd24d' : '#a84dff');
      px(ctx, cx - 1, cy - 1, 3, 3, proj.reflected ? '#ffffff' : '#f2d9ff');
      // Ghostly trail behind motion vector
      const tx = cx - Math.sign(proj.vx || 1) * 5;
      px(ctx, tx - 1, cy - 1, 3, 3, proj.reflected ? '#ffe994' : '#7326c9');
    } else if (proj.kind === 'crimson_shockwave') {
      // Phase 2 Enrage crimson ground shockwave!
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.15, 0.92);
      px(ctx, proj.x, proj.y + 4, proj.w, proj.h - 4, '#6e0d18');
      px(ctx, proj.x + 2, proj.y + 1, proj.w - 4, proj.h - 2, '#e6222e');
      px(ctx, proj.x + 4, proj.y, proj.w - 8, 4, '#ffba52');
      for (let i = 0; i < 4; i++) {
        const bx = proj.x + 2 + ((i * 7 + Math.floor(time * 30)) % Math.max(4, proj.w - 5));
        px(ctx, bx, proj.y - 3 - (i % 2) * 2, 2, 4, '#fff0b3');
      }
    } else if (proj.kind === 'lightning_blade') {
      // Blazing Crescent Lưỡi Kiếm Sét (Sky-Summoned Lightning Reversal Counter Wave!)
      const pulse = 0.85 + Math.sin(time * 38) * 0.15;
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_gold', cx, cy, 1.85, pulse);
      drawHalo(ctx, atlas, 'halo_violet', cx, cy, 1.45, pulse);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = '#180526';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(-6, 0, 20, -1.25, 1.25);
      ctx.stroke();
      ctx.strokeStyle = '#ffcf48';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(-5, 0, 20, -1.2, 1.2);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(-4, 0, 21, -1.1, 1.1);
      ctx.stroke();
      // Trailing sparks
      px(ctx, -12, -10, 6, 2, '#d28cff');
      px(ctx, -16, 0, 8, 2, '#ffe878');
      px(ctx, -12, 8, 6, 2, '#d28cff');
      ctx.restore();
    } else if (proj.kind === 'black_lightning') {
      // Lethal Weapon Black-Gold Lightning Strike (Phản Lôi mid-air with [Double Jump + J]!)
      const pulse = 0.8 + Math.sin(time * 32) * 0.2;
      drawHalo(ctx, atlas, proj.reflected ? 'halo_gold' : 'halo_crimson', cx, cy, 1.45, pulse);
      drawHalo(ctx, atlas, 'halo_violet', cx, cy, 1.15, pulse);
      px(ctx, proj.x, proj.y + 1, proj.w, proj.h - 2, proj.reflected ? '#e8a825' : '#14041f');
      px(ctx, proj.x + 2, proj.y + 2, proj.w - 4, proj.h - 4, proj.reflected ? '#fff6bd' : '#ffcf54');
      px(ctx, proj.x + 4, proj.y + 4, proj.w - 8, 2, '#ffffff');
      // Crackling zigzag arcs
      for (let z = 0; z < 3; z++) {
        const zx = proj.x + ((z * 9 + Math.floor(time * 40)) % Math.max(6, proj.w - 4));
        const zy = proj.y + (z % 2 === 0 ? -2 : proj.h);
        px(ctx, zx, zy, 3, 2, proj.reflected ? '#ffffff' : '#ff4d6d');
      }
    } else if (proj.kind === 'flintlock_bullet' || proj.kind === 'enemy_flintlock_bullet') {
      // Blazing flintlock bullet streak (silver-gold for player, fiery brass-crimson for Trần Hắc Thủy!)
      const dir = proj.vx >= 0 ? 1 : -1;
      const isEnemy = proj.kind === 'enemy_flintlock_bullet' && !proj.reflected;
      drawHalo(ctx, atlas, isEnemy ? 'halo_amber' : 'halo_gold', cx, cy, 0.56, 0.95);
      px(
        ctx,
        cx - dir * 11,
        cy - 1,
        11,
        2,
        isEnemy ? 'rgba(255, 148, 82, 0.78)' : 'rgba(255, 212, 120, 0.72)',
      );
      px(ctx, cx - 3, cy - 1, 6, 3, isEnemy ? '#ff8a3d' : '#f5c75c');
      px(ctx, cx - 1, cy - 1, 3, 2, '#ffffff');
    } else if (proj.kind === 'hellfire_talisman') {
      // Piercing Crimson-Gold Daoist Fire Talisman ("Bùa Hỏa Ngục")!
      const pulse = 0.82 + Math.sin(time * 26) * 0.18;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.05, pulse);
      drawHalo(ctx, atlas, 'halo_amber', cx, cy, 0.75, pulse);
      px(ctx, cx - 7, cy - 4, 14, 8, '#a8141e');
      px(ctx, cx - 5, cy - 3, 10, 6, '#f5b83d');
      px(ctx, cx - 3, cy - 2, 6, 4, '#fff2b8');
      px(ctx, cx - 2, cy - 1, 4, 2, '#d91e2e'); // crimson Daoist sigil stroke
      const tailX = cx - Math.sign(proj.vx || 1) * 9;
      px(ctx, tailX - 2, cy - 3, 5, 6, '#ff5924');
      px(ctx, tailX - 4, cy - 1, 4, 3, '#ffd25a');
    } else if (proj.kind === 'explosive_fire_talisman') {
      // Blazing Explosive Fire Talisman ("Liệt Hỏa Bạo Phù") with orbiting spark runes!
      const pulse = 0.85 + Math.sin(time * 32) * 0.15;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.45, pulse);
      drawHalo(ctx, atlas, 'halo_gold', cx, cy, 1.05, pulse);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.stroke();
      px(ctx, -8, -5, 16, 10, '#7f1d1d');
      px(ctx, -6, -4, 12, 8, '#f97316');
      px(ctx, -4, -2, 8, 4, '#fef08a');
      px(ctx, -1, -3, 2, 6, '#991b1b');
      for (let k = 0; k < 4; k++) {
        const ang = time * 14 + (k * Math.PI) / 2;
        px(ctx, Math.cos(ang) * 9 - 1, Math.sin(ang) * 9 - 1, 2, 2, '#fef08a');
      }
      ctx.restore();
    } else if (proj.kind === 'horse_fire_arc') {
      // Huyết Mã 180° sweeping crimson fireball
      const pulse = 0.8 + Math.sin(time * 22 + proj.x * 0.08) * 0.2;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 0.92, pulse);
      px(ctx, cx - 5, cy - 5, 10, 10, '#8f101a');
      px(ctx, cx - 4, cy - 4, 8, 8, '#ff4d1f');
      px(ctx, cx - 2, cy - 2, 4, 4, '#ffe58c');
    } else if (proj.kind === 'chain_pull') {
      // Mã Diện iron chain hook
      px(ctx, proj.x, proj.y + 3, proj.w, 4, '#1b1d24');
      px(ctx, proj.x + 2, proj.y + 4, proj.w - 4, 2, '#9aa8bd');
      px(ctx, cx + Math.sign(proj.vx || 1) * 7, cy - 3, 5, 6, '#e6eef7');
    } else if (proj.kind === 'hac_thuy_orb') {
      // Phù Thủy Sương Mù deflectable corrosive Hắc Thủy Orb!
      const pulse = 0.8 + Math.sin(time * 24 + proj.x * 0.1) * 0.2;
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 0.95, pulse);
      ctx.save();
      ctx.fillStyle = '#042f2e';
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ccfbf1';
      ctx.beginPath();
      ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (proj.kind === 'hac_thuy_wave') {
      // Đô Đốc Trần Hắc Thủy surging corrosive Hắc Thủy tidal ground wave!
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.15, 0.92);
      px(ctx, proj.x, proj.y + 4, proj.w, proj.h - 4, '#042f2e');
      px(ctx, proj.x + 2, proj.y + 2, proj.w - 4, proj.h - 4, '#0f766e');
      px(ctx, proj.x + 3, proj.y, proj.w - 6, 4, '#2dd4bf');
      for (let i = 0; i < 4; i++) {
        const bx = proj.x + 2 + ((i * 6 + Math.floor(time * 28)) % Math.max(4, proj.w - 5));
        const by = proj.y - 2 - (i % 2) * 2;
        px(ctx, bx, by, 3, 3, '#ccfbf1');
      }
    } else if (proj.kind === 'poison_stake_arrow') {
      // Xạ Thủ Ngọn Cọc venomous Tên Độc Hắc Thủy arrow
      const ang = Math.atan2(proj.vy, proj.vx);
      drawHalo(ctx, atlas, proj.reflected ? 'halo_gold' : 'halo_jade', cx, cy, 0.62, 0.9);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = '#062018';
      ctx.fillRect(-8, -2, 16, 4);
      ctx.fillStyle = proj.reflected ? '#fde047' : '#34d399';
      ctx.fillRect(-7, -1, 13, 2);
      ctx.fillStyle = proj.reflected ? '#ffffff' : '#a7f3d0';
      ctx.fillRect(4, -2, 4, 4);
      ctx.restore();
    } else if (proj.kind === 'water_jet_breath') {
      // Giao Long Con pressurized Hắc Thủy breath jet
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 0.95, 0.92);
      px(ctx, proj.x, proj.y + 1, proj.w, proj.h - 2, '#0c4a6e');
      px(ctx, proj.x + 2, proj.y + 2, proj.w - 4, Math.max(2, proj.h - 4), '#22d3ee');
      px(ctx, proj.x + 4, cy - 1, Math.max(3, proj.w - 8), 2, '#ecfeff');
    } else if (proj.kind === 'thuy_tinh_beam') {
      // Thủy Tinh "Thủy Tiễn Xuyên Tâm" high-pressure dark-cyan water lance beam
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.35, 0.96);
      px(ctx, proj.x, proj.y, proj.w, proj.h, '#062b38');
      px(ctx, proj.x + 2, proj.y + 2, proj.w - 4, Math.max(3, proj.h - 4), '#06b6d4');
      px(ctx, proj.x + 4, cy - 2, Math.max(4, proj.w - 8), 4, '#cffafe');
      px(ctx, proj.x + 6, cy - 1, Math.max(4, proj.w - 12), 2, '#ffffff');
    } else if (proj.kind === 'thuy_tinh_meteor') {
      // Thủy Tinh "Thiên Hà Nghịch Lưu" suspended sky Hắc Thủy orb + ground target warning ripple!
      const pulse = 0.8 + Math.sin(time * 22 + proj.x * 0.09) * 0.2;
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.15, pulse);
      // Telegraph target ripple directly beneath orb on Boss Arena floor
      if (proj.vy <= 15) {
        ctx.save();
        ctx.strokeStyle = `rgba(34, 211, 238, ${(0.55 + Math.sin(time * 16) * 0.3).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cx, ACT2_Z3_ARENA_FLOOR_Y - 2, 13, 3.6, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.35)';
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy + 7);
        ctx.lineTo(cx, ACT2_Z3_ARENA_FLOOR_Y - 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.fillStyle = '#042f2e';
      ctx.beginPath();
      ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#cffafe';
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (proj.kind === 'thuy_tinh_tsunami') {
      // Thủy Tinh "Hải Triều Dâng Trào" towering full-arena tidal wall!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.9, 0.92);
      ctx.save();
      const tGrad = ctx.createLinearGradient(0, proj.y, 0, proj.y + proj.h);
      tGrad.addColorStop(0, 'rgba(165, 243, 252, 0.92)');
      tGrad.addColorStop(0.24, 'rgba(6, 182, 212, 0.85)');
      tGrad.addColorStop(0.68, 'rgba(8, 72, 82, 0.92)');
      tGrad.addColorStop(1, 'rgba(4, 30, 36, 0.96)');
      ctx.fillStyle = tGrad;
      ctx.beginPath();
      if (dir > 0) {
        ctx.moveTo(proj.x, proj.y + proj.h);
        ctx.lineTo(proj.x, proj.y + 10);
        ctx.quadraticCurveTo(proj.x + proj.w * 0.65, proj.y - 6, proj.x + proj.w + 8, proj.y + 8);
        ctx.quadraticCurveTo(proj.x + proj.w - 4, proj.y + 18, proj.x + proj.w, proj.y + proj.h);
      } else {
        ctx.moveTo(proj.x + proj.w, proj.y + proj.h);
        ctx.lineTo(proj.x + proj.w, proj.y + 10);
        ctx.quadraticCurveTo(proj.x + proj.w * 0.35, proj.y - 6, proj.x - 8, proj.y + 8);
        ctx.quadraticCurveTo(proj.x + 4, proj.y + 18, proj.x, proj.y + proj.h);
      }
      ctx.closePath();
      ctx.fill();
      // Foaming crest curls
      ctx.strokeStyle = '#ecfeff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(proj.x + 2, proj.y + 6);
      ctx.quadraticCurveTo(cx, proj.y - 4, proj.x + proj.w - 2, proj.y + 6);
      ctx.stroke();
      ctx.restore();
    } else if (proj.kind === 'thuy_tinh_crescent') {
      // Thủy Tinh "Phản Chấn Thủy Kính" deflectable water-blade crescent!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, proj.reflected ? 'halo_gold' : 'halo_soul', cx, cy, 1.15, 0.95);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = proj.reflected ? '#facc15' : '#06b6d4';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(-4, 0, 14, -1.2, 1.2);
      ctx.stroke();
      ctx.strokeStyle = proj.reflected ? '#ffffff' : '#ecfeff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-3, 0, 15, -1.1, 1.1);
      ctx.stroke();
      ctx.restore();
    } else if (proj.kind === 'thuy_tinh_spear') {
      // Phase 2 aerial diagonal Hắc Thủy spear volley
      const ang = Math.atan2(proj.vy, proj.vx);
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 0.85, 0.94);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = '#083344';
      ctx.fillRect(-13, -3, 26, 6);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(-11, -2, 22, 4);
      ctx.fillStyle = '#ecfeff';
      ctx.fillRect(4, -1, 9, 2);
      ctx.restore();
    } else if (proj.kind === 'player_water_dragon') {
      // Player Boss-Soul Spell "Thủy Long Cuồng Nộ" surging jade-cyan water dragon wave!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.65, 0.96);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      // Coiling serpentine water body & glowing dragon jaws
      ctx.fillStyle = '#0e7490';
      ctx.beginPath();
      ctx.ellipse(-8, 0, 18, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.ellipse(2, -1, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ecfeff';
      ctx.beginPath();
      ctx.moveTo(10, -7);
      ctx.lineTo(22, -2);
      ctx.lineTo(14, 2);
      ctx.lineTo(20, 6);
      ctx.lineTo(8, 6);
      ctx.closePath();
      ctx.fill();
      // Glowing dragon eye
      px(ctx, 11, -3, 2, 2, '#fde047');
      ctx.restore();
    } else if (proj.kind === 'azure_sword_wave') {
      // Thiên Thanh Pháp Kiếm Heavy Slash: luminous azure-frost crescent sword-aura arc!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.32, 0.94);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(-6, 0, 14, -1.2, 1.2);
      ctx.stroke();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(-4, 0, 14, -1.12, 1.12);
      ctx.stroke();
      ctx.strokeStyle = '#f0f9ff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-2, 0, 14.5, -0.95, 0.95);
      ctx.stroke();
      px(ctx, 9, -6, 2, 2, '#e0f2fe');
      px(ctx, 11, 0, 2, 2, '#ffffff');
      px(ctx, 9, 5, 2, 2, '#7dd3fc');
      ctx.restore();
    } else if (proj.kind === 'acoustic_crescent') {
      // Mạc Thanh Âm "Ngũ Cung Trảm Âm": glowing jade-gold pentatonic sound-wave crescent!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, proj.reflected ? 'halo_gold' : 'halo_soul', cx, cy, 1.12, 0.95);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = proj.reflected ? '#facc15' : '#2dd4bf';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-5, 0, 13, -1.15, 1.15);
      ctx.stroke();
      ctx.strokeStyle = proj.reflected ? '#ffffff' : '#ecfeff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-3, 0, 14, -1.0, 1.0);
      ctx.stroke();
      // Subtle pentatonic harmonic trail ring
      ctx.strokeStyle = proj.reflected ? 'rgba(253, 224, 71, 0.55)' : 'rgba(94, 234, 212, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(-10, 0, 8, -0.9, 0.9);
      ctx.stroke();
      ctx.restore();
    } else if (proj.kind === 'acoustic_quake_wave') {
      // Mạc Thanh Âm "Trầm Âm Địa Chấn": travelling bass ground ripple erupting into jade crystal spikes!
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.05, 0.88);
      ctx.save();
      ctx.fillStyle = '#0f766e';
      ctx.beginPath();
      ctx.moveTo(proj.x, proj.y + proj.h);
      ctx.lineTo(proj.x + proj.w * 0.25, proj.y + 4);
      ctx.lineTo(proj.x + proj.w * 0.5, proj.y - 6);
      ctx.lineTo(proj.x + proj.w * 0.78, proj.y + 2);
      ctx.lineTo(proj.x + proj.w, proj.y + proj.h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5eead4';
      ctx.beginPath();
      ctx.moveTo(proj.x + 3, proj.y + proj.h);
      ctx.lineTo(proj.x + proj.w * 0.5, proj.y - 3);
      ctx.lineTo(proj.x + proj.w - 3, proj.y + proj.h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ecfeff';
      ctx.fillRect(Math.round(cx - 1), Math.round(proj.y - 1), 2, Math.max(4, proj.h - 2));
      ctx.restore();
    } else if (proj.kind === 'acoustic_echo_orb') {
      // Mạc Thanh Âm "Hồi Âm Cổ Động": bouncing resonant crystal echo orb with concentric rings
      const pulse = 0.8 + Math.sin(time * 18 + proj.x * 0.08) * 0.2;
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 0.95, pulse);
      ctx.save();
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 7 + Math.sin(time * 24) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f0f9ff';
      ctx.beginPath();
      ctx.arc(cx, cy, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (proj.kind === 'acoustic_sonic_beam') {
      // Mạc Thanh Âm "Đoạn Hồn Cao Âm": piercing horizontal sapphire-white harmonic beam
      drawHalo(ctx, atlas, 'halo_soul', cx, cy, 1.35, 0.95);
      px(ctx, proj.x, proj.y, proj.w, proj.h, 'rgba(14, 116, 144, 0.85)');
      px(ctx, proj.x + 2, proj.y + 2, Math.max(4, proj.w - 4), Math.max(3, proj.h - 4), '#38bdf8');
      px(ctx, proj.x + 4, cy - 1.5, Math.max(4, proj.w - 8), 3, '#f0f9ff');
      ctx.save();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.78)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      const steps = 8;
      for (let i = 0; i <= steps; i++) {
        const bx = proj.x + (proj.w * i) / steps;
        const by = cy + Math.sin(time * 38 + i * 1.4) * (proj.h * 0.35);
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      }
      ctx.stroke();
      ctx.restore();
    } else if (proj.kind === 'player_acoustic_burst') {
      // Player Spell "Thạch Cầm Chấn Hồn Khúc": sweeping pentatonic jade-gold shockwave!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_gold', cx, cy, 1.55, 0.95);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(dir, 1);
      ctx.strokeStyle = '#14b8a6';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(-8, 0, 22, -1.15, 1.15);
      ctx.stroke();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-6, 0, 20, -1.05, 1.05);
      ctx.stroke();
      ctx.strokeStyle = '#ecfeff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-4, 0, 23, -0.95, 0.95);
      ctx.stroke();
      ctx.restore();
    } else if (proj.kind === 'player_cinnabar_seal') {
      // Trấn Tà Chu Sa Chú: blazing vermilion Taoist cinnabar exorcism seal!
      const pulse = 0.85 + Math.sin(time * 32 + proj.x * 0.1) * 0.15;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.35, pulse);
      drawHalo(ctx, atlas, 'halo_gold', cx, cy, 0.9, pulse);
      ctx.save();
      ctx.translate(cx, cy);
      // Outer golden-vermilion exorcism ring
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.stroke();
      // Vermilion cinnabar square talisman stamp
      px(ctx, -7, -8, 14, 16, '#7f1d1d');
      px(ctx, -6, -7, 12, 14, '#dc2626');
      px(ctx, -4, -5, 8, 10, '#f59e0b');
      // Calligraphic chu-sa seal strokes
      px(ctx, -3, -4, 6, 1, '#7f1d1d');
      px(ctx, -1, -4, 2, 8, '#7f1d1d');
      px(ctx, -3, 0, 6, 1, '#fef08a');
      px(ctx, -2, 3, 4, 1, '#7f1d1d');
      ctx.restore();
    } else if (proj.kind === 'ember_bomb') {
      // Tàn Binh Hỏa Ngục arcing clay ember grenade trailing bright sparks
      const pulse = 0.8 + Math.sin(time * 28 + proj.x) * 0.2;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 0.85, pulse);
      ctx.save();
      ctx.fillStyle = '#291512';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
      px(ctx, cx - 1, cy - 5, 2, 2, '#fef08a');
      ctx.restore();
    } else if (proj.kind === 'thorn_spike') {
      // Yêu Cây Gai Độc & Mộc Vương razor-sharp ironwood thorn needle
      const ang = Math.atan2(proj.vy, proj.vx);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = '#261411';
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-6, -3);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-6, 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#a3e635';
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(1, -1.5);
      ctx.lineTo(1, 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (proj.kind === 'flame_ground_wave') {
      // Chu Xích Viêm blazing fire ground wave sweeping across ruined shrine stones
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.35, 0.95);
      px(ctx, proj.x, proj.y + 4, proj.w, proj.h - 4, '#991b1b');
      px(ctx, proj.x + 2, proj.y + 2, Math.max(4, proj.w - 4), Math.max(3, proj.h - 4), '#f97316');
      px(ctx, proj.x + 4, proj.y - 2, Math.max(4, proj.w - 8), 5, '#fef08a');
      for (let i = 0; i < 4; i++) {
        const fx = proj.x + 2 + ((i * 7 + Math.floor(time * 30)) % Math.max(4, proj.w - 5));
        px(ctx, fx, proj.y - 5 - (i % 2) * 3, 2, 4, i % 2 === 0 ? '#fb923c' : '#fef08a');
      }
    } else if (proj.kind === 'ash_breath_plume') {
      // Mộc Vương sweeping ground-level burning ash & ember cloud
      const flicker = 0.72 + Math.sin(time * 24 + proj.x * 0.1) * 0.25;
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 1.25, flicker);
      ctx.save();
      ctx.fillStyle = 'rgba(41, 21, 18, 0.78)';
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(7, proj.w * 0.55), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(234, 88, 12, 0.72)';
      ctx.beginPath();
      ctx.arc(cx + Math.sin(time * 20) * 2, cy - 1, Math.max(4.5, proj.w * 0.35), 0, Math.PI * 2);
      ctx.fill();
      px(ctx, cx - 2, cy - 2, 2, 2, '#fef08a');
      px(ctx, cx + 2, cy + 1, 2, 2, '#fb923c');
      ctx.restore();
    } else if (proj.kind === 'falling_branch') {
      // Mộc Vương Phase 2 falling burning canopy timber branch
      drawHalo(ctx, atlas, 'halo_crimson', cx, cy, 0.9, 0.85);
      px(ctx, proj.x, proj.y, proj.w, proj.h, '#261411');
      px(ctx, proj.x + 1, proj.y + 1, Math.max(2, proj.w - 2), Math.max(3, proj.h - 2), '#4f3225');
      px(ctx, proj.x, proj.y + proj.h - 4, proj.w, 4, '#f97316');
      px(ctx, cx - 1, proj.y + proj.h - 2, 2, 3, '#fef08a');
    } else {
      // Mạnh Bà sweeping glowing emerald Canh Vong Tình ground wave!
      drawHalo(ctx, atlas, 'halo_jade', cx, cy, 1.05, 0.9);
      px(ctx, proj.x, proj.y + 4, proj.w, proj.h - 4, '#135c3e');
      px(ctx, proj.x + 2, proj.y + 2, proj.w - 4, proj.h - 4, '#24a871');
      px(ctx, proj.x + 4, proj.y, proj.w - 8, 5, '#72ffbe');
      for (let i = 0; i < 4; i++) {
        const bx = proj.x + 3 + ((i * 7 + Math.floor(time * 24)) % Math.max(4, proj.w - 6));
        const by = proj.y - 2 - (i % 2) * 2;
        px(ctx, bx, by, 3, 3, '#c8ffe6');
      }
    }
  }
}

// --- HUYẾT HỎA ĐỊA NGỤC: BUBBLING SÔNG LỬA ÂM TI, FIRE TRAILS, SKY PILLARS & QUEST NPCS ---

function drawLavaZones(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  for (const lz of LAVA_ZONES) {
    if (
      lz.x + lz.w < cameraX - 56 ||
      lz.x > cameraX + VIRTUAL_WIDTH + 56 ||
      lz.y + lz.h < cameraY - 56 ||
      lz.y > cameraY + VIRTUAL_HEIGHT + 56
    ) {
      continue;
    }
    const wallW = 24;
    const lipY = lz.y - 10;
    const bedH = 26;
    const basinBottomY = lz.y + lz.h;

    // 1. Thick Solid Carved Obsidian Rock Basin (Left Bank, Right Bank & Deep Basalt Riverbed)
    // Deep volcanic stone riverbed foundation underneath the molten pool
    px(ctx, lz.x - wallW, basinBottomY - 2, lz.w + wallW * 2, bedH, '#161015');
    px(ctx, lz.x - wallW + 2, basinBottomY, lz.w + wallW * 2 - 4, 5, '#2b1c22');
    // Cracked magma veins baked into the obsidian riverbed
    for (let sx = lz.x - wallW + 8; sx < lz.x + lz.w + wallW - 10; sx += 20) {
      px(ctx, sx, basinBottomY + 6, 12, 6, '#1f151b');
      px(ctx, sx + 2, basinBottomY + 14, 9, 5, '#120c10');
      px(ctx, sx + 5, basinBottomY + 3, 2, 3, '#6e1e19');
    }

    // Left & Right Thick Obsidian Containment Walls rising above the magma surface
    px(ctx, lz.x - wallW, lipY, wallW + 3, lz.h + 12, '#1a1217');
    px(ctx, lz.x - wallW, lipY, wallW + 3, 4, '#36272e');
    px(ctx, lz.x - 4, lipY + 4, 4, lz.h + 4, '#4d1b1b'); // Inner heated stone bevel
    px(ctx, lz.x + lz.w - 3, lipY, wallW + 3, lz.h + 12, '#1a1217');
    px(ctx, lz.x + lz.w - 3, lipY, wallW + 3, 4, '#36272e');
    px(ctx, lz.x + lz.w, lipY + 4, 4, lz.h + 4, '#4d1b1b'); // Inner heated stone bevel
    // Masonry seam notches on left & right obsidian banks
    for (let ry = lipY + 6; ry < basinBottomY; ry += 10) {
      px(ctx, lz.x - wallW + 3, ry, wallW - 8, 2, '#0f0a0d');
      px(ctx, lz.x + lz.w + 5, ry, wallW - 8, 2, '#0f0a0d');
    }

    // 2. Molten Crimson-Orange Magma Channel nested cleanly inside the obsidian rock basin
    px(ctx, lz.x, lz.y + 4, lz.w, lz.h - 4, '#6e0d12');
    px(ctx, lz.x, lz.y + 2, lz.w, 6, '#cc2418');
    px(ctx, lz.x, lz.y, lz.w, 3, '#ff681f');
    // Animated incandescent magma waves & bursting bubbles
    for (let bx = lz.x + 6; bx < lz.x + lz.w - 8; bx += 22) {
      const wave = Math.round(Math.sin(time * 5.2 + bx * 0.08) * 1.5);
      px(ctx, bx, lz.y + wave, 12, 2, '#ffd25a');
      const pop = (time * 2.2 + bx * 0.03) % 1;
      if (pop < 0.6) {
        const by = lz.y - 2 - Math.round(pop * 7);
        px(ctx, bx + 4, by, 3, 3, pop < 0.35 ? '#ff7c24' : '#fff0a6');
      }
    }
    drawHalo(ctx, atlas, 'halo_crimson', lz.x + lz.w * 0.5, lz.y + 4, Math.min(2.6, lz.w / 140), 0.55);
  }
}

function drawAncientPoetryStatue(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  floorY: number,
  time: number,
) {
  const pulse = 0.55 + Math.sin(time * 2.4) * 0.25;
  // Subtle blue-jade celestial incense glow around weathered ancient stele & guardian statue
  drawHalo(ctx, atlas, 'halo_jade', x, floorY - 26, 0.72, 0.32 * pulse);

  // Two-tier moss-weathered stone pedestal
  px(ctx, x - 14, floorY - 4, 28, 4, '#2b2c33');
  px(ctx, x - 11, floorY - 8, 22, 4, '#3c3e47');
  px(ctx, x - 10, floorY - 8, 20, 1, '#687680');

  // Weathered Ancient Guardian Stele Slab (Bia Tượng Đá Cổ)
  px(ctx, x - 9, floorY - 38, 18, 30, '#363a42');
  px(ctx, x - 8, floorY - 41, 16, 4, '#474c57');
  px(ctx, x - 6, floorY - 44, 12, 3, '#545b69');
  // Carved guardian relief silhouette & faintly glowing ancient Sino-Vietnamese rune columns
  px(ctx, x - 7, floorY - 36, 14, 26, '#262930');
  const runeColor = `rgba(126, 228, 255, ${(0.38 + pulse * 0.35).toFixed(2)})`;
  for (let col = 0; col < 3; col++) {
    const rx = x - 5 + col * 4;
    for (let row = 0; row < 5; row++) {
      if ((col + row) % 2 === 0 || row === 2) {
        px(ctx, rx, floorY - 33 + row * 4, 2, 2, runeColor);
      }
    }
  }
  // Weathered cracks & ancient moss patches
  px(ctx, x + 5, floorY - 35, 3, 2, '#2d4740');
  px(ctx, x - 9, floorY - 14, 4, 2, '#2d4740');
  px(ctx, x + 3, floorY - 24, 5, 1, '#1a1c22');

  // Small stone incense bowl at statue base with rising faint blue incense smoke wisps
  px(ctx, x - 4, floorY - 11, 8, 3, '#4c463d');
  px(ctx, x - 1, floorY - 14, 2, 3, '#63c5ff');
  for (let i = 0; i < 4; i++) {
    const phase = (time * 0.85 + i * 0.25) % 1;
    const sx = Math.round(x + Math.sin(time * 2.2 + i * 1.9) * (2.5 + phase * 3.5));
    const sy = Math.round(floorY - 15 - phase * 26);
    const alpha = Math.max(0, (1 - phase) * 0.55);
    px(ctx, sx, sy, i % 2 === 0 ? 2 : 1, 2, `rgba(148, 224, 255, ${alpha.toFixed(2)})`);
  }
}

function drawFireTrails(
  ctx: CanvasRenderingContext2D,
  trails: FireTrailHazard[],
  currentMap: MapId,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  for (const t of trails) {
    if (t.mapId !== currentMap) continue;
    if (
      t.x + t.w < cameraX - 16 ||
      t.x > cameraX + VIRTUAL_WIDTH + 16 ||
      t.y < cameraY - 32 ||
      t.y - 24 > cameraY + VIRTUAL_HEIGHT
    ) {
      continue;
    }
    const ratio = Math.max(0, Math.min(1, t.life / t.maxLife));
    const h = Math.max(4, Math.round((8 + Math.sin(time * 20 + t.x) * 3) * ratio));
    px(ctx, t.x, t.y - h, t.w, h, '#c91c22');
    px(ctx, t.x + 2, t.y - Math.max(2, h - 2), Math.max(2, t.w - 4), Math.max(2, h - 2), '#ff6c1f');
    px(ctx, t.x + 4, t.y - Math.max(2, Math.floor(h * 0.6)), Math.max(2, t.w - 8), Math.max(2, Math.floor(h * 0.5)), '#ffe68c');
  }
}

function drawSkyLightningPillars(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  pillars: SkyLightningPillar[],
  currentMap: MapId,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  for (const p of pillars) {
    if (p.mapId !== currentMap) continue;
    const halfW = Math.round((p.width ?? 30) * 0.5);
    if (p.x + halfW + 24 < cameraX || p.x - halfW - 24 > cameraX + VIRTUAL_WIDTH) continue;
    const h = p.yBottom - p.yTop;
    if (p.yBottom < cameraY - 20 || p.yTop > cameraY + VIRTUAL_HEIGHT + 20) continue;

    if (p.acousticJade) {
      if (!p.struck) {
        // Mạc Thanh Âm Phase 2 "Thiên Địa Cộng Hưởng" harmonic blue-jade column telegraph
        const blink = Math.floor(time * 24) % 2 === 0;
        const chargeProg = Math.max(0, Math.min(1, 1 - Math.max(0, p.timer - 0.28) / Math.max(0.01, p.maxTelegraph)));
        const beamW = Math.max(8, Math.round(halfW * 2 * (0.42 + chargeProg * 0.58)));
        ctx.fillStyle = blink ? 'rgba(56, 189, 248, 0.28)' : 'rgba(45, 212, 191, 0.22)';
        ctx.fillRect(Math.round(p.x - beamW / 2), Math.round(p.yTop), beamW, Math.round(h));
        px(ctx, p.x - 1, p.yTop, 2, h, blink ? '#e0f2fe' : '#5eead4');
        ctx.save();
        ctx.strokeStyle = blink ? '#7dd3fc' : '#2dd4bf';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(p.x, p.yBottom - 3, halfW, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        drawHalo(ctx, atlas, 'halo_soul', p.x, p.yBottom - 12, 1.2, 0.72 + chargeProg * 0.25);
      } else {
        // Erupting Luminous Blue-Jade Acoustic Resonance Pillar!
        drawHalo(ctx, atlas, 'halo_soul', p.x, p.yBottom - 26, 2.0, 1.0);
        px(ctx, p.x - halfW, p.yTop, halfW * 2, h, 'rgba(8, 51, 68, 0.78)');
        px(ctx, p.x - Math.round(halfW * 0.65), p.yTop, Math.round(halfW * 1.3), h, '#0ea5e9');
        px(ctx, p.x - Math.round(halfW * 0.35), p.yTop, Math.round(halfW * 0.7), h, '#5eead4');
        px(ctx, p.x - 2, p.yTop, 4, h, '#f0fdfa');
        ctx.save();
        for (let r = 0; r < 3; r++) {
          const ry = p.yBottom - 18 - r * 36 + Math.sin(time * 16 + r) * 4;
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.75)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.ellipse(p.x, ry, halfW + 5, 4.5, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      continue;
    }

    if (p.lethalSkyStrike) {
      if (!p.struck) {
        // Dramatic 0.85s Sky-Summoned Black-Gold Lightning Telegraph (Lôi Phạt Thiên Giáng)
        const blink = Math.floor(time * 28) % 2 === 0;
        const chargeProg = Math.max(0, Math.min(1, 1 - Math.max(0, p.timer - 0.3) / Math.max(0.01, p.maxTelegraph)));
        const beamW = Math.max(10, Math.round(halfW * 2 * (0.45 + chargeProg * 0.55)));
        ctx.fillStyle = blink ? 'rgba(255, 206, 72, 0.28)' : 'rgba(220, 42, 68, 0.26)';
        ctx.fillRect(Math.round(p.x - beamW / 2), Math.round(p.yTop), beamW, Math.round(h));
        px(ctx, p.x - 2, p.yTop, 4, h, blink ? '#ffe878' : '#ff4252');
        // Pulsing ground impact danger zone ring
        px(ctx, p.x - halfW, p.yBottom - 4, halfW * 2, 4, blink ? '#ff2a38' : '#ffe878');
        drawHalo(ctx, atlas, 'halo_gold', p.x, p.yBottom - 12, 1.45, 0.65 + chargeProg * 0.35);
        drawHalo(ctx, atlas, 'halo_crimson', p.x, p.yBottom - 12, 1.25, 0.72);
      } else {
        // Massive Vertical Black-Gold Heavenly Lightning Bolt crashing from the sky!
        drawHalo(ctx, atlas, 'halo_gold', p.x, p.yBottom - 26, 2.2, 1.0);
        drawHalo(ctx, atlas, 'halo_violet', p.x, p.yBottom - 26, 1.8, 0.95);
        px(ctx, p.x - halfW, p.yTop, halfW * 2, h, 'rgba(18, 4, 28, 0.88)');
        px(ctx, p.x - Math.round(halfW * 0.65), p.yTop, Math.round(halfW * 1.3), h, '#e8a825');
        px(ctx, p.x - Math.round(halfW * 0.38), p.yTop, Math.round(halfW * 0.76), h, '#fff099');
        px(ctx, p.x - 3, p.yTop, 6, h, '#ffffff');
        // Crackling jagged side arcs along the vertical shaft
        for (let ay = p.yTop + 12; ay < p.yBottom - 12; ay += 22) {
          const jx = Math.round(Math.sin(time * 54 + ay) * (halfW * 0.75));
          px(ctx, p.x + jx - 4, ay, 8, 2, '#ffe878');
        }
      }
      continue;
    }

    if (!p.struck) {
      // Flickering violet-crimson warning telegraph beam before sky strike!
      const blink = Math.floor(time * 24) % 2 === 0;
      ctx.fillStyle = blink ? 'rgba(255, 72, 118, 0.36)' : 'rgba(186, 84, 255, 0.24)';
      ctx.fillRect(Math.round(p.x - 10), Math.round(p.yTop), 20, Math.round(h));
      px(ctx, p.x - 1, p.yTop, 2, h, blink ? '#ff85a1' : '#d28cff');
      drawHalo(ctx, atlas, 'halo_violet', p.x, p.yBottom - 16, 1.0, 0.78);
    } else {
      // Blazing vertical black-gold sky lightning strike!
      drawHalo(ctx, atlas, 'halo_violet', p.x, p.yBottom - 26, 1.5, 0.95);
      px(ctx, p.x - 12, p.yTop, 24, h, 'rgba(34, 8, 52, 0.85)');
      px(ctx, p.x - 7, p.yTop, 14, h, '#c77dff');
      px(ctx, p.x - 3, p.yTop, 6, h, '#ffe680');
      px(ctx, p.x - 1, p.yTop, 2, h, '#ffffff');
    }
  }
}

function drawKnightSpiritNpc(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  questState: KnightQuestState,
  time: number,
) {
  const bob = Math.round(Math.sin(time * 2.8) * 2);
  const pulse = 0.72 + Math.sin(time * 4.5) * 0.2;
  drawHalo(ctx, atlas, 'halo_soul', x, baseY - 22 + bob, 1.15, pulse);

  ctx.save();
  ctx.globalAlpha = 0.86;
  // Tattered spectral cavalry lance banner planted beside him
  px(ctx, x - 14, baseY - 46, 2, 46, '#36586b');
  px(ctx, x - 13, baseY - 44, 1, 44, '#8ae5ff');
  const wave = Math.round(Math.sin(time * 5) * 2);
  px(ctx, x - 24 + wave, baseY - 43, 10, 14, '#7a1929');
  px(ctx, x - 22 + wave, baseY - 41, 6, 9, '#c9384a');

  // Spectral Armored Vietnamese Cavalry Spirit (Linh Hồn Kỵ Sĩ Vô Danh)
  px(ctx, x - 6, baseY - 12 + bob, 12, 12, '#1d3c4d');
  px(ctx, x - 7, baseY - 26 + bob, 14, 15, '#2b596e');
  px(ctx, x - 5, baseY - 25 + bob, 10, 12, '#5ec7e0');
  px(ctx, x - 8, baseY - 26 + bob, 4, 6, '#96ebff'); // shoulder pauldron
  px(ctx, x + 4, baseY - 26 + bob, 4, 6, '#96ebff');
  // Ghostly lamellar helmet & glowing cyan visor eyes
  px(ctx, x - 5, baseY - 35 + bob, 10, 9, '#2b596e');
  px(ctx, x - 4, baseY - 34 + bob, 8, 7, '#7ce8ff');
  px(ctx, x - 2, baseY - 31 + bob, 5, 2, '#0a1b24');
  px(ctx, x - 1, baseY - 31 + bob, 1, 1, '#ffffff');
  px(ctx, x + 2, baseY - 31 + bob, 1, 1, '#ffffff');
  px(ctx, x - 1, baseY - 39 + bob, 2, 4, '#d92638'); // helmet plume
  ctx.restore();

  // Floating quest marker ("!" or "?") when quest not yet completed
  if (questState !== 'completed') {
    const my = baseY - 48 + bob;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#090608';
    ctx.fillText(questState === 'not_started' ? '!' : '?', x + 1, my + 1);
    ctx.fillStyle = questState === 'not_started' ? '#ffd25a' : '#7ae9ff';
    ctx.fillText(questState === 'not_started' ? '!' : '?', x, my);
  }
}

function drawOldManNpc(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  alreadyMet: boolean,
  time: number,
) {
  const breathe = Math.round(Math.sin(time * 2.1) * 1);
  const pulse = 0.65 + Math.sin(time * 3.2) * 0.2;
  drawHalo(ctx, atlas, 'halo_gold', x, baseY - 16, 0.95, pulse * 0.72);

  // Broken jade step he is sitting on
  px(ctx, x - 11, baseY - 7, 22, 7, '#27202b');
  px(ctx, x - 10, baseY - 7, 20, 2, '#5a4e66');

  // Hunched mysterious Elder Sweeper with bamboo broom & conical hat (nón lá)
  px(ctx, x - 6, baseY - 19 + breathe, 12, 13, '#1f1a1d'); // dark peasant cloak
  px(ctx, x - 5, baseY - 18 + breathe, 10, 11, '#3b3236');
  px(ctx, x - 4, baseY - 14 + breathe, 8, 2, '#7d6844'); // worn sash
  // White beard & enigmatic golden eye glint beneath bamboo conical hat
  px(ctx, x - 4, baseY - 25 + breathe, 8, 6, '#bfa991');
  px(ctx, x - 4, baseY - 21 + breathe, 5, 4, '#ebe4d8'); // long white beard
  px(ctx, x - 3, baseY - 23 + breathe, 2, 1, '#ffd452'); // enigmatic eye glint
  // Vietnamese bamboo nón lá (conical hat)
  px(ctx, x - 10, baseY - 26 + breathe, 20, 2, '#8c7246');
  px(ctx, x - 7, baseY - 28 + breathe, 14, 2, '#b09159');
  px(ctx, x - 4, baseY - 30 + breathe, 8, 2, '#c9ab6f');
  px(ctx, x - 1, baseY - 32 + breathe, 2, 2, '#e3c98d');
  // Bamboo broom resting at his side
  px(ctx, x + 7, baseY - 31, 2, 27, '#6b5230');
  px(ctx, x + 5, baseY - 6, 6, 6, '#9c7e44');
  px(ctx, x + 4, baseY - 2, 8, 2, '#bda05e');

  if (!alreadyMet) {
    const my = baseY - 39 + breathe;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#090608';
    ctx.fillText('!', x + 1, my + 1);
    ctx.fillStyle = '#ffe27a';
    ctx.fillText('!', x, my);
  }
}

function drawSoulOrbs(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  orbs: SoulOrb[],
  currentMap: MapId,
  time: number,
) {
  for (let i = 0; i < orbs.length; i++) {
    const o = orbs[i];
    if (!o.active || o.mapId !== currentMap) continue;
    const ox = Math.round(o.x);
    const oy = Math.round(o.y);
    const pulse = 0.78 + Math.sin(time * 18 + i) * 0.22;
    drawHalo(ctx, atlas, o.hue === 'gold' ? 'halo_gold' : 'halo_soul', ox, oy, 0.55, pulse);
    // Crisp glowing cyan/gold pixel soul wisp + miniature trailing spark
    px(ctx, ox - 2, oy - 2, 4, 4, o.hue === 'gold' ? '#d49a2a' : '#25b7d9');
    px(ctx, ox - 1, oy - 1, 2, 2, o.hue === 'gold' ? '#fff7c2' : '#d6fbff');
    const tailX = ox - Math.round(o.vx * 0.018);
    const tailY = oy - Math.round(o.vy * 0.018);
    px(ctx, tailX, tailY, 2, 2, o.hue === 'gold' ? '#ffd97a' : '#7ae9ff');
  }
}

// Vertical shimmering item pickup light pillar (Vàng kim for Key/Chest, Trắng bạc for Herbs)
function drawItemLightBeam(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  gold: boolean,
  time: number,
) {
  const shimmer = 0.55 + Math.sin(time * 5.2 + x * 0.07) * 0.25;
  const beamH = gold ? 44 : 32;
  ctx.save();
  ctx.fillStyle = gold
    ? `rgba(248, 202, 86, ${(0.22 * shimmer).toFixed(2)})`
    : `rgba(220, 232, 246, ${(0.2 * shimmer).toFixed(2)})`;
  ctx.fillRect(Math.round(x - 3), Math.round(groundY - beamH), 6, beamH);
  ctx.fillStyle = gold
    ? `rgba(255, 242, 178, ${(0.62 * shimmer).toFixed(2)})`
    : `rgba(246, 250, 255, ${(0.56 * shimmer).toFixed(2)})`;
  ctx.fillRect(Math.round(x - 1), Math.round(groundY - beamH + 4), 2, beamH - 4);
  // Rising tiny pixel sparkle mote inside beam
  const moteY = groundY - 6 - ((time * 22 + x) % (beamH - 8));
  px(ctx, x - 1, moteY, 2, 2, gold ? '#fff6bd' : '#ffffff');
  ctx.restore();
}

function drawWorldItems(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  currentMap: MapId,
  items: WorldItem[],
  cameraX: number,
  cameraY: number,
  time: number,
) {
  const lenhBai = atlas.get('prop_lenh_bai');
  const chestClosed = atlas.get('prop_chest_closed');
  const chestOpen = atlas.get('prop_chest_open');

  for (const item of items) {
    if (item.mapId !== currentMap) continue;
    if (
      item.x + 36 < cameraX ||
      item.x - 36 > cameraX + VIRTUAL_WIDTH ||
      item.y + 48 < cameraY ||
      item.y - 64 > cameraY + VIRTUAL_HEIGHT
    ) {
      continue;
    }

    if (
      item.kind === 'ruong_co' ||
      item.kind === 'ruong_than_thiet' ||
      item.kind === 'ruong_khoi_than_thiet_lon' ||
      item.kind === 'ruong_than_thiet_nguyen_khoi' ||
      item.kind === 'ruong_chia_khoa' ||
      item.kind === 'ruong_giap_tran_nam' ||
      item.kind === 'ruong_chia_khoa_nam_thien' ||
      item.kind === 'ruong_thuy_hanh_phu'
    ) {
      const sprite = item.collected ? chestOpen : chestClosed;
      if (!item.collected) {
        drawItemLightBeam(ctx, item.x, item.y, true, time);
        const pulse = 0.75 + Math.sin(time * 3.8 + item.x * 0.02) * 0.22;
        const haloKey =
          item.kind === 'ruong_chia_khoa' || item.kind === 'ruong_thuy_hanh_phu'
            ? 'halo_jade'
            : item.kind === 'ruong_than_thiet' ||
                item.kind === 'ruong_khoi_than_thiet_lon' ||
                item.kind === 'ruong_than_thiet_nguyen_khoi' ||
                item.kind === 'ruong_giap_tran_nam' ||
                item.kind === 'ruong_chia_khoa_nam_thien'
              ? 'halo_gold'
              : 'halo_crimson';
        drawHalo(ctx, atlas, haloKey, item.x, item.y - 11, 0.92, pulse);
      }
      drawBaked(ctx, sprite, item.x - sprite.width / 2, item.y - sprite.bottomRow, 1, 1);
      continue;
    }

    if (item.kind === 'ruong_than_huyet_sat' || item.kind === 'ruong_than_loi_dinh') {
      // Hidden Sacred Ember Stone Altar (Đàn Tế Ẩn Hồi I / Đàn Rồng Chìm Hồi II)
      const cx = Math.round(item.x);
      const by = Math.round(item.y + 14);
      const isLightning = item.kind === 'ruong_than_loi_dinh';
      const pulse = 0.78 + Math.sin(time * 4.4 + cx * 0.03) * 0.22;
      if (!item.collected) {
        drawItemLightBeam(ctx, cx, by - 6, true, time);
        drawHalo(
          ctx,
          atlas,
          isLightning ? 'halo_gold' : 'halo_crimson',
          cx,
          by - 15,
          1.15,
          pulse,
        );
      }
      // Carved stone altar pedestal
      px(ctx, cx - 13, by - 4, 26, 4, '#18141a');
      px(ctx, cx - 11, by - 11, 22, 7, isLightning ? '#1e323d' : '#2a1a1f');
      px(ctx, cx - 9, by - 13, 18, 2, isLightning ? '#385866' : '#523038');
      // Carved bronze brazier bowl holding the sacred ember
      px(ctx, cx - 7, by - 17, 14, 4, '#3d2817');
      px(ctx, cx - 6, by - 16, 12, 2, '#92671d');
      if (!item.collected) {
        const hover = Math.round(Math.sin(time * 5) * 1.5);
        px(ctx, cx - 4, by - 22 + hover, 8, 6, isLightning ? '#0ea5e9' : '#b91c1c');
        px(ctx, cx - 3, by - 21 + hover, 6, 4, isLightning ? '#fde047' : '#ef4444');
        px(ctx, cx - 1, by - 20 + hover, 2, 2, '#ffffff');
      }
      continue;
    }

    if (
      item.kind === 'ruong_manh_bau_ruou' ||
      item.kind === 'ruong_hat_giong_co_thu' ||
      item.kind === 'ruong_bach_dang_secret' ||
      item.kind === 'ruong_rung_thieng_secret' ||
      item.kind === 'ruong_thuy_mon_z4' ||
      item.kind === 'ruong_hang_te_co_thu'
    ) {
      // Ornate Heavy Iron Chest (Rương Sắt Cổ) with riveted iron bands & subtle golden glints
      const cx = Math.round(item.x);
      const by = Math.round(item.y + 14);
      const isSeed =
        item.kind === 'ruong_hat_giong_co_thu' ||
        item.kind === 'ruong_bach_dang_secret' ||
        item.kind === 'ruong_rung_thieng_secret';
      const isCrimsonChest = item.kind === 'ruong_hang_te_co_thu';
      if (!item.collected) {
        drawItemLightBeam(ctx, cx, by - 4, true, time);
        const pulse = 0.72 + Math.sin(time * 3.6 + cx * 0.03) * 0.24;
        drawHalo(ctx, atlas, isSeed ? 'halo_jade' : isCrimsonChest ? 'halo_crimson' : 'halo_gold', cx, by - 11, 0.96, pulse);
      }
      // Heavy iron chest body (22x14)
      px(ctx, cx - 11, by - 13, 22, 13, '#0b0e14');
      px(ctx, cx - 10, by - 12, 20, 11, '#222b36');
      px(ctx, cx - 9, by - 11, 18, 9, '#313d4d');
      // Heavy arched iron lid (open or closed)
      if (item.collected) {
        px(ctx, cx - 11, by - 19, 22, 6, '#151c24');
        px(ctx, cx - 9, by - 18, 18, 4, '#2a3442');
        px(ctx, cx - 9, by - 12, 18, 3, '#0b0e14');
      } else {
        px(ctx, cx - 11, by - 15, 22, 5, '#18202a');
        px(ctx, cx - 10, by - 14, 20, 3, '#3b4a5e');
        px(ctx, cx - 8, by - 14, 16, 1, '#64748b');
      }
      // Vertical reinforced iron straps & rivets
      px(ctx, cx - 8, by - 14, 3, 13, '#171f29');
      px(ctx, cx + 5, by - 14, 3, 13, '#171f29');
      px(ctx, cx - 7, by - 12, 1, 2, '#94a3b8');
      px(ctx, cx + 6, by - 12, 1, 2, '#94a3b8');
      px(ctx, cx - 7, by - 5, 1, 2, '#94a3b8');
      px(ctx, cx + 6, by - 5, 1, 2, '#94a3b8');
      // Ornate golden lockplate & shimmering glint
      px(ctx, cx - 2, by - 11, 4, 5, '#92671d');
      px(ctx, cx - 1, by - 10, 2, 3, isSeed ? '#6ee7b7' : isCrimsonChest ? '#fb923c' : '#fde047');
      if (!item.collected && Math.sin(time * 5.2 + cx) > 0.35) {
        px(ctx, cx - 1, by - 13, 2, 2, '#fffbeb');
      }
      continue;
    }

    if (item.kind === 'corpse_giai_doc') {
      // Fallen dike soldier corpse cradling scroll & antidote vials (stays visible after looting)
      px(ctx, item.x - 10, item.y - 5, 20, 5, '#1d2b2e');
      px(ctx, item.x - 8, item.y - 7, 12, 4, '#364d4f');
      px(ctx, item.x + 5, item.y - 6, 5, 5, '#4b3428'); // helmet/head slumped
      px(ctx, item.x - 12, item.y - 8, 5, 8, '#593d2b'); // splintered shield
      if (!item.collected) {
        drawItemLightBeam(ctx, item.x, item.y - 4, true, time);
        drawHalo(ctx, atlas, 'halo_soul', item.x, item.y - 9, 0.85, 0.72 + Math.sin(time * 4) * 0.22);
      }
      continue;
    }

    if (item.collected) continue;

    const bob = Math.round(Math.sin(time * 4 + item.x) * 2);
    if (item.kind === 'lenh_bai') {
      drawItemLightBeam(ctx, item.x, item.y, true, time);
      drawHalo(ctx, atlas, 'halo_gold', item.x, item.y - 14 + bob * 0.5, 0.95, 0.88);
      drawBaked(
        ctx,
        lenhBai,
        item.x - lenhBai.width / 2,
        item.y - lenhBai.bottomRow + bob * 0.5,
        1,
        1,
      );
    } else if (item.kind === 'ngoc_boi_tran_son') {
      // Glowing Ngọc Bội Trấn Sơn floating above mossy shattered stone pedestal in Lower Root Cavern!
      const pulse = 0.78 + Math.sin(time * 4.5 + item.x * 0.04) * 0.22;
      drawItemLightBeam(ctx, item.x, item.y, true, time);
      drawHalo(ctx, atlas, 'halo_gold', item.x, item.y - 14 + bob, 1.1, pulse);
      drawHalo(ctx, atlas, 'halo_jade', item.x, item.y - 14 + bob, 0.8, pulse);
      px(ctx, item.x - 9, item.y - 3, 18, 3, '#2b201c');
      px(ctx, item.x - 7, item.y - 5, 14, 2, '#4a362e');
      // Jade Sơn Thánh pendant & crimson silk cord
      px(ctx, item.x - 1, item.y - 22 + bob, 2, 4, '#dc2626');
      px(ctx, item.x - 5, item.y - 18 + bob, 10, 11, '#064e3b');
      px(ctx, item.x - 4, item.y - 17 + bob, 8, 9, '#10b981');
      px(ctx, item.x - 2, item.y - 15 + bob, 4, 5, '#fef08a');
      px(ctx, item.x - 1, item.y - 7 + bob, 2, 3, '#f59e0b');
    } else if (item.kind === 'manh_ngu_linh_an_1') {
      const pulse = 0.8 + Math.sin(time * 4.4 + item.x * 0.03) * 0.2;
      drawItemLightBeam(ctx, item.x, item.y, true, time);
      drawHalo(ctx, atlas, 'halo_gold', item.x, item.y - 12 + bob, 1.2, pulse);
      px(ctx, item.x - 10, item.y - 3, 20, 3, '#1e293b');
      px(ctx, item.x - 8, item.y - 5, 16, 2, '#475569');
      px(ctx, item.x - 6, item.y - 19 + bob, 12, 12, '#78350f');
      px(ctx, item.x - 5, item.y - 18 + bob, 10, 10, '#f59e0b');
      px(ctx, item.x - 3, item.y - 16 + bob, 6, 6, '#a855f7');
      px(ctx, item.x - 2, item.y - 14 + bob, 4, 3, '#fef3c7');
    } else if (item.kind === 'spell_scroll') {
      // Glowing discoverable 16th-century Đại Việt Folk / Taoist Talisman floating above weathered shrine stone!
      const isBell = item.spellId === 'kim_cang_phu';
      const isWind = item.spellId === 'than_hanh_phu';
      const haloKey = isBell ? 'halo_gold' : isWind ? 'halo_jade' : 'halo_crimson';
      const outerCol = isBell ? '#451a03' : isWind ? '#064e3b' : '#450a0a';
      const bodyCol = isBell ? '#f59e0b' : isWind ? '#10b981' : '#dc2626';
      const coreCol = isBell ? '#fef08a' : isWind ? '#d1fae5' : '#fde047';
      const pulse = 0.78 + Math.sin(time * 4.5 + item.x * 0.04) * 0.22;
      drawItemLightBeam(ctx, item.x, item.y, true, time);
      drawHalo(ctx, atlas, haloKey, item.x, item.y - 12 + bob, 1.05, pulse);
      // Small weathered stone altar plinth
      px(ctx, item.x - 8, item.y - 3, 16, 3, '#1f2937');
      px(ctx, item.x - 6, item.y - 5, 12, 2, '#374151');
      // Floating glowing Daoist scroll / talisman
      px(ctx, item.x - 5, item.y - 18 + bob, 10, 12, outerCol);
      px(ctx, item.x - 4, item.y - 17 + bob, 8, 10, bodyCol);
      px(ctx, item.x - 2, item.y - 15 + bob, 4, 6, coreCol);
      // Wooden scroll rollers top & bottom
      px(ctx, item.x - 6, item.y - 19 + bob, 12, 2, '#92671d');
      px(ctx, item.x - 6, item.y - 7 + bob, 12, 2, '#92671d');
    } else if (item.kind === 'herb_drop') {
      drawItemLightBeam(ctx, item.x, item.y + 10, false, time);
      const herbKey = item.herbId ?? 'bi_ngan';
      const haloKey =
        herbKey === 'bi_ngan' || herbKey === 'huyet_duong_xi'
          ? 'halo_crimson'
          : herbKey === 'hoa_u_lan' || herbKey === 'suong_mu_thao'
            ? 'halo_buff_blue'
            : herbKey === 'thuy_lien_den' || herbKey === 'mat_dang'
              ? 'halo_jade'
              : 'halo_gold';
      drawHalo(ctx, atlas, haloKey, item.x, item.y - 3 + bob, 0.8, 0.85 + Math.sin(time * 4 + item.x) * 0.15);
      drawDetailedItemIcon(ctx, herbKey, Math.round(item.x), Math.round(item.y - 2 + bob), 0.9);
    }
  }
}

function drawShrineAt(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  lit: boolean,
  shrineWaveTimer: number,
  time: number,
  emergeProgress = 1,
) {
  const clampedEmerge = Math.max(0, Math.min(1, emergeProgress));
  const easedEmerge = 1 - Math.pow(1 - clampedEmerge, 3);
  const riseOffset = Math.round((1 - easedEmerge) * 34);
  const y = baseY + riseOffset;
  const censer = atlas.get('prop_shrine');

  // Rising golden fissure glow while emerging from the arena stone/water floor
  if (clampedEmerge < 1) {
    ctx.save();
    const glowA = Math.max(0.25, 1 - clampedEmerge * 0.55);
    ctx.fillStyle = `rgba(255, 198, 72, ${glowA.toFixed(2)})`;
    ctx.fillRect(Math.round(x - 18), Math.round(baseY - 3), 36, 4);
    drawHalo(ctx, atlas, 'halo_gold', x, baseY - 6, 1.35, glowA);
    ctx.beginPath();
    ctx.rect(Math.round(x - 44), Math.round(baseY - 90), 88, 90);
    ctx.clip();
  }

  // Warm circular pixel-dithered crimson-amber firelight halo
  const flicker = 0.92 + Math.sin(time * 11 + x * 0.05) * 0.08;
  drawHalo(ctx, atlas, 'halo_shrine', x, y - 26, lit ? 1.22 : 0.9, flicker);

  // Baked Bronze Three-Legged Dragon Censer
  drawBaked(ctx, censer, x - censer.width / 2, y - censer.bottomRow, 1, 1);

  // Multi-tongue animated pixel fire rising from the censer bowl
  const f1 = Math.round(Math.sin(time * 13 + x) * 2);
  const f2 = Math.round(Math.cos(time * 17 + x) * 2);
  const boost = lit ? 7 : 0;
  const bowlY = y - 24;
  px(ctx, x - 8, bowlY - 9 - boost, 16, 10 + boost, '#a81822');
  px(ctx, x - 6 + f1 * 0.4, bowlY - 15 - boost, 12, 13 + boost, '#e84a27');
  px(ctx, x - 3 + f2 * 0.5, bowlY - 21 - boost, 7, 12 + boost, '#f5a623');
  px(ctx, x - 1 + f1 * 0.5, bowlY - 15 - boost * 0.5, 3, 7, '#fff3bf');

  // 3 Planted Glowing Red Incense Sticks inside the censer bowl once lit!
  if (lit) {
    const offsets = [-4, 0, 4];
    for (let i = 0; i < 3; i++) {
      const ix = x + offsets[i];
      px(ctx, ix, bowlY - 10, 1, 9, '#b51e28');
      px(ctx, ix, bowlY - 11, 1, 2, i === 1 ? '#fff2a8' : '#ff7b29');
      const smokeY = bowlY - 13 - Math.floor((time * 14 + i * 5) % 14);
      const smokeX = ix + Math.round(Math.sin(time * 3.5 + i * 2.1) * 2);
      ctx.fillStyle = 'rgba(224, 212, 198, 0.45)';
      ctx.fillRect(smokeX, smokeY, 1, 2);
    }
  }

  if (clampedEmerge < 1) {
    ctx.restore();
  }

  // Expanding warm golden-amber light wave on incense offering completion (strictly clamped radius >= 2)
  if (shrineWaveTimer > 0) {
    const prog = Math.max(0, Math.min(1, 1 - shrineWaveTimer / 0.85));
    const radius = Math.max(2, 10 + prog * 115);
    const alpha = Math.max(0, (1 - prog) * 0.85);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#ffbe4f';
    ctx.lineWidth = Math.max(1, 4 * (1 - prog * 0.6));
    ctx.beginPath();
    ctx.arc(x, baseY - 28, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff5cc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, baseY - 28, Math.max(2, radius - 3), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawTamQuanArch(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
  sealed: boolean,
) {
  const y = baseY;

  // Monumental East-Asian Tam Quan Archway
  px(ctx, x - 26, y - 92, 12, 92, '#241c21');
  px(ctx, x - 24, y - 92, 3, 92, '#3d3038');
  px(ctx, x + 14, y - 92, 12, 92, '#241c21');
  px(ctx, x + 16, y - 92, 3, 92, '#3d3038');

  // Double-tiered curved upturned pagoda archway roof
  drawCurvedPagodaRoof(ctx, x, y - 92, 76, 10, '#1e161b', '#2d2129', '#473640');
  drawCurvedPagodaRoof(ctx, x, y - 103, 56, 8, '#171015', '#261b22', '#3f2f39');

  // Gold plaque at lintel center
  px(ctx, x - 10, y - 96, 20, 6, '#6e4e20');
  px(ctx, x - 8, y - 95, 16, 4, '#c9973e');

  // Portal veil (subtle open breeze on Zone 1->2 arch; shimmering spirit seal on Zone 3 portal)
  if (sealed) {
    const mistPulse = 0.34 + Math.sin(time * 2.8) * 0.1;
    ctx.fillStyle = `rgba(38, 130, 96, ${mistPulse.toFixed(2)})`;
    ctx.fillRect(x - 14, y - 89, 28, 89);
  } else if (x === PORTAL_ZONE3_X) {
    const mistPulse = 0.28 + Math.sin(time * 2.6) * 0.1;
    ctx.fillStyle = `rgba(186, 36, 44, ${mistPulse.toFixed(2)})`;
    ctx.fillRect(x - 14, y - 89, 28, 89);
    ctx.fillStyle = `rgba(245, 198, 122, ${(mistPulse * 0.55).toFixed(2)})`;
    ctx.fillRect(x - 8, y - 85, 16, 85);
  }
}

// --- PROTAGONIST RENDERING (100% SIDE-PROFILE 2D PROCEDURAL SKELETAL RIG + SOCKETED WEAPON) ---
function drawPlayer(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  p: PlayerState,
  time: number,
) {
  const cx = Math.round(p.x + p.w / 2);
  const bottomY = Math.round(p.y + p.h);

  ctx.save();

  // Blink during non-dash i-frames
  if (p.invulnTimer > 0 && p.action !== 'dash' && Math.floor(time * 24) % 2 === 0) {
    ctx.globalAlpha = 0.65;
  }

  // Subtle circular herb buff aura glow behind warrior
  if (p.activeBuffs.length > 0 && p.action !== 'dead') {
    const primaryHerb = p.activeBuffs[0].herbId;
    const haloKey =
      primaryHerb === 'bi_ngan' || primaryHerb === 'huyet_duong_xi'
        ? 'halo_buff_red'
        : primaryHerb === 'bun_lanh' ||
            primaryHerb === 'hoa_u_lan' ||
            primaryHerb === 'suong_mu_thao'
          ? 'halo_buff_blue'
          : primaryHerb === 'mat_dang' || primaryHerb === 'thuy_lien_den'
            ? 'halo_jade'
            : primaryHerb === 're_da_ngan_nam'
              ? 'halo_gold'
              : 'halo_buff_ash';
    drawHalo(ctx, atlas, haloKey, cx, bottomY - 18, 1.0, 0.85);
  }

  // Golden circular shimmer aura during the 200ms Perfect Deflect window!
  if (p.action === 'deflect' && p.deflectTimer <= 0.2) {
    drawHalo(ctx, atlas, 'halo_gold', cx + p.facing * 8, bottomY - 20, 0.95, 1.0);
  }

  const variant = p.hitFlashTimer > 0 ? 'flash' : 'normal';
  renderPlayerRig(ctx, p, time, variant);

  // Blazing Súng Hỏa Mai muzzle flash burst right in front of the player!
  if (p.muzzleFlashTimer > 0) {
    const mx = Math.round(cx + p.facing * 14);
    const my = Math.round(bottomY - 17);
    drawHalo(ctx, atlas, 'halo_gold', mx, my, 1.05, 1.0);
    px(ctx, mx - 4, my - 4, 8, 8, '#ff9824');
    px(ctx, mx - 2, my - 2, 5, 5, '#fff6c2');
    px(ctx, mx + p.facing * 4, my - 1, 8, 2, '#ffffff');
    px(ctx, mx + p.facing * 2, my - 6, 2, 12, '#ffe58c');
  }

  // Crackling Black-Gold Electric Aura when player has caught Sky-Summoned Lightning mid-air!
  if (p.lightningChargeTimer > 0 && p.action !== 'dead') {
    const pulse = 0.8 + Math.sin(time * 42) * 0.2;
    drawHalo(ctx, atlas, 'halo_gold', cx, bottomY - 16, 1.45, pulse);
    drawHalo(ctx, atlas, 'halo_violet', cx, bottomY - 16, 1.15, pulse);
    for (let z = 0; z < 4; z++) {
      const ang = time * 18 + (z * Math.PI) / 2;
      const sx = cx + Math.round(Math.cos(ang) * 12);
      const sy = bottomY - 16 + Math.round(Math.sin(ang) * 12);
      px(ctx, sx - 2, sy - 1, 5, 2, z % 2 === 0 ? '#ffe878' : '#d28cff');
      px(ctx, sx, sy - 2, 2, 4, '#ffffff');
    }
  }

  // Kim Cang Hộ Thể Phù — Golden-Amber Taoist Golden-Bell Ward dome around the warrior!
  const hasKimCang =
    p.action !== 'dead' && p.activeBuffs.some((b) => b.remaining > 0 && b.effectId === 'kim_cang_phu');
  if (hasKimCang) {
    const pulse = 0.75 + Math.sin(time * 8) * 0.2;
    drawHalo(ctx, atlas, 'halo_gold', cx, bottomY - 17, 1.38, pulse * 0.8);
    ctx.save();
    ctx.strokeStyle = `rgba(253, 224, 71, ${(0.52 + Math.sin(time * 7) * 0.18).toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, bottomY - 14, 16, Math.PI, Math.PI * 2);
    ctx.lineTo(cx + 16, bottomY);
    ctx.lineTo(cx - 16, bottomY);
    ctx.closePath();
    ctx.stroke();
    // Orbiting Taoist golden rune sparks
    for (let g = 0; g < 3; g++) {
      const ang = time * 3.4 + (g * Math.PI * 2) / 3;
      const gx = cx + Math.round(Math.cos(ang) * 15);
      const gy = bottomY - 16 + Math.round(Math.sin(ang) * 6);
      px(ctx, gx - 1, gy - 1, 2, 2, '#fef08a');
    }
    ctx.restore();
  }

  // Thần Hành Phong Phù — Swirling emerald-jade wind ribbons trailing around the warrior's legs!
  const hasThanHanh =
    p.action !== 'dead' && p.activeBuffs.some((b) => b.remaining > 0 && b.effectId === 'than_hanh_phu');
  if (hasThanHanh) {
    ctx.save();
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.72)';
    ctx.lineWidth = 1.3;
    for (let w = 0; w < 2; w++) {
      const phase = time * 10 + w * Math.PI;
      const wy = bottomY - 5 - w * 7;
      ctx.beginPath();
      ctx.moveTo(cx - p.facing * 14, wy + Math.sin(phase) * 2.5);
      ctx.quadraticCurveTo(cx, wy - Math.cos(phase) * 3, cx + p.facing * 12, wy + Math.sin(phase + 1) * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Hỏa Vũ Hộ Thân Chú — Orbiting bright flame sparks & warm fiery talisman ring around player!
  if ((p.emberWardTimer ?? 0) > 0 && p.action !== 'dead') {
    const pulse = 0.78 + Math.sin(time * 11) * 0.2;
    drawHalo(ctx, atlas, 'halo_crimson', cx, bottomY - 16, 1.35, pulse * 0.75);
    ctx.save();
    ctx.strokeStyle = `rgba(251, 146, 60, ${(0.55 + Math.sin(time * 9) * 0.2).toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 15, 19, 10, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let f = 0; f < 5; f++) {
      const ang = time * 5.2 + (f * Math.PI * 2) / 5;
      const fx = cx + Math.round(Math.cos(ang) * 19);
      const fy = bottomY - 15 + Math.round(Math.sin(ang) * 9);
      px(ctx, fx - 1, fy - 2, 3, 3, '#f97316');
      px(ctx, fx, fy - 1, 2, 2, '#fef08a');
    }
    ctx.restore();
  }

  ctx.restore();
}

// --- ENEMY RENDERING (PROCEDURAL SKELETAL RIGS FOR VONG HỒN & QUỶ SAI + BAKED OÁN HỒN) ---
function drawEnemy(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  e: EnemyEntity,
  time: number,
) {
  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  const variant = e.hitFlashTimer > 0 ? 'flash' : 'normal';
  let topBarY = bottomY - 36;

  const isDying = e.state === 'dying';
  const deathElapsed = isDying ? Math.max(0, ENEMY_DEATH_DURATION_SEC - e.stateTimer) : 0;
  const collapseT = isDying ? Math.min(1, deathElapsed / ENEMY_DEATH_COLLAPSE_SEC) : 0;
  const dissolveT = isDying
    ? Math.max(
        0,
        Math.min(
          1,
          (deathElapsed - ENEMY_DEATH_COLLAPSE_SEC) /
            Math.max(0.01, ENEMY_DEATH_DURATION_SEC - ENEMY_DEATH_COLLAPSE_SEC),
        ),
      )
    : 0;

  ctx.save();
  if (isDying) {
    // 0.0s..0.5s: Full-opacity kneeling collapse; 0.5s..1.4s: smooth ash dissolution fade!
    ctx.globalAlpha = Math.max(0, 1 - dissolveT);
  }

  if (hasAct1BossRig(e.type)) {
    const isP2 = Boolean(e.phase2Triggered);
    if (!isDying) {
      drawGroundedShadow(ctx, cx, bottomY + 1, e.type === 'nguu_dau' ? 20 : 16, 4, 0.58);
      if (isP2 || e.type === 'manh_ba' || e.type === 'huyet_ma') {
        drawSpectralAura(ctx, cx, bottomY - Math.round(e.h * 0.55), time, {
          radiusX: isP2 ? 28 : 20,
          radiusY: Math.round(e.h * 0.55),
          primaryColor:
            e.type === 'manh_ba'
              ? isP2 ? '#dc2626' : '#059669'
              : isP2 ? '#7e22ce' : '#dc2626',
          secondaryColor: '#fbbf24',
          coreColor: '#ffffff',
          particleStyle: 'embers',
          particleCount: isP2 ? 7 : 4,
          phase2: isP2,
        });
      }
    }
    const info = renderAct1BossHumanoid(ctx, e, time, variant);
    topBarY = info.topY;
  } else if (hasAct2BossRig(e.type)) {
    const isP2 = Boolean(e.phase2Triggered);
    if (!isDying) {
      drawGroundedShadow(ctx, cx, bottomY + 1, e.type === 'moc_vuong' ? 22 : 16, 4, 0.58);
      if (isP2 || e.type === 'moc_vuong') {
        drawSpectralAura(ctx, cx, bottomY - Math.round(e.h * 0.55), time, {
          radiusX: isP2 ? 30 : 22,
          radiusY: Math.round(e.h * 0.55),
          primaryColor:
            e.type === 'thuy_tinh' || e.type === 'tran_hac_thuy'
              ? '#0ea5e9'
              : e.type === 'mac_thanh_am'
                ? '#10b981'
                : e.type === 'moc_vuong'
                  ? isP2 ? '#9333ea' : '#22c55e'
                  : isP2 ? '#7e22ce' : '#dc2626',
          secondaryColor:
            e.type === 'thuy_tinh' || e.type === 'tran_hac_thuy'
              ? '#67e8f9'
              : e.type === 'mac_thanh_am' || e.type === 'moc_vuong'
                ? '#6ee7b7'
                : '#fbbf24',
          coreColor: '#ffffff',
          particleStyle:
            e.type === 'thuy_tinh' ? 'lightning' : e.type === 'moc_vuong' ? 'leaves' : 'embers',
          particleCount: isP2 ? 7 : 4,
          phase2: isP2,
        });
      }
    }
    const info = renderAct2BossHumanoid(ctx, e, time, variant);
    topBarY = info.topY;

    if (e.type === 'moc_vuong') {
      const floorY = ACT2_Z4_FLOOR_Y;
      if ((e.inhaleTimer ?? 0) > 0) {
        const coreX = cx + e.facing * 8;
        const coreY = bottomY - 46;
        drawHalo(ctx, atlas, 'halo_crimson', coreX, coreY, 1.45, 0.7 + Math.sin(time * 28) * 0.3);
      }
      if (e.eruptSpikes && e.eruptSpikes.length > 0) {
        for (const sp of e.eruptSpikes) {
          const sx = Math.round(sp.x);
          if (sp.telegraph > 0) {
            drawHalo(ctx, atlas, 'halo_crimson', sx, floorY - 3, 1.05, 0.7 + Math.sin(time * 32 + sx) * 0.3);
            px(ctx, sx - 16, floorY - 2, 32, 3, '#ea580c');
            px(ctx, sx - 10, floorY - 3, 20, 2, '#fef08a');
          } else {
            drawHalo(ctx, atlas, 'halo_crimson', sx, floorY - 22, 1.05, 0.85);
            for (let s = -1; s <= 1; s++) {
              const ox = sx + s * 10;
              const sh = s === 0 ? 54 : 38;
              px(ctx, ox - 5, floorY - sh, 10, sh, '#24120f');
              px(ctx, ox - 3, floorY - sh + 4, 5, sh - 4, '#5c3624');
              px(ctx, ox - 1, floorY - sh, 2, 6, e.phase2Triggered ? '#c084fc' : '#f97316');
            }
          }
        }
      }
      if (e.canopyVines && e.canopyVines.length > 0) {
        drawHalo(ctx, atlas, 'halo_gold', 7560, 108, 1.35, 0.78 + Math.sin(time * 14) * 0.22);
        drawHalo(ctx, atlas, 'halo_gold', 8040, 108, 1.35, 0.78 + Math.sin(time * 14 + 1) * 0.22);
        for (const v of e.canopyVines) {
          const swayX = v.x + Math.sin(time * 6.5 + v.phase) * 34;
          const dropProg = Math.min(1, (1.85 - v.timer) / 0.35);
          const endY = -10 + dropProg * (floorY - 6);
          for (let ty = 0; ty < endY; ty += 4) {
            const frac = ty / Math.max(1, endY);
            const tx = v.x + (swayX - v.x) * frac;
            px(ctx, tx - 2, ty, 4, 4, '#2e1410');
            px(ctx, tx - 1, ty, 2, 4, '#9a3412');
          }
        }
      }
      if (e.branchTelegraphs && e.branchTelegraphs.length > 0) {
        for (const bt of e.branchTelegraphs) {
          if (bt.telegraph > 0) {
            px(ctx, bt.x - 10, -20, 20, floorY + 20, 'rgba(253, 224, 71, 0.24)');
            px(ctx, bt.x - 10, floorY - 3, 20, 3, '#f97316');
          }
        }
      }
    }
  } else if (hasAct3BossRig(e.type)) {
    if (!isDying && !e.ambushHidden && (e.burrowTimer ?? 0) <= 0) {
      drawGroundedShadow(ctx, cx, bottomY + 1, e.isBoss ? 14 : 10, e.isBoss ? 4 : 3, 0.48);
    }
    if (!isDying && (e.isBoss || e.duelSparring)) {
      drawSpectralAura(ctx, cx, bottomY - Math.round(e.h * 0.5), time, {
        radiusX: e.type === 'le_thanh_ha' ? 18 : 22,
        radiusY: Math.round(e.h * 0.52),
        primaryColor: e.type === 'le_thanh_ha' ? '#f43f5e' : e.type === 'thiet_giap_thu_thanh' ? '#d97706' : '#dc2626',
        secondaryColor: e.type === 'le_thanh_ha' ? '#fda4af' : '#fde68a',
        coreColor: '#ffffff',
        particleStyle: e.type === 'le_thanh_ha' ? 'leaves' : 'embers',
        particleCount: 5,
        phase2: Boolean(e.phase2Triggered),
      });
    }
    const info = renderAct3BossHumanoid(ctx, e, time, variant);
    topBarY = info.topY;
    if ((e.flintSparkTimer ?? 0) > 0 && e.state === 'windup' && !isDying) {
      const sparkX = cx + e.facing * 11;
      const sparkY = bottomY - 22;
      drawHalo(ctx, atlas, 'halo_amber', sparkX, sparkY, 0.55, 0.85);
      px(ctx, sparkX - 2, sparkY - 2, 4, 4, '#fef08a');
    }
    if (e.shieldBlockActive && !isDying) {
      const shX = cx + e.facing * 9;
      px(ctx, shX - 1, bottomY - 24, 2, 16, '#fbbf24');
    }
  } else if (hasBlasphemousEnemyRig(e.type)) {
    if (!isDying && !e.ambushHidden && (e.burrowTimer ?? 0) <= 0) {
      drawGroundedShadow(ctx, cx, bottomY + 1, 10, 3, 0.45);
    }
    const info = renderBlasphemousEnemy(ctx, e, time, variant);
    topBarY = info.topY;
  } else {
    topBarY = renderZone5FallbackEnemy(ctx, atlas, e, time, variant);
  }

  // Intense bright flame tongues licking across burning enemies (especially roaring on wood spirits & Mộc Vương!)
  if ((e.burnTimer ?? 0) > 0 && e.state !== 'dying') {
    const isWood =
      e.type === 'moc_tinh' ||
      e.type === 'moc_tinh_kho_heo' ||
      e.type === 'yeu_cay_gai_doc' ||
      e.type === 'moc_vuong';
    const flameCount = e.type === 'moc_vuong' ? 8 : isWood ? 5 : 3;
    drawHalo(ctx, atlas, 'halo_crimson', cx, bottomY - e.h * 0.5, e.type === 'moc_vuong' ? 1.8 : 1.05, 0.85);
    for (let f = 0; f < flameCount; f++) {
      const fx = cx + Math.sin(time * 14 + f * 2.1) * (e.w * 0.42);
      const fy = bottomY - 6 - ((time * 36 + f * 13) % Math.max(16, e.h * 0.88));
      const fh = 5 + ((f + Math.floor(time * 18)) % 4);
      px(ctx, fx - 2, fy, 4, fh, '#ea580c');
      px(ctx, fx - 1, fy + 1, 2, Math.max(2, fh - 2), '#fef08a');
    }
  }

  // Subtle emerald-green aura under feet when afflicted by "Trì Trệ Vong Tình" (-25% speed from Muôi Đồng Vong Tình)
  if ((e.slowTimer ?? 0) > 0 && e.state !== 'dying') {
    const pulse = 0.55 + Math.sin(time * 8 + e.x) * 0.25;
    ctx.save();
    ctx.strokeStyle = `rgba(16, 185, 129, ${pulse.toFixed(2)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 1, Math.max(9, e.w * 0.52), 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // Flashing Red Perilous Warning Sign ("危 NGUY HIỂM") above Mạnh Bà during unblockable Perilous Spin!
  if (e.perilousWarning && (e.state === 'windup' || e.state === 'attack')) {
    const blink = Math.floor(time * 18) % 2 === 0;
    const wy = Math.round(topBarY - 22);
    drawHalo(ctx, atlas, 'halo_crimson', cx, wy + 2, 1.15, blink ? 1 : 0.65);
    ctx.save();
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#090305';
    ctx.fillText('危', cx + 1, wy + 1);
    ctx.fillStyle = blink ? '#ff2a38' : '#ffd25a';
    ctx.fillText('危', cx, wy);
    ctx.font = 'bold 6px "JetBrains Mono", monospace';
    ctx.fillStyle = '#090305';
    ctx.fillText('NGUY HIỂM', cx + 1, wy + 8);
    ctx.fillStyle = blink ? '#ff5964' : '#ffe38c';
    ctx.fillText('NGUY HIỂM', cx, wy + 7);
    ctx.restore();
  }

  // Enemy world-space compact overhead HP & Posture bar (Bosses use bottom-center Boss Bar; regular enemies ALWAYS use overhead bar)
  const isRegularAct2 =
    e.type === 'tan_binh' ||
    e.type === 'moc_tinh' ||
    e.type === 'cung_thu_lua_den' ||
    e.type === 'linh_thuy_binh' ||
    e.type === 'thuy_quy_phuc_kich' ||
    e.type === 'phu_thuy_suong_mu' ||
    e.type === 'thach_linh_ho_ve' ||
    e.type === 'thach_binh' ||
    e.type === 'son_yeu_gio_den' ||
    e.type === 'dao_si_sa_doa' ||
    e.type === 'hac_linh_lang' ||
    e.type === 'tan_quan_hoa_mai' ||
    e.type === 'thiet_giap_cam_ve' ||
    e.type === 'phao_thu_sa_doa';
  const showOverheadBar =
    !e.isBoss &&
    !(e.type === 'le_thanh_ha' && !e.duelSparring) &&
    e.state !== 'dying' &&
    (e.hp < e.maxHp ||
      e.posture > 0 ||
      e.isElite ||
      (e.slowTimer ?? 0) > 0 ||
      (isRegularAct2 && !e.ambushHidden && e.state !== 'idle' && e.state !== 'patrol'));
  if (showOverheadBar) {
    const barW = e.isElite ? 42 : 28;
    const bx = Math.round(cx - barW / 2);
    const by = Math.round(topBarY - 6);
    const slowed = (e.slowTimer ?? 0) > 0;
    px(ctx, bx - 1, by - 1, barW + 2, 7, slowed ? '#10b981' : '#090608');
    const hpW = Math.max(0, Math.round((e.hp / e.maxHp) * barW));
    const trailHp = Math.max(e.hp, Math.min(e.maxHp, e.trailHp ?? e.hp));
    const trailW = Math.max(hpW, Math.round((trailHp / e.maxHp) * barW));
    px(ctx, bx, by, barW, 3, '#2b1215');
    if (trailW > hpW) {
      px(ctx, bx, by, trailW, 3, '#facc15');
    }
    px(ctx, bx, by, hpW, 3, '#c92a2a');
    const posW = Math.max(0, Math.round((e.posture / e.maxPosture) * barW));
    px(ctx, bx, by + 3, barW, 2, '#241b12');
    px(ctx, bx, by + 3, posW, 2, e.state === 'staggered' ? '#ff3b3b' : '#f0a63a');

    // Crisp subtle Elden Ring damage counter anchored right at the top-right edge of the HP bar frame
    const dmgAlpha = e.recentDamageAlpha ?? 0;
    const dmgVal = Math.round(e.recentDamage ?? 0);
    if (dmgAlpha > 0.04 && dmgVal > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, dmgAlpha);
      ctx.font = 'bold 6px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#090608';
      ctx.fillText(`${dmgVal}`, bx + barW + 1, by - 2);
      ctx.fillStyle = '#fde68a';
      ctx.fillText(`${dmgVal}`, bx + barW, by - 3);
      ctx.restore();
    }
  }

  // Staggered (Loạng Choạng 2.8s): Spinning purple/gold stars & dizzy violet smoke circling above bowed head!
  if (e.state === 'staggered') {
    const ox = Math.round(cx + e.facing * (e.isElite ? 8 : 5));
    const oy = Math.round(topBarY + 5);
    const rx = e.isElite ? 12 : 8;
    const ry = e.isElite ? 4 : 3;

    // Rising purple dizzy smoke puffs
    for (let s = 0; s < 3; s++) {
      const phase = (time * 1.9 + s * 0.33) % 1;
      const sx = ox + Math.sin(time * 5 + s * 2.1) * (rx * 0.7);
      const sy = oy + 2 - phase * 11;
      ctx.fillStyle = s % 2 === 0 ? 'rgba(164, 92, 232, 0.58)' : 'rgba(116, 52, 178, 0.48)';
      ctx.fillRect(Math.round(sx - 2), Math.round(sy - 1), 4, 3);
    }

    // Orbiting pixel stars (3 stars spinning smoothly in elliptical dizzy halo)
    for (let i = 0; i < 3; i++) {
      const ang = time * 6.8 + (i * Math.PI * 2) / 3;
      const sx = Math.round(ox + Math.cos(ang) * rx);
      const sy = Math.round(oy + Math.sin(ang) * ry);
      const isGold = i === 0;
      px(ctx, sx - 2, sy, 5, 1, isGold ? '#ffe47a' : '#d28cff');
      px(ctx, sx, sy - 2, 1, 5, isGold ? '#ffe47a' : '#d28cff');
      px(ctx, sx, sy, 1, 1, '#ffffff');
    }
  }
}

// =========================================================================
// ACT 2 - ZONE 1: BÌA RỪNG TẢN VIÊN & THÁNH ĐỊA ĐỀN TẢN VIÊN (X: 0 - 4200)
// =========================================================================

function drawAct2SkyAndParallax(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  // 1. Lush golden-emerald Vietnamese mountain morning sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  skyGrad.addColorStop(0, '#0a1f16');
  skyGrad.addColorStop(0.28, '#143d28');
  skyGrad.addColorStop(0.58, '#28613f');
  skyGrad.addColorStop(0.84, '#6b9453');
  skyGrad.addColorStop(1, '#c9ba6c');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

  // 2. TRUE CIRCULAR GLOWING SUN (ctx.arc) with radial golden-emerald atmospheric halo rings!
  const sunX = 358 - cameraX * 0.022;
  const sunY = 48 - cameraY * 0.05;
  ctx.save();
  // Outer golden-emerald atmospheric radial halo
  const haloGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 74);
  haloGrad.addColorStop(0, 'rgba(255, 250, 214, 0.92)');
  haloGrad.addColorStop(0.24, 'rgba(252, 224, 134, 0.52)');
  haloGrad.addColorStop(0.58, 'rgba(94, 196, 134, 0.24)');
  haloGrad.addColorStop(1, 'rgba(20, 61, 40, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 74, 0, Math.PI * 2);
  ctx.fill();

  // Concentric soft golden-emerald atmospheric halo rings
  const ringPulse = Math.sin(time * 1.4) * 2.5;
  ctx.strokeStyle = 'rgba(134, 239, 172, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 44 + ringPulse, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(253, 230, 138, 0.28)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 27 + ringPulse * 0.5, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp true circular glowing sun disc
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fffbeb';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 11.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. PARALLAX LAYER 1 (#0d261a, Parallax 0.08): Rolling misty silhouettes of Mount Ba Vì (Tản Viên Sơn)
  ctx.save();
  const mOff = -(cameraX * 0.08) % 360;
  for (let rep = -1; rep <= 2; rep++) {
    const base = mOff + rep * 360;
    ctx.fillStyle = '#0d261a';
    ctx.beginPath();
    ctx.moveTo(base - 20, VIRTUAL_HEIGHT);
    ctx.lineTo(base - 20, VIRTUAL_HEIGHT - 86);
    ctx.quadraticCurveTo(base + 38, VIRTUAL_HEIGHT - 142, base + 84, VIRTUAL_HEIGHT - 102);
    ctx.quadraticCurveTo(base + 150, VIRTUAL_HEIGHT - 178, base + 218, VIRTUAL_HEIGHT - 108); // Đỉnh Vua Tản Viên
    ctx.quadraticCurveTo(base + 278, VIRTUAL_HEIGHT - 148, base + 340, VIRTUAL_HEIGHT - 92);
    ctx.lineTo(base + 360, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Soft sunlit emerald rim mist kissing mountain crests
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(base + 10, VIRTUAL_HEIGHT - 106);
    ctx.quadraticCurveTo(base + 150, VIRTUAL_HEIGHT - 178, base + 295, VIRTUAL_HEIGHT - 118);
    ctx.stroke();
  }
  // Soft valley mist band separating Ba Vì peaks from mid-forest
  const mistGrad = ctx.createLinearGradient(0, VIRTUAL_HEIGHT - 135, 0, VIRTUAL_HEIGHT - 55);
  mistGrad.addColorStop(0, 'rgba(187, 247, 208, 0)');
  mistGrad.addColorStop(0.55, 'rgba(167, 243, 208, 0.14)');
  mistGrad.addColorStop(1, 'rgba(20, 61, 40, 0)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, VIRTUAL_HEIGHT - 135, VIRTUAL_WIDTH, 80);

  // 4. PARALLAX LAYER 2 (#143d28, Parallax 0.18): Dense rolling mountain forest hills with rounded canopy silhouettes
  const hOff = -(cameraX * 0.18) % 240;
  ctx.fillStyle = '#143d28';
  for (let rep = -1; rep <= 3; rep++) {
    const base = hOff + rep * 240;
    ctx.beginPath();
    ctx.moveTo(base, VIRTUAL_HEIGHT);
    ctx.lineTo(base, VIRTUAL_HEIGHT - 74);
    ctx.quadraticCurveTo(base + 60, VIRTUAL_HEIGHT - 110, base + 125, VIRTUAL_HEIGHT - 82);
    ctx.quadraticCurveTo(base + 185, VIRTUAL_HEIGHT - 114, base + 240, VIRTUAL_HEIGHT - 74);
    ctx.lineTo(base + 240, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();
    // Rounded tree canopy crowns along far forest ridge
    for (let c = 0; c < 6; c++) {
      const cx = base + c * 40 + 18;
      const cy = VIRTUAL_HEIGHT - 86 - (c % 3) * 10;
      const cr = 18 + (c % 2) * 6;
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 5. PARALLAX LAYER 3 (#1e5638, Parallax 0.34): Sprawling ancient Vietnamese Banyan & Ironwood trees (cây đa, cây lim cổ thụ)
  const tOff = -(cameraX * 0.34) % 180;
  for (let rep = -1; rep <= 4; rep++) {
    const tx = tOff + rep * 180 + 48;
    const isBanyan = Math.abs(rep) % 2 === 0;
    const treeH = isBanyan ? 148 : 162;
    const canopyY = VIRTUAL_HEIGHT - treeH;

    // Organic tapering gnarled trunk + curved boughs
    ctx.fillStyle = '#122e20';
    ctx.beginPath();
    ctx.moveTo(tx - 12, VIRTUAL_HEIGHT);
    ctx.quadraticCurveTo(tx - 7, canopyY + 52, tx - 5, canopyY + 14);
    ctx.lineTo(tx + 6, canopyY + 14);
    ctx.quadraticCurveTo(tx + 8, canopyY + 54, tx + 14, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Spreading organic boughs
    ctx.strokeStyle = '#122e20';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(tx, canopyY + 26);
    ctx.quadraticCurveTo(tx - 24, canopyY + 14, tx - 38, canopyY + 4);
    ctx.moveTo(tx + 2, canopyY + 22);
    ctx.quadraticCurveTo(tx + 24, canopyY + 10, tx + 40, canopyY + 2);
    ctx.stroke();

    // Hanging aerial banyan roots swaying gently in forest breeze
    if (isBanyan) {
      ctx.strokeStyle = 'rgba(20, 61, 40, 0.78)';
      ctx.lineWidth = 1.2;
      for (let r = -2; r <= 2; r++) {
        const rx = tx + r * 14;
        const sway = Math.sin(time * 1.4 + rx * 0.05) * 3;
        ctx.beginPath();
        ctx.moveTo(rx, canopyY + 8);
        ctx.quadraticCurveTo(rx + sway, canopyY + 46, rx + sway * 1.3, VIRTUAL_HEIGHT - 24);
        ctx.stroke();
      }
    }

    // Multi-layered rounded organic tree canopy (#143d28 base + #1e5638 mid + #2d7a4e sunlit crown)
    ctx.fillStyle = '#143d28';
    ctx.beginPath();
    ctx.arc(tx - 32, canopyY + 6, 26, 0, Math.PI * 2);
    ctx.arc(tx + 34, canopyY + 8, 25, 0, Math.PI * 2);
    ctx.arc(tx, canopyY - 6, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e5638';
    ctx.beginPath();
    ctx.arc(tx - 24, canopyY, 21, 0, Math.PI * 2);
    ctx.arc(tx + 24, canopyY + 2, 20, 0, Math.PI * 2);
    ctx.arc(tx, canopyY - 12, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2d7a4e';
    ctx.beginPath();
    ctx.arc(tx - 10, canopyY - 16, 15, 0, Math.PI * 2);
    ctx.arc(tx + 14, canopyY - 11, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6. Diagonal Golden-Emerald Sunbeams piercing through ancient forest canopies
  for (let i = 0; i < 6; i++) {
    const bx =
      (((i * 96 - cameraX * 0.24) % (VIRTUAL_WIDTH + 130)) + (VIRTUAL_WIDTH + 130)) %
        (VIRTUAL_WIDTH + 130) -
      65;
    const shimmer = 0.08 + Math.sin(time * 1.3 + i * 1.5) * 0.03;
    const rayGrad = ctx.createLinearGradient(bx, 0, bx - 52, VIRTUAL_HEIGHT);
    rayGrad.addColorStop(0, `rgba(254, 240, 138, ${(shimmer * 1.45).toFixed(3)})`);
    rayGrad.addColorStop(0.55, `rgba(134, 239, 172, ${(shimmer * 0.85).toFixed(3)})`);
    rayGrad.addColorStop(1, 'rgba(45, 122, 78, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + 26, 0);
    ctx.lineTo(bx - 42, VIRTUAL_HEIGHT);
    ctx.lineTo(bx - 68, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();
  }

  // 7. PARALLAX LAYER 4 (#2d7a4e, Parallax 0.56): Lush green forest understory ferns & foliage silhouettes
  const fOff = -(cameraX * 0.56) % 92;
  for (let rep = -1; rep <= 7; rep++) {
    const fx = fOff + rep * 92 + 24;
    const fy = VIRTUAL_HEIGHT - 16;
    ctx.fillStyle = '#1e5638';
    ctx.beginPath();
    ctx.arc(fx, fy + 4, 22, Math.PI, 0);
    ctx.arc(fx + 28, fy + 6, 18, Math.PI, 0);
    ctx.fill();
    // Graceful arching fern fronds
    ctx.strokeStyle = '#2d7a4e';
    ctx.lineWidth = 2;
    for (let fr = -2; fr <= 2; fr++) {
      ctx.beginPath();
      ctx.moveTo(fx, fy + 2);
      ctx.quadraticCurveTo(fx + fr * 9, fy - 16, fx + fr * 17, fy - 7);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 8. Drifting green-gold forest fireflies & floating tropical leaves
  for (let i = 0; i < 18; i++) {
    const isFirefly = i % 2 === 0;
    const lx =
      (((i * 43 + time * (isFirefly ? 7 : 13 + (i % 3) * 3) - cameraX * 0.42) %
        (VIRTUAL_WIDTH + 24)) +
        (VIRTUAL_WIDTH + 24)) %
        (VIRTUAL_WIDTH + 24) -
      12;
    const ly =
      ((i * 29 + time * (isFirefly ? 4 : 8) + Math.sin(time * (isFirefly ? 3.1 : 1.9) + i) * 14) %
        (VIRTUAL_HEIGHT - 24)) +
      16;
    if (isFirefly) {
      const glow = 0.45 + Math.sin(time * 5.2 + i * 1.9) * 0.45;
      drawHalo(ctx, atlas, i % 4 === 0 ? 'halo_gold' : 'halo_jade', lx, ly, 0.22, glow);
      px(ctx, lx, ly, 2, 2, i % 4 === 0 ? '#fef08a' : '#86efac');
    } else {
      px(ctx, lx, ly, 3, 1, i % 3 === 0 ? '#4ade80' : '#a3e635');
    }
  }
}

function drawVietnameseTempleRoof(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  baseY: number,
  width: number,
  height: number,
  isUpperTier = false,
) {
  const half = width / 2;
  const topHalf = half * 0.56;
  const eaveLift = isUpperTier ? 8 : 11;
  ctx.save();

  // Sweeping concave terracotta & mossy-jade tiled roof silhouette with upturned dragon eaves (mái đao cong)
  const roofGrad = ctx.createLinearGradient(centerX, baseY - height, centerX, baseY + 4);
  roofGrad.addColorStop(0, '#5e2b20'); // warm antique terracotta ridge
  roofGrad.addColorStop(0.45, '#7c3824'); // Vietnamese âm dương clay tiles
  roofGrad.addColorStop(0.82, '#3d4c2c'); // weathered mossy lower tiles
  roofGrad.addColorStop(1, '#263621');
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(centerX - half - 8, baseY - eaveLift);
  ctx.quadraticCurveTo(centerX - half * 0.72, baseY + 4, centerX - topHalf, baseY - height);
  ctx.lineTo(centerX + topHalf, baseY - height);
  ctx.quadraticCurveTo(centerX + half * 0.72, baseY + 4, centerX + half + 8, baseY - eaveLift);
  ctx.quadraticCurveTo(centerX + half * 0.65, baseY + 7, centerX, baseY + 3);
  ctx.quadraticCurveTo(centerX - half * 0.65, baseY + 7, centerX - half - 8, baseY - eaveLift);
  ctx.closePath();
  ctx.fill();

  // Ribbed âm-dương curved tile grooves
  ctx.strokeStyle = 'rgba(26, 18, 14, 0.45)';
  ctx.lineWidth = 1;
  const ribs = Math.max(8, Math.floor(width / 12));
  for (let i = 1; i < ribs; i++) {
    const t = i / ribs;
    const rxBottom = centerX - half + t * width;
    const rxTop = centerX - topHalf + t * topHalf * 2;
    ctx.beginPath();
    ctx.moveTo(rxTop, baseY - height + 2);
    ctx.quadraticCurveTo((rxTop + rxBottom) * 0.5, baseY - height * 0.25, rxBottom, baseY + 2);
    ctx.stroke();
  }

  // Carved golden-bronze ridge beam & twin upturned dragon finials (đầu đao rồng cong)
  ctx.strokeStyle = '#d4a653';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - topHalf - 2, baseY - height);
  ctx.lineTo(centerX + topHalf + 2, baseY - height);
  ctx.stroke();

  // Upturned dragon eaves curls at both roof corners
  ctx.strokeStyle = '#e6bd63';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(centerX - half - 2, baseY - eaveLift + 4);
  ctx.quadraticCurveTo(centerX - half - 11, baseY - eaveLift - 3, centerX - half - 7, baseY - eaveLift - 9);
  ctx.moveTo(centerX + half + 2, baseY - eaveLift + 4);
  ctx.quadraticCurveTo(centerX + half + 11, baseY - eaveLift - 3, centerX + half + 7, baseY - eaveLift - 9);
  ctx.stroke();

  // Ornamental lotus pearl crest at center of upper tier
  if (isUpperTier) {
    ctx.fillStyle = '#f5c762';
    ctx.beginPath();
    ctx.arc(centerX, baseY - height - 4, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawAncientVietnameseTree(
  ctx: CanvasRenderingContext2D,
  gx: number,
  groundY: number,
  time: number,
  variantIndex: number,
) {
  const isBanyan = variantIndex % 2 === 0;
  const trunkH = isBanyan ? 124 : 138;
  const canopyY = groundY - trunkH;
  ctx.save();

  // Buttressed gnarled ancient trunk (cây đa / cây lim cổ thụ)
  ctx.fillStyle = '#241a13';
  ctx.beginPath();
  ctx.moveTo(gx - 22, groundY);
  ctx.quadraticCurveTo(gx - 12, groundY - 24, gx - 11, canopyY + 18);
  ctx.lineTo(gx + 11, canopyY + 18);
  ctx.quadraticCurveTo(gx + 13, groundY - 22, gx + 24, groundY);
  ctx.closePath();
  ctx.fill();

  // Warm bark highlight ridge + moss strips on trunk
  ctx.fillStyle = '#3d2c20';
  ctx.beginPath();
  ctx.moveTo(gx - 7, groundY - 4);
  ctx.quadraticCurveTo(gx - 4, groundY - 58, gx - 5, canopyY + 20);
  ctx.lineTo(gx + 2, canopyY + 20);
  ctx.quadraticCurveTo(gx + 3, groundY - 58, gx + 5, groundY - 4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1e5638';
  ctx.fillRect(gx - 12, groundY - 38, 4, 24);
  ctx.fillRect(gx + 6, groundY - 56, 3, 28);

  // Curved organic branches reaching into canopy
  ctx.strokeStyle = '#241a13';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(gx - 4, canopyY + 34);
  ctx.quadraticCurveTo(gx - 32, canopyY + 16, gx - 48, canopyY - 2);
  ctx.moveTo(gx + 4, canopyY + 30);
  ctx.quadraticCurveTo(gx + 34, canopyY + 14, gx + 50, canopyY);
  ctx.stroke();

  // Hanging banyan aerial roots (rễ đa cổ thụ buông xuống)
  if (isBanyan) {
    ctx.strokeStyle = '#3b2b1e';
    ctx.lineWidth = 1.4;
    for (const rxOff of [-42, -26, 28, 44]) {
      const sway = Math.sin(time * 1.6 + gx * 0.02 + rxOff) * 2.5;
      ctx.beginPath();
      ctx.moveTo(gx + rxOff, canopyY + 6);
      ctx.quadraticCurveTo(gx + rxOff + sway, canopyY + 56, gx + rxOff + sway * 1.2, groundY - 6);
      ctx.stroke();
    }
  }

  // Rich organic 4-layer rounded lush green canopy (ZERO rectangular Minecraft blocks!)
  // Shadow underside (#0d261a)
  ctx.fillStyle = '#0d261a';
  ctx.beginPath();
  ctx.arc(gx - 44, canopyY + 4, 28, 0, Math.PI * 2);
  ctx.arc(gx + 46, canopyY + 6, 26, 0, Math.PI * 2);
  ctx.arc(gx, canopyY - 10, 38, 0, Math.PI * 2);
  ctx.fill();

  // Deep forest foliage (#143d28)
  ctx.fillStyle = '#143d28';
  ctx.beginPath();
  ctx.arc(gx - 34, canopyY - 6, 24, 0, Math.PI * 2);
  ctx.arc(gx + 34, canopyY - 4, 24, 0, Math.PI * 2);
  ctx.arc(gx, canopyY - 18, 32, 0, Math.PI * 2);
  ctx.fill();

  // Mid emerald tropical foliage (#1e5638)
  ctx.fillStyle = '#1e5638';
  ctx.beginPath();
  ctx.arc(gx - 22, canopyY - 14, 19, 0, Math.PI * 2);
  ctx.arc(gx + 22, canopyY - 12, 18, 0, Math.PI * 2);
  ctx.arc(gx - 2, canopyY - 26, 22, 0, Math.PI * 2);
  ctx.fill();

  // Sunlit forest canopy crown (#2d7a4e + soft #4ca66c leaf tufts)
  ctx.fillStyle = '#2d7a4e';
  ctx.beginPath();
  ctx.arc(gx - 12, canopyY - 24, 13, 0, Math.PI * 2);
  ctx.arc(gx + 15, canopyY - 20, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4ca66c';
  ctx.beginPath();
  ctx.arc(gx - 6, canopyY - 30, 7, 0, Math.PI * 2);
  ctx.arc(gx + 12, canopyY - 24, 6, 0, Math.PI * 2);
  ctx.fill();

  // Lush curving tropical ferns around tree base
  for (const fxOff of [-28, -14, 16, 30]) {
    ctx.strokeStyle = '#2d7a4e';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx + fxOff, groundY);
    ctx.quadraticCurveTo(gx + fxOff + (fxOff < 0 ? -7 : 7), groundY - 13, gx + fxOff + (fxOff < 0 ? -13 : 13), groundY - 6);
    ctx.stroke();
  }

  // Subtle creeping dark-purple Hắc Linh tendrils weaving through shadowed ambush thickets
  if (variantIndex % 2 === 1) {
    const pulse = 0.45 + Math.sin(time * 3.2 + gx * 0.02) * 0.25;
    ctx.strokeStyle = `rgba(126, 34, 206, ${pulse.toFixed(2)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx - 26, groundY - 1);
    ctx.quadraticCurveTo(gx - 12, groundY - 9, gx, groundY - 3);
    ctx.quadraticCurveTo(gx + 14, groundY - 8, gx + 28, groundY - 2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(216, 180, 254, ${(pulse * 0.7).toFixed(2)})`;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
  ctx.restore();
}

function drawAct2WorldArchitecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
  state: RenderContextState,
) {
  // 1. Sky-Rift Dimensional Portal high above ACT2_SPAWN_X during/after Act 1 -> Act 2 landing cutscene
  const riftAlpha = state.skyRiftAlpha ?? 0;
  if (riftAlpha > 0.02) {
    const rx = ACT2_SPAWN_X + 8;
    const ry = -110;
    ctx.save();
    ctx.globalAlpha = Math.min(1, riftAlpha);
    drawHalo(ctx, atlas, 'halo_violet', rx, ry, 2.2, 0.92);
    drawHalo(ctx, atlas, 'halo_gold', rx, ry, 1.5, 0.85);
    const tearW = Math.round(78 * Math.min(1, riftAlpha * 1.2));
    px(ctx, rx - tearW / 2, ry - 9, tearW, 18, '#160624');
    px(ctx, rx - tearW / 2 + 4, ry - 5, tearW - 8, 10, '#8b2cf5');
    px(ctx, rx - tearW / 2 + 10, ry - 2, tearW - 20, 4, '#fff4bd');
    for (let t = 0; t < 5; t++) {
      const tx = rx - tearW / 2 + 8 + t * 14;
      const jag = Math.round(Math.sin(time * 36 + t * 2.1) * 7);
      px(ctx, tx, ry + jag - 4, 2, 9, t % 2 === 0 ? '#ffd86b' : '#d8b4fe');
    }
    ctx.restore();
  }

  // 2. Bìa Rừng Tản Viên (X: 0 .. 2000): Ancient Vietnamese Banyan & Ironwood Trees, Lush Ferns, Moss Ruins & Subtle Hắc Linh Tendrils
  let treeIdx = 0;
  for (let gx = 95; gx < ACT2_SANCTUARY_START_X - 45; gx += 210) {
    treeIdx++;
    if (gx + 130 < cameraX || gx - 130 > cameraX + VIRTUAL_WIDTH) continue;
    drawAncientVietnameseTree(ctx, gx, GROUND_Y, time, treeIdx);
  }

  // Moss-covered ancient Vietnamese stone ruins along forest trail (near X: 620 & Khối Thần Thiết Lớn chest X: 1480)
  for (const ruin of [
    { x: 620, h1: 42, h2: 32 },
    { x: 1480, h1: 66, h2: 52 },
  ]) {
    if (ruin.x + 110 < cameraX || ruin.x - 110 > cameraX + VIRTUAL_WIDTH) continue;
    const x1 = ruin.x - 46;
    const x2 = ruin.x + 32;
    px(ctx, x1, GROUND_Y - ruin.h1, 14, ruin.h1, '#393b33');
    px(ctx, x1 + 2, GROUND_Y - ruin.h1, 4, ruin.h1, '#585c4e');
    px(ctx, x2, GROUND_Y - ruin.h2, 14, ruin.h2, '#393b33');
    px(ctx, x2 + 2, GROUND_Y - ruin.h2, 4, ruin.h2, '#585c4e');
    // Organic moss cushions & draped forest vines on stone ruins
    ctx.save();
    ctx.fillStyle = '#1e5638';
    ctx.beginPath();
    ctx.arc(x1 + 7, GROUND_Y - ruin.h1, 8, Math.PI, 0);
    ctx.arc(x2 + 7, GROUND_Y - ruin.h2, 7, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#2d7a4e';
    ctx.beginPath();
    ctx.arc(x1 + 5, GROUND_Y - ruin.h1 - 1, 5, Math.PI, 0);
    ctx.fill();
    ctx.restore();
  }

  // 3. Tam Quan Gate & Golden Protective Sanctuary Barrier (X: 2000)
  if (ACT2_SANCTUARY_START_X + 100 >= cameraX && ACT2_SANCTUARY_START_X - 100 <= cameraX + VIRTUAL_WIDTH) {
    const bx = ACT2_SANCTUARY_START_X;
    // Carved ancient stone & vermilion Tam Quan gate pillars
    px(ctx, bx - 26, GROUND_Y - 118, 14, 118, '#4a4337');
    px(ctx, bx - 23, GROUND_Y - 118, 5, 118, '#736854');
    px(ctx, bx - 22, GROUND_Y - 100, 6, 86, '#7a1c22'); // vermilion lacquer inset
    px(ctx, bx + 12, GROUND_Y - 118, 14, 118, '#4a4337');
    px(ctx, bx + 15, GROUND_Y - 118, 5, 118, '#736854');
    px(ctx, bx + 16, GROUND_Y - 100, 6, 86, '#7a1c22');
    // Double-tiered authentic 16th-century curved roof with upturned dragon eaves
    drawVietnameseTempleRoof(ctx, bx, GROUND_Y - 110, 92, 16, false);
    drawVietnameseTempleRoof(ctx, bx, GROUND_Y - 128, 62, 13, true);
    // Hanging red silk temple lanterns beneath Tam Quan eaves
    for (const side of [-34, 34]) {
      const sway = Math.round(Math.sin(time * 2.4 + side) * 1.5);
      px(ctx, bx + side + sway, GROUND_Y - 110, 1, 10, '#c9973e');
      px(ctx, bx + side + sway - 3, GROUND_Y - 100, 7, 10, '#b91c1c');
      px(ctx, bx + side + sway - 2, GROUND_Y - 98, 5, 6, '#fbbf24');
      drawHalo(ctx, atlas, 'halo_amber', bx + side + sway, GROUND_Y - 95, 0.55, 0.65);
    }
    // Warm golden protective barrier arch keeping Hắc Linh demons outside
    ctx.save();
    const barrierAlpha = 0.24 + Math.sin(time * 3.6) * 0.08;
    const bGrad = ctx.createLinearGradient(bx - 12, 0, bx + 12, 0);
    bGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
    bGrad.addColorStop(0.5, `rgba(250, 204, 21, ${barrierAlpha.toFixed(2)})`);
    bGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = bGrad;
    ctx.fillRect(bx - 12, GROUND_Y - 106, 24, 106);
    ctx.strokeStyle = `rgba(255, 245, 179, ${(barrierAlpha + 0.3).toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(bx, GROUND_Y - 106);
    ctx.lineTo(bx, GROUND_Y);
    ctx.stroke();
    ctx.restore();
    drawHalo(ctx, atlas, 'halo_gold', bx, GROUND_Y - 54, 1.65, 0.76);
  }

  // 3b. Thung Lũng Suối Rêu & Phế Tích Cổ Tự (X: 2000 .. 4400)
  if (cameraX + VIRTUAL_WIDTH >= ACT2_VALLEY_START_X - 80 && cameraX <= ACT2_SANCTUARY_START_X + 80) {
    // Two sunken mossy brook ravines spanned by wooden rope suspension bridges
    const ravines = [
      { x0: 2258, x1: 2492 },
      { x0: 3548, x1: 3812 },
    ];
    for (const rv of ravines) {
      if (rv.x1 + 40 < cameraX || rv.x0 - 40 > cameraX + VIRTUAL_WIDTH) continue;
      // Sunken turquoise-emerald rushing forest stream at ravine floor
      const waterY = GROUND_Y + 32;
      px(ctx, rv.x0 - 6, waterY, rv.x1 - rv.x0 + 12, 34, '#0c3b36');
      px(ctx, rv.x0 - 4, waterY + 2, rv.x1 - rv.x0 + 8, 12, '#14665c');
      for (let wx = rv.x0; wx < rv.x1; wx += 18) {
        const ripple = Math.round(Math.sin(time * 4.5 + wx * 0.08) * 3);
        px(ctx, wx + ripple, waterY + 4, 10, 2, '#5eead4');
        px(ctx, wx + 6 - ripple, waterY + 11, 7, 1, '#2dd4bf');
      }
      // Stone ravine retaining piers & moss cushions
      px(ctx, rv.x0 - 12, GROUND_Y, 14, 52, '#28362c');
      px(ctx, rv.x1 - 2, GROUND_Y, 14, 52, '#28362c');
      px(ctx, rv.x0 - 14, GROUND_Y - 2, 16, 4, '#2d7a4e');
      px(ctx, rv.x1 - 2, GROUND_Y - 2, 16, 4, '#2d7a4e');

      // Wooden timber suspension bridge posts, catenary rope cables & plank railing
      const postL = rv.x0 + 6;
      const postR = rv.x1 - 10;
      px(ctx, postL, GROUND_Y - 38, 6, 40, '#4a2e1a');
      px(ctx, postL + 1, GROUND_Y - 38, 2, 38, '#73492a');
      px(ctx, postR, GROUND_Y - 38, 6, 40, '#4a2e1a');
      px(ctx, postR + 1, GROUND_Y - 38, 2, 38, '#73492a');
      ctx.save();
      ctx.strokeStyle = '#9c7849';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(postL + 3, GROUND_Y - 34);
      ctx.quadraticCurveTo((postL + postR) / 2, GROUND_Y - 12, postR + 3, GROUND_Y - 34);
      ctx.stroke();
      ctx.strokeStyle = '#6e4e2a';
      ctx.lineWidth = 1.2;
      const span = postR - postL;
      for (let s = 1; s < 8; s++) {
        const frac = s / 8;
        const sx = postL + 3 + span * frac;
        const sag = 4 * frac * (1 - frac) * 11;
        ctx.beginPath();
        ctx.moveTo(sx, GROUND_Y - 34 + sag);
        ctx.lineTo(sx, GROUND_Y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Ancient Moss-Covered Multi-Tiered Stone Temple Ruins in Valley (X: 2560..2980 & 3885..4200)
    const ruins = [
      { cx: 2770, w: 230, tall: true },
      { cx: 4040, w: 196, tall: false },
    ];
    for (const rn of ruins) {
      if (rn.cx + rn.w < cameraX || rn.cx - rn.w > cameraX + VIRTUAL_WIDTH) continue;
      const left = rn.cx - rn.w / 2;
      // Weathered stone foundation & broken colonnade
      px(ctx, left, GROUND_Y - 82, rn.w, 82, '#1a241e');
      for (let c = 0; c < 5; c++) {
        const colX = left + 12 + c * ((rn.w - 30) / 4);
        const colH = c === 2 ? 78 : c % 2 === 0 ? 86 : 64;
        px(ctx, colX, GROUND_Y - colH, 10, colH, '#39453c');
        px(ctx, colX + 2, GROUND_Y - colH, 3, colH, '#57695b');
        px(ctx, colX - 1, GROUND_Y - colH, 12, 4, '#2d7a4e'); // moss cap
      }
      // Broken curving terracotta roof tier overgrown with emerald moss & hanging vines
      drawVietnameseTempleRoof(ctx, rn.cx, GROUND_Y - 82, rn.w + 26, 20, false);
      if (rn.tall) {
        drawVietnameseTempleRoof(ctx, rn.cx, GROUND_Y - 110, rn.w - 42, 16, true);
      }
      // Hanging forest vines draping off broken eaves
      for (let v = 0; v < 7; v++) {
        const vx = left + 18 + v * (rn.w / 7);
        const vLen = 18 + (v % 3) * 11;
        const sway = Math.round(Math.sin(time * 2.1 + v) * 1.5);
        px(ctx, vx + sway, GROUND_Y - 78, 2, vLen, '#1e5638');
        px(ctx, vx + sway + 1, GROUND_Y - 74, 1, vLen - 4, '#34995f');
      }
    }

    // Lush ancient banyan trees framing Lư Hương Suối Rêu & valley paths
    for (const vtx of [2130, 3020, 3260, 4260]) {
      if (vtx + 130 >= cameraX && vtx - 130 <= cameraX + VIRTUAL_WIDTH) {
        drawAncientVietnameseTree(ctx, vtx, GROUND_Y, time, 1);
      }
    }

    // Valley Checkpoint Shrine: Lư Hương Suối Rêu (X: 3100)
    drawShrineAt(
      ctx,
      atlas,
      ACT2_SHRINE_SUOI_REU_X,
      GROUND_Y,
      Boolean(state.shrineSuoiReuLit),
      state.shrineSuoiReuWaveTimer ?? 0,
      time,
    );
  }

  // 4. Đền Tản Viên Sanctuary Architecture (X: 4400 .. 6800)
  if (cameraX + VIRTUAL_WIDTH >= ACT2_SANCTUARY_START_X) {
    // Lush guardian banyan trees framing the sanctuary edges
    for (const stx of [
      ACT2_SANCTUARY_START_X + 190,
      ACT2_SHRINE_X + 530,
      ACT2_TAOIST_X + 330,
    ]) {
      if (stx + 130 >= cameraX && stx - 130 <= cameraX + VIRTUAL_WIDTH) {
        drawAncientVietnameseTree(ctx, stx, GROUND_Y, time, 2);
      }
    }

    // Low carved stone dragon balustrade along sanctuary courtyard
    for (
      let sx = Math.max(ACT2_SANCTUARY_START_X + 36, Math.floor(cameraX / 64) * 64);
      sx < Math.min(ACT2_EXIT_GATE_X - 40, cameraX + VIRTUAL_WIDTH + 64);
      sx += 64
    ) {
      px(ctx, sx, GROUND_Y - 14, 58, 3, '#786e5c');
      px(ctx, sx, GROUND_Y - 11, 58, 11, '#3b352c');
      px(ctx, sx + 2, GROUND_Y - 19, 6, 19, '#5e5648');
      px(ctx, sx + 1, GROUND_Y - 21, 8, 2, '#b09e7e'); // carved lotus finial
    }

    // Main 16th-Century Đền Tản Viên Temple Pavilion behind Lư Hương (centered at ACT2_SHRINE_X)
    if (
      ACT2_SHRINE_X + 240 >= cameraX &&
      ACT2_SHRINE_X - 240 <= cameraX + VIRTUAL_WIDTH
    ) {
      const tx = ACT2_SHRINE_X;
      // Raised carved stone sanctuary foundation & stone dragon steps (bậc thềm rồng đá)
      px(ctx, tx - 134, GROUND_Y - 14, 268, 14, '#474137');
      px(ctx, tx - 138, GROUND_Y - 8, 276, 8, '#363129');
      px(ctx, tx - 134, GROUND_Y - 15, 268, 2, '#857a65');
      // Center stone steps & carved stone dragon railings flanking stairs
      for (let st = 0; st < 4; st++) {
        px(ctx, tx - 28 - st * 2, GROUND_Y - 14 + st * 3.5, 56 + st * 4, 3, st % 2 === 0 ? '#6e6554' : '#575042');
      }
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.strokeStyle = '#9e927a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(tx + side * 26, GROUND_Y - 16);
        ctx.quadraticCurveTo(tx + side * 34, GROUND_Y - 11, tx + side * 36, GROUND_Y - 2);
        ctx.stroke();
        // Dragon head carving at foot of steps
        ctx.fillStyle = '#b5a78b';
        ctx.beginPath();
        ctx.arc(tx + side * 36, GROUND_Y - 4, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Deep shaded temple interior hall
      px(ctx, tx - 122, GROUND_Y - 102, 244, 88, '#1f1512');
      // Carved wooden lattice doors (cửa bức bàn sơn son)
      for (let d = -3; d <= 3; d++) {
        const dx = tx + d * 28;
        px(ctx, dx - 10, GROUND_Y - 68, 20, 54, '#3d1619');
        px(ctx, dx - 8, GROUND_Y - 64, 16, 22, '#5c2225');
        px(ctx, dx - 6, GROUND_Y - 61, 12, 16, '#2b1012');
      }

      // Vermilion lacquered ironwood pillars (cột gỗ lim sơn son thếp vàng)
      for (const colX of [tx - 112, tx - 62, tx - 24, tx + 15, tx + 53, tx + 103]) {
        px(ctx, colX, GROUND_Y - 104, 9, 90, '#78191f');
        px(ctx, colX + 2, GROUND_Y - 104, 3, 90, '#b52830');
        px(ctx, colX, GROUND_Y - 100, 9, 3, '#d4a653'); // gilded collar
        px(ctx, colX - 2, GROUND_Y - 20, 13, 6, '#635b4b'); // carved stone plinth
      }

      // Multi-tiered authentic 16th-century curved terracotta & moss-tiled roofs with upturned dragon eaves
      drawVietnameseTempleRoof(ctx, tx, GROUND_Y - 102, 286, 24, false);
      drawVietnameseTempleRoof(ctx, tx, GROUND_Y - 128, 204, 20, true);

      // Gilded lacquered plaque "ĐỀN TẢN VIÊN" (Hoành phi sơn son thếp vàng)
      px(ctx, tx - 32, GROUND_Y - 98, 64, 15, '#591217');
      px(ctx, tx - 30, GROUND_Y - 96, 60, 11, '#d4a246');
      px(ctx, tx - 28, GROUND_Y - 94, 56, 7, '#70181e');
      px(ctx, tx - 20, GROUND_Y - 91, 40, 2, '#fde68a');

      // Hanging glowing silk lanterns swaying under temple eaves
      for (const lxOff of [-126, -86, 86, 126]) {
        const sway = Math.round(Math.sin(time * 2.2 + lxOff) * 1.4);
        const lx = tx + lxOff + sway;
        const ly = GROUND_Y - 96;
        px(ctx, lx, ly - 8, 1, 8, '#c9973e');
        px(ctx, lx - 3, ly, 7, 10, '#c81e1e');
        px(ctx, lx - 2, ly + 2, 5, 6, '#fcd34d');
        px(ctx, lx, ly + 10, 1, 4, '#ef4444'); // silk tassel
        drawHalo(ctx, atlas, 'halo_amber', lx, ly + 5, 0.58, 0.68);
      }
    }

    // Warm Courtyard Stone & Silk Lanterns lining Đền Tản Viên
    for (const lx of [
      ACT2_SANCTUARY_START_X + 140,
      ACT2_SANCTUARY_START_X + 360,
      ACT2_SHRINE_X + 180,
      ACT2_BLACKSMITH_X + 210,
      ACT2_TAOIST_X + 190,
      ACT2_EXIT_GATE_X - 275,
    ]) {
      if (lx + 40 < cameraX || lx - 40 > cameraX + VIRTUAL_WIDTH) continue;
      px(ctx, lx - 2, GROUND_Y - 46, 4, 46, '#45392d');
      px(ctx, lx - 6, GROUND_Y - 56, 12, 2, '#781d22');
      px(ctx, lx - 5, GROUND_Y - 54, 10, 10, '#8c1d24');
      px(ctx, lx - 3, GROUND_Y - 52, 6, 6, '#ffcf66');
      px(ctx, lx - 1, GROUND_Y - 50, 2, 3, '#fff9db');
      const glow = 0.78 + Math.sin(time * 7 + lx) * 0.14;
      drawHalo(ctx, atlas, 'halo_amber', lx, GROUND_Y - 49, 0.95, glow);
    }

    // Central Sanctuary Shrine: Lư Hương Đền Tản Viên (X: 5000)
    drawShrineAt(
      ctx,
      atlas,
      ACT2_SHRINE_X,
      GROUND_Y,
      Boolean(state.shrineTanVienLit),
      state.shrineTanVienWaveTimer ?? 0,
      time,
    );

    // NPC -1 (Moves to Thôn Nhỏ once Sơn Tinh is defeated or Act III entered): Quan Võ Minh Đức (Xứ Hà Bắc) (X: 4580)
    if (
      !(state.sonTinhDefeated || state.act3Entered) &&
      ACT2_MINH_DUC_X + 90 >= cameraX &&
      ACT2_MINH_DUC_X - 90 <= cameraX + VIRTUAL_WIDTH
    ) {
      drawHalo(
        ctx,
        atlas,
        'halo_amber',
        ACT2_MINH_DUC_X,
        GROUND_Y - 20,
        0.92,
        0.44 + Math.sin(time * 2.6) * 0.1,
      );
      renderMinhDucNpcRig(
        ctx,
        ACT2_MINH_DUC_X,
        GROUND_Y,
        time,
        1,
        Boolean(state.minhDucCompanionAccepted),
      );
    }

    // NPC 0 (Unlocked after defeating Mạc Thanh Âm): Nhạc Sư Mạc Thanh Âm & Restored Đàn Đá Cổ (X: 4720)
    if (
      state.macThanhAmDefeated &&
      ACT2_MUSICIAN_X + 100 >= cameraX &&
      ACT2_MUSICIAN_X - 100 <= cameraX + VIRTUAL_WIDTH
    ) {
      drawHalo(ctx, atlas, 'halo_soul', ACT2_MUSICIAN_X + 12, GROUND_Y - 22, 1.15, 0.55 + Math.sin(time * 2.4) * 0.14);
      renderMacThanhAmNpcRig(ctx, ACT2_MUSICIAN_X, GROUND_Y, time);
    }

    // NPC 1: Lão Tượng Thần — Master Blacksmith & Detailed Stone-and-Brick Forge (X: 5350)
    if (ACT2_BLACKSMITH_X + 100 >= cameraX && ACT2_BLACKSMITH_X - 100 <= cameraX + VIRTUAL_WIDTH) {
      drawBlacksmithNpc(ctx, atlas, ACT2_BLACKSMITH_X, GROUND_Y, time);
    }

    // NPC 1B (Unlocked after completing Bảo Quyên's Side Quest in Zone 4): Nữ Đạo Sĩ Bảo Quyên & Lò Luyện Đan Sa (X: 5560)
    if (
      state.z4BaoQuyenState === 'completed' &&
      ACT2_BAO_QUYEN_X + 80 >= cameraX &&
      ACT2_BAO_QUYEN_X - 80 <= cameraX + VIRTUAL_WIDTH
    ) {
      const bx = ACT2_BAO_QUYEN_X;
      // Glowing Cinnabar Alchemy Furnace (Lò Đan Sa) & Taoist talisman stand beside Bảo Quyên
      px(ctx, bx + 15, GROUND_Y - 4, 3, 4, '#291a14');
      px(ctx, bx + 26, GROUND_Y - 4, 3, 4, '#291a14');
      px(ctx, bx + 14, GROUND_Y - 15, 16, 11, '#3b241c');
      px(ctx, bx + 16, GROUND_Y - 14, 12, 8, '#543326');
      // Glowing cinnabar & jade-flame alchemy core
      px(ctx, bx + 19, GROUND_Y - 12, 6, 4, '#dc2626');
      px(ctx, bx + 20, GROUND_Y - 11, 4, 2, '#fbbf24');
      px(ctx, bx + 17, GROUND_Y - 17, 10, 3, '#b45309');
      px(ctx, bx + 19, GROUND_Y - 21, 6, 4, '#38bdf8');
      px(ctx, bx + 21, GROUND_Y - 23 + Math.round(Math.sin(time * 6) * 1), 2, 3, '#fef08a');
      // Floating cinnabar talisman slip above alchemy furnace
      const talY = GROUND_Y - 30 + Math.round(Math.sin(time * 3.2) * 1.5);
      px(ctx, bx + 21, talY, 3, 6, '#f5c762');
      px(ctx, bx + 22, talY + 1, 1, 4, '#b91c1c');
      drawHalo(ctx, atlas, 'halo_amber', bx + 22, GROUND_Y - 14, 0.85, 0.52 + Math.sin(time * 4.2) * 0.14);
      drawHalo(ctx, atlas, 'halo_soul', bx + 22, GROUND_Y - 21, 0.72, 0.62 + Math.sin(time * 4.2) * 0.16);
      drawHalo(ctx, atlas, 'halo_jade', bx, GROUND_Y - 20, 0.88, 0.45);
      renderBaoQuyenNpcRig(ctx, bx, GROUND_Y, time, -1, true);
    }

    // NPC 2: Đạo Sĩ Thủ Đền — Temple Guardian Taoist Skeletal Rig (X: 5750)
    if (ACT2_TAOIST_X + 70 >= cameraX && ACT2_TAOIST_X - 70 <= cameraX + VIRTUAL_WIDTH) {
      drawDaoSiNpc(ctx, atlas, ACT2_TAOIST_X, GROUND_Y, Boolean(state.daoSiMet), time);
    }

    // Exit Gate to Act 2 Zone 2: Cổng Đá Đông Sơn overlooking misty flooded lowlands (X: 4135)
    if (ACT2_EXIT_GATE_X + 90 >= cameraX && ACT2_EXIT_GATE_X - 90 <= cameraX + VIRTUAL_WIDTH) {
      const gx = ACT2_EXIT_GATE_X;
      ctx.fillStyle = 'rgba(110, 152, 178, 0.28)';
      ctx.fillRect(gx - 28, GROUND_Y - 120, 88, 120);
      px(ctx, gx - 24, GROUND_Y - 112, 14, 112, '#3d3930');
      px(ctx, gx + 10, GROUND_Y - 112, 14, 112, '#3d3930');
      drawVietnameseTempleRoof(ctx, gx, GROUND_Y - 110, 84, 16, false);
      drawHalo(ctx, atlas, 'halo_soul', gx, GROUND_Y - 52, 1.15, 0.65);
    }
  }
  void cameraY;
}

function drawBlacksmithNpc(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  time: number,
) {
  // Covered Vietnamese Timber Forge Pavilion with Curved Eaves Roof
  px(ctx, x - 48, baseY - 72, 96, 72, '#1c1411');
  px(ctx, x - 48, baseY - 74, 6, 74, '#6b1d20'); // vermilion-stained ironwood posts
  px(ctx, x + 42, baseY - 74, 6, 74, '#6b1d20');
  drawVietnameseTempleRoof(ctx, x, baseY - 72, 118, 16, false);

  // Detailed Stone-and-Brick Forge Furnace + Brick Chimney with Glowing Embers!
  const fx = x + 10;
  // Brick chimney rising through roof
  px(ctx, fx + 8, baseY - 86, 12, 46, '#593326');
  px(ctx, fx + 10, baseY - 86, 4, 46, '#7a4534');
  // Stone-and-brick forge hearth masonry (alternating carved stone & fired terracotta bricks)
  px(ctx, fx, baseY - 40, 30, 40, '#453b35');
  for (let row = 0; row < 5; row++) {
    const ry = baseY - 38 + row * 7;
    const shift = (row % 2) * 5;
    px(ctx, fx + 2 + shift, ry, 8, 5, row % 2 === 0 ? '#6e3a2b' : '#574e47');
    px(ctx, fx + 13 + shift, ry, 8, 5, row % 2 === 0 ? '#5c524a' : '#7a4030');
  }
  // Arched furnace fire mouth filled with glowing coals & roaring embers
  px(ctx, fx + 5, baseY - 24, 20, 18, '#140806');
  const firePulse = 0.8 + Math.sin(time * 13) * 0.2;
  px(ctx, fx + 6, baseY - 19, 18, 12, '#c2410c');
  px(ctx, fx + 8, baseY - 16, 14, 9, '#f97316');
  px(ctx, fx + 10, baseY - 13, 10, 5, '#fef08a');
  // Rising glowing forge embers
  for (let em = 0; em < 4; em++) {
    const prog = (time * 1.4 + em * 0.25) % 1;
    const ex = fx + 10 + em * 3 + Math.sin(time * 6 + em) * 2;
    const ey = baseY - 18 - prog * 28;
    px(ctx, ex, ey, 2, 2, em % 2 === 0 ? '#fde047' : '#fb923c');
  }
  drawHalo(ctx, atlas, 'halo_amber', fx + 15, baseY - 15, 1.5, firePulse);

  // Heavy Forged Iron Anvil + Quenching Water Barrel
  px(ctx, x - 40, baseY - 16, 11, 16, '#4a3220');
  px(ctx, x - 39, baseY - 16, 9, 3, '#38bdf8'); // quench water sheen
  px(ctx, x - 24, baseY - 11, 16, 11, '#27272a');
  px(ctx, x - 28, baseY - 16, 24, 5, '#52525b');
  px(ctx, x - 26, baseY - 16, 20, 2, '#a1a1aa');

  // Detailed 2D Procedural Skeletal Rig: Lão Tượng Thần (bearded master elder in apron swinging forge hammer!)
  const smithInfo = renderBlacksmithNpcRig(ctx, x, baseY, time);
  if (smithInfo.strikeImpact) {
    drawHalo(ctx, atlas, 'halo_gold', smithInfo.anvilSparkX, smithInfo.anvilSparkY, 0.55, 0.9);
    px(ctx, smithInfo.anvilSparkX - 3, smithInfo.anvilSparkY - 2, 2, 2, '#fef08a');
    px(ctx, smithInfo.anvilSparkX + 4, smithInfo.anvilSparkY - 4, 2, 2, '#fb923c');
    px(ctx, smithInfo.anvilSparkX - 6, smithInfo.anvilSparkY + 1, 2, 2, '#ffffff');
  }
}

function drawDaoSiNpc(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  x: number,
  baseY: number,
  alreadyMet: boolean,
  time: number,
) {
  const breathe = Math.round(Math.sin(time * 2.3) * 1);
  drawHalo(ctx, atlas, 'halo_jade', x, baseY - 22, 0.9, 0.48);
  // Detailed 2D Procedural Skeletal Rig: Đạo Sĩ Thủ Đền (bearded Vietnamese Taoist elder with jade staff)
  renderDaoSiNpcRig(ctx, x, baseY, time);

  if (!alreadyMet) {
    const my = baseY - 46 + breathe;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#090608';
    ctx.fillText('!', x + 1, my + 1);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('!', x, my);
  }
}

// =========================================================================
// ACT 2 - ZONE 2: CÁNH ĐỒNG TRẦM THỦY (THE SUNKEN FLOODPLAINS, X: 0 - 8400)
// Realistic 4-Layer Vietnamese Flooded Landscape & Two-Pass Deep Floodwater
// =========================================================================

function getHacThuyWaveY(baseY: number, worldX: number, time: number): number {
  return (
    baseY +
    Math.sin(time * 2.55 + worldX * 0.062) * 1.45 +
    Math.cos(time * 1.7 - worldX * 0.105) * 0.8 +
    Math.sin(time * 4.1 + worldX * 0.19) * 0.32
  );
}

function drawOrganicCloudCluster(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scaleX: number,
  scaleY: number,
  bodyColor: string,
  rimColor: string,
) {
  ctx.fillStyle = rimColor;
  ctx.beginPath();
  ctx.ellipse(cx - 24 * scaleX, cy - 3 * scaleY, 26 * scaleX, 9 * scaleY, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 4 * scaleX, cy - 7 * scaleY, 34 * scaleX, 12 * scaleY, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 32 * scaleX, cy - 2 * scaleY, 24 * scaleX, 8 * scaleY, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.ellipse(cx - 26 * scaleX, cy + 1 * scaleY, 28 * scaleX, 10 * scaleY, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 2 * scaleX, cy - 2 * scaleY, 36 * scaleX, 13 * scaleY, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 34 * scaleX, cy + 2 * scaleY, 26 * scaleX, 9.5 * scaleY, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 6 * scaleX, cy + 5 * scaleY, 44 * scaleX, 8.5 * scaleY, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCurvedDinhSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  waterY: number,
  scale: number,
  bodyColor: string,
  roofColor: string,
  highlightColor: string,
) {
  const s = scale;
  ctx.save();

  // Submerged tapering pillars & open-bay timber eaves dipping into the floodwater
  ctx.fillStyle = bodyColor;
  const colXs = [-24 * s, -10 * s, 10 * s, 24 * s];
  for (const ox of colXs) {
    ctx.beginPath();
    ctx.moveTo(cx + ox - 2 * s, waterY - 22 * s);
    ctx.lineTo(cx + ox + 2 * s, waterY - 22 * s);
    ctx.lineTo(cx + ox + 2.6 * s, waterY + 4);
    ctx.lineTo(cx + ox - 2.6 * s, waterY + 4);
    ctx.closePath();
    ctx.fill();
  }
  // Curved arched interior lintel beam
  ctx.beginPath();
  ctx.moveTo(cx - 25 * s, waterY - 19 * s);
  ctx.quadraticCurveTo(cx, waterY - 24 * s, cx + 25 * s, waterY - 19 * s);
  ctx.lineTo(cx + 25 * s, waterY - 13 * s);
  ctx.quadraticCurveTo(cx, waterY - 17 * s, cx - 25 * s, waterY - 13 * s);
  ctx.closePath();
  ctx.fill();

  // Lower tier swept curved Vietnamese mái đình (upturned đầu đao tips!)
  ctx.fillStyle = roofColor;
  ctx.beginPath();
  ctx.moveTo(cx - 44 * s, waterY - 24 * s);
  ctx.quadraticCurveTo(cx - 24 * s, waterY - 23 * s, cx - 18 * s, waterY - 34 * s);
  ctx.lineTo(cx + 18 * s, waterY - 34 * s);
  ctx.quadraticCurveTo(cx + 24 * s, waterY - 23 * s, cx + 44 * s, waterY - 24 * s);
  ctx.quadraticCurveTo(cx + 35 * s, waterY - 17 * s, cx + 26 * s, waterY - 19 * s);
  ctx.lineTo(cx - 26 * s, waterY - 19 * s);
  ctx.quadraticCurveTo(cx - 35 * s, waterY - 17 * s, cx - 44 * s, waterY - 24 * s);
  ctx.closePath();
  ctx.fill();

  // Upper tier curved communal house roof with dragon-tail finials
  ctx.beginPath();
  ctx.moveTo(cx - 31 * s, waterY - 36 * s);
  ctx.quadraticCurveTo(cx - 14 * s, waterY - 35 * s, cx - 7 * s, waterY - 46 * s);
  ctx.quadraticCurveTo(cx, waterY - 49 * s, cx + 7 * s, waterY - 46 * s);
  ctx.quadraticCurveTo(cx + 14 * s, waterY - 35 * s, cx + 31 * s, waterY - 36 * s);
  ctx.quadraticCurveTo(cx + 22 * s, waterY - 30 * s, cx + 16 * s, waterY - 32 * s);
  ctx.lineTo(cx - 16 * s, waterY - 32 * s);
  ctx.quadraticCurveTo(cx - 22 * s, waterY - 30 * s, cx - 31 * s, waterY - 36 * s);
  ctx.closePath();
  ctx.fill();

  // Subtle moonlight rim along curved roof ridge
  ctx.strokeStyle = highlightColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 30 * s, waterY - 36 * s);
  ctx.quadraticCurveTo(cx - 14 * s, waterY - 35 * s, cx - 7 * s, waterY - 46 * s);
  ctx.quadraticCurveTo(cx, waterY - 49 * s, cx + 7 * s, waterY - 46 * s);
  ctx.quadraticCurveTo(cx + 14 * s, waterY - 35 * s, cx + 30 * s, waterY - 36 * s);
  ctx.stroke();

  // Soft shimmering inverted reflection beneath the floodline
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = roofColor;
  ctx.beginPath();
  ctx.moveTo(cx - 36 * s, waterY + 2);
  ctx.quadraticCurveTo(cx, waterY + 22 * s, cx + 36 * s, waterY + 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawGnarledBanyanSilhouette(
  ctx: CanvasRenderingContext2D,
  bx: number,
  baseY: number,
  scale: number,
  time: number,
  seed: number,
  trunkColor: string,
  canopyColor: string,
  rimColor: string,
) {
  const s = scale;
  const sway = Math.sin(time * 1.15 + seed) * 2.2 * s;
  ctx.save();

  // Gnarled buttressed trunk curving organically out of the floodwater
  ctx.fillStyle = trunkColor;
  ctx.beginPath();
  ctx.moveTo(bx - 11 * s, baseY + 4);
  ctx.bezierCurveTo(bx - 7 * s, baseY - 12 * s, bx - 4 * s, baseY - 26 * s, bx - 6 * s + sway * 0.3, baseY - 40 * s);
  ctx.lineTo(bx + 4 * s + sway * 0.3, baseY - 40 * s);
  ctx.bezierCurveTo(bx + 3 * s, baseY - 24 * s, bx + 8 * s, baseY - 11 * s, bx + 13 * s, baseY + 4);
  ctx.closePath();
  ctx.fill();

  // Spreading crooked limbs
  ctx.strokeStyle = trunkColor;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(2, 3.6 * s);
  ctx.beginPath();
  ctx.moveTo(bx - 2 * s, baseY - 34 * s);
  ctx.quadraticCurveTo(bx - 16 * s, baseY - 42 * s, bx - 27 * s + sway * 0.5, baseY - 47 * s);
  ctx.moveTo(bx + 1 * s, baseY - 35 * s);
  ctx.quadraticCurveTo(bx + 15 * s, baseY - 45 * s, bx + 28 * s + sway * 0.5, baseY - 45 * s);
  ctx.stroke();

  // Multi-clustered organic drooping banyan canopy (layered rounded lobes)
  const lobes = [
    { ox: -26, oy: -48, r: 16 },
    { ox: -12, oy: -58, r: 19 },
    { ox: 6, oy: -60, r: 21 },
    { ox: 24, oy: -50, r: 17 },
    { ox: 0, oy: -47, r: 18 },
    { ox: -34, oy: -41, r: 12 },
    { ox: 33, oy: -42, r: 12 },
  ];
  // Pale moonlight top rim on upper foliage
  ctx.fillStyle = rimColor;
  for (let i = 0; i < 4; i++) {
    const l = lobes[i];
    ctx.beginPath();
    ctx.arc(bx + l.ox * s + sway * 0.65, baseY + (l.oy - 1.5) * s, l.r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = canopyColor;
  for (const l of lobes) {
    ctx.beginPath();
    ctx.arc(bx + l.ox * s + sway * 0.65, baseY + l.oy * s, l.r * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hanging aerial roots (rễ đa buông rủ) swaying gently in storm wind
  ctx.strokeStyle = trunkColor;
  ctx.lineWidth = Math.max(0.8, 1.15 * s);
  const rootOffsets = [-25, -16, -7, 8, 18, 27];
  for (let i = 0; i < rootOffsets.length; i++) {
    const rx = bx + rootOffsets[i] * s + sway * 0.5;
    const rLen = (18 + ((i * 7 + Math.abs(seed)) % 14)) * s;
    const rootSway = Math.sin(time * 2.1 + seed + i * 1.1) * 2.8 * s;
    ctx.beginPath();
    ctx.moveTo(rx, baseY - 40 * s);
    ctx.quadraticCurveTo(rx + rootSway * 0.6, baseY - 40 * s + rLen * 0.55, rx + rootSway, baseY - 40 * s + rLen);
    ctx.stroke();
  }
  ctx.restore();
}

function drawLeaningBambooGroveSilhouette(
  ctx: CanvasRenderingContext2D,
  gx: number,
  baseY: number,
  scale: number,
  time: number,
  seed: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const ox = (i - 2) * 7.5 * scale;
    const h = (38 + ((i * 11 + Math.abs(seed)) % 22)) * scale;
    const lean = (8 + (i % 3) * 5) * scale + Math.sin(time * 2.3 + seed + i * 0.8) * 3.8 * scale;
    ctx.lineWidth = Math.max(1, 1.7 * scale);
    ctx.beginPath();
    ctx.moveTo(gx + ox, baseY + 4);
    ctx.quadraticCurveTo(gx + ox + lean * 0.35, baseY - h * 0.55, gx + ox + lean, baseY - h);
    ctx.stroke();

    // Feathered bamboo leaf tufts along upper arching culm
    const tipX = gx + ox + lean;
    const tipY = baseY - h;
    for (let lf = 0; lf < 3; lf++) {
      const lx = tipX - lf * 2.5 * scale;
      const ly = tipY + lf * 5 * scale;
      ctx.beginPath();
      ctx.ellipse(lx + 4 * scale, ly + 1.5 * scale, 5.5 * scale, 1.5 * scale, 0.35, 0, Math.PI * 2);
      ctx.ellipse(lx - 3.5 * scale, ly + 2.5 * scale, 4.5 * scale, 1.3 * scale, -0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawBrokenWatchtowerSilhouette(
  ctx: CanvasRenderingContext2D,
  wx: number,
  waterY: number,
  scale: number,
  time: number,
  color: string,
  rimColor: string,
) {
  const s = scale;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1.5, 2.3 * s);
  // Tilted A-frame timber stilt legs emerging from floodwater
  ctx.beginPath();
  ctx.moveTo(wx - 17 * s, waterY + 5);
  ctx.lineTo(wx - 9 * s, waterY - 34 * s);
  ctx.moveTo(wx + 15 * s, waterY + 5);
  ctx.lineTo(wx + 11 * s, waterY - 32 * s);
  // Diagonal cross-bracing timbers
  ctx.lineWidth = Math.max(1, 1.3 * s);
  ctx.moveTo(wx - 15 * s, waterY - 4 * s);
  ctx.lineTo(wx + 12 * s, waterY - 22 * s);
  ctx.moveTo(wx + 13 * s, waterY - 4 * s);
  ctx.lineTo(wx - 11 * s, waterY - 22 * s);
  ctx.stroke();

  // Slanted watch deck & broken railing posts
  ctx.beginPath();
  ctx.moveTo(wx - 17 * s, waterY - 34 * s);
  ctx.lineTo(wx + 18 * s, waterY - 31 * s);
  ctx.lineTo(wx + 17 * s, waterY - 28 * s);
  ctx.lineTo(wx - 18 * s, waterY - 31 * s);
  ctx.closePath();
  ctx.fill();

  // Broken roof posts + skewed curved thatch roof
  ctx.lineWidth = Math.max(1.1, 1.6 * s);
  ctx.beginPath();
  ctx.moveTo(wx - 10 * s, waterY - 33 * s);
  ctx.lineTo(wx - 8 * s, waterY - 49 * s);
  ctx.moveTo(wx + 10 * s, waterY - 31 * s);
  ctx.lineTo(wx + 13 * s, waterY - 45 * s);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(wx - 21 * s, waterY - 46 * s);
  ctx.quadraticCurveTo(wx + 2 * s, waterY - 60 * s, wx + 23 * s, waterY - 42 * s);
  ctx.lineTo(wx + 16 * s, waterY - 41 * s);
  ctx.quadraticCurveTo(wx + 1 * s, waterY - 50 * s, wx - 16 * s, waterY - 44 * s);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(wx - 20 * s, waterY - 46 * s);
  ctx.quadraticCurveTo(wx + 2 * s, waterY - 60 * s, wx + 22 * s, waterY - 42 * s);
  ctx.stroke();

  // Whipping tattered storm pennant
  const whip = Math.sin(time * 5.8 + wx * 0.05) * 4 * s;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(wx - 14 * s, waterY - 45 * s);
  ctx.quadraticCurveTo(wx - 22 * s, waterY - 42 * s + whip * 0.5, wx - 28 * s, waterY - 44 * s + whip);
  ctx.stroke();
  ctx.restore();
}

function drawAct2Zone2SkyAndParallax(
  ctx: CanvasRenderingContext2D,
  _atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  // Periodic distant storm lightning flash (brief atmospheric double-flicker every ~7.5s)
  const flashCycle = (time * 0.135) % 1;
  const flashA = flashCycle > 0.86 && flashCycle < 0.89 ? Math.sin(((flashCycle - 0.86) / 0.03) * Math.PI) : 0;
  const flashB = flashCycle > 0.905 && flashCycle < 0.945 ? Math.sin(((flashCycle - 0.905) / 0.04) * Math.PI) * 0.72 : 0;
  const lightningFlash = Math.max(flashA, flashB);

  // =========================================================================
  // LAYER 1: STORMY NIGHT SKY, VEILED FULL MOON & DISTANT LIGHTNING
  // =========================================================================
  const skyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  skyGrad.addColorStop(0, '#06131a');
  skyGrad.addColorStop(0.32, '#0a1f28');
  skyGrad.addColorStop(0.62, '#102a33');
  skyGrad.addColorStop(0.84, '#0d252e');
  skyGrad.addColorStop(1, '#07171d');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

  if (lightningFlash > 0.02) {
    ctx.save();
    ctx.fillStyle = `rgba(175, 232, 245, ${lightningFlash * 0.18})`;
    ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT * 0.68);
    ctx.restore();
  }

  // Veiled Circular Full Moon (true ctx.arc + multi-ring atmospheric mist halo)
  const moonX = 338 - ((cameraX * 0.012) % 110);
  const moonY = 52 - Math.max(-42, Math.min(28, cameraY * 0.12));
  ctx.save();
  const outerHalo = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 86);
  outerHalo.addColorStop(0, 'rgba(224, 249, 248, 0.58)');
  outerHalo.addColorStop(0.28, 'rgba(130, 206, 214, 0.24)');
  outerHalo.addColorStop(0.62, 'rgba(38, 102, 114, 0.09)');
  outerHalo.addColorStop(1, 'rgba(8, 24, 32, 0)');
  ctx.fillStyle = outerHalo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 86, 0, Math.PI * 2);
  ctx.fill();

  // Moon disc with soft crater shadows
  ctx.fillStyle = 'rgba(232, 251, 250, 0.86)';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 16.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(148, 198, 206, 0.26)';
  ctx.beginPath();
  ctx.arc(moonX - 4.5, moonY - 3, 5.2, 0, Math.PI * 2);
  ctx.arc(moonX + 5.5, moonY + 4, 4.1, 0, Math.PI * 2);
  ctx.arc(moonX + 2, moonY - 6, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Faint distant forked lightning bolt behind storm clouds during peak flash
  if (lightningFlash > 0.35) {
    const boltX = 110 + (Math.floor(time * 0.135) * 97) % 270;
    ctx.save();
    ctx.strokeStyle = `rgba(218, 250, 255, ${lightningFlash * 0.62})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(boltX, 18);
    ctx.lineTo(boltX - 8, 46);
    ctx.lineTo(boltX + 4, 72);
    ctx.lineTo(boltX - 11, 106);
    ctx.lineTo(boltX - 3, 134);
    ctx.stroke();
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(boltX + 4, 72);
    ctx.lineTo(boltX + 18, 96);
    ctx.moveTo(boltX - 8, 46);
    ctx.lineTo(boltX - 22, 68);
    ctx.stroke();
    ctx.restore();
  }

  // Drifting layered organic storm clouds veiling the moon & glowing on lightning rim
  ctx.save();
  const cloudRimAlpha = 0.16 + lightningFlash * 0.34;
  for (let i = 0; i < 6; i++) {
    const span = VIRTUAL_WIDTH + 180;
    const cx = ((((i * 116 - cameraX * 0.032 - time * (3.2 + (i % 3) * 1.1)) % span) + span) % span) - 90;
    const cy = 22 + (i % 3) * 20;
    const sx = 0.85 + (i % 3) * 0.24;
    const sy = 0.8 + (i % 2) * 0.25;
    drawOrganicCloudCluster(
      ctx,
      cx,
      cy,
      sx,
      sy,
      'rgba(10, 28, 36, 0.62)',
      `rgba(165, 224, 232, ${cloudRimAlpha})`,
    );
  }
  ctx.restore();

  // =========================================================================
  // LAYER 2: DISTANT MISTY MOUNTAINS (BA VÌ / TAM ĐẢO) & FLOODED RIVER HORIZON
  // =========================================================================
  const horizonY = 166;
  ctx.save();

  // Far misty mountain ridge (parallax 0.055)
  ctx.fillStyle = '#0c242d';
  ctx.beginPath();
  ctx.moveTo(-12, horizonY + 18);
  for (let sx = -12; sx <= VIRTUAL_WIDTH + 24; sx += 10) {
    const wx = sx + cameraX * 0.055;
    const ridge =
      118 +
      Math.sin(wx * 0.0062) * 22 +
      Math.cos(wx * 0.0145 + 1.1) * 13 +
      Math.sin(wx * 0.029) * 5;
    ctx.lineTo(sx, ridge);
  }
  ctx.lineTo(VIRTUAL_WIDTH + 24, horizonY + 18);
  ctx.closePath();
  ctx.fill();

  // Mid-far Ba Vì / Tam Đảo karst peaks emerging from river fog (parallax 0.115)
  ctx.fillStyle = '#091d25';
  ctx.beginPath();
  ctx.moveTo(-12, horizonY + 24);
  for (let sx = -12; sx <= VIRTUAL_WIDTH + 24; sx += 8) {
    const wx = sx + cameraX * 0.115;
    const peak =
      132 +
      Math.sin(wx * 0.0095 + 0.6) * 19 +
      Math.cos(wx * 0.022 - 0.8) * 11 +
      Math.sin(wx * 0.044) * 3.5;
    ctx.lineTo(sx, peak);
  }
  ctx.lineTo(VIRTUAL_WIDTH + 24, horizonY + 24);
  ctx.closePath();
  ctx.fill();

  // Silver-blue river fog bank blanketing the mountain base
  const fogGrad = ctx.createLinearGradient(0, 126, 0, horizonY + 8);
  fogGrad.addColorStop(0, 'rgba(130, 198, 210, 0)');
  fogGrad.addColorStop(0.58, 'rgba(112, 184, 198, 0.16)');
  fogGrad.addColorStop(1, 'rgba(28, 72, 84, 0.34)');
  ctx.fillStyle = fogGrad;
  ctx.fillRect(0, 126, VIRTUAL_WIDTH, horizonY - 118);

  // Distant flooded river expanse reflecting pale moonlight
  const distWaterGrad = ctx.createLinearGradient(0, horizonY, 0, VIRTUAL_HEIGHT);
  distWaterGrad.addColorStop(0, '#0d2932');
  distWaterGrad.addColorStop(0.45, '#092028');
  distWaterGrad.addColorStop(1, '#05141a');
  ctx.fillStyle = distWaterGrad;
  ctx.fillRect(0, horizonY, VIRTUAL_WIDTH, VIRTUAL_HEIGHT - horizonY);

  // Shimmering vertical moonlight reflection column dancing across the distant flooded horizon
  for (let row = 0; row < 14; row++) {
    const ry = horizonY + 3 + row * 4.2;
    const spread = 14 + row * 2.8;
    const shimmerX = moonX + Math.sin(time * 2.4 + row * 0.9) * (3 + row * 0.45);
    const barW = Math.max(6, spread - (row % 3) * 4);
    const alpha = Math.max(0.05, 0.34 - row * 0.02);
    ctx.fillStyle = `rgba(196, 246, 244, ${alpha})`;
    ctx.fillRect(Math.round(shimmerX - barW * 0.5), Math.round(ry), Math.round(barW), 1.5);
  }
  ctx.restore();

  // =========================================================================
  // LAYER 3: HALF-SUBMERGED 16TH-CENTURY VIETNAMESE VILLAGE & BANYAN SILHOUETTES
  // (ZERO RECTANGULAR BLOCKS — ALL ORGANIC CURVED SILHOUETTES!)
  // =========================================================================
  ctx.save();
  // Distant bank silhouettes (parallax 0.22)
  const farOff = cameraX * 0.22;
  const farStart = Math.floor((farOff - 120) / 165);
  for (let i = farStart; i <= farStart + 5; i++) {
    const sx = i * 165 - farOff + ((Math.abs(i * 31) % 24) - 12);
    const mod = ((i % 4) + 4) % 4;
    if (mod === 0) {
      drawCurvedDinhSilhouette(ctx, sx + 48, horizonY + 12, 0.72, '#071920', '#0a222b', 'rgba(136, 212, 218, 0.22)');
    } else if (mod === 1) {
      drawGnarledBanyanSilhouette(ctx, sx + 50, horizonY + 12, 0.68, time, i * 1.7, '#06171d', '#092028', 'rgba(116, 194, 202, 0.16)');
    } else if (mod === 2) {
      drawBrokenWatchtowerSilhouette(ctx, sx + 42, horizonY + 13, 0.78, time, '#081b22', 'rgba(140, 212, 220, 0.2)');
    } else {
      drawLeaningBambooGroveSilhouette(ctx, sx + 44, horizonY + 13, 0.75, time, i * 2.1, '#081d24');
    }
  }

  // Closer half-submerged Vietnamese village roofline, banyans & swaying bamboo (parallax 0.34)
  const midOff = cameraX * 0.34;
  const midStart = Math.floor((midOff - 140) / 195);
  for (let i = midStart; i <= midStart + 5; i++) {
    const sx = i * 195 - midOff + ((Math.abs(i * 47) % 28) - 14);
    const mod = ((i % 4) + 4) % 4;
    if (mod === 0) {
      drawCurvedDinhSilhouette(ctx, sx + 60, 198, 0.96, '#06151b', '#0b242e', 'rgba(148, 226, 230, 0.25)');
    } else if (mod === 1) {
      drawGnarledBanyanSilhouette(ctx, sx + 62, 199, 0.92, time, i * 2.3, '#051319', '#091f27', 'rgba(125, 208, 214, 0.18)');
    } else if (mod === 2) {
      drawLeaningBambooGroveSilhouette(ctx, sx + 52, 200, 1.0, time, i * 3.1, '#071a21');
    } else {
      drawBrokenWatchtowerSilhouette(ctx, sx + 55, 199, 0.95, time, '#071820', 'rgba(145, 220, 228, 0.22)');
    }
  }
  ctx.restore();

  // Drifting translucent silver-teal river mist veiling the background horizon
  drawMistBand(ctx, cameraX * 0.42 + time * 4.5, time, 186, 'rgba(104, 190, 196, 0.13)');

  // Soft distant background rain streaks (fine depth layer)
  ctx.save();
  ctx.strokeStyle = 'rgba(154, 218, 228, 0.16)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let r = 0; r < 40; r++) {
    const spanW = VIRTUAL_WIDTH + 60;
    const rx = (((r * 41 - time * 58 - cameraX * 0.35) % spanW) + spanW) % spanW - 20;
    const ry = ((r * 63 + time * 245) % (VIRTUAL_HEIGHT + 30)) - 15;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 3.5, ry + 11);
  }
  ctx.stroke();
  ctx.restore();
}

// Pass 1 (Rendered BEHIND dry dikes, platforms, props, enemies & player):
// Single continuous deep floodwater layer spanning the entire bottom of Zone 2 from ACT2_Z2_WATER_SURFACE_Y down to screen bottom.
function drawHacThuyBackLayer(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  _time: number,
) {
  const waterY = ACT2_Z2_WATER_SURFACE_Y;
  const bottomY = cameraY + VIRTUAL_HEIGHT + 36;
  if (waterY > bottomY) return;

  const visL = Math.max(-24, cameraX - 24);
  const visR = Math.min(ACT2_Z2_WIDTH + 24, cameraX + VIRTUAL_WIDTH + 24);

  ctx.save();
  const backGrad = ctx.createLinearGradient(0, waterY, 0, bottomY);
  backGrad.addColorStop(0, '#0a262c');
  backGrad.addColorStop(0.35, '#061a20');
  backGrad.addColorStop(1, '#020b0f');
  ctx.fillStyle = backGrad;
  ctx.fillRect(visL, waterY, visR - visL, bottomY - waterY);
  ctx.restore();
}

// Underwater caustic rays & submerged mossy stones drawn above sunken riverbed floor (ACT2_Z2_RIVERBED_Y)
function drawHacThuyChannelDetails(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  time: number,
) {
  const waterY = ACT2_Z2_WATER_SURFACE_Y;
  const visL = Math.max(-24, cameraX - 24);
  const visR = Math.min(ACT2_Z2_WIDTH + 24, cameraX + VIRTUAL_WIDTH + 24);

  ctx.save();
  for (const pool of HAC_THUY_ZONES) {
    if (pool.x + pool.w < visL || pool.x > visR) continue;
    const pL = Math.max(pool.x, visL);
    const pR = Math.min(pool.x + pool.w, visR);

    ctx.fillStyle = 'rgba(72, 214, 206, 0.08)';
    const firstRay = Math.floor((pL - pool.x) / 36) * 36 + pool.x;
    for (let rx = firstRay; rx < pR; rx += 36) {
      const sway = Math.sin(time * 1.4 + rx * 0.05) * 4;
      ctx.beginPath();
      ctx.moveTo(rx + sway, waterY + 1);
      ctx.lineTo(rx + 10 + sway, waterY + 1);
      ctx.lineTo(rx - 2 + sway * 0.5, ACT2_Z2_RIVERBED_Y + 6);
      ctx.lineTo(rx - 12 + sway * 0.5, ACT2_Z2_RIVERBED_Y + 6);
      ctx.closePath();
      ctx.fill();
    }

    // Submerged mossy riverbed stones resting on ACT2_Z2_RIVERBED_Y
    const firstStone = Math.floor((pL - pool.x) / 44) * 44 + pool.x + 12;
    for (let sx = firstStone; sx < pR - 10; sx += 44) {
      const rw = 8 + (Math.abs(Math.round(sx)) % 9);
      const rh = 3.5 + (Math.abs(Math.round(sx * 3)) % 4);
      ctx.fillStyle = '#082026';
      ctx.beginPath();
      ctx.ellipse(sx, ACT2_Z2_RIVERBED_Y - 1, rw, rh, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(45, 168, 156, 0.18)';
      ctx.beginPath();
      ctx.ellipse(sx - 1, ACT2_Z2_RIVERBED_Y - 2, rw * 0.65, rh * 0.45, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Pass 2 (Rendered IN FRONT OF submerged lower halves of player, enemies, dikes & pillars!):
// Single continuous deep translucent Hắc Thủy water layer spanning the ENTIRE bottom of Zone 2
// from the animated waterline (ACT2_Z2_WATER_SURFACE_Y) down to the bottom edge of the canvas!
function drawHacThuyForegroundVolume(
  ctx: CanvasRenderingContext2D,
  _atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
  waterRipples: WaterRipple[],
) {
  const waterY = ACT2_Z2_WATER_SURFACE_Y;
  const bottomY = cameraY + VIRTUAL_HEIGHT + 36;
  if (waterY > bottomY) return;

  const step = 6;
  const visL = Math.max(-24, Math.floor((cameraX - 24) / step) * step);
  const visR = Math.min(ACT2_Z2_WIDTH + 24, cameraX + VIRTUAL_WIDTH + 30);
  const moonWorldX = cameraX + 338 - ((cameraX * 0.012) % 110);

  ctx.save();

  // Clip foreground water volume out of raised dry dikes so solid dry stone embankments
  // remain crisp while continuous Hắc Thủy fills every sunken gap down to the screen bottom.
  ctx.beginPath();
  ctx.rect(visL, waterY - 14, visR - visL, bottomY - waterY + 14);
  for (const plat of getPlatformsForMap('act2_tram_thuy', false)) {
    if (plat.kind !== 'ground' || plat.y >= waterY) continue;
    if (plat.x + plat.w < visL || plat.x > visR) continue;
    const insetL = plat.x <= 0 ? 0 : 4;
    const insetR = plat.x + plat.w >= ACT2_Z2_WIDTH ? 0 : 4;
    ctx.rect(plat.x + insetL, plat.y, Math.max(0, plat.w - insetL - insetR), bottomY - plat.y);
  }
  ctx.clip('evenodd');

  // 1. Single Continuous Semi-Transparent Deep Water Volume (from wave waterline ALL THE WAY to bottom of screen!)
  const waterGrad = ctx.createLinearGradient(0, waterY - 2, 0, Math.max(waterY + 48, bottomY));
  waterGrad.addColorStop(0, 'rgba(15, 62, 70, 0.48)');
  waterGrad.addColorStop(0.22, 'rgba(8, 38, 44, 0.58)');
  waterGrad.addColorStop(0.55, 'rgba(5, 25, 31, 0.72)');
  waterGrad.addColorStop(1, 'rgba(3, 14, 19, 0.88)');
  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.moveTo(visL, bottomY);
  ctx.lineTo(visL, getHacThuyWaveY(waterY, visL, time));
  for (let wx = visL + step; wx < visR; wx += step) {
    ctx.lineTo(wx, getHacThuyWaveY(waterY, wx, time));
  }
  ctx.lineTo(visR, getHacThuyWaveY(waterY, visR, time));
  ctx.lineTo(visR, bottomY);
  ctx.closePath();
  ctx.fill();

  // 2. Vertical Shimmering Moonlight Specular Reflections dancing on the continuous water surface
  if (moonWorldX >= visL - 60 && moonWorldX <= visR + 60) {
    const refCenter = Math.max(visL + 16, Math.min(visR - 16, moonWorldX));
    for (let band = 0; band < 7; band++) {
      const bx = refCenter + Math.sin(time * 2.1 + band * 1.3) * (10 + band * 5);
      if (bx < visL + 4 || bx > visR - 4) continue;
      const wy = getHacThuyWaveY(waterY, bx, time) + 2 + band * 2.4;
      const bw = Math.max(4, 24 - band * 2.6 + Math.sin(time * 3.8 + band) * 3);
      ctx.fillStyle = `rgba(186, 248, 244, ${Math.max(0.05, 0.24 - band * 0.028)})`;
      ctx.fillRect(Math.round(bx - bw * 0.5), Math.round(wy), Math.round(bw), 1.4);
    }
  }

  // Secondary ambient specular streaks across the continuous waterline
  const firstGlint = Math.floor(visL / 34) * 34 + 8;
  for (let gx = firstGlint; gx < visR - 10; gx += 34) {
    const shimmer = 0.5 + 0.5 * Math.sin(time * 3.1 + gx * 0.11);
    if (shimmer < 0.35) continue;
    const gy = getHacThuyWaveY(waterY, gx, time) + 3 + (Math.abs(Math.round(gx)) % 7);
    ctx.fillStyle = `rgba(125, 232, 224, ${0.14 * shimmer})`;
    ctx.fillRect(Math.round(gx), Math.round(gy), Math.round(7 + shimmer * 6), 1.2);
  }

  // 3. Subsurface Secondary Swell Line
  ctx.strokeStyle = 'rgba(45, 212, 191, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let wx = visL; wx <= visR; wx += step) {
    const sy = getHacThuyWaveY(waterY, wx + 18, time * 0.85) + 5.5;
    if (wx === visL) ctx.moveTo(wx, sy);
    else ctx.lineTo(wx, sy);
  }
  ctx.stroke();

  // 4. Glowing Pale-Cyan / Emerald Continuous Animated Wave Crest Foam Line
  ctx.strokeStyle = 'rgba(45, 212, 191, 0.5)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let wx = visL; wx <= visR; wx += step) {
    const wy = getHacThuyWaveY(waterY, wx, time);
    if (wx === visL) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(214, 255, 250, 0.82)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let wx = visL; wx <= visR; wx += step) {
    const wy = getHacThuyWaveY(waterY, wx, time) - 0.5;
    if (wx === visL) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();

  // 5. Floating Dark Lotus Leaves, Reed Debris & Raindrop Ripples inside open water channels
  for (const pool of HAC_THUY_ZONES) {
    if (pool.x + pool.w < visL || pool.x > visR) continue;
    const pL = Math.max(pool.x, visL);
    const pR = Math.min(pool.x + pool.w, visR);

    const firstDebris = Math.floor((pL - pool.x) / 62) * 62 + pool.x + 22;
    for (let dx = firstDebris; dx < pR - 14; dx += 62) {
      const driftX = dx + Math.sin(time * 0.65 + dx * 0.04) * 5;
      if (driftX < pool.x + 8 || driftX > pool.x + pool.w - 8) continue;
      const dy = getHacThuyWaveY(waterY, driftX, time) + 0.6;
      const kind = Math.abs(Math.round(dx / 62)) % 3;
      if (kind === 0) {
        ctx.fillStyle = '#0d322c';
        ctx.beginPath();
        ctx.ellipse(driftX, dy, 6.5, 2.1, 0, 0.2, Math.PI * 1.88);
        ctx.lineTo(driftX, dy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.34)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      } else if (kind === 1) {
        ctx.strokeStyle = '#2c3d35';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(driftX - 6, dy + 0.8);
        ctx.lineTo(driftX + 6, dy - 0.5);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#0c2d29';
        ctx.beginPath();
        ctx.ellipse(driftX, dy + 0.5, 5, 1.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(182, 236, 230, 0.62)';
        ctx.beginPath();
        ctx.moveTo(driftX - 2, dy);
        ctx.quadraticCurveTo(driftX, dy - 4.2, driftX + 2, dy);
        ctx.closePath();
        ctx.fill();
      }
    }

    const firstDrop = Math.floor((pL - pool.x) / 38) * 38 + pool.x + 14;
    for (let rx = firstDrop; rx < pR - 10; rx += 38) {
      const phase = (time * 1.15 + rx * 0.037) % 1;
      const ry = getHacThuyWaveY(waterY, rx, time) + 1.5;
      if (phase < 0.78) {
        const rp = phase / 0.78;
        const rad = 1.5 + rp * 8.5;
        ctx.strokeStyle = `rgba(186, 250, 245, ${(1 - rp) * 0.45})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rad, rad * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      const bPhase = (time * 0.85 + rx * 0.023) % 1;
      const by = ACT2_Z2_RIVERBED_Y - 4 - bPhase * (ACT2_Z2_RIVERBED_Y - waterY - 2);
      ctx.fillStyle = `rgba(94, 234, 212, ${Math.sin(bPhase * Math.PI) * 0.42})`;
      ctx.beginPath();
      ctx.arc(rx + Math.sin(time * 3 + rx) * 2, by, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();

  // 6. Interactive Concentric Surface Ripples (Player/Enemy wading, jumping, landing & ambush eruptions)
  ctx.save();
  for (let i = 0; i < waterRipples.length; i++) {
    const wr = waterRipples[i];
    if (!wr.active) continue;
    if (wr.x < cameraX - 40 || wr.x > cameraX + VIRTUAL_WIDTH + 40) continue;
    const alpha = Math.max(0, wr.life / Math.max(0.05, wr.maxLife));
    const waveOffset = Math.sin(time * 2.55 + wr.x * 0.062) * 1.1;
    const ry = wr.y + waveOffset;

    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = wr.color;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.ellipse(wr.x, ry, wr.radius, Math.max(1.4, wr.radius * 0.27), 0, 0, Math.PI * 2);
    ctx.stroke();

    if (wr.radius > 5) {
      ctx.globalAlpha = alpha * 0.45;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(wr.x, ry, wr.radius * 0.58, Math.max(1, wr.radius * 0.16), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// =========================================================================
// LAYER 4: FOREGROUND ATMOSPHERIC DETAILS (CỌC TIÊU BẠCH ĐẰNG, LAU SẬY,
// ĐÈN LỒNG GIẤY TRÊN CẦN TRE CONG, SƯƠNG MÙ THẤP & MƯA BÃO CHÉO)
// =========================================================================
function drawAct2Zone2ForegroundAtmosphere(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  const viewL = cameraX - 80;
  const viewR = cameraX + VIRTUAL_WIDTH + 80;

  ctx.save();

  // 1. Angled Wooden Boundary Stakes (Cọc Tiêu Bạch Đằng) jutting out of the floodwater
  const stakeSpots = [
    { x: 860, tilt: -0.22, h: 30 },
    { x: 1180, tilt: 0.19, h: 28 },
    { x: 1410, tilt: -0.15, h: 26 },
    { x: 1865, tilt: 0.24, h: 32 },
    { x: 2145, tilt: -0.2, h: 29 },
    { x: 2495, tilt: 0.17, h: 31 },
    { x: 2645, tilt: -0.25, h: 27 },
    { x: 2965, tilt: 0.21, h: 30 },
    { x: 3395, tilt: -0.18, h: 33 },
    { x: 3825, tilt: 0.23, h: 28 },
    { x: 4325, tilt: -0.21, h: 32 },
    { x: 4645, tilt: 0.16, h: 29 },
    { x: 4990, tilt: -0.24, h: 31 },
    { x: 5335, tilt: 0.2, h: 28 },
    { x: 5845, tilt: -0.19, h: 30 },
    { x: 6115, tilt: 0.22, h: 29 },
    { x: 6465, tilt: -0.23, h: 31 },
    { x: 7020, tilt: 0.2, h: 29 },
    { x: 7710, tilt: -0.18, h: 32 },
    { x: 7990, tilt: 0.24, h: 30 },
  ];

  for (const st of stakeSpots) {
    if (st.x < viewL || st.x > viewR) continue;
    const baseY = ACT2_Z2_WATER_SURFACE_Y;
    const waveY = getHacThuyWaveY(ACT2_Z2_WATER_SURFACE_Y, st.x, time);
    ctx.save();
    ctx.translate(st.x, baseY + 12);
    ctx.rotate(st.tilt);
    // Sharpened ironwood Bạch Đằng stake
    ctx.fillStyle = '#241a12';
    ctx.beginPath();
    ctx.moveTo(-3.2, 10);
    ctx.lineTo(-2.4, -st.h + 6);
    ctx.lineTo(0, -st.h);
    ctx.lineTo(2.4, -st.h + 6);
    ctx.lineTo(3.2, 10);
    ctx.closePath();
    ctx.fill();
    // Wet rim highlight & bound hemp rope collar
    ctx.fillStyle = '#473626';
    ctx.fillRect(-1.5, -st.h + 6, 1.4, st.h + 2);
    ctx.fillStyle = '#5c4b34';
    ctx.fillRect(-3, -st.h + 10, 6, 2.2);
    ctx.restore();

    // Foaming waterline ring lapping against the wooden stake
    ctx.strokeStyle = 'rgba(153, 246, 228, 0.48)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(st.x, waveY + 0.5, 6.5, 1.9, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 2. Swaying Foreground Reeds & Cattails (Lau Sậy) along dike margins and shallows
  const reedClusters = [
    120, 385, 690, 815, 1245, 1345, 1635, 1805, 2682, 2925, 4005, 4278, 6168, 6422, 6778, 6972, 7262, 7632, 8058,
  ];
  for (let c = 0; c < reedClusters.length; c++) {
    const cx = reedClusters[c];
    if (cx < viewL || cx > viewR) continue;
    const inWaterGap = HAC_THUY_ZONES.some((z) => cx >= z.x && cx <= z.x + z.w);
    const baseY = inWaterGap ? ACT2_Z2_WATER_SURFACE_Y + 8 : ACT2_Z2_DRY_GROUND_Y + 2;
    for (let s = 0; s < 5; s++) {
      const rx = cx + (s - 2) * 3.8;
      const rh = 19 + ((c * 7 + s * 5) % 13);
      const sway = Math.sin(time * 2.7 + c * 1.3 + s * 0.65) * (3.2 + s * 0.45) + 2.5;
      ctx.strokeStyle = s % 2 === 0 ? '#16362c' : '#214d3d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, baseY);
      ctx.quadraticCurveTo(rx + sway * 0.45, baseY - rh * 0.55, rx + sway, baseY - rh);
      ctx.stroke();

      if (s === 1 || s === 3) {
        // Dark cattail cylinder (bông lau sậy)
        ctx.strokeStyle = '#3b2b1e';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(rx + sway * 0.84, baseY - rh * 0.82);
        ctx.lineTo(rx + sway * 0.96, baseY - rh * 0.96);
        ctx.stroke();
      } else if (s === 2) {
        // Silvery wind-blown reed plume
        ctx.strokeStyle = 'rgba(182, 224, 218, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(rx + sway, baseY - rh);
        ctx.lineTo(rx + sway + 4.5, baseY - rh - 2.5);
        ctx.stroke();
      }
    }
  }

  // 3. Flickering Paper Lanterns Hung on Curved Bamboo Poles (with water reflections!)
  const lanternPoles = [
    { x: 205, y: ACT2_Z2_DRY_GROUND_Y, tone: 'amber' as const, dir: 1, reflect: false },
    { x: 825, y: ACT2_Z2_WATER_SURFACE_Y + 4, tone: 'jade' as const, dir: 1, reflect: true },
    { x: 1655, y: ACT2_Z2_DRY_GROUND_Y, tone: 'amber' as const, dir: -1, reflect: false },
    { x: 2692, y: ACT2_Z2_DRY_GROUND_Y, tone: 'jade' as const, dir: 1, reflect: false },
    { x: 2912, y: ACT2_Z2_WATER_SURFACE_Y + 4, tone: 'jade' as const, dir: -1, reflect: true },
    { x: 4030, y: ACT2_Z2_SHRINE2_Y, tone: 'amber' as const, dir: 1, reflect: false },
    { x: 4270, y: ACT2_Z2_SHRINE2_Y, tone: 'jade' as const, dir: 1, reflect: true },
    { x: 6188, y: ACT2_Z2_DRY_GROUND_Y, tone: 'amber' as const, dir: -1, reflect: false },
    { x: 7275, y: ACT2_Z2_DRY_GROUND_Y, tone: 'amber' as const, dir: 1, reflect: false },
    { x: 8075, y: ACT2_Z2_DRY_GROUND_Y, tone: 'jade' as const, dir: 1, reflect: false },
  ];

  for (let i = 0; i < lanternPoles.length; i++) {
    const lp = lanternPoles[i];
    if (lp.x < viewL || lp.x > viewR) continue;
    const poleSway = Math.sin(time * 1.9 + i * 1.7) * 1.8;
    const tipX = lp.x + lp.dir * 13 + poleSway;
    const tipY = lp.y - 38;
    const swing = Math.sin(time * 3.1 + i * 2.1) * 2.4;
    const lx = tipX + swing;
    const ly = tipY + 9;
    const flicker = 0.72 + Math.sin(time * 9.5 + i * 4.3) * 0.18 + Math.cos(time * 15 + i) * 0.08;

    // Graceful curved bamboo pole
    ctx.strokeStyle = '#2d4536';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(lp.x, lp.y + 8);
    ctx.quadraticCurveTo(lp.x + lp.dir * 2, lp.y - 34, tipX, tipY);
    ctx.stroke();
    // Hanging string
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(lx, ly - 4);
    ctx.stroke();

    // Soft radial lantern glow
    drawHalo(ctx, atlas, lp.tone === 'amber' ? 'halo_gold' : 'halo_soul', lx, ly, 0.72, 0.56 * flicker);

    // Oiled-paper lantern body (oval + dark top/bottom caps + silk tassel)
    ctx.fillStyle = lp.tone === 'amber' ? '#f59e0b' : '#2dd4bf';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 3.6, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lp.tone === 'amber' ? '#fef3c7' : '#ccfbf1';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 1.8, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(lx - 2.5, ly - 5.4, 5, 1.4);
    ctx.fillRect(lx - 2.2, ly + 4.2, 4.4, 1.2);

    // Shimmering vertical reflection on the floodwater surface when pole overhangs water
    if (lp.reflect) {
      const refColor = lp.tone === 'amber' ? '251, 191, 36' : '94, 234, 212';
      for (let rb = 0; rb < 4; rb++) {
        const ry = ACT2_Z2_WATER_SURFACE_Y + 2 + rb * 3.4;
        const rw = Math.max(2, 9 - rb * 1.8);
        const rx = lx + Math.sin(time * 3.6 + rb * 1.4 + i) * 2.2;
        ctx.fillStyle = `rgba(${refColor}, ${(0.32 - rb * 0.065) * flicker})`;
        ctx.fillRect(Math.round(rx - rw * 0.5), Math.round(ry), Math.round(rw), 1.4);
      }
    }
  }

  // 4. Drifting Low Mist Banks skimming right above the floodwater surface
  for (let m = 0; m < 6; m++) {
    const mx = cameraX + ((((m * 112 - time * (11 + (m % 3) * 3)) % (VIRTUAL_WIDTH + 160)) + (VIRTUAL_WIDTH + 160)) % (VIRTUAL_WIDTH + 160)) - 80;
    const my = ACT2_Z2_WATER_SURFACE_Y - 7 + Math.sin(time * 0.9 + m * 1.5) * 2.5;
    const mGrad = ctx.createRadialGradient(mx, my, 4, mx, my, 52);
    mGrad.addColorStop(0, 'rgba(156, 224, 228, 0.14)');
    mGrad.addColorStop(0.55, 'rgba(94, 178, 186, 0.06)');
    mGrad.addColorStop(1, 'rgba(20, 62, 70, 0)');
    ctx.fillStyle = mGrad;
    ctx.beginPath();
    ctx.ellipse(mx, my, 54, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Crisp Diagonal Wind-Blown Foreground Rain Streaks & Surface Splash Crowns
  ctx.strokeStyle = 'rgba(204, 251, 241, 0.24)';
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  for (let i = 0; i < 44; i++) {
    const spanW = VIRTUAL_WIDTH + 70;
    const rx = cameraX + ((((i * 39 - time * 108) % spanW) + spanW) % spanW) - 25;
    const ry = cameraY + ((i * 57 + time * 355) % (VIRTUAL_HEIGHT + 30)) - 15;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5.5, ry + 17);
  }
  ctx.stroke();

  // Tiny animated rain splash crowns hitting the floodwater & stone walkways
  ctx.strokeStyle = 'rgba(214, 255, 252, 0.36)';
  ctx.lineWidth = 0.75;
  for (let s = 0; s < 14; s++) {
    const phase = (time * 2.8 + s * 0.37) % 1;
    if (phase > 0.45) continue;
    const sx = cameraX + ((s * 67 + Math.floor(time * 2.8 + s * 0.37) * 53) % VIRTUAL_WIDTH);
    const sy = ACT2_Z2_WATER_SURFACE_Y - 1 + ((s % 3) * 2);
    const r = 1 + (phase / 0.45) * 4.5;
    ctx.beginPath();
    ctx.ellipse(sx, sy, r, r * 0.28, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawAct2Zone2Architecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  _cameraY: number,
  time: number,
  state: RenderContextState,
) {
  const viewL = cameraX - 180;
  const viewR = cameraX + VIRTUAL_WIDTH + 180;
  const dryY = ACT2_Z2_DRY_GROUND_Y;
  const bedY = ACT2_Z2_RIVERBED_Y;

  // --- STAGE 1: ĐÊ VỠ & CỔNG LÀNG NGẬP LŨ (X: 0 - 1800) ---
  if (viewL < 1900 && viewR > -40) {
    // Western sculpted Vietnamese stone archway returning to Đền Tản Viên (X: 38 on raised dry dike)
    ctx.save();
    ctx.fillStyle = '#25393e';
    ctx.beginPath();
    ctx.moveTo(16, dryY);
    ctx.lineTo(20, dryY - 76);
    ctx.lineTo(68, dryY - 76);
    ctx.lineTo(72, dryY);
    ctx.lineTo(56, dryY);
    ctx.lineTo(56, dryY - 46);
    ctx.arc(44, dryY - 46, 12, 0, Math.PI, true);
    ctx.lineTo(32, dryY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4e757d';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    drawVietnameseTempleRoof(ctx, 44, dryY - 76, 82, 16);
    drawHalo(ctx, atlas, 'halo_jade', 44, dryY - 38, 0.9, 0.44);
    ctx.restore();

    // Stage 1 Checkpoint Shrine: Lư Hương Đầu Đê (X: 250 on raised dry dike)
    drawShrineAt(
      ctx,
      atlas,
      ACT2_Z2_SHRINE1_X,
      dryY,
      Boolean(state.shrineDauDeLit),
      state.shrineDauDeWaveTimer ?? 0,
      time,
    );

    // Collapsed Vietnamese Village Gate (Cổng Làng Ngập Lũ) around X: 982 — sculpted stone arch standing in sunken channel!
    if (viewR > 880 && viewL < 1140) {
      ctx.save();
      ctx.fillStyle = '#213338';
      ctx.beginPath();
      ctx.moveTo(924, bedY + 4);
      ctx.lineTo(930, bedY - 98);
      ctx.lineTo(1036, bedY - 92);
      ctx.lineTo(1042, bedY + 4);
      ctx.lineTo(1014, bedY + 4);
      ctx.lineTo(1014, bedY - 56);
      ctx.arc(982, bedY - 56, 32, 0, Math.PI, true);
      ctx.lineTo(950, bedY + 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3f5f66';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      // Hanging moss vines from weathered lintel
      ctx.strokeStyle = '#245243';
      ctx.lineWidth = 1.4;
      for (let v = 0; v < 5; v++) {
        const vx = 944 + v * 19;
        const vLen = 12 + (v % 3) * 7;
        ctx.beginPath();
        ctx.moveTo(vx, bedY - 88);
        ctx.quadraticCurveTo(vx + Math.sin(time * 1.8 + v) * 2.5, bedY - 88 + vLen * 0.5, vx, bedY - 88 + vLen);
        ctx.stroke();
      }
      drawVietnameseTempleRoof(ctx, 982, bedY - 98, 148, 24);
      // Weathered stone calligraphy plaque
      px(ctx, 962, bedY - 94, 40, 10, '#122024');
      px(ctx, 966, bedY - 91, 32, 3, '#679ca3');
      ctx.restore();
    }

    // Crumbled arched stone bridge piers flanking hidden chest at X: 1480
    if (viewR > 1300 && viewL < 1660) {
      ctx.save();
      ctx.fillStyle = '#213439';
      ctx.beginPath();
      ctx.moveTo(1388, GROUND_Y + 6);
      ctx.lineTo(1394, 174);
      ctx.lineTo(1568, 174);
      ctx.lineTo(1574, GROUND_Y + 6);
      ctx.lineTo(1550, GROUND_Y + 6);
      ctx.lineTo(1550, 206);
      ctx.quadraticCurveTo(1480, 168, 1412, 206);
      ctx.lineTo(1412, GROUND_Y + 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3d5c63';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }
  }

  // --- STAGE 2: XÓM CHÀI NỔI & BẾN ĐÒ SƯƠNG MÙ (X: 1800 - 4000) ---
  if (viewL < 4100 && viewR > 1750) {
    // Tapered timber stilt pilings with diagonal cross-braces plunging into the deep Hắc Thủy
    const stiltXs = [1890, 1980, 2110, 2230, 2380, 2490, 2970, 3090, 3220, 3330, 3490, 3600, 3760, 3860];
    ctx.save();
    for (let i = 0; i < stiltXs.length; i++) {
      const sx = stiltXs[i];
      if (sx < viewL || sx > viewR) continue;
      // Slightly leaning timber piling
      ctx.fillStyle = '#2b1e14';
      ctx.beginPath();
      ctx.moveTo(sx, 164);
      ctx.lineTo(sx + 5, 164);
      ctx.lineTo(sx + 6.5, GROUND_Y + 8);
      ctx.lineTo(sx - 1.5, GROUND_Y + 8);
      ctx.closePath();
      ctx.fill();
      // Wet highlight edge & dark moss waterline band
      ctx.fillStyle = '#4f3a28';
      ctx.fillRect(sx + 1, 164, 1.5, GROUND_Y - 178);
      ctx.fillStyle = '#18362e';
      ctx.fillRect(sx - 1, GROUND_Y - 22, 7, 7);
    }
    ctx.restore();

    // Overturned wooden sampan fishing boat hulls bobbing above Hắc Thủy (X: 2255 & X: 3040 & X: 3925)
    const boatSpots = [
      { x: 2255, y: 192, w: 130 },
      { x: 3040, y: 188, w: 120 },
      { x: 3925, y: 192, w: 115 },
    ];
    for (const b of boatSpots) {
      if (b.x + b.w < viewL || b.x - b.w > viewR) continue;
      ctx.save();
      ctx.fillStyle = '#3b2819';
      ctx.beginPath();
      ctx.moveTo(b.x - b.w * 0.5, b.y + 12);
      ctx.quadraticCurveTo(b.x, b.y - 6, b.x + b.w * 0.5, b.y + 12);
      ctx.lineTo(b.x + b.w * 0.44, b.y + 17);
      ctx.lineTo(b.x - b.w * 0.44, b.y + 17);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#6e4e35';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();
    }

    // SEALED SUB-AREA ANCHOR: Bến Đò Sương Mù Phong Ấn (X: 2800 on dry dike, boat moored in deep water beside dock)
    if (ACT2_Z2_SEALED_DOCK_X + 160 > viewL && ACT2_Z2_SEALED_DOCK_X - 140 < viewR) {
      const dx = ACT2_Z2_SEALED_DOCK_X;
      // Weathered wooden jetty extending from dry dike (2800) out to water's edge (2870+)
      px(ctx, dx - 36, dryY - 6, 108, 6, '#3d2d1e');
      px(ctx, dx - 28, dryY, 6, 12, '#261b12');
      px(ctx, dx + 62, dryY, 6, bedY - dryY + 12, '#261b12');

      // Ghostly moored Vietnamese sampan boat bobbing in deep water beside dock at ACT2_Z2_WATER_SURFACE_Y
      const bob = Math.sin(time * 2.1) * 1.6;
      const boatY = ACT2_Z2_WATER_SURFACE_Y + bob;
      ctx.save();
      ctx.fillStyle = 'rgba(17, 52, 60, 0.9)';
      ctx.beginPath();
      ctx.moveTo(dx + 74, boatY - 8);
      ctx.quadraticCurveTo(dx + 104, boatY - 2, dx + 136, boatY - 10);
      ctx.lineTo(dx + 124, boatY + 4);
      ctx.lineTo(dx + 84, boatY + 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      // Hanging spectral teal lantern on curved boat prow
      drawHalo(ctx, atlas, 'halo_soul', dx + 132, boatY - 19, 0.78, 0.72 + Math.sin(time * 4) * 0.2);
      px(ctx, dx + 131, boatY - 22, 3, 5, '#99f6e4');
      ctx.restore();

      // Sculpted Arched Ancient Rune Stele (Bia Đá Phong Ấn) resting on dry landing
      ctx.save();
      ctx.fillStyle = '#1e3238';
      ctx.beginPath();
      ctx.moveTo(dx - 13, dryY);
      ctx.lineTo(dx - 13, dryY - 40);
      ctx.quadraticCurveTo(dx - 1, dryY - 54, dx + 11, dryY - 40);
      ctx.lineTo(dx + 11, dryY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#48727c';
      ctx.lineWidth = 1;
      ctx.stroke();
      const sealPulse = 0.6 + Math.sin(time * 3.5) * 0.35;
      const unsealed = Boolean(state.thachCamDongUnsealed);
      drawHalo(ctx, atlas, unsealed ? 'halo_gold' : 'halo_soul', dx - 1, dryY - 24, unsealed ? 1.25 : 0.95, sealPulse);
      px(ctx, dx - 6, dryY - 34, 10, 2, unsealed ? '#fde047' : '#5eead4');
      px(ctx, dx - 4, dryY - 28, 6, 2, unsealed ? '#fef08a' : '#99f6e4');
      px(ctx, dx - 7, dryY - 22, 12, 2, unsealed ? '#fde047' : '#5eead4');
      px(ctx, dx - 3, dryY - 16, 4, 6, unsealed ? '#fffbeb' : '#ccfbf1');

      // Once unsealed via Tàn Tro Thủy Tinh: parted dark waters & glowing sunken stone stairway into Thạch Cầm Cổ Động!
      if (unsealed) {
        const stairX = dx + 18;
        // Luminous jade-cyan parted water veil & vertical resonance beam
        const beamGrad = ctx.createLinearGradient(stairX, dryY - 72, stairX, bedY + 10);
        beamGrad.addColorStop(0, 'rgba(94, 234, 212, 0)');
        beamGrad.addColorStop(0.45, `rgba(45, 212, 191, ${(0.28 + sealPulse * 0.16).toFixed(2)})`);
        beamGrad.addColorStop(1, 'rgba(14, 116, 144, 0.72)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(stairX - 6, dryY - 64, 52, bedY - dryY + 72);

        // Carved descending ancient stone staircase cutting down beneath the parted water!
        for (let s = 0; s < 6; s++) {
          const sx = stairX + s * 6;
          const sy = dryY + s * 6;
          px(ctx, sx, sy, 18, 6, '#1a3540');
          px(ctx, sx, sy, 18, 1.5, '#5eead4');
        }
        // Foaming parted water walls on left & right edges of the sunken stairwell
        const foam = Math.sin(time * 9) * 2;
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(stairX - 4, dryY + 4);
        ctx.quadraticCurveTo(stairX - 9, dryY + 22 + foam, stairX - 2, bedY + 4);
        ctx.moveTo(stairX + 46, dryY + 4);
        ctx.quadraticCurveTo(stairX + 51, dryY + 22 - foam, stairX + 44, bedY + 4);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Flooded Open-Frame Timber Watchtower & WANDERING MERCHANT: Lão Lái Đò Mù (X: 3550, Y: 128)
    if (ACT2_Z2_FERRYMAN_X + 140 > viewL && ACT2_Z2_FERRYMAN_X - 140 < viewR) {
      const fx = ACT2_Z2_FERRYMAN_X;
      const fy = ACT2_Z2_FERRYMAN_Y;
      ctx.save();
      // Open cross-braced stilt watchtower frame (no ugly solid box!)
      ctx.strokeStyle = '#38271a';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(fx - 56, fy + 10);
      ctx.lineTo(fx - 64, GROUND_Y + 8);
      ctx.moveTo(fx + 56, fy + 10);
      ctx.lineTo(fx + 64, GROUND_Y + 8);
      ctx.moveTo(fx - 18, fy + 10);
      ctx.lineTo(fx - 20, GROUND_Y + 8);
      ctx.moveTo(fx + 18, fy + 10);
      ctx.lineTo(fx + 20, GROUND_Y + 8);
      ctx.stroke();

      // Diagonal timber X-braces & horizontal cross-beams
      ctx.strokeStyle = '#2a1d13';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fx - 58, fy + 18);
      ctx.lineTo(fx + 58, fy + 58);
      ctx.moveTo(fx + 58, fy + 18);
      ctx.lineTo(fx - 58, fy + 58);
      ctx.moveTo(fx - 60, fy + 58);
      ctx.lineTo(fx + 60, fy + 58);
      ctx.stroke();

      // Curved timber awning sheltering the blind merchant
      ctx.strokeStyle = '#4a3522';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx - 44, fy);
      ctx.lineTo(fx - 44, fy - 42);
      ctx.moveTo(fx + 38, fy);
      ctx.lineTo(fx + 38, fy - 42);
      ctx.stroke();
      drawVietnameseTempleRoof(ctx, fx - 3, fy - 42, 108, 19);
      ctx.restore();

      // Detailed 2D Procedural Skeletal Rig for Lão Lái Đò Mù
      renderFerrymanNpcRig(ctx, fx + 8, fy, time);
      if (!state.ferrymanMet) {
        const my = fy - 46 + Math.round(Math.sin(time * 2.5));
        ctx.font = 'bold 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#090608';
        ctx.fillText('!', fx + 9, my + 1);
        ctx.fillStyle = '#5eead4';
        ctx.fillText('!', fx + 8, my);
      }
    }
  }

  // --- STAGE 3: QUẦN THỂ ĐÌNH CỔ & THÁP CHUÔNG CHÌM (X: 4000 - 6200) ---
  if (viewL < 6300 && viewR > 3950) {
    // Raised wooden shrine deck supports & Checkpoint Shrine 2: Lư Hương Đình Ngập Nước (X: 4150, Y: 188)
    px(ctx, 4050, ACT2_Z2_SHRINE2_Y + 10, 8, GROUND_Y - ACT2_Z2_SHRINE2_Y + 6, '#362619');
    px(ctx, 4262, ACT2_Z2_SHRINE2_Y + 10, 8, GROUND_Y - ACT2_Z2_SHRINE2_Y + 6, '#362619');
    drawShrineAt(
      ctx,
      atlas,
      ACT2_Z2_SHRINE2_X,
      ACT2_Z2_SHRINE2_Y,
      Boolean(state.shrineDinhNgapNuocLit),
      state.shrineDinhNgapNuocWaveTimer ?? 0,
      time,
    );

    // 3 Multi-Tiered Curved-Roof Vietnamese Communal Houses (Quần Thể Đình Cổ — sculpted open-bay timber!)
    const dinhBuildings = [
      { cx: 4480, roofY: 156, ridgeY: 114, w: 230 },
      { cx: 4815, roofY: 152, ridgeY: 110, w: 238 },
      { cx: 5515, roofY: 154, ridgeY: 112, w: 260 },
    ];
    for (const d of dinhBuildings) {
      if (d.cx + d.w < viewL || d.cx - d.w > viewR) continue;
      ctx.save();
      // Open-bay recessed dark interior sanctuary shadow with arched doorway
      ctx.fillStyle = 'rgba(13, 28, 32, 0.72)';
      ctx.beginPath();
      ctx.moveTo(d.cx - d.w * 0.34, GROUND_Y + 6);
      ctx.lineTo(d.cx - d.w * 0.34, d.roofY + 8);
      ctx.lineTo(d.cx + d.w * 0.34, d.roofY + 8);
      ctx.lineTo(d.cx + d.w * 0.34, GROUND_Y + 6);
      ctx.closePath();
      ctx.fill();

      // 4 crimson-lacquered wooden temple columns with carved roof brackets descending into Hắc Thủy
      const colFrac = [-0.37, -0.14, 0.14, 0.37];
      for (const f of colFrac) {
        const colX = d.cx + d.w * f;
        ctx.fillStyle = '#471e1d';
        ctx.fillRect(Math.round(colX - 4), d.roofY + 4, 8, GROUND_Y - d.roofY + 6);
        ctx.fillStyle = '#73302b';
        ctx.fillRect(Math.round(colX - 2.5), d.roofY + 4, 2.5, GROUND_Y - d.roofY + 2);
        // Carved corbel bracket (kẻ chuyền)
        ctx.fillStyle = '#5c2a24';
        ctx.beginPath();
        ctx.moveTo(colX - 9, d.roofY + 6);
        ctx.lineTo(colX + 9, d.roofY + 6);
        ctx.lineTo(colX + 5, d.roofY + 13);
        ctx.lineTo(colX - 5, d.roofY + 13);
        ctx.closePath();
        ctx.fill();
      }

      // Carved wooden lattice balustrade & lower curved eaves
      ctx.strokeStyle = '#523426';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(d.cx - d.w * 0.34, d.roofY + 22);
      ctx.lineTo(d.cx + d.w * 0.34, d.roofY + 22);
      ctx.stroke();

      // Lower curved mái đình roof + upper curved ridge roof
      drawVietnameseTempleRoof(ctx, d.cx, d.roofY + 2, d.w + 26, 22);
      drawVietnameseTempleRoof(ctx, d.cx, d.ridgeY + 2, d.w * 0.68, 20);
      ctx.restore();
    }

    // SUNKEN BELL TOWER (THÁP CHUÔNG ĐÌNH CỔ) AT X: 5060 - 5240 — Sculpted Arched Stone & Timber Belfry
    if (5340 > viewL && 4950 < viewR) {
      const tx = 5148;
      ctx.save();
      // Tapered arched lower stone tower piers (no plain rectangular block!)
      ctx.fillStyle = '#1b2e33';
      ctx.beginPath();
      ctx.moveTo(tx - 78, GROUND_Y + 8);
      ctx.lineTo(tx - 70, 74);
      ctx.lineTo(tx + 70, 74);
      ctx.lineTo(tx + 78, GROUND_Y + 8);
      ctx.lineTo(tx + 54, GROUND_Y + 8);
      ctx.lineTo(tx + 54, 134);
      ctx.arc(tx, 134, 54, 0, Math.PI, true);
      ctx.lineTo(tx - 54, GROUND_Y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3d5e66';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Upper crimson-timber belfry columns above summit chest (Y: 74)
      px(ctx, tx - 62, 18, 7, 56, '#4d2320');
      px(ctx, tx + 55, 18, 7, 56, '#4d2320');
      drawVietnameseTempleRoof(ctx, tx, 20, 184, 28);

      // Sculpted ancient bronze temple bell (Đại Hồng Chung) swaying softly
      const bellSway = Math.sin(time * 1.4) * 2.2;
      ctx.save();
      ctx.translate(tx + bellSway, 26);
      ctx.fillStyle = '#6b5632';
      ctx.beginPath();
      ctx.moveTo(-10, 4);
      ctx.quadraticCurveTo(-13, 18, -19, 30);
      ctx.lineTo(19, 30);
      ctx.quadraticCurveTo(13, 18, 10, 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#a38750';
      ctx.beginPath();
      ctx.moveTo(-6, 7);
      ctx.quadraticCurveTo(-8, 18, -11, 27);
      ctx.lineTo(-3, 27);
      ctx.quadraticCurveTo(-2, 18, -2, 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#d4b878';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-18, 28);
      ctx.lineTo(18, 28);
      ctx.stroke();
      ctx.restore();
      ctx.restore();

      // Strikeable Bronze Chain Shortcut Mechanism at ACT2_Z2_BELL_CHAIN_X, ACT2_Z2_BELL_CHAIN_Y
      const cx = ACT2_Z2_BELL_CHAIN_X;
      const cy = ACT2_Z2_BELL_CHAIN_Y;
      if (!state.tramThuyDrawbridgeDropped) {
        // Raised drawbridge slabs suspended vertically on left wall of tower!
        px(ctx, 5042, 92, 12, 96, '#5c3f26');
        px(ctx, 5044, 96, 8, 88, '#8a623f');
        // Taut bronze chain & glowing strike-pin target!
        ctx.save();
        ctx.strokeStyle = '#d9a441';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(5048, 118);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.restore();
        const glow = 0.65 + Math.sin(time * 6) * 0.35;
        drawHalo(ctx, atlas, 'halo_gold', cx, cy, 0.85, glow);
        px(ctx, cx - 5, cy - 6, 10, 12, '#78511a');
        px(ctx, cx - 3, cy - 4, 6, 8, '#facc15');
        ctx.font = 'bold 6px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        ctx.fillText('[J] CHÉM XÍCH', cx, cy - 11);
      } else {
        // Broken dangling chain & lowered shortcut bridge supports
        px(ctx, cx - 4, cy - 4, 8, 8, '#3f3629');
        const db = ACT2_Z2_DRAWBRIDGE_PLATFORM;
        ctx.save();
        ctx.strokeStyle = '#7a633b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(db.x + 20, db.y);
        ctx.lineTo(5045, 118);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  // --- STAGE 4: ĐẬP TRÀN CỔ & CỬA CỐNG BẠCH ĐẰNG (X: 6200 - 8400) ---
  if (viewR > 6150) {
    // Sculpted Ancient Stone Dam Arches & Foaming Spillway Cascades
    ctx.save();
    for (let ax = 6260; ax <= 8120; ax += 180) {
      if (ax + 150 < viewL || ax - 60 > viewR) continue;
      // Angled stone dam buttress pier
      ctx.fillStyle = '#203338';
      ctx.beginPath();
      ctx.moveTo(ax - 4, GROUND_Y + 8);
      ctx.lineTo(ax + 2, 124);
      ctx.lineTo(ax + 26, 124);
      ctx.lineTo(ax + 32, GROUND_Y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#3f6069';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Curved stone spillway arch spanning to next pier
      ctx.fillStyle = '#1b2d33';
      ctx.beginPath();
      ctx.moveTo(ax + 26, 126);
      ctx.lineTo(ax + 182, 126);
      ctx.lineTo(ax + 182, 166);
      ctx.quadraticCurveTo(ax + 104, 134, ax + 26, 166);
      ctx.closePath();
      ctx.fill();

      // Roaring translucent emerald-foam spillway waterfall plunging into Hắc Thủy
      const foamOff = (time * 95) % 16;
      const fallBottom = ACT2_Z2_WATER_SURFACE_Y;
      const fallGrad = ctx.createLinearGradient(0, 146, 0, fallBottom);
      fallGrad.addColorStop(0, 'rgba(94, 234, 212, 0.24)');
      fallGrad.addColorStop(0.6, 'rgba(20, 184, 166, 0.14)');
      fallGrad.addColorStop(1, 'rgba(153, 246, 228, 0.34)');
      ctx.fillStyle = fallGrad;
      ctx.fillRect(ax + 34, 148, 138, fallBottom - 148);

      ctx.fillStyle = 'rgba(204, 251, 241, 0.28)';
      for (let fy = 150 + foamOff; fy < fallBottom - 4; fy += 16) {
        ctx.fillRect(ax + 40, fy, 126, 1.8);
      }
      // Churning mist spray cloud where waterfall meets the waterline
      ctx.fillStyle = 'rgba(186, 248, 244, 0.22)';
      ctx.beginPath();
      ctx.ellipse(ax + 103, fallBottom - 2, 66, 5 + Math.sin(time * 7 + ax) * 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // HYDRAULIC WINCH: Trục Tời Thủy Lực (X: 7400 on raised dry dam platform)
    if (ACT2_Z2_WINCH_X + 80 > viewL && ACT2_Z2_WINCH_X - 80 < viewR) {
      const wx = ACT2_Z2_WINCH_X;
      const wy = dryY;
      ctx.save();
      ctx.fillStyle = '#24373c';
      ctx.beginPath();
      ctx.moveTo(wx - 24, wy);
      ctx.lineTo(wx - 18, wy - 38);
      ctx.lineTo(wx + 18, wy - 38);
      ctx.lineTo(wx + 24, wy);
      ctx.closePath();
      ctx.fill();
      // Rotating bronze toothed gear wheel
      const gearAngle = state.tramThuySluiceOpen ? time * 4.5 : 0.4;
      ctx.translate(wx, wy - 20);
      ctx.rotate(gearAngle);
      ctx.strokeStyle = state.tramThuySluiceOpen ? '#5eead4' : '#d9a441';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();
      for (let s = 0; s < 4; s++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = state.tramThuySluiceOpen ? '#99f6e4' : '#f5c563';
        ctx.fillRect(-15, -1.5, 30, 3);
      }
      ctx.restore();
      if (!state.tramThuySluiceOpen) {
        drawHalo(ctx, atlas, 'halo_gold', wx, wy - 20, 0.9, 0.72 + Math.sin(time * 5) * 0.25);
      } else {
        drawHalo(ctx, atlas, 'halo_soul', wx, wy - 20, 0.9, 0.78);
      }
    }

    // HEAVY IRON SLUICE GATE AT ACT2_Z2_SLUICE_GATE_X (8250 on raised dry causeway)
    if (ACT2_Z2_SLUICE_GATE_X + 90 > viewL && ACT2_Z2_SLUICE_GATE_X - 90 < viewR) {
      const gx = ACT2_Z2_SLUICE_GATE_X;
      const lift = Math.round((state.tramThuySluiceProgress ?? 0) * 92);
      // Heavy arched stone sluice frame
      ctx.save();
      ctx.fillStyle = '#263b40';
      ctx.beginPath();
      ctx.moveTo(gx - 20, dryY);
      ctx.lineTo(gx - 18, dryY - 130);
      ctx.lineTo(gx + 30, dryY - 130);
      ctx.lineTo(gx + 32, dryY);
      ctx.lineTo(gx + 16, dryY);
      ctx.lineTo(gx + 16, dryY - 110);
      ctx.lineTo(gx - 4, dryY - 110);
      ctx.lineTo(gx - 4, dryY);
      ctx.closePath();
      ctx.fill();
      drawVietnameseTempleRoof(ctx, gx + 6, dryY - 130, 74, 15);
      ctx.restore();
      // Sliding iron portcullis bars rising smoothly when winch is pulled
      const barTop = dryY - 110 - lift;
      const barH = Math.max(12, 110 - lift);
      px(ctx, gx - 4, barTop, 20, barH, '#1b2429');
      for (let bx = gx - 2; bx <= gx + 12; bx += 5) {
        px(ctx, bx, barTop, 2, barH, '#64748b');
      }
      for (let by = barTop + 12; by < barTop + barH; by += 18) {
        px(ctx, gx - 4, by, 20, 3, '#475569');
      }
    }

    // ZONE 3 EXIT PORTAL: Cửa Cống Bạch Đằng (X: 8350) — Sculpted River Portal Arch
    if (ACT2_Z2_EXIT_PORTAL_X + 90 > viewL) {
      const px0 = ACT2_Z2_EXIT_PORTAL_X;
      ctx.save();
      ctx.fillStyle = '#1f3338';
      ctx.beginPath();
      ctx.moveTo(px0 - 30, dryY);
      ctx.lineTo(px0 - 28, dryY - 102);
      ctx.lineTo(px0 + 28, dryY - 102);
      ctx.lineTo(px0 + 30, dryY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#07151a';
      ctx.beginPath();
      ctx.moveTo(px0 - 18, dryY);
      ctx.lineTo(px0 - 18, dryY - 68);
      ctx.arc(px0, dryY - 68, 18, Math.PI, 0, false);
      ctx.lineTo(px0 + 18, dryY);
      ctx.closePath();
      ctx.fill();
      drawVietnameseTempleRoof(ctx, px0, dryY - 102, 86, 18);
      if (state.tramThuySluiceOpen) {
        const pulse = 0.65 + Math.sin(time * 4.5) * 0.3;
        drawHalo(ctx, atlas, 'halo_jade', px0, dryY - 46, 1.35, pulse);
        const portalGrad = ctx.createLinearGradient(px0, dryY - 86, px0, dryY);
        portalGrad.addColorStop(0, 'rgba(45, 212, 191, 0.15)');
        portalGrad.addColorStop(0.5, 'rgba(20, 184, 166, 0.58)');
        portalGrad.addColorStop(1, 'rgba(6, 78, 59, 0.85)');
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.moveTo(px0 - 17, dryY);
        ctx.lineTo(px0 - 17, dryY - 68);
        ctx.arc(px0, dryY - 68, 17, Math.PI, 0, false);
        ctx.lineTo(px0 + 17, dryY);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

// =========================================================================
// ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA (X: 0 - 8400)
// Multi-Layered 16th-Century Vietnamese Pixel Art Scenery & Continuous Hắc Thủy
// =========================================================================

function drawAct2Zone3SkyAndParallax(
  ctx: CanvasRenderingContext2D,
  _atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  const flashCycle = (time * 0.145) % 1;
  const flashA = flashCycle > 0.87 && flashCycle < 0.9 ? Math.sin(((flashCycle - 0.87) / 0.03) * Math.PI) : 0;
  const flashB = flashCycle > 0.915 && flashCycle < 0.955 ? Math.sin(((flashCycle - 0.915) / 0.04) * Math.PI) * 0.7 : 0;
  const lightning = Math.max(flashA, flashB);

  // LAYER 1: Stormy jade-violet twilight gradient + veiled pale-jade haloed full moon
  const skyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  skyGrad.addColorStop(0, '#0a0b1a');
  skyGrad.addColorStop(0.28, '#13162b');
  skyGrad.addColorStop(0.56, '#102833');
  skyGrad.addColorStop(0.8, '#0c272c');
  skyGrad.addColorStop(1, '#061518');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

  if (lightning > 0.03) {
    ctx.fillStyle = `rgba(186, 246, 255, ${(lightning * 0.16).toFixed(3)})`;
    ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT * 0.7);
  }

  // Pale-Jade Haloed Full Moon veiled by drifting storm clouds
  const moonX = 328 - ((cameraX * 0.01) % 90);
  const moonY = 48 - Math.max(-36, Math.min(24, cameraY * 0.12));
  ctx.save();
  const moonHalo = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 88);
  moonHalo.addColorStop(0, 'rgba(209, 250, 240, 0.65)');
  moonHalo.addColorStop(0.3, 'rgba(74, 212, 198, 0.24)');
  moonHalo.addColorStop(0.65, 'rgba(32, 92, 118, 0.1)');
  moonHalo.addColorStop(1, 'rgba(10, 18, 32, 0)');
  ctx.fillStyle = moonHalo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 88, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(220, 252, 244, 0.9)';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(116, 178, 176, 0.25)';
  ctx.beginPath();
  ctx.arc(moonX - 5, moonY - 3, 5, 0, Math.PI * 2);
  ctx.arc(moonX + 6, moonY + 4, 4, 0, Math.PI * 2);
  ctx.fill();

  // Subtle distant forked storm lightning flash behind clouds
  if (lightning > 0.35) {
    const bx = 92 + (Math.floor(time * 0.145) * 113) % 290;
    ctx.strokeStyle = `rgba(210, 250, 255, ${(lightning * 0.6).toFixed(2)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(bx, 12);
    ctx.lineTo(bx - 7, 42);
    ctx.lineTo(bx + 5, 68);
    ctx.lineTo(bx - 9, 102);
    ctx.stroke();
  }

  // Drifting organic violet-jade storm clouds veiling moon
  for (let i = 0; i < 6; i++) {
    const span = VIRTUAL_WIDTH + 190;
    const cx = ((((i * 114 - cameraX * 0.028 - time * (3.0 + (i % 3))) % span) + span) % span) - 95;
    const cy = 24 + (i % 3) * 20;
    drawOrganicCloudCluster(
      ctx,
      cx,
      cy,
      1.1 + (i % 2) * 0.3,
      0.85,
      'rgba(17, 26, 40, 0.66)',
      `rgba(148, 224, 226, ${(0.16 + lightning * 0.28).toFixed(2)})`,
    );
  }
  ctx.restore();

  // LAYER 2: Rugged Northern Vietnamese Limestone Karsts (Núi Đá Vôi Vùng Cửa Biển) rising from silver-teal river mist
  ctx.save();
  const karstShift = -(cameraX * 0.09) % 420;
  const horizonY = 178 - Math.max(-28, Math.min(28, cameraY * 0.18));
  for (let rep = -1; rep <= 2; rep++) {
    const bx = karstShift + rep * 420;
    const peaks = [
      { ox: 30, w: 92, h: 74 },
      { ox: 112, w: 68, h: 98 },
      { ox: 175, w: 86, h: 66 },
      { ox: 256, w: 74, h: 108 },
      { ox: 334, w: 96, h: 80 },
    ];
    for (const pk of peaks) {
      const px0 = bx + pk.ox;
      ctx.fillStyle = '#0d222c';
      ctx.beginPath();
      ctx.moveTo(px0 - pk.w * 0.55, horizonY + 14);
      ctx.lineTo(px0 - pk.w * 0.36, horizonY - pk.h * 0.62);
      ctx.quadraticCurveTo(px0 - pk.w * 0.18, horizonY - pk.h * 0.96, px0, horizonY - pk.h);
      ctx.quadraticCurveTo(px0 + pk.w * 0.24, horizonY - pk.h * 0.88, px0 + pk.w * 0.38, horizonY - pk.h * 0.52);
      ctx.lineTo(px0 + pk.w * 0.55, horizonY + 14);
      ctx.closePath();
      ctx.fill();
      // Pale moonlight rim along eastern karst crest
      ctx.strokeStyle = 'rgba(153, 246, 228, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px0 - pk.w * 0.18, horizonY - pk.h * 0.92);
      ctx.quadraticCurveTo(px0, horizonY - pk.h, px0 + pk.w * 0.3, horizonY - pk.h * 0.65);
      ctx.stroke();
    }
  }
  // Silver-teal luminous river mist band at karst base reflecting pale moonlight
  const mistGrad = ctx.createLinearGradient(0, horizonY - 24, 0, horizonY + 26);
  mistGrad.addColorStop(0, 'rgba(94, 212, 206, 0)');
  mistGrad.addColorStop(0.5, 'rgba(128, 224, 224, 0.22)');
  mistGrad.addColorStop(1, 'rgba(8, 36, 42, 0.08)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(-8, horizonY - 24, VIRTUAL_WIDTH + 16, 50);
  ctx.restore();

  // LAYER 3: Dense Interlocking Gnarled Mangroves (Rừng Đước), Tilted Broken Masts with Tattered Crimson/Black War Banners & Sunken River Fortress Silhouettes
  ctx.save();
  const midShift = -(cameraX * 0.28) % 360;
  const midWaterY = 204 - Math.max(-44, Math.min(44, cameraY * 0.42));
  for (let rep = -1; rep <= 2; rep++) {
    const ox = midShift + rep * 360;

    // Distant misty sunken river fortress watch-wall silhouette
    ctx.fillStyle = '#0a1f25';
    ctx.beginPath();
    ctx.moveTo(ox + 150, midWaterY + 12);
    ctx.lineTo(ox + 155, midWaterY - 42);
    ctx.lineTo(ox + 178, midWaterY - 42);
    ctx.lineTo(ox + 182, midWaterY - 56);
    ctx.lineTo(ox + 210, midWaterY - 56);
    ctx.lineTo(ox + 214, midWaterY - 40);
    ctx.lineTo(ox + 240, midWaterY - 40);
    ctx.lineTo(ox + 246, midWaterY + 12);
    ctx.closePath();
    ctx.fill();
    drawCurvedDinhSilhouette(ctx, ox + 196, midWaterY - 34, 0.56, '#0b2228', '#091b20', 'rgba(94, 234, 212, 0.18)');

    // Interlocking gnarled mangrove trees with arching stilt roots dipping into the swamp
    const mangroveSpots = [ox + 42, ox + 118, ox + 286, ox + 340];
    for (let m = 0; m < mangroveSpots.length; m++) {
      const mx = mangroveSpots[m];
      const sc = 0.72 + (m % 2) * 0.22;
      drawGnarledBanyanSilhouette(ctx, mx, midWaterY - 8, sc, time, m * 17 + rep, '#081b1e', '#0c2627', 'rgba(94, 234, 212, 0.14)');
      // Arching mangrove stilt roots plunging into water
      ctx.strokeStyle = '#081b1e';
      ctx.lineWidth = 2.1;
      for (let r = -2; r <= 2; r++) {
        ctx.beginPath();
        ctx.moveTo(mx + r * 3, midWaterY - 18 * sc);
        ctx.quadraticCurveTo(mx + r * 11, midWaterY - 6 * sc, mx + r * 14, midWaterY + 10);
        ctx.stroke();
      }
    }

    // Tilted broken 16th-century warship mast with tattered crimson/black war banner fluttering
    const mastX = ox + 244;
    const bannerWhip = Math.sin(time * 4.8 + rep) * 5;
    ctx.strokeStyle = '#15272b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mastX - 10, midWaterY + 10);
    ctx.lineTo(mastX + 12, midWaterY - 76);
    ctx.moveTo(mastX - 8, midWaterY - 52);
    ctx.lineTo(mastX + 26, midWaterY - 44);
    ctx.stroke();
    // Tattered crimson/black Đại Việt war banner
    ctx.fillStyle = '#4c1118';
    ctx.beginPath();
    ctx.moveTo(mastX + 10, midWaterY - 70);
    ctx.quadraticCurveTo(mastX + 26, midWaterY - 64 + bannerWhip * 0.4, mastX + 38, midWaterY - 68 + bannerWhip);
    ctx.lineTo(mastX + 31, midWaterY - 58 + bannerWhip * 0.8);
    ctx.lineTo(mastX + 36, midWaterY - 50 + bannerWhip);
    ctx.lineTo(mastX + 6, midWaterY - 56);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawAct2Zone3BackWater(
  ctx: CanvasRenderingContext2D,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  // Single continuous deep Hắc Thủy water volume spanning from waterSurfaceY (206) down to bottom of screen!
  const waterY = ACT2_Z3_WATER_SURFACE_Y;
  const viewL = Math.floor(cameraX) - 24;
  const viewW = VIRTUAL_WIDTH + 48;
  const bottomY = Math.max(ACT2_Z3_SWAMP_FLOOR_Y + 95, cameraY + VIRTUAL_HEIGHT + 36);

  ctx.save();
  const deepGrad = ctx.createLinearGradient(0, waterY, 0, bottomY);
  deepGrad.addColorStop(0, '#0a2f34');
  deepGrad.addColorStop(0.28, '#062024');
  deepGrad.addColorStop(0.75, '#031317');
  deepGrad.addColorStop(1, '#020b0e');
  ctx.fillStyle = deepGrad;
  ctx.fillRect(viewL, waterY, viewW, bottomY - waterY);

  // Subtle submerged moonlight caustic columns beneath the waterline
  const firstCol = Math.floor(viewL / 56) * 56;
  for (let cx = firstCol; cx < viewL + viewW; cx += 56) {
    const shimmer = 0.06 + Math.sin(time * 2.2 + cx * 0.03) * 0.035;
    ctx.fillStyle = `rgba(45, 212, 191, ${shimmer.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(cx, waterY);
    ctx.lineTo(cx + 16, waterY);
    ctx.lineTo(cx + 4, bottomY);
    ctx.lineTo(cx - 12, bottomY);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawAct2Zone3ForegroundWater(
  ctx: CanvasRenderingContext2D,
  _atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
  waterRipples: WaterRipple[],
  arenaWaterElectrifiedTimer: number,
) {
  const waterY = ACT2_Z3_WATER_SURFACE_Y;
  const viewL = Math.floor(cameraX) - 16;
  const viewR = Math.ceil(cameraX + VIRTUAL_WIDTH) + 16;
  const bottomY = Math.max(ACT2_Z3_SWAMP_FLOOR_Y + 95, cameraY + VIRTUAL_HEIGHT + 36);

  ctx.save();
  // Translucent foreground water volume (rgba(6, 36, 40, 0.65)) overlapping submerged legs, stakes & pilings
  ctx.beginPath();
  ctx.moveTo(viewL, bottomY);
  for (let wx = viewL; wx <= viewR; wx += 8) {
    ctx.lineTo(wx, getHacThuyWaveY(waterY, wx, time));
  }
  ctx.lineTo(viewR, bottomY);
  ctx.closePath();
  const volGrad = ctx.createLinearGradient(0, waterY, 0, bottomY);
  volGrad.addColorStop(0, 'rgba(10, 56, 60, 0.56)');
  volGrad.addColorStop(0.25, 'rgba(6, 36, 40, 0.65)');
  volGrad.addColorStop(0.75, 'rgba(4, 24, 28, 0.78)');
  volGrad.addColorStop(1, 'rgba(2, 12, 16, 0.9)');
  ctx.fillStyle = volGrad;
  ctx.fill();

  // Animated emerald-cyan sine-wave crests along the waterline
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.64)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let wx = viewL; wx <= viewR; wx += 6) {
    const wy = getHacThuyWaveY(waterY, wx, time);
    if (wx === viewL) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();

  // Secondary pale moonlight highlight crest
  ctx.strokeStyle = 'rgba(204, 251, 241, 0.34)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let wx = viewL; wx <= viewR; wx += 10) {
    const wy = getHacThuyWaveY(waterY + 3, wx + 12, time * 1.15);
    if (wx === viewL) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.stroke();

  // Floating lotus pads, dark duckweed patches & swamp mist wisps
  const firstPad = Math.floor(viewL / 52) * 52;
  for (let px0 = firstPad; px0 < viewR; px0 += 52) {
    if (px0 >= ACT2_Z3_ARENA_LEFT_X - 20) continue; // keep Boss Arena water clean for combat readability
    const drift = Math.sin(time * 0.9 + px0 * 0.04) * 5;
    const lx = px0 + drift;
    const ly = getHacThuyWaveY(waterY, lx, time) + 1;
    ctx.fillStyle = '#0e3c32';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 7.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b5e4c';
    ctx.beginPath();
    ctx.ellipse(lx + 8, ly + 1.5, 4.5, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    if (Math.abs(px0) % 104 === 0) {
      // Glowing miniature Thủy Liên lotus bud
      ctx.fillStyle = '#5eead4';
      ctx.beginPath();
      ctx.moveTo(lx - 2.2, ly - 0.5);
      ctx.quadraticCurveTo(lx, ly - 5, lx + 2.2, ly - 0.5);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Interactive concentric ripples (including Thủy Tinh landing & wading ripples!)
  for (let i = 0; i < waterRipples.length; i++) {
    const wr = waterRipples[i];
    if (!wr.active) continue;
    if (wr.x < cameraX - 50 || wr.x > cameraX + VIRTUAL_WIDTH + 50) continue;
    const alpha = Math.max(0, wr.life / Math.max(0.05, wr.maxLife));
    ctx.globalAlpha = alpha * 0.88;
    ctx.strokeStyle = wr.color;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.ellipse(wr.x, wr.y, wr.radius, Math.max(1.5, wr.radius * 0.28), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Phase 2 Boss Hazard: Electrified Boss Arena Water Surface ("Lôi Thủy Giao Hòa")!
  if (arenaWaterElectrifiedTimer > 0 && viewR > ACT2_Z3_ARENA_LEFT_X && viewL < ACT2_Z3_ARENA_RIGHT_X) {
    const aL = Math.max(viewL, ACT2_Z3_ARENA_LEFT_X);
    const aR = Math.min(viewR, ACT2_Z3_ARENA_RIGHT_X);
    const pulse = 0.55 + Math.sin(time * 32) * 0.35;
    ctx.fillStyle = `rgba(56, 189, 248, ${(0.24 * pulse).toFixed(2)})`;
    ctx.fillRect(aL, ACT2_Z3_ARENA_FLOOR_Y - 8, aR - aL, 14);
    ctx.strokeStyle = `rgba(224, 242, 254, ${(0.88 * pulse).toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let lx = aL; lx <= aR; lx += 14) {
      const jitter = Math.sin(time * 48 + lx * 0.25) * 4.5;
      const ly = ACT2_Z3_ARENA_FLOOR_Y - 4 + jitter;
      if (lx === aL) ctx.moveTo(lx, ly);
      else ctx.lineTo(lx, ly);
    }
    ctx.stroke();
    ctx.strokeStyle = `rgba(250, 204, 21, ${(0.72 * pulse).toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let lx = aL + 7; lx <= aR; lx += 18) {
      const jitter = Math.cos(time * 54 + lx * 0.31) * 4;
      const ly = ACT2_Z3_ARENA_FLOOR_Y - 2 + jitter;
      if (lx === aL + 7) ctx.moveTo(lx, ly);
      else ctx.lineTo(lx, ly);
    }
    ctx.stroke();
  }

  // Atmospheric fine swamp drizzle streaks
  ctx.strokeStyle = 'rgba(186, 245, 240, 0.16)';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let i = 0; i < 32; i++) {
    const spanW = VIRTUAL_WIDTH + 60;
    const rx = cameraX + ((((i * 43 - time * 88) % spanW) + spanW) % spanW) - 20;
    const ry = cameraY + ((i * 61 + time * 290) % (VIRTUAL_HEIGHT + 24)) - 12;
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
  }
  ctx.stroke();
  ctx.restore();
}

function drawAct2Zone3Architecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  _cameraY: number,
  time: number,
  state: RenderContextState,
) {
  const viewL = cameraX - 200;
  const viewR = cameraX + VIRTUAL_WIDTH + 200;
  const dryY = ACT2_Z3_DRY_DECK_Y;
  const floorY = ACT2_Z3_SWAMP_FLOOR_Y;

  // 1. ICONIC BẠCH ĐẰNG IRON-TIPPED RIVER STAKES (55°–75° diagonal stakes wrapped in moss & river weeds)
  ctx.save();
  for (const st of ACT2_Z3_STAKES) {
    if (st.x < viewL || st.x > viewR) continue;
    const rad = (st.angleDeg * Math.PI) / 180;
    const len = floorY + 26 - st.topY;
    const dx = Math.cos(rad) * len;
    const baseX = st.x - dx * 0.45;
    const tipX = st.x + dx * 0.2;

    // Thick ironwood stake trunk extending deep below waterline
    ctx.strokeStyle = '#241a12';
    ctx.lineWidth = st.thickness + 2;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(baseX, floorY + 24);
    ctx.lineTo(tipX, st.topY + 8);
    ctx.stroke();

    ctx.strokeStyle = '#473423';
    ctx.lineWidth = st.thickness - 2;
    ctx.beginPath();
    ctx.moveTo(baseX + 1, floorY + 22);
    ctx.lineTo(tipX + 1, st.topY + 9);
    ctx.stroke();

    // Forged sharpened iron cap (Mũi Sắt Bạch Đằng)
    ctx.fillStyle = '#52606d';
    ctx.beginPath();
    ctx.moveTo(tipX - st.thickness * 0.52, st.topY + 10);
    ctx.lineTo(tipX + 2, st.topY - 6);
    ctx.lineTo(tipX + st.thickness * 0.52, st.topY + 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Hanging emerald swamp moss & weeds wrapped around stake shaft
    const sway = Math.sin(time * 2.2 + st.x * 0.05) * 2;
    ctx.strokeStyle = '#1b5e4a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tipX - 2, st.topY + 16);
    ctx.quadraticCurveTo(tipX - 6 + sway, st.topY + 28, tipX - 3 + sway, st.topY + 38);
    ctx.moveTo(tipX + 3, st.topY + 24);
    ctx.quadraticCurveTo(tipX + 7 - sway, st.topY + 36, tipX + 4 - sway, st.topY + 46);
    ctx.stroke();
  }
  ctx.restore();

  // 2. STAGE 1: BẾN CỌC BẠCH ĐẰNG — Entry Sluice Archway & Lư Hương Bến Cọc (X: 250)
  if (viewL < 450 && viewR > -40) {
    // Return stone sluice archway back to Cánh Đồng Trầm Thủy (X: 46)
    ctx.save();
    ctx.fillStyle = '#1c3035';
    ctx.beginPath();
    ctx.moveTo(18, dryY);
    ctx.lineTo(22, dryY - 82);
    ctx.lineTo(72, dryY - 82);
    ctx.lineTo(76, dryY);
    ctx.lineTo(58, dryY);
    ctx.lineTo(58, dryY - 50);
    ctx.arc(47, dryY - 50, 11, 0, Math.PI, true);
    ctx.lineTo(36, dryY);
    ctx.closePath();
    ctx.fill();
    drawVietnameseTempleRoof(ctx, 47, dryY - 82, 84, 16);
    ctx.restore();

    // Wooden pier pilings descending cleanly into deep Hắc Thủy
    for (let px0 = 24; px0 <= 350; px0 += 48) {
      px(ctx, px0, dryY, 7, floorY - dryY + 26, '#2b1e14');
      px(ctx, px0 + 1, dryY, 2, floorY - dryY + 20, '#4e3826');
    }

    drawShrineAt(
      ctx,
      atlas,
      ACT2_Z3_SHRINE1_X,
      dryY,
      Boolean(state.shrineBenCocLit),
      state.shrineBenCocWaveTimer ?? 0,
      time,
    );
  }

  // 3. STAGE 2: NGHĨA ĐỊA CHIẾN THUYỀN — Massive Tilted 16th-Century Warship Hulls & Sealed Đàn Đá Anchor (X: 3300)
  if (viewL < 4450 && viewR > 2050) {
    const ships = [
      { cx: 2450, deckY: 174, w: 560, tilt: -0.055 },
      { cx: 3740, deckY: 168, w: 620, tilt: 0.048 },
    ];
    for (const sh of ships) {
      if (sh.cx + sh.w * 0.6 < viewL || sh.cx - sh.w * 0.6 > viewR) continue;
      ctx.save();
      ctx.translate(sh.cx, sh.deckY);
      ctx.rotate(sh.tilt);
      // Curved 16th-century Vietnamese war-galley hull plunging cleanly into deep water
      ctx.fillStyle = '#251a12';
      ctx.beginPath();
      ctx.moveTo(-sh.w * 0.48, -14);
      ctx.quadraticCurveTo(-sh.w * 0.2, 6, sh.w * 0.22, 6);
      ctx.lineTo(sh.w * 0.48, -22);
      ctx.lineTo(sh.w * 0.42, 84);
      ctx.lineTo(-sh.w * 0.42, 84);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#523b28';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Plank seams & weathered crimson war-gunwale trim
      for (let py = 12; py < 66; py += 12) {
        ctx.strokeStyle = '#17100b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-sh.w * 0.42, py);
        ctx.lineTo(sh.w * 0.42, py);
        ctx.stroke();
      }
      ctx.fillStyle = '#5e1a1e';
      ctx.fillRect(-sh.w * 0.44, -2, sh.w * 0.88, 6);

      // Broken timber mast & tattered crimson/black Đại Việt war banner
      ctx.fillStyle = '#2e2016';
      ctx.fillRect(-10, -118, 9, 122);
      ctx.fillRect(-52, -74, 96, 5);
      const whip = Math.sin(time * 4.4 + sh.cx * 0.02) * 6;
      ctx.fillStyle = '#6b121c';
      ctx.beginPath();
      ctx.moveTo(-2, -112);
      ctx.quadraticCurveTo(22, -104 + whip * 0.5, 44, -108 + whip);
      ctx.lineTo(35, -94 + whip * 0.7);
      ctx.lineTo(42, -84 + whip);
      ctx.lineTo(-2, -90);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // SEALED SUB-AREA ANCHOR: "Đàn Đá Dưới Đáy Đầm" (X: 3300) — Glowing blue musical water ripples!
    if (ACT2_Z3_DAN_DA_X + 120 > viewL && ACT2_Z3_DAN_DA_X - 120 < viewR) {
      const dx = ACT2_Z3_DAN_DA_X;
      ctx.save();
      // Sunken ancient lithophone stone slab pillars beneath the water
      for (let i = -2; i <= 2; i++) {
        const sx = dx + i * 11;
        const sh = 24 - Math.abs(i) * 3;
        px(ctx, sx - 3, ACT2_Z3_WATER_SURFACE_Y - sh + 12, 6, sh + 42, '#1a3340');
        px(ctx, sx - 2, ACT2_Z3_WATER_SURFACE_Y - sh + 13, 4, 2, '#38bdf8');
      }
      // Expanding glowing blue musical wave ripples rising out of the swamp
      for (let r = 0; r < 3; r++) {
        const p = (time * 0.9 + r * 0.33) % 1;
        const rad = 10 + p * 44;
        ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - p) * 0.75).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(dx, ACT2_Z3_WATER_SURFACE_Y + 1, rad, rad * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Floating musical light motes ascending from the sealed lithophone
      for (let m = 0; m < 4; m++) {
        const mp = (time * 0.55 + m * 0.25) % 1;
        const mx = dx + Math.sin(time * 2.5 + m * 2) * 18;
        const my = ACT2_Z3_WATER_SURFACE_Y - mp * 44;
        ctx.fillStyle = `rgba(125, 211, 252, ${(Math.sin(mp * Math.PI) * 0.85).toFixed(2)})`;
        ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
      }
      drawHalo(ctx, atlas, 'halo_soul', dx, ACT2_Z3_WATER_SURFACE_Y - 10, 1.25, 0.7);
      ctx.restore();
    }
  }

  // 4. STAGE 3: RỪNG ĐƯỚC CHẰNG CHỊT — Treehouse Shrine (X: 4550), Rope Winch Shortcut (X: 5700), & Root Cavern (X: 6100)
  if (viewL < 6680 && viewR > 4320) {
    // Giant foreground mangrove arch trunks & stilt roots supporting the canopy platforms
    const giantRoots = [4555, 4880, 5210, 5695, 6085, 6430];
    ctx.save();
    for (const rx of giantRoots) {
      if (rx + 140 < viewL || rx - 140 > viewR) continue;
      ctx.strokeStyle = '#1b2b22';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(rx, 45);
      ctx.quadraticCurveTo(rx - 14, 140, rx - 34, floorY + 26);
      ctx.moveTo(rx, 60);
      ctx.quadraticCurveTo(rx + 16, 150, rx + 36, floorY + 26);
      ctx.stroke();
      ctx.strokeStyle = '#2d4738';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rx - 2, 48);
      ctx.quadraticCurveTo(rx - 14, 140, rx - 32, floorY + 24);
      ctx.stroke();
    }
    ctx.restore();

    // Lư Hương Rừng Đước on High Mangrove Treehouse Platform (X: 4550, Y: 94)
    if (ACT2_Z3_SHRINE2_X + 140 > viewL && ACT2_Z3_SHRINE2_X - 140 < viewR) {
      drawVietnameseTempleRoof(ctx, ACT2_Z3_SHRINE2_X, ACT2_Z3_SHRINE2_Y - 46, 128, 18);
      px(ctx, ACT2_Z3_SHRINE2_X - 46, ACT2_Z3_SHRINE2_Y - 44, 5, 44, '#3d2a1b');
      px(ctx, ACT2_Z3_SHRINE2_X + 41, ACT2_Z3_SHRINE2_Y - 44, 5, 44, '#3d2a1b');
      drawShrineAt(
        ctx,
        atlas,
        ACT2_Z3_SHRINE2_X,
        ACT2_Z3_SHRINE2_Y,
        Boolean(state.shrineRungDuocLit),
        state.shrineRungDuocWaveTimer ?? 0,
        time,
      );
    }

    // Strikeable Rope Winch Shortcut Mechanism (X: 5700, Y: 108)
    if (ACT2_Z3_SHORTCUT_WINCH_X + 120 > viewL && ACT2_Z3_SHORTCUT_WINCH_X - 120 < viewR) {
      const wx = ACT2_Z3_SHORTCUT_WINCH_X;
      const wy = ACT2_Z3_SHORTCUT_WINCH_Y;
      // Timber winch frame
      px(ctx, wx - 12, wy - 24, 4, 24, '#47301c');
      px(ctx, wx + 8, wy - 24, 4, 24, '#47301c');
      px(ctx, wx - 14, wy - 20, 28, 6, '#704d2c');
      if (!state.bachDangShortcutDropped) {
        const glow = 0.65 + Math.sin(time * 6) * 0.35;
        drawHalo(ctx, atlas, 'halo_gold', wx, wy - 17, 0.88, glow);
        px(ctx, wx - 4, wy - 22, 8, 10, '#facc15');
        ctx.font = 'bold 6px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        ctx.fillText('[J] CHẶT DÂY TỜI', wx, wy - 29);
      } else {
        // Slack severed rope hanging down
        ctx.strokeStyle = '#78613f';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(wx, wy - 16);
        ctx.lineTo(wx - 4, wy + 18);
        ctx.stroke();
      }
    }

    // Hidden Lower Root Cavern Vault framing the Secret Iron Chest (X: 6100, Lower Tier)
    if (6260 > viewL && 5900 < viewR) {
      ctx.save();
      ctx.fillStyle = 'rgba(5, 18, 22, 0.72)';
      ctx.beginPath();
      ctx.moveTo(5942, floorY + 8);
      ctx.lineTo(5942, 200);
      ctx.lineTo(6226, 200);
      ctx.lineTo(6226, floorY + 8);
      ctx.closePath();
      ctx.fill();
      // Hanging bioluminescent root tendrils illuminating the hidden vault
      for (let i = 0; i < 6; i++) {
        const tx = 5975 + i * 44;
        ctx.strokeStyle = '#1b4d3e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, 200);
        ctx.quadraticCurveTo(tx + Math.sin(time * 2 + i) * 3, 214, tx, 226);
        ctx.stroke();
        px(ctx, tx - 1, 224, 2, 2, '#5eead4');
      }
      ctx.restore();
    }
  }

  // 5. STAGE 4: CỬA THỦY CUNG & ĐẤU TRƯỜNG THỦY TINH (X: 6600 - 8400)
  if (viewR > 6550) {
    // Sunken Carved-Stone Dragon Archway (Cổng Rồng Chìm, X: 7180)
    if (ACT2_Z3_DRAGON_ARCH_X + 120 > viewL && ACT2_Z3_DRAGON_ARCH_X - 120 < viewR) {
      const ax = ACT2_Z3_DRAGON_ARCH_X;
      ctx.save();
      ctx.fillStyle = '#182f38';
      ctx.beginPath();
      ctx.moveTo(ax - 44, dryY);
      ctx.lineTo(ax - 38, dryY - 126);
      ctx.lineTo(ax + 38, dryY - 126);
      ctx.lineTo(ax + 44, dryY);
      ctx.lineTo(ax + 24, dryY);
      ctx.lineTo(ax + 24, dryY - 76);
      ctx.arc(ax, dryY - 76, 24, 0, Math.PI, true);
      ctx.lineTo(ax - 24, dryY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#387482';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Carved stone dragon-crest finials & glowing teal pearls
      drawVietnameseTempleRoof(ctx, ax, dryY - 126, 124, 22);
      drawHalo(ctx, atlas, 'halo_soul', ax, dryY - 102, 1.0, 0.75);
      px(ctx, ax - 3, dryY - 105, 6, 6, '#5eead4');
      ctx.restore();
    }

    // Flooded Dragon Courtyard Palace Colonnade Backdrop (X: 7300 - 8320)
    if (viewR > ACT2_Z3_ARENA_LEFT_X - 80) {
      ctx.save();
      for (let colX = 7360; colX <= 8260; colX += 150) {
        if (colX + 40 < viewL || colX - 40 > viewR) continue;
        ctx.fillStyle = 'rgba(16, 42, 52, 0.65)';
        ctx.fillRect(colX - 9, 44, 18, ACT2_Z3_ARENA_FLOOR_Y - 40);
        ctx.fillStyle = 'rgba(45, 130, 145, 0.35)';
        ctx.fillRect(colX - 6, 44, 3, ACT2_Z3_ARENA_FLOOR_Y - 40);
        // Carved dragon relief bands
        px(ctx, colX - 11, 88, 22, 5, '#224c59');
        px(ctx, colX - 11, 148, 22, 5, '#224c59');
      }

      // Sunken Coral & Jade Dragon Throne Pillar where Thủy Tinh awaits (X: 7940)
      const thX = ACT2_Z3_BOSS_THRONE_X;
      if (thX + 60 > viewL && thX - 60 < viewR) {
        ctx.fillStyle = '#153440';
        ctx.beginPath();
        ctx.moveTo(thX - 30, ACT2_Z3_ARENA_FLOOR_Y + 6);
        ctx.lineTo(thX - 22, ACT2_Z3_ARENA_FLOOR_Y - 56);
        ctx.lineTo(thX + 22, ACT2_Z3_ARENA_FLOOR_Y - 56);
        ctx.lineTo(thX + 30, ACT2_Z3_ARENA_FLOOR_Y + 6);
        ctx.closePath();
        ctx.fill();
        // Ornate coral-jade throne back spikes
        ctx.strokeStyle = '#2dd4bf';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(thX - 18, ACT2_Z3_ARENA_FLOOR_Y - 56);
        ctx.lineTo(thX - 26, ACT2_Z3_ARENA_FLOOR_Y - 82);
        ctx.moveTo(thX, ACT2_Z3_ARENA_FLOOR_Y - 56);
        ctx.lineTo(thX, ACT2_Z3_ARENA_FLOOR_Y - 92);
        ctx.moveTo(thX + 18, ACT2_Z3_ARENA_FLOOR_Y - 56);
        ctx.lineTo(thX + 26, ACT2_Z3_ARENA_FLOOR_Y - 82);
        ctx.stroke();
      }

      // Solid sculpted stone pillar columns supporting the 2 elevated Boss Arena dragon pillars
      const pillars = [ACT2_Z3_ARENA_LEFT_PILLAR, ACT2_Z3_ARENA_RIGHT_PILLAR];
      for (const pl of pillars) {
        const pcx = pl.x + pl.w / 2;
        ctx.fillStyle = '#1a3540';
        ctx.fillRect(pcx - 18, pl.y + pl.h, 36, ACT2_Z3_ARENA_FLOOR_Y - (pl.y + pl.h) + 12);
        ctx.fillStyle = '#2e5d6b';
        ctx.fillRect(pcx - 14, pl.y + pl.h, 5, ACT2_Z3_ARENA_FLOOR_Y - (pl.y + pl.h) + 8);
      }

      // Boss Fog Gate sealing West Arena Entrance during Thủy Tinh battle
      if (state.thuyTinhFogGatesActive) {
        const fgX = ACT2_Z3_ARENA_LEFT_X;
        const pulse = 0.65 + Math.sin(time * 5.2) * 0.25;
        const fogGrad = ctx.createLinearGradient(fgX - 12, 0, fgX + 12, 0);
        fogGrad.addColorStop(0, 'rgba(6, 182, 212, 0)');
        fogGrad.addColorStop(0.5, `rgba(103, 232, 249, ${(0.72 * pulse).toFixed(2)})`);
        fogGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = fogGrad;
        ctx.fillRect(fgX - 12, 20, 24, ACT2_Z3_ARENA_FLOOR_Y - 16);
      }

      // Lư Hương Thủy Cung rises out of the flooded courtyard floor and ignites ONLY after Thủy Tinh is defeated!
      if (state.thuyTinhDefeated) {
        const emergeRem = state.shrineEmergeTimers?.thuy_cung ?? 0;
        const emergeProg = emergeRem > 0 ? Math.max(0, Math.min(1, 1 - emergeRem / 1.15)) : 1;
        drawShrineAt(
          ctx,
          atlas,
          ACT2_Z3_SHRINE3_X,
          ACT2_Z3_ARENA_FLOOR_Y,
          Boolean(state.shrineThuyCungLit),
          state.shrineThuyCungWaveTimer ?? 0,
          time,
          emergeProg,
        );
      }

      // Zone 4 Exit Gate: Rừng Thiêng Cháy Rụi (X: 8350)
      const ex = ACT2_Z3_EXIT_GATE_X;
      ctx.fillStyle = '#2b1e1c';
      ctx.beginPath();
      ctx.moveTo(ex - 26, dryY);
      ctx.lineTo(ex - 24, dryY - 98);
      ctx.lineTo(ex + 24, dryY - 98);
      ctx.lineTo(ex + 26, dryY);
      ctx.closePath();
      ctx.fill();
      drawVietnameseTempleRoof(ctx, ex, dryY - 98, 78, 18);
      if (state.thuyTinhDefeated) {
        const emberPulse = 0.65 + Math.sin(time * 4.2) * 0.28;
        drawHalo(ctx, atlas, 'halo_amber', ex, dryY - 46, 1.3, emberPulse);
        const gateGrad = ctx.createLinearGradient(ex, dryY - 82, ex, dryY);
        gateGrad.addColorStop(0, 'rgba(251, 146, 60, 0.18)');
        gateGrad.addColorStop(0.55, 'rgba(234, 88, 12, 0.56)');
        gateGrad.addColorStop(1, 'rgba(124, 45, 18, 0.85)');
        ctx.fillStyle = gateGrad;
        ctx.fillRect(ex - 14, dryY - 76, 28, 76);
      }
      ctx.restore();
    }
  }
}

// =========================================================================
// SECRET SUB-ZONE: THẠCH CẦM CỔ ĐỘNG (X: 0 - 3600)
// Subterranean Limestone Cavern with Bioluminescent Jade-Blue Crystals,
// Moss-Draped Dragon Pillars & Acoustic Water Reflection Pools
// =========================================================================

function drawThachCamDongSkyAndParallax(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  // Deep subterranean indigo-teal cavern vault gradient
  const grad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  grad.addColorStop(0, '#040a10');
  grad.addColorStop(0.38, '#081b24');
  grad.addColorStop(0.76, '#0d2c36');
  grad.addColorStop(1, '#07171d');
  ctx.fillStyle = grad;
  ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

  // Far parallax layer (0.18x): sweeping vaulted limestone arches & giant hanging stalactites
  const pFar = cameraX * 0.18;
  ctx.save();
  ctx.fillStyle = '#07141b';
  for (let i = -1; i < 6; i++) {
    const ax = Math.round(i * 150 - (pFar % 150));
    ctx.beginPath();
    ctx.moveTo(ax, 0);
    ctx.lineTo(ax + 150, 0);
    ctx.lineTo(ax + 150, 96);
    ctx.quadraticCurveTo(ax + 115, 22, ax + 75, 20);
    ctx.quadraticCurveTo(ax + 35, 22, ax, 96);
    ctx.closePath();
    ctx.fill();

    // Organic tapered limestone stalactites hanging from vault ceiling
    for (let s = 0; s < 4; s++) {
      const sx = ax + 24 + s * 34;
      const sh = 24 + ((i * 19 + s * 13) % 28);
      ctx.beginPath();
      ctx.moveTo(sx - 9, 0);
      ctx.lineTo(sx + 9, 0);
      ctx.lineTo(sx + 1, sh);
      ctx.lineTo(sx - 2, sh - 3);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Mid parallax layer (0.38x): distant bioluminescent jade-blue crystal veins & misty cavern columns
  const pMid = cameraX * 0.38;
  for (let i = -1; i < 7; i++) {
    const colX = Math.round(i * 124 - (pMid % 124));
    ctx.fillStyle = '#0a2029';
    ctx.beginPath();
    ctx.moveTo(colX - 18, 0);
    ctx.lineTo(colX + 18, 0);
    ctx.lineTo(colX + 11, VIRTUAL_HEIGHT);
    ctx.lineTo(colX - 13, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Glowing jade-blue crystal cluster sprouting off distant columns
    const cy = 96 + ((Math.abs(i * 37) % 64));
    const glow = 0.45 + Math.sin(time * 2.1 + i * 1.4) * 0.22;
    drawHalo(ctx, atlas, 'halo_soul', colX + 4, cy, 0.85, glow);
    ctx.fillStyle = '#14b8a6';
    ctx.beginPath();
    ctx.moveTo(colX - 2, cy + 8);
    ctx.lineTo(colX + 4, cy - 11);
    ctx.lineTo(colX + 9, cy + 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#99f6e4';
    ctx.beginPath();
    ctx.moveTo(colX + 1, cy + 5);
    ctx.lineTo(colX + 4, cy - 8);
    ctx.lineTo(colX + 6, cy + 5);
    ctx.closePath();
    ctx.fill();
  }

  // Drifting luminescent cavern spores & acoustic mist motes
  for (let i = 0; i < 24; i++) {
    const mx = (((i * 73 - cameraX * 0.28 + Math.sin(time * 0.9 + i) * 14) % VIRTUAL_WIDTH) + VIRTUAL_WIDTH) % VIRTUAL_WIDTH;
    const my = (((i * 41 - time * (6 + (i % 4) * 2) - cameraY * 0.12) % VIRTUAL_HEIGHT) + VIRTUAL_HEIGHT) % VIRTUAL_HEIGHT;
    const a = 0.28 + Math.sin(time * 3.1 + i) * 0.22;
    ctx.fillStyle = i % 3 === 0 ? `rgba(250, 204, 21, ${a.toFixed(2)})` : `rgba(94, 234, 212, ${a.toFixed(2)})`;
    ctx.fillRect(Math.round(mx), Math.round(my), i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
  }
  ctx.restore();
}

function drawThachCamDongArchitecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
  state: RenderContextState,
) {
  const viewL = cameraX - 140;
  const viewR = cameraX + VIRTUAL_WIDTH + 140;
  const floorY = THACH_CAM_FLOOR_Y;

  ctx.save();
  // Carved rocky cavern ceiling border with natural stalactites & turquoise crystal veins
  const startCell = Math.max(0, Math.floor(viewL / 96) * 96);
  const endCell = Math.min(THACH_CAM_WIDTH, Math.ceil(viewR / 96) * 96);
  for (let cx = startCell; cx <= endCell; cx += 96) {
    ctx.fillStyle = '#091920';
    ctx.beginPath();
    ctx.moveTo(cx, -120);
    ctx.lineTo(cx + 96, -120);
    ctx.lineTo(cx + 96, -18 + Math.sin(cx * 0.03) * 14);
    ctx.lineTo(cx + 68, 8 + Math.cos(cx * 0.05) * 12);
    ctx.lineTo(cx + 38, -8 + Math.sin(cx * 0.04) * 10);
    ctx.lineTo(cx + 14, 16 + Math.sin(cx * 0.07) * 10);
    ctx.lineTo(cx, -16);
    ctx.closePath();
    ctx.fill();

    // Glowing jade-blue crystal crystal clusters nestled along cavern ledges & floor edges
    const crystalY = floorY - 2;
    if (cx % 192 === 0 && cx > 200 && cx < 3300) {
      const pulse = 0.55 + Math.sin(time * 2.6 + cx * 0.02) * 0.25;
      drawHalo(ctx, atlas, 'halo_soul', cx + 28, crystalY - 14, 0.9, pulse);
      ctx.fillStyle = '#0f766e';
      ctx.beginPath();
      ctx.moveTo(cx + 18, crystalY);
      ctx.lineTo(cx + 25, crystalY - 24);
      ctx.lineTo(cx + 33, crystalY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#2dd4bf';
      ctx.beginPath();
      ctx.moveTo(cx + 28, crystalY);
      ctx.lineTo(cx + 35, crystalY - 18);
      ctx.lineTo(cx + 42, crystalY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ccfbf1';
      ctx.fillRect(cx + 24, crystalY - 20, 2, 12);
    }

    // Moss-draped Dragon-Carved Ancient Stone Pillars lining the subterranean hall
    if (cx % 288 === 0 && cx >= 288 && cx <= 3200) {
      const pxPos = cx + 48;
      ctx.fillStyle = '#142930';
      ctx.fillRect(pxPos - 14, -40, 28, floorY + 40);
      ctx.fillStyle = '#24454f';
      ctx.fillRect(pxPos - 10, -40, 7, floorY + 40);
      // Carved golden-jade dragon band reliefs around pillar
      ctx.fillStyle = '#b88a3a';
      ctx.fillRect(pxPos - 15, floorY - 68, 30, 3);
      ctx.fillRect(pxPos - 15, floorY - 122, 30, 3);
      // Hanging cavern emerald moss tendrils
      ctx.fillStyle = '#15803d';
      ctx.fillRect(pxPos - 13, floorY - 120, 4, 24);
      ctx.fillRect(pxPos + 8, floorY - 66, 3, 18);
      // Acoustic turquoise resonance rune glowing gently at eye level
      const runePulse = 0.5 + Math.sin(time * 3.0 + pxPos * 0.01) * 0.35;
      ctx.fillStyle = `rgba(94, 234, 212, ${runePulse.toFixed(2)})`;
      ctx.fillRect(pxPos - 2, floorY - 98, 4, 14);
    }
  }

  // Shallow glowing acoustic reflection water pools along cavern floor (with soft rippling light!)
  const poolSegments = [
    [320, 760],
    [1040, 1540],
    [1960, 2820],
  ];
  for (const [pL, pR] of poolSegments) {
    if (pR < viewL || pL > viewR) continue;
    const drawL = Math.max(pL, viewL);
    const drawR = Math.min(pR, viewR);
    ctx.fillStyle = 'rgba(20, 184, 166, 0.18)';
    ctx.fillRect(drawL, floorY - 2, drawR - drawL, 4);
    for (let rx = Math.floor(drawL / 48) * 48; rx < drawR; rx += 48) {
      const rPhase = (time * 0.9 + rx * 0.013) % 1;
      ctx.strokeStyle = `rgba(153, 246, 228, ${((1 - rPhase) * 0.45).toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(rx + 24, floorY - 1, 6 + rPhase * 16, 1.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Return Carved Stone Stairway ascending back up to Bến Đò Sương Mù (X: 120)
  if (THACH_CAM_RETURN_X + 120 > viewL && THACH_CAM_RETURN_X - 120 < viewR) {
    const sx = THACH_CAM_RETURN_X;
    // Soft pale daylight shaft filtering down from the parted swamp surface above
    const shaftGrad = ctx.createLinearGradient(sx, -80, sx, floorY);
    shaftGrad.addColorStop(0, 'rgba(165, 243, 252, 0.35)');
    shaftGrad.addColorStop(1, 'rgba(45, 212, 191, 0.04)');
    ctx.fillStyle = shaftGrad;
    ctx.beginPath();
    ctx.moveTo(sx - 26, -80);
    ctx.lineTo(sx + 26, -80);
    ctx.lineTo(sx + 54, floorY);
    ctx.lineTo(sx - 54, floorY);
    ctx.closePath();
    ctx.fill();

    // Carved stone steps rising leftward
    for (let step = 0; step < 8; step++) {
      const stX = sx - 44 + step * 8;
      const stY = floorY - (7 - step) * 8;
      px(ctx, stX, stY, 16, (8 - step) * 8, '#1b353e');
      px(ctx, stX, stY, 16, 2, '#5eead4');
    }
    drawHalo(ctx, atlas, 'halo_soul', sx, floorY - 34, 1.05, 0.65 + Math.sin(time * 2.5) * 0.2);
  }

  // Grand Acoustic Amphitheater Backdrop at Boss Chamber (X: 1920..2860)
  if (THACH_CAM_ARENA_RIGHT_X + 120 > viewL && THACH_CAM_ARENA_LEFT_X - 120 < viewR) {
    const midX = Math.round((THACH_CAM_ARENA_LEFT_X + THACH_CAM_ARENA_RIGHT_X) * 0.5);
    // Giant ancient carved stone acoustic resonator wheel behind Mạc Thanh Âm's arena
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.24)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(midX, floorY - 76, 68, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(212, 166, 74, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(midX, floorY - 76, 52, Math.PI, Math.PI * 2);
    ctx.stroke();
    // Standing ancient stone resonator slabs flanking the amphitheater background
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const bx = midX + i * 54;
      const bh = 46 - Math.abs(i) * 6;
      px(ctx, bx - 6, floorY - bh, 12, bh, '#162d36');
      px(ctx, bx - 3, floorY - bh + 2, 4, bh - 4, '#2c5b69');
      px(ctx, bx - 6, floorY - bh, 12, 2, '#5eead4');
    }

    // Swirling jade-blue Fog Gate sealing arena entrance while Mạc Thanh Âm fight is active
    if (state.thachCamFogGatesActive) {
      const fgX = THACH_CAM_ARENA_LEFT_X;
      const pulse = 0.65 + Math.sin(time * 5.2) * 0.25;
      const fogGrad = ctx.createLinearGradient(fgX - 12, 0, fgX + 12, 0);
      fogGrad.addColorStop(0, 'rgba(20, 184, 166, 0)');
      fogGrad.addColorStop(0.5, `rgba(94, 234, 212, ${(0.76 * pulse).toFixed(2)})`);
      fogGrad.addColorStop(1, 'rgba(20, 184, 166, 0)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(fgX - 12, -30, 24, floorY + 30);
    }

    // Lư Hương Thạch Cầm Động emerges from the acoustic stone floor ONLY after Mạc Thanh Âm is defeated!
    if (state.macThanhAmDefeated) {
      const emergeRem = state.shrineEmergeTimers?.thach_cam_dong ?? 0;
      const emergeProg = emergeRem > 0 ? Math.max(0, Math.min(1, 1 - emergeRem / 1.15)) : 1;
      drawShrineAt(
        ctx,
        atlas,
        THACH_CAM_SHRINE_X,
        floorY,
        Boolean(state.shrineThachCamLit),
        state.shrineThachCamWaveTimer ?? 0,
        time,
        emergeProg,
      );
    }
  }
  ctx.restore();
  void cameraY;
}

// ============================================================================
// ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI — SCORCHED ANCIENT FOREST PARALLAX & ARCHITECTURE
// Multi-layered pixel art: Smoldering crimson-amber twilight sky, charred Tản Viên ridges,
// colossal scorched banyan & ironwood trunks anchoring all Upper Tier bridges,
// ruined burning shrines, hollowed shrine trunk, glowing ember root caverns,
// glowing-red Bãi Than Hồng ash beds, shortcut tree, and Mộc Vương's Cổ Mộc Tế Đàn!
// ============================================================================

function drawAct2Zone4SkyAndParallax(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
) {
  // Layer 1 (0.04x): Deep smoky crimson-violet twilight sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  skyGrad.addColorStop(0, '#0f071a');
  skyGrad.addColorStop(0.28, '#2d0f1d');
  skyGrad.addColorStop(0.64, '#7a2117');
  skyGrad.addColorStop(1, '#b84217');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, VIRTUAL_WIDTH, VIRTUAL_HEIGHT);

  // Periodic distant wildfire horizon flashes pulsing beyond Tản Viên ridges
  for (let f = 0; f < 3; f++) {
    const flashCycle = Math.max(0, Math.sin(time * 0.9 + f * 2.15) - 0.35) / 0.65;
    if (flashCycle > 0.02) {
      const fx = Math.round(((f * 175 + 88 - cameraX * 0.04) % (VIRTUAL_WIDTH + 120) + VIRTUAL_WIDTH + 120) % (VIRTUAL_WIDTH + 120) - 60);
      const fy = 166 + (f % 2) * 14 - cameraY * 0.04;
      const fGrad = ctx.createRadialGradient(fx, fy, 4, fx, fy, 74);
      fGrad.addColorStop(0, `rgba(254, 215, 120, ${(0.34 * flashCycle).toFixed(3)})`);
      fGrad.addColorStop(0.45, `rgba(234, 88, 12, ${(0.24 * flashCycle).toFixed(3)})`);
      fGrad.addColorStop(1, 'rgba(124, 29, 29, 0)');
      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.arc(fx, fy, 74, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Large Blood-Orange Moon veiled by drifting wildfire smoke clouds
  const moonX = Math.round(VIRTUAL_WIDTH * 0.72 - cameraX * 0.01);
  const moonY = Math.round(62 - cameraY * 0.04);
  const moonHalo = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 108);
  moonHalo.addColorStop(0, 'rgba(254, 198, 104, 0.62)');
  moonHalo.addColorStop(0.32, 'rgba(220, 56, 26, 0.36)');
  moonHalo.addColorStop(0.68, 'rgba(124, 29, 29, 0.16)');
  moonHalo.addColorStop(1, 'rgba(45, 15, 29, 0)');
  ctx.fillStyle = moonHalo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 108, 0, Math.PI * 2);
  ctx.fill();

  const moonDiscGrad = ctx.createRadialGradient(moonX - 6, moonY - 6, 4, moonX, moonY, 28);
  moonDiscGrad.addColorStop(0, '#fde68a');
  moonDiscGrad.addColorStop(0.55, '#f97316');
  moonDiscGrad.addColorStop(1, '#b91c1c');
  ctx.fillStyle = moonDiscGrad;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(127, 29, 29, 0.25)';
  ctx.beginPath();
  ctx.arc(moonX + 7, moonY + 5, 9, 0, Math.PI * 2);
  ctx.fill();

  // Drifting smoky clouds veiling the blood-orange moon & crimson twilight horizon
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const cx = ((i * 98 - cameraX * 0.055 + time * (4.5 + (i % 3) * 2.2)) % (VIRTUAL_WIDTH + 160)) - 80;
    const cy = 22 + (i % 4) * 22 - cameraY * 0.05;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(22, 10, 18, 0.46)' : 'rgba(66, 22, 20, 0.32)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 62 + (i % 3) * 16, 13 + (i % 2) * 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Layer 2 (0.14x): Jagged Tản Viên ridges with glowing volcanic magma fissures & burnt mountain pagodas
  ctx.save();
  const ridgeShift = cameraX * 0.14;
  ctx.fillStyle = '#220e14';
  ctx.beginPath();
  ctx.moveTo(0, VIRTUAL_HEIGHT);
  for (let sx = -20; sx <= VIRTUAL_WIDTH + 20; sx += 18) {
    const wx = sx + ridgeShift;
    const h =
      94 +
      Math.sin(wx * 0.0045) * 38 +
      Math.abs(Math.sin(wx * 0.012 + 0.8)) * 22 +
      Math.cos(wx * 0.029) * 8;
    ctx.lineTo(sx, VIRTUAL_HEIGHT - h);
  }
  ctx.lineTo(VIRTUAL_WIDTH + 20, VIRTUAL_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Glowing magma-like volcanic fissures running down distant Tản Viên peaks
  for (let m = 0; m < 6; m++) {
    const mx = Math.round(((m * 165 + 45 - ridgeShift) % 990 + 990) % 990 - 50);
    if (mx < -30 || mx > VIRTUAL_WIDTH + 30) continue;
    const fissureGlow = 0.45 + Math.sin(time * 2.7 + m * 1.4) * 0.3;
    ctx.strokeStyle = `rgba(234, 88, 12, ${fissureGlow.toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(mx, 148 + (m % 3) * 8);
    ctx.quadraticCurveTo(mx + (m % 2 === 0 ? 7 : -7), 178, mx + (m % 2 === 0 ? -4 : 6), 214);
    ctx.stroke();
    ctx.strokeStyle = `rgba(254, 240, 138, ${(fissureGlow * 0.72).toFixed(2)})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  // Distant glowing mountain temple silhouettes with curved Vietnamese eaves
  for (let i = 0; i < 5; i++) {
    const pxPos = Math.round(((i * 210 + 95 - ridgeShift) % 1050 + 1050) % 1050 - 80);
    if (pxPos < -40 || pxPos > VIRTUAL_WIDTH + 40) continue;
    const pyPos = 146 - (i % 3) * 14;
    ctx.fillStyle = '#16090d';
    ctx.beginPath();
    ctx.moveTo(pxPos - 18, pyPos - 3);
    ctx.quadraticCurveTo(pxPos, pyPos - 16, pxPos + 18, pyPos - 3);
    ctx.lineTo(pxPos + 12, pyPos + 12);
    ctx.lineTo(pxPos - 12, pyPos + 12);
    ctx.closePath();
    ctx.fill();
    px(ctx, pxPos - 3, pyPos + 4, 6, 4, '#ea580c');
    px(ctx, pxPos - 1, pyPos + 5, 2, 2, '#fef08a');
  }

  // Layer 3 (0.30x): Colossal cây đa & cây gạo cổ thụ with kapok blossoms, swaying ritual lanterns & ruined stone statues!
  const treeShift = cameraX * 0.3;
  const firstIdx = Math.floor((treeShift - 110) / 96);
  for (let i = firstIdx; i <= firstIdx + 8; i++) {
    const tx = Math.round(i * 96 - treeShift);
    const hash = Math.abs((i * 53) % 13);
    const trunkW = 16 + (hash % 4) * 5;
    const bend = ((hash % 3) - 1) * 10;

    // Ruined mossy stone guardian statue strangled by burnt roots between colossal trunks
    if (i % 2 === 0) {
      const gx = tx + 48;
      ctx.fillStyle = '#241918';
      ctx.beginPath();
      ctx.moveTo(gx - 9, VIRTUAL_HEIGHT);
      ctx.lineTo(gx - 7, VIRTUAL_HEIGHT - 38);
      ctx.quadraticCurveTo(gx - 1, VIRTUAL_HEIGHT - 48, gx + 7, VIRTUAL_HEIGHT - 36);
      ctx.lineTo(gx + 9, VIRTUAL_HEIGHT);
      ctx.closePath();
      ctx.fill();
      px(ctx, gx - 5, VIRTUAL_HEIGHT - 36, 4, 5, '#3b5230');
      ctx.strokeStyle = '#170a0d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx - 11, VIRTUAL_HEIGHT);
      ctx.quadraticCurveTo(gx + 10, VIRTUAL_HEIGHT - 22, gx - 5, VIRTUAL_HEIGHT - 38);
      ctx.stroke();
    }

    // Twisted gnarled banyan/kapok silhouette with curved spreading buttress roots
    ctx.fillStyle = '#170a0d';
    ctx.beginPath();
    ctx.moveTo(tx - trunkW * 0.55 + bend, 0);
    ctx.quadraticCurveTo(tx - trunkW * 0.35, 90, tx - trunkW * 0.65, VIRTUAL_HEIGHT - 44);
    ctx.quadraticCurveTo(tx - trunkW * 1.1, VIRTUAL_HEIGHT - 16, tx - trunkW * 1.45, VIRTUAL_HEIGHT);
    ctx.lineTo(tx + trunkW * 1.45, VIRTUAL_HEIGHT);
    ctx.quadraticCurveTo(tx + trunkW * 1.05, VIRTUAL_HEIGHT - 18, tx + trunkW * 0.65, VIRTUAL_HEIGHT - 44);
    ctx.quadraticCurveTo(tx + trunkW * 0.4, 88, tx + trunkW * 0.55 + bend, 0);
    ctx.closePath();
    ctx.fill();

    // Sweeping gnarled boughs & charred crimson kapok blossoms (Hoa Gạo Cháy)
    const dirSign = i % 2 === 0 ? 1 : -1;
    const boughY = 52 + (hash % 3) * 16;
    const boughEndX = tx + dirSign * 52;
    const boughEndY = 48 + (hash % 3) * 8;
    ctx.strokeStyle = '#170a0d';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(tx + bend * 0.4, boughY);
    ctx.quadraticCurveTo(tx + dirSign * 28, 32, boughEndX, boughEndY);
    ctx.stroke();

    // Crimson & charred kapok flower clusters (Hoa Gạo) along outer canopy boughs
    if (hash % 3 !== 0) {
      const fx = Math.round(tx + dirSign * 36);
      const fy = Math.round((boughY + boughEndY) * 0.5 - 10);
      px(ctx, fx - 3, fy - 2, 6, 4, '#991b1b');
      px(ctx, fx - 2, fy - 1, 4, 2, '#ef4444');
      px(ctx, fx + dirSign * 10 - 2, boughEndY - 3, 5, 3, '#b91c1c');
      px(ctx, fx + dirSign * 10 - 1, boughEndY - 2, 3, 2, '#fb923c');
    }

    // Swaying tattered ritual lantern hanging beneath boughs
    if (hash % 2 === 1) {
      const lx = tx + dirSign * 34;
      const sway = Math.sin(time * 2.4 + i) * 3.5;
      ctx.strokeStyle = '#2d1814';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, boughY - 8);
      ctx.lineTo(lx + sway, boughY + 14);
      ctx.stroke();
      const lcx = Math.round(lx + sway);
      const lcy = boughY + 16;
      drawHalo(ctx, atlas, 'halo_amber', lcx, lcy, 0.48, 0.55 + Math.sin(time * 7 + i) * 0.25);
      px(ctx, lcx - 3, lcy - 4, 6, 8, '#451212');
      px(ctx, lcx - 2, lcy - 2, 4, 4, '#ea580c');
      px(ctx, lcx - 1, lcy - 1, 2, 2, '#fef08a');
    }

    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#241112';
    for (let v = -1; v <= 1; v += 2) {
      const vx = tx + v * (18 + (hash % 12));
      const sway = Math.sin(time * 1.8 + i + v) * 3;
      ctx.beginPath();
      ctx.moveTo(vx, 40);
      ctx.quadraticCurveTo(vx + sway, 98, vx + sway * 1.4, 148 + (hash % 3) * 12);
      ctx.stroke();
    }

    // Glowing orange-red ember veins cracking vertically through blackened bark!
    const veinPulse = 0.55 + Math.sin(time * 3.8 + i * 1.3) * 0.35;
    ctx.strokeStyle = `rgba(234, 88, 12, ${veinPulse.toFixed(2)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(tx - 2, 74 + (hash % 4) * 16);
    ctx.quadraticCurveTo(tx + 4, 112 + (hash % 4) * 10, tx - 3, 152 + (hash % 4) * 12);
    ctx.stroke();
    ctx.strokeStyle = `rgba(254, 240, 138, ${(veinPulse * 0.7).toFixed(2)})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Fiery abyssal glow rising softly along the bottom horizon
  const abyssGlow = ctx.createLinearGradient(0, VIRTUAL_HEIGHT - 54, 0, VIRTUAL_HEIGHT);
  abyssGlow.addColorStop(0, 'rgba(180, 45, 14, 0)');
  abyssGlow.addColorStop(1, 'rgba(234, 88, 12, 0.24)');
  ctx.fillStyle = abyssGlow;
  ctx.fillRect(0, VIRTUAL_HEIGHT - 54, VIRTUAL_WIDTH, 54);

  // Upward-drifting glowing ember sparks swirling across the twilight sky
  for (let i = 0; i < 36; i++) {
    const ex = ((i * 43 - cameraX * 0.2 + Math.sin(time * 1.9 + i) * 24) % VIRTUAL_WIDTH + VIRTUAL_WIDTH) % VIRTUAL_WIDTH;
    const ey = VIRTUAL_HEIGHT - ((time * (18 + (i % 5) * 6) + i * 25) % (VIRTUAL_HEIGHT + 24));
    const bright = i % 3 === 0;
    px(ctx, ex, ey, bright ? 2 : 1, bright ? 2 : 1, bright ? '#fde047' : i % 2 === 0 ? '#f97316' : '#9a3412');
  }
  ctx.restore();
}

function drawAct2Zone4Architecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  cameraY: number,
  time: number,
  state: RenderContextState,
) {
  const floorY = ACT2_Z4_FLOOR_Y;
  const lowerY = ACT2_Z4_LOWER_FLOOR_Y;
  const viewLeft = cameraX - 180;
  const viewRight = cameraX + VIRTUAL_WIDTH + 180;

  // 0. Fiery Abyssal Glow rising from chasm depths below the lower caverns & shafts!
  const chasmGlow = ctx.createLinearGradient(0, lowerY + 12, 0, lowerY + 95);
  chasmGlow.addColorStop(0, 'rgba(124, 29, 13, 0)');
  chasmGlow.addColorStop(0.55, 'rgba(220, 62, 16, 0.35)');
  chasmGlow.addColorStop(1, 'rgba(251, 146, 60, 0.62)');
  ctx.fillStyle = chasmGlow;
  ctx.fillRect(viewLeft, lowerY + 12, viewRight - viewLeft, 85);

  // 1. Subterranean Ember Root Caverns Backdrop (under Stage 1, Stage 2, and Stage 3!)
  const cavernRanges = [
    { minX: 1060, maxX: 1960 },
    { minX: 3000, maxX: 3780 },
    { minX: 5340, maxX: 6480 },
  ];
  for (const cr of cavernRanges) {
    if (viewRight > cr.minX - 60 && viewLeft < cr.maxX + 60) {
      const cavX = Math.max(cr.minX, viewLeft);
      const cavW = Math.min(cr.maxX, viewRight) - cavX;
      if (cavW > 0) {
        px(ctx, cavX, floorY, cavW, lowerY - floorY + 50, '#120807');
        ctx.save();
        ctx.strokeStyle = '#381e15';
        ctx.lineWidth = 6;
        for (let rx = cr.minX + 40; rx <= cr.maxX - 40; rx += 125) {
          if (rx < viewLeft - 90 || rx > viewRight + 90) continue;
          ctx.beginPath();
          ctx.moveTo(rx, floorY + 4);
          ctx.quadraticCurveTo(rx + 42, floorY + 40, rx + 88, lowerY);
          ctx.stroke();
          px(ctx, rx + 24, floorY + 20, 4, 2, '#ea580c');
          px(ctx, rx + 54, floorY + 38, 3, 2, '#fb923c');
        }
        ctx.restore();
      }
    }
  }

  // 2. Grounded Giant Twisted Banyan & Kapok Trunks anchoring Upper Tier canopy bridges
  const anchorTrunks = [
    420, 740, 1080, 1380, 1680, 1980,
    2480, 2940, 3440,
    4720, 5120, 5580, 6160, 6680,
    7020, 7380, 8260,
  ];
  for (const tx of anchorTrunks) {
    if (tx < viewLeft - 80 || tx > viewRight + 80) continue;
    const trunkW = 34 + ((tx * 17) % 16);
    const baseBottom =
      (tx >= 1100 && tx <= 1900) || (tx >= 3040 && tx <= 3720) || (tx >= 5380 && tx <= 6420)
        ? lowerY
        : floorY;
    ctx.save();
    ctx.fillStyle = '#1e110d';
    ctx.beginPath();
    ctx.moveTo(tx - trunkW * 0.44, -180);
    ctx.lineTo(tx + trunkW * 0.44, -180);
    ctx.quadraticCurveTo(tx + trunkW * 0.56, baseBottom - 62, tx + trunkW * 1.24, baseBottom + 8);
    ctx.lineTo(tx - trunkW * 1.24, baseBottom + 8);
    ctx.quadraticCurveTo(tx - trunkW * 0.56, baseBottom - 62, tx - trunkW * 0.44, -180);
    ctx.closePath();
    ctx.fill();

    // Curved gnarled bark highlights & glowing orange-red ember cracks
    ctx.strokeStyle = '#331d15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tx - trunkW * 0.2, -120);
    ctx.quadraticCurveTo(tx - trunkW * 0.28, baseBottom - 80, tx - trunkW * 0.55, baseBottom + 2);
    ctx.stroke();

    const emberPulse = 0.62 + Math.sin(time * 4.5 + tx * 0.03) * 0.34;
    ctx.strokeStyle = `rgba(234, 88, 12, ${emberPulse.toFixed(2)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(tx - 1, baseBottom - 102);
    ctx.quadraticCurveTo(tx + 4, baseBottom - 76, tx - 3, baseBottom - 44);
    ctx.stroke();
    ctx.strokeStyle = `rgba(254, 240, 138, ${(emberPulse * 0.8).toFixed(2)})`;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Swaying charred hanging vines & tattered ritual lanterns
    ctx.strokeStyle = '#291711';
    ctx.lineWidth = 1.6;
    for (let v = -1; v <= 1; v += 2) {
      const vx = tx + v * Math.round(trunkW * 0.76);
      const sway = Math.sin(time * 2.1 + tx + v) * 4;
      ctx.beginPath();
      ctx.moveTo(vx, 42);
      ctx.quadraticCurveTo(vx + sway, 94, vx + sway * 1.35, 146);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Stage 1 Return Archway + Broken Stone Pillars + Flickering Stone Lanterns + Ruined Guardian Statues
  if (viewLeft < 240 && viewRight > -40) {
    ctx.save();
    ctx.fillStyle = '#2d201d';
    ctx.beginPath();
    ctx.moveTo(22, floorY);
    ctx.lineTo(26, floorY - 78);
    ctx.lineTo(38, floorY - 78);
    ctx.lineTo(40, floorY);
    ctx.moveTo(72, floorY);
    ctx.lineTo(74, floorY - 78);
    ctx.lineTo(86, floorY - 78);
    ctx.lineTo(90, floorY);
    ctx.fill();
    ctx.fillStyle = '#4c362f';
    ctx.beginPath();
    ctx.moveTo(14, floorY - 76);
    ctx.quadraticCurveTo(56, floorY - 94, 98, floorY - 76);
    ctx.lineTo(90, floorY - 70);
    ctx.quadraticCurveTo(56, floorY - 82, 22, floorY - 70);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    drawHalo(ctx, atlas, 'halo_jade', 56, floorY - 34, 1.0, 0.45);
  }

  const stoneLanternXs = [360, 960, 1620, 2240, 2740, 3520, 4660, 5020, 6540, 7220];
  for (const lx of stoneLanternXs) {
    if (lx < viewLeft - 40 || lx > viewRight + 40) continue;
    const flick = 0.7 + Math.sin(time * 11 + lx * 0.1) * 0.25;
    px(ctx, lx - 6, floorY - 4, 12, 4, '#362722');
    px(ctx, lx - 3, floorY - 22, 6, 18, '#4a352e');
    px(ctx, lx - 6, floorY - 32, 12, 10, '#2e201c');
    ctx.save();
    ctx.fillStyle = '#574038';
    ctx.beginPath();
    ctx.moveTo(lx - 9, floorY - 32);
    ctx.quadraticCurveTo(lx, floorY - 41, lx + 9, floorY - 32);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    drawHalo(ctx, atlas, 'halo_gold', lx, floorY - 27, 0.55, flick);
    px(ctx, lx - 2, floorY - 29, 4, 5, '#ea580c');
    px(ctx, lx - 1, floorY - 28, 2, 3, '#fef08a');
  }

  const brokenPillarXs = [680, 1980, 2660, 3360, 3860, 4560, 6820, 7440];
  for (const pxX of brokenPillarXs) {
    if (pxX < viewLeft - 40 || pxX > viewRight + 40) continue;
    const ph = 42 + ((pxX * 13) % 28);
    ctx.save();
    ctx.fillStyle = '#362722';
    ctx.beginPath();
    ctx.moveTo(pxX - 7, floorY);
    ctx.lineTo(pxX - 6, floorY - ph);
    ctx.lineTo(pxX + 1, floorY - ph - 6);
    ctx.lineTo(pxX + 7, floorY - ph + 4);
    ctx.lineTo(pxX + 8, floorY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1f100b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(pxX - 10, floorY);
    ctx.quadraticCurveTo(pxX + 9, floorY - ph * 0.45, pxX - 5, floorY - ph * 0.85);
    ctx.stroke();
    ctx.restore();
  }

  // Ruined mossy stone guardian statues strangled by burnt roots on foreground trails
  const statueXs = [510, 2060, 3840, 5050, 7110];
  for (const sx of statueXs) {
    if (sx < viewLeft - 40 || sx > viewRight + 40) continue;
    ctx.save();
    ctx.fillStyle = '#2e2421';
    ctx.beginPath();
    ctx.moveTo(sx - 10, floorY);
    ctx.lineTo(sx - 8, floorY - 34);
    ctx.quadraticCurveTo(sx, floorY - 46, sx + 8, floorY - 32);
    ctx.lineTo(sx + 10, floorY);
    ctx.closePath();
    ctx.fill();
    px(ctx, sx - 6, floorY - 29, 5, 4, '#3d5234');
    px(ctx, sx + 1, floorY - 18, 4, 5, '#47613d');
    ctx.strokeStyle = '#1c0f0b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(sx - 12, floorY);
    ctx.quadraticCurveTo(sx + 10, floorY - 18, sx - 4, floorY - 36);
    ctx.stroke();
    ctx.restore();
  }

  // Burnt war banners fluttering in smoky wind
  const bannerXs = [580, 1240, 1860, 2320, 3120, 3780, 6960];
  for (const bx of bannerXs) {
    if (bx < viewLeft || bx > viewRight) continue;
    const flutter = Math.sin(time * 5 + bx * 0.04) * 3;
    px(ctx, bx, floorY - 56, 3, 56, '#291812');
    ctx.save();
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.moveTo(bx + 3, floorY - 54);
    ctx.lineTo(bx + 20 + flutter, floorY - 48);
    ctx.lineTo(bx + 15 + flutter * 0.8, floorY - 26);
    ctx.lineTo(bx + 18 + flutter, floorY - 18);
    ctx.lineTo(bx + 3, floorY - 24);
    ctx.closePath();
    ctx.fill();
    px(ctx, bx + 4, floorY - 53, 12, 2, '#b45309');
    ctx.restore();
  }

  // 4. Stage 2 (X: 2100..4600): Ruined Scorched Mountain Shrines with carved stone steps & curved fire-licked eaves
  const shrineBuildings = [
    { x: 2420, w: 230, h: 112 },
    { x: 3080, w: 260, h: 120 },
    { x: 4060, w: 380, h: 132 }, // Chu Xích Viêm's ruined grand shrine hall
  ];
  for (const b of shrineBuildings) {
    if (b.x + b.w < viewLeft || b.x > viewRight) continue;
    px(ctx, b.x - 14, floorY - 6, b.w + 28, 6, '#261a17');
    px(ctx, b.x - 8, floorY - 12, b.w + 16, 6, '#382722');
    px(ctx, b.x - 6, floorY - 12, b.w + 12, 2, '#6e5348');
    const pillarCount = Math.max(3, Math.floor(b.w / 72));
    for (let p = 0; p <= pillarCount; p++) {
      const pxPos = b.x + Math.round((b.w * p) / pillarCount);
      px(ctx, pxPos - 4, floorY - b.h + 24, 8, b.h - 24, '#361a14');
      px(ctx, pxPos - 2, floorY - b.h + 26, 2, b.h - 28, '#5c2b20');
    }
    ctx.save();
    ctx.fillStyle = '#291512';
    ctx.beginPath();
    ctx.moveTo(b.x - 22, floorY - b.h + 26);
    ctx.quadraticCurveTo(b.x + b.w * 0.5, floorY - b.h - 16, b.x + b.w + 22, floorY - b.h + 26);
    ctx.lineTo(b.x + b.w + 10, floorY - b.h + 34);
    ctx.lineTo(b.x - 10, floorY - b.h + 34);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c2410c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(b.x - 18, floorY - b.h + 26);
    ctx.quadraticCurveTo(b.x + b.w * 0.5, floorY - b.h - 12, b.x + b.w + 18, floorY - b.h + 26);
    ctx.stroke();
    ctx.restore();
  }

  // 4B. Người Canh Miếu Hấp Hối (Dying Shrine Keeper NPC at X: 3100, floorY)
  if (ACT2_Z4_SHRINE_KEEPER_X > viewLeft - 80 && ACT2_Z4_SHRINE_KEEPER_X < viewRight + 80) {
    renderShrineKeeperNpcRig(
      ctx,
      ACT2_Z4_SHRINE_KEEPER_X,
      floorY,
      time,
      state.z4ShrineKeeperState === 'completed',
    );
  }

  // 5. Hollowed Giant Ancient Tree Trunk sheltering Lư Hương Thung Lũng Tro (X: 4850)
  if (ACT2_Z4_SHRINE2_X > viewLeft - 120 && ACT2_Z4_SHRINE2_X < viewRight + 120) {
    const hx = ACT2_Z4_SHRINE2_X;
    ctx.save();
    ctx.fillStyle = '#24140f';
    ctx.beginPath();
    ctx.moveTo(hx - 68, floorY + 4);
    ctx.quadraticCurveTo(hx - 54, floorY - 62, hx - 48, floorY - 128);
    ctx.lineTo(hx + 48, floorY - 128);
    ctx.quadraticCurveTo(hx + 54, floorY - 62, hx + 68, floorY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#120806';
    ctx.beginPath();
    ctx.arc(hx, floorY - 38, 34, Math.PI, Math.PI * 2);
    ctx.lineTo(hx + 34, floorY);
    ctx.lineTo(hx - 34, floorY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 5B. Sacred Water-Channel Environmental Puzzle (Mạch Nước Núi at X: 5200) + Tường Lửa Hắc Ám
  if (ACT2_Z4_WATER_WALL_X > viewLeft - 140 && ACT2_Z4_WATER_WALL_X < viewRight + 140) {
    const wx = ACT2_Z4_WATER_CHANNEL_X;
    const wy = ACT2_Z4_WATER_CHANNEL_Y;
    const opened = Boolean(state.z4WaterChannelOpened);

    // Carved mossy stone canopy aqueduct & sluice gate wheel at (5200, 166)
    px(ctx, wx - 22, wy - 20, 44, 20, '#2a2220');
    px(ctx, wx - 18, wy - 22, 36, 4, '#574640');
    px(ctx, wx - 9, wy - 16, 18, 12, opened ? '#0e7490' : '#181414');
    // Spinning/locked wooden sluice wheel
    ctx.save();
    ctx.translate(wx, wy - 12);
    ctx.rotate(opened ? Math.PI * 0.65 : Math.sin(time * 1.4) * 0.08);
    ctx.strokeStyle = opened ? '#38bdf8' : '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.moveTo(-7, 0);
    ctx.lineTo(7, 0);
    ctx.moveTo(0, -7);
    ctx.lineTo(0, 7);
    ctx.stroke();
    ctx.restore();
    if (!opened) {
      drawHalo(ctx, atlas, 'halo_jade', wx, wy - 12, 0.72, 0.7 + Math.sin(time * 4.5) * 0.25);
    }

    if (opened) {
      // Cascading azure-white mountain waterfall pouring down from aqueduct onto the lower treasure bridge!
      const surge = (state.z4WaterfallTimer ?? 0) > 0 ? 1.55 : 1;
      const streamW = Math.round(14 * surge);
      ctx.save();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.56)';
      ctx.fillRect(wx - Math.round(streamW / 2), wy - 4, streamW, floorY - wy + 6);
      ctx.fillStyle = 'rgba(224, 242, 254, 0.78)';
      for (let sy = wy; sy < floorY; sy += 12) {
        const dropOff = (time * 95 + sy) % 12;
        ctx.fillRect(wx - 2, sy + dropOff * 0.5, 4, 6);
      }
      ctx.restore();
      drawHalo(ctx, atlas, 'halo_soul', wx, 200, 1.0, 0.65);
    } else {
      // Impassable Tường Lửa Hắc Ám blocking the treasure bridge (x: 5200, y: 166..204)
      const wallX = ACT2_Z4_WATER_WALL_X;
      const flicker = 0.78 + Math.sin(time * 14) * 0.22;
      drawHalo(ctx, atlas, 'halo_crimson', wallX, 184, 1.5, flicker);
      ctx.save();
      ctx.fillStyle = `rgba(127, 29, 29, ${(0.82 * flicker).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(wallX - 10, 204);
      ctx.quadraticCurveTo(wallX - 14, 178, wallX - 2, 162 - Math.sin(time * 12) * 5);
      ctx.quadraticCurveTo(wallX + 14, 178, wallX + 10, 204);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.moveTo(wallX - 5, 204);
      ctx.quadraticCurveTo(wallX - 6, 182, wallX + 1, 168);
      ctx.quadraticCurveTo(wallX + 6, 182, wallX + 5, 204);
      ctx.closePath();
      ctx.fill();
      px(ctx, wallX - 2, 184, 4, 18, '#fef08a');
      ctx.restore();
    }
  }

  // 5C. Secret Hollow Chamber "Hang Tế Cổ Thụ" (X: 6450..6582) & Burnable Root Wall (Bức Tường Rễ Khô)
  if (ACT2_Z4_BURNABLE_WALL_X > viewLeft - 220 && ACT2_Z4_BURNABLE_WALL_X < viewRight + 220) {
    const wallX = ACT2_Z4_BURNABLE_WALL_X;
    const rearX = ACT2_Z4_HOLLOW_REAR_X;
    const broken = Boolean(state.z4BurnableWallBroken);
    // Hollow ancient trunk cavern shelter (6450..6582) with rear wooden cliff at 6582
    px(ctx, wallX - 6, floorY - 78, rearX - wallX + 26, 78, '#120806');
    px(ctx, rearX - 4, floorY - 92, 24, 96, '#26140e');
    px(ctx, wallX - 8, floorY - 82, rearX - wallX + 28, 12, '#2d1811');
    if (!broken) {
      // Tangled dry root barricade sealing Hang Tế Cổ Thụ
      const hp = state.z4BurnableWallHp ?? 5;
      const crackGlow = hp < 5 ? 0.45 + (5 - hp) * 0.14 : 0.18;
      ctx.save();
      ctx.fillStyle = '#291711';
      ctx.beginPath();
      ctx.moveTo(wallX - 10, floorY);
      ctx.lineTo(wallX - 8, floorY - 70);
      ctx.lineTo(wallX + 8, floorY - 70);
      ctx.lineTo(wallX + 10, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#5c3624';
      ctx.lineWidth = 3;
      for (let r = 0; r < 5; r++) {
        ctx.beginPath();
        ctx.moveTo(wallX - 8 + r * 3, floorY - r * 12);
        ctx.quadraticCurveTo(wallX + 6 - r * 2, floorY - 22 - r * 9, wallX - 5 + r * 3, floorY - 66);
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(249, 115, 22, ${crackGlow.toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wallX - 2, floorY - 8);
      ctx.lineTo(wallX + 3, floorY - 34);
      ctx.lineTo(wallX - 3, floorY - 56);
      ctx.stroke();
      ctx.restore();
    } else {
      // Charred opened root doorway leading into secret chamber
      drawHalo(ctx, atlas, 'halo_amber', wallX, floorY - 34, 0.72, 0.35);
      px(ctx, wallX - 8, floorY - 68, 4, 68, '#1c0f0b');
      px(ctx, wallX + 4, floorY - 68, 4, 68, '#1c0f0b');
    }
  }

  // 5D. Explosive Black-Oil Jars (Chum Dầu Hắc Hỏa)
  if (state.z4OilJars && state.z4OilJars.length > 0) {
    for (const jar of state.z4OilJars) {
      if (jar.x < viewLeft - 40 || jar.x > viewRight + 40) continue;
      if (jar.broken) {
        px(ctx, jar.x - 8, jar.y - 2, 16, 2, '#1f100b');
        px(ctx, jar.x - 6, jar.y - 4, 4, 3, '#4a251a');
        px(ctx, jar.x + 3, jar.y - 3, 4, 2, '#5e2e20');
      } else {
        const shimmer = 0.65 + Math.sin(time * 6 + jar.x * 0.07) * 0.25;
        drawHalo(ctx, atlas, 'halo_crimson', jar.x, jar.y - 10, 0.52, shimmer);
        ctx.save();
        ctx.fillStyle = '#1b0d0b';
        ctx.beginPath();
        ctx.ellipse(jar.x, jar.y - 8, 7.5, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4a2018';
        ctx.beginPath();
        ctx.ellipse(jar.x - 1, jar.y - 9, 5.5, 6.8, 0, 0, Math.PI * 2);
        ctx.fill();
        px(ctx, jar.x - 5, jar.y - 18, 10, 3, '#2d1511');
        px(ctx, jar.x - 3, jar.y - 11, 6, 4, '#dc2626'); // red fire talisman label
        px(ctx, jar.x - 2, jar.y - 10, 4, 2, '#fef08a');
        ctx.restore();
      }
    }
  }

  // 5E. Entangling Root Traps (Bẫy Rễ Âm) along Lower Root Cavern floor
  for (const trap of ACT2_Z4_ROOT_TRAPS) {
    if (trap.x + trap.w < viewLeft || trap.x > viewRight) continue;
    px(ctx, trap.x, trap.y - 2, trap.w, 3, '#1a0a0d');
    ctx.save();
    ctx.strokeStyle = '#3b151e';
    ctx.lineWidth = 1.6;
    for (let rx = trap.x + 6; rx < trap.x + trap.w - 4; rx += 12) {
      const wiggle = Math.sin(time * 4.5 + rx * 0.2) * 1.6;
      ctx.beginPath();
      ctx.moveTo(rx, trap.y);
      ctx.quadraticCurveTo(rx + wiggle, trap.y - 5, rx + 3 - wiggle, trap.y - 7);
      ctx.stroke();
      px(ctx, rx + 1, trap.y - 6, 2, 1, '#f43f5e');
    }
    ctx.restore();
  }

  // 5F. Smoke-telegraphed Falling Burning Branch Warnings during Gió Bão Tro Tàn
  if (state.z4GaleTelegraphs && state.z4GaleTelegraphs.length > 0) {
    for (const tel of state.z4GaleTelegraphs) {
      if (tel.spawned || tel.x < viewLeft - 40 || tel.x > viewRight + 40) continue;
      const warnAlpha = 0.45 + Math.sin(time * 24) * 0.3;
      ctx.save();
      ctx.fillStyle = `rgba(234, 88, 12, ${(0.22 * warnAlpha).toFixed(2)})`;
      ctx.fillRect(tel.x - 6, -30, 12, floorY + 30);
      ctx.strokeStyle = `rgba(254, 240, 138, ${warnAlpha.toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(tel.x, -20);
      ctx.lineTo(tel.x, floorY - 4);
      ctx.stroke();
      px(ctx, tel.x - 8, floorY - 2, 16, 3, '#f97316');
      ctx.restore();
    }
  }

  // 6. Shortcut Charred Tree at X: 4700
  if (ACT2_Z4_SHORTCUT_X > viewLeft - 180 && ACT2_Z4_SHORTCUT_X < viewRight + 180) {
    const sx = ACT2_Z4_SHORTCUT_X;
    const sy = ACT2_Z4_SHORTCUT_Y;
    if (!state.rungThiengShortcutDropped) {
      px(ctx, sx - 6, sy - 88, 12, 88, '#29150e');
      px(ctx, sx - 3, sy - 86, 4, 84, '#4f2c1e');
      const p = 0.65 + Math.sin(time * 7) * 0.35;
      drawHalo(ctx, atlas, 'halo_gold', sx, sy - 14, 0.72, p);
      px(ctx, sx - 5, sy - 16, 10, 3, '#f97316');
      px(ctx, sx - 3, sy - 15, 6, 1, '#fef08a');
    } else {
      px(ctx, sx - 7, sy - 14, 14, 14, '#29150e');
      px(ctx, sx - 5, sy - 15, 10, 3, '#9a4a24');
    }
  }

  // 7. Blazing Active Fire & Smoldering Ember Beds (Bãi Than Hồng / Lửa Cháy — stoked taller during Gió Bão Tro Tàn!)
  const galeStoke = (state.z4EmberGaleTimer ?? 0) > 0 ? 1.65 : 1;
  for (const bed of ACT2_Z4_ASH_BEDS) {
    if (bed.x + bed.w < viewLeft || bed.x > viewRight) continue;
    const pulse = 0.72 + Math.sin(time * 6.4 + bed.x * 0.02) * 0.25;
    const heatGrad = ctx.createLinearGradient(0, bed.y - 24 * galeStoke, 0, bed.y + 4);
    heatGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
    heatGrad.addColorStop(1, `rgba(249, 115, 22, ${(0.34 * pulse * Math.min(1.4, galeStoke)).toFixed(2)})`);
    ctx.fillStyle = heatGrad;
    ctx.fillRect(bed.x, bed.y - 24 * galeStoke, bed.w, 28 * galeStoke);

    px(ctx, bed.x, bed.y - 3, bed.w, 6, '#3b120c');
    px(ctx, bed.x + 2, bed.y - 2, bed.w - 4, 4, '#b91c1c');
    ctx.save();
    for (let gx = bed.x + 6; gx < bed.x + bed.w - 6; gx += 12) {
      const gw = 6 + ((gx * 13) % 4);
      const flameH = (5 + Math.abs(Math.sin(time * 9 + gx * 0.17)) * 7) * galeStoke;
      ctx.fillStyle = `rgba(249, 115, 22, ${pulse.toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(gx, bed.y - 1);
      ctx.lineTo(gx + gw * 0.5, bed.y - 2 - flameH);
      ctx.lineTo(gx + gw, bed.y - 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(gx + 2, bed.y - 3 - Math.round(flameH * 0.45), 2, Math.max(2, Math.round(flameH * 0.45)));
      const sparkY = bed.y - 5 - ((time * 22 * galeStoke + gx) % 24);
      px(ctx, gx + Math.sin(time * 5 + gx) * 3, sparkY, 1, 1, '#fef08a');
    }
    ctx.restore();
  }

  // 8. Stage 4 (X: 6800..8400): Cổ Mộc Tế Đàn — Colossal Sacred Banyan Arena Backdrop & Phase 2 Thorny Canopy Vines!
  if (viewRight > ACT2_Z4_STAGE4_X - 100 && viewLeft < ACT2_Z4_WIDTH + 100) {
    const altarCenterX = 7860;
    ctx.save();
    ctx.fillStyle = '#180c0b';
    ctx.beginPath();
    ctx.moveTo(altarCenterX - 150, floorY + 8);
    ctx.quadraticCurveTo(altarCenterX - 95, floorY - 95, altarCenterX - 110, -140);
    ctx.lineTo(altarCenterX + 110, -140);
    ctx.quadraticCurveTo(altarCenterX + 95, floorY - 95, altarCenterX + 150, floorY + 8);
    ctx.closePath();
    ctx.fill();
    const sapAlpha = state.mocVuongDefeated ? 0.14 : state.mocVuongPhase2 ? 0.85 : 0.45;
    ctx.strokeStyle = state.mocVuongDefeated
      ? `rgba(110, 231, 183, ${sapAlpha})`
      : `rgba(244, 63, 94, ${sapAlpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(altarCenterX - 16, -60);
    ctx.quadraticCurveTo(altarCenterX - 38, 60, altarCenterX - 12, floorY - 8);
    ctx.moveTo(altarCenterX + 20, -40);
    ctx.quadraticCurveTo(altarCenterX + 42, 70, altarCenterX + 14, floorY - 8);
    ctx.stroke();

    if (state.mocVuongPhase2 && !state.mocVuongDefeated) {
      for (let vx = ACT2_Z4_ARENA_LEFT_X + 60; vx < ACT2_Z4_ARENA_RIGHT_X - 40; vx += 95) {
        const sway = Math.sin(time * 4.2 + vx * 0.03) * 8;
        ctx.strokeStyle = '#3b1812';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(vx, -20);
        ctx.quadraticCurveTo(vx + sway, 46, vx + sway * 1.4, 96);
        ctx.stroke();
        px(ctx, vx + sway * 0.8 - 2, 54, 4, 3, '#f97316');
        px(ctx, vx + sway * 1.2 - 1, 86, 3, 3, '#fef08a');
      }
    }
    ctx.restore();

    const gx = ACT2_Z4_EXIT_GATE_X;
    if (gx > viewLeft - 90 && gx < viewRight + 90) {
      for (let st = 0; st < 5; st++) {
        px(ctx, gx - 26 + st * 8, floorY - (st + 1) * 6, 48 - st * 6, 6, '#3b2b26');
        px(ctx, gx - 26 + st * 8, floorY - (st + 1) * 6, 48 - st * 6, 1, '#785e52');
      }
      px(ctx, gx - 8, floorY - 108, 12, 84, '#2d201d');
      px(ctx, gx + 24, floorY - 108, 12, 84, '#2d201d');
      px(ctx, gx - 16, floorY - 118, 60, 12, '#4a342e');
      px(ctx, gx - 12, floorY - 124, 52, 6, '#785e52');
      if (state.mocVuongDefeated) {
        drawHalo(ctx, atlas, 'halo_gold', gx + 14, floorY - 58, 1.35, 0.72 + Math.sin(time * 3.5) * 0.2);
      }
    }
  }

  // 9. Blazing Ember Fog Gates for Mini-Boss Chu Xích Viêm (3900 / 4600) & Major Boss Mộc Vương (7300)
  const drawEmberFogGate = (fgX: number) => {
    if (fgX < viewLeft - 30 || fgX > viewRight + 30) return;
    const pulse = 0.68 + Math.sin(time * 6) * 0.24;
    const fogGrad = ctx.createLinearGradient(fgX - 14, 0, fgX + 14, 0);
    fogGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
    fogGrad.addColorStop(0.5, `rgba(251, 146, 60, ${(0.78 * pulse).toFixed(2)})`);
    fogGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(fgX - 14, -40, 28, floorY + 40);
  };
  if (state.chuXichViemFogGatesActive) {
    drawEmberFogGate(ACT2_Z4_MINIBOSS_LEFT_X);
    drawEmberFogGate(ACT2_Z4_MINIBOSS_RIGHT_X);
  }
  if (state.mocVuongFogGatesActive) {
    drawEmberFogGate(ACT2_Z4_ARENA_LEFT_X);
  }

  // 9B. SECRET ENTRANCE TO SUB-AREA 4B (X: 5400, Lower Tier Y = 320): Cracked Ancient Stone Wall & Broken Guardian Statue
  if (ACT2_Z4_TOMB_ENTRANCE_X > viewLeft - 140 && ACT2_Z4_TOMB_ENTRANCE_X < viewRight + 140) {
    const tx = ACT2_Z4_TOMB_ENTRANCE_X;
    const ty = ACT2_Z4_LOWER_FLOOR_Y;
    const wallOpen = Boolean(state.z4TombWallBroken);
    // Broken moss-scorched stone warrior statue guarding the entrance on the left
    px(ctx, tx - 38, ty - 28, 14, 28, '#3b2e2a');
    px(ctx, tx - 36, ty - 34, 10, 7, '#574640');
    px(ctx, tx - 40, ty - 4, 18, 4, '#241a18');
    // Fallen stone head beside plinth
    px(ctx, tx - 22, ty - 6, 7, 6, '#574640');

    if (!wallOpen) {
      // Cracked Ancient Laterite & Stone Seal Wall (Tường Đá Cổ Bị Nứt)
      px(ctx, tx - 18, ty - 56, 36, 56, '#2b1b18');
      px(ctx, tx - 15, ty - 52, 30, 48, '#4a2c24');
      // Laterite brick seams
      for (let row = 0; row < 5; row++) {
        px(ctx, tx - 15, ty - 46 + row * 9, 30, 1, '#1f1210');
      }
      // Glowing crimson-amber fissure lines hinting it can be blasted open!
      const glow = 0.55 + Math.sin(time * 5.2) * 0.3;
      ctx.save();
      ctx.strokeStyle = `rgba(251, 146, 60, ${glow.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx - 4, ty - 48);
      ctx.lineTo(tx + 3, ty - 32);
      ctx.lineTo(tx - 5, ty - 18);
      ctx.lineTo(tx + 4, ty - 4);
      ctx.stroke();
      ctx.restore();
      drawHalo(ctx, atlas, 'halo_crimson', tx, ty - 26, 0.72, glow * 0.6);
    } else {
      // Blasted-open ancient royal tomb archway & descending glowing stairs!
      px(ctx, tx - 22, ty - 58, 44, 58, '#1a0e0c');
      px(ctx, tx - 16, ty - 50, 32, 50, '#0a0505');
      // Glowing subterranean steps & warm bronze brazier light pouring from within
      for (let st = 0; st < 4; st++) {
        px(ctx, tx - 12 + st * 2, ty - 6 - st * 4, 24 - st * 4, 3, '#6e3b2e');
      }
      drawHalo(ctx, atlas, 'halo_amber', tx, ty - 26, 1.15, 0.72 + Math.sin(time * 4.5) * 0.16);
    }
  }

  // 9C. SIDE QUEST 1 NPC: Nữ Đạo Sĩ Lạc Đường – Bảo Quyên (X: 1650, Upper Temple Roof Y = 164)
  if (
    state.z4BaoQuyenState !== 'completed' &&
    ACT2_Z4_BAO_QUYEN_X > viewLeft - 90 &&
    ACT2_Z4_BAO_QUYEN_X < viewRight + 90
  ) {
    const bx = ACT2_Z4_BAO_QUYEN_X;
    const by = ACT2_Z4_BAO_QUYEN_Y;
    // Ruined curved roof-ridge tiles framing her shelter
    px(ctx, bx - 22, by - 26, 4, 26, '#3b241d');
    px(ctx, bx + 18, by - 22, 4, 22, '#3b241d');
    px(ctx, bx - 26, by - 28, 50, 5, '#5c3328');
    drawHalo(ctx, atlas, 'halo_soul', bx, by - 18, 0.85, 0.55 + Math.sin(time * 3.4) * 0.14);
    renderBaoQuyenNpcRig(ctx, bx, by, time, -1, false);
    // Floating quest emblem (! or ?)
    const bob = Math.round(Math.sin(time * 3.2) * 1.5);
    const sym = state.z4HasKhacMinhRelics ? '?' : state.z4BaoQuyenState === 'not_started' ? '!' : '';
    if (sym) {
      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090608';
      ctx.fillText(sym, bx + 1, by - 40 + bob);
      ctx.fillStyle = state.z4HasKhacMinhRelics ? '#38bdf8' : '#fde047';
      ctx.fillText(sym, bx, by - 41 + bob);
    }
  }

  // 9D. SIDE QUEST 2: 3 Cracked Bronze Bells (Chuông Đồng Cổ Bị Nứt) across Zone 4 tiers
  const bellsCleared = state.z4BellsCleared ?? [false, false, false];
  for (const bell of ACT2_Z4_BELL_LOCATIONS) {
    if (bell.x < viewLeft - 70 || bell.x > viewRight + 70) continue;
    const cleared = Boolean(bellsCleared[bell.index]);
    const bx = bell.x;
    const by = bell.y;
    // Charred wooden timber bell frame
    px(ctx, bx - 14, by - 42, 4, 42, '#2d1a14');
    px(ctx, bx + 10, by - 42, 4, 42, '#2d1a14');
    px(ctx, bx - 18, by - 45, 36, 5, '#4f2c1f');
    px(ctx, bx - 1, by - 40, 2, 7, '#a86324'); // iron chain
    // Hanging cracked ancient bronze temple bell (sways subtly)
    const sway = Math.round(Math.sin(time * (cleared ? 1.5 : 3.2) + bell.index * 1.7) * (cleared ? 0.5 : 1.3));
    const bellCx = bx + sway;
    const bellTop = by - 33;
    px(ctx, bellCx - 6, bellTop, 12, 4, cleared ? '#3b5c58' : '#855828');
    px(ctx, bellCx - 8, bellTop + 4, 16, 11, cleared ? '#2b4544' : '#a86f2c');
    px(ctx, bellCx - 10, bellTop + 15, 20, 5, cleared ? '#426b68' : '#d49a3f');
    // Jagged dark crack on bell body
    px(ctx, bellCx + 1, bellTop + 5, 2, 5, '#120a08');
    px(ctx, bellCx + 2, bellTop + 10, 2, 6, '#120a08');
    if (!cleared) {
      drawHalo(ctx, atlas, 'halo_soul', bellCx, bellTop + 10, 0.92, 0.58 + Math.sin(time * 4.5 + bell.index) * 0.22);
    } else {
      drawHalo(ctx, atlas, 'halo_jade', bellCx, bellTop + 10, 0.55, 0.35);
    }
  }

  // 9E. Ghostly Salute Memorial Altar before Cổ Mộc Tế Đàn (X: 6900, Y = 236)
  if (ACT2_Z4_BELL_ALTAR_X > viewLeft - 120 && ACT2_Z4_BELL_ALTAR_X < viewRight + 120) {
    const ax = ACT2_Z4_BELL_ALTAR_X;
    const ay = floorY;
    const allCleared = Boolean(bellsCleared[0] && bellsCleared[1] && bellsCleared[2]);
    // Carved stone imperial memorial stele & offering plinth
    px(ctx, ax - 18, ay - 8, 36, 8, '#362722');
    px(ctx, ax - 11, ay - 36, 22, 28, '#4f3a32');
    px(ctx, ax - 13, ay - 40, 26, 5, '#6b4f44');
    // 3 small bronze bell-seal runes lit up as each bell is cleared
    for (let bi = 0; bi < 3; bi++) {
      px(ctx, ax - 7 + bi * 6, ay - 26, 3, 4, bellsCleared[bi] ? '#38bdf8' : '#261a17');
    }
    if (allCleared) {
      const shimmer = 0.65 + Math.sin(time * 4.2) * 0.22;
      drawHalo(ctx, atlas, 'halo_soul', ax, ay - 24, state.z4BellRewardClaimed ? 0.8 : 1.35, shimmer);
      if (!state.z4BellRewardClaimed) {
        // 3 translucent ghostly imperial warriors manifesting in a solemn sword salute!
        ctx.save();
        ctx.globalAlpha = 0.62 + Math.sin(time * 3.5) * 0.14;
        for (const gxOff of [-32, 32]) {
          const sx = ax + gxOff;
          const hover = Math.round(Math.sin(time * 2.8 + gxOff) * 2);
          px(ctx, sx - 4, ay - 28 + hover, 8, 18, '#22d3ee');
          px(ctx, sx - 3, ay - 34 + hover, 6, 6, '#a5f3fc');
          px(ctx, sx - 5, ay - 35 + hover, 10, 2, '#67e8f9'); // imperial helm brim
          // Saluting vertical spectral sword held before chest
          px(ctx, sx + (gxOff < 0 ? 4 : -5), ay - 40 + hover, 2, 24, '#ecfeff');
        }
        ctx.restore();
      }
    }
  }

  // 10. Zone 4 Lư Hương Chấp Niệm (3 Shrines: Bìa Rừng Cháy, Thung Lũng Tro, and post-boss Rừng Thiêng)
  drawShrineAt(
    ctx,
    atlas,
    ACT2_Z4_SHRINE1_X,
    floorY,
    Boolean(state.shrineBiaRungChayLit),
    state.shrineBiaRungChayWaveTimer ?? 0,
    time,
  );
  drawShrineAt(
    ctx,
    atlas,
    ACT2_Z4_SHRINE2_X,
    floorY,
    Boolean(state.shrineThungLungTroLit),
    state.shrineThungLungTroWaveTimer ?? 0,
    time,
  );
  if (state.mocVuongDefeated) {
    const emergeRem = state.shrineEmergeTimers?.rung_thieng ?? 0;
    const emergeProg = emergeRem > 0 ? Math.max(0, Math.min(1, 1 - emergeRem / 1.15)) : 1;
    drawShrineAt(
      ctx,
      atlas,
      ACT2_Z4_SHRINE3_X,
      floorY,
      Boolean(state.shrineRungThiengLit),
      state.shrineRungThiengWaveTimer ?? 0,
      time,
      emergeProg,
    );
  }
  void ACT2_Z4_NGOC_BOI_X;
  void cameraY;
}

// =========================================================================
// ACT 2 SECRET SUB-AREA 4B: MỘ CỔ TƯỚNG QUÂN – HẦM TRO NGÀN NĂM (X: 0 - 3400)
// Underground Laterite-Brick & Charred Stone Royal Tomb with Battle Reliefs
// =========================================================================

function drawMoCoSkyAndParallax(
  ctx: CanvasRenderingContext2D,
  _atlas: SpriteAtlas,
  cameraX: number,
  _cameraY: number,
  time: number,
) {
  // Deep subterranean vault gradient warmed by subterranean coal braziers
  const bg = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  bg.addColorStop(0, '#0c0607');
  bg.addColorStop(0.45, '#1a0d0b');
  bg.addColorStop(1, '#26130e');
  ctx.fillStyle = bg;
  ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

  // Distant vaulted laterite-brick tomb arches (0.35x parallax)
  const offset = -(cameraX * 0.35) % 120;
  for (let ax = offset - 120; ax < VIRTUAL_WIDTH + 120; ax += 120) {
    px(ctx, ax, 0, 16, VIRTUAL_HEIGHT, '#140908');
    px(ctx, ax + 16, 0, 104, 26, '#140908');
    // Subtle crimson brazier bounce light on brick arches
    px(ctx, ax + 14, 24, 2, 180, '#361a14');
  }

  // Drifting warm subterranean ash motes
  for (let i = 0; i < 18; i++) {
    const mx = (((i * 67 + time * (8 + (i % 4) * 3)) % (VIRTUAL_WIDTH + 32)) + (VIRTUAL_WIDTH + 32)) % (VIRTUAL_WIDTH + 32) - 16;
    const my = (((i * 43 - time * (6 + (i % 3) * 4)) % (VIRTUAL_HEIGHT + 24)) + (VIRTUAL_HEIGHT + 24)) % (VIRTUAL_HEIGHT + 24) - 12;
    px(ctx, mx, my, i % 4 === 0 ? 2 : 1, 1, i % 3 === 0 ? '#fb923c' : '#a88a7d');
  }
}

function drawMoCoArchitecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  _cameraY: number,
  time: number,
  state: RenderContextState,
) {
  const viewLeft = cameraX - 80;
  const viewRight = cameraX + VIRTUAL_WIDTH + 80;
  const floorY = MO_CO_FLOOR_Y;

  // 1. Subterranean Laterite-Brick Masonry Wall, Vaulted Ceiling & Ancient Đại Việt Battle Reliefs
  const startWall = Math.max(0, Math.floor(viewLeft / 160) * 160);
  const endWall = Math.min(MO_CO_WIDTH, viewRight + 160);
  for (let wx = startWall; wx < endWall; wx += 160) {
    // Laterite brick vault pillars
    px(ctx, wx, -40, 22, floorY + 40, '#291512');
    px(ctx, wx + 3, -40, 6, floorY + 40, '#45231d');
    px(ctx, wx - 4, 26, 30, 10, '#592e25');
    // Vaulted ceiling beam
    px(ctx, wx, -40, 160, 48, '#170b0a');
    px(ctx, wx, 6, 160, 4, '#3d201b');

    // Carved stone Đại Việt battle relief panel between pillars
    const rx = wx + 38;
    const ry = floorY - 128;
    px(ctx, rx, ry, 104, 62, '#241311');
    px(ctx, rx + 2, ry + 2, 100, 58, '#361d18');
    // Relief silhouettes: war elephants, crossed spears, bronze drum sun emblem
    px(ctx, rx + 44, ry + 12, 16, 16, '#4d2b22');
    px(ctx, rx + 47, ry + 15, 10, 10, '#6e3d2e');
    for (let sp = 0; sp < 4; sp++) {
      px(ctx, rx + 12 + sp * 22, ry + 34, 2, 22, '#5e3529');
      px(ctx, rx + 10 + sp * 22, ry + 30, 6, 5, '#784435');
    }

    // Glowing bronze standing brazier beside each tomb pillar
    const bzX = wx + 30;
    px(ctx, bzX - 5, floorY - 26, 10, 26, '#3b241c');
    px(ctx, bzX - 8, floorY - 30, 16, 6, '#7c3f1d');
    const fl = 0.78 + Math.sin(time * 9 + wx * 0.05) * 0.22;
    px(ctx, bzX - 5, floorY - 36, 10, 7, '#ea580c');
    px(ctx, bzX - 3, floorY - 40, 6, 6, '#fde047');
    drawHalo(ctx, atlas, 'halo_amber', bzX, floorY - 34, 1.35, fl);
  }

  // 2. Exit Stairway back to Rừng Thiêng Cháy Rụi (X: MO_CO_RETURN_X = 115)
  if (MO_CO_RETURN_X > viewLeft - 90 && MO_CO_RETURN_X < viewRight + 90) {
    const rx = MO_CO_RETURN_X;
    px(ctx, rx - 24, floorY - 68, 48, 68, '#1a0c0a');
    px(ctx, rx - 18, floorY - 60, 36, 60, '#0d0606');
    for (let st = 0; st < 6; st++) {
      px(ctx, rx - 16 + st * 2, floorY - 6 - st * 8, 32 - st * 4, 5, '#5e3227');
    }
    drawHalo(ctx, atlas, 'halo_gold', rx, floorY - 38, 1.05, 0.58 + Math.sin(time * 3.2) * 0.16);
  }

  // 3. Wall-Mounted Fire-Crossbow Traps (Nỏ Lửa Cơ Quan)
  for (const trap of MO_CO_CROSSBOW_TRAPS) {
    if (trap.x < viewLeft - 40 || trap.x > viewRight + 40) continue;
    const cycle = (time + trap.phaseOffset) % trap.period;
    const telegraph = cycle > trap.period - 0.55;
    px(ctx, trap.x - 8, trap.y - 8, 16, 16, '#2b1916');
    px(ctx, trap.x - 6, trap.y - 6, 12, 12, '#4d2b22');
    // Bronze lion-mouth crossbow nozzle
    px(ctx, trap.x + trap.facing * 5 - 3, trap.y - 3, 6, 6, '#b45309');
    if (telegraph) {
      drawHalo(ctx, atlas, 'halo_crimson', trap.x + trap.facing * 7, trap.y, 0.62, 0.9);
      px(ctx, trap.x + trap.facing * 6 - 1, trap.y - 1, 3, 3, '#fef08a');
    }
  }

  // 4. Side Quest 1 Objective: Solemn Pixel-Art Remains of Senior Brother Đạo Sĩ Khắc Minh (X: 2250)
  if (MO_CO_KHAC_MINH_X > viewLeft - 95 && MO_CO_KHAC_MINH_X < viewRight + 95) {
    drawKhacMinhRemains(
      ctx,
      MO_CO_KHAC_MINH_X,
      floorY,
      time,
      Boolean(state.z4HasKhacMinhRelics || state.z4BaoQuyenState === 'completed'),
    );
  }

  // 5. Boss Arena Imperial General's Sarcophagus & Dragon Banners (X: 2500 - 3300)
  if (viewRight > MO_CO_ARENA_LEFT_X - 80 && viewLeft < MO_CO_ARENA_RIGHT_X + 80) {
    const tombCx = 2960;
    // Raised stone royal dais & carved obsidian-bronze general's sarcophagus
    px(ctx, tombCx - 76, floorY - 18, 152, 18, '#2b1815');
    px(ctx, tombCx - 64, floorY - 28, 128, 10, '#472720');
    px(ctx, tombCx - 48, floorY - 52, 96, 24, '#1f1211');
    px(ctx, tombCx - 44, floorY - 56, 88, 6, '#9a5228');
    px(ctx, tombCx - 38, floorY - 46, 76, 12, '#38201b');
    px(ctx, tombCx - 16, floorY - 43, 32, 6, '#d97706'); // gilded imperial crest
    // Towering crimson-tattered banners flanking sarcophagus
    for (const bx of [tombCx - 98, tombCx + 98]) {
      px(ctx, bx - 2, floorY - 122, 4, 122, '#472720');
      px(ctx, bx - 10, floorY - 118, 20, 44, '#6b1717');
      px(ctx, bx - 6, floorY - 106, 12, 16, '#b45309');
    }
  }

  // 6. Boss Arena Fog Gate (X: MO_CO_ARENA_LEFT_X = 2500)
  if (state.lyThietYFogGatesActive && MO_CO_ARENA_LEFT_X > viewLeft - 30 && MO_CO_ARENA_LEFT_X < viewRight + 30) {
    const pulse = 0.68 + Math.sin(time * 6.5) * 0.24;
    const fogGrad = ctx.createLinearGradient(MO_CO_ARENA_LEFT_X - 14, 0, MO_CO_ARENA_LEFT_X + 14, 0);
    fogGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
    fogGrad.addColorStop(0.5, `rgba(251, 146, 60, ${(0.82 * pulse).toFixed(2)})`);
    fogGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(MO_CO_ARENA_LEFT_X - 14, -40, 28, floorY + 40);
  }

  // 7. Emerging Lư Hương Mộ Cổ (spawns after defeating Hắc Giáp Cấm Vệ – Lý Thiết Y)
  if (state.lyThietYDefeated) {
    const emergeRem = state.shrineEmergeTimers?.mo_co_tuong_quan ?? 0;
    const emergeProg = emergeRem > 0 ? Math.max(0, Math.min(1, 1 - emergeRem / 1.15)) : 1;
    drawShrineAt(
      ctx,
      atlas,
      MO_CO_SHRINE_X,
      floorY,
      Boolean(state.shrineMoCoLit),
      state.shrineMoCoWaveTimer ?? 0,
      time,
      emergeProg,
    );
  }
}

function drawZone5InteractBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label: string,
  accentHex = '#e8b954',
) {
  const bx = Math.round(x - 10);
  const by = Math.round(y);
  px(ctx, bx - 1, by - 1, 22, 12, '#0a0608');
  px(ctx, bx, by, 20, 10, '#161b26');
  px(ctx, bx, by, 20, 1, accentHex);
  px(ctx, bx, by + 9, 20, 1, '#5b4b32');
  ctx.font = 'bold 7px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff3d1';
  ctx.fillText(label, Math.round(x), by + 7.5);
}

function drawZone5Architecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  _cameraY: number,
  time: number,
  state: RenderContextState,
) {
  const viewLeft = cameraX - 80;
  const viewRight = cameraX + VIRTUAL_WIDTH + 80;
  const pxCenter = state.player.x + state.player.w * 0.5;
  const shortcutUnlocked = Boolean(state.z5ShortcutUnlocked);

  // 1. Lư Hương Chân Dốc Tản Viên (X: 360) & Lư Hương Thềm Cổ Điện (X: 10660)
  if (ACT2_Z5_SHRINE1_X > viewLeft && ACT2_Z5_SHRINE1_X < viewRight) {
    drawShrineAt(
      ctx,
      atlas,
      ACT2_Z5_SHRINE1_X,
      ACT2_Z5_FOOT_Y,
      Boolean(state.shrineChanDocTanVienLit),
      state.shrineChanDocTanVienWaveTimer ?? 0,
      time,
    );
  }
  if (ACT2_Z5_SHRINE2_X > viewLeft && ACT2_Z5_SHRINE2_X < viewRight) {
    drawShrineAt(
      ctx,
      atlas,
      ACT2_Z5_SHRINE2_X,
      ACT2_Z5_SHRINE2_Y,
      Boolean(state.shrineThemCoDienLit),
      state.shrineThemCoDienWaveTimer ?? 0,
      time,
    );
  }

  // 2. Bia Đá Ký Ức (X: 7420)
  if (ACT2_Z5_BIA_DA_X > viewLeft && ACT2_Z5_BIA_DA_X < viewRight) {
    const by = getAct2Z5BaseY(ACT2_Z5_BIA_DA_X);
    drawHalo(ctx, atlas, 'halo_jade', ACT2_Z5_BIA_DA_X, by - 24, 0.95, 0.72 + Math.sin(time * 3.4) * 0.2);
    if (Math.abs(pxCenter - ACT2_Z5_BIA_DA_X) < 56) {
      drawZone5InteractBadge(ctx, ACT2_Z5_BIA_DA_X, by - 58, '[E]', '#6ee7b7');
    }
  }

  // 3. Cổng Tắt (X: 520 <-> X: 9240)
  for (const gateX of [ACT2_Z5_SHORTCUT_RETURN_X, ACT2_Z5_SHORTCUT_GATE_X]) {
    if (gateX <= viewLeft || gateX >= viewRight) continue;
    const gy = getAct2Z5BaseY(gateX);
    if (shortcutUnlocked) {
      drawHalo(ctx, atlas, 'halo_buff_blue', gateX, gy - 26, 1.1, 0.78 + Math.sin(time * 4.5) * 0.2);
      px(ctx, gateX - 8, gy - 38, 16, 32, 'rgba(34, 211, 238, 0.22)');
      px(ctx, gateX - 5, gy - 34, 10, 24, 'rgba(165, 243, 252, 0.38)');
    } else {
      px(ctx, gateX - 8, gy - 36, 16, 2, '#6b21a8');
    }
    if (Math.abs(pxCenter - gateX) < 58) {
      drawZone5InteractBadge(ctx, gateX, gy - 60, '[E]', shortcutUnlocked ? '#67e8f9' : '#c084fc');
    }
  }

  // 4. Hang Linh Mạch Mini-Boss Fog Gates (X: 8120 & X: 8980)
  if (state.hacThachFogGatesActive) {
    for (const fx of [ACT2_Z5_MINIBOSS_LEFT_X, ACT2_Z5_MINIBOSS_RIGHT_X]) {
      if (fx <= viewLeft || fx >= viewRight) continue;
      const pulse = 0.7 + Math.sin(time * 6.5) * 0.22;
      const fogGrad = ctx.createLinearGradient(fx - 12, 0, fx + 12, 0);
      fogGrad.addColorStop(0, 'rgba(126, 34, 206, 0)');
      fogGrad.addColorStop(0.5, `rgba(192, 132, 252, ${(0.82 * pulse).toFixed(2)})`);
      fogGrad.addColorStop(1, 'rgba(126, 34, 206, 0)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(fx - 12, ACT2_Z5_MINIBOSS_Y - 120, 24, 125);
    }
  }

  // 5. Thượng Điện Tế Trời Boss Fog Gate (X: 11340)
  if ((state.sonTinhFogGatesActive || !state.sonTinhDefeated) && ACT2_Z5_FOG_GATE_X > viewLeft && ACT2_Z5_FOG_GATE_X < viewRight) {
    const pulse = 0.68 + Math.sin(time * 5.8) * 0.22;
    const isActiveLock = Boolean(state.sonTinhFogGatesActive);
    const fogGrad = ctx.createLinearGradient(ACT2_Z5_FOG_GATE_X - 14, 0, ACT2_Z5_FOG_GATE_X + 14, 0);
    fogGrad.addColorStop(0, 'rgba(88, 28, 135, 0)');
    fogGrad.addColorStop(
      0.5,
      isActiveLock
        ? `rgba(168, 85, 247, ${(0.88 * pulse).toFixed(2)})`
        : `rgba(216, 180, 254, ${(0.52 * pulse).toFixed(2)})`,
    );
    fogGrad.addColorStop(1, 'rgba(88, 28, 135, 0)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(ACT2_Z5_FOG_GATE_X - 14, ACT2_Z5_SUMMIT_Y - 140, 28, 144);
  }

  // 6. Đường Xuống Thôn Nhỏ Gate (X: 12440)
  if (ACT2_Z5_ACT3_GATE_X > viewLeft && ACT2_Z5_ACT3_GATE_X < viewRight) {
    const gx = ACT2_Z5_ACT3_GATE_X;
    const gy = ACT2_Z5_SUMMIT_Y;
    px(ctx, gx - 20, gy - 68, 5, 68, '#3f3f46');
    px(ctx, gx + 15, gy - 68, 5, 68, '#3f3f46');
    px(ctx, gx - 24, gy - 74, 48, 7, '#78350f');
    px(ctx, gx - 21, gy - 72, 42, 2, '#f59e0b');
    if (state.sonTinhDefeated) {
      drawHalo(ctx, atlas, 'halo_gold', gx, gy - 32, 1.35, 0.8 + Math.sin(time * 4) * 0.2);
      px(ctx, gx - 14, gy - 64, 28, 64, 'rgba(251, 191, 36, 0.22)');
      px(ctx, gx - 9, gy - 58, 18, 58, 'rgba(254, 243, 199, 0.34)');
      if (Math.abs(pxCenter - gx) < 62) {
        drawZone5InteractBadge(ctx, gx, gy - 84, '[E]', '#fde68a');
      }
    } else {
      px(ctx, gx - 15, gy - 64, 30, 64, '#18181b');
      px(ctx, gx - 12, gy - 44, 24, 3, '#7e22ce');
      px(ctx, gx - 12, gy - 24, 24, 3, '#7e22ce');
    }
  }

  // 7. Sơn Tinh Arena Hazards (stonePillars, stoneWallX, st_headwater_vortex)
  const sonTinh = state.enemies.find(
    (en) => en.mapId === 'act2_dinh_tan_vien' && en.type === 'son_tinh' && en.state !== 'dead',
  );
  if (sonTinh) {
    if (sonTinh.stonePillars && sonTinh.stonePillars.length > 0) {
      for (const p of sonTinh.stonePillars) {
        if (p.x < viewLeft || p.x > viewRight) continue;
        const sx = Math.round(p.x);
        const floorY = ACT2_Z5_SUMMIT_Y;
        if (p.telegraph > 0) {
          drawHalo(ctx, atlas, 'halo_crimson', sx, floorY - 3, 1.0, 0.72 + Math.sin(time * 28 + sx) * 0.26);
          px(ctx, sx - 16, floorY - 2, 32, 3, '#a855f7');
          px(ctx, sx - 10, floorY - 3, 20, 2, '#fde68a');
        } else if (p.activeTimer > 0) {
          px(ctx, sx - 10, floorY - 62, 20, 62, '#1e1b2e');
          px(ctx, sx - 7, floorY - 68, 14, 68, '#475569');
          px(ctx, sx - 4, floorY - 72, 8, 6, '#94a3b8');
          px(ctx, sx - 2, floorY - 56, 4, 48, '#a855f7');
        }
      }
    }

    if ((sonTinh.stoneWallTimer ?? 0) > 0 && sonTinh.stoneWallX !== undefined) {
      const wx = Math.round(sonTinh.stoneWallX);
      if (wx > viewLeft && wx < viewRight) {
        const wy = ACT2_Z5_SUMMIT_Y;
        px(ctx, wx - 11, wy - 56, 22, 56, '#1f2937');
        px(ctx, wx - 8, wy - 60, 16, 60, '#4b5563');
        px(ctx, wx - 5, wy - 54, 10, 48, '#64748b');
        px(ctx, wx - 2, wy - 48, 4, 38, '#7e22ce');
        px(ctx, wx - 13, wy - 4, 26, 4, '#334155');
      }
    }

    if (sonTinh.sonTinhPose === 'hover_vortex' || (sonTinh.vortexTimer ?? 0) > 0) {
      const vx = Math.round(sonTinh.x + sonTinh.w * 0.5);
      const vy = Math.round(sonTinh.y + sonTinh.h * 0.5);
      drawHalo(ctx, atlas, 'halo_buff_blue', vx, vy, 1.9, 0.8 + Math.sin(time * 14) * 0.2);
      for (let i = 0; i < 10; i++) {
        const ang = time * 5.6 + (i * Math.PI * 2) / 10;
        const radX = 34 + (i % 3) * 14;
        const radY = 14 + (i % 2) * 8;
        const rx = Math.round(vx + Math.cos(ang) * radX);
        const ry = Math.round(vy + Math.sin(ang) * radY);
        px(ctx, rx - 3, ry - 2, 6, 4, i % 2 === 0 ? '#7e22ce' : '#94a3b8');
        px(ctx, rx - 1, ry - 1, 2, 2, '#e9d5ff');
      }
    }
  }
}

function renderZone5FallbackEnemy(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash',
): number {
  const cx = Math.round(e.x + e.w * 0.5);
  const bottomY = Math.round(e.y + e.h);
  const hitFlash = variant === 'flash';
  const parryFlash = false;
  const f = e.facing;
  const colPrimary = hitFlash ? '#ffffff' : parryFlash ? '#fef08a' : undefined;

  if (e.type === 'thach_binh') {
    const dormant = Boolean(e.ambushHidden);
    drawGroundedShadow(ctx, cx, bottomY + 1, 10, 3, 0.45);
    const hBody = dormant ? 24 : 30;
    px(ctx, cx - 7, bottomY - hBody, 14, hBody, colPrimary ?? '#334155');
    px(ctx, cx - 5, bottomY - hBody + 2, 10, hBody - 4, colPrimary ?? '#64748b');
    px(ctx, cx - 4, bottomY - hBody - 4, 8, 6, colPrimary ?? '#475569');
    if (!dormant) {
      px(ctx, cx + f * 2, bottomY - hBody - 2, 2, 2, '#f59e0b');
      // Heavy stone glaive
      const swingOff = e.state === 'attack' ? f * 9 : f * 6;
      px(ctx, cx + swingOff - 1, bottomY - hBody - 6, 3, 28, '#1e293b');
      px(ctx, cx + swingOff - 2, bottomY - hBody - 10, 5, 7, colPrimary ?? '#94a3b8');
    } else {
      px(ctx, cx - 6, bottomY - 10, 12, 3, '#3f6212');
    }
    return bottomY - hBody - 6;
  }

  if (e.type === 'son_yeu_gio_den') {
    const bob = Math.round(Math.sin(time * 5.2 + e.x * 0.05) * 3);
    const flap = Math.round(Math.sin(time * 13 + e.x * 0.1) * 5);
    drawGroundedShadow(ctx, cx, bottomY + 6, 8, 2, 0.25);
    // Tattered wind-fiend wings
    px(ctx, cx - 13, bottomY - 26 + bob - flap, 8, 9, colPrimary ?? '#312e81');
    px(ctx, cx + 5, bottomY - 26 + bob - flap, 8, 9, colPrimary ?? '#312e81');
    // Body & skull mask
    px(ctx, cx - 5, bottomY - 28 + bob, 10, 18, colPrimary ?? '#18181b');
    px(ctx, cx - 4, bottomY - 34 + bob, 8, 7, colPrimary ?? '#e2e8f0');
    px(ctx, cx + f * 1, bottomY - 31 + bob, 2, 2, '#c084fc');
    return bottomY - 36 + bob;
  }

  if (e.type === 'dao_si_sa_doa') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 9, 3, 0.45);
    px(ctx, cx - 6, bottomY - 26, 12, 26, colPrimary ?? '#1f1b2e');
    px(ctx, cx - 4, bottomY - 24, 8, 20, colPrimary ?? '#3b2d54');
    // Tall Daoist crown & talisman staff
    px(ctx, cx - 4, bottomY - 34, 8, 8, colPrimary ?? '#cbd5e1');
    px(ctx, cx - 3, bottomY - 39, 6, 5, colPrimary ?? '#1e1b4b');
    px(ctx, cx + f * 2, bottomY - 31, 2, 2, '#a855f7');
    px(ctx, cx + f * 7, bottomY - 32, 2, 30, '#78350f');
    px(ctx, cx + f * 6, bottomY - 36, 4, 6, e.state === 'windup' ? '#fde047' : '#a855f7');
    return bottomY - 40;
  }

  if (e.type === 'hac_linh_lang') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 13, 3, 0.45);
    const lunge = e.state === 'attack' ? f * 3 : 0;
    px(ctx, cx - 14 + lunge, bottomY - 18, 28, 11, colPrimary ?? '#18181b');
    px(ctx, cx - 10 + lunge, bottomY - 21, 20, 6, colPrimary ?? '#3f3f46');
    px(ctx, cx + f * 11 + lunge - 4, bottomY - 24, 9, 8, colPrimary ?? '#27272a');
    px(ctx, cx + f * 14 + lunge, bottomY - 21, 2, 2, '#c084fc');
    // Legs
    px(ctx, cx - 11 + lunge, bottomY - 7, 3, 7, '#09090b');
    px(ctx, cx + 8 + lunge, bottomY - 7, 3, 7, '#09090b');
    return bottomY - 25;
  }

  if (e.type === 'hac_thach_dai_tuong') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 18, 4, 0.58);
    if (e.stuckInWallTimer && e.stuckInWallTimer > 0) {
      drawHalo(ctx, atlas, 'halo_gold', cx, bottomY - 48, 1.0, 0.8);
    }
    const kneel = e.state === 'staggered' ? 6 : 0;
    px(ctx, cx - 14, bottomY - 48 + kneel, 28, 48 - kneel, colPrimary ?? '#1e293b');
    px(ctx, cx - 11, bottomY - 45 + kneel, 22, 34 - kneel, colPrimary ?? '#334155');
    // Glowing obsidian chest fissure
    px(ctx, cx - 2, bottomY - 36 + kneel, 4, 14, e.state === 'windup' ? '#fde047' : '#a855f7');
    // Horned stone helm
    px(ctx, cx - 8, bottomY - 58 + kneel, 16, 11, colPrimary ?? '#475569');
    px(ctx, cx - 11, bottomY - 62 + kneel, 3, 7, '#0f172a');
    px(ctx, cx + 8, bottomY - 62 + kneel, 3, 7, '#0f172a');
    px(ctx, cx + f * 3, bottomY - 54 + kneel, 3, 2, '#f97316');
    // Heavy monolith mace
    const swing = e.state === 'attack' ? f * 14 : f * 12;
    px(ctx, cx + swing - 3, bottomY - 52 + kneel, 6, 44, colPrimary ?? '#1f2937');
    px(ctx, cx + swing - 5, bottomY - 56 + kneel, 10, 12, colPrimary ?? '#64748b');
    return bottomY - 62 + kneel;
  }

  if (e.type === 'son_tinh') {
    const pose = e.sonTinhPose;
    const kneelOffset = pose === 'kneel_agony' || pose === 'kneel_lucid' || e.state === 'staggered' ? 12 : 0;
    const isLucid = pose === 'kneel_lucid' || pose === 'dissolve';
    const auraColor = isLucid ? '#f59e0b' : e.phase2Triggered ? '#9333ea' : '#7e22ce';

    if (e.state !== 'dying' && pose !== 'dissolve') {
      drawGroundedShadow(ctx, cx, bottomY + 1, 18, 4, 0.56);
      drawSpectralAura(ctx, cx, bottomY - Math.round(e.h * 0.5), time, {
        radiusX: e.phase2Triggered ? 28 : 22,
        radiusY: Math.round(e.h * 0.52),
        primaryColor: auraColor,
        secondaryColor: isLucid ? '#fde68a' : '#d8b4fe',
        coreColor: '#ffffff',
        particleStyle: e.phase2Triggered ? 'lightning' : 'embers',
        particleCount: e.phase2Triggered ? 7 : 4,
        phase2: Boolean(e.phase2Triggered),
      });
    }

    if (pose === 'dissolve') {
      ctx.save();
      ctx.globalAlpha = 0.55;
      for (let i = 0; i < 8; i++) {
        const py = bottomY - ((time * 42 + i * 9) % 72);
        const pxX = cx + Math.sin(time * 5 + i) * 14;
        px(ctx, pxX - 2, py - 2, 3, 4, i % 2 === 0 ? '#fde68a' : '#a855f7');
      }
      ctx.restore();
    }

    // Royal gilded mountain armor + tattered mountain mantle
    px(ctx, cx - 12, bottomY - 50 + kneelOffset, 24, 50 - kneelOffset, colPrimary ?? '#1e1b4b');
    px(ctx, cx - 10, bottomY - 48 + kneelOffset, 20, 38 - kneelOffset, colPrimary ?? '#78350f');
    px(ctx, cx - 8, bottomY - 44 + kneelOffset, 16, 18, colPrimary ?? '#d97706');
    // Head + plumed Sơn Thánh crown
    px(ctx, cx - 6, bottomY - 60 + kneelOffset, 12, 11, colPrimary ?? '#e2e8f0');
    px(ctx, cx - 7, bottomY - 66 + kneelOffset, 14, 6, colPrimary ?? '#f59e0b');
    px(ctx, cx - 2, bottomY - 72 + kneelOffset, 4, 7, '#dc2626');
    px(ctx, cx + f * 2, bottomY - 56 + kneelOffset, 3, 2, isLucid ? '#fde047' : '#c084fc');
    // Thần Trượng (Divine Mountain Staff)
    const staffX = cx + (pose === 'roar_rise' || e.state === 'attack' ? f * 16 : f * 12);
    px(ctx, staffX - 1, bottomY - 68 + kneelOffset, 3, 64 - kneelOffset, '#78350f');
    px(ctx, staffX - 4, bottomY - 74 + kneelOffset, 9, 8, isLucid ? '#fde68a' : '#a855f7');
    px(ctx, staffX - 2, bottomY - 72 + kneelOffset, 5, 4, '#ffffff');
    return bottomY - 72 + kneelOffset;
  }

  if (e.type === 'tan_quan_hoa_mai') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 9, 3, 0.45);
    px(ctx, cx - 5, bottomY - 25, 10, 25, colPrimary ?? '#334155');
    px(ctx, cx - 4, bottomY - 23, 8, 12, colPrimary ?? '#b91c1c');
    px(ctx, cx - 4, bottomY - 32, 8, 7, colPrimary ?? '#94a3b8');
    px(ctx, cx - 6, bottomY - 34, 12, 3, colPrimary ?? '#1e293b');
    px(ctx, cx + f * 3, bottomY - 19, f * 12, 3, colPrimary ?? '#78350f');
    px(ctx, cx + f * 9, bottomY - 20, f * 8, 2, colPrimary ?? '#475569');
    if ((e.flintSparkTimer ?? 0) > 0 && e.state === 'windup') {
      px(ctx, cx + f * 16, bottomY - 21, 3, 3, '#fde047');
    }
    return bottomY - 35;
  }

  if (e.type === 'thiet_giap_cam_ve') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 11, 3, 0.5);
    px(ctx, cx - 7, bottomY - 30, 14, 30, colPrimary ?? '#334155');
    px(ctx, cx - 5, bottomY - 28, 10, 18, colPrimary ?? '#78350f');
    px(ctx, cx - 4, bottomY - 38, 8, 8, colPrimary ?? '#475569');
    px(ctx, cx - 1, bottomY - 42, 2, 5, '#dc2626');
    const shieldX = cx + (e.shieldBlockActive ? f * 7 : f * 5);
    px(ctx, shieldX - 2, bottomY - 28, 5, 22, colPrimary ?? '#d97706');
    px(ctx, shieldX - 1, bottomY - 26, 3, 18, colPrimary ?? '#fbbf24');
    return bottomY - 42;
  }

  if (e.type === 'phao_thu_sa_doa') {
    drawGroundedShadow(ctx, cx, bottomY + 1, 12, 3, 0.5);
    px(ctx, cx - 8, bottomY - 28, 16, 28, colPrimary ?? '#292524');
    px(ctx, cx - 6, bottomY - 26, 12, 16, colPrimary ?? '#7f1d1d');
    px(ctx, cx - 5, bottomY - 36, 10, 8, colPrimary ?? '#57534e');
    px(ctx, cx + f * 4, bottomY - 24, f * 12, 6, colPrimary ?? '#44403c');
    px(ctx, cx + f * 15, bottomY - 25, 3, 7, e.state === 'windup' ? '#f97316' : '#1c1917');
    return bottomY - 37;
  }

  return bottomY - e.h;
}

function drawAct3Zone1Architecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  time: number,
  state: RenderContextState,
) {
  const viewLeft = cameraX - 90;
  const viewRight = cameraX + VIRTUAL_WIDTH + 90;
  const pxCenter = state.player.x + state.player.w * 0.5;

  // 1. Lư Hương Đầu Thôn (X: 4680)
  if (ACT3_Z1_SHRINE_X > viewLeft && ACT3_Z1_SHRINE_X < viewRight) {
    drawShrineAt(
      ctx,
      atlas,
      ACT3_Z1_SHRINE_X,
      ACT3_Z1_HUB_FLOOR_Y,
      Boolean(state.shrineDauThonLit),
      state.shrineDauThonWaveTimer ?? 0,
      time,
    );
  }

  // 2. Cổng Thành Cổ (Thôn Nhỏ -> Ngoại Vi, X: 5680)
  if (ACT3_Z1_EXIT_GATE_X > viewLeft && ACT3_Z1_EXIT_GATE_X < viewRight) {
    const gx = ACT3_Z1_EXIT_GATE_X;
    const gy = ACT3_Z1_HUB_FLOOR_Y;
    const unlocked = Boolean(state.congThanhCoUnlocked || state.hasCongThanhCoKey);
    px(ctx, gx - 18, gy - 64, 5, 64, '#3f3f46');
    px(ctx, gx + 13, gy - 64, 5, 64, '#3f3f46');
    px(ctx, gx - 22, gy - 70, 44, 7, '#57534e');
    if (unlocked) {
      drawHalo(ctx, atlas, 'halo_gold', gx, gy - 32, 1.2, 0.72 + Math.sin(time * 3.8) * 0.2);
      px(ctx, gx - 12, gy - 60, 24, 60, 'rgba(251, 191, 36, 0.22)');
    } else {
      px(ctx, gx - 13, gy - 60, 26, 60, '#18181b');
      px(ctx, gx - 10, gy - 38, 20, 3, '#dc2626');
      px(ctx, gx - 10, gy - 20, 20, 3, '#dc2626');
    }
    if (Math.abs(pxCenter - gx) < 62) {
      drawZone5InteractBadge(ctx, gx, gy - 82, '[E]', unlocked ? '#fde68a' : '#fca5a5');
    }
  }
}

function drawAct3Zone1Npcs(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  time: number,
  state: RenderContextState,
) {
  const viewLeft = cameraX - 90;
  const viewRight = cameraX + VIRTUAL_WIDTH + 90;
  const pxCenter = state.player.x + state.player.w * 0.5;
  const floorY = ACT3_Z1_HUB_FLOOR_Y;

  // 1. Trưởng Thôn Đức Trí (ACT3_DUC_TRI_X — always faces player, grounded on ACT3_Z1_HUB_FLOOR_Y)
  if (ACT3_DUC_TRI_X > viewLeft && ACT3_DUC_TRI_X < viewRight) {
    const ducTriFacing: 1 | -1 = pxCenter >= ACT3_DUC_TRI_X ? 1 : -1;
    drawHalo(ctx, atlas, 'halo_amber', ACT3_DUC_TRI_X, floorY - 20, 0.78, 0.34 + Math.sin(time * 2.4) * 0.08);
    renderDucTriNpc(ctx, ACT3_DUC_TRI_X, floorY, ducTriFacing, { time });
    if (Math.abs(pxCenter - ACT3_DUC_TRI_X) < 56) {
      drawZone5InteractBadge(ctx, ACT3_DUC_TRI_X, floorY - 46, '[E]', '#fde68a');
    }
  }

  // 2. Lương Y Huy Hoàng (ACT3_HUY_HOANG_X — always faces player, grounded on ACT3_Z1_HUB_FLOOR_Y)
  if (ACT3_HUY_HOANG_X > viewLeft && ACT3_HUY_HOANG_X < viewRight) {
    const huyHoangFacing: 1 | -1 = pxCenter >= ACT3_HUY_HOANG_X ? 1 : -1;
    drawHalo(ctx, atlas, 'halo_jade', ACT3_HUY_HOANG_X, floorY - 20, 0.78, 0.36 + Math.sin(time * 2.7) * 0.08);
    renderHuyHoangNpc(ctx, ACT3_HUY_HOANG_X, floorY, huyHoangFacing, { time });
    if (Math.abs(pxCenter - ACT3_HUY_HOANG_X) < 56) {
      drawZone5InteractBadge(ctx, ACT3_HUY_HOANG_X, floorY - 46, '[E]', '#6ee7b7');
    }
  }

  // 3. Quan Võ Minh Đức (ACT3_MINH_DUC_X — pensive stance from minhDucRig.ts, always faces player)
  if (ACT3_MINH_DUC_X > viewLeft && ACT3_MINH_DUC_X < viewRight) {
    const minhDucFacing: 1 | -1 = pxCenter >= ACT3_MINH_DUC_X ? 1 : -1;
    drawHalo(ctx, atlas, 'halo_amber', ACT3_MINH_DUC_X, floorY - 19, 0.72, 0.28 + Math.sin(time * 2.0) * 0.06);
    drawGroundedShadow(ctx, ACT3_MINH_DUC_X, floorY + 1, 9, 2.5, 0.44);
    renderMinhDucHumanoid(ctx, ACT3_MINH_DUC_X, floorY, minhDucFacing, {
      state: 'pensive',
      time,
    });
    if (Math.abs(pxCenter - ACT3_MINH_DUC_X) < 56) {
      drawZone5InteractBadge(ctx, ACT3_MINH_DUC_X, floorY - 46, '[E]', '#fcd34d');
    }
  }
}

function drawAct3Zone2Architecture(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  cameraX: number,
  time: number,
  state: RenderContextState,
) {
  const viewLeft = cameraX - 90;
  const viewRight = cameraX + VIRTUAL_WIDTH + 90;
  const pxCenter = state.player.x + state.player.w * 0.5;

  // 1. Lư Hương Ngoại Vi Chiến Hào (X: 320) & Lư Hương Pháo Đài Đá Ong (X: 6020)
  if (ACT3_Z2_SHRINE1_X > viewLeft && ACT3_Z2_SHRINE1_X < viewRight) {
    drawShrineAt(
      ctx,
      atlas,
      ACT3_Z2_SHRINE1_X,
      ACT3_Z2_FLOOR_Y,
      Boolean(state.shrineNgoaiViLit),
      state.shrineNgoaiViWaveTimer ?? 0,
      time,
    );
  }
  if (ACT3_Z2_SHRINE2_X > viewLeft && ACT3_Z2_SHRINE2_X < viewRight) {
    drawShrineAt(
      ctx,
      atlas,
      ACT3_Z2_SHRINE2_X,
      ACT3_Z2_FLOOR_Y,
      Boolean(state.shrinePhaoDaiLit),
      state.shrinePhaoDaiWaveTimer ?? 0,
      time,
    );
  }

  // 2. Mini-Boss 1 Fog Gates (Đội Trưởng Hỏa Mai)
  if (state.doiTruongFogGatesActive) {
    for (const fx of [ACT3_Z2_MINIBOSS1_LEFT_X, ACT3_Z2_MINIBOSS1_RIGHT_X]) {
      if (fx <= viewLeft || fx >= viewRight) continue;
      const pulse = 0.72 + Math.sin(time * 6.5) * 0.22;
      const fogGrad = ctx.createLinearGradient(fx - 12, 0, fx + 12, 0);
      fogGrad.addColorStop(0, 'rgba(153, 27, 27, 0)');
      fogGrad.addColorStop(0.5, `rgba(249, 115, 22, ${(0.84 * pulse).toFixed(2)})`);
      fogGrad.addColorStop(1, 'rgba(153, 27, 27, 0)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(fx - 12, ACT3_Z2_FLOOR_Y - 128, 24, 132);
    }
  }

  // 3. Mini-Boss 2 Fog Gates (Thiết Giáp Thủ Thành)
  if (state.thietGiapFogGatesActive) {
    for (const fx of [ACT3_Z2_MINIBOSS2_LEFT_X, ACT3_Z2_MINIBOSS2_RIGHT_X]) {
      if (fx <= viewLeft || fx >= viewRight) continue;
      const pulse = 0.72 + Math.sin(time * 5.8) * 0.22;
      const fogGrad = ctx.createLinearGradient(fx - 14, 0, fx + 14, 0);
      fogGrad.addColorStop(0, 'rgba(120, 53, 15, 0)');
      fogGrad.addColorStop(0.5, `rgba(245, 158, 11, ${(0.85 * pulse).toFixed(2)})`);
      fogGrad.addColorStop(1, 'rgba(120, 53, 15, 0)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(fx - 14, ACT3_Z2_FLOOR_Y - 138, 28, 142);
    }
  }

  // 4. Peaceful Rival Duel prompt for Lê Thanh Hà
  const lth = state.enemies.find(
    (en) => en.mapId === 'act3_ngoai_vi' && en.type === 'le_thanh_ha' && en.state !== 'dead',
  );
  if (lth && !lth.duelSparring) {
    const lthCx = Math.round(lth.x + lth.w * 0.5);
    if (lthCx > viewLeft && lthCx < viewRight) {
      drawHalo(ctx, atlas, 'halo_crimson', lthCx, Math.round(lth.y + lth.h) - 24, 0.85, 0.35 + Math.sin(time * 2.5) * 0.1);
      if (Math.abs(pxCenter - lthCx) < 68) {
        drawZone5InteractBadge(ctx, lthCx, Math.round(lth.y) - 14, '[E]', '#fda4af');
      }
    }
  }

  // 5. Cổng Thành Cổ Loa (X: 9840)
  if (ACT3_Z2_COLOA_GATE_X > viewLeft && ACT3_Z2_COLOA_GATE_X < viewRight) {
    const gx = ACT3_Z2_COLOA_GATE_X;
    const gy = ACT3_Z2_FLOOR_Y;
    const unlocked = Boolean(state.coloaUnlocked || state.thietGiapThuThanhDefeated);
    px(ctx, gx - 22, gy - 76, 6, 76, '#44403c');
    px(ctx, gx + 16, gy - 76, 6, 76, '#44403c');
    px(ctx, gx - 26, gy - 82, 52, 8, '#78350f');
    px(ctx, gx - 20, gy - 80, 40, 3, '#f59e0b');
    if (unlocked) {
      drawHalo(ctx, atlas, 'halo_gold', gx, gy - 36, 1.35, 0.78 + Math.sin(time * 4) * 0.2);
      px(ctx, gx - 16, gy - 72, 32, 72, 'rgba(251, 191, 36, 0.24)');
      px(ctx, gx - 10, gy - 66, 20, 66, 'rgba(254, 243, 199, 0.34)');
    } else {
      px(ctx, gx - 16, gy - 72, 32, 72, '#1c1917');
      px(ctx, gx - 12, gy - 48, 24, 4, '#d97706');
      px(ctx, gx - 12, gy - 26, 24, 4, '#d97706');
    }
    if (Math.abs(pxCenter - gx) < 68) {
      drawZone5InteractBadge(ctx, gx, gy - 92, '[E]', unlocked ? '#fde68a' : '#fca5a5');
    }
  }
}







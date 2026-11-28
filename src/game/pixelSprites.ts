import {
  ACT2_BLACKSMITH_X,
  ACT2_EXIT_GATE_X,
  ACT2_SANCTUARY_START_X,
  ACT2_SHRINE_X,
  ACT2_SPAWN_X,
  ACT2_TAOIST_X,
  ALTAR_X,
  BRIDGE_GATE_X,
  BRIDGE_UPPER_Y,
  CRYPT_FLOOR_Y,
  CRYPT_HEIGHT,
  CRYPT_MUD_ZONES,
  CRYPT_WIDTH,
  DOORWAYS,
  ENEMY_DEATH_COLLAPSE_SEC,
  ENEMY_DEATH_DURATION_SEC,
  FOG_GATE_LEFT_X,
  FOG_GATE_RIGHT_X,
  GATE_X,
  getLanternsForMap,
  getPlatformsForMap,
  GROUND_Y,
  KNIGHT_NPC_X,
  KNIGHT_NPC_Y,
  LAVA_ZONES,
  LIGHTNING_HAZARDS,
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
  renderCungThuRig,
  renderHuyetMaRig,
  renderManhBaRig,
  renderPlayerRig,
  renderQuySaiRig,
  renderVongHonRig,
} from './pixelRigRenderer';
import { BakedSpriteSet, SpriteAtlas } from './spriteBaker';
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
  PlayerState,
  Projectile,
  SkyLightningPillar,
  SoulOrb,
  SpiritLantern,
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
  shrineTanVienLit?: boolean;
  shrineTanVienWaveTimer?: number;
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
  floatingTexts: FloatingText[];
  afterimages: Afterimage[];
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

  if (currentMap === 'main') {
    // 1. 16-bit Underworld Blood-Moon Sky
    if (!cachedSkyGrad) {
      cachedSkyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
      cachedSkyGrad.addColorStop(0, '#070408');
      cachedSkyGrad.addColorStop(0.38, '#150a11');
      cachedSkyGrad.addColorStop(0.72, '#241118');
      cachedSkyGrad.addColorStop(1, '#11090d');
    }
    ctx.fillStyle = cachedSkyGrad;
    ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

    // Pixelated Blood-Moon Eclipse & Drifting Clouds (Parallax 0.04)
    drawBloodMoon(ctx, atlas, cameraX * 0.04, time);

    // 2. Parallax Layer 0 — Jagged Karst Mountains & Curved-Eave Pagoda Silhouettes (0.14)
    drawKarstMountainsAndPagodas(ctx, cameraX * 0.14, time);

    // 3. Parallax Layer 1 — Colossal Diêm La Vương Monumental Sanctuary (0.42) + Broken Temple Columns (0.52)
    drawDiemLaSanctuary(ctx, atlas, cameraX, time);
    drawMidEastAsianPillars(ctx, cameraX, time);

    // 4. Drifting Underworld Mist Band
    drawMistBand(ctx, cameraX * 0.58 + time * 3, time, 188, 'rgba(62, 34, 44, 0.22)');

    // 5. Huyết Hỏa Địa Ngục (Underworld Fire Biome) crimson volcanic glow when deep underground (Y > 1100)!
    if (cameraY > 1100 && cameraX > 9400) {
      const depthAlpha = Math.min(0.85, (cameraY - 1100) / 480);
      ctx.save();
      ctx.fillStyle = `rgba(34, 6, 8, ${(depthAlpha * 0.78).toFixed(2)})`;
      ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);
      // Warm molten magma underglow rising from the abyssal fire river below
      const lavaGlow = ctx.createLinearGradient(0, VIRTUAL_HEIGHT * 0.35, 0, VIRTUAL_HEIGHT);
      lavaGlow.addColorStop(0, 'rgba(120, 14, 18, 0)');
      lavaGlow.addColorStop(0.65, `rgba(175, 32, 16, ${(depthAlpha * 0.28).toFixed(2)})`);
      lavaGlow.addColorStop(1, `rgba(255, 88, 22, ${(depthAlpha * 0.44).toFixed(2)})`);
      ctx.fillStyle = lavaGlow;
      ctx.fillRect(-8, VIRTUAL_HEIGHT * 0.35, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT * 0.7);
      // Rising ambient inferno embers across screen
      for (let i = 0; i < 16; i++) {
        const ex = ((i * 53 + Math.sin(time * 1.4 + i) * 18) % VIRTUAL_WIDTH + VIRTUAL_WIDTH) % VIRTUAL_WIDTH;
        const ey = VIRTUAL_HEIGHT - (((time * (22 + (i % 5) * 6) + i * 37) % (VIRTUAL_HEIGHT + 24)));
        px(ctx, ex, ey, i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1, i % 2 === 0 ? '#ff6a26' : '#ffd25a');
      }
      ctx.restore();
    }
  } else if (currentMap === 'act2_tan_vien') {
    // ACT 2: Warm golden-amber sky above Mount Tản Viên, sunbeams, bamboo groves & banyan silhouettes
    drawAct2SkyAndParallax(ctx, atlas, cameraX, cameraY, time);
  } else if (currentMap === 'watchtower') {
    // Dark vertical Watchtower interior backdrop with slit blood-moon windows
    ctx.fillStyle = '#0a070b';
    ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);
    drawBloodMoon(ctx, atlas, 175, time);
  } else {
    // Claustrophobic subterranean Crypt atmosphere
    ctx.fillStyle = '#07090b';
    ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);
  }

  // --- WORLD SPACE (1.0x cameraX & cameraY) ---
  ctx.save();
  ctx.translate(-Math.round(cameraX), -Math.round(cameraY));

  if (currentMap === 'main') {
    // Zone-specific East-Asian architecture, lanterns, gnarled willows, Bỉ Ngạn carpet & Cầu Nại Hà piers
    drawZoneArchitecture(ctx, atlas, cameraX, time, state);
  } else if (currentMap === 'act2_tan_vien') {
    drawAct2WorldArchitecture(ctx, atlas, cameraX, cameraY, time, state);
  } else if (currentMap === 'watchtower') {
    drawWatchtowerInterior(ctx, atlas, cameraX, cameraY, state.watchtowerLeverPulled, time);
  } else {
    drawCryptInterior(ctx, atlas, cameraX, cameraY, time);
  }

  // Stone Flagstones, Broken Tiered Platforms & Sub-Map Ledges
  drawPlatforms(ctx, currentMap, cameraX, cameraY);

  if (currentMap === 'crypt') {
    // Sunken water/mud pools along Hầm Mộ Bỉ Ngạn catacomb floor
    drawMudZones(ctx, 'crypt', cameraX, time);
  }

  if (currentMap === 'main') {
    // Bubbling Vong Xuyên Black Mud Pools & Huyết Hỏa Địa Ngục Sông Lửa Âm Ti!
    drawMudZones(ctx, 'main', cameraX, time);
    drawLavaZones(ctx, atlas, cameraX, cameraY, time);
    if (state.fireTrails && state.fireTrails.length > 0) {
      drawFireTrails(ctx, state.fireTrails, currentMap, cameraX, cameraY, time);
    }

    // Zone 3 Periodic Crimson-Violet Lightning Hazards & Mã Diện Anti-Air Sky Lightning Pillars
    drawLightningHazards(ctx, atlas, cameraX, cameraY, time);
    if (state.skyPillars && state.skyPillars.length > 0) {
      drawSkyLightningPillars(ctx, atlas, state.skyPillars, currentMap, cameraX, cameraY, time);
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

  // Procedural 2D Skeletal Rig Protagonist (Vô Danh Kiếm Sĩ — 100% Side-Profile + Socketed Huyết Linh Đao)
  drawPlayer(ctx, atlas, state.player, time);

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

  // Active Projectiles (Flaming Arrows, Emerald Soup Waves, Homing Spirit Wisps, Crimson Shockwaves)
  drawProjectiles(ctx, atlas, state.projectiles, cameraX, cameraY, time);

  // Dark Souls-Style Physical Soul Orbs (Hồn Phách) arcing into player's waist pouch!
  drawSoulOrbs(ctx, atlas, state.soulOrbs, currentMap, time);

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

  // 5. Foreground Low Mist & Dramatic Screen Flashes
  if (currentMap === 'main') {
    drawMistBand(ctx, cameraX * 1.15 + time * 9, time, 234, 'rgba(22, 12, 16, 0.3)');
  } else if (currentMap === 'crypt') {
    drawMistBand(ctx, cameraX * 0.8 + time * 5, time, 236, 'rgba(14, 34, 28, 0.36)');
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
) {
  const allPlatforms = getPlatformsForMap(currentMap);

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

      px(ctx, startX, plat.y, endX - startX, plat.h, '#120d10');

      for (let tx = startX; tx < endX; tx += 16) {
        const isRiverbed = tx >= 2700 && tx < 3600;
        const isBiNgan = tx >= 3600 && tx < 4800;
        const isBossArena = tx >= 6840;
        const hash = Math.abs((tx * 31) % 7);
        const isAct2 = currentMap === 'act2_tan_vien';
        const isSanctuary = isAct2 && tx >= ACT2_SANCTUARY_START_X;
        const topRim = isAct2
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
        const topBody = isAct2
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
        const midBody = isAct2
          ? isSanctuary
            ? '#383228'
            : '#292218'
          : isRiverbed
            ? '#241e1d'
            : '#261f24';
        const darkLine = isAct2 ? '#12100b' : '#0d090b';

        // Flagstone cap with bevel highlight & mortar cracks
        px(ctx, tx, plat.y, 15, 1, darkLine);
        px(ctx, tx + 1, plat.y + 1, 13, 2, topRim);
        px(ctx, tx, plat.y + 3, 15, 4, topBody);
        px(ctx, tx, plat.y + 7, 15, 7, midBody);
        px(ctx, tx + 15, plat.y, 1, 14, darkLine);

        if (hash === 2) {
          px(ctx, tx + 5, plat.y + 2, 2, 5, darkLine);
        }
        if (isAct2 && !isSanctuary && (hash === 1 || hash === 4)) {
          // Wild forest grass blades & tiny golden/white wildflowers on Bìa Rừng Tản Viên floor
          px(ctx, tx + 3, plat.y - 2, 2, 2, '#699944');
          px(ctx, tx + 8, plat.y - 3, 1, 3, '#88ba56');
          if (hash === 4) {
            px(ctx, tx + 7, plat.y - 4, 2, 2, tx % 32 === 0 ? '#f7d863' : '#f2ede1');
          }
        } else if (!isAct2 && !isRiverbed && hash === 4) {
          px(ctx, tx + 2, plat.y, 4, 2, isBiNgan ? '#6e1925' : '#2d4230');
          px(ctx, tx + 3, plat.y, 2, 1, isBiNgan ? '#a82234' : '#446348');
        }

        const off = (Math.floor(tx / 16) % 2) * 7;
        px(ctx, tx + off, plat.y + 15, 13, 9, isAct2 ? '#1f1b13' : '#1c161a');
        px(ctx, tx + off, plat.y + 15, 13, 1, isAct2 ? '#363022' : '#2b2227');
        px(ctx, tx + off + 13, plat.y + 15, 2, 9, darkLine);
      }
    } else {
      // Carved broken stone jumping platform / marble bridge deck / bamboo-wood timber ledge in Act 2
      const isAct2 = currentMap === 'act2_tan_vien';
      const isBridge = plat.kind === 'bridge';
      const isShortcut = plat.kind === 'shortcut';
      px(ctx, plat.x - 1, plat.y - 1, plat.w + 2, plat.h + 2, '#0b080a');
      px(
        ctx,
        plat.x,
        plat.y,
        plat.w,
        plat.h,
        isAct2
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
        isAct2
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
        isAct2
          ? isBridge
            ? '#a87d52'
            : '#86ab5e'
          : isShortcut
            ? '#997a5b'
            : isBridge
              ? '#7e6e78'
              : '#73606a',
      );

      for (let cx = plat.x + 12; cx < plat.x + plat.w - 8; cx += 16) {
        px(ctx, cx, plat.y, 1, plat.h, '#140f12');
        px(ctx, cx - 5, plat.y + plat.h, 7, 3, isAct2 ? '#292216' : '#1a1418');
        px(ctx, cx - 3, plat.y + plat.h + 3, 4, 2, '#120d10');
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
  projectiles: Projectile[],
  cameraX: number,
  cameraY: number,
  time: number,
) {
  for (const proj of projectiles) {
    if (
      proj.x + proj.w < cameraX - 24 ||
      proj.x > cameraX + VIRTUAL_WIDTH + 24 ||
      proj.y + proj.h < cameraY - 24 ||
      proj.y > cameraY + VIRTUAL_HEIGHT + 24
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
    } else if (proj.kind === 'flintlock_bullet') {
      // Blazing Súng Hỏa Mai silver-gold bullet streak!
      const dir = proj.vx >= 0 ? 1 : -1;
      drawHalo(ctx, atlas, 'halo_gold', cx, cy, 0.52, 0.95);
      px(ctx, cx - dir * 10, cy - 1, 10, 2, 'rgba(255, 212, 120, 0.72)');
      px(ctx, cx - 3, cy - 1, 6, 3, '#f5c75c');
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
      item.kind === 'ruong_chia_khoa' ||
      item.kind === 'ruong_giap_tran_nam' ||
      item.kind === 'ruong_chia_khoa_nam_thien'
    ) {
      const sprite = item.collected ? chestOpen : chestClosed;
      if (!item.collected) {
        drawItemLightBeam(ctx, item.x, item.y, true, time);
        const pulse = 0.75 + Math.sin(time * 3.8 + item.x * 0.02) * 0.22;
        const haloKey =
          item.kind === 'ruong_chia_khoa'
            ? 'halo_jade'
            : item.kind === 'ruong_than_thiet' ||
                item.kind === 'ruong_khoi_than_thiet_lon' ||
                item.kind === 'ruong_giap_tran_nam' ||
                item.kind === 'ruong_chia_khoa_nam_thien'
              ? 'halo_gold'
              : 'halo_crimson';
        drawHalo(ctx, atlas, haloKey, item.x, item.y - 11, 0.92, pulse);
      }
      drawBaked(ctx, sprite, item.x - sprite.width / 2, item.y - sprite.bottomRow, 1, 1);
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
    } else if (item.kind === 'herb_drop') {
      drawItemLightBeam(ctx, item.x, item.y + 10, false, time);
      if (item.herbId === 'hoa_u_lan') {
        drawHalo(ctx, atlas, 'halo_buff_blue', item.x, item.y - 4 + bob, 0.78, 0.92);
        // Glowing pale-blue Ghost Orchid (Hoa U Lan) blossom on dark slender stem
        px(ctx, item.x, item.y - 1 + bob, 1, 6, '#1f3640');
        px(ctx, item.x - 2, item.y + 1 + bob, 2, 1, '#2d5260');
        px(ctx, item.x + 1, item.y + 2 + bob, 2, 1, '#2d5260');
        px(ctx, item.x - 3, item.y - 5 + bob, 7, 5, '#0c1622');
        px(ctx, item.x - 2, item.y - 4 + bob, 5, 3, '#6ccdff');
        px(ctx, item.x - 1, item.y - 6 + bob, 3, 2, '#9ee2ff');
        px(ctx, item.x, item.y - 4 + bob, 1, 2, '#eefaff');
      } else {
        const color =
          item.herbId === 'bi_ngan'
            ? '#e83c3c'
            : item.herbId === 'bun_lanh'
              ? '#7ea6c4'
              : item.herbId === 'mat_dang'
                ? '#57e3a6'
                : '#e6d8c0';
        drawHalo(
          ctx,
          atlas,
          item.herbId === 'bi_ngan' ? 'halo_crimson' : 'halo_gold',
          item.x,
          item.y - 2 + bob,
          0.65,
          0.85,
        );
        px(ctx, item.x - 3, item.y - 4 + bob, 7, 7, '#090608');
        px(ctx, item.x - 2, item.y - 3 + bob, 5, 5, color);
        px(ctx, item.x - 1, item.y - 2 + bob, 2, 2, '#ffffff');
      }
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
) {
  const y = baseY;
  const censer = atlas.get('prop_shrine');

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
    ctx.arc(x, bowlY - 4, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff5cc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, bowlY - 4, Math.max(2, radius - 3), 0, Math.PI * 2);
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
    const haloKey =
      p.activeBuffs[0].herbId === 'bi_ngan'
        ? 'halo_buff_red'
        : p.activeBuffs[0].herbId === 'bun_lanh' || p.activeBuffs[0].herbId === 'hoa_u_lan'
          ? 'halo_buff_blue'
          : p.activeBuffs[0].herbId === 'mat_dang'
            ? 'halo_jade'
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

  if (e.type === 'vong_hon') {
    renderVongHonRig(ctx, e, time, variant);
    topBarY = bottomY - 35;
  } else if (e.type === 'cung_thu') {
    const info = renderCungThuRig(ctx, e, time, variant);
    topBarY = info.topY;
    if (info.arrowTip) {
      const pulse = 0.72 + Math.sin(time * 28) * 0.28;
      drawHalo(ctx, atlas, 'halo_amber', info.arrowTip.x, info.arrowTip.y, 0.72, pulse);
      px(ctx, info.arrowTip.x - 4, info.arrowTip.y, 9, 1, '#fff3bf');
      px(ctx, info.arrowTip.x, info.arrowTip.y - 4, 1, 9, '#fff3bf');
    }
  } else if (e.type === 'manh_ba') {
    const info = renderManhBaRig(ctx, e, time, variant);
    topBarY = info.topY;

    // Emerald (or Phase 2 Crimson) cauldron haze behind Mạnh Bà
    drawHalo(
      ctx,
      atlas,
      e.phase2Triggered ? 'halo_crimson' : 'halo_jade',
      cx - e.facing * 5,
      bottomY - 22,
      e.phase2Triggered ? 1.35 : 1.15,
      e.phase2Triggered ? 0.85 : 0.65,
    );

    if (info.ladleTip) {
      const isPerilous = info.isPerilous;
      const pulse = 0.75 + Math.sin(time * 34) * 0.25;
      drawHalo(
        ctx,
        atlas,
        isPerilous || e.phase2Triggered ? 'halo_crimson' : 'halo_windup',
        info.ladleTip.x,
        info.ladleTip.y,
        isPerilous ? 1.25 : 1.05,
        pulse,
      );
      px(ctx, info.ladleTip.x - 6, info.ladleTip.y, 13, 1, isPerilous ? '#ff6b6b' : '#fff3bf');
      px(ctx, info.ladleTip.x, info.ladleTip.y - 6, 1, 13, isPerilous ? '#ff6b6b' : '#fff3bf');
    }

    // Ladle combo / gap-closer cleave arc (blazing crimson in Phase 2!)
    if (e.state === 'attack' && (e.bossMove === 'ladle_combo' || e.bossMove === 'gap_closer_lunge')) {
      ctx.save();
      ctx.translate(cx, bottomY - 24);
      ctx.scale(e.facing, 1);
      ctx.strokeStyle = e.phase2Triggered ? 'rgba(255, 52, 48, 0.84)' : 'rgba(87, 227, 166, 0.78)';
      ctx.lineWidth = e.phase2Triggered ? 8 : 7;
      ctx.beginPath();
      ctx.arc(8, 0, 34, -1.45, 0.65);
      ctx.stroke();
      ctx.strokeStyle = e.phase2Triggered ? 'rgba(255, 232, 168, 0.94)' : 'rgba(232, 255, 240, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(10, 0, 36, -1.35, 0.55);
      ctx.stroke();
      ctx.restore();
    }
  } else if (e.type === 'quy_sai' || e.type === 'quy_sai_hac_am') {
    if (e.type === 'quy_sai_hac_am') {
      drawHalo(ctx, atlas, 'halo_violet', cx, bottomY - 24, 1.35, 0.78);
    }
    const info = renderQuySaiRig(ctx, e, time, variant);
    topBarY = info.topY;

    if (info.windupGlint) {
      const pulse = 0.72 + Math.sin(time * 32) * 0.28;
      drawHalo(
        ctx,
        atlas,
        e.type === 'quy_sai_hac_am' ? 'halo_violet' : 'halo_windup',
        info.windupGlint.x,
        info.windupGlint.y,
        1.1,
        pulse,
      );
      px(ctx, info.windupGlint.x - 6, info.windupGlint.y, 13, 1, '#fff3bf');
      px(ctx, info.windupGlint.x, info.windupGlint.y - 6, 1, 13, '#fff3bf');
    }

    if (info.isAttack) {
      ctx.save();
      ctx.translate(cx, bottomY - 30);
      ctx.scale(e.facing, 1);
      ctx.strokeStyle =
        e.type === 'quy_sai_hac_am' ? 'rgba(184, 78, 255, 0.85)' : 'rgba(235, 72, 38, 0.8)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(10, 0, 36, -1.55, 0.65);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 224, 150, 0.88)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(12, 0, 38, -1.45, 0.55);
      ctx.stroke();
      ctx.restore();
    }
  } else if (e.type === 'nguu_dau' || e.type === 'ma_dien') {
    const isBull = e.type === 'nguu_dau';
    const isP2 = Boolean(e.phase2Triggered);
    const isFlash = variant === 'flash';
    const deathDrop = isDying ? Math.round(collapseT * 14) : 0;
    const bob = isDying
      ? deathDrop
      : e.state === 'staggered'
        ? 5
        : Math.round(Math.sin(time * 5.2 + (isBull ? 0 : 1.7)) * 1.5);
    const staggerLean = isDying ? e.facing * Math.round(collapseT * 7) : e.state === 'staggered' ? e.facing * 5 : 0;
    const hBody = isBull ? 48 : 44;
    topBarY = bottomY - hBody - 12;

    // Blazing Hắc Linh Fusion Aura in Phase 2!
    if (!isDying) {
      drawHalo(
        ctx,
        atlas,
        isP2 ? 'halo_violet' : 'halo_crimson',
        cx,
        bottomY - 26,
        isP2 ? 1.65 : 1.15,
        isP2 ? 0.92 : 0.45,
      );
    }

    ctx.save();
    ctx.translate(cx + staggerLean, bottomY);
    ctx.scale(e.facing, 1);

    const outline = isFlash ? '#ffffff' : '#0b070a';
    const armorDark = isFlash ? '#ffffff' : isP2 ? '#1f0d2b' : isBull ? '#241418' : '#181e2b';
    const armorMid = isFlash ? '#ffe8e8' : isP2 ? '#4d1b63' : isBull ? '#54262e' : '#313d54';
    const armorHi = isFlash ? '#ffffff' : isP2 ? '#9142b8' : isBull ? '#824046' : '#586c8f';
    const armorTrim = isFlash ? '#ffffff' : isP2 ? '#e0aaff' : '#d6a447';
    const trimHi = isFlash ? '#ffffff' : isP2 ? '#f7e6ff' : '#ffe299';
    const capeDark = isFlash ? '#ffe0e0' : isP2 ? '#360a2e' : '#2e0c14';
    const capeMid = isFlash ? '#ffeded' : isP2 ? '#6e164c' : '#631622';
    const wave = Math.round(Math.sin(time * 7.5 + (isBull ? 0 : 2.1)) * 2);

    // Billowing tattered war cape behind silhouette
    px(ctx, -18 - Math.abs(wave), -35 + bob, 10, 26, outline);
    px(ctx, -17 - Math.abs(wave), -34 + bob, 8, 24, capeDark);
    px(ctx, -15 - Math.abs(wave), -33 + bob, 5, 19, capeMid);
    px(ctx, -19 - wave, -12 + bob, 4, 7, capeDark);
    px(ctx, -14 + Math.round(wave * 0.5), -10 + bob, 4, 6, capeMid);

    // Armored greaves & heavy war boots (buckling onto knees during 0.5s dying collapse!)
    const stride = e.state === 'chase' ? Math.round(Math.sin(time * 10) * 4) : 0;
    const legH = isDying ? Math.max(7, Math.round(17 - collapseT * 9)) : 17;
    // Back leg
    px(ctx, -10 + stride, -legH, 9, legH, outline);
    px(ctx, -9 + stride, -legH + 1, 7, Math.max(4, legH - 3), armorDark);
    px(ctx, -8 + stride, -legH + 3, 4, Math.min(5, Math.max(2, legH - 5)), armorMid);
    px(ctx, -10 + stride, -4, 9, 4, '#140e12');
    // Front leg
    px(ctx, 1 - stride, -legH, 9, legH, outline);
    px(ctx, 2 - stride, -legH + 1, 7, Math.max(4, legH - 3), armorMid);
    px(ctx, 4 - stride, -legH + 2, 3, Math.max(3, legH - 6), armorHi);
    px(ctx, 3 - stride, -Math.max(5, legH - 6), 5, 2, armorTrim); // knee guard trim
    px(ctx, 1 - stride, -4, 10, 4, '#1c1519');
    px(ctx, 6 - stride, -3, 4, 2, armorTrim); // boot toe plate

    // Tasset war skirt & crimson waist sash
    px(ctx, -12, -22 + bob, 24, 9, outline);
    px(ctx, -11, -21 + bob, 22, 7, capeMid);
    px(ctx, -9, -20 + bob, 5, 7, armorMid);
    px(ctx, -2, -20 + bob, 5, 8, armorHi);
    px(ctx, 5, -20 + bob, 5, 7, armorMid);
    px(ctx, -11, -22 + bob, 22, 3, armorTrim);
    px(ctx, -2, -23 + bob, 5, 4, trimHi); // ornate belt buckle

    // Broad lamellar cuirass & layered shoulder pauldrons
    const tw = isBull ? 26 : 20;
    const tx = -Math.floor(tw / 2);
    px(ctx, tx - 1, -40 + bob, tw + 2, 19, outline);
    px(ctx, tx, -39 + bob, tw, 17, armorDark);
    px(ctx, tx + 2, -38 + bob, tw - 4, 15, armorMid);
    // Horizontal lamellar scale ridges + center chest emblem
    for (let ry = -36; ry <= -26; ry += 4) {
      px(ctx, tx + 3, ry + bob, tw - 6, 1, armorHi);
      px(ctx, tx + 3, ry + 1 + bob, tw - 6, 1, armorDark);
    }
    px(ctx, -3, -36 + bob, 6, 8, armorTrim);
    px(ctx, -2, -35 + bob, 4, 6, isP2 ? '#d28cff' : '#b81d26');

    // Heavy Spiked Shoulder Pauldrons
    px(ctx, tx - 5, -42 + bob, 11, 10, outline);
    px(ctx, tx - 4, -41 + bob, 9, 8, armorMid);
    px(ctx, tx - 3, -41 + bob, 7, 3, armorTrim);
    px(ctx, tx - 2, -41 + bob, 4, 1, trimHi);
    px(ctx, tx + tw - 6, -42 + bob, 11, 10, outline);
    px(ctx, tx + tw - 5, -41 + bob, 9, 8, armorMid);
    px(ctx, tx + tw - 4, -41 + bob, 7, 3, armorTrim);
    px(ctx, tx + tw - 3, -41 + bob, 4, 1, trimHi);

    // Head: Horned Demon Ox (Ngưu Đầu) vs Spectral War Horse Skull (Mã Diện)
    if (isBull) {
      // Neck + Ox head outline
      px(ctx, -9, -52 + bob, 19, 13, outline);
      px(ctx, -8, -51 + bob, 16, 11, '#2e1a1e');
      px(ctx, -6, -50 + bob, 12, 9, '#4a2a30');
      // Snout & heavy brass nose ring
      px(ctx, 4, -46 + bob, 7, 6, outline);
      px(ctx, 5, -45 + bob, 5, 4, '#6b3e44');
      px(ctx, 8, -42 + bob, 4, 4, armorTrim);
      px(ctx, 9, -41 + bob, 2, 2, '#1c0f12');
      // Crown brow ridge & blazing demonic eye
      px(ctx, -5, -51 + bob, 11, 3, armorTrim);
      px(ctx, 1, -47 + bob, 5, 3, '#120508');
      px(ctx, 2, -46 + bob, 3, 2, isP2 ? '#ffe878' : '#ff3845');
      // Sweeping curved ivory-bone horns with dark tips
      px(ctx, -13, -55 + bob, 6, 7, outline);
      px(ctx, -12, -54 + bob, 4, 5, '#cfc3b0');
      px(ctx, -16, -60 + bob, 6, 7, outline);
      px(ctx, -15, -59 + bob, 4, 5, '#f2e8d5');
      px(ctx, -14, -61 + bob, 2, 2, '#ffffff');
      px(ctx, 6, -55 + bob, 6, 7, outline);
      px(ctx, 7, -54 + bob, 4, 5, '#cfc3b0');
      px(ctx, 10, -60 + bob, 6, 7, outline);
      px(ctx, 11, -59 + bob, 4, 5, '#f2e8d5');
      px(ctx, 12, -61 + bob, 2, 2, '#ffffff');
    } else {
      // Flowing dark-violet war horse mane
      px(ctx, -10, -53 + bob, 7, 15, outline);
      px(ctx, -9, -52 + bob, 5, 13, isP2 ? '#5d1e85' : '#2d2438');
      px(ctx, -8, -50 + bob, 2, 10, isP2 ? '#c77dff' : '#5e4b73');
      // Elongated Pale Horse Skull Helm
      px(ctx, -6, -53 + bob, 15, 14, outline);
      px(ctx, -5, -52 + bob, 13, 12, '#bdb4a6');
      px(ctx, -3, -51 + bob, 9, 6, '#e3dcd0');
      // Elongated jaw & iron bridle bit
      px(ctx, 4, -47 + bob, 9, 7, outline);
      px(ctx, 5, -46 + bob, 7, 5, '#cfc6b8');
      px(ctx, 8, -43 + bob, 4, 2, '#3d3538'); // teeth line
      px(ctx, 5, -44 + bob, 3, 2, armorTrim); // brass bridle ring
      // Pointed armored ears + glowing spectral eye socket
      px(ctx, -5, -58 + bob, 4, 6, outline);
      px(ctx, -4, -57 + bob, 2, 5, armorTrim);
      px(ctx, 1, -49 + bob, 5, 3, '#0e0a12');
      px(ctx, 2, -48 + bob, 3, 2, isP2 ? '#e0aaff' : '#57f2b8');
    }

    // Ornate Weapon: Black-Flame Cursed Greataxe (Ngưu Đầu) or Demon Crescent Halberd (Mã Diện)
    const swingAngle = isDying
      ? -0.18 + collapseT * 1.72
      : e.state === 'windup'
        ? e.bossMove === 'black_lightning_throw'
          ? -0.05
          : -1.15
        : e.state === 'attack'
          ? 0.98
          : -0.18;
    const wepX = isDying ? 7 + Math.round(collapseT * 18) : 7;
    const wepY = isDying ? Math.round((-27 + bob) * (1 - collapseT) - 3 * collapseT) : -27 + bob;
    ctx.save();
    ctx.translate(wepX, wepY);
    ctx.rotate(swingAngle);
    if (isBull) {
      // Long iron-banded greataxe haft
      px(ctx, -3, -36, 6, 54, outline);
      px(ctx, -2, -35, 4, 52, '#38272b');
      px(ctx, -2, -20, 4, 3, armorTrim);
      px(ctx, -2, 6, 4, 3, armorTrim);
      px(ctx, -3, 15, 6, 4, armorTrim); // pommel cap
      // Curved heavy double-bevel axe head with glowing rune vein
      px(ctx, 1, -38, 17, 24, outline);
      px(ctx, 2, -37, 13, 22, isP2 ? '#290b3b' : '#3a3440');
      px(ctx, 4, -35, 9, 18, isP2 ? '#591a82' : '#585061');
      px(ctx, 5, -30, 5, 8, isP2 ? '#e0aaff' : '#ff4757'); // glowing cursed rune core
      px(ctx, 14, -37, 4, 22, isP2 ? '#ff6b81' : '#e6e0eb'); // razor edge
      px(ctx, 16, -35, 2, 18, '#ffffff');
      // Back spike counterbalance
      px(ctx, -8, -30, 6, 6, outline);
      px(ctx, -7, -29, 4, 4, armorTrim);
    } else {
      // Slender Demon Halberd (Phương Thiên Họa Kích)
      px(ctx, -2, -42, 4, 62, outline);
      px(ctx, -1, -41, 2, 60, '#3a3142');
      px(ctx, -2, -32, 4, 3, armorTrim);
      // Crimson war tassel fluttering below blade
      px(ctx, -5, -31, 4, 9, '#b81d26');
      px(ctx, -4, -29, 2, 7, '#ff5252');
      // Spear tip + crescent moon side blade
      px(ctx, -4, -54, 8, 15, outline);
      px(ctx, -3, -53, 6, 13, isP2 ? '#c77dff' : '#cfdbe8');
      px(ctx, -1, -54, 2, 13, '#ffffff');
      px(ctx, 2, -46, 9, 12, outline);
      px(ctx, 3, -45, 7, 10, isP2 ? '#ff4757' : '#d6a447');
      px(ctx, 7, -44, 3, 8, '#fff2cc');
    }
    ctx.restore();
    ctx.restore();

    // Crackling Black-Gold Weapon Lightning Charge Aura during lethal black_lightning_throw windup!
    if (e.state === 'windup' && e.bossMove === 'black_lightning_throw') {
      const boltPulse = 0.75 + Math.sin(time * 36) * 0.25;
      drawHalo(ctx, atlas, 'halo_gold', cx + e.facing * 10, bottomY - 54, 1.4, boltPulse);
      drawHalo(ctx, atlas, 'halo_violet', cx + e.facing * 10, bottomY - 54, 1.2, boltPulse);
      px(ctx, cx + e.facing * 10 - 2, bottomY - 76, 4, 34, '#ffe57a');
      px(ctx, cx + e.facing * 10 - 1, bottomY - 78, 2, 36, '#ffffff');
    }

    // Attack slash arc (including Ngưu Đầu's Anti-Air upward diagonal sweep!)
    if (e.state === 'attack') {
      ctx.save();
      ctx.translate(cx, bottomY - 26);
      ctx.scale(e.facing, 1);
      if (isBull && e.bossMove === 'axe_anti_air') {
        ctx.strokeStyle = 'rgba(255, 204, 77, 0.9)';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.arc(8, -14, 52, -2.55, -0.35);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(10, -14, 54, -2.45, -0.45);
        ctx.stroke();
      } else {
        ctx.strokeStyle = isP2 ? 'rgba(210, 140, 255, 0.85)' : 'rgba(235, 52, 58, 0.82)';
        ctx.lineWidth = isBull ? 10 : 6;
        ctx.beginPath();
        ctx.arc(10, 0, isBull ? 42 : 40, -1.5, 0.65);
        ctx.stroke();
      }
      ctx.restore();
    }
  } else if (e.type === 'huyet_ma') {
    // Deep Inferno Mini-Boss: HUYẾT MÃ (Quỷ Hút Máu) 4-legged flaming warhorse rig!
    drawHalo(ctx, atlas, 'halo_crimson', cx, bottomY - 22, 1.4, 0.65);
    const info = renderHuyetMaRig(ctx, e, time, variant);
    topBarY = info.topY;
    if (e.state === 'windup' && e.bossMove === 'blood_bite') {
      const pulse = 0.72 + Math.sin(time * 32) * 0.28;
      drawHalo(ctx, atlas, 'halo_crimson', info.mouthPos.x, info.mouthPos.y, 1.15, pulse);
    }
  } else if (e.type === 'moc_tinh') {
    // Act 2: Mộc Tinh — Ambush Forest Demon disguised in shadowy brush with glowing purple-crimson eyes!
    const bob = Math.round(Math.sin(time * 4 + e.x) * 1);
    const isHit = variant === 'flash';
    if (e.ambushHidden) {
      // Disguised dark-violet mossy brush clump with glowing eyes peering out
      topBarY = bottomY - 22;
      px(ctx, cx - 14, bottomY - 14, 28, 14, '#15121a');
      px(ctx, cx - 12, bottomY - 18, 24, 10, '#221a29');
      px(ctx, cx - 9, bottomY - 20, 18, 6, '#2a3822');
      px(ctx, cx - 11, bottomY - 8, 22, 4, '#3b1d4a'); // Hắc Linh root tendrils
      const eyeGlow = 0.65 + Math.sin(time * 6 + e.x) * 0.35;
      drawHalo(ctx, atlas, 'halo_violet', cx, bottomY - 11, 0.45, eyeGlow);
      px(ctx, cx - 4, bottomY - 12, 2, 2, '#ff3b6b');
      px(ctx, cx + 2, bottomY - 12, 2, 2, '#ff3b6b');
    } else {
      topBarY = bottomY - 38;
      const bodyCol = isHit ? '#ffffff' : '#2d212b';
      const barkCol = isHit ? '#ffe0eb' : '#4a3529';
      const veinCol = isHit ? '#ff6688' : '#a84dff';
      // Gnarled root legs
      px(ctx, cx - 7, bottomY - 10, 4, 10, barkCol);
      px(ctx, cx + 3, bottomY - 10, 4, 10, barkCol);
      // Twisted mossy bark torso with Hắc Linh violet veins
      px(ctx, cx - 9, bottomY - 26 + bob, 18, 17, bodyCol);
      px(ctx, cx - 7, bottomY - 25 + bob, 14, 14, barkCol);
      px(ctx, cx - 2, bottomY - 23 + bob, 4, 10, veinCol);
      // Branching antler twigs & glowing crimson-violet eyes
      px(ctx, cx - 6, bottomY - 33 + bob, 12, 8, bodyCol);
      px(ctx, cx - 9, bottomY - 38 + bob, 3, 6, '#3b522c');
      px(ctx, cx + 6, bottomY - 38 + bob, 3, 6, '#3b522c');
      px(ctx, cx + e.facing * 2 - 2, bottomY - 30 + bob, 2, 2, '#ff3b6b');
      px(ctx, cx + e.facing * 2 + 2, bottomY - 30 + bob, 2, 2, '#ff3b6b');
      // Long clawed vine arms
      const armReach = e.state === 'attack' ? 14 : e.state === 'windup' ? -5 : 4;
      px(ctx, cx + e.facing * (4 + armReach) - 3, bottomY - 22 + bob, 8, 4, barkCol);
      px(ctx, cx + e.facing * (8 + armReach) - 2, bottomY - 22 + bob, 5, 3, '#ff4d79');
      if (e.state === 'attack') {
        ctx.save();
        ctx.strokeStyle = 'rgba(210, 82, 255, 0.85)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx + e.facing * 12, bottomY - 18, 20, -1.1, 1.1);
        ctx.stroke();
        ctx.restore();
      }
    }
  } else if (e.type === 'tan_binh') {
    // Act 2: Tàn Binh Hắc Hóa — Corrupted 16th-century Lê–Mạc foot soldier in lacquered armor & nón lính
    const bob = Math.round(Math.sin(time * 5 + e.x) * 1);
    const isHit = variant === 'flash';
    topBarY = bottomY - 36;
    drawHalo(ctx, atlas, 'halo_violet', cx, bottomY - 20, 0.52, 0.36);
    // Boots & greaves
    px(ctx, cx - 5, bottomY - 10, 4, 10, isHit ? '#ffffff' : '#1b171c');
    px(ctx, cx + 1, bottomY - 10, 4, 10, isHit ? '#ffffff' : '#1b171c');
    // Dark crimson-bronze Lê-Mạc lamellar tunic (áo giáp vảy sơn son)
    px(ctx, cx - 7, bottomY - 24 + bob, 14, 15, isHit ? '#ffffff' : '#3a1a22');
    px(ctx, cx - 5, bottomY - 23 + bob, 10, 12, isHit ? '#ffe6cc' : '#5e232e');
    px(ctx, cx - 6, bottomY - 17 + bob, 12, 2, '#9c783c'); // brass belt
    px(ctx, cx - 3, bottomY - 21 + bob, 6, 3, '#a84dff'); // Hắc Linh corruption core
    // Head & lacquered Vietnamese conical war hat (nón lính cổ)
    px(ctx, cx - 4, bottomY - 29 + bob, 8, 5, '#2b2226');
    px(ctx, cx + e.facing * 1, bottomY - 27 + bob, 2, 1, '#c084fc'); // corrupted eye
    px(ctx, cx - 9, bottomY - 31 + bob, 18, 2, '#24171c');
    px(ctx, cx - 6, bottomY - 33 + bob, 12, 2, '#4a252d');
    px(ctx, cx - 3, bottomY - 35 + bob, 6, 2, '#7a4f2b');
    px(ctx, cx - 1, bottomY - 37 + bob, 2, 2, '#d4a653'); // brass spike finial
    // Polearm Spear (Trường Thương)
    const thrust = e.state === 'attack' ? 14 : e.state === 'windup' ? -7 : 0;
    const spearX = cx + e.facing * (4 + thrust);
    px(ctx, spearX - 10, bottomY - 19 + bob, 26, 2, '#5c4028');
    px(
      ctx,
      e.facing === 1 ? spearX + 14 : spearX - 16,
      bottomY - 20 + bob,
      6,
      4,
      e.state === 'windup' ? '#ffcf54' : '#c9d6e3',
    );
    if (e.state === 'windup') {
      drawHalo(ctx, atlas, 'halo_windup', cx + e.facing * 12, bottomY - 19 + bob, 0.75, 0.9);
    }
  } else if (e.type === 'cung_thu_lua_den') {
    // Act 2: Cung Thủ Lửa Đen — Bamboo-perch archer with black-violet flame bow!
    const bob = Math.round(Math.sin(time * 3.5 + e.x) * 1);
    const isHit = variant === 'flash';
    topBarY = bottomY - 35;
    drawHalo(ctx, atlas, 'halo_violet', cx + e.facing * 8, bottomY - 20, 0.58, 0.48);
    px(ctx, cx - 5, bottomY - 10, 4, 10, '#18141c');
    px(ctx, cx + 1, bottomY - 10, 4, 10, '#18141c');
    px(ctx, cx - 6, bottomY - 24 + bob, 12, 14, isHit ? '#ffffff' : '#24182e');
    px(ctx, cx - 4, bottomY - 22 + bob, 8, 10, isHit ? '#e9d5ff' : '#3e2752');
    // Hooded head & glowing violet eyes
    px(ctx, cx - 5, bottomY - 32 + bob, 10, 8, '#1a1122');
    px(ctx, cx + e.facing * 2 - 1, bottomY - 29 + bob, 2, 2, '#d8b4fe');
    // Curved Dark-Flame Bow
    const bowX = cx + e.facing * 8;
    px(ctx, bowX, bottomY - 27 + bob, 2, 16, '#581c87');
    px(ctx, bowX - e.facing * 2, bottomY - 28 + bob, 2, 3, '#c084fc');
    px(ctx, bowX - e.facing * 2, bottomY - 13 + bob, 2, 3, '#c084fc');
    if (e.state === 'windup') {
      drawHalo(ctx, atlas, 'halo_violet', bowX + e.facing * 2, bottomY - 19 + bob, 0.95, 1.0);
      px(ctx, bowX - 2, bottomY - 20 + bob, 8, 2, '#e879f9');
    }
  } else {
    // Oán Hồn Sông Cạn (Hovering skeletal river wraith — sinks to floor before dissolving when dying!)
    const hoverY = isDying ? Math.round(collapseT * 10) : Math.round(Math.sin(time * 3.8 + e.x) * 2.5);
    const spriteKey =
      e.state === 'attack' || e.state === 'windup' ? 'oan_hon_attack' : 'oan_hon_hover_0';
    const sprite = atlas.get(spriteKey);
    const drawX = cx - sprite.width / 2;
    const drawY = bottomY - sprite.bottomRow + hoverY;
    topBarY = drawY - 4;
    drawBaked(ctx, sprite, drawX, drawY, 1, e.facing, variant);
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

  // Enemy world-space HP & Posture bar with Elden Ring-style golden-yellow damage trail (Bosses use bottom-center Boss Bar)
  if (!e.isBoss && e.state !== 'dying' && (e.hp < e.maxHp || e.posture > 0 || e.isElite)) {
    const barW = e.isElite ? 42 : 26;
    const bx = Math.round(cx - barW / 2);
    const by = Math.round(topBarY - 6);
    px(ctx, bx - 1, by - 1, barW + 2, 7, '#090608');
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
  // 1. Warm golden-amber sunlight sky transitioning softly to sacred sanctuary twilight-gold
  const skyGrad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_HEIGHT);
  skyGrad.addColorStop(0, '#2a1d14');
  skyGrad.addColorStop(0.28, '#5c3c1e');
  skyGrad.addColorStop(0.62, '#a36b2c');
  skyGrad.addColorStop(0.88, '#c98e3d');
  skyGrad.addColorStop(1, '#3b2c1a');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(-8, -8, VIRTUAL_WIDTH + 16, VIRTUAL_HEIGHT + 16);

  // Warm sun disc veiled in mountain mist
  const sunX = 355 - cameraX * 0.025;
  const sunY = 48 - cameraY * 0.06;
  drawHalo(ctx, atlas, 'halo_gold', sunX, sunY, 2.2, 0.65);
  px(ctx, sunX - 12, sunY - 12, 24, 24, 'rgba(255, 236, 179, 0.72)');
  px(ctx, sunX - 8, sunY - 8, 16, 16, '#fff8db');

  // 2. Distant Mount Tản Viên three-peak silhouette (Ba Vì / Tản Viên Sơn, Parallax 0.12)
  const mOff = -(cameraX * 0.12) % 320;
  for (let rep = -1; rep <= 2; rep++) {
    const base = mOff + rep * 320;
    const peaks = [
      { x: base + 40, w: 120, h: 98 },
      { x: base + 145, w: 150, h: 126 }, // Đỉnh Vua Tản Viên
      { x: base + 255, w: 110, h: 88 },
    ];
    for (const pk of peaks) {
      for (let row = 0; row < pk.h; row += 3) {
        const ratio = row / pk.h;
        const span = Math.floor(pk.w * ratio);
        px(ctx, pk.x - span / 2, VIRTUAL_HEIGHT - 44 - pk.h + row, span, 3, '#3b2b20');
      }
    }
  }

  // 3. Mid-ground Misty Bamboo Forest & Ancient Banyan Canopy (Parallax 0.34)
  const bOff = -(cameraX * 0.34) % 96;
  for (let x = bOff - 96; x < VIRTUAL_WIDTH + 96; x += 24) {
    const h = 155 + (Math.abs(Math.floor(x)) % 3) * 26;
    px(ctx, x, VIRTUAL_HEIGHT - h, 4, h, '#2c3621');
    px(ctx, x + 1, VIRTUAL_HEIGHT - h, 1, h, '#465732');
    for (let ny = VIRTUAL_HEIGHT - h + 16; ny < VIRTUAL_HEIGHT - 20; ny += 18) {
      px(ctx, x - 1, ny, 6, 1, '#1a2113');
      px(ctx, x + 4, ny - 3, 7, 2, '#3d5229');
    }
  }

  // 4. Slanted Golden Sunbeams piercing through the tall bamboo forest
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const bx = ((i * 98 - cameraX * 0.22) % (VIRTUAL_WIDTH + 120) + (VIRTUAL_WIDTH + 120)) % (VIRTUAL_WIDTH + 120) - 60;
    const shimmer = 0.09 + Math.sin(time * 1.3 + i * 1.4) * 0.03;
    ctx.fillStyle = `rgba(255, 224, 138, ${shimmer.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + 28, 0);
    ctx.lineTo(bx - 36, VIRTUAL_HEIGHT);
    ctx.lineTo(bx - 64, VIRTUAL_HEIGHT);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 5. Drifting golden autumn leaves across viewport
  for (let i = 0; i < 14; i++) {
    const lx = ((i * 47 + time * (12 + (i % 4) * 4) - cameraX * 0.4) % (VIRTUAL_WIDTH + 20) + (VIRTUAL_WIDTH + 20)) % (VIRTUAL_WIDTH + 20) - 10;
    const ly = ((i * 31 + time * (9 + (i % 3) * 3) + Math.sin(time * 2 + i) * 10) % (VIRTUAL_HEIGHT + 16));
    px(ctx, lx, ly, 2, 1, i % 3 === 0 ? '#facc15' : i % 3 === 1 ? '#fb923c' : '#fde68a');
  }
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
    // Horizontal crackling dimensional tear
    const tearW = Math.round(78 * Math.min(1, riftAlpha * 1.2));
    px(ctx, rx - tearW / 2, ry - 9, tearW, 18, '#160624');
    px(ctx, rx - tearW / 2 + 4, ry - 5, tearW - 8, 10, '#8b2cf5');
    px(ctx, rx - tearW / 2 + 10, ry - 2, tearW - 20, 4, '#fff4bd');
    // Crackling lightning tendrils
    for (let t = 0; t < 5; t++) {
      const tx = rx - tearW / 2 + 8 + t * 14;
      const jag = Math.round(Math.sin(time * 36 + t * 2.1) * 7);
      px(ctx, tx, ry + jag - 4, 2, 9, t % 2 === 0 ? '#ffd86b' : '#d8b4fe');
    }
    ctx.restore();
  }

  // 2. Bìa Rừng Tản Viên (X: 0 .. 2000): Ancient Banyan Trees, Bamboo Groves & Creeping Dark-Violet Hắc Linh Roots
  for (let gx = 90; gx < ACT2_SANCTUARY_START_X - 40; gx += 220) {
    if (gx + 120 < cameraX || gx - 120 > cameraX + VIRTUAL_WIDTH) continue;
    // Ancient Banyan trunk with hanging aerial roots
    px(ctx, gx - 14, GROUND_Y - 128, 28, 128, '#2b2017');
    px(ctx, gx - 9, GROUND_Y - 128, 8, 128, '#3f3021');
    // Mossy leafy canopy
    px(ctx, gx - 48, GROUND_Y - 156, 96, 32, '#24381e');
    px(ctx, gx - 38, GROUND_Y - 168, 76, 16, '#39572a');
    px(ctx, gx - 20, GROUND_Y - 174, 44, 10, '#5a7d39');
    // Creeping dark-violet Hắc Linh corruption roots snaking around base
    px(ctx, gx - 24, GROUND_Y - 8, 48, 8, '#1f1029');
    px(ctx, gx - 18, GROUND_Y - 6, 36, 3, '#7e22ce');
    const pulse = 0.45 + Math.sin(time * 3.5 + gx * 0.02) * 0.25;
    px(ctx, gx - 8, GROUND_Y - 5, 16, 2, `rgba(216, 180, 254, ${pulse.toFixed(2)})`);
  }

  // Overgrown forest stone ruin pillars near Khối Thần Thiết Lớn chest (X: 1480)
  if (1480 + 100 >= cameraX && 1480 - 100 <= cameraX + VIRTUAL_WIDTH) {
    px(ctx, 1434, GROUND_Y - 66, 14, 66, '#3b3730');
    px(ctx, 1436, GROUND_Y - 66, 4, 66, '#575247');
    px(ctx, 1512, GROUND_Y - 52, 14, 52, '#3b3730');
    px(ctx, 1514, GROUND_Y - 52, 4, 52, '#575247');
    px(ctx, 1430, GROUND_Y - 68, 22, 4, '#4f6e38'); // moss cap
  }

  // 3. Golden Protective Barrier Arch at Sanctuary Boundary (X: 2000)
  if (ACT2_SANCTUARY_START_X + 90 >= cameraX && ACT2_SANCTUARY_START_X - 90 <= cameraX + VIRTUAL_WIDTH) {
    const bx = ACT2_SANCTUARY_START_X;
    // Tall carved stone Tam Quan entrance pillars to Đền Tản Viên
    px(ctx, bx - 22, GROUND_Y - 118, 14, 118, '#4a4337');
    px(ctx, bx - 19, GROUND_Y - 118, 5, 118, '#6e6452');
    px(ctx, bx + 8, GROUND_Y - 118, 14, 118, '#4a4337');
    px(ctx, bx + 11, GROUND_Y - 118, 5, 118, '#6e6452');
    drawCurvedPagodaRoof(ctx, bx, GROUND_Y - 116, 78, 14, '#2f3d28', '#465e39', '#b89448');
    // Shimmering translucent golden protective barrier screen keeping Hắc Linh demons outside
    const barrierAlpha = 0.22 + Math.sin(time * 3.8) * 0.08;
    ctx.fillStyle = `rgba(250, 204, 21, ${barrierAlpha.toFixed(2)})`;
    ctx.fillRect(bx - 7, GROUND_Y - 108, 14, 108);
    px(ctx, bx - 1, GROUND_Y - 108, 2, 108, 'rgba(255, 248, 196, 0.65)');
    drawHalo(ctx, atlas, 'halo_gold', bx, GROUND_Y - 54, 1.5, 0.72);
  }

  // 4. Đền Tản Viên Sanctuary Architecture (X: 2000 .. 4200): Stone Dragon Balustrades, Oil Lanterns, Curved Moss-Tiled Roofs
  if (cameraX + VIRTUAL_WIDTH >= ACT2_SANCTUARY_START_X) {
    // Low carved stone dragon balustrade along sanctuary courtyard
    for (let sx = Math.max(ACT2_SANCTUARY_START_X + 36, Math.floor(cameraX / 64) * 64); sx < Math.min(ACT2_EXIT_GATE_X - 40, cameraX + VIRTUAL_WIDTH + 64); sx += 64) {
      px(ctx, sx, GROUND_Y - 14, 58, 3, '#6e6554');
      px(ctx, sx, GROUND_Y - 11, 58, 11, '#3b352c');
      px(ctx, sx + 2, GROUND_Y - 18, 6, 18, '#5c5446');
      px(ctx, sx + 2, GROUND_Y - 20, 6, 2, '#998b70');
    }

    // Main Đền Tản Viên Temple Pavilion behind Lư Hương (X: 2420..2800)
    if (2820 >= cameraX && 2400 <= cameraX + VIRTUAL_WIDTH) {
      const tx = ACT2_SHRINE_X;
      px(ctx, tx - 120, GROUND_Y - 92, 240, 92, '#241b16');
      // Red-lacquered wooden temple columns (cột gỗ lim sơn son)
      for (const colX of [tx - 102, tx - 52, tx + 44, tx + 94]) {
        px(ctx, colX, GROUND_Y - 94, 9, 94, '#5e1a1e');
        px(ctx, colX + 2, GROUND_Y - 94, 3, 94, '#8f2930');
        px(ctx, colX - 2, GROUND_Y - 8, 13, 8, '#544d40'); // stone plinth
      }
      // Double-tiered Vietnamese curved moss-tiled roof
      drawCurvedPagodaRoof(ctx, tx, GROUND_Y - 92, 268, 22, '#2d3b26', '#46593a', '#c9a24b');
      drawCurvedPagodaRoof(ctx, tx, GROUND_Y - 116, 196, 18, '#283622', '#3f5234', '#e0b85c');
      // Golden plaque "ĐỀN TẢN VIÊN"
      px(ctx, tx - 28, GROUND_Y - 90, 56, 14, '#59161a');
      px(ctx, tx - 26, GROUND_Y - 88, 52, 10, '#c99738');
      px(ctx, tx - 24, GROUND_Y - 86, 48, 6, '#701b20');
    }

    // Warm Oil Lanterns lining Sanctuary Courtyard
    for (const lx of [2140, 2360, 2780, 3160, 3540, 3860]) {
      if (lx + 40 < cameraX || lx - 40 > cameraX + VIRTUAL_WIDTH) continue;
      px(ctx, lx - 2, GROUND_Y - 46, 4, 46, '#3d3328');
      px(ctx, lx - 5, GROUND_Y - 54, 10, 10, '#241c15');
      px(ctx, lx - 3, GROUND_Y - 52, 6, 6, '#ffcf66');
      px(ctx, lx - 1, GROUND_Y - 50, 2, 3, '#fff9db');
      const glow = 0.78 + Math.sin(time * 7 + lx) * 0.14;
      drawHalo(ctx, atlas, 'halo_amber', lx, GROUND_Y - 49, 0.95, glow);
    }

    // Central Sanctuary Shrine: Lư Hương Đền Tản Viên (X: 2600)
    drawShrineAt(
      ctx,
      atlas,
      ACT2_SHRINE_X,
      GROUND_Y,
      Boolean(state.shrineTanVienLit),
      state.shrineTanVienWaveTimer ?? 0,
      time,
    );

    // NPC 1: Lão Tượng Thần — Master Blacksmith & Glowing Hearth Forge (X: 2950)
    if (ACT2_BLACKSMITH_X + 90 >= cameraX && ACT2_BLACKSMITH_X - 90 <= cameraX + VIRTUAL_WIDTH) {
      drawBlacksmithNpc(ctx, atlas, ACT2_BLACKSMITH_X, GROUND_Y, time);
    }

    // NPC 2: Đạo Sĩ Thủ Đền — Temple Guardian Taoist (X: 3350)
    if (ACT2_TAOIST_X + 70 >= cameraX && ACT2_TAOIST_X - 70 <= cameraX + VIRTUAL_WIDTH) {
      drawDaoSiNpc(ctx, atlas, ACT2_TAOIST_X, GROUND_Y, Boolean(state.daoSiMet), time);
    }

    // Exit Gate to Act 2 Zone 2: Cổng Đá Đông Sơn overlooking misty flooded lowlands (X: 4135)
    if (ACT2_EXIT_GATE_X + 90 >= cameraX && ACT2_EXIT_GATE_X - 90 <= cameraX + VIRTUAL_WIDTH) {
      const gx = ACT2_EXIT_GATE_X;
      // Distant blue-slate flooded lowlands mist beyond archway
      ctx.fillStyle = 'rgba(110, 152, 178, 0.28)';
      ctx.fillRect(gx - 28, GROUND_Y - 120, 88, 120);
      px(ctx, gx - 24, GROUND_Y - 112, 14, 112, '#3d3930');
      px(ctx, gx + 10, GROUND_Y - 112, 14, 112, '#3d3930');
      drawCurvedPagodaRoof(ctx, gx, GROUND_Y - 110, 74, 14, '#2a3824', '#405436', '#9e8855');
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
  // Covered Timber Forge Canopy + Glowing Stone Hearth behind Lão Tượng Thần
  px(ctx, x - 44, baseY - 68, 88, 68, '#1e1612');
  px(ctx, x - 44, baseY - 70, 5, 70, '#4a3222');
  px(ctx, x + 39, baseY - 70, 5, 70, '#4a3222');
  drawCurvedPagodaRoof(ctx, x, baseY - 68, 108, 14, '#2d3b26', '#46593a', '#b58d42');

  // Glowing stone furnace hearth
  px(ctx, x + 10, baseY - 34, 24, 34, '#36302c');
  px(ctx, x + 14, baseY - 22, 16, 16, '#140b09');
  const firePulse = 0.8 + Math.sin(time * 12) * 0.2;
  px(ctx, x + 15, baseY - 18, 14, 11, '#ea580c');
  px(ctx, x + 17, baseY - 15, 10, 7, '#facc15');
  drawHalo(ctx, atlas, 'halo_amber', x + 22, baseY - 14, 1.35, firePulse);

  // Heavy Iron Anvil in front of him
  px(ctx, x - 24, baseY - 12, 18, 12, '#27272a');
  px(ctx, x - 27, baseY - 16, 24, 5, '#52525b');
  px(ctx, x - 25, baseY - 16, 20, 2, '#9ca3af');

  // Broad-shouldered Master Smith (Lão Tượng Thần) with rhythmic hammer strike
  const strike = Math.sin(time * 4.4);
  const armLift = strike > 0.35 ? -6 : 2;
  px(ctx, x - 7, baseY - 12, 5, 12, '#29201c');
  px(ctx, x + 2, baseY - 12, 5, 12, '#29201c');
  px(ctx, x - 9, baseY - 29, 18, 18, '#523424'); // leather forge apron
  px(ctx, x - 8, baseY - 28, 16, 8, '#b8845c'); // bare muscular shoulders
  px(ctx, x - 5, baseY - 37, 10, 8, '#c9966b');
  px(ctx, x - 5, baseY - 33, 9, 5, '#e5e7eb'); // thick white beard
  // Hammer hand swinging onto anvil
  px(ctx, x - 14, baseY - 24 + armLift, 7, 3, '#b8845c');
  px(ctx, x - 18, baseY - 30 + armLift, 3, 10, '#6b4628');
  px(ctx, x - 21, baseY - 32 + armLift, 8, 5, '#71717a');
  if (strike < -0.78) {
    // Sparks flying off anvil on hammer strike!
    px(ctx, x - 18, baseY - 20, 2, 2, '#fef08a');
    px(ctx, x - 12, baseY - 22, 2, 2, '#fb923c');
    px(ctx, x - 22, baseY - 18, 2, 2, '#ffffff');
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
  drawHalo(ctx, atlas, 'halo_jade', x, baseY - 22, 0.85, 0.45);
  // Flowing pale-jade & bronze Vietnamese Taoist robe (Đạo Bào)
  px(ctx, x - 7, baseY - 24 + breathe, 14, 24, '#243c38');
  px(ctx, x - 5, baseY - 23 + breathe, 10, 22, '#345952');
  px(ctx, x - 5, baseY - 16 + breathe, 10, 2, '#d4a653'); // gold sash
  // Head, topknot hair & white beard
  px(ctx, x - 4, baseY - 32 + breathe, 8, 8, '#d4b494');
  px(ctx, x - 3, baseY - 27 + breathe, 6, 4, '#f3f4f6');
  px(ctx, x - 3, baseY - 35 + breathe, 6, 4, '#1f2937');
  px(ctx, x - 1, baseY - 37 + breathe, 2, 2, '#e0b85c'); // jade hairpin
  // Wooden Taoist Staff with glowing jade talisman
  px(ctx, x + 8, baseY - 38, 2, 38, '#6b4b2b');
  px(ctx, x + 7, baseY - 36, 4, 6, '#34d399');

  if (!alreadyMet) {
    const my = baseY - 44 + breathe;
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#090608';
    ctx.fillText('!', x + 1, my + 1);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('!', x, my);
  }
}


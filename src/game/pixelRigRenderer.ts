import {
  ArmorVisualSpec,
  compileWeaponRigPixels,
  getArmorVisualSpec,
} from './equipmentVisuals';
import {
  CungThuRigPose,
  HuyetMaRigPose,
  LegJoints,
  ManhBaRigPose,
  PlayerRigPose,
  QuySaiRigPose,
  solveCungThuPose,
  solveHuyetMaPose,
  solveManhBaPose,
  solvePlayerPose,
  solveQuySaiPose,
  solveVongHonPose,
  Vec2,
  VongHonRigPose,
  WeaponSocket,
} from './skeletalRig';
import { ArmorId, EnemyEntity, PlayerState, WeaponId } from './types';

// Little-endian ABGR 32-bit color packing for ultra-fast Uint32Array pixel rasterization
function hexToAbgr(hex: string, alpha = 255): number {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return ((alpha & 0xff) << 24) | ((b & 0xff) << 16) | ((g & 0xff) << 8) | (r & 0xff);
}

// Darkens a hex color by factor (e.g., 0.75 = 25% darker for back leg / back arm depth!)
function darkenHex(hex: string, factor = 0.75): number {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor));
  const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor));
  const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor));
  return (255 << 24) | (b << 16) | (g << 8) | r;
}

const OUTLINE_ABGR = hexToAbgr('#080407');
const FLASH_LIGHT = hexToAbgr('#ffffff');
const FLASH_EDGE = hexToAbgr('#ffd9cc');
const GHOST_BODY = hexToAbgr('#e62236');
const GHOST_EDGE = hexToAbgr('#540a14');
const SILVER_BODY = hexToAbgr('#eef7ff');
const SILVER_EDGE = hexToAbgr('#6a93bf');

interface WeaponSpriteGrid {
  width: number;
  height: number;
  pivotX: number; // hand grip center in grid coords
  pivotY: number;
  pixels: { x: number; y: number; color: number }[];
}

function compileWeaponGrid(
  rows: string[],
  palette: Record<string, string>,
  pivotX: number,
  pivotY: number,
): WeaponSpriteGrid {
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  const pixels: { x: number; y: number; color: number }[] = [];
  for (let y = 0; y < height; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ' ') continue;
      const hex = palette[ch];
      if (!hex) continue;
      pixels.push({ x, y, color: hexToAbgr(hex) });
    }
  }
  return { width, height, pivotX, pivotY, pixels };
}

// --- SEPARATE ARTICULATED PIXEL-ART WEAPON SPRITES (FROM SINGLE-SOURCE EQUIPMENT_VISUALS) ---
const weaponRigGridCache = new Map<string, WeaponSpriteGrid>();

function getBladeGrid(weaponId: WeaponId, level: number): WeaponSpriteGrid {
  const tierKey = level >= 2 ? 2 : level >= 1 ? 1 : 0;
  const cacheKey = `${weaponId}:${tierKey}`;
  const cached = weaponRigGridCache.get(cacheKey);
  if (cached) return cached;
  const compiled = compileWeaponRigPixels(weaponId, tierKey);
  const grid: WeaponSpriteGrid = {
    width: compiled.width,
    height: compiled.height,
    pivotX: compiled.pivotX,
    pivotY: compiled.pivotY,
    pixels: compiled.pixels.map((pt) => ({
      x: pt.x,
      y: pt.y,
      color: hexToAbgr(pt.hex),
    })),
  };
  weaponRigGridCache.set(cacheKey, grid);
  return grid;
}

// 2. Bình Hồ Lô (Calabash wine gourd held in leftHandSocket during 1.0s drink)
const BINH_HO_LO_GRID = compileWeaponGrid(
  [
    '  y  ',
    ' gGg ',
    ' gGg ',
    '  r  ',
    ' gGg ',
    'gGGyg',
    'gGGyg',
    ' gGg ',
  ],
  {
    g: '#5c3818',
    G: '#9c622b',
    y: '#e6b85c',
    r: '#cc222e',
  },
  2,
  3,
);

// 2b. Ba Nén Nhang (3 red incense sticks with glowing orange ember tips held during 1.2s shrine offering)
const BA_NEN_NHANG_GRID = compileWeaponGrid(
  [
    '   rrrrrrrrroY',
    '  rrrrrrrrrroY',
    '   rrrrrrrrroY',
  ],
  {
    r: '#b51e28',
    o: '#ff6a26',
    Y: '#fff099',
  },
  3,
  1,
);

// 3. Giáo Rỉ Lính Minh (Broken rusted spear attached to Vong Hồn rightHandSocket)
const GIAO_RI_GRID = compileWeaponGrid(
  [
    '                      bBB   ',
    'wwwwwwwwwwwwwwwwwwwwmMbBWWB ',
    '                      bBB   ',
  ],
  {
    w: '#4d3726',
    m: '#3b2820',
    M: '#754630',
    b: '#575e6b',
    B: '#9aa6b8',
    W: '#dce4f0',
  },
  10,
  1,
);

// 4. Đại Đao Răng Cưa Quỷ Sai (Colossal notched serrated demon cleaver attached to Quỷ Sai bladeSocket)
const DAI_DAO_GRID = compileWeaponGrid(
  [
    '                            W  W   W  W   ',
    '                      w w wWWwwWWwwWWwwWW ',
    '              k k kkkkkKKKvvKKKvvKKKKKKWW ',
    '   G          KKKKKKKKKvvKKKKKvvKKKKKKKWW ',
    '  GyGrRRrGGkkkkkkkkkkkkkkkkkkkkkkkkKKKww  ',
    '   G          kKKKwwKKwwKKwwKKwwKKwww     ',
    '              k   w   w   w   w   w       ',
  ],
  {
    g: '#4d3a24',
    G: '#b88635',
    y: '#f0c766',
    r: '#5e121c',
    R: '#9c1d2b',
    k: '#1a1921',
    K: '#484757',
    w: '#9da1b3',
    W: '#eef2fa',
    v: '#d9212e',
  },
  8,
  4,
);

// Reusable offscreen integer pixel rasterizer buffer (ZERO GC allocations per frame!)
class PixelRigCanvas {
  public readonly size: number;
  public readonly originX: number;
  public readonly originY: number;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private imgData: ImageData;
  private buf: Uint32Array;
  private minX = 0;
  private maxX = 0;
  private minY = 0;
  private maxY = 0;

  constructor(size: number, groundMargin = 14) {
    this.size = size;
    this.originX = Math.floor(size / 2);
    this.originY = size - groundMargin;
    this.canvas = document.createElement('canvas');
    this.canvas.width = size;
    this.canvas.height = size;
    this.ctx = this.canvas.getContext('2d')!;
    this.ctx.imageSmoothingEnabled = false;
    this.imgData = this.ctx.createImageData(size, size);
    this.buf = new Uint32Array(this.imgData.data.buffer);
  }

  public clear() {
    this.buf.fill(0);
    this.minX = this.size - 1;
    this.maxX = 0;
    this.minY = this.size - 1;
    this.maxY = 0;
  }

  // Write pixel in rig-local coords (x, y) where (0, 0) is ground contact
  public setLocalPx(lx: number, ly: number, abgr: number) {
    const px = Math.round(lx) + this.originX;
    const py = Math.round(ly) + this.originY;
    if (px < 1 || px >= this.size - 1 || py < 1 || py >= this.size - 1) return;
    this.buf[py * this.size + px] = abgr;
    if (px < this.minX) this.minX = px;
    if (px > this.maxX) this.maxX = px;
    if (py < this.minY) this.minY = py;
    if (py > this.maxY) this.maxY = py;
  }

  public fillCircle(cx: number, cy: number, r: number, abgr: number, hiAbgr?: number) {
    const ir = Math.ceil(r);
    const r2 = r * r;
    for (let dy = -ir; dy <= ir; dy++) {
      for (let dx = -ir; dx <= ir; dx++) {
        if (dx * dx + dy * dy <= r2) {
          const col = hiAbgr !== undefined && (dy < -r * 0.3 || dx > r * 0.35) ? hiAbgr : abgr;
          this.setLocalPx(cx + dx, cy + dy, col);
        }
      }
    }
  }

  public fillCapsule(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    radius: number,
    baseAbgr: number,
    hiAbgr: number,
    shadeAbgr: number,
  ) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(dist * 1.6));
    const nx = dist > 0.01 ? -dy / dist : 0;
    const ny = dist > 0.01 ? dx / dist : -1;
    const ir = Math.ceil(radius);
    const r2 = radius * radius;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const sx = x0 + dx * t;
      const sy = y0 + dy * t;
      for (let oy = -ir; oy <= ir; oy++) {
        for (let ox = -ir; ox <= ir; ox++) {
          if (ox * ox + oy * oy <= r2) {
            const dot = ox * nx + oy * ny;
            const col = dot > 0.35 ? hiAbgr : dot < -0.45 ? shadeAbgr : baseAbgr;
            this.setLocalPx(sx + ox, sy + oy, col);
          }
        }
      }
    }
  }

  // Nearest-neighbor rotated pixel-art weapon sprite blitter attached to a hand socket!
  public blitRotatedWeapon(
    socket: WeaponSocket,
    grid: WeaponSpriteGrid,
    scale = 1,
  ) {
    if (!socket.visible) return;
    const cos = Math.cos(socket.angle);
    const sin = Math.sin(socket.angle);
    // Supersample slightly (0.5 step) so rotated 1px blades never develop gaps!
    for (let i = 0; i < grid.pixels.length; i++) {
      const p = grid.pixels[i];
      const relX = (p.x - grid.pivotX) * scale;
      const relY = (p.y - grid.pivotY) * scale;
      const rx = socket.x + relX * cos - relY * sin;
      const ry = socket.y + relX * sin + relY * cos;
      this.setLocalPx(rx, ry, p.color);
      if (scale > 1.05) {
        this.setLocalPx(rx + 0.5, ry, p.color);
        this.setLocalPx(rx, ry + 0.5, p.color);
      }
    }
  }

  // Automatic 1-pixel 4-connected dark silhouette outline + optional hit-flash / crimson-ghost tint!
  public finalizeAndDraw(
    targetCtx: CanvasRenderingContext2D,
    worldFootX: number,
    worldFootY: number,
    facing: 1 | -1,
    variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
    scaleX = 1,
    scaleY = 1,
    rotationRad = 0,
    pivotOffsetY = -14,
  ) {
    if (this.maxX < this.minX || this.maxY < this.minY) return;

    const s = this.size;
    const xStart = Math.max(1, this.minX - 1);
    const xEnd = Math.min(s - 2, this.maxX + 1);
    const yStart = Math.max(1, this.minY - 1);
    const yEnd = Math.min(s - 2, this.maxY + 1);

    // Pass 1: mark outline pixels using high sentinel (0x01000000) so we don't chain outlines
    const SENTINEL = 0x01000000;
    for (let y = yStart; y <= yEnd; y++) {
      const row = y * s;
      for (let x = xStart; x <= xEnd; x++) {
        if (this.buf[row + x] !== 0) continue;
        if (
          (this.buf[row + x - 1] & 0xff000000) === 0xff000000 ||
          (this.buf[row + x + 1] & 0xff000000) === 0xff000000 ||
          (this.buf[row - s + x] & 0xff000000) === 0xff000000 ||
          (this.buf[row + s + x] & 0xff000000) === 0xff000000
        ) {
          this.buf[row + x] = SENTINEL;
        }
      }
    }

    // Pass 2: convert sentinel to final outline color + apply variant tint if flash/ghost/silver
    for (let y = yStart; y <= yEnd; y++) {
      const row = y * s;
      for (let x = xStart; x <= xEnd; x++) {
        const v = this.buf[row + x];
        if (v === 0) continue;
        if (v === SENTINEL) {
          this.buf[row + x] =
            variant === 'flash'
              ? FLASH_EDGE
              : variant === 'ghost'
                ? GHOST_EDGE
                : variant === 'silver'
                  ? SILVER_EDGE
                  : OUTLINE_ABGR;
        } else if (variant === 'flash') {
          this.buf[row + x] = FLASH_LIGHT;
        } else if (variant === 'ghost') {
          this.buf[row + x] = GHOST_BODY;
        } else if (variant === 'silver') {
          this.buf[row + x] = SILVER_BODY;
        }
      }
    }

    this.ctx.putImageData(this.imgData, 0, 0);

    targetCtx.save();
    targetCtx.imageSmoothingEnabled = false;
    if (rotationRad !== 0) {
      targetCtx.translate(Math.round(worldFootX), Math.round(worldFootY + pivotOffsetY));
      targetCtx.scale(facing * scaleX, scaleY);
      targetCtx.rotate(rotationRad);
      targetCtx.drawImage(this.canvas, -this.originX, -this.originY - pivotOffsetY);
    } else {
      targetCtx.translate(Math.round(worldFootX), Math.round(worldFootY));
      targetCtx.scale(facing * scaleX, scaleY);
      targetCtx.drawImage(this.canvas, -this.originX, -this.originY);
    }
    targetCtx.restore();
  }
}

// Singleton pre-allocated rig canvases (zero allocations during gameplay!)
let playerRigCanvas: PixelRigCanvas | null = null;
let enemyRigCanvas: PixelRigCanvas | null = null;
let bossRigCanvas: PixelRigCanvas | null = null;

function getPlayerRigCanvas(): PixelRigCanvas {
  if (!playerRigCanvas) playerRigCanvas = new PixelRigCanvas(96, 16);
  return playerRigCanvas;
}
function getEnemyRigCanvas(): PixelRigCanvas {
  if (!enemyRigCanvas) enemyRigCanvas = new PixelRigCanvas(96, 16);
  return enemyRigCanvas;
}
function getBossRigCanvas(): PixelRigCanvas {
  if (!bossRigCanvas) bossRigCanvas = new PixelRigCanvas(144, 20);
  return bossRigCanvas;
}

// --- UNIFIED ARMOR PALETTES DERIVED FROM EQUIPMENT_VISUALS ---
interface PlayerArmorAbgrPalette {
  spec: ArmorVisualSpec;
  legBase: number;
  legHi: number;
  legShade: number;
  backLegBase: number;
  backLegHi: number;
  backLegShade: number;
  guardBase: number;
  guardHi: number;
  guardShade: number;
  guardSpec: number;
  backGuardBase: number;
  backGuardHi: number;
  backGuardShade: number;
  pauldronDark: number;
  pauldronBase: number;
  pauldronHi: number;
  pauldronSpec: number;
  backPauldronBase: number;
  backPauldronHi: number;
  backPauldronShade: number;
  bootBase: number;
  bootHi: number;
  bodyDark: number;
  bodyBase: number;
  bodyMid: number;
  bodyHi: number;
  bodySpec: number;
  trimDark: number;
  trimBase: number;
  trimHi: number;
  cloakDark: number;
  cloakBase: number;
  cloakHi: number;
  ribbonBase: number;
  ribbonHi: number;
  ribbonDark: number;
  helmDark: number;
  helmBase: number;
  helmHi: number;
  helmSpec: number;
  skinShade: number;
  skinBase: number;
  eyeGlint: number;
  gloveBase: number;
  gloveHi: number;
}

const armorAbgrCache = new Map<ArmorId, PlayerArmorAbgrPalette>();

function getPlayerArmorAbgr(armorId: ArmorId): PlayerArmorAbgrPalette {
  const cached = armorAbgrCache.get(armorId);
  if (cached) return cached;
  const spec = getArmorVisualSpec(armorId);
  const p = spec.palette;
  const built: PlayerArmorAbgrPalette = {
    spec,
    legBase: hexToAbgr(p.legBase),
    legHi: hexToAbgr(p.legHi),
    legShade: hexToAbgr(p.legDark),
    backLegBase: darkenHex(p.legBase, 0.72),
    backLegHi: darkenHex(p.legHi, 0.72),
    backLegShade: darkenHex(p.legDark, 0.72),
    guardBase: hexToAbgr(p.guardBase),
    guardHi: hexToAbgr(p.guardHi),
    guardShade: hexToAbgr(p.guardDark),
    guardSpec: hexToAbgr(p.guardSpec),
    backGuardBase: darkenHex(p.guardBase, 0.72),
    backGuardHi: darkenHex(p.guardHi, 0.72),
    backGuardShade: darkenHex(p.guardDark, 0.72),
    pauldronDark: hexToAbgr(p.pauldronDark),
    pauldronBase: hexToAbgr(p.pauldronBase),
    pauldronHi: hexToAbgr(p.pauldronHi),
    pauldronSpec: hexToAbgr(p.pauldronSpec),
    backPauldronBase: darkenHex(p.pauldronBase, 0.72),
    backPauldronHi: darkenHex(p.pauldronHi, 0.72),
    backPauldronShade: darkenHex(p.pauldronDark, 0.72),
    bootBase: hexToAbgr(p.bootBase),
    bootHi: hexToAbgr(p.bootHi),
    bodyDark: hexToAbgr(p.bodyDark),
    bodyBase: hexToAbgr(p.bodyBase),
    bodyMid: hexToAbgr(p.bodyMid),
    bodyHi: hexToAbgr(p.bodyHi),
    bodySpec: hexToAbgr(p.bodySpec),
    trimDark: hexToAbgr(p.trimDark),
    trimBase: hexToAbgr(p.trimBase),
    trimHi: hexToAbgr(p.trimHi),
    cloakDark: hexToAbgr(p.scarfDark),
    cloakBase: hexToAbgr(p.scarfBase),
    cloakHi: hexToAbgr(p.scarfHi),
    ribbonBase: hexToAbgr(p.scarfHi),
    ribbonHi: hexToAbgr(p.ribbonHi),
    ribbonDark: hexToAbgr(p.scarfDark),
    helmDark: hexToAbgr(p.helmDark),
    helmBase: hexToAbgr(p.helmBase),
    helmHi: hexToAbgr(p.helmHi),
    helmSpec: hexToAbgr(p.helmSpec),
    skinShade: hexToAbgr('#7a5646'),
    skinBase: hexToAbgr('#c29678'),
    eyeGlint: hexToAbgr('#fff0d1'),
    gloveBase: hexToAbgr('#2c242b'),
    gloveHi: hexToAbgr('#52444f'),
  };
  armorAbgrCache.set(armorId, built);
  return built;
}

function drawPlayerLeg(
  rig: PixelRigCanvas,
  leg: LegJoints,
  isBack: boolean,
  pal: PlayerArmorAbgrPalette,
) {
  const cBase = isBack ? pal.backLegBase : pal.legBase;
  const cHi = isBack ? pal.backLegHi : pal.legHi;
  const cShade = isBack ? pal.backLegShade : pal.legShade;
  const gBase = isBack ? pal.backGuardBase : pal.guardBase;
  const gHi = isBack ? pal.backGuardHi : pal.guardHi;
  const gShade = isBack ? pal.backGuardShade : pal.guardShade;
  const heavyPlate = pal.spec.hasIronGreaves;

  // Thigh (slate trousers vs dark-iron armored thigh plates)
  rig.fillCapsule(
    leg.hip.x,
    leg.hip.y,
    leg.knee.x,
    leg.knee.y,
    heavyPlate ? 2.2 : 1.85,
    cBase,
    cHi,
    cShade,
  );
  // Knee guard (subtle leather wrap vs prominent steel poleyn!)
  if (heavyPlate) {
    rig.fillCircle(leg.knee.x + 0.7, leg.knee.y, 2.2, gBase, isBack ? gHi : pal.guardSpec);
    if (!isBack) {
      rig.setLocalPx(leg.knee.x + 1.5, leg.knee.y - 0.5, pal.trimHi);
    }
  } else {
    rig.fillCircle(leg.knee.x + 0.4, leg.knee.y, 1.55, gBase, gHi);
  }
  // Shin (light leather wrap vs thick steel iron greaves!)
  rig.fillCapsule(
    leg.knee.x,
    leg.knee.y,
    leg.ankle.x,
    leg.ankle.y,
    heavyPlate ? 1.95 : 1.45,
    gBase,
    heavyPlate && !isBack ? pal.guardSpec : gHi,
    gShade,
  );
  if (heavyPlate && !isBack) {
    const midShinX = (leg.knee.x + leg.ankle.x) * 0.5;
    const midShinY = (leg.knee.y + leg.ankle.y) * 0.5;
    rig.setLocalPx(midShinX + 1, midShinY, pal.trimBase);
  }
  // Forward-pointing warrior boot
  rig.fillCapsule(
    leg.ankle.x - 0.5,
    leg.ankle.y - 0.5,
    leg.toe.x,
    leg.toe.y - 0.5,
    heavyPlate ? 1.5 : 1.3,
    isBack ? pal.backLegShade : pal.bootBase,
    isBack ? pal.backLegBase : pal.bootHi,
    pal.backLegShade,
  );
}

function drawPlayerCloak(
  rig: PixelRigCanvas,
  pose: PlayerRigPose,
  time: number,
  speedNorm: number,
  pal: PlayerArmorAbgrPalette,
) {
  const sx = pose.shoulderBack.x - 1.5;
  const sy = pose.shoulderBack.y - 0.5;
  const segs = 12;

  for (let i = 0; i < segs; i++) {
    const t = i / (segs - 1);
    const flutter = Math.sin(time * (5.2 + speedNorm * 6.0) - i * 0.65) * (0.9 + t * 2.2);
    const trailBack = -(1.5 + t * (5.5 + speedNorm * 7.5)) + flutter * 0.4;
    const dropY =
      pose.cloakLift > 0.2
        ? -t * 14 * pose.cloakLift + flutter * 0.8
        : t * (17.5 - speedNorm * 5.0) + flutter * 0.35;
    const cx = sx + trailBack;
    const cy = sy + dropY;
    const halfW = Math.max(1, Math.round(2.5 + t * 2.6 - (i > 9 ? (i - 9) * 1.1 : 0)));

    for (let dx = -halfW; dx <= halfW; dx++) {
      // Tattered notched hem for Chiến Bào Rách Lam Sơn
      if (pal.spec.hasTatteredHem && i >= 9 && Math.abs(dx) === 1) continue;
      const col = dx > 0 ? pal.cloakHi : dx < -halfW + 1 ? pal.cloakDark : pal.cloakBase;
      rig.setLocalPx(cx + dx, cy, col);
      rig.setLocalPx(cx + dx, cy + 1, i % 2 === 0 ? col : pal.cloakDark);
    }
  }
}

function drawPlayerRibbon(
  rig: PixelRigCanvas,
  pose: PlayerRigPose,
  time: number,
  speedNorm: number,
  pal: PlayerArmorAbgrPalette,
) {
  const anchorX = pose.head.x - Math.cos(pose.headAngle) * 3.8;
  const anchorY = pose.head.y + 0.5;
  const segs = 9;
  for (let i = 0; i < segs; i++) {
    const t = i / (segs - 1);
    const wave = Math.sin(time * (8.5 + speedNorm * 6.5) - i * 0.72) * (1.1 + t * 2.4);
    const rx = anchorX - i * (1.65 + speedNorm * 1.1);
    const ry =
      anchorY +
      wave +
      (pose.ribbonLift > 0.2 ? -t * 10.5 * pose.ribbonLift : t * (2.6 - speedNorm * 1.4));
    const col = i % 2 === 0 ? pal.ribbonBase : pal.ribbonDark;
    rig.setLocalPx(rx, ry, i < 4 ? pal.ribbonHi : col);
    if (i < 6) rig.setLocalPx(rx, ry + 1, col);
  }
}

function drawPlayerTorso(
  rig: PixelRigCanvas,
  pose: PlayerRigPose,
  pal: PlayerArmorAbgrPalette,
) {
  const hx = pose.hip.x;
  const hy = pose.hip.y;
  const cx = pose.chest.x;
  const cy = pose.chest.y;
  const dx = cx - hx;
  const dy = cy - hy;
  const len = Math.max(1, Math.hypot(dx, dy));
  const perpX = -dy / len;
  const perpY = dx / len;
  const steps = Math.ceil(len * 1.5);
  const heavyPlate = pal.spec.silhouette === 'heavy_plate';
  const bulk = pal.spec.bulkWidthBonus;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const bx = hx + dx * t;
    const by = hy + dy * t;
    const halfThick = (t < 0.2 ? 2.5 : 2.2 + t * 1.25) + bulk;
    const iHalf = Math.ceil(halfThick);

    for (let w = -iHalf; w <= iHalf; w++) {
      const px = bx + perpX * w;
      const py = by + perpY * w;
      let col = pal.bodyBase;
      if (t < 0.16) {
        // Waist sash + bronze/gold belt buckle
        col = w === 1 || w === 0 ? pal.trimHi : w > 1 ? pal.trimBase : pal.cloakBase;
      } else if (t > 0.84) {
        // Frayed crimson scarf collar (light tunic) vs armored gorget with gold rim (heavy plate)
        col = heavyPlate
          ? w >= iHalf - 1
            ? pal.trimHi
            : pal.pauldronHi
          : w > 0
            ? pal.cloakHi
            : pal.cloakBase;
      } else if (heavyPlate) {
        // Heavy dark-iron horizontal lamellar breastplate + embossed gold chest crest
        const isLameRidge = Math.round(i) % 3 === 0;
        const isCrest = t > 0.45 && t < 0.68 && w >= 1 && w <= iHalf - 1;
        if (isCrest) {
          col = w === iHalf - 1 ? pal.trimHi : pal.trimBase;
        } else if (w >= iHalf - 1) {
          col = isLameRidge ? pal.bodySpec : pal.bodyHi;
        } else if (w <= -iHalf + 1) {
          col = pal.bodyDark;
        } else {
          col = isLameRidge ? pal.bodyHi : pal.bodyMid;
        }
      } else {
        // Tattered deep-indigo / slate cloth tunic folds
        const fold = ((Math.round(i) + Math.round(w)) & 1) === 0;
        if (w >= iHalf - 1) col = fold ? pal.bodySpec : pal.bodyHi;
        else if (w <= -iHalf + 1) col = pal.bodyDark;
        else col = fold ? pal.bodyMid : pal.bodyBase;
      }
      rig.setLocalPx(px, py, col);
    }
  }

  if (heavyPlate) {
    // Broad armored iron waist tassets with dark-gold trim
    rig.fillCapsule(hx + 0.5, hy, hx + 1.8, hy + 4.4, 2.0, pal.guardBase, pal.guardSpec, pal.guardShade);
    rig.fillCapsule(hx - 1.2, hy, hx - 1.6, hy + 3.8, 1.5, pal.bodyBase, pal.bodyHi, pal.bodyDark);
    rig.setLocalPx(hx + 1.8, hy + 1.5, pal.trimHi);
  } else {
    // Tattered notched indigo cloth hem & frayed crimson sash tail
    rig.fillCapsule(hx + 0.4, hy, hx + 1.1, hy + 3.8, 1.4, pal.bodyBase, pal.bodyHi, pal.bodyDark);
    rig.setLocalPx(hx - 0.6, hy + 3.6, pal.cloakBase);
    rig.setLocalPx(hx + 1.4, hy + 1, pal.trimBase);
  }
}

function drawPlayerHeadAndHelm(
  rig: PixelRigCanvas,
  pose: PlayerRigPose,
  pal: PlayerArmorAbgrPalette,
) {
  const hx = pose.head.x;
  const hy = pose.head.y;
  const ang = pose.torsoAngle * 0.45 + pose.headAngle;
  const cos = Math.cos(ang);
  const sin = Math.sin(ang);
  const heavyPlate = pal.spec.silhouette === 'heavy_plate';

  const plot = (lx: number, ly: number, col: number) => {
    rig.setLocalPx(hx + lx * cos - ly * sin, hy + lx * sin + ly * cos, col);
  };

  // Side-profile face (facing RIGHT +X)
  for (let y = -1; y <= 3; y++) {
    for (let x = -2; x <= 3; x++) {
      if (x === 3 && (y === -1 || y === 3)) continue;
      plot(x, y, x >= 1 ? pal.skinBase : pal.skinShade);
    }
  }
  plot(2, 0, pal.eyeGlint);
  plot(1, 0, pal.helmDark);

  // Helm / Torn Khăn Đóng
  for (let y = -6; y <= -2; y++) {
    const wLeft = y === -6 ? -2 : y === -5 ? -3 : -4;
    const wRight = y === -6 ? 2 : y === -5 ? 3 : 4;
    for (let x = wLeft; x <= wRight; x++) {
      const col =
        y === -6 || (y === -5 && x > 0)
          ? pal.helmSpec
          : x > 0
            ? pal.helmHi
            : x < -2
              ? pal.helmDark
              : pal.helmBase;
      plot(x, y, col);
    }
  }
  // Sloped brim + gold brow trim on heavy Trấn Nam plate helm
  for (let x = -5; x <= 5; x++) {
    plot(x, -1, heavyPlate && x >= 1 && x <= 3 ? pal.trimHi : x > 2 ? pal.helmHi : pal.helmDark);
  }
  if (heavyPlate) {
    // High iron cheek-guard & crest spike
    plot(0, -7, pal.trimHi);
    plot(-1, 1, pal.helmBase);
    plot(-2, 2, pal.helmDark);
  }
  // Crimson headband knot at back of helm
  plot(-4, 0, pal.ribbonBase);
  plot(-3, 0, pal.ribbonHi);
  plot(-4, 1, pal.ribbonDark);
}

// --- RENDER PROTAGONIST (VÔ DANH KIẾM SĨ) SKELETAL RIG ---
export function renderPlayerRig(
  ctx: CanvasRenderingContext2D,
  p: PlayerState,
  time: number,
  variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
) {
  const pose = solvePlayerPose(p, time);
  const rig = getPlayerRigCanvas();
  rig.clear();

  const speedNorm = Math.min(1.5, Math.abs(p.vx) / 110);
  const bladeGrid = getBladeGrid(p.equippedWeapon ?? 'huyet_linh_dao', p.weaponLevel ?? 0);
  const pal = getPlayerArmorAbgr(p.equippedArmor ?? 'chien_bao_lam_son');
  const heavyPlate = pal.spec.hasBroadPauldrons;

  // 0. Planted vertical Huyết Linh Đao embedded in stone flagstones during incense/shrine rest
  if (pose.plantedBlade?.visible) {
    rig.blitRotatedWeapon(pose.plantedBlade, bladeGrid, 1);
  }

  // 1. Back silk ribbon & frayed crimson scarf/cloak (behind body)
  if (!pose.isDead) {
    drawPlayerRibbon(rig, pose, time, speedNorm, pal);
    drawPlayerCloak(rig, pose, time, speedNorm, pal);
  }

  // 2. Back arm (25% darker) + broad back shoulder pauldron when Giáp Sắt Trấn Nam is equipped
  if (heavyPlate) {
    rig.fillCircle(
      pose.backArm.shoulder.x,
      pose.backArm.shoulder.y - 0.5,
      2.6,
      pal.backPauldronBase,
      pal.backPauldronHi,
    );
  }
  rig.fillCapsule(
    pose.backArm.shoulder.x,
    pose.backArm.shoulder.y,
    pose.backArm.elbow.x,
    pose.backArm.elbow.y,
    heavyPlate ? 1.8 : 1.45,
    heavyPlate ? pal.backPauldronBase : pal.backLegBase,
    heavyPlate ? pal.backPauldronHi : pal.backLegHi,
    pal.backLegShade,
  );
  rig.fillCapsule(
    pose.backArm.elbow.x,
    pose.backArm.elbow.y,
    pose.backArm.hand.x,
    pose.backArm.hand.y,
    heavyPlate ? 1.6 : 1.3,
    pal.backGuardBase,
    pal.backGuardHi,
    pal.backGuardShade,
  );

  // 3. Back Leg (strictly 25% darker for true side-profile depth!)
  drawPlayerLeg(rig, pose.backLeg, true, pal);

  // 4. Torso (Chiến Bào Lam Sơn tattered indigo tunic vs Giáp Sắt Trấn Nam heavy dark-iron plate)
  drawPlayerTorso(rig, pose, pal);

  // 5. Front Leg (full contrast & armor-specific greaves!)
  drawPlayerLeg(rig, pose.frontLeg, false, pal);

  // 6. Head & Helm
  drawPlayerHeadAndHelm(rig, pose, pal);

  // 7. Off-hand Bình Hồ Lô gourd raised to mouth during 1.0s Drink!
  if (pose.leftHandSocket.visible) {
    rig.blitRotatedWeapon(pose.leftHandSocket, BINH_HO_LO_GRID, 1);
  }

  // 8. Front Arm (light cloth wrap + leather bracers vs broad layered steel pauldron + iron vambrace)
  if (heavyPlate) {
    // Broad layered steel pauldron with dark-gold rivet!
    rig.fillCircle(
      pose.frontArm.shoulder.x - 0.3,
      pose.frontArm.shoulder.y - 0.6,
      3.15,
      pal.pauldronDark,
      pal.pauldronBase,
    );
    rig.fillCircle(
      pose.frontArm.shoulder.x,
      pose.frontArm.shoulder.y - 0.8,
      2.65,
      pal.pauldronBase,
      pal.pauldronSpec,
    );
    rig.setLocalPx(pose.frontArm.shoulder.x + 1.1, pose.frontArm.shoulder.y - 0.2, pal.trimHi);
  } else {
    rig.fillCircle(
      pose.frontArm.shoulder.x,
      pose.frontArm.shoulder.y,
      1.95,
      pal.pauldronBase,
      pal.pauldronHi,
    );
  }
  rig.fillCapsule(
    pose.frontArm.shoulder.x,
    pose.frontArm.shoulder.y,
    pose.frontArm.elbow.x,
    pose.frontArm.elbow.y,
    heavyPlate ? 1.85 : 1.5,
    heavyPlate ? pal.bodyMid : pal.bodyBase,
    heavyPlate ? pal.bodySpec : pal.bodyHi,
    pal.bodyDark,
  );
  rig.fillCapsule(
    pose.frontArm.elbow.x,
    pose.frontArm.elbow.y,
    pose.frontArm.hand.x,
    pose.frontArm.hand.y,
    heavyPlate ? 1.65 : 1.35,
    pal.guardBase,
    heavyPlate ? pal.guardSpec : pal.guardHi,
    pal.guardShade,
  );

  // 9. SEPARATE ARTICULATED WEAPON / INCENSE LAYER mounted strictly to rightHandSocket / incenseSocket!
  if (pose.rightHandSocket.visible) {
    rig.blitRotatedWeapon(pose.rightHandSocket, bladeGrid, 1);
    rig.fillCircle(pose.frontArm.hand.x, pose.frontArm.hand.y, 1.35, pal.gloveBase, pal.gloveHi);
  } else if (pose.incenseSocket.visible) {
    rig.blitRotatedWeapon(pose.incenseSocket, BA_NEN_NHANG_GRID, 1);
    rig.fillCircle(pose.frontArm.hand.x, pose.frontArm.hand.y, 1.25, pal.gloveBase, pal.gloveHi);
  }

  const cx = Math.round(p.x + p.w / 2);
  const bottomY = Math.round(p.y + p.h);
  rig.finalizeAndDraw(
    ctx,
    cx,
    bottomY,
    p.facing,
    variant,
    p.scaleX,
    p.scaleY,
    pose.somersaultAngle,
    -14,
  );

  // Crisp subtle white wind-swoosh ring around the warrior during 360° double-jump somersault!
  if (variant === 'normal' && pose.somersaultAngle > 0.01) {
    const spinFade = Math.sin((pose.somersaultAngle / (Math.PI * 2)) * Math.PI);
    ctx.save();
    ctx.translate(cx, bottomY - 14);
    ctx.scale(p.facing, 1);
    ctx.globalAlpha = 0.55 * spinFade;
    ctx.strokeStyle = '#edf5ff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 14, pose.somersaultAngle - 1.9, pose.somersaultAngle);
    ctx.stroke();
    ctx.globalAlpha = 0.35 * spinFade;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 11, pose.somersaultAngle - 2.6, pose.somersaultAngle - 0.6);
    ctx.stroke();
    ctx.restore();
  }

  // 9a. Forged Blade Radiant Crimson Shimmer (+1 / +2 Huyết Linh Đao!)
  const forgeLvl = p.weaponLevel ?? 0;
  if (variant === 'normal' && forgeLvl > 0) {
    const activeSocket = pose.rightHandSocket.visible
      ? pose.rightHandSocket
      : pose.plantedBlade?.visible
        ? pose.plantedBlade
        : null;
    if (activeSocket) {
      const shimmer = 0.45 + Math.sin(time * (forgeLvl >= 2 ? 12 : 7)) * 0.25;
      const sx = Math.round(cx + p.facing * (activeSocket.x + Math.cos(activeSocket.angle) * 13));
      const sy = Math.round(bottomY + (activeSocket.y + Math.sin(activeSocket.angle) * 13));
      ctx.save();
      ctx.globalAlpha = forgeLvl >= 2 ? shimmer * 0.85 : shimmer * 0.5;
      ctx.fillStyle = forgeLvl >= 2 ? '#ff4747' : '#d91a2a';
      ctx.fillRect(sx - 2, sy, 5, 1);
      ctx.fillRect(sx, sy - 2, 1, 5);
      if (forgeLvl >= 2) {
        ctx.fillStyle = '#ffe2a3';
        ctx.fillRect(sx, sy, 1, 1);
      }
      ctx.restore();
    }
  }

  // 9b. Heavy Attack Crimson Charge Glow radiating along the vibrating Huyết Linh Đao (pixel-stepped diamond starburst)
  if (variant === 'normal' && pose.heavyChargeGlow > 0.05 && pose.rightHandSocket.visible) {
    const gx = Math.round(cx + p.facing * (pose.rightHandSocket.x + Math.cos(pose.rightHandSocket.angle) * 12));
    const gy = Math.round(bottomY + (pose.rightHandSocket.y + Math.sin(pose.rightHandSocket.angle) * 12));
    const pulse = 0.78 + Math.sin(time * 42) * 0.22;
    ctx.save();
    ctx.globalAlpha = pose.heavyChargeGlow * pulse;
    // Outer deep-crimson stepped pixel diamond (no harsh square corners)
    ctx.fillStyle = '#a80d1e';
    ctx.fillRect(gx - 5, gy - 1, 11, 3);
    ctx.fillRect(gx - 1, gy - 5, 3, 11);
    ctx.fillRect(gx - 3, gy - 3, 7, 7);
    // Mid bright-scarlet inner diamond + diagonal pixel glints
    ctx.fillStyle = '#ff3838';
    ctx.fillRect(gx - 4, gy, 9, 1);
    ctx.fillRect(gx, gy - 4, 1, 9);
    ctx.fillRect(gx - 2, gy - 2, 5, 5);
    ctx.fillRect(gx - 4, gy - 4, 2, 2);
    ctx.fillRect(gx + 3, gy - 4, 2, 2);
    ctx.fillRect(gx - 4, gy + 3, 2, 2);
    ctx.fillRect(gx + 3, gy + 3, 2, 2);
    // Razor-sharp warm-white star cross
    ctx.fillStyle = '#ffd1b3';
    ctx.fillRect(gx - 8, gy, 17, 1);
    ctx.fillRect(gx, gy - 8, 1, 17);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(gx - 1, gy - 1, 3, 3);
    ctx.restore();
  }

  // 10. Deflect Spark Glint along the raised 45° blade edge during 200ms Perfect Deflect window!
  if (variant === 'normal' && pose.showDeflectGlint && pose.rightHandSocket.visible) {
    const gx = cx + p.facing * (pose.rightHandSocket.x + Math.cos(pose.rightHandSocket.angle) * 11);
    const gy = bottomY + (pose.rightHandSocket.y + Math.sin(pose.rightHandSocket.angle) * 11);
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(Math.round(gx - 5), Math.round(gy), 11, 1);
    ctx.fillRect(Math.round(gx), Math.round(gy - 5), 1, 11);
    ctx.fillStyle = '#ffd25a';
    ctx.fillRect(Math.round(gx - 2), Math.round(gy - 2), 5, 5);
  }

  // 11. Multi-Tier Blasphemous / Katana ZERO Crimson-White Crescent Slash Arc (Double-size dark-rimmed for Heavy Attack!)
  if (variant === 'normal' && pose.slashArc?.active) {
    const arc = pose.slashArc;
    const ultra = Boolean(arc.ultraHeavy);
    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.scale(p.facing, 1);
    ctx.globalAlpha = arc.alpha;
    ctx.lineCap = 'round';

    ctx.strokeStyle = ultra ? '#1c0206' : '#4a0710';
    ctx.lineWidth = ultra ? 16 : arc.heavy ? 11 : 8;
    ctx.beginPath();
    ctx.arc(arc.centerX, arc.centerY, arc.radius, arc.startAngle, arc.endAngle, arc.anticlockwise);
    ctx.stroke();

    ctx.strokeStyle = ultra ? '#b80b1c' : arc.heavy ? '#e61c2a' : '#c91826';
    ctx.lineWidth = ultra ? 11 : arc.heavy ? 7 : 5;
    ctx.beginPath();
    ctx.arc(arc.centerX + 1, arc.centerY, arc.radius + 1, arc.startAngle, arc.endAngle, arc.anticlockwise);
    ctx.stroke();

    ctx.strokeStyle = ultra ? '#ff3c2e' : '#ff6b57';
    ctx.lineWidth = ultra ? 5 : arc.heavy ? 3.5 : 2.5;
    ctx.beginPath();
    ctx.arc(arc.centerX + 2, arc.centerY, arc.radius + 2, arc.startAngle, arc.endAngle, arc.anticlockwise);
    ctx.stroke();

    ctx.strokeStyle = '#fff6f0';
    ctx.lineWidth = ultra ? 2.2 : 1.5;
    ctx.beginPath();
    ctx.arc(arc.centerX + 3, arc.centerY, arc.radius + 3, arc.startAngle, arc.endAngle, arc.anticlockwise);
    ctx.stroke();

    ctx.restore();
  }
}

// --- RENDER KẺ ĐỊCH 1: VONG HỒN LÍNH QUÈN (PROCEDURAL SKELETAL RIG + SEPARATE BROKEN SPEAR) ---
const VH_COL = {
  boneBase: hexToAbgr('#c7c1b4'),
  boneHi: hexToAbgr('#f0eadc'),
  boneShade: hexToAbgr('#8a857a'),
  backBoneBase: darkenHex('#c7c1b4', 0.72),
  backBoneHi: darkenHex('#f0eadc', 0.72),
  backBoneShade: darkenHex('#8a857a', 0.72),
  rustBase: hexToAbgr('#54382c'),
  rustHi: hexToAbgr('#94583b'),
  rustDark: hexToAbgr('#2b1f1a'),
  tunicBase: hexToAbgr('#313b47'),
  tunicDark: hexToAbgr('#1b2129'),
  eyeCore: hexToAbgr('#4affb5'),
  eyeHalo: hexToAbgr('#117a52'),
};

export function renderVongHonRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
) {
  const pose: VongHonRigPose = solveVongHonPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Back leg (25% darker bone)
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.2, VH_COL.backBoneBase, VH_COL.backBoneHi, VH_COL.backBoneShade);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.1, VH_COL.backBoneBase, VH_COL.backBoneHi, VH_COL.backBoneShade);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 1.0, VH_COL.backBoneShade, VH_COL.backBoneBase, VH_COL.backBoneShade);

  // Back arm
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.1, VH_COL.backBoneBase, VH_COL.backBoneHi, VH_COL.backBoneShade);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.0, VH_COL.backBoneBase, VH_COL.backBoneHi, VH_COL.backBoneShade);

  // Hunched Ming lamellar armor & exposed ribcage torso
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 2.8, VH_COL.tunicBase, VH_COL.rustBase, VH_COL.tunicDark);
  // Exposed bone ribs across chest
  const midX = (pose.hip.x + pose.chest.x) * 0.5;
  const midY = (pose.hip.y + pose.chest.y) * 0.5;
  rig.setLocalPx(midX + 1, midY - 2, VH_COL.boneBase);
  rig.setLocalPx(midX + 2, midY - 2, VH_COL.boneHi);
  rig.setLocalPx(midX + 1, midY, VH_COL.boneBase);
  rig.setLocalPx(midX + 2, midY, VH_COL.boneHi);

  // Front leg (full contrast bone + rusted shin guard)
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.3, VH_COL.boneBase, VH_COL.boneHi, VH_COL.boneShade);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.35, VH_COL.rustBase, VH_COL.rustHi, VH_COL.rustDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.1, VH_COL.boneShade, VH_COL.boneBase, VH_COL.boneShade);

  // Side-profile Skull + Glowing Emerald Ghostfire Eye + Dented Ming Iron Helm
  rig.fillCircle(pose.head.x, pose.head.y, 2.8, VH_COL.boneBase, VH_COL.boneHi);
  rig.setLocalPx(pose.head.x + 2, pose.head.y, VH_COL.eyeCore);
  rig.setLocalPx(pose.head.x + 1, pose.head.y, VH_COL.eyeHalo);
  // Rusted conical Ming helmet
  for (let x = -4; x <= 4; x++) rig.setLocalPx(pose.head.x + x, pose.head.y - 2, x > 0 ? VH_COL.rustHi : VH_COL.rustDark);
  for (let x = -3; x <= 3; x++) rig.setLocalPx(pose.head.x + x, pose.head.y - 3, x > 0 ? VH_COL.rustHi : VH_COL.rustBase);
  for (let x = -1; x <= 1; x++) rig.setLocalPx(pose.head.x + x, pose.head.y - 4, VH_COL.rustHi);
  rig.setLocalPx(pose.head.x, pose.head.y - 5, VH_COL.rustBase);

  // Front arm + Rusted Broken Spear mounted strictly to spearSocket!
  rig.fillCircle(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, 1.8, VH_COL.rustBase, VH_COL.rustHi);
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.2, VH_COL.boneBase, VH_COL.boneHi, VH_COL.boneShade);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.1, VH_COL.boneBase, VH_COL.boneHi, VH_COL.boneShade);
  rig.blitRotatedWeapon(pose.spearSocket, GIAO_RI_GRID, 1);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
}

// --- RENDER KẺ ĐỊCH 2: QUỶ SAI GÁC CỔNG — TINH ANH (TOWERING HORNED DEMON PROCEDURAL RIG + COLOSSAL ĐẠI ĐAO) ---
const QS_COL = {
  skinBase: hexToAbgr('#543d38'),
  skinHi: hexToAbgr('#7d5e55'),
  skinShade: hexToAbgr('#2e211f'),
  backSkinBase: darkenHex('#543d38', 0.72),
  backSkinHi: darkenHex('#7d5e55', 0.72),
  backSkinShade: darkenHex('#2e211f', 0.72),
  bronzeBase: hexToAbgr('#87653c'),
  bronzeHi: hexToAbgr('#cfa156'),
  bronzeDark: hexToAbgr('#4d3922'),
  backBronzeBase: darkenHex('#87653c', 0.72),
  ironBase: hexToAbgr('#35303d'),
  ironHi: hexToAbgr('#5f586e'),
  ironDark: hexToAbgr('#1a171f'),
  maskBase: hexToAbgr('#731c28'),
  maskHi: hexToAbgr('#b02c3d'),
  tusk: hexToAbgr('#f0e7d8'),
  hornBase: hexToAbgr('#8a7d75'),
  hornTip: hexToAbgr('#e3d9ce'),
  eyeCore: hexToAbgr('#ff4a3d'),
  eyeGold: hexToAbgr('#ffe680'),
  sashBase: hexToAbgr('#941b28'),
  sashDark: hexToAbgr('#4d0f17'),
};

export function renderQuySaiRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { windupGlint: Vec2 | null; isAttack: boolean; topY: number } {
  const pose: QuySaiRigPose = solveQuySaiPose(e, time);
  const rig = getBossRigCanvas();
  rig.clear();

  // 1. Back heavy leg (25% darker for side-profile depth)
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 3.3, QS_COL.backSkinBase, QS_COL.backSkinHi, QS_COL.backSkinShade);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 2.8, QS_COL.ironDark, QS_COL.backBronzeBase, QS_COL.ironDark);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 2.2, QS_COL.ironDark, QS_COL.ironBase, QS_COL.ironDark);

  // 2. Back muscular arm gripping colossal blade
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 2.8, QS_COL.backSkinBase, QS_COL.backSkinHi, QS_COL.backSkinShade);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 2.4, QS_COL.backBronzeBase, QS_COL.bronzeBase, QS_COL.bronzeDark);

  // 3. Massive Muscular Demon Torso + Dark Bronze War-Kilt (Khố giáp đồng đen) + Crimson Sash
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 5.8, QS_COL.skinBase, QS_COL.skinHi, QS_COL.skinShade);
  // Bronze pectoral strap & shoulder harness
  rig.fillCapsule(pose.hip.x - 1, pose.hip.y - 2, pose.chest.x + 2, pose.chest.y + 1, 2.0, QS_COL.bronzeBase, QS_COL.bronzeHi, QS_COL.bronzeDark);
  // Dark bronze war-kilt plates + crimson war sash hanging at hips
  rig.fillCapsule(pose.hip.x - 2, pose.hip.y - 1, pose.hip.x + 3, pose.hip.y + 7, 3.6, QS_COL.bronzeBase, QS_COL.bronzeHi, QS_COL.bronzeDark);
  rig.fillCapsule(pose.hip.x + 1, pose.hip.y + 1, pose.hip.x + 2, pose.hip.y + 10, 1.8, QS_COL.sashBase, QS_COL.maskHi, QS_COL.sashDark);

  // 4. Front heavy leg with bronze-trimmed iron greaves
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 3.4, QS_COL.skinBase, QS_COL.skinHi, QS_COL.skinShade);
  rig.fillCircle(pose.frontLeg.knee.x + 1, pose.frontLeg.knee.y, 2.9, QS_COL.bronzeBase, QS_COL.bronzeHi);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 2.9, QS_COL.ironBase, QS_COL.ironHi, QS_COL.ironDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 2.3, QS_COL.ironBase, QS_COL.bronzeHi, QS_COL.ironDark);

  // 5. Ferocious Horned Crimson Demon Mask Head (Side-Profile)
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 4.6, QS_COL.maskBase, QS_COL.maskHi);
  // Curved demon horn sweeping upward-forward!
  rig.fillCapsule(hx - 1, hy - 3, hx + 4, hy - 11, 1.5, QS_COL.hornBase, QS_COL.hornTip, QS_COL.bronzeDark);
  rig.fillCapsule(hx - 3, hy - 3, hx - 6, hy - 9, 1.2, QS_COL.hornBase, QS_COL.hornTip, QS_COL.bronzeDark);
  // Blazing eye & snarling white tusks
  rig.setLocalPx(hx + 3, hy - 1, pose.isWindup ? QS_COL.eyeGold : QS_COL.eyeCore);
  rig.setLocalPx(hx + 2, hy - 1, QS_COL.eyeCore);
  rig.setLocalPx(hx + 4, hy + 2, QS_COL.tusk);
  rig.setLocalPx(hx + 4, hy + 1, QS_COL.tusk);
  rig.setLocalPx(hx + 2, hy + 3, QS_COL.tusk);

  // 6. Front Muscular Arm + Iron-Spiked Pauldron + COLOSSAL SERRATED ĐẠI ĐAO!
  rig.fillCircle(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, 4.2, QS_COL.ironBase, QS_COL.bronzeHi);
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 3.0, QS_COL.skinBase, QS_COL.skinHi, QS_COL.skinShade);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 2.6, QS_COL.bronzeBase, QS_COL.bronzeHi, QS_COL.bronzeDark);

  // Mount colossal notched serrated Đại Đao to bladeSocket!
  rig.blitRotatedWeapon(pose.bladeSocket, DAI_DAO_GRID, 1.12);
  rig.fillCircle(pose.frontArm.hand.x, pose.frontArm.hand.y, 2.2, QS_COL.ironBase, QS_COL.bronzeHi);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  const windupGlint = pose.isWindup
    ? {
        x: cx + e.facing * (pose.bladeSocket.x + Math.cos(pose.bladeSocket.angle) * 28),
        y: bottomY + (pose.bladeSocket.y + Math.sin(pose.bladeSocket.angle) * 28),
      }
    : null;

  return {
    windupGlint,
    isAttack: pose.isAttack,
    topY: bottomY + pose.head.y - 14,
  };
}

// --- WEAPON GRIDS FOR ZONE 2 ENEMIES ---

// Bone-Wood Warbow (Cung Xương Khô)
const CUNG_XUONG_GRID = compileWeaponGrid(
  [
    '   bb   ',
    '  bB s  ',
    '  b  s  ',
    ' bB  s  ',
    ' b   s  ',
    ' bB  s  ',
    '  b  s  ',
    '  bB s  ',
    '   bb   ',
  ],
  {
    b: '#5c4632',
    B: '#c9b89b',
    s: '#a69d94',
  },
  2,
  4,
);

// Colossal Bronze Soup Ladle (Muôi Đồng Khổng Lồ — dripping green Canh Vong Tình!)
const MUOI_DONG_GRID = compileWeaponGrid(
  [
    '                          bBBb  ',
    '                        bBgggBB ',
    '  ddDDDDDDDDDDDDDDDDDDDDBgGGgGB ',
    '  bBBBBBBBBBBBBBBBBBBBBBBbggBBb ',
    '                        bBBBBb  ',
    '                          bbbb  ',
  ],
  {
    d: '#3d2c1a',
    D: '#6e502d',
    b: '#4a3620',
    B: '#b88a44',
    g: '#2ea86a',
    G: '#7dffb2',
  },
  7,
  3,
);

// --- RENDER KẺ ĐỊCH 3: CUNG THỦ XƯƠNG KHÔ (SKELETON ARCHER PROCEDURAL RIG) ---
const CT_COL = {
  boneBase: hexToAbgr('#d1cbbd'),
  boneHi: hexToAbgr('#f5f0e4'),
  boneShade: hexToAbgr('#8c867a'),
  backBoneBase: darkenHex('#d1cbbd', 0.72),
  backBoneHi: darkenHex('#f5f0e4', 0.72),
  backBoneShade: darkenHex('#8c867a', 0.72),
  hoodBase: hexToAbgr('#2c1c24'),
  hoodHi: hexToAbgr('#4d2f3d'),
  hoodDark: hexToAbgr('#170e13'),
  quiverBase: hexToAbgr('#543722'),
  quiverHi: hexToAbgr('#8a5c38'),
  eyeCore: hexToAbgr('#ff7733'),
  eyeGold: hexToAbgr('#ffe580'),
};

export function renderCungThuRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; arrowTip: Vec2 | null } {
  const pose: CungThuRigPose = solveCungThuPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Quiver on back
  rig.fillCapsule(
    pose.chest.x - 4,
    pose.chest.y - 3,
    pose.hip.x - 3,
    pose.hip.y - 1,
    1.9,
    CT_COL.quiverBase,
    CT_COL.quiverHi,
    CT_COL.hoodDark,
  );

  // Back leg
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.15, CT_COL.backBoneBase, CT_COL.backBoneHi, CT_COL.backBoneShade);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.05, CT_COL.backBoneBase, CT_COL.backBoneHi, CT_COL.backBoneShade);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 0.95, CT_COL.backBoneShade, CT_COL.backBoneBase, CT_COL.backBoneShade);

  // Back drawing arm
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.05, CT_COL.backBoneBase, CT_COL.backBoneHi, CT_COL.backBoneShade);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.0, CT_COL.backBoneBase, CT_COL.backBoneHi, CT_COL.backBoneShade);

  // Tattered dark-crimson archer cloak & exposed skeleton ribcage
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 2.6, CT_COL.hoodBase, CT_COL.hoodHi, CT_COL.hoodDark);
  const mx = (pose.hip.x + pose.chest.x) * 0.5;
  const my = (pose.hip.y + pose.chest.y) * 0.5;
  rig.setLocalPx(mx + 1, my - 2, CT_COL.boneHi);
  rig.setLocalPx(mx + 2, my - 2, CT_COL.boneBase);
  rig.setLocalPx(mx + 1, my, CT_COL.boneHi);
  rig.setLocalPx(mx + 2, my, CT_COL.boneBase);

  // Front leg
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.25, CT_COL.boneBase, CT_COL.boneHi, CT_COL.boneShade);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.15, CT_COL.boneBase, CT_COL.boneHi, CT_COL.boneShade);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.0, CT_COL.boneShade, CT_COL.boneBase, CT_COL.boneShade);

  // Hooded skull with blazing amber-orange eye
  rig.fillCircle(pose.head.x - 0.5, pose.head.y - 0.5, 3.2, CT_COL.hoodBase, CT_COL.hoodHi);
  rig.fillCircle(pose.head.x + 0.5, pose.head.y, 2.4, CT_COL.boneBase, CT_COL.boneHi);
  rig.setLocalPx(pose.head.x + 2, pose.head.y, pose.isDrawing ? CT_COL.eyeGold : CT_COL.eyeCore);
  rig.setLocalPx(pose.head.x + 1, pose.head.y, CT_COL.eyeCore);

  // Front bow arm + bone warbow
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.15, CT_COL.boneBase, CT_COL.boneHi, CT_COL.boneShade);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.05, CT_COL.boneBase, CT_COL.boneHi, CT_COL.boneShade);
  rig.blitRotatedWeapon(pose.bowSocket, CUNG_XUONG_GRID, 1.05);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  let arrowTip: Vec2 | null = null;
  if (pose.isDrawing && variant === 'normal') {
    const tipX = Math.round(cx + e.facing * (pose.bowSocket.x + 6));
    const tipY = Math.round(bottomY + pose.bowSocket.y);
    arrowTip = { x: tipX, y: tipY };
    // Nocked flaming arrow shaft & blazing tip
    ctx.fillStyle = '#c9b89b';
    ctx.fillRect(Math.round(cx + e.facing * (pose.bowSocket.x - 5)), tipY, 11, 1);
    ctx.fillStyle = '#ff6a26';
    ctx.fillRect(tipX - 2, tipY - 2, 4, 4);
    ctx.fillStyle = '#fff1a6';
    ctx.fillRect(tipX - 1, tipY - 1, 2, 2);
  }

  return {
    topY: bottomY + pose.head.y - 10,
    arrowTip,
  };
}

// --- RENDER MINI-BOSS: MẠNH BÀ (BIẾN DỊ) (HUNCHED BLIND CRONE + BUBBLING CAULDRON + BRONZE LADLE) ---
const MB_COL = {
  robeBase: hexToAbgr('#1b2a44'),
  robeHi: hexToAbgr('#2f4a73'),
  robeDark: hexToAbgr('#0e1626'),
  backRobeBase: darkenHex('#1b2a44', 0.72),
  backRobeHi: darkenHex('#2f4a73', 0.72),
  backRobeDark: darkenHex('#0e1626', 0.72),
  skinBase: hexToAbgr('#8c948a'),
  skinHi: hexToAbgr('#bcc4ba'),
  skinShade: hexToAbgr('#535952'),
  hairBase: hexToAbgr('#9ca6ad'),
  hairHi: hexToAbgr('#dce5eb'),
  eyeGlow: hexToAbgr('#ffffff'),
  eyeHalo: hexToAbgr('#a8f5e0'),
  eyeRage: hexToAbgr('#ff3b3b'),
  cauldronDark: hexToAbgr('#1e2624'),
  cauldronBase: hexToAbgr('#3b4a42'),
  cauldronRim: hexToAbgr('#8c7142'),
  soupDark: hexToAbgr('#1b8a4e'),
  soupBright: hexToAbgr('#7dffad'),
  rageDark: hexToAbgr('#b81424'),
  rageMid: hexToAbgr('#ff4d2e'),
  rageBright: hexToAbgr('#ffe58c'),
  sashGold: hexToAbgr('#b08946'),
};

export function renderManhBaRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; ladleTip: Vec2 | null; isPerilous: boolean; isSpinning: boolean } {
  const pose: ManhBaRigPose = solveManhBaPose(e, time);
  const rig = getBossRigCanvas();
  rig.clear();

  const p2 = pose.isPhase2;

  // 1. Massive Bubbling Bronze-Jade Cauldron strapped to her hunched back (boils crimson flames in Phase 2!)
  const cxPot = pose.cauldron.x;
  const cyPot = pose.cauldron.y;
  rig.fillCircle(cxPot, cyPot + 2, 7.6, MB_COL.cauldronBase, MB_COL.cauldronRim);
  rig.fillCircle(cxPot - 1, cyPot + 3, 6.2, MB_COL.cauldronDark, MB_COL.cauldronBase);
  const liquidDark = p2 ? MB_COL.rageDark : MB_COL.soupDark;
  const liquidBright = p2 ? MB_COL.rageBright : MB_COL.soupBright;
  for (let rx = -6; rx <= 6; rx++) {
    rig.setLocalPx(cxPot + rx, cyPot - 5, MB_COL.cauldronRim);
    rig.setLocalPx(cxPot + rx, cyPot - 4, liquidDark);
    if (Math.abs(rx) <= 4) {
      rig.setLocalPx(cxPot + rx, cyPot - 5, liquidBright);
    }
  }
  const bOff = Math.sin(time * (p2 ? 12.5 : 7.5)) * 2.5;
  if (p2) {
    // Phase 2 Enrage: Boiling crimson-gold flames erupting from cauldron!
    rig.fillCircle(cxPot, cyPot - 7 - Math.abs(bOff), 2.8, MB_COL.rageDark, MB_COL.rageMid);
    rig.fillCircle(cxPot - 2.5, cyPot - 9 - Math.abs(Math.cos(time * 11) * 3), 2.0, MB_COL.rageMid, MB_COL.rageBright);
    rig.fillCircle(cxPot + 2.5, cyPot - 10 - Math.abs(bOff), 1.8, MB_COL.rageMid, MB_COL.rageBright);
  } else {
    rig.fillCircle(cxPot - 2, cyPot - 7 - Math.abs(bOff), 1.4, MB_COL.soupDark, MB_COL.soupBright);
    rig.fillCircle(cxPot + 2.5, cyPot - 8 - Math.abs(Math.cos(time * 6.2) * 2.5), 1.2, MB_COL.soupDark, MB_COL.soupBright);
  }

  // 2. Back tattered dark-blue robe hem & back leg
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 3.0, MB_COL.backRobeBase, MB_COL.backRobeHi, MB_COL.backRobeDark);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 2.4, MB_COL.backRobeDark, MB_COL.backRobeBase, MB_COL.backRobeDark);

  // 3. Back withered arm
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 2.3, MB_COL.backRobeBase, MB_COL.backRobeHi, MB_COL.backRobeDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.8, MB_COL.skinShade, MB_COL.skinBase, MB_COL.skinShade);

  // 4. Hunched tattered dark-blue robe torso & frayed hanging sleeves/skirt
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 5.4, MB_COL.robeBase, MB_COL.robeHi, MB_COL.robeDark);
  const sway = Math.sin(time * (p2 ? 5.2 : 3.4)) * 1.6;
  rig.fillCapsule(pose.hip.x - 3, pose.hip.y, pose.hip.x - 5 + sway, pose.hip.y + 13, 3.8, MB_COL.robeDark, MB_COL.robeBase, MB_COL.robeDark);
  rig.fillCapsule(pose.hip.x + 1, pose.hip.y, pose.hip.x + 3 + sway * 0.5, pose.hip.y + 12, 3.4, MB_COL.robeBase, MB_COL.robeHi, MB_COL.robeDark);
  rig.fillCapsule(pose.chest.x - 3, pose.chest.y - 1, pose.hip.x + 2, pose.hip.y - 2, 1.4, MB_COL.cauldronRim, MB_COL.sashGold, MB_COL.robeDark);

  // 5. Front leg stepping beneath tattered robe
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 2.8, MB_COL.robeBase, MB_COL.robeHi, MB_COL.robeDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 2.1, MB_COL.skinShade, MB_COL.skinBase, MB_COL.skinShade);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.8, MB_COL.robeDark, MB_COL.robeBase, MB_COL.robeDark);

  // 6. Eerie Blind Crone Head: pale gaunt face, wispy grey-white hair, GLOWING WHITE/CRIMSON EYES!
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCapsule(hx - 2, hy - 2, hx - 7, hy + 4 + sway * 0.6, 2.2, MB_COL.hairBase, MB_COL.hairHi, MB_COL.skinShade);
  rig.fillCircle(hx, hy, 4.1, MB_COL.skinBase, MB_COL.skinHi);
  rig.fillCapsule(hx - 4, hy - 2, hx + 2, hy - 4, 2.2, MB_COL.robeBase, MB_COL.robeHi, MB_COL.robeDark);
  rig.setLocalPx(hx + 2, hy - 1, p2 ? MB_COL.eyeRage : MB_COL.eyeHalo);
  rig.setLocalPx(hx + 3, hy - 1, MB_COL.eyeGlow);
  rig.setLocalPx(hx + 3, hy, p2 ? MB_COL.eyeRage : MB_COL.eyeHalo);

  // 7. Front arm in draping sleeve + COLOSSAL BRONZE SOUP LADLE!
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 2.7, MB_COL.robeBase, MB_COL.robeHi, MB_COL.robeDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 2.0, MB_COL.skinBase, MB_COL.skinHi, MB_COL.skinShade);
  rig.blitRotatedWeapon(pose.ladleSocket, MUOI_DONG_GRID, 1.15);
  rig.fillCircle(pose.frontArm.hand.x, pose.frontArm.hand.y, 1.9, MB_COL.skinBase, MB_COL.skinHi);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // Spinning toxic emerald / crimson whirlwind rings during Perilous Spin attack!
  if (pose.isSpinning && variant === 'normal') {
    ctx.save();
    ctx.translate(cx, bottomY - 22);
    ctx.strokeStyle = p2 ? 'rgba(255, 38, 38, 0.85)' : 'rgba(255, 58, 58, 0.72)';
    ctx.lineWidth = p2 ? 6 : 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = p2 ? 'rgba(255, 208, 102, 0.92)' : 'rgba(110, 255, 168, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 28, 8, 0, pose.spinPhase % (Math.PI * 2), (pose.spinPhase % (Math.PI * 2)) + Math.PI * 1.4);
    ctx.stroke();
    ctx.restore();
  }

  const ladleTip = pose.isWindup
    ? {
        x: cx + e.facing * (pose.ladleSocket.x + Math.cos(pose.ladleSocket.angle) * 26),
        y: bottomY + (pose.ladleSocket.y + Math.sin(pose.ladleSocket.angle) * 26),
      }
    : null;

  return {
    topY: bottomY + pose.head.y - 16,
    ladleTip,
    isPerilous: pose.isPerilous,
    isSpinning: pose.isSpinning,
  };
}

// --- RENDER MINI-BOSS: HUYẾT MÃ (QUỶ HÚT MÁU) — GAUNT CRIMSON-BLACK FLAMING WARHORSE ---
const HM_COL = {
  hideDark: hexToAbgr('#12090c'),
  hideBase: hexToAbgr('#2b1118'),
  hideHi: hexToAbgr('#5e1d2a'),
  backHide: darkenHex('#2b1118', 0.7),
  backHideHi: darkenHex('#5e1d2a', 0.7),
  ribBone: hexToAbgr('#c9b9a6'),
  ribHi: hexToAbgr('#f2e6d5'),
  skullBase: hexToAbgr('#cfc2b0'),
  skullHi: hexToAbgr('#f7efe1'),
  skullShade: hexToAbgr('#786c60'),
  hornBase: hexToAbgr('#4a2026'),
  hornTip: hexToAbgr('#e8d5bd'),
  flameDark: hexToAbgr('#b8141f'),
  flameMid: hexToAbgr('#ff4e1c'),
  flameBright: hexToAbgr('#ffe580'),
  fang: hexToAbgr('#ffffff'),
  bridleGold: hexToAbgr('#c9973e'),
};

export function renderHuyetMaRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; mouthPos: Vec2; isFireSweep: boolean; fireAngle: number } {
  const pose: HuyetMaRigPose = solveHuyetMaPose(e, time);
  const rig = getBossRigCanvas();
  rig.clear();

  const drawHorseLeg = (leg: LegJoints, isBack: boolean) => {
    const base = isBack ? HM_COL.backHide : HM_COL.hideBase;
    const hi = isBack ? HM_COL.backHideHi : HM_COL.hideHi;
    rig.fillCapsule(leg.hip.x, leg.hip.y, leg.knee.x, leg.knee.y, 2.3, base, hi, HM_COL.hideDark);
    rig.fillCapsule(leg.knee.x, leg.knee.y, leg.ankle.x, leg.ankle.y, 1.6, HM_COL.skullShade, HM_COL.ribBone, HM_COL.hideDark);
    // Blazing hellfire hoof!
    const flicker = Math.sin(time * 18 + leg.ankle.x) * 1.1;
    rig.fillCircle(leg.ankle.x + 1, leg.ankle.y - 0.5, 2.2, HM_COL.flameDark, HM_COL.flameMid);
    rig.fillCircle(leg.ankle.x, leg.ankle.y - 2.2 - Math.abs(flicker), 1.5, HM_COL.flameMid, HM_COL.flameBright);
  };

  // 1. Flaming crimson horse tail whipping behind rump
  rig.fillCapsule(pose.rump.x - 1, pose.rump.y - 1, pose.tailTip.x, pose.tailTip.y, 2.2, HM_COL.flameDark, HM_COL.flameMid, HM_COL.hideDark);
  rig.fillCapsule(pose.rump.x - 3, pose.rump.y - 2, pose.tailTip.x - 2, pose.tailTip.y - 2, 1.3, HM_COL.flameMid, HM_COL.flameBright, HM_COL.flameDark);

  // 2. Back legs (far side)
  drawHorseLeg(pose.backHindLeg, true);
  drawHorseLeg(pose.backForeLeg, true);

  // 3. Gaunt muscular barrel torso + exposed pale bone ribcage striations
  rig.fillCapsule(pose.rump.x, pose.rump.y, pose.chest.x, pose.chest.y, 6.2, HM_COL.hideBase, HM_COL.hideHi, HM_COL.hideDark);
  for (let i = 0; i < 4; i++) {
    const t = 0.22 + i * 0.19;
    const rx = pose.rump.x + (pose.chest.x - pose.rump.x) * t;
    const ry = pose.rump.y + (pose.chest.y - pose.rump.y) * t;
    rig.fillCapsule(rx, ry - 3, rx - 1, ry + 3.5, 0.9, HM_COL.ribBone, HM_COL.ribHi, HM_COL.skullShade);
  }
  // Tattered blood-stained iron saddle harness
  const midX = (pose.rump.x + pose.chest.x) * 0.5;
  const midY = (pose.rump.y + pose.chest.y) * 0.5;
  rig.fillCapsule(midX - 2, midY - 6, midX + 3, midY - 4, 2.0, HM_COL.flameDark, HM_COL.bridleGold, HM_COL.hideDark);

  // 4. Front legs (near side)
  drawHorseLeg(pose.frontHindLeg, false);
  drawHorseLeg(pose.frontForeLeg, false);

  // 5. Arched bony neck + blazing crimson flame mane
  rig.fillCapsule(pose.chest.x, pose.chest.y - 1, pose.neckMid.x, pose.neckMid.y, 4.1, HM_COL.hideBase, HM_COL.hideHi, HM_COL.hideDark);
  rig.fillCapsule(pose.neckMid.x, pose.neckMid.y, pose.head.x - 2, pose.head.y + 1, 3.2, HM_COL.hideBase, HM_COL.hideHi, HM_COL.hideDark);
  // Flame mane spikes along back of neck
  for (let m = 0; m < 4; m++) {
    const mt = m / 3;
    const mx = pose.chest.x + (pose.head.x - pose.chest.x) * mt - 3.5;
    const my = pose.chest.y + (pose.head.y - pose.chest.y) * mt - 3.5;
    const fH = 2.5 + Math.abs(Math.sin(time * 15 + m * 1.4)) * 2.5;
    rig.fillCapsule(mx, my, mx - 3, my - fH, 1.4, HM_COL.flameDark, HM_COL.flameBright, HM_COL.flameDark);
  }

  // 6. Horned Demonic Warhorse Skull, Iron Bridle, Blazing Crimson Eye & White Vampire Fangs!
  const hx = pose.head.x;
  const hy = pose.head.y;
  // Curved ram-demon horns swept back from brow
  rig.fillCapsule(hx - 2, hy - 3, hx - 9, hy - 10, 1.5, HM_COL.hornBase, HM_COL.hornTip, HM_COL.hideDark);
  rig.fillCapsule(hx, hy - 4, hx - 4, hy - 12, 1.2, HM_COL.hornBase, HM_COL.hornTip, HM_COL.hideDark);
  // Cranium & elongated upper muzzle
  rig.fillCircle(hx, hy, 4.1, HM_COL.skullBase, HM_COL.skullHi);
  rig.fillCapsule(hx + 1, hy - 1, hx + 8.5, hy + 1.5, 2.3, HM_COL.skullBase, HM_COL.skullHi, HM_COL.skullShade);
  // Articulated lower jaw opening during blood_bite & fire_sweep_180!
  const jawDrop = 2.0 + pose.jawOpen * 4.2;
  rig.fillCapsule(hx, hy + 2.5, hx + 7.5, hy + 2.5 + jawDrop, 1.5, HM_COL.skullShade, HM_COL.skullBase, HM_COL.hideDark);
  // Gleaming vampire fangs + glowing mouth core
  rig.setLocalPx(hx + 7, hy + 3, HM_COL.fang);
  rig.setLocalPx(hx + 7, hy + 4, HM_COL.fang);
  rig.setLocalPx(hx + 5, hy + 3, HM_COL.fang);
  if (pose.jawOpen > 0.5) {
    rig.fillCircle(hx + 4.5, hy + 3 + jawDrop * 0.4, 1.5, HM_COL.flameMid, HM_COL.flameBright);
  }
  // Iron-gold demonic bridle ring (Vòng Cương Huyết Mã!)
  rig.setLocalPx(hx + 4, hy + 1, HM_COL.bridleGold);
  rig.setLocalPx(hx + 3, hy + 2, HM_COL.bridleGold);
  // Piercing scarlet eye
  rig.setLocalPx(hx + 2, hy - 1, HM_COL.flameMid);
  rig.setLocalPx(hx + 3, hy - 1, HM_COL.flameBright);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  const mouthPos: Vec2 = {
    x: cx + e.facing * (hx + 9),
    y: bottomY + hy + 3,
  };

  // Visual roaring crimson fire cone during 180° anti-air fire sweep!
  if (pose.isFireSweep && variant === 'normal') {
    ctx.save();
    ctx.translate(mouthPos.x, mouthPos.y);
    ctx.scale(e.facing, 1);
    ctx.rotate(pose.fireAngle);
    ctx.fillStyle = 'rgba(220, 26, 36, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(68, -18);
    ctx.lineTo(74, 0);
    ctx.lineTo(68, 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 168, 56, 0.72)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(48, -9);
    ctx.lineTo(54, 0);
    ctx.lineTo(48, 9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  return {
    topY: bottomY + hy - 15,
    mouthPos,
    isFireSweep: pose.isFireSweep,
    fireAngle: pose.fireAngle,
  };
}



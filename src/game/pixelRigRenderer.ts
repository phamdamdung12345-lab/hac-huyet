import { RANGED_WEAPON_DEFINITIONS, WEAPON_DEFINITIONS } from './constants';
import {
  ArmorVisualSpec,
  compileOffHandWeaponRigPixels,
  compileRangedRigPixels,
  compileWeaponRigPixels,
  getArmorVisualSpec,
} from './equipmentVisuals';
import { SummonCompanionEntity } from './summonSystem';
import {
  CungThuLuaDenRigPose,
  CungThuRigPose,
  ElderNpcRigPose,
  HuyetMaRigPose,
  LegJoints,
  LinhThuyBinhRigPose,
  ManhBaRigPose,
  MocTinhRigPose,
  PhuThuySuongMuRigPose,
  PlayerRigPose,
  QuySaiRigPose,
  solveCungThuLuaDenPose,
  solveCungThuPose,
  solveElderNpcPose,
  solveHuyetMaPose,
  solveLinhThuyBinhPose,
  solveManhBaPose,
  solveMocTinhPose,
  solvePhuThuySuongMuPose,
  solvePlayerPose,
  solveQuySaiPose,
  solveTanBinhPose,
  solveThuyQuyPose,
  solveTranHacThuyPose,
  solveVongHonPose,
  TanBinhRigPose,
  ThuyQuyRigPose,
  TranHacThuyRigPose,
  Vec2,
  VongHonRigPose,
  WeaponSocket,
} from './skeletalRig';
import { ArmorId, EnemyEntity, PlayerState, RangedWeaponId, WeaponId } from './types';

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

const offHandRigGridCache = new Map<string, WeaponSpriteGrid | null>();

function getOffHandBladeGrid(weaponId: WeaponId, level: number): WeaponSpriteGrid | null {
  const tierKey = level >= 2 ? 2 : level >= 1 ? 1 : 0;
  const cacheKey = `${weaponId}:${tierKey}`;
  if (offHandRigGridCache.has(cacheKey)) return offHandRigGridCache.get(cacheKey) ?? null;
  const compiled = compileOffHandWeaponRigPixels(weaponId, tierKey);
  if (!compiled) {
    offHandRigGridCache.set(cacheKey, null);
    return null;
  }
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
  offHandRigGridCache.set(cacheKey, grid);
  return grid;
}

const rangedRigGridCache = new Map<RangedWeaponId, WeaponSpriteGrid>();

function getRangedGrid(rangedId: RangedWeaponId): WeaponSpriteGrid {
  const cached = rangedRigGridCache.get(rangedId);
  if (cached) return cached;
  const compiled = compileRangedRigPixels(rangedId);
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
  rangedRigGridCache.set(rangedId, grid);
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

  public drawLine(x0: number, y0: number, x1: number, y1: number, abgr: number) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) * 1.4));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      this.setLocalPx(x0 + dx * t, y0 + dy * t, abgr);
    }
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

  public fillQuad(
    a: Vec2,
    b: Vec2,
    c: Vec2,
    d: Vec2,
    baseAbgr: number,
    shadeAbgr?: number,
  ) {
    const minX = Math.floor(Math.min(a.x, b.x, c.x, d.x));
    const maxX = Math.ceil(Math.max(a.x, b.x, c.x, d.x));
    const minY = Math.floor(Math.min(a.y, b.y, c.y, d.y));
    const maxY = Math.ceil(Math.max(a.y, b.y, c.y, d.y));
    const inTri = (px: number, py: number, p0: Vec2, p1: Vec2, p2: Vec2) => {
      const d1 = (px - p1.x) * (p0.y - p1.y) - (p0.x - p1.x) * (py - p1.y);
      const d2 = (px - p2.x) * (p1.y - p2.y) - (p1.x - p2.x) * (py - p2.y);
      const d3 = (px - p0.x) * (p2.y - p0.y) - (p2.x - p0.x) * (py - p0.y);
      const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
      const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
      return !(hasNeg && hasPos);
    };
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (inTri(x, y, a, b, c) || inTri(x, y, a, c, d)) {
          const isEdgeShade = shadeAbgr !== undefined && (x === minX || y === maxY);
          this.setLocalPx(x, y, isEdgeShade ? shadeAbgr : baseAbgr);
        }
      }
    }
  }

  // Nearest-neighbor rotated pixel-art weapon sprite blitter attached to a hand socket!
  // Supports dynamic horizontal perspective foreshortening (socket.scaleX = cos(sweepTheta))!
  public blitRotatedWeapon(
    socket: WeaponSocket,
    grid: WeaponSpriteGrid,
    scale = 1,
  ) {
    if (!socket.visible) return;
    const cos = Math.cos(socket.angle);
    const sin = Math.sin(socket.angle);
    const projX = socket.scaleX ?? 1;
    const stretchFill = scale > 1.05 || Math.abs(projX) > 1.05;
    for (let i = 0; i < grid.pixels.length; i++) {
      const p = grid.pixels[i];
      const relX = (p.x - grid.pivotX) * scale * projX;
      const relY = (p.y - grid.pivotY) * scale;
      const rx = socket.x + relX * cos - relY * sin;
      const ry = socket.y + relX * sin + relY * cos;
      this.setLocalPx(rx, ry, p.color);
      if (stretchFill) {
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
  if (!playerRigCanvas) playerRigCanvas = new PixelRigCanvas(128, 22);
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

  const style = pal.spec.headgearStyle;
  if (style === 'hood') {
    // Giáp Vải Đay Hành Giả: Draped earthy-hemp traveler hood shadowing upper face
    for (let y = -6; y <= 2; y++) {
      const wLeft = y === -6 ? -3 : y === -5 ? -4 : -5;
      const wRight = y <= -2 ? (y === -6 ? 2 : 4) : y === -1 ? 4 : -1;
      for (let x = wLeft; x <= wRight; x++) {
        const col = y <= -4 && x > 0 ? pal.helmSpec : x > 0 ? pal.helmHi : x < -3 ? pal.helmDark : pal.helmBase;
        plot(x, y, col);
      }
    }
    plot(-5, 3, pal.helmDark);
    plot(-4, 3, pal.helmBase);
  } else if (style === 'ranger_hat') {
    // Giáp Da Thợ Săn Núi Tản: Broad mountain ranger hat with brass band
    for (let y = -6; y <= -3; y++) {
      const wLeft = y === -6 ? -2 : -3;
      const wRight = y === -6 ? 2 : 3;
      for (let x = wLeft; x <= wRight; x++) {
        plot(x, y, y === -3 ? pal.trimBase : y === -6 ? pal.helmSpec : x > 0 ? pal.helmHi : pal.helmBase);
      }
    }
    for (let x = -7; x <= 7; x++) {
      plot(x, -2, x > 2 ? pal.helmHi : x < -3 ? pal.helmDark : pal.helmBase);
    }
    for (let x = -6; x <= 6; x++) {
      plot(x, -1, pal.helmDark);
    }
  } else if (style === 'conical_helm') {
    // Giáp Sắt Tuần Đinh Hậu Lê: Conical Đại Việt iron war helm (nón trụ chóp sắt)
    plot(0, -8, pal.trimHi);
    plot(0, -7, pal.trimBase);
    for (let y = -6; y <= -2; y++) {
      const span = y === -6 ? 1 : y === -5 ? 2 : y === -4 ? 3 : y === -3 ? 4 : 5;
      for (let x = -span; x <= span; x++) {
        plot(x, y, x >= span - 1 ? pal.helmSpec : x > 0 ? pal.helmHi : x < -span + 2 ? pal.helmDark : pal.helmBase);
      }
    }
    for (let x = -6; x <= 6; x++) {
      plot(x, -1, x >= -1 && x <= 2 ? pal.trimHi : pal.helmDark);
    }
    plot(-3, 0, pal.helmBase);
    plot(-3, 1, pal.helmDark);
    plot(-2, 2, pal.helmDark);
  } else if (style === 'horned_helm') {
    // Trọng Giáp Hộ Vệ Đền Tản: Massive bronze-iron guardian plate helm with curved Sơn Thần horns!
    for (let y = -6; y <= -2; y++) {
      const wLeft = y === -6 ? -3 : -4;
      const wRight = y === -6 ? 3 : 4;
      for (let x = wLeft; x <= wRight; x++) {
        plot(x, y, y === -6 ? pal.helmSpec : x > 0 ? pal.helmHi : x < -2 ? pal.helmDark : pal.helmBase);
      }
    }
    // Curved golden-bronze horns sweeping up & forward
    plot(-3, -7, pal.trimBase);
    plot(-4, -8, pal.trimHi);
    plot(-5, -9, pal.trimHi);
    plot(2, -7, pal.trimBase);
    plot(3, -8, pal.trimHi);
    plot(4, -9, pal.trimHi);
    // Engraved golden brow plate & iron cheek-guards
    for (let x = -5; x <= 5; x++) {
      plot(x, -1, x >= -1 && x <= 4 ? pal.trimHi : pal.helmDark);
    }
    plot(-2, 0, pal.helmBase);
    plot(-2, 1, pal.helmBase);
    plot(-1, 2, pal.helmDark);
    plot(0, 2, pal.trimBase);
  } else {
    // Helm / Torn Khăn Đóng (Chiến Bào Lam Sơn, Giáp Sắt Trấn Nam, Giáp Vảy Giao Long)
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

  // 2b. Dual-wield Off-hand weapon mounted on backArm hand (e.g. Song Chùy Đồng Cổ!)
  if (pose.offHandWeaponSocket?.visible) {
    const offGrid = getOffHandBladeGrid(p.equippedWeapon ?? 'huyet_linh_dao', p.weaponLevel ?? 0);
    if (offGrid) {
      rig.blitRotatedWeapon(pose.offHandWeaponSocket, offGrid, 1);
      rig.fillCircle(pose.backArm.hand.x, pose.backArm.hand.y, 1.25, pal.gloveBase, pal.gloveHi);
    }
  }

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

  // 9. SEPARATE ARTICULATED WEAPON / RANGED / INCENSE LAYER mounted strictly to active socket!
  if (pose.rangedSocket?.visible && p.equippedRanged) {
    const rangedGrid = getRangedGrid(p.equippedRanged);
    rig.blitRotatedWeapon(pose.rangedSocket, rangedGrid, 1);
    const rDef = RANGED_WEAPON_DEFINITIONS[p.equippedRanged];
    if (rDef?.rangedKind === 'bow') {
      // Crisp drawn bowstring linking bow limb tips back toward left drawing hand!
      const bx = pose.rangedSocket.x;
      const by = pose.rangedSocket.y;
      const strCol = hexToAbgr('#e8dcc4');
      rig.drawLine(bx - 3, by - 5, pose.backArm.hand.x, pose.backArm.hand.y, strCol);
      rig.drawLine(bx - 3, by + 5, pose.backArm.hand.x, pose.backArm.hand.y, strCol);
    }
    rig.fillCircle(pose.frontArm.hand.x, pose.frontArm.hand.y, 1.35, pal.gloveBase, pal.gloveHi);
  } else if (pose.rightHandSocket.visible) {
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
    // Weapon-matched heavy charge diamond spark!
    const wId = p.equippedWeapon ?? 'huyet_linh_dao';
    const chargeOuter =
      wId === 'muoi_dong_vong_tinh'
        ? '#065f46'
        : wId === 'song_phu_loi_nguc'
          ? '#6b21a8'
          : wId === 'than_kich_tran_thuy'
            ? '#0e7490'
            : '#a80d1e';
    const chargeMid =
      wId === 'muoi_dong_vong_tinh'
        ? '#10b981'
        : wId === 'song_phu_loi_nguc'
          ? '#facc15'
          : wId === 'than_kich_tran_thuy'
            ? '#22d3ee'
            : wId === 'huyet_nha_dao'
              ? '#dc2626'
              : '#ef4444';
    const chargeStar =
      wId === 'muoi_dong_vong_tinh'
        ? '#a7f3d0'
        : wId === 'song_phu_loi_nguc'
          ? '#fef08a'
          : wId === 'than_kich_tran_thuy'
            ? '#cffafe'
            : '#ffd1b3';

    // Outer stepped pixel diamond (no harsh square corners)
    ctx.fillStyle = chargeOuter;
    ctx.fillRect(gx - 5, gy - 1, 11, 3);
    ctx.fillRect(gx - 1, gy - 5, 3, 11);
    ctx.fillRect(gx - 3, gy - 3, 7, 7);
    // Mid inner diamond + diagonal pixel glints
    ctx.fillStyle = chargeMid;
    ctx.fillRect(gx - 4, gy, 9, 1);
    ctx.fillRect(gx, gy - 4, 1, 9);
    ctx.fillRect(gx - 2, gy - 2, 5, 5);
    ctx.fillRect(gx - 4, gy - 4, 2, 2);
    ctx.fillRect(gx + 3, gy - 4, 2, 2);
    ctx.fillRect(gx - 4, gy + 3, 2, 2);
    ctx.fillRect(gx + 3, gy + 3, 2, 2);
    // Razor-sharp star cross
    ctx.fillStyle = chargeStar;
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

  // 11. Weapon-Matched Multi-Tier Crescent Slash Arc (Crimson / Emerald / Blood-Scarlet Jagged / Abyssal-Violet & Gold Lightning!)
  if (variant === 'normal' && pose.slashArc?.active) {
    const arc = pose.slashArc;
    const ultra = Boolean(arc.ultraHeavy);
    const wId = p.equippedWeapon ?? 'huyet_linh_dao';
    const wDef = WEAPON_DEFINITIONS[wId];
    const palette =
      wId === 'muoi_dong_vong_tinh'
        ? {
            rim: ultra ? '#022c22' : '#064e3b',
            body: ultra ? '#059669' : '#10b981',
            glow: ultra ? '#34d399' : '#6ee7b7',
            core: '#ecfdf5',
          }
        : wId === 'huyet_nha_dao'
          ? {
              rim: ultra ? '#2b0306' : '#450a0a',
              body: ultra ? '#b91c1c' : '#dc2626',
              glow: ultra ? '#ff2a4b' : '#f43f5e',
              core: '#ffe4e6',
            }
          : wId === 'song_phu_loi_nguc'
            ? {
                rim: ultra ? '#1a0633' : '#3b0764',
                body: ultra ? '#9333ea' : '#a855f7',
                glow: '#facc15',
                core: '#fef9c3',
              }
            : wId === 'than_kich_tran_thuy'
              ? {
                  rim: ultra ? '#042f2e' : '#083344',
                  body: ultra ? '#06b6d4' : '#22d3ee',
                  glow: '#67e8f9',
                  core: '#ecfeff',
                }
              : wId === 'huyet_linh_dao'
              ? {
                  rim: ultra ? '#1c0206' : '#4a0710',
                  body: ultra ? '#dc2626' : '#ef4444',
                  glow: ultra ? '#f87171' : '#fca5a5',
                  core: '#fff5f5',
                }
              : {
                  rim: '#1b1d26',
                  body: wDef?.slashColor ?? '#d6e2f5',
                  glow: wDef?.accent ?? '#eef4ff',
                  core: '#ffffff',
                };

    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.scale(p.facing, 1);
    ctx.globalAlpha = arc.alpha;
    ctx.lineCap = 'round';

    const style = arc.style ?? 'vertical_arc';

    if (style === 'horizontal_ellipse' || style === 'horizontal_double' || style === 'spin_360') {
      const rx = arc.radiusX ?? arc.radius;
      const ry = arc.radiusY ?? Math.max(7, Math.round(rx * 0.24));
      const tilt = arc.tilt ?? 0;

      const drawEllipticalSweep = (
        ellipseTilt: number,
        startA: number,
        endA: number,
        ccw: boolean,
        alphaScale = 1,
        yOff = 0,
      ) => {
        ctx.save();
        ctx.globalAlpha = arc.alpha * alphaScale;
        ctx.strokeStyle = palette.rim;
        ctx.lineWidth = ultra ? 12 : arc.heavy ? 9 : 6.5;
        ctx.beginPath();
        ctx.ellipse(arc.centerX, arc.centerY + yOff, rx, ry, ellipseTilt, startA, endA, ccw);
        ctx.stroke();

        ctx.strokeStyle = palette.body;
        ctx.lineWidth = ultra ? 8.5 : arc.heavy ? 6 : 4.2;
        ctx.beginPath();
        ctx.ellipse(arc.centerX + 1, arc.centerY + yOff, rx + 1, ry + 0.5, ellipseTilt, startA, endA, ccw);
        ctx.stroke();

        ctx.strokeStyle = palette.glow;
        ctx.lineWidth = ultra ? 4.2 : arc.heavy ? 3 : 2.1;
        ctx.beginPath();
        ctx.ellipse(arc.centerX + 2, arc.centerY + yOff, rx + 2, ry + 1, ellipseTilt, startA, endA, ccw);
        ctx.stroke();

        ctx.strokeStyle = palette.core;
        ctx.lineWidth = ultra ? 2.0 : 1.4;
        ctx.beginPath();
        ctx.ellipse(arc.centerX + 2.5, arc.centerY + yOff, rx + 2.5, ry + 1.2, ellipseTilt, startA, endA, ccw);
        ctx.stroke();
        ctx.restore();
      };

      if (style === 'spin_360') {
        // Rear depth half of 360° ring (slightly dimmer) + blazing foreground elliptical crescent!
        drawEllipticalSweep(tilt, Math.PI, Math.PI * 2, false, 0.52, -1);
        drawEllipticalSweep(tilt, -0.18, Math.PI + 0.18, false, 1.0, 0);
        // Horizontal outer kinetic slipstream ticks
        ctx.strokeStyle = palette.core;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(arc.centerX, arc.centerY, rx + 6, ry + 3, tilt, -0.35, 1.85, false);
        ctx.stroke();
      } else if (style === 'horizontal_double') {
        // Twin interlocking X-cross horizontal perspective ellipses!
        drawEllipticalSweep(tilt, arc.startAngle, arc.endAngle, false, 0.92, -1);
        drawEllipticalSweep(-tilt, 0.72, -2.35, true, 0.96, 1.5);
        // Center X-flash gleam
        ctx.fillStyle = palette.core;
        ctx.fillRect(Math.round(arc.centerX + rx * 0.55 - 5), Math.round(arc.centerY - 1), 11, 2);
        ctx.fillRect(Math.round(arc.centerX + rx * 0.55 - 1), Math.round(arc.centerY - 5), 2, 11);
      } else {
        drawEllipticalSweep(tilt, arc.startAngle, arc.endAngle, arc.anticlockwise, 1.0, 0);
        // Crisp horizontal perspective motion streak!
        ctx.strokeStyle = palette.glow;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(arc.centerX - rx * 0.35, arc.centerY - ry * 0.4);
        ctx.lineTo(arc.centerX + rx * 1.05, arc.centerY + ry * 0.15);
        ctx.stroke();
      }
    } else if (style === 'thrust_cone') {
      // Piercing Thrust: horizontal spear/needle wind cone along X-axis + foreshortened conical shockwave rings!
      const len = arc.thrustLength ?? arc.radius;
      const y = arc.centerY;
      const startX = arc.centerX - 4;
      const tipX = startX + len;
      const coneHalfH = ultra ? 7.5 : arc.heavy ? 6.0 : 4.5;
      const prog = arc.progress ?? 0.4;

      // Dark outer silhouette spear-cone
      ctx.fillStyle = palette.rim;
      ctx.beginPath();
      ctx.moveTo(startX, y - coneHalfH);
      ctx.lineTo(tipX + 6, y);
      ctx.lineTo(startX, y + coneHalfH);
      ctx.closePath();
      ctx.fill();

      // Main weapon-colored piercing lance beam
      ctx.fillStyle = palette.body;
      ctx.beginPath();
      ctx.moveTo(startX + 2, y - coneHalfH * 0.72);
      ctx.lineTo(tipX + 4, y);
      ctx.lineTo(startX + 2, y + coneHalfH * 0.72);
      ctx.closePath();
      ctx.fill();

      // Luminous inner needle core
      ctx.fillStyle = palette.glow;
      ctx.beginPath();
      ctx.moveTo(startX + 6, y - coneHalfH * 0.36);
      ctx.lineTo(tipX + 3, y);
      ctx.lineTo(startX + 6, y + coneHalfH * 0.36);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = palette.core;
      ctx.lineWidth = ultra ? 2.2 : 1.5;
      ctx.beginPath();
      ctx.moveTo(startX + 4, y);
      ctx.lineTo(tipX + 5, y);
      ctx.stroke();

      // 2-3 Concentric Foreshortened Wind-Piercing Shockwave Rings!
      const ringCount = ultra ? 3 : 2;
      for (let r = 0; r < ringCount; r++) {
        const ringFrac = Math.min(0.95, 0.25 + r * 0.28 + prog * 0.22);
        const ringX = startX + len * ringFrac;
        const ringRy = (ultra ? 12 : 8.5) - r * 2.0 + prog * 3.5;
        const ringRx = Math.max(2.2, ringRy * 0.28);
        ctx.save();
        ctx.globalAlpha = arc.alpha * (0.9 - r * 0.22);
        ctx.strokeStyle = r === 0 ? palette.core : palette.glow;
        ctx.lineWidth = r === 0 ? 2.0 : 1.4;
        ctx.beginPath();
        ctx.ellipse(ringX, y, ringRx, ringRy, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Parallel wind airflow needles
      ctx.strokeStyle = palette.core;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX + len * 0.15, y - coneHalfH - 2);
      ctx.lineTo(tipX - 4, y - 2);
      ctx.moveTo(startX + len * 0.2, y + coneHalfH + 2);
      ctx.lineTo(tipX - 6, y + 2);
      ctx.stroke();
    } else if (style === 'diagonal_up') {
      // Rising Diagonal Upward Crescent
      const rx = arc.radiusX ?? arc.radius;
      const ry = arc.radiusY ?? Math.round(arc.radius * 0.85);
      const tilt = arc.tilt ?? -0.22;

      ctx.strokeStyle = palette.rim;
      ctx.lineWidth = arc.heavy ? 11 : 8;
      ctx.beginPath();
      ctx.ellipse(arc.centerX, arc.centerY, rx, ry, tilt, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();

      ctx.strokeStyle = palette.body;
      ctx.lineWidth = arc.heavy ? 7 : 5;
      ctx.beginPath();
      ctx.ellipse(arc.centerX + 1, arc.centerY, rx + 1, ry + 1, tilt, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();

      ctx.strokeStyle = palette.glow;
      ctx.lineWidth = arc.heavy ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.ellipse(arc.centerX + 2, arc.centerY, rx + 2, ry + 2, tilt, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();

      ctx.strokeStyle = palette.core;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(arc.centerX + 3, arc.centerY, rx + 3, ry + 3, tilt, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();
    } else {
      // Classic Vertical Overhead Slam / Cut Circular Arc!
      ctx.strokeStyle = palette.rim;
      ctx.lineWidth = ultra ? 16 : arc.heavy ? 11 : 8;
      ctx.beginPath();
      ctx.arc(arc.centerX, arc.centerY, arc.radius, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();

      ctx.strokeStyle = palette.body;
      ctx.lineWidth = ultra ? 11 : arc.heavy ? 7 : 5;
      ctx.beginPath();
      ctx.arc(arc.centerX + 1, arc.centerY, arc.radius + 1, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();

      ctx.strokeStyle = palette.glow;
      ctx.lineWidth = ultra ? 5 : arc.heavy ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.arc(arc.centerX + 2, arc.centerY, arc.radius + 2, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();

      ctx.strokeStyle = palette.core;
      ctx.lineWidth = ultra ? 2.2 : 1.5;
      ctx.beginPath();
      ctx.arc(arc.centerX + 3, arc.centerY, arc.radius + 3, arc.startAngle, arc.endAngle, arc.anticlockwise);
      ctx.stroke();
    }

    // Unique weapon-signature trail flourishes along vertical/diagonal arcs!
    const sweepSpan = arc.anticlockwise
      ? arc.startAngle - arc.endAngle
      : arc.endAngle - arc.startAngle;
    const sweepDir = arc.anticlockwise ? -1 : 1;
    const absSpan = Math.abs(sweepSpan);

    if (style !== 'thrust_cone' && wId === 'huyet_nha_dao') {
      // Jagged serrated crimson fang-teeth along outer blood-scarlet edge!
      ctx.fillStyle = '#ff385c';
      for (let i = 1; i <= 6; i++) {
        const ang = arc.startAngle + sweepDir * absSpan * (i / 7);
        const rIn = arc.radius + 1;
        const rOut = arc.radius + (ultra ? 11 : 7);
        const yScale = style === 'horizontal_ellipse' || style === 'spin_360' ? 0.28 : 1;
        ctx.beginPath();
        ctx.moveTo(
          arc.centerX + Math.cos(ang - 0.08) * rIn,
          arc.centerY + Math.sin(ang - 0.08) * rIn * yScale,
        );
        ctx.lineTo(
          arc.centerX + Math.cos(ang) * rOut,
          arc.centerY + Math.sin(ang) * rOut * yScale,
        );
        ctx.lineTo(
          arc.centerX + Math.cos(ang + 0.08) * rIn,
          arc.centerY + Math.sin(ang + 0.08) * rIn * yScale,
        );
        ctx.closePath();
        ctx.fill();
      }
    } else if (style !== 'thrust_cone' && wId === 'song_phu_loi_nguc') {
      // Crackling golden-lightning zigzag bolts leaping along abyssal-violet arc!
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = ultra ? 2.2 : 1.4;
      ctx.beginPath();
      const steps = 9;
      for (let i = 0; i <= steps; i++) {
        const tFrac = i / steps;
        const ang = arc.startAngle + sweepDir * absSpan * tFrac;
        const zig = i === 0 || i === steps ? 0 : (i % 2 === 0 ? 5.5 : -5.5);
        const r = arc.radius + 1 + zig;
        const lx = arc.centerX + Math.cos(ang) * r;
        const ly = arc.centerY + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(lx, ly);
        else ctx.lineTo(lx, ly);
      }
      ctx.stroke();
    } else if (wId === 'muoi_dong_vong_tinh') {
      // Swirling emerald-green Vong Tình spirit droplets trailing behind the arc
      for (let i = 1; i <= 5; i++) {
        const ang = arc.startAngle + sweepDir * absSpan * (i / 6);
        const r = arc.radius + (i % 2 === 0 ? 5 : -3);
        ctx.fillStyle = i % 2 === 0 ? '#34d399' : '#a7f3d0';
        ctx.fillRect(
          Math.round(arc.centerX + Math.cos(ang) * r - 1),
          Math.round(arc.centerY + Math.sin(ang) * r - 1),
          3,
          2,
        );
      }
    }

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

// =========================================================================
// ACT 2 PROCEDURAL SKELETAL PIXEL RIGS (TÀN BINH, MỘC TINH, CUNG THỦ LỬA ĐEN, LÃO TƯỢNG THẦN, ĐẠO SĨ)
// =========================================================================

const TAN_BINH_SPEAR_GRID = compileWeaponGrid(
  [
    '                    VVV   ',
    '  WWwwwwwwwwwwwwwwwwSSSVV ',
    '  WWwwwwwwwwwwwwwwwwSSSVE ',
    '                    VVV   ',
  ],
  {
    W: '#3a2417',
    w: '#69442a',
    S: '#9aa8b8',
    V: '#a855f7',
    E: '#e9d5ff',
  },
  9,
  1,
);

const TAN_BINH_SWORD_GRID = compileWeaponGrid(
  [
    '     G         VV     ',
    '  hhHGSSSSSSSSSSVVS   ',
    '  hhHGSSVVSSSSSSSSSE  ',
    '     G    SSSSVVSS    ',
  ],
  {
    h: '#3b2416',
    H: '#784c2c',
    G: '#c99b44',
    S: '#94a3b8',
    V: '#a855f7',
    E: '#f1f5f9',
  },
  3,
  2,
);

const CUNG_LUA_DEN_GRID = compileWeaponGrid(
  [
    ' P   ',
    '  W  ',
    '   W ',
    '    W',
    '    W',
    '    W',
    '    W',
    '    W',
    '   W ',
    '  W  ',
    ' P   ',
  ],
  {
    W: '#5c3a21',
    P: '#c084fc',
  },
  4,
  5,
);

const BUA_REN_GRID = compileWeaponGrid(
  [
    '         MMMM ',
    '         MHMM ',
    '  wwwwwwwMMMM ',
    '  WWWWWWWMMMM ',
    '         MMMM ',
  ],
  {
    w: '#855733',
    W: '#4d301a',
    M: '#52525b',
    H: '#a1a1aa',
  },
  2,
  2,
);

const TRUONG_DAO_SI_GRID = compileWeaponGrid(
  [
    '                 JJ   ',
    '  wwwwwwwwwwwwwwwGGJ  ',
    '  WWWWWWWWWWWWWWWGGJ  ',
    '                 JJ   ',
  ],
  {
    w: '#8f6438',
    W: '#4f351c',
    G: '#e0b85c',
    J: '#34d399',
  },
  7,
  1,
);

const TB_COL = {
  helmDark: hexToAbgr('#1f2630'),
  helmBase: hexToAbgr('#3b4757'),
  helmHi: hexToAbgr('#738499'),
  brass: hexToAbgr('#d4a653'),
  armorCrimson: hexToAbgr('#6e1f2c'),
  armorCrimsonHi: hexToAbgr('#a33142'),
  armorIndigo: hexToAbgr('#222e47'),
  armorIndigoDark: hexToAbgr('#121826'),
  backIndigo: darkenHex('#222e47', 0.72),
  backCrimson: darkenHex('#6e1f2c', 0.72),
  vein: hexToAbgr('#a855f7'),
  veinHi: hexToAbgr('#e9d5ff'),
  skin: hexToAbgr('#8c7a6b'),
  boot: hexToAbgr('#1c1619'),
};

export function renderTanBinhRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; tipPos: Vec2 } {
  const pose: TanBinhRigPose = solveTanBinhPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Back leg (indigo greave, darkened)
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.5, TB_COL.backIndigo, TB_COL.armorIndigo, TB_COL.armorIndigoDark);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.35, TB_COL.boot, TB_COL.backIndigo, TB_COL.armorIndigoDark);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 1.1, TB_COL.boot, TB_COL.backIndigo, TB_COL.boot);

  // Back arm
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.4, TB_COL.backCrimson, TB_COL.armorCrimson, TB_COL.armorIndigoDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.2, TB_COL.backIndigo, TB_COL.armorIndigo, TB_COL.armorIndigoDark);

  // Tattered crimson war-tasset fluttering behind hip
  const tWave = Math.sin(time * 5 + e.x * 0.05) * 1.4;
  rig.fillQuad(
    { x: pose.hip.x - 1, y: pose.hip.y - 1 },
    { x: pose.hip.x + 2, y: pose.hip.y },
    { x: pose.hip.x + 1, y: pose.hip.y + 6.5 },
    { x: pose.hip.x - 4.5 + tWave, y: pose.hip.y + 7.5 },
    TB_COL.armorCrimson,
    TB_COL.armorIndigoDark,
  );

  // Lamellar torso (dark-crimson & indigo Lê-era armor plates with purple Hắc Linh corruption veins)
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 3.2, TB_COL.armorIndigo, TB_COL.armorCrimsonHi, TB_COL.armorIndigoDark);
  const midX = (pose.hip.x + pose.chest.x) * 0.5;
  const midY = (pose.hip.y + pose.chest.y) * 0.5;
  // Brass belt + lamellar chest bands
  rig.fillCapsule(pose.hip.x - 2.5, pose.hip.y - 0.5, pose.hip.x + 2.5, pose.hip.y - 0.5, 0.9, TB_COL.brass, TB_COL.brass, TB_COL.armorIndigoDark);
  // Pulsing Hắc Linh corruption veins on chest
  rig.setLocalPx(midX + 1, midY - 1, TB_COL.vein);
  rig.setLocalPx(midX + 2, midY - 2, TB_COL.veinHi);
  rig.setLocalPx(midX, midY + 1, TB_COL.vein);

  // Front leg (crimson-indigo lamellar thigh + iron greave)
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.6, TB_COL.armorIndigo, TB_COL.armorCrimson, TB_COL.armorIndigoDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.45, TB_COL.helmBase, TB_COL.helmHi, TB_COL.helmDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.2, TB_COL.boot, TB_COL.helmDark, TB_COL.boot);

  // Head + Traditional Vietnamese Lê-era Iron War Helm (Mũ Sắt Thời Lê)
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy + 0.5, 2.7, TB_COL.skin, TB_COL.helmDark);
  // Glowing violet corrupted eye beneath helmet visor
  rig.setLocalPx(hx + 2, hy + 0.5, TB_COL.veinHi);
  rig.setLocalPx(hx + 1, hy + 0.5, TB_COL.vein);
  // Iron neck-guard skirt (che gáy sắt)
  rig.fillCapsule(hx - 2.8, hy + 0.5, hx - 3.6, hy + 3.6, 1.1, TB_COL.helmDark, TB_COL.helmBase, TB_COL.helmDark);
  // Flared conical iron war helm brim & crown
  for (let x = -5; x <= 5; x++) rig.setLocalPx(hx + x, hy - 1, x > 0 ? TB_COL.helmHi : TB_COL.helmDark);
  for (let x = -4; x <= 4; x++) rig.setLocalPx(hx + x, hy - 2, x > 0 ? TB_COL.helmHi : TB_COL.helmBase);
  for (let x = -3; x <= 3; x++) rig.setLocalPx(hx + x, hy - 3, x > 0 ? TB_COL.helmHi : TB_COL.helmBase);
  for (let x = -1; x <= 1; x++) rig.setLocalPx(hx + x, hy - 4, TB_COL.brass);
  rig.setLocalPx(hx, hy - 5, TB_COL.brass);
  rig.setLocalPx(hx, hy - 6, TB_COL.armorCrimsonHi); // red horsehair plume tip

  // Front arm + brass-rimmed shoulder pauldron + Spear or Corrupted Broadsword!
  rig.fillCircle(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, 2.2, TB_COL.armorCrimson, TB_COL.brass);
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.45, TB_COL.armorCrimson, TB_COL.armorCrimsonHi, TB_COL.armorIndigoDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.3, TB_COL.helmBase, TB_COL.helmHi, TB_COL.helmDark);

  const weaponGrid = pose.useBroadsword ? TAN_BINH_SWORD_GRID : TAN_BINH_SPEAR_GRID;
  rig.blitRotatedWeapon(pose.weaponSocket, weaponGrid, 1);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // Corrupted purple slash/thrust streak when attacking
  if (pose.isAttacking && variant === 'normal') {
    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.scale(e.facing, 1);
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (pose.useBroadsword) {
      ctx.arc(4, -18, 22, -0.95, 0.75);
    } else {
      ctx.moveTo(8, -18);
      ctx.lineTo(34, -18);
    }
    ctx.stroke();
    ctx.restore();
  }

  const tipDist = pose.useBroadsword ? 17 : 18;
  return {
    topY: bottomY + hy - 9,
    tipPos: {
      x: cx + e.facing * (pose.weaponSocket.x + Math.cos(pose.weaponSocket.angle) * tipDist),
      y: bottomY + (pose.weaponSocket.y + Math.sin(pose.weaponSocket.angle) * tipDist),
    },
  };
}

const MT_COL = {
  barkDark: hexToAbgr('#1f1612'),
  barkBase: hexToAbgr('#3b291e'),
  barkHi: hexToAbgr('#634632'),
  backBark: darkenHex('#3b291e', 0.72),
  mossDark: hexToAbgr('#153d24'),
  mossBase: hexToAbgr('#26693c'),
  mossHi: hexToAbgr('#4ade80'),
  eyeCore: hexToAbgr('#f0abfc'),
  eyeGlow: hexToAbgr('#a855f7'),
  claw: hexToAbgr('#c084fc'),
  clawTip: hexToAbgr('#ffe4f7'),
};

export function renderMocTinhRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number } {
  const pose: MocTinhRigPose = solveMocTinhPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Agile gnarled bark back leg & arm
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.5, MT_COL.backBark, MT_COL.barkBase, MT_COL.barkDark);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.2, MT_COL.backBark, MT_COL.barkBase, MT_COL.barkDark);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 1.0, MT_COL.barkDark, MT_COL.backBark, MT_COL.barkDark);

  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.4, MT_COL.backBark, MT_COL.barkBase, MT_COL.barkDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.2, MT_COL.backBark, MT_COL.mossDark, MT_COL.barkDark);

  // Hunched knotted bark-and-moss demon torso
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 3.4, MT_COL.barkBase, MT_COL.barkHi, MT_COL.barkDark);
  // Lush green moss mantle draping over hunched back
  rig.fillCircle(pose.chest.x - 1.8, pose.chest.y - 1.0, 2.8, MT_COL.mossBase, MT_COL.mossHi);
  rig.fillCircle(pose.hip.x - 1.5, pose.hip.y - 2.0, 2.2, MT_COL.mossDark, MT_COL.mossBase);
  // Glowing violet Hắc Linh core veins inside bark chest
  rig.setLocalPx(pose.chest.x + 1, pose.chest.y + 1, MT_COL.eyeGlow);
  rig.setLocalPx(pose.chest.x + 2, pose.chest.y + 2, MT_COL.eyeCore);

  // Front agile pouncing leg
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.65, MT_COL.barkBase, MT_COL.barkHi, MT_COL.barkDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.35, MT_COL.barkBase, MT_COL.mossBase, MT_COL.barkDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.1, MT_COL.barkDark, MT_COL.barkBase, MT_COL.barkDark);

  // Bark head + twisted branching antler horns + glowing violet eyes!
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 2.9, MT_COL.barkBase, MT_COL.barkHi);
  // Twisted branch horns curving upward
  rig.fillCapsule(hx - 1.5, hy - 2.2, hx - 4.8, hy - 7.2, 0.9, MT_COL.barkHi, MT_COL.mossBase, MT_COL.barkDark);
  rig.fillCapsule(hx - 3.6, hy - 5.2, hx - 6.2, hy - 6.5, 0.7, MT_COL.mossBase, MT_COL.mossHi, MT_COL.mossDark);
  rig.fillCapsule(hx + 1.2, hy - 2.2, hx + 4.4, hy - 7.8, 0.9, MT_COL.barkHi, MT_COL.mossBase, MT_COL.barkDark);
  rig.fillCapsule(hx + 3.0, hy - 5.4, hx + 6.0, hy - 6.2, 0.7, MT_COL.mossBase, MT_COL.mossHi, MT_COL.mossDark);
  // Glowing violet eyes
  rig.setLocalPx(hx + 2, hy, MT_COL.eyeCore);
  rig.setLocalPx(hx + 1, hy, MT_COL.eyeGlow);
  rig.setLocalPx(hx + 2, hy - 1, MT_COL.eyeGlow);

  // Long clawed vine-bark front arm + 3 jagged violet-tipped claws!
  rig.fillCircle(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, 2.0, MT_COL.mossBase, MT_COL.mossHi);
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.5, MT_COL.barkBase, MT_COL.barkHi, MT_COL.barkDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.35, MT_COL.barkBase, MT_COL.barkHi, MT_COL.barkDark);
  const cxHand = pose.frontArm.hand.x;
  const cyHand = pose.frontArm.hand.y;
  rig.fillCapsule(cxHand, cyHand - 1, cxHand + 3.6, cyHand - 2.4, 0.7, MT_COL.claw, MT_COL.clawTip, MT_COL.barkDark);
  rig.fillCapsule(cxHand, cyHand, cxHand + 4.2, cyHand + 0.4, 0.7, MT_COL.claw, MT_COL.clawTip, MT_COL.barkDark);
  rig.fillCapsule(cxHand, cyHand + 1, cxHand + 3.2, cyHand + 2.6, 0.7, MT_COL.claw, MT_COL.clawTip, MT_COL.barkDark);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  if (pose.isAttacking && variant === 'normal') {
    ctx.save();
    ctx.translate(cx, bottomY);
    ctx.scale(e.facing, 1);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.88)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(8, -16, 19, -1.05, 0.95);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240, 171, 252, 0.9)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(10, -16, 16, -0.9, 0.8);
    ctx.stroke();
    ctx.restore();
  }

  return { topY: bottomY + hy - 10 };
}

const CTLD_COL = {
  cloakDark: hexToAbgr('#130d1c'),
  cloakBase: hexToAbgr('#261838'),
  cloakHi: hexToAbgr('#432a63'),
  backCloak: darkenHex('#261838', 0.72),
  leather: hexToAbgr('#4f3524'),
  leatherHi: hexToAbgr('#785239'),
  quiverWood: hexToAbgr('#3b2618'),
  eyeCore: hexToAbgr('#f0abfc'),
  eyeGlow: hexToAbgr('#a855f7'),
  flameCore: hexToAbgr('#fef08a'),
  flameEdge: hexToAbgr('#c084fc'),
};

export function renderCungThuLuaDenRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; bowPos: Vec2 } {
  const pose: CungThuLuaDenRigPose = solveCungThuLuaDenPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Quiver slung diagonally across back with dark-flame fletched arrows!
  rig.fillCapsule(pose.chest.x - 4.5, pose.chest.y - 3.5, pose.hip.x - 2.0, pose.hip.y - 1.5, 1.5, CTLD_COL.quiverWood, CTLD_COL.leatherHi, CTLD_COL.cloakDark);
  rig.setLocalPx(pose.chest.x - 5, pose.chest.y - 5, CTLD_COL.flameEdge);
  rig.setLocalPx(pose.chest.x - 4, pose.chest.y - 6, CTLD_COL.eyeCore);
  rig.setLocalPx(pose.chest.x - 3, pose.chest.y - 5, CTLD_COL.flameEdge);

  // Back leg
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.4, CTLD_COL.backCloak, CTLD_COL.cloakBase, CTLD_COL.cloakDark);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.25, CTLD_COL.cloakDark, CTLD_COL.backCloak, CTLD_COL.cloakDark);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 1.0, CTLD_COL.cloakDark, CTLD_COL.backCloak, CTLD_COL.cloakDark);

  // Back bowstring-drawing arm
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.35, CTLD_COL.backCloak, CTLD_COL.cloakBase, CTLD_COL.cloakDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.15, CTLD_COL.leather, CTLD_COL.leatherHi, CTLD_COL.cloakDark);

  // Hooded ranger cloak & torso
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 2.9, CTLD_COL.cloakBase, CTLD_COL.cloakHi, CTLD_COL.cloakDark);
  const cWave = Math.sin(time * 4.5 + e.x * 0.05) * 1.5;
  rig.fillQuad(
    { x: pose.chest.x - 2, y: pose.chest.y + 1 },
    { x: pose.hip.x - 1, y: pose.hip.y + 1 },
    { x: pose.hip.x - 4 + cWave, y: pose.hip.y + 8 },
    { x: pose.chest.x - 6 + cWave, y: pose.hip.y + 5 },
    CTLD_COL.cloakDark,
    CTLD_COL.cloakBase,
  );

  // Front leg
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.5, CTLD_COL.cloakBase, CTLD_COL.cloakHi, CTLD_COL.cloakDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.35, CTLD_COL.leather, CTLD_COL.leatherHi, CTLD_COL.cloakDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.1, CTLD_COL.cloakDark, CTLD_COL.leather, CTLD_COL.cloakDark);

  // Deep pointed archer hood + shadowed face + glowing violet eyes!
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 3.1, CTLD_COL.cloakBase, CTLD_COL.cloakHi);
  rig.fillQuad(
    { x: hx - 3, y: hy - 2 },
    { x: hx + 2, y: hy - 3 },
    { x: hx - 5, y: hy - 1 },
    { x: hx - 6, y: hy + 2 },
    CTLD_COL.cloakDark,
    CTLD_COL.cloakHi,
  );
  rig.setLocalPx(hx + 2, hy, CTLD_COL.eyeCore);
  rig.setLocalPx(hx + 1, hy, CTLD_COL.eyeGlow);

  // Front bow-holding arm + curved wooden warbow
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.4, CTLD_COL.cloakBase, CTLD_COL.cloakHi, CTLD_COL.cloakDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.25, CTLD_COL.leather, CTLD_COL.leatherHi, CTLD_COL.cloakDark);
  rig.blitRotatedWeapon(pose.bowSocket, CUNG_LUA_DEN_GRID, 1);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // Draw taut bowstring & blazing black-flame arrow being drawn back!
  const bowX = cx + e.facing * pose.bowSocket.x;
  const bowY = bottomY + pose.bowSocket.y;
  if (variant === 'normal' && !pose.isDying) {
    const pullX = pose.drawFactor > 0
      ? bowX - e.facing * (3 + pose.drawFactor * 9)
      : bowX - e.facing * 3;
    ctx.save();
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.72)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bowX - e.facing * 3, bowY - 6);
    ctx.lineTo(pullX, bowY);
    ctx.lineTo(bowX - e.facing * 3, bowY + 6);
    ctx.stroke();

    if (pose.drawFactor > 0.15) {
      // Nocked black-flame arrow shaft & flickering violet-gold tip
      ctx.strokeStyle = '#1e102b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pullX, bowY);
      ctx.lineTo(bowX + e.facing * 7, bowY);
      ctx.stroke();
      const tipX = Math.round(bowX + e.facing * 7);
      const tipY = Math.round(bowY);
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(tipX - 2, tipY - 2, 5, 5);
      ctx.fillStyle = '#f0abfc';
      ctx.fillRect(tipX - 1, tipY - 1, 3, 3);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(tipX, tipY, 1, 1);
    }
    ctx.restore();
  }

  return {
    topY: bottomY + hy - 8,
    bowPos: { x: bowX + e.facing * 4, y: bowY },
  };
}

const ELDER_COL = {
  skin: hexToAbgr('#d1a379'),
  skinHi: hexToAbgr('#ebbfa0'),
  skinShade: hexToAbgr('#946949'),
  beard: hexToAbgr('#e5e7eb'),
  beardShade: hexToAbgr('#9ca3af'),
  hair: hexToAbgr('#374151'),
  apronBase: hexToAbgr('#5c3422'),
  apronHi: hexToAbgr('#824c32'),
  apronDark: hexToAbgr('#301a11'),
  smithRobe: hexToAbgr('#3f2c22'),
  smithRobeDark: hexToAbgr('#241812'),
  taoistBase: hexToAbgr('#22453d'),
  taoistHi: hexToAbgr('#387063'),
  taoistDark: hexToAbgr('#122622'),
  goldSash: hexToAbgr('#e0b85c'),
  jadePin: hexToAbgr('#34d399'),
};

export function renderBlacksmithNpcRig(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
): { strikeImpact: boolean; anvilSparkX: number; anvilSparkY: number } {
  const pose: ElderNpcRigPose = solveElderNpcPose('blacksmith', time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Back leg & back arm holding iron tongs
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.8, ELDER_COL.smithRobeDark, ELDER_COL.smithRobe, ELDER_COL.apronDark);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.5, ELDER_COL.smithRobeDark, ELDER_COL.smithRobe, ELDER_COL.apronDark);
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.7, ELDER_COL.skinShade, ELDER_COL.skin, ELDER_COL.apronDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.4, ELDER_COL.skinShade, ELDER_COL.skin, ELDER_COL.apronDark);

  // Broad-shouldered master smith torso in traditional Vietnamese tunic + leather forge apron
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 4.0, ELDER_COL.apronBase, ELDER_COL.apronHi, ELDER_COL.apronDark);
  rig.fillQuad(
    { x: pose.hip.x - 3, y: pose.hip.y - 1 },
    { x: pose.hip.x + 3.5, y: pose.hip.y - 1 },
    { x: pose.hip.x + 4, y: pose.hip.y + 8 },
    { x: pose.hip.x - 3.5, y: pose.hip.y + 8 },
    ELDER_COL.apronBase,
    ELDER_COL.apronDark,
  );
  rig.fillCapsule(pose.hip.x - 3.2, pose.hip.y - 1, pose.hip.x + 3.2, pose.hip.y - 1, 1.0, ELDER_COL.goldSash, ELDER_COL.goldSash, ELDER_COL.apronDark);

  // Front leg
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.9, ELDER_COL.smithRobe, ELDER_COL.apronHi, ELDER_COL.smithRobeDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.6, ELDER_COL.apronDark, ELDER_COL.smithRobe, ELDER_COL.apronDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.2, ELDER_COL.apronDark, ELDER_COL.smithRobe, ELDER_COL.apronDark);

  // Bearded elder head with white hair bun & red cloth headband
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 3.0, ELDER_COL.skin, ELDER_COL.skinHi);
  rig.fillCircle(hx - 2.4, hy - 1.8, 1.7, ELDER_COL.beardShade, ELDER_COL.beard); // elder bun
  rig.fillCapsule(hx - 2.6, hy - 2.2, hx + 2.6, hy - 2.0, 0.8, ELDER_COL.apronHi, ELDER_COL.goldSash, ELDER_COL.apronDark); // headband
  // Thick flowing white blacksmith beard
  rig.fillQuad(
    { x: hx + 0.5, y: hy + 1 },
    { x: hx + 3.2, y: hy + 1.5 },
    { x: hx + 2.4, y: hy + 6.5 },
    { x: hx - 0.8, y: hy + 5.0 },
    ELDER_COL.beard,
    ELDER_COL.beardShade,
  );

  // Muscular hammering front arm + heavy forged smithing hammer!
  rig.fillCircle(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, 2.2, ELDER_COL.skin, ELDER_COL.skinHi);
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.7, ELDER_COL.skin, ELDER_COL.skinHi, ELDER_COL.skinShade);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.5, ELDER_COL.skin, ELDER_COL.skinHi, ELDER_COL.skinShade);
  rig.blitRotatedWeapon(pose.toolSocket, BUA_REN_GRID, 1);

  // Lão Tượng Thần faces left (-1) toward the anvil in front of him!
  rig.finalizeAndDraw(ctx, Math.round(x), Math.round(baseY), -1, 'normal');

  return {
    strikeImpact: pose.strikeImpact,
    anvilSparkX: x - 17,
    anvilSparkY: baseY - 17,
  };
}

export function renderDaoSiNpcRig(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
) {
  const pose: ElderNpcRigPose = solveElderNpcPose('dao_si', time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Flowing Vietnamese Taoist Robe (Đạo Bào) hem covering legs
  const robeWave = Math.sin(time * 2.1) * 1.2;
  rig.fillQuad(
    { x: pose.hip.x - 3.5, y: pose.hip.y - 1 },
    { x: pose.hip.x + 3.5, y: pose.hip.y - 1 },
    { x: pose.hip.x + 5.2 + robeWave * 0.4, y: 0 },
    { x: pose.hip.x - 5.5 + robeWave, y: 0 },
    ELDER_COL.taoistBase,
    ELDER_COL.taoistDark,
  );
  // Subtle feet peeking at hem
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.0, ELDER_COL.taoistDark, ELDER_COL.taoistBase, ELDER_COL.taoistDark);

  // Back robed sleeve
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.8, ELDER_COL.taoistDark, ELDER_COL.taoistBase, ELDER_COL.taoistDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.5, ELDER_COL.taoistDark, ELDER_COL.taoistBase, ELDER_COL.taoistDark);

  // Upper Taoist Robe torso + gold embroidered belt sash
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 3.4, ELDER_COL.taoistBase, ELDER_COL.taoistHi, ELDER_COL.taoistDark);
  rig.fillCapsule(pose.hip.x - 3.2, pose.hip.y - 1, pose.hip.x + 3.2, pose.hip.y - 1, 1.0, ELDER_COL.goldSash, ELDER_COL.goldSash, ELDER_COL.taoistDark);
  // Hanging gold ribbon down robe front
  rig.fillCapsule(pose.hip.x + 1.5, pose.hip.y, pose.hip.x + 2.2 + robeWave * 0.5, pose.hip.y + 9, 0.7, ELDER_COL.goldSash, ELDER_COL.goldSash, ELDER_COL.taoistDark);

  // Bearded elder head + traditional Taoist topknot (búi tóc) + jade hairpin (trâm ngọc)
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 2.8, ELDER_COL.skin, ELDER_COL.skinHi);
  rig.fillCircle(hx - 0.4, hy - 3.4, 1.8, ELDER_COL.hair, ELDER_COL.beardShade);
  rig.fillCapsule(hx - 3.2, hy - 3.6, hx + 2.6, hy - 3.6, 0.55, ELDER_COL.jadePin, ELDER_COL.goldSash, ELDER_COL.taoistDark);
  // Long serene white beard
  rig.fillQuad(
    { x: hx + 0.5, y: hy + 1 },
    { x: hx + 2.8, y: hy + 1.2 },
    { x: hx + 2.2, y: hy + 7.5 },
    { x: hx - 0.5, y: hy + 6.2 },
    ELDER_COL.beard,
    ELDER_COL.beardShade,
  );

  // Front wide Taoist sleeve + wooden Taoist Staff with glowing jade talisman!
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 2.0, ELDER_COL.taoistBase, ELDER_COL.taoistHi, ELDER_COL.taoistDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.8, ELDER_COL.taoistBase, ELDER_COL.taoistHi, ELDER_COL.taoistDark);
  rig.fillCircle(pose.frontArm.hand.x, pose.frontArm.hand.y, 1.1, ELDER_COL.skin, ELDER_COL.skinHi);
  rig.blitRotatedWeapon(pose.toolSocket, TRUONG_DAO_SI_GRID, 1);

  // Faces left (-1) greeting the player arriving from the temple courtyard
  rig.finalizeAndDraw(ctx, Math.round(x), Math.round(baseY), -1, 'normal');
}

// --- ACT 2 ZONE 2: DETAILED 2D PROCEDURAL SKELETAL RIGS (AQUATIC ENEMIES + LÃO LÁI ĐÒ MÙ) ---

const TRUONG_KICH_NAVAL_GRID = compileWeaponGrid(
  [
    '                        SS   ',
    '                       SMMS  ',
    '                      SBBMS  ',
    'wwwwwwwwwwwwwwwwwwwwwwBBMMSS ',
    'kkkkkkkkkkkkkkkkkkkkkkGMBBSS ',
    '                      SMBS   ',
    '                       SS    ',
  ],
  {
    w: '#5a3d2a',
    k: '#2f1e14',
    G: '#6ee7b7',
    B: '#486066',
    M: '#9bb3b8',
    S: '#d7ebe9',
  },
  9,
  3,
);

const MAI_CHEO_TRE_GRID = compileWeaponGrid(
  [
    '                    bbbbb ',
    'ttttttttttttttttttttbTTbb ',
    'kkkkkkkkkkkkkkkkkkkkbbbbb ',
  ],
  {
    t: '#8c6b3f',
    k: '#4a351e',
    b: '#5c4024',
    T: '#a6824e',
  },
  7,
  1,
);

const THUY_BINH_COL = {
  armorBase: hexToAbgr('#2b4648'),
  armorHi: hexToAbgr('#4e7875'),
  armorShade: hexToAbgr('#172829'),
  rust: hexToAbgr('#78452a'),
  barnacle: hexToAbgr('#94b0a1'),
  clothBase: hexToAbgr('#243845'),
  clothDark: hexToAbgr('#142129'),
  scarf: hexToAbgr('#7f2a2a'),
  scarfHi: hexToAbgr('#b84444'),
  skin: hexToAbgr('#5e736b'),
  skinDark: hexToAbgr('#34453f'),
  eyeGlow: hexToAbgr('#5eead4'),
};

export function renderLinhThuyBinhRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
): { topY: number } {
  const pose: LinhThuyBinhRigPose = solveLinhThuyBinhPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  const variant = e.hitFlashTimer > 0 ? 'flash' : 'normal';

  // Back leg & arm
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.8, THUY_BINH_COL.clothDark, THUY_BINH_COL.clothBase, THUY_BINH_COL.armorShade);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.5, THUY_BINH_COL.armorShade, THUY_BINH_COL.armorBase, THUY_BINH_COL.armorShade);
  rig.fillCapsule(pose.backLeg.ankle.x, pose.backLeg.ankle.y, pose.backLeg.toe.x, pose.backLeg.toe.y, 1.2, THUY_BINH_COL.armorShade, THUY_BINH_COL.rust, THUY_BINH_COL.armorShade);
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.6, THUY_BINH_COL.armorShade, THUY_BINH_COL.armorBase, THUY_BINH_COL.armorShade);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.4, THUY_BINH_COL.skinDark, THUY_BINH_COL.skin, THUY_BINH_COL.armorShade);

  // Flowing waterlogged naval coat-tails + rusted lamellar chest cuirass
  const sway = Math.sin(time * 3.1 + e.animTime) * 1.4;
  rig.fillQuad(
    { x: pose.hip.x - 3.6, y: pose.hip.y - 1 },
    { x: pose.hip.x + 2.8, y: pose.hip.y - 1 },
    { x: pose.hip.x + 1.8 + sway * 0.4, y: pose.hip.y + 8 },
    { x: pose.hip.x - 5.2 + sway, y: pose.hip.y + 9 },
    THUY_BINH_COL.clothBase,
    THUY_BINH_COL.clothDark,
  );
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 3.8, THUY_BINH_COL.armorBase, THUY_BINH_COL.armorHi, THUY_BINH_COL.armorShade);
  // Rust & barnacle encrusted shoulder plates
  rig.fillCircle(pose.chest.x + 1.4, pose.chest.y + 0.5, 2.3, THUY_BINH_COL.rust, THUY_BINH_COL.barnacle);
  rig.fillCircle(pose.chest.x - 1.6, pose.chest.y + 1.4, 1.4, THUY_BINH_COL.barnacle, THUY_BINH_COL.armorHi);
  // Crimson-faded naval waist sash
  rig.fillCapsule(pose.hip.x - 3.4, pose.hip.y - 0.8, pose.hip.x + 3.4, pose.hip.y - 0.8, 1.0, THUY_BINH_COL.scarf, THUY_BINH_COL.scarfHi, THUY_BINH_COL.armorShade);

  // Front leg with salt-crusted shin greaves
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.9, THUY_BINH_COL.clothBase, THUY_BINH_COL.armorHi, THUY_BINH_COL.clothDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.6, THUY_BINH_COL.armorBase, THUY_BINH_COL.barnacle, THUY_BINH_COL.armorShade);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.2, THUY_BINH_COL.armorShade, THUY_BINH_COL.armorBase, THUY_BINH_COL.armorShade);

  // Head with 16th-century Vietnamese naval headscarf (khăn vấn thủy quân) + trailing red knot
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 2.9, THUY_BINH_COL.skin, THUY_BINH_COL.armorHi);
  rig.fillCapsule(hx - 2.9, hy - 2.0, hx + 2.8, hy - 1.8, 1.2, THUY_BINH_COL.scarf, THUY_BINH_COL.scarfHi, THUY_BINH_COL.armorShade);
  rig.fillCapsule(hx - 2.6, hy - 1.5, hx - 6.4 + sway * 0.5, hy + 1.2, 0.8, THUY_BINH_COL.scarf, THUY_BINH_COL.scarfHi, THUY_BINH_COL.armorShade);
  rig.setLocalPx(Math.round(hx + 1.5), Math.round(hy - 0.3), THUY_BINH_COL.eyeGlow);

  // Front arm + long corroded naval Trường Kích (Halberd)
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.7, THUY_BINH_COL.armorBase, THUY_BINH_COL.armorHi, THUY_BINH_COL.armorShade);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.5, THUY_BINH_COL.skin, THUY_BINH_COL.barnacle, THUY_BINH_COL.skinDark);
  rig.blitRotatedWeapon(pose.halberdSocket, TRUONG_KICH_NAVAL_GRID, 1);

  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // Sharp cyan-steel thrust gleam during windup/attack
  if (variant === 'normal' && (pose.isWindup || pose.isAttacking)) {
    ctx.save();
    ctx.strokeStyle = pose.isAttacking ? 'rgba(94, 234, 212, 0.86)' : 'rgba(186, 230, 253, 0.55)';
    ctx.lineWidth = pose.isAttacking ? 2.6 : 1.4;
    const tipX = cx + e.facing * (pose.halberdSocket.x + Math.cos(pose.halberdSocket.angle) * 20);
    const tipY = bottomY + pose.halberdSocket.y + Math.sin(pose.halberdSocket.angle) * 20;
    ctx.beginPath();
    ctx.moveTo(tipX - e.facing * 12, tipY);
    ctx.lineTo(tipX + e.facing * (pose.isAttacking ? 16 : 6), tipY);
    ctx.stroke();
    ctx.restore();
  }

  return { topY: bottomY + hy - 8 };
}

const THUY_QUY_COL = {
  scaleDark: hexToAbgr('#0b2528'),
  scaleBase: hexToAbgr('#13464b'),
  scaleHi: hexToAbgr('#22767d'),
  belly: hexToAbgr('#3b6e68'),
  finBase: hexToAbgr('#0e7490'),
  finHi: hexToAbgr('#22d3ee'),
  claw: hexToAbgr('#cffafe'),
  eyeGlow: hexToAbgr('#67e8f9'),
};

export function renderThuyQuyRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
): { topY: number } {
  const pose: ThuyQuyRigPose = solveThuyQuyPose(e, time);
  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (pose.isHidden) {
    // Lurking submerged inside Hắc Thủy: bubbling ripples, dorsal fin ridge, and eerie cyan eyes!
    ctx.save();
    const ripple = Math.sin(time * 4.2 + e.animTime) * 2;
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.36)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 2, 14 + ripple, 3.2, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Submerged jagged dorsal fin peeking above dark water
    ctx.fillStyle = '#0e4f57';
    ctx.beginPath();
    ctx.moveTo(cx - 8, bottomY - 2);
    ctx.lineTo(cx - 3, bottomY - 9);
    ctx.lineTo(cx + 2, bottomY - 4);
    ctx.lineTo(cx + 7, bottomY - 7);
    ctx.lineTo(cx + 10, bottomY - 2);
    ctx.closePath();
    ctx.fill();
    // Glowing cyan ambush eyes just above waterline
    const eyePulse = 0.55 + Math.sin(time * 5.2) * 0.45;
    ctx.fillStyle = `rgba(103, 232, 249, ${eyePulse.toFixed(2)})`;
    ctx.fillRect(cx + e.facing * 4 - 1, bottomY - 6, 2, 2);
    ctx.fillRect(cx + e.facing * 7 - 1, bottomY - 6, 2, 2);
    ctx.restore();
    return { topY: bottomY - 14 };
  }

  const rig = getEnemyRigCanvas();
  rig.clear();
  const variant = e.hitFlashTimer > 0 ? 'flash' : 'normal';

  // Back amphibian leg & webbed claw arm
  rig.fillCapsule(pose.backLeg.hip.x, pose.backLeg.hip.y, pose.backLeg.knee.x, pose.backLeg.knee.y, 1.8, THUY_QUY_COL.scaleDark, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.backLeg.knee.x, pose.backLeg.knee.y, pose.backLeg.ankle.x, pose.backLeg.ankle.y, 1.4, THUY_QUY_COL.scaleDark, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.5, THUY_QUY_COL.scaleDark, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.3, THUY_QUY_COL.scaleBase, THUY_QUY_COL.finBase, THUY_QUY_COL.scaleDark);

  // Whipping finned aquatic tail behind hip
  const tailWag = Math.sin(time * 6.5 + e.animTime) * 2.4;
  rig.fillCapsule(pose.hip.x - 1, pose.hip.y, pose.hip.x - 8, pose.hip.y + 2 + tailWag * 0.5, 1.5, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleHi, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.hip.x - 8, pose.hip.y + 2 + tailWag * 0.5, pose.hip.x - 13, pose.hip.y - 1 + tailWag, 1.0, THUY_QUY_COL.finBase, THUY_QUY_COL.finHi, THUY_QUY_COL.scaleDark);

  // Hunched scaly torso + jagged cyan dorsal fins along spine!
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 3.4, THUY_QUY_COL.scaleBase, THUY_QUY_COL.belly, THUY_QUY_COL.scaleDark);
  for (let i = 0; i < 3; i++) {
    const t = i / 2;
    const fx = pose.hip.x + (pose.chest.x - pose.hip.x) * t - 2.5;
    const fy = pose.hip.y + (pose.chest.y - pose.hip.y) * t - 1.5;
    rig.fillCapsule(fx, fy, fx - 3.2, fy - 2.6, 0.85, THUY_QUY_COL.finBase, THUY_QUY_COL.finHi, THUY_QUY_COL.scaleDark);
  }

  // Front muscular frog-like leg
  rig.fillCapsule(pose.frontLeg.hip.x, pose.frontLeg.hip.y, pose.frontLeg.knee.x, pose.frontLeg.knee.y, 1.9, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleHi, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.frontLeg.knee.x, pose.frontLeg.knee.y, pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, 1.5, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleHi, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.frontLeg.ankle.x, pose.frontLeg.ankle.y, pose.frontLeg.toe.x, pose.frontLeg.toe.y, 1.2, THUY_QUY_COL.finBase, THUY_QUY_COL.claw, THUY_QUY_COL.scaleDark);

  // Amphibious finned demon head with flared gill crest & piercing cyan eyes
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 2.8, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleHi);
  rig.fillCapsule(hx - 1.5, hy - 2.0, hx - 4.8, hy - 4.4, 0.9, THUY_QUY_COL.finBase, THUY_QUY_COL.finHi, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(hx - 1.2, hy - 0.2, hx - 4.4, hy - 1.4, 0.8, THUY_QUY_COL.finBase, THUY_QUY_COL.finHi, THUY_QUY_COL.scaleDark);
  rig.setLocalPx(Math.round(hx + 1.5), Math.round(hy - 0.6), THUY_QUY_COL.eyeGlow);
  rig.setLocalPx(Math.round(hx + 2.2), Math.round(hy - 0.6), THUY_QUY_COL.eyeGlow);

  // Front long webbed slashing arm & razor claws
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.6, THUY_QUY_COL.scaleBase, THUY_QUY_COL.scaleHi, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.4, THUY_QUY_COL.scaleHi, THUY_QUY_COL.finBase, THUY_QUY_COL.scaleDark);
  rig.fillCapsule(pose.frontArm.hand.x, pose.frontArm.hand.y, pose.frontArm.hand.x + 3.6, pose.frontArm.hand.y + 1.6, 0.8, THUY_QUY_COL.claw, THUY_QUY_COL.eyeGlow, THUY_QUY_COL.scaleDark);

  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return { topY: bottomY + hy - 8 };
}

const PHU_THUY_COL = {
  robeDark: hexToAbgr('#0c1f26'),
  robeBase: hexToAbgr('#173b46'),
  robeHi: hexToAbgr('#2c6370'),
  tatter: hexToAbgr('#0b2f38'),
  sash: hexToAbgr('#38bdf8'),
  cowlDark: hexToAbgr('#09151a'),
  mask: hexToAbgr('#cbd5e1'),
  eyeGlow: hexToAbgr('#2dd4bf'),
};

export function renderPhuThuySuongMuRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
): { topY: number; orbPos: Vec2 } {
  const pose: PhuThuySuongMuRigPose = solvePhuThuySuongMuPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  const variant = e.hitFlashTimer > 0 ? 'flash' : 'normal';

  const wave1 = Math.sin(time * 4.2 + e.animTime) * 2.2;
  const wave2 = Math.cos(time * 3.4 + e.animTime) * 1.8;

  // Flowing tattered misty spirit robes trailing in mid-air (no solid legs!)
  rig.fillQuad(
    { x: pose.hip.x - 4.2, y: pose.hip.y - 2 },
    { x: pose.hip.x + 3.8, y: pose.hip.y - 2 },
    { x: pose.hip.x + 4.8 + wave2, y: pose.hip.y + 13 },
    { x: pose.hip.x - 6.2 + wave1, y: pose.hip.y + 15 },
    PHU_THUY_COL.robeBase,
    PHU_THUY_COL.robeDark,
  );
  // Tattered hem strips floating beneath
  rig.fillCapsule(pose.hip.x - 3.5, pose.hip.y + 10, pose.hip.x - 5.5 + wave1, pose.hip.y + 18, 0.9, PHU_THUY_COL.tatter, PHU_THUY_COL.robeHi, PHU_THUY_COL.robeDark);
  rig.fillCapsule(pose.hip.x + 0.5, pose.hip.y + 10, pose.hip.x + 1.5 + wave2, pose.hip.y + 17, 0.85, PHU_THUY_COL.tatter, PHU_THUY_COL.robeHi, PHU_THUY_COL.robeDark);

  // Back wide misty sleeve
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.9, PHU_THUY_COL.robeDark, PHU_THUY_COL.robeBase, PHU_THUY_COL.cowlDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.7, PHU_THUY_COL.robeDark, PHU_THUY_COL.robeBase, PHU_THUY_COL.cowlDark);

  // Gaunt floating upper torso & spectral blue rune-sash
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 3.2, PHU_THUY_COL.robeBase, PHU_THUY_COL.robeHi, PHU_THUY_COL.robeDark);
  rig.fillCapsule(pose.hip.x - 2.6, pose.hip.y - 1, pose.hip.x + 2.8, pose.hip.y - 1, 0.9, PHU_THUY_COL.sash, PHU_THUY_COL.eyeGlow, PHU_THUY_COL.robeDark);

  // Hooded veiled cowl + eerie pale spirit mask with glowing teal eyes
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy - 0.5, 3.4, PHU_THUY_COL.robeBase, PHU_THUY_COL.robeHi);
  rig.fillCircle(hx + 0.8, hy + 0.2, 2.2, PHU_THUY_COL.cowlDark, PHU_THUY_COL.cowlDark);
  rig.fillCircle(hx + 1.2, hy + 0.1, 1.5, PHU_THUY_COL.mask, PHU_THUY_COL.mask);
  rig.setLocalPx(Math.round(hx + 1.8), Math.round(hy - 0.2), PHU_THUY_COL.eyeGlow);
  rig.setLocalPx(Math.round(hx + 1.8), Math.round(hy + 0.6), PHU_THUY_COL.eyeGlow);

  // Front tattered casting sleeve
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 2.0, PHU_THUY_COL.robeBase, PHU_THUY_COL.robeHi, PHU_THUY_COL.robeDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.8, PHU_THUY_COL.robeBase, PHU_THUY_COL.robeHi, PHU_THUY_COL.robeDark);

  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  const orbWorldX = cx + e.facing * pose.orbSocket.x;
  const orbWorldY = bottomY + pose.orbSocket.y;

  // Swirling Hắc Thủy Orb charging in front of spirit's palms during windup!
  if (variant === 'normal' && pose.chargeFactor > 0.1) {
    ctx.save();
    const r = 3 + pose.chargeFactor * 5;
    const grad = ctx.createRadialGradient(orbWorldX, orbWorldY, 1, orbWorldX, orbWorldY, r * 2);
    grad.addColorStop(0, '#ccfbf1');
    grad.addColorStop(0.45, 'rgba(20, 184, 166, 0.9)');
    grad.addColorStop(1, 'rgba(8, 51, 68, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(orbWorldX, orbWorldY, r * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#042f2e';
    ctx.beginPath();
    ctx.arc(orbWorldX, orbWorldY, r * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return {
    topY: bottomY + hy - 8,
    orbPos: { x: orbWorldX, y: orbWorldY },
  };
}

const FERRYMAN_COL = {
  cloakBase: hexToAbgr('#4e4431'),
  cloakHi: hexToAbgr('#786a4c'),
  cloakDark: hexToAbgr('#2a241a'),
  hatBase: hexToAbgr('#7a623c'),
  hatHi: hexToAbgr('#a88b5a'),
  hatDark: hexToAbgr('#42331e'),
  blindfold: hexToAbgr('#d6d3d1'),
  blindfoldDark: hexToAbgr('#78716c'),
  tealLantern: hexToAbgr('#5eead4'),
};

export function renderFerrymanNpcRig(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
) {
  const pose: ElderNpcRigPose = solveElderNpcPose('ferryman', time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  const sway = Math.sin(time * 2.0) * 1.1;

  // Weathered Vietnamese sedge rain cloak (áo tơi lá) layered over robes
  rig.fillQuad(
    { x: pose.hip.x - 4.4, y: pose.hip.y - 2 },
    { x: pose.hip.x + 3.6, y: pose.hip.y - 2 },
    { x: pose.hip.x + 4.8 + sway * 0.4, y: 0 },
    { x: pose.hip.x - 5.8 + sway, y: 0 },
    FERRYMAN_COL.cloakBase,
    FERRYMAN_COL.cloakDark,
  );
  rig.fillCapsule(pose.backArm.shoulder.x, pose.backArm.shoulder.y, pose.backArm.elbow.x, pose.backArm.elbow.y, 1.8, FERRYMAN_COL.cloakDark, FERRYMAN_COL.cloakBase, FERRYMAN_COL.cloakDark);
  rig.fillCapsule(pose.backArm.elbow.x, pose.backArm.elbow.y, pose.backArm.hand.x, pose.backArm.hand.y, 1.5, ELDER_COL.skinShade, ELDER_COL.skin, FERRYMAN_COL.cloakDark);

  // Upper sedge cloak cape & shoulder fringe
  rig.fillCapsule(pose.hip.x, pose.hip.y, pose.chest.x, pose.chest.y, 4.0, FERRYMAN_COL.cloakBase, FERRYMAN_COL.cloakHi, FERRYMAN_COL.cloakDark);
  rig.fillQuad(
    { x: pose.chest.x - 4.8, y: pose.chest.y + 0.5 },
    { x: pose.chest.x + 4.6, y: pose.chest.y + 0.5 },
    { x: pose.hip.x + 5.0, y: pose.hip.y + 2 },
    { x: pose.hip.x - 5.4, y: pose.hip.y + 2 },
    FERRYMAN_COL.cloakHi,
    FERRYMAN_COL.cloakDark,
  );

  // Blindfolded weathered elder head + wide Vietnamese conical sedge hat (Nón Lá Mưa)
  const hx = pose.head.x;
  const hy = pose.head.y;
  rig.fillCircle(hx, hy, 2.7, ELDER_COL.skin, ELDER_COL.skinHi);
  // Cloth blindfold over eyes
  rig.fillCapsule(hx - 2.4, hy - 0.6, hx + 2.6, hy - 0.6, 0.9, FERRYMAN_COL.blindfold, FERRYMAN_COL.blindfold, FERRYMAN_COL.blindfoldDark);
  // Flowing grey elder beard
  rig.fillQuad(
    { x: hx + 0.4, y: hy + 1 },
    { x: hx + 2.5, y: hy + 1.2 },
    { x: hx + 1.8, y: hy + 6.4 },
    { x: hx - 0.6, y: hy + 5.2 },
    ELDER_COL.beard,
    ELDER_COL.beardShade,
  );
  // Wide conical Nón Lá rain hat
  rig.fillQuad(
    { x: hx - 1.2, y: hy - 5.4 },
    { x: hx + 1.2, y: hy - 5.4 },
    { x: hx + 7.2, y: hy - 1.8 },
    { x: hx - 7.4, y: hy - 1.8 },
    FERRYMAN_COL.hatBase,
    FERRYMAN_COL.hatDark,
  );
  rig.fillCapsule(hx - 6.8, hy - 1.9, hx + 6.6, hy - 1.9, 0.6, FERRYMAN_COL.hatHi, FERRYMAN_COL.hatHi, FERRYMAN_COL.hatDark);

  // Front arm holding weathered bamboo oar
  rig.fillCapsule(pose.frontArm.shoulder.x, pose.frontArm.shoulder.y, pose.frontArm.elbow.x, pose.frontArm.elbow.y, 1.9, FERRYMAN_COL.cloakBase, FERRYMAN_COL.cloakHi, FERRYMAN_COL.cloakDark);
  rig.fillCapsule(pose.frontArm.elbow.x, pose.frontArm.elbow.y, pose.frontArm.hand.x, pose.frontArm.hand.y, 1.5, ELDER_COL.skin, ELDER_COL.skinHi, ELDER_COL.skinShade);
  rig.blitRotatedWeapon(pose.toolSocket, MAI_CHEO_TRE_GRID, 1);

  // Faces left (-1) greeting the player approaching across the sunken roofs
  rig.finalizeAndDraw(ctx, Math.round(x), Math.round(baseY), -1, 'normal');

  // Warm teal spirit lantern dangling softly near the blind ferryman's oar!
  ctx.save();
  const lx = Math.round(x - 11);
  const ly = Math.round(baseY - 22 + Math.sin(time * 2.6) * 1.4);
  const lanternGlow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 15);
  lanternGlow.addColorStop(0, 'rgba(153, 246, 228, 0.72)');
  lanternGlow.addColorStop(0.5, 'rgba(45, 212, 191, 0.25)');
  lanternGlow.addColorStop(1, 'rgba(45, 212, 191, 0)');
  ctx.fillStyle = lanternGlow;
  ctx.beginPath();
  ctx.arc(lx, ly, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f3836';
  ctx.fillRect(lx - 2, ly - 3, 5, 6);
  ctx.fillStyle = '#99f6e4';
  ctx.fillRect(lx - 1, ly - 2, 3, 4);
  ctx.restore();
}

const SHRINE_KEEPER_COL = {
  ashRobeBase: hexToAbgr('#4e3d33'),
  ashRobeHi: hexToAbgr('#6b5548'),
  ashRobeDark: hexToAbgr('#2b201b'),
  indigoBase: hexToAbgr('#2a364c'),
  indigoHi: hexToAbgr('#405270'),
  indigoDark: hexToAbgr('#181f2c'),
  soot: hexToAbgr('#1c1412'),
  skin: hexToAbgr('#c79a72'),
  skinHi: hexToAbgr('#dfb58e'),
  skinShade: hexToAbgr('#865f42'),
  hair: hexToAbgr('#d1d5db'),
  hairShade: hexToAbgr('#8a929e'),
  bambooBase: hexToAbgr('#6b5332'),
  bambooChar: hexToAbgr('#261a14'),
  bambooTip: hexToAbgr('#140d0a'),
  jade: hexToAbgr('#34d399'),
};

export function renderShrineKeeperNpcRig(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
  completed: boolean,
) {
  const cx = Math.round(x);
  const fy = Math.round(baseY);

  // 1. Cracked mossy stone altar plinth & flickering incense bowl to his left
  ctx.save();
  const altarX = cx - 22;
  // Base stone plinth
  ctx.fillStyle = '#2b211e';
  ctx.fillRect(altarX, fy - 14, 18, 14);
  ctx.fillStyle = '#3f312c';
  ctx.fillRect(altarX + 1, fy - 16, 16, 4);
  ctx.fillStyle = '#685249';
  ctx.fillRect(altarX, fy - 17, 18, 2);
  // Cracks & mossy patches along stone altar
  ctx.fillStyle = '#17100e';
  ctx.fillRect(altarX + 5, fy - 15, 1, 7);
  ctx.fillRect(altarX + 6, fy - 9, 2, 4);
  ctx.fillRect(altarX + 12, fy - 12, 1, 6);
  ctx.fillStyle = '#3d5234';
  ctx.fillRect(altarX + 1, fy - 15, 4, 3);
  ctx.fillRect(altarX + 12, fy - 6, 5, 4);
  ctx.fillStyle = '#5a7a47';
  ctx.fillRect(altarX + 2, fy - 15, 2, 2);
  ctx.fillRect(altarX + 13, fy - 5, 3, 2);

  // Small cracked ceramic incense bowl & flickering stick of incense
  const bowlX = altarX + 8;
  const bowlY = fy - 20;
  ctx.fillStyle = '#362723';
  ctx.fillRect(bowlX - 3, bowlY, 7, 3);
  ctx.fillStyle = '#52403a';
  ctx.fillRect(bowlX - 2, bowlY - 1, 5, 1);
  // Tilted incense stick
  ctx.fillStyle = '#78350f';
  ctx.fillRect(bowlX, bowlY - 6, 1, 5);
  const emberFlicker = 0.55 + Math.sin(time * 8.5) * 0.35;
  const incGlow = ctx.createRadialGradient(bowlX, bowlY - 6, 0.5, bowlX, bowlY - 6, completed ? 14 : 9);
  incGlow.addColorStop(
    0,
    completed
      ? `rgba(110, 231, 183, ${(0.72 * emberFlicker + 0.2).toFixed(2)})`
      : `rgba(251, 146, 60, ${(0.68 * emberFlicker + 0.15).toFixed(2)})`,
  );
  incGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = incGlow;
  ctx.beginPath();
  ctx.arc(bowlX, bowlY - 6, completed ? 14 : 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = completed ? '#6ee7b7' : '#fb923c';
  ctx.fillRect(bowlX, bowlY - 7, 1, 2);
  // Drifting incense smoke wisp
  const smokePhase = (time * 14) % 12;
  ctx.fillStyle = 'rgba(214, 211, 209, 0.34)';
  ctx.fillRect(Math.round(bowlX + Math.sin(time * 2.5) * 1.5), Math.round(bowlY - 8 - smokePhase * 0.7), 1, 2);
  ctx.fillRect(Math.round(bowlX - 1 + Math.cos(time * 2.1) * 1.6), Math.round(bowlY - 11 - smokePhase * 0.5), 1, 2);
  ctx.restore();

  // 2. Procedural 2D skeletal/pixel-art rig for the slumped 16th-century elder shrine-keeper
  const rig = getEnemyRigCanvas();
  rig.clear();

  const breath = Math.sin(time * (completed ? 2.1 : 3.2)) * (completed ? 0.65 : 0.85);
  const chestRise = Math.sin(time * (completed ? 2.1 : 3.2) - 0.5) * 0.45;
  // Weak slump leaning back slightly toward the altar plinth (rig local X: facing right = +1)
  const hipX = -1.5;
  const hipY = -4.0;
  const chestX = -3.8 + chestRise * 0.3;
  const chestY = -13.5 + breath;
  const headX = -2.0 + chestRise * 0.4;
  const headY = -19.2 + breath * 1.1;

  // Seated legs & tattered indigo trousers bent weakly on flagstones
  rig.fillCapsule(hipX, hipY, hipX + 4.8, -5.8, 2.0, SHRINE_KEEPER_COL.indigoDark, SHRINE_KEEPER_COL.indigoBase, SHRINE_KEEPER_COL.soot);
  rig.fillCapsule(hipX + 4.8, -5.8, hipX + 7.2, -1.2, 1.7, SHRINE_KEEPER_COL.indigoBase, SHRINE_KEEPER_COL.indigoHi, SHRINE_KEEPER_COL.indigoDark);
  rig.fillCapsule(hipX + 7.2, -1.2, hipX + 9.4, -0.8, 1.1, SHRINE_KEEPER_COL.soot, SHRINE_KEEPER_COL.ashRobeDark, SHRINE_KEEPER_COL.soot);

  rig.fillCapsule(hipX + 1.0, hipY + 0.6, hipX + 6.4, -4.4, 2.0, SHRINE_KEEPER_COL.indigoBase, SHRINE_KEEPER_COL.indigoHi, SHRINE_KEEPER_COL.indigoDark);
  rig.fillCapsule(hipX + 6.4, -4.4, hipX + 9.2, -1.0, 1.6, SHRINE_KEEPER_COL.ashRobeDark, SHRINE_KEEPER_COL.indigoBase, SHRINE_KEEPER_COL.soot);

  // Back arm clutching scorched bamboo staff upright beside him
  const staffX = hipX + 9.5;
  rig.fillCapsule(chestX + 1.2, chestY + 1.5, staffX - 2.4, chestY + 5.8, 1.5, SHRINE_KEEPER_COL.ashRobeDark, SHRINE_KEEPER_COL.ashRobeBase, SHRINE_KEEPER_COL.soot);
  rig.fillCapsule(staffX - 2.4, chestY + 5.8, staffX + 0.2, chestY + 3.2, 1.3, SHRINE_KEEPER_COL.skinShade, SHRINE_KEEPER_COL.skin, SHRINE_KEEPER_COL.soot);
  // Scorched bamboo staff (charred top & bamboo nodes)
  rig.fillCapsule(staffX + 1.4, -0.5, staffX - 1.2, -26.5, 0.95, SHRINE_KEEPER_COL.bambooChar, SHRINE_KEEPER_COL.bambooBase, SHRINE_KEEPER_COL.bambooTip);
  rig.fillCapsule(staffX - 0.8, -22.0, staffX - 1.3, -27.2, 1.05, SHRINE_KEEPER_COL.bambooTip, SHRINE_KEEPER_COL.bambooChar, SHRINE_KEEPER_COL.soot);

  // Slumped tattered ash-brown outer robe & faded indigo inner collar
  rig.fillQuad(
    { x: chestX - 3.6, y: chestY - 1.5 },
    { x: chestX + 3.8, y: chestY - 1.2 },
    { x: hipX + 5.2, y: -0.5 },
    { x: hipX - 4.8, y: -0.5 },
    SHRINE_KEEPER_COL.ashRobeBase,
    SHRINE_KEEPER_COL.ashRobeDark,
  );
  // Faded indigo collar & frayed robe folds
  rig.fillCapsule(chestX, chestY + 0.2, hipX + 1.2, hipY, 3.6, SHRINE_KEEPER_COL.ashRobeBase, SHRINE_KEEPER_COL.ashRobeHi, SHRINE_KEEPER_COL.ashRobeDark);
  rig.fillCapsule(chestX + 1.2, chestY - 1.8, chestX + 3.0, chestY + 2.6, 1.2, SHRINE_KEEPER_COL.indigoBase, SHRINE_KEEPER_COL.indigoHi, SHRINE_KEEPER_COL.indigoDark);
  // Ragged soot-stained hem patches
  rig.setLocalPx(Math.round(hipX - 4), -1, SHRINE_KEEPER_COL.soot);
  rig.setLocalPx(Math.round(hipX + 4), -1, SHRINE_KEEPER_COL.indigoDark);

  // Gaunt weathered face, disheveled white hair in a loose topknot, long wispy white beard
  rig.fillCircle(headX, headY, 2.8, SHRINE_KEEPER_COL.skin, SHRINE_KEEPER_COL.skinHi);
  // Sunken cheek shade & tired brow
  rig.setLocalPx(Math.round(headX + 1), Math.round(headY + 1), SHRINE_KEEPER_COL.skinShade);
  rig.setLocalPx(Math.round(headX + 2), Math.round(headY), completed ? SHRINE_KEEPER_COL.jade : SHRINE_KEEPER_COL.skinShade);
  // Disheveled white hair & loose crooked topknot
  rig.fillCapsule(headX - 2.6, headY - 1.8, headX + 1.8, headY - 2.4, 1.2, SHRINE_KEEPER_COL.hairShade, SHRINE_KEEPER_COL.hair, SHRINE_KEEPER_COL.soot);
  rig.fillCircle(headX - 1.6, headY - 3.8, 1.5, SHRINE_KEEPER_COL.hairShade, SHRINE_KEEPER_COL.hair);
  rig.fillCapsule(headX - 2.8, headY - 1.0, headX - 4.0, headY + 2.4, 0.75, SHRINE_KEEPER_COL.hair, SHRINE_KEEPER_COL.hairShade, SHRINE_KEEPER_COL.soot);
  // Long wispy white beard over his chest
  rig.fillQuad(
    { x: headX + 0.6, y: headY + 1.4 },
    { x: headX + 2.6, y: headY + 1.8 },
    { x: headX + 1.6, y: headY + 7.4 },
    { x: headX - 0.6, y: headY + 5.8 },
    SHRINE_KEEPER_COL.hair,
    SHRINE_KEEPER_COL.hairShade,
  );

  // Front arm & hand pressed weakly against his chest (heaving gently with breath)
  const frontShX = chestX - 0.8;
  const frontShY = chestY + 1.0;
  const frontElbX = chestX - 2.6;
  const frontElbY = chestY + 5.2;
  const frontHandX = chestX + 2.2;
  const frontHandY = chestY + 3.4 + breath * 0.4;
  rig.fillCapsule(frontShX, frontShY, frontElbX, frontElbY, 1.7, SHRINE_KEEPER_COL.ashRobeBase, SHRINE_KEEPER_COL.ashRobeHi, SHRINE_KEEPER_COL.ashRobeDark);
  rig.fillCapsule(frontElbX, frontElbY, frontHandX, frontHandY, 1.45, SHRINE_KEEPER_COL.indigoBase, SHRINE_KEEPER_COL.ashRobeHi, SHRINE_KEEPER_COL.ashRobeDark);
  rig.fillCircle(frontHandX + 0.4, frontHandY, 1.05, SHRINE_KEEPER_COL.skin, SHRINE_KEEPER_COL.skinHi);

  // Hand clutching bamboo staff (drawn on top of staff shaft)
  rig.fillCircle(staffX + 0.2, chestY + 3.2, 1.05, SHRINE_KEEPER_COL.skin, SHRINE_KEEPER_COL.skinHi);

  if (completed) {
    // Glowing Ngọc Bội Trấn Sơn warm jade talisman held gently against his chest
    rig.fillCircle(frontHandX + 1.0, frontHandY + 1.4, 1.2, SHRINE_KEEPER_COL.jade, SHRINE_KEEPER_COL.hair);
  }

  rig.finalizeAndDraw(ctx, cx, fy, 1, 'normal');

  if (!completed) {
    // Subtle pulsing amber quest beckon glow above the dying elder
    ctx.save();
    const beckon = 0.52 + Math.sin(time * 4.5) * 0.35;
    const aura = ctx.createRadialGradient(cx + 1, fy - 30, 1, cx + 1, fy - 30, 10);
    aura.addColorStop(0, `rgba(251, 191, 36, ${beckon.toFixed(2)})`);
    aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx + 1, fy - 30, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}


// =====================================================================
// ACT 2 ZONE 2 MINI-BOSS: ĐÔ ĐỐC SA NGÃ – TRẦN HẮC THỦY
// 16th-century Đại Việt Fallen Naval Commander Duelist:
// Player-proportioned human rig, iron-rimmed conical hat (nón sắt),
// flowing indigo-crimson silk cape, lamellar breastplate, curved naval saber & off-hand flintlock!
// =====================================================================

const THANH_LONG_THUY_DAO_GRID: WeaponSpriteGrid = compileWeaponGrid(
  [
    '                        ssSSWW ',
    '              ssSSSSSSSSSSWWs  ',
    '      gg   ssSSSSSTTTTTSSSs    ',
    '  rrrrGGBBBSSSSSSSSSSSSs       ',
    '  rr  GG   ssBBBBssss          ',
    '      gg                       ',
  ],
  {
    r: '#b91c1c',
    g: '#785928',
    G: '#e0b85c',
    B: '#2d3748',
    s: '#64748b',
    S: '#cbd5e1',
    T: '#2dd4bf',
    W: '#f8fafc',
  },
  6,
  3,
);

const ADMIRAL_FLINTLOCK_GRID: WeaponSpriteGrid = compileWeaponGrid(
  [
    '     ssSSSSSSSSGG',
    '   bbBBBBBBBBBBgg',
    ' bbbBBg          ',
    ' bb              ',
  ],
  {
    b: '#3b2414',
    B: '#6e4526',
    g: '#926c2d',
    G: '#e0b85c',
    s: '#475569',
    S: '#cbd5e1',
  },
  2,
  1,
);

const DUELIST_ADMIRAL_COL = {
  hatDark: hexToAbgr('#1a222b'),
  hatBase: hexToAbgr('#374657'),
  hatRim: hexToAbgr('#b08d47'),
  hatFinial: hexToAbgr('#f0d386'),
  skinShadow: hexToAbgr('#8c6d56'),
  skinBase: hexToAbgr('#c7a487'),
  eyeGlow: hexToAbgr('#5eead4'),
  indigoDark: hexToAbgr('#0c1729'),
  indigoBase: hexToAbgr('#1b3352'),
  indigoHi: hexToAbgr('#2c527a'),
  crimsonDark: hexToAbgr('#5c1218'),
  crimsonBase: hexToAbgr('#a81e28'),
  crimsonHi: hexToAbgr('#e04850'),
  lamellarDark: hexToAbgr('#1f2937'),
  lamellarBase: hexToAbgr('#475569'),
  lamellarHi: hexToAbgr('#94a3b8'),
  goldTrim: hexToAbgr('#d9a84e'),
  patinaTrim: hexToAbgr('#2dd4bf'),
  bootDark: hexToAbgr('#12161c'),
  bootBase: hexToAbgr('#2a313b'),
};

export function renderTranHacThuyRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number } {
  const pose: TranHacThuyRigPose = solveTranHacThuyPose(e, time);
  const rig = getEnemyRigCanvas();
  rig.clear();

  const capeWave = Math.sin(time * 4.8 + e.x * 0.05) * 2.2;
  const speedTrail = Math.max(-5, Math.min(5, -e.vx * e.facing * 0.025));

  // 1. Flowing tattered dark-indigo & crimson silk naval commander cape behind body
  if (!pose.isDying) {
    rig.fillQuad(
      { x: pose.chest.x - 2.6, y: pose.chest.y + 0.6 },
      { x: pose.chest.x + 1.2, y: pose.chest.y + 1.4 },
      { x: pose.hip.x - 5.5 + capeWave + speedTrail, y: -1.8 },
      { x: pose.hip.x - 11.2 + capeWave * 1.4 + speedTrail * 1.3, y: -3.2 },
      DUELIST_ADMIRAL_COL.indigoBase,
      DUELIST_ADMIRAL_COL.indigoDark,
    );
    // Crimson inner silk lining & commander sash hem
    rig.fillCapsule(
      pose.chest.x - 2.4,
      pose.chest.y + 1.4,
      pose.hip.x - 8.6 + capeWave * 1.2 + speedTrail,
      -2.4,
      1.1,
      DUELIST_ADMIRAL_COL.crimsonBase,
      DUELIST_ADMIRAL_COL.crimsonHi,
      DUELIST_ADMIRAL_COL.crimsonDark,
    );
  }

  // 2. Back human leg (indigo hakama-trousers + dark naval shin wraps & boots)
  rig.fillCapsule(
    pose.backLeg.hip.x,
    pose.backLeg.hip.y,
    pose.backLeg.knee.x,
    pose.backLeg.knee.y,
    2.1,
    DUELIST_ADMIRAL_COL.indigoDark,
    DUELIST_ADMIRAL_COL.indigoBase,
    DUELIST_ADMIRAL_COL.indigoDark,
  );
  rig.fillCapsule(
    pose.backLeg.knee.x,
    pose.backLeg.knee.y,
    pose.backLeg.ankle.x,
    pose.backLeg.ankle.y,
    1.7,
    DUELIST_ADMIRAL_COL.bootDark,
    DUELIST_ADMIRAL_COL.lamellarDark,
    DUELIST_ADMIRAL_COL.bootDark,
  );
  rig.fillCapsule(
    pose.backLeg.ankle.x - 1.0,
    pose.backLeg.ankle.y,
    pose.backLeg.toe.x,
    pose.backLeg.toe.y,
    1.3,
    DUELIST_ADMIRAL_COL.bootDark,
    DUELIST_ADMIRAL_COL.bootBase,
    DUELIST_ADMIRAL_COL.bootDark,
  );

  // 3. Back arm (holds off-hand flintlock when firing, or balances fencing stance)
  rig.fillCapsule(
    pose.backArm.shoulder.x,
    pose.backArm.shoulder.y,
    pose.backArm.elbow.x,
    pose.backArm.elbow.y,
    1.6,
    DUELIST_ADMIRAL_COL.indigoDark,
    DUELIST_ADMIRAL_COL.indigoBase,
    DUELIST_ADMIRAL_COL.indigoDark,
  );
  rig.fillCapsule(
    pose.backArm.elbow.x,
    pose.backArm.elbow.y,
    pose.backArm.hand.x,
    pose.backArm.hand.y,
    1.45,
    DUELIST_ADMIRAL_COL.lamellarDark,
    DUELIST_ADMIRAL_COL.lamellarBase,
    DUELIST_ADMIRAL_COL.bootDark,
  );
  if (pose.flintlockSocket.visible) {
    rig.blitRotatedWeapon(pose.flintlockSocket, ADMIRAL_FLINTLOCK_GRID, 1);
  }

  // 4. Upright human torso: 16th-century Đại Việt lamellar naval breastplate + crimson waist sash
  rig.fillCapsule(
    pose.hip.x,
    pose.hip.y,
    pose.chest.x,
    pose.chest.y,
    3.5,
    DUELIST_ADMIRAL_COL.lamellarBase,
    DUELIST_ADMIRAL_COL.lamellarHi,
    DUELIST_ADMIRAL_COL.lamellarDark,
  );
  // Gold-rimmed naval commander breastplate trim & subtle teal sea-crest medallion
  rig.fillCapsule(
    pose.chest.x - 1.8,
    pose.chest.y + 2.4,
    pose.chest.x + 2.4,
    pose.chest.y + 2.4,
    0.9,
    DUELIST_ADMIRAL_COL.goldTrim,
    DUELIST_ADMIRAL_COL.hatFinial,
    DUELIST_ADMIRAL_COL.lamellarDark,
  );
  rig.setLocalPx(pose.chest.x + 0.8, pose.chest.y + 4.2, DUELIST_ADMIRAL_COL.patinaTrim);
  // Crimson silk waist sash & split tassets
  rig.fillQuad(
    { x: pose.hip.x - 3.2, y: pose.hip.y - 1.2 },
    { x: pose.hip.x + 3.2, y: pose.hip.y - 1.2 },
    { x: pose.hip.x + 3.6, y: pose.hip.y + 4.2 },
    { x: pose.hip.x - 3.6, y: pose.hip.y + 4.2 },
    DUELIST_ADMIRAL_COL.crimsonBase,
    DUELIST_ADMIRAL_COL.crimsonDark,
  );
  rig.fillCapsule(
    pose.hip.x - 3.0,
    pose.hip.y - 0.6,
    pose.hip.x + 3.0,
    pose.hip.y - 0.6,
    0.85,
    DUELIST_ADMIRAL_COL.goldTrim,
    DUELIST_ADMIRAL_COL.hatFinial,
    DUELIST_ADMIRAL_COL.crimsonDark,
  );

  // 5. Front human leg
  rig.fillCapsule(
    pose.frontLeg.hip.x,
    pose.frontLeg.hip.y,
    pose.frontLeg.knee.x,
    pose.frontLeg.knee.y,
    2.2,
    DUELIST_ADMIRAL_COL.indigoBase,
    DUELIST_ADMIRAL_COL.indigoHi,
    DUELIST_ADMIRAL_COL.indigoDark,
  );
  rig.fillCapsule(
    pose.frontLeg.knee.x,
    pose.frontLeg.knee.y,
    pose.frontLeg.ankle.x,
    pose.frontLeg.ankle.y,
    1.8,
    DUELIST_ADMIRAL_COL.lamellarDark,
    DUELIST_ADMIRAL_COL.lamellarHi,
    DUELIST_ADMIRAL_COL.bootDark,
  );
  rig.fillCapsule(
    pose.frontLeg.ankle.x - 1.0,
    pose.frontLeg.ankle.y,
    pose.frontLeg.toe.x,
    pose.frontLeg.toe.y,
    1.35,
    DUELIST_ADMIRAL_COL.bootBase,
    DUELIST_ADMIRAL_COL.lamellarBase,
    DUELIST_ADMIRAL_COL.bootDark,
  );

  // 6. Human Head + Tattered 16th-Century Đại Việt Conical Iron-Rimmed Commander Hat (Nón Sắt)
  const hx = pose.head.x;
  const hy = pose.head.y;
  // Human jaw & shadowed face beneath hat brim
  rig.fillCircle(hx, hy + 0.5, 2.7, DUELIST_ADMIRAL_COL.skinShadow, DUELIST_ADMIRAL_COL.skinBase);
  // Subtle stoic glowing eye beneath brim shadow
  rig.setLocalPx(hx + 1.6, hy + 0.2, DUELIST_ADMIRAL_COL.eyeGlow);
  // Crimson silk chin strap
  rig.setLocalPx(hx + 0.4, hy + 2.4, DUELIST_ADMIRAL_COL.crimsonHi);
  // Wide conical iron-rimmed naval officer hat (nón sắt Đại Việt) — sleek, dignified, zero horns!
  rig.fillQuad(
    { x: hx - 8.2, y: hy - 1.2 },
    { x: hx + 8.6, y: hy - 0.8 },
    { x: hx + 2.6, y: hy - 4.4 },
    { x: hx - 2.6, y: hy - 4.4 },
    DUELIST_ADMIRAL_COL.hatBase,
    DUELIST_ADMIRAL_COL.hatDark,
  );
  // Bronze iron-rimmed edge along brim
  rig.fillCapsule(
    hx - 8.2,
    hy - 1.1,
    hx + 8.6,
    hy - 0.8,
    0.75,
    DUELIST_ADMIRAL_COL.hatRim,
    DUELIST_ADMIRAL_COL.hatFinial,
    DUELIST_ADMIRAL_COL.hatDark,
  );
  // Conical bronze spike finial & red silk commander plume
  rig.fillCapsule(
    hx,
    hy - 4.2,
    hx,
    hy - 7.0,
    0.85,
    DUELIST_ADMIRAL_COL.goldTrim,
    DUELIST_ADMIRAL_COL.hatFinial,
    DUELIST_ADMIRAL_COL.hatDark,
  );
  rig.fillCapsule(
    hx - 0.4,
    hy - 6.6,
    hx - 4.6 + capeWave * 0.4,
    hy - 4.6,
    0.9,
    DUELIST_ADMIRAL_COL.crimsonBase,
    DUELIST_ADMIRAL_COL.crimsonHi,
    DUELIST_ADMIRAL_COL.crimsonDark,
  );

  // 7. Front arm with refined lamellar pauldron + Curved Naval War-Saber (Thanh Long Thủy Đao)
  rig.fillCircle(
    pose.frontArm.shoulder.x,
    pose.frontArm.shoulder.y - 0.3,
    2.5,
    DUELIST_ADMIRAL_COL.lamellarBase,
    DUELIST_ADMIRAL_COL.goldTrim,
  );
  rig.fillCapsule(
    pose.frontArm.shoulder.x,
    pose.frontArm.shoulder.y,
    pose.frontArm.elbow.x,
    pose.frontArm.elbow.y,
    1.7,
    DUELIST_ADMIRAL_COL.indigoBase,
    DUELIST_ADMIRAL_COL.indigoHi,
    DUELIST_ADMIRAL_COL.indigoDark,
  );
  rig.fillCapsule(
    pose.frontArm.elbow.x,
    pose.frontArm.elbow.y,
    pose.frontArm.hand.x,
    pose.frontArm.hand.y,
    1.55,
    DUELIST_ADMIRAL_COL.lamellarBase,
    DUELIST_ADMIRAL_COL.lamellarHi,
    DUELIST_ADMIRAL_COL.lamellarDark,
  );
  rig.blitRotatedWeapon(pose.saberSocket, THANH_LONG_THUY_DAO_GRID, 1);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // 8. World-space Combat VFX: Guard Glint, Perspective Saber Slash Arcs & Flintlock Muzzle Flash!
  if (!pose.isDying) {
    ctx.save();
    // Shimmering steel guard glint when holding Deflect & Riposte Stance
    if (pose.isGuarding) {
      const gx = cx + e.facing * 8;
      const gy = bottomY - 22;
      const pulse = 0.72 + Math.sin(time * 18) * 0.28;
      ctx.strokeStyle = `rgba(226, 232, 240, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx - 5, gy);
      ctx.lineTo(gx + 5, gy);
      ctx.moveTo(gx, gy - 5);
      ctx.lineTo(gx, gy + 5);
      ctx.stroke();
      ctx.strokeStyle = `rgba(94, 234, 212, ${(pulse * 0.65).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(gx, gy, 7.5, -1.1, 1.1);
      ctx.stroke();
    }

    // 2D perspective slash crescent for Duelist Saber Combo, Dash-Slash & Riposte Thrust!
    if (pose.isAttacking && pose.slashStyle !== 'none') {
      ctx.translate(cx, bottomY - 19);
      ctx.scale(e.facing, 1);
      if (pose.slashStyle === 'thrust') {
        // Sharp conical piercing riposte thrust
        const grad = ctx.createLinearGradient(4, 0, 44, 0);
        grad.addColorStop(0, 'rgba(94, 234, 212, 0.15)');
        grad.addColorStop(0.65, 'rgba(226, 232, 240, 0.85)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(4, -5);
        ctx.lineTo(46, 0);
        ctx.lineTo(4, 5);
        ctx.closePath();
        ctx.fill();
      } else if (pose.slashStyle === 'diagonal_up') {
        ctx.strokeStyle = 'rgba(45, 212, 191, 0.72)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(4, 2, 27, 0.45, -1.35, true);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.95)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(6, 2, 28, 0.35, -1.25, true);
        ctx.stroke();
      } else {
        // Foreshortened horizontal elliptical crescent (horizontal / spin / dash-slash)
        const rx = pose.slashStyle === 'spin' ? 34 : 30;
        const ry = pose.slashStyle === 'spin' ? 10 : 8;
        ctx.strokeStyle = 'rgba(45, 212, 191, 0.65)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(8, 0, rx, ry, 0, -Math.PI * 0.72, Math.PI * 0.42);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.95)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(10, 0, rx + 1, ry, 0, -Math.PI * 0.58, Math.PI * 0.35);
        ctx.stroke();
      }
    }

    // Blazing gunpowder muzzle flash when firing sidearm flintlock!
    if (pose.isFlintlock && pose.isAttacking) {
      const fx = cx + e.facing * 18;
      const fy = bottomY - 24;
      const grad = ctx.createRadialGradient(fx, fy, 1, fx, fy, 12);
      grad.addColorStop(0, 'rgba(255, 250, 210, 0.98)');
      grad.addColorStop(0.5, 'rgba(251, 146, 60, 0.72)');
      grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fx, fy, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  return { topY: bottomY + hy - 11 };
}

// =========================================================================
// ACT 2 - ZONE 3: ĐẦM LẦY BẠCH ĐẰNG & THỦY CUNG SA ĐỌA SKELETAL RIGS
// 1. Tướng Đắm Tàu Bạch Đằng (Barnacle-clad heavy anchor-cleaver commander)
// 2. Xạ Thủ Ngọn Cọc (Hooded bamboo-warbow swamp marksman)
// 3. Giao Long Con (Serpentine amphibious dragon-kin)
// 4. Thủy Tinh – Long Vương Sa Đọa (Regal fallen Water God + Intro Cutscene poses)
// =========================================================================

const TDT_COL = {
  bronzeDark: hexToAbgr('#221f19'),
  bronzeBase: hexToAbgr('#4e4633'),
  bronzeHi: hexToAbgr('#867752'),
  patina: hexToAbgr('#2a786a'),
  patinaHi: hexToAbgr('#5eead4'),
  barnacle: hexToAbgr('#cbd5c0'),
  seaweed: hexToAbgr('#184534'),
  robeDark: hexToAbgr('#111f24'),
  robeBase: hexToAbgr('#1b333a'),
  ironDark: hexToAbgr('#1c2229'),
  ironMid: hexToAbgr('#4b5766'),
  ironHi: hexToAbgr('#94a3b8'),
  eyeGlow: hexToAbgr('#5eead4'),
};

export function renderTuongDamTauRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const isDying = e.state === 'dying';
  const collapseT = isDying ? Math.min(1, Math.max(0, 1 - e.stateTimer / 1.4) * 2.1) : 0;
  const speed = Math.abs(e.vx);
  const walkCycle = speed > 4 ? Math.sin(time * 6.5 + e.animTime) : 0;
  const breathe = Math.sin(time * 2.4 + e.x * 0.03) * 0.8;
  const sinkY = collapseT * 12;

  const hipX = 0;
  const hipY = -14 + sinkY + Math.abs(walkCycle) * 0.9;
  const lean = e.state === 'windup' ? -2.8 : e.state === 'attack' ? 3.8 : 0.6;
  const chestX = hipX + lean;
  const chestY = hipY - 12 + breathe * 0.5;
  const headX = chestX + 1.0;
  const headY = chestY - 7.5;

  // Heavy greaved legs (back & front)
  const stride = walkCycle * 4.5;
  rig.fillCapsule(hipX - 2.5, hipY, hipX - 3.5 - stride * 0.6, -7 + sinkY, 2.2, TDT_COL.bronzeDark, TDT_COL.bronzeBase, TDT_COL.bronzeDark);
  rig.fillCapsule(hipX - 3.5 - stride * 0.6, -7 + sinkY, hipX - 3 - stride, -1.5, 2.1, TDT_COL.ironDark, TDT_COL.bronzeBase, TDT_COL.bronzeDark);
  rig.fillCapsule(hipX + 2.5, hipY, hipX + 3.5 + stride * 0.6, -7 + sinkY, 2.3, TDT_COL.bronzeBase, TDT_COL.bronzeHi, TDT_COL.bronzeDark);
  rig.fillCapsule(hipX + 3.5 + stride * 0.6, -7 + sinkY, hipX + 3.5 + stride, -1.5, 2.2, TDT_COL.bronzeBase, TDT_COL.patina, TDT_COL.bronzeDark);

  // Tattered drenched naval war-skirt & seaweed drape
  const weedSway = Math.sin(time * 3.4 + e.x * 0.04) * 2.0;
  rig.fillQuad(
    { x: hipX - 6, y: hipY - 1 },
    { x: hipX + 6, y: hipY - 1 },
    { x: hipX + 7 + weedSway * 0.4, y: -4 + sinkY },
    { x: hipX - 8 + weedSway * 0.6, y: -3 + sinkY },
    TDT_COL.robeBase,
    TDT_COL.robeDark,
  );
  rig.fillCapsule(hipX - 5, hipY, hipX - 7 + weedSway, -4 + sinkY, 1.3, TDT_COL.seaweed, TDT_COL.patina, TDT_COL.robeDark);

  // Hulking corroded bronze naval cuirass with encrusted pale barnacles
  rig.fillCapsule(hipX, hipY, chestX, chestY, 5.4, TDT_COL.bronzeBase, TDT_COL.bronzeHi, TDT_COL.bronzeDark);
  rig.fillCircle(chestX - 2.2, chestY - 1.5, 3.6, TDT_COL.bronzeBase, TDT_COL.patina);
  rig.setLocalPx(chestX - 3, chestY - 2, TDT_COL.barnacle);
  rig.setLocalPx(chestX - 1, chestY + 1, TDT_COL.barnacle);
  rig.setLocalPx(chestX + 2, chestY - 1, TDT_COL.patinaHi);

  // Corroded naval helmet + twin rusted bronze cheek-guards + glowing drowned eyes
  rig.fillCircle(headX, headY, 3.8, TDT_COL.bronzeBase, TDT_COL.bronzeHi);
  rig.fillCapsule(headX - 4.5, headY - 1.5, headX + 4.8, headY - 1.5, 1.2, TDT_COL.patina, TDT_COL.bronzeHi, TDT_COL.bronzeDark);
  rig.fillCapsule(headX, headY - 3.5, headX - 1, headY - 6.8, 1.0, TDT_COL.bronzeHi, TDT_COL.patinaHi, TDT_COL.bronzeDark);
  rig.setLocalPx(headX + 2, headY, TDT_COL.eyeGlow);
  rig.setLocalPx(headX + 3, headY, TDT_COL.eyeGlow);

  // Heavy weapon arm + massive curved Đại Đao Mỏ Neo (Anchor-Cleaver)
  let armAngle = -0.35;
  if (e.state === 'windup') armAngle = -2.25;
  else if (e.state === 'attack') armAngle = 0.88;
  else if (e.state === 'staggered') armAngle = 0.55;
  else if (isDying) armAngle = 1.25;

  const shX = chestX + 3.2;
  const shY = chestY - 1.0;
  const handX = shX + Math.cos(armAngle) * 8.5;
  const handY = shY + Math.sin(armAngle) * 8.5;
  rig.fillCircle(shX, shY, 3.0, TDT_COL.bronzeBase, TDT_COL.patina);
  rig.fillCapsule(shX, shY, handX, handY, 1.9, TDT_COL.bronzeBase, TDT_COL.bronzeHi, TDT_COL.bronzeDark);

  // Massive Curved Anchor-Cleaver blade extending from hand
  const tipX = handX + Math.cos(armAngle - 0.12) * 24;
  const tipY = handY + Math.sin(armAngle - 0.12) * 24;
  const midX = handX + Math.cos(armAngle - 0.12) * 14;
  const midY = handY + Math.sin(armAngle - 0.12) * 14;
  const perpX = -Math.sin(armAngle - 0.12);
  const perpY = Math.cos(armAngle - 0.12);
  rig.fillCapsule(handX - Math.cos(armAngle) * 5, handY - Math.sin(armAngle) * 5, tipX, tipY, 1.2, TDT_COL.bronzeDark, TDT_COL.bronzeBase, TDT_COL.bronzeDark);
  rig.fillQuad(
    { x: midX - perpX * 1.5, y: midY - perpY * 1.5 },
    { x: tipX - perpX * 1.0, y: tipY - perpY * 1.0 },
    { x: tipX + perpX * 5.2, y: tipY + perpY * 5.2 },
    { x: midX + perpX * 4.5, y: midY + perpY * 4.5 },
    TDT_COL.ironMid,
    TDT_COL.ironDark,
  );
  // Anchor fluke hook & barnacle-cyan edge gleam
  rig.fillCapsule(tipX - perpX * 4.2, tipY - perpY * 4.2, tipX + perpX * 5.2, tipY + perpY * 5.2, 1.1, TDT_COL.ironHi, TDT_COL.patinaHi, TDT_COL.ironDark);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  if (e.state === 'attack' && variant === 'normal') {
    ctx.save();
    ctx.translate(cx, bottomY - 18);
    ctx.scale(e.facing, 1);
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.78)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(8, -2, 30, -1.65, 0.72);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(226, 252, 248, 0.94)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(10, -2, 31, -1.5, 0.62);
    ctx.stroke();
    ctx.restore();
  }

  return { topY: bottomY + headY - 11 };
}

const XTNC_COL = {
  hoodDark: hexToAbgr('#0f1f1d'),
  hoodBase: hexToAbgr('#1c3a34'),
  hoodHi: hexToAbgr('#316358'),
  cloakMoss: hexToAbgr('#22543d'),
  clothDark: hexToAbgr('#131b1c'),
  bamboo: hexToAbgr('#8a723f'),
  bambooHi: hexToAbgr('#c7ab62'),
  eyeCore: hexToAbgr('#6ee7b7'),
  poisonCore: hexToAbgr('#a7f3d0'),
  poisonEdge: hexToAbgr('#10b981'),
};

export function renderXaThuNgonCocRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; bowPos: Vec2 } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const isDying = e.state === 'dying';
  const collapseT = isDying ? Math.min(1, Math.max(0, 1 - e.stateTimer / 1.4) * 2.1) : 0;
  const sinkY = collapseT * 10;
  const breathe = Math.sin(time * 2.8 + e.x * 0.05) * 0.7;
  const drawFactor = e.state === 'windup' ? 0.95 : e.state === 'attack' ? 0.15 : 0.0;

  const hipX = 0;
  const hipY = -11 + sinkY;
  const chestX = hipX + (drawFactor > 0.3 ? -1.4 : 0.4);
  const chestY = hipY - 8 + breathe;
  const headX = chestX + 0.8;
  const headY = chestY - 5.5;

  // Agile perched legs
  rig.fillCapsule(hipX - 2, hipY, hipX - 3.5, -5 + sinkY, 1.3, XTNC_COL.clothDark, XTNC_COL.hoodDark, XTNC_COL.clothDark);
  rig.fillCapsule(hipX - 3.5, -5 + sinkY, hipX - 2, -1, 1.2, XTNC_COL.clothDark, XTNC_COL.hoodBase, XTNC_COL.clothDark);
  rig.fillCapsule(hipX + 2, hipY, hipX + 3.5, -5 + sinkY, 1.4, XTNC_COL.hoodDark, XTNC_COL.hoodBase, XTNC_COL.clothDark);
  rig.fillCapsule(hipX + 3.5, -5 + sinkY, hipX + 3, -1, 1.2, XTNC_COL.hoodDark, XTNC_COL.hoodBase, XTNC_COL.clothDark);

  // Reed rain cloak (áo tơi đầm lầy) fluttering softly
  const sway = Math.sin(time * 4.2 + e.x * 0.04) * 1.8;
  rig.fillQuad(
    { x: chestX - 2, y: chestY },
    { x: chestX + 2, y: chestY + 1 },
    { x: hipX - 1 + sway, y: -3 + sinkY },
    { x: hipX - 7 + sway, y: -4 + sinkY },
    XTNC_COL.cloakMoss,
    XTNC_COL.hoodDark,
  );

  // Lean torso
  rig.fillCapsule(hipX, hipY, chestX, chestY, 2.7, XTNC_COL.hoodBase, XTNC_COL.hoodHi, XTNC_COL.hoodDark);

  // Deep pointed swamp hood + glowing venomous eyes
  rig.fillCircle(headX, headY, 3.0, XTNC_COL.hoodBase, XTNC_COL.hoodHi);
  rig.fillQuad(
    { x: headX - 3.5, y: headY - 2 },
    { x: headX + 2.2, y: headY - 2.6 },
    { x: headX - 5.2, y: headY - 0.5 },
    { x: headX - 6.0, y: headY + 2.2 },
    XTNC_COL.hoodDark,
    XTNC_COL.hoodHi,
  );
  rig.setLocalPx(headX + 2, headY, XTNC_COL.eyeCore);

  // Front arm holding tall curved bamboo warbow
  const bowX = chestX + 7.5;
  const bowY = chestY - 0.5;
  rig.fillCapsule(chestX + 1, chestY, bowX, bowY, 1.2, XTNC_COL.hoodBase, XTNC_COL.hoodHi, XTNC_COL.hoodDark);
  // Curved bamboo bow limbs
  rig.fillCapsule(bowX - 2, bowY - 8, bowX + 1.2, bowY - 3, 1.0, XTNC_COL.bamboo, XTNC_COL.bambooHi, XTNC_COL.hoodDark);
  rig.fillCapsule(bowX + 1.2, bowY - 3, bowX + 1.2, bowY + 3, 1.0, XTNC_COL.bamboo, XTNC_COL.bambooHi, XTNC_COL.hoodDark);
  rig.fillCapsule(bowX + 1.2, bowY + 3, bowX - 2, bowY + 8, 1.0, XTNC_COL.bamboo, XTNC_COL.bambooHi, XTNC_COL.hoodDark);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // World-space taut bowstring & glowing poison-tipped Tên Độc Hắc Thủy
  const wBowX = cx + e.facing * bowX;
  const wBowY = bottomY + bowY;
  if (variant === 'normal' && !isDying) {
    const pullX = wBowX - e.facing * (2.5 + drawFactor * 8.5);
    ctx.save();
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.72)';
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(wBowX - e.facing * 2, wBowY - 8);
    ctx.lineTo(pullX, wBowY);
    ctx.lineTo(wBowX - e.facing * 2, wBowY + 8);
    ctx.stroke();

    if (drawFactor > 0.2) {
      ctx.strokeStyle = '#365314';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pullX, wBowY);
      ctx.lineTo(wBowX + e.facing * 7, wBowY);
      ctx.stroke();
      ctx.fillStyle = '#10b981';
      ctx.fillRect(Math.round(wBowX + e.facing * 6) - 2, Math.round(wBowY) - 2, 4, 4);
      ctx.fillStyle = '#d1fae5';
      ctx.fillRect(Math.round(wBowX + e.facing * 7) - 1, Math.round(wBowY) - 1, 2, 2);
    }
    ctx.restore();
  }

  return {
    topY: bottomY + headY - 8,
    bowPos: { x: wBowX + e.facing * 4, y: wBowY },
  };
}

const GLC_COL = {
  scaleDark: hexToAbgr('#082124'),
  scaleBase: hexToAbgr('#114a4f'),
  scaleHi: hexToAbgr('#1f7d82'),
  belly: hexToAbgr('#5b9a8b'),
  finBase: hexToAbgr('#14b8a6'),
  finHi: hexToAbgr('#67e8f9'),
  eyeCore: hexToAbgr('#fef08a'),
  claw: hexToAbgr('#e2e8f0'),
};

export function renderGiaoLongConRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; mouthPos: Vec2 } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const isDying = e.state === 'dying';
  const collapseT = isDying ? Math.min(1, Math.max(0, 1 - e.stateTimer / 1.4) * 2.1) : 0;
  const sinkY = collapseT * 9;
  const slither = Math.sin(time * 7.2 + e.x * 0.05);
  const whip = e.state === 'attack' ? Math.sin(time * 24) * 7 : slither * 3.5;

  // Serpentine segmented tail curving behind body
  const t0x = -5;
  const t0y = -8 + sinkY;
  const t1x = -12;
  const t1y = -6 + sinkY + whip * 0.45;
  const t2x = -19;
  const t2y = -10 + sinkY - whip * 0.7;
  const t3x = -24;
  const t3y = -14 + sinkY + whip * 0.9;
  rig.fillCapsule(t0x, t0y, t1x, t1y, 2.6, GLC_COL.scaleBase, GLC_COL.scaleHi, GLC_COL.scaleDark);
  rig.fillCapsule(t1x, t1y, t2x, t2y, 2.0, GLC_COL.scaleBase, GLC_COL.scaleHi, GLC_COL.scaleDark);
  rig.fillCapsule(t2x, t2y, t3x, t3y, 1.3, GLC_COL.finBase, GLC_COL.finHi, GLC_COL.scaleDark);

  // Arched amphibious serpentine body & pale scaled belly
  const bodyX = 1;
  const bodyY = -10 + sinkY + slither * 1.1;
  const neckX = 8 + (e.state === 'windup' ? -2.2 : e.state === 'attack' ? 3.5 : 0);
  const neckY = -17 + sinkY - (e.state === 'windup' ? 2.5 : 0);
  rig.fillCapsule(t0x, t0y, bodyX, bodyY, 3.6, GLC_COL.scaleBase, GLC_COL.scaleHi, GLC_COL.scaleDark);
  rig.fillCapsule(bodyX, bodyY, neckX, neckY, 3.2, GLC_COL.scaleBase, GLC_COL.belly, GLC_COL.scaleDark);

  // Glowing cyan-emerald dorsal fin spines along back
  const finPts = [
    { x: t1x + 1, y: t1y - 2 },
    { x: t0x + 1, y: t0y - 3 },
    { x: bodyX, y: bodyY - 4 },
    { x: neckX - 3, y: neckY - 3 },
  ];
  for (const fp of finPts) {
    rig.fillCapsule(fp.x, fp.y, fp.x - 2.2, fp.y - 3.8, 0.9, GLC_COL.finBase, GLC_COL.finHi, GLC_COL.scaleDark);
  }

  // Clawed amphibious hind & forelimbs
  rig.fillCapsule(t0x + 2, t0y + 1, t0x + 4, -1.5, 1.6, GLC_COL.scaleDark, GLC_COL.scaleBase, GLC_COL.scaleDark);
  rig.fillCapsule(bodyX + 3, bodyY + 1, bodyX + 6 + (e.state === 'attack' ? 4 : 0), -2, 1.7, GLC_COL.scaleBase, GLC_COL.scaleHi, GLC_COL.scaleDark);
  rig.setLocalPx(bodyX + 7, -2, GLC_COL.claw);
  rig.setLocalPx(bodyX + 8, -3, GLC_COL.claw);

  // Horned dragon-kin snout & snapping jaw
  const headX = neckX + 3.5;
  const headY = neckY - 1.5;
  rig.fillCapsule(neckX, neckY, headX + 4, headY, 2.7, GLC_COL.scaleBase, GLC_COL.scaleHi, GLC_COL.scaleDark);
  rig.fillCapsule(headX - 1, headY - 2, headX - 5, headY - 6, 0.95, GLC_COL.finBase, GLC_COL.finHi, GLC_COL.scaleDark);
  rig.setLocalPx(headX + 1, headY - 1, GLC_COL.eyeCore);
  rig.setLocalPx(headX + 2, headY - 1, GLC_COL.eyeCore);
  if (e.state === 'windup' || e.state === 'attack') {
    // Open water-jet maw glowing bright cyan
    rig.fillCapsule(headX + 1, headY + 2, headX + 5, headY + 3.5, 1.1, GLC_COL.scaleDark, GLC_COL.scaleBase, GLC_COL.scaleDark);
    rig.setLocalPx(headX + 4, headY + 1, GLC_COL.finHi);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  if (e.state === 'attack' && variant === 'normal') {
    ctx.save();
    ctx.translate(cx, bottomY - 12);
    ctx.scale(e.facing, 1);
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.78)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(10, 0, 22, 6, 0, -Math.PI * 0.6, Math.PI * 0.45);
    ctx.stroke();
    ctx.restore();
  }

  return {
    topY: bottomY + headY - 9,
    mouthPos: { x: cx + e.facing * (headX + 6), y: bottomY + headY + 1 },
  };
}

const TT_COL = {
  armorDark: hexToAbgr('#0c1724'),
  armorBase: hexToAbgr('#19334d'),
  armorHi: hexToAbgr('#2b587a'),
  goldDark: hexToAbgr('#6e5322'),
  goldBase: hexToAbgr('#b88b37'),
  goldHi: hexToAbgr('#f2d06b'),
  capeDark: hexToAbgr('#081f26'),
  capeBase: hexToAbgr('#0f3d47'),
  capeTrim: hexToAbgr('#22d3ee'),
  skin: hexToAbgr('#c5d4d6'),
  skinShade: hexToAbgr('#7f989e'),
  coralCrown: hexToAbgr('#2dd4bf'),
  coralTip: hexToAbgr('#a5f3fc'),
  eyeCore: hexToAbgr('#67e8f9'),
  eyeWhite: hexToAbgr('#ffffff'),
  tridentShaft: hexToAbgr('#403425'),
  tridentGold: hexToAbgr('#d4a744'),
  tridentGlow: hexToAbgr('#22d3ee'),
  tridentCore: hexToAbgr('#ecfeff'),
};

export function renderThuyTinhRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; tridentTip: Vec2 } {
  const rig = getEnemyRigCanvas();
  rig.clear();

  const isDying = e.state === 'dying';
  const collapseT = isDying ? Math.min(1, Math.max(0, 1 - e.stateTimer / 1.4) * 2.1) : 0;
  const isP2 = Boolean(e.phase2Triggered);
  const introPose = e.introPose ?? 'none';
  const isLaughing = introPose === 'throne_laugh';
  const isPointing = introPose === 'point_trident';
  const isLeaping = introPose === 'leap_down';
  const isAerial = Boolean(e.aerialPhase);

  const speed = Math.abs(e.vx);
  const walkCycle = speed > 6 && !isAerial && introPose === 'none' ? Math.sin(time * 7.2 + e.animTime) : 0;
  const laughShake = isLaughing ? Math.sin(time * 26) * 1.4 : 0;
  const breathe = Math.sin(time * 2.6) * 0.9;
  const floatHover = isAerial ? Math.sin(time * 6.5) * 3.0 : 0;
  const sinkY = collapseT * 18;

  const hipX = 0;
  const hipY = -19 + sinkY + floatHover + Math.abs(walkCycle) * 0.8;
  const torsoLean = isLaughing
    ? -3.0
    : isPointing
      ? 2.2
      : e.state === 'windup'
        ? -2.5
        : e.state === 'attack'
          ? 4.2
          : 0.4;
  const chestX = hipX + torsoLean;
  const chestY = hipY - 14 + breathe * 0.5 + laughShake * 0.6;
  const headX = chestX + (isLaughing ? -1.8 : 0.8);
  const headY = chestY - 8.5 + (isLaughing ? -1.4 + Math.abs(laughShake) * 0.7 : 0);

  // Flowing regal sea-mist & deep-teal cape billowing behind the Water God
  const capeWave = Math.sin(time * (isP2 ? 6.4 : 3.6)) * (isP2 ? 5.2 : 3.2);
  rig.fillQuad(
    { x: chestX - 3, y: chestY - 1 },
    { x: chestX + 1, y: chestY + 2 },
    { x: hipX - 6 + capeWave * 0.7, y: -3 + sinkY + floatHover },
    { x: hipX - 14 + capeWave, y: -5 + sinkY + floatHover },
    TT_COL.capeBase,
    TT_COL.capeDark,
  );
  rig.fillCapsule(
    hipX - 13 + capeWave,
    -5 + sinkY + floatHover,
    hipX - 6 + capeWave * 0.7,
    -3 + sinkY + floatHover,
    0.85,
    TT_COL.capeTrim,
    TT_COL.coralTip,
    TT_COL.capeDark,
  );

  // Tall regal armored legs (smooth heroic stride or floating aerial tuck)
  const stride = isLeaping ? 5 : walkCycle * 6;
  const legLift = isAerial || isLeaping ? -3.5 : 0;
  rig.fillCapsule(hipX - 2, hipY, hipX - 3 - stride * 0.6, -9 + sinkY + floatHover + legLift, 2.0, TT_COL.armorDark, TT_COL.armorBase, TT_COL.armorDark);
  rig.fillCapsule(hipX - 3 - stride * 0.6, -9 + sinkY + floatHover + legLift, hipX - 2.5 - stride, -1.5 + floatHover + legLift, 1.8, TT_COL.goldDark, TT_COL.armorBase, TT_COL.armorDark);
  rig.fillCapsule(hipX + 2, hipY, hipX + 3 + stride * 0.6, -9 + sinkY + floatHover, 2.1, TT_COL.armorBase, TT_COL.armorHi, TT_COL.armorDark);
  rig.fillCapsule(hipX + 3 + stride * 0.6, -9 + sinkY + floatHover, hipX + 3.2 + stride, -1.5 + floatHover, 1.9, TT_COL.armorBase, TT_COL.goldBase, TT_COL.armorDark);

  // Imperial sea-gold & deep indigo lamellar war-skirt (tassets)
  rig.fillQuad(
    { x: hipX - 5.5, y: hipY - 1 },
    { x: hipX + 5.5, y: hipY - 1 },
    { x: hipX + 6.5, y: hipY + 9 },
    { x: hipX - 6.5, y: hipY + 9 },
    TT_COL.armorBase,
    TT_COL.armorDark,
  );
  rig.fillCapsule(hipX - 5.5, hipY, hipX + 5.5, hipY, 1.25, TT_COL.goldBase, TT_COL.goldHi, TT_COL.goldDark);

  // Regal imperial torso with dragon-scale cuirass & coral-gold pauldrons
  rig.fillCapsule(hipX, hipY, chestX, chestY, 4.7, TT_COL.armorBase, TT_COL.armorHi, TT_COL.armorDark);
  // Sea-gold chest plate emblem & cyan spirit core
  rig.fillCapsule(chestX - 2, chestY + 2, chestX + 3, chestY + 2, 1.4, TT_COL.goldBase, TT_COL.goldHi, TT_COL.goldDark);
  rig.setLocalPx(chestX + 1, chestY + 2, TT_COL.tridentGlow);
  rig.setLocalPx(chestX + 2, chestY + 2, TT_COL.tridentCore);

  // Back arm (raised slightly during mocking laugh or spellcasting)
  const backShX = chestX - 3;
  const backShY = chestY - 1;
  const backHandX = isLaughing ? backShX - 4 : e.bossMove === 'thuy_tinh_meteor_rain' || e.bossMove === 'thuy_tinh_storm_lightning' ? backShX + 2 : backShX - 5;
  const backHandY = isLaughing ? backShY + 6 : e.bossMove === 'thuy_tinh_meteor_rain' || e.bossMove === 'thuy_tinh_storm_lightning' ? backShY - 12 : backShY + 7;
  rig.fillCapsule(backShX, backShY, backHandX, backHandY, 1.6, TT_COL.armorDark, TT_COL.armorBase, TT_COL.armorDark);

  // Regal pale-skinned face (tilted back when laughing!) + Coral-Jade Horned Dragon Crown
  rig.fillCircle(headX, headY, 3.6, TT_COL.skin, TT_COL.skinShade);
  // Piercing glowing pale-cyan eyes
  rig.setLocalPx(headX + 2, headY - (isLaughing ? 1 : 0), TT_COL.eyeCore);
  rig.setLocalPx(headX + 3, headY - (isLaughing ? 1 : 0), TT_COL.eyeWhite);
  // Imperial Dragon-Coral Crown + curving jade sea-dragon horns
  rig.fillCapsule(headX - 4.2, headY - 2.6, headX + 4.2, headY - 2.6, 1.3, TT_COL.goldBase, TT_COL.goldHi, TT_COL.goldDark);
  rig.fillCapsule(headX - 2.5, headY - 3.5, headX - 6.8, headY - 10.5, 1.15, TT_COL.coralCrown, TT_COL.coralTip, TT_COL.armorDark);
  rig.fillCapsule(headX + 2.0, headY - 3.5, headX + 6.5, headY - 10.5, 1.15, TT_COL.coralCrown, TT_COL.coralTip, TT_COL.armorDark);
  rig.fillCapsule(headX, headY - 3.8, headX, headY - 9.2, 1.1, TT_COL.goldHi, TT_COL.coralTip, TT_COL.goldDark);

  // Front arm + Ornate Shoulder Pauldron + THẦN KÍCH TRẤN THỦY (3-Pronged Imperial Dragon Trident!)
  const shX = chestX + 3.2;
  const shY = chestY - 1.2;
  let tridentAngle = -0.55; // default composed stance
  if (introPose === 'throne_idle' || introPose === 'throne_laugh') {
    // Leaning casually upright on Thần Kích Trấn Thủy
    tridentAngle = 1.48;
  } else if (introPose === 'leap_down') {
    tridentAngle = -0.95;
  } else if (introPose === 'point_trident') {
    // Pointed straight at the player's throat!
    tridentAngle = 0.0;
  } else if (isDying) {
    tridentAngle = 1.35;
  } else if (e.state === 'staggered') {
    tridentAngle = 0.72;
  } else if (e.state === 'windup') {
    if (e.bossMove === 'thuy_tinh_beam' || e.bossMove === 'thuy_tinh_crescents') {
      tridentAngle = -0.18;
    } else if (e.bossMove === 'thuy_tinh_meteor_rain' || e.bossMove === 'thuy_tinh_tsunami' || e.bossMove === 'thuy_tinh_storm_lightning') {
      tridentAngle = -1.57; // held high summoning sky orbs / tsunami / lightning!
    } else if (e.bossMove === 'thuy_tinh_aerial_assault') {
      tridentAngle = 0.78; // aimed diagonally downward from mid-air!
    } else {
      tridentAngle = -1.95;
    }
  } else if (e.state === 'attack') {
    if (e.bossMove === 'thuy_tinh_beam' || e.bossMove === 'thuy_tinh_crescents') {
      tridentAngle = 0.0;
    } else if (e.bossMove === 'thuy_tinh_combo') {
      const swing = e.comboSwingIndex ?? 0;
      tridentAngle = swing === 1 ? -0.95 : swing === 2 ? 0.05 : 0.75;
    } else if (e.bossMove === 'thuy_tinh_aerial_assault') {
      tridentAngle = 1.05;
    } else {
      tridentAngle = -1.25;
    }
  }

  const armDirAngle = introPose === 'throne_idle' || introPose === 'throne_laugh' ? 0.42 : tridentAngle * 0.75;
  const handX = shX + Math.cos(armDirAngle) * 9.5;
  const handY = shY + Math.sin(armDirAngle) * 9.5;
  rig.fillCircle(shX, shY, 3.0, TT_COL.goldBase, TT_COL.goldHi);
  rig.fillCapsule(shX, shY, handX, handY, 1.85, TT_COL.armorBase, TT_COL.armorHi, TT_COL.armorDark);

  // Draw Thần Kích Trấn Thủy trident shaft & 3-pronged glowing jade-cyan dragon head
  const dirX = Math.cos(tridentAngle);
  const dirY = Math.sin(tridentAngle);
  const perpX = -dirY;
  const perpY = dirX;
  const buttX = handX - dirX * 14;
  const buttY = handY - dirY * 14;
  const headBaseX = handX + dirX * 20;
  const headBaseY = handY + dirY * 20;
  const tipX = handX + dirX * 33;
  const tipY = handY + dirY * 33;

  // Long dark-bronze imperial shaft
  rig.fillCapsule(buttX, buttY, headBaseX, headBaseY, 1.1, TT_COL.tridentShaft, TT_COL.tridentGold, TT_COL.armorDark);
  // Ornate golden dragon cross-collar at trident head base
  rig.fillCapsule(
    headBaseX - perpX * 5.2,
    headBaseY - perpY * 5.2,
    headBaseX + perpX * 5.2,
    headBaseY + perpY * 5.2,
    1.25,
    TT_COL.tridentGold,
    TT_COL.goldHi,
    TT_COL.goldDark,
  );
  // Center main spear prong
  rig.fillCapsule(headBaseX, headBaseY, tipX, tipY, 1.15, TT_COL.tridentGlow, TT_COL.tridentCore, TT_COL.armorDark);
  // Flanking curved outer prongs (Left & Right)
  rig.fillCapsule(
    headBaseX - perpX * 4.8,
    headBaseY - perpY * 4.8,
    headBaseX + dirX * 9.5 - perpX * 4.0,
    headBaseY + dirY * 9.5 - perpY * 4.0,
    0.95,
    TT_COL.tridentGlow,
    TT_COL.tridentCore,
    TT_COL.armorDark,
  );
  rig.fillCapsule(
    headBaseX + perpX * 4.8,
    headBaseY + perpY * 4.8,
    headBaseX + dirX * 9.5 + perpX * 4.0,
    headBaseY + dirY * 9.5 + perpY * 4.0,
    0.95,
    TT_COL.tridentGlow,
    TT_COL.tridentCore,
    TT_COL.armorDark,
  );

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // World-space aura VFX: Mocking laugh dark-cyan aura ripples, Phase 2 levitating water vortex, & Trident combo arcs
  if (variant === 'normal' && !isDying) {
    ctx.save();
    if (isLaughing) {
      // Dark-cyan mocking aura ripples radiating outward from Thủy Tinh on his coral throne
      for (let r = 0; r < 3; r++) {
        const phase = (time * 1.6 + r * 0.33) % 1;
        const rad = 14 + phase * 38;
        ctx.strokeStyle = `rgba(34, 211, 238, ${((1 - phase) * 0.62).toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, bottomY - 26, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    if (isP2 || isAerial) {
      // Swirling Phase 2 "Cuồng Nộ Thủy Thần" dark-cyan water vortex under/around Thủy Tinh!
      const vortexGrad = ctx.createRadialGradient(cx, bottomY - 12, 4, cx, bottomY - 12, isAerial ? 36 : 26);
      vortexGrad.addColorStop(0, 'rgba(34, 211, 238, 0.42)');
      vortexGrad.addColorStop(0.55, 'rgba(13, 148, 136, 0.22)');
      vortexGrad.addColorStop(1, 'rgba(6, 36, 40, 0)');
      ctx.fillStyle = vortexGrad;
      ctx.beginPath();
      ctx.arc(cx, bottomY - 12, isAerial ? 36 : 26, 0, Math.PI * 2);
      ctx.fill();

      for (let v = 0; v < 3; v++) {
        const yOff = bottomY - 2 - v * 9;
        const rx = (isAerial ? 26 : 18) - v * 3 + Math.sin(time * 9 + v) * 2;
        ctx.strokeStyle = v === 0 ? 'rgba(165, 243, 252, 0.72)' : 'rgba(34, 211, 238, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, yOff, rx, 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    if (e.state === 'attack' && e.bossMove === 'thuy_tinh_combo') {
      ctx.translate(cx, bottomY - 24);
      ctx.scale(e.facing, 1);
      const swing = e.comboSwingIndex ?? 0;
      ctx.strokeStyle = isP2 ? 'rgba(56, 189, 248, 0.84)' : 'rgba(34, 211, 238, 0.78)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      if (swing === 2) {
        // Lunging horizontal thrust wave
        ctx.moveTo(8, 0);
        ctx.lineTo(48, 0);
      } else if (swing === 1) {
        // Upward water-spout uppercut arc
        ctx.arc(8, 4, 34, 0.55, -1.45, true);
      } else {
        // Horizontal trident sweep
        ctx.ellipse(10, 0, 38, 10, 0, -Math.PI * 0.7, Math.PI * 0.45);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(236, 254, 255, 0.96)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  return {
    topY: bottomY + headY - 14,
    tridentTip: {
      x: cx + e.facing * tipX,
      y: bottomY + tipY,
    },
  };
}

// =========================================================================
// SECRET SUB-ZONE "THẠCH CẦM CỔ ĐỘNG": THẠCH LINH HỘ VỆ & THẠCH CẦM SƯ MẠC THANH ÂM
// =========================================================================

const TL_COL = {
  stoneDark: hexToAbgr('#1f2a30'),
  stoneBase: hexToAbgr('#405259'),
  stoneHi: hexToAbgr('#728a94'),
  backStone: darkenHex('#405259', 0.72),
  mossDark: hexToAbgr('#14382c'),
  mossHi: hexToAbgr('#34d399'),
  jadeCore: hexToAbgr('#5eead4'),
  jadeWhite: hexToAbgr('#ecfeff'),
  goldTrim: hexToAbgr('#d4a84f'),
  halberdShaft: hexToAbgr('#2b3840'),
};

export function renderThachLinhRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; tipPos: Vec2 } {
  const rig = getEnemyRigCanvas();
  rig.clear();

  const walk = Math.abs(e.vx) > 6 ? Math.sin(time * 7.2 + e.x * 0.04) : 0;
  const hover = Math.sin(time * 3.1 + e.x * 0.02) * 0.8;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isStagger = e.state === 'staggered';

  const hipX = isStagger ? -2 : isAttack ? 2.5 : 0;
  const hipY = -15 + hover;
  const chestX = hipX + (isWindup ? -2.2 : isAttack ? 3.5 : isStagger ? -3 : 0.6);
  const chestY = hipY - 11;
  const headX = chestX + 0.5;
  const headY = chestY - 6.5;

  // Back heavy stone leg
  rig.fillCapsule(hipX - 2, hipY, hipX - 2.5 - walk * 3.5, -7, 2.0, TL_COL.backStone, TL_COL.stoneBase, TL_COL.stoneDark);
  rig.fillCapsule(hipX - 2.5 - walk * 3.5, -7, hipX - 2 - walk * 5, -1, 1.8, TL_COL.stoneDark, TL_COL.backStone, TL_COL.stoneDark);

  // Back stone arm
  rig.fillCapsule(chestX - 3, chestY, chestX - 5, chestY + 8, 1.8, TL_COL.backStone, TL_COL.stoneBase, TL_COL.stoneDark);

  // Carved limestone & moss-draped armored torso with glowing jade rune core
  rig.fillCapsule(hipX, hipY, chestX, chestY, 4.4, TL_COL.stoneBase, TL_COL.stoneHi, TL_COL.stoneDark);
  // Moss drape on shoulder & waist
  rig.fillCapsule(chestX - 4, chestY - 2, chestX - 1, chestY + 2, 1.6, TL_COL.mossDark, TL_COL.mossHi, TL_COL.stoneDark);
  rig.fillCapsule(hipX - 3.5, hipY, hipX + 3.5, hipY, 1.3, TL_COL.goldTrim, TL_COL.stoneHi, TL_COL.stoneDark);
  // Glowing turquoise-jade crystal chest core
  rig.fillCircle(chestX + 1.2, chestY + 3, 1.8, TL_COL.jadeCore, TL_COL.jadeWhite);

  // Front stone leg
  rig.fillCapsule(hipX + 2, hipY, hipX + 2.5 + walk * 3.5, -7, 2.1, TL_COL.stoneBase, TL_COL.stoneHi, TL_COL.stoneDark);
  rig.fillCapsule(hipX + 2.5 + walk * 3.5, -7, hipX + 2.8 + walk * 5, -1, 1.9, TL_COL.stoneBase, TL_COL.stoneHi, TL_COL.stoneDark);

  // Carved stone guardian helm with jade crystal crest
  rig.fillCircle(headX, headY, 3.4, TL_COL.stoneBase, TL_COL.stoneHi);
  rig.fillCapsule(headX - 1, headY - 3, headX + 1, headY - 7.5, 1.3, TL_COL.jadeCore, TL_COL.jadeWhite, TL_COL.mossDark);
  rig.setLocalPx(headX + 2, headY, TL_COL.jadeCore);
  rig.setLocalPx(headX + 3, headY, TL_COL.jadeWhite);

  // Front arm + Jade-Inlaid Stone Halberd (Thạch Kích)
  const halberdAngle = isStagger
    ? 0.9
    : isWindup
      ? -2.05
      : isAttack
        ? 0.35
        : -0.65 + Math.sin(time * 2.4) * 0.08;
  const shX = chestX + 2.6;
  const shY = chestY - 0.5;
  const handX = shX + Math.cos(halberdAngle * 0.65) * 7.5;
  const handY = shY + Math.sin(halberdAngle * 0.65) * 7.5;
  rig.fillCircle(shX, shY, 2.6, TL_COL.stoneHi, TL_COL.mossHi);
  rig.fillCapsule(shX, shY, handX, handY, 1.8, TL_COL.stoneBase, TL_COL.stoneHi, TL_COL.stoneDark);

  const dx = Math.cos(halberdAngle);
  const dy = Math.sin(halberdAngle);
  const px = -dy;
  const py = dx;
  const buttX = handX - dx * 9;
  const buttY = handY - dy * 9;
  const tipX = handX + dx * 24;
  const tipY = handY + dy * 24;
  rig.fillCapsule(buttX, buttY, tipX, tipY, 1.0, TL_COL.halberdShaft, TL_COL.stoneHi, TL_COL.stoneDark);
  // Broad jade-edged stone halberd axe-blade
  rig.fillQuad(
    { x: handX + dx * 14, y: handY + dy * 14 },
    { x: handX + dx * 21, y: handY + dy * 21 },
    { x: handX + dx * 19 + px * 5.8, y: handY + dy * 19 + py * 5.8 },
    { x: handX + dx * 13 + px * 4.5, y: handY + dy * 13 + py * 4.5 },
    TL_COL.jadeCore,
    TL_COL.stoneDark,
  );
  rig.fillCircle(tipX, tipY, 1.3, TL_COL.jadeCore, TL_COL.jadeWhite);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  if (isAttack && variant === 'normal') {
    ctx.save();
    ctx.translate(cx, bottomY - 20);
    ctx.scale(e.facing, 1);
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.78)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(4, 0, 26, -1.1, 0.85);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(236, 254, 255, 0.92)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  return {
    topY: bottomY + headY - 10,
    tipPos: {
      x: cx + e.facing * tipX,
      y: bottomY + tipY,
    },
  };
}

const MTA_COL = {
  robeDark: hexToAbgr('#0b2429'),
  robeBase: hexToAbgr('#124952'),
  robeHi: hexToAbgr('#22848f'),
  robeMist: hexToAbgr('#5eead4'),
  backRobe: darkenHex('#124952', 0.72),
  goldDark: hexToAbgr('#6b4f1b'),
  goldBase: hexToAbgr('#c79a40'),
  goldHi: hexToAbgr('#fce797'),
  skin: hexToAbgr('#d5e3e0'),
  skinShade: hexToAbgr('#8ea3a0'),
  blindfold: hexToAbgr('#f0fdfa'),
  blindfoldShade: hexToAbgr('#99f6e4'),
  hair: hexToAbgr('#131b24'),
  malletShaft: hexToAbgr('#5e3d22'),
  malletJade: hexToAbgr('#2dd4bf'),
  malletGlow: hexToAbgr('#ecfeff'),
  rackWood: hexToAbgr('#3b2316'),
  rackGold: hexToAbgr('#d4a64a'),
  slabDark: hexToAbgr('#1e2b33'),
  slabBase: hexToAbgr('#3c525e'),
  slabHi: hexToAbgr('#6d8c9c'),
  slabLit: hexToAbgr('#5eead4'),
};

function drawDanDaInstrument(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  baseY: number,
  time: number,
  activeNoteBar: number,
  isPhase2: boolean,
  peaceful = false,
) {
  ctx.save();
  // Soft cyan-jade acoustic resonance glow beneath the lithophone rack
  const glowR = isPhase2 ? 42 : 30;
  const g = ctx.createRadialGradient(centerX, baseY - 6, 3, centerX, baseY - 6, glowR);
  g.addColorStop(0, peaceful ? 'rgba(94, 234, 212, 0.24)' : isPhase2 ? 'rgba(56, 189, 248, 0.42)' : 'rgba(45, 212, 191, 0.28)');
  g.addColorStop(1, 'rgba(6, 30, 36, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(centerX, baseY - 6, glowR, 0, Math.PI * 2);
  ctx.fill();

  // Carved dragon-lacquer wooden trestle frame (Giá Đàn Đá Chạm Rồng)
  const frameW = 54;
  const leftX = Math.round(centerX - frameW / 2);
  const rightX = Math.round(centerX + frameW / 2);
  ctx.fillStyle = '#2d1910';
  ctx.fillRect(leftX + 3, baseY - 12, 4, 12);
  ctx.fillRect(rightX - 7, baseY - 12, 4, 12);
  // Curved crossbeam with antique gold filigree
  ctx.fillStyle = '#4a291a';
  ctx.fillRect(leftX, baseY - 13, frameW, 4);
  ctx.fillStyle = '#d4a64a';
  ctx.fillRect(leftX + 2, baseY - 12, frameW - 4, 1);
  // Upturned carved dragon finials at both ends
  ctx.fillStyle = '#b88635';
  ctx.fillRect(leftX - 3, baseY - 16, 4, 4);
  ctx.fillRect(leftX - 4, baseY - 18, 2, 3);
  ctx.fillRect(rightX - 1, baseY - 16, 4, 4);
  ctx.fillRect(rightX + 2, baseY - 18, 2, 3);

  // 10 Graduated Ancient Dark-Slate Stone Lithophone Bars (10 Thanh Đàn Đá Cổ)
  for (let i = 0; i < 10; i++) {
    const bx = leftX + 4 + i * 4.8;
    const barH = 12 - i * 0.58; // long bass slabs on left, short treble slabs on right
    const isStruck = activeNoteBar === i || (peaceful && Math.floor(time * 1.4) % 10 === i);
    const vib = isStruck ? Math.sin(time * 48) * 0.9 : 0;
    const topY = Math.round(baseY - 13 - barH + vib);

    ctx.fillStyle = isStruck ? '#2dd4bf' : '#1e2c36';
    ctx.fillRect(Math.round(bx), topY, 3.6, Math.round(barH));
    ctx.fillStyle = isStruck ? '#ecfeff' : '#587485';
    ctx.fillRect(Math.round(bx) + 1, topY + 1, 1.5, Math.max(2, Math.round(barH - 3)));

    if (isStruck) {
      // Shimmering musical chime ring radiating off the struck stone bar!
      ctx.strokeStyle = isPhase2 ? 'rgba(125, 211, 252, 0.85)' : 'rgba(94, 234, 212, 0.82)';
      ctx.lineWidth = 1.2;
      const rad = 4 + ((time * 18) % 9);
      ctx.beginPath();
      ctx.arc(bx + 1.8, topY + 2, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function renderMacThanhAmRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number; malletTip: Vec2 } {
  const rig = getBossRigCanvas();
  rig.clear();

  const isP2 = Boolean(e.phase2Triggered);
  const isDying = e.state === 'dead';
  const isStagger = e.state === 'staggered';
  const isCounterStance = (e.counterStanceTimer ?? 0) > 0;
  const activeNoteBar = e.activeNoteBar ?? -1;

  const hover = isDying ? 8 : Math.sin(time * (isP2 ? 4.4 : 2.9)) * 3.2 - 5;
  const hipX = isStagger ? -2.5 : 0;
  const hipY = -17 + hover;
  const chestX = hipX + (e.state === 'windup' ? -2.4 : e.state === 'attack' ? 2.6 : 0);
  const chestY = hipY - 13;
  const headX = chestX + 0.5;
  const headY = chestY - 7.5;

  // Flowing tattered jade-and-gold silk hem & long trailing court-musician sleeves
  const sway = Math.sin(time * (isP2 ? 6.0 : 3.4)) * 3.0;
  rig.fillQuad(
    { x: hipX - 6, y: hipY - 1 },
    { x: hipX + 6, y: hipY - 1 },
    { x: hipX + 9 + sway * 0.5, y: -3 + hover },
    { x: hipX - 11 + sway, y: -2 + hover },
    MTA_COL.robeBase,
    MTA_COL.robeDark,
  );
  // Gold embroidered silk border along bottom hem
  rig.fillCapsule(hipX - 10 + sway, -3 + hover, hipX + 8 + sway * 0.5, -3 + hover, 0.9, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  // Floating ethereal mist ribbon behind shoulders (Dải lụa cổ nhạc)
  rig.fillCapsule(chestX - 4, chestY - 2, chestX - 13 + sway, chestY - 8 + Math.cos(time * 4) * 3, 1.3, MTA_COL.robeHi, MTA_COL.robeMist, MTA_COL.robeDark);
  rig.fillCapsule(chestX - 13 + sway, chestY - 8 + Math.cos(time * 4) * 3, chestX - 17 + sway * 1.2, chestY + 2, 1.0, MTA_COL.robeBase, MTA_COL.robeMist, MTA_COL.robeDark);

  // Torso — Áo Giao Lĩnh Ngọc Bích (ancient Đại Việt cross-collar silk robe)
  rig.fillCapsule(hipX, hipY, chestX, chestY, 4.4, MTA_COL.robeBase, MTA_COL.robeHi, MTA_COL.robeDark);
  // Cross-collar gold trim & jade waist sash
  rig.fillCapsule(chestX - 2.5, chestY - 1, chestX + 2.8, chestY + 4.5, 0.95, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  rig.fillCapsule(hipX - 4.5, hipY - 0.5, hipX + 4.5, hipY - 0.5, 1.25, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  rig.fillCircle(hipX + 1, hipY, 1.5, MTA_COL.malletJade, MTA_COL.malletGlow);

  // Back conducting arm + Left Jade Mallet (Dùi Ngọc Trái)
  const strikeBeat = e.state === 'attack' ? Math.sin(time * 22) : Math.sin(time * 4.5) * 0.35;
  const backAngle = isCounterStance
    ? -0.2
    : e.state === 'windup'
      ? -1.65
      : -0.65 + strikeBeat * 0.65;
  const backShX = chestX - 3.2;
  const backShY = chestY - 1;
  const backHandX = backShX + Math.cos(backAngle) * 8.5;
  const backHandY = backShY + Math.sin(backAngle) * 8.5;
  rig.fillCapsule(backShX, backShY, backHandX, backHandY, 1.9, MTA_COL.backRobe, MTA_COL.robeHi, MTA_COL.robeDark);
  // Left Dùi Ngọc
  const m1TipX = backHandX + Math.cos(backAngle + 0.35) * 10;
  const m1TipY = backHandY + Math.sin(backAngle + 0.35) * 10;
  rig.fillCapsule(backHandX, backHandY, m1TipX, m1TipY, 0.75, MTA_COL.malletShaft, MTA_COL.goldBase, MTA_COL.robeDark);
  rig.fillCircle(m1TipX, m1TipY, 1.9, MTA_COL.malletJade, MTA_COL.malletGlow);

  // Head — Serene Blindfolded Court Musician (Bịt Mắt Lụa Trắng + Trâm Cài Ngọc Cổ)
  rig.fillCircle(headX, headY, 3.4, MTA_COL.skin, MTA_COL.skinShade);
  // Dark traditional topknot hair + antique gold-jade crown pin (Trâm Ngọc)
  rig.fillCircle(headX - 0.6, headY - 3.2, 2.3, MTA_COL.hair, MTA_COL.robeDark);
  rig.fillCapsule(headX - 4.2, headY - 4.2, headX + 3.4, headY - 4.2, 0.75, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  rig.fillCircle(headX, headY - 5.2, 1.4, MTA_COL.malletJade, MTA_COL.malletGlow);
  // White silk blindfold wrapped across eyes with fluttering tails behind head!
  rig.fillCapsule(headX - 3.2, headY - 0.4, headX + 3.4, headY - 0.4, 1.15, MTA_COL.blindfold, MTA_COL.malletGlow, MTA_COL.blindfoldShade);
  rig.fillCapsule(headX - 3.2, headY - 0.4, headX - 9.5 + sway * 0.6, headY + 1.5, 0.85, MTA_COL.blindfold, MTA_COL.malletGlow, MTA_COL.blindfoldShade);

  // Front conducting arm + Right Jade Mallet (Dùi Ngọc Phải)
  const frontAngle = isCounterStance
    ? 0.25
    : e.bossMove === 'mac_thien_dia' && e.state === 'windup'
      ? -1.57
      : e.state === 'windup'
        ? -1.9
        : e.state === 'attack'
          ? 0.25 - strikeBeat * 0.75
          : -0.45 - strikeBeat * 0.35;
  const shX = chestX + 3.0;
  const shY = chestY - 1.0;
  const handX = shX + Math.cos(frontAngle) * 9.0;
  const handY = shY + Math.sin(frontAngle) * 9.0;
  rig.fillCapsule(shX, shY, handX, handY, 2.1, MTA_COL.robeBase, MTA_COL.robeHi, MTA_COL.robeDark);
  // Long draping silk sleeve underarm
  rig.fillQuad(
    { x: shX, y: shY + 1 },
    { x: handX, y: handY + 1 },
    { x: handX - 2, y: handY + 7 },
    { x: shX - 2, y: shY + 5 },
    MTA_COL.robeBase,
    MTA_COL.robeDark,
  );
  const m2TipX = handX + Math.cos(frontAngle + 0.15) * 11;
  const m2TipY = handY + Math.sin(frontAngle + 0.15) * 11;
  rig.fillCapsule(handX, handY, m2TipX, m2TipY, 0.8, MTA_COL.malletShaft, MTA_COL.goldBase, MTA_COL.robeDark);
  rig.fillCircle(m2TipX, m2TipY, 2.1, MTA_COL.malletJade, MTA_COL.malletGlow);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  // Phase 2: 6 Giant Levitating Lithophone Slabs floating in a grand semicircle behind Mạc Thanh Âm!
  if (isP2 && !isDying && variant === 'normal') {
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI + ((i + 0.5) / 6) * Math.PI;
      const orbitR = 52 + Math.sin(time * 2.5 + i * 1.1) * 4;
      const sx = cx + Math.cos(ang) * orbitR;
      const sy = bottomY - 26 + Math.sin(ang) * (orbitR * 0.65) + Math.sin(time * 3.8 + i) * 3;
      const isLit = Math.floor(time * 5) % 6 === i || e.bossMove === 'mac_thien_dia';
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(ang + Math.PI * 0.5);
      ctx.fillStyle = isLit ? 'rgba(56, 189, 248, 0.88)' : 'rgba(30, 58, 72, 0.85)';
      ctx.fillRect(-3.5, -11, 7, 22);
      ctx.strokeStyle = isLit ? '#e0f2fe' : '#5eead4';
      ctx.lineWidth = 1;
      ctx.strokeRect(-3.5, -11, 7, 22);
      ctx.restore();
    }
    // Ethereal mist-echo silhouette trailing gently in Phase 2
    ctx.globalAlpha = 0.24;
    rig.finalizeAndDraw(ctx, Math.round(cx - e.facing * 12), bottomY - 2, e.facing, 'normal');
    ctx.restore();
  }

  // Draw the boss spirit body
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);

  // Draw the ornate carved-dragon 10-bar Đàn Đá Cổ floating right in front of / beneath his hands!
  if (!isDying && variant === 'normal') {
    const danDaY = bottomY + Math.round(hover * 0.45) - 2;
    drawDanDaInstrument(ctx, cx + e.facing * 4, danDaY, time, activeNoteBar, isP2, false);

    // Move 4: 4 Orbiting Carved Stone Slabs shield (`mac_cam_vay`)
    if ((e.orbitSlabsTimer ?? 0) > 0) {
      ctx.save();
      for (let s = 0; s < 4; s++) {
        const a = time * 4.4 + (s * Math.PI) / 2;
        const ox = cx + Math.cos(a) * 34;
        const oy = bottomY - 26 + Math.sin(a) * 20;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillStyle = '#334e5c';
        ctx.fillRect(-3, -9, 6, 18);
        ctx.fillStyle = '#5eead4';
        ctx.fillRect(-1.5, -7, 3, 14);
        ctx.restore();
      }
      ctx.restore();
    }

    // Move 7: Meditative Listening Stance ("Thế Thính Âm" — `mac_phan_chan`)
    if (isCounterStance) {
      ctx.save();
      const pulse = 0.55 + Math.sin(time * 12) * 0.3;
      ctx.strokeStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, bottomY - 28, 30 + Math.sin(time * 8) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(94, 234, 212, ${(pulse * 0.85).toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, bottomY - 28, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Move 5: Piercing Horizontal Sonic-Beam Telegraph Line (`mac_doan_hon`)
    if ((e.beamTelegraphTimer ?? 0) > 0) {
      const targetY = e.beamTargetY ?? bottomY - 24;
      const startX = cx + e.facing * 18;
      const endX = startX + e.facing * 420;
      const flash = 0.45 + Math.abs(Math.sin(time * 28)) * 0.5;
      ctx.save();
      ctx.strokeStyle = `rgba(125, 211, 252, ${flash.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      ctx.moveTo(startX, targetY);
      ctx.lineTo(endX, targetY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(224, 242, 254, 0.9)';
      ctx.beginPath();
      ctx.arc(startX, targetY, 4 + Math.sin(time * 30) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  return {
    topY: bottomY + headY - 14,
    malletTip: {
      x: cx + e.facing * m2TipX,
      y: bottomY + m2TipY,
    },
  };
}

/** Peaceful friendly Nhạc Sư Mạc Thanh Âm seated/standing beside his restored 10-bar Đàn Đá Cổ inside Đền Tản Viên */
export function renderMacThanhAmNpcRig(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  floorY: number,
  time: number,
) {
  const rig = getBossRigCanvas();
  rig.clear();

  const sway = Math.sin(time * 1.8) * 1.4;
  const gentleStrike = Math.sin(time * 2.8) * 0.45;
  const hipX = -4;
  const hipY = -14;
  const chestX = hipX + 1;
  const chestY = hipY - 12;
  const headX = chestX + 0.5;
  const headY = chestY - 7;

  // Flowing serene jade-and-gold court robes
  rig.fillQuad(
    { x: hipX - 5.5, y: hipY - 1 },
    { x: hipX + 5.5, y: hipY - 1 },
    { x: hipX + 7, y: -1 },
    { x: hipX - 7 + sway * 0.5, y: -1 },
    MTA_COL.robeBase,
    MTA_COL.robeDark,
  );
  rig.fillCapsule(hipX - 6.5, -1.5, hipX + 6.5, -1.5, 0.85, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  rig.fillCapsule(hipX, hipY, chestX, chestY, 4.1, MTA_COL.robeBase, MTA_COL.robeHi, MTA_COL.robeDark);
  rig.fillCapsule(chestX - 2, chestY - 1, chestX + 2.5, chestY + 4, 0.9, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  rig.fillCapsule(hipX - 4, hipY - 0.5, hipX + 4, hipY - 0.5, 1.15, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);

  // Serene blindfolded head with gold-jade hairpin
  rig.fillCircle(headX, headY, 3.2, MTA_COL.skin, MTA_COL.skinShade);
  rig.fillCircle(headX - 0.5, headY - 3, 2.2, MTA_COL.hair, MTA_COL.robeDark);
  rig.fillCapsule(headX - 3.8, headY - 4, headX + 3.0, headY - 4, 0.7, MTA_COL.goldBase, MTA_COL.goldHi, MTA_COL.goldDark);
  rig.fillCircle(headX, headY - 4.9, 1.2, MTA_COL.malletJade, MTA_COL.malletGlow);
  rig.fillCapsule(headX - 3, headY - 0.4, headX + 3.2, headY - 0.4, 1.05, MTA_COL.blindfold, MTA_COL.malletGlow, MTA_COL.blindfoldShade);
  rig.fillCapsule(headX - 3, headY - 0.4, headX - 7 + sway, headY + 1.5, 0.75, MTA_COL.blindfold, MTA_COL.malletGlow, MTA_COL.blindfoldShade);

  // Gentle arms playing the restored Đàn Đá Cổ
  const armAngle = -0.15 + gentleStrike;
  const handX = chestX + 3 + Math.cos(armAngle) * 8;
  const handY = chestY + Math.sin(armAngle) * 8;
  rig.fillCapsule(chestX + 2.5, chestY - 0.5, handX, handY, 1.9, MTA_COL.robeBase, MTA_COL.robeHi, MTA_COL.robeDark);
  const tipX = handX + Math.cos(armAngle + 0.4) * 9;
  const tipY = handY + Math.sin(armAngle + 0.4) * 9;
  rig.fillCapsule(handX, handY, tipX, tipY, 0.7, MTA_COL.malletShaft, MTA_COL.goldBase, MTA_COL.robeDark);
  rig.fillCircle(tipX, tipY, 1.7, MTA_COL.malletJade, MTA_COL.malletGlow);

  rig.finalizeAndDraw(ctx, Math.round(centerX - 6), Math.round(floorY), 1, 'normal');

  // Restored carved-dragon 10-bar Đàn Đá Cổ right in front of Nhạc Sư Mạc Thanh Âm
  drawDanDaInstrument(ctx, Math.round(centerX + 20), Math.round(floorY), time, -1, false, true);

  // Floating golden-jade chime motes rising peacefully from the instrument
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const p = (time * 0.45 + i * 0.25) % 1;
    const mx = centerX + 8 + i * 8 + Math.sin(time * 2.2 + i) * 3;
    const my = floorY - 22 - p * 26;
    ctx.fillStyle = i % 2 === 0 ? `rgba(94, 234, 212, ${(1 - p) * 0.75})` : `rgba(252, 231, 151, ${(1 - p) * 0.72})`;
    ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
  }
  ctx.restore();
}

// ============================================================================
// ACT 2 - ZONE 4: RỪNG THIÊNG CHÁY RỤI — 2D PROCEDURAL SKELETAL RIGS
// 1. Mộc Tinh Khô Héo (Scorched Bark Spirit)
// 2. Tàn Binh Hỏa Ngục (Charred Vanguard Halberdier & Ember-Bomber)
// 3. Yêu Cây Gai Độc (Subterranean Thorny Root-Beast)
// 4. Hỏa Quỷ Tướng Quân – Chu Xích Viêm (Mini-Boss)
// 5. Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc (Colossal Major Boss)
// ============================================================================

const Z4_WOOD_COL = {
  barkDark: hexToAbgr('#1b110d'),
  barkBase: hexToAbgr('#332018'),
  barkMid: hexToAbgr('#4f3225'),
  barkChar: hexToAbgr('#140c0a'),
  ashHi: hexToAbgr('#785e52'),
  emberCore: hexToAbgr('#ff7b29'),
  emberBright: hexToAbgr('#fde047'),
  emberRed: hexToAbgr('#dc2626'),
  sapDark: hexToAbgr('#4c0519'),
  sapCore: hexToAbgr('#d946ef'),
  sapLight: hexToAbgr('#f0abfc'),
  sapCrimson: hexToAbgr('#f43f5e'),
  thornDark: hexToAbgr('#261411'),
  thornTip: hexToAbgr('#a3e635'),
  ironRust: hexToAbgr('#6b4738'),
  ironHi: hexToAbgr('#a89080'),
  steelBright: hexToAbgr('#e2e8f0'),
  bronzeDark: hexToAbgr('#b45309'),
  bronzeGold: hexToAbgr('#f59e0b'),
  yellowHi: hexToAbgr('#fef08a'),
  white: hexToAbgr('#ffffff'),
};

const Z4_FIRE_ARMOR_COL = {
  black: hexToAbgr('#0a0707'),
  charDark: hexToAbgr('#1a1110'),
  bronzeBase: hexToAbgr('#573623'),
  bronzeHi: hexToAbgr('#9e6234'),
  moltenCrack: hexToAbgr('#ff6b1a'),
  moltenBright: hexToAbgr('#fef08a'),
  capeDark: hexToAbgr('#450a0a'),
  capeBase: hexToAbgr('#991b1b'),
  capeHi: hexToAbgr('#ef4444'),
  steelBase: hexToAbgr('#475569'),
  steelHi: hexToAbgr('#cbd5e1'),
  white: hexToAbgr('#ffffff'),
};

// 1. MỘC TINH KHÔ HÉO — Scorched withered bark spirit with glowing amber fissures & whipping branch claws
export function renderMocTinhKhoHeoRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
): { topY: number; tipPos: { x: number; y: number } } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const footX = 0;
  const footY = 0;
  const isMoving = Math.abs(e.vx) > 8 && e.state !== 'dying';
  const stride = isMoving ? Math.sin(time * 9.5 + e.x * 0.05) : 0;
  const breath = Math.sin(time * 3.4 + e.x * 0.04) * 1.1;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isDying = e.state === 'dying';
  const collapse = isDying ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.55)) : 0;

  const hipX = footX + (isAttack ? 4 : isWindup ? -3 : 0);
  const hipY = footY - 14 + breath * 0.4 + collapse * 13;
  const chestX = hipX + (isAttack ? 4.5 : isWindup ? -3.5 : 1.5);
  const chestY = hipY - 12 + collapse * 5;
  const headX = chestX + 2;
  const headY = chestY - 7;

  // Back gnarled root-leg
  rig.fillCapsule(hipX - 2, hipY, footX - 4 - stride * 5, footY - 1, 2.1, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkChar);
  // Front gnarled root-leg
  rig.fillCapsule(hipX + 2, hipY, footX + 4 + stride * 5, footY - 1, 2.3, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkDark);

  // Back whipping branch arm
  const bArmA = isWindup ? -2.3 : isAttack ? -0.2 : 0.6 + stride * 0.3;
  const bHandX = chestX - 3 + Math.cos(bArmA) * 12;
  const bHandY = chestY + Math.sin(bArmA) * 10;
  rig.fillCapsule(chestX - 2, chestY, bHandX, bHandY, 1.8, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkChar);

  // Split charred torso with glowing smoldering ember crack inside
  rig.fillCapsule(hipX, hipY, chestX, chestY, 5.2, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(hipX + 1, hipY - 2, chestX + 1, chestY + 1, 1.4, Z4_WOOD_COL.emberCore, Z4_WOOD_COL.emberBright, Z4_WOOD_COL.emberRed);

  // Crown antlers / charred twigs
  rig.fillCapsule(headX - 2, headY - 2, headX - 8, headY - 10, 1.1, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.ashHi, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(headX + 1, headY - 2, headX + 7, headY - 11, 1.2, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.ashHi, Z4_WOOD_COL.barkChar);
  rig.fillCircle(headX, headY, 4.3, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid);
  // Glowing amber-orange spirit eye
  rig.fillCircle(headX + 2.2, headY - 0.5, 1.35, Z4_WOOD_COL.emberBright, Z4_WOOD_COL.white);

  // Front elongated whipping branch claw
  const fArmA = isWindup ? -2.0 : isAttack ? 0.15 : 0.45 - stride * 0.35;
  const elbowX = chestX + 3 + Math.cos(fArmA) * 8;
  const elbowY = chestY + Math.sin(fArmA) * 7;
  const clawX = elbowX + Math.cos(fArmA + (isAttack ? 0.15 : 0.4)) * 11;
  const clawY = elbowY + Math.sin(fArmA + (isAttack ? 0.15 : 0.4)) * 9;
  rig.fillCapsule(chestX + 2, chestY, elbowX, elbowY, 2.0, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(elbowX, elbowY, clawX, clawY, 1.4, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.emberCore, Z4_WOOD_COL.barkChar);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return {
    topY: bottomY - 40,
    tipPos: { x: cx + e.facing * clawX, y: bottomY + clawY },
  };
}

// 2. TÀN BINH HỎA NGỤC — Charred Đại Việt vanguard soldier with burning halberd & ember bombs
export function renderTanBinhHoaNgucRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
): { topY: number; tipPos: { x: number; y: number } } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const footX = 0;
  const footY = 0;
  const isMoving = Math.abs(e.vx) > 8 && e.state !== 'dying';
  const stride = isMoving ? Math.sin(time * 10 + e.x * 0.05) : 0;
  const breath = Math.sin(time * 3.8 + e.x * 0.03) * 0.8;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isDying = e.state === 'dying';
  const collapse = isDying ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.55)) : 0;

  const hipX = footX + (isAttack ? 4 : isWindup ? -3 : 0);
  const hipY = footY - 14 + collapse * 13;
  const chestX = hipX + (isAttack ? 3 : isWindup ? -2 : 0.8);
  const chestY = hipY - 11 + breath + collapse * 5;
  const headX = chestX + 0.8;
  const headY = chestY - 7;

  // Tattered scorched crimson cape fluttering behind
  const capeSway = Math.sin(time * 7 + e.x) * 2.5;
  rig.fillCapsule(chestX - 2, chestY, hipX - 8 + capeSway, hipY + 5, 3.0, Z4_FIRE_ARMOR_COL.capeDark, Z4_FIRE_ARMOR_COL.capeBase, Z4_FIRE_ARMOR_COL.charDark);

  // Legs in charred lamellar greaves
  rig.fillCapsule(hipX - 2, hipY, footX - 4 - stride * 5, footY - 1, 2.3, Z4_FIRE_ARMOR_COL.charDark, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.black);
  rig.fillCapsule(hipX + 2, hipY, footX + 4 + stride * 5, footY - 1, 2.5, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);

  // Scorched brigandine torso with ember-cracked chestplate
  rig.fillCapsule(hipX, hipY, chestX, chestY, 5.0, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCapsule(chestX - 2, chestY + 2, chestX + 3, chestY - 1, 1.0, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.capeBase);

  // Charred conical Vietnamese soldier helm (Mũ Đinh Tự cháy sém) + glowing ash eyes
  rig.fillCircle(headX, headY, 3.8, Z4_FIRE_ARMOR_COL.charDark, Z4_FIRE_ARMOR_COL.bronzeBase);
  rig.fillCapsule(headX - 5, headY - 2.5, headX + 5, headY - 2.5, 1.5, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCapsule(headX, headY - 3, headX, headY - 7.5, 1.4, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCircle(headX + 2, headY - 0.5, 1.1, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.white);

  // Burning Halberd (Kích Cháy)
  const wAngle = isWindup ? -1.85 : isAttack ? 0.12 : -0.45 + stride * 0.18;
  const gripX = chestX + 4 + Math.cos(wAngle) * 4;
  const gripY = chestY + 1 + Math.sin(wAngle) * 4;
  const buttX = gripX - Math.cos(wAngle) * 10;
  const buttY = gripY - Math.sin(wAngle) * 10;
  const tipX = gripX + Math.cos(wAngle) * 20;
  const tipY = gripY + Math.sin(wAngle) * 20;

  rig.fillCapsule(buttX, buttY, tipX, tipY, 1.0, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.ashHi, Z4_WOOD_COL.barkChar);
  // Halberd spear blade + crescent axe-lug blazing with embers
  rig.fillCapsule(tipX - Math.cos(wAngle) * 5, tipY - Math.sin(wAngle) * 5, tipX + Math.cos(wAngle) * 5, tipY + Math.sin(wAngle) * 5, 1.7, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.capeBase);
  rig.fillCircle(tipX - Math.sin(wAngle) * 3, tipY + Math.cos(wAngle) * 3, 2.2, Z4_FIRE_ARMOR_COL.steelBase, Z4_FIRE_ARMOR_COL.moltenBright);
  // Front gauntleted arm holding shaft
  rig.fillCapsule(chestX + 1.5, chestY, gripX, gripY, 2.0, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return {
    topY: bottomY - 40,
    tipPos: { x: cx + e.facing * tipX, y: bottomY + tipY },
  };
}

// 3. YÊU CÂY GAI ĐỘC — Hunched thorny root-beast lurking in ember caverns, firing ironwood needles & burrowing
export function renderYeuCayGaiDocRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
): { topY: number; tipPos: { x: number; y: number } } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const isBurrowed = (e.burrowTimer ?? 0) > 0 && e.state !== 'dying';
  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);

  if (isBurrowed) {
    // Only erupting thorny mound and quivering spines visible above ash floor
    const quiver = Math.sin(time * 28) * 1.2;
    rig.fillCapsule(-8, -2, 8, -2, 3.8, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
    rig.fillCapsule(-5, -4, -8 + quiver, -11, 1.3, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.thornTip, Z4_WOOD_COL.barkChar);
    rig.fillCapsule(0, -5, -quiver, -13, 1.4, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.emberCore, Z4_WOOD_COL.barkChar);
    rig.fillCapsule(5, -4, 8 + quiver, -10, 1.3, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.thornTip, Z4_WOOD_COL.barkChar);
    rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
    return { topY: bottomY - 14, tipPos: { x: cx, y: bottomY - 10 } };
  }

  const footX = 0;
  const footY = 0;
  const isMoving = Math.abs(e.vx) > 6 && e.state !== 'dying';
  const scurry = isMoving ? Math.sin(time * 13 + e.x * 0.06) : 0;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const collapse = e.state === 'dying' ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.5)) : 0;

  const bodyX = footX + (isAttack ? 3 : isWindup ? -3 : 0);
  const bodyY = footY - 11 + collapse * 9;

  // Spider-like crooked root-legs
  rig.fillCapsule(bodyX - 4, bodyY + 2, footX - 10 - scurry * 4, footY - 1, 1.7, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(bodyX - 1, bodyY + 3, footX - 3 + scurry * 4, footY - 1, 1.8, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkDark);
  rig.fillCapsule(bodyX + 3, bodyY + 2, footX + 9 - scurry * 4, footY - 1, 1.8, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkDark);

  // Hunched bulbous thorny root carapace
  rig.fillCapsule(bodyX - 6, bodyY + 1, bodyX + 6, bodyY - 2, 5.5, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  // Row of poisoned crimson-lime back thorns bristling upward
  const bristle = isWindup ? 3.5 : 0;
  rig.fillCapsule(bodyX - 5, bodyY - 4, bodyX - 9, bodyY - 12 - bristle, 1.3, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.thornTip, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(bodyX - 1, bodyY - 5, bodyX - 2, bodyY - 15 - bristle, 1.5, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.emberCore, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(bodyX + 3, bodyY - 4, bodyX + 6, bodyY - 13 - bristle, 1.3, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.thornTip, Z4_WOOD_COL.barkChar);

  // Maw / head shooting thorns forward
  const headX = bodyX + 7;
  const headY = bodyY - 1;
  rig.fillCircle(headX, headY, 3.8, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkMid);
  rig.fillCircle(headX + 1.8, headY - 1, 1.3, Z4_WOOD_COL.thornTip, Z4_WOOD_COL.white);
  if (isWindup || isAttack) {
    rig.fillCapsule(headX + 3, headY, headX + 11, headY, 1.2, Z4_WOOD_COL.thornTip, Z4_WOOD_COL.yellowHi, Z4_WOOD_COL.thornDark);
  }

  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return {
    topY: bottomY - 30,
    tipPos: { x: cx + e.facing * (headX + 8), y: bottomY + headY },
  };
}

// 4. MINI-BOSS: HỎA QUỶ TƯỚNG QUÂN – CHU XÍCH VIÊM — Towering scorched Đại Việt general with flaming Trường Đao
export function renderChuXichViemRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
): { topY: number; bladeTip: { x: number; y: number } } {
  const rig = getBossRigCanvas();
  rig.clear();
  const footX = 0;
  const footY = 0;
  const isMoving = Math.abs(e.vx) > 8 && e.state !== 'dying';
  const stride = isMoving ? Math.sin(time * 9 + e.x * 0.04) : 0;
  const breath = Math.sin(time * 3.4) * 1.1;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isDying = e.state === 'dying';
  const collapse = isDying ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.7)) : 0;
  const move = e.bossMove;

  const hipX = footX + (isAttack ? 6 : isWindup ? -4 : 0);
  const hipY = footY - 19 + collapse * 17;
  const chestX = hipX + (isAttack ? 5 : isWindup ? -3.5 : 1);
  const chestY = hipY - 15 + breath + collapse * 7;
  const headX = chestX + 1;
  const headY = chestY - 9;

  // Blazing tattered crimson general cloak streaming behind
  const capeWave = Math.sin(time * 9) * 3.2;
  rig.fillCapsule(chestX - 3, chestY - 1, hipX - 15 + capeWave, hipY + 11, 4.4, Z4_FIRE_ARMOR_COL.capeDark, Z4_FIRE_ARMOR_COL.capeBase, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCapsule(hipX - 13 + capeWave, hipY + 9, hipX - 18 + capeWave * 1.2, hipY + 14, 2.2, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.capeBase);

  // Heavy greaves with molten-cracked kneeguards
  rig.fillCapsule(hipX - 3, hipY, footX - 6 - stride * 7, footY - 1, 3.2, Z4_FIRE_ARMOR_COL.charDark, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.black);
  rig.fillCapsule(hipX + 3, hipY, footX + 6 + stride * 7, footY - 1, 3.4, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);

  // Towering charred lamellar torso + spiked ember pauldrons
  rig.fillCapsule(hipX, hipY, chestX, chestY, 6.8, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);
  // Glowing molten magma veins cracking across chest armor
  rig.fillCapsule(chestX - 3, chestY + 4, chestX + 4, chestY - 2, 1.3, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.capeBase);
  rig.fillCircle(chestX - 4, chestY - 3, 4.0, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi);
  rig.fillCircle(chestX + 4, chestY - 3, 4.2, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.moltenCrack);

  // Horned Đại Việt demon-general helm (Mũ Tướng Xích Viêm) + blazing plume
  rig.fillCircle(headX, headY, 4.8, Z4_FIRE_ARMOR_COL.charDark, Z4_FIRE_ARMOR_COL.bronzeBase);
  rig.fillCapsule(headX - 5, headY - 3, headX + 5, headY - 3, 1.8, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCapsule(headX - 2, headY - 4, headX - 7, headY - 11, 1.4, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCapsule(headX + 2, headY - 4, headX + 7, headY - 11, 1.4, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.charDark);
  // Blazing plume
  rig.fillCapsule(headX, headY - 6, headX - 7 + capeWave * 0.5, headY - 13, 1.9, Z4_FIRE_ARMOR_COL.capeBase, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.moltenBright);
  // Burning crimson-gold visor eyes
  rig.fillCircle(headX + 2.6, headY - 0.5, 1.4, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.white);

  // Colossal Flaming Trường Đao Hỏa Diệm
  let swordAngle = -0.75 + stride * 0.14;
  if (move === 'cxv_ember_dash') {
    swordAngle = isWindup ? -2.6 : 0.05;
  } else if (move === 'cxv_fire_slam') {
    swordAngle = isWindup ? -1.85 : 0.65;
  } else {
    swordAngle = isWindup ? -2.15 : isAttack ? 0.32 : -0.75 + stride * 0.14;
  }
  const handX = chestX + 5 + Math.cos(swordAngle) * 5;
  const handY = chestY + 1 + Math.sin(swordAngle) * 5;
  const hiltX = handX - Math.cos(swordAngle) * 7;
  const hiltY = handY - Math.sin(swordAngle) * 7;
  const bladeMidX = handX + Math.cos(swordAngle) * 15;
  const bladeMidY = handY + Math.sin(swordAngle) * 15;
  const bladeTipX = handX + Math.cos(swordAngle) * 28;
  const bladeTipY = handY + Math.sin(swordAngle) * 28;

  // Hilt + fiery curved Trường Đao blade
  rig.fillCapsule(hiltX, hiltY, handX + Math.cos(swordAngle) * 2, handY + Math.sin(swordAngle) * 2, 1.4, Z4_WOOD_COL.barkDark, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.black);
  rig.fillCapsule(handX, handY, bladeMidX, bladeMidY, 2.3, Z4_FIRE_ARMOR_COL.steelBase, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.charDark);
  rig.fillCapsule(bladeMidX, bladeMidY, bladeTipX, bladeTipY, 2.0, Z4_FIRE_ARMOR_COL.moltenCrack, Z4_FIRE_ARMOR_COL.moltenBright, Z4_FIRE_ARMOR_COL.capeBase);
  // Front arm gripping sword
  rig.fillCapsule(chestX + 2, chestY, handX, handY, 2.5, Z4_FIRE_ARMOR_COL.bronzeBase, Z4_FIRE_ARMOR_COL.bronzeHi, Z4_FIRE_ARMOR_COL.charDark);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return {
    topY: bottomY - 56,
    bladeTip: { x: cx + e.facing * bladeTipX, y: bottomY + bladeTipY },
  };
}

// 5. MAJOR BOSS: CỔ THỤ THÀNH TINH – MỘC VƯƠNG THẦN MỘC
// Colossal gnarled ancient banyan spirit with split bark torso exposing glowing Hắc Linh sap core,
// embedded rusted ancient weapons, massive sweeping root-arms, thorny crown & Phase 2 fury!
export function renderMocVuongRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' | 'ghost' | 'silver' = 'normal',
): { topY: number; clawTip: { x: number; y: number } } {
  const rig = getBossRigCanvas();
  rig.clear();
  const footX = 0;
  const footY = 0;
  const isPhase2 = Boolean(e.phase2Triggered);
  const isMoving = Math.abs(e.vx) > 6 && e.state !== 'dying';
  const stomp = isMoving ? Math.sin(time * 6.5) : 0;
  const breath = Math.sin(time * 2.4) * 1.6;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isDying = e.state === 'dying';
  const collapse = isDying ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.85)) : 0;
  const move = e.bossMove;

  const trunkX = footX + (isAttack ? 4 : isWindup ? -3 : 0);
  const hipY = footY - 24 + collapse * 20;
  const chestX = trunkX + (isAttack ? 3.5 : isWindup ? -3 : 0);
  const chestY = hipY - 24 + breath + collapse * 10;
  const headX = chestX + 2;
  const headY = chestY - 17;

  // Massive gnarled buttress root-legs spreading into scorched soil
  rig.fillCapsule(trunkX - 9, hipY, footX - 22 - stomp * 5, footY - 1, 5.2, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(trunkX - 3, hipY + 2, footX - 8 + stomp * 4, footY - 1, 4.8, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkDark);
  rig.fillCapsule(trunkX + 5, hipY + 1, footX + 12 - stomp * 4, footY - 1, 5.0, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkDark);
  rig.fillCapsule(trunkX + 11, hipY, footX + 23 + stomp * 5, footY - 1, 4.4, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkChar);

  // Back sweeping colossal root-arm
  const backArmA =
    move === 'mv_erupt_roots' || move === 'mv_vine_frenzy'
      ? isWindup
        ? -2.2
        : 1.15
      : isWindup
        ? -2.35
        : isAttack
          ? -0.15
          : 0.55 + stomp * 0.25;
  const bElbX = chestX - 11 + Math.cos(backArmA) * 14;
  const bElbY = chestY + Math.sin(backArmA) * 12;
  const bClawX = bElbX + Math.cos(backArmA + 0.35) * 18;
  const bClawY = bElbY + Math.sin(backArmA + 0.35) * 15;
  rig.fillCapsule(chestX - 10, chestY - 2, bElbX, bElbY, 4.6, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(bElbX, bElbY, bClawX, bClawY, 3.4, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);

  // Colossal split-bark ancient banyan torso
  rig.fillCapsule(trunkX - 6, hipY, chestX - 7, chestY - 4, 8.8, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(trunkX + 6, hipY, chestX + 7, chestY - 4, 8.8, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);

  // Glowing crimson-violet Hắc Linh sap core pulsing inside the split wooden torso!
  const sapPulse = Math.sin(time * (isPhase2 ? 12 : 6)) * 1.4;
  rig.fillCapsule(trunkX, hipY - 3, chestX + 1, chestY + 2, 5.2 + sapPulse * 0.4, Z4_WOOD_COL.sapCrimson, isPhase2 ? Z4_WOOD_COL.emberBright : Z4_WOOD_COL.sapCore, Z4_WOOD_COL.sapDark);
  rig.fillCircle(chestX + 1, chestY + 5, 3.2, isPhase2 ? Z4_WOOD_COL.yellowHi : Z4_WOOD_COL.sapLight, Z4_WOOD_COL.white);

  // Embedded ancient rusted swords & war spears sticking out of Mộc Vương's gnarled bark!
  // During Phase 2 `mv_sword_frenzy`, Mộc Vương wrenches a giant ancient sword forward in rapid slashes!
  const swordFrenzyActive = move === 'mv_sword_frenzy' && (isWindup || isAttack);
  const swingIdx = e.comboSwingIndex ?? 0;
  rig.fillCapsule(chestX - 12, chestY - 7, chestX - 24, chestY - 19, 1.1, Z4_WOOD_COL.ironRust, Z4_WOOD_COL.ironHi, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(chestX - 23, chestY - 18, chestX - 27, chestY - 22, 1.7, Z4_WOOD_COL.ironHi, Z4_WOOD_COL.steelBright, Z4_WOOD_COL.ironRust);
  rig.fillCapsule(chestX + 9, chestY + 2, chestX + 20, chestY - 7, 1.3, Z4_WOOD_COL.ironRust, Z4_WOOD_COL.ironHi, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(chestX + 16, chestY - 6, chestX + 19, chestY - 2, 1.2, Z4_WOOD_COL.bronzeDark, Z4_WOOD_COL.bronzeGold, Z4_WOOD_COL.barkChar);

  // Towering thorny crown branches & blazing ancient spirit face
  rig.fillCapsule(headX - 4, headY - 4, headX - 18, headY - 20, 2.5, Z4_WOOD_COL.barkDark, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(headX, headY - 6, headX - 5, headY - 24, 2.6, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.ashHi, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(headX + 3, headY - 5, headX + 16, headY - 21, 2.5, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  const violetDark = hexToAbgr('#7e22ce');
  const violetMid = hexToAbgr('#a855f7');
  const violetCore = hexToAbgr('#c026d3');
  const violetLight = hexToAbgr('#f0abfc');
  const swordSteel = hexToAbgr('#e2e8f0');

  // Phase 2: Cursed violet-amber flames igniting outer bark & crown thorns
  if (isPhase2) {
    const flFlick = Math.sin(time * 18) * 1.6;
    rig.fillCircle(headX - 16, headY - 19 + flFlick * 0.4, 2.6, violetMid, Z4_WOOD_COL.emberBright);
    rig.fillCircle(headX - 5, headY - 24 - flFlick * 0.4, 2.8, violetCore, Z4_WOOD_COL.yellowHi);
    rig.fillCircle(headX + 15, headY - 20 + flFlick * 0.3, 2.6, violetMid, Z4_WOOD_COL.emberBright);
    rig.fillCircle(chestX - 13, chestY + 4 + flFlick * 0.5, 2.4, violetMid, Z4_WOOD_COL.emberCore);
    rig.fillCircle(chestX + 13, chestY - 3 - flFlick * 0.5, 2.4, violetCore, Z4_WOOD_COL.emberCore);
  }
  // Bark visage with blazing crimson-amber eyes & gaping ash-breath maw
  rig.fillCircle(headX, headY, 8.2, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid);
  rig.fillCircle(headX + 3.5, headY - 1.5, 2.1, isPhase2 ? violetLight : Z4_WOOD_COL.sapCrimson, Z4_WOOD_COL.white);
  rig.fillCircle(headX - 1.5, headY - 1.8, 1.7, isPhase2 ? Z4_WOOD_COL.emberBright : Z4_WOOD_COL.sapCore, Z4_WOOD_COL.white);
  if (move === 'mv_ash_breath' && (isWindup || isAttack)) {
    rig.fillCircle(headX + 4.5, headY + 3.2, isWindup ? 3.8 : 4.4, isWindup ? Z4_WOOD_COL.emberCore : Z4_WOOD_COL.emberRed, Z4_WOOD_COL.yellowHi);
  }

  // Front colossal sweeping root-arm & thorny claw (or wrenched giant ancient sword in Phase 2!)
  let frontArmA = 0.35 - stomp * 0.25;
  if (move === 'mv_root_combo') {
    if (swingIdx === 0) {
      // Hit 1: Wide low root sweep across ground (jumpable!)
      frontArmA = isWindup ? 1.35 : isAttack ? 0.55 : 0.45;
    } else {
      // Hit 2: Heavy overhead root slam (deflectable!)
      frontArmA = isWindup ? -2.25 : isAttack ? 0.35 : 0.35;
    }
  } else if (move === 'mv_sword_frenzy') {
    const alternate = swingIdx % 2 === 0;
    frontArmA = isWindup
      ? alternate
        ? -2.15
        : 1.05
      : isAttack
        ? alternate
          ? 0.22
          : -0.65
        : 0.2;
  } else if (move === 'mv_erupt_roots' || move === 'mv_vine_frenzy') {
    frontArmA = isWindup ? -1.9 : isAttack ? 1.25 : 0.4;
  } else if (move === 'mv_canopy_vines') {
    frontArmA = isWindup ? -2.1 : -1.45;
  } else if (move === 'mv_thorn_volley') {
    frontArmA = isWindup ? -1.2 : -0.15;
  } else if (move === 'mv_ash_breath') {
    frontArmA = -1.6;
  }
  const fElbX = chestX + 10 + Math.cos(frontArmA) * 16;
  const fElbY = chestY - 2 + Math.sin(frontArmA) * 14;
  const fClawX = fElbX + Math.cos(frontArmA + (isAttack ? 0.08 : 0.35)) * 22;
  const fClawY = fElbY + Math.sin(frontArmA + (isAttack ? 0.08 : 0.35)) * 18;
  rig.fillCapsule(chestX + 8, chestY - 2, fElbX, fElbY, 5.2, Z4_WOOD_COL.barkBase, Z4_WOOD_COL.barkMid, Z4_WOOD_COL.barkChar);
  rig.fillCapsule(fElbX, fElbY, fClawX, fClawY, 3.9, Z4_WOOD_COL.barkMid, isPhase2 ? violetLight : Z4_WOOD_COL.ashHi, Z4_WOOD_COL.barkChar);

  if (swordFrenzyActive) {
    // Colossal ancient relic greatsword brandished from Mộc Vương's trunk!
    const bladeAng = frontArmA + (isAttack ? 0.14 : -0.25);
    const tipX = fClawX + Math.cos(bladeAng) * 32;
    const tipY = fClawY + Math.sin(bladeAng) * 32;
    rig.fillCapsule(fClawX, fClawY, tipX, tipY, 2.3, Z4_WOOD_COL.ironRust, swordSteel, violetDark);
    rig.fillCircle(tipX, tipY, 2.2, violetLight, Z4_WOOD_COL.emberBright);
  } else {
    // Splayed wooden claw roots at tip
    rig.fillCapsule(fClawX, fClawY, fClawX + Math.cos(frontArmA - 0.35) * 8, fClawY + Math.sin(frontArmA - 0.35) * 8, 1.5, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.emberCore, Z4_WOOD_COL.barkChar);
    rig.fillCapsule(fClawX, fClawY, fClawX + Math.cos(frontArmA + 0.35) * 8, fClawY + Math.sin(frontArmA + 0.35) * 8, 1.5, Z4_WOOD_COL.thornDark, Z4_WOOD_COL.emberCore, Z4_WOOD_COL.barkChar);
  }

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return {
    topY: bottomY - 86,
    clawTip: { x: cx + e.facing * fClawX, y: bottomY + fClawY },
  };
}

// =====================================================================
// SUB-AREA 4B (MỘ CỔ TƯỚNG QUÂN) & ZONE 4 SIDE QUESTS PIXEL RIGS
// =====================================================================

const MO_CO_COL = {
  ironChar: hexToAbgr('#120a0a'),
  ironDark: hexToAbgr('#261717'),
  ironBase: hexToAbgr('#3f2826'),
  ironHi: hexToAbgr('#6e4740'),
  bronzeDark: hexToAbgr('#4a2810'),
  bronzeMid: hexToAbgr('#a86324'),
  bronzeGold: hexToAbgr('#f5b942'),
  emberDark: hexToAbgr('#991b1b'),
  emberCore: hexToAbgr('#ef4444'),
  emberBright: hexToAbgr('#fb923c'),
  emberWhite: hexToAbgr('#fef08a'),
  capeDark: hexToAbgr('#2a0909'),
  capeBase: hexToAbgr('#6b1717'),
  capeHi: hexToAbgr('#b91c1c'),
  spiritDark: hexToAbgr('#0f2c33'),
  spiritBase: hexToAbgr('#155e75'),
  spiritMid: hexToAbgr('#22d3ee'),
  spiritBright: hexToAbgr('#a5f3fc'),
  spiritWhite: hexToAbgr('#ecfeff'),
  indigoDark: hexToAbgr('#151d38'),
  indigoBase: hexToAbgr('#283b6e'),
  indigoHi: hexToAbgr('#4e6eb8'),
  sashJade: hexToAbgr('#2dd4bf'),
  cinnabar: hexToAbgr('#dc2626'),
  skin: hexToAbgr('#e5be9e'),
  skinHi: hexToAbgr('#f7dac1'),
  hairDark: hexToAbgr('#16131c'),
  silverPin: hexToAbgr('#e2e8f0'),
};

export function renderLinhGacLangMoRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const walk = Math.abs(e.vx) > 6 ? Math.sin(time * 8.5) : 0;
  const breath = Math.sin(time * 3.0) * 0.6;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isGuard = e.state === 'guard' || e.state === 'patrol' || e.state === 'chase';

  const hipY = -12;
  const chestY = -21 + breath;
  const headY = -28 + breath;

  // Back leg
  rig.fillCapsule(-2, hipY, -4 - walk * 3, -5, 1.8, MO_CO_COL.ironDark, MO_CO_COL.ironBase, MO_CO_COL.ironChar);
  rig.fillCapsule(-4 - walk * 3, -5, -4 - walk * 4, -1, 1.5, MO_CO_COL.ironChar, MO_CO_COL.ironDark, MO_CO_COL.ironChar);

  // Tattered charred royal cape
  const capeSway = Math.sin(time * 4.5 + e.x * 0.03) * 1.8;
  rig.fillQuad(
    { x: -3, y: chestY - 1 },
    { x: 0, y: chestY + 2 },
    { x: -5 + capeSway, y: -3 },
    { x: -9 + capeSway, y: -5 },
    MO_CO_COL.capeDark,
    MO_CO_COL.capeBase,
  );

  // Front leg
  rig.fillCapsule(2, hipY, 4 + walk * 3, -5, 1.9, MO_CO_COL.ironBase, MO_CO_COL.ironHi, MO_CO_COL.ironChar);
  rig.fillCapsule(4 + walk * 3, -5, 5 + walk * 4, -1, 1.6, MO_CO_COL.ironDark, MO_CO_COL.ironBase, MO_CO_COL.ironChar);

  // Charred imperial lamellar torso with glowing ember cracks
  rig.fillCapsule(0, hipY, 0, chestY, 4.2, MO_CO_COL.ironBase, MO_CO_COL.ironHi, MO_CO_COL.ironChar);
  rig.fillCapsule(-2, hipY + 1, 2, hipY + 1, 1.1, MO_CO_COL.bronzeMid, MO_CO_COL.bronzeGold, MO_CO_COL.ironChar);
  rig.setLocalPx(1, chestY + 2, MO_CO_COL.emberBright);
  rig.setLocalPx(0, chestY + 4, MO_CO_COL.emberCore);

  // Conical charred iron helmet & glowing coal eyes
  rig.fillCircle(0, headY, 3.2, MO_CO_COL.ironDark, MO_CO_COL.ironHi);
  rig.fillQuad(
    { x: -4.5, y: headY - 1 },
    { x: 4.5, y: headY - 1 },
    { x: 1.5, y: headY - 5 },
    { x: -1.5, y: headY - 5 },
    MO_CO_COL.ironBase,
    MO_CO_COL.bronzeMid,
  );
  rig.setLocalPx(2, headY, MO_CO_COL.emberWhite);
  rig.setLocalPx(1, headY, MO_CO_COL.emberBright);

  // Flaming bronze-iron spear thrusting forward
  const spearX = isAttack ? 18 : isWindup ? -4 : 6;
  const spearY = isAttack ? chestY + 1 : isWindup ? chestY - 2 : chestY + 2;
  rig.fillCapsule(spearX - 18, spearY + 2, spearX + 7, spearY - 1, 1.1, MO_CO_COL.bronzeDark, MO_CO_COL.bronzeMid, MO_CO_COL.ironChar);
  rig.fillCapsule(spearX + 7, spearY - 1, spearX + 14, spearY - 2, 1.5, MO_CO_COL.emberCore, MO_CO_COL.emberBright, MO_CO_COL.emberDark);
  rig.setLocalPx(spearX + 14, spearY - 2, MO_CO_COL.emberWhite);

  // Front shield-bearing arm + heavy bronze-rimmed royal tomb shield
  const shX = isAttack ? 4 : isGuard ? 7.5 : 5;
  const shY = chestY + 3;
  rig.fillQuad(
    { x: shX - 2, y: shY - 7 },
    { x: shX + 3, y: shY - 6 },
    { x: shX + 3, y: shY + 7 },
    { x: shX - 2, y: shY + 8 },
    MO_CO_COL.ironDark,
    MO_CO_COL.bronzeMid,
  );
  rig.fillCapsule(shX + 0.5, shY - 5, shX + 0.5, shY + 5, 1.2, MO_CO_COL.emberDark, MO_CO_COL.emberCore, MO_CO_COL.ironChar);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return { topY: bottomY - 36 };
}

export function renderLyThietYRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number } {
  const rig = getBossRigCanvas();
  rig.clear();
  const isPhase2 = Boolean(e.phase2Triggered);
  const walk = Math.abs(e.vx) > 6 && e.state !== 'dying' ? Math.sin(time * 7.2) : 0;
  const breath = Math.sin(time * 2.8) * 1.0;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';
  const isDying = e.state === 'dying';
  const collapse = isDying ? Math.max(0, Math.min(1, 1 - e.stateTimer / 0.9)) : 0;
  const move = e.bossMove;

  const hipY = -18 + collapse * 14;
  const chestX = isAttack ? 3 : isWindup ? -3 : 0;
  const chestY = hipY - 14 + breath + collapse * 6;
  const headX = chestX + 1;
  const headY = chestY - 11;

  // Towering red-hot imperial cape billowing with embers
  const cWave = Math.sin(time * 5.2) * 3.0;
  rig.fillQuad(
    { x: chestX - 5, y: chestY - 3 },
    { x: chestX + 2, y: chestY + 2 },
    { x: -10 + cWave, y: -2 },
    { x: -18 + cWave, y: -4 },
    MO_CO_COL.capeDark,
    MO_CO_COL.capeBase,
  );
  rig.fillCapsule(-15 + cWave, -4, -11 + cWave, -2, 1.2, MO_CO_COL.emberCore, MO_CO_COL.emberBright, MO_CO_COL.capeDark);

  // Heavy iron armored legs
  rig.fillCapsule(-4, hipY, -7 - walk * 4, -8, 3.0, MO_CO_COL.ironDark, MO_CO_COL.ironBase, MO_CO_COL.ironChar);
  rig.fillCapsule(-7 - walk * 4, -8, -8 - walk * 5, -1, 2.6, MO_CO_COL.ironChar, MO_CO_COL.ironDark, MO_CO_COL.ironChar);
  rig.fillCapsule(4, hipY, 7 + walk * 4, -8, 3.2, MO_CO_COL.ironBase, MO_CO_COL.ironHi, MO_CO_COL.ironChar);
  rig.fillCapsule(7 + walk * 4, -8, 9 + walk * 5, -1, 2.7, MO_CO_COL.ironDark, MO_CO_COL.ironHi, MO_CO_COL.ironChar);

  // Broad-shouldered black-iron imperial breastplate glowing with molten seams
  rig.fillCapsule(0, hipY, chestX, chestY, 7.2, MO_CO_COL.ironBase, MO_CO_COL.ironHi, MO_CO_COL.ironChar);
  rig.fillCircle(chestX - 6, chestY - 2, 4.4, MO_CO_COL.ironDark, MO_CO_COL.bronzeMid);
  rig.fillCircle(chestX + 6, chestY - 2, 4.4, MO_CO_COL.ironBase, MO_CO_COL.bronzeGold);
  // Glowing molten furnace cracks on chest
  rig.fillCapsule(chestX - 2, chestY - 2, chestX + 3, chestY + 5, 1.1, MO_CO_COL.emberCore, isPhase2 ? MO_CO_COL.emberWhite : MO_CO_COL.emberBright, MO_CO_COL.emberDark);
  rig.fillCapsule(chestX - 5, hipY - 1, chestX + 5, hipY - 1, 1.6, MO_CO_COL.bronzeMid, MO_CO_COL.bronzeGold, MO_CO_COL.ironChar);

  // Imperial horned iron war helm + burning visor slit + crimson horsehair plume
  rig.fillCircle(headX, headY, 5.2, MO_CO_COL.ironDark, MO_CO_COL.ironHi);
  rig.fillCapsule(headX - 3, headY - 4, headX - 8, headY - 11, 1.5, MO_CO_COL.bronzeMid, MO_CO_COL.bronzeGold, MO_CO_COL.ironChar);
  rig.fillCapsule(headX + 3, headY - 4, headX + 8, headY - 11, 1.5, MO_CO_COL.bronzeMid, MO_CO_COL.bronzeGold, MO_CO_COL.ironChar);
  rig.fillCapsule(headX - 1, headY - 6, headX - 9 + cWave * 0.4, headY - 13, 2.2, MO_CO_COL.capeBase, MO_CO_COL.emberBright, MO_CO_COL.capeDark);
  rig.fillCapsule(headX + 1, headY, headX + 4.5, headY, 1.0, MO_CO_COL.emberBright, MO_CO_COL.emberWhite, MO_CO_COL.emberCore);

  // Right arm: Chùy Gai Nung Đỏ (Red-Hot Spiked Imperial Mace)
  let maceAng = -0.35;
  if (move === 'lty_fire_slam') {
    maceAng = isWindup ? -2.2 : isAttack ? 0.52 : -0.4;
  } else if (move === 'lty_mace_combo') {
    const step = e.comboSwingIndex ?? 0;
    maceAng = step % 2 === 0
      ? isWindup ? -2.0 : isAttack ? 0.35 : -0.35
      : isWindup ? 0.95 : isAttack ? -0.75 : -0.35;
  } else if (move === 'lty_shield_guard') {
    maceAng = -1.15;
  }
  const mHandX = chestX + 5 + Math.cos(maceAng) * 11;
  const mHandY = chestY + Math.sin(maceAng) * 10;
  const mHeadX = mHandX + Math.cos(maceAng) * 18;
  const mHeadY = mHandY + Math.sin(maceAng) * 18;
  rig.fillCapsule(chestX + 4, chestY - 1, mHandX, mHandY, 2.5, MO_CO_COL.ironBase, MO_CO_COL.ironHi, MO_CO_COL.ironChar);
  rig.fillCapsule(mHandX, mHandY, mHeadX, mHeadY, 1.5, MO_CO_COL.ironDark, MO_CO_COL.bronzeMid, MO_CO_COL.ironChar);
  rig.fillCircle(mHeadX, mHeadY, 5.2, MO_CO_COL.emberCore, isPhase2 ? MO_CO_COL.emberWhite : MO_CO_COL.emberBright);
  rig.fillCircle(mHeadX, mHeadY, 2.6, MO_CO_COL.emberWhite, MO_CO_COL.emberBright);
  // Mace iron spikes
  for (let sp = 0; sp < 4; sp++) {
    const sa = maceAng + sp * (Math.PI / 2) + 0.4;
    rig.fillCapsule(mHeadX, mHeadY, mHeadX + Math.cos(sa) * 7.5, mHeadY + Math.sin(sa) * 7.5, 1.0, MO_CO_COL.emberBright, MO_CO_COL.emberWhite, MO_CO_COL.emberDark);
  }

  // Left arm: Đại Khiên Thiết Hỏa (Colossal Blazing Iron Greatshield)
  const shieldForward =
    move === 'lty_shield_guard' ||
    move === 'lty_shield_bash' ||
    move === 'lty_counter_bash';
  const shieldBashThrust = (move === 'lty_shield_bash' || move === 'lty_counter_bash') && isAttack;
  const shX = shieldBashThrust ? chestX + 19 : shieldForward ? chestX + 13 : chestX + 9;
  const shY = chestY + (move === 'lty_shield_guard' ? 4 : 6);
  rig.fillQuad(
    { x: shX - 4, y: shY - 15 },
    { x: shX + 5, y: shY - 13 },
    { x: shX + 5, y: shY + 13 },
    { x: shX - 4, y: shY + 15 },
    MO_CO_COL.ironDark,
    MO_CO_COL.bronzeGold,
  );
  rig.fillQuad(
    { x: shX - 2, y: shY - 12 },
    { x: shX + 3, y: shY - 10 },
    { x: shX + 3, y: shY + 10 },
    { x: shX - 2, y: shY + 12 },
    MO_CO_COL.emberDark,
    shieldForward || isPhase2 ? MO_CO_COL.emberBright : MO_CO_COL.emberCore,
  );
  rig.fillCircle(shX + 1, shY, 3.0, MO_CO_COL.emberBright, MO_CO_COL.emberWhite);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  return { topY: bottomY - 62 };
}

export function renderOanHonKiemSiRig(
  ctx: CanvasRenderingContext2D,
  e: EnemyEntity,
  time: number,
  variant: 'normal' | 'flash' = 'normal',
): { topY: number } {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const hover = Math.sin(time * 4.2 + e.x * 0.04) * 2.2;
  const isWindup = e.state === 'windup';
  const isAttack = e.state === 'attack';

  const hipY = -14 + hover;
  const chestY = -24 + hover;
  const headY = -32 + hover;

  // Ethereal trailing ghost-robe hem
  const wave = Math.sin(time * 6.0) * 2.5;
  rig.fillQuad(
    { x: -4, y: hipY },
    { x: 4, y: hipY },
    { x: 6 + wave * 0.4, y: -1 },
    { x: -7 + wave, y: -2 },
    MO_CO_COL.spiritDark,
    MO_CO_COL.spiritBase,
  );

  // Flowing spectral court ribbon
  rig.fillCapsule(-3, chestY, -11 + wave, chestY + 6, 1.4, MO_CO_COL.spiritMid, MO_CO_COL.spiritBright, MO_CO_COL.spiritDark);

  // Armored court swordsman torso
  rig.fillCapsule(0, hipY, 0, chestY, 4.0, MO_CO_COL.spiritBase, MO_CO_COL.spiritMid, MO_CO_COL.spiritDark);
  rig.fillCapsule(-3.5, hipY + 1, 3.5, hipY + 1, 1.0, MO_CO_COL.bronzeGold, MO_CO_COL.spiritWhite, MO_CO_COL.spiritDark);

  // Ancient Đại Việt court warrior helm & glowing spectral eyes
  rig.fillCircle(0, headY, 3.4, MO_CO_COL.spiritDark, MO_CO_COL.spiritMid);
  rig.fillCapsule(-4, headY - 2, 4, headY - 2, 1.1, MO_CO_COL.spiritBase, MO_CO_COL.spiritBright, MO_CO_COL.spiritDark);
  rig.setLocalPx(2, headY, MO_CO_COL.spiritWhite);
  rig.setLocalPx(1, headY, MO_CO_COL.spiritBright);

  // Spectral Straight Sword (Trường Kiếm Triều Đình)
  const swAng = isWindup ? -1.85 : isAttack ? 0.18 : -0.45;
  const hx = 4 + Math.cos(swAng) * 6;
  const hy = chestY + 1 + Math.sin(swAng) * 6;
  const tx = hx + Math.cos(swAng) * 21;
  const ty = hy + Math.sin(swAng) * 21;
  rig.fillCapsule(2, chestY, hx, hy, 1.6, MO_CO_COL.spiritBase, MO_CO_COL.spiritMid, MO_CO_COL.spiritDark);
  rig.fillCapsule(hx, hy, tx, ty, 1.3, MO_CO_COL.spiritMid, MO_CO_COL.spiritWhite, MO_CO_COL.spiritDark);
  rig.fillCircle(hx, hy, 1.8, MO_CO_COL.bronzeGold, MO_CO_COL.spiritWhite);

  const cx = Math.round(e.x + e.w / 2);
  const bottomY = Math.round(e.y + e.h);
  ctx.save();
  ctx.globalAlpha = variant === 'flash' ? 1 : 0.88;
  rig.finalizeAndDraw(ctx, cx, bottomY, e.facing, variant);
  ctx.restore();
  return { topY: bottomY - 40 };
}

export function renderBaoQuyenNpcRig(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
  facing: 1 | -1 = -1,
  atSanctuary = false,
) {
  const rig = getEnemyRigCanvas();
  rig.clear();
  const breath = Math.sin(time * 2.6) * 0.55;
  const robeWave = Math.sin(time * 3.1) * 1.4;

  const hipY = -11;
  const chestY = -19 + breath;
  const headY = -26 + breath;

  // Tattered indigo Taoist priestess robe skirt
  rig.fillQuad(
    { x: -3.5, y: hipY },
    { x: 3.5, y: hipY },
    { x: 5.0 + robeWave * 0.35, y: 0 },
    { x: -5.5 + robeWave, y: 0 },
    MO_CO_COL.indigoBase,
    MO_CO_COL.indigoDark,
  );
  // Flowing jade-teal silk sash ribbon
  rig.fillCapsule(1.2, hipY, 2.6 + robeWave * 0.5, -2, 0.85, MO_CO_COL.sashJade, MO_CO_COL.spiritWhite, MO_CO_COL.indigoDark);

  // Upper indigo Taoist robe with tattered hem & silver trim
  rig.fillCapsule(0, hipY, 0, chestY, 3.2, MO_CO_COL.indigoBase, MO_CO_COL.indigoHi, MO_CO_COL.indigoDark);
  rig.fillCapsule(-3.0, hipY, 3.0, hipY, 0.9, MO_CO_COL.sashJade, MO_CO_COL.silverPin, MO_CO_COL.indigoDark);

  // Back sleeve holding cinnabar calming bottle
  rig.fillCapsule(-2.5, chestY + 1, -5.5, chestY + 5, 1.5, MO_CO_COL.indigoDark, MO_CO_COL.indigoBase, MO_CO_COL.indigoDark);

  // Graceful face + high dark hair bun + silver Taoist hairpin
  rig.fillCircle(0, headY, 2.7, MO_CO_COL.skin, MO_CO_COL.skinHi);
  rig.fillCircle(-1.2, headY - 2.6, 2.0, MO_CO_COL.hairDark, MO_CO_COL.indigoDark);
  rig.fillCapsule(-4.0, headY - 3.2, 2.4, headY - 3.0, 0.55, MO_CO_COL.silverPin, MO_CO_COL.sashJade, MO_CO_COL.hairDark);
  // Soft flowing dark hair lock behind shoulder
  rig.fillCapsule(-2.2, headY + 1, -4.0 + robeWave * 0.4, chestY + 5, 1.2, MO_CO_COL.hairDark, MO_CO_COL.indigoDark, MO_CO_COL.hairDark);

  // Front wide indigo sleeve holding glowing calming talisman / cinnabar gourd
  const handY = chestY + 3 + Math.sin(time * 2.2) * 0.7;
  rig.fillCapsule(2.0, chestY + 1, 5.8, handY, 1.7, MO_CO_COL.indigoBase, MO_CO_COL.indigoHi, MO_CO_COL.indigoDark);
  rig.fillCircle(6.2, handY, 1.0, MO_CO_COL.skin, MO_CO_COL.skinHi);
  if (atSanctuary) {
    rig.fillCircle(7.5, handY + 1.5, 2.0, MO_CO_COL.cinnabar, MO_CO_COL.sashJade);
    rig.setLocalPx(7.5, handY - 0.8, MO_CO_COL.spiritWhite);
  } else {
    rig.fillQuad(
      { x: 6.5, y: handY - 1 },
      { x: 8.5, y: handY - 1 },
      { x: 9.0 + robeWave * 0.4, y: handY + 5 },
      { x: 7.0 + robeWave * 0.4, y: handY + 5 },
      MO_CO_COL.sashJade,
      MO_CO_COL.spiritWhite,
    );
  }

  rig.finalizeAndDraw(ctx, Math.round(x), Math.round(baseY), facing, 'normal');
}

const KHAC_MINH_COL = {
  robeDark: hexToAbgr('#131b30'),
  robeBase: hexToAbgr('#1e2e52'),
  robeMid: hexToAbgr('#2b4170'),
  robeHi: hexToAbgr('#435e94'),
  robeTrim: hexToAbgr('#7894a8'),
  scorchDark: hexToAbgr('#0d0b0d'),
  ashDust: hexToAbgr('#8b8d96'),
  skinPale: hexToAbgr('#b4b0a8'),
  skinShade: hexToAbgr('#817c75'),
  hairDark: hexToAbgr('#19171c'),
  woodCapDark: hexToAbgr('#3b2416'),
  woodCap: hexToAbgr('#664129'),
  woodCapHi: hexToAbgr('#91613e'),
  cinnabarDark: hexToAbgr('#7f1d1d'),
  cinnabar: hexToAbgr('#dc2626'),
  cinnabarHi: hexToAbgr('#f87171'),
  vialGlaze: hexToAbgr('#38bdf8'),
  vialCore: hexToAbgr('#e0f2fe'),
  parchment: hexToAbgr('#e7d8b5'),
  peachWood: hexToAbgr('#8c5332'),
  peachWoodHi: hexToAbgr('#c28051'),
  bronze: hexToAbgr('#b47d34'),
  goldSpirit: hexToAbgr('#f5c95c'),
  jadeSpirit: hexToAbgr('#34d399'),
  jadeDark: hexToAbgr('#0d5948'),
  jadeBright: hexToAbgr('#a7f3d0'),
  spiritWhite: hexToAbgr('#ecfdf5'),
  goldDark: hexToAbgr('#8a5c14'),
  goldHi: hexToAbgr('#fef08a'),
};

/**
 * High-detail pixel-art shrine scene for Senior Brother Đạo Sĩ Khắc Minh's remains
 * in Sub-Area 4B (Mộ Cổ Tướng Quân, X: 2250):
 * - Cracked laterite tomb pillar behind him
 * - Seated cross-legged meditation pose leaning against pillar
 * - Tattered scorched indigo Taoist robes, crooked wooden topknot cap & weathered face
 * - Cradling the crimson-glazed Bình Đan Sa Trấn Hỏa (before inspection)
 * - Snapped peach-wood ritual sword & half-burnt yellow paper talismans scattered around
 * - Soft flickering pale-cyan spirit wisp hovering nearby before inspection
 */
export function drawKhacMinhRemains(
  ctx: CanvasRenderingContext2D,
  x: number,
  floorY: number,
  time: number,
  hasRelics: boolean,
) {
  const cx = Math.round(x);
  const fy = Math.round(floorY);

  // 1. Cracked weathered laterite tomb pillar behind Khắc Minh
  ctx.save();
  // Pillar base plinth
  ctx.fillStyle = '#241412';
  ctx.fillRect(cx - 21, fy - 7, 36, 7);
  ctx.fillStyle = '#3d221c';
  ctx.fillRect(cx - 19, fy - 9, 32, 3);
  // Pillar shaft (reddish-ochre laterite stone blocks with soot shading)
  ctx.fillStyle = '#341c17';
  ctx.fillRect(cx - 16, fy - 58, 26, 49);
  ctx.fillStyle = '#4c2a21';
  ctx.fillRect(cx - 14, fy - 56, 20, 47);
  ctx.fillStyle = '#63372a';
  ctx.fillRect(cx - 13, fy - 55, 6, 44);
  // Horizontal laterite masonry mortar seams
  ctx.fillStyle = '#22120f';
  for (let my = fy - 48; my <= fy - 16; my += 11) {
    ctx.fillRect(cx - 16, my, 26, 1);
  }
  // Broken diagonal top edge of cracked pillar
  ctx.fillStyle = '#2a1612';
  ctx.fillRect(cx - 17, fy - 62, 17, 5);
  ctx.fillStyle = '#4c2a21';
  ctx.fillRect(cx - 15, fy - 61, 13, 3);
  ctx.fillStyle = '#3a2019';
  ctx.fillRect(cx - 13, fy - 65, 8, 4);
  // Deep vertical jagged fracture cracks & soot burn smudges on pillar
  ctx.fillStyle = '#140a09';
  ctx.fillRect(cx - 4, fy - 56, 2, 12);
  ctx.fillRect(cx - 3, fy - 45, 2, 10);
  ctx.fillRect(cx - 5, fy - 36, 2, 14);
  ctx.fillRect(cx + 3, fy - 40, 1, 16);
  ctx.fillStyle = 'rgba(18, 12, 14, 0.55)';
  ctx.fillRect(cx - 16, fy - 24, 26, 15);
  // Subtle ash dust & faint faded Daoist protection seal painted on upper pillar
  ctx.fillStyle = '#7c2d12';
  ctx.fillRect(cx - 10, fy - 46, 5, 11);
  ctx.fillStyle = '#9a3412';
  ctx.fillRect(cx - 9, fy - 44, 3, 2);
  ctx.fillRect(cx - 9, fy - 40, 3, 2);

  // 2. Scattered half-burnt yellow paper talismans (bùa giấy cháy dở) on the tomb stone floor
  const talismans = [
    { ox: -25, oy: -2, w: 7, h: 3, flip: false },
    { ox: 15, oy: -3, w: 8, h: 3, flip: true },
    { ox: 24, oy: -2, w: 6, h: 2, flip: false },
    { ox: -18, oy: -1, w: 5, h: 2, flip: true },
  ];
  for (const t of talismans) {
    // Charred ash border
    ctx.fillStyle = '#141112';
    ctx.fillRect(cx + t.ox - 1, fy + t.oy, t.w + 2, t.h + 1);
    // Aged yellow talisman paper
    ctx.fillStyle = '#d4b46a';
    ctx.fillRect(cx + t.ox, fy + t.oy, t.w - 1, t.h);
    // Scorched black burnt corner
    ctx.fillStyle = '#1c1716';
    ctx.fillRect(cx + t.ox + (t.flip ? 0 : t.w - 2), fy + t.oy, 2, t.h);
    // Tiny red cinnabar rune mark
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(cx + t.ox + 2, fy + t.oy + 1, 2, 1);
  }

  // 3. Snapped peach-wood ritual sword (kiếm gỗ đào gãy đôi) resting beside him
  // Hilt & lower snapped half leaning near his right knee (viewer left)
  ctx.fillStyle = '#17100c';
  ctx.fillRect(cx - 26, fy - 4, 15, 4);
  // Grip wrap & bronze guard
  ctx.fillStyle = '#2d3a5c';
  ctx.fillRect(cx - 25, fy - 3, 4, 2);
  ctx.fillStyle = '#b47d34';
  ctx.fillRect(cx - 21, fy - 4, 2, 4);
  // Lower peach-wood blade segment
  ctx.fillStyle = '#8c5332';
  ctx.fillRect(cx - 19, fy - 3, 7, 2);
  ctx.fillStyle = '#c28051';
  ctx.fillRect(cx - 19, fy - 3, 6, 1);
  // Snapped tip half resting slightly angled to the right on the flagstones
  ctx.fillStyle = '#17100c';
  ctx.fillRect(cx + 12, fy - 3, 10, 3);
  ctx.fillStyle = '#8c5332';
  ctx.fillRect(cx + 13, fy - 2, 8, 2);
  ctx.fillStyle = '#c28051';
  ctx.fillRect(cx + 14, fy - 2, 6, 1);
  ctx.fillStyle = '#e5c09b';
  ctx.fillRect(cx + 12, fy - 2, 1, 1); // splintered wood break edge

  ctx.restore();

  // 4. High-res Pixel Rig of Senior Brother Đạo Sĩ Khắc Minh seated cross-legged in meditation
  const rig = getEnemyRigCanvas();
  rig.clear();

  // Cross-legged seated indigo Taoist robe base & draped knees
  rig.fillQuad(
    { x: -11.5, y: -1 },
    { x: 12.0, y: -1 },
    { x: 9.2, y: -8.5 },
    { x: -9.5, y: -8.5 },
    KHAC_MINH_COL.robeDark,
    KHAC_MINH_COL.robeBase,
  );
  // Left & right folded knees with layered robe folds
  rig.fillCapsule(-9.2, -3.5, -2.0, -6.2, 3.0, KHAC_MINH_COL.robeBase, KHAC_MINH_COL.robeMid, KHAC_MINH_COL.robeDark);
  rig.fillCapsule(9.5, -3.5, 2.5, -6.0, 3.0, KHAC_MINH_COL.robeMid, KHAC_MINH_COL.robeHi, KHAC_MINH_COL.robeDark);
  // Tattered scorched robe edges & settled grey tomb ash across lower hem
  rig.setLocalPx(-10, -1, KHAC_MINH_COL.scorchDark);
  rig.setLocalPx(-7, -2, KHAC_MINH_COL.ashDust);
  rig.setLocalPx(-3, -1, KHAC_MINH_COL.scorchDark);
  rig.setLocalPx(4, -2, KHAC_MINH_COL.ashDust);
  rig.setLocalPx(9, -1, KHAC_MINH_COL.scorchDark);

  // Upright yet slightly slumped torso leaning gently back against the laterite pillar
  rig.fillCapsule(-1.8, -7.5, -0.6, -17.5, 5.2, KHAC_MINH_COL.robeBase, KHAC_MINH_COL.robeMid, KHAC_MINH_COL.robeDark);
  // Traditional Daoist cross-collar lapel (vạt chéo đạo bào) with faded silver-jade trim
  rig.fillCapsule(-4.2, -16.5, 2.2, -10.5, 1.0, KHAC_MINH_COL.robeTrim, KHAC_MINH_COL.robeHi, KHAC_MINH_COL.robeDark);
  rig.fillCapsule(3.2, -16.2, -1.2, -11.8, 0.9, KHAC_MINH_COL.robeTrim, KHAC_MINH_COL.robeHi, KHAC_MINH_COL.robeDark);
  // Ash dust settled along shoulders
  rig.setLocalPx(-4, -17, KHAC_MINH_COL.ashDust);
  rig.setLocalPx(-3, -18, KHAC_MINH_COL.ashDust);
  rig.setLocalPx(3, -17, KHAC_MINH_COL.ashDust);

  // Back & front wide indigo sleeves folded inward to cradle his chest
  rig.fillCapsule(-4.8, -15.5, -1.5, -10.0, 2.4, KHAC_MINH_COL.robeDark, KHAC_MINH_COL.robeBase, KHAC_MINH_COL.robeDark);
  rig.fillCapsule(4.2, -15.2, 2.6, -9.8, 2.5, KHAC_MINH_COL.robeMid, KHAC_MINH_COL.robeHi, KHAC_MINH_COL.robeDark);

  if (!hasRelics) {
    // Crimson-glazed Bình Đan Sa Trấn Hỏa tightly cradled against his chest
    rig.fillCircle(1.8, -10.2, 3.0, KHAC_MINH_COL.cinnabarDark, KHAC_MINH_COL.cinnabar);
    rig.setLocalPx(2, -11, KHAC_MINH_COL.cinnabarHi);
    rig.fillCapsule(1.8, -12.6, 1.8, -14.2, 1.15, KHAC_MINH_COL.vialGlaze, KHAC_MINH_COL.vialCore, KHAC_MINH_COL.robeDark);
    // Folded parchment edge of Thư Tuyệt Mệnh tucked beneath his fingers
    rig.fillQuad(
      { x: 3.6, y: -9.5 },
      { x: 6.4, y: -9.0 },
      { x: 6.0, y: -6.8 },
      { x: 3.4, y: -7.2 },
      KHAC_MINH_COL.parchment,
      KHAC_MINH_COL.parchment,
    );
    // Weathered hands clasping around the cinnabar vial
    rig.fillCircle(-0.8, -9.8, 1.35, KHAC_MINH_COL.skinShade, KHAC_MINH_COL.skinPale);
    rig.fillCircle(4.2, -10.2, 1.35, KHAC_MINH_COL.skinShade, KHAC_MINH_COL.skinPale);
  } else {
    // After relics are retrieved: hands clasped peacefully in meditation mudra on his lap
    rig.fillCircle(0.2, -8.8, 1.5, KHAC_MINH_COL.skinShade, KHAC_MINH_COL.skinPale);
    rig.fillCircle(2.2, -8.8, 1.4, KHAC_MINH_COL.skinShade, KHAC_MINH_COL.skinPale);
  }

  // Bowed weathered face tilted solemnly downward, loose dark hair locks & crooked wooden Taoist topknot cap
  const headX = 0.6;
  const headY = -22.2;
  rig.fillCircle(headX, headY, 3.3, KHAC_MINH_COL.skinShade, KHAC_MINH_COL.skinPale);
  // Closed downcast eyes & solemn brow shadow
  rig.setLocalPx(headX + 1, headY + 1, KHAC_MINH_COL.hairDark);
  rig.setLocalPx(headX + 2, headY + 1, KHAC_MINH_COL.hairDark);
  // Dark hair & loose strands framing temple and shoulder
  rig.fillCapsule(headX - 2.4, headY - 2.2, headX - 3.6, headY + 4.8, 1.35, KHAC_MINH_COL.hairDark, KHAC_MINH_COL.robeDark, KHAC_MINH_COL.hairDark);
  rig.fillCapsule(headX - 1.5, headY - 2.6, headX + 1.8, headY - 2.8, 1.3, KHAC_MINH_COL.hairDark, KHAC_MINH_COL.robeDark, KHAC_MINH_COL.hairDark);
  rig.setLocalPx(headX + 2, headY - 1, KHAC_MINH_COL.hairDark);
  rig.setLocalPx(headX + 3, headY + 2, KHAC_MINH_COL.hairDark);
  // Crooked wooden Taoist topknot cap (mũ đạo sĩ gỗ lệch) + wooden hairpin
  rig.fillQuad(
    { x: headX - 3.2, y: headY - 3.0 },
    { x: headX + 1.4, y: headY - 4.0 },
    { x: headX + 0.6, y: headY - 7.2 },
    { x: headX - 2.8, y: headY - 6.2 },
    KHAC_MINH_COL.woodCapDark,
    KHAC_MINH_COL.woodCap,
  );
  rig.fillCapsule(headX - 4.4, headY - 5.0, headX + 2.6, headY - 6.1, 0.55, KHAC_MINH_COL.woodCapHi, KHAC_MINH_COL.parchment, KHAC_MINH_COL.woodCapDark);

  rig.finalizeAndDraw(ctx, cx, fy, 1, 'normal');

  // 5. Soft flickering pale-cyan spirit wisp hovering nearby before inspection
  if (!hasRelics) {
    const wispX = cx + 9 + Math.sin(time * 2.1) * 3.2;
    const wispY = fy - 24 + Math.cos(time * 2.8) * 3.0;
    const pulse = 0.65 + Math.sin(time * 4.6) * 0.25;
    ctx.save();
    const grad = ctx.createRadialGradient(wispX, wispY, 1, wispX, wispY, 15);
    grad.addColorStop(0, `rgba(224, 249, 255, ${(0.88 * pulse).toFixed(2)})`);
    grad.addColorStop(0.4, `rgba(56, 189, 248, ${(0.45 * pulse).toFixed(2)})`);
    grad.addColorStop(1, 'rgba(14, 116, 144, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(wispX, wispY, 15, 0, Math.PI * 2);
    ctx.fill();
    // Crisp flickering spirit flame core + rising wisp tail
    ctx.fillStyle = '#cffafe';
    ctx.fillRect(Math.round(wispX) - 1, Math.round(wispY) - 2, 3, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(wispX), Math.round(wispY) - 1, 1, 2);
    ctx.fillStyle = '#67e8f9';
    ctx.fillRect(Math.round(wispX + Math.sin(time * 7) * 1.2), Math.round(wispY) - 5, 1, 2);
    // Tiny drifting pale-cyan spirit motes
    for (let i = 0; i < 3; i++) {
      const mPhase = (time * 0.8 + i * 0.33) % 1;
      const mx = cx + 2 + Math.sin(time * 2.5 + i * 2.1) * 10;
      const my = fy - 8 - mPhase * 28;
      ctx.globalAlpha = (1 - mPhase) * 0.72;
      ctx.fillStyle = i % 2 === 0 ? '#a5f3fc' : '#e0f2fe';
      ctx.fillRect(Math.round(mx), Math.round(my), 1, 1);
    }
    ctx.restore();
  }
}

/**
 * Ornate glowing golden-jade ancient Daoist talisman sigil etched on the ground
 * outside qualifying boss arenas (Dấu Triệu Hồi Trợ Chiến).
 */
export function drawSummonSign(
  ctx: CanvasRenderingContext2D,
  x: number,
  floorY: number,
  time: number,
  label: string,
  highlighted: boolean,
) {
  const cx = Math.round(x);
  const fy = Math.round(floorY);
  const pulse = 0.72 + Math.sin(time * 3.8) * 0.24;
  const boost = highlighted ? 1.22 : 1.0;

  ctx.save();
  // Soft upward golden-jade radiance mist above the floor sigil
  const auraGrad = ctx.createRadialGradient(cx, fy - 4, 2, cx, fy - 4, highlighted ? 34 : 26);
  auraGrad.addColorStop(0, `rgba(253, 224, 71, ${(0.34 * pulse * boost).toFixed(2)})`);
  auraGrad.addColorStop(0.5, `rgba(52, 211, 153, ${(0.24 * pulse * boost).toFixed(2)})`);
  auraGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.ellipse(cx, fy - 3, highlighted ? 34 : 26, highlighted ? 16 : 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Perspective-foreshortened outer golden rune ring etched into floor stones
  ctx.strokeStyle = `rgba(245, 199, 98, ${(0.88 * pulse).toFixed(2)})`;
  ctx.lineWidth = highlighted ? 1.6 : 1.2;
  ctx.beginPath();
  ctx.ellipse(cx, fy - 1, 21, 5.2, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Inner emerald-jade sacred seal ellipse
  ctx.strokeStyle = `rgba(52, 211, 153, ${(0.84 * pulse).toFixed(2)})`;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.ellipse(cx, fy - 1, 13.5, 3.2, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Etched archaic talisman calligraphy strokes across the floor sigil
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(cx - 10, fy - 2, 20, 1);
  ctx.fillRect(cx - 5, fy - 3, 10, 1);
  ctx.fillRect(cx - 6, fy, 12, 1);
  ctx.fillStyle = '#6ee7b7';
  ctx.fillRect(cx - 1, fy - 4, 2, 5);
  ctx.fillRect(cx - 16, fy - 2, 2, 2);
  ctx.fillRect(cx + 14, fy - 2, 2, 2);

  // Rising golden-jade spirit calligraphy motes
  for (let i = 0; i < 6; i++) {
    const phase = (time * 0.72 + i * 0.17) % 1;
    const ox = Math.sin(time * 2.4 + i * 1.9) * 14;
    const my = fy - 2 - phase * (highlighted ? 34 : 24);
    ctx.globalAlpha = Math.sin(phase * Math.PI) * (highlighted ? 0.92 : 0.68);
    ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#5eead4';
    ctx.fillRect(Math.round(cx + ox), Math.round(my), i % 3 === 0 ? 2 : 1, 2);
  }

  // Subtle hovering talisman diamond & crisp micro-label when player stands near
  if (highlighted) {
    const floatY = fy - 32 + Math.sin(time * 4.5) * 2.2;
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = '#14110f';
    ctx.fillRect(cx - 3, Math.round(floatY) - 3, 6, 6);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(cx - 2, Math.round(floatY) - 2, 4, 4);
    ctx.fillStyle = '#a7f3d0';
    ctx.fillRect(cx - 1, Math.round(floatY) - 1, 2, 2);

    ctx.font = 'bold 6px "Noto Serif", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(12, 10, 9, 0.85)';
    const textW = Math.max(48, label.length * 3.4 + 10);
    ctx.fillRect(Math.round(cx - textW / 2), Math.round(floatY) - 14, Math.round(textW), 9);
    ctx.strokeStyle = '#d4a44a';
    ctx.lineWidth = 0.7;
    ctx.strokeRect(Math.round(cx - textW / 2) + 0.5, Math.round(floatY) - 13.5, Math.round(textW) - 1, 8);
    ctx.fillStyle = '#fef3c7';
    ctx.fillText(label, cx, Math.round(floatY) - 7.5);
  }
  ctx.restore();
}

/**
 * Renders an autonomous summoned NPC companion wrapped in a translucent golden-jade spirit aura,
 * complete with rig animations (follow, melee combo, spell cast, dodge) and compact nameplate + HP bar.
 */
export function drawSummonCompanion(
  ctx: CanvasRenderingContext2D,
  c: SummonCompanionEntity,
  time: number,
) {
  const cx = Math.round(c.x + c.w / 2);
  const bottomY = Math.round(c.y + c.h);
  const isSummoning = c.state === 'summoning';
  const isDissipating = c.state === 'dissipating';
  const isAttack = c.state === 'attack';
  const isCast = c.state === 'cast';
  const isDeflect = c.state === 'deflect';
  const isDodge = c.state === 'dodge';

  const summonAlpha = isSummoning
    ? Math.min(1, 1 - c.stateTimer / 0.72)
    : isDissipating
      ? Math.max(0, c.stateTimer / 0.65)
      : isDodge
        ? 0.62
        : 0.94;

  ctx.save();
  // 1. Summon arrival pillar of golden-jade spirit light
  if (isSummoning) {
    const p = Math.max(0, Math.min(1, c.stateTimer / 0.72));
    const beamW = Math.round(14 + p * 22);
    ctx.globalAlpha = p * 0.65;
    const beamGrad = ctx.createLinearGradient(cx - beamW / 2, bottomY, cx + beamW / 2, bottomY);
    beamGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
    beamGrad.addColorStop(0.5, 'rgba(253, 224, 71, 0.9)');
    beamGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(cx - Math.round(beamW / 2), bottomY - 120, beamW, 122);
  }

  // 2. Translucent golden-jade spirit aura enveloping the summoned companion
  const auraPulse = 0.78 + Math.sin(time * 5.2) * 0.18;
  const spiritAura = ctx.createRadialGradient(cx, bottomY - 15, 2, cx, bottomY - 15, 24);
  spiritAura.addColorStop(0, `rgba(253, 224, 71, ${(0.34 * summonAlpha * auraPulse).toFixed(2)})`);
  spiritAura.addColorStop(0.52, `rgba(52, 211, 153, ${(0.22 * summonAlpha * auraPulse).toFixed(2)})`);
  spiritAura.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = spiritAura;
  ctx.beginPath();
  ctx.ellipse(cx, bottomY - 15, 19, 23, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rising golden-jade spirit sparks around companion
  for (let i = 0; i < 4; i++) {
    const sp = (time * 0.95 + i * 0.25) % 1;
    const sx = cx + Math.sin(time * 3.4 + i * 1.7) * 11;
    const sy = bottomY - 2 - sp * 32;
    ctx.globalAlpha = Math.sin(sp * Math.PI) * summonAlpha * 0.85;
    ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#6ee7b7';
    ctx.fillRect(Math.round(sx), Math.round(sy), 1, 2);
  }

  // 3. Detailed pixel rig for each summon archetype
  const rig = getEnemyRigCanvas();
  rig.clear();

  const moving = Math.abs(c.vx) > 12;
  const walk = moving ? Math.sin(c.animTime * 11) : 0;
  const breath = Math.sin(time * 3.1) * 0.6;
  const robeWave = Math.sin(time * 4.4) * 1.6 - (c.vx * c.facing) * 0.015;
  const hipY = -11 + (isDodge ? 2.5 : 0);
  const chestY = -19 + breath + (isDodge ? 2 : 0);
  const headY = -26 + breath + (isDodge ? 1.8 : 0);

  if (c.rigStyle === 'ha_bac_officer') {
    // Quan Võ Minh Đức (Xứ Hà Bắc — Spirit Ally):
    // Dark-indigo & gold-trimmed 16th-century Đại Việt martial officer tunic (chiến bào),
    // scholar-warrior topknot cap, and gleaming straight sword (trường kiếm).
    const stride = walk * 3.0;
    // Boots & officer leggings
    rig.fillCapsule(-1.5 - stride * 0.5, hipY, -2.5 - stride, -1, 1.45, MINH_DUC_COL.bootDark, MINH_DUC_COL.bootHi, MINH_DUC_COL.outline);
    rig.fillCapsule(1.5 + stride * 0.5, hipY, 2.5 + stride, -1, 1.45, MINH_DUC_COL.bootMid, MINH_DUC_COL.bootEdge, MINH_DUC_COL.outline);
    // Split indigo chiến bào skirts with gold hem
    rig.fillQuad(
      { x: -4.2, y: hipY },
      { x: 4.2, y: hipY },
      { x: 5.8 + stride * 0.45 + robeWave * 0.35, y: -2.5 },
      { x: -6.2 - stride * 0.45 + robeWave * 0.7, y: -2.5 },
      MINH_DUC_COL.indigoDark,
      MINH_DUC_COL.indigoHi,
    );
    rig.fillCapsule(
      -5.4 + robeWave * 0.6,
      -3.0,
      5.2 + robeWave * 0.3,
      -3.0,
      0.7,
      KHAC_MINH_COL.goldDark,
      KHAC_MINH_COL.goldSpirit,
      MINH_DUC_COL.indigoDark,
    );
    // Indigo officer torso & gilded cloud shoulder trim
    rig.fillCapsule(0, hipY, 0, chestY, 3.7, MINH_DUC_COL.indigoBase, MINH_DUC_COL.indigoBright, MINH_DUC_COL.indigoShadow);
    // Vermilion-gold officer waist sash & jade-gold belt plaque
    rig.fillCapsule(-3.5, hipY + 0.2, 3.5, hipY + 0.2, 1.15, MINH_DUC_COL.sashBase, MINH_DUC_COL.sashHi, MINH_DUC_COL.sashShadow);
    rig.fillCircle(0.5, hipY + 0.2, 1.4, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi);
    // Gold diagonal officer lapel trim
    rig.fillCapsule(-2.4, chestY - 0.5, 2.2, hipY - 1.5, 0.75, KHAC_MINH_COL.goldDark, KHAC_MINH_COL.goldSpirit, MINH_DUC_COL.indigoDark);
    // Empty scabbard hanging at hip
    rig.fillCapsule(-2.2, hipY + 0.5, -8.5 + robeWave * 0.3, hipY + 5.5, 0.9, MINH_DUC_COL.scabbardBase, MINH_DUC_COL.goldDark, MINH_DUC_COL.scabbardShadow);

    // Noble head, scholar-warrior topknot cap (mũ võ quan) & gold crest pin
    rig.fillCircle(0, headY, 2.75, MO_CO_COL.skin, MINH_DUC_COL.skinHi);
    rig.fillQuad(
      { x: -3.2, y: headY - 1.8 },
      { x: 3.1, y: headY - 1.8 },
      { x: 2.2, y: headY - 5.2 },
      { x: -2.5, y: headY - 5.2 },
      MINH_DUC_COL.capDark,
      MINH_DUC_COL.capHi,
    );
    rig.fillCapsule(-3.2, headY - 2.0, 3.1, headY - 2.0, 0.65, KHAC_MINH_COL.goldDark, KHAC_MINH_COL.goldHi, MINH_DUC_COL.capDark);
    rig.fillCircle(0.3, headY - 4.4, 1.15, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi);

    // Back arm (sword-finger poise / balance hand)
    const backHandX = isDeflect ? 2.5 : isCast ? 4.5 : -4.8;
    const backHandY = isDeflect ? chestY + 1 : isCast ? chestY - 4 : chestY + 3.5;
    rig.fillCapsule(-2.4, chestY + 1, backHandX, backHandY, 1.45, MINH_DUC_COL.sleeveBack, MINH_DUC_COL.indigoHi, MINH_DUC_COL.indigoShadow);

    // Front arm + Fine Đại Việt Straight Sword (Trường Kiếm Xứ Hà Bắc)
    const swingAng = isDeflect
      ? -1.18
      : isAttack
        ? c.comboStep % 2 === 0
          ? 0.12
          : -0.68
        : isCast
          ? -0.25
          : -0.45;
    const hx = (isDeflect ? 4.2 : 3.2) + Math.cos(swingAng) * 4.8;
    const hy = chestY + 1.8 + Math.sin(swingAng) * 4.8;
    const tipX = hx + Math.cos(swingAng) * 18.5;
    const tipY = hy + Math.sin(swingAng) * 18.5;
    rig.fillCapsule(2.2, chestY + 1, hx, hy, 1.5, MINH_DUC_COL.indigoBase, MINH_DUC_COL.indigoBright, MINH_DUC_COL.indigoShadow);
    // Sword blade (silvery-blue steel edged with golden spirit sheen)
    rig.fillCapsule(hx, hy, tipX, tipY, 1.05, MINH_DUC_COL.steelBase, MINH_DUC_COL.steelHi, MINH_DUC_COL.steelShadow);
    // Ornate golden crossguard & crimson pommel tassel
    rig.fillCircle(hx, hy, 1.65, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi);
    rig.fillCapsule(
      hx - Math.cos(swingAng) * 2.5,
      hy - Math.sin(swingAng) * 2.5,
      hx - Math.cos(swingAng) * 5.2 + robeWave * 0.2,
      hy - Math.sin(swingAng) * 5.2 + 2.2,
      0.7,
      MINH_DUC_COL.tasselBase,
      MINH_DUC_COL.tasselHi,
      MINH_DUC_COL.tasselShadow,
    );
  } else if (c.rigStyle === 'taoist_maiden') {
    // Nữ Đạo Sĩ Bảo Quyên (Spirit Ally): Indigo-jade Taoist robes, gold-jade spirit trim, peach-wood sword
    rig.fillQuad(
      { x: -3.8, y: hipY },
      { x: 3.8, y: hipY },
      { x: 5.2 + walk * 1.8 + robeWave * 0.3, y: 0 },
      { x: -5.8 - walk * 1.8 + robeWave, y: 0 },
      KHAC_MINH_COL.jadeDark,
      MO_CO_COL.indigoBase,
    );
    rig.fillCapsule(
      1.0,
      hipY,
      2.6 + robeWave * 0.6,
      -2,
      0.9,
      KHAC_MINH_COL.goldSpirit,
      KHAC_MINH_COL.jadeBright,
      KHAC_MINH_COL.jadeDark,
    );
    rig.fillCapsule(0, hipY, 0, chestY, 3.3, MO_CO_COL.indigoBase, KHAC_MINH_COL.jadeSpirit, KHAC_MINH_COL.jadeDark);
    rig.fillCapsule(-3.0, hipY, 3.0, hipY, 0.95, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi, KHAC_MINH_COL.jadeDark);
    rig.fillCircle(0, headY, 2.7, MO_CO_COL.skin, KHAC_MINH_COL.spiritWhite);
    rig.fillCircle(-1.2, headY - 2.6, 2.0, MO_CO_COL.hairDark, KHAC_MINH_COL.jadeDark);
    rig.fillCapsule(-4.2, headY - 3.2, 2.5, headY - 3.0, 0.6, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi, KHAC_MINH_COL.jadeDark);
    rig.fillCapsule(-2.2, headY + 1, -4.4 + robeWave * 0.4, chestY + 5, 1.2, MO_CO_COL.hairDark, KHAC_MINH_COL.jadeDark, MO_CO_COL.hairDark);

    const castRaise = isCast ? -6 : 0;
    rig.fillCapsule(-2.2, chestY + 1, -5.2, chestY + 4 + castRaise, 1.4, KHAC_MINH_COL.jadeDark, MO_CO_COL.indigoBase, KHAC_MINH_COL.jadeDark);
    if (isCast) {
      rig.fillQuad(
        { x: 5.5, y: chestY - 7 },
        { x: 8.5, y: chestY - 7 },
        { x: 9.0, y: chestY - 1 },
        { x: 6.0, y: chestY - 1 },
        KHAC_MINH_COL.goldSpirit,
        KHAC_MINH_COL.goldHi,
      );
    }

    const swingAng = isAttack
      ? c.comboStep % 2 === 0
        ? 0.18
        : -0.58
      : isCast
        ? -1.35
        : -0.42;
    const hx = 3.2 + Math.cos(swingAng) * 5.2;
    const hy = chestY + 2 + Math.sin(swingAng) * 5.2;
    const tipX = hx + Math.cos(swingAng) * 16;
    const tipY = hy + Math.sin(swingAng) * 16;
    rig.fillCapsule(2.0, chestY + 1, hx, hy, 1.5, MO_CO_COL.indigoBase, KHAC_MINH_COL.jadeSpirit, KHAC_MINH_COL.jadeDark);
    rig.fillCapsule(hx, hy, tipX, tipY, 1.15, KHAC_MINH_COL.peachWoodHi, KHAC_MINH_COL.goldHi, KHAC_MINH_COL.jadeDark);
    rig.fillCircle(hx, hy, 1.6, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi);
  } else {
    // Nhạc Sư Mạc Thanh Âm (Spirit Ally): Flowing jade-gold court musician robe & jade chime baton
    rig.fillQuad(
      { x: -4.2, y: hipY },
      { x: 4.2, y: hipY },
      { x: 5.6 + walk * 1.8 + robeWave * 0.3, y: 0 },
      { x: -6.2 - walk * 1.8 + robeWave, y: 0 },
      KHAC_MINH_COL.jadeDark,
      KHAC_MINH_COL.jadeSpirit,
    );
    rig.fillCapsule(0, hipY, 0, chestY, 3.6, KHAC_MINH_COL.jadeSpirit, KHAC_MINH_COL.jadeBright, KHAC_MINH_COL.jadeDark);
    rig.fillCapsule(-1.5, chestY + 1, 1.8, -4, 1.1, KHAC_MINH_COL.goldDark, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.jadeDark);
    rig.fillCircle(0, headY, 2.8, MO_CO_COL.skin, KHAC_MINH_COL.spiritWhite);
    rig.fillCapsule(1.0, headY + 2.2, 2.2, headY + 6.0, 1.1, KHAC_MINH_COL.spiritWhite, KHAC_MINH_COL.jadeBright, KHAC_MINH_COL.jadeDark);
    rig.fillCircle(-0.6, headY - 3.0, 1.9, KHAC_MINH_COL.jadeDark, KHAC_MINH_COL.goldSpirit);
    rig.fillCapsule(-3.5, headY - 3.4, 2.8, headY - 3.4, 0.55, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.goldHi, KHAC_MINH_COL.jadeDark);
    const swingAng = isAttack
      ? c.comboStep % 2 === 0
        ? 0.25
        : -0.65
      : isCast
        ? -1.2
        : -0.35;
    const hx = 3.5 + Math.cos(swingAng) * 5.6;
    const hy = chestY + 2 + Math.sin(swingAng) * 5.6;
    const tipX = hx + Math.cos(swingAng) * 15;
    const tipY = hy + Math.sin(swingAng) * 15;
    rig.fillCapsule(2.0, chestY + 1, hx, hy, 1.7, KHAC_MINH_COL.jadeDark, KHAC_MINH_COL.jadeSpirit, KHAC_MINH_COL.jadeDark);
    rig.fillCapsule(hx, hy, tipX, tipY, 1.2, KHAC_MINH_COL.goldSpirit, KHAC_MINH_COL.jadeBright, KHAC_MINH_COL.jadeDark);
    rig.fillCircle(tipX, tipY, 2.4, KHAC_MINH_COL.jadeSpirit, KHAC_MINH_COL.goldHi);
  }

  ctx.globalAlpha = summonAlpha;
  const variant = c.hitFlashTimer > 0 ? 'flash' : 'normal';
  rig.finalizeAndDraw(ctx, cx, bottomY, c.facing, variant);

  // 4. Golden-jade weapon slash arc / deflect parry flare / spell cast halo
  if (isDeflect) {
    ctx.globalAlpha = 0.92 * summonAlpha;
    const parryX = cx + c.facing * 11;
    const parryY = bottomY - 17;
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(parryX, parryY, 10 + Math.sin(time * 28) * 1.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(parryX - 1, parryY - 7, 2, 14);
    ctx.fillRect(parryX - 7, parryY - 1, 14, 2);
  } else if (isAttack && c.stateTimer > 0.08) {
    ctx.globalAlpha = 0.82 * summonAlpha;
    ctx.strokeStyle =
      c.rigStyle === 'ha_bac_officer'
        ? '#fef08a'
        : c.rigStyle === 'taoist_maiden'
          ? '#fde047'
          : '#5eead4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const arcCx = cx + c.facing * 12;
    const arcCy = bottomY - 16;
    if (c.facing === 1) {
      ctx.arc(arcCx, arcCy, 18, -1.15, 0.88);
    } else {
      ctx.arc(arcCx, arcCy, 18, Math.PI - 0.88, Math.PI + 1.15);
    }
    ctx.stroke();
  } else if (isCast) {
    ctx.globalAlpha = 0.76 * summonAlpha;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx + c.facing * 10, bottomY - 18, 9 + Math.sin(time * 18) * 2, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 5. Compact Ally Nameplate + HP Bar above head (when active & not dissipating)
  if (!isDissipating) {
    const barW = 36;
    const barH = 3;
    const barX = Math.round(cx - barW / 2);
    const barY = bottomY - 38;
    const hpRatio = Math.max(0, Math.min(1, c.hp / Math.max(1, c.maxHp)));

    ctx.globalAlpha = 0.94;
    ctx.font = 'bold 5.5px "Noto Serif", serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(10, 12, 11, 0.85)';
    ctx.fillText(c.name, cx + 0.6, barY - 2.4);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(c.name, cx, barY - 3);

    ctx.fillStyle = '#0c110f';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.fillStyle = '#1f2e28';
    ctx.fillRect(barX, barY, barW, barH);
    const fillW = Math.round(barW * hpRatio);
    if (fillW > 0) {
      const hpGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      hpGrad.addColorStop(0, '#10b981');
      hpGrad.addColorStop(0.65, '#34d399');
      hpGrad.addColorStop(1, '#fde047');
      ctx.fillStyle = hpGrad;
      ctx.fillRect(barX, barY, fillW, barH);
    }
  }

  ctx.restore();
}

const MINH_DUC_COL = {
  outline: hexToAbgr('#0b0e17'),
  bootDark: hexToAbgr('#171d2e'),
  bootMid: hexToAbgr('#1d2740'),
  bootHi: hexToAbgr('#2a3754'),
  bootEdge: hexToAbgr('#33466b'),
  indigoShadow: hexToAbgr('#0e1526'),
  indigoDark: hexToAbgr('#1a2540'),
  indigoBase: hexToAbgr('#1d2b4d'),
  indigoHi: hexToAbgr('#2c3f6b'),
  indigoBright: hexToAbgr('#3a5591'),
  sleeveBack: hexToAbgr('#162038'),
  capDark: hexToAbgr('#161e33'),
  capHi: hexToAbgr('#2b3b61'),
  sashShadow: hexToAbgr('#3b0c10'),
  sashBase: hexToAbgr('#8f1f26'),
  sashHi: hexToAbgr('#d64541'),
  goldDark: hexToAbgr('#b38332'),
  goldMid: hexToAbgr('#d4a24a'),
  goldHi: hexToAbgr('#f5c762'),
  goldBright: hexToAbgr('#fef08a'),
  scabbardShadow: hexToAbgr('#120a07'),
  scabbardBase: hexToAbgr('#2b1a12'),
  scabbardHi: hexToAbgr('#523424'),
  hiltBase: hexToAbgr('#3b2416'),
  steelShadow: hexToAbgr('#2c4263'),
  steelBase: hexToAbgr('#a8c7e8'),
  steelHi: hexToAbgr('#f8fbff'),
  tasselShadow: hexToAbgr('#450a0a'),
  tasselBase: hexToAbgr('#b91c1c'),
  tasselHi: hexToAbgr('#f87171'),
  skinHi: hexToAbgr('#fff3dc'),
};

/**
 * Renders Quan Võ Minh Đức (Xứ Hà Bắc) standing in the Đền Tản Viên Hub courtyard:
 * Noble 16th-century Đại Việt martial officer in dark-indigo & gold-trimmed chiến bào,
 * scholar-warrior topknot cap, fine straight sword at his hip, and warm open posture.
 */
export function renderMinhDucNpcRig(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  time: number,
  facing: 1 | -1 = 1,
  swornAlly = false,
) {
  const rig = getEnemyRigCanvas();
  rig.clear();

  const breath = Math.sin(time * 2.3) * 0.55;
  const robeSway = Math.sin(time * 1.9) * 1.1;
  const gesture = Math.sin(time * 2.0) * 0.8;

  const hipY = -11.5;
  const chestY = -20.0 + breath;
  const headY = -27.2 + breath;

  // Ground shadow
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath();
  ctx.ellipse(Math.round(x), Math.round(baseY), 10, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Officer boots & dark leggings
  rig.fillCapsule(-2.0, hipY + 1, -2.5, -1, 1.4, MINH_DUC_COL.bootDark, MINH_DUC_COL.bootHi, MINH_DUC_COL.outline);
  rig.fillCapsule(2.0, hipY + 1, 2.6, -1, 1.4, MINH_DUC_COL.bootMid, MINH_DUC_COL.bootEdge, MINH_DUC_COL.outline);

  // Dark-indigo officer chiến bào lower skirt with gold trim border
  rig.fillQuad(
    { x: -4.4, y: hipY },
    { x: 4.4, y: hipY },
    { x: 5.8 + robeSway * 0.4, y: -2.2 },
    { x: -6.0 + robeSway * 0.7, y: -2.2 },
    MINH_DUC_COL.indigoDark,
    MINH_DUC_COL.indigoHi,
  );
  rig.fillCapsule(-5.6 + robeSway * 0.65, -2.6, 5.4 + robeSway * 0.35, -2.6, 0.75, MINH_DUC_COL.goldDark, MINH_DUC_COL.goldHi, MINH_DUC_COL.indigoShadow);

  // Torso (dark-indigo tunic with gold-embroidered collar & officer breastplate motif)
  rig.fillCapsule(0, hipY, 0, chestY, 3.8, MINH_DUC_COL.indigoBase, MINH_DUC_COL.indigoBright, MINH_DUC_COL.indigoShadow);
  // Gold collar & lapel piping
  rig.fillCapsule(-2.6, chestY - 0.6, 2.4, hipY - 1.4, 0.75, MINH_DUC_COL.goldDark, MINH_DUC_COL.goldHi, MINH_DUC_COL.indigoDark);
  rig.fillCircle(0.2, chestY + 2.5, 1.55, MINH_DUC_COL.goldMid, MINH_DUC_COL.goldBright);
  // Crimson-gold martial officer waist sash + jade-gold buckle
  rig.fillCapsule(-3.7, hipY + 0.1, 3.7, hipY + 0.1, 1.2, MINH_DUC_COL.sashBase, MINH_DUC_COL.sashHi, MINH_DUC_COL.sashShadow);
  rig.fillCircle(0.4, hipY + 0.1, 1.45, MINH_DUC_COL.goldHi, MINH_DUC_COL.goldBright);
  // Flowing crimson sash tail
  rig.fillCapsule(1.6, hipY + 0.8, 2.8 + robeSway * 0.6, -3.5, 0.8, MINH_DUC_COL.sashBase, MINH_DUC_COL.sashHi, MINH_DUC_COL.sashShadow);

  // Fine Straight Sword (Trường Kiếm) at his hip — lacquer scabbard, gold fittings, crimson tassel
  rig.fillCapsule(-1.2, hipY + 0.8, -11.5, hipY + 6.4, 1.05, MINH_DUC_COL.scabbardBase, MINH_DUC_COL.scabbardHi, MINH_DUC_COL.scabbardShadow);
  rig.fillCapsule(-10.8, hipY + 6.0, -11.8, hipY + 6.6, 1.1, MINH_DUC_COL.goldMid, MINH_DUC_COL.goldBright, MINH_DUC_COL.scabbardBase);
  // Guard & hilt rising forward at hip
  rig.fillCircle(-1.0, hipY + 0.7, 1.65, MINH_DUC_COL.goldMid, MINH_DUC_COL.goldBright);
  rig.fillCapsule(-0.6, hipY + 0.4, 2.6, hipY - 1.4, 0.95, MINH_DUC_COL.hiltBase, MINH_DUC_COL.goldMid, MINH_DUC_COL.scabbardShadow);
  rig.fillCapsule(2.6, hipY - 1.4, 3.8 + robeSway * 0.35, hipY + 2.0, 0.7, MINH_DUC_COL.tasselBase, MINH_DUC_COL.tasselHi, MINH_DUC_COL.tasselShadow);

  // Back arm resting warmly on the sword hilt
  rig.fillCapsule(-2.4, chestY + 1.0, 1.2, hipY - 0.8, 1.5, MINH_DUC_COL.sleeveBack, MINH_DUC_COL.indigoHi, MINH_DUC_COL.indigoShadow);

  // Front arm in open, welcoming salute posture
  rig.fillCapsule(2.5, chestY + 1.0, 6.4, chestY + 4.4 + gesture * 0.5, 1.45, MINH_DUC_COL.indigoBase, MINH_DUC_COL.indigoBright, MINH_DUC_COL.indigoShadow);
  rig.fillCircle(6.7, chestY + 4.4 + gesture * 0.5, 1.15, MO_CO_COL.skin, MINH_DUC_COL.skinHi);

  // Head & warm expression + Đại Việt scholar-warrior topknot cap (mũ võ quan)
  rig.fillCircle(0, headY, 2.8, MO_CO_COL.skin, MINH_DUC_COL.skinHi);
  // Hair & dark-indigo officer cap with gilded band & top crest
  rig.fillQuad(
    { x: -3.3, y: headY - 1.8 },
    { x: 3.1, y: headY - 1.8 },
    { x: 2.3, y: headY - 5.4 },
    { x: -2.6, y: headY - 5.4 },
    MINH_DUC_COL.capDark,
    MINH_DUC_COL.capHi,
  );
  rig.fillCapsule(-3.3, headY - 2.0, 3.1, headY - 2.0, 0.7, MINH_DUC_COL.goldDark, MINH_DUC_COL.goldHi, MINH_DUC_COL.capDark);
  rig.fillCircle(0.2, headY - 4.5, 1.2, MINH_DUC_COL.goldHi, MINH_DUC_COL.goldBright);
  // Small dark trailing cap ribbons
  rig.fillCapsule(-2.8, headY - 1.6, -5.2 + robeSway * 0.45, headY + 3.2, 0.65, MINH_DUC_COL.capDark, MINH_DUC_COL.capHi, MINH_DUC_COL.outline);

  rig.finalizeAndDraw(ctx, Math.round(x), Math.round(baseY), facing, 'normal');

  // Subtle golden comrade emblem spark when player has sworn companionship with Minh Đức
  if (swornAlly) {
    ctx.save();
    const glow = 0.55 + Math.sin(time * 3.6) * 0.28;
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#fde047';
    ctx.fillRect(Math.round(x) - 1, Math.round(baseY - 37 + Math.sin(time * 2.8) * 1.5), 2, 2);
    ctx.fillStyle = '#6ee7b7';
    ctx.fillRect(Math.round(x), Math.round(baseY - 39 + Math.sin(time * 2.8) * 1.5), 1, 1);
    ctx.restore();
  }
}






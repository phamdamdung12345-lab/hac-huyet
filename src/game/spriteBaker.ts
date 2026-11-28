import { PixelGridSpec } from './spriteDataPlayer';

export interface DecodedPixel {
  x: number;
  y: number;
  color: string;
}

export interface BakedSpriteSet {
  width: number;
  height: number;
  bottomRow: number; // 1-indexed lowest non-empty pixel row for exact ground contact
  right: HTMLCanvasElement;
  left: HTMLCanvasElement;
  flashRight: HTMLCanvasElement;
  flashLeft: HTMLCanvasElement;
  crimsonGhostRight: HTMLCanvasElement;
  crimsonGhostLeft: HTMLCanvasElement;
}

// Pure deterministic decoder (unit-testable in Node without DOM)
export function decodePixelGrid(spec: PixelGridSpec): {
  pixels: DecodedPixel[];
  unknownGlyphs: string[];
  bottomRow: number;
} {
  const pixels: DecodedPixel[] = [];
  const unknownSet = new Set<string>();
  let maxY = -1;

  for (let y = 0; y < spec.rows.length; y++) {
    const row = spec.rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ' ') continue;
      const color = spec.palette[ch];
      if (!color) {
        unknownSet.add(ch);
        continue;
      }
      pixels.push({ x, y, color });
      if (y > maxY) maxY = y;
    }
  }

  return {
    pixels,
    unknownGlyphs: Array.from(unknownSet),
    bottomRow: maxY >= 0 ? maxY + 1 : spec.height,
  };
}

function createOffscreenCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = false;
  }
  return canvas;
}

// 4x4 Ordered Bayer matrix for authentic 16-bit circular pixel-dithered light halos
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

// Pre-bakes a crisp circular pixel-dithered glow canvas ONCE at startup using ImageData (<1ms, zero square boxes)
export function bakeCircularPixelHalo(
  radius: number,
  r: number,
  g: number,
  b: number,
  maxAlpha: number,
): HTMLCanvasElement {
  const size = radius * 2;
  const canvas = createOffscreenCanvas(size, size);
  const ctx = canvas.getContext('2d')!;
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  for (let y = 0; y < size; y++) {
    const dy = y - radius + 0.5;
    for (let x = 0; x < size; x++) {
      const dx = x - radius + 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist >= radius) continue;

      const norm = 1 - dist / radius;
      const falloff = norm * norm;
      const bayer = (BAYER_4X4[y & 3][x & 3] + 0.5) / 16;

      const steps = 5;
      const scaled = falloff * steps;
      const band = Math.floor(scaled);
      const frac = scaled - band;
      const finalBand = band + (frac > bayer ? 1 : 0);
      if (finalBand <= 0) continue;

      const idx = (y * size + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = Math.min(255, Math.round((finalBand / steps) * maxAlpha * 255));
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas;
}

export function bakeSpriteSet(spec: PixelGridSpec): BakedSpriteSet {
  const { pixels, bottomRow } = decodePixelGrid(spec);
  const w = spec.width;
  const h = spec.height;

  const right = createOffscreenCanvas(w, h);
  const left = createOffscreenCanvas(w, h);
  const flashRight = createOffscreenCanvas(w, h);
  const flashLeft = createOffscreenCanvas(w, h);
  const crimsonGhostRight = createOffscreenCanvas(w, h);
  const crimsonGhostLeft = createOffscreenCanvas(w, h);

  const rCtx = right.getContext('2d')!;
  const lCtx = left.getContext('2d')!;
  const frCtx = flashRight.getContext('2d')!;
  const flCtx = flashLeft.getContext('2d')!;
  const crCtx = crimsonGhostRight.getContext('2d')!;
  const clCtx = crimsonGhostLeft.getContext('2d')!;

  for (let i = 0; i < pixels.length; i++) {
    const { x, y, color } = pixels[i];
    const mx = w - 1 - x;

    rCtx.fillStyle = color;
    rCtx.fillRect(x, y, 1, 1);

    lCtx.fillStyle = color;
    lCtx.fillRect(mx, y, 1, 1);

    // Pure bright hit-flash silhouette (preserving outline contrast slightly)
    const isDarkOutline =
      color === '#090507' ||
      color === '#080407' ||
      color === '#080406' ||
      color === '#080508' ||
      color === '#070306';
    const flashColor = isDarkOutline ? '#ffd9cc' : '#ffffff';
    frCtx.fillStyle = flashColor;
    frCtx.fillRect(x, y, 1, 1);
    flCtx.fillStyle = flashColor;
    flCtx.fillRect(mx, y, 1, 1);

    // Katana ZERO / Blasphemous crimson dash afterimage tint
    const ghostColor = isDarkOutline ? '#540a14' : '#e62236';
    crCtx.fillStyle = ghostColor;
    crCtx.fillRect(x, y, 1, 1);
    clCtx.fillStyle = ghostColor;
    clCtx.fillRect(mx, y, 1, 1);
  }

  return {
    width: w,
    height: h,
    bottomRow,
    right,
    left,
    flashRight,
    flashLeft,
    crimsonGhostRight,
    crimsonGhostLeft,
  };
}

export class SpriteAtlas {
  private cache = new Map<string, BakedSpriteSet>();
  private halos = new Map<string, HTMLCanvasElement>();

  public register(key: string, spec: PixelGridSpec) {
    if (!this.cache.has(key)) {
      this.cache.set(key, bakeSpriteSet(spec));
    }
  }

  public registerHalo(
    key: string,
    radius: number,
    r: number,
    g: number,
    b: number,
    maxAlpha: number,
  ) {
    if (!this.halos.has(key)) {
      this.halos.set(key, bakeCircularPixelHalo(radius, r, g, b, maxAlpha));
    }
  }

  public get(key: string): BakedSpriteSet {
    const found = this.cache.get(key);
    if (!found) {
      throw new Error(`Sprite "${key}" not baked in SpriteAtlas`);
    }
    return found;
  }

  public getHalo(key: string): HTMLCanvasElement {
    const found = this.halos.get(key);
    if (!found) {
      throw new Error(`Halo "${key}" not baked in SpriteAtlas`);
    }
    return found;
  }

  public has(key: string): boolean {
    return this.cache.has(key);
  }
}

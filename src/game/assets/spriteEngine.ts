/**
 * Reusable Indexed Pixel-Art Sprite Baker & Renderer for Hắc Huyết.
 * Bakes multi-tone pixel-art character rows into cached offscreen canvases
 * with crisp integer nearest-neighbor rendering (zero smooth/blur).
 * Automatically trims trailing blank bottom rows so feet always rest flush on ground.
 */

const spriteCache = new Map<string, HTMLCanvasElement>();

export function bakeIndexedSprite(
  cacheKey: string,
  rows: string[],
  palette: Record<string, string>,
  flipH: boolean = false,
  trimBottom: boolean = true,
): HTMLCanvasElement {
  const fullKey = `${cacheKey}${flipH ? '::flip' : ''}${trimBottom ? '' : '::notrim'}`;
  const cached = spriteCache.get(fullKey);
  if (cached) return cached;

  let effectiveRows = rows;
  if (trimBottom) {
    let lastNonEmpty = rows.length - 1;
    while (lastNonEmpty > 0) {
      const r = rows[lastNonEmpty];
      let hasPixel = false;
      for (let i = 0; i < r.length; i++) {
        const ch = r[i];
        if (ch !== '.' && ch !== ' ' && palette[ch]) {
          hasPixel = true;
          break;
        }
      }
      if (hasPixel) break;
      lastNonEmpty--;
    }
    effectiveRows = rows.slice(0, lastNonEmpty + 1);
  }

  const h = effectiveRows.length;
  const w = effectiveRows.reduce((m, r) => Math.max(m, r.length), 0);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, w);
  canvas.height = Math.max(1, h);

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = false;
    for (let y = 0; y < h; y++) {
      const row = effectiveRows[y];
      for (let x = 0; x < row.length; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const color = palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        const drawX = flipH ? w - 1 - x : x;
        ctx.fillRect(drawX, y, 1, 1);
      }
    }
  }

  spriteCache.set(fullKey, canvas);
  return canvas;
}

export function drawBakedSprite(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  x: number,
  y: number,
  anchorX: number = 0.5,
  anchorY: number = 1.0,
  scaleX: number = 1,
  scaleY: number = 1,
): void {
  const prevSmooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;
  const dw = Math.round(canvas.width * Math.abs(scaleX));
  const dh = Math.round(canvas.height * Math.abs(scaleY));
  const dx = Math.floor(x - dw * anchorX);
  const dy = Math.floor(y - dh * anchorY);
  if (scaleX < 0) {
    ctx.save();
    ctx.translate(Math.floor(x), Math.floor(y));
    ctx.scale(-1, 1);
    ctx.drawImage(canvas, Math.floor(-dw * anchorX), Math.floor(-dh * anchorY), dw, dh);
    ctx.restore();
  } else {
    ctx.drawImage(canvas, dx, dy, dw, dh);
  }
  ctx.imageSmoothingEnabled = prevSmooth;
}

/**
 * Original 2D Pixel-Art VFX Engine for Hắc Huyết.
 * 100% custom-built for crisp integer-snapped Blasphemous / Emberwick aesthetics,
 * lightweight 60fps particle budgets, and dynamic lightmap integration.
 */

export interface VfxLight {
  x: number;
  y: number;
  radius: number;
  color: string;
  intensity: number;
}

export interface VfxSpawnOpts {
  flip?: boolean;
  scale?: number;
  palette?: string[];
  angle?: number;
  layer?: 'back' | 'front' | 'both';
}

export interface VfxParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  glowColor?: string;
  gravity: number;
  drag: number;
  kind: 'spark' | 'smoke' | 'ember' | 'droplet' | 'shard' | 'leaf' | 'rune';
  rot: number;
  vrot: number;
}

export interface VfxInstance {
  key: string;
  x: number;
  y: number;
  flip: boolean;
  scale: number;
  angle: number;
  layer: 'back' | 'front' | 'both';
  t: number;
  duration: number;
  seed: number;
  palette: string[];
  particles: VfxParticle[];
  data: Record<string, number>;
  lightColor: string;
  lightRadius: number;
  lightIntensity: number;
}

export interface VfxDefinition {
  duration: number;
  defaultScale: number;
  defaultPalette: string[];
  lightColor: string;
  lightRadius: number;
  lightIntensity: number;
  init?: (inst: VfxInstance, rng: () => number) => void;
  update?: (inst: VfxInstance, dt: number, rng: () => number) => void;
  drawBack?: (ctx: CanvasRenderingContext2D, inst: VfxInstance) => void;
  drawFront: (ctx: CanvasRenderingContext2D, inst: VfxInstance) => void;
}

export function makeRng(seed: number): () => number {
  let s = (seed | 0) ^ 0x9e3779b9;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function easeOutCubic(t: number): number {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

export function easeOutExpo(t: number): number {
  const c = clamp01(t);
  return c >= 1 ? 1 : 1 - Math.pow(2, -10 * c);
}

/** Crisp integer pixel rectangle */
export function pxRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
}

/** Crisp pixel-snapped circle/puff for smoke, orbs & splashes */
export function pxDisc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
): void {
  const r = Math.floor(radius);
  if (r <= 0) return;
  const ix = Math.floor(cx);
  const iy = Math.floor(cy);
  ctx.fillStyle = color;
  if (r === 1) {
    ctx.fillRect(ix, iy, 2, 2);
    return;
  }
  for (let dy = -r; dy <= r; dy++) {
    const dx = Math.floor(Math.sqrt(r * r - dy * dy));
    ctx.fillRect(ix - dx, iy + dy, dx * 2 + 1, 1);
  }
}

/** Crisp 4-point pixel starburst flare */
export function pxStarburst(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  armLen: number,
  coreRadius: number,
  coreColor: string,
  armColor: string,
): void {
  const ix = Math.floor(cx);
  const iy = Math.floor(cy);
  const len = Math.floor(armLen);
  if (len <= 1) return;
  ctx.fillStyle = armColor;
  ctx.fillRect(ix - len, iy, len * 2 + 1, 1);
  ctx.fillRect(ix, iy - len, 1, len * 2 + 1);
  const diag = Math.floor(len * 0.45);
  for (let i = 1; i <= diag; i++) {
    ctx.fillRect(ix - i, iy - i, 1, 1);
    ctx.fillRect(ix + i, iy - i, 1, 1);
    ctx.fillRect(ix - i, iy + i, 1, 1);
    ctx.fillRect(ix + i, iy + i, 1, 1);
  }
  pxDisc(ctx, ix, iy, Math.max(1, Math.floor(coreRadius)), coreColor);
}

/**
 * High-craft pixel-snapped tapered crescent slash ribbon.
 * Draws dark outline -> outer elemental trail -> bright inner ribbon -> white-hot core.
 */
export function pxSlashArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radiusX: number,
  radiusY: number,
  startAngle: number,
  endAngle: number,
  maxThickness: number,
  palette: string[],
  alpha: number,
): void {
  if (alpha <= 0.02 || maxThickness <= 0.5) return;
  const steps = Math.max(14, Math.min(34, Math.round(Math.abs(endAngle - startAngle) * 14)));
  const outlineCol = palette[0] ?? '#140812';
  const darkCol = palette[1] ?? '#6e162e';
  const midCol = palette[2] ?? '#d93855';
  const brightCol = palette[3] ?? '#ff9ab0';
  const coreCol = palette[4] ?? '#ffffff';

  const prevAlpha = ctx.globalAlpha;
  ctx.globalAlpha = prevAlpha * clamp01(alpha);

  const drawBand = (thicknessScale: number, radOffset: number, color: string) => {
    ctx.fillStyle = color;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const taper = Math.sin(u * Math.PI);
      const thick = Math.max(1, Math.round(maxThickness * thicknessScale * Math.pow(taper, 0.72)));
      const a = startAngle + (endAngle - startAngle) * u;
      const rx = radiusX + radOffset;
      const ry = radiusY + radOffset * 0.75;
      const px = Math.floor(cx + Math.cos(a) * rx - thick * 0.5);
      const py = Math.floor(cy + Math.sin(a) * ry - thick * 0.5);
      ctx.fillRect(px, py, thick, thick);
    }
  };

  drawBand(1.18, -1, outlineCol);
  drawBand(0.95, 0, darkCol);
  drawBand(0.72, 1, midCol);
  drawBand(0.45, 2, brightCol);
  drawBand(0.22, 2.5, coreCol);

  ctx.globalAlpha = prevAlpha;
}

/** Pixel-snapped expanding ground or air shockwave ellipse */
export function pxShockRing(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  color: string,
  thickness: number = 2,
): void {
  const segs = Math.max(16, Math.min(40, Math.round((rx + ry) * 0.6)));
  ctx.fillStyle = color;
  const t = Math.max(1, Math.round(thickness));
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const x = Math.floor(cx + Math.cos(a) * rx);
    const y = Math.floor(cy + Math.sin(a) * ry);
    ctx.fillRect(x, y, t, t);
  }
}

/** Pixel-snapped jagged lightning bolt between two points */
export function pxLightningBolt(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  jitter: number,
  seed: number,
  outerColor: string,
  coreColor: string,
  thickness: number = 2,
): void {
  const rng = makeRng(seed);
  const segs = 10;
  const pts: Array<[number, number]> = [[x0, y0]];
  for (let i = 1; i < segs; i++) {
    const u = i / segs;
    const bx = x0 + (x1 - x0) * u + (rng() - 0.5) * jitter * 2;
    const by = y0 + (y1 - y0) * u + (rng() - 0.5) * jitter * 0.5;
    pts.push([Math.floor(bx), Math.floor(by)]);
  }
  pts.push([x1, y1]);

  const drawSegs = (col: string, w: number) => {
    ctx.fillStyle = col;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[i + 1];
      const dist = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay)));
      for (let s = 0; s <= dist; s += 2) {
        const u = s / dist;
        ctx.fillRect(Math.floor(ax + (bx - ax) * u - w * 0.5), Math.floor(ay + (by - ay) * u - w * 0.5), w, w);
      }
    }
  };

  drawSegs(outerColor, thickness + 2);
  drawSegs(coreColor, Math.max(1, thickness));
}

export function spawnVfxParticle(
  inst: VfxInstance,
  p: Omit<VfxParticle, 'maxLife'> & { maxLife?: number },
): void {
  if (inst.particles.length >= 44) return;
  inst.particles.push({ ...p, maxLife: p.maxLife ?? p.life });
}

export function updateVfxParticles(inst: VfxInstance, dt: number, floorY: number = 4): void {
  for (let i = inst.particles.length - 1; i >= 0; i--) {
    const p = inst.particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      inst.particles.splice(i, 1);
      continue;
    }
    p.vx *= Math.max(0, 1 - p.drag * dt);
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vrot * dt;
    if (p.y > floorY && p.vy > 0) {
      p.y = floorY;
      p.vy *= -0.35;
      p.vx *= 0.65;
    }
  }
}

export function drawVfxParticles(ctx: CanvasRenderingContext2D, inst: VfxInstance): void {
  const prevAlpha = ctx.globalAlpha;
  for (let i = 0; i < inst.particles.length; i++) {
    const p = inst.particles[i];
    const ratio = clamp01(p.life / Math.max(0.01, p.maxLife));
    ctx.globalAlpha = prevAlpha * Math.min(1, ratio * 1.4);
    const sz = Math.max(1, Math.round(p.size * (p.kind === 'smoke' ? 1.35 - ratio * 0.45 : ratio * 0.7 + 0.35)));
    if (p.kind === 'smoke') {
      pxDisc(ctx, p.x, p.y, sz, p.color);
    } else if (p.kind === 'spark') {
      const ix = Math.floor(p.x);
      const iy = Math.floor(p.y);
      ctx.fillStyle = p.color;
      ctx.fillRect(ix, iy, sz, sz);
      const tx = Math.floor(ix - Math.sign(p.vx) * Math.min(4, Math.abs(p.vx) * 0.018));
      const ty = Math.floor(iy - Math.sign(p.vy) * Math.min(4, Math.abs(p.vy) * 0.018));
      ctx.fillStyle = p.glowColor ?? p.color;
      ctx.fillRect(tx, ty, Math.max(1, sz - 1), Math.max(1, sz - 1));
    } else {
      pxRect(ctx, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz, p.color);
    }
  }
  ctx.globalAlpha = prevAlpha;
}

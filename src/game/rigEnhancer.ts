// ============================================================================
// RIG ENHANCER — Blasphemous × Emberwick Gothic Pixel-Art Polish Primitives
// Shared visual helpers for Player & All Bosses / Mini-Bosses
// ============================================================================

export interface FlowingBannerOptions {
  segments?: number;
  length: number;
  baseWidth: number;
  tipWidth?: number;
  speed?: number;
  windBias?: number;
  outlineColor?: string;
  darkColor: string;
  baseColor: string;
  highlightColor: string;
  trimColor?: string;
  tattered?: boolean;
  /** Optional upright war-banner pole (`cờ lệnh`) offset */
  withPole?: boolean;
  poleHeight?: number;
  poleColor?: string;
  poleTipColor?: string;
  emberColor?: string;
  phaseOffset?: number;
}

export interface WeaponSmearArcOptions {
  radiusX: number;
  radiusY?: number;
  startAngle: number;
  endAngle: number;
  anticlockwise?: boolean;
  tilt?: number;
  rimColor: string;
  trailColor: string;
  glowColor: string;
  coreColor?: string;
  emberColor?: string;
  thickness?: number;
  alpha?: number;
  emberCount?: number;
  time?: number;
}

export interface SpectralAuraOptions {
  radiusX: number;
  radiusY: number;
  primaryColor: string;
  secondaryColor: string;
  coreColor?: string;
  intensity?: number;
  particleStyle?: 'embers' | 'wisps' | 'lightning' | 'runes' | 'leaves' | 'droplets';
  particleCount?: number;
  phase2?: boolean;
}

/**
 * Crisp pixel-snapped elliptical contact shadow under character/boss feet
 * so every silhouette feels weighty and grounded on stone flagstones.
 */
export function drawGroundedShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  footY: number,
  radiusX: number,
  radiusY = Math.max(2, Math.round(radiusX * 0.24)),
  opacity = 0.56,
): void {
  const cx = Math.round(x);
  const cy = Math.round(footY);
  const rx = Math.max(4, Math.round(radiusX));
  const ry = Math.max(2, Math.round(radiusY));

  ctx.save();
  // Outer soft penumbra
  ctx.fillStyle = `rgba(6, 4, 8, ${(opacity * 0.45).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx + 3, ry + 1, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mid grounded shadow
  ctx.fillStyle = `rgba(8, 5, 10, ${(opacity * 0.82).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dense core directly beneath boots/roots
  ctx.fillStyle = `rgba(4, 2, 6, ${Math.min(0.95, opacity * 1.05).toFixed(3)})`;
  ctx.beginPath();
  ctx.ellipse(cx, cy, Math.max(3, Math.round(rx * 0.62)), Math.max(1, Math.round(ry * 0.58)), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Multi-segment pixel-snapped wind-rippled tattered cloak or gothic funeral war-banner (`cờ lệnh`)
 * with crisp 1px dark outlines, folded highlight ridges, and optional trailing embers.
 */
export function drawFlowingBannerOrCape(
  ctx: CanvasRenderingContext2D,
  anchorX: number,
  anchorY: number,
  facing: 1 | -1,
  time: number,
  opts: FlowingBannerOptions,
): void {
  const segs = opts.segments ?? 9;
  const speed = opts.speed ?? 6.2;
  const wind = opts.windBias ?? 1.0;
  const phase = opts.phaseOffset ?? 0;
  const outline = opts.outlineColor ?? '#090508';
  const tipW = opts.tipWidth ?? Math.max(2, Math.round(opts.baseWidth * 0.45));

  ctx.save();
  ctx.translate(Math.round(anchorX), Math.round(anchorY));
  ctx.scale(facing, 1);

  // Optional lacquered gothic war-banner pole (`cờ lệnh`)
  if (opts.withPole) {
    const ph = Math.round(opts.poleHeight ?? 26);
    ctx.fillStyle = outline;
    ctx.fillRect(-2, -ph - 2, 4, ph + 4);
    ctx.fillStyle = opts.poleColor ?? '#3b2418';
    ctx.fillRect(-1, -ph, 2, ph + 1);
    // Gilded bronze spear finial at top of pole
    ctx.fillStyle = opts.poleTipColor ?? '#f0c766';
    ctx.fillRect(-1, -ph - 4, 2, 4);
    ctx.fillRect(0, -ph - 5, 1, 2);
  }

  const pts: { x: number; y: number; w: number }[] = [];
  for (let i = 0; i < segs; i++) {
    const t = i / Math.max(1, segs - 1);
    const wave =
      Math.sin(time * speed - i * 0.72 + phase) * (1.2 + t * 3.1) +
      Math.cos(time * (speed * 0.55) - i * 0.4 + phase) * (t * 1.1);
    const px = Math.round(-(t * opts.length * (0.55 + 0.45 * wind)) + wave * 0.45);
    const py = Math.round(t * opts.length * 0.78 + wave * 0.55);
    const w = Math.max(1, Math.round(opts.baseWidth * (1 - t) + tipW * t));
    pts.push({ x: px, y: py, w });
  }

  // Pass 1: 1px crisp dark pixel silhouette outline
  ctx.fillStyle = outline;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const half = Math.ceil(p.w * 0.5);
    ctx.fillRect(p.x - half - 1, p.y - 1, p.w + 2, 4);
  }

  // Pass 2: shaded cloth body + highlight fold + optional gold/crimson hem trim
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const t = i / Math.max(1, pts.length - 1);
    const half = Math.floor(p.w * 0.5);
    const isTatterGap = opts.tattered && i >= pts.length - 2;

    if (isTatterGap) {
      // Split notched tattered streamers at tail end
      ctx.fillStyle = opts.darkColor;
      ctx.fillRect(p.x - half, p.y, Math.max(1, Math.floor(p.w * 0.35)), 3);
      ctx.fillStyle = opts.baseColor;
      ctx.fillRect(p.x + Math.max(1, half - 2), p.y + 1, Math.max(1, Math.floor(p.w * 0.35)), 3);
      continue;
    }

    // Dark shadow back edge
    ctx.fillStyle = opts.darkColor;
    ctx.fillRect(p.x - half, p.y, p.w, 2);

    // Main cloth body
    const bodyW = Math.max(1, p.w - 1);
    ctx.fillStyle = opts.baseColor;
    ctx.fillRect(p.x - half + 1, p.y, bodyW, 2);

    // Crisp rim highlight fold along windward crest
    if (i % 2 === 0 || t < 0.35) {
      ctx.fillStyle = opts.highlightColor;
      ctx.fillRect(p.x + half - 1, p.y, 1, 2);
    }

    // Decorative banner border / gold trim near hem
    if (opts.trimColor && (i === 1 || i === pts.length - 3)) {
      ctx.fillStyle = opts.trimColor;
      ctx.fillRect(p.x - half + 1, p.y, Math.max(1, p.w - 2), 1);
    }
  }

  // Pass 3: Optional rising embers shedding off scorched banners
  if (opts.emberColor && pts.length > 2) {
    const tail = pts[pts.length - 1];
    for (let e = 0; e < 3; e++) {
      const cycle = (time * 1.9 + e * 0.37 + phase) % 1;
      const ex = Math.round(tail.x - cycle * 9 + Math.sin(time * 9 + e * 2.1) * 2);
      const ey = Math.round(tail.y - cycle * 11);
      ctx.globalAlpha = Math.max(0, 1 - cycle) * 0.85;
      ctx.fillStyle = opts.emberColor;
      ctx.fillRect(ex, ey, 2, 2);
    }
  }

  ctx.restore();
}

/**
 * Razor-sharp multi-layered gothic pixel crescent slash smear
 * (dark silhouette rim + elemental/crimson body + luminous glow + white-hot core + trailing sparks).
 */
export function drawWeaponSmearArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  facing: 1 | -1,
  opts: WeaponSmearArcOptions,
): void {
  const rx = opts.radiusX;
  const ry = opts.radiusY ?? rx;
  const tilt = opts.tilt ?? 0;
  const ccw = opts.anticlockwise ?? false;
  const thick = opts.thickness ?? 8;
  const alpha = opts.alpha ?? 0.92;
  const core = opts.coreColor ?? '#ffffff';

  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));
  ctx.scale(facing, 1);
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';

  // 1. Dark gothic silhouette rim (makes bright slash pop over dark backgrounds like Blasphemous)
  ctx.strokeStyle = opts.rimColor;
  ctx.lineWidth = thick + 3.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, tilt, opts.startAngle, opts.endAngle, ccw);
  ctx.stroke();

  // 2. Primary elemental / crimson trail
  ctx.strokeStyle = opts.trailColor;
  ctx.lineWidth = thick;
  ctx.beginPath();
  ctx.ellipse(1, 0, rx + 0.8, ry + 0.5, tilt, opts.startAngle, opts.endAngle, ccw);
  ctx.stroke();

  // 3. Secondary bright inner glow
  ctx.strokeStyle = opts.glowColor;
  ctx.lineWidth = Math.max(1.8, thick * 0.45);
  ctx.beginPath();
  ctx.ellipse(2, 0, rx + 1.8, ry + 1.0, tilt, opts.startAngle, opts.endAngle, ccw);
  ctx.stroke();

  // 4. White-hot razor leading edge
  ctx.strokeStyle = core;
  ctx.lineWidth = Math.max(1.2, thick * 0.2);
  ctx.beginPath();
  ctx.ellipse(2.5, 0, rx + 2.4, ry + 1.3, tilt, opts.startAngle, opts.endAngle, ccw);
  ctx.stroke();

  // 5. Pixel-snapped trailing sparks/embers along the arc
  const count = opts.emberCount ?? 6;
  if (count > 0) {
    const span = ccw ? opts.startAngle - opts.endAngle : opts.endAngle - opts.startAngle;
    const dir = ccw ? -1 : 1;
    const absSpan = Math.abs(span);
    const tJitter = opts.time ?? 0;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    for (let i = 1; i <= count; i++) {
      const frac = i / (count + 1);
      const a = opts.startAngle + dir * absSpan * frac;
      const radialOff = ((i % 2 === 0 ? 1 : -1) * (2.5 + Math.sin(tJitter * 24 + i * 1.9) * 2));
      const lx = Math.cos(a) * (rx + radialOff);
      const ly = Math.sin(a) * (ry + radialOff * 0.65);
      const px = Math.round(lx * cosT - ly * sinT);
      const py = Math.round(lx * sinT + ly * cosT);
      ctx.fillStyle = i % 2 === 0 ? core : (opts.emberColor ?? opts.glowColor);
      ctx.fillRect(px - 1, py - 1, i % 3 === 0 ? 3 : 2, 2);
    }
  }

  ctx.restore();
}

/**
 * Crisp 2px glowing gothic pixel eye with soft additive halo and sharp glint.
 */
export function drawGlowingEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  coreColor: string,
  haloColor: string,
  intensity = 1.0,
  radius = 7,
): void {
  const px = Math.round(x);
  const py = Math.round(y);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = Math.min(1, 0.55 * intensity);
  const grad = ctx.createRadialGradient(px, py, 0.5, px, py, radius);
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.45, haloColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(px, py, radius, 0, Math.PI * 2);
  ctx.fill();

  // Crisp 2x2 pixel eye core + subtle 1px horizontal glint
  ctx.globalAlpha = Math.min(1, 0.95 * intensity);
  ctx.fillStyle = haloColor;
  ctx.fillRect(px - 2, py, 5, 1);
  ctx.fillStyle = coreColor;
  ctx.fillRect(px - 1, py - 1, 2, 2);
  ctx.restore();
}

/**
 * Boss Phase 2 / signature spectral aura:
 * pulsing ground rings, radial atmospheric haze, and themed rising pixel motifs
 * (embers, ghostly wisps, crackling lightning, orbiting jade runes, falling spectral leaves, or dripping dark water).
 */
export function drawSpectralAura(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  time: number,
  opts: SpectralAuraOptions,
): void {
  const rx = opts.radiusX;
  const ry = opts.radiusY;
  const intensity = opts.intensity ?? (opts.phase2 ? 1.0 : 0.55);
  const style = opts.particleStyle ?? 'embers';
  const count = opts.particleCount ?? (opts.phase2 ? 8 : 5);
  const core = opts.coreColor ?? '#ffffff';

  ctx.save();
  const pulse = 0.78 + Math.sin(time * (opts.phase2 ? 7.5 : 4.2)) * 0.22;

  // 1. Subtle radial atmospheric glow behind silhouette
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.24 * intensity * pulse;
  const grad = ctx.createRadialGradient(cx, cy, 3, cx, cy, Math.max(rx, ry));
  grad.addColorStop(0, opts.secondaryColor);
  grad.addColorStop(0.55, opts.primaryColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Phase 2 pulsing gothic ground/halo aura ring
  if (opts.phase2) {
    const ringPhase = (time * 1.15) % 1;
    ctx.globalAlpha = (1 - ringPhase) * 0.58 * intensity;
    ctx.strokeStyle = opts.secondaryColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(
      Math.round(cx),
      Math.round(cy + ry * 0.62),
      rx * (0.58 + ringPhase * 0.52),
      Math.max(3, ry * 0.2 * (0.65 + ringPhase * 0.45)),
      0,
      0,
      Math.PI * 2,
    );
    ctx.stroke();
  }

  // 3. Signature rising / orbiting pixel motifs
  ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < count; i++) {
    const seed = i * 1.713;
    const cycle = (time * (opts.phase2 ? 0.95 : 0.62) + i / count) % 1;

    if (style === 'lightning') {
      // Crackling jagged storm arcs leaping around boss
      const ang = (i / count) * Math.PI * 2 + time * 1.8;
      const sx = Math.round(cx + Math.cos(ang) * rx * 0.52);
      const sy = Math.round(cy + Math.sin(ang) * ry * 0.52);
      const ex = Math.round(cx + Math.cos(ang + 0.45) * rx * 0.88);
      const ey = Math.round(cy + Math.sin(ang + 0.45) * ry * 0.82);
      const mx = Math.round((sx + ex) * 0.5 + Math.sin(time * 32 + seed) * 5);
      const my = Math.round((sy + ey) * 0.5 + Math.cos(time * 28 + seed) * 5);
      const flash = Math.sin(time * 24 + seed * 3) > 0.15;
      if (flash) {
        ctx.globalAlpha = 0.78 * intensity;
        ctx.strokeStyle = opts.secondaryColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(mx, my);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.strokeStyle = core;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    } else if (style === 'runes') {
      // Orbiting ancient jade/gold musical glyph sigils
      const ang = time * (opts.phase2 ? 1.85 : 1.15) + (i / count) * Math.PI * 2;
      const px = Math.round(cx + Math.cos(ang) * rx * 0.85);
      const py = Math.round(cy + Math.sin(ang) * ry * 0.45 + Math.sin(time * 3.5 + seed) * 3);
      ctx.globalAlpha = (0.55 + Math.sin(time * 5 + seed) * 0.3) * intensity;
      ctx.fillStyle = opts.primaryColor;
      ctx.fillRect(px - 2, py - 2, 5, 5);
      ctx.fillStyle = opts.secondaryColor;
      ctx.fillRect(px - 1, py - 1, 3, 3);
      ctx.fillStyle = core;
      ctx.fillRect(px, py - 1, 1, 3);
    } else if (style === 'leaves') {
      // Falling bioluminescent / cursed spectral leaves
      const lx = Math.round(cx + Math.sin(seed * 2.3 + time * 1.4) * rx * 0.88);
      const ly = Math.round(cy - ry * 0.85 + cycle * ry * 1.75);
      ctx.globalAlpha = Math.sin(cycle * Math.PI) * 0.82 * intensity;
      ctx.fillStyle = i % 2 === 0 ? opts.primaryColor : opts.secondaryColor;
      ctx.fillRect(lx, ly, 3, 2);
      ctx.fillStyle = core;
      ctx.fillRect(lx + 1, ly, 1, 1);
    } else if (style === 'droplets') {
      // Dripping abyssal dark water & sea-mist beads
      const dx = Math.round(cx + Math.cos(seed * 3.1) * rx * 0.65);
      const dy = Math.round(cy - ry * 0.35 + cycle * ry * 1.25);
      ctx.globalAlpha = (1 - cycle * 0.7) * 0.78 * intensity;
      ctx.fillStyle = opts.primaryColor;
      ctx.fillRect(dx, dy, 2, 4);
      ctx.fillStyle = opts.secondaryColor;
      ctx.fillRect(dx, dy + 2, 1, 2);
    } else if (style === 'wisps') {
      // Rising ghostly soul wisps with tail
      const wx = Math.round(cx + Math.sin(seed * 2.1 + time * 2.2) * rx * 0.75);
      const wy = Math.round(cy + ry * 0.55 - cycle * ry * 1.55);
      ctx.globalAlpha = Math.sin(cycle * Math.PI) * 0.85 * intensity;
      ctx.fillStyle = opts.primaryColor;
      ctx.fillRect(wx - 1, wy, 3, 4);
      ctx.fillStyle = opts.secondaryColor;
      ctx.fillRect(wx, wy - 1, 2, 3);
      ctx.fillStyle = core;
      ctx.fillRect(wx, wy, 1, 1);
    } else {
      // Rising blazing embers / blood-fire sparks
      const ex = Math.round(cx + Math.sin(seed * 2.7 + time * 2.8) * rx * 0.8);
      const ey = Math.round(cy + ry * 0.6 - cycle * ry * 1.65);
      ctx.globalAlpha = (1 - cycle) * 0.9 * intensity;
      ctx.fillStyle = i % 2 === 0 ? opts.secondaryColor : opts.primaryColor;
      ctx.fillRect(ex, ey, 2, 2);
      if (i % 3 === 0) {
        ctx.fillStyle = core;
        ctx.fillRect(ex, ey, 1, 1);
      }
    }
  }

  ctx.restore();
}

/**
 * High-readability Blasphemous / Sekiro-style attack telegraph starburst flare
 * placed at weapon tip or boss eyes right before an incoming strike.
 */
export function drawAttackTelegraphFlare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  color: string,
  coreColor = '#fff8dc',
  intensity = 1.0,
): void {
  const px = Math.round(x);
  const py = Math.round(y);
  const pulse = 0.75 + Math.sin(time * 36) * 0.25;
  const arm = Math.round((6 + pulse * 4) * intensity);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = Math.min(1, 0.88 * pulse * intensity);

  // Soft outer radial flash
  const grad = ctx.createRadialGradient(px, py, 1, px, py, arm + 4);
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.42, color);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(px, py, arm + 4, 0, Math.PI * 2);
  ctx.fill();

  // Sharp pixel 4-point cross gleam
  ctx.fillStyle = color;
  ctx.fillRect(px - arm, py - 1, arm * 2 + 1, 3);
  ctx.fillRect(px - 1, py - arm, 3, arm * 2 + 1);

  ctx.fillStyle = coreColor;
  ctx.fillRect(px - Math.max(3, Math.round(arm * 0.65)), py, Math.max(7, Math.round(arm * 1.3) + 1), 1);
  ctx.fillRect(px, py - Math.max(3, Math.round(arm * 0.65)), 1, Math.max(7, Math.round(arm * 1.3) + 1));
  ctx.fillRect(px - 1, py - 1, 3, 3);
  ctx.restore();
}

/**
 * Crisp metallic specular rim highlight accent on lamellar armor, helms, or massive boss weapons.
 */
export function drawArmorRimHighlight(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color = '#f8fafc',
  alpha = 0.68,
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  ctx.restore();
}

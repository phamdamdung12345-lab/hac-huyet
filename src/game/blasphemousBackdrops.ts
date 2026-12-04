import { RenderContextState } from './pixelSprites';

// Crisp integer-snapped pixel rectangle helper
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

function wrapMod(val: number, span: number): number {
  return ((val % span) + span) % span;
}

// Deterministic pseudo-random hash in [0, 1)
function hash1(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Curved upturned Đại Việt pagoda roof silhouette (Blasphemous × Vietnamese Gothic)
function drawGothicPagodaRoof(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  spanW: number,
  roofH: number,
  bodyColor: string,
  rimColor: string,
  highlightColor?: string,
) {
  const half = Math.floor(spanW / 2);
  const fcx = Math.floor(cx);
  const fby = Math.floor(baseY);

  for (let row = 0; row < roofH; row++) {
    const t = row / Math.max(1, roofH - 1);
    // Concave East-Asian roof slope curve
    const widthFactor = 0.42 + Math.pow(t, 1.35) * 0.58;
    const w = Math.max(4, Math.floor(spanW * widthFactor));
    const rx = Math.floor(fcx - w / 2);
    const col = row === 0 && highlightColor ? highlightColor : row === roofH - 1 ? rimColor : bodyColor;
    px(ctx, rx, fby - roofH + row, w, 1, col);
  }
  // Curved upturned dragon eaves (đao mái cong)
  const wingLen = Math.max(4, Math.floor(spanW * 0.14));
  for (let i = 0; i < wingLen; i++) {
    const lift = Math.floor((i * i) / Math.max(3, wingLen - 1));
    const col = i >= wingLen - 2 && highlightColor ? highlightColor : rimColor;
    px(ctx, fcx - half - i, fby - 2 - lift, 2, 2, col);
    px(ctx, fcx + half + i - 1, fby - 2 - lift, 2, 2, col);
  }
  // Finial spire at apex
  px(ctx, fcx - 1, fby - roofH - 4, 2, 4, highlightColor ?? rimColor);
  px(ctx, fcx, fby - roofH - 6, 1, 2, highlightColor ?? rimColor);
}

// Gothic pointed/curved stone archway span
function drawGothicArchSpan(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  width: number,
  height: number,
  pillarW: number,
  bodyColor: string,
  rimColor: string,
  innerVoidColor?: string,
) {
  const fx = Math.floor(x);
  const fy = Math.floor(topY);
  const fw = Math.floor(width);
  const fh = Math.floor(height);
  const pw = Math.floor(pillarW);
  const innerW = fw - pw * 2;
  const archH = Math.min(Math.floor(innerW * 0.48), Math.floor(fh * 0.42));

  // Top entablature / cornice
  px(ctx, fx - 2, fy, fw + 4, 3, rimColor);
  px(ctx, fx, fy + 3, fw, 6, bodyColor);

  // Left and right piers
  px(ctx, fx, fy + 9, pw, fh - 9, bodyColor);
  px(ctx, fx + fw - pw, fy + 9, pw, fh - 9, bodyColor);
  // Subtle gothic edge rim lighting
  px(ctx, fx, fy + 9, 1, fh - 9, rimColor);
  px(ctx, fx + fw - 1, fy + 9, 1, fh - 9, rimColor);

  // Spandrels forming a gothic pointed arch
  for (let row = 0; row < archH; row++) {
    const t = row / Math.max(1, archH - 1);
    const openHalf = Math.floor((innerW / 2) * Math.sqrt(t));
    const spandrelW = Math.max(0, Math.floor(innerW / 2) - openHalf);
    if (spandrelW > 0) {
      px(ctx, fx + pw, fy + 9 + row, spandrelW, 1, bodyColor);
      px(ctx, fx + fw - pw - spandrelW, fy + 9 + row, spandrelW, 1, bodyColor);
      px(ctx, fx + pw + spandrelW - 1, fy + 9 + row, 1, 1, rimColor);
      px(ctx, fx + fw - pw - spandrelW, fy + 9 + row, 1, 1, rimColor);
    }
    if (innerVoidColor && openHalf > 0) {
      px(ctx, fx + Math.floor(fw / 2) - openHalf, fy + 9 + row, openHalf * 2, 1, innerVoidColor);
    }
  }
}

// Hanging iron chain + swinging gothic prison cage (Blasphemous motif)
function drawHangingCage(
  ctx: CanvasRenderingContext2D,
  anchorX: number,
  topY: number,
  chainLen: number,
  time: number,
  seed: number,
  chainColor: string,
  cageColor: string,
  rimColor: string,
) {
  const sway = Math.sin(time * (0.9 + (seed % 3) * 0.22) + seed * 2.1) * 2.2;
  const cx = Math.floor(anchorX + sway);
  const cy = Math.floor(topY + chainLen);

  // Vertical links
  for (let y = Math.floor(topY); y < cy; y += 3) {
    const progress = (y - topY) / Math.max(1, chainLen);
    const lx = Math.floor(anchorX + sway * progress);
    px(ctx, lx, y, 1, 2, chainColor);
    if ((y / 3) % 2 === 0) {
      px(ctx, lx + 1, y + 1, 1, 1, rimColor);
    }
  }

  // Iron cage top ring & dome
  px(ctx, cx - 2, cy, 5, 1, rimColor);
  px(ctx, cx - 4, cy + 1, 9, 2, cageColor);
  px(ctx, cx - 5, cy + 3, 11, 1, rimColor);

  // Cage bars (vertical wrought iron)
  const cageH = 13;
  px(ctx, cx - 5, cy + 4, 1, cageH, cageColor);
  px(ctx, cx - 2, cy + 4, 1, cageH, cageColor);
  px(ctx, cx + 1, cy + 4, 1, cageH, cageColor);
  px(ctx, cx + 4, cy + 4, 1, cageH, cageColor);
  // Subtle highlight on left bar
  px(ctx, cx - 5, cy + 5, 1, cageH - 2, rimColor);
  // Crossbars & bottom floor
  px(ctx, cx - 5, cy + 10, 10, 1, cageColor);
  px(ctx, cx - 5, cy + 4 + cageH, 10, 2, cageColor);
  px(ctx, cx - 3, cy + 6 + cageH, 6, 1, rimColor);
}

// Layered pixel-snapped drifting mist bands
function drawMistLayer(
  ctx: CanvasRenderingContext2D,
  scrollX: number,
  baseY: number,
  viewW: number,
  height: number,
  color: string,
  time: number,
  seed: number,
) {
  ctx.fillStyle = color;
  const span = 120;
  const offset = wrapMod(scrollX, span);
  for (let sx = -offset - span; sx < viewW + span; sx += 38) {
    const idx = Math.floor((sx + offset) / 38);
    const wave = Math.sin(time * 0.45 + idx * 0.9 + seed) * 3;
    const w = 44 + Math.floor(hash1(idx + seed * 7) * 28);
    const h = Math.max(4, Math.floor(height * (0.55 + hash1(idx * 3 + seed) * 0.45)));
    ctx.fillRect(Math.floor(sx), Math.floor(baseY + wave), w, h);
    ctx.fillRect(Math.floor(sx + 8), Math.floor(baseY + wave - 2), Math.max(8, w - 16), 2);
  }
}

// Drifting ink-cloud silhouettes
function drawInkClouds(
  ctx: CanvasRenderingContext2D,
  scrollX: number,
  viewW: number,
  baseY: number,
  bodyColor: string,
  rimColor: string,
  count: number,
  seed: number,
) {
  const span = viewW + 160;
  for (let i = 0; i < count; i++) {
    const rx = wrapMod(hash1(i * 11 + seed) * span - scrollX, span) - 80;
    const ry = baseY + Math.floor((hash1(i * 17 + seed) - 0.5) * 44);
    const cw = 48 + Math.floor(hash1(i * 23 + seed) * 56);
    const ch = 6 + Math.floor(hash1(i * 29 + seed) * 7);
    px(ctx, rx, ry, cw, ch, bodyColor);
    px(ctx, rx + 8, ry - 3, cw - 16, 3, bodyColor);
    px(ctx, rx + 16, ry - 5, Math.max(8, cw - 34), 2, bodyColor);
    px(ctx, rx + 6, ry + ch, cw - 12, 1, rimColor);
  }
}

// ============================================================================
// 1. ACT 1 MAIN (Âm Ty / Cầu Nại Hà / Huyết Hỏa Địa Ngục / Nam Thiên Môn)
// ============================================================================
function renderAct1MainBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, cameraY, time } = state;

  // Deep atmospheric Blasphemous indigo-crimson sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#07040a');
  sky.addColorStop(0.28, '#140814');
  sky.addColorStop(0.62, '#270f1a');
  sky.addColorStop(0.84, '#1b0b13');
  sky.addColorStop(1, '#0c060a');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Subtle horizontal gothic sky dithering bands
  for (let y = 18; y < 140; y += 6) {
    px(ctx, 0, y, viewW, 1, y < 70 ? 'rgba(40, 14, 28, 0.25)' : 'rgba(92, 24, 34, 0.16)');
  }

  // Ominous Blood-Jade Eclipse Moon + Celestial Rift (Parallax 0.04x)
  const moonX = Math.floor(viewW * 0.68 - wrapMod(cameraX * 0.04, viewW * 1.4) * 0.22);
  const moonY = 58;
  const moonR = 30;

  // Outer celestial rift halo
  const halo = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 84);
  halo.addColorStop(0, 'rgba(196, 46, 56, 0.34)');
  halo.addColorStop(0.45, 'rgba(94, 38, 62, 0.18)');
  halo.addColorStop(0.72, 'rgba(34, 72, 68, 0.10)');
  halo.addColorStop(1, 'rgba(10, 5, 10, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(moonX - 88, moonY - 88, 176, 176);

  // Diagonal celestial blood-jade rift tear behind moon
  for (let i = -36; i <= 36; i++) {
    const rx = moonX + Math.floor(i * 1.6);
    const ry = moonY - Math.floor(i * 0.42) + Math.floor(Math.sin(i * 0.28 + time * 0.6) * 1.5);
    const thick = Math.max(1, 3 - Math.floor(Math.abs(i) / 14));
    px(ctx, rx, ry, 2, thick, Math.abs(i) < 16 ? '#54a68e' : '#8f2634');
  }

  // Pixelated Blood-Jade Moon disc
  for (let dy = -moonR; dy <= moonR; dy++) {
    const span = Math.floor(Math.sqrt(moonR * moonR - dy * dy));
    const col = dy < -10 ? '#d96b6b' : dy < 8 ? '#b83c48' : '#7a2232';
    px(ctx, moonX - span, moonY + dy, span * 2, 1, col);
  }
  // Pale jade rim crescent & dark eclipse core shadow
  for (let dy = -moonR + 2; dy <= moonR - 2; dy++) {
    const span = Math.floor(Math.sqrt(moonR * moonR - dy * dy));
    px(ctx, moonX - span, moonY + dy, 2, 1, '#79c2a6');
    const coreR = moonR - 6;
    if (Math.abs(dy) < coreR) {
      const cSpan = Math.floor(Math.sqrt(coreR * coreR - dy * dy));
      px(ctx, moonX - cSpan + 4, moonY + dy, Math.max(1, cSpan * 2 - 4), 1, '#1d0912');
    }
  }
  // Craters on exposed crescent
  px(ctx, moonX - 22, moonY - 8, 4, 3, '#611926');
  px(ctx, moonX - 18, moonY + 11, 5, 3, '#521420');
  px(ctx, moonX - 24, moonY + 2, 3, 2, '#4a121d');

  // Drifting ink-cloud silhouettes across moon
  drawInkClouds(ctx, cameraX * 0.06 + time * 2.2, viewW, 56, '#140912', '#3d1926', 7, 11);

  // FAR PARALLAX (0.12x): Distant karst crags & colossal ruined Đại Việt underworld pagodas
  const farSpan = 220;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    const tileIdx = Math.floor((sx + farOff + cameraX * 0.12) / farSpan);
    // Jagged distant karst peak
    const peakH = 82 + Math.floor(hash1(tileIdx * 7 + 3) * 44);
    const peakBase = viewH - 36;
    for (let row = 0; row < peakH; row++) {
      const t = row / peakH;
      const w = Math.floor(14 + t * 136 + Math.sin(row * 0.25 + tileIdx) * 4);
      px(ctx, sx + 70 - w / 2, peakBase - peakH + row, w, 1, row < 10 ? '#241220' : '#180c17');
    }
    // Secondary ridge
    const peak2H = 64 + Math.floor(hash1(tileIdx * 13 + 5) * 32);
    for (let row = 0; row < peak2H; row++) {
      const t = row / peak2H;
      const w = Math.floor(18 + t * 110);
      px(ctx, sx + 168 - w / 2, peakBase - peak2H + row, w, 1, '#150a14');
    }

    // Colossal ruined Đại Việt underworld pagoda crowning the ridge
    const pagX = sx + 70;
    const pagBaseY = peakBase - peakH + 18;
    // 3-tier ruined pagoda silhouette
    px(ctx, pagX - 14, pagBaseY - 26, 28, 34, '#130912');
    px(ctx, pagX - 10, pagBaseY - 46, 20, 22, '#130912');
    px(ctx, pagX - 6, pagBaseY - 62, 12, 18, '#130912');
    drawGothicPagodaRoof(ctx, pagX, pagBaseY - 22, 46, 9, '#190b17', '#421a2a', '#6e2b3c');
    drawGothicPagodaRoof(ctx, pagX, pagBaseY - 42, 34, 8, '#190b17', '#421a2a', '#6e2b3c');
    drawGothicPagodaRoof(ctx, pagX, pagBaseY - 58, 24, 7, '#190b17', '#421a2a', '#7c3444');
    // Glowing ritual sanctuary slit window inside pagoda
    px(ctx, pagX - 1, pagBaseY - 34, 2, 6, '#e35d42');
    px(ctx, pagX - 1, pagBaseY - 52, 2, 4, '#54a68e');

    // Giant distant stone viaduct arch connecting crags
    drawGothicArchSpan(ctx, sx + 114, peakBase - 54, 76, 58, 12, '#160b15', '#361724');
  }

  // Deep crimson-indigo atmospheric haze separating far & mid
  const midHaze = ctx.createLinearGradient(0, viewH - 130, 0, viewH);
  midHaze.addColorStop(0, 'rgba(38, 13, 24, 0)');
  midHaze.addColorStop(0.55, 'rgba(38, 13, 24, 0.36)');
  midHaze.addColorStop(1, 'rgba(14, 7, 12, 0.72)');
  ctx.fillStyle = midHaze;
  ctx.fillRect(-8, viewH - 130, viewW + 16, 138);

  // MID PARALLAX (0.30x): Gothic stone colonnades, hanging chains & swinging prison cages, spirit lanterns
  const midSpan = 160;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const idx = Math.floor((sx + midOff + cameraX * 0.3) / midSpan);
    const archTopY = 72 + (idx % 2) * 10;

    // Intricate gothic stone colonnade aqueduct
    drawGothicArchSpan(ctx, sx, archTopY, 84, viewH - archTopY, 13, '#11080f', '#381926');
    drawGothicArchSpan(ctx, sx + 82, archTopY + 12, 78, viewH - archTopY - 12, 12, '#0f070e', '#301521');

    // Curved Vietnamese finial crest atop colonnade pier
    drawGothicPagodaRoof(ctx, sx + 82, archTopY + 10, 32, 7, '#140912', '#471d2c', '#7a3342');

    // Hanging iron chains & swinging Blasphemous prison cage under arch
    drawHangingCage(
      ctx,
      sx + 42,
      archTopY + 18,
      26 + (idx % 3) * 10,
      time,
      idx * 5 + 1,
      '#2c1a24',
      '#12090f',
      '#592b3a',
    );
    // Secondary bare dangling chain in adjacent arch
    const chainSway = Math.sin(time * 1.1 + idx * 1.7) * 2;
    for (let y = archTopY + 24; y < archTopY + 64; y += 3) {
      px(ctx, sx + 121 + chainSway * ((y - archTopY - 24) / 40), y, 1, 2, '#2d1a24');
    }

    // Glowing distant spirit lantern suspended from pier + reflection on dark water below
    const lx = Math.floor(sx + 13);
    const ly = archTopY + 42;
    const flicker = 0.75 + Math.sin(time * 4.2 + idx * 3.1) * 0.25;
    const isJade = idx % 3 === 0;
    const glowCol = isJade ? `rgba(74, 214, 172, ${(0.24 * flicker).toFixed(2)})` : `rgba(255, 114, 58, ${(0.26 * flicker).toFixed(2)})`;
    const coreCol = isJade ? '#8ff5d4' : '#ffbe6b';
    ctx.fillStyle = glowCol;
    ctx.fillRect(lx - 6, ly - 5, 13, 13);
    px(ctx, lx - 1, ly - 2, 3, 5, '#1c0f16');
    px(ctx, lx, ly - 1, 1, 3, coreCol);

    // Shimmering water reflection streaks near bottom
    const waterY = viewH - 28;
    for (let ry = 0; ry < 22; ry += 3) {
      const rw = Math.max(1, 6 - Math.floor(ry / 4));
      const rx = lx - Math.floor(rw / 2) + Math.floor(Math.sin(time * 2.4 + ry + idx) * 2);
      px(ctx, rx, waterY + ry, rw, 1, isJade ? 'rgba(84, 214, 174, 0.28)' : 'rgba(255, 118, 62, 0.28)');
    }
  }

  // Dark underworld water surface horizon band
  px(ctx, -8, viewH - 30, viewW + 16, 34, 'rgba(9, 5, 11, 0.58)');
  px(ctx, -8, viewH - 30, viewW + 16, 1, 'rgba(116, 48, 62, 0.35)');

  // NEAR PARALLAX (0.55x): Weathered cracked stone pillar silhouettes with moss
  const nearSpan = 210;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    const idx = Math.floor((sx + nearOff + cameraX * 0.55) / nearSpan);
    const pw = 18 + (idx % 2) * 6;
    const topY = 26 + (idx % 3) * 16;
    px(ctx, sx, topY, pw, viewH - topY + 8, '#0b060a');
    px(ctx, sx, topY, 1, viewH - topY, '#2b1420');
    px(ctx, sx + pw - 1, topY, 1, viewH - topY, '#1d0d16');
    // Capital & carved relief band
    px(ctx, sx - 3, topY, pw + 6, 4, '#140912');
    px(ctx, sx - 2, topY + 4, pw + 4, 2, '#301522');
    // Cracks & moss pixel patches
    px(ctx, sx + 4, topY + 26, 2, 12, '#060306');
    px(ctx, sx + 6, topY + 34, 3, 2, '#060306');
    px(ctx, sx + 2, topY + 58, 5, 3, '#172922');
    px(ctx, sx + pw - 6, topY + 86, 4, 5, '#172922');
  }

  // Drifting layered underworld mist bands
  drawMistLayer(ctx, cameraX * 0.42 + time * 4, viewH - 72, viewW, 18, 'rgba(72, 26, 40, 0.22)', time, 1);
  drawMistLayer(ctx, cameraX * 0.62 - time * 5.5, viewH - 42, viewW, 22, 'rgba(42, 18, 28, 0.30)', time, 4);

  // Huyết Hỏa Địa Ngục (Deep Underworld Fire Biome) when deep underground (Y > 1100 && X > 9400)
  if (cameraY > 1100 && cameraX > 9400) {
    const depthAlpha = Math.min(0.88, (cameraY - 1100) / 480);
    ctx.save();
    ctx.fillStyle = `rgba(32, 5, 8, ${(depthAlpha * 0.78).toFixed(2)})`;
    ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

    const lavaGlow = ctx.createLinearGradient(0, viewH * 0.3, 0, viewH);
    lavaGlow.addColorStop(0, 'rgba(120, 14, 18, 0)');
    lavaGlow.addColorStop(0.62, `rgba(182, 34, 16, ${(depthAlpha * 0.32).toFixed(2)})`);
    lavaGlow.addColorStop(1, `rgba(255, 92, 24, ${(depthAlpha * 0.48).toFixed(2)})`);
    ctx.fillStyle = lavaGlow;
    ctx.fillRect(-8, viewH * 0.3, viewW + 16, viewH * 0.72);

    // Rising ambient inferno embers
    for (let i = 0; i < 20; i++) {
      const ex = wrapMod(i * 53 + Math.sin(time * 1.4 + i) * 18, viewW);
      const ey = viewH - wrapMod(time * (22 + (i % 5) * 6) + i * 37, viewH + 24);
      px(ctx, ex, ey, i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1, i % 2 === 0 ? '#ff6a26' : '#ffd25a');
    }
    ctx.restore();
  }
}

// ============================================================================
// 2. WATCHTOWER & CRYPT (Act 1 Sub-Maps)
// ============================================================================
function renderWatchtowerBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraY, time } = state;
  ctx.fillStyle = '#09060b';
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Tall gothic ashlar masonry courses (vertical parallax 0.25x)
  const brickOffY = wrapMod(cameraY * 0.25, 16);
  for (let y = -brickOffY; y < viewH + 16; y += 16) {
    px(ctx, 0, y, viewW, 1, '#140d17');
    const shift = (Math.floor((y + brickOffY) / 16) % 2) * 18;
    for (let x = shift; x < viewW; x += 36) {
      px(ctx, x, y, 1, 16, '#120b15');
    }
  }

  // Tall lancet slit windows showing the crimson-jade moon outside
  const winPositions = [92, 240, 388];
  const winOffY = wrapMod(cameraY * 0.18, 160);
  for (const wx of winPositions) {
    for (let wy = -winOffY + 24; wy < viewH + 100; wy += 160) {
      // Gothic pointed lancet frame
      px(ctx, wx - 11, wy - 4, 22, 68, '#1a101d');
      px(ctx, wx - 8, wy, 16, 60, '#2a101b');
      // Moon glow visible through slit
      px(ctx, wx - 6, wy + 8, 12, 18, '#8c2838');
      px(ctx, wx - 4, wy + 12, 8, 10, '#cf5959');
      // Iron mullions
      px(ctx, wx, wy, 1, 60, '#0c070e');
      px(ctx, wx - 8, wy + 28, 16, 2, '#0c070e');
      // Volumetric slanted moonlight shaft
      ctx.fillStyle = 'rgba(186, 66, 78, 0.08)';
      ctx.beginPath();
      ctx.moveTo(wx - 8, wy + 6);
      ctx.lineTo(wx + 8, wy + 6);
      ctx.lineTo(wx + 48, wy + 96);
      ctx.lineTo(wx + 18, wy + 96);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Hanging chains in foreground parallax
  drawHangingCage(ctx, 164, 0, 56, time, 2, '#241520', '#10080e', '#4c2433');
  drawHangingCage(ctx, 316, 0, 72, time, 5, '#241520', '#10080e', '#4c2433');
}

function renderCryptBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;
  const bg = ctx.createLinearGradient(0, 0, 0, viewH);
  bg.addColorStop(0, '#05070a');
  bg.addColorStop(0.5, '#0b1016');
  bg.addColorStop(1, '#070a0e');
  ctx.fillStyle = bg;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Far ossuary vaulted arches (0.18x)
  const farSpan = 96;
  const farOff = wrapMod(cameraX * 0.18, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    drawGothicArchSpan(ctx, sx, 22, 96, viewH - 22, 16, '#0d131a', '#1d2b36', '#06090d');
    // Distant flickering votive candle in niche
    const idx = Math.floor((sx + farOff + cameraX * 0.18) / farSpan);
    const flicker = Math.sin(time * 6 + idx * 2.3) > -0.3 ? 1 : 0;
    px(ctx, sx + 47, 134, 2, 5, '#7a7268');
    px(ctx, sx + 47, 131 - flicker, 2, 2 + flicker, '#ffb85c');
    ctx.fillStyle = 'rgba(255, 164, 72, 0.14)';
    ctx.fillRect(sx + 42, 126, 12, 12);
  }

  // Mid weathered stone columns (0.42x)
  const midSpan = 150;
  const midOff = wrapMod(cameraX * 0.42, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    px(ctx, sx, 0, 18, viewH, '#090d12');
    px(ctx, sx, 0, 1, viewH, '#1e2c38');
    px(ctx, sx + 17, 0, 1, viewH, '#152029');
  }

  drawMistLayer(ctx, cameraX * 0.5 + time * 3, viewH - 48, viewW, 24, 'rgba(38, 72, 82, 0.18)', time, 9);
}

// ============================================================================
// 3. ACT 2 ZONE 1: ĐỀN TẢN VIÊN / SUỐI RÊU (act2_tan_vien)
// ============================================================================
function renderAct2TanVienBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // Misty emerald-slate sacred mountain sky
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#0a1618');
  sky.addColorStop(0.32, '#142c2e');
  sky.addColorStop(0.68, '#234540');
  sky.addColorStop(1, '#122422');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Luminous golden-jade veiled sun disc
  const sunX = Math.floor(viewW * 0.72 - wrapMod(cameraX * 0.03, 240) * 0.25);
  const sunY = 54;
  const sunHalo = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 72);
  sunHalo.addColorStop(0, 'rgba(245, 224, 152, 0.42)');
  sunHalo.addColorStop(0.42, 'rgba(138, 204, 168, 0.18)');
  sunHalo.addColorStop(1, 'rgba(18, 38, 36, 0)');
  ctx.fillStyle = sunHalo;
  ctx.fillRect(sunX - 76, sunY - 76, 152, 152);
  for (let dy = -18; dy <= 18; dy++) {
    const span = Math.floor(Math.sqrt(18 * 18 - dy * dy));
    px(ctx, sunX - span, sunY + dy, span * 2, 1, dy < 0 ? '#f7e6b2' : '#d4c98e');
  }

  // Soft mountain cloud ribbons
  drawInkClouds(ctx, cameraX * 0.05 + time * 1.8, viewW, 48, 'rgba(28, 56, 54, 0.7)', 'rgba(148, 206, 178, 0.25)', 6, 21);

  // FAR PARALLAX (0.12x): Misty emerald-slate sacred peaks, tiered ancient temples & distant waterfalls
  const farSpan = 210;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    const idx = Math.floor((sx + farOff + cameraX * 0.12) / farSpan);
    const peakH = 105 + Math.floor(hash1(idx * 5 + 2) * 45);
    const baseY = viewH - 22;
    for (let row = 0; row < peakH; row++) {
      const t = row / peakH;
      const w = Math.floor(16 + t * 168);
      px(ctx, sx + 88 - w / 2, baseY - peakH + row, w, 1, row < 16 ? '#1d3c3a' : '#142c2b');
    }
    // Tiered ancient Vietnamese mountain temple roof in fog
    const tx = sx + 88;
    const ty = baseY - peakH + 22;
    px(ctx, tx - 10, ty - 16, 20, 22, '#0f2322');
    drawGothicPagodaRoof(ctx, tx, ty - 14, 38, 8, '#132a28', '#315950', '#7ca896');
    drawGothicPagodaRoof(ctx, tx, ty - 28, 26, 7, '#132a28', '#315950', '#8cb8a6');
    px(ctx, tx - 1, ty - 22, 2, 4, '#f5c762');

    // Cascading distant waterfall plunging down cliff face
    const wfX = Math.floor(sx + 132);
    const wfTop = baseY - peakH + 46;
    px(ctx, wfX, wfTop, 5, baseY - wfTop, 'rgba(130, 196, 184, 0.26)');
    for (let wy = wfTop; wy < baseY; wy += 8) {
      const dropY = wfTop + wrapMod(wy - wfTop + time * 26, baseY - wfTop);
      px(ctx, wfX + 1, dropY, 2, 4, 'rgba(216, 245, 236, 0.45)');
    }
    // Waterfall base spray mist
    px(ctx, wfX - 6, baseY - 6, 17, 6, 'rgba(176, 226, 214, 0.25)');
  }

  // Valley jade mist band
  drawMistLayer(ctx, cameraX * 0.22 + time * 2.5, viewH - 94, viewW, 24, 'rgba(84, 146, 132, 0.16)', time, 3);

  // MID PARALLAX (0.30x): Colossal gnarled ancient banyan trees with hanging aerial roots & warm golden shrine lanterns
  const midSpan = 168;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const idx = Math.floor((sx + midOff + cameraX * 0.3) / midSpan);
    const treeX = sx + 54;
    // Massive gnarled banyan trunk + buttress roots
    px(ctx, treeX - 12, 72, 24, viewH - 72, '#0c1a19');
    px(ctx, treeX - 20, viewH - 52, 40, 52, '#0c1a19');
    px(ctx, treeX - 12, 72, 2, viewH - 72, '#1d3834');
    // Broad layered banyan canopy silhouette
    px(ctx, treeX - 58, 32, 116, 36, '#0d1e1d');
    px(ctx, treeX - 44, 18, 88, 18, '#102422');
    px(ctx, treeX - 52, 66, 104, 6, '#17322e');
    // Hanging aerial banyan roots swaying gently
    for (let r = -46; r <= 46; r += 13) {
      const rootLen = 36 + Math.floor(hash1(idx * 9 + r) * 58);
      const sway = Math.sin(time * 0.8 + r + idx) * 1.5;
      px(ctx, treeX + r + sway, 68, 1, rootLen, '#162d2a');
    }

    // Small ruined mossy shrine roof & warm golden lantern
    const shrineX = sx + 128;
    px(ctx, shrineX - 10, viewH - 76, 20, 76, '#0f1f1e');
    drawGothicPagodaRoof(ctx, shrineX, viewH - 74, 34, 8, '#142926', '#2c4d45', '#6f9c88');
    const pulse = 0.78 + Math.sin(time * 3.4 + idx) * 0.22;
    ctx.fillStyle = `rgba(255, 198, 92, ${(0.28 * pulse).toFixed(2)})`;
    ctx.fillRect(shrineX - 7, viewH - 64, 14, 14);
    px(ctx, shrineX - 2, viewH - 60, 4, 6, '#ffd878');
  }

  // NEAR PARALLAX (0.55x): Mossy stone pillars & warm drifting fireflies
  const nearSpan = 220;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    px(ctx, sx, 84, 14, viewH - 84, '#081212');
    px(ctx, sx, 84, 1, viewH - 84, '#1b3632');
    px(ctx, sx - 2, 82, 18, 4, '#122624');
    px(ctx, sx + 2, 118, 6, 4, '#244d3e');
  }

  // Drifting golden forest motes
  for (let i = 0; i < 14; i++) {
    const fx = wrapMod(i * 47 - cameraX * 0.4 + Math.sin(time * 0.9 + i) * 16, viewW);
    const fy = 60 + wrapMod(i * 31 + Math.cos(time * 0.7 + i * 2) * 18, viewH - 90);
    px(ctx, fx, fy, 1, 1, i % 2 === 0 ? '#ffe48a' : '#8ff5c8');
  }
  drawMistLayer(ctx, cameraX * 0.52 + time * 4, viewH - 42, viewW, 20, 'rgba(62, 118, 102, 0.20)', time, 7);
}

// ============================================================================
// 4. ACT 2 ZONE 2: KÊNH TRẦM THỦY (act2_tram_thuy)
// ============================================================================
function renderAct2TramThuyBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // Stormy slate-teal overcast sky
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#0a1217');
  sky.addColorStop(0.35, '#13222b');
  sky.addColorStop(0.7, '#1d313b');
  sky.addColorStop(1, '#0d1920');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Mist-veiled pale storm moon
  const moonX = Math.floor(viewW * 0.34 - wrapMod(cameraX * 0.03, 200) * 0.2);
  const moonY = 48;
  const halo = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 64);
  halo.addColorStop(0, 'rgba(186, 224, 232, 0.28)');
  halo.addColorStop(0.5, 'rgba(84, 134, 150, 0.14)');
  halo.addColorStop(1, 'rgba(12, 22, 28, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(moonX - 68, moonY - 68, 136, 136);
  for (let dy = -15; dy <= 15; dy++) {
    const span = Math.floor(Math.sqrt(15 * 15 - dy * dy));
    px(ctx, moonX - span, moonY + dy, span * 2, 1, '#9fc4cc');
  }

  // Brooding storm clouds
  drawInkClouds(ctx, cameraX * 0.07 + time * 4.5, viewW, 42, '#0e1920', '#2b4754', 8, 31);

  // FAR PARALLAX (0.12x): Colossal flooded stone sluice gates & ruined watchtowers
  const farSpan = 210;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    // Giant sluice gate monolith
    px(ctx, sx + 18, 66, 78, viewH - 66, '#101d24');
    px(ctx, sx + 14, 62, 86, 6, '#1f3642');
    // Sluice gate opening & iron portcullis bars
    px(ctx, sx + 34, 108, 46, viewH - 108, '#091217');
    for (let bx = sx + 40; bx < sx + 78; bx += 7) {
      px(ctx, bx, 108, 2, 46, '#1c303b');
    }
    // Pouring sluice water curtain
    px(ctx, sx + 36, 152, 42, viewH - 152, 'rgba(92, 148, 162, 0.20)');

    // Ruined watchtower silhouette
    const twX = sx + 148;
    px(ctx, twX - 16, 48, 32, viewH - 48, '#0e1a21');
    drawGothicPagodaRoof(ctx, twX, 50, 48, 9, '#12222b', '#2a4756', '#4c7282');
    // Distant storm beacon lantern
    px(ctx, twX - 2, 62, 4, 5, '#ffb866');
    ctx.fillStyle = 'rgba(255, 176, 84, 0.22)';
    ctx.fillRect(twX - 8, 56, 16, 16);
  }

  // MID PARALLAX (0.30x): Arched stone viaducts & hanging floodgate chains
  const midSpan = 152;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    drawGothicArchSpan(ctx, sx, 84, 76, viewH - 84, 12, '#0c161c', '#253d4a');
    drawGothicArchSpan(ctx, sx + 74, 84, 78, viewH - 84, 12, '#0b141a', '#213742');
    // Spillway water trickling down pier
    px(ctx, sx + 72, 96, 3, viewH - 96, 'rgba(110, 170, 184, 0.16)');
  }

  // NEAR PARALLAX (0.55x): Wet stone dike piers
  const nearSpan = 230;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    px(ctx, sx, 68, 16, viewH - 68, '#070e12');
    px(ctx, sx, 68, 1, viewH - 68, '#1f3742');
    px(ctx, sx + 2, 114, 5, 14, '#152b28');
  }

  // Layered canal mist & crisp diagonal falling rain streaks
  drawMistLayer(ctx, cameraX * 0.45 + time * 6, viewH - 54, viewW, 24, 'rgba(72, 118, 132, 0.22)', time, 14);
  ctx.fillStyle = 'rgba(156, 206, 220, 0.24)';
  for (let i = 0; i < 42; i++) {
    const rx = wrapMod(i * 37 - time * 85 - cameraX * 0.35, viewW + 40) - 20;
    const ry = wrapMod(i * 53 + time * 195, viewH + 20) - 10;
    ctx.fillRect(Math.floor(rx), Math.floor(ry), 1, 7);
    ctx.fillRect(Math.floor(rx - 1), Math.floor(ry + 5), 1, 4);
  }
}

// ============================================================================
// 5. ACT 2 ZONE 3: ĐẦM LẦY BẠCH ĐẰNG / THỦY CUNG (act2_bach_dang)
// ============================================================================
function renderAct2BachDangBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // Periodic distant sheet lightning pulse
  const flashCycle = wrapMod(time, 7.5);
  const lightning =
    flashCycle > 6.85 && flashCycle < 7.05
      ? Math.sin(((flashCycle - 6.85) / 0.2) * Math.PI) * 0.42
      : flashCycle > 7.12 && flashCycle < 7.22
        ? 0.25
        : 0;

  // Dramatic dark tempest jade-violet sky
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#070912');
  sky.addColorStop(0.36, '#121829');
  sky.addColorStop(0.7, '#182b33');
  sky.addColorStop(1, '#0a1418');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  if (lightning > 0.02) {
    ctx.fillStyle = `rgba(176, 224, 245, ${lightning.toFixed(2)})`;
    ctx.fillRect(-8, -8, viewW + 16, viewH * 0.68);
    // Distant jagged lightning bolt silhouette
    const bx = Math.floor(viewW * 0.62);
    let lx = bx;
    for (let ly = 8; ly < 118; ly += 6) {
      lx += Math.floor((hash1(ly + Math.floor(time)) - 0.5) * 10);
      px(ctx, lx, ly, 2, 6, '#e0f7ff');
    }
  }

  // Pale-jade haloed tempest moon
  const moonX = Math.floor(viewW * 0.24);
  const moonY = 46;
  const halo = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 58);
  halo.addColorStop(0, 'rgba(138, 226, 206, 0.30)');
  halo.addColorStop(1, 'rgba(12, 24, 30, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(moonX - 60, moonY - 60, 120, 120);
  for (let dy = -14; dy <= 14; dy++) {
    const span = Math.floor(Math.sqrt(14 * 14 - dy * dy));
    px(ctx, moonX - span, moonY + dy, span * 2, 1, '#b6ebd9');
  }

  drawInkClouds(ctx, cameraX * 0.08 + time * 6, viewW, 38, '#0c101c', lightning > 0.05 ? '#88b8cc' : '#263b47', 9, 41);

  // FAR PARALLAX (0.12x): Limestone karst spires & submerged sunken Thủy Cung palace arches
  const farSpan = 220;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    const idx = Math.floor((sx + farOff + cameraX * 0.12) / farSpan);
    // Karst sea-stack spire
    const h = 88 + Math.floor(hash1(idx * 7 + 9) * 38);
    for (let row = 0; row < h; row++) {
      const t = row / h;
      const w = Math.floor(10 + t * 52);
      px(ctx, sx + 48 - w / 2, viewH - 36 - h + row, w, 1, '#0e1b22');
    }
    // Sunken Thủy Cung palace arch & curved dragon roof
    drawGothicArchSpan(ctx, sx + 104, viewH - 118, 86, 86, 12, '#0d1a22', '#264f57');
    drawGothicPagodaRoof(ctx, sx + 147, viewH - 118, 66, 10, '#0f1f28', '#2a5a63', '#5ca6a1');
    px(ctx, sx + 146, viewH - 96, 3, 8, '#4be3c2');
  }

  // MID PARALLAX (0.30x): Sunken warship masts, tattered sails & jagged Cọc Bạch Đằng ironwood stakes
  const midSpan = 176;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const idx = Math.floor((sx + midOff + cameraX * 0.3) / midSpan);
    const shipX = sx + 68;
    const waterY = viewH - 44;

    // Half-submerged leaning warship hull
    px(ctx, shipX - 34, waterY - 12, 68, 16, '#091217');
    px(ctx, shipX - 42, waterY - 20, 14, 10, '#0b161c');
    px(ctx, shipX + 26, waterY - 18, 16, 10, '#0b161c');
    // Broken mast & tattered wind-whipped sail
    px(ctx, shipX - 2, waterY - 82, 3, 72, '#0b151c');
    px(ctx, shipX - 22, waterY - 68, 42, 2, '#13242e');
    const flutter = Math.floor(Math.sin(time * 3.8 + idx) * 3);
    px(ctx, shipX - 18, waterY - 66, 32 + flutter, 16, '#14242d');
    px(ctx, shipX - 14, waterY - 50, 22 - flutter, 12, '#101e26');
    px(ctx, shipX - 6, waterY - 38, 10 + flutter, 8, '#0c181f');

    // Row of jagged ironwood stakes (Cọc Bạch Đằng) protruding from misty water
    for (let s = 0; s < 5; s++) {
      const stX = sx + 12 + s * 34 + ((idx + s) % 2) * 5;
      const stH = 26 + ((idx * 3 + s * 7) % 22);
      const tilt = (s % 2 === 0 ? 1 : -1) * 2;
      for (let r = 0; r < stH; r++) {
        const w = r < 6 ? Math.max(1, Math.floor(r * 0.7)) : 4;
        px(ctx, stX + Math.floor((r / stH) * tilt) - Math.floor(w / 2), waterY - stH + r + 8, w, 1, r < 6 ? '#3b5c63' : '#0a1419');
      }
    }
  }

  // NEAR PARALLAX (0.55x): Foreground ironwood stakes & misty dark river surface
  const nearSpan = 190;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    for (let r = 0; r < 54; r++) {
      const w = r < 10 ? Math.max(2, Math.floor(r * 0.8)) : 8;
      px(ctx, sx + 20 - Math.floor(w / 2), viewH - 54 + r, w, 1, r < 8 ? '#27424a' : '#060c10');
    }
  }

  drawMistLayer(ctx, cameraX * 0.48 + time * 5.5, viewH - 52, viewW, 24, 'rgba(64, 134, 132, 0.22)', time, 22);
}

// ============================================================================
// 6. ACT 2 SECRET: THẠCH CẦM ĐỘNG (act2_thach_cam_dong)
// ============================================================================
function renderThachCamDongBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // Subterranean obsidian-jade basalt cavern gradient
  const bg = ctx.createLinearGradient(0, 0, 0, viewH);
  bg.addColorStop(0, '#04090c');
  bg.addColorStop(0.42, '#091820');
  bg.addColorStop(0.78, '#0c242b');
  bg.addColorStop(1, '#050e13');
  ctx.fillStyle = bg;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // FAR PARALLAX (0.12x): Colossal subterranean basalt arches & glowing jade crystal veins
  const farSpan = 160;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    const idx = Math.floor((sx + farOff + cameraX * 0.12) / farSpan);
    // Hanging stalactites from cavern vault
    for (let s = 0; s < 4; s++) {
      const stX = sx + s * 40 + 16;
      const stH = 34 + Math.floor(hash1(idx * 13 + s * 5) * 44);
      for (let r = 0; r < stH; r++) {
        const w = Math.max(1, Math.floor((1 - r / stH) * 18));
        px(ctx, stX - w / 2, r, w, 1, '#08131a');
      }
    }
    // Glowing bioluminescent jade crystal vein in deep cavern wall
    const pulse = 0.65 + Math.sin(time * 2.2 + idx * 1.9) * 0.35;
    const vx = sx + 74;
    for (let r = 0; r < 82; r += 3) {
      const drift = Math.floor(Math.sin(r * 0.12 + idx) * 6);
      px(ctx, vx + drift, 54 + r, 2, 3, `rgba(68, 224, 194, ${(0.35 * pulse).toFixed(2)})`);
    }
  }

  // MID PARALLAX (0.30x): Giant carved ancient stone lithophone pillars (Đàn Đá)
  const midSpan = 144;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const idx = Math.floor((sx + midOff + cameraX * 0.3) / midSpan);
    // Organ-pipe arrangement of 4 giant carved Đàn Đá basalt slabs
    for (let p = 0; p < 4; p++) {
      const pxPos = sx + 22 + p * 26;
      const ph = 92 + ((p * 23 + idx * 11) % 64);
      const py = viewH - ph;
      px(ctx, pxPos, py, 14, ph, '#0a161d');
      px(ctx, pxPos, py, 2, ph, '#1c404d');
      px(ctx, pxPos + 12, py, 2, ph, '#060e12');
      // Carved harmonic resonance rune glowing on stone slab
      const resonance = 0.55 + Math.sin(time * 2.8 + p * 1.1 + idx) * 0.45;
      px(ctx, pxPos + 5, py + 18, 4, 2, `rgba(98, 245, 214, ${(0.75 * resonance).toFixed(2)})`);
      px(ctx, pxPos + 6, py + 22, 2, 10, `rgba(98, 245, 214, ${(0.55 * resonance).toFixed(2)})`);
    }
  }

  // NEAR PARALLAX (0.55x): Foreground basalt columns & hanging crystal clusters
  const nearSpan = 210;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    px(ctx, sx, 0, 18, viewH, '#050b0f');
    px(ctx, sx + 17, 0, 1, viewH, '#1b4752');
    // Glowing jade crystal cluster jutting from column
    px(ctx, sx + 16, 128, 6, 3, '#4ef2d2');
    px(ctx, sx + 17, 124, 4, 4, '#2bb8a0');
    px(ctx, sx + 16, 132, 4, 3, '#2bb8a0');
  }

  drawMistLayer(ctx, cameraX * 0.42 + time * 3.5, viewH - 46, viewW, 22, 'rgba(48, 156, 148, 0.18)', time, 33);
}

// ============================================================================
// 7. ACT 2 ZONE 4: RỪNG THIÊNG CHÁY RỤI (act2_rung_thieng)
// ============================================================================
function renderAct2RungThiengBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // Smoldering amber-crimson apocalypse sky
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#0e0607');
  sky.addColorStop(0.32, '#280d0b');
  sky.addColorStop(0.68, '#541a10');
  sky.addColorStop(0.9, '#852e14');
  sky.addColorStop(1, '#331009');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Thick drifting ash clouds backlit by fire
  drawInkClouds(ctx, cameraX * 0.07 + time * 3.2, viewW, 44, '#1a0a09', '#b8481d', 8, 51);

  // FAR PARALLAX (0.12x): Scorched ridges with glowing ember fissures & burning distant temple roofs
  const farSpan = 210;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    const idx = Math.floor((sx + farOff + cameraX * 0.12) / farSpan);
    const peakH = 92 + Math.floor(hash1(idx * 9 + 4) * 38);
    const baseY = viewH - 22;
    for (let row = 0; row < peakH; row++) {
      const t = row / peakH;
      const w = Math.floor(20 + t * 160);
      px(ctx, sx + 96 - w / 2, baseY - peakH + row, w, 1, '#1a0908');
    }
    // Glowing ember fissure snaking down charred ridge
    for (let r = 12; r < peakH - 6; r += 4) {
      const fx = sx + 96 + Math.floor(Math.sin(r * 0.18 + idx) * 14);
      px(ctx, fx, baseY - peakH + r, 2, 3, r % 8 === 0 ? '#ff9d3b' : '#d93818');
    }
    // Burnt distant pagoda silhouette
    drawGothicPagodaRoof(ctx, sx + 164, baseY - 42, 34, 8, '#170807', '#7a2514', '#e05822');
  }

  // MID PARALLAX (0.30x): Charred colossal sacred banyan silhouettes & burnt temple gates
  const midSpan = 176;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const idx = Math.floor((sx + midOff + cameraX * 0.3) / midSpan);
    const tx = sx + 56;
    // Charred banyan trunk with glowing ember cracks
    px(ctx, tx - 11, 64, 22, viewH - 64, '#110606');
    px(ctx, tx - 18, viewH - 46, 36, 46, '#110606');
    px(ctx, tx - 11, 64, 1, viewH - 64, '#8c2e14');
    px(ctx, tx - 3, 118, 2, 24, '#ff6824');
    // Skeletal scorched branches
    px(ctx, tx - 44, 52, 42, 5, '#110606');
    px(ctx, tx + 4, 44, 46, 5, '#110606');
    px(ctx, tx - 38, 34, 5, 22, '#110606');
    px(ctx, tx + 34, 26, 5, 22, '#110606');
    px(ctx, tx - 44, 51, 34, 1, '#a83a18');
    px(ctx, tx + 6, 43, 38, 1, '#a83a18');

    // Burnt sacred temple gate (Cổng Tam Quan / Torii silhouette)
    const gx = sx + 132;
    px(ctx, gx - 20, viewH - 84, 5, 84, '#120706');
    px(ctx, gx + 15, viewH - 84, 5, 84, '#120706');
    px(ctx, gx - 26, viewH - 76, 52, 5, '#140807');
    drawGothicPagodaRoof(ctx, gx, viewH - 80, 58, 9, '#140807', '#7d2814', '#e86828');
    if (idx % 2 === 0) {
      px(ctx, gx - 18, viewH - 70, 2, 8, '#ff802e');
    }
  }

  // NEAR PARALLAX (0.55x): Scorched dead trunk silhouettes
  const nearSpan = 224;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    px(ctx, sx, 46, 14, viewH - 46, '#090404');
    px(ctx, sx + 13, 46, 1, viewH - 46, '#5c1f0e');
  }

  // Heat haze & rising embers + drifting ash sparks
  drawMistLayer(ctx, cameraX * 0.5 + time * 7, viewH - 46, viewW, 22, 'rgba(148, 44, 18, 0.22)', time, 61);
  for (let i = 0; i < 24; i++) {
    const ex = wrapMod(i * 41 - cameraX * 0.35 + Math.sin(time * 1.6 + i) * 14, viewW);
    const ey = viewH - wrapMod(time * (18 + (i % 5) * 7) + i * 29, viewH + 16);
    const col = i % 3 === 0 ? '#ffd86b' : i % 3 === 1 ? '#ff6a24' : '#b89f96';
    px(ctx, ex, ey, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1, col);
  }
}

// ============================================================================
// 8. ACT 2 SECRET: MỘ CỔ TƯỚNG QUÂN (act2_mo_co)
// ============================================================================
function renderMoCoBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // Pale cold moonlit necropolis sky
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#07090f');
  sky.addColorStop(0.36, '#121824');
  sky.addColorStop(0.72, '#1c2433');
  sky.addColorStop(1, '#0d111a');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Stark cold silver-blue full moon
  const moonX = Math.floor(viewW * 0.54 - wrapMod(cameraX * 0.025, 180) * 0.18);
  const moonY = 50;
  const halo = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 72);
  halo.addColorStop(0, 'rgba(206, 224, 245, 0.34)');
  halo.addColorStop(0.45, 'rgba(116, 146, 186, 0.14)');
  halo.addColorStop(1, 'rgba(12, 18, 28, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(moonX - 76, moonY - 76, 152, 152);
  for (let dy = -20; dy <= 20; dy++) {
    const span = Math.floor(Math.sqrt(20 * 20 - dy * dy));
    px(ctx, moonX - span, moonY + dy, span * 2, 1, dy < 4 ? '#dce8f5' : '#b2c6de');
  }
  px(ctx, moonX - 8, moonY - 6, 6, 4, '#9ab2cf');
  px(ctx, moonX + 4, moonY + 5, 5, 4, '#92aac7');

  drawInkClouds(ctx, cameraX * 0.05 + time * 1.6, viewW, 44, '#0f1521', '#40536e', 6, 71);

  // FAR PARALLAX (0.12x): Crumbling mausoleum arches & imperial tomb domes
  const farSpan = 200;
  const farOff = wrapMod(cameraX * 0.12, farSpan);
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    drawGothicArchSpan(ctx, sx + 12, viewH - 122, 92, 122, 14, '#101621', '#2c3b52');
    // Mausoleum dome & pagoda crest
    drawGothicPagodaRoof(ctx, sx + 58, viewH - 122, 68, 10, '#121926', '#33455e', '#6f89ab');
    // Weathered stone steles (Bia Đá)
    px(ctx, sx + 132, viewH - 78, 18, 78, '#111824');
    px(ctx, sx + 134, viewH - 82, 14, 4, '#2c3b52');
    px(ctx, sx + 162, viewH - 64, 14, 64, '#0f1520');
  }

  // MID PARALLAX (0.30x): Towering stone guardian statues (Tượng Quan Võ) & weathered steles
  const midSpan = 160;
  const midOff = wrapMod(cameraX * 0.3, midSpan);
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const gx = sx + 58;
    const baseY = viewH - 20;
    // Pedestal
    px(ctx, gx - 16, baseY - 14, 32, 34, '#0e131d');
    px(ctx, gx - 18, baseY - 16, 36, 3, '#33455e');
    // Armored Tượng Quan Võ body & ceremonial robe
    px(ctx, gx - 11, baseY - 68, 22, 54, '#111824');
    px(ctx, gx - 14, baseY - 62, 28, 16, '#141c2b'); // Broad armored pauldrons
    px(ctx, gx - 11, baseY - 68, 2, 54, '#364a66'); // Moonlight rim
    // Head & official helmet (mũ trụ tướng quân)
    px(ctx, gx - 6, baseY - 82, 12, 14, '#141c2b');
    px(ctx, gx - 8, baseY - 85, 16, 4, '#3e5473');
    px(ctx, gx - 2, baseY - 91, 4, 6, '#506b8f');
    // Vertical stone halberd / sword held straight in front
    px(ctx, gx + 12, baseY - 98, 2, 84, '#2b3d54');
    px(ctx, gx + 10, baseY - 94, 6, 8, '#536f94');

    // Companion weathered stele beside guardian
    px(ctx, sx + 122, baseY - 52, 16, 72, '#0d121c');
    px(ctx, sx + 122, baseY - 52, 1, 72, '#2d3f57');
    px(ctx, sx + 126, baseY - 40, 8, 2, '#223045');
    px(ctx, sx + 126, baseY - 34, 8, 2, '#223045');
  }

  // NEAR PARALLAX (0.55x): Cracked tomb obelisks
  const nearSpan = 220;
  const nearOff = wrapMod(cameraX * 0.55, nearSpan);
  for (let sx = -nearOff - nearSpan; sx < viewW + nearSpan; sx += nearSpan) {
    px(ctx, sx, 74, 16, viewH - 74, '#080b12');
    px(ctx, sx, 74, 1, viewH - 74, '#29384f');
    px(ctx, sx + 2, 66, 12, 8, '#0b0f18');
  }

  // Cold spectral mist & pale blue-silver soul wisps
  drawMistLayer(ctx, cameraX * 0.45 + time * 3.2, viewH - 48, viewW, 24, 'rgba(116, 148, 186, 0.18)', time, 81);
  for (let i = 0; i < 12; i++) {
    const wx = wrapMod(i * 51 - cameraX * 0.3 + Math.sin(time * 0.8 + i) * 14, viewW);
    const wy = viewH - 36 - wrapMod(time * 9 + i * 27, 130);
    px(ctx, wx, wy, 2, 2, 'rgba(178, 218, 255, 0.55)');
  }
}

// ============================================================================
// 9. ACT 2 ZONE 5: ĐỈNH ĐỀN TẢN VIÊN (act2_dinh_tan_vien)
// ============================================================================
function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function drawForkedHackLinhBolt(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  height: number,
  seed: number,
) {
  let bx = Math.floor(startX);
  const stepH = 6;
  const steps = Math.floor(height / stepH);
  for (let s = 0; s < steps; s++) {
    const sy = Math.floor(startY + s * stepH);
    const jitter = Math.floor((hash1(seed * 19 + s * 7) - 0.5) * 10);
    bx += jitter;
    // Soft violet outer aura + crisp purple-white core (zero ctx.arc)
    px(ctx, bx - 1, sy, 4, stepH, 'rgba(168, 85, 247, 0.36)');
    px(ctx, bx, sy, 2, stepH, '#f3e8ff');

    // Periodic forked secondary branch
    if (s === 3 || s === 7) {
      const dir = s === 3 ? -1 : 1;
      let fx = bx;
      for (let b = 0; b < 5; b++) {
        fx += dir * (2 + Math.floor(hash1(seed * 31 + b * 5 + s) * 3));
        const fy = sy + b * 5;
        px(ctx, fx - 1, fy, 3, 5, 'rgba(192, 132, 252, 0.3)');
        px(ctx, fx, fy, 1, 5, '#e9d5ff');
      }
    }
  }
}

function renderAct2DinhTanVienBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, cameraY, time } = state;
  const camCenter = cameraX + viewW * 0.5;

  // Smooth crossfade into Hang Linh Mạch & Hậu Điện (Segment 3: x = 6800..10200)
  const cavernIn = smoothstep(6600, 6920, camCenter);
  const cavernOut = 1 - smoothstep(10080, 10400, camCenter);
  const cavernAlpha = Math.max(0, Math.min(1, cavernIn * cavernOut));
  const outdoorAlpha = 1 - cavernAlpha;

  // Subtle vertical mountain-climb parallax offset (clamped for full coverage)
  const climbT = Math.max(0, Math.min(1, (480 - cameraY) / 360));
  const yShift = Math.round((1 - climbT) * 12);

  // --------------------------------------------------------------------------
  // LAYER 0 (Far Sky, 0.08x parallax): Deep violet-indigo mountain storm sky
  // --------------------------------------------------------------------------
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#140d21');
  sky.addColorStop(0.35, '#1d1330');
  sky.addColorStop(0.7, '#281a40');
  sky.addColorStop(1, '#211536');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Atmospheric pixel-snapped horizontal dithering bands
  for (let y = 14; y < 156; y += 6) {
    px(
      ctx,
      0,
      y,
      viewW,
      1,
      y < 80 ? 'rgba(66, 44, 108, 0.16)' : 'rgba(94, 62, 142, 0.14)',
    );
  }

  // Periodic forked Hắc Linh purple-white lightning bolts flashing behind clouds
  const boltCycleA = wrapMod(time, 5.4);
  const boltActiveA =
    (boltCycleA > 4.65 && boltCycleA < 4.82) || (boltCycleA > 4.88 && boltCycleA < 4.98);
  const boltCycleB = wrapMod(time + 2.7, 6.8);
  const boltActiveB = boltCycleB > 6.12 && boltCycleB < 6.26;
  const anyBolt = (boltActiveA || boltActiveB) && outdoorAlpha > 0.05;

  if (anyBolt) {
    const flashAlpha = (boltActiveA ? 0.18 : 0.12) * outdoorAlpha;
    ctx.fillStyle = `rgba(196, 148, 255, ${flashAlpha.toFixed(2)})`;
    ctx.fillRect(-8, -8, viewW + 16, viewH * 0.72);
    if (boltActiveA) {
      const bxA = wrapMod(140 - cameraX * 0.08 + Math.floor(time / 5.4) * 97, viewW - 60) + 30;
      drawForkedHackLinhBolt(ctx, bxA, 6, 108, Math.floor(time * 2));
    }
    if (boltActiveB) {
      const bxB = wrapMod(310 - cameraX * 0.08 + Math.floor(time / 6.8) * 131, viewW - 60) + 30;
      drawForkedHackLinhBolt(ctx, bxB, 10, 96, Math.floor(time * 3) + 17);
    }
  }

  // Storm clouds at 0.08x parallax (backlit during Hắc Linh flashes)
  if (outdoorAlpha > 0.02) {
    ctx.save();
    if (outdoorAlpha < 0.99) ctx.globalAlpha = outdoorAlpha;
    drawInkClouds(
      ctx,
      cameraX * 0.08 + time * 4.2,
      viewW,
      36 + Math.floor(yShift * 0.3),
      '#1a112b',
      anyBolt ? '#b68cf5' : '#402c66',
      9,
      91,
    );

    // ------------------------------------------------------------------------
    // LAYER 1 (Mid-Far, 0.22x parallax): Jagged Tản Viên peaks, ruined pagodas
    // & rolling luminous sea of pale-violet clouds
    // ------------------------------------------------------------------------
    const farSpan = 220;
    const farOff = wrapMod(cameraX * 0.22, farSpan);
    const peakBaseY = viewH - 28 + yShift;

    for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
      const idx = Math.floor((sx + farOff + cameraX * 0.22) / farSpan);
      const peakH = 112 + Math.floor(hash1(idx * 7 + 3) * 44);
      const peakCx = Math.floor(sx + 84);

      // Jagged Tản Viên mountain ridge silhouette
      for (let row = 0; row < peakH; row += 2) {
        const t = row / peakH;
        const jag = Math.floor(Math.sin(row * 0.22 + idx * 1.7) * 5);
        const w = Math.max(4, Math.floor(8 + t * 176 + jag));
        const ry = peakBaseY - peakH + row;
        px(ctx, peakCx - w * 0.5, ry, w, 2, row < 18 ? '#281b42' : '#1d1333');
        // Storm-lit left ridge rim
        px(ctx, peakCx - w * 0.5, ry, 2, 2, anyBolt ? '#8b6bc2' : '#432e69');
      }

      // Secondary jagged crag shoulder
      const secCx = Math.floor(sx + 176);
      const secH = 84 + Math.floor(hash1(idx * 11 + 5) * 34);
      for (let row = 0; row < secH; row += 2) {
        const t = row / secH;
        const w = Math.max(4, Math.floor(10 + t * 130));
        const ry = peakBaseY - secH + row;
        px(ctx, secCx - w * 0.5, ry, w, 2, '#18102b');
        px(ctx, secCx - w * 0.5, ry, 2, 2, '#372557');
      }

      // Distant ruined Đại Việt curved-eave pagoda perched on cliff
      const pagX = peakCx + (idx % 2 === 0 ? -12 : 14);
      const pagY = peakBaseY - peakH + 28;
      px(ctx, pagX - 9, pagY - 14, 18, 20, '#160e26');
      drawGothicPagodaRoof(ctx, pagX, pagY - 12, 34, 7, '#1b1230', '#48326e', '#7e63ad');
      drawGothicPagodaRoof(ctx, pagX, pagY - 24, 24, 6, '#1b1230', '#48326e', '#9378c4');
      // Faint ritual ember inside pagoda slit
      px(ctx, pagX - 1, pagY - 8, 2, 4, idx % 2 === 0 ? '#d8b4fe' : '#f59e0b');
    }

    // Luminous rolling sea of pale-violet clouds (Biển Mây Tản Viên)
    const cloudSpan = 96;
    const cloudScroll = cameraX * 0.22 + time * 4.5;
    const cloudOff = wrapMod(cloudScroll, cloudSpan);
    const seaY = viewH - 76 + Math.floor(yShift * 0.6);
    for (let cx = -cloudOff - cloudSpan; cx < viewW + cloudSpan; cx += 48) {
      const cIdx = Math.floor((cx + cloudOff + cloudScroll) / 48);
      const bob = Math.round(Math.sin(time * 0.65 + cIdx * 1.1) * 3);
      const cw = 64 + Math.floor(hash1(cIdx * 5 + 2) * 28);
      const cy = seaY + bob + ((cIdx % 3) - 1) * 4;
      px(ctx, cx, cy, cw, 22, 'rgba(148, 122, 196, 0.24)');
      px(ctx, cx + 8, cy - 3, cw - 16, 4, 'rgba(196, 174, 235, 0.22)');
      px(ctx, cx + 14, cy - 4, Math.max(8, cw - 28), 2, 'rgba(224, 208, 250, 0.28)');
    }
    px(ctx, 0, seaY + 18, viewW, viewH - seaY + 8, 'rgba(92, 68, 138, 0.26)');

    // ------------------------------------------------------------------------
    // LAYER 2A (Mid-Near, 0.48x parallax): Scorched pines & cloud waterfalls
    // ------------------------------------------------------------------------
    const midSpan = 188;
    const midOff = wrapMod(cameraX * 0.48, midSpan);
    for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
      const idx = Math.floor((sx + midOff + cameraX * 0.48) / midSpan);

      // Steep dark violet-slate crag ledge
      const cragX = Math.floor(sx + 18);
      const cragY = viewH - 96 + ((idx * 13) % 24) + yShift;
      px(ctx, cragX, cragY, 72, viewH - cragY + 12, '#150e24');
      px(ctx, cragX, cragY, 72, 3, '#332252');
      px(ctx, cragX, cragY, 2, viewH - cragY + 12, '#2d1e47');

      // Cascading cloud waterfall (Thác Mây) spilling down the crag gap
      const wfX = cragX + 78;
      const wfTop = cragY + 6;
      const wfH = viewH - wfTop + 10;
      px(ctx, wfX, wfTop, 16, wfH, 'rgba(176, 152, 224, 0.22)');
      px(ctx, wfX + 3, wfTop, 8, wfH, 'rgba(216, 200, 245, 0.18)');
      for (let k = 0; k < 5; k++) {
        const dropY = wfTop + wrapMod(k * 22 + time * 32 + idx * 9, wfH);
        const dropX = wfX + 2 + ((k * 3 + idx) % 11);
        px(ctx, dropX, dropY, 2, 7, 'rgba(236, 226, 255, 0.42)');
      }
      // Billowing cloud spray at waterfall base
      px(ctx, wfX - 6, viewH - 34, 28, 10, 'rgba(202, 182, 238, 0.28)');

      // Scorched ancient pine tree (Tùng cháy sém) clinging to crag
      const pineX = cragX + 26;
      const pineH = 68 + ((idx * 17) % 26);
      const pineTop = cragY - pineH;
      // Windswept crooked trunk leaning right-to-left under mountain gale
      for (let py = 0; py < pineH; py += 4) {
        const lean = Math.round(Math.sin(py * 0.08 + idx) * 2 - (1 - py / pineH) * 5);
        px(ctx, pineX + lean - 2, pineTop + py, 5, 4, '#130c20');
        px(ctx, pineX + lean - 2, pineTop + py, 1, 4, '#2f204a');
      }
      // Tiered scorched pine needle boughs whipped by gale
      for (let b = 0; b < 3; b++) {
        const by = pineTop + 6 + b * 14;
        const bw = 28 + b * 8;
        const bx = pineX - bw * 0.65;
        px(ctx, bx, by, bw, 5, '#120b1f');
        px(ctx, bx - 4, by + 2, bw - 4, 3, '#1e1333');
        px(ctx, bx + 2, by, bw - 8, 1, '#3b285e');
      }
      // Smoldering ember knot in scorched trunk
      if (idx % 2 === 0) {
        px(ctx, pineX - 1, cragY - 22, 2, 4, '#d97706');
        px(ctx, pineX - 1, cragY - 21, 1, 2, '#fbbf24');
      }
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // LAYER 2B (Cavern Crossfade in Segment 3: x = 6800..10200)
  // Vaulted subterranean mountain cavern columns & pulsing amethyst/black-blood veins
  // --------------------------------------------------------------------------
  if (cavernAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = cavernAlpha;

    // Deep amethyst-slate subterranean cavern veil (readable, never pitch black)
    const cavBg = ctx.createLinearGradient(0, 0, 0, viewH);
    cavBg.addColorStop(0, '#130b21');
    cavBg.addColorStop(0.5, '#1e1233');
    cavBg.addColorStop(1, '#150d24');
    ctx.fillStyle = cavBg;
    ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

    const cavSpan = 160;
    const cavOff = wrapMod(cameraX * 0.48, cavSpan);
    for (let sx = -cavOff - cavSpan; sx < viewW + cavSpan; sx += cavSpan) {
      const idx = Math.floor((sx + cavOff + cameraX * 0.48) / cavSpan);
      // Vaulted subterranean cavern arch & stout carved columns
      drawGothicArchSpan(ctx, sx, 12, cavSpan, viewH - 12, 18, '#160e26', '#3d2863');

      // Hanging ceiling stalactites
      for (let st = 0; st < 3; st++) {
        const stX = Math.floor(sx + 44 + st * 34);
        const stH = 22 + Math.floor(hash1(idx * 13 + st * 5) * 28);
        for (let r = 0; r < stH; r += 2) {
          const w = Math.max(2, Math.floor((1 - r / stH) * 14));
          px(ctx, stX - w * 0.5, r, w, 2, '#140c21');
        }
      }

      // Pulsing amethyst & black-blood (Hắc Huyết) crystal vein snaking up arch/pillar
      const pulse = 0.58 + Math.sin(time * 2.5 + idx * 1.7) * 0.42;
      const veinAlpha = (0.45 + 0.45 * pulse).toFixed(2);
      const isBloodVein = idx % 2 === 1;
      const veinCol = isBloodVein
        ? `rgba(225, 29, 72, ${veinAlpha})`
        : `rgba(192, 132, 252, ${veinAlpha})`;
      const coreCol = isBloodVein ? '#fda4af' : '#f3e8ff';

      for (let vy = 32; vy < viewH - 18; vy += 4) {
        const vx = Math.floor(sx + 8 + Math.sin(vy * 0.09 + idx) * 4);
        px(ctx, vx, vy, 2, 4, veinCol);
        if (vy % 16 === 0) {
          px(ctx, vx, vy, 1, 2, coreCol);
        }
      }
      // Branching crystal cluster on arch haunch
      px(ctx, sx + 22, 44, 4, 8, veinCol);
      px(ctx, sx + 26, 48, 3, 6, coreCol);
    }

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // LAYER 3 (Foreground / Atmospheric Mist): Drifting violet mist & mountain gale embers/wisps
  // --------------------------------------------------------------------------
  drawMistLayer(
    ctx,
    cameraX * 0.62 + time * 7.5,
    viewH - 52,
    viewW,
    24,
    cavernAlpha > 0.5 ? 'rgba(98, 54, 148, 0.20)' : 'rgba(136, 102, 192, 0.20)',
    time,
    95,
  );
  drawMistLayer(
    ctx,
    cameraX * 0.78 + time * 11,
    viewH - 26,
    viewW,
    18,
    'rgba(78, 50, 124, 0.24)',
    time,
    99,
  );

  // Wind-swept diagonal mountain embers & cloud wisps (zero-GC deterministic loop)
  for (let i = 0; i < 24; i++) {
    const speedX = 72 + (i % 5) * 18;
    const speedY = 16 + (i % 3) * 9;
    const wx = wrapMod(i * 59 - time * speedX - cameraX * 0.55, viewW + 40) - 20;
    const wy = wrapMod(i * 37 + time * speedY, viewH + 20) - 10;
    if (i % 4 === 0) {
      // Mountain ember spark
      px(ctx, wx, wy, 2, 1, i % 8 === 0 ? '#fbbf24' : '#c084fc');
    } else {
      // Wind-swept pale-violet cloud wisp streak
      px(ctx, wx, wy, 4 + (i % 3) * 2, 1, 'rgba(221, 214, 254, 0.28)');
    }
  }
}

// ============================================================================
// 10. ACT 3 ZONE 1: SƯỜN NÚI TẢN VIÊN & THÔN NHỎ ĐẦU THÀNH (act3_thon_nho)
// ============================================================================
function lerpRgb(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function renderAct3ThonNhoBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, cameraY, time } = state;
  const camCenter = cameraX + viewW * 0.5;

  // Smooth crossfade from descending Tản Viên cliffs (0..4200) into Thôn Nhỏ countryside (4200..5800)
  const villageT = smoothstep(3720, 4360, camCenter);
  const mountainAlpha = 1 - villageT;
  const descentT = Math.max(0, Math.min(1, (cameraY - 80) / 320));
  const yShift = Math.round((1 - descentT) * 10);

  // --------------------------------------------------------------------------
  // LAYER 0 (Far Sky, 0.06x parallax): Mountain twilight -> slate-amber dusk
  // --------------------------------------------------------------------------
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, lerpRgb([22, 28, 48], [28, 25, 44], villageT));
  sky.addColorStop(0.36, lerpRgb([39, 52, 82], [58, 45, 70], villageT));
  sky.addColorStop(0.72, lerpRgb([60, 79, 112], [108, 74, 70], villageT));
  sky.addColorStop(1, lerpRgb([43, 57, 84], [156, 104, 72], villageT));
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Pixel-snapped horizontal atmospheric dithering bands
  for (let y = 16; y < 148; y += 6) {
    px(
      ctx,
      0,
      y,
      viewW,
      1,
      villageT > 0.5
        ? 'rgba(186, 126, 86, 0.12)'
        : y < 76
          ? 'rgba(110, 138, 184, 0.14)'
          : 'rgba(148, 174, 212, 0.12)',
    );
  }

  // Eastern horizon twilight dusk glow / pale crescent moon
  const moonX = Math.floor(viewW * 0.78 - wrapMod(cameraX * 0.03, 180) * 0.15);
  const moonY = Math.floor(54 + villageT * 24);
  const halo = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 74);
  halo.addColorStop(
    0,
    villageT > 0.5 ? 'rgba(245, 184, 114, 0.34)' : 'rgba(196, 220, 250, 0.30)',
  );
  halo.addColorStop(
    0.5,
    villageT > 0.5 ? 'rgba(186, 108, 78, 0.16)' : 'rgba(110, 142, 188, 0.14)',
  );
  halo.addColorStop(1, 'rgba(24, 24, 42, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(moonX - 78, moonY - 78, 156, 156);
  for (let dy = -12; dy <= 12; dy++) {
    const span = Math.floor(Math.sqrt(12 * 12 - dy * dy));
    px(
      ctx,
      moonX - span,
      moonY + dy,
      span * 2,
      1,
      villageT > 0.5 ? '#f5cf9a' : '#dce8fa',
    );
  }

  // High-altitude drifting twilight clouds
  drawInkClouds(
    ctx,
    cameraX * 0.06 + time * 2.4,
    viewW,
    42 + Math.floor(yShift * 0.4),
    villageT > 0.5 ? 'rgba(54, 38, 52, 0.62)' : 'rgba(34, 46, 72, 0.62)',
    villageT > 0.5 ? 'rgba(224, 158, 108, 0.28)' : 'rgba(154, 184, 224, 0.28)',
    7,
    103,
  );

  // --------------------------------------------------------------------------
  // LAYER 1 (Far, 0.18x parallax): Descending Tản Viên Cliffs <-> Kinh Thành Ramparts
  // --------------------------------------------------------------------------
  if (mountainAlpha > 0.02) {
    ctx.save();
    if (mountainAlpha < 0.99) ctx.globalAlpha = mountainAlpha;

    const farSpan = 220;
    const farOff = wrapMod(cameraX * 0.18, farSpan);
    const baseY = viewH - 22 + yShift;

    for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
      const idx = Math.floor((sx + farOff + cameraX * 0.18) / farSpan);
      const peakH = 104 + Math.floor(hash1(idx * 5 + 3) * 42);
      const peakX = Math.floor(sx + 84);

      // Sloping mountain ridge stepping down eastward
      for (let row = 0; row < peakH; row += 2) {
        const t = row / peakH;
        const w = Math.max(8, Math.floor(14 + t * 172));
        const ry = baseY - peakH + row;
        px(ctx, peakX - w * 0.55, ry, w, 2, row < 20 ? '#2a3854' : '#1e2940');
        px(ctx, peakX - w * 0.55, ry, 2, 2, '#5a7299');
      }

      // Pine tufts along ridge shoulder
      for (let p = 0; p < 3; p++) {
        const pxX = peakX - 24 + p * 22;
        const pyY = baseY - peakH + 18 + p * 12;
        px(ctx, pxX - 4, pyY - 10, 8, 10, '#1a2638');
        px(ctx, pxX - 2, pyY - 14, 4, 4, '#2b3d57');
      }

      // Distant silver-mist mountain waterfall
      const wfX = peakX + 46;
      const wfTop = baseY - peakH + 34;
      const wfH = Math.max(18, baseY - wfTop);
      px(ctx, wfX, wfTop, 6, wfH, 'rgba(156, 198, 232, 0.24)');
      for (let k = 0; k < 5; k++) {
        const dropY = wfTop + wrapMod(k * 18 + time * 28 + idx * 7, wfH);
        px(ctx, wfX + 1 + (k % 3), dropY, 2, 5, 'rgba(226, 240, 255, 0.45)');
      }
      px(ctx, wfX - 6, baseY - 8, 18, 8, 'rgba(186, 214, 242, 0.25)');
    }

    // Drifting valley cloud ribbons
    drawMistLayer(
      ctx,
      cameraX * 0.22 + time * 3.8,
      viewH - 78 + Math.floor(yShift * 0.5),
      viewW,
      24,
      'rgba(164, 190, 224, 0.20)',
      time,
      107,
    );
    ctx.restore();
  }

  if (villageT > 0.02) {
    ctx.save();
    if (villageT < 0.99) ctx.globalAlpha = villageT;

    // Distant fallen Capital (Kinh Thành) ramparts & watchtowers on eastern horizon
    const wallY = viewH - 78;
    const capSpan = 240;
    const capOff = wrapMod(cameraX * 0.18, capSpan);
    for (let sx = -capOff - capSpan; sx < viewW + capSpan; sx += capSpan) {
      const idx = Math.floor((sx + capOff + cameraX * 0.18) / capSpan);
      // Long dark silhouette city curtain wall with crenellations
      px(ctx, sx, wallY + 26, capSpan, viewH - wallY, '#261e2b');
      px(ctx, sx, wallY + 25, capSpan, 2, '#5e4548');
      for (let cx = sx; cx < sx + capSpan; cx += 14) {
        if ((cx + idx * 7) % 5 !== 0) {
          px(ctx, cx, wallY + 20, 8, 6, '#2b2130');
        }
      }
      // Ruined gatehouse / watchtower silhouette
      const tx = sx + 74;
      const th = 42 + (idx % 2) * 14;
      px(ctx, tx - 16, wallY + 26 - th, 32, th, '#211926');
      drawGothicPagodaRoof(ctx, tx, wallY + 26 - th, 44, 8, '#261d2b', '#694a4a', '#9e6c56');
      // Faint distant siege beacon ember
      if (idx % 2 === 0) {
        px(ctx, tx - 2, wallY + 26 - th + 12, 3, 4, '#e07a2b');
      }

      // Secondary distant pagoda roof silhouette
      const px2 = sx + 184;
      px(ctx, px2 - 12, wallY + 4, 24, 24, '#241b29');
      drawGothicPagodaRoof(ctx, px2, wallY + 4, 34, 7, '#281f2e', '#614548');
    }

    // Serene low hills in front of distant ramparts
    const hillSpan = 190;
    const hillOff = wrapMod(cameraX * 0.24, hillSpan);
    for (let sx = -hillOff - hillSpan; sx < viewW + hillSpan; sx += hillSpan) {
      for (let r = 0; r < 34; r += 2) {
        const w = 80 + r * 3;
        px(ctx, sx + 95 - w * 0.5, viewH - 34 + r, w, 2, '#282633');
      }
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // LAYER 2 (Mid-Near, 0.40x parallax): Misty Pines & Waterfalls <-> Bamboo & Smoke
  // --------------------------------------------------------------------------
  if (mountainAlpha > 0.02) {
    ctx.save();
    if (mountainAlpha < 0.99) ctx.globalAlpha = mountainAlpha;

    const midSpan = 180;
    const midOff = wrapMod(cameraX * 0.4, midSpan);
    for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
      const idx = Math.floor((sx + midOff + cameraX * 0.4) / midSpan);
      const ledgeY = viewH - 86 + ((idx * 11) % 20) + yShift;

      // Crag silhouette
      px(ctx, sx + 14, ledgeY, 64, viewH - ledgeY + 12, '#172030');
      px(ctx, sx + 14, ledgeY, 64, 2, '#415575');

      // Misty pine tree silhouette
      const pineX = sx + 44;
      const pineH = 66 + ((idx * 13) % 24);
      px(ctx, pineX - 2, ledgeY - pineH + 10, 4, pineH - 10, '#141c2b');
      for (let b = 0; b < 4; b++) {
        const bw = 18 + b * 8;
        const by = ledgeY - pineH + b * 13;
        px(ctx, pineX - bw * 0.5, by, bw, 5, '#172333');
        px(ctx, pineX - bw * 0.5 + 2, by, bw - 4, 1, '#394f6e');
      }

      // Secondary cliffside mist waterfall
      if (idx % 2 === 0) {
        const cwfX = sx + 114;
        const cwfTop = ledgeY + 10;
        px(ctx, cwfX, cwfTop, 10, viewH - cwfTop + 8, 'rgba(164, 200, 232, 0.18)');
        for (let k = 0; k < 4; k++) {
          const dy = cwfTop + wrapMod(k * 20 + time * 30 + idx * 5, viewH - cwfTop + 8);
          px(ctx, cwfX + 2 + (k % 5), dy, 2, 6, 'rgba(232, 242, 255, 0.36)');
        }
      }
    }
    ctx.restore();
  }

  if (villageT > 0.02) {
    ctx.save();
    if (villageT < 0.99) ctx.globalAlpha = villageT;

    // Serene bamboo ridges & distant thatched village roofs with rising chimney smoke
    const vilSpan = 176;
    const vilOff = wrapMod(cameraX * 0.4, vilSpan);
    for (let sx = -vilOff - vilSpan; sx < viewW + vilSpan; sx += vilSpan) {
      const idx = Math.floor((sx + vilOff + cameraX * 0.4) / vilSpan);
      const groundY = viewH - 22;

      // Bamboo stalks cluster
      const bamX = sx + 26;
      for (let b = 0; b < 5; b++) {
        const bx = bamX + b * 9;
        const bh = 68 + ((b * 13 + idx * 7) % 28);
        const sway = Math.round(Math.sin(time * 1.3 + bx * 0.04 + b) * 1.4);
        px(ctx, bx, groundY - bh * 0.5, 2, bh * 0.5, '#1d2624');
        px(ctx, bx + sway, groundY - bh, 2, bh * 0.5, '#273630');
        // Leafy bamboo canopy tufts
        px(ctx, bx + sway - 5, groundY - bh + 4, 12, 3, '#2d3f36');
        px(ctx, bx + sway - 3, groundY - bh + 12, 10, 2, '#24332c');
      }

      // Distant village cottage silhouette + gentle chimney smoke
      const hx = sx + 116;
      px(ctx, hx - 20, groundY - 24, 40, 24, '#1f1922');
      // Thatched roof silhouette
      for (let r = 0; r < 14; r++) {
        const rw = 20 + r * 2;
        px(ctx, hx - rw * 0.5, groundY - 38 + r, rw, 1, r < 3 ? '#59423a' : '#2d2224');
      }
      // Warm distant cottage window glow
      px(ctx, hx - 4, groundY - 16, 6, 5, '#e89b48');
      // Gentle rising chimney smoke wisps
      const smokeX = hx + 11;
      for (let s = 0; s < 5; s++) {
        const prog = wrapMod(time * 0.32 + s * 0.2 + idx * 0.17, 1);
        const sy = Math.floor(groundY - 38 - prog * 34);
        const sxOff = Math.round(Math.sin(time * 1.2 + s + prog * 4) * 3);
        const alpha = (1 - prog) * 0.28;
        px(ctx, smokeX + sxOff, sy, 4 + Math.floor(prog * 4), 3, `rgba(218, 198, 186, ${alpha.toFixed(2)})`);
      }
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // LAYER 3 (Foreground Mist & Atmospheric Motes, 0.68x parallax)
  // --------------------------------------------------------------------------
  drawMistLayer(
    ctx,
    cameraX * 0.64 + time * 5.2,
    viewH - 42,
    viewW,
    22,
    villageT > 0.5 ? 'rgba(196, 146, 104, 0.16)' : 'rgba(138, 170, 206, 0.18)',
    time,
    109,
  );

  // Zero-GC deterministic particles: mountain mist wisps -> warm village fireflies
  for (let i = 0; i < 22; i++) {
    const wx = wrapMod(i * 53 - cameraX * 0.52 + Math.sin(time * 0.9 + i) * 14, viewW + 24) - 12;
    const wy =
      villageT > 0.5
        ? viewH - 28 - wrapMod(i * 29 + time * (8 + (i % 3) * 4), 130)
        : 40 + wrapMod(i * 31 + time * (10 + (i % 4) * 4), viewH - 60);
    if (villageT > 0.5) {
      const glow = 0.55 + Math.sin(time * 3.4 + i * 1.7) * 0.45;
      px(ctx, wx, wy, i % 3 === 0 ? 2 : 1, 1, `rgba(255, 208, 118, ${glow.toFixed(2)})`);
    } else {
      px(ctx, wx, wy, 4 + (i % 3) * 2, 1, 'rgba(214, 232, 250, 0.26)');
    }
  }
}

// ============================================================================
// 11. ACT 3 ZONE 2: NGOẠI VI THÀNH CỔ LOA (act3_ngoai_vi)
// ============================================================================
function renderAct3NgoaiViBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  const { cameraX, time } = state;

  // --------------------------------------------------------------------------
  // LAYER 0 (Far Sky, 0.06x parallax): Blood-tinted dusk -> smoldering ochre horizon
  // --------------------------------------------------------------------------
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, '#1b1019');
  sky.addColorStop(0.38, '#3c1e26');
  sky.addColorStop(0.72, '#572b2a');
  sky.addColorStop(1, '#6b3b2e');
  ctx.fillStyle = sky;
  ctx.fillRect(-8, -8, viewW + 16, viewH + 16);

  // Subtle pixel-snapped dusk atmospheric bands
  for (let y = 16; y < 142; y += 6) {
    px(
      ctx,
      0,
      y,
      viewW,
      1,
      y < 76 ? 'rgba(92, 38, 48, 0.16)' : 'rgba(156, 84, 58, 0.14)',
    );
  }

  // Veiled low blood-ochre dusk sun on eastern horizon
  const sunX = Math.floor(viewW * 0.76 - wrapMod(cameraX * 0.03, 180) * 0.18);
  const sunY = Math.floor(viewH * 0.56);
  const halo = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 82);
  halo.addColorStop(0, 'rgba(235, 138, 86, 0.36)');
  halo.addColorStop(0.45, 'rgba(168, 58, 52, 0.18)');
  halo.addColorStop(1, 'rgba(42, 20, 24, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(sunX - 86, sunY - 86, 172, 172);
  for (let dy = -16; dy <= 16; dy++) {
    const span = Math.floor(Math.sqrt(16 * 16 - dy * dy));
    px(ctx, sunX - span, sunY + dy, span * 2, 1, dy < 2 ? '#e89968' : '#b85a48');
  }

  // Dusk smoke clouds rimmed in smoldering ochre
  drawInkClouds(
    ctx,
    cameraX * 0.07 + time * 3.6,
    viewW,
    46,
    'rgba(40, 20, 26, 0.72)',
    'rgba(182, 92, 64, 0.34)',
    8,
    121,
  );

  // --------------------------------------------------------------------------
  // LAYER 1 (Mid-Far, 0.18x parallax): Shattered Kinh Thành & Towering Cổ Loa Ramparts
  // --------------------------------------------------------------------------
  const farSpan = 260;
  const farOff = wrapMod(cameraX * 0.18, farSpan);
  const farBaseY = viewH - 18;
  for (let sx = -farOff - farSpan; sx < viewW + farSpan; sx += farSpan) {
    const idx = Math.floor((sx + farOff + cameraX * 0.18) / farSpan);

    // Towering stepped Cổ Loa spiral citadel rampart silhouette
    const citadelX = sx + 56;
    const citH = 92 + (idx % 2) * 18;
    px(ctx, citadelX - 38, farBaseY - citH, 76, citH, '#29141c');
    px(ctx, citadelX - 28, farBaseY - citH - 18, 56, 18, '#2c161e');
    px(ctx, citadelX - 18, farBaseY - citH - 34, 36, 16, '#301820');
    // Warm ochre rim light on eastern rampart faces
    px(ctx, citadelX - 38, farBaseY - citH, 76, 2, '#7d4133');
    px(ctx, citadelX - 28, farBaseY - citH - 18, 56, 2, '#8a4838');
    // Jagged shattered notch in rampart crown
    px(ctx, citadelX - 6, farBaseY - citH - 34, 10, 6, '#3c1e26');
    // Watchtower pagoda silhouette atop citadel
    drawGothicPagodaRoof(ctx, citadelX + 6, farBaseY - citH - 32, 34, 7, '#241219', '#7d4133', '#b86246');

    // Distant shattered Kinh Thành curtain wall & breached gatehouse
    const wallX = sx + 148;
    px(ctx, wallX, farBaseY - 56, 112, 56, '#241219');
    px(ctx, wallX, farBaseY - 56, 112, 2, '#6e382e');
    // Breached jagged gap in wall
    px(ctx, wallX + 42, farBaseY - 58, 22, 16, '#4a2427');
    for (let cx = wallX; cx < wallX + 106; cx += 12) {
      if (cx >= wallX + 38 && cx <= wallX + 64) continue;
      px(ctx, cx, farBaseY - 62, 7, 6, '#29141c');
    }
    // Faint glowing siege ember slit
    px(ctx, citadelX + 4, farBaseY - citH - 26, 3, 4, '#f59e0b');
    if (idx % 2 === 1) {
      px(ctx, wallX + 82, farBaseY - 40, 3, 5, '#ea580c');
    }
  }

  // Crimson dusk haze separating far citadel from mid-ground ruins
  drawMistLayer(
    ctx,
    cameraX * 0.25 + time * 4.2,
    viewH - 72,
    viewW,
    22,
    'rgba(128, 48, 46, 0.22)',
    time,
    125,
  );

  // --------------------------------------------------------------------------
  // LAYER 2 (Mid-Near, 0.42x parallax): Burned Siege Scaffolding, Leafless Pines & Laterite Watchtowers
  // --------------------------------------------------------------------------
  const midSpan = 210;
  const midOff = wrapMod(cameraX * 0.42, midSpan);
  const midBaseY = viewH - 12;
  for (let sx = -midOff - midSpan; sx < viewW + midSpan; sx += midSpan) {
    const idx = Math.floor((sx + midOff + cameraX * 0.42) / midSpan);

    // Ruined laterite watchtower (Tháp Canh Đá Ong Đổ Nát)
    const twX = sx + 34;
    const twH = 74 + ((idx * 13) % 22);
    px(ctx, twX - 14, midBaseY - twH, 28, twH, '#211116');
    px(ctx, twX - 14, midBaseY - twH, 3, twH, '#5e2c24');
    // Laterite masonry horizontal courses
    for (let ry = midBaseY - twH + 10; ry < midBaseY - 6; ry += 10) {
      px(ctx, twX - 12, ry, 24, 1, '#3b1b1d');
    }
    // Broken battlement top
    px(ctx, twX - 16, midBaseY - twH - 5, 10, 5, '#291419');
    px(ctx, twX + 5, midBaseY - twH - 3, 11, 3, '#291419');

    // Burned siege scaffolding (timber frame + leaning charred ladder)
    const scX = sx + 104;
    px(ctx, scX, midBaseY - 58, 3, 58, '#1b0e12');
    px(ctx, scX + 24, midBaseY - 54, 3, 54, '#1b0e12');
    px(ctx, scX - 2, midBaseY - 38, 30, 3, '#261417');
    px(ctx, scX - 2, midBaseY - 18, 30, 3, '#261417');
    // Diagonal charred brace
    for (let d = 0; d < 24; d += 3) {
      px(ctx, scX + d, midBaseY - 36 + Math.floor(d * 0.7), 3, 2, '#2e1819');
    }

    // Leafless twisted pine silhouette
    const pX = sx + 168;
    const pH = 62 + ((idx * 17) % 18);
    for (let py = 0; py < pH; py += 4) {
      const bend = Math.round(Math.sin(py * 0.1 + idx) * 3);
      px(ctx, pX + bend - 2, midBaseY - pH + py, 4, 4, '#180c10');
    }
    px(ctx, pX - 14, midBaseY - pH + 8, 16, 2, '#180c10');
    px(ctx, pX + 2, midBaseY - pH + 16, 18, 2, '#180c10');
    px(ctx, pX - 10, midBaseY - pH + 24, 12, 2, '#180c10');

    // Flickering distant battlefield fire
    const fireX = sx + 82 + (idx % 2) * 58;
    const flick = Math.floor(time * 9 + idx * 3) % 3;
    px(ctx, fireX - 5, midBaseY - 4, 10, 4, '#7c2d12');
    px(ctx, fireX - 3, midBaseY - 8 - flick, 6, 5 + flick, '#ea580c');
    px(ctx, fireX - 1, midBaseY - 7 - flick, 2, 4, '#fde047');
  }

  // --------------------------------------------------------------------------
  // LAYER 3 (Foreground, 0.68x parallax): Crimson Mist Ribbons & Glowing Ash Embers
  // --------------------------------------------------------------------------
  drawMistLayer(
    ctx,
    cameraX * 0.56 + time * 6.8,
    viewH - 46,
    viewW,
    24,
    'rgba(148, 44, 48, 0.20)',
    time,
    131,
  );
  drawMistLayer(
    ctx,
    cameraX * 0.74 + time * 9.5,
    viewH - 24,
    viewW,
    18,
    'rgba(92, 24, 30, 0.24)',
    time,
    137,
  );

  // Slow glowing ash embers & dark soot flecks (zero-GC deterministic loop)
  for (let i = 0; i < 28; i++) {
    const driftX = 18 + (i % 4) * 9;
    const riseY = 14 + (i % 5) * 6;
    const ex = wrapMod(i * 47 - time * driftX - cameraX * 0.42 + Math.sin(time * 1.1 + i) * 8, viewW + 20) - 10;
    const ey = viewH - wrapMod(time * riseY + i * 31, viewH + 16);
    const col = i % 4 === 0 ? '#fbbf24' : i % 2 === 0 ? '#f97316' : '#d6826b';
    px(ctx, ex, ey, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1, col);
  }
}

// ============================================================================
// UNIFIED ENTRY POINT
// ============================================================================
export function renderBlasphemousBackdrop(
  ctx: CanvasRenderingContext2D,
  state: RenderContextState,
  viewW: number,
  viewH: number,
) {
  switch (state.currentMap as string) {
    case 'main':
      renderAct1MainBackdrop(ctx, state, viewW, viewH);
      break;
    case 'watchtower':
      renderWatchtowerBackdrop(ctx, state, viewW, viewH);
      break;
    case 'crypt':
      renderCryptBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_tan_vien':
      renderAct2TanVienBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_tram_thuy':
      renderAct2TramThuyBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_bach_dang':
      renderAct2BachDangBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_thach_cam_dong':
      renderThachCamDongBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_rung_thieng':
      renderAct2RungThiengBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_mo_co':
      renderMoCoBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act2_dinh_tan_vien':
      renderAct2DinhTanVienBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act3_thon_nho':
      renderAct3ThonNhoBackdrop(ctx, state, viewW, viewH);
      break;
    case 'act3_ngoai_vi':
      renderAct3NgoaiViBackdrop(ctx, state, viewW, viewH);
      break;
  }
}

import React, { useEffect, useRef } from 'react';
import {
  renderArmorPreviewMannequin,
  renderRangedSprite,
  renderWeaponSprite,
} from '../game/equipmentVisuals';
import { InspectItemId } from '../game/types';

interface ItemPreviewCanvasProps {
  itemId: InspectItemId;
  size?: number;
  itemLevel?: number;
  weaponLevel?: number;
  armorLevel?: number;
  className?: string;
}

const GRID = 35;

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  t: number,
  glowRgb: string,
  accentHex: string,
  sparkCount = 5,
) {
  // Deep dark altar slate backdrop
  ctx.fillStyle = '#0d090a';
  ctx.fillRect(0, 0, GRID, GRID);

  // Subtle concentric pixel-stepped aura halo
  const pulse = 0.55 + 0.25 * Math.sin(t * 2.8);
  ctx.fillStyle = `rgba(${glowRgb}, ${(0.11 * pulse).toFixed(3)})`;
  ctx.fillRect(3, 3, 29, 29);
  ctx.fillStyle = `rgba(${glowRgb}, ${(0.16 * pulse).toFixed(3)})`;
  ctx.fillRect(7, 7, 21, 21);
  ctx.fillStyle = `rgba(${glowRgb}, ${(0.22 * pulse).toFixed(3)})`;
  ctx.fillRect(11, 11, 13, 13);

  // Corner bronze filigree ticks
  px(ctx, 1, 1, 3, 1, '#5e462d');
  px(ctx, 1, 1, 1, 3, '#5e462d');
  px(ctx, GRID - 4, 1, 3, 1, '#5e462d');
  px(ctx, GRID - 2, 1, 1, 3, '#5e462d');
  px(ctx, 1, GRID - 2, 3, 1, '#5e462d');
  px(ctx, 1, GRID - 4, 1, 3, '#5e462d');
  px(ctx, GRID - 4, GRID - 2, 3, 1, '#5e462d');
  px(ctx, GRID - 2, GRID - 4, 1, 3, '#5e462d');

  // Floating atmospheric motes
  for (let i = 0; i < sparkCount; i++) {
    const seed = i * 7.31;
    const progress = (t * (0.28 + (i % 3) * 0.08) + seed * 0.13) % 1;
    const sx = 5 + ((i * 11 + Math.floor(Math.sin(t * 1.4 + seed) * 2)) % 25);
    const sy = 30 - Math.floor(progress * 26);
    ctx.globalAlpha = Math.sin(progress * Math.PI) * 0.85;
    px(ctx, sx, sy, 1, 1, i % 2 === 0 ? accentHex : '#f5e2ba');
  }
  ctx.globalAlpha = 1;
}



function drawBinhHoLo(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '204, 138, 52', '#ffd27a', 6);
  const bob = Math.round(Math.sin(t * 2.2) * 0.7);

  // Swirling golden spirit aroma rising from spout
  const wispX = Math.round(Math.sin(t * 3.5) * 2);
  px(ctx, 17 + wispX, 2 + bob, 2, 2, '#ffe08a');
  px(ctx, 16 - wispX, 4 + bob, 2, 2, '#c9973e');

  // Stopper & neck
  px(ctx, 15, 6 + bob, 5, 4, '#17100c');
  px(ctx, 16, 7 + bob, 3, 2, '#d4a348');
  px(ctx, 16, 7 + bob, 1, 1, '#fff0ba');

  // Upper bulb
  px(ctx, 12, 9 + bob, 11, 8, '#17100c');
  px(ctx, 13, 10 + bob, 9, 6, '#8f5829');
  px(ctx, 14, 10 + bob, 5, 4, '#bd793a');
  px(ctx, 14, 11 + bob, 2, 2, '#e8ae66');

  // Crimson silk knot belt around waist
  px(ctx, 13, 16 + bob, 9, 3, '#17100c');
  px(ctx, 14, 17 + bob, 7, 1, '#c4212e');
  px(ctx, 21, 17 + bob, 3, 2, '#e63946');
  px(ctx, 23, 19 + bob, 2, 3, '#9c1622');

  // Lower fuller bulb
  px(ctx, 9, 18 + bob, 17, 12, '#17100c');
  px(ctx, 10, 19 + bob, 15, 10, '#784620');
  px(ctx, 11, 20 + bob, 11, 8, '#a6652e');
  px(ctx, 12, 20 + bob, 5, 5, '#d69249');
  px(ctx, 13, 21 + bob, 2, 2, '#f5cc87');
  // Bottom shadow base
  px(ctx, 11, 29 + bob, 13, 2, '#17100c');
}

function drawBiNgan(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '220, 38, 62', '#ff5768', 7);
  const sway = Math.round(Math.sin(t * 2.6));

  // Stem
  px(ctx, 17, 19, 2, 13, '#1a2e22');
  px(ctx, 17, 20, 1, 11, '#315941');
  px(ctx, 13, 26, 4, 2, '#244532');
  px(ctx, 19, 24, 4, 2, '#244532');

  // Sweeping crimson Spider Lily petals (radiating upward/outward)
  const petals: [number, number, number, number][] = [
    [16 + sway, 6, 3, 12],
    [11 + sway, 8, 5, 9],
    [19 + sway, 8, 5, 9],
    [7 + sway, 12, 7, 6],
    [21 + sway, 12, 7, 6],
    [10 + sway, 16, 6, 4],
    [19 + sway, 16, 6, 4],
  ];
  for (const [x, y, w, h] of petals) {
    px(ctx, x - 1, y - 1, w + 2, h + 2, '#29070b');
    px(ctx, x, y, w, h, '#bf192b');
    px(ctx, x + 1, y, Math.max(1, w - 2), Math.max(1, h - 2), '#f23d50');
  }
  // Bright glowing tips & curling golden stamens
  px(ctx, 16 + sway, 5, 2, 2, '#ff8f99');
  px(ctx, 9 + sway, 9, 2, 2, '#ff8f99');
  px(ctx, 24 + sway, 9, 2, 2, '#ff8f99');
  px(ctx, 14 + sway, 10, 1, 5, '#ffd470');
  px(ctx, 17 + sway, 8, 1, 7, '#ffd470');
  px(ctx, 20 + sway, 10, 1, 5, '#ffd470');
  px(ctx, 14 + sway, 9, 1, 1, '#fff5cc');
  px(ctx, 17 + sway, 7, 1, 1, '#fff5cc');
  px(ctx, 20 + sway, 9, 1, 1, '#fff5cc');
}

function drawBunLanh(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '72, 136, 186', '#8cd6ff', 6);
  const glint = Math.floor((t * 10) % 18);

  // Dark mud base mound
  px(ctx, 7, 23, 21, 7, '#11161f');
  px(ctx, 9, 21, 17, 7, '#222d3d');
  px(ctx, 11, 22, 13, 4, '#34475e');

  // Frosted underworld ice-mud crystal spires
  const spires: [number, number, number, number][] = [
    [14, 7, 7, 17],
    [9, 13, 6, 12],
    [20, 11, 6, 14],
  ];
  for (const [x, y, w, h] of spires) {
    px(ctx, x - 1, y - 1, w + 2, h + 2, '#0c111a');
    px(ctx, x, y, w, h, '#3d6385');
    px(ctx, x + 1, y + 1, w - 3, h - 3, '#6da1cc');
    px(ctx, x + 1, y + 1, 2, 3, '#b8e4ff');
  }
  // Sweeping cold sheen
  if (glint < 14) {
    px(ctx, 15, 8 + glint, 4, 1, '#e6f7ff');
  }
}

function drawTroTan(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '224, 162, 68', '#ffd06b', 7);

  // Bronze shallow offering tray
  px(ctx, 6, 22, 23, 6, '#1a110b');
  px(ctx, 7, 23, 21, 4, '#80572c');
  px(ctx, 8, 23, 19, 1, '#d9a452');
  px(ctx, 11, 27, 13, 3, '#5c3c1b');

  // Mound of sacred glowing incense ash
  px(ctx, 9, 17, 17, 6, '#59524c');
  px(ctx, 11, 14, 13, 7, '#827a72');
  px(ctx, 14, 12, 7, 6, '#ada49a');

  // Pulsing live embers inside the ash
  const glow = Math.sin(t * 5.2) > 0;
  px(ctx, 13, 19, 2, 2, glow ? '#ff912b' : '#c9491a');
  px(ctx, 17, 16, 2, 2, glow ? '#ffd966' : '#ff8c2e');
  px(ctx, 20, 20, 2, 1, '#ff6b26');

  // Rising incense smoke ribbon
  const s1 = Math.round(Math.sin(t * 3.1) * 1.5);
  const s2 = Math.round(Math.cos(t * 2.7) * 1.5);
  px(ctx, 17 + s1, 8, 2, 4, '#b8b0a6');
  px(ctx, 16 + s2, 4, 2, 4, '#8c857d');
}

function drawMatDang(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '42, 196, 136', '#72ffca', 7);
  const bob = Math.round(Math.sin(t * 2.5) * 0.7);

  // Stopper & neck
  px(ctx, 14, 6 + bob, 7, 4, '#121c18');
  px(ctx, 15, 7 + bob, 5, 2, '#996b38');
  px(ctx, 13, 9 + bob, 9, 4, '#121c18');
  px(ctx, 14, 10 + bob, 7, 2, '#4a6e62');

  // Emerald glass flask body
  px(ctx, 9, 13 + bob, 17, 15, '#101a16');
  px(ctx, 10, 14 + bob, 15, 13, '#1a382e');

  // Glowing bitter jade liquid inside
  const wave = Math.round(Math.sin(t * 4.5));
  px(ctx, 11, 18 + bob, 13, 8, '#1fa873');
  px(ctx, 11, 18 + bob + (wave > 0 ? 0 : 1), 13, 2, '#4ce8a9');
  // Rising bubbles
  const b1 = 24 - Math.floor((t * 6) % 6);
  const b2 = 25 - Math.floor((t * 6 + 3) % 6);
  px(ctx, 14, b1 + bob, 2, 2, '#b3ffe0');
  px(ctx, 20, b2 + bob, 1, 1, '#b3ffe0');

  // Glass highlight
  px(ctx, 11, 15 + bob, 2, 9, '#a6ebd1');
  px(ctx, 12, 15 + bob, 1, 4, '#e6fff5');
}

function drawHoaULan(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '96, 198, 255', '#a6e4ff', 8);
  const sway = Math.round(Math.sin(t * 2.5));
  const glow = Math.sin(t * 4.4) > 0;

  // Slender dark-jade orchid stem & curving leaves
  px(ctx, 17, 17, 2, 14, '#162936');
  px(ctx, 17, 18, 1, 12, '#2d5773');
  px(ctx, 10, 25, 7, 2, '#1f4259');
  px(ctx, 19, 23, 7, 2, '#1f4259');
  px(ctx, 11, 24, 5, 1, '#447ea3');
  px(ctx, 20, 22, 5, 1, '#447ea3');

  // Pale-blue glowing Ghost Orchid blossoms
  const petals: [number, number, number, number][] = [
    [15 + sway, 6, 5, 10],
    [9 + sway, 10, 7, 6],
    [19 + sway, 10, 7, 6],
    [12 + sway, 15, 5, 5],
    [18 + sway, 15, 5, 5],
  ];
  for (const [x, y, w, h] of petals) {
    px(ctx, x - 1, y - 1, w + 2, h + 2, '#0d1a26');
    px(ctx, x, y, w, h, '#4fa9de');
    px(ctx, x + 1, y + 1, Math.max(1, w - 2), Math.max(1, h - 2), '#b8ebff');
  }
  // Luminous pearl-blue core
  px(ctx, 16 + sway, 11, 3, 3, glow ? '#ffffff' : '#d6f5ff');
  px(ctx, 17 + sway, 12, 1, 1, '#72c8ff');
}

function drawTieredIron(
  ctx: CanvasRenderingContext2D,
  t: number,
  tier: 'large' | 'ancient' | 'slab',
) {
  if (tier === 'large') {
    drawBackdrop(ctx, t, '245, 132, 56', '#ffaa5c', 9);
    const pulse = Math.sin(t * 5.2) > 0;
    px(ctx, 5, 7, 25, 22, '#140c0a');
    px(ctx, 6, 9, 23, 18, '#382f33');
    px(ctx, 8, 7, 19, 21, '#4f434a');
    px(ctx, 10, 9, 15, 15, '#6b5c66');
    px(ctx, 11, 9, 6, 5, '#9e8e99');
    const vein = pulse ? '#ffbe55' : '#e85f24';
    px(ctx, 9, 14, 7, 2, vein);
    px(ctx, 15, 12, 3, 7, vein);
    px(ctx, 18, 17, 7, 2, vein);
    px(ctx, 14, 19, 3, 6, vein);
    px(ctx, 16, 15, 2, 2, '#fff2b3');
    return;
  }
  if (tier === 'ancient') {
    drawBackdrop(ctx, t, '190, 120, 255', '#e2b8ff', 9);
    const pulse = Math.sin(t * 6.0) > 0;
    // Tall crystalline ancient thunder-forged shard
    px(ctx, 9, 5, 17, 25, '#120d1a');
    px(ctx, 11, 6, 13, 22, '#3d3352');
    px(ctx, 13, 8, 9, 18, '#625282');
    px(ctx, 14, 9, 4, 12, '#9682bd');
    const arc = pulse ? '#fff5cc' : '#d699ff';
    px(ctx, 16, 7, 2, 7, arc);
    px(ctx, 14, 14, 6, 2, arc);
    px(ctx, 17, 16, 2, 9, arc);
    return;
  }
  // 'slab' — Thần Thiết Nguyên Khối (pure radiant celestial slab)
  drawBackdrop(ctx, t, '255, 218, 102', '#fff2b3', 10);
  const glintY = 6 + Math.floor((t * 15) % 22);
  px(ctx, 6, 6, 23, 23, '#1a1208');
  px(ctx, 7, 7, 21, 21, '#8c6626');
  px(ctx, 9, 9, 17, 17, '#cfa042');
  px(ctx, 11, 11, 13, 13, '#f2ca6b');
  px(ctx, 13, 13, 9, 9, '#fff2b8');
  px(ctx, 16, 14, 3, 7, '#a86f1c');
  px(ctx, 14, 16, 7, 3, '#a86f1c');
  if (glintY >= 7 && glintY <= 26) {
    ctx.globalAlpha = 0.65;
    px(ctx, 8, glintY, 19, 2, '#ffffff');
    ctx.globalAlpha = 1;
  }
}

function drawRecipeScroll(
  ctx: CanvasRenderingContext2D,
  t: number,
  glowRgb: string,
  ribbonHex: string,
  sealHex: string,
) {
  drawBackdrop(ctx, t, glowRgb, sealHex, 7);
  const bob = Math.round(Math.sin(t * 2.4) * 0.8);

  // Wooden scroll rollers top & bottom
  px(ctx, 6, 6 + bob, 23, 4, '#170f0b');
  px(ctx, 7, 7 + bob, 21, 2, '#8a5d2e');
  px(ctx, 6, 7 + bob, 2, 2, '#e6ba5c');
  px(ctx, 27, 7 + bob, 2, 2, '#e6ba5c');

  px(ctx, 6, 24 + bob, 23, 4, '#170f0b');
  px(ctx, 7, 25 + bob, 21, 2, '#8a5d2e');
  px(ctx, 6, 25 + bob, 2, 2, '#e6ba5c');
  px(ctx, 27, 25 + bob, 2, 2, '#e6ba5c');

  // Unrolled aged Vietnamese dó paper parchment
  px(ctx, 8, 9 + bob, 19, 16, '#1a120d');
  px(ctx, 9, 10 + bob, 17, 14, '#ccb389');
  px(ctx, 10, 11 + bob, 15, 12, '#e6d2ad');

  // Ink calligraphy lines
  px(ctx, 12, 13 + bob, 8, 1, '#3b2b20');
  px(ctx, 12, 16 + bob, 11, 1, '#3b2b20');
  px(ctx, 12, 19 + bob, 7, 1, '#3b2b20');

  // Color-coded silk binding ribbon & glowing alchemy seal
  px(ctx, 20, 10 + bob, 3, 14, ribbonHex);
  px(ctx, 18, 17 + bob, 5, 5, '#1a0e0e');
  px(ctx, 19, 18 + bob, 3, 3, sealHex);
  px(ctx, 20, 19 + bob, 1, 1, '#ffffff');
}

function drawConsumablePill(
  ctx: CanvasRenderingContext2D,
  t: number,
  glowRgb: string,
  outerHex: string,
  midHex: string,
  coreHex: string,
  shape: 'pill' | 'pouch' | 'ruby',
) {
  drawBackdrop(ctx, t, glowRgb, coreHex, 7);
  const bob = Math.round(Math.sin(t * 3.0) * 1.1);

  if (shape === 'pouch') {
    // Silver ash talisman pouch
    px(ctx, 10, 9 + bob, 15, 18, '#181412');
    px(ctx, 11, 12 + bob, 13, 14, outerHex);
    px(ctx, 12, 13 + bob, 11, 12, midHex);
    // Talisman gold strip in center
    px(ctx, 16, 14 + bob, 3, 9, '#d9a441');
    px(ctx, 17, 15 + bob, 1, 7, '#75151d');
    // Tie cord
    px(ctx, 12, 10 + bob, 11, 2, '#c9973e');
    px(ctx, 14, 7 + bob, 7, 3, midHex);
    return;
  }

  // Glowing alchemy orb / pill in bronze lotus saucer
  px(ctx, 9, 25, 17, 4, '#1a120d');
  px(ctx, 10, 26, 15, 2, '#9e7036');
  px(ctx, 12, 26, 11, 1, '#e6ba63');

  // Floating orb
  px(ctx, 11, 10 + bob, 13, 13, '#140e0f');
  px(ctx, 12, 11 + bob, 11, 11, outerHex);
  px(ctx, 13, 12 + bob, 9, 9, midHex);
  px(ctx, 14, 13 + bob, 4, 4, coreHex);
  px(ctx, 15, 14 + bob, 2, 2, '#ffffff');

  // Orbiting energy spark
  const ox = Math.round(17 + Math.cos(t * 3.8) * 9);
  const oy = Math.round(16 + Math.sin(t * 3.8) * 5) + bob;
  px(ctx, ox, oy, 2, 2, coreHex);
}

function drawLenhBai(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '224, 168, 62', '#ffd978', 6);
  const glintY = 6 + Math.floor((t * 14) % 24);

  // Carved wooden & gold imperial seal plaque
  px(ctx, 10, 5, 15, 23, '#170f0c');
  px(ctx, 11, 6, 13, 21, '#9e6f2b');
  px(ctx, 12, 7, 11, 19, '#3d1518');
  // Gold inner frame
  px(ctx, 13, 8, 9, 1, '#f0c259');
  px(ctx, 13, 24, 9, 1, '#f0c259');
  px(ctx, 13, 8, 1, 17, '#f0c259');
  px(ctx, 21, 8, 1, 17, '#f0c259');

  // Carved glyph strokes in center (Âm Ti seal)
  px(ctx, 15, 11, 5, 1, '#ffd978');
  px(ctx, 17, 10, 1, 11, '#ffd978');
  px(ctx, 15, 14, 5, 1, '#ffd978');
  px(ctx, 15, 18, 5, 1, '#ffd978');
  px(ctx, 15, 14, 1, 5, '#ffd978');
  px(ctx, 19, 14, 1, 5, '#ffd978');

  // Top knot & bottom crimson tassel
  px(ctx, 16, 3, 3, 2, '#e6b85c');
  const sway = Math.round(Math.sin(t * 3.8));
  px(ctx, 16, 28, 3, 2, '#c4212e');
  px(ctx, 16 + sway, 30, 3, 3, '#e63946');

  // Sweeping gold glint
  if (glintY >= 7 && glintY <= 25) {
    ctx.globalAlpha = 0.55;
    px(ctx, 12, glintY, 11, 1, '#fff5cc');
    ctx.globalAlpha = 1;
  }
}

function drawChiaKhoaCau(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '68, 214, 166', '#94ffe0', 7);
  const bob = Math.round(Math.sin(t * 2.5) * 0.8);

  // Ornate circular lotus bow (left)
  px(ctx, 5, 11 + bob, 11, 11, '#141715');
  px(ctx, 6, 12 + bob, 9, 9, '#9e7a3c');
  px(ctx, 7, 13 + bob, 7, 7, '#d4af59');
  // Glowing jade core gem inside bow
  const pulse = Math.sin(t * 4.2) > 0;
  px(ctx, 8, 14 + bob, 5, 5, '#193d32');
  px(ctx, 9, 15 + bob, 3, 3, pulse ? '#72ffd0' : '#3ac496');
  px(ctx, 10, 15 + bob, 1, 1, '#e8fff7');

  // Key shaft
  px(ctx, 15, 15 + bob, 15, 4, '#141715');
  px(ctx, 16, 16 + bob, 13, 2, '#c29a48');
  px(ctx, 16, 16 + bob, 13, 1, '#f0d27d');

  // Jagged bridge-gate teeth (right)
  px(ctx, 22, 18 + bob, 7, 6, '#141715');
  px(ctx, 23, 18 + bob, 2, 5, '#c29a48');
  px(ctx, 26, 18 + bob, 2, 4, '#d9b35b');
  px(ctx, 24, 21 + bob, 2, 2, '#9e7a3c');
}

function drawChiaKhoaNamThien(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '245, 194, 72', '#ffe88a', 8);
  const bob = Math.round(Math.sin(t * 2.6) * 0.8);
  const pulse = Math.sin(t * 4.8) > 0;
  px(ctx, 4, 10 + bob, 12, 12, '#171109');
  px(ctx, 5, 11 + bob, 10, 10, '#d4a33b');
  px(ctx, 7, 13 + bob, 6, 6, '#1c4036');
  px(ctx, 8, 14 + bob, 4, 4, pulse ? '#72ffd0' : '#ffe88a');
  px(ctx, 15, 14 + bob, 16, 4, '#171109');
  px(ctx, 16, 15 + bob, 14, 2, '#f0c960');
  px(ctx, 22, 18 + bob, 8, 6, '#171109');
  px(ctx, 23, 18 + bob, 2, 5, '#f0c960');
  px(ctx, 27, 18 + bob, 2, 5, '#ffe88a');
}

function drawAnTinNamThien(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '255, 204, 88', '#fff0a8', 9);
  const bob = Math.round(Math.sin(t * 2.4) * 0.8);
  px(ctx, 8, 7 + bob, 19, 21, '#1a1109');
  px(ctx, 9, 8 + bob, 17, 19, '#b8852c');
  px(ctx, 11, 10 + bob, 13, 15, '#6e1620');
  px(ctx, 12, 11 + bob, 11, 13, '#f0c259');
  px(ctx, 14, 13 + bob, 7, 9, '#941b28');
  px(ctx, 16, 14 + bob, 3, 7, '#fff2b3');
  px(ctx, 14, 16 + bob, 7, 2, '#fff2b3');
}

function drawThanThiet(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '224, 122, 58', '#ffb366', 8);
  const pulse = Math.sin(t * 4.8) > 0;

  // Faceted meteoric dark-iron chunk
  px(ctx, 8, 9, 19, 18, '#140f0e');
  px(ctx, 9, 11, 17, 14, '#363238');
  px(ctx, 11, 8, 13, 18, '#4a454f');
  px(ctx, 13, 10, 9, 12, '#696270');
  px(ctx, 13, 10, 4, 4, '#9a92a3');

  // Molten amber-gold divine veins running through the iron
  const veinColor = pulse ? '#ffd06b' : '#e67e30';
  px(ctx, 12, 15, 5, 1, veinColor);
  px(ctx, 16, 14, 2, 4, veinColor);
  px(ctx, 18, 17, 5, 1, veinColor);
  px(ctx, 15, 18, 2, 5, veinColor);
  px(ctx, 17, 15, 1, 1, '#fff3cc');
}

function drawLockedSeal(ctx: CanvasRenderingContext2D, t: number, kind: 'magic' | 'ranged') {
  drawBackdrop(ctx, t, '156, 46, 56', '#d97e86', 4);

  // Dim silhouette of sealed artifact behind chains
  if (kind === 'magic') {
    px(ctx, 9, 8, 17, 19, '#241b1e');
    px(ctx, 11, 10, 13, 15, '#38292e');
    // Dim talisman circle
    px(ctx, 14, 13, 7, 7, '#59232c');
  } else {
    // Bow/matchlock silhouette
    px(ctx, 9, 9, 17, 17, '#211c1e');
    px(ctx, 10, 15, 16, 4, '#383033');
    px(ctx, 15, 8, 4, 19, '#383033');
  }

  // Heavy crossed iron chains
  for (let i = 0; i < 29; i += 2) {
    px(ctx, 3 + i, 4 + i, 3, 2, i % 4 === 0 ? '#6e6873' : '#433f47');
    px(ctx, 30 - i, 4 + i, 3, 2, i % 4 === 0 ? '#6e6873' : '#433f47');
  }

  // Center antique bronze padlock
  const glow = Math.sin(t * 2.5) > 0;
  px(ctx, 12, 13, 11, 12, '#140c0d');
  px(ctx, 14, 10, 7, 5, '#c9973e');
  px(ctx, 15, 11, 5, 3, '#140c0d');
  px(ctx, 13, 14, 9, 10, '#8f6428');
  px(ctx, 14, 15, 7, 8, '#c9973e');
  px(ctx, 17, 17, 1, 4, glow ? '#ff4d5a' : '#3d1015');
}



function drawVongCuongHuyetMa(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '224, 48, 38', '#ff6e42', 8);
  const bob = Math.round(Math.sin(t * 2.8) * 0.8);
  const pulse = Math.sin(t * 5.6) > 0;

  // Heavy charred-iron circular bridle ring
  px(ctx, 8, 7 + bob, 19, 19, '#170a0a');
  px(ctx, 9, 8 + bob, 17, 17, '#4d3a3c');
  px(ctx, 10, 9 + bob, 15, 15, '#785a5c');
  px(ctx, 12, 11 + bob, 11, 11, '#0d090a');

  // Crimson molten fissures etched around iron ring
  const ember = pulse ? '#ff6a33' : '#c9242e';
  px(ctx, 10, 13 + bob, 2, 5, ember);
  px(ctx, 23, 13 + bob, 2, 5, ember);
  px(ctx, 15, 9 + bob, 5, 2, ember);
  px(ctx, 15, 22 + bob, 5, 2, ember);

  // Blood-ruby imperial buckle crest at top of ring
  px(ctx, 13, 4 + bob, 9, 7, '#1a0b0c');
  px(ctx, 14, 5 + bob, 7, 5, '#b88234');
  px(ctx, 16, 6 + bob, 3, 3, pulse ? '#ff4252' : '#bd1726');
  px(ctx, 16, 6 + bob, 1, 1, '#ffd4d8');

  // Hanging charred chain reins below
  const sway = Math.round(Math.sin(t * 3.8));
  px(ctx, 12 + sway, 26 + bob, 3, 5, '#5e5356');
  px(ctx, 13 + sway, 27 + bob, 1, 3, '#ff6e42');
  px(ctx, 20 - sway, 26 + bob, 3, 5, '#5e5356');
  px(ctx, 21 - sway, 27 + bob, 1, 3, '#ff6e42');
}

function drawBuaHoaNguc(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '245, 96, 36', '#ffaa44', 9);
  const bob = Math.round(Math.sin(t * 3.2) * 1.0);
  const flicker = Math.sin(t * 8.4) > 0;

  // Rising hellfire flames cradling the talisman slip
  px(ctx, 8, 20 + bob, 19, 10, flicker ? '#9c1c18' : '#7a1414');
  px(ctx, 6, 15 + bob, 4, 10, flicker ? '#e84a27' : '#bf2c1b');
  px(ctx, 25, 14 + bob, 4, 11, flicker ? '#ff7a2b' : '#d93d1f');
  px(ctx, 9, 24 + bob, 17, 5, '#ff882e');
  px(ctx, 13, 27 + bob, 9, 3, '#ffe07d');

  // Rectangular golden-ochre sacred paper talisman slip
  px(ctx, 10, 4 + bob, 15, 24, '#1a0c0a');
  px(ctx, 11, 5 + bob, 13, 22, '#d99e38');
  px(ctx, 12, 6 + bob, 11, 20, '#f0be59');
  px(ctx, 12, 6 + bob, 2, 18, '#ffe08a');

  // Cinnabar red arcane calligraphy strokes (Bùa Hỏa)
  const ink = flicker ? '#d91a24' : '#a8121b';
  px(ctx, 14, 8 + bob, 7, 1, ink);
  px(ctx, 17, 7 + bob, 1, 16, ink);
  px(ctx, 14, 11 + bob, 7, 2, ink);
  px(ctx, 15, 15 + bob, 5, 1, ink);
  px(ctx, 14, 18 + bob, 7, 2, ink);
  px(ctx, 15, 22 + bob, 5, 2, ink);

  // Glowing golden seal core
  px(ctx, 17, 11 + bob, 1, 2, '#fff2b3');
  px(ctx, 17, 18 + bob, 1, 2, '#fff2b3');
}

function drawBuaVongTinh(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '74, 222, 128', '#86efac', 9);
  const bob = Math.round(Math.sin(t * 2.8) * 1.0);
  const drift = Math.round(Math.sin(t * 4.5) * 1.5);

  // Swirling jade mist ribbon beneath talisman
  px(ctx, 6 + drift, 21 + bob, 23, 8, '#144a32');
  px(ctx, 9 - drift, 23 + bob, 17, 5, '#22c55e');
  px(ctx, 12 + drift, 25 + bob, 11, 3, '#bbf7d0');

  // Pale jade-parchment talisman slip
  px(ctx, 10, 4 + bob, 15, 23, '#0b1c14');
  px(ctx, 11, 5 + bob, 13, 21, '#267855');
  px(ctx, 12, 6 + bob, 11, 19, '#6ee7b7');
  px(ctx, 13, 7 + bob, 9, 17, '#a7f3d0');

  // Jade seal calligraphy strokes
  px(ctx, 14, 9 + bob, 7, 1, '#0d3b27');
  px(ctx, 17, 8 + bob, 1, 14, '#0d3b27');
  px(ctx, 14, 13 + bob, 7, 2, '#0d3b27');
  px(ctx, 15, 17 + bob, 5, 2, '#0d3b27');
  px(ctx, 16, 13 + bob, 3, 2, '#ffffff');
}

function drawHoaNgucXungKich(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '239, 68, 68', '#ff6e42', 10);
  const bob = Math.round(Math.sin(t * 3.8) * 1.0);
  const surge = Math.sin(t * 9.0) > 0;

  // Blazing crimson horse-mane fire crest sweeping forward
  px(ctx, 4, 12 + bob, 14, 14, surge ? '#991b1b' : '#7f1d1d');
  px(ctx, 7, 9 + bob, 17, 16, '#dc2626');
  px(ctx, 11, 7 + bob, 15, 16, '#f97316');
  px(ctx, 16, 10 + bob, 12, 11, '#facc15');
  px(ctx, 21, 12 + bob, 8, 6, '#fff7ed');

  // Warhorse blazing eye & bronze charge sigil
  px(ctx, 19, 13 + bob, 3, 2, '#7f1d1d');
  px(ctx, 20, 13 + bob, 2, 1, '#ffffff');
  px(ctx, 8, 24 + bob, 19, 3, '#b91c1c');
  px(ctx, 12, 25 + bob, 13, 2, '#fde047');
}

function drawThienLoiGiangThe(ctx: CanvasRenderingContext2D, t: number) {
  drawBackdrop(ctx, t, '192, 132, 252', '#fde047', 10);
  const flash = Math.sin(t * 10.5) > 0;
  const bob = Math.round(Math.sin(t * 3.0) * 0.8);

  // Dark thunder-seal halo ring
  px(ctx, 7, 6 + bob, 21, 21, '#180d24');
  px(ctx, 9, 8 + bob, 17, 17, '#3b1c5c');
  px(ctx, 11, 10 + bob, 13, 13, '#1a0c29');

  // Jagged black-gold heavenly lightning bolt piercing center
  const boltColor = flash ? '#fffbeb' : '#fde047';
  px(ctx, 17, 3 + bob, 5, 5, '#c084fc');
  px(ctx, 15, 7 + bob, 6, 5, boltColor);
  px(ctx, 12, 12 + bob, 10, 4, boltColor);
  px(ctx, 16, 15 + bob, 7, 5, boltColor);
  px(ctx, 13, 20 + bob, 6, 5, '#c084fc');
  px(ctx, 15, 25 + bob, 3, 6, boltColor);
  px(ctx, 16, 12 + bob, 3, 4, '#ffffff');
}

export const ItemPreviewCanvas: React.FC<ItemPreviewCanvasProps> = ({
  itemId,
  size = 140,
  itemLevel,
  weaponLevel = 0,
  armorLevel = 0,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const resolvedWeaponLevel = itemLevel ?? weaponLevel;
  const resolvedArmorLevel = itemLevel ?? armorLevel;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const drawBossSoulAsh = (
      c: CanvasRenderingContext2D,
      t: number,
      glowRgb: string,
      outerHex: string,
      midHex: string,
      coreHex: string,
    ) => {
      drawBackdrop(c, t, glowRgb, outerHex, 8);
      const bob = Math.round(Math.sin(t * 3.8));
      const flicker = Math.round(Math.sin(t * 9.2));

      // Dark-bronze ash mound & cracked ember base
      px(c, 8, 25, 19, 3, '#1f1918');
      px(c, 10, 23, 15, 3, '#332927');
      px(c, 12, 21, 11, 3, '#4a3d39');
      px(c, 11, 26, 13, 1, '#594b45');
      px(c, 14, 24, 2, 1, outerHex);
      px(c, 19, 25, 2, 1, outerHex);
      px(c, 16, 22, 3, 1, midHex);

      // Rising spectral Boss Soul flame silhouette
      px(c, 12, 14 + bob, 11, 8, outerHex);
      px(c, 13, 10 + bob, 9, 6, outerHex);
      px(c, 15 + flicker, 6 + bob, 5, 5, outerHex);
      px(c, 16 + flicker, 4 + bob, 3, 3, midHex);

      // Inner flame core
      px(c, 14, 14 + bob, 7, 7, midHex);
      px(c, 15, 11 + bob, 5, 5, midHex);
      px(c, 16, 15 + bob, 3, 5, coreHex);
      px(c, 16 + Math.round(flicker * 0.5), 12 + bob, 3, 3, coreHex);

      // Orbiting soul ash sparks
      const orbitX1 = 17 + Math.round(Math.cos(t * 3.1) * 9);
      const orbitY1 = 15 + Math.round(Math.sin(t * 3.1) * 6);
      const orbitX2 = 17 + Math.round(Math.cos(t * 3.1 + Math.PI) * 8);
      const orbitY2 = 16 + Math.round(Math.sin(t * 3.1 + Math.PI) * 5);
      px(c, orbitX1, orbitY1, 2, 2, coreHex);
      px(c, orbitX2, orbitY2, 1, 2, outerHex);
    };

    const renderFrame = (now: number) => {
      const t = (now - start) / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, GRID, GRID);

      switch (itemId) {
        case 'huyet_linh_dao':
        case 'muoi_dong_vong_tinh':
        case 'huyet_nha_dao':
        case 'song_phu_loi_nguc':
          renderWeaponSprite(ctx, itemId, {
            time: t,
            level: resolvedWeaponLevel,
            includeBackdrop: true,
            gridSize: GRID,
          });
          break;
        case 'chien_bao_lam_son':
          renderArmorPreviewMannequin(ctx, 'chien_bao_lam_son', t, resolvedArmorLevel, GRID);
          break;
        case 'giap_sat_tran_nam':
          renderArmorPreviewMannequin(ctx, 'giap_sat_tran_nam', t, resolvedArmorLevel, GRID);
          break;
        case 'binh_ho_lo':
          drawBinhHoLo(ctx, t);
          break;
        case 'bi_ngan':
          drawBiNgan(ctx, t);
          break;
        case 'bun_lanh':
          drawBunLanh(ctx, t);
          break;
        case 'tro_tan':
          drawTroTan(ctx, t);
          break;
        case 'mat_dang':
          drawMatDang(ctx, t);
          break;
        case 'hoa_u_lan':
          drawHoaULan(ctx, t);
          break;
        case 'dan_hoan_hoi_khi':
          drawConsumablePill(ctx, t, '96, 212, 142', '#266b43', '#49b876', '#a8ffcb', 'pill');
          break;
        case 'bot_tro_ho_than':
          drawConsumablePill(ctx, t, '132, 186, 224', '#4d5d6b', '#8ea8bd', '#d6f0ff', 'pouch');
          break;
        case 'huyet_dan_cap_toc':
          drawConsumablePill(ctx, t, '224, 52, 68', '#7a111c', '#cc2536', '#ff8f99', 'ruby');
          break;
        case 'linh_tuc_dan':
          drawConsumablePill(ctx, t, '88, 196, 255', '#1d4f78', '#449ee0', '#bdf0ff', 'pill');
          break;
        case 'lenh_bai':
          drawLenhBai(ctx, t);
          break;
        case 'chia_khoa_cau':
          drawChiaKhoaCau(ctx, t);
          break;
        case 'chia_khoa_nam_thien':
          drawChiaKhoaNamThien(ctx, t);
          break;
        case 'an_tin_nam_thien':
          drawAnTinNamThien(ctx, t);
          break;
        case 'than_thiet':
          drawThanThiet(ctx, t);
          break;
        case 'khoi_than_thiet_lon':
          drawTieredIron(ctx, t, 'large');
          break;
        case 'manh_than_thiet_co':
          drawTieredIron(ctx, t, 'ancient');
          break;
        case 'than_thiet_nguyen_khoi':
          drawTieredIron(ctx, t, 'slab');
          break;
        case 'bi_kip_ho_than':
          drawRecipeScroll(ctx, t, '224, 182, 108', '#8a6838', '#f5d27a');
          break;
        case 'bi_kip_huyet_dan':
          drawRecipeScroll(ctx, t, '224, 62, 74', '#8c1b26', '#ff6670');
          break;
        case 'bi_kip_ngam_ruou_am_ty':
          drawRecipeScroll(ctx, t, '88, 196, 245', '#23597a', '#8cd8ff');
          break;
        case 'sung_hoa_mai':
          renderRangedSprite(ctx, 'sung_hoa_mai', t, GRID);
          break;
        case 'vong_cuong_huyet_ma':
          drawVongCuongHuyetMa(ctx, t);
          break;
        case 'bua_hoa_nguc':
          drawBuaHoaNguc(ctx, t);
          break;
        case 'bua_vong_tinh':
          drawBuaVongTinh(ctx, t);
          break;
        case 'hoa_nguc_xung_kich':
          drawHoaNgucXungKich(ctx, t);
          break;
        case 'thien_loi_giang_the':
          drawThienLoiGiangThe(ctx, t);
          break;
        case 'tan_tro_manh_ba':
          drawBossSoulAsh(ctx, t, '74, 222, 128', '#22c55e', '#4ade80', '#dcfce7');
          break;
        case 'tan_tro_huyet_ma':
          drawBossSoulAsh(ctx, t, '239, 68, 68', '#dc2626', '#ef4444', '#fee2e2');
          break;
        case 'tan_tro_nguu_ma':
          drawBossSoulAsh(ctx, t, '168, 85, 247', '#9333ea', '#c084fc', '#f3e8ff');
          break;
        case 'phep_thuat_locked':
          drawLockedSeal(ctx, t, 'magic');
          break;
        case 'vien_chien_locked':
          drawLockedSeal(ctx, t, 'ranged');
          break;
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [itemId, resolvedWeaponLevel, resolvedArmorLevel]);

  return (
    <canvas
      ref={canvasRef}
      width={GRID}
      height={GRID}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        imageRendering: 'pixelated',
      }}
      className={`block shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
};

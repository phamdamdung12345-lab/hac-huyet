/**
 * Blasphemous-Style 1:1 Native-Pixel Articulated Humanoid Skeletal Engine.
 * Draws directly at 1:1 native pixel resolution (zero upscaling/blockiness) using
 * 2-bone IK limbs, draped Đại Việt cloth folds, lamellar armor, and an automatic
 * crisp 1px dark-ink silhouette outline pass.
 */

export interface Vec2 {
  x: number;
  y: number;
}

export type RigVariant = 'normal' | 'flash' | 'ghost' | 'silver';

export type DaiVietHeadgearStyle =
  | 'khan_dong'
  | 'vo_quan_cap'
  | 'non_dau'
  | 'mu_tru'
  | 'mu_sung'
  | 'long_vuong_crown'
  | 'khan_van_crone'
  | 'hood'
  | 'ox_skull'
  | 'horse_skull'
  | 'blindfold_topknot'
  | 'banyan_antlers'
  | 'spectral_crown';

export type DaiVietWeaponKind =
  | 'truong_kiem'
  | 'truong_dao'
  | 'tam_xoa_kich'
  | 'hoa_kich'
  | 'dai_phu'
  | 'chuy_sat'
  | 'truong_thuong'
  | 'muoi_dong'
  | 'cung_ten'
  | 'dui_dan_da'
  | 'mong_vuot_re'
  | 'khien_ho_phu'
  | 'none';

export interface HumanoidPalette {
  outline: string;
  skinDark: string;
  skinBase: string;
  skinHi: string;
  clothDark: string;
  clothBase: string;
  clothHi: string;
  armorDark: string;
  armorBase: string;
  armorHi: string;
  armorSpec: string;
  trimDark: string;
  trimBase: string;
  trimHi: string;
  sashBase: string;
  sashHi: string;
  steelDark: string;
  steelBase: string;
  steelHi: string;
  eyeColor: string;
  eyeGlow: string;
}

export function hexToAbgr(hex: string): number {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean.slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16) || 0;
  const g = parseInt(full.slice(2, 4), 16) || 0;
  const b = parseInt(full.slice(4, 6), 16) || 0;
  return (0xff << 24) | (b << 16) | (g << 8) | r;
}

export function darkenHex(hex: string, factor: number = 0.72): string {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean.slice(0, 6);
  const r = Math.max(0, Math.min(255, Math.round((parseInt(full.slice(0, 2), 16) || 0) * factor)));
  const g = Math.max(0, Math.min(255, Math.round((parseInt(full.slice(2, 4), 16) || 0) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((parseInt(full.slice(4, 6), 16) || 0) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

/**
 * Analytic 2-bone Inverse Kinematics solver in character-local space (+X right, +Y down).
 * `bendSign`: +1 bends knee/elbow forward (+X/-Y), -1 bends backward.
 */
export function solve2BoneIK(
  root: Vec2,
  target: Vec2,
  len1: number,
  len2: number,
  bendDir: 1 | -1 = 1,
): { mid: Vec2; end: Vec2 } {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const rawDist = Math.hypot(dx, dy);
  const minD = Math.abs(len1 - len2) + 0.1;
  const maxD = len1 + len2 - 0.05;
  const dist = Math.max(minD, Math.min(maxD, rawDist));

  const baseAngle = Math.atan2(dy, dx);
  const cosA = (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist);
  const clampedCos = Math.max(-1, Math.min(1, cosA));
  const bendAngle = Math.acos(clampedCos) * bendDir;
  const jointAngle = baseAngle + bendAngle;

  const mid: Vec2 = {
    x: root.x + Math.cos(jointAngle) * len1,
    y: root.y + Math.sin(jointAngle) * len1,
  };
  const end: Vec2 =
    rawDist > maxD && rawDist > 0.001
      ? { x: root.x + (dx / rawDist) * maxD, y: root.y + (dy / rawDist) * maxD }
      : { x: target.x, y: target.y };

  return { mid, end };
}

/**
 * 1:1 Native-Pixel Offscreen Buffer with automatic dark-ink outline pass.
 * Local origin: `(originX, originY)` = bottom-center ground contact `(0, 0)`.
 * X+ points right (facing direction), Y- points UP toward head!
 */
export class HumanoidPixelBuffer {
  public readonly w: number;
  public readonly h: number;
  public readonly originX: number;
  public readonly originY: number;
  private buf: Uint32Array;
  private depth: Uint8Array;
  private canvas: HTMLCanvasElement;
  private octx: CanvasRenderingContext2D;
  private imgData: ImageData;

  constructor(w: number = 144, h: number = 128, originX: number = 72, originY: number = 114) {
    this.w = w;
    this.h = h;
    this.originX = originX;
    this.originY = originY;
    this.buf = new Uint32Array(w * h);
    this.depth = new Uint8Array(w * h);
    this.canvas = document.createElement('canvas');
    this.canvas.width = w;
    this.canvas.height = h;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to init HumanoidPixelBuffer 2D context');
    this.octx = ctx;
    this.imgData = ctx.createImageData(w, h);
  }

  public clear(): void {
    this.buf.fill(0);
    this.depth.fill(0);
  }

  public px(x: number, y: number, colorHex: string, z: number = 10): void {
    const ix = Math.round(this.originX + x);
    const iy = Math.round(this.originY + y);
    if (ix < 1 || ix >= this.w - 1 || iy < 1 || iy >= this.h - 1) return;
    const idx = iy * this.w + ix;
    if (z >= this.depth[idx]) {
      this.depth[idx] = z;
      this.buf[idx] = hexToAbgr(colorHex);
    }
  }

  public rect(x: number, y: number, w: number, h: number, colorHex: string, z: number = 10): void {
    const x0 = Math.round(x);
    const y0 = Math.round(y);
    const rw = Math.max(1, Math.round(w));
    const rh = Math.max(1, Math.round(h));
    for (let dy = 0; dy < rh; dy++) {
      for (let dx = 0; dx < rw; dx++) {
        this.px(x0 + dx, y0 + dy, colorHex, z);
      }
    }
  }

  public disc(
    cx: number,
    cy: number,
    radius: number,
    baseHex: string,
    hiHex?: string,
    darkHex?: string,
    z: number = 10,
  ): void {
    const r = Math.max(0.6, radius);
    const ir = Math.ceil(r);
    for (let dy = -ir; dy <= ir; dy++) {
      for (let dx = -ir; dx <= ir; dx++) {
        const d = Math.hypot(dx, dy);
        if (d <= r) {
          let col = baseHex;
          if (hiHex && dx + dy < -r * 0.25) col = hiHex;
          else if (darkHex && dx + dy > r * 0.4) col = darkHex;
          this.px(cx + dx, cy + dy, col, z);
        }
      }
    }
  }

  /** Slender tapered anatomical limb segment (upper thigh->knee or knee->ankle, etc.) */
  public drawTaperedLimb(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    r0: number,
    r1: number,
    baseHex: string,
    hiHex: string,
    darkHex: string,
    z: number = 10,
  ): void {
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(2, Math.ceil(dist * 2));
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = x0 + (x1 - x0) * u;
      const y = y0 + (y1 - y0) * u;
      const r = r0 + (r1 - r0) * u;
      this.disc(x, y, r, baseHex, hiHex, darkHex, z);
    }
  }

  /** Multi-fold tapered cloth robe / skirt / tattered cloak with hem trim */
  public drawDrapedRobe(
    topX: number,
    topY: number,
    topHalfW: number,
    botX: number,
    botY: number,
    botHalfW: number,
    baseHex: string,
    hiHex: string,
    darkHex: string,
    trimHex?: string,
    tattered: boolean = true,
    z: number = 9,
  ): void {
    const rows = Math.max(2, Math.round(botY - topY));
    for (let r = 0; r <= rows; r++) {
      const u = r / rows;
      const cy = topY + r;
      const cx = topX + (botX - topX) * u;
      const hw = topHalfW + (botHalfW - topHalfW) * u;
      const xStart = Math.round(cx - hw);
      const xEnd = Math.round(cx + hw);
      for (let x = xStart; x <= xEnd; x++) {
        // Optional tattered vertical hem slits at very bottom
        if (tattered && u > 0.84 && ((x * 7 + r) & 3) === 0) continue;
        const nx = (x - cx) / Math.max(1, hw);
        const fold = Math.sin(nx * 5.2 + u * 1.4);
        let col = baseHex;
        if (trimHex && u > 0.85 && u < 0.94) col = trimHex;
        else if (fold > 0.35 || nx > 0.42) col = hiHex;
        else if (fold < -0.35 || nx < -0.42) col = darkHex;
        this.px(x, cy, col, z);
      }
    }
  }

  /** Tapered Blasphemous chest/torso with Đại Việt crossed giao-lĩnh collar or lamellar scale ridges */
  public drawLamellarTorso(
    hip: Vec2,
    chest: Vec2,
    hipHalfW: number,
    chestHalfW: number,
    pal: HumanoidPalette,
    armored: boolean = true,
    z: number = 12,
  ): void {
    const topY = Math.round(chest.y - 2);
    const botY = Math.round(hip.y + 1);
    const rows = Math.max(3, botY - topY);
    for (let r = 0; r <= rows; r++) {
      const u = r / rows;
      const cy = topY + r;
      const cx = chest.x + (hip.x - chest.x) * u;
      // Athletic waist taper at u ~ 0.65
      const waistPinch = Math.sin(u * Math.PI) * 0.14;
      const hw = (chestHalfW + (hipHalfW - chestHalfW) * u) * (1 - waistPinch);
      const xStart = Math.round(cx - hw);
      const xEnd = Math.round(cx + hw);
      for (let x = xStart; x <= xEnd; x++) {
        const nx = (x - cx) / Math.max(1, hw);
        let col = armored ? pal.armorBase : pal.clothBase;
        if (u > 0.72 && u < 0.88) {
          // Vermilion-gold waist sash + central jade/brass clasp
          col = Math.abs(nx) < 0.28 ? pal.trimHi : nx > 0.1 ? pal.sashHi : pal.sashBase;
        } else if (armored && r % 3 === 0) {
          col = nx > 0 ? pal.armorHi : pal.armorDark;
        } else if (!armored && Math.abs(nx - (0.3 - u * 0.5)) < 0.22) {
          // Crossed Đại Việt áo giao lĩnh lapel piping
          col = pal.trimBase;
        } else if (nx > 0.35) {
          col = armored ? pal.armorHi : pal.clothHi;
        } else if (nx < -0.35) {
          col = armored ? pal.armorDark : pal.clothDark;
        }
        this.px(x, cy, col, z);
      }
    }
    // Shoulder trim crest
    if (armored) {
      this.disc(chest.x + 1, chest.y + 1, 1.5, pal.trimBase, pal.trimHi, pal.trimDark, z + 1);
    }
  }

  /** Sculpted 1:1 Ancient Đại Việt & Underworld Headgear facing +X */
  public drawDaiVietHead(
    headCenter: Vec2,
    style: DaiVietHeadgearStyle,
    pal: HumanoidPalette,
    time: number = 0,
    z: number = 16,
  ): void {
    const hx = headCenter.x;
    const hy = headCenter.y;

    // Neck overlap down to collar (eliminates neck gaps permanently!)
    this.drawTaperedLimb(hx - 1, hy + 2, hx, hy + 5, 1.6, 1.8, pal.skinDark, pal.skinBase, pal.skinDark, z - 2);

    if (style === 'banyan_antlers') {
      // Hunched gnarled bark skull & hollowed eye + antler branches facing +X
      this.disc(hx, hy, 4.0, pal.armorBase, pal.armorHi, pal.armorDark, z);
      this.rect(hx + 1, hy - 1, 4, 4, pal.armorDark, z); // jutting bark brow/jaw +X
      this.px(hx + 3, hy, pal.eyeGlow, z + 2);
      this.px(hx + 2, hy, pal.eyeColor, z + 2);
      // Sweeping gnarled branch antlers
      this.drawTaperedLimb(hx - 1, hy - 3, hx - 5, hy - 12, 1.6, 0.7, pal.armorBase, pal.armorHi, pal.armorDark, z - 1);
      this.drawTaperedLimb(hx - 3, hy - 7, hx + 1, hy - 13, 1.0, 0.6, pal.armorHi, pal.trimHi, pal.armorDark, z - 1);
      this.drawTaperedLimb(hx + 1, hy - 3, hx + 5, hy - 11, 1.3, 0.6, pal.armorBase, pal.armorHi, pal.armorDark, z + 1);
      return;
    }

    if (style === 'ox_skull') {
      // Fierce profile ox head + brass nose ring + curved ivory horns facing +X
      this.disc(hx, hy, 4.0, pal.armorBase, pal.armorHi, pal.armorDark, z);
      this.drawTaperedLimb(hx + 1, hy + 1, hx + 5, hy + 2, 2.2, 1.4, pal.armorBase, pal.armorHi, pal.armorDark, z);
      this.px(hx + 5, hy + 3, pal.trimHi, z + 1); // nose ring
      this.px(hx + 3, hy - 1, pal.eyeGlow, z + 2);
      this.drawTaperedLimb(hx - 1, hy - 3, hx - 5, hy - 9, 1.6, 0.6, pal.trimHi, '#ffffff', pal.trimDark, z - 1);
      this.drawTaperedLimb(hx + 2, hy - 3, hx + 7, hy - 9, 1.6, 0.6, pal.trimHi, '#ffffff', pal.trimDark, z + 1);
      return;
    }

    if (style === 'horse_skull') {
      // Elongated demonic horse skull profile facing +X + dark mane
      const wave = Math.sin(time * 5) * 0.8;
      this.drawTaperedLimb(hx - 3, hy - 2, hx - 6, hy + 4 + wave, 1.8, 0.8, pal.sashBase, pal.sashHi, pal.clothDark, z - 1);
      this.disc(hx, hy - 1, 3.2, '#cfc6b8', '#f2ece0', '#7a7268', z);
      this.drawTaperedLimb(hx + 1, hy, hx + 6, hy + 2, 2.0, 1.1, '#cfc6b8', '#ffffff', '#7a7268', z);
      this.px(hx + 3, hy - 1, pal.eyeGlow, z + 2);
      this.px(hx - 1, hy - 4, pal.trimHi, z + 1);
      return;
    }

    // Humanoid head facing +X (distinct side-profile brow/jaw)
    this.disc(hx, hy, 2.9, pal.skinBase, pal.skinHi, pal.skinDark, z);
    this.rect(hx + 1, hy, 2, 2, pal.skinBase, z); // nose/chin profile facing +X
    this.px(hx + 2, hy - 1, pal.eyeGlow, z + 2);

    switch (style) {
      case 'khan_dong': {
        this.drawTaperedLimb(hx - 3, hy - 2, hx + 3, hy - 2, 1.5, 1.3, pal.clothBase, pal.clothHi, pal.clothDark, z + 1);
        this.drawTaperedLimb(hx - 2, hy - 3, hx + 2, hy - 3, 1.1, 1.0, pal.clothHi, pal.sashHi, pal.clothDark, z + 1);
        const w = Math.sin(time * 4) * 0.8;
        this.drawTaperedLimb(hx - 3, hy - 1, hx - 6, hy + 3 + w, 0.9, 0.5, pal.sashBase, pal.sashHi, pal.clothDark, z);
        break;
      }
      case 'vo_quan_cap': {
        // Mũ võ quan Đại Việt (noble Hậu Lê martial cap with brass top peak & rear ribbons)
        this.drawDrapedRobe(hx, hy - 6, 2.2, hx, hy - 2, 3.5, pal.armorDark, pal.armorHi, pal.armorDark, pal.trimHi, false, z + 1);
        this.px(hx, hy - 7, pal.trimHi, z + 2);
        this.rect(hx - 3, hy - 2, 7, 1, pal.trimBase, z + 2);
        const w = Math.sin(time * 3.5) * 0.8;
        this.drawTaperedLimb(hx - 3, hy - 1, hx - 6, hy + 4 + w, 0.8, 0.5, pal.armorDark, pal.armorBase, pal.outline, z);
        break;
      }
      case 'non_dau': {
        // Broad conical iron-bamboo Đại Việt Nón Dấu / Nón Lính
        for (let r = 0; r <= 5; r++) {
          const hw = 1 + r * 1.25;
          for (let x = -Math.round(hw); x <= Math.round(hw); x++) {
            const col = r === 5 ? pal.trimBase : x > 0 ? pal.armorHi : pal.armorDark;
            this.px(hx + x, hy - 6 + r, col, z + 2);
          }
        }
        this.px(hx, hy - 7, pal.trimHi, z + 3);
        break;
      }
      case 'mu_tru': {
        // Domed Ancient Đại Việt Mũ Trụ with brow crest, crimson tuft & lamellar hộ hạng neck-guard
        this.disc(hx, hy - 2, 3.4, pal.armorBase, pal.armorSpec, pal.armorDark, z + 1);
        this.rect(hx - 3, hy - 2, 7, 1, pal.trimBase, z + 2);
        this.px(hx + 3, hy - 2, pal.trimHi, z + 2);
        // Crest finial & red horsehair tuft trailing -X
        this.px(hx, hy - 6, pal.trimHi, z + 2);
        this.drawTaperedLimb(hx, hy - 6, hx - 4, hy - 4, 1.3, 0.7, pal.sashBase, pal.sashHi, pal.clothDark, z + 1);
        // Lamellar hộ hạng neck-guard draping back/shoulders (eliminates European bucket helm look!)
        this.drawDrapedRobe(hx - 2, hy, 1.8, hx - 2, hy + 4, 2.8, pal.armorDark, pal.armorBase, pal.armorDark, pal.trimBase, false, z + 1);
        break;
      }
      case 'mu_sung': {
        // Fierce Đại Việt Officer Helm with swept side-crests / horns & hộ hạng
        this.disc(hx, hy - 2, 3.3, pal.armorBase, pal.armorSpec, pal.armorDark, z + 1);
        this.drawTaperedLimb(hx - 1, hy - 4, hx - 4, hy - 9, 1.2, 0.5, pal.trimBase, pal.trimHi, pal.trimDark, z + 2);
        this.drawTaperedLimb(hx + 2, hy - 4, hx + 5, hy - 9, 1.2, 0.5, pal.trimBase, pal.trimHi, pal.trimDark, z + 2);
        this.drawDrapedRobe(hx - 2, hy, 1.8, hx - 2, hy + 4, 2.6, pal.armorDark, pal.armorBase, pal.armorDark, pal.trimBase, false, z + 1);
        break;
      }
      case 'long_vuong_crown': {
        // Corrupted Dragon-King Mão Miện + sweeping dragon horns & fins
        this.drawDrapedRobe(hx, hy - 6, 3.0, hx, hy - 2, 3.8, pal.trimDark, pal.trimHi, pal.trimDark, pal.eyeGlow, false, z + 1);
        this.drawTaperedLimb(hx - 1, hy - 5, hx - 5, hy - 12, 1.4, 0.6, pal.trimBase, pal.eyeGlow, pal.trimDark, z + 2);
        this.drawTaperedLimb(hx + 2, hy - 5, hx + 5, hy - 11, 1.2, 0.6, pal.trimBase, pal.eyeGlow, pal.trimDark, z + 2);
        break;
      }
      case 'khan_van_crone': {
        // Stacked traditional Vietnamese khăn vấn + bone hairpin
        this.drawDrapedRobe(hx - 1, hy - 5, 3.4, hx - 1, hy - 1, 3.8, pal.clothDark, pal.clothHi, pal.clothDark, undefined, false, z + 1);
        this.drawTaperedLimb(hx - 5, hy - 3, hx + 2, hy - 5, 0.6, 0.6, '#e5dec9', '#ffffff', '#8c8370', z + 2);
        break;
      }
      case 'blindfold_topknot': {
        // Silk blindfold + scholar topknot & jade hairpin
        this.rect(hx - 3, hy - 2, 6, 2, '#d8e6e0', z + 1);
        this.disc(hx - 1, hy - 4, 1.7, '#1b1a22', '#343240', '#0b070a', z + 1);
        this.px(hx - 1, hy - 6, pal.eyeGlow, z + 2);
        const w = Math.sin(time * 4.5) * 0.9;
        this.drawTaperedLimb(hx - 3, hy - 1, hx - 7, hy + 2 + w, 0.8, 0.5, '#d8e6e0', '#ffffff', '#7a948c', z);
        break;
      }
      case 'spectral_crown': {
        this.drawDrapedRobe(hx, hy - 6, 2.8, hx, hy - 2, 3.4, pal.armorDark, pal.eyeColor, pal.armorDark, pal.eyeGlow, false, z + 1);
        this.px(hx, hy - 7, pal.eyeGlow, z + 2);
        break;
      }
      case 'hood':
      default: {
        this.drawDrapedRobe(hx - 1, hy - 5, 3.0, hx - 1, hy + 1, 3.8, pal.clothDark, pal.clothHi, pal.clothDark, undefined, false, z + 1);
        this.rect(hx - 1, hy - 2, 4, 3, '#0b070a', z + 1);
        this.px(hx + 2, hy - 1, pal.eyeGlow, z + 2);
        break;
      }
    }
  }

  /** Crisp 1:1 articulated weapon extending from hand at `angle` (0 = +X, PI/2 = down, -PI/2 = up) */
  public drawArticulatedWeapon(
    hand: Vec2,
    angle: number,
    kind: DaiVietWeaponKind,
    pal: HumanoidPalette,
    lengthScale: number = 1.0,
    z: number = 18,
  ): Vec2 {
    if (kind === 'none') return hand;
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    const nx = -uy;
    const ny = ux;
    const len = (l: number) => l * lengthScale;

    if (kind === 'khien_ho_phu') {
      // Heavy bronze Hổ Phù round/hex shield held forward
      this.disc(hand.x + ux * 2, hand.y + uy * 2, 7.2 * lengthScale, pal.armorDark, pal.armorHi, pal.outline, z);
      this.disc(hand.x + ux * 2.5, hand.y + uy * 2.5, 4.5 * lengthScale, pal.trimBase, pal.trimHi, pal.trimDark, z + 1);
      this.px(hand.x + ux * 3, hand.y + uy * 3, pal.eyeGlow, z + 2);
      return hand;
    }

    if (kind === 'cung_ten') {
      // Curved warbow
      const bowX = hand.x + ux * 4;
      const bowY = hand.y + uy * 4;
      const tipTop = { x: bowX - ux * 2 + nx * -8 * lengthScale, y: bowY - uy * 2 + ny * -8 * lengthScale };
      const tipBot = { x: bowX - ux * 2 + nx * 8 * lengthScale, y: bowY - uy * 2 + ny * 8 * lengthScale };
      this.drawTaperedLimb(bowX, bowY, tipTop.x, tipTop.y, 1.1, 0.7, pal.trimBase, pal.trimHi, pal.trimDark, z);
      this.drawTaperedLimb(bowX, bowY, tipBot.x, tipBot.y, 1.1, 0.7, pal.trimBase, pal.trimHi, pal.trimDark, z);
      // String
      this.drawTaperedLimb(tipTop.x, tipTop.y, tipBot.x, tipBot.y, 0.4, 0.4, '#e5dcc5', '#ffffff', '#9e9580', z - 1);
      return { x: bowX, y: bowY };
    }

    if (kind === 'mong_vuot_re') {
      // Elongated gnarled claw fingers
      for (let c = -1; c <= 1; c++) {
        const tx = hand.x + ux * len(9) + nx * c * 2.5;
        const ty = hand.y + uy * len(9) + ny * c * 2.5;
        this.drawTaperedLimb(hand.x, hand.y, tx, ty, 1.0, 0.5, pal.steelDark, pal.steelHi, pal.outline, z);
      }
      return { x: hand.x + ux * len(9), y: hand.y + uy * len(9) };
    }

    // Shaft / hilt
    const isPolearm =
      kind === 'tam_xoa_kich' ||
      kind === 'hoa_kich' ||
      kind === 'dai_phu' ||
      kind === 'truong_thuong' ||
      kind === 'muoi_dong';
    const shaftBack = isPolearm ? len(12) : len(4);
    const shaftFwd = isPolearm ? len(20) : len(3);
    const bx = hand.x - ux * shaftBack;
    const by = hand.y - uy * shaftBack;
    const fx = hand.x + ux * shaftFwd;
    const fy = hand.y + uy * shaftFwd;
    this.drawTaperedLimb(bx, by, fx, fy, 0.9, 0.9, '#3d281e', '#6e4c38', '#1c120d', z);

    if (kind === 'truong_kiem' || kind === 'truong_dao') {
      // Crossguard + blade
      this.drawTaperedLimb(
        fx - nx * 2.4,
        fy - ny * 2.4,
        fx + nx * 2.4,
        fy + ny * 2.4,
        0.9,
        0.9,
        pal.trimBase,
        pal.trimHi,
        pal.trimDark,
        z + 1,
      );
      const bladeLen = len(16);
      const curve = kind === 'truong_dao' ? -2.2 : 0;
      const tipX = fx + ux * bladeLen + nx * curve;
      const tipY = fy + uy * bladeLen + ny * curve;
      this.drawTaperedLimb(fx, fy, tipX, tipY, 1.3, 0.55, pal.steelBase, pal.steelHi, pal.steelDark, z);
      return { x: tipX, y: tipY };
    }

    if (kind === 'tam_xoa_kich') {
      const tipX = fx + ux * len(12);
      const tipY = fy + uy * len(12);
      this.drawTaperedLimb(fx, fy, tipX, tipY, 1.3, 0.55, pal.steelHi, '#ffffff', pal.steelDark, z);
      for (const side of [-1, 1]) {
        const px1 = fx + nx * side * 3.5;
        const py1 = fy + ny * side * 3.5;
        const px2 = px1 + ux * len(8) + nx * side * 1.2;
        const py2 = py1 + uy * len(8) + ny * side * 1.2;
        this.drawTaperedLimb(fx, fy, px1, py1, 0.9, 0.9, pal.trimBase, pal.trimHi, pal.trimDark, z);
        this.drawTaperedLimb(px1, py1, px2, py2, 1.0, 0.5, pal.steelBase, pal.steelHi, pal.steelDark, z);
      }
      return { x: tipX, y: tipY };
    }

    if (kind === 'hoa_kich') {
      const tipX = fx + ux * len(12);
      const tipY = fy + uy * len(12);
      this.drawTaperedLimb(fx, fy, tipX, tipY, 1.3, 0.5, pal.steelHi, '#ffffff', pal.steelDark, z);
      // Crescent side blade
      this.drawTaperedLimb(
        fx + ux * 2,
        fy + uy * 2,
        fx + ux * 7 + nx * -5.5 * lengthScale,
        fy + uy * 7 + ny * -5.5 * lengthScale,
        2.0,
        0.7,
        pal.steelBase,
        pal.steelHi,
        pal.steelDark,
        z + 1,
      );
      return { x: tipX, y: tipY };
    }

    if (kind === 'dai_phu') {
      const tipX = fx + ux * len(8);
      const tipY = fy + uy * len(8);
      this.drawTaperedLimb(fx, fy, tipX, tipY, 2.2, 1.0, pal.steelDark, pal.steelBase, pal.outline, z);
      this.drawTaperedLimb(
        fx + nx * -3,
        fy + ny * -3,
        fx + ux * 6 + nx * -7.5 * lengthScale,
        fy + uy * 6 + ny * -7.5 * lengthScale,
        2.6,
        1.4,
        pal.steelBase,
        pal.steelHi,
        pal.steelDark,
        z + 1,
      );
      return { x: tipX, y: tipY };
    }

    if (kind === 'chuy_sat') {
      const headX = fx + ux * len(4);
      const headY = fy + uy * len(4);
      this.disc(headX, headY, 4.2 * lengthScale, pal.steelDark, pal.steelHi, pal.outline, z + 1);
      this.px(headX + ux * 4.5, headY + uy * 4.5, pal.steelHi, z + 2);
      return { x: headX, y: headY };
    }

    if (kind === 'muoi_dong') {
      const bowlX = fx + ux * 4;
      const bowlY = fy + uy * 4;
      this.disc(bowlX, bowlY, 3.2 * lengthScale, pal.trimDark, pal.trimHi, pal.outline, z + 1);
      this.px(bowlX, bowlY - 2, pal.eyeGlow, z + 2);
      return { x: bowlX, y: bowlY };
    }

    if (kind === 'dui_dan_da') {
      const orbX = fx + ux * 4;
      const orbY = fy + uy * 4;
      this.disc(orbX, orbY, 2.4 * lengthScale, pal.trimBase, pal.eyeGlow, pal.trimDark, z + 1);
      return { x: orbX, y: orbY };
    }

    // Default: truong_thuong (spear tip + crimson tassel)
    const tipX = fx + ux * len(11);
    const tipY = fy + uy * len(11);
    this.drawTaperedLimb(fx - ux * 2, fy - uy * 2, fx + nx * 2.5, fy + ny * 2.5, 1.0, 0.6, pal.sashBase, pal.sashHi, pal.clothDark, z);
    this.drawTaperedLimb(fx, fy, tipX, tipY, 1.3, 0.5, pal.steelBase, '#ffffff', pal.steelDark, z + 1);
    return { x: tipX, y: tipY };
  }

  /** Applies 1px dark-ink outline (#0b070a) around every opaque pixel & blits cleanly at `facing` */
  public finalizeAndBlit(
    ctx: CanvasRenderingContext2D,
    cx: number,
    bottomY: number,
    facing: 1 | -1,
    variant: RigVariant = 'normal',
    scaleX: number = 1,
    scaleY: number = 1,
  ): void {
    const w = this.w;
    const h = this.h;
    const src = this.buf;
    const out = new Uint32Array(this.imgData.data.buffer);
    out.fill(0);

    const outlineAbgr = hexToAbgr('#0b070a');
    const flashAbgr = 0xffffffff;

    for (let y = 1; y < h - 1; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const idx = row + x;
        const c = src[idx];
        if (c !== 0) {
          out[idx] = variant === 'flash' ? flashAbgr : c;
          continue;
        }
        if (
          src[idx - 1] !== 0 ||
          src[idx + 1] !== 0 ||
          src[idx - w] !== 0 ||
          src[idx + w] !== 0
        ) {
          out[idx] = variant === 'flash' ? 0xffd0d0ff : outlineAbgr;
        }
      }
    }

    this.octx.putImageData(this.imgData, 0, 0);

    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(bottomY));
    ctx.scale(facing * scaleX, scaleY);
    if (variant === 'ghost') ctx.globalAlpha *= 0.55;
    else if (variant === 'silver') ctx.globalAlpha *= 0.68;
    ctx.drawImage(this.canvas, -this.originX, -this.originY);
    ctx.restore();
    ctx.imageSmoothingEnabled = prevSmooth;
  }
}

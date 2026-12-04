import {
  makeRng,
  type VfxDefinition,
  type VfxInstance,
  type VfxLight,
  type VfxSpawnOpts,
} from './pixelVfxCore';
import { PLAYER_VFX_DEFS, type PlayerVfxKey } from './playerVfx';
import { BOSS_ACT1_VFX_DEFS, type BossAct1VfxKey } from './bossVfxAct1';
import { BOSS_ACT2_VFX_DEFS, type BossAct2VfxKey } from './bossVfxAct2';
import { BOSS_ACT3_VFX_DEFS, type BossAct3VfxKey } from './bossVfxAct3';
import {
  WEAPON_MOVE_VFX_DEFS,
  getWeaponVfxPalette,
  resolveWeaponMoveVfxKey,
  type WeaponMoveVfxKey,
} from './weaponMovesetVfx';

export type VfxKey =
  | PlayerVfxKey
  | BossAct1VfxKey
  | BossAct2VfxKey
  | BossAct3VfxKey
  | WeaponMoveVfxKey;
export type { VfxLight, VfxSpawnOpts };
export { getWeaponVfxPalette, resolveWeaponMoveVfxKey };

const VFX_REGISTRY: Record<VfxKey, VfxDefinition> = {
  ...PLAYER_VFX_DEFS,
  ...BOSS_ACT1_VFX_DEFS,
  ...BOSS_ACT2_VFX_DEFS,
  ...BOSS_ACT3_VFX_DEFS,
  ...WEAPON_MOVE_VFX_DEFS,
};

const MAX_CONCURRENT_VFX = 14;

class CustomPixelVfxManager {
  private active: VfxInstance[] = [];
  private seedCounter = 1;

  public spawn(key: VfxKey, worldX: number, worldY: number, opts?: VfxSpawnOpts): void {
    const def = VFX_REGISTRY[key];
    if (!def) return;

    if (this.active.length >= MAX_CONCURRENT_VFX) {
      this.active.shift();
    }

    const seed = ((this.seedCounter++ * 2654435761) >>> 0) || 1;
    const scale = opts?.scale ?? def.defaultScale;
    const palette =
      opts?.palette && opts.palette.length > 0 ? opts.palette : def.defaultPalette;

    const inst: VfxInstance = {
      key,
      x: worldX,
      y: worldY,
      flip: Boolean(opts?.flip),
      scale,
      angle: opts?.angle ?? 0,
      layer: opts?.layer ?? 'both',
      t: 0,
      duration: def.duration,
      seed,
      palette,
      particles: [],
      data: {},
      lightColor: palette[Math.min(palette.length - 1, Math.floor(palette.length * 0.65))] ?? def.lightColor,
      lightRadius: def.lightRadius * Math.max(0.7, scale),
      lightIntensity: def.lightIntensity,
    };

    if (def.init) {
      def.init(inst, makeRng(seed));
    }

    this.active.push(inst);
  }

  public update(dt: number): void {
    if (this.active.length === 0) return;
    const clampedDt = Math.min(0.05, Math.max(0, dt));
    for (let i = this.active.length - 1; i >= 0; i--) {
      const inst = this.active[i];
      inst.t += clampedDt;
      const def = VFX_REGISTRY[inst.key as VfxKey];
      if (def?.update) {
        def.update(inst, clampedDt, makeRng(inst.seed + Math.floor(inst.t * 1000)));
      }
      if (inst.t >= inst.duration) {
        this.active.splice(i, 1);
      }
    }
  }

  public render(
    ctx: CanvasRenderingContext2D,
    cameraX: number,
    cameraY: number,
    viewW: number,
    viewH: number,
    layer: 'back' | 'front',
  ): void {
    if (this.active.length === 0) return;
    const prevSmoothing = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;

    const cullMargin = 160;
    const left = cameraX - cullMargin;
    const right = cameraX + viewW + cullMargin;
    const top = cameraY - cullMargin;
    const bottom = cameraY + viewH + cullMargin;

    for (let i = 0; i < this.active.length; i++) {
      const inst = this.active[i];
      if (inst.layer !== 'both' && inst.layer !== layer) continue;
      if (inst.x < left || inst.x > right || inst.y < top || inst.y > bottom) continue;

      const def = VFX_REGISTRY[inst.key as VfxKey];
      if (!def) continue;

      ctx.save();
      ctx.translate(Math.floor(inst.x), Math.floor(inst.y));
      ctx.scale(inst.flip ? -inst.scale : inst.scale, inst.scale);
      if (inst.angle !== 0) {
        ctx.rotate(inst.angle);
      }

      if (inst.layer === 'both') {
        if (layer === 'back') {
          def.drawBack?.(ctx, inst);
        } else {
          def.drawFront(ctx, inst);
        }
      } else {
        def.drawBack?.(ctx, inst);
        def.drawFront(ctx, inst);
      }

      ctx.restore();
    }

    ctx.imageSmoothingEnabled = prevSmoothing;
  }

  public clear(): void {
    this.active.length = 0;
  }

  public getActiveLights(): VfxLight[] {
    if (this.active.length === 0) return [];
    const lights: VfxLight[] = [];
    for (let i = 0; i < this.active.length; i++) {
      const inst = this.active[i];
      const progress = Math.min(1, inst.t / Math.max(0.05, inst.duration));
      const envelope =
        progress < 0.14 ? progress / 0.14 : Math.max(0, 1 - (progress - 0.14) / 0.86);
      const intensity = inst.lightIntensity * envelope;
      if (intensity <= 0.04) continue;
      lights.push({
        x: inst.x,
        y: inst.y - 16 * inst.scale,
        radius: inst.lightRadius * (0.85 + 0.25 * envelope),
        color: inst.lightColor,
        intensity,
      });
    }
    return lights;
  }
}

export const vfxManager = new CustomPixelVfxManager();

// Battle Cut-in wind-up & dimming module (Canvas 2D)
import type { BattleEventLite, UnitPos, VfxState } from './battleVfx';

export type BattleSpeed = 1 | 2 | 4;
export const scaleMs = (ms: number, speed: BattleSpeed) => ms / speed;

export interface CutinState {
  active: boolean;
  t: number;
  duration: number;
  actorX: number;
  actorY: number;
  actorW: number;
  actorH: number;
  accent: string;
  shakePeak: number;
  hasCrit: boolean;
}

export const CUTIN_DIM_MS = 450;
export const CUTIN_LEAD_MS = 380;
export const CUTIN_MAX_DIM_ALPHA = 0.5;

export const createCutinState = (): CutinState => ({
  active: false,
  t: 0,
  duration: CUTIN_DIM_MS / 1000,
  actorX: 0,
  actorY: 0,
  actorW: 0,
  actorH: 0,
  accent: '#ffd24a',
  shakePeak: 0,
  hasCrit: false,
});

export const sideGlow = (side: 'player' | 'enemy') =>
  side === 'player' ? '#ffd24a' : '#ff4d3d';

export function spawnCutin(
  cutin: CutinState,
  vfx: VfxState,
  ev: BattleEventLite,
  getPos: (uid: string) => UnitPos | null,
  speed: BattleSpeed,
  accent: string
) {
  const actor = getPos(ev.actorUid);
  if (!actor || !ev.isSkill) return;
  const hasCrit = ev.effects.some((e) => e.isCrit);
  const totalDmg = ev.effects.reduce((s, e) => s + (e.damage ?? 0), 0);
  const shakePeak = Math.min(14, 7 + (hasCrit ? 4 : 0) + Math.min(3, totalDmg / 4000));
  Object.assign(cutin, {
    active: true,
    t: 0,
    duration: CUTIN_DIM_MS / 1000 / speed,
    actorX: actor.x,
    actorY: actor.y,
    actorW: actor.w,
    actorH: actor.h,
    accent,
    shakePeak,
    hasCrit,
  });
  vfx.shake = Math.max(vfx.shake, shakePeak * 0.6);
}

export function renderCutin(
  ctx: CanvasRenderingContext2D,
  cutin: CutinState,
  dt: number,
  view: { w: number; h: number }
): number {
  if (!cutin.active) return 0;
  cutin.t += dt / cutin.duration;
  if (cutin.t >= 1) {
    cutin.active = false;
    return 0;
  }

  const t = cutin.t;
  const dimIn = Math.min(1, t / 0.3);
  const dimOut = Math.min(1, (1 - t) / 0.25);
  const alpha = CUTIN_MAX_DIM_ALPHA * Math.min(dimIn, dimOut);
  ctx.save();
  ctx.fillStyle = `rgba(8, 6, 18, ${alpha.toFixed(3)})`;
  ctx.fillRect(0, 0, view.w, view.h);
  ctx.restore();

  const footX = cutin.actorX;
  const footY = cutin.actorY + cutin.actorH * 0.42;
  const baseR = Math.max(cutin.actorW, cutin.actorH) * 0.62;
  const pulse = 1 + 0.22 * Math.sin(t * Math.PI);
  const glow = 0.35 + 0.65 * Math.min(1, t / 0.55);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const k = 1 - i * 0.22;
    const r = baseR * pulse * k;
    ctx.beginPath();
    ctx.ellipse(footX, footY, r, r * 0.3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = cutin.accent;
    ctx.globalAlpha = glow * (0.85 - i * 0.25);
    ctx.lineWidth = i === 0 ? 3.5 : 2;
    ctx.stroke();
  }
  const grad = ctx.createRadialGradient(footX, footY, 0, footX, footY, baseR * pulse);
  grad.addColorStop(0, cutin.accent);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.5 * glow;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(footX, footY, baseR * pulse, baseR * pulse * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (t > 0.55) {
    const k = (t - 0.55) / 0.45;
    return cutin.shakePeak * (cutin.hasCrit ? 1.4 : 1) * Math.sin(k * Math.PI);
  }
  return 0;
}

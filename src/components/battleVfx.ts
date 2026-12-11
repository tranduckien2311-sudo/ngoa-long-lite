// Battle Skill VFX module (Canvas 2D additive blending, inspired by Ngoa Long)
export type VfxDamageType = 'physical' | 'tactics' | 'strategy' | 'heal' | 'support';
export type VfxSide = 'player' | 'enemy';

export interface BattleEffectLite {
  targetUid: string;
  damage?: number;
  heal?: number;
  isCrit?: boolean;
  statusApplied?: string;
}

export interface BattleEventLite {
  actorUid: string;
  actorSide: VfxSide;
  isSkill: boolean;
  damageType: VfxDamageType;
  actionName: string;
  effects: BattleEffectLite[];
}

export interface UnitPos {
  x: number;
  y: number;
  w: number;
  h: number;
  side: VfxSide;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  shape: 'dot' | 'spark' | 'cross' | 'flake';
}

interface Slash {
  x: number;
  y: number;
  angle: number;
  radius: number;
  life: number;
  maxLife: number;
  color: string;
  core: string;
  flip: 1 | -1;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  len: number;
  width: number;
}

interface Beam {
  kind: 'lightning' | 'firePillar' | 'snowVortex' | 'healPillar' | 'lance';
  x: number;
  y: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  width: number;
  seed: number;
}

interface Ring {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  color: string;
  squash: number;
}

export interface VfxState {
  particles: Particle[];
  slashes: Slash[];
  projectiles: Projectile[];
  beams: Beam[];
  rings: Ring[];
  shake: number;
}

export const createVfxState = (): VfxState => ({
  particles: [],
  slashes: [],
  projectiles: [],
  beams: [],
  rings: [],
  shake: 0,
});

const MAX_PARTICLES = 420;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const seeded = (seed: number) => {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
};
const easeOut = (t: number) => 1 - (1 - t) * (1 - t);

export function spawnSkillVfx(
  vfx: VfxState,
  ev: BattleEventLite,
  getPos: (uid: string) => UnitPos | null,
  view: { w: number; h: number }
) {
  const actor = getPos(ev.actorUid);
  const targets = ev.effects
    .map((e) => ({ e, p: getPos(e.targetUid) }))
    .filter((t): t is { e: BattleEffectLite; p: UnitPos } => Boolean(t.p));
  if (!targets.length && !actor) return;

  const big = ev.isSkill ? 1 : 0.55;
  const name = ev.actionName.toLowerCase();

  const burst = (
    x: number,
    y: number,
    n: number,
    color: string,
    speed: number,
    shape: Particle['shape'] = 'dot',
    gravity = 0
  ) => {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2);
      const s = rand(speed * 0.25, speed);
      vfx.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - speed * 0.25,
        life: 0,
        maxLife: rand(0.35, 0.8),
        size: rand(1.5, 3.5) * big,
        color,
        gravity,
        drag: 2.2,
        shape,
      });
    }
    if (vfx.particles.length > MAX_PARTICLES) {
      vfx.particles.splice(0, vfx.particles.length - MAX_PARTICLES);
    }
  };

  switch (ev.damageType) {
    case 'physical': {
      for (const { e, p } of targets) {
        const flip: 1 | -1 = ev.actorSide === 'player' ? 1 : -1;
        vfx.slashes.push({
          x: p.x,
          y: p.y - p.h * 0.1,
          angle: flip * rand(-0.65, -0.35),
          radius: Math.max(p.w, p.h) * (e.isCrit ? 1.15 : 0.9) * big + 26,
          life: 0,
          maxLife: 0.34,
          color: e.isCrit ? '#ffd24a' : '#bfe9ff',
          core: '#ffffff',
          flip,
        });
        burst(p.x, p.y, e.isCrit ? 34 : 20, '#ffb347', 260 * big, 'spark', 520);
        burst(p.x, p.y, 10, '#e8f7ff', 150 * big, 'dot');
        vfx.rings.push({
          x: p.x,
          y: p.y + p.h * 0.42,
          r: 6,
          maxR: p.w * 1.5 * big + 30,
          life: 0,
          maxLife: 0.45,
          color: 'rgba(255,214,140,',
          squash: 0.3,
        });
      }
      vfx.shake = Math.max(vfx.shake, ev.isSkill ? 7 : 3);
      break;
    }

    case 'tactics': {
      const isArcher = /cung|tiễn|tien|arrow|bắn|ban/.test(name);
      if (isArcher && actor) {
        for (const { p } of targets) {
          for (let i = 0; i < 9; i++) {
            const tx = p.x + rand(-p.w * 0.6, p.w * 0.6);
            const ty = p.y + rand(-p.h * 0.3, p.h * 0.35);
            const flight = rand(0.38, 0.55);
            vfx.projectiles.push({
              x: actor.x,
              y: actor.y - actor.h * 0.35,
              vx: (tx - actor.x) / flight,
              vy: (ty - (actor.y - actor.h * 0.35)) / flight - 320,
              life: 0,
              maxLife: flight,
              color: '#ffe9a8',
              len: 26,
              width: 2.5,
            });
          }
        }
      } else if (actor && targets.length) {
        const xs = targets.map((t) => t.p.x);
        const ys = targets.map((t) => t.p.y);
        const vertical = Math.max(...ys) - Math.min(...ys) > Math.max(...xs) - Math.min(...xs);
        const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
        const cy = ys.reduce((a, b) => a + b, 0) / ys.length;
        const ext = 90 * big + 40;
        vfx.beams.push({
          kind: 'lance',
          x: vertical ? cx : Math.min(...xs) - ext,
          y: vertical ? Math.min(...ys) - ext : cy,
          x2: vertical ? cx : Math.max(...xs) + ext,
          y2: vertical ? Math.max(...ys) + ext : cy,
          life: 0,
          maxLife: 0.42,
          width: 15 * big,
          seed: (Math.random() * 1e9) | 0,
        });
        for (const { p } of targets) {
          burst(p.x, p.y, 22, '#ff7a2f', 240 * big, 'spark', 300);
          vfx.rings.push({
            x: p.x,
            y: p.y + p.h * 0.42,
            r: 6,
            maxR: p.w * 1.3 * big + 24,
            life: 0,
            maxLife: 0.4,
            color: 'rgba(255,122,47,',
            squash: 0.3,
          });
        }
      }
      vfx.shake = Math.max(vfx.shake, ev.isSkill ? 6 : 2.5);
      break;
    }

    case 'strategy': {
      const fire = /lửa|lua|hỏa|hoa|viêm|viem|fire/.test(name);
      const snow = /băng|bang|tuyết|tuyet|snow|ice|hàn|han/.test(name);
      for (const { p } of targets) {
        if (fire || snow) {
          vfx.beams.push({
            kind: fire ? 'firePillar' : 'snowVortex',
            x: p.x,
            y: p.y + p.h * 0.45,
            x2: p.x,
            y2: p.y - p.h * 1.5,
            life: 0,
            maxLife: 0.85,
            width: p.w * 0.95 * big + 18,
            seed: (Math.random() * 1e9) | 0,
          });
          burst(
            p.x,
            p.y,
            30,
            fire ? '#ff8a3d' : '#cfeeff',
            190 * big,
            fire ? 'dot' : 'flake',
            fire ? -260 : 120
          );
        } else {
          vfx.beams.push({
            kind: 'lightning',
            x: p.x,
            y: p.y,
            x2: p.x + rand(-24, 24),
            y2: -10,
            life: 0,
            maxLife: 0.5,
            width: 5 * big + 2,
            seed: (Math.random() * 1e9) | 0,
          });
          burst(p.x, p.y, 26, '#aee6ff', 300 * big, 'spark', 420);
          vfx.rings.push({
            x: p.x,
            y: p.y + p.h * 0.42,
            r: 6,
            maxR: p.w * 1.6 * big + 34,
            life: 0,
            maxLife: 0.5,
            color: 'rgba(140,210,255,',
            squash: 0.3,
          });
        }
      }
      vfx.shake = Math.max(vfx.shake, ev.isSkill ? 9 : 4);
      break;
    }

    case 'heal':
    case 'support': {
      if (actor) {
        for (let i = 0; i < 3; i++) {
          vfx.rings.push({
            x: actor.x,
            y: actor.y,
            r: 8 + i * 4,
            maxR: (120 + i * 46) * big + 40,
            life: -i * 0.13,
            maxLife: 0.85,
            color: 'rgba(255,205,64,',
            squash: 0.55,
          });
        }
      }
      for (const { p } of targets) {
        vfx.beams.push({
          kind: 'healPillar',
          x: p.x,
          y: p.y + p.h * 0.45,
          x2: p.x,
          y2: p.y - p.h * 1.35,
          life: 0,
          maxLife: 0.95,
          width: p.w * 0.8 * big + 14,
          seed: (Math.random() * 1e9) | 0,
        });
        for (let i = 0; i < 14; i++) {
          vfx.particles.push({
            x: p.x + rand(-p.w * 0.45, p.w * 0.45),
            y: p.y + rand(0, p.h * 0.4),
            vx: rand(-14, 14),
            vy: rand(-95, -55),
            life: 0,
            maxLife: rand(0.7, 1.15),
            size: rand(2.5, 4.5),
            color: '#5ff2b0',
            gravity: -30,
            drag: 0.4,
            shape: 'cross',
          });
        }
      }
      break;
    }
  }
  void view;
}

export function renderSkillVfx(ctx: CanvasRenderingContext2D, vfx: VfxState, dt: number) {
  dt = Math.min(dt, 1 / 30);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';

  vfx.rings = vfx.rings.filter((r) => (r.life += dt) < r.maxLife);
  for (const r of vfx.rings) {
    if (r.life < 0) continue;
    const t = easeOut(r.life / r.maxLife);
    ctx.beginPath();
    ctx.ellipse(r.x, r.y, 6 + (r.maxR - 6) * t, (6 + (r.maxR - 6) * t) * r.squash, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `${r.color}${(0.75 * (1 - t)).toFixed(3)})`;
    ctx.lineWidth = 3.5 * (1 - t) + 0.6;
    ctx.stroke();
  }

  vfx.beams = vfx.beams.filter((b) => (b.life += dt) < b.maxLife);
  for (const b of vfx.beams) {
    const t = b.life / b.maxLife;
    const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
    if (b.kind === 'lightning') {
      const rng = seeded(b.seed + ((b.life * 24) | 0));
      const drawBolt = (x1: number, y1: number, x2: number, y2: number, w: number, depth: number) => {
        const segs = 9;
        let px = x1;
        let py = y1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        for (let i = 1; i <= segs; i++) {
          const k = i / segs;
          const nx = x1 + (x2 - x1) * k + (i === segs ? 0 : (rng() - 0.5) * 46 * (1 - k * 0.5));
          const ny = y1 + (y2 - y1) * k;
          ctx.lineTo(nx, ny);
          if (depth === 0 && i > 2 && i < segs - 1 && rng() < 0.4) {
            drawBolt(nx, ny, nx + (rng() - 0.5) * 130, ny + rand(50, 110), w * 0.45, 1);
          }
          px = nx;
          py = ny;
        }
        ctx.strokeStyle = `rgba(120,200,255,${0.5 * fade})`;
        ctx.lineWidth = w * 3.2;
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,255,255,${0.95 * fade})`;
        ctx.lineWidth = w;
        ctx.stroke();
      };
      drawBolt(b.x2, b.y2, b.x, b.y, b.width, 0);
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 70);
      g.addColorStop(0, `rgba(190,235,255,${0.8 * fade})`);
      g.addColorStop(1, 'rgba(120,200,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 70, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === 'lance') {
      const grad = ctx.createLinearGradient(b.x, b.y, b.x2, b.y2);
      grad.addColorStop(0, 'rgba(255,60,20,0)');
      grad.addColorStop(0.25, `rgba(255,110,30,${0.85 * fade})`);
      grad.addColorStop(0.5, `rgba(255,220,150,${fade})`);
      grad.addColorStop(0.75, `rgba(255,110,30,${0.85 * fade})`);
      grad.addColorStop(1, 'rgba(255,60,20,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = b.width * (1 - t * 0.55);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255,255,255,${0.9 * fade})`;
      ctx.lineWidth = Math.max(1.5, b.width * 0.22);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
    } else {
      const palette =
        b.kind === 'firePillar'
          ? ['255,90,20', '255,190,80']
          : b.kind === 'snowVortex'
          ? ['120,200,255', '235,250,255']
          : ['30,220,150', '190,255,225'];
      const wNow = b.width * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5) * (1 - t * 0.35);
      const sway =
        b.kind === 'snowVortex'
          ? Math.sin(b.life * 14 + b.seed) * 7
          : Math.sin(b.life * 9 + b.seed) * 3;
      const grad = ctx.createLinearGradient(b.x - wNow / 2, 0, b.x + wNow / 2, 0);
      grad.addColorStop(0, `rgba(${palette[0]},0)`);
      grad.addColorStop(0.5, `rgba(${palette[1]},${0.75 * fade})`);
      grad.addColorStop(1, `rgba(${palette[0]},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(b.x - wNow / 2, b.y);
      ctx.quadraticCurveTo(b.x - wNow * 0.32 + sway, (b.y + b.y2) / 2, b.x + sway, b.y2);
      ctx.quadraticCurveTo(b.x + wNow * 0.32 + sway, (b.y + b.y2) / 2, b.x + wNow / 2, b.y);
      ctx.closePath();
      ctx.fill();
      if (b.kind === 'snowVortex') {
        ctx.strokeStyle = `rgba(220,245,255,${0.7 * fade})`;
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          const yy = b.y - ((b.life * 150 + i * 42) % Math.max(30, b.y - b.y2));
          ctx.beginPath();
          ctx.ellipse(b.x + sway, yy, wNow * 0.55, wNow * 0.16, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
  }

  vfx.slashes = vfx.slashes.filter((s) => (s.life += dt) < s.maxLife);
  for (const s of vfx.slashes) {
    const t = s.life / s.maxLife;
    const sweep = easeOut(t);
    const a0 = s.angle - s.flip * 1.15 + s.flip * sweep * 1.5;
    const drawCrescent = (rScale: number, style: string) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius * rScale, a0, a0 + s.flip * 1.5, s.flip < 0);
      ctx.arc(
        s.x + Math.cos(a0 + s.flip * 0.75) * s.radius * 0.34,
        s.y + Math.sin(a0 + s.flip * 0.75) * s.radius * 0.34,
        s.radius * rScale * 0.82,
        a0 + s.flip * 1.5,
        a0,
        s.flip > 0
      );
      ctx.closePath();
      ctx.fillStyle = style;
      ctx.fill();
    };
    drawCrescent(1, s.color + Math.round(150 * (1 - t)).toString(16).padStart(2, '0'));
    drawCrescent(0.78, `rgba(255,255,255,${0.9 * (1 - t)})`);
  }

  vfx.projectiles = vfx.projectiles.filter((p) => (p.life += dt) < p.maxLife);
  for (const p of vfx.projectiles) {
    p.vy += 640 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const ang = Math.atan2(p.vy, p.vx);
    ctx.strokeStyle = 'rgba(255,190,80,0.55)';
    ctx.lineWidth = p.width * 2.6;
    ctx.beginPath();
    ctx.moveTo(p.x - Math.cos(ang) * p.len, p.y - Math.sin(ang) * p.len);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.width;
    ctx.beginPath();
    ctx.moveTo(p.x - Math.cos(ang) * p.len * 0.7, p.y - Math.sin(ang) * p.len * 0.7);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  vfx.particles = vfx.particles.filter((p) => (p.life += dt) < p.maxLife);
  for (const p of vfx.particles) {
    const damp = Math.max(0, 1 - p.drag * dt);
    p.vx *= damp;
    p.vy = p.vy * damp + p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const a = 1 - p.life / p.maxLife;
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.strokeStyle = p.color;
    if (p.shape === 'spark') {
      ctx.lineWidth = Math.max(1, p.size * 0.55);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035);
      ctx.stroke();
    } else if (p.shape === 'cross') {
      const s = p.size * 1.7;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x - s, p.y);
      ctx.lineTo(p.x + s, p.y);
      ctx.moveTo(p.x, p.y - s);
      ctx.lineTo(p.x, p.y + s);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (p.shape === 'flake' ? 1 : a), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

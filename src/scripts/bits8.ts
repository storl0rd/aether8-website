// Particle engine for the hero mark: scattered 0/1 bits gather into an infinity symbol,
// spin a quarter turn into the 8, then keep flowing along it as a dithered dot tube.

type Particle = {
  u: number;
  v: number;
  r: number;
  th: number;
  glyph: string;
  loose: boolean;
  sx: number;
  sy: number;
  sz: number;
  delay: number;
  ox: number;
  oy: number;
};

export type Bits8Options = {
  reduce: boolean;
  count: number;
  onHalf?: (upper: boolean) => void;
  // Loop centres in canvas pixels, plus the current scale S (canvas pixels per curve unit).
  onLabels?: (top: { x: number; y: number }, bottom: { x: number; y: number }, scale: number) => void;
  // Comet position along the curve (radians, 0 to 2 pi), every live frame.
  onComet?: (u: number) => void;
};

const IVORY = '244, 238, 226';
const SIGNAL = '255, 122, 69';
const TUBE = 0.12;
const LIFT = 0.16;
const GAP = 0.24;
const CROSS_UNDER = (3 * Math.PI) / 2;
const LIGHT = (() => {
  const l = [-0.45, -0.55, 0.7];
  const m = Math.hypot(l[0], l[1], l[2]);
  return l.map((x) => x / m);
})();

const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));
const easeInOut = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// A soft round cloud that thins towards its edge.
function scatterPoint() {
  const r = 1.45 * Math.pow(Math.random(), 0.7);
  const a = Math.random() * Math.PI * 2;
  return { sx: Math.cos(a) * r * 0.58, sy: Math.sin(a) * r * 1.05, sz: rand(-0.7, 0.7) };
}

// The logo's 8 (lemniscate of Gerono, width 0.6 of height) laid on its side as an infinity sign.
// A quarter turn about Z stands it up as the mark: x = 0.6 sin 2t, y = -cos t.
function curve(t: number): [number, number] {
  return [-Math.cos(t), -0.6 * Math.sin(2 * t)];
}

export function createBits8(canvas: HTMLCanvasElement, opts: Bits8Options) {
  const ctx = canvas.getContext('2d')!;
  let W = 0;
  let H = 0;
  let dpr = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    // Full device resolution (3x on iPhones); the phone canvas is small enough that this costs little.
    dpr = Math.min(3, window.devicePixelRatio || 1);
    W = r.width;
    H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!running) draw(0);
  };

  const particles: Particle[] = Array.from({ length: opts.count }, () => {
    const loose = Math.random() < 0.14;
    return {
      u: Math.random() * Math.PI * 2,
      v: Math.random() * Math.PI * 2,
      r: loose ? TUBE * rand(2.2, 5.5) : TUBE * rand(0.85, 1.05),
      th: Math.random(),
      glyph: Math.random() < 0.5 ? '0' : '1',
      loose,
      ...scatterPoint(),
      delay: Math.random() * 0.7,
      ox: 0,
      oy: 0,
    };
  });

  let start = performance.now();
  let flow = 0;
  let comet = 0;
  let pulse = 0;
  let running = false;
  let raf = 0;
  let prev = 0;
  let lastHalf: boolean | null = null;
  const mouse = { x: -9999, y: -9999 };

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener('pointerleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  let S = 1;
  let CY = 0;
  const project = (x: number, y: number, z: number, rz: number, ry: number) => {
    // Spin about Z (infinity to 8), then a gentle turn about Y and a fixed tilt about X.
    let cx = Math.cos(rz), sx = Math.sin(rz);
    let X = x * cx - y * sx;
    let Y = x * sx + y * cx;
    let Z = z;
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const X2 = X * cy + Z * sy;
    Z = -X * sy + Z * cy;
    X = X2;
    const tilt = 0.22;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const Y2 = Y * ct - Z * st;
    Z = Y * st + Z * ct;
    Y = Y2;
    const persp = 3.4 / (3.4 - Z);
    return { x: W / 2 + X * S * persp, y: H / 2 - CY + Y * S * persp, z: Z, p: persp };
  };

  const rotateNormal = (nx: number, ny: number, nz: number, rz: number, ry: number) => {
    const cz = Math.cos(rz), sz = Math.sin(rz);
    let X = nx * cz - ny * sz;
    const Y = nx * sz + ny * cz;
    let Z = nz;
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const X2 = X * cy + Z * sy;
    Z = -X * sy + Z * cy;
    X = X2;
    return X * LIGHT[0] + Y * LIGHT[1] + Z * LIGHT[2];
  };

  function draw(dt: number) {
    const t = opts.reduce ? 99 : (performance.now() - start) / 1000;
    const spin = easeInOut((t - 2.3) / 1.2);
    const rz = spin * (Math.PI / 2);
    // The sideways infinity is twice as wide as the upright 8, so it forms at a size that fits the frame's width
    // and grows into the 8 as it spins. Curve plus tube spans 2.24 units sideways and 1.44 upright; the divisors
    // leave room for the 3D turn, perspective and loose dots so neither shape touches the edge.
    // Upright, the tilt and perspective make the lower loop draw larger (measured: 1.05 S above centre, 1.19 S below),
    // so the 8 is lifted by half the difference and sized to keep about 3% clearance at both ends.
    const fitInfinity = Math.min(H * 0.45, W / 2.7);
    const fitEight = Math.min(H * 0.42, W / 1.85);
    S = fitInfinity + (fitEight - fitInfinity) * spin;
    CY = 0.073 * S * spin;
    // Dots are sized for the desktop 8; scale them with the mark so a small 8 keeps the same fine grain.
    const unit = Math.min(1, Math.max(0.62, S / 300));
    const snap = (v: number) => Math.round(v * dpr) / dpr;
    const live = t > 3.5;
    const ry = live ? Math.sin((t - 3.5) * 0.35) * 0.3 * Math.min(1, (t - 3.5) / 2) : 0;
    if (live && !opts.reduce) {
      flow += dt * 0.16;
      comet += dt * 1.15;
    }
    pulse *= Math.pow(0.04, dt);

    ctx.clearRect(0, 0, W, H);
    ctx.font = `600 ${Math.round(10 * Math.max(0.7, unit))}px "Archivo Variable", ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const cometU = comet % (Math.PI * 2);
    const mouseOn = mouse.x > -999;

    for (const p of particles) {
      const u = p.u + flow;
      const [cxp, cyp] = curve(u);
      const [ax, ay] = curve(u + 0.001);
      let tx = ax - cxp, ty = ay - cyp;
      const tm = Math.hypot(tx, ty) || 1;
      tx /= tm; ty /= tm;
      const nx = -ty, ny = tx;
      const cv = Math.cos(p.v), sv = Math.sin(p.v);
      const gx = cxp + p.r * cv * nx;
      const gy = cyp + p.r * cv * ny;
      const gz = p.r * sv + LIFT * Math.sin(u);
      const wrapped = ((u % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const underGap = !p.loose && Math.abs(wrapped - CROSS_UNDER) < GAP;

      const k = opts.reduce ? 1 : ease((t - 0.9 - p.delay) / 0.9);
      const drift = opts.reduce ? 0 : Math.sin(t * 0.6 + p.delay * 9) * 0.04 * (1 - k);
      const x = p.sx + (gx - p.sx) * k + drift;
      const y = p.sy + (gy - p.sy) * k;
      const z = p.sz + (gz - p.sz) * k;

      const s = project(x, y, z, rz, ry);

      if (mouseOn) {
        const dx = s.x + p.ox - mouse.x, dy = s.y + p.oy - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 80 && d > 0.1) {
          const f = ((80 - d) / 80) * 3.2;
          p.ox += (dx / d) * f;
          p.oy += (dy / d) * f;
        }
      }
      p.ox *= 0.9;
      p.oy *= 0.9;

      const px = snap(s.x + p.ox);
      const py = snap(s.y + p.oy);
      const depth = Math.min(1, Math.max(0.35, 0.65 + s.z * 0.5));

      if (underGap && k >= 0.85) continue;
      if (k < 0.85) {
        ctx.fillStyle = `rgba(${IVORY}, ${0.4 + 0.45 * depth})`;
        ctx.fillText(p.glyph, px, py);
        continue;
      }

      let gap = 9;
      if (live && !p.loose) {
        gap = (cometU - (((u % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      }
      const size = snap(Math.max(1.6, 2.6 * s.p) * unit);
      if (gap < 0.55) {
        const heat = 1 - gap / 0.55;
        ctx.fillStyle = `rgba(${SIGNAL}, ${0.35 + 0.65 * heat})`;
        const hs = size + snap(heat * unit);
        ctx.fillRect(px - size / 2, py - size / 2, hs, hs);
        continue;
      }

      if (p.loose) {
        ctx.fillStyle = `rgba(${IVORY}, ${0.35 * depth + pulse * 0.3})`;
        const ls = snap(1.6 * unit);
        ctx.fillRect(px, py, ls, ls);
        continue;
      }
      const lit = 0.18 + 0.82 * Math.max(0, rotateNormal(cv * nx, cv * ny, sv, rz, ry)) + pulse * 0.35;
      if (lit < p.th * 0.95) continue;
      ctx.fillStyle = `rgba(${IVORY}, ${0.55 + 0.45 * depth})`;
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
    }

    if (live) {
      opts.onComet?.(cometU);
      const upper = Math.cos(cometU) > 0;
      if (upper !== lastHalf) {
        lastHalf = upper;
        opts.onHalf?.(upper);
      }
    }
    if (opts.onLabels) {
      const a = project(-0.6, 0, 0, rz, ry);
      const b = project(0.62, 0, 0, rz, ry);
      opts.onLabels(a.y < b.y ? a : b, a.y < b.y ? b : a, S);
    }
  }

  const frame = (now: number) => {
    const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0;
    prev = now;
    draw(dt);
    if (running) raf = requestAnimationFrame(frame);
  };

  const play = () => {
    if (opts.reduce || running) return;
    running = true;
    prev = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  new ResizeObserver(resize).observe(canvas);
  resize();

  return {
    play,
    stop,
    replay() {
      particles.forEach((p) => Object.assign(p, scatterPoint()));
      start = performance.now();
      flow = 0;
      comet = 0;
      lastHalf = null;
      if (!running) play();
    },
    pulse() {
      pulse = 1;
    },
  };
}

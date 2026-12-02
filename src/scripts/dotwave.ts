// Interactive dot-grid wave for the hero: a 3D field of blue dots that ripples on its own
// and lifts under the pointer. Plain canvas 2D, no dependencies.
const canvas = document.getElementById('dot-wave') as HTMLCanvasElement | null;

if (canvas) {
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COLS = 72;
  const ROWS = 36;
  const TILT = 0.95; // camera angle looking down onto the field
  const DIST = 3.2; // camera distance
  const SPREAD = 2.1; // half-width of the field in world units

  let w = 0;
  let h = 0;
  let dpr = 1;
  let t = 0;
  let pointer = { x: -9999, y: -9999 };
  let running = false;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  // Height of the wave at a grid point, in world units.
  const waveAt = (x: number, z: number, time: number) =>
    Math.sin(x * 2.3 + time) * 0.22 +
    Math.cos(z * 2.8 - time * 0.8) * 0.16 +
    Math.sin((x + z) * 3.1 + time * 0.6) * 0.08;

  const draw = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const f = w * 0.78; // focal length in px
    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);
    const px = pointer.x;
    const py = pointer.y;
    const influence = Math.min(w, h) * 0.22;

    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        const x = (i / (COLS - 1) - 0.5) * SPREAD * 2;
        const z = (j / (ROWS - 1) - 0.5) * 2;
        const y = waveAt(x, z, t);

        // Tilt the field toward the viewer, then perspective-project.
        const y2 = y * cosT - z * sinT;
        const z2 = y * sinT + z * cosT;
        const depth = DIST + z2;
        const s = f / depth;
        const sx = w / 2 + x * s;
        let sy = h * 0.62 - y2 * s;

        // Pointer lifts nearby dots.
        const dx = sx - px;
        const dy = sy - py;
        const d2 = dx * dx + dy * dy;
        const lift = Math.exp(-d2 / (2 * influence * influence)) * influence * 0.35;
        sy -= lift;

        const size = Math.max(0.6, 2.4 * (s / f) * 3.2);
        const strength = Math.min(1, Math.max(0, (y + 0.4) / 0.8));
        const alpha = 0.25 + strength * 0.75;
        ctx.fillStyle = `rgba(37, 79, 200, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const frame = () => {
    t += 0.012;
    draw();
    if (running) requestAnimationFrame(frame);
  };

  const start = () => {
    if (reduceMotion) {
      draw();
      return;
    }
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  };

  const section = canvas.closest('section') ?? canvas;
  section.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer = { x: (e as PointerEvent).clientX - r.left, y: (e as PointerEvent).clientY - r.top };
  });
  section.addEventListener('pointerleave', () => {
    pointer = { x: -9999, y: -9999 };
  });

  window.addEventListener('resize', () => {
    resize();
    if (reduceMotion) draw();
  });

  resize();
  start();
}

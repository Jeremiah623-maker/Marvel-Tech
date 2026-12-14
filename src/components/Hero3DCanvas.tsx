import { useEffect, useRef } from 'react';

/* Real WebGL hero scene (no library): gold torus-knot wireframe, icosahedron,
   orbit rings and a particle field, with mouse-orbit parallax. */
export function Hero3DCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) return; // CSS rings/mesh remain as static fallback

    const vs = `
      attribute vec3 aPos; attribute vec3 aCol; attribute float aSize;
      uniform mat4 uMVP; varying vec3 vCol; varying float vDepth;
      void main(){ vec4 p=uMVP*vec4(aPos,1.0); gl_Position=p;
        vDepth=clamp(1.4-p.w*0.28,0.25,1.0); vCol=aCol;
        gl_PointSize=aSize*(2.2/max(p.w,0.1)); }`;
    const fs = `
      precision mediump float; varying vec3 vCol; varying float vDepth;
      uniform float uAlpha;
      void main(){ gl_FragColor=vec4(vCol, uAlpha*vDepth); }`;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    const aCol = gl.getAttribLocation(prog, 'aCol');
    const aSize = gl.getAttribLocation(prog, 'aSize');
    const uMVP = gl.getUniformLocation(prog, 'uMVP');
    const uAlpha = gl.getUniformLocation(prog, 'uAlpha');

    const GOLD: [number, number, number] = [0.85, 0.66, 0.38];
    const PALE: [number, number, number] = [0.98, 0.88, 0.66];
    const DEEP: [number, number, number] = [0.55, 0.40, 0.20];

    // --- Torus knot wireframe (p=2,q=3 tube) ---
    const knot: number[] = [];
    const SEG = 240, RAD = 12, TUBE = 0.34;
    const center = (t: number): [number, number, number] => {
      const r = 1.05 + 0.42 * Math.cos(3 * t);
      return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.42 * Math.sin(3 * t)];
    };
    const ringPt = (i: number, j: number): [number, number, number] => {
      const t = (i / SEG) * Math.PI * 2;
      const c = center(t), c2 = center(t + 0.01);
      let tx = c2[0] - c[0], ty = c2[1] - c[1], tz = c2[2] - c[2];
      const tl = Math.hypot(tx, ty, tz); tx /= tl; ty /= tl; tz /= tl;
      let nx = -ty, ny = tx, nz = 0;
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      const a = (j / RAD) * Math.PI * 2 + t * 3; // twisting strands
      const ca = Math.cos(a) * TUBE, sa = Math.sin(a) * TUBE;
      return [c[0] + nx * ca + bx * sa, c[1] + ny * ca + by * sa, c[2] + nz * ca + bz * sa];
    };
    const push = (arr: number[], p: number[], col: number[], size = 1) =>
      arr.push(p[0], p[1], p[2], col[0], col[1], col[2], size);
    for (let i = 0; i < SEG; i++) {
      for (let j = 0; j < RAD; j++) {
        const col = j % 3 === 0 ? PALE : GOLD;
        push(knot, ringPt(i, j), col); push(knot, ringPt(i + 1, j), col);
        if (i % 4 === 0) { push(knot, ringPt(i, j), DEEP); push(knot, ringPt(i, j + 1), DEEP); }
      }
    }

    // --- Icosahedron edges (inner core) ---
    const ico: number[] = [];
    const phi = (1 + Math.sqrt(5)) / 2;
    const V: [number, number, number][] = [];
    for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) {
      V.push([0, s1, s2 * phi]); V.push([s1, s2 * phi, 0]); V.push([s1 * phi, 0, s2]);
    }
    const norm = (v: number[], s: number) => { const l = Math.hypot(...v); return v.map(x => x / l * s); };
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
      const d = Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]);
      if (Math.abs(d - 2) < 0.01) { push(ico, norm(V[i], 0.62), PALE); push(ico, norm(V[j], 0.62), PALE); }
    }

    // --- Orbit rings ---
    const rings: number[] = [];
    const ringDefs = [
      { r: 2.05, tilt: 1.15, rot: 0.4, col: GOLD },
      { r: 2.3, tilt: 1.35, rot: -0.7, col: DEEP },
      { r: 1.82, tilt: 0.85, rot: 1.9, col: PALE },
    ];
    for (const rd of ringDefs) {
      for (let i = 0; i < 180; i++) {
        const pt = (k: number) => {
          const a = (k / 180) * Math.PI * 2;
          let x = Math.cos(a) * rd.r, y = Math.sin(a) * rd.r, z = 0;
          const y2 = y * Math.cos(rd.tilt), z2 = y * Math.sin(rd.tilt);
          const x3 = x * Math.cos(rd.rot) - y2 * Math.sin(rd.rot);
          const y3 = x * Math.sin(rd.rot) + y2 * Math.cos(rd.rot);
          return [x3, y3, z2];
        };
        push(rings, pt(i), rd.col); push(rings, pt(i + 1), rd.col);
      }
    }

    // --- Particle field ---
    const pts: number[] = [];
    let seed = 42;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 1100; i++) {
      const th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1);
      const r = 1.7 + rnd() * 2.4;
      push(pts, [r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.78, r * Math.cos(ph)],
        rnd() > 0.82 ? PALE : GOLD, 1.4 + rnd() * 3.2);
    }

    const makeBuf = (data: number[]) => {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      return { b, n: data.length / 7 };
    };
    const bufs = [
      { ...makeBuf(knot), mode: gl.LINES, alpha: 0.85 },
      { ...makeBuf(ico), mode: gl.LINES, alpha: 0.95 },
      { ...makeBuf(rings), mode: gl.LINES, alpha: 0.55 },
      { ...makeBuf(pts), mode: gl.POINTS, alpha: 0.8 },
    ];

    const mat = (rx: number, ry: number, aspect: number, scale: number, ox: number) => {
      const f = 2.4, near = 0.1, far = 30;
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      // MVP = P * T(ox,0,-6.2) * Rx * Ry * S  (column-major)
      const m = new Float32Array(16);
      m[0] = (f / aspect) * cy * scale;
      m[1] = f * sx * sy * scale;
      m[2] = ((far + near) / (far - near)) * cx * sy * scale;
      m[3] = cx * sy * scale;
      m[4] = 0;
      m[5] = f * cx * scale;
      m[6] = -((far + near) / (far - near)) * sx * scale;
      m[7] = -sx * scale;
      m[8] = (f / aspect) * sy * scale;
      m[9] = -f * sx * cy * scale;
      m[10] = -((far + near) / (far - near)) * cx * cy * scale;
      m[11] = -cx * cy * scale;
      m[12] = (f / aspect) * ox;
      m[13] = 0;
      m[14] = -((2 * far * near) / (far - near)) + ((far + near) / (far - near)) * 6.2;
      m[15] = 6.2;
      return m;
    };

    let mx = 0, my = 0, tx = 0, ty = 0, raf = 0, visible = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 1.1;
      ty = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 });
    io.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      const t = reduced ? 1.2 : time * 0.001;
      mx += (tx - mx) * 0.045; my += (ty - my) * 0.045;
      const aspect = canvas.width / Math.max(canvas.height, 1);
      const wide = window.innerWidth >= 1024;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.disable(gl.DEPTH_TEST);
      const layers = [
        { rx: 0.55 + my + Math.sin(t * 0.22) * 0.12, ry: t * 0.32 + mx, s: 1 },
        { rx: -t * 0.45 + my, ry: t * 0.6 + mx, s: 1 },
        { rx: 0.35 + my * 0.6, ry: -t * 0.14 + mx * 0.7, s: 1 },
        { rx: my * 0.5, ry: t * 0.05 + mx * 0.5, s: 1.15 },
      ];
      bufs.forEach((buf, i) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buf.b);
        gl.enableVertexAttribArray(aPos); gl.enableVertexAttribArray(aCol); gl.enableVertexAttribArray(aSize);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 28, 0);
        gl.vertexAttribPointer(aCol, 3, gl.FLOAT, false, 28, 12);
        gl.vertexAttribPointer(aSize, 1, gl.FLOAT, false, 28, 24);
        const L = layers[i];
        gl.uniformMatrix4fv(uMVP, false, mat(L.rx, L.ry, aspect, L.s, wide ? 1.15 : 0.55));
        gl.uniform1f(uAlpha, buf.alpha);
        gl.drawArrays(buf.mode, 0, buf.n);
      });
    };
    const loop = (time: number) => {
      if (visible && !document.hidden) draw(time);
      raf = requestAnimationFrame(loop);
    };
    if (reduced) draw(1200); else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      io.disconnect();
      bufs.forEach(b => gl.deleteBuffer(b.b));
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-hero-webgl="torus-knot"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-90"
    />
  );
}

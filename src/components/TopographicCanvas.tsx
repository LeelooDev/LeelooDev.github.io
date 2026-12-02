import { useEffect, useRef } from 'react'

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG_SRC = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(11.7, 6.3);
    a *= 0.48;
  }
  return v;
}

float heightField(vec2 uv, float t) {
  // uv in [0, 1] x [0, 1], origin bottom-left
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Subtle organic contour warping (slow breathing motion)
  vec2 warp = vec2(
    fbm(p * 1.9 + vec2(t * 0.018, -t * 0.014)),
    fbm(p * 1.9 + vec2(-t * 0.014, t * 0.016) + 5.1)
  );
  vec2 q = p + (warp - 0.5) * 0.24;

  // 3 corner-tucked organic hill masses matching native.security Hero composition:
  // Center 60% remains calm open dark space for crisp headline legibility!

  // 1) Top-right corner sweeping formation (x > 0.54, y > 0.56)
  vec2 cTR = vec2(aspect * 0.96, 1.06);
  float dTR = length((q - cTR) * vec2(1.15, 1.48));
  float hTR = smoothstep(0.74, 0.02, dTR);

  // 2) Bottom-left corner tucked formation (x < 0.27, y < 0.48)
  vec2 cBL = vec2(-aspect * 0.03, 0.04);
  float dBL = length((q - cBL) * vec2(1.55, 1.28));
  float hBL = smoothstep(0.62, 0.01, dBL);

  // 3) Bottom-right corner tucked formation (x > 0.63, y < 0.42)
  vec2 cBR = vec2(aspect * 0.96, -0.04);
  float dBR = length((q - cBR) * vec2(1.22, 1.45));
  float hBR = smoothstep(0.68, 0.02, dBR);

  float base = max(hTR, max(hBL, hBR));
  float micro = (fbm(q * 3.1 + vec2(t * 0.01, 0.0)) - 0.5) * 0.14;
  return clamp(base + micro * smoothstep(0.03, 0.35, base), 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float h = heightField(uv, u_time);

  // Deep matte charcoal valley floor (#111111)
  vec3 col = vec3(0.068, 0.068, 0.070);

  // 9 crisp stepped topographic terraces inside each corner island
  float levels = 9.0;
  float scaled = h * levels;
  float band = floor(scaled);
  float frac = fract(scaled);

  // Only show terraces above the valley threshold (band >= 1)
  float terrainMask = smoothstep(0.105, 0.125, h);

  // Fine stippled basalt/sandstone noise (dense salt-and-pepper grain like native.security)
  float pxGrain = hash21(gl_FragCoord.xy);
  float grainSigned = pxGrain - 0.5;
  float softGrain = noise(gl_FragCoord.xy * 0.55) - 0.5;

  // Each terrace step:
  // - Bright stippled ridge rim right on the rising cliff edge (frac 0.0..0.22)
  // - Smooth charcoal falloff across the flat plateau (frac 0.22..0.88)
  // - Delicate soft shadow tucked just beneath the next rising cliff (frac 0.88..1.0)
  float rim = exp(-frac * 6.2);
  float shadowUnderNext = smoothstep(0.84, 0.995, frac);

  // Subtle depth shading so outer steps are slightly brighter and inner peaks are sculptural
  float plateau = mix(0.155, 0.088, smoothstep(0.08, 0.86, frac));
  float stepRimBoost = rim * (0.095 + 0.045 * pxGrain);
  float elevTint = (band / levels) * 0.015;

  float lum = plateau + stepRimBoost + elevTint - shadowUnderNext * 0.048;

  // Apply rich stippled micro-grain on the terrain surfaces
  float stipple = (grainSigned * 0.78 + softGrain * 0.22) * (0.068 + rim * 0.045);
  float valleyGrain = grainSigned * 0.016;

  vec3 terrainCol = vec3(lum + stipple);
  col = mix(col + valleyGrain, terrainCol, terrainMask);

  // Sparse, crisp randomized pinpoint starfield specks across the dark valley
  vec2 starUv = gl_FragCoord.xy / 78.0;
  vec2 cell = floor(starUv);
  vec2 local = fract(starUv);
  float r = hash21(cell + 27.9);
  if (r > 0.74) {
    vec2 spos = vec2(hash21(cell + 4.3), hash21(cell + 9.1)) * 0.76 + 0.12;
    float d = length(local - spos);
    float rad = mix(0.011, 0.022, hash21(cell + 51.7));
    float twinkle = 0.72 + 0.28 * sin(u_time * 0.85 + r * 36.0);
    float bright = mix(0.18, 0.58, hash21(cell + 83.4));
    float star = smoothstep(rad, 0.0, d) * twinkle * bright;
    col += vec3(star * mix(1.0, 0.25, terrainMask));
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

export function TopographicCanvas({ className = 'n-topo-canvas' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)
      if (!sh) return null
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh)
        return null
      }
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    if (!prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return

    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const posLoc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      const w = Math.max(1, Math.floor(rect.width * dpr))
      const h = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const start = performance.now()

    const render = (now: number) => {
      resize()
      const elapsed = reducedMotion ? 0 : (now - start) * 0.001
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, elapsed)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      if (!reducedMotion) {
        raf = requestAnimationFrame(render)
      }
    }

    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

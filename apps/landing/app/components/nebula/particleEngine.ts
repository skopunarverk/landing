import type {
  NormalizedPoint,
  ParticleQuality,
  SceneProgress,
} from "./types";

export type RenderFrame = Readonly<{
  time: number;
  progress: SceneProgress;
  reducedMotion: boolean;
  pointer: Readonly<{ x: number; y: number }>;
  opacity: number;
  flowSpeed: number;
}>;

export type ParticleEngine = {
  resize(width: number, height: number, dpr: number): void;
  setScenes(scenes: readonly (readonly NormalizedPoint[])[]): void;
  render(frame: RenderFrame): void;
  dispose(): void;
};

type ParticleEngineOptions = Readonly<{ seed?: number }>;

const VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 a_from;
in vec2 a_to;
in vec4 a_seed;

uniform float u_progress;
uniform float u_time;
uniform float u_flow_speed;
uniform float u_reduced_motion;
uniform float u_dpr;
uniform vec2 u_pointer;

out float v_palette;
out float v_energy;

float ease(float value) {
  float t = clamp(value, 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

void main() {
  float delayed = ease((u_progress - a_seed.y * 0.14) / 0.86);
  vec2 delta = a_to - a_from;
  vec2 normal = normalize(vec2(-delta.y, delta.x) + vec2(0.0001));
  float arc = sin(delayed * 3.14159265) * (a_seed.x - 0.5) * 0.22;
  vec2 point = mix(a_from, a_to, delayed) + normal * arc;

  float motion = 1.0 - u_reduced_motion;
  float phase = u_time * 0.00008 * u_flow_speed + a_seed.x * 6.2831853;
  point += vec2(sin(phase * 1.7), cos(phase * 1.31)) * 0.018 * u_flow_speed * motion;

  vec2 pointerDelta = point - u_pointer;
  float influence = exp(-dot(pointerDelta, pointerDelta) * 4.4) * 0.025 * motion;
  point += vec2(-pointerDelta.y, pointerDelta.x) * influence;

  gl_Position = vec4(point, 0.0, 1.0);
  gl_PointSize = (1.25 + a_seed.z * 3.4) * u_dpr;
  v_palette = a_seed.w;
  v_energy = 0.65 + 0.35 * sin(a_seed.x * 20.0 + u_time * 0.0015 * motion);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in float v_palette;
in float v_energy;
uniform float u_opacity;
out vec4 out_color;

void main() {
  vec2 centred = gl_PointCoord * 2.0 - 1.0;
  float radius = length(centred);
  if (radius > 1.0) discard;
  float core = smoothstep(1.0, 0.0, radius);
  float halo = pow(core, 2.1);
  vec3 cyan = vec3(0.35, 0.88, 1.0);
  vec3 violet = vec3(0.58, 0.48, 1.0);
  vec3 ember = vec3(1.0, 0.48, 0.23);
  vec3 colour = mix(cyan, violet, smoothstep(0.2, 0.7, v_palette));
  colour = mix(colour, ember, smoothstep(0.84, 1.0, v_palette));
  colour = mix(colour, vec3(1.0), pow(core, 5.0) * 0.72);
  out_color = vec4(colour * (0.72 + core * 0.85), halo * v_energy * u_opacity);
}
`;

export function chooseParticleBudget(
  width: number,
  _height: number,
  quality: ParticleQuality,
) {
  if (quality === "low") return 4_000;
  if (quality === "high") return 14_000;
  if (width < 720) return 4_000;
  if (width < 1_440) return 7_000;
  return 14_000;
}

function createRandom(seed: number) {
  let state = seed >>> 0 || 0x243f6a88;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0x1_0000_0000;
  };
}

function flattenPoints(points: readonly NormalizedPoint[]) {
  const result = new Float32Array(points.length * 2);
  for (let index = 0; index < points.length; index += 1) {
    result[index * 2] = points[index].x;
    result[index * 2 + 1] = points[index].y;
  }
  return result;
}

function createSeeds(count: number, seed: number) {
  const random = createRandom(seed);
  const result = new Float32Array(count * 4);
  for (let index = 0; index < count; index += 1) {
    result[index * 4] = random();
    result[index * 4 + 1] = random();
    result[index * 4 + 2] = Math.pow(random(), 2.4);
    result[index * 4 + 3] = random();
  }
  return result;
}

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create a nebula shader.");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown shader compilation error.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!program) throw new Error("Unable to create the nebula shader program.");
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "Unknown shader link error.";
    gl.deleteProgram(program);
    throw new Error(message);
  }
  return program;
}

class WebGLParticleEngine implements ParticleEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly seed: number;
  private scenes: Float32Array[] = [];
  private count = 0;
  private activePair = "";
  private lost = false;
  private program: WebGLProgram | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private fromBuffer: WebGLBuffer | null = null;
  private toBuffer: WebGLBuffer | null = null;
  private seedBuffer: WebGLBuffer | null = null;
  private uniforms: Record<string, WebGLUniformLocation | null> = {};

  constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, seed: number) {
    this.canvas = canvas;
    this.gl = gl;
    this.seed = seed;
    this.initialise();
    canvas.addEventListener("webglcontextlost", this.onContextLost);
    canvas.addEventListener("webglcontextrestored", this.onContextRestored);
  }

  private onContextLost = (event: Event) => {
    event.preventDefault();
    this.lost = true;
  };

  private onContextRestored = () => {
    this.lost = false;
    this.initialise();
    this.uploadPair(0, Math.min(1, this.scenes.length - 1));
  };

  private initialise() {
    const gl = this.gl;
    this.program = createProgram(gl);
    this.vao = gl.createVertexArray();
    this.fromBuffer = gl.createBuffer();
    this.toBuffer = gl.createBuffer();
    this.seedBuffer = gl.createBuffer();
    if (!this.vao || !this.fromBuffer || !this.toBuffer || !this.seedBuffer) {
      throw new Error("Unable to allocate nebula WebGL buffers.");
    }

    gl.bindVertexArray(this.vao);
    this.bindAttribute("a_from", this.fromBuffer, 2);
    this.bindAttribute("a_to", this.toBuffer, 2);
    this.bindAttribute("a_seed", this.seedBuffer, 4);
    gl.bindVertexArray(null);

    this.uniforms = Object.fromEntries(
      ["u_progress", "u_time", "u_flow_speed", "u_reduced_motion", "u_dpr", "u_pointer", "u_opacity"]
        .map((name) => [name, gl.getUniformLocation(this.program!, name)]),
    );
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);
    this.activePair = "";
  }

  private bindAttribute(name: string, buffer: WebGLBuffer, size: number) {
    const gl = this.gl;
    const location = gl.getAttribLocation(this.program!, name);
    if (location < 0) throw new Error(`Missing nebula shader attribute: ${name}`);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  }

  private uploadPair(from: number, to: number) {
    if (this.scenes.length === 0 || from < 0 || to < 0) return;
    const pair = `${from}:${to}`;
    if (pair === this.activePair) return;
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.fromBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, this.scenes[from], gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.toBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, this.scenes[to], gl.DYNAMIC_DRAW);
    this.activePair = pair;
  }

  resize(width: number, height: number, dpr: number) {
    const ratio = Math.min(1.75, Math.max(1, dpr || 1));
    const pixelWidth = Math.max(1, Math.round(width * ratio));
    const pixelHeight = Math.max(1, Math.round(height * ratio));
    if (this.canvas.width !== pixelWidth) this.canvas.width = pixelWidth;
    if (this.canvas.height !== pixelHeight) this.canvas.height = pixelHeight;
    this.gl.viewport(0, 0, pixelWidth, pixelHeight);
  }

  setScenes(scenes: readonly (readonly NormalizedPoint[])[]) {
    this.scenes = scenes.map(flattenPoints);
    this.count = scenes[0]?.length ?? 0;
    if (!this.lost && this.seedBuffer) {
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.seedBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, createSeeds(this.count, this.seed), gl.STATIC_DRAW);
      this.activePair = "";
      this.uploadPair(0, Math.min(1, this.scenes.length - 1));
    }
  }

  render(frame: RenderFrame) {
    if (this.lost || !this.program || !this.vao || this.count === 0) return;
    const gl = this.gl;
    this.uploadPair(frame.progress.from, frame.progress.to);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);
    gl.uniform1f(this.uniforms.u_progress, frame.progress.progress);
    gl.uniform1f(this.uniforms.u_time, frame.time);
    gl.uniform1f(this.uniforms.u_flow_speed, frame.flowSpeed);
    gl.uniform1f(this.uniforms.u_reduced_motion, frame.reducedMotion ? 1 : 0);
    gl.uniform1f(this.uniforms.u_dpr, Math.min(1.75, window.devicePixelRatio || 1));
    gl.uniform2f(this.uniforms.u_pointer, frame.pointer.x, frame.pointer.y);
    gl.uniform1f(this.uniforms.u_opacity, frame.opacity);
    gl.drawArrays(gl.POINTS, 0, this.count);
    gl.bindVertexArray(null);
  }

  dispose() {
    this.canvas.removeEventListener("webglcontextlost", this.onContextLost);
    this.canvas.removeEventListener("webglcontextrestored", this.onContextRestored);
    const gl = this.gl;
    if (this.fromBuffer) gl.deleteBuffer(this.fromBuffer);
    if (this.toBuffer) gl.deleteBuffer(this.toBuffer);
    if (this.seedBuffer) gl.deleteBuffer(this.seedBuffer);
    if (this.vao) gl.deleteVertexArray(this.vao);
    if (this.program) gl.deleteProgram(this.program);
    this.scenes = [];
    this.count = 0;
  }
}

class CanvasParticleEngine implements ParticleEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly random: () => number;
  private scenes: readonly (readonly NormalizedPoint[])[] = [];
  private seeds: number[] = [];
  private width = 1;
  private height = 1;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, seed: number) {
    this.canvas = canvas;
    this.context = context;
    this.random = createRandom(seed);
  }

  resize(width: number, height: number, dpr: number) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.min(1.75, Math.max(1, dpr || 1));
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setScenes(scenes: readonly (readonly NormalizedPoint[])[]) {
    this.scenes = scenes;
    this.seeds = Array.from({ length: scenes[0]?.length ?? 0 }, () => this.random());
  }

  render(frame: RenderFrame) {
    const { context } = this;
    context.clearRect(0, 0, this.width, this.height);
    const from = this.scenes[frame.progress.from];
    const to = this.scenes[frame.progress.to];
    if (!from || !to) return;

    const buckets: Path2D[] = [new Path2D(), new Path2D(), new Path2D()];
    for (let index = 0; index < Math.min(from.length, to.length); index += 1) {
      const seed = this.seeds[index] ?? 0;
      const delayed = Math.max(0, Math.min(1, (frame.progress.progress - seed * 0.14) / 0.86));
      const eased = delayed * delayed * (3 - 2 * delayed);
      const drift = frame.reducedMotion ? 0 : Math.sin(frame.time * 0.00008 * frame.flowSpeed + seed * 8) * 0.014 * frame.flowSpeed;
      const x = from[index].x + (to[index].x - from[index].x) * eased + drift;
      const y = from[index].y + (to[index].y - from[index].y) * eased + drift * 0.65;
      const screenX = (x * 0.5 + 0.5) * this.width;
      const screenY = (0.5 - y * 0.5) * this.height;
      const size = 0.7 + seed * 1.35;
      buckets[Math.min(2, Math.floor(seed * 3))].rect(screenX, screenY, size, size);
    }

    context.globalCompositeOperation = "lighter";
    context.globalAlpha = frame.opacity * 0.72;
    ["#66dcff", "#9785ff", "#ff8a56"].forEach((colour, index) => {
      context.fillStyle = colour;
      context.fill(buckets[index]);
    });
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
  }

  dispose() {
    this.scenes = [];
    this.seeds = [];
    this.context.clearRect(0, 0, this.width, this.height);
  }
}

export function createParticleEngine(
  canvas: HTMLCanvasElement,
  { seed = 42 }: ParticleEngineOptions = {},
): ParticleEngine {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "high-performance",
    premultipliedAlpha: false,
  });
  if (gl) return new WebGLParticleEngine(canvas, gl, seed);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser does not support WebGL2 or Canvas 2D.");
  return new CanvasParticleEngine(canvas, context, seed);
}

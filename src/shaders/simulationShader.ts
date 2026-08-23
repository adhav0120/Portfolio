// GPGPU Simulation Shader for Ping-Pong FBO

export const simulationVertexShader = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

export const simulationFragmentShader = /* glsl */ `
uniform sampler2D uPosition;
uniform sampler2D uOrigin;
uniform float uTime;
uniform float uDelta;
uniform float uMorphState; // 0.0: Manifold, 1.0: Attention Flow, 2.0: Singularity Attractor
uniform vec3 uMouse;       // x, y, velocity/drag force
uniform float uScrollSpeed;

varying vec2 vUv;

// --- Simplex 3D Noise Generators ---
vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

// --- Curl Noise Displacement ---
vec3 curlNoise(vec3 p) {
  const float e = 0.05;
  float dx = snoise(p + vec3(e, 0.0, 0.0)) - snoise(p - vec3(e, 0.0, 0.0));
  float dy = snoise(p + vec3(0.0, e, 0.0)) - snoise(p - vec3(0.0, e, 0.0));
  float dz = snoise(p + vec3(0.0, 0.0, e)) - snoise(p - vec3(0.0, 0.0, e));

  float dx2 = snoise(p + vec3(0.0, e, 0.0)) - snoise(p - vec3(0.0, e, 0.0));
  float dy2 = snoise(p + vec3(0.0, 0.0, e)) - snoise(p - vec3(0.0, 0.0, e));
  float dz2 = snoise(p + vec3(e, 0.0, 0.0)) - snoise(p - vec3(e, 0.0, 0.0));

  return vec3(dy - dz2, dz - dx2, dx - dy2) / (2.0 * e);
}

// --- Target Topology Generators ---

// 1. Manifold Point Cloud (Hyper-Torus / t-SNE topological projection)
vec3 getManifoldPosition(vec3 orig, float time) {
  float u = orig.x * 6.283185;
  float v = orig.y * 6.283185;
  float r1 = 3.5 + 0.8 * cos(v + time * 0.5);
  float x = r1 * cos(u);
  float y = r1 * sin(u);
  float z = 1.2 * sin(v + time * 0.5) + orig.z * 1.5;
  return vec3(x, y, z);
}

// 2. Multi-Head Attention Tensor Flow (Parallel stream filaments)
vec3 getAttentionFlowPosition(vec3 orig, float time) {
  float headIndex = floor(orig.x * 8.0); // 8 attention heads
  float t = fract(orig.y + time * 0.3 + orig.z * 0.1);
  
  float headAngle = headIndex * (6.283185 / 8.0);
  float radius = 1.8 + 0.6 * sin(t * 12.5 + headIndex);
  
  float x = radius * cos(headAngle + t * 2.0);
  float y = (t - 0.5) * 10.0;
  float z = radius * sin(headAngle + t * 2.0);
  
  return vec3(x, y, z);
}

// 3. Dynamic Latent Singularity (Chaotic Lorenz Attractor core)
vec3 getSingularityPosition(vec3 orig, float time) {
  float a = 10.0;
  float b = 28.0;
  float c = 8.0 / 3.0;
  
  // Rescale original values to attractor seeds
  vec3 p = orig * 0.2;
  
  float dx = a * (p.y - p.x);
  float dy = p.x * (b - p.z) - p.y;
  float dz = p.x * p.y - c * p.z;
  
  vec3 attr = p + vec3(dx, dy, dz) * 0.08;
  return attr * 0.25;
}

void main() {
  vec4 posData = texture2D(uPosition, vUv);
  vec4 origData = texture2D(uOrigin, vUv);

  vec3 pos = posData.xyz;
  vec3 orig = origData.xyz;

  // Compute Target Position based on uMorphState (0.0 to 2.0 blend)
  vec3 targetManifold = getManifoldPosition(orig, uTime);
  vec3 targetAttention = getAttentionFlowPosition(orig, uTime);
  vec3 targetSingularity = getSingularityPosition(orig, uTime);

  vec3 targetPos = targetManifold;
  if (uMorphState < 1.0) {
    targetPos = mix(targetManifold, targetAttention, uMorphState);
  } else {
    targetPos = mix(targetAttention, targetSingularity, uMorphState - 1.0);
  }

  // Curl noise displacement
  vec3 curl = curlNoise(pos * 0.15 + vec3(uTime * 0.1)) * (0.8 + uScrollSpeed * 0.05);

  // Velocity update with Spring-Mass Recoil to Target Position
  vec3 force = (targetPos - pos) * 3.5 + curl * 1.2;

  // Mouse Interaction & Optical Flow Impulse
  vec3 mouseWorld = vec3(uMouse.x * 6.0, uMouse.y * 4.0, 0.0);
  float distToMouse = length(pos - mouseWorld);
  if (distToMouse < 2.5) {
    vec3 pushDir = normalize(pos - mouseWorld + vec3(0.001));
    force += pushDir * (2.5 - distToMouse) * (6.0 + uMouse.z * 10.0);
  }

  // Integrate Velocity
  vec3 newPos = pos + force * uDelta * 0.8;

  gl_FragColor = vec4(newPos, posData.w); // w component stores life/phase
}
`;

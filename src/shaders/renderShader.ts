// Particle Render Shader reading from FBO Texture

export const renderVertexShader = /* glsl */ `
uniform sampler2D uPosition;
uniform float uPointSize;
uniform float uTime;
uniform float uMorphState;

varying vec3 vPosition;
varying vec2 vUv;
varying float vDepth;
varying vec3 vColor;

void main() {
  vUv = position.xy; // Texture coordinates stored in buffer geometry attribute

  vec4 posData = texture2D(uPosition, vUv);
  vec3 pos = posData.xyz;
  vPosition = pos;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  vDepth = -mvPosition.z;

  // Particle size attenuation based on distance to camera
  gl_PointSize = (uPointSize / -mvPosition.z) * (1.0 + 0.3 * sin(uTime * 2.0 + pos.x * 3.0));

  // Color selection based on position and morph state
  vec3 colorCyan = vec3(0.0, 0.96, 0.83);    // #00f5d4
  vec3 colorViolet = vec3(0.47, 0.16, 0.79);  // #7928ca
  vec3 colorGold = vec3(1.0, 0.72, 0.01);     // #ffb703

  float mixFactor = sin(pos.x * 0.5 + pos.y * 0.5 + uTime * 0.8) * 0.5 + 0.5;
  vec3 baseColor = mix(colorCyan, colorViolet, mixFactor);

  // Add quantum gold highlights near attractor center
  float distFromCenter = length(pos);
  if (distFromCenter < 2.0) {
    baseColor = mix(colorGold, baseColor, smoothstep(0.0, 2.0, distFromCenter));
  }

  vColor = baseColor;
}
`;

export const renderFragmentShader = /* glsl */ `
varying vec3 vPosition;
varying float vDepth;
varying vec3 vColor;

void main() {
  // Circular soft particle alpha
  vec2 circ = gl_PointCoord - vec2(0.5);
  float dist = length(circ);
  if (dist > 0.5) discard;

  float alpha = smoothstep(0.5, 0.05, dist);

  // Volumetric glow factor
  float glow = pow(1.0 - dist * 2.0, 2.0);

  gl_FragColor = vec4(vColor + vec3(glow * 0.4), alpha * 0.85);
}
`;

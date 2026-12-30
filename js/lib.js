// Small shared helpers for the 3D scenes.
import * as THREE from 'three';

export const C = {
  bg: new THREE.Color('#080d12'),
  ice: new THREE.Color('#a9c0cf'),
  bright: new THREE.Color('#d7e6ee'),
  amber: new THREE.Color('#ffb057'),
};

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const span = (v, a, b) => clamp((v - a) / (b - a));
export const smooth = (v, a = 0, b = 1) => { const t = span(v, a, b); return t * t * (3 - 2 * t); };
export const inOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// Rises over [a,b], holds, falls over [c,d].
export const window4 = (v, a, b, c, d) => smooth(v, a, b) * (1 - smooth(v, c, d));

export function seeded(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Keyframed values. keys: [[time, number | number[]], ...]
export function track(keys) {
  const wide = Array.isArray(keys[0][1]);
  const out = wide ? new Array(keys[0][1].length).fill(0) : 0;
  return t => {
    if (t <= keys[0][0]) return keys[0][1];
    const last = keys[keys.length - 1];
    if (t >= last[0]) return last[1];
    let i = 0;
    while (keys[i + 1][0] < t) i++;
    const k = smooth(t, keys[i][0], keys[i + 1][0]);
    const a = keys[i][1], b = keys[i + 1][1];
    if (!wide) return lerp(a, b, k);
    for (let j = 0; j < out.length; j++) out[j] = lerp(a[j], b[j], k);
    return out;
  };
}

// Glowing ribbons that keep a constant pixel width. curves: Array<Array<[x,y,z]>>
export function ribbons(curves, { width = 1.6, seeds } = {}) {
  let nv = 0, ni = 0;
  curves.forEach(c => { nv += c.length * 2; ni += (c.length - 1) * 6; });
  const pos = new Float32Array(nv * 3), next = new Float32Array(nv * 3), info = new Float32Array(nv * 4);
  const idx = new Uint32Array(ni);
  let v = 0, q = 0;
  curves.forEach((c, ci) => {
    const seed = seeds ? seeds[ci] : (ci * .618) % 1;
    for (let i = 0; i < c.length; i++) {
      const a = c[i], b = i < c.length - 1 ? c[i + 1] : c[i].map((x, k) => 2 * x - c[i - 1][k]);
      for (let s = 0; s < 2; s++) {
        pos.set(a, v * 3); next.set(b, v * 3);
        info.set([s ? 1 : -1, i / (c.length - 1), seed, ci], v * 4);
        v++;
      }
      if (i < c.length - 1) { const o = v - 2; idx.set([o, o + 1, o + 2, o + 1, o + 3, o + 2], q); q += 6; }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aNext', new THREE.BufferAttribute(next, 3));
  g.setAttribute('aInfo', new THREE.BufferAttribute(info, 4));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: {
      uRes: { value: new THREE.Vector2(1, 1) }, uWidth: { value: width }, uTime: { value: 0 },
      uAlpha: { value: 1 }, uHead: { value: 1 }, uColor: { value: C.ice.clone() }, uHot: { value: C.bright.clone() },
      uDash: { value: .22 }, uBase: { value: .16 },
    },
    vertexShader: `
      attribute vec3 aNext; attribute vec4 aInfo;
      uniform vec2 uRes; uniform float uWidth; varying float vS; varying float vSeed; varying float vSide;
      void main(){
        vec4 a = projectionMatrix * modelViewMatrix * vec4(position,1.);
        vec4 b = projectionMatrix * modelViewMatrix * vec4(aNext,1.);
        vec2 d = (b.xy/max(b.w,.01) - a.xy/max(a.w,.01)) * uRes; d /= max(length(d), 1e-4);
        a.xy += vec2(-d.y, d.x) * aInfo.x * uWidth / uRes * a.w;
        gl_Position = a.w < .02 ? vec4(2.,2.,2.,1.) : a; vS = aInfo.y; vSeed = aInfo.z; vSide = aInfo.x;
      }`,
    fragmentShader: `
      uniform float uTime, uAlpha, uHead, uDash, uBase; uniform vec3 uColor, uHot;
      varying float vS, vSeed, vSide;
      void main(){
        float ends = smoothstep(0.,.08,vS) * smoothstep(1.,.82,vS);
        float f = fract(vS*1.6 - uTime*(.35+.2*vSeed) + vSeed*7.);
        float pulse = smoothstep(1.-uDash,1.,f);
        float grow = smoothstep(uHead, uHead-.06, vS);
        float edge = 1. - vSide*vSide*.7;
        gl_FragColor = vec4(mix(uColor,uHot,pulse), clamp((uBase + pulse*.95) * ends * edge * grow * uAlpha, 0., 1.));
      }`,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false;
  return mesh;
}

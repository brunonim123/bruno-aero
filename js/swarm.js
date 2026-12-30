// The drone system: scattered signals, organised tracks, one change, then a light show.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { C, clamp, lerp, smooth, seeded, ribbons } from './lib.js';

const RINGS = [[4.2, -1.3], [6.4, .1], [8.7, -2], [11, -.5], [13.4, 1.2]];
const TILT = [.1, -.14, .06, -.08, .12];

function miniDrone() {
  const parts = [];
  const put = (g, x, y, z, ry = 0) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.rotateY(ry); g.translate(x, y, z); parts.push(g); };
  put(new THREE.BoxGeometry(1.1, .26, .5), 0, 0, 0); put(new THREE.BoxGeometry(.6, .14, .34), .05, .18, 0);
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
    put(new THREE.BoxGeometry(1.25, .08, .12), x * .55, .02, z * .5, -Math.atan2(z * .85, x));
    put(new THREE.CylinderGeometry(.13, .13, .22, 8), x, .08, z * .9);
    put(new THREE.CylinderGeometry(.62, .62, .015, 18), x, .22, z * .9);
  }
  return mergeGeometries(parts);
}

// Evenly samples a filled shape drawn on a 2D canvas.
function sample(draw, count, w, h, rnd) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; draw(x);
  const d = x.getImageData(0, 0, w, h).data, on = (i, j) => i >= 0 && j >= 0 && i < w && j < h && d[(j * w + i) * 4 + 3] > 128;
  let area = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) area++;
  let step = Math.sqrt(area / count), pts = [];
  for (let k = 0; k < 14; k++) {
    pts = [];
    for (let j = 0, r = 0; j < h; j += step * .866, r++) for (let i = (r % 2) * step / 2; i < w; i += step) if (on(i | 0, j | 0)) pts.push([i / w - .5, .5 - j / h]);
    if (Math.abs(pts.length - count) < count * .02) break;
    step *= Math.sqrt(pts.length / count);
  }
  for (let i = pts.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
  while (pts.length < count) { const p = pts[(rnd() * pts.length) | 0]; pts.push([p[0] + (rnd() - .5) * .01, p[1] + (rnd() - .5) * .01]); }
  return pts.slice(0, count);
}

export async function createSwarm({ count = 760, active = 96 } = {}) {
  const N = count, rnd = seeded(21), group = new THREE.Group();
  const svg = await fetch('./assets/bruno-aero-mark.svg').then(r => r.text()).catch(() => '');
  const path = (svg.match(/<path[^>]* d="([^"]+)"/) || [])[1];
  await Promise.race([document.fonts.load('700 200px "Space Grotesk"', '2029'), new Promise(r => setTimeout(r, 1500))]).catch(() => {});

  const year = sample(x => { x.font = '700 300px "Space Grotesk", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('2029', 380, 172); }, N, 760, 330, rnd)
    .map(([x, y]) => [-x * 19.5, y * 19.5 * 330 / 760 + 2.1, (rnd() - .5) * .35]);
  const mark = path ? sample(x => { x.fill(new Path2D(path), 'evenodd'); }, N, 485, 378, rnd).map(([x, y]) => [-x * 15.5, y * 15.5 * 378 / 485 + 1.6, (rnd() - .5) * .35]) : year;

  const seeds = Array.from({ length: N }, () => [rnd(), rnd(), rnd(), rnd()]);
  const scat = seeds.map(([a, b, c]) => { const t = a * 6.283, r = 2 + Math.pow(b, .55) * 17; return [Math.cos(t) * r, -3.6 + c * 7.6, Math.sin(t) * r]; });
  const ringOf = i => { let k = i % 16, q = [0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 0][k]; return q; };
  const perRing = [0, 0, 0, 0, 0], slot = [];
  for (let i = 0; i < active; i++) { const r = ringOf(i); slot[i] = [r, perRing[r]++]; }
  const flagged = slot.findIndex(([r, s]) => r === 1 && s === 0);

  const mesh = new THREE.InstancedMesh(miniDrone(), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: .55, roughness: .42 }), N);
  mesh.frustumCulled = false; group.add(mesh);
  const paint = new THREE.Color('#66737e'), alert = new THREE.Color('#ffa03c'), mix = new THREE.Color();
  for (let i = 0; i < N; i++) mesh.setColorAt(i, paint);
  const drop = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1, 6), new THREE.MeshBasicMaterial({ color: C.amber, transparent: true, depthWrite: false })); group.add(drop);

  const lp = new Float32Array(N * 3), lc = new Float32Array(N * 4);
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(lp, 3).setUsage(THREE.DynamicDrawUsage));
  lg.setAttribute('aCol', new THREE.BufferAttribute(lc, 4).setUsage(THREE.DynamicDrawUsage));
  const lights = new THREE.Points(lg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPx: { value: 1 }, uSize: { value: 1 } },
    vertexShader: 'attribute vec4 aCol; uniform float uPx,uSize; varying vec4 vC; void main(){ vC=aCol; vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=min(uPx*uSize*190./max(1.,-mv.z), 90.*uPx); }',
    fragmentShader: 'varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=(smoothstep(.26,.05,d)*1.5+pow(max(0.,1.-d),3.)*.55)*vC.a; if(a<.008) discard; gl_FragColor=vec4(vC.rgb*(1.+smoothstep(.2,0.,d)*1.2),a); }',
  }));
  lights.frustumCulled = false; group.add(lights);

  const ringPos = (k, a, out) => { const [r, y] = RINGS[k]; out[0] = Math.cos(a) * r * 1.12; out[2] = Math.sin(a) * r; out[1] = y + Math.sin(a + k) * r * TILT[k]; return out; };
  const tracks = ribbons(RINGS.map((_, k) => Array.from({ length: 161 }, (_, i) => [...ringPos(k, i / 160 * 6.2832, [0, 0, 0])])), { width: 1.2 });
  tracks.material.uniforms.uBase.value = .3; tracks.material.uniforms.uDash.value = .1; group.add(tracks);

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3();
  const prev = new Float32Array(N * 3), flagPos = new THREE.Vector3(), rp = [0, 0, 0];
  const ice = C.bright, amb = C.amber;
  let first = true;

  return {
    group, flagPos, tracks, lights, flagged,
    // organise, dev, watch, show, mark, drift: 0..1. alpha hides everything.
    update(t, dt, { alpha = 1, organise = 0, dev = 0, watch = 0, settle = 0, show = 0, toMark = 0, drift = 0, dim = 0, pointer = null }) {
      group.visible = alpha > .004;
      if (!group.visible) { first = true; return; }
      const orbit = t * .055;
      for (let i = 0; i < N; i++) {
        const [a, b, c, d] = seeds[i], isA = i < active;
        const so = smooth(organise * 1.5 - a * .5);
        let x = scat[i][0] + Math.sin(t * (.21 + a * .3) + b * 40) * 1.5, y = scat[i][1] + Math.sin(t * (.27 + b * .3) + c * 40) * .8, z = scat[i][2] + Math.cos(t * (.19 + c * .3) + a * 40) * 1.5;
        let size = isA ? .19 : 0, la = isA ? .8 : .34 * (1 - so), amber = 0;
        if (isA) {
          const [k, n] = slot[i]; ringPos(k, (k % 2 ? -1 : 1) * orbit * (1.5 - k * .16) * 2 + n / perRing[k] * 6.283, rp);
          x = lerp(x, rp[0], so); y = lerp(y, rp[1], so); z = lerp(z, rp[2], so);
          if (i === flagged) {
            const dv = dev * (1 - settle);
            x = lerp(x, 1.6 + Math.sin(t * .7) * .28, dv); y = lerp(y, .75 + Math.sin(t * 1.1) * .14, dv); z = lerp(z, -9.2 + Math.cos(t * .6) * .22, dv);
            amber = dv; size = lerp(size, .46, dv); la = lerp(la, 1.2, dv); mesh.setColorAt(i, mix.copy(paint).lerp(alert, dv)); mesh.instanceColor.needsUpdate = true;
            drop.visible = dv > .02; drop.material.opacity = dv * .55; drop.position.set(x, y - 3.4, z); drop.scale.y = 6.6;
          } else if (i % 12 === 5 && watch > 0) {
            const an = (i / 12 | 0) / Math.ceil(active / 12) * 6.283 + t * .4, w = smooth(watch * 1.4 - a * .4);
            x = lerp(x, flagPos.x + Math.cos(an) * 1.9, w); y = lerp(y, flagPos.y + Math.sin(an * 2) * .16, w); z = lerp(z, flagPos.z + Math.sin(an) * 1.9, w);
          }
          if (i !== flagged) la *= 1 - dim * .55;
        }
        if (show > 0) {
          const ss = smooth(show * 1.55 - b * .55), km = smooth(toMark * 1.5 - c * .5), Y = year[i], K = mark[i];
          const arc = Math.sin(ss * Math.PI) * (2 + d * 3), arcM = Math.sin(km * Math.PI) * (d - .5) * 7;
          const bx = Math.sin(t * .9 + a * 30) * .035, by = Math.cos(t * .8 + b * 30) * .035;
          x = lerp(x, lerp(Y[0], K[0], km) + bx, ss); y = lerp(y, lerp(Y[1], K[1], km) + by, ss) + arc * .3; z = lerp(z, lerp(Y[2], K[2], km), ss) - arc + arcM;
          size = lerp(size, .085, ss); la = lerp(la, .62 + .3 * Math.sin(t * 1.4 + d * 40) * .4 + .1, ss);
          amber = Math.max(amber * (1 - ss), 0);
        }
        if (drift > 0) {
          const w = smooth(drift * 1.4 - d * .4); x = lerp(x, x * 2.6 + (a - .5) * 30, w); y = lerp(y, y + 5 + b * 16, w); z = lerp(z, z + 26 * c, w); size *= 1 - w; la *= 1 - w * .55;
        }
        if (pointer && show < .5) {
          const dx = x - pointer.x, dy = y - pointer.y, dz = z - pointer.z, dd = dx * dx + dy * dy + dz * dz;
          if (dd < 7 && i !== flagged) { const f = (1 - dd / 7) * .9 / Math.sqrt(dd + .01); x += dx * f; y += dy * f; z += dz * f; }
        }
        const o = i * 3;
        if (first) { prev[o] = x; prev[o + 1] = y; prev[o + 2] = z; }
        const vx = (x - prev[o]) / Math.max(dt, .004), vz = (z - prev[o + 2]) / Math.max(dt, .004);
        prev[o] = x; prev[o + 1] = y; prev[o + 2] = z;
        if (i === flagged) flagPos.set(x, y, z);
        const head = show > .6 ? 0 : Math.atan2(vz, -vx);
        e.set(clamp(-vz * .05, -.35, .35), head, clamp(vx * .05, -.35, .35)); q.setFromEuler(e);
        m.compose(v.set(x, y, z), q, s.setScalar(size * alpha + 1e-5)); mesh.setMatrixAt(i, m);
        lp[o] = x; lp[o + 1] = y - size * .12; lp[o + 2] = z;
        const L = i * 4; lc[L] = lerp(ice.r, amb.r, amber); lc[L + 1] = lerp(ice.g, amb.g, amber); lc[L + 2] = lerp(ice.b, amb.b, amber); lc[L + 3] = la * alpha;
      }
      first = false;
      mesh.instanceMatrix.needsUpdate = true; lg.attributes.position.needsUpdate = true; lg.attributes.aCol.needsUpdate = true;
      lights.material.uniforms.uSize.value = lerp(1, 1.35, show);
      const tu = tracks.material.uniforms; tu.uAlpha.value = smooth(organise, .45, 1) * (1 - show) * alpha * (1 - dim * .5) * .8; tu.uTime.value = t * .35; tracks.visible = tu.uAlpha.value > .01;
    },
  };
}

// A four-rotor drone built entirely in code, so every part can move on its own.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { C, clamp, smooth, lerp } from './lib.js';

export function createDrone() {
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);
  const mat = {
    shell: new THREE.MeshPhysicalMaterial({ color: 0x65727c, metalness: .72, roughness: .32, clearcoat: .8, clearcoatRoughness: .22 }),
    dark: new THREE.MeshPhysicalMaterial({ color: 0x161c22, metalness: .6, roughness: .46, clearcoat: .35 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xaab6bf, metalness: 1, roughness: .24 }),
    coil: new THREE.MeshStandardMaterial({ color: 0xb8763a, metalness: 1, roughness: .38 }),
    board: new THREE.MeshStandardMaterial({ color: 0x0e2028, metalness: .3, roughness: .6 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x05080c, metalness: .2, roughness: .04, clearcoat: 1, clearcoatRoughness: .02 }),
    blade: new THREE.MeshPhysicalMaterial({ color: 0x20272e, metalness: .3, roughness: .42, clearcoat: .5, side: THREE.DoubleSide }),
    led: new THREE.MeshBasicMaterial({ color: C.bright.clone().multiplyScalar(2.4) }),
    amber: new THREE.MeshBasicMaterial({ color: C.amber.clone().multiplyScalar(2.6) }),
  };
  const moving = [];
  const add = (parent, geo, m, p = [0, 0, 0], r = [0, 0, 0], ex = null, when = [0, .8]) => {
    const o = geo.isObject3D ? geo : new THREE.Mesh(geo, m);
    o.position.set(...p); o.rotation.set(...r); parent.add(o);
    if (ex) moving.push({ o, home: new THREE.Vector3(...p), ex: new THREE.Vector3(...ex), when });
    return o;
  };
  const cyl = (a, b, h, s = 40) => new THREE.CylinderGeometry(a, b, h, s);
  const box = (x, y, z, r = .03) => new RoundedBoxGeometry(x, y, z, 4, r);

  // Outline shared by the shells and plates
  const outline = (k = 1, w = 1) => {
    const s = new THREE.Shape(), L = 1.02 * k, W = .44 * k * w;
    s.moveTo(-L, -W * .38); s.bezierCurveTo(-L * .92, -W * .9, -L * .6, -W, -L * .3, -W); s.lineTo(L * .5, -W * .92);
    s.bezierCurveTo(L * .86, -W * .84, L, -W * .5, L, 0); s.bezierCurveTo(L, W * .5, L * .86, W * .84, L * .5, W * .92);
    s.lineTo(-L * .3, W); s.bezierCurveTo(-L * .6, W, -L * .92, W * .9, -L, W * .38); s.closePath();
    return s;
  };
  const slab = (k, w, d, bev, bt = bev) => {
    const g = new THREE.ExtrudeGeometry(outline(k, w), { depth: d, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bt, bevelSegments: 10, curveSegments: 28 });
    g.rotateX(-Math.PI / 2); return toCreasedNormals(g, .7);
  };

  // Top shell with a spine and vents
  const top = new THREE.Group();
  add(top, slab(.88, .82, .04, .11, .13), mat.shell, [0, .13, 0]);
  add(top, slab(.5, .42, .02, .05, .05), mat.dark, [.12, .29, 0]);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) add(top, box(.02, .02, .13, .008), mat.dark, [.32 + i * .07, .285, s * .25], [0, 0, 0]);
  for (const s of [-1, 1]) add(top, box(.34, .012, .012, .005), mat.led, [-.42, .262, s * .205], [0, s * .06, 0]);
  add(top, cyl(.05, .06, .03), mat.metal, [.12, .37, 0]);
  add(body, top, null, [0, .02, 0], [0, 0, 0], [0, 1.45, 0], [0, .7]);

  // Electronics
  const pcb = new THREE.Group();
  add(pcb, box(1.05, .025, .46, .01), mat.board, [.02, 0, 0]);
  [[-.3, 0, .2, .2], [.05, .1, .16, .16], [.05, -.12, .13, .1], [.34, .02, .2, .26], [-.05, 0, .06, .06]].forEach(([x, z, a, b]) => add(pcb, box(a, .045, b, .01), mat.dark, [x, .03, z]));
  for (let i = 0; i < 9; i++) add(pcb, box(.5 - (i % 3) * .12, .004, .006, .002), i === 4 ? mat.amber : mat.led, [-.12 + (i % 2) * .25, .017, -.2 + i * .05]);
  add(body, pcb, null, [0, .1, 0], [0, 0, 0], [0, .86, 0], [.08, .78]);

  // Battery
  const bat = new THREE.Group();
  add(bat, box(.98, .17, .4, .04), mat.dark, [.05, 0, 0]);
  for (let i = 0; i < 4; i++) add(bat, box(.05, .012, .022, .004), i < 3 ? mat.led : mat.dark, [.3 + i * .075, .088, .12]);
  add(bat, box(.02, .174, .404, .004), mat.shell, [-.2, 0, 0]);
  add(body, bat, null, [0, .02, 0], [0, 0, 0], [0, .3, 0], [.15, .85]);

  // Lower tray
  add(body, slab(.92, .86, .03, .05, .07), mat.dark, [0, -.13, 0], [0, 0, 0], [0, -.38, 0], [.1, .8]);
  add(body, slab(.6, .5, .01, .03, .03), mat.shell, [.1, -.23, 0], [0, 0, 0], [0, -.62, 0], [.1, .8]);

  // Camera on its stabiliser
  const cam = new THREE.Group();
  add(cam, box(.16, .05, .3, .02), mat.metal, [0, .16, 0]);
  for (const s of [-1, 1]) add(cam, box(.05, .24, .035, .015), mat.metal, [0, .05, s * .155]);
  const eye = new THREE.Group();
  add(eye, new THREE.SphereGeometry(.135, 40, 28), mat.dark);
  add(eye, cyl(.085, .1, .1), mat.metal, [-.1, 0, 0], [0, 0, Math.PI / 2]);
  add(eye, new THREE.TorusGeometry(.078, .009, 12, 48), mat.shell, [-.152, 0, 0], [0, Math.PI / 2, 0]);
  add(eye, new THREE.SphereGeometry(.074, 32, 20, 0, 6.283, 0, 1.1), mat.glass, [-.118, 0, 0], [0, 0, Math.PI / 2]);
  add(eye, new THREE.CircleGeometry(.012, 20), mat.amber, [-.1905, .026, 0], [0, -Math.PI / 2, 0]);
  add(cam, eye, null, [0, 0, 0]);
  add(body, cam, null, [-.84, -.2, 0], [0, 0, 0], [-.72, -.34, 0], [.2, .9]);

  // Arms, motors, propellers
  const rotors = [];
  const bladeGeo = (() => {
    const n = 26, pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = .06 + t * .74, w = (.035 + .085 * Math.sin(Math.min(1, t * 1.6 + .16) * Math.PI * .5)) * (1 - .62 * t * t), tw = lerp(.52, .12, t);
      for (const s of [-.42, .58]) pos.push(x, -Math.sin(tw) * s * w * 2 + .02 * t, Math.cos(tw) * s * w * 2 - .03 * t);
      if (i < n) { const o = i * 2; idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  })();
  const blurMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uA: { value: 1 }, uT: { value: 0 }, uC: { value: C.ice } },
    vertexShader: 'varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float uA,uT; uniform vec3 uC; varying vec2 vP; void main(){ float r=length(vP)/.8; float a=atan(vP.y,vP.x); float s=pow(.5+.5*cos(a*2.-uT),6.); float ring=smoothstep(.97,1.,r)*.5; gl_FragColor=vec4(uC,(s*.2*smoothstep(.05,.4,r)+.035+ring*.35)*uA*smoothstep(1.,.985,r)); }',
  });
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([sx, sz], i) => {
    const mx = sx < 0 ? -1.12 : 1.22, mz = sz * 1.16, a = new THREE.Vector3(sx * .4, 0, sz * .22), b = new THREE.Vector3(mx, .04, mz), len = a.distanceTo(b);
    const arm = new THREE.Group();
    const sh = new THREE.Shape(); sh.moveTo(0, -.105); sh.quadraticCurveTo(len * .4, -.05, len, -.055); sh.lineTo(len, .055); sh.quadraticCurveTo(len * .4, .05, 0, .105); sh.closePath();
    const ag = new THREE.ExtrudeGeometry(sh, { depth: .035, bevelEnabled: true, bevelSize: .022, bevelThickness: .024, bevelSegments: 5, curveSegments: 16 }); ag.rotateX(-Math.PI / 2); ag.translate(0, -.02, 0);
    const beam = new THREE.Mesh(ag, mat.shell); beam.position.copy(a); beam.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x); arm.add(beam);
    const strip = new THREE.Mesh(box(len * .42, .008, .014, .003), sx < 0 ? mat.led : mat.amber); strip.position.set(len * .55, .046, 0); beam.add(strip);
    add(arm, cyl(.15, .13, .09), mat.dark, [mx, .04, mz]);
    add(arm, cyl(.02, .035, .34, 16), mat.dark, [mx, -.2, mz]);
    add(arm, new THREE.SphereGeometry(.04, 16, 12), mat.dark, [mx, -.37, mz]);
    add(body, arm, null, [0, 0, 0], [0, 0, 0], [sx * .5, 0, sz * .5], [.05, .75]);

    const motor = new THREE.Group();
    add(motor, cyl(.105, .105, .09), mat.coil, [0, .05, 0]);
    for (let k = 0; k < 12; k++) add(motor, box(.018, .085, .035, .005), mat.metal, [Math.cos(k / 12 * 6.283) * .112, .05, Math.sin(k / 12 * 6.283) * .112], [0, -k / 12 * 6.283, 0]);
    add(motor, cyl(.12, .135, .05), mat.metal, [0, .118, 0]);
    add(body, motor, null, [mx, .07, mz], [0, 0, 0], [sx * .5, .42, sz * .5], [.15, .85]);

    const rot = new THREE.Group();
    add(rot, cyl(.035, .06, .06), mat.metal, [0, .02, 0]);
    add(rot, bladeGeo, mat.blade); add(rot, bladeGeo, mat.blade, [0, 0, 0], [0, Math.PI, 0]);
    const blur = new THREE.Mesh(new THREE.CircleGeometry(.8, 64), blurMat); blur.rotation.x = -Math.PI / 2; blur.position.y = .012; rot.add(blur);
    add(body, rot, null, [mx, .235, mz], [0, i * 1.1, 0], [sx * .5, .98, sz * .5], [.2, .95]);
    rotors.push({ rot, dir: sx * sz, blur });
  });

  root.traverse(o => { o.frustumCulled = false; });
  const v = new THREE.Vector3();
  let spin = 0;
  return {
    group: root, body, eye, mat,
    anchors: { cam: new THREE.Vector3(-1.7, -.54, -.02), board: new THREE.Vector3(-.42, .99, -.1), rotor: new THREE.Vector3(-1.62, 1.26, 1.66), battery: new THREE.Vector3(-.4, .34, -.16) },
    set(explode, dt, power = 1) {
      moving.forEach(m => { const k = smooth(clamp(explode), m.when[0], m.when[1]); m.o.position.copy(v.copy(m.ex).multiplyScalar(k).add(m.home)); });
      const p = power * (1 - smooth(explode, 0, .35)); spin += dt * (1.2 + 46 * p);
      rotors.forEach(r => { r.rot.rotation.y = spin * r.dir; r.blur.visible = p > .05; r.blur.rotation.z = -spin * r.dir; });
      blurMat.uniforms.uA.value = p; blurMat.uniforms.uT.value = spin * .3;
    },
  };
}

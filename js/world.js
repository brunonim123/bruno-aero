// Sky, cloud deck, stars, terrain and the light the metal reflects.
import * as THREE from 'three';
import { C, seeded } from './lib.js';

export function makeEnv(renderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color('#0a1016');
  const panel = (w, h, col, k, p, look = [0, 0, 0]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(...look); s.add(m);
  };
  panel(16, 2.2, '#dcebf4', 9, [0, 8, 0]);
  panel(14, 1, '#dcebf4', 7, [0, 5, -8]);
  panel(14, 1, '#dcebf4', 7, [0, 5, 8]);
  panel(3, 7, '#a9c0cf', 4, [-10, 2, -5]);
  panel(3, 7, '#a9c0cf', 4, [-10, 2, 5]);
  panel(20, 3, '#4d6474', 2.2, [0, -3, -11]);
  panel(20, 3, '#4d6474', 2.2, [0, -3, 11]);
  panel(7, .7, '#ffb057', 1.1, [11, .4, 0]);
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(s, .025).texture;
  pm.dispose();
  return t;
}

const FBM = oct => `
  float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<${oct};i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }`;

export function createWorld({ lite = false } = {}) {
  const group = new THREE.Group();
  const time = { value: 0 };

  const skyU = { uGlow: { value: 1 }, uWarm: { value: 1 }, uSun: { value: new THREE.Vector3(.9, .02, .45).normalize() } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyU,
    vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float uGlow,uWarm; uniform vec3 uSun; varying vec3 vD;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec3 d=normalize(vD); float h=d.y;
        vec3 base=mix(vec3(.0052,.0088,.0128),vec3(.0024,.0041,.0063),smoothstep(-.1,.7,h));
        vec3 col=base+vec3(.010,.017,.024)*smoothstep(-.4,.35,h)*(1.-smoothstep(.1,.9,h));
        float band=exp(-abs(h-.015)*9.); float sun=pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),3.);
        col+=vec3(.055,.095,.13)*band*(.35+.9*sun)*uGlow;
        col+=vec3(.55,.24,.075)*exp(-abs(h-.004)*34.)*pow(sun,2.2)*uWarm*.55;
        col+=(hash(gl_FragCoord.xy)-.5)*.0016;
        gl_FragColor=vec4(col,1.); }`,
  }));
  sky.renderOrder = -10; group.add(sky);

  const rnd = seeded(3), n = lite ? 700 : 1700, sp = new Float32Array(n * 3), sr = new Float32Array(n);
  for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - u * u); sp.set([Math.cos(a) * r * 150, u * 150, Math.sin(a) * r * 150], i * 3); sr[i] = rnd(); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aR', new THREE.BufferAttribute(sr, 1));
  const starU = { uTime: time, uAlpha: { value: 1 }, uPx: { value: 1 } };
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: starU,
    vertexShader: 'attribute float aR; uniform float uPx,uTime; varying float vA; varying float vH; void main(){ vH=position.y/150.; vA=(.25+.75*aR*aR)*(.8+.2*sin(uTime*(.4+aR)+aR*90.)); vec4 mv=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPx*(1.1+1.7*aR*aR*aR); }',
    fragmentShader: 'uniform float uAlpha; varying float vA,vH; void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.0,d)*vA*uAlpha*smoothstep(-.02,.22,vH); if(a<.01) discard; gl_FragColor=vec4(vec3(.84,.91,.96),a); }',
  }));
  stars.frustumCulled = false; group.add(stars);

  // Cloud deck
  const cloudU = { uTime: time, uAlpha: { value: 1 }, uSpeed: { value: 0 }, uSun: skyU.uSun };
  const clouds = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: cloudU,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform float uTime,uAlpha,uSpeed; uniform vec3 uSun; varying vec3 vW; ${FBM(lite ? 4 : 5)}
      void main(){ vec2 p=vW.xz*.075+vec2(-uSpeed,0.); 
        float w=fbm(p*.7+3.1); float n=fbm(p+w*1.3); float lit=n-fbm(p+w*1.3+normalize(uSun.xz)*.16);
        float dist=length(vW.xz-cameraPosition.xz); float fade=exp(-dist*.021);
        float dens=smoothstep(.36,.82,n);
        vec3 col=mix(vec3(.004,.008,.012),vec3(.075,.105,.13),dens);
        col+=vec3(.26,.34,.40)*max(lit,0.)*2.3*dens; 
        float s=pow(max(dot(normalize(vW.xz-cameraPosition.xz),normalize(uSun.xz)),0.),6.);
        col+=vec3(.55,.25,.09)*s*max(lit+.05,0.)*dens*1.6;
        gl_FragColor=vec4(col, uAlpha*fade*smoothstep(.18,.6,n+.08)*.96); }`,
  }));
  clouds.rotation.x = -Math.PI / 2; clouds.position.y = -4.6; clouds.renderOrder = -5; group.add(clouds);

  // Night terrain: real height, drawn as contour lines and a survey grid
  const seg = lite ? 110 : 190;
  const terrU = { uTime: time, uAlpha: { value: 0 }, uScan: { value: 0 }, uCol: { value: C.ice }, uAmber: { value: C.amber }, uMark: { value: new THREE.Vector4(0, 0, 0, 0) } };
  const tg = new THREE.PlaneGeometry(110, 110, seg, seg); tg.rotateX(-Math.PI / 2);
  const terrain = new THREE.Mesh(tg, new THREE.ShaderMaterial({
    transparent: true, uniforms: terrU,
    vertexShader: `varying vec3 vP; varying float vH; ${FBM(4)}
      void main(){ vec3 p=position; float r=length(p.xz); float h=fbm(p.xz*.075+11.); float m=smoothstep(8.,34.,r); p.y=(h-.45)*mix(1.6,11.,m)+m*1.2; vH=p.y; vP=p; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `uniform float uTime,uAlpha,uScan; uniform vec3 uCol,uAmber; uniform vec4 uMark; varying vec3 vP; varying float vH;
      float ln(float v,float w){ float f=fwidth(v); return (1.-smoothstep(0.,f*w,abs(fract(v-.5)-.5)))*smoothstep(.7,.15,f); }
      void main(){ float r=length(vP.xz); float fade=exp(-r*r*.0009);
        float c=ln(vH*2.4,1.25)*.55+ln(vH*.48,1.6)*.5; float g=max(ln(vP.x*.5,1.),ln(vP.z*.5,1.))*.14;
        float ring=0.; for(int i=0;i<2;i++){ float rr=fract(uTime*.07+float(i)*.5)*42.; ring+=(smoothstep(.22,0.,abs(r-rr))+.18*smoothstep(1.4,0.,rr-r)*step(r,rr))*(1.-rr/42.); }
        vec3 col=uCol*(c+g)*.62+uCol*ring*(.05+c*.9)*uScan;
        float md=length(vP.xz-uMark.xy); float mk=(smoothstep(.14,.02,abs(md-uMark.z))+smoothstep(.1,.02,abs(md-uMark.z*.45))*.7+.12*step(md,uMark.z))*uMark.w;
        col+=uAmber*mk*1.3;
        gl_FragColor=vec4(vec3(.0035,.006,.009)+col*fade, uAlpha*smoothstep(56.,34.,r)); }`,
  }));
  terrain.position.y = -6.4; terrain.renderOrder = -4; group.add(terrain);

  return {
    group, time, skyU, starU, cloudU, terrU, terrain, clouds,
    set({ cloud = 0, terr = 0, glow = 1, warm = 1, star = 1, scan = 0 }) {
      cloudU.uAlpha.value = cloud; clouds.visible = cloud > .01;
      terrU.uAlpha.value = terr; terrain.visible = terr > .01; terrU.uScan.value = scan;
      skyU.uGlow.value = glow; skyU.uWarm.value = warm; starU.uAlpha.value = star;
    },
  };
}

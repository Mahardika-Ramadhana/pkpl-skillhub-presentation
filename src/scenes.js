import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const COL = {
  pass: 0x22c38e, pass2: 0x1aa979, fail: 0xff5a52, amber: 0xffb020, lime: 0xc8f04a,
  sky: 0x4aa8ff, violet: 0x8b6cff, base: 0x141c1a,
};

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);
const easeBack = (x) => { x = clamp01(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const easeBounce = (x) => {
  x = clamp01(x); const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};

const mat = (color, extra = {}) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.38, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.55, ...extra,
});

function shadowDisc(radius, opacity = 0.5) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, `rgba(0,0,0,${opacity})`); grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  return m;
}

function textTexture(text, { font = '700 120px Mono', color = '#ffffff' } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.font = font; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 128, 136);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function studio(scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x0b1210, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(5, 9, 7); scene.add(key);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.7); fill.position.set(-7, 3, 4); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.2); rim.position.set(-2, 5, -8); scene.add(rim);
}

function ringLine(radius, color, opacity = 1) {
  const pts = [];
  for (let i = 0; i <= 160; i++) { const a = (i / 160) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0)); }
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}

const builders = {
  cube27(h) {
    h.camera.fov = 30; h.camera.position.set(0, 0.6, 14.5); h.camera.lookAt(0, 0, 0);
    studio(h.scene);
    const group = new THREE.Group(); h.scene.add(group);
    const geo = new RoundedBoxGeometry(1, 1, 1, 5, 0.14);
    const fails = { 19: 'f0', 26: 'f1' };
    const passA = mat(COL.pass), passB = mat(COL.pass2);
    const cubes = [];
    for (let i = 0; i < 27; i++) {
      const fail = i in fails;
      const m = new THREE.Mesh(geo, fail ? mat(COL.fail, { emissive: COL.fail, emissiveIntensity: 0.18 }) : (i % 2 ? passA : passB));
      m.userData = { base: new THREE.Vector3((i % 3) - 1, (Math.floor(i / 3) % 3) - 1, Math.floor(i / 9) - 1), fail };
      group.add(m); cubes.push(m);
      if (fail) h.objects[fails[i]] = m;
    }
    const shadow = shadowDisc(3.6, 0.55); shadow.position.y = -3.2; h.scene.add(shadow);
    h.update = (t) => {
      const spread = 1.16 + 0.06 * (0.5 + 0.5 * Math.sin(t * 0.8));
      group.rotation.y = 0.62 + Math.sin(t * 0.3) * 0.38;
      group.rotation.x = 0.4 + Math.sin(t * 0.25) * 0.08;
      group.position.y = Math.sin(t * 0.7) * 0.1;
      cubes.forEach((m, i) => {
        m.scale.setScalar(Math.max(0.0001, easeBack((t - 0.2 - i * 0.03) / 0.7)));
        m.position.copy(m.userData.base).multiplyScalar(spread);
        if (m.userData.fail) m.position.add(m.userData.base.clone().normalize().multiplyScalar(0.55 + 0.2 * (0.5 + 0.5 * Math.sin(t * 2 + i))));
      });
    };
  },

  grid27(h) {
    h.camera.fov = 26; h.camera.position.set(0, 9.4, 13.4); h.camera.lookAt(0, -0.4, 0.4);
    studio(h.scene);
    const group = new THREE.Group(); h.scene.add(group);
    const geo = new RoundedBoxGeometry(1, 1, 1, 4, 0.12);
    const fails = { 19: 'f0', 26: 'f1' };
    const slab = new THREE.Mesh(new RoundedBoxGeometry(12.4, 0.28, 4.6, 4, 0.12), mat(COL.base, { roughness: 0.7, clearcoat: 0 }));
    slab.position.y = -0.64; group.add(slab);
    const cubes = [];
    for (let i = 0; i < 27; i++) {
      const fail = i in fails;
      const m = new THREE.Mesh(geo, fail ? mat(COL.fail, { emissive: COL.fail, emissiveIntensity: 0.15 }) : mat(i % 2 ? COL.pass : COL.pass2));
      const col = i % 9, row = Math.floor(i / 9);
      m.userData = { x: (col - 4) * 1.3, z: (row - 1) * 1.35, fail };
      const label = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshBasicMaterial({
        map: textTexture(String(i + 1).padStart(2, '0'), { font: '700 110px Mono' }), transparent: true, depthWrite: false,
      }));
      label.rotation.x = -Math.PI / 2; label.position.y = 0.505; m.add(label);
      group.add(m); cubes.push(m);
      if (fail) h.objects[fails[i]] = m;
    }
    h.update = (t) => {
      group.rotation.y = Math.sin(t * 0.25) * 0.04;
      cubes.forEach((m, i) => {
        let y = (1 - easeBounce((t - 0.3 - i * 0.04) / 0.9)) * 6;
        if (m.userData.fail) y += easeOut((t - 1.9) / 0.8) * (0.8 + Math.sin(t * 2 + i) * 0.08);
        m.position.set(m.userData.x, y, m.userData.z);
        m.visible = t - 0.3 - i * 0.04 > -0.05;
      });
    };
  },

  pawns(h) {
    h.camera.fov = 30; h.camera.position.set(0, 3.8, 16.2); h.camera.lookAt(0, 0.9, 0);
    studio(h.scene);
    const group = new THREE.Group(); h.scene.add(group);
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.5, 0.3, 128), mat(COL.base, { roughness: 0.75, clearcoat: 0 }));
    plat.position.y = -0.15; group.add(plat);
    const edge = new THREE.Mesh(new THREE.TorusGeometry(6.42, 0.025, 8, 200), new THREE.MeshBasicMaterial({ color: COL.lime, transparent: true, opacity: 0.8 }));
    edge.rotation.x = Math.PI / 2; edge.position.y = 0.01; group.add(edge);
    const profile = [[0, 0], [0.66, 0], [0.66, 0.12], [0.54, 0.2], [0.44, 0.32], [0.3, 0.95], [0.22, 1.36], [0.38, 1.46], [0.38, 1.54], [0.2, 1.62], [0, 1.62]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    const body = new THREE.LatheGeometry(profile, 64);
    const head = new THREE.SphereGeometry(0.38, 48, 32);
    const foundation = [false, true, true, false, false];
    const pawns = [];
    for (let i = 0; i < 5; i++) {
      const p = new THREE.Group();
      const m = mat(foundation[i] ? COL.lime : COL.sky);
      p.add(new THREE.Mesh(body, m));
      const hd = new THREE.Mesh(head, m); hd.position.y = 2.0; p.add(hd);
      const top = new THREE.Object3D(); top.position.y = 2.5; p.add(top);
      if (i === 4) {
        const remote = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.035, 12, 64), new THREE.MeshBasicMaterial({ color: COL.amber }));
        remote.position.y = 2.0; remote.rotation.x = Math.PI / 2.4; p.add(remote);
      }
      const x = (i - 2) * 2.75, z = 1.2 - Math.abs(i - 2) * 0.9;
      p.userData = { x, z };
      const sh = shadowDisc(0.95, 0.55); sh.position.set(x, 0.02, z); group.add(sh);
      group.add(p); pawns.push(p);
      h.objects['p' + i] = top;
    }
    h.update = (t) => {
      group.rotation.y = Math.sin(t * 0.3) * 0.06;
      plat.scale.setScalar(Math.max(0.0001, easeOut(t / 0.9)));
      edge.scale.setScalar(Math.max(0.0001, easeOut((t - 0.2) / 1)));
      pawns.forEach((p, i) => {
        const k = easeBack((t - 0.4 - i * 0.14) / 0.8);
        p.position.set(p.userData.x, -3 * (1 - k) + Math.sin(t * 1.2 + i) * 0.04, p.userData.z);
        p.scale.setScalar(Math.max(0.0001, k));
      });
    };
  },

  bars(h) {
    h.camera.fov = 30; h.camera.position.set(-1.6, 4.8, 13); h.camera.lookAt(0.2, 1.7, 0);
    studio(h.scene);
    const group = new THREE.Group(); h.scene.add(group);
    const rates = [0.2, 0.6, 1, 1, 1];
    const colors = [COL.fail, COL.amber, COL.pass, COL.pass, COL.pass];
    const H = 4.0, W = 1.2, gap = 1.95;
    const floor = new THREE.Mesh(new RoundedBoxGeometry(10.6, 0.2, 3.2, 4, 0.1), mat(COL.base, { roughness: 0.75, clearcoat: 0 }));
    floor.position.y = -0.1; group.add(floor);
    const bars = [];
    rates.forEach((r, i) => {
      const x = (i - 2) * gap;
      const geo = new RoundedBoxGeometry(W, 1, W, 4, 0.08); geo.translate(0, 0.5, 0);
      const m = new THREE.Mesh(geo, mat(colors[i])); m.position.x = x; group.add(m);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({
        map: textTexture('T' + (i + 1), { font: '700 120px Mono', color: '#e9efec' }), transparent: true, depthWrite: false,
      }));
      lab.rotation.x = -Math.PI / 2; lab.position.set(x, 0.01, 1.15); group.add(lab);
      const top = new THREE.Object3D(); m.add(top);
      const base = new THREE.Object3D(); base.position.set(x, H * r * 0.5, W / 2); group.add(base);
      h.objects['b' + i] = top; h.objects['b' + i + 'base'] = base;
      bars.push({ m, r, top });
    });
    h.update = (t) => {
      group.rotation.y = -0.18 + Math.sin(t * 0.3) * 0.06;
      bars.forEach(({ m, r, top }, i) => {
        const hh = Math.max(0.02, H * r * easeOut((t - 0.4 - i * 0.16) / 1.1));
        m.scale.y = hh;
        top.position.y = 1 + 0.18 / hh;
      });
    };
  },

  venn(h) {
    h.camera.fov = 30; h.camera.position.set(0, 0.6, 13.5); h.camera.lookAt(0, 0, 0);
    studio(h.scene);
    const group = new THREE.Group(); h.scene.add(group);
    const R = 2.35, off = 1.35;
    const mk = (color, x) => {
      const g = new THREE.Group(); g.position.x = x;
      g.add(new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), mat(color, { transparent: true, opacity: 0.14, roughness: 0.15, depthWrite: false, clearcoat: 1 })));
      g.add(ringLine(R, color, 0.95));
      group.add(g); return g;
    };
    const L = mk(COL.pass, -off), Rr = mk(COL.violet, off);
    const dots = [];
    const dot = (color, x, y, z) => {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), mat(color, { clearcoat: 1, roughness: 0.2 }));
      d.userData.base = new THREE.Vector3(x, y, z); group.add(d); dots.push(d);
    };
    [[-2.45, 0.9, 0.3], [-2.7, 0, 0.3], [-2.45, -0.9, 0.3]].forEach((p) => dot(COL.pass, ...p));
    [[2.45, 0.9, 0.3], [2.7, 0, 0.3], [2.45, -0.9, 0.3]].forEach((p) => dot(COL.violet, ...p));
    [[0, 1.05, 0.4], [0, 0.35, 0.4], [0, -0.35, 0.4], [0, -1.05, 0.4]].forEach((p) => dot(COL.lime, ...p));
    const pin = (name, x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); group.add(o); h.objects[name] = o; };
    pin('L', -2.55, 0, 0.3); pin('R', 2.55, 0, 0.3); pin('M', 0, 0, 0.4);
    h.update = (t) => {
      const k = easeBack((t - 0.2) / 1.0);
      L.position.x = -off - (1 - k) * 3; Rr.position.x = off + (1 - k) * 3;
      L.scale.setScalar(Math.max(0.0001, k)); Rr.scale.setScalar(Math.max(0.0001, k));
      dots.forEach((d, i) => {
        d.scale.setScalar(Math.max(0.0001, easeBack((t - 1.0 - i * 0.07) / 0.6)));
        d.position.copy(d.userData.base);
        d.position.y += Math.sin(t * 1.1 + i * 1.7) * 0.05;
      });
      group.rotation.y = Math.sin(t * 0.25) * 0.06;
    };
  },
};

class Hero {
  constructor(el, type, exportMode) {
    this.el = el; this.exportMode = exportMode; this.objects = {};
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: exportMode, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.prepend(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.scene.environment = new THREE.PMREMGenerator(this.renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
    this.update = () => {};
    builders[type](this);
    this.pins = [...el.querySelectorAll('.pin[data-obj]')];
    this.pins.forEach((p) => {
      if (!p.dataset.label) return;
      const s = document.createElement('span'); s.className = 'lab'; s.textContent = p.dataset.label;
      if (p.dataset.sub) { const m = document.createElement('small'); m.textContent = p.dataset.sub; s.appendChild(m); }
      p.appendChild(s);
    });
    this.v = new THREE.Vector3(); this.v2 = new THREE.Vector3(); this.right = new THREE.Vector3();
    this.t0 = performance.now();
  }
  resize(scale) {
    const w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w || !h) return;
    this.w = w; this.h = h;
    this.renderer.setPixelRatio(Math.min(2.5, (window.devicePixelRatio || 1) * scale * (this.exportMode ? 1.5 : 1)));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the whole model in frame when the cell is narrower than the camera was set up for
    this.camera.zoom = Math.min(1, (w / h) / (this.el.dataset.aspect ? parseFloat(this.el.dataset.aspect) : 1.6));
    this.camera.updateProjectionMatrix();
  }
  start() { this.t0 = performance.now(); }
  frame(now) {
    const t = this.exportMode ? 16 : (now - this.t0) / 1000;
    this.update(t);
    this.renderer.render(this.scene, this.camera);
    this.right.setFromMatrixColumn(this.camera.matrixWorld, 0);
    for (const p of this.pins) {
      const o = this.objects[p.dataset.obj]; if (!o) continue;
      o.getWorldPosition(this.v);
      this.v2.copy(this.v).addScaledVector(this.right, parseFloat(p.dataset.r || '0')).project(this.camera);
      this.v.project(this.camera);
      const x = (this.v.x + 1) / 2 * this.w, y = (1 - this.v.y) / 2 * this.h;
      p.style.left = x.toFixed(1) + 'px'; p.style.top = y.toFixed(1) + 'px';
      p.dataset.rpx = Math.hypot((this.v2.x + 1) / 2 * this.w - x, (1 - this.v2.y) / 2 * this.h - y).toFixed(1);
    }
  }
}

export function createScenes({ exportMode }) {
  const heroes = new Map();
  document.querySelectorAll('.three[data-scene]').forEach((el) => heroes.set(el, new Hero(el, el.dataset.scene, exportMode)));
  let active = [];
  let scale = 1;
  return {
    resize(s) { scale = s; heroes.forEach((h) => h.resize(s)); },
    activate(slide) {
      active = [...slide.querySelectorAll('.three[data-scene]')].map((el) => heroes.get(el));
      active.forEach((h) => { h.resize(scale); h.start(); });
    },
    frame(now) { active.forEach((h) => h.frame(now)); },
  };
}

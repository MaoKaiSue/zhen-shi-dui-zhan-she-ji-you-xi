// First-person 3D viewmodel: the player's gun held in two hands, centred at
// the bottom of the screen with the barrel pointing toward the crosshair.
// Built procedurally with three.js (no external model files); appearance
// switches with the selected weapon and firing kicks the gun back.
import { memo, useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { weaponById } from "./weapons";

interface Variant {
  body: number;
  accent: number;
  barrel: number; // barrel length scale
  scope?: boolean;
  suppressor?: boolean;
  wood?: boolean;
  curvedMag?: boolean;
  carryHandle?: boolean;
  shroud?: boolean;
  bipod?: boolean;
  ammoBox?: boolean;
}

const VARIANTS: Record<string, Variant> = {
  glock18: { body: 0x1c2126, accent: 0x2c333b, barrel: 0.9 },
  usps: { body: 0x23282e, accent: 0x15181c, barrel: 0.9, suppressor: true },
  p250: { body: 0x9aa3ad, accent: 0x22262b, barrel: 0.85 },
  fiveseven: { body: 0x8a6f4d, accent: 0x2a241c, barrel: 1 },
  deagle: { body: 0xc7ccd4, accent: 0x3a3f47, barrel: 1.25 },
  galil: { body: 0x2e3328, accent: 0x1d2019, barrel: 1, curvedMag: true },
  famas: { body: 0x3d4540, accent: 0x22271f, barrel: 0.9, carryHandle: true },
  ak47: { body: 0x24262a, accent: 0x7a4a26, barrel: 1, wood: true, curvedMag: true },
  m4a1: { body: 0x26292e, accent: 0x17191d, barrel: 0.95, suppressor: true, scope: true },
  awp: { body: 0x3a4234, accent: 0x1e221c, barrel: 1.45, scope: true, bipod: true },
  m249: { body: 0x2a2d31, accent: 0x1b1d20, barrel: 1, carryHandle: true, ammoBox: true, bipod: true },
  negev: { body: 0x6e5c40, accent: 0x2c251b, barrel: 0.95, ammoBox: true, bipod: true },
  rpk: { body: 0x24262a, accent: 0x7a4a26, barrel: 1.2, wood: true, curvedMag: true, bipod: true },
  pkm: { body: 0x2b2e33, accent: 0x6e4525, barrel: 1.25, wood: true, ammoBox: true, bipod: true },
  mg42: { body: 0x33373d, accent: 0x1d1f23, barrel: 1.15, shroud: true, bipod: true },
};

const SKIN = 0xc68863;
const SLEEVE = 0x334155;
const CUFF = 0x1e293b;

function mat(color: number, roughness = 0.55, metalness = 0.35): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

type V3 = [number, number, number];

function box(
  parent: THREE.Object3D,
  size: V3,
  pos: V3,
  material: THREE.Material,
  rot: V3 = [0, 0, 0],
): THREE.Mesh {
  const radius = Math.min(...size) * 0.22;
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(size[0], size[1], size[2], 2, radius), material);
  mesh.position.set(...pos);
  mesh.rotation.set(...rot);
  parent.add(mesh);
  return mesh;
}

/** Cylinder along the gun's forward axis (-Z). */
function barrelCyl(
  parent: THREE.Object3D,
  radius: number,
  length: number,
  pos: V3,
  material: THREE.Material,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 20), material);
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(...pos);
  parent.add(mesh);
  return mesh;
}

/** Capsule limb/finger segment between two points. */
function limb(parent: THREE.Object3D, from: V3, to: V3, radius: number, material: THREE.Material) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const len = Math.max(0.001, dir.length());
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 5, 12), material);
  mesh.position.copy(a.clone().add(b).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
  return mesh;
}

function finger(parent: THREE.Object3D, points: V3[], radius: number, material: THREE.Material) {
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    if (a && b) limb(parent, a, b, radius, material);
  }
}

/** Right hand wrapped around a pistol grip centred near (0, gripY, gripZ). */
function gripHand(parent: THREE.Object3D, gripY: number, gripZ: number, skin: THREE.Material) {
  const hand = new THREE.Group();
  hand.position.x = 0.028; // peek out from behind the stock so the hand reads
  parent.add(hand);
  parent = hand;
  // palm behind the grip (camera side)
  box(parent, [0.085, 0.11, 0.05], [0.028, gripY - 0.01, gripZ + 0.055], skin, [0.25, 0, -0.15]);
  // four fingers curling around the front of the grip
  for (let i = 0; i < 4; i++) {
    const y = gripY + 0.035 - i * 0.033;
    finger(
      parent,
      [
        [0.062, y, gripZ + 0.045],
        [0.052, y - 0.004, gripZ - 0.01],
        [0.005, y - 0.008, gripZ - 0.038],
        [-0.038, y - 0.01, gripZ - 0.012],
      ],
      0.0135,
      skin,
    );
  }
  // thumb along the left side
  finger(
    parent,
    [
      [-0.015, gripY + 0.05, gripZ + 0.05],
      [-0.052, gripY + 0.005, gripZ + 0.005],
      [-0.048, gripY - 0.045, gripZ - 0.01],
    ],
    0.015,
    skin,
  );
}

/** Left hand cupped under a handguard centred near (0, guardY, guardZ). */
function supportHand(parent: THREE.Object3D, guardY: number, guardZ: number, skin: THREE.Material) {
  const hand = new THREE.Group();
  hand.position.x = -0.048; // offset left so it isn't hidden behind the receiver
  parent.add(hand);
  parent = hand;
  box(parent, [0.09, 0.045, 0.13], [-0.012, guardY - 0.055, guardZ], skin, [0, 0, 0.18]);
  for (let i = 0; i < 4; i++) {
    const z = guardZ - 0.055 + i * 0.037;
    finger(
      parent,
      [
        [-0.015, guardY - 0.07, z],
        [-0.062, guardY - 0.035, z],
        [-0.058, guardY + 0.025, z],
      ],
      0.0135,
      skin,
    );
  }
  finger(
    parent,
    [
      [0.02, guardY - 0.06, guardZ + 0.05],
      [0.062, guardY - 0.02, guardZ + 0.035],
      [0.058, guardY + 0.03, guardZ + 0.02],
    ],
    0.015,
    skin,
  );
}

function forearms(
  parent: THREE.Object3D,
  rightWrist: V3,
  leftWrist: V3,
  sleeve: THREE.Material,
  cuff: THREE.Material,
) {
  limb(parent, [0.36, -0.66, 0.36], rightWrist, 0.056, sleeve);
  limb(parent, [0.16, -0.42, 0.26], rightWrist, 0.062, cuff);
  limb(parent, [-0.4, -0.66, 0.04], leftWrist, 0.056, sleeve);
  const cuffFrom: V3 = [
    leftWrist[0] - 0.13,
    leftWrist[1] - 0.17,
    leftWrist[2] + 0.1,
  ];
  limb(parent, cuffFrom, leftWrist, 0.062, cuff);
}

function buildGun(weaponId: string): { group: THREE.Group; muzzle: THREE.Vector3 } {
  const weapon = weaponById(weaponId);
  const v = VARIANTS[weaponId] ?? { body: 0x26292e, accent: 0x17191d, barrel: 1 };
  const group = new THREE.Group();
  const body = mat(v.body, 0.42, 0.65);
  const accent = mat(v.accent, 0.6, 0.3);
  const steel = mat(0x14171b, 0.32, 0.9);
  const wood = mat(0x7a4a26, 0.75, 0.05);
  const skin = mat(SKIN, 0.65, 0);
  const sleeve = mat(SLEEVE, 0.85, 0);
  const cuff = mat(CUFF, 0.85, 0);
  let muzzle = new THREE.Vector3(0, 0.03, -0.5);

  if (weapon.cls === "pistol") {
    const slideLen = 0.3 * v.barrel;
    box(group, [0.056, 0.062, slideLen], [0, 0.035, -0.04], body); // slide
    box(group, [0.05, 0.05, 0.26], [0, -0.018, -0.02], accent); // frame
    box(group, [0.052, 0.18, 0.078], [0, -0.135, 0.085], accent, [0.27, 0, 0]); // grip
    box(group, [0.014, 0.05, 0.1], [0, -0.075, -0.045], steel); // trigger guard
    box(group, [0.012, 0.028, 0.014], [0, 0.08, -0.04 - slideLen / 2 + 0.02], steel); // front sight
    box(group, [0.04, 0.026, 0.016], [0, 0.078, 0.1], steel); // rear sight
    muzzle = new THREE.Vector3(0, 0.035, -0.04 - slideLen / 2 - 0.02);
    if (v.suppressor) {
      barrelCyl(group, 0.027, 0.17, [0, 0.035, muzzle.z - 0.075], steel);
      muzzle.z -= 0.17;
    }
    gripHand(group, -0.13, 0.085, skin);
    // left hand wrapped over the right hand's fingers (two-handed grip)
    box(group, [0.08, 0.1, 0.045], [-0.045, -0.16, 0.1], skin, [0.25, 0.3, 0.2]);
    for (let i = 0; i < 4; i++) {
      const y = -0.115 - i * 0.032;
      finger(
        group,
        [
          [-0.075, y, 0.09],
          [-0.045, y - 0.005, 0.045],
          [0.005, y - 0.008, 0.038],
        ],
        0.013,
        skin,
      );
    }
    forearms(group, [0.07, -0.26, 0.17], [-0.09, -0.27, 0.15], sleeve, cuff);
  } else {
    const isMg = weapon.cls === "mg";
    const recvW = isMg ? 0.135 : 0.105;
    const recvH = isMg ? 0.175 : 0.14;
    const recvL = isMg ? 0.56 : 0.44;
    box(group, [recvW, recvH, recvL], [0, 0, 0.02], body); // receiver
    const guardLen = (isMg ? 0.4 : 0.36) * v.barrel;
    const guardZ = 0.02 - recvL / 2 - guardLen / 2 + 0.04;
    box(group, [recvW * 0.82, recvH * 0.72, guardLen], [0, -0.008, guardZ], v.wood ? wood : accent); // handguard
    const barrelLen = 0.3 * v.barrel;
    const barrelZ = guardZ - guardLen / 2 - barrelLen / 2 + 0.03;
    if (v.shroud) {
      barrelCyl(group, 0.042, barrelLen + 0.12, [0, 0.01, barrelZ + 0.03], body);
    } else {
      barrelCyl(group, isMg ? 0.022 : 0.017, barrelLen, [0, 0.012, barrelZ], steel);
    }
    muzzle = new THREE.Vector3(0, 0.012, barrelZ - barrelLen / 2 - 0.02);
    barrelCyl(group, 0.03, 0.075, [0, 0.012, muzzle.z + 0.02], steel); // muzzle brake
    if (v.suppressor) {
      barrelCyl(group, 0.032, 0.19, [0, 0.012, muzzle.z - 0.07], accent);
      muzzle.z -= 0.18;
    }
    // stock toward the camera, angled down
    box(group, [0.056, 0.11, 0.25], [0, -0.04, 0.02 + recvL / 2 + 0.1], v.wood ? wood : accent, [0.16, 0, 0]);
    // pistol grip + trigger
    box(group, [0.052, 0.17, 0.075], [0, -0.15, 0.14], accent, [0.32, 0, 0]);
    box(group, [0.014, 0.045, 0.09], [0, -0.1, 0.045], steel);
    // magazine
    if (v.ammoBox) {
      box(group, [0.17, 0.19, 0.23], [-0.015, -0.21, -0.06], accent);
      box(group, [0.15, 0.03, 0.21], [-0.015, -0.105, -0.06], steel);
      for (let i = 0; i < 5; i++) {
        box(group, [0.026, 0.055, 0.026], [0.045 - i * 0.004, -0.1 - i * 0.012, -0.14 + i * 0.035], mat(0xb08a3e, 0.35, 0.85), [0.5, 0, 0]);
      }
    } else if (v.curvedMag) {
      for (let i = 0; i < 3; i++) {
        box(
          group,
          [0.055, 0.13, 0.085],
          [0, -0.15 - i * 0.1, -0.03 - i * 0.045],
          steel,
          [0.18 + i * 0.22, 0, 0],
        );
      }
    } else {
      box(group, [0.055, 0.24, 0.09], [0, -0.2, -0.04], steel, [0.14, 0, 0]);
    }
    // top furniture: scope / carry handle / iron sights
    if (v.scope) {
      barrelCyl(group, 0.03, 0.24, [0, 0.135, -0.02], steel);
      barrelCyl(group, 0.038, 0.05, [0, 0.135, -0.15], accent);
      barrelCyl(group, 0.036, 0.045, [0, 0.135, 0.1], accent);
      box(group, [0.03, 0.05, 0.04], [0, 0.085, -0.08], steel);
      box(group, [0.03, 0.05, 0.04], [0, 0.085, 0.05], steel);
      const lens = new THREE.Mesh(
        new THREE.CircleGeometry(0.026, 20),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.2, emissive: 0x0c4a6e }),
      );
      lens.position.set(0, 0.135, 0.124);
      group.add(lens);
    } else if (v.carryHandle) {
      box(group, [0.035, 0.025, 0.34], [0, 0.135, -0.02], accent);
      box(group, [0.03, 0.06, 0.035], [0, 0.1, -0.17], accent);
      box(group, [0.03, 0.06, 0.035], [0, 0.1, 0.13], accent);
    } else {
      box(group, [0.05, 0.03, 0.4], [0, 0.085, -0.02], steel); // top rail
      box(group, [0.014, 0.05, 0.014], [0, 0.11, guardZ - guardLen / 2 + 0.05], steel);
    }
    if (v.bipod) {
      const bipodZ = guardZ - guardLen / 2 + 0.08;
      limb(group, [0, -0.06, bipodZ], [-0.14, -0.34, bipodZ - 0.1], 0.011, steel);
      limb(group, [0, -0.06, bipodZ], [0.14, -0.34, bipodZ - 0.1], 0.011, steel);
    }
    gripHand(group, -0.145, 0.14, skin);
    supportHand(group, -0.045, guardZ + 0.02, skin);
    forearms(group, [0.07, -0.27, 0.22], [-0.04, -0.19, guardZ + 0.1], sleeve, cuff);
  }
  return { group, muzzle };
}

function makeFlash(): THREE.Group {
  const flash = new THREE.Group();
  const outer = new THREE.Mesh(
    new THREE.ConeGeometry(0.075, 0.3, 10),
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  outer.rotation.x = -Math.PI / 2;
  outer.position.z = -0.13;
  const inner = new THREE.Mesh(
    new THREE.ConeGeometry(0.04, 0.2, 10),
    new THREE.MeshBasicMaterial({
      color: 0xfff7ed,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  inner.rotation.x = -Math.PI / 2;
  inner.position.z = -0.08;
  flash.add(outer, inner);
  flash.visible = false;
  return flash;
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const material = obj.material as THREE.Material | THREE.Material[];
      if (Array.isArray(material)) material.forEach((m) => m.dispose());
      else material.dispose();
    }
  });
}

// Memoized: the battle HUD re-renders several times a second (clock, room
// polling, practice tick) and must not drag the WebGL viewmodel along.
export const Gun3D = memo(function Gun3D({
  weaponId,
  flash,
  recoil,
}: {
  weaponId: string;
  flash: boolean;
  recoil: number;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<{
    scene: THREE.Scene;
    gunRoot: THREE.Group;
    flashGroup: THREE.Group;
    flashLight: THREE.PointLight;
    kick: number;
    flashUntil: number;
    baseY: number;
    baseZ: number;
  } | null>(null);

  // renderer + scene, once
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // no WebGL: the HUD still works without the viewmodel
    }
    // 1.5x is plenty for a viewmodel and far kinder to phone GPUs than 2x
    // (which quadruples fragment work next to a full-screen camera feed).
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(42, 1, 0.05, 10);
    camera.position.set(0, 0, 0);
    camera.lookAt(0, -0.02, -1);

    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1c1917, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(0.7, 1.1, 0.4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7dd3fc, 1.1);
    rim.position.set(-0.9, 0.5, -0.8);
    scene.add(rim);

    const gunRoot = new THREE.Group();
    scene.add(gunRoot);
    const flashGroup = makeFlash();
    gunRoot.add(flashGroup);
    const flashLight = new THREE.PointLight(0xfbbf24, 0, 2.4);
    gunRoot.add(flashLight);
    stateRef.current = { scene, gunRoot, flashGroup, flashLight, kick: 0, flashUntil: 0, baseY: -0.08, baseZ: -1.05 };

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // narrow (portrait) frames pull the gun back so both hands stay in view
      const aspect = w / h;
      const st = stateRef.current;
      if (st) {
        st.baseY = aspect < 1 ? -0.1 : -0.08;
        st.baseZ = aspect < 1 ? -1.15 : -1.05;
      }
      gunRoot.position.set(0, aspect < 1 ? -0.1 : -0.08, aspect < 1 ? -1.15 : -1.05);
      const s = aspect < 0.75 ? 0.9 : 1.0;
      gunRoot.scale.setScalar(s);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    // If the GPU resets (memory pressure from camera + WebGL is the usual
    // cause on phones), pause rendering instead of leaving a dead canvas
    // compositing over the game; resume if the context comes back. The HUD
    // and firing keep working either way.
    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault(); // allow the browser to restore the context
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
      resize();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastRenderAt = 0;
    const startedAt = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const st = stateRef.current;
      if (!st || contextLost || document.hidden) return;
      // ~30fps is plenty for sway/recoil and halves GPU load vs 60fps.
      const nowMs = performance.now();
      if (nowMs - lastRenderAt < 32) return;
      lastRenderAt = nowMs;
      const t = (nowMs - startedAt) / 1000;
      st.kick *= 0.68;
      if (st.kick < 0.001) st.kick = 0;
      const sway = reduced ? 0 : 1;
      gunRoot.rotation.x = 0.05 + st.kick * 0.17 + Math.sin(t * 1.6) * 0.006 * sway;
      gunRoot.rotation.y = -0.12;
      gunRoot.rotation.z = Math.sin(t * 1.1) * 0.008 * sway;
      gunRoot.position.y += (st.baseY + st.kick * 0.035 + Math.sin(t * 2.1) * 0.006 * sway - gunRoot.position.y) * 0.5;
      gunRoot.position.z += (st.baseZ + st.kick * 0.085 - gunRoot.position.z) * 0.5;
      const flashing = performance.now() < st.flashUntil;
      st.flashGroup.visible = flashing;
      if (flashing) {
        const s = 0.85 + Math.random() * 0.5;
        st.flashGroup.scale.set(s, s, 0.9 + Math.random() * 0.7);
        st.flashGroup.rotation.z = Math.random() * Math.PI;
      }
      st.flashLight.intensity = flashing ? 3.2 : 0;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      disposeObject(scene);
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
      // Free the GPU context immediately: browsers cap live WebGL contexts,
      // and leaked ones make the next battle screen come up black.
      try {
        renderer.forceContextLoss();
      } catch {
        /* already gone */
      }
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      stateRef.current = null;
    };
  }, []);

  // rebuild the model when the selected weapon changes
  useEffect(() => {
    const st = stateRef.current;
    if (!st) return;
    const old = st.gunRoot.children.filter((c) => c !== st.flashGroup && c !== st.flashLight);
    old.forEach((c) => {
      st.gunRoot.remove(c);
      disposeObject(c);
    });
    const { group, muzzle } = buildGun(weaponId);
    st.gunRoot.add(group);
    st.flashGroup.position.copy(muzzle);
    st.flashLight.position.copy(muzzle);
  }, [weaponId]);

  // firing: recoil kick + muzzle flash
  useEffect(() => {
    const st = stateRef.current;
    if (!st || (!flash && recoil <= 0)) return;
    st.kick = 1;
    st.flashUntil = performance.now() + 85;
  }, [flash, recoil]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="battle-gun pointer-events-none absolute bottom-0 left-1/2 h-[46vh] w-[min(84vw,560px)] -translate-x-1/2"
    />
  );
});

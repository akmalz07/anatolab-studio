/**
 * Tab 1: Bright Real-Color 360° 3D Human Anatomy Atlas (Three.js + OrbitControls + Raycasting).
 */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { APP_STORE, ORGANS } from "./anatomy-data.js";

const CAMERA_VIEWS = {
  front: { pos: [0, 0.25, 4.9], target: [0, 0.15, 0] },
  back: { pos: [0, 0.25, -4.9], target: [0, 0.15, 0] },
  left: { pos: [4.8, 0.25, 0.15], target: [0, 0.15, 0] },
  right: { pos: [-4.8, 0.25, 0.15], target: [0, 0.15, 0] },
  thorax: { pos: [0.35, 0.85, 2.35], target: [0, 0.75, 0] },
  abdomen: { pos: [0.25, -0.05, 2.45], target: [0, -0.15, 0] },
};

export function initAtlas3DTab() {
  const host = document.getElementById("three-canvas-host");
  const tooltip = document.getElementById("hover-tooltip");
  const toggles = document.getElementById("system-toggles");
  const xraySlider = document.getElementById("xray-slider");
  const xrayVal = document.getElementById("xray-val");
  const skinSlider = document.getElementById("skin-slider");
  const skinVal = document.getElementById("skin-val");
  const searchInput = document.getElementById("organ-search");
  const organList = document.getElementById("organ-list");
  const camWrap = document.getElementById("camera-view-btns");
  const autoRotChk = document.getElementById("toggle-autorotate");
  const motionChk = document.getElementById("toggle-live-motion");

  const docSys = document.getElementById("doc-system");
  const docTitle = document.getElementById("doc-title");
  const docLatin = document.getElementById("doc-latin");
  const docSummary = document.getElementById("doc-summary");
  const docWeight = document.getElementById("doc-weight");
  const docBlood = document.getElementById("doc-blood");
  const docFns = document.getElementById("doc-functions");
  const docClin = document.getElementById("doc-clinical");
  const masterBtn = document.getElementById("btn-mark-mastered");
  const masterCnt = document.getElementById("mastery-counter");
  const langBtn = document.getElementById("btn-lang-toggle");

  // --- THREE.JS BRIGHT MUSEUM STUDIO SCENE ---
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, (host.clientWidth || 620) / (host.clientHeight || 590), 0.1, 100);
  camera.position.set(0, 0.25, 4.9);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(host.clientWidth || 620, host.clientHeight || 590);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  host.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;
  controls.minDistance = 1.6;
  controls.maxDistance = 8.5;
  controls.target.set(0, 0.15, 0);

  // Bright, warm natural studio lighting (NOT dark!)
  scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35));
  const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);
  const backLight = new THREE.DirectionalLight(0xe0f2fe, 0.95);
  backLight.position.set(-4, 4, -5);
  scene.add(backLight);
  const fillLight = new THREE.PointLight(0xffffff, 0.55, 16);
  fillLight.position.set(0, -1, 4);
  scene.add(fillLight);

  // Pedestal ring for bright medical-exhibit feel
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.25, 0.08, 48),
    new THREE.MeshStandardMaterial({ color: 0xe2eef7, roughness: 0.35, metalness: 0.05 })
  );
  pedestal.position.y = -2.25;
  scene.add(pedestal);

  const root = new THREE.Group();
  scene.add(root);

  const systemGroups = {
    skeletal: new THREE.Group(),
    nervous: new THREE.Group(),
    respiratory: new THREE.Group(),
    cardiovascular: new THREE.Group(),
    digestive: new THREE.Group(),
  };
  Object.values(systemGroups).forEach((g) => root.add(g));

  const clickableMeshes = [];
  const organMeshes = new Map();

  function registerMesh(mesh, organId) {
    mesh.userData.organId = organId;
    mesh.userData.baseEmissive = mesh.material.emissive ? mesh.material.emissive.getHex() : 0x000000;
    clickableMeshes.push(mesh);
    if (!organMeshes.has(organId)) organMeshes.set(organId, []);
    organMeshes.get(organId).push(mesh);
    return mesh;
  }

  function makeMat(color, opts = {}) {
    return new THREE.MeshPhysicalMaterial({
      color,
      roughness: opts.roughness ?? 0.38,
      metalness: opts.metalness ?? 0.04,
      clearcoat: opts.clearcoat ?? 0.35,
      clearcoatRoughness: 0.3,
      transparent: opts.transparent ?? false,
      opacity: opts.opacity ?? 1,
      depthWrite: opts.depthWrite ?? true,
    });
  }

  // --- TRANSLUCENT HUMAN BODY SHELL (Warm realistic peach-glass) ---
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4d2bc,
    roughness: 0.45,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const skinGroup = new THREE.Group();
  const addSkinPart = (geo, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0) => {
    const m = new THREE.Mesh(geo, skinMat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.z = rz;
    skinGroup.add(m);
  };
  addSkinPart(new THREE.SphereGeometry(0.42, 28, 24), 0, 1.85, 0, 0.88, 1.08, 0.94); // Head
  addSkinPart(new THREE.CylinderGeometry(0.15, 0.17, 0.32, 20), 0, 1.38, 0); // Neck
  addSkinPart(new THREE.CapsuleGeometry(0.56, 1.25, 16, 28), 0, 0.32, 0, 1.08, 1.0, 0.64); // Torso
  addSkinPart(new THREE.CapsuleGeometry(0.14, 1.05, 10, 18), -0.84, 0.46, 0, 1, 1, 1, 0.16); // R Arm
  addSkinPart(new THREE.CapsuleGeometry(0.14, 1.05, 10, 18), 0.84, 0.46, 0, 1, 1, 1, -0.16); // L Arm
  addSkinPart(new THREE.CapsuleGeometry(0.19, 1.32, 12, 20), -0.30, -1.35, 0, 1, 1, 1, 0.03); // R Leg
  addSkinPart(new THREE.CapsuleGeometry(0.19, 1.32, 12, 20), 0.30, -1.35, 0, 1, 1, 1, -0.03); // L Leg
  root.add(skinGroup);

  // --- 1. SKELETAL SYSTEM (Warm Ivory Bone #f5efe0) ---
  const boneMat = makeMat(0xf5efe0, { roughness: 0.48, clearcoat: 0.15 });
  const skullMat = makeMat(0xf4eddc, { roughness: 0.42, transparent: true, opacity: 0.46, depthWrite: false });
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 26, 22), skullMat);
  skull.position.set(0, 1.88, 0.01);
  skull.scale.set(0.86, 1.02, 0.96);
  systemGroups.skeletal.add(registerMesh(skull, "skull"));

  // Peelable 3D Rib Cage + Sternum
  const ribMat = makeMat(0xf3ebd8, { roughness: 0.45, transparent: true, opacity: 0.40 });
  const ribGroup = new THREE.Group();
  const sternum = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.56, 8, 14), ribMat);
  sternum.position.set(0, 0.82, 0.32);
  sternum.scale.set(1.15, 1, 0.45);
  ribGroup.add(registerMesh(sternum, "ribcage"));

  for (let i = 0; i < 7; i++) {
    const y = 1.12 - i * 0.115;
    const rx = 0.40 + Math.sin((i / 6) * Math.PI) * 0.14;
    const rz = 0.25 + Math.sin((i / 6) * Math.PI) * 0.08;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rx, 0.022, 10, 32, Math.PI * 1.75), ribMat);
    rib.position.set(0, y, 0.02);
    rib.rotation.x = Math.PI / 2 + 0.12;
    rib.rotation.z = Math.PI * 0.625;
    rib.scale.set(1, rz / rx, 1);
    ribGroup.add(registerMesh(rib, "ribcage"));
  }
  systemGroups.skeletal.add(ribGroup);

  // Pelvis & Femurs
  const pelvis = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.11, 14, 28), boneMat);
  pelvis.position.set(0, -0.58, 0.0);
  pelvis.rotation.x = Math.PI / 2 - 0.24;
  pelvis.scale.set(1.22, 0.68, 1);
  systemGroups.skeletal.add(registerMesh(pelvis, "pelvis"));
  [-0.3, 0.3].forEach((x) => {
    const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 1.35, 14), boneMat);
    femur.position.set(x, -1.35, 0);
    systemGroups.skeletal.add(registerMesh(femur, "pelvis"));
  });

  // --- 2. NERVOUS SYSTEM (Realistic Pinkish-Peach Brain + Golden Spinal Cord) ---
  const brainMat = makeMat(0xf2a7a7, { roughness: 0.42, clearcoat: 0.45 });
  const brainL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 20), brainMat);
  brainL.position.set(0.11, 1.92, 0.01);
  brainL.scale.set(0.86, 1.0, 1.24);
  const brainR = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 20), brainMat);
  brainR.position.set(-0.11, 1.92, 0.01);
  brainR.scale.set(0.86, 1.0, 1.24);
  const cerebellum = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 16), makeMat(0xe59090, { roughness: 0.5 }));
  cerebellum.position.set(0, 1.69, -0.14);
  cerebellum.scale.set(1.3, 0.72, 0.85);
  systemGroups.nervous.add(registerMesh(brainL, "brain"), registerMesh(brainR, "brain"), registerMesh(cerebellum, "brain"));

  // Vertebral Column + Golden Spinal Cord (clearly visible when rotated 180° to Back!)
  const spineMat = makeMat(0xf59e0b, { roughness: 0.35 });
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 2.25, 14), spineMat);
  cord.position.set(0, 0.48, -0.22);
  systemGroups.nervous.add(registerMesh(cord, "spine"));
  for (let i = 0; i < 18; i++) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.055, 14), boneMat);
    disc.position.set(0, 1.45 - i * 0.118, -0.22);
    systemGroups.nervous.add(registerMesh(disc, "spine"));
  }

  // --- 3. RESPIRATORY SYSTEM (Healthy Coral-Pink Lungs + Hyaline Trachea) ---
  const tracheaMat = makeMat(0xcbdff0, { roughness: 0.35 });
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 16), tracheaMat);
  trachea.position.set(0, 1.22, 0.06);
  systemGroups.respiratory.add(registerMesh(trachea, "trachea"));
  [-1, 1].forEach((s) => {
    const bronchus = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.032, 0.28, 12), tracheaMat);
    bronchus.position.set(s * 0.12, 0.94, 0.04);
    bronchus.rotation.z = s * 0.72;
    systemGroups.respiratory.add(registerMesh(bronchus, "trachea"));
  });

  const lungMat = makeMat(0xf08594, { roughness: 0.42, clearcoat: 0.38, transparent: true, opacity: 0.92 });
  const lungsGroup = new THREE.Group();
  const rLung = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 20), lungMat);
  rLung.position.set(-0.27, 0.80, 0.02);
  rLung.scale.set(0.84, 1.48, 0.78);
  const lLung = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 20), lungMat);
  lLung.position.set(0.27, 0.81, 0.02);
  lLung.scale.set(0.78, 1.44, 0.76);
  lungsGroup.add(registerMesh(rLung, "lungs"), registerMesh(lLung, "lungs"));
  systemGroups.respiratory.add(lungsGroup);

  // --- 4. CARDIOVASCULAR SYSTEM (Rich Crimson Beating Heart + Aorta + Vena Cava) ---
  const heartGroup = new THREE.Group();
  heartGroup.position.set(0.07, 0.70, 0.14);
  const heartMat = makeMat(0xc81d25, { roughness: 0.25, clearcoat: 0.65 });
  const hMain = new THREE.Mesh(new THREE.SphereGeometry(0.175, 24, 20), heartMat);
  hMain.scale.set(0.92, 1.15, 0.86);
  hMain.rotation.z = 0.28;
  const hApex = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.22, 20), heartMat);
  hApex.position.set(0.05, -0.13, 0.01);
  hApex.rotation.z = Math.PI + 0.35;
  heartGroup.add(registerMesh(hMain, "heart"), registerMesh(hApex, "heart"));
  systemGroups.cardiovascular.add(heartGroup);

  const aortaMat = makeMat(0xdc2626, { roughness: 0.3, clearcoat: 0.55 });
  const veinMat = makeMat(0x2563eb, { roughness: 0.32, clearcoat: 0.45 });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.036, 12, 24, Math.PI), aortaMat);
  arch.position.set(0.04, 0.90, 0.08);
  const descAorta = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 1.38, 14), aortaMat);
  descAorta.position.set(0.05, 0.22, -0.04);
  const venaCava = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.032, 1.42, 14), veinMat);
  venaCava.position.set(-0.08, 0.24, -0.02);
  systemGroups.cardiovascular.add(
    registerMesh(arch, "aorta"),
    registerMesh(descAorta, "aorta"),
    registerMesh(venaCava, "aorta")
  );

  // --- 5. DIGESTIVE & RENAL (Realistic Liver, Stomach, Pancreas, Kidneys & Intestines) ---
  // Liver (Deep Reddish-Brown #8b3a2b, right upper quadrant = viewer's left -x)
  const liverMat = makeMat(0x8b3a2b, { roughness: 0.3, clearcoat: 0.55 });
  const liverR = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 20), liverMat);
  liverR.position.set(-0.22, 0.32, 0.10);
  liverR.scale.set(1.22, 0.72, 0.78);
  const liverL = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 16), liverMat);
  liverL.position.set(0.03, 0.35, 0.13);
  liverL.scale.set(1.1, 0.52, 0.65);
  systemGroups.digestive.add(registerMesh(liverR, "liver"), registerMesh(liverL, "liver"));

  // Stomach (Salmon-Pink #e07a5f, left upper quadrant = +x)
  const stomachMat = makeMat(0xe07a5f, { roughness: 0.36, clearcoat: 0.45 });
  const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.18, 22, 18), stomachMat);
  stomach.position.set(0.20, 0.24, 0.11);
  stomach.scale.set(0.95, 1.25, 0.78);
  stomach.rotation.z = -0.35;
  systemGroups.digestive.add(registerMesh(stomach, "stomach"));

  // Pancreas (Golden-Yellow #f2c14e, retroperitoneal behind stomach)
  const pancMat = makeMat(0xf2c14e, { roughness: 0.45, clearcoat: 0.25 });
  const pancreas = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.32, 10, 16), pancMat);
  pancreas.position.set(0.08, 0.10, -0.01);
  pancreas.rotation.z = 1.38;
  systemGroups.digestive.add(registerMesh(pancreas, "pancreas"));

  // Kidneys (Deep Mahogany-Red #7f1d1d, posterior retroperitoneal — awesome from Back view!)
  const kidneyMat = makeMat(0x7f1d1d, { roughness: 0.32, clearcoat: 0.5 });
  [-0.22, 0.22].forEach((x, idx) => {
    const k = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.11, 12, 18), kidneyMat);
    k.position.set(x, idx === 0 ? 0.03 : 0.08, -0.14);
    k.scale.set(0.9, 1.0, 0.68);
    k.rotation.z = idx === 0 ? 0.18 : -0.18;
    systemGroups.digestive.add(registerMesh(k, "kidneys"));
  });

  // Small & Large Intestines (Warm Coral/Peach Coils)
  const colonMat = makeMat(0xc96f53, { roughness: 0.42, clearcoat: 0.32 });
  const smallMat = makeMat(0xf0a686, { roughness: 0.44, clearcoat: 0.3 });
  const colonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.30, -0.44, 0.09),
    new THREE.Vector3(-0.31, -0.08, 0.11),
    new THREE.Vector3(0.0, -0.02, 0.14),
    new THREE.Vector3(0.31, -0.06, 0.11),
    new THREE.Vector3(0.29, -0.42, 0.09),
    new THREE.Vector3(0.0, -0.56, 0.04),
  ]);
  const colon = new THREE.Mesh(new THREE.TubeGeometry(colonCurve, 44, 0.068, 12, false), colonMat);
  systemGroups.digestive.add(registerMesh(colon, "intestines"));

  const smallCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, -0.14, 0.10),
    new THREE.Vector3(0.18, -0.18, 0.13),
    new THREE.Vector3(-0.18, -0.26, 0.14),
    new THREE.Vector3(0.18, -0.34, 0.12),
    new THREE.Vector3(-0.16, -0.42, 0.10),
    new THREE.Vector3(0.12, -0.45, 0.08),
  ]);
  const smallInt = new THREE.Mesh(new THREE.TubeGeometry(smallCurve, 56, 0.048, 10, false), smallMat);
  systemGroups.digestive.add(registerMesh(smallInt, "intestines"));

  // --- RAYCASTING (CLICK & HOVER ON 3D ORGANS) ---
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  function pickOrgan(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const visibleTargets = clickableMeshes.filter((m) => m.visible && m.parent && m.parent.visible);
    const hits = raycaster.intersectObjects(visibleTargets, false);
    return hits.length ? hits[0].object.userData.organId : null;
  }

  renderer.domElement.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener("pointerup", (e) => {
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return; // Dragged to rotate
    const hitId = pickOrgan(e);
    if (hitId) APP_STORE.selectOrgan(hitId);
  });

  renderer.domElement.addEventListener("pointermove", (e) => {
    const hitId = pickOrgan(e);
    if (hitId) {
      const o = ORGANS.find((x) => x.id === hitId);
      const rect = host.getBoundingClientRect();
      tooltip.style.display = "block";
      tooltip.style.left = `${e.clientX - rect.left}px`;
      tooltip.style.top = `${e.clientY - rect.top}px`;
      tooltip.textContent = APP_STORE.lang === "ms" ? o.name_ms : o.name_en;
      renderer.domElement.style.cursor = "pointer";
    } else {
      tooltip.style.display = "none";
      renderer.domElement.style.cursor = "grab";
    }
  });

  // --- HIGHLIGHT SELECTED ORGAN & RENDER DOSSIER ---
  function renderDossierAndHighlight() {
    const o = ORGANS.find((x) => x.id === APP_STORE.selectedOrgan) || ORGANS[0];
    const isMs = APP_STORE.lang === "ms";

    docSys.textContent = o.system.toUpperCase();
    docTitle.textContent = isMs ? o.name_ms : o.name_en;
    docLatin.innerHTML = `${isMs ? o.name_en : o.name_ms} · <em>${o.latin}</em>`;
    docSummary.textContent = isMs ? o.summary_ms : o.summary_en;
    docWeight.textContent = o.weight;
    docBlood.textContent = o.blood;
    docFns.innerHTML = o.functions.map((f) => `<li>${f}</li>`).join("");
    docClin.textContent = o.clinical;

    const done = APP_STORE.mastered.has(o.id);
    masterBtn.textContent = done ? "★ Mastered!" : "✓ Mark Mastered";
    masterBtn.classList.toggle("done", done);
    masterCnt.textContent = `${APP_STORE.mastered.size} / ${ORGANS.length}`;
    langBtn.textContent = isMs ? "🌐 BM (Switch EN)" : "🌐 EN (Tukar BM)";

    for (const [id, meshes] of organMeshes.entries()) {
      const isSel = id === o.id;
      for (const m of meshes) {
        if (m.material.emissive) {
          m.material.emissive.setHex(isSel ? 0x0d9488 : 0x000000);
          m.material.emissiveIntensity = isSel ? 0.45 : 0;
        }
      }
    }
  }

  function renderDirectory() {
    const q = searchInput.value.trim().toLowerCase();
    const isMs = APP_STORE.lang === "ms";
    const items = ORGANS.filter(
      (o) =>
        !q ||
        o.name_en.toLowerCase().includes(q) ||
        o.name_ms.toLowerCase().includes(q) ||
        o.latin.toLowerCase().includes(q) ||
        o.system.toLowerCase().includes(q)
    );
    organList.innerHTML = "";
    for (const o of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `organ-btn${o.id === APP_STORE.selectedOrgan ? " active" : ""}`;
      const label = isMs ? o.name_ms : o.name_en;
      const mark = APP_STORE.mastered.has(o.id) ? `<span class="master-check">✓</span>` : "";
      btn.innerHTML = `<span>${label}</span>${mark}`;
      btn.addEventListener("click", () => {
        APP_STORE.selectOrgan(o.id);
        // Smoothly spin to Back view if user selects Spine or Kidneys!
        if (o.id === "kidneys" || o.id === "spine") setCameraView("back");
      });
      organList.appendChild(btn);
    }
  }

  // Smooth Camera Transitions
  let camAnim = null;
  function setCameraView(viewKey) {
    const v = CAMERA_VIEWS[viewKey];
    if (!v) return;
    camWrap.querySelectorAll(".zoom-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === viewKey));
    controls.autoRotate = false;
    autoRotChk.checked = false;
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...v.pos),
      startTgt: controls.target.clone(),
      endTgt: new THREE.Vector3(...v.target),
      t: 0,
    };
  }

  camWrap.querySelectorAll(".zoom-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCameraView(btn.dataset.view));
  });

  toggles.querySelectorAll("input[type='checkbox']").forEach((chk) => {
    chk.addEventListener("change", () => {
      const grp = systemGroups[chk.dataset.sys];
      if (grp) grp.visible = chk.checked;
    });
  });

  xraySlider.addEventListener("input", () => {
    const v = Number(xraySlider.value);
    xrayVal.textContent = `${v}%`;
    ribMat.opacity = v / 100;
    ribGroup.visible = v > 0 && systemGroups.skeletal.visible;
  });

  skinSlider.addEventListener("input", () => {
    const v = Number(skinSlider.value);
    skinVal.textContent = `${v}%`;
    skinMat.opacity = v / 100;
    skinGroup.visible = v > 0;
  });

  autoRotChk.addEventListener("change", () => {
    controls.autoRotate = autoRotChk.checked;
  });

  searchInput.addEventListener("input", renderDirectory);
  masterBtn.addEventListener("click", () => APP_STORE.toggleMastered(APP_STORE.selectedOrgan));
  langBtn.addEventListener("click", () => APP_STORE.toggleLang());

  APP_STORE.onChange(() => {
    renderDossierAndHighlight();
    renderDirectory();
  });

  window.addEventListener("resize", () => {
    const w = host.clientWidth || 620;
    const h = host.clientHeight || 590;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Live animation loop (360° orbit + realistic heartbeat & lung breathing)
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + 0.055);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTgt, camAnim.endTgt, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    if (motionChk.checked) {
      // Systolic double-beat pulse (~72 BPM)
      const beatPhase = (t * 1.2) % 1;
      const pulse =
        beatPhase < 0.14
          ? 1 + 0.08 * Math.sin((beatPhase / 0.14) * Math.PI)
          : beatPhase < 0.3
          ? 1 + 0.04 * Math.sin(((beatPhase - 0.14) / 0.16) * Math.PI)
          : 1;
      heartGroup.scale.setScalar(pulse);

      // Gentle lung expansion (~14 breaths/min)
      const br = 1 + 0.032 * Math.sin(t * 1.45);
      lungsGroup.scale.set(br, 1 + 0.018 * Math.sin(t * 1.45), br);
    }

    controls.update();
    renderer.render(scene, camera);
  }

  renderDossierAndHighlight();
  renderDirectory();
  animate();

  return { setCameraView };
}

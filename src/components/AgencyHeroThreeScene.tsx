import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  STUDIO_CAMERA_PRESETS,
  STUDIO_THEME_PRESETS,
  computeTargetEmissiveIntensity,
  dampValue,
  type StudioCameraPresetId,
  type StudioThemePresetId,
} from '../utils/agencyHeroSceneConfig';

interface AgencyHeroThreeSceneProps {
  cameraPreset: StudioCameraPresetId;
  themePreset: StudioThemePresetId;
  isDesignHovered: boolean;
  isPaused: boolean;
}

const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(-1.05, 1.45, 0);
const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const shade = 105 + Math.floor(Math.sin(y * 0.45) * 18 + ((y * 17) % 24));
      ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createStudioBlueprintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#111218';
    ctx.fillRect(0, 0, 512, 360);

    // Subtle architectural grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 24; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 360);
      ctx.stroke();
    }
    for (let y = 24; y < 360; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Header chrome bar
    ctx.fillStyle = '#1B1D26';
    ctx.fillRect(0, 0, 512, 38);
    const dotColors = ['#FF5F56', '#FFBD2E', '#27C93F'];
    dotColors.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(24 + i * 16, 19, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stylized agency wireframe cards
    ctx.fillStyle = 'rgba(255, 140, 0, 0.22)';
    ctx.fillRect(32, 62, 200, 18);
    ctx.fillStyle = 'rgba(245, 245, 247, 0.85)';
    ctx.fillRect(32, 92, 250, 14);
    ctx.fillStyle = 'rgba(245, 245, 247, 0.35)';
    ctx.fillRect(32, 118, 210, 10);

    // Glowing magenta accent rule on canvas
    ctx.fillStyle = '#D946EF';
    ctx.fillRect(32, 144, 148, 5);

    // Wireframe preview module cards
    ctx.strokeStyle = 'rgba(255, 140, 0, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(310, 62, 168, 118);
    ctx.fillStyle = 'rgba(217, 70, 239, 0.14)';
    ctx.fillRect(318, 70, 152, 102);

    for (let i = 0; i < 3; i++) {
      const cardX = 32 + i * 154;
      ctx.fillStyle = '#181A24';
      ctx.fillRect(cardX, 206, 138, 116);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.strokeRect(cardX, 206, 138, 116);
      ctx.fillStyle = i === 1 ? '#FF8C00' : '#D946EF';
      ctx.fillRect(cardX + 14, 224, 42, 6);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.35)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createOctagonShape(radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }
  shape.closePath();
  return shape;
}

export function AgencyHeroThreeScene({
  cameraPreset,
  themePreset,
  isDesignHovered,
  isPaused,
}: AgencyHeroThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cameraPresetRef = useRef<StudioCameraPresetId>(cameraPreset);
  const themePresetRef = useRef<StudioThemePresetId>(themePreset);
  const isDesignHoveredRef = useRef<boolean>(isDesignHovered);
  const isPausedRef = useRef<boolean>(isPaused);

  useEffect(() => {
    cameraPresetRef.current = cameraPreset;
  }, [cameraPreset]);

  useEffect(() => {
    themePresetRef.current = themePreset;
  }, [themePreset]);

  useEffect(() => {
    isDesignHoveredRef.current = isDesignHovered;
  }, [isDesignHovered]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d0d0f);
    scene.fog = new THREE.FogExp2(0x0d0d0f, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const initialCam = STUDIO_CAMERA_PRESETS[cameraPresetRef.current];
    camera.position.set(...initialCam.position);
    _currentLook.set(...initialCam.lookAt);
    camera.lookAt(_currentLook);

    // 3-Point Studio Lighting with warm/cool temperature contrast
    const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x16121e, 0.68);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffb35c, 2.35);
    keyLight.position.set(4.5, 7.5, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const orangeRimLight = new THREE.PointLight(0xff8c00, 4.2, 14, 1.7);
    orangeRimLight.position.set(2.4, 2.7, 2.2);
    scene.add(orangeRimLight);

    const magentaRimLight = new THREE.PointLight(0xd946ef, 3.6, 14, 1.7);
    magentaRimLight.position.set(-2.3, 1.1, -1.8);
    scene.add(magentaRimLight);

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const brushedTex = createBrushedMetalTexture();
    brushedTex.anisotropy = maxAniso;
    const blueprintTex = createStudioBlueprintTexture();
    blueprintTex.anisotropy = maxAniso;
    const shadowTex = createContactShadowTexture();

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposableGeometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposableMaterials.push(m);
      return m;
    };

    // Shared PBR Materials with distinct roughness/metalness contrast
    const darkObsidianMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x16171d,
        roughness: 0.72,
        metalness: 0.24,
        roughnessMap: brushedTex,
        bumpMap: brushedTex,
        bumpScale: 0.015,
      })
    );

    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x8e95a8,
        roughness: 0.2,
        metalness: 0.92,
        anisotropy: 0.75,
        bumpMap: brushedTex,
        bumpScale: 0.008,
      })
    );

    const glassCoreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        roughness: 0.08,
        metalness: 0.05,
        transmission: isSoftwareGl ? 0 : 0.84,
        transparent: true,
        opacity: isSoftwareGl ? 0.34 : 1,
        ior: 1.52,
        thickness: 0.45,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        depthWrite: false,
      })
    );

    const orangeRibbonMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xff8c00,
        emissive: 0xff8c00,
        emissiveIntensity: 1.35,
        roughness: 0.24,
        metalness: 0.45,
      })
    );

    const magentaNeonMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd946ef,
        emissive: 0xd946ef,
        emissiveIntensity: 1.45,
        roughness: 0.2,
        metalness: 0.35,
      })
    );

    const screenBlueprintMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: blueprintTex,
        roughness: 0.36,
        metalness: 0.12,
        emissive: 0x241935,
        emissiveIntensity: 0.45,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );

    // Subtle Studio Floor Plane
    const floorGeo = trackGeo(new THREE.CircleGeometry(14, 48));
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f1014,
        roughness: 0.82,
        metalness: 0.18,
      })
    );
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Root Stage positioned slightly right so left hero typography remains clean
    const stageGroup = new THREE.Group();
    stageGroup.position.set(1.05, 0, 0);
    scene.add(stageGroup);

    // 1. Grounded Architectural Studio Pedestal (4-part composite Group, bottom-center y=0)
    const pedestalGroup = new THREE.Group();
    stageGroup.add(pedestalGroup);

    const shadowDiscGeo = trackGeo(new THREE.CircleGeometry(2.35, 40));
    shadowDiscGeo.rotateX(-Math.PI / 2);
    const shadowDiscMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
      })
    );
    const shadowDisc = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
    shadowDisc.position.y = 0.015;
    pedestalGroup.add(shadowDisc);

    const octShape = createOctagonShape(1.75);
    const plinthGeo = trackGeo(
      new THREE.ExtrudeGeometry(octShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.05,
        bevelSegments: 2,
      })
    );
    plinthGeo.rotateX(-Math.PI / 2);
    const plinthMesh = new THREE.Mesh(plinthGeo, darkObsidianMat);
    plinthMesh.position.y = 0.04;
    plinthMesh.castShadow = true;
    plinthMesh.receiveShadow = true;
    pedestalGroup.add(plinthMesh);

    const collarProfile = [
      new THREE.Vector2(1.42, 0.26),
      new THREE.Vector2(1.42, 0.34),
      new THREE.Vector2(1.18, 0.42),
      new THREE.Vector2(1.08, 0.42),
      new THREE.Vector2(1.08, 0.26),
    ];
    const collarGeo = trackGeo(new THREE.LatheGeometry(collarProfile, 32));
    const collarMesh = new THREE.Mesh(collarGeo, titaniumMat);
    collarMesh.castShadow = true;
    collarMesh.receiveShadow = true;
    pedestalGroup.add(collarMesh);

    const neonBaseRingGeo = trackGeo(new THREE.TorusGeometry(1.36, 0.028, 12, 64));
    neonBaseRingGeo.rotateX(Math.PI / 2);
    const neonBaseRing = new THREE.Mesh(neonBaseRingGeo, magentaNeonMat);
    neonBaseRing.position.y = 0.35;
    pedestalGroup.add(neonBaseRing);

    // 2. Sculptural Design-Studio Browser & Prism Totem (8-part composite Group)
    const totemGroup = new THREE.Group();
    totemGroup.position.set(0, 1.85, 0);
    stageGroup.add(totemGroup);

    const frameOuter = createRoundedRectShape(3.0, 2.1, 0.16);
    const frameHole = createRoundedRectShape(2.58, 1.68, 0.09);
    frameOuter.holes.push(frameHole);
    const chassisGeo = trackGeo(
      new THREE.ExtrudeGeometry(frameOuter, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.035,
        bevelSegments: 3,
      })
    );
    chassisGeo.center();
    const chassisMesh = new THREE.Mesh(chassisGeo, titaniumMat);
    chassisMesh.castShadow = true;
    totemGroup.add(chassisMesh);

    const glassCoreGeo = trackGeo(new THREE.BoxGeometry(2.54, 1.64, 0.04));
    const glassCoreMesh = new THREE.Mesh(glassCoreGeo, glassCoreMat);
    glassCoreMesh.renderOrder = 2;
    totemGroup.add(glassCoreMesh);

    const screenGeo = trackGeo(new THREE.PlaneGeometry(2.38, 1.52));
    const screenMesh = new THREE.Mesh(screenGeo, screenBlueprintMat);
    screenMesh.position.z = 0.025;
    totemGroup.add(screenMesh);

    // Sculptural beveled UI modules projecting smoothly in Z-depth
    const cardShape = createRoundedRectShape(0.86, 0.56, 0.06);
    const cardGeo = trackGeo(
      new THREE.ExtrudeGeometry(cardShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 2,
      })
    );
    cardGeo.center();

    const cardA = new THREE.Mesh(cardGeo, darkObsidianMat);
    cardA.position.set(0.68, 0.32, 0.19);
    cardA.castShadow = true;
    totemGroup.add(cardA);

    const cardB = new THREE.Mesh(cardGeo, titaniumMat);
    cardB.position.set(-0.62, -0.34, 0.16);
    cardB.scale.set(0.82, 0.68, 1);
    cardB.castShadow = true;
    totemGroup.add(cardB);

    // Sculptural Design Curve Tube weaving through frame
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, -0.78, 0.24),
      new THREE.Vector3(-0.55, 0.22, 0.36),
      new THREE.Vector3(0.42, -0.18, -0.22),
      new THREE.Vector3(1.48, 0.72, 0.28),
    ]);
    const ribbonGeo = trackGeo(new THREE.TubeGeometry(curve, 56, 0.042, 12, false));
    const ribbonMesh = new THREE.Mesh(ribbonGeo, orangeRibbonMat);
    ribbonMesh.castShadow = true;
    totemGroup.add(ribbonMesh);

    // Lathed Optical Lens / Turret Accent on top-right edge
    const lensProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.18, 0),
      new THREE.Vector2(0.18, 0.12),
      new THREE.Vector2(0.13, 0.18),
      new THREE.Vector2(0.13, 0.22),
      new THREE.Vector2(0, 0.22),
    ];
    const lensGeo = trackGeo(new THREE.LatheGeometry(lensProfile, 24));
    lensGeo.rotateX(Math.PI / 2);
    const lensMesh = new THREE.Mesh(lensGeo, titaniumMat);
    lensMesh.position.set(1.16, 0.78, 0.08);
    totemGroup.add(lensMesh);

    const lensRingGeo = trackGeo(new THREE.TorusGeometry(0.145, 0.018, 10, 28));
    const lensRingMesh = new THREE.Mesh(lensRingGeo, magentaNeonMat);
    lensRingMesh.position.set(1.16, 0.78, 0.26);
    totemGroup.add(lensRingMesh);

    // 3. Dual Orbital Gimbal Rings + InstancedMesh Constellation (48 nodes)
    const gimbalGroup = new THREE.Group();
    gimbalGroup.position.set(0, 1.85, 0);
    stageGroup.add(gimbalGroup);

    const outerGimbalGeo = trackGeo(new THREE.TorusGeometry(2.15, 0.018, 10, 84));
    const outerGimbal = new THREE.Mesh(outerGimbalGeo, titaniumMat);
    outerGimbal.rotation.set(Math.PI * 0.34, Math.PI * 0.18, 0);
    gimbalGroup.add(outerGimbal);

    const innerGimbalGeo = trackGeo(new THREE.TorusGeometry(1.86, 0.014, 10, 72));
    const innerGimbal = new THREE.Mesh(innerGimbalGeo, orangeRibbonMat);
    innerGimbal.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, 0.4);
    gimbalGroup.add(innerGimbal);

    const nodeCount = 48;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.048, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.25,
        metalness: 0.75,
        emissive: 0x28182d,
        emissiveIntensity: 0.45,
      })
    );
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodePalette = [0xff8c00, 0xd946ef, 0xe2e8f0];
    const nodeSeeds: Array<{
      radius: number;
      angleOffset: number;
      speed: number;
      yAmp: number;
      scale: number;
    }> = [];

    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.0 + ((i * 37) % 100) * 0.016;
      const angleOffset = (i / nodeCount) * Math.PI * 2;
      const speed = 0.18 + ((i * 13) % 10) * 0.025;
      const yAmp = 0.55 + ((i * 19) % 10) * 0.12;
      const scale = 0.7 + ((i * 23) % 10) * 0.06;
      nodeSeeds.push({ radius, angleOffset, speed, yAmp, scale });

      _targetColor.setHex(nodePalette[i % nodePalette.length]);
      instancedNodes.setColorAt(i, _targetColor);
    }
    if (instancedNodes.instanceColor) {
      instancedNodes.instanceColor.needsUpdate = true;
    }
    instancedNodes.frustumCulled = false;
    gimbalGroup.add(instancedNodes);

    // Pointer Parallax Tracking
    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let simTime = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepScene(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const paused = isPausedRef.current;
      if (!paused) {
        simTime += dt;
      }

      const activeTheme = STUDIO_THEME_PRESETS[themePresetRef.current];
      const activeCam = STUDIO_CAMERA_PRESETS[cameraPresetRef.current];
      const hovered = isDesignHoveredRef.current;

      // Smoothly damp material colors & hover bloom
      _targetColor.setHex(activeTheme.ribbonHex);
      orangeRibbonMat.color.lerp(_targetColor, 1 - Math.exp(-5 * dt));
      orangeRibbonMat.emissive.lerp(_targetColor, 1 - Math.exp(-5 * dt));
      orangeRibbonMat.emissiveIntensity = dampValue(
        orangeRibbonMat.emissiveIntensity,
        computeTargetEmissiveIntensity(1.35, hovered, simTime, paused),
        6,
        dt
      );

      _targetColor.setHex(activeTheme.ringHex);
      magentaNeonMat.color.lerp(_targetColor, 1 - Math.exp(-5 * dt));
      magentaNeonMat.emissive.lerp(_targetColor, 1 - Math.exp(-5 * dt));

      _targetColor.setHex(activeTheme.keyLightHex);
      keyLight.color.lerp(_targetColor, 1 - Math.exp(-4 * dt));
      orangeRimLight.color.lerp(
        _targetColor.setHex(activeTheme.ribbonHex),
        1 - Math.exp(-5 * dt)
      );
      orangeRimLight.intensity = dampValue(
        orangeRimLight.intensity,
        hovered ? 6.8 : 4.2,
        6,
        dt
      );

      // Gentle architectural levitation & orbital kinematics
      totemGroup.position.y = 1.85 + Math.sin(simTime * 1.15) * 0.08;
      totemGroup.rotation.y = Math.sin(simTime * 0.45) * 0.18 + pointerX * 0.12;
      totemGroup.rotation.x = Math.cos(simTime * 0.35) * 0.05 - pointerY * 0.08;

      outerGimbal.rotation.z = simTime * 0.22;
      innerGimbal.rotation.z = -simTime * 0.31;

      for (let i = 0; i < nodeCount; i++) {
        const seed = nodeSeeds[i];
        const a = seed.angleOffset + simTime * seed.speed;
        _dummy.position.set(
          Math.cos(a) * seed.radius,
          Math.sin(a * 1.4 + seed.angleOffset) * seed.yAmp,
          Math.sin(a) * seed.radius
        );
        _dummy.rotation.set(a, a * 0.7, 0);
        _dummy.scale.setScalar(seed.scale);
        _dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;

      // Damped camera preset + subtle parallax
      const mobileShiftX = window.innerWidth < 1024 ? 1.05 : 0;
      _camTargetPos.set(
        activeCam.position[0] + mobileShiftX + pointerX * 0.32,
        activeCam.position[1] - pointerY * 0.18,
        activeCam.position[2] + (window.innerWidth < 640 ? 1.55 : 0)
      );
      _camTargetLook.set(
        activeCam.lookAt[0] + mobileShiftX,
        activeCam.lookAt[1],
        activeCam.lookAt[2]
      );

      const camFactor = 1 - Math.exp(-4.5 * dt);
      camera.position.lerp(_camTargetPos, camFactor);
      _currentLook.lerp(_camTargetLook, camFactor);
      camera.lookAt(_currentLook);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => stepScene(performance.now()));
      } else {
        frameId = window.requestAnimationFrame(stepScene);
      }
    }

    frameId = window.requestAnimationFrame(stepScene);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      brushedTex.dispose();
      blueprintTex.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="agency-hero-three-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

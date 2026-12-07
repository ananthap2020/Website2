import { useEffect, useRef } from "react";
import * as THREE from "three";

interface CubeMeta {
  mesh: THREE.Group;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  scrollSpeedY: number;
  scrollSpeedX: number;
  mouseDepth: number;
  rotSpeed: THREE.Vector3;
  floatAmp: number;
  floatFreq: number;
  phase: number;
}

/**
 * Full-viewport Prolibu-inspired 3D architectural blue cubes & squares background.
 * Cubes translate, orbit, and tilt smoothly in response to scroll position, velocity, and pointer movement.
 */
export function ProlibuSquaresBg() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = mount.clientWidth || window.innerWidth;
    let height = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Brighter cobalt & sapphire directional lighting
    const ambient = new THREE.AmbientLight(0x2563eb, 1.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 3.6);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x3b82f6, 2.9);
    fillLight.position.set(-10, -4, 6);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x00d1ff, 4.0, 38);
    rimLight.position.set(4, 2, 12);
    scene.add(rimLight);

    const deepLight = new THREE.PointLight(0x6366f1, 2.9, 34);
    deepLight.position.set(-6, -6, 8);
    scene.add(deepLight);

    // Architectural square & cube presets — mostly luminous light blue with medium-blue depth accents
    const specs = [
      // Hero framing giant cubes (left + top-right)
      {
        pos: [-7.2, -1.2, -1.5],
        size: [4.6, 4.6, 4.6],
        rot: [0.38, 0.65, 0.12],
        color: 0x38bdf8,
        edge: 0xe0f2fe,
        edgeOpacity: 0.6,
        opacity: 0.72,
        sy: 5.5,
        sx: -1.4,
      },
      {
        pos: [6.8, 3.2, -2.8],
        size: [5.2, 5.2, 1.6],
        rot: [0.22, -0.52, 0.25],
        color: 0x60a5fa,
        edge: 0xe0f2fe,
        edgeOpacity: 0.65,
        opacity: 0.68,
        sy: 4.8,
        sx: 1.8,
      },
      {
        pos: [-5.6, 3.8, -4.5],
        size: [3.2, 3.2, 3.2],
        rot: [0.5, 0.45, -0.2],
        color: 0x7dd3fc,
        edge: 0xf0f9ff,
        edgeOpacity: 0.56,
        opacity: 0.66,
        sy: 6.2,
        sx: -0.9,
      },
      {
        pos: [7.6, -3.4, -3.2],
        size: [3.6, 3.6, 3.6],
        rot: [-0.3, -0.6, 0.18],
        color: 0x2563eb,
        edge: 0x93c5fd,
        edgeOpacity: 0.58,
        opacity: 0.82,
        sy: 5.2,
        sx: 1.1,
      },

      // Midground floating light-blue & sky-blue squares
      {
        pos: [-2.8, -4.8, -3.8],
        size: [2.2, 2.2, 2.2],
        rot: [0.6, 0.3, 0.4],
        color: 0x60a5fa,
        edge: 0xbae6fd,
        edgeOpacity: 0.62,
        opacity: 0.7,
        sy: 8.5,
        sx: -1.6,
      },
      {
        pos: [3.4, -5.4, -4.6],
        size: [2.4, 2.4, 0.9],
        rot: [0.25, -0.4, 0.35],
        color: 0x38bdf8,
        edge: 0xe0f2fe,
        edgeOpacity: 0.64,
        opacity: 0.66,
        sy: 9.2,
        sx: 1.5,
      },
      {
        pos: [-8.4, 6.2, -6.0],
        size: [2.8, 2.8, 2.8],
        rot: [0.4, 0.7, 0.15],
        color: 0x3b82f6,
        edge: 0xbae6fd,
        edgeOpacity: 0.52,
        opacity: 0.75,
        sy: 7.4,
        sx: 1.0,
      },
      {
        pos: [1.8, 5.8, -6.5],
        size: [2.0, 2.0, 2.0],
        rot: [-0.45, 0.55, 0.3],
        color: 0x93c5fd,
        edge: 0xf0f9ff,
        edgeOpacity: 0.6,
        opacity: 0.65,
        sy: 7.8,
        sx: -1.2,
      },

      // Lower-scroll architectural cubes that sweep into view as the user scrolls through cards
      {
        pos: [-6.4, -9.2, -3.4],
        size: [3.4, 3.4, 3.4],
        rot: [0.35, 0.52, -0.15],
        color: 0x38bdf8,
        edge: 0xe0f2fe,
        edgeOpacity: 0.6,
        opacity: 0.72,
        sy: 12.5,
        sx: 1.6,
      },
      {
        pos: [6.4, -10.4, -4.2],
        size: [3.8, 3.8, 2.0],
        rot: [0.2, -0.45, 0.3],
        color: 0x7dd3fc,
        edge: 0xf0f9ff,
        edgeOpacity: 0.62,
        opacity: 0.66,
        sy: 13.8,
        sx: -1.8,
      },
      {
        pos: [-1.2, -12.6, -5.8],
        size: [2.6, 2.6, 2.6],
        rot: [0.55, 0.25, 0.45],
        color: 0x1d4ed8,
        edge: 0x93c5fd,
        edgeOpacity: 0.56,
        opacity: 0.78,
        sy: 14.2,
        sx: 0.8,
      },
      {
        pos: [4.2, -14.8, -3.6],
        size: [2.9, 2.9, 2.9],
        rot: [-0.35, -0.5, 0.2],
        color: 0x60a5fa,
        edge: 0xbae6fd,
        edgeOpacity: 0.6,
        opacity: 0.7,
        sy: 15.6,
        sx: 1.4,
      },
      {
        pos: [-7.0, -16.2, -4.8],
        size: [3.5, 3.5, 1.4],
        rot: [0.18, 0.62, -0.28],
        color: 0x0ea5e9,
        edge: 0xe0f2fe,
        edgeOpacity: 0.6,
        opacity: 0.68,
        sy: 16.4,
        sx: -1.2,
      },

      // Crisp accent small squares
      {
        pos: [-4.2, 0.8, -1.0],
        size: [0.95, 0.95, 0.95],
        rot: [0.7, 0.4, 0.2],
        color: 0x7dd3fc,
        edge: 0xf0f9ff,
        edgeOpacity: 0.72,
        opacity: 0.74,
        sy: 10.5,
        sx: -2.2,
      },
      {
        pos: [4.5, -0.9, -1.6],
        size: [1.1, 1.1, 1.1],
        rot: [-0.5, 0.6, 0.35],
        color: 0x60a5fa,
        edge: 0xe0f2fe,
        edgeOpacity: 0.7,
        opacity: 0.72,
        sy: 11.2,
        sx: 2.1,
      },
      {
        pos: [0.4, -8.0, -2.5],
        size: [1.2, 1.2, 1.2],
        rot: [0.4, -0.5, 0.5],
        color: 0x93c5fd,
        edge: 0xf0f9ff,
        edgeOpacity: 0.68,
        opacity: 0.7,
        sy: 13.0,
        sx: -1.5,
      },
      {
        pos: [-3.8, -13.5, -2.0],
        size: [1.0, 1.0, 1.0],
        rot: [0.3, 0.7, -0.4],
        color: 0x38bdf8,
        edge: 0xe0f2fe,
        edgeOpacity: 0.72,
        opacity: 0.72,
        sy: 16.2,
        sx: 1.9,
      },
    ];

    const cubes: CubeMeta[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    specs.forEach((spec, idx) => {
      const group = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      geometries.push(boxGeo, edgesGeo);

      const boxMat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.16,
        roughness: 0.22,
        metalness: 0.25,
        clearcoat: 0.85,
        clearcoatRoughness: 0.18,
        transparent: true,
        opacity: spec.opacity,
      });

      const lineMat = new THREE.LineBasicMaterial({
        color: spec.edge,
        transparent: true,
        opacity: spec.edgeOpacity,
      });

      materials.push(boxMat, lineMat);

      const mesh = new THREE.Mesh(boxGeo, boxMat);
      const wireframe = new THREE.LineSegments(edgesGeo, lineMat);
      group.add(mesh);
      group.add(wireframe);

      const basePos = new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]);
      const baseRot = new THREE.Euler(spec.rot[0], spec.rot[1], spec.rot[2]);
      group.position.copy(basePos);
      group.rotation.copy(baseRot);

      // Foreground cubes respond more strongly to pointer direction for 3D parallax depth
      const mouseDepth = Math.max(0.75, 2.35 - Math.abs(spec.pos[2]) * 0.22);

      scene.add(group);
      cubes.push({
        mesh: group,
        basePos,
        baseRot,
        scrollSpeedY: spec.sy,
        scrollSpeedX: spec.sx,
        mouseDepth,
        rotSpeed: new THREE.Vector3(
          (idx % 2 === 0 ? 1 : -1) * (0.65 + (idx % 3) * 0.25),
          (idx % 3 === 0 ? 1 : -1) * (0.85 + (idx % 4) * 0.2),
          (idx % 2 === 0 ? -1 : 1) * (0.45 + (idx % 3) * 0.15),
        ),
        floatAmp: 0.18 + (idx % 4) * 0.05,
        floatFreq: 0.45 + (idx % 5) * 0.1,
        phase: idx * 0.85,
      });
    });

    let targetScrollProgress = 0;
    let currentScrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let velX = 0;
    let velY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothVelX = 0;
    let smoothVelY = 0;
    let driftX = 0;
    let driftY = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = -(e.clientY / window.innerHeight - 0.5) * 2;
      velX = THREE.MathUtils.clamp((nx - prevPointerX) * 4.5, -1.5, 1.5);
      velY = THREE.MathUtils.clamp((ny - prevPointerY) * 4.5, -1.5, 1.5);
      prevPointerX = nx;
      prevPointerY = ny;
      pointerX = nx;
      pointerY = ny;
    };

    const onResize = () => {
      if (!mount || !renderer) return;
      width = mount.clientWidth || window.innerWidth;
      height = mount.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentScrollProgress += (targetScrollProgress - currentScrollProgress) * 0.08;
      smoothPointerX += (pointerX - smoothPointerX) * 0.065;
      smoothPointerY += (pointerY - smoothPointerY) * 0.065;

      // Decay raw pointer velocity and integrate directional float momentum
      velX *= 0.9;
      velY *= 0.9;
      smoothVelX += (velX - smoothVelX) * 0.14;
      smoothVelY += (velY - smoothVelY) * 0.14;

      driftX = THREE.MathUtils.clamp(driftX * 0.97 + smoothVelX * 0.18, -1.8, 1.8);
      driftY = THREE.MathUtils.clamp(driftY * 0.97 + smoothVelY * 0.18, -1.8, 1.8);

      // Keep camera gently counter-tilted so directional cube float reads clearly
      camera.position.x = -smoothPointerX * 0.25;
      camera.position.y = -smoothPointerY * 0.2;
      camera.lookAt(0, 0, -2);

      // Sweep rim light with pointer direction + scroll for dynamic reflections
      rimLight.position.x = Math.sin(currentScrollProgress * Math.PI * 2) * 6 + smoothPointerX * 6;
      rimLight.position.y = 4 - currentScrollProgress * 8 + smoothPointerY * 5;

      for (const cube of cubes) {
        const floatOffset = reduceMotion
          ? 0
          : Math.sin(elapsed * cube.floatFreq + cube.phase) * cube.floatAmp;
        const floatRot = reduceMotion
          ? 0
          : Math.cos(elapsed * (cube.floatFreq * 0.7) + cube.phase) * 0.05;

        const mouseFactor = reduceMotion ? 0 : cube.mouseDepth;
        const mouseShiftX = (smoothPointerX * 0.95 + driftX * 0.65) * mouseFactor;
        const mouseShiftY = (smoothPointerY * 0.8 + driftY * 0.65) * mouseFactor;

        cube.mesh.position.x =
          cube.basePos.x + currentScrollProgress * cube.scrollSpeedX + mouseShiftX;
        cube.mesh.position.y =
          cube.basePos.y + currentScrollProgress * cube.scrollSpeedY + floatOffset + mouseShiftY;
        cube.mesh.position.z =
          cube.basePos.z +
          Math.sin(currentScrollProgress * Math.PI + cube.phase) * 0.9 +
          (smoothVelX * 0.25 + smoothVelY * 0.25) * mouseFactor;

        cube.mesh.rotation.x =
          cube.baseRot.x +
          currentScrollProgress * cube.rotSpeed.x +
          floatRot -
          (smoothPointerY * 0.22 + smoothVelY * 0.35) * (reduceMotion ? 0 : 1);
        cube.mesh.rotation.y =
          cube.baseRot.y +
          currentScrollProgress * cube.rotSpeed.y +
          floatRot * 1.2 +
          (smoothPointerX * 0.26 + smoothVelX * 0.4) * (reduceMotion ? 0 : 1);
        cube.mesh.rotation.z =
          cube.baseRot.z +
          currentScrollProgress * cube.rotSpeed.z +
          (smoothVelX - smoothVelY) * 0.14 * (reduceMotion ? 0 : 1);
      }

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);

      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Luminous royal/cobalt blue atmospheric base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 82% at 52% 28%, rgba(56, 139, 253, 0.54) 0%, rgba(27, 68, 168, 0.74) 42%, rgba(9, 19, 54, 0.94) 88%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-65"
        style={{
          background:
            "radial-gradient(circle at 18% 72%, rgba(0, 209, 255, 0.24), transparent 48%), radial-gradient(circle at 84% 18%, rgba(59, 130, 246, 0.34), transparent 48%), radial-gradient(ellipse 75% 50% at 50% 94%, rgba(37, 99, 235, 0.22), transparent 62%)",
        }}
      />
      {/* Subtle architectural grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-55" />
      {/* 3D WebGL blue squares & cubes canvas */}
      <div ref={mountRef} className="absolute inset-0" />
    </div>
  );
}

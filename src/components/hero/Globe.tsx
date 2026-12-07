import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function Globe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 3.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const radius = 1;

    // --- Helper: convert lat/lon to 3D position ---
    const toVector3 = (lat: number, lon: number, r: number = radius): THREE.Vector3 => {
      const phi = ((90 - lat) * Math.PI) / 180;
      const theta = (lon * Math.PI) / 180;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      return new THREE.Vector3(x, y, z);
    };

    // --- Country data with exact lat/lon coordinates ---
    interface Country {
      name: string;
      lat: number;
      lon: number;
    }

    const countries: Country[] = [
      { name: "New York (US)", lat: 40.7128, lon: -74.006 },
      { name: "London", lat: 51.5074, lon: -0.1278 },
      { name: "Tokyo", lat: 35.6895, lon: 139.6917 },
      { name: "Mumbai", lat: 19.076, lon: 72.8777 },
      { name: "Shanghai", lat: 31.2304, lon: 121.4737 },
      { name: "Moscow", lat: 55.7558, lon: 37.6173 },
      { name: "Dubai", lat: 25.2048, lon: 55.2708 },
      { name: "Singapore", lat: 1.3521, lon: 103.8198 },
      { name: "San Francisco", lat: 37.7749, lon: -122.4194 },
      { name: "Berlin", lat: 52.52, lon: 13.405 },
      { name: "Delhi", lat: -13.7041, lon: -60.1025 },
      { name: "Seoul", lat: 37.5665, lon: 126.978 },
    ];

    // --- Network connections between countries ---
    interface Connection {
      from: string;
      to: string;
      bandwidth?: "high" | "medium" | "low";
    }

    const connections: Connection[] = [
      { from: "Delhi", to: "London", bandwidth: "high" },
      { from: "New York (US)", to: "San Francisco", bandwidth: "high" },

      { from: "London", to: "Moscow", bandwidth: "medium" },
      { from: "London", to: "Dubai", bandwidth: "medium" },
      { from: "Tokyo", to: "Delhi", bandwidth: "high" },
      { from: "Tokyo", to: "Seoul", bandwidth: "high" },
      { from: "Shanghai", to: "Singapore", bandwidth: "high" },
      { from: "Shanghai", to: "Delhi", bandwidth: "medium" },
      { from: "Mumbai", to: "Dubai", bandwidth: "high" },
      { from: "Mumbai", to: "Singapore", bandwidth: "medium" },
      { from: "Moscow", to: "Berlin", bandwidth: "medium" },
      { from: "Delhi", to: "Tokyo", bandwidth: "high" },
      { from: "Delhi", to: "Moscow", bandwidth: "medium" },
      { from: "Delhi", to: "Dubai", bandwidth: "medium" },
      { from: "Delhi", to: "Delhi", bandwidth: "high" },
      { from: "Delhi", to: "Seoul", bandwidth: "high" },
      { from: "Delhi", to: "Singapore", bandwidth: "high" },
      { from: "Delhi", to: "Delhi", bandwidth: "medium" },
      { from: "Delhi", to: "Dubai", bandwidth: "high" },
      { from: "Delhi", to: "Singapore", bandwidth: "medium" },
      { from: "Delhi", to: "Berlin", bandwidth: "medium" },
      { from: "Delhi", to: "Dubai", bandwidth: "medium" },
    ];

    // Map country name to position
    const countryMap = new Map<string, THREE.Vector3>();
    countries.forEach((country) => {
      countryMap.set(country.name, toVector3(country.lat, country.lon));
    });

    const getConnectionColor = (bandwidth?: string): number => {
      switch (bandwidth) {
        case "high":
          return 0x3b82f6;
        case "medium":
          return 0x60a5fa;
        case "low":
          return 0x93c5fd;
        default:
          return 0x6cb6ff;
      }
    };

    // --- 1. Draw curved connection lines ---
    const connectionGroup = new THREE.Group();
    globeGroup.add(connectionGroup);

    const createCurveLine = (
      start: THREE.Vector3,
      end: THREE.Vector3,
      color: number,
      opacity: number = 0.7,
    ) => {
      const midDir = start.clone().add(end).normalize();
      const distance = start.distanceTo(end);
      const arcHeight = 0.5 + distance * 0.3;
      const control = midDir.multiplyScalar(radius + arcHeight);

      const curve = new THREE.QuadraticBezierCurve3(start, control, end);
      const points = curve.getPoints(50);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);

      const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      const curveObject = new THREE.Line(geometry, material);
      connectionGroup.add(curveObject);
    };

    connections.forEach((conn) => {
      const fromPos = countryMap.get(conn.from);
      const toPos = countryMap.get(conn.to);
      if (fromPos && toPos) {
        const color = getConnectionColor(conn.bandwidth);
        createCurveLine(fromPos, toPos, color, 0.6);
      }
    });

    // --- 2. Add glowing nodes at each country location ---
    const nodeGroup = new THREE.Group();
    globeGroup.add(nodeGroup);

    const addNode = (position: THREE.Vector3, color: number = 0x88aaff, size: number = 0.02) => {
      const sphereGeo = new THREE.SphereGeometry(size, 16, 16);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.4,
        metalness: 0.1,
        roughness: 0.3,
      });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      sphere.position.copy(position);
      nodeGroup.add(sphere);

      // Glow halo
      const haloGeo = new THREE.SphereGeometry(size * 2.2, 16, 16);
      const haloMat = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(position);
      nodeGroup.add(halo);
    };

    countries.forEach((country) => {
      const pos = countryMap.get(country.name);
      if (pos) {
        let nodeColor = 0x3b82f6;
        if (
          country.name.includes("New York") ||
          country.name.includes("London") ||
          country.name.includes("Tokyo")
        ) {
          nodeColor = 0x2563eb;
        } else if (country.name.includes("Mumbai") || country.name.includes("Delhi")) {
          nodeColor = 0x0ea5e9;
          addNode(pos, nodeColor, 0.022);
          return;
        }
        addNode(pos, nodeColor, 0.018);
      }
    });

    // --- 3. Pulsing particle flow along connections ---
    const particlesGroup = new THREE.Group();
    scene.add(particlesGroup);

    interface ParticleFlow {
      connection: Connection;
      progress: number;
      speed: number;
      mesh: THREE.Mesh | null;
    }

    const flows: ParticleFlow[] = [];
    const particleSphereGeo = new THREE.SphereGeometry(0.008, 8, 8);

    connections.forEach((conn) => {
      const fromPos = countryMap.get(conn.from);
      const toPos = countryMap.get(conn.to);
      if (fromPos && toPos) {
        const midDir = fromPos.clone().add(toPos).normalize();
        const distance = fromPos.distanceTo(toPos);
        const arcHeight = 0.5 + distance * 0.3;
        const control = midDir.multiplyScalar(radius + arcHeight);

        const curve = new THREE.QuadraticBezierCurve3(fromPos, control, toPos);

        const colorVal = getConnectionColor(conn.bandwidth);
        const material = new THREE.MeshStandardMaterial({
          color: colorVal,
          emissive: colorVal,
          emissiveIntensity: 0.8,
        });

        const mesh = new THREE.Mesh(particleSphereGeo, material);
        mesh.userData = { curve, color: colorVal };
        particlesGroup.add(mesh);

        flows.push({
          connection: conn,
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.003,
          mesh,
        });
      }
    });

    // --- Earth texture (world-map.jpg) ---
    const tryAddEarthTexture = () => {
      const loader = new THREE.TextureLoader();
      loader.load(
        "/world-map.jpg",
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          // Full-brightness map layer — vivid continents
          const mat = new THREE.MeshBasicMaterial({
            map: tex,
            transparent: false,
            opacity: 1.0,
            depthWrite: true,
          });
          const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.999, 64, 48), mat);
          mesh.renderOrder = 0;
          globeGroup.add(mesh);
          // No dark overlay — keep the map bright and vivid
        },
        undefined,
        () => {
          // Fallback: subtle procedural shading
          const size = 1024;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size / 2;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
            grad.addColorStop(0, "#212121");
            grad.addColorStop(0.5, "#cfe8ff04");
            grad.addColorStop(1, "#0b2233");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < image.data.length; i += 4) {
              const n = (Math.random() - 0.5) * 12;
              image.data[i] = Math.min(255, Math.max(0, image.data[i] + n));
              image.data[i + 1] = Math.min(255, Math.max(0, image.data[i + 1] + n));
              image.data[i + 2] = Math.min(255, Math.max(0, image.data[i + 2] + n));
            }
            ctx.putImageData(image, 0, 0);
            const canvasTex = new THREE.CanvasTexture(canvas);
            const mat = new THREE.MeshBasicMaterial({
              map: canvasTex,
              transparent: true,
              opacity: 0.18,
              depthWrite: false,
            });
            const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.999, 64, 48), mat);
            mesh.renderOrder = 0;
            globeGroup.add(mesh);
          }
        },
      );
    };
    tryAddEarthTexture();

    // --- Lat/lon grid lines ---
    const mapGroup = new THREE.Group();
    globeGroup.add(mapGroup);

    const arcMat = new THREE.LineBasicMaterial({
      color: 0x6cb6ff,
      transparent: true,
      opacity: 0.2,
    });

    const addLatLine = (latDeg: number) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 180; i++) {
        const theta = (i / 180) * 2 * Math.PI - Math.PI;
        const lat = (latDeg * Math.PI) / 180;
        const x = radius * Math.cos(lat) * Math.sin(theta);
        const y = radius * Math.sin(lat);
        const z = radius * Math.cos(lat) * Math.cos(theta);
        points.push(new THREE.Vector3(x, y, z));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      mapGroup.add(new THREE.Line(geo, arcMat));
    };

    const addLonLine = (lonDeg: number) => {
      const points: THREE.Vector3[] = [];
      const lon = (lonDeg * Math.PI) / 180;
      for (let i = 0; i <= 120; i++) {
        const lat = ((i / 120) * 180 - 90) * (Math.PI / 180);
        const x = radius * Math.cos(lat) * Math.sin(lon);
        const y = radius * Math.sin(lat);
        const z = radius * Math.cos(lat) * Math.cos(lon);
        points.push(new THREE.Vector3(x, y, z));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      mapGroup.add(new THREE.Line(geo, arcMat));
    };

    for (let lat = -60; lat <= 60; lat += 20) addLatLine(lat);
    for (let lon = -180; lon <= 180; lon += 30) addLonLine(lon);

    // Subtle wireframe sphere
    const wireGeo = new THREE.SphereGeometry(radius * 0.998, 48, 32);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.03,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // Ambient star field
    const starGeo = new THREE.BufferGeometry();
    const starPositions: number[] = [];
    for (let i = 0; i < 800; i++) {
      const r = 3.5 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
      );
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.006,
      transparent: true,
      opacity: 0.35,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.25;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.2;
    };
    window.addEventListener("mousemove", onMove);

    // Lights — boosted for bright map appearance
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);
    const backLight = new THREE.DirectionalLight(0xffffff, 1.0);
    backLight.position.set(0, 0, 2);
    scene.add(backLight);
    const fillLight = new THREE.PointLight(0xffffff, 0.8);
    fillLight.position.set(1, 1, 1);
    scene.add(fillLight);

    let raf = 0;
    const animate = () => {
      // Update particle flows
      flows.forEach((flow) => {
        if (flow.mesh && flow.mesh.userData.curve) {
          flow.progress += flow.speed;
          if (flow.progress > 1) flow.progress = 0;

          const point = flow.mesh.userData.curve.getPoint(flow.progress);
          flow.mesh.position.copy(point);

          const intensity = 0.5 + Math.sin(Date.now() * 0.005 + flow.progress * 20) * 0.5;
          if (flow.mesh.material) {
            (flow.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = intensity * 0.8;
          }
        }
      });

      // Rotation with mouse influence
      globeGroup.rotation.y += 0.0012;
      globeGroup.rotation.x += (mouseY * 0.015 - globeGroup.rotation.x) * 0.04;
      globeGroup.rotation.z += (mouseX * 0.01 - globeGroup.rotation.z) * 0.03;

      // Keep particles attached to globeGroup
      if (particlesGroup.parent !== globeGroup) {
        globeGroup.add(particlesGroup);
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [isMounted]);

  return <div ref={mountRef} className="absolute inset-0" />;
}

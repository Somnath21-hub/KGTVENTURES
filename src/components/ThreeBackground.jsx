import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Architectural Three.js + GSAP 3D background for KGT Ventures.
 * Renders an undulating 3D obsidian silk-ribbon surface catching warm gold studio lighting,
 * overlaid with a delicate gold topographic contour wireframe that responds to scroll and pointer.
 */
export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let camera;
    let animationFrameId = null;
    const disposables = [];

    try {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0f0f10, 0.052);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const isDesktop = width >= 1024;

      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 1.4, 9.2);
      camera.lookAt(0, -0.2, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: isDesktop,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isDesktop ? 2 : 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Studio lighting for obsidian wave & gold highlights
      const ambientLight = new THREE.AmbientLight(0xfdfcf8, 0.55);
      scene.add(ambientLight);

      const goldKeyLight = new THREE.DirectionalLight(0xd4af37, 3.4);
      goldKeyLight.position.set(5, 6, 4);
      scene.add(goldKeyLight);

      const warmRimLight = new THREE.PointLight(0xfdfcf8, 22, 30);
      warmRimLight.position.set(-4, 3.5, 5);
      scene.add(warmRimLight);

      const bronzeUnderLight = new THREE.PointLight(0xd4af37, 16, 26);
      bronzeUnderLight.position.set(3, -2.5, 4);
      scene.add(bronzeUnderLight);

      // Sculpted 3D Obsidian Silk / Architectural Topographic Wave
      const segX = isDesktop ? 64 : 40;
      const segY = isDesktop ? 40 : 28;
      const planeGeo = new THREE.PlaneGeometry(22, 13, segX, segY);
      const posAttr = planeGeo.attributes.position;
      const basePositions = new Float32Array(posAttr.array.length);
      basePositions.set(posAttr.array);

      const silkMat = new THREE.MeshStandardMaterial({
        color: 0x18181c,
        metalness: 0.78,
        roughness: 0.28,
        side: THREE.DoubleSide,
      });
      const silkMesh = new THREE.Mesh(planeGeo, silkMat);
      silkMesh.rotation.x = -Math.PI / 2.65;
      silkMesh.position.set(0, -1.55, -1.2);
      scene.add(silkMesh);
      disposables.push(planeGeo, silkMat);

      // Fine gold contour wireframe layered just above the silk mesh
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xd4af37,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });
      const wireMesh = new THREE.Mesh(planeGeo, wireMat);
      wireMesh.position.copy(silkMesh.position);
      wireMesh.position.y += 0.015;
      wireMesh.rotation.copy(silkMesh.rotation);
      scene.add(wireMesh);
      disposables.push(wireMat);

      const updateWave = (time) => {
        const arr = posAttr.array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const wave1 = Math.sin(bx * 0.45 + time * 0.55) * 0.42;
          const wave2 = Math.cos(by * 0.55 - time * 0.42) * 0.28;
          const wave3 = Math.sin((bx + by) * 0.3 + time * 0.3) * 0.18;
          arr[i + 2] = wave1 + wave2 + wave3;
        }
        posAttr.needsUpdate = true;
        planeGeo.computeVertexNormals();
      };

      updateWave(0.8);

      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
      const handlePointerMove = (e) => {
        if (prefersReducedMotion) return;
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      // GSAP ScrollTrigger camera depth choreography
      const gsapCtx = gsap.context(() => {
        if (prefersReducedMotion) return;

        gsap.to(camera.position, {
          y: 2.15,
          z: 10.6,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5,
          },
        });
      });

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        const elapsed = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          pointer.x += (pointer.targetX - pointer.x) * 0.045;
          pointer.y += (pointer.targetY - pointer.y) * 0.045;

          updateWave(elapsed);

          camera.position.x = pointer.x * 0.3;
          camera.lookAt(0, -0.2, 0);
        }

        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          animationFrameId = window.requestAnimationFrame(animate);
        }
      };

      animate();

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
        }
        gsapCtx.revert();
        disposables.forEach((item) => item.dispose?.());
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}

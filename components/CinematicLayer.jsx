"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./CinematicLayer.module.css";

function createBokehTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  const center = size / 2;
  const gradient = context.createRadialGradient(center, center, 0, center, center, center);

  gradient.addColorStop(0, "rgba(255,255,255,0.92)");
  gradient.addColorStop(0.18, "rgba(255,238,214,0.58)");
  gradient.addColorStop(0.5, "rgba(255,176,92,0.18)");
  gradient.addColorStop(1, "rgba(255,130,48,0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  return texture;
}

export default function CinematicLayer() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });

    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = styles.canvas;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const texture = createBokehTexture();
    const width = mount.clientWidth || window.innerWidth;
    const isSmallViewport = width < 768 || window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particleCount = reduceMotion ? 90 : isSmallViewport ? 110 : 190;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);
    const amplitudes = new Float32Array(particleCount);

    const warm = new THREE.Color("#ff8a3d");
    const white = new THREE.Color("#fff1dd");
    const ember = new THREE.Color("#ff4d1f");

    for (let index = 0; index < particleCount; index += 1) {
      const stride = index * 3;
      const horizontalSpread = isSmallViewport ? 10 : 15;
      const verticalSpread = isSmallViewport ? 8 : 9.5;

      basePositions[stride] = THREE.MathUtils.randFloatSpread(horizontalSpread);
      basePositions[stride + 1] = THREE.MathUtils.randFloatSpread(verticalSpread);
      basePositions[stride + 2] = THREE.MathUtils.randFloat(-5.8, 3.4);

      positions[stride] = basePositions[stride];
      positions[stride + 1] = basePositions[stride + 1];
      positions[stride + 2] = basePositions[stride + 2];

      const color = warm.clone().lerp(white, Math.random() * 0.62);

      if (Math.random() > 0.82) {
        color.lerp(ember, 0.35);
      }

      color.multiplyScalar(THREE.MathUtils.randFloat(0.54, 1.18));
      colors[stride] = color.r;
      colors[stride + 1] = color.g;
      colors[stride + 2] = color.b;

      sizes[index] = THREE.MathUtils.randFloat(
        isSmallViewport ? 20 : 24,
        isSmallViewport ? 74 : 118,
      );
      phases[index] = Math.random() * Math.PI * 2;
      speeds[index] = THREE.MathUtils.randFloat(0.16, 0.42);
      amplitudes[index] = THREE.MathUtils.randFloat(0.06, 0.34);
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uOpacity: { value: isSmallViewport ? 0.3 : 0.38 },
        uPixelRatio: { value: 1 },
        uTexture: { value: texture },
      },
      vertexShader: `
        attribute vec3 color;
        attribute float aSize;

        varying vec3 vColor;

        uniform float uPixelRatio;

        void main() {
          vColor = color;

          vec4 modelViewPosition = modelViewMatrix * vec4(position, 1.0);
          float depthScale = 1.0 / max(0.46, -modelViewPosition.z * 0.18);

          gl_PointSize = aSize * depthScale * uPixelRatio;
          gl_Position = projectionMatrix * modelViewPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;

        uniform float uOpacity;
        uniform sampler2D uTexture;

        void main() {
          vec4 sprite = texture2D(uTexture, gl_PointCoord);
          float alpha = sprite.a * uOpacity;

          gl_FragColor = vec4(vColor * sprite.rgb, alpha);
        }
      `,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const bounds = { left: 0, top: 0, width: 1, height: 1 };
    const clock = new THREE.Clock();
    let animationFrame = 0;
    let resizeFrame = 0;
    let lastFrameTime = 0;
    let isActive = true;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const updateBounds = () => {
      const rect = mount.getBoundingClientRect();
      bounds.left = rect.left;
      bounds.top = rect.top;
      bounds.width = rect.width || 1;
      bounds.height = rect.height || 1;
    };

    const resize = () => {
      updateBounds();
      const nextWidth = mount.clientWidth || window.innerWidth;
      const nextHeight = mount.clientHeight || window.innerHeight;
      const nextRatio = Math.min(window.devicePixelRatio || 1, nextWidth < 768 ? 1 : 1.35);

      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(nextRatio);
      renderer.setSize(nextWidth, nextHeight, false);
      material.uniforms.uPixelRatio.value = nextRatio;
    };

    const scheduleResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resize);
    };

    const handlePointerMove = (event) => {
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.y = -((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };

    const renderFrame = () => {
      if (!isActive || !isVisible || !isPageVisible) {
        return;
      }

      const elapsed = clock.getElapsedTime();
      const positionAttribute = geometry.getAttribute("position");
      const positionArray = positionAttribute.array;

      if (!reduceMotion) {
        for (let index = 0; index < particleCount; index += 1) {
          const stride = index * 3;
          const phase = phases[index];
          const speed = speeds[index];
          const amplitude = amplitudes[index];

          positionArray[stride] =
            basePositions[stride] + Math.sin(elapsed * speed * 0.72 + phase * 1.7) * amplitude;
          positionArray[stride + 1] =
            basePositions[stride + 1] + Math.sin(elapsed * speed + phase) * amplitude * 1.6;
          positionArray[stride + 2] =
            basePositions[stride + 2] + Math.cos(elapsed * speed * 0.55 + phase) * amplitude;
        }

        positionAttribute.needsUpdate = true;

        particles.rotation.y = Math.sin(elapsed * 0.08) * 0.032;
        particles.rotation.z = Math.sin(elapsed * 0.05) * 0.015;

        camera.position.x += (pointer.x * 0.54 - camera.position.x) * 0.04;
        camera.position.y += (pointer.y * 0.28 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
    };

    const render = (frameTime = 0) => {
      if (!isActive || !isVisible || !isPageVisible || reduceMotion) {
        animationFrame = 0;
        return;
      }

      if (frameTime - lastFrameTime >= 33) {
        lastFrameTime = frameTime;
        renderFrame();
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!isActive || !isVisible || !isPageVisible || animationFrame) {
        return;
      }

      clock.getDelta();

      if (reduceMotion) {
        renderFrame();
        return;
      }

      animationFrame = window.requestAnimationFrame(render);
    };

    const stopLoop = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;

      if (!isPageVisible) {
        stopLoop();
        return;
      }

      startLoop();
    };

    resize();
    renderFrame();
    startLoop();

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio > 0.03;

        if (isVisible) {
          startLoop();
          return;
        }

        stopLoop();
      },
      { threshold: [0, 0.03] },
    );

    visibilityObserver.observe(mount);

    window.addEventListener("resize", scheduleResize);

    if (!isSmallViewport && !reduceMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isActive = false;
      stopLoop();
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", scheduleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      visibilityObserver.disconnect();

      scene.remove(particles);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={styles.layer} aria-hidden="true" />;
}

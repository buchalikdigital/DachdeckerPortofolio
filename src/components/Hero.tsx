"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const mount = mountRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Fog
    scene.fog = new THREE.FogExp2(0x1a1d1e, 0.08);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const copperLight = new THREE.PointLight(0xb87333, 3, 10);
    copperLight.position.set(2, 2, 2);
    scene.add(copperLight);

    const blueLight = new THREE.PointLight(0x2d3436, 1, 8);
    blueLight.position.set(-3, -1, 1);
    scene.add(blueLight);

    // Floating roof tiles (rectangular prisms)
    const tiles: { mesh: THREE.Mesh; speed: number; rotSpeed: THREE.Vector3; offset: number }[] = [];
    const tileGeo = new THREE.BoxGeometry(0.6, 0.08, 0.4);

    for (let i = 0; i < 28; i++) {
      const shade = 0.3 + Math.random() * 0.5;
      const isCopper = Math.random() > 0.5;
      const mat = new THREE.MeshPhysicalMaterial({
        color: isCopper ? 0xb87333 : 0x3d4446,
        metalness: isCopper ? 0.9 : 0.3,
        roughness: isCopper ? 0.2 : 0.7,
        opacity: 0.6 + shade * 0.3,
        transparent: true,
      });

      const tile = new THREE.Mesh(tileGeo, mat);
      tile.position.set(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6 - 1
      );
      tile.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      const speed = 0.003 + Math.random() * 0.005;
      const rotSpeed = new THREE.Vector3(
        (Math.random() - 0.5) * 0.006,
        (Math.random() - 0.5) * 0.006,
        (Math.random() - 0.5) * 0.003
      );

      tiles.push({ mesh: tile, speed, rotSpeed, offset: Math.random() * Math.PI * 2 });
      scene.add(tile);
    }

    // Particles
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xb87333,
      size: 0.03,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Resize
    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let frame = 0;
    const animate = () => {
      frame++;
      const t = frame * 0.01;

      tiles.forEach(({ mesh, speed, rotSpeed, offset }) => {
        mesh.position.y += Math.sin(t + offset) * 0.004;
        mesh.position.x += Math.cos(t * 0.5 + offset) * 0.002;
        mesh.rotation.x += rotSpeed.x;
        mesh.rotation.y += rotSpeed.y;
        mesh.rotation.z += rotSpeed.z;

        // Wrap around
        if (mesh.position.x > 8) mesh.position.x = -8;
        if (mesh.position.x < -8) mesh.position.x = 8;
        if (mesh.position.y > 6) mesh.position.y = -6;
        if (mesh.position.y < -6) mesh.position.y = 6;
      });

      particles.rotation.y = t * 0.02;
      copperLight.position.x = Math.sin(t * 0.5) * 3;
      copperLight.position.y = Math.cos(t * 0.3) * 2;

      // Smooth camera parallax
      camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.03;
      camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.03;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}

const TITLES = ["Präzision.", "Qualität.", "Vertrauen."];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((i) => (i + 1) % TITLES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-slate-950">
      {/* 3D Background */}
      <ThreeBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-slate-950/30 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-copper-500/30 bg-copper-500/10 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-copper-400 animate-pulse" />
            <span className="text-copper-400 text-xs font-inter tracking-widest uppercase">
              Dachdeckermeister seit 1987
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-6xl sm:text-7xl lg:text-8xl text-white leading-[1.05] mb-4"
          >
            Ihr Dach.{" "}
            <br />
            <span className="text-copper-gradient">
              {TITLES[titleIndex]}
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-300 text-lg lg:text-xl font-inter leading-relaxed max-w-xl mb-10"
          >
            KRONENDACH GmbH steht für erstklassige Dacharbeiten in Frankfurt und der gesamten Rhein-Main-Region.
            Über 1.200 abgeschlossene Projekte sprechen für sich.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => scrollTo("#kontakt")}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-copper-500 hover:bg-copper-400 text-white font-inter font-semibold text-base transition-all duration-300 hover:shadow-xl hover:shadow-copper-500/40 hover:scale-105"
            >
              Kostenloses Angebot
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                className="group-hover:translate-x-1 transition-transform duration-200"
              >
                <path d="M2 9H16M10 3L16 9L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => scrollTo("#projekte")}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-copper-500/50 text-white font-inter font-medium text-base transition-all duration-300 hover:bg-white/5"
            >
              Projekte ansehen
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                className="group-hover:translate-x-1 transition-transform duration-200"
              >
                <path d="M2 9H16M10 3L16 9L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-wrap gap-6 mt-14"
          >
            {["Meisterbetrieb", "TÜV-zertifiziert", "ZVDH-Mitglied"].map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-copper-500/20 flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5L4 7L8 3" stroke="#B87333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-gray-400 text-sm font-inter">{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-gray-500 text-xs font-inter tracking-widest uppercase">Scrollen</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-copper-500/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}

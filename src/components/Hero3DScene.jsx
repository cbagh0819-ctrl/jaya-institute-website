import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  GraduationCap,
  MapPin,
  Phone,
  QrCode,
  Sparkles,
  Star,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/instituteData';

export function Hero3DScene({ onOpenUpi, onApplyClick }) {
  const mountRef = useRef(null);
  const modeRef = useRef('overview'); // 'overview' | 'kiosk'
  const [viewMode, setViewMode] = useState('overview'); // 'overview' | 'kiosk'
  const [kioskReady, setKioskReady] = useState(false);
  const [kioskTab, setKioskTab] = useState('overview'); // 'overview' | 'fees'
  const [webglFailed, setWebglFailed] = useState(false);

  const enterKiosk = () => {
    modeRef.current = 'kiosk';
    setViewMode('kiosk');
  };

  const exitKiosk = () => {
    setKioskReady(false);
    modeRef.current = 'overview';
    setViewMode('overview');
  };

  useEffect(() => {
    if (viewMode === 'kiosk') {
      const timer = setTimeout(() => setKioskReady(true), 620);
      return () => clearTimeout(timer);
    }
    setKioskReady(false);
  }, [viewMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060b16, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.1, 7.8);

    // Stage Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight(0xf97316, 5.0, 15);
    orangeLight.position.set(-2.8, 2.4, 2.4);
    scene.add(orangeLight);

    const cyanLight = new THREE.PointLight(0x0ea5e9, 5.0, 15);
    cyanLight.position.set(2.8, 2.4, 2.4);
    scene.add(cyanLight);

    const interiorLight = new THREE.PointLight(0xfef3c7, 3.2, 10);
    interiorLight.position.set(0, 2.2, 0);
    scene.add(interiorLight);

    // Ground Reflection Plane
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 34),
      new THREE.MeshStandardMaterial({
        color: 0x050914,
        metalness: 0.85,
        roughness: 0.35,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.17;
    scene.add(ground);

    // Animated Kiosk Screen CanvasTexture
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 512;
    screenCanvas.height = 320;
    const sCtx = screenCanvas.getContext('2d');
    const screenTex = new THREE.CanvasTexture(screenCanvas);
    screenTex.colorSpace = THREE.SRGBColorSpace;

    const drawKioskScreen = (t) => {
      const g = sCtx.createLinearGradient(0, 0, 512, 320);
      g.addColorStop(0, '#0b1e3b');
      g.addColorStop(0.5, '#1d4ed8');
      g.addColorStop(1, '#ea580c');
      sCtx.fillStyle = g;
      sCtx.fillRect(0, 0, 512, 320);

      sCtx.strokeStyle = `rgba(56, 189, 248, ${0.45 + 0.25 * Math.sin(t * 2.5)})`;
      sCtx.lineWidth = 4;
      sCtx.beginPath();
      for (let x = 0; x <= 512; x += 16) {
        const y = 160 + Math.sin(x * 0.02 + t * 2) * 35;
        if (x === 0) sCtx.moveTo(x, y);
        else sCtx.lineTo(x, y);
      }
      sCtx.stroke();

      sCtx.fillStyle = '#ffffff';
      sCtx.font = '800 42px "Bricolage Grotesque", sans-serif';
      sCtx.textAlign = 'center';
      sCtx.fillText('JAYA INSTITUTE', 256, 145);

      sCtx.fillStyle = '#fde68a';
      sCtx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      sCtx.fillText('Tap to Explore Courses & Fees', 256, 200);
      screenTex.needsUpdate = true;
    };
    drawKioskScreen(0);

    // Load Blender-exported GLB Campus Model
    const campusRoot = new THREE.Group();
    scene.add(campusRoot);
    const clickableMeshes = [];

    const gltfLoader = new GLTFLoader();
    gltfLoader.load(
      './models/jaya-campus.glb',
      (gltf) => {
        const model = gltf.scene;
        model.traverse((child) => {
          if (!child.isMesh) return;
          if (child.name === 'KioskScreen') {
            child.material = new THREE.MeshBasicMaterial({ map: screenTex });
            clickableMeshes.push(child);
          } else if (child.name === 'KioskTabletFrame' || child.name === 'KioskBase') {
            clickableMeshes.push(child);
          }
        });
        campusRoot.add(model);
      },
      undefined,
      () => {
        // Silent fallback if GLB fails to load
      }
    );

    // Raycaster for clicking the Blender 3D Kiosk
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let mouseTargetX = 0;
    let mouseTargetY = 0;

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseTargetX = nx * 0.55;
      mouseTargetY = ny * 0.22;
    };

    const onPointerClick = (e) => {
      if (modeRef.current !== 'overview' || clickableMeshes.length === 0) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        enterKiosk();
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('click', onPointerClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Camera Fly-In / Overview Targets
    const overviewPos = new THREE.Vector3(0, 2.1, 7.8);
    const overviewLook = new THREE.Vector3(0, 1.28, 0);
    const kioskPos = new THREE.Vector3(0, 1.54, 2.08);
    const kioskLook = new THREE.Vector3(0, 0.98, 0.88);
    const currentLook = new THREE.Vector3(0, 1.28, 0);

    let animId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      drawKioskScreen(t);
      orangeLight.intensity = 4.6 + Math.sin(t * 2) * 0.6;
      cyanLight.intensity = 4.6 + Math.cos(t * 2) * 0.6;

      if (modeRef.current === 'kiosk') {
        camera.position.lerp(kioskPos, 0.065);
        currentLook.lerp(kioskLook, 0.075);
        campusRoot.rotation.y += (0 - campusRoot.rotation.y) * 0.06;
      } else {
        const targetCam = new THREE.Vector3(
          overviewPos.x + mouseTargetX * 1.15,
          overviewPos.y + mouseTargetY * 0.65,
          overviewPos.z
        );
        camera.position.lerp(targetCam, 0.06);
        currentLook.lerp(overviewLook, 0.06);
        campusRoot.rotation.y += (mouseTargetX * 0.14 - campusRoot.rotation.y) * 0.05;
      }

      camera.lookAt(currentLook);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onPointerClick);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return null;
  }

  return (
    <section className="hero-3d-stage" aria-label="Interactive 3D Campus Experience">
      {/* Giant Background Display Typography */}
      <div className="hero-3d-bg-title" aria-hidden="true">
        <span>JAYA INSTITUTE</span>
      </div>

      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="hero-3d-canvas" />

      {/* Top Overlay Badge */}
      <div className="hero-3d-top-badge">
        <span className="hero-eyebrow" style={{ marginBottom: 0 }}>
          <Sparkles size={14} />
          Est. 1991 • Sambalpur • 4.9★ (162+ Google Reviews)
        </span>
      </div>

      {/* Bottom Overview Bar */}
      <div className={`hero-3d-bottom-bar ${viewMode === 'kiosk' ? 'is-hidden' : ''}`}>
        <div className="container hero-3d-bottom-inner">
          <div className="hero-3d-info">
            <h1>
              Master <span className="highlight">Typing, Stenography</span> &amp; Tech Skills
            </h1>
            <p>
              <MapPin size={15} /> Naya Para, Sambalpur • 7:00 AM – 8:00 PM • Click the 3D Kiosk or
              Explore
            </p>
          </div>
          <div className="hero-3d-cta-group">
            <button type="button" className="btn btn-primary" onClick={enterKiosk}>
              Explore 3D Lab
              <ArrowUpRight size={18} />
            </button>
            <button type="button" className="btn btn-navy" onClick={onApplyClick}>
              <GraduationCap size={18} />
              Take Admission
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Kiosk Screen Overlay */}
      {viewMode === 'kiosk' && (
        <div className={`kiosk-overlay ${kioskReady ? 'is-visible' : ''}`}>
          <div className="kiosk-screen-card">
            <div className="kiosk-screen-header">
              <div>
                <span className="kiosk-eyebrow">INTERACTIVE 3D CAMPUS KIOSK • EST. 1991</span>
                <h2>Jaya Typewriting, Stenography &amp; Computer Institute</h2>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={exitKiosk}>
                <ArrowLeft size={16} />
                Back to 3D Campus
              </button>
            </div>

            <div className="kiosk-tabs">
              <button
                type="button"
                className={`kiosk-tab ${kioskTab === 'overview' ? 'active' : ''}`}
                onClick={() => setKioskTab('overview')}
              >
                Campus Highlights
              </button>
              <button
                type="button"
                className={`kiosk-tab ${kioskTab === 'fees' ? 'active' : ''}`}
                onClick={() => setKioskTab('fees')}
              >
                Offline &amp; Online Fees
              </button>
            </div>

            {kioskTab === 'overview' ? (
              <div className="kiosk-grid">
                <div className="kiosk-stat">
                  <Star size={20} color="#fbbf24" />
                  <strong>4.9★ Rated</strong>
                  <span>162+ Google Reviews &amp; 169 Justdial Votes</span>
                </div>
                <div className="kiosk-stat">
                  <Award size={20} color="#34d399" />
                  <strong>Since 1991</strong>
                  <span>Quality over quantity • Govt Job Skill Prep</span>
                </div>
                <div className="kiosk-stat">
                  <MapPin size={20} color="#38bdf8" />
                  <strong>Sambalpur Campus</strong>
                  <span>Naya Para Hindi High School Lane, 7 AM – 8 PM</span>
                </div>
              </div>
            ) : (
              <div className="kiosk-fees-list">
                <div><strong>Stenography &amp; Manual Typing:</strong> ₹500 – ₹750 / month</div>
                <div><strong>Canva Basic to Advance (Online):</strong> ₹1,500 • 15 Days + Certificate</div>
                <div><strong>Android App Development (Online):</strong> ₹3,000 • 1 Month + Certificate</div>
                <div><strong>Generative AI / Game Dev (Online):</strong> ₹4,500 • 3 Months + Certificate</div>
                <div><strong>Cybersecurity &amp; Ethical Hacking:</strong> ₹3,500 • 2 Months + Certificate</div>
              </div>
            )}

            <div className="kiosk-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  exitKiosk();
                  onApplyClick();
                }}
              >
                <GraduationCap size={18} />
                Book Admission Seat
              </button>
              <button
                type="button"
                className="btn btn-navy"
                onClick={() =>
                  onOpenUpi({
                    title: 'Jaya Institute Fee Payment',
                    amount: null,
                    feeLabel: 'Pay Course / Admission Fee',
                  })
                }
              >
                <QrCode size={18} />
                Pay UPI (Q525087572@ybl)
              </button>
              <a href={INSTITUTE_INFO.phoneHref} className="btn btn-whatsapp">
                <Phone size={17} />
                Call {INSTITUTE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

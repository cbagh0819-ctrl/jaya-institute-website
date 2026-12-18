import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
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
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 640;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060b16, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.15, 7.8);

    // Lights
    const ambient = new THREE.AmbientLight(0x93c5fd, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 7, 6);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight(0xf97316, 4.5, 14);
    orangeLight.position.set(-2.6, 2.4, 2.2);
    scene.add(orangeLight);

    const cyanLight = new THREE.PointLight(0x0ea5e9, 4.5, 14);
    cyanLight.position.set(2.6, 2.4, 2.2);
    scene.add(cyanLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 3.2, 12);
    emeraldLight.position.set(0, 1.6, -1.6);
    scene.add(emeraldLight);

    // Booth Group
    const booth = new THREE.Group();
    scene.add(booth);

    // Floor Platform
    const floorGeo = new THREE.BoxGeometry(5.6, 0.16, 3.8);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b162c,
      metalness: 0.65,
      roughness: 0.28,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.08;
    booth.add(floor);

    // Glowing Neon Perimeter Strip around Floor
    const neonFrameMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    const neonCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(5.66, 0.045, 0.05), neonFrameMat);
    frontStrip.position.set(0, 0.01, 1.9);
    booth.add(frontStrip);

    const leftStrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 3.84), neonCyanMat);
    leftStrip.position.set(-2.81, 0.01, 0);
    booth.add(leftStrip);

    const rightStrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 3.84), neonFrameMat);
    rightStrip.position.set(2.81, 0.01, 0);
    booth.add(rightStrip);

    // Subtle Outer Ground Reflection Plane
    const groundGeo = new THREE.PlaneGeometry(30, 30);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x050914,
      metalness: 0.85,
      roughness: 0.35,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.17;
    scene.add(ground);

    // Corner Brushed Steel Pillars
    const pillarGeo = new THREE.BoxGeometry(0.11, 2.75, 0.11);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.85,
      roughness: 0.25,
    });
    const pillarCoords = [
      [-2.74, 1.37, 1.84],
      [2.74, 1.37, 1.84],
      [-2.74, 1.37, -1.84],
      [2.74, 1.37, -1.84],
    ];
    pillarCoords.forEach(([x, y, z]) => {
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(x, y, z);
      booth.add(p);
    });

    // Translucent Tinted Glass Walls (Left & Back)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      transparent: true,
      opacity: 0.28,
      roughness: 0.12,
      metalness: 0.1,
    });
    const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.6), glassMat);
    backGlass.position.set(0, 1.32, -1.82);
    booth.add(backGlass);

    const leftGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6), glassMat);
    leftGlass.rotation.y = Math.PI / 2;
    leftGlass.position.set(-2.72, 1.32, 0);
    booth.add(leftGlass);

    // Glowing Wall Neon Ring on Left Wall (matching reference aesthetic)
    const ringGeo = new THREE.TorusGeometry(0.55, 0.035, 16, 48);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    const wallRing = new THREE.Mesh(ringGeo, ringMat);
    wallRing.rotation.y = Math.PI / 2;
    wallRing.position.set(-2.65, 1.4, 0.2);
    booth.add(wallRing);

    // Real Campus Photos Inside 3D Room (3 Illuminated Wall Frames)
    const texLoader = new THREE.TextureLoader();
    const wallPhotos = [
      { url: './images/exterior-signboard.jpg', x: -1.6, w: 1.45, h: 1.05 },
      { url: './images/ac-computer-lab.jpg', x: 0, w: 1.55, h: 1.05 },
      { url: './images/typewriting-hall.jpg', x: 1.6, w: 1.45, h: 1.05 },
    ];
    wallPhotos.forEach((item) => {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(item.w + 0.08, item.h + 0.08, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.3 })
      );
      frame.position.set(item.x, 1.55, -1.76);
      booth.add(frame);

      const tex = texLoader.load(item.url);
      tex.colorSpace = THREE.SRGBColorSpace;
      const photoMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(item.w, item.h),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      photoMesh.position.set(item.x, 1.55, -1.73);
      booth.add(photoMesh);
    });

    // Animated Top Fascia Beam with Scrolling Marquee CanvasTexture
    const marqueeCanvas = document.createElement('canvas');
    marqueeCanvas.width = 1024;
    marqueeCanvas.height = 128;
    const mCtx = marqueeCanvas.getContext('2d');
    const marqueeTex = new THREE.CanvasTexture(marqueeCanvas);
    marqueeTex.colorSpace = THREE.SRGBColorSpace;

    let marqueeOffset = 0;
    const drawMarquee = () => {
      mCtx.fillStyle = '#070f21';
      mCtx.fillRect(0, 0, 1024, 128);

      // Top & bottom neon lines
      const grad = mCtx.createLinearGradient(0, 0, 1024, 0);
      grad.addColorStop(0, '#f97316');
      grad.addColorStop(0.5, '#0ea5e9');
      grad.addColorStop(1, '#10b981');
      mCtx.fillStyle = grad;
      mCtx.fillRect(0, 0, 1024, 6);
      mCtx.fillRect(0, 122, 1024, 6);

      mCtx.font = '800 44px "Bricolage Grotesque", sans-serif';
      mCtx.fillStyle = '#ffffff';
      mCtx.textBaseline = 'middle';
      const text =
        'JAYA INSTITUTE • EST. 1991 • TYPING • STENOGRAPHY • TALLY PRIME • GENERATIVE AI • CYBERSECURITY • ';
      const textWidth = mCtx.measureText(text).width;
      const x1 = -marqueeOffset % textWidth;
      mCtx.fillText(text, x1, 66);
      mCtx.fillText(text, x1 + textWidth, 66);
      marqueeTex.needsUpdate = true;
    };
    drawMarquee();

    const fasciaMat = new THREE.MeshBasicMaterial({ map: marqueeTex });
    const frontFascia = new THREE.Mesh(new THREE.BoxGeometry(5.68, 0.42, 0.16), fasciaMat);
    frontFascia.position.set(0, 2.72, 1.84);
    booth.add(frontFascia);

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(5.68, 0.12, 3.84),
      new THREE.MeshStandardMaterial({ color: 0x091326, metalness: 0.7, roughness: 0.3 })
    );
    roof.position.set(0, 2.9, 0);
    booth.add(roof);

    // Side Desks / Chairs Accent Cubes inside Room
    const chairMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.45 });
    [
      [-1.7, 0.25, 0.35],
      [-1.25, 0.25, 0.75],
      [1.65, 0.25, 0.45],
    ].forEach(([x, y, z]) => {
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.42, 20), chairMat);
      seat.position.set(x, y, z);
      booth.add(seat);
    });

    // Central Brushed-Aluminum Interactive Kiosk / Tablet Stand
    const kioskGroup = new THREE.Group();
    kioskGroup.position.set(0.15, 0, 0.75);
    kioskGroup.rotation.y = -0.18;
    booth.add(kioskGroup);

    const kioskBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.88, 0.65),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.22 })
    );
    kioskBase.position.y = 0.44;
    kioskGroup.add(kioskBase);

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

      // Animated wave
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
      sCtx.font = '800 44px "Bricolage Grotesque", sans-serif';
      sCtx.textAlign = 'center';
      sCtx.fillText('JAYA INSTITUTE', 256, 145);

      sCtx.fillStyle = '#fde68a';
      sCtx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      sCtx.fillText('👆 Tap to Explore Courses & Fees', 256, 200);
      screenTex.needsUpdate = true;
    };
    drawKioskScreen(0);

    const tabletFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.06, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.2 })
    );
    tabletFrame.position.set(0, 0.96, 0.04);
    tabletFrame.rotation.x = 0.55;
    kioskGroup.add(tabletFrame);

    const tabletScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.08, 0.64),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    tabletScreen.position.set(0, 0.992, 0.062);
    tabletScreen.rotation.x = -Math.PI / 2 + 0.55;
    kioskGroup.add(tabletScreen);

    // Raycaster for clicking the 3D Kiosk directly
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
      if (modeRef.current !== 'overview') return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([tabletScreen, tabletFrame, kioskBase], false);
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

    // Animation Loop
    const overviewPos = new THREE.Vector3(0, 2.05, 7.6);
    const overviewLook = new THREE.Vector3(0, 1.25, 0);
    const kioskPos = new THREE.Vector3(0.05, 1.48, 1.92);
    const kioskLook = new THREE.Vector3(0.15, 0.96, 0.78);
    const currentLook = new THREE.Vector3(0, 1.25, 0);

    let animId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      marqueeOffset += 1.6;
      drawMarquee();
      drawKioskScreen(t);

      // Subtle floating glow pulse
      orangeLight.intensity = 4.2 + Math.sin(t * 2) * 0.6;
      cyanLight.intensity = 4.2 + Math.cos(t * 2) * 0.6;

      if (modeRef.current === 'kiosk') {
        camera.position.lerp(kioskPos, 0.065);
        currentLook.lerp(kioskLook, 0.075);
        booth.rotation.y += (0 - booth.rotation.y) * 0.06;
      } else {
        const targetCam = new THREE.Vector3(
          overviewPos.x + mouseTargetX * 1.15,
          overviewPos.y + mouseTargetY * 0.65,
          overviewPos.z
        );
        camera.position.lerp(targetCam, 0.06);
        currentLook.lerp(overviewLook, 0.06);
        booth.rotation.y += (mouseTargetX * 0.14 - booth.rotation.y) * 0.05;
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

      {/* Interactive Kiosk Screen Overlay (when zoomed into the 3D tablet) */}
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

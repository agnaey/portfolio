import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface WorkstationSceneProps {
  entering: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  onReady?: () => void;
}

interface KeyDef {
  x: number;
  z: number;
  w: number;
  accent?: boolean;
}

function buildMechanicalKeyboardLayout(): KeyDef[] {
  const keys: KeyDef[] = [];
  const unit = 0.082;
  const gap = 0.01;
  const rowStep = 0.084;

  // Row widths in key units (15u total width = ~1.23m scaled)
  const rows: { units: number[]; accentIdx?: number[] }[] = [
    // Row 0: Esc, 1..0, -, =, Backspace(2u)
    { units: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], accentIdx: [0] },
    // Row 1: Tab(1.5u), Q..], \(1.5u)
    { units: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5] },
    // Row 2: Caps(1.75u), A..', Enter(2.25u)
    { units: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], accentIdx: [12] },
    // Row 3: LShift(2.25u), Z../, RShift(1.75u), Up(1u)
    { units: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1] },
    // Row 4: Ctrl(1.25), Win(1.25), Alt(1.25), Space(6.25), Alt(1), Fn(1), Left(1), Down(1), Right(1)
    { units: [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1], accentIdx: [3] },
  ];

  const totalWidth = 15 * unit;
  const startZ = -((rows.length - 1) * rowStep) / 2;

  rows.forEach((row, rIdx) => {
    let cursorX = -totalWidth / 2;
    const z = startZ + rIdx * rowStep;
    row.units.forEach((u, cIdx) => {
      const w = u * unit - gap;
      const centerX = cursorX + (u * unit) / 2;
      keys.push({
        x: centerX,
        z,
        w,
        accent: row.accentIdx?.includes(cIdx),
      });
      cursorX += u * unit;
    });
  });

  return keys;
}

function createMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep futuristic OS screen background
    const grad = ctx.createLinearGradient(0, 0, 1024, 576);
    grad.addColorStop(0, '#060a13');
    grad.addColorStop(0.5, '#0b1426');
    grad.addColorStop(1, '#070b16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 576);

    // Subtle radial glow
    const glow = ctx.createRadialGradient(512, 270, 20, 512, 270, 380);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    glow.addColorStop(0.5, 'rgba(139, 92, 246, 0.1)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 576);

    // Subtle grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 576);
      ctx.stroke();
    }
    for (let y = 0; y <= 576; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Top OS status bar
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(0, 0, 1024, 38);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '600 14px monospace';
    ctx.fillText('AGNAEY_OS v2.4  //  WORKSTATION READY', 24, 24);
    ctx.fillStyle = '#34d399';
    ctx.textAlign = 'right';
    ctx.fillText('● SYS: ONLINE', 1000, 24);
    ctx.textAlign = 'center';

    // Center glass card outline
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(182, 148, 660, 270);
    ctx.fillStyle = 'rgba(10, 16, 30, 0.72)';
    ctx.fillRect(182, 148, 660, 270);

    // Name & role
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 46px sans-serif';
    ctx.fillText('AGNAEY VISWANATH', 512, 252);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '500 22px monospace';
    ctx.fillText('Python Developer | Web Developer', 512, 304);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 15px monospace';
    ctx.fillText('VIRTUAL WORKSPACE  •  CLICK ENTER TO BOOT DESKTOP', 512, 366);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createMobileScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 540;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 540, 1080);
    grad.addColorStop(0, '#070b15');
    grad.addColorStop(0.5, '#0d1830');
    grad.addColorStop(1, '#070b15');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 540, 1080);

    const glow = ctx.createRadialGradient(270, 480, 20, 270, 480, 320);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.26)');
    glow.addColorStop(0.55, 'rgba(139, 92, 246, 0.14)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 540, 1080);

    // Subtle grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 540; x += 45) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1080);
      ctx.stroke();
    }
    for (let y = 0; y <= 1080; y += 45) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(540, y);
      ctx.stroke();
    }

    // Status bar
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 18px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('AGNAEY_OS', 34, 52);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#34d399';
    ctx.fillText('5G ● 100%', 506, 52);

    // Lockscreen Clock
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 84px sans-serif';
    ctx.fillText('14:32', 270, 220);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '500 18px monospace';
    ctx.fillText('MOBILE WORKSPACE READY', 270, 260);

    // Identity Glass Card
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 360, 444, 290);
    ctx.fillStyle = 'rgba(10, 16, 30, 0.78)';
    ctx.fillRect(48, 360, 444, 290);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 34px sans-serif';
    ctx.fillText('AGNAEY VISWANATH', 270, 465);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '500 19px monospace';
    ctx.fillText('Python | Web Developer', 270, 515);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 14px monospace';
    ctx.fillText('TAP ENTER TO UNLOCK PHONE OS', 270, 585);

    // Bottom lock bar
    ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
    ctx.fillRect(190, 1026, 160, 7);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function MobilePhoneRig({
  entering,
  prefersReducedMotion,
  onReady,
}: Omit<WorkstationSceneProps, 'isMobile'>) {
  const { camera, pointer } = useThree();
  const phoneRef = useRef<THREE.Group>(null);
  const mobileTexture = useMemo(() => createMobileScreenTexture(), []);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const targetPos = useMemo(() => new THREE.Vector3(0, 0.2, 3.55), []);
  const targetLook = useMemo(() => new THREE.Vector3(0, 0.1, 0), []);
  const currentLook = useRef(new THREE.Vector3(0, 0.1, 0));

  useEffect(() => {
    onReadyRef.current?.();
  }, []);

  useEffect(() => {
    return () => {
      mobileTexture.dispose();
    };
  }, [mobileTexture]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (entering) {
      targetPos.set(0, 0.18, 1.05);
      targetLook.set(0, 0.18, 0);
    } else {
      const px = prefersReducedMotion ? 0 : pointer.x * 0.25;
      const py = prefersReducedMotion ? 0 : pointer.y * 0.15;
      targetPos.set(px, 0.2 + py, 3.55);
      targetLook.set(0, 0.1, 0);
    }

    const speed = entering ? 4.2 : 2.6;
    camera.position.lerp(targetPos, 1 - Math.exp(-speed * dt));
    currentLook.current.lerp(targetLook, 1 - Math.exp(-speed * dt));
    camera.lookAt(currentLook.current);

    if (phoneRef.current && !entering && !prefersReducedMotion) {
      const t = state.clock.elapsedTime;
      phoneRef.current.position.y = 0.18 + Math.sin(t * 1.4) * 0.04;
      phoneRef.current.rotation.y = -0.14 + Math.sin(t * 0.7) * 0.08;
      phoneRef.current.rotation.x = 0.06 + Math.cos(t * 0.55) * 0.03;
    }
  });

  return (
    <group>
      {/* Floating Flagship Smartphone */}
      <group ref={phoneRef} position={[0, 0.18, 0]} rotation={[0.06, -0.14, 0]}>
        {/* Brushed Titanium Outer Chassis */}
        <RoundedBox args={[1.06, 2.12, 0.078]} radius={0.09} smoothness={4} castShadow>
          <meshStandardMaterial color="#334155" metalness={0.92} roughness={0.2} />
        </RoundedBox>

        {/* Inner Obsidian Glass Bezel */}
        <RoundedBox args={[1.0, 2.06, 0.062]} radius={0.075} smoothness={4} position={[0, 0, 0.012]}>
          <meshStandardMaterial color="#070b13" metalness={0.45} roughness={0.14} />
        </RoundedBox>

        {/* Side Power & Volume Buttons */}
        <mesh position={[0.538, 0.24, 0]}>
          <boxGeometry args={[0.018, 0.22, 0.024]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[-0.538, 0.36, 0]}>
          <boxGeometry args={[0.018, 0.14, 0.024]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[-0.538, 0.16, 0]}>
          <boxGeometry args={[0.018, 0.14, 0.024]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.95} roughness={0.18} />
        </mesh>

        {/* Active OLED Portrait Display */}
        <mesh position={[0, 0, 0.044]}>
          <planeGeometry args={[0.93, 1.95]} />
          <meshBasicMaterial map={mobileTexture} toneMapped={false} />
        </mesh>

        {/* Dynamic Island Pill */}
        <mesh position={[0, 0.89, 0.046]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.022, 0.14, 8, 12]} />
          <meshBasicMaterial color="#030508" />
        </mesh>

        {/* Ambient Edge Aura */}
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[1.15, 2.2]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.14} />
        </mesh>
      </group>

      {/* Minimalist Magnetic Dock / Holo-Ring */}
      <group position={[0, -1.16, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.52, 0.56, 48]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[0.64, 0.72, 0.04, 40]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.28} />
        </mesh>
      </group>
    </group>
  );
}

function WorkstationRig({
  entering,
  prefersReducedMotion,
  onReady,
}: Omit<WorkstationSceneProps, 'isMobile'>) {
  const { camera, pointer } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const fan1Ref = useRef<THREE.Group>(null);
  const fan2Ref = useRef<THREE.Group>(null);
  const fan3Ref = useRef<THREE.Group>(null);
  const monitorTexture = useMemo(() => createMonitorTexture(), []);
  const keys = useMemo(() => buildMechanicalKeyboardLayout(), []);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const targetPos = useMemo(() => new THREE.Vector3(0, 1.38, 4.05), []);
  const targetLook = useMemo(() => new THREE.Vector3(0, 1.02, -0.35), []);
  const currentLook = useRef(new THREE.Vector3(0, 1.02, -0.35));

  const cableCurve = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.14, 0.33, 0.02),
      new THREE.Vector3(-0.14, 0.315, -0.18),
      new THREE.Vector3(0.08, 0.31, -0.38),
      new THREE.Vector3(0.45, 0.31, -0.58),
      new THREE.Vector3(1.15, 0.31, -0.55),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.009, 8, false);
  }, []);

  const aioTube1 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.14, -0.02),
      new THREE.Vector3(-0.14, 0.24, 0.04),
      new THREE.Vector3(-0.12, 0.32, 0.14),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.011, 8, false);
  }, []);

  const aioTube2 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.08, 0.11, 0.01),
      new THREE.Vector3(-0.15, 0.21, 0.08),
      new THREE.Vector3(-0.12, 0.32, 0.18),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.011, 8, false);
  }, []);

  useEffect(() => {
    onReadyRef.current?.();
  }, []);

  useEffect(() => {
    return () => {
      monitorTexture.dispose();
      cableCurve.dispose();
      aioTube1.dispose();
      aioTube2.dispose();
    };
  }, [monitorTexture, cableCurve, aioTube1, aioTube2]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (entering) {
      targetPos.set(0, 1.1, 0.9);
      targetLook.set(0, 1.1, -0.45);
    } else {
      const parallaxX = prefersReducedMotion ? 0 : pointer.x * 0.28;
      const parallaxY = prefersReducedMotion ? 0 : pointer.y * 0.14;
      targetPos.set(parallaxX, 1.38 + parallaxY, 4.05);
      targetLook.set(0, 1.02, -0.35);
    }

    const speed = entering ? 4.2 : 2.6;
    camera.position.lerp(targetPos, 1 - Math.exp(-speed * dt));
    currentLook.current.lerp(targetLook, 1 - Math.exp(-speed * dt));
    camera.lookAt(currentLook.current);

    if (groupRef.current && !entering && !prefersReducedMotion) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.02;
    }

    if (!prefersReducedMotion) {
      if (fan1Ref.current) fan1Ref.current.rotation.x += dt * 4.2;
      if (fan2Ref.current) fan2Ref.current.rotation.x += dt * 4.2;
      if (fan3Ref.current) fan3Ref.current.rotation.z += dt * 4.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Room floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#0d1526" roughness={0.5} metalness={0.35} />
      </mesh>

      {/* Back studio wall (visible slate-navy tone) */}
      <mesh position={[0, 2.5, -2.6]}>
        <planeGeometry args={[18, 9]} />
        <meshStandardMaterial color="#131d33" roughness={0.78} metalness={0.22} />
      </mesh>

      {/* Architectural acoustic wall slats behind desk */}
      {[-1.8, -1.35, -0.9, -0.45, 0, 0.45, 0.9, 1.35, 1.8].map((sx) => (
        <mesh key={sx} position={[sx, 1.65, -2.56]}>
          <boxGeometry args={[0.08, 3.2, 0.04]} />
          <meshStandardMaterial color="#1b2844" roughness={0.6} metalness={0.35} />
        </mesh>
      ))}

      {/* Subtle wall LED accent bar */}
      <mesh position={[0, 1.15, -2.52]}>
        <boxGeometry args={[4.4, 0.032, 0.035]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Studio Desk (rich slate-walnut contrast so black gear stands out) */}
      <mesh position={[0, 0.25, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[4.5, 0.085, 1.95]} />
        <meshStandardMaterial color="#1e293b" roughness={0.38} metalness={0.45} />
      </mesh>
      {/* Desk front beveled metallic trim */}
      <mesh position={[0, 0.25, 0.88]}>
        <boxGeometry args={[4.48, 0.022, 0.015]} />
        <meshStandardMaterial color="#64748b" roughness={0.25} metalness={0.85} />
      </mesh>
      {/* Desk legs */}
      <mesh position={[-1.98, -0.18, -0.1]}>
        <boxGeometry args={[0.09, 0.85, 1.5]} />
        <meshStandardMaterial color="#162033" roughness={0.45} metalness={0.75} />
      </mesh>
      <mesh position={[1.98, -0.18, -0.1]}>
        <boxGeometry args={[0.09, 0.85, 1.5]} />
        <meshStandardMaterial color="#162033" roughness={0.45} metalness={0.75} />
      </mesh>

      {/* Large Felt/Leather Desk Mat */}
      <mesh position={[-0.02, 0.298, 0.25]}>
        <boxGeometry args={[2.35, 0.012, 0.88]} />
        <meshStandardMaterial color="#0f172a" roughness={0.85} metalness={0.12} />
      </mesh>

      {/* Realistic Ergonomic Aluminum Monitor Stand */}
      <group position={[0, 0.295, -0.58]}>
        {/* Weighted base plate */}
        <mesh position={[0, 0.015, 0.06]}>
          <boxGeometry args={[0.68, 0.026, 0.42]} />
          <meshStandardMaterial color="#475569" roughness={0.26} metalness={0.88} />
        </mesh>
        {/* Angled aluminum riser neck */}
        <mesh position={[0, 0.4, -0.09]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.13, 0.8, 0.06]} />
          <meshStandardMaterial color="#64748b" roughness={0.22} metalness={0.9} />
        </mesh>
        {/* VESA mount hinge */}
        <mesh position={[0, 0.78, -0.02]}>
          <boxGeometry args={[0.26, 0.22, 0.08]} />
          <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.85} />
        </mesh>
      </group>

      {/* Realistic 27" Thin-Bezel Monitor */}
      <group position={[0, 1.1, -0.45]}>
        {/* Rear sculpted housing */}
        <mesh position={[0, 0, -0.035]} castShadow>
          <boxGeometry args={[2.32, 1.24, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.32} metalness={0.78} />
        </mesh>
        {/* Outer slim anodized frame */}
        <mesh castShadow>
          <boxGeometry args={[2.46, 1.38, 0.035]} />
          <meshStandardMaterial color="#1e293b" roughness={0.24} metalness={0.85} />
        </mesh>
        {/* Bottom monitor chin */}
        <mesh position={[0, -0.685, 0.012]}>
          <boxGeometry args={[2.46, 0.05, 0.04]} />
          <meshStandardMaterial color="#273449" roughness={0.28} metalness={0.85} />
        </mesh>
        {/* Tiny power indicator LED on bottom-right chin */}
        <mesh position={[1.12, -0.685, 0.034]}>
          <sphereGeometry args={[0.008, 12, 12]} />
          <meshBasicMaterial color="#34d399" />
        </mesh>
        {/* Active Screen Display */}
        <mesh position={[0, 0.015, 0.02]}>
          <planeGeometry args={[2.36, 1.28]} />
          <meshBasicMaterial map={monitorTexture} toneMapped={false} />
        </mesh>
        {/* Subtle glass sheen overlay */}
        <mesh position={[0, 0.015, 0.022]}>
          <planeGeometry args={[2.36, 1.28]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.045}
            roughness={0.08}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>
        {/* Subtle rear wall ambilight glow */}
        <mesh position={[0, 0, -0.065]}>
          <planeGeometry args={[2.28, 1.22]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.14} />
        </mesh>
      </group>

      {/* Realistic 65% Mechanical Keyboard */}
      <group position={[-0.14, 0.328, 0.25]} rotation={[0.08, 0, 0]}>
        {/* Anodized aluminum keyboard chassis */}
        <mesh castShadow>
          <boxGeometry args={[1.32, 0.036, 0.48]} />
          <meshStandardMaterial color="#1e293b" roughness={0.26} metalness={0.88} />
        </mesh>
        {/* Recessed glowing switch plate */}
        <mesh position={[0, 0.017, 0]}>
          <boxGeometry args={[1.25, 0.004, 0.43]} />
          <meshStandardMaterial
            color="#0b1322"
            emissive="#0284c7"
            emissiveIntensity={0.4}
            roughness={0.4}
          />
        </mesh>
        {/* Sculpted Raised Frame Bezels */}
        <mesh position={[0, 0.022, -0.228]}>
          <boxGeometry args={[1.32, 0.016, 0.024]} />
          <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.022, 0.228]}>
          <boxGeometry args={[1.32, 0.016, 0.024]} />
          <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.9} />
        </mesh>
        <mesh position={[-0.648, 0.022, 0]}>
          <boxGeometry args={[0.024, 0.016, 0.48]} />
          <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.9} />
        </mesh>
        <mesh position={[0.648, 0.022, 0]}>
          <boxGeometry args={[0.024, 0.016, 0.48]} />
          <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.9} />
        </mesh>

        {/* Staggered Sculpted PBT Keycaps (Esc, Tab, Shift, Enter, 6.25u Spacebar, Arrows) */}
        {keys.map((k, idx) => (
          <mesh key={idx} position={[k.x, 0.029, k.z]} castShadow>
            <boxGeometry args={[k.w, 0.022, 0.068]} />
            <meshStandardMaterial
              color={k.accent ? '#0f2942' : '#111827'}
              emissive={k.accent ? '#38bdf8' : '#0ea5e9'}
              emissiveIntensity={k.accent ? 0.28 : 0.06}
              roughness={0.48}
              metalness={0.18}
            />
          </mesh>
        ))}
      </group>

      {/* USB-C Keyboard Cable */}
      <mesh geometry={cableCurve}>
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Ergonomic Sculpted Wireless Mouse */}
      <group position={[0.76, 0.305, 0.26]}>
        {/* Sculpted shell */}
        <mesh position={[0, 0.024, 0]} scale={[1, 0.48, 1.65]} castShadow>
          <sphereGeometry args={[0.082, 24, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.28} metalness={0.65} />
        </mesh>
        {/* Metallic scroll wheel */}
        <mesh position={[0, 0.056, -0.055]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.018, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.45} metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Subtle side accent strip */}
        <mesh position={[-0.075, 0.02, 0.01]}>
          <boxGeometry args={[0.005, 0.008, 0.11]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* Realistic Tempered-Glass PC Tower (CPU) on right side of desk */}
      <group position={[1.65, 0.71, -0.22]}>
        {/* Rubberized Case Feet */}
        {[
          [-0.18, -0.41, -0.34],
          [0.18, -0.41, -0.34],
          [-0.18, -0.41, 0.34],
          [0.18, -0.41, 0.34],
        ].map((f, idx) => (
          <mesh key={idx} position={f as [number, number, number]}>
            <cylinderGeometry args={[0.03, 0.034, 0.03, 12]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}

        {/* Main gunmetal chassis (back, top, bottom, right panel) */}
        <mesh position={[0.02, 0, 0]} castShadow>
          <boxGeometry args={[0.42, 0.78, 0.86]} />
          <meshStandardMaterial color="#1a2438" roughness={0.3} metalness={0.82} />
        </mesh>

        {/* Top magnetic dust-filter mesh + front I/O */}
        <mesh position={[0, 0.392, -0.04]}>
          <boxGeometry args={[0.34, 0.01, 0.56]} />
          <meshStandardMaterial color="#0f172a" roughness={0.75} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.394, 0.35]}>
          <cylinderGeometry args={[0.014, 0.014, 0.008, 16]} />
          <meshBasicMaterial color="#34d399" />
        </mesh>

        {/* Interior dark motherboard tray backing */}
        <mesh position={[-0.192, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.76, 0.62]} />
          <meshStandardMaterial color="#090e1a" roughness={0.6} metalness={0.4} />
        </mesh>

        {/* Bottom PSU Shroud */}
        <mesh position={[-0.08, -0.29, 0]}>
          <boxGeometry args={[0.24, 0.16, 0.82]} />
          <meshStandardMaterial color="#111827" metalness={0.75} roughness={0.35} />
        </mesh>

        {/* Motherboard PCB + Silver VRM Heatsink */}
        <mesh position={[-0.04, 0.08, -0.06]}>
          <boxGeometry args={[0.02, 0.44, 0.38]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[-0.07, 0.18, -0.18]}>
          <boxGeometry args={[0.05, 0.16, 0.06]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.22} />
        </mesh>

        {/* CPU AIO Liquid Cooler Pump Block */}
        <mesh position={[-0.08, 0.12, -0.04]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 0.045, 24]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.105, 0.12, -0.04]} rotation={[0, -Math.PI / 2, 0]}>
          <ringGeometry args={[0.032, 0.042, 24]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        {/* AIO Braided Tubes */}
        <mesh geometry={aioTube1}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.3} />
        </mesh>
        <mesh geometry={aioTube2}>
          <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.3} />
        </mesh>

        {/* Dual RGB RAM Sticks */}
        {[0.06, 0.09].map((rz, idx) => (
          <mesh key={idx} position={[-0.065, 0.13, rz]}>
            <boxGeometry args={[0.03, 0.14, 0.012]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}

        {/* Horizontal Dual-Fan GPU + PCIe Power Accent */}
        <mesh position={[-0.1, -0.06, -0.02]}>
          <boxGeometry args={[0.16, 0.065, 0.44]} />
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[-0.182, -0.06, -0.02]}>
          <boxGeometry args={[0.008, 0.012, 0.36]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        {/* Rear Exhaust + Front Intake Spinning Cooling Fans */}
        <group ref={fan1Ref} position={[-0.14, 0.18, -0.32]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.08, 0.009, 10, 28]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.01, 0.14, 0.02]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.01, 0.02, 0.14]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>

        <group ref={fan2Ref} position={[-0.14, 0.18, 0.24]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.08, 0.009, 10, 28]} />
            <meshBasicMaterial color="#8b5cf6" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.01, 0.14, 0.02]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.01, 0.02, 0.14]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>

        {/* Front Mesh Intake Fan (visible from front angle) */}
        <group ref={fan3Ref} position={[0, 0.08, 0.436]}>
          <mesh>
            <torusGeometry args={[0.11, 0.01, 10, 28]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.19, 0.024, 0.01]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.024, 0.19, 0.01]} />
            <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.3} />
          </mesh>
        </group>

        {/* Clear Tempered Glass Side Panel + Frame */}
        <mesh position={[-0.215, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.78, 0.72]} />
          <meshPhysicalMaterial
            color="#101b30"
            transparent
            opacity={0.24}
            roughness={0.06}
            metalness={0.15}
            clearcoat={1}
          />
        </mesh>

        {/* Front Panel Mesh Bezel + Light Strip */}
        <mesh position={[0, 0, 0.432]}>
          <boxGeometry args={[0.38, 0.72, 0.012]} />
          <meshStandardMaterial color="#111827" roughness={0.75} metalness={0.45} />
        </mesh>
        <mesh position={[-0.17, 0, 0.44]}>
          <boxGeometry args={[0.016, 0.68, 0.008]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* Floating Holo Cube accent on left */}
      <Float
        speed={prefersReducedMotion ? 0 : 1.8}
        rotationIntensity={prefersReducedMotion ? 0 : 0.4}
        floatIntensity={prefersReducedMotion ? 0 : 0.35}
      >
        <mesh position={[-1.58, 0.65, -0.15]} rotation={[0.4, 0.6, 0]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={0.65}
            wireframe
          />
        </mesh>
      </Float>

      {/* Atmospheric Particles */}
      {!prefersReducedMotion && (
        <Sparkles
          count={70}
          scale={[6, 3.2, 4]}
          position={[0, 1.3, 0.2]}
          size={1.6}
          speed={0.25}
          opacity={0.45}
          color="#38bdf8"
        />
      )}
    </group>
  );
}

export function WorkstationScene({
  entering,
  prefersReducedMotion,
  isMobile,
  onReady,
}: WorkstationSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, isMobile ? 0.2 : 1.38, isMobile ? 3.6 : 4.05], fov: 44, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      className="h-full w-full"
    >
      <color attach="background" args={['#0c1322']} />
      <fog attach="fog" args={['#0c1322', 7, 19]} />

      {/* Studio Reflections for Metal & Glass */}
      <Environment resolution={isMobile ? 32 : 64}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="rect" intensity={2.6} color="#ffffff" position={[0, 5, -6]} scale={[12, 3, 1]} />
          <Lightformer form="rect" intensity={1.8} color="#38bdf8" position={[-5, 2, 2]} scale={[7, 2.5, 1]} />
          <Lightformer form="rect" intensity={1.4} color="#8b5cf6" position={[5, 1, 2]} scale={[7, 2.5, 1]} />
        </group>
      </Environment>

      <hemisphereLight args={['#cbd5e1', '#0f172a', 0.85]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 5, 4]} intensity={2.0} color="#f8fafc" />
      <pointLight position={[0, 1.5, 1.2]} intensity={2.2} distance={6.5} color="#38bdf8" />
      <pointLight position={[1.4, 1.1, 0.2]} intensity={1.6} distance={4.5} color="#8b5cf6" />
      <Suspense fallback={null}>
        {isMobile ? (
          <MobilePhoneRig
            entering={entering}
            prefersReducedMotion={prefersReducedMotion}
            onReady={onReady}
          />
        ) : (
          <WorkstationRig
            entering={entering}
            prefersReducedMotion={prefersReducedMotion}
            onReady={onReady}
          />
        )}
      </Suspense>
    </Canvas>
  );
}

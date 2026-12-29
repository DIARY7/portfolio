"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { robotBus, type Mood } from "@/lib/robotBus";
import { robotLines } from "@/lib/data";

/**
 * NOVA — an original hovering service droid built from primitives.
 * Follows the cursor, blinks, reacts to hovered UI (data-mood),
 * glides to a new spot for each section and talks via a speech bubble.
 */

const { damp } = THREE.MathUtils;

// Where NOVA hangs out for each section (desktop). `side` docks it to the
// left (-1) or right (+1) edge of the viewport; hero uses a fixed x instead.
const SPOTS: Record<string, { side: number; y: number; s: number; ry: number; x?: number }> = {
  hero: { side: 1, x: 2.6, y: -0.1, s: 1.15, ry: -0.35 },
  about: { side: -1, y: -0.2, s: 0.55, ry: 0.5 },
  skills: { side: 1, y: 0.4, s: 0.55, ry: -0.5 },
  experience: { side: -1, y: 0.0, s: 0.55, ry: 0.5 },
  education: { side: 1, y: 0.2, s: 0.55, ry: -0.5 },
  pro: { side: -1, y: 0.3, s: 0.55, ry: 0.5 },
  projects: { side: 1, y: 0.6, s: 0.55, ry: -0.5 },
  extras: { side: -1, y: 0.2, s: 0.55, ry: 0.5 },
  contact: { side: 1, y: -0.4, s: 0.6, ry: -0.4 },
};

const MOOD_COLOR: Record<Mood, string> = {
  idle: "#4de1ff",
  happy: "#7dffb0",
  curious: "#ffd36b",
  focus: "#ff7ad9",
};

export default function Robot() {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const normalEyes = useRef<THREE.Group>(null);
  const happyEyes = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const thruster = useRef<THREE.Mesh>(null);

  const eyeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: MOOD_COLOR.idle, toneMapped: false }),
    [],
  );
  const glowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: MOOD_COLOR.idle,
        transparent: true,
        opacity: 0.55,
        toneMapped: false,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );
  const tmpColor = useMemo(() => new THREE.Color(), []);

  const blink = useRef({ next: 2.5, until: 0 });
  const spin = useRef(0);
  const [line, setLine] = useState<string | null>(robotLines.hero);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = (text: string) => {
    setLine(text);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setLine(null), 3800);
  };

  useEffect(() => {
    hideTimer.current = setTimeout(() => setLine(null), 4500);
    const off = robotBus.subscribe((id) => {
      if (robotLines[id]) say(robotLines[id]);
    });
    return () => {
      off();
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const g = root.current;
    if (!g || !head.current || !body.current) return;

    const mobile = state.size.width < 768;
    const spot = SPOTS[robotBus.section] ?? SPOTS.hero;
    const isHero = robotBus.section === "hero";
    const ts = mobile ? (isHero ? 0.75 : 0.38) : spot.s;
    const halfW = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]).width / 2;
    const edgeX = (mobile ? 1 : spot.side) * (halfW - 0.95 * ts);
    const tx = mobile ? (isHero ? 0 : edgeX) : (spot.x ?? edgeX);
    const ty = mobile ? (isHero ? 1.4 : 1.85) : spot.y;

    // Glide to section spot with floaty bob
    g.position.x = damp(g.position.x, tx, 2.2, dt);
    g.position.y = damp(g.position.y, ty + Math.sin(t * 1.4) * 0.12, 2.2, dt);
    const s = damp(g.scale.x, ts, 2.5, dt);
    g.scale.setScalar(s);

    // Lean in the direction of travel
    const vx = tx - g.position.x;
    body.current.rotation.z = damp(body.current.rotation.z, -vx * 0.12, 4, dt);

    // Spin on click
    if (spin.current > 0) {
      const step = Math.min(spin.current, dt * 9);
      spin.current -= step;
      g.rotation.y += step;
    } else {
      g.rotation.y = damp(
        g.rotation.y % (Math.PI * 2),
        (mobile ? 0 : spot.ry) + robotBus.pointer.x * 0.25,
        3,
        dt,
      );
    }

    // Head tracks the cursor
    const px = robotBus.pointer.x;
    const py = robotBus.pointer.y;
    head.current.rotation.y = damp(head.current.rotation.y, px * 0.7, 5, dt);
    head.current.rotation.x = damp(head.current.rotation.x, -py * 0.35, 5, dt);
    if (eyes.current) {
      eyes.current.position.x = damp(eyes.current.position.x, px * 0.06, 6, dt);
      eyes.current.position.y = damp(eyes.current.position.y, py * 0.04, 6, dt);
    }

    // Blink
    const b = blink.current;
    if (t > b.next) {
      b.until = t + 0.13;
      b.next = t + 2.5 + Math.random() * 3.5;
    }
    const blinking = t < b.until;

    const mood = robotBus.mood;
    const happy = mood === "happy";
    if (normalEyes.current && happyEyes.current) {
      const ny = blinking || happy ? 0.08 : mood === "curious" ? 1.25 : 1;
      normalEyes.current.scale.y = damp(normalEyes.current.scale.y, ny, 18, dt);
      const nx = mood === "curious" ? 1.15 : mood === "focus" ? 1.25 : 1;
      normalEyes.current.scale.x = damp(normalEyes.current.scale.x, nx, 10, dt);
      normalEyes.current.visible = normalEyes.current.scale.y > 0.12;
      const hs = happy && !blinking ? 1 : 0.001;
      happyEyes.current.scale.setScalar(damp(happyEyes.current.scale.x, hs, 14, dt));
    }

    // Mood colour
    tmpColor.set(MOOD_COLOR[mood]);
    eyeMat.color.lerp(tmpColor, 1 - Math.exp(-8 * dt));
    glowMat.color.lerp(tmpColor, 1 - Math.exp(-8 * dt));

    // Arms float and wave when happy
    const wave = happy ? Math.sin(t * 10) * 0.5 : 0;
    if (armL.current && armR.current) {
      armL.current.rotation.z = damp(armL.current.rotation.z, 0.25 + Math.sin(t * 1.6) * 0.08, 4, dt);
      armR.current.rotation.z = damp(
        armR.current.rotation.z,
        -0.25 - Math.sin(t * 1.6 + 1) * 0.08 - (happy ? 1.6 + wave : 0),
        6,
        dt,
      );
      armL.current.position.y = -0.15 + Math.sin(t * 2) * 0.03;
      armR.current.position.y = -0.15 + Math.sin(t * 2 + 1.3) * 0.03;
    }

    if (halo.current) {
      halo.current.rotation.z += dt * (happy ? 2.5 : 0.6);
      halo.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.8) * 0.15;
    }
    if (thruster.current) {
      const f = 0.85 + Math.sin(t * 22) * 0.08 + Math.sin(t * 13) * 0.05;
      thruster.current.scale.set(f, 1 + (f - 0.85) * 3, f);
    }
  });

  const shell = (
    <meshPhysicalMaterial
      color="#f4f7fb"
      roughness={0.18}
      metalness={0.05}
      clearcoat={1}
      clearcoatRoughness={0.08}
    />
  );

  return (
    <group
      ref={root}
      position={[2.6, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        spin.current += Math.PI * 2;
        const quips = [
          "Wouhou ! Encore !",
          "Système en pleine forme.",
          "Tu as trouvé l'easter egg !",
          "Bip boup… recrute-le !",
        ];
        say(quips[Math.floor(Math.random() * quips.length)]);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
        robotBus.mood = "happy";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
        robotBus.mood = "idle";
      }}
    >
      <group ref={body}>
        {/* ---- Head ---- */}
        <group ref={head} position={[0, 0.95, 0]}>
          <mesh scale={[0.78, 0.6, 0.72]} castShadow>
            <sphereGeometry args={[1, 64, 64]} />
            {shell}
          </mesh>
          {/* Visor */}
          <mesh position={[0, -0.02, 0.18]} scale={[0.66, 0.42, 0.56]}>
            <sphereGeometry args={[1, 64, 64, 0, Math.PI * 2, 0, Math.PI]} />
            <meshPhysicalMaterial color="#05070d" roughness={0.05} metalness={0.6} clearcoat={1} />
          </mesh>
          {/* Antenna */}
          <mesh position={[0.32, 0.6, 0]} rotation={[0, 0, -0.35]}>
            <cylinderGeometry args={[0.012, 0.012, 0.32, 8]} />
            <meshStandardMaterial color="#9aa7b8" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0.38, 0.76, 0]} material={eyeMat}>
            <sphereGeometry args={[0.04, 16, 16]} />
          </mesh>
          {/* Eyes */}
          <group ref={eyes} position={[0, 0, 0.75]}>
            <group ref={normalEyes}>
              {[-0.2, 0.2].map((x) => (
                <mesh key={x} position={[x, 0, 0]} material={eyeMat} rotation={[0, 0, x > 0 ? 0.12 : -0.12]}>
                  <capsuleGeometry args={[0.055, 0.1, 6, 16]} />
                </mesh>
              ))}
            </group>
            <group ref={happyEyes} scale={0.001}>
              {[-0.2, 0.2].map((x) => (
                <mesh key={x} position={[x, -0.03, 0]} material={eyeMat}>
                  <torusGeometry args={[0.08, 0.022, 8, 24, Math.PI]} />
                </mesh>
              ))}
            </group>
          </group>
          {/* Halo ring */}
          <mesh ref={halo} position={[0, 0.05, 0]} material={glowMat}>
            <torusGeometry args={[0.98, 0.008, 8, 96]} />
          </mesh>
        </group>

        {/* ---- Neck joint ---- */}
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.14, 0.2, 0.1, 32]} />
          <meshStandardMaterial color="#1a2230" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* ---- Torso (teardrop) ---- */}
        <mesh position={[0, -0.25, 0]} scale={[0.62, 0.72, 0.6]} castShadow>
          <sphereGeometry args={[1, 64, 64]} />
          {shell}
        </mesh>
        {/* Waist band */}
        <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.615, 0.018, 12, 96]} />
          <meshStandardMaterial color="#1a2230" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Chest core */}
        <mesh position={[0, -0.05, 0.56]} material={eyeMat}>
          <circleGeometry args={[0.07, 32]} />
        </mesh>
        <mesh position={[0, -0.05, 0.555]}>
          <ringGeometry args={[0.085, 0.11, 6]} />
          <meshStandardMaterial color="#1a2230" metalness={0.8} roughness={0.3} />
        </mesh>
        <pointLight position={[0, -0.05, 0.8]} intensity={1.2} distance={2} color="#4de1ff" />

        {/* Tapered tail */}
        <mesh position={[0, -0.95, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.32, 0.5, 48, 1, true]} />
          {shell}
        </mesh>
        {/* Thruster */}
        <mesh ref={thruster} position={[0, -1.32, 0]} rotation={[Math.PI, 0, 0]} material={glowMat}>
          <coneGeometry args={[0.13, 0.42, 24, 1, true]} />
        </mesh>

        {/* ---- Floating arms (fins) ---- */}
        {[
          { ref: armL, x: -0.78 },
          { ref: armR, x: 0.78 },
        ].map(({ ref, x }) => (
          <group key={x} ref={ref} position={[x, -0.15, 0]}>
            <mesh position={[0, -0.25, 0]} scale={[0.12, 0.42, 0.18]} castShadow>
              <sphereGeometry args={[1, 32, 32]} />
              {shell}
            </mesh>
          </group>
        ))}
      </group>

      {/* Kept mounted: unmounting drei's <Html> races with React's DOM cleanup. */}
      <Html position={[0, 2.1, 0]} center distanceFactor={7} zIndexRange={[20, 0]}>
        <div className="nova-bubble" key={line ?? "off"}>
          {line}
        </div>
      </Html>
    </group>
  );
}

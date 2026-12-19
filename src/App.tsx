import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  TRAVELER_MAX_X,
  TRAVELER_MIN_X,
  WORLD_WIDTH,
  ZONES,
  type ZoneDef,
  type ZoneId,
} from './data/worldData';
import { sfx } from './audio/sfx';
import { Traveler } from './components/Traveler';
import { WorldZones } from './components/WorldZones';
import { RpgHud } from './components/RpgHud';
import './styles/colosseus.css';

const WALK_SPEED = 470; // px per second along World Strip
const AUTO_WALK_SPEED = 640; // slightly brisker when jumping to a clicked Zone or ground spot

function resolveZone(x: number): ZoneDef {
  for (const zone of ZONES) {
    if (x >= zone.startX && x < zone.endX) return zone;
  }
  return ZONES[ZONES.length - 1];
}

export function App() {
  const [travelerX, setTravelerX] = useState<number>(ZONES[0].x);
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [isWalking, setIsWalking] = useState<boolean>(false);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [muted, setMuted] = useState<boolean>(false);

  // Refs for smooth 60fps requestAnimationFrame loop without re-subscribing
  const xRef = useRef<number>(ZONES[0].x);
  const targetXRef = useRef<number | null>(null);
  const heldDirsRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const facingRef = useRef<'left' | 'right'>('right');
  const walkingRef = useRef<boolean>(false);
  const worldViewportRef = useRef<HTMLDivElement | null>(null);

  const activeZone = useMemo(() => resolveZone(travelerX), [travelerX]);

  // Camera tracks Traveler smoothly, clamped to [0, WORLD_WIDTH - viewportWidth]
  const maxCameraX = Math.max(0, WORLD_WIDTH - viewportWidth);
  const cameraX = Math.max(0, Math.min(maxCameraX, travelerX - viewportWidth * 0.5));

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Keyboard controls: A/D, ArrowLeft/ArrowRight, 1-4 quick-jump
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        heldDirsRef.current.left = true;
        targetXRef.current = null;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        heldDirsRef.current.right = true;
        targetXRef.current = null;
      } else if (e.key >= '1' && e.key <= '4') {
        const zone = ZONES[Number(e.key) - 1];
        if (zone) {
          sfx.play('click');
          targetXRef.current = zone.x;
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        heldDirsRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        heldDirsRef.current.right = false;
      }
    };

    const onBlur = () => {
      heldDirsRef.current.left = false;
      heldDirsRef.current.right = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  // Mouse wheel translates vertical/horizontal scroll smoothly into horizontal world travel
  useEffect(() => {
    const el = worldViewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 2) return;
      e.preventDefault();
      const baseTarget = targetXRef.current ?? xRef.current;
      const nextTarget = Math.max(
        TRAVELER_MIN_X,
        Math.min(TRAVELER_MAX_X, baseTarget + delta * 1.8)
      );
      targetXRef.current = nextTarget;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Main 60fps World Strip movement loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let dir = 0;
      let speed = WALK_SPEED;

      if (heldDirsRef.current.left && !heldDirsRef.current.right) {
        dir = -1;
      } else if (heldDirsRef.current.right && !heldDirsRef.current.left) {
        dir = 1;
      } else if (targetXRef.current !== null) {
        const diff = targetXRef.current - xRef.current;
        if (Math.abs(diff) <= 6) {
          xRef.current = targetXRef.current;
          targetXRef.current = null;
          setTravelerX(xRef.current);
        } else {
          dir = diff > 0 ? 1 : -1;
          speed = AUTO_WALK_SPEED;
        }
      }

      if (dir !== 0) {
        let nextX = xRef.current + dir * speed * dt;
        if (targetXRef.current !== null) {
          if ((dir > 0 && nextX >= targetXRef.current) || (dir < 0 && nextX <= targetXRef.current)) {
            nextX = targetXRef.current;
            targetXRef.current = null;
          }
        }
        nextX = Math.max(TRAVELER_MIN_X, Math.min(TRAVELER_MAX_X, nextX));

        const actuallyMoved = Math.abs(nextX - xRef.current) > 0.2;
        xRef.current = nextX;
        setTravelerX(nextX);

        const nextFacing = dir < 0 ? 'left' : 'right';
        if (facingRef.current !== nextFacing) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
        if (actuallyMoved) {
          if (!walkingRef.current) {
            walkingRef.current = true;
            setIsWalking(true);
          }
          sfx.playFootstep();
        } else if (walkingRef.current) {
          walkingRef.current = false;
          setIsWalking(false);
        }
      } else if (walkingRef.current) {
        walkingRef.current = false;
        setIsWalking(false);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleJumpToZone = useCallback((zoneId: ZoneId) => {
    const targetZone = ZONES.find((z) => z.id === zoneId);
    if (!targetZone) return;
    heldDirsRef.current.left = false;
    heldDirsRef.current.right = false;
    targetXRef.current = targetZone.x;
  }, []);

  const handleStepZone = useCallback(
    (delta: -1 | 1) => {
      const idx = Math.max(0, Math.min(ZONES.length - 1, activeZone.index - 1 + delta));
      handleJumpToZone(ZONES[idx].id);
    },
    [activeZone.index, handleJumpToZone]
  );

  const handleMoveStart = useCallback((dir: -1 | 1) => {
    targetXRef.current = null;
    if (dir < 0) heldDirsRef.current.left = true;
    else heldDirsRef.current.right = true;
  }, []);

  const handleMoveStop = useCallback((dir: -1 | 1) => {
    if (dir < 0) heldDirsRef.current.left = false;
    else heldDirsRef.current.right = false;
  }, []);

  const handleGroundClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickWorldX = Math.max(
        TRAVELER_MIN_X,
        Math.min(TRAVELER_MAX_X, e.clientX - rect.left)
      );
      sfx.play('click');
      targetXRef.current = clickWorldX;
    },
    []
  );

  const handleToggleMute = useCallback(() => {
    const nextMuted = sfx.toggleMute();
    setMuted(nextMuted);
  }, []);

  return (
    <div className="colosseus-viewport" ref={worldViewportRef}>
      {/* ============================================================
          PARALLAX TWILIGHT MOUNTAIN DUSK SKY (CC0 OpenGameArt)
          ============================================================ */}
      <div className="parallax-sky" aria-hidden="true">
        <div
          className="parallax-layer layer-bg pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.06}px` }}
        />
        <div
          className="parallax-layer layer-far pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.14}px` }}
        />
        <div
          className="parallax-layer layer-mountains pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.25}px` }}
        />
        <div
          className="parallax-layer layer-trees pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.4}px` }}
        />
        <div
          className="parallax-layer layer-fg-trees pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.56}px` }}
        />
        <div className="sky-vignette" />
      </div>

      {/* ============================================================
          HORIZONTAL WORLD STRIP (4400px wide, camera-translated)
          ============================================================ */}
      <main
        className="world-strip"
        style={{
          width: `${WORLD_WIDTH}px`,
          transform: `translate3d(${-cameraX}px, 0, 0)`,
        }}
      >
        {/* Interactive Ground Road (click anywhere on ground to walk there) */}
        <div
          className="world-ground-lane"
          onClick={handleGroundClick}
          title="Click anywhere on the road to walk there"
        >
          <div className="ground-grass-edge" />
          <div className="ground-stone-path" />
          <div className="ground-subsoil" />
        </div>

        {/* All 4 Zones (Spawn, Blacksmith Forge, Quest Board, Campfire) */}
        <WorldZones activeZoneId={activeZone.id} onJumpToZone={handleJumpToZone} />

        {/* Controllable Pixel Traveler with behind-body Diamond Sword */}
        <Traveler
          x={travelerX}
          facing={facing}
          isWalking={isWalking}
          zoneLabel={activeZone.label}
        />
      </main>

      {/* ============================================================
          PERSISTENT COLOSSEUS ONLINE RPG HUD & MOVEMENT CONTROLS
          ============================================================ */}
      <RpgHud
        activeZone={activeZone}
        travelerX={travelerX}
        muted={muted}
        onToggleMute={handleToggleMute}
        onJumpToZone={handleJumpToZone}
        onMoveStart={handleMoveStart}
        onMoveStop={handleMoveStop}
        onStepZone={handleStepZone}
      />
    </div>
  );
}

export default App;

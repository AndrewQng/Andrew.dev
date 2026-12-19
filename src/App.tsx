import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  TRAVELER_MAX_X,
  TRAVELER_MIN_X,
  WORLD_TORCHES,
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

const WALK_SPEED = 490;
const AUTO_WALK_SPEED = 740;
const JUMP_VELOCITY = 590;
const GRAVITY = 1720;
const TORCH_IGNITE_DIST = 210;

// Subtle Hollow Knight drifting atmospheric spores
const ATMOSPHERE_MOTES = [
  { id: 1, left: '8%', top: '24%', delay: '0s', dur: '9s', size: 4 },
  { id: 2, left: '19%', top: '48%', delay: '1.8s', dur: '11s', size: 3 },
  { id: 3, left: '31%', top: '30%', delay: '3.2s', dur: '8.5s', size: 4 },
  { id: 4, left: '44%', top: '55%', delay: '0.7s', dur: '12s', size: 3 },
  { id: 5, left: '57%', top: '26%', delay: '4.1s', dur: '10s', size: 4 },
  { id: 6, left: '68%', top: '44%', delay: '2.4s', dur: '9.5s', size: 3 },
  { id: 7, left: '81%', top: '32%', delay: '5.0s', dur: '11.5s', size: 4 },
  { id: 8, left: '92%', top: '50%', delay: '1.1s', dur: '8.8s', size: 3 },
];

function resolveZone(x: number): ZoneDef {
  for (const zone of ZONES) {
    if (x >= zone.startX && x < zone.endX) return zone;
  }
  return ZONES[ZONES.length - 1];
}

function getZoneParkX(zone: ZoneDef, vw: number): number {
  const offsetScale = vw < 640 ? 0.66 : 1;
  return Math.round(zone.centerX + zone.parkOffset * offsetScale);
}

export function App() {
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [travelerX, setTravelerX] = useState<number>(() =>
    getZoneParkX(ZONES[0], typeof window !== 'undefined' ? window.innerWidth : 1280)
  );
  const [jumpY, setJumpY] = useState<number>(0);
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [isWalking, setIsWalking] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  // All torches start UNLIT (OFF) and ignite permanently as Traveler approaches
  const [litTorches, setLitTorches] = useState<Set<number>>(() => new Set());

  const xRef = useRef<number>(travelerX);
  const jumpYRef = useRef<number>(0);
  const jumpVyRef = useRef<number>(0);
  const targetXRef = useRef<number | null>(null);
  const heldDirsRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const facingRef = useRef<'left' | 'right'>('right');
  const walkingRef = useRef<boolean>(false);
  const litRef = useRef<Set<number>>(new Set());
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const worldViewportRef = useRef<HTMLDivElement | null>(null);

  const activeZone = useMemo(() => resolveZone(travelerX), [travelerX]);

  const maxCameraX = Math.max(0, WORLD_WIDTH - viewportWidth);
  const distToZoneCenter = Math.abs(travelerX - activeZone.centerX);
  const focusX =
    distToZoneCenter < 180
      ? travelerX + (activeZone.centerX - travelerX) * (1 - distToZoneCenter / 180) * 0.85
      : travelerX;
  const cameraX = Math.max(0, Math.min(maxCameraX, focusX - viewportWidth * 0.5));

  const triggerJump = useCallback(() => {
    if (jumpYRef.current <= 1 && jumpVyRef.current <= 0) {
      jumpVyRef.current = JUMP_VELOCITY;
      sfx.play('click', 120);
    }
  }, []);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Keyboard: A/D or Left/Right to walk, Space/W/ArrowUp to jump, 1-4 for Zones
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        heldDirsRef.current.left = true;
        targetXRef.current = null;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        heldDirsRef.current.right = true;
        targetXRef.current = null;
      } else if (e.key === ' ' || e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
        e.preventDefault();
        triggerJump();
      } else if (e.key >= '1' && e.key <= '4') {
        const zone = ZONES[Number(e.key) - 1];
        if (zone) {
          sfx.play('click');
          targetXRef.current = getZoneParkX(zone, window.innerWidth);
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
  }, [triggerJump]);

  // Smart wheel handler
  useEffect(() => {
    const el = worldViewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const panel = targetEl?.closest('.colosseus-panel') as HTMLElement | null;
      if (panel && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const canScrollDown = panel.scrollTop + panel.clientHeight < panel.scrollHeight - 2;
        const canScrollUp = panel.scrollTop > 2;
        if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) {
          return;
        }
      }

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 2) return;
      e.preventDefault();
      const baseTarget = targetXRef.current ?? xRef.current;
      const nextTarget = Math.max(
        TRAVELER_MIN_X,
        Math.min(TRAVELER_MAX_X, baseTarget + delta * 1.9)
      );
      targetXRef.current = nextTarget;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Main 60fps World Strip movement + jump gravity + proximity torch ignition loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // 1. Horizontal movement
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
          if (facingRef.current !== 'right') {
            facingRef.current = 'right';
            setFacing('right');
          }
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
          if (jumpYRef.current <= 1) {
            sfx.playFootstep();
          }
        } else if (walkingRef.current) {
          walkingRef.current = false;
          setIsWalking(false);
        }

        // Ignite unlit torches as Traveler walks close
        let ignitedAny = false;
        for (const torch of WORLD_TORCHES) {
          if (!litRef.current.has(torch.id) && Math.abs(nextX - torch.x) <= TORCH_IGNITE_DIST) {
            litRef.current.add(torch.id);
            ignitedAny = true;
          }
        }
        if (ignitedAny) {
          sfx.play('notify', 180);
          setLitTorches(new Set(litRef.current));
        }
      } else if (walkingRef.current) {
        walkingRef.current = false;
        setIsWalking(false);
      }

      // 2. Vertical Jump Physics
      if (jumpYRef.current > 0 || jumpVyRef.current > 0) {
        jumpVyRef.current -= GRAVITY * dt;
        let nextY = jumpYRef.current + jumpVyRef.current * dt;
        if (nextY <= 0) {
          nextY = 0;
          jumpVyRef.current = 0;
          sfx.playFootstep();
        }
        jumpYRef.current = nextY;
        setJumpY(nextY);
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
    targetXRef.current = getZoneParkX(targetZone, window.innerWidth);
  }, []);

  const handleMoveStart = useCallback((dir: -1 | 1) => {
    targetXRef.current = null;
    if (dir < 0) heldDirsRef.current.left = true;
    else heldDirsRef.current.right = true;
  }, []);

  const handleMoveStop = useCallback((dir: -1 | 1) => {
    if (dir < 0) heldDirsRef.current.left = false;
    else heldDirsRef.current.right = false;
  }, []);

  const handleGroundClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickWorldX = Math.max(
      TRAVELER_MIN_X,
      Math.min(TRAVELER_MAX_X, e.clientX - rect.left)
    );
    sfx.play('click');
    targetXRef.current = clickWorldX;
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        const idx = Math.max(
          0,
          Math.min(ZONES.length - 1, activeZone.index - 1 + (dx < 0 ? 1 : -1))
        );
        sfx.play('click');
        handleJumpToZone(ZONES[idx].id);
      }
    },
    [activeZone.index, handleJumpToZone]
  );

  const handleToggleMute = useCallback(() => {
    const nextMuted = sfx.toggleMute();
    setMuted(nextMuted);
  }, []);

  return (
    <div
      className="colosseus-viewport"
      ref={worldViewportRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* HOLLOW KNIGHT-INSPIRED ATMOSPHERIC PARALLAX BACKGROUND */}
      <div className="parallax-sky" aria-hidden="true">
        <div className="hk-moon-glow" />
        <div
          className="parallax-layer layer-hk-spires pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.14}px` }}
        />
        <div className="hk-mist-band mist-far" />
        <div
          className="parallax-layer layer-hk-ruins pixel-art"
          style={{ backgroundPositionX: `${-cameraX * 0.34}px` }}
        />
        <div className="hk-mist-band mist-near" />
        <div className="hk-spores">
          {ATMOSPHERE_MOTES.map((m) => (
            <span
              key={m.id}
              className="hk-spore"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: m.delay,
                animationDuration: m.dur,
              }}
            />
          ))}
        </div>
        <div className="sky-vignette" />
      </div>

      {/* HORIZONTAL WORLD STRIP */}
      <main
        className="world-strip"
        style={{
          width: `${WORLD_WIDTH}px`,
          transform: `translate3d(${-cameraX}px, 0, 0)`,
        }}
      >
        {/* Tall Side-Scroller Pixel Grass & Ancient Stone Platform */}
        <div
          className="world-ground-lane"
          onClick={handleGroundClick}
          title="Click floor to walk"
        >
          <div className="ground-grass-tiles pixel-art" />
          <div className="ground-deep-cavern" />
        </div>

        <WorldZones
          travelerX={travelerX}
          litTorches={litTorches}
          onJumpToZone={handleJumpToZone}
        />

        <Traveler
          x={travelerX}
          jumpY={jumpY}
          facing={facing}
          isWalking={isWalking}
          isAirborne={jumpY > 1}
          zoneLabel={activeZone.label}
        />
      </main>

      <RpgHud
        activeZone={activeZone}
        travelerX={travelerX}
        muted={muted}
        onToggleMute={handleToggleMute}
        onJumpToZone={handleJumpToZone}
        onMoveStart={handleMoveStart}
        onMoveStop={handleMoveStop}
        onJump={triggerJump}
      />
    </div>
  );
}

export default App;

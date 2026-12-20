interface TravelerProps {
  x: number;
  jumpY: number;
  facing: 'left' | 'right';
  isWalking: boolean;
  isAirborne: boolean;
  zoneLabel: string;
  onMoveStart: (dir: -1 | 1) => void;
  onMoveStop: (dir: -1 | 1) => void;
  onJump: () => void;
}

/**
 * Colosseus Online Traveler rendered at strict uniform 4x scale (1 art px = 4 CSS px).
 * Both Player.png (16 PPU) and DiamondSword.png (16 PPU) share exact 4x pixel ratio.
 *
 * Desktop Idle Keycap Prompts:
 *  When on desktop (>768px) AND idle (!isWalking && !isAirborne), crisp square animated
 *  pixel keycaps ([A], [D], [↑]) press up & down beside the Traveler; they disappear
 *  immediately while walking or jumping.
 */
export function Traveler({
  x,
  jumpY,
  facing,
  isWalking,
  isAirborne,
  zoneLabel,
  onMoveStart,
  onMoveStop,
  onJump,
}: TravelerProps) {
  const shadowScale = Math.max(0.42, 1 - jumpY / 240);
  const shadowOpacity = Math.max(0.24, 0.65 - jumpY / 300);
  const showIdleKeys = !isWalking && !isAirborne;

  return (
    <div
      className={`traveler ${isWalking ? 'is-walking' : 'is-idle'} ${
        isAirborne ? 'is-airborne' : ''
      } ${facing === 'left' ? 'facing-left' : 'facing-right'}`}
      style={{ left: `${x}px` }}
      aria-label={`Andrew at ${zoneLabel}`}
    >
      {/* Desktop-only square animated keycap prompts — shown ONLY while idle */}
      <div className={`desktop-idle-keys ${showIdleKeys ? 'is-visible' : 'is-hidden'}`}>
        <button
          type="button"
          className="idle-keycap keycap-left"
          aria-label="Press A to walk left"
          title="Hold A / ← to walk left"
          onPointerDown={(e) => {
            e.stopPropagation();
            onMoveStart(-1);
          }}
          onPointerUp={() => onMoveStop(-1)}
          onPointerLeave={() => onMoveStop(-1)}
          onPointerCancel={() => onMoveStop(-1)}
        >
          A
        </button>

        <button
          type="button"
          className="idle-keycap keycap-jump"
          aria-label="Press W or Space to jump"
          title="Press W / Space to jump"
          onPointerDown={(e) => {
            e.stopPropagation();
            onJump();
          }}
        >
          ▲
        </button>

        <button
          type="button"
          className="idle-keycap keycap-right"
          aria-label="Press D to walk right"
          title="Hold D / → to walk right"
          onPointerDown={(e) => {
            e.stopPropagation();
            onMoveStart(1);
          }}
          onPointerUp={() => onMoveStop(1)}
          onPointerLeave={() => onMoveStop(1)}
          onPointerCancel={() => onMoveStop(1)}
        >
          D
        </button>
      </div>

      {/* Ground shadow stays pinned on the grass floor while jumping */}
      <img
        src="./assets/colosseus/sprites/Shadow.png"
        alt=""
        className="traveler-shadow pixel-art"
        style={{
          transform: `translateX(-50%) scale(${shadowScale})`,
          opacity: shadowOpacity,
        }}
        draggable={false}
      />

      {/* Airborne jumper wrapper */}
      <div
        className="traveler-air-wrap"
        style={{ transform: `translate3d(0, ${-jumpY}px, 0)` }}
      >
        <div className="traveler-nametag">ANDREW</div>

        <div className="traveler-rig">
          {/* Diamond Sword at exact 4x pixel scale BEHIND hero body */}
          <div className="traveler-sword-anchor" aria-hidden="true">
            <img
              src="./assets/colosseus/items/DiamondSword.png"
              alt=""
              className="traveler-diamond-sword pixel-art"
              draggable={false}
            />
          </div>

          {/* Cloaked Hero sprite at exact 4x pixel scale (z-index above sword) */}
          <div className="traveler-body-clip">
            <div
              className={`traveler-body pixel-art ${
                isWalking || isAirborne ? 'anim-player-walk' : 'anim-player-idle'
              }`}
              role="img"
              aria-label="Andrew Hero carrying Diamond Sword over shoulder"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

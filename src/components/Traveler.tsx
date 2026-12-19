interface TravelerProps {
  x: number;
  jumpY: number;
  facing: 'left' | 'right';
  isWalking: boolean;
  isAirborne: boolean;
  zoneLabel: string;
}

/**
 * Colosseus Online Traveler rendered at strict uniform 4x scale (1 art px = 4 CSS px).
 * Both Player.png (16 PPU) and DiamondSword.png (16 PPU) share exact 4x pixel ratio!
 *
 * Layering:
 *  - Ground shadow stays pinned to the floor and shrinks as jumpY rises.
 *  - Diamond Sword (4x = 128x128) is layered BEHIND hero body (z-index 1 < 2)
 *    so the greatsword blade rests cleanly over the shoulder.
 */
export function Traveler({
  x,
  jumpY,
  facing,
  isWalking,
  isAirborne,
  zoneLabel,
}: TravelerProps) {
  const shadowScale = Math.max(0.42, 1 - jumpY / 240);
  const shadowOpacity = Math.max(0.24, 0.65 - jumpY / 300);

  return (
    <div
      className={`traveler ${isWalking ? 'is-walking' : 'is-idle'} ${
        isAirborne ? 'is-airborne' : ''
      } ${facing === 'left' ? 'facing-left' : 'facing-right'}`}
      style={{ left: `${x}px` }}
      aria-label={`Andrew at ${zoneLabel}`}
    >
      {/* Ground shadow stays on the grass floor while jumping */}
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

interface TravelerProps {
  x: number;
  facing: 'left' | 'right';
  isWalking: boolean;
  zoneLabel: string;
}

/**
 * The visitor-controlled pixel Traveler from Colosseus Online.
 *
 * Player.png opaque pixel bounds inside each 64x64 cell:
 *   x = 25..37 (13px), y = 15..32 (18px), bottom transparent pad = 31px.
 * Rendered at crisp 4x integer scale -> hero is 52x72px inside a tightly
 * cropped 128x110px grounded rig so boots stand flush on the cobblestone road.
 *
 * Layering (back to front):
 *  z-index 0: Ground shadow (Shadow.png) directly beneath boots
 *  z-index 1: Diamond Sword (DiamondSword.png, 2x = 64x64) BEHIND hero body,
 *             resting diagonally over the hero's shoulder
 *  z-index 2: Cloaked Hero sprite (Player.png, cropped to opaque bounds)
 */
export function Traveler({ x, facing, isWalking, zoneLabel }: TravelerProps) {
  return (
    <div
      className={`traveler ${isWalking ? 'is-walking' : 'is-idle'} ${
        facing === 'left' ? 'facing-left' : 'facing-right'
      }`}
      style={{ left: `${x}px` }}
      aria-label={`Andrew Traveler at ${zoneLabel}`}
    >
      <div className="traveler-nametag">ANDREW</div>

      <div className="traveler-rig">
        {/* Ground contact shadow right beneath boots */}
        <img
          src="./assets/colosseus/sprites/Shadow.png"
          alt=""
          className="traveler-shadow pixel-art"
          draggable={false}
        />

        {/* Diamond Sword layered BEHIND the hero body so it rests over the shoulder */}
        <div className="traveler-sword-anchor" aria-hidden="true">
          <img
            src="./assets/colosseus/items/DiamondSword.png"
            alt=""
            className="traveler-diamond-sword pixel-art"
            draggable={false}
          />
        </div>

        {/* Hero body sprite clipped tightly to opaque pixels (z-index above sword) */}
        <div className="traveler-body-clip">
          <div
            className={`traveler-body pixel-art ${
              isWalking ? 'anim-player-walk' : 'anim-player-idle'
            }`}
            role="img"
            aria-label="Colosseus Online Hero holding Diamond Sword over shoulder"
          />
        </div>
      </div>
    </div>
  );
}

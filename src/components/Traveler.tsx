interface TravelerProps {
  x: number;
  facing: 'left' | 'right';
  isWalking: boolean;
  zoneLabel: string;
}

/**
 * The visitor-controlled pixel Traveler from Colosseus Online.
 *
 * Layering (back to front):
 *  z-index 0: Ground shadow (Shadow.png)
 *  z-index 1: Diamond Sword (DiamondSword.png) — ordered BEHIND the body
 *             so the blade rests diagonally across the hero's shoulder!
 *  z-index 2: Cloaked Hero sprite (Player.png, 64x64 frames scaled 2x)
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
        {/* Ground contact shadow */}
        <img
          src="./assets/colosseus/sprites/Shadow.png"
          alt=""
          className="traveler-shadow pixel-art"
          draggable={false}
        />

        {/* Diamond Sword layered BEHIND the hero body to rest over the shoulder */}
        <div className="traveler-sword-anchor" aria-hidden="true">
          <img
            src="./assets/colosseus/items/DiamondSword.png"
            alt=""
            className="traveler-diamond-sword pixel-art"
            draggable={false}
          />
        </div>

        {/* Hero body sprite (z-index above the Diamond Sword) */}
        <div
          className={`traveler-body pixel-art ${
            isWalking ? 'anim-player-walk' : 'anim-player-idle'
          }`}
          role="img"
          aria-label="Colosseus Online Hero holding Diamond Sword over shoulder"
        />
      </div>
    </div>
  );
}

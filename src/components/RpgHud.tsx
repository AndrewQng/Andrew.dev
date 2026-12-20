import { PROFILE, ZONES, type ZoneDef, type ZoneId } from '../data/worldData';
import { sfx } from '../audio/sfx';

interface RpgHudProps {
  activeZone: ZoneDef;
  muted: boolean;
  onToggleMute: () => void;
  onJumpToZone: (zoneId: ZoneId) => void;
  onMoveStart: (dir: -1 | 1) => void;
  onMoveStop: (dir: -1 | 1) => void;
  onJump: () => void;
}

export function RpgHud({
  activeZone,
  muted,
  onToggleMute,
  onJumpToZone,
  onMoveStart,
  onMoveStop,
  onJump,
}: RpgHudProps) {
  const hpFillWidthPx = Math.round((176 * PROFILE.hp) / 100);

  return (
    <>
      {/* TOP HUD */}
      <header className="rpg-hud-top">
        <div className="hud-card hud-status-card">
          <div className="hud-portrait-slot">
            <div className="hud-portrait-sprite pixel-art" aria-hidden="true" />
          </div>

          <div className="hud-status-meta">
            <div className="hud-name-row">
              <span className="hud-player-name">{PROFILE.handle.toUpperCase()}</span>
              <span className="hud-lv-inline">LV.{PROFILE.level}</span>
            </div>

            {/* Authentic 2-layer Colosseus Online HpBar.png (202x27 frame + 176x12 crimson fill) */}
            <div className="colosseus-hp-bar" title={`HP ${PROFILE.hp}/100`}>
              <div className="colosseus-hp-trough" />
              <div
                className="colosseus-hp-fill pixel-art"
                style={{ width: `${hpFillWidthPx}px` }}
              />
              <div className="colosseus-hp-frame pixel-art" aria-hidden="true" />
              <span className="colosseus-hp-text">HP {PROFILE.hp}/100</span>
            </div>
          </div>

          <button
            type="button"
            className={`pixel-btn hud-sfx-btn hud-sfx-mobile ${muted ? 'is-muted' : ''}`}
            onMouseEnter={() => sfx.play('hover')}
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute SFX' : 'Mute SFX'}
          >
            {muted ? 'MUTE' : 'SFX'}
          </button>
        </div>

        <nav className="hud-card hud-nav-card" aria-label="World Zones">
          <div className="hud-zone-pills">
            {ZONES.map((zone) => {
              const isActive = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  className={`pixel-btn hud-zone-btn ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => sfx.play('hover')}
                  onClick={() => {
                    sfx.play('click');
                    onJumpToZone(zone.id);
                  }}
                >
                  <img src={zone.icon} alt="" className="hud-zone-icon pixel-art" />
                  <span>{zone.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={`pixel-btn hud-sfx-btn hud-sfx-desktop ${muted ? 'is-muted' : ''}`}
            onMouseEnter={() => sfx.play('hover')}
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute SFX' : 'Mute SFX'}
          >
            {muted ? 'SFX OFF' : 'SFX ON'}
          </button>
        </nav>
      </header>

      {/* MOBILE-ONLY 3-DIRECTION ARROW PAD (Hidden completely on Desktop > 768px!) */}
      <div className="mobile-arrow-dock" aria-label="Mobile movement controls">
        <div className="mobile-arrow-pad">
          <button
            type="button"
            className="mobile-arrow-key arrow-up"
            aria-label="Jump"
            onPointerDown={() => onJump()}
          >
            ▲
          </button>
          <button
            type="button"
            className="mobile-arrow-key arrow-left"
            aria-label="Move Left"
            onPointerDown={() => {
              sfx.play('click');
              onMoveStart(-1);
            }}
            onPointerUp={() => onMoveStop(-1)}
            onPointerLeave={() => onMoveStop(-1)}
            onPointerCancel={() => onMoveStop(-1)}
          >
            ◀
          </button>
          <button
            type="button"
            className="mobile-arrow-key arrow-right"
            aria-label="Move Right"
            onPointerDown={() => {
              sfx.play('click');
              onMoveStart(1);
            }}
            onPointerUp={() => onMoveStop(1)}
            onPointerLeave={() => onMoveStop(1)}
            onPointerCancel={() => onMoveStop(1)}
          >
            ▶
          </button>
        </div>
      </div>
    </>
  );
}

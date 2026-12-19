import { PROFILE, TRAVELER_MAX_X, TRAVELER_MIN_X, ZONES, type ZoneDef, type ZoneId } from '../data/worldData';
import { sfx } from '../audio/sfx';

interface RpgHudProps {
  activeZone: ZoneDef;
  travelerX: number;
  muted: boolean;
  onToggleMute: () => void;
  onJumpToZone: (zoneId: ZoneId) => void;
  onMoveStart: (dir: -1 | 1) => void;
  onMoveStop: (dir: -1 | 1) => void;
  onJump: () => void;
}

export function RpgHud({
  activeZone,
  travelerX,
  muted,
  onToggleMute,
  onJumpToZone,
  onMoveStart,
  onMoveStop,
  onJump,
}: RpgHudProps) {
  const progressPct = Math.max(
    0,
    Math.min(100, ((travelerX - TRAVELER_MIN_X) / (TRAVELER_MAX_X - TRAVELER_MIN_X)) * 100)
  );

  return (
    <>
      {/* TOP HUD: Minimal, bold, crisp */}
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

            <div className="hud-hp-wrap" title={`HP ${PROFILE.hp}/100`}>
              <div className="hud-hp-fill" style={{ width: `${PROFILE.hp}%` }} />
              <div className="hud-hp-frame pixel-art" aria-hidden="true" />
              <span className="hud-hp-label">HP {PROFILE.hp}</span>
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

      {/* BOTTOM CONTROLS DOCK embedded inside the tall cavern floor */}
      <footer className="rpg-hud-bottom">
        <div className="hud-controls-dock">
          <button
            type="button"
            className="pixel-btn move-btn move-btn-left"
            aria-label="Move Left"
            onPointerDown={() => {
              sfx.play('click');
              onMoveStart(-1);
            }}
            onPointerUp={() => onMoveStop(-1)}
            onPointerLeave={() => onMoveStop(-1)}
            onPointerCancel={() => onMoveStop(-1)}
          >
            <span className="move-arrow">◀</span>
            <span className="move-label">LEFT</span>
            <kbd className="move-kbd">A</kbd>
          </button>

          <button
            type="button"
            className="pixel-btn jump-btn"
            aria-label="Jump"
            onPointerDown={() => onJump()}
          >
            <span className="move-arrow">▲</span>
            <span className="move-label">JUMP</span>
            <kbd className="move-kbd">SPACE</kbd>
          </button>

          <div className="hud-progress-center">
            <div
              className="hud-world-track"
              role="progressbar"
              aria-valuenow={Math.round(progressPct)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="hud-world-fill" style={{ width: `${progressPct}%` }} />
              {ZONES.map((z) => {
                const pct = ((z.centerX - TRAVELER_MIN_X) / (TRAVELER_MAX_X - TRAVELER_MIN_X)) * 100;
                return (
                  <button
                    key={z.id}
                    type="button"
                    className={`hud-track-dot ${activeZone.id === z.id ? 'is-active' : ''}`}
                    style={{ left: `${pct}%` }}
                    onClick={() => {
                      sfx.play('click');
                      onJumpToZone(z.id);
                    }}
                    title={z.label}
                    aria-label={z.label}
                  />
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="pixel-btn move-btn move-btn-right"
            aria-label="Move Right"
            onPointerDown={() => {
              sfx.play('click');
              onMoveStart(1);
            }}
            onPointerUp={() => onMoveStop(1)}
            onPointerLeave={() => onMoveStop(1)}
            onPointerCancel={() => onMoveStop(1)}
          >
            <kbd className="move-kbd">D</kbd>
            <span className="move-label">RIGHT</span>
            <span className="move-arrow">▶</span>
          </button>
        </div>
      </footer>
    </>
  );
}

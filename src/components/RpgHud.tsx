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
  onStepZone: (delta: -1 | 1) => void;
}

export function RpgHud({
  activeZone,
  travelerX,
  muted,
  onToggleMute,
  onJumpToZone,
  onMoveStart,
  onMoveStop,
  onStepZone,
}: RpgHudProps) {
  const progressPct = Math.max(
    0,
    Math.min(100, ((travelerX - TRAVELER_MIN_X) / (TRAVELER_MAX_X - TRAVELER_MIN_X)) * 100)
  );

  return (
    <>
      {/* TOP HUD BAR: Responsive corner-anchored on desktop, clean 2-row bar on mobile */}
      <header className="rpg-hud-top">
        <div className="hud-card hud-status-card">
          <div className="hud-portrait-slot">
            <div className="hud-portrait-sprite pixel-art" aria-hidden="true" />
            <span className="hud-lv-pill">LV.{PROFILE.level}</span>
          </div>

          <div className="hud-status-meta">
            <div className="hud-name-row">
              <span className="hud-player-name">{PROFILE.handle.toUpperCase()}</span>
              <span className="hud-player-role">BACKEND &amp; GAME DEV</span>
            </div>

            <div className="hud-hp-wrap" title={`HP ${PROFILE.hp}/100`}>
              <div className="hud-hp-fill" style={{ width: `${PROFILE.hp}%` }} />
              <div className="hud-hp-frame pixel-art" aria-hidden="true" />
              <span className="hud-hp-label">HP {PROFILE.hp}/100</span>
            </div>
          </div>

          <button
            type="button"
            className={`pixel-btn hud-sfx-btn hud-sfx-mobile ${muted ? 'is-muted' : ''}`}
            onMouseEnter={() => sfx.play('hover')}
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute game sound effects' : 'Mute game sound effects'}
          >
            {muted ? 'SFX OFF' : 'SFX ON'}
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
                  <span className="zone-label-desktop">{zone.shortLabel}</span>
                  <span className="zone-label-mobile">{zone.mobileLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={`pixel-btn hud-sfx-btn hud-sfx-desktop ${muted ? 'is-muted' : ''}`}
            onMouseEnter={() => sfx.play('hover')}
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute game sound effects' : 'Mute game sound effects'}
            title={muted ? 'Sound OFF (click to enable)' : 'Colosseus SFX ON'}
          >
            {muted ? 'SFX: OFF' : 'SFX: ON'}
          </button>
        </nav>
      </header>

      {/* BOTTOM MOVEMENT DOCK */}
      <footer className="rpg-hud-bottom">
        <div className="hud-controls-dock">
          <button
            type="button"
            className="pixel-btn move-btn move-btn-left"
            aria-label="Move Traveler Left"
            onPointerDown={() => {
              sfx.play('click');
              onMoveStart(-1);
            }}
            onPointerUp={() => onMoveStop(-1)}
            onPointerLeave={() => onMoveStop(-1)}
            onPointerCancel={() => onMoveStop(-1)}
          >
            <span className="move-arrow">◀</span>
            <span className="move-label">MOVE LEFT</span>
            <kbd className="move-kbd">A</kbd>
          </button>

          <div className="hud-progress-center">
            <div className="hud-progress-header">
              <button
                type="button"
                className="zone-step-btn"
                onClick={() => {
                  sfx.play('click');
                  onStepZone(-1);
                }}
                disabled={activeZone.index === 1}
                aria-label="Previous Zone"
                title="Walk to previous zone"
              >
                «
              </button>
              <span className="hud-current-zone">
                ZONE {activeZone.index}/4 · <strong>{activeZone.label.toUpperCase()}</strong>
              </span>
              <button
                type="button"
                className="zone-step-btn"
                onClick={() => {
                  sfx.play('click');
                  onStepZone(1);
                }}
                disabled={activeZone.index === ZONES.length}
                aria-label="Next Zone"
                title="Walk to next zone"
              >
                »
              </button>
            </div>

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
                    title={`Walk to ${z.label}`}
                    aria-label={`Walk to ${z.label}`}
                  />
                );
              })}
            </div>
            <div className="hud-hint-text">Hold ◀ / ▶, press A / D, swipe, or tap road to walk</div>
          </div>

          <button
            type="button"
            className="pixel-btn move-btn move-btn-right"
            aria-label="Move Traveler Right"
            onPointerDown={() => {
              sfx.play('click');
              onMoveStart(1);
            }}
            onPointerUp={() => onMoveStop(1)}
            onPointerLeave={() => onMoveStop(1)}
            onPointerCancel={() => onMoveStop(1)}
          >
            <kbd className="move-kbd">D</kbd>
            <span className="move-label">MOVE RIGHT</span>
            <span className="move-arrow">▶</span>
          </button>
        </div>
      </footer>
    </>
  );
}

import { useState } from 'react';
import {
  PROFILE,
  QUEST_PROJECTS,
  SKILL_SLOTS,
  WORLD_TORCHES,
  ZONES,
  type SkillSlot,
  type ZoneId,
} from '../data/worldData';
import { sfx } from '../audio/sfx';

interface WorldZonesProps {
  travelerX: number;
  litTorches: ReadonlySet<number>;
  onJumpToZone: (zoneId: ZoneId) => void;
}

export function WorldZones({ travelerX, litTorches, onJumpToZone }: WorldZonesProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillSlot>(SKILL_SLOTS[0]);
  const [blacksmithIdx, setBlacksmithIdx] = useState(0);
  const [anvilSpark, setAnvilSpark] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [spawnZone, forgeZone, questZone, campfireZone] = ZONES;
  const flagshipQuest = QUEST_PROJECTS.find((p) => p.rank === 'FLAGSHIP')!;
  const secondaryQuest = QUEST_PROJECTS.find((p) => p.rank === 'SECONDARY')!;
  const guildQuests = QUEST_PROJECTS.filter((p) => p.rank === 'GUILD');

  // Proximity-triggered visibility: panels smoothly reveal when Traveler walks close!
  const nearSpawn = Math.abs(travelerX - spawnZone.centerX) <= spawnZone.revealRadius;
  const nearForge = Math.abs(travelerX - forgeZone.centerX) <= forgeZone.revealRadius;
  const nearQuests = Math.abs(travelerX - questZone.centerX) <= questZone.revealRadius;
  const nearCampfire = Math.abs(travelerX - campfireZone.centerX) <= campfireZone.revealRadius;

  const handleAnvilClick = () => {
    sfx.play('anvil');
    setAnvilSpark(true);
    setBlacksmithIdx((i) => (i + 1) % PROFILE.blacksmithLines.length);
    window.setTimeout(() => setAnvilSpark(false), 380);
  };

  const handleCopyEmail = () => {
    sfx.play('coin');
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(PROFILE.contact.email);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="world-zones-layer">
      {/* ============================================================
          WORLD TORCHES: Start OFF (Frame 5) -> Ignite ON (Frames 0-4) when approached
          ============================================================ */}
      <div className="world-torches-layer" aria-hidden="true">
        {WORLD_TORCHES.map((torch) => {
          const isLit = litTorches.has(torch.id);
          return (
            <div
              key={torch.id}
              className={`world-torch-post ${isLit ? 'is-lit' : 'is-unlit'}`}
              style={{ left: `${torch.x}px` }}
            >
              {isLit && <div className="torch-light-aura" />}
              <div className="torch-sprite-clip">
                <div
                  className={`torch-sprite pixel-art ${isLit ? 'anim-torch-on' : 'torch-off'}`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* ============================================================
          ZONE 1: SPAWN — Minimal Hero Banner
          ============================================================ */}
      <section
        className={`world-zone zone-spawn ${nearSpawn ? 'is-revealed' : 'is-hidden'}`}
        style={{ left: `${spawnZone.centerX}px` }}
        aria-label="Spawn"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel hero-panel">
            <h1 className="hero-title">
              {PROFILE.handle.toUpperCase()}{' '}
              <span className="hero-subname">· {PROFILE.fullName}</span>
            </h1>
            <p className="hero-role-line">{PROFILE.title}</p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="pixel-btn pixel-btn-primary"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => {
                  sfx.play('upgrade');
                  onJumpToZone('blacksmith');
                }}
              >
                <img
                  src="./assets/colosseus/items/DiamondSword.png"
                  alt=""
                  className="btn-item-icon pixel-art"
                />
                <span>EXPLORE ▶</span>
              </button>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-ghost"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => sfx.play('click')}
              >
                GITHUB ↗
              </a>
            </div>
          </div>
        </div>

        <div className="zone-props-row">
          <img
            src="./assets/cc0/signpost32px.png"
            alt="Signpost"
            className="prop-signpost pixel-art"
            draggable={false}
          />
        </div>
      </section>

      {/* ============================================================
          ZONE 2: BLACKSMITH FORGE — Side-View Anvil + 1 Blacksmith NPC
          Character Stats auto-reveal when walking close
          ============================================================ */}
      <section
        className={`world-zone zone-blacksmith ${nearForge ? 'is-revealed' : 'is-hidden'}`}
        style={{ left: `${forgeZone.centerX}px` }}
        aria-label="Blacksmith Forge"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel stats-panel">
            <div className="stats-grid">
              <div className="stats-profile-col">
                <div className="stats-identity-head">
                  <div className="stats-avatar-box">
                    <div className="stats-avatar-sprite pixel-art" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="panel-heading">{PROFILE.fullName}</h2>
                    <div className="stats-class-sub">
                      LV.{PROFILE.level} · {PROFILE.title}
                    </div>
                  </div>
                </div>

                <div className="stats-edu-box">
                  <div className="stat-val">{PROFILE.guild}</div>
                  <div className="stat-muted">{PROFILE.location}</div>
                </div>

                <div className="stats-pillars">
                  {PROFILE.pillars.map((pillar) => (
                    <span key={pillar} className="pillar-pill">
                      {pillar}
                    </span>
                  ))}
                </div>
              </div>

              <div className="stats-armory-col">
                <div className="skill-slots-grid">
                  {SKILL_SLOTS.map((slot) => {
                    const isSelected = slot.id === selectedSkill.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        className={`skill-slot-btn ${isSelected ? 'is-selected' : ''}`}
                        onMouseEnter={() => {
                          sfx.play('hover');
                          setSelectedSkill(slot);
                        }}
                        onClick={() => {
                          sfx.play('upgrade');
                          setSelectedSkill(slot);
                        }}
                      >
                        <div className="slot-frame-bg pixel-art">
                          <img src={slot.icon} alt={slot.name} className="slot-item-icon pixel-art" />
                        </div>
                        <span className="slot-short-name">{slot.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="skill-inspect-box">
                  <div className="skill-inspect-head">
                    <strong>{selectedSkill.name}</strong>
                    <span className={`tier-badge tier-${selectedSkill.tier.toLowerCase()}`}>
                      LV.{selectedSkill.level}
                    </span>
                  </div>
                  <p className="skill-inspect-desc">{selectedSkill.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ground Props: Strictly 1 Side-View Anvil + 1 Blacksmith NPC (uniform 4x scale) */}
        <div className="zone-props-row">
          <div className="forge-glow" aria-hidden="true" />

          <button
            type="button"
            className={`prop-anvil-btn ${anvilSpark ? 'is-struck' : ''}`}
            onClick={handleAnvilClick}
            onMouseEnter={() => sfx.play('hover')}
            title="Strike Anvil"
          >
            {anvilSpark && <span className="anvil-spark-burst" aria-hidden="true">✦ CLANG!</span>}
            <img
              src="./assets/custom/side-anvil.png"
              alt="Side-view Blacksmith Anvil"
              className="prop-side-anvil pixel-art"
              draggable={false}
            />
          </button>

          <button
            type="button"
            className="prop-blacksmith-btn"
            onClick={handleAnvilClick}
            onMouseEnter={() => sfx.play('hover')}
            title="Blacksmith"
          >
            {nearForge && (
              <div className="npc-speech-bubble">
                {PROFILE.blacksmithLines[blacksmithIdx]}
              </div>
            )}
            <div className="prop-blacksmith-clip">
              <div className="prop-blacksmith-sprite anim-npc-idle pixel-art" aria-hidden="true" />
            </div>
          </button>
        </div>
      </section>

      {/* ============================================================
          ZONE 3: QUEST BOARD — Auto-reveals ONLY when Traveler walks near!
          Colosseus Online (TOP) + DynamicRust (BELOW) + Guild Quests
          ============================================================ */}
      <section
        className={`world-zone zone-quests ${nearQuests ? 'is-revealed' : 'is-hidden'}`}
        style={{ left: `${questZone.centerX}px` }}
        aria-label="Quest Board"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel quest-board-panel">
            <div className="quest-stack">
              {/* TOP: COLOSSEUS ONLINE */}
              <article className="quest-card quest-card-flagship">
                <div className="quest-flagship-main">
                  <div className="quest-card-top">
                    <div className="quest-title-group">
                      <img src={flagshipQuest.icon} alt="" className="quest-icon pixel-art" />
                      <div>
                        <span className="rank-chip chip-cyan">{flagshipQuest.badge}</span>
                        <h2 className="quest-title">{flagshipQuest.title}</h2>
                      </div>
                    </div>
                    <a
                      href={flagshipQuest.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pixel-btn pixel-btn-primary quest-link-btn"
                      onMouseEnter={() => sfx.play('hover')}
                      onClick={() => sfx.play('coin')}
                    >
                      REPO ↗
                    </a>
                  </div>

                  <p className="quest-desc">{flagshipQuest.description}</p>

                  <div className="quest-tech-list">
                    {flagshipQuest.tech.map((t) => (
                      <span key={t} className="tech-chip chip-tech-cyan">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Unclipped SlimeKing sprite preview */}
                <div className="quest-boss-showcase" title="SlimeKing — Colosseus Online">
                  <div className="boss-sprite-stage">
                    <div className="slimeking-sprite anim-slimeking pixel-art" aria-hidden="true" />
                  </div>
                  <span className="boss-label">SLIME KING</span>
                </div>
              </article>

              {/* BELOW: DYNAMICRUST */}
              <article className="quest-card quest-card-secondary">
                <div className="quest-card-top">
                  <div className="quest-title-group">
                    <img src={secondaryQuest.icon} alt="" className="quest-icon pixel-art" />
                    <div>
                      <span className="rank-chip chip-ember">{secondaryQuest.badge}</span>
                      <h3 className="quest-title">{secondaryQuest.title}</h3>
                    </div>
                  </div>
                  <a
                    href={secondaryQuest.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn pixel-btn-gold quest-link-btn"
                    onMouseEnter={() => sfx.play('hover')}
                    onClick={() => sfx.play('coin')}
                  >
                    REPO ↗
                  </a>
                </div>

                <p className="quest-desc">{secondaryQuest.description}</p>

                <div className="quest-tech-list">
                  {secondaryQuest.tech.map((t) => (
                    <span key={t} className="tech-chip chip-tech-ember">
                      {t}
                    </span>
                  ))}
                </div>
              </article>

              {/* COMPACT ROW: AndrewSport & VinDining */}
              <div className="quest-guild-row">
                {guildQuests.map((q) => (
                  <article key={q.id} className="quest-card quest-card-compact">
                    <div className="quest-compact-head">
                      <img src={q.icon} alt="" className="quest-icon-sm pixel-art" />
                      <h4>{q.title}</h4>
                      <a
                        href={q.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pixel-btn pixel-btn-ghost quest-sm-btn"
                        onMouseEnter={() => sfx.play('hover')}
                        onClick={() => sfx.play('click')}
                      >
                        REPO ↗
                      </a>
                    </div>
                    <p className="quest-compact-desc">{q.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pixel-Art Wooden Quest Board Prop (uniform 4x scale) */}
        <div className="zone-props-row">
          <button
            type="button"
            className="prop-questboard-btn"
            onClick={() => {
              sfx.play('click');
              onJumpToZone('quests');
            }}
            title="Walk closer to open Quest Board"
          >
            {!nearQuests && <span className="proximity-marker">! QUESTS</span>}
            <img
              src="./assets/custom/quest-board.png"
              alt="Wooden Quest Board"
              className="prop-questboard-img pixel-art"
              draggable={false}
            />
          </button>
        </div>
      </section>

      {/* ============================================================
          ZONE 4: CAMPFIRE — Contact & CV (auto-reveals near campfire)
          ============================================================ */}
      <section
        className={`world-zone zone-campfire ${nearCampfire ? 'is-revealed' : 'is-hidden'}`}
        style={{ left: `${campfireZone.centerX}px` }}
        aria-label="Campfire"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel campfire-panel">
            <h2 className="panel-heading campfire-heading">CONTACT &amp; CV</h2>

            <div className="contact-actions-grid">
              <button
                type="button"
                className="pixel-btn pixel-btn-primary contact-btn"
                onMouseEnter={() => sfx.play('hover')}
                onClick={handleCopyEmail}
              >
                <img src="./assets/colosseus/items/GoldCoin.png" alt="" className="btn-item-icon pixel-art" />
                <span>{copiedEmail ? 'EMAIL COPIED!' : PROFILE.contact.email}</span>
              </button>

              <a
                href={PROFILE.contact.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-gold contact-btn"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => sfx.play('upgrade')}
              >
                <img src="./assets/colosseus/items/GreatPotion.png" alt="" className="btn-item-icon pixel-art" />
                <span>CV (PDF) ↗</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-ghost contact-btn"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => sfx.play('click')}
              >
                GITHUB · @AndrewQng ↗
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn pixel-btn-ghost contact-btn"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => sfx.play('click')}
              >
                LINKEDIN ↗
              </a>
            </div>

            <div className="campfire-footer-row">
              <button
                type="button"
                className="pixel-btn pixel-btn-ghost back-spawn-btn"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => {
                  sfx.play('click');
                  onJumpToZone('spawn');
                }}
              >
                ◀ SPAWN
              </button>
              <p className="credits-line">
                Font: <strong>BoldPixels by YukiPixels</strong> (CC BY-SA 4.0) · Art &amp; SFX:{' '}
                <strong>Colosseus Online</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Ground Props: Animated 4x Campfire + Pile of Wood */}
        <div className="zone-props-row">
          <div className={`campfire-warm-aura ${nearCampfire ? 'is-bright' : ''}`} aria-hidden="true" />
          <div
            className="prop-campfire-wrap"
            onClick={() => {
              sfx.play('notify');
              onJumpToZone('campfire');
            }}
            title="Campfire"
          >
            <div className="campfire-embers" aria-hidden="true">
              <span className="ember e1" />
              <span className="ember e2" />
              <span className="ember e3" />
              <span className="ember e4" />
            </div>
            <div className="prop-campfire anim-campfire pixel-art" aria-label="Animated Pixel Campfire" />
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import {
  PROFILE,
  QUEST_PROJECTS,
  SKILL_SLOTS,
  type SkillSlot,
  type ZoneId,
} from '../data/worldData';
import { sfx } from '../audio/sfx';

interface WorldZonesProps {
  activeZoneId: ZoneId;
  onJumpToZone: (zoneId: ZoneId) => void;
}

export function WorldZones({ activeZoneId, onJumpToZone }: WorldZonesProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillSlot>(SKILL_SLOTS[0]);
  const [blacksmithIdx, setBlacksmithIdx] = useState(0);
  const [anvilSpark, setAnvilSpark] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const flagshipQuest = QUEST_PROJECTS.find((p) => p.rank === 'FLAGSHIP')!;
  const secondaryQuest = QUEST_PROJECTS.find((p) => p.rank === 'SECONDARY')!;
  const guildQuests = QUEST_PROJECTS.filter((p) => p.rank === 'GUILD');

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
          ZONE 1: SPAWN CAMP (x: 0 - 1080)
          ============================================================ */}
      <section
        className={`world-zone zone-spawn ${activeZoneId === 'spawn' ? 'is-focused' : ''}`}
        style={{ left: '240px', width: '800px' }}
        aria-label="Spawn Camp"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel hero-panel">
            <div className="panel-kicker-row">
              <span className="rank-chip chip-cyan">PORTFOLIO 2026 · COLOSSEUS EDITION</span>
              <span className="zone-tag">ZONE 01 · SPAWN CAMP</span>
            </div>

            <div className="hero-title-block">
              <h1 className="hero-title">
                {PROFILE.handle.toUpperCase()}{' '}
                <span className="hero-subname">// {PROFILE.fullName}</span>
              </h1>
              <p className="hero-role-line">{PROFILE.title}</p>
            </div>

            <p className="hero-bio">{PROFILE.bio}</p>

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
                <span>ENTER THE FORGE ▶</span>
              </button>

              <button
                type="button"
                className="pixel-btn pixel-btn-gold"
                onMouseEnter={() => sfx.play('hover')}
                onClick={() => {
                  sfx.play('click');
                  onJumpToZone('quests');
                }}
              >
                <img
                  src="./assets/colosseus/items/GoldCoin.png"
                  alt=""
                  className="btn-item-icon pixel-art"
                />
                <span>QUEST BOARD</span>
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

        {/* Ground Props for Spawn Camp */}
        <div className="zone-props-row">
          <img
            src="./assets/colosseus/env/Tree1.png"
            alt=""
            className="prop-tree prop-tree-lg pixel-art"
            style={{ left: '-40px' }}
            draggable={false}
          />
          <div className="prop-torch anim-torch pixel-art" style={{ left: '150px' }} aria-hidden="true" />
          <img
            src="./assets/colosseus/env/Barrel.png"
            alt=""
            className="prop-barrel pixel-art"
            style={{ left: '220px' }}
            draggable={false}
          />
          <img
            src="./assets/cc0/signpost32px.png"
            alt="Signpost pointing to Blacksmith Forge"
            className="prop-signpost pixel-art"
            style={{ left: '660px' }}
            draggable={false}
          />
          <img
            src="./assets/colosseus/env/Tree2.png"
            alt=""
            className="prop-tree prop-tree-tall pixel-art"
            style={{ left: '720px' }}
            draggable={false}
          />
        </div>
      </section>

      {/* ============================================================
          ZONE 2: BLACKSMITH FORGE (x: 1080 - 2200)
          Strictly: 1 Anvil + 1 Blacksmith NPC + Andrew's Character Stats
          ============================================================ */}
      <section
        className={`world-zone zone-blacksmith ${activeZoneId === 'blacksmith' ? 'is-focused' : ''}`}
        style={{ left: '1640px', width: '920px' }}
        aria-label="Blacksmith Forge and Character Stats"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel stats-panel">
            <div className="panel-kicker-row">
              <span className="rank-chip chip-ember">CHARACTER SHEET · BLACKSMITH FORGE</span>
              <span className="zone-tag">ZONE 02 · {PROFILE.location.toUpperCase()}</span>
            </div>

            <div className="stats-grid">
              {/* Left Column: Character Identity & Education */}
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
                  <div className="stat-row">
                    <span className="stat-key">GUILD</span>
                    <span className="stat-val">{PROFILE.guild}</span>
                  </div>
                  <div className="stat-row">
                    <span className="stat-key">MAJOR</span>
                    <span className="stat-val">{PROFILE.major}</span>
                  </div>
                  <div className="stat-row">
                    <span className="stat-key">TERM</span>
                    <span className="stat-val">{PROFILE.educationPeriod}</span>
                  </div>
                </div>

                <div className="stats-pillars">
                  {PROFILE.pillars.map((pillar) => (
                    <span key={pillar} className="pillar-pill">
                      ◆ {pillar}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Equipped Skills in Colosseus SlotFrames */}
              <div className="stats-armory-col">
                <div className="armory-header">
                  <span>EQUIPPED SKILLS</span>
                  <span className="armory-hint">CLICK SLOT TO INSPECT</span>
                </div>

                <div className="skill-slots-grid">
                  {SKILL_SLOTS.map((slot) => {
                    const isSelected = slot.id === selectedSkill.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        className={`skill-slot-btn ${isSelected ? 'is-selected' : ''} tier-${slot.tier.toLowerCase()}`}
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
                        <span className="slot-lv-tag">LV.{slot.level}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Skill Tooltip Card */}
                <div className="skill-inspect-box">
                  <div className="skill-inspect-head">
                    <strong>{selectedSkill.name}</strong>
                    <span className={`tier-badge tier-${selectedSkill.tier.toLowerCase()}`}>
                      {selectedSkill.tier} · {selectedSkill.level}%
                    </span>
                  </div>
                  <p className="skill-inspect-desc">{selectedSkill.detail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ground Props for Blacksmith Forge: Strictly 1 Anvil + 1 Blacksmith NPC */}
        <div className="zone-props-row">
          <div className="forge-glow" aria-hidden="true" />

          {/* Interactive Anvil */}
          <button
            type="button"
            className={`prop-anvil-btn ${anvilSpark ? 'is-struck' : ''}`}
            style={{ left: '430px' }}
            onClick={handleAnvilClick}
            onMouseEnter={() => sfx.play('hover')}
            title="Click to strike the Anvil!"
          >
            {anvilSpark && <span className="anvil-spark-burst" aria-hidden="true">✦ CLANG! ✦</span>}
            <img
              src="./assets/colosseus/env/Anvil.png"
              alt="Blacksmith Anvil"
              className="prop-anvil pixel-art"
              draggable={false}
            />
            <span className="prop-caption">ANVIL</span>
          </button>

          {/* Single Blacksmith NPC (NPC1.png) */}
          <button
            type="button"
            className="prop-blacksmith-btn"
            style={{ left: '545px' }}
            onClick={handleAnvilClick}
            onMouseEnter={() => sfx.play('hover')}
            title="Talk to Blacksmith"
          >
            <div className="npc-speech-bubble">
              {PROFILE.blacksmithLines[blacksmithIdx]}
            </div>
            <div className="prop-blacksmith-sprite anim-npc-idle pixel-art" aria-hidden="true" />
            <span className="prop-caption">BLACKSMITH</span>
          </button>
        </div>
      </section>

      {/* ============================================================
          ZONE 3: QUEST BOARD (x: 2200 - 3440)
          Colosseus Online (Flagship TOP) + DynamicRust (BELOW) + Guild Quests
          ============================================================ */}
      <section
        className={`world-zone zone-quests ${activeZoneId === 'quests' ? 'is-focused' : ''}`}
        style={{ left: '2980px', width: '1040px' }}
        aria-label="Quest Board — Projects"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel quest-board-panel">
            <div className="panel-kicker-row">
              <span className="rank-chip chip-gold">GUILD QUEST BOARD · SHIPPED REALMS</span>
              <span className="zone-tag">ZONE 03 · PROJECTS</span>
            </div>

            <div className="quest-stack">
              {/* TOP: FLAGSHIP SHOWCASE — COLOSSEUS ONLINE */}
              <article className="quest-card quest-card-flagship">
                <div className="quest-flagship-main">
                  <div className="quest-card-top">
                    <div className="quest-title-group">
                      <img src={flagshipQuest.icon} alt="" className="quest-icon pixel-art" />
                      <div>
                        <div className="quest-badges-row">
                          <span className="rank-chip chip-cyan">{flagshipQuest.rankBadge}</span>
                          <span className="quest-period">{flagshipQuest.period}</span>
                        </div>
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
                      VIEW REPO ↗
                    </a>
                  </div>

                  <p className="quest-desc">{flagshipQuest.description}</p>

                  <div className="quest-meta-foot">
                    <div className="quest-tech-list">
                      {flagshipQuest.tech.map((t) => (
                        <span key={t} className="tech-chip chip-tech-cyan">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live SlimeKing boss preview from Colosseus Online */}
                <div className="quest-boss-showcase" title="SlimeKing Boss sprite directly from Colosseus Online">
                  <div className="boss-sprite-stage">
                    <div className="slimeking-sprite anim-slimeking pixel-art" aria-hidden="true" />
                  </div>
                  <span className="boss-label">LIVE ASSET · SLIME KING</span>
                </div>
              </article>

              {/* DIRECTLY BELOW: SECONDARY SHOWCASE — DYNAMICRUST */}
              <article className="quest-card quest-card-secondary">
                <div className="quest-card-top">
                  <div className="quest-title-group">
                    <img src={secondaryQuest.icon} alt="" className="quest-icon pixel-art" />
                    <div>
                      <div className="quest-badges-row">
                        <span className="rank-chip chip-ember">{secondaryQuest.rankBadge}</span>
                        <span className="quest-period">{secondaryQuest.period}</span>
                      </div>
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
                    VIEW REPO ↗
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

              {/* COMPACT ROW BELOW: ADDITIONAL GUILD QUESTS */}
              <div className="quest-guild-row">
                {guildQuests.map((q) => (
                  <article key={q.id} className="quest-card quest-card-compact">
                    <div className="quest-compact-head">
                      <img src={q.icon} alt="" className="quest-icon-sm pixel-art" />
                      <div className="quest-compact-titles">
                        <h4>{q.title}</h4>
                        <span className="quest-period">{q.period}</span>
                      </div>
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
                    <p className="quest-compact-desc">{q.tagline}</p>
                    <div className="quest-tech-list">
                      {q.tech.slice(0, 4).map((t) => (
                        <span key={t} className="tech-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ground Props for Quest Board */}
        <div className="zone-props-row">
          <div className="prop-torch anim-torch pixel-art" style={{ left: '240px' }} aria-hidden="true" />
          <div className="prop-wooden-board" style={{ left: '510px' }} aria-hidden="true">
            <div className="board-roof" />
            <div className="board-face">
              <span className="board-note note-1" />
              <span className="board-note note-2" />
              <span className="board-note note-3" />
            </div>
            <div className="board-legs" />
            <span className="prop-caption">QUEST BOARD</span>
          </div>
          <img
            src="./assets/colosseus/env/Barrel.png"
            alt=""
            className="prop-barrel pixel-art"
            style={{ left: '680px' }}
            draggable={false}
          />
          <div className="prop-torch anim-torch pixel-art" style={{ left: '760px' }} aria-hidden="true" />
        </div>
      </section>

      {/* ============================================================
          ZONE 4: CAMPFIRE (x: 3440 - 4400)
          Cozy Campfire Rest + Contact Links + CV + Credits
          ============================================================ */}
      <section
        className={`world-zone zone-campfire ${activeZoneId === 'campfire' ? 'is-focused' : ''}`}
        style={{ left: '4480px', width: '800px' }}
        aria-label="Campfire — Contact and Credits"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel campfire-panel">
            <div className="panel-kicker-row">
              <span className="rank-chip chip-ember">CAMPFIRE REST · OPEN FOR INTERNSHIP &amp; COLLAB</span>
              <span className="zone-tag">ZONE 04 · CONTACT</span>
            </div>

            <h2 className="panel-heading campfire-heading">
              REST BY THE FIRE — LET&apos;S BUILD YOUR NEXT WORLD
            </h2>
            <p className="campfire-copy">
              Looking for a Backend Intern, Unity Gameplay Developer, or Rust Systems Builder?
              Drop a message or inspect my resume below.
            </p>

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
                <span>OPEN / DOWNLOAD CV (PDF)</span>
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
                LINKEDIN · nguyenquyenwork ↗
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
                ◀ WALK BACK TO SPAWN
              </button>
              <p className="credits-line">
                Font: <strong>BoldPixels by YukiPixels</strong> (CC BY-SA 4.0) · Sprites, UI &amp; SFX:{' '}
                <strong>Colosseus Online</strong> · Dusk Sky &amp; Campfire: OpenGameArt (CC0)
              </p>
            </div>
          </div>
        </div>

        {/* Ground Props for Campfire */}
        <div className="zone-props-row">
          <div className="campfire-warm-aura" aria-hidden="true" />
          <img
            src="./assets/colosseus/env/PileOfWood.png"
            alt=""
            className="prop-woodpile pixel-art"
            style={{ left: '160px' }}
            draggable={false}
          />
          <div
            className="prop-campfire-wrap"
            style={{ left: '430px' }}
            onClick={() => sfx.play('notify')}
            title="Cozy Campfire"
          >
            <div className="campfire-embers" aria-hidden="true">
              <span className="ember e1" />
              <span className="ember e2" />
              <span className="ember e3" />
              <span className="ember e4" />
            </div>
            <div className="prop-campfire anim-campfire pixel-art" aria-label="Animated Pixel Campfire" />
            <span className="prop-caption">CAMPFIRE</span>
          </div>
          <img
            src="./assets/colosseus/env/Lantern.png"
            alt=""
            className="prop-lantern pixel-art"
            style={{ left: '530px' }}
            draggable={false}
          />
          <img
            src="./assets/colosseus/env/Tree3.png"
            alt=""
            className="prop-tree prop-tree-lg pixel-art"
            style={{ left: '610px' }}
            draggable={false}
          />
        </div>
      </section>
    </div>
  );
}

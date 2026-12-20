import { useState } from 'react';
import {
  PROFILE,
  QUEST_PROJECTS,
  SKILL_SLOTS,
  WORLD_TORCHES,
  WORLD_TREES,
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
  const [bonusStats, setBonusStats] = useState<Record<string, number>>({});
  const [availablePoints, setAvailablePoints] = useState<number>(PROFILE.abilityPoints);
  const [statFlashId, setStatFlashId] = useState<string | null>(null);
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

  const handleAllocatePoint = (slot: SkillSlot) => {
    if (availablePoints <= 0) return;
    sfx.play('upgrade');
    setBonusStats((prev) => ({ ...prev, [slot.id]: (prev[slot.id] ?? 0) + 1 }));
    setAvailablePoints((pts) => pts - 1);
    setSelectedSkill(slot);
    setStatFlashId(slot.id);
    window.setTimeout(() => setStatFlashId((cur) => (cur === slot.id ? null : cur)), 420);
  };

  const handleResetPoints = () => {
    sfx.play('click');
    setBonusStats({});
    setAvailablePoints(PROFILE.abilityPoints);
  };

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
          OUTDOOR COLOSSEUS ONLINE TREES (16 PPU @ exact 4x scale, behind Traveler)
          ============================================================ */}
      <div className="world-trees-layer" aria-hidden="true">
        {WORLD_TREES.map((tree) => (
          <img
            key={tree.id}
            src={`./assets/colosseus/env/Tree${tree.variant}.png`}
            alt=""
            className={`world-colosseus-tree tree-v${tree.variant} pixel-art`}
            style={{ left: `${tree.x}px` }}
            draggable={false}
          />
        ))}
      </div>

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
          ZONE 2: BLACKSMITH FORGE — Solo Leveling [ STATUS ] System Window
          ============================================================ */}
      <section
        className={`world-zone zone-blacksmith ${nearForge ? 'is-revealed' : 'is-hidden'}`}
        style={{ left: `${forgeZone.centerX}px` }}
        aria-label="Status Window — Blacksmith Forge"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel system-status-panel">
            {/* System Header */}
            <div className="sys-header">
              <span className="sys-header-line" aria-hidden="true" />
              <span className="sys-header-title">[ STATUS ]</span>
              <span className="sys-header-line" aria-hidden="true" />
            </div>

            {/* Identity + Level + HP/MP Bars */}
            <div className="sys-top-row">
              <div className="sys-level-cluster">
                <div className="sys-avatar-box">
                  <div className="stats-avatar-sprite pixel-art" aria-hidden="true" />
                </div>
                <div className="sys-lv-big">
                  <span className="sys-lv-num">{PROFILE.level}</span>
                  <span className="sys-lv-label">LEVEL</span>
                </div>
                <div className="sys-meta-list">
                  <div className="sys-meta-line">
                    <span className="sys-meta-k">NAME</span>
                    <span className="sys-meta-v sys-v-bright">{PROFILE.fullName}</span>
                  </div>
                  <div className="sys-meta-line">
                    <span className="sys-meta-k">JOB</span>
                    <span className="sys-meta-v">{PROFILE.job}</span>
                  </div>
                  <div className="sys-meta-line">
                    <span className="sys-meta-k">GUILD</span>
                    <span className="sys-meta-v">{PROFILE.guild}</span>
                  </div>
                </div>
              </div>

              <div className="sys-vitals-col">
                <div className="sys-vital-row">
                  <span className="sys-vital-k">HP</span>
                  <div className="sys-bar-track">
                    <div className="sys-bar-fill sys-bar-hp" style={{ width: `${PROFILE.hp}%` }} />
                  </div>
                  <span className="sys-vital-num">{PROFILE.hp * 10} / 1000</span>
                </div>
                <div className="sys-vital-row">
                  <span className="sys-vital-k">MP</span>
                  <div className="sys-bar-track">
                    <div className="sys-bar-fill sys-bar-mp" style={{ width: `${PROFILE.mp}%` }} />
                  </div>
                  <span className="sys-vital-num">{PROFILE.mp * 10} / 1000</span>
                </div>
                <div className="sys-points-row">
                  <span className="sys-points-label">ABILITY POINTS</span>
                  <span className="sys-points-val">{availablePoints}</span>
                  {availablePoints < PROFILE.abilityPoints && (
                    <button
                      type="button"
                      className="sys-reset-btn"
                      onClick={handleResetPoints}
                    >
                      RESET
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="sys-divider" />

            {/* Classic Solo Leveling 2-Column Stat Grid (STR / INT / AGI / VIT / PER / SEN) */}
            <div className="sys-stats-grid">
              {SKILL_SLOTS.map((slot) => {
                const bonus = bonusStats[slot.id] ?? 0;
                const totalLv = Math.min(99, slot.level + bonus);
                const isSelected = slot.id === selectedSkill.id;
                const isFlashing = statFlashId === slot.id;
                return (
                  <div
                    key={slot.id}
                    className={`sys-stat-row ${isSelected ? 'is-selected' : ''} ${
                      isFlashing ? 'is-flashing' : ''
                    }`}
                    onMouseEnter={() => {
                      sfx.play('hover');
                      setSelectedSkill(slot);
                    }}
                    onClick={() => {
                      sfx.play('click');
                      setSelectedSkill(slot);
                    }}
                  >
                    <img src={slot.icon} alt="" className="sys-stat-icon pixel-art" />
                    <span className="sys-stat-code">{slot.statCode}</span>
                    <div className="sys-stat-mid">
                      <div className="sys-stat-name-line">
                        <span className="sys-stat-skill">{slot.name}</span>
                        <span className="sys-stat-val">
                          {totalLv}
                          {bonus > 0 && <em className="sys-stat-bonus">+{bonus}</em>}
                        </span>
                      </div>
                      <div className="sys-mini-bar">
                        <div className="sys-mini-fill" style={{ width: `${totalLv}%` }} />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="sys-plus-btn"
                      disabled={availablePoints <= 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAllocatePoint(slot);
                      }}
                      title={availablePoints > 0 ? `Allocate +1 to ${slot.statCode}` : 'No points left'}
                    >
                      +
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Bottom System Skill Readout */}
            <div className="sys-inspect-bar">
              <span className="sys-inspect-tag">
                [{selectedSkill.statCode} · {selectedSkill.name}]
              </span>
              <span className="sys-inspect-text">{selectedSkill.detail}</span>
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
          ZONE 3: QUEST BOARD — Pixel-Art Wooden Bulletin Board with Pinned Parchments
          ============================================================ */}
      <section
        className={`world-zone zone-quests ${nearQuests ? 'is-revealed' : 'is-hidden'}`}
        style={{ left: `${questZone.centerX}px` }}
        aria-label="Quest Board"
      >
        <div className="zone-panel-stage">
          <div className="colosseus-panel wood-board-panel">
            <div className="wood-board-banner">
              <span className="wood-nail" aria-hidden="true" />
              <span className="wood-banner-title">QUEST BOARD</span>
              <span className="wood-nail" aria-hidden="true" />
            </div>

            <div className="quest-stack">
              {/* TOP: COLOSSEUS ONLINE pinned parchment */}
              <article className="parchment-card parchment-flagship">
                <span className="parchment-pin pin-cyan" aria-hidden="true" />
                <div className="quest-flagship-main">
                  <div className="quest-card-top">
                    <div className="quest-title-group">
                      <img src={flagshipQuest.icon} alt="" className="wood-quest-icon pixel-art" />
                      <div>
                        <span className="wax-seal seal-cyan">{flagshipQuest.badge}</span>
                        <h2 className="parchment-title">{flagshipQuest.title}</h2>
                      </div>
                    </div>
                    <a
                      href={flagshipQuest.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pixel-btn wood-btn-cyan quest-link-btn"
                      onMouseEnter={() => sfx.play('hover')}
                      onClick={() => sfx.play('coin')}
                    >
                      REPO ↗
                    </a>
                  </div>

                  <p className="parchment-desc">{flagshipQuest.description}</p>

                  <div className="quest-tech-list">
                    {flagshipQuest.tech.map((t) => (
                      <span key={t} className="parchment-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Unclipped SlimeKing Wanted Bounty Box */}
                <div className="wood-boss-bounty" title="SlimeKing — Colosseus Online">
                  <div className="boss-sprite-stage">
                    <div className="slimeking-sprite anim-slimeking pixel-art" aria-hidden="true" />
                  </div>
                  <span className="bounty-label">SLIME KING</span>
                </div>
              </article>

              {/* BELOW: DYNAMICRUST pinned parchment */}
              <article className="parchment-card parchment-secondary">
                <span className="parchment-pin pin-ember" aria-hidden="true" />
                <div className="quest-card-top">
                  <div className="quest-title-group">
                    <img src={secondaryQuest.icon} alt="" className="wood-quest-icon pixel-art" />
                    <div>
                      <span className="wax-seal seal-ember">{secondaryQuest.badge}</span>
                      <h3 className="parchment-title">{secondaryQuest.title}</h3>
                    </div>
                  </div>
                  <a
                    href={secondaryQuest.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn wood-btn-ember quest-link-btn"
                    onMouseEnter={() => sfx.play('hover')}
                    onClick={() => sfx.play('coin')}
                  >
                    REPO ↗
                  </a>
                </div>

                <p className="parchment-desc">{secondaryQuest.description}</p>

                <div className="quest-tech-list">
                  {secondaryQuest.tech.map((t) => (
                    <span key={t} className="parchment-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>

              {/* BOTTOM ROW: AndrewSport & VinDining pinned notes */}
              <div className="quest-guild-row">
                {guildQuests.map((q) => (
                  <article key={q.id} className="parchment-card parchment-compact">
                    <span className="parchment-pin pin-red" aria-hidden="true" />
                    <div className="quest-compact-head">
                      <img src={q.icon} alt="" className="wood-quest-icon-sm pixel-art" />
                      <h4>{q.title}</h4>
                      <a
                        href={q.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pixel-btn wood-btn-ink quest-sm-btn"
                        onMouseEnter={() => sfx.play('hover')}
                        onClick={() => sfx.play('click')}
                      >
                        REPO ↗
                      </a>
                    </div>
                    <p className="parchment-compact-desc">{q.description}</p>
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
                <img src="./assets/custom/icon-mail.png" alt="" className="btn-item-icon pixel-art" />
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
                <img src="./assets/custom/icon-cv.png" alt="" className="btn-item-icon pixel-art" />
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

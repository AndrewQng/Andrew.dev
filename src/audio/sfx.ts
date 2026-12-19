export type SfxKey =
  | 'click'
  | 'hover'
  | 'upgrade'
  | 'anvil'
  | 'coin'
  | 'notify'
  | 'step1'
  | 'step2';

const SFX_SOURCES: Record<SfxKey, { src: string; volume: number }> = {
  click: { src: './assets/colosseus/audio/UI_ButtonClick.mp3', volume: 0.42 },
  hover: { src: './assets/colosseus/audio/UI_ButtonHover.mp3', volume: 0.2 },
  upgrade: { src: './assets/colosseus/audio/UI_UpgradePoint.wav', volume: 0.36 },
  anvil: { src: './assets/colosseus/audio/Craft_AnvilHammer.mp3', volume: 0.45 },
  coin: { src: './assets/colosseus/audio/Shop_CoinBuy.mp3', volume: 0.38 },
  notify: { src: './assets/colosseus/audio/Online_ChatNotify.mp3', volume: 0.35 },
  step1: { src: './assets/colosseus/audio/Footstep_Stone_1.wav', volume: 0.16 },
  step2: { src: './assets/colosseus/audio/Footstep_Stone_2.wav', volume: 0.16 },
};

class ColosseusSfxEngine {
  private muted = false;
  private pool: Partial<Record<SfxKey, HTMLAudioElement>> = {};
  private lastPlayed: Partial<Record<SfxKey, number>> = {};
  private stepToggle = false;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.muted) {
      this.play('click');
    }
    return this.muted;
  }

  public play(key: SfxKey, minGapMs = 75): void {
    if (this.muted || typeof window === 'undefined') return;
    const now = performance.now();
    const prev = this.lastPlayed[key] ?? 0;
    if (now - prev < minGapMs) return;
    this.lastPlayed[key] = now;

    const cfg = SFX_SOURCES[key];
    try {
      let audio = this.pool[key];
      if (!audio) {
        audio = new Audio(new URL(cfg.src, document.baseURI).href);
        audio.preload = 'none';
        audio.volume = cfg.volume;
        this.pool[key] = audio;
      }
      audio.currentTime = 0;
      void audio.play().catch(() => {
        // Ignore browser autoplay restrictions before first user gesture
      });
    } catch {
      // Audio playback unavailable
    }
  }

  public playFootstep(): void {
    this.stepToggle = !this.stepToggle;
    this.play(this.stepToggle ? 'step1' : 'step2', 260);
  }
}

export const sfx = new ColosseusSfxEngine();

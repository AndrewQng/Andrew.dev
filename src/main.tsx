import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

// Resolve all public/ asset URLs dynamically from document.baseURI so they work identically
// in Vite dev, Vite preview, GitHub Pages subpath (/Andrew.dev/), and custom domains — with
// zero CSS bundler path duplication.
function injectPublicAssetCssVars(): void {
  const base = document.baseURI;
  const assetUrl = (rel: string) => `url("${new URL(rel, base).href}")`;

  const root = document.documentElement.style;
  const vars: Record<string, string> = {
    '--img-panel-menu': assetUrl('./assets/colosseus/ui/PanelMenu.png'),
    '--img-slot-frame': assetUrl('./assets/colosseus/ui/SlotFrame.png'),
    '--img-slot-tier': assetUrl('./assets/colosseus/ui/SlotTier.png'),
    '--img-hp-bar': assetUrl('./assets/colosseus/ui/HpBar.png'),
    '--img-player': assetUrl('./assets/colosseus/sprites/Player.png'),
    '--img-npc1': assetUrl('./assets/colosseus/sprites/NPC1.png'),
    '--img-slimeking': assetUrl('./assets/colosseus/sprites/SlimeKing.png'),
    '--img-anvil': assetUrl('./assets/colosseus/env/Anvil.png'),
    '--img-torch': assetUrl('./assets/colosseus/env/Torch.png'),
    '--img-campfire': assetUrl('./assets/cc0/campfire_16x16.png'),
    '--img-parallax-bg': assetUrl('./assets/cc0/parallax-mountain-bg.png'),
    '--img-parallax-far': assetUrl('./assets/cc0/parallax-mountain-montain-far.png'),
    '--img-parallax-mountains': assetUrl('./assets/cc0/parallax-mountain-mountains.png'),
    '--img-parallax-trees': assetUrl('./assets/cc0/parallax-mountain-trees.png'),
    '--img-parallax-fg': assetUrl('./assets/cc0/parallax-mountain-foreground-trees.png'),
  };

  for (const [key, value] of Object.entries(vars)) {
    root.setProperty(key, value);
  }

  // Load BoldPixels pixel-art font cleanly via FontFace API
  if (typeof FontFace !== 'undefined' && 'fonts' in document) {
    const fontHref = new URL('./assets/colosseus/fonts/boldpixels-origin.ttf', base).href;
    const face = new FontFace('BoldPixels', `url("${fontHref}") format("truetype")`);
    void face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
      })
      .catch(() => {
        // Fallback monospace if font load fails
      });
  }
}

injectPublicAssetCssVars();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

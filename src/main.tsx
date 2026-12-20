import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';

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
    '--img-torch': assetUrl('./assets/colosseus/env/Torch.png'),
    '--img-campfire': assetUrl('./assets/cc0/campfire_16x16.png'),
    '--img-grass-floor': assetUrl('./assets/custom/grass-floor-tile.png'),
    '--img-wood-board': assetUrl('./assets/custom/wood-board-frame.png'),
    '--img-earth-clouds': assetUrl('./assets/custom/earth-clouds.png'),
    '--img-earth-hills': assetUrl('./assets/custom/earth-hills.png'),
    '--img-earth-forest': assetUrl('./assets/custom/earth-forest.png'),
    '--img-earth-bird': assetUrl('./assets/custom/earth-bird.png'),
  };

  for (const [key, value] of Object.entries(vars)) {
    root.setProperty(key, value);
  }

  if (typeof FontFace !== 'undefined' && 'fonts' in document) {
    const fontHref = new URL('./assets/colosseus/fonts/boldpixels-origin.ttf', base).href;
    const face = new FontFace('BoldPixels', `url("${fontHref}") format("truetype")`);
    void face
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
      })
      .catch(() => {
        // Fallback font
      });
  }
}

injectPublicAssetCssVars();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

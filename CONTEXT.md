# Andrew Portfolio 2026

Personal portfolio website for Nguyễn Mạnh Quyền (Andrew), **Software Engineer**, in `portfolio-2026/` and deployed to `AndrewQng/Andrew.dev`, presenting his work through a horizontal pixel-art RPG world powered by **Colosseus Online** assets.

## Language

**World Strip**:
The continuous horizontal pixel-art landscape that replaces vertical page scrolling as the primary layout of the portfolio.
_Avoid_: Page, feed, vertical scroll, timeline

**Overworld Sky**:
The Earth-like daytime/outdoor parallax backdrop featuring sky, drifting clouds, green trees, and animated flying birds behind the **World Strip**.
_Avoid_: Cavern background, Hollow Knight ruins, dungeon backdrop

**Zone**:
One of the four ordered landmark stops along the **World Strip**: **Spawn Camp**, **Blacksmith Forge**, **Quest Board**, and **Campfire**.
_Avoid_: Section, slide, card, Colosseus Gate

**Traveler**:
The visitor-controlled pixel character walking and jumping across the **World Strip**, carrying the **Diamond Sword** at matching pixel scale layered behind the body so it rests over the shoulder.
_Avoid_: Player, cursor, avatar

**Keycap Prompt**:
Square animated key indicators (`A`, `D`, `↑`) floating beside the **Traveler** on desktop viewports only while idle, hiding automatically during movement or jumping.
_Avoid_: Bottom bar, control dock, footer buttons

**Mobile Arrow Pad**:
A compact 3-direction arrow control (`←`, `↑`, `→`) displayed on mobile touch viewports so touch users can walk and jump without a full bottom dock.
_Avoid_: Desktop control bar, joystick

**Status Window**:
The Solo Leveling–inspired holographic `[ STATUS ]` system panel in the **Blacksmith Forge** displaying Andrew's **Software Engineer** profile, level, HP/MP, and allocatable `STR`/`INT`/`AGI`/`VIT`/`PER`/`SEN` skill stats.
_Avoid_: Armory card, About box, Resume block

**Wooden Quest Board**:
The pixel-art oak notice board in the **Quest Board** **Zone** pinning aged parchment notices for the **Flagship Showcase** (**Colosseus Online**) above the **Secondary Showcases** (**DynamicRust**, **AndrewSport Store**, **VinDining**).
_Avoid_: Portfolio grid, dark steel quest box

**Colosseus HP Bar**:
The authentic two-layer ornate steel frame and crimson fill from `HpBar.png` (`202x27` frame + `176x12` fill) rendered in the top-left HUD.
_Avoid_: Stretched CSS bar, red rectangle

**Flagship Showcase**:
The primary featured project (**Colosseus Online**), whose sprites, UI textures, bitmap font, and SFX anchor the site's RPG identity.
_Avoid_: Hero project, main game

**Secondary Showcase**:
Featured projects pinned below the **Flagship Showcase** on the **Wooden Quest Board** (led by **DynamicRust**, followed by **AndrewSport Store** and **VinDining**).
_Avoid_: Side project, other work

**World Asset**:
Any pixel-art sprite, tile, UI frame, bitmap font, or sound effect sourced from **Colosseus Online** or crafted at matching uniform `4x` pixel density.
_Avoid_: Game file, raw graphic, media

## Relationships

- The portfolio is one continuous **World Strip** set against the **Overworld Sky**, containing four ordered **Zones**: **Spawn Camp** → **Blacksmith Forge** → **Quest Board** → **Campfire**.
- Each **Zone** panel reveals automatically upon proximity and floats near the vertical center of the viewport above the **Traveler**.
- On desktop, the **Keycap Prompt** floats beside the **Traveler** instead of a bottom dock; on mobile, compact touch buttons remain available.
- The **Blacksmith Forge** displays one side-view **Anvil**, one **Blacksmith NPC**, and the **Status Window** for Andrew (**Software Engineer**).
- The **Wooden Quest Board** pins **Colosseus Online** (**Flagship Showcase**) above **DynamicRust** and other **Secondary Showcases**.
- World torches start unlit and ignite permanently as the **Traveler** approaches.

## Example dialogue

> **Dev:** "Should the bottom movement dock stay visible on desktop?"
> **Owner:** "No — remove the bottom bar on desktop and show square animated **Keycap Prompts** pressing up and down beside the **Traveler** instead."
> **Dev:** "What role title should appear on the **Status Window**?"
> **Owner:** "**Software Engineer**."

## Flagged ambiguities

- Role wording (`Backend & Game Architect` vs `Backend, Systems & Game Developer`) — resolved: canonical title everywhere is **Software Engineer**.
- `HpBar.png` distortion — resolved: `HpBar.png` contains two stacked 256×64 layers (`Row 0` = 202×27 ornate frame, `Row 1` = 176×12 crimson fill) and must be composited at true aspect ratio without stretching.

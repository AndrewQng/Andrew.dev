# Andrew Portfolio 2026

Personal portfolio website for Nguyễn Mạnh Quyền (Andrew) in `portfolio-2026/`, presenting his profile, skills, and projects through the pixel-art world, UI, and audio identity of **Colosseus Online**.

## Language

**World Strip**:
The continuous horizontal pixel-art landscape that replaces vertical page scrolling as the primary layout of the portfolio.
_Avoid_: Page, feed, vertical scroll, timeline

**Zone**:
One of the four ordered landmark stops along the **World Strip**: **Spawn Camp**, **Blacksmith Forge**, **Quest Board**, and **Campfire**.
_Avoid_: Section, slide, card, Colosseus Gate

**Traveler**:
The visitor-controlled pixel character walking left and right across the **World Strip**, carrying the **Diamond Sword** layered behind the body so it rests over the shoulder.
_Avoid_: Player, cursor, avatar

**Blacksmith Forge**:
The second **Zone**, featuring an **Anvil** and a single **Blacksmith NPC** alongside Andrew's character stats, education, and equipped skill slots.
_Avoid_: Armory, About section

**Quest Board**:
The third **Zone**, displaying Andrew's projects with the **Flagship Showcase** (**Colosseus Online**) featured first and **Secondary Showcases** (led by **DynamicRust**) listed below it.
_Avoid_: Portfolio grid, Projects page

**Campfire**:
The fourth and final **Zone**, anchored by a pixel bonfire for contact links, CV access, and asset credits.
_Avoid_: Footer, Contact page

**Flagship Showcase**:
The primary featured project (**Colosseus Online**), whose pixel art, bitmap font, UI frames, and SFX also define the entire website's aesthetic.
_Avoid_: Hero project, main game, primary work

**Secondary Showcase**:
Featured projects presented below the **Flagship Showcase** on the **Quest Board** (led by **DynamicRust**, followed by **AndrewSport E-commerce** and **VinDining**).
_Avoid_: Side project, other work, sub-project

**World Asset**:
Any pixel-art sprite, tile, UI frame, bitmap font, or sound effect sourced from the **Colosseus Online** Unity project and adapted for `portfolio-2026/`.
_Avoid_: Game file, raw graphic, media

## Relationships

- The portfolio is structured as one continuous **World Strip** containing four ordered **Zones**: **Spawn Camp** → **Blacksmith Forge** → **Quest Board** → **Campfire**.
- The **Traveler** moves horizontally across the **World Strip** via on-screen movement buttons, keyboard keys, or direct navigation, with the **Diamond Sword** rendered behind the body sprite (shoulder-rest sorting order).
- The **Blacksmith Forge** contains one **Anvil** and one **Blacksmith NPC** presenting Andrew's character sheet.
- The **Quest Board** presents one **Flagship Showcase** (**Colosseus Online**) above the **Secondary Showcases** (**DynamicRust**, **AndrewSport**, **VinDining**).
- All visual and audio components are built from **World Assets** sourced from **Colosseus Online**.

## Example dialogue

> **Dev:** "Should the **Traveler** hold the **Diamond Sword** in front of the sprite?"
> **Owner:** "No — give the **Diamond Sword** a lower sorting order behind the character so it rests on the shoulder."
> **Dev:** "Do we include a separate Colosseus Gate **Zone**?"
> **Owner:** "No — go from Spawn directly to the **Blacksmith Forge** (Anvil + 1 Blacksmith NPC with my stats), then the **Quest Board** for projects, and end at the **Campfire**."

## Flagged ambiguities

- "để dưới" (placed below) with horizontal scrolling — resolved: **Colosseus Online** is the top/featured entry on the **Quest Board** **Zone**, and **DynamicRust** is stacked directly below it.
- Separate Colosseus Gate landmark — resolved: removed; **Colosseus Online** lives as the featured quest on the **Quest Board** while its **World Assets** style the entire **World Strip**.

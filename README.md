# Kaiju Cityscape Destruction

A web-based city destruction simulation featuring procedurally generated skylines, multiple kaiju types with elemental attacks, and 13 nostalgic animation theme skins.

## Quick Start

Serve the project locally (required for ES modules):

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8000
```

Then open **http://localhost:8000** in your browser.

## Controls

| Button | Action |
|--------|--------|
| Spawn Kaiju | Reset kaiju position |
| Toggle Attack | Start/stop attack mode |
| Rebuild City | Spend resources to repair buildings |
| Kaiju Type | Select from 8 different monsters |
| Environment | Switch between environment/theme presets |
| City Palette | Customize building base color |

**Click anywhere** on the canvas to deal damage.

## Architecture

```
src/
├── game.js       - Main loop and system orchestration
├── city.js       - Buildings with health/damage, 5 styles
├── kaiju.js      - 8 kaiju types with unique abilities
├── particles.js  - Debris, fire, smoke, cryo effects
├── graphics.js   - Sky rendering, clouds, building details
├── animation.js  - Tweens, easing, screen shake
├── themes.js     - 13 nostalgic animation themes
├── packages.js   - Design packages and style swatches
└── style.css      - UI styling with retro effects
```

## Kaiju Types

| ID | Name | Special |
|----|------|--------|
| rex | Giga-Rex | Standard |
| shadow | Shadowfang | Dark aura |
| pyro | Pyro-Saur | Fire breath |
| kraken | Kraken | Tentacle reach |
| golem | Golemzilla | Heavy impacts |
| thnd | Thunderwing | Fast movement |
| cycl | Cycloptron | Glowing core |
| frost | Frostback | Cryo breath |

## Building Styles

- **Glass** - Modern skyscrapers
- **Brick** - Industrial with chimneys
- **Stone** - Historic with peaked roofs
- **Stucco** - Warm residential
- **Concrete** - Brutalist architecture

## Nostalgic Animation Themes

Apply atmospheric skins inspired by classic shows:

| Theme ID | Source | Atmosphere |
|----------|--------|------------|
| TH_GOTHAM | Batman TAS | Rain, bat signal, noir |
| TH_PRIMAL | Primal | Volcanic red, falling ash |
| TH_MK | Mortal Kombat | Dark, flames, blood |
| TH_PPG | Powerpuff Girls | Bright cyan, Chemical X flashes |
| TH_ROCKO | Rocko's Modern Life | Mint green, sunny suburbs |
| TH_ZELDA | Legend of Zelda | Forest greens, magic |
| TH_PIRATE | Pirates of Dark Water | Teal waters, gold accents |
| TH_RENSTIMPY | Ren & Stimpy | Dark, grotesque, static |
| TH_GOOSEBUMPS | Goosebumps | Moonlit horror, fog |
| TH_JACK | Samurai Jack | Ink black, minimalist |
| TH_RICKMORTY | Rick and Morty | Portal green, sci-fi chaos |
| TH_CRASH | Crash Bandicoot | Jungle orange, wumpa fruits |
| TH_MARIO | Super Mario | Bright sky, coins |

Each theme modifies:
- Sky gradient and clouds
- Building colors and window glow
- Weather effects (rain, ash, fog)
- Particle colors
- Kaiju glow effects

## Resource System

Destroying buildings yields: Bones, Quartz, Diamonds, Gold, Oil

## Browser Support

Requires ES6 modules: Chrome 80+, Firefox 75+, Safari 14+, Edge 80+

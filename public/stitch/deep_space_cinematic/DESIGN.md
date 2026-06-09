---
name: Deep Space Cinematic
colors:
  surface: '#0c1324'
  surface-dim: '#0c1324'
  surface-bright: '#33394c'
  surface-container-lowest: '#070d1f'
  surface-container-low: '#151b2d'
  surface-container: '#191f31'
  surface-container-high: '#23293c'
  surface-container-highest: '#2e3447'
  on-surface: '#dce1fb'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#dce1fb'
  inverse-on-surface: '#2a3043'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#ffb3ad'
  on-secondary: '#68000a'
  secondary-container: '#a40217'
  on-secondary-container: '#ffaea8'
  tertiary: '#ffb786'
  on-tertiary: '#502400'
  tertiary-container: '#df7412'
  on-tertiary-container: '#461f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#ffdad7'
  secondary-fixed-dim: '#ffb3ad'
  on-secondary-fixed: '#410004'
  on-secondary-fixed-variant: '#930013'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#0c1324'
  on-background: '#dce1fb'
  surface-variant: '#2e3447'
  starlight: '#f8fafc'
  void: '#000000'
  warning-gold: '#FFD700'
  success-green: '#00FF00'
typography:
  display-hero:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
  data-point:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  grid-margin: 2rem
  gutter: 1.5rem
  sidebar-width: 320px
  panel-padding: 1.25rem
---

## Brand & Style

This design system is engineered to evoke the awe of interstellar exploration through a "Deep Space Cinematic" aesthetic. It targets space enthusiasts, researchers, and armchair explorers who demand a high-fidelity, data-rich experience that feels like a futuristic scientific dashboard.

The visual style is a hybrid of **Glassmorphism** and **High-Contrast Scientific Overlays**. It utilizes deep, infinite backgrounds to simulate the vacuum of space, layered with translucent, glowing interfaces that suggest holographic projections. The emotional response is one of precision, curiosity, and the vast scale of the cosmos. Every element is designed to feel like a functional part of a spacecraft's bridge or a mission control monitoring station.

## Colors

The palette is anchored by "Void Black" and "Deep Space Black," providing an infinite canvas that allows the UI to float. 

- **Primary (Electric Blue):** Used for interactive elements, data paths, and active mission states. It should vibrate against the dark background.
- **Secondary (NASA Red):** Reserved for critical alerts, propulsion indicators, and high-priority mission markers.
- **Starlight White:** Used for high-contrast labels and primary data points to ensure maximum legibility against dark voids.
- **Glass Tint:** Semi-transparent layers should use a desaturated version of the primary blue at very low opacity (5-10%) to create the glass effect.

## Typography

The typography strategy pairs the structural clarity of **Inter** with the technical, monospaced precision of **JetBrains Mono**. 

- **Inter** handles all narrative and structural headings, providing a modern, premium feel. 
- **JetBrains Mono** is used for all "scientific" data, including coordinates, timestamps, and technical specifications. 
- Use **all-caps** with increased letter spacing for labels to mimic engineering blueprints and military-grade hardware interfaces.

## Layout & Spacing

This design system utilizes a **Fixed Grid** with floating scientific overlays. The layout is inspired by HUD (Heads-Up Display) configurations, where essential data is pushed to the periphery to keep the central "viewport" clear for 3D exploration.

- **Desktop:** A 12-column grid with wide 32px margins. Sidebars are treated as floating glass panels rather than fixed blocks.
- **Mobile:** Elements reflow into a single-column stack, but "Critical Telemetry" labels remain pinned to the corners of the viewport to maintain the HUD feel.
- **Spacing Rhythm:** Use a strict 8px base unit. Gaps between glass modules should be consistent to suggest a modular, interlocking system.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and **Light-source simulation**. Instead of traditional shadows, surfaces are defined by:

1.  **Backdrop Blurs:** High-strength (20px-40px) blurs on containers to separate UI from the 3D space background.
2.  **Inner Glows:** Subtle 1px borders with a 0.1 to 0.2 opacity of the Electric Blue color, simulating light catching the edge of a glass pane.
3.  **Additive Blending:** UI elements should feel luminous. Use "Screen" or "Addition" blend modes for glow effects and data lines to simulate light-based projections.
4.  **Z-Axis Stacking:** Higher priority panels should have a slightly lighter background tint and a more pronounced outer glow to indicate they are "closer" to the user.

## Shapes

The shape language is primarily **Soft (0.25rem)** to maintain a technical, engineered look while avoiding the harshness of absolute sharp corners. 

- **Geometric Precision:** Use hexagons or chamfered corners (45-degree cuts) sparingly for specialized mission badges or status indicators.
- **Infinite Lines:** Use thin, 1px horizontal and vertical lines that extend to the edge of the screen to ground the UI in a "coordinate system."
- **Circular Elements:** Use for orbital paths and planetary selection reticles, always rendered as thin, glowing strokes.

## Components

### Buttons & Interaction
- **Primary Action:** Transparent background with a solid 1px Electric Blue border and a subtle outer glow. On hover, the background fills with a low-opacity blue tint.
- **Ghost Buttons:** JetBrains Mono text with "bracket" styling on either side (e.g., `[ INITIATE JUMP ]`).

### Cards & Panels
- **Planet Detail Cards:** Features a blurred glass background, a top-aligned secondary "NASA Red" accent line for status, and monospaced data fields.
- **Mission Overview Grids:** Tight, dense information blocks separated by low-opacity "starlight" dividers.

### Specialized Navigation
- **Vertical Glowing Timeline:** A thin vertical line on the left or right edge. Active events are marked by a glowing blue node that "pulses" slightly.
- **Reticles:** Crosshair elements that appear when hovering over astronomical bodies, displaying real-time distance calculations in JetBrains Mono.

### Inputs
- **Scientific Inputs:** Dark, recessed fields with a "scanning" animation on focus. Use Electric Blue for the cursor and selection states.
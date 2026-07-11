---
name: Seermai
colors:
  surface: '#faf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#faf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f4ef'
  surface-container: '#efeee9'
  surface-container-high: '#e9e8e3'
  surface-container-highest: '#e3e3de'
  on-surface: '#1b1c19'
  on-surface-variant: '#414846'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#717976'
  outline-variant: '#c0c8c5'
  surface-tint: '#41655e'
  primary: '#00221d'
  on-primary: '#ffffff'
  primary-container: '#123832'
  on-primary-container: '#7ca29a'
  inverse-primary: '#a7cec6'
  secondary: '#805610'
  on-secondary: '#ffffff'
  secondary-container: '#fec576'
  on-secondary-container: '#794f08'
  tertiary: '#32150c'
  on-tertiary: '#ffffff'
  tertiary-container: '#4b291f'
  on-tertiary-container: '#c08f81'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c3ebe1'
  primary-fixed-dim: '#a7cec6'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#294d47'
  secondary-fixed: '#ffddb4'
  secondary-fixed-dim: '#f5bc6f'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#633f00'
  tertiary-fixed: '#ffdbd1'
  tertiary-fixed-dim: '#f0baab'
  on-tertiary-fixed: '#30130a'
  on-tertiary-fixed-variant: '#633d32'
  background: '#faf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e3e3de'
typography:
  display-lg:
    fontFamily: Literata
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Literata
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Literata
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Literata
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1440px
---

## Brand & Style
The design system for this platform is built on a foundation of "Quiet Authority." It targets high-level enterprise operations, moving away from the loud, saturated aesthetics of traditional SaaS toward a calm, editorial, and timeless environment. 

The visual direction combines **Minimalism** with **Tactile/Skeuomorphic** nuances—specifically inspired by high-end stationery and technical engineering tools. It balances the precision of developer-centric tools like Linear with the refined, humanist warmth of luxury publishing. The emotional goal is to make workforce management feel like an act of curation rather than a chore.

## Colors
The palette is grounded in "Ink Teal" and "Paper," moving away from pure blacks and whites to reduce eye strain and establish a premium, physical feel.

- **Background (Ink Teal):** Used for high-impact sidebar navigation, primary actions, and header bars to ground the interface.
- **Paper & Surface:** The canvas uses a slightly warm off-white (#F5F4EF) to mimic premium stock, while interactive cards and modals use pure white (#FFFFFF) to create a clear "lift" from the page.
- **Accent (Brass):** Reserved for moments of celebration, successful status indicators, or subtle highlights. It should be used sparingly to maintain its value.
- **Hairlines:** All borders use a low-contrast, warm grey-beige to maintain structure without cluttering the visual field.

## Typography
This design system employs a sophisticated serif/sans-serif pairing. **Literata** (selected as the closest match for the desired serif aesthetic) provides an authoritative, editorial feel for headings and brand moments. **Inter** handles the heavy lifting of enterprise data, ensuring maximum legibility in complex tables and forms.

Use tight tracking for display serifs to create a "custom-set" look. Use generous line height for body text to ensure the "calm" brand pillar is maintained during long reading sessions.

## Layout & Spacing
The system uses a **Fixed Grid** philosophy on desktop to maintain an editorial feel, centered within the viewport. 

- **Grid Pattern:** Apply a subtle 24px "Engineering Paper" grid texture to the `#F5F4EF` background. This grid should be rendered as 0.5px lines in `#E5E2D5`.
- **Rhythm:** All spacing must be multiples of 4px. Use 24px gutters consistently between cards and modules.
- **Responsive Behavior:** On mobile, margins shrink to 16px and the grid collapses to a single column. Cards should lose their 12px radius and become full-width to maximize screen real estate if necessary.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and very subtle shadows rather than aggressive light sources.

- **The Base:** The engineering grid background.
- **Level 1 (Cards):** Pure white surfaces with a 1px border of `#E5E2D5`. Shadows are "Ambient"—low-opacity (4%), large blur (20px), with a slight vertical offset (4px) to simulate a soft overhead light.
- **Level 2 (Modals/Popovers):** Higher contrast shadows (8% opacity) to distinguish them from the base cards. 
- **The "Glass" Exception:** For floating utility bars (like a command menu), use a backdrop blur (12px) with 90% opacity white to maintain the feeling of light passing through paper.

## Shapes
A consistent **12px (0.75rem) radius** is the standard for cards and major containers, providing a modern, friendly touch to the professional layout. 

- **Interactive Elements:** Buttons and input fields should follow a slightly tighter 8px radius to feel more precise.
- **Tags/Chips:** Should be fully rounded (pill-shaped) to distinguish them from actionable buttons.

## Components
- **Buttons:**
  - *Primary:* Ink Teal (#123832) background with White text. No border. On hover, a subtle scale-down (98%) to feel "tactile."
  - *Secondary:* White background with Ink Teal border (1px) and text.
- **Input Fields:** Use a 1px border in `#E5E2D5`. On focus, the border transitions to `#123832` with a 2px "halo" (shadow) of the same color at 10% opacity. Label typography should be `label-sm`.
- **Cards:** White background, 12px radius, subtle 1px border. The header of the card can optionally have a 1px bottom border to separate titles from content.
- **Lists:** Data rows should be separated by 1px hairlines. High-density tables should use `body-md` Inter for data and `label-sm` for headers.
- **Status Indicators:** Use the Brass (#B8863E) color for active or highlighted states. Use a soft sage green for "Success" and a muted clay red for "Errors" to keep within the organic, earthy palette.
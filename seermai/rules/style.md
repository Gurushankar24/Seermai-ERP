# Seermai ERP Styling Architecture Guide

This document defines the structure, design system tokens, and best practices for styling within the Seermai ERP application.

---

## 1. Directory Structure & File Roles

The styling system is split into two areas: **Modular partials (the kitchen)** and the **global entry point (the final dish)**.

```
seermai/
├── src/
│   ├── styles.scss                 <-- Global entry point (compiled & sent to browser)
│   └── app/
│       └── styles/                 <-- Absolute source of truth for styles
│           ├── README.md           <-- This guide
│           ├── _variables.scss     <-- Design tokens (colors, margins, typography)
│           ├── _buttons.scss       <-- Global button component classes
│           ├── _animations.scss    <-- Global keyframe animations & spinners
│           └── _mixins.scss        <-- Structural utility blueprints (flex-center, card)
```

### A. The Styles Warehouse (`src/app/styles/`)
All files inside this folder start with an underscore (e.g., `_variables.scss`). In Sass, the underscore marks the file as a **partial**. 
* **Partial Files:** These are not compiled by Angular into standalone CSS files. They are modules of code designed to be imported and reused by other files.
* **Source of Truth:** This directory is the single source of truth for variables, buttons, and layout utilities.

### B. The Global entry point (`src/styles.scss`)
This file does **not** have an underscore. Angular compiles this file directly into the global CSS bundle loaded by the browser.
* **Role:** It acts as the "manager" that uses (`@use`) the partial files and registers them globally, alongside browser resets and basic body styles.

---

## 2. The Kitchen vs. Cake Analogy

If you are new to Sass, think of the architecture like this:

| File / Folder | Role | Analogy |
| :--- | :--- | :--- |
| **`src/app/styles/`** | Blueprints (`_variables.scss`, `_buttons.scss`) | **The Kitchen Jars:** Jars of salt, flour, and sugar. You do not serve these raw to your guests. |
| **`src/styles.scss`** | Global Compiled stylesheet | **The Baked Cake:** It pulls the ingredients from the kitchen, mixes them, bakes them, and serves the final cake to the browser. |

---

## 3. Design Tokens & Variables

All style variables live in `src/app/styles/_variables.scss`. We use the **Quiet Authority** editorial palette:

### Brand Colors
* `$ink-teal` (`#123832`) — Primary branding green/teal.
* `$paper` (`#F5F4EF`) — Warm off-white background canvas.
* `$surface` (`#FFFFFF`) — White color for cards/modals.
* `$ink` (`#1C2321`) — Off-black color for text.
* `$muted` (`#6B6F66`) — Sage/gray-green for secondary text.
* `$muted-light` (`#8A8778`) — Muted gold/beige for footer labels.
* `$brass` (`#B8863E`) — Warm brass for active states and accent decorations.
* `$hairline` (`#D8D6CC`) — Warm low-contrast gray for card borders.

### Typography
* `$font-heading` — Literata (Serif font for branding and titles).
* `$font-body` — Inter (Sans-serif font for table data, inputs, and paragraphs).

### Border Radii
* `$radius-sm` (`8px`) — Used for buttons and input fields (feels precise).
* `$radius-md` (`12px`) — Used for cards and containers (feels friendly).
* `$radius-lg` (`20px`) — Used for large overlays/modals.

---

## 4. How to Use Variables in Components

When writing styles for a new component (e.g., `login.scss` or `toast.scss`), always import the dictionary file at the top using `@use` and consume the Sass variables directly.

### Example: `my-component.scss`
```scss
// 1. Import variables (adjust path depth depending on where your file is located)
@use '../../../styles/variables' as *;

.my-card {
  background-color: $surface;     // resolves to #FFFFFF
  border: 1px solid $hairline;    // resolves to #D8D6CC
  border-radius: $radius-md;      // resolves to 12px
  font-family: $font-body;        // resolves to 'Inter', sans-serif
  color: $ink;                    // resolves to #1C2321
}
```

---

## 5. Architectural Best Practices

1. **No Runtime CSS Variables:** We do not use `:root { --variable: ... }` custom properties. All style resolution happens at compile-time for high performance and build-time safety.
2. **Build-Time Type Safety:** If you misspell a Sass variable (e.g., `$ink-tel`), the Angular compiler will throw an error immediately and stop the build. This prevents UI visual bugs from reaching users.
3. **No Local Color Definitions:** Never write hardcoded color hex values (like `#123832`) directly in component stylesheets. Always use their variable names (`$ink-teal`).

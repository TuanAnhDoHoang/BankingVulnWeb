---
name: Secure Trust & Precision
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#434654'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#285ab9'
  on-secondary: '#ffffff'
  secondary-container: '#709bfe'
  on-secondary-container: '#003179'
  tertiary: '#7b2600'
  on-tertiary: '#ffffff'
  tertiary-container: '#a33500'
  on-tertiary-container: '#ffc6b2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#d9e2ff'
  secondary-fixed-dim: '#b1c6ff'
  on-secondary-fixed: '#001946'
  on-secondary-fixed-variant: '#00419d'
  tertiary-fixed: '#ffdbcf'
  tertiary-fixed-dim: '#ffb59b'
  on-tertiary-fixed: '#380d00'
  on-tertiary-fixed-variant: '#812800'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  money-display:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style
This design system is engineered for a high-stakes financial environment where security, clarity, and reliability are paramount. The brand personality is authoritative yet accessible, evoking a sense of institutional stability through a **Corporate/Modern** aesthetic. 

The visual strategy focuses on a "Safety First" approach: heavy use of whitespace to reduce cognitive load, a disciplined color palette to signify professional rigor, and a clear mathematical rhythm in layout. The UI should feel like a premium banking tool—precise, fast, and unshakeably secure. The target audience includes both retail banking users seeking simplicity and corporate clients requiring high-density financial data visualization.

## Colors
The color strategy revolves around "Trust Blue," a high-saturation blue that communicates intelligence and stability. 

- **Primary (#0052CC):** Used for primary actions, active navigation states, and brand reinforcement.
- **Secondary (#0747A6):** A deeper shade reserved for hover states and institutional headers to provide depth.
- **Neutral Palette:** We utilize a cool-toned gray scale. Backgrounds remain clean white (#FFFFFF) to ensure maximum contrast for financial figures.
- **Semantic Colors:** Critical for banking. Green is used for credit/deposits, Red for debits/errors, and Amber for pending transactions or security warnings.

## Typography
We use **Inter** exclusively for its exceptional legibility in data-heavy interfaces and its comprehensive support for Vietnamese diacritics.

The hierarchy is built to emphasize monetary values. Use `money-display` for account balances to ensure they are the most prominent element on the screen. `label-md` is used for metadata and form headers to provide a clear structure without competing with the primary content. All typography adheres to a strict 4px baseline grid to maintain vertical rhythm.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop to ensure a controlled, professional presentation of financial dashboards, transitioning to a **Fluid Grid** for mobile devices.

- **Desktop:** 12-column grid, 1200px max-width, 24px gutters.
- **Mobile:** 4-column grid, 16px side margins.
- **Spacing Rhythm:** Based on an 8px scale. Padding within cards should be a consistent `md` (24px) to provide "breathing room" for dense data. Use `sm` (12px) for internal element grouping within components.

## Elevation & Depth
To maintain a modern and reliable feel, we use **Ambient Shadows** to create a subtle sense of z-axis hierarchy. Depth is used functionally, not decoratively.

- **Level 0 (Flat):** Main background and layout containers.
- **Level 1 (Low):** Standard cards and input fields. Shadow: `0 2px 4px rgba(0, 0, 0, 0.05)`.
- **Level 2 (Medium):** Hover states for interactive cards and navigation bars. Shadow: `0 4px 12px rgba(0, 0, 0, 0.08)`.
- **Level 3 (High):** Modals, dropdowns, and critical alerts. Shadow: `0 12px 24px rgba(0, 0, 0, 0.12)`.

We avoid heavy gradients; instead, we use subtle tonal shifts in the background (e.g., light gray #F4F5F7 for the page background and pure white #FFFFFF for cards) to separate content tiers.

## Shapes
The shape language balances friendliness with professionalism. 

A standard **12px (0.75rem)** radius is applied to all primary containers (cards, modals) to soften the "institutional" feel while maintaining a structured look. 
- **Small elements (Buttons, Inputs):** 8px radius.
- **Large containers (Cards):** 12px radius.
- **Status Tags/Chips:** Fully pill-shaped (999px) to distinguish them from interactive buttons.

## Components
- **Buttons:** Primary buttons use #0052CC with white text. Minimum height is 48px for accessibility. Secondary buttons use a subtle gray outline or a light blue ghost style.
- **Input Fields:** Use a 1px border (#DFE1E6) that thickens and changes to #0052CC on focus. Labels are always visible above the field in `label-md`. Error states must include a 1px red border and a descriptive error message in Vietnamese.
- **Cards:** The core of the banking experience. Cards must have a 12px radius, a Level 1 shadow, and 24px internal padding. They are used to group specific financial products (e.g., Savings Account, Credit Card).
- **Financial Lists:** Transaction history lists should use 16px vertical padding with a 1px divider between items. Typography should clearly differentiate the merchant name (Title-md) from the date (Body-sm).
- **Amount Indicators:** Positive amounts should use #36B37E with a "+" prefix. Negative amounts use the standard text color or #FF5630 for overdrawn states.
- **Status Chips:** Use high-legibility background tints (e.g., light green background with dark green text) to indicate transaction status: *Đã hoàn thành* (Completed), *Đang xử lý* (Processing), or *Bị từ chối* (Rejected).
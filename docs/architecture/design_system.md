# ANTIMATTER - Complete Design System

> [!NOTE]
> This document is the official Design System for ANTIMATTER. It merges the high-density data requirements of HubSpot/Zoho with the ultra-clean, minimalist aesthetics of Notion and ClickUp.

---

## 1. Design Philosophy
- **Premium & Modern:** Subtle glassmorphism, soft gradients for primary actions, and absolute pixel perfection.
- **Minimalist Data Density:** Information should be dense but highly readable. Use whitespace and typography to separate data, not heavy borders.
- **Fluid Theming:** Native support for seamless Light and Dark modes using HSL variables.

---

## 2. Color Palette (Tokens)

We use HSL values for precise control over lightness and saturation across themes.

### Brand Colors
- **Brand Primary (Indigo):** `hsl(238, 80%, 65%)` — Used for main CTAs, active states, and AI buttons.
- **Brand Secondary (Violet):** `hsl(260, 80%, 65%)` — Used in gradients paired with Primary.

### Light Mode
- **App Background:** `hsl(0, 0%, 98%)` (Very light gray, reduces eye strain compared to pure white)
- **Surface / Card Background:** `hsl(0, 0%, 100%)` (Pure white for elevated elements)
- **Text Primary:** `hsl(240, 10%, 10%)` (Near black)
- **Text Muted:** `hsl(240, 5%, 45%)`
- **Border / Glass:** `rgba(0, 0, 0, 0.08)`

### Dark Mode
- **App Background:** `hsl(240, 10%, 4%)` (Deep space black)
- **Surface / Card Background:** `hsl(240, 10%, 7%)` (Slightly elevated for cards)
- **Text Primary:** `hsl(0, 0%, 95%)` (Off-white)
- **Text Muted:** `hsl(240, 5%, 65%)`
- **Border / Glass:** `rgba(255, 255, 255, 0.1)`

### Semantic Colors
- **Success (Green):** `hsl(142, 71%, 45%)` — Deal won, Paid invoice.
- **Error (Red):** `hsl(348, 83%, 47%)` — Overdue, Failed action.
- **Warning (Orange):** `hsl(38, 92%, 50%)` — Pending review, Low balance.
- **Info (Blue):** `hsl(214, 95%, 50%)` — General notifications.

---

## 3. Typography

- **Primary Font:** `Inter` (Sans-serif) - chosen for exceptional legibility in dense SaaS tables.
- **Numbers/Metrics Font:** `JetBrains Mono` or `Inter Tabular Nums` - ensures financial data aligns perfectly in tables.

### Scale
- **H1 (Dashboard Titles):** 28px, SemiBold (600), Tight Tracking.
- **H2 (Card Titles):** 18px, Medium (500).
- **Body / Base:** 14px, Regular (400) — Standard for tables and forms.
- **Small / Metadata:** 12px, Medium (500), Uppercase (for table headers and status badges).

---

## 4. Component Library

### Buttons
- **Primary:** Linear gradient (`Brand Primary` to `Brand Secondary`), white text, soft shadow. Slight upward transform on hover (`translateY(-1px)`).
- **Secondary (Outline):** Transparent background, 1px solid border matching `Border / Glass`, text uses `Text Primary`.
- **Ghost (Tertiary):** No border, no background. Background shifts to `rgba(255,255,255,0.05)` on hover. Used in sidebars and tables.
- **AI Action (`✨`):** Primary button styling with an animated subtle background glow.

### Cards & Dashboards Widgets
- **Style:** Glassmorphic. Surface background with a `backdrop-filter: blur(12px)`.
- **Border:** 1px solid `Border / Glass`.
- **Shadow (Light Mode):** `0 4px 20px rgba(0, 0, 0, 0.03)`
- **Shadow (Dark Mode):** `0 4px 20px rgba(0, 0, 0, 0.2)`
- **Border Radius:** `12px` (Soft but professional).

### Tables
- **Header:** Sticky top, 12px uppercase text, `Text Muted`, 1px border bottom.
- **Rows:** 14px text. Zebra striping is banned. Instead, use a subtle background color change on row `:hover`.
- **Alignments:** Text left-aligned. Financials and numbers right-aligned. Badges center-aligned.

### Forms & Inputs
- **Inputs:** Height `40px`. Transparent background with a `Border / Glass` border.
- **Focus State:** Border changes to `Brand Primary` with a soft 3px box-shadow outer ring `rgba(99, 102, 241, 0.15)`. No default browser outlines.
- **Labels:** Floating above the input, 12px, `Text Muted`.

### Navigation & Sidebar
- **Sidebar:** Fixed width (260px). Background matches `App Background` but separated by a 1px right border. 
- **Active State:** Sidebar items highlight with a very soft `Brand Primary` background (`opacity: 0.1`) and `Brand Primary` text color. A 3px left-border indicator appears on the active item.
- **Topbar:** Height `64px`. Sticky. Contains the global Cmd+K search bar (centered) and user profile/actions (right).

---

## 5. Micro-Interactions
- **Transitions:** All color, background, and border changes must use `transition: all 0.2s ease-in-out`.
- **Skeletons:** Data fetching should not use spinners. Use shimmer skeleton loaders that match the exact layout of the incoming data (e.g., table row skeletons) to prevent layout shift.

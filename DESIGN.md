---
name: Catálogo de productos
description: Dark catalog panel with a committed indigo rail, a canvas work area, and a receiving slip for the latest change.
colors:
  canvas: "#08090a"
  ink: "#f7f8f8"
  ink-soft: "#8a8f98"
  surface: "#101113"
  surface-hover: "#1a1b1f"
  field: "#08090a"
  line: "rgba(255, 255, 255, 0.08)"
  quiet-hover: "rgba(255, 255, 255, 0.06)"
  shade: "rgba(0, 0, 0, 0.64)"
  accent: "#5e6ad2"
  accent-hover: "#717bf0"
  accent-ink: "#ffffff"
  focus: "#5e6ad2"
  selection: "rgba(94, 106, 210, 0.45)"
  status-soft: "rgba(94, 106, 210, 0.18)"
  status-ink: "#c9ccf8"
  rail: "#22275a"
  rail-ink: "#f4f6ff"
  rail-soft: "#d5d9f7"
  rail-line: "rgba(244, 246, 255, 0.16)"
  rail-hover: "rgba(244, 246, 255, 0.08)"
  rail-active: "rgba(244, 246, 255, 0.14)"
  danger: "#ffb4bc"
  danger-fill: "#9f1239"
  danger-fill-hover: "#881337"
  danger-ink: "#ffffff"
  danger-soft: "rgba(159, 18, 57, 0.32)"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "-0.011em"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "-0.011em"
rounded:
  sm: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.75rem"
spacing:
  "1": "0.25rem"
  "1.5": "0.375rem"
  "2": "0.5rem"
  "2.5": "0.625rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2rem"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2rem"
  button-quiet-hover:
    backgroundColor: "{colors.quiet-hover}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2rem"
  button-danger:
    backgroundColor: "{colors.danger-fill}"
    textColor: "{colors.danger-ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2rem"
  button-danger-hover:
    backgroundColor: "{colors.danger-fill-hover}"
    textColor: "{colors.danger-ink}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2rem"
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 0.75rem"
    height: "2.25rem"
  banner-error:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.75rem"
  banner-status:
    backgroundColor: "{colors.status-soft}"
    textColor: "{colors.status-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.75rem"
  nav-link:
    textColor: "{colors.rail-soft}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.625rem"
  nav-link-current:
    backgroundColor: "{colors.rail-active}"
    textColor: "{colors.rail-ink}"
    rounded: "{rounded.md}"
    padding: "0.5rem 0.625rem"
  rail:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.rail-ink}"
    width: "15.5rem"
  vale:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "1.25rem"
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "1.25rem"
    width: "28rem"
---

# Design System: Catálogo de productos

## Overview

**Creative North Star: "El vale de recepción"**

The catalog is a dark operating panel. The signature is the receiving slip: the latest change, with the description set large, the UPC in tabular figures, the category codes, and the person who modified it. The slip sits on the canvas and the surface. The rail beside it is a committed indigo field, and its text is lavender tinted by that same indigo.

Inter is the only work face. The density is operational: a short bar, controls 2rem high, and working text at 13px. The rail carries the name Catálogo, the links Inicio and Productos, and, at the foot, the role and Cerrar sesión. The bar names the section. When the role maintains the catalog, the write action sits at the far end of the bar. Below 48rem the rail becomes a drawer. The interface is in Spanish, and there is no logo.

Depth is a tone step. The canvas rises to the surface across a white hairline, and resting surfaces stay flat. The dialog is the only shadow. The home opens on the slip. A row of equal metric cards is a confirmed rejection.

**Key Characteristics:**

- Committed indigo rail with lavender text, and a canvas work area with a raised surface
- Inter, from the 1.65rem slip to 15px titles, 13px working text, and 12px meta
- Flat surfaces, hairline borders, and a single dialog shadow
- 0.375rem controls and 0.75rem panels
- Tabular figures on UPC codes, counts, and dates
- A drawer rail below 48rem, and a write action only for the maintaining role

## Colors

One indigo, split into a work accent and a committed rail, on a near-black canvas. Field wells reuse the canvas color. Canvas focus reuses the work indigo. Danger labels and accent labels share white. The stylesheet keeps those as separate variables.

### Primary

- **Work Indigo** (#5e6ad2): the primary button, the caret, and the category measure. Canvas focus uses this same indigo.
- **Work Indigo Lift** (#717bf0): the primary button hover.
- **Accent Ink** (#ffffff): the label on a primary fill.
- **Indigo Selection** (rgba(94, 106, 210, 0.45)): text selection, with catalog ink on top of it.
- **Status Wash** (rgba(94, 106, 210, 0.18)) and **Status Lavender** (#c9ccf8): the status banner.

### Secondary

- **Committed Indigo** (#22275a): the rail field, full height.
- **Rail Lavender** (#f4f6ff): the rail name, the current link, and the focus ring on the rail.
- **Tinted Lavender** (#d5d9f7): resting rail links, the role, and sign-out.
- **Rail Hairline** (rgba(244, 246, 255, 0.16)): the divider above the rail foot.
- **Rail Hover** (rgba(244, 246, 255, 0.08)) and **Rail Active** (rgba(244, 246, 255, 0.14)): link states on the rail.

### Tertiary

- **Danger Rose** (#ffb4bc): error text, the error banner text, and the border of an invalid field.
- **Danger Fill** (#9f1239) and **Danger Fill Hover** (#881337): the danger button.
- **Danger Ink** (#ffffff): the label on the danger fill.
- **Danger Wash** (rgba(159, 18, 57, 0.32)): the error banner ground.

### Neutral

- **Catalog Canvas** (#08090a): the page ground and the field well.
- **Catalog Ink** (#f7f8f8): primary text on the canvas.
- **Soft Ink** (#8a8f98): secondary text, placeholders, and the UPC on the slip.
- **Work Surface** (#101113): panels, the slip, the table, quiet buttons, and dialogs.
- **Surface Hover** (#1a1b1f): a product-table row under hover or focus.
- **Hairline** (rgba(255, 255, 255, 0.08)): borders and dividers on the canvas.
- **Quiet Hover** (rgba(255, 255, 255, 0.06)): hover on quiet buttons and list rows.
- **Scrim** (rgba(0, 0, 0, 0.64)): the drawer overlay and the dialog backdrop.

### Named Rules

**The Committed Rail Rule.** The rail is one solid indigo field. Its text, hairline, hover, and active wash are tints of the rail lavender.

**The One Accent Rule.** Work indigo is the only accent. It colors primary actions, the canvas focus ring, the caret, text selection, and the category measure.

## Typography

**Display Font:** Inter (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Inter (with ui-sans-serif, system-ui, sans-serif)

**Character:** One face, slightly tight, at operational sizes. The slip is the only large line. Codes and counts take tabular figures; the UPC on the slip also opens its tracking.

### Hierarchy

- **Display** (medium, 1.65rem, line-height 1.25, tracking -0.03em): the slip description, and the empty-catalog line in that same size.
- **Headline** (medium, 1rem, line-height 1.5, tracking -0.03em): the rail name, Catálogo. Dialog titles use this size and weight at tracking -0.02em.
- **Title** (medium, 15px, tracking -0.02em): the bar title and the home section headings. The UPC on the slip is 15px in the soft ink, at weight 400, with tracking 0.04em and tabular figures.
- **Body** (regular, 13px, tracking -0.011em): working text, controls, fields, banners, table cells, and the tally under the slip. Controls and rail links set this size at weight 500. The body element supplies the tracking.
- **Label** (regular, 12px, tracking -0.011em): the role in the rail foot, the manager note under the bar on a narrow screen, detail labels, and column headers. Column headers set this size at weight 500.

### Named Rules

**The One Face Rule.** Inter is the only typeface. The fallback stack is ui-sans-serif, system-ui, sans-serif.

**The Tabular Code Rule.** UPC codes, counts, and catalog dates use tabular figures. On the slip the UPC is 15px, in the soft ink, with 0.04em tracking.

## Layout

The signed-in shell fills the viewport (`h-svh`) and does not scroll as a page. A 15.5rem rail sits on the left. The column on the right is a bar over a work region. The bar is at least 3.5rem, with 0.75rem of horizontal padding, stepping to 1.25rem from 48rem. The section name truncates. The manager note sits under the name below 40rem and beside it from 40rem, in soft ink. The write action, when present, is the last item in the bar.

The work region scrolls inside itself. Home inset is 1rem, and 1.5rem from 48rem. The product list inset is 1rem, and 1.25rem from 48rem, with 0.75rem between the filters, the table, and the pager. Home sections stack with 2rem between them. From 64rem the slip and the category list sit on one row: the slip takes the wider track (`minmax(0, 1.45fr)`) and the category list the narrower (`minmax(16rem, 0.8fr)`), with 1.5rem between them. Recent changes run the full width underneath.

The spacing step is 0.25rem. The steps in use are 0.25rem, 0.375rem, 0.5rem, 0.625rem, 0.75rem, 1rem, 1.25rem, 1.5rem, and 2rem.

Breakpoints follow the stylesheet scale: 40rem, 48rem, and 64rem. Below 48rem the rail is a drawer, off-canvas until opened, over the scrim. Escape closes it. From 48rem the rail is in the flow. The drawer moves on `transform` for 200ms with `cubic-bezier(0.16, 1, 0.3, 1)`. `prefers-reduced-motion` removes that transition.

Sign-in reuses the rail colors on its own column. That column is 18rem from 48rem, the name there is 1.125rem, and the heading is 22px. The form panel caps at 400px. Those measures stay on that screen. Inicio and Productos use the shell tokens.

### Named Rules

**The Rail and Bar Rule.** The signed-in rail is 15.5rem and full height. The bar is at least 3.5rem, names the section, and holds the write action at the far end. That action is absent unless the role maintains the catalog. Below 48rem the rail is a drawer on the shade scrim.

**The Vale First Rule.** The home opens with one receiving slip. Catalog size is a single tally under the slip: products, categories, and subcategories.

## Elevation & Depth

Depth is tonal. The canvas is the ground, the surface is the group, and the hairline is the edge. Resting surfaces have no shadow. Scrollbar thumbs are `rgba(255, 255, 255, 0.28)` on a transparent track.

The dialog is the exception. Its panel casts `box-shadow: 0 24px 48px -24px rgba(0, 0, 0, 0.72)` and rises over the scrim. The entrance runs 180ms on `cubic-bezier(0.16, 1, 0.3, 1)`, from opacity 0 and 8px down. `prefers-reduced-motion` holds the dialog still and opaque. The scrim is the shade color, at z-index 30 for the drawer and 50 for the dialog. The drawer rail is z-index 40.

Focus on controls is a 2px ring: work indigo on the canvas, rail lavender on the rail. List rows use that ring inset. A product-table row uses a 2px outline in the work indigo, offset inward by 2px.

### Shadow Vocabulary

- **Dialog** (`box-shadow: 0 24px 48px -24px rgba(0, 0, 0, 0.72)`): the dialog panel only.

### Named Rules

**The Flat Work Rule.** Canvas and surface sit flat. Depth is the tone step plus the hairline. The dialog is the only shadow.

## Shapes

Corners step with the object. Controls, fields, banners, and rail links are gently curved (0.375rem). The product table is a step larger (0.5rem). The slip, home lists, the sign-in form, and the dialog are the panel radius (0.75rem). Sort controls in the table header use the small step (0.25rem).

Edges on the canvas are a 1px hairline. The rail foot uses the rail hairline. Category rows draw a 1px track in the hairline, with the work indigo filling that row's share of the peak and standing 0.5px past the track on each side.

### Named Rules

**The Radius Steps Rule.** Controls, fields, banners, and rail links use 0.375rem. The product table uses 0.5rem. Panels, the slip, lists, and the dialog use 0.75rem.

## Components

Controls are compact and operational: 2rem tall, 13px medium, a 2px focus ring, and opacity 0.5 when disabled.

### Buttons

- **Shape:** gently curved (0.375rem), height 2rem, horizontal padding 0.75rem, 13px medium.
- **Primary:** work indigo ground, accent ink label. Hover moves to work indigo lift. This is Nuevo producto and Entrar.
- **Quiet:** surface ground, catalog ink, a 1px hairline ring. Hover uses the quiet wash.
- **Danger:** danger fill, danger ink. Hover uses the deeper fill.
- **Focus:** 2px work-indigo ring. Disabled controls drop to opacity 0.5.

### Cards / Containers

- **Corner Style:** panel radius (0.75rem). The product table uses 0.5rem.
- **Background:** work surface, on the catalog canvas.
- **Shadow Strategy:** flat. See Elevation.
- **Border:** 1px hairline.
- **Internal Padding:** 1.25rem on the slip, the dialog, and the sign-in form. The slip steps to 1.5rem from 48rem.
- **Category row:** a code, a hairline share of the peak in work indigo, and a tabular count. Hover and focus use the quiet wash and an inset focus ring. The list caps near `min(24rem, 70vh)`.
- **Recent row:** the description, the tabular date, then the UPC, category, and who modified it, in soft ink.

### Inputs / Fields

- **Style:** height 2.25rem, 1px hairline, field well (the canvas color), 13px catalog ink, radius 0.375rem, horizontal padding 0.75rem. The label above is 13px soft ink, 0.375rem away. Placeholders use the soft ink.
- **Focus:** 2px work-indigo ring.
- **Error:** the border becomes danger rose, and the message under the field is danger rose.
- **Disabled:** opacity 0.5.

### Navigation

The rail is a 15.5rem column in committed indigo. The name is the headline. Links are 13px medium, radius 0.375rem, padding 0.5rem 0.625rem, stacked with 0.25rem between them. The current link is rail-active and rail lavender, marked as the current page. The others are tinted lavender and take the rail hover wash. Focus is a 2px rail-lavender ring. The foot is separated by the rail hairline and holds the role at 12px and Cerrar sesión, a full-width 2rem row in the same link colors. The rail's sections are Inicio and Productos.

The bar is the section title at the title size. Nuevo producto, when the role maintains the catalog, is the primary button at the far end. The manager sees the note Solo consulta and no write action.

### Vale

The receiving slip is the home's opening. The description is the display size and links to that product; hover underlines it, with the underline 0.18em below the line. Under it: the UPC at 15px, tabular, tracking 0.04em, in soft ink; the category and subcategory codes in catalog ink; then the modified date and Modificado por, in soft ink. A hairline separates the tally, which is 13px tabular: products, categories, and subcategories, with soft-ink separators. An empty catalog states that in the display size.

### Banners

- **Error:** danger wash, danger rose text, radius 0.375rem, padding 0.5rem 0.75rem, 13px. It announces.
- **Status:** status wash, status lavender, the same box. It reports a status.

### Dialog

A surface panel, panel radius, 1px hairline, padding 1.25rem, width up to 28rem, the dialog shadow, over the scrim. The title is 1rem medium at tracking -0.02em. Escape closes it. The entrance is the 180ms rise in Elevation.

### Product table

A surface container at radius 0.5rem with a 1px hairline. The table is 13px, at least 52rem wide, so the work region scrolls sideways. The header sticks, on the surface, with a hairline under it. Column labels are 12px medium. The description cell sticks to the left. UPC and dates are tabular. Row hover and row focus use surface hover. Row focus also draws the inward 2px outline.

## Do's and Don'ts

### Do:

- **Do** paint the signed-in rail at 15.5rem in the committed indigo, with rail lavender for text and the rail hairline at the foot.
- **Do** keep working groups on the surface, on the canvas, with the white hairline as the edge.
- **Do** set UPC codes, counts, and catalog dates in tabular figures.
- **Do** use a 2px focus ring: work indigo on the canvas, rail lavender on the rail.
- **Do** show Nuevo producto at the far end of the bar only when the role maintains the catalog, and show the note Solo consulta for the manager.

### Don't:

- **Don't** open a screen with a row of equal metric cards. Size belongs on the tally under the slip.
- **Don't** set rail text in the canvas ink. The rail uses its lavender.
- **Don't** add a second typeface, a second accent, or a shadow on a resting surface.
- **Don't** put write actions in the rail. The rail holds navigation, the role, and sign-out.
- **Don't** treat the sign-in column width, its 1.125rem name, or its 22px heading as the shell measure.

# Exhaustive Code Audit & Architectural Review Report
**Application:** An Affair of Foam & Honour (The Royal Society of Polyethylene Duellists)
**Audit Date:** December 2026
**Total Issues Identified:** 35

---

## Executive Summary
This document compiles the exhaustive code audit findings across all 28 modules, components, data stores, and utility scripts in the project. Each finding highlights concrete architectural risks, logical flaws, state edge cases, accessibility gaps, performance bottlenecks, or asset bundling vulnerabilities.

---

## Catalog of Identified Issues (1 – 35)

### 1. Vite Production Asset Path Failure (`src/data/artworks.ts`)
* **Description:** Artwork image URLs use runtime string concatenation (`import.meta.env.BASE_URL + "src/assets/images/..."`). 
* **Impact:** In production builds (`npm run build`), raw string paths referencing `src/assets/...` are not bundled or copied by Vite to `dist/`, causing 404 Not Found errors for all artwork images.

### 2. Index Underflow in Victorian Month Mapping (`src/components/CartelGenerator.tsx`)
* **Description:** `formatVictorianDateTime` extracts month parts and maps them via `MONTHS[(parseInt(mStr, 10) - 1)]`.
* **Impact:** If `mStr` evaluates to `"00"`, `parseInt("00", 10) - 1` results in `-1`, causing `MONTHS[-1]` to evaluate to `undefined` and generating malformed cartel text.

### 3. Corrupted ISO Timestamp Formatting on Touch Devices (`src/components/CartelGenerator.tsx`)
* **Description:** Touch-device custom date inputs slice `dayAndTime.slice(2)` when updating days.
* **Impact:** For single-digit days (e.g., `"4T06:00"`), slicing 2 characters strips both the digit and the `T` separator, breaking the ISO datetime string structure (`YYYY-MM-DDTHH:MM`).

### 4. Mobile Touch Scroll Trapping (`src/components/MasterpieceViewer.tsx`)
* **Description:** Applying `touch-none` to the image container when the magnifying loupe is active.
* **Impact:** Completely disables vertical scrolling on mobile touchscreens while the loupe is active, trapping users unless they find and tap the small "Exit Loupe" button.

### 5. Persistent Cartel Pre-Selection State (`src/components/MailOrderSection.tsx`)
* **Description:** When arriving from the Cartel Generator, `fromCartel` is set to `true`. After submitting an order and clicking "Place Another Requisition", `isSubmitted` resets, but `fromCartel` remains `true`.
* **Impact:** The banner stating *"Armament pre-selected according to Cartel of Challenge"* persists incorrectly across subsequent orders.

### 6. Silent Audio Context Failures (`src/utils/audio.ts`)
* **Description:** Synthesizer functions fail silently (`if (!ctx) return;`) when audio contexts are suspended or blocked.
* **Impact:** Users receive zero feedback when browser autoplay policies block Web Audio synthesis, making interactive simulation buttons appear unresponsive.

### 7. Missing Body Scroll Locking on Modals (`src/components/LightboxModal.tsx`)
* **Description:** `LightboxModal` renders a fullscreen overlay without locking body scrolling (`document.body.style.overflow`).
* **Impact:** Users can still scroll background page content underneath the modal overlay.

### 8. Unhandled Empty States on Filtered Lists (`src/components/RollOfInfamySection.tsx`)
* **Description:** Filtering disgraced villains in the Roll of Infamy lacks an empty state fallback.
* **Impact:** Selecting a status filter with zero matching records results in a completely blank grid with no explanatory feedback.

### 9. Missing Click-Away Handler for Mobile Navigation Drawer (`src/components/Navigation.tsx`)
* **Description:** The mobile navigation dropdown lacks an outside-click or backdrop dismissal listener.
* **Impact:** Users must explicitly click the close `X` button; clicking outside leaves the menu open, and resizing windows leaves the mobile menu state orphaned.

### 10. Lack of ARIA Accessibility Attributes on Custom Interactive Elements (`src/components/LibraryShelfSection.tsx`)
* **Description:** Book spine buttons in the Muniment Library lack `aria-pressed` or `aria-selected` state attributes.
* **Impact:** Screen reader users cannot discern which volume is currently active on the reading desk.

### 11. Inconsistent Screen Reader Accessibility (`aria-label` vs `title`) (`src/components/MasterpieceViewer.tsx`)
* **Description:** Icon-only navigation buttons rely solely on `title="..."` attributes instead of explicit `aria-label`.
* **Impact:** Screen readers do not reliably announce `title` attributes on button elements, breaking accessibility for visually impaired users.

### 12. Tight Coupling of Hardcoded Audio Timing Delays (`src/components/DuelStrokeSimulator.tsx`)
* **Description:** Audio timing offsets (`0.11`, `0.13`, `0.09`) are hardcoded directly inside UI maneuver definitions.
* **Impact:** Tight coupling between UI components and audio timing makes maintaining sound-to-animation synchronization fragile.

### 13. Discoverability of Horizontally Scrollable Navigation (`src/components/Navigation.tsx`)
* **Description:** The primary desktop/tablet navigation bar uses `overflow-x-auto no-scrollbar` for 13 items.
* **Impact:** On tablet viewports, items overflow horizontally with no visual scrollbar or indicator, hiding navigation items from users.

### 14. Missing Fallback for Missing Artwork Images (`src/components/MasterpieceViewer.tsx`, `GalleryGrid.tsx`)
* **Description:** Image elements lack `onError` error-handling event listeners.
* **Impact:** If an image fails to load, the UI displays a broken image icon rather than an elegant placeholder.

### 15. Unmemoized Filtering and Computations (`src/components/GalleryGrid.tsx`)
* **Description:** Filtering artwork lists runs directly on every render without `useMemo`.
* **Impact:** Minor performance overhead during category switching and re-renders.

### 16. Uncleaned Timer References on Component Unmount (`src/components/MasterpieceViewer.tsx`)
* **Description:** `window.setTimeout` timers created for thwack toasts lack `useEffect` cleanup returns.
* **Impact:** Potential memory leak or state update on unmounted components if unmounted while a timeout is pending.

### 17. Insufficient Alt Text Descriptive Granularity (`src/components/LightboxModal.tsx`, `GalleryGrid.tsx`)
* **Description:** Image alt descriptions rely solely on `artwork.title` without describing specific visual composition or restoration attributes.
* **Impact:** Reduced accessibility for visually impaired users examining fine art details.

### 18. Lack of Focus Trap in Fullscreen Lightbox Modal (`src/components/LightboxModal.tsx`)
* **Description:** The `LightboxModal` does not trap keyboard focus within its overlay when open.
* **Impact:** Keyboard users can tab out of the modal into background elements while the backdrop is active.

### 19. Hardcoded Magic String Selectors for DOM Scrolling (`src/App.tsx`)
* **Description:** `scrollToSection` relies on hardcoded string IDs (`"masterwork"`, `"gallery"`, etc.).
* **Impact:** If section IDs are refactored or mistyped, smooth scrolling fails silently with no warning or fallback.

### 20. Unsynchronized Browser History & URL State (`src/App.tsx`, `MasterpieceViewer.tsx`)
* **Description:** Programmatic artwork selection (`setActiveArtwork`) updates React state without updating browser URL hashes or history states.
* **Impact:** Direct linking to specific artworks or using browser back/forward buttons for gallery navigation is unsupported.

### 21. Hardcoded External Image Dependencies & CORS Policy Risks (`src/data/artworks.ts`)
* **Description:** Artwork images rely on external URLs with `referrerPolicy="no-referrer"`.
* **Impact:** If image host CDNs change or tokens expire, artwork images will fail to load globally.

### 22. Missing Debounce / Throttling on Rapid Action Clicks (`src/components/DuelStrokeSimulator.tsx`)
* **Description:** Rapidly clicking "Execute Stroke" triggers overlapping audio synthesizer calls and state increments without debounce.
* **Impact:** Can cause audio context distortion, clipping, or stuttering under rapid user interaction.

### 23. Lack of React Error Boundary Wrapper (`src/App.tsx`, `src/main.tsx`)
* **Description:** The application lacks a top-level React Error Boundary component.
* **Impact:** Any unhandled runtime exception in a sub-component results in a blank white screen rather than an error recovery UI.

### 24. Missing ARIA Live Regions for Dynamic Status Updates (`src/components/DuelStrokeSimulator.tsx`, `MailOrderSection.tsx`)
* **Description:** Dynamic text updates like thwack notices or requisition success messages lack `aria-live="polite"` or `role="status"`.
* **Impact:** Screen reader users are not alerted to asynchronous status changes on the page.

### 25. Non-Semantic Heading Hierarchy (`src/components/GovernanceSection.tsx`)
* **Description:** Heading levels (`h2`, `h3`, `h4`) skip levels or repeat improperly across institutional sections.
* **Impact:** Violates document outlining rules for assistive technologies and automated accessibility testing tools.

### 26. Uncontrolled Form Inputs with Local State Divergence (`src/components/CartelGenerator.tsx`)
* **Description:** Text inputs for names and titles lack length limits or sanitization against forbidden characters.
* **Impact:** Excessively long strings or special characters can break layout rendering in the exported PNG canvas.

### 27. Hardcoded Magic Numbers for Canvas Dimensions (`src/components/CartelGenerator.tsx`)
* **Description:** `handleExportPng` hardcodes canvas resolution (`1200×760px`) without scaling for `window.devicePixelRatio`.
* **Impact:** Exported PNG calling cards can appear rasterized or blurry on high-DPI (Retina) displays.

### 28. Missing Keyboard Roving Tabindex for Filter Pills (`src/components/GalleryGrid.tsx`)
* **Description:** Category filter buttons rely purely on mouse click handlers without arrow-key roving tabindex support.
* **Impact:** Keyboard-only users must tab awkwardly through every filter option rather than using arrow keys.

### 29. Absence of PWA Manifest & Offline Caching Strategy (`vite.config.ts`, `package.json`)
* **Description:** Despite themed offline archival library framing, no service worker or PWA manifest is configured.
* **Impact:** Fails when attempting offline usage without network connectivity.

### 30. Implicit Type Assertions on Array Lookups (`src/components/LibraryShelfSection.tsx`)
* **Description:** Finding items uses fallback patterns like `LIBRARY_BOOKS.find(...) || LIBRARY_BOOKS[0]`.
* **Impact:** Stale IDs can result in silent fallbacks to index 0 rather than explicit error handling.

### 31. Missing `rel="noopener noreferrer"` on External Anchor Targets (`src/components/MailOrderSection.tsx`)
* **Description:** External anchor links lack explicit security attributes.
* **Impact:** Potential vulnerability to reverse tab-napping if target behaviors change.

### 32. Global Window Event Listener Omission (`src/components/MailOrderSection.tsx`)
* **Description:** Custom event listeners on `window` are managed locally, but window-level resize or keydown listeners are scattered.
* **Impact:** Increases risk of dangling event listeners if components unmount under edge cases.

### 33. Lack of Reduced Motion Support for CSS Animations (`src/components/MasterpieceViewer.tsx`)
* **Description:** UI animations (`animate-bounce`, `animate-fadeIn`, SVG transforms) lack `@media (prefers-reduced-motion: reduce)` overrides.
* **Impact:** Can cause vestibular discomfort or motion sickness for sensitive users.

### 34. Omission of Inline Form Validation Helper Text (`src/components/MailOrderSection.tsx`)
* **Description:** Numeric input quantities (`min="1" max="20"`) lack inline validation error helpers when out of bounds.
* **Impact:** Relies solely on native browser tooltips which vary across browsers.

### 35. Absence of Print Stylesheets (`src/index.css`)
* **Description:** The app lacks custom print CSS rules (`@media print`).
* **Impact:** Attempting to print the archival broadsheet or gallery pages results in unreadable dark text on dark backgrounds and prints navigation headers.

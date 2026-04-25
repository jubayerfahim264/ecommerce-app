# Navbar Mobile Responsiveness TODO

## Steps

1. [x] Create TODO.md with implementation steps
2. [x] Refactor `Header.jsx` - Remove conflicting wrapper, restructure for Bootstrap collapse, add mobile-friendly layout
3. [x] Rewrite `Header.css` - Add mobile breakpoints, fix search/input widths, improve mobile menu styling
4. [x] Update `TopHeader` responsive styles in `Header.css` - Fix banner text overflow on small screens
5. [x] Test and verify the implementation

## Plan Details

- Remove custom `.header` flex container that conflicts with Bootstrap Navbar collapse
- Keep desktop layout: Brand | Nav Links (center) | Search + Icons (right)
- Mobile layout: Brand | Icons + Toggle (top bar) | Collapsed menu with stacked links and full-width search
- Add smooth transitions and visual feedback for mobile menu
- Make top banner responsive to prevent text overflow

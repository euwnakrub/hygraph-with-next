# Tasks: Gaming Blog Layout

**Input**: Design documents from `/specs/001-create-blog-layout/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)

```
1. Load plan.md from feature directory
   → Tech stack: Next.js 15.5.4, React 19.1.0, Tailwind CSS 4, shadcn/ui
   → Structure: Next.js App Router with components
2. Load design documents:
   → data-model.md: Header, Footer, Layout components
   → contracts/: header-component.md, footer-component.md, layout-component.md
   → research.md: Technology decisions and implementation approach
3. Generate tasks by category:
   → Setup: dependencies, Tailwind configuration, global styles
   → Core: Header, Footer, Layout components
   → Integration: Layout assembly, responsive design
   → Polish: manual verification, cleanup
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → NO TESTING (per constitution)
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions

Next.js App Router structure:

- Components: `src/app/components/`
- Styles: `src/app/globals.css`
- Layout: `src/app/layout.js`
- Pages: `src/app/page.js`

## Phase 3.1: Setup and Configuration

- [x] T001 Install required shadcn/ui dependencies: @radix-ui/react-slot, class-variance-authority, clsx, tailwind-merge
- [x] T002 Update global CSS in `src/app/globals.css` with @theme directive colors and base layout styles

## Phase 3.2: Component Implementation

**Core Layout Components - All can be created in parallel**

- [x] T003 [P] Create Header component in `src/app/components/Header.js` with GameZone title and gradient styling
- [x] T004 [P] Create Footer component in `src/app/components/Footer.js` with copyright and gaming tagline
- [x] T005 [P] Create basic home page content in `src/app/page.js` with welcome message

## Phase 3.3: Layout Integration

- [x] T006 Update root layout in `src/app/layout.js` to integrate Header and Footer components
- [x] T007 Add responsive container styling and main content area structure
- [x] T008 Implement sticky header behavior and proper flexbox layout for footer

## Phase 3.4: Styling and Polish

- [x] T009 [P] Add responsive design classes for mobile, tablet, and desktop breakpoints
- [x] T010 [P] Implement gradient text effect for site title using CSS background-clip
- [x] T011 Fine-tune spacing, typography, and color contrast for optimal readability

## Phase 3.5: Manual Verification

- [x] T012 Test layout on multiple screen sizes (mobile 375px, tablet 768px, desktop 1024px+)
- [x] T013 Verify header sticks to top when scrolling and footer stays at bottom
- [x] T014 Check color contrast and text readability across all components
- [x] T015 Validate gradient text effect works across modern browsers (Chrome, Firefox, Safari, Edge)
- [x] T016 Confirm responsive behavior and component layout integrity

## Dependencies

- T001 (dependencies) must complete before any component work
- T002 (global CSS) before T003-T005 (components)
- T003-T005 (components) before T006-T008 (integration)
- T006-T008 (integration) before T009-T011 (styling)
- All implementation before T012-T016 (verification)

## Parallel Execution Examples

### Phase 3.2: Components (T003-T005 can run together)

```
Task: "Create Header component in src/app/components/Header.js with GameZone title and gradient styling"
Task: "Create Footer component in src/app/components/Footer.js with copyright and gaming tagline"
Task: "Create basic home page content in src/app/page.js with welcome message"
```

### Phase 3.4: Styling (T009-T010 can run together)

```
Task: "Add responsive design classes for mobile, tablet, and desktop breakpoints"
Task: "Implement gradient text effect for site title using CSS background-clip"
```

## Task Implementation Details

### T001: Install Dependencies

```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge
```

### T002: Global CSS with @theme Directive

Update `src/app/globals.css` with:

- @theme directive for color definitions (primary blues, indigo accents, neutral greys)
- Base layout styles (flexbox, sticky header, container)
- Typography and spacing utilities

### T003: Header Component Requirements

- GameZone title with gradient text effect (primary-600 to indigo-600)
- "Your Ultimate Gaming Experience" tagline
- Sticky positioning with white background and subtle shadow
- Responsive behavior (stack on mobile, side-by-side on desktop)

### T004: Footer Component Requirements

- Dark background (gray-800) with light text
- Copyright notice with current year
- "Built for gamers, by gamers" tagline
- Centered text alignment

### T006: Layout Integration Requirements

- Import Header and Footer components
- Wrap children in main content area with container
- Implement flexbox layout for sticky footer behavior
- Add proper semantic HTML structure

## Manual Verification Checklist

### Visual Verification (T015-T018)

- [ ] Header displays GameZone title with blue-to-indigo gradient
- [ ] Tagline appears next to title on desktop, hidden on mobile
- [ ] Footer shows current year and gaming tagline
- [ ] Layout maintains proper proportions across screen sizes
- [ ] Sticky header behavior works during scroll
- [ ] Footer stays at bottom even with minimal content

### Browser Compatibility (T018)

- [ ] Chrome 90+: Gradient text and layout work correctly
- [ ] Firefox 88+: All styling renders properly
- [ ] Safari 14+: Webkit prefixes work for gradient text
- [ ] Edge 90+: Full feature compatibility

## Notes

- No testing infrastructure per constitutional requirements
- Focus on clean, minimal implementation
- Manual verification replaces automated testing
- Each component follows single responsibility principle
- All styling uses Tailwind utilities with custom CSS only where necessary

## Task Generation Rules Applied

1. **From Contracts**: Each component contract → implementation task [P]
2. **From Data Model**: Component interfaces → React component tasks
3. **From Quickstart**: Setup steps → configuration tasks
4. **Constitutional Compliance**: No testing tasks, clean code focus
5. **Ordering**: Setup → Components → Integration → Polish → Verification

## Validation Checklist

- [x] All components have implementation tasks
- [x] No testing tasks included (per constitution)
- [x] Parallel tasks truly independent (different files)
- [x] Each task specifies exact file path
- [x] Dependencies properly ordered
- [x] Manual verification replaces automated testing

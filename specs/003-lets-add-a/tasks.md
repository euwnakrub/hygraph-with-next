# Tasks: Blog Details Page

**Input**: Design documents from `/specs/003-lets-add-a/`
**Prerequisites**: plan.md (required), research.md, data-model.md, contracts/

## Execution Flow (main)

```
1. Load plan.md from feature directory
   → Tech stack: Next.js 15.5.4, React 19.1.0, Tailwind CSS 4
   → Structure: Next.js App Router with dynamic routes
2. Load optional design documents:
   → data-model.md: Blog Post entity with dummy data structure
   → contracts/: blog-details-page.md component contract
   → research.md: Technical decisions for implementation approach
3. Generate tasks by category:
   → Setup: directory structure creation
   → Core: page component implementation with dummy data
   → Integration: styling and design consistency
   → Polish: manual verification per quickstart.md
4. Apply task rules:
   → Different files = mark [P] for parallel
   → Same file = sequential (no [P])
   → NO TESTING (per constitution)
5. Number tasks sequentially (T001, T002...)
6. Generate dependency graph
7. Create parallel execution examples
8. Validate task completeness:
   → Blog details page component implemented
   → Dummy data integrated
   → Design consistency achieved
9. Return: SUCCESS (tasks ready for execution)
```

## Format: `[ID] [P?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions

- **Next.js App Router**: `src/app/` at repository root
- Dynamic routes: `src/app/blog/[slug]/`
- Components: `src/app/components/`

## Phase 3.1: Setup

- [x] T001 Create blog route directory structure at `src/app/blog/[slug]/`

## Phase 3.2: Core Implementation

- [x] T002 Implement BlogDetailsPage component in `src/app/blog/[slug]/page.jsx` with dummy data from data-model.md
- [x] T003 Add responsive styling using Tailwind CSS 4 classes matching existing site patterns
- [x] T004 Implement content layout with proper typography hierarchy and clean design

## Phase 3.3: Integration & Polish

- [x] T005 Manual verification following quickstart.md scenarios (15-minute validation)
- [x] T006 [P] Verify design consistency with existing components (Header, Footer, BlogCard)

## Dependencies

- T001 (directory structure) before T002 (component implementation)
- T002 before T003 (styling depends on component structure)
- T003 before T004 (layout depends on base styling)
- T002-T004 before T005 (verification requires complete implementation)
- T006 can run parallel with T005 (different verification aspects)

## Parallel Example

```
# After T004 completion, launch T005-T006 together:
Task: "Manual verification following quickstart.md scenarios"
Task: "Verify design consistency with existing components"
```

## Task Details

### T001: Create Directory Structure

- Create `src/app/blog/[slug]/` directory
- Ensure proper Next.js App Router structure
- No additional files needed at this stage

### T002: Implement Component

- Create `src/app/blog/[slug]/page.jsx`
- Implement Next.js page component with `{ params }` props
- Include dummy data object from data-model.md specification
- Extract and use `params.slug` parameter
- Render blog post title, author, date, content, and metadata

### T003: Add Styling

- Apply Tailwind CSS 4 classes consistent with existing site patterns
- Use container classes: `max-w-4xl mx-auto px-4 py-8`
- Apply typography classes for headings and body text
- Ensure responsive design with mobile-first approach

### T004: Implement Layout

- Structure content with clear visual hierarchy
- Add proper heading tags (h1 for title, h2 for sections)
- Format publication date and author attribution
- Render blog content with proper spacing and readability
- Include excerpt and tags display if needed

### T005: Manual Verification

- Start development server with `npm run dev`
- Test URLs: `/blog/getting-started`, `/blog/any-slug-works`, `/blog/test-post`
- Verify all functional requirements from contracts/blog-details-page.md
- Test responsive design on different screen sizes
- Validate direct URL access and browser navigation

### T006: Design Consistency Check

- Compare with existing pages (homepage, components)
- Verify header/footer integration through layout.jsx
- Confirm color scheme and spacing match site patterns
- Validate clean, simple design without visual clutter
- Ensure typography consistency across site

## Notes

- No testing tasks per constitution
- Single page component implementation
- Static dummy data only
- Manual verification replaces automated testing
- Focus on clean, simple code and UX

## Task Generation Rules

_Applied during main() execution_

1. **From Contracts**:

   - blog-details-page.md → component implementation task
   - Component contract → styling and layout tasks

2. **From Data Model**:

   - Blog Post entity → dummy data integration task
   - No external models needed (static data)

3. **From User Stories**:

   - Primary user story → manual verification task
   - Acceptance scenarios → design verification task

4. **Ordering**:
   - Setup → Component → Styling → Layout → Verification
   - Sequential for same file, parallel for independent verification

## Validation Checklist

_GATE: Checked by main() before returning_

- [x] All entities have implementation tasks (Blog Post dummy data)
- [x] All components have implementation tasks (BlogDetailsPage)
- [x] No testing tasks included (per constitution)
- [x] Parallel tasks truly independent (T005, T006)
- [x] Each task specifies exact file path
- [x] No task modifies same file as another [P] task

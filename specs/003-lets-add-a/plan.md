# Implementation Plan: Blog Details Page

**Branch**: `003-lets-add-a` | **Date**: September 27, 2025 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-lets-add-a/spec.md`

## Execution Flow (/plan command scope)

```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from file system structure or context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Fill the Constitution Check section based on the content of the constitution document.
4. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
5. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
6. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, `GEMINI.md` for Gemini CLI, `QWEN.md` for Qwen Code or `AGENTS.md` for opencode).
7. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
8. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
9. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:

- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary

Create a blog details page at `/blog/[slug]` route that displays dummy blog content with clean, simple design matching existing site patterns. The page will handle dynamic slug parameters and provide readable content layout for individual blog posts.

## Technical Context

**Language/Version**: JavaScript ES2024+ with Next.js 15.5.4, React 19.1.0  
**Primary Dependencies**: Next.js App Router, Tailwind CSS 4, React 19.1.0, Radix UI primitives  
**Storage**: Static dummy data (no external storage needed)  
**Testing**: NO TESTING (per constitution)  
**Target Platform**: Web browsers (responsive design)  
**Project Type**: web - Next.js frontend application  
**Performance Goals**: Fast page loads with Next.js optimization, 60fps smooth interactions  
**Constraints**: Clean and simple design matching existing pages, mobile-responsive  
**Scale/Scope**: Single blog details page with dummy content, minimal complexity

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

**Clean, Simple Code**: ✅ PASS - Single purpose React component with clear naming and simple logic  
**Clean, Simple UX**: ✅ PASS - Minimal blog detail page with clear content hierarchy  
**No Testing**: ✅ PASS - Manual verification only, no test files  
**Technology Stack**: ✅ PASS - Uses Next.js 15.5.4, React 19.1.0, Tailwind CSS 4  
**Minimal Dependencies**: ✅ PASS - No additional dependencies needed beyond existing stack

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)

<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
src/
├── app/
│   ├── blog/
│   │   └── [slug]/
│   │       └── page.jsx     # Blog details page
│   ├── components/
│   │   ├── BlogCard.jsx     # Existing component
│   │   ├── Footer.jsx       # Existing component
│   │   ├── Header.jsx       # Existing component
│   │   └── GradientButton.jsx # Existing component
│   ├── globals.css          # Existing global styles
│   ├── layout.jsx           # Existing root layout
│   └── page.jsx             # Existing homepage
```

**Structure Decision**: Next.js App Router structure with dynamic route at `/blog/[slug]`. The feature adds a single page component to handle blog details display using the existing component and styling patterns.

## Phase 0: Outline & Research

1. **Extract unknowns from Technical Context** above:

   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:

   ```
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts

_Prerequisites: research.md complete_

1. **Extract entities from feature spec** → `data-model.md`:

   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:

   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Generate contract tests** from contracts:

   - One test file per endpoint
   - Assert request/response schemas
   - Tests must fail (no implementation yet)

4. **Extract test scenarios** from user stories:

   - Each story → integration test scenario
   - Quickstart test = story validation steps

5. **Update agent file incrementally** (O(1) operation):
   - Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType copilot`
     **IMPORTANT**: Execute it exactly as specified above. Do not add or remove any arguments.
   - If exists: Add only NEW tech from current plan
   - Preserve manual additions between markers
   - Update recent changes (keep last 3)
   - Keep under 150 lines for token efficiency
   - Output to repository root

**Output**: data-model.md, /contracts/\*, failing tests, quickstart.md, agent-specific file

## Phase 2: Task Planning Approach

_This section describes what the /tasks command will do - DO NOT execute during /plan_

**Task Generation Strategy**:

- Load `.specify/templates/tasks-template.md` as base
- Generate implementation task for blog details page component
- Create directory structure task for `/blog/[slug]` route
- Component creation task with dummy data integration
- Styling task to match existing site patterns
- Manual verification task for user acceptance scenarios

**Ordering Strategy**:

- Directory structure first (enables file creation)
- Component implementation (core functionality)
- Styling and design consistency (matches existing patterns)
- Manual verification (validates requirements)
- No testing tasks (per constitution)

**Estimated Output**: 5-6 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation

_These phases are beyond the scope of the /plan command_

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking

_Fill ONLY if Constitution Check has violations that must be justified_

| Violation                  | Why Needed         | Simpler Alternative Rejected Because |
| -------------------------- | ------------------ | ------------------------------------ |
| [e.g., 4th project]        | [current need]     | [why 3 projects insufficient]        |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient]  |

## Progress Tracking

_This checklist is updated during execution flow_

**Phase Status**:

- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:

- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---

_Based on Constitution v2.1.1 - See `/memory/constitution.md`_

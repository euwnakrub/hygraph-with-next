# Implementation Plan: Blog List Template

**Branch**: `002-blog-list-template` | **Date**: 2025-09-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-blog-list-template/spec.md`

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

Create a homepage blog list template displaying exactly 3 blog post previews in a clean, horizontal layout. Each preview includes a left-aligned thumbnail, title, 150-character summary, and blue/indigo themed "read more" button. Implementation uses dummy data stored as local state with no additional dependencies, and https://placehold.co/150x150 as fallback image for all posts.

## Technical Context

**Language/Version**: JavaScript ES2024+ with Next.js 15.5.4, React 19.1.0  
**Primary Dependencies**: No additional dependencies beyond existing stack (Next.js, React, Tailwind CSS 4)  
**Storage**: Local state (useState) with dummy blog data  
**Testing**: NO TESTING (per constitution)  
**Target Platform**: Web browsers (responsive design)
**Project Type**: Web frontend (single Next.js application)  
**Performance Goals**: Standard web performance, no specific targets needed for static content  
**Constraints**: No additional dependencies, use dummy data, fallback image: https://placehold.co/150x150  
**Scale/Scope**: 3 blog previews on homepage, single BlogCard component

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

✅ **Clean, Simple Code**: Single-purpose BlogCard component with clear props and simple rendering logic  
✅ **Clean, Simple UX**: Minimal blog preview layout with clear visual hierarchy and predictable interactions  
✅ **No Testing**: No testing infrastructure required or planned  
✅ **Current Technology Stack**: Uses Next.js 15.5.4, React 19.1.0, Tailwind CSS 4 as specified  
✅ **Minimal Dependencies**: No additional dependencies, uses only existing stack

**Status**: PASS - All constitutional requirements satisfied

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

```
src/
├── app/
│   ├── page.jsx            # Homepage with blog list integration
│   ├── layout.jsx          # Existing layout
│   ├── globals.css         # Existing global styles
│   └── components/
│       ├── BlogCard.jsx    # NEW: Individual blog preview component
│       ├── Header.jsx      # Existing header component
│       └── Footer.jsx      # Existing footer component
```

**Structure Decision**: Web application using Next.js App Router structure. BlogCard component will be added to existing components directory, and homepage (page.jsx) will be modified to include the blog list feature using local state for dummy data.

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
- Generate tasks from contracts and data model documents
- BlogCard component creation based on component contract
- Homepage integration based on integration contract
- Manual verification tasks based on quickstart guide
- No testing tasks (per constitutional requirements)

**Ordering Strategy**:

1. **Component Creation**: BlogCard component implementation [P]
2. **Data Processing**: Homepage dummy data setup and processing logic
3. **Integration**: Homepage component modification to include blog list
4. **Styling**: Tailwind CSS classes for theme colors and responsive layout
5. **Manual Verification**: Browser testing following quickstart checklist

**Task Categories**:

- **Implementation tasks**: Create BlogCard, modify Homepage, add styling
- **Integration tasks**: Connect components and ensure data flow
- **Verification tasks**: Manual testing and visual confirmation
- **Documentation tasks**: Update README if needed

**Parallel Execution Opportunities** [P]:

- BlogCard component can be developed independently
- Styling work can happen in parallel with component creation
- Documentation updates are independent of implementation

**Estimated Output**: 8-12 numbered, ordered tasks in tasks.md (smaller scope due to simple feature and no testing)

**Dependencies**:

- BlogCard component must exist before Homepage integration
- Dummy data structure must be defined before component props
- Styling must align with component structure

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
- [ ] Complexity deviations documented (N/A - no violations)

---

_Based on Constitution v2.1.1 - See `/memory/constitution.md`_

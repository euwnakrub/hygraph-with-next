<!--
Sync Impact Report:
- Version change: Initial → 1.0.0
- New constitution creation with clean code and UX principles
- Explicitly excludes all testing requirements per user specification
- Technology stack: Next.js 15.5.4, Tailwind CSS 4, React 19.1.0
- Templates requiring review: ✅ plan-template.md, spec-template.md, tasks-template.md, agent-file-template.md
-->

# Hygraph with Next Constitution

## Core Principles

### I. Clean, Simple Code (NON-NEGOTIABLE)

All code MUST prioritize clarity and simplicity over cleverness or optimization. Every function, component, and module must have a single, clear purpose. Complex logic must be broken down into smaller, readable functions with descriptive names. No nested ternaries, no overly clever one-liners, no premature optimization. Code reviews must reject complexity that cannot be understood at first glance.

**Rationale**: Simple code reduces bugs, improves maintainability, and enables faster development velocity without the overhead of testing.

### II. Clean, Simple UX (NON-NEGOTIABLE)

User interfaces MUST be intuitive and minimal. Every user interaction must have a clear purpose and predictable outcome. Visual hierarchy must guide users naturally through workflows. No feature creep, no unnecessary animations, no confusing navigation patterns. Each page should accomplish one primary task effectively.

**Rationale**: Simple UX reduces user confusion, increases adoption, and eliminates the need for extensive user testing or documentation.

### III. No Testing Whatsoever (NON-NEGOTIABLE)

This project explicitly prohibits ALL forms of testing: no unit tests, no integration tests, no end-to-end tests, no test utilities, no testing frameworks. Code quality is maintained through simple design, clear code, and manual verification only. Any testing-related dependencies or code will be rejected.

**Rationale**: Testing adds complexity and development overhead. Clean, simple code combined with manual verification is sufficient for this project's needs.

### IV. Current Technology Stack

MUST use Next.js 15.5.4, React 19.1.0, and Tailwind CSS 4 as specified in package.json. No outdated patterns, no legacy compatibility code. Leverage the latest features and best practices from these current versions. Framework updates must be evaluated and adopted promptly when they maintain simplicity principles.

**Rationale**: Current technology versions provide the best developer experience, performance, and community support without legacy baggage.

### V. Minimal Dependencies

Dependencies must be justified and minimal. Prefer native solutions over third-party libraries when possible. Each new dependency must solve a significant problem that cannot be addressed with simple custom code. Regular dependency audits to remove unused or redundant packages.

**Rationale**: Fewer dependencies reduce security risks, bundle size, and maintenance overhead while keeping the codebase simple and controllable.

## Technology Constraints

All development must use the following technology stack:

- **Frontend Framework**: Next.js 15.5.4 with App Router
- **React**: Version 19.1.0
- **Styling**: Tailwind CSS 4 with PostCSS
- **JavaScript**: Modern ES2024+ features, no TypeScript complexity
- **Build Tool**: Next.js with Turbopack for development and production builds
- **Linting**: ESLint with Next.js configuration, focusing on code clarity

No additional frameworks, no state management libraries unless absolutely necessary, no utility libraries that can be replaced with simple custom functions.

## Development Workflow

All development must follow these practices:

- **Manual Verification**: Every feature must be manually tested in the browser before consideration complete
- **Code Reviews**: Focus on simplicity, readability, and adherence to UX principles
- **Documentation**: Clear README updates for any new features or setup changes
- **Version Control**: Clean commit messages that describe the user-facing change
- **Performance**: Manual performance checks using browser dev tools, no automated performance testing

## Governance

This constitution supersedes all other development practices and decisions. Any deviation from these principles requires explicit justification and documentation of why the deviation serves the project's core goals of simplicity.

All code changes must demonstrate compliance with clean code and UX principles. Complexity must be justified by significant user value. No testing infrastructure may be introduced under any circumstances.

**Version**: 1.0.0 | **Ratified**: 2025-09-27 | **Last Amended**: 2025-09-27

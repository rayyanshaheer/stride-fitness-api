# Contributing to Stride Fitness API

Thank you for your interest in contributing! This guide will help you get started.

## Getting Started

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/YOUR_USERNAME/stride-fitness-api.git`
3. **Install** dependencies: `npm install`
4. **Set up** environment: `cp .env.example .env` and fill in Supabase credentials
5. **Run** the dev server: `npm run dev`

## Branch Naming

Create branches from `develop`:

```
feat/your-feature-name     # New features
fix/bug-description        # Bug fixes
chore/task-description     # Maintenance tasks
docs/what-changed          # Documentation changes
```

## Commit Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(module): add new feature
fix(auth): resolve token refresh issue
docs(readme): update setup instructions
chore(deps): bump express to v5.x
test(workout): add unit tests for workout service
```

## Pull Request Process

1. Create a branch from `develop`
2. Make your changes with clear, descriptive commits
3. Ensure `npm run lint` and `npm test` pass
4. Update documentation if needed
5. Open a PR against `develop`
6. Fill out the PR template
7. Wait for review

## Code Style

- TypeScript strict mode — no `any` types
- ESLint + Prettier enforced
- File naming: kebab-case (e.g., `auth.service.ts`)
- Component naming: PascalCase for classes
- Use Zod for all input validation
- Keep functions small and focused

## Project Structure

Each feature is a module under `src/modules/` with:
- `*.routes.ts` — Express routes
- `*.controller.ts` — Request handlers
- `*.service.ts` — Business logic
- `*.schema.ts` — Zod validation schemas

## Questions?

Open an issue or start a discussion. We're happy to help!

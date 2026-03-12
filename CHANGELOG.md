# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-03-12

### Added
- Initial project scaffolding with Express.js + TypeScript
- Prisma schema with 14 database models
- Supabase Auth integration (JWT verification middleware)
- Role-based authorization middleware (client/coach)
- Zod request validation middleware
- Rate limiting middleware (in-memory)
- Global error handling
- Auth module: register profile, get current user
- User module: CRUD operations, avatar upload
- Onboarding module: 8-step client onboarding flow
- Trainer module: search, profile, request pricing
- Workout module: CRUD + exercise status tracking
- Meal plan module: CRUD + completion tracking
- Chat module: conversations and messages
- Daily tracking module: steps, calories, wellness, weight history
- Progress photo module: upload and manage photos
- Payment module: Stripe + PayPal stubs (optional via env)
- Forum module: posts and likes
- Optional service pattern (email, payments skip gracefully)
- Seed script with demo coach, client, and workout data
- ESLint + Prettier + Commitlint configuration
- CI/CD GitHub Actions workflows
- Project documentation (README, CONTRIBUTING, LICENSE)

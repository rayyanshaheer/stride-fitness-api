# 🏃 Stride Fitness API

> A production-grade fitness coaching platform REST API built with Express.js + Supabase + Prisma

<!-- ![CI](https://github.com/YOUR_USERNAME/stride-fitness-api/actions/workflows/ci.yml/badge.svg) -->
<!-- ![Coverage](https://codecov.io/gh/YOUR_USERNAME/stride-fitness-api/branch/main/graph/badge.svg) -->
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)

## Overview

Stride Fitness API powers the Stride Fitness mobile app — an open-source fitness coaching platform connecting personal trainers with clients. Built as a portfolio-quality showcase with zero-cost deployment.

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20+ |
| Framework | Express.js |
| Language | TypeScript (strict mode) |
| Database | Supabase (PostgreSQL) |
| ORM | Prisma |
| Auth | Supabase Auth (JWT + OAuth) |
| Real-time | Supabase Realtime |
| Storage | Supabase Storage |
| Validation | Zod |
| Testing | Jest + Supertest |

## Features

- ✅ RESTful API with 50+ endpoints
- ✅ Supabase Auth integration (email, Google, Apple, Facebook)
- ✅ Role-based access control (Client / Coach)
- ✅ 8-step client onboarding flow
- ✅ Trainer matchmaking algorithm
- ✅ Workout & meal plan management
- ✅ Real-time chat via Supabase Realtime
- ✅ Daily tracking (steps, calories, wellness)
- ✅ Progress photo uploads
- ✅ Community forums
- ✅ Optional payment integration (Stripe + PayPal)
- ✅ Rate limiting & input validation

## Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn
- [Supabase](https://supabase.com) account (free tier)

### Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/stride-fitness-api.git
cd stride-fitness-api

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Fill in your Supabase credentials in .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed demo data
npm run prisma:seed

# Start development server
npm run dev
```

The API will be running at `http://localhost:3000`.

### Verify

```bash
curl http://localhost:3000/health
# → { "status": "ok", "timestamp": "..." }
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register-profile` | Create user profile after Supabase signup |
| GET | `/api/auth/me` | Get current user profile |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get current user |
| PUT | `/api/users/me` | Update profile |
| PUT | `/api/users/me/avatar` | Upload avatar |
| DELETE | `/api/users/me` | Delete account |

### Onboarding (Client)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/onboarding/basic-info` | Step 1: Basic info |
| POST | `/api/onboarding/fitness-goals` | Step 2: Fitness goals |
| POST | `/api/onboarding/body-metrics` | Step 3: Body metrics |
| POST | `/api/onboarding/health` | Step 4: Health restrictions |
| POST | `/api/onboarding/workout-prefs` | Step 5: Workout preferences |
| POST | `/api/onboarding/nutrition` | Step 6: Nutrition |
| POST | `/api/onboarding/trainer-code` | Step 7: Trainer code |
| GET | `/api/onboarding/suggested-trainers` | Get matched trainers |
| POST | `/api/onboarding/choose-trainer` | Step 8: Select trainer |

### Trainers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trainers` | List trainers |
| GET | `/api/trainers/:id` | Trainer profile |
| POST | `/api/trainers/:id/request` | Request pricing |

### Workouts & Meals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/workouts?date=YYYY-MM-DD` | Get workouts for date |
| GET | `/api/meal-plans?date=YYYY-MM-DD` | Get meal plan for date |

### Chat & Tracking
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/conversations` | List conversations |
| POST | `/api/conversations/:id/messages` | Send message |
| POST | `/api/tracking/daily` | Log daily tracking |

> See full API documentation in the source code.

## Architecture

```
src/
├── config/         # Environment, Supabase, cache setup
├── middleware/      # Auth, validation, rate limiting, errors
├── modules/        # Feature modules (auth, user, workout, etc.)
│   ├── auth/       # Authentication & profile registration
│   ├── user/       # User profile management
│   ├── onboarding/ # 8-step client onboarding
│   ├── trainer/    # Trainer search & management
│   ├── workout/    # Workout plan CRUD
│   ├── meal/       # Meal plan CRUD
│   ├── chat/       # Real-time messaging
│   ├── tracking/   # Daily logs, steps, wellness
│   ├── payment/    # Optional Stripe/PayPal
│   └── forum/      # Community forums
├── lib/            # Optional service wrappers (email, storage, payment)
├── utils/          # Error classes, helpers
├── app.ts          # Express app configuration
└── server.ts       # Server entry point
```

## Environment Variables

See [.env.example](.env.example) for all available configuration options.

**Required:** Supabase URL, keys, and database connection string.
**Optional:** Stripe, PayPal, Email (Resend), Redis, Sentry — app works without them.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `npm run test:coverage` | Run tests with coverage |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:seed` | Seed demo data |
| `npm run prisma:studio` | Open Prisma Studio |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

[MIT](LICENSE)

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

CampusEvents AI is a mobile app built with Expo + React Native + TypeScript. It centralizes university campus events and provides an AI assistant that reasons over the local event catalog.

Two roles:
- **Admin**: manages events (create, edit, delete, list all including past)
- **Student**: browses events, favorites, registers, and uses AI assistant

Demo credentials (hardcoded, no backend):
- `admin@campus.ma` / `admin123`
- `etudiant@campus.ma` / `etudiant123`

## Commands

```bash
# Start development server
npx expo start

# Start on specific platform
npx expo start --ios
npx expo start --android

# Install dependencies
npm install

# Type checking
npx tsc --noEmit

# Lint
npx eslint .
```

## Architecture

### Separation of concerns — strictly enforced

- `app/` — routed screens only (orchestration, no SQL, no LLM logic)
- `database/` — all SQLite access: `db.ts` (singleton open), `init.ts` (schema + PRAGMA), one module per table (`events.ts`, `registrations.ts`, `favorites.ts`, `llm_results.ts`, `session.ts`)
- `services/` — LLM layer: `llm.ts` (fetch wrapper), `prompts.ts` (one named builder per AI feature), `assistant.ts` (orchestration: context build → prompt → call → parse → cache), `serializers.ts` (compact JSON for LLM context)
- `hooks/` — bridge between UI and database/services; own async state per domain
- `context/AuthContext.tsx` — session state, login/logout, role guard
- `types/` — domain models only, no logic
- `utils/` — pure helpers (date formatting, tag serialization, capacity parsing, cache fingerprinting)
- `components/` — reusable UI, no direct DB or LLM calls

### Navigation

expo-router with role-based route groups:
- `app/(admin)/` — protected, admin only
- `app/(student)/` — protected, student only
- `app/login.tsx` and `app/index.tsx` — public, redirect to role group after session restore

### SQLite rules

Database opens once in `database/db.ts`. Always the first call in `database/init.ts`:
```sql
PRAGMA foreign_keys = ON;
```

All dependent tables use `ON DELETE CASCADE`. Foreign key support is not automatic in expo-sqlite — the PRAGMA must run every connection.

`tags` stored as JSON string in SQLite, parsed at read boundaries. `registeredCount` is maintained in-band: increment on register, decrement on cancel — never computed from a JOIN at read time.

### LLM integration

All four AI features follow this pipeline in `services/assistant.ts`:
1. Fetch relevant SQLite data
2. Serialize to compact JSON via `serializers.ts` (target: 4000–8000 chars total prompt)
3. Build prompt via named builder in `services/prompts.ts`
4. Compute cache key: `type + userId + inputText + contextFingerprint`
5. Check `llm_results` cache — return if hit
6. Call LLM via `services/llm.ts`
7. Parse JSON response — surface error if parsing fails, never crash
8. Save to cache
9. Return typed result

**Prompts always request structured JSON output** — never free-form text. Response schemas:
- Search: `{ results: [{ eventId, reason }] }`
- Recommendations: `{ recommendations: [{ eventId, reason }] }`
- Planning: `{ plan: [{ eventId, suggestedSlot, reason }], notes }`
- Q&A: `{ answer, relevantEventIds }`

**Cache invalidation**: when admin mutates the catalog (create/edit/delete), the context fingerprint changes, making old cache entries effectively stale. Include a catalog fingerprint in the cache key payload.

API key loaded from `.env` only, never hardcoded. `.env` is gitignored; `.env.example` documents required keys.

### State handling — mandatory everywhere

Every async screen must explicitly handle all four states: `loading` | `error` | `empty` | `result`. This is non-negotiable for: catalog, favorites, registrations, and all four AI screens. During an AI request, disable action buttons and show progress.

### Shared event form

`app/(admin)/events/create.tsx` and `app/(admin)/events/edit/[id].tsx` both use the same form component. Do not duplicate form logic.

### Event model key fields

`id`, `title`, `description`, `category`, `startDateTime`, `endDateTime?`, `locationName`, `locationAddress?`, `organizerName`, `capacity?`, `registeredCount`, `imageUrl?`, `tags?`, `createdAt`

Validation: required fields non-empty, `endDateTime > startDateTime` when present, `capacity` positive integer when present.

### Business rules

- No duplicate registrations
- Registration blocked for past events and full events
- Deleting event cascades to registrations and favorites
- `registeredCount` kept consistent at write time (not computed at read time)

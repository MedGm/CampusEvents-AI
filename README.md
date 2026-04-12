# CampusEvents AI

<div align="center">
  <img src="./assets/logo.png" alt="CampusEvents AI Logo" width="120" height="120" />
  <br/>
  <strong>An Intelligent Campus Event Discovery Platform</strong>
  <br/>
  Built with Expo • React Native • TypeScript • AI-Powered
</div>

---

## Overview

**CampusEvents AI** is a mobile application that centralizes university campus events and provides an **AI-powered assistant** to help students find, plan, and register for events that matter to them.

The platform serves two distinct user roles:
- ** Admin**: Manage the event catalog (create, edit, delete)
- ** Student**: Discover events, register, and interact with the AI assistant

### The Problem

University events are scattered across multiple channels (posters, WhatsApp, Facebook groups), resulting in:
- Low event discoverability
- Mismatched event-student pairing
- Low participation rates
- Information silos

### The Solution

A unified, structured event platform with intelligent AI reasoning over the entire catalog to guide each student toward relevant opportunities.

---

## Screenshots

<table>
  <tr>
    <td align="center"><strong>Login</strong></td>
    <td align="center"><strong>Admin — Events</strong></td>
    <td align="center"><strong>Create Event</strong></td>
  </tr>
  <tr>
    <td><img src="./figures/login.png" width="220" /></td>
    <td><img src="./figures/admin-page.png" width="220" /></td>
    <td><img src="./figures/create-event.png" width="220" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Edit Event</strong></td>
    <td align="center"><strong>Student — Catalog</strong></td>
    <td align="center"><strong>My Registrations</strong></td>
  </tr>
  <tr>
    <td><img src="./figures/modify-event.png" width="220" /></td>
    <td><img src="./figures/student-page.png" width="220" /></td>
    <td><img src="./figures/inscriptions.png" width="220" /></td>
  </tr>
  <tr>
    <td align="center"><strong>AI Assistant Hub</strong></td>
    <td align="center"><strong>Recommendations</strong></td>
    <td align="center"><strong>Planning</strong></td>
  </tr>
  <tr>
    <td><img src="./figures/ai-assistant.png" width="220" /></td>
    <td><img src="./figures/reccomendation.png" width="220" /></td>
    <td><img src="./figures/planification.png" width="220" /></td>
  </tr>
</table>

---

## Key Features

### For Students

| Feature | Description |
|---------|-------------|
| ** Browse Events** | Filter events by search, category, and time period |
| ** Save Favorites** | Bookmark events to view later |
| ** Register** | Quick registration with capacity checks |
| ** AI Search** | Natural language event search ("ML workshops this week") |
| ** Recommendations** | Personalized suggestions based on your interests |
| ** Planning** | AI-assisted schedule creation with constraints |
| ** Q&A** | Ask questions about the event catalog |

### For Admins

| Feature | Description |
|---------|-------------|
| ** Create Events** | Add new events with rich metadata (title, date, capacity, image, tags) |
| ** Edit Events** | Update any event at any time |
| ** Delete Events** | Remove events (cascading to registrations and favorites) |
| ** View All Events** | See complete catalog including past events |
| ** Track Registrations** | Monitor registration counts in real-time |

---

## Technology Stack

### Frontend
- **React Native 0.81.5** — Cross-platform mobile framework
- **Expo ~54.0** — Framework and tools for React Native
- **TypeScript ~5.9** — Static typing
- **expo-router ~6.0** — File-based navigation
- **React Hook Form 7.72** + **Zod 4.3** — Form validation

### Backend / Database
- **SQLite (expo-sqlite)** — Local on-device database
- **OpenAI API** — LLM for AI features

### UI & Experience
- **React Native StyleSheet** — Platform-optimized styling
- **expo-image** — Optimized image handling
- **expo-font** — Custom typography
- **React Native Reanimated** — Smooth animations

---

## Project Structure

```
CampusEvents AI/
├── app/                    # Routed screens (expo-router)
│   ├── index.tsx          # Session routing
│   ├── login.tsx          # Authentication
│   ├── (admin)/           # Admin-only routes
│   │   └── events/        # Event management
│   └── (student)/         # Student-only routes
│       ├── events/        # Event discovery
│       ├── assistant/     # AI features hub
│       ├── favorites.tsx  # Saved events
│       └── registrations.tsx # My registrations
│
├── database/              # SQLite layer
│   ├── db.ts             # Singleton connection
│   ├── init.ts           # Schema + PRAGMA
│   ├── events.ts         # Event CRUD
│   ├── registrations.ts  # Registration state
│   ├── favorites.ts      # Favorites state
│   ├── session.ts        # Auth persistence
│   └── llmResults.ts     # AI cache
│
├── services/             # LLM orchestration
│   ├── llm.ts           # OpenAI wrapper
│   ├── assistant.ts     # Cache + pipeline
│   ├── prompts.ts       # Prompt builders
│   └── serializers.ts   # Event compaction
│
├── hooks/                # State bridges
│   ├── useAuth.ts
│   ├── useEvents.ts
│   ├── useAssistant.ts  # 4 AI hooks
│   ├── useFavorites.ts
│   └── useRegistrations.ts
│
├── components/           # Reusable UI
│   ├── events/          # EventCard, Filters
│   ├── forms/           # EventForm (shared)
│   ├── assistant/       # AIQueryInput, AIResultCard
│   └── ui/              # AppLogo, EmptyState, ErrorState
│
├── types/                # TypeScript domain models
├── utils/                # Pure helpers
├── constants/            # Theme, categories, credentials
├── context/              # AuthContext (global state)
├── assets/               # Images and app logo
│
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── app.json              # Expo config
└── .env.example          # Environment template
```

---

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- Your phone with Expo Go app (iOS/Android)

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/CampusEvents-AI.git
cd CampusEvents-AI

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
# Edit .env with your OpenAI API key
```

### Running the App

```bash
# Start Expo development server
npx expo start

# Scan QR code with Expo Go app
# Or press:
# i — Open iOS simulator
# a — Open Android emulator
```

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@campus.ma` | `admin123` |
| Student | `etudiant@campus.ma` | `etudiant123` |

---

## Architecture Highlights

### Separation of Concerns

The project strictly enforces clean architecture:

```
app/        → Screens only (orchestration)
database/   → SQLite access (queries + schema)
services/   → LLM reasoning (cache + API)
hooks/      → Async state (fetch + manage)
components/ → Reusable UI (no logic)
types/      → Domain models (no logic)
utils/      → Pure helpers (no side effects)
```

### Database Design

**SQLite with 5 core tables:**
- `events` — Event catalog with metadata
- `registrations` — Student registration records
- `favorites` — Bookmarked events
- `llm_results` — AI cache (prevents duplicate API calls)
- `session` — Active user session

**Key constraint:** `PRAGMA foreign_keys = ON` with cascading deletes.

### LLM Integration

All AI features follow a unified pipeline:

```
1. Fetch events from SQLite
2. Serialize to compact JSON (10 fields, ~200 chars each)
3. Build prompt using feature-specific builder
4. Check cache (key = feature + user + input + catalog fingerprint)
5. If cache miss: Call OpenAI API
6. Parse JSON response
7. Save to cache
8. Return typed result
```

**Response schemas are always structured JSON:**
- Search: `{ results: [{ eventId, reason }] }`
- Recommendations: `{ recommendations: [{ eventId, reason }] }`
- Planning: `{ plan: [{ eventId, suggestedSlot, reason }], notes }`
- Q&A: `{ answer, relevantEventIds: [...] }`

### State Management

Every screen explicitly handles 4 states:
- **Loading** — Show spinner
- **Error** — Show error message + retry button
- **Empty** — Show "No events found"
- **Result** — Render content

---

## Database Schema

```sql
-- Events table
CREATE TABLE events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  startDateTime TEXT NOT NULL,
  endDateTime TEXT,
  locationName TEXT NOT NULL,
  locationAddress TEXT,
  organizerName TEXT NOT NULL,
  capacity INTEGER,
  registeredCount INTEGER NOT NULL,
  imageUrl TEXT,
  tags TEXT, -- JSON array
  createdAt TEXT NOT NULL
);

-- Registrations (with cascade delete)
CREATE TABLE registrations (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  eventId TEXT NOT NULL,
  registeredAt TEXT NOT NULL,
  FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE,
  UNIQUE (userId, eventId)
);

-- Favorites (with cascade delete)
CREATE TABLE favorites (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  eventId TEXT NOT NULL,
  savedAt TEXT NOT NULL,
  FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE,
  UNIQUE (userId, eventId)
);

-- LLM cache for avoiding duplicate API calls
CREATE TABLE llm_results (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  feature TEXT NOT NULL, -- search|recommendations|planning|qa
  inputText TEXT NOT NULL,
  outputText TEXT NOT NULL,
  createdAt TEXT NOT NULL
);

-- Auth session
CREATE TABLE session (
  userId TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  email TEXT NOT NULL,
  loggedInAt TEXT NOT NULL
);
```

---

## Design System

### Color Palette (Campus Night Aesthetic)

| Name | Hex | Purpose |
|------|-----|---------|
| **Background** | `#F6F1E8` | Screen backgrounds (warm cream) |
| **Surface** | `#FFFDF9` | Card/container backgrounds |
| **Ink** | `#122033` | Primary text (deep navy) |
| **Accent** | `#2F6BFF` | Primary action (vibrant blue) |
| **Secondary** | `#D7A84A` | Accent color (golden) |
| **Muted** | `#8B92A0` | Secondary text (gray) |
| **Border** | `#E5E7EB` | Dividers and borders |
| **Danger** | `#DC2626` | Errors and warnings |

### Typography

- **Display**: 28–32px, 900 weight (brand names)
- **Heading**: 20–24px, 800 weight (section titles)
- **Body**: 14–16px, 500–600 weight (content)
- **Label**: 12–13px, 700 weight (form labels, captions)

### Spacing Scale

`xs: 4px | sm: 8px | md: 12px | lg: 16px | xl: 24px | xxl: 32px`

### Radius Scale

`sm: 10px | md: 14px | lg: 20px | xl: 28px | pill: 999px`

---

## Business Rules

 **No duplicate registrations** — Enforced by database unique constraint  
 **Past events are read-only** — Students cannot register for past events  
 **Full events block registration** — Check capacity before allowing registration  
 **Cascade deletes** — Deleting an event removes all registrations and favorites  
 **Consistent registration counts** — Updated at write time, never computed  
 **Smart cache invalidation** — Old results invalidated when catalog changes  
 **Admin sees all events** — Including past; students see only future events

---

## Testing

```bash
# Type checking
npx tsc --noEmit

# Linting (if configured)
npx eslint .

# Run on device/simulator
npx expo start
```

---

## Form Validation

All forms are validated using **Zod + React Hook Form**:

```typescript
const eventSchema = z.object({
  title: z.string().min(3, "Minimum 3 characters"),
  description: z.string().min(10, "Minimum 10 characters"),
  category: z.enum(["Talk", "Workshop", "Club", "Exam", "Other"]),
  startDateTime: z.string(),
  endDateTime: z.string().optional(),
  locationName: z.string().min(2),
  organizerName: z.string().min(2),
  capacity: z.number().int().positive().optional(),
});
```

---

## Internationalization

The app is fully localized in **French (fr-FR)**:
- All UI strings are in French
- Dates formatted as: `20 mai 2026 14:00`
- Form validation errors in French
- Category labels in French: Talk → Conférence, Workshop → Atelier, etc.

---

## Security Notes

- **Hardcoded demo credentials** — For development only, remove in production
- **API key in .env** — Use server-side proxy for production
- **No authentication backend** — Simplified demo; add real auth in production
- **SQLite PRAGMA foreign_keys = ON** — Ensures relational integrity
- **Prepared statements via ORM layer** — Protects against SQL injection

---

## Environment Variables

Create `.env` from `.env.example`:

```bash
EXPO_PUBLIC_LLM_API_URL=https://api.openai.com/v1/chat/completions
EXPO_PUBLIC_LLM_MODEL=gpt-4o-mini
EXPO_PUBLIC_LLM_API_KEY=your-openai-api-key-here
```

**Note**: All `EXPO_PUBLIC_*` variables are exposed to the client bundle.

---

## Learning Outcomes

This project demonstrates:

 **Mobile Development** — React Native + Expo for cross-platform apps  
 **State Management** — Custom hooks + context API  
 **Database Design** — SQLite with foreign keys, cascades, constraints  
 **LLM Integration** — API calls, structured outputs, caching strategies  
 **Form Validation** — Schema-driven with Zod + React Hook Form  
 **Navigation** — expo-router with role-based access control  
 **UI/UX Design** — Cohesive design system, semantic colors  
 **TypeScript** — Strict typing throughout  
 **Clean Code** — Separation of concerns, reusable components  

---

## License

This project is for educational purposes. See `LICENSE` for details.

---

## 👥 Auteurs

Projet universitaire réalisé par :
- **EL GORRIM Mohamed**
- **KCHIBAL Ismail**

*Encadré par Pr. ZILI Hassan (Université Abdelmalek Essaâdi).*

---


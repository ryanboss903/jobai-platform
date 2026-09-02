# PathFwd Developer Notes & Phase 1 Handover (DEV_NOTES.md)

## Phase 1 Overhaul Completed Summary

All requirements and user feedback have been fully addressed and verified:

1. **In-Platform Interactive Course System**:
   - Removed external redirect links completely.
   - Built rich in-platform learning module system (`Course`, `Lesson`, `CourseEnrollment`, `LessonProgress`, `Certificate` models in `schema.prisma`).
   - Seeding in-platform courses with structured Markdown lessons, completion progress tracking, and automated certificate issuance.

2. **Auth-First Security Architecture**:
   - `clerkMiddleware()` configured in [src/middleware.ts](file:///home/ryan/.gemini/antigravity-ide/scratch/pathfwd/src/middleware.ts).
   - All app routes require authentication; unauthenticated visitors are automatically routed to standard `/sign-in` and `/sign-up` routes.

3. **Premium UI/UX Design System**:
   - Inter typography, slate/brand-blue palette with glass effects, animations, and clean cards.
   - Desktop left sidebar navigation ([src/components/nav/Sidebar.tsx](file:///home/ryan/.gemini/antigravity-ide/scratch/pathfwd/src/components/nav/Sidebar.tsx)).
   - Top header navbar with search bar, notifications, and Clerk `<UserButton />` ([src/components/nav/Navbar.tsx](file:///home/ryan/.gemini/antigravity-ide/scratch/pathfwd/src/components/nav/Navbar.tsx)).
   - Persistent mobile bottom navigation bar ([src/components/nav/MobileNav.tsx](file:///home/ryan/.gemini/antigravity-ide/scratch/pathfwd/src/components/nav/MobileNav.tsx)).

4. **Verifiable Certificates**:
   - Dual-format certificate system: on-screen verifiable badges + printable/downloadable PDF format via [src/app/certificates/page.tsx](file:///home/ryan/.gemini/antigravity-ide/scratch/pathfwd/src/app/certificates/page.tsx).

---

## Environment Variables (.env)

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: `pk_test_ZGVzaXJlZC1idW5ueS01MjE3LmNsZXJrLmFjY291bnRzLmRldiQ`
- `CLERK_SECRET_KEY`: `sk_test_ToRYQ8WMMRPdEsOEXCQcvs3z3fpdg4FA64oLR6vHqc`
- `DATABASE_URL`: `postgresql://neondb_owner:npg_KO5SVBiRd0op@ep-bold-resonance-ae2acfbe-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require`

---

## Seeded In-Platform Courses Catalog

| # | Course Title | Category | Lessons | Duration | Certificate |
|---|---|---|---|---|---|
| 1 | Working in a Digital World: Professional Workforce Mastery | `JobReadiness` | 4 Lessons | 12 hrs | Free Certificate |
| 2 | Build a Winning ATS Resume & Interview Mastery | `CVAndInterview` | 3 Lessons | 10 hrs | Free Certificate |
| 3 | Fundamentals of Digital Marketing & Social Media Strategy | `DigitalSkills` | 2 Lessons | 12 hrs | Free Certificate |
| 4 | Practical AI Literacy & Everyday Prompt Engineering | `AILiteracy` | 2 Lessons | 10 hrs | Free Certificate |
| 5 | Foundations of Data Analytics: Excel & SQL Basics | `DataAnalytics` | 2 Lessons | 12 hrs | Free Certificate |
| 6 | Cybersecurity Fundamentals & Digital Defense | `Cybersecurity` | 1 Lesson | 10 hrs | Free Certificate |

---

## Running the Dev Server

The dev server is configured on port **3005** (to leave port 3000 free):

```bash
npm run dev
```

Server endpoint: `http://localhost:3005` or local IP.

# TUTOR

TUTOR is a GCSE revision platform with lessons, flashcards, practice tests and an AI tutor. Every screen works in English and Welsh, and switching language keeps your progress.

Biology is the most developed subject. Seventeen lessons covering cell biology and organisation (AQA 8461, sections 4.1 and 4.2) are written in both languages, with worked examples, key terms, end-of-lesson quizzes and a 79-question bank. Only the first six lessons have diagrams. Every lesson also has a plainer Simpler version, chosen with a switch on the lesson page. Seven other core subjects each have at least ten lessons: Maths (14 lessons, 56 questions), Chemistry, Physics and Computer Science (10 lessons and 33 questions each), Geography, History and English Language (10 lessons and 32 questions each). These have no diagrams and no Simpler version yet, and Geography and History have no case studies, so students need their class examples. The rest of the catalogue lists the subjects and qualifications the platform is designed to grow into.

## Current state

What works today:

- Subject and exam board selection across GCSEs, the new Made-for-Wales GCSEs from WJEC/CBAC, and vocational Level 1/2 awards. Vocational qualifications are labelled as such and never shown as GCSEs.
- Lessons with headings, lists, callouts, worked examples, equations, SVG diagrams and key terms. Each lesson ends with a short quiz and can be marked complete.
- Flashcards. Every lesson has a deck built from its key terms. Students can also make decks by typing cards, pasting notes, uploading a text or CSV file, or asking the AI to suggest cards from their notes. Reviews use a Leitner schedule, so cards you struggle with come back within minutes and cards you know wait up to 35 days.
- Tests. Topic tests and a unit assessment, timed or untimed, with six question types: multiple choice, multi-select, matching, ordering, numerical and written. Written answers are self-marked against a mark scheme. Results are broken down by topic and saved.
- AI tutor using Groq. It answers in the selected language and, when a lesson is chosen, uses that lesson's text and spec reference as context. Wrong answers in a test link straight to the tutor with the question filled in.
- Progress page with lessons completed, quiz scores, cards by level and test performance by topic.
- Accounts with Supabase magic-link sign-in. Without an account, progress is kept in the browser. Signing in merges that progress into the account.

What is not done yet is listed in the [roadmap](#roadmap).

### About the content

- All lessons and questions were written for TUTOR. None are copied from exam papers, and the app labels practice questions as unofficial.
- The Welsh lesson text is a first draft. A Welsh-speaking subject teacher has not reviewed it, and lessons say so on screen until `cyStatus` is set to `"reviewed"`.
- Catalogue entries (spec codes, which boards offer what, Made-for-Wales titles) have `verified: false` until someone checks them against each board's published specification.

## Tech stack

| Part | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components) with React 19 and TypeScript |
| Styling | Tailwind CSS 4, with Bricolage Grotesque and Atkinson Hyperlegible Next |
| Auth and database | Supabase (Postgres with row level security) via `@supabase/ssr` |
| AI | Groq chat completions API, called from server routes with `fetch` |
| Tests | Vitest |
| Hosting | Vercel |

## Getting started

You need Node.js 20 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev
```

Open http://localhost:3000. The app runs with no environment variables at all: accounts and the AI tutor are switched off, and progress is saved in the browser.

### Environment variables

| Variable | Where it's used | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser and server | Supabase publishable (anon) key. Safe to expose; row level security protects the data |
| `GROQ_API_KEY` | Server only | Never prefix with `NEXT_PUBLIC_` |
| `GROQ_MODEL` | Server only | Optional. Defaults to `llama-3.3-70b-versatile` |

`.env.local` is ignored by git. Don't commit keys.

### Setting up Supabase

1. Create a project at supabase.com.
2. Run `supabase/migrations/20261211000000_init.sql`, either in the SQL editor or with `supabase db push` if you use the Supabase CLI.
3. Under Authentication > URL configuration, add `http://localhost:3000/auth/callback` and your production `https://<domain>/auth/callback` to the redirect URLs.
4. Copy the project URL and publishable key into `.env.local`.

### Setting up Groq

Create an API key at console.groq.com and put it in `GROQ_API_KEY`. When Supabase is configured, only signed-in users can call the AI routes.

### Deploying to Vercel

Import the GitHub repository in Vercel, add the environment variables above, and deploy. No other configuration is needed.

### GitHub Pages demo

Every push to `main` also publishes a static copy at https://ellisros.github.io/TUTOR/ (`.github/workflows/pages.yml`, built with `PAGES=1`). Pages only hosts files, so that copy has no AI tutor, no AI card generation and no sign-in. Lessons, tests, flashcards and progress (saved in the browser) all work. Use Vercel for the full app.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build (also type-checks)
npm test           # unit tests
npm run lint       # ESLint
npm run typecheck  # TypeScript only
```

## How the project is organised

```
src/
  app/[lang]/        Pages. Every route sits under /en or /cy
  app/api/           Server routes for the AI tutor and AI card suggestions
  app/auth/callback  Magic-link sign-in
  proxy.ts           Sends bare URLs to the right language and refreshes the Supabase session
  components/        Shell, lesson renderer, diagrams, question types, page views
  content/<subject>/ Lessons, questions, topics and tests for each subject
  lib/content/       Content types, the subject catalogue and lookups
  lib/i18n/          Interface text in English (en.ts) and Welsh (cy.ts)
  lib/progress/      Browser progress store, Supabase writes and merging
  lib/assess/        Marking
  lib/srs.ts         Flashcard scheduling
supabase/migrations  Database schema and row level security
```

### Design decisions

Course content lives in the repository as typed TypeScript, not in the database. Lessons and questions get reviewed in pull requests, the type checker catches a missing Welsh field, and a test (`src/lib/logic.test.ts`) checks that both languages have the same structure, that quiz questions exist and that every spec reference points at a real qualification. The database stores only per-user data. If non-developers need to edit content later, the same types can back a CMS.

Progress is keyed by content ids, never by language. Switching between English and Welsh changes the text you see and nothing else. Lesson flashcards share ids across languages, so a card learned in Welsh counts as learned in English.

The browser copy of progress is the working copy. When someone signs in, it is merged with the account copy (newest record wins) and every later change is written to Supabase as it happens. This keeps the app usable without an account and when the network drops. The known limit: deletions aren't tracked yet, so a deck deleted on one device can return from another device's copy.

Welsh isn't machine-translated in the browser. Interface text has a Welsh file with the same keys as the English one, and each lesson has a separately written Welsh body using WJEC/CBAC terminology.

### Adding a subject

1. Add any missing subjects, boards or qualifications in `src/lib/content/catalogue.ts`.
2. Create `src/content/<subject>/` with lessons (`Lesson`), questions (`Question`), topics and assessments, following `src/content/biology/`.
3. Register them in `src/lib/content/index.ts`.
4. Run `npm test`. The content integrity tests will flag missing translations and broken references.

## Roadmap

Foundation (done): repository, architecture, database schema, auth, bilingual infrastructure, subject catalogue, lesson, flashcard and assessment systems, AI tutor.

Next:

- Biology: infection and response (4.3), then bioenergetics, homeostasis, inheritance and ecology. Cell biology (4.1) and organisation (4.2) are written.
- Add diagrams and Simpler versions to the other core subjects, and grow each past ten lessons, starting with Maths.
- Map Biology lessons to Edexcel, OCR, WJEC Eduqas and the Made-for-Wales Integrated Science specification.
- Review of the Welsh lesson text by a Welsh-speaking Biology teacher.
- Check the catalogue against board specifications and set `verified: true`.
- Break test results down by subtopic as well as topic.
- PDF and Word uploads for flashcards.
- Full mock exams once enough topics exist to make them meaningful.
- AI marking of written answers, shown alongside the mark scheme and never replacing it.
- Rate limiting on the AI routes before sign-ups open widely.
- Dark mode.
- Second subject, using Biology as the template.

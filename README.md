# KHS Study Kit

KHS Study Kit is a React/TypeScript student-learning application prototype. The codebase contains study planning, textbook-image upload, AI-assisted explanations and quizzes, flashcards, progress views, focus tools, and parent-facing screens.

## Implemented application areas

- Student authentication and profile/preferences screens
- Subject and study-plan workflows
- Textbook-image upload and OCR/explanation workflow
- Quiz generation and result tracking
- Flashcards, doubts, and revision-oriented screens
- Focus mode, daily schedule, analytics, and parent-facing views
- Supabase database and storage integration points

These are codebase capabilities and workflows, not a claim that every remote service or deployment is configured and operational.

## Technology

- React and TypeScript
- Supabase Auth, Postgres, Storage, and Edge Function integrations
- Tailwind CSS and reusable UI components
- Browser speech synthesis for text-to-speech features

## Setup

The repository is an exported application source tree. Review its deployment provider configuration and Supabase project setup before attempting a local build. The repository currently does not include a complete package manifest and lockfile pair, so a reproducible local install cannot yet be documented.

## Security and privacy status

- The textbook-image storage bucket is configured for public reads in the existing migration. Anyone with an object URL may be able to view uploaded images. Do not upload private documents or personal information.
- Apply `00003_security_hardening.sql` to restrict uploads and deletes to each authenticated user's own storage folder. This migration must be applied to the connected Supabase project; committing it does not apply it remotely.
- New signups must not receive administrator privileges automatically. The hardening migration changes the trigger so new accounts receive the `user` role. Promote a trusted administrator manually using a controlled database operation.
- The legacy `aiEngine.ts` browser-to-provider API-key path is disabled. Use the server-side Supabase Edge Function integrations in `aiClient.ts`; never put provider secrets in `VITE_*` variables.
- The existing auth configuration disables email confirmation. Review this setting before any public deployment.
- Verify Row Level Security, Storage policies, Edge Function authorization, rate limits, and data retention in the actual Supabase project before using real student accounts.

## Important limitations

This is an educational application prototype, not a certified student-information system. Do not use it for sensitive student records until the database, storage, AI endpoints, and deployment configuration have undergone a complete security and privacy review.

# AI & Learning Study

Digitized version of the AI-in-education experiment: pre-test → 45-minute study
(reading, plus AI chat for Groups B/C) → post-test → synthesis test, with a
researcher dashboard for scoring, transcript tagging, and CSV export.

## Local setup

1. **Get a Postgres database.** The easiest path is to create a free Render
   Postgres instance now and use it for both local dev and (later) production:
   - Go to [dashboard.render.com](https://dashboard.render.com) → New → PostgreSQL
   - Pick the free plan, any region/name
   - Once created, copy the **External Database URL**

   > Free-tier Render Postgres instances expire after ~30-90 days. That's fine
   > for building and testing now, but before you start collecting real
   > participant data, upgrade to a paid "Starter" instance (~$7/mo) so the
   > database doesn't get wiped mid-study. `pg_dump`/`pg_restore` (or Render's
   > dashboard) can migrate data if you switch instances.

2. **Configure environment variables.**
   ```
   cp .env.example .env
   ```
   Fill in `DATABASE_URL` with the connection string from step 1, set
   `SESSION_SECRET` and `ADMIN_PASSWORD` to your own values, and set
   `ANTHROPIC_API_KEY` to your Anthropic API key. Never commit `.env`.

3. **Install and migrate.**
   ```
   npm install
   npx prisma migrate dev --name init
   ```

4. **Run it.**
   ```
   npm run dev
   ```
   Visit `http://localhost:3000` for the participant flow, or
   `http://localhost:3000/admin` for the researcher dashboard.

## Deploying to Render

1. Push this repo to GitHub.
2. In Render: New → Web Service → connect the repo.
   - Build command: `npm install`
   - Start command: `npm run start`
3. In the service's Environment tab, set `DATABASE_URL` (same Postgres
   instance, or a new one), `SESSION_SECRET`, `ANTHROPIC_API_KEY`,
   `ANTHROPIC_MODEL` (optional), and `ADMIN_PASSWORD`.
4. First deploy: run `npx prisma migrate deploy` once, either via Render's
   Shell tab on the service or by adding it to the build command
   (`npm install && npx prisma migrate deploy`).

## How the participant flow works

Each participant moves through a fixed sequence — consent → survey → pre-test
→ (Group C guide) → 45-minute study → post-test → synthesis → done. Every page
re-checks server-side what the participant has already completed and redirects
them to the correct step, so there's no way to navigate back to the reading
once testing has started. See `src/lib/flow.js` for the single function that
decides "what page should this participant be on."

Group and subject (Behavioral Economics or Quantum Mechanics) are assigned
automatically at survey submission, balanced within strata of AI-usage
frequency × subject familiarity — see `src/lib/assignment.js`.

## Chat logging

Every chat message (both participant and AI) is logged with a timestamp to
the `ChatMessage` table. The AI is called with no system prompt, so Groups B
and C get an identical tool and the model never knows which group a
participant is in. Researchers tag each participant message as
"mechanism-seeking" or "answer-seeking" from the participant detail page in
`/admin` — this is what the pilot found to be the strongest predictor of
learning outcomes.

## Content

Reading passages, test questions, and answer keys live as plain data in
`src/content/be.js`, `src/content/qm.js`, and `src/content/guide.js` — not in
the database, since they're fixed per subject. Edit those files directly if
you need to change wording or fix a typo.

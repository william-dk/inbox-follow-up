# Inbox Follow-Up

A small local demo app that ranks email-like message threads by follow-up urgency, explains why each thread matters, and generates a draft reply to copy.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173/
```

## Test

```bash
npm test
```

## Demo path

1. Open the dashboard.
2. Start with the top summary stats.
3. Click the highest-ranked thread.
4. Show the urgency score, explanation reasons, suggested next action, and draft reply.
5. Use the status filters: All, Needs Reply, Waiting, Closed.
6. Copy a draft reply.

## Scope

This project is fully local. It uses seeded sample data only and does not connect to Gmail, Slack, external APIs, a backend, a database, or any auth provider.

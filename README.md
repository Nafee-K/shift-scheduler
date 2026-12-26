# Shift Scheduler

A web app to help managers schedule staff shifts.

### Status
V1 in development.

## Features
- Add and remove employees
- Employee list saved in the browser
- Employee availability (set available days)

## Planned
- Weekly schedule
- Warnings for double-booking, unavailability and weekly hour limits

## Tech stack
TypeScript, React 18, Vite, ESLint

## Run it locally
Requires Node.js (LTS) and Git.

```bash
git clone https://github.com/Nafee-K/shift-scheduler.git
cd shift-scheduler
npm install
npm run dev
```

## Decisions
- **Vite:** fast and simple for a browser-only front end.
- **React 18:** matches SharePoint Framework.
- **localStorage:** enough until there's a backend. Data doesn't sync between devices.

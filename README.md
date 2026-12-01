# DevPulse Frontend

Next.js dashboard for **DevPulse**, an API webhook inspector and uptime monitor. It talks to the companion API: [devpulse-backend](https://github.com/Ibrahim-Alaa-Ibrahim/devpulse-backend).

## Pages

| Route | What it does |
|---|---|
| `/` | Home page with a backend connection test |
| `/endpoints` | List and create webhook endpoints, each with its receiving URL |
| `/endpoints/[id]` | Live list of received requests (body, query, headers), refreshed every 3 seconds |
| `/monitors` | Add websites to monitor and see status, response time, uptime, and recent checks, refreshed every 5 seconds |

## Tech stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React and TypeScript
- Tailwind CSS

## Getting started

The backend must be running first (see its README). By default the dashboard expects it at `http://localhost:4000`.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To use a different backend address, create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (also type-checks the project) |
| `npm run start` | Serve the production build |

## Notes

- Data is refreshed by polling the API. There are no websockets yet.
- The endpoint details page reads the route parameter inside a `Suspense` boundary, which is required when Cache Components is enabled.
- There is no login. See the backend README for the known limitations.

## Project structure

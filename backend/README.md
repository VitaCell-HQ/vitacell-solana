# backend/

Reserved for the future VitaCell API.

## Planned endpoints

- `POST /api/waitlist` — accept `{ email }`, store, send confirmation
- `POST /api/health` — ingest battery health events from clients
- `GET  /api/sync`    — config + nudges for connected devices

## Stack (TBD)

Likely Node + Hono + Postgres, deployed on Fly.io or Railway. Keeping it
separate from `frontend/` so we can deploy independently and reuse the API
across mobile / desktop / EV clients.

Until then, `frontend/components/Waitlist.tsx` simulates a successful submit
with a 700 ms delay. Wire it up by replacing the `setTimeout` with a `fetch`
call to the deployed endpoint.

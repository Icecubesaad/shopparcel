# ShopParcel

Synthetic Next.js storefront and Express/PostgreSQL API with shared validation/pricing package. API provides product, cart, and order endpoints plus `/health`.

## Local run

Needs Node.js 22+, npm, and Docker Compose or PostgreSQL 16. Run `npm install`, `npm test`, then `docker compose up --build`. Storefront is on port 3000; API on 4100. Direct API run needs `DATABASE_URL` and optional `PORT` (default 4100): `npm start --workspace=@shopparcel/api`. The web app uses `NEXT_PUBLIC_API_URL` (default `http://localhost:4100`). Set `ALLOWED_ORIGINS` for the API CORS allowlist; Compose uses localhost port 3000. Database credentials are synthetic demo values. See `docs/ARCHITECTURE.md`.

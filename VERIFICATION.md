# Verification

Run `npm test` for shared rules, API workflow, and web helper tests. Build from monorepo root: `docker build -f apps/api/Dockerfile -t shopparcel-api .` and `docker build -f apps/web/Dockerfile -t shopparcel-web .`. `docker compose up --build` starts PostgreSQL and both applications; verify health and product/cart/order CRUD against the live database. Fixtures and compose credentials are synthetic.

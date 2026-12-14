# ShopParcel architecture

ShopParcel is an npm workspace monorepo with three independently testable parts: `packages/shared` contains validation and integer-cent pricing, `apps/api` is an Express/PostgreSQL service, and `apps/web` is a Next.js storefront. Both Dockerfiles build from the repository root and copy the shared package. The storefront reads the catalog from the API. Compose starts PostgreSQL and both apps.

The API workflow creates products, creates carts, and checks out a cart into an order. `DATABASE_URL` configures the PostgreSQL connection. Workspace-specific tests support isolated CI/CD changes.

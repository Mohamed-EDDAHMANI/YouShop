# Docker usage

This repository includes per-service Dockerfiles and a `docker-compose.yml` at the repository root.

Quick commands:

- Build all images:

```bash
docker-compose build
```

- Start services (foreground):

```bash
docker-compose up --build
```

- Stop services:
- Stop services:
```bash
docker-compose down
```

Files added:

- [apps/gateway/Dockerfile](apps/gateway/Dockerfile)
- [apps/auth-service/Dockerfile](apps/auth-service/Dockerfile)
- [apps/catalog-service/Dockerfile](apps/catalog-service/Dockerfile)
- [apps/inventory-service/Dockerfile](apps/inventory-service/Dockerfile)
- [apps/orders-service/Dockerfile](apps/orders-service/Dockerfile)
- [.dockerignore](.dockerignore)
- [docker-compose.yml](docker-compose.yml)

Postgres:

- A Postgres service (`postgres:15`) is included. Example DB connection: `postgresql://postgres:password@postgres:5432/youshop`. See `.env.example`.

Notes:

- Each Dockerfile uses a multi-stage build. The builder stage installs dev dependencies and runs `npm run build -- <project>` to compile TypeScript.
- The final image installs only production dependencies and runs the compiled `dist/apps/<project>/main.js` file.
- Ports exposed by default: gateway=3000, auth-service=3001, catalog-service=3002, inventory-service=3003, orders-service=3004.

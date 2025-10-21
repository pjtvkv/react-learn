# React Learn Sandbox

Docker-powered React + Vite sandbox for experimenting with React using a hot-reloading development server.

## Prerequisites
- Docker Desktop or Docker Engine 20+
- Docker Compose v2 (bundled with recent Docker Desktop releases)

## Getting Started
1. Build and start the dev server:
   ```bash
   docker compose up
   ```
   The container automatically installs dependencies on the first run and starts Vite in watch mode.
2. Open http://localhost:5173 to see the running app.
3. Edit files under `src/` (for example `src/App.jsx`) and save—changes appear instantly thanks to hot reload.

To stop the environment, press `Ctrl+C` in the terminal or run:
```bash
docker compose down
```

## Other Useful Commands
- Run a one-off command inside the container (e.g. tests or linting):
  ```bash
  docker compose run --rm web npm test
  ```
- Rebuild dependencies after changing `package.json`:
  ```bash
  docker compose build --no-cache web
  ```

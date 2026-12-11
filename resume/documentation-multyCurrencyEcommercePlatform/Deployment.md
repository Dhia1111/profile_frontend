# Deployment

The repository ships a `Dockerfile` for containerized deployment. Below are the recommended
approaches.

## Docker Image

Multi-stage build on .NET 8:

```text
Stage 1 (build):   mcr.microsoft.com/dotnet/sdk:8.0 → dotnet publish -c Release
Stage 2 (runtime): mcr.microsoft.com/dotnet/aspnet:8.0 → dotnet Ecommerce1.dll
```

- Container listens on port `5000` (`ENV ASPNETCORE_URLS=http://*:5000`).
- Port `5000` is exposed via `EXPOSE 5000`.

### Build & run

```bash
docker build -t ecommerce-api .
docker run -d -p 5000:5000 \
  -e ASPNETCORE_ENVIRONMENT=Development \
  --name ecommerce-api \
  ecommerce-api
```

### Database in Docker

Run PostgreSQL in a container on the host and connect with `host.docker.internal`:

```bash
docker run -d --name ecommerce-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=your_db \
  -p 5432:5432 \
  postgres:16
```

Keep the existing connection string in `appsettings.Development.json` which already points at
`host.docker.internal:5432`.

## Configuration in Production

Prefer environment variables over committed settings. `clsGlobale` reads both
`appsettings.Development.json` and environment variables, so keys can be overridden at runtime:

```bash
docker run -d -p 5000:5000 \
  -e JWT_SECRET=... \
  -e stripeSecretKey=... \
  -e ConnectionSetting="Host=...;Username=...;Password=...;Database=..." \
  -e ASPNETCORE_ENVIRONMENT=Production \
  ecommerce-api
```

## Deploy to a Cloud Host

Any platform that runs containers or .NET 8 is suitable (Azure App Service, AWS ECS,
Google Cloud Run, DigitalOcean, etc.). General steps:

1. Build and push the Docker image to a registry.
2. Provide the runtime secrets as environment variables.
3. Point the connection string at a managed PostgreSQL instance.
4. Configure a domain/TLS and forward requests to port `5000`.
5. Create the database schema (raw SQL / Npgsql — no migrations included).

## Frontend

The API is built for a React SPA. Configure:

- The frontend origin in the `AllowReactApp` CORS policy in `Program.cs`.
- `GetVerifyEmailLink` in settings to the frontend's email-verification route.

## Post-Deployment Checklist

- [ ] Real secrets replaced (Stripe, Cloudinary, SMTP, JWT).
- [ ] CORS allow-list updated to the production frontend origin.
- [ ] HTTPS enabled; TLS handler hardened (remove the testing certificate callback).
- [ ] Stripe webhook endpoint configured with the `handlingStripHooks` URL and signing secret.
- [ ] PostgreSQL schema present and accessible from the container.
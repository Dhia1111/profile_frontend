# Getting Started

How to set up and run the backend locally.

## Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- PostgreSQL (running locally or via Docker)
- Optional but recommended: [Docker](https://www.docker.com/)
- Accounts/keys for third-party services (see [Configuration](Configuration.md)):
  - Stripe (secret key, webhook secret, CLI account)
  - Cloudinary (cloud name, API key, API secret)
  - GeoNames (username)
  - Gmail SMTP app password

## 1. Clone & Restore

```bash
git clone <repo-url>
cd ecommerce_backend1_with_postgre_sql
dotnet restore Ecommerce1.sln
```

## 2. Configure the Database

Open `Ecommerce1/appsettings.Development.json` and set your connection string:

```json
"ConnectionSetting": "Host=host.docker.internal;Port=5432;Username=postgres;Password=YOUR_PASSWORD;Database=YOUR_DB"
```

> Note: The `ConnectionLayer` reads the `ConnectionSetting` key automatically (in
> `clsConnectionGenral`), so just configure the JSON or an environment variable named
> `ConnectionSetting`.

## 3. Set Required Secrets

Fill in all keys in `appsettings.Development.json` (see [Configuration](Configuration.md) for the full list). Never commit real secrets.

## 4. Run the API

```bash
cd Ecommerce1
dotnet run
```

By default the launch settings expose Swagger at:

- HTTPS: `https://localhost:7072/swagger`
- HTTP: `http://localhost:5155/swagger`

## 5. Run with Docker

The repository includes a `Dockerfile` (multi-stage build on .NET 8).

```bash
docker build -t ecommerce-api .
docker run -p 5000:5000 ecommerce-api
```

The container listens on port `5000` (`ASPNETCORE_URLS=http://*:5000`).

## Default Admin

A default admin account with the user name `A1111` is protected by the system: it cannot be deleted or downgraded so that there is always at least one admin.

## Next Steps

- Read the [Architecture](Architecture.md) to understand the code layout.
- Browse every endpoint in the [API Reference](API-Reference.md).
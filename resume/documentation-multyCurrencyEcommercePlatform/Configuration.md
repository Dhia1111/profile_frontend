# Configuration

All configuration lives in `Ecommerce1/appsettings.Development.json`. The API reads it
through `clsGlobale` (`Ecommerce1/clsGlobale.cs`).

> **Security warning:** The committed file contains real-looking secrets. Rotate and move
> them into environment variables or a secret store before production.

## Settings Reference

| Key | Description | Used By |
|-----|-------------|---------|
| `BestImageExtension` | Preferred image extension for Cloudinary uploads (e.g. `.WebP`). | Product image upload |
| `geonamesUserName` | GeoNames account username. | Address/city/post-code validation |
| `JWT_SECRET` | Symmetric key used to sign and verify JWTs. | `clsGlobale` token helpers |
| `stripeSecretKey` | Stripe secret key. | PaymentIntent creation |
| `StripeWebHook` | Stripe webhook signing secret (`whsec_...`). | Webhook signature verification |
| `StripAccountCLI` | Stripe account ID (`acct_...`) used for `RequestOptions.StripeAccount`. | PaymentIntent creation |
| `ConnectionSetting` | PostgreSQL connection string. | Database access |
| `Email` | Gmail address used to send emails. | Email verification |
| `EmailPassWord` | Gmail SMTP app password. | Email verification |
| `GetVerifyEmailLink` | Frontend URL where users verify their email, plus the `?token=` param. | Verification email link |
| `ImagesUrl` | Cloudinary image base URL. | Building product image URLs |
| `UploadDiractory` | Cloudinary upload directory/base URL. | Image handling |
| `baseGeoNameUrl` | GeoNames API base URL. | Location HTTP client |
| `CurrencyExChangeAPI` | Frankfurter API base URL (`https://api.frankfurter.dev/v1/latest`). | Currency conversion |
| `API_KEY` | Cloudinary API key. | Cloudinary client |
| `API_SECRET` | Cloudinary API secret. | Cloudinary client |
| `CloudName` | Cloudinary cloud name. | Cloudinary client |

## Database Connection

PostgreSQL connection string example:

```
Host=host.docker.internal;Port=5432;Username=postgres;Password=...;Database=...
```

- `host.docker.internal` resolves to the host machine from inside a Docker container.
- For local runs, replace it with `localhost`.
- Data access is raw Npgsql SQL (`ConnectionLayer`). There is no EF Core migration system;
  schema must be created beforehand.

## External Services

| Service | Purpose | Keys needed |
|---------|---------|-------------|
| [Stripe](https://stripe.com) | Payments, 3DS, webhooks | `stripeSecretKey`, `StripeWebHook`, `StripAccountCLI` |
| [Cloudinary](https://cloudinary.com) | Product/test image hosting | `CloudName`, `API_KEY`, `API_SECRET` |
| [GeoNames](http://www.geonames.org) | Country/city/postal validation | `geonamesUserName` |
| [Frankfurter](https://api.frankfurter.dev) | Live currency exchange rates | none (public) |
| Gmail SMTP | Transactional/verification email | `Email`, `EmailPassWord` (app password) |

## CORS

`Program.cs` registers a single policy `AllowReactApp` allowing the origin
`https://localhost:3000` with credentials. Adjust this list to match your deployed frontend
(e.g., `https://bestphoneaccessories.netlify.app` — shown commented out).

## Swagger

Swagger UI is enabled only when `ASPNETCORE_ENVIRONMENT=Development`.

## Recommended Production Changes

1. Remove secrets from `appsettings.Development.json`; use environment variables (the static
   `clsGlobale` config also reads env vars).
2. Harden the `HttpClientHandler` `ServerCertificateCustomValidationCallback` (currently returns
   `true` for testing).
3. Enable HTTPS redirection and a strict CORS allow-list.
4. Add real database migrations for the PostgreSQL schema.
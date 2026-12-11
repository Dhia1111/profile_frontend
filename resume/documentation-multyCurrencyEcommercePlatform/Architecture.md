# Architecture

A clean 3-tier architecture separates HTTP concerns, business rules, and data access.

## Solution Layout

```text
Ecommerce1.sln
├── Ecommerce1/                  ASP.NET Core Web API (presentation layer)
│   ├── Program.cs               Startup / DI / middleware
│   ├── clsGlobale.cs            Config helpers, JWT, email sending
│   ├── clsValidation.cs         GeoNames-based address validation, decimal checks
│   ├── Controllers/             REST API controllers
│   └── wwwroot/images/          Static images
├── BusinessLayer/                Domain objects & business rules
│   └── cls*.cs                  clsUser, clsProduct, clsTransaction, clsCartItem, ...
└── ConnectionLayer/             Data access + DTOs
    └── cls*.cs                  Npgsql queries and DTO definitions
```

## Dependency Flow

```text
Client (React SPA)
      │  HTTP (JSON) + HttpOnly cookies
      ▼
Ecommerce1 (Controllers) ──────► BusinessLayer ──────► ConnectionLayer ──► PostgreSQL
      │  │                        (business rules)      (Npgsql / SQL)
      │  └──► clsGlobale (JWT, SMTP, config)
      └──────► External services: Stripe, Cloudinary, GeoNames, Frankfurter
```

- **Ecommerce1** depends on **BusinessLayer**.
- **BusinessLayer** depends on **ConnectionLayer**.
- **ConnectionLayer** has no upward dependencies; it owns DTOs and the `Npgsql` connection logic.

## Layer Responsibilities

### 1. Presentation / API (`Ecommerce1`)

- Routes and HTTP contracts (controllers under `Ecommerce1/Controllers`).
- Startup configuration: DI, CORS, Swagger, static files, JWT support, `HttpClient` named clients.
- Request-level authorization checks (`cookies` → JWT → user role/permissions).
- External service orchestration (Stripe, Cloudinary).
- See [API Reference](API-Reference.md).

### 2. Business / Domain (`BusinessLayer`)
- Plain C# classes with a private `enMode { Add, Update }` pattern.
- Classes validate and orchestrate persistence through the connection layer.
- Examples: `clsUser`, `clsProduct`, `clsTransaction`, `clsCartItem`, `clsCatygory`, `clsCurrency`, `clsPerson`.

### 3. Connection / Data (`ConnectionLayer`)
- Raw SQL via Npgsql (no ORM).
- DTO classes (e.g., `DTOUser`, `DTOProduct`) and static data-access classes
  (`clsUser`, `clsProduct`, `clsTransaction`, ...).
- Every method returns a DTO or a collection; business layer converts them into domain objects.

## Module Map

The codebase groups APIs by area. The main modules are:

| Module | Controller(s) | Purpose |
|--------|---------------|---------|
| Authentication | `LogInLogOutAPIs` | Sign up, log in/out, verify email |
| Users | `clsUsersAPIs` | Manage users, roles, permissions |
| Products | `clsProductMangentAPIs` | Product CRUD + categories + images |
| Customer | `clsCustomerMangmentAPIs` | Cart, profile, payment |
| Payments | `clsStripeHookControlerAPIs` | Stripe webhook handling |
| Transactions | `clsTransactionAPIs` | Transaction history + currencies |
| Locations | `clsLocationAPIs` | Countries, cities, post codes, IP lookup |
| Test/Utility | `APIsTestContoler` | Image upload/list, misc utilities |

## Key Infrastructure (`Program.cs`)

- Named `HttpClient` instances for `GeoClient` (GeoNames) and `CurrencyExchange` (Frankfurter), both using TLS 1.2/1.3.
- Singleton `Cloudinary` instance from config.
- CORS policy `AllowReactApp` for `https://localhost:3000`.
- Authentication/`Authorization` services registered but the JWT cookie checks are performed manually in controllers.
- Swagger UI enabled only in the `Development` environment.
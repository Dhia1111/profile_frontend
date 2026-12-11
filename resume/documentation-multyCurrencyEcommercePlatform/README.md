# Ecommerce Backend Documentation

A production-oriented e-commerce backend API built with **ASP.NET Core 8** and **PostgreSQL**. It exposes a 3-tier REST API that powers a React frontend with full user management, product catalog, cart, multi-currency pricing, Stripe 3DS payments, address validation, and email verification.

This folder contains the official project documentation.

- [Getting Started](Getting-Started.md) — prerequisites, local run, environment setup
- [Architecture](Architecture.md) — project structure and 3-tier design
- [API Reference](API-Reference.md) — all endpoints grouped by module
- [Configuration](Configuration.md) — app settings, secrets, and third-party services
- [Deployment](Deployment.md) — Docker and production deployment notes

## Quick Overview

| Area | Summary |
|------|---------|
| **Language / Framework** | C#, ASP.NET Core 8, .NET 8 |
| **Database** | PostgreSQL (via Npgsql, raw ADO.NET) |
| **Architecture** | 3-tier: API → Business → Connection |
| **Payments** | Stripe 3DS + webhooks |
| **Image hosting** | Cloudinary |
| **Address validation** | GeoNames |
| **Currency conversion** | Frankfurter (api.frankfurter.dev) |
| **Auth** | JWT stored in HttpOnly cookies |
| **Swagger** | Available in Development |

## Solution Projects

| Project | Role |
|---------|------|
| `Ecommerce1` | ASP.NET Core Web API host, controllers, Swagger |
| `BusinessLayer` | Business logic and domain objects |
| `ConnectionLayer` | Database access (Npgsql) and DTOs |

## Feature Highlights

- **Authentication & Authorization** — JWT in HttpOnly cookies, role/permission-based access.
- **Email verification** — SMTP (Gmail) confirmation emails with tokenized links.
- **Product management** — CRUD with categories and Cloudinary image upload.
- **Catalog browsing** — filtering by category and price, with currency-aware prices.
- **Cart** — per-user cart items.
- **Checkout & Payments** — Stripe PaymentIntents with 3DS, multi-currency, webhook confirmation.
- **Location services** — countries, cities, and post codes via GeoNames; IP geolocation.
# API Reference

All controllers are prefixed with `api/Ecommerce/`. Base URL depends on environment:

- Local HTTPS: `https://localhost:7072`
- Local HTTP: `http://localhost:5155`
- Docker: `http://localhost:5000`

## Authentication

Most endpoints authenticate via **HttpOnly cookies** set at login:
- `Authentication` — JWT containing the user ID.
- `GuidID` — JWT containing a transaction/payment GUID (used during checkout).

Controllers manually extract and validate these cookies. There is no `Authorization` header scheme; the JWT bearer middleware is registered but commented out.

---

## 1. Authentication & Accounts

Controller: `LogInLogOutAPIs` — route `api/Ecommerce/LogInLogOut`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `SignUp` | Create a new customer account (validates password ≥ 9 chars, ≥ 2 letters, ≥ 2 digits; sends a verification email). |
| POST | `LogIn` | Log in with username/password; sets `Authentication` and `GuidID` cookies. |
| POST | `IsUserNameAvalibale` | Body: username string. Returns `true` if the username is free. |
| POST | `LogOut` | Clears `Authentication` and `GuidID` cookies. |
| GET | `IsLogedIn` | Returns `true` if the `Authentication` cookie maps to a valid user. |
| POST | `VERIFYEMAIL` | Body: GUID token. Verifies the email and logs the user in. |

### Request examples

```
POST /api/Ecommerce/LogInLogOut/SignUp
Content-Type: application/json

{
  "userName": "johndoe",
  "userPassword": "MyPassword123",
  "person": { "firstName": "John", "lastName": "Doe", "email": "j@example.com" }
}
```

```
POST /api/Ecommerce/LogInLogOut/VERIFYEMAIL
Content-Type: application/json
"2f4b3a1e-...-c8d3e4"
```

---

## 2. User Management

Controller: `clsUsersAPIs` — route `api/Ecommerce/clsUsersAPIs`
Requires admin or specific permission (see `enAtherizations`).

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `UpdateUserAthorizationAndRole` | Update a user's role and authorization bitmask. |
| DELETE | `DeleteUser/{Id}` | Delete a user (and dependencies). |
| GET | `GetAllUsers` | List all users. |
| GET | `GetAthorizationOptions` | Enum of authorization options (`id`, `name`). |
| GET | `GetUserRoles` | Enum of roles (`id`, `name`). |

### Roles (`enRole`)
| Value | Name |
|-------|------|
| 1 | Admine |
| 2 | Customer |
| 3 | AthorizedUser |

### Permissions (`enAtherizations`)
| Value | Name |
|-------|------|
| 1 | UpdateUser |
| 2 | DeleteUsers |
| 4 | ShowTransactionList |
| 8 | DeleteTransaction |
| 16 | ShowTransactionDetails |
| 32 | AddProduct |
| 64 | UpdateProduct |
| 128 | DeleteProduct |
| 256 | ShowProductList |
| 512 | ClearCatigoriesForAProduct |
| 1024 | SowUserDetails |
| 2048 | ShowUsersList |
| 4096 | GetProductDetails |

---

## 3. Product Management

Controller: `clsProductMangentAPIs` — route `api/Ecommerce/ProductMangment`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `AddProduct` | Add a product (multipart form: `stProduct`, `stcatigories`, `Image`). Uploads image to Cloudinary. |
| POST | `UpdateProduct` | Update a product (multipart form). Optionally replaces the image. |
| DELETE | `DeleteProduct/{ProductID}` | Delete a product (only if not referenced by a transaction). |
| DELETE | `DeleteCatigoriesForProduct/{ProductID}` | Remove all categories from a product. |
| GET | `GetProduct/{ID}` | Get a single product with its categories. |
| GET | `GetAllProducts` | Get all products (auth required). |
| GET | `GetAllProductsForCatigory/{CatigoryName}` | Products for a category. |
| GET | `GetAllCatigoriesNames/{CatigoryName}` | Category names (fuzzy search). |
| GET | `GetAllProductsForFilter/{CatigoryName}/{Currency}/{MinPrice}/{MaxPrice}` | Filter products by category, currency, and price range. Prices converted via Frankfurter API. |
| GET | `IsUserAtherized/{Athorization}` | Check permission; `-1` checks for admin. |

### Add/Update product form fields
- `stProduct` — JSON string of `DTOProduct`.
- `stcatigories` — JSON string of `List<enCatigories>`.
- `Image` — image file (allowed extensions: `.jpg`, `.jpeg`, `.png`, `.gif`, `.bmp`, `.webp`).

---

## 4. Customer & Payments

Controller: `clsCustomerMangmentAPIs` — route `api/Ecommerce/CustomerMangment`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `CartItems` | Get the logged-in user's cart items (with image URLs). |
| GET | `GetPerson` | Get the logged-in user's personal data. |
| POST | `Payment` | Start a Stripe payment for the cart (returns `clientSecret`). |

### Payment request body (`DTOPayment`)
```json
{
  "inCludedProductList": [ { "productID": 1, "numberOfItems": 2 } ],
  "paymentMethodID": "pm_...",
  "personInf": {
    "firstName": "John", "lastName": "Doe", "email": "j@example.com",
    "phone": "+123456789", "country": "United States",
    "city": "New York", "postCodeAndLocation": "10001//New York"
  },
  "currency": "USD"
}
```

The endpoint validates the location via GeoNames, converts the price using the selected currency, creates a pending transaction, and creates a Stripe `PaymentIntent`. The client uses the returned `clientSecret` to complete 3DS authentication.

---

## 5. Stripe Webhooks

Controller: `clsStripeHookControlerAPIs` — route `api/Ecommerce/clsStripeHookControlerAPIs`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `handlingStripHooks` | Verifies the Stripe signature and updates transaction state (`succeeded`, `failed`, `requires_payment_method`, ...). |

Configure this URL as a Stripe webhook endpoint and enable at least `payment_intent.succeeded` and `payment_intent.payment_failed`.

---

## 6. Transactions & Currencies

Controller: `clsTransactionAPIs` — route `api/Ecommerce/clsTransactionAPIs`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `GetAllTransactions` | List all transactions (admin permission). |
| GET | `GetInCludedProductsInTransaction/{TransactionID}` | Products in a transaction. |
| DELETE | `DeleteTransaction/{Id}` | Delete a transaction and its included products. |
| GET | `GetCurrencies/{ID}` | Currencies supported for a country ID. |
| GET | `GetCurrenciesUsingCountryName/{CountryName}` | Currencies for a country name. |
| GET | `GetExchangeRatesToUsd` | Live exchange rates relative to USD (Frankfurter API). |

### Transaction states (`enState`)
`Pending`, `Succeeded`, `Failed`, `Processing`, `RequiresAction` (per code switches in webhook handling).

---

## 7. Location Services

Controller: `clsLocationAPIs` — route `api/Ecommerce/clsLocationAPIs`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `GetCounties` | List all countries. |
| GET | `GetCityies/{CountryName}` | Cities for a country (GeoNames). |
| GET | `GetPostCodes/{CountryName}/{CityName}` | Post codes for a city, formatted `code//placeName`. |
| GET | `AddressDataByIpAddress` | IP-based location lookup (IP2Location data). |

---

## 8. Utility / Test

Controller: `APIsTestContoler` — route `api/Ecommerce/APIsTestContoler`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `upload` | Upload an image to Cloudinary, returns `{ "url": "..." }`. |
| GET | `list` | List resources from Cloudinary. |
| GET | `GetAthorizations` | Enum of authorization options. |

---

## Common Response Shape

Error/success messages use `DTOGeneralResponse`:
```json
{ "message": "...", "code": 200, "error": "none" }
```

## HTTP Status Codes Used

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad request / validation failure |
| 405 | Not authorized (used for failed authorization checks) |
| 500 | Server error / external service failure |
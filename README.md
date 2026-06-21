# QA Practice Platform - Cypress Automation

This repository contains Cypress automation tests for a local E-Commerce QA practice platform.

The project covers UI testing, API testing, and database validation using MySQL.

## Tech Stack

- Cypress
- JavaScript
- Mocha / Chai assertions
- Cypress fixtures
- Page Object style classes
- `cy.request()` for API testing
- `cy.task()` for SQL/database validation
- MySQL

## Application Under Test

Base URL:

```txt
http://localhost:3000
```

Main features covered:

- Registration
- Login
- Search and filter products
- Add to cart
- Cart calculation
- Checkout
- API validation
- Database validation

## Project Structure

```txt
cypress
│
├── e2e
│   ├── AppTest.cy.js
│
├── fixtures
│   ├── example.json
│
├── pages
│   ├── registeration.js
│   ├── login.js
│   ├── search.js
│   ├── cart.js
│
└── support
    ├── e2e.js

cypress.config.js
package.json
```

## Test Coverage

### UI Tests

| Area | Coverage |
|---|---|
| Registration | Positive registration, duplicate email, missing required fields |
| Login | Positive login, invalid login, missing fields |
| Search | Search existing product, invalid search |
| Filter | Filter by category, clear filter |
| Cart | Add item, add multiple items, verify cart contents |
| Checkout | Complete checkout and validate order creation |

### API Tests

| Endpoint | Method | Validation |
|---|---|---|
| `/api/auth/login` | POST | Login success and session cookie |
| `/api/auth/register` | POST | User registration response |
| `/api/products` | GET | Product search and filtering |
| `/api/cart/add` | POST | Product added to cart |
| `/api/checkout` | POST | Order created successfully |

### Database Tests

| Validation | SQL Example |
|---|---|
| Check user exists | `SELECT * FROM users WHERE email = ?` |
| Check product exists | `SELECT * FROM products WHERE name = ?` |
| Check order exists | `SELECT * FROM orders WHERE id = ?` |
| Check cart/order relation | Validate saved product and order data |

## How to Install

```bash
npm install
```

Install Cypress:

```bash
npm install cypress --save-dev
```

Install MySQL package if database validation is used:

```bash
npm install mysql2
```

## How to Run

Open Cypress runner:

```bash
npx cypress open
```

Run tests headless:

```bash
npx cypress run
```

Run a specific spec:

```bash
npx cypress run --spec cypress/e2e/AppTest.cy.js
```

Run in Chrome:

```bash
npx cypress run --browser chrome
```

## Database Task Example

Example `cypress.config.js` task:

```js
const { defineConfig } = require("cypress");
const mysql = require("mysql2/promise");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        async queryDb({ query, values = [] }) {
          const connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "mohanad",
            password: "mohanad",
            database: "qa_practice_platform",
          });

          const [rows] = await connection.execute(query, values);
          await connection.end();

          return rows;
        },
      });
    },
  },
});
```

Example usage:

```js
cy.task("queryDb", {
  query: "SELECT id FROM users WHERE email = ?",
  values: [fixtureObj.email]
}).then((rows) => {
  expect(rows.length).to.be.greaterThan(0);
});
```

## API Test Example

```js
cy.request({
  method: "POST",
  url: "http://localhost:3000/api/auth/login",
  body: {
    email: fixtureObj.email,
    password: fixtureObj.password
  }
}).then((res) => {
  expect(res.status).to.eq(200);
  expect(res.body.message).to.include("Login successful");
});
```

## Notes

- Cypress fixtures are used for test data.
- Cookies are used to keep the logged-in session.
- API tests are useful for fast regression coverage.
- SQL validation is used to confirm backend/database changes.
- Selectors are based on stable ids, text, and product card relationships where possible.

## Author

Mohanad Mohamed

QA Automation Engineer

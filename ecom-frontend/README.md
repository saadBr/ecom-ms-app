# ECOM Frontend (Angular)

Angular client for the **ECOM Microservices App**.  
It consumes backend APIs via the **Spring Cloud Gateway** and provides pages for Customers, Products, Bills, and Bill Details.

---

## Features

- Customers list
- Products list
- Bills list
- Bill details (aggregated view: customer + product items + total)

---

## Prerequisites

- Node.js (LTS recommended)
- Angular CLI
- Backend services running (Gateway + microservices)

---

## Run the app

From the frontend folder:

```bash
npm install
ng serve
```

App will be available at: `http://localhost:4200`

---

## API access

Recommended during development: **use an Angular proxy** to avoid CORS issues.

Example `proxy.conf.json` (placed next to `angular.json`):

```json
{
  "/gw": {
    "target": "http://localhost:8888",
    "secure": false,
    "changeOrigin": true
  }
}
```

Run:

```bash
ng serve --proxy-config proxy.conf.json
```

Then call services through:
- `/gw/CUSTOMER-SERVICE/...`
- `/gw/INVENTORY-SERVICE/...`
- `/gw/BILLING-SERVICE/...`

---

## Screenshots (evidence)

Customers  
![Customers](../docs/screenshots/customers.png)

Products  
![Products](../docs/screenshots/products.png)

Bills  
![Bills](../docs/screenshots/bills.png)

Bill details  
![Bill Details](../docs/screenshots/bill-details.png)

---

## UI stack

- Angular (standalone components)
- Bootstrap

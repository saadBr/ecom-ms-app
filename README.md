# ECOM Microservices App (Spring Cloud + Angular)

A microservices-based application to manage **customers**, **products (inventory)**, and **bills (invoices)**.  
The backend is built with **Spring Boot / Spring Cloud** (Config Server, Eureka Discovery, Gateway, OpenFeign), and the frontend is an **Angular** client consuming the APIs through the Gateway.

---

## Architecture overview

**Backend (Spring Cloud):**
- **config-service** (Spring Cloud Config Server)  
  Centralized configuration loaded from a Git repository.
- **discovery-service** (Eureka)  
  Service discovery and registration for all microservices.
- **gateway-service** (Spring Cloud Gateway)  
  Single entry point; routes requests to services using discovery-based routing.
- **customer-service**  
  CRUD for customers (H2 database).
- **inventory-service**  
  CRUD for products (H2 database).
- **billing-service**  
  Generates bills and bill details by aggregating data from:
  - customer-service
  - inventory-service  
  Uses **OpenFeign** for inter-service communication.

**Frontend (Angular):**
- **ecom-frontend**  
  UI for Customers / Products / Bills and Bill Details.

---

## Services & default ports (typical setup)

| Service | Role | Port |
|---|---|---|
| discovery-service | Eureka Registry | 8761 |
| config-service | Config Server | 9999 |
| customer-service | Customers API | 8081 |
| inventory-service | Products API | 8082 |
| billing-service | Billing API | 8083 |
| gateway-service | API Gateway | 8888 |
| angular client | Web UI | 4200 |


---

## Run order (important)

Start services in this order for the smoothest startup:

1. **discovery-service** (Eureka)  
2. **config-service** (Config Server)  
3. **customer-service**, **inventory-service**, **billing-service**  
4. **gateway-service**  
5. **Angular frontend**

Quick checks:
- Eureka: `http://localhost:8761`
- Config health: `http://localhost:9999/actuator/health`
- Gateway health: `http://localhost:8888/actuator/health`

---

## Gateway routes (examples)

When discovery-based routing is enabled, services are typically reachable as:

- Customers: `http://localhost:8888/CUSTOMER-SERVICE/customers`
- Products: `http://localhost:8888/INVENTORY-SERVICE/products`
- Billing list: `http://localhost:8888/BILLING-SERVICE/bills`
- Bill details (aggregated): `http://localhost:8888/BILLING-SERVICE/api/bills/{id}`

---

## Frontend (Angular)

The Angular app:
- Lists **Customers**
- Lists **Products**
- Lists **Bills**
- Displays **Bill Details** (customer + items + totals)

See the frontend README: **`ecom-frontend/README.md`**

---

## Screenshots (evidence)

Customers page  
![Customers](docs/screenshots/customers.png)

Products page  
![Products](docs/screenshots/products.png)

Bills list  
![Bills](docs/screenshots/bills.png)

Bill details  
![Bill Details](docs/screenshots/bill-details.png)

---

## Tech stack

- Java 21 + Spring Boot 3.x
- Spring Cloud: Config Server, Eureka, Gateway, OpenFeign
- H2 Database
- Angular (standalone components) + Bootstrap

---

## Author

Saad EL MABROUK

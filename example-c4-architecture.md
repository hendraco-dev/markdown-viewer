# C4 Architecture Diagrams - Example

This document demonstrates C4 model rendering (Context, Container, Component) using Mermaid, with a fictional e-commerce platform as the example system.

## Level 1: System Context

```mermaid
C4Context
    title E-Commerce Platform - System Context

    Person(customer, "Customer", "Shops through web and mobile")
    Person(agent, "Support Agent", "Handles escalated cases")
    Person(admin, "Administrator", "Manages catalog and configuration")

    System(shop, "E-Commerce Platform", "Product catalog, cart, checkout, and order tracking")

    System_Ext(payments, "Payment Gateway", "Card and wallet processing")
    System_Ext(shipping, "Shipping Provider", "Labels and tracking")
    System_Ext(email, "Email Service", "Transactional notifications")

    Rel(customer, shop, "Browses and buys", "HTTPS")
    Rel(agent, shop, "Manages escalations", "HTTPS")
    Rel(admin, shop, "Configures", "HTTPS")

    Rel(shop, payments, "Charges orders", "HTTPS/REST")
    Rel(shop, shipping, "Creates shipments", "HTTPS/REST")
    Rel(shop, email, "Sends notifications", "SMTP/API")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

## Level 2: Containers

```mermaid
C4Container
    title E-Commerce Platform - Containers

    Person(customer, "Customer")

    Container_Boundary(platform, "E-Commerce Platform") {
        Container(web, "Web App", "React", "Storefront single-page application")
        Container(api, "API", "FastAPI", "Business logic and orchestration")
        Container(worker, "Worker", "Celery", "Async jobs: emails, stock sync")
        ContainerDb(db, "Database", "PostgreSQL", "Products, orders, customers")
        ContainerDb(cache, "Cache", "Redis", "Sessions and hot catalog data")
    }

    System_Ext(payments, "Payment Gateway")

    Rel(customer, web, "Uses", "HTTPS")
    Rel(web, api, "Calls", "JSON/HTTPS")
    Rel(api, db, "Reads/writes", "SQL")
    Rel(api, cache, "Reads/writes", "RESP")
    Rel(api, worker, "Enqueues jobs", "AMQP")
    Rel(api, payments, "Charges", "HTTPS/REST")
```

## Level 3: Components (API)

```mermaid
C4Component
    title API - Components

    Container(web, "Web App", "React")

    Container_Boundary(api, "API") {
        Component(catalog, "Catalog Service", "Router + service", "Products, search, availability")
        Component(orders, "Order Service", "Router + service", "Cart, checkout, order lifecycle")
        Component(auth, "Auth", "Middleware", "Sessions and permissions")
        Component(repo, "Repositories", "SQLAlchemy", "Data access layer")
    }

    ContainerDb(db, "Database", "PostgreSQL")

    Rel(web, auth, "Authenticates", "JSON/HTTPS")
    Rel(auth, catalog, "Routes to")
    Rel(auth, orders, "Routes to")
    Rel(catalog, repo, "Uses")
    Rel(orders, repo, "Uses")
    Rel(repo, db, "SQL")
```

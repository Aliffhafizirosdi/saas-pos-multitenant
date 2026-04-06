<div align="center">
  <img src="https://img.icons8.com/nolan/120/small-business.png" alt="Logo"/>
  <h1>SaaS POS Multi-Tenant System</h1>
  <p><i>A commercial-grade Software-as-a-Service (SaaS) Point-of-Sale and Inventory Management platform that allows multiple merchants to operate their own independent stores within a single system.</i></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next" />
    <img src="https://img.shields.io/badge/Prisma_ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
    <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
    <img src="https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=react&logoColor=white" alt="Lucide" />
  </p>
</div>

---

## About The Project

**TenantPOS** is not just a regular POS system for a single shop. It is a **Software-as-a-Service (SaaS)** platform built with a **Multi-Tenant Architecture** where each merchant's data (Merchant A, Merchant B) is completely isolated using Foreign Key Mapping (Tenant ID).

This project demonstrates advanced software engineering concepts including:
- **Multi-tenancy** — Data isolation between merchants
- **Full-stack development** — Frontend + Backend in a single Next.js project
- **ORM-based database management** — Using Prisma with SQLite
- **Role-Based Access Control** — Differentiating Admin vs Merchant permissions

## Features

- **Multi-Tenant Dashboard** — Each merchant gets their own isolated workspace and data.
- **Inventory Management (CRUD)** — Add, edit, delete products with stock tracking.
- **POS Simulator** — Modern cashier interface to simulate real-world transactions.
- **Sales Analytics** — Visual charts showing monthly revenue and top-selling products.
- **Secure Authentication** — Login system that separates store owners from each other.
- **Landing Page** — Professional SaaS marketing page for the platform.

---

## Entity-Relationship Diagram (Database Schema)

```mermaid
erDiagram
    TENANT {
        String id PK
        String storeName
        String ownerName
        String email UK
        String password
        DateTime createdAt
    }
    
    PRODUCT {
        String id PK
        String tenantId FK
        String name
        Float price
        Int stock
        String sku
        DateTime createdAt
    }
    
    SALE {
        String id PK
        String tenantId FK
        Float totalAmount
        DateTime createdAt
    }

    SALE_ITEM {
        String id PK
        String saleId FK
        String productId FK
        Int quantity
        Float priceAtSale
    }

    TENANT ||--o{ PRODUCT : "owns & manages"
    TENANT ||--o{ SALE : "records"
    SALE ||--|{ SALE_ITEM : "contains"
    PRODUCT ||--o{ SALE_ITEM : "referenced in"
```

---

## System Architecture (Block Diagram)

```mermaid
graph TD
    subgraph Browser ["Client Browser"]
        LP[Landing Page]
        Auth[Login / Register]
        MD[Merchant Dashboard]
        POS[POS Interface]
        INV[Inventory Manager]
        RPT[Sales Reports]
    end

    subgraph NextJS ["Next.js 14 Server - App Router"]
        APIRoutes[API Routes]
        Middleware[Auth Middleware]
        ServerActions[Server Components]
    end

    subgraph Database ["Prisma ORM + SQLite"]
        DB[(dev.db)]
        Schema[Multi-Tenant Schema]
        DB <--> Schema
    end

    LP --> Auth
    Auth --> Middleware
    Middleware --> MD
    MD --> POS
    MD --> INV
    MD --> RPT
    POS --> APIRoutes
    INV --> APIRoutes
    RPT --> APIRoutes
    APIRoutes --> DB
```

---

## User Journey (Flowchart)

```mermaid
flowchart TD
    Start([User Visits Landing Page]) --> IsLogin{Already Logged In?}
    
    IsLogin -->|No| Register[Register New Tenant / Store]
    Register --> DB1[(Create Tenant ID in Database)]
    DB1 --> Login[Login Screen]
    
    IsLogin -->|Yes| Dashboard
    Login --> Dashboard[Tenant Dashboard]
    
    Dashboard --> Choice{Choose Action}
    
    Choice -->|Inventory| Inv[Add / Edit / Delete Products]
    Inv --> DB2[(Filter by Tenant ID Only)]
    
    Choice -->|POS System| PosSys[Open Cashier Interface]
    PosSys --> Cart[Add Items to Cart]
    Cart --> Checkout[Process Payment / Deduct Stock]
    Checkout --> DB3[(Record New Sale Transaction)]
    
    Choice -->|Reports| Report[View Total Sales Summary]
    Report --> Chart[Generate Visual Bar Chart]
```

---

## POS Transaction Flow (Flowchart)

```mermaid
flowchart TD
    A([Merchant Opens POS]) --> B[Load Products for This Tenant Only]
    B --> C[Display Product Grid]
    C --> D[Merchant Clicks Product]
    D --> E[Add to Cart / Increment Quantity]
    E --> F{More Items?}
    F -->|Yes| C
    F -->|No| G[Review Cart Total]
    G --> H[Click Checkout]
    H --> I[Create Sale Record in DB]
    I --> J[Create SaleItem Records]
    J --> K[Deduct Stock from Products]
    K --> L[Show Success Receipt]
    L --> M([Return to POS])
```

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 14 (App Router) | Full-stack React framework |
| Styling | Tailwind CSS | Utility-first CSS framework |
| Database | SQLite | Lightweight, zero-config database |
| ORM | Prisma | Type-safe database client |
| Icons | Lucide React | Modern icon library |
| Architecture | Multi-Tenant (Shared DB) | Data isolation via Tenant ID |

---

## Prerequisites

Make sure you have the following installed:

1. **Visual Studio Code** — [code.visualstudio.com](https://code.visualstudio.com/)
2. **Node.js (v18+)** — [nodejs.org](https://nodejs.org/)
3. **Git** — [git-scm.com](https://git-scm.com/)

Verify installation:
```bash
node -v
npm -v
git --version
```

## Getting Started

### Step 1: Clone the Repository
```bash
git clone https://github.com/Aliffhafizirosdi/saas-pos-multitenant.git
cd saas-pos-multitenant
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup Database
Generate the Prisma client and create the SQLite database:
```bash
npx prisma generate
npx prisma db push
```

> **Tip:** To visually explore and edit your database, run `npx prisma studio`. This opens a GUI at `http://localhost:5555`.

### Step 4: Run the Development Server
```bash
npm run dev
```

### Step 5: Open in Browser
Navigate to **[http://localhost:3000](http://localhost:3000)** and you're good to go!

---

## Project Structure
```
saas-pos-multitenant/
├── app/                       # Next.js App Router
│   ├── globals.css            # Global styles + Tailwind
│   ├── layout.jsx             # Root layout with Inter font
│   └── page.jsx               # Landing page
│
├── prisma/
│   └── schema.prisma          # Database schema (Multi-tenant)
│
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
├── next.config.js             # Next.js configuration
├── package.json
└── README.md
```

---

## Multi-Tenant Architecture Explained

In a multi-tenant system, all merchants share the **same database** but their data is **completely isolated** through a `tenantId` foreign key on every table:

```
Merchant A (tenantId: "abc-123")
├── Products: Nasi Lemak, Teh Tarik
├── Sales: RM 450.00 today
└── Inventory: 50 items

Merchant B (tenantId: "xyz-789")  ← CANNOT see Merchant A's data
├── Products: iPhone Case, USB Cable
├── Sales: RM 1,200.00 today
└── Inventory: 120 items
```

Every database query automatically filters by `tenantId`, ensuring complete data privacy between merchants.

---

## License
This project is open source and available under the [MIT License](LICENSE).

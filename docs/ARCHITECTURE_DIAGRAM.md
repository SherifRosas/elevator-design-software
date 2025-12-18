# Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      User Browser                            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              React Frontend (Port 5173)               │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ Planning │  │ Products │  │Compliance│           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │  3D View │  │  Reports │  │  Designs │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP/REST API
                            │
┌───────────────────────────▼─────────────────────────────────┐
│              Express Backend (Port 3001)                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    API Routes                         │  │
│  │  /api/traffic  /api/products  /api/compliance        │  │
│  │  /api/reports  /api/bim      /api/designs           │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  Services Layer                       │  │
│  │  TrafficAnalysis  ProductSelection  Compliance       │  │
│  │  ReportGenerator  BIMExport      DrawingGenerator    │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  Middleware                           │  │
│  │  ErrorHandler  RequestLogger  RateLimiter  Cache     │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────┬───────────────────────────┬───────────────────┘
            │                           │
    ┌───────▼────────┐         ┌───────▼────────┐
    │  PostgreSQL     │         │     Redis      │
    │   Database      │         │   (Optional)    │
    │                 │         │    Cache      │
    │  - Designs      │         │                │
    │  - Analysis     │         │                │
    │  - Products     │         │                │
    └─────────────────┘         └────────────────┘
```

## Component Architecture

### Frontend Structure

```
Frontend/
├── src/
│   ├── components/          # React Components
│   │   ├── Planning/        # Traffic analysis UI
│   │   ├── Products/         # Product selection UI
│   │   ├── Compliance/       # Compliance checking UI
│   │   ├── Aesthetics/       # 3D visualization
│   │   └── Layout/           # Layout components
│   ├── pages/                # Page components
│   │   ├── Home.tsx
│   │   ├── Planning.tsx
│   │   ├── Products.tsx
│   │   └── DesignWorkflow.tsx
│   ├── hooks/                # Custom React hooks
│   │   ├── useTrafficAnalysis.ts
│   │   └── useProducts.ts
│   ├── services/             # API client
│   │   └── api.ts
│   └── utils/                # Utilities
│       ├── calculations.ts
│       └── formatters.ts
```

### Backend Structure

```
Backend/
├── src/
│   ├── routes/               # API Routes
│   │   ├── traffic.ts
│   │   ├── products.ts
│   │   ├── compliance.ts
│   │   └── designs.ts
│   ├── services/             # Business Logic
│   │   ├── trafficAnalysisService.ts
│   │   ├── productSelectionService.ts
│   │   └── complianceService.ts
│   ├── database/             # Database
│   │   ├── connection.ts
│   │   ├── schema.sql
│   │   └── migrate.ts
│   ├── middleware/           # Express Middleware
│   │   ├── errorHandler.ts
│   │   └── rateLimiter.ts
│   └── utils/                # Utilities
│       ├── validators.ts
│       └── helpers.ts
```

## Data Flow

### Traffic Analysis Flow

```
User Input
    │
    ▼
Building Parameters + Elevator Parameters
    │
    ▼
TrafficAnalysisService
    │
    ├──► RTT Calculation
    ├──► Handling Capacity
    ├──► Interval Calculation
    └──► Quality Assessment
    │
    ▼
Results Display
```

### Product Selection Flow

```
User Criteria
    │
    ▼
ProductSelectionService
    │
    ├──► Search Database
    ├──► Match Requirements
    └──► Rank Results
    │
    ▼
Product List
    │
    ▼
Comparison (Optional)
    │
    ▼
Selected Product
```

### Compliance Check Flow

```
Design Parameters
    │
    ▼
ComplianceService
    │
    ├──► ADA Check
    │   ├──► Dimension Validation
    │   ├──► Door Requirements
    │   └──► Control Requirements
    │
    └──► ASME A17.1 Check
        ├──► Safety Features
        ├──► Hoistway Dimensions
        └──► Equipment Requirements
    │
    ▼
Compliance Report
    │
    ├──► Violations
    └──► Recommendations
```

## Technology Stack

### Frontend Stack
```
React 18
  ├── TypeScript
  ├── Material-UI (Components)
  ├── Three.js (3D Visualization)
  ├── Recharts (Charts)
  └── React Router (Navigation)
```

### Backend Stack
```
Node.js
  ├── Express (Web Framework)
  ├── TypeScript
  ├── PostgreSQL (Database)
  ├── Redis (Caching - Optional)
  ├── pdf-lib (PDF Generation)
  └── IFC.js (BIM Export)
```

## Deployment Architecture

### Development
```
┌─────────────┐
│   Developer │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  Local Machine  │
│  ┌───────────┐ │
│  │  Frontend  │ │ Port 5173
│  └─────┬─────┘ │
│        │       │
│  ┌─────▼─────┐ │
│  │  Backend  │ │ Port 3001
│  └─────┬─────┘ │
│        │       │
│  ┌─────▼─────┐ │
│  │ PostgreSQL│ │ Port 5432
│  └───────────┘ │
└─────────────────┘
```

### Production (Docker)
```
┌─────────────────────────────────────┐
│         Docker Compose              │
│  ┌──────────┐  ┌──────────┐       │
│  │ Frontend │  │  Backend │       │
│  │ Container│  │ Container│       │
│  └────┬─────┘  └────┬─────┘       │
│       │             │              │
│  ┌────▼─────────────▼─────┐       │
│  │   PostgreSQL Container │       │
│  └─────────────────────────┘       │
│                                     │
│  ┌─────────────────────────┐       │
│  │    Nginx (Reverse Proxy)│       │
│  └─────────────────────────┘       │
└─────────────────────────────────────┘
```

## API Architecture

### RESTful API Design

```
/api
├── /traffic
│   ├── POST /analyze
│   └── POST /optimize
├── /products
│   ├── GET /
│   ├── POST /search
│   └── POST /compare
├── /compliance
│   └── POST /check
├── /reports
│   └── POST /generate
├── /bim
│   └── POST /export
└── /designs
    ├── GET /
    ├── POST /
    ├── GET /:id
    ├── PUT /:id
    └── DELETE /:id
```

## Security Architecture

```
┌─────────────────┐
│   User Request  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Rate Limiting   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Input Validation│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Authentication  │ (Future)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Authorization  │ (Future)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Business Logic │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Error Handling │
└─────────────────┘
```

## Database Schema

```
┌─────────────────┐
│    designs      │
├─────────────────┤
│ id (PK)         │
│ name            │
│ building_params │
│ elevator_params │
│ created_at      │
│ updated_at      │
└─────────────────┘
         │
         ▼
┌─────────────────┐
│ traffic_analysis│
├─────────────────┤
│ id (PK)         │
│ design_id (FK)  │
│ round_trip_time │
│ handling_capacity│
│ interval        │
└─────────────────┘
```

## Caching Strategy

```
Request
  │
  ▼
Check Cache (Redis)
  │
  ├──► Hit: Return Cached
  │
  └──► Miss: 
        │
        ▼
      Process Request
        │
        ▼
      Store in Cache
        │
        ▼
      Return Result
```

## Error Handling Flow

```
Error Occurs
  │
  ▼
Error Handler Middleware
  │
  ├──► Log Error
  ├──► Format Error
  └──► Return Response
        │
        ├──► Development: Detailed Error
        └──► Production: Generic Error
```

---

For more details, see [ARCHITECTURE.md](ARCHITECTURE.md)


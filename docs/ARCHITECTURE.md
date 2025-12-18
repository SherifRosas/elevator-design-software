# Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────┐
│   React Frontend │
│   (Port 5173)    │
└────────┬─────────┘
         │ HTTP/REST
         │
┌────────▼─────────┐
│  Express Backend │
│   (Port 3001)    │
└────────┬─────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│PostgreSQL│ │ Redis │
│Database │ │ Cache │
└────────┘ └───────┘
```

## Frontend Architecture

### Component Structure
```
frontend/src/
├── components/        # Reusable UI components
│   ├── Planning/     # Traffic analysis components
│   ├── Products/     # Product selection components
│   ├── Compliance/   # Compliance checking components
│   └── Aesthetics/   # 3D visualization
├── pages/            # Page-level components
├── hooks/            # Custom React hooks
├── services/        # API service layer
├── utils/           # Utility functions
└── contexts/        # React contexts
```

### State Management
- React Context API for global design state
- Local state for component-specific data
- Custom hooks for data fetching

### Routing
- React Router for navigation
- Protected routes (future)
- Route-based code splitting (future)

## Backend Architecture

### Service Layer Pattern
```
routes/          # HTTP endpoints
  └──> services/  # Business logic
       └──> utils/ # Helper functions
```

### Key Services
1. **Traffic Analysis Service**: RTT calculations, optimization
2. **Product Selection Service**: Product matching, comparison
3. **Compliance Service**: ADA and safety validation
4. **Report Generator Service**: PDF generation
5. **Drawing Generator Service**: Technical drawings
6. **BIM Export Service**: IFC file generation
7. **Validation Service**: Design validation
8. **Cache Service**: Caching layer

### Database Layer
- PostgreSQL for persistent storage
- Connection pooling
- Migration system
- Seed scripts

### Middleware Stack
1. CORS
2. Body parsing
3. Request logging
4. Rate limiting
5. Caching (optional)
6. Error handling

## Data Flow

### Traffic Analysis Flow
```
User Input → Building Parameters
    ↓
Traffic Analysis Service
    ↓
RTT Calculation Engine
    ↓
Results → UI Display
```

### Product Selection Flow
```
User Criteria → Product Selector
    ↓
Product Matching Algorithm
    ↓
Database Query
    ↓
Results → Comparison UI
```

### Compliance Check Flow
```
Design → Compliance Service
    ↓
ADA Checker + Safety Checker
    ↓
Violations + Recommendations
    ↓
UI Display
```

## Security Architecture

### Current Implementation
- Input validation
- SQL injection prevention (parameterized queries)
- CORS configuration
- Rate limiting
- Error handling without exposing internals

### Future Enhancements
- JWT authentication
- Role-based access control
- API key management
- Request signing
- Audit logging

## Performance Considerations

### Caching Strategy
- Redis for API response caching
- In-memory fallback if Redis unavailable
- Cache invalidation on updates

### Database Optimization
- Connection pooling
- Indexed queries
- Efficient joins
- Query optimization

### Frontend Optimization
- Code splitting (future)
- Lazy loading
- Memoization
- Virtual scrolling (for large lists)

## Scalability

### Horizontal Scaling
- Stateless API design
- Shared database
- Shared cache (Redis)
- Load balancer ready

### Vertical Scaling
- Connection pooling
- Efficient algorithms
- Resource optimization

## Deployment Architecture

### Development
- Local PostgreSQL
- Local Redis (optional)
- Hot reload for both frontend and backend

### Production
- Docker containers
- Nginx reverse proxy
- Managed database
- CDN for static assets (future)

## Technology Choices

### Frontend
- **React 18**: Modern UI framework
- **TypeScript**: Type safety
- **Material-UI**: Component library
- **Three.js**: 3D visualization
- **React Router**: Navigation

### Backend
- **Node.js**: Runtime
- **Express**: Web framework
- **TypeScript**: Type safety
- **PostgreSQL**: Database
- **Redis**: Caching (optional)

### Tools
- **Vite**: Frontend build tool
- **tsx**: TypeScript execution
- **Docker**: Containerization

## Future Architecture Considerations

1. **Microservices**: Split into separate services if needed
2. **Message Queue**: For async processing
3. **API Gateway**: For multiple services
4. **CDN**: For static assets
5. **Monitoring**: APM and logging
6. **CI/CD**: Automated deployment


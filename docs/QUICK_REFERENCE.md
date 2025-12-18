# Quick Reference Card

## Common Commands

### Setup
```bash
npm run install:all          # Install all dependencies
npm run build:shared        # Build shared package
npm run db:migrate          # Run database migrations
npm run db:seed             # Seed database (optional)
```

### Development
```bash
npm run dev                 # Start both frontend & backend
npm run dev:frontend        # Start frontend only
npm run dev:backend         # Start backend only
```

### Production
```bash
npm run build               # Build all packages
npm start                   # Start production server
```

## API Endpoints

### Traffic Analysis
- `POST /api/traffic/analyze` - Analyze traffic
- `POST /api/traffic/optimize` - Optimize configuration

### Products
- `GET /api/products` - List all products
- `POST /api/products/search` - Search products
- `POST /api/products/compare` - Compare products

### Compliance
- `POST /api/compliance/check` - Check compliance

### Reports
- `POST /api/reports/generate` - Generate PDF report

### Designs
- `GET /api/designs` - List designs
- `POST /api/designs` - Create design
- `GET /api/designs/:id` - Get design
- `PUT /api/designs/:id` - Update design
- `DELETE /api/designs/:id` - Delete design

## Environment Variables

### Backend (.env)
```env
PORT=3001
DB_HOST=localhost
DB_NAME=elevator_design
DB_USER=postgres
DB_PASSWORD=postgres
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
```

## File Locations

### Key Files
- `backend/src/index.ts` - Backend entry point
- `frontend/src/main.tsx` - Frontend entry point
- `shared/src/types/elevator.ts` - Type definitions

### Configuration
- `backend/.env` - Backend environment
- `frontend/.env` - Frontend environment
- `docker-compose.yml` - Docker configuration

### Documentation
- `docs/QUICK_START.md` - Quick setup
- `docs/API_REFERENCE.md` - API docs
- `docs/USER_GUIDE.md` - User manual

## Common Workflows

### Create New Design
1. Navigate to Planning page
2. Enter building parameters
3. Run traffic analysis
4. Select product
5. Check compliance
6. Save design

### Generate Report
1. Open saved design
2. Click "Export"
3. Select "PDF Report"
4. Download file

### Add New Product
1. Create JSON in `backend/src/data/manufacturers/products/`
2. Add to manufacturer list
3. Restart backend

## Troubleshooting Quick Fixes

### Port Already in Use
```bash
# Find process
lsof -i :3001  # Mac/Linux
netstat -ano | findstr :3001  # Windows

# Kill process
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows
```

### Database Connection Error
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure database exists

### Build Errors
```bash
npm run clean              # Clean all
npm run install:all        # Reinstall
npm run build:shared       # Rebuild shared
```

## Access Points

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001
- **Health Check**: http://localhost:3001/health
- **API Docs**: http://localhost:3001/api (future)

## Useful Links

- [Quick Start](QUICK_START.md)
- [API Reference](API_REFERENCE.md)
- [User Guide](USER_GUIDE.md)
- [Troubleshooting](TROUBLESHOOTING.md)


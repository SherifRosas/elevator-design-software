# Getting Started Checklist

Use this checklist to ensure you have everything set up correctly.

## Prerequisites

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] PostgreSQL 14+ installed and running
- [ ] Git installed (for version control)
- [ ] Code editor (VS Code recommended)

## Initial Setup

### Step 1: Clone/Download Project
- [ ] Project files downloaded/extracted
- [ ] Navigate to project directory

### Step 2: Install Dependencies
- [ ] Run `npm run install:all`
- [ ] Verify no installation errors
- [ ] Check `node_modules` folders exist

### Step 3: Environment Configuration
- [ ] Copy `backend/.env.example` to `backend/.env`
- [ ] Copy `frontend/.env.example` to `frontend/.env`
- [ ] Update database credentials in `backend/.env`
- [ ] Verify `VITE_API_URL` in `frontend/.env`

### Step 4: Database Setup
- [ ] PostgreSQL is running
- [ ] Database `elevator_design` exists (or create it)
- [ ] Run `npm run db:migrate`
- [ ] Verify migrations completed successfully
- [ ] (Optional) Run `npm run db:seed` for sample data

### Step 5: Build Shared Package
- [ ] Run `npm run build:shared`
- [ ] Verify `shared/dist` folder exists
- [ ] Check for build errors

## First Run

### Step 6: Start Development Servers
- [ ] Run `npm run dev`
- [ ] Verify backend starts on port 3001
- [ ] Verify frontend starts on port 5173
- [ ] Check for console errors

### Step 7: Verify Installation
- [ ] Open http://localhost:5173 in browser
- [ ] Check backend health: http://localhost:3001/health
- [ ] Verify frontend loads without errors
- [ ] Check browser console for errors

## Testing Functionality

### Step 8: Test Core Features
- [ ] Navigate to Planning page
- [ ] Enter building parameters
- [ ] Run traffic analysis
- [ ] Verify results display
- [ ] Navigate to Products page
- [ ] Search for products
- [ ] Compare products
- [ ] Check compliance
- [ ] Generate a report

### Step 9: Verify Database
- [ ] Create a design
- [ ] Save design
- [ ] Load saved design
- [ ] Verify data persists

## Troubleshooting

### Common Issues Checklist
- [ ] Port 3001 not in use (backend)
- [ ] Port 5173 not in use (frontend)
- [ ] Database connection working
- [ ] Environment variables set correctly
- [ ] All dependencies installed
- [ ] Shared package built
- [ ] No TypeScript errors
- [ ] No linter errors

## Next Steps

### After Setup
- [ ] Read [User Guide](docs/USER_GUIDE.md)
- [ ] Review [API Reference](docs/API_REFERENCE.md)
- [ ] Check [Examples](docs/EXAMPLES.md)
- [ ] Explore [Features](docs/FEATURES.md)

### For Development
- [ ] Read [Architecture](docs/ARCHITECTURE.md)
- [ ] Review [Contributing Guide](docs/CONTRIBUTING_GUIDE.md)
- [ ] Check [Testing Guide](docs/TESTING.md)
- [ ] Set up code editor extensions

### For Production
- [ ] Review [Deployment Guide](docs/DEPLOYMENT.md)
- [ ] Set up production environment
- [ ] Configure production database
- [ ] Set up monitoring
- [ ] Configure backups

## Verification Commands

Run these to verify setup:

```bash
# Check Node.js version
node --version  # Should be 18+

# Check npm version
npm --version

# Check PostgreSQL
psql --version

# Verify dependencies
cd frontend && npm list --depth=0
cd ../backend && npm list --depth=0

# Check TypeScript compilation
cd ../shared && npm run build

# Test database connection
cd ../backend && npm run db:migrate
```

## Success Criteria

✅ **Setup is complete when:**
- All checkboxes above are checked
- Application runs without errors
- All core features work
- Database operations succeed
- API endpoints respond correctly

## Getting Help

If you encounter issues:
1. Check [Troubleshooting Guide](docs/TROUBLESHOOTING.md)
2. Review [FAQ](docs/FAQ.md)
3. Check error messages carefully
4. Verify all prerequisites
5. Review environment configuration

## Quick Reference

**Start Development:**
```bash
npm run dev
```

**Access Points:**
- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- Health: http://localhost:3001/health

**Useful Commands:**
```bash
npm run install:all      # Install all dependencies
npm run build:shared     # Build shared package
npm run db:migrate      # Run database migrations
npm run db:seed         # Seed database (optional)
npm run dev             # Start development
npm run build           # Build for production
```

---

**Congratulations!** If all checkboxes are checked, you're ready to use the Elevator Design Software! 🎉


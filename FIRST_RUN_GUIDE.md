# First Run Guide

This guide will help you run the Elevator Design Software for the first time.

## 🎯 Goal

Get the application running and complete your first elevator design!

## Step-by-Step Instructions

### Step 1: Verify Prerequisites

Check that you have everything installed:

```bash
# Check Node.js (should be 18+)
node --version

# Check npm
npm --version

# Check PostgreSQL (should be 14+)
psql --version
```

**If anything is missing:**
- Install Node.js from https://nodejs.org/
- Install PostgreSQL from https://www.postgresql.org/download/

### Step 2: Run Automated Setup (Recommended)

**Windows (PowerShell):**
```powershell
.\scripts\setup.ps1
```

**Linux/Mac:**
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

This will:
- ✅ Check Node.js version
- ✅ Install all dependencies
- ✅ Build shared package
- ✅ Create .env files from examples

### Step 3: Configure Environment

Edit the environment files with your settings:

**Backend (`backend/.env`):**
```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=elevator_design
DB_USER=postgres
DB_PASSWORD=your_password_here
```

**Frontend (`frontend/.env` or `frontend/.env.local`):**
```env
VITE_API_URL=http://localhost:3001/api
```

### Step 4: Set Up Database

**Create the database:**
```bash
# Using psql
psql -U postgres
CREATE DATABASE elevator_design;
\q

# Or using createdb command
createdb -U postgres elevator_design
```

**Run migrations:**
```bash
cd backend
npm run build
npm run db:migrate
```

**Optional: Seed sample data:**
```bash
npm run db:seed
```

### Step 5: Start the Application

**Option A: Start Both Together (Recommended)**
```bash
# From project root
npm run dev
```

This starts both frontend and backend in one command.

**Option B: Start Separately**
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

### Step 6: Verify It's Running

**Check Backend:**
- Open http://localhost:3001/health
- Should see: `{"status":"ok","timestamp":"..."}`

**Check Frontend:**
- Open http://localhost:5173
- Should see the application homepage

**Check Console:**
- No errors in terminal
- No errors in browser console (F12)

### Step 7: Complete Your First Design

1. **Navigate to Planning**
   - Click "Start Design Workflow" or go to Planning page

2. **Enter Building Parameters**
   - Building Type: Office
   - Number of Floors: 5
   - Interfloor Distance: 12 feet
   - Building Population: 200
   - Traffic Pattern: Up-Peak

3. **Enter Elevator Parameters**
   - Rated Speed: 200 fpm
   - Car Capacity: 13 passengers
   - Door Type: Center-opening
   - Door Width: 42 inches
   - Number of Elevators: 2

4. **Run Traffic Analysis**
   - Click "Analyze" button
   - Review results:
     - Round Trip Time (RTT)
     - Handling Capacity
     - Interval
     - Waiting Time
     - Quality of Service

5. **Select a Product**
   - Go to Products page
   - Search for products matching your requirements
   - Compare options
   - Select a product

6. **Check Compliance**
   - Run compliance check
   - Review any violations
   - Fix if needed

7. **Generate Report**
   - Click "Export"
   - Select "PDF Report"
   - Download your design report

### Step 8: Verify Everything Works

**Test Checklist:**
- [ ] Frontend loads without errors
- [ ] Backend API responds
- [ ] Traffic analysis works
- [ ] Product search works
- [ ] Compliance check works
- [ ] Report generation works
- [ ] Can save a design
- [ ] Can load a saved design

## Troubleshooting

### Port Already in Use

**Backend (3001):**
```bash
# Find process
# Windows:
netstat -ano | findstr :3001

# Mac/Linux:
lsof -i :3001

# Kill process (replace PID with actual process ID)
# Windows:
taskkill /PID <PID> /F

# Mac/Linux:
kill -9 <PID>
```

**Frontend (5173):**
Same process, but use port 5173.

### Database Connection Error

1. Verify PostgreSQL is running:
   ```bash
   # Windows: Check Services
   # Mac/Linux:
   sudo service postgresql status
   ```

2. Check credentials in `backend/.env`

3. Verify database exists:
   ```bash
   psql -U postgres -l | grep elevator_design
   ```

### Build Errors

```bash
# Clean and rebuild
npm run clean
npm run install:all
npm run build:shared
```

### Module Not Found Errors

```bash
# Reinstall dependencies
cd frontend && npm install
cd ../backend && npm install
cd ../shared && npm install
```

## Success Indicators

✅ **You're successful when:**
- Application loads in browser
- No console errors
- Can run traffic analysis
- Can search products
- Can generate reports
- Can save/load designs

## Next Steps

After your first successful run:

1. **Explore Features**
   - Try different building types
   - Test various traffic patterns
   - Compare multiple products
   - Experiment with 3D visualization

2. **Read Documentation**
   - [User Guide](docs/USER_GUIDE.md) - Learn all features
   - [Examples](docs/EXAMPLES.md) - See more examples
   - [FAQ](docs/FAQ.md) - Common questions

3. **Practice**
   - Design elevators for different building types
   - Optimize configurations
   - Generate professional reports

## Quick Reference

**Start Application:**
```bash
npm run dev
```

**Access Points:**
- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- Health: http://localhost:3001/health

**Useful Commands:**
```bash
npm run dev              # Start both
npm run dev:backend      # Backend only
npm run dev:frontend     # Frontend only
npm run build            # Build for production
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
```

## Need Help?

- [Troubleshooting Guide](docs/TROUBLESHOOTING.md) - Common issues
- [FAQ](docs/FAQ.md) - Frequently asked questions
- [Quick Reference](docs/QUICK_REFERENCE.md) - Commands

---

**Congratulations!** You've successfully run the Elevator Design Software! 🎉

Now you can start designing elevators professionally!


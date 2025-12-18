# Setup script for Elevator Design Software (PowerShell)

Write-Host "🚀 Setting up Elevator Design Software..." -ForegroundColor Cyan

# Check Node.js version
Write-Host "📦 Checking Node.js version..." -ForegroundColor Yellow
$nodeVersion = (node -v).Substring(1).Split('.')[0]
if ([int]$nodeVersion -lt 18) {
    Write-Host "❌ Node.js 18+ required. Current version: $(node -v)" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js version: $(node -v)" -ForegroundColor Green

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm run install:all

# Build shared package
Write-Host "🔨 Building shared package..." -ForegroundColor Yellow
Set-Location shared
npm run build
Set-Location ..

# Check for .env files
Write-Host "⚙️  Checking environment configuration..." -ForegroundColor Yellow
if (-not (Test-Path "backend\.env")) {
    Write-Host "⚠️  backend\.env not found. Creating from example..." -ForegroundColor Yellow
    if (Test-Path "backend\.env.example") {
        Copy-Item "backend\.env.example" "backend\.env"
        Write-Host "✅ Created backend\.env. Please update with your configuration." -ForegroundColor Green
    } else {
        Write-Host "⚠️  backend\.env.example not found. Please create backend\.env manually." -ForegroundColor Yellow
    }
}

if (-not (Test-Path "frontend\.env.local")) {
    Write-Host "⚠️  frontend\.env.local not found. Creating from example..." -ForegroundColor Yellow
    if (Test-Path "frontend\.env.example") {
        Copy-Item "frontend\.env.example" "frontend\.env.local"
        Write-Host "✅ Created frontend\.env.local. Please update with your configuration." -ForegroundColor Green
    } else {
        Write-Host "⚠️  frontend\.env.example not found. Please create frontend\.env.local manually." -ForegroundColor Yellow
    }
}

# Database setup reminder
Write-Host ""
Write-Host "📊 Database Setup:" -ForegroundColor Cyan
Write-Host "   1. Ensure PostgreSQL is running"
Write-Host "   2. Create database: CREATE DATABASE elevator_design;"
Write-Host "   3. Run migrations: cd backend; npm run db:migrate"
Write-Host "   4. (Optional) Seed data: cd backend; npm run db:seed"

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start development:" -ForegroundColor Cyan
Write-Host "   npm run dev"
Write-Host ""
Write-Host "Or start separately:" -ForegroundColor Cyan
Write-Host "   npm run dev:backend  (Terminal 1)"
Write-Host "   npm run dev:frontend (Terminal 2)"


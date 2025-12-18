#!/bin/bash

# Setup script for Elevator Design Software

echo "🚀 Setting up Elevator Design Software..."

# Check Node.js version
echo "📦 Checking Node.js version..."
node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$node_version" -lt 18 ]; then
    echo "❌ Node.js 18+ required. Current version: $(node -v)"
    exit 1
fi
echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm run install:all

# Build shared package
echo "🔨 Building shared package..."
cd shared && npm run build && cd ..

# Check for .env files
echo "⚙️  Checking environment configuration..."
if [ ! -f "backend/.env" ]; then
    echo "⚠️  backend/.env not found. Creating from example..."
    if [ -f "backend/.env.example" ]; then
        cp backend/.env.example backend/.env
        echo "✅ Created backend/.env. Please update with your configuration."
    else
        echo "⚠️  backend/.env.example not found. Please create backend/.env manually."
    fi
fi

if [ ! -f "frontend/.env.local" ]; then
    echo "⚠️  frontend/.env.local not found. Creating from example..."
    if [ -f "frontend/.env.example" ]; then
        cp frontend/.env.example frontend/.env.local
        echo "✅ Created frontend/.env.local. Please update with your configuration."
    else
        echo "⚠️  frontend/.env.example not found. Please create frontend/.env.local manually."
    fi
fi

# Database setup reminder
echo ""
echo "📊 Database Setup:"
echo "   1. Ensure PostgreSQL is running"
echo "   2. Create database: CREATE DATABASE elevator_design;"
echo "   3. Run migrations: cd backend && npm run db:migrate"
echo "   4. (Optional) Seed data: cd backend && npm run db:seed"

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start development:"
echo "   npm run dev"
echo ""
echo "Or start separately:"
echo "   npm run dev:backend  (Terminal 1)"
echo "   npm run dev:frontend (Terminal 2)"


#!/bin/bash

# StreamForge - Getting Started Setup Script
# This script helps you set up your StreamForge app for the first time

echo "🚀 StreamForge - Setup Script"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js is installed ($(node -v))"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✅ npm is installed ($(npm -v))"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local template..."
    cat > .env.local << EOF
# Supabase Configuration
# Get these from your Supabase project settings
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url_here
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
EOF
    echo "✅ Created .env.local"
    echo "⚠️  Please fill in your Supabase credentials in .env.local"
    echo ""
else
    echo "✅ .env.local already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed"
    echo ""
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Check if Supabase is configured
if grep -q "your_supabase" .env.local; then
    echo "⚠️  Supabase credentials are not configured"
    echo ""
    echo "📋 Next steps:"
    echo "1. Go to https://supabase.com and create a new project"
    echo "2. Get your Project URL and Anon Key from project settings"
    echo "3. Add them to .env.local"
    echo "4. Follow the database setup in SETUP.md"
    echo ""
else
    echo "✅ Supabase credentials found"
fi

echo "🎉 Setup complete!"
echo ""
echo "📖 Documentation:"
echo "  - SETUP.md: Complete setup guide with Supabase SQL"
echo "  - QUICKSTART.md: Quick start instructions"
echo "  - ARCHITECTURE.md: Project architecture overview"
echo ""
echo "🚀 To start the app, run:"
echo "  npm start          (Expo dev server)"
echo "  npm run android    (Direct Android build)"
echo ""
echo "Happy coding! 💻"

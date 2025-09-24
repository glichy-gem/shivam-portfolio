#!/bin/bash

# Portfolio Deployment Script
# This script builds and prepares the portfolio for deployment

echo "🚀 Starting Portfolio Deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Build the project
echo "🏗️ Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Project built successfully"

# Check if build directory exists
if [ ! -d "build" ]; then
    echo "❌ Build directory not found"
    exit 1
fi

echo "📁 Build directory created"

# Display build information
echo ""
echo "🎉 Deployment preparation complete!"
echo ""
echo "📊 Build Information:"
echo "   - Build directory: ./build"
echo "   - Ready for deployment to:"
echo "     • Netlify (drag & drop build folder)"
echo "     • Vercel (vercel --prod)"
echo "     • GitHub Pages (gh-pages -d build)"
echo "     • Any static hosting service"
echo ""
echo "🌐 To deploy to Netlify:"
echo "   1. Go to https://netlify.com"
echo "   2. Drag and drop the 'build' folder"
echo "   3. Your site will be live in minutes!"
echo ""
echo "🔗 To deploy to Vercel:"
echo "   1. Install Vercel CLI: npm i -g vercel"
echo "   2. Run: vercel --prod"
echo "   3. Follow the prompts"
echo ""
echo "✨ Your portfolio is ready to go live!"

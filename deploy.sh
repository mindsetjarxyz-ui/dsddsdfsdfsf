#!/bin/bash

# 🚀 Cutverse AI Deployment Script
# Builds and prepares for deployment

echo "🚀 Cutverse AI Deploy Script"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo "✅ npm found: $(npm --version)"
echo ""

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Build
echo "🔨 Building React project..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build successful!"
    echo ""
    echo "📁 Output location: ./dist"
    echo ""
    echo "🚀 Next steps:"
    echo "   1. Option A: Push to GitHub for auto-deploy"
    echo "      git push origin main"
    echo ""
    echo "   2. Option B: Upload dist/ via FTP to InfinityFree"
    echo "      - Open FileZilla"
    echo "      - Connect using FTP credentials"
    echo "      - Upload dist contents to public_html"
    echo ""
    echo "📚 Need help?"
    echo "   - Read: GITHUB_SETUP.md (auto-deploy)"
    echo "   - Read: INFINITYFREE_DEPLOY.md (manual upload)"
else
    echo ""
    echo "❌ Build failed!"
    echo "Check errors above and fix them."
    exit 1
fi

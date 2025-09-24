# GitHub Setup Script for Shivam's Portfolio
# Run this script in PowerShell to set up GitHub repository

Write-Host "🚀 Setting up GitHub repository for Shivam's Portfolio..." -ForegroundColor Green

# Check if git is installed
try {
    git --version | Out-Null
    Write-Host "✅ Git is installed" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed. Please install Git first." -ForegroundColor Red
    exit 1
}

# Initialize git repository
Write-Host "📁 Initializing git repository..." -ForegroundColor Yellow
git init

# Add all files
Write-Host "📝 Adding files to git..." -ForegroundColor Yellow
git add .

# Make initial commit
Write-Host "💾 Making initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Professional portfolio with AI chatbot for Shivam Yadav"

# Get GitHub username
$username = Read-Host "Enter your GitHub username"
if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "❌ GitHub username is required!" -ForegroundColor Red
    exit 1
}

# Add remote origin
Write-Host "🔗 Adding remote origin..." -ForegroundColor Yellow
git remote add origin "https://github.com/$username/shivam-portfolio.git"

# Set main branch
Write-Host "🌿 Setting main branch..." -ForegroundColor Yellow
git branch -M main

# Push to GitHub
Write-Host "📤 Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "⚠️  You may need to authenticate with your GitHub credentials." -ForegroundColor Yellow

try {
    git push -u origin main
    Write-Host "🎉 Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "🌐 Your portfolio will be available at: https://$username.github.io/shivam-portfolio" -ForegroundColor Cyan
    Write-Host "📋 Don't forget to enable GitHub Pages in your repository settings!" -ForegroundColor Yellow
} catch {
    Write-Host "❌ Failed to push to GitHub. Please check your credentials and try again." -ForegroundColor Red
    Write-Host "💡 You may need to create the repository on GitHub first:" -ForegroundColor Yellow
    Write-Host "   1. Go to https://github.com/new" -ForegroundColor White
    Write-Host "   2. Repository name: shivam-portfolio" -ForegroundColor White
    Write-Host "   3. Make it Public" -ForegroundColor White
    Write-Host "   4. Don't initialize with README, .gitignore, or license" -ForegroundColor White
}

Write-Host "✨ Setup complete! Your portfolio is ready for GitHub." -ForegroundColor Green

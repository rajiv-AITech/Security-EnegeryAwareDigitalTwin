# Sentinel - Autonomous IoT & Security Platform

## Quick Start
```bash
npm install
cp .env.example .env   # add VITE_ANTHROPIC_API_KEY
npm run dev             # http://localhost:3000
```

## Deploy to GitHub Pages
```bash
git init && git add .
git commit -m "feat: sentinel platform"
git remote add origin https://github.com/YOUR_USERNAME/sentinel.git
git push -u origin main
```
Then: GitHub repo Settings > Pages > Source: GitHub Actions

## Deploy to Vercel
```bash
npm i -g vercel && vercel
# Set VITE_ANTHROPIC_API_KEY in Vercel dashboard
```

## Environment Variables
| Variable | Required | Description |
|---|---|---|
| VITE_ANTHROPIC_API_KEY | Yes | Your Anthropic API key |
| VITE_CLAUDE_MODEL | No | Defaults to claude-sonnet-4-20250514 |

## Tech Stack
React 18 + TypeScript + Three.js r128 + Zustand + Vite 5 + Claude API

## License
MIT
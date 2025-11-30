# Setup Guide

Panduan lengkap untuk setup dan menjalankan GameHub - Game Catalogue Website.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Application](#running-the-application)
5. [Building for Production](#building-for-production)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)
8. [FAQ](#faq)

---

## Prerequisites

Sebelum memulai, pastikan Anda sudah menginstall:

### Required
- **Node.js** 18.17 atau lebih baru
  - Download: https://nodejs.org/
  - Cek versi: `node --version`

- **npm** (biasanya sudah include dengan Node.js)
  - Cek versi: `npm --version`
  - Atau gunakan **yarn** atau **pnpm** sebagai alternatif

### Optional
- **Git** untuk version control
  - Download: https://git-scm.com/

- **VS Code** (recommended code editor)
  - Download: https://code.visualstudio.com/
  - Extensions yang direkomendasikan:
    - ESLint
    - Tailwind CSS IntelliSense
    - TypeScript and JavaScript Language Features

---

## Installation

### Step 1: Clone atau Download Project

Jika menggunakan Git:
```bash
git clone <repository-url>
cd game_catalogue
```

Atau download ZIP dan extract.

### Step 2: Install Dependencies

Jalankan command berikut di root directory project:

```bash
npm install
```

**Alternatif package managers:**
```bash
# Menggunakan Yarn
yarn install

# Menggunakan pnpm
pnpm install
```

**Expected output:**
```
added 411 packages, and audited 412 packages in 20s
```

### Step 3: Verify Installation

Cek apakah semua dependencies ter-install dengan benar:

```bash
npm list --depth=0
```

Anda harus melihat packages seperti:
- next
- react
- react-dom
- typescript
- tailwindcss
- framer-motion
- axios
- dll.

---

## Configuration

### Environment Variables

File `.env.local` sudah disediakan dengan konfigurasi default:

```env
NEXT_PUBLIC_RAWG_API_KEY=0f6a388925064fb2a6662d8aeb28eba1
NEXT_PUBLIC_RAWG_API_URL=https://api.rawg.io/api
```

#### Mendapatkan API Key Sendiri (Optional)

Jika ingin menggunakan API key sendiri:

1. Kunjungi https://rawg.io/
2. Sign up / Login
3. Pergi ke https://rawg.io/apidocs
4. Generate API key
5. Update `.env.local`:
   ```env
   NEXT_PUBLIC_RAWG_API_KEY=your_api_key_here
   ```

### Next.js Configuration

File `next.config.js` sudah dikonfigurasi untuk:
- Image optimization dari RAWG API
- Remote patterns untuk media.rawg.io

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.rawg.io',
      },
    ],
  },
}

module.exports = nextConfig
```

### Tailwind Configuration

File `tailwind.config.ts` sudah include custom colors:

```typescript
colors: {
  primary: "#0f1419",
  secondary: "#1a1f2e",
  accent: "#2a475e",
  highlight: "#66c0f4",
}
```

---

## Running the Application

### Development Mode

Start development server dengan hot reload:

```bash
npm run dev
```

**Output yang diharapkan:**
```
▲ Next.js 16.0.5 (Turbopack)
- Local:   http://localhost:3000
- Network: http://192.168.1.x:3000

✓ Ready in 546ms
```

Buka browser dan kunjungi: **http://localhost:3000**

### Development dengan Port Custom

```bash
npm run dev -- -p 3001
```

### Production Mode (Local)

Build dan jalankan production version:

```bash
npm run build
npm run start
```

### Linting

Check code quality:

```bash
npm run lint
```

Fix lint errors automatically:

```bash
npm run lint -- --fix
```

---

## Building for Production

### Step 1: Build

```bash
npm run build
```

Process ini akan:
1. Compile TypeScript
2. Optimize code
3. Generate static pages
4. Optimize images
5. Create production bundle

**Expected output:**
```
Route (app)                              Size     First Load JS
┌ ○ /                                    XXX kB         XXX kB
├ ○ /browse                              XXX kB         XXX kB
├ ○ /game/[id]                           XXX kB         XXX kB
├ ○ /news                                XXX kB         XXX kB
└ ○ /not-found                           XXX kB         XXX kB

○  (Static)  automatically rendered as static HTML
```

### Step 2: Test Production Build

```bash
npm run start
```

Visit http://localhost:3000

### Step 3: Analyze Bundle Size (Optional)

Install analyzer:
```bash
npm install -D @next/bundle-analyzer
```

Update `next.config.js`:
```javascript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)
```

Run analysis:
```bash
ANALYZE=true npm run build
```

---

## Deployment

### Vercel (Recommended)

Vercel adalah platform dari creator Next.js, paling mudah untuk deploy.

#### Method 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow prompts, deploy akan otomatis

#### Method 2: Deploy via GitHub

1. Push code ke GitHub
2. Import project di https://vercel.com/new
3. Connect repository
4. Configure (biasanya auto-detect)
5. Deploy!

**Environment Variables di Vercel:**
- Add di Settings > Environment Variables
- `NEXT_PUBLIC_RAWG_API_KEY`
- `NEXT_PUBLIC_RAWG_API_URL`

---

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variables
4. Deploy

---

### Docker (Advanced)

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t game-catalogue .
docker run -p 3000:3000 game-catalogue
```

---

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Use different port
npm run dev -- -p 3001

# Or kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or (Linux/Mac)
lsof -ti:3000 | xargs kill
```

---

#### 2. Module Not Found

**Error:**
```
Module not found: Can't resolve 'framer-motion'
```

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

#### 3. API Key Issues

**Error:**
```
API Error: 401 Unauthorized
```

**Solution:**
1. Check `.env.local` exists
2. Verify API key is correct
3. Restart dev server setelah mengubah .env
4. Pastikan variable name dimulai dengan `NEXT_PUBLIC_`

---

#### 4. Build Errors

**Error:**
```
Type error: Cannot find module '@/components'
```

**Solution:**
1. Check `tsconfig.json` paths configuration
2. Ensure all imports menggunakan correct path alias
3. Clear `.next` folder:
   ```bash
   rm -rf .next
   npm run dev
   ```

---

#### 5. Image Loading Issues

**Error:**
```
Error: Invalid src prop
```

**Solution:**
1. Check `next.config.js` includes RAWG domain
2. Verify image URLs dari API
3. Add error handling untuk missing images

---

#### 6. Slow Performance

**Possible causes:**
- Too many API requests
- Large bundle size
- Unoptimized images

**Solutions:**
1. Implement caching
2. Use proper page_size parameter
3. Optimize images with Next.js Image
4. Check network tab di DevTools

---

### Getting Help

1. Check documentation files:
   - README.md
   - STRUCTURE.md
   - API_DOCUMENTATION.md

2. Check console for errors:
   - Browser DevTools (F12)
   - Terminal output

3. Search issues:
   - Next.js GitHub issues
   - Stack Overflow
   - RAWG API docs

---

## FAQ

### Q: Apakah gratis?
**A:** Ya, project ini gratis dan open source. RAWG API juga gratis dengan rate limits.

### Q: Berapa rate limit RAWG API?
**A:** Sekitar 20,000 requests per hari untuk free tier.

### Q: Bisa custom styling?
**A:** Ya! Edit `tailwind.config.ts` untuk colors, atau `globals.css` untuk custom CSS.

### Q: Bisa tambah fitur authentication?
**A:** Ya, bisa pakai NextAuth.js, Firebase Auth, atau Auth0.

### Q: Performa lambat, kenapa?
**A:** Kemungkinan:
- Network connection lambat
- API response lambat
- Terlalu banyak data dimuat sekaligus

**Solution:** Implement caching, pagination, lazy loading.

### Q: Bisa deploy di shared hosting?
**A:** Next.js memerlukan Node.js server. Gunakan platform seperti Vercel, Netlify, atau VPS.

### Q: Bagaimana cara update dependencies?
**A:**
```bash
# Check outdated packages
npm outdated

# Update all
npm update

# Update specific package
npm install package-name@latest
```

### Q: TypeScript error terlalu strict?
**A:** Edit `tsconfig.json`:
```json
{
  "compilerOptions": {
    "strict": false  // atau true
  }
}
```

### Q: Cara menambah halaman baru?
**A:**
1. Create file di `app/page-name/page.tsx`
2. Add route ke Navbar
3. Export component
4. Restart dev server

---

## Quick Reference

### Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Package Management
npm install          # Install dependencies
npm update           # Update dependencies
npm outdated         # Check outdated packages

# Cleaning
rm -rf .next         # Clear Next.js cache
rm -rf node_modules  # Remove node_modules
npm ci               # Clean install
```

### Project Structure
```
app/         - Pages (routing)
components/  - Reusable components
lib/         - Utilities & API
types/       - TypeScript types
public/      - Static assets
```

### Important Files
- `package.json` - Dependencies
- `next.config.js` - Next.js config
- `tailwind.config.ts` - Tailwind config
- `tsconfig.json` - TypeScript config
- `.env.local` - Environment variables

---

## Additional Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [RAWG API Docs](https://rawg.io/apidocs)

### Learning Resources
- [Next.js Tutorial](https://nextjs.org/learn)
- [React Tutorial](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Community
- [Next.js Discord](https://nextjs.org/discord)
- [React Discord](https://discord.gg/react)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)

---

**Happy Coding! 🚀**

Jika ada pertanyaan atau issues, silakan buat issue di GitHub repository.

**Last Updated:** November 30, 2025

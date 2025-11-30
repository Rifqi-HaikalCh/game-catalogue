# Quick Start Guide

Panduan cepat untuk menjalankan GameHub dalam 5 menit!

---

## 🚀 3 Langkah Mudah

### 1️⃣ Install Dependencies

```bash
npm install
```

⏱️ Waktu: ~1-2 menit

---

### 2️⃣ Jalankan Development Server

```bash
npm run dev
```

⏱️ Waktu: ~5 detik

**Output yang diharapkan:**
```
▲ Next.js 16.0.5 (Turbopack)
- Local:   http://localhost:3000

✓ Ready in 546ms
```

---

### 3️⃣ Buka di Browser

Kunjungi: **http://localhost:3000**

✅ Done! Website sudah berjalan.

---

## 📋 Checklist

Sebelum mulai, pastikan:

- ✅ Node.js 18.17+ sudah terinstall
- ✅ npm tersedia di terminal
- ✅ Port 3000 tidak digunakan aplikasi lain

**Cek versi Node.js:**
```bash
node --version
# Output: v18.x.x atau lebih tinggi
```

---

## 🎯 Apa yang Bisa Dilakukan?

### ✨ Features yang Sudah Siap:

1. **Homepage** - http://localhost:3000
   - Hero section dengan featured game
   - Trending games
   - Top rated games
   - Upcoming games

2. **Browse Games** - http://localhost:3000/browse
   - Katalog lengkap semua games
   - Load more functionality

3. **Game Detail** - http://localhost:3000/game/[id]
   - Klik game card manapun
   - Lihat detail lengkap game
   - Screenshots, platforms, publishers, dll

4. **News** - http://localhost:3000/news
   - Placeholder page (ready untuk content)

---

## 🛠️ Available Commands

```bash
# Development
npm run dev      # Start dev server dengan hot reload

# Production
npm run build    # Build optimized production version
npm run start    # Start production server

# Code Quality
npm run lint     # Check code dengan ESLint
```

---

## 📁 Project Structure (Simplified)

```
game_catalogue/
├── app/              # Pages (Next.js routing)
│   ├── page.tsx     # Homepage
│   ├── browse/      # Browse page
│   ├── game/[id]/   # Game detail page
│   └── news/        # News page
│
├── components/       # Reusable React components
│   ├── layout/      # Navbar, Footer
│   ├── ui/          # GameCard, HeroSection, etc
│   └── sections/    # GameSection, FeaturedSection
│
├── lib/             # Utilities & API functions
│   ├── api/         # RAWG API integration
│   └── utils/       # Helper functions
│
└── types/           # TypeScript type definitions
```

---

## 🔧 Kustomisasi Cepat

### Ubah Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: "#0f1419",    // Background utama
  secondary: "#1a1f2e",  // Background secondary
  accent: "#2a475e",     // Accent color
  highlight: "#66c0f4",  // Link/button color
}
```

### Ubah API Key (Optional)

Edit `.env.local`:

```env
NEXT_PUBLIC_RAWG_API_KEY=your_new_api_key_here
```

Get your API key: https://rawg.io/apidocs

---

## ❓ Troubleshooting

### Port sudah digunakan?

```bash
# Gunakan port lain
npm run dev -- -p 3001
```

### Module not found?

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### API Error?

1. Check `.env.local` file exists
2. Restart dev server
3. Check internet connection

---

## 📚 Next Steps

1. ✅ Explore website di browser
2. 📖 Baca **README.md** untuk detail lengkap
3. 🏗️ Baca **STRUCTURE.md** untuk project structure
4. 🔌 Baca **API_DOCUMENTATION.md** untuk API reference
5. 🚀 Baca **SETUP_GUIDE.md** untuk production deployment

---

## 🎨 Customization Ideas

### Easy (5-10 menit):
- [ ] Ubah warna theme di `tailwind.config.ts`
- [ ] Ubah site title di `app/layout.tsx`
- [ ] Tambah footer links di `components/layout/Footer.tsx`

### Medium (30 menit - 1 jam):
- [ ] Tambah new page di `app/`
- [ ] Custom GameCard design
- [ ] Tambah filter/sorting di Browse page

### Advanced (2+ jam):
- [ ] Implement search functionality
- [ ] Add authentication
- [ ] Create favorites system
- [ ] Build admin dashboard

---

## 💡 Tips

1. **Hot Reload**: Edit file apa saja, browser auto-refresh
2. **TypeScript**: Hover di code untuk melihat types
3. **Console**: Buka DevTools (F12) untuk debugging
4. **Components**: Semua reusable, tinggal import
5. **API**: Semua fungsi sudah tersedia di `lib/api/games.ts`

---

## 🎓 Learning Resources

### Next.js
- Official Docs: https://nextjs.org/docs
- Tutorial: https://nextjs.org/learn

### React
- Official Docs: https://react.dev
- Tutorial: https://react.dev/learn

### Tailwind CSS
- Official Docs: https://tailwindcss.com/docs
- Playground: https://play.tailwindcss.com/

### TypeScript
- Official Docs: https://www.typescriptlang.org/docs/
- Handbook: https://www.typescriptlang.org/docs/handbook/

---

## 🌟 Features Overview

| Feature | Status | Description |
|---------|--------|-------------|
| Homepage | ✅ Ready | Hero + multiple game sections |
| Browse | ✅ Ready | Full game catalog with pagination |
| Game Detail | ✅ Ready | Complete game information |
| Search | 🟡 UI Only | Functional search not yet implemented |
| Authentication | ❌ Not Yet | Can be added with NextAuth.js |
| Favorites | ❌ Not Yet | Requires auth + database |
| Reviews | ❌ Not Yet | Future feature |
| Dark Mode | ✅ Default | Light mode not implemented |
| Responsive | ✅ Ready | Mobile, tablet, desktop |
| Animations | ✅ Ready | Framer Motion throughout |
| SEO | ✅ Ready | Server-side rendering |
| Performance | ✅ Optimized | Image optimization, code splitting |

---

## 🚦 Quick Health Check

Jalankan semua checks:

```bash
# 1. Dependencies OK?
npm list --depth=0

# 2. Lint OK?
npm run lint

# 3. Build OK?
npm run build

# 4. Start OK?
npm run start
```

Jika semua ✅, project Anda siap untuk production!

---

## 🎉 You're All Set!

Website game catalogue Anda sudah berjalan!

**Butuh bantuan?**
- 📧 Check documentation files
- 🐛 Search existing issues
- 💬 Ask in community forums

**Happy Coding! 🚀**

---

**Useful URLs:**
- Development: http://localhost:3000
- RAWG API: https://rawg.io/apidocs
- Next.js Docs: https://nextjs.org/docs
- Vercel Deploy: https://vercel.com/new

---

_Last updated: November 30, 2025_

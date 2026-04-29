# CLAUDE.md — Portfolyo Site (omk. design studio)

Bu dosya Claude Code için proje rehberi. Yeni oturum cold başladığında buradan yola çık.

## Proje

Kişisel portföy sitesi: **omk. design studio** — 3D tasarımcısı (Maltepe Üni. Görsel İletişim Tasarımı) için bilingual (TR/EN) tek sayfa + alt route'lardan oluşan portfolyo.

## Stack

- **React 19** + **Vite 6** + **TypeScript ~5.8** (strict mode hedefi)
- **Tailwind CSS 4** — config-less, `@theme` block'u `src/index.css` içinde, `@tailwindcss/vite` plugin
- **Three.js 0.183** + **@react-three/fiber 9.5** + **@react-three/drei 10.7** — Hero arkaplanı + `/work/:slug/visuals` rotası
- **motion 12.23** (Framer Motion'ın yeni adı) — `motion/react` import et
- **lenis 1.3** — smooth scroll; `prefers-reduced-motion` ve touch'ta otomatik kapanır
- **react-router-dom 7** — client-side routing
- **lucide-react** — ikon seti (Sun/Moon/Globe vb.)

## Komutlar

```bash
npm install
npm run dev      # localhost:3000 (host=0.0.0.0)
npm run build    # vite build → dist/
npm run preview  # built bundle önizlemesi
npm run lint     # tsc --noEmit (TypeScript type-check)
npm run clean    # rm -rf dist
```

Node.js 18+ gerekli.

## Dizin yapısı

```
Portfolyo Site/
├── public/
│   ├── 1000x200px/      # 10 proje kapak görseli (slider-*.jpg)
│   ├── fonts/           # helvetiker_bold.typeface.json (3D)
│   ├── logo/            # 4 SVG variant (light/dark × text/icon)
│   ├── favicon.png
│   └── profile_minimal.png
├── src/
│   ├── App.tsx          # routing + theme/lang state + Lenis init
│   ├── main.tsx         # React DOM entry
│   ├── i18n.tsx         # Context tabanlı TR/EN sözlüğü (~300 anahtar)
│   ├── index.css        # Tailwind import + design tokens + custom efektler
│   ├── components/      # 12 sunum bileşeni
│   ├── routes/          # 7 route component'i
│   ├── data/            # projects.ts (10), services.ts (4)
│   └── hooks/           # useDocumentMeta.ts
├── index.html           # lang="tr", SEO meta + JSON-LD
├── vite.config.ts       # vendor chunk splitting
└── tsconfig.json
```

## Mimari notlar

**Routing** ([src/App.tsx](src/App.tsx))
- `/` → HomePage
- `/work/:slug` → ProjectDetailRoute
- `/work/:slug/visuals` → Visuals3DRoute (R3F)
- `/services` + `/services/:slug` → ServicesRoute / ServiceDetailRoute
- `/gallery` → GalleryRoute
- `/about` → AboutRoute
- `*` → 404 fallback (App.tsx içinde inline)
- Hash anchor'lar: `/#projeler`, `/#iletisim`

**Data layer**
- Projeler: [src/data/projects.ts](src/data/projects.ts) — 10 kayıt, `id → slug → cover` mapping
- Servisler: [src/data/services.ts](src/data/services.ts) — 4 kayıt, TR açıklamalı
- Yeni proje/servis için bu dosyalara ekle, ardından `i18n.tsx`'e TR + EN anahtarlarını ekle.

**i18n** ([src/i18n.tsx](src/i18n.tsx))
- `useI18n()` hook'u: `{ t, lang, setLang }`
- TR varsayılan, EN tam parite — yeni metin eklediğinde **iki dil de zorunlu**
- Hard-coded string yasak; her UI metni `t('key')` üzerinden gelmeli
- Dil state component'te tutuluyor; localStorage entegrasyonu yok (sayfa yenilenince TR'ye dönüyor — bu eksikse iyileştirilebilir)

**Tema**
- `'dark' | 'light'` state App.tsx'te
- CSS değişkenleri `:root` ve `.theme-light` üzerinden swap (`src/index.css`)
- Header'da Sun/Moon toggle butonu
- Logo'nun `.footer-logo-dark` / `.footer-logo-light` class'ları tema ile gizlenir

**3D**
- HeroScene lazy-loaded (Suspense fallback ile)
- `prefers-reduced-motion: reduce` ve mobile touch detection ile Lenis kapanır
- Henüz `.glb` model dosyaları yok — Visuals3D rotası placeholder durumda

**Custom CSS efektleri** ([src/index.css](src/index.css))
- `.glossy-text` — gradient text, hover'da background-position animasyonu
- `.liquid-glass` — multi-layer shimmer + radial glow
- `.marquee-*` — GPU-optimize sonsuz scroll

## Kod stili

- **TypeScript strict** — `any` kullanma, `unknown` + type guard tercih et
- **Tailwind utility-first** — özel CSS sadece efekt/animasyon için `index.css`'te
- **Functional components + hooks** — class component yok
- **Animasyonlar**: `motion/react` (`motion.div`, `AnimatePresence`)
- **Yorumlar minimum** — sadece WHY için (gizli kısıt, surprise davranış). WHAT yazma.
- **i18n-first** — UI metni asla hard-code etme

## Content guideline

- Görseller `/public/` altında lokal dosyalar olarak bulunmalı
- `picsum.photos`, `via.placeholder.com` gibi URL'ler **production'a çıkmamalı** — bunlar şu an galeri ve servis kartlarında geçici
- TR ve EN metinleri tonal olarak benzer (kısa, sakin, "estetik + teknoloji + duygu" çizgisi)
- Site sahibi: osman / omk. design studio. Email: `info@omkcreative.online`. Konum: Istanbul, TR

## Test/doğrulama checklist

Her değişiklik sonrası:

```bash
npm run lint     # TS hatası yok
npm run build    # bundle hatasız
```

Browser'da:
- [ ] TR ↔ EN her sayfada doğru çeviri
- [ ] Dark ↔ Light her sayfada doğru renk + logo variant
- [ ] Mobile breakpoint (DevTools, ≤640px)
- [ ] `prefers-reduced-motion: reduce` ile animasyon kapanması
- [ ] 7 route + 404 erişilebilir
- [ ] Console error yok

## Bilinen açıklar (öncelikli)

Tamamlananlar: branding (omk.), domain (omkcreative.online), footer logo + sosyal linkler, lang & theme localStorage persist, footer link rotaları, 404 + ErrorBoundary i18n, aria-label + alt text, focus-visible stilleri, sitemap.xml + robots.txt, OG image route'ları.

**Kalan açıklar (içerik gerektiriyor):**

P1 — yayına hazırlık
- [ ] Proje 2-10 gerçek başlık + tarih + lokasyon (i18n.tsx)
- [ ] Proje detay metinleri (story / role / tech / vision) — 10 proje
- [ ] [Gallery.tsx](src/components/Gallery.tsx) — 24 picsum URL'i lokal görsellerle değiştir (`/public/gallery/`)
- [ ] [Services.tsx](src/components/Services.tsx) + [ServiceDetail.tsx](src/components/ServiceDetail.tsx) — picsum referans görselleri custom
- [ ] [ProjectDetail.tsx](src/components/ProjectDetail.tsx) — proje hero + grid picsum'ları gerçek görsellerle

P2 — polish
- [ ] CV/Resume PDF + About'tan link
- [ ] Contact form (form lazım mı? mailto yeterli mi?)
- [ ] Lighthouse + manuel a11y audit
- [ ] img tag'lerine width/height (CLS azaltma)

P3 — ileri
- [ ] Visuals3D için gerçek `.glb` model dosyaları
- [ ] About page'den projelere navigation iyileştirmesi (hash bazlı yerine direkt scroll)

## Kullanıcı tercihleri

- **Türkçe yanıt** — kullanıcı Türkçe yazar, Türkçe yanıt ver
- **Kısa & doğrudan** — uzun özetler, gereksiz nezaket cümleleri yok
- **Dosya referansları** markdown link formatında ([file.tsx:42](path/to/file.tsx) gibi)

## Git akışı

- Worktree branch: `claude/sad-beaver-b40320`. Main → `main`.
- Vercel main branch'ten otomatik deploy alıyor.
- Domain: [omkcreative.online](https://omkcreative.online). `.net` referansları kalmamalı.
- Worktree path: `.claude/worktrees/sad-beaver-b40320/`

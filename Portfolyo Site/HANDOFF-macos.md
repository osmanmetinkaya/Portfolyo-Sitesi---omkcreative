# macOS'ta Devam — Hızlı Not

Bu site Windows'ta Claude Code ile geliştirildi; macOS'ta kaldığın yerden
devam etmek için kısa rehber.

## Kurulum

```bash
git clone https://github.com/osmanmetinkaya/osman1.git
cd "osman1/Portfolyo Site"
npm install
npm run dev      # localhost:3000
```

- **Node 18+** gerekli (`node -v`; yoksa `brew install node`).
- Uygulama `Portfolyo Site/` alt klasöründe.
- `main` üzerinde çalış; push'layınca **Vercel otomatik deploy** eder.
- Doğrulama: `npm run lint` (tsc) + `npm run build`.

## Proje görseli ekleme akışı

1. Görselleri `public/projects/<slug>/` altına koy (slug = `src/data/projects.ts`).
2. Web için optimize et (büyük render'ları commit ETME). macOS'ta araç kurmana
   genelde gerek yok:
   - **Görsel** (yerleşik `sips`): `sips -Z 1920 -s format jpeg -s formatOptions 82 girdi.png --out cikti.jpg`
   - **Video** (ffmpeg gerekir: `brew install ffmpeg`):
     `ffmpeg -i in.mp4 -vf "scale=1920:-2,format=yuv420p" -c:v libx264 -crf 27 -preset slow -movflags +faststart -an out.mp4`
   - Hedef: görseller ~1920px/JPG, videolar 1080p/8-bit. Render sekanslarından
     sadece belirgin/estetik birkaç kareyi seç (hepsini değil).
3. Görselleri projeye bağla: `src/data/projectAssets.ts` içinde id ile eşle
   (`hero`, `grid`, `wide`, `video`/`videos`, `gallery`, `galleryAspect`).
4. Metinler `src/i18n.tsx`'te proje-bazlı anahtarlarla (TR + EN zorunlu):
   `project_<id>_title|date|location|tagline|role|tech|story|main|vision`.
   Bunlar yoksa ProjectDetail genel placeholder'a düşer.

## Slug tutarlılığı

Her projenin slug'ı = `public/projects/` klasör adı = sitemap girişi olmalı.
Slug değiştirirsen `src/data/projects.ts`, klasör adı, `public/sitemap.xml` ve
`projectAssets.ts` yollarını birlikte güncelle.

## Yüksek çözünürlüklü orijinaller

Repoda yok — sadece optimize sürümler var. Orijinaller bu Windows makinesinde
`Desktop/omk-portfolio-arsiv/` (kısmi) + Blender çıktı klasörlerinde.

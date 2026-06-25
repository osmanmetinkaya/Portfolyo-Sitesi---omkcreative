// Proje bazlı gerçek görsel/video eşlemesi. Boş olan projeler ProjectDetail'de
// picsum placeholder'a düşer. Yeni proje görselleri eklemek için: dosyaları
// /public/projects/<slug>/ altına koy, buraya id ile eşle.

export interface ProjectAssets {
  hero?: string;        // üst geniş kapak (21/9)
  grid?: string[];      // iki kare detay
  wide?: string;        // tam genişlik geniş görsel (21/9)
  video?: string;       // loop oynayan tanıtım videosu
  gallery?: string[];   // yatay kaydırmalı galeri kartları
  galleryAspect?: 'portrait' | 'landscape'; // galeri kart oranı (varsayılan portrait)
}

export const projectAssets: Record<number, ProjectAssets> = {
  // 1 — Škoda Zamanı (slug: skoda-zamani) — tümü yatay 3:2 fotoğraf
  1: {
    hero: '/projects/skoda-zamani/srk_8136.jpg',
    grid: ['/projects/skoda-zamani/srk_7844.jpg', '/projects/skoda-zamani/srk_7852.jpg'],
    wide: '/projects/skoda-zamani/kry_7916.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/skoda-zamani/kry_0368.jpg',
      '/projects/skoda-zamani/kry_0372.jpg',
      '/projects/skoda-zamani/kry_7895.jpg',
      '/projects/skoda-zamani/kry_8704.jpg',
      '/projects/skoda-zamani/srk_7732.jpg',
      '/projects/skoda-zamani/srk_7797.jpg',
      '/projects/skoda-zamani/setup-1.jpg',
      '/projects/skoda-zamani/setup-11.jpg',
      '/projects/skoda-zamani/setup-15.jpg',
      '/projects/skoda-zamani/setup-17.jpg',
      '/projects/skoda-zamani/setup-19.jpg',
      '/projects/skoda-zamani/setup-20.jpg',
      '/projects/skoda-zamani/setup-24.jpg',
      '/projects/skoda-zamani/setup-25.jpg',
      '/projects/skoda-zamani/setup-43.jpg',
    ],
  },
  // 3 — Space Talks (konsept tasarım, slug: mb-iy) — 16:9 render'lar
  3: {
    hero: '/projects/space-talks/st-stage-night.jpg',
    grid: ['/projects/space-talks/st-exterior-night.jpg', '/projects/space-talks/st-dexterity-night.jpg'],
    wide: '/projects/space-talks/st-stage-day.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/space-talks/st-front-night.jpg',
      '/projects/space-talks/st-front-day.jpg',
      '/projects/space-talks/st-exterior-day.jpg',
      '/projects/space-talks/st-dexterity-day.jpg',
      '/projects/space-talks/st-front-night2.jpg',
    ],
  },

  // 2 — Škoda D Şarj Alanı Galataport (slug: biox-nutrxn)
  2: {
    hero: '/projects/biox-nutrxn/3.jpg',
    grid: ['/projects/biox-nutrxn/1.jpg', '/projects/biox-nutrxn/4.jpg'],
    wide: '/projects/biox-nutrxn/7.jpg',
    video: '/projects/biox-nutrxn/kurulum.mp4',
    gallery: [
      '/projects/biox-nutrxn/2.jpg',
      '/projects/biox-nutrxn/6.jpg',
      '/projects/biox-nutrxn/8.jpg',
    ],
  },
};

export const getProjectAssets = (id: number): ProjectAssets =>
  projectAssets[id] ?? {};

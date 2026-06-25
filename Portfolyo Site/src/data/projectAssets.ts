// Proje bazlı gerçek görsel/video eşlemesi. Boş olan projeler ProjectDetail'de
// picsum placeholder'a düşer. Yeni proje görselleri eklemek için: dosyaları
// /public/projects/<slug>/ altına koy, buraya id ile eşle.

export interface ProjectAssets {
  hero?: string;        // üst geniş kapak (21/9)
  grid?: string[];      // iki kare detay
  wide?: string;        // tam genişlik geniş görsel (21/9)
  video?: string;       // loop oynayan tanıtım videosu
  gallery?: string[];   // yatay kaydırmalı galeri kartları
}

export const projectAssets: Record<number, ProjectAssets> = {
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

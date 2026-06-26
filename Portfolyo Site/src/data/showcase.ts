// Galeri ve Hizmetler sayfalarının görsel kaynağı — proje arşivinden seçilmiş
// en estetik kareler. Tüm yollar /public/projects/<slug>/ altındaki optimize JPG'ler.

// shape → kolajdaki hücre ölçeği (grid-flow-dense ile boşluksuz dizilir):
//   square (1×1) · wide (2×1 yatay) · tall (1×2 dikey) · big (2×2)
// Dikey (tall) ve büyük hücrelerde yatay görseller object-cover ile kırpılır.
export type GalleryShape = 'square' | 'wide' | 'tall' | 'big';

export interface GalleryItem {
  src: string;
  tag: string;     // marka / proje
  title: string;   // sahne / alan
  shape: GalleryShape;
}

// Alan dengesi: 2 big + 5 wide + 5 tall + 12 square = 40 hücre (4 kolonda 10 satır).
export const galleryShowcase: GalleryItem[] = [
  { src: '/projects/skoda-zamani/srk_8136.jpg',        tag: 'škoda zamanı',       title: 'ana sahne',        shape: 'big' },
  { src: '/projects/turkcell-hbomax/hbo-throne.jpg',   tag: 'hbo max',            title: 'demir taht',       shape: 'tall' },
  { src: '/projects/tcl-mandarin/tcl-stage.jpg',       tag: 'tcl sqd mini led',   title: 'lansman sahnesi',  shape: 'wide' },
  { src: '/projects/tcl-iffalcon/iff-stage.jpg',       tag: 'iffalcon',           title: 'party private',    shape: 'square' },
  { src: '/projects/xiaomi-rn15/xrn-portals.jpg',      tag: 'xiaomi rn15',        title: 'titan portalları', shape: 'tall' },
  { src: '/projects/mb-iy/mb-arch.jpg',                tag: 'mercedes-benz',      title: 'işin yıldızları',  shape: 'wide' },
  { src: '/projects/turkcell-5g/t5g-stage.jpg',        tag: 'turkcell 5g',        title: 'sahne',            shape: 'square' },
  { src: '/projects/space-talks/st-stage-night.jpg',   tag: 'space talks',        title: 'sahne',            shape: 'square' },
  { src: '/projects/tcl-mandarin/tcl-darkroom.jpg',    tag: 'tcl sqd mini led',   title: 'dark room',        shape: 'wide' },
  { src: '/projects/bioxcin/biox-tower.jpg',           tag: 'bioxcin · nutraxin', title: 'stand',            shape: 'tall' },
  { src: '/projects/xiaomi-rn15/xrn-stage.jpg',        tag: 'xiaomi rn15',        title: 'lansman',          shape: 'square' },
  { src: '/projects/space-talks/st-stage-day.jpg',     tag: 'space talks',        title: 'gezegenler',       shape: 'square' },
  { src: '/projects/turkcell-hbomax/hbo-entrance.jpg', tag: 'hbo max',            title: 'giriş',            shape: 'wide' },
  { src: '/projects/skoda-zamani/kry_0368.jpg',        tag: 'škoda zamanı',       title: 'kodiaq rs',        shape: 'tall' },
  { src: '/projects/tcl-iffalcon/iff-lounge-ballpit.jpg', tag: 'iffalcon',        title: 'lounge',           shape: 'square' },
  { src: '/projects/mb-iy/mb-aerial.jpg',              tag: 'mercedes-benz',      title: 'genel görünüm',    shape: 'square' },
  { src: '/projects/tcl-mandarin/tcl-poolside.jpg',    tag: 'tcl sqd mini led',   title: 'boğaz terası',     shape: 'big' },
  { src: '/projects/turkcell-5g/t5g-ledroom.jpg',      tag: 'turkcell 5g',        title: 'led salon',        shape: 'square' },
  { src: '/projects/space-talks/st-front-night.jpg',   tag: 'space talks',        title: 'dış cephe',        shape: 'wide' },
  { src: '/projects/skoda-d-galataport/3.jpg',         tag: 'škoda d',            title: 'galataport',       shape: 'square' },
  { src: '/projects/xiaomi-rn15/xrn-titan.jpg',        tag: 'xiaomi rn15',        title: 'titan deneyimi',   shape: 'tall' },
  { src: '/projects/tcl-mandarin/tcl-cinemazone.jpg',  tag: 'tcl sqd mini led',   title: 'cinema zone',      shape: 'square' },
  { src: '/projects/skoda-zamani/kry_8704.jpg',        tag: 'škoda zamanı',       title: 'mobil şarj',       shape: 'square' },
  { src: '/projects/turkcell-hbomax/hbo-harrypotter.jpg', tag: 'hbo max',         title: 'harry potter',     shape: 'square' },
];

// Hizmet kartları (index 0-3, services.ts ile aynı sıra): bir kapak + 4 referans.
export interface ServiceShowcase {
  hero: string;
  refs: [string, string, string, string];
}

export const serviceShowcase: ServiceShowcase[] = [
  // 0 — 3D Modelleme
  {
    hero: '/projects/xiaomi-rn15/xrn-portals.jpg',
    refs: [
      '/projects/tcl-mandarin/tcl-tv-wall.jpg',
      '/projects/space-talks/st-dexterity-night.jpg',
      '/projects/tcl-iffalcon/iff-tv-wall.jpg',
      '/projects/mb-iy/mb-vans-closeup.jpg',
    ],
  },
  // 1 — 3D Mekan Tasarımı
  {
    hero: '/projects/tcl-mandarin/tcl-stage.jpg',
    refs: [
      '/projects/space-talks/st-stage-night.jpg',
      '/projects/mb-iy/mb-arch.jpg',
      '/projects/tcl-iffalcon/iff-stage.jpg',
      '/projects/turkcell-5g/t5g-stage.jpg',
    ],
  },
  // 2 — Grafik Tasarım
  {
    hero: '/projects/turkcell-5g/t5g-gurur.jpg',
    refs: [
      '/projects/turkcell-hbomax/hbo-entrance.jpg',
      '/projects/xiaomi-rn15/xrn-titan.jpg',
      '/projects/turkcell-5g/t5g-photowall.jpg',
      '/projects/space-talks/st-front-night.jpg',
    ],
  },
  // 3 — Konsept Tasarım
  {
    hero: '/projects/turkcell-hbomax/hbo-throne.jpg',
    refs: [
      '/projects/space-talks/st-stage-day.jpg',
      '/projects/tcl-mandarin/tcl-darkroom.jpg',
      '/projects/tcl-mandarin/tcl-poolside.jpg',
      '/projects/turkcell-hbomax/hbo-friends.jpg',
    ],
  },
];

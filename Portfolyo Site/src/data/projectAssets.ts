// Proje bazlı gerçek görsel/video eşlemesi. Boş olan projeler ProjectDetail'de
// picsum placeholder'a düşer. Yeni proje görselleri eklemek için: dosyaları
// /public/projects/<slug>/ altına koy, buraya id ile eşle.

export interface ProjectAssets {
  hero?: string;        // üst geniş kapak (21/9)
  grid?: string[];      // iki kare detay
  wide?: string;        // tam genişlik geniş görsel (21/9)
  video?: string;       // loop oynayan tek tanıtım videosu
  videos?: string[];    // birden fazla loop video (video alanına göre önceliklidir)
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
  // 3 — Space Talks (konsept tasarım, slug: space-talks) — 16:9 render'lar
  3: {
    hero: '/projects/space-talks/st-stage-night.jpg',
    grid: ['/projects/space-talks/st-exterior-night.jpg', '/projects/space-talks/st-dexterity-night.jpg'],
    wide: '/projects/space-talks/st-stage-day.jpg',
    videos: ['/projects/space-talks/dis.mp4', '/projects/space-talks/ic.mp4'],
    galleryAspect: 'landscape',
    gallery: [
      '/projects/space-talks/st-front-night.jpg',
      '/projects/space-talks/st-front-day.jpg',
      '/projects/space-talks/st-exterior-day.jpg',
      '/projects/space-talks/st-dexterity-day.jpg',
      '/projects/space-talks/st-front-night2.jpg',
    ],
  },

  // 4 — iFFALCON Part Private Konsept (slug: tcl-iffalcon) — 16:9 render'lar
  4: {
    hero: '/projects/tcl-iffalcon/iff-stage.jpg',
    grid: ['/projects/tcl-iffalcon/iff-gaming-detail.jpg', '/projects/tcl-iffalcon/iff-tv-wall.jpg'],
    wide: '/projects/tcl-iffalcon/iff-hall.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/tcl-iffalcon/iff-lounge-ballpit.jpg',
      '/projects/tcl-iffalcon/iff-gaming-area.jpg',
      '/projects/tcl-iffalcon/iff-foyer.jpg',
      '/projects/tcl-iffalcon/iff-lounge-teal.jpg',
      '/projects/tcl-iffalcon/iff-backdrop.jpg',
    ],
  },

  // 5 — Mercedes-Benz İşin Yıldızları (slug: mb-iy) — 16:9 render'lar
  5: {
    hero: '/projects/mb-iy/mb-arch.jpg',
    grid: ['/projects/mb-iy/mb-vans-closeup.jpg', '/projects/mb-iy/mb-pavilion.jpg'],
    wide: '/projects/mb-iy/mb-aerial.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/mb-iy/mb-arch-side.jpg',
      '/projects/mb-iy/mb-elevation.jpg',
      '/projects/mb-iy/mb-vans-line.jpg',
      '/projects/mb-iy/mb-flags.jpg',
      '/projects/mb-iy/mb-cafe-pavilion.jpg',
      '/projects/mb-iy/mb-cafe.jpg',
      '/projects/mb-iy/mb-plan-top.jpg',
    ],
  },

  // 6 — TCL SQD Mini Led Lansmanı (slug: tcl-mandarin) — 16:9 render'lar
  6: {
    hero: '/projects/tcl-mandarin/tcl-stage.jpg',
    grid: ['/projects/tcl-mandarin/tcl-gaming.jpg', '/projects/tcl-mandarin/tcl-tv-wall.jpg'],
    wide: '/projects/tcl-mandarin/tcl-darkroom.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/tcl-mandarin/tcl-poolside.jpg',
      '/projects/tcl-mandarin/tcl-entrance.jpg',
      '/projects/tcl-mandarin/tcl-lobby.jpg',
      '/projects/tcl-mandarin/tcl-cinemazone.jpg',
      '/projects/tcl-mandarin/tcl-showcase.jpg',
      '/projects/tcl-mandarin/tcl-booth.jpg',
      '/projects/tcl-mandarin/tcl-arsenal.jpg',
      '/projects/tcl-mandarin/tcl-arsenal-detail.jpg',
      '/projects/tcl-mandarin/tcl-terrace.jpg',
      '/projects/tcl-mandarin/tcl-terrace-overview.jpg',
    ],
  },

  // 7 — Xiaomi RN15 Lansmanı (slug: xiaomi-rn15) — 16:9 render'lar
  7: {
    hero: '/projects/xiaomi-rn15/xrn-stage.jpg',
    grid: ['/projects/xiaomi-rn15/xrn-glasses.jpg', '/projects/xiaomi-rn15/xrn-photo-area.jpg'],
    wide: '/projects/xiaomi-rn15/xrn-portals.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/xiaomi-rn15/xrn-registration.jpg',
      '/projects/xiaomi-rn15/xrn-product-hall.jpg',
      '/projects/xiaomi-rn15/xrn-glasses-zone.jpg',
      '/projects/xiaomi-rn15/xrn-titan.jpg',
      '/projects/xiaomi-rn15/xrn-droptest.jpg',
      '/projects/xiaomi-rn15/xrn-lounge.jpg',
      '/projects/xiaomi-rn15/xrn-photo-zone.jpg',
      '/projects/xiaomi-rn15/xrn-stage-angle.jpg',
      '/projects/xiaomi-rn15/xrn-topview.jpg',
    ],
  },

  // 8 — Turkcell 5G Lansmanı İç İletişim Etkinliği (slug: turkcell-5g) — 16:9 render'lar
  8: {
    hero: '/projects/turkcell-5g/t5g-stage.jpg',
    grid: ['/projects/turkcell-5g/t5g-exhibition.jpg', '/projects/turkcell-5g/t5g-photobooth.jpg'],
    wide: '/projects/turkcell-5g/t5g-ledroom.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/turkcell-5g/t5g-entrance.jpg',
      '/projects/turkcell-5g/t5g-photowall.jpg',
      '/projects/turkcell-5g/t5g-5gwall.jpg',
      '/projects/turkcell-5g/t5g-gurur.jpg',
      '/projects/turkcell-5g/t5g-atmosphere.jpg',
    ],
  },

  // 9 — Bioxcin - Nutraxin Standı (slug: bioxcin) — 16:9 render'lar
  9: {
    hero: '/projects/bioxcin/biox-hero.jpg',
    grid: ['/projects/bioxcin/biox-angle-bioxcin.jpg', '/projects/bioxcin/biox-corner.jpg'],
    wide: '/projects/bioxcin/biox-front.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/bioxcin/biox-angle-nutraxin.jpg',
      '/projects/bioxcin/biox-tower.jpg',
      '/projects/bioxcin/biox-front2.jpg',
    ],
  },

  // 10 — Turkcell TV+ × HBO Max Lansmanı (slug: turkcell-hbomax) — 16:9 render'lar
  10: {
    hero: '/projects/turkcell-hbomax/hbo-throne.jpg',
    grid: ['/projects/turkcell-hbomax/hbo-friends.jpg', '/projects/turkcell-hbomax/hbo-harrypotter.jpg'],
    wide: '/projects/turkcell-hbomax/hbo-entrance.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/turkcell-hbomax/hbo-got-ruins.jpg',
      '/projects/turkcell-hbomax/hbo-topview1.jpg',
      '/projects/turkcell-hbomax/hbo-topview2.jpg',
    ],
  },

  // 11 — Škoda Araç Sergi Alanı Tasarımı - Trabzon (slug: skoda-trabzon-aracsergi)
  11: {
    hero: '/projects/skoda-trabzon-aracsergi/str-hero.jpg',
    grid: ['/projects/skoda-trabzon-aracsergi/str-car.jpg', '/projects/skoda-trabzon-aracsergi/str-interior.jpg'],
    wide: '/projects/skoda-trabzon-aracsergi/str-wide.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/skoda-trabzon-aracsergi/str-establishing.jpg',
      '/projects/skoda-trabzon-aracsergi/str-angle.jpg',
      '/projects/skoda-trabzon-aracsergi/str-outdoor-overview.jpg',
      '/projects/skoda-trabzon-aracsergi/str-outdoor-angle.jpg',
      '/projects/skoda-trabzon-aracsergi/str-outdoor-detail.jpg',
    ],
  },

  // 12 — Navee Lansman Konsepti (slug: navee) — 16:9 render'lar (neredeyse tüm set)
  12: {
    hero: '/projects/navee/nv-030.jpg',
    grid: ['/projects/navee/nv-018.jpg', '/projects/navee/nv-012.jpg'],
    wide: '/projects/navee/nv-033.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/navee/nv-entrance.jpg',
      '/projects/navee/nv-001.jpg',
      '/projects/navee/nv-002.jpg',
      '/projects/navee/nv-003.jpg',
      '/projects/navee/nv-004.jpg',
      '/projects/navee/nv-005.jpg',
      '/projects/navee/nv-006.jpg',
      '/projects/navee/nv-007.jpg',
      '/projects/navee/nv-008.jpg',
      '/projects/navee/nv-009.jpg',
      '/projects/navee/nv-010.jpg',
      '/projects/navee/nv-011.jpg',
      '/projects/navee/nv-013.jpg',
      '/projects/navee/nv-014.jpg',
      '/projects/navee/nv-015.jpg',
      '/projects/navee/nv-016.jpg',
      '/projects/navee/nv-017.jpg',
      '/projects/navee/nv-019.jpg',
      '/projects/navee/nv-020.jpg',
      '/projects/navee/nv-021.jpg',
      '/projects/navee/nv-022.jpg',
      '/projects/navee/nv-023.jpg',
      '/projects/navee/nv-024.jpg',
      '/projects/navee/nv-025.jpg',
      '/projects/navee/nv-026.jpg',
      '/projects/navee/nv-027.jpg',
      '/projects/navee/nv-028.jpg',
      '/projects/navee/nv-029.jpg',
      '/projects/navee/nv-031.jpg',
      '/projects/navee/nv-032.jpg',
      '/projects/navee/nv-034.jpg',
      '/projects/navee/nv-035.jpg',
      '/projects/navee/nv-036.jpg',
      '/projects/navee/nv-topview.jpg',
    ],
  },

  // 13 — Turkcell Pasaj Stant Tasarımı (slug: turkcell-pasaj-stant) — 3x3 stant
  13: {
    hero: '/projects/turkcell-pasaj-stant/pasaj-hero.jpg',
    grid: ['/projects/turkcell-pasaj-stant/pasaj-wheel.jpg', '/projects/turkcell-pasaj-stant/pasaj-interior.jpg'],
    wide: '/projects/turkcell-pasaj-stant/pasaj-front-wide.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/turkcell-pasaj-stant/pasaj-front.jpg',
      '/projects/turkcell-pasaj-stant/pasaj-cafe-corner.jpg',
      '/projects/turkcell-pasaj-stant/pasaj-enjoy.jpg',
      '/projects/turkcell-pasaj-stant/pasaj-products.jpg',
      '/projects/turkcell-pasaj-stant/pasaj-side.jpg',
      '/projects/turkcell-pasaj-stant/pasaj-cafe.jpg',
    ],
  },

  // 14 — Kärcher Stant Tasarımı (slug: karcher-stant) — modüler, dönen zeminli AVM standı
  14: {
    hero: '/projects/karcher-stant/kar-hero.jpg',
    grid: ['/projects/karcher-stant/kar-bath.jpg', '/projects/karcher-stant/kar-kitchen.jpg'],
    wide: '/projects/karcher-stant/kar-topview.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/karcher-stant/kar-hero.jpg',
      '/projects/karcher-stant/kar-bath.jpg',
      '/projects/karcher-stant/kar-kitchen.jpg',
      '/projects/karcher-stant/kar-topview.jpg',
    ],
  },

  // 15 — Kärcher Mobil Karavan - Kirli Köşe Challenge (slug: karcher-karavan-stant)
  15: {
    hero: '/projects/karcher-karavan-stant/kkc-hero.jpg',
    grid: ['/projects/karcher-karavan-stant/kkc-rear.jpg', '/projects/karcher-karavan-stant/kkc-aerial.jpg'],
    wide: '/projects/karcher-karavan-stant/kkc-open.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/karcher-karavan-stant/kkc-hero.jpg',
      '/projects/karcher-karavan-stant/kkc-rear.jpg',
      '/projects/karcher-karavan-stant/kkc-open.jpg',
      '/projects/karcher-karavan-stant/kkc-aerial.jpg',
    ],
  },

  // 16 — Poco X8 Lansmanı (slug: pocox8-lansman) — 16:9 render'lar (tüm set)
  16: {
    hero: '/projects/pocox8-lansman/poco-stage.jpg',
    grid: ['/projects/pocox8-lansman/poco-products.jpg', '/projects/pocox8-lansman/poco-gaming.jpg'],
    wide: '/projects/pocox8-lansman/poco-entrance.jpg',
    galleryAspect: 'landscape',
    gallery: [
      '/projects/pocox8-lansman/poco-01.jpg',
      '/projects/pocox8-lansman/poco-02.jpg',
      '/projects/pocox8-lansman/poco-04.jpg',
      '/projects/pocox8-lansman/poco-05.jpg',
      '/projects/pocox8-lansman/poco-07.jpg',
      '/projects/pocox8-lansman/poco-08.jpg',
      '/projects/pocox8-lansman/poco-09.jpg',
      '/projects/pocox8-lansman/poco-10.jpg',
      '/projects/pocox8-lansman/poco-11.jpg',
      '/projects/pocox8-lansman/poco-14.jpg',
      '/projects/pocox8-lansman/poco-topview.jpg',
    ],
  },

  // 2 — Škoda D Şarj Alanı Galataport (slug: skoda-d-galataport)
  2: {
    hero: '/projects/skoda-d-galataport/3.jpg',
    grid: ['/projects/skoda-d-galataport/1.jpg', '/projects/skoda-d-galataport/4.jpg'],
    wide: '/projects/skoda-d-galataport/7.jpg',
    video: '/projects/skoda-d-galataport/kurulum.mp4',
    gallery: [
      '/projects/skoda-d-galataport/2.jpg',
      '/projects/skoda-d-galataport/6.jpg',
      '/projects/skoda-d-galataport/8.jpg',
    ],
  },
};

export const getProjectAssets = (id: number): ProjectAssets =>
  projectAssets[id] ?? {};

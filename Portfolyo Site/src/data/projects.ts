// Tek kaynak: id ↔ slug ↔ banner görseli ↔ i18n key referansı.
// İçerik (başlık/tarih/lokasyon) hâlâ i18n.tsx'te (`project_${id}_title` vs.) — burada sadece eşleme.

export interface ProjectMeta {
  id: number;
  slug: string;
  cover: string;
}

export const projects: ProjectMeta[] = [
  { id: 1,  slug: 'skoda-zamani',           cover: '/1000x200px/slider-1000x200pxskoda-7nsn.jpg' },
  { id: 2,  slug: 'skoda-d-galataport',     cover: '/1000x200px/slider-1000x200pxbiox-nutrxn1.jpg' },
  { id: 3,  slug: 'space-talks',            cover: '/1000x200px/slider-1000x200pxmb-iy1.jpg' },
  { id: 4,  slug: 'tcl-iffalcon',           cover: '/1000x200px/slider-1000x200pxnavee-sahne.jpg' },
  { id: 5,  slug: 'mb-iy',                  cover: '/1000x200px/slider-1000x200pxsapce-talks.jpg' },
  { id: 6,  slug: 'tcl-mandarin',           cover: '/1000x200px/slider-1000x200pxskoda-trbzn.jpg' },
  { id: 7,  slug: 'xiaomi-rn15',            cover: '/1000x200px/slider-1000x200pxskoda-trbzn2.jpg' },
  { id: 8,  slug: 'turkcell-5g',            cover: '/1000x200px/slider-1000x200pxtcell-5g.jpg' },
  { id: 9,  slug: 'bioxcin',                cover: '/1000x200px/slider-1000x200pxtcl-iffalcon.jpg' },
  { id: 10, slug: 'turkcell-hbomax',        cover: '/1000x200px/slider-1000x200pxxiaomi-rn15.jpg' },
  { id: 11, slug: 'skoda-trabzon-aracsergi', cover: '/projects/skoda-trabzon-aracsergi/str-wide.jpg' },
  { id: 12, slug: 'navee-lansman',          cover: '/projects/navee/nv-033.jpg' },
  { id: 13, slug: 'turkcell-pasaj-stant',   cover: '/projects/turkcell-pasaj-stant/pasaj-front-wide.jpg' },
  { id: 14, slug: 'karcher-stant',          cover: '/projects/karcher-stant/kar-hero.jpg' },
  { id: 15, slug: 'karcher-karavan-stant',  cover: '/projects/karcher-karavan-stant/kkc-hero.jpg' },
  { id: 16, slug: 'pocox8-lansman',         cover: '/projects/pocox8-lansman/poco-entrance.jpg' },
];

export const findProjectBySlug = (slug: string): ProjectMeta | undefined =>
  projects.find((p) => p.slug === slug);

export const findProjectById = (id: number): ProjectMeta | undefined =>
  projects.find((p) => p.id === id);

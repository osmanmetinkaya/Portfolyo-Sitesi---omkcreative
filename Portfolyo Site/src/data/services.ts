// Services'in `index` (0-3) → `slug` eşlemesi.
// Servis kopyası i18n.tsx'te `service_${index+1}_title` / `_desc` olarak duruyor.

export interface ServiceMeta {
  index: number; // 0..3, mevcut bileşenler bu sırayı kullanıyor
  slug: string;
}

export const services: ServiceMeta[] = [
  { index: 0, slug: '3d-modeling' },
  { index: 1, slug: '3d-space-design' },
  { index: 2, slug: 'graphic-design' },
  { index: 3, slug: 'concept-design' },
];

export const findServiceBySlug = (slug: string): ServiceMeta | undefined =>
  services.find((s) => s.slug === slug);

export const findServiceByIndex = (index: number): ServiceMeta | undefined =>
  services.find((s) => s.index === index);

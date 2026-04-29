import { lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Gallery = lazy(() => import('../components/Gallery'));

export default function GalleryRoute() {
  const navigate = useNavigate();
  const { t } = useI18n();
  useDocumentMeta({
    title: `${t('nav_gallery')} — omk.`,
    description: t('hero_tagline'),
    ogImage: '/profile_minimal.png',
  });
  return <Gallery onBack={() => navigate(-1)} />;
}

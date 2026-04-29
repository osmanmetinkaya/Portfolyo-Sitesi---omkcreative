import { lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const AboutMe = lazy(() => import('../components/AboutMe'));

export default function AboutRoute() {
  const navigate = useNavigate();
  const { t } = useI18n();
  useDocumentMeta({
    title: `${t('nav_about')} — omk.`,
    description: t('hero_tagline'),
    ogImage: '/profile_minimal.png',
  });
  return (
    <AboutMe
      onBack={() => navigate(-1)}
      onExploreProjects={() => navigate('/#projeler')}
    />
  );
}

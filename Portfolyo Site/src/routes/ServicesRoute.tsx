import { lazy } from 'react';
import { useNavigate } from 'react-router-dom';
import { findServiceByIndex } from '../data/services';
import { useI18n } from '../i18n';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Services = lazy(() => import('../components/Services'));

export default function ServicesRoute() {
  const navigate = useNavigate();
  const { t } = useI18n();
  useDocumentMeta({
    title: `${t('services_heading')} — omk.`,
    description: t('service_1_desc'),
    ogImage: '/profile_minimal.png',
  });
  return (
    <Services
      onBack={() => navigate(-1)}
      onSelectService={(index) => {
        const svc = findServiceByIndex(index);
        if (svc) navigate(`/services/${svc.slug}`);
      }}
    />
  );
}

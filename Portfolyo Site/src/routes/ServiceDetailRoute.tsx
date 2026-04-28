import { lazy } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { findServiceBySlug } from '../data/services';
import { useI18n } from '../i18n';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const ServiceDetail = lazy(() => import('../components/ServiceDetail'));

export default function ServiceDetailRoute() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t } = useI18n();
  const svc = slug ? findServiceBySlug(slug) : undefined;

  if (!svc) return <Navigate to="/services" replace />;

  const titleKey = `service_${svc.index + 1}_title` as const;
  const descKey = `service_${svc.index + 1}_desc` as const;
  useDocumentMeta({
    title: `${t(titleKey as any)} — efe.`,
    description: t(descKey as any),
    ogType: 'article',
  });

  return <ServiceDetail id={svc.index} onBack={() => navigate(-1)} />;
}

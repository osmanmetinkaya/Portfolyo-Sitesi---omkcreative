import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { lazy } from 'react';
import { findProjectBySlug } from '../data/projects';
import { useI18n } from '../i18n';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Visuals3DPage = lazy(() => import('../components/Visuals3DPage'));

export default function Visuals3DRoute() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t } = useI18n();
  const project = slug ? findProjectBySlug(slug) : undefined;

  if (!project) return <Navigate to="/" replace />;

  const title = `${t(`project_${project.id}_title` as any)} — 3D — omk.`;
  useDocumentMeta({ title, description: t('hero_tagline'), ogImage: project.cover });

  return <Visuals3DPage id={project.id} onBack={() => navigate(-1)} />;
}

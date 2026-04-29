import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { lazy } from 'react';
import { findProjectBySlug } from '../data/projects';
import { useI18n } from '../i18n';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const ProjectDetail = lazy(() => import('../components/ProjectDetail'));

export default function ProjectDetailRoute() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t } = useI18n();
  const project = slug ? findProjectBySlug(slug) : undefined;

  if (!project) return <Navigate to="/" replace />;

  const title = `${t(`project_${project.id}_title` as any)} — omk.`;
  return (
    <>
      <DocumentMetaSetter
        title={title}
        description={t('project_main_desc')}
        ogImage={project.cover}
      />
      <ProjectDetail id={project.id} onBack={() => navigate(-1)} />
    </>
  );
}

function DocumentMetaSetter({ title, description, ogImage }: { title: string; description?: string; ogImage?: string }) {
  useDocumentMeta({ title, description, ogImage, ogType: 'article' });
  return null;
}

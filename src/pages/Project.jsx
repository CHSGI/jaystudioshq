import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { categories, getProject, projects } from '../data/projects';
import { mediaUrl } from '../lib/media';
import Lightbox from '../components/Lightbox';
import VideoPlayer from '../components/VideoPlayer';
import NotFound from './NotFound';

const categoryLabel = (id) => categories.find((c) => c.id === id)?.label;

// Grid shape (6 columns): portrait 3-up, square and landscape 2-up.
// With an odd number of landscape items the first goes full width so the rest pair up.
const isWide = ({ w, h }) => w > h * 1.1;
const shapes = (media) => {
  const wide = media.filter(isWide);
  const lead = wide.length % 2 ? wide[0] : null;
  return media.map((m) => {
    if (m === lead) return 'is-lead';
    if (isWide(m)) return 'is-wide';
    return m.h > m.w * 1.1 ? 'is-tall' : 'is-square';
  });
};

function useProjectMeta(project) {
  useEffect(() => {
    if (!project) return undefined;
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.content;
    document.title = `${project.title} | Jay Studios`;
    meta?.setAttribute('content', project.summary);
    return () => meta?.setAttribute('content', previous);
  }, [project]);
}

export default function Project() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [open, setOpen] = useState(null);
  useProjectMeta(project);

  if (!project) return <NotFound />;

  const images = project.media.filter((m) => m.type === 'image');
  const shape = shapes(project.media);
  const i = projects.indexOf(project);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const details = [
    ['Category', categoryLabel(project.category)],
    ['Client', project.client],
    ['Year', project.year],
  ].filter(([, v]) => v);

  return (
    <>
      <header className="page-hero project-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/portfolio">Portfolio</Link>
            <span>/</span>
            <span aria-current="page">{project.title}</span>
          </nav>
          <p className="eyebrow">{project.label}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <dl className="project-details">
            {details.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </header>

      <section className="project-media">
        <div className="container project-grid">
          {project.media.map((m, idx) => (
            <div key={m.src} className={`project-item ${shape[idx]}`}>
              {m.type === 'video' ? (
                <VideoPlayer {...m} />
              ) : (
                <button type="button" className="project-image" onClick={() => setOpen(images.indexOf(m))} aria-label={`View larger: ${m.alt}`}>
                  <img
                    src={mediaUrl(m.srcSmall)}
                    srcSet={`${mediaUrl(m.srcSmall)} 800w, ${mediaUrl(m.src)} ${m.w}w`}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    alt=""
                    width={m.w}
                    height={m.h}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="project-footer">
        <div className="container">
          <div className="project-cta">
            <h2>Like what you see?</h2>
            <Link to={`/contact?service=${project.category}`} className="btn btn-primary">Start a similar project</Link>
          </div>
          <nav className="project-pager" aria-label="More projects">
            <Link to={`/portfolio/${prev.slug}`} rel="prev">
              <span>Previous</span>
              <strong>{prev.title}</strong>
            </Link>
            <Link to={`/portfolio/${next.slug}`} rel="next">
              <span>Next</span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>
      </section>

      {images.length > 0 && <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </>
  );
}

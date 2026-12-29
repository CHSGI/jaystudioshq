import { useState } from 'react';
import { Link } from 'react-router-dom';
import PreviewVideo from './PreviewVideo';
import { mediaUrl } from '../lib/media';

export default function ProjectCard({ project, eager = false, className = '' }) {
  const { slug, title, label, cover, preview } = project;
  const [hovered, setHovered] = useState(false);
  const on = () => setHovered(true);
  const off = () => setHovered(false);

  return (
    <Link
      to={`/portfolio/${slug}`}
      className={`project-card ${className}`.trim()}
      onMouseEnter={on}
      onMouseLeave={off}
      onFocus={on}
      onBlur={off}
    >
      <div className="project-card-media">
        <img
          src={mediaUrl(cover.src)}
          alt=""
          width={cover.w}
          height={cover.h}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        {preview && <PreviewVideo src={mediaUrl(preview)} hovered={hovered} />}
      </div>
      <div className="project-card-meta">
        <h3>{title}</h3>
        <span>{label}</span>
      </div>
    </Link>
  );
}

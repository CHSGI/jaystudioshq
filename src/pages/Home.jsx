import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { services } from '../data/site';
import { mediaUrl } from '../lib/media';
import { useReducedMotion } from '../hooks/useAnimations';

const featured = projects.filter((p) => p.featured);
const poster = mediaUrl('media/site/showreel.webp');

// Muted background loop. Poster only under reduced motion; 480p source on small screens.
function Showreel() {
  const reduced = useReducedMotion();
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (v.paused) v.play(); else v.pause();
  };

  return (
    <div className="showreel">
      <img src={poster} alt="" width="1280" height="720" fetchPriority="high" />
      {!reduced && (
        <>
          <video
            ref={videoRef}
            muted
            loop
            autoPlay
            playsInline
            poster={poster}
            aria-hidden="true"
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          >
            <source src={mediaUrl('media/site/showreel-480.mp4')} type="video/mp4" media="(max-width: 720px)" />
            <source src={mediaUrl('media/site/showreel.mp4')} type="video/mp4" />
          </video>
          <button type="button" className="showreel-toggle" onClick={toggle} aria-label={paused ? 'Play showreel' : 'Pause showreel'}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d={paused ? 'M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'} />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="home-hero">
        <Showreel />
        <div className="container home-hero-content">
          <p className="eyebrow">Jay Studios · Akure, Nigeria</p>
          <h1>Design, motion and video that make brands move.</h1>
          <div className="home-hero-actions">
            <Link to="/portfolio" className="btn btn-primary">View work</Link>
            <Link to="/contact" className="btn btn-outline">Start a project</Link>
          </div>
        </div>
      </header>

      <section className="home-section">
        <div className="container">
          <div className="home-section-head">
            <h2>Featured work</h2>
            <Link to="/portfolio" className="text-link">All projects →</Link>
          </div>
          <div className="featured-grid">
            {featured.map((project, i) => (
              <ProjectCard key={project.slug} project={project} className={i === 0 ? 'is-lead' : ''} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-services">
        <div className="container">
          <div className="home-section-head">
            <h2>What we do</h2>
            <Link to="/services" className="text-link">Services →</Link>
          </div>
          <ul className="services-row">
            {services.map(({ id, title, offers }) => (
              <li key={id}>
                <Link to={`/services#${id}`}>
                  <h3>{title}</h3>
                  <p>{offers.slice(0, 3).join(' · ')}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

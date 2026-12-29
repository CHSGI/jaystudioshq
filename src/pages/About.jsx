import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { processSteps } from '../data/content';
import { mediaUrl } from '../lib/media';

const founder = {
  name: null, // TODO confirm with client
  role: 'Founder & creative director', // TODO confirm
};

// Stills from real projects; each links to its project page.
const stills = [
  { slug: 'mrs-aderonke', src: 'media/mrs-aderonke/02-800.webp', w: 640, h: 800, alt: 'Birthday portrait in a yellow gown among palm leaves' },
  { slug: 'state-youth-assembly', src: 'media/state-youth-assembly/01-800.webp', w: 800, h: 533, alt: 'Speaker on a blue-lit stage at the State Youth Assembly' },
  { slug: 'outdoor-portraits', src: 'media/outdoor-portraits/01-800.webp', w: 640, h: 800, alt: 'Golden-hour portrait of a woman in sunglasses on a lace blanket' },
  { slug: 'chemistry-it-defense', src: 'media/chemistry-it-defense/01-800.webp', w: 800, h: 530, alt: 'Student presenting at a whiteboard during a defense' },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Jay Studios"
        description="A multimedia studio in Akure, Nigeria, turning ideas into design, motion, photography and video."
        breadcrumb="About"
      />

      <section className="about-story">
        <div className="container about-story-grid">
          <figure className="about-portrait">
            <img
              src={mediaUrl('media/site/founder.webp')}
              srcSet={`${mediaUrl('media/site/founder-800.webp')} 800w, ${mediaUrl('media/site/founder.webp')} 1281w`}
              sizes="(max-width: 860px) 100vw, 40vw"
              alt={founder.name ? `${founder.name}, ${founder.role} of Jay Studios` : `The ${founder.role.toLowerCase()} of Jay Studios`}
              width="1281"
              height="1600"
            />
            <figcaption>
              {founder.name && <strong>{founder.name}</strong>}
              <span>{founder.role}</span>
            </figcaption>
          </figure>

          <div className="about-story-text">
            <h2>Every brand has a story worth telling.</h2>
            <p>Jay Studios helps brands, businesses and individuals tell that story through design, motion graphics, photography, videography and production, all under one roof.</p>
            <p>From a first logo to a full event package, every project gets the same care: understand the goal, create something original, refine every detail, and deliver work that gets noticed.</p>
            <dl className="about-aims">
              <div>
                <dt>Mission</dt>
                <dd>To turn ideas into visual experiences that inspire, engage and drive results for every brand we work with.</dd>
              </div>
              <div>
                <dt>Vision</dt>
                <dd>To be a leading creative multimedia studio in Nigeria, known for excellence and meaningful brand storytelling.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="about-stills" aria-label="Recent work">
        <div className="container about-stills-grid">
          {stills.map((s) => (
            <Link key={s.slug} to={`/portfolio/${s.slug}`} className="about-still">
              <img src={mediaUrl(s.src)} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
            </Link>
          ))}
        </div>
      </section>

      <section className="about-process">
        <div className="container">
          <h2>How we work</h2>
          <ol className="about-steps">
            {processSteps.map((step) => (
              <li key={step.title}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

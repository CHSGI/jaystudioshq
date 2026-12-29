import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ProjectCard from '../components/ProjectCard';
import { services } from '../data/site';
import { getProject, projects } from '../data/projects';

// Production has no portfolio category: show the projects that were full productions.
const productionWork = ['mid-year-praise-2026', 'chsg-videography', 'chsg-motion']; // TODO confirm with client

const relatedFor = (id) =>
  id === 'production'
    ? productionWork.map(getProject)
    : projects.filter((p) => p.category === id).slice(0, 3);

export default function Services() {
  return (
    <>
      <PageHero
        title="Services"
        description="Design, motion, photography and video, planned and produced in-house from brief to delivery."
        breadcrumb="Services"
      />

      {services.map((service, i) => {
        const related = relatedFor(service.id);
        return (
          <section key={service.id} id={service.id} className="service-block">
            <div className="container">
              <div className="service-block-head">
                <div>
                  <span className="service-block-num">{String(i + 1).padStart(2, '0')}</span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  <Link to={`/contact?service=${service.id}`} className="text-link">Start a {service.title.toLowerCase()} project →</Link>
                </div>
                <ul className="service-offers">
                  {service.offers.map((offer) => <li key={offer}>{offer}</li>)}
                </ul>
              </div>
              {related.length > 0 && (
                <div className="service-work">
                  {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}

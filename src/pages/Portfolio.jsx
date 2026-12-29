import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ProjectCard from '../components/ProjectCard';
import { categories, projects } from '../data/projects';

// Only categories with at least one project get a filter (Photography waits for content).
const filters = categories.filter((c) => projects.some((p) => p.category === c.id));

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('c');
  const active = filters.some((f) => f.id === requested) ? requested : 'all';
  const shown = active === 'all' ? projects : projects.filter((p) => p.category === active);

  const select = (id) => setParams(id === 'all' ? {} : { c: id }, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHero
        title="Selected work"
        description="Brand identities, motion graphics and video for churches, events, startups and brands."
        breadcrumb="Portfolio"
      />

      <section className="portfolio">
        <div className="container">
          <div className="portfolio-filters" role="group" aria-label="Filter projects">
            {[{ id: 'all', label: 'All' }, ...filters].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className="filter-btn"
                aria-pressed={active === id}
                onClick={() => select(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <h2 className="sr-only">Projects</h2>
          <div className="portfolio-grid">
            {shown.map((project, i) => (
              <ProjectCard key={project.slug} project={project} eager={i < 3} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';

export default function NotFound() {
  return (
    <>
      <PageHero
        title="Page not found"
        description="The page you're looking for doesn't exist or has moved."
        breadcrumb="404"
      />
      <section className="not-found">
        <div className="container">
          <Link to="/portfolio" className="btn btn-primary">View our work</Link>
          <Link to="/" className="btn btn-outline-dark">Back to home</Link>
        </div>
      </section>
    </>
  );
}

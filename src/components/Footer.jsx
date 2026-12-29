import { Link } from 'react-router-dom';
import SocialIcons from './SocialIcons';
import { contact, services } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <p className="eyebrow">Have a project in mind?</p>
          <Link to="/contact" className="footer-cta-title">
            Let&apos;s make something <span>remarkable.</span>
          </Link>
          <a href={`mailto:${contact.email}`} className="footer-email">{contact.email}</a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <img src={`${import.meta.env.BASE_URL}logo-96.webp`} alt="Jay Studios" width="40" height="40" loading="lazy" />
            <p>A creative multimedia studio in Akure, telling brand stories through design, motion, photography and video.</p>
            <SocialIcons />
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map(({ id, title }) => (
                <li key={id}><Link to={`/services#${id}`}>{title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li>{contact.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Jay Studios. All rights reserved.</span>
          <span>
            Built by{' '}
            <a href="https://chsgtech.com" target="_blank" rel="noopener noreferrer">CHSG Technologies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

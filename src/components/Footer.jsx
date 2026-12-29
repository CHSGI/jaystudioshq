import { Link } from 'react-router-dom';
import SocialIcons from './SocialIcons';
import { contact } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Jay Studios" />
            <p>A creative multimedia agency dedicated to helping brands communicate through impactful visuals and strategic content.</p>
            <SocialIcons />
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services#graphic-design">Graphic Design</Link></li>
              <li><Link to="/services#motion-graphics">Motion Graphics</Link></li>
              <li><Link to="/services#photography">Photography</Link></li>
              <li><Link to="/services#videography">Videography</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li>{contact.location}</li>
              <li><Link to="/contact">Get in Touch →</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 Jay Studios. All rights reserved.</span>
          <span>Designed with creativity &amp; strategy.</span>
        </div>
        <p className="footer-credit">
          Built by{' '}
          <a href="https://chsgtech.com" target="_blank" rel="noopener noreferrer">
            CHSG Technologies
          </a>
        </p>
      </div>
    </footer>
  );
}

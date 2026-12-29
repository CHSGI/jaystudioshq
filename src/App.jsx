import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Project from './pages/Project';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const titles = {
  '/': 'Jay Studios | Creative Multimedia Agency',
  '/about': 'About Us | Jay Studios',
  '/services': 'Our Services | Jay Studios',
  '/portfolio': 'Portfolio | Jay Studios',
  '/contact': 'Contact Us | Jay Studios',
};

function TitleSync() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = titles[pathname] || 'Jay Studios';
    // BrowserRouter doesn't scroll to #anchors itself
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <TitleSync />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="portfolio/:slug" element={<Project />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

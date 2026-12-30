// Single source of truth for contact details, social links and services.

export const contact = {
  phone: '+234 812 949 8476',
  phoneHref: 'tel:+2348129498476',
  email: 'info@jaystudioshq.com',
  location: 'Akure, Ondo State, Nigeria',
  // Web3Forms public access key (safe to commit). Register it to info@ at web3forms.com.
  // TODO: paste key; while empty the form shows the email fallback instead of sending.
  web3formsKey: '',
};

export const socials = [
  { id: 'instagram', label: 'Instagram', handle: '@jaystudioshq', href: 'https://www.instagram.com/jaystudioshq' },
  { id: 'facebook', label: 'Facebook', handle: '@jaystudioshq', href: 'https://www.facebook.com/jaystudioshq' },
  { id: 'threads', label: 'Threads', handle: '@jaystudioshq', href: 'https://www.threads.com/@jaystudioshq' },
];

// ids match portfolio categories where one exists (used for /contact?service= and related work)
export const services = [
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Strong brands begin with strong visuals. We create compelling designs that communicate your message clearly and leave a lasting impression.',
    offers: ['Brand Identity Design', 'Logo Design', 'Flyers & Posters', 'Social Media Graphics', 'Brochures & Company Profiles', 'Event Branding Materials', 'Print Design'],
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description: 'Bring your ideas to life through engaging animations and visual storytelling that capture attention and improve audience engagement.',
    offers: ['Promotional Videos', 'Animated Advertisements', 'Social Media Motion Content', 'Explainer Videos', 'Text Animations', 'Brand Intro & Outro Videos'],
  },
  {
    id: 'photography',
    title: 'Photography',
    description: 'Professional photography services that help individuals and businesses showcase their products, services, events, and personalities with confidence.',
    offers: ['Corporate Photography', 'Event Photography', 'Product Photography', 'Portrait Sessions', 'Brand Photography', 'Commercial Photography'],
  },
  {
    id: 'videography',
    title: 'Videography',
    description: 'We create high-quality video content that tells stories, promotes brands, and connects with audiences across multiple platforms.',
    offers: ['Corporate Videos', 'Event Coverage', 'Promotional Videos', 'Documentary Production', 'Interview Sessions', 'Social Media Video Content'],
  },
  {
    id: 'production',
    title: 'Production',
    description: 'From concept development to final delivery, we manage every stage of the production process to ensure outstanding results.',
    offers: ['Pre-Production Planning', 'Script Development', 'Content Direction', 'Video Production', 'Project Coordination', 'Post-Production Services'],
  },
];

import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SocialIcons from '../components/SocialIcons';
import { budgetOptions } from '../data/content';
import { contact, services } from '../data/site';

const serviceOptions = [
  ...services.map(({ id, title }) => ({ value: id, label: title })),
  { value: 'multiple', label: 'Multiple Services' },
];

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [fallbackHref, setFallbackHref] = useState(`mailto:${contact.email}`);
  const requested = useSearchParams()[0].get('service');
  const presetService = serviceOptions.some((o) => o.value === requested) ? requested : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return; // honeypot filled: silently drop

    const body = Object.entries(data)
      .filter(([k, v]) => v && k !== 'botcheck')
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    setFallbackHref(
      `mailto:${contact.email}?subject=${encodeURIComponent(`Project enquiry from ${data.fullname}`)}&body=${encodeURIComponent(body)}`,
    );

    setStatus('sending');
    try {
      if (!contact.web3formsKey) throw new Error('No form key');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: contact.web3formsKey,
          subject: `New project enquiry: ${data.fullname}`,
          from_name: 'jaystudioshq.com',
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHero
        title="Let's Bring Your Vision to Life"
        description="Whether you need graphic design, motion graphics, photography, videography, or production, we're ready to help."
        breadcrumb="Contact"
      />

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <Reveal className="contact-info" animation="fade-left">
              <h2>Get In Touch</h2>
              <p>Tell us about your project, and our team will get back to you as soon as possible.</p>

              <div className="contact-detail">
                <div>
                  <h3>Phone</h3>
                  <a href={contact.phoneHref}>{contact.phone}</a>
                </div>
              </div>

              <div className="contact-detail">
                <div>
                  <h3>Location</h3>
                  <p>{contact.location}</p>
                </div>
              </div>

              <div className="contact-detail">
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>

              <div className="contact-detail">
                <div>
                  <h3>Follow @jaystudioshq</h3>
                  <SocialIcons />
                </div>
              </div>
            </Reveal>

            <Reveal className="contact-form" animation="fade-right">
              <h3>Send Us a Message</h3>
              <p>Have a project in mind? Fill out the form below and let's start the conversation.</p>

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullname">Full Name</label>
                    <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input type="email" id="email" name="email" placeholder="Enter your email address" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" placeholder="Enter your phone number" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company / Brand Name</label>
                    <input type="text" id="company" name="company" placeholder="Optional" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="service">Service Required</label>
                    <select id="service" name="service" defaultValue={presetService} required>
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="budget">Project Budget</label>
                    <select id="budget" name="budget" defaultValue="">
                      <option value="" disabled>Select budget range</option>
                      {budgetOptions.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="details">Project Details</label>
                  <textarea
                    id="details"
                    name="details"
                    placeholder="Tell us about your project, goals, timeline, and any specific requirements."
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="start-date">Preferred Start Date</label>
                  <input type="date" id="start-date" name="start-date" />
                </div>

                {/* Honeypot: hidden from people, bots tick it */}
                <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                <button type="submit" className="btn btn-primary form-submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>

                <p className={`form-status is-${status}`} role="status">
                  {status === 'sent' && 'Thanks, your message is on its way.'}
                  {status === 'error' && (
                    <>
                      That didn't send. Please <a href={fallbackHref}>email us your message</a> instead, or call{' '}
                      <a href={contact.phoneHref}>{contact.phone}</a>.
                    </>
                  )}
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

    </>
  );
}

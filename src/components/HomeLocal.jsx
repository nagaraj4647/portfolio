import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, ShoppingBag, CalendarDays, Code2 } from 'lucide-react';

const services = [
  { icon: Globe, title: 'Business websites', copy: 'Show your services, photos, opening hours and contact details in a mobile-friendly website.' },
  { icon: ShoppingBag, title: 'E-commerce websites', copy: 'Let customers browse your products and place orders online.' },
  { icon: CalendarDays, title: 'Booking systems', copy: 'Make appointments and enquiries easier with a booking website built for your business.' },
  { icon: Code2, title: 'Apps & custom software', copy: 'Web apps, mobile app development and software for your business workflow.' },
];

const localFaqs = [
  { question: 'Who builds websites for businesses in Rameswaram?', answer: "mj devx is Nagarajan M's web-development brand based in Rameswaram. Services include business websites, online stores, booking systems and custom web applications." },
  { question: 'Does mj devx work with businesses in Ramanathapuram?', answer: 'Yes. mj devx works with businesses in Rameswaram and Ramanathapuram, both online and in person. Use the contact page to discuss your location and project.' },
  { question: 'Can I see examples before discussing a website?', answer: 'Yes. The projects page includes the Sri Balaji Tailoring website and booking portal, plus clearly labelled demo projects.' },
  { question: 'How do I ask about a website or booking system?', answer: 'Open the contact page and share your name, email and project needs. The contact form opens WhatsApp with your message so you can review it before sending.' },
];

export default function HomeLocal() {
  return (
    <>
      <section id="rameswaram-services" className="ds-section" aria-labelledby="local-services-title">
        <div className="container">
          <div className="ds-section-head">
            <div>
              <p className="ds-eyebrow">mj devx &middot; Rameswaram</p>
              <h1 id="local-services-title" className="ds-h2">
                Web developer and website designer in Rameswaram
              </h1>
            </div>
            <Link to="/contact" className="ds-textlink">
              Discuss your website <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <p className="ds-lede" style={{ marginTop: 0 }}>
            mj devx builds responsive business websites, e-commerce stores, booking systems and
            custom web applications for businesses in Rameswaram and Ramanathapuram.
          </p>

          <div className="ds-grid-4" style={{ marginTop: 36 }}>
            {services.map(({ icon: Icon, title, copy }) => (
              <article className="ds-cell" key={title}>
                <Icon size={22} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>

          <div className="ds-band">
            <div>
              <h3>See what I&rsquo;ve built</h3>
              <p>
                Explore the Sri Balaji Tailoring website and booking portal in my portfolio,
                alongside clearly labelled demo projects. Let&rsquo;s talk about what your
                business needs.
              </p>
            </div>
            <div className="ds-band-actions">
              <Link to="/projects" className="ds-pill ds-pill--solid">
                View work <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="ds-pill">Discuss your website</Link>
            </div>
          </div>

          <div id="ramanathapuram-services" className="ds-band">
            <div>
              <p className="ds-eyebrow">mj devx &middot; Ramanathapuram</p>
              <h3 style={{ marginTop: 10 }}>Web developer in Ramanathapuram</h3>
              <p>
                Need a website for your Ramanathapuram business? mj devx builds mobile-friendly
                business websites, online stores, booking systems and custom web applications.
                Share your services, products and website goals to discuss the right setup for
                your business.
              </p>
            </div>
            <div className="ds-band-actions">
              <Link to="/projects" className="ds-pill">Explore projects</Link>
              <Link to="/contact" className="ds-pill ds-pill--solid">Discuss your project</Link>
            </div>
          </div>
        </div>
      </section>

      <LocalFAQ />
    </>
  );
}

function LocalFAQ() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://mjdevx.vercel.app/#website-faq',
    mainEntity: localFaqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <section id="website-faq" className="ds-section" aria-labelledby="website-faq-title">
      <div className="container">
        <p className="ds-eyebrow">mj devx &middot; Your questions</p>
        <h2 id="website-faq-title" className="ds-h2">Website questions, answered</h2>

        <div className="ds-faq" style={{ marginTop: 28 }}>
          {localFaqs.map(({ question, answer }) => (
            <article key={question} className="ds-faq-item">
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>

        <Link to="/contact" className="ds-textlink" style={{ marginTop: 28 }}>
          Discuss your website <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\u003c') }}
      />
    </section>
  );
}

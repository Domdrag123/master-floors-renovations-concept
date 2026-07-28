/* eslint-disable @next/next/no-img-element */

const assetPrefix = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? "";

const services = [
  { number: "01", title: "Floor Installation", copy: "Hardwood, laminate, luxury vinyl, and tile installed with precise preparation and a clean, lasting finish.", image: "/images/master/hero-flooring.jpg" },
  { number: "02", title: "Interior Painting", copy: "Careful prep, crisp edges, and consistent coverage that gives rooms a complete, professional refresh.", image: "/images/master/painting.jpg" },
  { number: "03", title: "Carpet Installation", copy: "Comfortable new carpet selected for your space, professionally fitted, and finished with attention to every transition.", image: "/images/master/carpet.jpg" },
  { number: "04", title: "Cabinet Refinishing", copy: "A practical kitchen or bathroom transformation that renews existing cabinetry without a full replacement.", image: "/images/master/cabinet.jpg" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Master Floors & Renovations",
  url: "https://www.masterfloorsrenovations.ca/",
  telephone: "+1-403-988-7453",
  areaServed: ["Calgary", "Airdrie", "Cochrane", "Chestermere", "Okotoks"],
  description: "Family-owned flooring, painting, carpet installation, and cabinet refinishing services in Calgary, Alberta.",
  priceRange: "$$",
};

export default function Home() {
  const imagePath = (path: string) => `${assetPrefix}${path}`;
  const contactUrl = "https://www.masterfloorsrenovations.ca/contact";

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="preview-bar">
        <span>Website concept preview</span>
        <span>Prepared for Master Floors & Renovations</span>
      </div>

      <header className="site-header" id="top">
        <a className="brand" href="#top" aria-label="Master Floors and Renovations home">
          <strong>MASTER</strong>
          <span>FLOORS &amp; RENOVATIONS</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#about">Why Master</a>
          <a href="#process">Process</a>
          <a href="#areas">Service area</a>
        </nav>
        <a className="button button-dark header-cta" href={contactUrl}>Get a free quote</a>
      </header>

      <section className="hero">
        <img className="hero-image" src={imagePath("/images/master/hero-flooring.jpg")} alt="Modern Calgary kitchen with professionally finished flooring and cabinetry" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow eyebrow-light">Calgary Flooring &amp; Interior Renovations</p>
          <h1>Better floors.<br />Beautiful finishes.<br />A home you love.</h1>
          <p className="hero-copy">Family-owned craftsmanship for flooring, painting, carpet, and cabinet refinishing across Calgary and surrounding communities.</p>
          <div className="hero-actions">
            <a className="button button-accent" href={contactUrl}>Request a free quote</a>
            <a className="text-link" href="tel:+14039887453">Call 403-988-7453</a>
          </div>
        </div>
        <div className="hero-proof" aria-label="Company highlights">
          <div><strong>30+</strong><span>Years of experience</span></div>
          <div><strong>Family</strong><span>Owned &amp; operated</span></div>
          <div><strong>Calgary</strong><span>Local service &amp; accountability</span></div>
        </div>
      </section>

      <section className="intro section-shell" id="about">
        <div>
          <p className="eyebrow">Built Around Your Home</p>
          <h2>Reliable trades. Clear communication. Quality you can see.</h2>
        </div>
        <div className="intro-copy">
          <p>For more than 30 years, Master Floors &amp; Renovations has helped Calgary homeowners improve their spaces with thoughtful planning and dependable workmanship.</p>
          <p>From the first conversation to the final walkthrough, every project receives focused attention, honest guidance, and a finish built to last.</p>
          <div className="trust-tags"><span>Licensed</span><span>Bonded</span><span>Insured</span></div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-shell section-heading">
          <div><p className="eyebrow">Calgary Renovation Services</p><h2>Focused expertise for the rooms you use every day.</h2></div>
          <p>Each service receives its own clear path to a quote, helping homeowners find exactly what they need and helping search engines understand the work.</p>
        </div>
        <div className="service-grid section-shell">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-image"><img src={imagePath(service.image)} alt={`${service.title} service in Calgary`} /></div>
              <div className="service-body"><span>{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><a href={contactUrl}>Request a quote <b>→</b></a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="feature">
        <div className="feature-image"><img src={imagePath("/images/master/cabinet.jpg")} alt="Tradesperson carefully refinishing a cabinet door" /></div>
        <div className="feature-content">
          <p className="eyebrow eyebrow-light">The Master Difference</p>
          <h2>Small enough to care. Experienced enough to deliver.</h2>
          <div className="feature-points">
            <article><span>01</span><div><h3>One focused local team</h3><p>Personalized service without the handoffs and uncertainty of a large operation.</p></div></article>
            <article><span>02</span><div><h3>Careful preparation</h3><p>Good finishes begin with the details most people never see.</p></div></article>
            <article><span>03</span><div><h3>Trusted local trades</h3><p>Reliable professionals who share the same commitment to quality and respect for your home.</p></div></article>
          </div>
        </div>
      </section>

      <section className="process" id="process">
        <div className="section-shell section-heading compact-heading"><p className="eyebrow">A Straightforward Process</p><h2>From idea to finished space.</h2></div>
        <div className="process-grid section-shell">
          <article><span>1</span><h3>Tell us about the project</h3><p>Share the room, service, and result you have in mind.</p></article>
          <article><span>2</span><h3>Meet and measure</h3><p>Review the space, materials, priorities, and project details.</p></article>
          <article><span>3</span><h3>Receive your quote</h3><p>Get a clear scope and pricing before the work begins.</p></article>
          <article><span>4</span><h3>Enjoy the transformation</h3><p>See your project completed with care and a clean finish.</p></article>
        </div>
      </section>

      <section className="testimonial">
        <div className="section-shell testimonial-grid">
          <p className="eyebrow">Why Homeowners Choose Master</p>
          <blockquote>“More than a renovation. It is the confidence of knowing your home is being handled properly.”</blockquote>
          <p className="testimonial-note">A clearer trust message, backed by real project reviews and completed-work photography in the full build.</p>
        </div>
      </section>

      <section className="areas" id="areas">
        <div className="section-shell areas-grid">
          <div><p className="eyebrow">Service Area</p><h2>Serving Calgary and nearby communities.</h2><p>Local flooring and interior renovation services for homeowners throughout the Calgary region.</p></div>
          <div className="area-list"><span>Calgary</span><span>Airdrie</span><span>Cochrane</span><span>Chestermere</span><span>Okotoks</span><span>Surrounding areas</span></div>
        </div>
      </section>

      <section className="faq">
        <div className="section-shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>Start with the right information.</h2></div>
          <div>
            <details><summary>What types of flooring do you install?</summary><p>Master Floors &amp; Renovations works with hardwood, laminate, luxury vinyl, carpet, and tile options suited to your style, space, and budget.</p></details>
            <details><summary>Can you update cabinets without replacing them?</summary><p>Yes. Cabinet refinishing can transform the appearance of a kitchen or bathroom while preserving the existing cabinet boxes.</p></details>
            <details><summary>How do I request a quote?</summary><p>Call 403-988-7453 or use the quote form to share your project details and arrange the next step.</p></details>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="section-shell contact-grid">
          <div><p className="eyebrow eyebrow-light">Your Project Starts Here</p><h2>Ready to improve your space?</h2><p>Tell Master Floors &amp; Renovations what you are planning and receive a clear next step.</p></div>
          <div className="contact-actions"><a className="button button-white" href={contactUrl}>Get a free quote</a><a className="button button-outline-light" href="tel:+14039887453">403-988-7453</a></div>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-grid">
          <div className="footer-brand"><strong>MASTER</strong><span>FLOORS &amp; RENOVATIONS</span></div>
          <div><strong>Calgary, Alberta</strong><span>Flooring, painting &amp; interior renovations</span></div>
          <div><a href="tel:+14039887453">403-988-7453</a><a href={contactUrl}>Request a quote</a></div>
          <p>Concept website prepared for Master Floors &amp; Renovations.</p>
        </div>
      </footer>
    </main>
  );
}

import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type Company = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  focus: string[];
  color: string;
  initial: string;
};

const companies: Company[] = [
  {
    slug: "fieldwork",
    name: "Fieldwork",
    category: "Land & climate",
    summary: "Practical land stewardship for a changing climate.",
    description:
      "Fieldwork works with landowners and local partners on the long, practical work of caring for land. Its focus is on healthier soil, resilient farms, and landscapes that can support both people and nature.",
    focus: ["Soil health", "Regenerative farming", "Habitat restoration"],
    color: "moss",
    initial: "F",
  },
  {
    slug: "common-thread",
    name: "Common Thread",
    category: "People & work",
    summary: "Helping organisations make work work better.",
    description:
      "Common Thread helps teams make thoughtful changes to how they work together. It brings practical advice on leadership, team habits, and workplace culture to organisations ready to do things differently.",
    focus: ["Leadership practice", "Team development", "Workplace culture"],
    color: "clay",
    initial: "C",
  },
  {
    slug: "goodform",
    name: "Goodform",
    category: "Design & making",
    summary: "Well-made everyday objects, designed to last.",
    description:
      "Goodform is a product and design studio interested in the useful things we live with every day. It works with makers to create considered products, choosing materials and methods with their full life in mind.",
    focus: ["Product design", "Responsible materials", "Small-batch making"],
    color: "ochre",
    initial: "G",
  },
  {
    slug: "open-current",
    name: "Open Current",
    category: "Energy",
    summary: "Making local clean-energy projects easier to deliver.",
    description:
      "Open Current supports the development of community-scale energy projects. It helps bring local partners, project expertise, and long-term thinking together around practical energy infrastructure.",
    focus: ["Community energy", "Project development", "Local partnerships"],
    color: "slate",
    initial: "O",
  },
];

const emailAddress = "hello@northstarholdings.co";

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13m-5-5 5 5-5 5" />
    </svg>
  );
}

function Brand({ onClick }: { onClick: () => void }) {
  return (
    <button className="brand" onClick={onClick} aria-label="Northstar Holdings home">
      <span className="brand-symbol" aria-hidden="true">N</span>
      <span className="brand-name">NORTHSTAR<span>HOLDINGS</span></span>
    </button>
  );
}

function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading Northstar Holdings">
      <span className="loader-wordmark">NORTHSTAR <span>HOLDINGS</span></span>
      <span className="loader-rule"><span /></span>
    </div>
  );
}

function Header({ page }: { page: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => setMenuOpen(false), [page]);
  const goHome = () => {
    window.location.hash = "/";
    closeMenu();
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onClick={goHome} />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className={`menu-icon ${menuOpen ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a className={page === "portfolio" || page === "company" ? "is-active" : ""} href="#/portfolio" onClick={closeMenu}>Portfolio</a>
          <a className={page === "about" ? "is-active" : ""} href="#/about" onClick={closeMenu}>About</a>
          <a className={`nav-contact ${page === "contact" ? "is-active" : ""}`} href="#/contact" onClick={closeMenu}>Contact <ArrowIcon diagonal /></a>
        </nav>
      </div>
    </header>
  );
}

function Footer({ goHome }: { goHome: () => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Brand onClick={goHome} />
        <nav aria-label="Footer navigation">
          <a href="#/portfolio">Portfolio</a>
          <a href="#/about">About</a>
          <a href="#/contact">Contact</a>
        </nav>
        <a className="footer-email" href={`mailto:${emailAddress}`}>{emailAddress} <ArrowIcon diagonal /></a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Northstar Holdings</span>
        <span>Illustrative portfolio — company names and details are examples.</span>
        <a href="#/">Back to top ↑</a>
      </div>
    </footer>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow"><span aria-hidden="true" />{children}</div>;
}

function CompanyRow({ company, number }: { company: Company; number: number }) {
  return (
    <a className="company-row" href={`#/company/${company.slug}`}>
      <span className="row-number">0{number + 1}</span>
      <span className={`company-monogram ${company.color}`} aria-hidden="true">{company.initial}</span>
      <span className="row-company">
        <span className="row-category">{company.category}</span>
        <span className="row-name">{company.name}</span>
        <span className="row-summary">{company.summary}</span>
      </span>
      <span className="row-arrow" aria-label={`View ${company.name}`}><ArrowIcon diagonal /></span>
    </a>
  );
}

function LandscapeDrawing() {
  return (
    <svg className="landscape-drawing" viewBox="0 0 640 470" role="img" aria-labelledby="landscape-title">
      <title id="landscape-title">Illustrated landscape with fields, a low sun, and distant hills</title>
      <rect width="640" height="470" fill="#d9d8c8" />
      <circle cx="455" cy="127" r="52" fill="#c47b50" />
      <path d="M0 279 102 215l99 45 97-101 117 96 87-59 138 88v186H0Z" fill="#69775f" />
      <path d="M0 334 121 278l116 49 116-62 100 59 91-35 96 45v136H0Z" fill="#394c3e" />
      <path d="M0 385c94-43 175-42 257-12s164 32 232-4 108-39 151-29v130H0Z" fill="#293d34" />
      <path d="M24 470c97-49 177-65 253-63M222 470c75-63 153-90 237-91m-44 91c63-46 134-61 212-51M37 424c77-41 136-53 202-48m-77 94c56-37 111-53 176-59" fill="none" stroke="#b1ae8d" strokeWidth="2" opacity=".8" />
      <path d="M0 310c119-37 204-36 302-1m97 26c88-29 160-30 241-10M45 361c86-28 168-27 252 1" fill="none" stroke="#d4c7a2" strokeWidth="1.5" opacity=".58" />
      <path d="M78 260v-35m-10 35 10-17 10 17m65 5v-45m-12 45 12-21 12 21" fill="none" stroke="#354a3c" strokeWidth="3" />
      <rect y="0" width="640" height="470" fill="none" stroke="#f5f4ed" strokeWidth="14" />
    </svg>
  );
}

function HomePage() {
  return (
    <main>
      <section className="home-hero page-width">
        <div className="home-hero-copy">
          <Eyebrow>AN INDEPENDENT HOLDING COMPANY</Eyebrow>
          <h1>Built for<br />the <em>long view.</em></h1>
          <p>We bring a small group of independent businesses together, backing the people who run them and giving each room to do its best work.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#/portfolio">Explore the portfolio <ArrowIcon /></a>
            <a className="quiet-link" href="#/about">How we work <ArrowIcon /></a>
          </div>
        </div>
        <div className="hero-visual">
          <LandscapeDrawing />
          <div className="visual-caption">
            <span>01 — PATIENT OWNERSHIP</span>
            <span>AN ILLUSTRATIVE LANDSCAPE</span>
          </div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>04</span></div>
      </section>

      <section className="home-intro">
        <div className="page-width intro-inner">
          <span className="intro-label">WHAT WE DO</span>
          <p>We’re not here to make every business the same. We’re here to help good businesses stay good — and get better at what they do.</p>
          <a className="text-link" href="#/about">A little more about Northstar <ArrowIcon /></a>
        </div>
      </section>

      <section className="home-portfolio page-width">
        <div className="section-top">
          <div>
            <Eyebrow>THE PORTFOLIO</Eyebrow>
            <h2>Independent companies.<br /><em>Common ground.</em></h2>
          </div>
          <a className="quiet-link" href="#/portfolio">View all companies <ArrowIcon /></a>
        </div>
        <div className="company-list">
          {companies.map((company, index) => <CompanyRow company={company} number={index} key={company.slug} />)}
        </div>
        <p className="sample-note">The companies shown are illustrative examples, not representations of actual holdings.</p>
      </section>

      <section className="home-belief">
        <div className="page-width belief-inner">
          <span className="belief-index">OUR APPROACH / 01</span>
          <h2>Back the people.<br /><em>Respect the work.</em></h2>
          <div className="belief-description">
            <p>Our role is to be useful: steady ownership, clear decisions, and practical support when a company asks for it.</p>
            <a className="text-link" href="#/about">Read our principles <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="closing-cta page-width">
        <Eyebrow>GOOD CONVERSATIONS START SOMEWHERE</Eyebrow>
        <div className="closing-row">
          <h2>Have a reason<br />to <em>talk?</em></h2>
          <a className="button button-outline" href="#/contact">Get in touch <ArrowIcon /></a>
        </div>
      </section>
    </main>
  );
}

function PortfolioPage() {
  const categories = ["All", ...new Set(companies.map((company) => company.category))];
  const [filter, setFilter] = useState("All");
  const filteredCompanies = filter === "All"
    ? companies
    : companies.filter((company) => company.category === filter);

  return (
    <main className="inner-page">
      <section className="page-intro page-width">
        <Eyebrow>OUR PORTFOLIO / {String(companies.length).padStart(2, "0")} BUSINESSES</Eyebrow>
        <h1>Different work.<br /><em>Shared standards.</em></h1>
        <p>Each company has its own team, customers, and way of working. Browse the sample portfolio by area of focus.</p>
      </section>
      <section className="portfolio-content page-width">
        <div className="filter-bar" aria-label="Filter companies by area">
          <span>SHOW</span>
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={filter === category ? "filter-active" : ""}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="company-list portfolio-list">
          {filteredCompanies.map((company) => (
            <CompanyRow company={company} number={companies.indexOf(company)} key={company.slug} />
          ))}
        </div>
        <p className="sample-note">These fictional company profiles are examples only. Replace them with your subsidiaries’ details.</p>
      </section>
      <section className="portfolio-note">
        <div className="page-width portfolio-note-inner">
          <span>01 / HOW WE THINK ABOUT OWNERSHIP</span>
          <p>Good ownership looks different from one business to another. <a href="#/about">Here’s how we approach it <ArrowIcon /></a></p>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  const principles = [
    {
      number: "01",
      title: "Long-term by default",
      text: "We think in years, not quarters. That gives leaders room to make sound decisions and build businesses with staying power.",
    },
    {
      number: "02",
      title: "Independent where it counts",
      text: "Each company keeps its own identity and day-to-day leadership. Shared support should make the work easier, not add another layer.",
    },
    {
      number: "03",
      title: "Practical, not prescriptive",
      text: "We listen first, then bring the right help to the right problem — whether that’s a useful introduction, a second opinion, or hands-on support.",
    },
  ];

  return (
    <main className="inner-page">
      <section className="page-intro page-width about-intro">
        <Eyebrow>ABOUT NORTHSTAR</Eyebrow>
        <h1>Ownership with<br /><em>a longer view.</em></h1>
        <p>Northstar is a holding-company concept built around a simple idea: businesses do better work when they have steady ownership and room to lead.</p>
      </section>
      <section className="about-statement">
        <div className="page-width statement-grid">
          <span>OUR ROLE</span>
          <p>We bring together businesses with distinct strengths and help them stay focused on the people they serve. We’re a partner behind the scenes — not a template every company has to fit.</p>
        </div>
      </section>
      <section className="principles page-width">
        <div className="principles-heading">
          <Eyebrow>HOW WE WORK</Eyebrow>
          <h2>Three things<br />we come back to.</h2>
        </div>
        <div className="principle-list">
          {principles.map((principle) => (
            <article className="principle" key={principle.number}>
              <span>{principle.number}</span>
              <div><h3>{principle.title}</h3><p>{principle.text}</p></div>
              <span className="principle-mark" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>
      <section className="about-bottom">
        <div className="page-width about-bottom-inner">
          <span>LOOKING FOR THE COMPANIES?</span>
          <a className="text-link" href="#/portfolio">Visit the portfolio <ArrowIcon /></a>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const organisation = String(form.get("organisation") ?? "").trim();
    const topic = String(form.get("topic") ?? "General enquiry");
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n${name}\n${email}${organisation ? `\n${organisation}` : ""}`,
    );

    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <main className="inner-page contact-page">
      <section className="page-intro page-width">
        <Eyebrow>CONTACT</Eyebrow>
        <h1>Start with<br /><em>a conversation.</em></h1>
        <p>For partnership enquiries, ideas, or a simple introduction, send us a note.</p>
      </section>
      <section className="contact-content page-width">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <h2>Write to us</h2>
            <span>All fields marked * are required.</span>
          </div>
          <label>
            Your name *
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email address *
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Organisation
            <input name="organisation" autoComplete="organization" />
          </label>
          <label>
            What’s this about?
            <select name="topic" defaultValue="General enquiry">
              <option>General enquiry</option>
              <option>Business partnership</option>
              <option>Investment opportunity</option>
              <option>Press enquiry</option>
            </select>
          </label>
          <label className="message-field">
            Your message *
            <textarea name="message" rows={5} required />
          </label>
          <div className="form-submit-row">
            <button className="button button-dark" type="submit">Open email draft <ArrowIcon diagonal /></button>
            <span>This form opens your email app; it doesn’t store or send your message.</span>
          </div>
          {submitted && <p className="form-status" role="status">Your email app should open with a draft addressed to {emailAddress}.</p>}
        </form>
        <aside className="contact-aside">
          <span>OR EMAIL US DIRECTLY</span>
          <a href={`mailto:${emailAddress}`}>{emailAddress} <ArrowIcon diagonal /></a>
          <p>The portfolio shown on this site is illustrative. Company names and descriptions are examples to be replaced with your real subsidiaries.</p>
        </aside>
      </section>
    </main>
  );
}

function CompanyPage({ company }: { company: Company }) {
  const companyIndex = companies.indexOf(company);
  const previous = companies[(companyIndex - 1 + companies.length) % companies.length];
  const next = companies[(companyIndex + 1) % companies.length];

  return (
    <main className="company-page">
      <div className={`company-banner ${company.color}`}>
        <div className="page-width company-banner-inner">
          <div className="company-banner-copy">
            <a className="back-link" href="#/portfolio">← Back to portfolio</a>
            <Eyebrow>{company.category.toUpperCase()}</Eyebrow>
            <h1>{company.name}<span>.</span></h1>
            <p>{company.summary}</p>
          </div>
          <div className="company-banner-mark" aria-hidden="true">{company.initial}</div>
          <span className="banner-caption">AN ILLUSTRATIVE COMPANY PROFILE / 0{companyIndex + 1}</span>
        </div>
      </div>
      <section className="company-detail page-width">
        <div className="detail-label">
          <Eyebrow>AT A GLANCE</Eyebrow>
          <span>PROFILE / 0{companyIndex + 1}</span>
        </div>
        <div className="detail-copy">
          <h2>What {company.name} does</h2>
          <p>{company.description}</p>
          <h3>Areas of focus</h3>
          <ul className="focus-list">
            {company.focus.map((item) => <li key={item}>{item}<span aria-hidden="true">↗</span></li>)}
          </ul>
        </div>
      </section>
      <section className="company-navigation">
        <div className="page-width company-navigation-inner">
          <a href={`#/company/${previous.slug}`}><span>← PREVIOUS</span><strong>{previous.name}</strong></a>
          <a href={`#/company/${next.slug}`}><span>NEXT →</span><strong>{next.name}</strong></a>
        </div>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="not-found page-width">
      <Eyebrow>PAGE NOT FOUND</Eyebrow>
      <h1>That page<br /><em>isn’t here.</em></h1>
      <a className="button button-dark" href="#/">Back to the homepage <ArrowIcon /></a>
    </main>
  );
}

function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem("northstar-visited"));
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", syncHash);
    if (loading) {
      const timer = window.setTimeout(() => {
        sessionStorage.setItem("northstar-visited", "true");
        setLoading(false);
      }, 650);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("hashchange", syncHash);
      };
    }
    return () => window.removeEventListener("hashchange", syncHash);
  }, [loading]);

  const path = hash.replace(/^#\/?/, "");
  const [page, slug] = path.split("/");
  const activeCompany = page === "company"
    ? companies.find((company) => company.slug === slug)
    : undefined;
  const pageName = activeCompany ? "company" : page || "home";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, slug]);

  const goHome = () => { window.location.hash = "/"; };

  return (
    <>
      {loading && <Loader />}
      <div className={`site-shell ${loading ? "site-hidden" : "site-visible"}`}>
        <Header page={pageName} />
        {pageName === "home" && <HomePage />}
        {page === "portfolio" && <PortfolioPage />}
        {page === "about" && <AboutPage />}
        {page === "contact" && <ContactPage />}
        {activeCompany && <CompanyPage company={activeCompany} />}
        {pageName !== "home" && page !== "portfolio" && page !== "about" && page !== "contact" && !activeCompany && <NotFoundPage />}
        <Footer goHome={goHome} />
      </div>
    </>
  );
}

export default App;

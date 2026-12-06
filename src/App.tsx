import { useEffect, useState } from "react";

type Company = {
  name: string;
  category: string;
  summary: string;
  detail: string;
  color: string;
  mark: string;
  since: string;
  focus: string[];
  metric: string;
  metricLabel: string;
};

const companies: Company[] = [
  {
    name: "Fieldwork",
    category: "Climate & land",
    summary: "Restoring the places that sustain us.",
    detail:
      "Fieldwork partners with landowners and local communities to restore thriving landscapes. Its team pairs thoughtful stewardship with practical tools to help natural systems flourish for generations.",
    color: "sage",
    mark: "F",
    since: "2018",
    focus: ["Regenerative agriculture", "Habitat restoration", "Land stewardship"],
    metric: "12k",
    metricLabel: "acres in active restoration",
  },
  {
    name: "Common Thread",
    category: "People & culture",
    summary: "Making room for better ways to work.",
    detail:
      "Common Thread helps purpose-led teams build healthier, more human workplaces. From leadership practice to everyday rituals, it turns good intentions into lasting culture.",
    color: "clay",
    mark: "C",
    since: "2020",
    focus: ["Leadership development", "Team culture", "Workplace design"],
    metric: "46",
    metricLabel: "teams growing together",
  },
  {
    name: "Goodform",
    category: "Design & objects",
    summary: "Useful things, made to stay useful.",
    detail:
      "Goodform is a product studio creating considered objects for everyday life. It brings makers, materials, and modern manufacturing together to make less, and make it better.",
    color: "ochre",
    mark: "G",
    since: "2016",
    focus: ["Circular product design", "Responsible materials", "Local making"],
    metric: "84%",
    metricLabel: "recycled material in new collections",
  },
  {
    name: "Open Current",
    category: "Energy & infrastructure",
    summary: "A more open path to clean energy.",
    detail:
      "Open Current makes community-scale clean energy easier to understand and access. It connects local projects with the people and organisations ready to power what comes next.",
    color: "blue",
    mark: "O",
    since: "2022",
    focus: ["Community energy", "Project development", "Energy access"],
    metric: "8.5MW",
    metricLabel: "community energy in development",
  },
];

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
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">northstar<span>holdings</span></span>
    </button>
  );
}

function Loader() {
  return (
    <div className="loader" aria-label="Loading Northstar Holdings">
      <div className="loader-brand">
        <span className="brand-mark loader-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span>northstar</span>
      </div>
      <div className="loader-track"><span /></div>
      <span className="loader-caption">A collective of independent companies</span>
    </div>
  );
}

function Header({ goHome, active }: { goHome: () => void; active: string }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onClick={goHome} />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#companies" className={active === "home" ? "" : "nav-muted"}>Our companies</a>
          <a href="#about">Our approach</a>
        </nav>
        <a className="header-contact" href="mailto:hello@northstarholdings.co">
          Get in touch <ArrowIcon diagonal />
        </a>
      </div>
    </header>
  );
}

function CompanyCard({ company, index }: { company: Company; index: number }) {
  return (
    <a className={`company-card ${company.color}`} href={`#company/${company.name.toLowerCase().replace(/ /g, "-")}`}>
      <div className="card-topline">
        <span className="company-category">{company.category}</span>
        <span className="card-arrow"><ArrowIcon diagonal /></span>
      </div>
      <div className="company-symbol" aria-hidden="true">{company.mark}</div>
      <div className="card-bottom">
        <div>
          <h3>{company.name}</h3>
          <p>{company.summary}</p>
        </div>
        <span className="card-index">0{index + 1}</span>
      </div>
    </a>
  );
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> INDEPENDENT BY NATURE. BETTER TOGETHER.</div>
          <h1>Good things<br />grow <em>together.</em></h1>
          <p className="hero-description">
            We bring together independent companies with a shared belief: the future is something we build, together.
          </p>
          <a className="button button-dark" href="#companies">
            Meet our companies <ArrowIcon />
          </a>
          <div className="hero-footnote">
            <span className="footnote-line" />
            <span>A collective of people, ideas<br />and businesses moving forward.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of connected forms">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-disc disc-back" />
          <div className="art-disc disc-front" />
          <div className="art-stem" />
          <span className="art-caption">01 — A shared direction</span>
          <span className="art-coordinate">EST. WITH INTENTION</span>
        </div>
        <span className="hero-side-note">A LITTLE MORE HUMAN, BY DESIGN</span>
      </section>

      <section className="intro-strip" id="about">
        <p>One holding company.<br /><span>Many ways to make a difference.</span></p>
        <div className="intro-detail">
          <span className="intro-number">01 / 04</span>
          <p>We give good companies the room, resources, and relationships to do their best work — on their own terms.</p>
        </div>
        <a href="#companies" className="round-link" aria-label="Explore our companies"><ArrowIcon /></a>
      </section>

      <section className="companies-section" id="companies">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> THE NORTHSTAR COLLECTIVE</div>
            <h2>Different paths.<br /><em>Shared purpose.</em></h2>
          </div>
          <p>Each of our companies has its own point of view. Together, they’re building a more thoughtful kind of future.</p>
        </div>
        <div className="company-grid">
          {companies.map((company, index) => (
            <CompanyCard key={company.name} company={company} index={index} />
          ))}
        </div>
        <div className="companies-footer">
          <span>FOUR COMPANIES, ONE COLLECTIVE</span>
          <a href="#approach">Discover what connects us <ArrowIcon /></a>
        </div>
      </section>

      <section className="belief-section">
        <div className="belief-art">
          <div className="belief-ring ring-a" /><div className="belief-ring ring-b" />
          <div className="belief-core">n<span>✳</span></div>
          <span>OUR NORTH STAR</span>
        </div>
        <div className="belief-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> WHAT WE BELIEVE</div>
          <h2>Make space<br />for <em>better.</em></h2>
          <p>We don’t believe in one-size-fits-all answers. We believe in people with the freedom to think differently, the support to go further, and the patience to do it right.</p>
          <a className="text-link" href="#approach">A little more about us <ArrowIcon /></a>
        </div>
      </section>

      <section className="cta-section" id="approach">
        <div className="cta-stamp">GOOD<br />THINGS<br /><span>GROW</span></div>
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> LET’S START A CONVERSATION</div>
          <h2>Have something<br />good in <em>mind?</em></h2>
        </div>
        <a className="round-link cta-link" href="mailto:hello@northstarholdings.co" aria-label="Email Northstar Holdings"><ArrowIcon diagonal /></a>
        <p>We’re always up for meeting people who see the world a little differently.</p>
      </section>

      <footer className="site-footer">
        <Brand onClick={() => { window.location.hash = ""; }} />
        <span>Independent by nature. Better together.</span>
        <span>© 2025 Northstar Holdings</span>
      </footer>
    </main>
  );
}

function CompanyPage({ company, goHome }: { company: Company; goHome: () => void }) {
  return (
    <main className="company-page">
      <div className={`company-page-hero ${company.color}`}>
        <div className="company-page-copy">
          <a href="#companies" className="back-link"><span>←</span> All companies</a>
          <div className="eyebrow"><span className="eyebrow-dot" /> {company.category.toUpperCase()}</div>
          <h1>{company.name}<span className="company-period">.</span></h1>
          <p>{company.summary}</p>
          <a className="button button-dark" href="#company-story">Get to know {company.name} <ArrowIcon /></a>
        </div>
        <div className="company-page-art">
          <div className="detail-orbit detail-orbit-one" />
          <div className="detail-orbit detail-orbit-two" />
          <div className="detail-shape">{company.mark}</div>
          <span>PART OF THE NORTHSTAR COLLECTIVE</span>
        </div>
      </div>
      <section className="company-story" id="company-story">
        <div className="eyebrow"><span className="eyebrow-dot" /> THE STORY SO FAR</div>
        <h2>A different way<br />to move <em>forward.</em></h2>
        <div className="story-detail">
          <p>{company.detail}</p>
          <div className="story-stat"><strong>{company.metric}</strong><span>{company.metricLabel}</span></div>
        </div>
      </section>
      <section className="focus-section">
        <div className="eyebrow"><span className="eyebrow-dot" /> WHERE WE FOCUS</div>
        <div className="focus-list">
          {company.focus.map((item, index) => (
            <div className="focus-item" key={item}><span>0{index + 1}</span><h3>{item}</h3><ArrowIcon diagonal /></div>
          ))}
        </div>
      </section>
      <section className="company-end">
        <p>Good things grow together.</p>
        <a href="mailto:hello@northstarholdings.co">Say hello <ArrowIcon diagonal /></a>
      </section>
      <footer className="site-footer">
        <Brand onClick={goHome} />
        <span>Independent by nature. Better together.</span>
        <span>© 2025 Northstar Holdings</span>
      </footer>
    </main>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    const syncHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  const slug = hash.match(/^#company\/(.+)$/)?.[1];
  const activeCompany = companies.find(
    (company) => company.name.toLowerCase().replace(/ /g, "-") === slug,
  );
  const goHome = () => { window.location.hash = ""; };

  return (
    <>
      {loading && <Loader />}
      <div className={`site-shell ${loading ? "site-hidden" : "site-visible"}`}>
        <Header goHome={goHome} active={activeCompany ? "company" : "home"} />
        {activeCompany ? <CompanyPage company={activeCompany} goHome={goHome} /> : <Home />}
      </div>
    </>
  );
}

export default App;

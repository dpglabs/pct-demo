/* PCT Demo — DPG.Labs styling — page sections + app mount */

const ArchitectureDiagram = () => (
  <svg viewBox="0 0 960 320" xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", height: "auto", display: "block" }}
    role="img" aria-label="PCT four-stage flow">
    <defs>
      <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#8a9bb5" />
      </marker>
      <linearGradient id="cardGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a2e48" />
        <stop offset="100%" stopColor="#132238" />
      </linearGradient>
      <linearGradient id="railGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.0" />
        <stop offset="15%" stopColor="#38bdf8" stopOpacity="0.7" />
        <stop offset="40%" stopColor="#d2a8ff" stopOpacity="0.7" />
        <stop offset="60%" stopColor="#ffcf11" stopOpacity="0.9" />
        <stop offset="85%" stopColor="#ff9500" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ff9500" stopOpacity="0.0" />
      </linearGradient>
    </defs>

    {/* Lifecycle eyebrows */}
    {[
      { x: 140, t: "MINTED",     c: "#ffcf11" },
      { x: 370, t: "VERIFIED",   c: "#38bdf8" },
      { x: 600, t: "REFERENCED", c: "#34d399" },
      { x: 830, t: "QUERIED",    c: "#ff9500" },
    ].map((l, i) => (
      <text key={i} x={l.x} y="26" textAnchor="middle"
        fontSize="11" fontWeight="700" fill={l.c} letterSpacing="2"
        fontFamily="Inter, sans-serif">{l.t}</text>
    ))}

    {/* External Regulator */}
    <rect x="765" y="56" width="130" height="46" rx="6" fill="none"
      stroke="#8a9bb5" strokeWidth="1.2" strokeDasharray="4 3" />
    <text x="830" y="74" textAnchor="middle" fontSize="10" fill="#8a9bb5"
      letterSpacing="1.5" fontFamily="Inter, sans-serif">EXTERNAL</text>
    <text x="830" y="93" textAnchor="middle" fontSize="14" fontWeight="700" fill="#f0f4f8"
      fontFamily="Inter, sans-serif">Regulator</text>

    <line x1="830" y1="106" x2="830" y2="150" stroke="#8a9bb5" strokeWidth="1.5" markerEnd="url(#ah)" />

    {/* Cards */}
    {[
      { x: 50,  num: "01", title: "Ingestion",       sub: "source → token",   c: "#ffcf11" },
      { x: 280, num: "02", title: "Corpus Assembly", sub: "loader (PEP)",     c: "#38bdf8" },
      { x: 510, num: "03", title: "Training",        sub: "model + log",      c: "#34d399" },
      { x: 740, num: "04", title: "Disclosure",      sub: "scoped query",     c: "#ff9500" },
    ].map((c, i) => (
      <g key={i}>
        <rect x={c.x} y="160" width="180" height="90" rx="10"
          fill="url(#cardGrad)" stroke={c.c} strokeOpacity="0.45" strokeWidth="1" />
        <rect x={c.x} y="160" width="3" height="90" rx="1.5" fill={c.c} />
        <text x={c.x + 18} y="184" fontSize="12" fontFamily="JetBrains Mono, monospace"
          fill="#8a9bb5">{c.num}</text>
        <text x={c.x + 18} y="208" fontSize="16" fontWeight="700" fill="#f0f4f8"
          fontFamily="Inter, sans-serif">{c.title}</text>
        <text x={c.x + 18} y="228" fontSize="12" fill={c.c}
          fontFamily="JetBrains Mono, monospace" fillOpacity="0.9">{c.sub}</text>
      </g>
    ))}

    {[242, 472, 702].map((x, i) => (
      <line key={i} x1={x} y1="205" x2={x + 36} y2="205"
        stroke="#8a9bb5" strokeWidth="1.5" markerEnd="url(#ah)" />
    ))}

    {/* Bottom rail */}
    <rect x="50" y="278" width="870" height="2" rx="1" fill="url(#railGrad)" />
    <text x="50" y="306" fontSize="13" fill="#dce6f0" fontFamily="Inter, sans-serif">
      <tspan fontWeight="700" fill="#f0f4f8">One primitive, four stages.</tspan>
      <tspan dx="8" fill="#8a9bb5">Loader, log, and query share a schema.</tspan>
    </text>
  </svg>
);

const Hero = () => (
  <header className="hero">
    <div className="hero-eyebrow">
      <span className="dot" />
      <span>PCT · Proof Claims Tokens</span>
    </div>
    <h1>
      Provenance for AI training,<br/>
      at the <span className="accent">moment of use</span>.
    </h1>
    <p className="lede">
      A PCT is a signed claim attached to a record — <strong>what it can be used for, where, for how long, under which lawful basis.</strong>{" "}
      The ML pipeline checks it at the gate. The regulator queries it from the log.
    </p>
  </header>
);

const Context = () => (
  <section className="section">
    <div className="section-head">
      <div>
        <div className="section-eyebrow">Architecture</div>
        <h2 className="section-title">The four-point flow</h2>
      </div>
      <span className="section-meta">Mint · Verify · Reference · Query</span>
    </div>
    <div className="diagram-wrap">
      <div className="card-glow" />
      <ArchitectureDiagram />
    </div>
  </section>
);

const WhyThisExists = () => {
  const cards = [
    { num: "01", accent: "purple", title: "Regulatory wedge",
      body: <>The EDPB's <strong>Dec 2024 opinion</strong> made training-data provenance a baseline expectation. Most firms cannot produce it today.</> },
    { num: "02", accent: "red", title: "Anchor cases",
      body: <>OpenAI <strong>€15M</strong>, Clearview <strong>€30.5M</strong>, Replika <strong>€5M</strong> — all turn on "no lawful basis at the moment of training."</> },
    { num: "03", accent: "cyan", title: "AI Act overlap",
      body: <>The same provenance log satisfies <strong>AI Act Art. 10</strong> (data governance) and <strong>Art. 12</strong> (record-keeping) for high-risk systems.</> },
  ];
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="section-eyebrow">Context</div>
          <h2 className="section-title">Why it matters</h2>
        </div>
        <span className="section-meta">Three pressures · one primitive</span>
      </div>
      <div className="why-grid">
        {cards.map((c, i) => (
          <div key={i} className={`why-card accent-${c.accent}`}>
            <div className="card-glow" />
            <div className="num">{c.num}</div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Nav = () => (
  <nav className="nav">
    <div className="container nav-inner">
      <div className="nav-brand">
        <img className="cube" src="assets/logo-cube-mark.svg" alt="" />
        <span className="wordmark">DPG<span className="dot">.</span><span className="labs">Labs</span></span>
        <span className="crumb">PCT Demo</span>
      </div>
      <div className="nav-links">
        <a className="nav-link" href="#flow">Flow</a>
        <a className="nav-link" href="#why">Why</a>
        <a className="nav-link active" href="#walkthrough">Walkthrough</a>
        <a className="nav-cta" href="mailto:hello@dpglabs.io">
          <span>Talk to us</span>
          <span>→</span>
        </a>
      </div>
    </div>
  </nav>
);

const App = () => (
  <div className="page">
    <div className="bg-decor">
      <div className="grid-lines" />
      <span className="orb orb-gold" />
      <span className="orb orb-cyan" />
      <span className="orb orb-purple" />
      <span className="orb orb-green" />
    </div>

    <Nav />

    <main className="container">
      <Hero />

      <div className="divider-line" />

      <section id="flow"><Context /></section>
      <section id="why"><WhyThisExists /></section>

      <section id="walkthrough" className="section">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Interactive</div>
            <h2 className="section-title">Live walkthrough</h2>
          </div>
          <span className="section-meta">5 stages · Art. 9 gate is live</span>
        </div>
        <Walkthrough />
      </section>
    </main>

    <footer className="foot">
      <div className="container foot-inner">
        <div className="foot-brand">
          <img src="assets/logo-cube-mark.svg" alt="" />
          <span className="wordmark" style={{ fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: 16, color: "var(--text-heading)" }}>
            DPG<span style={{ color: "var(--gold)" }}>.</span><span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Labs</span>
          </span>
          <p style={{ marginLeft: 14, paddingLeft: 14, borderLeft: "1px solid var(--border)" }}>Building the future, one experiment at a time.</p>
        </div>
        <p>hello@dpglabs.io</p>
      </div>
    </footer>

    <div className="kbd-hint">
      <kbd>←</kbd><kbd>→</kbd> navigate · <kbd>F</kbd> fullscreen
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

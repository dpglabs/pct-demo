/* PCT Demo — DPG.Labs styling — walkthrough host */

const { useState, useEffect, useRef } = React;

const STEPS = [
  { id: "mint",      num: 1, lifecycle: "minted",     title: "Mint",      accent: "gold",
    narration: "A new customer feedback record arrives. The rules engine derives obligations from the source contract and mints a PCT." },
  { id: "verify",    num: 2, lifecycle: "verified",   title: "Verify",    accent: "cyan",
    narration: "The ML data loader iterates 50,000 candidate records. For each token, it asks whether model_training is in the permitted purposes." },
  { id: "gate",      num: 3, lifecycle: "verified",   title: "Gate",      accent: "purple",
    narration: "Special-category data needs an Art. 9 lawful basis on the token. Toggle the basis to flip the gate in real time." },
  { id: "reference", num: 4, lifecycle: "referenced", title: "Reference", accent: "green",
    narration: "Training completes. A signed provenance log binds the model to every token that fed it — the artefact the EDPB Dec 2024 opinion expects." },
  { id: "query",     num: 5, lifecycle: "queried",    title: "Query",     accent: "orange",
    narration: "A regulator inquiry arrives, scoped to model v3.2. The query runs against the provenance log; a signed pack is returned in seconds." },
];

const ACCENT_RGB = {
  gold:   "255,207,17",
  cyan:   "56,189,248",
  purple: "210,168,255",
  green:  "52,211,153",
  orange: "255,149,0",
};

const FsIcon = ({ exit }) => exit ? (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 4v4H5M15 4v4h4M9 20v-4H5M15 20v-4h4" />
  </svg>
) : (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);

const Walkthrough = () => {
  const [step, setStep] = useState(0);
  const [art9, setArt9] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowRight") setStep(s => Math.min(s + 1, STEPS.length - 1));
      if (e.key === "ArrowLeft")  setStep(s => Math.max(s - 1, 0));
      if (e.key === "f" || e.key === "F") toggleFs();
      if (e.key === " " && e.target && !e.target.matches("button")) {
        e.preventDefault();
        setStep(s => Math.min(s + 1, STEPS.length - 1));
      }
    };
    const onFs = () => setIsFs(!!document.fullscreenElement);
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const toggleFs = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  const current = STEPS[step];
  const accentVar = `var(--${current.accent})`;
  const accentRgb = ACCENT_RGB[current.accent];

  const renderers = [
    () => <StepMint />,
    () => <StepVerify />,
    () => <StepGate art9={art9} setArt9={setArt9} />,
    () => <StepReference />,
    () => <StepQuery />,
  ];

  return (
    <div ref={containerRef} className={`wt ${isFs ? "is-fs" : ""}`}
      style={{ "--stage-rgb": accentRgb }}>
      <div className="wt-glow" />
      <div className="stepper">
        {STEPS.map((s, i) => {
          const active = i === step;
          const done = i < step;
          const rgb = ACCENT_RGB[s.accent];
          return (
            <button key={s.id} type="button"
              onClick={() => setStep(i)}
              className={`step-btn ${active ? "is-active" : ""} ${done ? "is-done" : ""}`}
              style={{ "--card-accent": `var(--${s.accent})`, "--card-rgb": rgb }}>
              <div className="step-row">
                <span className="step-num">{String(s.num).padStart(2, "0")}</span>
                <span className="step-dot" />
              </div>
              <span className="step-title">{s.title}</span>
              <span className="step-lc">{s.lifecycle}</span>
            </button>
          );
        })}
        <button type="button" className="fs-btn" onClick={toggleFs} title="Fullscreen (F)">
          <FsIcon exit={isFs} />
          <span className="fs-label">{isFs ? "exit" : "full"}</span>
        </button>
      </div>

      <div className="narration"
        style={{ borderLeftColor: accentVar, "--card-accent": accentVar }}>
        <div className="nar-meta">
          <span className="nar-eyebrow">Step {current.num} / {STEPS.length}</span>
          <span className="nar-title">{current.title}</span>
        </div>
        <p>{current.narration}</p>
      </div>

      <div key={step} className="stage">{renderers[step]()}</div>

      <div className="wt-foot">
        <button type="button" className="wt-btn ghost"
          onClick={() => setStep(s => Math.max(s - 1, 0))} disabled={step === 0}>
          ← Back
        </button>
        <div className="wt-dots">
          {STEPS.map((_, i) => <span key={i} className={`d ${i === step ? "is-active" : ""}`} />)}
        </div>
        <button type="button" className="wt-btn primary"
          onClick={() => setStep(s => Math.min(s + 1, STEPS.length - 1))}
          disabled={step === STEPS.length - 1}>
          Next →
        </button>
      </div>
    </div>
  );
};

Object.assign(window, { Walkthrough });

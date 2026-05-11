/* PCT Demo — DPG.Labs styling — primitives */

const Pane = ({ label, hint, accent, dark, children }) => (
  <div className={`pane ${accent ? "is-accent" : ""} ${dark ? "is-dark" : ""}`}>
    <div className="pane-head">
      <span className="pane-label">{label}</span>
      {hint && <span className="pane-hint">{hint}</span>}
    </div>
    <div className="pane-body">{children}</div>
  </div>
);

const KV = ({ k, v, dim, gold }) => (
  <div className="kv">
    <span className="kv-k">{k}</span>
    <span className={`kv-v ${dim ? "dim" : ""} ${gold ? "gold" : ""}`}>{v}</span>
  </div>
);

const TokenCard = ({ id, fields }) => (
  <div className="token">
    <div className="token-head">
      <div className="lbl">
        <div className="glyph">P</div>
        <span className="name">PCT</span>
      </div>
      <span className="id">{id}</span>
    </div>
    <div>
      {fields.map((f, i) => <KV key={i} k={f.k} v={f.v} dim={f.dim} gold={f.gold} />)}
    </div>
  </div>
);

const Op = ({ call, sub = [] }) => (
  <div className="op">
    <div className="op-call">{call}</div>
    {sub.length > 0 && (
      <ul className="op-sub">
        {sub.map((s, i) => <li key={i}><span className="arr">›</span><span>{s}</span></li>)}
      </ul>
    )}
  </div>
);

const BigStat = ({ value, label, tone = "neutral", unit }) => (
  <div className="bigstat">
    <div className={`value ${tone}`}>
      {value}{unit && <sup>{unit}</sup>}
    </div>
    <div className="label">{label}</div>
  </div>
);

const DecisionBadge = ({ decision, reason }) => (
  <div className={`decision ${decision}`}>
    <div className="deyebrow">Policy decision</div>
    <div className="dvalue">{decision}</div>
    {reason && <div className="dreason"><strong>Reason:</strong> {reason}</div>}
  </div>
);

const ProvField = ({ k, v, gold }) => (
  <div className="field">
    <div className="pk">{k}</div>
    <div className={`pv ${gold ? "gold" : ""}`}>{v}</div>
  </div>
);

Object.assign(window, { Pane, KV, TokenCard, Op, BigStat, DecisionBadge, ProvField });

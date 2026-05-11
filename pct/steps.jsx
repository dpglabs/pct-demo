/* PCT Demo — DPG.Labs styling — step renderers */

const StepMint = () => (
  <>
    <Pane label="Source record" hint="inbound">
      <KV k="type" v="feedback" />
      <KV k="customer_id" v="c_8821" />
      <KV k="source" v="support_form" />
      <KV k="collected_at" v="2026-05-04" />
      <KV k="contract_ref" v="ctr_91" gold />
    </Pane>
    <Pane label="Operation" hint="rules engine" accent>
      <Op call="mint(record) → PCT" sub={[
        "lookup contract ctr_91",
        "purposes ← contract.permits",
        "jurisdiction ← source.region",
        "sign(token, root_key)",
      ]} />
    </Pane>
    <Pane label="PCT minted" hint="outbound">
      <TokenCard id="tok_a3f9b7c2" fields={[
        { k: "purposes", v: "service_provision" },
        { k: "jurisdiction", v: "EU" },
        { k: "retention", v: "P24M" },
        { k: "lawful basis", v: "Art. 6(1)(b)" },
        { k: "special cat.", v: "none", dim: true },
        { k: "signature", v: "0x4f72… ✓", gold: true },
      ]} />
    </Pane>
  </>
);

const StepVerify = () => (
  <>
    <Pane label="Candidate corpus" hint="model: sentiment-v3.2">
      <BigStat value="50,000" label="candidate records" />
      <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
        <KV k="scope" v="sentiment-v3.2" />
        <KV k="purpose req." v="model_training" gold />
      </div>
    </Pane>
    <Pane label="Operation" hint="data loader (PEP)" accent>
      <Op call={'loader.evaluate(token, "model_training")'} sub={[
        "check token.purposes contains target",
        "false → record reason, exclude",
        "true → include in corpus",
      ]} />
    </Pane>
    <Pane label="Result" hint="after filter" dark>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <BigStat value="30,217" label="allowed" tone="allow" />
        <BigStat value="19,783" label="filtered" tone="deny" />
      </div>
      <div className="statlist">
        <div className="row"><span className="num">18,001</span><span className="reason">no model_training basis</span></div>
        <div className="row"><span className="num">1,452</span><span className="reason">retention exhausted</span></div>
        <div className="row"><span className="num">330</span><span className="reason">jurisdiction mismatch</span></div>
      </div>
    </Pane>
  </>
);

const StepGate = ({ art9, setArt9 }) => {
  const decision = art9 ? "allow" : "deny";
  return (
    <>
      <Pane label="Token" hint="biometric flag">
        <TokenCard id="tok_b71e4d09" fields={[
          { k: "purposes", v: "service, training" },
          { k: "special cat.", v: "biometric" },
          { k: "art. 9 basis", v: art9 ? "9(2)(a) consent" : "— none", dim: !art9, gold: art9 },
          { k: "consent ref", v: art9 ? "csnt_44a1" : "—", dim: !art9 },
          { k: "signature", v: "0x91c2… ✓", gold: true },
        ]} />
      </Pane>
      <Pane label="Operation" hint="policy decision point" accent>
        <Op call={'policy.evaluate(token, "model_training")'} sub={[
          "purpose check: pass",
          "special_category present → require Art. 9 basis",
          art9 ? "art9_basis present → allow" : "art9_basis null → deny",
        ]} />
        <div className="toggle-card">
          <div className="toggle-head">
            <span className="toggle-eyebrow"><span className="live-dot" />Live · Art. 9 basis</span>
            <span className="toggle-hint">flips the gate</span>
          </div>
          <button type="button" className={`toggle-btn ${art9 ? "is-on" : ""}`}
            onClick={() => setArt9(v => !v)} aria-pressed={art9}>
            <span className="label">{art9 ? "Basis attached" : "No basis"}</span>
            <span className="switch">{art9 ? "ON" : "OFF"}</span>
          </button>
        </div>
      </Pane>
      <Pane label="Decision" hint="gate output">
        <DecisionBadge decision={decision}
          reason={art9 ? "Art. 9(2)(a) explicit consent satisfied" : "special-category record without Art. 9 basis"} />
        <div style={{ marginTop: 16 }}>
          <KV k="record" v="r_88241" />
          <KV k="purpose" v="model_training" />
        </div>
        <div className="attest">
          <div className="attest-label">Attestation log</div>
          <pre>{`{
  decision: `}<span className="s">{`"${decision}"`}</span>{`,
  token:    `}<span className="s">"tok_b71e4d09"</span>{`,
  basis:    `}{art9 ? <span className="s">{`"Art. 9(2)(a)"`}</span> : <span className="n">null</span>}{`,
  signed:   `}<span className="s">"0x4f72…"</span>{`
}`}</pre>
        </div>
      </Pane>
    </>
  );
};

const StepReference = () => (
  <>
    <Pane label="Training run" hint="legal subset">
      <KV k="model_id" v="sentiment-v3.2" gold />
      <KV k="records" v="30,217" />
      <KV k="tokens" v="30,217" />
      <KV k="started" v="13:48Z" />
      <KV k="completed" v="14:02Z" />
    </Pane>
    <Pane label="Operation" hint="provenance log" accent>
      <Op call="provenance.append(entry); sign(entry, key)" sub={[
        "bind model_id ↔ token_ids",
        "snapshot obligations at training",
        "append to immutable log",
        "sign with org key",
      ]} />
    </Pane>
    <Pane label="Signed log entry" hint="EDPB Dec 2024 ready" dark>
      <div className="prov">
        <ProvField k="model_id" v="sentiment-v3.2" gold />
        <ProvField k="token_count" v="30,217" />
        <ProvField k="obligations" v="EU · Art. 6(1)(a)/(b) · 1,204 Art. 9" />
        <ProvField k="timestamp" v="2026-05-08T14:02:13Z" />
        <ProvField k="signed_by" v="0x4f72a8e1d3… ✓" gold />
      </div>
    </Pane>
  </>
);

const StepQuery = () => (
  <>
    <Pane label="Regulator query" hint="inbound">
      <div className="prov">
        <ProvField k="requestor" v="CNIL" gold />
        <ProvField k="scope" v="model: sentiment-v3.2" />
        <ProvField k="ask" v="records + obligations" />
        <ProvField k="received" v="2026-05-08T16:11Z" />
      </div>
    </Pane>
    <Pane label="Operation" hint="disclosure layer" accent>
      <Op call={'disclosure.query({ model: "sentiment-v3.2" })'} sub={[
        "lookup model_id in provenance log",
        "resolve token_ids against ledger",
        "verify signatures end-to-end",
        "assemble + sign provenance pack",
      ]} />
    </Pane>
    <Pane label="Provenance pack" hint="signed + returned" dark>
      <BigStat value="28" unit="s" label="round-trip" tone="allow" />
      <div className="prov" style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--navy-light)" }}>
        <ProvField k="model_id" v="sentiment-v3.2" />
        <ProvField k="token_count" v="30,217" />
        <ProvField k="art9_records" v="1,204" />
        <ProvField k="signature" v="0x4f72a8e1d3… ✓" gold />
      </div>
    </Pane>
  </>
);

Object.assign(window, { StepMint, StepVerify, StepGate, StepReference, StepQuery });

/* ============================================================
   cni.jsx — C&I buyer landing (deepest lane)
   ============================================================ */
const INDUSTRY_DATA = {
  "Metals & mining": { tariff:"₹3.1–3.6", saving:"₹3–6 cr / yr", re:"70–90%",
    challenge:"Arc furnaces and crushers run continuous, high-load shifts — energy is often your single largest controllable cost.",
    cases:[{to:"green-steel",h:"Green Steel: 100% conventional to 100% renewable",m:"Steel · RE 100 · no incentives"},{to:"seven-to-three",h:"Power cost from ₹7 to ₹3 per unit",m:"Heavy industry · 10+ states"}],
    reg:"Open access cleared in all three operating states. Cross-subsidy surcharge offset within payback." },
  "Cement": { tariff:"₹3.0–3.5", saving:"₹4–7 cr / yr", re:"60–85%",
    challenge:"Grinding and kiln loads are power-hungry and tariff-sensitive; every ₹1/unit moves EBITDA materially.",
    cases:[{to:"seven-to-three",h:"Power cost from ₹7 to ₹3 per unit",m:"Cement · 10+ states · RE 100 before 2030"},{to:"integrated",h:"Integrated energy solution: ₹8.3 → ₹3.99",m:"New cement plant · 87% green power"}],
    reg:"Group-captive structure qualifies for open access; banking ledger smooths monsoon dips." },
  "Pharma": { tariff:"₹3.6–4.1", saving:"₹1.5–3 cr / yr", re:"up to 100%",
    challenge:"Uptime and clean-power quality are non-negotiable; ESG sourcing targets are increasingly board-level.",
    cases:[{to:"green-steel",h:"Green Steel: a path to RE 100",m:"100% renewable, no incentives"},{to:"integrated",h:"Integrated energy solution: ₹8.3 → ₹3.99",m:"WHR + hybrid + battery + H₂"}],
    reg:"Open access plus on-site solar; BRSR-aligned reporting for renewable attribution." },
  "Automotive": { tariff:"₹3.4–3.9", saving:"₹2–4 cr / yr", re:"65–90%",
    challenge:"OEM supply-chain mandates now push Scope-2 reduction down to tier-1 and tier-2 component makers.",
    cases:[{to:"green-steel",h:"Reaching RE 100 without incentives",m:"Steel · 5-year transition"},{to:"seven-to-three",h:"Power cost from ₹7 to ₹3 per unit",m:"Multi-state · marginal-cost basis"}],
    reg:"Open access plus rooftop; RE attributes documented for OEM scope-3 disclosures." },
  "Chemicals": { tariff:"₹3.3–3.8", saving:"₹2–5 cr / yr", re:"60–85%",
    challenge:"Process heat and continuous load make energy both a cost and a reliability question.",
    cases:[{to:"seven-to-three",h:"Power cost from ₹7 to ₹3 per unit",m:"Hourly-load modelling · 10+ states"},{to:"integrated",h:"Integrated energy solution: ₹8.3 → ₹3.99",m:"Hybrid + battery + green hydrogen"}],
    reg:"Open access across operating states; deficit auto-purchase keeps continuous loads covered." },
  "Commercial real estate": { tariff:"₹4.0–4.6", saving:"₹0.8–2 cr / yr", re:"40–70%",
    challenge:"Multi-tenant campuses want a green-power story and predictable common-area energy costs.",
    cases:[{to:"integrated",h:"Integrated energy solution: ₹8.3 → ₹3.99",m:"87% green · near-zero banking"},{to:"green-steel",h:"Green Steel: 100% renewable journey",m:"RE 100 · cost-competitive sourcing"}],
    reg:"Third-party open access enables tenant-level green tariffs where state policy permits." },
};
const IND_TABS = Object.keys(INDUSTRY_DATA);

const MODELS = [
  { k:"CAPEX", title:"You own the asset", desc:"Integrum designs and builds; you own the plant outright and capture the full savings on your balance sheet.",
    meta:[["Ownership","Client"],["Upfront capital","Highest"],["Savings captured","100%"]] },
  { k:"OPEX / Group Captive", title:"Zero ownership, IPP model", desc:"Integrum (or an SPV) owns and operates the plant; you buy power under a long-term PPA at a fixed, lower tariff.",
    meta:[["Ownership","Integrum / SPV"],["Upfront capital","None"],["You pay","₹/unit PPA"]] },
  { k:"EaaS", title:"Energy-as-a-Service", desc:"A managed energy outcome — generation, O&M, optimisation and reporting — bundled into a single subscription.",
    meta:[["Ownership","Integrum"],["Upfront capital","None"],["You pay","Monthly service"]] },
];

const FAQS = [
  { q:"CAPEX vs OPEX vs EaaS — which fits my plant?", a:"If you have capital and want to own the asset and 100% of the savings, CAPEX wins on lifetime economics. If you'd rather keep capital free and just pay a lower tariff, OPEX / Group Captive (the IPP model) needs zero ownership. EaaS suits teams who want a guaranteed energy outcome with none of the operational overhead. We model all three for you in stage S, then you choose." },
  { q:"How long does a project take end-to-end?", a:"For a typical C&I hybrid plant, expect 8–14 months from feasibility sign-off to commissioning, depending on land, open-access approvals and grid connectivity. The cement-plant case study went from ₹7 to ₹3 a unit within 14 months of kickoff." },
  { q:"What's the O&M model?", a:"24×7 remote monitoring via the Energy Intelligence Platform, predictive maintenance, and contractual generation guarantees backed by SLAs. This is stage R of SPARK — and the reason our plants keep performing years after handover." },
  { q:"Can we expand later with BESS?", a:"Yes. The platform is BESS-ready: once storage is added, stage K (Keep optimizing) handles charge/discharge scheduling automatically — charging on surplus, discharging at peak tariff or during outages, and banking the rest." },
];

function CnILane({ nav }) {
  const [tab, setTab] = useState(0);
  const d = INDUSTRY_DATA[IND_TABS[tab]];
  const [open, setOpen] = useState(0);

  return (
    <div className="page-fade lane-accent" style={{ "--p-color":"var(--amber)" }}>
      {/* hero */}
      <section className="page-hero">
        <div className="shell">
          <div className="breadcrumb"><a onClick={()=>nav("home")} style={{cursor:"pointer"}}>Home</a> {I.arrow({width:13,height:13})} <span style={{color:"var(--ink-2)"}}>C&I buyers</span></div>
          <div className="lane-hero" style={{ marginTop:18 }}>
            <div>
              <span className="eyebrow">For CFOs & plant heads</span>
              <h1>Your power bill is a line you can cut. Permanently.</h1>
              <p className="lead">We build the wind + solar hybrid plant, run it for 25 years, and prove every unit on a live dashboard. You keep the savings — typically ₹3–4 a unit instead of ₹7–9.</p>
              <div className="tagstack">
                <span className="chip">Open access in 3 states</span>
                <span className="chip">CAPEX · OPEX · EaaS</span>
                <span className="chip">BESS-ready</span>
              </div>
            </div>
            <Reveal delay={100}><SavingsCalculator onCase={()=>nav("case")}/></Reveal>
          </div>
        </div>
      </section>

      {/* industry tabs */}
      <section className="section" style={{ paddingTop:"clamp(40px,5vw,72px)" }}>
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">Personalize it</span>
            <h2>What this looks like for your industry.</h2>
          </Reveal>
          <div className="itabs">
            {IND_TABS.map((t,i)=>(<button key={t} className={`itab ${i===tab?"active":""}`} onClick={()=>setTab(i)}>{t}</button>))}
          </div>
          <div className="industry-panel" key={tab}>
            <div className="ip-main slidein">
              <h3 style={{ fontSize:24 }}>{IND_TABS[tab]}</h3>
              <p className="muted" style={{ marginTop:12, fontSize:16, lineHeight:1.6 }}>{d.challenge}</p>
              <div className="ip-stat-row">
                <div className="ip-stat"><div className="v amber num">{d.tariff}</div><div className="k">Typical target tariff /unit</div></div>
                <div className="ip-stat"><div className="v num">{d.saving}</div><div className="k">Typical annual savings</div></div>
                <div className="ip-stat"><div className="v num">{d.re}</div><div className="k">Renewable share achievable</div></div>
              </div>
              <div className="ip-reg"><span style={{color:"var(--green)",marginTop:1}}>{I.check()}</span><span><b>Regulatory:</b> {d.reg}</span></div>
            </div>
            <div className="ip-side slidein">
              {d.cases.map((c,i)=>(
                <div className="ip-case" key={i} onClick={()=>nav("case/"+c.to)} style={{cursor:"pointer"}}>
                  <span className="o-client" style={{fontSize:12.5,color:"var(--ink-3)"}}>Case study</span>
                  <h4 style={{ fontSize:18, marginTop:6, letterSpacing:"-.01em" }}>{c.h}</h4>
                  <div className="muted" style={{ fontSize:13.5, marginTop:8 }}>{c.m}</div>
                  <div style={{marginTop:12}}><span className="link-arrow" style={{fontSize:14}}>Read {I.arrow()}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* commercial models */}
      <section className="section" style={{ background:"var(--surface-2)" }}>
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">The deal, your way</span>
            <h2>Own it, lease the power, or subscribe.</h2>
            <p className="lead">Same plant, three ways to pay for it. We'll model all three against your balance sheet in stage S.</p>
          </Reveal>
          <div className="model-grid">
            {MODELS.map((m,i)=>(
              <Reveal key={i} delay={i*80}>
                <div className="model-card" style={{ "--p-color":"var(--amber)" }}>
                  <span className="mc-k">{m.k}</span>
                  <h4>{m.title}</h4>
                  <p className="mc-desc">{m.desc}</p>
                  <div className="mc-meta">
                    {m.meta.map((row,j)=>(<div key={j}><span>{row[0]}</span><span>{row[1]}</span></div>))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SPARK detail */}
      <section className="section">
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">Start to finish · SPARK</span>
            <h2>The five stages, in detail.</h2>
          </Reveal>
          <div style={{ marginTop:40, display:"flex", flexDirection:"column", gap:16 }}>
            {SPARK.map((s,i)=>(
              <Reveal key={i} delay={i*50}>
                <div className="card" style={{ padding:28, display:"grid", gridTemplateColumns:"auto 1fr", gap:24, alignItems:"center" }}>
                  <span className="spark-letter" style={{ width:56, height:56, fontSize:26 }}>{s.L}</span>
                  <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1.2fr 1.4fr", gap:24, alignItems:"center" }} className="spark-detail-row">
                    <div><h4 style={{ fontSize:20 }}>{s.title}</h4><div className="muted" style={{ fontSize:13.5, marginTop:4 }}>{s.line}</div></div>
                    <div className="muted" style={{ fontSize:14.5, lineHeight:1.5 }}>{s.does}</div>
                    <div style={{ fontSize:14.5, color:"var(--green)", fontWeight:500, lineHeight:1.5 }}><span style={{fontSize:12,textTransform:"uppercase",letterSpacing:".08em",color:"var(--ink-3)",display:"block",marginBottom:5,fontWeight:600}}>You get</span>{s.get}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background:"var(--surface-2)", paddingTop:"clamp(40px,5vw,72px)" }}>
        <div className="shell" style={{ maxWidth:920 }}>
          <Reveal className="sec-head"><span className="eyebrow">Straight answers</span><h2>The questions plant heads actually ask.</h2></Reveal>
          <div className="faq">
            {FAQS.map((f,i)=>(
              <div className={`faq-item ${open===i?"open":""}`} key={i}>
                <button className="faq-q" onClick={()=>setOpen(open===i?-1:i)}>
                  {f.q}<span className="fq-ico">{I.plus()}</span>
                </button>
                <div className="faq-a" style={{ maxHeight: open===i? 320 : 0 }}>
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sticky CTA */}
      <div className="sticky-cta">
        <div className="shell sticky-cta-inner">
          <div className="sc-text">Bring us last month's bill. <b>We'll show you next year's.</b></div>
          <button className="btn btn-primary" onClick={()=>nav("contact")}>Talk to an energy advisor {I.arrow()}</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CnILane, INDUSTRY_DATA });

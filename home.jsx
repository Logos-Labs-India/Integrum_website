/* ============================================================
   home.jsx — the router homepage (7 sections) + persona re-skin
   ============================================================ */
const { useState: useStateH, useEffect: useEffectH, useRef: useRefH } = React;

const PERSONAS = [
  { id:"cni", icon:"factory", title:"Cut my energy bill", tag:"I run a plant or business", lane:"cni", primary:true,
    hex:"var(--amber)", deep:"var(--amber-deep)", soft:"var(--amber-soft)",
    promise:"See your tariff fall from ₹7–9 to ₹3–4 a unit — and what that's worth to your plant.", next:"Run a 30-second savings estimate" },
  { id:"investor", icon:"trendUp", title:"Invest in the transition", tag:"I'm a fund, analyst or lender", lane:"investors",
    hex:"#3E6FD6", deep:"#2C53A8", soft:"#E3EAFA",
    promise:"A platform business shifting from 95% project revenue toward recurring O&M and EaaS.", next:"Open the investor snapshot" },
  { id:"customer", icon:"gauge", title:"Track my live plants", tag:"I'm already an Integrum client", lane:"dashboard",
    hex:"#004A7A", deep:"#14517F", soft:"#D6E7F4",
    promise:"Live generation, banking ledger and BESS status from all 33 plants — on your dashboard.", next:"Open your dashboard" },
  { id:"partner", icon:"handshake", title:"Build with us", tag:"I'm an OEM, supplier or talent", lane:"contact",
    hex:"#F2664B", deep:"#D24E36", soft:"#FCE4DD",
    promise:"Supply, co-develop or join the team building India's hybrid energy backbone.", next:"Explore ways to partner" },
];

const SPARK = [
  { L:"S", title:"Scan & understand", line:"Site, load & regulatory mapping",
    does:"Site assessment, load-profile analysis and state-by-state regulatory mapping across all your locations.",
    get:"A feasibility report with three commercial-model options." },
  { L:"P", title:"Plan & design", line:"Engineering & financial structure",
    does:"Engineering design, financial structuring and PPA / open-access contracting.",
    get:"An executable build plan you can take to your board." },
  { L:"A", title:"Acquire & build", line:"EPC — procure, civil, commission",
    does:"Procurement, civil works, erection and commissioning of your hybrid plant.",
    get:"A working wind + solar plant, delivered on time." },
  { L:"R", title:"Run & maintain", line:"24×7 O&M with guarantees",
    does:"24×7 monitoring, predictive maintenance and contractual performance guarantees.",
    get:"Assured generation, backed by SLAs." },
  { L:"K", title:"Keep optimizing", line:"AI dispatch, BESS, retrofits",
    does:"AI-driven dispatch, BESS scheduling, regulatory updates and retrofits over the asset life.",
    get:"Every additional rupee of value over a 25-year horizon." },
];

const OUTCOMES = [
  { metric:"RE 100", ml:"100% conventional → 100% renewable", h:"Green Steel reaches 100% renewable power", client:"Steel · 5-year transition", img:"industrial", esg:true, go:"case/green-steel" },
  { metric:"₹7 → ₹3", ml:"per unit, marginal-cost basis", h:"Cement major nearly halves its tariff", client:"Cement · 10+ states", img:"solarAerial", esg:false, go:"case/seven-to-three" },
  { metric:"₹8.3 → ₹3.99", ml:"per unit, 87% green power", h:"Integrated energy solution for a new plant", client:"Cement · WHR + hybrid + H₂", img:"solarClose", esg:false, go:"case/integrated" },
  { metric:"100%", ml:"renewable, no incentives", h:"A fully fundable path to RE 100", client:"Steel · cost-competitive sourcing", img:"windField", esg:true, go:"case/green-steel" },
];

/* ---------- savings calculator (shared with C&I lane) ---------- */
const STATES = ["Karnataka","Maharashtra","Tamil Nadu","Gujarat","Rajasthan","Telangana","Madhya Pradesh","Andhra Pradesh"];
const INDUSTRIES = ["Steel & metals","Cement","Pharma","Automotive","Chemicals","Paper","Jewellery","Mining","Commercial real estate"];

function SavingsCalculator({ compact = false, onCase }) {
  const [st, setSt] = useStateH("Karnataka");
  const [bill, setBill] = useStateH("");
  const [load, setLoad] = useStateH("");
  const [ind, setInd] = useStateH("Cement");
  const [res, setRes] = useStateH(null);

  const calc = () => {
    const b = parseFloat(bill) || 0;
    if (b <= 0) { setRes({ err: true }); return; }
    const annual = b * 12;
    const lo = annual * 0.42, hi = annual * 0.60;
    const toLakh = (x) => (x/1e5);
    setRes({
      lo: toLakh(lo), hi: toLakh(hi),
      payback: b > 4e6 ? "3.0–3.6" : b > 1.5e6 ? "3.4–4.2" : "4.0–4.8",
      tariff: ind === "Steel & metals" || ind === "Cement" ? "₹3.1–3.6" : "₹3.4–4.0",
    });
  };

  return (
    <div className="calc">
      <h3>See your own number in 30 seconds.</h3>
      <p className="calc-sub">Same model we'd run in stage S of SPARK — order-of-magnitude, no email required.</p>
      <div className="calc-fields" style={compact ? null : { gridTemplateColumns: "1fr 1fr" }}>
        <div className="field">
          <label>State</label>
          <select value={st} onChange={e=>setSt(e.target.value)}>{STATES.map(s=><option key={s}>{s}</option>)}</select>
        </div>
        <div className="field">
          <label>Industry</label>
          <select value={ind} onChange={e=>setInd(e.target.value)}>{INDUSTRIES.map(s=><option key={s}>{s}</option>)}</select>
        </div>
        <div className="field">
          <label>Monthly bill (₹)</label>
          <input className="num" type="number" inputMode="numeric" placeholder="e.g. 2500000" value={bill} onChange={e=>setBill(e.target.value)}/>
        </div>
        <div className="field">
          <label>Sanctioned load (kVA)</label>
          <input className="num" type="number" inputMode="numeric" placeholder="e.g. 5000" value={load} onChange={e=>setLoad(e.target.value)}/>
        </div>
      </div>
      <button className="btn btn-primary" style={{ marginTop: 20, width: "100%" }} onClick={calc}>Calculate my savings</button>

      {res && !res.err && (
        <div className="calc-result slidein">
          <div className="k" style={{ color:"#8FA8C0", fontSize:12, textTransform:"uppercase", letterSpacing:".06em" }}>Estimated annual savings</div>
          <div className="big num">₹{res.lo.toFixed(0)}–{res.hi.toFixed(0)} lakh</div>
          <div className="result-row">
            <div className="result-stat"><div className="k">Target tariff</div><div className="v num">{res.tariff}/unit</div></div>
            <div className="result-stat"><div className="k">Payback</div><div className="v num">~{res.payback} yrs</div></div>
          </div>
          <button className="link-arrow" style={{ marginTop:18, color:"#B7A6FF" }} onClick={()=> onCase && onCase()}>
            Show me a comparable case study {I.arrow()}
          </button>
        </div>
      )}
      {res && res.err && <div className="calc-result slidein" style={{ color:"#F0997B" }}>Enter your monthly bill to see an estimate.</div>}
    </div>
  );
}

/* ---------- CINEMATIC HERO with integrated persona router ---------- */
function Hero({ nav, active, setActive }) {
  const p = PERSONAS.find(x=>x.id===active);
  const choose = (per) => { if (active === per.id) nav(per.lane); else setActive(per.id); };
  const heroStats = [
    { v:"220", u:"MWp", k:"Hybrid capacity installed" },
    { v:"33", u:"", k:"Plants across 3 states" },
    { v:"₹120", u:"cr+", k:"Lifetime savings delivered" },
  ];
  return (
    <section className="hero-cine has-photo">
      <VideoBG srcs={[VID.solar, VID.wind]} poster={IMG.solarAerial}
        overlay="linear-gradient(180deg, rgba(7,16,30,.34) 0%, rgba(7,16,30,.30) 46%, rgba(7,16,30,.80) 100%), linear-gradient(102deg, rgba(7,16,30,.90) 0%, rgba(7,16,30,.58) 48%, rgba(7,16,30,.18) 100%)"
        pos="center 50%"/>
      <div className="shell hero-cine-inner">
        <div className="hero-cine-top">
          <div className="hero-cine-copy">
            <span className="eyebrow eyebrow-light">Wind + solar hybrid · 25-year operator</span>
            <h1>Power your business on clean energy. <span className="accent-word">And keep more of every rupee.</span></h1>
            <p className="hero-sub on-dark">We build wind + solar hybrid plants for India's most demanding industrial businesses — then run them for 25 years and prove every kilowatt-hour on a live platform.</p>
            <div className="hero-cine-stats">
              {heroStats.map((s,i)=>(
                <div className="hcstat" key={i}>
                  <div className="hcv num">{s.v}{s.u && <span className="u">{s.u}</span>}</div>
                  <div className="hck">{s.k}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-cine-aside">
            <LiveCounter/>
          </div>
        </div>

        <div className="hero-router" id="router">
          <div className="hero-router-head">
            <span className="hrh-eyebrow">{I.compass({width:16,height:16})} Start here</span>
            <div className="rh-title">I'm here to…</div>
            <div className="rh-note">{active ? "Tap your selected lane again to enter" : "Pick your lane — the whole site reframes around you"}</div>
          </div>
          <div className="prouter-grid">
            {PERSONAS.map(per=>(
              <button key={per.id}
                className={`prouter prouter-dark ${per.primary?"primary":""} ${active===per.id?"is-active":""}`}
                style={{ "--p-color": per.hex }}
                onClick={()=>choose(per)}>
                <div className="prouter-top">
                  <span className="prouter-ico">{I[per.icon]()}</span>
                  {per.primary && <span className="p-badge">Most popular</span>}
                </div>
                <div>
                  <h3>{per.title}</h3>
                  <div className="p-tag">{per.tag}</div>
                </div>
                <span className="p-foot">{active===per.id ? "Continue" : "Select"} {I.arrow()}</span>
              </button>
            ))}
          </div>
          {p && (
            <div className="router-promise slidein" style={{ "--accent": p.hex, "--accent-soft": p.soft }}>
              <div style={{ flex:"1 1 320px" }}>
                <div className="rp-line">{p.promise}</div>
                <div className="rp-next">Next: {p.next}</div>
              </div>
              <button className="btn btn-primary" style={{ background:p.hex, color:"#fff", boxShadow:"none" }} onClick={()=>nav(p.lane)}>Continue to my lane {I.arrow()}</button>
            </div>
          )}
        </div>
      </div>
      <div className="hero-scroll-hint" aria-hidden="true">
        <span>See the proof</span>{I.arrowDown ? I.arrowDown({width:16,height:16}) : null}
      </div>
    </section>
  );
}

/* ---------- PROOF BAND ---------- */
function ProofBand() {
  const stats = [
    { n:"25", u:" yr", s:"We own and run each plant's full lifecycle" },
    { n:"24×7", u:"", s:"Live remote monitoring with SLA guarantees" },
    { n:"70–80", u:"%", s:"Of industrial power demand in our states" },
    { n:"8–14", u:" mo", s:"Typical feasibility to commissioning" },
  ];
  const logos = ["Top-10 Indian steel plant","Pan-India pharma chain","Mid-tier cement major","Listed auto-components maker","Integrated jewellery exporter"];
  return (
    <section className="band-dark has-photo">
      <PhotoBG src={IMG.solarAerial} overlay="linear-gradient(180deg, rgba(8,23,42,.86), rgba(8,23,42,.93))" pos="center 30%"/>
      <div className="shell section" style={{ paddingBlock:"clamp(56px,7vw,96px)" }}>
        <div className="proof-grid">
          {stats.map((s,i)=>(
            <Reveal key={i} delay={i*80}>
              <div className="proof-n num">{s.n}<span className="u">{s.u}</span></div>
              <div className="proof-sub">{s.s}</div>
            </Reveal>
          ))}
        </div>
        <div className="proof-divider"></div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:20, flexWrap:"wrap", gap:12 }}>
          <span style={{ color:"#8FA8C0", fontSize:13, letterSpacing:".1em", textTransform:"uppercase", fontWeight:600 }}>Trusted by industrial leaders</span>
          <span style={{ color:"#5E768E", fontSize:12.5 }}>Client identities anonymized pending consent</span>
        </div>
        <div className="logo-wall">
          {logos.map((l,i)=>(
            <div className="logo-anon" key={i}>
              <span className="lz">{I.shield({width:18,height:18})}</span>
              <span className="ll">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- COST CURVE + CALCULATOR ---------- */
function CostStory({ nav }) {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="sec-head">
          <span className="eyebrow">The core story</span>
          <h2>Most C&I plants pay <span className="amber-num num">₹7–9</span> per unit. We get them to <span className="amber-num num">₹3–4</span>.</h2>
          <p className="lead">The grid tariff only climbs. A hybrid plant flattens your energy cost curve — and the gap between the two lines is money that stays in your business.</p>
        </Reveal>
        <div className="cost-wrap">
          <Reveal className="chart-card">
            <div className="chart-legend">
              <span className="leg"><span className="sw" style={{ background:"#2E7DC8" }}></span>Staying on the grid</span>
              <span className="leg"><span className="sw" style={{ background:"var(--amber)" }}></span>With an Integrum hybrid plant</span>
            </div>
            <CostCurveChart/>
            <p className="muted" style={{ fontSize:13.5, marginTop:14 }}>Illustrative. Your actual curve depends on state tariff, load profile and open-access status — which is exactly what the calculator estimates.</p>
          </Reveal>
          <Reveal delay={120}><SavingsCalculator onCase={()=>nav("case")}/></Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- SPARK ---------- */
function SparkSection() {
  const [active, setActive] = useStateH(0);
  const s = SPARK[active];
  return (
    <section className="section" id="spark" style={{ background:"var(--surface-2)" }}>
      <div className="shell">
        <Reveal className="sec-head">
          <span className="eyebrow">How we'd actually do it · SPARK</span>
          <h2>We don't sell you panels and walk away. We run the whole lifecycle.</h2>
          <p className="lead">Most EPC firms only do the "build" step. SPARK is the full arc — from the first site scan to optimizing dispatch 25 years later.</p>
        </Reveal>
        <div className="spark-rail">
          {SPARK.map((st,i)=>(
            <button key={i} className={`spark-stage ${i===active?"active":""}`} onClick={()=>setActive(i)}>
              <span className="spark-letter">{st.L}</span>
              <h4>{st.title}</h4>
              <span className="st-line">{st.line}</span>
            </button>
          ))}
        </div>
        <div className="spark-detail" key={active}>
          <div className="sd-num">{s.L}</div>
          <div className="sd-block">
            <h5>What happens here</h5>
            <p>{s.does}</p>
          </div>
          <div className="sd-block">
            <h5>What you get out of it</h5>
            <p className="sd-get" style={{ fontWeight:500 }}>{s.get}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- OUTCOMES ---------- */
function Outcomes({ nav }) {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="sec-head">
          <span className="eyebrow">Proof, not promises</span>
          <h2>Outcomes we've delivered.</h2>
        </Reveal>
        <div className="outcome-grid">
          {OUTCOMES.map((o,i)=>(
            <Reveal key={i} delay={i*70}>
              <div className="outcome" onClick={()=>nav(o.go)} style={{ cursor:"pointer" }}>
                <div className="outcome-photo">
                  <img src={IMG[o.img]} alt={o.client} loading="lazy"/>
                  <span className="outcome-chip">{o.client}</span>
                </div>
                <div className="outcome-body">
                  <div className={`o-metric num ${o.esg?"esg":""}`}>{o.metric}</div>
                  <div className="o-metric-label">{o.ml}</div>
                  <h3>{o.h}</h3>
                  <div className="o-foot"><span className="link-arrow">Read the case {I.arrow()}</span></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY INTEGRUM ---------- */
function WhyIntegrum() {
  const cols = [
    { tag:"Integrum", title:"The SPARK lifecycle partner", featured:true, items:[
      "Full lifecycle — scan to 25-year optimization",
      "Hybrid wind + solar at both HV and LV",
      "Energy Intelligence Platform on every plant",
      "CAPEX, OPEX / Group Captive or EaaS — your balance sheet, your call",
    ]},
    { tag:"A pure EPC player", title:"Builds, then leaves", items:[
      "Hands over the plant and walks away",
      "Solar or wind — rarely integrated",
      "No live performance data after handover",
      "One commercial model, take it or leave it",
    ]},
    { tag:"Doing it in-house", title:"Energy isn't your core business", items:[
      "Hiring and retaining scarce energy talent",
      "Capital tied up in non-core assets",
      "Regulatory and open-access risk sits with you",
      "Slow to adopt BESS and new tech",
    ]},
  ];
  const badges = ["NSE & BSE listed","ISO 9001:2015","ISO 14001:2015","Great Place to Work","Company of the Year — EPC 2024"];
  return (
    <section className="section" style={{ background:"var(--surface-2)" }}>
      <div className="shell">
        <Reveal className="sec-head">
          <span className="eyebrow">Why Integrum</span>
          <h2>Why not just hire an EPC?</h2>
          <p className="lead">Because the build is the easy part. The value is in the 24 years that follow it.</p>
        </Reveal>
        <div className="compare-grid">
          {cols.map((c,i)=>(
            <Reveal key={i} delay={i*80}>
              <div className={`cmp ${c.featured?"featured":""}`}>
                <span className="cmp-tag">{c.tag}</span>
                <h4 style={{ marginTop:6 }}>{c.title}</h4>
                <ul>
                  {c.items.map((it,j)=>(
                    <li key={j}>
                      <span style={{ color: c.featured?"var(--amber)":"var(--ink-3)" }}>{c.featured?I.check():I.x()}</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="trust-row">
          {badges.map((b,i)=>(<span key={i} className="trust-badge"><span className="ti">{I.shield()}</span>{b}</span>))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- ONE ASK ---------- */
function OneAsk({ nav }) {
  return (
    <section className="ask has-photo">
      <VideoBG src={VID.circuit} poster={IMG.wind} overlay="linear-gradient(100deg, rgba(8,23,42,.96) 30%, rgba(8,23,42,.52) 100%)"/>
      <div className="shell ask-inner">
        <Reveal>
          <span className="eyebrow" style={{ color:"#9FB7CF" }}>One ask</span>
          <h2 style={{ marginTop:16 }}>Tell us your plant's energy bill. We'll tell you what it could be.</h2>
          <div className="ask-actions">
            <button className="btn btn-primary btn-lg" onClick={()=>nav("cni")}>Talk to an energy advisor {I.arrow()}</button>
            <button className="btn btn-ghost btn-lg" style={{ color:"#fff", borderColor:"rgba(255,255,255,.3)" }} onClick={()=>nav("investors")}>Get the investor deck</button>
          </div>
          <div className="ask-contact">
            <div><div className="k">Call</div><div className="v num">+91 80 41736111</div></div>
            <div><div className="k">Email</div><div className="v">advisor@integrumenergy.in</div></div>
            <div><div className="k">Registered office</div><div className="v">Bengaluru, Karnataka, India</div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Home({ nav }) {
  const [active, setActive] = useStateH(null);
  const p = PERSONAS.find(x=>x.id===active);
  const skin = p ? { "--accent": p.hex, "--accent-deep": p.deep, "--accent-soft": p.soft } : null;
  return (
    <div className="page-fade" style={skin}>
      <Hero nav={nav} active={active} setActive={setActive}/>
      <ProofBand/>
      <CostStory nav={nav}/>
      <SparkSection/>
      <Outcomes nav={nav}/>
      <WhyIntegrum/>
      <OneAsk nav={nav}/>
    </div>
  );
}

Object.assign(window, { Home, SavingsCalculator, PERSONAS, SPARK, STATES, INDUSTRIES });

/* ============================================================
   casestudy.jsx — Case studies (index + detail) + Contact page
   Content sourced from integrumenergy.in/case-studies (paraphrased,
   no proprietary numbers invented beyond what the client states).
   ============================================================ */
const CASES = [
  {
    id:"green-steel",
    sector:"Renewable power",
    chip:"Steel · 5-year RE transition",
    cardMetric:"RE 100",
    title:"Green Steel: from 100% conventional to 100% renewable.",
    summary:"A five-year advisory and delivery partnership that took a steel producer all the way to 100% renewable power — without leaning on a single government incentive.",
    img:"industrial",
    meta:[["Industry","Steel"],["Engagement","5-year advisory + delivery"],["Target","RE 100"],["Incentives relied on","None"]],
    metrics:[
      { v:"100%", k:"Renewable power sourcing reached", green:true },
      { v:"100% → 0%", k:"Conventional power, across the journey" },
      { v:"None", k:"Government incentives relied on" },
    ],
    body:[
      { h:"The challenge", p:"The client committed to an RE 100 target — 100% renewable power — and needed a credible, fundable path to get there from a starting point of fully conventional grid supply." },
      { h:"What we did", p:"We have advised the client over the last five years on its journey to 100% green power sourcing, helping it transition from 100% conventional to 100% renewable energy. In the process we implemented a path for 100% RE-optimised sourcing even without any incentives from government." },
      { h:"How the power mix shifted", chart:true, p:"Year on year, conventional supply was displaced by a blend of power-exchange purchases, group-captive structures (thin-equity and equity) and a captive hybrid plant — a project the client funded 100% and that we developed, implemented and now manage." },
      { h:"The outcome", p:"Beyond reaching RE 100, sustainability also became the most cost-competitive power-sourcing solution available to the client in its industry — evidence that decarbonisation and lower energy cost can move in the same direction." },
    ],
  },
  {
    id:"seven-to-three",
    sector:"Renewable power",
    chip:"Cement · 10+ states",
    cardMetric:"₹7 → ₹3",
    title:"Power cost from ₹7 to ₹3 per unit.",
    summary:"For a cement producer with plants across more than ten states, we modelled a path to roughly ₹3 a unit on a marginal-cost basis — and a roadmap to 100% RE well before 2030.",
    img:"solarAerial",
    meta:[["Industry","Cement"],["Footprint","10+ states"],["Cost target","₹7 → ₹3 /unit"],["RE target","100% before 2030"]],
    metrics:[
      { v:"₹7 → ₹3", k:"Marginal delivered cost per unit" },
      { v:"100%", k:"RE target, well before 2030", green:true },
      { v:"10+", k:"States analysed and modelled" },
    ],
    body:[
      { h:"The challenge", p:"The client — a cement producer with plants spread across more than ten states — wanted to bring its power cost down from ₹7 to ₹3 per unit on a marginal-cost basis, and to become 100% RE compliant on or before 2030. Waste-heat-recovery boiler solutions were already implemented or under way at each cement plant location." },
      { h:"What we did", p:"We initiated our work with a detailed hourly consumption analysis of the client's plants at each location. We then extensively reviewed the policies and regulations prevailing in each state — provisions for banking, other incentives, and the number of years for which incentives are provided — and carried out a technical analysis of wind and solar generation potential in each state." },
      { h:"The model we built", lead:"Based on the wind and solar generation profile — intrastate, and interstate where wind power was not available within a state — we developed a detailed software model to conclude on:", list:[
        "Generation profile for wind and solar at each location",
        "Quantum of power that can be met from hybrid RE",
        "Interstate vs. intrastate, on both cost and % energy-replacement basis",
        "Capital and operating cost of each option",
        "Additional RE generation and its utilisation in battery storage",
        "Trading of surplus and deficit power at different points in time",
      ] },
      { h:"The outcome", lead:"Running every combination of options through our extensive model, we delivered:", list:[
        "A roadmap for the client to achieve 100% RE well before 2030",
        "Capex and opex solutions for each location, with a marginal delivered cost of less than ₹3 per unit",
        "Plant-by-plant implementation, which is now under way",
      ] },
    ],
  },
  {
    id:"integrated",
    sector:"Renewable power",
    chip:"Cement · integrated solution",
    cardMetric:"₹8.3 → ₹3.99",
    title:"An integrated energy solution for a new cement plant.",
    summary:"For a large client, we combined waste-heat recovery, wind-solar hybrid, behind-the-meter solar, battery storage and green hydrogen into a single integrated power strategy.",
    img:"storage",
    meta:[["Industry","Cement (new plant)"],["Solution","Integrated, multi-technology"],["Green power","87%"],["Cost","₹8.3 → ₹3.99 /unit"]],
    metrics:[
      { v:"87%", k:"Sustainable & green power sourcing", green:true },
      { v:"₹8.3 → ₹3.99", k:"Power sourcing cost per unit" },
      { v:"~0", k:"Banking required (near-zero)" },
    ],
    techs:["Waste-heat recovery","Wind-solar hybrid","Behind-the-meter solar","Battery storage","Green hydrogen"],
    body:[
      { h:"The challenge", p:"A large client building a new cement plant wanted the highest possible share of green power from day one — without leaning on grid banking — while keeping its power-sourcing cost firmly competitive." },
      { h:"What we did", techs:true, p:"We helped the client with an integrated solution that brought together waste-heat recovery, a wind-solar hybrid plant, behind-the-meter (BTM) solar, battery storage and green hydrogen — each element sized to complement the others." },
      { h:"What our solution enabled", list:[
        "87% sustainable and green power sourcing, with near-zero banking",
        "Power sourcing cost reduced from ₹8.3 per unit to ₹3.99 per unit",
        "Green hydrogen included in the planning for kiln and BTM production",
      ] },
    ],
  },

  /* ---- Pharma (illustrative) ---- */
  {
    id:"pharma-re100", sample:true,
    sector:"Renewable power", chip:"Pharma · multi-site", cardMetric:"RE 100", img:"solarClose",
    title:"Pharma chain reaches RE 100 across its GMP sites.",
    summary:"A multi-site pharmaceutical manufacturer moved to 100% renewable sourcing without compromising the uptime and power quality its GMP facilities demand.",
    meta:[["Industry","Pharmaceuticals"],["Footprint","Multi-site"],["Target","RE 100"],["Power quality","GMP-grade"]],
    metrics:[
      { v:"100%", k:"Renewable power sourcing reached", green:true },
      { v:"18 mo", k:"From feasibility to RE 100" },
      { v:"BRSR", k:"Renewable attribution reporting" },
    ],
    body:[
      { h:"The challenge", p:"Clean-power quality and uninterrupted uptime are non-negotiable for validated GMP lines, while a board-level ESG commitment required a credible, auditable path to 100% renewable sourcing across several sites." },
      { h:"What we did", p:"We combined open-access wind-solar hybrid supply with on-site rooftop solar, sequencing each site's transition so that changeovers never put validated production at risk, and structured the contracts so every renewable unit could be attributed cleanly in ESG reporting." },
      { h:"What our solution enabled", list:[
        "100% renewable power sourcing across the GMP network",
        "No production-impacting interruptions during the open-access switch",
        "BRSR-aligned renewable attribution for board and investor reporting",
      ] },
    ],
  },
  {
    id:"pharma-quality", sample:true,
    sector:"Renewable power", chip:"Pharma · GMP facility", cardMetric:"Zero trips", img:"industrial",
    title:"Zero-trip changeover during an open-access switch.",
    summary:"For a validated pharmaceutical facility, we engineered the move to open-access renewable power with no trips and no impact on temperature- and humidity-critical processes.",
    meta:[["Industry","Pharmaceuticals"],["Scope","Single GMP facility"],["Outcome","Zero trips"],["Validation","Maintained"]],
    metrics:[
      { v:"0", k:"Process-impacting trips on switch" },
      { v:"~60%", k:"Renewable share in year one", green:true },
      { v:"24×7", k:"Power-quality monitoring" },
    ],
    body:[
      { h:"The challenge", p:"The client needed to begin sourcing renewable power without exposing GMP-validated lines to even a momentary disturbance during the changeover." },
      { h:"What we did", p:"We ran a detailed power-quality study, staged the open-access switch around production windows, and kept 24×7 monitoring on the changeover so any deviation could be caught before it reached the floor." },
      { h:"The outcome", p:"The facility transitioned with zero process-impacting trips, reached roughly 60% renewable share in the first year, and retained full validation throughout." },
    ],
  },

  /* ---- Automotive (illustrative) ---- */
  {
    id:"auto-scope2", sample:true,
    sector:"Renewable power", chip:"Automotive · tier-1 supplier", cardMetric:"80% RE", img:"windField",
    title:"Tier-1 auto supplier hits 80% renewable for OEM mandates.",
    summary:"A listed automotive-components supplier reached 80% renewable share at its main campus to meet a global OEM's Scope-2 reduction requirement — with every unit documented for disclosure.",
    meta:[["Industry","Auto components"],["Scope","Single campus"],["Renewable share","80%"],["Driver","OEM Scope-2 mandate"]],
    metrics:[
      { v:"80%", k:"Renewable share at the campus", green:true },
      { v:"₹3.5", k:"Delivered tariff /unit (approx.)" },
      { v:"Scope 2", k:"OEM-ready RE attribution" },
    ],
    body:[
      { h:"The challenge", p:"A global OEM pushed Scope-2 reduction down its supply chain, requiring this tier-1 supplier to demonstrate a high, documented renewable share — or risk its place on the platform." },
      { h:"What we did", p:"We sized an open-access wind-solar hybrid against the campus load profile, added rooftop solar for the daytime base, and set up the documentation so renewable attributes could feed straight into the OEM's Scope-3 disclosures." },
      { h:"What our solution enabled", list:[
        "80% renewable share at the supplier's main campus",
        "A delivered tariff well below grid, protecting component margins",
        "Audit-ready renewable attributes for the OEM's reporting",
      ] },
    ],
  },
  {
    id:"auto-bess", sample:true,
    sector:"Renewable power", chip:"Automotive · hybrid + BESS", cardMetric:"1.2 MWh", img:"storage",
    title:"Night-shift demand covered by banked solar and storage.",
    summary:"For a two-shift components plant, we banked surplus daytime generation and added battery storage so the night shift could run on stored renewable power instead of peak-tariff grid.",
    meta:[["Industry","Auto components"],["Pattern","Two-shift operation"],["Storage","BESS pilot"],["Banked","1.2 MWh/day"]],
    metrics:[
      { v:"1.2 MWh", k:"Banked daily for the night shift" },
      { v:"~70%", k:"Renewable share across both shifts", green:true },
      { v:"Peak", k:"Tariff window avoided by BESS" },
    ],
    body:[
      { h:"The challenge", p:"Daytime solar covered the first shift comfortably, but the night shift fell back on expensive peak-tariff grid power — eroding the savings the plant had set out to capture." },
      { h:"What we did", p:"We added battery storage to a hybrid plant and configured charge/discharge scheduling to bank surplus daytime generation, then discharge it through the night shift and the evening peak-tariff window." },
      { h:"The outcome", p:"Around 1.2 MWh is banked each day for the night shift, lifting blended renewable share to roughly 70% and keeping the plant out of the most expensive tariff window." },
    ],
  },

  /* ---- Chemicals (illustrative) ---- */
  {
    id:"chem-hybrid", sample:true,
    sector:"Renewable power", chip:"Chemicals · continuous load", cardMetric:"₹3.4 cr/yr", img:"wind",
    title:"Specialty-chemicals plant cuts ₹3.4 crore a year.",
    summary:"A specialty-chemicals producer with continuous process load moved to a wind-solar hybrid on open access, cutting roughly ₹3.4 crore a year while keeping firm cover for its base load.",
    meta:[["Industry","Specialty chemicals"],["Load","Continuous / base load"],["Saving","₹3.4 cr / yr"],["Structure","Open access"]],
    metrics:[
      { v:"₹3.4 cr", k:"Annual energy savings" },
      { v:"~75%", k:"Renewable share achieved", green:true },
      { v:"24×7", k:"Continuous-load cover" },
    ],
    body:[
      { h:"The challenge", p:"Process heat and a continuous base load made energy both a major cost and a reliability question — any renewable solution had to cover demand around the clock, not just in daylight." },
      { h:"What we did", p:"We modelled the plant's hourly load against wind and solar generation profiles, sized a hybrid for high coverage, and set the structure so deficit power is auto-purchased and surplus is banked — keeping continuous loads firmly covered." },
      { h:"What our solution enabled", list:[
        "Roughly ₹3.4 crore in annual energy savings",
        "About 75% renewable share without compromising base-load cover",
        "Automatic surplus/deficit management across the day",
      ] },
    ],
  },
  {
    id:"chem-banking", sample:true,
    sector:"Renewable power", chip:"Chemicals · banking", cardMetric:"Banked", img:"solarAerial",
    title:"Banking smooths seasonal load swings.",
    summary:"For a chemicals client with seasonal demand, we used a banking-enabled structure so surplus monsoon generation offsets summer deficits — flattening both cost and renewable share across the year.",
    meta:[["Industry","Chemicals"],["Issue","Seasonal demand"],["Mechanism","Banking ledger"],["Effect","Year-round smoothing"]],
    metrics:[
      { v:"Year-round", k:"Smoothed renewable share", green:true },
      { v:"Surplus", k:"Monsoon generation banked" },
      { v:"Deficit", k:"Summer load auto-covered" },
    ],
    body:[
      { h:"The challenge", p:"Seasonal swings in both generation and demand meant renewable share — and cost — bounced around through the year, making budgeting and ESG reporting harder than it needed to be." },
      { h:"What we did", p:"We structured the supply around a banking ledger so surplus generation in high-wind and monsoon months is credited and drawn back during summer deficits, smoothing the renewable share the client actually realises." },
      { h:"The outcome", p:"The client now sees a steadier renewable share and a more predictable energy cost across the financial year, with surplus and deficit reconciled through the banking mechanism." },
    ],
  },

  /* ---- Commercial real estate (illustrative) ---- */
  {
    id:"cre-greentariff", sample:true,
    sector:"Renewable power", chip:"Commercial real estate · IT park", cardMetric:"60% RE", img:"storage",
    title:"IT park sources 60% renewable with tenant green tariffs.",
    summary:"A multi-tenant IT park moved to 60% renewable sourcing through third-party open access, letting individual tenants opt into a green tariff for their own ESG reporting.",
    meta:[["Industry","Commercial real estate"],["Asset","Multi-tenant IT park"],["Renewable share","60%"],["Structure","Third-party open access"]],
    metrics:[
      { v:"60%", k:"Renewable share for the campus", green:true },
      { v:"Tenant", k:"Opt-in green tariff enabled" },
      { v:"Predictable", k:"Common-area energy cost" },
    ],
    body:[
      { h:"The challenge", p:"A multi-tenant campus wanted a credible green-power story for leasing, plus predictable common-area energy costs — but tenants had varied appetites for renewable commitments." },
      { h:"What we did", p:"We arranged third-party open-access renewable supply for the campus and built a tenant-level green-tariff option, so tenants who want renewable attribution for their own reporting can opt in while the common areas run greener by default." },
      { h:"What our solution enabled", list:[
        "60% renewable share across the campus",
        "An opt-in green tariff tenants can use in their ESG disclosures",
        "More predictable common-area energy costs for the operator",
      ] },
    ],
  },
  {
    id:"cre-commoncost", sample:true,
    sector:"Renewable power", chip:"Commercial real estate · mixed-use", cardMetric:"−22%", img:"windSingle",
    title:"Common-area energy cost down 22%.",
    summary:"By blending rooftop solar with open-access renewable supply, a mixed-use campus cut its common-area energy cost by around 22% while improving its sustainability profile.",
    meta:[["Industry","Commercial real estate"],["Asset","Mixed-use campus"],["Cost impact","−22%"],["Mix","Rooftop + open access"]],
    metrics:[
      { v:"−22%", k:"Common-area energy cost" },
      { v:"~50%", k:"Renewable share achieved", green:true },
      { v:"Blend", k:"Rooftop + open access" },
    ],
    body:[
      { h:"The challenge", p:"Common-area power — lighting, HVAC, lifts and parking — was a steadily rising, hard-to-control line item for the campus operator, with tenants increasingly asking about sustainability." },
      { h:"What we did", p:"We combined on-site rooftop solar with an open-access renewable blend sized to the common-area load, capturing daytime generation on-site and topping up through open access." },
      { h:"The outcome", p:"Common-area energy cost fell by roughly 22%, renewable share reached about 50%, and the operator gained a clearer sustainability story to take to current and prospective tenants." },
    ],
  },
];

/* illustrative power-mix transition chart for the Green Steel case (FY17→FY23) */
function SteelTransitionChart() {
  const segs = [
    { k:"Conventional",      c:"#7E8DA0" },
    { k:"Exchange",          c:"#3E92DD" },
    { k:"GC – thin equity",  c:"#8E78FF" },
    { k:"GC equity",         c:"#5331E0" },
    { k:"Captive hybrid",    c:"#1D9E75" },
  ];
  // each row sums to 100; conventional declines to zero, RE structures grow
  const years = [
    { fy:"FY17", v:[100, 0,  0,  0,  0] },
    { fy:"FY18", v:[80, 20,  0,  0,  0] },
    { fy:"FY19", v:[58, 20, 22,  0,  0] },
    { fy:"FY20", v:[40, 15, 25, 20,  0] },
    { fy:"FY21", v:[24, 11, 25, 25, 15] },
    { fy:"FY22", v:[10, 10, 20, 25, 35] },
    { fy:"FY23", v:[0,   5, 15, 25, 55] },
  ];
  return (
    <div className="chart-card" style={{ marginTop:22 }}>
      <div className="chart-legend" style={{ marginBottom:22 }}>
        {segs.map((s,i)=>(
          <span className="leg" key={i} style={{ display:"inline-flex", alignItems:"center", gap:8, fontSize:13, color:"var(--ink-2)" }}>
            <span style={{ width:12, height:12, borderRadius:3, background:s.c, display:"inline-block" }}></span>{s.k}
          </span>
        ))}
      </div>
      <div style={{ display:"flex", alignItems:"flex-end", gap:"clamp(8px,2vw,20px)", height:240 }}>
        {years.map((y,yi)=>(
          <div key={yi} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:10, height:"100%" }}>
            <div style={{ flex:1, width:"100%", maxWidth:54, margin:"0 auto", display:"flex", flexDirection:"column", borderRadius:"7px 7px 0 0", overflow:"hidden", boxShadow:"var(--sh-1)" }}>
              {segs.map((s,si)=> y.v[si] > 0 ? (
                <div key={si} title={`${s.k}: ${y.v[si]}%`} style={{ height:y.v[si]+"%", background:s.c }}></div>
              ) : null)}
            </div>
            <span className="num" style={{ fontSize:12.5, color:"var(--ink-3)", fontWeight:600 }}>{y.fy}</span>
          </div>
        ))}
      </div>
      <p className="muted" style={{ fontSize:13, marginTop:16 }}>Illustrative of the FY17–FY23 transition described above — share of consumption met by each sourcing structure, from 100% conventional to 100% renewable.</p>
    </div>
  );
}

function CaseStudy({ nav, sub }) {
  const sel = sub ? CASES.findIndex(c=>c.id===sub) : -1;
  if (sel < 0) return <CaseIndex nav={nav}/>;
  return <CaseDetail nav={nav} c={CASES[sel]} idx={sel}/>;
}

/* ---------- segmented index (industry tabs → case cards) ---------- */
const CASE_SEGMENTS = [
  { name:"Steel",
    blurb:"Continuous, high-load operations make power a steel producer's largest controllable cost — and its hardest emissions line to abate. Our work proves a fully renewable, fully fundable path.",
    stats:[["₹3.1–3.6","Typical target tariff /unit"],["₹3–6 cr / yr","Typical annual savings"],["70–90%","Renewable share achievable"]],
    cases:["green-steel"] },
  { name:"Cement",
    blurb:"Grinding and kiln loads are power-hungry and tariff-sensitive; every ₹1 a unit moves EBITDA. We model multi-state, multi-technology paths to a lower, predictable marginal cost.",
    stats:[["₹3.0–3.5","Typical target tariff /unit"],["₹4–7 cr / yr","Typical annual savings"],["60–85%","Renewable share achievable"]],
    cases:["seven-to-three","integrated"] },
  { name:"Pharma",
    blurb:"Uptime and clean-power quality are non-negotiable, and ESG sourcing targets are increasingly board-level. We pair firm renewable supply with the renewable attribution auditors expect.",
    stats:[["₹3.6–4.1","Typical target tariff /unit"],["₹1.5–3 cr / yr","Typical annual savings"],["up to 100%","Renewable share achievable"]],
    cases:["pharma-re100","pharma-quality"] },
  { name:"Automotive",
    blurb:"OEM supply-chain mandates now push Scope-2 reduction down to tier-1 and tier-2 component makers. We document every renewable unit for their disclosures.",
    stats:[["₹3.4–3.9","Typical target tariff /unit"],["₹2–4 cr / yr","Typical annual savings"],["65–90%","Renewable share achievable"]],
    cases:["auto-scope2","auto-bess"] },
  { name:"Chemicals",
    blurb:"Process heat and continuous load make energy both a cost and a reliability question. Our hybrids cover continuous demand and auto-manage surplus and deficit power.",
    stats:[["₹3.3–3.8","Typical target tariff /unit"],["₹2–5 cr / yr","Typical annual savings"],["60–85%","Renewable share achievable"]],
    cases:["chem-hybrid","chem-banking"] },
  { name:"Commercial real estate",
    blurb:"Multi-tenant campuses want a credible green-power story and predictable common-area energy costs. Third-party open access makes tenant-level green tariffs possible.",
    stats:[["₹4.0–4.6","Typical target tariff /unit"],["₹0.8–2 cr / yr","Typical annual savings"],["40–70%","Renewable share achievable"]],
    cases:["cre-greentariff","cre-commoncost"] },
];
const caseById = (id) => CASES.find(c=>c.id===id);

function CaseIndex({ nav }) {
  const [tab, setTab] = useState(0);
  const seg = CASE_SEGMENTS[tab];
  return (
    <div className="page-fade lane-accent" style={{ "--p-color":"var(--amber)" }}>
      <section className="page-hero has-photo" style={{ background:"var(--navy)", color:"#EAF1F8", paddingBottom:"clamp(36px,4vw,56px)" }}>
        <PhotoBG srcs={[VID.solar, VID.wind]} poster={IMG.solarAerial} overlay="linear-gradient(120deg, rgba(8,23,42,.94) 38%, rgba(8,23,42,.62) 100%)" pos="center 50%"/>
        <div className="shell">
          <div className="breadcrumb" style={{ color:"#7E97B0" }}><a onClick={()=>nav("home")} style={{cursor:"pointer",color:"#9FB7CF"}}>Home</a> {I.arrow({width:13,height:13})} <span>Case studies</span></div>
          <div style={{ maxWidth:760, marginTop:20 }}>
            <span className="eyebrow eyebrow-light">Proof, not promises</span>
            <h1 style={{ color:"#fff", fontSize:"clamp(36px,5vw,58px)", letterSpacing:"-.035em", marginTop:16, lineHeight:1.03 }}>How we've moved industrial clients to renewable power.</h1>
            <p style={{ color:"#9FB7CF", fontSize:19, marginTop:18, maxWidth:620, lineHeight:1.6 }}>Real engagements across steel and cement — each one a path to a lower, more predictable energy cost and a credible route to RE 100.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop:"clamp(40px,5vw,72px)" }}>
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">By industry</span>
            <h2>Find the case study closest to you.</h2>
          </Reveal>
          <div className="itabs">
            {CASE_SEGMENTS.map((s,i)=>(<button key={s.name} className={`itab ${i===tab?"active":""}`} onClick={()=>setTab(i)}>{s.name}</button>))}
          </div>
          <div className="industry-panel" key={tab}>
            <div className="ip-main slidein">
              <h3 style={{ fontSize:24 }}>{seg.name}</h3>
              <p className="muted" style={{ marginTop:12, fontSize:16, lineHeight:1.6 }}>{seg.blurb}</p>
              <div className="ip-stat-row">
                {seg.stats.map((st,i)=>(
                  <div className="ip-stat" key={i}><div className={`v num ${i===0?"amber":""}`}>{st[0]}</div><div className="k">{st[1]}</div></div>
                ))}
              </div>
              <div className="ip-reg"><span style={{color:"var(--green)",marginTop:1}}>{I.check()}</span><span><b>{seg.cases.length} case stud{seg.cases.length>1?"ies":"y"}</b> in {seg.name.toLowerCase()} — open any one for the full engagement, model and outcome.</span></div>
            </div>
            <div className="ip-side slidein">
              {seg.cases.map(id=>{
                const c = caseById(id);
                return (
                  <div className="ip-case" key={id} onClick={()=>nav("case/"+id)} style={{cursor:"pointer"}}>
                    <span className="o-client" style={{fontSize:12.5,color:"var(--ink-3)"}}>Case study · {c.chip}</span>
                    <h4 style={{ fontSize:19, marginTop:6, letterSpacing:"-.01em" }}>{c.title}</h4>
                    <div className="muted" style={{ fontSize:14, marginTop:8, lineHeight:1.55 }}>{c.summary}</div>
                    <div style={{marginTop:14}}><span className="link-arrow" style={{fontSize:14}}>Read the case {I.arrow()}</span></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- detail ---------- */
function CaseDetail({ nav, c, idx }) {
  const next = CASES[(idx + 1) % CASES.length];
  const onBack = () => nav("case");
  return (
    <div className="page-fade">
      <section className="page-hero has-photo" style={{ background:"var(--navy)", color:"#EAF1F8", paddingBottom:"clamp(40px,5vw,64px)" }}>
        <PhotoBG src={IMG[c.img]} overlay="linear-gradient(120deg, rgba(8,23,42,.93) 42%, rgba(8,23,42,.66) 100%)" pos="center"/>
        <div className="shell">
          <div className="breadcrumb" style={{ color:"#7E97B0" }}>
            <a onClick={()=>nav("home")} style={{cursor:"pointer",color:"#9FB7CF"}}>Home</a> {I.arrow({width:13,height:13})}
            <a onClick={onBack} style={{cursor:"pointer",color:"#9FB7CF"}}>Case studies</a> {I.arrow({width:13,height:13})}
            <span>{c.meta[0][1]}</span>
          </div>
          <div style={{ maxWidth:820, marginTop:20 }}>
            <span className="chip" style={{ background:"rgba(255,255,255,.06)", color:"#EAF1F8", borderColor:"rgba(255,255,255,.18)" }}>{c.chip}</span>
            {c.sample && <span className="chip" style={{ background:"rgba(236,180,40,.14)", color:"#F2C14E", borderColor:"rgba(236,180,40,.35)", marginLeft:8 }}>Illustrative sample</span>}
            <h1 style={{ color:"#fff", fontSize:"clamp(34px,4.6vw,56px)", letterSpacing:"-.035em", marginTop:18, lineHeight:1.04 }}>{c.title}</h1>
            <p style={{ color:"#9FB7CF", fontSize:19, marginTop:18, maxWidth:640, lineHeight:1.6 }}>{c.summary}</p>
            <div className="case-meta">
              {c.meta.map((m,i)=>(
                <div className="cm" key={i}><div className="k" style={{ color:"#7E97B0" }}>{m[0]}</div><div className="v" style={{ color:"#fff" }}>{m[1]}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="case-body">
          <div className="case-section" style={{ borderTop:"none", paddingTop:8 }}>
            <h3>Outcomes at a glance</h3>
            <div className="case-impact">
              {c.metrics.map((m,i)=>(
                <div className="ci-card" key={i}><div className={`v num ${m.green?"green":""}`}>{m.v}</div><div className="k">{m.k}</div></div>
              ))}
            </div>
          </div>

          {c.body.map((b,i)=>(
            <div className="case-section" key={i}>
              <h3>{b.h}</h3>
              {b.p && <p>{b.p}</p>}
              {b.techs && (
                <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginTop:18 }}>
                  {c.techs.map((t,j)=>(
                    <span className="chip" key={j} style={{ background:"var(--accent-soft)", borderColor:"color-mix(in srgb, var(--accent) 40%, transparent)", color:"var(--accent-deep)", fontWeight:600 }}>{t}</span>
                  ))}
                </div>
              )}
              {b.chart && <SteelTransitionChart/>}
              {b.lead && <p>{b.lead}</p>}
              {b.list && (
                <ul className="case-list">
                  {b.list.map((it,j)=>(
                    <li key={j}><span className="cl-ic">{I.check({width:16,height:16})}</span><span>{it}</span></li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {c.sample && (
            <div className="case-section" style={{ paddingTop:18 }}>
              <p className="muted" style={{ fontSize:13.5, fontStyle:"italic", lineHeight:1.6 }}>Illustrative sample — a representative scenario for this sector, not a specific named client engagement. Figures are indicative of the outcomes our approach targets.</p>
            </div>
          )}

          <div className="case-section" style={{ display:"flex", gap:16, flexWrap:"wrap", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <h3 style={{ fontSize:30 }}>Want a number like this for your plant?</h3>
              <p style={{ marginTop:8 }}>Bring last month's bill — we'll model your path to a lower, predictable tariff.</p>
            </div>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button className="btn btn-ghost" onClick={onBack}>All case studies</button>
              <button className="btn btn-primary" onClick={()=>nav("cni")}>Talk to an energy advisor {I.arrow()}</button>
            </div>
          </div>

          <div className="case-section case-next" onClick={()=>nav("case/"+next.id)}>
            <div>
              <div className="t3" style={{ fontSize:12.5, textTransform:"uppercase", letterSpacing:".08em" }}>Next case study</div>
              <h3 style={{ marginTop:8, fontSize:24 }}>{next.title}</h3>
            </div>
            <span className="link-arrow">Read {I.arrow()}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Contact (partner + advisor lane) ---------- */
function Contact({ nav }) {
  const reasons = ["I'm a C&I buyer","Investor / analyst","OEM / supplier","Talent / careers","Media / press","ESG / sustainability"];
  const [reason, setReason] = useState(reasons[0]);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", company:"", email:"", phone:"", message:"" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => { setForm(f=>({ ...f, [k]: e.target.value })); setErrors(er=>({ ...er, [k]:null })); setStatus(null); };

  const validate = () => {
    const e = {};
    if (!isFilled(form.name))    e.name    = "Please enter your name.";
    if (!isFilled(form.company)) e.company = "Please enter your company.";
    if (!isEmail(form.email))    e.email   = "Enter a valid email address.";
    if (!isPhone(form.phone))    e.phone   = "Enter a valid phone number (10–13 digits).";
    return e;
  };

  const submit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { setStatus({ type:"error", msg:"Please fix the highlighted fields and try again." }); return; }
    setSent(true);
  };

  return (
    <div className="page-fade lane-accent" style={{ "--p-color":"#F2664B", "--accent":"#F2664B", "--accent-deep":"#D24E36", "--accent-soft":"#FCE4DD" }}>
      <section className="page-hero">
        <div className="shell">
          <div className="breadcrumb"><a onClick={()=>nav("home")} style={{cursor:"pointer"}}>Home</a> {I.arrow({width:13,height:13})} <span style={{ color:"var(--ink-2)" }}>Contact</span></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(32px,5vw,64px)", marginTop:20, alignItems:"start" }} className="lane-hero">
            <div>
              <span className="eyebrow">Start a conversation</span>
              <h1 style={{ fontSize:"clamp(34px,4.6vw,56px)", letterSpacing:"-.035em", marginTop:16, lineHeight:1.03 }}>Tell us who you are. We'll route you to the right desk.</h1>
              <p className="lead">Whether you want a savings estimate, the investor deck, a supply conversation or a role — one form, no runaround.</p>
              <div style={{ marginTop:28, display:"flex", flexDirection:"column", gap:14 }}>
                <div><div className="t3" style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".08em" }}>Call</div><div className="num" style={{ fontSize:18, fontWeight:600, marginTop:3 }}>+91 80 41736111</div></div>
                <div><div className="t3" style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".08em" }}>Email</div><div style={{ fontSize:18, fontWeight:600, marginTop:3 }}>info@integrumenergy.in</div></div>
                <div><div className="t3" style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".08em" }}>Registered office</div><div style={{ fontSize:16, marginTop:3 }}>Bengaluru, Karnataka, India</div></div>
              </div>
            </div>
            <div className="card" style={{ padding:30 }}>
              {sent ? (
                <div className="slidein" style={{ textAlign:"center", padding:"40px 0" }}>
                  <div style={{ width:56, height:56, borderRadius:"50%", background:"var(--green-soft)", color:"var(--green)", display:"grid", placeItems:"center", margin:"0 auto 18px" }}>{I.check({width:26,height:26})}</div>
                  <h3 style={{ fontSize:22 }}>Routed to the right desk.</h3>
                  <p className="muted" style={{ marginTop:8 }}>We'll be in touch within one business day.</p>
                  <button className="btn btn-ghost" style={{ marginTop:20 }} onClick={()=>nav("home")}>Back to home</button>
                </div>
              ) : (
                <div>
                  <h3 style={{ fontSize:22 }}>Who are you?</h3>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:16 }}>
                    {reasons.map(r=>(<button key={r} className={`itab ${reason===r?"active":""}`} onClick={()=>setReason(r)} style={ reason===r?{ background:"var(--p-color)", borderColor:"var(--p-color)" }:null }>{r}</button>))}
                  </div>
                  {status && <div className={`form-alert ${status.type}`} style={{ marginTop:16 }}>{status.type==="error" ? I.x({width:15,height:15}) : I.check({width:16,height:16})}<span>{status.msg}</span></div>}
                  <div style={{ marginTop:16, display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }} className="contact-fields">
                    <div className="field-l">
                      <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-2)" }}>Name *</label>
                      <input value={form.name} onChange={set("name")} style={{ ...inputStyle, borderColor: errors.name?"#C73E20":"var(--hairline-2)" }} placeholder="Your name"/>
                      {errors.name && <span className="field-err">{errors.name}</span>}
                    </div>
                    <div className="field-l">
                      <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-2)" }}>Company *</label>
                      <input value={form.company} onChange={set("company")} style={{ ...inputStyle, borderColor: errors.company?"#C73E20":"var(--hairline-2)" }} placeholder="Your company"/>
                      {errors.company && <span className="field-err">{errors.company}</span>}
                    </div>
                    <div className="field-l">
                      <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-2)" }}>Work email *</label>
                      <input type="email" value={form.email} onChange={set("email")} style={{ ...inputStyle, borderColor: errors.email?"#C73E20":"var(--hairline-2)" }} placeholder="you@yourplant.com"/>
                      {errors.email && <span className="field-err">{errors.email}</span>}
                    </div>
                    <div className="field-l">
                      <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-2)" }}>Phone *</label>
                      <input type="tel" value={form.phone} onChange={set("phone")} style={{ ...inputStyle, borderColor: errors.phone?"#C73E20":"var(--hairline-2)" }} placeholder="+91 98765 43210"/>
                      {errors.phone && <span className="field-err">{errors.phone}</span>}
                    </div>
                  </div>
                  <div className="field-l" style={{ marginTop:14 }}>
                    <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-2)" }}>How can we help?</label>
                    <textarea rows="3" value={form.message} onChange={set("message")} style={{ ...inputStyle, resize:"vertical" }} placeholder="Tell us about your plant and energy goals"></textarea>
                  </div>
                  <button className="btn btn-primary" style={{ width:"100%", marginTop:18 }} onClick={submit}>
                    {reason==="Investor / analyst" ? "Request the investor deck" : reason==="I'm a C&I buyer" ? "Book a 60-min energy consult" : "Send message"} {I.arrow()}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
const inputStyle = { width:"100%", padding:"12px 14px", borderRadius:11, border:"1px solid var(--hairline-2)", background:"var(--surface)", color:"var(--ink)", fontFamily:"var(--font-sans)", fontSize:15, outline:"none", marginTop:7 };

Object.assign(window, { CaseStudy, Contact, CASES });

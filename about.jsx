/* ============================================================
   about.jsx — Company / About Integrum Energy
   Content sourced from integrumenergy.in/about-us (paraphrased).
   ============================================================ */

const ABOUT_STATS = [
  { ic:"bolt",    v:"180",   u:"mn", k:"Annual green units generated" },
  { ic:"shield",  v:"9,100", u:"",   k:"Annual tonnes of CO₂ mitigated" },
  { ic:"factory", v:"12",    u:"+",  k:"Projects completed" },
  { ic:"wind",    v:"4",     u:"mn", k:"Annual trees-equivalent saved" },
];

const STORY_HIGHLIGHTS = [
  { v:"~170 GW", k:"C&I hybrid power requirement — about 50% of India's total consumption" },
  { v:"~2%", k:"Of that met today by wind + solar PPAs combined" },
  { v:"~6 GW", k:"Addressable under credit-rating-driven IPP models" },
  { v:"~70 GW", k:"Hybrid market we're opening up — over 10× larger" },
];

const LEADERS = [
  { photo:"assets/anand-lahoti.png", hex:"#6D4AFF", name:"Anand Lahoti", role:"Founder & CEO",
    bio:"An early champion of the equity-investment-driven group-captive model — the first in India to do so, back in 2016. Anand brings deep skills across investment banking, solution structuring, and project and asset management, beginning his career as an investment banker at a boutique firm.",
    creds:"MBA, IBS Hyderabad · B.Com, St. Xavier's College, Kolkata" },
  { photo:"assets/puneet-goel.png", hex:"#1C6FB5", name:"Puneet Goel", role:"Co-founder & COO",
    bio:"25 years across consulting, financing, product development and scaling organisations — all in energy. Instrumental in scaling two of the country's leading power-trading companies, with deep power-trading and solution skills and relationships across the industry.",
    creds:"Engineer, IIT (BHU) · MBA, IIM Lucknow" },
  { photo:"assets/kg-vijayvargiya.png", hex:"#1D9E75", name:"KG Vijayvargiya", role:"Head, Solutions & Project Sales",
    bio:"Leads solution design and project sales across the C&I portfolio — translating each client's load and regulatory picture into a buildable, fundable energy plan.",
    creds:"" },
  { photo:"assets/ranganatha-hr.png", hex:"#F2664B", name:"Ranganatha HR", role:"Head, Engineering & Projects",
    bio:"Leads engineering and project execution across hybrid wind + solar plants — owning delivery from design through commissioning and into long-term performance.",
    creds:"" },
];

function About({ nav }) {
  return (
    <div className="page-fade lane-accent" style={{ "--p-color":"var(--amber)" }}>
      {/* ---- hero ---- */}
      <section className="page-hero has-photo" style={{ background:"var(--navy)", color:"#EAF1F8", paddingBottom:"clamp(40px,5vw,68px)" }}>
        <VideoBG srcs={[VID.wind, VID.solar]} poster={IMG.windField}
          overlay="linear-gradient(120deg, rgba(8,23,42,.94) 40%, rgba(8,23,42,.60) 100%)" pos="center 50%"/>
        <div className="shell">
          <div className="breadcrumb" style={{ color:"#7E97B0" }}>
            <a onClick={()=>nav("home")} style={{cursor:"pointer",color:"#9FB7CF"}}>Home</a> {I.arrow({width:13,height:13})} <span>Company</span>
          </div>
          <div style={{ maxWidth:820, marginTop:20 }}>
            <span className="eyebrow eyebrow-light">About Integrum Energy</span>
            <h1 style={{ color:"#fff", fontSize:"clamp(36px,5vw,60px)", letterSpacing:"-.035em", marginTop:16, lineHeight:1.02 }}>Sustainability is at the core of everything we build.</h1>
            <p style={{ color:"#C9D6E4", fontSize:19, marginTop:20, maxWidth:680, lineHeight:1.6 }}>We harness the good in renewable energy to create sustainable solutions — with cost minimisation and high RE substitution as the primary drivers.</p>
          </div>
        </div>
      </section>

      {/* ---- impact stats ---- */}
      <section className="section" style={{ paddingTop:"clamp(40px,5vw,72px)" }}>
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">Our impact, every year</span>
            <h2>Real tonnes, real units, real trees.</h2>
          </Reveal>
          <div className="about-stats">
            {ABOUT_STATS.map((s,i)=>(
              <Reveal key={i} delay={i*70}>
                <div className="astat">
                  <div className="ic">{I[s.ic]()}</div>
                  <div className="v num">{s.v}{s.u && <span className="u">{s.u}</span>}</div>
                  <div className="k">{s.k}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- mission ---- */}
      <section className="section" style={{ paddingTop:0 }}>
        <div className="shell">
          <Reveal>
            <div className="about-mission">
              <span className="eyebrow eyebrow-light">Why we exist</span>
              <p>Our aim is to help corporates reduce emissions, grow renewable energy consumption in every form — power, heat and transport — drive social impact and build a circular economy. That pushes us to find energy and solutions beyond today, and help businesses run in harmony with nature.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- our story ---- */}
      <section className="section" style={{ paddingTop:0 }}>
        <div className="shell">
          <div className="story-grid">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h2 style={{ fontSize:"clamp(30px,3.9vw,46px)", letterSpacing:"-.03em", marginTop:12 }}>Expanding who clean energy is actually for.</h2>
              <p className="lead" style={{ marginTop:18 }}>We set out to build a platform with real breadth and depth in renewable energy. Industrial &amp; Commercial demand makes up nearly 170 GW of hybrid power requirement — roughly half the country's total consumption — yet wind and solar PPAs together meet only about 2% of it.</p>
              <p style={{ marginTop:16, color:"var(--ink-2)", fontSize:16.5, lineHeight:1.65 }}>Our analysis shows that today's credit-rating-driven IPP models address only around 6 GW. We're expanding that market in both breadth — including customers who aren't high-investment-grade — and depth, replacing far more of each customer's consumption. Together, that opens the addressable market by more than ten times, to nearly 70 hybrid GW.</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="story-highlights">
                {STORY_HIGHLIGHTS.map((h,i)=>(
                  <div className="shl" key={i}><div className="v num">{h.v}</div><div className="k">{h.k}</div></div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- leadership ---- */}
      <section className="section" style={{ paddingTop:0 }}>
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">Our leadership</span>
            <h2>Experts behind every solution.</h2>
            <p className="muted" style={{ marginTop:12, fontSize:17 }}>A team that has structured, financed, engineered and scaled energy businesses across India.</p>
          </Reveal>
          <div className="leader-grid">
            {LEADERS.map((l,i)=>(
              <Reveal key={i} delay={i*70}>
                <div className="leader-card">
                  <img className="leader-photo" src={l.photo} alt={l.name} loading="lazy" style={{ "--ring":l.hex }}/>
                  <div>
                    <h4>{l.name}</h4>
                    <div className="role">{l.role}</div>
                    <p className="bio">{l.bio}</p>
                    {l.creds && <div className="creds">{l.creds}</div>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* PRI signatory */}
          <Reveal>
            <div className="pri-strip">
              <span className="pri-ic">{I.shield({width:24,height:24})}</span>
              <div style={{ flex:"1 1 320px" }}>
                <div style={{ fontWeight:600, fontSize:16.5, color:"var(--ink)" }}>Signatory to the Principles for Responsible Investment (PRI)</div>
                <div className="muted" style={{ fontSize:14, marginTop:3 }}>A global commitment to integrating responsible, ESG-aligned practice into how we invest and operate.</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="section" style={{ paddingTop:0 }}>
        <div className="shell">
          <Reveal>
            <div className="card" style={{ display:"flex", gap:20, flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", padding:"clamp(28px,3.5vw,44px)" }}>
              <div>
                <h3 style={{ fontSize:"clamp(24px,2.8vw,32px)", letterSpacing:"-.02em" }}>Let's connect and discuss further.</h3>
                <p className="muted" style={{ marginTop:8, fontSize:16.5 }}>Tell us about your sites and load — we'll map your path to lower, greener power.</p>
              </div>
              <button className="btn btn-primary btn-lg" onClick={()=>nav("contact")}>Talk to a consultant {I.arrow()}</button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { About });

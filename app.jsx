/* ============================================================
   app.jsx — router shell, nav, footer, mount (loads last)
   ============================================================ */
const PAGES = {
  home: Home, cni: CnILane, investors: Investors, dashboard: Dashboard, case: CaseStudy, about: About, contact: Contact,
  terms: TermsPage, privacy: PrivacyPage, disclaimer: DisclaimerPage,
};
const PAGE_META = {
  home:       ["Integrum Energy | Wind + Solar Hybrid Power for Industry in India", "Wind + solar hybrid plants for India's industrial businesses — lower, predictable power costs and a credible path to 100% renewable (RE 100)."],
  cni:        ["Cut Your Industrial Power Bill — Wind + Solar Hybrid | Integrum Energy", "Hybrid wind + solar, open access, group captive, BESS and EaaS — engineered to take your industrial tariff toward ₹3 per unit."],
  case:       ["Case Studies — Renewable Power for Steel, Cement & More | Integrum Energy", "Real engagements across steel and cement: from 100% conventional to RE 100, and power cost cut from ₹7 to ₹3 per unit."],
  about:      ["About Integrum Energy — Our Story, Impact & Leadership", "Integrum Energy harnesses renewable energy for India's industry, opening a ~70 GW hybrid market. Meet our team and our impact."],
  investors:  ["Investors — Snapshot, Financials & Governance | Integrum Energy", "Investor snapshot, financials and governance for Integrum Energy Infrastructure Ltd."],
  dashboard:  ["Energy Intelligence Platform | Integrum Energy", "Track live generation, savings and open-access power across your plants on the Integrum Energy Intelligence platform."],
  contact:    ["Contact Integrum Energy — Talk to an Energy Advisor", "Talk to an Integrum Energy consultant about cutting your power cost and reaching 100% renewable. Bengaluru, India."],
  terms:      ["Terms of Use | Integrum Energy", "Terms and conditions governing the use of the Integrum Energy website and services."],
  privacy:    ["Privacy Policy | Integrum Energy", "Our privacy policy describes how Integrum Energy collects, uses and protects your personal data."],
  disclaimer: ["Disclaimer | Integrum Energy", "Disclaimer for the Integrum Energy website. Information is provided for general purposes only."],
};
const NAV_LINKS = [
  { label:"Solutions", page:"cni" },
  { label:"Platform", page:"dashboard" },
  { label:"Case studies", page:"case" },
  { label:"Investors", page:"investors" },
  { label:"Company", page:"about" },
];

/* ---------- global search ---------- */
function buildSearchIndex() {
  const base = [
    { label:"Home", desc:"Overview & live generation", go:"home", kind:"Page" },
    { label:"Solutions", desc:"Cut your energy bill — hybrid, storage, EaaS", go:"cni", kind:"Page" },
    { label:"Platform", desc:"Energy Intelligence dashboard", go:"dashboard", kind:"Page" },
    { label:"Case studies", desc:"Proof across steel, cement & more sectors", go:"case", kind:"Page" },
    { label:"Investors", desc:"Snapshot, financials & governance", go:"investors", kind:"Page" },
    { label:"Company", desc:"Our story, impact & leadership", go:"about", kind:"Page" },
    { label:"Contact an advisor", desc:"Talk to a consultant", go:"contact", kind:"Page" },
  ];
  const cases = (window.CASES || []).map(c => ({ label:c.title, desc:c.chip, go:"case/"+c.id, kind:"Case study" }));
  return base.concat(cases);
}

function SearchModal({ onClose, nav }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const index = useMemo(buildSearchIndex, []);
  const results = useMemo(()=>{
    const s = q.trim().toLowerCase();
    if (!s) return index;
    return index.filter(it => (it.label+" "+it.desc+" "+it.kind).toLowerCase().includes(s));
  }, [q, index]);
  useEffect(()=>{ inputRef.current && inputRef.current.focus(); }, []);
  useEffect(()=>{ setActive(0); }, [q]);
  useEffect(()=>{
    const onKey = (e)=>{
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown") { e.preventDefault(); setActive(a=>Math.min(a+1, results.length-1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a=>Math.max(a-1, 0)); }
      else if (e.key === "Enter" && results[active]) { nav(results[active].go); onClose(); }
    };
    window.addEventListener("keydown", onKey);
    return ()=> window.removeEventListener("keydown", onKey);
  }, [results, active, onClose, nav]);
  const go = (it)=>{ nav(it.go); onClose(); };
  return (
    <div className="search-overlay" onMouseDown={onClose}>
      <div className="search-box" onMouseDown={e=>e.stopPropagation()}>
        <div className="search-head">
          <span style={{ color:"var(--ink-3)" }}>{I.search()}</span>
          <input ref={inputRef} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search pages, case studies, sectors…" aria-label="Search"/>
          <button className="nav-icon" onClick={onClose} aria-label="Close search">{I.x()}</button>
        </div>
        <div className="search-results">
          {results.length === 0 ? (
            <div className="search-empty">No matches for "{q}". Try "case", "investors" or "savings".</div>
          ) : results.map((it,i)=>(
            <div key={it.go+i} className={`search-item ${i===active?"active":""}`} onMouseEnter={()=>setActive(i)} onClick={()=>go(it)}>
              <span style={{ color:"var(--accent-deep)", display:"grid", placeItems:"center", width:22 }}>{it.kind==="Case study" ? I.doc({width:18,height:18}) : I.compass({width:18,height:18})}</span>
              <div style={{ minWidth:0 }}>
                <div style={{ fontWeight:600, fontSize:15, color:"var(--ink)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{it.label}</div>
                <div style={{ fontSize:13, color:"var(--ink-3)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{it.desc}</div>
              </div>
              <span className="search-kind">{it.kind}</span>
            </div>
          ))}
        </div>
        <div className="search-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>
          <span><kbd>↵</kbd> to open</span>
          <span><kbd>esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}

function useTheme() {
  const [theme, setTheme] = useState(()=> localStorage.getItem("ig-theme") || "light");
  useEffect(()=>{
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ig-theme", theme);
  },[theme]);
  return [theme, ()=> setTheme(t=> t==="light"?"dark":"light")];
}

function Nav({ page, nav, theme, toggleTheme, onSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(()=>{
    const onScroll = ()=> setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll); onScroll();
    return ()=> window.removeEventListener("scroll", onScroll);
  },[]);
  useEffect(()=> setMenu(false), [page]);
  // hide global nav on dashboard "app" mode handled inside dashboard; keep marketing nav elsewhere
  return (
    <React.Fragment>
      <nav className={`nav ${scrolled?"scrolled":""}`}>
        <div className="shell nav-inner">
          <a className="nav-logo" onClick={()=>nav("home")} style={{ cursor:"pointer" }}>
            <img className="brand-logo" src="assets/logo-integrum.svg" alt="Integrum Energy"/>
          </a>
          <div className="nav-links">
            {NAV_LINKS.map(l=>(
              <a key={l.label} className={page===l.page?"active":""} onClick={()=>nav(l.page)} style={{ cursor:"pointer" }}>{l.label}</a>
            ))}
          </div>
          <div className="nav-right">
            <button className="nav-icon" onClick={onSearch} title="Search (⌘K)" aria-label="Search">{I.search()}</button>
            <button className="nav-icon" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">{theme==="light"?I.moon():I.sun()}</button>
            <a className="nav-textlink" onClick={()=>nav("dashboard")} style={{ cursor:"pointer" }}>Customer login</a>
            <button className="btn btn-primary" onClick={()=>nav("contact")}>Talk to an advisor</button>
            <button className="nav-icon menu-btn" onClick={()=>setMenu(m=>!m)} aria-label="Menu">{I.menu()}</button>
          </div>
        </div>
      </nav>
      {menu && (
        <div className="mobile-menu">
          {NAV_LINKS.map(l=>(<a key={l.label} onClick={()=>nav(l.page)}>{l.label}</a>))}
          <a onClick={()=>nav("dashboard")}>Customer login</a>
          <button className="btn btn-primary btn-lg" style={{ marginTop:18 }} onClick={()=>nav("contact")}>Talk to an advisor</button>
        </div>
      )}
    </React.Fragment>
  );
}

function Footer({ nav }) {
  const cols = [
    { h:"Solutions", links:[["Cut my energy bill","cni"],["Hybrid wind + solar","cni"],["Energy storage · BESS","cni"],["CAPEX · OPEX · EaaS","cni"]] },
    { h:"Platform", links:[["Energy Intelligence","dashboard"],["Customer login","dashboard"],["Savings calculator","cni"],["Open access tracker","dashboard"]] },
    { h:"Investors", links:[["Investor snapshot","investors"],["Financials & filings","investors"],["Governance","investors"],["ESG / BRSR","investors"]] },
    { h:"Company", links:[["Case studies","case"],["The SPARK difference","home"],["Careers","contact"],["Contact","contact"]] },
  ];
  const badges = ["NSE · BSE listed","ISO 9001:2015","ISO 14001:2015","Great Place to Work","EPC Company of the Year 2024"];
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="brand-chip" style={{ marginBottom:16 }}>
              <img src="assets/logo-integrum.svg" alt="Integrum Energy"/>
            </div>
            <p style={{ color:"#8FA8C0", fontSize:14, maxWidth:280, lineHeight:1.55 }}>Integrum Energy Infrastructure Ltd. — hybrid wind + solar plants and lifecycle energy management for India's industrial businesses.</p>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/integrum-energy/" target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="Integrum Energy on LinkedIn">{I.linkedin({width:17,height:17})}</a>
              <a href="https://www.instagram.com/integrumenergy/" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Integrum Energy on Instagram">{I.instagram({width:17,height:17})}</a>
              <a href="https://x.com/IntegrumEnergy" target="_blank" rel="noopener noreferrer" title="X (Twitter)" aria-label="Integrum Energy on X">{I.twitterx({width:15,height:15})}</a>
            </div>
            <div className="footer-badges">
              {badges.map((b,i)=>(<span className="fbadge" key={i}>{I.shield({width:14,height:14})}{b}</span>))}
            </div>
          </div>
          {cols.map((c,i)=>(
            <div className="footer-col" key={i}>
              <h5>{c.h}</h5>
              {c.links.map((l,j)=>(<a key={j} onClick={()=>nav(l[1])} style={{ cursor:"pointer" }}>{l[0]}</a>))}
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Integrum Energy Infrastructure Ltd. · CIN U40106KA20XXPLCXXXXXX · Bengaluru, India</span>
          <span style={{ display:"flex", gap:18, flexWrap:"wrap" }}>
            <a onClick={()=>nav("privacy")} style={{ cursor:"pointer" }}>Privacy Policy</a>
            <a onClick={()=>nav("terms")} style={{ cursor:"pointer" }}>Terms of Use</a>
            <a onClick={()=>nav("disclaimer")} style={{ cursor:"pointer" }}>Disclaimer</a>
            <a onClick={()=>nav("investors")} style={{ cursor:"pointer" }}>Downloads & resources</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const TWEAK_DEFAULTS = {
    accent: ["#6D4AFF", "#5331E0", "#ECE7FF"],   // [base, deep, soft]
    dark: true,
  };
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const parseHash = () => {
    const raw = (location.hash || "").replace("#", "");
    const [top, ...rest] = raw.split("/");
    return { top: top || "home", sub: rest.join("/") || null };
  };
  const [route, setRoute] = useState(parseHash);
  const page = route.top;

  // apply brand accent live
  useEffect(()=>{
    const r = document.documentElement, [b,d,s] = t.accent || [];
    if (b) { r.style.setProperty("--amber", b); r.style.setProperty("--amber-deep", d); r.style.setProperty("--amber-soft", s); }
  }, [t.accent]);
  // apply theme
  useEffect(()=>{
    document.documentElement.setAttribute("data-theme", t.dark ? "dark" : "light");
  }, [t.dark]);

  const nav = (p) => {
    const [top, ...rest] = p.split("/");
    setRoute({ top: top || "home", sub: rest.join("/") || null });
    history.replaceState(null, "", "#"+p);
    window.scrollTo({ top:0, behavior:"auto" });
  };
  useEffect(()=>{
    const onHash = ()=> setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return ()=> window.removeEventListener("hashchange", onHash);
  },[]);
  // per-page SEO: keep <title> + meta description in sync with the route
  useEffect(()=>{
    const [title, desc] = PAGE_META[page] || PAGE_META.home;
    document.title = title;
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("name","description"); document.head.appendChild(m); }
    m.setAttribute("content", desc);
    let ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", title);
    let ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", desc);
  },[page]);
  const Page = PAGES[page] || Home;
  const isDashApp = page === "dashboard";
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(()=>{
    const onKey = (e)=>{
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen(o=>!o); }
      else if (e.key === "/" && !/input|textarea/i.test((e.target.tagName||"")) ) { e.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return ()=> window.removeEventListener("keydown", onKey);
  },[]);

  const ACCENTS = [
    ["#6D4AFF","#5331E0","#ECE7FF"],  // electric violet
    ["#1F74FF","#0F57D6","#E0ECFF"],  // vivid azure
    ["#E5318B","#C31E70","#FCE0EE"],  // magenta
    ["#F2552D","#C73E20","#FDE3DB"],  // coral
    ["#0FBE96","#0A8C6E","#D5F4EC"],  // teal
  ];
  return (
    <React.Fragment>
      <Nav page={page} nav={nav} theme={t.dark?"dark":"light"} toggleTheme={()=>setTweak("dark", !t.dark)} onSearch={()=>setSearchOpen(true)}/>
      <main key={page}><Page nav={nav} sub={route.sub}/></main>
      {!isDashApp && <Footer nav={nav}/>}
      {searchOpen && <SearchModal nav={nav} onClose={()=>setSearchOpen(false)}/>}
      <TweaksPanel>
        <TweakSection label="Brand accent" />
        <TweakColor label="Accent color" value={t.accent} options={ACCENTS} onChange={(v)=>setTweak("accent", v)} />
        <TweakSection label="Appearance" />
        <TweakToggle label="Dark mode" value={t.dark} onChange={(v)=>setTweak("dark", v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

/* ============================================================
   Legal pages — Terms of Use, Privacy Policy, Disclaimer
   ============================================================ */
function LegalPage({ title, updated, nav, children }) {
  return (
    <div className="page-fade">
      <section className="section" style={{ paddingTop:"clamp(40px,6vw,80px)" }}>
        <div className="shell" style={{ maxWidth:820 }}>
          <div style={{ marginBottom:32 }}>
            <span className="eyebrow">Legal</span>
            <h1 style={{ fontSize:"clamp(30px,4vw,46px)", letterSpacing:"-.03em", marginTop:12 }}>{title}</h1>
            <p className="muted" style={{ marginTop:10, fontSize:14 }}>Last updated: {updated}</p>
          </div>
          <div className="legal-body">{children}</div>
          <div style={{ marginTop:48, paddingTop:28, borderTop:"1px solid var(--hairline)", display:"flex", gap:12, flexWrap:"wrap" }}>
            <button className="btn btn-ghost" onClick={()=>nav("home")}>Back to home</button>
            <button className="btn btn-ghost" onClick={()=>nav("contact")}>Contact us</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function LH({ children }) { return <h2 style={{ fontSize:"clamp(18px,2.2vw,22px)", letterSpacing:"-.02em", marginTop:36, marginBottom:8 }}>{children}</h2>; }
function LH3({ children }) { return <h3 style={{ fontSize:17, fontWeight:600, marginTop:20, marginBottom:6 }}>{children}</h3>; }
function LP({ children }) { return <p style={{ color:"var(--ink-2)", fontSize:16, lineHeight:1.7, marginTop:10 }}>{children}</p>; }
function LUL({ items }) { return <ul style={{ margin:"10px 0 0 0", padding:"0 0 0 20px", display:"flex", flexDirection:"column", gap:6 }}>{items.map((it,i)=><li key={i} style={{ color:"var(--ink-2)", fontSize:15.5, lineHeight:1.6 }}>{it}</li>)}</ul>; }

function TermsPage({ nav }) {
  return (
    <LegalPage title="Terms of Use" updated="August 26, 2022" nav={nav}>
      <LH>Interpretation and Definitions</LH>
      <LH3>Interpretation</LH3>
      <LP>The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</LP>
      <LH3>Definitions</LH3>
      <LP>For the purposes of these Terms and Conditions:</LP>
      <LUL items={[
        'Affiliate means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.',
        "Country refers to: Karnataka, India",
        'Company (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to Integrum Energy Infrastructure Private Limited, 52, 3rd floor, No, Off, 100 Feet Rd, Koramangala 4th Block, Ejipura, Bengaluru, Karnataka 560034.',
        "Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.",
        "Service refers to the Website.",
        'Terms and Conditions (also referred as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service.',
        "Third-party Social Media Service means any services or content provided by a third-party that may be displayed, included or made available by the Service.",
        "Website refers to Integrum Energy, accessible from https://integrumenergy.in",
        "You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.",
      ]}/>

      <LH>Acknowledgment</LH>
      <LP>These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</LP>
      <LP>Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.</LP>
      <LP>By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.</LP>
      <LP>You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.</LP>
      <LP>Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company. Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your personal information when You use the Application or the Website and tells You about Your privacy rights and how the law protects You. Please read Our Privacy Policy carefully before using Our Service.</LP>

      <LH>Links to Other Websites</LH>
      <LP>Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.</LP>
      <LP>The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.</LP>
      <LP>We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.</LP>

      <LH>Termination</LH>
      <LP>We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.</LP>
      <LP>Upon termination, Your right to use the Service will cease immediately.</LP>

      <LH>Limitation of Liability</LH>
      <LP>Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.</LP>
      <LP>To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.</LP>
      <LP>Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party's liability will be limited to the greatest extent permitted by law.</LP>

      <LH>"AS IS" and "AS AVAILABLE" Disclaimer</LH>
      <LP>The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice.</LP>

      <LH>Governing Law</LH>
      <LP>The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.</LP>

      <LH>Disputes Resolution</LH>
      <LP>If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.</LP>

      <LH>For European Union (EU) Users</LH>
      <LP>If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which you are resident in.</LP>

      <LH>United States Legal Compliance</LH>
      <LP>You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.</LP>

      <LH>Severability and Waiver</LH>
      <LH3>Severability</LH3>
      <LP>If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.</LP>
      <LH3>Waiver</LH3>
      <LP>Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not effect a party's ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.</LP>

      <LH>Translation Interpretation</LH>
      <LP>These Terms and Conditions may have been translated if We have made them available to You on our Service. You agree that the original English text shall prevail in the case of a dispute.</LP>

      <LH>Changes to These Terms and Conditions</LH>
      <LP>We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.</LP>
      <LP>By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the website and the Service.</LP>

      <LH>Contact Us</LH>
      <LP>If you have any questions about these Terms and Conditions, You can contact us by email: <a href="mailto:info@integrumenergy.in" style={{ color:"var(--accent)", fontWeight:500 }}>info@integrumenergy.in</a></LP>
    </LegalPage>
  );
}

function PrivacyPage({ nav }) {
  return (
    <LegalPage title="Privacy Policy" updated="August 26, 2022" nav={nav}>
      <LP>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</LP>
      <LP>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</LP>

      <LH>Interpretation and Definitions</LH>
      <LH3>Definitions</LH3>
      <LP>For the purposes of this Privacy Policy:</LP>
      <LUL items={[
        "Account means a unique account created for You to access our Service or parts of our Service.",
        "Company refers to Integrum Energy Infrastructure Private Limited, 52, 3rd floor, No, Off, 100 Feet Rd, Koramangala 4th Block, Ejipura, Bengaluru, Karnataka 560034.",
        "Cookies are small files that are placed on Your computer, mobile device or any other device by a website.",
        "Country refers to: Karnataka, India",
        "Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.",
        "Personal Data is any information that relates to an identified or identifiable individual.",
        "Service refers to the Website.",
        "Service Provider means any natural or legal person who processes the data on behalf of the Company.",
        "Usage Data refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself.",
        "Website refers to Integrum Energy, accessible from https://integrumenergy.in/",
        "You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service.",
      ]}/>

      <LH>Collecting and Using Your Personal Data</LH>
      <LH3>Types of Data Collected — Personal Data</LH3>
      <LP>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to: Email address, First name and last name, Phone number, Usage Data.</LP>

      <LH3>Usage Data</LH3>
      <LP>Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.</LP>

      <LH3>Tracking Technologies and Cookies</LH3>
      <LP>We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information. The technologies We use may include:</LP>
      <LUL items={[
        "Cookies or Browser Cookies — A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent.",
        "Flash Cookies — Certain features of our Service may use local stored objects (or Flash Cookies) to collect and store information about Your preferences or Your activity on our Service.",
        "Web Beacons — Certain sections of our Service and our emails may contain small electronic files known as web beacons.",
      ]}/>

      <LH>Use of Your Personal Data</LH>
      <LP>The Company may use Personal Data for the following purposes:</LP>
      <LUL items={[
        "To provide and maintain our Service, including to monitor the usage of our Service.",
        "To manage Your Account and registration as a user of the Service.",
        "For the performance of a contract.",
        "To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication.",
        "To provide You with news, special offers and general information about other goods, services and events which we offer.",
        "To manage Your requests to Us.",
        "For business transfers.",
        "For data analysis, identifying usage trends, and to evaluate and improve our Service.",
      ]}/>

      <LH>Retention of Your Personal Data</LH>
      <LP>The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.</LP>

      <LH>Transfer of Your Personal Data</LH>
      <LP>Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy.</LP>

      <LH>Disclosure of Your Personal Data</LH>
      <LH3>Business Transactions</LH3>
      <LP>If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.</LP>
      <LH3>Law Enforcement</LH3>
      <LP>Under certain circumstances, the Company may be required to disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities.</LP>

      <LH>Security of Your Personal Data</LH>
      <LP>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</LP>

      <LH>Children's Privacy</LH>
      <LP>Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us.</LP>

      <LH>Links to Other Websites</LH>
      <LP>Our Service may contain links to other websites that are not operated by Us. If You click on a third party link, You will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site You visit. We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.</LP>

      <LH>Changes to this Privacy Policy</LH>
      <LP>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page. We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.</LP>

      <LH>Contact Us</LH>
      <LP>If you have any questions about this Privacy Policy, You can contact us by email: <a href="mailto:info@integrumenergy.in" style={{ color:"var(--accent)", fontWeight:500 }}>info@integrumenergy.in</a></LP>
    </LegalPage>
  );
}

function DisclaimerPage({ nav }) {
  return (
    <LegalPage title="Disclaimer" updated="August 26, 2022" nav={nav}>
      <LH>Interpretation and Definitions</LH>
      <LH3>Definitions</LH3>
      <LP>For the purposes of this Disclaimer:</LP>
      <LUL items={[
        "Company refers to Integrum Energy Infrastructure Private Limited, 52, 3rd floor, No, Off, 100 Feet Rd, Koramangala 4th Block, Ejipura, Bengaluru, Karnataka 560034.",
        "Service refers to the Website.",
        "You means the individual accessing the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.",
        "Website refers to Integrum Energy, accessible from https://integrumenergy.in",
      ]}/>

      <LH>Disclaimer</LH>
      <LP>The information contained on the Service is for general information purposes only.</LP>
      <LP>The Company assumes no responsibility for errors or omissions in the contents of the Service.</LP>
      <LP>In no event shall the Company be liable for any special, direct, indirect, consequential, or incidental damages or any damages whatsoever, whether in an action of contract, negligence or other tort, arising out of or in connection with the use of the Service or the contents of the Service. The Company reserves the right to make additions, deletions, or modifications to the contents on the Service at any time without prior notice.</LP>
      <LP>The Company does not warrant that the Service is free of viruses or other harmful components.</LP>

      <LH>External Links Disclaimer</LH>
      <LP>The Service may contain links to external websites that are not provided or maintained by or in any way affiliated with the Company.</LP>
      <LP>Please note that the Company does not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.</LP>

      <LH>Errors and Omissions Disclaimer</LH>
      <LP>The information given by the Service is for general guidance on matters of interest only. Even if the Company takes every precaution to insure that the content of the Service is both current and accurate, errors can occur. Plus, given the changing nature of laws, rules and regulations, there may be delays, omissions or inaccuracies in the information contained on the Service.</LP>
      <LP>The Company is not responsible for any errors or omissions, or for the results obtained from the use of this information.</LP>

      <LH>Fair Use Disclaimer</LH>
      <LP>The Company may use copyrighted material which has not always been specifically authorized by the copyright owner. The Company is making such material available for criticism, comment, news reporting, teaching, scholarship, or research.</LP>
      <LP>The Company believes this constitutes a "fair use" of any such copyrighted material as provided for in section 107 of the United States Copyright law.</LP>
      <LP>If You wish to use copyrighted material from the Service for your own purposes that go beyond fair use, You must obtain permission from the copyright owner.</LP>

      <LH>Views Expressed Disclaimer</LH>
      <LP>The Service may contain views and opinions which are those of the authors and do not necessarily reflect the official policy or position of any other author, agency, organization, employer or company, including the Company.</LP>
      <LP>Comments published by users are their sole responsibility and the users will take full responsibility, liability and blame for any libel or litigation that results from something written in or as a direct result of something written in a comment. The Company is not liable for any comment published by users and reserves the right to delete any comment for any reason whatsoever.</LP>

      <LH>No Responsibility Disclaimer</LH>
      <LP>The information on the Service is provided with the understanding that the Company is not herein engaged in rendering legal, accounting, tax, or other professional advice and services. As such, it should not be used as a substitute for consultation with professional accounting, tax, legal or other competent advisers.</LP>
      <LP>In no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever arising out of or in connection with your access or use or inability to access or use the Service.</LP>

      <LH>"Use at Your Own Risk" Disclaimer</LH>
      <LP>All information in the Service is provided "as is", with no guarantee of completeness, accuracy, timeliness or of the results obtained from the use of this information, and without warranty of any kind, express or implied, including, but not limited to warranties of performance, merchantability and fitness for a particular purpose.</LP>
      <LP>The Company will not be liable to You or anyone else for any decision made or action taken in reliance on the information given by the Service or for any consequential, special or similar damages, even if advised of the possibility of such damages.</LP>

      <LH>Contact Us</LH>
      <LP>If you have any questions about this Disclaimer, You can contact us by email: <a href="mailto:info@integrumenergy.in" style={{ color:"var(--accent)", fontWeight:500 }}>info@integrumenergy.in</a></LP>
    </LegalPage>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);

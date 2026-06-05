/* ============================================================
   app.jsx — router shell, nav, footer, mount (loads last)
   ============================================================ */
const PAGES = {
  home: Home, cni: CnILane, investors: Investors, dashboard: Dashboard, case: CaseStudy, about: About, contact: Contact,
};
const PAGE_META = {
  home:      ["Integrum Energy | Wind + Solar Hybrid Power for Industry in India", "Wind + solar hybrid plants for India's industrial businesses — lower, predictable power costs and a credible path to 100% renewable (RE 100)."],
  cni:       ["Cut Your Industrial Power Bill — Wind + Solar Hybrid | Integrum Energy", "Hybrid wind + solar, open access, group captive, BESS and EaaS — engineered to take your industrial tariff toward ₹3 per unit."],
  case:      ["Case Studies — Renewable Power for Steel, Cement & More | Integrum Energy", "Real engagements across steel and cement: from 100% conventional to RE 100, and power cost cut from ₹7 to ₹3 per unit."],
  about:     ["About Integrum Energy — Our Story, Impact & Leadership", "Integrum Energy harnesses renewable energy for India's industry, opening a ~70 GW hybrid market. Meet our team and our impact."],
  investors: ["Investors — Snapshot, Financials & Governance | Integrum Energy", "Investor snapshot, financials and governance for Integrum Energy Infrastructure Ltd."],
  dashboard: ["Energy Intelligence Platform | Integrum Energy", "Track live generation, savings and open-access power across your plants on the Integrum Energy Intelligence platform."],
  contact:   ["Contact Integrum Energy — Talk to an Energy Advisor", "Talk to an Integrum Energy consultant about cutting your power cost and reaching 100% renewable. Bengaluru, India."],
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
            <a onClick={()=>nav("home")} style={{ cursor:"pointer" }}>Privacy</a>
            <a onClick={()=>nav("home")} style={{ cursor:"pointer" }}>Terms & legal</a>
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

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);

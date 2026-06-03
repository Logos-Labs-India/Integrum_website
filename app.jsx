/* ============================================================
   app.jsx — router shell, nav, footer, mount (loads last)
   ============================================================ */
const PAGES = {
  home: Home, cni: CnILane, investors: Investors, dashboard: Dashboard, case: CaseStudy, contact: Contact,
};
const NAV_LINKS = [
  { label:"Solutions", page:"cni" },
  { label:"Platform", page:"dashboard" },
  { label:"Case studies", page:"case" },
  { label:"Investors", page:"investors" },
  { label:"Company", page:"contact" },
];

function useTheme() {
  const [theme, setTheme] = useState(()=> localStorage.getItem("ig-theme") || "light");
  useEffect(()=>{
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ig-theme", theme);
  },[theme]);
  return [theme, ()=> setTheme(t=> t==="light"?"dark":"light")];
}

function Nav({ page, nav, theme, toggleTheme }) {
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
            <img className="brand-logo" src="assets/integrum-logo.png" alt="Integrum Energy"/>
          </a>
          <div className="nav-links">
            {NAV_LINKS.map(l=>(
              <a key={l.label} className={page===l.page?"active":""} onClick={()=>nav(l.page)} style={{ cursor:"pointer" }}>{l.label}</a>
            ))}
          </div>
          <div className="nav-right">
            <button className="nav-icon" title="Search" aria-label="Search">{I.search()}</button>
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
              <img src="assets/integrum-logo.png" alt="Integrum Energy"/>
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
  const Page = PAGES[page] || Home;
  const isDashApp = page === "dashboard";

  const ACCENTS = [
    ["#6D4AFF","#5331E0","#ECE7FF"],  // electric violet
    ["#1F74FF","#0F57D6","#E0ECFF"],  // vivid azure
    ["#E5318B","#C31E70","#FCE0EE"],  // magenta
    ["#F2552D","#C73E20","#FDE3DB"],  // coral
    ["#0FBE96","#0A8C6E","#D5F4EC"],  // teal
  ];
  return (
    <React.Fragment>
      <Nav page={page} nav={nav} theme={t.dark?"dark":"light"} toggleTheme={()=>setTweak("dark", !t.dark)}/>
      <main key={page}><Page nav={nav} sub={route.sub}/></main>
      {!isDashApp && <Footer nav={nav}/>}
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

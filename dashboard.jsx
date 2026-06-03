/* ============================================================
   dashboard.jsx — customer login + sample dashboard
   ============================================================ */
function Dashboard({ nav }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");

  if (!loggedIn) {
    return (
      <div className="page-fade lane-accent" style={{ "--p-color":"#004A7A", "--accent":"#004A7A", "--accent-deep":"#14517F", "--accent-soft":"#D6E7F4" }}>
        <div className="login-wrap">
          <div className="login-aside">
            <PhotoBG src={IMG.solarAerial} overlay="linear-gradient(160deg, rgba(8,23,42,.88), rgba(8,23,42,.82))" pos="center"/>
            <div style={{ position:"relative" }}>
              <div className="brand-chip" style={{ alignSelf:"flex-start" }}><img src="assets/integrum-logo.png" alt="Integrum Energy"/></div>
            </div>
            <div style={{ position:"relative" }}>
              <span className="cc-live" style={{ color:"#7FE3C9" }}><span className="pulse-dot"></span> Live across your plants</span>
              <h2 style={{ color:"#fff", fontSize:"clamp(30px,3.6vw,44px)", marginTop:18, letterSpacing:"-.03em", lineHeight:1.05 }}>Your energy. Visible, intelligent, always on.</h2>
              <p style={{ color:"#9FB7CF", fontSize:17, marginTop:18, maxWidth:420, lineHeight:1.6 }}>Generation, consumption, banking ledger and BESS dispatch — every kilowatt-hour, accounted for.</p>
            </div>
            <div style={{ position:"relative", display:"flex", gap:28, flexWrap:"wrap" }}>
              <div><div className="num" style={{ fontFamily:"var(--font-display)", fontSize:30, color:"#fff", fontWeight:600 }}>33</div><div style={{ color:"#7E97B0", fontSize:13 }}>plants monitored</div></div>
              <div><div className="num" style={{ fontFamily:"var(--font-display)", fontSize:30, color:"#fff", fontWeight:600 }}>24×7</div><div style={{ color:"#7E97B0", fontSize:13 }}>live telemetry</div></div>
              <div><div className="num" style={{ fontFamily:"var(--font-display)", fontSize:30, color:"#fff", fontWeight:600 }}>&lt;5s</div><div style={{ color:"#7E97B0", fontSize:13 }}>data latency</div></div>
            </div>
          </div>
          <div className="login-form-wrap">
            <div className="login-form">
              <h2 style={{ fontSize:30 }}>Customer login</h2>
              <p className="muted" style={{ marginTop:8, marginBottom:28 }}>Sign in to your Energy Intelligence dashboard.</p>
              <div className="field-l"><label>Work email</label><input type="email" placeholder="you@yourplant.com" value={email} onChange={e=>setEmail(e.target.value)}/></div>
              <div className="field-l"><label>Password</label><input type="password" placeholder="••••••••"/></div>
              <div className="login-meta">
                <label style={{ display:"flex", alignItems:"center", gap:8, color:"var(--ink-2)" }}><input type="checkbox" style={{ width:"auto" }}/> Keep me signed in</label>
                <a className="link-arrow" style={{ fontSize:13.5, cursor:"pointer" }}>Forgot password?</a>
              </div>
              <button className="btn" style={{ width:"100%", background:"var(--p-customer)", color:"#fff" }} onClick={()=>setLoggedIn(true)}>Sign in {I.arrow()}</button>
              <div style={{ textAlign:"center", marginTop:18, fontSize:13.5, color:"var(--ink-3)" }}>First-time login? <a className="link-arrow" style={{ fontSize:13.5, display:"inline-flex", cursor:"pointer" }}>Activate your account</a></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <DashboardApp nav={nav} onLogout={()=>setLoggedIn(false)}/>;
}

function DashboardApp({ nav, onLogout }) {
  const strip = [
    { k:"Today's generation", v:"38,420", u:"kWh", delta:"+6.2% vs yesterday", up:true, icon:"bolt" },
    { k:"Today's consumption", v:"31,180", u:"kWh", delta:"81% met by renewables", up:true, icon:"gauge" },
    { k:"Banking position", v:"+7,240", u:"units", delta:"Net credited today", up:true, icon:"trendUp" },
  ];
  const ledger = [
    ["Units credited (export)", "+12,480", "var(--green)"],
    ["Units drawn (import)", "−5,240", "var(--ink)"],
    ["Opening balance", "1,84,320", "var(--ink)"],
    ["Closing balance", "1,91,560", "var(--p-customer)"],
  ];
  const alerts = [
    { t:"Inverter 3B back online", m:"Pune plant · auto-recovered", time:"12m", c:"var(--green)" },
    { t:"Scheduled maintenance", m:"Hubli site · Sat 06:00–09:00", time:"2h", c:"#6D4AFF" },
    { t:"Peak-tariff window approaching", m:"BESS will discharge 18:00–22:00", time:"4h", c:"#3E6FD6" },
    { t:"Monthly BRSR report ready", m:"April generation & tCO₂e", time:"1d", c:"var(--p-customer)" },
  ];

  return (
    <div className="dash page-fade lane-accent" style={{ "--p-color":"#004A7A", "--accent":"#004A7A", "--accent-deep":"#14517F" }}>
      <div className="shell">
        <div className="dash-top">
          <div>
            <span className="cc-live" style={{ color:"var(--p-customer)" }}><span className="pulse-dot" style={{ background:"var(--p-customer)" }}></span> Live · all systems nominal</span>
            <h2 style={{ fontSize:28, marginTop:8 }}>Good afternoon, Ramesh.</h2>
            <p className="muted" style={{ fontSize:14.5 }}>Sterling Cement · 3 sites · 24 MWp hybrid</p>
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <span className="chip">Apr 2026 ▾</span>
            <button className="btn btn-ghost" onClick={onLogout}>Sign out</button>
          </div>
        </div>

        <div className="dash-strip">
          {strip.map((s,i)=>(
            <div className="dstat" key={i}>
              <div className="k"><span style={{ color:"var(--p-customer)" }}>{I[s.icon]({width:18,height:18})}</span>{s.k}</div>
              <div className="v num">{s.v}<span className="u">{s.u}</span></div>
              <div className={`delta ${s.up?"up":"down"} num`}>{s.delta}</div>
            </div>
          ))}
        </div>

        <div className="dash-main" style={{ paddingBottom:48 }}>
          <div className="dpanel">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div><h4>Generation — last 24 hours</h4><div className="dpanel-sub">Hybrid output across all 3 sites · MW</div></div>
              <span className="chip" style={{ fontSize:12 }}>Peak 5.4 MW · 12:40</span>
            </div>
            <div style={{ marginTop:18 }}><GenerationChart color="#004A7A"/></div>
          </div>

          <div className="dash-col">
            <div className="dpanel">
              <h4>Banking ledger</h4>
              <div className="dpanel-sub">Units credited vs. drawn · today</div>
              <div style={{ marginTop:10 }}>
                {ledger.map((r,i)=>(
                  <div className="ledger-row" key={i} style={ i===ledger.length-1 ? { borderTop:"1px solid var(--hairline)", borderBottom:"none", marginTop:4, paddingTop:14 } : null }>
                    <span style={{ color:"var(--ink-2)" }}>{r[0]}</span>
                    <span className="lr-v num" style={{ color:r[2] }}>{r[1]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="dpanel">
              <h4>BESS state</h4>
              <div className="dpanel-sub">Charge level & last dispatch</div>
              <div className="bess-ring">
                <BessRing pct={68}/>
                <div>
                  <div style={{ fontSize:14, color:"var(--ink-2)" }}>Last action</div>
                  <div style={{ fontWeight:600, marginTop:2 }}>Charged on surplus</div>
                  <div className="muted" style={{ fontSize:13, marginTop:6 }}>13:10 · 1.2 MWh stored</div>
                  <div className="chip" style={{ marginTop:10, fontSize:12, color:"var(--green)", borderColor:"var(--green-soft)" }}><span className="pulse-dot"></span>Next: discharge at peak 18:00</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="dpanel" style={{ marginBottom:56 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div><h4>Alerts & messages</h4><div className="dpanel-sub">System notices and maintenance</div></div>
            <span style={{ display:"inline-flex", color:"var(--ink-3)" }}>{I.bell()}</span>
          </div>
          <div style={{ marginTop:10 }}>
            {alerts.map((a,i)=>(
              <div className="alert-row" key={i}>
                <span className="alert-dot" style={{ background:a.c }}></span>
                <div><div className="ar-t">{a.t}</div><div className="ar-m">{a.m}</div></div>
                <span className="ar-time num">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Dashboard });

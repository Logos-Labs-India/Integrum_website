/* ============================================================
   dataviz.jsx — hooks, icons, charts, counters, India map
   Exposes components on window for other babel scripts.
   ============================================================ */
const { useState, useEffect, useRef, useMemo } = React;

/* ---------- hooks ---------- */
function useInView(opts) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < (window.innerHeight || 800) * 0.92 && r.bottom > 0;
    };
    if (inView()) { setSeen(true); return; }          // already visible on mount
    let done = false;
    const reveal = () => { if (done) return; done = true; setSeen(true); cleanup(); };
    const onScroll = () => { if (inView()) reveal(); };  // works even if IO is frame-paused
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) reveal(); },
      { threshold: 0.12, ...(opts || {}) });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    function cleanup() { io.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); }
    return cleanup;
  }, []);
  return [ref, seen];
}

function Reveal({ children, delay = 0, as = "div", className = "", ...rest }) {
  const [ref, seen] = useInView();
  const Tag = as;
  return (
    <Tag ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`}
         style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/* count-up that triggers when in view */
function useCountUp(target, { dur = 1400, decimals = 0, start = 0 } = {}) {
  const [ref, seen] = useInView();
  const [val, setVal] = useState(start);
  useEffect(() => {
    if (!seen) return;
    let raf, t0, done = false;
    const finish = () => { if (!done) { done = true; setVal(target); } };
    const tick = (t) => {
      if (!t0) t0 = t;
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(start + (target - start) * eased);
      if (p < 1) raf = requestAnimationFrame(tick); else done = true;
    };
    raf = requestAnimationFrame(tick);
    // guarantee the end state even if rAF is paused (unfocused/background load)
    const fallback = setTimeout(finish, dur + 250);
    return () => { cancelAnimationFrame(raf); clearTimeout(fallback); };
  }, [seen, target]);
  const formatted = useMemo(() => {
    const n = decimals ? val.toFixed(decimals) : Math.round(val);
    return Number(n).toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }, [val]);
  return [ref, formatted];
}

/* ---------- icon set (stroke, 1.6) ---------- */
const I = {
  factory: (p) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 21h18M4 21V9l5 3V9l5 3V7l5 3v11"/><path d="M4 21V6"/></svg>,
  trendUp: (p) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 17l6-6 4 4 8-8"/><path d="M21 7v5h-5"/></svg>,
  gauge: (p) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 13l4-4"/><path d="M3.5 18a9 9 0 1 1 17 0"/><circle cx="12" cy="13" r="1.4" fill="currentColor" stroke="none"/></svg>,
  handshake: (p) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M11 17l-2 2-3-3 2-2"/><path d="M13 7l3-2 5 5-2 2-3-1-4 4-2-2 3-3"/><path d="M3 10l3-3 4 1"/></svg>,
  arrow: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  arrowUR: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 17L17 7M8 7h9v9"/></svg>,
  check: (p) => <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 6L9 17l-5-5"/></svg>,
  x: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  plus: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  search: (p) => <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>,
  sun: (p) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>,
  moon: (p) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z"/></svg>,
  doc: (p) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>,
  download: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v12M7 11l5 5 5-5M5 21h14"/></svg>,
  bolt: (p) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>,
  shield: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>,
  battery: (p) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="8" width="17" height="9" rx="2"/><path d="M22 11v3"/><path d="M6 12.5l2.5-2 -1 3 2.5-2"/></svg>,
  wind: (p) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8a2.5 2.5 0 1 1-2.5 2.5"/></svg>,
  bell: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/></svg>,
  pin: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>,
  menu: (p) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" {...p}><path d="M3 6h18M3 12h18M3 18h18"/></svg>,
  compass: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>,
  arrowDown: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 5v14M6 13l6 6 6-6"/></svg>,
  linkedin: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.5 8.65 21 11.1 21 14.3V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z"/></svg>,
  instagram: (p) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>,
  twitterx: (p) => <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...p}><path d="M17.53 3H20.5l-6.49 7.42L21.75 21h-5.96l-4.67-6.1L5.77 21H2.8l6.94-7.93L2.25 3h6.11l4.22 5.58zM16.48 19.2h1.65L7.6 4.7H5.83z"/></svg>,
};

/* ---------- shared form validators ---------- */
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((v || "").trim());
const isPhone = (v) => /^\+?\d{10,13}$/.test((v || "").replace(/[\s\-()]/g, ""));
const isFilled = (v) => !!(v && String(v).trim().length);

/* logo mark — abstract "I" + sun/wind motif */
function LogoMark({ size = 30 }) {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="8" fill="var(--navy)"/>
      <circle cx="16" cy="16" r="6" fill="none" stroke="var(--amber)" strokeWidth="2"/>
      <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M16 13v6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/>
    </svg>
  );
}

/* ---------- sparkline ---------- */
function Sparkline({ data, w = 320, h = 60, color = "#6D4AFF", fill = true }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((d, i) => [ (i/(data.length-1))*w, h - ((d-min)/(max-min || 1))*(h-8) - 4 ]);
  const line = pts.map((p,i)=> (i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;
  const id = useMemo(()=>"sg"+Math.random().toString(36).slice(2,7),[]);
  return (
    <svg className="spark-svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} stopOpacity="0.28"/>
        <stop offset="1" stopColor={color} stopOpacity="0"/>
      </linearGradient></defs>
      {fill && <path d={area} fill={`url(#${id})`}/>}
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="3" fill={color}/>
    </svg>
  );
}

/* ---------- live MW counter (homepage card) ---------- */
function LiveCounter() {
  const [mw, setMw] = useState(42.8);
  const [ago, setAgo] = useState(12);
  const [pulse, setPulse] = useState(false);
  const [curve, setCurve] = useState(() => {
    // a day generation curve, ramps up midday
    return Array.from({length: 32}, (_,i) => {
      const x = i/31; const bell = Math.exp(-Math.pow((x-0.52)*3.1,2));
      return +(bell*44 + Math.random()*3).toFixed(1);
    });
  });
  const [co2Ref, co2] = useCountUp(184500, { dur: 1800 });

  useEffect(() => {
    const id = setInterval(() => {
      setMw(v => {
        const nv = Math.max(38, Math.min(47, v + (Math.random()-0.45)*1.4));
        return +nv.toFixed(1);
      });
      setAgo(0); setPulse(true); setTimeout(()=>setPulse(false), 700);
    }, 4200);
    const id2 = setInterval(()=> setAgo(a => a+1), 1000);
    return () => { clearInterval(id); clearInterval(id2); };
  }, []);

  const wind = (mw * 0.42), solar = (mw * 0.58), bess = 68;
  return (
    <div className="counter-card">
      <VideoBG src={VID.grid} poster={IMG.solarAerial} overlay="linear-gradient(125deg, rgba(8,23,42,.91) 42%, rgba(8,23,42,.76) 100%)"/>
      <div className="cc-head">
        <span className="cc-live"><span className="pulse-dot"></span> Live · 33 plants</span>
        <span className="t3" style={{color:"#8AA0B8", fontSize:12}}>Energy Intelligence Platform</span>
      </div>
      <div style={{marginTop:20, transition:"transform .3s", transform: pulse?"scale(1.015)":"none"}}>
        <div className="cc-big cc-n1 num" style={{color: pulse ? "var(--accent)" : "#fff", transition:"color .4s"}}>
          {mw.toFixed(1)}<span className="cc-unit">MW</span>
        </div>
        <div className="cc-label">being generated right now across 33 hybrid plants</div>
      </div>

      <div className="cc-sources">
        {[
          { k:"Wind", v:wind.toFixed(1)+" MW", pct:42, c:"#3E92DD" },
          { k:"Solar", v:solar.toFixed(1)+" MW", pct:58, c:"#F5B81C" },
          { k:"Storage", v:bess+"%", pct:bess, c:"#5DCAA5" },
        ].map((s,i)=>(
          <div className="cc-src" key={i}>
            <div className="cc-src-top"><span className="cc-src-k">{s.k}</span><span className="cc-src-v num">{s.v}</span></div>
            <div className="cc-src-bar"><div style={{ width:s.pct+"%", background:s.c }}></div></div>
          </div>
        ))}
      </div>

      <div className="cc-divider"></div>
      <div className="cc-co2row">
        <div>
          <div ref={co2Ref} className="cc-big cc-n2 num">
            {co2}<span className="cc-unit">tCO₂e</span>
          </div>
          <div className="cc-label">carbon avoided this year · ≈ 1.4M trees</div>
        </div>
        <Sparkline data={curve} w={150} h={48} color="#5DCAA5"/>
      </div>
      <div className="cc-foot">
        <span><span className="pulse-dot" style={{background:"var(--accent)"}}></span> Updated {ago === 0 ? "just now" : ago + "s ago"}</span>
        <span className="cc-foot-link">Open live platform {I.arrow({width:14,height:14})}</span>
      </div>
    </div>
  );
}
/* fix: co2 ref attach */
LiveCounter.displayName = "LiveCounter";

/* ---------- cost curve chart ---------- */
function CostCurveChart() {
  const [ref, seen] = useInView();
  const w = 520, h = 300, pad = { l: 44, r: 20, t: 24, b: 36 };
  const years = [0,1,2,3,4,5];
  const before = [7.0, 7.6, 8.1, 8.7, 9.2, 9.8];   // ₹/unit climbing
  const after  = [7.0, 4.1, 3.6, 3.4, 3.3, 3.2];   // drops after Integrum
  const maxY = 10, minY = 0;
  const X = (i)=> pad.l + (i/5)*(w-pad.l-pad.r);
  const Y = (v)=> pad.t + (1-(v-minY)/(maxY-minY))*(h-pad.t-pad.b);
  const path = (arr)=> arr.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(v).toFixed(1)).join(" ");
  const gap = `${path(before)} L ${X(5)} ${Y(after[5])} ${after.slice().reverse().map((v,i)=>"L "+X(5-i)+" "+Y(v)).join(" ")} Z`;
  const dash = seen ? 0 : 1400;
  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} style={{width:"100%", height:"auto", display:"block"}}>
      <defs>
        <linearGradient id="savefill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.30"/>
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.06"/>
        </linearGradient>
      </defs>
      {[0,2,4,6,8,10].map(v=>(
        <g key={v}>
          <line x1={pad.l} y1={Y(v)} x2={w-pad.r} y2={Y(v)} stroke="var(--hairline)" strokeWidth="1"/>
          <text x={pad.l-10} y={Y(v)+4} textAnchor="end" fontSize="11" fill="var(--ink-3)" className="num">₹{v}</text>
        </g>
      ))}
      {years.map(i=>(
        <text key={i} x={X(i)} y={h-12} textAnchor="middle" fontSize="11" fill="var(--ink-3)">{i===0?"Now":"Yr "+i}</text>
      ))}
      <path d={gap} fill="url(#savefill)" opacity={seen?1:0} style={{transition:"opacity .8s .5s"}}/>
      <text x={(X(2)+X(4))/2} y={Y(6.6)} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--amber-deep)" opacity={seen?1:0} style={{transition:"opacity .6s .9s"}}>Your savings</text>
      {/* before */}
      <path d={path(before)} fill="none" stroke="#2E7DC8" strokeWidth="2.4" strokeDasharray="5 5"
            style={{strokeDashoffset:dash, transition:"stroke-dashoffset 1.4s ease"}}/>
      <text x={X(5)} y={Y(before[5])-10} textAnchor="end" fontSize="11.5" fontWeight="600" fill="#004A7A">Grid: ₹9.8</text>
      {/* after */}
      <path d={path(after)} fill="none" stroke="var(--amber)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
            pathLength="1" style={{strokeDasharray:1, strokeDashoffset: seen?0:1, transition:"stroke-dashoffset 1.5s ease"}}/>
      {after.map((v,i)=>(<circle key={i} cx={X(i)} cy={Y(v)} r="3.2" fill="var(--amber)" opacity={seen?1:0} style={{transition:`opacity .3s ${0.6+i*0.12}s`}}/>))}
      <text x={X(5)} y={Y(after[5])+22} textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--amber-deep)">Integrum: ₹3.2</text>
    </svg>
  );
}

/* ---------- 24h generation area (dashboard) ---------- */
function GenerationChart({ color = "#18A0B8" }) {
  const data = useMemo(()=> Array.from({length:48},(_,i)=>{
    const x=i/47; const bell=Math.exp(-Math.pow((x-0.5)*3.3,2));
    return +(bell*5.4 + Math.random()*0.3).toFixed(2);
  }),[]);
  const w=600,h=200,pad=28;
  const max=6;
  const X=(i)=>pad+(i/(data.length-1))*(w-pad*1.4);
  const Y=(v)=>h-24-(v/max)*(h-44);
  const line=data.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(v).toFixed(1)).join(" ");
  const area=`${line} L ${X(data.length-1)} ${h-24} L ${X(0)} ${h-24} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:"100%",height:"auto"}}>
      <defs><linearGradient id="genf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} stopOpacity="0.26"/><stop offset="1" stopColor={color} stopOpacity="0"/>
      </linearGradient></defs>
      {[0,2,4,6].map(v=>(<g key={v}><line x1={pad} y1={Y(v)} x2={w-pad*0.4} y2={Y(v)} stroke="var(--hairline)"/>
        <text x={pad-6} y={Y(v)+3} textAnchor="end" fontSize="10" fill="var(--ink-3)" className="num">{v}</text></g>))}
      {["00","06","12","18","24"].map((t,i)=>(<text key={t} x={pad+(i/4)*(w-pad*1.4)} y={h-8} textAnchor="middle" fontSize="10" fill="var(--ink-3)">{t}:00</text>))}
      <path d={area} fill="url(#genf)"/>
      <path d={line} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ---------- India map (dot-matrix) with project pins ---------- */
const INDIA_GRID = [
  "00000001100000000000",  // J&K narrow
  "00000011110000000000",  // J&K
  "00001111111100000000",  // Punjab/HP/Uttarakhand
  "00011111111111100000",  // Rajasthan/UP + NE start
  "00011111111111111000",  // Rajasthan/Bihar + NE wider
  "00111111111111111100",  // Rajasthan/MP + NE
  "01111111111111111100",  // Gujarat/MP/WB/NE
  "01111111111111110000",  // Gujarat/Maharashtra/Odisha
  "11111111111111100000",  // Gujarat Rann (westernmost point)
  "01111111111111000000",  // S.Gujarat/Maharashtra/AP
  "00111111111111000000",  // Maharashtra/AP
  "00011111111111000000",  // Maharashtra/Telangana/AP
  "00011111111110000000",  // Maharashtra/Telangana
  "00001111111110000000",  // Karnataka/AP
  "00001111111100000000",  // Karnataka/Andhra
  "00000111111100000000",  // Karnataka/Tamil Nadu
  "00000111111000000000",  // Karnataka/Tamil Nadu
  "00000111110000000000",  // Kerala/Tamil Nadu
  "00000011110000000000",  // Tamil Nadu tip
  "00000011100000000000",  // narrowing south
  "00000001100000000000",  // narrow
  "00000001100000000000",  // narrow
  "00000000100000000000",  // Kanyakumari
];
const CELL = 12;
const PROJECT_REGIONS = [
  { name: "Maharashtra", col: 6.5, row: 11.5, n: 12, color: "#3E6FD6" },
  { name: "Karnataka",   col: 7.5, row: 15,   n: 14, color: "#6D4AFF" },
  { name: "Tamil Nadu",  col: 9,   row: 18,   n: 7,  color: "#1D9E75" },
].map(r => ({ ...r, x: r.col*CELL+CELL/2, y: r.row*CELL+CELL/2 }));

function IndiaMap({ height = 380, interactive = true }) {
  const [hover, setHover] = useState(null);
  const W = INDIA_GRID[0].length*CELL, H = INDIA_GRID.length*CELL;
  const dots = useMemo(()=>{
    const out=[];
    INDIA_GRID.forEach((row,r)=> row.split("").forEach((c,col)=>{
      if(c==="1") out.push([col*CELL+CELL/2, r*CELL+CELL/2]);
    }));
    return out;
  },[]);
  const pins = useMemo(()=> PROJECT_REGIONS.flatMap(r=>
    Array.from({length: Math.min(r.n,7)}, ()=>({
      region:r.name, color:r.color,
      x: r.x+(Math.random()-0.5)*30, y: r.y+(Math.random()-0.5)*26,
    }))
  ), []);
  return (
    <div className="map-wrap" style={{height}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%", height:"100%"}}>
        {PROJECT_REGIONS.map(r=>(
          <circle key={r.name} cx={r.x} cy={r.y} r="28" fill={r.color} opacity={hover===r.name?0.20:0.08}/>
        ))}
        {dots.map((d,i)=>(<circle key={i} cx={d[0]} cy={d[1]} r="2.5" fill="var(--hairline-2)"/>))}
        {pins.map((p,i)=>(
          <g key={i} className="map-pin"
             onMouseEnter={()=> interactive && setHover(p.region)}
             onMouseLeave={()=> interactive && setHover(null)}>
            <circle cx={p.x} cy={p.y} r="3.6" fill={p.color} stroke="var(--surface)" strokeWidth="1.4"/>
          </g>
        ))}
      </svg>
      {hover && (()=>{ const r=PROJECT_REGIONS.find(x=>x.name===hover);
        return <div className="map-tooltip" style={{left:`${(r.x/W)*100}%`, top:`${(r.y/H)*100}%`}}>
          <div className="mt-t">{r.name}</div><div className="mt-m num">{r.n} hybrid projects</div>
        </div>; })()}
    </div>
  );
}

/* ---------- elegant DARK projects map (glowing dots + framed pins) ---------- */
function ProjectsMapDark({ height = 420 }) {
  const [hover, setHover] = useState(null);
  const W = INDIA_GRID[0].length * CELL, H = INDIA_GRID.length * CELL;
  const regions = PROJECT_REGIONS.map((r, i) => ({ ...r, glow: ["#5FE0B5", "#F0C000", "#4AA8E8"][i] || "#5FE0B5" }));
  const dots = useMemo(() => {
    const out = [];
    INDIA_GRID.forEach((row, r) => row.split("").forEach((c, col) => {
      if (c !== "1") return;
      const x = col * CELL + CELL / 2, y = r * CELL + CELL / 2;
      let t = 0, gc = "#7FE0C0";
      regions.forEach(rg => { const d2 = (x - rg.x) ** 2 + (y - rg.y) ** 2; const g = Math.exp(-d2 / (2 * 34 * 34)); if (g > t) { t = g; gc = rg.glow; } });
      out.push({ x, y, t, gc });
    }));
    return out;
  }, []);
  const pins = useMemo(() => {
    const list = [];
    regions.forEach((rg, ri) => {
      list.push({ x: rg.x, y: rg.y, region: rg.name, n: rg.n, c: rg.glow, big: true, filled: ri === 0 });
      [[18, -14], [-16, 12], [10, 20]].slice(0, ri === 0 ? 3 : 2).forEach(([dx, dy]) => list.push({ x: rg.x + dx, y: rg.y + dy, region: rg.name, n: rg.n, c: rg.glow, big: false }));
    });
    return list;
  }, []);
  const sz = 15;
  return (
    <div className="map-wrap" style={{ height }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "100%" }}>
        <defs>
          <filter id="pinglow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          {regions.map((rg, i) => (<radialGradient id={`halo${i}`} key={i}><stop offset="0" stopColor={rg.glow} stopOpacity="0.34"/><stop offset="100%" stopColor={rg.glow} stopOpacity="0"/></radialGradient>))}
        </defs>
        {regions.map((rg, i) => (<circle key={i} cx={rg.x} cy={rg.y} r={hover === rg.name ? 46 : 38} fill={`url(#halo${i})`} style={{ transition: "r .3s" }}/>))}
        {dots.map((d, i) => { const op = 0.34 + d.t * 0.62; const col = d.t > 0.14 ? d.gc : "#6E8CAA"; const s = 3.2 + d.t*1.6; return <rect key={i} x={d.x - s/2} y={d.y - s/2} width={s} height={s} rx="0.8" fill={col} opacity={op}/>; })}
        {pins.map((p, i) => (
          <g key={i} className="map-pin" onMouseEnter={() => setHover(p.region)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
            {p.filled && <rect x={p.x - sz/2} y={p.y - sz/2} width={sz} height={sz} rx="2.5" fill={p.c} filter="url(#pinglow)"/>}
            {!p.filled && <rect x={p.x - (p.big?sz:sz*0.7)/2} y={p.y - (p.big?sz:sz*0.7)/2} width={p.big?sz:sz*0.7} height={p.big?sz:sz*0.7} rx="2.5" fill={p.big ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.04)"} stroke="rgba(255,255,255,.78)" strokeWidth={p.big?1.6:1.2} filter={p.big?"url(#pinglow)":undefined}/>}
          </g>
        ))}
      </svg>
      {hover && (() => { const r = regions.find(x => x.name === hover);
        return <div className="map-tooltip" style={{ left: `${(r.x / W) * 100}%`, top: `${(r.y / H) * 100}%` }}><div className="mt-t">{r.name}</div><div className="mt-m num">{r.n} hybrid projects</div></div>; })()}
    </div>
  );
}

/* ---------- donut / revenue mix ---------- */
function Donut({ segments, size = 150, thickness = 22, center }) {
  const r = (size - thickness)/2; const c = 2*Math.PI*r; let off = 0;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{transform:"rotate(-90deg)"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--hairline)" strokeWidth={thickness}/>
      {segments.map((s,i)=>{ const len=(s.v/100)*c; const el=
        <circle key={i} cx={size/2} cy={size/2} r={r} fill="none" stroke={s.color} strokeWidth={thickness}
          strokeDasharray={`${len} ${c-len}`} strokeDashoffset={-off} strokeLinecap="butt"/>; off+=len; return el; })}
      {center && <g transform={`rotate(90 ${size/2} ${size/2})`}><text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-display)" fontSize="22" fontWeight="600" fill="var(--ink)">{center}</text></g>}
    </svg>
  );
}

/* ---------- bess ring ---------- */
function BessRing({ pct = 68, size = 96 }) {
  const r=(size-14)/2, c=2*Math.PI*r;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--hairline)" strokeWidth="10"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--green)" strokeWidth="10" strokeLinecap="round"
        strokeDasharray={`${(pct/100)*c} ${c}`} transform={`rotate(-90 ${size/2} ${size/2})`}/>
      <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-display)" fontSize="22" fontWeight="600" fill="var(--ink)" className="num">{pct}%</text>
    </svg>
  );
}

/* ---------- energy imagery (hotlinked, navy-overlaid for legibility) ---------- */
const U = (id, w = 1600, q = 72) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;
const IMG = {
  solarAerial: U("1509391366360-2e959784a276"),
  wind:        U("1466611653911-95081537e5b7"),
  solarClose:  U("1508514177221-188b1cf16e9d"),
  windSingle:  U("1548337138-e87d889cc369"),
  storage:     U("1610028290816-5d937a395a49"),
  team:        U("1559302504-64aae6ca6b6d"),
  windField:   U("1497435334941-8c899ee9e8e9"),
  industrial:  U("1581092160562-40aa08e78837"),
};
// absolutely-positioned photo layer with overlay; drop inside a position:relative parent
function PhotoBG({ src, overlay, pos = "center", style }) {
  const ov = overlay || "linear-gradient(180deg, rgba(8,23,42,.82), rgba(8,23,42,.93))";
  return (
    <div aria-hidden="true" className="photo-bg" style={style}>
      <div className="photo-bg-img" style={{ backgroundImage: `url(${src})`, backgroundPosition: pos }} />
      <div className="photo-bg-ov" style={{ background: ov }} />
    </div>
  );
}
// looping muted background video with overlay + poster fallback; plays when on-screen.
// Pass a single `src`, OR `srcs={[a,b,...]}` to play clips in sequence and loop the whole set.
function VideoBG({ src, srcs, poster, overlay, style }) {
  const vref = useRef(null);
  const list = (srcs && srcs.length) ? srcs : [src];
  const multi = list.length > 1;
  const [idx, setIdx] = useState(0);
  const ov = overlay || "linear-gradient(155deg, rgba(8,23,42,.90), rgba(11,31,58,.95))";
  const advance = () => setIdx(i => (i + 1) % list.length);
  useEffect(() => {
    const v = vref.current; if (!v) return;
    v.muted = true; v.defaultMuted = true;
    const play = () => { const p = v.play(); if (p && p.catch) p.catch(()=>{}); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) play(); else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    play();
    return () => io.disconnect();
  }, [idx]);
  return (
    <div aria-hidden="true" className="photo-bg" style={style}>
      {poster && <div className="photo-bg-img" style={{ backgroundImage: `url(${poster})`, backgroundPosition: "center" }} />}
      <video ref={vref} key={list[idx]} className="video-bg-el" src={list[idx]} poster={poster}
        autoPlay muted loop={!multi} playsInline preload="auto"
        onEnded={multi ? advance : undefined}
        onError={multi ? advance : undefined} />
      <div className="photo-bg-ov" style={{ background: ov }} />
    </div>
  );
}

const VID = {
  grid:    "https://videos.pexels.com/video-files/3129957/3129957-uhd_3840_2160_25fps.mp4",  // glowing network globe
  circuit: "https://videos.pexels.com/video-files/2792370/2792370-hd_1920_1080_30fps.mp4",   // energy circuitry
  solar:   "https://videos.pexels.com/video-files/7442016/7442016-hd_1920_1080_25fps.mp4",   // drone over solar farm
  wind:    "https://videos.pexels.com/video-files/9789422/9789422-hd_1920_1080_30fps.mp4",   // desert wind turbines
};

Object.assign(window, {
  React, useState, useEffect, useRef, useMemo,
  useInView, Reveal, useCountUp, I, LogoMark,
  Sparkline, LiveCounter, CostCurveChart, GenerationChart, IndiaMap, Donut, BessRing,
  IMG, VID, PhotoBG, VideoBG, ProjectsMapDark,
  isEmail, isPhone, isFilled,
});

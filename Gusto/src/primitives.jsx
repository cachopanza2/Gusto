// Shared primitives — logo, radar, badges, status dots, tile

function RadarLogo({ size = 22, color = 'var(--gold)' }) {
  return (
    <div style={{
      position:'relative', width:size, height:size, display:'inline-flex', alignItems:'center', justifyContent:'center'
    }}>
      <svg width={size} height={size} viewBox="0 0 24 24" style={{ position:'absolute', inset:0 }}>
        <circle cx="12" cy="12" r="10.5" fill="none" stroke={color} strokeOpacity=".3" strokeWidth=".8" />
        <circle cx="12" cy="12" r="6.5" fill="none" stroke={color} strokeOpacity=".45" strokeWidth=".8" />
        <circle cx="12" cy="12" r="2.5" fill="none" stroke={color} strokeOpacity=".7" strokeWidth=".8" />
      </svg>
      <div style={{
        position:'absolute', inset:0, animation:'radar-sweep 4s linear infinite', transformOrigin:'center',
      }}>
        <div style={{
          position:'absolute', left:'50%', top:'50%', width: size*0.48, height:1,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          transformOrigin:'0 50%', transform:'translateY(-50%)',
        }} />
      </div>
      <div style={{
        width:4, height:4, borderRadius:99, background:color,
        boxShadow:`0 0 8px ${color}`, position:'relative', zIndex:1,
      }} />
    </div>
  );
}

function RadarWordmark({ color = 'var(--ink)' }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:9 }}>
      <RadarLogo size={18} />
      <div style={{
        fontFamily:'var(--mono)', fontSize:13, fontWeight:600, letterSpacing:'.16em',
        textTransform:'uppercase', color,
      }}>
        RADAR<span style={{color:'var(--gold)'}}>·</span>ASU
      </div>
    </div>
  );
}

// Live dot — pulsing
function LiveDot({ size = 6, color = '#ff5a5a' }) {
  return (
    <span style={{
      position:'relative', display:'inline-block', width:size, height:size,
    }}>
      <span style={{
        position:'absolute', inset:0, borderRadius:99, background:color,
      }}/>
      <span style={{
        position:'absolute', inset:0, borderRadius:99, background:color,
        animation:'radar-pulse 1.8s ease-out infinite',
      }}/>
    </span>
  );
}

// Status pill shown on cards
function StatusPill({ status, minutes }) {
  if (status === 'live') {
    return (
      <span style={{
        display:'inline-flex', alignItems:'center', gap:6, padding:'4px 9px',
        background:'rgba(255,90,90,.12)', border:'.5px solid rgba(255,90,90,.4)',
        color:'#ff7a7a', borderRadius:999, fontSize:10.5, fontFamily:'var(--mono)',
        letterSpacing:'.08em', textTransform:'uppercase', fontWeight:600,
      }}>
        <LiveDot size={5} /> EN VIVO
      </span>
    );
  }
  if (status === 'almost-full') {
    return (
      <span style={{
        display:'inline-flex', alignItems:'center', gap:6, padding:'4px 9px',
        background:'rgba(184,137,43,.1)', border:'.5px solid rgba(184,137,43,.4)',
        color:'var(--gold)', borderRadius:999, fontSize:10.5, fontFamily:'var(--mono)',
        letterSpacing:'.08em', textTransform:'uppercase', fontWeight:600,
      }}>
        ▲ CASI LLENO
      </span>
    );
  }
  if (status === 'soon' && minutes !== undefined && minutes > 0 && minutes < 60) {
    return (
      <span style={{
        display:'inline-flex', alignItems:'center', gap:6, padding:'4px 9px',
        background:'rgba(26,24,20,.04)', border:'.5px solid var(--line-2)',
        color:'var(--ink-dim)', borderRadius:999, fontSize:10.5, fontFamily:'var(--mono)',
        letterSpacing:'.08em', textTransform:'uppercase', fontWeight:600,
      }}>
        ◴ EN {minutes}′
      </span>
    );
  }
  return null;
}

// Heat bar — venue fullness
function HeatBar({ pct }) {
  const color = pct >= 90 ? '#ff7a7a' : pct >= 70 ? 'var(--gold)' : 'var(--ink-mute)';
  return (
    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
      <div style={{ width:44, height:3, background:'var(--line)', borderRadius:2, overflow:'hidden' }}>
        <div style={{ width:`${pct}%`, height:'100%', background:color, transition:'width .4s' }}/>
      </div>
      <span style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--ink-mute)' }}>{pct}%</span>
    </div>
  );
}

// Striped placeholder image tile
function StripeTile({ label, meta, height = 200, radius = 'var(--radius)', style = {}, children }) {
  return (
    <div className="stripe-tile" style={{
      height, borderRadius:radius, width:'100%', ...style,
    }}>
      {label && <div className="stripe-label">{label}</div>}
      {meta && <div className="stripe-meta">{meta}</div>}
      {children}
    </div>
  );
}

// Category glyph — minimal text-based
function CatGlyph({ cat, size = 14 }) {
  const c = window.CATS[cat];
  if (!c) return null;
  return (
    <span style={{
      fontSize:size, color:'var(--gold)', fontFamily:'var(--mono)',
      lineHeight:1, display:'inline-block',
    }}>{c.dot}</span>
  );
}

function CatLabel({ cat }) {
  const c = window.CATS[cat];
  if (!c) return null;
  return (
    <span style={{
      fontFamily:'var(--mono)', fontSize:10, color:'var(--gold)',
      letterSpacing:'.14em', textTransform:'uppercase', fontWeight:500,
    }}>
      <CatGlyph cat={cat} size={10}/> {c.label}
    </span>
  );
}

// Current date string in Spanish
function todayStr() {
  const d = new Date();
  const dias = ['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'];
  const mes = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
  return `${dias[d.getDay()]} · ${d.getDate()} ${mes[d.getMonth()]} · ASUNCIÓN`;
}

Object.assign(window, {
  RadarLogo, RadarWordmark, LiveDot, StatusPill, HeatBar, StripeTile, CatGlyph, CatLabel, todayStr,
});

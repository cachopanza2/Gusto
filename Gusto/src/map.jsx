// Map screen

function MapScreen({ onOpen, onNav, screen }) {
  const [selected, setSelected] = React.useState(window.PLANS[0].id);
  const [filter, setFilter] = React.useState('all');
  const selPlan = window.PLANS.find(p => p.id === selected);
  const filtered = filter === 'all' ? window.PLANS : window.PLANS.filter(p => p.cat === filter);

  // Stable pseudo positions
  const positions = {
    p1: { x:36, y:28 },
    p2: { x:58, y:42 },
    p3: { x:46, y:58 },
    p4: { x:72, y:24 },
    p5: { x:30, y:56 },
    p6: { x:22, y:38 },
    p7: { x:64, y:68 },
  };

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'var(--panel-2)', position:'relative', overflow:'hidden' }}>
      {/* Map canvas */}
      <div style={{ position:'absolute', inset:0 }}>
        <window.MiniMapGrid/>
        {/* River */}
        <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }}>
          <path d="M -20 300 Q 100 280, 200 360 T 500 400" stroke="rgba(184,137,43,.08)" strokeWidth="40" fill="none"/>
        </svg>
        {/* Neighborhoods labels */}
        {[
          {n:'VILLA MORRA', x:'38%', y:'24%'},
          {n:'CARMELITAS', x:'20%', y:'34%'},
          {n:'LAS MERCEDES', x:'54%', y:'54%'},
          {n:'CENTRO', x:'62%', y:'78%'},
          {n:'MANORÁ', x:'78%', y:'30%'},
        ].map((nb,i)=>(
          <div key={i} className="mono" style={{
            position:'absolute', left:nb.x, top:nb.y, transform:'translate(-50%,-50%)',
            fontSize:9, color:'rgba(26,23,18,.28)', letterSpacing:'.2em', pointerEvents:'none', fontWeight:500,
          }}>{nb.n}</div>
        ))}

        {/* Radar sweep circle centered on user */}
        <div style={{
          position:'absolute', left:'50%', top:'45%', transform:'translate(-50%,-50%)',
          width:260, height:260, borderRadius:999,
          border:'.5px dashed rgba(184,137,43,.25)',
          animation:'breathe 4s ease-in-out infinite',
          pointerEvents:'none',
        }}/>
        <div style={{
          position:'absolute', left:'50%', top:'45%', transform:'translate(-50%,-50%)',
          width:120, height:120, borderRadius:999,
          border:'.5px solid rgba(184,137,43,.3)',
          pointerEvents:'none',
        }}/>

        {/* User location */}
        <div style={{
          position:'absolute', left:'50%', top:'45%', transform:'translate(-50%,-50%)',
          width:12, height:12, borderRadius:99, background:'#4a9eff',
          border:'2px solid var(--bg)', boxShadow:'0 0 12px #4a9eff',
          pointerEvents:'none', zIndex:3,
        }}/>

        {/* Pins */}
        {filtered.map(p => {
          const pos = positions[p.id];
          if (!pos) return null;
          const active = selected === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              style={{
                position:'absolute', left:`${pos.x}%`, top:`${pos.y}%`,
                transform:'translate(-50%,-100%)',
                background:'transparent', border:0, padding:0, cursor:'pointer', zIndex: active ? 5 : 2,
              }}
            >
              <div style={{
                padding:'6px 10px', borderRadius:999,
                background: active ? 'var(--ink)' : 'var(--panel)',
                border:'.5px solid',
                borderColor: active ? 'var(--ink)' : 'var(--line-2)',
                color: active ? 'var(--bg)' : 'var(--ink)',
                fontSize:11, fontWeight:600, whiteSpace:'nowrap',
                boxShadow: active ? '0 4px 16px rgba(26,24,20,.25)' : '0 2px 6px rgba(26,24,20,.08)',
                display:'flex', alignItems:'center', gap:5,
              }}>
                {p.status==='live' && <window.LiveDot size={5} color={active?'var(--bg)':'#C4422E'}/>}
                <span style={{fontFamily:'var(--mono)'}}>{p.timeRaw}</span>
                <span style={{ color: active ? 'var(--bg)' : 'var(--ink-mute)' }}>·</span>
                <span>{p.venue.split(' ')[0]}</span>
              </div>
              {/* Tail */}
              <div style={{
                width:6, height:6, background: active ? 'var(--ink)' : 'var(--panel)',
                border:'.5px solid', borderColor: active ? 'var(--ink)':'var(--line-2)',
                borderTop:0, borderLeft:0, transform:'rotate(45deg)',
                margin:'-3px auto 0', position:'relative', zIndex:-1,
              }}/>
            </button>
          );
        })}
      </div>

      {/* Top bar */}
      <div style={{
        position:'relative', zIndex:10,
        padding:'16px', display:'flex', alignItems:'center', gap:8,
      }}>
        <button onClick={() => onNav('home')}
          style={{
            width:38, height:38, borderRadius:10, border:'.5px solid var(--line-2)',
            background:'rgba(251,247,239,.9)', backdropFilter:'blur(20px)', color:'var(--ink)', cursor:'pointer',
          }}>←</button>
        <div style={{
          flex:1, height:38, borderRadius:10, background:'rgba(251,247,239,.9)',
          backdropFilter:'blur(20px)',
          border:'.5px solid var(--line-2)', display:'flex', alignItems:'center', gap:8, padding:'0 14px',
        }}>
          <span style={{color:'var(--ink-mute)', fontSize:13}}>⌕</span>
          <span style={{ fontSize:13, color:'var(--ink-dim)' }}>Buscar en Asunción</span>
        </div>
        <button style={{
          width:38, height:38, borderRadius:10, border:'.5px solid var(--line-2)',
          background:'rgba(251,247,239,.9)', backdropFilter:'blur(20px)', color:'var(--gold-deep)', cursor:'pointer',
        }}>⌖</button>
      </div>

      {/* Filters */}
      <div style={{ position:'relative', zIndex:10, padding:'0 12px' }}>
        <div style={{display:'flex', gap:6, overflowX:'auto', scrollbarWidth:'none'}} className="nofx">
          {window.FILTERS.slice(0,6).map(f=>(
            <button key={f.id}
              onClick={() => setFilter(f.id)}
              className="chip"
              data-active={filter===f.id}
              style={{background: filter===f.id ? 'var(--ink)' : 'rgba(251,247,239,.9)', color: filter===f.id ? 'var(--bg)' : 'var(--ink-dim)', backdropFilter:'blur(20px)'}}
            >{f.label}</button>
          ))}
        </div>
      </div>

      {/* Bottom sheet */}
      <div style={{
        position:'relative', zIndex:10, marginTop:'auto',
        background:'rgba(251,247,239,.96)', backdropFilter:'blur(20px)',
        borderTop:'.5px solid var(--line-2)',
        borderTopLeftRadius:20, borderTopRightRadius:20,
        padding:'10px 16px 0',
      }}>
        <div style={{
          width:40, height:4, borderRadius:4, background:'var(--line-2)',
          margin:'0 auto 14px',
        }}/>

        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12,
        }}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em'}}>
            {filtered.length} PLANES CERCA
          </div>
          <span className="mono" style={{fontSize:10, color:'var(--gold)'}}>RADIO 5KM ▾</span>
        </div>

        {selPlan && (
          <div
            onClick={() => onOpen(selPlan)}
            style={{
              display:'flex', gap:12, padding:'12px', marginBottom:12,
              background:'var(--panel)', border:'.5px solid var(--line-2)',
              borderRadius:12, cursor:'pointer',
            }}
          >
            <window.StripeTile height={72} style={{width:72, flexShrink:0, borderRadius:8}} label={window.CATS[selPlan.cat].label.slice(0,4)}/>
            <div style={{flex:1, minWidth:0}}>
              <div style={{display:'flex', gap:6, marginBottom:4}}>
                <window.StatusPill status={selPlan.status} minutes={selPlan.minutes}/>
              </div>
              <div style={{fontSize:13.5, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{selPlan.title}</div>
              <div style={{fontSize:11.5, color:'var(--ink-dim)', marginTop:3}}>
                {selPlan.venue} · <span className="mono">{selPlan.distanceKm}km</span>
              </div>
            </div>
            <button className="btn btn-gold" style={{padding:'10px 12px', fontSize:12, alignSelf:'center'}}>Abrir</button>
          </div>
        )}

        <window.BottomNav screen="map" onNav={onNav}/>
      </div>
    </div>
  );
}

Object.assign(window, { MapScreen });

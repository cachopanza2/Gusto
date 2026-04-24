// Desktop shell — two-column layout

function DesktopShell({ onOpen, screen, onNav, currentPlan }) {
  return (
    <div style={{
      width:'100%', minHeight:'100vh', background:'var(--bg)', color:'var(--ink)',
      display:'grid', gridTemplateColumns:'320px 1fr', gap:0,
    }}>
      {/* Left rail */}
      <aside style={{
        position:'sticky', top:0, height:'100vh', overflow:'hidden',
        borderRight:'.5px solid var(--line)',
        display:'flex', flexDirection:'column',
      }}>
        <div style={{ padding:'22px 24px 18px' }}>
          <window.RadarWordmark/>
          <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.18em', marginTop:22}}>
            {window.todayStr()}
          </div>
          <h1 style={{
            margin:'10px 0 0', fontFamily:'var(--serif)', fontSize:34, lineHeight:1.05,
            letterSpacing:'-.01em', fontWeight:400,
          }}>HOY en <span style={{fontStyle:'italic', color:'var(--gold)'}}>Asunción</span>.</h1>
          <p style={{margin:'10px 0 0', fontSize:12.5, color:'var(--ink-dim)', lineHeight:1.5}}>
            Si no lo viste acá, te lo perdiste.
          </p>
        </div>

        <div style={{padding:'8px 20px 14px', borderBottom:'.5px solid var(--line)'}}>
          <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:10}}>CATEGORÍAS</div>
          <div style={{display:'flex', flexDirection:'column', gap:2}}>
            {window.FILTERS.map(f => (
              <button key={f.id} onClick={() => onNav('home')}
                style={{
                  textAlign:'left', padding:'8px 10px', background:'transparent', border:0,
                  color:'var(--ink-dim)', fontSize:13, cursor:'pointer', borderRadius:6,
                  display:'flex', justifyContent:'space-between', alignItems:'center',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--panel)'; e.currentTarget.style.color = 'var(--ink)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--ink-dim)'; }}
              >
                {f.label}
                <span className="mono" style={{fontSize:10, color:'var(--ink-mute)'}}>
                  {f.id==='all' ? window.PLANS.length : window.PLANS.filter(p=>p.cat===f.id).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Mini map preview */}
        <div style={{padding:'14px 20px', borderBottom:'.5px solid var(--line)'}}>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10}}>
            <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.16em'}}>CERCA DE TI</div>
            <button onClick={() => onNav('map')}
              style={{background:'transparent', border:0, color:'var(--gold)', fontSize:11, cursor:'pointer', fontFamily:'var(--mono)'}}
            >Ver mapa →</button>
          </div>
          <div style={{position:'relative', height:140, borderRadius:10, overflow:'hidden', border:'.5px solid var(--line)'}}>
            <window.MiniMapGrid/>
            {window.PLANS.slice(0,5).map((p,i) => (
              <div key={p.id} style={{
                position:'absolute',
                left: `${20 + (i*15)}%`, top:`${25 + (i%3)*22}%`,
                width:8, height:8, borderRadius:99,
                background: i===0 ? 'var(--gold)' : 'var(--ink-dim)',
                boxShadow: i===0 ? '0 0 10px var(--gold)' : 'none',
              }}/>
            ))}
          </div>
        </div>

        <div style={{marginTop:'auto', padding:'14px 20px', borderTop:'.5px solid var(--line)'}}>
          <div style={{display:'flex', gap:4}}>
            {[
              {id:'home', label:'Hoy', g:'◉'},
              {id:'map', label:'Mapa', g:'◎'},
              {id:'admin', label:'Admin', g:'⚙'},
            ].map(it => (
              <button key={it.id} onClick={() => onNav(it.id)}
                style={{
                  flex:1, background: screen===it.id ? 'var(--panel)' : 'transparent',
                  border:'.5px solid', borderColor: screen===it.id ? 'var(--line-2)' : 'transparent',
                  color: screen===it.id ? 'var(--gold)' : 'var(--ink-mute)',
                  padding:'10px 6px', borderRadius:8, cursor:'pointer',
                  display:'flex', flexDirection:'column', alignItems:'center', gap:4,
                }}>
                <span style={{fontSize:14}}>{it.g}</span>
                <span className="mono" style={{fontSize:9.5, letterSpacing:'.12em', textTransform:'uppercase'}}>{it.label}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{padding:'24px 36px 60px', overflow:'hidden'}}>
        <DesktopMain onOpen={onOpen} screen={screen} currentPlan={currentPlan} onNav={onNav}/>
      </main>
    </div>
  );
}

function DesktopMain({ onOpen, screen, currentPlan, onNav }) {
  if (screen === 'map') {
    return (
      <div style={{height:'calc(100vh - 48px)', borderRadius:14, overflow:'hidden', border:'.5px solid var(--line)', position:'relative'}}>
        <div style={{position:'absolute', inset:0}}>
          <window.MapScreen onOpen={onOpen} onNav={onNav} screen="map"/>
        </div>
      </div>
    );
  }
  if (screen === 'admin') {
    return (
      <div style={{maxWidth:780, margin:'0 auto'}}>
        <window.AdminScreen onNav={onNav}/>
      </div>
    );
  }
  if (screen === 'profile' && currentPlan) {
    return (
      <div style={{maxWidth:780, margin:'0 auto', border:'.5px solid var(--line)', borderRadius:18, overflow:'hidden'}}>
        <window.ProfileScreen plan={currentPlan} onBack={() => onNav('home')} onNav={onNav} screen="profile"/>
      </div>
    );
  }
  // Home
  return <DesktopHome onOpen={onOpen}/>;
}

function DesktopHome({ onOpen }) {
  const [filter, setFilter] = React.useState('all');
  const filtered = filter==='all' ? window.PLANS : window.PLANS.filter(p=>p.cat===filter);
  const live = window.PLANS.filter(p=>p.status==='live' || p.status==='almost-full');

  return (
    <div>
      {/* Top chrome */}
      <div style={{
        display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:22,
      }}>
        <div style={{
          display:'flex', gap:6, overflow:'auto', maxWidth:720, scrollbarWidth:'none',
        }} className="nofx">
          {window.FILTERS.map(f => (
            <button key={f.id} className="chip" data-active={filter===f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <div style={{
            height:36, padding:'0 12px', borderRadius:10, background:'var(--panel)',
            border:'.5px solid var(--line)', display:'flex', alignItems:'center', gap:8, fontSize:12.5, color:'var(--ink-dim)',
          }}>
            <span style={{color:'var(--ink-mute)'}}>⌕</span> Buscar...
            <span className="mono" style={{
              fontSize:10, color:'var(--ink-mute)', background:'var(--panel-2)',
              padding:'2px 5px', borderRadius:3, marginLeft:10, border:'.5px solid var(--line-2)',
            }}>⌘K</span>
          </div>
        </div>
      </div>

      {/* Ahora mismo hero strip */}
      <section style={{marginBottom:28}}>
        <div style={{
          display:'flex', alignItems:'center', gap:10, marginBottom:14,
        }}>
          <window.LiveDot/>
          <h3 style={{
            margin:0, fontFamily:'var(--mono)', fontSize:11, letterSpacing:'.18em',
            textTransform:'uppercase', fontWeight:600,
          }}>Ahora mismo</h3>
          <div style={{flex:1, height:.5, background:'var(--line)'}}/>
          <span className="mono" style={{fontSize:11, color:'var(--ink-mute)'}}>{live.length} activos</span>
        </div>

        <div style={{
          display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:14,
        }}>
          {live.slice(0,3).map(p => (
            <div key={p.id}
              onClick={() => onOpen(p)}
              style={{
                position:'relative', height:200, borderRadius:14, overflow:'hidden',
                cursor:'pointer', border:'.5px solid var(--line)',
              }}
            >
              <window.StripeTile height="100%" radius={0} label={window.CATS[p.cat].label} meta={p.venue.toUpperCase()}/>
              <div style={{
                position:'absolute', inset:0,
                background:'linear-gradient(180deg, transparent 35%, rgba(26,23,18,.55) 75%, rgba(26,23,18,.78) 100%)',
              }}/>
              <div style={{position:'absolute', top:12, left:12}}>
                <window.StatusPill status={p.status} minutes={p.minutes}/>
              </div>
              <div style={{position:'absolute', bottom:12, left:14, right:14, color:'#FFFDF7'}}>
                <div style={{fontSize:16, fontWeight:600, lineHeight:1.2, marginBottom:4}}>{p.title}</div>
                <div style={{fontSize:12, color:'rgba(255,253,247,.75)'}}>{p.venue} · {p.time}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curated feed */}
      <section>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:14}}>
          <h3 style={{
            margin:0, fontFamily:'var(--mono)', fontSize:11, letterSpacing:'.18em',
            textTransform:'uppercase', fontWeight:600,
          }}>Curados para hoy</h3>
          <div style={{flex:1, height:.5, background:'var(--line)'}}/>
          <span className="mono" style={{fontSize:11, color:'var(--ink-mute)'}}>{filtered.length}</span>
        </div>

        <div style={{
          display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:16,
        }}>
          {filtered.map((p,i) => (
            <div key={p.id} className="anim-slide" style={{animationDelay:`${i*30}ms`}}>
              <window.PlanCard plan={p} onOpen={onOpen}/>
            </div>
          ))}
        </div>

        <div style={{
          marginTop:50, padding:'28px 0', borderTop:'.5px solid var(--line)',
          display:'flex', justifyContent:'space-between', alignItems:'center',
        }}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em'}}>
            RADAR·ASU — ASUNCIÓN, PY
          </div>
          <div style={{fontFamily:'var(--serif)', fontSize:14, fontStyle:'italic', color:'var(--ink-dim)'}}>
            Si no lo viste acá, te lo perdiste.
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { DesktopShell });

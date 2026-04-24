// Business profile page

function ProfileScreen({ plan, onBack, onNav, screen }) {
  const p = plan || window.PLANS[0];
  const cat = window.CATS[p.cat];
  const [tab, setTab] = React.useState('info');
  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ flex:1, overflowY:'auto' }} className="nofx">
        {/* Gallery header */}
        <div style={{ position:'relative' }}>
          <window.StripeTile
            label={cat.label}
            meta={`HERO · ${p.venue.toUpperCase()}`}
            height={280} radius={0}
          />
          <div style={{
            position:'absolute', inset:0,
            background:'linear-gradient(180deg, rgba(26,23,18,.35) 0%, transparent 30%, transparent 70%, rgba(26,23,18,.55) 100%)',
          }}/>
          {/* Back button */}
          <button
            onClick={onBack}
            style={{
              position:'absolute', top:14, left:14,
              width:38, height:38, borderRadius:99,
              background:'rgba(255,253,247,.92)', color:'var(--ink)',
              border:'.5px solid var(--line-2)', cursor:'pointer', fontSize:16,
            }}
          >←</button>
          <button style={{
            position:'absolute', top:14, right:14,
            width:38, height:38, borderRadius:99,
            background:'rgba(255,253,247,.92)', color:'var(--ink)',
            border:'.5px solid var(--line-2)', cursor:'pointer', fontSize:14,
          }}>♡</button>

          {/* Gallery strip preview */}
          <div style={{
            position:'absolute', bottom:14, left:14, display:'flex', gap:6,
          }}>
            {['1/8','2/8','3/8','4/8'].map((t,i) => (
              <div key={i} style={{
                width:42, height:42, borderRadius:6, border:'.5px solid var(--line-2)',
                background:'var(--panel)', display:'flex', alignItems:'center', justifyContent:'center',
                color:'var(--ink-dim)', fontFamily:'var(--mono)', fontSize:9, letterSpacing:'.1em',
              }}>{t}</div>
            ))}
          </div>
        </div>

        {/* Header */}
        <div style={{ padding:'18px 18px 14px' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
            <window.CatLabel cat={p.cat}/>
            <div style={{ display:'flex', alignItems:'center', gap:4, fontSize:12, color:'var(--ink-dim)' }}>
              <span style={{ color:'var(--gold)' }}>★</span>
              <span style={{ color:'var(--ink)' }}>4.7</span>
              <span className="mono" style={{color:'var(--ink-mute)', fontSize:11}}>· 384 reseñas</span>
            </div>
          </div>

          <h1 style={{
            margin:'0 0 6px', fontFamily:'var(--serif)', fontSize:32, letterSpacing:'-.01em',
            fontWeight:400, lineHeight:1.05,
          }}>{p.venue}</h1>

          <div style={{ fontSize:13, color:'var(--ink-dim)', marginBottom:14 }}>
            {p.neighborhood} · Asunción · {p.distanceKm} km
          </div>

          {/* Live status bar */}
          <div style={{
            display:'flex', alignItems:'center', gap:10, padding:'10px 12px',
            background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10,
          }}>
            <window.LiveDot/>
            <div style={{ flex:1 }}>
              <div className="mono" style={{ fontSize:10, color:'var(--ink-mute)', letterSpacing:'.12em' }}>ABIERTO AHORA · HASTA 02:00</div>
              <div style={{ fontSize:12, color:'var(--ink)', marginTop:2 }}>Ocupación {p.heat}%</div>
            </div>
            <window.HeatBar pct={p.heat}/>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display:'flex', gap:20, borderBottom:'.5px solid var(--line)',
          padding:'0 18px', marginBottom:16,
        }}>
          {[
            {id:'info', label:'Info'},
            {id:'promos', label:'Promos'},
            {id:'menu', label:'Menú'},
            {id:'reseñas', label:'Reseñas'},
          ].map(t => (
            <button key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background:'transparent', border:0, padding:'12px 0', cursor:'pointer',
                fontSize:13, fontWeight:500,
                color: tab===t.id ? 'var(--ink)' : 'var(--ink-mute)',
                borderBottom: tab===t.id ? '1.5px solid var(--gold)' : '1.5px solid transparent',
                marginBottom:-.5,
              }}>{t.label}</button>
          ))}
        </div>

        {tab === 'info' && (
          <div style={{ padding:'0 18px' }}>
            {/* Promo banner */}
            {p.promo && (
              <div style={{
                padding:'14px 14px',
                background:'linear-gradient(135deg, rgba(232,199,106,.1), rgba(232,199,106,.02))',
                border:'.5px solid rgba(232,199,106,.3)', borderRadius:12, marginBottom:18,
                display:'flex', alignItems:'center', gap:12,
              }}>
                <div style={{
                  fontFamily:'var(--mono)', fontSize:22, color:'var(--gold)',
                }}>◉</div>
                <div style={{ flex:1 }}>
                  <div className="mono" style={{fontSize:9.5, color:'var(--gold)', letterSpacing:'.14em'}}>PROMO ACTIVA</div>
                  <div style={{ fontSize:14, marginTop:2, fontWeight:500 }}>{p.promo}</div>
                </div>
                <span className="mono" style={{fontSize:10, color:'var(--ink-mute)'}}>2h 14m</span>
              </div>
            )}

            {/* Quick actions grid */}
            <div style={{
              display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:20,
            }}>
              {[
                {icon:'✆', label:'WhatsApp', sub:'+595 981 222 333'},
                {icon:'⌖', label:'Ubicación', sub:'Av. España 1234'},
                {icon:'◴', label:'Horario',   sub:'18:00 – 02:00'},
                {icon:'✎', label:'Reservar',  sub:'Mesa para 2–12'},
              ].map((a,i)=>(
                <div key={i} style={{
                  padding:'12px 12px', background:'var(--panel)', borderRadius:10,
                  border:'.5px solid var(--line)',
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
                    <span style={{ color:'var(--gold)', fontSize:14 }}>{a.icon}</span>
                    <span className="mono" style={{ fontSize:10, color:'var(--ink-mute)', letterSpacing:'.12em', textTransform:'uppercase' }}>{a.label}</span>
                  </div>
                  <div style={{ fontSize:12.5, color:'var(--ink)' }}>{a.sub}</div>
                </div>
              ))}
            </div>

            {/* About */}
            <div style={{ marginBottom:20 }}>
              <h4 style={{
                margin:'0 0 8px', fontFamily:'var(--mono)', fontSize:11,
                letterSpacing:'.16em', textTransform:'uppercase', color:'var(--ink-dim)', fontWeight:600,
              }}>Sobre el lugar</h4>
              <p style={{ margin:0, fontSize:13.5, lineHeight:1.55, color:'var(--ink-dim)' }}>
                {p.description} Terraza con vista, capacidad para 120 personas, estacionamiento en el sitio.
              </p>
            </div>

            {/* Amenities */}
            <div style={{ marginBottom:20 }}>
              <h4 style={{
                margin:'0 0 10px', fontFamily:'var(--mono)', fontSize:11,
                letterSpacing:'.16em', textTransform:'uppercase', color:'var(--ink-dim)', fontWeight:600,
              }}>Amenities</h4>
              <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                {['Terraza','Estacionamiento','WiFi','Pet-friendly','Cartas en inglés','Acepta tarjeta','Vegetariano','Accesible'].map(a=>(
                  <span key={a} className="chip" style={{fontSize:11.5, padding:'5px 10px'}}>{a}</span>
                ))}
              </div>
            </div>

            {/* Map mini */}
            <div style={{ marginBottom:100 }}>
              <h4 style={{
                margin:'0 0 10px', fontFamily:'var(--mono)', fontSize:11,
                letterSpacing:'.16em', textTransform:'uppercase', color:'var(--ink-dim)', fontWeight:600,
              }}>Ubicación</h4>
              <div style={{
                position:'relative', height:140, borderRadius:12, overflow:'hidden',
                border:'.5px solid var(--line)', background:'var(--panel-2)',
              }}>
                <window.MiniMapGrid/>
                <div style={{
                  position:'absolute', top:'46%', left:'48%', transform:'translate(-50%,-50%)',
                }}>
                  <div style={{
                    width:14, height:14, borderRadius:99, background:'var(--gold)',
                    border:'2px solid var(--panel)', boxShadow:'0 0 12px var(--gold-glow)',
                  }}/>
                </div>
                <div style={{
                  position:'absolute', bottom:8, left:8,
                  fontFamily:'var(--mono)', fontSize:10, color:'var(--ink-mute)', letterSpacing:'.12em',
                }}>-25.2854, -57.5810</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'promos' && (
          <div style={{ padding:'0 18px 100px', display:'flex', flexDirection:'column', gap:10 }}>
            {[
              {title:'2×1 en tragos', sub:'Lunes a jueves · 19:00 – 21:00', countdown:'2h 14m'},
              {title:'20% off en pizzas', sub:'Hoy hasta medianoche', countdown:'8h'},
              {title:'Happy hour extendido', sub:'Viernes · 18:00 – 22:00', countdown:'Mañana'},
            ].map((pr,i) => (
              <div key={i} style={{
                padding:'16px', background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12,
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                  <div style={{flex:1}}>
                    <div className="mono" style={{fontSize:9.5, color:'var(--gold)', letterSpacing:'.14em', marginBottom:6}}>PROMO</div>
                    <div style={{fontSize:15, fontWeight:600, marginBottom:3}}>{pr.title}</div>
                    <div style={{fontSize:12, color:'var(--ink-dim)'}}>{pr.sub}</div>
                  </div>
                  <span className="mono" style={{fontSize:10, color:'var(--ink-mute)', background:'var(--panel-2)', padding:'4px 8px', borderRadius:4}}>{pr.countdown}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'menu' && (
          <div style={{ padding:'0 18px 100px', color:'var(--ink-mute)', fontSize:13, textAlign:'center', marginTop:20 }}>
            Menú digital próximamente.
          </div>
        )}

        {tab === 'reseñas' && (
          <div style={{ padding:'0 18px 100px', display:'flex', flexDirection:'column', gap:14 }}>
            {[
              {name:'Camila R.', when:'hace 2 días', text:'Lugar increíble para after office. La terraza tiene buena vista y el DJ estaba muy bien.', rating:5},
              {name:'Diego M.',   when:'hace 1 semana', text:'Buena comida, servicio rápido. Las 2×1 valen la pena.', rating:4},
              {name:'Nicole A.', when:'hace 2 semanas', text:'Ambiente top, recomiendo reservar en finde.', rating:5},
            ].map((r,i)=>(
              <div key={i} style={{padding:14, background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10}}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:6}}>
                  <div style={{fontSize:13, fontWeight:500}}>{r.name}</div>
                  <div className="mono" style={{fontSize:10, color:'var(--ink-mute)'}}>{r.when}</div>
                </div>
                <div style={{color:'var(--gold)', fontSize:11, marginBottom:6}}>{'★'.repeat(r.rating)}<span style={{color:'var(--line-2)'}}>{'★'.repeat(5-r.rating)}</span></div>
                <div style={{fontSize:13, color:'var(--ink-dim)', lineHeight:1.5}}>{r.text}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sticky CTA bar */}
      <div style={{
        padding:'12px 16px 22px',
        background:'rgba(255,253,247,.95)',
        backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
        borderTop:'.5px solid var(--line)',
        display:'flex', gap:8, alignItems:'center',
      }}>
        <div style={{ flex:1 }}>
          <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.12em'}}>DESDE</div>
          <div style={{fontSize:15, fontWeight:600}}>{p.price}</div>
        </div>
        <button className="btn btn-ghost" style={{padding:'12px 14px'}}>✆</button>
        <button className="btn btn-gold" style={{flex:1.5}}>{p.cta} →</button>
      </div>
    </div>
  );
}

// Tiny grid used for mini maps
function MiniMapGrid() {
  return (
    <div style={{ position:'absolute', inset:0, opacity:.5 }}>
      <svg width="100%" height="100%">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1f1f1f" strokeWidth=".5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* fake roads */}
        <line x1="0" y1="40%" x2="100%" y2="36%" stroke="#242424" strokeWidth="2"/>
        <line x1="20%" y1="0" x2="30%" y2="100%" stroke="#242424" strokeWidth="2"/>
        <line x1="0" y1="72%" x2="100%" y2="76%" stroke="#1f1f1f" strokeWidth="1.5"/>
        <line x1="70%" y1="0" x2="65%" y2="100%" stroke="#1f1f1f" strokeWidth="1.5"/>
      </svg>
    </div>
  );
}

Object.assign(window, { ProfileScreen, MiniMapGrid });

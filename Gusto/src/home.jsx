// Home feed — mobile

function PlanCard({ plan, onOpen }) {
  const cat = window.CATS[plan.cat];
  return (
    <article
      onClick={() => onOpen && onOpen(plan)}
      style={{
        background:'var(--panel)',
        border:'.5px solid var(--line)',
        borderRadius:'var(--radius)',
        overflow:'hidden',
        cursor:'pointer',
        transition:'border-color .2s, transform .15s',
      }}
      onMouseEnter={(e)=>{ e.currentTarget.style.borderColor = 'var(--line-2)' }}
      onMouseLeave={(e)=>{ e.currentTarget.style.borderColor = 'var(--line)' }}
    >
      {/* Cover */}
      <div style={{ position:'relative' }}>
        <window.StripeTile
          label={cat.label}
          meta={`COVER · ${plan.venue.toUpperCase()}`}
          height={180}
          radius={0}
        />
        {/* Sponsor badge */}
        {plan.sponsor && (
          <div style={{
            position:'absolute', top:10, right:10,
            fontFamily:'var(--mono)', fontSize:9, color:'var(--ink-dim)',
            background:'var(--panel)', border:'.5px solid var(--line-2)',
            padding:'3px 7px', borderRadius:4, letterSpacing:'.12em', textTransform:'uppercase',
          }}>
            Destacado
          </div>
        )}
        {/* Promo ribbon */}
        {plan.promo && (
          <div style={{
            position:'absolute', bottom:10, left:10,
            background:'var(--ink)', color:'var(--bg)',
            fontFamily:'var(--mono)', fontSize:10, fontWeight:600,
            padding:'5px 9px', borderRadius:4, letterSpacing:'.05em',
          }}>
            ◉ {plan.promo}
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding:'14px 16px 16px' }}>
        {/* Meta row */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
          <window.CatLabel cat={plan.cat} />
          <window.StatusPill status={plan.status} minutes={plan.minutes} />
        </div>

        {/* Title */}
        <h3 style={{
          margin:'0 0 6px', fontSize:17, fontWeight:600, lineHeight:1.25, letterSpacing:'-.01em',
        }}>{plan.title}</h3>

        {/* Venue + neighborhood */}
        <div style={{
          display:'flex', alignItems:'center', gap:8, marginBottom:12,
          fontSize:13, color:'var(--ink-dim)',
        }}>
          <span style={{ color:'var(--ink)' }}>{plan.venue}</span>
          <span style={{ color:'var(--ink-mute)' }}>·</span>
          <span>{plan.neighborhood}</span>
          <span style={{ color:'var(--ink-mute)' }}>·</span>
          <span className="mono" style={{fontSize:11}}>{plan.distanceKm} km</span>
        </div>

        <hr className="hr" style={{ margin:'0 -16px' }}/>

        {/* Bottom row */}
        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          marginTop:12,
        }}>
          <div>
            <div className="mono" style={{ fontSize:11, color:'var(--ink-mute)', marginBottom:2, letterSpacing:'.08em' }}>
              {plan.time.toUpperCase()}
            </div>
            <div style={{ fontSize:12.5, color:'var(--ink-dim)' }}>{plan.price}</div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onOpen && onOpen(plan); }}
            className="btn btn-gold"
            style={{ padding:'10px 16px', fontSize:13, borderRadius:10 }}
          >
            {plan.cta} →
          </button>
        </div>
      </div>
    </article>
  );
}

function QuickFilters({ active, onChange }) {
  const scrollRef = React.useRef(null);
  return (
    <div
      ref={scrollRef}
      style={{
        display:'flex', gap:8, padding:'2px 16px 14px',
        overflowX:'auto', scrollbarWidth:'none',
      }}
    >
      <style>{`.nofx::-webkit-scrollbar{display:none}`}</style>
      {window.FILTERS.map(f => (
        <button
          key={f.id}
          className="chip"
          data-active={active === f.id}
          onClick={() => onChange(f.id)}
        >{f.label}</button>
      ))}
    </div>
  );
}

// Fever-style section tabs at the top
function SectionTabs({ active, onChange }) {
  return (
    <div style={{
      display:'flex', gap:0, padding:'0 16px',
      borderBottom:'.5px solid var(--line)',
      overflowX:'auto', scrollbarWidth:'none',
    }}>
      {window.SECTIONS.map(s => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            style={{
              flexShrink:0, padding:'14px 14px 13px', background:'transparent', border:0, cursor:'pointer',
              display:'flex', alignItems:'center', gap:6,
              color: isActive ? 'var(--ink)' : 'var(--ink-mute)',
              fontSize:13, fontWeight: isActive ? 600 : 500,
              borderBottom: isActive ? '2px solid var(--gold)' : '2px solid transparent',
              marginBottom:-.5, letterSpacing:'-.005em',
              transition:'color .15s',
            }}
          >
            <span style={{ color: isActive ? 'var(--gold)' : 'var(--ink-mute)', fontSize:12 }}>{s.glyph}</span>
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

// Compact card for horizontal rail (smaller than PlanCard)
function RailCard({ plan, onOpen }) {
  const cat = window.CATS[plan.cat];
  return (
    <button
      onClick={() => onOpen(plan)}
      style={{
        flexShrink:0, width:200, textAlign:'left',
        background:'var(--panel)', border:'.5px solid var(--line)',
        borderRadius:12, padding:0, overflow:'hidden', cursor:'pointer',
        display:'flex', flexDirection:'column',
      }}
    >
      <div style={{ position:'relative' }}>
        <window.StripeTile height={120} radius={0} label={cat.label}/>
        {plan.promo && (
          <div style={{
            position:'absolute', bottom:8, left:8,
            background:'var(--ink)', color:'var(--bg)',
            fontFamily:'var(--mono)', fontSize:9, fontWeight:600,
            padding:'3px 7px', borderRadius:4, letterSpacing:'.05em',
          }}>◉ {plan.promo}</div>
        )}
      </div>
      <div style={{ padding:'10px 12px 12px' }}>
        <window.StatusPill status={plan.status} minutes={plan.minutes}/>
        <div style={{ fontSize:13.5, fontWeight:600, margin:'8px 0 4px', lineHeight:1.25, letterSpacing:'-.005em' }}>
          {plan.title}
        </div>
        <div style={{ fontSize:11.5, color:'var(--ink-dim)' }}>
          {plan.venue} · <span style={{color:'var(--ink-mute)'}}>{plan.neighborhood}</span>
        </div>
        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          marginTop:8, paddingTop:8, borderTop:'.5px solid var(--line)',
        }}>
          <span className="mono" style={{fontSize:10.5, color:'var(--ink)', letterSpacing:'.04em'}}>
            {plan.timeRaw}
          </span>
          <span style={{fontSize:11, color:'var(--ink-dim)', fontWeight:500}}>{plan.price}</span>
        </div>
      </div>
    </button>
  );
}

function SectionRail({ section, plans, onOpen }) {
  if (!plans.length) return null;
  return (
    <section style={{ padding:'22px 0 4px' }}>
      <div style={{
        display:'flex', alignItems:'flex-end', justifyContent:'space-between',
        padding:'0 16px 12px', gap:12,
      }}>
        <div style={{ minWidth:0 }}>
          <div className="mono" style={{
            fontSize:10, color:'var(--gold-deep)', letterSpacing:'.18em',
            textTransform:'uppercase', marginBottom:4,
          }}>
            <span style={{ color:'var(--gold)' }}>{section.glyph}</span> {section.kicker}
          </div>
          <h3 style={{
            margin:0, fontSize:22, fontFamily:'var(--serif)', fontWeight:400,
            letterSpacing:'-.015em', lineHeight:1.05,
          }}>{section.label}</h3>
        </div>
        <button style={{
          flexShrink:0, background:'transparent', border:0, cursor:'pointer',
          color:'var(--ink-dim)', fontSize:12, fontWeight:500,
          display:'flex', alignItems:'center', gap:4, padding:'4px 0',
        }}>Ver todo →</button>
      </div>
      <div style={{
        display:'flex', gap:10, overflowX:'auto', padding:'0 16px 6px',
        scrollbarWidth:'none',
      }}>
        {plans.map(p => <RailCard key={p.id} plan={p} onOpen={onOpen}/>)}
      </div>
    </section>
  );
}

function AhoraMismo({ plans, onOpen }) {
  const live = plans.filter(p => p.status === 'live' || p.status === 'almost-full' || (p.minutes > 0 && p.minutes < 45));
  if (!live.length) return null;
  return (
    <section style={{ padding:'4px 0 18px' }}>
      <div style={{
        display:'flex', alignItems:'center', gap:10, padding:'0 16px 10px',
      }}>
        <window.LiveDot />
        <h4 style={{
          margin:0, fontSize:12, fontFamily:'var(--mono)', letterSpacing:'.16em',
          textTransform:'uppercase', color:'var(--ink)', fontWeight:600,
        }}>Ahora mismo</h4>
        <span style={{ flex:1 }}/>
        <span className="mono" style={{fontSize:11, color:'var(--ink-mute)'}}>{live.length} planes</span>
      </div>
      <div style={{
        display:'flex', gap:10, overflowX:'auto', padding:'0 16px 4px',
        scrollbarWidth:'none',
      }}>
        {live.map(p => {
          const cat = window.CATS[p.cat];
          return (
            <button
              key={p.id}
              onClick={() => onOpen(p)}
              style={{
                flexShrink:0, width:180, textAlign:'left',
                background:'var(--panel)', border:'.5px solid var(--line)',
                borderRadius:12, padding:0, overflow:'hidden', cursor:'pointer',
              }}
            >
              <window.StripeTile height={100} radius={0} label={cat.label}/>
              <div style={{ padding:'10px 12px 12px' }}>
                <window.StatusPill status={p.status} minutes={p.minutes} />
                <div style={{ fontSize:13, fontWeight:600, margin:'8px 0 4px', lineHeight:1.25 }}>
                  {p.title}
                </div>
                <div style={{ fontSize:11.5, color:'var(--ink-dim)' }}>{p.venue}</div>
                <div style={{ marginTop:8 }}>
                  <window.HeatBar pct={p.heat}/>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function HeroHeader({ searchText, onSearchChange }) {
  return (
    <div style={{ padding:'14px 16px' }}>
      {/* Top bar */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
        <window.RadarWordmark />
        <div style={{ display:'flex', gap:6 }}>
          <button style={{
            width:36, height:36, borderRadius:10, border:'.5px solid var(--line-2)',
            background:'transparent', color:'var(--ink)', cursor:'pointer',
            fontSize:16,
          }}>⚙️</button>
          <button style={{
            width:36, height:36, borderRadius:10, border:'.5px solid var(--line-2)',
            background:'transparent', color:'var(--ink)', cursor:'pointer', position:'relative',
            fontSize:16,
          }}>
            ♡
            <span style={{
              position:'absolute', top:-2, right:-2, width:8, height:8, borderRadius:99,
              background:'var(--gold)', border:'1.5px solid var(--bg)',
            }}/>
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div style={{ marginBottom:12 }}>
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
        }}>
          <input
            type="text"
            placeholder="Buscar planes, venues..."
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px 10px 36px',
              fontSize: 14,
              border: '.5px solid var(--line)',
              borderRadius: 'var(--radius)',
              background: 'var(--panel)',
              color: 'var(--ink)',
              fontFamily: 'inherit',
              transition: 'border-color .2s',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'var(--line-2)';
              e.currentTarget.style.background = 'var(--bg)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'var(--line)';
              e.currentTarget.style.background = 'var(--panel)';
            }}
          />
          <span style={{
            position: 'absolute',
            left: 12,
            color: 'var(--ink-dim)',
            fontSize: 14,
            pointerEvents: 'none',
          }}>
            🔍
          </span>
        </div>
      </div>

      {/* Date */}
      <div className="mono" style={{
        fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.18em', marginBottom:10,
      }}>
        {window.todayStr()}
      </div>

      {/* Headline */}
      <h1 style={{
        margin:0, fontSize:32, lineHeight:1.05, letterSpacing:'-.02em', fontWeight:400,
        fontFamily:'var(--serif)',
      }}>
        HOY en <span style={{ fontStyle:'italic', color:'var(--gold)' }}>Asunción</span>
      </h1>
      <p style={{
        margin:'6px 0 0', fontSize:12, color:'var(--ink-dim)', lineHeight:1.4,
      }}>
        Si no lo viste acá, te lo perdiste
      </p>
    </div>
  );
}

function BottomNav({ screen, onNav }) {
  const items = [
    { id:'home',    label:'Hoy',     glyph:'◉' },
    { id:'map',     label:'Mapa',    glyph:'◎' },
    { id:'terraza', label:'Terraza', glyph:'🌳' },
    { id:'saved',   label:'Agenda',  glyph:'♡' },
    { id:'account', label:'Perfil',  glyph:'◐' },
  ];
  return (
    <nav style={{
      position:'sticky', bottom:0, left:0, right:0, zIndex:5,
      background:'rgba(251,247,239,.92)',
      backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
      borderTop:'.5px solid var(--line)',
      padding:'10px 8px 22px',
      display:'flex', justifyContent:'space-around', alignItems:'center',
    }}>
      {items.map(it => {
        const active = screen === it.id || (it.id==='account' && ['account','user','business','create-post','my-posts','analytics'].includes(screen));
        return (
          <button
            key={it.id}
            onClick={() => onNav(it.id)}
            style={{
              flex:1, background:'transparent', border:0, padding:'6px 4px', cursor:'pointer',
              display:'flex', flexDirection:'column', alignItems:'center', gap:3,
              color: active ? 'var(--gold)' : 'var(--ink-mute)',
            }}
          >
            <span style={{ fontSize:16, lineHeight:1 }}>{it.glyph}</span>
            <span className="mono" style={{ fontSize:9.5, letterSpacing:'.1em', textTransform:'uppercase' }}>{it.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function HomeScreen({ onOpen, onNav, screen }) {
  const [section, setSection] = React.useState('all');
  const [filter, setFilter] = React.useState('all');
  const [searchText, setSearchText] = React.useState('');

  // When a Fever-style section is active, group plans by that section; else show rails for all sections
  const plansBySection = React.useMemo(() => {
    const map = {};
    window.SECTIONS.forEach(s => { map[s.id] = window.PLANS.filter(p => p.section === s.id); });
    return map;
  }, []);

  // Search and filter logic
  const filterPlans = (plans) => {
    return plans.filter(p => {
      const matchesSearch = searchText === '' ||
        p.title.toLowerCase().includes(searchText.toLowerCase()) ||
        p.venue.toLowerCase().includes(searchText.toLowerCase()) ||
        p.neighborhood.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = filter === 'all' || p.cat === filter;
      return matchesSearch && matchesCategory;
    });
  };

  const showAllSections = section === 'all';
  const activeSection = window.SECTIONS.find(s => s.id === section);
  const sectionPlans = activeSection ? plansBySection[section] : [];

  return (
    <div style={{
      height:'100%', display:'flex', flexDirection:'column',
      background:'var(--bg)', overflow:'hidden',
    }}>
      <div style={{ flex:1, overflowY:'auto', paddingBottom:4 }} className="nofx">
        <HeroHeader searchText={searchText} onSearchChange={setSearchText} />

        {/* Fever-style section tabs */}
        <div style={{
          display:'flex', gap:0, padding:'0 16px',
          borderBottom:'.5px solid var(--line)',
          overflowX:'auto', scrollbarWidth:'none',
          position:'sticky', top:0, background:'var(--bg)', zIndex:2,
        }}>
          <button
            onClick={() => setSection('all')}
            style={{
              flexShrink:0, padding:'14px 14px 13px', background:'transparent', border:0, cursor:'pointer',
              color: section === 'all' ? 'var(--ink)' : 'var(--ink-mute)',
              fontSize:13, fontWeight: section === 'all' ? 600 : 500,
              borderBottom: section === 'all' ? '2px solid var(--gold)' : '2px solid transparent',
              marginBottom:-.5, letterSpacing:'-.005em',
            }}
          >Todo</button>
          {window.SECTIONS.map(s => {
            const isActive = section === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                style={{
                  flexShrink:0, padding:'14px 14px 13px', background:'transparent', border:0, cursor:'pointer',
                  display:'flex', alignItems:'center', gap:6,
                  color: isActive ? 'var(--ink)' : 'var(--ink-mute)',
                  fontSize:13, fontWeight: isActive ? 600 : 500,
                  borderBottom: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                  marginBottom:-.5, letterSpacing:'-.005em',
                }}
              >
                <span style={{ color: isActive ? 'var(--gold)' : 'var(--ink-mute)', fontSize:12 }}>{s.glyph}</span>
                {s.label}
              </button>
            );
          })}
        </div>

        {showAllSections ? (
          <>
            {searchText ? (
              <>
                <div style={{ padding:'0 16px 12px' }}>
                  <QuickFilters active={filter} onChange={setFilter} />
                </div>
                <div style={{
                  padding:'0 16px 8px', display:'flex', alignItems:'center', gap:10,
                }}>
                  <h4 style={{
                    margin:0, fontSize:12, fontFamily:'var(--mono)', letterSpacing:'.16em',
                    textTransform:'uppercase', color:'var(--ink)', fontWeight:600,
                  }}>Resultados</h4>
                  <span className="mono" style={{fontSize:11, color:'var(--ink-mute)'}}>{filterPlans(window.PLANS).length}</span>
                </div>
                <div style={{
                  display:'flex', flexDirection:'column', gap:14, padding:'6px 16px 28px',
                }}>
                  {filterPlans(window.PLANS).map((p, i) => (
                    <div key={p.id} className="anim-slide" style={{ animationDelay: `${i*40}ms` }}>
                      <PlanCard plan={p} onOpen={onOpen}/>
                    </div>
                  ))}
                  {!filterPlans(window.PLANS).length && (
                    <div style={{
                      padding:'40px 20px', textAlign:'center', color:'var(--ink-mute)', fontSize:13,
                    }}>
                      No hay planes que coincidan con tu búsqueda.
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <AhoraMismo plans={window.PLANS} onOpen={onOpen} />
                {window.SECTIONS.map(s => (
                  <SectionRail key={s.id} section={s} plans={plansBySection[s.id]} onOpen={onOpen}/>
                ))}
                <div style={{ height:28 }}/>
              </>
            )}
          </>
        ) : (
          <>
            {/* Section hero */}
            <div style={{ padding:'18px 16px 6px' }}>
              <div className="mono" style={{
                fontSize:10, color:'var(--gold-deep)', letterSpacing:'.18em',
                textTransform:'uppercase', marginBottom:4,
              }}>
                <span style={{ color:'var(--gold)' }}>{activeSection.glyph}</span> {activeSection.kicker}
              </div>
              <h2 style={{
                margin:0, fontSize:28, fontFamily:'var(--serif)', fontWeight:400,
                letterSpacing:'-.02em', lineHeight:1.05,
              }}>{activeSection.label}</h2>
              <p style={{ margin:'6px 0 0', fontSize:12.5, color:'var(--ink-dim)', lineHeight:1.4 }}>
                {activeSection.blurb}
              </p>
            </div>

            <QuickFilters active={filter} onChange={setFilter} />

            <div style={{
              padding:'0 16px 8px', display:'flex', alignItems:'center', gap:10,
            }}>
              <h4 style={{
                margin:0, fontSize:12, fontFamily:'var(--mono)', letterSpacing:'.16em',
                textTransform:'uppercase', color:'var(--ink)', fontWeight:600,
              }}>Curados para hoy</h4>
              <div style={{ flex:1, height:.5, background:'var(--line)' }}/>
              <span className="mono" style={{fontSize:11, color:'var(--ink-mute)'}}>{filterPlans(sectionPlans).length}</span>
            </div>

            <div style={{
              display:'flex', flexDirection:'column', gap:14, padding:'6px 16px 28px',
            }}>
              {filterPlans(sectionPlans).map((p, i) => (
                <div key={p.id} className="anim-slide" style={{ animationDelay: `${i*40}ms` }}>
                  <PlanCard plan={p} onOpen={onOpen}/>
                </div>
              ))}
              {!filterPlans(sectionPlans).length && (
                <div style={{
                  padding:'40px 20px', textAlign:'center', color:'var(--ink-mute)', fontSize:13,
                }}>
                  No hay planes en esta sección con el filtro seleccionado.
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <BottomNav screen={screen} onNav={onNav}/>
    </div>
  );
}

Object.assign(window, { HomeScreen, PlanCard, BottomNav, SectionRail, RailCard });

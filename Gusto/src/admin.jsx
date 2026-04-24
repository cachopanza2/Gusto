// Admin / Business portal

function AdminScreen({ onNav }) {
  const [tab, setTab] = React.useState('pending');
  const [submissions, setSubmissions] = React.useState(window.ADMIN_SUBMISSIONS);

  const decide = (id, status) => {
    setSubmissions(list => list.map(s => s.id === id ? { ...s, status } : s));
  };

  const filtered = submissions.filter(s => {
    if (tab === 'pending')  return s.status === 'pending';
    if (tab === 'approved') return s.status === 'approved';
    if (tab === 'rejected') return s.status === 'rejected';
    return true;
  });

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)', overflow:'hidden' }}>
      <div style={{ flex:1, overflowY:'auto', paddingBottom:90 }} className="nofx">
        {/* Header */}
        <div style={{ padding:'18px 18px 14px', borderBottom:'.5px solid var(--line)' }}>
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14}}>
            <div>
              <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.16em'}}>PORTAL ADMIN</div>
              <h1 style={{
                margin:'4px 0 0', fontFamily:'var(--serif)', fontSize:26, letterSpacing:'-.01em', fontWeight:400,
              }}>Curaduría</h1>
            </div>
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <window.LiveDot size={6}/>
              <span className="mono" style={{fontSize:11, color:'var(--ink-dim)', letterSpacing:'.1em'}}>EN VIVO</span>
            </div>
          </div>

          {/* Metrics grid */}
          <div style={{
            display:'grid', gridTemplateColumns:'1fr 1fr', gap:8,
          }}>
            {window.ADMIN_METRICS.map((m,i)=>(
              <div key={i} style={{
                padding:'12px 14px', background:'var(--panel)',
                border:'.5px solid var(--line)', borderRadius:10,
              }}>
                <div className="mono" style={{ fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em' }}>{m.label.toUpperCase()}</div>
                <div style={{display:'flex', alignItems:'baseline', gap:8, marginTop:6}}>
                  <div style={{ fontSize:22, fontWeight:500, fontFamily:'var(--serif)' }}>{m.value}</div>
                  <div className="mono" style={{fontSize:11, color:'var(--success)'}}>↑ {m.delta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display:'flex', gap:4, padding:'14px 14px 10px',
          borderBottom:'.5px solid var(--line)',
        }}>
          {[
            {id:'pending', label:'Pendientes', count: submissions.filter(s=>s.status==='pending').length},
            {id:'approved', label:'Aprobados', count: submissions.filter(s=>s.status==='approved').length},
            {id:'rejected', label:'Rechazados', count: submissions.filter(s=>s.status==='rejected').length},
          ].map(t=>(
            <button key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex:1, padding:'9px 0',
                background: tab===t.id ? 'var(--panel-2)' : 'transparent',
                border:'.5px solid', borderColor: tab===t.id ? 'var(--line-2)' : 'transparent',
                borderRadius:8, color: tab===t.id ? 'var(--ink)' : 'var(--ink-mute)',
                fontSize:12, fontWeight:500, cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center', gap:6,
              }}>
              {t.label}
              <span className="mono" style={{
                fontSize:10, color: tab===t.id ? 'var(--gold)' : 'var(--ink-mute)',
                background: tab===t.id ? 'var(--gold-soft, rgba(184,137,43,.1))' : 'transparent',
                padding:'1px 6px', borderRadius:4,
              }}>{t.count}</span>
            </button>
          ))}
        </div>

        {/* Submissions list */}
        <div style={{ padding:'14px', display:'flex', flexDirection:'column', gap:10 }}>
          {filtered.map(s => {
            const typeColor = s.type==='Promo' ? 'var(--gold)' : s.type==='Featured' ? '#ff7a7a' : 'var(--ink-dim)';
            return (
              <div key={s.id} style={{
                background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12,
                padding:'14px',
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10}}>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <window.StripeTile height={36} style={{width:36, borderRadius:6}}/>
                    <div>
                      <div style={{fontSize:13, fontWeight:600}}>{s.venue}</div>
                      <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.1em', marginTop:2}}>
                        {s.submitted.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <span style={{
                    fontFamily:'var(--mono)', fontSize:9.5, color:typeColor,
                    border:'.5px solid', borderColor: typeColor, padding:'3px 7px', borderRadius:4,
                    letterSpacing:'.1em', textTransform:'uppercase', opacity: .85,
                  }}>{s.type}</span>
                </div>

                <div style={{
                  padding:'10px 12px', background:'var(--panel-2)', borderRadius:8, marginBottom:12,
                  fontSize:13, color:'var(--ink)',
                }}>
                  {s.title}
                </div>

                {s.status === 'pending' ? (
                  <div style={{display:'flex', gap:8}}>
                    <button
                      onClick={() => decide(s.id,'rejected')}
                      className="btn btn-ghost"
                      style={{flex:1, padding:'10px 14px', fontSize:12.5}}
                    >Rechazar</button>
                    <button
                      onClick={() => decide(s.id,'approved')}
                      className="btn btn-gold"
                      style={{flex:1.5, padding:'10px 14px', fontSize:12.5}}
                    >Aprobar →</button>
                  </div>
                ) : (
                  <div className="mono" style={{
                    fontSize:10.5, letterSpacing:'.14em',
                    color: s.status==='approved' ? 'var(--success)' : 'var(--danger)',
                    textTransform:'uppercase',
                  }}>
                    {s.status==='approved' ? '✓ APROBADO · EN FEED' : '✕ RECHAZADO'}
                  </div>
                )}
              </div>
            );
          })}

          {!filtered.length && (
            <div style={{
              padding:'40px 20px', textAlign:'center', color:'var(--ink-mute)', fontSize:13,
            }}>
              Sin elementos en esta pestaña.
            </div>
          )}
        </div>
      </div>

      <window.BottomNav screen="admin" onNav={onNav}/>
    </div>
  );
}

Object.assign(window, { AdminScreen });

// Stories-style vertical swipe overlay

function StoriesOverlay({ plans, startId, onClose, onOpenVenue }) {
  const startIdx = Math.max(0, plans.findIndex(p => p.id === startId));
  const [idx, setIdx] = React.useState(startIdx);
  const [progress, setProgress] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const plan = plans[idx];
  const DUR = 7000;

  React.useEffect(() => {
    if (paused) return;
    setProgress(0);
    const start = Date.now();
    const iv = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / DUR);
      setProgress(p);
      if (p >= 1) {
        clearInterval(iv);
        if (idx < plans.length - 1) setIdx(idx + 1);
        else onClose();
      }
    }, 50);
    return () => clearInterval(iv);
  }, [idx, paused]);

  const next = () => (idx < plans.length - 1 ? setIdx(idx+1) : onClose());
  const prev = () => (idx > 0 ? setIdx(idx-1) : null);

  // Swipe
  const touchStart = React.useRef(null);
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientY; };
  const onTouchEnd = (e) => {
    if (touchStart.current == null) return;
    const dy = e.changedTouches[0].clientY - touchStart.current;
    if (dy > 80) onClose();
    if (dy < -80) next();
    touchStart.current = null;
  };

  const cat = window.CATS[plan.cat];

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="anim-fade"
      style={{
        position:'absolute', inset:0, zIndex:100,
        background:'var(--bg)', color:'var(--ink)',
        display:'flex', flexDirection:'column',
      }}
    >
      {/* Progress bars */}
      <div style={{
        position:'absolute', top:10, left:10, right:10, zIndex:3,
        display:'flex', gap:3,
      }}>
        {plans.map((_, i) => (
          <div key={i} style={{
            flex:1, height:2, background:'rgba(26,24,20,.15)', borderRadius:2, overflow:'hidden',
          }}>
            <div style={{
              width: i < idx ? '100%' : i === idx ? `${progress*100}%` : '0%',
              height:'100%', background:'var(--ink)', transition: i === idx ? 'none' : 'width .2s',
            }}/>
          </div>
        ))}
      </div>

      {/* Header */}
      <div style={{
        position:'absolute', top:24, left:0, right:0, zIndex:3,
        padding:'12px 16px', display:'flex', alignItems:'center', justifyContent:'space-between',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <window.RadarLogo size={18}/>
          <div className="mono" style={{ fontSize:10.5, letterSpacing:'.16em', color:'var(--ink-dim)' }}>
            HOY · {String(idx+1).padStart(2,'0')}/{String(plans.length).padStart(2,'0')}
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            width:32, height:32, borderRadius:99, border:'.5px solid var(--line-2)',
            background:'var(--panel)', color:'var(--ink)', cursor:'pointer', fontSize:16,
          }}
        >×</button>
      </div>

      {/* Full-bleed cover */}
      <div style={{ position:'absolute', inset:0, zIndex:1 }}>
        <window.StripeTile
          height="100%"
          radius={0}
          label={cat.label}
          meta={`COVER · ${plan.venue.toUpperCase()}`}
        />
        {/* bottom gradient */}
        <div style={{
          position:'absolute', left:0, right:0, bottom:0, height:'65%',
          background:'linear-gradient(180deg, transparent 0%, rgba(245,240,230,.4) 35%, rgba(245,240,230,.98) 100%)',
        }}/>
        {/* top gradient */}
        <div style={{
          position:'absolute', left:0, right:0, top:0, height:'22%',
          background:'linear-gradient(180deg, rgba(245,240,230,.85) 0%, transparent 100%)',
        }}/>
      </div>

      {/* Tap zones */}
      <div
        onClick={prev}
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        style={{ position:'absolute', top:60, bottom:200, left:0, width:'35%', zIndex:2 }}
      />
      <div
        onClick={next}
        style={{ position:'absolute', top:60, bottom:200, right:0, width:'65%', zIndex:2 }}
      />

      {/* Content */}
      <div style={{
        position:'relative', zIndex:3, marginTop:'auto',
        padding:'0 20px 28px',
      }}>
        <div style={{ display:'flex', gap:8, marginBottom:14, alignItems:'center' }}>
          <window.StatusPill status={plan.status} minutes={plan.minutes}/>
          {plan.promo && (
            <span style={{
              fontFamily:'var(--mono)', fontSize:10.5, background:'var(--ink)', color:'var(--bg)',
              padding:'4px 9px', borderRadius:999, fontWeight:600, letterSpacing:'.04em',
            }}>◉ {plan.promo}</span>
          )}
        </div>

        <div className="mono" style={{
          fontSize:10.5, color:'var(--gold)', letterSpacing:'.16em', marginBottom:10,
        }}>
          <window.CatGlyph cat={plan.cat}/> {plan.tag}
        </div>

        <h2 style={{
          margin:'0 0 14px', fontSize:30, lineHeight:1.05, fontFamily:'var(--serif)',
          fontWeight:400, letterSpacing:'-.01em',
        }}>
          {plan.title}
        </h2>

        <div style={{
          display:'flex', alignItems:'center', gap:10, marginBottom:10,
          fontSize:14,
        }}>
          <span style={{ fontWeight:500 }}>{plan.venue}</span>
          <span style={{ color:'var(--ink-mute)' }}>·</span>
          <span style={{ color:'var(--ink-dim)' }}>{plan.neighborhood}</span>
        </div>

        <p style={{
          margin:'0 0 18px', fontSize:13.5, color:'var(--ink-dim)', lineHeight:1.5, maxWidth:340,
        }}>{plan.description}</p>

        <div style={{
          display:'flex', gap:12, alignItems:'center', padding:'12px 0',
          borderTop:'.5px solid var(--line)',
          borderBottom:'.5px solid var(--line)',
          marginBottom:16,
        }}>
          <div style={{ flex:1 }}>
            <div className="mono" style={{ fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em' }}>HORARIO</div>
            <div style={{ fontSize:13, marginTop:2 }}>{plan.time}</div>
          </div>
          <div style={{ flex:1 }}>
            <div className="mono" style={{ fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em' }}>PRECIO</div>
            <div style={{ fontSize:13, marginTop:2 }}>{plan.price}</div>
          </div>
          <div style={{ flex:1 }}>
            <div className="mono" style={{ fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em' }}>OCUPACIÓN</div>
            <div style={{ marginTop:4 }}><window.HeatBar pct={plan.heat}/></div>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn btn-gold" style={{ flex:1 }}>
            {plan.cta}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => onOpenVenue && onOpenVenue(plan)}
            style={{ padding:'12px 14px' }}
          >
            Ver venue
          </button>
          <button className="btn btn-ghost" style={{ padding:'12px 14px' }}>
            ⌖
          </button>
        </div>

        <div className="mono" style={{
          textAlign:'center', marginTop:16, fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em',
        }}>
          ↑ DESLIZAR PARA CERRAR · TAP DER. PARA SIGUIENTE
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StoriesOverlay });

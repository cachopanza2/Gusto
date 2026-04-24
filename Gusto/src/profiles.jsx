// User profile + Business profile + Create post + My posts + Analytics

const USER = {
  name: 'Camila Rodríguez',
  handle: '@camirod',
  avatar: 'CR',
  bio: 'Buscando los mejores planes en Asunción',
  stats: { saved: 24, attended: 18, reviews: 7 },
  prefs: ['nightlife','afteroffice','livemusic','datenight'],
  notifications: { live: true, promos: true, newVenues: false, weekly: true, reservations: true },
  location: { city:'Asunción', neighborhood:'Villa Morra', radius: 5 },
};

const AGENDA = [
  { id:'a1', planId:'p3', title:'Cena degustación 5 tiempos', venue:'Tierra Colorada', date:'HOY · 20:00', status:'Reservado para 2' },
  { id:'a2', planId:'p5', title:'Noche electrónica', venue:'Kilkenny', date:'HOY · 23:00', status:'Guardado' },
  { id:'a3', planId:'pX', title:'Brunch sábado', venue:'Café Literario', date:'SÁB · 11:00', status:'Reservado para 4' },
];

const HISTORY = [
  { id:'h1', title:'After office con DJ', venue:'Sacramento Brewing Co.', when:'hace 3 días', cat:'afteroffice', rating:5 },
  { id:'h2', title:'Jazz acústico', venue:'Bolsi', when:'hace 1 semana', cat:'livemusic', rating:4 },
  { id:'h3', title:'Sunset en la terraza', venue:'La Casona del Lago', when:'hace 2 semanas', cat:'datenight', rating:5 },
  { id:'h4', title:'Feria de food trucks', venue:'Paseo La Galería', when:'hace 3 semanas', cat:'family', rating:4 },
];

const AI_RECS = [
  { title:'Te recomendamos', sub:'Basado en 3 noches de jazz este mes', venue:'La Cava del Trovador', cat:'livemusic', match:94 },
  { title:'Match nuevo', sub:'Similar a Tierra Colorada', venue:'Paladar Criollo', cat:'datenight', match:88 },
  { title:'Descubrí', sub:'Tendencia esta semana', venue:'Atrio', cat:'afteroffice', match:82 },
];

const BUSINESS = {
  name: 'Sacramento Brewing Co.',
  tagline: 'Cervecería artesanal · Villa Morra',
  logo: 'SB',
  verified: true,
  contact: { whatsapp:'+595 981 222 333', phone:'+595 21 662 100', email:'reservas@sacramento.py', web:'sacramento.py' },
  address: 'Av. España 1234, Villa Morra, Asunción',
  description: 'Cervecería artesanal con 12 canillas rotativas, cocina de autor y terraza con vista. Abierto desde 2018.',
  hours: 'Mar–Dom · 18:00 – 02:00',
  social: { instagram:'@sacramento.py', facebook:'sacramentobrewing', tiktok:'@sacramentopy' },
  gallery: 8,
  members: 3,
};

const MY_POSTS = [
  { id:'mp1', type:'event',    title:'After office con DJ en vivo', date:'HOY · 19:00', status:'live',      views:2840, clicks:412, saves:89, whatsapp:124, reservations:38 },
  { id:'mp2', type:'promo',    title:'2×1 en tragos — lunes a jueves', date:'Activa', status:'live',       views:5610, clicks:892, saves:201, whatsapp:287, reservations:62 },
  { id:'mp3', type:'event',    title:'Viernes de jazz acústico',    date:'VIE 28 · 21:00', status:'pending', views:0, clicks:0, saves:0, whatsapp:0, reservations:0 },
  { id:'mp4', type:'standard', title:'Terraza lista para el verano', date:'Publicado hace 2 días', status:'live', views:1840, clicks:96, saves:42, whatsapp:18, reservations:0 },
  { id:'mp5', type:'promo',    title:'Happy hour extendido finde',  date:'Finalizada', status:'archived',  views:3200, clicks:520, saves:87, whatsapp:140, reservations:31 },
];

Object.assign(window, { USER, AGENDA, HISTORY, AI_RECS, BUSINESS, MY_POSTS });

// ────────────────────────────────────────────
// Shared header for profile-family screens
// ────────────────────────────────────────────
function ProfileHeader({ title, onBack, action }) {
  return (
    <div style={{
      padding:'14px 16px', display:'flex', alignItems:'center', gap:10,
      borderBottom:'.5px solid var(--line)', background:'var(--panel)',
    }}>
      <button onClick={onBack} style={{
        width:34, height:34, borderRadius:8, border:'.5px solid var(--line-2)',
        background:'var(--bg)', color:'var(--ink)', cursor:'pointer', fontSize:14,
      }}>←</button>
      <div style={{flex:1, fontFamily:'var(--mono)', fontSize:11, letterSpacing:'.16em', textTransform:'uppercase', color:'var(--ink-dim)'}}>
        {title}
      </div>
      {action}
    </div>
  );
}

function Avatar({ initials, size = 64, color = 'var(--gold)' }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:99,
      background:`linear-gradient(135deg, ${color}, var(--gold-deep))`,
      display:'flex', alignItems:'center', justifyContent:'center',
      color:'var(--panel)', fontFamily:'var(--serif)', fontSize: size*0.4,
      fontWeight:500, letterSpacing:'.02em',
      boxShadow:'inset 0 1px 0 rgba(255,255,255,.3), 0 2px 10px rgba(184,137,43,.25)',
    }}>{initials}</div>
  );
}

// ────────────────────────────────────────────
// USER PROFILE
// ────────────────────────────────────────────
function UserProfileScreen({ onNav, onOpen }) {
  const [tab, setTab] = React.useState('agenda');
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:90}} className="nofx">
        <ProfileHeader title="Mi perfil" onBack={() => onNav('account')} action={
          <RoleSwitchPill currentRole="user" onSwitch={onNav}/>
        }/>

        {/* Hero card */}
        <div style={{padding:'22px 20px 18px', background:'var(--panel)', borderBottom:'.5px solid var(--line)'}}>
          <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:14}}>
            <Avatar initials={window.USER.avatar} size={64}/>
            <div style={{flex:1}}>
              <div style={{fontFamily:'var(--serif)', fontSize:22, lineHeight:1.1, letterSpacing:'-.01em'}}>{window.USER.name}</div>
              <div className="mono" style={{fontSize:11, color:'var(--ink-mute)', letterSpacing:'.1em', marginTop:4}}>{window.USER.handle}</div>
            </div>
            <button className="btn btn-ghost" style={{padding:'8px 12px', fontSize:12}}>Editar</button>
          </div>
          <div style={{fontSize:13, color:'var(--ink-dim)', marginBottom:16}}>{window.USER.bio}</div>
          <div style={{
            display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10,
            padding:'12px 0', borderTop:'.5px solid var(--line)',
          }}>
            {[
              {n:window.USER.stats.saved, l:'Guardados'},
              {n:window.USER.stats.attended, l:'Asistidos'},
              {n:window.USER.stats.reviews, l:'Reseñas'},
            ].map((s,i) => (
              <div key={i} style={{textAlign:'center'}}>
                <div style={{fontFamily:'var(--serif)', fontSize:22, fontWeight:500}}>{s.n}</div>
                <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.12em', textTransform:'uppercase', marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences — favorite categories */}
        <section style={{padding:'20px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>CATEGORÍAS FAVORITAS</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:7}}>
            {Object.values(window.CATS).map(c => {
              const active = window.USER.prefs.includes(c.id);
              return (
                <span key={c.id} className="chip" data-active={active}>
                  <span style={{color: active ? 'var(--bg)' : 'var(--gold)'}}>{c.dot}</span> {c.label}
                </span>
              );
            })}
          </div>
        </section>

        {/* AI Recommendations */}
        <section style={{padding:'0 20px 20px'}}>
          <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:12}}>
            <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em'}}>PARA VOS · IA</div>
            <div style={{flex:1, height:.5, background:'var(--line)'}}/>
            <span className="mono" style={{fontSize:10, color:'var(--gold)', letterSpacing:'.12em'}}>◈ SMART</span>
          </div>
          <div style={{display:'flex', gap:10, overflowX:'auto', scrollbarWidth:'none', margin:'0 -20px', padding:'0 20px'}} className="nofx">
            {window.AI_RECS.map((r,i) => (
              <div key={i} style={{
                flexShrink:0, width:220, padding:14,
                background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12,
              }}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10}}>
                  <div className="mono" style={{fontSize:9.5, color:'var(--gold)', letterSpacing:'.14em'}}>{r.title.toUpperCase()}</div>
                  <div className="mono" style={{fontSize:10, color:'var(--ink-mute)'}}>{r.match}% match</div>
                </div>
                <div style={{fontSize:14, fontWeight:600, marginBottom:4}}>{r.venue}</div>
                <div style={{fontSize:11.5, color:'var(--ink-dim)', marginBottom:10}}>{r.sub}</div>
                <window.StripeTile height={60} label={window.CATS[r.cat].label}/>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs: agenda / favoritos / historial */}
        <div style={{display:'flex', gap:16, borderBottom:'.5px solid var(--line)', padding:'0 20px', marginBottom:14}}>
          {[
            {id:'agenda',   label:'Mi agenda',  count: window.AGENDA.length},
            {id:'favoritos',label:'Favoritos',  count: window.USER.stats.saved},
            {id:'historial',label:'Historial',  count: window.HISTORY.length},
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{
                background:'transparent', border:0, padding:'12px 0', cursor:'pointer',
                fontSize:13, fontWeight:500,
                color: tab===t.id ? 'var(--ink)' : 'var(--ink-mute)',
                borderBottom: tab===t.id ? '1.5px solid var(--ink)' : '1.5px solid transparent',
                marginBottom:-.5, display:'flex', alignItems:'center', gap:6,
              }}>
              {t.label}
              <span className="mono" style={{fontSize:10, color:'var(--ink-mute)'}}>{t.count}</span>
            </button>
          ))}
        </div>

        {tab === 'agenda' && (
          <div style={{padding:'0 20px', display:'flex', flexDirection:'column', gap:10}}>
            {window.AGENDA.map(a => (
              <div key={a.id} style={{
                padding:14, background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12,
                display:'flex', gap:12, alignItems:'center',
              }}>
                <div style={{
                  width:48, height:56, flexShrink:0, borderRadius:8,
                  background:'var(--gold-soft, rgba(184,137,43,.1))', border:'.5px solid rgba(184,137,43,.3)',
                  display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                  color:'var(--gold-deep)',
                }}>
                  <div className="mono" style={{fontSize:9, letterSpacing:'.12em'}}>{a.date.split(' · ')[0]}</div>
                  <div style={{fontFamily:'var(--serif)', fontSize:18, fontWeight:500, marginTop:2}}>{a.date.split(' · ')[1]}</div>
                </div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:13.5, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{a.title}</div>
                  <div style={{fontSize:11.5, color:'var(--ink-dim)', marginTop:2}}>{a.venue}</div>
                  <div className="mono" style={{fontSize:10, color: a.status.startsWith('Reservado') ? 'var(--success)' : 'var(--ink-mute)', letterSpacing:'.1em', textTransform:'uppercase', marginTop:5}}>
                    {a.status.startsWith('Reservado') ? '✓ ' : '♡ '}{a.status}
                  </div>
                </div>
                <button style={{background:'transparent', border:0, color:'var(--ink-mute)', cursor:'pointer', fontSize:16, padding:4}}>⋯</button>
              </div>
            ))}
          </div>
        )}

        {tab === 'favoritos' && (
          <div style={{padding:'0 20px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            {window.PLANS.slice(0,4).map(p => (
              <div key={p.id} onClick={() => onOpen(p)} style={{
                cursor:'pointer', background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10, overflow:'hidden',
              }}>
                <window.StripeTile height={90} label={window.CATS[p.cat].label} radius={0}/>
                <div style={{padding:10}}>
                  <div style={{fontSize:12.5, fontWeight:600, lineHeight:1.2, marginBottom:3}}>{p.venue}</div>
                  <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.1em'}}>{p.neighborhood.toUpperCase()}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'historial' && (
          <div style={{padding:'0 20px', display:'flex', flexDirection:'column', gap:0}}>
            {window.HISTORY.map((h,i) => (
              <div key={h.id} style={{
                padding:'12px 0', borderBottom: i < window.HISTORY.length-1 ? '.5px solid var(--line)' : 'none',
                display:'flex', gap:12, alignItems:'center',
              }}>
                <window.StripeTile height={44} style={{width:44, borderRadius:6, flexShrink:0}} label={window.CATS[h.cat].label.slice(0,3)}/>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:13, fontWeight:500}}>{h.venue}</div>
                  <div style={{fontSize:11, color:'var(--ink-dim)', marginTop:2}}>{h.title}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{color:'var(--gold)', fontSize:10}}>{'★'.repeat(h.rating)}</div>
                  <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', marginTop:2, letterSpacing:'.08em'}}>{h.when.toUpperCase()}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Settings groups */}
        <section style={{padding:'24px 20px 0'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>AJUSTES</div>
          <div style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, overflow:'hidden'}}>
            {[
              {icon:'⌖', label:'Ubicación', sub:`${window.USER.location.neighborhood} · Radio ${window.USER.location.radius}km`},
              {icon:'◈', label:'Notificaciones', sub:'4 de 5 activas'},
              {icon:'◉', label:'Categorías', sub:`${window.USER.prefs.length} seleccionadas`},
              {icon:'✦', label:'Recomendaciones IA', sub:'Activo · aprende de tu actividad'},
              {icon:'⚐', label:'Privacidad', sub:'Perfil público'},
            ].map((s,i,a) => (
              <button key={i} style={{
                width:'100%', padding:'13px 14px', background:'transparent', border:0,
                borderBottom: i < a.length-1 ? '.5px solid var(--line)' : 'none',
                display:'flex', alignItems:'center', gap:12, cursor:'pointer', textAlign:'left',
              }}>
                <span style={{color:'var(--gold)', fontSize:16, width:20}}>{s.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13, color:'var(--ink)'}}>{s.label}</div>
                  <div style={{fontSize:11, color:'var(--ink-mute)', marginTop:2}}>{s.sub}</div>
                </div>
                <span style={{color:'var(--ink-mute)', fontSize:14}}>›</span>
              </button>
            ))}
          </div>
        </section>

        <div style={{padding:'20px', textAlign:'center'}}>
          <button onClick={() => onNav('business')} className="btn btn-ghost" style={{fontSize:12.5}}>
            ⚐ Cambiar a cuenta de negocio
          </button>
        </div>
      </div>
      <window.BottomNav screen="user" onNav={onNav}/>
    </div>
  );
}

// ────────────────────────────────────────────
// BUSINESS PROFILE
// ────────────────────────────────────────────
function BusinessProfileScreen({ onNav }) {
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:90}} className="nofx">
        <ProfileHeader title="Panel de negocio" onBack={() => onNav('account')} action={
          <RoleSwitchPill currentRole="business" onSwitch={onNav}/>
        }/>

        {/* Cover + logo */}
        <div style={{position:'relative', background:'var(--panel)'}}>
          <window.StripeTile height={140} radius={0} label="COVER" meta="1440 × 640"/>
          <div style={{position:'absolute', bottom:-36, left:20, display:'flex', alignItems:'flex-end', gap:14}}>
            <div style={{
              width:76, height:76, borderRadius:16, background:'var(--panel)',
              border:'3px solid var(--panel)', boxShadow:'0 4px 20px rgba(26,24,20,.15)',
              display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden',
            }}>
              <Avatar initials={window.BUSINESS.logo} size={70} color="var(--gold)"/>
            </div>
          </div>
        </div>

        <div style={{padding:'46px 20px 16px', background:'var(--panel)', borderBottom:'.5px solid var(--line)'}}>
          <div style={{display:'flex', alignItems:'baseline', gap:8, marginBottom:4, flexWrap:'wrap'}}>
            <h1 style={{margin:0, fontFamily:'var(--serif)', fontSize:22, letterSpacing:'-.01em', fontWeight:400, lineHeight:1.15}}>{window.BUSINESS.name}</h1>
            {window.BUSINESS.verified && (
              <span style={{
                color:'var(--gold)', fontSize:12, background:'var(--gold-soft, rgba(184,137,43,.1))',
                width:18, height:18, display:'inline-flex', alignItems:'center', justifyContent:'center', borderRadius:99,
                flexShrink:0,
              }}>✓</span>
            )}
          </div>
          <div style={{fontSize:12.5, color:'var(--ink-dim)', marginBottom:14}}>{window.BUSINESS.tagline}</div>
          <div style={{display:'flex', gap:8}}>
            <button onClick={() => onNav('create-post')} className="btn btn-gold" style={{flex:1, fontSize:13}}>+ Crear publicación</button>
            <button className="btn btn-ghost" style={{padding:'12px 14px'}}>✎</button>
            <button className="btn btn-ghost" style={{padding:'12px 14px'}}>⇱</button>
          </div>
        </div>

        {/* Quick KPIs */}
        <section style={{padding:'18px 20px 8px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>RENDIMIENTO · ESTE MES</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:10}}>
            {[
              {l:'Alcance', v:'12.4k', d:'+23%'},
              {l:'Clicks', v:'1,924', d:'+18%'},
              {l:'WhatsApp', v:'569', d:'+42%'},
              {l:'Reservas', v:'131', d:'+12%'},
            ].map((m,i)=>(
              <div key={i} style={{padding:'12px 14px', background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10}}>
                <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em'}}>{m.l.toUpperCase()}</div>
                <div style={{display:'flex', alignItems:'baseline', gap:8, marginTop:6}}>
                  <div style={{fontFamily:'var(--serif)', fontSize:22, fontWeight:500}}>{m.v}</div>
                  <div className="mono" style={{fontSize:10.5, color:'var(--success)'}}>↑ {m.d}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => onNav('analytics')} className="btn btn-ghost" style={{width:'100%', fontSize:12.5}}>
            Ver analytics completo →
          </button>
        </section>

        {/* Quick actions */}
        <section style={{padding:'18px 20px 0'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>GESTIÓN</div>
          <div style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, overflow:'hidden'}}>
            {[
              {icon:'◈', label:'Mis publicaciones', sub:`${window.MY_POSTS.filter(p=>p.status==='live').length} activas · ${window.MY_POSTS.filter(p=>p.status==='pending').length} en revisión`, nav:'my-posts'},
              {icon:'◉', label:'Crear post',         sub:'Evento · Promo · Standard',         nav:'create-post'},
              {icon:'▲', label:'Analytics',          sub:'Alcance, clicks, reservas',         nav:'analytics'},
              {icon:'⊞', label:'Galería',            sub:`${window.BUSINESS.gallery} fotos · subir más`},
              {icon:'◔', label:'Horarios',           sub:window.BUSINESS.hours},
              {icon:'⚙', label:'Equipo',             sub:`${window.BUSINESS.members} miembros`},
            ].map((s,i,a) => (
              <button key={i} onClick={() => s.nav && onNav(s.nav)} style={{
                width:'100%', padding:'14px', background:'transparent', border:0,
                borderBottom: i < a.length-1 ? '.5px solid var(--line)' : 'none',
                display:'flex', alignItems:'center', gap:12, cursor:'pointer', textAlign:'left',
              }}>
                <span style={{color:'var(--gold)', fontSize:15, width:20}}>{s.icon}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13.5, color:'var(--ink)', fontWeight:500}}>{s.label}</div>
                  <div style={{fontSize:11, color:'var(--ink-mute)', marginTop:2}}>{s.sub}</div>
                </div>
                <span style={{color:'var(--ink-mute)', fontSize:14}}>›</span>
              </button>
            ))}
          </div>
        </section>

        {/* Contact info */}
        <section style={{padding:'18px 20px 0'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>CONTACTO</div>
          <div style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, padding:14}}>
            <InfoRow icon="✆" label="WhatsApp" value={window.BUSINESS.contact.whatsapp}/>
            <InfoRow icon="☏" label="Teléfono" value={window.BUSINESS.contact.phone}/>
            <InfoRow icon="✉" label="Email" value={window.BUSINESS.contact.email}/>
            <InfoRow icon="⌖" label="Dirección" value={window.BUSINESS.address}/>
            <InfoRow icon="⌬" label="Web" value={window.BUSINESS.contact.web} last/>
          </div>
        </section>

        {/* Social */}
        <section style={{padding:'18px 20px 0'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>REDES</div>
          <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
            {[
              {n:'Instagram', v:window.BUSINESS.social.instagram},
              {n:'Facebook', v:window.BUSINESS.social.facebook},
              {n:'TikTok', v:window.BUSINESS.social.tiktok},
            ].map((s,i)=>(
              <div key={i} style={{
                flex:'1 1 140px', padding:'10px 12px',
                background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10,
              }}>
                <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.12em'}}>{s.n.toUpperCase()}</div>
                <div style={{fontSize:12.5, marginTop:3, color:'var(--ink)'}}>{s.v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section style={{padding:'18px 20px 30px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:10}}>DESCRIPCIÓN</div>
          <p style={{margin:0, fontSize:13, color:'var(--ink-dim)', lineHeight:1.55}}>{window.BUSINESS.description}</p>
        </section>
      </div>
      <window.BottomNav screen="business" onNav={onNav}/>
    </div>
  );
}

function InfoRow({ icon, label, value, last }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:12, padding:'10px 0',
      borderBottom: last ? 'none' : '.5px solid var(--line)',
    }}>
      <span style={{color:'var(--gold)', fontSize:14, width:18}}>{icon}</span>
      <div style={{flex:1, minWidth:0}}>
        <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.12em'}}>{label.toUpperCase()}</div>
        <div style={{fontSize:12.5, marginTop:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{value}</div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// CREATE POST
// ────────────────────────────────────────────
function CreatePostScreen({ onNav }) {
  const [type, setType] = React.useState('event');
  const [preview, setPreview] = React.useState(false);
  const [form, setForm] = React.useState({
    title:'Viernes de jazz acústico',
    desc:'Trío en vivo en el salón principal. Cena disponible desde las 20h.',
    date:'Viernes 28 · 21:00',
    link:'',
    terms:'No acumulable con otras promociones. Sujeto a disponibilidad.',
    start:'', end:'',
  });
  const setF = (k, v) => setForm(p => ({...p, [k]:v}));

  const TYPES = [
    {id:'event',    label:'Evento',    sub:'Con fecha y link',       icon:'◉'},
    {id:'promo',    label:'Promoción', sub:'Con vigencia y términos',icon:'◈'},
    {id:'standard', label:'Visita',    sub:'Post general',           icon:'○'},
  ];

  if (preview) {
    return <PreviewPost type={type} form={form} onBack={() => setPreview(false)} onSubmit={() => { setPreview(false); onNav('my-posts'); }}/>;
  }

  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:120}} className="nofx">
        <ProfileHeader title="Nueva publicación" onBack={() => onNav('business')} action={
          <button onClick={() => setPreview(true)} style={{background:'transparent', border:0, color:'var(--gold-deep)', fontSize:12.5, cursor:'pointer', fontWeight:600, fontFamily:'var(--mono)', letterSpacing:'.1em'}}>VISTA PREVIA</button>
        }/>

        {/* Type selector */}
        <section style={{padding:'20px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>TIPO DE PUBLICACIÓN</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8}}>
            {TYPES.map(t => (
              <button key={t.id} onClick={() => setType(t.id)}
                style={{
                  padding:'14px 10px', borderRadius:12,
                  background: type===t.id ? 'var(--ink)' : 'var(--panel)',
                  color: type===t.id ? 'var(--bg)' : 'var(--ink)',
                  border:'.5px solid', borderColor: type===t.id ? 'var(--ink)' : 'var(--line)',
                  cursor:'pointer', textAlign:'center',
                }}>
                <div style={{fontSize:18, marginBottom:4, color: type===t.id ? 'var(--gold)' : 'var(--gold)'}}>{t.icon}</div>
                <div style={{fontSize:12.5, fontWeight:600}}>{t.label}</div>
                <div style={{fontSize:10, color: type===t.id ? 'rgba(245,240,230,.7)' : 'var(--ink-mute)', marginTop:2}}>{t.sub}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Cover uploader */}
        <section style={{padding:'0 20px 20px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:10}}>IMAGEN / VIDEO DE PORTADA</div>
          <div style={{position:'relative'}}>
            <window.StripeTile height={160} label="ARRASTRÁ O TOCÁ" meta="PNG · JPG · MP4 · 1440×640">
              <div style={{
                position:'absolute', inset:0, display:'flex', flexDirection:'column',
                alignItems:'center', justifyContent:'center', color:'var(--ink-dim)', gap:6,
              }}>
                <div style={{fontSize:22, color:'var(--gold-deep)'}}>⊞</div>
                <div className="mono" style={{fontSize:11, letterSpacing:'.12em'}}>SUBIR PORTADA</div>
              </div>
            </window.StripeTile>
          </div>
        </section>

        {/* Form */}
        <section style={{padding:'0 20px 20px', display:'flex', flexDirection:'column', gap:14}}>
          <FormField label="Título">
            <input value={form.title} onChange={(e) => setF('title', e.target.value)} style={inputStyle()}/>
          </FormField>
          <FormField label="Descripción">
            <textarea value={form.desc} onChange={(e) => setF('desc', e.target.value)} rows={3} style={{...inputStyle(), resize:'none', padding:'10px 12px', fontFamily:'var(--sans)', lineHeight:1.5}}/>
          </FormField>

          {type === 'event' && (
            <>
              <FormField label="Fecha y hora">
                <input value={form.date} onChange={(e) => setF('date', e.target.value)} placeholder="Viernes 28 · 21:00" style={inputStyle()}/>
              </FormField>
              <FormField label="Link de reserva / entradas (opcional)">
                <input value={form.link} onChange={(e) => setF('link', e.target.value)} placeholder="https://..." style={inputStyle()}/>
              </FormField>
            </>
          )}

          {type === 'promo' && (
            <>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
                <FormField label="Inicio"><input value={form.start} onChange={(e) => setF('start', e.target.value)} placeholder="Lun 24/04" style={inputStyle()}/></FormField>
                <FormField label="Fin"><input value={form.end} onChange={(e) => setF('end', e.target.value)} placeholder="Dom 30/04" style={inputStyle()}/></FormField>
              </div>
              <FormField label="Términos y condiciones">
                <textarea value={form.terms} onChange={(e) => setF('terms', e.target.value)} rows={3} style={{...inputStyle(), resize:'none', padding:'10px 12px', fontFamily:'var(--sans)', lineHeight:1.5}}/>
              </FormField>
            </>
          )}

          {/* Category tags */}
          <FormField label="Categoría">
            <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
              {Object.values(window.CATS).slice(0,5).map((c,i) => (
                <span key={c.id} className="chip" data-active={i===0}>{c.label}</span>
              ))}
            </div>
          </FormField>
        </section>

        {/* Approval notice */}
        <div style={{margin:'0 20px 20px', padding:14, background:'var(--gold-soft, rgba(184,137,43,.08))', border:'.5px solid rgba(184,137,43,.3)', borderRadius:10, display:'flex', gap:10}}>
          <div style={{color:'var(--gold-deep)', fontSize:16, lineHeight:1}}>ⓘ</div>
          <div>
            <div style={{fontSize:12.5, color:'var(--ink)', fontWeight:600, marginBottom:3}}>Revisión antes de publicar</div>
            <div style={{fontSize:11.5, color:'var(--ink-dim)', lineHeight:1.45}}>Las publicaciones pasan por curaduría (≈ 15 min) antes de aparecer en el feed.</div>
          </div>
        </div>
      </div>

      {/* Sticky action bar */}
      <div style={{
        padding:'12px 16px 22px', background:'var(--panel)',
        borderTop:'.5px solid var(--line)', display:'flex', gap:8,
      }}>
        <button className="btn btn-ghost" style={{flex:1}}>Guardar borrador</button>
        <button onClick={() => setPreview(true)} className="btn btn-gold" style={{flex:1.5}}>Previsualizar →</button>
      </div>
    </div>
  );
}

function inputStyle() {
  return {
    width:'100%', height:40, padding:'0 12px',
    background:'var(--panel)', border:'.5px solid var(--line-2)', borderRadius:8,
    color:'var(--ink)', fontSize:13.5, fontFamily:'var(--sans)', outline:'none',
  };
}
function FormField({ label, children }) {
  return (
    <label style={{display:'flex', flexDirection:'column', gap:6}}>
      <span className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em', textTransform:'uppercase'}}>{label}</span>
      {children}
    </label>
  );
}

function PreviewPost({ type, form, onBack, onSubmit }) {
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:120}} className="nofx">
        <ProfileHeader title="Vista previa" onBack={onBack} action={
          <span className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em', padding:'4px 8px', background:'var(--panel-2)', borderRadius:4}}>BORRADOR</span>
        }/>
        <div style={{padding:'20px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>ASÍ SE VERÁ EN EL FEED</div>
          <article style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:14, overflow:'hidden'}}>
            <window.StripeTile label={type.toUpperCase()} meta={`PORTADA · ${window.BUSINESS.name.toUpperCase()}`} height={180} radius={0}/>
            <div style={{padding:'14px 16px 16px'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
                <span className="mono" style={{fontSize:10, color:'var(--gold)', letterSpacing:'.14em'}}>
                  {type === 'event' ? '◉ EVENTO' : type === 'promo' ? '◈ PROMOCIÓN' : '○ VISITA'}
                </span>
                <span className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.1em'}}>AHORA MISMO</span>
              </div>
              <h3 style={{margin:'0 0 6px', fontSize:17, fontWeight:600, lineHeight:1.25}}>{form.title}</h3>
              <div style={{fontSize:13, color:'var(--ink-dim)', marginBottom:12}}>{window.BUSINESS.name} · Villa Morra</div>
              <p style={{margin:'0 0 14px', fontSize:13, color:'var(--ink-dim)', lineHeight:1.5}}>{form.desc}</p>
              {type === 'event' && form.date && (
                <div style={{
                  padding:'10px 12px', background:'var(--panel-2)', border:'.5px solid var(--line)',
                  borderRadius:8, display:'flex', alignItems:'center', gap:10, marginBottom:12,
                }}>
                  <span style={{color:'var(--gold)', fontSize:14}}>◴</span>
                  <span className="mono" style={{fontSize:12, letterSpacing:'.08em'}}>{form.date}</span>
                </div>
              )}
              {type === 'promo' && (
                <div style={{
                  padding:'10px 12px', background:'var(--gold-soft, rgba(184,137,43,.08))',
                  border:'.5px solid rgba(184,137,43,.3)', borderRadius:8,
                  display:'flex', alignItems:'center', gap:10, marginBottom:12,
                }}>
                  <span style={{color:'var(--gold-deep)', fontSize:14}}>◈</span>
                  <span className="mono" style={{fontSize:11, letterSpacing:'.08em'}}>
                    VIGENCIA · {form.start || 'HOY'} → {form.end || '—'}
                  </span>
                </div>
              )}
              <button className="btn btn-gold" style={{width:'100%'}}>
                {type === 'event' ? 'Reservar' : type === 'promo' ? 'Ver promoción' : 'Visitar'} →
              </button>
            </div>
          </article>

          <div style={{marginTop:20, padding:14, background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10}}>
            <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em', marginBottom:8}}>CHECKLIST</div>
            {[
              {ok:true, t:'Imagen de portada lista'},
              {ok:true, t:'Título + descripción'},
              {ok:type==='event' ? !!form.date : true, t:'Campos específicos del tipo'},
              {ok:true, t:'Cumple políticas de contenido'},
            ].map((c,i) => (
              <div key={i} style={{display:'flex', alignItems:'center', gap:10, padding:'6px 0', fontSize:12.5}}>
                <span style={{color: c.ok ? 'var(--success)' : 'var(--ink-mute)', width:14, fontSize:13}}>{c.ok ? '✓' : '○'}</span>
                <span style={{color: c.ok ? 'var(--ink)' : 'var(--ink-mute)'}}>{c.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{padding:'12px 16px 22px', background:'var(--panel)', borderTop:'.5px solid var(--line)', display:'flex', gap:8}}>
        <button onClick={onBack} className="btn btn-ghost" style={{flex:1}}>← Editar</button>
        <button onClick={onSubmit} className="btn btn-gold" style={{flex:1.5}}>Enviar a revisión →</button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// MY POSTS DASHBOARD
// ────────────────────────────────────────────
function MyPostsScreen({ onNav }) {
  const [filter, setFilter] = React.useState('all');
  const posts = filter==='all' ? window.MY_POSTS : window.MY_POSTS.filter(p => p.status === filter);
  const typeLabel = (t) => t==='event' ? 'EVENTO' : t==='promo' ? 'PROMO' : 'VISITA';
  const statusColor = (s) => s==='live' ? 'var(--success)' : s==='pending' ? 'var(--gold-deep)' : s==='archived' ? 'var(--ink-mute)' : 'var(--ink-mute)';
  const statusLabel = (s) => s==='live' ? '● EN VIVO' : s==='pending' ? '◴ EN REVISIÓN' : s==='archived' ? '◌ ARCHIVADA' : s;

  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:90}} className="nofx">
        <ProfileHeader title="Mis publicaciones" onBack={() => onNav('business')} action={
          <button onClick={() => onNav('create-post')} style={{background:'var(--ink)', color:'var(--bg)', border:0, borderRadius:8, padding:'8px 12px', fontSize:12, fontWeight:600, cursor:'pointer'}}>+ Nueva</button>
        }/>

        {/* Summary */}
        <div style={{padding:'18px 20px', background:'var(--panel)', borderBottom:'.5px solid var(--line)'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:6}}>
            {[
              {l:'Total', v:window.MY_POSTS.length},
              {l:'En vivo', v:window.MY_POSTS.filter(p=>p.status==='live').length, c:'var(--success)'},
              {l:'Revisión', v:window.MY_POSTS.filter(p=>p.status==='pending').length, c:'var(--gold-deep)'},
              {l:'Archivadas', v:window.MY_POSTS.filter(p=>p.status==='archived').length, c:'var(--ink-mute)'},
            ].map((s,i)=>(
              <div key={i} style={{textAlign:'center'}}>
                <div style={{fontFamily:'var(--serif)', fontSize:26, fontWeight:500, color: s.c || 'var(--ink)'}}>{s.v}</div>
                <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em', textTransform:'uppercase'}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{display:'flex', gap:6, padding:'14px 20px 6px', overflowX:'auto', scrollbarWidth:'none'}} className="nofx">
          {[
            {id:'all', l:'Todas'},
            {id:'live', l:'En vivo'},
            {id:'pending', l:'En revisión'},
            {id:'archived', l:'Archivadas'},
          ].map(f => (
            <button key={f.id} className="chip" data-active={filter===f.id} onClick={() => setFilter(f.id)}>{f.l}</button>
          ))}
        </div>

        {/* Posts */}
        <div style={{padding:'8px 20px', display:'flex', flexDirection:'column', gap:10}}>
          {posts.map(p => (
            <article key={p.id} style={{
              background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, overflow:'hidden',
            }}>
              <div style={{display:'flex', gap:12, padding:'12px'}}>
                <window.StripeTile height={72} style={{width:72, flexShrink:0, borderRadius:8}} label={typeLabel(p.type)}/>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:8}}>
                    <div className="mono" style={{fontSize:9.5, color: statusColor(p.status), letterSpacing:'.14em'}}>{statusLabel(p.status)}</div>
                    <button style={{background:'transparent', border:0, color:'var(--ink-mute)', cursor:'pointer', fontSize:14, padding:0}}>⋯</button>
                  </div>
                  <div style={{fontSize:13.5, fontWeight:600, marginTop:4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{p.title}</div>
                  <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.08em', marginTop:3}}>{p.date.toUpperCase()}</div>
                </div>
              </div>

              {p.status !== 'pending' ? (
                <div style={{
                  display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:0,
                  borderTop:'.5px solid var(--line)', background:'var(--panel-2)',
                }}>
                  {[
                    {l:'Vistas', v:p.views.toLocaleString('es-PY')},
                    {l:'Clicks', v:p.clicks.toLocaleString('es-PY')},
                    {l:'Saves', v:p.saves},
                    {l:'WApp', v:p.whatsapp},
                    {l:'Reserv.', v:p.reservations},
                  ].map((m,i) => (
                    <div key={i} style={{
                      padding:'8px 4px', textAlign:'center',
                      borderRight: i<4 ? '.5px solid var(--line)' : 'none',
                    }}>
                      <div className="mono" style={{fontSize:12, fontWeight:600}}>{m.v}</div>
                      <div className="mono" style={{fontSize:9, color:'var(--ink-mute)', letterSpacing:'.1em', textTransform:'uppercase', marginTop:2}}>{m.l}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  padding:'10px 14px', background:'var(--gold-soft, rgba(184,137,43,.08))',
                  borderTop:'.5px solid var(--line)',
                  fontSize:11.5, color:'var(--ink-dim)', display:'flex', alignItems:'center', gap:8,
                }}>
                  <span style={{color:'var(--gold-deep)'}}>ⓘ</span>
                  Enviada a revisión hace 12 min · <span className="mono" style={{color:'var(--gold-deep)', letterSpacing:'.08em'}}>≈ 3 min restantes</span>
                </div>
              )}

              <div style={{display:'flex', gap:0, borderTop:'.5px solid var(--line)'}}>
                <button style={rowBtnStyle()}>✎ Editar</button>
                <button style={rowBtnStyle(true)}>▲ Analytics</button>
                <button style={{...rowBtnStyle(true), color:'var(--danger)'}}>🗑 Borrar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <window.BottomNav screen="business" onNav={onNav}/>
    </div>
  );
}

function rowBtnStyle(borderLeft) {
  return {
    flex:1, padding:'10px 8px', background:'transparent', border:0,
    borderLeft: borderLeft ? '.5px solid var(--line)' : 'none',
    color:'var(--ink)', cursor:'pointer', fontSize:12, fontFamily:'var(--mono)',
    letterSpacing:'.06em',
  };
}

// ────────────────────────────────────────────
// ANALYTICS
// ────────────────────────────────────────────
function AnalyticsScreen({ onNav }) {
  const [range, setRange] = React.useState('30d');
  // Pseudo sparkline data
  const spark = [3, 5, 4, 7, 6, 9, 8, 11, 10, 14, 12, 15, 13, 17, 16, 19, 18, 22, 20, 24, 23, 27, 25, 30, 28, 32, 30, 35, 33, 38];
  const mx = Math.max(...spark);
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:90}} className="nofx">
        <ProfileHeader title="Analytics" onBack={() => onNav('business')}/>

        {/* Range selector */}
        <div style={{padding:'16px 20px 8px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:10}}>
          <div style={{flex:1, minWidth:0}}>
            <div style={{fontFamily:'var(--serif)', fontSize:19, letterSpacing:'-.01em', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{window.BUSINESS.name}</div>
            <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em', marginTop:2}}>
              {range === '7d' ? 'ÚLTIMOS 7 DÍAS' : range === '30d' ? 'ÚLTIMOS 30 DÍAS' : 'ESTE AÑO'}
            </div>
          </div>
          <div style={{display:'flex', gap:4, background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:8, padding:3, flexShrink:0}}>
            {[{id:'7d',l:'7d'},{id:'30d',l:'30d'},{id:'year',l:'Año'}].map(r => (
              <button key={r.id} onClick={() => setRange(r.id)} style={{
                padding:'6px 10px', borderRadius:6, border:0,
                background: range===r.id ? 'var(--ink)' : 'transparent',
                color: range===r.id ? 'var(--bg)' : 'var(--ink-dim)',
                fontFamily:'var(--mono)', fontSize:11, fontWeight:600, cursor:'pointer',
                letterSpacing:'.08em',
              }}>{r.l.toUpperCase()}</button>
            ))}
          </div>
        </div>

        {/* Hero chart */}
        <div style={{margin:'12px 20px 0', padding:'18px', background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:14}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:14}}>
            <div>
              <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em'}}>ALCANCE TOTAL</div>
              <div style={{display:'flex', alignItems:'baseline', gap:10, marginTop:4}}>
                <div style={{fontFamily:'var(--serif)', fontSize:36, fontWeight:500, letterSpacing:'-.01em'}}>12,428</div>
                <div className="mono" style={{fontSize:12, color:'var(--success)'}}>↑ 23%</div>
              </div>
            </div>
          </div>
          {/* Sparkline */}
          <svg viewBox="0 0 300 90" style={{width:'100%', height:90, display:'block'}}>
            <defs>
              <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--gold)" stopOpacity=".3"/>
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path
              d={`M 0 ${90 - (spark[0]/mx)*80} ${spark.map((v,i) => `L ${(i/(spark.length-1))*300} ${90 - (v/mx)*80}`).join(' ')} L 300 90 L 0 90 Z`}
              fill="url(#sparkGrad)"
            />
            <path
              d={`M 0 ${90 - (spark[0]/mx)*80} ${spark.map((v,i) => `L ${(i/(spark.length-1))*300} ${90 - (v/mx)*80}`).join(' ')}`}
              fill="none" stroke="var(--gold)" strokeWidth="1.5"
            />
          </svg>
          <div style={{display:'flex', justifyContent:'space-between', marginTop:6, fontFamily:'var(--mono)', fontSize:9, color:'var(--ink-mute)', letterSpacing:'.1em'}}>
            <span>26 MAR</span><span>10 ABR</span><span>HOY</span>
          </div>
        </div>

        {/* KPI grid */}
        <section style={{padding:'18px 20px 8px'}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            {[
              {l:'Vistas únicas', v:'8,214', d:'+18%', b:62},
              {l:'Clicks al post', v:'1,924', d:'+22%', b:78},
              {l:'WhatsApp',      v:'569',   d:'+42%', b:94},
              {l:'Reservas',      v:'131',   d:'+12%', b:45},
              {l:'Saves',         v:'432',   d:'+8%',  b:38},
              {l:'CTR',           v:'15.4%', d:'+3pp', b:68},
            ].map((m,i) => (
              <div key={i} style={{padding:'12px 14px', background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10}}>
                <div className="mono" style={{fontSize:9.5, color:'var(--ink-mute)', letterSpacing:'.14em'}}>{m.l.toUpperCase()}</div>
                <div style={{display:'flex', alignItems:'baseline', gap:8, marginTop:6}}>
                  <div style={{fontFamily:'var(--serif)', fontSize:20, fontWeight:500}}>{m.v}</div>
                  <div className="mono" style={{fontSize:10, color:'var(--success)'}}>↑ {m.d}</div>
                </div>
                <div style={{marginTop:8, height:3, background:'var(--line)', borderRadius:2, overflow:'hidden'}}>
                  <div style={{width:`${m.b}%`, height:'100%', background:'var(--gold)'}}/>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top posts */}
        <section style={{padding:'18px 20px 0'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>TOP PUBLICACIONES</div>
          <div style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, overflow:'hidden'}}>
            {window.MY_POSTS.filter(p=>p.status==='live').sort((a,b)=>b.views-a.views).slice(0,4).map((p,i,a) => (
              <div key={p.id} style={{
                display:'flex', gap:12, padding:'12px 14px', alignItems:'center',
                borderBottom: i < a.length-1 ? '.5px solid var(--line)' : 'none',
              }}>
                <div className="mono" style={{fontSize:11, color:'var(--ink-mute)', width:18, textAlign:'right'}}>{String(i+1).padStart(2,'0')}</div>
                <window.StripeTile height={40} style={{width:40, borderRadius:6, flexShrink:0}} label={p.type.slice(0,4).toUpperCase()}/>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:12.5, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{p.title}</div>
                  <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.08em', marginTop:2}}>
                    {p.views.toLocaleString('es-PY')} vistas · {p.clicks} clicks · {p.reservations} reservas
                  </div>
                </div>
                <div style={{width:60, height:20}}>
                  <MiniSpark value={p.views/6000}/>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Audience breakdown */}
        <section style={{padding:'18px 20px 30px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>AUDIENCIA</div>
          <div style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, padding:14}}>
            <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.12em', marginBottom:10}}>BARRIOS QUE MÁS TE VEN</div>
            {[
              {n:'Villa Morra', pct:34},
              {n:'Carmelitas', pct:22},
              {n:'Las Mercedes', pct:18},
              {n:'Centro', pct:14},
              {n:'Manorá', pct:12},
            ].map((b,i) => (
              <div key={i} style={{display:'flex', alignItems:'center', gap:10, padding:'6px 0'}}>
                <div style={{width:90, fontSize:12}}>{b.n}</div>
                <div style={{flex:1, height:4, background:'var(--line)', borderRadius:2, overflow:'hidden'}}>
                  <div style={{width:`${b.pct*2.5}%`, height:'100%', background:'var(--gold)'}}/>
                </div>
                <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', width:34, textAlign:'right'}}>{b.pct}%</div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <window.BottomNav screen="business" onNav={onNav}/>
    </div>
  );
}

function MiniSpark({ value }) {
  const pts = [0.3, 0.5, 0.4, 0.7, 0.6, 0.9, value].map((v,i,a) => `${(i/(a.length-1))*60},${20 - v*16}`).join(' ');
  return (
    <svg viewBox="0 0 60 20" width="60" height="20">
      <polyline points={pts} fill="none" stroke="var(--gold)" strokeWidth="1.2"/>
    </svg>
  );
}

// ────────────────────────────────────────────
// ACCOUNT SWITCHER — lands here when user taps "Perfil"
// Persistent choice in localStorage; pill at top to switch back.
// ────────────────────────────────────────────
const ACCOUNTS = [
  {
    id:'user',
    role:'personal',
    name:'Camila Rodríguez',
    sub:'@camirod · Personal',
    avatar:'CR',
    color:'var(--gold)',
    meta:[
      {l:'Guardados', v:USER.stats.saved},
      {l:'Asistidos', v:USER.stats.attended},
      {l:'Reseñas',   v:USER.stats.reviews},
    ],
  },
  {
    id:'business',
    role:'business',
    name:BUSINESS.name,
    sub:BUSINESS.tagline,
    avatar:BUSINESS.logo,
    color:'var(--ink)',
    meta:[
      {l:'Alcance',  v:'12.4k'},
      {l:'Reservas', v:131},
      {l:'Posts',    v:MY_POSTS.filter(p=>p.status==='live').length},
    ],
  },
];

function AccountSwitcherScreen({ onNav }) {
  const [chosen, setChosen] = React.useState(() => {
    try { return localStorage.getItem('radar:role') || null; } catch { return null; }
  });
  const pick = (id) => {
    try { localStorage.setItem('radar:role', id); } catch {}
    setChosen(id);
    onNav(id);
  };

  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:90}} className="nofx">
        {/* Hero */}
        <div style={{padding:'28px 20px 18px', borderBottom:'.5px solid var(--line)'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--gold-deep)', letterSpacing:'.18em', marginBottom:10}}>◈ RADAR ASU · PERFIL</div>
          <h1 style={{margin:0, fontFamily:'var(--serif)', fontSize:30, lineHeight:1.05, letterSpacing:'-.015em', fontWeight:400, textWrap:'pretty'}}>
            ¿Cómo querés usar<br/>Radar hoy?
          </h1>
          <p style={{margin:'10px 0 0', fontSize:13, color:'var(--ink-dim)', lineHeight:1.5}}>
            Tu cuenta tiene dos modos. Podés cambiar entre ellos cuando quieras.
          </p>
        </div>

        {/* Option cards */}
        <section style={{padding:'20px', display:'flex', flexDirection:'column', gap:12}}>
          {ACCOUNTS.map(a => (
            <button key={a.id} onClick={() => pick(a.id)} style={{
              padding:0, background:'var(--panel)', border:'.5px solid var(--line)',
              borderRadius:16, cursor:'pointer', textAlign:'left', overflow:'hidden',
              transition:'transform .15s ease, border-color .15s ease',
            }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--gold)'}
              onMouseOut={(e)  => e.currentTarget.style.borderColor = 'var(--line)'}
            >
              <div style={{padding:'18px 16px', display:'flex', gap:14, alignItems:'center'}}>
                <Avatar initials={a.avatar} size={56} color={a.color}/>
                <div style={{flex:1, minWidth:0}}>
                  <div className="mono" style={{fontSize:10, color:'var(--gold-deep)', letterSpacing:'.16em', marginBottom:3}}>
                    {a.role === 'personal' ? '◐ CUENTA PERSONAL' : '⚐ CUENTA DE NEGOCIO'}
                  </div>
                  <div style={{fontFamily:'var(--serif)', fontSize:19, lineHeight:1.15, letterSpacing:'-.01em'}}>{a.name}</div>
                  <div style={{fontSize:11.5, color:'var(--ink-dim)', marginTop:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{a.sub}</div>
                </div>
                <span style={{color:'var(--ink-mute)', fontSize:18}}>›</span>
              </div>
              <div style={{
                display:'grid', gridTemplateColumns:'repeat(3,1fr)',
                borderTop:'.5px solid var(--line)', background:'var(--panel-2)',
              }}>
                {a.meta.map((m,i) => (
                  <div key={i} style={{
                    padding:'10px 4px', textAlign:'center',
                    borderRight: i<2 ? '.5px solid var(--line)' : 'none',
                  }}>
                    <div style={{fontFamily:'var(--serif)', fontSize:16, fontWeight:500}}>{m.v}</div>
                    <div className="mono" style={{fontSize:9, color:'var(--ink-mute)', letterSpacing:'.12em', textTransform:'uppercase', marginTop:2}}>{m.l}</div>
                  </div>
                ))}
              </div>
              <div style={{
                padding:'10px 16px', fontSize:11.5, color: chosen===a.id ? 'var(--success)' : 'var(--ink-mute)',
                background:'var(--panel)', borderTop:'.5px solid var(--line)',
                display:'flex', alignItems:'center', gap:8,
              }}>
                {chosen === a.id ? (
                  <><span>✓</span><span>Último modo utilizado · Continuar</span></>
                ) : (
                  <>
                    <span className="mono" style={{letterSpacing:'.12em', fontSize:10}}>
                      {a.role === 'personal' ? 'DESCUBRIR · GUARDAR · ASISTIR' : 'PUBLICAR · ANALÍTICA · GESTIÓN'}
                    </span>
                  </>
                )}
              </div>
            </button>
          ))}
        </section>

        {/* Role descriptions */}
        <section style={{padding:'0 20px 20px'}}>
          <div className="mono" style={{fontSize:10.5, color:'var(--ink-mute)', letterSpacing:'.16em', marginBottom:12}}>¿QUÉ INCLUYE CADA UNO?</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            <RoleCard
              title="Personal"
              lines={['Feed curado por IA','Guardar y reservar','Historial y reseñas','Stickers de moneda']}
            />
            <RoleCard
              title="Negocio"
              lines={['Crear eventos y promos','Analytics completo','Gestión del equipo','Verificación']}
            />
          </div>
        </section>

        {/* Footer: add, switch, logout */}
        <section style={{padding:'0 20px 28px'}}>
          <div style={{background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12, overflow:'hidden'}}>
            <FooterRow icon="+" label="Agregar otra cuenta" sub="Hasta 3 cuentas por dispositivo"/>
            <FooterRow icon="⇄" label="Invitación de negocio" sub="Unirte a un negocio existente"/>
            <FooterRow icon="⎋" label="Cerrar sesión" sub="camila@radar.asu" last tone="danger" onClick={() => window.__radarLogout && window.__radarLogout()}/>
          </div>
        </section>
      </div>
      <window.BottomNav screen="account" onNav={onNav}/>
    </div>
  );
}

function RoleCard({ title, lines }) {
  return (
    <div style={{padding:14, background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12}}>
      <div style={{fontFamily:'var(--serif)', fontSize:16, fontWeight:500, marginBottom:8, letterSpacing:'-.01em'}}>{title}</div>
      <div style={{display:'flex', flexDirection:'column', gap:5}}>
        {lines.map((l,i) => (
          <div key={i} style={{fontSize:11.5, color:'var(--ink-dim)', display:'flex', gap:6}}>
            <span style={{color:'var(--gold)'}}>·</span>{l}
          </div>
        ))}
      </div>
    </div>
  );
}

function FooterRow({ icon, label, sub, last, tone, onClick }) {
  return (
    <button onClick={onClick} style={{
      width:'100%', padding:'13px 14px', background:'transparent', border:0,
      borderBottom: last ? 'none' : '.5px solid var(--line)',
      display:'flex', alignItems:'center', gap:12, cursor:'pointer', textAlign:'left',
    }}>
      <span style={{color: tone==='danger' ? 'var(--danger)' : 'var(--gold)', fontSize:16, width:20}}>{icon}</span>
      <div style={{flex:1}}>
        <div style={{fontSize:13, color: tone==='danger' ? 'var(--danger)' : 'var(--ink)'}}>{label}</div>
        <div style={{fontSize:11, color:'var(--ink-mute)', marginTop:2}}>{sub}</div>
      </div>
      <span style={{color:'var(--ink-mute)', fontSize:14}}>›</span>
    </button>
  );
}

// Add role pill to User + Business headers so user can switch back
function RoleSwitchPill({ currentRole, onSwitch }) {
  const other = currentRole === 'user' ? 'business' : 'user';
  const otherLabel = currentRole === 'user' ? 'Negocio' : 'Personal';
  return (
    <button onClick={() => onSwitch(other)} style={{
      display:'inline-flex', alignItems:'center', gap:6, padding:'6px 10px',
      background:'var(--panel-2)', border:'.5px solid var(--line)', borderRadius:99,
      cursor:'pointer', fontSize:11, color:'var(--ink-dim)', fontFamily:'var(--mono)',
      letterSpacing:'.08em',
    }}>
      ⇄ {otherLabel.toUpperCase()}
    </button>
  );
}

Object.assign(window, {
  UserProfileScreen, BusinessProfileScreen, CreatePostScreen, MyPostsScreen, AnalyticsScreen,
  AccountSwitcherScreen, RoleSwitchPill,
});
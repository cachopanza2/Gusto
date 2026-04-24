// Authentication + onboarding flow
// Landing → Auth (signup/login) → Role pick → Onboarding → App
// Session persisted in localStorage as 'radar:session'

const SESSION_KEY = 'radar:session';

const Session = {
  read() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
  },
  write(s) { try { localStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch {} },
  clear()  { try { localStorage.removeItem(SESSION_KEY); } catch {} },
};

// ────────────────────────────────────────────
// Shared pieces
// ────────────────────────────────────────────
function AuthShell({ children, onBack, step, total = 4 }) {
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
      <div style={{
        padding:'14px 16px', display:'flex', alignItems:'center', gap:10,
        borderBottom:'.5px solid var(--line)',
      }}>
        {onBack ? (
          <button onClick={onBack} style={{
            width:34, height:34, borderRadius:8, border:'.5px solid var(--line-2)',
            background:'var(--panel)', color:'var(--ink)', cursor:'pointer', fontSize:14,
          }}>←</button>
        ) : <div style={{width:34}}/>}
        <div style={{flex:1, display:'flex', alignItems:'center', gap:6, justifyContent:'center'}}>
          {Array.from({length: total}).map((_,i) => (
            <span key={i} style={{
              width: i === (step-1) ? 18 : 6, height:6, borderRadius:3,
              background: i < step ? 'var(--gold)' : 'var(--line-2)',
              transition:'width .2s ease',
            }}/>
          ))}
        </div>
        <div style={{width:34}}/>
      </div>
      <div style={{flex:1, overflowY:'auto'}} className="nofx">{children}</div>
    </div>
  );
}

function RadarMark({ size = 56 }) {
  return (
    <div style={{
      width:size, height:size, borderRadius:16,
      background:'var(--ink)',
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      boxShadow:'0 8px 24px rgba(26,24,20,.18)',
    }}>
      <svg viewBox="0 0 48 48" width={size*0.6} height={size*0.6} fill="none">
        <circle cx="24" cy="24" r="18" stroke="var(--gold)" strokeWidth="1.2" opacity=".35"/>
        <circle cx="24" cy="24" r="11" stroke="var(--gold)" strokeWidth="1.2" opacity=".55"/>
        <circle cx="24" cy="24" r="4"  fill="var(--gold)"/>
        <path d="M24 24 L38 14" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

// ────────────────────────────────────────────
// 1 · LANDING
// ────────────────────────────────────────────
function LandingScreen({ onSignup, onLogin, onGoogle }) {
  return (
    <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)', position:'relative', overflow:'hidden'}}>
      {/* Ambient accents */}
      <div aria-hidden style={{
        position:'absolute', top:-80, right:-60, width:240, height:240, borderRadius:999,
        background:'radial-gradient(circle, rgba(184,137,43,.18), transparent 70%)', pointerEvents:'none',
      }}/>
      <div aria-hidden style={{
        position:'absolute', bottom:-60, left:-40, width:200, height:200, borderRadius:999,
        background:'radial-gradient(circle, rgba(184,137,43,.1), transparent 70%)', pointerEvents:'none',
      }}/>

      <div style={{flex:1, padding:'36px 24px 16px', display:'flex', flexDirection:'column'}}>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:'auto'}}>
          <RadarMark size={42}/>
          <div>
            <div className="mono" style={{fontSize:10, color:'var(--gold-deep)', letterSpacing:'.18em'}}>◈ RADAR</div>
            <div style={{fontFamily:'var(--serif)', fontSize:18, letterSpacing:'-.01em', marginTop:-2}}>Asunción</div>
          </div>
        </div>

        <div style={{marginTop:40, marginBottom:28}}>
          <h1 style={{
            margin:'0 0 12px', fontFamily:'var(--serif)', fontWeight:400,
            fontSize:40, lineHeight:1.02, letterSpacing:'-.02em', textWrap:'pretty',
          }}>
            Descubrí<br/>
            qué está<br/>
            pasando <em style={{fontStyle:'italic', color:'var(--gold-deep)'}}>hoy</em><br/>
            en Asunción <span style={{fontSize:28, display:'inline-block', transform:'translateY(2px)'}}>🔥</span>
          </h1>
          <p style={{margin:0, fontSize:14, color:'var(--ink-dim)', lineHeight:1.5, maxWidth:300}}>
            Stories en vivo, reservas en un tap y los mejores planes curados por IA.
          </p>
        </div>

        {/* Live preview strip */}
        <div style={{
          display:'flex', gap:6, marginBottom:24, padding:'10px 12px',
          background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:12,
          alignItems:'center',
        }}>
          <span style={{
            width:8, height:8, borderRadius:99, background:'var(--danger, #D14545)',
            animation:'pulse 1.6s infinite',
          }}/>
          <span className="mono" style={{fontSize:10.5, color:'var(--ink-dim)', letterSpacing:'.12em'}}>
            EN VIVO · <b style={{color:'var(--ink)'}}>27 planes</b> en Villa Morra · actualizado hace 2 min
          </span>
        </div>
      </div>

      {/* CTA stack */}
      <div style={{padding:'0 24px 32px', display:'flex', flexDirection:'column', gap:10}}>
        <button onClick={onGoogle} style={btnPrimary('var(--panel)', 'var(--ink)')}>
          <GoogleGlyph/> Continuar con Google
        </button>
        <button onClick={() => onSignup('email')} style={btnPrimary('var(--ink)', 'var(--bg)')}>
          ✉ Crear cuenta con email
        </button>
        <button onClick={onLogin} style={{
          background:'transparent', border:0, color:'var(--ink-dim)', fontSize:13,
          padding:'12px 0', cursor:'pointer', fontWeight:500,
        }}>
          ¿Ya tenés cuenta? <b style={{color:'var(--ink)', textDecoration:'underline', textDecorationColor:'var(--gold)', textUnderlineOffset:3}}>Iniciar sesión</b>
        </button>
        <div style={{
          fontSize:10.5, color:'var(--ink-mute)', textAlign:'center', lineHeight:1.5,
          marginTop:4, fontFamily:'var(--mono)', letterSpacing:'.04em',
        }}>
          Al continuar aceptás nuestros <u>Términos</u> y <u>Privacidad</u>
        </div>
      </div>
    </div>
  );
}

function btnPrimary(bg, fg) {
  return {
    width:'100%', padding:'15px 16px', border: bg === 'var(--panel)' ? '.5px solid var(--line-2)' : 'none',
    background:bg, color:fg, borderRadius:12, fontSize:14.5, fontWeight:600,
    display:'flex', alignItems:'center', justifyContent:'center', gap:10, cursor:'pointer',
    fontFamily:'var(--sans)',
  };
}

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.5 13.3l7.9 6.1C12.3 13.7 17.7 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.9 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.9c-.6 3-2.3 5.6-4.9 7.3l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.7z"/>
      <path fill="#FBBC05" d="M10.4 28.6c-.5-1.5-.8-3-.8-4.6 0-1.6.3-3.1.8-4.6L2.5 13.3C.9 16.5 0 20.1 0 24s.9 7.5 2.5 10.7l7.9-6.1z"/>
      <path fill="#34A853" d="M24 48c6.2 0 11.5-2.1 15.3-5.6l-7.6-5.9c-2.1 1.4-4.7 2.2-7.7 2.2-6.3 0-11.7-4.2-13.6-10l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
    </svg>
  );
}

// ────────────────────────────────────────────
// 2 · AUTH FORM  (signup / login / magic / forgot)
// ────────────────────────────────────────────
function AuthFormScreen({ mode: initialMode, onBack, onComplete, onForgot, onMagic }) {
  const [mode, setMode] = React.useState(initialMode); // 'signup' | 'login'
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [showPass, setShowPass] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [sentMagic, setSentMagic] = React.useState(false);

  const valid = email.includes('@') && (mode === 'login' ? password.length >= 4 : password.length >= 6 && name.trim().length > 1);

  const submit = () => {
    if (!valid) return;
    setSubmitting(true);
    setTimeout(() => {
      onComplete({ email, name: name || email.split('@')[0], method:'email', mode });
    }, 700);
  };

  const sendMagic = () => {
    if (!email.includes('@')) return;
    setSentMagic(true);
    setTimeout(() => onMagic({ email, name: email.split('@')[0] }), 1600);
  };

  return (
    <AuthShell onBack={onBack} step={1} total={mode === 'signup' ? 4 : 2}>
      <div style={{padding:'28px 24px 24px'}}>
        <RadarMark size={44}/>
        <h2 style={{
          margin:'20px 0 6px', fontFamily:'var(--serif)', fontWeight:400,
          fontSize:28, letterSpacing:'-.015em', lineHeight:1.1,
        }}>
          {mode === 'signup' ? 'Creá tu cuenta' : 'Bienvenido de vuelta'}
        </h2>
        <p style={{margin:0, fontSize:13.5, color:'var(--ink-dim)'}}>
          {mode === 'signup'
            ? 'Una cuenta para descubrir y publicar planes.'
            : 'Ingresá para ver lo que está pasando hoy.'}
        </p>
      </div>

      <div style={{padding:'0 24px', display:'flex', flexDirection:'column', gap:12}}>
        {mode === 'signup' && (
          <LabeledInput label="Nombre completo" value={name} onChange={setName} placeholder="Camila Rodríguez"/>
        )}
        <LabeledInput label="Email" type="email" value={email} onChange={setEmail} placeholder="tu@email.com" autoFocus={mode==='login'}/>
        <LabeledInput
          label="Contraseña"
          type={showPass ? 'text' : 'password'}
          value={password}
          onChange={setPassword}
          placeholder={mode === 'signup' ? 'Mínimo 6 caracteres' : 'Tu contraseña'}
          suffix={
            <button onClick={() => setShowPass(s => !s)} style={suffixBtn()}>
              {showPass ? 'Ocultar' : 'Mostrar'}
            </button>
          }
        />

        {mode === 'login' && (
          <button onClick={onForgot} style={{
            background:'transparent', border:0, color:'var(--gold-deep)',
            alignSelf:'flex-start', fontSize:12.5, padding:'2px 0', cursor:'pointer', fontWeight:500,
          }}>¿Olvidaste la contraseña?</button>
        )}

        {mode === 'signup' && (
          <div style={{
            fontSize:11, color:'var(--ink-mute)', marginTop:-2, lineHeight:1.5,
          }}>
            Enviaremos un link de verificación a tu email.
          </div>
        )}
      </div>

      <div style={{padding:'24px', display:'flex', flexDirection:'column', gap:10}}>
        <button onClick={submit} disabled={!valid || submitting}
          style={{
            ...btnPrimary('var(--ink)', 'var(--bg)'),
            opacity: valid ? 1 : .45, cursor: valid ? 'pointer' : 'default',
          }}>
          {submitting ? 'Creando…' : (mode === 'signup' ? 'Crear cuenta →' : 'Ingresar →')}
        </button>

        <div style={{display:'flex', alignItems:'center', gap:10, padding:'8px 0'}}>
          <div style={{flex:1, height:.5, background:'var(--line)'}}/>
          <span className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em'}}>O</span>
          <div style={{flex:1, height:.5, background:'var(--line)'}}/>
        </div>

        <button onClick={sendMagic} disabled={!email.includes('@') || sentMagic} style={{
          ...btnPrimary('var(--panel)', 'var(--ink)'),
          opacity: email.includes('@') ? 1 : .5,
        }}>
          {sentMagic ? '✓ Link enviado a tu email' : '✦ Enviarme un magic link'}
        </button>

        <button onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')} style={{
          background:'transparent', border:0, color:'var(--ink-dim)', fontSize:13,
          padding:'10px 0', cursor:'pointer',
        }}>
          {mode === 'signup'
            ? <>¿Ya tenés cuenta? <b style={{color:'var(--ink)'}}>Iniciar sesión</b></>
            : <>¿Sos nuevo? <b style={{color:'var(--ink)'}}>Crear cuenta</b></>}
        </button>
      </div>
    </AuthShell>
  );
}

function LabeledInput({ label, type='text', value, onChange, placeholder, suffix, autoFocus }) {
  return (
    <label style={{display:'flex', flexDirection:'column', gap:6}}>
      <span className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em', textTransform:'uppercase'}}>{label}</span>
      <div style={{position:'relative', display:'flex', alignItems:'center'}}>
        <input
          type={type} value={value} autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width:'100%', height:46, padding: suffix ? '0 74px 0 14px' : '0 14px',
            background:'var(--panel)', border:'.5px solid var(--line-2)', borderRadius:10,
            color:'var(--ink)', fontSize:14.5, fontFamily:'var(--sans)', outline:'none',
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--gold)'}
          onBlur={(e)  => e.target.style.borderColor = 'var(--line-2)'}
        />
        {suffix && <div style={{position:'absolute', right:10}}>{suffix}</div>}
      </div>
    </label>
  );
}
function suffixBtn() {
  return {
    background:'transparent', border:0, color:'var(--gold-deep)',
    fontSize:11.5, fontWeight:600, cursor:'pointer', padding:'4px 6px',
  };
}

// ────────────────────────────────────────────
// 3 · MAGIC LINK SENT  +  FORGOT PASSWORD
// ────────────────────────────────────────────
function MagicSentScreen({ email, onBack, onContinue }) {
  return (
    <AuthShell onBack={onBack} step={1} total={2}>
      <div style={{padding:'60px 28px', textAlign:'center'}}>
        <div style={{
          width:80, height:80, borderRadius:99, margin:'0 auto 20px',
          background:'var(--gold-soft, rgba(184,137,43,.12))',
          display:'flex', alignItems:'center', justifyContent:'center',
          color:'var(--gold-deep)', fontSize:32,
        }}>✦</div>
        <h2 style={{margin:'0 0 10px', fontFamily:'var(--serif)', fontSize:26, fontWeight:400, letterSpacing:'-.01em'}}>
          Revisá tu email
        </h2>
        <p style={{margin:'0 0 22px', fontSize:14, color:'var(--ink-dim)', lineHeight:1.55}}>
          Te enviamos un link a <b style={{color:'var(--ink)'}}>{email}</b>.<br/>
          Tocá el botón del email para iniciar sesión.
        </p>
        <div style={{
          padding:14, background:'var(--panel)', border:'.5px solid var(--line)', borderRadius:10,
          fontSize:11.5, color:'var(--ink-mute)', maxWidth:320, margin:'0 auto 20px', lineHeight:1.5,
        }}>
          ¿No lo ves en la bandeja? Revisá spam o promociones. El link expira en 15 minutos.
        </div>
        <button onClick={onContinue} style={{
          ...btnPrimary('var(--ink)', 'var(--bg)'),
          maxWidth: 300, margin:'0 auto',
        }}>
          ✓ Ya hice clic, continuar →
        </button>
      </div>
    </AuthShell>
  );
}

function ForgotScreen({ onBack, onSent }) {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <AuthShell onBack={onBack} step={1} total={2}>
      <div style={{padding:'28px 24px 24px'}}>
        <h2 style={{margin:'0 0 6px', fontFamily:'var(--serif)', fontSize:26, fontWeight:400, letterSpacing:'-.015em'}}>
          Recuperar contraseña
        </h2>
        <p style={{margin:0, fontSize:13.5, color:'var(--ink-dim)'}}>
          Te enviaremos un link para crear una nueva.
        </p>
      </div>
      <div style={{padding:'0 24px'}}>
        <LabeledInput label="Email" type="email" value={email} onChange={setEmail} placeholder="tu@email.com"/>
      </div>
      <div style={{padding:24}}>
        <button onClick={() => { setSent(true); setTimeout(onSent, 900); }}
          disabled={!email.includes('@') || sent}
          style={{...btnPrimary('var(--ink)', 'var(--bg)'), opacity: email.includes('@') ? 1 : .45}}>
          {sent ? '✓ Link enviado' : 'Enviar link →'}
        </button>
      </div>
    </AuthShell>
  );
}

// ────────────────────────────────────────────
// 4 · EMAIL VERIFICATION
// ────────────────────────────────────────────
function VerifyEmailScreen({ email, onVerified, onResend, onBack }) {
  const [code, setCode] = React.useState(['','','','','','']);
  const refs = React.useRef([]);
  const setDigit = (i, v) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...code]; next[i] = d; setCode(next);
    if (d && i < 5) refs.current[i+1]?.focus();
    if (next.every(x => x !== '')) setTimeout(onVerified, 500);
  };

  return (
    <AuthShell onBack={onBack} step={2} total={4}>
      <div style={{padding:'32px 24px 20px'}}>
        <div style={{color:'var(--gold-deep)', fontSize:28, marginBottom:16}}>✉</div>
        <h2 style={{margin:'0 0 8px', fontFamily:'var(--serif)', fontSize:26, fontWeight:400, letterSpacing:'-.015em'}}>
          Verificá tu email
        </h2>
        <p style={{margin:0, fontSize:13.5, color:'var(--ink-dim)', lineHeight:1.55}}>
          Enviamos un código de 6 dígitos a<br/><b style={{color:'var(--ink)'}}>{email}</b>
        </p>
      </div>
      <div style={{padding:'8px 24px', display:'flex', gap:8, justifyContent:'center'}}>
        {code.map((d, i) => (
          <input key={i} ref={el => refs.current[i] = el} value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            maxLength={1} inputMode="numeric" autoFocus={i===0}
            style={{
              width:44, height:52, textAlign:'center', fontSize:22, fontFamily:'var(--serif)',
              background:'var(--panel)', border:'.5px solid var(--line-2)', borderRadius:10,
              color:'var(--ink)', outline:'none',
            }}/>
        ))}
      </div>
      <div style={{padding:'20px 24px', textAlign:'center'}}>
        <button onClick={onResend} style={{
          background:'transparent', border:0, color:'var(--gold-deep)', fontSize:13,
          padding:8, cursor:'pointer', fontWeight:600,
        }}>Reenviar código</button>
        <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', marginTop:4, letterSpacing:'.12em'}}>
          ⏱ VÁLIDO POR 10 MIN
        </div>
      </div>
    </AuthShell>
  );
}

// ────────────────────────────────────────────
// 5 · ROLE PICK  (signup flow only)
// ────────────────────────────────────────────
function RolePickScreen({ name, onPick, onBack }) {
  return (
    <AuthShell onBack={onBack} step={3} total={4}>
      <div style={{padding:'28px 24px 20px'}}>
        <div className="mono" style={{fontSize:10, color:'var(--gold-deep)', letterSpacing:'.18em', marginBottom:10}}>◈ PASO 3 DE 4</div>
        <h2 style={{margin:'0 0 8px', fontFamily:'var(--serif)', fontSize:26, fontWeight:400, letterSpacing:'-.015em', lineHeight:1.15}}>
          ¿Qué te trae a Radar{name ? `, ${name.split(' ')[0]}` : ''}?
        </h2>
        <p style={{margin:0, fontSize:13.5, color:'var(--ink-dim)'}}>
          Elegí cómo querés empezar. Podés activar el otro modo más tarde.
        </p>
      </div>

      <div style={{padding:'8px 24px 24px', display:'flex', flexDirection:'column', gap:12}}>
        <RoleOption
          role="user"
          badge="◐"
          title="Usuario / Explorador"
          tagline="Quiero descubrir planes"
          features={['Feed curado por IA','Stories en vivo','Guardar y reservar','Alertas de ubicación']}
          onPick={() => onPick('user')}
        />
        <RoleOption
          role="business"
          badge="⚐"
          title="Negocio / Anunciante"
          tagline="Quiero publicar mi negocio, eventos o promos"
          features={['Crear posts y eventos','Analytics completo','Herramientas de reserva','Verificación']}
          onPick={() => onPick('business')}
          accent
        />
      </div>

      <div style={{padding:'0 24px 28px', textAlign:'center'}}>
        <div style={{
          fontSize:11, color:'var(--ink-mute)', lineHeight:1.6,
          padding:'12px 14px', background:'var(--panel)', borderRadius:10, border:'.5px solid var(--line)',
        }}>
          💡 ¿Tenés un negocio pero también querés explorar? Usá <b style={{color:'var(--ink)'}}>Personal</b>: agregamos el modo Negocio desde el perfil.
        </div>
      </div>
    </AuthShell>
  );
}

function RoleOption({ role, badge, title, tagline, features, onPick, accent }) {
  return (
    <button onClick={onPick} style={{
      padding:0, background: accent ? 'var(--ink)' : 'var(--panel)',
      color: accent ? 'var(--bg)' : 'var(--ink)',
      border:'.5px solid', borderColor: accent ? 'var(--ink)' : 'var(--line)',
      borderRadius:16, cursor:'pointer', textAlign:'left', overflow:'hidden',
    }}>
      <div style={{padding:'18px 18px 14px'}}>
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:10}}>
          <span style={{
            width:40, height:40, borderRadius:10, display:'inline-flex',
            alignItems:'center', justifyContent:'center', fontSize:18,
            background: accent ? 'rgba(245,240,230,.08)' : 'var(--gold-soft, rgba(184,137,43,.12))',
            color: 'var(--gold)',
          }}>{badge}</span>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--serif)', fontSize:18, fontWeight:500, letterSpacing:'-.01em'}}>{title}</div>
            <div style={{fontSize:12, color: accent ? 'rgba(245,240,230,.65)' : 'var(--ink-dim)', marginTop:2}}>
              "{tagline}"
            </div>
          </div>
          <span style={{color: accent ? 'rgba(245,240,230,.5)' : 'var(--ink-mute)', fontSize:18}}>›</span>
        </div>
        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4px 10px',
          paddingTop:10, borderTop:'.5px solid', borderTopColor: accent ? 'rgba(245,240,230,.12)' : 'var(--line)',
        }}>
          {features.map((f,i) => (
            <div key={i} style={{
              fontSize:11, color: accent ? 'rgba(245,240,230,.7)' : 'var(--ink-dim)',
              display:'flex', gap:5, alignItems:'center',
            }}>
              <span style={{color:'var(--gold)'}}>·</span>{f}
            </div>
          ))}
        </div>
      </div>
    </button>
  );
}

// ────────────────────────────────────────────
// 6 · ONBOARDING — USER preferences
// ────────────────────────────────────────────
function UserOnboardingScreen({ onDone, onBack }) {
  const [step, setStep] = React.useState(0);
  const [prefs, setPrefs] = React.useState([]);
  const [neighborhood, setNeighborhood] = React.useState('Villa Morra');
  const [notifications, setNotifications] = React.useState(true);

  const cats = Object.values(window.CATS);
  const hoods = ['Villa Morra','Carmelitas','Las Mercedes','Manorá','Centro','Recoleta'];

  const togglePref = (id) => setPrefs(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const steps = [
    {
      title:'¿Qué te gusta?',
      sub:'Elegí 3 o más categorías para personalizar tu feed.',
      valid: prefs.length >= 3,
      body: (
        <div style={{display:'flex', flexWrap:'wrap', gap:8, padding:'0 24px'}}>
          {cats.map(c => {
            const on = prefs.includes(c.id);
            return (
              <button key={c.id} onClick={() => togglePref(c.id)} style={{
                padding:'10px 14px', borderRadius:99,
                background: on ? 'var(--ink)' : 'var(--panel)',
                color: on ? 'var(--bg)' : 'var(--ink)',
                border:'.5px solid', borderColor: on ? 'var(--ink)' : 'var(--line-2)',
                cursor:'pointer', fontSize:13, display:'inline-flex', alignItems:'center', gap:6,
              }}>
                <span style={{color: on ? 'var(--gold)' : 'var(--gold-deep)'}}>{c.dot}</span>{c.label}
              </button>
            );
          })}
        </div>
      ),
    },
    {
      title:'¿Dónde te movés?',
      sub:'Usamos tu barrio para recomendarte cerca.',
      valid: !!neighborhood,
      body: (
        <div style={{padding:'0 24px', display:'flex', flexDirection:'column', gap:8}}>
          {hoods.map(h => (
            <button key={h} onClick={() => setNeighborhood(h)} style={{
              padding:'14px 16px', borderRadius:12,
              background: neighborhood === h ? 'var(--ink)' : 'var(--panel)',
              color: neighborhood === h ? 'var(--bg)' : 'var(--ink)',
              border:'.5px solid', borderColor: neighborhood === h ? 'var(--ink)' : 'var(--line)',
              cursor:'pointer', fontSize:14, textAlign:'left',
              display:'flex', justifyContent:'space-between', alignItems:'center',
            }}>
              <span style={{display:'flex', alignItems:'center', gap:10}}>
                <span style={{color:'var(--gold)'}}>⌖</span>{h}
              </span>
              {neighborhood === h && <span style={{color:'var(--gold)'}}>✓</span>}
            </button>
          ))}
        </div>
      ),
    },
    {
      title:'¿Activamos notificaciones?',
      sub:'Avisos de planes en vivo cerca tuyo y promos flash. Podés cambiarlo después.',
      valid:true,
      body: (
        <div style={{padding:'0 24px', display:'flex', flexDirection:'column', gap:10}}>
          {[
            {id:'live', l:'Planes en vivo',   s:'Cuando algo prende cerca tuyo'},
            {id:'promo',l:'Promos flash',     s:'Descuentos por tiempo limitado'},
            {id:'resv', l:'Confirmaciones',   s:'Tus reservas y recordatorios'},
            {id:'sum',  l:'Resumen semanal',  s:'Los top de la semana'},
          ].map((o,i) => (
            <label key={o.id} style={{
              padding:'14px 16px', borderRadius:12, background:'var(--panel)',
              border:'.5px solid var(--line)', display:'flex', alignItems:'center', gap:12, cursor:'pointer',
            }}>
              <div style={{flex:1}}>
                <div style={{fontSize:13.5, fontWeight:500}}>{o.l}</div>
                <div style={{fontSize:11.5, color:'var(--ink-mute)', marginTop:2}}>{o.s}</div>
              </div>
              <Switch on={i===0 ? notifications : true} onChange={i===0 ? setNotifications : () => {}}/>
            </label>
          ))}
        </div>
      ),
    },
  ];

  const cur = steps[step];

  return (
    <AuthShell onBack={step > 0 ? () => setStep(step-1) : onBack} step={4} total={4}>
      <div style={{padding:'28px 24px 20px'}}>
        <div className="mono" style={{fontSize:10, color:'var(--gold-deep)', letterSpacing:'.18em', marginBottom:10}}>
          ◈ PASO {step+1} DE {steps.length}
        </div>
        <h2 style={{margin:'0 0 8px', fontFamily:'var(--serif)', fontSize:26, fontWeight:400, letterSpacing:'-.015em', lineHeight:1.15}}>
          {cur.title}
        </h2>
        <p style={{margin:0, fontSize:13.5, color:'var(--ink-dim)', lineHeight:1.5}}>{cur.sub}</p>
      </div>
      {cur.body}
      <div style={{padding:'28px 24px'}}>
        <button
          onClick={() => step < steps.length - 1 ? setStep(step+1) : onDone({ prefs, neighborhood, notifications })}
          disabled={!cur.valid}
          style={{...btnPrimary('var(--ink)', 'var(--bg)'), opacity: cur.valid ? 1 : .45}}>
          {step < steps.length - 1 ? 'Continuar →' : '✓ Terminar y entrar'}
        </button>
        {step === 2 && (
          <button onClick={() => onDone({ prefs, neighborhood, notifications:false })} style={{
            background:'transparent', border:0, color:'var(--ink-mute)', fontSize:12,
            padding:'10px 0', cursor:'pointer', width:'100%', marginTop:4,
          }}>Saltar por ahora</button>
        )}
      </div>
    </AuthShell>
  );
}

function Switch({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      width:44, height:24, borderRadius:99, border:0, cursor:'pointer',
      background: on ? 'var(--ink)' : 'var(--line-2)',
      position:'relative', transition:'background .18s',
    }}>
      <span style={{
        position:'absolute', top:2, left: on ? 22 : 2,
        width:20, height:20, borderRadius:99, background:'var(--bg)',
        transition:'left .18s', boxShadow:'0 1px 3px rgba(0,0,0,.2)',
      }}/>
    </button>
  );
}

// ────────────────────────────────────────────
// 7 · ONBOARDING — BUSINESS setup
// ────────────────────────────────────────────
function BusinessOnboardingScreen({ onDone, onBack }) {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({
    name:'', category:'', neighborhood:'Villa Morra', whatsapp:'', website:'',
  });
  const setF = (k, v) => setForm(p => ({...p, [k]:v}));

  const cats = Object.values(window.CATS);
  const hoods = ['Villa Morra','Carmelitas','Las Mercedes','Manorá','Centro','Recoleta'];

  const steps = [
    {
      title:'¿Cómo se llama tu negocio?',
      sub:'Así va a aparecer en el feed de Radar.',
      valid: form.name.trim().length > 1 && !!form.category,
      body: (
        <div style={{padding:'0 24px', display:'flex', flexDirection:'column', gap:14}}>
          <LabeledInput label="Nombre" value={form.name} onChange={(v) => setF('name', v)} placeholder="Sacramento Brewing Co." autoFocus/>
          <div>
            <div className="mono" style={{fontSize:10, color:'var(--ink-mute)', letterSpacing:'.14em', marginBottom:8}}>CATEGORÍA</div>
            <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
              {cats.map(c => (
                <button key={c.id} onClick={() => setF('category', c.id)} style={{
                  padding:'8px 12px', borderRadius:99,
                  background: form.category === c.id ? 'var(--ink)' : 'var(--panel)',
                  color: form.category === c.id ? 'var(--bg)' : 'var(--ink)',
                  border:'.5px solid', borderColor: form.category === c.id ? 'var(--ink)' : 'var(--line-2)',
                  cursor:'pointer', fontSize:12,
                }}>{c.label}</button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title:'¿Dónde están?',
      sub:'El barrio ayuda a que te encuentre quien busca cerca.',
      valid: !!form.neighborhood,
      body: (
        <div style={{padding:'0 24px', display:'flex', flexDirection:'column', gap:8}}>
          {hoods.map(h => (
            <button key={h} onClick={() => setF('neighborhood', h)} style={{
              padding:'14px 16px', borderRadius:12,
              background: form.neighborhood === h ? 'var(--ink)' : 'var(--panel)',
              color: form.neighborhood === h ? 'var(--bg)' : 'var(--ink)',
              border:'.5px solid', borderColor: form.neighborhood === h ? 'var(--ink)' : 'var(--line)',
              cursor:'pointer', fontSize:14, textAlign:'left',
              display:'flex', justifyContent:'space-between', alignItems:'center',
            }}>
              <span style={{display:'flex', alignItems:'center', gap:10}}>
                <span style={{color:'var(--gold)'}}>⌖</span>{h}
              </span>
              {form.neighborhood === h && <span style={{color:'var(--gold)'}}>✓</span>}
            </button>
          ))}
        </div>
      ),
    },
    {
      title:'Contacto',
      sub:'Para que tus clientes lleguen más rápido (opcional).',
      valid:true,
      body: (
        <div style={{padding:'0 24px', display:'flex', flexDirection:'column', gap:14}}>
          <LabeledInput label="WhatsApp" value={form.whatsapp} onChange={(v) => setF('whatsapp', v)} placeholder="+595 981 …"/>
          <LabeledInput label="Sitio web" value={form.website} onChange={(v) => setF('website', v)} placeholder="tu-negocio.com"/>
          <div style={{
            padding:14, background:'var(--gold-soft, rgba(184,137,43,.08))',
            border:'.5px solid rgba(184,137,43,.3)', borderRadius:10, fontSize:12.5,
            color:'var(--ink-dim)', lineHeight:1.5,
          }}>
            <b style={{color:'var(--ink)'}}>Próximo paso:</b> creá tu primera publicación (evento / promo / visita). Aparece en el feed en menos de 15 min.
          </div>
        </div>
      ),
    },
  ];

  const cur = steps[step];

  return (
    <AuthShell onBack={step > 0 ? () => setStep(step-1) : onBack} step={4} total={4}>
      <div style={{padding:'28px 24px 20px'}}>
        <div className="mono" style={{fontSize:10, color:'var(--gold-deep)', letterSpacing:'.18em', marginBottom:10}}>
          ◈ NEGOCIO · PASO {step+1} DE {steps.length}
        </div>
        <h2 style={{margin:'0 0 8px', fontFamily:'var(--serif)', fontSize:26, fontWeight:400, letterSpacing:'-.015em', lineHeight:1.15}}>
          {cur.title}
        </h2>
        <p style={{margin:0, fontSize:13.5, color:'var(--ink-dim)', lineHeight:1.5}}>{cur.sub}</p>
      </div>
      {cur.body}
      <div style={{padding:'28px 24px'}}>
        <button
          onClick={() => step < steps.length - 1 ? setStep(step+1) : onDone(form)}
          disabled={!cur.valid}
          style={{...btnPrimary('var(--ink)', 'var(--bg)'), opacity: cur.valid ? 1 : .45}}>
          {step < steps.length - 1 ? 'Continuar →' : '✓ Crear primera publicación'}
        </button>
      </div>
    </AuthShell>
  );
}

// ────────────────────────────────────────────
// AUTH ROUTER — drives all auth steps
// ────────────────────────────────────────────
function AuthFlow({ onComplete }) {
  // phases: landing | login | signup | magic-sent | forgot | verify | role | onboard-user | onboard-business
  const [phase, setPhase] = React.useState('landing');
  const [profile, setProfile] = React.useState({ email:'', name:'', method:'email', role:null });

  const gotoVerify = (p) => { setProfile(prev => ({...prev, ...p})); setPhase('verify'); };
  const goRole     = () => setPhase('role');

  if (phase === 'landing') {
    return <LandingScreen
      onSignup={() => setPhase('signup')}
      onLogin={() => setPhase('login')}
      onGoogle={() => {
        // simulate OAuth
        setTimeout(() => {
          setProfile({ email:'camila@gmail.com', name:'Camila Rodríguez', method:'google', role:null });
          setPhase('role');
        }, 400);
      }}
    />;
  }
  if (phase === 'signup') {
    return <AuthFormScreen
      mode="signup"
      onBack={() => setPhase('landing')}
      onComplete={(p) => gotoVerify(p)}
      onForgot={() => setPhase('forgot')}
      onMagic={(p) => { setProfile(prev => ({...prev, ...p, method:'magic'})); setPhase('magic-sent'); }}
    />;
  }
  if (phase === 'login') {
    return <AuthFormScreen
      mode="login"
      onBack={() => setPhase('landing')}
      onComplete={(p) => {
        // Login path: skip verify + role + onboarding; keep last-used role
        onComplete({ email:p.email, name:p.name, method:'email', role: (localStorage.getItem('radar:role') || 'user'), onboarded:true });
      }}
      onForgot={() => setPhase('forgot')}
      onMagic={(p) => { setProfile(prev => ({...prev, ...p, method:'magic'})); setPhase('magic-sent'); }}
    />;
  }
  if (phase === 'forgot') {
    return <ForgotScreen onBack={() => setPhase('login')} onSent={() => setPhase('magic-sent')}/>;
  }
  if (phase === 'magic-sent') {
    return <MagicSentScreen
      email={profile.email || 'tu email'}
      onBack={() => setPhase('landing')}
      onContinue={() => goRole()}
    />;
  }
  if (phase === 'verify') {
    return <VerifyEmailScreen
      email={profile.email}
      onBack={() => setPhase('signup')}
      onResend={() => {}}
      onVerified={() => goRole()}
    />;
  }
  if (phase === 'role') {
    return <RolePickScreen
      name={profile.name}
      onBack={() => setPhase('landing')}
      onPick={(role) => {
        setProfile(prev => ({...prev, role}));
        setPhase(role === 'user' ? 'onboard-user' : 'onboard-business');
      }}
    />;
  }
  if (phase === 'onboard-user') {
    return <UserOnboardingScreen
      onBack={() => setPhase('role')}
      onDone={(prefs) => onComplete({ ...profile, role:'user', prefs, onboarded:true })}
    />;
  }
  if (phase === 'onboard-business') {
    return <BusinessOnboardingScreen
      onBack={() => setPhase('role')}
      onDone={(biz) => onComplete({ ...profile, role:'business', biz, onboarded:true, firstPost:true })}
    />;
  }
  return null;
}

Object.assign(window, {
  Session, AuthFlow, LandingScreen, AuthFormScreen, RolePickScreen,
  UserOnboardingScreen, BusinessOnboardingScreen, VerifyEmailScreen, MagicSentScreen, ForgotScreen,
});

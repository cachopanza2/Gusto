// App shell — wires mobile + desktop + tweaks

const { useState, useEffect } = React;
const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle } = window;

function App() {
  const [t, setTweak] = useTweaks(window.__TWEAK_DEFAULTS);
  const [screen, setScreen] = useState(t.screen || 'home');
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [storiesStartId, setStoriesStartId] = useState(null);
  const [currentPlan, setCurrentPlan] = useState(null);
  const [session, setSession] = useState(() => window.Session.read());

  useEffect(() => {
    document.body.classList.toggle('amoled', !!t.amoled);
  }, [t.amoled]);

  // Auth gating
  const authComplete = (profile) => {
    window.Session.write(profile);
    setSession(profile);
    try { localStorage.setItem('radar:role', profile.role || 'user'); } catch {}
    // Business users land on create-post to publish their first post
    if (profile.firstPost) setScreen('create-post');
    else if (profile.role === 'business') setScreen('business');
    else setScreen('user');
  };
  const logout = () => {
    window.Session.clear();
    setSession(null);
    setScreen('account');
  };

  // Sync screen → tweak (doesn't persist, just for convenience)
  useEffect(() => { setTweak('screen', screen); }, [screen]);

  const openStories = (plan) => {
    setStoriesStartId(plan.id);
    setStoriesOpen(true);
  };
  const openProfile = (plan) => {
    setCurrentPlan(plan);
    setScreen('profile');
    setStoriesOpen(false);
  };
  const nav = (s) => {
    setScreen(s);
    setStoriesOpen(false);
  };

  const isMobile = t.view === 'mobile';

  // Expose logout globally so profile screens can use it
  window.__radarLogout = logout;

  // Mobile content router
  const mobileContent = () => {
    if (screen === 'map')         return <window.MapScreen onOpen={openStories} onNav={nav} screen="map"/>;
    if (screen === 'admin')       return <window.AdminScreen onNav={nav}/>;
    if (screen === 'account')    return <window.AccountSwitcherScreen onNav={nav}/>;
    if (screen === 'user')        return <window.UserProfileScreen onNav={nav} onOpen={openStories}/>;
    if (screen === 'business')    return <window.BusinessProfileScreen onNav={nav}/>;
    if (screen === 'create-post') return <window.CreatePostScreen onNav={nav}/>;
    if (screen === 'my-posts')    return <window.MyPostsScreen onNav={nav}/>;
    if (screen === 'analytics')   return <window.AnalyticsScreen onNav={nav}/>;
    if (screen === 'terraza')     return <window.TerrazaScreen onNav={nav}/>;
    if (screen === 'profile' && currentPlan) return <window.ProfileScreen plan={currentPlan} onBack={() => setScreen('home')} onNav={nav} screen="profile"/>;
    if (screen === 'saved')   return (
      <div style={{height:'100%', display:'flex', flexDirection:'column', background:'var(--bg)'}}>
        <div style={{flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:24, textAlign:'center'}}>
          <div style={{fontSize:32, marginBottom:12, color:'var(--gold)'}}>♡</div>
          <div style={{fontFamily:'var(--serif)', fontSize:22, marginBottom:8}}>Tus favoritos</div>
          <div style={{fontSize:13, color:'var(--ink-dim)', maxWidth:240}}>Guarda planes y los encontrás acá, con alertas cuando bajen precios.</div>
        </div>
        <window.BottomNav screen="saved" onNav={nav}/>
      </div>
    );
    return <window.HomeScreen onOpen={openStories} onNav={nav} screen="home"/>;
  };

  return (
    <>
      {/* Viewport */}
      {isMobile ? (
        <div style={{
          minHeight:'100vh', background:'var(--bg-2, #EFE8D9)',
          display:'flex', alignItems:'center', justifyContent:'center', padding:'24px 16px',
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(184,137,43,.08), transparent 55%)',
        }}>
          <window.IOSDevice color="silver">
            <div style={{position:'relative', width:'100%', height:'100%', background:'var(--bg)'}}>
              <window.IOSStatusBar dark={true} time="20:14"/>
              <div style={{position:'absolute', top:54, left:0, right:0, bottom:0, overflow:'hidden'}}>
                {screen === 'account' && (!session || !session.onboarded)
                  ? <window.AuthFlow onComplete={authComplete}/>
                  : mobileContent()}
                {storiesOpen && (
                  <window.StoriesOverlay
                    plans={window.PLANS}
                    startId={storiesStartId}
                    onClose={() => setStoriesOpen(false)}
                    onOpenVenue={openProfile}
                  />
                )}
              </div>
            </div>
          </window.IOSDevice>
        </div>
      ) : (
        <div style={{position:'relative'}}>
          <window.DesktopShell
            onOpen={openStories}
            screen={screen}
            onNav={nav}
            currentPlan={currentPlan}
          />
          {/* Stories overlay in a centered floating phone on desktop */}
          {storiesOpen && (
            <div style={{
              position:'fixed', inset:0, zIndex:1000,
              background:'rgba(26,23,18,.55)', backdropFilter:'blur(12px)',
              display:'flex', alignItems:'center', justifyContent:'center', padding:24,
              animation:'fadeIn .2s ease',
            }}
              onClick={(e) => { if (e.target === e.currentTarget) setStoriesOpen(false); }}
            >
              <div style={{
                width:380, height:760, maxHeight:'90vh', borderRadius:36,
                overflow:'hidden', position:'relative',
                border:'.5px solid var(--line-2)',
                boxShadow:'0 40px 120px rgba(0,0,0,.6)',
              }}>
                <window.StoriesOverlay
                  plans={window.PLANS}
                  startId={storiesStartId}
                  onClose={() => setStoriesOpen(false)}
                  onOpenVenue={openProfile}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tweaks */}
      <TweaksPanel>
        <TweakSection label="Vista"/>
        <TweakRadio
          label="Dispositivo"
          value={t.view}
          options={['mobile','desktop']}
          onChange={(v) => setTweak('view', v)}
        />
        <TweakRadio
          label="Pantalla"
          value={screen}
          options={['home','map','admin','account','user','business','create-post','my-posts','analytics']}
          onChange={(v) => setScreen(v)}
        />
        <TweakSection label="Tema"/>
        <TweakToggle
          label="Modo oscuro"
          value={t.amoled}
          onChange={(v) => setTweak('amoled', v)}
        />
        <TweakSection label="Sesión"/>
        <div style={{padding:'4px 0 8px', fontSize:11, color:'var(--ink-mute, #8a8472)'}}>
          {session ? `${session.name || session.email} · ${session.role || 'sin rol'}` : 'Sin sesión'}
        </div>
        <button
          onClick={logout}
          style={{
            width:'100%', padding:'10px', background:'transparent', color:'#C4422E',
            border:'.5px solid #C4422E', borderRadius:7, cursor:'pointer', fontSize:12, fontWeight:600, marginBottom:6,
          }}
        >⎋ Cerrar sesión (ver auth flow)</button>
        <TweakSection label="Demos"/>
        <button
          onClick={() => openStories(window.PLANS[0])}
          style={{
            width:'100%', padding:'10px', background:'var(--ink, #1A1814)', color:'var(--bg, #F5F0E6)',
            border:0, borderRadius:7, cursor:'pointer', fontSize:12, fontWeight:600,
          }}
        >▶ Abrir Stories swipe</button>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

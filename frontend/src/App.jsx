import React, { useState, useEffect, useRef } from 'react';
import Classifier from './components/Classifier';
import Forum from './components/Forum';
import DiseaseGuide from './components/DiseaseGuide';
import AuthModal from './components/AuthModal';
import Directory from './components/Directory';
import WolofAssistant from './components/WolofAssistant';
import AdminDashboard from './components/AdminDashboard';
import SenegalMap from './components/SenegalMap';

// Clean SVG Icons
const SproutIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V12"></path><path d="M12 12a5 5 0 0 1 5-5h4v1a5 5 0 0 1-5 5h-4Z"></path><path d="M12 12a5 5 0 0 0-5-5H3v1a5 5 0 0 0 8 5Z"></path></svg>
);

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);

const ActivityIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
);

const MsgIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

const ContactsIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

const AdminIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
);

const ChevronRight = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
);

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);
  const [language, setLanguage] = useState('FR');
  const [swappedPhones, setSwappedPhones] = useState(false);
  const [routingTarget, setRoutingTarget] = useState(null);

  const scrollRef = useRef(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('mango_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Theme synchronization
  useEffect(() => {
    if (lightTheme) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [lightTheme]);

  // Auto-swap iPhones every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSwappedPhones(prev => !prev);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('mango_user');
    setUser(null);
    setCurrentView('home');
  };

  const handleAuthSuccess = (userData) => {
    if (!userData || !userData.username) {
      console.error("Données d'authentification invalides :", userData);
      return;
    }
    localStorage.setItem('mango_user', JSON.stringify(userData));
    setUser(userData);
    if (userData.username.toLowerCase() === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('home');
    }
  };

  const translations = {
    FR: {
      title: "Protégez vos Vergers et Valorisez vos Récoltes de Mangues",
      subtitle: "Identifiez instantanément les maladies de vos mangues grâce à l'IA, et entrez en relation directe avec les experts agricoles et acheteurs régionaux.",
      diagnose: "Diagnostiquer",
      forum: "Consulter le forum",
      guideTitle: "Conseils Agricoles Pratiques",
      guideDesc: "Défilez pour consulter les recommandations techniques pour vos manguiers :",
      varietiesTitle: "Variétés Principales Cultivées en Afrique de l'Ouest",
      varietiesDesc: "Apprenez à connaître les caractéristiques et les périodes de récolte des variétés majeures :",
      performanceText: "Le système repose sur un modèle d'apprentissage profond (Deep Learning) entraîné spécifiquement sur le jeu de données d'images réelles de mangues du Sénégal. Il offre une détection instantanée de 86,9 % de précision directement depuis les vergers sans aucun délai de traitement.",
      navHome: "Accueil",
      navDiagnose: "Diagnostiquer",
      navForum: "Forum & Conseils",
      navDirectory: "Contacts & Marché",
      navAdmin: "Admin",
      logout: "Déconnexion",
      login: "Connexion",
      quickTitle: "Besoin d'aide commerciale ou technique ?",
      quickDesc: "Consultez notre annuaire pour contacter directement des agronomes agréés ou trouver des acheteurs prêts pour votre récolte.",
      quickBtn: "Accéder aux contacts",
      swapBtn: "Permuter les téléphones",
      phone1Title: "Écran Diagnostic",
      phone2Title: "Écran Contacts / Experts"
    },
    WO: {
      title: "Saytu sa verger te yokk sa barke ci sa mangoo yi",
      subtitle: "Seetu say jangoro mangoo leegi leegi ak xaralay IA te jokkoo ak xarala yi ci tool yi ak gaayi biy jënd sa liggéey.",
      diagnose: "Seetu mangoo",
      forum: "Waxtaan & Digle",
      guideTitle: "Ndigle yu yomb ci tool yi",
      guideDesc: "Cuubal ngir giss digle yu mag yi ci sa mangoo :",
      varietiesTitle: "Mangoo yu gënë siw ci wàllu Afrig sowwu jant",
      varietiesDesc: "Xam leen te nangu waxtu récolte yu ci nekk :",
      performanceText: "Xaralay IA bi dafay seetu sa mangoo ci sa sa ak 86,9 % de précision, li mu giss ci toolu Sénégal yi. Liggéey bu gaaw la, wutul dara.",
      navHome: "Dalal jamm",
      navDiagnose: "Seetu mangoo",
      navForum: "Waxtaan & Digle",
      navDirectory: "Jokkoo & Marché",
      navAdmin: "Saytu",
      logout: "Genn",
      login: "Duggal",
      quickTitle: "Soxla nga ndimbal ci wàllu jaay walla xarala ?",
      quickDesc: "Seetal jokkoo yi ngir wax ak xarala yi walla giss gaayi biy jënd sa récolte.",
      quickBtn: "Wone jokkoo yi",
      swapBtn: "Wone beneen écran bi",
      phone1Title: "Écran Seetu",
      phone2Title: "Écran Jokkoo / Xarala"
    }
  };

  const t = translations[language];

  const AGRICULTURAL_TIPS = [
    {
      title: language === 'FR' ? "Lutte anti-mouches des fruits" : "Xeex mouche yu fruit yi",
      category: language === 'FR' ? "Prévention" : "Mouslaay",
      desc: language === 'FR' 
        ? "Suspendez des pièges à base de phéromones (méthyleugénol) dans les branches ombragées 1 mois avant la récolte."
        : "Waxal gaayi nu teyye piège phéromone yi ci rabi mangoo yi benn weer bala récolte di dox."
    },
    {
      title: language === 'FR' ? "Gestion post-récolte (Froid)" : "Saytu récolte bi ci li sedd",
      category: language === 'FR' ? "Stockage" : "Denc",
      desc: language === 'FR' 
        ? "Stockez les mangues récoltées à une température constante de 13°C. Une température inférieure risque de causer des lésions."
        : "Dencal mangoo yi ci 13°C. Su seddee trop dafay yakk sa mangoo yi."
    },
    {
      title: language === 'FR' ? "Arrosage en période de floraison" : "Arrosage ci waxtu taw/fleur",
      category: language === 'FR' ? "Irrigation" : "Roox",
      desc: language === 'FR'
        ? "Réduisez l'arrosage de moitié dès l'apparition des bourgeons floraux. Cela stimule une meilleure nouaison."
        : "Waññal roox bi ci waxtu fleur yi di feeñ ngir mangoo yi dëgër."
    }
  ];

  const MANGO_VARIETIES = [
    {
      name: "Kent",
      type: "Exportation & Local",
      desc: "Fruit très charnu avec peu de fibres, couleur vert-jaune rouge à maturité. Très prisée pour l'exportation depuis les zones de Niayes et de Casamance.",
      season: "Juin - Août"
    },
    {
      name: "Keitt",
      type: "Exportation tardive",
      desc: "Gros fruit ovale restant vert ou jaune-orangé même mûr. Elle prolonge la campagne de mangues en arrivant à maturité en fin de saison.",
      season: "Août - Octobre"
    },
    {
      name: "Boukodékhal",
      type: "Variété Locale",
      desc: "Mangue locale très juteuse et sucrée, reconnaissable à sa forme plus petite et sa peau jaune vif. Très consommée localement.",
      season: "Mai - Juillet"
    },
    {
      name: "Sierra Leone",
      type: "Précoce",
      desc: "Variété locale fibreuse mais extrêmement parfumée. Elle lance la saison des mangues dès le mois d'avril sur les marchés sénégalais.",
      season: "Avril - Juin"
    }
  ];

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo" onClick={() => setCurrentView('home')}>
          <SproutIcon />
          <span>SunuMangoo</span>
        </div>
        <nav className="nav-links" style={{ display: 'flex', alignItems: 'center' }}>
          <button 
            className={`nav-item ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentView('home')}
          >
            <HomeIcon />
            {t.navHome}
          </button>
          <button 
            className={`nav-item ${currentView === 'classifier' ? 'active' : ''}`}
            onClick={() => setCurrentView('classifier')}
          >
            <ActivityIcon />
            {t.navDiagnose}
          </button>
          <button 
            className={`nav-item ${currentView === 'forum' ? 'active' : ''}`}
            onClick={() => setCurrentView('forum')}
          >
            <MsgIcon />
            {t.navForum}
          </button>
          <button 
            className={`nav-item ${currentView === 'directory' ? 'active' : ''}`}
            onClick={() => setCurrentView('directory')}
          >
            <ContactsIcon />
            {t.navDirectory}
          </button>
          
          {user && user.username.toLowerCase() === 'admin' && (
            <button 
              className={`nav-item ${currentView === 'admin' ? 'active' : ''}`}
              onClick={() => setCurrentView('admin')}
            >
              <AdminIcon />
              {t.navAdmin}
            </button>
          )}

          <button 
            onClick={() => setLanguage(language === 'FR' ? 'WO' : 'FR')}
            style={{
              background: 'var(--primary-glow)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              color: 'var(--primary)',
              cursor: 'pointer',
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              fontWeight: '800',
              fontSize: '0.8rem',
              marginLeft: '0.5rem'
            }}
          >
            {language === 'FR' ? "WO" : "FR"}
          </button>

          <button 
            onClick={() => setLightTheme(!lightTheme)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              padding: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: '0.5rem',
              transition: 'var(--transition)'
            }}
            title={lightTheme ? "Nuit" : "Jour"}
          >
            {lightTheme ? <MoonIcon /> : <SunIcon />}
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem' }}>
              <span style={{ fontSize: '0.95rem', color: 'var(--primary)', fontWeight: '700' }}>{user.username}</span>
              <button className="btn btn-secondary" style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }} onClick={handleLogout}>
                {t.logout}
              </button>
            </div>
          ) : (
            <button className="btn btn-primary" style={{ padding: '0.45rem 1.25rem', fontSize: '0.9rem', marginLeft: '1rem' }} onClick={() => setShowAuthModal(true)}>
              {t.login}
            </button>
          )}
        </nav>
      </header>

      <main className="main-content">
        
        {currentView === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
            
            {/* Split Screen Hero Layout */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '4rem',
              alignItems: 'center'
            }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <span style={{
                  background: 'var(--primary-glow)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  color: 'var(--primary)',
                  padding: '0.4rem 1.2rem',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  alignSelf: 'flex-start',
                  letterSpacing: '0.02em'
                }}>
                  {language === 'FR' ? "Projet Tutoré • Valorisation de la Filière Mangue" : "Projet Tutoré • Yokk Barke ci wàllu Mangoo"}
                </span>
                <h1 style={{ fontSize: '3rem', lineHeight: '1.2' }}>
                  {t.title}
                </h1>
                <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                  {t.subtitle}
                </p>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  <button className="btn btn-primary" onClick={() => setCurrentView('classifier')}>
                    {t.diagnose}
                  </button>
                  <button className="btn btn-secondary" onClick={() => setCurrentView('forum')}>
                    {t.forum}
                  </button>
                </div>
              </div>

              {/* Double iPhone 14 Device Mockup container with Auto-Permutation */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  height: '660px',
                  position: 'relative'
                }}>
                  
                  {/* Phone A: Classifier/Diagnostic */}
                  <div style={{
                    position: 'absolute',
                    transform: swappedPhones 
                      ? 'translateX(50px) scale(0.88)' 
                      : 'translateX(-50px) scale(1)',
                    zIndex: swappedPhones ? 1 : 2,
                    opacity: swappedPhones ? 0.6 : 1,
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: '800', textAlign: 'center', marginBottom: '0.5rem', textTransform: 'uppercase', color: 'var(--primary)' }}>
                      {t.phone1Title}
                    </p>
                    <div className="iphone-frame">
                      {/* iOS Status Bar */}
                      <div className="iphone-status-bar">
                        <span>09:41</span>
                      </div>
                      {/* Mobile App Navbar */}
                      <div className="iphone-nav-bar">
                        <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '0.8rem' }}>SunuMangoo</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>M</span>
                      </div>
                      <div className="iphone-island" />
                      <div className="iphone-screen" style={{ pointerEvents: swappedPhones ? 'none' : 'auto' }}>
                        <Classifier isMobilePreview={true} language={language} />
                      </div>
                    </div>
                  </div>

                  {/* Phone B: Directory / Contacts Preview */}
                  <div style={{
                    position: 'absolute',
                    transform: swappedPhones 
                      ? 'translateX(-50px) scale(1)' 
                      : 'translateX(50px) scale(0.88)',
                    zIndex: swappedPhones ? 2 : 1,
                    opacity: swappedPhones ? 1 : 0.6,
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: '800', textAlign: 'center', marginBottom: '0.5rem', textTransform: 'uppercase', color: 'var(--accent)' }}>
                      {t.phone2Title}
                    </p>
                    <div className="iphone-frame">
                      {/* iOS Status Bar */}
                      <div className="iphone-status-bar">
                        <span>09:41</span>
                      </div>
                      {/* Mobile App Navbar */}
                      <div className="iphone-nav-bar">
                        <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '0.8rem' }}>SunuMangoo</span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>M</span>
                      </div>
                      <div className="iphone-island" />
                      <div className="iphone-screen" style={{ pointerEvents: swappedPhones ? 'auto' : 'none' }}>
                        <Directory isMobilePreview={true} language={language} />
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Senegal Interactive Map Section */}
            <SenegalMap language={language} lightTheme={lightTheme} routingTarget={routingTarget} setRoutingTarget={setRoutingTarget} />

            {/* Scrollable Agricultural Advice Carousel */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {t.guideTitle}
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                    {t.guideDesc}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={() => handleScroll('left')}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px' }}
                  >
                    <ChevronLeft />
                  </button>
                  <button 
                    onClick={() => handleScroll('right')}
                    className="btn btn-secondary"
                    style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px' }}
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>

              <div 
                ref={scrollRef}
                style={{
                  display: 'flex',
                  gap: '1.5rem',
                  overflowX: 'auto',
                  scrollSnapType: 'x mandatory',
                  paddingBottom: '1rem',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                }}
                className="scroll-container-hide"
              >
                <style>{`
                  .scroll-container-hide::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>
                {AGRICULTURAL_TIPS.map((tip, idx) => (
                  <div 
                    key={idx} 
                    className="glass-card" 
                    style={{
                      flex: '0 0 300px',
                      scrollSnapAlign: 'start',
                      padding: '1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      background: 'var(--surface)'
                    }}
                  >
                    <span style={{
                      alignSelf: 'flex-start',
                      fontSize: '0.75rem',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      background: 'var(--primary-glow)',
                      color: 'var(--primary)'
                    }}>
                      {tip.category}
                    </span>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>{tip.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {tip.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action to Directory */}
            <div className="glass-card" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.5rem',
              background: 'var(--surface)',
              border: '1px solid var(--surface-border)'
            }}>
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.5rem' }}>{t.quickTitle}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  {t.quickDesc}
                </p>
              </div>
              <button className="btn btn-primary" onClick={() => setCurrentView('directory')}>
                {t.quickBtn}
              </button>
            </div>

            {/* Local Mango Varieties Section */}
            <div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {t.varietiesTitle}
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
                {t.varietiesDesc}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                {MANGO_VARIETIES.map((v, index) => (
                  <div key={index} className="glass-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text)' }}>{v.name}</h3>
                      <span style={{ fontSize: '0.75rem', color: 'var(--primary)', background: 'var(--primary-glow)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: '600' }}>
                        {v.season}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700', marginBottom: '0.5rem' }}>
                      {v.type}
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Descriptive Performance Text */}
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', border: '1px dashed var(--surface-border)' }}>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.7', margin: '0 auto', maxWidth: '850px' }}>
                {t.performanceText}
              </p>
            </div>

            {/* Disease Guide Section */}
            <DiseaseGuide language={language} />

          </div>
        )}

        {currentView === 'classifier' && <Classifier language={language} />}

        {currentView === 'forum' && (
          <Forum 
            user={user} 
            onOpenLogin={() => setShowAuthModal(true)} 
            language={language}
          />
        )}

        {currentView === 'directory' && (
          <Directory 
            language={language} 
            onShowRoute={(contact) => {
              setRoutingTarget(contact);
              setCurrentView('home');
              setTimeout(() => {
                const mapEl = document.getElementById('senegal-map-section');
                if (mapEl) {
                  mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }, 200);
            }}
          />
        )}

        {currentView === 'admin' && <AdminDashboard language={language} />}

      </main>

      <WolofAssistant onViewChange={setCurrentView} />

      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onAuthSuccess={handleAuthSuccess} 
          language={language}
        />
      )}

      <footer>
        <p>© 2026 Projet Tutoré - Plateforme de Diagnostic SunuMangoo. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

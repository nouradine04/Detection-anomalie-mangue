import React, { useState, useEffect, useRef } from 'react';

const API_BASE_URL = window.location.origin.includes('localhost:5173') || window.location.origin.includes('127.0.0.1:5173')
  ? 'http://localhost:8080/api'
  : (window.location.origin + '/api');

// Inline SVGs
const MsgIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);

const CalIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
);

const MicIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>
);

const StopIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect></svg>
);

export default function Forum({ user, onOpenLogin, language = 'FR' }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // New Post Form State
  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  // Active Post (to view comments and write one)
  const [activePostId, setActivePostId] = useState(null);
  const [newComment, setNewComment] = useState('');

  const [activeCaseTab, setActiveCaseTab] = useState('Anthracnose');
  
  // Audio Recording States
  const [isRecording, setIsRecording] = useState(false);
  const [audioBase64, setAudioBase64] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/posts`);
      if (!response.ok) throw new Error("Erreur de chargement des discussions.");
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError("Impossible de charger le forum. Vérifiez que l'API est démarrée.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Determine the best supported mimeType for the current browser
      let options = {};
      if (typeof MediaRecorder.isTypeSupported === 'function') {
        if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
          options = { mimeType: 'audio/webm;codecs=opus' };
        } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
          options = { mimeType: 'audio/mp4' };
        } else if (MediaRecorder.isTypeSupported('audio/ogg;codecs=opus')) {
          options = { mimeType: 'audio/ogg;codecs=opus' };
        } else if (MediaRecorder.isTypeSupported('audio/wav')) {
          options = { mimeType: 'audio/wav' };
        }
      }

      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        try {
          const audioBlob = new Blob(audioChunksRef.current, { type: mediaRecorder.mimeType || 'audio/wav' });
          if (audioBlob.size > 0) {
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = () => {
              setAudioBase64(reader.result); // Base64 Data URL string
            };
          } else {
            alert("L'enregistrement est vide. Assurez-vous d'avoir autorisé le microphone dans votre navigateur.");
          }
        } catch (blobErr) {
          console.error("Error creating audio blob:", blobErr);
        }
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start(); // Start recording without timeslice parameter to avoid browser buffer issues
      setIsRecording(true);
    } catch (err) {
      alert("Impossible d'accéder au microphone.");
      console.error(err);
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    try {
      if (mediaRecorderRef.current && isRecording) {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
      }
    } catch (stopErr) {
      console.error("Error stopping recorder:", stopErr);
      setIsRecording(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!user) return;
    if (!newTitle) return;

    try {
      const response = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          content: newContent || (language === 'FR' ? "[Message Vocal uniquement]" : "[Message Vocal dong]"),
          author: user.username,
          category: 'Général',
          audio: audioBase64
        })
      });

      if (!response.ok) throw new Error("Erreur lors de la création du sujet.");
      
      setNewTitle('');
      setNewContent('');
      setAudioBase64(null);
      setShowNewPostForm(false);
      fetchPosts();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateComment = async (e, postId) => {
    e.preventDefault();
    if (!user) return;
    if (!newComment) return;

    try {
      const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newComment,
          author: user.username
        })
      });

      if (!response.ok) throw new Error("Erreur d'envoi de la réponse.");

      setNewComment('');
      fetchPosts();
    } catch (err) {
      alert(err.message);
    }
  };

  const PATHOLOGY_ADVICE = {
    'Anthracnose': {
      title: "Anthracnose (Colletotrichum)",
      localName: "Maladie des taches noires",
      preventative: "Taille systématique des branches basses de pénétration pour éviter le contact avec l'eau de pluie rebondissant du sol avant l'hivernage.",
      curative: "Pulvérisation d'extraits aqueux de feuilles de Neem (Azadirachta indica) toutes les 2 semaines. Enlever immédiatement les fruits momifiés au sol.",
      varieties: "Kent et Keitt sont très sensibles; Boukodékhal est modérément tolérante."
    },
    'Alternariose': {
      title: "Alternariose (Alternaria)",
      localName: "Taches foliaires brunes",
      preventative: "Renforcer les parois des cellules des fruits en appliquant une fertilisation équilibrée riche en potassium.",
      curative: "Détruire par le feu les débris de feuilles mortes sous les arbres. Éviter d'irriguer le feuillage tard en fin d'après-midi.",
      varieties: "Affecte principalement les jeunes plants et la variété locale Boukodékhal."
    },
    'Moisissure Noire': {
      title: "Pourriture noire (Aspergillus niger)",
      localName: "Pourriture poudreuse noire",
      preventative: "Manipuler les fruits avec une extrême précaution pendant la récolte manuelle (coupe-mangue) pour éviter toute blessure cutanée.",
      curative: "Tapisser les caisses de récolte de toiles de jute ou de mousse propre. Sécher les mangues dans un abri aéré ombragé avant le transport.",
      varieties: "Toutes les variétés blessées par les oiseaux ou insectes sont susceptibles."
    },
    'Pourriture Pédonculaire': {
      title: "Pourriture pédonculaire (Stem end Rot)",
      localName: "Noircissement du collet",
      preventative: "Ne jamais arracher la mangue à la main. Couper obligatoirement le pédoncule en laissant une tige de 2 à 3 cm pour empêcher le champignon d'entrer.",
      curative: "Laver les mangues après récolte dans de l'eau tiède (52°C) pendant 5 minutes ou appliquer une pâte de cendre de bois sur la section coupée.",
      varieties: "Kent et Sierra Leone lors des transports longue distance (Casamance vers Dakar)."
    },
    'Mangue Saine': {
      title: "Gestion d'un verger sain (Prévention générale)",
      localName: "Entretien préventif",
      preventative: "Installer des pièges de capture de masse à base de phéromones contre les mouches des fruits (Bactrocera dorsalis) dès l'apparition des fleurs.",
      curative: "Pratiquer le paillage organique (paille, feuilles sèches) autour du tronc pour conserver l'humidité et nourrir les micro-organismes bénéfiques.",
      varieties: "Bénéfique pour l'ensemble du verger (Kent, Keitt, Boukodékhal, Sierra Leone)."
    }
  };

  return (
    <div className="forum-container" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }}>
      
      {/* Forum Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem' }}>
            {language === 'FR' ? "Forum d'entraide & Conseils" : "Waxtaan & Ndigle verger"}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            {language === 'FR' ? "Espace d'échange et de partage pour les agriculteurs." : "Bërëb ngir waxtaan ak xam-xam ci wàllu verger."}
          </p>
        </div>
        {user ? (
          user.username.toLowerCase() === 'admin' ? (
            <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700', padding: '0.5rem 1rem', background: 'var(--primary-glow)', borderRadius: '8px' }}>
              {language === 'FR' ? "Mode Administrateur (Lecture seule)" : "Saytu (Loolu dong)"}
            </span>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={() => {
                setShowNewPostForm(!showNewPostForm);
                setActivePostId(null);
                setAudioBase64(null);
              }}
            >
              {showNewPostForm 
                ? (language === 'FR' ? "Fermer le formulaire" : "Ubbi waxtaan") 
                : (language === 'FR' ? "Poser une question" : "Déf sa laaj")}
            </button>
          )
        ) : (
          <button className="btn btn-primary" onClick={onOpenLogin}>
            {language === 'FR' ? "Se connecter pour publier" : "Duggal ngir publlié"}
          </button>
        )}
      </div>

      {/* Best Advice by Pathology */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.35rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {language === 'FR' ? "Les Meilleurs Conseils par Pathologie" : "Digle yu gënë baax ci wàllu jangoro yi"}
        </h3>
        
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid var(--surface-border)',
          marginBottom: '1.5rem'
        }}>
          {Object.keys(PATHOLOGY_ADVICE).map(key => (
            <button
              key={key}
              onClick={() => setActiveCaseTab(key)}
              style={{
                background: activeCaseTab === key ? 'var(--primary-glow)' : 'none',
                border: '1px solid',
                borderColor: activeCaseTab === key ? 'var(--primary)' : 'transparent',
                color: activeCaseTab === key ? 'var(--primary)' : 'var(--text-muted)',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'var(--transition)'
              }}
            >
              {key}
            </button>
          ))}
        </div>

        {PATHOLOGY_ADVICE[activeCaseTab] && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div>
              <h4 style={{ fontSize: '1.2rem', color: 'var(--text)', fontWeight: '700', marginBottom: '0.25rem' }}>
                {PATHOLOGY_ADVICE[activeCaseTab].title}
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#f59e0b', fontWeight: '700', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                {language === 'FR' ? "Nom vernaculaire :" : "Turu Wolof :"} {PATHOLOGY_ADVICE[activeCaseTab].localName}
              </p>
              <div style={{ marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', display: 'block', marginBottom: '0.25rem' }}>
                  {language === 'FR' ? "Sensibilité Variétale" : "Variété yi miy jafal"}
                </span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {PATHOLOGY_ADVICE[activeCaseTab].varieties}
                </p>
              </div>
            </div>
            <div>
              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#3b82f6', fontWeight: '800', display: 'block', marginBottom: '0.25rem' }}>
                  {language === 'FR' ? "Action Préventive (Verger)" : "Mouslaay ci tool bi"}
                </span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {PATHOLOGY_ADVICE[activeCaseTab].preventative}
                </p>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', display: 'block', marginBottom: '0.25rem' }}>
                  {language === 'FR' ? "Traitement & Remède Local" : "Fajj local ak péxé"}
                </span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  {PATHOLOGY_ADVICE[activeCaseTab].curative}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        
        {/* New Post Form */}
        {showNewPostForm && user && (
          <form className="glass-card" onSubmit={handleCreatePost} style={{ borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>
              {language === 'FR' ? "Démarrer une nouvelle discussion" : "Tamm waxtaan bu bees"}
            </h3>
            
            <div className="form-group">
              <label className="form-label">{language === 'FR' ? "Sujet / Titre de votre message" : "Titre waxtaan"}</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder={language === 'FR' ? "Ex: Infection dans mon verger..." : "Ex: jangoro ci sam tool..."}
                value={newTitle} 
                onChange={e => setNewTitle(e.target.value)} 
                required 
              />
            </div>

            {/* Audio Recording Section */}
            <div className="form-group" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--surface-border)', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.25rem' }}>
              <label className="form-label" style={{ display: 'block', marginBottom: '0.75rem' }}>
                🎙️ {language === 'FR' ? "Message Vocal (Recommandé pour Wolof)" : "Waxal sa baat (Wolof / Diola)"}
              </label>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                {!isRecording ? (
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={startRecording}
                    style={{ background: '#ef4444', color: '#fff', boxShadow: 'none' }}
                  >
                    <MicIcon />
                    {language === 'FR' ? "Enregistrer ma voix" : "Tamm wax"}
                  </button>
                ) : (
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={stopRecording}
                    style={{ background: '#3b82f6', color: '#fff', boxShadow: 'none', animation: 'pulse 1.5s infinite' }}
                  >
                    <StopIcon />
                    {language === 'FR' ? "Arrêter l'enregistrement" : "Taxawal baax"}
                  </button>
                )}

                {isRecording && (
                  <span style={{ color: '#ef4444', fontWeight: '800', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', display: 'inline-block' }}></span>
                    {language === 'FR' ? "Enregistrement en cours..." : "Mu ngi japp sa baat..."}
                  </span>
                )}

                {audioBase64 && !isRecording && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <audio src={audioBase64} controls style={{ height: '40px' }} />
                    <button 
                      type="button" 
                      className="btn btn-secondary" 
                      onClick={() => setAudioBase64(null)}
                      style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                    >
                      {language === 'FR' ? "Effacer" : "Far"}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{language === 'FR' ? "Détails (Optionnel si vous mettez un vocal)" : "Détail (Dafa optionnel su amee vocal)"}</label>
              <textarea 
                className="form-textarea" 
                rows="4" 
                placeholder={language === 'FR' ? "Complétez avec du texte si nécessaire..." : "Mën nga bind text su la neexee..."}
                value={newContent} 
                onChange={e => setNewContent(e.target.value)} 
              />
            </div>

            <button type="submit" className="btn btn-primary">
              {language === 'FR' ? "Publier" : "Wone"}
            </button>
          </form>
        )}

        {/* Loading / Error States */}
        {loading && <p style={{ textAlign: 'center', padding: '2rem' }}>{language === 'FR' ? "Chargement des messages..." : "Mu ngi lay chargel..."}</p>}
        {error && <p style={{ color: 'var(--danger)', textAlign: 'center' }}>{error}</p>}
        
        {!loading && !error && posts.length === 0 && (
          <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>{language === 'FR' ? "Aucune publication pour le moment." : "Amul waxtaan leegi."}</p>
          </div>
        )}

        {/* Posts List */}
        {!loading && !error && posts.map(post => {
          const isActive = activePostId === post.id;
          return (
            <div 
              key={post.id} 
              className="glass-card" 
              style={{ 
                padding: '1.5rem',
                borderLeft: isActive ? '3px solid var(--primary)' : '1px solid var(--surface-border)',
                cursor: 'pointer'
              }}
              onClick={() => setActivePostId(isActive ? null : post.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text)' }}>
                  {post.title}
                </h4>
                <span style={{ fontSize: '0.75rem', background: 'var(--surface-hover)', padding: '0.2rem 0.5rem', borderRadius: '4px', color: 'var(--text-muted)' }}>
                  {post.category}
                </span>
              </div>

              {/* HTML5 Audio Player for vocal queries */}
              {post.audio && (
                <div 
                  style={{ margin: '1rem 0' }} 
                  onClick={(e) => e.stopPropagation()} // Prevent closing/expanding post on click
                >
                  <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '800', marginBottom: '0.35rem' }}>
                    {language === 'FR' ? "Question Vocale" : "Laaj baat (Vocal)"}
                  </p>
                  <audio src={post.audio} controls style={{ width: '100%', maxWidth: '300px' }} />
                </div>
              )}

              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: '1.6' }}>
                {post.content}
              </p>
              
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  {language === 'FR' ? "Auteur :" : "Ki bind :"} <strong>{post.author}</strong>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CalIcon />
                  Le {new Date(post.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary)', fontWeight: '700' }}>
                  <MsgIcon />
                  {post.comments ? post.comments.length : 0} {language === 'FR' ? "réponses" : "tontu"}
                </span>
              </div>

              {/* Comments sub-panel */}
              {isActive && (
                <div 
                  onClick={(e) => e.stopPropagation()} 
                  style={{ 
                    marginTop: '1.5rem', 
                    paddingTop: '1.5rem', 
                    borderTop: '1px solid var(--surface-border)', 
                    cursor: 'default',
                    animation: 'fadeIn 0.3s ease'
                  }}
                >
                  <h5 style={{ fontSize: '0.95rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--text)' }}>
                    {language === 'FR' ? "Réponses :" : "Tontu yi :"}
                  </h5>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                    {post.comments && post.comments.length > 0 ? (
                      post.comments.map(c => (
                        <div key={c.id} style={{ background: 'var(--surface-hover)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            <span style={{ fontWeight: '700' }}>👤 {c.author}</span>
                            <span>Le {new Date(c.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
                          </div>
                          <p style={{ fontSize: '0.9rem', color: 'var(--text)', lineHeight: '1.5' }}>{c.content}</p>
                        </div>
                      ))
                    ) : (
                      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {language === 'FR' ? "Aucune réponse pour le moment." : "Amul tontu ba leegi."}
                      </p>
                    )}
                  </div>

                  {/* Add comment form */}
                  {user ? (
                    user.username.toLowerCase() === 'admin' ? (
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center' }}>
                        {language === 'FR' 
                          ? "Les administrateurs ne peuvent pas poster de commentaires." 
                          : "Saytu bi meunul tontu ci forum bi."}
                      </p>
                    ) : (
                      <form onSubmit={(e) => handleCreateComment(e, post.id)} style={{ display: 'flex', gap: '0.75rem' }}>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder={language === 'FR' ? "Écrivez votre réponse..." : "Tontul laaj bi..."}
                          value={newComment} 
                          onChange={e => setNewComment(e.target.value)} 
                          required 
                        />
                        <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
                          <SendIcon />
                        </button>
                      </form>
                    )
                  ) : (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                      {language === 'FR' 
                        ? <>Veuillez vous <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '700' }} onClick={onOpenLogin}>connecter</span> pour répondre.</>
                        : <>Duggalal ci sa <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '700' }} onClick={onOpenLogin}>compte</span> ngir tontu.</>}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

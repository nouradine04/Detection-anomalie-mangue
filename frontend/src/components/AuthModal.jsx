import React, { useState } from 'react';

const API_BASE_URL = window.location.origin.includes('localhost:5173') || window.location.origin.includes('127.0.0.1:5173')
  ? 'http://localhost:8080/api'
  : (window.location.origin + '/api');

export default function AuthModal({ onClose, onAuthSuccess, language = 'FR' }) {
  const [authMode, setAuthMode] = useState('login'); 
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!usernameInput || !passwordInput) return;

    const endpoint = authMode === 'login' ? 'login' : 'register';
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usernameInput,
          password: passwordInput
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || "Erreur d'authentification");
      }

      const userData = await response.json();
      onAuthSuccess(userData);
      onClose();
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(5, 8, 7, 0.75)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem',
      animation: 'modalFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        .auth-field {
          margin-bottom: 1.25rem;
        }
        .auth-label {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 0.5rem;
          letter-spacing: 0.02em;
        }
        .split-modal {
          display: flex;
          width: 100%;
          max-width: 680px;
          border-radius: 28px;
          overflow: hidden;
          background: var(--background);
          border: 1px solid var(--surface-border);
          box-shadow: 0 30px 70px rgba(0,0,0,0.5);
          position: relative;
        }
        .modal-pane-left {
          flex: 1;
          background: linear-gradient(135deg, var(--primary) 0%, #064e3b 100%);
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: #ffffff;
        }
        .modal-pane-right {
          flex: 1.1;
          padding: 3rem 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }
        @media (max-width: 600px) {
          .modal-pane-left {
            display: none;
          }
          .split-modal {
            max-width: 400px;
          }
        }
      `}</style>

      <div className="split-modal">
        {/* Left Branding Pane with Wolof Proverb */}
        <div className="modal-pane-left">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.2rem', marginBottom: '2rem' }}>
              <span>SunuMangoo</span>
            </div>
            <h4 style={{ fontSize: '1.5rem', fontWeight: '800', lineHeight: '1.3' }}>
              {language === 'FR' ? "Connecter la terre & la technologie." : "Boole mbay mi ak xarala bi."}
            </h4>
          </div>
          
          <div style={{ borderLeft: '3px solid var(--accent)', paddingLeft: '1rem', marginTop: '3rem' }}>
            <p style={{ fontStyle: 'italic', fontSize: '0.95rem', lineHeight: '1.5', opacity: 0.9 }}>
              "Bay, dundu la. Ku muñ muum, rax sa loxo ci suuf."
            </p>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent)', fontWeight: '700', marginTop: '0.25rem', display: 'block' }}>
              {language === 'FR' ? "Proverbe Agricole Wolof" : "Li mag ñi wax"}
            </span>
          </div>
        </div>

        {/* Right Form Pane */}
        <div className="modal-pane-right">
          {/* Close Button */}
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              background: 'var(--surface-hover)',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '1.25rem',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition)'
            }}
          >
            &times;
          </button>

          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.25rem', fontWeight: '800', color: 'var(--text)' }}>
            {authMode === 'login' 
              ? (language === 'FR' ? "Connexion" : "Duggal") 
              : (language === 'FR' ? "Inscription" : "Créer compte")}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.75rem' }}>
            {authMode === 'login' 
              ? (language === 'FR' ? "Saisissez vos identifiants pour continuer." : "Duggalal sa compte ngir bokk ci sunu liggéey.")
              : (language === 'FR' ? "Rejoignez le réseau des vergers." : "Inscrire sa compte ci sa sa.")}
          </p>

          {authError && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '10px',
              padding: '0.6rem 0.85rem',
              color: '#f87171',
              fontSize: '0.8rem',
              marginBottom: '1.25rem',
              textAlign: 'center'
            }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label className="auth-label">
                {language === 'FR' ? "Nom d'utilisateur" : "Ki nga doon / Identifiant"}
              </label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ex: Diallo"
                value={usernameInput}
                onChange={e => setUsernameInput(e.target.value)}
                required 
              />
            </div>

            <div className="auth-field">
              <label className="auth-label">
                {language === 'FR' ? "Mot de passe" : "Mot de passe / Secret"}
              </label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••"
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                required 
              />
            </div>

            {authMode === 'register' && (
              <div className="auth-field">
                <label className="auth-label">
                  {language === 'FR' ? "Je suis :" : "Man la :"}
                </label>
                <select className="form-select" defaultValue="producer">
                  <option value="producer">{language === 'FR' ? "Producteur Agricole" : "Baykat"}</option>
                  <option value="buyer">{language === 'FR' ? "Acheteur / Exportateur" : "Jëndkat"}</option>
                  <option value="expert">{language === 'FR' ? "Expert Agronome" : "Xarala mbelet"}</option>
                </select>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.8rem' }} disabled={loading}>
              {loading ? "Chargement..." : (authMode === 'login' ? (language === 'FR' ? "Se connecter" : "Duggal") : (language === 'FR' ? "S'inscrire" : "Inscrire"))}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {authMode === 'login' ? (
              <>
                {language === 'FR' ? "Pas encore de compte ?" : "Amulo compte ?"}{' '}
                <button 
                  type="button"
                  onClick={() => { setAuthMode('register'); setAuthError(''); }}
                  style={{ 
                    color: 'var(--primary)', 
                    cursor: 'pointer', 
                    fontWeight: '700', 
                    background: 'none', 
                    border: 'none', 
                    padding: 0, 
                    fontSize: 'inherit',
                    fontFamily: 'inherit',
                    textDecoration: 'underline'
                  }}
                >
                  {language === 'FR' ? "Créer un compte" : "Inscrire bees"}
                </button>
              </>
            ) : (
              <>
                {language === 'FR' ? "Déjà membre ?" : "Am nga compte ?"}{' '}
                <button 
                  type="button"
                  onClick={() => { setAuthMode('login'); setAuthError(''); }}
                  style={{ 
                    color: 'var(--primary)', 
                    cursor: 'pointer', 
                    fontWeight: '700', 
                    background: 'none', 
                    border: 'none', 
                    padding: 0, 
                    fontSize: 'inherit',
                    fontFamily: 'inherit',
                    textDecoration: 'underline'
                  }}
                >
                  {language === 'FR' ? "Se connecter" : "Duggal"}
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

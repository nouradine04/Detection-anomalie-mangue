import React, { useState, useRef } from 'react';

const API_BASE_URL = window.location.origin.includes('localhost:5173') || window.location.origin.includes('127.0.0.1:5173')
  ? 'http://localhost:8080/api'
  : (window.location.origin + '/api');

// Inline SVGs
const UploadIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
);

const CameraIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
);

const SuccessIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
);

const InfoIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
);

export default function Classifier({ isMobilePreview = false, language = 'FR' }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setSelectedImage(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setSelectedImage(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const analyzeImage = async () => {
    if (!imageFile) return;

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('file', imageFile);

    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Erreur lors de l'analyse");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "Impossible de contacter le serveur d'IA.");
    } finally {
      setLoading(false);
    }
  };

  const resetClassifier = () => {
    setSelectedImage(null);
    setImageFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="classifier-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
      {!isMobilePreview && (
        <>
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            {language === 'FR' ? "Diagnostic de Maladie de Mangue" : "Seetu jangoro mangoo"}
          </h2>
          <p style={{ textAlign: 'center', marginBottom: '2.5rem', color: 'var(--text-muted)' }}>
            {language === 'FR' 
              ? "Prenez en photo ou téléchargez une image de votre mangue pour obtenir instantanément le diagnostic de l'état de santé du fruit."
              : "Fotoel sa mangoo ngir giss jangoro bi leegi leegi ak xaralay IA."}
          </p>
        </>
      )}

      {/* Process Stepper */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2.5rem',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--surface-border)',
        borderRadius: '16px',
        padding: '1.25rem 2rem',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        {/* Step 1: Upload */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: selectedImage ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            color: selectedImage ? '#10b981' : 'var(--text-muted)',
            border: selectedImage ? '1px solid #10b981' : '1px solid var(--surface-border)',
            transition: 'all 0.3s ease'
          }}>
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '800', color: selectedImage ? '#10b981' : 'var(--text-muted)' }}>
              Étape 1
            </span>
            <span style={{ fontSize: '0.75rem', color: selectedImage ? 'var(--text)' : 'var(--text-muted)' }}>
              {language === 'WO' ? "Duggal foto" : "Téléverser l'image"}
            </span>
          </div>
        </div>

        {/* Separator 1 */}
        <div style={{
          flex: 1,
          minWidth: '20px',
          height: '2px',
          background: selectedImage ? '#10b981' : 'var(--surface-border)',
          transition: 'all 0.3s ease'
        }} />

        {/* Step 2: Quality & Plant Check */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: result ? 'rgba(16, 185, 129, 0.15)' : (loading ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.05)'),
            color: result ? '#10b981' : (loading ? '#f59e0b' : 'var(--text-muted)'),
            border: result ? '1px solid #10b981' : (loading ? '1px solid #f59e0b' : '1px solid var(--surface-border)'),
            transition: 'all 0.3s ease'
          }}>
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '800', color: result ? '#10b981' : (loading ? '#f59e0b' : 'var(--text-muted)') }}>
              Étape 2
            </span>
            <span style={{ fontSize: '0.75rem', color: result ? 'var(--text)' : (loading ? '#f59e0b' : 'var(--text-muted)') }}>
              {language === 'WO' ? "Wérël photo" : "Double-Validation"}
            </span>
          </div>
        </div>

        {/* Separator 2 */}
        <div style={{
          flex: 1,
          minWidth: '20px',
          height: '2px',
          background: result ? '#10b981' : 'var(--surface-border)',
          transition: 'all 0.3s ease'
        }} />

        {/* Step 3: IA Diagnostic */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: result ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            color: result ? '#10b981' : 'var(--text-muted)',
            border: result ? '1px solid #10b981' : '1px solid var(--surface-border)',
            transition: 'all 0.3s ease'
          }}>
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '800', color: result ? '#10b981' : 'var(--text-muted)' }}>
              Étape 3
            </span>
            <span style={{ fontSize: '0.75rem', color: result ? 'var(--text)' : 'var(--text-muted)' }}>
              {language === 'WO' ? "Seetu IA" : "Diagnostic IA"}
            </span>
          </div>
        </div>
      </div>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          borderRadius: '12px',
          padding: '1rem',
          color: '#f87171',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <AlertIcon />
          <span style={{ fontSize: isMobilePreview ? '0.8rem' : '0.95rem' }}>{error}</span>
        </div>
      )}

      {!selectedImage ? (
        <div 
          className="glass-card"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          style={{
            border: '2px dashed var(--surface-border)',
            borderRadius: '16px',
            textAlign: 'center',
            padding: isMobilePreview ? '2.5rem 1rem' : '4rem 2rem',
            cursor: 'pointer',
            transition: 'var(--transition)'
          }}
          onClick={() => fileInputRef.current.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
          <div style={{
            background: 'var(--primary-glow)',
            width: isMobilePreview ? '48px' : '64px',
            height: isMobilePreview ? '48px' : '64px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            color: 'var(--primary)'
          }}>
            <UploadIcon />
          </div>
          <h3 style={{ fontSize: isMobilePreview ? '1rem' : '1.25rem', marginBottom: '0.5rem' }}>
            {isMobilePreview ? "Glissez ou cliquez" : "Glissez-déposez votre image ici"}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: '1.5rem' }}>
            Prend en charge JPG, PNG ou JPEG.
          </p>
          <button className="btn btn-primary" style={{ padding: isMobilePreview ? '0.5rem 1rem' : '0.75rem 1.75rem', fontSize: isMobilePreview ? '0.8rem' : '0.95rem' }} onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current.click();
          }}>
            <CameraIcon />
            {isMobilePreview ? "Photo" : "Sélectionner une photo"}
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          {/* Preview panel */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <img 
              src={selectedImage} 
              alt="Mangue à analyser" 
              style={{
                maxWidth: '100%',
                maxHeight: '350px',
                borderRadius: '12px',
                objectFit: 'cover',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
              }}
            />
            
            {loading && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(11, 17, 14, 0.85)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                backdropFilter: 'blur(4px)'
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  border: '4px solid var(--primary-glow)',
                  borderTop: '4px solid var(--primary)',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
                <span style={{ fontWeight: '500', color: 'var(--primary)' }}>Analyse en cours...</span>
              </div>
            )}

            {!loading && !result && (
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', width: '100%' }}>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={resetClassifier}>
                  Changer d'image
                </button>
                <button className="btn btn-primary" style={{ flex: 2 }} onClick={analyzeImage}>
                  Lancer l'analyse
                </button>
              </div>
            )}
          </div>

          {result && (
            <div className="glass-card" style={{
              animation: 'fadeIn 0.5s ease'
            }}>
              <style>{`
                @keyframes fadeIn {
                  from { opacity: 0; transform: translateY(10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
              `}</style>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem' }}>
                <div>
                  <span style={{
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)'
                  }}>
                    Diagnostic trouvé
                  </span>
                  <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '0.25rem', color: 'var(--text)' }}>
                    {result.label}
                  </h3>
                </div>
                <div style={{
                  color: 'var(--text-muted)',
                  fontWeight: '700',
                  fontSize: '1rem'
                }}>
                  Confiance : {Math.round(result.confidence * 100)}%
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text)' }}>
                  <InfoIcon />
                  Description de la maladie
                </h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{result.description}</p>
              </div>

              <div style={{ marginBottom: '2rem', borderTop: '1px solid var(--surface-border)', paddingTop: '1.5rem' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                  <SuccessIcon />
                  Actions et Remèdes recommandés
                </h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text)' }}>{result.advice}</p>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button 
                  className="btn btn-secondary" 
                  style={{ flex: 1, display: 'flex', gap: '0.5rem', justifyContent: 'center' }} 
                  onClick={resetClassifier}
                >
                  <RefreshIcon />
                  Nouveau diagnostic
                </button>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 1, display: 'flex', gap: '0.5rem', justifyContent: 'center' }} 
                  onClick={() => window.print()}
                >
                  Imprimer la fiche PDF
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

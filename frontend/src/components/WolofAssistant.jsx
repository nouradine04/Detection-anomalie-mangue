import React, { useState, useEffect } from 'react';

// SVG Icons
const MicIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
);

export default function WolofAssistant({ onViewChange }) {
  const [active, setActive] = useState(false);
  const [statusText, setStatusText] = useState("Cliquez pour activer l'assistant Wolof");
  const [subtitles, setSubtitles] = useState("");
  const [listening, setListening] = useState(false);

  // Play native Wolof voice using our backend proxy
  const speakWolof = (wolofText, frSub) => {
    if (window.currentWolofAudio) {
      window.currentWolofAudio.pause();
      window.currentWolofAudio = null;
    }

    // Call the FastAPI backend proxy endpoint on port 8080 to stream the native Wolof audio
    const url = `http://localhost:8080/api/tts?text=${encodeURIComponent(wolofText)}`;
    
    const audio = new Audio(url);
    window.currentWolofAudio = audio;
    
    setSubtitles(frSub);
    
    audio.play().catch(err => {
      console.warn("Audio playback failed, falling back to local synthesis.", err);
      // Fallback
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(wolofText);
        utterance.lang = 'fr-FR';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
      }
    });
  };

  const startAssistant = () => {
    setActive(true);
    setStatusText("Assistant actif");
    
    const greetingWolof = "Nanga def! Soo bëggé seetu sa mangoo, bindal benn. Soo bëggé wax ak agronome, bindal ñaar.";
    const greetingFr = "Nanga def! (Bonjour !) Pour diagnostiquer votre mangue, dites ou tapez 1. Pour le forum des experts, dites ou tapez 2.";
    
    speakWolof(greetingWolof, greetingFr);
    startSpeechRecognition();
  };

  const startSpeechRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatusText("Reconnaissance vocale non supportée. Utilisez le clavier (1 ou 2).");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR'; 
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript.toLowerCase();
      console.log("Voice Input Received:", resultText);
      handleCommand(resultText);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
    };

    recognition.start();
  };

  const handleCommand = (command) => {
    if (command.includes('1') || command.includes('benn') || command.includes('un') || command.includes('une') || command.includes('diagnostic')) {
      speakWolof("Wawaw, mu ngi lay yobbu ci diagnostic bi!", " redirection vers le diagnostic de mangue...");
      setTimeout(() => {
        onViewChange('classifier');
        setActive(false);
      }, 2500);
    } else if (command.includes('2') || command.includes('gnaar') || command.includes('deux') || command.includes('forum') || command.includes('expert')) {
      speakWolof("Wawaw, mu ngi lay yobbu ci forum bi!", "redirection vers le forum des experts...");
      setTimeout(() => {
        onViewChange('forum');
        setActive(false);
      }, 2500);
    } else {
      setStatusText("Commande non reconnue. Réessayez.");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!active) return;
      if (e.key === '1') {
        handleCommand('1');
      } else if (e.key === '2') {
        handleCommand('2');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (window.currentWolofAudio) {
        window.currentWolofAudio.pause();
      }
    };
  }, [active]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '1rem'
    }}>
      
      {active && (
        <div className="glass-card" style={{
          padding: '1.25rem',
          maxWidth: '320px',
          borderRadius: '16px',
          border: '1px solid rgba(16, 185, 129, 0.25)',
          background: 'rgba(8, 13, 11, 0.95)',
          boxShadow: '0 8px 32px rgba(16, 185, 129, 0.15)',
          animation: 'slideUp 0.3s ease',
          color: 'var(--text)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: listening ? '#10b981' : '#6b7280',
              animation: listening ? 'pulse 1.2s infinite' : 'none'
            }} />
            <span style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--primary)' }}>
              {listening ? "À l'écoute..." : "Parle..."}
            </span>
          </div>

          <p style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '1rem', fontStyle: 'italic', color: 'var(--text)' }}>
            "{subtitles}"
          </p>
          
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', flex: 1 }} onClick={() => handleCommand('1')}>
              Taper 1 (Diagnostic)
            </button>
            <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', flex: 1 }} onClick={() => handleCommand('2')}>
              Taper 2 (Forum)
            </button>
          </div>
          
          <button 
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
              cursor: 'pointer',
              marginTop: '0.75rem',
              width: '100%',
              textAlign: 'center'
            }}
            onClick={() => {
              if (window.currentWolofAudio) window.currentWolofAudio.pause();
              setActive(false);
            }}
          >
            Fermer l'assistant
          </button>
        </div>
      )}

      <button
        onClick={startAssistant}
        className="btn"
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary) 0%, #059669 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(16, 185, 129, 0.4)',
          border: '1px solid rgba(255,255,255,0.1)',
          cursor: 'pointer',
          transition: 'var(--transition)'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        title="Activer l'assistant vocal Wolof"
      >
        <MicIcon />
      </button>

    </div>
  );
}

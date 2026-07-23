import React, { useState, useEffect } from 'react';

const API_BASE_URL = window.location.origin.includes('localhost:5173') || window.location.origin.includes('127.0.0.1:5173')
  ? 'http://localhost:8080/api'
  : (window.location.origin + '/api');

// Inline SVGs
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

const DocIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);

const ChartIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
);

export default function AdminDashboard({ language = 'FR' }) {
  const [stats, setStats] = useState({ 
    users: 0, 
    posts: 0, 
    comments: 0, 
    total_predictions: 0,
    predictions_breakdown: {} 
  });
  const [usersList, setUsersList] = useState([]);
  const [postsList, setPostsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch stats
      const statsRes = await fetch(`${API_BASE_URL}/admin/stats`);
      const statsData = await statsRes.json();
      setStats(statsData);

      // Fetch users list
      const usersRes = await fetch(`${API_BASE_URL}/users`);
      const usersData = await usersRes.json();
      setUsersList(usersData);

      // Fetch posts list
      const postsRes = await fetch(`${API_BASE_URL}/posts`);
      const postsData = await postsRes.json();
      setPostsList(postsData);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les données d'administration.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm(language === 'FR' ? "Êtes-vous sûr de vouloir supprimer cet utilisateur ?" : "Fara ndax beugg nga far membre bi ?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/users/${userId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error("Erreur de suppression");
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm(language === 'FR' ? "Êtes-vous sûr de vouloir supprimer cette publication ?" : "Far ndax beugg nga far waxtaan bi ?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/posts/${postId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error("Erreur de suppression");
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p style={{ textAlign: 'center', padding: '3rem' }}>{language === 'FR' ? "Chargement du tableau de bord..." : "Saytu bi mu ngi lay chargel..."}</p>;
  if (error) return <p style={{ color: 'var(--danger)', textAlign: 'center', padding: '3rem' }}>{error}</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', animation: 'fadeIn 0.5s ease' }}>
      <div>
        <h2 style={{ fontSize: '2rem' }}>
          {language === 'FR' ? "Tableau de Bord Administrateur" : "Saytu bi (Dashboard)"}
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          {language === 'FR' 
            ? "Modération de la plateforme et suivi des performances de détection d'image." 
            : "Saytu forum bi, far membres yi ak giss mbooloo diagnostic yi IA bi def."}
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
        
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.5rem 2rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--primary)', borderRadius: '12px' }}>
            <UserIcon />
          </div>
          <div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{stats.users}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {language === 'FR' ? "Utilisateurs inscrits" : "Membres yi inscrit"}
            </p>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.5rem 2rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '12px' }}>
            <DocIcon />
          </div>
          <div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{stats.posts}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {language === 'FR' ? "Discussions forum" : "Waxtaan yi ci forum"}
            </p>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.5rem 2rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', borderRadius: '12px' }}>
            <ChartIcon />
          </div>
          <div>
            <h3 style={{ fontSize: '1.75rem', fontWeight: '800' }}>{stats.total_predictions}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {language === 'FR' ? "Diagnostics IA effectués" : "Diagnostics IA yi ñu seetu"}
            </p>
          </div>
        </div>

      </div>

      {/* Model Performance & Breakdown stats */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text)' }}>
          📊 {language === 'FR' ? "Répartition des Diagnostics de Pathologies de Mangues" : "Statistiques jangoro mangoo yi"}
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
          {Object.entries(stats.predictions_breakdown || {}).map(([disease, count]) => {
            const percentage = stats.total_predictions > 0 
              ? Math.round((count / stats.total_predictions) * 100) 
              : 0;

            return (
              <div 
                key={disease} 
                style={{ 
                  background: 'var(--surface-hover)', 
                  border: '1px solid var(--surface-border)', 
                  padding: '1.25rem', 
                  borderRadius: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}
              >
                <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase' }}>
                  {disease}
                </span>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h4 style={{ fontSize: '1.5rem', fontWeight: '800' }}>{count}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{percentage}%</span>
                </div>
                {/* Visual Progress bar */}
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${percentage}%`, height: '100%', background: 'var(--primary)', borderRadius: '3px' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid of Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        {/* Users Moderation */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--text)', borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>
            {language === 'FR' ? "Gestion des Utilisateurs" : "Saytu Membres yi"}
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--surface-border)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <th style={{ padding: '0.75rem 0.5rem' }}>ID</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>{language === 'FR' ? "Nom d'utilisateur" : "Nom membre"}</th>
                  <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: '0.9rem' }}>
                    <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>#{u.id}</td>
                    <td style={{ padding: '0.75rem 0.5rem', fontWeight: '600' }}>{u.username}</td>
                    <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                      {u.username.toLowerCase() !== 'admin' && (
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: '0.35rem 0.6rem', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)' }}
                          onClick={() => handleDeleteUser(u.id)}
                        >
                          <TrashIcon />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Posts Moderation */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--text)', borderBottom: '1px solid var(--surface-border)', paddingBottom: '0.5rem' }}>
            {language === 'FR' ? "Modération du Forum" : "Saytu Forum bi"}
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--surface-border)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Titre</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Auteur</th>
                  <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {postsList.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', fontSize: '0.9rem' }}>
                    <td style={{ padding: '0.75rem 0.5rem', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={p.title}>
                      {p.audio ? '🎙️ ' : ''}{p.title}
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{p.author}</td>
                    <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '0.35rem 0.6rem', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)', background: 'rgba(239, 68, 68, 0.05)' }}
                        onClick={() => handleDeletePost(p.id)}
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

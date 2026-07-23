import React, { useState } from 'react';

// Clean SVG Icons
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);

const BackIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 19"></polyline></svg>
);

const MapIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
);

const INITIAL_CONTACTS = [
  {
    id: 1,
    name: "Dr. Ousmane Diop",
    role: "Expert Agronome",
    specialty: "ISRA (Institut Sénégalais de Recherches Agricoles)",
    address: "Route de l'ISRA, Quartier Escale, Thiès",
    description: "Enseignant-chercheur à l'ISRA de Thiès, j'accompagne les coopératives fruitières de Pout et des Niayes dans le traitement biologique de l'Anthracnose et le piégeage écologique des mouches de fruits. Conseils techniques homologués et diagnostics de verger.",
    location: "Thiès, Sénégal",
    phone: "+221 77 123 45 67",
    lat: 14.7910,
    lng: -16.9380,
    gallery: [
      "https://images.unsplash.com/photo-1594782078968-2b07aa56e9df?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1463123081488-72993af4d319?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 2,
    name: "Aminata Diallo",
    role: "Acheteur",
    specialty: "Directrice d'Approvisionnement - Soleil Vert SA",
    address: "Zone Industrielle de Hann, Lot 14, Dakar",
    description: "Responsable des achats en gros de mangues de calibre homogène (variété Kent) pour l'exportation vers l'Europe et la sous-région. Signature de contrats annuels directs avec les regroupements de producteurs agréés.",
    location: "Dakar, Sénégal",
    phone: "+221 77 987 65 43",
    lat: 14.6760,
    lng: -17.4350,
    gallery: [
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 3,
    name: "Moussa Sow",
    role: "Revendeur",
    specialty: "Président de la Coopérative Nationale Horticole",
    address: "Quartier Escale, face Préfecture, Ziguinchor",
    description: "Gestionnaire de la logistique de gros et de la distribution vers le Marché d'Intérêt National de Diamniadio. Achat direct au verger pour sécuriser les meilleurs prix de vente pour les variétés locales.",
    location: "Casamance, Sénégal",
    phone: "+221 76 543 21 09",
    lat: 12.4850,
    lng: -16.5490,
    gallery: [
      "https://images.unsplash.com/photo-1596250410216-1ac76fc1089d?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 4,
    name: "Dr. Fatoumata Sy",
    role: "Expert Agronome",
    specialty: "DPV (Direction de la Protection des Végétaux)",
    address: "DPV Rufisque, Km 22 Boulevard Centenaire, Dakar",
    description: "Spécialiste de la lutte phytosanitaire. J'aide les producteurs à éradiquer la mouche de la mangue et les maladies fongiques. Audits et certifications phytosanitaires pour l'exportation.",
    location: "Dakar, Sénégal",
    phone: "+221 78 456 12 34",
    lat: 14.7430,
    lng: -17.1490,
    gallery: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 5,
    name: "GIE Fruits des Niayes",
    role: "Acheteur",
    specialty: "Groupement d'Intérêt Économique de Pout",
    address: "Route de Sangalkam, face Station d'essence, Pout",
    description: "Centrale d'achat et de conditionnement de mangues. Nous achetons les mangues directement après cueillette pour approvisionner les supermarchés locaux et régionaux sénégalais.",
    location: "Thiès, Sénégal",
    phone: "+221 33 890 12 34",
    lat: 14.7735,
    lng: -17.0621,
    gallery: [
      "https://images.unsplash.com/photo-1610397613090-a9c6c8632f9a?auto=format&fit=crop&q=80&w=400"
    ]
  },
  {
    id: 6,
    name: "Modou Fall",
    role: "Revendeur",
    specialty: "Grossiste - Marché d'Intérêt National",
    address: "Diamniadio, Box 23 Hall B, Dakar",
    description: "Achat immédiat des récoltes au comptant. Nous transportons et revendons les récoltes de mangues Kent, Keitt et Boukodékhal à travers les grands marchés de Dakar.",
    location: "Dakar, Sénégal",
    phone: "+221 70 345 67 89",
    lat: 14.7820,
    lng: -16.9290,
    gallery: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400"
    ]
  }
];

export default function Directory({ isMobilePreview = false, language = 'FR', onShowRoute }) {
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [filter, setFilter] = useState('Tous');
  const [search, setSearch] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);

  const filteredContacts = contacts.filter(c => {
    const matchesFilter = filter === 'Tous' || c.role === filter;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.location.toLowerCase().includes(search.toLowerCase()) ||
                          c.specialty.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (isMobilePreview) {
    return (
      <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--primary)' }}>
          {language === 'FR' ? "Membres & Experts" : "Xarala & Jëndkat yi"}
        </h4>
        
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {['Tous', 'Expert Agronome', 'Acheteur', 'Revendeur'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                background: filter === cat ? 'var(--primary-glow)' : 'var(--surface)',
                border: filter === cat ? '1px solid var(--primary)' : '1px solid var(--surface-border)',
                color: filter === cat ? 'var(--primary)' : 'var(--text-muted)',
                fontSize: '0.7rem',
                fontWeight: '700',
                whiteSpace: 'nowrap',
                cursor: 'pointer'
              }}
            >
              {cat === 'Tous' ? (language === 'FR' ? 'Tous' : 'Yepp') : cat}
            </button>
          ))}
        </div>

        {selectedContact ? (
          <div style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', padding: '0.75rem', borderRadius: '14px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button onClick={() => setSelectedContact(null)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700', alignSelf: 'flex-start', padding: 0 }}>
              &lt; {language === 'FR' ? "Retour" : "Del"}
            </button>
            <h5 style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text)' }}>{selectedContact.name}</h5>
            <span style={{ fontSize: '0.65rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase' }}>
              {selectedContact.role}
            </span>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              {selectedContact.specialty}
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid var(--surface-border)', paddingTop: '0.5rem' }}>
              <PinIcon />
              {selectedContact.address}
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <a 
                href={`tel:${selectedContact.phone}`} 
                style={{ display: 'block', textAlign: 'center', background: 'var(--primary)', color: '#fff', textDecoration: 'none', padding: '0.5rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: '700' }}
              >
                {language === 'FR' ? "Appeler" : "Woxel"} {selectedContact.phone}
              </a>
              {onShowRoute && (
                <button
                  onClick={() => onShowRoute(selectedContact)}
                  style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-hover)', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '0.5rem', borderRadius: '8px', fontSize: '0.72rem', fontWeight: '700', cursor: 'pointer' }}
                >
                  <MapIcon />
                  {language === 'FR' ? "Itinéraire" : "Wone yoon bi"}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {filteredContacts.map(c => (
              <div 
                key={c.id} 
                onClick={() => setSelectedContact(c)}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: '10px',
                  padding: '0.6rem',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'var(--transition)'
                }}
              >
                <div>
                  <p style={{ fontWeight: '700', fontSize: '0.8rem', color: 'var(--text)' }}>{c.name}</p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{c.role}</p>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>→</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      {selectedContact ? (
        /* Detailed View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', animation: 'fadeIn 0.4s ease' }}>
          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>

          {/* Back button */}
          <div>
            <button className="btn btn-secondary" onClick={() => setSelectedContact(null)} style={{ display: 'inline-flex', gap: '0.5rem', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
              <BackIcon />
              {language === 'FR' ? "Retour" : "Del"}
            </button>
          </div>

          <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', padding: '2.5rem' }}>
            
            {/* Left: Info */}
            <div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  color: 'var(--primary)',
                  background: 'var(--primary-glow)',
                  padding: '0.25rem 0.6rem',
                  borderRadius: '9999px',
                  border: '1px solid var(--surface-border)'
                }}>
                  {selectedContact.role}
                </span>
                
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <PinIcon />
                  {selectedContact.location}
                </span>
              </div>

              <h2 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--text)' }}>
                {selectedContact.name}
              </h2>
              
              <h4 style={{ fontSize: '1.1rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '1.5rem' }}>
                {selectedContact.specialty}
              </h4>

              {/* Physical Address Section */}
              <div style={{ 
                marginBottom: '1.5rem', 
                padding: '1rem', 
                background: 'rgba(255, 255, 255, 0.02)', 
                borderRadius: '12px', 
                border: '1px solid var(--surface-border)' 
              }}>
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', marginBottom: '0.35rem' }}>
                  {language === 'FR' ? "Adresse Physique / Siège" : "Kër Gox / Localisation"}
                </h5>
                <p style={{ fontSize: '0.9rem', color: 'var(--text)', fontWeight: '600' }}>
                  {selectedContact.address}
                </p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ lineHeight: '1.6', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                  {selectedContact.description}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', maxWidth: '500px' }}>
                <a 
                  href={`tel:${selectedContact.phone}`} 
                  className="btn btn-primary" 
                  style={{ flex: 1, display: 'flex', gap: '0.5rem', fontSize: '0.85rem', padding: '0.65rem', justifyContent: 'center' }}
                >
                  <PhoneIcon />
                  {language === 'FR' ? "Appeler" : "Woxel"} {selectedContact.phone}
                </a>
                
                {onShowRoute && (
                  <button
                    className="btn btn-secondary"
                    style={{ flex: 1, display: 'flex', gap: '0.5rem', fontSize: '0.85rem', padding: '0.65rem', justifyContent: 'center', borderColor: 'var(--primary)', color: 'var(--primary)' }}
                    onClick={() => onShowRoute(selectedContact)}
                  >
                    <MapIcon />
                    {language === 'FR' ? "Itinéraire sur la carte" : "Wone yoon bi"}
                  </button>
                )}
              </div>
            </div>

            {/* Right: Showcase Gallery */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>
                  {language === 'FR' ? "Galerie Produits" : "Foto verger"}
                </h4>
              </div>

              {selectedContact.gallery && selectedContact.gallery.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '0.75rem' }}>
                  {selectedContact.gallery.map((photoUrl, index) => (
                    <div 
                      key={index} 
                      style={{ 
                        aspectRatio: '1.2', 
                        borderRadius: '12px', 
                        overflow: 'hidden',
                        border: '1px solid var(--surface-border)'
                      }}
                    >
                      <img 
                        src={photoUrl} 
                        alt="Produit showcase" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  height: '100px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px dashed var(--surface-border)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.8rem'
                }}>
                  {language === 'FR' ? "Aucune photo." : "Amul foto."}
                </div>
              )}
            </div>

          </div>
        </div>
      ) : (
        /* Directory List View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem' }}>Annuaire Experts & Marché</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Trouvez des experts pour soigner vos cultures ou connectez-vous avec des acheteurs et revendeurs pour écouler votre récolte.
            </p>
          </div>

          {/* Controls: Search & Category Filters */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            background: 'rgba(255, 255, 255, 0.01)',
            padding: '1.25rem',
            borderRadius: '16px',
            border: '1px solid var(--surface-border)'
          }}>
            {/* Category Filters */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {['Tous', 'Expert Agronome', 'Acheteur', 'Revendeur'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat === 'Tous' ? 'Tous' : cat)}
                  className="btn"
                  style={{
                    padding: '0.5rem 1.25rem',
                    borderRadius: '9999px',
                    background: filter === (cat === 'Tous' ? 'Tous' : cat) ? 'var(--primary-glow)' : 'transparent',
                    border: filter === (cat === 'Tous' ? 'Tous' : cat) ? '1px solid var(--primary)' : '1px solid var(--surface-border)',
                    color: filter === (cat === 'Tous' ? 'Tous' : cat) ? 'var(--primary)' : 'var(--text-muted)',
                    fontWeight: '600',
                    fontSize: '0.9rem'
                  }}
                >
                  {cat === 'Tous' ? 'Tous' : cat + 's'}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
              <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                <SearchIcon />
              </span>
              <input
                type="text"
                className="form-input"
                placeholder="Rechercher nom, région..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '2.75rem' }}
              />
            </div>
          </div>

          {/* Grid of Contacts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {filteredContacts.map((contact, idx) => (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  cursor: 'pointer'
                }}
                onClick={() => setSelectedContact(contact)}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{
                      fontSize: '0.65rem',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      color: 'var(--primary)',
                      background: 'var(--primary-glow)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      border: '1px solid var(--surface-border)'
                    }}>
                      {contact.role}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <PinIcon />
                      {contact.location}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '0.25rem', color: 'var(--text)' }}>
                    {contact.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', marginBottom: '0.75rem' }}>
                    {contact.specialty}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {contact.description}
                  </p>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--surface-border)', paddingTop: '0.75rem', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{contact.phone}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: '700' }}>
                    {language === 'FR' ? "Voir détails →" : "Xool details →"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

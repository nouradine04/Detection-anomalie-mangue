import React, { useState, useEffect, useRef } from 'react';

export default function SenegalMap({ language = 'FR', lightTheme, routingTarget, setRoutingTarget }) {
  const [showDetailedModal, setShowDetailedModal] = useState(null);
  const mapRef = useRef(null);
  const leafletMapInstance = useRef(null);
  const activeTileLayer = useRef(null);
  const activePolyline = useRef(null);
  const activeStartMarker = useRef(null);

  // 8 distinct pins representing Fields, Warehouses, and Experts (Uber-style)
  const pins = [
    {
      id: 1,
      name: "Dr. Ousmane Diop",
      type: 'expert',
      lat: 14.7910,
      lng: -16.9380,
      region: 'Thiès & Pout',
      address: 'Route de l\'ISRA, Quartier Escale, Thiès',
      contact: '+221 77 123 45 67',
      desc: language === 'FR'
        ? "Expert phytosanitaire spécialisé dans le traitement biologique de l'Anthracnose."
        : "Xarala daxar yi ci wàllu fajj jangoro mangoo."
    },
    {
      id: 2,
      name: "Aminata Diallo",
      type: 'expert',
      lat: 14.6760,
      lng: -17.4350,
      region: 'Niayes',
      address: 'Zone Industrielle Dakar Port, Dakar',
      contact: '+221 77 987 65 43',
      desc: language === 'FR'
        ? "Acheteuse et exportatrice agréée de mangues Kent vers l'Europe."
        : "Acheteuse ak exportatrice mangoo Kent ak Keitt."
    },
    {
      id: 3,
      name: "Moussa Sow",
      type: 'expert',
      lat: 12.4850,
      lng: -16.5490,
      region: 'Casamance',
      address: 'Quartier Escale, face Préfecture, Ziguinchor',
      contact: '+221 76 543 21 09',
      desc: language === 'FR'
        ? "Responsable logistique de gros et distribution vers Dakar."
        : "Grossiste bu mag di yobb mangoo yi Casamance."
    },
    {
      id: 4,
      name: "Dr. Fatoumata Sy",
      type: 'expert',
      lat: 14.7430,
      lng: -17.1490,
      region: 'Niayes',
      address: 'DPV Rufisque, Km 22 Boulevard Centenaire, Dakar',
      contact: '+221 78 456 12 34',
      desc: language === 'FR'
        ? "Spécialiste de la lutte phytosanitaire et certification d'exportation."
        : "Xarala DPV ngir saytu mouche yu fruit yi."
    },
    {
      id: 5,
      name: "GIE Fruits des Niayes (Entrepôt Froid)",
      type: 'warehouse',
      lat: 14.7735,
      lng: -17.0621,
      region: 'Thiès & Pout',
      address: 'Route de Sangalkam, Pout',
      contact: '+221 33 890 12 34',
      desc: language === 'FR'
        ? "Coopérative de triage, lavage et conditionnement équipé de chambres froides régulées à 13°C."
        : "Centrale d'achat ak denc mangoo yi ci Pout."
    },
    {
      id: 6,
      name: "Modou Fall (Entrepôt Logistique)",
      type: 'warehouse',
      lat: 14.7820,
      lng: -16.9290,
      region: 'Thiès & Pout',
      address: 'Diamniadio, Box 23 Hall B, Dakar',
      contact: '+221 70 345 67 89',
      desc: language === 'FR'
        ? "Entrepôt grossiste frigorifique et logistique nationale de transport."
        : "Grossiste transporteur mangoo yi ci Diamniadio."
    },
    {
      id: 7,
      name: "Verger de Pout (Production Kent)",
      type: 'field',
      lat: 14.7710,
      lng: -17.0680,
      region: 'Thiès & Pout',
      address: 'Route Nationale 2, Pout',
      contact: 'Coopérative de Pout',
      desc: language === 'FR'
        ? "Verger pilote biologique de mangues Kent de qualité exportation."
        : "Tool mangoo Kent bu mag."
    },
    {
      id: 8,
      name: "Verger d'Oussouye (Production locale)",
      type: 'field',
      lat: 12.4900,
      lng: -16.5450,
      region: 'Casamance',
      address: 'Route de Bignona, Ziguinchor',
      contact: 'Coopérative des Niayes du Sud',
      desc: language === 'FR'
        ? "Champs de mangues de variétés locales Boukodékhal et Sierra Leone."
        : "Tool mangoo yi siw ci wàllu Boukodékhal."
    }
  ];

  const getPinColor = (type) => {
    switch (type) {
      case 'warehouse': return '#3b82f6'; // Blue
      case 'field': return '#10b981'; // Green
      case 'expert': return '#8b5cf6'; // Purple
      default: return '#10b981';
    }
  };

  useEffect(() => {
    // 1. Inject Leaflet stylesheet dynamically
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // 2. Inject Leaflet script dynamically
    const scriptId = 'leaflet-js';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => initMap();
      document.head.appendChild(script);
    } else if (window.L) {
      initMap();
    }

    // Global callback for the popup button click
    window.handleOpenDetail = (pinId) => {
      const pinObj = pins.find(p => p.id === Number(pinId));
      if (pinObj) {
        setShowDetailedModal(pinObj);
      }
    };

    function initMap() {
      if (!mapRef.current) return;
      if (leafletMapInstance.current) return; // Map already loaded

      const L = window.L;
      // Initialize map centered in Senegal
      const map = L.map(mapRef.current).setView([14.4974, -15.4524], 7);
      leafletMapInstance.current = map;

      // Add clean Mapbox/CartoDB Voyager or Dark tiles
      const isLightTheme = document.body.classList.contains('light-theme');
      const tileUrl = isLightTheme 
        ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

      L.tileLayer(tileUrl, {
        attribution: '© OpenStreetMap contributors, CartoDB',
        maxZoom: 18
      }).addTo(map);

      // Create Custom Pin Icons using Leaflet divIcon to style with custom colors
      pins.forEach(pin => {
        const color = getPinColor(pin.type);
        const customIcon = L.divIcon({
          className: 'custom-gps-pin',
          html: `<div style="
            width: 14px; 
            height: 14px; 
            background: ${color}; 
            border: 2px solid white; 
            border-radius: 50%;
            box-shadow: 0 0 10px ${color};
          "></div>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7]
        });

        const marker = L.marker([pin.lat, pin.lng], { icon: customIcon }).addTo(map);

        // Bind Google Maps styled popup bubble
        const popupContent = `
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; padding: 0.25rem; min-width: 160px;">
            <b style="color: #0f172a; font-size: 0.85rem; display: block; margin-bottom: 0.25rem;">${pin.name}</b>
            <span style="font-size: 0.7rem; color: #64748b; display: block; margin-bottom: 0.5rem;">📍 ${pin.address}</span>
            <button 
              onclick="window.handleOpenDetail('${pin.id}')"
              style="
                background: #10b981; 
                color: white; 
                border: none; 
                padding: 0.35rem 0.6rem; 
                font-size: 0.7rem; 
                font-weight: 700; 
                border-radius: 6px; 
                cursor: pointer;
                width: 100%;
                text-align: center;
              "
            >
              Voir détails
            </button>
          </div>
        `;
        marker.bindPopup(popupContent);
      });
    }

    return () => {
      // Cleanup map instance on component unmount
      if (leafletMapInstance.current) {
        leafletMapInstance.current.remove();
        leafletMapInstance.current = null;
      }
    };
  }, [language]);

  // Handle dynamic lightTheme changes
  useEffect(() => {
    if (!leafletMapInstance.current || !window.L) return;
    const L = window.L;

    if (activeTileLayer.current) {
      leafletMapInstance.current.removeLayer(activeTileLayer.current);
    }

    const tileUrl = lightTheme 
      ? 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

    const tiles = L.tileLayer(tileUrl, {
      attribution: '© OpenStreetMap contributors, CartoDB',
      maxZoom: 18
    }).addTo(leafletMapInstance.current);

    activeTileLayer.current = tiles;
  }, [lightTheme]);

  // Handle dynamic routing requests from Directory
  useEffect(() => {
    if (!leafletMapInstance.current || !window.L) return;
    const L = window.L;

    // Clear previous dynamic overlays
    if (activePolyline.current) {
      leafletMapInstance.current.removeLayer(activePolyline.current);
      activePolyline.current = null;
    }
    if (activeStartMarker.current) {
      leafletMapInstance.current.removeLayer(activeStartMarker.current);
      activeStartMarker.current = null;
    }

    if (routingTarget) {
      const startPoint = [14.6760, -17.4350]; // Chez nous (Dakar)
      const endPoint = [routingTarget.lat, routingTarget.lng];

      // Create start pin marker
      const startIcon = L.divIcon({
        className: 'start-gps-pin',
        html: `<div style="
          width: 16px; 
          height: 16px; 
          background: #10b981; 
          border: 2px solid white; 
          border-radius: 50%;
          box-shadow: 0 0 10px #10b981;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 850;
          font-size: 9px;
          line-height: 1;
        ">H</div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      const startMarker = L.marker(startPoint, { icon: startIcon }).addTo(leafletMapInstance.current);
      startMarker.bindPopup(`<b style="color: #0f172a;">Chez nous (Dakar)</b>`).openPopup();
      activeStartMarker.current = startMarker;

      // Draw premium green polyline path
      const polyline = L.polyline([startPoint, endPoint], {
        color: '#10b981',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8', // Dotted line
        lineJoin: 'round'
      }).addTo(leafletMapInstance.current);

      activePolyline.current = polyline;

      // Zoom map to show both locations
      leafletMapInstance.current.fitBounds(polyline.getBounds(), { padding: [80, 80] });
    }
  }, [routingTarget]);

  return (
    <div id="senegal-map-section" className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
            {language === 'FR' ? "Carte Interactive des Vergers & Entrepôts" : "Kàrtu jokkoo verger yi ak entrepôt yi"}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {language === 'FR' ? "Carte réelle OpenStreetMap. Cliquez sur un repère pour afficher l'info-bulle." : "Seetal tomb yi ci kàrt bi ngir giss details yi."}
          </p>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '800', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            {language === 'FR' ? "Champs / Vergers" : "Tool yi"}
          </span>
          <span style={{ fontSize: '0.75rem', fontWeight: '800', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            {language === 'FR' ? "Entrepôts (Froid 13°C)" : "Dencu yi (13°C)"}
          </span>
          <span style={{ fontSize: '0.75rem', fontWeight: '800', background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', padding: '0.25rem 0.6rem', borderRadius: '6px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            {language === 'FR' ? "Experts Agronomes" : "Xarala yi"}
          </span>
          {routingTarget && (
            <button 
              onClick={() => {
                setRoutingTarget(null);
                if (leafletMapInstance.current) {
                  leafletMapInstance.current.setView([14.4974, -15.4524], 7);
                }
              }}
              style={{
                fontSize: '0.75rem',
                fontWeight: '800',
                background: 'rgba(248, 113, 113, 0.15)',
                color: '#f87171',
                padding: '0.25rem 0.6rem',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Effacer itinéraire
            </button>
          )}
        </div>
      </div>

      {/* Real Interactive Leaflet Map Container */}
      <div 
        ref={mapRef} 
        style={{ 
          height: '420px', 
          width: '100%', 
          borderRadius: '16px', 
          border: '1px solid var(--surface-border)',
          zIndex: 10
        }} 
      />

      {/* Detail drawer modal when pin clicked */}
      {showDetailedModal && (
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '320px',
          height: '100%',
          background: 'var(--background)',
          borderLeft: '1px solid var(--surface-border)',
          borderRadius: '0 24px 24px 0',
          padding: '2rem 1.5rem',
          zIndex: 100,
          boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
          overflowY: 'auto',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <style>{`
            @keyframes slideIn {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
          `}</style>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <button 
              onClick={() => setShowDetailedModal(null)} 
              style={{
                alignSelf: 'flex-start',
                background: 'var(--surface-hover)',
                border: 'none',
                color: 'var(--text)',
                fontSize: '1.5rem',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              &times;
            </button>

            <span style={{
              fontSize: '0.7rem',
              fontWeight: '800',
              textTransform: 'uppercase',
              color: getPinColor(showDetailedModal.type),
              background: 'var(--primary-glow)',
              padding: '0.25rem 0.6rem',
              borderRadius: '4px',
              border: '1px solid var(--surface-border)'
            }}>
              {showDetailedModal.type}
            </span>
            
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginTop: '0.5rem', marginBottom: '0.25rem', color: 'var(--text)' }}>
              {showDetailedModal.name}
            </h3>
            
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              {showDetailedModal.address}
            </p>

            <div style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', marginBottom: '0.25rem' }}>
                  {language === 'FR' ? "Description & Activités" : "Li mu doon / Description"}
                </h5>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {showDetailedModal.desc}
                </p>
              </div>

              <div>
                <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: '800', marginBottom: '0.25rem' }}>
                  {language === 'FR' ? "Coordonnées de Contact" : "Moyen jokkoo"}
                </h5>
                <p style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text)' }}>
                  {showDetailedModal.contact}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

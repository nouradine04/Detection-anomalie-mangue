import React, { useState } from 'react';

const BookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);

const TreeIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H7M19 9H5M21 13H3M16 17H8"></path></svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="#10b981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

export default function DiseaseGuide({ language = 'FR' }) {
  const [activeTab, setActiveTab] = useState('diseases'); // 'diseases' or 'practices'
  const [selectedDisease, setSelectedDisease] = useState(null);

  const diseases = [
    {
      id: 1,
      name: "Anthracnose (Colletotrichum)",
      symptoms: "Taches noires circulaires sur les fruits (Kent, Keitt) s'étendant rapidement sous l'effet de l'humidité en saison des pluies (Hivernage).",
      remedy: "Taille de pénétration pour aérer l'arbre avant l'hivernage. Pulvérisation de décoctions de feuilles de Neem ou fongicide cuivré.",
      propagation: "Se développe lors des périodes chaudes et humides (>25°C avec pluies fréquentes). Les spores hivernent dans les débris végétaux.",
      recipe: "Faire bouillir 2 kg de feuilles fraîches de Neem dans 5L d'eau pendant 45 minutes, filtrer, diluer dans 15L d'eau claire et ajouter 50g de savon noir râpé avant pulvérisation."
    },
    {
      id: 2,
      name: "Alternariose (Alternaria)",
      symptoms: "Taches brunes entourées d'un halo jaune. Très fréquente sur la variété locale Boukodékhal et sur les jeunes pousses de manguiers.",
      remedy: "Ramasser et brûler les débris de feuilles au sol pour rompre le cycle. Application préventive d'extraits naturels de plantes.",
      propagation: "Favorisée par des alternances de rosées matinales et de fortes chaleurs sèches au cours de la journée.",
      recipe: "Macération aqueuse d'ail broyé (100g dans 1L d'eau + 2 cuillères d'huile végétale) pendant 24h. Diluer à 10% pour les jeunes feuilles sensibles."
    },
    {
      id: 3,
      name: "Pourriture noire (Aspergillus)",
      symptoms: "Ramollissement rapide du fruit avec apparition de poussière noire (spores) au niveau des blessures causées par les oiseaux ou insectes.",
      remedy: "Éviter les blessures lors de la récolte manuelle. Utiliser des paniers de cueillette doublés de toile de jute. Stocker à l'abri du soleil.",
      propagation: "Infiltration fongique opportuniste par micro-fissures de l'écorce ou blessures lors du chargement des caisses de transport.",
      recipe: "Lavage des mangues cueillies dans de l'eau tiède propre à 52°C pendant 5 minutes, suivi d'un séchage immédiat à l'ombre bien ventilée."
    },
    {
      id: 4,
      name: "Pourriture pédonculaire (Stem end Rot)",
      symptoms: "Noircissement humide qui commence autour de la tige après la cueillette. Très fréquente lors du transport longue distance (ex: Thiès vers Dakar).",
      remedy: "Couper la mangue en conservant 2 cm de pédoncule (ne pas l'arracher). Laver le pédoncule avec une solution d'eau tiède savonneuse.",
      propagation: "Fongus dormant dans le pédoncule s'activant dès que le fruit commence sa phase de maturation post-récolte.",
      recipe: "Conservez le latex naturel s'écoulant au niveau de la coupe pédonculaire sans le rayer, puis lavez à l'eau claire additionnée de cendre de bois tamisée."
    }
  ];

  const practices = [
    {
      title: "1. Densité et Plantation (Contexte Pout/Casamance)",
      icon: <TreeIcon />,
      desc: "L'alignement doit être orienté Nord-Sud pour capter au maximum la lumière du soleil. L'écartement recommandé au Sénégal est de 8m x 8m ou 10m x 10m pour permettre le passage des engins et l'aération naturelle des arbres.",
      tips: [
        "Creuser des fosses de 1m x 1m x 1m au moins 2 mois avant la plantation.",
        "Ajouter 20 kg de fumier de bovin ou cheval bien décomposé par fosse.",
        "Favoriser les variétés greffées (Kent sur greffon local de manguier de Casamance) pour une meilleure résistance racinaire."
      ]
    },
    {
      title: "2. Taille de régénération (Pré-hivernage)",
      icon: <TreeIcon />,
      desc: "La taille est indispensable pour éviter que l'arbre ne devienne un nid d'humidité et d'insectes piqueurs. Elle doit s'effectuer immédiatement après la récolte annuelle.",
      tips: [
        "Taille d'aération : Éliminer les branches intérieures croisées pour que la lumière pénètre jusqu'au tronc.",
        "Taille sanitaire : Supprimer systématiquement les rameaux malades et desséchés.",
        "Appliquer du goudron végétal ou une pâte de cendre/boue sur les coupes larges (> 3 cm) pour éviter les infections."
      ]
    },
    {
      title: "3. Irrigation et Fertilisation Biologique",
      icon: <TreeIcon />,
      desc: "En climat de Niayes ou Casamance, la gestion hydrique contrôle le déclenchement de la floraison. Une période de stress hydrique sec est nécessaire en décembre pour stimuler l'apparition des fleurs.",
      tips: [
        "Arrêter l'arrosage 1 mois avant la période présumée de floraison.",
        "Reprendre l'irrigation progressivement dès l'apparition des petits fruits de la taille d'une bille.",
        "Apporter du compost organique sous la couronne foliaire en couronne périphérique à 1m du tronc."
      ]
    }
  ];

  return (
    <div style={{ marginTop: '2rem' }}>
      
      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--surface-border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => { setActiveTab('diseases'); setSelectedDisease(null); }}
          className={`btn ${activeTab === 'diseases' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
        >
          <BookIcon />
          {language === 'FR' ? "Guide d'identification des maladies" : "Seetu jangoro yi"}
        </button>
        <button 
          onClick={() => setActiveTab('practices')}
          className={`btn ${activeTab === 'practices' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
        >
          <ShieldIcon />
          {language === 'FR' ? "Bonnes Pratiques de Plantation" : "Ndigle denc ak bay"}
        </button>
      </div>

      {activeTab === 'diseases' ? (
        <div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.75rem', fontSize: '0.95rem' }}>
            {language === 'FR' 
              ? "Cliquez sur une fiche de maladie pour afficher les recettes détaillées de préparation et les méthodes de diagnostic."
              : "Cuubal ci fice yi ngir giss tontu yu yaatu ci fajj jangoro yi."}
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {diseases.map((d, index) => (
              <div 
                key={index} 
                className="glass-card" 
                onClick={() => setSelectedDisease(d)}
                style={{ 
                  padding: '1.75rem', 
                  background: 'rgba(255, 255, 255, 0.01)', 
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text)', fontWeight: '700' }}>
                  {d.name}
                </h3>
                <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#f59e0b', fontWeight: '800', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                  Symptômes en verger
                </p>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {d.symptoms}
                </p>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700' }}>
                  {language === 'FR' ? "Voir détails & Recette →" : "Xool details →"}
                </span>
              </div>
            ))}
          </div>

          {/* Disease Detail Modal */}
          {selectedDisease && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(5, 8, 7, 0.75)',
              backdropFilter: 'blur(15px)',
              WebkitBackdropFilter: 'blur(15px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1100,
              padding: '1.5rem'
            }}>
              <div className="glass-card" style={{ 
                maxWidth: '600px', 
                width: '100%', 
                background: 'var(--background)', 
                border: '1px solid var(--surface-border)',
                padding: '2.5rem',
                position: 'relative'
              }}>
                <button 
                  onClick={() => setSelectedDisease(null)} 
                  style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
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

                <h3 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text)' }}>
                  {selectedDisease.name}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#f59e0b', fontWeight: '800', marginBottom: '0.25rem' }}>
                      Symptômes observables
                    </h5>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                      {selectedDisease.symptoms}
                    </p>
                  </div>

                  <div>
                    <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', marginBottom: '0.25rem' }}>
                      Conditions de propagation local
                    </h5>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                      {selectedDisease.propagation}
                    </p>
                  </div>

                  <div style={{ padding: '1.25rem', background: 'rgba(16, 185, 129, 0.03)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
                    <h5 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: '800', marginBottom: '0.5rem' }}>
                      Recette Bio-préparation locale (Remède)
                    </h5>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: '1.6' }}>
                      {selectedDisease.recipe}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Planting & Maintenance Practices view */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', animation: 'fadeIn 0.4s ease' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {language === 'FR' 
              ? "Recommandations techniques officielles pour l'établissement de vergers modernes et durables au Sénégal."
              : "Yoon yu mag yi ci wàllu denc, roox ak saytu mangoo."}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {practices.map((p, index) => (
              <div key={index} className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem', padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ color: 'var(--primary)', background: 'var(--primary-glow)', padding: '0.5rem', borderRadius: '8px', display: 'flex', alignItems: 'center' }}>
                    {p.icon}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text)' }}>
                    {p.title}
                  </h3>
                </div>
                
                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {p.desc}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid var(--surface-border)', paddingTop: '1rem' }}>
                  {p.tips.map((tip, tipIdx) => (
                    <div key={tipIdx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.9rem', color: 'var(--text)' }}>
                      <CheckIcon />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

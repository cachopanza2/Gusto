// Terraza Screen — Outdoor spaces gallery & explorer

function TerrazaHeader({ onNav }) {
  return (
    <div style={{
      padding: '16px 16px 12px',
      background: 'var(--bg)',
      borderBottom: '.5px solid var(--line)',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
      }}>
        <div>
          <h1 style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '-.02em',
          }}>
            Terrazas
          </h1>
          <p style={{
            margin: '4px 0 0',
            fontSize: 13,
            color: 'var(--ink-dim)',
          }}>
            Descubrí los mejores espacios al aire libre
          </p>
        </div>
        <button
          onClick={() => onNav('home')}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '.5px solid var(--line)',
            background: 'var(--panel)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink)',
            fontSize: 18,
            transition: 'all .2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--line-2)';
            e.currentTarget.style.background = 'var(--bg-2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--line)';
            e.currentTarget.style.background = 'var(--panel)';
          }}
        >
          ←
        </button>
      </div>

      {/* Search bar */}
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
      }}>
        <input
          type="text"
          placeholder="Buscar terraza..."
          style={{
            width: '100%',
            padding: '10px 12px 10px 36px',
            fontSize: 14,
            border: '.5px solid var(--line)',
            borderRadius: 'var(--radius)',
            background: 'var(--panel)',
            color: 'var(--ink)',
            fontFamily: 'inherit',
            transition: 'border-color .2s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--line-2)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--line)';
          }}
        />
        <span style={{
          position: 'absolute',
          left: 12,
          color: 'var(--ink-dim)',
          fontSize: 16,
        }}>
          🔍
        </span>
      </div>
    </div>
  );
}

function TerrazaCard({ terraza, onOpen }) {
  return (
    <article
      onClick={() => onOpen && onOpen(terraza)}
      style={{
        background: 'var(--panel)',
        border: '.5px solid var(--line)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all .2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--line-2)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--line)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Cover image */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingBottom: '75%',
        background: `linear-gradient(135deg, ${terraza.color1}, ${terraza.color2})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 48,
      }}>
        {terraza.emoji}

        {/* Rating badge */}
        <div style={{
          position: 'absolute',
          top: 10,
          right: 10,
          background: 'rgba(0,0,0,0.6)',
          color: 'white',
          padding: '4px 10px',
          borderRadius: 20,
          fontSize: 12,
          fontWeight: 600,
          backdropFilter: 'blur(8px)',
        }}>
          ⭐ {terraza.rating}
        </div>

        {/* Capacity badge */}
        <div style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          background: 'rgba(255,255,255,0.9)',
          color: 'var(--ink)',
          padding: '6px 12px',
          borderRadius: 'var(--radius)',
          fontSize: 12,
          fontWeight: 500,
        }}>
          👥 {terraza.capacity}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '14px 16px' }}>
        <h3 style={{
          margin: '0 0 6px',
          fontSize: 16,
          fontWeight: 600,
          lineHeight: 1.2,
        }}>
          {terraza.name}
        </h3>

        <p style={{
          margin: '0 0 10px',
          fontSize: 13,
          color: 'var(--ink-dim)',
          lineHeight: 1.4,
        }}>
          {terraza.description}
        </p>

        <div style={{
          display: 'flex',
          gap: 6,
          flexWrap: 'wrap',
        }}>
          {terraza.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 11,
                padding: '3px 8px',
                background: 'var(--bg-2)',
                color: 'var(--ink-dim)',
                borderRadius: 12,
                fontWeight: 500,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 12,
          paddingTop: 12,
          borderTop: '.5px solid var(--line)',
          fontSize: 12,
          color: 'var(--ink-dim)',
        }}>
          <span>📍 {terraza.neighborhood}</span>
          <span className="mono">{terraza.distanceKm} km</span>
        </div>
      </div>
    </article>
  );
}

function TerrazaGrid({ terrazas, onOpen }) {
  return (
    <div style={{
      padding: '16px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      gap: '12px',
    }}>
      {terrazas.map((terraza) => (
        <TerrazaCard key={terraza.id} terraza={terraza} onOpen={onOpen} />
      ))}
    </div>
  );
}

function TerrazaDetailModal({ terraza, onClose, onNav }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-end',
        zIndex: 50,
        animation: 'fadeIn .2s',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxHeight: '85vh',
          background: 'var(--bg)',
          borderRadius: '20px 20px 0 0',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideUp .3s cubic-bezier(.16,.1,.3,1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '.5px solid var(--line)',
        }}>
          <div style={{ fontSize: 18 }}>{terraza.emoji}</div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: 'none',
              background: 'var(--panel)',
              cursor: 'pointer',
              fontSize: 16,
            }}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '16px' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 700 }}>
            {terraza.name}
          </h2>

          <p style={{
            margin: '0 0 16px',
            fontSize: 13,
            color: 'var(--ink-dim)',
          }}>
            {terraza.description}
          </p>

          {/* Details */}
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600 }}>
              Detalles
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
            }}>
              <div style={{ padding: '10px', background: 'var(--panel)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>Capacidad</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>👥 {terraza.capacity}</div>
              </div>
              <div style={{ padding: '10px', background: 'var(--panel)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>Calificación</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>⭐ {terraza.rating}</div>
              </div>
              <div style={{ padding: '10px', background: 'var(--panel)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>Vecindario</div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{terraza.neighborhood}</div>
              </div>
              <div style={{ padding: '10px', background: 'var(--panel)', borderRadius: 'var(--radius)' }}>
                <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>Distancia</div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{terraza.distanceKm} km</div>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ margin: '0 0 10px', fontSize: 13, fontWeight: 600 }}>
              Características
            </h4>
            <div style={{
              display: 'flex',
              gap: 6,
              flexWrap: 'wrap',
            }}>
              {terraza.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 12,
                    padding: '6px 12px',
                    background: 'var(--panel)',
                    color: 'var(--ink)',
                    borderRadius: 'var(--radius)',
                    border: '.5px solid var(--line)',
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '12px 16px',
          borderTop: '.5px solid var(--line)',
          display: 'flex',
          gap: 8,
        }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: 'var(--radius)',
              border: '.5px solid var(--line)',
              background: 'var(--panel)',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Cerrar
          </button>
          <button
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: 'var(--radius)',
              border: 'none',
              background: 'var(--ink)',
              color: 'var(--bg)',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Guardar ♡
          </button>
        </div>
      </div>
    </div>
  );
}

function TerrazaScreen({ onNav }) {
  const [selectedTerraza, setSelectedTerraza] = React.useState(null);

  // Sample terraza data
  const TERRAZAS = [
    {
      id: 't1',
      name: 'Sunset en la terraza',
      emoji: '🌅',
      color1: '#FF6B6B',
      color2: '#FFA500',
      description: 'Vistas panorámicas al atardecer con música en vivo',
      capacity: '80-100',
      rating: 4.8,
      tags: ['Sunset', 'Música', 'Cócteles', 'Panorámicas'],
      neighborhood: 'La Boca',
      distanceKm: 2.3,
    },
    {
      id: 't2',
      name: 'Jardín Botánico',
      emoji: '🌿',
      color1: '#2ECC71',
      color2: '#27AE60',
      description: 'Espacio verde rodeado de plantas naturales',
      capacity: '50-60',
      rating: 4.6,
      tags: ['Naturaleza', 'Plantas', 'Relax', 'Café'],
      neighborhood: 'Palermo',
      distanceKm: 1.8,
    },
    {
      id: 't3',
      name: 'Rooftop del Centro',
      emoji: '🏙️',
      color1: '#3498DB',
      color2: '#2980B9',
      description: 'Vistas de la ciudad desde las alturas',
      capacity: '120-150',
      rating: 4.9,
      tags: ['Rooftop', 'Ciudad', 'Eventos', 'Cócteles'],
      neighborhood: 'Centro',
      distanceKm: 0.5,
    },
    {
      id: 't4',
      name: 'Terraza Vintage',
      emoji: '📚',
      color1: '#9B59B6',
      color2: '#8E44AD',
      description: 'Decoración retro con atmósfera nostálgica',
      capacity: '40-50',
      rating: 4.7,
      tags: ['Vintage', 'Nostalgia', 'Libro café', 'Ambiente'],
      neighborhood: 'San Telmo',
      distanceKm: 3.1,
    },
    {
      id: 't5',
      name: 'Pool Party Vibe',
      emoji: '🏊',
      color1: '#00BCD4',
      color2: '#009688',
      description: 'Piscina con ambiente de fiesta y relajación',
      capacity: '200+',
      rating: 4.5,
      tags: ['Piscina', 'Fiesta', 'Verano', 'Social'],
      neighborhood: 'Belgrano',
      distanceKm: 4.2,
    },
    {
      id: 't6',
      name: 'Terraza Gourmet',
      emoji: '🍴',
      color1: '#E74C3C',
      color2: '#C0392B',
      description: 'Gastronomía de alta calidad con vistas',
      capacity: '70-80',
      rating: 4.9,
      tags: ['Gourmet', 'Chef', 'Vino', 'Reserva'],
      neighborhood: 'Recoleta',
      distanceKm: 2.7,
    },
  ];

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg)',
      overflow: 'hidden',
    }}>
      <TerrazaHeader onNav={onNav} />
      <div style={{ flex: 1, overflow: 'auto' }}>
        <TerrazaGrid
          terrazas={TERRAZAS}
          onOpen={setSelectedTerraza}
        />
      </div>

      {/* Detail Modal */}
      {selectedTerraza && (
        <TerrazaDetailModal
          terraza={selectedTerraza}
          onClose={() => setSelectedTerraza(null)}
          onNav={onNav}
        />
      )}

      {/* Bottom Nav */}
      <window.BottomNav screen="terraza" onNav={onNav} />
    </div>
  );
}

window.TerrazaScreen = TerrazaScreen;

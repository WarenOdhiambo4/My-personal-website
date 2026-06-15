// components/Hero.js
export default function Hero({ config = {} }) {
  const imageUrl = config.profile_image_url || '';
  const availability = config.availability || 'Accepting new projects';
  const calendly = config.calendly_url || '#';

  return (
    <section style={{
      background: 'var(--blue)',
      padding: '80px 32px 72px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative dot grid */}
      <svg style={{
        position: 'absolute', right: 0, top: 0,
        opacity: 0.055, pointerEvents: 'none',
        width: 320, height: '100%',
      }} aria-hidden="true">
        {Array.from({ length: 12 }, (_, col) =>
          Array.from({ length: 20 }, (_, row) => (
            <circle key={`${col}-${row}`}
              cx={col * 36 + 18} cy={row * 36 + 18} r={2.5}
              fill="#F07823" />
          ))
        )}
      </svg>

      {/* Orange vertical accent */}
      <div style={{
        position: 'absolute', left: 32, top: 0,
        width: 3, height: '100%',
        background: 'linear-gradient(to bottom, var(--orange), transparent)',
        opacity: 0.6,
      }} />

      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: imageUrl ? '1fr 340px' : '1fr',
        gap: 64, alignItems: 'center',
        position: 'relative', zIndex: 1,
      }}>
        {/* Left — copy */}
        <div>
          {/* Availability chip */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(26,125,82,0.18)',
            border: '1px solid rgba(26,125,82,0.45)',
            borderRadius: 20, padding: '5px 14px', marginBottom: 24,
          }}>
            <div style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#52d17c',
              boxShadow: '0 0 0 2px rgba(82,209,124,0.35)',
            }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#52d17c', letterSpacing: '0.08em' }}>
              {availability}
            </span>
          </div>

          {/* Headline — exact from blueprint */}
          <h1 style={{
            fontSize: 'clamp(28px, 4.5vw, 52px)',
            fontWeight: 900,
            color: '#fff',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: 20,
          }}>
            I Build Operational Infrastructure<br />
            <span style={{ color: 'var(--orange)' }}>for Businesses That Have</span><br />
            Outgrown Their Spreadsheets
          </h1>

          {/* Three pipeline stages */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
            {[
              { label: 'Structure', fill: false },
              { label: '→', fill: false, isArrow: true },
              { label: 'Automate', fill: true },
              { label: '→', fill: false, isArrow: true },
              { label: 'Illuminate', fill: false },
            ].map((item, i) => item.isArrow ? (
              <span key={i} style={{ color: 'rgba(255,255,255,0.35)', fontSize: 16, fontWeight: 600 }}>→</span>
            ) : (
              <span key={i} style={{
                fontSize: 13, fontWeight: 700,
                padding: '6px 18px', borderRadius: 20,
                background: item.fill ? 'var(--orange)' : 'transparent',
                border: item.fill ? 'none' : '1.5px solid rgba(240,120,35,0.5)',
                color: item.fill ? '#fff' : 'var(--orange)',
              }}>{item.label}</span>
            ))}
          </div>

          {/* Sub-statement */}
          <p style={{
            fontSize: 16, color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.75, maxWidth: 560, marginBottom: 36,
          }}>
            The founder stops being the system. The business starts running on one.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href={calendly} target="_blank" rel="noopener noreferrer"
              style={{
                background: 'var(--orange)', color: '#fff',
                fontWeight: 800, fontSize: 14, padding: '14px 28px',
                borderRadius: 'var(--radius)', letterSpacing: '0.05em',
                textTransform: 'uppercase',
                transition: 'background 0.15s, transform 0.15s',
                display: 'inline-block',
              }}
              onMouseEnter={e => { e.target.style.background = 'var(--orange-2)'; e.target.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.target.style.background = 'var(--orange)'; e.target.style.transform = 'none'; }}
            >
              Book Free Audit →
            </a>
            <a href="#work"
              style={{
                border: '1.5px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.7)',
                fontWeight: 700, fontSize: 14, padding: '14px 28px',
                borderRadius: 'var(--radius)',
                transition: 'border-color 0.15s, color 0.15s',
                display: 'inline-block',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--orange)'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
            >
              See Case Studies
            </a>
          </div>

          {/* Proof micro line */}
          <div style={{
            marginTop: 40, display: 'flex', alignItems: 'center', gap: 14,
            flexWrap: 'wrap',
          }}>
            {[
              '3-day reconciliation → automated daily report',
              'Paroha Investment Limited',
              'Nairobi · Remote · Global',
            ].map((t, i) => (
              <span key={i} style={{
                fontSize: 11, fontWeight: 700,
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>
                {i > 0 && <span style={{ marginRight: 14, opacity: 0.3 }}>·</span>}
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right — profile image */}
        {imageUrl && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative' }}>
              {/* Decorative rings */}
              {[1, 2, 3].map(r => (
                <div key={r} style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 280 + r * 60, height: 280 + r * 60,
                  borderRadius: '50%',
                  border: '1px solid rgba(240,120,35,0.08)',
                }} />
              ))}
              <img
                src={imageUrl}
                alt="Waren Odhiambo — Operational Infrastructure Builder"
                style={{
                  width: 260, height: 260,
                  borderRadius: '50%',
                  border: '3px solid var(--orange)',
                  objectFit: 'cover',
                  position: 'relative', zIndex: 1,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

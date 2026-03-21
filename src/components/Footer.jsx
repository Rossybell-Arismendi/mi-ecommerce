import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'

function Footer() {
  return (
    <footer style={{
      background: '#1a1e1e',
      color: '#b0bec5',
      padding: '56px 40px 32px',
      marginTop: '80px',
    }}>
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr',
        gap: '48px', marginBottom: '48px'
      }}>

        {/* Columna 1 — Marca y descripción */}
        <div>
          <h3 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '28px', fontWeight: '400',
            color: '#8aaab8', letterSpacing: '3px', marginBottom: '16px'
          }}>Rosée</h3>
          <p style={{ fontSize: '14px', lineHeight: '1.9', color: '#7a8a8a', maxWidth: '300px' }}>
            Somos una tienda de lencería fina dedicada a celebrar la feminidad en todas sus formas. Cada prenda está pensada para hacer sentir a la mujer elegante, segura y única. Porque la belleza empieza desde adentro.
          </p>
        </div>

        {/* Columna 2 — Contacto */}
        <div>
          <h4 style={{
            fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
            color: '#8aaab8', marginBottom: '20px'
          }}>Contacto</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', color: '#7a8a8a' }}>
            <span>+54 261 000-0000</span>
            <span>contacto@rosee.com</span>
            <span>Mendoza, Argentina</span>
            <div style={{ width: '100%', height: '1px', background: '#2d3535', margin: '4px 0' }} />
            <Link to="/about" style={{
              color: '#8aaab8', textDecoration: 'none', fontSize: '13px',
              letterSpacing: '1px'
            }}>Acerca de nosotras</Link>
          </div>
        </div>

        {/* Columna 3 — Redes sociales */}
        <div>
          <h4 style={{
            fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
            color: '#8aaab8', marginBottom: '20px'
          }}>Seguinos</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { icon: <FaFacebookF />, label: 'Facebook',  url: 'https://facebook.com' },
              { icon: <FaInstagram />, label: 'Instagram', url: 'https://instagram.com' },
              { icon: <FaTwitter />,   label: 'Twitter',   url: 'https://twitter.com' },
            ].map(({ icon, label, url }) => (
              <a key={label} href={url} target="_blank" rel="noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                color: '#7a8a8a', textDecoration: 'none', fontSize: '14px',
                transition: 'color 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#8aaab8'}
                onMouseLeave={e => e.currentTarget.style.color = '#7a8a8a'}
              >
                <span style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  border: '1px solid #3d4f4f', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: '14px'
                }}>{icon}</span>
                {label}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Línea divisora */}
      <div style={{ width: '100%', height: '1px', background: '#2d3535', marginBottom: '24px' }} />

      {/* Copyright */}
      <div style={{
        maxWidth: '1100px', margin: '0 auto',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: '12px', color: '#4a5a5a', letterSpacing: '1px'
      }}>
        <span>© 2026 Rosée. Todos los derechos reservados.</span>
        <span style={{ color: '#3d4f4f' }}>Hecho con Amor</span>
      </div>
    </footer>
  )
}

export default Footer

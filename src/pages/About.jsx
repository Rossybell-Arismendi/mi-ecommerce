function About() {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1e1e 0%, #3d4f4f 100%)',
        color: 'white', textAlign: 'center', padding: '80px 24px',
      }}>
        <p style={{ fontSize: '11px', letterSpacing: '4px', textTransform: 'uppercase', color: '#8aaab8', marginBottom: '16px' }}>
          Nuestra historia
        </p>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '52px', fontWeight: '300', marginBottom: '16px'
        }}>
          Rosée
        </h1>
        <p style={{ fontSize: '16px', color: '#b0bec5', maxWidth: '500px', margin: '0 auto', fontWeight: '300' }}>
          Nació de la pasión por la elegancia femenina y el deseo de crear prendas que hagan sentir especial a cada mujer.
        </p>
      </div>

      {/* Contenido */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '64px 32px' }}>

        {/* Misión */}
        <div style={{ marginBottom: '56px' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: '400', marginBottom: '12px' }}>
            Nuestra misión
          </h2>
          <div style={{ width: '40px', height: '2px', background: '#8aaab8', marginBottom: '20px' }} />
          <p style={{ color: '#6b7a7a', lineHeight: '1.9', fontSize: '15px' }}>
            Conectar a cada mujer con prendas que celebren su feminidad. Creemos que la lencería no es solo ropa interior — es una forma de expresión, confianza y amor propio.
          </p>
        </div>

        <div style={{ width: '100%', height: '1px', background: '#eef0f0', marginBottom: '56px' }} />

        {/* Valores */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '32px', marginBottom: '56px' }}>
          {[
            { title: 'Elegancia', desc: 'Cada prenda diseñada con atención al detalle y materiales premium.' },
            { title: 'Confianza', desc: 'Prendas que realzan tu figura y te hacen sentir única.' },
            { title: 'Calidad', desc: 'Selección cuidadosa de telas suaves, duraderas y confortables.' },
          ].map(({ title, desc }) => (
            <div key={title}>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: '400', marginBottom: '8px', color: '#1a1e1e' }}>{title}</h3>
              <div style={{ width: '24px', height: '1px', background: '#8aaab8', marginBottom: '12px' }} />
              <p style={{ color: '#6b7a7a', fontSize: '14px', lineHeight: '1.7' }}>{desc}</p>
            </div>
          ))}
        </div>

        <div style={{ width: '100%', height: '1px', background: '#eef0f0', marginBottom: '56px' }} />

        {/* Foto con frase */}
        <div style={{ marginBottom: '56px', position: 'relative', borderRadius: '4px', overflow: 'hidden' }}>
          <img
            src="https://i.pinimg.com/474x/51/0d/a9/510da94ec0a6fce31d56f97575cde46a--lingerie-sets-sexy-lingerie.jpg"
            alt="Rosée"
            style={{ width: '100%', height: '500px', objectFit: 'contain', display: 'block', background: '#1a1e1e' }}
          />
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(26,30,30,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', padding: '32px', textAlign: 'center'
          }}>
            <p style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '28px', fontWeight: '300',
              color: 'white', fontStyle: 'italic',
              letterSpacing: '1px', lineHeight: '1.6',
              maxWidth: '500px'
            }}>
              "La elegancia es la única belleza que nunca se desvanece"
            </p>
            <div style={{ width: '40px', height: '1px', background: '#8aaab8', margin: '20px auto' }} />
            <span style={{ color: '#8aaab8', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>
              Rosée Lingerie
            </span>
          </div>
        </div>

        
        

      </div>
    </div>
  )
}

export default About
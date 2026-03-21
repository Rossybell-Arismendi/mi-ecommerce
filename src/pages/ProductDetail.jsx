import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getProductById } from '../services/productService'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProductById(id)
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '40px' }}>Cargando producto...</h2>
  if (!product) return <h2 style={{ textAlign: 'center', marginTop: '40px' }}>Producto no encontrado</h2>

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '24px' }}>

      {/* Botón atras*/}
      <button
        onClick={() => navigate('/')}
        style={{
          marginBottom: '24px', padding: '8px 16px',
          background: '#222', color: 'white',
          border: 'none', borderRadius: '4px', cursor: 'pointer'
        }}>
        ← Volver
      </button>

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>

        {/* Imagen */}
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '300px', height: '300px', objectFit: 'cover', borderRadius: '8px' }}
        />

        {/* Info */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          <span style={{
            background: '#f0f0f0', padding: '4px 10px',
            borderRadius: '20px', fontSize: '12px', color: '#666'
          }}>
            {product.category}
          </span>

          <h1 style={{ margin: '12px 0 8px' }}>{product.name}</h1>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#222', margin: '0 0 16px' }}>
            ${product.price}
          </p>
          <p style={{ color: '#555', lineHeight: '1.7', marginBottom: '24px' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button style={{
              padding: '12px 24px', background: '#222', color: 'white',
              border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '15px'
            }}>
              🛒 Agregar al carrito
            </button>
            <button style={{
              padding: '12px 24px', background: '#4CAF50', color: 'white',
              border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '15px'
            }}>
              Comprar ahora
            </button>
          </div>
        </div>
      </div>

      {/* Descripción  */}
      <div style={{
        marginTop: '40px', padding: '24px',
        background: '#f9f9f9', borderRadius: '8px'
      }}>
        <h2> Detalle</h2>
        <p style={{ color: '#555', lineHeight: '1.8' }}>{product.description}</p>
      </div>

    </div>
  )
}

export default ProductDetail
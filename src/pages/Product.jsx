import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useCart } from '../context/CartContext'
import { ShoppingBag, ArrowLeft } from 'lucide-react'

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function getProduct() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
      setProduct(data)
      setLoading(false)
    }
    getProduct()
  }, [id])

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: '#0e0e0e', color: '#555' }}>
      Loading...
    </div>
  )

  if (!product) return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: '#0e0e0e', color: '#555' }}>
      Product not found.
    </div>
  )

  return (
    <div style={{ backgroundColor: '#0e0e0e', minHeight: '100vh', color: '#f5f0eb', paddingTop: '80px' }}>
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-xs uppercase tracking-widest mb-12 transition-opacity hover:opacity-60"
          style={{ color: '#a89b8c' }}>
          <ArrowLeft size={14} />
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Image */}
          <div className="overflow-hidden" style={{ aspectRatio: '1/1', backgroundColor: '#1a1a1a' }}>
            <img
              src={product.image_url || 'https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?w=400'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <p className="uppercase tracking-widest text-xs mb-3" style={{ color: '#9b59b6' }}>
              {product.brand}
            </p>
            <h1 className="mb-6" style={{ fontFamily: "'GFS Didot', serif", fontSize: '2.2rem', lineHeight: 1.2, color: '#f5f0eb' }}>
              {product.name}
            </h1>

            <p className="text-2xl mb-8" style={{ color: '#C9922A' }}>
              {product.retail_price > 0
                ? `KES ${product.retail_price.toLocaleString()}`
                : 'Price on request'}
            </p>

            <div className="mb-8 text-sm" style={{ color: '#a89b8c', lineHeight: 1.9, borderTop: '1px solid #222', paddingTop: '1.5rem' }}>
              <p className="mb-2">🚚 <span style={{ color: '#f5f0eb' }}>Delivery across Nairobi</span> via bike courier</p>
              <p className="mb-2">💳 <span style={{ color: '#f5f0eb' }}>Pay via M-Pesa</span> on checkout</p>
              <p>✓ <span style={{ color: '#f5f0eb' }}>Authentic fragrance</span> guaranteed</p>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:opacity-80"
              style={{
                backgroundColor: added ? '#2d8a4e' : '#9b59b6',
                color: '#fff',
              }}>
              <ShoppingBag size={16} />
              {added ? 'Added to Cart!' : 'Add to Cart'}
            </button>

            
            <a
              href={`https://wa.me/254795472483?text=Hi, I'm interested in ${product.name} by ${product.brand}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 py-4 text-sm uppercase tracking-widest mt-3 transition-all duration-300 hover:opacity-80"
              style={{ border: '1px solid #C9922A', color: '#C9922A' }}>
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
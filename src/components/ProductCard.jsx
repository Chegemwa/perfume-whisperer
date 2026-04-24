import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div className="group cursor-pointer" style={{ backgroundColor: '#1a1a1a' }}>
      <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden" style={{ aspectRatio: '1/1' }}>
          <img
            src={product.image_url || 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400'}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9b59b6' }}>{product.brand}</p>
          <h3 className="text-sm mb-2" style={{ fontFamily: "'GFS Didot', serif", color: '#f5f0eb' }}>{product.name}</h3>
          <p className="text-sm font-medium" style={{ color: '#C9922A' }}>
            {product.retail_price > 0 ? `KES ${product.retail_price.toLocaleString()}` : 'Price on request'}
          </p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <button
          onClick={() => addToCart(product)}
          className="w-full py-2 text-xs uppercase tracking-widest transition-all duration-300 hover:opacity-80"
          style={{ border: '1px solid #C9922A', color: '#C9922A' }}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
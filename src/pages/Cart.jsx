import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Trash2 } from 'lucide-react'

export default function Cart() {
  const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart()

  if (cartItems.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6"
      style={{ backgroundColor: '#0e0e0e', color: '#f5f0eb', paddingTop: '80px' }}>
      <p style={{ fontFamily: "'GFS Didot', serif", fontSize: '1.8rem' }}>Your cart is empty</p>
      <Link to="/shop"
        className="px-10 py-4 text-xs uppercase tracking-widest transition-opacity hover:opacity-70"
        style={{ border: '1px solid #9b59b6', color: '#9b59b6' }}>
        Browse Fragrances
      </Link>
    </div>
  )

  return (
    <div style={{ backgroundColor: '#0e0e0e', minHeight: '100vh', color: '#f5f0eb', paddingTop: '80px' }}>
      <div className="max-w-4xl mx-auto px-6 py-12">

        <h1 className="mb-12" style={{ fontFamily: "'GFS Didot', serif", fontSize: '2rem' }}>
          Your Cart
        </h1>

        {/* Items */}
        <div className="flex flex-col gap-4 mb-12">
          {cartItems.map(item => (
            <div key={item.id} className="flex gap-4 p-4 items-center"
              style={{ backgroundColor: '#1a1a1a', border: '1px solid #222' }}>

              {/* Image */}
              <img
                src={item.image_url || 'https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?w=400'}
                alt={item.name}
                className="object-cover shrink-0"
                style={{ width: '80px', height: '80px' }}
              />

              {/* Info */}
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#9b59b6' }}>{item.brand}</p>
                <p className="text-sm mb-1" style={{ fontFamily: "'GFS Didot', serif" }}>{item.name}</p>
                <p className="text-sm" style={{ color: '#C9922A' }}>
                  KES {item.retail_price.toLocaleString()}
                </p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center transition-opacity hover:opacity-60"
                  style={{ border: '1px solid #333', color: '#f5f0eb' }}>
                  −
                </button>
                <span className="text-sm w-4 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center transition-opacity hover:opacity-60"
                  style={{ border: '1px solid #333', color: '#f5f0eb' }}>
                  +
                </button>
              </div>

              {/* Subtotal */}
              <p className="text-sm w-24 text-right" style={{ color: '#f5f0eb' }}>
                KES {(item.retail_price * item.quantity).toLocaleString()}
              </p>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="ml-2 transition-opacity hover:opacity-60"
                style={{ color: '#555' }}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="p-6 mb-6" style={{ backgroundColor: '#1a1a1a', border: '1px solid #222' }}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm uppercase tracking-widest" style={{ color: '#a89b8c' }}>Subtotal</span>
            <span className="text-sm" style={{ color: '#f5f0eb' }}>KES {cartTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm uppercase tracking-widest" style={{ color: '#a89b8c' }}>Delivery</span>
            <span className="text-sm" style={{ color: '#f5f0eb' }}>Calculated at checkout</span>
          </div>
          <div className="flex justify-between items-center pt-4" style={{ borderTop: '1px solid #333' }}>
            <span className="uppercase tracking-widest text-sm">Total</span>
            <span style={{ fontFamily: "'GFS Didot', serif", fontSize: '1.4rem', color: '#C9922A' }}>
              KES {cartTotal.toLocaleString()}
            </span>
          </div>
        </div>

        <Link to="/checkout"
          className="block w-full py-4 text-center text-sm uppercase tracking-widest transition-opacity hover:opacity-80"
          style={{ backgroundColor: '#9b59b6', color: '#fff' }}>
          Proceed to Checkout
        </Link>

        <Link to="/shop"
          className="block w-full py-4 text-center text-xs uppercase tracking-widest mt-3 transition-opacity hover:opacity-60"
          style={{ color: '#a89b8c' }}>
          Continue Shopping
        </Link>

      </div>
    </div>
  )
}
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import Logo from './Logo'

export default function Navbar() {
  const { cartCount } = useCart()

  return (
    <nav style={{ backgroundColor: '#1a1a1a' }} className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        <Link to="/">
          <Logo />
        </Link>

        <div className="flex items-center gap-8">
          <Link 
            to="/" 
            className="text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
            style={{ color: '#C9922A' }}
          >
            Home
          </Link>
          <Link 
            to="/shop" 
            className="text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
            style={{ color: '#C9922A' }}
          >
            Shop
          </Link>
          <Link to="/cart" className="relative">
            <ShoppingBag size={22} style={{ color: '#C9922A' }} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-xs w-5 h-5 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: '#9b59b6' }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  )
}
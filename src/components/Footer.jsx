import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0a0a0a', borderTop: '1px solid #1f1f1f', color: '#a89b8c' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-sm" style={{ lineHeight: 1.9 }}>
              Authentic Arabic and international fragrances, delivered across Nairobi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-6" style={{ color: '#9b59b6' }}>
              Quick Links
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <Link to="/" className="transition-opacity hover:opacity-60">Home</Link>
              <Link to="/shop" className="transition-opacity hover:opacity-60">Shop</Link>
              <Link to="/cart" className="transition-opacity hover:opacity-60">Cart</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-6" style={{ color: '#9b59b6' }}>
              Get In Touch
            </p>
            <div className="flex flex-col gap-3 text-sm">
              
              <a href="https://wa.me/254795472483"
                target="_blank"
                rel="noreferrer"
                className="transition-opacity hover:opacity-60">
                WhatsApp Us
              </a>
              
            </div>
            <p className="text-xs uppercase tracking-widest mb-4 mt-8" style={{ color: '#9b59b6' }}>
              Follow Us
            </p>
            <div className="flex flex-col gap-3 text-sm">
    
           <a  href="https://www.tiktok.com/@theperfume_whisperer"
              target="_blank"
              rel="noreferrer"
              className="transition-opacity hover:opacity-60">
              TikTok — @theperfume_whisperer
            </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
          style={{ borderTop: '1px solid #1f1f1f' }}>
          <p>© {new Date().getFullYear()} The Perfume Whisperer. All rights reserved.</p>
          <p>Built by <span style={{ color: '#9b59b6' }}>Vincera</span></p>
        </div>

      </div>
    </footer>
  )
}
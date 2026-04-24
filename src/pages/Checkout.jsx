import { Link } from 'react-router-dom'

export default function OrderConfirmation() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6"
      style={{ backgroundColor: '#0e0e0e', color: '#f5f0eb', paddingTop: '80px' }}>

      <div className="mb-6 text-5xl">✓</div>

      <h1 className="mb-4" style={{ fontFamily: "'GFS Didot', serif", fontSize: '2rem', color: '#C9922A' }}>
        Order Placed!
      </h1>

      <p className="mb-2 max-w-md text-sm" style={{ color: '#a89b8c', lineHeight: 1.9 }}>
        Thank you for your order. We have received your M-Pesa payment and will confirm your order shortly via WhatsApp.
      </p>
      <p className="mb-10 text-sm" style={{ color: '#a89b8c' }}>
        Delivery across Nairobi within 24 hours.
      </p>

      <Link to="/shop"
        className="px-10 py-4 text-xs uppercase tracking-widest transition-opacity hover:opacity-70"
        style={{ border: '1px solid #9b59b6', color: '#9b59b6' }}>
        Continue Shopping
      </Link>
    </div>
  )
}
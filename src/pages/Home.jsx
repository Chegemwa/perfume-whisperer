import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

function useFadeIn(ref, deps = []) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    const elements = ref.current?.querySelectorAll('.fade-up, .fade-in')
    elements?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, deps)
}

export default function Home() {
  const [featured, setFeatured] = useState([])
  const featuredRef = useRef(null)
  const storyRef = useRef(null)

  useFadeIn(featuredRef, [featured])
  useFadeIn(storyRef, [])

  useEffect(() => {
    async function getFeatured() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .gt('retail_price', 0)
        .limit(8)
      setFeatured(data || [])
    }
    getFeatured()
  }, [])

  return (
    <div style={{ backgroundColor: '#0e0e0e', minHeight: '100vh', color: '#f5f0eb' }}>

      {/* Hero */}
      <div className="relative flex items-center"
        style={{ minHeight: '100vh', overflow: 'hidden', background: 'linear-gradient(135deg, #0e0e0e 0%, #1a0e2e 50%, #0e0e0e 100%)' }}>

        <div className="max-w-6xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12"
          style={{ paddingTop: '80px' }}>

          {/* Left — Text */}
          <div>
            <p className="uppercase tracking-widest text-xs mb-6"
              style={{ color: '#9b59b6', animation: 'fadeUp 0.8s ease 0.2s both' }}>
              Nairobi's Finest Fragrance Store
            </p>
            <h1 className="mb-6" style={{
              fontFamily: "'GFS Didot', serif",
              fontSize: 'clamp(2.8rem, 5vw, 5rem)',
              lineHeight: 1.1,
              background: 'linear-gradient(135deg, #9b59b6 30%, #C9922A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'fadeUp 0.9s ease 0.4s both'
            }}>
              Wear a Scent,<br />Tell a Story
            </h1>
            <p className="mb-10 max-w-md text-base"
              style={{ color: '#a89b8c', lineHeight: 1.9, animation: 'fadeUp 0.9s ease 0.6s both' }}>
              Authentic Arabic and international fragrances, delivered to your door across Nairobi.
            </p>
            <div style={{ animation: 'fadeUp 0.9s ease 0.8s both' }}>
              <Link to="/shop"
                className="inline-block px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:opacity-80"
                style={{ border: '1px solid #C9922A', color: '#C9922A', fontFamily: "'GFS Didot', serif" }}>
                Shop Now
              </Link>
            </div>
          </div>

          {/* Right — Image */}
          <div className="hidden md:flex items-center justify-center h-full"
            style={{ animation: 'fadeIn 1.2s ease 0.5s both' }}>
            <img
              src="https://images.pexels.com/photos/28647436/pexels-photo-28647436.jpeg?w=800"
              alt="Luxury perfume"
              style={{ maxHeight: '85vh', width: '100%', objectFit: 'cover', objectPosition: 'center' }}
            />
          </div>

        </div>
      </div>

      {/* Featured Products */}
      <div ref={featuredRef} className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-xs mb-3 fade-up" style={{ color: '#9b59b6' }}>
            Handpicked For You
          </p>
          <h2 className="fade-up" style={{ fontFamily: "'GFS Didot', serif", fontSize: '2rem', color: '#f5f0eb', transitionDelay: '0.1s' }}>
            Featured Fragrances
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {featured.map((product, i) => (
            <div key={product.id} className="fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-16 fade-up">
          <Link to="/shop"
            className="inline-block px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:opacity-80"
            style={{ backgroundColor: '#9b59b6', color: '#f5f0eb', fontFamily: "'GFS Didot', serif" }}>
            View All Fragrances
          </Link>
        </div>
      </div>

      {/* Brand Story */}
      <div ref={storyRef} className="py-24 text-center px-6" style={{ backgroundColor: '#131313' }}>
        <p className="uppercase tracking-widest text-xs mb-4 fade-up" style={{ color: '#9b59b6' }}>
          Our Story
        </p>
        <h2 className="mb-6 fade-up" style={{ fontFamily: "'GFS Didot', serif", fontSize: '2rem', color: '#f5f0eb', transitionDelay: '0.1s' }}>
          The Art of Scent
        </h2>
        <p className="max-w-xl mx-auto text-base mb-10 fade-up" style={{ color: '#a89b8c', lineHeight: 1.9, transitionDelay: '0.2s' }}>
          At The Perfume Whisperer, we believe every fragrance tells a story.
          We source authentic Arabic and international perfumes so you can find
          your signature scent without leaving Nairobi.
        </p>
        <div className="fade-up" style={{ transitionDelay: '0.3s' }}>
          <a href="https://wa.me/254795472483" target="_blank" rel="noreferrer"
            className="inline-block px-10 py-4 text-sm uppercase tracking-widest transition-all duration-300 hover:opacity-80"
            style={{ border: '1px solid #9b59b6', color: '#9b59b6', fontFamily: "'GFS Didot', serif" }}>
            Chat With Us on WhatsApp
          </a>
        </div>
      </div>

    </div>
  )
}
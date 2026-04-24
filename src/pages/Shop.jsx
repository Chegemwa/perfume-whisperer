import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const BRANDS = [
  'All', 'Lattafa', 'Paris Corner', 'Maison Alhambra', 'Afnan',
  'Fragrance World', 'Khadlaj', 'Ahmed Al Maghribi', 'Rayhaan',
  'Arabiyat', 'Niche Emarati', 'Athoor Al Alam', 'Rave', 'Maison Asrar'
]

export default function Shop() {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [activeBrand, setActiveBrand] = useState('All')
  const [priceRange, setPriceRange] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getProducts() {
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('brand', { ascending: true })
      setProducts(data || [])
      setFiltered(data || [])
      setLoading(false)
    }
    getProducts()
  }, [])

  useEffect(() => {
    let result = [...products]

    if (activeBrand !== 'All') {
      result = result.filter(p => p.brand === activeBrand)
    }

    if (priceRange === 'under2500') {
      result = result.filter(p => p.retail_price > 0 && p.retail_price < 2500)
    } else if (priceRange === '2500to4000') {
      result = result.filter(p => p.retail_price >= 2500 && p.retail_price <= 4000)
    } else if (priceRange === 'above4000') {
      result = result.filter(p => p.retail_price > 4000)
    }

    if (search.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
      )
    }

    setFiltered(result)
  }, [activeBrand, priceRange, search, products])

  return (
    <div style={{ backgroundColor: '#0e0e0e', minHeight: '100vh', color: '#f5f0eb', paddingTop: '80px' }}>

      {/* Header */}
      <div className="text-center py-16 px-6" style={{ borderBottom: '1px solid #222' }}>
        <p className="uppercase tracking-widest text-xs mb-3" style={{ color: '#9b59b6' }}>Our Collection</p>
        <h1 style={{ fontFamily: "'GFS Didot', serif", fontSize: '2.5rem', color: '#f5f0eb' }}>
          All Fragrances
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Search */}
        <input
          type="text"
          placeholder="Search by name or brand..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full mb-8 px-4 py-3 text-sm outline-none"
          style={{
            backgroundColor: '#1a1a1a',
            border: '1px solid #333',
            color: '#f5f0eb',
          }}
        />

        {/* Brand Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {BRANDS.map(brand => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className="px-4 py-2 text-xs uppercase tracking-widest transition-all duration-200"
              style={{
                backgroundColor: activeBrand === brand ? '#9b59b6' : '#1a1a1a',
                color: activeBrand === brand ? '#fff' : '#a89b8c',
                border: '1px solid',
                borderColor: activeBrand === brand ? '#9b59b6' : '#333',
              }}>
              {brand}
            </button>
          ))}
        </div>

        {/* Price Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {[
            { label: 'All Prices', value: 'All' },
            { label: 'Under KES 2,500', value: 'under2500' },
            { label: 'KES 2,500 – 4,000', value: '2500to4000' },
            { label: 'Above KES 4,000', value: 'above4000' },
          ].map(option => (
            <button
              key={option.value}
              onClick={() => setPriceRange(option.value)}
              className="px-4 py-2 text-xs uppercase tracking-widest transition-all duration-200"
              style={{
                backgroundColor: priceRange === option.value ? '#C9922A' : '#1a1a1a',
                color: priceRange === option.value ? '#fff' : '#a89b8c',
                border: '1px solid',
                borderColor: priceRange === option.value ? '#C9922A' : '#333',
              }}>
              {option.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-xs uppercase tracking-widest mb-8" style={{ color: '#555' }}>
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'} found
        </p>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-24" style={{ color: '#555' }}>Loading fragrances...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24" style={{ color: '#555' }}>No fragrances found.</div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
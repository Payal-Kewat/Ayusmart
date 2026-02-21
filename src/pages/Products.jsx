import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import './Products.css'

export default function Products() {
  const [searchParams] = useSearchParams()
  const initialCat = searchParams.get('cat') || 'All'
  const [category, setCategory] = useState(initialCat)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  useEffect(() => {
    const cat = searchParams.get('cat') || 'All'
    setCategory(cat)
  }, [searchParams])
  const filtered = useMemo(() => {
    let list = products.filter(p => {
      const matchCat = category === 'All' || p.category === category
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [category, search, sort])

  return (
    <div className="products-page section">
      <div className="container">
        <div className="products-header">
          <h1>Our Products</h1>
          <p>Explore traditional Ayurvedic remedies for modern wellness</p>
        </div>

        <div className="products-toolbar">
          <div className="search-wrap">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filters">
            <div className="filter-group">
              <label>Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label>Sort</label>
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="category-pills">
          {categories.map(c => (
            <button
              key={c}
              type="button"
              className={`pill ${category === c ? 'pill--active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="no-results">No products match your filters. Try a different category or search.</p>
        ) : (
          <div className="products-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

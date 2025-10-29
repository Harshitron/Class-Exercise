import './App.css'
import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'https://fakestoreapi.com/products'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    const fetchProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await axios.get(API_URL)
        if (mounted) setProducts(res.data || [])
      } catch (err) {
        if (mounted) setError(err?.message || 'Failed to load products')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchProducts()
    return () => {
      mounted = false
    }
  }, [])

  const retry = () => {
    setError(null)
    setLoading(true)
    axios
      .get(API_URL)
      .then((res) => setProducts(res.data || []))
      .catch((err) => setError(err?.message || 'Failed to load products'))
      .finally(() => setLoading(false))
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Task 5</h1>
        <p className="text-sm text-gray-600 mb-4">Fetching products from Fake Store API with basic error handling.</p>

        {loading && <div className="p-4 bg-white rounded shadow">Loading…</div>}

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded mb-4">
            <div className="text-red-700 font-medium">{String(error)}</div>
            <button onClick={retry} className="mt-3 px-3 py-1 bg-red-600 text-white rounded">Retry</button>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.length === 0 ? (
              <div className="p-4 text-gray-600">No products found.</div>
            ) : (
              products.map((p) => (
                <div key={p.id} className="flex gap-3 items-center bg-white p-3 rounded shadow">
                  <img src={p.image} alt={p.title} className="w-16 h-16 object-contain" />
                  <div>
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm text-gray-600">${p.price}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App

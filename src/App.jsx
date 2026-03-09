import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import './index.css'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

function App() {
    const [cart, setCart] = useState([])
    const [isCartOpen, setIsCartOpen] = useState(false)

    const addToCart = (product) => {
        setCart(prev => [...prev, product])
    }

    const removeFromCart = (indexToRemove) => {
        setCart(prev => prev.filter((_, index) => index !== indexToRemove))
    }

    return (
        <Router>
            <div className="app-container">
                <header className="app-header">
                    <div className="nav-container nav-flex">
                        <Link to="/" className="site-logo">
                            🛒 Shopify Demo Store
                        </Link>
                        <div className="cart-wrapper">
                            <button className="cart-toggle" onClick={() => setIsCartOpen(!isCartOpen)}>
                                🛍️ Cart <span className="cart-badge">{cart.length}</span>
                            </button>
                            {isCartOpen && (
                                <div className="cart-dropdown">
                                    <h3>Your Cart</h3>
                                    {cart.length === 0 ? (
                                        <p className="empty-cart">Cart is empty</p>
                                    ) : (
                                        <>
                                            <div className="cart-items">
                                                {cart.map((item, index) => (
                                                    <div key={index} className="cart-item">
                                                        <span className="cart-item-title">{item.title}</span>
                                                        <span className="cart-item-price">${item.price}</span>
                                                        <button onClick={() => removeFromCart(index)} className="remove-btn">❌</button>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="cart-footer">
                                                <button
                                                    className="btn btn-primary checkout-btn"
                                                    onClick={() => alert("Payment page not implemented yet")}
                                                >
                                                    Go to Payment
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<ProductList />} />
                        <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
                    </Routes>
                </main>
            </div>
        </Router>
    )
}

function ProductList() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get(`${API_BASE_URL}/api/products`)
            .then(res => {
                setProducts(res.data.data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Failed to load products', err)
                setLoading(false)
            })
    }, [])

    if (loading) return <div className="loading">Loading products...</div>

    return (
        <div className="product-list">
            <h1>Featured Products</h1>
            <div className="grid">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        <Link to={`/product/${product.id}`}>
                            <img src={product.image_url} alt={product.title} className="product-image" />
                            <h3>{product.title}</h3>
                            <p className="price">${product.price}</p>
                        </Link>
                        <Link to={`/product/${product.id}`} className="btn btn-secondary">
                            View Product
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

function ProductDetail({ addToCart }) {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Fetch product details & stats
        fetchProductAndStats()

        // Trigger view event
        axios.post(`${API_BASE_URL}/api/product/view`, { product_id: id })
            .then(res => {
                // Optimistically update views using response if product is already loaded
                setProduct(prev => prev ? {
                    ...prev,
                    views_today: res.data.views_today
                } : null)
            })
            .catch(err => console.error('View tracking failed', err))
    }, [id])

    const fetchProductAndStats = () => {
        axios.get(`${API_BASE_URL}/api/product/${id}`)
            .then(res => {
                setProduct(res.data.data)
                setLoading(false)
            })
            .catch(err => {
                console.error('Failed to load product', err)
                setLoading(false)
            })
    }

    const handleAddToCart = () => {
        // Record purchase
        axios.post(`${API_BASE_URL}/api/product/purchase`, { product_id: id })
            .then(res => {
                // Add to react state cart
                addToCart(product)
                // Show success and update stats visually
                alert('Added to cart successfully!')
                setProduct(prev => ({
                    ...prev,
                    views_today: res.data.views_today,
                    purchases_today: res.data.purchases_today
                }))
            })
            .catch(err => alert('Failed to add to cart'))
    }

    if (loading || !product) return <div className="loading">Loading product details...</div>

    return (
        <div className="product-detail">
            <Link to="/" className="back-link">← Back to products</Link>

            <div className="product-grid">
                <div className="product-image-container">
                    <img src={product.image_url} alt={product.title} className="detail-image" />
                </div>

                <div className="product-info">
                    <h1>{product.title}</h1>
                    <p className="detail-price">${product.price}</p>

                    <div className="stats-widget">
                        <h4 className="stats-title">📊 Today's Stats</h4>
                        <div className="stats-group">
                            <div className="stat-item">
                                <span className="stat-icon">👁️</span>
                                <strong>{product.views_today}</strong> {product.views_today === 1 ? 'view' : 'views'}
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">🛒</span>
                                <strong>{product.purchases_today}</strong> {product.purchases_today === 1 ? 'purchase' : 'purchases'}
                            </div>
                        </div>
                        <p className="stats-note">Live data powered by Laravel Backend</p>
                    </div>

                    <p className="description">{product.description}</p>

                    <button className="btn btn-primary add-to-cart-btn" onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

export default App

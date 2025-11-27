import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import Scanner from './components/Scanner';
import Cart from './components/Cart';
import StoreMap from './components/StoreMap';
import Checkout from './components/Checkout';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState(null);
  const [cartId, setCartId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);

  // Initialize cart on app load
  useEffect(() => {
    initializeCart();
    fetchProducts();
  }, []);

  const initializeCart = async () => {
    try {
      const response = await axios.post('/api/cart');
      setCartId(response.data.id);
      setCart(response.data);
    } catch (error) {
      console.error('Error initializing cart:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleSearch = (query) => {
    if (!query.trim()) {
      setFilteredProducts(products);
      return;
    }
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!cartId) {
      await initializeCart();
      return;
    }

    try {
      const response = await axios.post(`/api/cart/${cartId}/items`, {
        productId,
        quantity
      });
      setCart(response.data);
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert(error.response?.data?.error || 'Error adding to cart');
      return false;
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      const response = await axios.put(`/api/cart/${cartId}/items/${productId}`, {
        quantity
      });
      setCart(response.data);
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await axios.delete(`/api/cart/${cartId}/items/${productId}`);
      setCart(response.data);
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const getCartItemCount = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="header-content">
            <Link to="/" className="logo">
              <h1>🛒 SuperMart</h1>
            </Link>
            <nav className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/scanner">Scanner</Link>
              <Link to="/store-map">Store Map</Link>
            </nav>
            <button className="cart-button" onClick={() => setShowCart(!showCart)}>
              🛒 Cart ({getCartItemCount()})
            </button>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <>
                <div className="search-section">
                  <h2>Find Your Daily Essentials</h2>
                  <SearchBar onSearch={handleSearch} />
                </div>
                <ProductList 
                  products={filteredProducts} 
                  onAddToCart={addToCart}
                  onShowLocation={setSelectedProduct}
                />
                {selectedProduct && (
                  <StoreMap 
                    product={selectedProduct} 
                    onClose={() => setSelectedProduct(null)}
                  />
                )}
              </>
            } />
            <Route path="/scanner" element={
              <Scanner 
                onAddToCart={addToCart}
                cartId={cartId}
              />
            } />
            <Route path="/store-map" element={
              <StoreMap product={null} onClose={() => {}} />
            } />
            <Route path="/checkout" element={
              <Checkout 
                cart={cart} 
                cartId={cartId}
                onCheckoutComplete={() => {
                  initializeCart();
                  setShowCart(false);
                }}
              />
            } />
          </Routes>
        </main>

        {showCart && (
          <Cart 
            cart={cart}
            onUpdateQuantity={updateCartItem}
            onRemoveItem={removeFromCart}
            onClose={() => setShowCart(false)}
          />
        )}
      </div>
    </Router>
  );
}

export default App;

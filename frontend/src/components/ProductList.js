import React from 'react';
import './ProductList.css';

function ProductList({ products, onAddToCart, onShowLocation }) {
  const handleAddToCart = async (productId) => {
    const success = await onAddToCart(productId, 1);
    if (success) {
      alert('Item added to cart!');
    }
  };

  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found. Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} className="product-image" />
          <div className="product-info">
            <h3 className="product-name">{product.name}</h3>
            <p className="product-category">{product.category}</p>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <div className="product-location">
              <span>📍 {product.location.aisle} - {product.location.shelf}</span>
            </div>
            <p className="product-stock">
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </p>
          </div>
          <div className="product-actions">
            <button 
              className="btn-location"
              onClick={() => onShowLocation(product)}
            >
              📍 Show Location
            </button>
            <button 
              className="btn-add-cart"
              onClick={() => handleAddToCart(product.id)}
              disabled={product.stock === 0}
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

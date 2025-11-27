import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './StoreMap.css';

function StoreMap({ product, onClose }) {
  const [storeLayout, setStoreLayout] = useState(null);

  useEffect(() => {
    fetchStoreLayout();
  }, []);

  const fetchStoreLayout = async () => {
    try {
      const response = await axios.get('/api/store-layout');
      setStoreLayout(response.data);
    } catch (error) {
      console.error('Error fetching store layout:', error);
    }
  };

  if (!storeLayout) {
    return <div>Loading store map...</div>;
  }

  return (
    <div className="store-map-overlay" onClick={onClose}>
      <div className="store-map-panel" onClick={(e) => e.stopPropagation()}>
        <div className="store-map-header">
          <h2>🗺️ Store Map</h2>
          {product && (
            <div className="looking-for">
              Looking for: <strong>{product.name}</strong>
            </div>
          )}
          <button className="btn-close-map" onClick={onClose}>✕</button>
        </div>

        <div className="store-map-content">
          {product && (
            <div className="product-location-highlight">
              <h3>📍 Item Location</h3>
              <div className="location-details">
                <p><strong>Aisle:</strong> {product.location.aisle}</p>
                <p><strong>Shelf:</strong> {product.location.shelf}</p>
                <p><strong>Section:</strong> {product.location.section}</p>
              </div>
            </div>
          )}

          <div className="store-layout">
            <h3>Store Sections</h3>
            <div className="sections-grid">
              {storeLayout.sections.map(section => {
                const isTargetSection = product && 
                  section.aisles.includes(product.location.aisle);
                
                return (
                  <div 
                    key={section.id} 
                    className={`section-card ${isTargetSection ? 'highlighted' : ''}`}
                    style={{ borderLeftColor: section.color }}
                  >
                    <h4>{section.name}</h4>
                    <div className="aisles">
                      {section.aisles.map(aisle => (
                        <span 
                          key={aisle} 
                          className={`aisle-tag ${product && aisle === product.location.aisle ? 'target-aisle' : ''}`}
                        >
                          {aisle}
                        </span>
                      ))}
                    </div>
                    {isTargetSection && (
                      <div className="target-indicator">
                        ⬅️ Your item is here!
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="store-visual-map">
            <h3>Visual Store Layout</h3>
            <div className="visual-grid">
              <div className="entrance-label">🚪 Entrance</div>
              {storeLayout.sections.map(section => (
                <div 
                  key={section.id}
                  className={`visual-section ${product && section.aisles.includes(product.location.aisle) ? 'target-section' : ''}`}
                  style={{ backgroundColor: section.color }}
                >
                  <div className="section-name">{section.name}</div>
                  <div className="section-aisles">
                    {section.aisles.join(', ')}
                  </div>
                </div>
              ))}
              <div className="checkout-label">💳 Checkout</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoreMap;

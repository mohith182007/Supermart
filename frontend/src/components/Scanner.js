import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import axios from 'axios';
import './Scanner.css';

function Scanner({ onAddToCart, cartId }) {
  const [scanning, setScanning] = useState(false);
  const [scannedProduct, setScannedProduct] = useState(null);
  const [scanner, setScanner] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (scanner) {
        scanner.clear().catch(console.error);
      }
    };
  }, [scanner]);

  const startScanner = () => {
    setScanning(true);
    setError('');
    setScannedProduct(null);

    const qrScanner = new Html5QrcodeScanner(
      "reader",
      { 
        fps: 10, 
        qrbox: { width: 250, height: 250 },
        rememberLastUsedCamera: true
      },
      false
    );

    qrScanner.render(onScanSuccess, onScanError);
    setScanner(qrScanner);
  };

  const stopScanner = () => {
    if (scanner) {
      scanner.clear().catch(console.error);
      setScanner(null);
    }
    setScanning(false);
  };

  const onScanSuccess = async (decodedText, decodedResult) => {
    console.log(`Scanned: ${decodedText}`);
    
    try {
      // Look up product by barcode
      const response = await axios.get(`/api/products/barcode/${decodedText}`);
      setScannedProduct(response.data);
      stopScanner();
    } catch (error) {
      console.error('Error finding product:', error);
      setError('Product not found. Try scanning again.');
    }
  };

  const onScanError = (error) => {
    // Ignore scan errors during scanning
    console.warn(error);
  };

  const handleAddToCart = async () => {
    if (!scannedProduct) return;

    const success = await onAddToCart(scannedProduct.id, 1);
    if (success) {
      alert(`${scannedProduct.name} added to cart!`);
      setScannedProduct(null);
    }
  };

  const handleScanAnother = () => {
    setScannedProduct(null);
    startScanner();
  };

  // Manual barcode entry for testing
  const [manualBarcode, setManualBarcode] = useState('');

  const handleManualEntry = async (e) => {
    e.preventDefault();
    if (!manualBarcode.trim()) return;

    try {
      const response = await axios.get(`/api/products/barcode/${manualBarcode}`);
      setScannedProduct(response.data);
      setManualBarcode('');
      setError('');
    } catch (error) {
      setError('Product not found. Check the barcode and try again.');
    }
  };

  return (
    <div className="scanner-container">
      <h2>🔍 Scan Product Barcode</h2>
      <p className="scanner-description">
        Scan items as you shop to add them to your cart instantly!
      </p>

      {!scanning && !scannedProduct && (
        <div className="scanner-start">
          <button className="btn-start-scan" onClick={startScanner}>
            📷 Start Camera Scanner
          </button>

          <div className="manual-entry">
            <p>Or enter barcode manually for testing:</p>
            <form onSubmit={handleManualEntry}>
              <input
                type="text"
                placeholder="Enter barcode (e.g., 123456789012)"
                value={manualBarcode}
                onChange={(e) => setManualBarcode(e.target.value)}
                className="barcode-input"
              />
              <button type="submit" className="btn-manual">
                Lookup
              </button>
            </form>
            <div className="sample-barcodes">
              <p><strong>Sample Barcodes to try:</strong></p>
              <ul>
                <li>123456789012 - Milk</li>
                <li>123456789013 - Bread</li>
                <li>123456789014 - Eggs</li>
                <li>123456789015 - Rice 5kg</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {scanning && (
        <div className="scanner-active">
          <div id="reader"></div>
          <button className="btn-stop-scan" onClick={stopScanner}>
            ⏸️ Stop Scanner
          </button>
        </div>
      )}

      {error && (
        <div className="scanner-error">
          <p>{error}</p>
        </div>
      )}

      {scannedProduct && (
        <div className="scanned-product">
          <h3>✅ Product Found!</h3>
          <div className="scanned-product-card">
            <img src={scannedProduct.image} alt={scannedProduct.name} />
            <div className="scanned-product-info">
              <h4>{scannedProduct.name}</h4>
              <p className="category">{scannedProduct.category}</p>
              <p className="price">${scannedProduct.price.toFixed(2)}</p>
              <div className="location-info">
                <p><strong>Location:</strong></p>
                <p>📍 Aisle: {scannedProduct.location.aisle}</p>
                <p>📦 Shelf: {scannedProduct.location.shelf}</p>
                <p>🏪 {scannedProduct.location.section}</p>
              </div>
              <p className="stock">Stock: {scannedProduct.stock}</p>
            </div>
          </div>
          <div className="scanned-actions">
            <button className="btn-add" onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
            <button className="btn-scan-another" onClick={handleScanAnother}>
              📷 Scan Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Scanner;

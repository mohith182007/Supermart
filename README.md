# SuperMart - Supermarket Website

A modern supermarket website with search, item location tracking, barcode scanning, and payment functionality.

## Features

✅ **Search for Daily Essentials** - Search bar to find products quickly
✅ **Item Location Mapping** - Visual store map showing where items are located (aisle, shelf, section)
✅ **Barcode Scanner** - Scan items with your device camera to add to cart
✅ **Shopping Cart** - Add, remove, and manage items in your cart
✅ **Payment System** - Checkout and payment processing at exit
✅ **Real-time Stock Updates** - Track product availability
✅ **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- html5-qrcode for barcode scanning
- CSS3 with modern animations

### Backend
- Node.js
- Express.js
- RESTful API
- In-memory data storage

## Project Structure

```
supermart/
├── backend/
│   └── server.js          # Express API server
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.js       # Search functionality
│   │   │   ├── ProductList.js     # Product display grid
│   │   │   ├── Scanner.js         # Barcode scanner
│   │   │   ├── Cart.js            # Shopping cart
│   │   │   ├── StoreMap.js        # Store layout map
│   │   │   └── Checkout.js        # Payment page
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── package.json           # Root package
```

## Installation

### Step 1: Install Backend Dependencies

```bash
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

## Running the Application

### Option 1: Run Both Frontend and Backend Together

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend on http://localhost:3000

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Usage Guide

### 1. Search for Products
- Use the search bar on the home page
- Search by product name or category (e.g., "milk", "dairy", "bread")
- Products will filter in real-time

### 2. View Item Location
- Click "Show Location" on any product card
- See the aisle, shelf, and section in the store
- Visual store map highlights the location

### 3. Scan Products
- Navigate to the Scanner page
- Click "Start Camera Scanner" to use device camera
- Or enter a barcode manually for testing
- Sample barcodes:
  - 123456789012 (Milk)
  - 123456789013 (Bread)
  - 123456789014 (Eggs)
  - 123456789015 (Rice)

### 4. Shopping Cart
- Click the cart icon in the header
- View all items, adjust quantities
- Remove items as needed
- See the running total

### 5. Checkout
- Click "Proceed to Checkout" from cart
- Review order summary
- Select payment method:
  - Credit/Debit Card
  - Cash at Exit
  - Mobile Payment
- Complete payment

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/barcode/:barcode` - Get product by barcode

### Store Layout
- `GET /api/store-layout` - Get store sections and aisles

### Cart
- `POST /api/cart` - Create new cart
- `GET /api/cart/:cartId` - Get cart details
- `POST /api/cart/:cartId/items` - Add item to cart
- `PUT /api/cart/:cartId/items/:productId` - Update item quantity
- `DELETE /api/cart/:cartId/items/:productId` - Remove item from cart

### Checkout
- `POST /api/cart/:cartId/checkout` - Process payment

## Sample Products

The application comes with 15 pre-loaded products across different categories:
- Dairy (Milk, Eggs, Butter, Yogurt)
- Bakery (Bread)
- Grains (Rice, Pasta, Cereal)
- Fresh Produce (Tomatoes, Apples)
- Meat (Chicken Breast)
- Beverages (Orange Juice, Coffee)
- Household (Toilet Paper, Dish Soap)

Each product has:
- Name, category, price
- Barcode for scanning
- Location (aisle, shelf, section)
- Stock quantity
- Image placeholder

## Store Sections

- **A1-A2**: Dairy Section
- **B1-B2**: Bakery Section
- **C1-C3**: Grains & Cereals
- **D1-D2**: Fresh Produce
- **E1-E2**: Meat Section
- **F1-F2**: Beverages
- **G1-G2**: Household Items

## Features Explained

### Barcode Scanning
The scanner uses the html5-qrcode library to access device cameras. It can scan:
- Standard barcodes (EAN-13, UPC-A, etc.)
- QR codes
- Manual barcode entry for testing

### Item Location System
Each product has location metadata:
- **Aisle**: Physical aisle identifier (e.g., A1, B2)
- **Shelf**: Position on shelf (Top, Middle, Bottom)
- **Section**: Category section (e.g., Dairy Section)

The store map provides:
- Section overview with all aisles
- Visual store layout
- Highlighted current item location

### Shopping Flow
1. Customer searches/browses products
2. Adds items via scan or click
3. Items accumulate in cart
4. Reviews cart at any time
5. Proceeds to checkout
6. Selects payment method
7. Completes order at exit

## Customization

### Adding Products
Edit `backend/server.js` and add to the `products` array:

```javascript
{
  id: '16',
  name: 'Product Name',
  category: 'Category',
  price: 9.99,
  barcode: '123456789027',
  location: { aisle: 'A1', shelf: 'Top', section: 'Section Name' },
  image: 'image-url',
  stock: 50
}
```

### Adding Store Sections
Edit `backend/server.js` and add to the `storeLayout.sections` array:

```javascript
{
  id: 'section-id',
  name: 'Section Name',
  aisles: ['H1', 'H2'],
  color: '#E3F2FD'
}
```

## Browser Compatibility

- Chrome/Edge (recommended for camera scanning)
- Firefox
- Safari (iOS camera access requires HTTPS)
- Modern mobile browsers

## Camera Permissions

For barcode scanning:
- Browser will request camera permission
- Grant access to enable scanning
- Use manual entry if camera unavailable

## Future Enhancements

- User authentication and accounts
- Order history
- Product recommendations
- Real database integration (MongoDB, PostgreSQL)
- Payment gateway integration (Stripe, PayPal)
- Admin dashboard for inventory management
- Email receipts
- Loyalty program
- Multiple store locations
- Delivery scheduling

## Troubleshooting

**Camera not working:**
- Ensure HTTPS (or localhost)
- Grant camera permissions in browser
- Use manual barcode entry as fallback

**Port already in use:**
- Change port in backend/server.js
- Update proxy in frontend/package.json

**CORS errors:**
- Verify backend is running
- Check proxy configuration

## License

MIT License - Feel free to use and modify!

## Support

For issues or questions, please create an issue in the repository.

---

**Enjoy shopping at SuperMart! 🛒✨**

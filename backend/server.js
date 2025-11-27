const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Sample product database with locations
const products = [
  {
    id: '1',
    name: 'Milk',
    category: 'Dairy',
    price: 3.99,
    barcode: '123456789012',
    location: { aisle: 'A1', shelf: 'Top', section: 'Dairy Section' },
    image: 'https://via.placeholder.com/150?text=Milk',
    stock: 50
  },
  {
    id: '2',
    name: 'Bread',
    category: 'Bakery',
    price: 2.49,
    barcode: '123456789013',
    location: { aisle: 'B2', shelf: 'Middle', section: 'Bakery Section' },
    image: 'https://via.placeholder.com/150?text=Bread',
    stock: 30
  },
  {
    id: '3',
    name: 'Eggs',
    category: 'Dairy',
    price: 4.99,
    barcode: '123456789014',
    location: { aisle: 'A1', shelf: 'Bottom', section: 'Dairy Section' },
    image: 'https://via.placeholder.com/150?text=Eggs',
    stock: 40
  },
  {
    id: '4',
    name: 'Rice 5kg',
    category: 'Grains',
    price: 12.99,
    barcode: '123456789015',
    location: { aisle: 'C3', shelf: 'Bottom', section: 'Grains & Cereals' },
    image: 'https://via.placeholder.com/150?text=Rice',
    stock: 25
  },
  {
    id: '5',
    name: 'Tomatoes',
    category: 'Vegetables',
    price: 2.99,
    barcode: '123456789016',
    location: { aisle: 'D1', shelf: 'Display', section: 'Fresh Produce' },
    image: 'https://via.placeholder.com/150?text=Tomatoes',
    stock: 60
  },
  {
    id: '6',
    name: 'Chicken Breast',
    category: 'Meat',
    price: 8.99,
    barcode: '123456789017',
    location: { aisle: 'E1', shelf: 'Refrigerated', section: 'Meat Section' },
    image: 'https://via.placeholder.com/150?text=Chicken',
    stock: 20
  },
  {
    id: '7',
    name: 'Orange Juice',
    category: 'Beverages',
    price: 4.49,
    barcode: '123456789018',
    location: { aisle: 'F2', shelf: 'Middle', section: 'Beverages' },
    image: 'https://via.placeholder.com/150?text=OJ',
    stock: 35
  },
  {
    id: '8',
    name: 'Pasta',
    category: 'Grains',
    price: 1.99,
    barcode: '123456789019',
    location: { aisle: 'C3', shelf: 'Top', section: 'Grains & Cereals' },
    image: 'https://via.placeholder.com/150?text=Pasta',
    stock: 45
  },
  {
    id: '9',
    name: 'Butter',
    category: 'Dairy',
    price: 5.49,
    barcode: '123456789020',
    location: { aisle: 'A1', shelf: 'Middle', section: 'Dairy Section' },
    image: 'https://via.placeholder.com/150?text=Butter',
    stock: 30
  },
  {
    id: '10',
    name: 'Apples',
    category: 'Fruits',
    price: 3.99,
    barcode: '123456789021',
    location: { aisle: 'D2', shelf: 'Display', section: 'Fresh Produce' },
    image: 'https://via.placeholder.com/150?text=Apples',
    stock: 55
  },
  {
    id: '11',
    name: 'Coffee',
    category: 'Beverages',
    price: 9.99,
    barcode: '123456789022',
    location: { aisle: 'F1', shelf: 'Top', section: 'Beverages' },
    image: 'https://via.placeholder.com/150?text=Coffee',
    stock: 28
  },
  {
    id: '12',
    name: 'Yogurt',
    category: 'Dairy',
    price: 3.49,
    barcode: '123456789023',
    location: { aisle: 'A2', shelf: 'Middle', section: 'Dairy Section' },
    image: 'https://via.placeholder.com/150?text=Yogurt',
    stock: 40
  },
  {
    id: '13',
    name: 'Toilet Paper',
    category: 'Household',
    price: 12.99,
    barcode: '123456789024',
    location: { aisle: 'G1', shelf: 'Bottom', section: 'Household Items' },
    image: 'https://via.placeholder.com/150?text=TP',
    stock: 50
  },
  {
    id: '14',
    name: 'Dish Soap',
    category: 'Household',
    price: 3.99,
    barcode: '123456789025',
    location: { aisle: 'G2', shelf: 'Middle', section: 'Household Items' },
    image: 'https://via.placeholder.com/150?text=Soap',
    stock: 35
  },
  {
    id: '15',
    name: 'Cereal',
    category: 'Grains',
    price: 4.99,
    barcode: '123456789026',
    location: { aisle: 'C1', shelf: 'Top', section: 'Grains & Cereals' },
    image: 'https://via.placeholder.com/150?text=Cereal',
    stock: 42
  }
];

// Store layout map
const storeLayout = {
  sections: [
    { id: 'dairy', name: 'Dairy Section', aisles: ['A1', 'A2'], color: '#E3F2FD' },
    { id: 'bakery', name: 'Bakery Section', aisles: ['B1', 'B2'], color: '#FFF3E0' },
    { id: 'grains', name: 'Grains & Cereals', aisles: ['C1', 'C2', 'C3'], color: '#F3E5F5' },
    { id: 'produce', name: 'Fresh Produce', aisles: ['D1', 'D2'], color: '#E8F5E9' },
    { id: 'meat', name: 'Meat Section', aisles: ['E1', 'E2'], color: '#FFEBEE' },
    { id: 'beverages', name: 'Beverages', aisles: ['F1', 'F2'], color: '#E0F7FA' },
    { id: 'household', name: 'Household Items', aisles: ['G1', 'G2'], color: '#FFF9C4' }
  ]
};

// In-memory storage for carts
const carts = {};

// Routes

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Search products
app.get('/api/products/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const filtered = products.filter(product => 
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );
  res.json(filtered);
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Get product by barcode
app.get('/api/products/barcode/:barcode', (req, res) => {
  const product = products.find(p => p.barcode === req.params.barcode);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Get store layout
app.get('/api/store-layout', (req, res) => {
  res.json(storeLayout);
});

// Create or get cart
app.post('/api/cart', (req, res) => {
  const cartId = uuidv4();
  carts[cartId] = {
    id: cartId,
    items: [],
    total: 0,
    createdAt: new Date()
  };
  res.json(carts[cartId]);
});

// Get cart
app.get('/api/cart/:cartId', (req, res) => {
  const cart = carts[req.params.cartId];
  if (cart) {
    res.json(cart);
  } else {
    res.status(404).json({ error: 'Cart not found' });
  }
});

// Add item to cart
app.post('/api/cart/:cartId/items', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  if (product.stock < quantity) {
    return res.status(400).json({ error: 'Insufficient stock' });
  }

  const existingItem = cart.items.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.subtotal = existingItem.quantity * existingItem.price;
  } else {
    cart.items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      subtotal: product.price * quantity,
      barcode: product.barcode
    });
  }

  cart.total = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
  res.json(cart);
});

// Update cart item quantity
app.put('/api/cart/:cartId/items/:productId', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  const { quantity } = req.body;
  const item = cart.items.find(item => item.productId === req.params.productId);
  
  if (!item) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  if (quantity <= 0) {
    cart.items = cart.items.filter(item => item.productId !== req.params.productId);
  } else {
    item.quantity = quantity;
    item.subtotal = item.quantity * item.price;
  }

  cart.total = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
  res.json(cart);
});

// Remove item from cart
app.delete('/api/cart/:cartId/items/:productId', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  cart.items = cart.items.filter(item => item.productId !== req.params.productId);
  cart.total = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
  res.json(cart);
});

// Process payment
app.post('/api/cart/:cartId/checkout', (req, res) => {
  const cart = carts[req.params.cartId];
  if (!cart) {
    return res.status(404).json({ error: 'Cart not found' });
  }

  const { paymentMethod } = req.body;

  // Simulate payment processing
  const order = {
    orderId: uuidv4(),
    cartId: cart.id,
    items: cart.items,
    total: cart.total,
    paymentMethod: paymentMethod || 'card',
    status: 'completed',
    timestamp: new Date()
  };

  // Update stock (in real app, this would be in database)
  cart.items.forEach(item => {
    const product = products.find(p => p.id === item.productId);
    if (product) {
      product.stock -= item.quantity;
    }
  });

  // Clear cart
  delete carts[req.params.cartId];

  res.json({
    success: true,
    order: order,
    message: 'Payment processed successfully'
  });
});

app.get('/', (req, res) => {
  res.json({ message: 'SuperMart API Server Running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

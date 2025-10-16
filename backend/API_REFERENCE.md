# Humbell Backend - API Quick Reference

Base URL: `http://localhost:5000/api`

---

## 📋 Complete Endpoints List

### 🔐 Authentication - `/api/auth`

#### 1. Register User
**POST** `/api/auth/register`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "_id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false,
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
  ```

#### 2. Login User
**POST** `/api/auth/login`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** Same as register

#### 3. Get Current User
**GET** `/api/auth/me`
- **Access:** Private (requires token)
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "_id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
  ```

---

### 🛍️ Products - `/api/products`

#### 1. Get All Products (with filters)
**GET** `/api/products`
- **Access:** Public
- **Query Parameters:**
  - `category` (string): tops, bottoms, outerwear, accessories, shoes, dresses, activewear
  - `gender` (string): men, women, unisex
  - `minPrice` (number): Minimum price
  - `maxPrice` (number): Maximum price
  - `search` (string): Search in product names
- **Example:** `/api/products?gender=men&category=tops&minPrice=20&maxPrice=100`
- **Response:**
  ```json
  [
    {
      "_id": "65abc123...",
      "name": "Classic White T-Shirt",
      "price": 29.99,
      "image": "https://...",
      "category": "tops",
      "gender": "unisex",
      "description": "A comfortable t-shirt",
      "stock": 100,
      "sizes": ["S", "M", "L", "XL"],
      "colors": ["White", "Black"],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
  ```

#### 2. Get Product by ID
**GET** `/api/products/:id`
- **Access:** Public
- **Response:** Single product object

#### 3. Create Product
**POST** `/api/products`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Request Body:**
  ```json
  {
    "name": "New Product",
    "price": 49.99,
    "image": "https://...",
    "category": "tops",
    "gender": "men",
    "description": "Product description",
    "stock": 50,
    "sizes": ["M", "L"],
    "colors": ["Blue"]
  }
  ```
- **Response:** Created product object

#### 4. Update Product
**PUT** `/api/products/:id`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Request Body:** Same as create (partial updates allowed)
- **Response:** Updated product object

#### 5. Delete Product
**DELETE** `/api/products/:id`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:**
  ```json
  {
    "message": "Product deleted successfully"
  }
  ```

---

### ❤️ Wishlist - `/api/wishlist`

#### 1. Get User Wishlist
**GET** `/api/wishlist`
- **Access:** Private
- **Headers:** `Authorization: Bearer <token>`
- **Response:** Array of product objects

#### 2. Add to Wishlist
**POST** `/api/wishlist`
- **Access:** Private
- **Headers:** `Authorization: Bearer <token>`
- **Request Body:**
  ```json
  {
    "productId": "65abc123..."
  }
  ```
- **Response:** Updated wishlist array

#### 3. Remove from Wishlist
**DELETE** `/api/wishlist/:productId`
- **Access:** Private
- **Headers:** `Authorization: Bearer <token>`
- **Response:** Updated wishlist array

---

### 📦 Orders - `/api/orders`

#### 1. Create Order
**POST** `/api/orders`
- **Access:** Private
- **Headers:** `Authorization: Bearer <token>`
- **Request Body:**
  ```json
  {
    "items": [
      {
        "product": "65abc123...",
        "name": "Product Name",
        "qty": 2,
        "price": 29.99,
        "image": "https://..."
      }
    ],
    "shippingAddress": {
      "address": "123 Main St",
      "city": "New York",
      "postalCode": "10001",
      "country": "USA"
    },
    "paymentMethod": "PayPal",
    "taxPrice": 5.00,
    "shippingPrice": 10.00,
    "totalPrice": 74.98
  }
  ```
- **Response:** Created order object

#### 2. Get User Orders
**GET** `/api/orders/mine`
- **Access:** Private
- **Headers:** `Authorization: Bearer <token>`
- **Response:** Array of user's orders

#### 3. Get Order by ID
**GET** `/api/orders/:id`
- **Access:** Private (own orders) or Admin
- **Headers:** `Authorization: Bearer <token>`
- **Response:** Single order object

#### 4. Update Order to Paid
**PUT** `/api/orders/:id/pay`
- **Access:** Private
- **Headers:** `Authorization: Bearer <token>`
- **Request Body:**
  ```json
  {
    "id": "payment_id",
    "status": "COMPLETED",
    "update_time": "2024-01-01T00:00:00Z",
    "email_address": "payer@example.com"
  }
  ```
- **Response:** Updated order object

#### 5. Get All Orders (Admin)
**GET** `/api/orders`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:** Array of all orders

#### 6. Update Order to Delivered (Admin)
**PUT** `/api/orders/:id/deliver`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:** Updated order object

---

### 💬 Feedback - `/api/feedback`

#### 1. Submit Feedback
**POST** `/api/feedback`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "rating": 5,
    "message": "Great service!"
  }
  ```
- **Response:**
  ```json
  {
    "_id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "rating": 5,
    "message": "Great service!",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
  ```

#### 2. Get All Feedback (Admin)
**GET** `/api/feedback`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Query Parameters:**
  - `page` (number): Page number (default: 1)
  - `limit` (number): Items per page (default: 20)
- **Response:**
  ```json
  {
    "feedback": [...],
    "page": 1,
    "pages": 3,
    "total": 45
  }
  ```

#### 3. Delete Feedback (Admin)
**DELETE** `/api/feedback/:id`
- **Access:** Admin only
- **Headers:** `Authorization: Bearer <admin_token>`
- **Response:**
  ```json
  {
    "message": "Feedback deleted successfully"
  }
  ```

---

## 📊 Database Schema Fields

### User Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  isAdmin: Boolean (default: false),
  wishlist: [ProductId],
  createdAt: Date,
  updatedAt: Date
}
```

### Product Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  price: Number (required),
  image: String,
  category: String (enum: tops, bottoms, outerwear, accessories, shoes, dresses, activewear),
  gender: String (enum: men, women, unisex),
  description: String,
  stock: Number (default: 0),
  sizes: [String] (enum: XS, S, M, L, XL, XXL),
  colors: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  _id: ObjectId,
  user: UserId,
  items: [{
    product: ProductId,
    name: String,
    qty: Number,
    price: Number,
    image: String
  }],
  shippingAddress: {
    address: String,
    city: String,
    postalCode: String,
    country: String
  },
  paymentMethod: String,
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String
  },
  taxPrice: Number,
  shippingPrice: Number,
  totalPrice: Number,
  isPaid: Boolean (default: false),
  paidAt: Date,
  isDelivered: Boolean (default: false),
  deliveredAt: Date,
  status: String (enum: pending, processing, shipped, delivered, cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  rating: Number (1-5, default: 5),
  message: String (required),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔑 Authentication Notes

- Include token in Authorization header: `Authorization: Bearer <token>`
- Token expires in 7 days (configurable)
- Protected routes return 401 if no token or invalid token
- Admin routes return 403 if user is not admin

---

## 📝 Sample Credentials (After Seeding)

**Admin Account:**
- Email: `admin@humbell.com`
- Password: `admin123`

**Regular User:**
- Email: `john@example.com`
- Password: `password123`

---

## 🚀 Testing with cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

**Get Products:**
```bash
curl http://localhost:5000/api/products?gender=men&category=tops
```

**Add to Wishlist:**
```bash
curl -X POST http://localhost:5000/api/wishlist \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"productId":"<product_id>"}'
```

---

## 📱 Frontend Integration

Set environment variable in frontend `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Use with axios:
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

// Get products
const products = await api.get('/products?gender=men');

// Login
const { data } = await api.post('/auth/login', { email, password });
localStorage.setItem('token', data.token);

// Protected request
api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
const wishlist = await api.get('/wishlist');
```


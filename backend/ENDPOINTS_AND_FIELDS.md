# 🎯 Complete Endpoints & Fields Summary

## 📍 All Endpoints at a Glance

| Endpoint | Method | Access | Description |
|----------|--------|--------|-------------|
| **AUTH** | | | |
| `/api/auth/register` | POST | Public | Register new user |
| `/api/auth/login` | POST | Public | Login user |
| `/api/auth/me` | GET | Private | Get current user |
| **PRODUCTS** | | | |
| `/api/products` | GET | Public | Get all products (with filters) |
| `/api/products/:id` | GET | Public | Get single product |
| `/api/products` | POST | Admin | Create product |
| `/api/products/:id` | PUT | Admin | Update product |
| `/api/products/:id` | DELETE | Admin | Delete product |
| **WISHLIST** | | | |
| `/api/wishlist` | GET | Private | Get user wishlist |
| `/api/wishlist` | POST | Private | Add to wishlist |
| `/api/wishlist/:productId` | DELETE | Private | Remove from wishlist |
| **ORDERS** | | | |
| `/api/orders` | GET | Admin | Get all orders |
| `/api/orders` | POST | Private | Create order |
| `/api/orders/mine` | GET | Private | Get user's orders |
| `/api/orders/:id` | GET | Private | Get order by ID |
| `/api/orders/:id/pay` | PUT | Private | Mark as paid |
| `/api/orders/:id/deliver` | PUT | Admin | Mark as delivered |
| **FEEDBACK** | | | |
| `/api/feedback` | POST | Public | Submit feedback |
| `/api/feedback` | GET | Admin | Get all feedback |
| `/api/feedback/:id` | DELETE | Admin | Delete feedback |

---

## 🗃️ Database Fields

### User Model
```
_id:        ObjectId (auto-generated)
name:       String (required)
email:      String (required, unique)
password:   String (required, hashed with bcrypt)
isAdmin:    Boolean (default: false)
wishlist:   Array of Product ObjectIds
createdAt:  Date (auto-generated)
updatedAt:  Date (auto-generated)
```

**Methods:**
- `comparePassword(candidatePassword)` - Verify password

---

### Product Model
```
_id:         ObjectId (auto-generated)
name:        String (required)
price:       Number (required, min: 0)
image:       String (URL, default: placeholder)
category:    String (enum: tops, bottoms, outerwear, accessories, shoes, dresses, activewear)
gender:      String (enum: men, women, unisex)
description: String (optional)
stock:       Number (default: 0, min: 0)
sizes:       Array of Strings (enum: XS, S, M, L, XL, XXL)
colors:      Array of Strings
createdAt:   Date (auto-generated)
updatedAt:   Date (auto-generated)
```

**Indexed Fields:** category, gender, price (for efficient filtering)

---

### Order Model
```
_id:              ObjectId (auto-generated)
user:             ObjectId (ref: User, required)
items:            Array of OrderItems
  - product:      ObjectId (ref: Product)
  - name:         String
  - qty:          Number (min: 1)
  - price:        Number (min: 0)
  - image:        String
shippingAddress:  Object
  - address:      String (required)
  - city:         String (required)
  - postalCode:   String (required)
  - country:      String (required)
paymentMethod:    String (required, default: PayPal)
paymentResult:    Object (optional)
  - id:           String
  - status:       String
  - update_time:  String
  - email_address: String
taxPrice:         Number (default: 0.0)
shippingPrice:    Number (default: 0.0)
totalPrice:       Number (required)
isPaid:           Boolean (default: false)
paidAt:           Date (optional)
isDelivered:      Boolean (default: false)
deliveredAt:      Date (optional)
status:           String (enum: pending, processing, shipped, delivered, cancelled)
createdAt:        Date (auto-generated)
updatedAt:        Date (auto-generated)
```

---

### Feedback Model
```
_id:        ObjectId (auto-generated)
name:       String (required)
email:      String (required, validated)
rating:     Number (min: 1, max: 5, default: 5)
message:    String (required, min length: 10)
createdAt:  Date (auto-generated)
updatedAt:  Date (auto-generated)
```

---

## 📥 Request/Response Examples

### Authentication

**Register Request:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "65abc...",
  "name": "John Doe",
  "email": "john@example.com",
  "isAdmin": false,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### Products

**Get Products Request:**
```
GET /api/products?gender=men&category=tops&minPrice=20&maxPrice=100
```

**Response:**
```json
[
  {
    "_id": "65abc...",
    "name": "Classic White T-Shirt",
    "price": 29.99,
    "image": "https://...",
    "category": "tops",
    "gender": "unisex",
    "description": "Comfortable t-shirt",
    "stock": 100,
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["White", "Black"],
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

**Create Product Request:**
```json
POST /api/products
Authorization: Bearer <admin_token>
{
  "name": "New Shirt",
  "price": 49.99,
  "image": "https://...",
  "category": "tops",
  "gender": "men",
  "description": "A great shirt",
  "stock": 50,
  "sizes": ["M", "L"],
  "colors": ["Blue", "Red"]
}
```

---

### Wishlist

**Add to Wishlist Request:**
```json
POST /api/wishlist
Authorization: Bearer <token>
{
  "productId": "65abc..."
}
```

**Response:**
```json
[
  {
    "_id": "65abc...",
    "name": "Product Name",
    "price": 29.99,
    ...product fields
  }
]
```

---

### Orders

**Create Order Request:**
```json
POST /api/orders
Authorization: Bearer <token>
{
  "items": [
    {
      "product": "65abc...",
      "name": "T-Shirt",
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

**Response:**
```json
{
  "_id": "65def...",
  "user": "65abc...",
  "items": [...],
  "shippingAddress": {...},
  "paymentMethod": "PayPal",
  "taxPrice": 5.00,
  "shippingPrice": 10.00,
  "totalPrice": 74.98,
  "isPaid": false,
  "isDelivered": false,
  "status": "pending",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

### Feedback

**Submit Feedback Request:**
```json
POST /api/feedback
{
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "message": "Great service and products!"
}
```

**Response:**
```json
{
  "_id": "65ghi...",
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "message": "Great service and products!",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

## 🔑 Authentication Headers

For **Private** routes:
```
Authorization: Bearer <token>
```

For **Admin** routes:
```
Authorization: Bearer <admin_token>
```

The token is returned upon successful login/registration.

---

## 🎨 Product Categories & Genders

**Valid Categories:**
- tops
- bottoms
- outerwear
- accessories
- shoes
- dresses
- activewear

**Valid Genders:**
- men
- women
- unisex

**Valid Sizes:**
- XS, S, M, L, XL, XXL

---

## 📊 Query Parameters

### Products Endpoint
```
GET /api/products?[parameters]
```

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| category | string | Filter by category | `category=tops` |
| gender | string | Filter by gender | `gender=men` |
| minPrice | number | Minimum price | `minPrice=20` |
| maxPrice | number | Maximum price | `maxPrice=100` |
| search | string | Search in names | `search=shirt` |

**Combined Example:**
```
GET /api/products?gender=women&category=dresses&minPrice=50&maxPrice=150
```

### Feedback Endpoint
```
GET /api/feedback?[parameters]
```

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| page | number | Page number | 1 |
| limit | number | Items per page | 20 |

---

## 🚨 Error Responses

All errors return this format:
```json
{
  "message": "Error description",
  "stack": "Stack trace (development only)"
}
```

**Common Status Codes:**
- `400` - Bad Request (validation error)
- `401` - Unauthorized (no token or invalid token)
- `403` - Forbidden (not admin)
- `404` - Not Found
- `500` - Internal Server Error

---

## ✅ Sample Data (After Seeding)

**Users Created:**
1. Admin: `admin@humbell.com` / `admin123`
2. User 1: `john@example.com` / `password123`
3. User 2: `jane@example.com` / `password123`

**Products Created:**
- 12 sample products across all categories
- Mix of men's, women's, and unisex items
- Various price ranges ($29.99 - $199.99)

---

## 🔄 Order Status Flow

```
pending → processing → shipped → delivered
                    ↓
                cancelled
```

---

## 📱 Frontend Integration Checklist

- ✅ Set `VITE_API_URL=http://localhost:5000/api` in frontend `.env`
- ✅ Store token in localStorage after login/register
- ✅ Include token in Authorization header for protected routes
- ✅ Handle 401 errors by redirecting to login
- ✅ Handle 403 errors by showing "not authorized" message
- ✅ Use query parameters for product filtering

---

**For detailed examples and testing instructions, see:**
- [API_REFERENCE.md](./API_REFERENCE.md) - Complete API documentation
- [QUICK_START.md](./QUICK_START.md) - Getting started guide
- [README.md](./README.md) - Full project documentation


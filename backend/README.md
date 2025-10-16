# Humbell Backend API

Backend API for the Humbell e-commerce platform built with Express.js, MongoDB, and JWT authentication.

## 🚀 Tech Stack

- **Node.js** 18+ (recommended 20+)
- **Express.js** - Web framework
- **MongoDB** + **Mongoose** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
backend/
├── src/
│   ├── server.js              # Main application entry point
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication middleware
│   │   └── error.js           # Error handling middleware
│   ├── models/
│   │   ├── User.js            # User model
│   │   ├── Product.js         # Product model
│   │   ├── Order.js           # Order model
│   │   └── Feedback.js        # Feedback model
│   ├── routes/
│   │   ├── auth.routes.js     # Authentication routes
│   │   ├── products.routes.js # Product routes
│   │   ├── orders.routes.js   # Order routes
│   │   ├── wishlist.routes.js # Wishlist routes
│   │   └── feedback.routes.js # Feedback routes
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── products.controller.js
│   │   ├── orders.controller.js
│   │   ├── wishlist.controller.js
│   │   └── feedback.controller.js
│   └── utils/
│       ├── asyncHandler.js    # Async error wrapper
│       └── seed.js             # Database seeder
├── package.json
└── .env                        # Environment variables (create from .env.example)
```

## 🛠️ Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/humbell?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-min-32-characters
   JWT_EXPIRES_IN=7d
   CORS_ORIGIN=http://localhost:5173
   NODE_ENV=development
   ```

4. **Seed the database (optional but recommended):**
   ```bash
   npm run seed
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | Public | Register new user |
| POST | `/login` | Public | Login user |
| GET | `/me` | Private | Get current user |

**Register/Login Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "isAdmin": false,
  "token": "jwt_token"
}
```

### Products (`/api/products`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | Get all products (with filters) |
| GET | `/:id` | Public | Get product by ID |
| POST | `/` | Admin | Create product |
| PUT | `/:id` | Admin | Update product |
| DELETE | `/:id` | Admin | Delete product |

**Query Parameters for GET `/api/products`:**
- `category` - Filter by category (tops, bottoms, outerwear, accessories, etc.)
- `gender` - Filter by gender (men, women, unisex)
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `search` - Search by product name

**Example:**
```
GET /api/products?gender=men&category=tops&minPrice=20&maxPrice=100
```

**Product Fields:**
```json
{
  "_id": "product_id",
  "name": "Classic White T-Shirt",
  "price": 29.99,
  "image": "image_url",
  "category": "tops",
  "gender": "unisex",
  "description": "Product description",
  "stock": 100,
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["White", "Black"],
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Wishlist (`/api/wishlist`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Private | Get user's wishlist |
| POST | `/` | Private | Add product to wishlist |
| DELETE | `/:productId` | Private | Remove product from wishlist |

**Add to Wishlist Body:**
```json
{
  "productId": "product_id"
}
```

### Orders (`/api/orders`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Admin | Get all orders |
| POST | `/` | Private | Create new order |
| GET | `/mine` | Private | Get user's orders |
| GET | `/:id` | Private | Get order by ID |
| PUT | `/:id/pay` | Private | Update order to paid |
| PUT | `/:id/deliver` | Admin | Update order to delivered |

**Create Order Body:**
```json
{
  "items": [
    {
      "product": "product_id",
      "name": "Product Name",
      "qty": 2,
      "price": 29.99,
      "image": "image_url"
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

### Feedback (`/api/feedback`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/` | Public | Submit feedback |
| GET | `/` | Admin | Get all feedback |
| DELETE | `/:id` | Admin | Delete feedback |

**Feedback Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "message": "Great service!"
}
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

The frontend should automatically handle this via the axios interceptor.

## 🗄️ Database Models

### User
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `isAdmin` (Boolean, default: false)
- `wishlist` (Array of Product IDs)

### Product
- `name` (String, required)
- `price` (Number, required)
- `image` (String)
- `category` (String)
- `gender` (String)
- `description` (String)
- `stock` (Number)
- `sizes` (Array of Strings)
- `colors` (Array of Strings)

### Order
- `user` (User ID)
- `items` (Array of order items)
- `shippingAddress` (Object)
- `paymentMethod` (String)
- `taxPrice` (Number)
- `shippingPrice` (Number)
- `totalPrice` (Number)
- `isPaid` (Boolean)
- `isDelivered` (Boolean)
- `status` (String)

### Feedback
- `name` (String, required)
- `email` (String, required)
- `rating` (Number, 1-5)
- `message` (String, required)

## 🌱 Seeding Data

To populate the database with sample products and users:

```bash
npm run seed
```

**Sample Credentials:**
- Admin: `admin@humbell.com` / `admin123`
- User: `john@example.com` / `password123`

## 🚀 Deployment

### Environment Setup
Set the following environment variables on your hosting platform:

- `PORT` - Server port
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Strong secret key for JWT
- `JWT_EXPIRES_IN` - Token expiration (e.g., 7d)
- `CORS_ORIGIN` - Frontend URL
- `NODE_ENV` - production

### Recommended Platforms
- **Render** - Easy deployment with free tier
- **Railway** - Modern deployment platform
- **Fly.io** - Global application platform
- **MongoDB Atlas** - Managed MongoDB hosting

## 📝 Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data

## 🛡️ Security Features

- Password hashing with bcrypt
- JWT authentication
- Protected routes middleware
- Admin-only routes
- CORS configuration
- Input validation
- Error handling

## 🔗 Frontend Integration

The frontend should set `API_URL` to:
```env
VITE_API_URL=http://localhost:5000/api
```

For production, update to your deployed backend URL.

## 📄 License

ISC

## 👨‍💻 Development

Built with ❤️ for the Humbell e-commerce platform.


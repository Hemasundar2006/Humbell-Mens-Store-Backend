# 🚀 Humbell Backend - Quick Start Guide

Get your backend up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

## Step 2: Set Up MongoDB

### Option A: MongoDB Atlas (Recommended - Free)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy your connection string

### Option B: Local MongoDB
```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Ubuntu
sudo apt-get install mongodb

# Windows
# Download from mongodb.com
```

## Step 3: Configure Environment

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/humbell?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

**Generate a secure JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Step 4: Seed the Database (Optional but Recommended)

```bash
npm run seed
```

This will create:
- ✅ 12 sample products
- ✅ 3 sample users (1 admin, 2 regular users)

**Sample Credentials:**
- 👨‍💼 Admin: `admin@humbell.com` / `admin123`
- 👤 User: `john@example.com` / `password123`

## Step 5: Start the Server

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
🚀 Server running on port 5000
📡 API URL: http://localhost:5000/api
🌍 Environment: development
```

## Step 6: Test the API

### Test in Browser:
Open: `http://localhost:5000/api/products`

### Test with cURL:
```bash
# Get all products
curl http://localhost:5000/api/products

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@humbell.com","password":"admin123"}'
```

## Step 7: Connect Your Frontend

In your frontend `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

## 🎉 You're Ready!

Your backend is now running and ready to accept requests from the frontend.

---

## 📝 Available Scripts

```bash
npm run dev      # Start development server with auto-reload
npm start        # Start production server
npm run seed     # Seed database with sample data
```

---

## 🔍 Verify Everything Works

1. **Health Check:**
   ```bash
   curl http://localhost:5000
   ```
   Should return: `{"message":"🚀 Humbell Backend API","version":"1.0.0","status":"running"}`

2. **Get Products:**
   ```bash
   curl http://localhost:5000/api/products
   ```
   Should return array of products

3. **Register User:**
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name":"New User","email":"new@test.com","password":"pass123"}'
   ```
   Should return user object with token

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- ✅ Check your MONGO_URI is correct
- ✅ Whitelist your IP in MongoDB Atlas
- ✅ Verify username and password

### Port Already in Use
```bash
# Kill process on port 5000
# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### JWT Error
- ✅ Ensure JWT_SECRET is at least 32 characters
- ✅ Regenerate using: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

### CORS Error
- ✅ Check CORS_ORIGIN matches your frontend URL
- ✅ Verify frontend is running on the correct port

---

## 📚 Next Steps

- Review [API_REFERENCE.md](./API_REFERENCE.md) for all endpoints
- Check [README.md](./README.md) for detailed documentation
- Test endpoints with Postman or Thunder Client
- Connect your frontend application

---

## 🔗 Useful Links

- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Postman](https://www.postman.com/) - API testing tool
- [Thunder Client](https://www.thunderclient.com/) - VS Code extension
- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)

---

## 💡 Pro Tips

1. **Use Thunder Client or Postman** to test API endpoints during development
2. **Keep your .env file secure** - never commit it to version control
3. **Use different databases** for development and production
4. **Monitor your MongoDB Atlas cluster** to track usage
5. **Check server logs** if something doesn't work as expected

---

**Need help?** Check the full documentation in [README.md](./README.md) or [API_REFERENCE.md](./API_REFERENCE.md)


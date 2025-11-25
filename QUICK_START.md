# 🚀 Quick Start Guide - Decorator Lagbe

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend (in new terminal)
cd client
npm install
```

### Step 2: Start Backend

```bash
cd server
npm run dev
```

✅ Server running on `http://localhost:5000`

### Step 3: Start Frontend

```bash
cd client
npm start
```

✅ App running on `http://localhost:3000`

---

## 🎯 First Steps

### 1. Register as Customer
1. Go to `http://localhost:3000`
2. Click "Register"
3. Fill form with role: **Customer**
4. Login

### 2. Register as Decorator
1. Click "Register"
2. Fill form with role: **Decorator**
3. Login
4. Go to `/decorator-dashboard`
5. Upload NID for verification
6. Add company details
7. Add services

### 3. Test Premium View System
1. Login as customer
2. View 3 decorator profiles (FREE)
3. Try viewing 4th profile
4. Purchase premium views (৳100 = 10 views)

---

## 📱 Test Features

### Home Page
- ✅ Offer banners
- ✅ Category slider
- ✅ Order Again section
- ✅ Top decorators
- ✅ Discount sections

### Decorators Page
- ✅ Location filter (Mirpur, Uttara, etc.)
- ✅ Rating filter
- ✅ Sort options
- ✅ Shuffle listing

### Decorator Profile
- ✅ Company details
- ✅ Services list
- ✅ Portfolio gallery
- ✅ Reviews
- ✅ Premium view restriction

### Shop
- ✅ Browse items
- ✅ Add to cart
- ✅ Checkout

---

## 🗄️ Database Auto-Setup

Database tables are created automatically on first run:
- ✅ users
- ✅ decorators
- ✅ services
- ✅ orders
- ✅ premium_purchases
- ✅ shop_items
- ✅ categories
- ✅ reviews

Sample data is seeded automatically:
- ✅ 8 categories
- ✅ 6 shop items

---

## 🔑 Default Credentials

No default users. Register new accounts to test.

---

## 📡 API Testing

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"123456","role":"customer"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'

# Get Decorators
curl http://localhost:5000/api/decorators

# Get Categories
curl http://localhost:5000/api/categories
```

### Using Postman

Import this collection:
```json
{
  "info": { "name": "Decorator Lagbe API" },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "url": "http://localhost:5000/api/auth/register",
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Test\",\"email\":\"test@test.com\",\"password\":\"123456\"}"
        }
      }
    }
  ]
}
```

---

## 🎨 UI Customization

### Change Colors

Edit `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#FF6B35',    // Change this
  secondary: '#004E89',  // Change this
  accent: '#F77F00',     // Change this
}
```

### Change Logo

Edit `client/src/components/Navbar.jsx`:
```javascript
<Link to="/" className="text-2xl font-bold text-primary">
  Your Brand Name
</Link>
```

---

## 🐛 Common Issues

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Or change port in server/.env
PORT=5001
```

### Database Connection Error
Check `.env` file has correct DATABASE_URL

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Project Structure

```
Event Management system/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API calls
│   │   └── store/       # State management
│   └── public/
├── server/              # Node.js backend
│   └── src/
│       ├── controllers/ # Business logic
│       ├── routes/      # API routes
│       ├── middleware/  # Auth & validation
│       └── config/      # Database config
└── README.md
```

---

## 🔄 Development Workflow

### 1. Create Feature Branch
```bash
git checkout -b feature/new-feature
```

### 2. Make Changes
Edit files in `client/src` or `server/src`

### 3. Test Locally
```bash
npm run dev  # Backend
npm start    # Frontend
```

### 4. Commit & Push
```bash
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
```

---

## 📊 Sample Data

### Create Sample Decorator
```javascript
// Register as decorator
{
  "name": "Dream Events",
  "email": "dream@events.com",
  "password": "123456",
  "role": "decorator",
  "phone": "01712345678"
}

// Update profile
{
  "company_name": "Dream Events BD",
  "description": "Professional event decoration services",
  "thana": "Mirpur",
  "logo_url": "https://via.placeholder.com/150",
  "cover_url": "https://via.placeholder.com/800x300"
}

// Add service
{
  "name": "Wedding Package",
  "category": "Wedding",
  "price": 50000,
  "discount": 10,
  "description": "Complete wedding decoration"
}
```

---

## 🎯 Next Steps

1. ✅ Complete basic setup
2. 📝 Add more decorators
3. 🎨 Customize UI
4. 🚀 Deploy to production
5. 📱 Add mobile app (optional)

---

## 💡 Pro Tips

- Use **Postman** for API testing
- Enable **React DevTools** for debugging
- Use **Redux DevTools** for state inspection
- Check **Network tab** for API calls
- Monitor **Console** for errors

---

## 🆘 Need Help?

### Documentation
- [README.md](README.md) - Full documentation
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - Deployment steps

### Resources
- React: [reactjs.org](https://reactjs.org)
- Node.js: [nodejs.org](https://nodejs.org)
- PostgreSQL: [postgresql.org](https://postgresql.org)
- Tailwind: [tailwindcss.com](https://tailwindcss.com)

---

## ✅ Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Database connected
- [ ] Can register user
- [ ] Can login
- [ ] Can view decorators
- [ ] Can view decorator profile
- [ ] Premium view system working
- [ ] Shop items loading
- [ ] Categories showing

---

🎉 **You're all set! Start building amazing features!**

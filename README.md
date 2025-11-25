# Decorator Lagbe - Event Management & Multi-Vendor Decorator Marketplace

## 🎯 Project Overview

**Decorator Lagbe** is a full-stack event management platform inspired by Foodpanda, Uber, and Fiverr. It connects customers with decorators, event planners, and accessory shops in Bangladesh.

## 🚀 Tech Stack

- **Frontend**: React, TailwindCSS, Zustand, React Router
- **Backend**: Node.js, Express.js
- **Database**: Neon PostgreSQL
- **APIs**: Google Maps API, Stripe/SSLCommerz

## ✨ Key Features

### Customer Features
- 🏠 Foodpanda-style home page with offer sliders
- 📍 Location-based decorator suggestions (Dhaka thanas)
- 🔍 Advanced filters (rating, price, category)
- 👁️ Premium profile view system (3 free views, then ৳100 for 10 views)
- 🛒 Shop for event accessories
- 📦 Order tracking
- ⭐ Review and rating system

### Decorator Features
- ✅ NID verification (mandatory)
- 🏢 Company profile management
- 📸 Portfolio showcase
- 💼 Service package creation
- 📊 Order management dashboard
- 💰 Pricing and discount control

### System Features
- 🔐 JWT authentication
- 🗺️ Google Maps integration
- 💳 Payment gateway integration
- 📱 Mobile-first responsive design
- 🔄 Infinite scroll and shuffle listings

## 📁 Project Structure

```
Event Management system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API integration
│   │   ├── store/         # Zustand state management
│   │   └── utils/         # Helper functions
│   └── public/
├── server/                # Node.js backend
│   └── src/
│       ├── controllers/   # Business logic
│       ├── routes/        # API routes
│       ├── middleware/    # Auth & validation
│       ├── models/        # Database models
│       └── config/        # Configuration files
└── README.md
```

## 🛠️ Installation & Setup

### Backend Setup

```bash
cd server
npm install
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

```bash
cd client
npm install
npm start
```

The app will run on `http://localhost:3000`

## 🗄️ Database Schema

### Main Tables
- **users** - Customer and decorator accounts
- **decorators** - Decorator company profiles
- **services** - Service packages offered by decorators
- **orders** - Booking orders
- **premium_purchases** - Profile view credits
- **shop_items** - Accessories for sale
- **categories** - Event categories
- **reviews** - Customer reviews

## 🔑 Environment Variables

Create `.env` file in server directory:

```env
DATABASE_URL=your_neon_postgres_url
JWT_SECRET=your_secret_key
PORT=5000
STRIPE_SECRET_KEY=your_stripe_key
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Decorators
- `GET /api/decorators` - Get all decorators (with filters)
- `GET /api/decorators/:id` - Get decorator profile (premium view)
- `PUT /api/decorators/profile` - Update decorator profile
- `POST /api/decorators/verify-nid` - Submit NID verification

### Services
- `POST /api/services` - Add service
- `GET /api/services` - Get services
- `POST /api/services/portfolio` - Add portfolio image

### Orders
- `POST /api/orders` - Create booking
- `GET /api/orders/user` - Get user orders
- `GET /api/orders/decorator` - Get decorator orders
- `PUT /api/orders/:id` - Update order status

### Premium
- `POST /api/premium/purchase` - Purchase profile views
- `GET /api/premium/status` - Get remaining views

### Shop
- `GET /api/shop/items` - Get shop items
- `POST /api/shop/orders` - Create shop order
- `GET /api/shop/orders` - Get shop orders

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Add category

## 🎨 UI Components

- **Navbar** - Transparent navbar with location picker
- **CategorySlider** - Horizontal scrolling categories
- **DecoratorCard** - Decorator listing card
- **OfferBanner** - Promotional banners
- **OrderAgain** - Recent orders section

## 💡 Premium View System

- First 3 profile views: **FREE**
- After 3 views: **৳100 = 10 views**
- Auto-deduct credits on each view
- Block access when credits = 0

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- NID verification for decorators
- Protected routes
- SQL injection prevention

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS utilities
- Optimized for all screen sizes
- Touch-friendly UI

## 🚀 Deployment

### Backend (Railway/Render)
```bash
npm run build
npm start
```

### Frontend (Vercel/Netlify)
```bash
npm run build
```

## 📝 License

This project is for educational purposes.

## 👨‍💻 Developer

Built with ❤️ for Bangladesh's event management industry

---

**Note**: Replace placeholder API keys and database URLs with your actual credentials before deployment.

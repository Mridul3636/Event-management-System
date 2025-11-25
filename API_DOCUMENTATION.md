# Decorator Lagbe - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
```http
POST /auth/register
```

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "01712345678",
  "role": "customer" // or "decorator"
}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  },
  "token": "jwt_token_here"
}
```

### Login
```http
POST /auth/login
```

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

---

## 🎨 Decorator Endpoints

### Get All Decorators
```http
GET /decorators?thana=Mirpur&minRating=4&sort=rating
```

**Query Parameters:**
- `thana` (optional) - Filter by location
- `minRating` (optional) - Minimum rating filter
- `sort` (optional) - Sort by: `rating`, `popular`

**Response:**
```json
[
  {
    "id": 1,
    "company_name": "Dream Decorators",
    "description": "Professional event decoration",
    "logo_url": "https://...",
    "cover_url": "https://...",
    "rating": 4.5,
    "total_reviews": 120,
    "thana": "Mirpur"
  }
]
```

### Get Decorator Profile (Premium View)
```http
GET /decorators/:id
Headers: Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "company_name": "Dream Decorators",
  "description": "...",
  "services": [...],
  "portfolio": [...],
  "reviews": [...]
}
```

**Error (No Views Left):**
```json
{
  "error": "No premium views left. Purchase more to continue."
}
```

### Update Decorator Profile
```http
PUT /decorators/profile
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "company_name": "Updated Name",
  "description": "New description",
  "logo_url": "https://...",
  "cover_url": "https://...",
  "thana": "Uttara",
  "location": { "lat": 23.8103, "lng": 90.4125 }
}
```

### Verify NID
```http
POST /decorators/verify-nid
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "nid_url": "https://image-url.com/nid.jpg"
}
```

---

## 💼 Service Endpoints

### Add Service
```http
POST /services
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "name": "Wedding Package",
  "category": "Wedding",
  "price": 50000,
  "discount": 10,
  "description": "Complete wedding decoration",
  "image_url": "https://..."
}
```

### Get Services
```http
GET /services?decorator_id=1
```

### Add Portfolio Image
```http
POST /services/portfolio
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "image_url": "https://...",
  "title": "Wedding at Radisson"
}
```

---

## 📦 Order Endpoints

### Create Order
```http
POST /orders
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "decorator_id": 1,
  "service_id": 2,
  "event_date": "2024-12-25",
  "event_location": "Radisson Blu, Dhaka",
  "total_amount": 45000
}
```

### Get User Orders
```http
GET /orders/user
Headers: Authorization: Bearer <token>
```

### Get Decorator Orders
```http
GET /orders/decorator
Headers: Authorization: Bearer <token>
```

### Update Order Status
```http
PUT /orders/:id
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "status": "confirmed" // pending, confirmed, completed, cancelled
}
```

---

## 💎 Premium Endpoints

### Purchase Premium Views
```http
POST /premium/purchase
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "amount": 100 // ৳100 = 10 views
}
```

**Response:**
```json
{
  "message": "Premium views purchased",
  "premium_views": 13
}
```

### Get Premium Status
```http
GET /premium/status
Headers: Authorization: Bearer <token>
```

**Response:**
```json
{
  "premium_views": 13
}
```

---

## 🛒 Shop Endpoints

### Get Shop Items
```http
GET /shop/items?category=Lighting
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "LED Stage Lights",
    "category": "Lighting",
    "price": 5000,
    "stock": 20,
    "image_url": "https://...",
    "description": "Professional LED lighting"
  }
]
```

### Create Shop Order
```http
POST /shop/orders
Headers: Authorization: Bearer <token>
```

**Body:**
```json
{
  "items": [
    { "id": 1, "quantity": 2, "price": 5000 },
    { "id": 2, "quantity": 1, "price": 1500 }
  ],
  "total_amount": 11500,
  "delivery_address": "123 Main St, Dhaka"
}
```

### Get Shop Orders
```http
GET /shop/orders
Headers: Authorization: Bearer <token>
```

---

## 📂 Category Endpoints

### Get All Categories
```http
GET /categories
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Wedding",
    "icon_url": "💒"
  }
]
```

### Add Category
```http
POST /categories
```

**Body:**
```json
{
  "name": "Anniversary",
  "icon_url": "🎊"
}
```

---

## 🔒 Error Responses

### 401 Unauthorized
```json
{
  "error": "Access denied"
}
```

### 403 Forbidden
```json
{
  "error": "Decorator access only"
}
```

### 404 Not Found
```json
{
  "error": "User not found"
}
```

### 500 Server Error
```json
{
  "error": "Internal server error"
}
```

---

## 📊 Premium View Logic

1. **New User**: Gets 3 free profile views
2. **After 3 views**: Must purchase (৳100 = 10 views)
3. **Each profile view**: Deducts 1 credit
4. **Zero credits**: Access blocked until purchase

---

## 🎯 Business Rules

### Decorator Verification
- Must upload NID/Passport
- Profile hidden until verified
- Verification required for receiving orders

### Order Flow
1. Customer selects decorator & service
2. Creates order (status: pending)
3. Payment processed
4. Status changes: confirmed → completed
5. Customer can leave review

### Premium System
- First 3 views: FREE
- ৳100 = 10 additional views
- Views deducted per profile access
- No refunds on unused views

---

## 🚀 Rate Limits

- Authentication: 5 requests/minute
- Profile views: 10 requests/minute
- Orders: 20 requests/minute
- General: 100 requests/minute

---

## 📝 Notes

- All prices in BDT (Bangladeshi Taka)
- Dates in ISO format (YYYY-MM-DD)
- Images should be hosted externally
- JWT tokens expire in 7 days

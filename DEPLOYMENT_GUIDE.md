# Deployment Guide - Decorator Lagbe

## 🚀 Quick Deployment Checklist

- [ ] Database setup (Neon PostgreSQL)
- [ ] Backend deployment (Railway/Render)
- [ ] Frontend deployment (Vercel/Netlify)
- [ ] Environment variables configured
- [ ] API keys added
- [ ] Domain connected (optional)

---

## 📦 Prerequisites

- Node.js 16+ installed
- Git installed
- Neon PostgreSQL account
- Vercel/Netlify account
- Railway/Render account

---

## 1️⃣ Database Setup (Neon PostgreSQL)

### Already Configured ✅
Your database URL is already in `.env`:
```
DATABASE_URL=postgresql://neondb_owner:npg_gaM3yzuftCP1@ep-billowing-mouse-addtpxua-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

### Verify Connection
```bash
cd server
npm install
npm run dev
```

Check console for: `✅ Database initialized successfully`

---

## 2️⃣ Backend Deployment (Railway)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### Step 2: Deploy on Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Set root directory: `server`
5. Add environment variables:

```env
DATABASE_URL=postgresql://neondb_owner:npg_gaM3yzuftCP1@ep-billowing-mouse-addtpxua-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET=decorator_lagbe_secret_key_2024
PORT=5000
STRIPE_SECRET_KEY=your_stripe_key
GOOGLE_MAPS_API_KEY=your_google_maps_key
```

6. Deploy!

### Alternative: Render

1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo
4. Root directory: `server`
5. Build command: `npm install`
6. Start command: `npm start`
7. Add environment variables (same as above)

---

## 3️⃣ Frontend Deployment (Vercel)

### Step 1: Update API URL

Edit `client/src/services/api.js`:
```javascript
const API = axios.create({ 
  baseURL: 'https://your-backend-url.railway.app/api' 
});
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Root directory: `client`
4. Framework preset: Create React App
5. Build command: `npm run build`
6. Output directory: `build`
7. Deploy!

### Alternative: Netlify

1. Go to [netlify.com](https://netlify.com)
2. New site from Git
3. Base directory: `client`
4. Build command: `npm run build`
5. Publish directory: `build`
6. Deploy!

---

## 4️⃣ Environment Variables Setup

### Backend (.env)
```env
DATABASE_URL=<your_neon_postgres_url>
JWT_SECRET=<random_secret_key>
PORT=5000
STRIPE_SECRET_KEY=<get_from_stripe_dashboard>
GOOGLE_MAPS_API_KEY=<get_from_google_cloud>
```

### Frontend (No .env needed)
API URL is hardcoded in `api.js`

---

## 5️⃣ Get API Keys

### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project
3. Enable "Maps JavaScript API"
4. Create credentials → API Key
5. Restrict key to your domain

### Stripe API
1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your test/live secret key
3. Add to backend environment variables

---

## 6️⃣ Post-Deployment Testing

### Test Backend
```bash
curl https://your-backend-url.railway.app/api/categories
```

Should return categories list.

### Test Frontend
1. Visit your Vercel URL
2. Check if home page loads
3. Try registering a user
4. Test decorator listing

---

## 7️⃣ Custom Domain (Optional)

### Vercel
1. Go to project settings
2. Domains → Add domain
3. Follow DNS configuration steps

### Railway
1. Go to project settings
2. Add custom domain
3. Update DNS records

---

## 🔧 Troubleshooting

### Database Connection Error
- Check if DATABASE_URL is correct
- Verify Neon database is active
- Check SSL settings

### CORS Error
Backend `server.js` already has:
```javascript
app.use(cors());
```

If issues persist, specify origin:
```javascript
app.use(cors({ origin: 'https://your-frontend-url.vercel.app' }));
```

### Build Errors
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📊 Monitoring

### Railway
- View logs in dashboard
- Monitor resource usage
- Set up alerts

### Vercel
- Analytics in dashboard
- Function logs
- Performance metrics

---

## 🔒 Security Checklist

- [ ] JWT_SECRET is strong and unique
- [ ] Database credentials not exposed
- [ ] API keys restricted to domains
- [ ] HTTPS enabled (automatic on Vercel/Railway)
- [ ] Input validation on all endpoints
- [ ] Rate limiting configured

---

## 💰 Cost Estimation

### Free Tier Limits
- **Neon**: 10 GB storage, 100 hours compute
- **Railway**: $5 free credit/month
- **Vercel**: 100 GB bandwidth, unlimited deployments
- **Netlify**: 100 GB bandwidth, 300 build minutes

### Estimated Monthly Cost
- Small traffic: **FREE**
- Medium traffic (1000 users): **$10-20**
- High traffic (10000 users): **$50-100**

---

## 🚀 Scaling Tips

1. **Database**: Upgrade Neon plan for more connections
2. **Backend**: Add Redis for caching
3. **Frontend**: Use CDN for images
4. **API**: Implement rate limiting
5. **Monitoring**: Add Sentry for error tracking

---

## 📝 Maintenance

### Weekly
- Check error logs
- Monitor database size
- Review API usage

### Monthly
- Update dependencies
- Backup database
- Review security

---

## 🆘 Support

### Issues?
1. Check logs in Railway/Vercel dashboard
2. Verify environment variables
3. Test API endpoints with Postman
4. Check database connection

### Need Help?
- Railway Discord: [discord.gg/railway](https://discord.gg/railway)
- Vercel Support: [vercel.com/support](https://vercel.com/support)

---

## ✅ Deployment Complete!

Your app is now live:
- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-api.railway.app
- **Database**: Neon PostgreSQL (managed)

🎉 Congratulations! Your Decorator Lagbe platform is deployed!

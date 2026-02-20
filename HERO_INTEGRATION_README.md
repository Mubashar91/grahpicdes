# Hero Component Integration Guide

## ✅ Completed Integration

The Hero component has been successfully integrated with the admin panel and backend database.

## 📁 Files Modified/Created

### Frontend
- ✅ **`.env`** - Created with API base URL and tenant database configuration
  ```
  VITE_API_BASE=https://api.don-va.com
  VITE_DATABASE=graphicdesign
  ```

- ✅ **`src/components/Hero.tsx`** - Updated to fetch data from database
  - Removed hardcoded data
  - Added API integration with tenant ID header
  - Fetches data based on language (en/de)
  - Falls back to translation keys if no data found

### Admin Panel
- ✅ **`src/AdminHero.tsx`** - Already configured and working
- ✅ **`src/AdminShell.tsx`** - Hero link already in navigation
- ✅ **`.env`** - Already configured with API base and database

### Backend
- ✅ **`models/Hero.js`** - Schema already exists
- ✅ **`controllers/heroController.js`** - Controllers already implemented
- ✅ **`routes/heroRoutes.js`** - Routes already configured
- ✅ **`config/tenantConfig.js`** - graphicdesign tenant already configured

## 🚀 How to Use

### 1. Add Sample Data to MongoDB

Use the admin panel at `https://your-admin-url.com/hero` or add data directly to MongoDB:

**Collection:** `heroes` (in `graphicdesign` database)

**Sample Document (English):**
```json
{
  "lang": "en",
  "title": "Transform Your Brand with Stunning Graphic Design",
  "subtitle": "Professional graphic design services that elevate your brand identity and captivate your audience.",
  "tagline": "✨ Premium Design Services",
  "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
  "ctaPrimary": "Book Free Consultation",
  "urgency": "🔥 Limited slots available this month",
  "stats": {
    "clients": "500+",
    "costSaved": "70%",
    "rating": "4.9/5"
  }
}
```

### 2. Access Admin Panel

1. Go to: `https://your-admin-url.com/hero`
2. Login with admin credentials
3. Select language (EN or DE)
4. Edit hero content:
   - Title
   - Subtitle
   - Tagline (badge text)
   - Image URL
   - CTA Primary button text
   - Urgency text
   - Stats (clients, cost saved, rating)
5. Click "Save Changes"

### 3. Frontend Display

The frontend will automatically:
- Fetch hero data from the API
- Use the correct tenant ID (`graphicdesign`)
- Display content based on user's language
- Fall back to default translations if no data exists

## 🔧 Environment Variables

### Frontend (`frontend/.env`)
```env
VITE_API_BASE=https://api.don-va.com
VITE_DATABASE=graphicdesign
```

### Admin (`admin/.env`)
```env
VITE_API_BASE=https://api.don-va.com
VITE_DATABASE=graphicdesign
```

## 📡 API Endpoints

### Public Endpoint
```
GET /api/hero?lang=en
Headers: X-Tenant-ID: graphicdesign
```

### Admin Endpoints
```
GET /api/admin/hero?lang=en
Headers: 
  X-Tenant-ID: graphicdesign
  Authorization: Bearer <admin-token>

POST /api/admin/hero
Headers: 
  X-Tenant-ID: graphicdesign
  Authorization: Bearer <admin-token>
Body: { lang: "en", hero: {...} }
```

## 🎨 Customization

To customize for different tenants:

1. Update `.env` file with different `VITE_DATABASE` value
2. Ensure tenant exists in `backend/config/tenantConfig.js`
3. Add hero data for that tenant in MongoDB

## ✨ Features

- ✅ Multi-language support (EN/DE)
- ✅ Real-time data fetching
- ✅ Tenant-based data isolation
- ✅ Admin panel for easy editing
- ✅ Fallback to default content
- ✅ Image preview in admin
- ✅ Validation before saving
- ✅ Unsaved changes warning

## 🐛 Troubleshooting

**Hero not displaying data:**
1. Check browser console for errors
2. Verify `.env` file exists in frontend folder
3. Ensure MongoDB has data for the tenant
4. Check API is accessible at `VITE_API_BASE`

**Admin panel not saving:**
1. Verify admin token is valid
2. Check `.env` has correct `VITE_DATABASE`
3. Ensure backend is running
4. Check MongoDB connection

## 📝 Next Steps

To integrate other components similarly:
1. Create `.env` in frontend (already done)
2. Update component to fetch from API
3. Add tenant ID header in fetch request
4. Remove hardcoded data
5. Add fallback to translation keys

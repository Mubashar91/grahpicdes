# How to Add Hero Data - Step by Step

## Method 1: Using Admin Panel (Easiest) ⭐

### Step 1: Access Admin Panel
1. Open browser and go to your admin URL
2. Login with admin credentials

### Step 2: Navigate to Hero Section
1. Click on "Hero" in the left sidebar
2. You'll see the Hero management interface

### Step 3: Select Language
1. Use the language dropdown (top right)
2. Select "English" or "Deutsch"

### Step 4: Fill in Hero Data

**For English (en):**
- **Title:** Transform Your Brand with Stunning Graphic Design
- **Subtitle:** Professional graphic design services that elevate your brand identity and captivate your audience. From logos to complete brand systems.
- **Tagline:** ✨ Premium Design Services
- **Image URL:** https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop
- **CTA Primary:** Book Free Consultation
- **Urgency Text:** 🔥 Limited slots available this month
- **Stats - Clients:** 500+
- **Stats - Cost Saved:** 70%
- **Stats - Rating:** 4.9/5

**For German (de):**
- **Title:** Verwandeln Sie Ihre Marke mit atemberaubendem Grafikdesign
- **Subtitle:** Professionelle Grafikdesign-Dienstleistungen, die Ihre Markenidentität verbessern und Ihr Publikum fesseln.
- **Tagline:** ✨ Premium-Design-Services
- **Image URL:** https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop
- **CTA Primary:** Kostenlose Beratung buchen
- **Urgency Text:** 🔥 Begrenzte Plätze verfügbar in diesem Monat
- **Stats - Clients:** 500+
- **Stats - Cost Saved:** 70%
- **Stats - Rating:** 4.9/5

### Step 5: Save
1. Click "Save Changes" button
2. Wait for success message
3. Repeat for other language if needed

---

## Method 2: Using MongoDB Compass

### Step 1: Connect to MongoDB
1. Open MongoDB Compass
2. Connect using connection string:
   ```
   mongodb+srv://mmubasharshahzad40_db_user:lecX9I03UTMWTnxn@cluster0.9r3kmcz.mongodb.net/
   ```

### Step 2: Select Database
1. Find and click on `graphicdesign` database
2. Look for `heroes` collection (create if doesn't exist)

### Step 3: Insert English Document
Click "ADD DATA" → "Insert Document" and paste:

```json
{
  "lang": "en",
  "title": "Transform Your Brand with Stunning Graphic Design",
  "subtitle": "Professional graphic design services that elevate your brand identity and captivate your audience. From logos to complete brand systems.",
  "tagline": "✨ Premium Design Services",
  "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
  "ctaPrimary": "Book Free Consultation",
  "urgency": "🔥 Limited slots available this month",
  "stats": {
    "clients": "500+",
    "costSaved": "70%",
    "rating": "4.9/5"
  },
  "createdAt": { "$date": "2024-01-01T00:00:00.000Z" },
  "updatedAt": { "$date": "2024-01-01T00:00:00.000Z" }
}
```

### Step 4: Insert German Document
Click "ADD DATA" → "Insert Document" and paste:

```json
{
  "lang": "de",
  "title": "Verwandeln Sie Ihre Marke mit atemberaubendem Grafikdesign",
  "subtitle": "Professionelle Grafikdesign-Dienstleistungen, die Ihre Markenidentität verbessern und Ihr Publikum fesseln. Von Logos bis zu kompletten Markensystemen.",
  "tagline": "✨ Premium-Design-Services",
  "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
  "ctaPrimary": "Kostenlose Beratung buchen",
  "urgency": "🔥 Begrenzte Plätze verfügbar in diesem Monat",
  "stats": {
    "clients": "500+",
    "costSaved": "70%",
    "rating": "4.9/5"
  },
  "createdAt": { "$date": "2024-01-01T00:00:00.000Z" },
  "updatedAt": { "$date": "2024-01-01T00:00:00.000Z" }
}
```

### Step 5: Verify
1. Refresh the collection
2. You should see 2 documents (en and de)

---

## Method 3: Using MongoDB Shell

### Step 1: Connect to MongoDB
```bash
mongosh "mongodb+srv://cluster0.9r3kmcz.mongodb.net/" --username mmubasharshahzad40_db_user
```

### Step 2: Switch to Database
```javascript
use graphicdesign
```

### Step 3: Insert Documents
```javascript
db.heroes.insertMany([
  {
    lang: "en",
    title: "Transform Your Brand with Stunning Graphic Design",
    subtitle: "Professional graphic design services that elevate your brand identity and captivate your audience. From logos to complete brand systems.",
    tagline: "✨ Premium Design Services",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    ctaPrimary: "Book Free Consultation",
    urgency: "🔥 Limited slots available this month",
    stats: {
      clients: "500+",
      costSaved: "70%",
      rating: "4.9/5"
    },
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    lang: "de",
    title: "Verwandeln Sie Ihre Marke mit atemberaubendem Grafikdesign",
    subtitle: "Professionelle Grafikdesign-Dienstleistungen, die Ihre Markenidentität verbessern und Ihr Publikum fesseln. Von Logos bis zu kompletten Markensystemen.",
    tagline: "✨ Premium-Design-Services",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    ctaPrimary: "Kostenlose Beratung buchen",
    urgency: "🔥 Begrenzte Plätze verfügbar in diesem Monat",
    stats: {
      clients: "500+",
      costSaved: "70%",
      rating: "4.9/5"
    },
    createdAt: new Date(),
    updatedAt: new Date()
  }
])
```

### Step 4: Verify
```javascript
db.heroes.find().pretty()
```

---

## ✅ Verification

After adding data, verify it's working:

1. **Check Frontend:**
   - Visit your website
   - Hero section should display the data from database
   - Switch language to see German version

2. **Check Admin Panel:**
   - Go to `/hero` in admin panel
   - Select language
   - You should see the data you added
   - Try editing and saving

3. **Check API:**
   - Open browser and go to:
     ```
     https://api.don-va.com/api/hero?lang=en
     ```
   - Add header: `X-Tenant-ID: graphicdesign`
   - You should see JSON response with hero data

---

## 🎨 Customizing Images

### Free Image Sources:
1. **Unsplash:** https://unsplash.com/s/photos/graphic-design
2. **Pexels:** https://www.pexels.com/search/graphic%20design/
3. **Pixabay:** https://pixabay.com/images/search/graphic%20design/

### Image Requirements:
- Format: JPG or PNG
- Recommended size: 1920x1080 or larger
- Aspect ratio: 16:9 or similar
- Must be HTTPS URL

### Example URLs:
```
https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop
https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2070&auto=format&fit=crop
https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=2070&auto=format&fit=crop
```

---

## 🚨 Common Issues

**Issue:** Data not showing on frontend
- **Solution:** Clear browser cache and refresh
- **Solution:** Check `.env` file has correct `VITE_DATABASE=graphicdesign`
- **Solution:** Restart frontend dev server

**Issue:** Can't save in admin panel
- **Solution:** Check admin token is valid
- **Solution:** Verify backend is running
- **Solution:** Check MongoDB connection

**Issue:** Wrong language showing
- **Solution:** Check browser language settings
- **Solution:** Verify both `en` and `de` documents exist in database

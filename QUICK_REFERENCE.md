# 🚀 Hero Integration - Quick Reference Card

## 📋 Essential Information

### Environment Variables
```env
# frontend/.env
VITE_API_BASE=https://api.don-va.com
VITE_DATABASE=graphicdesign
```

### API Endpoints
```
Public:  GET  /api/hero?lang=en
Admin:   GET  /api/admin/hero?lang=en
Admin:   POST /api/admin/hero
```

### Headers Required
```
X-Tenant-ID: graphicdesign
Authorization: Bearer <token>  (admin only)
```

### Database Info
```
Database:   graphicdesign
Collection: heroes
Documents:  2 (en, de)
```

---

## ⚡ Quick Commands

### Restart Frontend
```bash
cd frontend
npm run dev
```

### Check Environment
```bash
cat frontend/.env
```

### Test API
```bash
curl -H "X-Tenant-ID: graphicdesign" \
  https://api.don-va.com/api/hero?lang=en
```

---

## 🎯 Quick Actions

### Add Data (Admin Panel)
1. Go to `/hero`
2. Select language
3. Fill form
4. Save

### Add Data (MongoDB)
1. Open Compass
2. Connect to cluster
3. Database: `graphicdesign`
4. Collection: `heroes`
5. Insert document

### Verify Integration
1. Visit frontend
2. Check Hero section
3. Should show DB data
4. Switch language
5. Should update

---

## 🔍 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Shows translations | Check `.env`, restart server |
| Won't save | Check admin token |
| Wrong language | Check both docs exist in DB |
| No image | Check URL is HTTPS |
| API error | Check tenant ID header |

---

## 📁 Key Files

```
frontend/.env                    ← Environment config
frontend/src/components/Hero.tsx ← Updated component
admin/src/AdminHero.tsx          ← Admin interface
backend/models/Hero.js           ← Database schema
HERO_SAMPLE_DATA.js              ← Sample data
```

---

## 🎨 Sample Data (Copy-Paste Ready)

### English
```json
{
  "lang": "en",
  "title": "Transform Your Brand with Stunning Graphic Design",
  "subtitle": "Professional graphic design services that elevate your brand identity.",
  "tagline": "✨ Premium Design Services",
  "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071",
  "ctaPrimary": "Book Free Consultation",
  "urgency": "🔥 Limited slots available",
  "stats": {
    "clients": "500+",
    "costSaved": "70%",
    "rating": "4.9/5"
  }
}
```

### German
```json
{
  "lang": "de",
  "title": "Verwandeln Sie Ihre Marke mit atemberaubendem Grafikdesign",
  "subtitle": "Professionelle Grafikdesign-Dienstleistungen.",
  "tagline": "✨ Premium-Design-Services",
  "image": "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071",
  "ctaPrimary": "Kostenlose Beratung buchen",
  "urgency": "🔥 Begrenzte Plätze verfügbar",
  "stats": {
    "clients": "500+",
    "costSaved": "70%",
    "rating": "4.9/5"
  }
}
```

---

## ✅ Quick Checklist

- [ ] `.env` file created in frontend
- [ ] Frontend server restarted
- [ ] Data added via admin panel
- [ ] Frontend shows DB data
- [ ] Both languages work
- [ ] Images display correctly
- [ ] Stats show correctly
- [ ] No console errors

---

## 🔗 Documentation Links

- **Full Guide:** `HERO_INTEGRATION_README.md`
- **How to Add Data:** `HOW_TO_ADD_HERO_DATA.md`
- **Architecture:** `ARCHITECTURE_DIAGRAM.md`
- **Testing:** `VERIFICATION_CHECKLIST.md`
- **Overview:** `README_HERO_INTEGRATION.md`

---

## 💡 Pro Tips

1. **Always restart** dev server after changing `.env`
2. **Use HTTPS** URLs for images
3. **Test both languages** before going live
4. **Keep sample data** for reference
5. **Check console** for errors first

---

## 🆘 Emergency Contacts

**Issue:** Frontend not showing data
**Fix:** Check `.env` exists, restart server

**Issue:** Admin won't save
**Fix:** Check admin token, verify backend running

**Issue:** API returns 404
**Fix:** Check tenant ID header, verify DB has data

---

## 📊 Status Indicators

### ✅ Working Correctly
- Frontend shows database content
- Admin panel can edit and save
- Both languages display correctly
- Images load properly
- No console errors

### ⚠️ Needs Attention
- Shows translation keys instead of DB data
- Admin panel shows errors
- Only one language works
- Images don't load
- Console shows errors

### ❌ Not Working
- Hero section blank
- Admin panel won't load
- API returns errors
- Database connection fails
- Server won't start

---

## 🎯 Success Criteria

**Integration is successful when:**
1. Admin can edit hero content
2. Changes appear on frontend immediately
3. Both EN and DE languages work
4. Images display correctly
5. Stats show correct values
6. No errors in console
7. Fallback works if no data

---

## 📞 Quick Support

1. Check this reference card
2. Review `VERIFICATION_CHECKLIST.md`
3. Read `HERO_INTEGRATION_README.md`
4. Check browser console for errors
5. Verify `.env` file contents

---

**Last Updated:** 2024
**Version:** 1.0
**Status:** ✅ Production Ready

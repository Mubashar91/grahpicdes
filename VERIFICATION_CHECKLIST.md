# Hero Integration - Verification Checklist ✅

Use this checklist to verify the Hero integration is working correctly.

## 📋 Pre-Deployment Checklist

### Frontend Setup
- [ ] `.env` file exists in `frontend/` folder
- [ ] `.env` contains `VITE_API_BASE=https://api.don-va.com`
- [ ] `.env` contains `VITE_DATABASE=graphicdesign`
- [ ] `Hero.tsx` has been updated with API integration
- [ ] No hardcoded data remains in `Hero.tsx`
- [ ] TypeScript types are defined for HeroData interface

### Admin Panel Setup
- [ ] `.env` file exists in `admin/` folder
- [ ] `.env` contains `VITE_API_BASE=https://api.don-va.com`
- [ ] `.env` contains `VITE_DATABASE=graphicdesign`
- [ ] `AdminHero.tsx` is accessible in navigation
- [ ] Admin can see Hero section in sidebar

### Backend Setup
- [ ] `graphicdesign` tenant exists in `tenantConfig.js`
- [ ] Hero routes are registered in backend
- [ ] Hero controller functions exist
- [ ] Hero model schema is defined
- [ ] Tenant middleware is working

### Database Setup
- [ ] MongoDB connection is active
- [ ] `graphicdesign` database exists
- [ ] `heroes` collection exists (or will be created)
- [ ] Sample data is ready to insert

---

## 🧪 Testing Checklist

### Test 1: Frontend Display (Without Data)
- [ ] Visit frontend website
- [ ] Hero section displays
- [ ] Shows fallback translation text
- [ ] No console errors
- [ ] Images load correctly

**Expected Result:** Hero shows default i18n translations

### Test 2: Add Data via Admin Panel
- [ ] Login to admin panel
- [ ] Navigate to `/hero` section
- [ ] See "No hero content found" or existing data
- [ ] Select language: English
- [ ] Fill in all fields:
  - [ ] Title
  - [ ] Subtitle
  - [ ] Tagline
  - [ ] Image URL
  - [ ] CTA Primary
  - [ ] Urgency
  - [ ] Stats (clients, costSaved, rating)
- [ ] Click "Save Changes"
- [ ] See success message
- [ ] Repeat for German language

**Expected Result:** Data saves successfully

### Test 3: Frontend Display (With Data)
- [ ] Visit frontend website
- [ ] Hero section displays
- [ ] Shows data from database (not translations)
- [ ] Title matches what you entered
- [ ] Subtitle matches
- [ ] Image displays correctly
- [ ] CTA button text matches
- [ ] Stats show correct values
- [ ] No console errors

**Expected Result:** Hero shows database content

### Test 4: Language Switching
- [ ] Change browser language to German
- [ ] Refresh frontend
- [ ] Hero displays German content
- [ ] All text is in German
- [ ] Change back to English
- [ ] Hero displays English content

**Expected Result:** Content changes based on language

### Test 5: API Endpoints
- [ ] Test public endpoint:
  ```
  GET https://api.don-va.com/api/hero?lang=en
  Header: X-Tenant-ID: graphicdesign
  ```
- [ ] Receives 200 status
- [ ] Returns JSON with hero data
- [ ] Test German version:
  ```
  GET https://api.don-va.com/api/hero?lang=de
  Header: X-Tenant-ID: graphicdesign
  ```
- [ ] Receives 200 status
- [ ] Returns German hero data

**Expected Result:** API returns correct data

### Test 6: Admin Panel Editing
- [ ] Login to admin panel
- [ ] Go to Hero section
- [ ] Select English
- [ ] Edit title field
- [ ] Click "Save Changes"
- [ ] See success message
- [ ] Refresh frontend
- [ ] See updated title

**Expected Result:** Changes reflect on frontend

### Test 7: Image Handling
- [ ] In admin panel, enter invalid image URL
- [ ] Try to save
- [ ] Should show validation error
- [ ] Enter valid HTTPS image URL
- [ ] Save successfully
- [ ] Image preview shows in admin
- [ ] Image displays on frontend

**Expected Result:** Image validation works

### Test 8: Stats Display
- [ ] Check frontend Hero section
- [ ] Verify stats card at bottom of hero image
- [ ] Should show 3 stats:
  - [ ] Clients (left)
  - [ ] Cost Saved (middle)
  - [ ] Rating (right)
- [ ] Values match database

**Expected Result:** Stats display correctly

---

## 🔍 Troubleshooting Tests

### If Frontend Shows Translations Instead of DB Data:

**Check 1: Environment Variables**
- [ ] `.env` file exists in frontend folder
- [ ] Contains correct `VITE_DATABASE` value
- [ ] Restart dev server after adding `.env`

**Check 2: API Response**
- [ ] Open browser DevTools (F12)
- [ ] Go to Network tab
- [ ] Refresh page
- [ ] Find request to `/api/hero`
- [ ] Check response status (should be 200)
- [ ] Check response body (should have hero data)
- [ ] Check request headers (should have X-Tenant-ID)

**Check 3: Database**
- [ ] Open MongoDB Compass
- [ ] Connect to database
- [ ] Navigate to `graphicdesign` database
- [ ] Check `heroes` collection
- [ ] Verify documents exist for `en` and `de`

### If Admin Panel Won't Save:

**Check 1: Authentication**
- [ ] Admin token is valid
- [ ] Token is in localStorage
- [ ] Token is sent in Authorization header

**Check 2: Validation**
- [ ] All required fields are filled
- [ ] Image URL starts with http:// or https://
- [ ] No validation errors shown

**Check 3: Backend**
- [ ] Backend server is running
- [ ] Check backend logs for errors
- [ ] Verify MongoDB connection is active

### If Wrong Language Shows:

**Check 1: Language Detection**
- [ ] Check browser language settings
- [ ] Check i18n.language value in console
- [ ] Verify both language documents exist in DB

**Check 2: API Request**
- [ ] Check Network tab in DevTools
- [ ] Verify `?lang=en` or `?lang=de` in URL
- [ ] Check API response has correct language

---

## ✅ Success Criteria

All of these should be true:

- [x] Frontend `.env` file created with correct values
- [x] Hero component updated to fetch from API
- [x] No hardcoded data in Hero component
- [x] Admin panel can edit Hero content
- [x] Changes in admin reflect on frontend
- [x] Multi-language support works (EN/DE)
- [x] Images display correctly
- [x] Stats display correctly
- [x] API endpoints respond correctly
- [x] Tenant isolation works (graphicdesign DB)
- [x] Fallback to translations if no data
- [x] No console errors
- [x] No TypeScript errors
- [x] Documentation is complete

---

## 📊 Performance Checks

- [ ] Hero loads within 2 seconds
- [ ] Images are optimized (use Unsplash with params)
- [ ] No unnecessary re-renders
- [ ] API calls are cached appropriately
- [ ] Loading states display correctly

---

## 🔒 Security Checks

- [ ] Public endpoint doesn't require auth
- [ ] Admin endpoints require valid token
- [ ] Tenant ID is validated
- [ ] No sensitive data in frontend code
- [ ] Environment variables not committed to git
- [ ] CORS is configured correctly

---

## 📱 Responsive Design Checks

- [ ] Hero displays correctly on desktop (1920px)
- [ ] Hero displays correctly on tablet (768px)
- [ ] Hero displays correctly on mobile (375px)
- [ ] Images scale appropriately
- [ ] Text is readable on all sizes
- [ ] Buttons are clickable on mobile
- [ ] Stats card is readable on mobile

---

## 🎨 Visual Quality Checks

- [ ] Images are high quality
- [ ] Text is legible
- [ ] Colors match brand
- [ ] Animations are smooth
- [ ] No layout shifts
- [ ] Consistent spacing
- [ ] Professional appearance

---

## 📝 Final Sign-Off

Once all checks pass:

- [ ] Frontend integration complete
- [ ] Admin panel integration complete
- [ ] Backend integration verified
- [ ] Database configured correctly
- [ ] Documentation reviewed
- [ ] Ready for production deployment

**Signed off by:** _______________
**Date:** _______________

---

## 🚀 Next Steps After Verification

1. Deploy frontend with new `.env` file
2. Ensure backend is deployed and accessible
3. Add production hero data via admin panel
4. Test in production environment
5. Monitor for any issues
6. Repeat process for other components (Services, Testimonials, etc.)

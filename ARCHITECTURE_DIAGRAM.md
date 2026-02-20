# Hero Component Architecture

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         MONGODB ATLAS                            │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Database: graphicdesign                                │    │
│  │  ┌──────────────────────────────────────────────────┐  │    │
│  │  │  Collection: heroes                               │  │    │
│  │  │  ┌────────────────┐  ┌────────────────┐         │  │    │
│  │  │  │  Document (en) │  │  Document (de) │         │  │    │
│  │  │  │  lang: "en"    │  │  lang: "de"    │         │  │    │
│  │  │  │  title: "..."  │  │  title: "..."  │         │  │    │
│  │  │  │  subtitle: ... │  │  subtitle: ... │         │  │    │
│  │  │  │  stats: {...}  │  │  stats: {...}  │         │  │    │
│  │  │  └────────────────┘  └────────────────┘         │  │    │
│  │  └──────────────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    (MongoDB Connection)
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API (Node.js/Express)                 │
│  URL: https://api.don-va.com                                     │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Tenant Middleware                                      │    │
│  │  • Reads X-Tenant-ID header                            │    │
│  │  • Routes to correct database (graphicdesign)          │    │
│  └────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Routes                                                 │    │
│  │  • GET  /api/hero?lang=en        (Public)             │    │
│  │  • GET  /api/admin/hero?lang=en  (Admin)              │    │
│  │  • POST /api/admin/hero          (Admin)              │    │
│  └────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Controllers (heroController.js)                       │    │
│  │  • getHero()        - Fetch hero data                  │    │
│  │  • getHeroAdmin()   - Admin fetch                      │    │
│  │  • upsertHero()     - Create/Update                    │    │
│  └────────────────────────────────────────────────────────┘    │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Models (Hero.js)                                      │    │
│  │  • HeroSchema - Mongoose schema definition            │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
           ↕                                    ↕
    (Public API)                         (Admin API + Auth)
           ↕                                    ↕
┌──────────────────────────┐    ┌──────────────────────────────┐
│   FRONTEND (React)       │    │   ADMIN PANEL (React)        │
│   User-facing website    │    │   Content management         │
├──────────────────────────┤    ├──────────────────────────────┤
│  .env                    │    │  .env                        │
│  VITE_API_BASE=          │    │  VITE_API_BASE=              │
│    api.don-va.com        │    │    api.don-va.com            │
│  VITE_DATABASE=          │    │  VITE_DATABASE=              │
│    graphicdesign         │    │    graphicdesign             │
├──────────────────────────┤    ├──────────────────────────────┤
│  Hero.tsx                │    │  AdminHero.tsx               │
│  • Fetches from API      │    │  • Edit interface            │
│  • Displays content      │    │  • Language selector         │
│  • Multi-language        │    │  • Form validation           │
│  • Fallback to i18n      │    │  • Save to database          │
└──────────────────────────┘    └──────────────────────────────┘
```

## 🔄 Data Flow Diagram

### Frontend User Flow
```
User visits website
       ↓
Hero component mounts
       ↓
useEffect triggers
       ↓
Fetch API call
  • URL: /api/hero?lang=en
  • Header: X-Tenant-ID: graphicdesign
       ↓
Backend receives request
       ↓
Tenant middleware processes
       ↓
Routes to graphicdesign DB
       ↓
Query: heroes.findOne({ lang: "en" })
       ↓
Returns hero document
       ↓
Frontend receives data
       ↓
State updates (setHeroData)
       ↓
Component re-renders with DB data
       ↓
User sees dynamic content
```

### Admin Panel Flow
```
Admin logs in
       ↓
Navigates to /hero
       ↓
AdminHero component loads
       ↓
Fetches existing data
  • URL: /api/admin/hero?lang=en
  • Header: X-Tenant-ID: graphicdesign
  • Header: Authorization: Bearer <token>
       ↓
Displays in form fields
       ↓
Admin edits content
       ↓
Admin clicks "Save"
       ↓
POST request to /api/admin/hero
  • Body: { lang: "en", hero: {...} }
  • Header: X-Tenant-ID: graphicdesign
  • Header: Authorization: Bearer <token>
       ↓
Backend validates token
       ↓
Backend validates data
       ↓
Upsert to MongoDB
  • findOneAndUpdate({ lang: "en" })
       ↓
Returns updated document
       ↓
Admin sees success message
       ↓
Frontend users see updated content
```

## 🔐 Security Flow

```
┌─────────────────────────────────────────┐
│  Public Endpoint (No Auth Required)     │
│  GET /api/hero?lang=en                  │
│  • Anyone can read                      │
│  • Read-only access                     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  Admin Endpoints (Auth Required)        │
│  GET/POST /api/admin/hero               │
│  ┌───────────────────────────────────┐  │
│  │  1. Check Authorization header    │  │
│  │  2. Verify Bearer token           │  │
│  │  3. Validate admin permissions    │  │
│  │  4. Allow/Deny request            │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## 🌍 Multi-Tenant Architecture

```
Request with X-Tenant-ID: graphicdesign
              ↓
┌─────────────────────────────────────────┐
│  Tenant Middleware                      │
│  • Reads X-Tenant-ID header             │
│  • Looks up in tenantConfig.js          │
│  • Finds: graphicdesign → DB config     │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│  MongoDB Connection Pool                │
│  • Connects to graphicdesign DB         │
│  • Isolates data per tenant             │
│  • Returns tenant-specific model        │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│  Database: graphicdesign                │
│  Collections:                           │
│  • heroes                               │
│  • services                             │
│  • testimonials                         │
│  • blogs                                │
│  • etc.                                 │
└─────────────────────────────────────────┘
```

## 📊 Component State Management

```
Hero Component State:
┌─────────────────────────────────────────┐
│  const [heroData, setHeroData]          │
│  • Stores fetched hero data             │
│  • Type: HeroData | null                │
│  • Updates on API response              │
├─────────────────────────────────────────┤
│  const [loading, setLoading]            │
│  • Tracks fetch status                  │
│  • Shows loading state                  │
│  • Type: boolean                        │
├─────────────────────────────────────────┤
│  useEffect(() => {                      │
│    fetchHeroData()                      │
│  }, [i18n.language])                    │
│  • Triggers on language change          │
│  • Re-fetches data for new language     │
└─────────────────────────────────────────┘

Render Logic:
┌─────────────────────────────────────────┐
│  {heroData?.title || t("hero.title")}   │
│  • Uses DB data if available            │
│  • Falls back to translation key        │
│  • Ensures content always displays      │
└─────────────────────────────────────────┘
```

## 🎯 Key Integration Points

1. **Environment Variables**
   - Frontend: `VITE_DATABASE=graphicdesign`
   - Admin: `VITE_DATABASE=graphicdesign`
   - Both use same tenant ID

2. **API Headers**
   - `X-Tenant-ID: graphicdesign` (required)
   - `Authorization: Bearer <token>` (admin only)

3. **Language Support**
   - Query param: `?lang=en` or `?lang=de`
   - Separate documents per language
   - Frontend auto-detects from i18n

4. **Data Structure**
   - Consistent schema across all tenants
   - Validation in backend
   - Type safety in frontend (TypeScript)

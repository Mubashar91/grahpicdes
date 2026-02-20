// MongoDB Insert Commands for Hero Data
// Database: graphicdesign
// Collection: heroes

// Insert English Hero Data
db.heroes.insertOne({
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
});

// Insert German Hero Data
db.heroes.insertOne({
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
});

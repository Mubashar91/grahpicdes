import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Minimal resources covering Navbar and a few common strings.
// You can expand these objects over time to translate more of the site.
const resources = {
  en: {
    translation: {
      brand: "DesignHub",
      nav: {
        services: "Services",
        howItWorks: "How It Works",
        pricing: "Pricing",
        testimonials: "Testimonials",
        faq: "FAQ"
      },
      actions: {
        startProject: "Start Project"
      },
      aria: {
        toggleLanguage: "Toggle language",
        toggleTheme: "Toggle theme",
        toggleMenu: "Toggle menu"
      },
      services: {
        badge: "Our Design Services",
        titlePrefix: "Creative Services That",
        titleHighlight: "Elevate",
        titleSuffix: "Your Brand",
        subtitle: "From brand identity to digital experiences—comprehensive design solutions that make your brand memorable and drive real results.",
        items: {
          brandIdentity: {
            title: "Brand Identity Design",
            description: "Complete brand systems including logos, color palettes, typography, and brand guidelines that make you unforgettable",
            benefit: "Stand out boldly"
          },
          uiux: {
            title: "UI/UX Design",
            description: "User-centered interfaces and experiences that are beautiful, intuitive, and conversion-focused for web and mobile",
            benefit: "Delight users"
          },
          marketing: {
            title: "Marketing Materials",
            description: "Eye-catching brochures, flyers, social media graphics, presentations, and print designs that drive engagement",
            benefit: "Boost engagement"
          },
          digital: {
            title: "Digital Design",
            description: "Website designs, landing pages, email templates, and digital ads optimized for modern devices and platforms",
            benefit: "Convert visitors"
          },
          motion: {
            title: "Motion Graphics",
            description: "Animated logos, explainer videos, social media animations, and motion design that brings your brand to life",
            benefit: "Captivate audiences"
          },
          consulting: {
            title: "Creative Consulting",
            description: "Strategic design direction, brand audits, creative workshops, and ongoing design support for your team",
            benefit: "Expert guidance"
          }
        }
      },
      how: {
        badge: "Design Process in 4 Steps",
        titlePrefix: "How We",
        titleHighlight: "Create",
        subtitle: "From concept to delivery in 3–7 days for most projects. Collaborative process, stunning results, and exceptional quality.",
        steps: [
          {
            step: "Step 1",
            title: "Discovery & Strategy",
            description: "We dive deep into your brand, goals, and target audience. Define creative direction, style preferences, and project scope."
          },
          {
            step: "Step 2",
            title: "Concept & Design",
            description: "Our designers create initial concepts and mockups. You review and provide feedback to refine the creative direction."
          },
          {
            step: "Step 3",
            title: "Refinement & Polish",
            description: "We iterate based on your feedback, perfecting every detail. Multiple revision rounds ensure the design exceeds expectations."
          },
          {
            step: "Step 4",
            title: "Delivery & Launch",
            description: "Final files delivered in all required formats. Ongoing support available for updates, variations, and new projects."
          }
        ],
        cta: "Get Free Mockup"
      }
      ,
      faq: {
        badge: "Got Questions?",
        titlePrefix: "Frequently Asked",
        titleHighlight: "Questions",
        subtitle: "Everything you need to know about our services. Can't find what you're looking for? Chat with us.",
        items: [
          { question: "How long do design projects take?", answer: "Most brand or website projects take 2–6 weeks depending on scope. Smaller deliverables (social kits, one‑pagers) are typically 3–7 days. We share a clear timeline after Discovery." },
          { question: "How many revisions are included?", answer: "Every project includes at least 2–3 revision rounds. We also offer iterative sprints for UI/UX so you can review and refine weekly. Additional rounds can be added if needed." },
          { question: "What deliverables do we receive?", answer: "You receive editable source files plus ready‑to‑use exports: Figma files for UI/UX, vector logos (AI/SVG/PDF), images (PNG/JPG/WebP), motion exports (MP4/WEBM), and a brand guideline if applicable." },
          { question: "Do we own the final designs?", answer: "Yes. Upon final payment you receive full usage rights to the approved deliverables. We can also transfer font or stock licenses to your account if required." },
          { question: "Which tools do you use?", answer: "We primarily design in Figma, Adobe Illustrator, Photoshop, and After Effects. For collaboration we use comments/prototypes and export handoff specs for your developers." },
          { question: "Can you work with our existing brand and dev team?", answer: "Absolutely. We extend in‑house teams, follow your brand guidelines, and provide component specs and assets so engineering can ship quickly and accurately." },
          { question: "Do you take rush projects?", answer: "Yes—subject to availability. Rush fees may apply for compressed timelines, but we’ll propose a pragmatic plan to hit critical milestones on time." }
        ],
        trust1Title: "Data Security & Confidentiality",
        trust1Desc: "NDA on request, least‑privilege access, encrypted transfer, and audit logs available for sensitive workflows.",
        trust2Title: "Complete Data Ops",
        trust2Desc: "Intake • Cleaning • Validation • Deduping • QA • Delivery • Maintenance",
        stillHaveQuestions: "Still have questions?",
        contactSupport: "Contact Support",
        viewPricing: "View Pricing",
      },
      pricing: {
        badge: "Transparent Pricing",
        titlePrefix: "Simple,",
        titleHighlight: "Usage-Based",
        titleSuffix: "Packages",
        subtitle: "Choose a data entry package sized to your volume. Scale anytime. No hidden fees.",
        plans: {
          starter: {
            name: "Starter",
            hours: "Up to 1k records/mo",
            features: [
              "Template setup + field mapping",
              "Manual entry with validation",
              "Basic cleaning & deduping",
              "Delivery: CSV/Sheets",
              "Email support"
            ]
          },
          growth: {
            name: "Growth",
            hours: "Up to 10k records/mo",
            badge: "Most Popular",
            features: [
              "Everything in Starter",
              "OCR-assisted docs & forms",
              "Bulk updates & imports",
              "QA double-check (second pass)",
              "Priority turnaround",
              "Priority support"
            ]
          },
          enterprise: {
            name: "Enterprise",
            hours: "50k+ records & custom",
            badge: "Best Value",
            features: [
              "Everything in Growth",
              "Custom workflows & SLAs",
              "CRM/DB integrations",
              "Ongoing maintenance",
              "Dedicated account manager",
              "Custom dashboards & reporting"
            ]
          }
        },
        noSetupFee: "No setup fee",
        setupFeeSuffix: "setup fee",
        perMonth: "/mo",
        planTag: "Data Entry",
        cta: "Get Free Sample",
        footerText: "All plans are billed monthly with no long-term contracts. Upgrade or downgrade anytime. Typical turnaround 24–72h depending on volume."
      },
      hero: {
        badge: "Trusted by 300+ Creative Brands Worldwide",
        titlePrefix: "Stunning Visual",
        titleHighlight: "Design Solutions",
        subtitle: "Brand identity, UI/UX design, marketing materials, and digital experiences that captivate audiences and drive results. Creative excellence delivered on time.",
        btnPrimaryFull: "Book Design Consultation (30 min)",
        btnPrimaryShort: "Book Consult",
        btnPrimaryAria: "Book a free 30-minute design consultation",
        urgency: "Free design mockup + strategy session included",
        badgeTopRated: "Top Rated",
        stats: {
          projects: "Projects Delivered",
          turnaround: "Avg Turnaround",
          satisfaction: "Client Satisfaction"
        }
      },
      final: {
        badge: "Start Your Data Entry Today",
        titleLine1: "Ready for Clean,",
        titleLine2: "Accurate Data?",
        subtitle: "Get spreadsheet‑style data delivered in 24–72 hours",
        benefits: [
          "Free sample included",
          "Template & field mapping",
          "99.9% accuracy QA",
          "24–72h turnaround"
        ],
        ctaPrimary: "Get Free Sample",
        ctaWhatsApp: "Quick WhatsApp Chat",
        stats: {
          projects: "Projects Delivered",
          satisfaction: "Client Satisfaction",
          turnaround: "Avg. Turnaround",
          awards: "Awards/Nominations"
        },
        trust: {
          consultTime: "15 min",
          consultText: "Free consultation",
          responseTime: "2 hours",
          responseText: "Avg. response time",
          noCommitTitle: "No commitment",
          noCommitText: "Zero pressure"
        },
        footer: "Join 500+ teams shipping clean datasets with our proven data entry workflows"
      },
      testimonials: {
        titlePrefix: "Trusted by",
        titleHighlight: "Brands That Create",
        subtitle: "Real design outcomes—premium branding, conversion‑focused UI/UX, and scroll‑stopping content.",
        items: [
          { name: "Emma Rodriguez", company: "Luxe Beauty Co.", role: "Founder", content: "Our rebrand feels premium and consistent across web, packaging, and socials. The guidelines make every new asset easy to produce.", rating: 5 },
          { name: "David Chen", company: "Peak Performance Coaching", role: "CEO", content: "The UI/UX refresh boosted conversions and made mobile actually delightful. We’re getting more qualified inquiries every week.", rating: 5 },
          { name: "Sophie Martens", company: "Urban Eats", role: "Marketing Lead", content: "Motion templates and a social kit 3×'d our output. Everything looks on‑brand—and it performs.", rating: 5 }
        ],
        caseStudyBadge: "Success Story",
        caseStudyPrefix: "Case Study:",
        caseStudyTitle: "450% Organic Traffic Growth in 6 Months",
        caseStudyDesc: "See how an e-commerce store went from 2K to 11K monthly organic visitors and turned SEO into their #1 revenue channel.",
        caseStudyCta: "View Full Case Study"
      }
    }
  },
  de: {
    translation: {
      brand: "DesignHub",
      nav: {
        services: "Leistungen",
        howItWorks: "So funktioniert es",
        pricing: "Preise",
        testimonials: "Referenzen",
        faq: "FAQ"
      },
      actions: {
        startProject: "Projekt starten"
      },
      aria: {
        toggleLanguage: "Sprache umschalten",
        toggleTheme: "Thema umschalten",
        toggleMenu: "Menü umschalten"
      },
      services: {
        badge: "Unsere Designleistungen",
        titlePrefix: "Kreative Services, die",
        titleHighlight: "begeistern",
        titleSuffix: "Ihre Marke",
        subtitle: "Von Markenidentität bis digitale Erlebnisse – umfassende Designlösungen, die im Gedächtnis bleiben und echte Ergebnisse liefern.",
        items: {
          brandIdentity: {
            title: "Brand Identity Design",
            description: "Komplette Markensysteme inklusive Logos, Farbpaletten, Typografie und Guidelines, die unvergesslich machen",
            benefit: "Mutig herausstechen"
          },
          uiux: {
            title: "UI/UX Design",
            description: "Nutzerzentrierte, schöne und konversionsstarke Interfaces und Erlebnisse für Web und Mobile",
            benefit: "Nutzer begeistern"
          },
          marketing: {
            title: "Marketing-Materialien",
            description: "Auffällige Broschüren, Flyer, Social-Grafiken, Präsentationen und Print-Designs, die Engagement steigern",
            benefit: "Engagement steigern"
          },
          digital: {
            title: "Digitales Design",
            description: "Webdesigns, Landingpages, E-Mail-Templates und digitale Ads – optimiert für moderne Geräte und Plattformen",
            benefit: "Besucher konvertieren"
          },
          motion: {
            title: "Motion Graphics",
            description: "Animierte Logos, Erklärvideos, Social-Media-Animationen und Motion-Design, das Ihre Marke zum Leben erweckt",
            benefit: "Publikum fesseln"
          },
          consulting: {
            title: "Creative Consulting",
            description: "Strategische Designrichtung, Brand-Audits, Creative-Workshops und laufende Designunterstützung für Ihr Team",
            benefit: "Expertenrat"
          }
        }
      },
      how: {
        badge: "Designprozess in 4 Schritten",
        titlePrefix: "So",
        titleHighlight: "arbeiten wir",
        subtitle: "Von Konzept bis Lieferung in 3–7 Tagen bei den meisten Projekten. Zusammenarbeit, starke Ergebnisse und Top‑Qualität.",
        steps: [
          {
            step: "Schritt 1",
            title: "Discovery & Strategie",
            description: "Wir tauchen in Marke, Ziele und Zielgruppe ein. Definieren Richtung, Stilpräferenzen und Projektumfang."
          },
          {
            step: "Schritt 2",
            title: "Konzept & Design",
            description: "Wir erstellen erste Konzepte und Mockups. Sie geben Feedback, wir verfeinern die Richtung."
          },
          {
            step: "Schritt 3",
            title: "Feinschliff",
            description: "Wir iterieren auf Basis Ihres Feedbacks. Mehrere Runden stellen sicher, dass alles überzeugt."
          },
          {
            step: "Schritt 4",
            title: "Delivery & Launch",
            description: "Finale Dateien in allen Formaten. Auf Wunsch fortlaufende Unterstützung für Updates und Varianten."
          }
        ],
        cta: "Kostenloses Mockup anfordern"
      },
      faq: {
        badge: "Haben Sie Fragen?",
        titlePrefix: "Häufig gestellte",
        titleHighlight: "Fragen",
        subtitle: "Alles, was Sie über unsere Services wissen müssen. Nicht fündig geworden? Schreiben Sie uns.",
        items: [
          { question: "Wie lange dauern Designprojekte?", answer: "Die meisten Marken- oder Website‑Projekte dauern je nach Umfang 2–6 Wochen. Kleinere Deliverables (Social‑Kits, One‑Pager) benötigen typischerweise 3–7 Tage. Nach der Discovery teilen wir einen klaren Zeitplan." },
          { question: "Wie viele Revisionen sind enthalten?", answer: "In jedem Projekt sind mindestens 2–3 Überarbeitungsrunden enthalten. Für UI/UX bieten wir iterative Sprints an, damit Sie wöchentlich prüfen und verfeinern können. Weitere Runden sind bei Bedarf möglich." },
          { question: "Welche Deliverables erhalten wir?", answer: "Sie erhalten editierbare Quelldateien sowie einsatzbereite Exporte: Figma‑Dateien für UI/UX, Vektor‑Logos (AI/SVG/PDF), Bilder (PNG/JPG/WebP), Motion‑Exporte (MP4/WEBM) und ggf. ein Brand‑Guideline‑Dokument." },
          { question: "Gehören uns die finalen Designs?", answer: "Ja. Nach der Schlusszahlung erhalten Sie volle Nutzungsrechte an den freigegebenen Deliverables. Schriften- oder Stock‑Lizenzen können wir auf Ihr Konto übertragen, falls erforderlich." },
          { question: "Welche Tools verwenden Sie?", answer: "Wir arbeiten hauptsächlich mit Figma, Adobe Illustrator, Photoshop und After Effects. Zur Zusammenarbeit nutzen wir Kommentare/Prototypen und liefern Handoff‑Spezifikationen für Ihre Entwickler." },
          { question: "Arbeiten Sie mit unserem bestehenden Brand- und Dev‑Team?", answer: "Auf jeden Fall. Wir erweitern interne Teams, halten Ihre Brand‑Guidelines ein und liefern Komponenten‑Spezifikationen und Assets, damit Engineering schnell und korrekt ausliefern kann." },
          { question: "Nehmen Sie Eilaufträge an?", answer: "Ja – je nach Verfügbarkeit. Für stark verkürzte Timelines können Eilzuschläge anfallen, aber wir schlagen einen pragmatischen Plan vor, um wichtige Meilensteine pünktlich zu erreichen." }
        ],
        trust1Title: "Datensicherheit & Vertraulichkeit",
        trust1Desc: "NDA auf Wunsch, Least‑Privilege‑Zugriff, verschlüsselte Übertragung und Audit‑Logs für sensible Workflows.",
        trust2Title: "Komplette Data‑Ops",
        trust2Desc: "Intake • Cleaning • Validation • Deduping • QA • Delivery • Maintenance",
        stillHaveQuestions: "Noch Fragen?",
        contactSupport: "Support kontaktieren",
        viewPricing: "Preise ansehen"
      },
      pricing: {
        badge: "Transparente Preise",
        titlePrefix: "Einfach,",
        titleHighlight: "verbrauchsbasiert",
        titleSuffix: "Pakete",
        subtitle: "Wählen Sie ein Paket passend zu Ihrem Volumen. Jederzeit skalieren. Keine versteckten Gebühren.",
        plans: {
          starter: {
            name: "Starter",
            hours: "Bis zu 1k Datensätze/Monat",
            features: [
              "Template‑Setup + Feldzuordnung",
              "Manuelle Eingabe mit Validierung",
              "Grundlegendes Cleaning & Deduplizieren",
              "Lieferung: CSV/Sheets",
              "E‑Mail‑Support"
            ]
          },
          growth: {
            name: "Growth",
            hours: "Bis zu 10k Datensätze/Monat",
            badge: "Am beliebtesten",
            features: [
              "Alles aus Starter",
              "OCR‑unterstützte Dokumente & Formulare",
              "Massen‑Updates & Importe",
              "QA‑Doppelcheck (zweiter Durchgang)",
              "Bevorzugte Bearbeitung",
              "Bevorzugter Support"
            ]
          },
          enterprise: {
            name: "Enterprise",
            hours: "50k+ Datensätze & Custom",
            badge: "Bestes Preis‑Leistungs‑Verhältnis",
            features: [
              "Alles aus Growth",
              "Individuelle Workflows & SLAs",
              "CRM/DB‑Integrationen",
              "Laufende Wartung",
              "Dedizierter Account‑Manager",
              "Individuelle Dashboards & Reporting"
            ]
          }
        },
        noSetupFee: "Keine Setup‑Gebühr",
        setupFeeSuffix: "Setup‑Gebühr",
        perMonth: "/Monat",
        planTag: "Datenerfassung",
        cta: "Kostenlose Probe anfordern",
        footerText: "Alle Pakete werden monatlich abgerechnet, keine langfristigen Verträge. Upgrade/Downgrade jederzeit. Übliche Bearbeitungszeit 24–72h je nach Volumen."
      },
      hero: {
        badge: "Vertrauenswürdig bei 300+ kreativen Marken weltweit",
        titlePrefix: "Atemberaubende visuelle",
        titleHighlight: "Designlösungen",
        subtitle: "Brand Identity, UI/UX, Marketing‑Materialien und digitale Erlebnisse, die überzeugen und Ergebnisse liefern. Kreative Exzellenz – pünktlich geliefert.",
        btnPrimaryFull: "Design‑Beratung buchen (30 Min)",
        btnPrimaryShort: "Beratung buchen",
        btnPrimaryAria: "Kostenlose 30‑minütige Design‑Beratung buchen",
        urgency: "Kostenloses Design‑Mockup + Strategie‑Session inklusive",
        badgeTopRated: "Top bewertet",
        stats: {
          projects: "Projekte geliefert",
          turnaround: "Durchschnittliche Bearbeitungszeit",
          satisfaction: "Kundenzufriedenheit"
        }
      },
      final: {
        badge: "Starten Sie noch heute mit der Datenerfassung",
        titleLine1: "Bereit für saubere,",
        titleLine2: "präzise Daten?",
        subtitle: "Tabellenartige Daten in 24–72 Stunden geliefert",
        benefits: [
          "Kostenlose Probe inklusive",
          "Template & Feldzuordnung",
          "99,9% Genauigkeit (QA)",
          "24–72h Durchlaufzeit"
        ],
        ctaPrimary: "Kostenlose Probe anfordern",
        ctaWhatsApp: "Schneller WhatsApp‑Chat",
        stats: {
          projects: "Gelieferte Projekte",
          satisfaction: "Kundenzufriedenheit",
          turnaround: "Ø Bearbeitungszeit",
          awards: "Auszeichnungen/Nominierungen"
        },
        trust: {
          consultTime: "15 Min",
          consultText: "Kostenlose Beratung",
          responseTime: "2 Stunden",
          responseText: "Ø Antwortzeit",
          noCommitTitle: "Keine Verpflichtung",
          noCommitText: "Kein Druck"
        },
        footer: "Schließen Sie sich 500+ Teams an, die mit unseren bewährten Workflows saubere Datensätze ausliefern"
      },
      testimonials: {
        titlePrefix: "Vertrauen von",
        titleHighlight: "Marken, die schaffen",
        subtitle: "Echte Designergebnisse – Premium‑Branding, Conversion‑fokussiertes UI/UX und Inhalte, die auffallen.",
        items: [
          { name: "Emma Rodriguez", company: "Luxe Beauty Co.", role: "Gründerin", content: "Unser Rebrand wirkt Premium und konsistent über Web, Packaging und Socials. Die Guidelines machen neue Assets super einfach.", rating: 5 },
          { name: "David Chen", company: "Peak Performance Coaching", role: "CEO", content: "Der UI/UX‑Refresh hat die Conversions erhöht und Mobile richtig angenehm gemacht. Wir bekommen wöchentlich mehr qualifizierte Anfragen.", rating: 5 },
          { name: "Sophie Martens", company: "Urban Eats", role: "Marketing Lead", content: "Motion‑Vorlagen und ein Social‑Kit haben unsere Output‑Menge verdreifacht. Alles wirkt on‑brand – und performt.", rating: 5 }
        ],
        caseStudyBadge: "Erfolgsgeschichte",
        caseStudyTitle: "450% organisches Traffic‑Wachstum in 6 Monaten",
        caseStudyDesc: "Wie ein E‑Commerce‑Shop von 2K auf 11K monatliche organische Besucher wuchs und SEO zum #1‑Kanal machte.",
        caseStudyCta: "Komplette Case Study ansehen"
      }
    }
  }
} as const;

const savedLang = typeof window !== "undefined" ? localStorage.getItem("lang") : null;

void i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang || "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    returnNull: false
  });

// Persist language on change
i18n.on("languageChanged", (lng) => {
  try {
    localStorage.setItem("lang", lng);
  } catch {}
});

export default i18n;

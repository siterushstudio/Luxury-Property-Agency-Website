/**
 * AURELIUS ESTATES — Central Configuration
 * ────────────────────────────────────────
 * Website settings edit karne ke liye ye file use karo.
 * Properties (categoryList, properties, prices, photos) → properties.js mein edit karo.
 *
 * HOW TO USE:
 * 1. Find the section you want to edit (use the headings below).
 * 2. Change the text, images, or links.
 * 3. Property changes → edit properties.js (not this file).
 * 4. Save and refresh your browser.
 *
 * When updating seo.canonicalUrl, also update robots.txt and sitemap.xml.
 */
const SITE_CONFIG = {

  // ====================================
  // SITE SETTINGS
  // ====================================
  site: {
    name: "Aurelius Estates",
    location: "Bandra West, Mumbai",
    tagline: "Curating India's most exceptional private residences.",
    logo: {
      type: "text",
      text: "Aurelius Estates",
      image: "",
      imageAlt: "Aurelius Estates Luxury Property Agency Logo",
    },
  },

  // ====================================
  // NAVIGATION SETTINGS
  // ====================================
  navbar: {
    cta: {
      label: "Schedule a Viewing",
      href: "#contact",
    },
    links: [
      { label: "About", href: "#about" },
      { label: "Properties", href: "#properties" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },

  // ====================================
  // SEO SETTINGS
  // ====================================
  seo: {
    title: "Aurelius Estates | Luxury Property Agency in Mumbai",
    description:
      "Discover exclusive villas, penthouses, and premium residences with Aurelius Estates — Mumbai's premier luxury property agency for discerning buyers and investors.",
    keywords:
      "luxury property agency mumbai, premium villas india, penthouse mumbai, luxury real estate, exclusive residences, aurelius estates, high-end property",
    canonicalUrl: "https://example.com/",
    ogImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=630&fit=crop",
    twitterHandle: "@aureliusestates",
    locale: "en_IN",
    sitemapUrl: "https://example.com/sitemap.xml",
    robots: {
      allowAll: true,
      disallow: [],
    },
  },

  // ====================================
  // THEME SETTINGS
  // ====================================
  theme: {
    mode: "dark",
    colors: {
      background: "#000000",
      backgroundSecondary: "#0A0A0A",
      backgroundElevated: "#111111",
      surface: "#0F0F0F",
      surfaceHover: "#1A1A1A",
      border: "rgba(255, 255, 255, 0.08)",
      borderStrong: "rgba(196, 169, 98, 0.35)",
      textPrimary: "#FFFFFF",
      textSecondary: "rgba(255, 255, 255, 0.72)",
      textMuted: "rgba(255, 255, 255, 0.45)",
      accent: "#C4A962",
      accentLight: "#D4BC7A",
      accentDark: "#A68B4B",
      accentGlow: "rgba(196, 169, 98, 0.18)",
      success: "#6B9E78",
      overlay: "rgba(0, 0, 0, 0.82)",
      heroOverlay: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.88) 100%)",
    },
    fonts: {
      display: "'Cormorant Garamond', Georgia, serif",
      body: "'Inter', system-ui, sans-serif",
      googleFontsUrl:
        "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap",
    },
    borderRadius: {
      sm: "0px",
      md: "0px",
      lg: "0px",
      xl: "0px",
      full: "0px",
    },
    animation: {
      duration: "0.8s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
  },

  // ====================================
  // HERO SECTION
  // ====================================
  hero: {
    eyebrow: "Luxury Property Agency · Mumbai",
    title: "Extraordinary",
    titleAccent: "Residences",
    subtitle:
      "From waterfront villas to sky-high penthouses — we represent India's most coveted addresses for buyers who accept nothing less than architectural excellence.",
    buttons: [
      { label: "Explore Properties", href: "#properties", style: "primary" },
      { label: "View Gallery", href: "#gallery", style: "secondary" },
    ],
    images: {
      desktop: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781254315/1ef87042-ad7c-4c42-979b-de59206f2619_rwizbe.png",
        alt: "Modern luxury villa with infinity pool and ocean views",
      },
      mobile: {
        url: "https://res.cloudinary.com/do7l7ktlw/image/upload/q_auto/f_auto/v1781254317/b08375ad-00b0-4961-92b7-4c75bd664a5a_yu2sxn.png",
        alt: "Luxury penthouse with panoramic city skyline views",
      },
    },
    scrollIndicator: true,
  },

  // ====================================
  // ABOUT SECTION
  // ====================================
  about: {
    eyebrow: "The Agency",
    title: "Defining Luxury Living in India",
    paragraphs: [
      "Aurelius Estates was founded on a singular conviction — that exceptional property deserves an agency equally devoted to discretion, precision, and white-glove service. For over a decade, we have connected India's most discerning buyers with residences that define a lifestyle.",
      "Our advisors combine deep market intelligence with an editorial eye for architecture and design. Every listing is personally vetted, every viewing orchestrated with the care reserved for the world's finest real estate markets.",
    ],
    highlights: [
      "₹500 Cr+ in premium transactions",
      "Exclusive off-market portfolio access",
      "End-to-end advisory for buyers & investors",
    ],
    image: {
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&h=1100&fit=crop",
      alt: "Luxury property interior with floor-to-ceiling windows",
    },
  },

  // ====================================
  // GALLERY SECTION
  // ====================================
  gallery: {
    eyebrow: "Property Gallery",
    title: "Inside Exceptional Homes",
    subtitle: "A visual journey through living spaces, kitchens, bedrooms, pools, and architectural exteriors.",
    initialVisibleCount: 6,
    initialVisibleCountDesktop: 5,
    viewMoreLabel: "View More",
    viewLessLabel: "View Less",
    items: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop",
        alt: "Luxury living room with designer furniture",
        caption: "Living Rooms",
      },
      {
        url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=1000&fit=crop",
        alt: "Premium gourmet kitchen",
        caption: "Kitchens",
      },
      {
        url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop",
        alt: "Master bedroom suite with city views",
        caption: "Bedrooms",
      },
      {
        url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=800&fit=crop",
        alt: "Infinity pool at a luxury villa estate",
        caption: "Pool Areas",
      },
      {
        url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
        alt: "Modern villa exterior architecture",
        caption: "Exterior Architecture",
      },
      {
        url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=1200&fit=crop",
        alt: "Luxury bathroom with marble finishes",
        caption: "Spa Bathrooms",
      },
      {
        url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=800&fit=crop",
        alt: "Private home cinema room",
        caption: "Entertainment Spaces",
      },
      {
        url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
        alt: "Rooftop terrace with lounge seating",
        caption: "Terraces",
      },
      {
        url: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=800&h=1000&fit=crop",
        alt: "Grand staircase and entrance hall in a luxury home",
        caption: "Grand Entrances",
      },
      {
        url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
        alt: "Contemporary luxury villa facade with pool",
        caption: "Modern Facades",
      },
      {
        url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=800&fit=crop",
        alt: "Designer dining room in a luxury residence",
        caption: "Dining Rooms",
      },
      {
        url: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop",
        alt: "Landscaped garden and outdoor lounge at a luxury estate",
        caption: "Gardens",
      },
    ],
  },

  // ====================================
  // TESTIMONIALS SECTION
  // ====================================
  testimonials: {
    eyebrow: "Client Testimonials",
    title: "Trusted by Discerning Buyers",
    items: [
      {
        quote:
          "Aurelius Estates found us a waterfront villa that exceeded every expectation. Their discretion, market knowledge, and attention to detail made the entire acquisition seamless. Truly world-class service.",
        author: "Rajesh Malhotra",
        role: "Private Investor",
        avatar: {
          url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
          alt: "Rajesh Malhotra",
        },
        rating: 5,
      },
      {
        quote:
          "We purchased our Bandra penthouse through Aurelius after months of searching elsewhere. They had access to an off-market listing that simply wasn't available publicly. Exceptional from first viewing to handover.",
        author: "Priya & Arjun Shah",
        role: "Luxury Home Buyers",
        avatar: {
          url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
          alt: "Priya & Arjun Shah",
        },
        rating: 5,
      },
      {
        quote:
          "As an NRI investor, I needed an agency I could trust entirely from abroad. Aurelius handled due diligence, virtual tours, and negotiation with absolute professionalism. My Alibaug villa is a masterpiece.",
        author: "Vikram Desai",
        role: "NRI Property Investor",
        avatar: {
          url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
          alt: "Vikram Desai",
        },
        rating: 5,
      },
    ],
  },

  // ====================================
  // FAQ SECTION
  // ====================================
  faq: {
    eyebrow: "Questions",
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know before your private viewing.",
    items: [
      {
        question: "What types of properties does Aurelius Estates represent?",
        answer:
          "We specialise in luxury villas, penthouses, premium apartments, and architect-designed residences across Mumbai, Goa, Alibaug, and select international markets. Every listing is personally vetted for quality, location, and investment potential.",
      },
      {
        question: "How do I schedule a private property viewing?",
        answer:
          "Contact us via the form below, WhatsApp, or phone. We arrange discreet, by-appointment viewings for qualified buyers. Most viewings can be scheduled within 48 hours of initial contact.",
      },
      {
        question: "Do you assist with home loans and legal documentation?",
        answer:
          "Yes. Our advisory team connects you with preferred banking partners, legal counsel, and interior consultants. We guide you through due diligence, registration, and possession — end to end.",
      },
      {
        question: "Are off-market properties available?",
        answer:
          "A significant portion of our portfolio is off-market — available exclusively to registered clients. Register your interest through our contact form to access these private listings.",
      },
      {
        question: "Do you work with NRI and international buyers?",
        answer:
          "Absolutely. We offer virtual tours, video walkthroughs, and remote transaction support for NRI and international clients. Our team is experienced in FEMA compliance and cross-border property acquisition.",
      },
    ],
  },

  // ====================================
  // CONTACT SECTION
  // ====================================
  contact: {
    eyebrow: "Get in Touch",
    title: "Begin Your Property Journey",
    subtitle:
      "Schedule a private viewing, request our portfolio, or speak with a senior advisor — we respond within 24 hours.",
    info: {
      address: "Level 12, One Indiabulls Centre, Senapati Bapat Marg, Lower Parel, Mumbai 400013",
      phone: "+91 98765 43210",
      email: "advisory@aureliusestates.com",
      hours: "Mon – Sat: 10:00 AM – 7:00 PM",
    },
    whatsapp: {
      enabled: true,
      phone: "919876543210",
      defaultMessage: "Hello! I'd like to enquire about a luxury property with Aurelius Estates.",
      label: "Chat on WhatsApp",
      subtitle: "Priority viewings · Instant replies",
      buttonText: "Message on WhatsApp",
    },
    map: {
      type: "embed",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d72.8267!3d19.0176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9c676018b43%3A0xdf9e0e4e4e4e4e4e!2sLower%20Parel%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1717948800000!5m2!1sen!2sin",
      title: "Aurelius Estates, Lower Parel, Mumbai",
      openInMapsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Lower+Parel+Mumbai",
      directionsLabel: "Get Directions",
    },
  },

  // ====================================
  // CONTACT FORM SECTION
  // ====================================
  contactFormSection: {
    title: "Send Us a Message",
    description:
      "Request a private viewing, enquire about a listing, or ask about our off-market portfolio — we'll respond within 24 hours.",
    buttonText: "Send Message",
    sendingText: "Sending...",
    successMessage: "Thank you! Your enquiry has been received. A senior advisor will be in touch shortly.",
    errorMessage: "Something went wrong. Please try again or contact us by phone.",
    missingKeyMessage:
      "Form is not configured yet. Please add your Web3Forms Access Key in FORM SETTINGS below.",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Enter your full name",
        required: true,
      },
      email: {
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
      },
      phone: {
        label: "Phone Number",
        placeholder: "Enter your phone number",
        required: false,
      },
      message: {
        label: "Your Message",
        placeholder: "Property enquiry, viewing request, or investment consultation...",
        required: true,
      },
    },
  },

  // ====================================
  // FORM SETTINGS
  // ====================================
  contactForm: {
    enabled: false,
    provider: "web3forms",
    accessKey: "",
    emailSubject: "New Property Enquiry — Aurelius Estates",
    replyToField: "email",
  },

  // ====================================
  // SOCIAL LINKS
  // ====================================
  social: [
    { platform: "instagram", url: "https://instagram.com", label: "Instagram" },
    { platform: "facebook", url: "https://facebook.com", label: "Facebook" },
    { platform: "twitter", url: "https://twitter.com", label: "Twitter" },
    { platform: "linkedin", url: "https://linkedin.com", label: "LinkedIn" },
  ],

  // ====================================
  // FOOTER SECTION
  // ====================================
  footer: {
    description:
      "Mumbai's premier luxury property agency — connecting discerning buyers with exceptional villas, penthouses, and architect-designed residences across India.",
    copyright: "© 2026 Aurelius Estates. All rights reserved.",
    links: [
      { label: "Privacy Policy", popup: "privacy" },
      { label: "Terms of Service", popup: "terms" },
    ],
  },

  // ====================================
  // PRIVACY POLICY POPUP
  // ====================================
  privacyPolicy: {
    enabled: true,
    title: "Privacy Policy",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "Aurelius Estates respects your privacy. This policy explains how we collect, use, and safeguard your personal information when you visit our website.",
    sections: [
      {
        heading: "Information We Collect",
        text: "We may collect information you provide through our contact form, such as your name, email address, phone number, and message content.",
      },
      {
        heading: "How We Use Your Information",
        text: "Your information is used to respond to property enquiries, schedule viewings, and communicate regarding your requests.",
      },
      {
        heading: "Cookies & Analytics",
        text: "This website may use cookies to improve user experience and analyze traffic. You can disable cookies through your browser settings.",
      },
      {
        heading: "Third-Party Services",
        text: "We use trusted third-party services such as contact form providers, map embeds, and social media links with their own privacy policies.",
      },
      {
        heading: "Data Security",
        text: "We take reasonable steps to protect your information. However, no internet transmission method is 100% secure.",
      },
      {
        heading: "Contact Us",
        text: "For privacy-related questions, please reach out through the contact section on this website.",
      },
    ],
  },

  // ====================================
  // TERMS OF SERVICE POPUP
  // ====================================
  termsOfService: {
    enabled: true,
    title: "Terms of Service",
    lastUpdated: "Last updated: June 2026",
    closeLabel: "Close",
    intro:
      "By accessing and using the Aurelius Estates website, you agree to the following terms and conditions.",
    sections: [
      {
        heading: "Acceptance of Terms",
        text: "By visiting this website or submitting a contact form, you agree to be bound by these Terms of Service.",
      },
      {
        heading: "Use of Website",
        text: "You may use this website for lawful purposes only. Misuse or unauthorized access attempts are prohibited.",
      },
      {
        heading: "Property Listings & Pricing",
        text: "Property details and prices are subject to change without prior notice. Images are for representation purposes. Availability is confirmed only upon written agreement.",
      },
      {
        heading: "Intellectual Property",
        text: "All text, images, logos, and design elements are the property of Aurelius Estates unless otherwise stated.",
      },
      {
        heading: "Limitation of Liability",
        text: "We are not liable for damages arising from your use of this website. Use of the site is at your own risk.",
      },
      {
        heading: "Changes to Terms",
        text: "We may update these Terms of Service at any time. Continued use constitutes acceptance of updated terms.",
      },
      {
        heading: "Contact Us",
        text: "For questions about these terms, please contact us through the contact section on this website.",
      },
    ],
  },

};

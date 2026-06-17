/**
 * AURELIUS ESTATES — Property Catalog Configuration
 * ──────────────────────────────────────────────────
 * Sirf properties edit karne ke liye ye file use karo.
 * Baaki website (hero, about, gallery, contact, etc.) → config.js
 *
 * HOW TO EDIT:
 * 1. Nayi category → categoryList[] mein naam likho (neeche CATEGORIES section).
 * 2. Nayi property → properties[] mein copy-paste karo, category: wahi naam jo list mein hai.
 * 3. Homepage par dikhe → showcase: "yes" | nahi dikhe → showcase: "no"
 * 4. Save karo aur browser refresh karo.
 *
 * CATEGORY LIST — sirf naam likho:
 *   "Waterfront Villas",
 *
 * PROPERTY FIELDS:
 * - category    → categoryList se EXACT same naam (jaise "Waterfront Villas")
 * - name        → Property Name
 * - location    → City / Area
 * - price       → Numeric price (e.g. 4.5 for ₹4.5 Cr)
 * - priceLabel  → Unit label (e.g. "Cr", "Lakh")
 * - showcase    → Homepage par dikhe → "yes" ya "no"
 * - details     → Property details — jo likhoge wahi website par dikhega
 * - image       → Card thumbnail { url, alt }
 * - photos      → Gallery photos [{ url, alt, caption }, ...]
 */
const PROPERTIES_CONFIG = {

  currency: "₹",

  homePreview: {
    eyebrow: "Featured Properties",
    title: "Exceptional Residences",
    subtitle: "Browse our curated portfolio — each property personally selected for location, architecture, and lasting value.",
    viewMoreLabel: "View More Properties",
    viewMoreHref: "properties.html",
  },

  page: {
    title: "Property Portfolio",
    subtitle: "Select a collection to explore our complete luxury property catalog.",
    backLabel: "Back to Home",
    backHref: "index.html#properties",
    seoTitle: "Properties | Aurelius Estates Luxury Agency",
    seoDescription: "Browse our luxury property portfolio — waterfront villas, modern residences, premium apartments, and penthouse collections across Mumbai and India.",
  },

  photosSection: {
    viewMoreLabel: "View More Photos",
    galleryLabel: "Property Photos",
  },

  /* ═══════════════════════════════════════════════════════
     CATEGORIES — Sirf yahan category naam add / edit karo
     ═══════════════════════════════════════════════════════ */
  categoryList: [
    "Waterfront Villas",
    "Modern Residences",
    "Premium Apartments",
    "Penthouse Collection",
  ],

  /* ═══════════════════════════════════════════════════════
     PROPERTIES — Har property mein category: likho
     (categoryList wala exact naam — jaise "Waterfront Villas")
     ═══════════════════════════════════════════════════════ */
  properties:   [
    {
      "category": "Waterfront Villas",
      "name": "Luxury Beachfront Villa",
      "location": "Alibaug",
      "price": 4.5,
      "priceLabel": "Cr",
      "showcase": "yes",
      "details": "4500 Sq Ft · 4 Bedrooms · 5 Bathrooms · Swimming Pool · Landscaped Garden · Covered Parking · Private Beach Access · Smart Home",
      "image": {
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&h=700&fit=crop",
        "alt": "Luxury beachfront villa in Alibaug"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
          "alt": "Luxury beachfront villa exterior in Alibaug",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Spacious living room with sea views",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop",
          "alt": "Private swimming pool and garden",
          "caption": "Pool & Garden"
        },
        {
          "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop",
          "alt": "Master bedroom suite",
          "caption": "Master Bedroom"
        },
      ]
    },
    {
      "category": "Waterfront Villas",
      "name": "Coastal Estate",
      "location": "Goa",
      "price": 6.2,
      "priceLabel": "Cr",
      "showcase": "yes",
      "details": "6200 Sq Ft · 5 Bedrooms · 6 Bathrooms · Swimming Pool · Tropical Garden · 3-Car Parking · Ocean View · Outdoor Lounge",
      "image": {
        "url": "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&h=700&fit=crop",
        "alt": "Coastal luxury estate in Goa"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop",
          "alt": "Coastal estate exterior in Goa",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
          "alt": "Open-plan living and dining area",
          "caption": "Living Area"
        },
        {
          "url": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop",
          "alt": "Tropical garden and pool deck",
          "caption": "Pool Deck"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop",
          "alt": "Luxury ensuite bathroom",
          "caption": "Ensuite Bathroom"
        }
      ]
    },
    {
      "category": "Waterfront Villas",
      "name": "Seaside Retreat",
      "location": "Mumbai",
      "price": 8.75,
      "priceLabel": "Cr",
      "showcase": "yes",
      "details": "5800 Sq Ft · 4 Bedrooms · 5 Bathrooms · Infinity Pool · Terrace Garden · 2-Car Parking · Sea-Facing Deck · Smart Home",
      "image": {
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&h=700&fit=crop",
        "alt": "Seaside retreat villa in Mumbai"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
          "alt": "Seaside retreat villa exterior",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop",
          "alt": "Infinity pool overlooking the sea",
          "caption": "Infinity Pool"
        },
        {
          "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop",
          "alt": "Elegant dining room",
          "caption": "Dining Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=800&fit=crop",
          "alt": "Grand staircase and foyer",
          "caption": "Grand Foyer"
        }
      ]
    },
    {
      "category": "Waterfront Villas",
      "name": "Oceanview Manor",
      "location": "Alibaug",
      "price": 5.8,
      "priceLabel": "Cr",
      "showcase": "yes",
      "details": "5100 Sq Ft · 4 Bedrooms · 4 Bathrooms · Swimming Pool · Palm Garden · 4-Car Parking · Ocean View · Private Driveway",
      "image": {
        "url": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900&h=700&fit=crop",
        "alt": "Oceanview manor with infinity pool"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop",
          "alt": "Oceanview manor with terrace pool",
          "caption": "Terrace Pool"
        },
        {
          "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
          "alt": "Manor exterior at dusk",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Coastal living room",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop",
          "alt": "Palm garden and pool",
          "caption": "Palm Garden"
        }
      ]
    },
    {
      "category": "Modern Residences",
      "name": "Glass House Residence",
      "location": "Bandra West",
      "price": 12.5,
      "priceLabel": "Cr",
      "showcase": "yes",
      "details": "4200 Sq Ft · 3 Bedrooms · 4 Bathrooms · Swimming Pool · Rooftop Garden · 2-Car Parking · Floor-to-Ceiling Glass · Home Automation",
      "image": {
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&h=700&fit=crop",
        "alt": "Modern glass house residence exterior in Bandra"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
          "alt": "Glass house exterior in Bandra West",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
          "alt": "Floor-to-ceiling glass living space",
          "caption": "Glass Living Space"
        },
        {
          "url": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
          "alt": "Modern kitchen and dining",
          "caption": "Kitchen & Dining"
        },
        {
          "url": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop",
          "alt": "Rooftop terrace with city views",
          "caption": "Rooftop Terrace"
        }
      ]
    },
    {
      "category": "Modern Residences",
      "name": "Minimalist Villa",
      "location": "Lonavala",
      "price": 3.9,
      "priceLabel": "Cr",
      "showcase": "yes",
      "details": "3800 Sq Ft · 3 Bedrooms · 3 Bathrooms · Plunge Pool · Lawn Garden · Covered Parking · Hill View · Private Terrace",
      "image": {
        "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&h=700&fit=crop",
        "alt": "Minimalist villa in Lonavala"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
          "alt": "Minimalist villa exterior in Lonavala",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Minimalist open living room",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
          "alt": "Hill-view terrace",
          "caption": "Private Terrace"
        },
        {
          "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop",
          "alt": "Serene master bedroom",
          "caption": "Master Bedroom"
        }
      ]
    },
    {
      "category": "Modern Residences",
      "name": "Architect's Residence",
      "location": "Juhu",
      "price": 15,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "5500 Sq Ft · 4 Bedrooms · 5 Bathrooms · Swimming Pool · Courtyard Garden · 3-Car Parking · Wine Cellar · Bespoke Design",
      "image": {
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&h=700&fit=crop",
        "alt": "Architect-designed luxury villa in Juhu"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
          "alt": "Architect-designed villa in Juhu",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=800&fit=crop",
          "alt": "Sculptural staircase and foyer",
          "caption": "Sculptural Foyer"
        },
        {
          "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop",
          "alt": "Designer dining room",
          "caption": "Dining Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop",
          "alt": "Courtyard pool and garden",
          "caption": "Courtyard Pool"
        }
      ]
    },
    {
      "category": "Modern Residences",
      "name": "Contemporary Estate",
      "location": "Powai",
      "price": 7.25,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "4800 Sq Ft · 4 Bedrooms · 4 Bathrooms · Swimming Pool · Zen Garden · 2-Car Parking · Lake View · Modular Kitchen",
      "image": {
        "url": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&h=700&fit=crop",
        "alt": "Contemporary estate in Powai"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
          "alt": "Contemporary estate exterior in Powai",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Lake-view living room",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop",
          "alt": "Zen garden and pool",
          "caption": "Zen Garden"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop",
          "alt": "Spa-inspired bathroom",
          "caption": "Spa Bathroom"
        }
      ]
    },
    {
      "category": "Premium Apartments",
      "name": "Skyline Residence",
      "location": "Lower Parel",
      "price": 5.5,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "3200 Sq Ft · 3 Bedrooms · 3 Bathrooms · Club Swimming Pool · Landscaped Garden · 2 Reserved Parking · City Skyline View · Gym Access",
      "image": {
        "url": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&h=700&fit=crop",
        "alt": "Skyline apartment building in Lower Parel"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop",
          "alt": "Skyline tower in Lower Parel",
          "caption": "Building Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Premium apartment living room",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop",
          "alt": "City skyline view from balcony",
          "caption": "Skyline View"
        },
        {
          "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop",
          "alt": "Master bedroom with city views",
          "caption": "Master Bedroom"
        }
      ]
    },
    {
      "category": "Premium Apartments",
      "name": "Tower Suite",
      "location": "Worli",
      "price": 9.8,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "4100 Sq Ft · 3 Bedrooms · 4 Bathrooms · Infinity Pool · Podium Garden · Valet Parking · Sea View · Concierge Service",
      "image": {
        "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&h=700&fit=crop",
        "alt": "Premium tower suite in Worli"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Tower suite living room in Worli",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop",
          "alt": "Luxury tower exterior",
          "caption": "Tower Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop",
          "alt": "Formal dining area",
          "caption": "Dining Area"
        },
        {
          "url": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop",
          "alt": "Sea-facing balcony",
          "caption": "Sea View Balcony"
        }
      ]
    },
    {
      "category": "Premium Apartments",
      "name": "Harbour View Flat",
      "location": "Colaba",
      "price": 6.75,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "2900 Sq Ft · 2 Bedrooms · 3 Bathrooms · Community Pool · Terrace Garden · Valet Parking · Harbour View · 24/7 Security",
      "image": {
        "url": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=900&h=700&fit=crop",
        "alt": "Harbour view flat in Colaba"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop",
          "alt": "Harbour view from Colaba flat",
          "caption": "Harbour View"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop",
          "alt": "Bright open-plan living space",
          "caption": "Living Space"
        },
        {
          "url": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop",
          "alt": "Modern kitchen",
          "caption": "Kitchen"
        },
        {
          "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop",
          "alt": "Elegant bedroom suite",
          "caption": "Bedroom Suite"
        }
      ]
    },
    {
      "category": "Premium Apartments",
      "name": "Marina Apartment",
      "location": "Bandra West",
      "price": 4.2,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "2600 Sq Ft · 2 Bedrooms · 2 Bathrooms · Rooftop Pool · Sea-Facing Balcony · 1 Reserved Parking · Gym Access · Concierge",
      "image": {
        "url": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=900&h=700&fit=crop",
        "alt": "Marina apartment living room with sea views in Bandra West"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop",
          "alt": "Marina apartment living room",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&h=800&fit=crop",
          "alt": "Bandra West residential tower",
          "caption": "Building"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Sea-facing lounge area",
          "caption": "Lounge"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop",
          "alt": "Luxury bathroom",
          "caption": "Bathroom"
        }
      ]
    },
    {
      "category": "Penthouse Collection",
      "name": "Sky Penthouse",
      "location": "Bandra West",
      "price": 22,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "6800 Sq Ft · 4 Bedrooms · 5 Bathrooms · Private Pool · Terrace Garden · 3-Car Parking · Panoramic Skyline · Private Elevator",
      "image": {
        "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&h=700&fit=crop",
        "alt": "Sky penthouse in Bandra West"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
          "alt": "Sky penthouse terrace in Bandra West",
          "caption": "Private Terrace"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Penthouse living room with skyline views",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop",
          "alt": "Grand penthouse dining room",
          "caption": "Dining Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop",
          "alt": "Rooftop pool and garden",
          "caption": "Rooftop Pool"
        }
      ]
    },
    {
      "category": "Penthouse Collection",
      "name": "Crown Penthouse",
      "location": "Worli",
      "price": 35,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "8200 Sq Ft · 5 Bedrooms · 6 Bathrooms · Jacuzzi · Sky Garden · 4-Car Parking · Duplex · Private Elevator · Home Theatre",
      "image": {
        "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&h=700&fit=crop",
        "alt": "Crown penthouse with panoramic city views in Worli"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
          "alt": "Crown penthouse panoramic views",
          "caption": "Panoramic Views"
        },
        {
          "url": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=800&fit=crop",
          "alt": "Duplex grand staircase",
          "caption": "Duplex Staircase"
        },
        {
          "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop",
          "alt": "Formal entertaining space",
          "caption": "Entertaining Space"
        },
        {
          "url": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop",
          "alt": "Private jacuzzi and sky garden",
          "caption": "Sky Garden"
        }
      ]
    },
    {
      "category": "Penthouse Collection",
      "name": "Horizon Suite",
      "location": "Lower Parel",
      "price": 18.5,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "5500 Sq Ft · 3 Bedrooms · 4 Bathrooms · Plunge Pool · Wraparound Terrace · 2-Car Parking · Home Theatre · City Views",
      "image": {
        "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&h=700&fit=crop",
        "alt": "Horizon penthouse dining and living area in Lower Parel"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop",
          "alt": "Horizon suite dining and living",
          "caption": "Living & Dining"
        },
        {
          "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
          "alt": "Wraparound terrace with city views",
          "caption": "Wraparound Terrace"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Penthouse lounge",
          "caption": "Lounge"
        },
        {
          "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop",
          "alt": "Master suite with city skyline",
          "caption": "Master Suite"
        }
      ]
    },
    {
      "category": "Penthouse Collection",
      "name": "Apex Residence",
      "location": "Juhu",
      "price": 28,
      "priceLabel": "Cr",
      "showcase": "no",
      "details": "7200 Sq Ft · 4 Bedrooms · 5 Bathrooms · Swimming Pool · Private Garden · 3-Car Parking · Grand Entrance · Beach Proximity",
      "image": {
        "url": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=900&h=700&fit=crop",
        "alt": "Apex penthouse with grand entrance in Juhu"
      },
      "photos": [
        {
          "url": "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1200&h=800&fit=crop",
          "alt": "Apex residence grand entrance",
          "caption": "Grand Entrance"
        },
        {
          "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
          "alt": "Beach-proximate villa exterior",
          "caption": "Exterior"
        },
        {
          "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&h=800&fit=crop",
          "alt": "Luxurious living room",
          "caption": "Living Room"
        },
        {
          "url": "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&h=800&fit=crop",
          "alt": "Private pool and garden",
          "caption": "Private Pool"
        }
      ]
    }
  ],

};

function slugifyCategoryId(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildPropertyCategories(config) {
  const list = config.categoryList || [];
  const items = config.properties || [];

  config.categories = list.map((name) => ({
    id: slugifyCategoryId(name),
    name,
    items: items
      .filter((property) => property.category === name)
      .map(({ category, ...property }) => property),
  }));

  return config;
}

buildPropertyCategories(PROPERTIES_CONFIG);

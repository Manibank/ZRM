/**
 * Zeeshan Rice Mills (ZRM) - Central Data Store
 * All prices, products, contact details, and business facts live here.
 */
window.ZRM_DATA = {
  business: {
    name: "Zeeshan Rice Mills",
    shortName: "ZRM",
    tagline: "Broken Rice & Milling By-Products Direct from Kamoke",
    address: "Zeeshan Rice Processing Unit, Tattlae Aali Road, near Saim Nala, Kamoke, Pakistan",
    city: "Kamoke, Pakistan",
    coordinates: {
      lat: 31.9807758,
      lng: 74.1965026
    },
    phoneDisplay: "03004066490",
    phoneTel: "tel:03004066490",
    whatsappUrl: "https://wa.me/923004066490",
    googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=31.9807758,74.1965026",
    pricesUpdated: "Prices updated 27 Dec 2026",
    unitLabel: "PKR per 40 kg",
    deliveryNote: "Delivery all over Pakistan with our own trucks; charges confirmed on WhatsApp.",
    orderPolicy: "Large and small quantities, no minimum order, anyone can buy."
  },
  social: [
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@zeeshanricemills",
      handle: "@zeeshanricemills"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/people/Zeeshan-rice-mills/61594163588294/",
      handle: "Zeeshan rice mills"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/zeeshan_rice_mills_/",
      handle: "@zeeshan_rice_mills_"
    }
  ],
  products: [
    {
      id: "white-b1",
      category: "white",
      categoryLabel: "White Broken Rice",
      name: "White Broken Rice B1",
      shortName: "White B1",
      pricePer40Kg: 4500,
      priceDisplay: "PKR 4,500 / 40 kg",
      image: "assets/white-broken-rice.jpg",
      imageAlt: "Sample image of White Broken Rice B1",
      description: "Clean white broken rice, B1 grade. Available in large and small quantities with no minimum order."
    },
    {
      id: "white-b2",
      category: "white",
      categoryLabel: "White Broken Rice",
      name: "White Broken Rice B2",
      shortName: "White B2",
      pricePer40Kg: 4000,
      priceDisplay: "PKR 4,000 / 40 kg",
      image: "assets/white-broken-rice.jpg",
      imageAlt: "Sample image of White Broken Rice B2",
      description: "Clean white broken rice, B2 grade. Available in large and small quantities with no minimum order."
    },
    {
      id: "white-b3",
      category: "white",
      categoryLabel: "White Broken Rice",
      name: "White Broken Rice B3",
      shortName: "White B3",
      pricePer40Kg: 3650,
      priceDisplay: "PKR 3,650 / 40 kg",
      image: "assets/white-broken-rice.jpg",
      imageAlt: "Sample image of White Broken Rice B3",
      description: "Clean white broken rice, B3 grade. Available in large and small quantities with no minimum order."
    },
    {
      id: "coloured-b1",
      category: "coloured",
      categoryLabel: "Coloured Broken Rice",
      name: "Coloured Broken Rice B1",
      shortName: "Coloured B1",
      pricePer40Kg: null,
      priceDisplay: "Ask for price",
      image: "assets/coloured-broken-rice.jpg",
      imageAlt: "Sample image of Coloured Broken Rice B1",
      description: "Coloured broken rice, B1 grade. Contact us on WhatsApp for current rates and availability."
    },
    {
      id: "coloured-b2",
      category: "coloured",
      categoryLabel: "Coloured Broken Rice",
      name: "Coloured Broken Rice B2",
      shortName: "Coloured B2",
      pricePer40Kg: null,
      priceDisplay: "Ask for price",
      image: "assets/coloured-broken-rice.jpg",
      imageAlt: "Sample image of Coloured Broken Rice B2",
      description: "Coloured broken rice, B2 grade. Contact us on WhatsApp for current rates and availability."
    },
    {
      id: "coloured-b3",
      category: "coloured",
      categoryLabel: "Coloured Broken Rice",
      name: "Coloured Broken Rice B3",
      shortName: "Coloured B3",
      pricePer40Kg: null,
      priceDisplay: "Ask for price",
      image: "assets/coloured-broken-rice.jpg",
      imageAlt: "Sample image of Coloured Broken Rice B3",
      description: "Coloured broken rice, B3 grade. Contact us on WhatsApp for current rates and availability."
    },
    {
      id: "byproduct-bran",
      category: "byproduct",
      categoryLabel: "Milling By-Products",
      name: "Sample By-Product: Rice Bran",
      shortName: "Rice Bran (Placeholder)",
      isPlaceholderName: true,
      pricePer40Kg: null,
      priceDisplay: "Ask for price",
      image: "assets/rice-byproducts.jpg",
      imageAlt: "Sample image of Rice Bran by-product",
      description: "Placeholder by-product name. By-products are a main part of our milling business. Ask on WhatsApp for exact items and rates."
    },
    {
      id: "byproduct-husk",
      category: "byproduct",
      categoryLabel: "Milling By-Products",
      name: "Sample By-Product: Rice Husk",
      shortName: "Rice Husk (Placeholder)",
      isPlaceholderName: true,
      pricePer40Kg: null,
      priceDisplay: "Ask for price",
      image: "assets/rice-byproducts.jpg",
      imageAlt: "Sample image of Rice Husk by-product",
      description: "Placeholder by-product name. By-products are a main part of our milling business. Ask on WhatsApp for exact items and rates."
    },
    {
      id: "byproduct-polish",
      category: "byproduct",
      categoryLabel: "Milling By-Products",
      name: "Sample By-Product: Rice Polishings",
      shortName: "Rice Polishings (Placeholder)",
      isPlaceholderName: true,
      pricePer40Kg: null,
      priceDisplay: "Ask for price",
      image: "assets/rice-byproducts.jpg",
      imageAlt: "Sample image of Rice Polishings by-product",
      description: "Placeholder by-product name. By-products are a main part of our milling business. Ask on WhatsApp for exact items and rates."
    }
  ],
  millSteps: [
    {
      step: "01",
      stage: "Paddy",
      title: "Paddy Arrival",
      description: "Raw paddy arrives at Zeeshan Rice Processing Unit in Kamoke for sorting and preparation.",
      image: "assets/paddy-field.svg",
      imageAlt: "Sample image of paddy field"
    },
    {
      step: "02",
      stage: "Cleaning",
      title: "Cleaning & Separation",
      description: "Paddy is cleaned to remove dust, straw, and impurities before milling begins.",
      image: "assets/rice-mill.jpg",
      imageAlt: "Sample image of rice cleaning unit"
    },
    {
      step: "03",
      stage: "Polishing",
      title: "Milling & Polishing",
      description: "Grains are milled and polished into white and coloured broken rice grades (B1, B2, B3) alongside milling by-products.",
      image: "assets/white-broken-rice.jpg",
      imageAlt: "Sample image of polished broken rice"
    },
    {
      step: "04",
      stage: "Packing",
      title: "Weighing & Packing",
      description: "Packed for both large and small orders—no minimum order, anyone can buy.",
      image: "assets/rice-byproducts.jpg",
      imageAlt: "Sample image of packed rice sacks"
    },
    {
      step: "05",
      stage: "Our Trucks",
      title: "Direct Truck Delivery",
      description: "Loaded onto our own trucks for delivery all over Pakistan. Delivery charges are confirmed on WhatsApp.",
      image: "assets/delivery-truck.jpg",
      imageAlt: "Sample image of ZRM delivery truck"
    }
  ]
};

export type Product = {
  id: string;
  name: string;
  category: "millets" | "rice" | "spices";
  tagline: string;
  description: string;
  benefits: string[];
  image: string;
  tags: string[];
};

export const products: Product[] = [
  // ── Millets ──────────────────────────────────────────────────────────────
  {
    id: "foxtail-millet",
    name: "Foxtail Millet",
    category: "millets",
    tagline: "Ancient Grain, Modern Nutrition",
    description:
      "One of the oldest cultivated grains in the world, Foxtail Millet is a powerhouse of protein and complex carbohydrates. It has a low glycemic index, making it ideal for diabetics and weight management.",
    benefits: ["High protein", "Low glycemic index", "Gluten-free", "Rich in iron"],
    // Close-up of dried millet seeds in a pile
    image: "https://images.unsplash.com/photo-1768729341679-8a2da8e5b5fa?w=600&q=80",
    tags: ["Diabetic-friendly", "High Protein"],
  },
  {
    id: "barnyard-millet",
    name: "Barnyard Millet",
    category: "millets",
    tagline: "The Fasting Grain",
    description:
      "Barnyard Millet, known as Sama or Jhangora, is traditionally consumed during fasting. It boasts the highest fiber content among all millets and is exceptionally easy to digest.",
    benefits: ["Highest fiber", "Easy to digest", "Low calorie", "Rich in calcium"],
    // Small cream/white grain in a white bowl
    image: "https://images.unsplash.com/photo-1643822523240-8e247386e217?w=600&q=80",
    tags: ["High Fiber", "Fasting-safe"],
  },
  {
    id: "little-millet",
    name: "Little Millet",
    category: "millets",
    tagline: "Small Grain, Big Benefits",
    description:
      "Don't let its size fool you — Little Millet is loaded with antioxidants, minerals, and dietary fiber. It's versatile in cooking and works beautifully in everything from porridge to dosa.",
    benefits: ["Antioxidant-rich", "Boosts immunity", "Versatile", "Heart-healthy"],
    // Pile of tiny round seeds (sesame/small grain)
    image: "https://images.unsplash.com/photo-1549530708-be1b34900690?w=600&q=80",
    tags: ["Antioxidant Rich", "Versatile"],
  },
  {
    id: "kodo-millet",
    name: "Kodo Millet",
    category: "millets",
    tagline: "The Blood Sugar Controller",
    description:
      "Kodo Millet has been traditionally used to manage blood sugar levels. Rich in polyphenols and antioxidants, it's a diabetes-friendly grain that also supports liver health.",
    benefits: ["Blood sugar control", "Liver support", "Rich in polyphenols", "Anti-inflammatory"],
    // Pile of small light-brown granular seeds macro
    image: "https://images.unsplash.com/photo-1757670919588-1fe3b3df3dfa?w=600&q=80",
    tags: ["Diabetic-friendly", "Liver Health"],
  },
  {
    id: "pearl-millet",
    name: "Pearl Millet (Bajra)",
    category: "millets",
    tagline: "Energy for Everyday Life",
    description:
      "The most widely grown millet in India, Pearl Millet is a nutritional champion. Packed with iron, zinc, and magnesium, it builds stamina and bone strength, making it perfect for active lifestyles.",
    benefits: ["High in iron", "Bone-strengthening", "Energy-boosting", "Rich in magnesium"],
    // Lot of dried large cereal grains close-up
    image: "https://plus.unsplash.com/premium_photo-1723672838967-6b743385f900?w=600&q=80",
    tags: ["Iron-rich", "Energy Boost"],
  },
  {
    id: "finger-millet",
    name: "Finger Millet (Ragi)",
    category: "millets",
    tagline: "Calcium King of Grains",
    description:
      "Finger Millet (Ragi) contains more calcium than any other cereal grain — even milk! It's a staple in South India, perfect for babies, growing children, and the elderly for bone health and weight management.",
    benefits: ["Highest calcium", "Bone health", "Baby-friendly", "Aids weight loss"],
    // Macro of small round dark reddish-brown seeds
    image: "https://plus.unsplash.com/premium_photo-1674654419508-94925f047539?w=600&q=80",
    tags: ["Calcium Champion", "All Ages"],
  },
  {
    id: "proso-millet",
    name: "Proso Millet",
    category: "millets",
    tagline: "The Forgotten Superfood",
    description:
      "Proso Millet is making a comeback as a superfood with its impressive nutrient profile. It contains all essential amino acids and is one of the fastest-cooking millets, ready in under 20 minutes.",
    benefits: ["Complete protein", "Fast cooking", "Cholesterol-lowering", "Gluten-free"],
    // Close-up of pale golden grain/corn kernels
    image: "https://images.unsplash.com/photo-1633101143189-d28a58810351?w=600&q=80",
    tags: ["Complete Protein", "Quick Cook"],
  },

  // ── Rice ──────────────────────────────────────────────────────────────────
  {
    id: "brown-basmati-rice",
    name: "Brown Basmati Rice",
    category: "rice",
    tagline: "The Aromatic Whole Grain",
    description:
      "Our Brown Basmati retains the nutrient-rich bran layer, offering the iconic fragrance of basmati with the wholesome nutrition of whole grain. Lower glycemic index than white rice, it supports heart health.",
    benefits: ["Whole grain", "Aromatic", "Heart-healthy", "Low GI"],
    // Closeup of long brown/tan basmati rice grains
    image: "https://plus.unsplash.com/premium_photo-1723874530196-b7931642fea1?w=600&q=80",
    tags: ["Whole Grain", "Aromatic"],
  },
  {
    id: "red-rice",
    name: "Red Rice",
    category: "rice",
    tagline: "Ancient Color, Modern Health",
    description:
      "Red Rice gets its distinctive hue from anthocyanins — powerful antioxidants that fight free radicals. Traditionally grown in South India, it has a nutty flavor and chewy texture loved by health enthusiasts.",
    benefits: ["Anthocyanin-rich", "Nutty flavor", "Anti-inflammatory", "Unpolished"],
    // A pile of deep red/maroon seeds
    image: "https://images.unsplash.com/photo-1556216584-3a63eea75be4?w=600&q=80",
    tags: ["Antioxidant", "Traditional"],
  },
  {
    id: "black-rice",
    name: "Black Rice",
    category: "rice",
    tagline: "The Emperor's Rice",
    description:
      "Once reserved for Chinese royalty, Black Rice is the richest source of anthocyanins among all rice varieties. Its deep purple-black color and slightly sweet, nutty flavor make it as delicious as it is nutritious.",
    benefits: ["Highest antioxidants", "Eye health", "Detoxifying", "Unique flavor"],
    // Close-up of black/dark-purple rice grains
    image: "https://plus.unsplash.com/premium_photo-1725899527843-0e0d1f2eda03?w=600&q=80",
    tags: ["Superfood", "Premium"],
  },
  {
    id: "sona-masoori",
    name: "Sona Masoori Rice",
    category: "rice",
    tagline: "South India's Favorite",
    description:
      "A lightweight, low-starch variety beloved across South India, Sona Masoori is easier to digest than other rice varieties. Its fluffy texture makes it perfect for everyday meals, biryanis, and idli batter.",
    benefits: ["Low starch", "Easily digestible", "Fluffy texture", "Versatile"],
    // White short-grain raw rice arranged on a table
    image: "https://images.unsplash.com/photo-1686820740687-426a7b9b2043?w=600&q=80",
    tags: ["Everyday Rice", "Light"],
  },
  {
    id: "parboiled-rice",
    name: "Parboiled Rice",
    category: "rice",
    tagline: "Nutrient-Locked Goodness",
    description:
      "Parboiling drives nutrients from the bran into the grain, retaining up to 80% of the original nutrients even after milling. This results in a firmer grain with a lower glycemic response and more B vitamins.",
    benefits: ["Nutrient-locked", "Firm texture", "Lower GI", "Rich in B vitamins"],
    // Close-up of golden/amber paddy rice grains
    image: "https://plus.unsplash.com/premium_photo-1726862459894-aca62bf8a756?w=600&q=80",
    tags: ["Nutrient Dense", "Long Grain"],
  },
  {
    id: "traditional-raw-rice",
    name: "Traditional Raw Rice",
    category: "rice",
    tagline: "Handpounded Heritage",
    description:
      "Our traditional raw rice, including handpounded varieties, preserves the outer bran layer intact. Handpounding gently removes the husk without stripping the nutritious bran — resulting in a rich, earthy-tasting rice full of natural goodness.",
    benefits: ["Handpounded option", "Bran intact", "Heritage variety", "Natural milling"],
    // Close-up of a pile of brown unpolished rice grains
    image: "https://plus.unsplash.com/premium_photo-1745600424936-415443c7a8d7?w=600&q=80",
    tags: ["Heritage", "Handpounded"],
  },

  // ── Spices ────────────────────────────────────────────────────────────────
  {
    id: "turmeric",
    name: "Turmeric",
    category: "spices",
    tagline: "The Golden Healer",
    description:
      "Our organic turmeric, available in whole root and ground powder, is bursting with curcumin — the compound responsible for its vivid color and powerful anti-inflammatory properties. Stone-ground to preserve potency.",
    benefits: ["Anti-inflammatory", "Immunity booster", "Whole & powder", "High curcumin"],
    // Bright yellow turmeric powder in a white bowl
    image: "https://plus.unsplash.com/premium_photo-1723478446199-fb291b8c7fb9?w=600&q=80",
    tags: ["Whole & Powder", "Ayurvedic"],
  },
  {
    id: "cumin-seeds",
    name: "Cumin Seeds",
    category: "spices",
    tagline: "Aroma That Awakens",
    description:
      "Hand-sorted and sun-dried, our organic cumin seeds are intensely aromatic and deliver a warm, earthy depth to every dish. Cumin is also a digestive powerhouse, traditionally used to soothe the gut.",
    benefits: ["Digestive aid", "Aromatic", "Iron-rich", "Boosts metabolism"],
    // Premium macro close-up of brown elongated cumin seeds
    image: "https://plus.unsplash.com/premium_photo-1722686499744-59e1bcf902a6?w=600&q=80",
    tags: ["Digestive", "Aromatic"],
  },
  {
    id: "coriander-seeds",
    name: "Coriander Seeds",
    category: "spices",
    tagline: "The Cooling Spice",
    description:
      "Organic coriander seeds with their citrusy, slightly sweet flavor are a staple in Indian cooking. They have natural cooling properties and support blood sugar regulation and digestive health.",
    benefits: ["Blood sugar support", "Cooling properties", "Anti-bacterial", "Versatile"],
    // Premium macro of round tan coriander seeds
    image: "https://plus.unsplash.com/premium_photo-1726826622724-8c4f2e440aef?w=600&q=80",
    tags: ["Cooling", "Digestive"],
  },
  {
    id: "black-pepper",
    name: "Black Pepper",
    category: "spices",
    tagline: "The King of Spices",
    description:
      "Sourced from Kerala's lush pepper vines, our black pepper is hand-picked at peak ripeness and sun-dried whole. Piperine in black pepper enhances the absorption of nutrients, especially curcumin.",
    benefits: ["Enhances absorption", "Antibacterial", "Antioxidant", "Kerala origin"],
    // Close-up of dried round black peppercorns
    image: "https://images.unsplash.com/photo-1755598603006-5cee23c4cb4e?w=600&q=80",
    tags: ["Kerala Origin", "Premium"],
  },
  {
    id: "cardamom",
    name: "Cardamom",
    category: "spices",
    tagline: "Queen of Spices",
    description:
      "Our green cardamom, sourced from the Western Ghats, is prized for its intense, sweet-spicy fragrance. A little goes a long way — it freshens breath, aids digestion, and adds luxury to both sweet and savory dishes.",
    benefits: ["Breath freshener", "Digestive aid", "Intense aroma", "Antioxidant"],
    // Green cardamom pods held in a person's hand
    image: "https://images.unsplash.com/photo-1763558049571-a6d12a85472e?w=600&q=80",
    tags: ["Western Ghats", "Premium Aroma"],
  },
  {
    id: "cloves",
    name: "Cloves",
    category: "spices",
    tagline: "Nature's Antiseptic",
    description:
      "Hand-harvested from Zanzibar and Kerala, our organic cloves are packed with eugenol — a potent natural antiseptic and analgesic. They're essential in garam masala and chai, and excellent for oral health.",
    benefits: ["Antiseptic", "Pain-relieving", "Oral health", "Rich in antioxidants"],
    // Pile of dried dark-brown nail-shaped cloves
    image: "https://images.unsplash.com/photo-1755598603202-f6c6e02aa16b?w=600&q=80",
    tags: ["Natural Antiseptic", "Dental Health"],
  },
  {
    id: "dry-ginger",
    name: "Dry Ginger",
    category: "spices",
    tagline: "Warmth from Within",
    description:
      "Sun-dried and ground from fresh organic ginger, our dry ginger powder (sonth) is more potent than fresh ginger for medicinal use. It's warming, anti-nausea, and excellent for joint pain and circulation.",
    benefits: ["Nausea relief", "Anti-inflammatory", "Circulation boost", "Joint support"],
    // Dried ginger root pieces at a spice market
    image: "https://images.unsplash.com/photo-1741513599050-487ccfb86275?w=600&q=80",
    tags: ["Warming", "Medicinal"],
  },
  {
    id: "mustard-seeds",
    name: "Mustard Seeds",
    category: "spices",
    tagline: "The Essential Tempering Spice",
    description:
      "No South Indian or Bengali dish is complete without the crackle of mustard seeds in hot oil. Our organic mustard seeds have a sharp, pungent flavor and are rich in omega-3 fatty acids and selenium.",
    benefits: ["Omega-3 rich", "Selenium source", "Digestive fire", "Essential for tempering"],
    // Tiny round black mustard seeds next to a spoon
    image: "https://images.unsplash.com/photo-1701188543419-f2e932565056?w=600&q=80",
    tags: ["Tempering", "Omega-3"],
  },
  {
    id: "fenugreek-seeds",
    name: "Fenugreek Seeds",
    category: "spices",
    tagline: "The Bitter Healer",
    description:
      "Fenugreek seeds have been used in Ayurvedic medicine for millennia. They help regulate blood sugar, boost breast milk production in nursing mothers, and add a distinctive maple-like note to curries and dals.",
    benefits: ["Blood sugar control", "Lactation support", "Protein-rich", "Gut health"],
    // Fenugreek (methi) seeds / sprouts in a bowl
    image: "https://plus.unsplash.com/premium_photo-1661432973587-6b033cce45cb?w=600&q=80",
    tags: ["Ayurvedic", "Blood Sugar"],
  },
  {
    id: "chilli-powder",
    name: "Chilli Powder",
    category: "spices",
    tagline: "Pure Heat, Pure Flavor",
    description:
      "Our organic chilli powder is made from sun-ripened red chillies, stone-ground without artificial color or additives. It delivers a vibrant red color, bold heat, and a complex flavor that elevates every dish.",
    benefits: ["Natural color", "Metabolism boost", "Capsaicin-rich", "No additives"],
    // Premium close-up macro of deep red chilli powder
    image: "https://plus.unsplash.com/premium_photo-1723759268094-df26a0e6757c?w=600&q=80",
    tags: ["Natural Color", "No Additives"],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const categories = [
  {
    id: "millets" as const,
    label: "Organic Millets",
    description: "Ancient grains rediscovered for modern health",
    icon: "🌾",
    color: "brand",
  },
  {
    id: "rice" as const,
    label: "Organic Rice",
    description: "Traditional varieties, unpolished and pure",
    icon: "🍚",
    color: "earth",
  },
  {
    id: "spices" as const,
    label: "Organic Spices",
    description: "Farm-fresh spices with full aroma & potency",
    icon: "🌿",
    color: "brand",
  },
];

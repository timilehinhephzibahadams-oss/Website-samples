const BRAND = {
  slug: "beauty",
  name: "LUMIA Skin",
  designLabel: "LUMIA Skin — Beauty & skincare design",
  currency: "£",
  freeShipping: 50,
  shippingNote: "Free UK delivery over £50 · 2–3 working days, tracked.",
  returnsNote: "60-day skin guarantee — love it or send it back, even opened.",
  discountCode: "GLOW10",
  giftReply: "A LUMIA gift is a lovely idea. The Complete Ritual Set is our most-gifted pick — cleanser, serum, moisturiser and SPF in one box, with a handwritten note available at checkout. If you are not sure of their skin type, the Barrier Repair Cream suits almost everyone.",
  welcomeText: "Welcome to calmer, brighter skin. Use this code for 10% off your first ritual — and remember, UK delivery is free over £50, with a 60-day guarantee even on opened products.",
  assistant: {
    name: "Mia",
    role: "LUMIA skin coach",
    helpTopics: "routines, ingredients and skin concerns",
    greeting: "Hi, I'm Mia, your LUMIA skin coach. Tell me your skin type or biggest concern — dryness, breakouts, dark spots, sensitivity — and I'll help you build a simple ritual that fits your life.",
    chips: ["Help with breakouts", "My skin is dry and flaky", "What order do I layer in?", "Dark spots — where do I start?", "Is it pregnancy-safe?", "Take the Skin Quiz"],
    intents: [
      {
        keys: ["acne", "breakout", "breakouts", "spot", "spots", "pimple", "blemish", "congestion", "blackhead"],
        reply: "For breakouts, keep it gentle and consistent: cleanse with the Clarifying Gel Cleanser (salicylic acid helps visibly clear congestion without stripping), then a light layer of Barrier Repair Cream so skin does not overcompensate with more oil. Twice a week, the Enzyme Exfoliating Treatment helps smooth texture. Avoid scrubbing or layering lots of actives at once — and if breakouts are painful or persistent, a GP or dermatologist is the right next step.",
        products: ["clarifying-gel-cleanser", "enzyme-exfoliating-treatment", "barrier-repair-cream"]
      },
      {
        keys: ["dry", "flaky", "flaking", "dehydrated", "tight", "peeling", "parched"],
        reply: "Dry, tight or flaky skin usually wants less cleansing and more barrier support. Swap to the Gentle Milk Cleanser, mist the Hydration Essence onto damp skin, then seal everything in with the Barrier Repair Cream (ceramides help skin hold onto moisture). At night, 2–3 drops of Botanical Facial Oil over moisturiser helps skin feel softer by morning.",
        products: ["gentle-milk-cleanser", "hydration-essence-mist", "barrier-repair-cream"]
      },
      {
        keys: ["oily", "shiny", "shine", "greasy", "enlarged pores", "t-zone"],
        reply: "Oily skin still needs moisturiser — skipping it can make shine worse. The Clarifying Gel Cleanser helps balance excess oil, the Hydration Essence Mist adds water-light hydration, and Invisible Shield SPF 50 gives a natural, non-greasy finish for daytime. Blot, don't over-wash: cleansing twice a day is plenty.",
        products: ["clarifying-gel-cleanser", "hydration-essence-mist", "invisible-shield-spf-50"]
      },
      {
        keys: ["sensitive", "redness", "rosacea", "reactive", "irritated", "stinging", "eczema"],
        reply: "For sensitive or redness-prone skin, simplify: Gentle Milk Cleanser, Soothing Recovery Balm (panthenol and oat help visibly calm the look of redness), and SPF every morning — sun is a common trigger. Patch-test new products on your jawline for a few days, and introduce one new product at a time so you can see what your skin likes. If redness is persistent or worsening, please check in with a GP or dermatologist.",
        products: ["gentle-milk-cleanser", "soothing-recovery-balm", "invisible-shield-spf-50"]
      },
      {
        keys: ["dark spots", "pigmentation", "hyperpigmentation", "uneven tone", "dull", "brighten", "glow", "melasma"],
        reply: "For dark spots and dullness, our Vitamin C Brightening Serum is the place to start — vitamin C helps visibly brighten and even the look of skin tone over 6–8 weeks of consistent use. Pair it with Invisible Shield SPF 50 every morning, because UV can deepen pigmentation and undo your progress. The Enzyme Treatment twice a week helps with surface dullness too.",
        products: ["vitamin-c-brightening-serum", "invisible-shield-spf-50", "enzyme-exfoliating-treatment"]
      },
      {
        keys: ["ageing", "aging", "fine lines", "wrinkles", "firmness", "sagging", "retinol", "mature"],
        reply: "For fine lines and firmness, think peptides + hydration + SPF. The Peptide Eye Cream helps the eye area look smoother, the Overnight Renewal Mask supports skin while you sleep, and daily SPF 50 is still the single best step for helping skin look younger for longer. Results build gradually — most people notice a visible difference in texture and bounce after 6–8 weeks.",
        products: ["peptide-eye-cream", "overnight-renewal-mask", "barrier-repair-cream"]
      },
      {
        keys: ["routine order", "layer", "layering", "what order", "vitamin c and", "apply first", "am pm", "morning and night"],
        reply: "Simple rule: thinnest to thickest. Morning: cleanser (or just water if you're dry) → Hydration Essence Mist → Vitamin C Serum → moisturiser → SPF 50 last. Evening: cleanser → essence → treatment or serum → moisturiser or balm → facial oil if you're dry. Keep vitamin C in the morning and stronger treatments at night, and give each layer about 30 seconds to settle.",
        products: ["vitamin-c-brightening-serum", "invisible-shield-spf-50", "the-complete-ritual-set"]
      },
      {
        keys: ["pregnancy", "pregnant", "breastfeeding", "expecting"],
        reply: "Congratulations! During pregnancy we suggest keeping your ritual simple: the Gentle Milk Cleanser, Hydration Essence Mist, Barrier Repair Cream and Invisible Shield SPF 50 are all formulated without retinoids. We'd still recommend checking any product with your midwife or GP, as they know your situation best — and save the stronger treatments for later.",
        products: ["gentle-milk-cleanser", "barrier-repair-cream", "invisible-shield-spf-50"]
      },
      {
        keys: ["vegan", "cruelty", "animal testing", "tested on animals", "ingredients list", "fragrance"],
        reply: "Every LUMIA formula is cruelty-free — we never test on animals, and neither do our suppliers. Most of the range is vegan (the Soothing Recovery Balm contains beeswax). Everything is fragrance-free or very lightly scented from the botanical ingredients themselves, and full ingredient lists are on each product page.",
        products: ["barrier-repair-cream", "vitamin-c-brightening-serum"]
      },
      {
        keys: ["spf", "sunscreen", "sun protection", "how much spf", "reapply", "uv"],
        reply: "Use about two finger-lengths of Invisible Shield SPF 50 for your face and neck — that's roughly a teaspoon — as the last step of your morning routine, after moisturiser. It sits well under make-up with no white cast. Reapply every two hours if you're outdoors, and after swimming or heavy sweating. Even on cloudy UK days, UVA still gets through.",
        products: ["invisible-shield-spf-50"]
      }
    ]
  },
  products: [
    {
      id: "vitamin-c-brightening-serum",
      name: "Vitamin C Brightening Serum",
      cat: "Serums",
      price: 48,
      was: 58,
      img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=900&auto=format&fit=crop",
      desc: "15% stabilised vitamin C with ferulic acid helps visibly brighten dull skin and even the look of dark spots.",
      details: "How to use: 3–4 drops on clean, dry skin each morning, before moisturiser and SPF. Patch-test first if sensitive.",
      badge: "Bestseller",
      rating: 4.8,
      reviews: 2314,
      variants: { label: "Size", options: ["30ml", "50ml"] },
      tags: ["glow", "dull", "ageing"]
    },
    {
      id: "gentle-milk-cleanser",
      name: "Gentle Milk Cleanser",
      cat: "Cleansers",
      price: 32,
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=900&auto=format&fit=crop",
      desc: "Oat extract and glycerin melt away SPF and make-up while leaving dry, sensitive skin soft — never tight.",
      details: "How to use: Massage over dry or damp skin morning and evening, then rinse or remove with a warm cloth.",
      rating: 4.9,
      reviews: 1876,
      variants: { label: "Size", options: ["150ml", "250ml"] },
      tags: ["dry", "sensitive", "redness"]
    },
    {
      id: "barrier-repair-cream",
      name: "Barrier Repair Cream",
      cat: "Moisturisers",
      price: 54,
      img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop",
      desc: "Five ceramides and squalane help rebuild the skin barrier, so skin holds moisture and feels calmer, bouncier.",
      details: "How to use: A pea-sized amount morning and evening as the last step (before SPF in the morning). Layer over essence on damp skin for extra hydration.",
      badge: "Dermatologist formulated",
      rating: 4.9,
      reviews: 3021,
      variants: { label: "Size", options: ["50ml", "100ml"] },
      tags: ["dry", "sensitive", "ageing", "redness"]
    },
    {
      id: "hydration-essence-mist",
      name: "Hydration Essence Mist",
      cat: "Toners & Mists",
      price: 28,
      img: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=900&auto=format&fit=crop",
      desc: "Hyaluronic acid and panthenol in a fine, alcohol-free mist that preps skin to drink in everything after it.",
      details: "How to use: Mist over clean skin before serum, and re-mist over make-up during the day to refresh.",
      rating: 4.7,
      reviews: 942,
      variants: { label: "Size", options: ["100ml", "200ml"] },
      tags: ["dry", "dull", "sensitive", "glow"]
    },
    {
      id: "overnight-renewal-mask",
      name: "Overnight Renewal Mask",
      cat: "Masks",
      price: 42,
      was: 50,
      img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=900&auto=format&fit=crop",
      desc: "Peptides and niacinamide work while you sleep, so you wake to skin that looks smoother and more rested.",
      details: "How to use: A thin layer as the last step, 2–3 nights a week. Rinse in the morning or cleanse gently.",
      rating: 4.8,
      reviews: 1210,
      variants: { label: "Size", options: ["50ml", "75ml"] },
      tags: ["ageing", "dull", "dry", "glow"]
    },
    {
      id: "clarifying-gel-cleanser",
      name: "Clarifying Gel Cleanser",
      cat: "Cleansers",
      price: 30,
      img: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?q=80&w=900&auto=format&fit=crop",
      desc: "2% salicylic acid in a non-foaming gel helps visibly clear congestion and balance shine, without stripping.",
      details: "How to use: Massage over damp skin for 60 seconds, morning and/or evening. Start once daily if you are new to acids.",
      rating: 4.7,
      reviews: 1654,
      variants: { label: "Size", options: ["150ml", "250ml"] },
      tags: ["oily", "acne"]
    },
    {
      id: "botanical-facial-oil",
      name: "Botanical Facial Oil",
      cat: "Serums",
      price: 56,
      img: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=900&auto=format&fit=crop",
      desc: "Cold-pressed rosehip and squalane nourish dry skin and help it look more even, supple and luminous.",
      details: "How to use: Press 2–3 drops over moisturiser at night, or mix one drop into your cream in the morning.",
      rating: 4.8,
      reviews: 788,
      variants: { label: "Size", options: ["30ml", "50ml"] },
      tags: ["dry", "glow", "ageing", "dull"]
    },
    {
      id: "peptide-eye-cream",
      name: "Peptide Eye Cream",
      cat: "Eye Care",
      price: 44,
      img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=900&auto=format&fit=crop",
      desc: "Signal peptides and caffeine help the eye area look firmer, brighter and less puffy — no milia, no sting.",
      details: "How to use: A rice-grain amount per eye, tapped gently along the orbital bone morning and evening.",
      rating: 4.6,
      reviews: 654,
      variants: { label: "Size", options: ["15ml", "30ml"] },
      tags: ["ageing", "dry"]
    },
    {
      id: "invisible-shield-spf-50",
      name: "Invisible Shield SPF 50",
      cat: "SPF",
      price: 36,
      img: "https://images.unsplash.com/photo-1620917669809-1af0497965de?q=80&w=900&auto=format&fit=crop",
      desc: "Broad-spectrum SPF 50 with niacinamide. No white cast, no grease, sits beautifully under make-up.",
      details: "How to use: Two finger-lengths for face and neck as the last morning step. Reapply every two hours outdoors.",
      badge: "No white cast",
      rating: 4.9,
      reviews: 2743,
      variants: { label: "Size", options: ["50ml", "100ml"] },
      tags: ["glow", "sensitive", "oily", "ageing", "dull", "redness"]
    },
    {
      id: "the-complete-ritual-set",
      name: "The Complete Ritual Set",
      cat: "Sets",
      price: 118,
      was: 154,
      img: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=900&auto=format&fit=crop",
      desc: "Cleanser, Vitamin C Serum, Barrier Repair Cream and SPF 50 — the full four-step ritual, saving £36.",
      details: "How to use: Follow the AM/PM card in the box. Everything is full-size and refillable.",
      badge: "Save £36",
      rating: 5.0,
      reviews: 1129,
      variants: { label: "Routine", options: ["For dry / sensitive", "For oily / combination"] },
      tags: ["glow", "dry", "oily", "sensitive", "dull", "ageing"]
    },
    {
      id: "enzyme-exfoliating-treatment",
      name: "Enzyme Exfoliating Treatment",
      cat: "Treatments",
      price: 46,
      img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=900&auto=format&fit=crop",
      desc: "Papaya enzymes and PHA gently dissolve dull surface cells, helping skin look smoother and brighter.",
      details: "How to use: Apply a thin layer 2 evenings a week for 10 minutes, then rinse. Avoid the eye area; use SPF next morning.",
      rating: 4.7,
      reviews: 531,
      variants: { label: "Size", options: ["50ml", "75ml"] },
      tags: ["dull", "acne", "oily", "glow"]
    },
    {
      id: "soothing-recovery-balm",
      name: "Soothing Recovery Balm",
      cat: "Moisturisers",
      price: 40,
      img: "https://images.unsplash.com/photo-1585652757141-8837d676fac8?q=80&w=900&auto=format&fit=crop",
      desc: "Panthenol, oat and centella in a rich balm that helps visibly calm redness and comfort reactive skin.",
      details: "How to use: Warm a small amount between fingertips and press over moisturiser, or use alone on dry, reactive patches.",
      badge: "Sensitive skin hero",
      rating: 4.8,
      reviews: 967,
      variants: { label: "Size", options: ["50ml", "100ml"] },
      tags: ["sensitive", "redness", "dry"]
    }
  ],
  quiz: {
    title: "Skin Quiz",
    questions: [
      {
        q: "How does your skin usually feel by midday?",
        options: [
          { label: "Tight, dry or flaky", tags: ["dry"] },
          { label: "Shiny, especially on the T-zone", tags: ["oily"] },
          { label: "A bit of both — combination", tags: ["oily", "dry"] },
          { label: "Easily flushed or reactive", tags: ["sensitive", "redness"] }
        ]
      },
      {
        q: "What is your main skin concern right now?",
        options: [
          { label: "Breakouts and congestion", tags: ["acne"] },
          { label: "Dark spots and dullness", tags: ["dull", "glow"] },
          { label: "Fine lines and loss of firmness", tags: ["ageing"] },
          { label: "Redness and sensitivity", tags: ["redness", "sensitive"] }
        ]
      },
      {
        q: "How sensitive is your skin to new products?",
        options: [
          { label: "Very — I react easily", tags: ["sensitive", "redness"] },
          { label: "A little — I patch-test actives", tags: ["sensitive"] },
          { label: "Not really — my skin is resilient", tags: ["glow"] },
          { label: "I'm not sure yet", tags: ["dry", "sensitive"] }
        ]
      },
      {
        q: "How much time do you want your routine to take?",
        options: [
          { label: "Two minutes, tops", tags: ["glow"] },
          { label: "A calm five-minute ritual", tags: ["dry", "glow"] },
          { label: "I love a full routine, layers and all", tags: ["ageing", "dull"] },
          { label: "Whatever works — just tell me the order", tags: ["sensitive"] }
        ]
      }
    ],
    resultTitle: "Your LUMIA ritual",
    resultText: "Based on your answers, start with these three. Morning: cleanse (or rinse), treat, moisturise, then SPF 50 last. Evening: cleanse, treat, moisturise — richer at night, lighter in the day. Introduce one new product every few days, and give it 6–8 weeks of consistency before judging results."
  },
  reviews: [
    {
      stars: 5,
      text: "My skin used to flake around my nose every winter. Two weeks of the milk cleanser and barrier cream and it just… stopped. Calm, comfortable, no sting.",
      name: "Priya S., Manchester",
      meta: "Dry, sensitive skin · Verified buyer"
    },
    {
      stars: 5,
      text: "The Vitamin C serum is the first one that didn't irritate my rosacea-prone skin. Dark spots from last summer look visibly lighter after about six weeks.",
      name: "Charlotte W., Bristol",
      meta: "Redness & pigmentation · Verified buyer"
    },
    {
      stars: 5,
      text: "Finally an SPF 50 with genuinely no white cast on my skin tone, and it doesn't pill under foundation. I have reordered three times.",
      name: "Amara O., London",
      meta: "Combination skin · Verified buyer"
    }
  ],
  faqs: [
    {
      q: "What order should I apply my products in?",
      a: "Thinnest to thickest. Morning: cleanser (or just water if you're dry), essence mist, Vitamin C Serum, moisturiser, then SPF 50 last. Evening: cleanser, essence, treatment, then moisturiser or balm — with facial oil pressed over the top if you're dry. Give each layer about 30 seconds to settle."
    },
    {
      q: "I have sensitive skin. Where should I start?",
      a: "Start with the Gentle Milk Cleanser, Soothing Recovery Balm and Invisible Shield SPF 50. Patch-test each new product on your jawline for a few days and introduce one at a time, a week apart, so you can see what your skin loves. Everything is fragrance-free or very lightly scented, and covered by our 60-day guarantee."
    },
    {
      q: "Are LUMIA products safe during pregnancy?",
      a: "Our cleansers, essence, moisturisers and SPF are formulated without retinoids, and many customers use them throughout pregnancy. Stronger treatments are best saved for later. As always, check with your midwife or GP about your own situation — they know you best."
    },
    {
      q: "How does the 60-day skin guarantee work?",
      a: "Use the product properly for up to 60 days. If your skin doesn't love it, send it back — even opened and part-used — for a full refund or an exchange. No forms, no fuss; just email us with your order number and we'll arrange a free return label."
    },
    {
      q: "How fast is delivery, and is it free?",
      a: "UK delivery is free over £50 (otherwise £4.95) and takes 2–3 working days, fully tracked. Orders placed before 2pm leave our studio the same working day. We also ship to Ireland, the Netherlands and the US — delivery options are shown at checkout."
    },
    {
      q: "Can I subscribe and save?",
      a: "Yes — subscribe to any product for 15% off every order, delivered every 30, 60 or 90 days. Pause, skip or cancel any time from your account, with a reminder email three days before each shipment. No lock-in, ever."
    }
  ]
};

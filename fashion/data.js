/* VELORA — premium minimal editorial fashion (concept design) */
const BRAND = {
  slug: "fashion",
  name: "VELORA",
  designLabel: "VELORA — Fashion design",
  currency: "£",
  freeShipping: 150,
  shippingNote: "Free UK delivery over £150 · 2–4 working days, tracked.",
  returnsNote: "60-day free returns, no questions asked.",
  discountCode: "VELORA10",
  giftReply: "What a lovely thought. Our most-gifted pieces are the Cloud Knit Poncho (£95) and the Vermilion Top-Handle Bag (£240) — both arrive in our ivory gift box with a handwritten note, and gift wrap is free at checkout. If you're unsure on size, the poncho is one-size and very forgiving.",
  welcomeText: "Considered clothing, cut to be kept — not chased. Take 10% off your first order, and delivery is free over £150.",
  assistant: {
    name: "Vera",
    role: "VELORA stylist",
    helpTopics: "sizing, occasion dressing and fabric care",
    greeting: "Hello, I'm Vera — your VELORA stylist. Tell me the occasion, or tap a suggestion below, and I'll pull together pieces that actually work for it.",
    chips: ["What size should I take?", "Wedding guest outfit", "Work capsule ideas", "Tell me about your fabrics", "How do I wash knitwear?", "Book a stylist appointment"],
    intents: [
      {
        keys: ["what size", "sizing", "size should", "true to size", "fit like", "between sizes", "size guide", "runs small", "runs large"],
        reply: "VELORA runs true to size with a relaxed, editorial cut — if you're between sizes, size down in knitwear and the Ecru Oversized Sweatshirt (£85), and stay true in tailoring like the Camel Tailored Blazer (£210). Dresses are cut to skim, not cling: the Marigold Wrap Dress (£145) adjusts at the waist, so it's the most forgiving fit we make. Still unsure? Order two sizes — returns are free for 60 days."
      },
      {
        keys: ["wedding guest", "wedding", "occasion", "black tie", "evening event", "gala", "party dress", "prom"],
        reply: "For a wedding or evening occasion, two pieces do all the work. The Scarlet Column Gown (£285) is pure drama — floor-length, bias-cut, unforgettable in photos. For a daytime or garden wedding, the Marigold Wrap Dress (£145) is joyful without upstaging anyone, and pairs beautifully with the Floral Court Heel (£155).",
        products: ["scarlet-column-gown", "marigold-wrap-dress", "floral-court-heel"]
      },
      {
        keys: ["work capsule", "office", "workwear", "capsule wardrobe", "professional", "interview outfit", "smart casual"],
        reply: "A VELORA work capsule is five pieces, endless combinations: the Camel Tailored Blazer (£210) over the Chambray Oxford Shirt (£95), the Straight-Leg Indigo Jean (£110) dressed up or down, and the Ivory Essential Tee (£45) for layering. Add the Vermilion Top-Handle Bag (£240) and every outfit looks deliberate.",
        products: ["camel-tailored-blazer", "chambray-oxford-shirt", "straight-leg-indigo-jean"]
      },
      {
        keys: ["fabric", "material", "sustainable", "sustainability", "organic", "where is it made", "ethical", "natural fibres", "natural fibers"],
        reply: "We work in natural fibres wherever we can — organic cotton in the Ivory Essential Tee (£45), breathable chambray in the Oxford Shirt (£95), and responsibly sourced wool blends in our knitwear. Every piece lists its fabric and fit honestly, we produce in small runs to avoid overstock, and we design for a decade of wear, not a season."
      },
      {
        keys: ["wash", "care", "laundry", "dry clean", "iron", "knitwear care", "look after"],
        reply: "Keep it simple: wash cotton essentials like the Ivory Essential Tee (£45) at 30° inside out, and reshape knitwear flat to dry — never hang the Cloud Knit Poncho (£95) or it will stretch. The Noir Leather Biker Jacket (£395) just wants a soft cloth and occasional leather balm; tailoring like the Camel Blazer (£210) is happiest with a steam and a rest day between wears."
      },
      {
        keys: ["alteration", "alter", "hem", "tailor it", "taken in", "shorten"],
        reply: "Every tailored piece includes a complimentary first alteration — hems on the Straight-Leg Indigo Jean (£110), sleeve length on the Camel Tailored Blazer (£210), or a waist tweak on the Scarlet Column Gown (£285). Just note it at checkout or message us within 30 days and we'll arrange a local partner tailor near you."
      },
      {
        keys: ["colour advice", "color advice", "what colour", "what color", "skin tone", "suits me", "palette"],
        reply: "Start with our ivory, camel and ink neutrals — they flatter almost everyone and mix without thinking. Then add one statement: scarlet if you love being seen (the Column Gown, £285), marigold for warmth (the Wrap Dress, £145), or vermilion in an accessory like the Top-Handle Bag (£240) if you prefer your colour in small, confident doses.",
        products: ["vermilion-top-handle-bag", "marigold-wrap-dress"]
      },
      {
        keys: ["holiday", "resort", "vacation", "travel outfit", "packing", "summer dress", "beach"],
        reply: "For holiday dressing, pack light and repeat beautifully: the Marigold Wrap Dress (£145) works from beach lunch to dinner, the Cloud Knit Poncho (£95) is your plane-and-evening layer, and the Ivory Essential Tee (£45) goes with everything already in your case. All three roll without creasing.",
        products: ["marigold-wrap-dress", "cloud-knit-poncho", "ivory-essential-tee"]
      },
      {
        keys: ["stylist appointment", "book a stylist", "personal shopping", "styling session", "one to one", "1-1"],
        reply: "I'd love to style you properly. Our complimentary 30-minute video appointments cover occasion dressing, capsule building and fit — bring two or three pieces you already own and we'll build around them. Leave your name and email here and I'll confirm a time that suits you.",
        lead: true
      },
      {
        keys: ["leather jacket", "biker", "jacket for", "coat", "outerwear"],
        reply: "Two very different moods: the Noir Leather Biker Jacket (£395) is an investment piece — supple lambskin that softens beautifully with wear. The Clay Bomber Jacket (£165) is lighter, warmer-toned and easier for everyday. Tell me how you'd wear it and I'll steer you.",
        products: ["noir-leather-biker-jacket", "clay-bomber-jacket"]
      }
    ]
  },
  products: [
    {
      id: "ivory-essential-tee", name: "Ivory Essential Tee", cat: "Essentials", price: 45, was: 55,
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop",
      desc: "The tee we rebuilt eleven times: heavyweight organic cotton that holds its shape, a neckline that sits exactly right, and a drape that works tucked, loose or layered.",
      details: "220gsm organic cotton · Relaxed fit, true to size",
      badge: "Bestseller", rating: 4.9, reviews: 1284,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["minimal", "everyday", "work"]
    },
    {
      id: "scarlet-column-gown", name: "Scarlet Column Gown", cat: "Dresses", price: 285,
      img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=900&auto=format&fit=crop",
      desc: "A floor-length column of scarlet, bias-cut so it moves like water. No embellishment, no fuss — just colour, cut and confidence.",
      details: "Matte crepe, fully lined · Bias cut, skims the body",
      badge: "Limited", rating: 5.0, reviews: 212,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["statement", "evening", "romantic"]
    },
    {
      id: "marigold-wrap-dress", name: "Marigold Wrap Dress", cat: "Dresses", price: 145, was: 175,
      img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=900&auto=format&fit=crop",
      desc: "Sunshine, tailored. A true wrap silhouette in flowing marigold that ties exactly where you want it — wedding-guest ready, holiday approved.",
      details: "Viscose crepe · Adjustable wrap waist, midi length",
      badge: "Bestseller", rating: 4.8, reviews: 867,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["romantic", "holiday", "statement", "evening"]
    },
    {
      id: "noir-leather-biker-jacket", name: "Noir Leather Biker Jacket", cat: "Outerwear", price: 395,
      img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=900&auto=format&fit=crop",
      desc: "Supple lambskin, matte black hardware and a cut that sharpens everything underneath it. The jacket you'll still be reaching for in ten years.",
      details: "100% lambskin leather · Slim fit, size up for layering",
      badge: "Limited", rating: 4.9, reviews: 341,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["statement", "tailored", "evening"]
    },
    {
      id: "straight-leg-indigo-jean", name: "Straight-Leg Indigo Jean", cat: "Denim", price: 110,
      img: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=900&auto=format&fit=crop",
      desc: "Rigid indigo denim in a clean straight leg — no rips, no whiskering, no expiry date. Breaks in beautifully and goes with literally everything we make.",
      details: "12oz rigid denim, 99% cotton · High rise, straight leg",
      rating: 4.7, reviews: 693,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["minimal", "everyday", "work"]
    },
    {
      id: "clay-bomber-jacket", name: "Clay Bomber Jacket", cat: "Outerwear", price: 165, was: 195,
      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=900&auto=format&fit=crop",
      desc: "A bomber softened by warm clay tones and a fluid drape. Throw it over tailoring or a tee — it relaxes an outfit without dressing it down.",
      details: "Cotton-blend twill, lightly padded · Relaxed fit",
      rating: 4.6, reviews: 288,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["everyday", "minimal", "holiday"]
    },
    {
      id: "cloud-knit-poncho", name: "Cloud Knit Poncho", cat: "Knitwear", price: 95,
      img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=900&auto=format&fit=crop",
      desc: "One size, endless uses: over dresses on cool evenings, as a travel layer, or simply as the softest thing you own. Knitted in a cloud-soft wool blend.",
      details: "Wool-blend knit · One size, draped fit",
      badge: "New", rating: 4.8, reviews: 456,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["minimal", "romantic", "holiday", "everyday"]
    },
    {
      id: "camel-tailored-blazer", name: "Camel Tailored Blazer", cat: "Tailoring", price: 210,
      img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=900&auto=format&fit=crop",
      desc: "Half-canvassed, softly structured and cut in warm camel wool. The single piece that makes jeans look intentional and dresses look finished.",
      details: "Wool-blend, half-canvas construction · Tailored fit, true to size",
      badge: "Bestseller", rating: 4.9, reviews: 529,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["tailored", "work", "minimal"]
    },
    {
      id: "ecru-oversized-sweatshirt", name: "Ecru Oversized Sweatshirt", cat: "Essentials", price: 85, was: 105,
      img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=900&auto=format&fit=crop",
      desc: "Brushed-back fleece in soft ecru, cut generously with dropped shoulders. Off-duty polish — pair with the indigo jean and you're done.",
      details: "Organic cotton fleece · Oversized, size down for classic fit",
      rating: 4.7, reviews: 402,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["minimal", "everyday"]
    },
    {
      id: "chambray-oxford-shirt", name: "Chambray Oxford Shirt", cat: "Essentials", price: 95,
      img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=900&auto=format&fit=crop",
      desc: "A proper Oxford in washed chambray — structured collar, mother-of-pearl buttons, and a softness that only improves with washing.",
      details: "Cotton chambray · Regular fit, true to size",
      rating: 4.8, reviews: 377,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["tailored", "work", "everyday", "minimal"]
    },
    {
      id: "vermilion-top-handle-bag", name: "Vermilion Top-Handle Bag", cat: "Accessories", price: 240,
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop",
      desc: "A sculptural top-handle in vermilion leather — the one confident colour note an otherwise quiet outfit needs. Fits phone, cards, keys and intent.",
      details: "Full-grain leather, suede lining · Detachable shoulder strap",
      badge: "New", rating: 4.9, reviews: 198,
      variants: { label: "Colour", options: ["Vermilion", "Noir", "Ivory", "Camel"] },
      tags: ["statement", "evening", "work"]
    },
    {
      id: "floral-court-heel", name: "Floral Court Heel", cat: "Shoes", price: 155, was: 185,
      img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=900&auto=format&fit=crop",
      desc: "A pointed court heel softened by floral detail and a walkable 65mm heel. Made for long evenings, speeches and dancing afterwards.",
      details: "Leather upper, cushioned insole · 65mm heel, true to size",
      rating: 4.6, reviews: 264,
      variants: { label: "Size", options: ["UK 3", "UK 4", "UK 5", "UK 6", "UK 7", "UK 8"] },
      tags: ["romantic", "evening", "statement"]
    }
  ],
  quiz: {
    title: "Style Finder",
    resultTitle: "Your VELORA edit",
    resultText: "Three pieces chosen for how you actually dress — start with one, or take the edit and save on delivery.",
    questions: [
      {
        q: "Where will you wear it most?",
        options: [
          { label: "Evenings & occasions", tags: ["evening", "statement"] },
          { label: "Work, polished but relaxed", tags: ["work", "tailored"] },
          { label: "Every day, beautifully", tags: ["everyday", "minimal"] },
          { label: "Holidays & weekends away", tags: ["holiday", "romantic"] }
        ]
      },
      {
        q: "Your palette?",
        options: [
          { label: "Ivory, camel, ink — quiet neutrals", tags: ["minimal", "tailored"] },
          { label: "One bold colour, worn with intent", tags: ["statement", "evening"] },
          { label: "Warm and sunlit tones", tags: ["romantic", "holiday"] },
          { label: "Whatever works with everything", tags: ["everyday", "work"] }
        ]
      },
      {
        q: "The fit you reach for?",
        options: [
          { label: "Tailored and structured", tags: ["tailored", "work"] },
          { label: "Fluid and draped", tags: ["romantic", "evening"] },
          { label: "Relaxed and oversized", tags: ["minimal", "everyday"] },
          { label: "Sculptural, with presence", tags: ["statement"] }
        ]
      },
      {
        q: "Your vibe, honestly?",
        options: [
          { label: "Understated — quality speaks", tags: ["minimal", "tailored"] },
          { label: "Romantic, a little cinematic", tags: ["romantic", "evening"] },
          { label: "Confident — first to be noticed", tags: ["statement", "evening"] },
          { label: "Effortless, always put-together", tags: ["everyday", "work", "holiday"] }
        ]
      }
    ]
  },
  reviews: [
    { stars: 5, text: "The Camel Blazer is the best thing I own. It makes everything in my wardrobe look like I planned it. Three colleagues asked where it was from in one week.", name: "Priya Shah", meta: "London · Verified buyer" },
    { stars: 5, text: "Wore the Marigold Wrap Dress to a wedding in the Cotswolds and felt incredible all day — no adjusting, no fuss. Vera helped me pick the size and she was spot on.", name: "Eleanor Whitfield", meta: "Bath · Verified buyer" },
    { stars: 5, text: "I bought the Ivory Tee expecting a nice basic. I've since bought four. The weight, the neckline — nothing on the high street comes close at this price.", name: "Marcus Doyle", meta: "Manchester · Verified buyer" }
  ],
  faqs: [
    { q: "How does VELORA sizing run?", a: "True to size with a relaxed, editorial cut. If you're between sizes, size down in knitwear and oversized pieces, and stay true in tailoring and dresses. Every product page notes its fit, and returns are free for 60 days if you'd like to try two sizes." },
    { q: "How fast is delivery?", a: "Free UK delivery over £150, otherwise £4.95. Orders placed before 2pm leave our studio the same working day and arrive in 2–4 working days, fully tracked. Express next-working-day delivery is available at checkout." },
    { q: "What is your returns policy?", a: "60-day free returns, no questions asked. Items just need to be unused with tags attached. Refunds land within 5 working days of your parcel reaching us, and exchanges are sent out as soon as your return is scanned." },
    { q: "Where do your fabrics come from?", a: "We favour natural fibres — organic cotton, wool blends, chambray and full-grain leather — from mills we can name, produced in small runs to avoid overstock. Each product lists its exact fabric and fit, because considered clothing should be transparent clothing." },
    { q: "Do you offer alterations?", a: "Yes — a complimentary first alteration is included with tailored pieces, from jean hems to blazer sleeves. Note it at checkout or contact us within 30 days and we'll arrange a partner tailor near you." },
    { q: "Can I send something as a gift?", a: "Beautifully. Every order can include our ivory gift box, tissue and a handwritten note at no extra cost — just add your message at checkout. Prices are never shown in the parcel, and gift receipts make exchanges easy." }
  ]
};

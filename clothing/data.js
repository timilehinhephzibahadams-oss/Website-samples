/* KOVA Studio — unisex streetwear label (concept design) */
const BRAND = {
  slug: "clothing",
  name: "KOVA Studio",
  designLabel: "KOVA Studio — Clothing design",
  currency: "£",
  freeShipping: 75,
  shippingNote: "Free UK delivery over £75 · 2–3 working days, tracked.",
  returnsNote: "45-day free returns — try it on, live in it, send it back if it's not you.",
  discountCode: "KOVA10",
  giftReply: "Easy win: the Mono Black Tee (£38) and the Studio White Cap (£28) are our most-gifted combo — unisex, no sizing drama, and together they clear the £75 free-delivery line with change to spare. Add a note at checkout and we'll pack it like it matters.",
  welcomeText: "Drop 07 is live. Take 10% off your first order — and delivery is free over £75. When it's gone, it's gone.",
  assistant: {
    name: "Kai",
    role: "KOVA Studio fit finder",
    helpTopics: "sizing, fits, drops and styling",
    greeting: "Yo, I'm Kai — KOVA's fit finder. Tell me your vibe or your size and I'll point you at the right pieces from Drop 07.",
    chips: ["How does KOVA sizing run?", "Build me a full fit", "What's in Drop 07?", "Hoodie under £90?", "When does the next drop land?", "Book a fit consultation"],
    intents: [
      {
        keys: ["how does kova sizing", "sizing", "size should", "true to size", "between sizes", "size guide", "oversized fit", "runs big", "runs small"],
        reply: "KOVA is cut boxy and unisex on purpose. Hoodies like the Signal Orange Hoodie (£85) and the Concrete Hoodie (£78) are meant to sit oversized — take your usual size for the intended fit, or size down for something cleaner. Tees run true with a dropped shoulder. Bottoms are true to waist. Still torn? Order two — returns are free for 45 days."
      },
      {
        keys: ["full fit", "whole outfit", "build me", "complete look", "what goes with", "style it", "outfit"],
        reply: "Here's the Drop 07 uniform: Signal Orange Hoodie (£85) up top, Utility Cargo Trouser (£74) underneath, Velocity Court Sneaker (£95) to finish. Loud on top, utility below, clean at the feet. Swap the hoodie for the Mono Black Tee (£38) when the weather turns.",
        products: ["signal-orange-hoodie", "utility-cargo-trouser", "velocity-court-sneaker"]
      },
      {
        keys: ["drop 07", "what's in", "whats in", "new drop", "latest drop", "this drop", "just dropped"],
        reply: "Drop 07 is twelve pieces, no filler: two heavyweight hoodies, the Midnight Crewneck (£68), three tees, the Solar Tracksuit Set (£110), cargos, wide-leg denim, denim shorts, the Sherpa Trucker Jacket (£118), a cap and the Velocity Court Sneaker (£95). Small runs — the orange hoodie usually goes first.",
        products: ["signal-orange-hoodie", "solar-tracksuit-set", "sherpa-trucker-jacket"]
      },
      {
        keys: ["hoodie under", "cheap hoodie", "hoodie", "sweatshirt", "crewneck"],
        reply: "Three ways in: the Concrete Hoodie (£78) is the everyday heavyweight, the Midnight Crewneck (£68) is the clean no-hood option, and the Signal Orange Hoodie (£85, was £105) is the statement. All 450gsm brushed fleece — they hold their shape wash after wash.",
        products: ["concrete-hoodie", "midnight-crewneck", "signal-orange-hoodie"]
      },
      {
        keys: ["next drop", "when does", "restock", "sold out", "coming back", "early access"],
        reply: "We drop every six weeks and we don't restock — that's the deal. Drop 08 lands soon, and the list gets it 24 hours early. Join the newsletter at the bottom of the page or leave your details here and I'll make sure you're on it.",
        lead: true
      },
      {
        keys: ["cargo", "cargos", "utility", "pockets", "trousers", "pants"],
        reply: "The Utility Cargo Trouser (£74) is the one — six pockets, adjustable bungee hem so you can wear it stacked or cropped, and a tapered leg that works with sneakers or boots. If you want denim instead, the Wide-Leg Black Jean (£72) is the baggier sibling.",
        products: ["utility-cargo-trouser", "wide-leg-black-jean"]
      },
      {
        keys: ["sneaker", "trainers", "shoes", "footwear", "kicks"],
        reply: "The Velocity Court Sneaker (£95, was £120) — court silhouette, cushioned sole, and that orange hit that ties the whole drop together. True to size; size up half if you're between. It pairs with literally everything we make, which is kind of the point.",
        products: ["velocity-court-sneaker"]
      },
      {
        keys: ["jacket", "outerwear", "coat", "layer", "cold"],
        reply: "The Sherpa Trucker Jacket (£118) is our cold-weather answer — rigid denim outside, sherpa lining inside, cut boxy enough to layer a hoodie under. It's the piece people buy in October and live in until March.",
        products: ["sherpa-trucker-jacket", "concrete-hoodie"]
      },
      {
        keys: ["minimal", "clean look", "plain", "no logo", "understated", "capsule"],
        reply: "Keep it quiet: Mono Black Tee (£38), Wide-Leg Black Jean (£72), Studio White Cap (£28). All black, all texture, zero shouting — and the whole fit clears free delivery. Add the Concrete Hoodie (£78) for colder days.",
        products: ["mono-black-tee", "wide-leg-black-jean", "studio-white-cap"]
      },
      {
        keys: ["fit consultation", "book a fit", "personal styling", "styling session", "one to one", "1-1", "help me shop"],
        reply: "Say less. Our free 20-minute fit consultations run over video — bring your sizes, your budget and two pieces you already own, and we'll build three fits around them. Leave your name and email and I'll lock in a time.",
        lead: true
      }
    ]
  },
  products: [
    {
      id: "signal-orange-hoodie", name: "Signal Orange Hoodie", cat: "Hoodies", price: 85, was: 105,
      img: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?q=80&w=900&auto=format&fit=crop",
      desc: "The Drop 07 headline. 450gsm brushed fleece in signal orange, boxy through the body with a double-lined hood that actually stays up. You will be seen.",
      details: "450gsm cotton-blend fleece · Oversized unisex fit, take your usual size",
      badge: "Drop 07", rating: 4.9, reviews: 842,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["statement", "colour", "oversized", "night"]
    },
    {
      id: "concrete-hoodie", name: "Concrete Hoodie", cat: "Hoodies", price: 78,
      img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=900&auto=format&fit=crop",
      desc: "Heavyweight grey marl with tonal chest embroidery and a kangaroo pocket deep enough for your whole life. The hoodie you will reach for daily.",
      details: "450gsm brushed fleece · Boxy fit, ribbed cuffs and hem",
      badge: "Bestseller", rating: 4.8, reviews: 1217,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["everyday", "minimal", "oversized", "relaxed"]
    },
    {
      id: "midnight-crewneck", name: "Midnight Crewneck", cat: "Hoodies", price: 68, was: 82,
      img: "https://images.unsplash.com/photo-1578681994506-b8f463449011?q=80&w=900&auto=format&fit=crop",
      desc: "No hood, no noise. A clean black crewneck in loopback fleece with a small chest hit — layers under jackets, stands alone with cargos.",
      details: "400gsm loopback fleece · Regular-boxy fit",
      rating: 4.7, reviews: 563,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["minimal", "everyday", "night", "relaxed"]
    },
    {
      id: "original-graphic-tee", name: "Original Graphic Tee", cat: "Tees", price: 42,
      img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=900&auto=format&fit=crop",
      desc: "Ecru heavyweight tee with the archive KOVA chest print. 240gsm so it drapes like a proper tee should — boxy, not clingy.",
      details: "240gsm organic cotton · Dropped shoulder, boxy fit",
      badge: "New", rating: 4.8, reviews: 394,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["statement", "everyday", "colour", "relaxed"]
    },
    {
      id: "mono-black-tee", name: "Mono Black Tee", cat: "Tees", price: 38, was: 48,
      img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=900&auto=format&fit=crop",
      desc: "The perfect black tee, argued over for a year: heavyweight cotton, ribbed collar that keeps its shape, tiny tonal logo. Buy two.",
      details: "240gsm organic cotton · True to size, dropped shoulder",
      badge: "Bestseller", rating: 4.9, reviews: 1893,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["minimal", "everyday", "night"]
    },
    {
      id: "solar-tracksuit-set", name: "Solar Tracksuit Set", cat: "Sets", price: 110, was: 135,
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop",
      desc: "Cropped hoodie and wide-leg jogger in solar yellow, sold as a set because splitting them up would be a crime. Airport, studio, street — sorted.",
      details: "Brushed fleece set · Cropped top, wide-leg jogger with drawcord",
      badge: "Limited", rating: 4.8, reviews: 287,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["statement", "colour", "relaxed", "oversized"]
    },
    {
      id: "utility-cargo-trouser", name: "Utility Cargo Trouser", cat: "Bottoms", price: 74,
      img: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=900&auto=format&fit=crop",
      desc: "Six pockets, bungee-adjustable hem, tapered leg. Built for people who carry everything and still want a clean silhouette.",
      details: "Ripstop cotton twill · True to waist, adjustable hem",
      badge: "Bestseller", rating: 4.8, reviews: 976,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["utility", "everyday", "night", "minimal"]
    },
    {
      id: "wide-leg-black-jean", name: "Wide-Leg Black Jean", cat: "Bottoms", price: 72, was: 88,
      img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=900&auto=format&fit=crop",
      desc: "Rigid black denim in a proper wide leg that pools over sneakers exactly right. No stretch, no fade games — just weight and shape.",
      details: "13oz rigid denim · High rise, wide leg",
      rating: 4.7, reviews: 648,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["oversized", "minimal", "night", "everyday"]
    },
    {
      id: "distressed-denim-short", name: "Distressed Denim Short", cat: "Bottoms", price: 48,
      img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=900&auto=format&fit=crop",
      desc: "Light-wash denim shorts with hand-finished distressing and a raw hem. Summer uniform, sorted — pairs with every tee we make.",
      details: "12oz denim, raw hem · Relaxed fit, true to waist",
      badge: "New", rating: 4.6, reviews: 231,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["relaxed", "colour", "everyday"]
    },
    {
      id: "sherpa-trucker-jacket", name: "Sherpa Trucker Jacket", cat: "Outerwear", price: 118,
      img: "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=900&auto=format&fit=crop",
      desc: "Rigid indigo denim outside, deep sherpa lining inside, cut boxy enough to swallow a hoodie. The jacket that ends the layering debate.",
      details: "Denim shell, sherpa lining · Boxy fit, size up for heavy layers",
      badge: "Limited", rating: 4.9, reviews: 412,
      variants: { label: "Size", options: ["XS", "S", "M", "L", "XL"] },
      tags: ["utility", "everyday", "oversized", "night"]
    },
    {
      id: "studio-white-cap", name: "Studio White Cap", cat: "Accessories", price: 28,
      img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=900&auto=format&fit=crop",
      desc: "Structured five-panel cap with tonal embroidery and an adjustable strap. Bad hair day, good fit day — same solution.",
      details: "Cotton twill, adjustable strap · One size",
      rating: 4.7, reviews: 519,
      variants: { label: "Colour", options: ["White", "Black", "Volt", "Stone"] },
      tags: ["minimal", "everyday", "utility"]
    },
    {
      id: "velocity-court-sneaker", name: "Velocity Court Sneaker", cat: "Footwear", price: 95, was: 120,
      img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=900&auto=format&fit=crop",
      desc: "Court silhouette, cushioned cup sole and a signal-orange hit that ties Drop 07 together. Clean enough for wide-leg denim, loud enough to matter.",
      details: "Leather and mesh upper · True to size, size up half if between",
      badge: "Drop 07", rating: 4.8, reviews: 733,
      variants: { label: "Size", options: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"] },
      tags: ["statement", "colour", "everyday", "utility"]
    }
  ],
  quiz: {
    title: "Drop Finder",
    resultTitle: "Your Drop 07 fit",
    resultText: "Three pieces matched to your energy — cop one, or take the full fit and delivery is on us.",
    questions: [
      {
        q: "Pick your energy:",
        options: [
          { label: "Main character — I get noticed", tags: ["statement", "colour"] },
          { label: "Clean and quiet — texture over logos", tags: ["minimal", "night"] },
          { label: "Comfort is the whole personality", tags: ["relaxed", "oversized"] },
          { label: "Utility — pockets, function, go", tags: ["utility", "everyday"] }
        ]
      },
      {
        q: "Your colour palette?",
        options: [
          { label: "Black on black on black", tags: ["minimal", "night"] },
          { label: "One loud colour, worn properly", tags: ["colour", "statement"] },
          { label: "Greys, ecru, washed tones", tags: ["relaxed", "everyday"] },
          { label: "Whatever survives the week", tags: ["utility", "everyday"] }
        ]
      },
      {
        q: "The fit you live in?",
        options: [
          { label: "Oversized everything", tags: ["oversized", "relaxed"] },
          { label: "Boxy top, tapered bottom", tags: ["utility", "everyday"] },
          { label: "Wide leg, pooled over sneakers", tags: ["oversized", "night"] },
          { label: "True to size, clean lines", tags: ["minimal", "everyday"] }
        ]
      },
      {
        q: "Where's this fit going?",
        options: [
          { label: "Night out — photos will happen", tags: ["night", "statement"] },
          { label: "Daily rotation, zero thought required", tags: ["everyday", "minimal"] },
          { label: "Travel, studio, long days", tags: ["utility", "relaxed"] },
          { label: "Everywhere — it's a uniform now", tags: ["oversized", "colour"] }
        ]
      }
    ]
  },
  reviews: [
    { stars: 5, text: "The Signal Orange Hoodie is stupidly good. Heavyweight, boxy, and I get asked about it every single time I wear it. KOVA sizing is spot on — usual size, perfect oversized fit.", name: "Jordan Mensah", meta: "London · Verified buyer" },
    { stars: 5, text: "Bought the cargos for the pockets, stayed for the fit. Bungee hem over sneakers is elite. Kai in the chat sized me perfectly first try.", name: "Alisha Rahman", meta: "Manchester · Verified buyer" },
    { stars: 5, text: "Third drop I've copped from and the quality keeps going up. Mono Black Tee hasn't lost its collar after twenty washes. This is my uniform brand now.", name: "Tomás Rivera", meta: "Bristol · Verified buyer" }
  ],
  faqs: [
    { q: "How does KOVA sizing run?", a: "Boxy and unisex by design. Take your usual size for the intended oversized fit on hoodies and sets, size down for a cleaner look. Tees are true to size with a dropped shoulder, bottoms are true to waist, and sneakers are true to size (size up half if you're between). Free 45-day returns if you want to try two." },
    { q: "How do drops work?", a: "We release a small drop every six weeks — twelve pieces, limited runs, no restocks. When a piece sells out, it's gone for good. The newsletter list gets 24-hour early access, which is how the orange hoodie sells out before it ever hits the homepage." },
    { q: "How fast is delivery?", a: "Free UK delivery over £75, otherwise £3.95. Orders before 2pm ship the same working day and land in 2–3 working days, fully tracked. Express next-working-day is available at checkout for last-minute fits." },
    { q: "What is your returns policy?", a: "45-day free returns, no interrogation. Try it on, check it with your rotation, and if it's not you, send it back unused with tags on. Refunds land within 5 working days; exchanges ship as soon as your return scans." },
    { q: "Are KOVA pieces unisex?", a: "Yes — everything is designed unisex and graded on real bodies across XS–XL. The fit notes on each product tell you exactly how it sits, and Kai in the chat can size you in about thirty seconds." },
    { q: "How do I look after heavyweight fleece?", a: "Wash inside out at 30°, hang dry, and never tumble the graphic tees. The 450gsm fleece is pre-shrunk, so the boxy fit you buy is the fit you keep. Denim: wash rarely, cold, inside out." }
  ]
};

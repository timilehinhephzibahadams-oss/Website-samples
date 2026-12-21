/* Ember & Oak — concept demo store data */
window.BRAND = {
  slug: "candles",
  name: "Ember & Oak",
  designLabel: "Ember & Oak — Home & candles design",
  currency: "£",
  freeShipping: 60,
  shippingNote: "Free UK delivery over £60 · 2–4 working days, tracked & plastic-free.",
  returnsNote: "30-day returns on unburned candles; damaged in transit replaced free.",
  discountCode: "COSY10",
  giftReply: "What a lovely gift. Our most-gifted picks are below — every candle arrives in a kraft gift box with a scent card, and you can add gift wrap and a handwritten message at checkout. Fireside Amber suits almost everyone; Bergamot & Neroli is the brighter, fresher choice.",
  welcomeText: "Slow evenings start here. Use this code for 10% off your first order — hand-poured in small batches, with free UK delivery over £60.",
  assistant: {
    name: "Wren",
    role: "Ember & Oak scent guide",
    helpTopics: "scent choice, burn care and gifting",
    greeting: "Hello, I'm Wren — your Ember & Oak scent guide. Tell me the mood you're after (cosy, bright, calm) or who you're gifting for, and I'll match you to a scent. I can also help with burn care and the Candle Club.",
    chips: [
      "Which candle for cosy evenings?",
      "How long do your candles burn?",
      "How do I stop tunnelling?",
      "Tell me about the Candle Club",
      "A gift for my mum",
      "Are they safe around pets?"
    ],
    intents: [
      {
        keys: ["burn time", "how long", "hours", "lasts", "burn for"],
        reply: "Our Classic 220g candles burn for around 45 hours, and the Large 400g for up to 70 hours — that's roughly 25–30 evenings of glow. Burn for 2–4 hours at a time for the cleanest, most even melt.",
        products: ["fireside-amber-candle", "smoked-oak-vanilla-candle"]
      },
      {
        keys: ["tunnelling", "tunneling", "tunnel", "first burn", "wick", "trim", "candle care", "soot", "mushroom"],
        reply: "Three little rituals make all the difference: 1) On the first burn, let the wax melt right to the edges (about 2–3 hours) to prevent tunnelling. 2) Trim the wick to 5mm before each burn — no soot, no mushrooming. 3) Keep burns to 4 hours max and let the jar cool before relighting.",
        products: ["fireside-amber-candle", "slow-sunday-candle"]
      },
      {
        keys: ["scent strength", "throw", "strong", "too strong", "room size", "large room", "small room", "fill the room", "subtle"],
        reply: "Our Classic 220g is made for bedrooms, bathrooms and snug living rooms. For open-plan spaces or high ceilings, go Large 400g — or pair a candle with the Botanical Reed Diffuser for layered, all-day scent. Prefer subtle? Slow Sunday and the Unscented Pillar Trio are our gentlest options.",
        products: ["botanical-reed-diffuser", "slow-sunday-candle", "unscented-pillar-trio"]
      },
      {
        keys: ["pet", "cat", "dog", "safe around", "bird"],
        reply: "We use a clean coconut-soy wax blend with phthalate-free fragrance oils and lead-free cotton wicks. As with any candle, burn in a ventilated room, keep out of reach of curious paws and tails, and never leave a flame unattended. For fragrance-free glow, the Unscented Pillar Trio is a favourite with pet owners.",
        products: ["unscented-pillar-trio"]
      },
      {
        keys: ["subscription", "candle club", "pause", "skip", "cancel", "every month", "monthly"],
        reply: "The Candle Club sends a seasonal candle (worth £34) plus a little extra — matches, a scent card, sometimes a tea light duo. Monthly is £27 a box, every 2 months £29, quarterly £31. Pause, skip or cancel any time from your account — no emails, no phone calls, no fuss.",
        products: ["candle-club"]
      },
      {
        keys: ["wedding", "favours", "favors", "bulk", "corporate", "wholesale", "event", "bulk order"],
        reply: "We love a wedding favour. Mini candles and pillar trios can be made in batches with custom labels (names, dates, a short message) — orders of 30+ get 15% off and a dedicated pour date. Corporate gifting works the same way, with your branding on the sleeve. Leave your details and the studio will send the bulk price list.",
        products: ["unscented-pillar-trio", "golden-hour-pillar-set"],
        lead: true
      },
      {
        keys: ["refill", "reuse", "jar", "empty", "recycle", "second life"],
        reply: "Don't bin that jar — our amber glass is made to be reused for brushes, herbs or bedside bits. To clean it: freeze for an hour, pop the wax disc out, wash in warm soapy water. Fragrance Oil Refill Duos top up diffusers, and Candle Club members get refill pricing on returning jars.",
        products: ["fragrance-oil-refill-duo", "ceramic-herb-planter"]
      },
      {
        keys: ["diffuser", "reeds", "flip", "reed"],
        reply: "The Botanical Reed Diffuser lasts 10–12 weeks. Flip the reeds once a week for a scent refresh (more often for a stronger throw, less for subtle), and top up with the Fragrance Oil Refill Duo when the level drops — it works out far cheaper than a new diffuser.",
        products: ["botanical-reed-diffuser", "fragrance-oil-refill-duo"]
      },
      {
        keys: ["gift wrap", "wrapping", "gift message", "handwritten", "note card", "wrap"],
        reply: "Gift wrap is available at checkout for £3.50 — kraft paper, twine and a dried orange slice, with your message handwritten on a scent card. No prices are ever included in the parcel, and we can send it straight to them.",
        products: ["fireside-amber-candle", "bergamot-neroli-candle"]
      },
      {
        keys: ["cosy", "cozy", "evening", "winter", "fireside", "warm scent", "autumn"],
        reply: "For proper cosy evenings, start here — warm amber, smoked oak and slow Sunday vanilla. Light one an hour before you settle in and the room does the rest.",
        products: ["fireside-amber-candle", "smoked-oak-vanilla-candle", "slow-sunday-candle"]
      },
      {
        keys: ["citrus", "fresh", "bright", "morning", "energising", "energizing", "wake up", "kitchen"],
        reply: "Bright and uplifting, coming up. Bergamot & Neroli is our morning-in-a-jar; Sicilian Citrus cuts through kitchen cooking smells beautifully.",
        products: ["bergamot-neroli-candle", "sicilian-citrus-candle"]
      }
    ]
  },
  products: [
    {
      id: "fireside-amber-candle",
      name: "Fireside Amber Candle",
      cat: "Candles",
      price: 34,
      was: 40,
      img: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=900&auto=format&fit=crop",
      desc: "Our signature. Top: smoked cedar. Heart: amber and clove. Base: warm musk and a whisper of leather — like settling into the good chair by the fire.",
      details: "220g coconut-soy wax · ~45-hour burn · hand-poured in small batches",
      badge: "Bestseller",
      rating: 4.9,
      reviews: 1284,
      variants: { label: "Size", options: ["Classic 220g", "Large 400g"] },
      tags: ["woody", "cosy", "calm", "gift"]
    },
    {
      id: "bergamot-neroli-candle",
      name: "Bergamot & Neroli Candle",
      cat: "Candles",
      price: 32,
      img: "https://images.unsplash.com/photo-1596433809252-260c2745dfdd?q=80&w=900&auto=format&fit=crop",
      desc: "Sunshine, bottled. Top: Calabrian bergamot. Heart: neroli and orange blossom. Base: soft white musk. The one for slow bright mornings.",
      details: "220g coconut-soy wax · ~45-hour burn · phthalate-free fragrance",
      badge: "New season",
      rating: 4.8,
      reviews: 642,
      variants: { label: "Size", options: ["Classic 220g", "Large 400g"] },
      tags: ["citrus", "floral", "fresh", "energising", "gift"]
    },
    {
      id: "unscented-pillar-trio",
      name: "Unscented Pillar Trio",
      cat: "Candles",
      price: 28,
      img: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?q=80&w=900&auto=format&fit=crop",
      desc: "Pure glow, no fragrance. Three hand-finished pillars in graduated heights for dinner tables, baths and wedding styling.",
      details: "Set of 3 pillars · up to 60-hour combined burn · fragrance-free",
      rating: 4.7,
      reviews: 389,
      variants: { label: "Finish", options: ["Ivory", "Sand", "Terracotta"] },
      tags: ["calm", "cosy", "gift"]
    },
    {
      id: "smoked-oak-vanilla-candle",
      name: "Smoked Oak & Vanilla Candle",
      cat: "Candles",
      price: 36,
      img: "https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?q=80&w=900&auto=format&fit=crop",
      desc: "Top: black pepper. Heart: smoked oak and tobacco leaf. Base: bourbon vanilla. Deep, warm and quietly confident.",
      details: "220g coconut-soy wax · ~45-hour burn · crackling wooden wick option",
      rating: 4.9,
      reviews: 517,
      variants: { label: "Size", options: ["Classic 220g", "Large 400g"] },
      tags: ["woody", "cosy", "calm", "gift"]
    },
    {
      id: "golden-hour-pillar-set",
      name: "Golden Hour Pillar Set",
      cat: "Candles",
      price: 42,
      was: 48,
      img: "https://images.unsplash.com/photo-1601479604588-68d9e6d386b5?q=80&w=900&auto=format&fit=crop",
      desc: "Sculptural pillars in honeyed tones that catch the last of the light. Lightly scented with fig and amber; beautiful unlit, too.",
      details: "Set of 4 pillars · fig & amber scent · hand-finished, slight variation is part of the charm",
      badge: "Gift pick",
      rating: 4.8,
      reviews: 274,
      variants: { label: "Palette", options: ["Golden hour", "Dusk", "Clay"] },
      tags: ["cosy", "calm", "gift"]
    },
    {
      id: "slow-sunday-candle",
      name: "Slow Sunday Candle",
      cat: "Candles",
      price: 34,
      img: "https://images.unsplash.com/photo-1570823635306-250abb06d4b3?q=80&w=900&auto=format&fit=crop",
      desc: "Top: oat milk and honey. Heart: linen and white tea. Base: sandalwood. Made for long breakfasts and nowhere to be.",
      details: "220g coconut-soy wax · ~45-hour burn · gentle scent throw",
      rating: 4.9,
      reviews: 903,
      variants: { label: "Size", options: ["Classic 220g", "Large 400g"] },
      tags: ["calm", "fresh", "cosy", "gift"]
    },
    {
      id: "sicilian-citrus-candle",
      name: "Sicilian Citrus Candle",
      cat: "Candles",
      price: 30,
      img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=900&auto=format&fit=crop",
      desc: "Top: Sicilian lemon and grapefruit. Heart: basil leaf. Base: vetiver. Bright enough to reset a kitchen after Sunday lunch.",
      details: "220g coconut-soy wax · ~45-hour burn · great for kitchens & hallways",
      rating: 4.7,
      reviews: 458,
      variants: { label: "Size", options: ["Classic 220g", "Large 400g"] },
      tags: ["citrus", "fresh", "energising"]
    },
    {
      id: "botanical-reed-diffuser",
      name: "Botanical Reed Diffuser",
      cat: "Diffusers & Oils",
      price: 38,
      img: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=900&auto=format&fit=crop",
      desc: "Flameless, always-on scent. Eucalyptus, fig leaf and cedar in a refillable amber bottle with natural rattan reeds.",
      details: "200ml · lasts 10–12 weeks · refillable bottle, 8 reeds included",
      badge: "Bestseller",
      rating: 4.8,
      reviews: 731,
      variants: { label: "Scent", options: ["Eucalyptus & Fig", "Bergamot & Neroli", "Smoked Oak"] },
      tags: ["fresh", "calm", "woody", "gift"]
    },
    {
      id: "fragrance-oil-refill-duo",
      name: "Fragrance Oil Refill Duo",
      cat: "Diffusers & Oils",
      price: 18,
      was: 22,
      img: "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?q=80&w=900&auto=format&fit=crop",
      desc: "Two refill oils for your diffuser or oil burner — pick your pair and keep the scent going for a fraction of a new bottle.",
      details: "2 × 100ml refills · fresh reeds included · plastic-free packaging",
      rating: 4.6,
      reviews: 296,
      variants: { label: "Pairing", options: ["Citrus duo", "Woodland duo", "Calm duo"] },
      tags: ["citrus", "fresh", "calm", "energising"]
    },
    {
      id: "candle-club",
      name: "The Candle Club Subscription",
      cat: "Subscriptions",
      price: 27,
      was: 34,
      img: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=900&auto=format&fit=crop",
      desc: "A seasonal candle (worth £34) plus a little extra, delivered on your rhythm. Members vote on upcoming scents and get first pours of limited batches. Pause, skip or cancel any time.",
      details: "Monthly £27 · every 2 months £29 · quarterly £31 per box · free delivery on club boxes",
      badge: "Save £7 a box",
      rating: 5.0,
      reviews: 1102,
      variants: { label: "Frequency", options: ["Monthly", "Every 2 months", "Quarterly"] },
      tags: ["cosy", "calm", "gift"]
    },
    {
      id: "ceramic-herb-planter",
      name: "Ceramic Herb Planter",
      cat: "Home Comforts",
      price: 24,
      img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=900&auto=format&fit=crop",
      desc: "A matte stoneware planter for basil on the windowsill — or for giving your finished candle jars a second life, herb-garden style.",
      details: "Stoneware · drainage hole & saucer · 14cm diameter",
      rating: 4.7,
      reviews: 183,
      variants: { label: "Glaze", options: ["Oat", "Terracotta", "Sage"] },
      tags: ["fresh", "calm", "gift"]
    },
    {
      id: "washed-linen-bedding-set",
      name: "Washed Linen Bedding Set",
      cat: "Home Comforts",
      price: 120,
      was: 145,
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=900&auto=format&fit=crop",
      desc: "Stonewashed European flax that gets softer with every wash. Breathable in summer, cosy in winter — the slow-living staple.",
      details: "100% European flax linen · duvet cover + 2 pillowcases · OEKO-TEX® certified",
      badge: "Slow living",
      rating: 4.9,
      reviews: 264,
      variants: { label: "Size", options: ["Double", "King", "Super King"] },
      tags: ["calm", "cosy", "gift"]
    }
  ],
  quiz: {
    title: "Scent Finder",
    resultTitle: "Your scent match",
    resultText: "Based on your mood, room and season, these three were poured for you. Start with the first — it's the closest match.",
    questions: [
      {
        q: "What mood are you lighting for?",
        options: [
          { label: "Cosy evenings in — blanket, book, low light", tags: ["cosy", "woody"] },
          { label: "Wake up bright — fresh start energy", tags: ["energising", "citrus", "fresh"] },
          { label: "Calm & reset — unwind and breathe out", tags: ["calm", "floral"] },
          { label: "It's a gift — something anyone would love", tags: ["gift", "cosy"] }
        ]
      },
      {
        q: "Which room is it for?",
        options: [
          { label: "Living room — warm and welcoming", tags: ["woody", "cosy"] },
          { label: "Bedroom — soft and restful", tags: ["calm", "floral"] },
          { label: "Kitchen or hallway — fresh and bright", tags: ["citrus", "fresh", "energising"] },
          { label: "Bathroom — spa-like and clean", tags: ["fresh", "calm"] }
        ]
      },
      {
        q: "Pick a season feeling:",
        options: [
          { label: "Autumn fireside, leaves crunching outside", tags: ["woody", "cosy"] },
          { label: "Spring blossom after rain", tags: ["floral", "fresh"] },
          { label: "High summer, citrus groves and shade", tags: ["citrus", "energising"] },
          { label: "Deep winter, everything slows down", tags: ["calm", "cosy"] }
        ]
      },
      {
        q: "How strong do you like your scent?",
        options: [
          { label: "Bold — fill the whole room", tags: ["woody", "energising"] },
          { label: "Gentle — a soft background glow", tags: ["calm", "floral"] },
          { label: "Fresh and noticeable, never heavy", tags: ["fresh", "citrus"] },
          { label: "Barely-there or fragrance-free", tags: ["calm"] }
        ]
      }
    ]
  },
  reviews: [
    {
      stars: 5,
      text: "Fireside Amber has genuinely changed our evenings. The whole front room smells like a cottage in the Cotswolds, and one candle lasted us nearly two months of nightly burns.",
      name: "Harriet M.",
      meta: "Verified buyer · Bath"
    },
    {
      stars: 5,
      text: "Joined the Candle Club as a treat to myself and it's the best post I get. September's scent was one I'd never have picked and now it's my favourite. Pausing for a holiday took ten seconds.",
      name: "Priya S.",
      meta: "Candle Club member · Manchester"
    },
    {
      stars: 5,
      text: "Bought Bergamot & Neroli for my mum with the gift wrap — she rang me before she'd even lit it because the box smelled so good. Already ordered two more for Christmas.",
      name: "Tom W.",
      meta: "Verified buyer · Edinburgh"
    }
  ],
  faqs: [
    {
      q: "How long do Ember & Oak candles burn?",
      a: "Classic 220g candles burn for around 45 hours and Large 400g for up to 70 hours. For the best result, burn for 2–4 hours at a time and let the wax melt to the edges on the first burn."
    },
    {
      q: "What wax do you use — and is it safe around pets?",
      a: "We hand-pour a coconut-soy wax blend with phthalate-free fragrance oils and lead-free cotton wicks. Burn in a ventilated room, keep flames away from curious pets, and never leave a candle unattended. Our Unscented Pillar Trio is the fragrance-free option."
    },
    {
      q: "How does the Candle Club subscription work?",
      a: "Choose monthly (£27), every 2 months (£29) or quarterly (£31) and we'll send a seasonal candle worth £34 plus a little extra, with free delivery. Pause, skip or cancel any time from your account — no lock-in."
    },
    {
      q: "Can I send a candle as a gift?",
      a: "Yes — add gift wrap at checkout for £3.50 and we'll wrap it in kraft paper and twine with your message handwritten on a scent card. Prices are never included, and we can deliver straight to them."
    },
    {
      q: "What are your delivery and returns policies?",
      a: "UK delivery is free over £60 (otherwise £4.95), tracked and plastic-free, arriving in 2–4 working days. Unburned candles can be returned within 30 days, and anything damaged in transit is replaced free."
    },
    {
      q: "Do you do wedding favours or corporate gifts?",
      a: "We do. Mini candles and pillar sets can be poured in batches of 30+ with custom labels at 15% off, and corporate orders can carry your branding on the sleeve. Chat to Wren or join the list and the studio will send the bulk price list."
    }
  ]
};

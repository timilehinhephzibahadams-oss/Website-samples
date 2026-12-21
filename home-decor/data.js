/* Haven & Hue — concept demo store data */
window.BRAND = {
  slug: "home-decor",
  name: "Haven & Hue",
  designLabel: "Haven & Hue — Home Decor design",
  currency: "£",
  freeShipping: 100,
  shippingNote: "Free UK delivery over £100 · small pieces 2–4 working days; furniture arrives by booked two-person delivery within 7–14 days.",
  returnsNote: "60-day home trial on sofas and armchairs, 30-day returns on everything else — large furniture collected free.",
  discountCode: "HAVEN10",
  giftReply: "A housewarming gift that actually gets used — lovely. Our most-gifted pieces are below: the stoneware vase and linen cushion set suit almost any home, and every order can include gift wrap and a handwritten note at checkout. Not sure of their style? The Room Finder in the shop takes 60 seconds.",
  welcomeText: "Rooms that feel like you start here. Use this code for 10% off your first order — furniture, lighting and finishing touches, with free UK delivery over £100.",
  assistant: {
    name: "Maya",
    role: "Haven & Hue interior stylist",
    helpTopics: "room styling, sizing, colour palettes and furniture care",
    greeting: "Hello, I'm Maya — your Haven & Hue interior stylist. Tell me which room you're working on and the feeling you want (calm, warm, bright, a little dramatic), and I'll pull pieces that work together. I can also help with sofa and rug sizing.",
    chips: [
      "Help me style my living room",
      "What size rug do I need?",
      "Which sofa suits a small flat?",
      "How do I layer lighting?",
      "Book a free room consultation",
      "A housewarming gift idea"
    ],
    intents: [
      {
        keys: ["consultation", "room plan", "design help", "interior design", "book a call", "stylist appointment", "free consultation"],
        reply: "I'd love to help properly. Our free 20-minute room consultation pairs you with a stylist (often me) over video: bring photos and rough measurements, and we'll leave you with a palette, a layout sketch and a shortlist that fits your budget — no obligation to buy. Leave your name and email here and we'll send booking times.",
        products: ["haven-three-seater-sofa", "wool-flatweave-rug"],
        lead: true
      },
      {
        keys: ["rug size", "what size rug", "rug for", "rug under"],
        reply: "Rule of thumb: the rug should anchor the seating, not float under the coffee table. For a 3-seater sofa, 200 × 290cm lets the front legs of the sofa and armchairs sit on the rug — that's what makes a room feel pulled together. In smaller rooms, 160 × 230cm with just the front legs on works beautifully. Leave 20–30cm of floor visible around the edges.",
        products: ["wool-flatweave-rug", "haven-three-seater-sofa"]
      },
      {
        keys: ["small flat", "small room", "small space", "tiny", "studio flat", "compact"],
        reply: "Small rooms love leggy furniture and light bouncing around. Our Haven sofa sits on slim oak legs so you see floor underneath, the arched mirror doubles the light from a window, and a pendant frees up side-table space a floor lamp would eat. Keep the palette to two tones plus one accent and the room will read calm, not cramped.",
        products: ["haven-three-seater-sofa", "arched-brass-mirror", "sculptural-pendant-light"]
      },
      {
        keys: ["layer lighting", "lighting layers", "too dark", "dark room", "brighten", "lamp placement"],
        reply: "Think in three layers: ambient (pendant or ceiling light for the whole room), task (a table lamp where you read or work) and accent (a low glow that makes corners feel intentional). Warm bulbs — 2700K — flatter cream, clay and olive tones. Two smaller lamps beat one big overhead light every time.",
        products: ["brass-table-lamp", "sculptural-pendant-light"]
      },
      {
        keys: ["sofa size", "will it fit", "measure", "doorway", "delivery access", "assembly", "assemble"],
        reply: "Measure twice, relax once: check your doorway width (most UK doors are 76–84cm) and any tight hallway turns. The Haven 3-seater is 212cm wide with removable legs and a seat depth of 98cm, and our two-person team carries it to your room of choice, assembles it and takes the packaging away. If it truly won't fit, collection is free under the 60-day home trial.",
        products: ["haven-three-seater-sofa", "boucle-armchair"]
      },
      {
        keys: ["colour palette", "color palette", "colours go", "colors go", "match my", "olive", "clay", "cream walls"],
        reply: "Our house palette is warm cream, clay, olive and brushed brass — it works because every tone shares the same warmth. Start with cream as the base (sofa, bedding, rug), add clay or olive in cushions and one larger piece, then repeat brass in two or three small moments: lamp, mirror, picture frames. Tell me your wall colour and I'll fine-tune it.",
        products: ["linen-cushion-set", "arched-brass-mirror", "brass-table-lamp"]
      },
      {
        keys: ["care", "clean", "wash", "stain", "spill", "pet friendly", "dog on", "cat scratch"],
        reply: "Good news: our sofa and armchair fabrics are stain-resistant woven blends — most spills lift with a damp cloth if you catch them quickly, and covers unzip for a gentle machine wash. Linen bedding and cushions wash at 40° and soften over time. Wool rugs just need a weekly vacuum without the beater bar; blot, never rub, any spill.",
        products: ["washed-linen-bedding-set", "wool-flatweave-rug"]
      },
      {
        keys: ["mirror", "hang", "wall art", "gallery wall", "picture"],
        reply: "Hang the centre of a mirror or artwork at about 145cm from the floor — eye level for most people. An arched mirror opposite or beside a window bounces the most light; lean it against the wall for a relaxed, magazine look. For a gallery wall, lay the frames on the floor first and keep gaps consistent at 4–5cm.",
        products: ["arched-brass-mirror", "gallery-wall-art-set"]
      },
      {
        keys: ["living room", "style my", "where do i start", "new home", "just moved", "empty room"],
        reply: "Start with the three anchors — sofa, rug, lighting — in that order, and let everything else follow. These three are our most-loved living room foundation: a warm neutral sofa, a rug big enough to anchor it, and a brass lamp for the evening glow. Add cushions and art last, once you've lived with the room a little.",
        products: ["haven-three-seater-sofa", "wool-flatweave-rug", "brass-table-lamp"]
      },
      {
        keys: ["bedroom", "sleep", "bedding", "duvet", "calm bedroom"],
        reply: "A calm bedroom is mostly texture and light: washed linen that breathes, cushions in two tones, and warm low lighting instead of the big light. These are the pieces our customers build bedrooms around.",
        products: ["washed-linen-bedding-set", "linen-cushion-set", "brass-table-lamp"]
      }
    ]
  },
  products: [
    {
      id: "haven-three-seater-sofa",
      name: "Haven Three-Seater Sofa",
      cat: "Furniture",
      price: 1299,
      was: 1499,
      img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=900&auto=format&fit=crop",
      desc: "Deep, feather-wrapped cushions in a warm oatmeal weave, on slim solid-oak legs. The sofa you plan the whole room around — and nap on by accident.",
      details: "W212 × D98 × H84cm · stain-resistant woven fabric · removable, washable covers · 60-day home trial",
      badge: "Bestseller",
      rating: 4.9,
      reviews: 842,
      variants: { label: "Colour", options: ["Oatmeal", "Olive", "Clay"] },
      tags: ["living", "warm", "calm", "classic", "cosy"]
    },
    {
      id: "boucle-armchair",
      name: "Cloud Bouclé Armchair",
      cat: "Furniture",
      price: 649,
      img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=900&auto=format&fit=crop",
      desc: "A sculptural reading chair in nubby ivory bouclé with a gently curved back that hugs rather than perches. Made for the corner by the window.",
      details: "W78 × D82 × H76cm · bouclé upholstery · solid beech frame · 60-day home trial",
      badge: "New in",
      rating: 4.8,
      reviews: 317,
      variants: { label: "Colour", options: ["Ivory", "Sand", "Sage"] },
      tags: ["living", "calm", "modern", "statement", "cosy"]
    },
    {
      id: "oak-coffee-table",
      name: "Atelier Oak Coffee Table",
      cat: "Furniture",
      price: 429,
      was: 499,
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=900&auto=format&fit=crop",
      desc: "Solid European oak with softly rounded edges and a lower shelf for books you actually read. Finished in natural oil so the grain does the talking.",
      details: "L120 × W60 × H40cm · solid European oak · natural oil finish · assembles in 10 minutes",
      rating: 4.8,
      reviews: 264,
      variants: { label: "Finish", options: ["Natural oak", "Smoked oak", "Walnut stain"] },
      tags: ["living", "natural", "warm", "classic", "minimal"]
    },
    {
      id: "brass-table-lamp",
      name: "Halo Brass Table Lamp",
      cat: "Lighting",
      price: 189,
      img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=900&auto=format&fit=crop",
      desc: "Brushed brass with a linen drum shade that turns harsh light into evening. Dimmable, warm, and heavy enough to feel like it means it.",
      details: "H52cm · brushed brass & linen shade · dimmable, 2700K bulb included · fabric-wrapped cable",
      badge: "Bestseller",
      rating: 4.9,
      reviews: 593,
      variants: { label: "Finish", options: ["Brushed brass", "Antique bronze", "Matte black"] },
      tags: ["living", "bedroom", "warm", "classic", "cosy"]
    },
    {
      id: "sculptural-pendant-light",
      name: "Sculptural Pendant Light",
      cat: "Lighting",
      price: 349,
      was: 399,
      img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=900&auto=format&fit=crop",
      desc: "A cluster of warm glass globes on brass drops — part light, part sculpture. Hang it low over a dining table or reading corner and watch the room gather under it.",
      details: "Adjustable drop 60–150cm · hand-blown glass globes · dimmable · professional fitting recommended",
      badge: "Statement piece",
      rating: 4.7,
      reviews: 188,
      variants: { label: "Size", options: ["3-globe", "5-globe", "7-globe"] },
      tags: ["living", "modern", "statement", "bright", "warm"]
    },
    {
      id: "wool-flatweave-rug",
      name: "Atlas Wool Flatweave Rug",
      cat: "Textiles",
      price: 389,
      img: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=900&auto=format&fit=crop",
      desc: "Hand-loomed wool in a warm ivory and clay pattern that hides everyday life gracefully. Flatweave, so doors glide over it and chairs don't wobble.",
      details: "100% New Zealand wool · hand-loomed · rug pad recommended · naturally stain-resistant",
      rating: 4.8,
      reviews: 421,
      variants: { label: "Size", options: ["160 × 230cm", "200 × 290cm", "250 × 350cm"] },
      tags: ["living", "warm", "natural", "cosy", "classic"]
    },
    {
      id: "linen-cushion-set",
      name: "Washed Linen Cushion Set",
      cat: "Textiles",
      price: 89,
      was: 110,
      img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=900&auto=format&fit=crop",
      desc: "Four stonewashed linen cushions in clay, olive, oatmeal and cream — the fastest way to make a sofa look styled rather than sat on.",
      details: "Set of 4 · 50 × 50cm · feather-blend inserts included · removable covers, wash at 40°",
      badge: "Gift pick",
      rating: 4.8,
      reviews: 706,
      variants: { label: "Palette", options: ["Clay & olive", "All neutrals", "Sage & cream"] },
      tags: ["living", "bedroom", "warm", "cosy", "natural"]
    },
    {
      id: "washed-linen-bedding-set",
      name: "Washed Linen Bedding Set",
      cat: "Textiles",
      price: 169,
      was: 199,
      img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=900&auto=format&fit=crop",
      desc: "Stonewashed European flax that breathes in summer, insulates in winter and gets softer with every wash. Hotel calm, at home.",
      details: "100% European flax linen · duvet cover + 2 pillowcases · OEKO-TEX® certified",
      badge: "Bestseller",
      rating: 4.9,
      reviews: 958,
      variants: { label: "Size", options: ["Double", "King", "Super King"] },
      tags: ["bedroom", "calm", "natural", "minimal", "cosy"]
    },
    {
      id: "arched-brass-mirror",
      name: "Arched Brass Wall Mirror",
      cat: "Decor",
      price: 279,
      img: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=900&auto=format&fit=crop",
      desc: "A full-length arch in brushed brass that bounces light into the darkest corners. Hang it, or lean it for that relaxed magazine look.",
      details: "H170 × W70cm · brushed brass frame · safety-backed glass · wall fixings included",
      rating: 4.9,
      reviews: 374,
      variants: { label: "Finish", options: ["Brushed brass", "Matte black", "Antique bronze"] },
      tags: ["living", "bedroom", "bright", "classic", "statement", "small-space"]
    },
    {
      id: "stoneware-vase",
      name: "Studio Stoneware Vase",
      cat: "Decor",
      price: 64,
      img: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=900&auto=format&fit=crop",
      desc: "Hand-thrown stoneware with a reactive clay glaze — no two exactly alike. Beautiful with branches, dried grasses, or absolutely nothing in it.",
      details: "H32cm · hand-thrown stoneware · watertight glaze · each piece unique",
      badge: "Gift pick",
      rating: 4.7,
      reviews: 512,
      variants: { label: "Colour", options: ["Clay", "Cream", "Olive"] },
      tags: ["living", "natural", "warm", "minimal", "classic"]
    },
    {
      id: "gallery-wall-art-set",
      name: "Gallery Wall Art Set",
      cat: "Decor",
      price: 145,
      was: 175,
      img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=900&auto=format&fit=crop",
      desc: "Six warm abstract prints in oak frames, curated to hang together so you don't have to agonise over the arrangement. Template included.",
      details: "Set of 6 framed prints · solid oak frames · hanging template & fixings included",
      rating: 4.6,
      reviews: 229,
      variants: { label: "Palette", options: ["Warm neutrals", "Olive & clay", "Monochrome"] },
      tags: ["living", "modern", "warm", "statement", "minimal"]
    },
    {
      id: "terracotta-planter",
      name: "Terracotta Floor Planter",
      cat: "Decor",
      price: 58,
      img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=900&auto=format&fit=crop",
      desc: "A generous hand-finished terracotta planter on oak feet — sized for a fiddle-leaf fig, an olive tree, or the plant you're determined to keep alive this time.",
      details: "Ø38 × H45cm with stand · drainage hole & saucer · indoor use",
      rating: 4.7,
      reviews: 341,
      variants: { label: "Colour", options: ["Terracotta", "Cream", "Olive"] },
      tags: ["living", "natural", "bright", "warm", "classic"]
    }
  ],
  quiz: {
    title: "Room Finder",
    resultTitle: "Your room, pulled together",
    resultText: "Based on your room, palette and the feeling you're after, start with these three — they're chosen to work as a set, not just one by one.",
    questions: [
      {
        q: "Which room are we styling?",
        options: [
          { label: "Living room — where everyone gathers", tags: ["living", "cosy"] },
          { label: "Bedroom — calm above all else", tags: ["bedroom", "calm"] },
          { label: "A small flat that has to do everything", tags: ["small-space", "bright", "living"] },
          { label: "A dining or reading corner with main-character energy", tags: ["statement", "modern"] }
        ]
      },
      {
        q: "Pick a palette:",
        options: [
          { label: "Warm cream, clay and brass", tags: ["warm", "classic"] },
          { label: "Olive, oatmeal and natural oak", tags: ["natural", "calm"] },
          { label: "Soft neutrals, lots of texture", tags: ["minimal", "cosy"] },
          { label: "Bright and airy, light everywhere", tags: ["bright", "modern"] }
        ]
      },
      {
        q: "How should the room feel at 7pm?",
        options: [
          { label: "Golden and cosy — lamps on, world off", tags: ["cosy", "warm"] },
          { label: "Calm and uncluttered, like a boutique hotel", tags: ["calm", "minimal"] },
          { label: "Sociable and a little dramatic", tags: ["statement", "modern"] },
          { label: "Fresh and green, windows open", tags: ["natural", "bright"] }
        ]
      },
      {
        q: "Where do you want to start?",
        options: [
          { label: "One anchor piece to build around", tags: ["classic", "living"] },
          { label: "Lighting — my room feels flat after dark", tags: ["warm", "bright"] },
          { label: "Soft layers: textiles, cushions, bedding", tags: ["cosy", "natural"] },
          { label: "Finishing touches that make it look styled", tags: ["statement", "minimal"] }
        ]
      }
    ]
  },
  reviews: [
    {
      stars: 5,
      text: "The Haven sofa survived our 60-day trial in about six days — we stopped pretending we might send it back. Delivery team carried it up two flights, assembled it, and the oatmeal fabric has already survived a toddler and a glass of red.",
      name: "Charlotte E.",
      meta: "Verified buyer · Bristol"
    },
    {
      stars: 5,
      text: "Maya's free consultation saved me from ordering a rug two sizes too small. The Atlas in 200 × 290 pulled the whole living room together, and the brass lamp makes evenings feel like a boutique hotel.",
      name: "Daniel O.",
      meta: "Room consultation client · Leeds"
    },
    {
      stars: 5,
      text: "Bought the linen bedding and cushion set for our spare room and guests keep asking where they're from. Washed three times already and somehow softer each time. This is my third Haven & Hue order.",
      name: "Amara S.",
      meta: "Verified buyer · London"
    }
  ],
  faqs: [
    {
      q: "How does furniture delivery work?",
      a: "Small pieces arrive tracked in 2–4 working days, free over £100. Sofas, armchairs and tables come by booked two-person delivery within 7–14 days: we carry them to your room of choice, assemble them and take all packaging away. You'll choose a day and get a two-hour window."
    },
    {
      q: "What if the sofa doesn't suit my room?",
      a: "Sofas and armchairs come with a 60-day home trial — live with it, and if it isn't right we'll collect it free and refund you in full. Everything else has 30-day returns, with free collection on large items."
    },
    {
      q: "How do I choose the right rug size?",
      a: "For most living rooms, 200 × 290cm lets the front legs of your sofa and chairs sit on the rug, which is what makes the seating feel connected. Smaller rooms suit 160 × 230cm. Maya, our stylist in the chat, can sense-check your measurements, or book a free room consultation."
    },
    {
      q: "Are your fabrics pet and family friendly?",
      a: "Yes — sofa and armchair fabrics are stain-resistant woven blends, covers unzip for gentle machine washing, and linen bedding and cushions wash at 40°. Wool rugs are naturally resilient; vacuum weekly without the beater bar and blot spills rather than rubbing."
    },
    {
      q: "Do you offer a styling or consultation service?",
      a: "We do, and the first one is free: a 20-minute video call with a Haven & Hue stylist. Bring photos and rough measurements and leave with a palette, layout ideas and a shortlist matched to your budget. Chat to Maya to book."
    },
    {
      q: "Can I send something as a housewarming gift?",
      a: "Absolutely — add gift wrap and a handwritten note at checkout, prices are never included, and we can deliver straight to their new home. The stoneware vase and linen cushion set are our most-gifted pieces."
    }
  ]
};

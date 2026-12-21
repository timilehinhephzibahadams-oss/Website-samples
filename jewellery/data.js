/* AURELLE — dark luxury fine jewellery (concept design) */
var BRAND = {
  slug: "jewellery",
  name: "AURELLE",
  designLabel: "AURELLE — Jewellery design",
  currency: "£",
  freeShipping: 150,
  shippingNote: "Free insured delivery over £150 · signature on arrival.",
  returnsNote: "60-day returns with free insured collection.",
  discountCode: "AURELLE10",
  giftReply: "How lovely. Every AURELLE piece arrives in our signature gift box with a hand-written card, and nothing on the outer parcel gives the surprise away. These are the pieces most often chosen for her:",
  welcomeText: "Welcome to AURELLE. Enjoy 10% off your first order in 18k recycled gold — with free insured delivery over £150 and our lifetime warranty on every piece.",
  locationReply: "AURELLE is an online atelier with private viewings by appointment in London. Every order travels fully insured, with a signature on arrival, wherever you are in the UK.",

  assistant: {
    name: "Céleste",
    role: "AURELLE concierge",
    helpTopics: "ring sizing, engraving and gifting",
    greeting: "Good day, and welcome to AURELLE. I'm Céleste, your concierge. May I help you find a piece — perhaps for a proposal, an anniversary, or simply because she deserves it?",
    chips: [
      "How do I find her ring size?",
      "Can you engrave a message?",
      "Help me choose an engagement ring",
      "Is delivery insured?",
      "Tell me about your warranty",
      "Gift wrapping options?"
    ],
    intents: [
      {
        keys: ["ring size", "ring sizing", "measure her finger", "measure my finger", "what size", "size guide", "find her size", "sizing"],
        reply: "Of course. The most discreet way: borrow a ring she already wears on that finger and measure its inside diameter in millimetres, then match it to our size guide — a UK N is about 16.5mm. No ring to borrow? Tell me her glove size or height and I'll estimate, and remember your first resize is always complimentary.",
        products: ["halo-diamond-ring", "crossover-pave-ring"]
      },
      {
        keys: ["engrave", "engraving", "personalise", "personalize", "personalisation", "inscription", "add a message", "initials"],
        reply: "Yes — most of our rings and pendants can be hand-engraved inside the band or on the reverse: up to 20 characters, in a fine serif script, for £35. It adds 3–5 working days in the atelier. A date, her initials, or two or three words she'll carry with her — what did you have in mind?",
        products: ["signet-ring-duo", "sapphire-pendant-necklace"]
      },
      {
        keys: ["recycled gold", "materials", "what metal", "18k", "nickel", "hypoallergenic", "sensitive skin", "allergy", "solid gold", "gold plated", "vermeil"],
        reply: "Every AURELLE piece is solid 18k gold — never plated — cast from 100% recycled gold and hand-finished in our atelier. Our white gold is alloyed without nickel, so it's kind to sensitive skin, and each piece is hallmarked in London. Diamonds are certified and conflict-free; pearls are hand-matched for lustre.",
        products: ["layered-gold-necklace-set", "sculpted-chain-bracelet"]
      },
      {
        keys: ["warranty", "guarantee", "repair", "broken", "clasp broke", "lifetime"],
        reply: "Every piece carries our lifetime warranty: complimentary repairs to craftsmanship, re-polishing and stone-tightening for as long as you own it. If anything ever feels less than perfect, send it back insured at our cost and our goldsmiths will restore it. That's the promise behind the hallmark.",
        products: ["diamond-tennis-bracelet"]
      },
      {
        keys: ["resize", "resizing", "too big", "too small", "doesn't fit", "does not fit", "change the size"],
        reply: "Please don't worry — your first resize within 12 months is complimentary, including insured collection and return. Most rings can move up or down two UK sizes in about 10 working days. Eternity bands with stones all the way round are exchanged for the correct size instead, so the setting stays flawless.",
        products: ["rose-gold-eternity-bracelet", "halo-diamond-ring"]
      },
      {
        keys: ["engagement", "proposal", "propose", "marry", "popping the question", "diamond ring"],
        reply: "What a moment to be part of. For a proposal, our Halo Diamond Ring is the piece clients return to tell us about — a certified centre stone lifted in a pavé halo so it catches light from every angle. If her style is quieter, the Crossover Pavé Ring is modern and sculptural. Shall I help you choose by her style, or would a private viewing suit you better?",
        products: ["halo-diamond-ring", "crossover-pave-ring"]
      },
      {
        keys: ["care", "clean", "cleaning", "store my jewellery", "storage", "tarnish", "polish", "look after"],
        reply: "Gold loves simplicity: warm water, a drop of mild soap and a soft brush, then pat dry with the cloth in your box. Store each piece separately in its pouch so diamonds don't scratch softer stones, and take pearls off last, on first — perfume and hairspray dull their lustre. Bring any piece back once a year and we'll professionally clean and check it, free under your warranty."
      },
      {
        keys: ["insured delivery", "is delivery insured", "signature on arrival", "insured shipping", "safe delivery", "discreet delivery"],
        reply: "Every order over £150 travels free, fully insured door to door, in plain outer packaging with nothing to hint at what's inside — and it always requires a signature on arrival. You'll receive tracking the moment it leaves the atelier, and you can redirect it to a secure collection point if you're not home.",
        products: ["pearl-strand-necklace"]
      },
      {
        keys: ["finance", "instalments", "pay in instalments", "monthly payments", "spread the cost", "pay monthly", "interest free"],
        reply: "Yes — pieces over £500 can be spread over 12 or 24 monthly instalments at 0% APR, subject to a quick eligibility check at checkout, with no deposit required. Your piece is made and dispatched as usual once approved; there's no need to wait for the moment. Would you like me to show you pieces within a monthly budget?",
        products: ["halo-diamond-ring", "diamond-tennis-bracelet"]
      },
      {
        keys: ["gift wrapping", "gift wrap", "discreet packaging", "plain packaging", "gift box", "handwritten card", "hand-written card"],
        reply: "Every order arrives in our deep-green signature box, tied with grosgrain ribbon, inside a plain unmarked outer parcel — discreet enough for a shared hallway. Add a hand-written card at checkout at no charge; just write your words and we'll pen them for you. No prices ever appear in the box.",
        products: ["blue-heart-drop-earrings", "pearl-strand-necklace"]
      },
      {
        keys: ["appointment", "private viewing", "viewing", "see in person", "try on", "book"],
        reply: "We'd be delighted. Private viewings are held by appointment at our London salon — an hour with a specialist, the full collection to try, and champagne if the occasion calls for it. Leave your name and email here and our concierge team will confirm a time that suits you.",
        lead: true
      }
    ]
  },

  products: [
    {
      id: "pearl-strand-necklace", name: "Pearl Strand Necklace", cat: "Necklaces", price: 420, was: 495,
      img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=900&auto=format&fit=crop",
      desc: "Hand-matched freshwater pearls knotted on silk thread, finished with an 18k gold clasp. The strand she'll reach for from morning to midnight.",
      details: "7–8mm freshwater pearls · 45cm · lifetime warranty", badge: "Iconic", rating: 4.9, reviews: 214,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["romantic", "classic", "pearl", "occasion", "everyday"]
    },
    {
      id: "halo-diamond-ring", name: "Halo Diamond Ring", cat: "Rings", price: 1450, was: 1690,
      img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=900&auto=format&fit=crop",
      desc: "A certified brilliant-cut centre diamond lifted in a pavé halo of hand-set stones, on a slender 18k gold band polished to a mirror finish.",
      details: "0.50ct centre stone · certified, conflict-free · lifetime warranty", badge: "Iconic", rating: 5.0, reviews: 187,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["romantic", "diamond", "occasion", "classic", "gold"]
    },
    {
      id: "rose-gold-eternity-bracelet", name: "Rose Gold Eternity Bracelet", cat: "Bracelets", price: 685,
      img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=900&auto=format&fit=crop",
      desc: "An unbroken circle of pavé-set stones in warm 18k rose gold, hinged for an elegant, secure fit that moves like liquid light.",
      details: "1.20ct total diamond weight · concealed clasp · lifetime warranty", rating: 4.8, reviews: 96,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["romantic", "diamond", "occasion", "statement"]
    },
    {
      id: "sculpted-chain-bracelet", name: "Sculpted Chain Bracelet", cat: "Bracelets", price: 540,
      img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=900&auto=format&fit=crop",
      desc: "Bold interlocking links sculpted in solid 18k gold, each one hand-finished so the bracelet sits flat and catches the light as she moves.",
      details: "Solid 18k recycled gold · 19cm · lifetime warranty", badge: "Atelier", rating: 4.9, reviews: 143,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["gold", "statement", "everyday", "classic"]
    },
    {
      id: "signet-ring-duo", name: "Signet Ring Duo", cat: "Rings", price: 380, was: 440,
      img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=900&auto=format&fit=crop",
      desc: "A pair of softly domed signet rings in 18k gold — one for her, one for you — ready for hand engraving with initials or a date.",
      details: "Solid 18k recycled gold · engraving available · lifetime warranty", rating: 4.8, reviews: 88,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["classic", "gold", "everyday", "romantic"]
    },
    {
      id: "diamond-tennis-bracelet", name: "Diamond Tennis Bracelet", cat: "Bracelets", price: 1890, was: 2200,
      img: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=900&auto=format&fit=crop",
      desc: "A river of certified brilliant diamonds, each claw-set by hand in 18k gold so the line of light never breaks. Our definitive heirloom.",
      details: "2.00ct total diamond weight · certified stones · lifetime warranty", badge: "Iconic", rating: 5.0, reviews: 231,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["diamond", "statement", "occasion", "classic"]
    },
    {
      id: "sapphire-pendant-necklace", name: "Sapphire Pendant Necklace", cat: "Necklaces", price: 760,
      img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=900&auto=format&fit=crop",
      desc: "A deep-blue Ceylon sapphire cradled in an 18k gold pendant, suspended on a fine trace chain that sits perfectly at the collarbone.",
      details: "1.10ct Ceylon sapphire · 45cm chain · lifetime warranty", rating: 4.9, reviews: 117,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["romantic", "occasion", "classic", "statement"]
    },
    {
      id: "blue-heart-drop-earrings", name: "Blue Heart Drop Earrings", cat: "Earrings", price: 295, was: 345,
      img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=900&auto=format&fit=crop",
      desc: "Heart-cut blue stones suspended from 18k gold drops that sway with every turn of her head — playful, romantic, unmistakably hers.",
      details: "Heart-cut blue topaz · 18k gold posts · lifetime warranty", badge: "New", rating: 4.7, reviews: 64,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["romantic", "occasion", "everyday"]
    },
    {
      id: "crossover-pave-ring", name: "Crossover Pavé Ring", cat: "Rings", price: 920,
      img: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?q=80&w=900&auto=format&fit=crop",
      desc: "Two ribbons of 18k gold crossing in a sculptural embrace, one pavé-set with brilliant diamonds. Modern romance, made to be worn daily.",
      details: "0.35ct pavé diamonds · solid 18k gold · lifetime warranty", badge: "Atelier", rating: 4.9, reviews: 129,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["diamond", "romantic", "everyday", "gold", "statement"]
    },
    {
      id: "sapphire-cluster-earrings", name: "Sapphire Cluster Earrings", cat: "Earrings", price: 640,
      img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=900&auto=format&fit=crop",
      desc: "Clusters of sapphires and diamonds arranged like evening blooms in 18k gold — the earrings that finish a gown and elevate a white shirt.",
      details: "Sapphire & diamond clusters · secure butterfly backs · lifetime warranty", rating: 4.8, reviews: 92,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["statement", "occasion", "classic", "diamond"]
    },
    {
      id: "amethyst-bloom-brooch", name: "Amethyst Bloom Brooch", cat: "Brooches", price: 480,
      img: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=900&auto=format&fit=crop",
      desc: "Amethyst petals unfurling around a golden centre, hand-cast in 18k gold. Pin it to a lapel, a scarf, or the strap of an evening dress.",
      details: "Natural amethyst · hand-cast 18k gold · lifetime warranty", badge: "New", rating: 4.7, reviews: 41,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["statement", "occasion", "romantic"]
    },
    {
      id: "layered-gold-necklace-set", name: "Layered Gold Necklace Set", cat: "Necklaces", price: 510, was: 590,
      img: "https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?q=80&w=900&auto=format&fit=crop",
      desc: "Three fine 18k gold chains at graduated lengths, designed to be worn together or one at a time — the foundation of her everyday uniform.",
      details: "Solid 18k recycled gold · 40/45/50cm · lifetime warranty", rating: 4.9, reviews: 176,
      variants: { label: "Metal", options: ["18k Yellow Gold", "18k Rose Gold", "18k White Gold"] },
      tags: ["gold", "everyday", "classic", "statement"]
    }
  ],

  quiz: {
    title: "Gift Finder",
    resultTitle: "Pieces she'll treasure",
    resultText: "Chosen for the occasion, her style and the metal she loves — each arrives gift-boxed, insured, with a hand-written card.",
    questions: [
      {
        q: "What's the occasion?",
        options: [
          { label: "A proposal — the big question", tags: ["romantic", "diamond", "occasion"] },
          { label: "An anniversary or milestone", tags: ["romantic", "classic", "occasion"] },
          { label: "Everyday elegance, just because", tags: ["everyday", "classic", "gold"] },
          { label: "A statement gift she'll never forget", tags: ["statement", "occasion"] }
        ]
      },
      {
        q: "How would you describe her style?",
        options: [
          { label: "Classic and timeless", tags: ["classic", "pearl"] },
          { label: "Romantic and feminine", tags: ["romantic", "pearl"] },
          { label: "Bold — she loves a statement", tags: ["statement"] },
          { label: "Minimal, all about the gold", tags: ["gold", "everyday"] }
        ]
      },
      {
        q: "Which metal or stone draws her eye?",
        options: [
          { label: "Warm yellow gold", tags: ["gold", "classic"] },
          { label: "Soft rose gold", tags: ["romantic"] },
          { label: "Diamond brilliance", tags: ["diamond"] },
          { label: "The lustre of pearls", tags: ["pearl", "classic"] }
        ]
      },
      {
        q: "And the budget feel?",
        options: [
          { label: "Thoughtful — under £500", tags: ["everyday", "romantic"] },
          { label: "Generous — £500 to £900", tags: ["classic", "gold"] },
          { label: "An heirloom investment", tags: ["diamond", "occasion"] },
          { label: "No limit for the right piece", tags: ["statement", "diamond"] }
        ]
      }
    ]
  },

  reviews: [
    {
      stars: 5,
      text: "I proposed with the Halo ring at sunset in Cornwall. She hasn't stopped looking at her hand since — and neither have I. The insured delivery and plain packaging kept the secret perfectly.",
      name: "James W.",
      meta: "Verified buyer · Bath"
    },
    {
      stars: 5,
      text: "The pearl strand was for my mother's seventieth. The lustre is extraordinary, the hand-written card made her cry, and the clasp feels like it will outlive us all. Worth every penny.",
      name: "Priya S.",
      meta: "Verified buyer · London"
    },
    {
      stars: 5,
      text: "Three years on, my tennis bracelet still stops strangers. AURELLE re-polished and checked every stone last spring under the lifetime warranty, collected and returned insured. Faultless.",
      name: "Charlotte M.",
      meta: "Verified buyer · Edinburgh"
    }
  ],

  faqs: [
    {
      q: "How do I find her ring size without spoiling the surprise?",
      a: "Borrow a ring she wears on that finger and measure its inside diameter in millimetres — a UK N is roughly 16.5mm — then match it to our guide. If you're guessing, order the most common size and rely on our complimentary first resize within 12 months, including insured collection and return."
    },
    {
      q: "Can you engrave a personal message?",
      a: "Yes. Most rings and pendants can be hand-engraved with up to 20 characters — initials, a date, or a few private words — for £35, adding 3–5 working days in the atelier. Engraved pieces remain covered by the lifetime warranty."
    },
    {
      q: "What is AURELLE gold made from?",
      a: "Solid 18k gold, cast from 100% recycled gold and hand-finished — never plated or vermeil. Our white gold is nickel-free for sensitive skin, every piece is hallmarked in London, and all diamonds are certified and conflict-free."
    },
    {
      q: "What does the lifetime warranty cover?",
      a: "Craftsmanship repairs, re-polishing and stone-tightening for as long as you own the piece. Send it to us insured at our cost once a year for a complimentary clean and safety check, and we'll return it looking as it did on day one."
    },
    {
      q: "How does insured delivery and returns work?",
      a: "Orders over £150 are delivered free, fully insured door to door in plain outer packaging, always with a signature on arrival. If it isn't right, you have 60 days to return it with free insured collection for a full refund."
    },
    {
      q: "Can I spread the cost, or view pieces in person?",
      a: "Pieces over £500 can be spread over 12 or 24 monthly instalments at 0% APR, subject to eligibility at checkout. Prefer to see them first? Book a private viewing at our London salon through Céleste, our concierge, in the chat below."
    }
  ]
};

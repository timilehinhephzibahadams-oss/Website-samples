/* PIXELFORGE — dark neon gaming gear & battlestation store (concept design) */
const BRAND = {
  slug: "games",
  name: "PIXELFORGE",
  designLabel: "PIXELFORGE — Games design",
  currency: "£",
  freeShipping: 60,
  shippingNote: "Free UK delivery over £60 · 2–3 working days, tracked. Next-day available at checkout.",
  returnsNote: "30-day free returns, plus a minimum 2-year warranty on all gear.",
  discountCode: "FORGE10",
  giftReply: "Easy win. For most gamers the Vortex Pro Wireless Controller (£69) or the Nebula X7 Wireless Headset (£129) lands perfectly — both work across PC and console, so you don't need to know their exact setup. On a tighter budget, the Glide XL RGB Mousepad (£34) upgrades any desk instantly. Add a gift note at checkout and we'll leave prices out of the box.",
  welcomeText: "Gear up for less: 10% off your first order, free UK delivery over £60, 30-day returns and a 2-year warranty as standard. Your battlestation starts here.",
  assistant: {
    name: "Nova",
    role: "PIXELFORGE gaming gear specialist",
    helpTopics: "controllers, headsets, keyboards, streaming kit and building your setup",
    greeting: "Hey, I'm Nova — your PIXELFORGE gear specialist. Tell me what you play and what you're playing on, or tap a suggestion below, and I'll match you with kit that actually fits your setup.",
    chips: ["Build my setup", "Which controller for PC?", "Best headset for footsteps?", "Linear or tactile switches?", "I want to start streaming", "Chair for long sessions"],
    intents: [
      {
        keys: ["build my setup", "build a setup", "setup consultation", "battlestation", "full setup", "dream setup", "setup advice", "upgrade my desk"],
        reply: "Let's forge it properly. Our free 20-minute setup consultation covers your platform, desk space, budget and the games you play — then we build a phased plan so you buy the right piece first, not everything at once. Leave your name and email here and I'll book you in with a specialist.",
        lead: true
      },
      {
        keys: ["which controller", "controller for pc", "controller for console", "best controller", "gamepad", "controller compatibility", "works with my"],
        reply: "The Vortex Pro Wireless Controller (£69) is our all-rounder: low-latency 2.4GHz and Bluetooth, Hall-effect sticks that won't drift, and remappable back paddles. It pairs with PC, mobile and most consoles — pick your platform variant on the product page and you're set in seconds.",
        products: ["vortex-pro-controller"]
      },
      {
        keys: ["headset", "footsteps", "audio", "hear enemies", "microphone quality", "surround sound", "headphones for gaming"],
        reply: "For footsteps and callouts, the Nebula X7 Wireless Headset (£129) is the one: 50mm drivers tuned for positional audio, a broadcast-clear detachable mic, and 80 hours of battery. If you stream as well as play, pair it with the StreamForge Creator Mic (£99) for voice that sounds like a studio.",
        products: ["nebula-x7-headset", "streamforge-creator-mic"]
      },
      {
        keys: ["linear or tactile", "switch type", "mechanical keyboard", "which switches", "keyboard for", "hot swap", "typing and gaming"],
        reply: "Quick rule: linear switches are smooth and fast — best for FPS and rapid key presses. Tactile gives a soft bump you can feel, lovely if you type all day and game at night. The Forge75 Mechanical Keyboard (£119) is hot-swappable, so you can change your mind later without buying a new board.",
        products: ["forge75-keyboard"]
      },
      {
        keys: ["start streaming", "streaming", "capture card", "stream setup", "twitch", "youtube gaming", "content creator", "webcam"],
        reply: "Start with audio — viewers forgive a basic camera, never bad sound. The StreamForge Creator Mic (£99) plus Aurora LED Light Panels (£89) will make your stream look and sound pro from day one. Add the Nebula X7 headset (£129) for game audio that doesn't leak into your mic.",
        products: ["streamforge-creator-mic", "aurora-led-panels", "nebula-x7-headset"]
      },
      {
        keys: ["chair", "long sessions", "back pain", "ergonomic", "sitting", "posture", "comfortable seat"],
        reply: "Long sessions need support, not just padding. The Titan Ergo Gaming Chair (£249) has a cold-cure foam seat that doesn't flatten, adjustable lumbar support and 4D armrests — and it's covered by a 5-year frame warranty. Try it for 30 days; if your back doesn't thank you, returns are free.",
        products: ["titan-ergo-chair"]
      },
      {
        keys: ["handheld", "portable", "on the go", "travel gaming", "commute", "play anywhere"],
        reply: "The PocketForge Handheld Console (£299) plays your PC library and cloud games on a 7-inch 120Hz screen, with Hall-effect sticks and up to 8 hours of battery. For retro nights, the Retro Arcade Mini (£79) packs 400+ classics into a pocket-sized cabinet.",
        products: ["pocketforge-handheld", "retro-arcade-mini"]
      },
      {
        keys: ["mouse", "aim", "fps mouse", "dpi", "lightweight mouse", "flick shots"],
        reply: "Aim lives and dies by weight and sensor. The Phantom Ultralight Mouse (£59) is 49g with a 26K DPI optical sensor and 8K polling — flicks feel instant and your wrist survives ranked. Put it on the Glide XL RGB Mousepad (£34) for a consistent surface edge to edge.",
        products: ["phantom-ultralight-mouse", "glide-xl-mousepad"]
      },
      {
        keys: ["warranty", "guarantee", "stick drift", "broken", "faulty", "repair", "how long does it last"],
        reply: "Every PIXELFORGE product carries a minimum 2-year warranty (5 years on the Titan chair frame), covering faults including stick drift — which is why our controllers and handheld use Hall-effect sticks in the first place. Faulty within warranty? We repair or replace, and cover the postage both ways."
      },
      {
        keys: ["rgb", "led", "lighting", "ambient", "desk light", "monitor light", "eye strain"],
        reply: "Two different jobs: the HaloBar Monitor Light (£49) lights your desk without glare on screen — brilliant for late sessions and eye strain. The Aurora LED Light Panels (£89) are the showpiece, syncing colour to your game or music behind your setup.",
        products: ["halobar-monitor-light", "aurora-led-panels"]
      }
    ]
  },
  products: [
    {
      id: "vortex-pro-controller", name: "Vortex Pro Wireless Controller", cat: "Controllers", price: 69, was: 89,
      img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=900&auto=format&fit=crop",
      desc: "Hall-effect sticks that never drift, remappable back paddles and tri-mode wireless for PC, console and mobile. Built for ranked, priced for everyone.",
      details: "Hall-effect sticks · 2.4GHz / Bluetooth / USB-C · 40-hour battery · 2-year warranty",
      badge: "Bestseller", rating: 4.9, reviews: 2314,
      variants: { label: "Colour", options: ["Void Black", "Ultraviolet", "Arctic White"] },
      tags: ["competitive", "console", "setup"]
    },
    {
      id: "nebula-x7-headset", name: "Nebula X7 Wireless Headset", cat: "Audio", price: 129, was: 159,
      img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=900&auto=format&fit=crop",
      desc: "Hear the footsteps before they hear you. 50mm drivers tuned for positional audio, a detachable broadcast mic and 80 hours between charges.",
      details: "50mm drivers · Spatial audio · Detachable mic · 80-hour battery",
      badge: "Bestseller", rating: 4.8, reviews: 1876,
      variants: { label: "Colour", options: ["Void Black", "Nebula Violet", "Arctic White"] },
      tags: ["competitive", "immersive", "streaming"]
    },
    {
      id: "forge75-keyboard", name: "Forge75 Mechanical Keyboard", cat: "Keyboards & Mice", price: 119,
      img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=900&auto=format&fit=crop",
      desc: "A gasket-mounted 75% board with a CNC aluminium case, hot-swappable switches and south-facing RGB that makes every keycap glow.",
      details: "Hot-swappable · Tri-mode wireless · PBT keycaps · Gasket mount",
      badge: "New", rating: 4.9, reviews: 964,
      variants: { label: "Switch type", options: ["Linear", "Tactile", "Clicky"] },
      tags: ["competitive", "setup", "creator"]
    },
    {
      id: "phantom-ultralight-mouse", name: "Phantom Ultralight Mouse", cat: "Keyboards & Mice", price: 59, was: 79,
      img: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=900&auto=format&fit=crop",
      desc: "49 grams, a 26K DPI sensor and 8K polling. The Phantom disappears in your hand so only the flick shot remains.",
      details: "49g ultralight shell · 26K DPI optical sensor · 8K polling · 90-hour battery",
      rating: 4.7, reviews: 1203,
      variants: { label: "Colour", options: ["Void Black", "Arctic White", "Ultraviolet"] },
      tags: ["competitive", "setup"]
    },
    {
      id: "halobar-monitor-light", name: "HaloBar Monitor Light", cat: "Battlestation", price: 49,
      img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=900&auto=format&fit=crop",
      desc: "Bias lighting that kills screen glare and eye strain in one bar. Auto-dimming, USB-C powered, and it makes any desk look instantly deliberate.",
      details: "Asymmetric light, zero screen glare · Auto-dimming · USB-C",
      rating: 4.8, reviews: 743,
      variants: { label: "Size", options: ["40cm", "50cm"] },
      tags: ["setup", "immersive", "creator"]
    },
    {
      id: "titan-ergo-chair", name: "Titan Ergo Gaming Chair", cat: "Battlestation", price: 249, was: 329,
      img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?q=80&w=900&auto=format&fit=crop",
      desc: "Cold-cure foam that holds its shape for years, adjustable lumbar, 4D armrests and a 165° recline. Your back's new main character.",
      details: "Cold-cure foam · Adjustable lumbar · 4D armrests · 5-year frame warranty",
      badge: "Save £80", rating: 4.8, reviews: 658,
      variants: { label: "Colour", options: ["Void Black / Violet", "Void Black / Cyan", "Stealth Grey"] },
      tags: ["setup", "comfort", "immersive"]
    },
    {
      id: "pocketforge-handheld", name: "PocketForge Handheld Console", cat: "Consoles & Games", price: 299,
      img: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?q=80&w=900&auto=format&fit=crop",
      desc: "Your whole library, anywhere. A 7-inch 120Hz display, Hall-effect sticks and cloud streaming in a shell that actually fits a jacket pocket.",
      details: "7-inch 120Hz display · Hall-effect sticks · Up to 8-hour battery",
      badge: "New", rating: 4.9, reviews: 512,
      variants: { label: "Storage", options: ["256GB", "512GB"] },
      tags: ["portable", "console", "immersive"]
    },
    {
      id: "neon-drift-collectors", name: "Neon Drift — Collector's Edition", cat: "Consoles & Games", price: 64,
      img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=900&auto=format&fit=crop",
      desc: "The synthwave street-racer everyone's clipping, in a collector's box with steelbook, art book and in-game Neon Pass. Choose your platform.",
      details: "Steelbook + art book · Neon Pass DLC included · PEGI 12",
      badge: "Limited", rating: 4.9, reviews: 431,
      variants: { label: "Platform", options: ["PC", "PlayStation", "Xbox", "Nintendo Switch"] },
      tags: ["immersive", "console", "collector"]
    },
    {
      id: "aurora-led-panels", name: "Aurora LED Light Panels (6-Pack)", cat: "Battlestation", price: 89, was: 119,
      img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=900&auto=format&fit=crop",
      desc: "Snap-together light panels that sync to your game, music or stream alerts. The fastest way to make a setup look like the ones on your feed.",
      details: "16M colours · Music & screen sync · App + voice control",
      rating: 4.7, reviews: 889,
      variants: { label: "Pack size", options: ["6 panels", "9 panels", "12 panels"] },
      tags: ["setup", "immersive", "streaming", "creator"]
    },
    {
      id: "glide-xl-mousepad", name: "Glide XL RGB Mousepad", cat: "Keyboards & Mice", price: 34,
      img: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?q=80&w=900&auto=format&fit=crop",
      desc: "A desk-wide micro-weave surface with stitched RGB edges and a non-slip base. Consistent glide from first flick to final circle.",
      details: "Micro-weave cloth · Stitched RGB edge · Non-slip rubber base",
      rating: 4.6, reviews: 1027,
      variants: { label: "Size", options: ["Large", "XL", "Full desk mat"] },
      tags: ["setup", "competitive"]
    },
    {
      id: "streamforge-creator-mic", name: "StreamForge Creator Mic", cat: "Streaming", price: 99, was: 129,
      img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=900&auto=format&fit=crop",
      desc: "Broadcast voice without the broadcast studio. USB-C and XLR, tap-to-mute with an LED ring, and noise rejection that ignores your keyboard.",
      details: "USB-C + XLR · Tap-to-mute · Headphone monitoring · Shock mount included",
      badge: "Creator pick", rating: 4.9, reviews: 776,
      variants: { label: "Colour", options: ["Void Black", "Arctic White"] },
      tags: ["streaming", "creator", "setup"]
    },
    {
      id: "retro-arcade-mini", name: "Retro Arcade Mini Console", cat: "Consoles & Games", price: 79, was: 99,
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=900&auto=format&fit=crop",
      desc: "400+ licensed arcade and 16-bit classics in a pocket cabinet with a crisp IPS screen and HDMI out for big-screen nostalgia nights.",
      details: "400+ built-in games · 3.5-inch IPS screen · HDMI out · 6-hour battery",
      rating: 4.7, reviews: 594,
      variants: { label: "Colour", options: ["Retro Cream", "Void Black", "Arcade Red"] },
      tags: ["collector", "console", "portable"]
    }
  ],
  quiz: {
    title: "Setup Finder",
    resultTitle: "Your forged loadout",
    resultText: "Three upgrades matched to how you play — start with one, or take the loadout and clear the free-delivery threshold in one go.",
    questions: [
      {
        q: "How do you play?",
        options: [
          { label: "Ranked & competitive — every frame counts", tags: ["competitive"] },
          { label: "Story worlds I can get lost in", tags: ["immersive", "console"] },
          { label: "I stream or make content", tags: ["streaming", "creator"] },
          { label: "Anywhere — sofa, train, bed", tags: ["portable", "console"] }
        ]
      },
      {
        q: "Your current setup, honestly?",
        options: [
          { label: "Laptop on the kitchen table", tags: ["setup", "portable"] },
          { label: "Decent desk, needs the finishing touches", tags: ["setup", "immersive"] },
          { label: "Full battlestation, always upgrading", tags: ["competitive", "creator"] },
          { label: "Console on the TV, controller in hand", tags: ["console", "comfort"] }
        ]
      },
      {
        q: "What frustrates you most?",
        options: [
          { label: "Losing fights I should win", tags: ["competitive"] },
          { label: "My back after long sessions", tags: ["comfort", "setup"] },
          { label: "My stream looks and sounds amateur", tags: ["streaming", "creator"] },
          { label: "My setup looks nothing like my feed", tags: ["immersive", "setup", "collector"] }
        ]
      },
      {
        q: "Pick a vibe for the room:",
        options: [
          { label: "Neon arena — violet and cyan glow", tags: ["immersive", "setup"] },
          { label: "Clean pro desk, zero clutter", tags: ["competitive", "setup"] },
          { label: "Retro shelves and collector pieces", tags: ["collector", "console"] },
          { label: "Creator studio, camera-ready", tags: ["creator", "streaming"] }
        ]
      }
    ]
  },
  reviews: [
    { stars: 5, text: "The Vortex Pro ended my stick-drift era. Back paddles took a week to learn and now I can't play without them. Genuinely the best £69 I've spent on my setup.", name: "Jayden Okafor", meta: "London · Verified buyer" },
    { stars: 5, text: "Nova talked me out of a £300 headset and into the Nebula X7 plus the HaloBar. Footsteps are crystal clear and my eyes stopped aching on late sessions. Rare honesty.", name: "Megan Hughes", meta: "Leeds · Verified buyer" },
    { stars: 5, text: "Booked the free setup consultation before buying the Titan chair and Forge75. They planned it in phases around my budget — no hard sell, and the chair fixed my back.", name: "Tomasz Nowak", meta: "Manchester · Verified buyer" }
  ],
  faqs: [
    { q: "Will this work with my PC or console?", a: "Most PIXELFORGE gear is tri-mode (2.4GHz, Bluetooth and USB-C) and works across PC, PlayStation, Xbox, Nintendo Switch and mobile. Each product page lists exact compatibility, and controllers and games let you pick your platform as a variant. Not sure? Ask Nova in the chat before you order." },
    { q: "How fast is delivery?", a: "Free UK delivery over £60, otherwise £3.95. Orders placed before 2pm leave our warehouse the same working day and arrive in 2–3 working days, fully tracked. Next-working-day delivery is available at checkout for orders before 8pm." },
    { q: "What if I change my mind?", a: "You have 30 days to return anything for a full refund, free of charge — even opened gear, as long as it's complete and undamaged. Chairs and headsets especially: try them properly, that's what the window is for. Refunds land within 5 working days of arrival back with us." },
    { q: "What warranty do I get?", a: "A minimum 2-year warranty on every product, 5 years on the Titan chair frame. It covers manufacturing faults including stick drift, dead switches and battery failure. Within warranty we repair or replace and cover postage both ways." },
    { q: "Do you offer student or streamer discounts?", a: "Yes — students get 10% off with verification, and creators with 1,000+ followers can join the PIXELFORGE partner programme for gear discounts and early access to drops. The welcome code FORGE10 also takes 10% off your first order." },
    { q: "Can you help me plan a full setup?", a: "That's our favourite thing. Book a free 20-minute setup consultation via Nova in the chat: tell us your platform, desk space and budget, and we'll build a phased plan so every purchase earns its place. No obligation to buy anything." }
  ]
};

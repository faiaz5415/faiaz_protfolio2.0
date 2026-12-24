export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://"+process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000");
export type SkillGroup = { title: string; icon: string; items: { name: string; logo?: string }[] };
export const profile = {
  "name": "Kh Faiaz Hasan",
  "title": "Flutter AI Engineer",
  "roles": "Flutter AI Engineer · Co-founder & COO at SetuOps",
  "heroCopy": "20+ apps. 2+ years with Flutter.\nI ship to the App Store and Google Play.",
  "location": "Dhaka, Bangladesh",
  "availability": "Available for freelance work and new roles",
  "email": "faiazzhasan@gmail.com",
  "phone": "+880 1521-759545",
  "whatsapp": "https://wa.me/8801521759545",
  "github": "https://github.com/faiaz5415",
  "linkedin": "https://www.linkedin.com/in/faiazhasan5/",
  "photo": "/faiaz-portrait.jpg",
  "photoSquare": "/faiaz-portrait.jpg",
  "cv": {
    "premium": "/Faiaz_Hasan_Resume.pdf?v=cb2078360c0f"
  },
  "summary": "Kh Faiaz Hasan is a Flutter AI engineer in Dhaka, Bangladesh and co-founder of SetuOps. Explore his work in mobile development and AI integration."
};
export const about = {
  "paragraphs": [
    "I’m Faiaz, a Flutter developer based in Dhaka. In 2+ years with Flutter, I’ve worked on more than 20 mobile apps, from property management to food recognition.",
    "I work with designers and backend engineers to turn prototypes into apps people can use. I build the screens, connect live data and payments, and take each release through testing and store submission.",
    "I co-founded SetuOps, where I plan releases with clients, coordinate web development and build our mobile app in Flutter."
  ],
  "highlights": [
    {
      "label": "Mobile apps",
      "value": "20+"
    },
    {
      "label": "International clients",
      "value": "8"
    },
    {
      "label": "Apps on stores",
      "value": "2"
    },
    {
      "label": "Platforms",
      "value": "Android & iOS"
    }
  ]
};
export const skillGroups: SkillGroup[] = [
  {
    "title": "Mobile development",
    "icon": "smartphone",
    "items": [
      {
        "name": "Flutter",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/flutter.svg"
      },
      {
        "name": "Dart",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/dart.svg"
      },
      {
        "name": "GetX"
      },
      {
        "name": "Riverpod"
      },
      {
        "name": "Provider"
      },
      {
        "name": "RxDart"
      }
    ]
  },
  {
    "title": "Backend & data",
    "icon": "server",
    "items": [
      {
        "name": "Firebase",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/firebase.svg"
      },
      {
        "name": "SQLite",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/sqlite.svg"
      },
      {
        "name": "REST APIs"
      },
      {
        "name": "WebSocket"
      },
      {
        "name": "Dio"
      },
      {
        "name": "SSE streaming"
      }
    ]
  },
  {
    "title": "AI integration",
    "icon": "sparkles",
    "items": [
      {
        "name": "OpenAI API"
      },
      {
        "name": "Gemini API"
      },
      {
        "name": "Claude API"
      },
      {
        "name": "RAG"
      },
      {
        "name": "Voice AI"
      },
      {
        "name": "Image recognition"
      }
    ]
  },
  {
    "title": "Tools",
    "icon": "git",
    "items": [
      {
        "name": "Git",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/git.svg"
      },
      {
        "name": "GitHub",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/github.svg"
      },
      {
        "name": "Figma",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/figma.svg"
      },
      {
        "name": "Android Studio"
      },
      {
        "name": "n8n"
      }
    ]
  },
  {
    "title": "Web",
    "icon": "figma",
    "items": [
      {
        "name": "React",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/react.svg"
      },
      {
        "name": "TypeScript",
        "logo": "https://cdn.jsdelivr.net/npm/simple-icons@13.0.0/icons/typescript.svg"
      }
    ]
  },
  {
    "title": "Maps & payments",
    "icon": "rocket",
    "items": [
      {
        "name": "Google Maps"
      },
      {
        "name": "Stripe"
      },
      {
        "name": "PayPal"
      },
      {
        "name": "RevenueCat"
      }
    ]
  }
];
export const services = [
  {
    "title": "Flutter apps",
    "icon": "smartphone",
    "text": "I build Android and iOS apps from a shared Dart codebase."
  },
  {
    "title": "Figma to Flutter",
    "icon": "figma",
    "text": "I turn Figma designs into responsive screens and reusable widgets."
  },
  {
    "title": "Firebase",
    "icon": "flame",
    "text": "I connect sign-in and live data to the screens that use them."
  },
  {
    "title": "API integration",
    "icon": "server",
    "text": "I connect Flutter apps to REST APIs, WebSockets and streaming responses."
  },
  {
    "title": "AI features",
    "icon": "sparkles",
    "text": "I build chat, image recognition and voice features into mobile workflows."
  },
  {
    "title": "Automation",
    "icon": "git",
    "text": "I connect services and automate recurring tasks with n8n."
  },
  {
    "title": "Store releases",
    "icon": "rocket",
    "text": "I help teams prepare and release apps on Google Play and the App Store."
  }
];
export const experience = [
  {
    "role": "Co-founder & COO",
    "org": "SetuOps · Remote",
    "period": "Jan 2026 – Present",
    "points": [
      "I lead operations and plan releases with clients and the team.",
      "I coordinate web development for SetuChat and build its Flutter app."
    ]
  },
  {
    "role": "Executive Mobile Application",
    "org": "Softvence Agency · Dhaka",
    "period": "Feb – Sep 2026",
    "points": [
      "I worked with designers and backend engineers to connect Flutter screens to REST APIs and Firebase.",
      "I built the streaming chat and plotted multi-stop routes on Google Maps."
    ]
  }
];
export const education = [
  {
    "degree": "BSc in Computer Science & Engineering",
    "org": "Daffodil International University",
    "period": "2022–2025"
  },
  {
    "degree": "Higher Secondary Certificate",
    "org": "Kushtia Govt Central College",
    "period": "2020"
  },
  {
    "degree": "Secondary School Certificate",
    "org": "Kushtia Zilla School",
    "period": "2018"
  }
];
export const languages = [
  {
    "name": "Bangla",
    "level": ""
  },
  {
    "name": "English",
    "level": ""
  }
];
export const reviews = [
  {
    "client": "Abadi Shai",
    "app": "Voyage AI",
    "text": "Great experience working with him on Voyage AI. The live AI chat, Maps routing, and PayPal setup all came out just how I wanted, and it was ready for the Play Store on time.",
    "rating": 5,
    "photo": "/client0.webp"
  },
  {
    "client": "Dr Sunil Dhand",
    "app": "Ojais Food Scanner",
    "text": "Smooth experience on Ojais Food Scanner. The AI food scanning works cleanly, and I really appreciated him matching my USA timezone to keep updates on schedule.",
    "rating": 5,
    "photo": "/client1.webp"
  },
  {
    "client": "Syed Naseeruddin Ghori",
    "app": "Proppin",
    "text": "Glad I worked with him on Proppin. He built a clean, easy-to-use real estate app, and the whole deployment went smoothly on both the Play Store and App Store.",
    "rating": 4.5,
    "photo": "/client2.webp"
  },
  {
    "client": "Jaysea",
    "app": "Jaysea AI",
    "text": "Solid work on my personal mega project, Jaysea AI. He built the chat assistant smoothly and handled feedback well. A couple of minor tweaks took some back and forth, but the final result turned out great.",
    "rating": 4.5,
    "photo": "/client3.webp"
  }
];
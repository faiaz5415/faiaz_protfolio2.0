export type ProjectStatus = "Live on Google Play" | "Completed" | "In development";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status?: ProjectStatus;
  featured?: boolean;
  accent: string; // CSS color used for the card glow
  icon?: string; // app icon
  description: string;
  role: string;
  tech: string[];
  features?: { title: string; text: string }[];
  howItWorks?: { label: string; detail: string }[];
  facts?: { label: string; value: string }[];
  /** Promo/gallery images (case study gallery). */
  images: { src: string; alt: string }[];
  /** Raw in-app screens, shown inside phone mockups. */
  screens?: { src: string; alt: string }[];
  links?: { label: string; href: string }[];
  caseStudy?: {
    overview: string;
    need: string;
    solution: string;
  };
};

export const projects: Project[] = [
  {
    "name": "Proppin",
    "slug": "proppin",
    "tagline": "Property and tenant management",
    "category": "Real estate",
    "description": "Manage property and tenant records from one mobile workspace.",
    "role": "I built the Flutter interface for property and tenant records and helped deploy the app to both stores.",
    "tech": [
      "Flutter",
      "Firebase Auth",
      "Provider",
      "Dio"
    ],
    "featured": false,
    "accent": "#518965",
    "images": [],
    "screens": [
      {
        "src": "/proppin.jpg",
        "alt": "Proppin mobile screen"
      }
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.proppin.app"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/us/app/proppin/id6801822650"
      }
    ]
  },
  {
    "name": "Ojais Food Scanner",
    "slug": "ojais",
    "tagline": "Food recognition and nutrition analysis",
    "category": "Nutrition",
    "description": "Scan food to identify ingredients and view a nutrition estimate.",
    "role": "I connected AI food recognition to the nutrition view so people can review the result of a scan.",
    "tech": [
      "Flutter",
      "RxDart",
      "GetX",
      "RevenueCat"
    ],
    "featured": false,
    "accent": "#ba713c",
    "images": [],
    "screens": [
      {
        "src": "/ojais.png",
        "alt": "Ojais Food Scanner mobile screen"
      }
    ],
    "links": []
  },
  {
    "name": "Voyage AI",
    "slug": "voyage-ai",
    "tagline": "Itineraries, maps and live travel chat",
    "category": "Travel",
    "description": "I built the streaming chat, mapped multi-stop trips and integrated PayPal checkout.",
    "role": "I connected streaming answers to a travel workflow with multi-stop maps and credit-based payments.",
    "tech": [
      "Flutter",
      "Google Maps",
      "SSE",
      "Firebase"
    ],
    "featured": true,
    "accent": "#327f73",
    "images": [],
    "screens": [
      {
        "src": "/voyage.png",
        "alt": "Voyage AI mobile screen"
      }
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.voyageApp&hl=en"
      }
    ]
  },
  {
    "name": "STEMRN",
    "slug": "stemrn",
    "tagline": "Learning tools for nursing professionals",
    "category": "Education",
    "description": "Nursing students can follow lessons and access subscription content.",
    "role": "I worked on the mobile learning experience, bringing study notes, videos, flashcards and performance summaries into the student dashboard.",
    "tech": [
      "Flutter",
      "Stripe",
      "Firebase Auth"
    ],
    "featured": false,
    "accent": "#7a85ae",
    "images": [],
    "screens": [
      {
        "src": "/stemrn.jpg",
        "alt": "STEMRN mobile screen"
      }
    ],
    "links": []
  },
  {
    "name": "Jaysea AI",
    "slug": "jaysea-ai",
    "tagline": "Chat with custom identities and boundaries",
    "category": "Conversational AI",
    "description": "People can set an identity and boundaries to shape the tone of a conversation.",
    "role": "I built the assistant interface around custom identities and conversation boundaries, refining the interaction through client feedback.",
    "tech": [
      "Flutter",
      "GetX",
      "Dio",
      "RxDart"
    ],
    "featured": false,
    "accent": "#b87967",
    "images": [],
    "screens": [
      {
        "src": "/jaysea.png",
        "alt": "Jaysea AI mobile screen"
      }
    ],
    "links": []
  },
  {
    "name": "Kind Pack",
    "slug": "kind-pack",
    "tagline": "Enterprise operations · In development",
    "category": "Enterprise",
    "description": "This platform combines enterprise roles and commerce.",
    "role": "I’m working on Flutter screens for commerce and role-based operations within one app.",
    "tech": [
      "Flutter",
      "Firebase Auth",
      "RxDart"
    ],
    "featured": false,
    "accent": "#799459",
    "images": [],
    "screens": [
      {
        "src": "/kindpack.png",
        "alt": "Kind Pack mobile screen"
      }
    ],
    "status": "In development",
    "links": []
  },
{
  "name": "Bangla Carambola Companion",
  "slug": "bangla-carambola-companion",
  "description": "Identify starfruit diseases from a photo. A heatmap highlights the parts of the image that influenced the result, with guidance in Bangla and English.",
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/faiaz5415/bangla-carambola-companion"
    }
  ],
  "tagline": "Bangla Carambola Companion",
  "accent": "#195741",
  "category": "Personal",
  "images": [],
  "role": "Developer",
  "tech": []
},
{
  "name": "MessMate Pro",
  "slug": "messmate-pro",
  "description": "Track shared meals and expenses as the cost per meal changes.",
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/faiaz5415/MessMate-Pro"
    }
  ],
  "tagline": "MessMate Pro",
  "accent": "#195741",
  "category": "Personal",
  "images": [],
  "role": "Developer",
  "tech": []
},
{
  "name": "Football Live Score",
  "slug": "football-live-score-real-time-app-using-firebase",
  "description": "Follow live scores and match statistics as they update in Firebase.",
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/faiaz5415/Football-Live-score-real-time-App-using-firebase"
    }
  ],
  "tagline": "Football Live Score",
  "accent": "#195741",
  "category": "Personal",
  "images": [],
  "role": "Developer",
  "tech": []
}
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Only apps with real screens get a full case-study page. */
export const hasCaseStudy = (p: Project) => (p.screens?.length ?? 0) >= 1;
export const caseStudies = projects.filter(hasCaseStudy);

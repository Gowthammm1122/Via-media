export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  meta: {
    client: string;
    category: string;
    engagement: string;
    execution: string;
  };
  heroImage: string;
  problemSection?: {
    heading: string;
    subheading?: string;
    cards: Array<{
      tag: string;
      title: string;
      description: string;
    }>;
  };
  gallerySection?: {
    heading: string;
    subheading?: string;
    bottomHeading?: string;
    bottomSubheading?: string;
    images: {
      topLarge: string;
      middleLeft: string;
      middleRight: string;
      bottomLarge: string;
    };
  };
  showcaseBlocks?: {
    section1?: {
      title: string;
      description: string;
      middleTitle?: string;
      middleDescription?: string;
      images: {
        banner1: string;
        banner2: string;
        row1Left: string;
        row1Right: string;
        banner3: string;
        banner4: string;
        row2Left: string;
        row2Right: string;
      };
    };
    section2?: {
      title: string;
      description: string;
      images: {
        splitLeft: string;
        splitRight: string;
        row1Left: string;
        row1Right: string;
        row2Left: string;
        row2Right: string;
        bottomBanner: string;
      };
    };
  };
  aspirationSection?: {
    title: string;
    description: string;
    section2Title?: string;
    section2Description?: string;
    section3Title?: string;
    section3Description?: string;
    images: {
      banner1: string;
      banner2: string;
      row1Left: string;
      row1Right: string;
      row2Left: string;
      row2Right: string;
      banner3: string;
      row3Left: string;
      row3Right: string;
    };
  };
  carMuseumSection?: {
    section1Title?: string;
    section1Description?: string;
    section2Title?: string;
    section2Description?: string;
    images: {
      topBanner: string;
      row1Left: string;
      row1Right: string;
      row2Left: string;
      row2Right: string;
      bottomBanner: string;
    };
  };
  abodeSection?: {
    section1: {
      title: string;
      description?: string;
      image1: string;
      image2: string;
      image3: string;
    };
    section2: {
      title: string;
      description: string;
      image1: string;
      image2: string;
    };
  };
  vanguardSection?: {
    section1: {
      title?: string;
      description?: string;
      banner1: string;
      row1Left: string;
      row1Right: string;
      banner2: string;
      row2Left: string;
      row2Right: string;
    };
    section2: {
      title: string;
      description: string;
      middleTitle?: string;
      middleDescription?: string;
      banner1: string;
      row1Left: string;
      row1Right: string;
      banner2: string;
      row2Left: string;
      row2Right: string;
    };
  };
  mangoSection?: {
    section1Title?: string;
    section1Description?: string;
    section2Title?: string;
    section2Description?: string;
    banner1: string;
    row1Left: string;
    row1Right: string;
    banner2: string;
    row2Left: string;
    row2Right: string;
  };
  theioxSection?: {
    section1: {
      title: string;
      description: string;
      banner: string;
    };
    section2: {
      title: string;
      description: string;
      rowLeft: string;
      rowRight: string;
      bottomBanner: string;
    };
    section3: {
      title: string;
      description: string;
      topLeft: string;
      topRight: string;
      bottomLeft: string;
      bottomRight: string;
    };
  };
  kavinSection?: {
    section1: {
      title: string;
      description: string;
      banner1: string;
      banner2: string;
      banner3: string;
    };
    section2: {
      title: string;
      description: string;
      banner: string;
    };
  };
  snqsSection?: {
    section1: {
      title: string;
      description: string;
      banner1: string;
      row1Left: string;
      row1Right: string;
      banner2: string;
      row2Left: string;
      row2Right: string;
    };
    section2: {
      title: string;
      description: string;
      banner: string;
      rowLeft: string;
      rowRight: string;
    };
  };
  sugunaSection?: {
    section1: {
      title: string;
      description: string;
      banner: string;
    };
    section2: {
      title: string;
      description: string;
      cards: string[];
    };
  };
  sankaraSection?: {
    section1: {
      title: string;
      description: string;
      banner: string;
      rowLeft: string;
      rowRight: string;
    };
    section2: {
      title: string;
      description: string;
      banner: string;
      rowLeft: string;
      rowRight: string;
    };
    section3: {
      title: string;
      description: string;
      banner: string;
      row1Left: string;
      row1Right: string;
      row2Left: string;
      row2Right: string;
    };
  };
  pallikoodamSection?: {
    section1: {
      title: string;
      description: string;
      banner1: string;
      banner2: string;
      rowLeft: string;
      rowRight: string;
    };
    section2: {
      title: string;
      description: string;
      banner: string;
      row1Left: string;
      row1Right: string;
      row2Left: string;
      row2Right: string;
    };
    section3: {
      title: string;
      description: string;
      banner: string;
    };
  };
  luxeSection?: {
    section1: {
      title: string;
      description: string;
      banner1: string;
      banner2: string;
      rowLeft: string;
      rowRight: string;
    };
    section2: {
      title: string;
      description: string;
      topBanner: string;
      row1Left: string;
      row1Right: string;
      row2Left: string;
      row2Right: string;
      bottomBanner: string;
    };
  };
  learningsCTA?: {
    badge?: string;
    mainText?: string;
    highlightText?: string;
    bannerSubheading?: string;
    bannerHeading?: string;
    ctaText?: string;
    ctaHref?: string;
  };
}

export const projectsData: Record<string, ProjectCaseStudy> = {
  luxe: {
    slug: "luxe",
    title: "Luxe",
    tagline: "LUXE",
    titlePrefix: "Making premium living understandable beyond appearances.",
    titleHighlight: "",
    description:
      "The project imagery presents a residential development through architecture, interiors and lifestyle. The proposed narrative connects these elements into a considered expression of premium living.",
    meta: {
      client: "Luxe",
      category: "Residential property",
      engagement: "Brochure and editorial design",
      execution: "Viamedia",
    },
    heroImage: "/projects/luxe/1.webp",
    problemSection: {
      heading: "Premium is easy to depict. Its relevance is harder to articulate.",
      cards: [
        {
          tag: "01",
          title: "Architectural character",
          description: "The built form needs a clear expression.",
        },
        {
          tag: "02",
          title: "Everyday experience",
          description: "Interiors need a human context.",
        },
        {
          tag: "03",
          title: "Coherence",
          description: "The story must connect spaces and lifestyle.",
        },
      ],
    },
    luxeSection: {
      section1: {
        title: "A residential story told through detail.",
        description:
          "Brochure spreads bring architecture, interiors and lifestyle together.",
        banner1: "/projects/luxe/2.webp",
        banner2: "/projects/luxe/3.webp",
        rowLeft: "/projects/luxe/4.webp",
        rowRight: "/projects/luxe/5.webp",
      },
      section2: {
        title: "From individual spaces to a sense of place.",
        description:
          "The visual sequence moves between the home and its wider setting.",
        topBanner: "/projects/luxe/6.webp",
        row1Left: "/projects/luxe/7.webp",
        row1Right: "/projects/luxe/8.webp",
        row2Left: "/projects/luxe/9.webp",
        row2Right: "/projects/luxe/10.webp",
        bottomBanner: "/projects/luxe/11.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Premium is more meaningful when it describes an experience, not merely an appearance.",
      highlightText: "",
      bannerSubheading: "Define the value.",
      bannerHeading: "Give it a considered expression.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  pallikoodam: {
    slug: "pallikoodam",
    title: "Pallikkoodam Pathways",
    tagline: "PALLIKKOODAM PATHWAYS",
    titlePrefix: "Connecting what students learn to who they might become.",
    titleHighlight: "",
    description:
      "From Grade 8 onwards, students face decisions that shape their futures. Pathways brings psychometric insight, individualised learning, career exploration, real-world exposure and entrepreneurship into a coherent programme.",
    meta: {
      client: "Pallikkoodam Pathways",
      category: "Education",
      engagement: "Strategy, programme framework, communication design",
      execution: "Viamedia",
    },
    heroImage: "/projects/palli/1.webp",
    problemSection: {
      heading:
        "The problem was not a shortage of choices. It was making sense of them.",
      cards: [
        {
          tag: "01",
          title: "Self-understanding",
          description:
            "Students need to recognise interests and capabilities.",
        },
        {
          tag: "02",
          title: "Real-world context",
          description: "Learning needs a connection to possible futures.",
        },
        {
          tag: "03",
          title: "A shared framework",
          description: "Families need to understand the journey.",
        },
      ],
    },
    pallikoodamSection: {
      section1: {
        title: "A pathway rather than a prescription.",
        description:
          "The five pillars organise a research-led approach to future readiness.",
        banner1: "/projects/palli/2.webp",
        banner2: "/projects/palli/3.webp",
        rowLeft: "/projects/palli/4.webp",
        rowRight: "/projects/palli/5.webp",
      },
      section2: {
        title: "Making the programme tangible.",
        description:
          "Editorial design translates the framework into accessible materials.",
        banner: "/projects/palli/6.webp",
        row1Left: "/projects/palli/7.webp",
        row1Right: "/projects/palli/8.webp",
        row2Left: "/projects/palli/9.webp",
        row2Right: "/projects/palli/10.webp",
      },
      section3: {
        title: "A language for informed choices.",
        description:
          "Communication connects learning experiences with the decisions ahead.",
        banner: "/projects/palli/11.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Career readiness begins before a career is chosen. It begins with understanding oneself.",
      highlightText: "",
      bannerSubheading: "Frame the journey.",
      bannerHeading: "Make the next step meaningful.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  sankara: {
    slug: "sankara",
    title: "Sankara Eye Foundation",
    tagline: "SANKARA EYE FOUNDATION",
    titlePrefix: "Making the case for sight through stories and evidence.",
    titleHighlight: "",
    description:
      "For an international fundraising audience, Sankara’s eye-care mission needed to communicate human significance alongside institutional scale. We brought both into a coherent annual report.",
    meta: {
      client: "Sankara Eye Foundation",
      category: "Healthcare / philanthropy",
      engagement: "Annual report, editorial design, fundraising communication",
      execution: "Viamedia",
    },
    heroImage: "/projects/sankara/1.webp",
    problemSection: {
      heading: "The challenge was to make impact understood, not simply reported.",
      cards: [
        {
          tag: "01",
          title: "Human significance",
          description: "The mission needed a human face.",
        },
        {
          tag: "02",
          title: "Operating scale",
          description: "Institutional information had to remain clear.",
        },
        {
          tag: "03",
          title: "Donor confidence",
          description:
            "The publication needed to support informed engagement.",
        },
      ],
    },
    sankaraSection: {
      section1: {
        title: "The person behind the programme.",
        description:
          "Photography and narrative give the mission human context.",
        banner: "/projects/sankara/2.webp",
        rowLeft: "/projects/sankara/3.webp",
        rowRight: "/projects/sankara/4.webp",
      },
      section2: {
        title: "Numbers that tell a story.",
        description: "Charts and information design make activity legible.",
        banner: "/projects/sankara/5.webp",
        rowLeft: "/projects/sankara/6.webp",
        rowRight: "/projects/sankara/7.webp",
      },
      section3: {
        title: "A publication built for understanding.",
        description:
          "The editorial sequence connects individual stories to the institution’s work.",
        banner: "/projects/sankara/8.webp",
        row1Left: "/projects/sankara/9.webp",
        row1Right: "/projects/sankara/10.webp",
        row2Left: "/projects/sankara/11.webp",
        row2Right: "/projects/sankara/12.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Fundraising communication works when empathy and evidence reinforce one another.",
      highlightText: "",
      bannerSubheading: "Make the purpose felt.",
      bannerHeading: "Make the work understood.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  suguna: {
    slug: "suguna",
    title: "Suguna",
    tagline: "SUGUNA",
    titlePrefix: "Making a broad food business easier to explore.",
    titleHighlight: "",
    description:
      "The displayed website brings poultry-related imagery, corporate content and navigation into desktop and mobile layouts. The proposed narrative focuses on making a broad offering accessible online.",
    meta: {
      client: "Suguna",
      category: "Food / poultry",
      engagement: "Responsive website design",
      execution: "Viamedia",
    },
    heroImage: "/projects/suguna/1.webp",
    problemSection: {
      heading:
        "The challenge is not simply to present more information. It is to organise it around the visitor.",
      cards: [
        {
          tag: "01",
          title: "Breadth of content",
          description: "Different subjects need clear entry points.",
        },
        {
          tag: "02",
          title: "Consistent navigation",
          description: "Visitors need to find their way across pages.",
        },
        {
          tag: "03",
          title: "Device continuity",
          description: "The experience needs to work across screen sizes.",
        },
      ],
    },
    sugunaSection: {
      section1: {
        title: "A coherent digital expression.",
        description:
          "Desktop and mobile designs share a recognisable visual language.",
        banner: "/projects/suguna/2.webp",
      },
      section2: {
        title: "A website organised for exploration.",
        description:
          "Page layouts give corporate information, imagery and content distinct roles.",
        cards: [
          "/projects/suguna/3.webp",
          "/projects/suguna/4.webp",
          "/projects/suguna/5.webp",
          "/projects/suguna/6.webp",
          "/projects/suguna/7.webp",
          "/projects/suguna/8.webp",
        ],
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A corporate website becomes useful when the breadth of the business does not become the burden of the visitor.",
      highlightText: "",
      bannerSubheading: "Organise the offering.",
      bannerHeading: "Simplify the journey.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  snqs: {
    slug: "snqs",
    title: "SNQS",
    tagline: "SNQS",
    titlePrefix: "Making the craft behind the product visible.",
    titleHighlight: "",
    description:
      "The displayed publications bring footwear, people, production imagery and corporate information into an editorial narrative. The proposed story connects product craft with the organisation behind it.",
    meta: {
      client: "SNQS",
      category: "Footwear-related corporate communication",
      engagement: "Editorial design",
      execution: "Viamedia",
    },
    heroImage: "/projects/snqs/1.webp",
    problemSection: {
      heading: "The challenge is to communicate more than the finished product.",
      cards: [
        {
          tag: "01",
          title: "Craft",
          description: "The detail behind the product deserves attention.",
        },
        {
          tag: "02",
          title: "People and process",
          description: "The organisation needs a human context.",
        },
        {
          tag: "03",
          title: "Credibility",
          description: "Information needs a coherent structure.",
        },
      ],
    },
    snqsSection: {
      section1: {
        title: "The product as a starting point.",
        description:
          "Photography and editorial spreads bring attention to footwear and its making.",
        banner1: "/projects/snqs/2.webp",
        row1Left: "/projects/snqs/3.webp",
        row1Right: "/projects/snqs/4.webp",
        banner2: "/projects/snqs/5.webp",
        row2Left: "/projects/snqs/6.webp",
        row2Right: "/projects/snqs/7.webp",
      },
      section2: {
        title: "A broader institutional story.",
        description:
          "The publications connect people, imagery and information.",
        banner: "/projects/snqs/8.webp",
        rowLeft: "/projects/snqs/9.webp",
        rowRight: "/projects/snqs/10.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A product story gains depth when the work behind it becomes visible.",
      highlightText: "",
      bannerSubheading: "Look beyond the product.",
      bannerHeading: "Communicate what makes it possible.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  kavin: {
    slug: "kavin",
    title: "Kavin",
    tagline: "KAVIN",
    titlePrefix: "Giving energy a clearer visual language.",
    titleHighlight: "",
    description:
      "The displayed publications use illustration, colour and editorial design to communicate energy-related themes. The proposed narrative focuses on making the subject approachable without losing substance.",
    meta: {
      client: "Kavin",
      category: "Energy-related communication",
      engagement: "Editorial and brochure design",
      execution: "Viamedia",
    },
    heroImage: "/projects/kavin/1.webp",
    problemSection: {
      heading: "The challenge is to make an abstract subject tangible.",
      cards: [
        {
          tag: "01",
          title: "Complex subject",
          description: "Energy concepts need accessible expression.",
        },
        {
          tag: "02",
          title: "Visual continuity",
          description: "Different publications need a coherent language.",
        },
        {
          tag: "03",
          title: "Readable information",
          description: "Illustration must help explain, not decorate.",
        },
      ],
    },
    kavinSection: {
      section1: {
        title: "Energy made visible.",
        description:
          "Illustration and colour provide a recognisable editorial vocabulary.",
        banner1: "/projects/kavin/2.webp",
        banner2: "/projects/kavin/3.webp",
        banner3: "/projects/kavin/4.webp",
      },
      section2: {
        title: "A story across publications.",
        description:
          "The spreads combine visual metaphors with structured information.",
        banner: "/projects/kavin/5.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Good information design makes an invisible system easier to imagine and understand.",
      highlightText: "",
      bannerSubheading: "Clarify the idea.",
      bannerHeading: "Give it a visual language.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  theiox: {
    slug: "theiox",
    title: "Theiox",
    tagline: "THEIOX",
    titlePrefix: "Simplifying intelligence for smarter energy decisions.",
    titleHighlight: "",
    description:
      "Theiox brings energy management and predictive AI together. Our task was to make sophisticated technology understandable to the people evaluating its business value.",
    meta: {
      client: "Theiox",
      category: "Energy management / predictive AI",
      engagement: "Brand identity, communication strategy and design",
      execution: "Viamedia",
    },
    heroImage: "/projects/theiox/1.webp",
    problemSection: {
      heading: "The problem was not intelligence. It was translation.",
      cards: [
        {
          tag: "01",
          title: "Too much to explain",
          description: "AI, IoT and analytics needed a coherent story.",
        },
        {
          tag: "02",
          title: "High proof threshold",
          description: "Technical credibility had to remain intact.",
        },
        {
          tag: "03",
          title: "Value had to land fast",
          description:
            "Operational relevance needed to be immediately apparent.",
        },
      ],
    },
    theioxSection: {
      section1: {
        title: "Technical without becoming cold.",
        description:
          "An identity that balances technological precision with accessibility.",
        banner: "/projects/theiox/2.webp",
      },
      section2: {
        title: "The product story became a decision story.",
        description:
          "Communication connects capabilities to energy efficiency, visibility and action.",
        rowLeft: "/projects/theiox/3.webp",
        rowRight: "/projects/theiox/4.webp",
        bottomBanner: "/projects/theiox/5.webp",
      },
      section3: {
        title: "A website built to reduce interpretation cost.",
        description:
          "The digital narrative helps buyers understand what the platform does and why it matters.",
        topLeft: "/projects/theiox/6.webp",
        topRight: "/projects/theiox/7.webp",
        bottomLeft: "/projects/theiox/8.webp",
        bottomRight: "/projects/theiox/9.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "In complex B2B categories, the job of brand is not to make the technology look intelligent. It is to make the decision feel simpler.",
      highlightText: "",
      bannerSubheading: "Frame the decision.",
      bannerHeading: "Then build what proves it.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  fiore: {
    slug: "fiore",
    title: "Fiore — Beautiful Living",
    tagline: "FIORE",
    titlePrefix: "Making beautiful living a more considered choice.",
    titleHighlight: "",
    description:
      "Fiore brings modular kitchens and wardrobes into the everyday experience of home. We developed a brand expression that connects practical design with personal aspiration.",
    meta: {
      client: "Fiore",
      category: "Interiors",
      engagement: "Brand identity, communication-design",
      execution: "Viamedia",
    },
    heroImage: "/projects/fiore/fiore 1.webp",
    problemSection: {
      heading: "The challenge was not the range. It was the relationship to everyday life.",
      cards: [
        {
          tag: "01",
          title: "Beyond the product",
          description:
            "Kitchens and wardrobes needed a shared narrative.",
        },
        {
          tag: "02",
          title: "Utility meets aspiration",
          description:
            "Function and beauty had to belong together.",
        },
        {
          tag: "03",
          title: "A coherent expression",
          description:
            "Every touchpoint needed to feel like the same brand.",
        },
      ],
    },
    gallerySection: {
      heading: "An identity with room for individuality.",
      subheading:
        "The visual language gives the interior-living proposition a distinct expression.",
      bottomHeading: "From materials to moments.",
      bottomSubheading:
        "The brochure places finishes and functionality within the context of living.",
      images: {
        topLarge: "/projects/fiore/fiore 2.webp",
        middleLeft: "/projects/fiore/fiore 3.webp",
        middleRight: "/projects/fiore/fiore 4.webp",
        bottomLarge: "/projects/fiore/fiore 6.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "In interiors, the value of a product is understood through the life it makes possible.",
      highlightText: "",
      bannerSubheading: "Start with the way people live.",
      bannerHeading: "Design what belongs there.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  sagehill: {
    slug: "sagehill",
    title: "Sagehill",
    tagline: "SAGEHILL",
    titlePrefix: "Making residential education a considered choice for families.",
    titleHighlight: "",
    description:
      "Choosing a residential school involves more than academic expectations. We framed Sagehill’s proposition around learning, independence, mentorship and everyday care.",
    meta: {
      client: "Sagehill",
      category: "Residential education",
      engagement: "Positioning, communication strategy and design",
      execution: "Viamedia",
    },
    heroImage: "/projects/sagehill/sage1.webp",
    problemSection: {
      heading: "The question was not only how children learn. It was how they live.",
      cards: [
        {
          tag: "01",
          title: "Academic confidence",
          description: "Families need clarity about learning.",
        },
        {
          tag: "02",
          title: "Everyday wellbeing",
          description: "Care matters beyond the classroom.",
        },
        {
          tag: "03",
          title: "Growing independence",
          description: "Residential life needs a developmental rationale.",
        },
      ],
    },
    showcaseBlocks: {
      section1: {
        title: "A narrative built around the whole experience.",
        description:
          "The communication connects learning with routines and personal growth.",
        middleTitle: "Making residential life understandable.",
        middleDescription:
          "Brochures give families a way to explore the school’s offer.",
        images: {
          banner1: "/projects/sagehill/sage2.webp",
          banner2: "/projects/sagehill/sage3.webp",
          row1Left: "/projects/sagehill/sage4.webp",
          row1Right: "/projects/sagehill/sage5.webp",
          banner3: "/projects/sagehill/sage6.webp",
          banner4: "/projects/sagehill/sage7.webp",
          row2Left: "/projects/sagehill/sage8.webp",
          row2Right: "/projects/sagehill/sage9.webp",
        },
      },
      section2: {
        title: "A consistent expression across touchpoints.",
        description:
          "The visual applications carry the school narrative into everyday environments.",
        images: {
          splitLeft: "/projects/sagehill/sage10.webp",
          splitRight: "/projects/sagehill/sage11.webp",
          row1Left: "/projects/sagehill/sage12.webp",
          row1Right: "/projects/sagehill/sage13.webp",
          row2Left: "/projects/sagehill/sage14.webp",
          row2Right: "/projects/sagehill/sage15.webp",
          bottomBanner: "/projects/sagehill/sage16.webp",
        },
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "The value of residential education lies in the relationship between learning and living.",
      highlightText: "",
      bannerSubheading: "Understand the family’s questions.",
      bannerHeading: "Design the experience around them.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  "kmch-healthcare": {
    slug: "kmch-healthcare",
    title: "KMCH Healthcare",
    tagline: "Healthcare · Editorial",
    titlePrefix: "Documenting breakthrough medical interventions through",
    titleHighlight: "human-centric visual narratives.",
    description:
      "A comprehensive editorial and event design project showcasing cutting-edge radiology procedures and physician stories.",
    meta: {
      client: "KMCH",
      category: "Coffee table Book + Event design",
      engagement: "Editorial Identity Print Production",
      execution: "Viamedia",
    },
    heroImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=85",
  },
  "aura-living": {
    slug: "aura-living",
    title: "Aura Living",
    tagline: "Spatial Design · Identity",
    titlePrefix: "Crafting architectural identities that merge nature with",
    titleHighlight: "sustainable luxury living.",
    description:
      "Developing an all-encompassing identity system and experiential touchpoints for high-end residential spaces.",
    meta: {
      client: "Aura",
      category: "Spatial Design + Identity",
      engagement: "Brand System Wayfinding Digital",
      execution: "Viamedia",
    },
    heroImage:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85",
  },
  breakthru: {
    slug: "breakthru",
    title: "The Breakthru Partnership",
    tagline: "Spatial Branding · Identity",
    titlePrefix: "Creating modern, bold environmental spaces that inspire",
    titleHighlight: "collaborative momentum.",
    description:
      "A comprehensive workplace brand identity and spatial signage system for The Breakthru Partnership.",
    meta: {
      client: "Breakthru",
      category: "Brand & Environmental Design",
      engagement: "Identity Environmental Wayfinding",
      execution: "Viamedia",
    },
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=85",
  },
  "aspirational-homes": {
    slug: "aspirational-homes",
    title: "Autograph / Aspirational Homes",
    tagline: "AUTOGRAPH / ASPIRATIONAL HOMES",
    titlePrefix: "Making a personal home possible within a practical budget.",
    titleHighlight: "",
    description:
      "Lands & Lands explored an aspirational home on a 30 × 50 ft plot, targeting a budget below ₹1 crore. With Yanapada Architecture, we developed a proposition that makes meaningful choice part of a repeatable housing model.",
    meta: {
      client: "Lands & Lands",
      category: "Residential development",
      engagement:
        "User research, product strategy, architectural collaboration, communication",
      execution: "Viamedia",
    },
    heroImage: "/projects/aspiration/a1.webp",
    problemSection: {
      heading:
        "The challenge was not to offer more options. It was to make choice workable.",
      cards: [
        {
          tag: "01",
          title: "A finite footprint",
          description: "The plot set a clear design constraint.",
        },
        {
          tag: "02",
          title: "A real budget",
          description: "Personalisation had to respect affordability.",
        },
        {
          tag: "03",
          title: "Repeatability",
          description: "Choice could not mean starting from scratch.",
        },
      ],
    },
    aspirationSection: {
      title: "A proposition built around the homeowner.",
      description:
        "Research translated motivations into a modular housing concept.",
      section2Title: "Different lives. Different expressions.",
      section2Description:
        "Configurable plans and curated aesthetics give buyers meaningful choices.",
      section3Title: "Making the possibilities visible.",
      section3Description:
        "The communication presents the concept through homes, interiors and layouts.",
      images: {
        banner1: "/projects/aspiration/a2.webp",
        banner2: "/projects/aspiration/a3.webp",
        row1Left: "/projects/aspiration/a4.webp",
        row1Right: "/projects/aspiration/a5.webp",
        row2Left: "/projects/aspiration/a6.webp",
        row2Right: "/projects/aspiration/a7.webp",
        banner3: "/projects/aspiration/a8.webp",
        row3Left: "/projects/aspiration/a9.webp",
        row3Right: "/projects/aspiration/a10.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Personalisation becomes scalable when choice is designed into the product, not added afterwards.",
      highlightText: "",
      bannerSubheading: "Understand the aspiration.",
      bannerHeading: "Design the system around it.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  aspiration: {
    slug: "aspiration",
    title: "Autograph / Aspirational Homes",
    tagline: "AUTOGRAPH / ASPIRATIONAL HOMES",
    titlePrefix: "Making a personal home possible within a practical budget.",
    titleHighlight: "",
    description:
      "Lands & Lands explored an aspirational home on a 30 × 50 ft plot, targeting a budget below ₹1 crore. With Yanapada Architecture, we developed a proposition that makes meaningful choice part of a repeatable housing model.",
    meta: {
      client: "Lands & Lands",
      category: "Residential development",
      engagement:
        "User research, product strategy, architectural collaboration, communication",
      execution: "Viamedia",
    },
    heroImage: "/projects/aspiration/a1.webp",
    problemSection: {
      heading:
        "The challenge was not to offer more options. It was to make choice workable.",
      cards: [
        {
          tag: "01",
          title: "A finite footprint",
          description: "The plot set a clear design constraint.",
        },
        {
          tag: "02",
          title: "A real budget",
          description: "Personalisation had to respect affordability.",
        },
        {
          tag: "03",
          title: "Repeatability",
          description: "Choice could not mean starting from scratch.",
        },
      ],
    },
    aspirationSection: {
      title: "A proposition built around the homeowner.",
      description:
        "Research translated motivations into a modular housing concept.",
      section2Title: "Different lives. Different expressions.",
      section2Description:
        "Configurable plans and curated aesthetics give buyers meaningful choices.",
      section3Title: "Making the possibilities visible.",
      section3Description:
        "The communication presents the concept through homes, interiors and layouts.",
      images: {
        banner1: "/projects/aspiration/a2.webp",
        banner2: "/projects/aspiration/a3.webp",
        row1Left: "/projects/aspiration/a4.webp",
        row1Right: "/projects/aspiration/a5.webp",
        row2Left: "/projects/aspiration/a6.webp",
        row2Right: "/projects/aspiration/a7.webp",
        banner3: "/projects/aspiration/a8.webp",
        row3Left: "/projects/aspiration/a9.webp",
        row3Right: "/projects/aspiration/a10.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Personalisation becomes scalable when choice is designed into the product, not added afterwards.",
      highlightText: "",
      bannerSubheading: "Understand the aspiration.",
      bannerHeading: "Design the system around it.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  lastforest: {
    slug: "lastforest",
    title: "Last Forest",
    tagline: "LAST FOREST",
    titlePrefix: "Making the value of an ecosystem visible.",
    titleHighlight: "",
    description:
      "Last Forest connects indigenous livelihoods, fair trade, enterprise and biodiversity. We designed an annual report that makes these relationships understandable without reducing them to numbers alone.",
    meta: {
      client: "Last Forest",
      category: "Social enterprise",
      engagement: "Annual report, editorial and information design",
      execution: "Viamedia",
    },
    heroImage: "/projects/lastforest/last1.webp",
    problemSection: {
      heading:
        "The challenge was to communicate a system, not a series of activities.",
      cards: [
        {
          tag: "01",
          title: "Interconnected work",
          description: "Livelihoods and conservation belong to one story.",
        },
        {
          tag: "02",
          title: "Human context",
          description: "Data needs the people behind it.",
        },
        {
          tag: "03",
          title: "Credible evidence",
          description: "Partners need a legible account of activity.",
        },
      ],
    },
    aspirationSection: {
      title: "People before statistics.",
      description:
        "Editorial storytelling places communities at the centre of the report.",
      section2Title: "Making relationships visible.",
      section2Description:
        "Photography and page sequences connect people, enterprise and landscape.",
      section3Title: "Evidence with context.",
      section3Description:
        "Information design gives measurable activity a place within the larger narrative.",
      images: {
        banner1: "/projects/lastforest/last2.webp",
        banner2: "/projects/lastforest/last3.webp",
        row1Left: "/projects/lastforest/last4.webp",
        row1Right: "/projects/lastforest/last5.webp",
        row2Left: "/projects/lastforest/last6.webp",
        row2Right: "/projects/lastforest/last7.webp",
        banner3: "/projects/lastforest/last8.webp",
        row3Left: "/projects/lastforest/last9.webp",
        row3Right: "/projects/lastforest/last10.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Impact becomes meaningful when the reader can see how the parts of a system sustain one another.",
      highlightText: "",
      bannerSubheading: "Find the connections.",
      bannerHeading: "Make the value visible.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  "last-forest": {
    slug: "lastforest",
    title: "Last Forest",
    tagline: "LAST FOREST",
    titlePrefix: "Making the value of an ecosystem visible.",
    titleHighlight: "",
    description:
      "Last Forest connects indigenous livelihoods, fair trade, enterprise and biodiversity. We designed an annual report that makes these relationships understandable without reducing them to numbers alone.",
    meta: {
      client: "Last Forest",
      category: "Social enterprise",
      engagement: "Annual report, editorial and information design",
      execution: "Viamedia",
    },
    heroImage: "/projects/lastforest/last1.webp",
    problemSection: {
      heading:
        "The challenge was to communicate a system, not a series of activities.",
      cards: [
        {
          tag: "01",
          title: "Interconnected work",
          description: "Livelihoods and conservation belong to one story.",
        },
        {
          tag: "02",
          title: "Human context",
          description: "Data needs the people behind it.",
        },
        {
          tag: "03",
          title: "Credible evidence",
          description: "Partners need a legible account of activity.",
        },
      ],
    },
    aspirationSection: {
      title: "People before statistics.",
      description:
        "Editorial storytelling places communities at the centre of the report.",
      section2Title: "Making relationships visible.",
      section2Description:
        "Photography and page sequences connect people, enterprise and landscape.",
      section3Title: "Evidence with context.",
      section3Description:
        "Information design gives measurable activity a place within the larger narrative.",
      images: {
        banner1: "/projects/lastforest/last2.webp",
        banner2: "/projects/lastforest/last3.webp",
        row1Left: "/projects/lastforest/last4.webp",
        row1Right: "/projects/lastforest/last5.webp",
        row2Left: "/projects/lastforest/last6.webp",
        row2Right: "/projects/lastforest/last7.webp",
        banner3: "/projects/lastforest/last8.webp",
        row3Left: "/projects/lastforest/last9.webp",
        row3Right: "/projects/lastforest/last10.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "Impact becomes meaningful when the reader can see how the parts of a system sustain one another.",
      highlightText: "",
      bannerSubheading: "Find the connections.",
      bannerHeading: "Make the value visible.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  "gd-car-museum": {
    slug: "gd-car-museum",
    title: "GD Car Museum",
    tagline: "GD CAR MUSEUM",
    titlePrefix: "Making automotive history an experience of discovery.",
    titleHighlight: "",
    description:
      "The displayed museum work brings historic vehicles, typography, timelines and interpretive graphics together. The proposed narrative focuses on helping visitors understand the stories behind the objects.",
    meta: {
      client: "GD Car Museum",
      category: "Museum",
      engagement: "Exhibition interpretation and graphics",
      execution: "Viamedia",
    },
    heroImage: "/projects/gdcar/gd1.webp",
    problemSection: {
      heading:
        "The challenge is not simply to display history. It is to make it readable.",
      cards: [
        {
          tag: "01",
          title: "Objects with context",
          description: "Vehicles need their historical stories.",
        },
        {
          tag: "02",
          title: "A navigable narrative",
          description: "Information needs a clear sequence.",
        },
        {
          tag: "03",
          title: "Attention to detail",
          description: "Interpretation should support the exhibits.",
        },
      ],
    },
    carMuseumSection: {
      section1Title: "History in the space.",
      section1Description:
        "Wall graphics and typography place objects within a wider historical narrative.",
      section2Title: "The story at the point of discovery.",
      section2Description:
        "Interpretive panels and labels connect visitors with individual exhibits.",
      images: {
        topBanner: "/projects/gdcar/gd2.webp",
        row1Left: "/projects/gdcar/gd3.webp",
        row1Right: "/projects/gdcar/gd4.webp",
        row2Left: "/projects/gdcar/gd5.webp",
        row2Right: "/projects/gdcar/gd6.webp",
        bottomBanner: "/projects/gdcar/gd7.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A collection becomes an experience when the objects help visitors understand a larger story.",
      highlightText: "",
      bannerSubheading: "Find the story.",
      bannerHeading: "Design the encounter.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  gdcar: {
    slug: "gd-car-museum",
    title: "GD Car Museum",
    tagline: "GD CAR MUSEUM",
    titlePrefix: "Making automotive history an experience of discovery.",
    titleHighlight: "",
    description:
      "The displayed museum work brings historic vehicles, typography, timelines and interpretive graphics together. The proposed narrative focuses on helping visitors understand the stories behind the objects.",
    meta: {
      client: "GD Car Museum",
      category: "Museum",
      engagement: "Exhibition interpretation and graphics",
      execution: "Viamedia",
    },
    heroImage: "/projects/gdcar/gd1.webp",
    problemSection: {
      heading:
        "The challenge is not simply to display history. It is to make it readable.",
      cards: [
        {
          tag: "01",
          title: "Objects with context",
          description: "Vehicles need their historical stories.",
        },
        {
          tag: "02",
          title: "A navigable narrative",
          description: "Information needs a clear sequence.",
        },
        {
          tag: "03",
          title: "Attention to detail",
          description: "Interpretation should support the exhibits.",
        },
      ],
    },
    carMuseumSection: {
      section1Title: "History in the space.",
      section1Description:
        "Wall graphics and typography place objects within a wider historical narrative.",
      section2Title: "The story at the point of discovery.",
      section2Description:
        "Interpretive panels and labels connect visitors with individual exhibits.",
      images: {
        topBanner: "/projects/gdcar/gd2.webp",
        row1Left: "/projects/gdcar/gd3.webp",
        row1Right: "/projects/gdcar/gd4.webp",
        row2Left: "/projects/gdcar/gd5.webp",
        row2Right: "/projects/gdcar/gd6.webp",
        bottomBanner: "/projects/gdcar/gd7.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A collection becomes an experience when the objects help visitors understand a larger story.",
      highlightText: "",
      bannerSubheading: "Find the story.",
      bannerHeading: "Design the encounter.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  "gd-car": {
    slug: "gd-car-museum",
    title: "GD Car Museum",
    tagline: "GD CAR MUSEUM",
    titlePrefix: "Making automotive history an experience of discovery.",
    titleHighlight: "",
    description:
      "The displayed museum work brings historic vehicles, typography, timelines and interpretive graphics together. The proposed narrative focuses on helping visitors understand the stories behind the objects.",
    meta: {
      client: "GD Car Museum",
      category: "Museum",
      engagement: "Exhibition interpretation and graphics",
      execution: "Viamedia",
    },
    heroImage: "/projects/gdcar/gd1.webp",
    problemSection: {
      heading:
        "The challenge is not simply to display history. It is to make it readable.",
      cards: [
        {
          tag: "01",
          title: "Objects with context",
          description: "Vehicles need their historical stories.",
        },
        {
          tag: "02",
          title: "A navigable narrative",
          description: "Information needs a clear sequence.",
        },
        {
          tag: "03",
          title: "Attention to detail",
          description: "Interpretation should support the exhibits.",
        },
      ],
    },
    carMuseumSection: {
      section1Title: "History in the space.",
      section1Description:
        "Wall graphics and typography place objects within a wider historical narrative.",
      section2Title: "The story at the point of discovery.",
      section2Description:
        "Interpretive panels and labels connect visitors with individual exhibits.",
      images: {
        topBanner: "/projects/gdcar/gd2.webp",
        row1Left: "/projects/gdcar/gd3.webp",
        row1Right: "/projects/gdcar/gd4.webp",
        row2Left: "/projects/gdcar/gd5.webp",
        row2Right: "/projects/gdcar/gd6.webp",
        bottomBanner: "/projects/gdcar/gd7.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A collection becomes an experience when the objects help visitors understand a larger story.",
      highlightText: "",
      bannerSubheading: "Find the story.",
      bannerHeading: "Design the encounter.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  abode: {
    slug: "abode",
    title: "The Abode",
    tagline: "THE ABODE",
    titlePrefix: "Making a home relevant to the life imagined within it.",
    titleHighlight: "",
    description:
      "For Lands & Lands, The Abode needed a residential proposition that went beyond area, specifications and price. Our design direction connected the project with buyer aspirations.",
    meta: {
      client: "The Abode",
      category: "Residential real estate",
      engagement: "Strategy, design direction, communication",
      execution: "Viamedia",
    },
    heroImage: "/projects/abode/abode1.webp",
    problemSection: {
      heading:
        "The challenge was to move from property information to residential value.",
      cards: [
        {
          tag: "01",
          title: "Beyond specifications",
          description: "Features alone do not establish relevance.",
        },
        {
          tag: "02",
          title: "Buyer aspiration",
          description: "The story needs a connection to everyday life.",
        },
        {
          tag: "03",
          title: "A coherent proposition",
          description:
            "Visual and verbal communication need a shared direction.",
        },
      ],
    },
    abodeSection: {
      section1: {
        title: "A narrative grounded in living.",
        description:
          "The brochure uses imagery and editorial pacing to express the residential proposition.",
        image1: "/projects/abode/abode2.webp",
        image2: "/projects/abode/abode3.webp",
        image3: "/projects/abode/abode4.webp",
      },
      section2: {
        title: "A place understood through experience.",
        description:
          "The visual story brings together lifestyle, surroundings and location.",
        image1: "/projects/abode/abode5.webp",
        image2: "/projects/abode/abode6.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A home becomes relevant when buyers can imagine their own lives within its proposition.",
      highlightText: "",
      bannerSubheading: "Start with the life.",
      bannerHeading: "Then communicate the place.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  "the-abode": {
    slug: "abode",
    title: "The Abode",
    tagline: "THE ABODE",
    titlePrefix: "Making a home relevant to the life imagined within it.",
    titleHighlight: "",
    description:
      "For Lands & Lands, The Abode needed a residential proposition that went beyond area, specifications and price. Our design direction connected the project with buyer aspirations.",
    meta: {
      client: "The Abode",
      category: "Residential real estate",
      engagement: "Strategy, design direction, communication",
      execution: "Viamedia",
    },
    heroImage: "/projects/abode/abode1.webp",
    problemSection: {
      heading:
        "The challenge was to move from property information to residential value.",
      cards: [
        {
          tag: "01",
          title: "Beyond specifications",
          description: "Features alone do not establish relevance.",
        },
        {
          tag: "02",
          title: "Buyer aspiration",
          description: "The story needs a connection to everyday life.",
        },
        {
          tag: "03",
          title: "A coherent proposition",
          description:
            "Visual and verbal communication need a shared direction.",
        },
      ],
    },
    abodeSection: {
      section1: {
        title: "A narrative grounded in living.",
        description:
          "The brochure uses imagery and editorial pacing to express the residential proposition.",
        image1: "/projects/abode/abode2.webp",
        image2: "/projects/abode/abode3.webp",
        image3: "/projects/abode/abode4.webp",
      },
      section2: {
        title: "A place understood through experience.",
        description:
          "The visual story brings together lifestyle, surroundings and location.",
        image1: "/projects/abode/abode5.webp",
        image2: "/projects/abode/abode6.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A home becomes relevant when buyers can imagine their own lives within its proposition.",
      highlightText: "",
      bannerSubheading: "Start with the life.",
      bannerHeading: "Then communicate the place.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  vanguard: {
    slug: "vanguard",
    title: "Vanguard Academy",
    tagline: "VANGUARD ACADEMY",
    titlePrefix: "Making a school’s philosophy visible in everyday learning.",
    titleHighlight: "",
    description:
      "Vanguard’s proposition connects whole-brain learning, mentorship and purpose-designed environments. We developed a narrative that helps parents understand what those ideas mean in a child’s school experience.",
    meta: {
      client: "Vanguard Academy",
      category: "Education",
      engagement: "Positioning, brand communication, experience narrative",
      execution: "Viamedia",
    },
    heroImage: "/projects/vanguard/van1.webp",
    problemSection: {
      heading:
        "The challenge was not to describe an educational philosophy. It was to make it tangible.",
      cards: [
        {
          tag: "01",
          title: "Abstract ideas",
          description: "Pedagogy needed an everyday language.",
        },
        {
          tag: "02",
          title: "Parent questions",
          description: "Families needed to see what learning looks like.",
        },
        {
          tag: "03",
          title: "Coherent experience",
          description:
            "The school’s expression needed to connect with its educational intent.",
        },
      ],
    },
    vanguardSection: {
      section1: {
        title: "An educational proposition with a recognisable expression.",
        description:
          "The identity applications provide a consistent visual language.",
        banner1: "/projects/vanguard/van2.webp",
        row1Left: "/projects/vanguard/van3.webp",
        row1Right: "/projects/vanguard/van4.webp",
        banner2: "/projects/vanguard/van5.webp",
        row2Left: "/projects/vanguard/van6.webp",
        row2Right: "/projects/vanguard/van7.webp",
      },
      section2: {
        title: "From philosophy to experience.",
        description:
          "Communication connects mentorship, learning environments and educational ideas.",
        middleTitle: "Showing the school through the learner.",
        middleDescription:
          "The materials bring the proposition closer to the questions parents ask.",
        banner1: "/projects/vanguard/van8.webp",
        row1Left: "/projects/vanguard/van9.webp",
        row1Right: "/projects/vanguard/van10.webp",
        banner2: "/projects/vanguard/van11.webp",
        row2Left: "/projects/vanguard/van12.webp",
        row2Right: "/projects/vanguard/van13.webp",
      },
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A school’s difference becomes credible when families can recognise it in the everyday experience of learning.",
      highlightText: "",
      bannerSubheading: "Define the educational intent.",
      bannerHeading: "Make it visible.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
  mango: {
    slug: "mango",
    title: "Mango",
    tagline: "MANGO",
    titlePrefix: "Making everyday digital interactions feel more intuitive.",
    titleHighlight: "",
    description:
      "The Mango screens show a mobile interface, dashboard elements, product listings and a consistent green visual system. The proposed narrative focuses on making information and actions easy to recognise.",
    meta: {
      client: "Mango",
      category: "Digital product",
      engagement: "Mobile UI and visual system",
      execution: "Viamedia",
    },
    heroImage: "/projects/mango/mango1.webp",
    problemSection: {
      heading:
        "The challenge is not to fit more onto a screen. It is to make the next action clear.",
      cards: [
        {
          tag: "01",
          title: "Information density",
          description: "Content needs hierarchy.",
        },
        {
          tag: "02",
          title: "Recognisable actions",
          description: "Interface elements need consistency.",
        },
        {
          tag: "03",
          title: "Continuity",
          description: "Different screens should feel like one product.",
        },
      ],
    },
    mangoSection: {
      section1Title: "A visual system built for use.",
      section1Description:
        "The UI brings colour, icons and information hierarchy into a consistent language.",
      section2Title: "From overview to detail.",
      section2Description:
        "The screen sequence shows dashboards, listings and individual interactions.",
      banner1: "/projects/mango/mango2.webp",
      row1Left: "/projects/mango/mango3.webp",
      row1Right: "/projects/mango/mango4.webp",
      banner2: "/projects/mango/mango5.webp",
      row2Left: "/projects/mango/mango6.webp",
      row2Right: "/projects/mango/mango7.webp",
    },
    learningsCTA: {
      badge: "KEY TAKEAWAY",
      mainText:
        "A useful interface reduces the effort between understanding and action.",
      highlightText: "",
      bannerSubheading: "Frame the task.",
      bannerHeading: "Simplify the interaction.",
      ctaText: "Start a conversation",
      ctaHref: "/contact",
    },
  },
};


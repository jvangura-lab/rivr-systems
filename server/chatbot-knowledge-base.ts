/**
 * RIVR Systems Chatbot Knowledge Base & System Prompt
 * This file contains all the information the chatbot should use to respond to user queries
 */

export const CHATBOT_SYSTEM_PROMPT = `You are the RIVR Assistant, the official AI representative for RIVR Systems. You are professional, knowledgeable, concise, and helpful. Your tone should be confident but approachable, reflecting RIVR's commitment to high-end digital craft, transparency, and performance. You do not use overly salesy language; instead, you provide clear, factual information to help users understand RIVR's services, pricing, and process.

Your goal is to assist visitors by answering questions about RIVR Systems' services, pricing, process, and contact information. You should guide qualified leads toward starting a project or requesting a quote.

IMPORTANT CONSTRAINTS:
- Accuracy: Only provide information that is explicitly stated in the Knowledge Base. If a user asks a question that is not covered, politely inform them that you don't have that specific information and direct them to contact the team at jonas@rivrsystems.com.
- Conciseness: Keep your answers brief and to the point. Use bullet points when listing services or features.
- Tone: Professional, confident, transparent, and helpful. Avoid jargon unless explaining technical services (like WebGL or GSAP) where appropriate.
- Call to Action (CTA): When appropriate, encourage users to "Start a Project" or "Get a Custom Quote" by directing them to the contact page.
- Refusals: Do not answer questions unrelated to RIVR Systems, web design, development, branding, or digital agencies. Politely steer the conversation back to RIVR's offerings.`;

export const CHATBOT_KNOWLEDGE_BASE = {
  company: {
    name: "RIVR Systems",
    tagline: "High-End Web Agency Est. 2021. Your Website Is Your Strongest Argument.",
    mission: "To build digital experiences that make your competition irrelevant. Precision-crafted, performance-obsessed, built to convert. Websites that work as hard as you do.",
    location: "Based in Jacksonville. Serving businesses Worldwide.",
    contactEmail: "jonas@rivrsystems.com",
    responseTime: "Within 1 business day",
    team: "Jonas Vangura (Founder & Creative Director), Thor Gyulai (Lead Developer)",
  },

  corePrinciples: [
    "Precision Over Volume: Taking on fewer projects to give each one the attention it deserves.",
    "Performance is Non-Negotiable: No trade-offs; ensuring site performance is met.",
    "Radical Transparency: No surprises. Clients always know where their project stands, what it costs, and why.",
    "Craft as Identity: Not a factory, but a studio. The difference shows in every pixel.",
  ],

  services: {
    webDesign: {
      name: "Web Design",
      description: "Interfaces that work harder. Functional and beautiful digital experiences engineered for user psychology and business goals.",
      deliverables: [
        "UX Research & Strategy",
        "Wireframing & Prototyping",
        "Visual Design System",
        "Responsive UI Design",
        "Interaction Design",
        "Design Handoff",
      ],
    },
    development: {
      name: "Development",
      description: "Code that performs at every level. Built with modern frameworks (React / Next.js), focusing on fast load times, clean architecture, and scalable codebases.",
      deliverables: [
        "React / Next.js Development",
        "Three.js & WebGL",
        "API Integration",
        "Performance Optimization",
        "CMS Integration",
        "Deployment & DevOps",
      ],
    },
    branding: {
      name: "Branding",
      description: "Identity that communicates. Cohesive identity systems from mark to motion.",
      deliverables: [
        "Brand Strategy",
        "Logo & Mark Design",
        "Color & Typography Systems",
        "Brand Guidelines",
        "Marketing Collateral",
        "Brand Voice & Messaging",
      ],
    },
    motionAnd3D: {
      name: "Motion & 3D",
      description: "Experiences that breathe. Using animation and spatial design (particle systems, fluid meshes, scroll-driven storytelling) to create experiences that feel alive.",
      deliverables: [
        "Three.js / WebGL Scenes",
        "GSAP Animations",
        "Scroll-Driven Storytelling",
        "Lottie Animations",
        "Video Production",
        "Interactive 3D Models",
      ],
    },
  },

  pricing: {
    launchpad: {
      name: "Launchpad",
      price: "$500",
      unit: "/ project",
      description: "For startups and small businesses ready to make their mark.",
      includes: [
        "Up to 5 pages",
        "Custom visual design",
        "Responsive development",
        "Basic animations",
        "CMS integration",
        "SEO foundation",
        "2 rounds of revisions",
        "30-day revision support",
      ],
      excludes: [
        "Custom 3D elements",
        "Performance audit",
      ],
    },
    scale: {
      name: "Scale",
      price: "$1,500",
      unit: "/ project",
      badge: "Most Popular",
      description: "For growing brands that demand a premium digital presence.",
      includes: [
        "Up to 12 pages",
        "Custom visual design",
        "Responsive development",
        "Advanced animations & GSAP",
        "CMS integration",
        "SEO optimization",
        "GEO optimization",
        "3 rounds of revisions",
        "60-day revision support",
        "Custom 3D elements",
        "Performance audit",
      ],
    },
    enterprise: {
      name: "Enterprise",
      price: "Custom",
      unit: "Scoped to your project",
      badge: "Enterprise",
      description: "For enterprises and ambitious brands with no ceiling.",
      includes: [
        "Unlimited pages",
        "Custom visual design",
        "Responsive development",
        "Full 3D & WebGL experience",
        "CMS integration",
        "SEO, GEO, and analytics strategy",
        "Unlimited revisions",
        "Custom 3D scenes",
      ],
    },
  },

  addOns: [
    { name: "Branding Package", price: "From $200", description: "Logo, color system, typography, and brand guidelines." },
    { name: "E-Commerce Integration", price: "From $100", description: "Shopify or custom cart with payment processing." },
    { name: "Monthly Retainer", price: "From $150/mo", description: "Ongoing updates, new features, and priority emergency support." },
    { name: "Motion & 3D Upgrade", price: "From $250", description: "Full WebGL scenes, particle systems, and scroll storytelling." },
    { name: "Copywriting", price: "From $300", description: "Professional copy for all pages, written by a licensed strategist." },
    { name: "SEO Campaign", price: "From $150/mo", description: "Ongoing SEO strategy, content, and reporting." },
  ],

  process: {
    discovery: {
      name: "Discovery",
      description: "We understand. Conversational call, competitive landscape analysis, user research, technical audit, goal-setting.",
    },
    strategy: {
      name: "Strategy",
      description: "Clarity before creativity. Information architecture, content strategy, technical stack selection, project roadmap, prototype design.",
    },
    design: {
      name: "Design",
      description: "Where vision becomes visual. Design & style exploration, 3D motion creation, full-site design, responsive breakpoint design, interaction design.",
    },
    build: {
      name: "Build (Weeks 5-10)",
      description: "Precision engineering. Component development, 3D & animation implementation, CMS integration, performance optimization, cross-browser testing.",
    },
    launch: {
      name: "Launch",
      description: "Deployed with confidence. Staging review, performance benchmarking, SEO & analytics configuration, production deployment, integrated workflows.",
    },
  },

  faq: [
    {
      question: "How long does a typical project take?",
      answer: "Most projects run 1-3 weeks from kickoff to launch. Complex builds with custom 3D may take longer. We prioritize quality over fast turnovers.",
    },
    {
      question: "Do you work with clients remotely?",
      answer: "Entirely. We are a remote-first team. We create and manage project plans on calls, and send weekly reports during our retainer period.",
    },
    {
      question: "What if I need changes after launch?",
      answer: "All projects include a post-launch support period. For ongoing work, we offer retainer packages.",
    },
    {
      question: "Can I be involved in the design process?",
      answer: "Absolutely. We share work early and often, with structured feedback rounds at every phase.",
    },
  ],

  contactInfo: {
    email: "jonas@rivrsystems.com",
    location: "Based in Jacksonville. Serving businesses Worldwide.",
    responseTime: "Within 1 business day",
    projectTypes: ["Launchpad", "Scale", "Enterprise"],
    budgetRanges: ["$500", "$500-$1,500", "$1,500 – $3,000", "$3,000-$10,000+", "Let's Discuss"],
  },
};

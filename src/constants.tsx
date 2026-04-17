import React from "react";
import { Palette, Code, Database, Sparkles, BarChart3, Binary, BrainCircuit, Award, ShieldCheck } from "lucide-react";

export interface Course {
  icon: React.ReactNode;
  title: string;
  meta: string;
}

export interface Stage {
  id: string;
  title: string;
  description: string;
  courses: Course[];
}

export interface TrackData {
  title: string;
  description: string;
  image: string;
  discipline: "Design" | "Engineering" | "Data";
  outcomes: ("Internship" | "Placement" | "Portfolio")[];
  price: {
    ngn: string;
    usd: string;
    cad: string;
    eur: string;
    gbp: string;
  };
  oneTimeDiscount: string; // e.g. "Save 15%"
  oneTimePrice: string; // e.g. "₦212,500"
  installments?: {
    months: number;
    amount: string;
  };
  stages: Stage[];
}

export const TRACKS: Record<string, TrackData> = {
  uiux: {
    title: "UI/UX Design Track",
    discipline: "Design",
    outcomes: ["Placement", "Portfolio"],
    description: "Master the art and science of digital product design. From generative research and behavioral psychology to high-fidelity prototyping and design systems.",
    image: "https://picsum.photos/seed/design-ui/800/500",
    price: {
      ngn: "₦250,000",
      usd: "$190",
      cad: "$265",
      eur: "€175",
      gbp: "£145"
    },
    oneTimeDiscount: "Save 15%",
    oneTimePrice: "₦212,500",
    installments: {
      months: 3,
      amount: "₦90,000"
    },
    stages: [
      {
        id: "stage-1",
        title: "Stage I: Foundations & Research",
        description: "Understand user needs, synthesize data, and architect the skeletal framework of intuitive experiences.",
        courses: [
          { icon: <Palette size={20} />, title: "Behavioral Psychology in Design", meta: "4 Lessons • 2h 15m" },
          { icon: <Sparkles size={20} />, title: "Generative User Research", meta: "6 Lessons • 3h 45m" }
        ]
      },
      {
        id: "stage-2",
        title: "Stage II: Information Architecture",
        description: "Organizing complex information into navigable, logical structures.",
        courses: [
          { icon: <Palette size={20} />, title: "Sitemaps & User Flows", meta: "5 Lessons • 3h" },
          { icon: <Binary size={20} />, title: "Wireframing with Intent", meta: "4 Lessons • 2h 30m" }
        ]
      },
      {
        id: "stage-3",
        title: "Stage III: Prototyping & Usability",
        description: "Translate wireframes into interactive prototypes and validate decisions through rigorous usability testing.",
        courses: [
          { icon: <Palette size={20} />, title: "High-Fidelity Prototyping", meta: "5 Lessons • 4h 30m" },
          { icon: <Sparkles size={20} />, title: "Usability Lab Testing", meta: "8 Lessons • 6h" }
        ]
      },
      {
        id: "stage-4",
        title: "Stage IV: Design Systems & Handover",
        description: "Building scalable components and preparing for the development cycle.",
        courses: [
          { icon: <Palette size={20} />, title: "Systemic Component Design", meta: "10 Lessons • 8h" },
          { icon: <Code size={20} />, title: "Dev Handover & Documentation", meta: "4 Lessons • 3h" }
        ]
      }
    ]
  },
  frontend: {
    title: "Frontend Engineering Track",
    discipline: "Engineering",
    outcomes: ["Internship", "Placement"],
    description: "Transform design into high-performance reality. Master modern React patterns, performance optimization, and accessible markup.",
    image: "https://picsum.photos/seed/code-react/800/500",
    price: {
      ngn: "₦350,000",
      usd: "$270",
      cad: "$375",
      eur: "€255",
      gbp: "£210"
    },
    oneTimeDiscount: "Save 10%",
    oneTimePrice: "₦315,000",
    installments: {
      months: 4,
      amount: "₦95,000"
    },
    stages: [
      {
        id: "f-stage-1",
        title: "Stage I: Advanced React Architecture",
        description: "Deep dive into TypeScript architecture, custom hooks, and advanced React performance patterns.",
        courses: [
          { icon: <Code size={20} />, title: "Modern State Management", meta: "8 Lessons • 5h 20m" },
          { icon: <Sparkles size={20} />, title: "Advanced Animation & Motion", meta: "5 Lessons • 3h 10m" },
          { icon: <Binary size={20} />, title: "TypeScript Mastery for UI", meta: "4 Lessons • 3h" }
        ]
      },
      {
        id: "f-stage-2",
        title: "Stage II: Performance & Optimization",
        description: "Reducing TTI and optimizing the critical rendering path for complex interfaces.",
        courses: [
          { icon: <Code size={20} />, title: "Web Vitals & Performance Monitoring", meta: "6 Lessons • 4h" },
          { icon: <Binary size={20} />, title: "Efficient Asset Management", meta: "4 Lessons • 2h" },
          { icon: <Database size={20} />, title: "Server-side Rendering Patterns", meta: "5 Lessons • 3h 30m" }
        ]
      },
      {
        id: "f-stage-3",
        title: "Stage III: Testing & Scalability",
        description: "Ensuring robustness through automated testing, component documentation, and CI/CD.",
        courses: [
          { icon: <Code size={20} />, title: "Unit Testing with Vitest", meta: "8 Lessons • 6h" },
          { icon: <Award size={20} />, title: "E2E Testing with Playwright", meta: "10 Lessons • 8h" },
          { icon: <Palette size={20} />, title: "Storybook & Pattern Libraries", meta: "4 Lessons • 2h 45m" }
        ]
      }
    ]
  },
  backend: {
    title: "Backend Development Track",
    discipline: "Engineering",
    outcomes: ["Internship", "Placement"],
    description: "Build the invisible foundation. Focus on scalability, security, and robust API design for complex distributed systems.",
    image: "https://picsum.photos/seed/server-logic/800/500",
    price: {
      ngn: "₦350,000",
      usd: "$270",
      cad: "$375",
      eur: "€255",
      gbp: "£210"
    },
    oneTimeDiscount: "Save 12%",
    oneTimePrice: "₦308,000",
    installments: {
      months: 4,
      amount: "₦95,000"
    },
    stages: [
      {
        id: "b-stage-1",
        title: "Stage I: System Scalability",
        description: "Architecting for scale using distributed patterns and high-performance databases.",
        courses: [
          { icon: <Database size={20} />, title: "Microservices & Message Queues", meta: "10 Lessons • 8h 45m" },
          { icon: <Code size={20} />, title: "API Security & Rate Limiting", meta: "6 Lessons • 4h 15m" },
          { icon: <Binary size={20} />, title: "Distributed Caching (Redis)", meta: "4 Lessons • 3h" }
        ]
      },
      {
        id: "b-stage-2",
        title: "Stage II: Cloud Infrastructure",
        description: "Deploying and managing distributed systems on major cloud providers.",
        courses: [
          { icon: <Database size={20} />, title: "Docker & Kubernetes Mastery", meta: "12 Lessons • 10h" },
          { icon: <Sparkles size={20} />, title: "Infrastructure as Code (Terraform)", meta: "6 Lessons • 5h" },
          { icon: <Code size={20} />, title: "Serverless Compute Patterns", meta: "5 Lessons • 4h" }
        ]
      },
      {
        id: "b-stage-3",
        title: "Stage III: Security & Compliance",
        description: "Hardening systems against attacks and ensuring global data privacy and compliance.",
        courses: [
          { icon: <Code size={20} />, title: "Advanced Auth Patterns (OAuth2/OIDC)", meta: "8 Lessons • 6h" },
          { icon: <Award size={20} />, title: "System Hardening Protocols", meta: "5 Lessons • 4h" },
          { icon: <ShieldCheck size={20} />, title: "Logging, Tracing & Observability", meta: "6 Lessons • 5h" }
        ]
      }
    ]
  },
  datascience: {
    title: "Data Science Track",
    discipline: "Data",
    outcomes: ["Placement", "Portfolio"],
    description: "Uncover hidden insights. Master statistical modeling, machine learning, and data visualization to drive strategic decisions.",
    image: "https://picsum.photos/seed/data-analysis/800/500",
    price: {
      ngn: "₦400,000",
      usd: "$310",
      cad: "$435",
      eur: "€290",
      gbp: "£240"
    },
    oneTimeDiscount: "Save 10%",
    oneTimePrice: "₦360,000",
    installments: {
      months: 4,
      amount: "₦110,000"
    },
    stages: [
      {
        id: "ds-stage-1",
        title: "Stage I: Applied Statistics & ML",
        description: "From probability theory to implementing predictive models with Python and R.",
        courses: [
          { icon: <BarChart3 size={20} />, title: "Foundations of Data Analysis", meta: "12 Lessons • 10h" },
          { icon: <BrainCircuit size={20} />, title: "Machine Learning Algorithms", meta: "8 Lessons • 6h 30m" },
          { icon: <Binary size={20} />, title: "Exploratory Data Analysis", meta: "5 Lessons • 4h" }
        ]
      },
      {
        id: "ds-stage-2",
        title: "Stage II: Deep Learning & AI",
        description: "Neural networks, NLP, and computer vision foundations for real-world intelligence.",
        courses: [
          { icon: <BrainCircuit size={20} />, title: "Neural Network Architecture", meta: "10 Lessons • 8h" },
          { icon: <Sparkles size={20} />, title: "GenAI & LLM Fine-tuning", meta: "6 Lessons • 5h" },
          { icon: <Database size={20} />, title: "Vector Databases & RAG", meta: "4 Lessons • 3h 30m" }
        ]
      },
      {
        id: "ds-stage-3",
        title: "Stage III: Data Engineering",
        description: "Pipelines, ETL, and working with massive datasets in real-time environments.",
        courses: [
          { icon: <Database size={20} />, title: "Big Data Systems (Spark/Hadoop)", meta: "12 Lessons • 12h" },
          { icon: <Code size={20} />, title: "ETL Pipeline Orchestration", meta: "8 Lessons • 6h" },
          { icon: <Award size={20} />, title: "Data Governance & Ethics", meta: "3 Lessons • 2h" }
        ]
      }
    ]
  },
  brand: {
    title: "Brand Identity Design",
    discipline: "Design",
    outcomes: ["Portfolio", "Placement"],
    description: "Craft enduring legacies. Learn strategic positioning, visual systems, and narrative development for elite brands.",
    image: "https://picsum.photos/seed/branding/800/500",
    price: {
      ngn: "₦220,000",
      usd: "$170",
      cad: "$235",
      eur: "€155",
      gbp: "£130"
    },
    oneTimeDiscount: "Save 15%",
    oneTimePrice: "₦187,000",
    installments: {
      months: 3,
      amount: "₦80,000"
    },
    stages: [
      {
        id: "br-stage-1",
        title: "Stage I: Strategic Positioning",
        description: "Market analysis, competitive landscaping, and defining the unique value proposition of elite brands.",
        courses: [
          { icon: <Palette size={20} />, title: "Brand Archetypes & Voice", meta: "6 Lessons • 4h" },
          { icon: <Sparkles size={20} />, title: "Market Strategy Workshops", meta: "4 Lessons • 3h" },
          { icon: <BarChart3 size={20} />, title: "Competitive Auditing", meta: "3 Lessons • 2h" }
        ]
      },
      {
        id: "br-stage-2",
        title: "Stage II: Visual Systems",
        description: "Typography, color theory, and logo architecture. Building consistent visual languages.",
        courses: [
          { icon: <Palette size={20} />, title: "Logo Design Principles", meta: "8 Lessons • 7h" },
          { icon: <Sparkles size={20} />, title: "Advanced Grid Systems", meta: "4 Lessons • 4h" },
          { icon: <Code size={20} />, title: "Styleguides & Brand Books", meta: "5 Lessons • 4h" }
        ]
      },
      {
        id: "br-stage-3",
        title: "Stage III: Narrative & Rollout",
        description: "Storytelling through design and managing complex brand launches across digital and physical touchpoints.",
        courses: [
          { icon: <Sparkles size={20} />, title: "Brand Storytelling Patterns", meta: "6 Lessons • 5h" },
          { icon: <Palette size={20} />, title: "Multi-channel Campaign Design", meta: "10 Lessons • 8h" }
        ]
      }
    ]
  },
  fullstack: {
    title: "Fullstack Engineering",
    discipline: "Engineering",
    outcomes: ["Placement", "Internship"],
    description: "The complete engineer. Master both ends of the wire, from pixel-perfect UI to distributed database scaling.",
    image: "https://picsum.photos/seed/fullstack/800/500",
    price: {
      ngn: "₦450,000",
      usd: "$350",
      cad: "$485",
      eur: "€320",
      gbp: "£270"
    },
    oneTimeDiscount: "Save 15%",
    oneTimePrice: "₦382,500",
    installments: {
      months: 6,
      amount: "₦85,000"
    },
    stages: [
      {
        id: "fs-stage-1",
        title: "Stage I: Rapid Prototyping",
        description: "Building functional MVPs using modern fullstack frameworks and serverless primitives.",
        courses: [
          { icon: <Code size={20} />, title: "Next.js & Server Actions", meta: "10 Lessons • 8h" },
          { icon: <Database size={20} />, title: "Prisma & SQL Design", meta: "6 Lessons • 5h" },
          { icon: <Sparkles size={20} />, title: "Auth.js Integration", meta: "4 Lessons • 3h" }
        ]
      },
      {
        id: "fs-stage-2",
        title: "Stage II: Scalable Architecture",
        description: "Refactoring for high-traffic environments and real-time data synchronization.",
        courses: [
          { icon: <Binary size={20} />, title: "Edge Functions & Caching", meta: "8 Lessons • 6h" },
          { icon: <Database size={20} />, title: "Redis & Event Driven Sync", meta: "5 Lessons • 4h" },
          { icon: <Code size={20} />, title: "Custom Webhooks & WebSockets", meta: "6 Lessons • 5h" }
        ]
      },
      {
        id: "fs-stage-3",
        title: "Stage III: DevSecOps & Deployment",
        description: "Hardening applications and automating the delivery pipeline for mission-critical software.",
        courses: [
          { icon: <Award size={20} />, title: "CI/CD & GitHub Actions", meta: "8 Lessons • 6h" },
          { icon: <Code size={20} />, title: "Security Auditing & Pentesting", meta: "10 Lessons • 8h" }
        ]
      }
    ]
  }
};

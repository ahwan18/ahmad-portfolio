export interface ProjectProofItem {
  title: string;
  detail: string;
}

export type ArchiveFilterKey = "All" | "Full-stack" | "Android" | "Web" | "macOS & iOS";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: "iOS" | "macOS" | "Android" | "Web" | "Full-stack" | "Other";
  archiveFilter?: Exclude<ArchiveFilterKey, "All">;
  objective: string;
  problemStatement: string;
  engineeringHighlight: string;
  roles: string[];
  techStack: string[];
  results: string;
  highlights: string[];
  proofStrip: ProjectProofItem[];
  status: string;
  validationLabel: string;
  platformSummary: string;
  platformMeta: string;
  stageMeta?: string;
  featuredMeta?: string;
  stageCaption?: string;
  ctaLabel?: string;
  nextLabel: string;
  featured?: boolean;
  image?: string;
  imageFit?: "cover" | "contain";
  imageMountBg?: string;
  link?: string;
}

export const projects: Project[] = [
  {
    id: "dreamrank",
    slug: "dreamrank",
    title: "DreamRank",
    category: "iOS",
    objective:
      "A sleep-habit iOS application that turns bedtime consistency into daily quests, streaks, and friendly competition.",
    problemStatement:
      "Consistent sleep schedules remain difficult for university students balancing late coursework and social routines. DreamRank reframes sleep hygiene into structured daily quests and morning boosts synced directly from Apple HealthKit, replacing solitary alarms with collaborative CloudKit leaderboards.",
    engineeringHighlight:
      "HealthKit sleep-stage queries automatically evaluate bedtime consistency quests each morning, updating CloudKit shared competition zones without manual check-ins.",
    techStack: ["Swift", "SwiftUI", "HealthKit", "CloudKit", "Xcode", "Figma"],
    roles: ["Developer", "Researcher", "Designer"],
    results:
      "Published on the App Store and validated with 30+ users for gamified sleep-habit building.",
    highlights: [
      "App Store release",
      "HealthKit sleep data sync",
      "CloudKit leaderboard quests",
      "30+ user validation rounds",
    ],
    proofStrip: [
      { title: "App Store", detail: "Live public production iOS release" },
      { title: "30+ Users", detail: "Validated sleep-habit retention loop" },
      { title: "HealthKit + CloudKit", detail: "Automated sleep sync & shared leaderboards" },
    ],
    status: "Published on iOS App Store",
    validationLabel: "30+ active testers",
    platformSummary: "iOS · HealthKit · CloudKit",
    platformMeta: "iOS · App Store",
    stageMeta: "App Store release · 30+ users · HealthKit & CloudKit",
    stageCaption:
      "Active preview: DreamRank — Published on the iOS App Store, validated with 30+ active testers.",
    nextLabel: "DreamRank — Gamified sleep-habit companion",
    featured: true,
    image: "/PortoDreamRank.jpg",
    imageFit: "cover",
    imageMountBg: "#17191c",
  },
  {
    id: "huemen-id",
    slug: "huemen-id",
    title: "HueMen",
    category: "iOS",
    objective:
      "A wardrobe assistant that detects clothing colors via camera to eliminate daily outfit-matching guesswork.",
    problemStatement:
      "Choosing cohesive daily outfits is frustrating for people with mild color-vision confusion or rushed morning routines. HueMen pairs real-time AVFoundation camera capture with CoreML classification and a local wardrobe inventory so users verify color pairings immediately.",
    engineeringHighlight:
      "On-device CoreML inference processes live video frames with low latency, mapping detected hues directly to complementary wardrobe recommendations built from 117 TestFlight sessions.",
    techStack: ["Swift", "SwiftUI", "CoreML", "AVFoundation", "Xcode"],
    roles: ["Developer", "Researcher"],
    results:
      "Released on TestFlight with 33 installs and 117 sessions; iterative tester feedback refined the camera color-picking flow.",
    highlights: [
      "Camera color detection",
      "Virtual wardrobe closet",
      "33 TestFlight installs",
      "117 tester sessions",
    ],
    proofStrip: [
      { title: "TestFlight", detail: "Public beta distribution & telemetry" },
      { title: "33 Installs", detail: "117 active sessions recorded" },
      { title: "CoreML + Camera", detail: "On-device real-time garment color matching" },
    ],
    status: "TestFlight release",
    validationLabel: "33 installs · 117 sessions",
    platformSummary: "iOS · CoreML · AVFoundation",
    platformMeta: "TestFlight · CoreML",
    stageMeta: "TestFlight · 33 installs · CoreML camera color detection",
    featuredMeta: "TestFlight · 33 installs, 117 sessions · CoreML & AVFoundation",
    stageCaption:
      "Active preview: HueMen — Camera wardrobe assistant tested across 117 TestFlight sessions.",
    ctaLabel: "View GitHub",
    nextLabel: "HueMen — Camera-based wardrobe color assistant",
    featured: true,
    image: "/glide.png",
    imageFit: "contain",
    imageMountBg: "#ffffff",
    link: "https://github.com/ahwan18/C2-HueMen",
  },
  {
    id: "siraj-app",
    slug: "siraj-app",
    title: "S.I.R.A.J",
    category: "iOS",
    objective:
      "Pencak Silat posture-guidance prototype helping beginners compare live practice movements against reference poses.",
    problemStatement:
      "Traditional martial arts beginners struggle to check stance alignment when practicing solo outside guided sessions. S.I.R.A.J applies Apple Vision body-pose estimation over live camera feeds so learners can spot joint-angle deviations immediately.",
    engineeringHighlight:
      "Apple Vision VNDetectHumanBodyPoseRequest extracts skeletal keypoints at interactive frame rates and compares live learner angles against curated martial arts reference poses.",
    techStack: ["Swift", "SwiftUI", "Vision", "CoreML", "Xcode"],
    roles: ["Developer", "Researcher"],
    results:
      "Published on TestFlight; 5+ early testers confirmed visual posture guidance made foundational stances easier to correct.",
    highlights: [
      "Vision pose detection",
      "Reference-pose comparison",
      "Live posture feedback",
      "5+ user validation",
    ],
    proofStrip: [
      { title: "TestFlight", detail: "Validated iOS beta build" },
      { title: "Apple Vision", detail: "Real-time skeletal keypoint alignment" },
      { title: "5+ Testers", detail: "Confirmed clarity for solo practice" },
    ],
    status: "TestFlight prototype",
    validationLabel: "5+ early testers",
    platformSummary: "iOS · Vision · CoreML",
    platformMeta: "TestFlight · Apple Vision",
    stageMeta: "TestFlight · Vision pose guidance for Pencak Silat",
    featuredMeta: "TestFlight · 5+ user validation · Vision & CoreML",
    stageCaption:
      "Active preview: S.I.R.A.J — Pencak Silat Vision pose comparison prototype on TestFlight.",
    ctaLabel: "View GitHub",
    nextLabel: "S.I.R.A.J — Vision pose guidance for Pencak Silat",
    featured: true,
    image: "/glide-2.png",
    imageFit: "contain",
    imageMountBg: "#2d2726",
    link: "https://github.com/ahwan18/CameraPosture",
  },
  {
    id: "interntrack",
    slug: "interntrack",
    title: "InternTrack",
    category: "Android",
    archiveFilter: "Android",
    objective:
      "Local-first internship application tracker with CRUD, filtering, and deadline metrics.",
    problemStatement:
      "Managing simultaneous engineering internship applications across spreadsheets leaves status updates and interview deadlines scattered. InternTrack delivers an offline-capable Kotlin application structured cleanly around Room persistence and reactive StateFlow UI state.",
    engineeringHighlight:
      "Architected with clean MVVM separation, Jetpack Compose screens, reactive Room Flow queries, and computed dashboard status metrics that stay consistent offline.",
    techStack: ["Kotlin", "Jetpack Compose", "Room Database", "StateFlow", "MVVM"],
    roles: ["Android Developer", "Product Designer"],
    results:
      "Built a local-first workflow with full CRUD, status filtering, dashboard metrics, and deadline awareness.",
    highlights: [
      "Jetpack Compose UI",
      "Room local persistence",
      "Dashboard status metrics",
      "Deadline tracking",
    ],
    proofStrip: [
      { title: "Android Native", detail: "Kotlin & Jetpack Compose architecture" },
      { title: "Room + StateFlow", detail: "Offline-first reactive database sync" },
      { title: "MVVM Pattern", detail: "Clean testable state management" },
    ],
    status: "Portfolio build",
    validationLabel: "Local-first Android build",
    platformSummary: "Android · Compose · Room",
    platformMeta: "Android · Portfolio build",
    ctaLabel: "View GitHub",
    nextLabel: "InternTrack — Kotlin & Compose application tracker",
    link: "https://github.com/ahwan18/InternTrack",
  },
  {
    id: "safa-ecommerce",
    slug: "safa-ecommerce",
    title: "Safa E-Commerce",
    category: "Full-stack",
    archiveFilter: "Full-stack",
    objective:
      "Custom-printing storefront, design upload, order flow, and Supabase admin CMS.",
    problemStatement:
      "Custom apparel print shops lose time coordinating artwork uploads, order specifications, and status updates across manual chat threads. Safa E-Commerce unifies customer customization and internal order operations in one Supabase-backed Next.js application.",
    engineeringHighlight:
      "Combines storefront catalog browsing and custom artwork upload flows with an administrative dashboard covering order pipelines, catalog CMS, and sales analytics.",
    techStack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui"],
    roles: ["Full-stack Developer", "UI Developer"],
    results:
      "Delivered a complete customer storefront and admin prototype covering catalog, upload checkout, order tracking, and content settings.",
    highlights: [
      "Custom design upload",
      "Storefront checkout flow",
      "Admin order CMS",
      "Supabase backend",
    ],
    proofStrip: [
      { title: "Next.js + Supabase", detail: "Unified storefront & admin CMS" },
      { title: "Order Pipeline", detail: "End-to-end custom print specification" },
      { title: "Type-safe Stack", detail: "Strict TypeScript full-stack schema" },
    ],
    status: "Full-stack prototype",
    validationLabel: "End-to-end prototype",
    platformSummary: "Next.js · Supabase · TypeScript",
    platformMeta: "Full-stack · Prototype",
    ctaLabel: "View GitHub",
    nextLabel: "Safa E-Commerce — Custom-printing commerce platform",
    link: "https://github.com/ahwan18/safa_ecommerce",
  },
  {
    id: "toko-mainan-jalan-dongi",
    slug: "toko-mainan-jalan-dongi",
    title: "Toko Mainan Jalan Dongi",
    category: "Full-stack",
    archiveFilter: "Full-stack",
    objective:
      "Commerce web app with cart persistence, protected admin routes, and Supabase RLS.",
    problemStatement:
      "Local retail storefronts need resilient cart state, predictable stock control, and role-safe administration without enterprise bloat. This commerce application pairs a snappy React customer flow with PostgreSQL and Row Level Security governance.",
    engineeringHighlight:
      "Enforces Supabase Row Level Security (RLS) policies on protected admin routes alongside persistent shopping carts and CRUD inventory and category dashboards.",
    techStack: ["React", "Vite", "TypeScript", "Supabase", "PostgreSQL"],
    roles: ["Full-stack Developer", "Frontend Developer"],
    results:
      "Deployed live commerce prototype featuring cart persistence, protected admin routes, CRUD dashboard, and Supabase RLS.",
    highlights: [
      "Persistent shopping cart",
      "Protected admin routes",
      "CRUD inventory dashboard",
      "Supabase RLS policies",
    ],
    proofStrip: [
      { title: "Live Demo", detail: "Deployed on Vercel for direct inspection" },
      { title: "PostgreSQL + RLS", detail: "Row-level access policies on admin actions" },
      { title: "Full Admin CRUD", detail: "Products, categories & sales analytics" },
    ],
    status: "Live demo",
    validationLabel: "Deployed full-stack app",
    platformSummary: "React · Vite · PostgreSQL",
    platformMeta: "Full-stack · Live demo",
    ctaLabel: "Open Demo",
    nextLabel: "Toko Mainan Jalan Dongi — Full-stack retail app",
    link: "https://e-commerce-project-kappa-seven.vercel.app",
  },
  {
    id: "zenith-motionquest",
    slug: "zenith-motionquest",
    title: "Zenith MotionQuest",
    category: "Web",
    archiveFilter: "Web",
    objective:
      "Interactive body-tracking web game with AI storytelling and Supabase backend.",
    problemStatement:
      "Static fitness tutorials struggle to keep solo learners engaged across repeated training sessions. Zenith MotionQuest blends real-time webcam movement interaction with AI-generated story progression in the browser.",
    engineeringHighlight:
      "Integrates client-side motion capture directly inside a Next.js experience backed by dynamic AI story prompts and persistent progress storage.",
    techStack: ["Next.js", "TypeScript", "Supabase", "AI", "Vercel"],
    roles: ["Web Developer", "Interaction Developer"],
    results:
      "Shipped a live Vercel deployment combining webcam body-tracking interaction, AI story generation, and Supabase persistence.",
    highlights: [
      "Browser motion tracking",
      "AI-assisted storytelling",
      "Supabase persistence",
      "Live Vercel deployment",
    ],
    proofStrip: [
      { title: "Live Demo", detail: "Browser-ready on Vercel" },
      { title: "Motion Input", detail: "Interactive body-tracking loop" },
      { title: "AI + Supabase", detail: "Dynamic quest narrative & state storage" },
    ],
    status: "Live demo",
    validationLabel: "Deployed web experiment",
    platformSummary: "Next.js · Supabase · Vercel",
    platformMeta: "Web · Live demo",
    ctaLabel: "Open Demo",
    nextLabel: "Zenith MotionQuest — Web motion-tracking experience",
    link: "https://zenith-dojo.vercel.app",
  },
  {
    id: "pomoboo-macos",
    slug: "pomoboo-macos",
    title: "Pomoboo (Desktop)",
    category: "macOS",
    archiveFilter: "macOS & iOS",
    objective:
      "Menu-bar Pomodoro app with adjustable focus cycles and distraction guard.",
    problemStatement:
      "Full-window timer apps interrupt deep coding work whenever users switch desktop Spaces or fullscreen editors. Pomoboo (Desktop) moves Pomodoro pacing and focus guardrails directly into a lightweight macOS menu-bar utility.",
    engineeringHighlight:
      "Built natively against the macOS SDK and SwiftUI with SwiftData persistence, keeping cycle timing continuously glanceable in the system status bar.",
    techStack: ["Swift", "SwiftUI", "SwiftData", "macOS SDK", "Xcode"],
    roles: ["Developer", "Researcher", "Designer"],
    results:
      "Validated by 10+ users as a clearer desktop-focused iteration of the original Pomoboo concept.",
    highlights: [
      "macOS menu-bar native UI",
      "Adjustable focus cycles",
      "SwiftData local storage",
      "10+ user validation",
    ],
    proofStrip: [
      { title: "macOS Native", detail: "Persistent status-bar utility flow" },
      { title: "10+ Users", detail: "Validated clearer desktop ergonomics" },
      { title: "SwiftData", detail: "Zero-dependency local session history" },
    ],
    status: "Validated prototype",
    validationLabel: "10+ macOS testers",
    platformSummary: "Swift · SwiftUI · macOS SDK",
    platformMeta: "macOS · Validated (10+ users)",
    ctaLabel: "Case study",
    nextLabel: "Pomoboo (Desktop) — Menu-bar focus utility",
  },
  {
    id: "pomoboo-ios",
    slug: "pomoboo-ios",
    title: "Pomoboo",
    category: "iOS",
    archiveFilter: "macOS & iOS",
    objective:
      "Focus timer featuring a tomato mascot and structured anti-distraction sessions.",
    problemStatement:
      "Students starting Pomodoro habits often abandon sterile countdown clocks mid-week. Pomoboo pairs playful character states with gentle anti-distraction prompts and local session logs via SwiftData.",
    engineeringHighlight:
      "Implements SwiftUI state-driven session transitions, SwiftData persistence, and distraction-guard reminders refined through usability testing.",
    techStack: ["Swift", "SwiftUI", "SwiftData", "Xcode", "Figma"],
    roles: ["Developer", "Researcher"],
    results:
      "Validated by 5+ users who highlighted the anti-distraction flow as especially effective during study blocks.",
    highlights: [
      "Structured Pomodoro flow",
      "Anti-distraction focus mode",
      "SwiftData session logs",
      "5+ user validation",
    ],
    proofStrip: [
      { title: "iOS SwiftUI", detail: "Expressive character focus feedback" },
      { title: "5+ Users", detail: "Usability-tested study routine flow" },
      { title: "SwiftData", detail: "Persistent local session storage" },
    ],
    status: "Validated prototype",
    validationLabel: "5+ early testers",
    platformSummary: "Swift · SwiftUI · SwiftData",
    platformMeta: "iOS · Validated (5+ users)",
    ctaLabel: "Case study",
    nextLabel: "Pomoboo — Structured mobile focus timer",
  },
];

export const archiveProjects = projects.filter((p) => !p.featured);
export const featuredProjects = projects.filter((p) => p.featured);

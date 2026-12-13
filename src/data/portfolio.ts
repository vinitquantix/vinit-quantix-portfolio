export type SectionId =
  | "continue"
  | "screenplay"
  | "skills"
  | "originals"
  | "journey"
  | "contact";

export type ProfileId = "main" | "client" | "engineer" | "creator";

export interface AudienceProfile {
  id: ProfileId;
  name: string;
  tagline: string;
  badge?: string;
  glyph: string;
  accentFrom: string;
  accentTo: string;
  usePortrait?: boolean;
  sectionOrder: SectionId[];
}

export interface EpisodeCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  targetSection: SectionId;
  watermark: string;
  gradient: string;
  accent: string;
  duration: string;
}

export interface SkillItem {
  code: string;
  name: string;
  primary?: boolean;
  proof: string;
  level: string;
}

export interface SkillGenre {
  id: string;
  label: string;
  subtitle: string;
  summary: string;
  skills: SkillItem[];
}

export interface OriginalProject {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
  theme: "crimson" | "amber" | "cyan" | "violet" | "emerald";
  artGlyph: "studio" | "sfx" | "crucible" | "webgl" | "ops";
  metrics: Array<{ label: string; value: string }>;
}

export interface JourneyEpisode {
  code: string;
  num: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  accent: "crimson" | "amber" | "cyan" | "violet" | "emerald";
}

export interface JourneySeason {
  id: string;
  seasonCode: string;
  shortLabel: string;
  title: string;
  period: string;
  synopsis: string;
  episodes: JourneyEpisode[];
}

export const PORTFOLIO_OWNER = {
  brandInitial: "V",
  firstName: "VINIT",
  fullName: "Vinit Kumar",
  seriesSubtitle: "THE SERIES",
  roleLine: "DATA ANALYST · B.TECH CSE (AI & ML)",
  location: "Bathinda, Punjab",
  eraBadge: "AI · ML",
  yearsLabel: "B.Tech · 2023-2027",
  email: "vinitrajput4143@gmail.com",
  portraitPath: "/portrait-cinema.webp",
  avatarPath: "/avatar-main.webp",
  synopsis: "Data Analyst and B.Tech CSE (AI & ML) student at Maharaja Ranjit Singh Punjab Technical University, Bathinda, graduating in 2027. Interested in turning data into clear insights and building practical technology projects.",
  socials: { website: "", studio: "", sfx: "", github: "https://github.com/vinitquantix", linkedin: "https://www.linkedin.com/in/vinit-rajput-644166314?utm_source=share_via&utm_content=profile&utm_medium=member_android", instagram: "https://www.instagram.com/b_4__badsaah?hvrq=MWs1djNqN3I2b2oxOA==", x: "https://x.com/VinitRaajput", facebook: "https://www.facebook.com/share/19fmqReu97/" },
  heroChips: [
    { label: "Viksit Healthcare", sub: "HOSPITAL MANAGEMENT", position: "left" },
    { label: "Watch Together", sub: "REAL-TIME VIDEO COLLABORATION", position: "rightTop" },
    { label: "Movie Recommendation", sub: "DATA SCIENCE PROJECT", position: "rightBottom" },
  ],
};

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: "main",
    name: "Vinit",
    tagline: "The full series, in order",
    badge: "MAIN",
    glyph: "A",
    accentFrom: "#B91C1C",
    accentTo: "#450A0A",
    usePortrait: true,
    sectionOrder: ["continue", "screenplay", "skills", "originals", "journey", "contact"],
  },
  {
    id: "client",
    name: "Founder / Client",
    tagline: "Shipped products, impact & contact first",
    glyph: "F",
    accentFrom: "#38BDF8",
    accentTo: "#1E3A5F",
    sectionOrder: ["originals", "screenplay", "continue", "journey", "skills", "contact"],
  },
  {
    id: "engineer",
    name: "Engineer",
    tagline: "Architecture, skill universe & systems first",
    glyph: "</>",
    accentFrom: "#4ADE80",
    accentTo: "#14532D",
    sectionOrder: ["skills", "originals", "screenplay", "journey", "continue", "contact"],
  },
  {
    id: "creator",
    name: "Creator",
    tagline: "AI video, SFX tools & 3D worlds first",
    glyph: "✦",
    accentFrom: "#FBBF24",
    accentTo: "#78350F",
    sectionOrder: ["originals", "journey", "continue", "skills", "screenplay", "contact"],
  },
];

export const CONTINUE_EPISODES: EpisodeCard[] = [
  {
    id: "ep-01",
    number: "EPISODE 01",
    title: "THE SCREENPLAY",
    subtitle: "Full track record • Resume & stats",
    targetSection: "screenplay",
    watermark: "CV",
    gradient: "from-violet-600/45 via-indigo-950/80 to-[#111118]",
    accent: "#8B5CF6",
    duration: "1 min read",
  },
  {
    id: "ep-02",
    number: "EPISODE 02",
    title: "MY ORIGINALS",
    subtitle: "4 Projects • Healthcare, Real-Time & AI/ML",
    targetSection: "originals",
    watermark: "★",
    gradient: "from-[#E50914]/55 via-rose-950/80 to-[#111118]",
    accent: "#E50914",
    duration: "4 Projects",
  },
  {
    id: "ep-03",
    number: "EPISODE 03",
    title: "SKILL UNIVERSE",
    subtitle: "3 Categories • Data Analytics, Web Development & Tools",
    targetSection: "skills",
    watermark: "{ }",
    gradient: "from-sky-500/45 via-slate-900/85 to-[#111118]",
    accent: "#38BDF8",
    duration: "Project Skills",
  },
  {
    id: "ep-04",
    number: "EPISODE 04",
    title: "THE JOURNEY",
    subtitle: "Education • Projects • Learning Journey",
    targetSection: "journey",
    watermark: "S05",
    gradient: "from-amber-500/45 via-stone-900/85 to-[#111118]",
    accent: "#F59E0B",
    duration: "3 Episodes",
  },
  {
    id: "ep-05",
    number: "EPISODE 05",
    title: "LET'S BUILD",
    subtitle: "Collaborate • Advisory & Products",
    targetSection: "contact",
    watermark: "→",
    gradient: "from-emerald-500/40 via-zinc-900/85 to-[#111118]",
    accent: "#10B981",
    duration: "Direct line",
  },
];

export const SCREENPLAY_DATA = {
  experience: [{
    role: "B.Tech CSE (AI & ML) Student",
    period: "Academic Project Work",
    bullets: [
      "Building practical projects across web development, backend APIs, and AI/ML-oriented applications.",
      "Working with React, Tailwind CSS, Node.js, Express.js, JavaScript, and file-based JSON persistence across project work.",
    ],
  }],
  originalsList: [
    { name: "Viksit Healthcare Technologies", stack: "React, Tailwind CSS, Node.js, Express.js, JSON", year: "2026" },
    { name: "Watch Together", stack: "Node.js, Express.js, Socket.IO, JavaScript, HTML, CSS", year: "2026" },
    { name: "Ayu-Net", stack: "HTML, CSS, JavaScript, Chart.js, Logistic Regression", year: "2026" },
    { name: "Movie Recommendation System", stack: "Python, Scikit-learn, ML, NLP, React, Flask", year: "2026" },
  ],
  highlights: [
    { title: "Full-Stack Development", detail: "Building responsive interfaces and backend APIs for practical web applications." },
    { title: "Healthcare Technology", detail: "Developing hospital workflows for appointments, queues, beds, blood bank, pharmacy, and ambulance booking." },
    { title: "Real-Time Collaboration", detail: "Developing a video collaboration experience using Socket.IO." },
    { title: "Data & Machine Learning", detail: "Building a movie recommendation platform using a 45K+ Kaggle dataset, ML similarity analysis, and NLP-based search support." },
  ],
  systemsLine: "React • Tailwind CSS • JavaScript • Node.js • Express.js • Socket.IO • Python • Scikit-learn • NLP • Flask • Chart.js • Machine Learning",
  stats: [{ value: "4", label: "PROJECTS" }, { value: "CSE", label: "AI & ML" }, { value: "WEB", label: "DEVELOPMENT" }],
};

export const SKILL_GENRES: SkillGenre[] = [
  {
    id: "data-analytics",
    label: "DATA ANALYTICS",
    subtitle: "Data insights & visualization",
    summary: "Analytics concepts and tools for exploring, preparing, and presenting data.",
    skills: [
      { code: "EX", name: "Microsoft Excel", proof: "Spreadsheet analysis and data handling — learning focus.", level: "Learning / Familiarity" },
      { code: "SQ", name: "SQL", proof: "Querying and working with structured data — learning focus.", level: "Learning / Familiarity" },
      { code: "PY", name: "Python", proof: "Python used in academic and machine-learning project work.", level: "Learning / Project Work" },
      { code: "PD", name: "Pandas", proof: "Python library for data manipulation — learning focus.", level: "Learning / Familiarity" },
      { code: "NP", name: "NumPy", proof: "Numerical computing with Python — learning focus.", level: "Learning / Familiarity" },
      { code: "BI", name: "Power BI", proof: "Business intelligence and reporting — learning focus.", level: "Learning / Familiarity" },
      { code: "ST", name: "Statistics", proof: "Statistical foundations for understanding data — learning focus.", level: "Learning" },
      { code: "ED", name: "Exploratory Data Analysis", proof: "Exploring datasets to identify patterns — learning focus.", level: "Learning" },
      { code: "CH", name: "Chart.js", proof: "Used for dashboard visualizations in the Ayu-Net project.", level: "Project Experience" },
    ],
  },
  {
    id: "web-development",
    label: "WEB DEVELOPMENT",
    subtitle: "Web interfaces & application development",
    summary: "Web technologies used across portfolio and academic application projects.",
    skills: [
      { code: "HT", name: "HTML & CSS", proof: "Used to build web interfaces.", level: "Project Experience" },
      { code: "JS", name: "JavaScript", proof: "Used across web application projects.", level: "Project Experience" },
      { code: "RE", name: "React.js", proof: "Used in Viksit Healthcare Technologies and portfolio work.", level: "Project Experience" },
      { code: "TW", name: "Tailwind CSS", proof: "Used for responsive UI styling.", level: "Project Experience" },
      { code: "ND", name: "Node.js", proof: "Backend runtime used in project work.", level: "Project Experience" },
      { code: "EX", name: "Express.js", proof: "Used to build backend APIs.", level: "Project Experience" },
      { code: "SO", name: "Socket.IO", proof: "Used in the Watch Together real-time collaboration project.", level: "Project Experience" },
    ],
  },
  {
    id: "other-tools",
    label: "OTHER TOOLS",
    subtitle: "Tools & platforms",
    summary: "Development environments, databases, and platforms used for learning and project work.",
    skills: [
      { code: "MY", name: "MySQL", proof: "Relational database platform — learning focus.", level: "Learning / Familiarity" },
      { code: "JN", name: "Jupyter Notebook", proof: "Notebook environment for Python practice — learning focus.", level: "Learning / Familiarity" },
      { code: "GC", name: "Google Colab", proof: "Cloud notebook environment for Python practice — learning focus.", level: "Learning / Familiarity" },
      { code: "VS", name: "VS Code", proof: "Used as the code editor for development work.", level: "Project Experience" },
      { code: "GT", name: "Git", proof: "Version control tool used with project repositories.", level: "Familiarity" },
      { code: "GH", name: "GitHub", proof: "Used to host and manage portfolio project code.", level: "Project Experience" },
    ],
  },
];

export const ORIGINALS: OriginalProject[] = [
  {
    id: "viksit-healthcare", title: "VIKSIT HEALTHCARE TECHNOLOGIES", tagline: "Hospital Management & Patient Assistance System",
    category: "HEALTHTECH · FULL-STACK WEB APP", year: "2026",
    description: "A hospital management platform covering patient registration, appointment booking, token generation, live queue, bed management, blood bank, pharmacy, ambulance booking requests, and hospital analytics.",
    highlights: ["Patient and hospital administration workflows with appointment booking and token generation", "Live queue, bed availability, blood bank, and pharmacy management modules", "Ambulance booking requests and hospital analytics dashboard", "React frontend with Node.js and Express backend using JSON-file persistence"],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "JSON"], liveUrl: "", githubUrl: "", theme: "crimson", artGlyph: "studio",
    metrics: [{ label: "Domain", value: "Healthcare" }, { label: "Frontend", value: "React" }, { label: "Backend", value: "Node.js" }],
  },
  {
    id: "watch-together", title: "WATCH TOGETHER", tagline: "Real-Time Video Collaboration Platform",
    category: "REAL-TIME · WEB DEVELOPMENT", year: "2026",
    description: "A real-time video collaboration project designed to let people watch and interact together online.",
    highlights: ["Real-time communication features built around Socket.IO", "Node.js and Express.js backend", "JavaScript, HTML, and CSS frontend"],
    stack: ["Node.js", "Express.js", "Socket.IO", "JavaScript", "HTML", "CSS"], liveUrl: "", githubUrl: "", theme: "cyan", artGlyph: "webgl",
    metrics: [{ label: "Category", value: "Real-Time" }, { label: "Backend", value: "Node.js" }, { label: "Core", value: "Socket.IO" }],
  },
  {
    id: "ayu-net", title: "AYU-NET", tagline: "AI Healthcare Risk Assessment Dashboard",
    category: "AI · HEALTHCARE · DATA VISUALIZATION", year: "2026",
    description: "A healthcare risk assessment dashboard project using Logistic Regression and interactive data visualizations.",
    highlights: ["Healthcare risk assessment concept using Logistic Regression", "Interactive dashboard charts with Chart.js", "Built with HTML, CSS, and JavaScript"],
    stack: ["HTML5", "CSS3", "JavaScript", "Chart.js", "Logistic Regression"], liveUrl: "", githubUrl: "", theme: "emerald", artGlyph: "ops",
    metrics: [{ label: "Domain", value: "Healthcare" }, { label: "Model", value: "Logistic Regression" }, { label: "Charts", value: "Chart.js" }],
  },
  {
    id: "movie-recommendation",
    title: "MOVIE RECOMMENDATION SYSTEM",
    tagline: "Discover movies similar to the ones you love",
    category: "MACHINE LEARNING · NLP · WEB APPLICATION",
    year: "2026",
    description: "An AI-based movie discovery platform built with Python, machine learning, NLP, React, and Flask. It uses a Kaggle movie dataset containing 45K+ movies and helps users find similar movies through similarity-based recommendations.",
    highlights: [
      "45K+ movie dataset sourced from Kaggle",
      "Machine-learning and NLP-based similarity recommendations",
      "Recommends 20+ similar movies with ratings",
      "Movie search with automatic spelling correction",
      "Movie detail pages with poster, overview, rating, and genres",
      "React and Tailwind CSS interface with a Flask and Python backend",
      "Auto-changing home banner and infinite scrolling",
      "Custom movie poster presentation/model",
    ],
    stack: ["Python", "Scikit-learn", "Machine Learning", "NLP", "React", "Tailwind CSS", "Flask"],
    liveUrl: "",
    githubUrl: "",
    theme: "violet",
    artGlyph: "crucible",
    metrics: [{ label: "Dataset", value: "45K+ Movies" }, { label: "Recommendations", value: "20+" }, { label: "Backend", value: "Flask" }],
  },
];

export const JOURNEY_SEASONS: JourneySeason[] = [
  { id: "s01", seasonCode: "SEASON 01", shortLabel: "The Foundation", title: "S01 · COMPUTER SCIENCE", period: "B.Tech · CSE (AI & ML)", synopsis: "Building a foundation in computer science, programming, and artificial intelligence.", episodes: [
    { code: "S01 · EPISODE 01", num: "E01", title: "PROGRAMMING FOUNDATIONS", year: "B.Tech", description: "Learning programming concepts and problem-solving through coursework and practice.", tags: ["Programming", "Problem Solving"], accent: "violet" },
    { code: "S01 · EPISODE 02", num: "E02", title: "WEB APPLICATIONS", year: "Projects", description: "Applying frontend and backend technologies to build practical web applications.", tags: ["React", "Node.js", "Express.js"], accent: "cyan" },
    { code: "S01 · EPISODE 03", num: "E03", title: "AI & MACHINE LEARNING", year: "Projects", description: "Exploring machine-learning concepts through healthcare and recommendation-system projects.", tags: ["AI", "Machine Learning", "Data"], accent: "crimson" },
  ]},
];
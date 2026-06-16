// ─────────────────────────────────────────────
// CMS-friendly content data
// Replace these values with real content or wire to a headless CMS.
// ─────────────────────────────────────────────

export const siteConfig = {
  name: "Dheeban Jayraj",
  title: "Dheeban Jayraj — Builder · Leader · Storyteller",
  description:
    "I build systems that help people make better decisions, work together effectively, and create meaningful impact.",
  url: "https://dheeban.com",
  email: "hello@dheeban.com",
  socials: {
    linkedin: "https://linkedin.com/in/dheeban",
    github: "https://github.com/Dheeban18",
    twitter: "https://twitter.com/dheeban",
  },
};

export const hero = {
  headline:
    "Building communities, shaping decisions, and telling stories that create impact.",
  subheadline:
    "I combine data, leadership, and storytelling to solve problems, develop people, and create meaningful change.",
  primaryCta: { label: "Explore My Work", href: "#pillars" },
  secondaryCta: { label: "Get In Touch", href: "#contact" },
};

export interface ImpactMetric {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export const impactMetrics: ImpactMetric[] = [
  { label: "Volunteers Mentored", value: 150, suffix: "+" },
  { label: "Leaders Trained", value: 60, suffix: "+" },
  { label: "Students Impacted", value: 2000, suffix: "+" },
  { label: "Funds Raised", value: 500, prefix: "$", suffix: "K+" },
  { label: "Events Organized", value: 40, suffix: "+" },
  { label: "Projects Delivered", value: 30, suffix: "+" },
  { label: "Dashboards Built", value: 25, suffix: "+" },
  { label: "Analytics Solutions", value: 20, suffix: "+" },
];

export interface Pillar {
  id: string;
  title: string;
  theme: string;
  narrative: string;
  icon: string;
  gradient: string;
  showcaseItems: string[];
  framework: string[];
}

export const pillars: Pillar[] = [
  {
    id: "storytelling",
    title: "Storytelling",
    theme: "Turning ideas into action through communication.",
    narrative:
      "Great ideas only create impact when people understand them, remember them, and act on them.",
    icon: "✦",
    gradient: "from-amber-500 to-orange-600",
    showcaseItems: [
      "Volunteer recruitment campaigns",
      "Crowdfunding campaigns",
      "Social media marketing",
      "Event branding",
      "Recruitment playbooks",
      "Leadership training decks",
      "Workshop content & presentations",
      "Articles and essays",
      "Visual storytelling",
      "Filmmaking projects",
    ],
    framework: ["Problem", "Message", "Execution", "Outcome"],
  },
  {
    id: "community",
    title: "Community Building",
    theme:
      "Creating environments where people feel connected, motivated, and empowered.",
    narrative:
      "Sustainable impact is created by communities, not individuals.",
    icon: "◈",
    gradient: "from-emerald-500 to-teal-600",
    showcaseItems: [
      "Volunteer engagement initiatives",
      "Retention programs",
      "Mentorship efforts",
      "Student development initiatives",
      "Science fairs",
      "Leadership events",
      "Community events",
      "Centre culture initiatives",
      "Volunteer activation systems",
    ],
    framework: ["Challenge", "Community Strategy", "Execution", "Impact"],
  },
  {
    id: "data",
    title: "Data-Driven Decision Making",
    theme: "Using evidence and analytics to solve problems and guide action.",
    narrative: "Better decisions come from better information.",
    icon: "◉",
    gradient: "from-blue-500 to-indigo-600",
    showcaseItems: [
      "Fraud analytics",
      "Predictive models",
      "Automation solutions",
      "Machine learning systems",
      "Business intelligence projects",
      "Recruitment dashboards",
      "Volunteer analytics",
      "Centre health dashboards",
      "Student progress tracking",
      "Operational reporting systems",
    ],
    framework: ["Problem", "Analysis", "Recommendation", "Impact"],
  },
  {
    id: "leadership",
    title: "Leadership",
    theme: "Helping people grow and enabling teams to succeed.",
    narrative:
      "Leadership is creating conditions where others can thrive.",
    icon: "◆",
    gradient: "from-violet-500 to-purple-600",
    showcaseItems: [
      "Team leadership",
      "Volunteer leadership",
      "Training programs",
      "Mentorship",
      "Stakeholder management",
      "Change initiatives",
      "Leadership development programs",
      "Systems and process creation",
    ],
    framework: ["Challenge", "Leadership Approach", "Execution", "Outcomes"],
  },
];

export interface CaseStudy {
  id: string;
  pillar: string;
  title: string;
  summary: string;
  context: string;
  challenge: string;
  approach: string;
  execution: string;
  results: string;
  keyLearnings: string;
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: "volunteer-recruitment",
    pillar: "storytelling",
    title: "Volunteer Recruitment System",
    summary:
      "Designed and executed a multi-channel recruitment campaign that tripled volunteer sign-ups in a single quarter.",
    context:
      "An NGO was struggling to attract and retain skilled volunteers for education programs across multiple centres.",
    challenge:
      "Low awareness, inconsistent messaging, and no structured recruitment funnel were limiting volunteer growth.",
    approach:
      "Built an end-to-end recruitment playbook combining social media storytelling, referral programs, and targeted outreach.",
    execution:
      "Launched a campaign featuring volunteer stories, impact metrics, and a streamlined application process. Created branded content for Instagram, LinkedIn, and university partnerships.",
    results:
      "3× increase in volunteer applications. 40% improvement in retention at the 6-month mark. Recruitment playbook adopted organization-wide.",
    keyLearnings:
      "Authenticity in storytelling matters more than polish. Volunteers join for the mission but stay for the community.",
    tags: ["Storytelling", "Community Building"],
  },
  {
    id: "leadership-program",
    pillar: "leadership",
    title: "Leadership Development Program",
    summary:
      "Created a structured leadership pipeline that developed 30+ emerging leaders within 18 months.",
    context:
      "A growing volunteer organization needed a scalable way to develop leadership capacity across centres.",
    challenge:
      "No formal training, inconsistent leadership quality, and high burnout among centre leads.",
    approach:
      "Designed a tiered leadership development program with mentorship, workshops, and progressive responsibility.",
    execution:
      "Ran monthly training sessions, paired emerging leaders with experienced mentors, and created evaluation frameworks. Built leadership playbooks for each role level.",
    results:
      "30+ leaders trained. Leadership satisfaction scores increased by 50%. Centre-level retention improved by 35%.",
    keyLearnings:
      "Leadership development must be systemic, not ad hoc. People grow fastest when given both support and real responsibility.",
    tags: ["Leadership", "Community Building"],
  },
  {
    id: "science-fair",
    pillar: "community",
    title: "Science Fair",
    summary:
      "Organized a regional science fair engaging 500+ students and 100+ volunteers in hands-on STEM exploration.",
    context:
      "Students in underserved communities had limited exposure to hands-on science experiences.",
    challenge:
      "Coordinating a large-scale event across multiple schools with limited budget and volunteer capacity.",
    approach:
      "Built a community-driven event model with school partnerships, corporate sponsors, and a volunteer management system.",
    execution:
      "Recruited and trained 100+ volunteers, secured sponsorship, designed interactive experiment stations, and managed logistics end-to-end.",
    results:
      "500+ students participated. 95% satisfaction rate. Event model replicated in 3 additional regions.",
    keyLearnings:
      "Scale comes from empowering local champions, not centralizing control.",
    tags: ["Community Building", "Leadership"],
  },
  {
    id: "fraud-analytics",
    pillar: "data",
    title: "Fraud Analytics Solution",
    summary:
      "Built a machine learning pipeline that detected fraudulent transactions with 94% precision, saving millions annually.",
    context:
      "A financial services company faced increasing fraud losses with rule-based detection missing sophisticated patterns.",
    challenge:
      "High false-positive rates burdened operations teams, while new fraud patterns evaded existing rules.",
    approach:
      "Developed an ensemble ML model combining anomaly detection, network analysis, and behavioral scoring.",
    execution:
      "Engineered 200+ features from transaction data, built and validated models against 18 months of labeled data, and deployed a real-time scoring API.",
    results:
      "94% precision, 89% recall. $2M+ in prevented fraud losses in the first year. 60% reduction in false positives.",
    keyLearnings:
      "The best fraud models combine statistical rigor with domain expertise. Explainability is as important as accuracy.",
    tags: ["Data-Driven Decision Making"],
  },
  {
    id: "crowdfunding",
    pillar: "storytelling",
    title: "Crowdfunding Campaign",
    summary:
      "Led a crowdfunding initiative that raised $50K+ for education programs through compelling digital storytelling.",
    context:
      "Annual fundraising was falling short of targets, relying primarily on traditional donor outreach.",
    challenge:
      "Limited brand awareness online and no existing crowdfunding infrastructure or donor community.",
    approach:
      "Crafted a narrative-driven campaign with impact stories, progress milestones, and social proof.",
    execution:
      "Produced video content, created a drip email campaign, activated social media ambassadors, and built a real-time donation tracker.",
    results:
      "$50K+ raised, surpassing the goal by 25%. Donor base expanded by 200+ new contributors.",
    keyLearnings:
      "Transparency and regular updates build donor trust. People give to stories, not organizations.",
    tags: ["Storytelling"],
  },
  {
    id: "community-building",
    pillar: "community",
    title: "Community Building Initiatives",
    summary:
      "Transformed volunteer engagement through systematic community-building, improving retention by 45%.",
    context:
      "Volunteer attrition was high due to lack of belonging and inconsistent engagement between events.",
    challenge:
      "Creating sustained connection among a geographically dispersed volunteer base with varied availability.",
    approach:
      "Implemented a community activation framework: regular touchpoints, recognition programs, peer mentoring, and social events.",
    execution:
      "Launched a buddy system for new volunteers, created monthly community calls, introduced a recognition program, and organized quarterly social events.",
    results:
      "45% improvement in 12-month retention. Volunteer satisfaction scores increased from 6.2 to 8.7 out of 10.",
    keyLearnings:
      "Community is built in the spaces between formal activities. Small, consistent touchpoints matter more than big events.",
    tags: ["Community Building"],
  },
];

export interface PhilosophyItem {
  title: string;
  belief: string;
}

export const philosophy: PhilosophyItem[] = [
  {
    title: "Leadership",
    belief:
      "The best leaders don't create followers — they create more leaders. I believe leadership is about building systems and cultures where people can discover their potential and take ownership.",
  },
  {
    title: "Learning",
    belief:
      "I treat every project as a learning experiment. The most valuable skill isn't knowing the answer — it's knowing how to find it, test it, and share it with others.",
  },
  {
    title: "Community",
    belief:
      "Individual brilliance fades. Communities endure. I invest in building environments where people feel they belong, because that's where sustainable impact begins.",
  },
  {
    title: "Data",
    belief:
      "Data without empathy is just numbers. I believe in using evidence to illuminate human stories, guide action, and hold ourselves accountable to the people we serve.",
  },
  {
    title: "Storytelling",
    belief:
      "Every project, every metric, every outcome is a story waiting to be told. The ability to translate complexity into clarity is the most underrated superpower in any field.",
  },
  {
    title: "Social Impact",
    belief:
      "Impact isn't what you do — it's what continues after you leave. I build systems, not dependencies. I develop people, not reliance. I create change that outlasts my involvement.",
  },
];

export interface FocusItem {
  title: string;
  description: string;
  status: "active" | "exploring" | "ongoing";
}

export const currentFocus: FocusItem[] = [
  {
    title: "AI for Social Impact",
    description:
      "Exploring how machine learning and LLMs can be applied to nonprofit operations, education delivery, and community engagement at scale.",
    status: "active",
  },
  {
    title: "Leadership Development",
    description:
      "Designing the next iteration of leadership training programs, incorporating peer learning and real-world project-based development.",
    status: "ongoing",
  },
  {
    title: "Community-Building Systems",
    description:
      "Building frameworks and tools that help organizations create, measure, and sustain healthy volunteer and member communities.",
    status: "active",
  },
  {
    title: "MBA Preparation",
    description:
      "Preparing for an MBA to deepen expertise in strategy, operations, and organizational leadership.",
    status: "exploring",
  },
  {
    title: "Learning Projects",
    description:
      "Continuous learning through side projects in data engineering, product thinking, and systems design.",
    status: "ongoing",
  },
];

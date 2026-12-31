/**
 * Single source of truth for the portfolio.
 * Both the main site (app/page.tsx) and the Paper Edition (app/paper/page.tsx) read from here,
 * so an edit in this file updates both. Statistics are derived, never typed by hand.
 */
import {
  Atom,
  BrainCircuit,
  Building2,
  Eye,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Medal,
  Mic,
  Network,
  Rocket,
  ShieldCheck,
  Sigma,
  Telescope,
  Trophy,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export const SITE_URL = "https://apurbo-kumar.vercel.app";

export const profile = {
  name: "Apurbo Kumar",
  title: "Civil Engineering | Data Science & Artificial Intelligence | Research | Mathematics",
  tagline: "Researcher • Engineer • Mentor",
  summary:
    "Undergraduate researcher exploring Artificial Intelligence, Machine Learning, Computer Vision, Reinforcement Learning and interdisciplinary engineering applications.",
  about: [
    "Apurbo Kumar is an undergraduate student of Civil Engineering at Bangladesh University of Engineering and Technology (BUET), concurrently pursuing undergraduate degrees in Data Science and Artificial Intelligence at the Indian Institute of Technology Guwahati and in Computer Science at the University of the People.",
    "He has participated in national and international academic, research and leadership activities and has experience in mathematics training, artificial intelligence research, organisational leadership and youth initiatives.",
    "He founded or helped develop initiatives including ML & AI Research Lab, Bangladesh and International Opportunity Desk. His research interests span artificial intelligence, machine learning, deep learning, computer vision, reinforcement learning, cybersecurity and interdisciplinary engineering applications.",
  ],
  email: "apurbokumar1355@gmail.com",
  emails: [
    { label: "Personal", address: "apurbokumar1355@gmail.com" },
    { label: "BUET", address: "2004017@ce.buet.ac.bd" },
    { label: "IIT Guwahati", address: "k.apurbo@op.iitg.ac.in" },
    { label: "UoPeople", address: "ApurboKumar@my.uopeople.edu" },
    { label: "Math Olympiad", address: "k.apurbo@matholympiad.org.bd" },
  ],
  location: "Bangladesh",
  base: "BUET, Dhaka",
  image: "/apurbo3.jpg",
  researchProfiles: [
    { label: "Google Scholar", display: "Citations profile", badge: "GS", color: "#4285F4", href: "https://scholar.google.com/citations?hl=en&user=guL2ByoAAAAJ" },
    { label: "ORCID", display: "0009-0008-9880-4360", badge: "iD", color: "#A6CE39", href: "https://orcid.org/0009-0008-9880-4360" },
    { label: "ResearchGate", display: "Apurbo-Kumar", badge: "RG", color: "#00CCBB", href: "https://www.researchgate.net/profile/Apurbo-Kumar" },
    { label: "SSRN", display: "Author ID 12133862", badge: "SS", color: "#4F86C6", href: "https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12133862" },
  ],
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/apurbo-kumar17" },
    { id: "github", label: "GitHub", href: "https://github.com/apurbo1355" },
    { id: "facebook", label: "Facebook", href: "https://facebook.com/apurbo.kumar.10844" },
    { id: "gmail", label: "Email", href: "mailto:apurbokumar1355@gmail.com" },
  ],
} as const;

export const education = [
  { id: "buet", mark: "BUET", logo: "/logos/buet.png", university: "Bangladesh University of Engineering and Technology (BUET)", degree: "B.Sc. in Civil Engineering", department: "Department of Civil Engineering" },
  { id: "iitg", mark: "IIT Guwahati", logo: "/logos/iitg.png", university: "Indian Institute of Technology Guwahati", degree: "B.Sc. in Data Science & Artificial Intelligence", department: "Data Science & Artificial Intelligence" },
  { id: "uopeople", mark: "UoPeople", logo: "/logos/uopeople.png", university: "University of the People", degree: "B.Sc. in Computer Science", department: "Computer Science" },
];

export type PublicationStatus = "Published" | "Under review";

export type Publication = {
  id: string;
  title: string;
  status: PublicationStatus;
  role: "Author" | "Co-author";
  summary: string;
  venue?: string;
  publisher?: string;
  link?: string;
  keywords: string[];
  thumbnail: string;
};

export const publications: Publication[] = [
  {
    id: "r2",
    title: "Physics-Constrained Monotonic Gradient Boosting with Earthquake-Held-Out Validation and Conformal Uncertainty for SPT-Based Liquefaction Assessment",
    status: "Published",
    role: "Author",
    summary:
      "Monotonic, physics-constrained gradient boosting for SPT-based liquefaction assessment, validated on held-out earthquakes and paired with conformal uncertainty estimates.",
    venue: "ICCE 2026, BUET — Book of Proceedings",
    link: "https://conf.ce.buet.ac.bd/ICCE2026_Book_of_Proceedings_v31.pdf",
    keywords: ["Machine Learning", "Earthquake", "Liquefaction", "Physics-Informed"],
    thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r1",
    title: "An Offline-First Raspberry Pi-based IoT Health Monitoring System for Low-Connectivity Environments with Realtime Dashboard",
    status: "Published",
    role: "Co-author",
    summary:
      "A resilient offline-first health monitoring system designed for low-connectivity environments, integrating Raspberry Pi, IoT sensors, edge processing and real-time dashboards.",
    venue: "ICCBI 2026 — Manipal Academy of Higher Education, Dubai",
    publisher: "IEEE",
    link: "https://ieeexplore.ieee.org/document/11619711",
    keywords: ["IoT", "Healthcare", "Embedded Systems", "Dashboard"],
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r6",
    title: "Auditing Source Leakage and Texture Shortcuts in AITEX: A Reproducible Group-Disjoint Protocol",
    status: "Under review",
    role: "Author",
    summary:
      "A reproducible group-disjoint evaluation protocol for the AITEX fabric-defect dataset that audits source leakage and texture shortcuts in reported model performance.",
    keywords: ["Computer Vision", "Reproducibility", "Shortcut Learning"],
    thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r3",
    title: "Mitigating Colour Calibration Patch Shortcuts in Dermoscopic Melanoma Classification with Balanced Empirical Risk Minimization",
    status: "Under review",
    role: "Co-author",
    summary: "Addressing shortcut learning in dermoscopic imaging through balanced empirical risk minimization and calibration-aware evaluation.",
    keywords: ["Computer Vision", "Medical AI", "Dermoscopy"],
    thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r4",
    title: "SoftCausalMask: An Interpretable Differentiable Soft-Masking Framework for Spurious Correlation Mitigation",
    status: "Under review",
    role: "Author",
    summary: "A differentiable soft-masking method to mitigate spurious correlations while preserving model interpretability and robustness.",
    keywords: ["Interpretability", "Causal Learning", "AI"],
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r5",
    title: "Quality-Gated Illumination Enhancement for Robust Diabetic Retinopathy Grading in Low-Resource Settings",
    status: "Under review",
    role: "Co-author",
    summary: "A quality-aware illumination enhancement approach designed to improve the robustness of diabetic retinopathy grading in low-resource clinical imaging settings.",
    keywords: ["Medical AI", "Computer Vision", "Diabetic Retinopathy"],
    thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
  },
];

export const researchDomains: { domain: string; icon: LucideIcon; areas: string[]; work: { label: string; href: string }[] }[] = [
  {
    domain: "Artificial Intelligence & Learning",
    icon: BrainCircuit,
    areas: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Reinforcement Learning", "Generative AI"],
    work: [
      { label: "SoftCausalMask", href: "#paper-r4" },
      { label: "Monotonic gradient boosting", href: "#paper-r2" },
    ],
  },
  {
    domain: "Computer Vision",
    icon: Eye,
    areas: ["Computer Vision", "Medical Imaging", "Shortcut Learning"],
    work: [
      { label: "Melanoma classification", href: "#paper-r3" },
      { label: "Retinopathy grading", href: "#paper-r5" },
      { label: "AITEX audit", href: "#paper-r6" },
    ],
  },
  {
    domain: "Data & Security",
    icon: ShieldCheck,
    areas: ["Data Analysis", "Cybersecurity", "IoT Systems"],
    work: [
      { label: "IoT health monitoring", href: "#paper-r1" },
      { label: "Cyber Diplomacy (UNODA)", href: "#courses" },
    ],
  },
  {
    domain: "Engineering",
    icon: Building2,
    areas: ["AI for Engineering", "Sustainable Engineering", "Environmental Engineering"],
    work: [{ label: "Liquefaction assessment", href: "#paper-r2" }],
  },
];

export const internationalCategories = ["Olympiad", "Training", "Leadership", "Research", "Awards"] as const;
export type InternationalCategory = (typeof internationalCategories)[number];

export const internationalActivities: {
  title: string;
  role: string;
  location: string;
  category: InternationalCategory;
  icon: LucideIcon;
  link?: string;
  linkLabel?: string;
  image?: string;
}[] = [
  { title: "International Mathematical Olympiad (IMO) 2026", role: "Deputy Leader, Team Bangladesh", location: "Shanghai, China", category: "Olympiad", icon: Trophy, link: "https://www.imo-official.org/results/team/year/2026/country/BGD/", linkLabel: "Official IMO results", image: "/international/imo01.jpg" },
  { title: "International Mathematics Summer Camp (IMSC) 2026", role: "Deputy Leader & Trainer", location: "Beijing, China", category: "Training", icon: GraduationCap, image: "/international/imsc01-banner.jpg" },
  { title: "4th KhIMIO 2026", role: "Country Coordinator", location: "Uzbekistan", category: "Leadership", icon: UsersRound, image: "/international/khimio.jpg" },
  { title: "NASA Space Apps Challenge 2026", role: "Global Nominee — Team Owner, AgniShikha", location: "International", category: "Awards", icon: Rocket, link: "https://www.spaceappschallenge.org/2026/find-a-team/agnishikha/", linkLabel: "Team page" },
  { title: "ISETS–ESCAP Youth Voice Competition 2026", role: "South Asian First Prize — Vangari AI", location: "South Asia", category: "Awards", icon: Trophy, link: "https://www.facebook.com/photo/?fbid=122120064512846222", linkLabel: "Announcement" },
  { title: "European Mathematical Cup (EMC) 2026", role: "Local Organiser & Problem Coordinator", location: "Dhaka, Bangladesh", category: "Olympiad", icon: Sigma, link: "https://emc.mnm.hr/local-organisers/this-year/", linkLabel: "EMC local organisers" },
  { title: "Recognition associated with Harvard University", role: "AI-Integrated Leader", location: "USA", category: "Research", icon: FlaskConical },
  { title: "Aspire Leaders Program", role: "Aspire Leader", location: "Remote", category: "Leadership", icon: UsersRound },
  { title: "International Academic Research Competition", role: "13th Place", location: "International", category: "Research", icon: FlaskConical },
  { title: "Physics Brawl", role: "97th Position among 500+ teams", location: "International", category: "Awards", icon: Trophy },
  { title: "International Data Science Olympiad", role: "Silver Medal", location: "Hong Kong", category: "Awards", icon: Medal },
  { title: "International Astronomy and Astrophysics Competition", role: "Silver Honour — Top 15%", location: "International", category: "Awards", icon: Telescope },
  { title: "International Youth Math Challenge", role: "Silver Honour — Top 15%", location: "International", category: "Awards", icon: Medal },
  { title: "iSmart Quiz", role: "Champion — Engineering Category", location: "Engineering Category", category: "Awards", icon: Trophy },
];

export const initiatives: { title: string; role: string; description: string; achievements: string[]; icon: LucideIcon }[] = [
  { title: "ML & AI Research Lab, Bangladesh", role: "Founder & Co-Director", description: "Research and training initiative focused on Machine Learning and Artificial Intelligence.", achievements: ["AI research training", "Student-led labs", "Collaborative workshops"], icon: BrainCircuit },
  { title: "International Opportunity Desk", role: "Founder", description: "Shares international academic, competition, leadership and research opportunities.", achievements: ["Opportunity dissemination", "Academic guidance", "Peer networking"], icon: Network },
];

export const outreach: { title: string; role: string; date: string; place: string; icon: LucideIcon; link: string }[] = [
  { title: "Workshop on Machine Learning & Artificial Intelligence", role: "Speaker — ML & AI Research Lab", date: "22 Apr 2026", place: "University of Chittagong", icon: Mic, link: "https://www.facebook.com/reel/1659217655223934/" },
  { title: "Joypurhat Science Olympiad 2026", role: "Convener", date: "2026", place: "Joypurhat, Bangladesh", icon: Atom, link: "https://www.facebook.com/share/r/1JcKaKuN1h/" },
  { title: "National Numbers Carnival 2025", role: "Organiser — BUET Brain Teaser Club", date: "27 Jun 2025", place: "BUET, Dhaka", icon: Sigma, link: "https://www.facebook.com/buetmathclub/videos/1541515873494184/" },
  { title: "Mathematics Training at Schools", role: "Mathematics Trainer", date: "Ongoing", place: "Glenrich International School, Uttara & others", icon: GraduationCap, link: "https://lnkd.in/p/gKgQ_7hK" },
  { title: "Eye Camp BUET 2025", role: "Volunteer — BUET Rover Scout Group", date: "Apr 2025", place: "BUET, Dhaka", icon: HeartHandshake, link: "https://www.facebook.com/buetroverscoutgroup/posts/pfbid025GGWmaeMmaYkfLHAg68daNh2RA6p7YzeJu2d3DExA4HByEYPF7seR6bcNJu6qKkMl" },
  { title: "Act4Food Campaign", role: "Campaigner — Bangladesh Youth Mock Parliament", date: "Jan 2024", place: "Rural food & health awareness", icon: Leaf, link: "https://www.facebook.com/share/p/1EQeEjot46/" },
];

export const committeeRoles: { title: string; org: string; link?: string; linkLabel?: string }[] = [
  { title: "Academic Coordinator (24th BdMO 2026 & 25th BdMO 2027) & Academic Sub-Committee Member", org: "Bangladesh Mathematical Olympiad", link: "https://matholympiad.org.bd/posts/ghg/%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%AD-%E0%A6%8F%E0%A6%B0-%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A6%95-%E0%A6%95%E0%A7%8B%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A6%BF%E0%A6%A8%E0%A7%87%E0%A6%9F%E0%A6%B0%E0%A6%A6%E0%A7%87%E0%A6%B0-%E0%A6%A8%E0%A6%BE%E0%A6%AE-%E0%A6%98%E0%A7%8B%E0%A6%B7%E0%A6%A3%E0%A6%BE", linkLabel: "2027 coordinator announcement" },
  { title: "President and Senior Rover Mate", org: "BUET Rover Scout Group", link: "https://www.facebook.com/buetroverscoutgroup/posts/pfbid0vhG19mSYMQeL6CU4HTZGmka3JLpHBBpWV43JwD9Wo89CqHpqFYE8MznGYJq4Eebyl", linkLabel: "Announcement post" },
  { title: "President", org: "BUET Brain Teaser Club (Math Club)", link: "https://www.facebook.com/photo.php?fbid=1272717844854347&set=a.549483223844483&type=3", linkLabel: "Announcement post" },
  { title: "Publication Secretary", org: "SBSC, BUET" },
];

export const courses = [
  { name: "Cyber Diplomacy", organization: "United Nations Office for Disarmament Affairs", short: "UNODA", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" },
  { name: "Graduate Certificate in Applied AI Fundamentals", organization: "WorldQuant University", short: "WorldQuant University", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80" },
];

export const skillGroups = [
  { title: "Programming & Tools", items: ["Python", "C", "C++", "MATLAB", "Kali Linux", "AutoCAD"] },
  { title: "AI / Research", items: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Computer Vision", "Reinforcement Learning", "Cybersecurity"] },
  { title: "Productivity", items: ["Microsoft PowerPoint", "Microsoft Word", "Microsoft Excel", "Canva", "OpenAI (ChatGPT)", "Anthropic (Claude)", "Google AI (Gemini)", "GitHub Copilot", "Perplexity", "Notion AI"] },
];

/** YouTube video IDs. The first one has a caption. */
export const videos: { id: string; title?: string }[] = [
  { id: "a_tghmMB_GI", title: "NASA Space Apps Challenge 2026 — AgniShikha demo (30 s)" },
  { id: "YXNLOH5ZLs0" },
  { id: "APad0lSW3qQ" },
  { id: "6AMIO_lpSz8" },
  { id: "4SZyjZziR8k" },
  { id: "SQXUGYtAOAM" },
  { id: "SoKqBuO20zU" },
  { id: "2QXa6HRRDBo" },
  { id: "QWZ8VpYzfWo" },
];

export const pressFeatures: { id: string; topic?: string; outlet: string; title: string; date: string; link: string }[] = [
  { id: "p8", topic: "IMO 2026", outlet: "The Business Standard", title: "How Bangladesh went from 3 points to 6 medals at International Math Olympiad", date: "2026", link: "https://www.tbsnews.net/features/panorama/how-bangladesh-went-3-points-6-medals-international-math-olympiad-1526201" },
  { id: "p1", topic: "IMO 2026", outlet: "Prothom Alo", title: "সাংহাইয়ে গণিতের বিশ্বমঞ্চে লাল-সবুজ", date: "Jul 2026", link: "https://www.prothomalo.com/bangladesh/06ufb67klf" },
  { id: "p10", topic: "IMO 2026", outlet: "Prothom Alo", title: "বাংলাদেশের একটি রৌপ্যপদক ও পাঁচটি ব্রোঞ্জপদক জয়", date: "Jul 2026", link: "https://www.prothomalo.com/bangladesh/jovlvj2l9e" },
  { id: "p9", topic: "IMO 2026", outlet: "Prothom Alo", title: "প্রথম দিন ৩টি মৌলিক সমস্যার সমাধান করতে দেওয়া হয় শিক্ষার্থীদের", date: "Jul 2026", link: "https://www.prothomalo.com/bangladesh/4zlte3tnrq" },
  { id: "p2", topic: "IMO 2026", outlet: "Prothom Alo", title: "'আরেক বিশ্বকাপে' অংশ নিতে বাংলাদেশ দল এখন চীনে", date: "Jun 2026", link: "https://www.prothomalo.com/lifestyle/w2j6qf2956" },
  { id: "p3", outlet: "Kalbela", title: "বুয়েটে শুরু হয়েছে ঢাকা জেলা রোভারের দিনব্যাপী ডে ক্যাম্প ২০২৬", date: "2026", link: "https://www.kalbela.com/corporate/314611" },
  { id: "p4", outlet: "Bhorer Dak", title: "বুয়েটে ঢাকা জেলা রোভারের স্কিলড বেইজড 'ডে ক্যাম্প ২০২৬' অনুষ্ঠিত", date: "Aug 2026", link: "https://www.dailybhorerdak.com/news/259206" },
  { id: "p11", outlet: "Samakal", title: "বিশ্বমঞ্চে বুয়েটের তিন উদ্ভাবক", date: "Dec 2025", link: "https://samakal.com/sahos/article/330410/বিশ্বমঞ্চে-বুয়েটের-তিন-উদ্ভাবক" },
  { id: "p12", outlet: "BD Today", title: "বিশ্বমঞ্চে বুয়েটের তিন উদ্ভাবক", date: "Dec 2025", link: "https://bdtoday.net/national/79280" },
  { id: "p6", outlet: "Prothom Alo", title: "শহরের কোন তিনটি সমস্যা সমাধানের পথ দেখিয়ে পুরস্কার জিতলেন বুয়েটের শিক্ষার্থীরা", date: "Nov 2025", link: "https://www.prothomalo.com/lifestyle/5ofzw6o97o" },
  { id: "p7", outlet: "Bangladesh Pratidin", title: "বুয়েটের অপূর্বের নেতৃত্বে 'নিউরাল নিনজাস' দলের আন্তর্জাতিক সাফল্য", date: "Nov 2025", link: "https://www.bd-pratidin.com/campus-online/2025/11/08/1177257" },
];

export const articles = [
  { id: "a1", outlet: "Bigganchinta", title: "এআই কি এখন গণিত অলিম্পিয়াডের প্রশ্ন সমাধান করতে পারে", date: "Aug 2026", link: "https://www.bigganchinta.com/technology/vww1t8fqn9" },
  { id: "a2", outlet: "Bigganchinta", title: "গণিতের পরীক্ষক যখন কম্পিউটার", date: "Aug 2026", link: "https://www.bigganchinta.com/math/8qg6zy1mho" },
];

/**
 * Daily Log — add one object per activity. Newest entries can go anywhere; the site sorts by date.
 *
 *   {
 *     date: "2027-01-01",                 // YYYY-MM-DD (required)
 *     title: "What you did",              // required
 *     note: "One or two sentences.",      // optional
 *     tags: ["Research", "Training"],     // optional, used for the filter chips
 *     link: "https://…",                  // optional
 *     linkLabel: "Post",                  // optional, defaults to "Details"
 *     image: "/log/2027-01-01.jpg",       // optional, put the file in public/log/
 *   },
 *
 * The section and its menu item stay hidden on the live site until the first entry is added.
 */
export type LogEntry = {
  date: string;
  title: string;
  note?: string;
  tags?: string[];
  link?: string;
  linkLabel?: string;
  image?: string;
};

export const dailyLog: LogEntry[] = [
  {
    date: "2026-12-18",
    title: "Bangladesh Mathematical Olympiad 2027 — Selection Round completed",
    note: "Supervised the entire selection round with the team and seniors, ensuring its smooth completion. Next: Regional Olympiads → National Olympiad → Training Camps → IMO 2027.",
    tags: ["Olympiad"],
    link: "https://www.facebook.com/apurbo.kumar.10844/posts/pfbid0PDV5RZnKsRgbioqrqQjjc9N2xh86FgqFNYX27MuT8TMb3j2gbfK1ej8qoP4t1oSRl",
    linkLabel: "Facebook post",
  },
];

/** Daily Log entries, newest first. */
export const sortedLog = [...dailyLog].sort((a, b) => b.date.localeCompare(a.date));

/** Every number shown on the site is computed here from the lists above. */
export const stats = {
  published: publications.filter((p) => p.status === "Published").length,
  underReview: publications.filter((p) => p.status === "Under review").length,
  firstAuthor: publications.filter((p) => p.role === "Author").length,
  international: internationalActivities.length,
  awards: internationalActivities.filter((a) => a.category === "Awards").length,
  initiatives: initiatives.length,
  degrees: education.length,
  press: pressFeatures.length,
  articles: articles.length,
  videos: videos.length,
  outreach: outreach.length,
  logEntries: dailyLog.length,
};

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** "two", "four" … for prose; falls back to digits above ten. */
export const inWords = (n: number) => NUMBER_WORDS[n] ?? String(n);

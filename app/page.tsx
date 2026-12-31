"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Atom,
  CalendarDays,
  HeartHandshake,
  Mic,
  Rocket,
  Binary,
  BrainCircuit,
  Building2,
  Check,
  ChevronRight,
  Code2,
  Cpu,
  Eye,
  ExternalLink,
  FileText,
  FlaskConical,
  GraduationCap,
  Leaf,
  Mail,
  Medal,
  MapPin,
  Menu,
  Network,
  Newspaper,
  PenLine,
  Search,
  ShieldCheck,
  Sigma,
  Sparkles,
  Telescope,
  Trophy,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import FocusMap from "./FocusMap";
import HeroBackdrop from "./HeroBackdrop";
import PipelineBackdrop from "./PipelineBackdrop";

function BrandIcon({ path, size = 18, color }: { path: string; size?: number; strokeWidth?: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const FacebookIcon = (props: { size?: number; strokeWidth?: number }) => (
  <BrandIcon
    {...props}
    color="#1877F2"
    path="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
  />
);

const LinkedinIcon = (props: { size?: number; strokeWidth?: number }) => (
  <BrandIcon
    {...props}
    color="#0A66C2"
    path="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
  />
);

const GithubIcon = (props: { size?: number; strokeWidth?: number }) => (
  <BrandIcon
    {...props}
    color="#E6EDF3"
    path="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
  />
);

const GmailIcon = (props: { size?: number; strokeWidth?: number }) => (
  <BrandIcon
    {...props}
    color="#EA4335"
    path="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.588.328-1.02.822-1.298l.001-.001a1.68 1.68 0 0 1 1.6.14L12 9.977l9.577-5.68a1.634 1.634 0 0 1 1.601-.14c.494.278.822.71.822 1.3z"
  />
);

const profile = {
  name: "Apurbo Kumar",
  title: "Civil Engineering | Data Science & Artificial Intelligence | Research | Mathematics",
  summary:
    "Undergraduate researcher exploring Artificial Intelligence, Machine Learning, Computer Vision, Reinforcement Learning and interdisciplinary engineering applications.",
  email: "apurbokumar1355@gmail.com",
  emails: [
    { label: "Personal", address: "apurbokumar1355@gmail.com" },
    { label: "BUET", address: "2004017@ce.buet.ac.bd" },
    { label: "IIT Guwahati", address: "k.apurbo@op.iitg.ac.in" },
    { label: "UoPeople", address: "ApurboKumar@my.uopeople.edu" },
    { label: "Math Olympiad", address: "k.apurbo@matholympiad.org.bd" },
  ],
  location: "Bangladesh",
  image: "/apurbo-kumar.jpg",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/apurbo-kumar17", icon: LinkedinIcon },
    { label: "GitHub", href: "https://github.com/apurbo1355", icon: GithubIcon },
    { label: "Facebook", href: "https://facebook.com/apurbo.kumar.10844", icon: FacebookIcon },
    { label: "Gmail", href: "mailto:apurbokumar1355@gmail.com", icon: GmailIcon },
  ],
};

const education = [
  {
    id: "buet",
    mark: "BUET",
    logo: "/logos/buet.png",
    university: "Bangladesh University of Engineering and Technology (BUET)",
    degree: "B.Sc. in Civil Engineering",
  },
  {
    id: "iitg",
    mark: "IIT",
    logo: "/logos/iitg.png",
    university: "Indian Institute of Technology Guwahati",
    degree: "B.Sc. in Data Science & Artificial Intelligence",
  },
  {
    id: "uopeople",
    mark: "UoPeople",
    logo: "/logos/uopeople.png",
    university: "University of the People",
    degree: "B.Sc. in Computer Science",
  },
];

const researchItems = [
  {
    id: "r2",
    title:
      "Physics-Constrained Monotonic Gradient Boosting with Earthquake-Held-Out Validation and Conformal Uncertainty for SPT-Based Liquefaction Assessment",
    status: "Published",
    category: "Published",
    authors: "Apurbo Kumar — Author",
    abstract:
      "A physics-informed dual-stream transformer framework that integrates causal disentanglement, domain generalization, and conformal risk calibration for robust geotechnical assessment.",
    venue: "ICCE 2026, BUET — Book of Proceedings",
    link: "https://conf.ce.buet.ac.bd/ICCE2026_Book_of_Proceedings_v31.pdf",
    keywords: ["AI", "Earthquake", "Liquefaction", "Physics-Informed"],
    thumbnail:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r1",
    title:
      "An Offline-First Raspberry Pi-based IoT Health Monitoring System for Low-Connectivity Environments with Realtime Dashboard",
    status: "Published",
    category: "Published",
    authors: "Apurbo Kumar — Co-author",
    abstract:
      "A resilient offline-first health monitoring system designed for low-connectivity environments, integrating Raspberry Pi, IoT sensors, edge processing, and real-time dashboards.",
    venue: "ICCBI 2026 — Manipal Academy of Higher Education, Dubai",
    keywords: ["IoT", "Healthcare", "Embedded Systems", "Dashboard"],
    link: "https://ieeexplore.ieee.org/document/11619711/figures?fbclid=IwdGRleAT4BRxwZG9mBWV4dG4DYWVtAjExAHNydGMGYXBwX2lkCjY2Mjg1NjgzNzkAAR4Ryi65-unOjXexzYzaYxSfOv7oaAwbRLVy247qSX_pRlhou7OtqRKTxo_EDw_aem_vB6pM7sNfhpCbQYVk6HYnA#figures",
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r6",
    title: "Auditing Source Leakage and Texture Shortcuts in AITEX: A Reproducible Group-Disjoint Protocol",
    status: "Submitted",
    category: "Submitted",
    authors: "Apurbo Kumar — Author",
    abstract:
      "A reproducible group-disjoint evaluation protocol for the AITEX fabric-defect dataset that audits source leakage and texture shortcuts in reported model performance.",
    venue: "Under review",
    keywords: ["Computer Vision", "Reproducibility", "Shortcut Learning"],
    thumbnail:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r3",
    title:
      "Mitigating Colour Calibration Patch Shortcuts in Dermoscopic Melanoma Classification with Balanced Empirical Risk Minimization",
    status: "Submitted",
    category: "Submitted",
    authors: "Apurbo Kumar — Co-author",
    abstract:
      "Addressing shortcut learning in dermoscopic imaging through balanced empirical risk minimization and calibration-aware evaluation.",
    venue: "Under review",
    keywords: ["Computer Vision", "Medical AI", "Dermoscopy"],
    thumbnail:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r4",
    title:
      "SoftCausalMask: An Interpretable Differentiable Soft-Masking Framework for Spurious Correlation Mitigation",
    status: "Submitted",
    category: "Submitted",
    authors: "Apurbo Kumar — Author",
    abstract:
      "A differentiable soft-masking method to mitigate spurious correlations while preserving model interpretability and robustness.",
    venue: "Under review",
    keywords: ["Interpretability", "Causal Learning", "AI"],
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "r5",
    title: "Quality-Gated Illumination Enhancement for Robust Diabetic Retinopathy Grading in Low-Resource Settings",
    status: "Submitted",
    category: "Submitted",
    authors: "Apurbo Kumar — Co-author",
    abstract:
      "A quality-aware illumination enhancement approach designed to improve the robustness of diabetic retinopathy grading in low-resource clinical imaging settings.",
    venue: "Under review",
    keywords: ["Medical AI", "Computer Vision", "Diabetic Retinopathy"],
    thumbnail:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
  },
];

const researchDomains = [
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


const internationalActivities = [
  { title: "International Mathematical Olympiad (IMO) 2026", role: "Deputy Leader", location: "Shanghai, China", category: "Olympiad", link: "https://www.imo-official.org/results/team/year/2026/country/BGD/", linkLabel: "Official IMO results", icon: Trophy, color: "from-indigo-400 to-violet-500", image: "/international/imo01.jpg" },
  { title: "International Mathematics Summer Camp (IMSC) 2026", role: "Deputy Leader & Trainer", location: "Beijing, China", category: "Training", icon: GraduationCap, color: "from-cyan-400 to-blue-500", image: "/international/imsc01-banner.jpg" },
  { title: "4th KhIMIO 2026", role: "Country Coordinator", location: "Uzbekistan", category: "Leadership", icon: UsersRound, color: "from-blue-400 to-indigo-500", image: "/international/khimio.jpg" },
  { title: "NASA Space Apps Challenge 2026", role: "Global Nominee — Team Owner, AgniShikha", location: "International", category: "Awards", icon: Rocket, color: "from-blue-400 to-indigo-500", link: "https://www.spaceappschallenge.org/2026/find-a-team/agnishikha/", linkLabel: "Team page" },
  { title: "ISETS–ESCAP Youth Voice Competition 2026", role: "South Asian First Prize — Vangari AI", location: "South Asia", category: "Awards", icon: Trophy, color: "from-cyan-400 to-blue-500", link: "https://www.facebook.com/photo/?fbid=122120064512846222", linkLabel: "Announcement" },
  { title: "European Mathematical Cup (EMC) 2026", role: "Local Organiser & Problem Coordinator", location: "Dhaka, Bangladesh", category: "Olympiad", icon: Sigma, color: "from-indigo-400 to-violet-500", link: "https://emc.mnm.hr/local-organisers/this-year/", linkLabel: "EMC local organisers" },
  { title: "Recognition associated with Harvard University", role: "AI-Integrated Leader", location: "USA", category: "Research", icon: FlaskConical, color: "from-indigo-400 to-violet-500" },
  { title: "Aspire Leaders Program", role: "Aspire Leader", location: "Remote", category: "Leadership", icon: UsersRound, color: "from-cyan-400 to-blue-500" },
  { title: "International Academic Research Competition", role: "13th Place", location: "International", category: "Research", icon: FlaskConical, color: "from-indigo-400 to-violet-500" },
  { title: "Physics Brawl", role: "97th Position among 500+ teams", location: "International", category: "Awards", icon: Trophy, color: "from-cyan-400 to-blue-500" },
  { title: "International Data Science Olympiad", role: "Silver Medal", location: "Hong Kong", category: "Awards", icon: Medal, color: "from-blue-400 to-indigo-500" },
  { title: "International Astronomy and Astrophysics Competition", role: "Silver Honour — Top 15%", location: "International", category: "Awards", icon: Telescope, color: "from-indigo-400 to-violet-500" },
  { title: "International Youth Math Challenge", role: "Silver Honour — Top 15%", location: "International", category: "Awards", icon: Medal, color: "from-cyan-400 to-blue-500" },
  { title: "iSmart Quiz", role: "Champion — Engineering Category", location: "Engineering Category", category: "Awards", icon: Trophy, color: "from-blue-400 to-indigo-500" },
];

const initiatives = [
  {
    title: "ML & AI Research Lab, Bangladesh",
    role: "Founder & Co-Director",
    description: "Research and training initiative focused on Machine Learning and Artificial Intelligence.",
    achievements: ["AI research training", "Student-led labs", "Collaborative workshops"],
    icon: BrainCircuit,
    color: "from-indigo-400 to-violet-500",
  },
  {
    title: "International Opportunity Desk",
    role: "Founder",
    description: "Shares international academic, competition, leadership and research opportunities.",
    achievements: ["Opportunity dissemination", "Academic guidance", "Peer networking"],
    icon: Network,
    color: "from-cyan-400 to-blue-500",
  },
];

const outreach = [
  { title: "Workshop on Machine Learning & Artificial Intelligence", role: "Speaker — ML & AI Research Lab", date: "22 Apr 2026", place: "University of Chittagong", icon: Mic, link: "https://www.facebook.com/reel/1659217655223934/" },
  { title: "Joypurhat Science Olympiad 2026", role: "Convener", date: "2026", place: "Joypurhat, Bangladesh", icon: Atom, link: "https://www.facebook.com/share/r/1JcKaKuN1h/" },
  { title: "National Numbers Carnival 2025", role: "Organiser — BUET Brain Teaser Club", date: "27 Jun 2025", place: "BUET, Dhaka", icon: Sigma, link: "https://www.facebook.com/buetmathclub/videos/1541515873494184/" },
  { title: "Mathematics Training at Schools", role: "Mathematics Trainer", date: "Ongoing", place: "Glenrich International School, Uttara & others", icon: GraduationCap, link: "https://lnkd.in/p/gKgQ_7hK" },
  { title: "Eye Camp BUET 2025", role: "Volunteer — BUET Rover Scout Group", date: "Apr 2025", place: "BUET, Dhaka", icon: HeartHandshake, link: "https://www.facebook.com/buetroverscoutgroup/posts/pfbid025GGWmaeMmaYkfLHAg68daNh2RA6p7YzeJu2d3DExA4HByEYPF7seR6bcNJu6qKkMl" },
  { title: "Act4Food Campaign", role: "Campaigner — Bangladesh Youth Mock Parliament", date: "Jan 2024", place: "Rural food & health awareness", icon: Leaf, link: "https://www.facebook.com/share/p/1EQeEjot46/" },
];

const committeeRoles = [
  { title: "Academic Coordinator (24th BdMO 2026 & 25th BdMO 2027) & Academic Sub-Committee Member", org: "Bangladesh Mathematical Olympiad", link: "https://matholympiad.org.bd/posts/ghg/%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A7%AD-%E0%A6%8F%E0%A6%B0-%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A6%95-%E0%A6%95%E0%A7%8B%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A6%BF%E0%A6%A8%E0%A7%87%E0%A6%9F%E0%A6%B0%E0%A6%A6%E0%A7%87%E0%A6%B0-%E0%A6%A8%E0%A6%BE%E0%A6%AE-%E0%A6%98%E0%A7%8B%E0%A6%B7%E0%A6%A3%E0%A6%BE", linkLabel: "2027 coordinator announcement" },
  { title: "President and Senior Rover Mate", org: "BUET Rover Scout Group", link: "https://www.facebook.com/buetroverscoutgroup/posts/pfbid0vhG19mSYMQeL6CU4HTZGmka3JLpHBBpWV43JwD9Wo89CqHpqFYE8MznGYJq4Eebyl", linkLabel: "Announcement post" },
  { title: "President", org: "BUET Brain Teaser Club (Math Club)", link: "https://www.facebook.com/photo.php?fbid=1272717844854347&set=a.549483223844483&type=3", linkLabel: "Announcement post" },
  { title: "Publication Secretary", org: "SBSC, BUET" },
];

const courses = [
  { name: "Cyber Diplomacy", organization: "United Nations Office for Disarmament Affairs", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" },
  { name: "Graduate Certificate in Applied AI Fundamentals", organization: "WorldQuant University", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80" },
];

const skillGroups = [
  { title: "Programming & Tools", accent: "from-blue-400 to-indigo-500", items: ["Python", "C", "C++", "MATLAB", "Kali Linux", "AutoCAD"] },
  { title: "AI / Research", accent: "from-indigo-400 to-violet-500", items: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Computer Vision", "Reinforcement Learning", "Cybersecurity"] },
  { title: "Productivity", accent: "from-cyan-400 to-blue-500", items: ["Microsoft PowerPoint", "Microsoft Word", "Microsoft Excel", "Canva", "OpenAI (ChatGPT)", "Anthropic (Claude)", "Google AI (Gemini)", "GitHub Copilot", "Perplexity", "Notion AI"] },
];

const mediaItems = [
  { id: "nasa1", videoUrl: "https://www.youtube.com/embed/a_tghmMB_GI", title: "NASA Space Apps Challenge 2026 — AgniShikha demo (30 s)" },
  { id: "m0", videoUrl: "https://www.youtube.com/embed/YXNLOH5ZLs0" },
  { id: "m1", videoUrl: "https://www.youtube.com/embed/APad0lSW3qQ" },
  { id: "m2", videoUrl: "https://www.youtube.com/embed/6AMIO_lpSz8" },
  { id: "m3", videoUrl: "https://www.youtube.com/embed/4SZyjZziR8k" },
  { id: "m4", videoUrl: "https://www.youtube.com/embed/SQXUGYtAOAM" },
  { id: "m5", videoUrl: "https://www.youtube.com/embed/SoKqBuO20zU" },
  { id: "m6", videoUrl: "https://www.youtube.com/embed/2QXa6HRRDBo" },
  { id: "m7", videoUrl: "https://www.youtube.com/embed/QWZ8VpYzfWo" },
];

const pressFeatures = [
  { id: "p8", outlet: "The Business Standard", title: "How Bangladesh went from 3 points to 6 medals at International Math Olympiad", date: "2026", link: "https://www.tbsnews.net/features/panorama/how-bangladesh-went-3-points-6-medals-international-math-olympiad-1526201" },
  { id: "p1", outlet: "Prothom Alo", title: "সাংহাইয়ে গণিতের বিশ্বমঞ্চে লাল-সবুজ", date: "Jul 2026", link: "https://www.prothomalo.com/bangladesh/06ufb67klf" },
  { id: "p10", outlet: "Prothom Alo", title: "বাংলাদেশের একটি রৌপ্যপদক ও পাঁচটি ব্রোঞ্জপদক জয়", date: "Jul 2026", link: "https://www.prothomalo.com/bangladesh/jovlvj2l9e" },
  { id: "p9", outlet: "Prothom Alo", title: "প্রথম দিন ৩টি মৌলিক সমস্যার সমাধান করতে দেওয়া হয় শিক্ষার্থীদের", date: "Jul 2026", link: "https://www.prothomalo.com/bangladesh/4zlte3tnrq" },
  { id: "p2", outlet: "Prothom Alo", title: "'আরেক বিশ্বকাপে' অংশ নিতে বাংলাদেশ দল এখন চীনে", date: "Jun 2026", link: "https://www.prothomalo.com/lifestyle/w2j6qf2956" },
  { id: "p3", outlet: "Kalbela", title: "বুয়েটে শুরু হয়েছে ঢাকা জেলা রোভারের দিনব্যাপী ডে ক্যাম্প ২০২৬", date: "2026", link: "https://www.kalbela.com/corporate/314611" },
  { id: "p4", outlet: "Bhorer Dak", title: "বুয়েটে ঢাকা জেলা রোভারের স্কিলড বেইজড 'ডে ক্যাম্প ২০২৬' অনুষ্ঠিত", date: "Aug 2026", link: "https://www.dailybhorerdak.com/news/259206" },
  { id: "p11", outlet: "Samakal", title: "বিশ্বমঞ্চে বুয়েটের তিন উদ্ভাবক", date: "Dec 2025", link: "https://samakal.com/sahos/article/330410/বিশ্বমঞ্চে-বুয়েটের-তিন-উদ্ভাবক" },
  { id: "p12", outlet: "BD Today", title: "বিশ্বমঞ্চে বুয়েটের তিন উদ্ভাবক", date: "Dec 2025", link: "https://bdtoday.net/national/79280" },
  { id: "p6", outlet: "Prothom Alo", title: "শহরের কোন তিনটি সমস্যা সমাধানের পথ দেখিয়ে পুরস্কার জিতলেন বুয়েটের শিক্ষার্থীরা", date: "Nov 2025", link: "https://www.prothomalo.com/lifestyle/5ofzw6o97o" },
  { id: "p7", outlet: "Bangladesh Pratidin", title: "বুয়েটের অপূর্বের নেতৃত্বে 'নিউরাল নিনজাস' দলের আন্তর্জাতিক সাফল্য", date: "Nov 2025", link: "https://www.bd-pratidin.com/campus-online/2025/11/08/1177257" },
];

const articles = [
  { id: "a1", outlet: "Bigganchinta", title: "এআই কি এখন গণিত অলিম্পিয়াডের প্রশ্ন সমাধান করতে পারে", date: "Aug 2026", link: "https://www.bigganchinta.com/technology/vww1t8fqn9" },
  { id: "a2", outlet: "Bigganchinta", title: "গণিতের পরীক্ষক যখন কম্পিউটার", date: "Aug 2026", link: "https://www.bigganchinta.com/math/8qg6zy1mho" },
];

const navItems = ["Home", "About", "Education", "Research", "International", "Leadership", "Courses", "Skills", "Media", "Press", "Articles", "Contact"];

const orbitSymbols = [BrainCircuit, Sigma, Cpu, Binary, Network, Atom];

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setContactStatus("error");
      console.error("Missing EmailJS environment variables. Check .env.local.");
      return;
    }

    setContactStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, event.currentTarget, { publicKey });
      setContactStatus("sent");
      event.currentTarget.reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setContactStatus("error");
    }
  };

  return (
    <>
      <main className="relative isolate min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <PipelineBackdrop />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/90 text-white backdrop-blur-md">
        <div className="section-shell flex items-center justify-between py-3 md:py-4">
          <Link href="#home" className="text-lg font-bold tracking-tight text-white">Apurbo<span className="text-cyan-300"> Kumar</span></Link>
          <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={item === "Home" ? "#home" : `#${item.toLowerCase()}`} className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-cyan-300">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/paper" className="hidden items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/20 sm:inline-flex lg:hidden 2xl:inline-flex">
              <FileText size={14} /> Paper edition
            </Link>
            <button type="button" aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)} className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 transition-colors duration-200 hover:bg-white/10 lg:hidden">
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <nav className={`${isMenuOpen ? "grid" : "hidden"} border-t border-white/10 px-4 py-3 lg:hidden`}>
          <div className="section-shell grid gap-1 sm:grid-cols-2">
            {navItems.map((item) => (
              <a key={item} href={item === "Home" ? "#home" : `#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-white/5 hover:text-cyan-300">
                {item}
              </a>
            ))}
            <Link href="/paper" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-cyan-300 transition-colors duration-200 hover:bg-white/5">
              <FileText size={16} /> Paper edition
            </Link>
          </div>
        </nav>
      </header>

      <section id="home" className="relative overflow-hidden">
      <HeroBackdrop />
      <div className="section-shell relative z-10 grid gap-10 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300">
            <Sparkles size={14} /> Researcher • Engineer • Mentor
          </div>
          <h1 className="animate-text-reveal text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-6xl">Apurbo Kumar</h1>
          <div className="animate-text-reveal animate-text-delay-1 mt-4 text-xl font-medium text-slate-700 dark:text-slate-200">
            <span className="gradient-text">{profile.title}</span>
          </div>
          <RotatingFocus />
          <p className="animate-text-reveal animate-text-delay-3 mt-6 max-w-xl text-lg leading-8 text-slate-700 dark:text-slate-300">{profile.summary}</p>
          <div className="animate-text-reveal animate-text-delay-4 mt-8 flex flex-wrap gap-3">
            <a href="#research" className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-500 via-blue-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/30 active:scale-95 active:translate-y-0">View Research <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></a>
            <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/70 px-5 py-3 text-sm font-semibold text-slate-200 shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-slate-900 hover:text-white active:scale-95 active:translate-y-0">Explore Portfolio <Telescope size={16} /></a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/70 px-5 py-3 text-sm font-semibold text-slate-200 shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-slate-900 hover:text-white active:scale-95 active:translate-y-0">Contact Me <Mail size={16} /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="hero-photo relative mx-auto h-64 w-64 sm:h-80 sm:w-80 lg:mr-0 lg:ml-auto xl:h-[22rem] xl:w-[22rem]">
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-cyan-400/70 via-blue-500/30 to-indigo-500/70 p-[2px]">
            <div className="h-full w-full rounded-full bg-[#081426]" />
          </div>
          <div className="absolute inset-2.5 overflow-hidden rounded-full ring-1 ring-white/10">
            <img src={profile.image} alt={profile.name} className="animate-photo h-full w-full object-cover" />
          </div>
          <div className="orbit-ring pointer-events-none absolute inset-0">
            {orbitSymbols.map((Icon, index) => (
              <div key={index} className="orbit-item" style={{ "--orbit-angle": `${(360 / orbitSymbols.length) * index}deg` } as React.CSSProperties}>
                <div className="orbit-icon">
                  <Icon size={18} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <FocusMap />
      </section>

      <section id="about" className="section-shell py-14 md:py-20">
        <SectionHeading title="Professional Summary" icon={<Sparkles size={18} />} />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="glass relative overflow-hidden rounded-[2rem] p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
                Apurbo Kumar is an undergraduate student of Civil Engineering at Bangladesh University of Engineering and Technology (BUET), concurrently pursuing another undergraduate degree in Data Science and Artificial Intelligence at the Indian Institute of Technology Guwahati.
              </p>
              <p className="mt-6 text-base leading-7 text-slate-700 dark:text-slate-300">
                He has participated in national and international academic, research and leadership activities and has experience in mathematics training, artificial intelligence research, organisational leadership and youth initiatives.
              </p>
              <p className="mt-6 text-base leading-7 text-slate-700 dark:text-slate-300">
                He founded or helped develop initiatives including ML & AI Research Lab, Bangladesh and International Opportunity Desk. His research interests span artificial intelligence, machine learning, deep learning, computer vision, reinforcement learning, cybersecurity and interdisciplinary engineering applications.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { label: "Research interests", value: "AI • ML • CV • RL", accent: "from-cyan-400 to-blue-500" },
                { label: "Leadership", value: "Founder-led initiatives", accent: "from-blue-400 to-indigo-500" },
                { label: "International", value: "Global academic exposure", accent: "from-indigo-400 to-violet-500" },
                { label: "Focus", value: "Engineering + AI", accent: "from-cyan-400 to-indigo-500" },
              ].map((item) => (
                <div key={item.label} className="wc-card group relative overflow-hidden rounded-2xl border border-white/20 bg-slate-950/75 p-5 shadow-lg shadow-slate-950/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className={`absolute inset-y-0 left-0 w-1 bg-linear-to-b ${item.accent}`} />
                  <div className="pl-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300">{item.label}</div>
                  <div className="mt-3 pl-2 text-lg font-bold text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="education" className="section-shell py-14 md:py-20">
        <SectionHeading title="Education" icon={<GraduationCap size={18} />} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {education.map((item, index) => (
            <motion.article key={item.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ y: -6 }} className="glass group relative flex flex-col overflow-hidden rounded-[2rem] border-white/10 bg-slate-950/70 p-7 shadow-xl shadow-slate-950/10">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl transition duration-500 group-hover:bg-violet-400/20" />
              <div className="mb-6 flex items-center gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2 ring-1 ring-white/10">
                  <Image src={item.logo} alt={`${item.mark} logo`} width={48} height={48} className="h-full w-full object-contain" />
                </div>
                <div className="relative min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">University</p>
                  <h3 className="mt-2 text-xl font-bold leading-tight text-white">{item.university}</h3>
                </div>
              </div>
              <div className="relative mt-auto rounded-2xl border border-white/10 bg-white/[0.06] p-5 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-300">Degree</p>
                <p className="mt-2 text-lg font-semibold leading-snug text-white">{item.degree}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="research" className="section-shell py-14 md:py-20">
        <SectionHeading title="Research Interests" icon={<BrainCircuit size={18} />} />
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass relative overflow-hidden rounded-3xl">
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  <th className="px-6 py-4">Domain</th>
                  <th className="px-6 py-4">Research areas</th>
                  <th className="px-6 py-4">Related work</th>
                </tr>
              </thead>
              <tbody>
                {researchDomains.map((row) => (
                  <tr key={row.domain} className="border-b border-white/5 align-top transition-colors last:border-0 hover:bg-white/[0.03]">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-500 text-white">
                          <row.icon size={17} strokeWidth={1.8} />
                        </span>
                        <span className="font-semibold text-white">{row.domain}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-1.5">
                        {row.areas.map((area) => (
                          <span key={area} className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-200">{area}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <ul className="space-y-1.5">
                        {row.work.map((w) => (
                          <li key={w.label}>
                            <a href={w.href} className="inline-flex items-center gap-1 text-sky-300 transition-colors hover:text-sky-200">
                              {w.label} <ChevronRight size={13} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-16">
          <SectionHeading title="Research" icon={<Search size={18} />} />
          <div className="mb-8 flex flex-wrap gap-3">
            {[
              { label: "Published", href: "#paper-r2", classes: "border-emerald-300/25 bg-emerald-400/10 text-emerald-200 hover:border-emerald-300/60 hover:bg-emerald-400/20 hover:shadow-emerald-500/20" },
              { label: "Submitted", href: "#paper-r6", classes: "border-amber-300/25 bg-amber-400/10 text-amber-200 hover:border-amber-300/60 hover:bg-amber-400/20 hover:shadow-amber-500/20" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                whileHover={{ y: -3 }}
                whileTap={{ y: 0 }}
                className={`rounded-full border ${item.classes} px-5 py-2.5 text-sm font-semibold backdrop-blur-sm transition-colors duration-300 hover:shadow-lg`}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.span whileHover={{ y: -3 }} className="rounded-full border border-violet-300/25 bg-violet-400/10 px-5 py-2.5 text-sm font-semibold text-violet-200 backdrop-blur-sm transition-colors duration-300 hover:border-violet-300/60 hover:bg-violet-400/20 hover:shadow-lg hover:shadow-violet-500/20">
              Ongoing
            </motion.span>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {researchItems.map((item, index) => (
              <motion.article id={`paper-${item.id}`} key={item.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} whileHover={{ y: -6 }} className="wc-card flex scroll-mt-28 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-xl shadow-slate-950/20 transition-shadow hover:border-cyan-300/30 hover:shadow-cyan-950/30">
                <div className="relative h-52 overflow-hidden">
                  <img loading="lazy" decoding="async" src={item.thumbnail} alt={item.title} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/15 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${item.status === "Published" ? "border-emerald-300/25 bg-emerald-400/10 text-emerald-300" : "border-amber-300/25 bg-amber-400/10 text-amber-200"}`}>{item.status}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Research paper</span>
                  </div>
                  <h3 className="text-xl font-bold leading-snug text-white">{item.title}</h3>
                  <p className="mt-3 text-sm font-medium text-cyan-200/80">{item.authors}</p>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{item.abstract}</p>
                  <div className="mb-6 mt-5 flex flex-wrap gap-2">
                    {item.keywords.map((keyword) => (
                      <span key={keyword} className="rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-300">{keyword}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm">
                    <span className="text-slate-400">{item.venue}</span>
                    <a href={item.link ?? "#"} target={item.link ? "_blank" : undefined} rel={item.link ? "noreferrer" : undefined} aria-label={item.link ? `Read published paper: ${item.title}` : `Read more about ${item.title}`} className="inline-flex items-center gap-2 font-medium text-sky-600 underline decoration-sky-400/40 underline-offset-4 transition hover:text-sky-500 hover:decoration-sky-500 dark:text-sky-300 dark:hover:text-sky-200">Read more <ChevronRight size={16} /></a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="international" className="section-shell py-14 md:py-20">
        <SectionHeading title="International Involvement" icon={<Network size={18} />} />
        <div className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-950/55 p-2 shadow-lg shadow-slate-950/10 backdrop-blur-sm">
          {['All', 'Olympiad', 'Research', 'Leadership', 'Training', 'Awards'].map((item) => (
            <a key={item} href={item === 'All' ? '#international' : `#international-${item.toLowerCase()}`} className={`rounded-xl border px-4 py-2 text-sm font-semibold transition duration-300 ${item === 'All' ? 'border-cyan-300/40 bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-950/30' : 'border-transparent text-slate-300 hover:border-white/10 hover:bg-white/10 hover:text-white'}`}>{item}</a>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {internationalActivities.map((item, idx) => (
            <motion.div id={internationalActivities.findIndex((activity) => activity.category === item.category) === idx ? `international-${item.category.toLowerCase()}` : undefined} key={`${item.title}-${idx}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.04 }} whileHover={{ y: -5 }} className="scroll-mt-28 glass group relative overflow-hidden rounded-2xl border-white/10 bg-slate-950/75 shadow-lg shadow-slate-950/10 transition duration-300 hover:border-cyan-300/25 hover:shadow-cyan-950/20">
              {item.image && (
                <div className="relative h-40 overflow-hidden">
                  <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/10 to-transparent" />
                </div>
              )}
              <div className="relative p-5">
                <div className={`absolute -right-6 -top-8 h-24 w-24 rounded-full bg-linear-to-br ${item.color} opacity-15 blur-2xl transition duration-500 group-hover:opacity-30`} />
                <div className="relative mb-5 flex items-start justify-between gap-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br ${item.color} text-white shadow-lg shadow-slate-950/20 transition duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <item.icon size={21} strokeWidth={1.8} />
                  </div>
                  <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200">{item.category}</span>
                </div>
                <div className="relative text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">{item.role}</div>
                <h3 className="relative mt-3 text-lg font-bold leading-snug text-white">{item.title}</h3>
                <p className="relative mt-3 flex items-center gap-2 text-sm text-slate-300"><MapPin size={14} className="text-cyan-300" />{item.location}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition hover:text-sky-200">
                    {item.linkLabel} <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="leadership" className="section-shell py-14 md:py-20">
        <SectionHeading title="Leadership & Initiatives" icon={<Users size={18} />} />
        <div className="grid gap-6 lg:grid-cols-2">
          {initiatives.map((item,index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index*0.08 }} whileHover={{ y: -6 }} className="glass group relative overflow-hidden rounded-[2rem] border-white/10 bg-slate-950/75 p-7 shadow-xl shadow-slate-950/10 transition duration-300 hover:border-cyan-300/25">
              <div className={`absolute -right-8 -top-8 h-36 w-36 rounded-full bg-linear-to-br ${item.color} opacity-15 blur-3xl transition duration-500 group-hover:opacity-30`} />
              <div className={`relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${item.color} text-white shadow-lg shadow-slate-950/20 transition duration-300 group-hover:scale-110 group-hover:rotate-3`}><item.icon size={26} strokeWidth={1.8} /></div>
              <div className="relative text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/80">{item.role}</div>
              <h3 className="relative mt-4 text-2xl font-bold text-white">{item.title}</h3>
              <p className="relative mt-4 leading-7 text-slate-300">{item.description}</p>
              <ul className="mt-6 grid gap-2">
                {item.achievements.map((a) => (
                  <li key={a} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-sm text-slate-200 transition group-hover:border-cyan-300/20"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300"><Check size={12} strokeWidth={3} /></span>{a}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <h3 className="mb-6 mt-14 text-xl font-bold text-white">Workshops, Outreach & Service</h3>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {outreach.map((item, index) => (
            <motion.a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="glass group relative flex gap-4 overflow-hidden rounded-2xl p-5 transition duration-300 hover:border-cyan-300/25"
            >
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-500 text-white">
                <item.icon size={20} strokeWidth={1.8} />
              </div>
              <div className="relative min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">{item.role}</div>
                <h4 className="mt-1.5 font-bold leading-snug text-white">{item.title}</h4>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1"><CalendarDays size={12} />{item.date}</span>
                  <span className="inline-flex items-center gap-1"><MapPin size={12} />{item.place}</span>
                </p>
              </div>
              <ExternalLink size={14} className="relative ml-auto shrink-0 text-slate-500 transition group-hover:text-sky-300" />
            </motion.a>
          ))}
        </div>
      </section>

      <section id="courses" className="section-shell py-14 md:py-20">
        <SectionHeading title="Courses & Certifications" icon={<Code2 size={18} />} />
        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((course,index) => (
            <motion.article key={course.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay:index*0.05 }} whileHover={{ y: -6 }} className="wc-card group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-xl shadow-slate-950/20 transition duration-300 hover:border-cyan-300/25 hover:shadow-cyan-950/25">
              <div className="relative h-44 overflow-hidden">
                <img loading="lazy" decoding="async" src={course.image} alt={course.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/10 to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur-sm">Certificate</span>
              </div>
              <div className="p-5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">{course.organization}</div>
                <h3 className="mt-3 text-xl font-bold leading-snug text-white">{course.name}</h3>
                <div className="mt-5 border-t border-white/10 pt-4 text-sm text-slate-400">Professional learning</div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="skills" className="section-shell py-14 md:py-20">
        <SectionHeading title="Technical Skills" icon={<Telescope size={18} />} />
        <div className="grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="glass group relative overflow-hidden rounded-[2rem] border-white/10 bg-slate-950/75 p-6 shadow-xl shadow-slate-950/10 transition duration-300 hover:border-white/20">
              <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-linear-to-br ${group.accent} opacity-15 blur-3xl transition duration-500 group-hover:opacity-30`} />
              <div className={`relative mb-5 h-1 w-16 rounded-full bg-linear-to-r ${group.accent}`} />
              <h3 className="relative text-xl font-bold text-white">{group.title}</h3>
              <div className="relative mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/[0.12] hover:text-white">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="media" className="section-shell py-14 md:py-20">
        <SectionHeading title="Media, Talks & Interviews" icon={<Sparkles size={18} />} />
        <div className="grid gap-6 md:grid-cols-2">
          {mediaItems.map((media,index) => (
            <motion.div key={media.id} initial={{ opacity:0, y:18 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:index*0.05 }} whileHover={{ y:-6 }} className="wc-card overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/70 p-4 dark:border-slate-700/80 dark:bg-slate-900/60">
              <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
                <iframe loading="lazy" className="aspect-video w-full" src={media.videoUrl} title={media.title ?? "YouTube video player"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              </div>
              {media.title && <p className="px-1 pt-3 text-sm font-medium text-slate-300">{media.title}</p>}
            </motion.div>
          ))}
        </div>
      </section>

      <section id="press" className="section-shell py-14 md:py-20">
        <SectionHeading title="Newspaper Features" icon={<Newspaper size={18} />} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {pressFeatures.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass group relative overflow-hidden rounded-2xl border-white/10 bg-slate-950/75 p-5 shadow-lg shadow-slate-950/10 transition duration-300 hover:border-cyan-300/25 hover:shadow-cyan-950/20"
            >
              <div className="relative mb-5 flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-500 text-white shadow-lg shadow-slate-950/20 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Newspaper size={20} strokeWidth={1.8} />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">{item.date}</span>
              </div>
              <div className="relative text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">{item.outlet}</div>
              <h3 className="relative mt-3 text-lg font-bold leading-snug text-white">{item.title}</h3>
              <p className="relative mt-4 flex items-center gap-2 text-sm font-medium text-sky-300 transition group-hover:text-sky-200">
                Read article <ExternalLink size={14} />
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="articles" className="section-shell py-14 md:py-20">
        <SectionHeading title="Articles & Columns" icon={<PenLine size={18} />} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass group relative overflow-hidden rounded-2xl border-white/10 bg-slate-950/75 p-5 shadow-lg shadow-slate-950/10 transition duration-300 hover:border-cyan-300/25 hover:shadow-cyan-950/20"
            >
              <div className="relative mb-5 flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-500 text-white shadow-lg shadow-slate-950/20 transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <PenLine size={20} strokeWidth={1.8} />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">{item.date}</span>
              </div>
              <div className="relative text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300/80">{item.outlet}</div>
              <h3 className="relative mt-3 text-lg font-bold leading-snug text-white">{item.title}</h3>
              <p className="relative mt-4 flex items-center gap-2 text-sm font-medium text-sky-300 transition group-hover:text-sky-200">
                Read article <ExternalLink size={14} />
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="committee" className="section-shell py-14 md:py-20">
        <SectionHeading title="Committee & Organisational Roles" icon={<Building2 size={18} />} />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {committeeRoles.map((role, index) => (
            <motion.div key={`${role.title}-${role.org}`} initial={{ opacity: 0, y:18 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: index*0.04 }} className="glass relative overflow-hidden rounded-2xl p-5">
              <div className="text-[10px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{role.title}</div>
              <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{role.org}</h3>
              {role.link && (
                <a href={role.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition hover:text-sky-200">
                  {role.linkLabel} <ExternalLink size={13} />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell py-14 md:py-20">
        <SectionHeading title="Contact" icon={<Mail size={18} />} />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass relative overflow-hidden rounded-[2rem] p-8">
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">Let’s connect</h3>
            <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300">
              {profile.emails.map((item) => (
                <p key={item.address} className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-sky-300" />
                  <a href={`mailto:${item.address}`} className="min-w-0 hover:text-sky-300">
                    <span className="block break-all">{item.address}</span>
                    <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">{item.label}</span>
                  </a>
                </p>
              ))}
              <p className="flex items-center gap-3"><MapPin size={18} className="text-sky-300" /> <span>{profile.location}</span></p>
              <p className="flex items-center gap-3"><Building2 size={18} className="text-sky-300" /> <span>BUET, Dhaka</span></p>
            </div>
          </div>
          <form onSubmit={handleContactSubmit} className="glass relative overflow-hidden rounded-[2rem] p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Name</span>
                <input name="from_name" required className="w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-400" type="text" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Email</span>
                <input name="reply_to" required className="w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-400" type="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Subject</span>
              <input name="subject" required className="w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-400" type="text" placeholder="Research collaboration" />
            </label>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Message</span>
              <textarea name="message" required className="min-h-32 w-full rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-sky-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-400" placeholder="Write your message here..." />
            </label>
            <button type="submit" disabled={contactStatus === "sending"} className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-slate-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">
              {contactStatus === "sending" ? "Sending..." : "Send message"} <ArrowRight size={16} />
            </button>
            {contactStatus === "sent" && (
              <p className="mt-4 text-sm font-medium text-emerald-600 dark:text-emerald-400">Message sent — thank you! I&apos;ll get back to you soon.</p>
            )}
            {contactStatus === "error" && (
              <p className="mt-4 text-sm font-medium text-red-600 dark:text-red-400">Something went wrong sending your message. Please email me directly instead.</p>
            )}
          </form>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-white/10 bg-linear-to-b from-slate-950 via-slate-950 to-black py-14 text-slate-300">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="section-shell relative">
          <div className="flex flex-col items-center gap-8 border-b border-white/10 pb-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
            <div>
              <div className="text-2xl font-black tracking-tight"><span className="gradient-text">Apurbo Kumar</span></div>
              <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">Research • Artificial Intelligence • Mathematics • Engineering</p>
            </div>
            <div className="flex items-center gap-3">
              {profile.socials.map((item) => {
                const isExternal = !item.href.startsWith("mailto:");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    aria-label={item.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/15 hover:shadow-lg hover:shadow-cyan-950/30"
                  >
                    <item.icon size={18} strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
            <span>© {new Date().getFullYear()} Apurbo Kumar. All rights reserved.</span>
            <Link href="/paper" className="flex items-center gap-2 text-slate-400 transition-colors hover:text-cyan-300"><FileText size={14} className="text-cyan-400" /> Read the paper edition</Link>
          </div>
        </div>
      </footer>
      </main>
    </>
  );
}

const focusWords = ["AI Research", "Machine Learning", "Deep Learning", "Computer Vision", "Mathematics", "Engineering"];

function RotatingFocus() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % focusWords.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="animate-text-reveal animate-text-delay-2 mt-6 flex items-center gap-3 text-lg">
      <span className="h-px w-8 bg-cyan-400/60" />
      <span className="text-slate-400">Focused on</span>
      <span className="relative inline-flex h-8 items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={focusWords[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="font-semibold text-white"
          >
            {focusWords[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

function SectionHeading({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-300">{icon}</div>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
    </div>
  );
}

import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import PrintButton from "./PrintButton";

const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  title: "Apurbo Kumar | Paper Edition",
  description: "The portfolio of Apurbo Kumar, typeset like a research paper.",
};

const publications = [
  { title: "Physics-Constrained Monotonic Gradient Boosting with Earthquake-Held-Out Validation and Conformal Uncertainty for SPT-Based Liquefaction Assessment", role: "Author", venue: "ICCE 2026, BUET", status: "Published", link: "https://conf.ce.buet.ac.bd/ICCE2026_Book_of_Proceedings_v31.pdf" },
  { title: "An Offline-First Raspberry Pi-based IoT Health Monitoring System for Low-Connectivity Environments with Realtime Dashboard", role: "Co\u2011author", venue: "ICCBI 2026, Dubai (IEEE)", status: "Published", link: "https://ieeexplore.ieee.org/document/11619711" },
  { title: "Auditing Source Leakage and Texture Shortcuts in AITEX: A Reproducible Group-Disjoint Protocol", role: "Author", venue: "—", status: "Under\u00a0review" },
  { title: "Mitigating Colour Calibration Patch Shortcuts in Dermoscopic Melanoma Classification with Balanced Empirical Risk Minimization", role: "Co\u2011author", venue: "—", status: "Under\u00a0review" },
  { title: "SoftCausalMask: An Interpretable Differentiable Soft-Masking Framework for Spurious Correlation Mitigation", role: "Author", venue: "—", status: "Under\u00a0review" },
  { title: "Quality-Gated Illumination Enhancement for Robust Diabetic Retinopathy Grading in Low-Resource Settings", role: "Co\u2011author", venue: "—", status: "Under\u00a0review" },
];

const international = [
  ["International Mathematical Olympiad (IMO) 2026", "Deputy Leader, Bangladesh", "Shanghai, China"],
  ["International Mathematics Summer Camp (IMSC) 2026", "Deputy Leader & Trainer", "Beijing, China"],
  ["4th KhIMIO 2026", "Country Coordinator", "Uzbekistan"],
  ["European Mathematical Cup (EMC) 2026", "Local Organiser & Problem Coordinator", "Dhaka, Bangladesh"],
  ["NASA Space Apps Challenge 2026", "Global Nominee — Team Owner, AgniShikha", "International"],
  ["ISETS–ESCAP Youth Voice Competition 2026", "South Asian First Prize — Vangari AI", "South Asia"],
  ["International Data Science Olympiad", "Silver Medal", "Hong Kong"],
  ["International Astronomy and Astrophysics Competition", "Silver Honour — Top 15%", "International"],
  ["International Youth Math Challenge", "Silver Honour — Top 15%", "International"],
  ["International Academic Research Competition", "13th Place", "International"],
  ["Physics Brawl", "97th among 500+ teams", "International"],
  ["Recognition associated with Harvard University", "AI-Integrated Leader", "USA"],
  ["Aspire Leaders Program", "Aspire Leader", "Remote"],
  ["iSmart Quiz", "Champion — Engineering Category", "—"],
];

const service = [
  ["Bangladesh Mathematical Olympiad", "Academic Coordinator (24th BdMO 2026 & 25th BdMO 2027); Academic Sub-Committee Member"],
  ["BUET Rover Scout Group", "President and Senior Rover Mate"],
  ["BUET Brain Teaser Club (Math Club)", "President"],
  ["SBSC, BUET", "Publication Secretary"],
];

const outreach = [
  "Speaker, Workshop on Machine Learning & Artificial Intelligence, University of Chittagong (22 Apr 2026).",
  "Convener, Joypurhat Science Olympiad 2026.",
  "Organiser, National Numbers Carnival 2025, BUET (27 Jun 2025).",
  "Mathematics Trainer at schools, including Glenrich International School, Uttara.",
  "Volunteer, Eye Camp BUET 2025, BUET Rover Scout Group.",
  "Campaigner, Act4Food, Bangladesh Youth Mock Parliament (Jan 2024).",
];

const references = [
  { text: "The Business Standard. “How Bangladesh went from 3 points to 6 medals at International Math Olympiad.” 2026.", link: "https://www.tbsnews.net/features/panorama/how-bangladesh-went-3-points-6-medals-international-math-olympiad-1526201" },
  { text: "Prothom Alo. “সাংহাইয়ে গণিতের বিশ্বমঞ্চে লাল-সবুজ.” Jul 2026.", link: "https://www.prothomalo.com/bangladesh/06ufb67klf" },
  { text: "Prothom Alo. “বাংলাদেশের একটি রৌপ্যপদক ও পাঁচটি ব্রোঞ্জপদক জয়.” Jul 2026.", link: "https://www.prothomalo.com/bangladesh/jovlvj2l9e" },
  { text: "Prothom Alo. “প্রথম দিন ৩টি মৌলিক সমস্যার সমাধান করতে দেওয়া হয় শিক্ষার্থীদের.” Jul 2026.", link: "https://www.prothomalo.com/bangladesh/4zlte3tnrq" },
  { text: "Prothom Alo. “‘আরেক বিশ্বকাপে’ অংশ নিতে বাংলাদেশ দল এখন চীনে.” Jun 2026.", link: "https://www.prothomalo.com/lifestyle/w2j6qf2956" },
  { text: "Samakal. “বিশ্বমঞ্চে বুয়েটের তিন উদ্ভাবক.” Dec 2025.", link: "https://samakal.com/sahos/article/330410/বিশ্বমঞ্চে-বুয়েটের-তিন-উদ্ভাবক" },
  { text: "BD Today. “বিশ্বমঞ্চে বুয়েটের তিন উদ্ভাবক.” Dec 2025.", link: "https://bdtoday.net/national/79280" },
  { text: "Prothom Alo. “শহরের কোন তিনটি সমস্যা সমাধানের পথ দেখিয়ে পুরস্কার জিতলেন বুয়েটের শিক্ষার্থীরা.” Nov 2025.", link: "https://www.prothomalo.com/lifestyle/5ofzw6o97o" },
  { text: "Bangladesh Pratidin. “বুয়েটের অপূর্বের নেতৃত্বে ‘নিউরাল নিনজাস’ দলের আন্তর্জাতিক সাফল্য.” Nov 2025.", link: "https://www.bd-pratidin.com/campus-online/2025/11/08/1177257" },
  { text: "Kalbela. “বুয়েটে শুরু হয়েছে ঢাকা জেলা রোভারের দিনব্যাপী ডে ক্যাম্প ২০২৬.” 2026.", link: "https://www.kalbela.com/corporate/314611" },
  { text: "Bhorer Dak. “বুয়েটে ঢাকা জেলা রোভারের স্কিলড বেইজড ‘ডে ক্যাম্প ২০২৬’ অনুষ্ঠিত.” Aug 2026.", link: "https://www.dailybhorerdak.com/news/259206" },
  { text: "A. Kumar. “এআই কি এখন গণিত অলিম্পিয়াডের প্রশ্ন সমাধান করতে পারে.” Bigganchinta, Aug 2026.", link: "https://www.bigganchinta.com/technology/vww1t8fqn9" },
  { text: "A. Kumar. “গণিতের পরীক্ষক যখন কম্পিউটার.” Bigganchinta, Aug 2026.", link: "https://www.bigganchinta.com/math/8qg6zy1mho" },
];

const videos = ["a_tghmMB_GI", "YXNLOH5ZLs0", "APad0lSW3qQ", "6AMIO_lpSz8", "4SZyjZziR8k", "SQXUGYtAOAM", "SoKqBuO20zU", "2QXa6HRRDBo", "QWZ8VpYzfWo"];

function H2({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-2 mt-7 break-after-avoid text-[17px] font-bold">
      <span className="mr-3">{n}</span>
      <span className="[font-variant:small-caps] tracking-wide">{children}</span>
    </h2>
  );
}

function H3({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h3 className="mb-1 mt-4 break-after-avoid text-[15px] font-bold">
      <span className="mr-2">{n}</span>
      {children}
    </h3>
  );
}

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <figure className="my-6 break-inside-avoid [column-span:all]">
      <figcaption className="mb-2 text-center text-[13px]">
        <span className="font-bold">{caption.split(":")[0]}:</span>
        {caption.slice(caption.indexOf(":") + 1)}
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full border-y-2 border-[#1a1a1a] text-left text-[13px] leading-snug">
          <thead>
            <tr className="border-b border-[#1a1a1a]">
              {head.map((h) => (
                <th key={h} className="px-2 py-1.5 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="align-top">
                {r.map((c, j) => (
                  <td key={j} className="px-2 py-1.5">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

const a = "text-[#1f4e9c] underline decoration-[#1f4e9c]/30 underline-offset-2 hover:decoration-[#1f4e9c]";

export default function PaperPage() {
  return (
    <div className={`${serif.className} paper-edition min-h-screen bg-[#e8e5de] px-3 py-6 text-[#1a1a1a] sm:px-6 sm:py-10`}>
      <div data-print-hide className="mx-auto mb-4 flex max-w-[880px] items-center justify-between text-[13px] text-[#555]">
        <Link href="/" className="hover:text-[#1a1a1a]">← Back to main site</Link>
        <div className="flex items-center gap-3">
          <span className="hidden italic sm:inline">Paper edition</span>
          <PrintButton />
        </div>
      </div>

      <article className="paper-sheet relative mx-auto max-w-[880px] bg-[#fffdf8] px-6 py-10 shadow-[0_2px_24px_rgba(0,0,0,0.12)] sm:px-14 sm:py-14 lg:px-16">
        {/* margin identifier, like a preprint stamp */}
        <p className="absolute left-3 top-40 hidden origin-top-left -rotate-90 -translate-x-full whitespace-nowrap font-mono text-[11px] tracking-wide text-[#9a958c] lg:block">
          portfolio:2701.0001v1 [cs.LG · math.HO · eng.CIV] · 1 Jan 2027
        </p>

        <header className="text-center">
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#777]">Preprint · Personal Portfolio</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-[28px] font-bold leading-tight sm:text-[32px]">
            Apurbo Kumar: Research in Artificial Intelligence, Mathematics and Engineering
          </h1>
          <p className="mt-5 text-[17px]">
            Apurbo Kumar<sup>1,2,3</sup>
          </p>
          <div className="mt-2 text-[13px] leading-6 text-[#444]">
            <p><sup>1</sup>Department of Civil Engineering, Bangladesh University of Engineering and Technology (BUET)</p>
            <p><sup>2</sup>Data Science &amp; Artificial Intelligence, Indian Institute of Technology Guwahati</p>
            <p><sup>3</sup>Computer Science, University of the People</p>
            <p className="mt-1 font-mono text-[12px]">
              apurbokumar1355@gmail.com · 2004017@ce.buet.ac.bd · k.apurbo@op.iitg.ac.in · ApurboKumar@my.uopeople.edu
            </p>
          </div>
        </header>

        <section className="mx-auto mt-8 max-w-2xl">
          <h2 className="text-center text-[15px] font-bold">Abstract</h2>
          <p className="mt-2 text-justify text-[14px] leading-relaxed [hyphens:auto]">
            This document presents the work of an undergraduate researcher exploring artificial intelligence, machine
            learning, computer vision, reinforcement learning and interdisciplinary engineering applications. We report two
            published papers and four under review, spanning physics-constrained learning for geotechnical risk,
            shortcut-robust medical imaging and reliable evaluation protocols. In parallel, we describe sustained
            contributions to mathematics education — from national olympiad coordination to serving as Deputy Leader of
            the Bangladesh team at the International Mathematical Olympiad 2026 — together with founder-led initiatives
            in research training and student opportunity.
          </p>
          <p className="mt-3 text-[13.5px]">
            <span className="font-bold italic">Keywords:</span> machine learning · computer vision · conformal uncertainty ·
            shortcut learning · mathematical olympiads · civil engineering
          </p>
        </section>

        <div className="mt-8 border-t border-[#1a1a1a]/20 pt-2 text-justify text-[14.5px] leading-[1.7] [hyphens:auto] lg:columns-2 lg:gap-10">
          <H2 n="1">Introduction</H2>
          <p>
            Apurbo Kumar is an undergraduate student of Civil Engineering at BUET, concurrently pursuing a second
            undergraduate degree in Data Science and Artificial Intelligence at IIT Guwahati and a third in Computer
            Science at the University of the People. His work sits where engineering problems meet statistical learning:
            models that respect physical constraints, report calibrated uncertainty and do not exploit spurious cues.
          </p>
          <figure className="my-5 break-inside-avoid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/apurbo-kumar.jpg" alt="Apurbo Kumar" className="mx-auto aspect-square w-48 object-cover grayscale-[30%]" />
            <figcaption className="mt-2 text-center text-[12.5px]">
              <span className="font-bold">Figure 1:</span> The author.
            </figcaption>
          </figure>
          <p>
            Beyond research, he has trained and led mathematics olympiad teams nationally and internationally, and founded
            initiatives including the ML &amp; AI Research Lab, Bangladesh and the International Opportunity Desk. The
            remainder of this document is organised as follows: Section 2 summarises education, Section 3 research,
            Section 4 international involvement and Section 5 leadership and service.
          </p>

          <H2 n="2">Education</H2>
          <p>The author is enrolled in three concurrent undergraduate programmes (Table 1).</p>
          <Table
            caption="Table 1: Degree programmes."
            head={["Institution", "Programme"]}
            rows={[
              ["Bangladesh University of Engineering and Technology (BUET)", "B.Sc. in Civil Engineering"],
              ["Indian Institute of Technology Guwahati", "B.Sc. in Data Science & Artificial Intelligence"],
              ["University of the People", "B.Sc. in Computer Science"],
            ]}
          />

          <H2 n="3">Research</H2>
          <H3 n="3.1">Interests</H3>
          <p>
            Artificial intelligence, machine learning, deep learning, computer vision, reinforcement learning, generative AI,
            cybersecurity, data analysis, and sustainable, environmental and AI-driven engineering.
          </p>
          <H3 n="3.2">Approach</H3>
          <p>
            A recurring theme is learning that generalises honestly. Formally, the work favours objectives of the form
          </p>
          <div className="my-3 flex items-center justify-center gap-6 break-inside-avoid italic">
            <span>
              min<sub>θ</sub> 𝔼<sub>(x,y)</sub>[ ℓ(f<sub>θ</sub>(x), y) ] + λ Ω(θ)
              <span className="not-italic"> s.t. </span>∂f<sub>θ</sub>/∂x<sub>k</sub> ≥ 0
            </span>
            <span className="not-italic">(1)</span>
          </div>
          <p>
            where Ω encodes domain structure and the constraint in Eq. (1) imposes physically motivated monotonicity,
            paired with group-disjoint validation and conformal prediction to quantify what the model does not know.
          </p>
          <H3 n="3.3">Publications</H3>
          <p>Table 2 lists published and submitted papers.</p>
          <Table
            caption="Table 2: Publications. Links open the published version where available."
            head={["Title", "Role", "Venue", "Status"]}
            rows={publications.map((p) => [
              p.link ? <a key="t" href={p.link} target="_blank" rel="noreferrer" className={a}>{p.title}</a> : p.title,
              p.role,
              p.venue,
              <span key="s" className={p.status === "Published" ? "font-semibold whitespace-nowrap" : "italic whitespace-nowrap"}>{p.status}</span>,
            ])}
          />

          <H2 n="4">International Involvement</H2>
          <p>
            International roles span olympiad leadership, training and competition results (Table 3). Press coverage of the
            IMO 2026 campaign appears in [1]–[5].
          </p>
          <Table
            caption="Table 3: International roles and results."
            head={["Event", "Role / Result", "Location"]}
            rows={international.map((r) => r)}
          />

          <H2 n="5">Leadership and Service</H2>
          <H3 n="5.1">Initiatives</H3>
          <p>
            <span className="italic">ML &amp; AI Research Lab, Bangladesh</span> (Founder &amp; Co-Director): research
            training, student-led labs and collaborative workshops.{" "}
            <span className="italic">International Opportunity Desk</span> (Founder): dissemination of academic, competition
            and research opportunities, with peer guidance.
          </p>
          <H3 n="5.2">Organisational roles</H3>
          <ul className="ml-5 list-disc">
            {service.map(([org, role]) => (
              <li key={org}><span className="italic">{org}</span> — {role}.</li>
            ))}
          </ul>
          <H3 n="5.3">Workshops, outreach and service</H3>
          <ul className="ml-5 list-disc">
            {outreach.map((o) => <li key={o}>{o}</li>)}
          </ul>

          <H2 n="6">Certifications and Skills</H2>
          <p>
            Graduate Certificate in Applied AI Fundamentals (WorldQuant University); Cyber Diplomacy (United Nations Office for
            Disarmament Affairs). Tools: Python, C, C++, MATLAB, Kali Linux, AutoCAD.
          </p>

          <H2 n="7">Media</H2>
          <p>
            Talks, interviews and project demonstrations are available as recordings [V1]–[V{videos.length}], including
            the AgniShikha demonstration for NASA Space Apps 2026 [V1]. Popular-science writing appears in [12], [13].
          </p>

          <h2 className="mb-2 mt-7 text-[17px] font-bold [font-variant:small-caps]">Acknowledgements</h2>
          <p>
            The author thanks the teams, mentors and students he has worked with. For collaboration, write to{" "}
            <a href="mailto:apurbokumar1355@gmail.com" className={a}>apurbokumar1355@gmail.com</a> or connect on{" "}
            <a href="https://linkedin.com/in/apurbo-kumar17" target="_blank" rel="noreferrer" className={a}>LinkedIn</a> and{" "}
            <a href="https://github.com/apurbo1355" target="_blank" rel="noreferrer" className={a}>GitHub</a>.
          </p>

          <h2 className="mb-2 mt-7 text-[17px] font-bold [font-variant:small-caps]">References</h2>
          <ol className="space-y-1.5 text-left text-[12.5px] leading-snug">
            {references.map((r, i) => (
              <li key={r.link} className="grid grid-cols-[2.2rem_1fr]">
                <span>[{i + 1}]</span>
                <a href={r.link} target="_blank" rel="noreferrer" className="hover:text-[#1f4e9c]">{r.text}</a>
              </li>
            ))}
            {videos.map((id, i) => (
              <li key={id} className="grid grid-cols-[2.2rem_1fr]">
                <span>[V{i + 1}]</span>
                <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="break-all hover:text-[#1f4e9c]">
                  Video recording, youtube.com/watch?v={id}
                </a>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-10 text-center text-[13px] text-[#666]">1</p>
      </article>
    </div>
  );
}

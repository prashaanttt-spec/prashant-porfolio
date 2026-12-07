// ============================================================================
// CENTRALIZED PORTFOLIO CONTENT
// All editable copy, links, skills, projects, reels, certifications, and
// mission log entries live here. Placeholders are marked [PLACEHOLDER].
// ============================================================================

export type ProjectCategory = "All" | "AI & Web" | "Python" | "Soon";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  isGhost?: boolean;
}

export interface SkillItem {
  name: string;
  tag: string;
  accent: "lime" | "ultra" | "coral";
}

export interface ReelItem {
  id: string;
  reelNumber: string;
  title: string;
  url: string;
  videoPath: string;
  posterPath: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  courseNote: string;
  verifyUrl: string;
  credentialId: string;
}

export interface MissionEntry {
  id: string;
  period: string;
  kind: "Experience" | "Education";
  title: string;
  organization: string;
  description: string;
  tags: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export const siteConfig = {
  name: "Prashant Singh Mandal",
  headline:
    "B.Tech CSE Student • AWS Student Builder Group • Video Editor & Developer",
  location: "Chhattisgarh, India",
  email: "prashaanttt@gmail.com",
  // [PLACEHOLDER] Replace with your deployed Vercel URL
  siteUrl: "https://prashant-portfolio.vercel.app",
  resumeUrl: "/Prashant%20Singh%20Mandal%20Resume.pdf",
  formspreeEndpoint: "https://formspree.io/f/mvkrgglr",
  links: {
    github: "https://github.com/prashaanttt-spec",
    linkedin: "https://www.linkedin.com/in/prashant-singh-mandal-14bb4342b/",
    instagram: "https://www.instagram.com/prashaanttt._/",
  },
  seo: {
    title: "Prashant Singh Mandal — Video Editor, Developer & Cloud Enthusiast",
    description:
      "B.Tech CSE student at Rungta College of Engineering & Technology, Bhilai. AWS Student Builder Group member, video editor, and developer.",
    keywords: [
      "Prashant Singh Mandal",
      "B.Tech CSE",
      "AWS Student Builder Group",
      "Video Editor",
      "Developer",
      "Cloud Computing",
      "Python",
    ],
  },
};

export const codingContent = {
  eyebrow: "CODING",
  headingPrefix: "A separate lane for",
  headingAccent: "code & cloud",
  subtitle:
    "Explore my programming skills and software projects, kept separate from my video editing portfolio.",
};

export const navLinks = [
  { label: "Video Editing", href: "#video-work" },
  { label: "Coding", href: "#coding" },
  { label: "About", href: "#about" },
  { label: "Certifications", href: "#certifications" },
  { label: "Mission Log", href: "#mission-log" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  badge: "AWS Student Builder Group • Rungta University",
  firstName: "Prashant",
  lastName: "Singh Mandal",
  roles: ["Video Editor", "Short-form Editor", "Motion Graphics"],
  subtitle:
    "I edit short-form videos, promos, and social content with subtitles and motion graphics. My coding projects have their own section below.",
  primaryCta: {
    label: "View Editing Work",
    href: "#video-work",
  },
  resumeCta: {
    label: "Download Resume",
    href: siteConfig.resumeUrl,
  },
  photoAlt: "Prashant Singh Mandal, B.Tech CSE student, video editor and developer",
};

export const aboutContent = {
  eyebrow: "About",
  headingPrefix: "Merging code logic with",
  headingAccent: "storytelling",
  summary:
    "B.Tech CSE student at Rungta College of Engineering & Technology, Kohka-Kurud, Bhilai (started August 2026) and AWS Student Builder Group member. I combine video creation, video editing, and procedural programming to build Python and web projects while exploring cloud computing.",
  locationBadge: "Chhattisgarh, India",
  stats: [
    { value: 2, suffix: "", label: "Coursera Certifications" },
    { value: 4, suffix: "", label: "Reels Featured" },
    { value: 2026, suffix: "", label: "B.Tech CSE Start" },
  ] satisfies StatItem[],
};

export const skillsContent = {
  eyebrow: "Skills",
  headingPrefix: "Code, cloud &",
  headingAccent: "engineering",
  subtitle:
    "Technical foundations across programming, web development, version control, and cloud.",
  codeAndCloud: [
    { name: "Python", tag: "Language", accent: "lime" },
    { name: "OOP", tag: "Paradigm", accent: "ultra" },
    { name: "Procedural Programming", tag: "Core Strength", accent: "lime" },
    { name: "HTML / CSS / JS", tag: "Web Stack", accent: "ultra" },
    { name: "Git & GitHub", tag: "Version Control", accent: "lime" },
    { name: "AWS", tag: "Cloud Learning", accent: "coral" },
  ] satisfies SkillItem[],
  video: [
    { name: "Video Creation", tag: "Production", accent: "coral" },
    { name: "Video Editing", tag: "Post-Production", accent: "lime" },
    { name: "Color Grading", tag: "Color & Finish", accent: "ultra" },
    { name: "Subtitles", tag: "Accessibility & Pacing", accent: "ultra" },
    { name: "Motion Graphics", tag: "Visual Storytelling", accent: "coral" },
  ] satisfies SkillItem[],
  videoTools: [
    { name: "CapCut PC", tag: "Video Editing", accent: "coral" },
    { name: "Adobe After Effects (AE)", tag: "Motion Graphics", accent: "ultra" },
    { name: "Adobe Premiere Pro (PR)", tag: "Video Editing", accent: "lime" },
  ] satisfies SkillItem[],
};

export const projectsContent = {
  eyebrow: "Projects",
  headingPrefix: "Selected",
  headingAccent: "builds",
  subtitle: "Real repositories alongside upcoming slots. More to come.",
  categories: ["All", "AI & Web", "Python", "Soon"] as ProjectCategory[],
  items: [
    {
      id: "accessipilot-ai",
      title: "AccessiPilot AI",
      category: "AI & Web",
      description:
        "[PLACEHOLDER — Flagged] Replace with your exact summary from github.com/prashaanttt-spec/accessipilot-ai.",
      highlights: [
        "Linked directly to your GitHub repository",
        "[PLACEHOLDER] Add key features from your README",
      ],
      tags: ["GitHub", "AI"],
      githubUrl: "https://github.com/prashaanttt-spec/accessipilot-ai",
    },
    {
      id: "student-course-registration",
      title: "Student Course Registration System",
      category: "Python",
      description:
        "Console application to register/drop courses and view student details. Built with Python, OOP, dictionaries, CRUD operations, and file handling.",
      highlights: [
        "Enforces course capacity limits & blocks duplicate registration",
        "Rejects unknown courses & caps enrollment at 3 courses per student",
        "Verified with 4 documented test cases",
      ],
      tags: ["Python", "OOP", "File Handling", "CRUD"],
      githubUrl:
        "https://github.com/prashaanttt-spec/76_Student-Course-Registration-System_RU-26-00443_1N_Prashant-Singh-Mandal",
    },
    {
      id: "coming-soon-1",
      title: "Coming soon",
      category: "Soon",
      description: "New build currently in progress.",
      highlights: ["More to come."],
      tags: ["SOON"],
      isGhost: true,
    },
    {
      id: "coming-soon-2",
      title: "Coming soon",
      category: "Soon",
      description: "New build currently in progress.",
      highlights: ["More to come."],
      tags: ["SOON"],
      isGhost: true,
    },
  ] satisfies ProjectItem[],
};

export const videoWorkContent = {
  eyebrow: "Video Editing",
  headingPrefix: "Cuts that stop the",
  headingAccent: "scroll",
  subtitle:
    "A few favorite edits and short-form stories. Tap a reel to watch it on Instagram.",
  watchMoreLabel: "Watch more on Instagram",
  watchMoreUrl: "https://www.instagram.com/prashaanttt._/",
  reels: [
    {
      id: "reel-1",
      reelNumber: "01",
      title: "Reel 01",
      url: "https://www.instagram.com/reel/DezetmWoikP",
      videoPath: "/reels/reel-1.mp4",
      posterPath: "/reels/1.jpg",
    },
    {
      id: "reel-2",
      reelNumber: "02",
      title: "Reel 02",
      url: "https://www.instagram.com/reel/DeYVOH6IXC0",
      videoPath: "/reels/reel-2.mp4",
      posterPath: "/reels/2.jpg",
    },
    {
      id: "reel-3",
      reelNumber: "03",
      title: "Reel 03",
      url: "https://www.instagram.com/reel/DOOWtOugTc1",
      videoPath: "/reels/reel-3.mp4",
      posterPath: "/reels/3.jpg",
    },
    {
      id: "reel-4",
      reelNumber: "04",
      title: "Reel 04",
      url: "https://www.instagram.com/reel/DO0ZHrOAWzQ",
      videoPath: "/reels/reel-4.mp4",
      posterPath: "/reels/4.jpg",
    },
  ] satisfies ReelItem[],
};

export const certificationsContent = {
  eyebrow: "Certifications",
  headingPrefix: "Verified",
  headingAccent: "credentials",
  subtitle:
    "Coursera certificates for Python Programming Fundamentals and Introduction to HTML, CSS, & JavaScript.",
  items: [
    {
      id: "coursera-1",
      // [FLAGGED] Confirm exact course title at coursera.org/account/accomplishments/verify/VPCLFKPSSFQC
      title: "Coursera Certificate 1",
      courseNote:
        "Python Programming Fundamentals or Introduction to HTML, CSS, & JavaScript (confirm match)",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/VPCLFKPSSFQC",
      credentialId: "VPCLFKPSSFQC",
    },
    {
      id: "coursera-2",
      // [FLAGGED] Confirm exact course title at coursera.org/account/accomplishments/verify/1WU035MX0DXB
      title: "Coursera Certificate 2",
      courseNote:
        "Python Programming Fundamentals or Introduction to HTML, CSS, & JavaScript (confirm match)",
      verifyUrl: "https://www.coursera.org/account/accomplishments/verify/1WU035MX0DXB",
      credentialId: "1WU035MX0DXB",
    },
  ] satisfies CertificationItem[],
};

export const missionLogContent = {
  eyebrow: "Mission Log",
  headingPrefix: "Experience &",
  headingAccent: "education",
  subtitle: "Roles, community production, and academic foundation.",
  entries: [
    {
      id: "exp-media-exec",
      period: "Aug 2026 — Present",
      kind: "Experience",
      title: "Media Production Executive",
      organization: "AWS Student Builder Group",
      description:
        "Leading media production and social media content for the AWS Student Builder Group.",
      tags: ["Media Production", "AWS Student Builder Group"],
    },
    {
      id: "exp-video-editor",
      period: "Oct 2026 — Nov 2026",
      kind: "Experience",
      title: "Video Editor — AWS Student Community Day Promo",
      organization: "AWS Student Builder Group",
      description:
        "Edited the promo video for AWS Student Community Day with subtitles, motion graphics, and B-roll while keeping original audio intact.",
      tags: ["Video Editing", "Subtitles", "Motion Graphics"],
    },
    {
      id: "exp-student-dev",
      period: "Aug 2026 — Present",
      kind: "Experience",
      title: "Student Developer",
      organization: "Independent",
      description:
        "Building Python and web projects grounded in OOP, procedural programming, and Git/GitHub.",
      tags: ["Python", "Web Development"],
    },
    {
      id: "edu-btech-cse",
      period: "Aug 2026 — Present",
      kind: "Education",
      title: "B.Tech in Computer Science and Engineering",
      organization:
        "Rungta College of Engineering & Technology, Bhilai",
      description:
        "Pursuing B.Tech CSE while contributing to technical and media projects.",
      tags: ["B.Tech CSE", "Bhilai"],
    },
  ] satisfies MissionEntry[],
};

export const contactContent = {
  eyebrow: "Contact",
  headingPrefix: "Send a",
  headingAccent: "signal",
  subtitle:
    "Reach out for internships, collaborations, or video editing projects.",
};

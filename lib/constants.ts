export const siteConfig = {
  name: "Dhaksa M",
  title: "Dhaksa M — Cybersecurity Engineer",
  description:
    "Cybersecurity Engineer & Secure Systems Developer. Building hardened applications, DevSecOps pipelines, and cloud-native security architectures.",
  url: "https://dhaksa.dev",
  ogImage: "/og-image.png",
  author: "Dhaksa M",
  email: "dhaksa.nm@gmail.com",
  phone: "+91 94892 44625",
  location: "Karur, India – 639117",
  tagline: "Building secure systems from the ground up.",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export const socialLinks = {
  github: "https://github.com/dhaksa15",
  linkedin: "https://www.linkedin.com/in/dhaksa-m-63631b326",
  tryhackme: "https://tryhackme.com/p/DHAKSAM",
};

export const profile = {
  name: "Dhaksa M",
  title: "Cybersecurity Engineer & Secure Systems Developer",
  email: "dhaksa.nm@gmail.com",
  phone: "+91 94892 44625",
  location: "Karur, India – 639117",
  education: {
    degree: "B.E. in Computer Science – Cybersecurity Specialization",
    school: "Sri Krishna College of Engineering and Technology",
    year: "2024 – 2028 (Expected)",
    bullets: [
      "Third-year undergraduate with hands-on experience building secure systems and real-world applications.",
      "Relevant Coursework: Computer Networks, Operating Systems, Cybersecurity Fundamentals",
    ],
  },
  experience: [
    {
      company: "Gentrobyte AI Labs",
      role: "Software Developer Intern",
      period: "Jan-Feb 2024",
      type: "Internship",
      bullets: [
        "Contributed to the development of user-friendly applications tailored to diverse client requirements.",
        "Collaborated with developers on design, coding, and debugging to enhance application performance.",
        "Focused on front-end development to optimize user interface and improve overall user experience.",
      ],
      tech: ["React", "JavaScript", "TypeScript", "CSS"],
    },
  ],
  stats: [
    { label: "Projects Shipped", value: "3" },
    { label: "Internship", value: "1" },
    { label: "CTF Challenges", value: "100+" },
    { label: "Certs", value: "4" },
  ],
  narrative: `I'm a third-year Computer Science student specializing in Cybersecurity at Sri Krishna College of Engineering and Technology. I spend my time building secure systems — Flask APIs with DevSecOps pipelines, encrypted file storage systems, and cloud-native applications hardened from day one.

During my internship at Gentrobyte AI Labs, I shipped production software and developed an appreciation for building things that don't just work — they withstand scrutiny.

Outside of engineering, I compete in CTF challenges on TryHackMe, explore reverse engineering, and write about security topics I find underexplored.`,
};

export const projects = [
  {
    slug: "securenotes",
    title: "SecureNotes",
    description:
      "A DevSecOps-hardened note-taking API with automated security scanning, containerization, and CI/CD.",
    tech: ["Flask", "Docker", "GitHub Actions", "Bandit", "Trivy", "Hadolint"],
    featured: true,
    status: "Completed",
    year: "2024",
    repo: "https://github.com/dhaksa15/securenotes",
    demo: "",
    coverImage: "/projects/securenotes/cover.png",
  },
  {
    slug: "secure-file-storage",
    title: "Secure File Storage System",
    description:
      "Encrypted file storage with RBAC, threat modeling, and a layered security architecture.",
    tech: ["Python", "AES-256", "RBAC", "SQLite"],
    featured: true,
    status: "Completed",
    year: "2024",
    repo: "https://github.com/dhaksa15/secure-file-storage",
    demo: "",
    coverImage: "/projects/secure-file-storage/cover.png",
  },
  {
    slug: "smart-attendance",
    title: "Smart Attendance System",
    description:
      "Biometric attendance system with secure authentication, relational database design, and cloud roadmap.",
    tech: ["Python", "MySQL", "OpenCV", "JWT"],
    featured: false,
    status: "Completed",
    year: "2023",
    repo: "https://github.com/dhaksa15/smart-attendance",
    demo: "",
    coverImage: "/projects/smart-attendance/cover.png",
  },
];

export const skillGroups = [
  {
    category: "Languages",
    icon: "Code" as const,
    skills: ["Python", "SQL", "C++"],
  },
  {
    category: "Frameworks & Libraries",
    icon: "Server" as const,
    skills: ["React", "Node.js", "Spring Boot"],
  },
  {
    category: "Operating Systems",
    icon: "Wrench" as const,
    skills: ["Linux", "Windows"],
  },
  {
    category: "Areas of Knowledge",
    icon: "Shield" as const,
    skills: ["Cybersecurity Fundamentals", "OS Management", "Networking", "Cloud Computing"],
  },
];

export const skills = [
  "Git",
  "TryHackMe",
  "Overleaf",
  "VS Code",
  "Wireshark",
];

export const certifications = [
  {
    name: "Cloud Computing Basics",
    issuer: "Coursera",
    year: "2024",
  },
  {
    name: "Google Data Analytics",
    issuer: "Coursera",
    year: "2024",
  },
  {
    name: "Google Cybersecurity Certificate",
    issuer: "Coursera / Google",
    year: "2024",
  },
  {
    name: "IBM Cybersecurity Analyst",
    issuer: "Coursera / IBM",
    year: "2024",
  },
];

export const handsOnLearning = [
  {
    title: "TryHackMe CTF Rooms",
    desc: "Completed practical cybersecurity challenges covering penetration testing, reverse engineering, and forensics.",
  },
  {
    title: "Python for Everybody",
    desc: "Completed specialization covering Python fundamentals, data structures, and networked application programming.",
  },
  {
    title: "Cloud Computing Basics",
    desc: "Gained foundational knowledge of cloud infrastructure, service models (IaaS, PaaS, SaaS), and deployment strategies.",
  },
];

export const languages = ["English", "Tamil"];

export const achievements = [
  {
    title: "First Place – SignalXShift Web Exploitation",
    desc: "Won first place in a cybersecurity-focused web exploitation competition at PSG College of Technology, demonstrating practical web security, vulnerability assessment, and problem-solving skills.",
    badge: "🏆 1st Place",
    institution: "PSG College of Technology",
    icon: "Trophy" as const,
    year: "2024",
  },
  {
    title: "Lead Organizer – ArkNova CTF",
    desc: "Organized and conducted a 16-hour online Capture The Flag (CTF) competition, managing challenge development, infrastructure operations, and participant engagement for the cybersecurity community.",
    badge: "🚩 Organizer",
    institution: "ArkNova",
    icon: "Flag" as const,
    year: "2024",
  },
  {
    title: "IEEE Xtreme 2024",
    desc: "Achieved a national rank of 327th (India) and global rank of 932nd in the prestigious IEEE Xtreme international 24-hour competitive programming event.",
    badge: "🌐 Rank 327 (Nat) / 932 (Glob)",
    institution: "IEEE",
    icon: "Globe" as const,
    year: "2024",
  },
  {
    title: "PEC Hacks 48-Hour Hackathon",
    desc: "Selected among the Top 50 teams in a highly competitive 48-hour hackathon focused on innovation, software development, and rapid collaborative problem-solving.",
    badge: "💡 Top 50 Team",
    institution: "PEC",
    icon: "Award" as const,
    year: "2024",
  },
];

export const blogCategories = [
  "All",
  "Cybersecurity",
  "DevSecOps",
  "Cloud Computing",
  "System Design",
  "Linux",
];

export const blogPosts = [
  {
    slug: "devsecops-flask-pipeline",
    title: "Building a DevSecOps Pipeline for a Flask API",
    category: "DevSecOps",
    date: "2024-11-01",
    readTime: "8 min",
    excerpt:
      "How I integrated Bandit, Trivy, and Hadolint into GitHub Actions to catch vulnerabilities before they ship.",
  },
  {
    slug: "docker-security-trivy",
    title: "Container Security: Scanning Docker Images with Trivy",
    category: "Cybersecurity",
    date: "2024-10-15",
    readTime: "6 min",
    excerpt:
      "A practical guide to using Trivy for image vulnerability scanning in CI/CD pipelines.",
  },
  {
    slug: "intro-to-rbac",
    title: "RBAC from Scratch: Designing Role-Based Access Control",
    category: "System Design",
    date: "2024-09-20",
    readTime: "10 min",
    excerpt:
      "Breaking down role-based access control patterns with real code examples and threat modeling.",
  },
];

export const researchInterests = [
  {
    area: "Cybersecurity & Offensive Security",
    description:
      "Vulnerability research, CTF techniques, binary exploitation, and threat modeling.",
    icon: "Shield" as const,
  },
  {
    area: "Cloud Security & Zero Trust",
    description:
      "Secure cloud architectures, identity federation, secrets management, and policy-as-code.",
    icon: "Cloud" as const,
  },
  {
    area: "Secure Software Engineering",
    description:
      "DevSecOps pipelines, SAST/DAST integration, supply chain security, and secure SDLC.",
    icon: "Code" as const,
  },
  {
    area: "Applied Cryptography",
    description:
      "Encryption schemes, key management, and real-world protocol analysis.",
    icon: "Lock" as const,
  },
];

export const publications = [
  {
    title: "Artificial Intelligence in Medical Emergency Decision Making: From Traditional Triage to Intelligent Specialist Routing",
    type: "Book Chapter (Springer)",
    desc: "Contributed as a co-author to a Springer book chapter exploring the application of Artificial Intelligence in medical emergency decision-making, intelligent triage systems, and specialist routing for improved healthcare outcomes.",
    status: "Accepted for publication",
    publisher: "Springer",
    volume: "Harnessing the Power of Artificial Intelligence to Transform Healthcare Practices",
    date: "Jan 2026",
  }
];

export const intellectualProperty = [
  {
    title: "Smart Waste Stabilization Bin with Corn-Cob Composite Biofilter Wall and Sensor-Controlled Thermal Drying",
    type: "Patent Publication",
    desc: "Published Indian Patent Application proposing a smart waste stabilization system that combines biodegradable biofilter materials, sensor-based monitoring, odour control, moisture stabilization, and energy-efficient thermal drying for sustainable waste management.",
    status: "Published Patent Application",
    patentNo: "Indian Patent App. (Published)",
    date: "March 2026",
    link: "https://ipindiaservices.gov.in/publicsearch", // Recruiter link to patent document/search
  }
];


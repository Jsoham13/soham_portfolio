/**
 * Single source of truth for Soham Suhas Joshi's portfolio content.
 * Edit values here to update sections across the site without touching HTML.
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Soham Suhas Joshi",
    shortName: "Soham Joshi",
    initials: "SJ",
    badgeText: "MCA Student · Full-Stack & Gen AI",
    tagline: "Full-Stack Developer (MERN, Next.js) | MCA student exploring Generative AI",
    typingRoles: [
      "Full-Stack Developer (MERN, Next.js)",
      "MCA Student Exploring Generative AI",
      "REST API & Web Application Builder",
    ],
    heroPitch:
      "MCA candidate at Finolex Academy of Management & Technology building responsive full-stack web applications with React, Next.js, Node.js, and MongoDB, while exploring Generative AI and Vertex AI.",
    location: "Alibag, Maharashtra, India",
    email: "sohamj346@gmail.com",
    phone: "+91-8421049659",
    linkedin: "https://linkedin.com/in/sohamsuhasjoshi",
    linkedinLabel: "linkedin.com/in/sohamsuhasjoshi",
    github: "https://github.com/Jsoham13",
    githubLabel: "github.com/Jsoham13",
    resumeUrl: "./assets/Soham_Joshi_Resume.pdf", // TODO: Replace PDF in /assets/ with your final resume
    photo: "./assets/img/profile.jpg",
    siteUrl: "", // TODO: Add deployed Vercel URL e.g. "https://soham-joshi.vercel.app"
  },

  heroStats: [
    {
      value: "7.62",
      label: "MCA CGPI (up to Sem II)",
    },
    {
      value: "3",
      label: "Featured Full-Stack Projects",
    },
    {
      value: "MERN + AI",
      label: "Web Stack & Generative AI",
    },
  ],

  about: {
    eyebrow: "About Me",
    title: "Building reliable web applications with modern stacks",
    paragraphs: [
      "I am a fresher full-stack developer from Alibag, Maharashtra, focused on building practical, responsive web applications with the MERN stack and Next.js. I enjoy working across the stack—from designing RESTful APIs, MongoDB and MySQL databases, and role-based JWT authentication to crafting clean React and TypeScript interfaces.",
      "Alongside full-stack development, I am pursuing my MCA while exploring Generative AI, LLM fundamentals, prompt engineering, and Google Cloud Vertex AI. On campus, I also contribute to student initiatives through event coordination and financial management.",
    ],
    highlights: [
      "MERN Stack",
      "Next.js & TypeScript",
      "Generative AI & Vertex AI",
    ],
    quickFacts: [
      {
        icon: "pin",
        label: "Location",
        value: "Alibag, Maharashtra, India",
      },
      {
        icon: "graduation",
        label: "Education",
        value: "MCA Candidate · B.Sc. Computer Science",
      },
      {
        icon: "sparkles",
        label: "Focus",
        value: "Full-Stack Web (MERN, Next.js) & Generative AI",
      },
    ],
  },

  skills: [
    {
      category: "Languages",
      icon: "code",
      items: ["Java", "SQL", "JavaScript", "TypeScript", "Python"],
    },
    {
      category: "Backend & APIs",
      icon: "server",
      items: ["Node.js", "Express.js", "REST APIs", "JSON", "JWT Authentication"],
    },
    {
      category: "Frontend",
      icon: "layout",
      items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      category: "Databases",
      icon: "database",
      items: ["MySQL", "MongoDB"],
    },
    {
      category: "Testing & Tools",
      icon: "wrench",
      items: ["Postman", "Git", "GitHub", "VS Code", "Vercel"],
    },
    {
      category: "AI/ML",
      icon: "sparkles",
      items: ["Generative AI", "LLM Fundamentals", "Prompt Engineering", "Vertex AI"],
    },
  ],

  projectFilters: ["All", "MERN", "Next.js"],

  projects: [
    {
      id: "prescripto",
      title: "Prescripto",
      subtitle: "Healthcare Appointment Platform",
      tags: ["MERN"],
      stack: [
        "MERN",
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JWT",
        "Razorpay",
        "Stripe",
      ],
      highlights: [
        "Full-stack healthcare appointment platform with separate dashboards for patients, doctors and administrators.",
        "Designed RESTful APIs and MongoDB collections for user, appointment and doctor management.",
        "JWT-based authentication with role-based access, plus secure online payments via Razorpay and Stripe.",
      ],
      githubUrl: "https://github.com/Jsoham13/prescripto-project",
      liveUrl: "", // TODO: Add deployed Prescripto live URL
      image: "", // TODO: Add screenshot path e.g. "./assets/img/prescripto.png"
    },
    {
      id: "streamspace",
      title: "StreamSpace",
      subtitle: "Real-Time Video Conferencing",
      tags: ["Next.js"],
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Clerk",
        "Stream Video SDK",
        "Vercel",
      ],
      highlights: [
        "Real-time video conferencing platform with secure meetings, scheduling and centralized meeting management.",
        "Clerk authentication + Stream Video SDK for secure, low-latency video communication.",
        "Responsive Tailwind UI, deployed to production on Vercel.",
      ],
      githubUrl: "https://github.com/Jsoham13/streamspace_videochat",
      liveUrl: "", // TODO: Add deployed StreamSpace live URL
      image: "", // TODO: Add screenshot path e.g. "./assets/img/streamspace.png"
    },
    {
      id: "konkanexplore",
      title: "KonkanExplore",
      subtitle: "Regional Tourism Platform",
      tags: ["MERN"],
      stack: ["MERN", "React.js", "Node.js", "Express.js", "MongoDB"],
      highlights: [
        "Tourism platform showcasing destinations, accommodations and travel info for the Konkan region.",
        "RESTful APIs and responsive React interfaces for tourism content and booking workflows.",
        "MongoDB collections for destinations, accommodations and user interactions.",
      ],
      githubUrl: "https://github.com/Jsoham13/explore-kokan",
      liveUrl: "", // TODO: Add deployed KonkanExplore live URL
      image: "", // TODO: Add screenshot path e.g. "./assets/img/konkanexplore.png"
    },
  ],

  certifications: [
    {
      title: "Prompt Design in Vertex AI",
      badge: "Skill Badge",
      issuer: "Google Cloud",
      period: "Dec 2026",
      description:
        "Earned Google Cloud Skill Badge focused on crafting and refining effective prompts in Vertex AI.",
    },
    {
      title: "Introduction to Generative AI",
      badge: "Course Certificate",
      issuer: "Google Cloud",
      period: "Dec 2026",
      description:
        "Foundational training on Generative AI concepts, models, and Google Cloud AI tooling.",
    },
    {
      title: "IBM SkillsBuild Gen AI & Cloud Computing Virtual Internship",
      badge: "6-Week Virtual Internship",
      issuer: "BharatCares with AICTE & IBM SkillsBuild",
      period: "Jun–Jul 2026",
      description:
        "6 weeks: prompt engineering, LLM fundamentals, and cloud-based AI.",
    },
  ],

  leadership: [
    {
      role: "Event Coordinator",
      organization: "Excellentia 2K26",
      period: "2026",
      description:
        "Coordinated a college technical event with multiple competitions; worked with faculty and student volunteers.",
      image: "./assets/img/event-coordinator.webp",
      imageAlt: "Soham Suhas Joshi as Event Coordinator at Excellentia 2K26",
    },
    {
      role: "Finance Manager",
      organization: "Student Association of MCA (SAM)",
      period: "2026",
      description:
        "Budgeting, expense tracking and fund allocation for student activities.",
      image: "",
      imageAlt: "",
    },
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      shortDegree: "Postgraduate",
      institution: "Finolex Academy of Management & Technology",
      location: "Ratnagiri, Maharashtra",
      period: "2025–2027 (expected)",
      scoreValue: "7.62",
      scoreLabel: "CGPI (up to Sem II)",
      status: "Currently Pursuing",
    },
    {
      degree: "B.Sc. Computer Science",
      shortDegree: "Undergraduate",
      institution: "Dapoli Urban Bank Senior Science College",
      location: "Dapoli, Maharashtra",
      period: "2022–2025",
      scoreValue: "7.27",
      scoreLabel: "CGPI",
      status: "Completed",
    },
  ],

  contact: {
    eyebrow: "Get In Touch",
    title: "Let's connect and build something useful",
    subtitle:
      "Have a question about my projects, full-stack work, or MCA background? Send a message or reach out directly via email, phone, LinkedIn, or GitHub.",
    formspreeEndpoint: "", // TODO: Optional Formspree endpoint e.g. "https://formspree.io/f/your_id"
  },

  chatbot: {
    title: "Ask Soham's AI",
    subtitle: "Portfolio Assistant",
    welcomeMessage:
      "Hi! Ask me anything about Soham Suhas Joshi's projects, technical stack, education, certifications, or how to get in touch.",
    suggestedQuestions: [
      "What projects has Soham built?",
      "What is his tech stack?",
      "Is he open to internships?",
      "How can I contact him?",
    ],
  },
};

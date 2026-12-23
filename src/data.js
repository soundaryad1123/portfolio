// Edit this file to update your portfolio details, skills, or add new projects.

export const profile = {
  name: "Soundarya D",
  initials: "SD",
  role: "Artificial Intelligence & Data Science Student",
  eyebrow: "Navkis College of Engineering · Hassan",
  heroSummary:
    "Pursuing a B.E. in Artificial Intelligence and Data Science (VTU), building role-based web applications with Python, FastAPI, React, and Next.js.",
  about:
    "I'm an Artificial Intelligence and Data Science student at Navkis College of Engineering, Hassan, graduating in 2027. My projects include an AI based traffic enforcement system and AcadNexa, a campus management system.",
  education: {
    degree: "B.E. in Artificial Intelligence and Data Science",
    institution: "Navkis College of Engineering, Hassan (VTU)",
    graduation: "Expected graduation 2027",
  },
  // Set to null or remove any link you don't want displayed.
  contact: {
    email: "soundaryad1123@gmail.com",
    phone: "+91 8971226947",
    phoneHref: "+918971226947",
    github: "https://github.com/soundaryad1123",
    githubLabel: "github.com/soundaryad1123",
    linkedin: "https://www.linkedin.com/in/soundarya-d-51589831a",
    linkedinLabel: "linkedin.com/in/soundarya-d-51589831a",
  },
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const skillGroups = [
  {
    id: "ai-cv",
    title: "AI & Computer Vision",
    featured: true,
    items: [
      "YOLOv8",
      "OpenCV",
      "Object Detection",
      "Object Tracking",
      "Deep Learning",
      "OCR (Tesseract)",
    ],
    usedIn: "AI Based Traffic Enforcement System",
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "REST APIs",
      "JWT Authentication",
      "SQLAlchemy",
    ],
    usedIn: "AI Based Traffic Enforcement System · AcadNexa",
  },
  {
    id: "frontend",
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    usedIn: "AcadNexa",
  },
  {
    id: "database",
    title: "Databases",
    items: ["PostgreSQL", "SQLite"],
    usedIn: "AI Based Traffic Enforcement System · AcadNexa",
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git", "GitHub", "Docker", "ReportLab"],
    usedIn: "AI Based Traffic Enforcement System · AcadNexa",
  },
];

export const beyondCode = {
  softSkills: [
    {
      id: "communication",
      title: "Communication",
      description: "Explaining ideas clearly to teammates and guides.",
    },
    {
      id: "teamwork",
      title: "Teamwork",
      description: "Working in a four-member final-year project team.",
    },
    {
      id: "problem-solving",
      title: "Problem Solving",
      description: "Breaking a problem into smaller, testable steps.",
    },
    {
      id: "time-management",
      title: "Time Management",
      description: "Planning work around deadlines.",
    },
    {
      id: "adaptability",
      title: "Adaptability",
      description: "Picking up new tools as a project needs them.",
    },
  ],
  creativeInterests: [
    {
      id: "art",
      title: "Art",
      tone: "amber",
    },
    {
      id: "craft",
      title: "Craft",
      tone: "coral",
    },
  ],
};

// Add new project objects to this array to display them in the Projects section.
// Leave github / liveDemo as null to hide those buttons.
export const projects = [
  {
    id: "ai-traffic-enforcement",
    title: "AI Based Traffic Enforcement System",
    subtitle: "Final-year team project (4 members)",
    description:
      "A system that analyses traffic video to detect and track vehicles, estimate speed, flag overspeeding, read number plates and generate PDF challans. When it detects an ambulance, it gives it signal priority by switching the light to green.",
    result:
      "License plate detection reached 99.81% precision and 100% recall on 110 test images (119 plates).",
    features: [
      "Detects and tracks vehicles from traffic video",
      "Estimates vehicle speed and flags overspeeding",
      "Reads number plates using Tesseract OCR",
      "Generates PDF challans using ReportLab",
      "Detects ambulances and gives signal priority by switching the light to green",
    ],
    techStack: [
      "Python",
      "Flask",
      "OpenCV",
      "YOLOv8",
      "Tesseract OCR",
      "SQLite",
      "ReportLab",
    ],
    github: null,
    liveDemo: null,
  },
  {
    id: "acadnexa",
    title: "AcadNexa",
    subtitle: "College Management Portal",
    description:
      "A campus management system with admin, faculty and student portals for attendance, timetables, assessments and announcements, including a check for attendance below 75%.",
    portals: ["Admin Portal", "Faculty Portal", "Student Portal"],
    features: [
      "Role-based portals for Admin, Faculty, and Student accounts",
      "Attendance tracking across sessions with a check flagging attendance below 75%",
      "Timetable scheduling for classes, labs, and departmental plans",
      "Assessment marks recording and student progress views",
      "Campus and department announcements feed",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
    ],
    github: "https://github.com/soundaryad1123/AcadNexa",
    liveDemo: null,
  },
];

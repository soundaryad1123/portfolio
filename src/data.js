// Edit this file to update your portfolio details, skills, or add new projects.

export const profile = {
  name: "Soundarya D",
  initials: "SD",
  role: "Artificial Intelligence & Data Science Student",
  eyebrow: "Navkis College of Engineering · Hassan",
  heroSummary:
    "Pursuing a B.E. in Artificial Intelligence and Data Science (VTU), building role-based web applications with Python, FastAPI, React, and Next.js.",
  about:
    "I'm an Artificial Intelligence and Data Science student at Navkis College of Engineering, Hassan, graduating in 2027. My project AcadNexa is a role-based campus management system.",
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
    id: "languages",
    title: "Languages",
    items: ["Python", "TypeScript"],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    items: ["FastAPI"],
  },
  {
    id: "database",
    title: "Database",
    items: ["PostgreSQL"],
  },
];

// Add new project objects to this array to display them in the Projects section.
// Leave liveDemo as null to hide the Live Demo button.
export const projects = [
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

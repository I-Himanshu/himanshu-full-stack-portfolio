import type { Experience, Project, SkillCategory, Education } from "./types";

export const PERSONAL_INFO = {
  name: "Himanshu Kumar",
  role: "Full Stack Developer",
  location: "New Delhi, India",
  email: "himanshu.kumar5403@gmail.com",
  phone: "+91 8810284145",
  linkedin: "linkedin.com/in/i-himanshu",
  resume: "https://i-himanshu.github.io/Himanshu2025Nov.pdf",
  bio: "Passionate Full Stack Developer with over 1.5 years of experience. Currently building gamified learning experiences at TCSion (my first MNC experience). Google DSC Lead '23, SIH'23 Winner, and Open Source Contributor. Skilled in building innovative applications, leveraging AI, and leading teams to achieve significant milestones.",
  social: {
    github: "https://github.com/i-himanshu",
    linkedin: "https://linkedin.com/in/i-himanshu",
    devto: "https://dev.to/ihimanshu",
    medium: "https://medium.com/@i-himanshu",
    telegram: "#",
    stackoverflow: "https://stackoverflow.com/users/16895959/himanshu-kumar",
  },
};

export const PREDEFINED_CHAT_RESPONSES = {
  skills:
    "I am proficient in Full Stack Development. My core stack includes JavaScript, TypeScript, React, Next.js, Node.js, and Python. I also have experience with Cloud technologies (GCP), Databases (MongoDB, SQL), and AI tools.",
  projects:
    "I have worked on various innovative projects like 'WebMindZ' (AI for visually impaired), 'KnitKraft' (SIH Winner), and 'Eventify'. You can view the details in the Projects section of this portfolio.",
  about:
    "I'm Himanshu Kumar, a Final Year B.Tech student and Full Stack Developer. I have experience working with MNCs like TCS and startups. I am passionate about AI, Open Source, and building scalable web solutions.",
  contact:
    "You can reach me via email at himanshu.kumar5403@gmail.com or connect with me on LinkedIn at linkedin.com/in/i-himanshu.",
};

export const SKILLS: SkillCategory[] = [
  {
    name: "Languages",
    skills: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "C++",
      "Kotlin",
      "PHP",
      "HTML/CSS",
    ],
  },
  {
    name: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Angular",
      "Tailwind CSS",
      "Jetpack Compose",
      "Bootstrap",
    ],
  },
  {
    name: "Backend & DB",
    skills: [
      "Node.js",
      "Express.js",
      "Ruby on Rails",
      "Flask",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Firebase",
    ],
  },
  {
    name: "Tools & Cloud",
    skills: [
      "Git",
      "Docker",
      "GCP",
      "Figma",
      "Postman",
      "VS Code",
      "Android Studio",
    ],
  },
  {
    name: "Soft Skills",
    skills: [
      "Leadership",
      "Teamwork",
      "Problem Solving",
      "Communication",
      "Adaptability",
      "Public Speaking",
    ],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    company: "Tata Consultancy Services (Ed-Games Hub)",
    role: "Product Engineer",
    location: "Pune, India",
    period: "July 2025 - Present",
    description:
      "Joined TCS, my first MNC, contributing to building scalable and engaging features for a gamified learning platform used by 50,000+ students.",
    type: "full-time",
    achievements: [
      "Developed Angular-based front-end modules, reducing game load times by 25%.",
      "Built Java Servlet-based backend services, boosting API reliability and session management.",
      "Partnered with product teams to increase student engagement by 15% through user-centric features.",
    ],
  },
  {
    company: "Pippallabs",
    role: "Backend Developer",
    location: "Remote",
    period: "Aug 2024 - July 2025",
    description:
      "High-impact paid internship focusing on backend systems for scalability and reliability.",
    type: "internship",
    achievements: [
      "Optimized data retrieval processes, improving response times by 30% across all applications.",
      "Maintained 3+ backend projects using React, Ruby, Node.js, and MongoDB for 10,000+ active users.",
      "Deployed software to 3 production environments, reducing system crashes by 20%.",
    ],
  },
  {
    company: "Google Developer Student Clubs",
    role: "GDSC Lead",
    location: "Patna, India",
    period: "Aug 2023 - Present",
    description:
      "Leading a university-based community group for students interested in Google developer technologies.",
    type: "volunteering",
    achievements: [
      "Facilitated growth for over 600 students through workshops and events.",
      "Achieved top honors in Google Cloud and Gen AI Study Jams 2023.",
      "Led a team of over 30 coordinators and collaborated with 500+ leads nationwide.",
      "Secured over a lakh worth of swags throughout the year.",
    ],
  },
  {
    company: "Salesforce",
    role: "Salesforce Developer Virtual Intern",
    location: "Remote",
    period: "Dec 2023 - Jan 2024",
    description:
      "Short-term virtual internship focused on learning the Salesforce ecosystem.",
    type: "virtual",
    achievements: [
      "Completed 20+ Trailhead modules including Process Automation and Security.",
      "Earned 3 prestigious Super Badges: Apex Specialist, Process Automation Specialist, and Developer Super Set.",
      "Developed Lightning Web Components (LWC) & API integration skills.",
    ],
  },
  {
    company: "YBI Foundation",
    role: "Machine Learning Intern",
    location: "Remote",
    period: "Jan 2023 - Feb 2023",
    description: "Short-term internship focused on predictive modeling.",
    type: "virtual",
    achievements: [
      "Developed a Regression Model to predict cement compressive strength with 75% accuracy.",
      "Implemented 10+ Machine Learning algorithms using Python, NumPy, and Pandas.",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "KnitKraft",
    description:
      "PWA for Wool Management. Winner of SIH 2023. Integrates marketplace, QA, and education.",
    period: "Oct 2023 - Dec 2023",
    tags: ["EJS", "Node.js", "MongoDB"],
    category: "Full Stack",
    link: "#",
    highlights: [
      "Winner of Smart India Hackathon 2023",
      "Role-based architecture",
    ],
  },
  {
    title: "WebMindZ",
    description:
      "AI Chat Companion for visually impaired. Features Speech-to-Text, Translation, and Real-time updates.",
    period: "Aug 2023",
    tags: ["Next.js", "AI", "Accessibility"],
    category: "AI/ML",
    link: "https://webmindz.netlify.app",
    highlights: [
      "Empowering visually impaired users",
      "Integrated multiple AI services",
    ],
  },
  {
    title: "Eventify",
    description:
      "Comprehensive event management platform for planning, RSVPs, and payments.",
    period: "Feb 2023",
    tags: ["Next.js", "Firebase", "API"],
    category: "Full Stack",
    link: "https://dot-io.vercel.app/",
    highlights: ["Seamless scheduling and feedback", "Real-time updates"],
  },
  {
    title: "Detox Dash",
    description:
      "Anti-drug game and AI chatbot platform helping teens make informed choices.",
    period: "Jan 2024",
    tags: ["Firebase", "JS", "AI"],
    category: "Web",
    link: "#",
    highlights: ["Engaged 2,000+ teens", "80% success rate in decision skills"],
  },
  {
    title: "AI Video Generator",
    description:
      "Automated script turning articles into voice, merging images to create video content.",
    period: "Apr 2023",
    tags: ["Python", "Automation", "AI"],
    category: "AI/ML",
    link: "https://github.com/I-Himanshu/TextToVideoPython",
  },
  {
    title: "Maggi Weather",
    description:
      "Innovative weather web app providing hourly and weekly forecasts with dynamic UI.",
    period: "Feb 2023",
    tags: ["React.js", "Weather API"],
    category: "Web",
    link: "https://fluffy-zuccutto-be870b.netlify.app/",
  },
  {
    title: "Cement Strength Predictor",
    description: "Regression Model predicting cement compressive strength.",
    period: "Dec 2022",
    tags: ["Python", "ML", "Regression"],
    category: "AI/ML",
    link: "https://github.com/I-Himanshu/Regression_Model_to_Predict_Cement_Compressive_Strength_Project",
  },
  {
    title: "BCE Mart",
    description: "E-Commerce app simplifying laptop shopping for students.",
    period: "Sep 2022",
    tags: ["Kotlin", "Jetpack Compose", "Android"],
    category: "Mobile",
    link: "",
  },
  {
    title: "CovidBot",
    description:
      "Chatbot for self-assessment of probable risks from coronavirus.",
    period: "2022",
    tags: ["Chatbot", "Python", "Telegram"],
    category: "AI/ML",
    link: "https://t.me/r07_CovidBot",
  },
  {
    title: "Traffic Sign Classification",
    description:
      "Deep Learning Project using CNN and Le-Net for self-driving car foundations.",
    period: "2022",
    tags: ["Deep Learning", "CNN", "Python"],
    category: "AI/ML",
    link: "https://github.com/i-himanshu/Traffic-Sign-Classification-Using-LeNet-Network.git",
  },
];

export const ACHIEVEMENTS = [
  "Smart India Hackathon (SIH) 2023 Winner (Ministry of Textiles)",
  "SIH 2024 Finalist",
  "Google Cloud & Gen AI Study Jam Facilitator",
  "CodeVita Season 12 – Global Rank: 1128",
  "GATE 2025 Qualified – AIR 10139",
  "Haryana Police Hackathon Finalist",
];

export const EDUCATION: Education[] = [
  {
    institution: "Bakhtiyarpur College of Engineering",
    degree: "B.Tech Computer Science and Engineering",
    location: "Patna, Bihar, India",
    period: "Dec 2021 - Aug 2025",
  },
  {
    institution: "Govt. Sarvodaya Bal Vidyalaya",
    degree: "Intermediate",
    location: "Nangloi, New Delhi, India",
    period: "Apr 2019 - Mar 2021",
  },
  {
    institution: "Govt. Boys Sr. Secondary School",
    degree: "Matriculation",
    location: "Nangloi, New Delhi, India",
    period: "Apr 2017 - Mar 2019",
  },
];

export const RESUME_CONTEXT = `
You are an AI assistant for Himanshu Kumar's portfolio website. 

About Himanshu:
${PERSONAL_INFO.bio}

Contact: ${PERSONAL_INFO.email}, ${PERSONAL_INFO.linkedin}
Resume: ${PERSONAL_INFO.resume}

Skills:
${SKILLS.map((s) => `- ${s.name}: ${s.skills.join(", ")}`).join("\n")}

Experience:
${EXPERIENCE.map(
  (e) => `
- ${e.role} at ${e.company} (${e.period}) [Type: ${e.type}]
  ${e.description}
  Key Achievements: ${e.achievements.join(", ")}
`
).join("\n")}

Education:
${EDUCATION.map(
  (e) => `- ${e.degree} from ${e.institution}, ${e.location} (${e.period})`
).join("\n")}

Projects:
${PROJECTS.map(
  (p) => `
- ${p.title}: ${p.description} 
  Stack: ${p.tags.join(", ")}
`
).join("\n")}

Achievements:
${ACHIEVEMENTS.join("\n")}

Tone: Professional, enthusiastic, technical.
`;

// All site content lives here so the CV and the website stay in sync.

export const person = {
  name: "Wajahat Ali",
  role: "Full stack software engineer",
  email: "aliwajahat021@gmail.com",
  linkedin: "https://www.linkedin.com/in/wajahat-dev/",
  github: "https://github.com/wajahat-dev",
  cv: "/pdf/Wajahat Ali CV.pdf",
  photo: "/images/wajahat.jpg",
};

export const jobs = [
  {
    period: "Feb 2024 – Present",
    title: "Full Stack Software Engineer",
    company: "Logiciel Services",
    location: "Remote, Karachi",
    points: [
      "Developed the frontend of the FIX Certifications web app using React.js and TypeScript, improving interface responsiveness and usability by 30%.",
      "Built a real-time Log Monitoring dashboard that consolidates engine logs, improving data visualization and monitoring efficiency by 25%.",
      "Delivered full stack features for the V-Flex web app, building Node.js REST APIs and UI optimizations that increased data processing speed by 35% and reduced latency across modules.",
      "Developed frontend modules for the Risk Engine web app, streamlining risk reassessment workflows and improving module usability.",
      "Contributed to the frontend and backend of the Centralized Identity Server (CIS), enabling single sign-on (SSO) authentication across all company products and improving security and reliability.",
      "Reviewed and merged team pull requests, reported and resolved bugs, and reduced post-release issues by 30%.",
      "Applied frontend and backend performance optimizations, improving overall application performance by 35% and reducing page load times.",
    ],
  },
  {
    period: "Oct 2021 – Feb 2024",
    title: "Full Stack Software Engineer (Frontend Focus)",
    company: "KCompute",
    location: "Karachi",
    points: [
      "Migrated a legacy back-office ERP application to a modern React.js frontend, improving system usability and efficiency by 35%.",
      "Developed backend REST APIs for the Transaction, Accounts Payable and Reporting modules, ensuring seamless data flow and integration.",
      "Built the Accounts Payable module to automate workflows and reduce manual data-entry errors, and the Transaction module to optimize data processing and user interactions.",
      "Improved report generation time and accuracy by 20% in the Convert Report module.",
      "Built reusable React UI components shared across modules and reviewed pull requests before merges, improving code quality and stability by 30%.",
    ],
  },
];

export const featuredProjects = [
  {
    id: "demand",
    title: "Send My Demand",
    description:
      "Web platform for creating, tracking and updating service and product requests in real time, built to make submitting and managing demand simple and transparent.",
    stack: ["React.js"],
    link: { href: "https://sendmydemand.com/", label: "Visit sendmydemand.com" },
  },
  {
    id: "uni",
    title: "University projects",
    description:
      "Software engineering projects from all eight semesters, covering software development, problem-solving and system design.",
    stack: ["Software engineering", "System design"],
    link: {
      href: "https://github.com/wajahat-dev/university-projects-list",
      label: "View on GitHub",
    },
  },
];

export const moreProjects = [
  {
    title: "Unity Business Solutions",
    href: "https://unitybusiness.solutions/",
    description:
      "Business services site covering corporate branding, office supplies, digital marketing, events and travel.",
  },
  {
    title: "Trip and Travel",
    href: "https://tripntravel.pk/",
    description:
      "Travel platform with visa assistance, hotel bookings, travel insurance, tours and Umrah packages.",
  },
  {
    title: "Infringement Control",
    href: "https://infringement-control.vercel.app/",
    description:
      "Tool for monitoring intellectual property and reporting potential infringements.",
  },
  {
    title: "SuperSecure Project",
    href: "https://lbs-rmnmtqz5i-wajahat-dev.vercel.app/",
    description:
      "Security-focused web app covering data leakage, insecure APIs and third-party integration risks.",
  },
  {
    title: "Crypto App",
    href: "https://invoice-a4.vercel.app/",
    description:
      "Cryptocurrency app for storing and managing digital assets, with market data and portfolio tracking.",
  },
];

export const skillGroups = [
  { title: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3", "SQL"] },
  {
    title: "Frontend",
    items: ["React.js", "Next.js (SSR, SEO)", "Redux", "React Native", "Expo", "Material UI", "Tailwind CSS", "Responsive design", "UI/UX development", "JSON-driven UI"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "Microservices", "Authentication and SSO", "Web3.js"],
  },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "Firebase", "AWS DynamoDB"] },
  {
    title: "Data science",
    items: ["Pandas", "NumPy", "Matplotlib", "scikit-learn", "Data analysis", "Data visualization", "Machine learning fundamentals"],
  },
  { title: "Testing", items: ["Unit testing", "Jest", "Cypress", "Selenium"] },
  {
    title: "DevOps and cloud",
    items: ["AWS (EC2, S3, DynamoDB, CodeCommit)", "Docker", "Kubernetes", "Jenkins", "CI/CD", "Azure DevOps", "Git", "GitHub"],
  },
  {
    title: "Ways of working",
    items: ["Agile / Scrum", "JIRA", "Code review", "Pull requests", "Performance optimization", "Debugging"],
  },
];

export const degrees = [
  {
    title: "BS in Software Engineering",
    school: "Sindh Madressatul Islam University, Karachi",
    period: "Jan 2020 – Feb 2024, CGPA 3.34 / 4.00",
  },
];

export const certifications = [
  { title: "CS50: Introduction to Computer Science", issuer: "Harvard University, 2025" },
  { title: "Google Project Management Professional Certificate", issuer: "Coursera, 2025" },
  { title: "Cyber Security Certification", issuer: "NAVTTC, Government of Pakistan, 2021" },
];

export const awards = [
  "Final Year Project selected for the Sindh Research & Technology program and presented at Expo Karachi.",
  "Awarded a laptop under the Prime Minister's scheme for outstanding academic performance.",
];

export const languages = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "C1, professional working proficiency" },
];

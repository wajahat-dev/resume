// All site content lives here so the CV and the website stay in sync.

export const person = {
  name: "Wajahat Ali",
  role: "Frontend engineer · React.js · TypeScript",
  email: "aliwajahat021@gmail.com",
  linkedin: "https://www.linkedin.com/in/wajahat-dev/",
  github: "https://github.com/wajahat-dev",
  cv: "/pdf/Wajahat Ali CV.pdf",
  photo: "/images/wajahat.jpg",
};

export const jobs = [
  {
    period: "Feb 2024 – Present",
    title: "Software Engineer",
    company: "Logiciel Services",
    location: "Karachi",
    points: [
      "Built the frontend of a FIX protocol certification platform for trading clients with React.js and TypeScript, improving interface responsiveness and usability by 30%.",
      "Developed a real-time Log Monitoring dashboard that consolidates engine logs into one interface, improving data visualization and monitoring efficiency by 25%.",
      "Applied frontend performance optimizations that improved overall application performance by 35% and reduced page load times.",
      "Delivered frontend features and UI optimizations for an ERP / business web app, improving UI performance and reducing load times across modules.",
      "Developed frontend modules for a fintech risk assessment platform, streamlining risk reassessment workflows and improving module usability.",
      "Developed the frontend of a company-wide SSO / login portal with multi-language support and white-labelling, enabling single sign-on across all company products.",
      "Reviewed and merged team pull requests and resolved bugs, reducing post-release issues by 30%.",
      "Used AI coding tools (GitHub Copilot, Claude) to speed up component development, debugging and unit test writing.",
      "Serve as the team's Scrum Champion, promoting Agile / Scrum practices across sprints.",
    ],
  },
  {
    period: "Oct 2021 – Feb 2024",
    title: "Software Engineer",
    company: "KCompute",
    location: "Karachi",
    points: [
      "Migrated a legacy FoxPro-based back-office ERP application to a modern React.js frontend, improving system usability and efficiency by 35%.",
      "Built reusable React UI components shared across modules, and reviewed pull requests before merges, improving code quality and stability by 30%.",
      "Developed the Accounts Payable and Transaction module interfaces to automate workflows, reduce manual data-entry errors and improve user interactions.",
      "Integrated REST APIs for the Transaction, Accounts Payable and Reporting modules into the React frontend, ensuring seamless data flow.",
      "Improved report generation time and accuracy by 20% in the Convert Report module.",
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
  {
    title: "Frontend",
    items: ["React.js", "TypeScript", "JavaScript (ES6+)", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Material UI", "Responsive design", "UI/UX development", "Reusable component design"],
  },
  { title: "Mobile", items: ["React Native", "Expo"] },
  {
    title: "Data and UI integration",
    items: ["REST APIs", "GraphQL", "JSON-driven UI (JSON Mock Server)", "Real-time dashboards", "Data visualization", "Authentication and SSO"],
  },
  {
    title: "Performance and quality",
    items: ["Performance optimization", "Page-load reduction", "Debugging", "Unit testing", "Jest", "Cypress", "Selenium", "Code review"],
  },
  {
    title: "AI-assisted development",
    items: ["GitHub Copilot", "ChatGPT", "Claude", "Code generation", "Debugging", "Refactoring", "Test writing"],
  },
  {
    title: "Tools and DevOps",
    items: ["Git", "GitHub", "CI/CD", "Jenkins", "Docker", "AWS (EC2, S3)", "JIRA", "Agile / Scrum"],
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

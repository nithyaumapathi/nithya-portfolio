export const site = {
  name: "Nithya Umapathi",
  role: "Software Engineer",
  title: "Software Engineer & Freelancer",
  focus: "AWS • Microservices • System Design • AI & Generative AI",
  focusNote: "Passionate about AI and generative AI — currently learning and exploring LLM-powered workflows and AI-assisted development.",
  location: "Chennai, India",
  relocation: "Open to Relocation & International Opportunities",
  phone: "+91 9486645766",
  email: "nithyaumapathi2000@gmail.com",
  linkedin: "https://linkedin.com/in/nithya-umapathi-b543001bb",
  github: "https://github.com/nithyaumapathi",
  resumePath: "/Nithya-Umapathi-Resume.pdf",
  summary:
    "Software Engineer with 2.5+ years of experience developing scalable enterprise applications using Java, Spring Boot, Angular, MySQL, REST APIs, and Microservices. Experienced in Banking and Healthcare domains with a focus on product development, performance optimization, and production support. Pursuing expertise in AWS Cloud and System Design.",
  tagline:
    "Software Engineer with 2.5+ years building scalable enterprise applications in Banking & Healthcare — focused on microservices, performance optimization, and AWS cloud readiness.",
  freelancer:
    "Available for freelance web development — building responsive, production-ready sites with modern stacks and AWS deployment.",
  openSource:
    "Actively contributing to open-source projects on GitHub through pull requests and collaborative development.",
};

export const experience = [
  {
    company: "Intellect Design Arena",
    title: "Full-Stack Developer",
    location: "Chennai, India",
    start: "May 2025",
    end: "Present",
    highlights: [
      "Engineered 5+ enterprise financial modules using Java, JSP, and MySQL within a microservices architecture.",
      "Optimized backend workflows and REST APIs, improving response time by 35%.",
      "Refactored legacy components, reducing technical debt and improving maintainability by 30%.",
      "Created reusable UI components, reducing frontend development effort by 25%.",
      "Resolved critical production issues and implemented preventive fixes, reducing recurring defects by 40%.",
      "Collaborated with cross-functional teams to deliver 15+ feature enhancements and releases.",
    ],
  },
  {
    company: "MKS Vision Pvt Ltd",
    title: "Software Developer",
    location: "Coimbatore, India",
    start: "Nov 2023",
    end: "Apr 2025",
    highlights: [
      "Delivered 3+ full-stack web applications using Java, REST APIs, HTML, CSS, and JavaScript.",
      "Integrated 10+ third-party APIs to enhance system functionality and interoperability.",
      "Optimized SQL queries and database indexing, improving data retrieval performance by 40%.",
      "Improved application performance by 50% through backend optimization and efficient data processing.",
      "Reduced development cycle time by 25% by implementing reusable service components.",
      "Contributed to CI/CD pipelines using Jenkins, supporting 20+ production deployments.",
    ],
    recognition:
      "Best Performer Award — Honored by the COO for exceptional performance, technical contribution, and consistent delivery excellence.",
  },
  {
    title: "Automated File Validation & Reporting System",
    techStack: "Python | React | MongoDB | Cron | SendGrid API",
    start: "Nov 2023",
    end: "Apr 2025",
    isProject: true,
    highlights: [
      "Developed an automated system to validate Excel records against local files and detect mismatches.",
      "Executed Python backend logic with a React-based interface for controlled report generation.",
      "Integrated SendGrid API and MongoDB for automated reporting and audit logging.",
      "Implemented exception handling and cron scheduling, ensuring 100% on-time reporting and reducing manual effort by 90%.",
    ],
  },
];

export const education = [
  {
    school: "Anna University, MIT Campus",
    degree: "B.E. Computer Science and Engineering",
    when: "May 2023",
    location: "Chennai, India",
    details: ["CGPA: 8.2/10"],
  },
];

export const skills = [
  {
    group: "Programming Languages",
    items: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    group: "Frontend Technologies",
    items: ["Angular", "React", "HTML5", "CSS3", "JSP"],
  },
  {
    group: "Backend Technologies",
    items: ["Spring Boot", "REST APIs", "Microservices", "Node.js"],
  },
  {
    group: "Databases",
    items: ["MySQL", "MongoDB", "Oracle Database"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS (EC2, S3, IAM, RDS, VPC)", "Docker", "Jenkins", "Git", "Maven", "CI/CD"],
  },
  {
    group: "Testing & Automation",
    items: ["Selenium WebDriver", "TestNG", "Cucumber (BDD)", "Postman", "REST API Testing"],
  },
];

export const certifications = [
  {
    name: "AWS Certified Solutions Architect – Associate (SAA-C03)",
    status: "Preparation in Progress",
  },
  {
    name: "AI Engineering Bootcamp – Udemy",
    status: "In Progress",
  },
];

export const achievements = [
  "Best Performer Award — Honored by the COO at MKS Vision Pvt Ltd for exceptional performance, technical contribution, and consistent delivery excellence.",
  "1st Prize – Technical Symposium, Apr 2020",
];

export const coreCompetencies = [
  "Full-Stack Development",
  "Backend Engineering",
  "Microservices Architecture",
  "Cloud-Native Applications",
  "AI-Assisted Development",
];

export const projects = [
  {
    title: "Earth Movers",
    slug: "earth-movers",
    category: "Freelance",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "AWS Amplify"],
    summary:
      "Responsive startup company website built as a freelance project — modern landing pages, feature sections, and contact flows deployed on AWS Amplify with CI/CD.",
    impact: [
      "Built with Next.js App Router, TypeScript, and Tailwind CSS for a fully responsive experience.",
      "Deployed to AWS Amplify with CI/CD — automatic builds on every push to main.",
    ],
    images: [
      {
        src: "/projects/earth-movers/live-website.png",
        caption: "Live website deployed on AWS Amplify",
      },
      {
        src: "/projects/earth-movers/github-repo.png",
        caption: "GitHub repository & project structure",
      },
      {
        src: "/projects/earth-movers/github-readme.png",
        caption: "README with tech stack & features",
      },
      {
        src: "/projects/earth-movers/aws-amplify.png",
        caption: "AWS Amplify CI/CD deployment dashboard",
      },
    ],
    links: [
      { label: "Live site", href: "https://main.d2jvpfm58eegef.amplifyapp.com", external: true },
      { label: "GitHub", href: "https://github.com/nithyaumapathi/Earth-Movers", external: true },
    ],
  },
  {
    title: "Automated File Validation & Reporting System",
    slug: "automated-file-report-sender",
    category: "Internal",
    tech: ["Python", "React", "MongoDB", "Cron", "SendGrid API"],
    summary:
      "Internal automation system developed at MKS Vision to validate Excel records against local files, detect mismatches, and send scheduled reports.",
    impact: [
      "Reduced manual effort by 90% with cron scheduling and exception handling for 100% on-time reporting.",
      "Integrated SendGrid API and MongoDB for automated reporting and audit logging.",
    ],
    note: "Built for internal company use — source code and deployment are not public.",
  },
  {
    title: "This Portfolio (AWS-ready)",
    slug: "portfolio-aws-ready",
    category: "Personal",
    tech: ["React", "React Router", "Tailwind CSS"],
    summary:
      "A clean, multi-page portfolio designed for recruiters — easy to deploy to AWS (S3 + CloudFront).",
    impact: ["Responsive layout, accessible navigation, and recruiter-friendly structure."],
  },
];

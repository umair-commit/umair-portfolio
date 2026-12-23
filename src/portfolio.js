/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: true, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Umair Malik | Full-Stack AI Engineer",
  description:
    "Full-Stack AI Engineer focused on building reliable web applications and production AI systems with Next.js, NestJS, TypeScript, PostgreSQL, Python, AWS S3, Docker, LLM/RAG, and agentic workflows.",
  og: {
    title: "Umair Malik | Full-Stack AI Engineer",
    type: "website",
    url: "https://www.linkedin.com/in/umair-malik-301773260/",
  },
};

//Home Page
const greeting = {
  title: "Umair Malik",
  logo_name: "UmairMalik",
  nickname: "Full-Stack AI Engineer",
  subTitle:
    "Full-Stack AI Engineer focused on building reliable web applications and production AI systems (Next.js, NestJS, TypeScript, PostgreSQL, Python, AWS S3, Docker, LLM/RAG, agentic workflows).",
  resumeLink: "https://www.linkedin.com/in/umair-malik-301773260/",
  portfolio_repository: "https://github.com/umair-commit",
  githubProfile: "https://github.com/umair-commit",
};

const socialMediaLinks = [
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/umair-malik-301773260/",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Github",
    link: "https://github.com/umair-commit",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "Gmail",
    link: "mailto:um83414@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
];

const skills = {
  data: [
    {
      title: "AI Engineering & Agentic Systems",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Designing and shipping production LLM/RAG pipelines with retrieval, evaluation, and guardrails",
        "⚡ Building multi-step agentic workflows and tool-calling backends in Python and TypeScript",
        "⚡ Integrating vector search, structured outputs, and observability into real-world products",
      ],
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "ion-logo-python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "logos-pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Tensorflow",
          fontAwesomeClassname: "logos-tensorflow",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "LLMs & RAG",
          fontAwesomeClassname: "simple-icons:openai",
          style: {
            color: "#412991",
          },
        },
      ],
    },
    {
      title: "Full-Stack Web Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive, type-safe web applications with Next.js, React, and TypeScript",
        "⚡ Architecting scalable backend APIs and business logic using NestJS and Node.js",
        "⚡ Designing relational and document data models in PostgreSQL and MongoDB",
      ],
      softwareSkills: [
        {
          skillName: "Next.js",
          fontAwesomeClassname: "simple-icons:nextdotjs",
          style: {
            color: "#000000",
          },
        },
        {
          skillName: "React",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "TypeScript",
          fontAwesomeClassname: "simple-icons:typescript",
          style: {
            color: "#3178C6",
          },
        },
        {
          skillName: "NestJS",
          fontAwesomeClassname: "simple-icons:nestjs",
          style: {
            color: "#E0234E",
          },
        },
        {
          skillName: "Node.js",
          fontAwesomeClassname: "simple-icons:nodedotjs",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
      ],
    },
    {
      title: "Cloud & DevOps Infrastructure",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ Containerizing full-stack and AI services with Docker for reproducible deployments",
        "⚡ Managing object storage, media pipelines, and cloud infrastructure on AWS S3",
        "⚡ Setting up CI/CD workflows, automated testing, and production monitoring",
      ],
      softwareSkills: [
        {
          skillName: "AWS S3",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "GitHub Actions",
          fontAwesomeClassname: "simple-icons:githubactions",
          style: {
            color: "#2088FF",
          },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [],
};

const degrees = {
  degrees: [
    {
      title: "University of Mianwali",
      subtitle: "BS in Information Technology (4-year) — CGPA 3.47",
      logo_path: "education.svg",
      alt_name: "University of Mianwali",
      duration: "2020 - 2024",
      descriptions: [
        "⚡ Graduated in 2024 with a 4-year Bachelor of Science in Information Technology (CGPA 3.47).",
        "⚡ Core coursework in Data Structures, Algorithms, Database Systems, Operating Systems, Software Engineering, and Web Technologies.",
        "⚡ Participated in Namal Codex 2024 Coding Competition organized by Namal Computing Society (May 2024).",
      ],
      website_link: "https://umw.edu.pk/",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "DevOps Engineering Course",
      subtitle: "- Zynex Solutions (April 2026) | Credential ID: ZS-2678-0363",
      logo_path: "cloud_infrastructure.svg",
      certificate_link: "https://www.linkedin.com/in/umair-malik-301773260/",
      alt_name: "Zynex Solutions",
      color_code: "#0C9D5899",
    },
    {
      title: "Participant – Namal Codex 2024",
      subtitle: "- Namal Computing Society (May 2024)",
      logo_path: "developerActivity.svg",
      certificate_link: "https://www.linkedin.com/in/umair-malik-301773260/",
      alt_name: "Namal Computing Society",
      color_code: "#1F70C199",
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work and Internships",
  description:
    "Full-Stack AI Engineer based in Islamabad, Pakistan (originally from Mianwali). Experienced in building production web applications, backend APIs, LLM/RAG integrations, and agentic workflows.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Full-Stack AI Engineer (Freelance / Remote)",
          company: "Independent / Remote",
          company_url: "https://www.linkedin.com/in/umair-malik-301773260/",
          logo_path: "developerActivity.svg",
          duration: "Oct 2026 - Present",
          location: "Remote (Islamabad, Pakistan)",
          description:
            "Collaborating remotely with clients and product teams to design, build, and ship production web apps, LLM/RAG integrations, and agentic workflows using Next.js, NestJS, TypeScript, PostgreSQL, Python, AWS S3, and Docker.",
          color: "#000000",
        },
        {
          title: "MERN Stack Developer",
          company: "Raeesa Marketing Agency",
          company_url: "https://www.linkedin.com/in/umair-malik-301773260/",
          logo_path: "fullstack.svg",
          duration: "Jan 2025 - Jul 2025",
          location: "Pakistan",
          description:
            "Developed and maintained backend APIs, core business logic, and MongoDB data models for client-facing web applications.",
          color: "#0879bf",
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "MERN Stack Developer (Paid Onsite Intern)",
          company: "Nexus Berry",
          company_url: "https://www.linkedin.com/in/umair-malik-301773260/",
          logo_path: "jsFramework.svg",
          duration: "Sep 2024 - Nov 2024",
          location: "Lahore, Pakistan",
          description:
            "Built full-stack features with MongoDB, Express, React, and Node.js during a paid onsite internship, collaborating on REST APIs and responsive UI components.",
          color: "#9b1578",
        },
        {
          title: "Frontend / Web Intern",
          company: "Novelty Soft",
          company_url: "https://www.linkedin.com/in/umair-malik-301773260/",
          logo_path: "programmer.svg",
          duration: "Jun 2023 - Sep 2023",
          location: "Pakistan",
          description:
            "Implemented responsive frontend interfaces and web components, focusing on clean markup, styling, and cross-browser compatibility.",
          color: "#181717",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Full-stack web applications and production AI systems built with Next.js, NestJS, TypeScript, PostgreSQL, Python, AWS S3, Docker, LLM/RAG pipelines, and agentic workflows.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Technical notes and engineering write-ups.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "programmer.svg",
    description:
      "Based in Islamabad, Pakistan (originally from Mianwali). Reach out for Full-Stack AI Engineering, Next.js/NestJS web applications, or LLM/RAG and agentic workflow projects.",
  },
  blogSection: {
    title: "LinkedIn",
    subtitle:
      "Connect with me on LinkedIn for project inquiries, engineering discussions, and updates.",
    link: "https://www.linkedin.com/in/umair-malik-301773260/",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Location",
    subtitle: "Islamabad, Pakistan (Originally from Mianwali)",
    locality: "Islamabad",
    country: "Pakistan",
    region: "Islamabad Capital Territory",
    postalCode: "44000",
    streetAddress: "Islamabad",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.google.com/?q=Islamabad,Pakistan",
  },
  phoneSection: {
    title: "Phone",
    subtitle: "+92 307 6699182",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};

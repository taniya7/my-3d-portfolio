import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  jio,
  shopify,
  admindashboard,
  aiimagegenerator,
  rawggaming,
  jugnibeauty,
  phenominaal,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Front End Developer",
    icon: creator,
  },
    {
    title: "Shopify Developer",
    icon: backend,
  },
      {
    title: "Wix Developer",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux",
    icon: redux,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Figma",
    icon: figma,
  },
  {
    name: "Typescript",
    icon: typescript,
  },
];

const experiences = [
  {
    title: "Software Engineer",
    company_name: "Reliance JIO",
    icon: jio,
    iconBg: "#383E56",
    date: "Jan 2024 - Present",
    points: [
      "Developed a responsive monitoring dashboard that enhanced operational efficiency by 15% through real-time data tracking and proactive monitoring of AirFiber order statistics.",
      "Designed and built tools to automate critical processes, reducing manual efforts and improving issue detection and resolution time by 20%, resulting in faster workflows.",
      "Implemented visual representations for actionable insights and collaborated with cross-functional teams to deliver efficient, scalable solutions.",
    ],
  },
  {
    title: "Web Developer Intern",
    company_name: "Tiru LLC + Dexo Media",
    icon: shopify,
    iconBg: "#383E56",
    date: "Jan 2022 - Dec 2023",
    points: [
      "Developed and designed eCommerce websites on Shopify platform featuring responsiveness and meeting client requirements through customized features.",
      "Optimized eCommerce functionality by integrating payment gateways, enhancing SEO, and improving site performance using asset optimization and lazy loading techniques.",
      "Worked on projects including phenominaal.com and jugnibeauty.com, ensuring seamless shopping experiences and boosting conversions.",
    ],
  },
];

const projects = [
  {
    name: "Admin Dashboard UI",
    description:
      "Developed a responsive admin dashboard featuring interactive charts, to-do calendar and dynamic data tables for managing products, users and orders. Implemented slide-sheet panels for smooth in-place editing, enhancing workflow efficiency and intuitive user experience.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "shadcnui",
        color: "green-text-gradient",
      },
      {
        name: "recharts",
        color: "pink-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "orange-text-gradient",
      },
    ],
    image: admindashboard,
    source_code_link: "https://admin-dashboard-gilt-beta.vercel.app/",
  },
  {
    name: "AI Image Creation and Community Hub",
    description:
      "Developed a responsive full-stack web application using Stability AI to generate images from user prompts with functionality to share creations within a community. Designed a Community Page for exploring AI-generated images in a searchable grid and a Create Page with features like custom prompts and random generator.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
      {
        name: "express",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "orange-text-gradient",
      },

    ],
    image: aiimagegenerator,
    source_code_link: "https://ai-image-generator-two-rho.vercel.app/",
  },
  {
    name: "RAWG Clone – Game Discovery App",
    description:
      "Developed a mini version of the RAWG gaming website featuring search, filtering and dynamic card-based game listings with responsive UI. Implemented real-time API integration, dark/light mode toggling and navigation to enhance user engagement, optimized for performance using efficient state management.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "redux",
        color: "green-text-gradient",
      },
      {
        name: "chakraui",
        color: "pink-text-gradient",
      },
    ],
    image: rawggaming,
    source_code_link: "https://gamify-app-tau.vercel.app/",
  },
  {
    name: "Shopify Storefront – Phenominaal",
    description:
"Developed a custom Shopify storefront for Phenominaal, an online footwear store, featuring a responsive design and seamless user experience. Implemented product filtering, dynamic search functionality, and integrated payment gateways to enhance customer engagement and drive sales.",
    tags: [
      {
        name: "shopify",
        color: "blue-text-gradient",
      },
      {
        name: "liquid",
        color: "green-text-gradient",
      },
      {
        name: "featureintegration",
        color: "pink-text-gradient",
      },
    ],
    image: phenominaal,
    source_code_link: "https://phenominaal.com",
  },
  {
    name: "Shopify Storefront – Jugni Beauty",
    description:
      "Developed a custom Shopify storefront for Jugni Beauty, an online ayurvedic cosmetics store, featuring a responsive design and seamless user experience. Implemented product filtering, dynamic search functionality, and integrated payment gateways to enhance customer engagement and drive sales.",
    tags: [
      {
        name: "shopify",
        color: "blue-text-gradient",
      },
      {
        name: "liquid",
        color: "green-text-gradient",
      },
      {
        name: "themecustomization",
        color: "pink-text-gradient",
      },
    ],
    image: jugnibeauty,
    source_code_link: "https://jugnibeauty.com",
  },
];

export { services, technologies, experiences, projects };

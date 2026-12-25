export const profile = {
  name: "Lamia Fatiha",
  location: "Dhaka, Bangladesh",
  email: "f6lamia@gmail.com",
  phone: "+880 1787-294281",
  github: "https://github.com/lamia-xeon",
  linkedin: "https://www.linkedin.com/in/lamia-fatiha/",
  intro:
    "I work at Xeon Technology Limited, where I build and maintain applications with TypeScript, React Native and GraphQL, from the interface to API integration and release.",
  about: [
    "I'm a software engineer working mainly on PocketX, an ERP application covering HR, sales, purchase, order and supply chain operations.",
    "My work includes building reusable UI components, integrating GraphQL APIs with Apollo Client, adding role-based access and location-based features, fixing production issues and preparing releases.",
    "My wider skills include React.js and Next.js on the frontend, and Node.js, Prisma and MySQL on the backend. In my own time I have published learning games for children on Google Play.",
  ],
  focus: [
    "Frontend Development",
    "API Integration",
    "Cross-platform Applications",
    "Testing and Maintenance",
    "Application Releases",
  ],
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lamia-xeon.github.io/lamia-fatiha";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Activities" },
  { id: "contact", label: "Contact" },
];

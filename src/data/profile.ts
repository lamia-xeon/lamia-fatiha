export const profile = {
  name: "Lamia Fatiha",
  title: "Software Engineer | Mobile App Developer | React Native",
  location: "Dhaka, Bangladesh",
  email: "f6lamia@gmail.com",
  phone: "+880 1787-294281",
  github: "https://github.com/lamia-xeon",
  linkedin: "https://www.linkedin.com/in/lamia-fatiha/",
  role: "Software Engineer · Mobile App Developer (React Native)",
  intro:
    "I develop and maintain mobile applications with React Native, Expo and TypeScript at Xeon Technology Limited. I'm also learning more about native Android development with Kotlin.",
  facts: [
    { label: "Current role", value: "Software Engineer, Xeon Technology Limited" },
    { label: "Education", value: "B.Sc. in Computer Science and Engineering" },
    { label: "Location", value: "Dhaka, Bangladesh" },
  ],
  about: [
    "I work mainly on company mobile applications, including PocketX, an ERP app covering HR, sales, purchase, order and supply chain operations.",
    "My work includes building reusable UI components, integrating GraphQL APIs with Apollo Client, adding role-based access and location-based features, and preparing releases for Google Play.",
    "In my own time I have published learning games for children on Google Play.",
  ],
  focus: [
    "Mobile Application Development",
    "React Native Engineering",
    "Frontend Development",
    "Cross-platform Applications",
    "Android Development",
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

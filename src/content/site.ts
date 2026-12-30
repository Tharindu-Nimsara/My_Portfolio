// Your personal details. Change them here and the whole site updates.

// The live address of the site, used for SEO tags and the sitemap.
// On Vercel, set NEXT_PUBLIC_SITE_URL to your domain, e.g. https://yourname.com
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const whatsappNumber = "94702287863"; // country code first, no "+" or spaces
const whatsappMessage =
  "Hi Tharindu, I saw your portfolio and would like to talk about an internship.";

export const site = {
  url: siteUrl.replace(/\/$/, ""),
  name: "Tharindu Nimsara Waidyathilake",
  shortName: "Tharindu Nimsara",
  title: "Tharindu Nimsara Waidyathilake | Full-stack developer, Sri Lanka",
  description:
    "Computer Science undergraduate at the University of Sri Jayewardenepura, looking for a software engineering internship. Projects in React, Next.js, Node.js, Spring Boot, React Native and Python.",
  email: "tharindunimsara42@gmail.com",
  phone: "+94 70 228 7863",
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  linkedin: "https://www.linkedin.com/in/tharindu-nimsara-waidyathilake/",
  github: "https://github.com/Tharindu-Nimsara",
  cv: "/Tharindu-Waidyathilake-CV.pdf",
};

import { portfolioContent } from "@/data/content";

export const siteUrl = new URL(process.env.SITE_URL || "https://anilkumar.dev");
if (!["http:", "https:"].includes(siteUrl.protocol) || siteUrl.href !== siteUrl.origin + "/") {
  throw new Error("SITE_URL must be a site origin such as https://example.com");
}

const { name, role, githubUrl } = portfolioContent.personal;
export const title = `${name} | ${role}`;
export const description = `Explore ${name}'s backend and full-stack projects, including a real-time voice AI agent and a RAG search system, plus his experience at IIIT Raichur.`;

export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl.href,
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    name,
    jobTitle: role,
    url: siteUrl.href,
    sameAs: [githubUrl],
  },
};

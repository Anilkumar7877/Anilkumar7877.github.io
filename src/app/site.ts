import { portfolioContent } from "@/data/content";

export const siteUrl = new URL(
  process.env.SITE_URL || "https://anilkumar7877-github-io.vercel.app",
);
if (!["http:", "https:"].includes(siteUrl.protocol) || siteUrl.href !== siteUrl.origin + "/") {
  throw new Error("SITE_URL must be a site origin such as https://example.com");
}

const { name, role, githubUrl, university } = portfolioContent.personal;
export const title = `${name} | ${role} | IIIT Raichur`;
export const description = `${name} studies AI and Data Science at IIIT Raichur. Explore his backend and full-stack projects, from a real-time voice agent to document search with RAG.`;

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
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: university,
      alternateName: "IIIT Raichur",
    },
    url: siteUrl.href,
    sameAs: [githubUrl],
  },
};

const siteUrl = "https://adarshan-portfolio.vercel.app";
const lastModified = new Date("2026-06-29");

const routes = [
  "",
  "/projects/student-hiring-management-platform",
  "/projects/student-hiring-management-platform/architecture",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route ? "monthly" : "weekly",
    priority: route ? 0.8 : 1,
  }));
}

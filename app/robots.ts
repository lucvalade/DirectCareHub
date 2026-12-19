import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || "").trim();
  let baseUrl = "https://directcarehub.aiopenhouseconnect.com";
  if (raw) {
    try {
      baseUrl = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).origin;
    } catch {
      baseUrl = "https://directcarehub.aiopenhouseconnect.com";
    }
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/pricing",
          "/privacy",
          "/terms",
          "/login",
          "/signup",
          "/docs",
          "/faq",
          "/search",
          "/llms.txt",
        ],
        disallow: [
          "/dashboard/",
          "/payroll/",
          "/protocols/",
          "/attendants/",
          "/vault/",
          "/training/",
          "/settings/",
          "/api/",
          "/_next/",
        ],
      },
      // Explicit directives for generative AI indexers
      {
        userAgent: ["GPTBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: [
          "/",
          "/pricing",
          "/docs",
          "/faq",
          "/llms.txt",
        ],
        disallow: [
          "/dashboard/",
          "/payroll/",
          "/api/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

import type { NextConfig } from "next";

const getApiOrigin = (): string => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    console.warn(
      "NEXT_PUBLIC_API_BASE_URL is not defined. Falling back to 'self' for connect-src."
    );
    return "'self'";
  }

  try {
    const url = new URL(apiBaseUrl);
    return url.origin;
  } catch (error) {
    console.error("Invalid NEXT_PUBLIC_API_BASE_URL:", apiBaseUrl, error);
    return "'self'";
  }
};

// Define allowed image domains for all environments
const imageDomains = [
  "https://cms.birlanu.com",
  "https://apstaging.hil.in",
  "http://localhost", // Allow images during local development
];

// Convert to space-separated list for CSP img-src
const imgSrcDomains = imageDomains.join(" ");

const ContentSecurityPolicy = [
  "default-src 'self';",
  `connect-src 'self' ${getApiOrigin()} https://fonts.googleapis.com https://fonts.gstatic.com;`,
  "script-src 'self' 'unsafe-inline' 'unsafe-eval';",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;",
  `img-src 'self' data: ${imgSrcDomains};`,
  "font-src 'self' https://fonts.gstatic.com;",
  "object-src 'none';",
  "base-uri 'self';",
  "form-action 'self';",
  "frame-ancestors 'none';",
  "upgrade-insecure-requests;",
].join(" ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: ContentSecurityPolicy,
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },

  // Ensure Next.js allows external images from these domains
  images: {
    domains: ["cms.birlanu.com", "apstaging.hil.in", "localhost"],
  },
};

export default nextConfig;

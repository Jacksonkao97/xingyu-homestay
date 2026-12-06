import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const isDev = process.env.NODE_ENV === "development";
// Vercel preview deployments inject the Vercel Toolbar (vercel.live).
const isVercelPreview = process.env.VERCEL_ENV === "preview";

// Hosts Google Analytics (via @next/third-parties) loads from and sends to.
const ga = {
  script: ["https://www.googletagmanager.com"],
  img: ["https://*.google-analytics.com", "https://*.googletagmanager.com"],
  connect: [
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
  ],
};

const vercelLive = isVercelPreview
  ? {
      script: ["https://vercel.live"],
      img: ["https://vercel.live", "https://vercel.com"],
      connect: ["https://vercel.live", "wss://ws-us3.pusher.com"],
      frame: ["https://vercel.live"],
    }
  : { script: [], img: [], connect: [], frame: [] };

// 'unsafe-inline' scripts are needed for Next.js's inline bootstrap scripts,
// next-themes' no-flash script and the GA snippet. A nonce would remove it but
// needs a proxy on every request. React needs 'unsafe-eval' only in dev.
// Inline styles cover React style props (the hero scrim) and next/font.
const csp = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...ga.script,
    ...vercelLive.script,
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": ["'self'", "data:", "blob:", ...ga.img, ...vercelLive.img],
  "font-src": ["'self'", "data:"],
  "connect-src": ["'self'", ...ga.connect, ...vercelLive.connect],
  // Google Maps embed in the contact section.
  "frame-src": ["https://www.google.com", ...vercelLive.frame],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  "form-action": ["'self'"],
  "frame-ancestors": ["'none'"],
  ...(isDev ? {} : { "upgrade-insecure-requests": [] }),
};

const contentSecurityPolicy = Object.entries(csp)
  .map(([directive, sources]) => [directive, ...sources].join(" "))
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  // Strict-Transport-Security is left to Vercel, which sends it on every
  // HTTPS response.
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);

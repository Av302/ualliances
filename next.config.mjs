/** @type {import('next').NextConfig} */
const nextConfig = {
  /* ── Production hardening ─────────────────────────── */
  poweredByHeader: false,   // hide "X-Powered-By: Next.js"
  compress: true,           // enable gzip / brotli

  /* ── Image optimisation ───────────────────────────── */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },

  /* ── Dev-only settings ────────────────────────────── */
  ...(process.env.NODE_ENV === "development" && {
    allowedDevOrigins: ["http://192.168.1.*:3000"],
  }),
};

export default nextConfig;

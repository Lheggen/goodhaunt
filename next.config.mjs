// next.config.mjs
// Next.js configuration for GoodHaunt.
//
// Keep this file lean — only add options you actually use.
// See https://nextjs.org/docs/app/api-reference/next-config-js for all options.

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow images served from Supabase Storage buckets.
    // Add your Supabase project ref here once you create the bucket.
    // e.g. "abcdefghijklmnop.supabase.co"
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;

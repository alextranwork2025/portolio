import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {source:"/cv-tran-viet-anh.pdf",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow, noarchive, nosnippet"}]},
      ...(process.env.VERCEL_ENV === "production" ? [] : [{source:"/:path*",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}]),
    ];
  },
};
export default nextConfig;

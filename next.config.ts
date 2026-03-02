import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer"

const withBundlerAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true"
})


const nextConfig: NextConfig = {
  /* config options here */

  reactStrictMode:true,
  logging:{
    fetches:{
      fullUrl:true,
    }
  },

  images:{
    domains:["picsum.photos"],
  },
  reactCompiler: true,
};


export default withBundlerAnalyzer(nextConfig);

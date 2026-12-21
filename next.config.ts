import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				hostname: "em-bucket.t3.tigrisfiles.io",
				port: "",
				protocol: "https",
			}
		]
	}
};

export default nextConfig;
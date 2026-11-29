import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, { isServer }) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@huggingface/transformers$": path.resolve(
        process.cwd(),
        "node_modules/@huggingface/transformers/dist/transformers.web.js",
      ),
      "onnxruntime-web$": path.resolve(
        process.cwd(),
        "node_modules/onnxruntime-web/dist/ort.min.js",
      ),
    };
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        sharp: false,
        "onnxruntime-node": false,
      };
    }
    return config;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
        ],
      },
    ];
  },
};

export default nextConfig;

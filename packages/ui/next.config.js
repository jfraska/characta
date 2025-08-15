const path = require("path");

module.exports = {
  reactStrictMode: true,
  transpilePackages: ["@repo/components"],
  output: "standalone",
  experimental: {
    outputFileTracingRoot: path.join(__dirname, "../../"),
  },
};

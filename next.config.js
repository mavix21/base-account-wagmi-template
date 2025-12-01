/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    config.resolve.alias = {
      ...config.resolve.alias,
      "@react-native-async-storage/async-storage": false,
      // Prevent webpack from trying to require the ESM-only `supports-color` package
      // (used by some dependencies like `debug`). Alias to `false` to stub it for the browser.
      "supports-color": false,
    };

    return config;
  },
};

export default nextConfig
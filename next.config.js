// This app is served as a zone of ibii.dev: ibii.dev rewrites
// /developer-portfolio/* to this deployment, so every page and asset lives
// under that prefix.
const basePath = "/developer-portfolio";
const home = `https://ibii.dev${basePath}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    // Anything hit on the old vercel.app URL outside the prefix moves to
    // ibii.dev, so old links and backlinks pass their authority to the domain.
    return [
      { source: "/", destination: home, basePath: false, permanent: true },
      {
        source: "/:path((?!developer-portfolio(?:/|$)).+)",
        destination: `${home}/:path`,
        basePath: false,
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const repoName = 'elcarretfilmlab';
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  ...(isGitHubPages
    ? {
        // Només cal aquesta ruta quan GitHub Pages serveix el projecte sota
        // https://<usuari>.github.io/elcarretfilmlab/
        basePath: `/${repoName}`,
        assetPrefix: `/${repoName}/`,
      }
    : {}),
};

module.exports = nextConfig;
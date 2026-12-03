/** @type {import('next').NextConfig} */
const repoName = 'elcarretfilmlab'; 

const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Necessari si la web es publica a https://<usuari>.github.io/<nom-del-repositori>/
  basePath: `/${repoName}`,
  assetPrefix: `/${repoName}/`,
};

module.exports = nextConfig;
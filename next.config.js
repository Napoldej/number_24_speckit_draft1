/** Minimal Next.js config for static export */
module.exports = {
  reactStrictMode: true,
  output: 'export',
  // place the generated static export into `out` so `next build` is sufficient
  distDir: 'out'
}

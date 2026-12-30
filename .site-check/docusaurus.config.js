// Stand-in for the private docs-template: stock Docusaurus with stub components.
module.exports = {
  title: 'Radxa Docs (check build)', url: 'https://docs.radxa.com', baseUrl: '/', trailingSlash: false,
  onBrokenLinks: 'warn', onBrokenAnchors: 'warn', onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'zh', locales: ['zh', 'en'] },
  staticDirectories: ['static'],
  future: { experimental_faster: true, v4: { removeLegacyPostBuildHeadAttribute: true } },
  presets: [['classic', { docs: { routeBasePath: '/', sidebarPath: './sidebars.js',
    include: ['rock5/**/*.{md,mdx}', 'rock4/rock4d/**/*.{md,mdx}', 'template/**/*.{md,mdx}'],
    exclude: ['**/_*.{js,jsx,ts,tsx,md,mdx}'] }, blog: false, pages: false }]],
};

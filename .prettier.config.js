/** @type {import("prettier").Options} */
module.exports = {
  useTabs: false,
  tabWidth: 2,
  singleQuote: true,
  printWidth: 120,
  trailingComma: 'es5',
  semi: false,
  plugins: ['prettier-plugin-tailwindcss'],
  pluginSearchDirs: false,
  htmlWhitespaceSensitivity: 'ignore',
  endOfLine: 'auto',
  // tailwindAttributes: ['modalStyles', 'titleStyles', 'imgClassName', 'containerClassName'],
  singleAttributePerLine: true,
}

module.exports = {
  'app/**/*.{ts,tsx,js,jsx,css,md}': ['eslint --fix', 'prettier --write', 'cspell --no-must-find-files'],
  'components/**/*.{ts,tsx,js,jsx,css,md}': ['eslint --fix', 'prettier --write', 'cspell --no-must-find-files'],
  'lib/**/*.{ts,tsx,js,jsx,md}': ['eslint --fix', 'prettier --write', 'cspell --no-must-find-files'],
  '*.{ts,mjs,js,json,md}': ['prettier --write'],
};

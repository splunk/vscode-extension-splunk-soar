const { readFileSync } = require('node:fs');
const { join } = require('node:path');

for (const filename of ['package-lock.json', 'docs/package-lock.json']) {
  const lockfile = JSON.parse(readFileSync(join(__dirname, '..', filename), 'utf8'));
  for (const [dependency, { resolved, link }] of Object.entries(lockfile.packages)) {
    const localLink = link && /^[\w-]+(?:\/[\w-]+)*$/.test(resolved)
      && Object.hasOwn(lockfile.packages, resolved);
    if (resolved && !localLink && !resolved.startsWith('https://registry.npmjs.org/')) {
      console.error(`${filename}: ${dependency} resolves outside the public npm registry`);
      process.exitCode = 1;
    }
  }
}

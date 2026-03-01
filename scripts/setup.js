#!/usr/bin/env node
import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const repoUrl = 'https://github.com/wonderwhy-er/DesktopCommanderMCP';
const repoDir = join(rootDir, 'DesktopCommanderMCP');

if (!existsSync(repoDir)) {
  console.log(`Cloning ${repoUrl}...`);
  try {
    execSync(`git clone ${repoUrl}`, { cwd: rootDir, stdio: 'inherit' });
  } catch (err) {
    console.error(
      `Failed to clone ${repoUrl}.\n` +
      'Please ensure git is installed and you have network access, then try again.'
    );
    process.exit(1);
  }
} else {
  console.log('DesktopCommanderMCP already cloned, skipping clone step.');
}

console.log('Running DesktopCommanderMCP setup...');
try {
  execSync('npm run setup', { cwd: repoDir, stdio: 'inherit' });
} catch (err) {
  console.error(
    'DesktopCommanderMCP setup failed.\n' +
    'Please check the output above for details.'
  );
  process.exit(1);
}

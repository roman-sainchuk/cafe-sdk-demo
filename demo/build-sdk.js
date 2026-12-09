// This script builds the SDK in the sdk folder.
// The "npm start" command in the demo folder runs it before the app.

import { execSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const demoFolder = dirname(fileURLToPath(import.meta.url));
const sdkFolder = join(demoFolder, '..', 'sdk');

if (!existsSync(join(sdkFolder, 'package.json'))) {
  console.error('The sdk folder has no SDK.');
  console.error('Release the SDK in Redocly. Then run "git pull" and "npm start" again.');
  process.exit(1);
}

console.log('Building the SDK...');
rmSync(join(sdkFolder, 'dist'), { recursive: true, force: true });
execSync('npm install --no-package-lock --no-audit --no-fund --loglevel=error', {
  cwd: sdkFolder,
  stdio: 'inherit',
});
execSync('npm run build --loglevel=error', { cwd: sdkFolder, stdio: 'inherit' });
console.log('The SDK is ready.\n');

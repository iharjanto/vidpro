import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const [episode, ...args] = process.argv.slice(2);
const project = episode && /^SL-EP\d{2}$/.test(episode)
  ? join(root, 'projects', episode)
  : null;
if (!project || !existsSync(join(project, 'src', 'studio.tsx'))) {
  console.error('Usage: npm run studio -- SL-EP03 [Remotion Studio options]');
  process.exit(1);
}
if (existsSync(join(project, 'node_modules'))) {
  console.error('Move the episode-local node_modules folder aside so Studio resolves dependencies from the VidPro root.');
  process.exit(1);
}
const cli = join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
if (!existsSync(cli)) {
  console.error('Run npm ci from the VidPro root before opening Studio.');
  process.exit(1);
}
const result = spawnSync(process.execPath, [cli, 'studio', 'src/studio.tsx', ...args], {
  cwd: project,
  stdio: 'inherit',
});
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;

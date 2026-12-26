import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');

let port = process.env.PORT || '3000';
let hostname = process.env.HOSTNAME || '0.0.0.0';

const rawArgs = process.argv.slice(2);
for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === '--port' || arg === '-p') {
    if (rawArgs[i + 1]) port = rawArgs[++i];
  } else if (arg.startsWith('--port=')) {
    port = arg.slice('--port='.length);
  } else if (arg === '--host' || arg === '--hostname' || arg === '-H') {
    if (rawArgs[i + 1]) hostname = rawArgs[++i];
  } else if (arg.startsWith('--host=')) {
    hostname = arg.slice('--host='.length);
  } else if (arg.startsWith('--hostname=')) {
    hostname = arg.slice('--hostname='.length);
  }
}

const child = spawn(process.execPath, [nextBin, 'dev', '--port', port, '--hostname', hostname], {
  stdio: 'inherit',
  env: { ...process.env, PORT: port, HOSTNAME: hostname },
});

const forward = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forward('SIGINT'));
process.on('SIGTERM', () => forward('SIGTERM'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});

import { spawn } from 'child_process';

console.log('🚀 Starting Titan Alfatah Platform (Backend & Frontend)...');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

// 1. Start Backend on port 5000
const backend = spawn(npmCmd, ['run', 'dev'], {
  cwd: './backend',
  stdio: 'inherit',
  shell: true,
});

// 2. Start Frontend on port 5173
const frontend = spawn(npmCmd, ['run', 'dev'], {
  cwd: './frontend',
  stdio: 'inherit',
  shell: true,
});

const cleanup = () => {
  backend.kill();
  frontend.kill();
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

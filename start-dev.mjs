import { spawn } from 'child_process';
import path from 'path';

console.log('🚀 Starting Kampung Atuka application...');

// Set environment variable
process.env.NODE_ENV = 'development';

// Start server
console.log('📡 Starting server on port 8089...');
const server = spawn('npx', ['tsx', 'server/index.ts'], {
  stdio: 'inherit',
  shell: true,
  cwd: process.cwd()
});

// Wait a bit then start client  
setTimeout(() => {
  console.log('🌐 Starting client on port 5000...');
  const client = spawn('npx', ['vite'], {
    stdio: 'inherit', 
    shell: true,
    cwd: process.cwd()
  });

  client.on('error', (err) => {
    console.error('❌ Client error:', err);
  });
}, 3000);

server.on('error', (err) => {
  console.error('❌ Server error:', err);
});

// Handle shutdown
process.on('SIGINT', () => {
  console.log('🛑 Shutting down...');
  server.kill();
  process.exit();
});

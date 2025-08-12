#!/usr/bin/env node

import { exec } from 'child_process';
import os from 'os';

// Common development ports to check and clean up
const commonPorts = [3000, 3001, 5173, 8000, 8080, 8081, 9000];

function killPortOnWindows(port) {
  return new Promise((resolve) => {
    exec(`netstat -ano | findstr :${port}`, (error, stdout) => {
      if (error || !stdout) {
        console.log(`✅ Port ${port} is already free`);
        resolve();
        return;
      }

      const lines = stdout.split('\n').filter(line => line.includes('LISTENING'));
      if (lines.length === 0) {
        console.log(`✅ Port ${port} is already free`);
        resolve();
        return;
      }

      const pids = lines.map(line => {
        const parts = line.trim().split(/\s+/);
        return parts[parts.length - 1];
      }).filter(pid => pid && pid !== '0');

      if (pids.length === 0) {
        console.log(`✅ Port ${port} is already free`);
        resolve();
        return;
      }

      console.log(`🔄 Killing processes on port ${port}: ${pids.join(', ')}`);
      pids.forEach(pid => {
        exec(`taskkill /f /pid ${pid}`, (killError) => {
          if (!killError) {
            console.log(`✅ Killed process ${pid} on port ${port}`);
          }
        });
      });
      
      setTimeout(resolve, 1000); // Wait a bit for processes to be killed
    });
  });
}

function killPortOnUnix(port) {
  return new Promise((resolve) => {
    exec(`lsof -ti:${port}`, (error, stdout) => {
      if (error || !stdout) {
        console.log(`✅ Port ${port} is already free`);
        resolve();
        return;
      }

      const pids = stdout.trim().split('\n').filter(pid => pid);
      if (pids.length === 0) {
        console.log(`✅ Port ${port} is already free`);
        resolve();
        return;
      }

      console.log(`🔄 Killing processes on port ${port}: ${pids.join(', ')}`);
      exec(`kill -9 ${pids.join(' ')}`, (killError) => {
        if (!killError) {
          console.log(`✅ Killed processes on port ${port}`);
        }
        resolve();
      });
    });
  });
}

async function cleanupPorts() {
  console.log('🧹 Cleaning up development ports...');
  
  const isWindows = os.platform() === 'win32';
  const killPort = isWindows ? killPortOnWindows : killPortOnUnix;

  for (const port of commonPorts) {
    await killPort(port);
  }

  console.log('✅ Port cleanup completed!');
}

// Run cleanup if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  cleanupPorts().catch(console.error);
}

export { cleanupPorts };

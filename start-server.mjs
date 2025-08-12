#!/usr/bin/env node

// Simple server startup script
import('./server/index.js').catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

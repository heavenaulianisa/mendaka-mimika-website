import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import path from 'path';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // Simple port configuration
  const defaultPort = parseInt(process.env.PORT || "5173");
  
  // Try to start server on port, with fallback
  const startServer = (port: number, retries: number = 0): void => {
    const maxRetries = 10;
    
    const serverInstance = server.listen(port, "127.0.0.1", () => {
      log(`🚀 Server running on http://localhost:${port}`);
      log(`📊 Environment: ${app.get("env")}`);
      log(`✅ Port ${port} is available and ready!`);
      log(`🌐 Local:   http://localhost:${port}`);
      log(`🌐 Network: http://127.0.0.1:${port}`);
      
      // Graceful shutdown handlers
      const gracefulShutdown = () => {
        log('🔄 Received shutdown signal, closing server gracefully...');
        serverInstance.close(() => {
          log('✅ Server closed successfully');
          process.exit(0);
        });
      };

      process.on('SIGTERM', gracefulShutdown);
      process.on('SIGINT', gracefulShutdown);
      process.on('SIGUSR2', gracefulShutdown);
    });

    serverInstance.on('error', (err: any) => {
      if (err.code === 'EADDRINUSE') {
        if (retries < maxRetries) {
          const nextPort = port + 1;
          log(`⚠️  Port ${port} is busy, trying port ${nextPort}...`);
          startServer(nextPort, retries + 1);
        } else {
          log(`❌ Failed to find available port after ${maxRetries} attempts`);
          process.exit(1);
        }
      } else {
        log(`❌ Server error: ${err.message}`);
        process.exit(1);
      }
    });
  };

  // Start the server
  startServer(defaultPort);
})();

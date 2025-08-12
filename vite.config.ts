import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

export default defineConfig(async () => {
  const plugins = [
    react(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" && process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer()
          ),
        ]
      : []),
  ];

  return {
    plugins,
    root: "client", // <== root ke client (bukan client/src)
    build: {
      outDir: path.resolve(__dirname, "dist/public"), // <== output build ke dist/public
      emptyOutDir: true,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "client", "src"), // <== alias @ ke client/src
      },
    },
    server: {
      port: 5000,
      host: "0.0.0.0",
      proxy: {
        "/api": {
          target: "http://localhost:8090",
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});

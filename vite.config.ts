import { cpSync, createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { extname, resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type Plugin } from "vite";

const CESIUM_BUILD_DIR = resolve(import.meta.dirname, "node_modules/cesium/Build/Cesium");
const CESIUM_STATIC_DIRS = ["Assets", "ThirdParty", "Widgets", "Workers"] as const;
const MIME_TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".glsl": "text/plain; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function cesiumStaticPlugin(): Plugin {
  let copied = false;
  return {
    name: "cesium-static-assets",
    configureServer(server) {
      server.middlewares.use("/cesium", (req, res, next) => {
        if (!req.url) return next();
        const rawPath = req.url.split("?")[0] ?? "";
        let decoded = "";
        try {
          decoded = decodeURIComponent(rawPath).replace(/^\/+/, "");
        } catch {
          return next();
        }
        const target = resolve(CESIUM_BUILD_DIR, decoded);
        if (!target.startsWith(CESIUM_BUILD_DIR) || !existsSync(target)) {
          return next();
        }
        const stat = statSync(target);
        if (!stat.isFile()) return next();
        const mime = MIME_TYPES[extname(target).toLowerCase()];
        if (mime) res.setHeader("Content-Type", mime);
        res.setHeader("Cache-Control", "public, max-age=3600");
        createReadStream(target).pipe(res);
      });
    },
    writeBundle(options) {
      if (this.environment?.name !== "client" || !options.dir || copied) return;
      copied = true;
      const outCesium = resolve(options.dir, "cesium");
      mkdirSync(outCesium, { recursive: true });
      for (const folder of CESIUM_STATIC_DIRS) {
        const src = resolve(CESIUM_BUILD_DIR, folder);
        if (existsSync(src)) {
          cpSync(src, resolve(outCesium, folder), { recursive: true });
        }
      }
    },
  };
}

export default defineConfig({
  server: {
    host: "0.0.0.0",
  },
  plugins: [
    cesiumStaticPlugin(),
    tanstackStart({ server: { entry: "server" } }),
    react(),
    tailwindcss(),
    nitro(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
});

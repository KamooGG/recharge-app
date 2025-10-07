import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

const isProd = process.env.NODE_ENV === "production";

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: "puntored-recargas",
            filename: "remoteEntry.js",
            exposes: { "./RechargeApp": "./src/App.tsx" },
            shared: {
                react: { singleton: true, requiredVersion: "^18.3.1" },
                "react-dom": { singleton: true, requiredVersion: "^18.3.1" },
                "react-router-dom": { singleton: true },
            },
            // Nota: este plugin usa TLA en runtime para importShared
        }),
    ],
    build: {
        // 👇 Habilita top-level await
        target: "esnext",
        cssCodeSplit: true,
    },
    // Para que todo el toolchain apunte a ESNext
    esbuild: { target: "esnext" },
    optimizeDeps: { esbuildOptions: { target: "esnext" } },
    server: { port: 5173 },
});

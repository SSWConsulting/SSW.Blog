import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://www.ssw.com.au",
  base: process.env.BASE_PATH ?? "/",
  integrations: [react()],
  vite: {
    resolve: {
      // ssw.megamenu ships its stylesheet but doesn't export it.
      alias: { "ssw.megamenu/style.css": fileURLToPath(new URL("node_modules/ssw.megamenu/dist/style.css", import.meta.url)) },
    },
    ssr: { noExternal: ["ssw.megamenu", "@sswconsulting/design-system"] },
  },
});

import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
const site = process.env.SITE_URL;
if (
  site &&
  (!/^https:\/\/[a-z0-9.-]+\/?$/i.test(site) ||
    new URL(site).hostname.endsWith(".invalid"))
)
  throw Error("Confirme SITE_URL");
export default defineConfig({
  site,
  output: "static",
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});

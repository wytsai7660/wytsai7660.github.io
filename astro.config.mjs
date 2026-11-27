// @ts-check
import { defineConfig, fontProviders, svgoOptimizer } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://wytsai7660.is-a.dev",
  fonts: [
    {
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      provider: fontProviders.fontsource(),
      weights: [400, 500, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["monospace"],
    },
  ],
  experimental: {
    svgOptimizer: svgoOptimizer({ multipass: true }),
  },
});

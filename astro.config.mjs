// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { blockExpressiveCode } from "./src/lib/expressive-code/index.ts";
import { satteriCallouts } from "./src/plugins/satteri-callouts.ts";
import { SITE } from "./src/site.config.ts";

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  trailingSlash: "never",
  build: {
    format: "file",
  },
  markdown: {
    syntaxHighlight: false,
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return (
          pathname !== "/404" &&
          pathname !== "/404.html" &&
          !pathname.startsWith("/blog/tags") &&
          !pathname.startsWith("/notes/tags")
        );
      },
    }),
    {
      name: "satteri-enhancements",
      hooks: {
        "astro:config:setup"({ config }) {
          const processor = config.markdown?.processor;
          if (processor?.name === "satteri") {
            processor.options.features ??= {};
            processor.options.features.directive = true;
            processor.options.mdastPlugins ??= [];
            processor.options.mdastPlugins.push(satteriCallouts);
            processor.options.hastPlugins ??= [];
            processor.options.hastPlugins.push(blockExpressiveCode);
          }
        },
      },
    },
  ],
});

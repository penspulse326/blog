// @ts-check
import { defineConfig } from "astro/config";
import { blockExpressiveCode } from "./src/lib/expressive-code/index.ts";
import { satteriCallouts } from "./src/plugins/satteri-callouts.ts";

// https://astro.build/config
export default defineConfig({
  markdown: {
    syntaxHighlight: false,
  },
  integrations: [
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

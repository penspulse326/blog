// @ts-check
import { defineConfig } from "astro/config";
import { satteriCallouts } from "./src/plugins/satteri-callouts.ts";
import { satteriCodeFrame } from "./src/plugins/satteri-code-copy.ts";

// https://astro.build/config
export default defineConfig({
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
            processor.options.hastPlugins.push(satteriCodeFrame);
          }
        },
      },
    },
  ],
});

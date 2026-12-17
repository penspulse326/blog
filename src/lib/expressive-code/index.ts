import expressiveCode, { ExpressiveCodeBlock } from "satteri-expressive-code";
import { ecRenderer } from "./config.ts";

export const blockExpressiveCode = expressiveCode({
  customCreateRenderer: () => ecRenderer,
  customCreateBlock: ({ input }) =>
    new ExpressiveCodeBlock({
      ...input,
      language: input.language?.toLowerCase(),
    }),
});

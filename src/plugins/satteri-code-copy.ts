import { escapeHtml, renderIconSvg } from "../lib/icons";

interface HastElement {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastElement[];
}

interface HastVisitorContext {
  parent(node: HastElement): HastElement | undefined;
  replaceNode(
    node: HastElement,
    replacement: {
      type: "element";
      tagName: string;
      properties: Record<string, unknown>;
      children: Array<{ type: "raw"; value: string } | HastElement>;
    },
  ): void;
}

function extractLanguage(preNode: HastElement): string {
  const props = preNode.properties ?? {};
  const dataLang = props.dataLanguage ?? props["data-language"];
  if (typeof dataLang === "string" && dataLang.trim()) {
    return dataLang.trim();
  }

  const codeChild = preNode.children?.find(
    (child) => child.type === "element" && child.tagName === "code",
  );
  const classNames = codeChild?.properties?.className;
  if (Array.isArray(classNames)) {
    for (const cls of classNames) {
      if (typeof cls === "string" && cls.startsWith("language-")) {
        return cls.slice("language-".length);
      }
    }
  }

  return "text";
}

function buildCodeHeaderHtml(lang: string): string {
  const copyIcon = renderIconSvg("copy");
  const checkIcon = renderIconSvg("check");

  return [
    '<div class="code-frame-header">',
    `<span class="code-frame-lang">${escapeHtml(lang)}</span>`,
    '<button type="button" class="code-copy-btn" data-code-copy aria-label="複製程式碼" title="複製程式碼">',
    `<span class="code-copy-icon">${copyIcon}</span>`,
    `<span class="code-check-icon" hidden>${checkIcon}</span>`,
    '<span class="code-copy-label">複製</span>',
    "</button>",
    "</div>",
  ].join("");
}

/**
 * Sätteri hast plugin wrapping code `<pre>` blocks with a header bar and copy button.
 */
export const satteriCodeFrame = {
  name: "satteri-code-frame",
  element: {
    filter: ["pre"],
    visit(node: HastElement, ctx: HastVisitorContext) {
      const parent = ctx.parent(node);
      if (parent?.type === "element" && parent.tagName === "figure") {
        return;
      }

      const hasCodeChild = node.children?.some(
        (child) => child.type === "element" && child.tagName === "code",
      );
      if (!hasCodeChild) {
        return;
      }

      const lang = extractLanguage(node);
      ctx.replaceNode(node, {
        type: "element",
        tagName: "figure",
        properties: { className: ["code-frame"] },
        children: [
          { type: "raw", value: buildCodeHeaderHtml(lang) },
          {
            type: "element",
            tagName: "pre",
            properties: { ...node.properties },
            children: [...(node.children ?? [])],
          },
        ],
      });
    },
  },
};

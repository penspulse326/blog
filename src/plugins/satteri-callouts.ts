import { escapeHtml, renderIconSvg } from "../lib/icons";

interface DirectiveChild {
  type: string;
  data?: Record<string, unknown>;
}

interface ContainerDirectiveNode {
  type: "containerDirective";
  name: string;
  attributes?: Record<string, string | null | undefined>;
  children: DirectiveChild[];
}

interface MdastVisitorContext {
  textContent(node: DirectiveChild): string;
  removeNode(node: DirectiveChild): void;
  prependChild(node: ContainerDirectiveNode, child: { type: "html"; value: string }): void;
  setProperty(node: ContainerDirectiveNode, key: string, value: unknown): void;
}

const CALLOUT_TITLES: Record<string, string> = {
  note: "筆記",
  info: "資訊",
  abstract: "摘要",
  tip: "提示",
  question: "問題",
  warning: "警告",
  caution: "注意",
  danger: "危險",
  important: "重要",
  quote: "引用",
};

const ALIASES: Record<string, string> = {
  summary: "abstract",
  tldr: "abstract",
  hint: "tip",
  success: "tip",
  help: "question",
  faq: "question",
  attention: "warning",
  failure: "caution",
  error: "danger",
  bug: "danger",
  cite: "quote",
};

function buildSummaryHtml(variant: string, label: string | null): string {
  const title = label?.trim() || CALLOUT_TITLES[variant] || variant;
  const iconSvg = renderIconSvg(variant);
  const chevronSvg = renderIconSvg("chevron-down");
  return `<summary>${iconSvg}<span>${escapeHtml(title)}</span>${chevronSvg}</summary>`;
}

function normalizeVariant(rawName: string): string | null {
  const lower = rawName.toLowerCase();
  if (lower in CALLOUT_TITLES) {
    return lower;
  }
  return ALIASES[lower] ?? null;
}

/**
 * Sätteri mdast plugin transforming `:::type` / `::::type` directives into `<details data-callout>` callouts.
 */
export const satteriCallouts = {
  name: "satteri-callouts",
  containerDirective(node: ContainerDirectiveNode, ctx: MdastVisitorContext) {
    const variant = normalizeVariant(node.name);
    if (!variant) {
      return;
    }

    const first = node.children[0];
    const isLabel = first?.type === "paragraph" && first.data?.directiveLabel === true;
    const label = isLabel ? ctx.textContent(first) : null;
    if (isLabel && first) {
      ctx.removeNode(first);
    }

    const closed = Boolean(node.attributes && "closed" in node.attributes);
    ctx.prependChild(node, {
      type: "html",
      value: buildSummaryHtml(variant, label),
    });
    ctx.setProperty(node, "data", {
      hName: "details",
      hProperties: {
        dataCallout: variant,
        open: !closed,
      },
    });
  },
};

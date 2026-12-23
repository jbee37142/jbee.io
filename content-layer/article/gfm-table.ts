import { gfmTableFromMarkdown } from 'mdast-util-gfm-table';
import { gfmTable } from 'micromark-extension-gfm-table';
import type { Processor } from 'unified';

/**
 * Enables GFM tables only.
 *
 * `remark-gfm` would also turn on autolink literals and strikethrough, which change how
 * existing posts render (bare URLs get double-linked together with `urlToLink`).
 * This plugin wires up just the table extension, the same way `remark-gfm` does internally.
 * Only parsing is needed: the pipeline renders HTML and never serializes back to markdown.
 */
export function remarkGfmTable(this: Processor) {
  const data = this.data();

  (data.micromarkExtensions ??= []).push(gfmTable());
  (data.fromMarkdownExtensions ??= []).push(gfmTableFromMarkdown());
}

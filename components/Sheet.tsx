import Markdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";

/** One chapter of the formula sheet, written in Markdown with $…$ maths. */
export function Sheet({ markdown }: { markdown: string }) {
  return (
    <div className="sheet card p-5 sm:p-8">
      <Markdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{ table: ({ node: _node, ...props }) => <div className="table-scroll"><table {...props} /></div> }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}

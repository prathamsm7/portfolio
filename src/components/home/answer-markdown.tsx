import type { ComponentProps } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const components = {
  h1: (props: ComponentProps<"h3">) => <h3 className="text-base font-semibold text-white sm:text-lg" {...props} />,
  h2: (props: ComponentProps<"h3">) => <h3 className="text-base font-semibold text-white sm:text-lg" {...props} />,
  h3: (props: ComponentProps<"h4">) => <h4 className="text-sm font-semibold text-slate-100 sm:text-base" {...props} />,
  p: (props: ComponentProps<"p">) => <p className="text-slate-300" {...props} />,
  strong: (props: ComponentProps<"strong">) => <strong className="font-semibold text-slate-100" {...props} />,
  em: (props: ComponentProps<"em">) => <em className="text-slate-200" {...props} />,
  ul: (props: ComponentProps<"ul">) => <ul className="list-disc space-y-1 pl-4 text-slate-300" {...props} />,
  ol: (props: ComponentProps<"ol">) => <ol className="list-decimal space-y-1 pl-4 text-slate-300" {...props} />,
  a: (props: ComponentProps<"a">) => (
    <a className="text-teal-200 underline decoration-teal-300/40 underline-offset-2" target="_blank" rel="noreferrer" {...props} />
  ),
  code: (props: ComponentProps<"code">) => <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[0.92em] text-teal-100" {...props} />,
  pre: (props: ComponentProps<"pre">) => <pre className="overflow-x-auto rounded-lg bg-black/40 p-2 font-mono text-[11px] text-slate-200" {...props} />,
  table: (props: ComponentProps<"table">) => (
    <div className="overflow-x-auto rounded-lg border border-white/10">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm" {...props} />
    </div>
  ),
  thead: (props: ComponentProps<"thead">) => <thead className="bg-white/[0.04] text-slate-200" {...props} />,
  th: (props: ComponentProps<"th">) => <th className="border-b border-white/10 px-2 py-1.5 font-medium" {...props} />,
  td: (props: ComponentProps<"td">) => <td className="border-b border-white/[0.06] px-2 py-1.5 align-top text-slate-300" {...props} />,
  tr: (props: ComponentProps<"tr">) => <tr className="odd:bg-white/[0.02]" {...props} />
};

export function AnswerMarkdown({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {text}
      </ReactMarkdown>
    </div>
  );
}

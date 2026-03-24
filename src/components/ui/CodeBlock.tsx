"use client";

import { useEffect, useState } from "react";
import { codeToHtml } from "shiki";

interface CodeBlockProps {
  code: string;
  lang?: string;
  title?: string;
}

export default function CodeBlock({
  code,
  lang = "typescript",
  title,
}: CodeBlockProps) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    codeToHtml(code.trim(), {
      lang,
      theme: "github-dark-default",
    }).then(setHtml);
  }, [code, lang]);

  return (
    <div className="rounded-lg overflow-hidden border border-gray-800">
      {title && (
        <div className="bg-gray-800/80 px-4 py-1.5 text-xs text-gray-400 font-mono border-b border-gray-700">
          {title}
        </div>
      )}
      {html ? (
        <div dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <pre className="bg-gray-900 p-4 text-sm text-gray-300 font-mono">
          <code>{code.trim()}</code>
        </pre>
      )}
    </div>
  );
}

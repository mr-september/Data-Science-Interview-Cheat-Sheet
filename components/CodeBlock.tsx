import React from 'react';
import { highlightCode } from '../utils/syntaxHighlighter';
import { useFontSize } from '../contexts/FontSizeContext';

interface CodeBlockProps {
  lang?: 'python' | 'sql';
  code: string;
  label?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ lang = "python", code, label }) => {
  const { fontSize } = useFontSize();

  const sizeClass = {
    normal: 'text-xs',
    large: 'text-sm',
    xlarge: 'text-base'
  }[fontSize];

  return (
    <div className="mt-3 mb-4 break-inside-avoid">
      {label && <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider print:text-black print:font-bold print:mb-0">{label}</div>}
      <pre className={`bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-50 p-3 rounded-md overflow-x-auto font-mono ${sizeClass} leading-relaxed border border-slate-200 dark:border-slate-700 print:bg-white print:text-black print:border print:border-gray-300 print:whitespace-pre-wrap print:break-words print:p-2`}>
        <code>{highlightCode(code, lang)}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
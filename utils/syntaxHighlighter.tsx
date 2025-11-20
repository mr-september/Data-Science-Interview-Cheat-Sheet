import React from 'react';

interface SyntaxColors {
  [key: string]: {
    [key: string]: string;
  };
}

const syntaxColors: SyntaxColors = {
  python: {
    keyword: "text-purple-600 dark:text-purple-400 print:text-purple-700 font-bold",
    builtin: "text-blue-600 dark:text-blue-400 print:text-blue-700",
    string: "text-green-600 dark:text-green-400 print:text-green-700",
    comment: "text-slate-500 dark:text-slate-500 print:text-slate-500 italic",
    number: "text-orange-600 dark:text-orange-400 print:text-orange-700",
    decorator: "text-yellow-600 dark:text-yellow-400 print:text-yellow-700",
    default: "text-slate-800 dark:text-slate-200 print:text-slate-900"
  },
  sql: {
    keyword: "text-blue-600 dark:text-blue-400 print:text-blue-700 font-bold",
    function: "text-purple-600 dark:text-purple-400 print:text-purple-700",
    string: "text-green-600 dark:text-green-400 print:text-green-700",
    comment: "text-slate-500 dark:text-slate-500 print:text-slate-500 italic",
    number: "text-orange-600 dark:text-orange-400 print:text-orange-700",
    default: "text-slate-800 dark:text-slate-200 print:text-slate-900"
  }
};

export const highlightCode = (code: string, lang: string) => {
  if (!code) return [];
  
  // Simple tokenizer patterns
  const patterns: any = {
    python: {
      comment: /^(#.*)/,
      string: /^("|')((?:\\\1|(?:(?!\1).))*)\1/,
      keyword: /^\b(import|from|def|return|class|if|else|elif|while|for|in|try|except|with|as|pass|lambda|print|None|True|False|del|break|continue|yield|async|await)\b/,
      // Expanded builtins with engineering tools: torch, fastapi, uvicorn, concurrent, etc.
      builtin: /^\b(pd|np|plt|sns|stats|os|sys|zipfile|sm|pca|cluster|plot_acf|plot_pacf|adfuller|seasonal_decompose|PolynomialFeatures|deque|defaultdict|Counter|heapq|bisect|math|itertools|functools|cache|lru_cache|set|list|dict|str|int|float|len|range|enumerate|zip|sorted|min|max|sum|abs|torch|FastAPI|uvicorn|ThreadPoolExecutor|Pool)\b/,
      number: /^\b\d+(\.\d+)?\b/,
      decorator: /^@\w+/
    },
    sql: {
      comment: /^(--.*)/,
      string: /^("|')((?:\\\1|(?:(?!\1).))*)\1/,
      keyword: /^\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AS|WITH|DISTINCT|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|CASE|WHEN|THEN|ELSE|END|AND|OR|NOT|IN|IS|NULL)\b/i,
      function: /^\b(SUM|AVG|COUNT|MIN|MAX|COALESCE|DATE_TRUNC|LAG|LEAD|RANK|DENSE_RANK|ROW_NUMBER|OVER|PARTITION)\b/i,
      number: /^\b\d+(\.\d+)?\b/
    }
  };

  const config = patterns[lang] || patterns.python;
  const colors = syntaxColors[lang] || syntaxColors.python;
  
  let remaining = code;
  const tokens = [];
  let key = 0;

  while (remaining.length > 0) {
    let match = null;
    let type = 'default';

    // Check for specific token types
    if (config.comment && config.comment.test(remaining)) {
      match = remaining.match(config.comment);
      type = 'comment';
    } else if (config.string && config.string.test(remaining)) {
      match = remaining.match(config.string);
      type = 'string';
    } else if (config.keyword && config.keyword.test(remaining)) {
      match = remaining.match(config.keyword);
      type = 'keyword';
    } else if (config.builtin && config.builtin.test(remaining)) {
      match = remaining.match(config.builtin);
      type = 'builtin';
    } else if (config.function && config.function.test(remaining)) {
      match = remaining.match(config.function);
      type = 'function';
    } else if (config.number && config.number.test(remaining)) {
      match = remaining.match(config.number);
      type = 'number';
    } else if (config.decorator && config.decorator.test(remaining)) {
      match = remaining.match(config.decorator);
      type = 'decorator';
    }

    if (match) {
      tokens.push(<span key={key++} className={colors[type]}>{match[0]}</span>);
      remaining = remaining.slice(match[0].length);
    } else {
      // Handle whitespace and non-matching characters
      const nextSpecial = remaining.search(/[\s#"'@a-zA-Z0-9]/);
      if (nextSpecial === -1) {
         tokens.push(<span key={key++} className={colors.default}>{remaining}</span>);
         remaining = '';
      } else if (nextSpecial === 0) {
         // It's a single non-matching char or whitespace
         tokens.push(<span key={key++} className={colors.default}>{remaining[0]}</span>);
         remaining = remaining.slice(1);
      } else {
         // Text up to next potential token
         tokens.push(<span key={key++} className={colors.default}>{remaining.slice(0, nextSpecial)}</span>);
         remaining = remaining.slice(nextSpecial);
      }
    }
  }
  return tokens;
};
import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({
  latex,
  display = true,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        trust: false,
        strict: false,
        output: 'htmlAndMathml',
      });
    } catch {
      return '';
    }
  }, [latex, display]);

  if (!html) {
    return (
      <code className={`font-mono text-xs ${className}`}>
        {latex}
      </code>
    );
  }

  return (
    <span
      dir="ltr"
      className={`inline-block max-w-full overflow-x-auto align-middle ${display ? 'w-full text-center' : ''} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

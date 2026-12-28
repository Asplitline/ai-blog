'use client';

import { useEffect, useState } from 'react';

export function HeadingCopy({ id }: { id: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 1800);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      const url = new URL(location.href);
      url.hash = id;
      await navigator.clipboard.writeText(url.href);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  const label = { idle: '复制章节链接', copied: '已复制', error: '复制失败' }[status];
  return (
    <button type="button" onClick={copy} title={label} aria-label={label}
      className="not-prose size-6 shrink-0 cursor-pointer text-sm font-normal text-fd-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100">
      {status === 'idle' ? '#' : status === 'copied' ? '✓' : '!'}
    </button>
  );
}

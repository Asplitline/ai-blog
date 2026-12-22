import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import type { ReactNode } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { nsh } from '@/lib/source';
import { getPublishedPosts } from '@/lib/posts';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      {...baseOptions()}
      tree={{
        name: 'NSH 专题',
        children: getPublishedPosts(nsh).map(({ url, data }) => ({
          type: 'page', url, name: data.title,
        })),
      }}
      sidebar={{ collapsible: true }}
    >
      {children}
    </DocsLayout>
  );
}

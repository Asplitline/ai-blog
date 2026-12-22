import { createSearchAPI } from 'fumadocs-core/search/server';
import type { BlogPage } from '@/lib/posts';

export function searchIndex(pages: BlogPage[]) {
  return createSearchAPI('advanced', {
    indexes: pages.map(({ data, url }) => ({
      title: data.title,
      description: data.description,
      id: url,
      url,
      structuredData: data.structuredData,
    })),
  }).staticGET();
}

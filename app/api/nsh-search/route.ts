import { nsh } from '@/lib/source';
import { createSearchAPI } from 'fumadocs-core/search/server';
import { getPublishedPosts } from '@/lib/posts';

export const revalidate = false;

export const { staticGET: GET } = createSearchAPI('advanced', {
  indexes: getPublishedPosts(nsh).map((page) => ({
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    id: page.url,
    structuredData: page.data.structuredData,
  })),
});

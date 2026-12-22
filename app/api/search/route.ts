import { getPublishedPosts } from '@/lib/posts';
import { searchIndex } from '@/lib/search-index';

export const revalidate = false;

export function GET() {
  return searchIndex(getPublishedPosts());
}

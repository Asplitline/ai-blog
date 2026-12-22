import { getTopics } from '@/lib/posts';
import { searchIndex } from '@/lib/search-index';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return ['all', ...getTopics().map(({ id }) => id)].map((topic) => ({ topic }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const pages = getTopics().filter(({ id }) => topic === 'all' || id === topic)
    .flatMap(({ posts }) => posts);
  return searchIndex(pages);
}

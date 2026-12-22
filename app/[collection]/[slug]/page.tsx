import { notFound } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { ArticleReader } from '@/components/blog/article-reader';
import { baseOptions } from '@/lib/layout.shared';
import { getAllPosts, getPublishedPosts } from '@/lib/posts';
import { blog } from '@/lib/source';
import { topicForPath } from '@/lib/topics';

type Props = { params: Promise<{ collection: string; slug: string }> };

async function getArticle({ params }: Props) {
  const { collection, slug } = await params;
  const page = blog.getPage([collection, slug]);
  if (!page || page.data.draft) notFound();
  return page;
}

export async function generateMetadata(props: Props) {
  const { data } = await getArticle(props);
  return { title: data.title, description: data.description };
}

export function generateStaticParams() {
  return getAllPosts().map(({ slugs: [collection, slug] }) => ({ collection, slug }));
}

export default async function ArticlePage(props: Props) {
  const page = await getArticle(props);
  const topic = topicForPath(page.url);
  const pages = getPublishedPosts(topic?.id);

  return (
    <DocsLayout
      {...baseOptions()}
      tree={{
        name: topic?.title ?? '文章',
        children: pages.map(({ url, data }) => ({ type: 'page', url, name: data.title })),
      }}
      sidebar={{ collapsible: true }}
    >
      <ArticleReader page={page} pages={pages} />
    </DocsLayout>
  );
}

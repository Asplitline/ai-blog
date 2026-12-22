import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleReader } from '@/components/blog/article-reader';
import { getPublishedPosts } from '@/lib/posts';
import { nsh } from '@/lib/source';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = nsh.getPage([slug]);

  if (!page || page.data.draft) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}

export function generateStaticParams(): { slug: string }[] {
  return getPublishedPosts(nsh).map((page) => ({
    slug: page.slugs[0],
  }));
}

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = nsh.getPage([slug]);

  if (!page || page.data.draft) notFound();

  return <ArticleReader page={page} pages={getPublishedPosts(nsh)} />;
}

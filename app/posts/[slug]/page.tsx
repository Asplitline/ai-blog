import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/layouts/notebook/page';
import { ArticleMeta } from '@/components/blog/article-meta';
import { ArticleNavigation } from '@/components/blog/article-navigation';
import { ReadingAnnotations } from '@/components/blog/reading-annotations';
import { ZenReadingToggle } from '@/components/blog/zen-reading-toggle';
import { getMDXComponents } from '@/components/mdx';
import { getNshLessons, getPublishedPosts } from '@/lib/posts';
import { blog } from '@/lib/source';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = blog.getPage([slug]);

  if (!page || page.data.draft) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}

export function generateStaticParams(): { slug: string }[] {
  return getPublishedPosts().map((page) => ({
    slug: page.slugs[0],
  }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = blog.getPage([slug]);

  if (!page || page.data.draft) notFound();

  const lessons = page.data.category === 'NSH' ? getNshLessons() : [];
  const index = lessons.findIndex((lesson) => lesson.url === page.url);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const MDX = page.data.body;
  const posts = getPublishedPosts().map((post) => ({
    title: post.data.title,
    url: post.url,
    date: post.data.date,
    category: post.data.category,
  }));

  return (
    <DocsPage toc={page.data.toc}>
      <div className="zen-reading-article">
        <div className="reading-page-nav" aria-label="阅读导航">
          <div className="zen-reading-secondary">
            <ArticleNavigation key={slug} posts={posts} currentUrl={page.url} />
          </div>
          <ZenReadingToggle key={slug} />
        </div>
        <ArticleMeta
          date={page.data.date}
          category={page.data.category}
          tags={page.data.tags}
        />
        <DocsTitle>{page.data.title}</DocsTitle>
        {page.data.description ? (
          <DocsDescription>{page.data.description}</DocsDescription>
        ) : null}
        <ReadingAnnotations key={slug} slug={slug} title={page.data.title}>
          <DocsBody>
            <MDX components={getMDXComponents()} />
          </DocsBody>
        </ReadingAnnotations>
        {index >= 0 && (
          <nav aria-label="NSH 专题" className="mt-8 flex flex-wrap justify-between gap-4 border-t pt-5 text-sm">
            {previous && <Link href={previous.url}>← 上一讲</Link>}
            <Link href="/categories/nsh">专题目录 · {index + 1}/{lessons.length}</Link>
            {next && <Link href={next.url}>下一讲 →</Link>}
          </nav>
        )}
      </div>
    </DocsPage>
  );
}

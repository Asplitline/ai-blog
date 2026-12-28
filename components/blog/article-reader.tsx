import { Children, isValidElement, type ReactNode } from 'react';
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
import { topicForPath } from '@/lib/topics';
import type { BlogPage } from '@/lib/posts';

// TOC items already link to the section, so use only the heading text here.
function headingText(node: ReactNode): string {
  return Children.toArray(node).map((part) =>
    isValidElement<{ children?: ReactNode }>(part)
      ? headingText(part.props.children)
      : String(part),
  ).join('');
}

export function ArticleReader({ page, pages }: { page: BlogPage; pages: BlogPage[] }) {
  const slug = page.slugs[1];
  const MDX = page.data.body;
  const posts = pages.map((post) => ({
    title: post.data.title,
    url: post.url,
    date: post.data.date,
    category: post.data.category,
  }));

  return (
    <DocsPage toc={page.data.toc.map((item) => ({ ...item, title: headingText(item.title) }))}>
      <div className="zen-reading-article">
        <div className="reading-page-nav" aria-label="阅读导航">
          <div className="zen-reading-secondary">
            <ArticleNavigation key={slug} posts={posts} currentUrl={page.url} />
          </div>
          <ZenReadingToggle key={slug} />
        </div>
        <ArticleMeta
          topic={topicForPath(page.url)}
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
      </div>
    </DocsPage>
  );
}
